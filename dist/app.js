const $ = id => document.getElementById(id);
const legacyIds = new Map(groups.flatMap(group => group.lessons).map((data, index) => [data, index]));
const fundamentalsIds = [
  "execution", "names", "numbers", "strings", "sequences", "mapping",
  "references", "conditions", "iteration", "functions", "comprehensions",
  "sorting", "exceptions", "imports", "files", "contexts", "indexing", "project"
];
const newIds = new Map(fundamentals.map((data, index) => [data, "fundamentals-" + fundamentalsIds[index]]));
const callPractice = new Map(callPracticeChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const tutorialEntries = new Map(tutorialChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const kinacoEntries = new Map(kinacoChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const referenceLessons = new Map(referenceEntries.map(entry => [entry.data, entry]));
const chapters = [
  {name: "基礎文法編", lessons: fundamentals, collapsible: true},
  ...kinacoChapters.map(chapter => ({
    name: chapter.name,
    lessons: chapter.entries.map(entry => entry.data),
    collapsible: true
  })),
  {name: "Python APIリファレンス", lessons: referenceEntries.map(entry => entry.data), collapsible: true},
  ...groups.map(group => ({...group, collapsible: true})),
  ...tutorialChapters.map(chapter => ({
    name: "大気海洋演習 · " + chapter.name,
    lessons: chapter.entries.map(entry => entry.data),
    collapsible: true
  })),
  ...callPracticeChapters.map(chapter => ({
    name: chapter.name,
    lessons: chapter.entries.map(entry => entry.data),
    collapsible: true
  }))
];
const lessons = chapters.flatMap((group, chapter) =>
  group.lessons.map(data => ({
    chapter, group: group.name, data,
    id: legacyIds.get(data) ?? newIds.get(data) ?? kinacoEntries.get(data)?.id ?? referenceLessons.get(data)?.id ?? tutorialEntries.get(data)?.id ?? callPractice.get(data).id,
    files: tutorialEntries.get(data)?.files ?? [],
    fixture: kinacoEntries.get(data)?.fixture ?? referenceLessons.get(data)?.fixture ?? (callPractice.get(data)?.fixture ? callPracticeFixture : ""),
    reference: referenceLessons.get(data)?.referenceAnchor,
    training: kinacoEntries.get(data),
    processing: Boolean(tutorialEntries.has(data) || kinacoEntries.get(data)?.project)
  })));
const baseLessonCount = lessons.length;
const lessonPositions = new Map(lessons.map((lesson, index) => [lesson.id, index]));

function openApiPosition(name, kind) {
  const id = "api:" + name;
  if (!lessonPositions.has(id)) {
    lessonPositions.set(id, lessons.length);
    lessons.push({...createApiLesson(name, kind), chapter: -1, group: lessonApiLibrary(name), files: []});
  }
  return lessonPositions.get(id);
}
const key = "python-lab-v1";
let state;
try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch { state = {}; }
state.done ??= [];
state.drafts ??= {};
state.kinaco ??= {};
const params = new URLSearchParams(location.search);
const requestedLesson = params.get("lesson");
const api = params.get("api");
if (requestedLesson === "reference-inspect" && api && api.length <= 160 &&
    /^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*$/.test(api)) state.referenceApi = api;
const savedApi = typeof state.selected === "string" && state.selected.startsWith("api:") ? state.selected.slice(4) : "";
const activeApi = requestedLesson === "api-lesson" ? api : requestedLesson === null ? savedApi : "";
if (validApiLessonName(activeApi)) {
  openApiPosition(activeApi, requestedLesson === "api-lesson" ? params.get("kind") : state.apiLessonKind);
}
const requestedId = requestedLesson === "api-lesson" && validApiLessonName(activeApi) ? "api:" + activeApi : requestedLesson;
const requestedIndex = lessons.findIndex(lesson => lesson.id === requestedId);
let selected = requestedIndex >= 0 ? requestedIndex : Math.max(0, lessons.findIndex(lesson => lesson.id === state.selected));
const kinacoLessons = lessons.filter(lesson => lesson.training);
if (requestedIndex >= 0 && requestedLesson !== "api-lesson") history.replaceState(null, "", location.pathname);
let worker;
let active = null;
let timer;
let artifactUrl;
const code = $("code");
const output = $("output");
const run = $("run");
const fileInput = $("tutorial-upload");
const lessonQuery = $("lesson-search");
const chapterSearchEntries = lessons.slice(0, baseLessonCount).map(({id, group, data, processing}) => {
  const words = data.slice(1, 8).join(" ").replace(/<[^>]+>/g, " ");
  const library = /^fundamentals-/.test(id) ? "Python基礎"
    : /NumPy|配列/.test(group + " " + data[0]) ? "NumPy"
    : /Matplotlib|描画・可視化/.test(group + " " + data[0]) ? "Matplotlib"
    : /KINACO|入力・配列・格子|計算・描画・保存/.test(group + " " + data[0]) ? "KINACO"
    : "Python";
  const kind = processing ? "practice" : /^fundamentals-/.test(id) || group === "基礎の到達確認" ? "basic" : "exercise";
  return searchEntry(data[0], group, words + " " + library + " " + lessonKinds[kind], {id, library, kind, processing});
});
let loadedSearch;
let searchIndex;
let resultLimit = 36;
let catalogMode = "study";
let visibleCourse = [];

function prepareLessonSearch() {
  loadedSearch ??= loadLessonIndex().then(result => {
    searchIndex = result;
    renderNav();
    renderLessonNotes(lessons[selected]);
  });
}

function renderLessonMatches() {
  const phrase = lessonSearchText(lessonQuery.value.trim());
  const terms = phrase.split(/\s+/).filter(Boolean);
  const results = [];
  const apiTitles = new Set();
  const library = $("lesson-library").value;
  const kind = $("lesson-kind").value;
  const matchesFilters = entry => catalogMode === "processing" || ((!library || entry.library === library) && (!kind || entry.kind === kind));
  for (const entry of catalogMode === "study" ? searchIndex?.entries ?? [] : []) {
    const rank = lessonSearchRank(entry, phrase, terms);
    if (rank >= 0 && matchesFilters(entry)) {
      results.push({entry, rank});
      apiTitles.add(entry.titleKey);
    }
  }
  for (const entry of chapterSearchEntries) {
    const rank = lessonSearchRank(entry, phrase, terms);
    if (rank >= 0 && entry.processing === (catalogMode === "processing") && matchesFilters(entry) && !apiTitles.has(entry.titleKey)) results.push({entry, rank});
  }
  if (phrase) results.sort((a, b) => a.rank - b.rank || a.entry.title.localeCompare(b.entry.title, "ja"));
  else results.sort((a, b) => Number(Boolean(a.entry.name)) - Number(Boolean(b.entry.name)));
  const catalog = chapterSearchEntries.filter(entry => !entry.processing);
  const apiEntries = searchIndex?.entries ?? [];
  const allApiTitles = new Set(apiEntries.map(entry => entry.titleKey));
  const ordered = [...catalog.filter(entry => !allApiTitles.has(entry.titleKey)), ...apiEntries];
  const numbering = new Map(ordered.map((entry, i) => [entry.id, i + 1]));
  visibleCourse = results.map(({entry}) => entry);
  const current = visibleCourse.findIndex(entry => entry.id === lessons[selected].id);
  $("previous").hidden = false;
  $("previous").disabled = current < 1;
  $("next").hidden = current < 0 || current + 1 >= visibleCourse.length;
  const lesson = lessons[selected];
  $("chapter").textContent = lesson.processing ? "処理演習 · " + lesson.group
    : numbering.has(lesson.id) ? `レッスン ${numbering.get(lesson.id)} / ${ordered.length}` : "レッスン";
  const done = new Set(state.done);
  const status = document.createElement("p");
  status.className = "lesson-search-status";
  status.setAttribute("role", "status");
  status.textContent = !searchIndex && catalogMode === "study" ? `${results.length}件 · 読み込み中…`
    : searchIndex?.partial && catalogMode === "study" ? `${results.length}件 · 一部の情報を取得できませんでした`
    : `${results.length.toLocaleString("ja")}件`;
  const buttons = results.slice(0, resultLimit).map(({entry}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-item lesson-search-result";
    const title = document.createElement("span");
    title.textContent = entry.title;
    const context = document.createElement("small");
    const passed = state.kinaco[entry.id]?.passed;
    context.textContent = [entry.library, lessonKinds[entry.kind], done.has(entry.id) || passed ? "完了" : ""].filter(Boolean).join(" · ");
    button.setAttribute("aria-label", entry.title + " " + context.textContent);
    if (lessons[selected].id === entry.id) button.setAttribute("aria-current", "step");
    button.append(title, context);
    button.onclick = () => openCatalogEntry(entry);
    return button;
  });
  if (!results.length && (searchIndex || catalogMode === "processing")) {
    const empty = document.createElement("p");
    empty.className = "lesson-search-status";
    empty.textContent = "一致するレッスンがありません。短い名前や関連語で検索できます。";
    buttons.push(empty);
  }
  if (results.length > resultLimit) {
    const more = document.createElement("button");
    more.type = "button";
    more.className = "secondary lesson-more";
    more.textContent = "さらに表示";
    more.onclick = () => {
      const firstNew = resultLimit;
      resultLimit += 36;
      renderLessonMatches();
      $("nav").querySelectorAll(".lesson-search-result")[firstNew]?.focus();
    };
    buttons.push(more);
  }
  $("nav").replaceChildren(status, ...buttons);
}

function openCatalogEntry(entry) {
  select(entry.name ? openApiPosition(entry.name, entry.kind) : lessonPositions.get(entry.id));
}

function adjacentCatalogEntry(offset) {
  const index = visibleCourse.findIndex(entry => entry.id === lessons[selected].id);
  if (index >= 0 && visibleCourse[index + offset]) openCatalogEntry(visibleCourse[index + offset]);
}

function switchCatalog(mode) {
  catalogMode = mode;
  resultLimit = 36;
  $("nav").scrollTop = 0;
  renderNav();
}

for (const button of document.querySelectorAll("[data-catalog]")) button.onclick = () => switchCatalog(button.dataset.catalog);
for (const control of [$("lesson-library"), $("lesson-kind")]) control.onchange = () => switchCatalog(catalogMode);

lessonQuery.addEventListener("focus", prepareLessonSearch, {once: true});
lessonQuery.addEventListener("input", () => {
  resultLimit = 36;
  prepareLessonSearch();
  $("nav").scrollTop = 0;
  renderNav();
});
$("lesson-search-clear").onclick = () => {
  lessonQuery.value = "";
  lessonQuery.dispatchEvent(new Event("input"));
  lessonQuery.focus();
};
$("lesson-search-form").onsubmit = event => {
  event.preventDefault();
  $("nav").querySelector(".lesson-search-result")?.focus();
};

function renderTutorialFiles(paths) {
  $("tutorial-files").hidden = !paths.length;
  $("tutorial-files").open = false;
  fileInput.value = "";
  $("tutorial-file-status").textContent = "";
  $("tutorial-downloads").replaceChildren(...paths.map(path => {
    const entry = document.createElement("li");
    const link = document.createElement("a");
    link.href = tutorialBase + path;
    link.textContent = path.split("/").at(-1);
    entry.append(link);
    return entry;
  }));
}

fileInput.onchange = () => {
  const files = [...fileInput.files];
  const expected = lessons[selected].files.map(path => path.split("/").at(-1));
  const invalidName = files.some(file => !expected.includes(file.name));
  const invalidSize = files.reduce((size, file) => size + file.size, 0) > 32 * 1024 * 1024;
  if (invalidName || invalidSize) fileInput.value = "";
  $("tutorial-file-status").textContent = invalidName
    ? "一覧にあるファイル名と同じファイルを選んでください。"
    : invalidSize ? "合計32 MB以下のファイルを選んでください。"
    : files.length ? `${files.length}件を選択しました。` : "模擬データで実行します。";
};
const mobileRun = $("mobile-run");
const compactLayout = window.matchMedia("(max-width: 900px), (max-width: 1400px) and (any-pointer: coarse)");
const paneButtons = [...document.querySelectorAll("[data-pane]")];
const paneScroll = new Map();
const sidebar = $("lesson-menu");

function showPane(pane, {reset = false, reveal = false} = {}) {
  const current = document.body.dataset.pane;
  const changed = current !== pane;
  if (reset) paneScroll.clear();
  else if (changed && compactLayout.matches) paneScroll.set(current, window.scrollY);
  if (pane !== "code" && document.activeElement === code) code.blur();
  document.body.dataset.pane = pane;
  for (const button of paneButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.pane === pane));
  }
  if (reset || reveal || (changed && compactLayout.matches)) {
    window.scrollTo(0, reset || reveal ? 0 : (paneScroll.get(pane) ?? 0));
  }
  setRunLabel(Boolean(active));
}

function setRunLabel(running) {
  run.textContent = running ? "停止" : "実行";
  mobileRun.textContent = running ? "停止"
    : document.body.dataset.pane === "lesson" ? "コードを開く"
    : lessons[selected].training ? "判定する" : "実行";
  $("check").disabled = running;
}

for (const button of paneButtons) {
  button.onclick = () => showPane(button.dataset.pane);
}
mobileRun.onclick = () => {
  if (active) execute();
  else if (document.body.dataset.pane === "lesson") showPane("code");
  else execute(Boolean(lessons[selected].training));
};

function setMenu(open, restoreFocus = false) {
  sidebar.classList.toggle("open", open);
  $("menu-backdrop").hidden = !open;
  $("menu").setAttribute("aria-expanded", String(open));
  if (restoreFocus) $("menu").focus({preventScroll: true});
}

if (window.visualViewport) {
  const viewport = window.visualViewport;
  const updateKeyboard = () => {
    const layoutHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
    const keyboardOpen = compactLayout.matches && document.activeElement === code &&
      viewport.scale <= 1.05 && layoutHeight - viewport.height > 105;
    document.body.classList.toggle("keyboard-open", keyboardOpen);
    if (keyboardOpen) document.body.style.setProperty("--keyboard-viewport", `${viewport.height}px`);
    else document.body.style.removeProperty("--keyboard-viewport");
  };
  viewport.addEventListener("resize", updateKeyboard);
  compactLayout.addEventListener("change", updateKeyboard);
  code.addEventListener("focus", updateKeyboard);
  code.addEventListener("blur", updateKeyboard);
}

compactLayout.addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.classList.contains("open")) setMenu(false, true);
});

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}

