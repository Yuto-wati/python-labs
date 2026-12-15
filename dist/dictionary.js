const dictionaryDocCache = new Map();
const walkthroughCache = new Map();
const lessonValueCache = new Map();

function codeKey(source) {
  let value = 0;
  for (let index = 0; index < source.length; index++) {
    value = (Math.imul(value, 31) + source.charCodeAt(index)) >>> 0;
  }
  return String(value);
}

function dictionaryElement(tag, content, className) {
  const element = document.createElement(tag);
  if (content !== undefined) element.textContent = content;
  if (className) element.className = className;
  return element;
}

function dictionaryDetails(title) {
  const details = dictionaryElement("details", undefined, "dictionary-fold");
  details.append(dictionaryElement("summary", title));
  return details;
}

function dictionaryCode(source, language) {
  const pre = dictionaryElement("pre", undefined, "dictionary-code");
  if (language) pre.lang = language;
  pre.append(dictionaryElement("code", source));
  return pre;
}

function dictionaryList(values) {
  const list = dictionaryElement("ul", undefined, "dictionary-list");
  list.append(...values.map(value => dictionaryElement("li", value)));
  return list;
}

function dictionaryTable(headings, rows, className = "") {
  const table = dictionaryElement("table", undefined, `dictionary-table ${className}`.trim());
  const header = table.createTHead().insertRow();
  for (const label of headings) {
    const heading = dictionaryElement("th", label);
    heading.scope = "col";
    header.append(heading);
  }
  const body = table.createTBody();
  for (const [label, value] of rows) {
    const row = body.insertRow();
    const heading = dictionaryElement("th");
    heading.scope = "row";
    const cell = row.insertCell();
    heading.append(label);
    cell.append(value);
    row.prepend(heading);
  }
  return table;
}

function codeRows(entries) {
  return entries.map(([name, meaning]) => [dictionaryCode(name), meaning]);
}

function dictionaryTerms(entries, headings = ["指定・記号", "意味・動き"]) {
  return dictionaryTable(headings, codeRows(entries));
}

function loadDictionaryJson(path) {
  return fetch(path).then(response => {
    if (!response.ok) throw new Error("辞書データを読み込めませんでした。");
    return response.json();
  });
}

function lookupDictionaryDoc(name) {
  let shard = 0;
  for (const char of name) shard = (shard * 31 + char.codePointAt(0)) % 24;
  if (!dictionaryDocCache.has(shard)) {
    dictionaryDocCache.set(shard, loadDictionaryJson(`dictionary-docs/${shard}.json?v=6`).catch(error => {
      dictionaryDocCache.delete(shard);
      throw error;
    }));
  }
  return dictionaryDocCache.get(shard).then(entries => entries[name]);
}

function lookupLessonShard(cache, directory, key) {
  const shard = Number(key) % 32;
  if (!cache.has(shard)) {
    cache.set(shard, loadDictionaryJson(`${directory}/${shard}.json?v=39`).catch(error => {
      cache.delete(shard);
      throw error;
    }));
  }
  return cache.get(shard).then(entries => entries[key]);
}

async function lookupLessonWalkthrough(source, fixture, checks) {
  const sourceKey = codeKey(source);
  const valueKey = fixture || checks ? codeKey([fixture, source, checks].join("\0")) : sourceKey;
  const [rows = [], values] = await Promise.all([
    lookupLessonShard(walkthroughCache, "lesson-walkthroughs", sourceKey),
    lookupLessonShard(lessonValueCache, "lesson-values", valueKey)
  ]);
  return {rows, values};
}

function traceValueDescription(action, value, types) {
  if (action === "出力欄に表示される文字") return value;
  // Quoted Python strings are data, even if they happen to contain a type label.
  return value.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|([A-Za-z_]\w*) 型の値|型 ([A-Za-z_]\w*)/g,
    (match, instance, type) => {
      const key = instance ?? type;
      if (!key) return match;
      const guide = traceTypeGuides.get(key);
      if (guide || instance) types.set(key, {guide, action});
      return instance && guide ? guide[0] + "（" + key + "）" : match;
    });
}

function dictionaryValueFlow(events, source, seen = new Set()) {
  const section = dictionaryElement("div", undefined, "dictionary-value-trace");
  const flow = dictionaryElement("ol", undefined, "dictionary-value-flow");
  const types = new Map();
  for (const [action, value] of events) {
    const step = dictionaryElement("li");
    step.append(dictionaryElement("span", action), dictionaryCode(traceValueDescription(action, value, types)));
    flow.append(step);
  }
  section.append(flow);
  for (const [type, {guide, action}] of types) {
    const title = guide ? guide[0] + "（" + type + "）の具体例" : type + " が得られるコード";
    const details = dictionaryDetails(title);
    details.className += " dictionary-value-type";
    function appendExample() {
      if (guide) {
        const [, meaning, code, result] = guide;
        details.append(dictionaryElement("p", meaning));
        appendTypeExampleInventory(details, type);
        details.append(dictionaryCode(code), dictionaryElement("p", result));
      } else {
        if (source) details.append(dictionaryCode(source));
        details.append(dictionaryElement("p", "この例の「" + action + "」で得られた値の種類は " + type + " です。"));
      }
    }
    details.open = !seen.has(type);
    if (details.open) {
      appendExample();
    } else {
      function reveal() {
        if (!details.open) return;
        appendExample();
        details.removeEventListener("toggle", reveal);
      }
      details.addEventListener("toggle", reveal);
    }
    seen.add(type);
    section.append(details);
  }
  return section;
}

const fileOpeningModes = {
  r: "読み取り用で開きます。ファイルが存在しなければ FileNotFoundError が起きます。",
  w: "書き込み用で開きます。ファイルがなければ作り、すでにあれば開いた時点で中身を空にします。",
  x: "新しいファイルを作って書き込み用で開きます。同じ場所にファイルがあれば FileExistsError が起きます。",
  a: "今ある中身を残して、末尾に追記するために開きます。ファイルがなければ作ります。"
};

