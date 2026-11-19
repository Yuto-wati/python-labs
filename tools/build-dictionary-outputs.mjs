import {readFileSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {createContext, runInContext} from "node:vm";

// Supply the pyodide.mjs entry point of the installed Pyodide 0.27.7 npm package.
const modulePath = process.argv[2];
if (!modulePath) throw new Error("Usage: node tools/build-dictionary-outputs.mjs /path/to/pyodide.mjs");
const {loadPyodide} = await import(pathToFileURL(resolve(modulePath)));
const root = new URL("../dist/", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const context = createContext();
for (const file of ["lesson-notes.js", "dictionary-guides.js", "dictionary.js"]) {
  runInContext(read(file), context, {filename: file});
}
const examples = runInContext(
  "[...new Map(Object.entries(dictionaryGuides).map(([name, guide]) => [codeKey(guide.example), [name, guide.example]])).entries()]",
  context
);
const python = await loadPyodide({
  packageBaseUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/",
  env: {MPLBACKEND: "Agg"}
});
await python.loadPackage(["numpy", "matplotlib", "imageio"], {messageCallback() {}});
python.runPython("import matplotlib; matplotlib.use('Agg')");
const outputs = {};
let messages;
python.setStdout({batched: message => messages.push(message)});
for (const [key, [name, code]] of examples) {
  const scope = python.toPy({__name__: "__main__"});
  messages = [];
  try {
    python.runPython(code, {globals: scope});
    outputs[key] = messages.join("\n");
  } catch (error) {
    throw new Error(`${name}: ${error.message}`);
  } finally {
    scope.destroy();
    python.runPython("import matplotlib.pyplot as plt; plt.close('all')");
  }
}
writeFileSync(new URL("dictionary-outputs.json", root), JSON.stringify(outputs, null, 2) + "\n");
console.log(`Verified ${examples.length} example outputs`);
