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
    this.events = {};
  }

  get textContent() { return this.children.map(item => item instanceof Element ? item.textContent : item).join("\n"); }
  set textContent(value) { this.children = [value]; }
  append(...items) { this.children.push(...items); }
  prepend(...items) { this.children.unshift(...items); }
  replaceChildren(...items) { this.children = items; }
  setAttribute(name, value) { this[name] = value; }
  addEventListener(event, callback) { this.events[event] = callback; }
  removeEventListener(event, callback) { if (this.events[event] === callback) delete this.events[event]; }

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
  document: {createElement: tag => new Element(tag), getElementById: () => null},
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
const withRules = new Set();
const dictionaryPanels = new Map();
const detailedEntries = run("Object.keys(dictionaryBehaviorGuides)");
for (const entry of env.index.entries) {
  env.entry = entry;
  env.panel = new Element("section");
  run("renderDictionary(panel, createApiLesson(entry.name, entry.kind), index)");
  await new Promise(resolve => setImmediate(resolve));
  const content = env.panel.textContent;
  assert.match(content, /何をするか[\s\S]*戻り値・読み取れる値/, entry.name);
  assert.doesNotMatch(content, /公式リファレンス|公式例|https?:\/\/|説明を読み込み中|具体的な用途は確認できていません/u, entry.name);
  if (content.includes("どのルールで動くか")) withRules.add(entry.name);
  if (detailedEntries.includes(entry.name)) dictionaryPanels.set(entry.name, content);
}
for (const name of detailedEntries) assert.ok(withRules.has(name), name);
const sorted = dictionaryPanels.get("builtins.sorted");
assert.match(sorted, /左端から1文字ずつ[\s\S]*Unicode[\s\S]*各要素をその関数に1個ずつ[\s\S]*同点の要素どうしは元の並び[\s\S]*TypeError/);
assert.match(sorted, /sorted\(\[10, 2, 1\]\)\s*\[1, 2, 10\]/);
assert.match(sorted, /sorted\(\['10', '2', '1'\]\)\s*\['1', '10', '2'\]/);
assert.match(dictionaryPanels.get("builtins.list.sort"), /numbers\.sort\(\)[\s\S]*None[\s\S]*alias/);
assert.match(dictionaryPanels.get("builtins.str.split"), /sep=None で 0[\s\S]*\['a  b  '\]/);
const sortedEntry = env.index.entries.find(entry => entry.name === "builtins.sorted");
assert.match(sortedEntry.searchKey, /五十音順/);
for (const name of ["builtins.list.sort", "builtins.str.split", "builtins.list.append"]) {
  assert.equal(env.index.entries.find(entry => entry.name === name)?.kind, "method");
}
console.log(withRules.size + " rule tables, including " + detailedEntries.length + " detailed guides, passed");

const plumeIndex = run("plumeSourceRows");
assert.ok(plumeIndex.length > 200);
for (const [name, kind, , start, end] of plumeIndex) {
  assert.ok(env.index.entries.some(entry => entry.name === name && entry.kind === kind), name);
  assert.ok(env.index.sources.get(name).endsWith("#L" + start + "-L" + end), name);
}
env.panel = new Element("section");
run('renderDictionary(panel, createApiLesson("plume.section_views.SectionViews.draw_frame", "method"), index)');
const sourceReader = env.panel.children.find(child => child.className?.includes("plume-source-reader"));
assert.equal(sourceReader.children[0].textContent, "コードを読む");
sourceReader.open = true;
await sourceReader.events.toggle();
const frameEntry = jsonCache.get("plume-source/section_views.json").entries["plume.section_views.SectionViews.draw_frame"];
assert.ok(sourceReader.textContent.includes(`研究リポジトリの ${frameEntry.start}〜${frameEntry.end} 行を開く`));
assert.ok(sourceReader.textContent.includes(frameEntry.notes.sections[0][2]));
assert.match(sourceReader.textContent, /color_settings/);
const sourceCode = sourceReader.children[1].children.find(child => child.children[0]?.textContent === "元のコードを表示する");
assert.equal(sourceCode.children.length, 1);
sourceCode.open = true;
sourceCode.events.toggle();
const [, listing] = sourceCode.children[1].children;
assert.ok(listing.children.some(child => child.className === "py-keyword"));
assert.equal(listing.children.map(child => child instanceof Element ? child.textContent : child).join(""),
  jsonCache.get("plume-source/section_views.json").entries["plume.section_views.SectionViews.draw_frame"].code);