function practiceState(lesson = lessons[selected]) {
  return state.kinaco[lesson.id] ??= {mode: "example", drafts: {}};
}

function trainingSource(lesson, mode) {
  return {example: lesson.data[8], starter: lesson.data[9], blank: "", solution: lesson.data[10]}[mode];
}

function renderTraining() {
  const lesson = lessons[selected];
  const {mode, passed} = practiceState(lesson);
  const labels = {example: "例題", starter: "補助つき", blank: "白紙", solution: "解答例"};
  $("training-mode").textContent = labels[mode];
  $("training-status").textContent = passed === "blank" ? "白紙モードで判定通過"
    : passed === "starter" ? "補助つきで判定通過" : "未判定";
  $("check").disabled = Boolean(active);
  for (const button of document.querySelectorAll("[data-training-mode]")) {
    button.setAttribute("aria-pressed", String(button.dataset.trainingMode === mode));
  }
}

function switchTraining(mode) {
  const lesson = lessons[selected];
  const practice = practiceState(lesson);
  practice.mode = mode;
  setCode(practice.drafts[mode] ?? trainingSource(lesson, mode));
  $("practice-reminder").hidden = !["starter", "blank"].includes(mode);
  save();
  renderTraining();
  if (compactLayout.matches) showPane("code", {reveal: true});
  else code.focus();
}

