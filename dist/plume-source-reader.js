const plumeSourceRequests = new Map();
const plumeTermLinks = {
  "フルード数": ["kinaco-fr-step-layer-froude", "フルード数の求め方"],
  "換算重力": ["kinaco-fr-step-layer-froude", "換算重力とフルード数の関係"],
  "C格子": ["kinaco-fr-step-diagnose-face", "格子の面と流速の位置"],
  "淡水率": ["kinaco-fr-step-fw-fraction", "塩分から淡水率を求める"],
  "マスク": ["fundamentals-indexing", "配列から条件に合う値を選ぶ"],
  "勾配": ["kinaco-gradient", "塩分の差を位置の差で割る"],
  "台形": ["kinaco-fr-step-fw-cumulative", "時刻間の流量を台形で近似して足す"],
  "RUNINFO": ["kinaco-grid", "格子数とデータの形を確かめる"],
  "型ヒント": ["fundamentals-type-hints", "引数と戻り値の型を読む"],
  "メモリマップ": ["kinaco-fr-step-region-inventory", "バイナリの数値配列を読む"]
};

function plumeSourceLink(name) {
  const item = plumeCatalog[name];
  const anchor = dictionaryElement("a", name.split(".").at(-1) + (item.internal ? "（内部用）" : ""));
  anchor.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: name, kind: item.kind});
  return anchor;
}

function loadPlumeSource(shard) {
  if (!plumeSourceRequests.has(shard)) {
    plumeSourceRequests.set(shard, loadDictionaryJson("plume-source/" + shard + ".json?v=" + plumeSourceVersion).catch(error => {
      plumeSourceRequests.delete(shard);
      throw error;
    }));
  }
  return plumeSourceRequests.get(shard);
}

async function loadPlumeEntry(name) {
  const {entries} = await loadPlumeSource(plumeCatalog[name].shard);
  const entry = entries[name];
  if (typeof entry?.code !== "string") throw new Error("Research source is unavailable");
  return entry;
}

function plumeSourceCode(source, start) {
  const pre = dictionaryElement("pre", undefined, "plume-source-code");
  pre.tabIndex = 0;
  pre.setAttribute("aria-label", "研究コード。長い行はこの枠の中で横にスクロールできます。");
  const code = dictionaryElement("code");
  const ranges = pythonEditorHighlights(source, pythonGrammar.parser.parse(source));
  const lines = source.split("\n");
  if (lines.length > 1 && lines.at(-1) === "") lines.pop();
  const numbers = dictionaryElement("span", lines.map((_, index) => String(index + start)).join("\n"), "plume-line-numbers");
  numbers.setAttribute("aria-hidden", "true");
  let last = 0;
  for (const {from, to, kind} of ranges) {
    if (last < from) code.append(source.slice(last, from));
    code.append(dictionaryElement("span", source.slice(from, to), "py-" + kind));
    last = to;
  }
  code.append(source.slice(last));
  pre.append(numbers, code);
  return pre;
}

function appendPlumeLinks(container, title, links) {
  if (!links.length) return;
  const list = dictionaryElement("ul", undefined, "dictionary-list");
  for (const link of links) {
    const row = dictionaryElement("li");
    row.append(link);
    list.append(row);
  }
  container.append(dictionaryElement("h5", title), list);
}

