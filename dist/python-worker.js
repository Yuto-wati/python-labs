const runtimeURL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let runtime;
let loaded;
let inputPaths = [];

function copyInputFiles(files) {
  const fs = runtime.FS;
  for (const path of inputPaths) {
    if (fs.analyzePath(path).exists) fs.unlink(path);
  }
  inputPaths = [];
  if (!files?.length) return;
  const folder = fs.cwd().replace(/\/$/, "") + "/tutorial_input";
  fs.mkdirTree(folder);
  for (const {name, bytes} of files) {
    if (!/^[A-Za-z0-9_]+\.(csv|nc|npz)$/.test(name)) throw new Error("ファイル名を確認してください。");
    const path = folder + "/" + name;
    fs.writeFile(path, new Uint8Array(bytes));
    inputPaths.push(path);
  }
}


async function initialize() {
  importScripts(runtimeURL + "pyodide.js");
  return loadPyodide({indexURL: runtimeURL, env: {MPLBACKEND: "Agg"}});
}

self.onmessage = async ({data}) => {
  let scope;
  try {
    loaded ??= initialize();
    try {
      runtime = await loaded;
    } catch (error) {
      loaded = null;
      throw new Error("Python の読み込みに失敗しました。ネットワーク接続を確認して再実行してください。", {cause: error});
    }
    copyInputFiles(data.files);
    runtime.setStdout({batched: text => postMessage({type: "stdout", text})});
    runtime.setStderr({batched: text => postMessage({type: "stderr", text})});
    const imports = [data.fixture, data.code].filter(Boolean).join("\n\n");
    await runtime.loadPackagesFromImports(imports, {messageCallback() {}});
    scope = runtime.toPy({__name__: "__main__"});
    if (runtime.loadedPackages.matplotlib) scope.set("_python_lab_matplotlib", true);
    runtime.runPython(`
import sys as _sys
if "_python_lab_matplotlib" in globals() or "matplotlib" in _sys.modules:
    import matplotlib as _mpl
    _mpl.use("Agg")
`, {globals: scope});
    postMessage({type: "ready"});
    if (data.fixture) runtime.runPython(data.fixture, {globals: scope});
    await runtime.runPythonAsync(data.code, {globals: scope});
    const plots = runtime.runPython(`
import sys
def _collect():
    images = []
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as plt
        from io import BytesIO
        from base64 import b64encode
        try:
            for number in plt.get_fignums():
                buffer = BytesIO()
                plt.figure(number).savefig(buffer, format="png", dpi=110)
                images.append(b64encode(buffer.getvalue()).decode())
        finally:
            plt.close("all")
    return images
_collect()
`);
    try {
      for (const base64 of plots.toJs()) postMessage({type: "plot", base64});
    } finally {
      plots.destroy();
    }
    postMessage({type: "done"});
  } catch (error) {
    try {
      runtime?.runPython('import sys\nif "matplotlib.pyplot" in sys.modules: sys.modules["matplotlib.pyplot"].close("all")');
    } catch {}
    postMessage({type: "error", text: error.message});
  } finally {
    scope?.destroy();
  }
};
