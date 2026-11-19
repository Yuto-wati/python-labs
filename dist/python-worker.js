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

function sendArtifacts() {
  const artifact = runtime.runPython(`
from pathlib import Path as _ArtifactPath
from tempfile import NamedTemporaryFile as _ArtifactTemp
from zipfile import ZipFile as _ArtifactZip, ZIP_DEFLATED as _ARTIFACT_COMPRESSED
from base64 import b64encode as _artifact_encode

def _pack_artifacts():
    root = _ArtifactPath("artifacts")
    paths = sorted(path for path in root.rglob("*") if path.is_file())
    if not paths or sum(path.stat().st_size for path in paths) > 16 * 1024 * 1024:
        return None
    with _ArtifactTemp() as temporary:
        with _ArtifactZip(temporary, "w", compression=_ARTIFACT_COMPRESSED) as archive:
            for path in paths:
                archive.write(path, path.relative_to(root))
        temporary.seek(0)
        frame = next((path for path in paths if path.suffix == ".png" and path.stem[0].isdigit()), None)
        preview = _artifact_encode(frame.read_bytes()).decode("ascii") if frame else ""
        return temporary.read(), preview

_pack_artifacts()
`);
  if (!artifact) return;
  try {
    const [archive, preview] = artifact.toJs();
    if (preview) postMessage({type: "plot", base64: preview});
    postMessage({type: "artifacts", archive}, [archive.buffer]);
  } finally {
    artifact.destroy();
  }
}

self.onmessage = async ({data}) => {
  let scope;
  let workdir;
  let originalDirectory;
  let checking = false;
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
    for (const source of [data.fixture, data.code, data.checks].filter(Boolean)) {
      await runtime.loadPackagesFromImports(source, {messageCallback() {}});
    }
    scope = runtime.toPy({__name__: "__main__"});
    if (data.isolated) {
      originalDirectory = runtime.FS.cwd();
      workdir = runtime.runPython("__import__('tempfile').TemporaryDirectory(prefix='python-lab-')");
      runtime.FS.chdir(workdir.name);
    }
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
    if (data.checks) {
      checking = true;
      await runtime.runPythonAsync(data.checks, {globals: scope, filename: "判定ケース.py"});
      checking = false;
    }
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
    if (data.artifacts) {
      try {
        sendArtifacts();
      } catch {
        postMessage({type: "stderr", text: "成果物のZIPを作成できませんでした。"});
      }
    }
    postMessage({type: "done"});
  } catch (error) {
    try {
      runtime?.runPython('import sys\nif "matplotlib.pyplot" in sys.modules: sys.modules["matplotlib.pyplot"].close("all")');
    } catch {}
    postMessage({type: "error", text: checking ? "判定ケースで失敗しました。末尾のエラーを確認してください。\n" + error.message : error.message});
  } finally {
    scope?.destroy();
    if (workdir) {
      try {
        runtime.FS.chdir(originalDirectory);
        workdir.cleanup();
      } finally {
        workdir.destroy();
      }
    }
  }
};