const researchSourcesUnderTest = [
  ["plume.froude.reduced_gravity", "function", "froude"],
  ["plume.section_views.SectionViews.draw_frame", "method", "section_views"],
  ["plume.section_views.SectionViews", "class", "section_views"],
  ["plume.froude", "module", "froude"]
];
const editorControls = new Map();
env.editorControls = editorControls;
env.editorTestLessons = [];
env.editorTestCode = new Element("textarea");
env.confirm = () => true;
const appSource = read("app.js");
runInContext(`
  {
    const lessons = editorTestLessons;
    let selected = 0;
    const state = {kinaco: {}, checkpoints: {}};
    const code = editorTestCode;
    const $ = id => {
      if (!editorControls.has(id)) editorControls.set(id, document.createElement("div"));
      return editorControls.get(id);
    };
    const document = {createElement: globalThis.document.createElement, querySelectorAll: () => []};
    const window = {confirm};
    const active = null;
    const compactLayout = {matches: false};
    const setCode = value => { code.value = value; };
    const save = () => {};
    const draftKey = lesson => lesson.id;
    const startsInPractice = () => false;
    const lessonDraft = () => undefined;
    const lessonSample = lesson => lesson.data[8];
    const invalidateVariableTypes = () => {};
    const updateLines = () => {};
    code.focus = () => {};
    ${appSource.slice(appSource.indexOf("function practiceState("), appSource.indexOf("function renderNav("))}
    ${appSource.slice(appSource.indexOf("function resetEditorCode("), appSource.indexOf('$("reset").onclick = resetEditorCode;'))}
    ${appSource.slice(appSource.indexOf('code.addEventListener("input", () => {'), appSource.indexOf('code.addEventListener("scroll",'))}
    globalThis.researchEditorTest = {
      select(index) {
        selected = index;
        loadEditorMode(lessons[selected], practiceState().mode);
      },
      switchEditorMode, openResearchCode, resetEditorCode,
      mode: () => practiceState().mode,
      draft: mode => practiceState().drafts[mode]
    };
  }
`, env, {filename: "app.js research editor tests"});
const editorTest = env.researchEditorTest;
for (const [name, kind, shard] of researchSourcesUnderTest) {
  env.plumeSelection = run(`createApiLesson(${JSON.stringify(name)}, ${JSON.stringify(kind)})`);
  env.editorTestLessons.push(env.plumeSelection);
  editorTest.select(env.editorTestLessons.length - 1);
  editorTest.switchEditorMode("blank");
  const exerciseDraft = "print(7)  # 手元の練習\n";
  env.editorTestCode.value = exerciseDraft;
  env.editorTestCode.events.input();
  env.panel = new Element("section");
  env.openResearchCode = () => editorTest.openResearchCode(env.plumeSelection);
  run("renderDictionary(panel, plumeSelection, index, openResearchCode)");
  const actions = env.panel.children.find(child => child.className === "plume-source-actions");
  const [button] = actions.children;
  assert.equal(button.textContent, "研究コードをコード欄に移す");
  const clicking = button.onclick();
  assert.equal(button.disabled, true);
  await clicking;
  assert.equal(button.disabled, false);
  assert.equal(editorTest.mode(), "research");
  const original = jsonCache.get(`plume-source/${shard}.json`).entries[name];
  assert.equal(env.editorTestCode.value, original.code, name);
  assert.equal(editorControls.get("research-origin").href, original.url);
  assert.equal(editorControls.get("research-origin").textContent, `研究リポジトリの ${original.start}〜${original.end} 行`);
  assert.equal(editorControls.get("check").hidden, true);
  env.editorTestCode.value += "\n# 研究用の編集";
  env.editorTestCode.events.input();
  editorTest.switchEditorMode("blank");
  assert.equal(env.editorTestCode.value, exerciseDraft);
  await button.onclick();
  assert.equal(env.editorTestCode.value, original.code + "\n# 研究用の編集");
  editorTest.resetEditorCode();
  assert.equal(env.editorTestCode.value, original.code);
  assert.equal(editorTest.draft("research"), undefined);
  assert.equal(editorTest.draft("blank"), exerciseDraft);
}
env.panel = new Element("section");
run('renderDictionary(panel, createApiLesson("numpy.mean", "function"), index, openResearchCode)');
assert.ok(!env.panel.children.some(child => child.className === "plume-source-actions"));
console.log("Research editor preserved four exact sources, independent drafts, and origin links");


const outlineChapters = run("foundationOutlineChapters()");
const researchTools = run("researchToolLessons");
assert.equal(run("foundationOutlineParts.length"), 8);
assert.equal(outlineChapters.length, 21);
const covered = outlineChapters.flatMap(chapter => chapter.ids);
assert.deepEqual([...covered], [...run("foundationOrder")]);
assert.equal(new Set(covered).size, covered.length);
assert.deepEqual(Array.from(outlineChapters, chapter => chapter.ids.filter(id => !id.startsWith("checkpoint-")).length),
  [12, 26, 18, 17, 14, 22, 27, 21, 22, 33, 18, 17, 25, 29, 23, 23, 9, 4,
    12, researchTools.length - 36 - 12 - 11, 11]);
assert.ok(outlineChapters.every(chapter => chapter.ids[0] === chapter.id));
const outlineLinkIds = new Set(run("lessons").map(lesson => lesson.id));
assert.ok(covered.every(id => outlineLinkIds.has("fundamentals-" + id)));
assert.equal(run('startInFoundationOutline(null, undefined)'), true);
assert.equal(run('startInFoundationOutline("foundation-outline", "fundamentals-functions")'), true);
assert.equal(run('startInFoundationOutline(null, "fundamentals-functions")'), false);
assert.equal(run('startInFoundationOutline("fundamentals-execution", undefined)'), false);
const nextLesson = read("index.html").match(/id="outline-next"[^>]*href="index\.html\?lesson=([^"]+)"/)?.[1];
assert.equal(nextLesson, "fundamentals-" + outlineChapters[0].id);