function fileOpeningLine(code) {
  const parts = code.trim().match(/^(?:(with)\s+|(\w+)\s*=\s*)?((?:\w+\.)?open)\s*\((?:[^()'"#]|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")*\)(?:\s+as\s+(\w+))?\s*(:)?\s*(?:#[^\n]*)?$/);
  if (parts && Boolean(parts[1]) === Boolean(parts[5]) && (!parts[4] || parts[1])) return parts;
}

function fileOpeningSteps(code, events) {
  const expression = fileOpeningLine(code);
  if (!expression) return;
  const [, withBlock, target, callable, alias] = expression;
  const call = callable + "()";
  const resultLabel = call + " が呼び出した場所に返す値";
  const results = events.filter(([label]) => label === resultLabel);
  if (results.length !== 1) return;
  const textFile = results[0][1] === "TextIOWrapper 型の値";
  if (!textFile && !/^(?:BufferedReader|BufferedWriter|BufferedRandom|FileIO) 型の値$/.test(results[0][1])) return;
  const actual = new Map(events);
  const receiver = actual.get(call + " を使う相手（ドットの左）");
  const builtIn = callable === "open";
  const position = n => actual.get(call + " に左から" + n + "番目に渡す値");
  const keyword = name => actual.get(call + " の " + name + " に渡す値");
  if (!builtIn && !receiver?.startsWith("ファイルの場所 ")) return;
  const path = builtIn ? keyword("file") ?? position(1) : receiver.slice("ファイルの場所 ".length);
  const specifiedMode = keyword("mode") ?? position(builtIn ? 2 : 1);
  const mode = (specifiedMode ?? "'r'").match(/^(['"])([rwaxbt+]+)\1$/)?.[2];
  const base = mode && Array.from(mode).find(letter => Object.hasOwn(fileOpeningModes, letter));
  if (!path || !base || (builtIn && !/^(?:['"]|ファイルの場所 )/.test(path))) return;
  const otherArguments = ["buffering", "errors", "newline", "closefd", "opener"];
  if (position(builtIn ? 3 : 2) || position(builtIn ? 5 : 4) || otherArguments.some(name => keyword(name) !== undefined)) return;
  const encoding = keyword("encoding") ?? position(builtIn ? 4 : 3);
  const modeLabel = specifiedMode === undefined ? "mode を省略 → 'r'" : "mode に渡す値 → " + specifiedMode;
  let modeMeaning = "mode は「何をするために開くか」の指定です。" + fileOpeningModes[base];
  if (mode.includes("+")) modeMeaning += "この指定では、開いた後に読み書きの両方ができます。";
  if (mode.includes("b")) modeMeaning += "b は、文字に変換せず、ファイル内の数字の並び（バイト列）を扱う指定です。";
  const steps = [
    ["開く場所", builtIn ? "open に渡した " + path.replace(/^ファイルの場所 /, "") + " のファイルを開きます。" :
      callable.split(".")[0] + " が指す " + path + " のファイルを開きます。"],
    [modeLabel, modeMeaning]
  ];
  if (textFile) steps.push(encoding && encoding !== "None" ?
    ["encoding に渡す値 → " + encoding, "encoding は、文字とファイル内の数字の並び（バイト列）を変換するときの約束です。ここでは " + encoding + " の約束で変換します。" +
      (encoding === "'utf-8'" || encoding === '"utf-8"' ? "UTF-8 は日本語を含む文字を扱えます。" : "")] :
    ["encoding の既定値", "文字とバイト列の変換には、実行環境の既定の文字コードを使います。"]);
  const fileValue = textFile ?
    "開いたファイルを文字として操作するための値が返ります。この値の型（種類）の名前が TextIOWrapper です。" :
    "開いたファイルをバイト列として操作するための値が返ります。";
  steps.push(["開いた結果", fileValue +
    (target ? "この値を " + target + " に入れます。" : "")]);
  const binding = [];
  if (alias) binding.push(["as " + alias, "今開いたファイルを " + alias +
    " という名前で使えるようにします。コロンの次から、字下げされている行で使います。"]);
  if (withBlock) binding.push(["with の範囲を出ると", "字下げされた範囲を出ると、ファイルは自動で閉じます。" +
    (base !== "r" || mode.includes("+") ? "閉じるとき、残っている書き込みもファイルに反映されます。" : "")]);
  return {steps, binding};
}

function dictionaryFileSteps(steps) {
  const list = dictionaryElement("dl", undefined, "dictionary-file-steps");
  for (const [label, meaning] of steps) {
    list.append(dictionaryElement("dt", label), dictionaryElement("dd", meaning));
  }
  return list;
}

const codeGlossary = [
  [/\byield(?:\s+from)?\b/, "ジェネレーターと yield", "yield がある関数を呼ぶと、次にどこから処理を再開するかを覚える値が作られます。例えば yield 10、yield 20 が順にあるなら、next() を1回呼ぶと10を渡して一時停止し、2回目はその続きから進んで20を渡します。return まで進むと処理が終わります。"],
  [/\bimport\b/, "import / as", "モジュールはまとめて配布されたコードです。import で読み込みます。as は短い別名を付ける指定で、たとえば import numpy as np の np と numpy は同じモジュールを指します。"],
  [/\b(?:print|display)\(/, "print() と戻り値", "print() は値を出力欄に見せます。関数の戻り値は右辺で得られ、result = ... のように名前に付けられます。出力される文字と戻り値は別です。"],
  [/(?:^|\s)\w+\s*=\s*[^=]/m, "代入 =", "右辺を先に計算し、その値を左辺の名前で使えるようにします。== は2つの値が等しいかを調べる比較です。"],
  [/\bdef\s+/, "def / return / 字下げ", "def double(n): の括弧には入力を受け取る名前 n を書きます。double(3) の括弧は呼び出しで、整数3を n へ渡して字下げ部分を実行します。return n * 2 なら、その場所に整数6が返ります。"],
  [/\b(?:for|while)\s+/, "ループの範囲", "for は値を1件ずつ取り出し、while は条件が真の間続きます。コロンの次の字下げ部分が1回分です。字下げを戻すとループの外に出ます。"],
  [/\bif\s+/, "条件式と条件分岐", "if の式が True になる場合だけ、対応する字下げの行を実行します。elif は次の候補、else は残りの場合です。A if 条件 else B は選んだ値を式として返します。"],
  [/\bNone\b/, "None", "値が未指定・存在しないことを表す値です。0・空文字・NaN とは別です。None か確かめるには is None を使います。"],
  [/\b(?:axis|ndim|shape|reshape|keepdims)\b/, "shape・次元・axis", "shape は軸ごとの長さです。shape (2, 3) は2行×3列。axis=0 の平均では行方向の値を集約して3個、axis=1 では列方向の値を集約して2個が残ります。3次元データでは座標と軸の対応を確認します。"],
  [/\[[^\]\n]+:[^\]\n]*\]|\bslice\(/, "添字とスライス", "位置は0から数えます。a[1:4] は添字1・2・3を含み、4を含みません。a[-1] は末尾。a[::2] は1つおき。NumPyでは a[:, 1] のように各軸をカンマで区切れます。"],
  [/\b(?:nan|isfinite|masked|where|mask|valid)\b/i, "欠測とマスク", "NaN は欠測などを表せる浮動小数点数です。np.isfinite は NaN と正負の無限大を除く条件です。True/False を並べたマスクで、有効な要素だけを計算や集計に使えます。"],
  [/\b(?:with|open|Path)\b/, "ファイル・パス・with", "パスはファイルの場所を表します。相対パスの基準は作業フォルダです。with ... as f の字下げ内で開いた f を使い、範囲を出ると閉じます。"],
  [/\b(?:try|except|raise|assert)\b/, "例外と検算", "例外は処理を中断して原因を知らせます。try で試し、except で対象の例外を処理します。assert は条件が偽なら検算を失敗させます。エラーの最下部に種類と理由があります。"],
  [/\b(?:dtype|memmap|tofile|fromfile)\b/, "dtype・バイト順", "dtype は1つの要素の種類・容量・バイトの並びです。たとえば >f4 は上位バイトから並ぶ4バイトの浮動小数点数。生バイナリでは型に加えて軸の長さと順序を別途確認します。"],
  [/\b(?:fig|axes|ax|subplots|plt)\b/, "図と描画領域", "Figure は図全体で、Axes はデータを描く枠です。ax.plot() などはその枠に描きます。fig.savefig() は図全体を書き出します。軸ラベルには何を測るかと単位を書きます。"],
  [/\b(?:rows|fieldnames|csv|DictWriter)\b/, "CSV・列名・行", "CSVは表の値を区切り記号で並べたテキストです。行が1件の記録、列が項目です。辞書で書くならキーを列名に合わせ、書き込む順序は fieldnames で決めます。"]
];

function walkthroughCodeCell(first, last, source) {
  const cell = dictionaryElement("div");
  cell.append(dictionaryElement("span", first === last ? `${first}行目` : `${first}〜${last}行目`, "dictionary-line"),
    dictionaryCode(source));
  return cell;
}

function appendContextWalkthrough(panel, source, guide) {
  const lines = source.split("\n");
  panel.append(dictionaryElement("p", guide.summary));
  if (guide.output !== undefined) {
    panel.append(dictionaryElement("p", "このコードで出力欄に出る文字"), dictionaryCode(guide.output));
  }
  panel.append(dictionaryTable(["書くコード", "この行の値・実行結果"],
    Object.entries(guide.lines).map(([line, note]) =>
      [walkthroughCodeCell(Number(line), Number(line), lines[Number(line) - 1]), note]),
    "dictionary-walk dictionary-values"));
  if (guide.observations) {
    const extra = dictionaryDetails("途中の値を print で確かめる");
    extra.append(dictionaryTable(["加える位置とコード", "その print の出力"], guide.observations.map(([place, code, output]) => {
      const label = dictionaryElement("div");
      label.append(dictionaryElement("p", place), dictionaryCode(code));
      return [label, dictionaryCode(output)];
    }), "dictionary-walk"));
    panel.append(extra);
  }
  if (guide.alternative) {
    const {change, rows, output} = guide.alternative;
    const other = dictionaryDetails("write を True に変えた場合の値と出力");
    other.append(dictionaryElement("p", change), dictionaryTable(["変更後のコード", "その行で実際に起きること"],
      codeRows(rows), "dictionary-walk dictionary-values"), dictionaryElement("p", "この場合の出力欄"), dictionaryCode(output));
    panel.append(other);
  }
}

function walkthroughBranchNotes(source, values) {
  const notes = new Map();
  if (!values) return notes;
  const lines = beginnerPythonRows(source);
  for (const [index, row] of lines.entries()) {
    const header = row.clean.match(/^\s*(if|elif)\s+.+:\s*$/);
    if (!header) continue;
    const events = values[row.line] ?? [];
    if (events.some(([label]) => label === "この行はさらに処理を繰り返します")) continue;
    const tested = events.filter(([label]) => label === "if に渡る判定結果");
    if (tested.length !== 1 || !["True", "False"].includes(tested[0][1])) continue;
    const truth = tested[0][1] === "True";
    const body = [];
    for (let position = index + 1; position < lines.length; position++) {
      const next = lines[position];
      if (!next.clean.trim()) continue;
      if (next.indent <= row.indent) break;
      body.push(next.line);
    }
    if (!body.length) continue;
    notes.set(row.line, "この見本で条件を調べた結果は " + tested[0][1] + " です。" +
      (truth ? body[0] + "行目から、ひと段深い本体に入ります。" :
        body[0] + "行目からの、ひと段深い本体を飛ばします。"));
    if (!truth) {
      for (const line of body) {
        if (!values[line]?.length) notes.set(line,
          row.line + "行目の条件が False なので、この行はこの見本の実行で飛ばされます。");
      }
    }
  }
  return notes;
}

function appendWalkthrough(panel, title, source, {hint, fixture, checks, notes, open = false, preview, authored} = {}) {
  if (!source) return;
  const details = dictionaryDetails(title);
  if (hint) details.append(dictionaryElement("p", hint));
  if (preview?.setup) details.append(dictionaryElement("p", preview.setup));
  if (preview?.effect) details.append(dictionaryElement("p", preview.effect));
  const body = dictionaryElement("div");
  details.append(body);
  panel.append(details);
  async function fill() {
    if (!details.open || body.dataset.ready) return;
    body.dataset.ready = "true";
    body.textContent = "行の解説を読み込み中…";
    try {
      if (authored) {
        body.replaceChildren();
        appendContextWalkthrough(body, source, authored);
        return;
      }
      const {rows, values} = await lookupLessonWalkthrough(source, fixture, checks);
      body.replaceChildren();
      if (!rows.length && !values && !preview?.trace?.length) {
        body.append(dictionaryElement("p", "このコードの実行時の値は収録されていません。"));
        body.append(dictionaryCode(source));
        return;
      }
      if (values && !notes) body.append(dictionaryElement("p", "このコードを実行したときに渡った値と、そこから得られた値です。画面に表示された文字は、その行の「出力欄」に示します。"));
      if (values && checks) body.append(dictionaryElement("p", "解答が関数を用意する場合は、後からアプリの判定コードが関数を呼びます。そのとき実際に渡す値も、関数の定義と中の行に載せています。"));
      if (!values && !notes && !preview?.trace?.length) {
        body.append(dictionaryElement("p", "この例は書き方の説明を表示しています。実行時の具体的な値は収録されていません。"));
      }
      const lines = source.split("\n");
      const branchNotes = walkthroughBranchNotes(source, values);
      const curated = new Map(preview?.trace?.map(([code, explanation]) => [code.trim(), explanation]));
      const walkthrough = new Map(rows.map(row => [row[0], row]));
      // Supplement the syntax index with lines that actually produced values, including API examples.
      for (const first of Object.keys(values ?? {}).map(Number)) {
        if (!walkthrough.has(first) && !rows.some(([start, end]) => start < first && first <= end)) {
          walkthrough.set(first, [first, first, ""]);
        }
      }
      if (!walkthrough.size) {
        body.append(dictionaryTable(["この行を書く", "その行を実行すると"], codeRows(preview.trace), "dictionary-walk"));
        return;
      }
      const seenTypes = new Set();
      const explanation = [...walkthrough.values()].sort(([a], [b]) => a - b).map(([first, last, description]) => {
        const code = lines.slice(first - 1, last).join("\n");
        const codeLine = walkthroughCodeCell(first, last, code);
        const explanationCell = dictionaryElement("div");
        const events = [];
        for (let line = first; line <= last; line++) events.push(...(values?.[line] ?? []));
        const file = notes?.[first] ? undefined : fileOpeningSteps(code, events);
        const annotation = notes?.[first] ?? (!file && (curated.get(code.trim()) ?? branchNotes.get(first)));
        if (annotation) explanationCell.append(...[annotation].flat().map(line => dictionaryElement("p", line)));
        if (file) {
          explanationCell.append(dictionaryFileSteps([...file.steps, ...file.binding]));
        } else if (!notes?.[first] && events.length) {
          if (!annotation && /^\s*(?:(?:async\s+)?(?:def|for)|if|while|assert)\b/.test(code) && description) {
            explanationCell.append(dictionaryElement("p", description + "。"));
          }
          explanationCell.append(dictionaryValueFlow(events, code, seenTypes));
        } else if (!annotation) {
          if (description) explanationCell.append(dictionaryElement("p", "この行まで進んだ場合は、" + description + "。"));
          explanationCell.append(dictionaryElement("p", "この行の実行時の値は記録されていません。"));
        }
        return [codeLine, explanationCell];
      });
      body.append(dictionaryTable(["書くコード", "実際に入る値と、その次に起きること"], explanation, "dictionary-walk dictionary-values"));
    } catch {
      body.replaceChildren(dictionaryElement("p", "解説を読み込めませんでした。閉じてからもう一度開くと再試行できます。"), dictionaryCode(source));
      delete body.dataset.ready;
    }
  }
  details.addEventListener("toggle", fill);
  if (open) details.open = true;
}

const sortingSolutionNotes = {
  1: "'S.10'、'S.2'、'S.1' は3つのファイル名です。引用符で囲まれたものは文字として扱います。[ ] で3つを順番のあるひとまとまり（リスト）にし、= の左側の名前 names で使えるようにします。",
  2: "def は、あとで何度でも使える手順（関数）を用意する書き方です。ここでは step という名前で用意します。括弧内の name は、step を呼ぶたびに1つのファイル名を受け取る場所です。ここではまだ name に何も入りません。次の字下げされた行も、step が実際に呼ばれたときに動きます。",
  3: [
    "5行目から step('S.10') と呼ばれた1回目を追ってみます。name に文字列 'S.10' が入ります。",
    "① name.split('.') は、'S.10' に対して split を使い、丸括弧の中の '.' を区切りにします。点の手前が 'S'、後ろが '10' なので、結果は ['S', '10'] です。",
    "② 直後の [-1] は、今できたリスト ['S', '10'] の最後の1個を取り出します。ここでの結果は文字列の '10' です。",
    "③ int( ) の中には②の結果が入ります。実際に行うのは int('10') です。文字として書かれた '10' が、数の大小を比べられる整数 10 に変わります。",
    "④ return で整数 10 を、step を呼んだ5行目の sorted に渡します。sorted はこれを 'S.10' の並び順を決める数に使います。画面に表示するのは6行目です。",
    "2回目は name = 'S.2' です。['S', '2'] ができ、[-1] で '2' を取り出し、int('2') で整数 2 を返します。",
    "3回目は name = 'S.1' です。['S', '1'] ができ、[-1] で '1' を取り出し、int('1') で整数 1 を返します。"
  ],
  5: [
    "sorted の1つ目の引数は names に入っている ['S.10', 'S.2', 'S.1'] です。key=step は、各ファイル名の並び順を決めるときに step を使ってほしい、という指定です。step の後ろに ( ) を付けず、手順そのものを渡します。",
    "sorted はリストの各要素につき1回、step('S.10')、step('S.2')、step('S.1') と呼びます。3行目を実行して順に 10、2、1 を受け取ります。この数を小さい順にすると 1、2、10 です。",
    "その順に対応するファイル名を並べた新しいリスト ['S.1', 'S.2', 'S.10'] ができます。= で ordered に入れます。names には引き続き元のリスト ['S.10', 'S.2', 'S.1'] が入っています。"
  ],
  6: "print の丸括弧にある ordered を読むと、['S.1', 'S.2', 'S.10'] が取り出されます。print はこのリストを受け取り、出力欄に ['S.1', 'S.2', 'S.10'] と表示します。",
  7: "== の左側にある ordered は ['S.1', 'S.2', 'S.10'] です。右側も ['S.1', 'S.2', 'S.10'] なので、3つの中身も順番も一致して、比較結果は True になります。assert はこの True を確認して先に進みます。成功時に表示はありません。もし違って False なら、AssertionError を表示してここで止まります。"
};

function splitParameterList(signature) {
  const start = signature.indexOf("(");
  if (start < 0) return [];
  const values = [];
  let depth = 0;
  let quote = "";
  let field = "";
  for (let index = start + 1; index < signature.length; index++) {
    const char = signature[index];
    if (quote) {
      field += char;
      if (char === "\\" && index + 1 < signature.length) field += signature[++index];
      else if (char === quote) quote = "";
      continue;
    }
    if (char === "'" || char === '"') quote = char;
    if (char === ")" && depth === 0) {
      if (field.trim()) values.push(field.trim());
      return values;
    }
    if (char === "," && depth === 0) {
      if (field.trim()) values.push(field.trim());
      field = "";
      continue;
    }
    if ("([{".includes(char)) depth++;
    if (")]}".includes(char)) depth--;
    field += char;
  }
  return [];
}

const commonParameterMeanings = {
  self: "このメソッドを呼ぶ対象。object.method(...) と書くと object が自動で渡されます。",
  cls: "対象のクラス。クラスメソッドを呼ぶと通常は自動で渡されます。",
  axis: "対象の軸の番号。番号は0から数えます。既定値と None の意味は項目ごとの説明で確認できます。",
  dtype: "数値や配列の要素の型。整数・浮動小数点・バイト順などを指定できます。",
  out: "結果を書き込むために用意した配列。指定できる形と型はこの操作の結果に合わせます。",
  where: "処理する位置を選ぶ条件。配列なら対応する位置の True/False を指定します。",
  keepdims: "True にすると操作した軸を長さ1のまま残し、False なら通常はその軸を消します。",
  encoding: "バイト列を文字列に変換する文字コード。日本語テキストの例は UTF-8 です。",
  filename: "操作するファイルの名前またはパスです。",
  filepath: "操作するファイルのパスです。",
  path: "ファイルやフォルダの場所を指定します。",
  mode: "操作のモードを選ぶ値。利用できる文字や指定値は、そのAPIの詳細にあります。",
  default: "通常の値を得られないときなどに使う代替値です。発動する条件はAPIごとに異なります。"
};

function explainParameter(token) {
  if (token === "/") return [token, "この記号より左の引数は順番で渡します。呼ぶときに / 自体は書きません。"];
  if (token === "*") return [token, "この記号より右の引数は名前=値で渡します。呼ぶときに * 自体は書きません。"];
  const match = /^(\*{0,2})([$\w]+)([\s\S]*)$/.exec(token);
  if (!match) return [token, "省略できる部分や、利用できる書き方の違いを示す場合があります。"];
  const [, stars, name, suffix] = match;
  const defaultValue = suffix.match(/=\s*(.+)$/)?.[1];
  const optional = defaultValue ? "省略時は " + defaultValue + " が使われます。" : "";
  const meaning = stars === "**" ? "名前=値の形で追加設定を渡します。" : stars === "*" ? "位置で渡す値を0個以上並べられます。" : commonParameterMeanings[name] ?? "";
  return [token, [meaning, optional].filter(Boolean).join(" ") || name + " の場所に値や変数を書きます。名前の後ろに : がある場合、その後ろは受け取る値の型の目安です。"];
}

const dictionaryForms = {
  "builtins.sorted": [
    ["sorted(data)", "data から取り出した値をそのまま比べ、小さい順の新しいリストを返します。"],
    ["sorted(data, key=int)", "各要素を int に渡して比べる数を作ります。返るリストには元の要素が入ります。"],
    ["sorted(data, reverse=True)", "値を大きい順に並べます。同じ順位の値どうしは元の順を保ちます。"],
    ["sorted(data, key=int, reverse=True)", "比べる数を int で作り、その数が大きい順に元の要素を並べます。"]
  ],
  "builtins.list.sort": [["data.sort(*, key=None, reverse=False)", "data はリストです。* は書式上の区切りです。実際に書くときは data.sort() や data.sort(key=int, reverse=True) のように書きます。置き場所を変更するのは data の中身です。"]],
  "builtins.list.append": [["data.append(value)", "data はリストです。value の場所に追加する値を1個書きます。data.append(30) なら 30 が末尾に加わります。"]],
  "builtins.str.split": [["text.split(sep=None, maxsplit=-1)", "text は文字列です。sep には区切り、maxsplit には切る回数の上限を書きます。text.split()、text.split('.')、text.split('.', 1) のように省略できます。"]],
  "builtins.getattr": [
    ["getattr(object, name)", "属性の値を返します。属性が見つからないと AttributeError です。"],
    ["getattr(object, name, default)", "属性が見つかればその値が返ります。見つからなければ指定した default が返ります。"]
  ],
  "builtins.range": ["range(stop)", "range(start, stop)", "range(start, stop, step)"],
  "builtins.slice": ["slice(stop)", "slice(start, stop)", "slice(start, stop, step)"],
  "builtins.int": ["int()", "int(number)", "int(string)", "int(string, base)"],
  "builtins.list": ["list()", "list(iterable)"],
  "builtins.tuple": ["tuple()", "tuple(iterable)"],
  "builtins.set": ["set()", "set(iterable)"],
  "builtins.dict": ["dict()", "dict(mapping)", "dict(iterable_of_pairs)", "dict(key=value, ...)"],
  "builtins.min": ["min(iterable, *, key=None, default=...)", "min(a, b, *more, key=None)"],
  "builtins.max": ["max(iterable, *, key=None, default=...)", "max(a, b, *more, key=None)"]
};

function appendApiExampleWalkthrough(panel, guide, preview, fixture) {
  if (!guide?.example) return;
  appendWalkthrough(panel, "見本を1行ずつ読む（実際の入力と結果）", guide.example, {preview, fixture, open: true});
  if (preview?.cases?.length) {
    panel.append(dictionaryElement("h4", "引数を変えたらどうなるか"),
      dictionaryTable(["書くコード", "結果と理由"], codeRows(preview.cases), "dictionary-cases"));
  }
}

function hasJapanese(text) {
  return typeof text === "string" && /[ぁ-んァ-ヶ一-龠]/.test(text);
}

function localizedRows(entries, apiName) {
  return entries.map(([label, type, meaning]) => [label || "値", [
    type ? "値の種類　" + beginnerType(hasJapanese(type) ? beginnerJapanese(type, apiName) : type) : "",
    beginnerJapanese(meaning, apiName)
  ].filter(Boolean).join("\n")]).filter(([, value]) => value);
}

function appendDictionaryVocabulary(panel, text) {
  const terms = dictionaryWords.filter(([pattern]) => pattern.test(text)).map(([, title, meaning]) => [title, meaning]);
  if (!terms.length) return;
  const fold = dictionaryDetails("このページに出る用語を身近な例で読む");
  fold.open = true;
  fold.append(dictionaryTable(["出てくる用語", "具体例と考え方"], terms));
  panel.append(fold);
}

function appendBehaviorGuide(panel, guide) {
  panel.append(dictionaryElement("h4", "この説明で使う言葉"),
    dictionaryTable(["用語", "このページでの意味"], guide.terms));
  panel.append(dictionaryElement("h4", "どのルールで動くか"),
    dictionaryTable(["入力・指定・条件", "Pythonが行う処理"], guide.rules, "dictionary-rules"));
  const examples = dictionaryDetails("具体的な入力ごとに結果と理由を読む");
  examples.open = true;
  const rows = guide.cases.map(([code, value, reason]) => {
    const explanation = dictionaryElement("div");
    explanation.append(dictionaryCode(value), dictionaryElement("p", reason));
    return [dictionaryCode(code), explanation];
  });
  examples.append(dictionaryTable(["書くコード", "結果・理由"], rows, "dictionary-cases"));
  panel.append(examples);
}

function appendApiDocs(panel, note, guide, record) {
  const [runtimeSignature, , , , japanese] = record ?? [];
  const actual = runtimeSignature || note.runtime?.[2] || note.authored?.signature;
  const displayName = note.name.replace(/^builtins\./, "");
  const forms = dictionaryForms[note.name];
  panel.replaceChildren();
  const pattern = beginnerCallPattern(note.name, note.category, actual, note.notes);
  const syntaxHelp = note.category === "attribute"
    ? "ドットの後に属性名を書きます。" + (pattern.includes("value.") ? " value は、その属性を持つ値を代入しておく変数です。" : " 得られた値は変数へ代入できます。")
    : note.category === "module" ? "import の後に名前を書くと、モジュール内の関数や値を使えるようになります。"
      : "括弧の中に引数を入れます。… や _value で終わる名前は、下の引数の説明に従って実際の値へ置き換えます。";
  if (!guide?.example) panel.append(dictionaryElement("h4", "コードの組み立て方"), dictionaryCode(pattern), dictionaryElement("p", syntaxHelp));
  if (forms) {
    const rows = forms.map(form => Array.isArray(form) ? form : [form, "括弧内の名前を実際の値に置き換えます。"]);
    panel.append(dictionaryElement("h4", "使える呼び出し方"),
      dictionaryTerms(rows, ["コードの形", "この書き方で起きること"]));
  }
  if (actual) {
    if (!forms) panel.append(dictionaryElement("h4", "引数の順番と省略できる指定"));
    const actualForm = displayName + actual;
    const format = note.category === "method"
      ? "object.method(...) のように、ドットの左に実際の対象を書きます。self が書式にある場合、自分で括弧の中へ書く必要はありません。"
      : "書式中の名前は引数の役割を示します。実際に呼ぶときは、その場所に値や値を入れた変数を書きます。";
    panel.append(dictionaryTerms([[actualForm, format]], ["呼び出し書式", "実際に書くとき"]));
    const tokens = splitParameterList(actual);
    if (tokens.length) {
      const syntax = dictionaryDetails("書式に出てくる引数・記号");
      syntax.open = true;
      syntax.append(dictionaryElement("p", "名前=値 と書かれたところは省略でき、そのときは = の右の値が使われます。-> の後ろがある場合は、返る値の型の目安です。"),
        dictionaryTerms(tokens.map(explainParameter)));
      panel.append(syntax);
    }
  }
  if (guide?.inputs?.length) panel.append(dictionaryElement("h4", "各引数は何を指定するか"), dictionaryTerms(guide.inputs, ["引数", "何を入れるか・処理にどう関係するか"]));
  else if (note.authored?.arguments) panel.append(dictionaryElement("h4", "引数の意味"), dictionaryElement("p", note.authored.arguments));

  const [overview = [], inputs = [], outputs = [], errors = [], context = []] = japanese ?? [];
  const covered = new Set(guide?.inputs?.flatMap(([names]) => names.match(/[A-Za-z_]\w*/g) ?? []) ?? []);
  const uncoveredInputs = inputs.filter(([names]) => {
    const fields = names?.match(/[A-Za-z_]\w*/g) ?? [];
    return !fields.length || fields.some(name => !covered.has(name));
  });
  const argumentRows = localizedRows(uncoveredInputs, note.name);
  const resultRows = localizedRows(outputs, note.name);
  const firstOutput = resultRows.length ? "下の表で、返る値の種類と意味を確認できます。" : "";
  const annotation = actual?.match(/\)\s*->\s*(.+)$/)?.[1]?.replace(/^['"]|['"]$/g, "");
  const outcome = guide?.result || firstOutput || (annotation ? "書式が示す戻り値の型は " + beginnerType(annotation) + " です。" :
    note.category === "attribute" ? "ドットで読み取った値を result に代入し、print(result) で中身を確認できます。" :
      note.category === "module" ? "import すると、モジュールの名前で、その中の機能や値を取り出せるようになります。" :
        note.category === "class" ? "クラスを呼び出すと、通常はその型の新しい値が得られます。result に代入して再利用できます。" :
          "呼び出し結果は result = ... で受け取ります。結果を返さず、入力・図・ファイルを更新する操作では、操作前後の対象を比べます。");
  panel.append(dictionaryTable(["実行後の確認", "値・変化"], [["戻り値・読み取れる値", outcome]]));
  appendDictionaryVocabulary(panel, [note.name, guide?.purpose, guide?.result, actual, ...overview, ...context,
    ...(guide?.inputs?.flat() ?? []), ...(guide?.variants ?? []), ...argumentRows.flat(), ...resultRows.flat()].filter(Boolean).join(" "));
  if (!note.behavior) {
    const ruleRows = [
      ...(guide?.variants ?? []).map(value => ["入力・指定で変わる点", value]),
      ...(note.reviewed ? overview.slice(1) : overview).map(value => beginnerJapanese(value, note.name)).filter(value => value && value !== guide?.purpose)
        .map(value => ["処理の仕組み", value]),
      ...context.map(value => beginnerJapanese(value, note.name)).filter(Boolean)
        .map(value => ["実行条件・補足", value])
    ];
    const seen = new Set();
    const rules = ruleRows.filter(([, value]) => {
      if (seen.has(value)) return false;
      seen.add(value);
      return true;
    });
    if (rules.length) panel.append(dictionaryElement("h4", "どのルールで動くか"),
      dictionaryTable(["確認すること", "処理のルール"], rules, "dictionary-rules"));
  }
  const errorRows = localizedRows(errors, note.name);
  if (argumentRows.length) {
    const options = dictionaryDetails(guide ? "引数ごとの指定条件を詳しく読む" : "引数ごとに、渡せる値と指定の効果を読む");
    options.open = true;
    options.append(dictionaryTerms(argumentRows, ["引数", "どんな値を渡せるか"]));
    panel.append(options);
  }
  if (resultRows.length) {
    const fold = dictionaryDetails("何が返るか・取得できる値");
    fold.open = true;
    fold.append(dictionaryTerms(resultRows, ["返る値", "値の意味・使い方"]));
    panel.append(fold);
  }
  if (errorRows.length) {
    const fold = dictionaryDetails("どんなときにエラーや警告が出るか");
    fold.open = true;
    fold.append(dictionaryTerms(errorRows, ["エラー・警告", "出る条件"]));
    panel.append(fold);
  }
  if (!japanese && hasJapanese(dictionarySupplement[note.name]?.[1])) {
    const body = dictionarySupplement[note.name][1].split("\n\n").slice(1)
      .map(value => beginnerJapanese(value, note.name)).filter(Boolean);
    if (body.length) panel.append(dictionaryList(body));
  }
}

function apiPreparation(name, category, notes) {
  const root = name.split(".")[0];
  if (category === "parameter") return "使う関数の丸括弧の中に、引数名、=、渡す値の順に書きます。";
  if (category === "syntax") return "レッスンで、この書き方を置く行と使う環境を確認できます。";
  if (root === "kinaco") return "KINACOをインストールしたPythonで、項目を定義しているモジュールを読み込みます。";
  if (category === "method") {
    if (root === "builtins") return "import は不要です。先に対象の値を作り、その値や、値を入れた変数をドットの左に書きます。このページの見本で準備する値を確認できます。";
    return "メソッドを持つ値を先に用意します。呼び出すときは、その値を入れた変数をドットの左に書きます。クラスの名前から直接呼ぶメソッドもあります。";
  }
  if (root === "builtins") return "Pythonに組み込まれているので、名前の前に import を書く必要はありません。";
  const [importLine] = beginnerApiAccess(name, category, notes);
  if (!importLine && category === "attribute") return "その属性を持つ値を用意します。見本がある場合は、属性名の手前の変数を作る行から書きます。";
  return "最初に " + (importLine || "import " + root) + " を書きます。as の後ろに別名がある場合、以降はその別名で呼び出せます。";
}

function renderApiDictionary(panel, lesson, searchIndex, openResearchEditor) {
  const {name, type} = lesson.apiLesson;
  const runtime = searchIndex?.notes[name] ?? (plumeCatalog[name]
    ? [plumeCatalog[name].kind, plumeCatalog[name].purpose, plumeSignatures[name]] : supplementalLessonNotes[name]);
  const authored = japaneseLessonNotes[name];
  const reviewed = coverageApiExplanations[name];
  const authoredGuide = reviewed ? {...getBeginnerGuide(name), ...reviewed} : getBeginnerGuide(name);
  const behavior = dictionaryBehaviorGuides[name];
  const sample = lesson.apiPractice ?? lesson.apiExample;
  const guide = sample ? {
    ...authoredGuide,
    purpose: reviewed?.purpose || sample.purpose || authoredGuide?.purpose,
    inputs: reviewed?.inputs ?? sample.inputs ?? authoredGuide?.inputs,
    result: reviewed?.result || sample.result || authoredGuide?.result,
    example: sample.example
  } : authoredGuide && {...authoredGuide, example: undefined};
  const title = dictionaryElement("h3", "使い方");
  const category = type || runtime?.[0];
  const plumeItem = plumeCatalog[name] ?? researchSyntaxCatalog[name];
  const researchTool = researchToolApi[name];
  const authoredPurpose = researchTool?.purpose || (plumeItem?.shard && plumeItem.purpose) ||
    [plumeItem?.purpose, behavior?.summary, guide?.purpose, authored?.purpose, dictionarySupplement[name]?.[1]?.split("\n\n", 1)[0]]
    .map(value => beginnerJapanese(value, name)).find(Boolean);
  const runtimePurpose = beginnerJapanese(runtime?.[1], name) ?? "";
  const domain = beginnerDomain(name);
  const fallback = dictionaryElement("p", authoredPurpose ?? "日本語の説明を読み込み中です。");
  panel.append(title, dictionaryTable(["項目", "説明"], [
    ["何をするか", fallback], ["書く前の準備", reviewed?.setup || (sample?.checks && name.startsWith("kinaco.")
      ? "この教材が準備した模擬モジュール kinaco を使います。" : apiPreparation(name, category, searchIndex?.notes))]
  ]));
  const plumePracticeId = plumeItem?.id ?? researchSyntaxCatalog[name]?.id;
  if (plumePracticeId) {
    const practice = dictionaryElement("a", "関連する解析のレッスンを開く");
    practice.href = "index.html?lesson=" + plumePracticeId;
    panel.append(practice);
  }
  if (researchTool?.id) {
    const practice = dictionaryElement("a", "基礎編のレッスンで入力・結果・練習を見る");
    practice.href = "index.html?lesson=fundamentals-" + researchTool.id;
    panel.append(practice);
  }
  appendPlumeSource(panel, name, openResearchEditor);
  if (domain) {
    const background = dictionaryDetails("はじめて使うときに知っておくこと");
    background.append(dictionaryElement("p", domain));
    panel.append(background);
  }
  if (sample?.checks) panel.append(dictionaryElement("h4", "実行の決まり"),
    dictionaryTable(["確認すること", "この例でどう動くか"], [["処理の順番と結果", sample.intro]]));
  if (behavior) appendBehaviorGuide(panel, behavior);
  const details = dictionaryElement("div");
  panel.append(details);
  const note = {name, runtime, authored, category, behavior, reviewed, notes: searchIndex?.notes};
  appendApiDocs(details, note, guide, dictionarySupplement[name]);
  if (sample) {
    if (name === "contextlib.ExitStack" || name === "contextlib.ExitStack.callback") {
      const registration = dictionaryDetails("登録した2件が実行される順番を確認する");
      registration.open = true;
      const [, , source, result] = traceTypeGuides.get("ExitStack");
      appendTypeExampleInventory(registration, "ExitStack");
      registration.append(dictionaryCode(source), dictionaryElement("p", result));
      panel.append(registration);
    }
    appendApiExampleWalkthrough(panel, guide, guide.example === dictionaryGuides[name]?.example ? dictionaryExecution[name] : undefined, lesson.fixture);
    const solution = lesson.data[10];
    if (solution && solution !== guide.example) appendWalkthrough(panel, "練習の解答を1行ずつ読む（実際の入力と結果）", solution, {fixture: lesson.fixture, checks: lesson.training?.checks});
  }
  const noDescription = runtimePurpose || commonMemberNotes[name.split(".").at(-1)] ||
    "この項目の具体的な用途は確認できていません。利用できる呼び出し書式と、値を確かめる手順を下に示します。";
  if (name === "kinaco" || name.startsWith("kinaco.")) {
    if (!authoredPurpose) fallback.textContent = runtimePurpose || "登録したKINACOに含まれる項目です。使うファイルや配列を用意してから、下の書式で入力と結果を確かめます。";
  } else {
    lookupDictionaryDoc(name).then(record => {
      if (!authoredPurpose) fallback.textContent = record?.[4]?.[0]?.map(value => beginnerJapanese(value, name)).find(Boolean) || noDescription;
      if (record) appendApiDocs(details, note, guide, record);
    }).catch(() => {
      if (!authoredPurpose) fallback.textContent = runtimePurpose || "説明を取得できませんでした。ページを開き直すと再度読み込めます。";
    });
  }
}

function renderDictionary(panel, lesson, searchIndex, openResearchEditor) {
  panel.replaceChildren();
  if (lesson.apiLesson) {
    renderApiDictionary(panel, lesson, searchIndex, openResearchEditor);
    return;
  }
  const [, , , , , , , hint, example, , solution] = lesson.data;
  panel.append(dictionaryElement("h3", "コードと用語を確認する"));
  if (lesson.id === "fundamentals-execution") {
    renderBeginnerCode(panel, lesson);
    const later = dictionaryElement("p", "先へ進むと、");
    const returns = dictionaryElement("a", "画面の表示と戻り値の違い");
    returns.href = "index.html?lesson=fundamentals-return-value";
    const methods = dictionaryElement("a", "値に付いた処理の呼び出し方");
    methods.href = "index.html?lesson=fundamentals-methods";
    later.append(returns, "や、", methods, "を学びます。");
    panel.append(later);
    return;
  }
  const expressionRules = lesson.id === expressionRulesLesson;
  if (expressionRules) {
    panel.append(dictionaryElement("h4", "比較するコードの準備"), dictionaryCode(expressionRulesSetup));
    for (const {title, introduction, rows} of expressionRulesSections) {
      panel.append(dictionaryElement("h4", title), dictionaryElement("p", introduction),
        dictionaryTerms(rows, ["書き方", "Pythonが読む順番と結果"]));
    }
  }
  const sorting = lesson.id === "fundamentals-sorting";
  if (sorting) {
    const rules = dictionaryBehaviorGuides["builtins.sorted"].rules;
    const fold = dictionaryDetails("最初に読む｜並べ替えのルール");
    fold.open = true;
    fold.append(dictionaryTable(["入力・指定・条件", "Pythonが行う処理"], rules.slice(2, 8), "dictionary-rules"));
    panel.append(fold);
  }
  if (lesson.id === "kinaco-stream") {
    panel.append(dictionaryElement("h4", "時刻をいつ読み始めるか"),
      dictionaryTerms([
        ['pending = read_one_at_a_time(["002", "010"])', "時刻2つを受け取ったジェネレーターが pending に入ります。読み込みの処理は、最初に次の値を求められたときに始まります。"],
        ['print("準備済み")', "ここで出る文字は「準備済み」です。最初のファイル読み込みに当たる print は、まだ実行されていません。"],
        ["1回目の print(next(pending))", "1つ目の時刻 '002' を取り出します。関数内で「読み込み 002」を出し、yield で文字列 '002' を渡して一時停止します。外側の print が 002 と表示します。"],
        ["2回目の print(next(pending))", "前回の yield のすぐ後から再開し、「読み込み 010」を出して '010' を渡します。外側の print は 010 を表示します。"],
        ["見本の後に next(pending, '終了') を追加", "残りの時刻がないので '終了' を受け取ります。もう一度最初から使うには、同じ時刻を渡して read_one_at_a_time(...) を呼び直し、新しいジェネレーターを作ります。"]
      ], ["コード", "その時点で何が起きるか"]));
  }
  const fixture = lesson.fixture;
  const files = lesson.id === "fundamentals-files";
  const context = lesson.id === "fundamentals-contexts" ? contextLessonWalkthroughs : undefined;
  const shortExample = example?.split("\n").length <= 12;
  appendWalkthrough(panel, "見本のコードを1行ずつ読む（実際の入力と結果）", example,
    {fixture, notes: files ? fileLessonExampleNotes : undefined, authored: context?.example,
      open: shortExample || sorting || expressionRules || files});
  if (context) {
    appendWalkthrough(panel, "練習用コードを1行ずつ読む", lesson.data[9], {authored: context.starter});
  }
  if (solution && solution !== example) {
    const notes = sorting ? sortingSolutionNotes : files ? fileLessonSolutionNotes : undefined;
    appendWalkthrough(panel, "解答の書き方と検算を1行ずつ読む", solution,
      {hint, fixture, checks: lesson.training?.checks, notes, authored: context?.solution});
  } else if (hint) {
    panel.append(dictionaryElement("p", "練習の手がかり　" + hint));
  }
  renderBeginnerCode(panel, lesson);
  const terms = codeGlossary.filter(([pattern]) => pattern.test(example + "\n" + solution)).map(([, label, meaning]) => [label, meaning]);
  if (terms.length) {
    const basics = dictionaryDetails("先に知っておく用語と記号");
    basics.append(dictionaryTerms(terms));
    panel.append(basics);
  }

  if (lesson.fixture) {
    panel.append(dictionaryElement("p", "このレッスンは、実行前に模擬データや補助関数を準備します。例に出てくる名前の一部は、その準備で作られています。"));
  }
  const references = [...new Set([
    ...[...example.matchAll(/\b(?:np|plt)\.[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*/g)]
      .map(([name]) => name.replace(/^np\./, "numpy.").replace(/^plt\./, "matplotlib.pyplot.")),
    ...[...example.matchAll(/(?<![\w.])([A-Za-z_]\w*)\s*\(/g)]
      .map(([, name]) => "builtins." + name)
      .filter(name => dictionaryGuides[name])
  ].filter(name => dictionaryGuides[name] || searchIndex?.sources?.has(name)))];
  if (/\bgetattr\(/.test(example)) {
    panel.append(dictionaryElement("h4", "このレッスンの getattr()"),
      dictionaryTable(["ここに書くもの", "その意味"], [
        ["第1引数", "属性を持っている対象を渡します。変数なら、Pythonはまずその中身を取得します。"],
        ["第2引数", "属性名を表す文字列です。f文字列なら、先に波括弧の値を埋め込んでから探します。"],
        ["実行後", "対象が持つ属性の値そのものが返ります。通常、属性や対象は書き換わりません。"]
      ]));
  }
  if (references.length) {
    const links = dictionaryDetails("この見本で使うAPIを辞書で引く");
    const list = dictionaryElement("ul", undefined, "dictionary-list");
    for (const name of references) {
      const item = dictionaryElement("li");
      const link = dictionaryElement("a", name.replace(/^builtins\./, ""));
      link.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: name});
      item.append(link);
      list.append(item);
    }
    links.append(list);
    panel.append(links);
  }
}