function renderNav() {
  const done = new Set(state.done);
  $("lesson-search-clear").hidden = !lessonQuery.value;
  $("lesson-filters").hidden = catalogMode === "processing";
  for (const button of document.querySelectorAll("[data-catalog]")) {
    button.setAttribute("aria-pressed", String(button.dataset.catalog === catalogMode));
  }
  renderLessonMatches();
  const current = lessons[selected];
  const training = Boolean(current.training);
  const passed = kinacoLessons.filter(lesson => state.kinaco[lesson.id]?.passed).length;
  const projects = kinacoLessons.filter(lesson => lesson.training.project && state.kinaco[lesson.id]?.passed === "blank").length;
  $("count").textContent = training ? `判定 ${passed}/${kinacoLessons.length} · 総合課題（白紙） ${projects}/5`
    : `${done.size + passed}件完了`;
  $("progress").hidden = !training;
  $("progress").max = kinacoLessons.length;
  $("progress").value = passed;
  $("progress").setAttribute("aria-label", training ? "KINACO演習の判定進捗" : "学習の進捗");
  $("complete").hidden = training;
  $("complete").textContent = state.done.includes(lessons[selected].id) ? "✓ 完了済み" : "✓ 完了にする";
  $("complete").setAttribute("aria-pressed", String(state.done.includes(lessons[selected].id)));
}