const baseLessons = run("lessons");
env.practiceLesson = baseLessons.find(lesson => lesson.id === "fundamentals-execution");
env.sample = env.practiceLesson.data[8];
env.solution = env.practiceLesson.data[10];
for (const template of [env.sample, env.solution]) {
  env.legacyDraft = template;
  const migrated = run("restoreEditorSession(practiceLesson, {mode: 'example', drafts: {starter: legacyDraft}}, legacyDraft, sample, 'starter')");
  assert.equal(migrated.mode, "starter");
  assert.equal(migrated.drafts.starter, undefined);
}
for (const draft of ["", "print(42)\n# 作業中"]) {
  env.legacyDraft = draft;
  const migrated = run("restoreEditorSession(practiceLesson, undefined, legacyDraft, sample, 'starter')");
  assert.equal(migrated.mode, "starter");
  assert.equal(migrated.drafts.starter, draft);
}
const savedPractice = run("restoreEditorSession(practiceLesson, {mode: 'blank', passed: 'starter', drafts: {starter: solution, blank: 'print(5)'}}, undefined, sample, 'starter')");
assert.equal(savedPractice.mode, "blank");
assert.equal(savedPractice.passed, "starter");
assert.equal(savedPractice.drafts.starter, env.solution);
assert.equal(savedPractice.drafts.blank, "print(5)");
const referenceExercises = baseLessons.filter(lesson => /^reference-\d+$/.test(lesson.id));
assert.equal(referenceExercises.length, 12);
assert.equal(new Set(referenceExercises.map(lesson => lesson.data[6])).size, referenceExercises.length);
for (const lesson of referenceExercises) {
  const [, , , , , , task, hint, example, starter, solution] = lesson.data;
  assert.ok(task && hint && starter && solution && lesson.expected, lesson.id);
  assert.equal(new Set([example, starter, solution]).size, 3, lesson.id);
}
const inspectLesson = baseLessons.find(lesson => lesson.id === "reference-inspect");
assert.ok(inspectLesson.data.slice(6).every(Boolean) && inspectLesson.expected);
for (const lesson of baseLessons) {
  env.lesson = lesson;
  env.panel = new Element("section");
  run("renderDictionary(panel, lesson, index)");
  assert.match(env.panel.textContent, /コードと用語を確認する/, lesson.id);
}
console.log(env.index.entries.length + " dictionary entries and " + baseLessons.length + " base lessons passed");

env.lesson = env.practiceLesson;
env.panel = new Element("section");
run("renderDictionary(panel, lesson, index)");
assert.match(env.panel.textContent, /print\(3\)[\s\S]*print\(7\)[\s\S]*出力が合ったので次へ/);
assert.doesNotMatch(env.panel.textContent, /callable\(\)|upper\(\)|None|補助つき|判定する|終了/);
assert.equal(baseLessons.filter(lesson => String(lesson.id).startsWith("fundamentals-")).length, 336 + researchTools.length);
assert.ok(run('validApiLessonName("copy.copy") && validApiLessonName("copy.deepcopy")'));

