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
const chapters = [
  {name: "基礎文法編", lessons: fundamentals, collapsible: true},
  ...kinacoChapters.map(chapter => ({
    name: chapter.name,
    lessons: chapter.entries.map(entry => entry.data),
    collapsible: true
  })),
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
    id: legacyIds.get(data) ?? newIds.get(data) ?? kinacoEntries.get(data)?.id ?? tutorialEntries.get(data)?.id ?? callPractice.get(data).id,
    files: tutorialEntries.get(data)?.files ?? [],
    fixture: kinacoEntries.get(data)?.fixture ?? (callPractice.get(data)?.fixture ? callPracticeFixture : ""),
    training: kinacoEntries.get(data)
  })));
const key = "python-lab-v1";
let state;
try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch { state = {}; }
state.done ??= [];
state.drafts ??= {};
state.kinaco ??= {};
const requestedLesson = new URLSearchParams(location.search).get("lesson");
const requestedIndex = lessons.findIndex(lesson => lesson.id === requestedLesson);
let selected = requestedIndex >= 0 ? requestedIndex : Math.max(0, lessons.findIndex(lesson => lesson.id === state.selected));
const kinacoLessons = lessons.filter(lesson => lesson.training);
if (requestedIndex >= 0) history.replaceState(null, "", location.pathname);
let worker;
let active = null;
let timer;
let artifactUrl;
const code = $("code");
const output = $("output");
const run = $("run");
const fileInput = $("tutorial-upload");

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
const smallScreen = window.matchMedia("(max-width: 700px)");
const paneButtons = [...document.querySelectorAll("[data-pane]")];

function showPane(pane, scroll = true) {
  document.body.dataset.pane = pane;
  for (const button of paneButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.pane === pane));
  }
  if (scroll && smallScreen.matches) window.scrollTo(0, 0);
}

function setRunLabel(running) {
  run.textContent = mobileRun.textContent = running ? "■ 停止" : "▶ 実行";
  $("check").disabled = running;
}

for (const button of paneButtons) {
  button.onclick = () => showPane(button.dataset.pane);
}
mobileRun.onclick = () => run.click();

if (window.visualViewport) {
  const updateKeyboard = () => {
    const editing = document.activeElement === code;
    document.body.classList.toggle("keyboard-open",
      editing && window.innerHeight - window.visualViewport.height > 120);
  };
  window.visualViewport.addEventListener("resize", updateKeyboard);
  code.addEventListener("blur", () => document.body.classList.remove("keyboard-open"));
}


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
  if (smallScreen.matches) showPane("code");
  else code.focus();
}