function renderPlumeSource(body, entry) {
  const {kind, name, signature, returns, docstring, notes, members = [], url, start, end} = entry;
  const origin = dictionaryElement("a", "研究リポジトリの " + start + "〜" + end + " 行を開く");
  origin.href = url;
  body.append(origin);
  if (entry.internal) body.append(dictionaryElement("p", "内部用の名前です。先頭の _ は、このパッケージ内で使うための目印です。"));
  for (const paragraph of notes.summary ?? []) body.append(dictionaryElement("p", paragraph));
  if (signature) {
    body.append(dictionaryTable(["項目", "研究コードの宣言"], [
      ["受け取る値", name.split(".").at(-1) + signature],
      ["戻り値の型ヒント", returns ?? "記載なし"]
    ]));
  }
  const metadata = [
    ["デコレーター", entry.decorators?.map(value => "@" + value)],
    ["親クラス", entry.bases], ["フィールド", entry.fields],
    ["読み込むモジュール", entry.imports?.map(([line, value]) => line + "行  " + value)],
    ["モジュール内の定数", entry.constants?.map(([line, value]) => line + "行  " + value)]
  ];
  for (const [title, values] of metadata) {
    if (values?.length) body.append(dictionaryElement("h5", title), dictionaryCode(values.join("\n")));
  }
  if (docstring) {
    const explanation = dictionaryDetails("定義に添えられた説明（docstring）");
    if (notes.translation) explanation.append(dictionaryElement("h5", "日本語訳"),
      dictionaryElement("p", notes.translation, "plume-docstring"));
    explanation.append(dictionaryElement("h5", "原文"), dictionaryCode(docstring));
    body.append(explanation);
  }
  if (members.length) {
    const rows = members.map(member => {
      const item = plumeCatalog[member];
      return [plumeSourceLink(member), item.start + "–" + item.end, item.purpose || "コードを読む"];
    });
    body.append(dictionaryTable(["名前", "行", "役割"], rows, "plume-source-members"));
  }
  const sections = notes.sections ?? [];
  if (sections.length) body.append(dictionaryElement("h5", "処理を順に読む"),
    dictionaryTable(["研究コードの行", "この範囲で起きること"], sections.map(([first, last, description]) =>
      [first === last ? String(first) : first + "–" + last, description]), "plume-source-sections"));
  const termsInText = [...(notes.summary ?? []), ...(notes.sections ?? []).map(section => section[2])].join(" ");
  appendPlumeLinks(body, "用語を復習する", Object.entries(plumeTermLinks).filter(([term]) => termsInText.includes(term))
    .map(([, [id, label]]) => {
      const anchor = dictionaryElement("a", label);
      anchor.href = "index.html?lesson=" + id;
      return anchor;
    }));
  appendPlumeLinks(body, "ここから呼ぶ", (entry.calls ?? []).map(plumeSourceLink));
  appendPlumeLinks(body, "ここを呼ぶ研究コード", (entry.calledBy ?? []).map(plumeSourceLink));
  appendPlumeLinks(body, "この定義を使う研究Notebook", (entry.notebooks ?? []).map(({file, cell, url}) => {
    const link = dictionaryElement("a", file.split("/").at(-1) + " · セル " + cell);
    link.href = url;
    return link;
  }));
  const code = dictionaryDetails(kind === "module" ? "ファイル全体を読む" : "元のコードを表示する");
  code.addEventListener("toggle", () => {
    if (code.open && code.children.length === 1) code.append(plumeSourceCode(entry.code, start));
  });
  body.append(code);
}

function appendPlumeSource(panel, name, openEditor) {
  const item = plumeCatalog[name];
  if (!item?.shard) return;
  if (openEditor) {
    const actions = dictionaryElement("div", undefined, "plume-source-actions");
    const button = dictionaryElement("button", "研究コードをコード欄に移す", "secondary");
    button.type = "button";
    const status = dictionaryElement("p");
    status.setAttribute("role", "status");
    button.onclick = async () => {
      button.disabled = true;
      status.textContent = "研究コードを読み込み中です。";
      try {
        await openEditor();
        status.textContent = "";
      } catch {
        status.textContent = "研究コードを読み込めませんでした。もう一度押すと再試行できます。";
      } finally {
        button.disabled = false;
      }
    };
    actions.append(button, status);
    panel.append(actions);
  }
  const section = dictionaryDetails("コードを読む");
  section.className = "dictionary-fold plume-source-reader";
  const body = dictionaryElement("div");
  section.append(body);
  panel.append(section);
  let fetching = false;
  let loaded = false;
  section.addEventListener("toggle", async () => {
    if (!section.open || fetching || loaded) return;
    fetching = true;
    body.textContent = "研究コードを読み込み中です。";
    try {
      const entry = await loadPlumeEntry(name);
      body.replaceChildren();
      renderPlumeSource(body, entry);
      loaded = true;
    } catch {
      body.textContent = "研究コードを読み込めませんでした。閉じてから開くと再試行できます。";
    } finally {
      fetching = false;
    }
  });
}