function clearOutput(message = "実行すると、ここに結果が表示されます。") {
  output.textContent = message;
  output.classList.remove("error");
  $("plots").replaceChildren();
  if (artifactUrl) URL.revokeObjectURL(artifactUrl);
  artifactUrl = undefined;
  $("download-results").hidden = true;
  $("download-results").removeAttribute("href");
}

function setCode(value) {
  code.value = value;
  code.scrollTop = 0;
  code.scrollLeft = 0;
  updateLines();
}

function lessonSample(lesson) {
  return lesson.id === "reference-inspect" && state.referenceApi ? apiInspectionSource(state.referenceApi) : lesson.data[8];
}

function draftKey(lesson) {
  return lesson.id === "reference-inspect" && state.referenceApi ? lesson.id + "-" + state.referenceApi : lesson.id;
}

function updateLines() {
  $("lines").textContent = code.value.split("\n").map((_, i) => i + 1).join("\n");
  $("lines").scrollTop = code.scrollTop;
}

function replaceCode(value) {
  setCode(value);
  state.drafts[draftKey(lessons[selected])] = value;
  save();
}

function renderLessonNotes(lesson) {
  $("inline-api").hidden = !lesson.apiLesson;
  if (!lesson.apiLesson) return;
  const name = lesson.apiLesson.name;
  const local = japaneseLessonNotes[name];
  const info = searchIndex?.notes[name] ?? supplementalLessonNotes[name];
  const common = info && !info[1] ? commonMemberNotes[name.split(".").at(-1)] : "";
  const kind = info?.[0] ?? lesson.apiLesson.type;
  $("inline-api-kind").textContent = [lesson.group, lessonKinds[kind]].filter(Boolean).join(" · ");
  $("inline-api-purpose").textContent = local?.purpose || info?.[1] || common ||
    (!searchIndex ? "このレッスンの説明を読み込み中…" :
      name.startsWith("kinaco.") ? "選択したソースで見つかった項目です。手元の定義で引数・戻り値・副作用を確かめます。" :
        `${name.split(".").at(-1)} は ${name.split(".").slice(0, -1).join(".")} の項目です。下の練習で使う最小の入力を確かめます。`);
  $("inline-api-purpose").lang = !local?.purpose && info?.[1] && !supplementalLessonNotes[name] && !name.startsWith("kinaco.") ? "en" : "ja";
  const signature = local?.signature || info?.[2];
  $("inline-api-signature").hidden = !signature;
  $("inline-api-signature").textContent = signature ? name.split(".").at(-1) + signature : "";
  $("inline-api-arguments").hidden = !local?.arguments;
  $("inline-api-arguments").textContent = local?.arguments ?? "";
}

