const lessonApiKinds = {f: "function", m: "method", c: "class", o: "callable"};
const lessonApiLabels = {numpy: "NumPy", matplotlib: "Matplotlib", imageio: "ImageIO", kinaco: "KINACO"};

function lessonApiLibrary(name) {
  const root = name.split(".")[0];
  return lessonApiLabels[root] ?? root;
}

function lessonSearchText(value) {
  return value.normalize("NFKC").toLowerCase().replace(/\(\)\s*$/, "")
    .replace(/\bnp\./g, "numpy.").replace(/\bplt\./g, "matplotlib.pyplot.");
}

function lessonSearchRank(entry, phrase, terms) {
  if (entry.titleKey === phrase) return 0;
  const runtimeAlias = entry.name && !entry.documented ? 4 : 0;
  if (entry.titleKey.endsWith("." + phrase)) return 1 + runtimeAlias;
  if (entry.titleKey.startsWith(phrase)) return 2 + runtimeAlias;
  if (terms.every(term => entry.titleKey.includes(term))) return 3 + runtimeAlias;
  if (terms.every(term => entry.searchKey.includes(term))) return 4 + runtimeAlias;
  return -1;
}

function searchEntry(title, group, words, data) {
  return {...data, title, group, titleKey: lessonSearchText(title), searchKey: lessonSearchText(title + " " + group + " " + words)};
}

function apiSearchEntry(name, kind, documented = false) {
  const descriptors = {function: "関数", method: "メソッド", class: "クラス", callable: "関数 呼び出し"};
  const aliases = name.startsWith("imageio.v2.") ? name.replace("imageio.v2.", "imageio.") : "";
  return searchEntry(name, lessonApiLibrary(name), (descriptors[kind] ?? "") + " " + aliases, {name, kind, documented, id: "api:" + name});
}

async function loadLessonIndex() {
  const assets = ["kinaco-api.json", "lesson-runtime-index.json"];
  const [official, runtime] = await Promise.allSettled(assets.map(async path => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path);
    return response.json();
  }));
  const entries = new Map();
  for (const [name] of official.value?.items ?? []) {
    if (validApiLessonName(name)) entries.set(name, apiSearchEntry(name, "", true));
  }
  const sets = runtime.value?.sets ?? [];
  for (const [namespace, kinds] of runtime.value?.namespaces ?? []) {
    for (const [key, index] of Object.entries(kinds)) {
      for (const label of (sets[index] ?? "").split(" ").filter(Boolean)) {
        const name = namespace + "." + label;
        if (validApiLessonName(name)) entries.set(name, apiSearchEntry(name, lessonApiKinds[key], entries.has(name)));
      }
    }
  }
  let kinaco = [];
  try { kinaco = JSON.parse(localStorage.getItem("python-lab-kinaco-index") ?? "[]"); } catch {}
  for (const row of Array.isArray(kinaco) ? kinaco : []) {
    if (!Array.isArray(row)) continue;
    const [name, kind] = row;
    if (validApiLessonName(name) && name.startsWith("kinaco.")) entries.set(name, apiSearchEntry(name, kind));
  }
  return {entries: [...entries.values()], partial: [official, runtime].some(source => source.status === "rejected")};
}
