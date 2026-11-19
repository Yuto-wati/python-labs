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

function apiSearchEntry(name, kind, note) {
  const descriptors = {function: "関数", method: "メソッド", class: "クラス", callable: "関数 呼び出し"};
  const aliases = name.startsWith("imageio.v2.") ? name.replace("imageio.v2.", "imageio.") : "";
  const library = lessonApiLibrary(name);
  const raw = japaneseLessonNotes[name]?.purpose ?? note?.[1] ?? "";
  return searchEntry(name, library, (descriptors[kind] ?? "") + " " + aliases + " " + raw,
    {name, kind, library, documented: true, id: "api:" + name});
}

async function loadLessonIndex() {
  const [official, help] = await Promise.allSettled([
    fetch("kinaco-api.json").then(response => {
      if (!response.ok) throw new Error("kinaco-api.json");
      return response.json();
    }),
    loadLessonNotes()
  ]);
  const notes = help.value?.notes ?? supplementalLessonNotes;
  const entries = new Map();
  for (const [name] of official.value?.items ?? []) {
    if (validApiLessonName(name)) entries.set(name, apiSearchEntry(name, notes[name]?.[0] ?? "attribute", notes[name]));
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
  return {entries: [...entries.values()], notes, partial: official.status === "rejected" || help.status === "rejected" || help.value?.partial};
}
