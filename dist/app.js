const $ = id => document.getElementById(id);
const legacyIds = new Map(groups.flatMap(group => group.lessons).map((data, index) => [data, index]));
const fundamentalsIds = [
  "execution", "names", "numbers", "strings", "sequences", "mapping",
  "references", "conditions", "iteration", "functions", "comprehensions",
  "sorting", "exceptions", "imports", "files", "contexts", "indexing", "project"
];
const foundationSteps = [...foundationWritingSteps, ...foundationArithmeticSteps, ...foundationComparisonSteps, ...foundationTupleSteps, ...foundationLoopSteps, ...foundationTextSteps, ...foundationMappingSteps, ...foundationValueSteps, ...foundationControlSteps, ...foundationCollectionSteps,
  ...foundationFunctionSteps, ...foundationObjectSteps, ...foundationSelectionSteps, ...foundationCapstoneSteps,
  ...foundationAdvancedSteps, ...foundationResearchToolSteps, ...foundationCheckpointSteps];
const foundationEntries = [...objectFoundations, ...foundationSteps];
const foundationData = [...fundamentals, ...foundationEntries.map(lesson => lesson.data)];
const newIds = new Map([
  ...fundamentals.map((data, index) => [data, "fundamentals-" + fundamentalsIds[index]]),
  ...foundationEntries.map(({data, id}) => [data, id]),
  ...analysisBridgeSteps.map(({data, id}) => [data, id])
]);
const guidedPractice = new Map([
  ["execution", "3", "7"],
  ["names", "3", "8"],
  ["objects", "<class 'int'>\n<class 'str'>", "<class 'int'>\n<class 'str'>"],
  ["numbers", "7.0", "2.5\n<class 'float'>"],
  ["strings", "RIVER", "PLUME"],
  ["sequences", "[14, 22]", "[10, 20]"],
  ["conditions", "基準に到達\n記録終了", "記録終了"],
  ["iteration", "2\n6\n表示終了", "5\n8\n12\n表示終了"],
  ["references", "[2, 5]\n[2, 5, 9]", "[0, 10]\n[0, 10, 20]"],
  ["mapping", "S.020", "V.010\nV.020"],
  ["functions", "6", "8\n11"],
  ["function-call", "15\n12", "6\n9\n9"],
  ["classes", "18\n30", "4\n12"],
  ["attributes", "記録した値 5\n更新した地点 6\n別の地点 12", "8\n10\n10\n17"],
  ["methods", "10\n10\n19\n8", "10\n21\n8\n17"],
  ["comprehensions", "{7: '007', 20: '020'}", "0010\n003"],
  ["sorting", "['long.S.001', 'QA.2', 'S.10']", "['S.1', 'S.2', 'S.10']"],
  ["module-basics", "6.0\n3.141592653589793", "7.0\n3.141592653589793"],
  ["expression-rules", "30\nTrue False\n32\n河口 Reading\nint\n__main__", "True\n21\n18\nint\nReading"],
  ["exceptions", "読み取り失敗", "欠測\n[17, 0]"],
  ["imports", "delta_z\n2", "2\n10"],
  ["api-map", "元の名前 summary.txt\n新しい名前 summary.csv\n元の名前の文字数 11", "data.txt\ndata.csv\n8"],
  ["files", "True 集計開始", "有効点数: 2"],
  ["contexts", "True", "True\nFalse\n沿岸"],
  ["project", "8 A.008 B.008", "7 S.007 V.007"]
].map(([id, exampleOutput, expected]) => ["fundamentals-" + id, {guided: true, exampleOutput, expected}]));
for (const {id, exampleOutput, expected, checkOutput, checks} of [...foundationSteps, ...analysisBridgeSteps]) {
  guidedPractice.set(id, {guided: true, exampleOutput, expected, checkOutput, checks});
}
const callPractice = new Map(callPracticeChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const tutorialEntries = new Map(tutorialChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const kinacoEntries = new Map(kinacoChapters.flatMap(chapter => chapter.entries).map(entry => [entry.data, entry]));
const referenceLessons = new Map(referenceEntries.map(entry => [entry.data, entry]));
function exerciseOutcomeText(outcome) {
  if (!outcome) return;
  const figures = outcome.figures ? "図が " + outcome.figures + " 枚表示されます。" : "";
  const folder = outcome.stdout.includes("（一時フォルダ）") ? "一時フォルダの名前は実行ごとに変わります。" : "";
  return [outcome.stdout, figures, folder].filter(Boolean).join("\n");
}
const chapters = [
  {name: "基礎文法編", lessons: foundationData, collapsible: true},
  {name: "配列の前提練習", lessons: analysisBridgeSteps.map(lesson => lesson.data), collapsible: true},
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
  group.lessons.map(data => {
    const tutorial = tutorialEntries.get(data);
    const notebookCall = callPractice.get(data);
    const reference = referenceLessons.get(data);
    const kinaco = kinacoEntries.get(data);
    const authoredId = newIds.get(data);
    const guided = guidedPractice.get(authoredId);
    const outcome = courseExerciseOutcomes[legacyIds.get(data) ?? notebookCall?.id];
    return {
      chapter, group: group.name, data,
      id: legacyIds.get(data) ?? authoredId ?? kinaco?.id ?? reference?.id ?? tutorial?.id ?? notebookCall.id,
      files: tutorial?.files ?? [],
      fixture: kinaco?.fixture ?? reference?.fixture ?? (notebookCall?.fixture ? callPracticeFixture : ""),
      reference: reference?.referenceAnchor,
      notebook: notebookCall?.notebook ?? kinaco?.notebook,
      expected: guided?.expected ?? kinaco?.expected ?? reference?.expected ?? tutorial?.expected ?? notebookCall?.training?.expected ?? exerciseOutcomeText(outcome),
      expectedKind: tutorial?.expectedKind ?? (outcome || notebookCall?.training ? "description" : undefined),
      expectedOutput: tutorial?.expectedOutput ?? outcome?.stdout,
      expectedFigures: outcome?.figures,
      outputSuffix: notebookCall?.training?.expected,
      training: guided ?? kinaco ?? notebookCall?.training,
      processing: Boolean(tutorial || kinaco?.project)
    };
  }));

function hasWritingExercise(lesson) {
  return Boolean(lesson.data[6]?.trim() && lesson.data[9]?.trim());
}

function restoreEditorSession(lesson, previous, legacyDraft, sample, defaultMode) {
  const drafts = {...previous?.drafts};
  const hasExercise = hasWritingExercise(lesson);
  const isTemplate = typeof legacyDraft === "string" && (legacyDraft === sample || legacyDraft === lesson.data[10]);
  // Older guided lessons could copy the shared, unedited sample into starter.
  if (hasExercise && isTemplate && drafts.starter === legacyDraft) delete drafts.starter;
  if (typeof legacyDraft === "string" && drafts[defaultMode] === undefined && (!hasExercise || !isTemplate)) {
    drafts[defaultMode] = legacyDraft;
  }
  const previousMode = previous?.mode;
  const mode = previousMode === "example" && drafts.example === undefined ? defaultMode : previousMode ?? defaultMode;
  return {...previous, mode, drafts, editorVersion: 1};
}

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
state.checkpoints ??= {};
const params = new URLSearchParams(location.search);
const requestedLesson = params.get("lesson");
const openOutlineOnStart = params.get("search") !== "1" && startInFoundationOutline(requestedLesson, state.selected);
const api = params.get("api");
if (requestedLesson === "reference-inspect" && api && api.length <= 160 &&
    /^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*$/.test(api)) state.referenceApi = api;
else if (requestedLesson === "reference-inspect") delete state.referenceApi;
const savedApi = typeof state.selected === "string" && state.selected.startsWith("api:") ? state.selected.slice(4) : "";
const activeApi = requestedLesson === "api-lesson" ? api : requestedLesson === null ? savedApi : "";
if (validApiLessonName(activeApi)) {
  openApiPosition(activeApi, requestedLesson === "api-lesson" ? params.get("kind") : state.apiLessonKind);
}
const requestedId = requestedLesson === "api-lesson" && validApiLessonName(activeApi) ? "api:" + activeApi : requestedLesson;
const requestedIndex = lessons.findIndex(lesson => String(lesson.id) === requestedId);
let selected = requestedIndex >= 0 ? requestedIndex : Math.max(0, lessons.findIndex(lesson => lesson.id === state.selected));
const kinacoLessons = lessons.filter(lesson => lesson.training?.checks && !lesson.apiLesson && !foundationCheckpoints[lesson.id]);
if (requestedIndex >= 0 && requestedLesson !== "api-lesson") history.replaceState(null, "", location.pathname);
let worker;
let active = null;
let timer;
let artifactUrl;
const code = $("code");
let variableRevision = 0;
const pythonEditor = createPythonEditor(code, $("code-paint"), $("code-suggestions"), $("suggest-code"));
const output = $("output");
const run = $("run");
const fileInput = $("tutorial-upload");
const lessonQuery = $("lesson-search");
const chapterSearchEntries = lessons.slice(0, baseLessonCount).map(({id, group, data, processing}) => {
  const words = data.slice(1, 8).join(" ").replace(/<[^>]+>/g, " ");
  const library = /^fundamentals-/.test(id) ? "Python基礎"
    : String(id).startsWith("kinaco-fr-") ? "KINACO"
    : /NumPy|配列/.test(group + " " + data[0]) ? "NumPy"
    : /Matplotlib|描画・可視化/.test(group + " " + data[0]) ? "Matplotlib"
    : /KINACO|入力・配列・格子|計算・描画・保存/.test(group + " " + data[0]) ? "KINACO"
    : "Python";
  const kind = processing ? "practice" : /^fundamentals-/.test(id) || group === "基礎の到達確認" ? "basic" : "exercise";
  return searchEntry(data[0], group, [words, library, lessonKinds[kind], grammarConceptSearchWords(id)].join(" "), {id, library, kind, processing});
});
let loadedSearch;
let searchIndex;
let resultLimit = 36;
let catalogMode = "study";
let lessonCourse = buildLessonCourse(lessons.slice(0, baseLessonCount));

function prepareLessonSearch() {
  loadedSearch ??= loadLessonIndex().then(result => {
    searchIndex = result;
    pythonEditor.loadCatalog(result.entries);
    lessonCourse = buildLessonCourse(lessons.slice(0, baseLessonCount), result.entries);
    renderNav();
    renderLessonNotes(lessons[selected]);
  });
}

function catalogMatches() {
  const phrase = lessonSearchText(lessonQuery.value.trim());
  const terms = phrase.split(/\s+/).filter(Boolean);
  const results = [];
  const library = $("lesson-library").value;
  const kind = $("lesson-kind").value;
  const matchesFilters = entry => catalogMode === "processing" || ((!library || entry.library === library) && (!kind || entry.kind === kind));
  for (const lesson of lessonCourse[catalogMode]) {
    const entry = lesson.name ? lesson : chapterSearchEntries[lessonPositions.get(lesson.id)];
    const rank = lessonSearchRank(entry, phrase, terms);
    if (rank >= 0 && matchesFilters(entry)) results.push({entry, rank});
  }
  if (phrase) results.sort((a, b) => a.rank - b.rank || a.entry.title.localeCompare(b.entry.title, "ja"));
  return results;
}

function filtersActive() {
  return catalogMode === "study" && Boolean($("lesson-library").value || $("lesson-kind").value || lessonQuery.value.trim());
}

function renderLessonMatches(completed, results = catalogMatches()) {
  const status = document.createElement("p");
  status.className = "lesson-search-status";
  status.setAttribute("role", "status");
  status.textContent = !searchIndex && catalogMode === "study" ? `${results.length}件 · 読み込み中…`
    : searchIndex?.partial && catalogMode === "study" ? `${results.length}件 · 一部の情報を取得できませんでした`
    : `${results.length.toLocaleString("ja")}件`;
  const unfinished = filtersActive() && results.find(({entry}) => !completed.has(entry.id));
  const nextUnfinished = document.createElement("button");
  nextUnfinished.type = "button";
  nextUnfinished.className = "secondary lesson-more";
  nextUnfinished.textContent = "最初の未完了へ";
  if (unfinished) nextUnfinished.onclick = () => openCatalogEntry(unfinished.entry);
  const buttons = results.slice(0, resultLimit).map(({entry}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-item lesson-search-result";
    const heading = document.createElement("span");
    heading.className = "lesson-result-heading";
    const title = document.createElement("span");
    title.className = "lesson-result-title";
    title.textContent = entry.title;
    heading.append(title);
    const finished = completed.has(entry.id);
    if (finished) {
      const mark = document.createElement("span");
      mark.className = "lesson-result-complete";
      mark.textContent = "✓ 完了済み";
      heading.append(mark);
    }
    const context = document.createElement("small");
    context.textContent = [entry.library, lessonKinds[entry.kind]].filter(Boolean).join(" · ");
    button.setAttribute("aria-label", [entry.title, finished ? "完了済み" : "", context.textContent].filter(Boolean).join("、"));
    if (lessons[selected].id === entry.id) button.setAttribute("aria-current", "step");
    button.append(heading, context);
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
      renderLessonMatches(completed, results);
      $("nav").querySelectorAll(".lesson-search-result")[firstNew]?.focus();
    };
    buttons.push(more);
  }
  const checklistOpen = $("nav").querySelector(".foundation-checklist")?.open;
  const library = $("lesson-library").value;
  if (catalogMode === "study" && (!library || library === "Python基礎") && !$("lesson-kind").value && !lessonQuery.value.trim()) {
    const checklist = dictionaryElement("details", undefined, "foundation-checklist");
    checklist.append(dictionaryElement("summary", "基礎編の文法チェックリスト"));
    const populate = () => renderFoundationChecklist(checklist, completed, id => lessons[lessonPositions.get("fundamentals-" + id)].data[0]);
    checklist.addEventListener("toggle", () => {
      if (checklist.open && checklist.children.length === 1) populate();
    });
    if (checklistOpen) {
      populate();
      checklist.open = true;
    }
    buttons.push(checklist);
  }
  const items = [status];
  if (catalogMode === "study" && library === "Python基礎") {
    const link = foundationOutlineLink("基礎編の目次");
    link.className = "nav-item";
    items.push(link);
  }
  $("nav").replaceChildren(...items, ...(unfinished ? [nextUnfinished] : []), ...buttons);
}

function openCatalogEntry(entry) {
  select(entry.name ? openApiPosition(entry.name, entry.kind) : lessonPositions.get(entry.id));
}

function currentCourse() {
  return lessonCourse[lessons[selected].processing ? "processing" : "study"];
}

function navigationCourse(results) {
  return filtersActive() ? (results ?? catalogMatches()).map(({entry}) => entry) : currentCourse();
}

function neighboringLesson(course, offset) {
  const selectedId = lessons[selected].id;
  const position = course.findIndex(entry => entry.id === selectedId);
  if (position >= 0) return course[position + offset];
  if (!filtersActive()) return;
  const order = currentCourse();
  const current = order.findIndex(entry => entry.id === selectedId);
  if (current < 0) return offset === 1 ? course[0] : undefined;
  const included = new Map(course.map(entry => [entry.id, entry]));
  for (let i = current + offset; order[i]; i += offset) {
    const target = included.get(order[i].id);
    if (target) return target;
  }
}

function renderCourseNavigation(course) {
  const lesson = lessons[selected];
  const showButton = (id, target, label) => {
    const button = $(id);
    button.hidden = !target;
    button.setAttribute("aria-label", target ? label + " " + (target.title ?? target.data[1]) : label);
  };
  showButton("previous", neighboringLesson(course, -1), "前のレッスン");
  const next = neighboringLesson(course, 1);
  showButton("next", next, "次のレッスン");
  $("guided-next").textContent = next ? "出力が合ったので次へ" : "出力が合ったので完了";
  const order = currentCourse();
  const globalPosition = order.findIndex(entry => entry.id === lesson.id);
  const kind = lesson.processing ? "処理演習" : "レッスン";
  $("chapter").textContent = globalPosition >= 0 ? kind + " " + (globalPosition + 1) + " / " + order.length : kind;
}

function adjacentCatalogEntry(offset) {
  const target = neighboringLesson(navigationCourse(), offset);
  if (target) openCatalogEntry(target);
  return Boolean(target);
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
  invalidateVariableTypes();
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
  const editing = document.body.dataset.pane !== "lesson";
  const openLabel = practiceState().mode === "research" ? "研究コードを開く"
    : startsInPractice(lessons[selected]) ? "練習を開く" : "コードを開く";
  mobileRun.textContent = running ? "停止" : editing ? "実行" : openLabel;
  $("check").disabled = running;
}

for (const button of paneButtons) {
  button.onclick = () => showPane(button.dataset.pane);
}
mobileRun.onclick = () => {
  if (active) execute();
  else if (document.body.dataset.pane !== "lesson") execute();
  else if (startsInPractice(lessons[selected]) && practiceState().mode !== "research") switchEditorMode(practiceState().mode === "blank" ? "blank" : "starter");
  else showPane("code");
};

function setMenu(open, restoreFocus = false) {
  sidebar.classList.toggle("open", open);
  $("menu-backdrop").hidden = !open;
  $("menu").setAttribute("aria-expanded", String(open));
  if (restoreFocus) $("menu").focus({preventScroll: true});
}

const editorInputs = document.querySelector(".editor-input-tools");
if (typeof ResizeObserver === "function") {
  new ResizeObserver(() => {
    if (editorInputs.offsetHeight) $("code-panel").style.setProperty("--editor-input-height", `${editorInputs.offsetHeight}px`);
  }).observe(editorInputs);
}

if (window.visualViewport) {
  const viewport = window.visualViewport;
  const updateKeyboard = () => {
    const layoutHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
    const keyboardOpen = compactLayout.matches && document.activeElement === code &&
      viewport.scale <= 1.05 && layoutHeight - viewport.height > 105;
    const opened = keyboardOpen && !document.body.classList.contains("keyboard-open");
    document.body.classList.toggle("keyboard-open", keyboardOpen);
    if (keyboardOpen) document.body.style.setProperty("--keyboard-viewport", `${viewport.height}px`);
    else document.body.style.removeProperty("--keyboard-viewport");
    if (opened) editorInputs.scrollIntoView({block: "start"});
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
  const id = draftKey(lesson);
  const current = state.kinaco[id];
  if (current?.editorVersion === 1) return current;
  const defaultMode = startsInPractice(lesson) ? "starter" : "example";
  return state.kinaco[id] = restoreEditorSession(lesson, current, lessonDraft(lesson), lessonSample(lesson), defaultMode);
}

const researchSources = new Map();
let editorModeRevision = 0;

function editorSource(lesson, mode) {
  if (mode === "research") return researchSources.get(lesson.id)?.code ?? "";
  if (mode === "example") return lessonSample(lesson);
  return {starter: lesson.data[9], blank: "", solution: lesson.data[10]}[mode];
}

function renderEditorMode() {
  const lesson = lessons[selected];
  const {mode, passed} = practiceState(lesson);
  const labels = {research: "研究コード", example: "見本", starter: "練習用コード", blank: "白紙", solution: "解答例"};
  const checkpoint = Boolean(foundationCheckpoints[lesson.id]);
  $("training-mode").textContent = checkpoint && mode === "starter" ? "白紙の課題" : labels[mode];
  $("training-status").hidden = !checkpoint && !lesson.training?.checks;
  $("training-status").textContent = checkpoint ? (state.checkpoints[lesson.id]?.writing ? "白紙の課題は判定通過" : "白紙の課題は未判定")
    : passed === "blank" ? "白紙モードで判定通過" : passed === "starter" ? "補助つきで判定通過" : "未判定";
  $("training-toolbar").hidden = !hasWritingExercise(lesson) || mode === "research";
  $("check").hidden = mode === "research" || !(lesson.training?.checks || lesson.training?.checkOutput);
  $("check").disabled = Boolean(active);
  renderResearchEditor(lesson, mode);
  for (const button of document.querySelectorAll("[data-training-mode]")) {
    button.setAttribute("aria-pressed", String(button.dataset.trainingMode === mode));
  }
}

function renderResearchEditor(lesson, mode) {
  const visible = mode === "research";
  const entry = visible ? researchSources.get(lesson.id) : undefined;
  $("research-editor").hidden = !visible;
  $("reset").hidden = visible;
  $("research-reset").disabled = !entry;
  $("research-origin").hidden = !entry;
  if (entry) {
    $("research-origin").href = entry.url;
    $("research-origin").textContent = `研究リポジトリの ${entry.start}〜${entry.end} 行`;
  }
}

async function fetchResearchSource(lesson) {
  const entry = await loadPlumeEntry(lesson.apiLesson.name);
  researchSources.set(lesson.id, entry);
  return entry;
}

async function restoreResearchCode(lesson, revision) {
  const status = $("research-editor-status");
  status.textContent = "研究コードを読み込み中です。";
  try {
    const entry = await fetchResearchSource(lesson);
    if (revision !== editorModeRevision) return;
    status.textContent = "";
    if (practiceState(lesson).drafts.research === undefined) setCode(entry.code);
    renderResearchEditor(lesson, "research");
  } catch {
    if (revision === editorModeRevision) {
      status.textContent = "研究コードを読み込めませんでした。「解説」からもう一度移せます。";
    }
  }
}

async function openResearchCode(lesson) {
  const revision = editorModeRevision;
  await fetchResearchSource(lesson);
  if (lesson === lessons[selected] && revision === editorModeRevision) switchEditorMode("research");
}

function loadEditorMode(lesson, mode) {
  const revision = ++editorModeRevision;
  $("research-editor-status").textContent = "";
  setCode(practiceState(lesson).drafts[mode] ?? editorSource(lesson, mode));
  if (mode === "research" && !researchSources.has(lesson.id)) void restoreResearchCode(lesson, revision);
  const practicing = mode === "starter" || mode === "blank";
  $("practice-reminder").hidden = !practicing;
  $("practice-reminder").open = practicing;
  renderEditorMode();
}

function switchEditorMode(mode) {
  const lesson = lessons[selected];
  const practice = practiceState(lesson);
  if (mode === "research" && practice.mode !== "research") practice.beforeResearch = practice.mode;
  practice.mode = mode;
  loadEditorMode(lesson, mode);
  if (lesson.training?.guided) $("guided-result").hidden = true;
  save();
  if (compactLayout.matches) showPane("code", {reveal: true});
  else code.focus();
}

function renderNav() {
  const passed = kinacoLessons.filter(lesson => state.kinaco[lesson.id]?.passed);
  const passedApis = Object.keys(state.kinaco).filter(id => id.startsWith("api:") && state.kinaco[id]?.passed);
  const completed = new Set([...state.done, ...passed.map(lesson => lesson.id), ...passedApis]);
  $("lesson-search-clear").hidden = !lessonQuery.value;
  $("lesson-filters").hidden = catalogMode === "processing";
  for (const button of document.querySelectorAll("[data-catalog]")) {
    button.setAttribute("aria-pressed", String(button.dataset.catalog === catalogMode));
  }
  const results = catalogMatches();
  renderLessonMatches(completed, results);
  renderCourseNavigation(navigationCourse(results));
  const current = lessons[selected];
  const training = Boolean(current.training?.checks && !current.apiLesson && !foundationCheckpoints[current.id]);
  const projects = kinacoLessons.filter(lesson => lesson.training.project && state.kinaco[lesson.id]?.passed === "blank").length;
  const filtered = filtersActive();
  const filteredDone = filtered ? results.filter(({entry}) => completed.has(entry.id)).length : 0;
  const filterLabel = $("lesson-library").value || "絞り込み";
  $("count").textContent = filtered ? `${filterLabel} ${filteredDone} / ${results.length}件完了`
    : training ? `判定 ${passed.length}/${kinacoLessons.length} · 総合課題（白紙） ${projects}/5`
    : `${completed.size}件完了`;
  $("progress").hidden = filtered ? !results.length : !training;
  $("progress").max = filtered ? Math.max(1, results.length) : kinacoLessons.length;
  $("progress").value = filtered ? filteredDone : passed.length;
  $("progress").setAttribute("aria-label", filtered ? filterLabel + "の学習進捗" : "KINACO演習の判定進捗");
  $("complete").hidden = Boolean(current.training?.checks || foundationCheckpoints[current.id]);
  $("complete").textContent = state.done.includes(lessons[selected].id) ? "✓ 完了済み" : "✓ 完了にする";
  $("complete").setAttribute("aria-pressed", String(state.done.includes(lessons[selected].id)));
}

function setRunStatus(message = "") {
  const status = $("run-status");
  status.textContent = message;
  status.hidden = !message;
}

function currentRunStatus() {
  if (active?.lesson === selected) return active.check ? "判定中…" : "実行中…";
}

function clearOutput(message = "実行すると、ここに結果が表示されます。") {
  output.textContent = "";
  $("guided-result").hidden = true;
  setRunStatus(message);
  const assessment = $("assessment-result");
  assessment.hidden = true;
  assessment.textContent = "";
  $("execution-error").hidden = true;
  $("execution-error-reason").textContent = "";
  $("execution-error-raw").textContent = "";
  $("execution-error-jump").onclick = null;
  $("plots").replaceChildren();
  if (artifactUrl) URL.revokeObjectURL(artifactUrl);
  artifactUrl = undefined;
  $("download-results").hidden = true;
  $("download-results").removeAttribute("href");
}

const variableTypeNames = {
  int: "整数", float: "小数を扱える数", complex: "複素数", bool: "真偽値",
  str: "文字列", bytes: "バイト列", NoneType: "値がないことを表す None",
  list: "リスト", tuple: "タプル", dict: "辞書", set: "集合", frozenset: "内容を変更できない集合",
  "array.array": "同じ種類の値を並べる配列",
  "numpy.ndarray": "NumPy配列", "numpy.memmap": "ファイルと結び付いたNumPy配列"
};

function variableRow({name, type, dtype, typecode, shape, size, length, preview}) {
  const row = dictionaryElement("div");
  const label = dictionaryElement("dt");
  label.append(dictionaryElement("code", name));
  const detail = dictionaryElement("dd");
  const kind = dictionaryElement("span", "型 ");
  kind.append(dictionaryElement("code", type));
  if (Object.hasOwn(variableTypeNames, type)) kind.append("（" + variableTypeNames[type] + "）");
  detail.append(kind);
  if (dtype) {
    const elementType = dictionaryElement("span", shape ? "要素の型 dtype " : "数値の型 dtype ");
    elementType.append(dictionaryElement("code", dtype));
    detail.append(elementType);
  }
  if (typecode) {
    const elementType = dictionaryElement("span", "要素の型を表す記号 typecode ");
    elementType.append(dictionaryElement("code", typecode));
    detail.append(elementType);
  }
  if (shape) {
    const tuple = "(" + shape.join(", ") + (shape.length === 1 ? "," : "") + ")";
    const dimensions = shape.length === 2 ? shape[0] + "行 × " + shape[1] + "列" : shape.length + "次元";
    const outline = dictionaryElement("span", "形 shape ");
    outline.append(dictionaryElement("code", tuple), "（" + dimensions + "）");
    detail.append(outline);
  }
  const count = size ?? length;
  if (count !== undefined) detail.append(dictionaryElement("span", "要素数 " + count));
  if (preview !== undefined) {
    const value = dictionaryElement("span", "値 ", "variable-preview");
    value.append(dictionaryElement("code", preview));
    detail.append(value);
  }
  row.append(label, detail);
  return row;
}

function showVariableTypes(snapshot, fallback = "コードを実行すると、変数の型をここで確認できます。") {
  const rows = snapshot?.rows ?? [];
  const list = $("variable-types");
  $("variable-summary").textContent = rows.length ? `変数の型（${rows.length}件）` : "変数の型";
  $("variable-status").textContent = rows.length
    ? "実行直後の変数です。値が長い場合は一部を表示します。" + (snapshot.truncated ? "最初の " + rows.length + " 件を表示しています。" : "")
    : snapshot?.rows ? "このコードの実行後に、表示対象の変数はありません。" : fallback;
  list.replaceChildren(...rows.map(variableRow));
  list.hidden = !rows.length;
}

function invalidateVariableTypes() {
  variableRevision++;
  showVariableTypes();
}

function setCode(value) {
  code.value = value;
  invalidateVariableTypes();
  code.scrollTop = 0;
  code.scrollLeft = 0;
  pythonEditor.reset(editorFixture(lessons[selected]));
  updateLines();
}

function lessonSample(lesson) {
  return lesson.id === "reference-inspect" && state.referenceApi ? apiInspectionSource(state.referenceApi) : lesson.data[8];
}

function draftKey(lesson) {
  return lesson.id === "reference-inspect" && state.referenceApi ? lesson.id + "-" + state.referenceApi : lesson.id;
}

function startsInPractice(lesson) {
  return hasWritingExercise(lesson) && draftKey(lesson) === lesson.id;
}

function lessonDraft(lesson) {
  const id = draftKey(lesson);
  const draft = state.drafts[id];
  if (lesson.apiLesson && draft?.includes("import inspect")) {
    const oldDefault = apiInspectionSource(lesson.apiLesson.name);
    if (draft === oldDefault || draft === oldDefault + "\n\n# 入力を変え、結果を print で確認する。") {
      delete state.drafts[id];
      save();
      return;
    }
  }
  return draft;
}

function updateLines() {
  $("lines").textContent = code.value.split("\n").map((_, i) => i + 1).join("\n");
  $("lines").scrollTop = code.scrollTop;
}

function renderLessonNotes(lesson) {
  if (lesson.apiLesson) {
    const {name, type} = lesson.apiLesson;
    const kind = type || searchIndex?.notes[name]?.[0] || searchIndex?.entries.find(entry => entry.name === name)?.kind;
    $("subtitle").textContent = apiKindLabels[kind] ?? lesson.data[2];
    $("explanation").replaceChildren(...[apiKindExplanations[kind], lesson.data[5]].filter(Boolean)
      .map(text => dictionaryElement("p", text, "lesson-intro")));
  }
  renderLessonPrerequisites($("lesson-prerequisites"), lesson, lessonCourse, searchIndex);
  renderDictionary($("inline-api"), lesson, searchIndex, () => openResearchCode(lesson));
}

function recordFoundationCheckpoint(id, part) {
  const passed = state.checkpoints[id] ??= {};
  passed[part] = true;
  if (passed.predictions && passed.writing && !state.done.includes(id)) state.done.push(id);
  save();
  if (lessons[selected].id === id) renderEditorMode();
  renderNav();
  return passed.predictions && passed.writing;
}

function renderGuidedPractice(lesson) {
  const guided = Boolean(lesson.training?.guided);
  const checkpoint = foundationCheckpoints[lesson.id];
  $("guided-example").hidden = !guided || Boolean(checkpoint);
  $("guided-example-code").textContent = guided ? lesson.data[8] : "";
  $("guided-example-output").textContent = guided ? lesson.training.exampleOutput : "";
  $("guided-result-expected").textContent = guided ? lesson.expected : "";
  $("training-example").hidden = guided;
  $("training-starter").textContent = checkpoint ? "白紙の課題を開く" : guided ? "練習用コードを開く" : "補助つき";
  $("training-blank").hidden = guided;
  const button = $("toggle-lesson-reference");
  button.hidden = !guided;
  button.textContent = lesson.id === "fundamentals-execution" ? "操作の補足を見る" : "文法の見取り図・用語辞書を見る";
  button.setAttribute("aria-expanded", "false");
  const content = $("lesson-reference-content");
  const concept = $("grammar-concept");
  if (guided) content.prepend(concept);
  else $("explanation").before(concept);
  content.hidden = guided;
}

function foundationLessonLabel(id) {
  return lessons[lessonPositions.get("fundamentals-" + id)].data[0];
}

function showFoundationOutline() {
  const route = new URLSearchParams(location.search);
  if (route.get("lesson") !== foundationOutlineRoute) {
    history.replaceState(null, "", "index.html?lesson=" + foundationOutlineRoute);
  }
  showPane("lesson", {reset: true});
  document.body.classList.add("show-foundation-outline");
  $("foundation-outline").hidden = false;
  $("mobile-title").textContent = "基礎編の目次";
  $("breadcrumb").textContent = "Python基礎";
  renderFoundationOutline($("outline-chapters"), new Set(state.done), foundationLessonLabel);
  const checklist = $("outline-checklist");
  if (checklist.open) renderFoundationChecklist(checklist, new Set(state.done), foundationLessonLabel);
  const lesson = lessons[selected];
  const resume = $("outline-resume");
  resume.hidden = lesson.id === "fundamentals-execution";
  resume.href = lesson.apiLesson ? "index.html?" + new URLSearchParams({lesson: "api-lesson", api: lesson.apiLesson.name})
    : "index.html?" + new URLSearchParams({lesson: lesson.id});
  setMenu(false);
  $("outline-title").focus();
  window.scrollTo(0, 0);
}

$("outline-checklist").addEventListener("toggle", () => {
  const checklist = $("outline-checklist");
  if (checklist.open && checklist.children.length === 1) {
    renderFoundationChecklist(checklist, new Set(state.done), foundationLessonLabel);
  }
});
$("outline-checklist-link").onclick = () => { $("outline-checklist").open = true; };

function select(index, scroll = true) {
  document.body.classList.remove("show-foundation-outline");
  $("foundation-outline").hidden = true;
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
  } else if (["api-lesson", foundationOutlineRoute].includes(new URLSearchParams(location.search).get("lesson"))) {
    history.replaceState(null, "", location.pathname);
  }
  const {group, data} = lessons[index];
  const [label, title, subtitle, objective, first, second, exercise, hint] = data;
  $("breadcrumb").textContent = `レッスン  /  ${group}  /  ${label}`;
  $("title").textContent = title;
  $("mobile-title").textContent = title;
  $("subtitle").textContent = subtitle;
  $("objective").textContent = objective;
  renderFrLearningPath($("fr-learning-path"), lesson.id);
  renderGrammarConcept($("grammar-concept"), lesson.id);
  if (lesson.id === "fundamentals-execution") $("grammar-concept").hidden = true;
  if (!lesson.apiLesson) $("explanation").innerHTML = [first, second].filter(Boolean).map(text => `<div class="lesson-intro">${text}</div>`).join("");
  $("exercise").textContent = exercise;
  renderFoundationExerciseContext($("exercise-context"), lesson.id);
  $("report-run-guide").hidden = lesson.id !== "kinaco-trace";
  $("practice-text").textContent = exercise;
  const expected = lesson.apiPractice?.expected ?? lesson.expected;
  for (const id of ["exercise-expected", "practice-expected"]) {
    $(id).textContent = expected ? "完成したら確認する結果\n" + expected : "";
    $(id).hidden = !expected;
  }
  $("hint").textContent = hint;
  $("hint-box").open = false;
  $("hint-box").hidden = !hint;
  const exercisePanel = $("lesson-exercise");
  exercisePanel.hidden = !exercise?.trim();
  $("legacy-practice").hidden = Boolean(lesson.training);
  $("solution").hidden = !data[10];
  $("starter").hidden = !data[9];
  $("api-example").hidden = !data[8];
  renderApiLessonPractice($("api-worked"), lesson);
  renderApiKnowledgeCheck($("api-knowledge-check"), lesson);
  renderFoundationCheckpoint($("foundation-checkpoint"), foundationCheckpoints[lesson.id],
    () => recordFoundationCheckpoint(lesson.id, "predictions"));
  renderLessonNotes(lesson);
  $("training-actions").hidden = !lesson.training;
  $("project-spec").hidden = !lesson.training?.project;
  renderGuidedPractice(lesson);
  loadEditorMode(lesson, practiceState(lesson).mode);
  save();
  renderTutorialFiles(lessons[index].files);
  setMenu(false);
  clearOutput(currentRunStatus());
  renderNav();
  showPane("lesson", {reset: scroll});
}

function finish(message, completed = false) {
  clearTimeout(timer);
  if (active?.lesson === selected) {
    setRunStatus(message);
    const showPracticeResult = completed && lessons[selected].training?.guided &&
      active.mode === "starter" && practiceState().mode === "starter";
    $("guided-result").hidden = !showPracticeResult;
    if (active.variableRevision === variableRevision) {
      showVariableTypes(completed ? active.variables : undefined, completed
        ? "変数の型を取得できませんでした。" : "実行が完了すると、変数の型を確認できます。");
    }
  }
  active = null;
  setRunLabel(false);
}

function finishError(text, problem) {
  if (active?.lesson === selected) {
    const source = active.source;
    const guide = explainExecutionError(problem, source);
    const panel = $("execution-error");
    const context = $("execution-error-context");
    context.textContent = [guide.phase, guide.type].filter(Boolean).join(" · ");
    context.hidden = !context.textContent;
    $("execution-error-location").hidden = !guide.location;
    $("execution-error-place").textContent = guide.location ?? "";
    $("execution-error-code").hidden = guide.code === undefined;
    $("execution-error-code").textContent = guide.code ?? "";
    $("execution-error-next").textContent = guide.next;
    $("execution-error-example").hidden = !guide.example;
    $("execution-error-example").open = true;
    $("execution-error-example-code").textContent = guide.example ?? "";
    $("execution-error-original").open = false;
    $("execution-error-raw").textContent = text;
    const lessonLink = $("execution-error-lesson");
    const exercise = pythonErrorLessons[guide.type];
    $("execution-error-lesson-row").hidden = !exercise;
    if (exercise) lessonLink.href = "index.html?lesson=fundamentals-" + exercise;
    const jump = $("execution-error-jump");
    jump.hidden = !guide.line || code.value !== source;
    jump.textContent = "該当行をコードで開く";
    jump.onclick = () => {
      if (code.value !== source) {
        jump.textContent = "コードが変わりました。もう一度実行してください";
        return;
      }
      const start = source.split("\n").slice(0, guide.line - 1).reduce((sum, line) => sum + line.length + 1, 0);
      showPane("code", {reveal: true});
      code.focus({preventScroll: true});
      code.setSelectionRange(start, start + guide.code.length);
      if (!state.wrap) {
        const spacing = parseFloat(getComputedStyle(code).lineHeight);
        code.scrollTop = Math.max(0, (guide.line - 1) * spacing - code.clientHeight / 2);
        $("lines").scrollTop = code.scrollTop;
      }
      pythonEditor.syncScroll();
    };
    panel.hidden = false;
    $("execution-error-reason").textContent = guide.reason;
  }
  finish();
}

function startWorker() {
  const instance = new Worker("python-worker.js?v=9");
  instance.onmessage = ({data}) => {
    if (worker !== instance || !active) return;
    if (data.type === "ready") {
      active.ready = true;
      if (active.lesson === selected) setRunStatus(currentRunStatus());
      return;
    }
    if (data.type === "variables") {
      active.variables = data;
      return;
    }
    if (data.type === "done") {
      const displayed = active.lesson === selected;
      const message = displayed && !output.textContent && !$("plots").children.length && $("download-results").hidden
        ? "実行が完了しました。表示には print() を使えます。" : "";
      if (active.checkOutput) {
        const lesson = lessons[active.lesson];
        const actual = active.stdout.join("\n").replace(/\r\n?/g, "\n").trimEnd();
        const passed = !active.stdoutOverflow && actual === lesson.expected;
        const checkpoint = foundationCheckpoints[lesson.id];
        let waitingForPredictions = false;
        if (passed && active.mode === "starter") {
          if (checkpoint) waitingForPredictions = !recordFoundationCheckpoint(lesson.id, "writing");
          else if (!state.done.includes(lesson.id)) {
            state.done.push(lesson.id);
            save();
            renderNav();
          }
        }
        if (displayed) {
          const assessment = $("assessment-result");
          assessment.textContent = passed ? "判定通過。出力が完成条件と一致しました。" +
            (waitingForPredictions ? "「解説」タブで結果予想も判定すると、到達確認が完了します。" : "")
            : "出力が完成条件と異なります。結果の値、区切り、改行を確かめてください。";
          assessment.hidden = false;
        }
      } else if (active.check) {
        const practiceMode = active.mode === "starter" || active.mode === "blank";
        if (practiceMode) {
          const practice = practiceState(lessons[active.lesson]);
          if (practice.passed !== "blank") practice.passed = active.mode;
          save();
          if (displayed) renderEditorMode();
          renderNav();
        }
        if (displayed) {
          const assessment = $("assessment-result");
          assessment.textContent = practiceMode ? "判定通過。用意したケースをすべて通りました。"
            : "判定通過。学習進捗は補助つき・白紙モードの判定で記録されます。";
          assessment.hidden = false;
        }
      }
      finish(message, true);
      return;
    }
    if (data.type === "error") {
      finishError(data.text, data);
      return;
    }
    if (data.type === "stdout" && active.checkOutput && !active.stdoutOverflow) {
      active.stdoutSize += data.text.length + 1;
      active.stdoutOverflow = active.stdoutSize > 30000;
      if (!active.stdoutOverflow) active.stdout.push(data.text);
    }
    if (active.lesson !== selected) return;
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
    } else if ((data.type === "stdout" || data.type === "stderr") && output.textContent.length < 30000) {
      const guidance = data.type === "stderr" && /Data has no positive values, and therefore cannot be log-scaled/i.test(data.text)
        ? "\n縦軸を対数にするには、表示する値に正の数が必要です。ax.set_yscale('log') の前にデータを確かめ、0以下は除くか、0を含めて表示する場合は 'linear' を使います。" : "";
      output.textContent += (data.text + guidance).slice(0, 30000 - output.textContent.length) + "\n";
      output.scrollTop = output.scrollHeight;
    }
  };
  instance.onerror = event => {
    if (worker !== instance) return;
    instance.terminate();
    worker = null;
    finishError(event.message || "Python の実行環境を起動できませんでした。", {phase: "runtime"});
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
  const source = code.value;
  const mode = practiceState(lesson).mode;
  if (mode === "research") check = false;
  const checks = check ? lesson.training?.checks ?? "" : "";
  const checkOutput = check && lesson.training?.checkOutput;
  const execution = {
    lesson: selected, check: Boolean(checks || checkOutput), checkOutput,
    stdout: checkOutput ? [] : undefined, stdoutSize: 0, source, variableRevision,
    mode
  };
  const fixture = editorFixture(lesson);
  const selectedFiles = [...fileInput.files];
  active = execution;
  showVariableTypes(undefined, "コードの実行後に変数の型を表示します。");
  clearOutput(worker ? currentRunStatus() : "Python を準備中です。初回は少し時間がかかります。");
  setRunLabel(true);
  if (compactLayout.matches) {
    code.blur();
    showPane("result", {reveal: true});
  }
  let phase = "files";
  try {
    const files = selectedFiles.length
      ? await Promise.all(selectedFiles.map(async file => ({name:file.name, bytes:await file.arrayBuffer()})))
      : [];
    if (active !== execution) return;
    phase = "runtime";
    worker ??= startWorker();
    worker.postMessage({
      code: source, fixture, files, isolated: Boolean(lesson.training || lesson.reference || lesson.apiLesson),
      inspectVariables: true,
      f90nml: lesson.apiLesson?.name === "f90nml.read" || [fixture, source, checks].some(snippet =>
        /^\s*(?:import\s+f90nml\b|from\s+f90nml\s+import\b)/m.test(snippet ?? "")),
      checks,
      artifacts: execution.check && Boolean(lesson.training.project)
    }, files.map(file => file.bytes));
    timer = setTimeout(() => {
      worker?.terminate();
      worker = null;
      finishError("実行がタイムアウトしました。", {phase: "timeout", ready: execution.ready});
    }, 90000);
  } catch (error) {
    if (active === execution) finishError(error?.message || String(error), {phase});
  }
}
run.onclick = () => execute();
$("check").onclick = () => execute(true);
for (const button of document.querySelectorAll("[data-training-mode]")) {
  button.onclick = () => switchEditorMode(button.dataset.trainingMode);
}
code.addEventListener("input", () => {
  invalidateVariableTypes();
  const practice = practiceState();
  practice.drafts[practice.mode] = code.value;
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
  const extra = line.trimEnd().endsWith(":") ? " ".repeat(pythonIndentWidth) : "";
  if (!indent && !extra) return;
  event.preventDefault();
  code.setRangeText("\n" + indent + extra, code.selectionStart, code.selectionEnd, "end");
  code.dispatchEvent(new Event("input"));
});

for (const button of document.querySelectorAll("[data-insert]")) {
  button.addEventListener("pointerdown", event => event.preventDefault());
  button.onclick = () => insertPythonSymbol(code, button.dataset.insert, button.hasAttribute("data-pair"));
}

function changeIndent(remove = false) {
  const start = code.selectionStart;
  const end = code.selectionEnd;
  const lineStart = code.value.slice(0, start).lastIndexOf("\n") + 1;
  const lastSelected = end > start && code.value[end - 1] === "\n" ? end - 1 : end;
  const lineEnd = code.value.indexOf("\n", lastSelected);
  const stop = lineEnd === -1 ? code.value.length : lineEnd;
  const lines = code.value.slice(lineStart, stop).split("\n");
  const changed = lines.map(line => remove
    ? line.slice(Math.min(line.match(/^ */)[0].length, pythonIndentWidth))
    : " ".repeat(pythonIndentWidth) + line);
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
  pythonEditor.syncScroll();
}

$("wrap-code").onclick = () => {
  state.wrap = state.wrap !== true;
  save();
  renderWrap();
};
renderWrap();
function editorFixture(lesson) {
  return practiceState(lesson).mode === "research" ? "" : lesson.fixture;
}

$("download").onclick = () => {
  const source = [editorFixture(lessons[selected]), code.value].filter(Boolean).join("\n\n");
  const url = URL.createObjectURL(new Blob([source], {type: "text/x-python;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = `python-lab-${String(lessons[selected].id).replace(":", "-")}.py`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};
function resetEditorCode() {
  const lesson = lessons[selected];
  const practice = practiceState(lesson);
  const initial = editorSource(lesson, practice.mode);
  const prompt = practice.mode === "research" ? "研究コードを原文に戻しますか？" : "このコードを初期状態に戻しますか？";
  if (code.value !== initial && !window.confirm(prompt)) return;
  delete practice.drafts[practice.mode];
  switchEditorMode(practice.mode);
}
$("reset").onclick = resetEditorCode;
$("research-reset").onclick = resetEditorCode;
$("research-back").onclick = () => {
  const lesson = lessons[selected];
  switchEditorMode(practiceState(lesson).beforeResearch ?? (startsInPractice(lesson) ? "starter" : "example"));
};
$("clear").onclick = () => clearOutput(currentRunStatus());
$("toggle-lesson-reference").onclick = event => {
  const content = $("lesson-reference-content");
  content.hidden = !content.hidden;
  const first = lessons[selected].id === "fundamentals-execution";
  event.currentTarget.textContent = first ? (content.hidden ? "操作の補足を見る" : "操作の補足を閉じる")
    : (content.hidden ? "文法の見取り図・用語辞書を見る" : "文法の見取り図・用語辞書を閉じる");
  event.currentTarget.setAttribute("aria-expanded", String(!content.hidden));
};
$("previous").onclick = () => adjacentCatalogEntry(-1);
$("next").onclick = () => adjacentCatalogEntry(1);
$("guided-retry").onclick = () => {
  if (compactLayout.matches) showPane("code", {reveal: true});
  code.focus();
};
$("guided-next").onclick = () => {
  const id = lessons[selected].id;
  if (!state.done.includes(id)) state.done.push(id);
  save();
  if (!adjacentCatalogEntry(1)) {
    renderNav();
    showPane("lesson");
  }
};
$("home").onclick = $("course-start").onclick = showFoundationOutline;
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
if (openOutlineOnStart) {
  renderNav();
  showFoundationOutline();
  if (location.hash === "#outline-checklist") {
    $("outline-checklist").open = true;
    $("outline-checklist").scrollIntoView();
  }
} else {
  select(selected, false);
}
prepareLessonSearch();
if (params.get("search") === "1") {
  if (compactLayout.matches) setMenu(true);
  lessonQuery.value = params.get("q") ?? "";
  lessonQuery.dispatchEvent(new Event("input"));
}
