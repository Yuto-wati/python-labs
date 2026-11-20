import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createContext, runInContext} from "node:vm";

const dist = new URL("../dist/", import.meta.url);
const read = filename => readFileSync(new URL(filename, dist), "utf8");
const jsonCache = new Map();

class Element {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.dataset = {};
  }

  get textContent() { return this.children.map(item => item instanceof Element ? item.textContent : item).join("\n"); }
  set textContent(value) { this.children = [value]; }
  append(...items) { this.children.push(...items); }
  prepend(...items) { this.children.unshift(...items); }
  replaceChildren(...items) { this.children = items; }
  addEventListener() {}

  add(tag) {
    const element = new Element(tag);
    this.append(element);
    return element;
  }

  createTHead() { return this.add("thead"); }
  createTBody() { return this.add("tbody"); }
  insertRow() { return this.add("tr"); }
  insertCell() { return this.add("td"); }
}

const env = createContext({
  URLSearchParams,
  document: {createElement: tag => new Element(tag)},
  localStorage: {getItem: () => null},
  fetch: async url => {
    const path = url.split("?")[0];
    if (!jsonCache.has(path)) jsonCache.set(path, JSON.parse(read(path)));
    return {ok: true, json: async () => jsonCache.get(path)};
  }
});
const run = source => runInContext(source, env);
for (const [, filename] of read("index.html").matchAll(/<script src="([^"?]+)[^"]*" defer>/g)) {
  const source = read(filename);
  const script = filename === "app.js" ? source.split("const baseLessonCount")[0] : source;
  runInContext(script, env, {filename});
}

env.index = await run("loadLessonIndex()");
assert.equal(env.index.partial, false);
assert.ok(env.index.entries.length >= 3000);
for (const entry of env.index.entries) {
  env.entry = entry;
  env.panel = new Element("section");
  run("renderDictionary(panel, createApiLesson(entry.name, entry.kind), index)");
  await new Promise(resolve => setImmediate(resolve));
  assert.match(env.panel.textContent, /何をするか[\s\S]*戻り値・読み取れる値/, entry.name);
  assert.doesNotMatch(env.panel.textContent, /公式リファレンス|公式例|https?:\/\/|説明を読み込み中|具体的な用途は確認できていません/u, entry.name);
}

const baseLessons = run("lessons");
for (const lesson of baseLessons) {
  env.lesson = lesson;
  env.panel = new Element("section");
  run("renderDictionary(panel, lesson, index)");
  assert.match(env.panel.textContent, /コードと用語を確認する/, lesson.id);
}
console.log(env.index.entries.length + " dictionary entries and " + baseLessons.length + " base lessons passed");