env.prerequisites = JSON.parse(read("lesson-prerequisites.json"));
env.course = run("buildLessonCourse(lessons, index.entries)");
env.origins = run("buildPrerequisiteOrigins(prerequisites, course)");
const courseIds = env.course.study.map(item => item.id);
const processingIds = env.course.processing.map(item => item.id);
assert.equal(new Set([...courseIds, ...processingIds]).size, baseLessons.length + env.index.entries.length);
assert.equal(courseIds[0], "fundamentals-execution");
assert.equal(courseIds[1], "fundamentals-comment");
assert.equal(courseIds[2], "fundamentals-names");
assert.ok(courseIds.indexOf("fundamentals-objects") > courseIds.indexOf("fundamentals-names"));
assert.ok(courseIds.indexOf("fundamentals-conditions") < courseIds.indexOf("fundamentals-iteration"));
assert.ok(courseIds.indexOf("fundamentals-iteration") < courseIds.indexOf("fundamentals-mapping"));
assert.ok(courseIds.indexOf("fundamentals-function-call") < courseIds.indexOf("fundamentals-classes"));
assert.ok(courseIds.indexOf("fundamentals-classes") < courseIds.indexOf("fundamentals-attributes"));
assert.ok(courseIds.indexOf("fundamentals-attributes") < courseIds.indexOf("fundamentals-methods"));
assert.ok(courseIds.indexOf("fundamentals-module-basics") < courseIds.indexOf("fundamentals-expression-rules"));
assert.ok(courseIds.indexOf("fundamentals-expression-rules") < courseIds.indexOf("fundamentals-imports"));
assert.ok(courseIds.indexOf("fundamentals-module-basics") < courseIds.indexOf("fundamentals-api-map"));
for (const [before, after] of [
  ["names", "rebind-name"], ["rebind-name", "loop-total"], ["add-values", "loop-total"],
  ["list-item", "sequences"], ["compare-values", "conditions"], ["conditions", "else-branch"], ["else-branch", "equal-values"],
  ["iteration", "loop-total"], ["append-item", "references"], ["mapping", "dict-store"],
  ["functions", "return-value"], ["positional-arguments", "keyword-arguments"],
  ["local-names", "function-call"], ["keyword-arguments", "function-call"],
  ["class-instances", "read-attribute"], ["read-attribute", "self-target"], ["self-target", "classes"],
  ["digit-text", "comprehensions"], ["integer-text", "comprehensions"], ["dict-store", "comprehensions"],
  ["list-comprehension", "filter-comprehension"], ["filter-comprehension", "comprehensions"],
  ["split-label", "last-item"], ["last-item", "sorting"],
  ["unpack-assign", "enumerate-loop"], ["unpack-assign", "zip-loop"],
  ["list-remove", "loop-mutation-pitfall"], ["bool-and", "while-update"],
  ["str-len", "escape"], ["str-repr", "str-lstrip"], ["str-repr", "str-rstrip"],
  ["slice-reverse", "str-slice"], ["str-len", "sort-key"], ["round-value", "fstring-decimals"],
  ["unpack-assign", "dict-items"], ["test-none", "dict-get"], ["dict-pop-del", "dict-delete"],
  ["sort-numbers", "set-ops"], ["nested-loop", "comprehension-nested"], ["module-basics", "deep-copy"]
]) {
  const first = courseIds.indexOf("fundamentals-" + before);
  assert.ok(first >= 0 && first < courseIds.indexOf("fundamentals-" + after), before + " → " + after);
}
assert.ok(courseIds.indexOf(3) < courseIds.indexOf("fundamentals-indexing"));
assert.ok(courseIds.indexOf("api:matplotlib.colors.LogNorm") < courseIds.indexOf("api:matplotlib.colors.LogNorm.autoscale_None"));
assert.ok(processingIds.indexOf("tutorial-advection-diffusion") < processingIds.indexOf("kinaco-ssh"));
const frPaths = run("frLearningPaths");
const frLessonIds = frPaths.flatMap(path => Array.from(path.lessons, ([id]) => id));
assert.equal(new Set(frLessonIds).size, frLessonIds.length);
assert.deepEqual(Array.from(courseIds.filter(id => String(id).startsWith("kinaco-fr-"))), Array.from(frLessonIds));
for (const path of frPaths) {
  assert.ok(path.finalTitle ? path.lessons.length > 0 : path.steps.length > 1, path.id);
  assert.equal(path.lessons.at(-1)[0], "kinaco-fr-" + path.id);
  for (const [id] of path.lessons.slice(0, -1)) {
    const lesson = baseLessons.find(item => item.id === id);
    assert.ok(lesson?.training?.checks && lesson.data[6] && lesson.data[9], id);
    assert.match(lesson.data.slice(4, 6).join(" "), /href=["']index\.html\?lesson=/, id);
  }
}
assert.equal(env.origins.study.get("api:builtins.print"), "fundamentals-execution");
assert.equal(env.origins.study.get("syntax:assign"), "fundamentals-names");
assert.equal(env.origins.study.get("syntax:for"), "fundamentals-iteration");
assert.equal(env.origins.study.get("library:matplotlib.pyplot"), "fundamentals-research-matplotlib-use");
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
for (const [name, practice] of run("Object.entries(frAnalysisPracticeEntries)")) {
  const lesson = apiLessons.find(lesson => lesson.apiLesson.name === name);
  assert.ok(lesson?.apiPractice, name + " has a searchable exercise");
  assert.equal(lesson.data[10], practice.solution, name + " uses the research exercise");
}
assert.equal(frPaths[0].id, "notebook-settings");
const research = run("Object.entries(frAddedPracticeEntries)");
const localizedFr = JSON.parse(read("dictionary-ja-search.json"));
assert.equal(research.length, 47);
for (const [name, practice] of research) {
  const id = "api:" + name;
  const lesson = apiLessons.find(lesson => lesson.id === id);
  assert.equal(lesson?.training?.checks, practice.checks, id);
  assert.notEqual(practice.starter, practice.solution, id);
  assert.equal(localizedFr[name], practice.purpose, id);
  assert.ok(courseIds.indexOf(id) < courseIds.indexOf("kinaco-fr-step-path-priority"), id);
}
assert.equal(courseIds.indexOf("api:f90nml.read"), courseIds.indexOf("kinaco-grid") + 1);
let practiceCount = 0;
for (const lesson of apiLessons) {
  const [, , , goal, , , task, , example, starter, solution] = lesson.data;
  assert.match(goal, /[ぁ-んァ-ヶ一-龠]/u, lesson.id);
  assert.doesNotMatch([example, starter, solution].join("\n"), /import inspect|inspect\.signature/, lesson.id);
  env.lesson = lesson;
  const links = run("apiPreparationLessons(lesson.apiLesson.name, lesson.apiLesson.type, origins.byName)");
  assert.ok(links.length, lesson.id);
  for (const [destination] of links) {
    assert.ok(courseIds.indexOf(destination) >= 0 && courseIds.indexOf(destination) < courseIds.indexOf(lesson.id), lesson.id + " → " + destination);
  }
  if (!lesson.apiPractice) {
    assert.equal(example, lesson.apiExample?.example ?? "", lesson.id);
    assert.ok(!task && !starter && !solution, lesson.id);
    const check = lesson.knowledgeCheck;
    assert.ok(check?.answer && check.binding && check.feedback && check.prompt, lesson.id);
    assert.equal(new Set([check.answer, ...check.alternatives]).size, 3, lesson.id);
    env.panel = new Element("section");
    run("renderApiKnowledgeCheck(panel, lesson)");
    const choices = env.panel.children.find(element => element.className === "knowledge-choices");
    assert.equal(choices?.children.length, 3, lesson.id);
    choices.children.find(choice => choice.textContent !== check.answer).events.click();
    assert.match(env.panel.children.at(-1).textContent, /^正解は「/);
    choices.children.find(choice => choice.textContent === check.answer).events.click();
    assert.match(env.panel.children.at(-1).textContent, /^正解です。/);
    continue;
  }
  practiceCount++;
  assert.ok(example && starter && solution && lesson.apiPractice.expected, lesson.id);
  assert.match(task, /[ぁ-んァ-ヶ一-龠]/u, lesson.id);
  assert.ok(env.prerequisites.lessons[lesson.id]?.length, lesson.id);
  assert.doesNotMatch(task, /引数と戻り値を調べ、最小の入力|見本と同じ操作|見本と同じ効果|見本の入力を使って/, lesson.id);
}
const arccosh = apiLessons.find(lesson => lesson.id === "api:numpy.arccosh");
assert.match(arccosh.data[8], /np\.arccosh\(values\)/);
assert.match(arccosh.data[9], /\[1\.0, 3\.0\]/);
assert.match(arccosh.apiPractice.output, /1\.316958/);
assert.match(arccosh.apiPractice.expected, /1\.762747/);
assert.ok(practiceCount > 2150);
const starterFor = name => apiLessons.find(lesson => lesson.id === "api:" + name).data[9];
assert.match(starterFor("numpy.argmin"), /print\(np\.argmax\(a, axis=1\)\)\nprint\(\.\.\.\)/);
assert.match(starterFor("builtins.any"), /^print\(all\(\[True, False\]\), \.\.\.\)/);
assert.match(starterFor("numpy.ndarray.__iadd__"), /\n\.\.\.  # ここに処理を書く\nprint\(values\)/);
assert.match(starterFor("numpy.polynomial.chebyshev.Chebyshev.__call__"), /series = Series\(coefficients\)\nresult = \.\.\./);
console.log(practiceCount + " concrete API exercises and " + (apiLessons.length - practiceCount) + " API reading exercises passed");

const traceKeys = new Set();
function recordedValues(lesson, source, checks) {
  const identity = lesson.fixture || checks ? [lesson.fixture, source, checks].join("\0") : source;
  env.identity = identity;
  const key = run("codeKey(identity)");
  const path = `lesson-values/${Number(key) % 32}.json`;
  if (!jsonCache.has(path)) jsonCache.set(path, JSON.parse(read(path)));
  traceKeys.add(key);
  return jsonCache.get(path)[key];
}
for (const lesson of [...baseLessons, ...apiLessons]) {
  const example = lesson.data[8];
  if (example) assert.ok(recordedValues(lesson, example), lesson.id + " example");
  const answer = lesson.data[10];
  if (answer && answer !== example) assert.ok(recordedValues(lesson, answer, lesson.training?.checks), lesson.id + " answer");
}
const guidedLessons = baseLessons.filter(lesson => lesson.training?.guided);
const guidedFoundations = new Set(guidedLessons.map(lesson => lesson.id).filter(id => id.startsWith("fundamentals-")));
assert.equal(guidedFoundations.size, 335 + researchTools.length);
for (const [id, [prerequisite]] of Object.entries(run("({...writingPrerequisites, ...arithmeticPrerequisites, ...comparisonPrerequisites, ...tuplePrerequisites, ...loopPrerequisites, ...textPrerequisites, ...mappingPrerequisites, ...functionPrerequisites, ...classPrerequisites, ...flowPrerequisites, ...advancedSyntaxPrerequisites})"))) {
  const position = courseIds.indexOf("fundamentals-" + id);
  const previous = courseIds.indexOf("fundamentals-" + prerequisite);
  assert.ok(previous >= 0 && previous < position, id + " follows " + prerequisite);
}
for (const {id, prior: [prerequisite], api} of researchTools) {
  const position = courseIds.indexOf("fundamentals-" + id);
  assert.ok(position > courseIds.indexOf("fundamentals-" + prerequisite));
  assert.ok(courseIds.includes("fundamentals-" + prerequisite));
  for (const [name, kind] of api) {
    assert.ok(env.index.entries.some(entry => entry.name === name && entry.kind === kind), name);
    env.researchToolName = name;
    assert.ok(run("validApiLessonName(researchToolName)"), name);
  }
}
assert.ok(courseIds.slice(0, guidedFoundations.size).every(id => guidedFoundations.has(id)));
for (const lesson of guidedLessons) {
  for (const [slot, expected] of [[8, lesson.training.exampleOutput], [10, lesson.expected]]) {
    if (!lesson.data[slot]) continue;
    const checks = slot === 10 ? lesson.training.checks : undefined;
    const events = Object.values(recordedValues(lesson, lesson.data[slot], checks)).flat();
    const printed = events.filter(([action]) => action === "出力欄に表示される文字").map(([, text]) => text);
    if (lesson.id === "fundamentals-print-end") {
      // The two source lines write separate pieces of a single output line.
      assert.deepEqual(printed, slot === 8 ? ["深さ=", "6"] : ["塩分=", "32"]);
      assert.equal(printed.join(""), expected);
    } else {
      // Recorded events are grouped by source line, even when a function runs twice.
      assert.deepEqual(printed.flatMap(text => text.split("\n")).sort(), expected.split("\n").sort(), lesson.id + " displayed values");
    }
  }
}
env.typeTrace = [
  ["関数から返る値", "generator 型の値"],
  ["乱数を作る値", "Generator 型の値"],
  ["文字列", "'generator 型の値'"],
  ["出力欄に表示される文字", "generator 型の値"]
];
const examplesForTypes = run("dictionaryValueFlow(typeTrace, 'pending = depths()')");
assert.match(examplesForTypes.textContent, /ジェネレーター（generator）[\s\S]*NumPyの乱数を作る道具（Generator）/);
assert.match(examplesForTypes.textContent, /'generator 型の値'\s*出力欄に表示される文字\s*generator 型の値/);
assert.match(examplesForTypes.textContent, /print\(next\(pending\)\)[\s\S]*最初の yield で 10[\s\S]*2回目は続きから 20/);
const unknownTypes = new Set();
const describeValue = run("traceValueDescription");
for (const [filename, shard] of jsonCache) {
  if (!filename.startsWith("lesson-values/")) continue;
  const types = new Map();
  for (const rows of Object.values(shard)) {
    for (const events of Object.values(rows)) {
      for (const [action, value] of events) describeValue(action, value, types);
    }
  }
  for (const [type, {guide}] of types) {
    if (!guide) unknownTypes.add(type);
  }
}
assert.deepEqual([...unknownTypes], []);
console.log(run("traceTypeGuides.size") + " type example guides cover the recorded labels");

const sorting = baseLessons.find(lesson => lesson.id === "fundamentals-sorting");
const sortingTrace = recordedValues(sorting, sorting.data[10]);
assert.deepEqual(sortingTrace[3].slice(0, 9).map(([, value]) => value), [
  "'S.10'", "'.'", "['S', '10']", "['S', '10']", "-1", "'10'", "'10'", "10", "10"
]);
assert.deepEqual(sortingTrace[2].map(([, value]) => value), ["name = 'S.10'", "name = 'S.2'", "name = 'S.1'"]);
assert.ok(sortingTrace[6].some(([action, value]) => action.includes("出力欄に表示") && value === "['S.1', 'S.2', 'S.10']"));
assert.equal(sortingTrace[7].at(-1)[1], "True");
const getattr = apiLessons.find(lesson => lesson.id === "api:builtins.getattr");
assert.deepEqual(recordedValues(getattr, getattr.data[8])[5].map(([, value]) => value), [
  "SimpleNamespace(delta_x=500, delta_y=750, note=None)", "'delta_y'", "750", "750"
]);
const functions = baseLessons.find(lesson => lesson.id === "kinaco-trace");
assert.match(recordedValues(functions, functions.data[10], functions.training.checks)[1][0][0], /判定コードから呼ばれた report/);
assert.match(recordedValues(functions, functions.data[10], functions.training.checks)[1][0][1], /values = \[0, None, -2\]/);

async function openWalkthrough(lesson, title) {
  env.lesson = lesson;
  env.panel = new Element("section");
  run("renderDictionary(panel, lesson, index)");
  const details = env.panel.children.find(child => child.tag === "details" && child.children[0].textContent.startsWith(title));
  assert.ok(details, title);
  details.open = true;
  await details.events.toggle();
  return details.textContent;
}
const sortingText = await openWalkthrough(sorting, "解答の書き方");
assert.match(sortingText, /name に文字列 'S\.10'[\s\S]*'\.' を区切り[\s\S]*\['S', '10'\][\s\S]*最後の1個[\s\S]*int\('10'\)[\s\S]*5行目の sorted に渡します/);
assert.match(sortingText, /2回目は name = 'S\.2'[\s\S]*3回目は name = 'S\.1'[\s\S]*出力欄に \['S\.1', 'S\.2', 'S\.10'\]/);
const getattrText = await openWalkthrough(getattr, "見本を1行ずつ読む");
assert.match(getattrText, /getattr\(\) に左から2番目に渡す値\s*'delta_y'[\s\S]*返す値\s*750/);
const stream = baseLessons.find(lesson => lesson.id === "kinaco-stream");
const streamWalk = await openWalkthrough(stream, "見本のコードを1行ずつ読む");
assert.match(streamWalk, /read_one_at_a_time\(\["002", "010"\]\)[\s\S]*ジェネレーター（generator）[\s\S]*準備済み/);
assert.doesNotMatch(streamWalk, /generator 型の値/);
console.log(traceKeys.size + " runtime walkthroughs and the rendered value tables passed");

async function lessonPrerequisites(lesson) {
  env.lesson = lesson;
  env.panel = new Element("section");
  run("renderLessonPrerequisites(panel, lesson, course, index)");
  await new Promise(resolve => setImmediate(resolve));
  return env.panel;
}

function prerequisiteCard(panel, label) {
  for (const group of panel.children.filter(child => child.tag === "details")) {
    const list = group.children.find(child => child.tag === "dl");
    const term = list?.children.findIndex(child => child.tag === "dt" && child.children[0].textContent === label);
    if (term >= 0) return [list.children[term], list.children[term + 1]];
  }
}

const floatLesson = apiLessons.find(lesson => lesson.id === "api:builtins.float");
const floatPrerequisites = await lessonPrerequisites(floatLesson);
assert.ok(floatPrerequisites.children.some(child => child.children[0]?.href === "index.html?lesson=fundamentals-expression-rules"));
const [nameTerm, nameCard] = prerequisiteCard(floatPrerequisites, "__name__");
assert.match(nameTerm.textContent, /例題 4行目/);
assert.match(nameCard.textContent, /print\(type\(text\).__name__, type\(temperature\).__name__\)/);
assert.match(nameCard.textContent, /丸括弧に '18\.5' が渡ります[\s\S]*型 str[\s\S]*文字列 'str'/);
assert.match(nameCard.textContent, /丸括弧に 18\.5 が渡ります[\s\S]*型 float[\s\S]*文字列 'float'[\s\S]*str float/);

const exceptionLesson = baseLessons.find(lesson => lesson.id === "fundamentals-exceptions");
assert.equal(prerequisiteCard(await lessonPrerequisites(exceptionLesson), "__name__"), undefined);
assert.doesNotMatch(exceptionLesson.data[8], /except ValueError as/);
const exceptionWithName = baseLessons.find(lesson => lesson.id === "kinaco-fr-step-grammar-shape-guard");
const [, exceptionCard] = prerequisiteCard(await lessonPrerequisites(exceptionWithName), "__name__");
assert.match(exceptionCard.textContent, /ValueError が起きたときのエラー情報[\s\S]*型 ValueError[\s\S]*文字列 'ValueError'/);

const csvLesson = baseLessons.find(lesson => lesson.id === "tutorial-csv-controls");
const [, stringIOCard] = prerequisiteCard(await lessonPrerequisites(csvLesson), "__name__");
assert.match(stringIOCard.textContent, /StringIO\.__name__[\s\S]*ドットの左側に書かれた StringIO[\s\S]*文字列 'StringIO'/);
assert.equal(run('prerequisiteIdentity("api:io.StringIO.__name__")'), "attribute:__name__");
assert.match(run('prerequisiteExplanation("special:__name__")[1]'), /sensor\.py[\s\S]*'__main__'[\s\S]*'sensor'/);

const names = baseLessons.find(lesson => lesson.id === "fundamentals-names");
const [, assignment] = prerequisiteCard(await lessonPrerequisites(names), "代入 =");
const assignmentContext = assignment.children.find(item => item.tag === "details");
assert.match(assignmentContext.textContent, /depth = 3/);
assignmentContext.open = true;
await assignmentContext.events.toggle();
assert.match(assignmentContext.textContent, /depth に入れる値\s*3/);

const files = baseLessons.find(lesson => lesson.id === "fundamentals-files");
const filePrerequisites = await lessonPrerequisites(files);
const [, withCard] = prerequisiteCard(filePrerequisites, "準備と後片付けをまとめる with");
const [, pathOpenCard] = prerequisiteCard(filePrerequisites, "pathlib.Path.open");
const withContext = withCard.children.find(item => item.tag === "details");
const openContext = pathOpenCard.children.find(item => item.tag === "details");
assert.equal(withContext.open, true);
assert.equal(openContext.open, true);
assert.match(withContext.textContent, /as file[\s\S]*字下げ[\s\S]*自動で閉じます[\s\S]*file\.write\('集計開始'\)[\s\S]*True 集計開始/);
assert.match(openContext.textContent, /demo_summary\.txt[\s\S]*mode に渡す値 → 'w'[\s\S]*なければ作り[\s\S]*開いた時点で中身を空[\s\S]*encoding に渡す値 → 'utf-8'[\s\S]*文字として操作するための値が返ります[\s\S]*TextIOWrapper/);
assert.doesNotMatch(withContext.textContent + openContext.textContent, /左から1番目に渡す値|f\.seek/);

const filesExample = await openWalkthrough(files, "見本のコードを1行ずつ読む");
assert.match(filesExample, /'demo_summary\.txt'[\s\S]*開いた時点で中身を空[\s\S]*開いた結果[\s\S]*TextIOWrapper[\s\S]*書いた文字数の 4[\s\S]*出力欄に True 集計開始/);
const filesSolution = await openWalkthrough(files, "解答の書き方");
assert.match(filesSolution, /mode に渡す値 → 'w'[\s\S]*mode に渡す値 → 'r'[\s\S]*末尾まで読みます[\s\S]*出力欄に 有効点数: 2/);

const contextLesson = baseLessons.find(lesson => lesson.id === "fundamentals-contexts");
const contextExample = await openWalkthrough(contextLesson, "見本のコードを1行ずつ読む");
assert.match(contextExample, /path\.open\('w'\) は実行されません[\s\S]*enter_result に None[\s\S]*as writer[\s\S]*結果は False[\s\S]*7行目を飛ばします[\s\S]*print に渡る1番目の引数は、この真偽値 True/);
assert.match(contextExample, /print\(path\)[\s\S]*optional\.txt[\s\S]*print\(writer\)[\s\S]*None[\s\S]*print\(writer is not None\)[\s\S]*False/);
assert.match(contextExample, /write を True に変えた場合[\s\S]*引数 mode に入ります[\s\S]*引数 text に入り[\s\S]*戻り値は書いた文字数の 6[\s\S]*この場合の出力欄\s*False/);
assert.doesNotMatch(env.panel.textContent, /見本に出てくる書き方|真と偽を組み合わせる|対象の名前の後ろに操作を書く/);
assert.match(await openWalkthrough(contextLesson, "練習用コードを1行ずつ読む"), /station\.txt[\s\S]*False と True/);
const contextSolution = await openWalkthrough(contextLesson, "解答の書き方");
assert.match(contextSolution, /書いた文字の数の2/);
assert.match(contextSolution, /このコードで出力欄に出る文字\s*True\s*False\s*沿岸/);
env.source = "if enabled:\n    send(value)\nprint(enabled)";
env.values = {1: [["if に渡る判定結果", "False"]], 3: [["出力欄に表示される文字", "False"]]};
assert.match(run("walkthroughBranchNotes(source, values).get(2)"), /1行目の条件が False.*飛ばされます/);
assert.equal(run("walkthroughBranchNotes(source, values).has(3)"), false);
env.values[1].push(["if に渡る判定結果", "True"]);
assert.equal(run("walkthroughBranchNotes(source, values).has(2)"), false);
console.log("Concrete context values, skipped branches, and alternative output passed");

const memberData = JSON.parse(read("lesson-members.json"));
const decodedMembers = rows => (rows ?? []).map(([term, spot]) => [...memberData.terms[term], spot]);
assert.deepEqual(decodedMembers(memberData.examples.ExitStack).filter(([, , , , use]) => use === "pass"), [
  ["items.append", "items", "builtins.list", "builtins.list.append", "pass", 4]
]);
assert.equal(decodedMembers(memberData.examples.ExitStack).filter(([, , , name, use]) => name === "contextlib.ExitStack.callback" && use === "call").length, 2);
assert.ok(decodedMembers(memberData.examples.DictWriter).some(([, receiver, owner, name]) => receiver === "w" && owner === "csv.DictWriter" && name.endsWith(".writerow")));
assert.ok(decodedMembers(memberData.examples.Generator).some(([, receiver, owner, name]) => receiver === "rng" && owner === "numpy.random.Generator" && name.endsWith(".integers")));
assert.ok(decodedMembers(memberData.lessons["api:json.loads"]).some(([, receiver, owner, name]) => receiver === "json" && owner === "json" && name === "json.loads"));
const exitStack = apiLessons.find(lesson => lesson.id === "api:contextlib.ExitStack");
env.lesson = exitStack;
env.panel = new Element("section");
run("renderDictionary(panel, lesson, index)");
await new Promise(resolve => setImmediate(resolve));
const registration = env.panel.children.find(item => item.tag === "details" && item.children[0].textContent.startsWith("登録した2件"));
assert.ok(registration?.open);
const inventory = registration.children.find(item => item.tag === "section");
assert.ok(registration.children.indexOf(inventory) < registration.children.findIndex(item => item.tag === "pre"));
assert.match(inventory.textContent, /このリストの末尾に1個追加する処理[\s\S]*丸括弧がないので、処理そのもの[\s\S]*items は \[\] のまま[\s\S]*items\.append\('後に登録'\)[\s\S]*\['後に登録', '先に登録'\]/);
const library = inventory.children.find(item => item.tag === "details");
const exitMethods = library.children.find(item => item.tag === "details" && item.children[0].textContent.includes("ExitStack"));
assert.ok(exitMethods?.open);
const methodTable = exitMethods.children.find(item => item.tag === "table");
assert.equal(methodTable.children.find(item => item.tag === "tbody").children.length, 5);
for (const method of ["callback", "enter_context", "push", "pop_all", "close"]) {
  assert.ok(methodTable.textContent.includes("stack." + method + "("));
}
console.log("Module aliases, object members, and the ExitStack example inventory passed");

const openLesson = apiLessons.find(lesson => lesson.id === "api:pathlib.Path.open");
const openExample = await openWalkthrough(openLesson, "見本を1行ずつ読む");
assert.match(openExample, /mode に渡す値 → 'rb'[\s\S]*バイト列として操作するための値が返ります/);
console.log("Prerequisite cards point to the exact code and explain its actual values");

const expressionLesson = baseLessons.find(lesson => lesson.id === "fundamentals-expression-rules");
env.lesson = expressionLesson;
env.panel = new Element("section");
run("renderDictionary(panel, lesson, index)");
const expressionGuide = env.panel.textContent;
assert.match(expressionGuide, /reading\.offset\(2\)[\s\S]*self は水深30[\s\S]*整数30です[\s\S]*30を呼ぼうとするため TypeError/);
assert.match(expressionGuide, /\(2 \+ 3\) \* 4[\s\S]*\(5,\) は5を1つ入れたタプル/);
assert.match(expressionGuide, /_Reading__depth[\s\S]*__name__ は名前を読む項目[\s\S]*__depth__ という名前を作るだけ[\s\S]*文字列 'int'/);
const expressionOutput = Object.values(recordedValues(expressionLesson, expressionLesson.data[10])).flat()
  .filter(([action]) => action === "出力欄に表示される文字").map(([, value]) => value);
assert.deepEqual(expressionOutput, ["True", "21", "18", "int", "Reading"]);
