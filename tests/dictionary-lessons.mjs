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

env.prerequisites = JSON.parse(read("lesson-prerequisites.json"));
env.course = run("buildLessonCourse(lessons, index.entries)");
env.origins = run("buildPrerequisiteOrigins(prerequisites, course)");
const courseIds = env.course.study.map(item => item.id);
const processingIds = env.course.processing.map(item => item.id);
assert.equal(new Set([...courseIds, ...processingIds]).size, baseLessons.length + env.index.entries.length);
assert.equal(courseIds[0], "fundamentals-execution");
assert.equal(courseIds[1], "fundamentals-names");
assert.equal(courseIds[2], "fundamentals-objects");
assert.ok(courseIds.indexOf("fundamentals-conditions") < courseIds.indexOf("fundamentals-iteration"));
assert.ok(courseIds.indexOf("fundamentals-iteration") < courseIds.indexOf("fundamentals-mapping"));
assert.ok(courseIds.indexOf("fundamentals-function-call") < courseIds.indexOf("fundamentals-classes"));
assert.ok(courseIds.indexOf("fundamentals-classes") < courseIds.indexOf("fundamentals-attributes"));
assert.ok(courseIds.indexOf("fundamentals-attributes") < courseIds.indexOf("fundamentals-methods"));
assert.ok(courseIds.indexOf("fundamentals-module-basics") < courseIds.indexOf("fundamentals-api-map"));
assert.ok(courseIds.indexOf(3) < courseIds.indexOf("fundamentals-indexing"));
assert.ok(courseIds.indexOf("api:matplotlib.colors.LogNorm") < courseIds.indexOf("api:matplotlib.colors.LogNorm.autoscale_None"));
assert.ok(processingIds.indexOf("tutorial-advection-diffusion") < processingIds.indexOf("kinaco-ssh"));
assert.equal(env.origins.study.get("api:builtins.print"), "fundamentals-execution");
assert.equal(env.origins.study.get("syntax:assign"), "fundamentals-names");
assert.equal(env.origins.study.get("syntax:for"), "fundamentals-iteration");
assert.equal(env.origins.study.get("library:matplotlib.pyplot"), 5);
assert.equal(env.origins.processing.get("library:netCDF4"), "tutorial-netcdf");
assert.ok(!env.origins.study.has("library:netCDF4"));

for (const lesson of baseLessons) {
  assert.ok(env.prerequisites.lessons[lesson.id]?.length, lesson.id);
}
for (const key of env.prerequisites.terms) {
  env.topic = key;
  const explanation = run("prerequisiteExplanation(topic, index)");
  assert.ok(explanation?.[0], key);
  assert.match(explanation[1], /[ぁ-んァ-ヶ一-龠]/u, key);
}
for (const rows of Object.values(env.prerequisites.lessons)) {
  for (const [term, spot] of rows) {
    assert.ok(env.prerequisites.terms[term] && Number.isInteger(spot) && spot > 0 && spot < 30_000);
  }
}
console.log(env.prerequisites.terms.length + " code concepts and the study sequence passed");

const apiLessons = run("index.entries.map(({name, kind}) => createApiLesson(name, kind))");
let practiceCount = 0;
for (const lesson of apiLessons) {
  const [, , , goal, , , task, , example, starter, solution] = lesson.data;
  assert.match(goal, /[ぁ-んァ-ヶ一-龠]/u, lesson.id);
  assert.doesNotMatch([example, starter, solution].join("\n"), /import inspect|inspect\.signature/, lesson.id);
  if (!lesson.apiPractice) {
    assert.equal(example, "", lesson.id);
    continue;
  }
  practiceCount++;
  assert.ok(example && starter && solution && lesson.apiPractice.expected, lesson.id);
  assert.match(task, /[ぁ-んァ-ヶ一-龠]/u, lesson.id);
  assert.ok(env.prerequisites.lessons[lesson.id]?.length, lesson.id);
  assert.doesNotMatch(task, /引数と戻り値を調べ、最小の入力/, lesson.id);
}
const arccosh = apiLessons.find(lesson => lesson.id === "api:numpy.arccosh");
assert.match(arccosh.data[8], /np\.arccosh\(values\)/);
assert.match(arccosh.data[9], /\[1\.0, 3\.0\]/);
assert.match(arccosh.apiPractice.output, /1\.316958/);
assert.match(arccosh.apiPractice.expected, /1\.762747/);
assert.ok(practiceCount > 1400);
console.log(practiceCount + " concrete API practices passed");
