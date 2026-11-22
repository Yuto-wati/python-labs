const runtimeURL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let runtime;
let loaded;
let inputPaths = [];
const pythonSourceFiles = {code: "main.py", fixture: "教材の準備.py", checks: "判定ケース.py"};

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

function readPythonFailure(error) {
  if (error?.name !== "PythonError") return;
  // Pyodide saves the exception when it crosses into JavaScript.
  try {
    return JSON.parse(runtime.runPython(String.raw`
import sys as _error_sys
import json as _error_json

def _python_lab_error_details():
    saved = _error_sys.last_exc
    files = {"main.py": "code", "教材の準備.py": "fixture", "判定ケース.py": "checks"}
    info = {"type": type(saved).__name__, "message": str(saved)[:1600]}
    locations = {}
    frame = saved.__traceback__
    while frame:
        source = files.get(frame.tb_frame.f_code.co_filename)
        if source:
            locations[source] = frame.tb_lineno
        frame = frame.tb_next
    # A SyntaxError raised by a library can point to data or dynamically compiled code.
    if isinstance(saved, SyntaxError):
        source = files.get(saved.filename)
        if source and saved.lineno:
            locations[source] = saved.lineno
        info["message"] = saved.msg[:1600]
    for source in ("code", "checks", "fixture"):
        if source in locations:
            info.update(source=source, line=locations[source])
            break
    if isinstance(saved, (NameError, AttributeError, ImportError)) and isinstance(saved.name, str):
        info["name"] = saved.name[:200]
    if isinstance(saved, OSError) and isinstance(saved.filename, str):
        info["filename"] = saved.filename[:400]
    if isinstance(saved, _error_json.JSONDecodeError):
        info.update(dataLine=saved.lineno, dataColumn=saved.colno)
    return _error_json.dumps(info, ensure_ascii=False)

_python_lab_error_details()
`));
  } catch {
    return error.type ? {type: error.type} : undefined;
  }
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
  let phase = "runtime";
  try {
    loaded ??= initialize();
    try {
      runtime = await loaded;
    } catch (error) {
      loaded = null;
      throw error;
    }
    phase = "files";
    copyInputFiles(data.files);
    runtime.setStdout({batched: text => postMessage({type: "stdout", text})});
    runtime.setStderr({batched: text => postMessage({type: "stderr", text})});
    phase = "packages";
    for (const source of [data.fixture, data.code, data.checks].filter(Boolean)) {
      await runtime.loadPackagesFromImports(source, {messageCallback() {}});
    }
    phase = "runtime";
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
    if (data.fixture) {
      phase = "fixture";
      runtime.runPython(data.fixture, {globals: scope, filename: pythonSourceFiles.fixture});
    }
    phase = "code";
    await runtime.runPythonAsync(data.code, {globals: scope, filename: pythonSourceFiles.code});
    if (data.checks) {
      phase = "checks";
      await runtime.runPythonAsync(data.checks, {globals: scope, filename: pythonSourceFiles.checks});
    }
    phase = "result";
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
    const python = readPythonFailure(error);
    try {
      runtime?.runPython('import sys\nif "matplotlib.pyplot" in sys.modules: sys.modules["matplotlib.pyplot"].close("all")');
    } catch {}
    postMessage({type: "error", phase, python, text: error?.message || String(error)});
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
