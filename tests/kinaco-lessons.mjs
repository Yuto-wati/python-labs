import {spawnSync} from "node:child_process";
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createContext, runInContext} from "node:vm";

const context = createContext();
for (const file of ["kinaco-model.js", "kinaco-projects.js", "kinaco-course.js",
  "kinaco-fr-io.js", "kinaco-fr-compare.js", "kinaco-fr-flux.js", "kinaco-fr-workflow.js",
  "kinaco-fr-steps-io.js", "kinaco-fr-steps-compare.js", "kinaco-fr-steps-flux.js",
  "kinaco-fr-plume-package.js", "kinaco-fr-column-budget.js", "kinaco-fr-research-syntax.js", "kinaco-fr-research-flow.js", "kinaco-fr-plume-layer.js", "kinaco-fr-freshwater-mixing.js", "kinaco-fr-transient-summary.js", "kinaco-fr-particle-source.js", "kinaco-fr-particles.js", "kinaco-fr-comparison-source.js", "kinaco-fr-comparison-logic.js", "kinaco-fr-settings-source.js", "kinaco-fr-settings-logic.js", "kinaco-fr-section-source.js", "kinaco-fr-section-methods.js", "kinaco-fr-budget-source.js", "kinaco-fr-budget-functions.js", "kinaco-fr-freshwater-source.js", "kinaco-fr-freshwater-functions.js", "kinaco-fr-froude-source.js", "kinaco-fr-froude-functions.js", "kinaco-fr-notebook-source.js", "kinaco-fr-notebook-glue.js", "kinaco-fr-steps-band.js", "kinaco-fr-steps-workflow.js", "kinaco-fr-steps-notebook.js", "kinaco-fr-steps-nearest.js", "kinaco-fr-nearest.js", "kinaco-fr-contour-mask.js", "kinaco-fr-research-logic.js"]) {
  runInContext(readFileSync(new URL("../dist/" + file, import.meta.url), "utf8"), context, {filename: file});
}
const lessons = runInContext("kinacoChapters.flatMap(chapter => chapter.entries)", context);
const room = mkdtempSync(join(tmpdir(), "python-labs-"));
const [python = "python", ...pythonOptions] = process.argv.slice(2);
let failed = false;
try {
  for (const {id, data, fixture, checks} of lessons) {
    for (const [mode, source, shouldPass] of [
      ["example", data[8], true],
      ["solution", data[10] + "\n\n" + checks, true],
      ["blank", checks, false]
    ]) {
      const directory = mkdtempSync(join(room, mode + "-"));
      const path = join(directory, "exercise.py");
      writeFileSync(path, fixture + "\n\n" + source + "\n", "utf8");
      const result = spawnSync(python, [...pythonOptions, path], {
        cwd: directory, env: {...process.env, MPLBACKEND: "Agg", PYTHONIOENCODING: "utf-8"},
        encoding: "utf8", timeout: 30_000
      });
      if (shouldPass ? result.status === 0 : result.status === 1 && result.stderr.includes("NameError")) {
        console.log("PASS", id, mode);
      } else {
        failed = true;
        console.error("FAIL", id, mode, result.error ?? result.stderr);
      }
    }
  }
} finally {
  rmSync(room, {recursive: true, force: true});
}
if (failed) process.exitCode = 1;