function select(index, scroll = true) {
  selected = index;
  const lesson = lessons[index];
  catalogMode = lesson.processing ? "processing" : "study";
  state.selected = lesson.id;
  if (lesson.apiLesson) {
    const {name, type} = lesson.apiLesson;
    state.apiLessonKind = type;
    const route = new URLSearchParams({lesson: "api-lesson", api: name});
    if (type) route.set("kind", type);
    history.replaceState(null, "", location.pathname + "?" + route);
  } else if (new URLSearchParams(location.search).get("lesson") === "api-lesson") {
    history.replaceState(null, "", location.pathname);
  }
  save();
  const {chapter, group, data} = lessons[index];
  const [label, title, subtitle, objective, first, second, exercise, hint] = data;
  $("breadcrumb").textContent = `レッスン  /  ${group}  /  ${label}`;
  $("chapter").textContent = lesson.apiLesson ? group : `ステップ ${chapter + 1}  /  ${group}`;
  $("title").textContent = title;
  $("mobile-title").textContent = title;
  $("subtitle").textContent = subtitle;
  $("objective").textContent = objective;
  $("explanation").innerHTML = `<p>${first}</p><p>${second}</p>`;
  $("exercise").textContent = exercise;
  $("practice-text").textContent = exercise;
  $("practice-reminder").open = false;
  $("practice-reminder").hidden = true;
  $("hint").textContent = hint;
  $("hint-box").open = false;
  $("legacy-practice").hidden = Boolean(lesson.training || lesson.reference);
  $("solution").hidden = Boolean(lesson.apiLesson && !lesson.apiLesson.hasSolution);
  $("starter").textContent = "練習用コードを使う";
  $("api-lesson-links").hidden = !lesson.apiLesson;
  if (lesson.apiLesson) {
    const name = lesson.apiLesson.name;
    $("api-lesson-inspect").hidden = !lesson.apiLesson.hasSolution;
    $("api-lesson-inspect").href = "index.html?" + new URLSearchParams({lesson: "reference-inspect", api: name});
  }
  renderLessonNotes(lesson);
  $("reference-chapter").hidden = !lesson.reference;
  if (lesson.reference) $("reference-chapter").href = "kinaco-reference.html#" + lesson.reference;
  $("training-actions").hidden = !lesson.training;
  $("training-toolbar").hidden = !lesson.training;
  $("project-spec").hidden = !lesson.training?.project;
  if (lesson.training) {
    const practice = practiceState(lesson);
    setCode(practice.drafts[practice.mode] ?? trainingSource(lesson, practice.mode));
    $("practice-reminder").hidden = !["starter", "blank"].includes(practice.mode);
    renderTraining();
  } else {
    setCode(state.drafts[draftKey(lesson)] ?? lessonSample(lesson));
  }
  renderTutorialFiles(lessons[index].files);
  $("previous").hidden = Boolean(lesson.apiLesson);
  $("previous").disabled = index === 0;
  $("next").hidden = Boolean(lesson.apiLesson) || index >= baseLessonCount - 1;
  setMenu(false);
  clearOutput(active?.lesson === selected ? "実行中…" : undefined);
  renderNav();
  showPane("lesson", {reset: scroll});
}

