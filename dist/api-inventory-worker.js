const runtimeURL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

self.onmessage = async ({data}) => {
  let runtime;
  let payload;
  try {
    const response = await fetch("api-inventory.py");
    if (!response.ok) throw new Error("APIの調査コードを取得できません。");
    const source = await response.text();
    importScripts(runtimeURL + "pyodide.js");
    runtime = await loadPyodide({indexURL: runtimeURL, env: {MPLBACKEND: "Agg"}});
    if (data.packages.length) await runtime.loadPackage(data.packages, {messageCallback() {}});
    runtime.runPython(source);
    payload = runtime.toPy(data.modules ?? data.files);
    runtime.globals.set("_inventory_payload", payload);
    const operation = data.modules ? "inspect_modules" : "inspect_sources";
    const result = runtime.runPython(`json.dumps(${operation}(_inventory_payload))`);
    postMessage({result: JSON.parse(result)});
  } catch (error) {
    postMessage({error: error.message});
  } finally {
    payload?.destroy();
  }
};
