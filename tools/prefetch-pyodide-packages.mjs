// Download the Pyodide packages that tests/course-exercises.mjs loads, retrying
// when the CDN fails, so the exercises run from the wheels Pyodide caches next
// to pyodide.mjs. Usage: node tools/prefetch-pyodide-packages.mjs /path/to/pyodide.mjs
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";

const [, , modulePath, attemptsText = "4"] = process.argv;
if (!modulePath) {
  throw new Error("Usage: node tools/prefetch-pyodide-packages.mjs /path/to/pyodide.mjs [attempts]");
}
const packages = ["numpy", "matplotlib", "imageio", "netcdf4", "scipy", "sympy", "pandas"];
const attempts = Number(attemptsText);
const {loadPyodide} = await import(pathToFileURL(resolve(modulePath)));

for (let attempt = 1; attempt <= attempts; attempt += 1) {
  // A fresh runtime each time: a failed dependency is not retried inside one runtime.
  const runtime = await loadPyodide({packageBaseUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});
  const errors = [];
  await runtime.loadPackage(packages, {messageCallback() {}, errorCallback: message => errors.push(message)});
  const missing = packages.filter(name => !(name in runtime.loadedPackages));
  if (!errors.length && !missing.length) {
    console.log(`Pyodide packages ready on attempt ${attempt}: ${Object.keys(runtime.loadedPackages).length} loaded`);
    process.exit(0);
  }
  console.error(`Attempt ${attempt} failed: ${[...errors, ...missing.map(name => "not loaded: " + name)].join(" | ")}`);
  await new Promise(done => setTimeout(done, 5000 * attempt));
}
console.error(`Pyodide packages could not be downloaded after ${attempts} attempts`);
process.exit(1);