function finish(message, failed = false) {
  clearTimeout(timer);
  if (active?.lesson === selected && message) {
    if (output.textContent === "実行中…" || output.textContent.startsWith("Python を準備")) output.textContent = "";
    output.textContent += (output.textContent ? "\n" : "") + message;
    output.classList.toggle("error", failed);
  }
  active = null;
  setRunLabel(false);
}

function startWorker() {
  const instance = new Worker("python-worker.js?v=5");
  instance.onmessage = ({data}) => {
    if (worker !== instance || !active) return;
    if (data.type === "ready") {
      if (active.lesson === selected) output.textContent = "実行中…";
      return;
    }
    if (data.type === "done") {
      const displayed = active.lesson === selected;
      let message = displayed && output.textContent === "実行中…" && !$("plots").children.length
        ? "実行が完了しました。表示には print() を使えます。" : "";
      if (active.check) {
        if (active.mode === "starter" || active.mode === "blank") {
          const practice = practiceState(lessons[active.lesson]);
          if (practice.passed !== "blank") practice.passed = active.mode;
          save();
          if (displayed) renderTraining();
          renderNav();
          message = "判定通過。用意したケースをすべて通りました。";
        } else {
          message = "判定通過。学習進捗は補助つき・白紙モードの判定で記録されます。";
        }
      }
      finish(message);
      return;
    }
    if (data.type === "error") {
      finish(data.text, true);
      return;
    }
    if (active.lesson !== selected) return;
    if (output.textContent === "実行中…") output.textContent = "";
    if (data.type === "plot") {
      const image = document.createElement("img");
      image.alt = "Python が生成したグラフ";
      image.src = "data:image/png;base64," + data.base64;
      $("plots").append(image);
    } else if (data.type === "artifacts") {
      artifactUrl = URL.createObjectURL(new Blob([data.archive], {type: "application/zip"}));
      const link = $("download-results");
      link.href = artifactUrl;
      link.download = `${lessons[selected].id}-results.zip`;
      link.hidden = false;
    } else if (output.textContent.length < 30000) {
      output.textContent += data.text.slice(0, 30000 - output.textContent.length) + "\n";
      output.scrollTop = output.scrollHeight;
    }
  };
  instance.onerror = () => {
    if (worker !== instance) return;
    instance.terminate();
    worker = null;
    finish("Python の実行環境を起動できませんでした。ページを再読み込みしてお試しください。", true);
  };
  return instance;
}

