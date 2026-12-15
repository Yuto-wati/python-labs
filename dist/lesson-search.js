const lessonApiKinds = {f: "function", m: "method", c: "class", o: "callable"};
const lessonApiLabels = {builtins: "Python", copy: "Python", numpy: "NumPy", matplotlib: "Matplotlib", imageio: "ImageIO", PIL: "Pillow", kinaco: "KINACO",
  dataclasses: "Python", uuid: "Python", numbers: "Python", collections: "Python", datetime: "Python", argparse: "Python", bisect: "Python", types: "Python", enum: "Python", hashlib: "Python",
  itertools: "Python", ast: "Python", difflib: "Python", shutil: "Python", zipfile: "Python",
  subprocess: "Python", concurrent: "Python", multiprocessing: "Python", fcntl: "Python"};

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

function apiSearchEntry(name, kind, note, japanese = "") {
  const descriptors = {function: "関数", method: "メソッド", class: "クラス", callable: "関数 呼び出し", attribute: "属性 設定", module: "モジュール ライブラリ", parameter: "引数 設定", syntax: "書き方 文法"};
  const aliases = name.startsWith("imageio.v2.") ? name.replace("imageio.v2.", "imageio.") : "";
  const library = lessonApiLibrary(name);
  const guide = getBeginnerGuide(name);
  const behavior = dictionaryBehaviorGuides[name];
  const reviewed = coverageApiExplanations[name];
  const sourcePractice = frAnalysisPracticeEntries[name];
  const raw = behavior?.summary ?? guide?.purpose ?? dictionarySupplement[name]?.[1] ?? japaneseLessonNotes[name]?.purpose ??
    beginnerJapanese(japanese || note?.[1], name);
  const words = [reviewed?.purpose, reviewed?.result, ...(reviewed?.inputs?.flat() ?? []),
    sourcePractice?.purpose, ...(sourcePractice?.inputs?.flat() ?? []),
    ...(guide ? [...guide.inputs.flat(), guide.result, ...guide.variants] : []), ...(behavior?.rules.flat() ?? [])].join(" ");
  const title = name.replace(/^builtins\./, "");
  return searchEntry(title, library, [descriptors[kind], aliases, raw, japanese !== raw ? japanese : "", words].join(" "),
    {name, kind, library, documented: true, id: "api:" + name});
}

async function loadLessonIndex() {
  const [official, help, builtins, localized] = await Promise.allSettled([
    fetch("kinaco-api.json").then(response => {
      if (!response.ok) throw new Error("kinaco-api.json");
      return response.json();
    }),
    loadLessonNotes(),
    loadDictionaryJson("dictionary-docs/builtins.json?v=1"),
    loadDictionaryJson("dictionary-ja-search.json?v=14")
  ]);
  const notes = help.value?.notes ?? supplementalLessonNotes;
  const entries = new Map();
  const sources = new Map();
  for (const [name, , origin, path] of official.value?.items ?? []) {
    if (validApiLessonName(name)) {
      entries.set(name, apiSearchEntry(name, notes[name]?.[0] ?? "attribute", notes[name], localized.value?.[name]));
      sources.set(name, official.value.origins[origin].replace("docs.python.org/3/", "docs.python.org/ja/3/") + path.replaceAll("~", name));
    }
  }
  for (const [name, kind] of builtins.value?.items ?? []) {
    if (!entries.has(name)) entries.set(name, apiSearchEntry(name, kind, undefined, localized.value?.[name]));
    if (name.startsWith("builtins.")) {
      sources.set(name, "https://docs.python.org/ja/3/library/functions.html");
    } else if (name.startsWith("matplotlib.axes.")) {
      sources.set(name, "https://matplotlib.org/stable/api/_as_gen/" + name + ".html");
    }
  }
  for (const [name, kind] of [
    ["builtins.list.sort", "method"],
    ["builtins.list.append", "method"],
    ["builtins.list.pop", "method"],
    ["builtins.list.remove", "method"],
    ["builtins.list.count", "method"],
    ["builtins.list.index", "method"],
    ["builtins.str.split", "method"],
    ...textMethodGuides.map(({method}) => ["builtins.str." + method, "method"]),
    ["builtins.str.format", "method"],
    ...mappingMethodGuides.map(({name}) => [name, name.startsWith("copy.") ? "function" : "method"]),
    ...setMethodGuides.map(([method]) => ["builtins.set." + method, "method"]),
    ["copy.copy", "function"],
    ["matplotlib.cm.ScalarMappable", "class"],
    ["matplotlib.backends.backend_agg.FigureCanvasAgg.draw", "method"],
    ["matplotlib.backends.backend_agg.FigureCanvasAgg.buffer_rgba", "method"]
  ]) {
    if (!entries.has(name)) entries.set(name, apiSearchEntry(name, kind));
  }
  for (const name of ["copy.copy", "copy.deepcopy"]) {
    sources.set(name, "https://docs.python.org/ja/3/library/copy.html#" + name);
  }
  for (const [name, {kind, source}] of Object.entries(frAnalysisPracticeEntries)) {
    if (source) sources.set(name, source);
    notes[name] ??= [kind, frAnalysisPracticeEntries[name].purpose];
    entries.set(name, apiSearchEntry(name, kind, notes[name]));
  }
  for (const [name, item] of Object.entries({...researchSyntaxCatalog, ...plumeCatalog})) {
    notes[name] = [item.kind, item.purpose, plumeSignatures[name]];
    entries.set(name, apiSearchEntry(name, item.kind, notes[name], item.purpose));
    sources.set(name, item.url);
  }
  for (const [name, item] of Object.entries(researchToolApi)) {
    notes[name] ??= [item.kind, item.purpose];
    entries.set(name, apiSearchEntry(name, item.kind, notes[name], item.purpose));
  }
  let kinaco = [];
  try { kinaco = JSON.parse(localStorage.getItem("python-lab-kinaco-index") ?? "[]"); } catch {}
  const sourceRows = Array.isArray(kinaco) ? kinaco : kinaco?.rows ?? [];
  for (const row of sourceRows) {
    if (!Array.isArray(row)) continue;
    const [name, kind] = row;
    if (validApiLessonName(name) && name.startsWith("kinaco.")) {
      const note = kinaco?.notes?.[name];
      if (Array.isArray(note)) notes[name] = note;
      entries.set(name, apiSearchEntry(name, kind, note));
    }
  }
  return {entries: [...entries.values()], notes, sources, localized: localized.value ?? {},
    partial: builtins.status === "rejected" || official.status === "rejected" || help.status === "rejected" || help.value?.partial};
}
