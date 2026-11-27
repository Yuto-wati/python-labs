import {readFileSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {createContext, runInContext} from "node:vm";
import catalog from "../tools/lesson-catalog.cjs";

const [, , modulePath, selection = "base", reportPath] = process.argv;
if (!modulePath || !["base", "api", "all"].includes(selection)) {
  throw new Error("Usage: node tests/course-exercises.mjs /path/to/pyodide.mjs [base|api|all] [report.json]");
}

const {loadPyodide} = await import(pathToFileURL(resolve(modulePath)));
const runtime = await loadPyodide({
  packageBaseUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/",
  env: {MPLBACKEND: "Agg"}
});
await runtime.loadPackage(["numpy", "matplotlib", "imageio", "netcdf4", "scipy", "sympy", "pandas"], {
  messageCallback() {}
});
await runtime.loadPackage(fileURLToPath(new URL("../dist/vendor/f90nml-1.5.0-py2.py3-none-any.whl", import.meta.url)), {messageCallback() {}});

const worker = {};
let events = [];
const workerSource = readFileSync(new URL("../dist/python-worker.js", import.meta.url), "utf8");
runInContext(workerSource, createContext({
  self: worker,
  importScripts() {},
  loadPyodide: async () => runtime,
  postMessage: event => events.push(event)
}));

const {base, api} = await catalog.collectCatalog();
const lessons = selection === "all" ? [...base, ...api] : selection === "api" ? api : base;
const exercises = lessons.filter(({data}) => data[6]?.trim());
const results = [];
const normalized = string => string.replace(/\r\n?/g, "\n").trimEnd();
const normalizeTemporaryPaths = output => output.replace(/\/tmp\/[A-Za-z0-9_-]+(?=\/output\b)/g, "（一時フォルダ）");
for (const lesson of exercises) {
  const {id, data, fixture, training, group, reference, apiLesson, expectedKind, expectedFigures} = lesson;
  const apiOutput = data[8] === data[10] && lesson.apiPractice?.output || undefined;
  const expected = lesson.expectedOutput ?? (expectedKind === "description" ? undefined : lesson.expected) ?? apiOutput;
  const code = data[10];
  if (!code) {
    results.push({id, group, problem: "Missing exercise solution"});
    continue;
  }
  events = [];
  const checks = training?.checks || "";
  await worker.onmessage({data: {
    code, fixture, checks,
    isolated: Boolean(training || reference || apiLesson),
    inspectVariables: true,
    artifacts: Boolean(checks && training.project)
  }});
  const stdout = normalized(events.filter(({type}) => type === "stdout").map(({text}) => text).join("\n"));
  const figures = events.filter(({type}) => type === "plot").length;
  const artifacts = events.some(({type}) => type === "artifacts");
  const error = events.find(event => event.type === "error");
  const completed = events.some(({type}) => type === "done");
  let problem = "";
  if (error) problem = error.text;
  else if (!completed) problem = "Missing completion event";
  else if (expected !== undefined && normalized(expected) !== normalizeTemporaryPaths(stdout)) problem = "Unexpected output";
  else if (lesson.outputSuffix && stdout.split("\n").at(-1) !== lesson.outputSuffix) problem = "Unexpected final output line";
  else if (expectedFigures !== undefined && expectedFigures !== figures) problem = "Unexpected number of figures";
  else if (checks && training.project && !artifacts) problem = "Missing project artifacts";
  results.push({id, group, stdout, figures, artifacts, checked: Boolean(checks), expected, problem});
  if (problem) console.error(id, problem.split("\n").at(-1), problem === "Unexpected output" ? JSON.stringify({expected, stdout}) : "");
  if (results.length % 100 === 0) console.log("Checked", results.length, "of", exercises.length);
}
if (reportPath) writeFileSync(reportPath, JSON.stringify(results, null, 2) + "\n");
const passed = results.filter(({problem}) => !problem);
console.log("Completed", passed.length, "of", exercises.length, "exercises in", selection);
console.log(passed.filter(row => row.checked).length, "graded by lesson checks and",
  passed.filter(row => row.expected !== undefined).length, "matched an explicit output");
if (passed.length !== exercises.length) process.exitCode = 1;