async function execute(check = false) {
  if (active) {
    worker?.terminate();
    worker = null;
    finish("実行を停止しました。");
    return;
  }
  const lesson = lessons[selected];
  const execution = {lesson: selected, check, mode: lesson.training ? practiceState(lesson).mode : null};
  const source = code.value;
  const fixture = lesson.fixture;
  const selectedFiles = [...fileInput.files];
  active = execution;
  clearOutput(worker ? "実行中…" : "Python を準備中です。初回は少し時間がかかります。");
  setRunLabel(true);
  if (compactLayout.matches) {
    code.blur();
    showPane("result", {reveal: true});
  }
  try {
    const files = selectedFiles.length
      ? await Promise.all(selectedFiles.map(async file => ({name:file.name, bytes:await file.arrayBuffer()})))
      : [];
    if (active !== execution) return;
    worker ??= startWorker();
    worker.postMessage({
      code: source, fixture, files, isolated: Boolean(lesson.training || lesson.reference || lesson.apiLesson),
      checks: check ? lesson.training.checks : "",
      artifacts: check && Boolean(lesson.training.project)
    }, files.map(file => file.bytes));
    timer = setTimeout(() => {
      worker?.terminate();
      worker = null;
      finish("実行がタイムアウトしました。もう一度お試しください。", true);
    }, 90000);
  } catch {
    if (active === execution) finish("Python の実行環境を起動できないか、選択ファイルを読み込めませんでした。", true);
  }
}
run.onclick = () => execute();
$("check").onclick = () => execute(true);
for (const button of document.querySelectorAll("[data-training-mode]")) {
  button.onclick = () => switchTraining(button.dataset.trainingMode);
}
code.addEventListener("input", () => {
  const lesson = lessons[selected];
  if (lesson.training) {
    const practice = practiceState(lesson);
    practice.drafts[practice.mode] = code.value;
  } else {
    state.drafts[draftKey(lesson)] = code.value;
  }
  updateLines();
  save();
});
code.addEventListener("scroll", () => { $("lines").scrollTop = code.scrollTop; });
code.addEventListener("keydown", event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    run.click();
  }
});
code.addEventListener("beforeinput", event => {
  if (!event.cancelable || event.isComposing || !["insertLineBreak", "insertParagraph"].includes(event.inputType)) return;
  const before = code.value.slice(0, code.selectionStart);
  const line = before.slice(before.lastIndexOf("\n") + 1);
  const indent = line.match(/^ */)[0];
  const extra = line.trimEnd().endsWith(":") ? "    " : "";
  if (!indent && !extra) return;
  event.preventDefault();
  code.setRangeText("\n" + indent + extra, code.selectionStart, code.selectionEnd, "end");
  code.dispatchEvent(new Event("input"));
});

for (const button of document.querySelectorAll("[data-insert]")) {
  button.addEventListener("pointerdown", event => event.preventDefault());
  button.onclick = () => {
    const token = button.dataset.insert;
    const start = code.selectionStart;
    const end = code.selectionEnd;
    const pair = token.length === 2;
    const value = pair ? token[0] + code.value.slice(start, end) + token[1] : token;
    code.focus();
    code.setRangeText(value, start, end, "end");
    if (pair) code.setSelectionRange(start + 1, end + 1);
    code.dispatchEvent(new Event("input"));
  };
}

function changeIndent(remove = false) {
  const start = code.selectionStart;
  const end = code.selectionEnd;
  const lineStart = code.value.slice(0, start).lastIndexOf("\n") + 1;
  const lastSelected = end > start && code.value[end - 1] === "\n" ? end - 1 : end;
  const lineEnd = code.value.indexOf("\n", lastSelected);
  const stop = lineEnd === -1 ? code.value.length : lineEnd;
  const lines = code.value.slice(lineStart, stop).split("\n");
  const changed = lines.map(line => remove ? line.replace(/^ {0,4}/, "") : "    " + line);
  const replacement = changed.join("\n");
  const firstDelta = changed[0].length - lines[0].length;
  const totalDelta = replacement.length - (stop - lineStart);
  code.setRangeText(replacement, lineStart, stop);
  code.focus({preventScroll: true});
  code.setSelectionRange(
    Math.max(lineStart, start + firstDelta),
    Math.max(lineStart, end + totalDelta)
  );
  code.dispatchEvent(new Event("input"));
}
for (const button of [$("indent"), $("outdent")]) {
  button.addEventListener("pointerdown", event => event.preventDefault());
}
$("indent").onclick = () => changeIndent();
$("outdent").onclick = () => changeIndent(true);

