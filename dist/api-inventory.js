const inventoryLibraries = {
  pathlib: ["pathlib"],
  sys: ["sys"],
  json: ["json", "json.encoder", "json.decoder", "json.scanner"],
  csv: ["csv"],
  contextlib: ["contextlib"],
  numpy: ["numpy", ...[
    "char", "ctypeslib", "dtypes", "exceptions", "f2py", "fft", "lib", "lib.array_utils",
    "lib.format", "lib.introspect", "lib.mixins", "lib.nanfunctions", "lib.npyio",
    "lib.recfunctions", "lib.scimath", "lib.stride_tricks", "lib.user_array",
    "linalg", "ma", "ma.extras", "ma.mrecords", "matrixlib", "polynomial",
    "polynomial.chebyshev", "polynomial.hermite", "polynomial.hermite_e",
    "polynomial.laguerre", "polynomial.legendre", "polynomial.polynomial",
    "random", "rec", "strings", "testing", "typing"
  ].map(name => "numpy." + name)],
  pyplot: ["matplotlib.pyplot"],
  colors: ["matplotlib.colors"],
  ticker: ["matplotlib.ticker"],
  imageio: ["imageio.v2", "imageio.core", "imageio.core.format"]
};
const inventoryPackages = {numpy: ["numpy"], pyplot: ["matplotlib"], colors: ["matplotlib"], ticker: ["matplotlib"], imageio: ["imageio"]};
const labels = {method: "メソッド", class: "クラス", function: "関数", callable: "呼び出せるオブジェクト"};
const byId = id => document.getElementById("inventory-" + id);
const library = byId("library");
const query = byId("query");
const status = byId("status");
const pageSize = 30;
const cache = new Map();
let worker;
let timer;
let currentRequest = 0;
let page = 0;
let result;
let failure;
let documents = new Map();
let completedApis = new Set();
try { completedApis = new Set(JSON.parse(localStorage.getItem("python-lab-v1"))?.done ?? []); } catch {}

fetch("kinaco-api.json").then(response => response.json()).then(({items, origins}) => {
  documents = new Map(items.map(([name, , origin, path]) => [name, origins[origin] + path.replaceAll("~", name)]));
  renderInventory();
}).catch(() => {});

function stopWorker() {
  clearTimeout(timer);
  worker?.terminate();
  worker = undefined;
}

function renderInventory() {
  let term = query.value.trim().toLowerCase().replace(/\(\)$/, "")
    .replace(/^np\./, "numpy.").replace(/^plt\./, "matplotlib.pyplot.");
  if (library.value === "imageio") term = term.replace(/^imageio\.(?!v2\.|core\.)/, "imageio.v2.");
  const kind = byId("kind").value;
  const allowPrivate = byId("private").checked;
  const rows = (result?.rows ?? []).filter(([name, type]) =>
    (!kind || kind === type) && (allowPrivate || !name.split(".").some(part => part.startsWith("_"))) &&
    name.toLowerCase().includes(term));
  if (term) {
    const rank = ([name]) => {
      const lower = name.toLowerCase();
      if (lower === term || lower.endsWith("." + term)) return 0;
      if (lower.startsWith(term)) return 1;
      return 2;
    };
    rows.sort((left, right) => rank(left) - rank(right));
  }
  const start = page * pageSize;
  const end = Math.min(start + pageSize, rows.length);
  status.textContent = failure ?? (!result ? "Python環境を読み込み中…" :
    rows.length ? `${rows.length.toLocaleString("ja")}件中 ${start + 1}〜${end}件${result.version ? " · 実行環境 " + result.version : ""}` : "一致する関数・メソッドがありません。");
  const skipped = byId("skipped");
  skipped.hidden = !result?.skipped.length;
  skipped.querySelector("ul").replaceChildren(...(result?.skipped ?? []).map(name => {
    const line = document.createElement("li");
    line.textContent = name;
    return line;
  }));
  byId("prev").disabled = page === 0;
  byId("next").disabled = end >= rows.length;
  byId("results").replaceChildren(...rows.slice(start, end).map(([name, type]) => {
    const item = document.createElement("li");
    const code = document.createElement("code");
    code.textContent = name;
    item.append(code, " ", labels[type]);
    const lesson = document.createElement("a");
    lesson.textContent = completedApis.has("api:" + name) ? "Lessonを復習" : "Lessonを開く";
    lesson.setAttribute("aria-label", name + " の" + lesson.textContent);
    lesson.className = "api-inspect";
    lesson.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: name, kind: type});
    item.append(lesson);
    if (documents.has(name)) {
      const link = document.createElement("a");
      link.textContent = "公式文書";
      link.setAttribute("aria-label", name + " の公式文書");
      link.className = "api-inspect";
      link.href = documents.get(name);
      item.append(link);
    }
    return item;
  }));
}

function startInventory(payload, key) {
  stopWorker();
  failure = undefined;
  result = undefined;
  renderInventory();
  const instance = new Worker("api-inventory-worker.js");
  worker = instance;
  function finish(data) {
    if (worker !== instance) return;
    stopWorker();
    result = data.result;
    failure = data.error;
    if (key && result) cache.set(key, result);
    if (!key && result) {
      try {
        localStorage.setItem("python-lab-kinaco-index", JSON.stringify({rows: result.rows, notes: result.notes ?? {}}));
        byId("kinaco-search").hidden = false;
      } catch {}
    }
    renderInventory();
  }
  instance.onmessage = event => finish(event.data);
  instance.onerror = () => finish({error: "Pythonを起動できませんでした。ページを開き直してください。"});
  instance.postMessage(payload);
  timer = setTimeout(() => finish({error: "読み込みがタイムアウトしました。ライブラリを選び直してください。"}), 90000);
}

library.addEventListener("change", selectLibrary);
function selectLibrary() {
  const key = library.value;
  currentRequest++;
  stopWorker();
  page = 0;
  result = cache.get(key);
  byId("kinaco").hidden = key !== "kinaco";
  byId("kinaco-search").hidden = true;
  failure = key === "kinaco" ? "KINACOのソースファイルを選択してください。" : undefined;
  if (key === "kinaco") byId("files").value = "";
  if (result || failure) renderInventory();
  else startInventory({modules: inventoryLibraries[key], packages: inventoryPackages[key] ?? []}, key);
}

byId("files").addEventListener("change", async () => {
  const request = ++currentRequest;
  const files = [...byId("files").files];
  stopWorker();
  page = 0;
  result = undefined;
  byId("kinaco-search").hidden = true;
  if (!files.length || files.some(file => !/^[A-Za-z_][A-Za-z0-9_]*\.py$/.test(file.name)) ||
      files.reduce((size, file) => size + file.size, 0) > 5 * 1024 * 1024) {
    failure = "合計5 MB以内の .py ファイルを選択してください。ファイル名には半角英数字とアンダースコアが使えます。";
    renderInventory();
    return;
  }
  try {
    const source = await Promise.all(files.map(async file => [file.name, await file.text()]));
    if (request === currentRequest) startInventory({files: source, packages: []});
  } catch {
    if (request === currentRequest) {
      failure = "ファイルを読み込めませんでした。";
      renderInventory();
    }
  }
});
for (const id of ["query", "private", "kind"]) byId(id).addEventListener("input", () => { page = 0; renderInventory(); });
byId("prev").onclick = () => { page--; renderInventory(); status.scrollIntoView({block: "nearest"}); };
byId("next").onclick = () => { page++; renderInventory(); status.scrollIntoView({block: "nearest"}); };
if (new URLSearchParams(location.search).get("library") === "kinaco") library.value = "kinaco";
selectLibrary();
