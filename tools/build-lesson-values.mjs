import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import catalog from "./lesson-catalog.cjs";

// Use the same Pyodide version as the browser's Python worker.
const modulePath = process.argv[2];
if (!modulePath) throw new Error("Usage: node tools/build-lesson-values.mjs /path/to/pyodide.mjs");
const {loadPyodide} = await import(pathToFileURL(resolve(modulePath)));
const dist = new URL("../dist/", import.meta.url);
const {base, api} = await catalog.collectCatalog();
const sources = new Map();
for (const lesson of [...base, ...api]) {
  for (const source of new Set([lesson.data[8], lesson.data[10]])) {
    if (!source) continue;
    const fixture = lesson.fixture || "";
    const checks = source === lesson.data[10] && source !== lesson.data[8] ? lesson.training?.checks || "" : "";
    const identity = fixture || checks ? [fixture, source, checks].join("\0") : source;
    let hash = 0;
    for (let i = 0; i < identity.length; i++) hash = (Math.imul(hash, 31) + identity.charCodeAt(i)) >>> 0;
    const existing = sources.get(hash);
    if (existing && identity !== existing.identity) throw new Error(`Trace hash collision: ${lesson.id}`);
    if (!existing) sources.set(hash, {identity, source, fixture, checks, id: lesson.id});
  }
}
const python = await loadPyodide({
  packageBaseUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/",
  env: {MPLBACKEND: "Agg"}
});
await python.loadPackage(["numpy", "matplotlib", "imageio", "netcdf4", "scipy", "sympy", "pandas"], {messageCallback() {}});
await python.loadPackage(fileURLToPath(new URL("../dist/vendor/f90nml-1.5.0-py2.py3-none-any.whl", import.meta.url)), {messageCallback() {}});
python.runPython(readFileSync(new URL("lesson-value-tracer.py", import.meta.url), "utf8"));
python.runPython("import matplotlib; matplotlib.use('Agg'); import numpy");
const traceExample = python.globals.get("trace_example");
const shards = Array.from({length: 32}, () => ({}));
const missed = [];
let count = 0;
for (const [key, {id, source, fixture, checks}] of sources) {
  const args = [source, fixture, checks];
  const recorded = args.some(text => text.includes("asyncio.run("))
    ? await traceExample.callPromising(...args)
    : traceExample(...args);
  const [lines, error] = JSON.parse(recorded);
  if (error) missed.push([id, error]);
  else shards[key % shards.length][key] = lines;
  if (++count % 400 === 0) console.log(`${count}/${sources.size} snippets`);
}
traceExample.destroy();
const directory = new URL("lesson-values/", dist);
mkdirSync(directory, {recursive: true});
for (const [shard, contents] of shards.entries()) {
  writeFileSync(new URL(`${shard}.json`, directory), JSON.stringify(contents) + "\n");
}
console.log(`Recorded ${sources.size - missed.length}/${sources.size} distinct snippets`);
for (const [id, error] of missed) console.log(`${id} ${error}`);
