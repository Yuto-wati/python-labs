const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dist = path.resolve(__dirname, "../dist");
const read = name => fs.readFileSync(path.join(dist, name), "utf8");
const jsonCache = new Map();
const context = vm.createContext({
  localStorage: {getItem: () => null},
  fetch: async url => {
    const file = url.split("?")[0];
    if (!jsonCache.has(file)) jsonCache.set(file, JSON.parse(read(file)));
    return {ok: true, json: async () => jsonCache.get(file)};
  }
});
for (const [, file] of read("index.html").matchAll(/<script src="([^"?]+)[^"]*" defer>/g)) {
  const source = read(file);
  vm.runInContext(file === "app.js" ? source.split("const baseLessonCount")[0] : source, context, {filename: file});
}

async function collectCatalog() {
  const run = source => vm.runInContext(source, context);
  const base = run("lessons");
  context.index = await run("loadLessonIndex()");
  const api = run("index.entries.map(({name, kind}) => createApiLesson(name, kind))");
  return {base, api};
}

async function collectPracticePlans() {
  const run = source => vm.runInContext(source, context);
  context.index = await run("loadLessonIndex()");
  return run("index.entries.flatMap(({name}) => { const guide = getBeginnerGuide(name); const note = japaneseLessonNotes[name]; const direct = findApiCallExercise(name); const demo = guide?.example || note?.example; const source = demo || direct?.data[8]; return source ? [{name, source, fixture: !demo && Boolean(direct?.fixture), key: codeKey(source)}] : []; })");
}

if (require.main === module) {
  const rows = process.argv.includes("--type-examples")
    ? Promise.resolve(vm.runInContext("[...traceTypeGuides].map(([type, guide]) => [type, guide[2]])", context))
    : process.argv.includes("--fr-research") ? Promise.resolve(vm.runInContext("frAddedPracticeEntries", context))
    : process.argv.includes("--practice-plans") ? collectPracticePlans()
    : process.argv.includes("--foundation-audit") ? collectCatalog().then(({base, api}) => ({
      base, api, studyOrder: vm.runInContext("buildLessonCourse(lessons).study.map(row => row.id)", context),
      questions: vm.runInContext("Object.fromEntries(Object.entries(foundationCheckpoints).map(([id, topic]) => [id, topic.questions]))", context),
      checkpointApis: vm.runInContext("foundationCheckpointTopics.flatMap(topic => topic.apis)", context),
      checklist: vm.runInContext("foundationChecklist", context),
      checklistApis: vm.runInContext("foundationChecklistApis", context)
    })) : collectCatalog();
  rows
    .then(rows => process.stdout.write(JSON.stringify(rows))).catch(error => {
      console.error(error);
      process.exitCode = 1;
    });
}
module.exports = {collectCatalog};