function renderNav() {
  let index = 0;
  $("nav").replaceChildren(...chapters.map((group, chapter) => {
    const section = document.createElement(group.collapsible ? "details" : "section");
    section.className = "nav-group";
    if (group.collapsible) section.open = lessons[selected].chapter === chapter;
    const heading = document.createElement(group.collapsible ? "summary" : "h2");
    heading.textContent = `${String(chapter + 1).padStart(2, "0")} / ${group.name}`;
    section.append(heading);
    for (const lesson of group.lessons) {
      const position = index++;
      const button = document.createElement("button");
      button.className = "nav-item";
      const number = document.createElement("span");
      number.className = "nav-number";
      number.textContent = String(position + 1).padStart(2, "0");
      button.append(number, document.createTextNode(lesson[0]));
      const lessonEntry = lessons[position];
      const passed = state.kinaco[lessonEntry.id]?.passed;
      if (passed || state.done.includes(lessonEntry.id)) {
        const check = document.createElement("span");
        check.className = "nav-check";
        check.textContent = "✓";
        check.setAttribute("aria-label", passed === "blank" ? "白紙で判定通過" : passed ? "補助つきで判定通過" : "完了");
        button.append(check);
      }
      if (position === selected) button.setAttribute("aria-current", "step");
      button.onclick = () => select(position);
      section.append(button);
    }
    return section;
  }));
  const training = Boolean(lessons[selected].training);
  const passed = kinacoLessons.filter(lesson => state.kinaco[lesson.id]?.passed).length;
  const projects = kinacoLessons.filter(lesson => lesson.training.project && state.kinaco[lesson.id]?.passed === "blank").length;
  $("count").textContent = training ? `判定 ${passed}/${kinacoLessons.length} · 総合課題（白紙） ${projects}/5` : `${state.done.length} / ${lessons.length - kinacoLessons.length} 完了`;
  $("progress").max = training ? kinacoLessons.length : lessons.length - kinacoLessons.length;
  $("progress").value = training ? passed : state.done.length;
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

function updateLines() {
  $("lines").textContent = code.value.split("\n").map((_, i) => i + 1).join("\n");
  $("lines").scrollTop = code.scrollTop;
}

function replaceCode(value) {
  setCode(value);
  state.drafts[lessons[selected].id] = value;
  save();
}

function select(index, scroll = true) {
  selected = index;
  state.selected = lessons[index].id;
  save();
  const {chapter, group, data} = lessons[index];
  const [label, title, subtitle, objective, first, second, exercise, hint, sample] = data;
  $("breadcrumb").textContent = `レッスン  /  ${group}  /  ${label}`;
  $("chapter").textContent = `ステップ ${chapter + 1}  /  ${group}`;
  $("title").textContent = title;
  $("subtitle").textContent = subtitle;
  $("objective").textContent = objective;
  $("explanation").innerHTML = `<p>${first}</p><p>${second}</p>`;
  $("exercise").textContent = exercise;
  $("practice-reminder").textContent = exercise;
  $("practice-reminder").hidden = true;
  $("hint").textContent = hint;
  $("hint-box").open = false;
  const lesson = lessons[index];
  $("legacy-practice").hidden = Boolean(lesson.training);
  $("training-actions").hidden = !lesson.training;
  $("training-toolbar").hidden = !lesson.training;
  $("project-spec").hidden = !lesson.training?.project;
  if (lesson.training) {
    const practice = practiceState(lesson);
    setCode(practice.drafts[practice.mode] ?? trainingSource(lesson, practice.mode));
    $("practice-reminder").hidden = !["starter", "blank"].includes(practice.mode);
    renderTraining();
  } else {
    setCode(state.drafts[lesson.id] ?? sample);
  }
  renderTutorialFiles(lessons[index].files);
  $("previous").disabled = index === 0;
  $("next").hidden = index === lessons.length - 1;
  document.querySelector(".sidebar").classList.remove("open");
  $("menu").setAttribute("aria-expanded", "false");
  clearOutput(active?.lesson === selected ? "実行中…" : undefined);
  renderNav();
  showPane("lesson", scroll);
  if (scroll && !smallScreen.matches) window.scrollTo(0, 0);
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
  if (smallScreen.matches) {
    code.blur();
    showPane("result");
  }
  try {
    const files = selectedFiles.length
      ? await Promise.all(selectedFiles.map(async file => ({name:file.name, bytes:await file.arrayBuffer()})))
      : [];
    if (active !== execution) return;
    worker ??= startWorker();
    worker.postMessage({
      code: source, fixture, files, isolated: Boolean(lesson.training),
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
    state.drafts[lesson.id] = code.value;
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
  if (!event.cancelable || event.isComposing || event.inputType !== "insertLineBreak") return;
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
  let delta = 4;
  if (remove) {
    delta = -code.value.slice(lineStart).match(/^ {0,4}/)[0].length;
    code.setRangeText("", lineStart, lineStart - delta);
  } else {
    code.setRangeText("    ", lineStart, lineStart);
  }
  code.focus();
  code.setSelectionRange(Math.max(lineStart, start + delta), Math.max(lineStart, end + delta));
  code.dispatchEvent(new Event("input"));
}
for (const button of [$("indent"), $("outdent")]) {
  button.addEventListener("pointerdown", event => event.preventDefault());
}
$("indent").onclick = () => changeIndent();
$("outdent").onclick = () => changeIndent(true);
$("download").onclick = () => {
  const source = [lessons[selected].fixture, code.value].filter(Boolean).join("\n\n");
  const url = URL.createObjectURL(new Blob([source], {type: "text/x-python;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = `python-lab-${lessons[selected].id}.py`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$("reset").onclick = () => {
  if (lessons[selected].training) {
    const practice = practiceState();
    delete practice.drafts[practice.mode];
    switchTraining(practice.mode);
    return;
  }
  replaceCode(lessons[selected].data[8]);
  $("practice-reminder").hidden = true;
};
function openExercise(sourceIndex) {
  replaceCode(lessons[selected].data[sourceIndex]);
  $("practice-reminder").hidden = false;
  if (smallScreen.matches) showPane("code");
  else code.focus();
}
$("starter").onclick = () => openExercise(9);
$("solution").onclick = () => openExercise(10);
$("clear").onclick = () => clearOutput(active?.lesson === selected ? "実行中…" : undefined);
$("previous").onclick = () => select(selected - 1);
$("next").onclick = () => select(selected + 1);
$("home").onclick = () => select(0);
$("complete").onclick = () => {
  state.done = state.done.includes(lessons[selected].id) ? state.done.filter(id => id !== lessons[selected].id) : [...state.done, lessons[selected].id];
  save();
  renderNav();
};
$("menu").onclick = () => {
  const open = document.querySelector(".sidebar").classList.toggle("open");
  $("menu").setAttribute("aria-expanded", String(open));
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