function renderWrap() {
  const enabled = state.wrap === true;
  code.wrap = enabled ? "soft" : "off";
  $("code-panel").classList.toggle("wrap-code", enabled);
  $("wrap-code").setAttribute("aria-pressed", String(enabled));
}

$("wrap-code").onclick = () => {
  state.wrap = state.wrap !== true;
  save();
  renderWrap();
};
renderWrap();
$("download").onclick = () => {
  const source = [lessons[selected].fixture, code.value].filter(Boolean).join("\n\n");
  const url = URL.createObjectURL(new Blob([source], {type: "text/x-python;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = `python-lab-${String(lessons[selected].id).replace(":", "-")}.py`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};
$("reset").onclick = () => {
  const lesson = lessons[selected];
  const initial = lesson.training ? trainingSource(lesson, practiceState().mode) : lessonSample(lesson);
  if (code.value !== initial && !window.confirm("このコードを初期状態に戻しますか？")) return;
  if (lessons[selected].training) {
    const practice = practiceState();
    delete practice.drafts[practice.mode];
    switchTraining(practice.mode);
    return;
  }
  replaceCode(initial);
  $("practice-reminder").hidden = true;
};
function openExercise(sourceIndex) {
  replaceCode(lessons[selected].data[sourceIndex]);
  $("practice-reminder").hidden = false;
  if (compactLayout.matches) showPane("code", {reveal: true});
  else code.focus();
}
$("starter").onclick = () => openExercise(9);
$("solution").onclick = () => openExercise(10);
$("clear").onclick = () => clearOutput(active?.lesson === selected ? "実行中…" : undefined);
$("previous").onclick = () => adjacentCatalogEntry(-1);
$("next").onclick = () => adjacentCatalogEntry(1);
$("home").onclick = () => select(0);
$("complete").onclick = () => {
  state.done = state.done.includes(lessons[selected].id) ? state.done.filter(id => id !== lessons[selected].id) : [...state.done, lessons[selected].id];
  save();
  renderNav();
};
$("menu").onclick = () => {
  if (sidebar.classList.contains("open")) {
    setMenu(false, true);
  } else {
    setMenu(true);
    sidebar.querySelector('[aria-current="step"]')?.focus({preventScroll: true});
  }
};
$("menu-backdrop").onclick = () => setMenu(false, true);
$("open-lesson-search").onclick = () => {
  if (compactLayout.matches) setMenu(true);
  lessonQuery.focus();
};

const context = $("art").getContext("2d");
context.strokeStyle = "#ffffff12";
for (let x = 0; x < 560; x += 26) {
  context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 280); context.stroke();
}
for (let y = 0; y < 280; y += 26) {
  context.beginPath(); context.moveTo(0, y); context.lineTo(560, y); context.stroke();
}
context.strokeStyle = "#a991ed66";
context.beginPath(); context.moveTo(0, 228); context.lineTo(560, 228);
context.moveTo(312, 0); context.lineTo(312, 280); context.stroke();
const height = x => 225 - (x - 312) ** 2 / 160;
const gradient = context.createLinearGradient(0, 50, 0, 228);
gradient.addColorStop(0, "#a068fc66");
gradient.addColorStop(1, "#a068fc0d");
context.beginPath();
context.moveTo(0, 228);
for (let x = 0; x <= 560; x += 2) context.lineTo(x, height(x));
context.lineTo(560, 228);
context.closePath();
context.fillStyle = gradient;
context.fill();
context.beginPath();
context.moveTo(0, height(0));
for (let x = 2; x <= 560; x += 2) context.lineTo(x, height(x));
context.strokeStyle = "#bf9cff";
context.lineWidth = 3;
context.stroke();
context.fillStyle = "#e1cfff";
context.beginPath(); context.arc(458, height(458), 5, 0, Math.PI * 2); context.fill();
select(selected, false);
prepareLessonSearch();
if (params.get("search") === "1") {
  if (compactLayout.matches) setMenu(true);
  lessonQuery.value = params.get("q") ?? "";
  lessonQuery.dispatchEvent(new Event("input"));
}
