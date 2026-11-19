const dictionaryDocCache = new Map();
let walkthroughRequest;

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

function dictionaryTerms(entries) {
  const list = dictionaryElement("dl", undefined, "dictionary-terms");
  for (const [name, meaning] of entries) {
    const term = dictionaryElement("dt");
    term.append(dictionaryElement("code", name));
    list.append(term, dictionaryElement("dd", meaning));
  }
  return list;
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
    dictionaryDocCache.set(shard, loadDictionaryJson(`dictionary-docs/${shard}.json?v=1`).catch(error => {
      dictionaryDocCache.delete(shard);
      throw error;
    }));
  }
  return dictionaryDocCache.get(shard).then(entries => entries[name]);
}

const codeGlossary = [
  [/\bimport\b/, "import / as", "モジュールはまとめて配布されたコードです。import で読み込みます。as は短い別名を付ける指定で、たとえば import numpy as np の np と numpy は同じモジュールを指します。"],
  [/\b(?:print|display)\(/, "print() と戻り値", "print() は値を出力欄に見せます。関数の戻り値は右辺で得られ、result = ... のように名前に付けられます。出力される文字と戻り値は別です。"],
  [/(?:^|\s)\w+\s*=\s*[^=]/m, "代入 =", "右辺を先に計算し、その値を左辺の名前で使えるようにします。== は2つの値が等しいかを調べる比較です。"],
  [/\bdef\s+/, "def / return / 字下げ", "def の行は関数を定義します。括弧の中は入力を受け取る名前です。コロンの次から字下げした部分が本体で、呼ぶまで実行されません。return は結果を呼び出し元に返します。"],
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

function appendWalkthrough(panel, title, source, hint) {
  if (!source) return;
  const details = dictionaryDetails(title);
  if (hint) details.append(dictionaryElement("p", hint));
  const body = dictionaryElement("div");
  details.append(body);
  panel.append(details);
  details.addEventListener("toggle", async () => {
    if (!details.open || body.dataset.ready) return;
    body.dataset.ready = "true";
    body.textContent = "行の解説を読み込み中…";
    try {
      walkthroughRequest ??= loadDictionaryJson("lesson-walkthroughs.json?v=1");
      const rows = (await walkthroughRequest)[codeKey(source)] ?? [];
      body.replaceChildren();
      if (!rows.length) {
        body.append(dictionaryCode(source));
        return;
      }
      const lines = source.split("\n");
      const list = dictionaryElement("ol", undefined, "dictionary-steps");
      for (const [first, last, description] of rows) {
        const row = dictionaryElement("li");
        row.append(dictionaryElement("span", first === last ? `${first}行目` : `${first}〜${last}行目`, "dictionary-line"),
          dictionaryCode(lines.slice(first - 1, last).join("\n")), dictionaryElement("p", description + "。"));
        list.append(row);
      }
      body.append(list);
    } catch {
      walkthroughRequest = undefined;
      body.replaceChildren(dictionaryCode(source));
    }
  });
}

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

function extractDocSection(doc, headings) {
  const lines = doc.split("\n");
  for (let i = 0; i + 1 < lines.length; i++) {
    if (!headings.includes(lines[i].trim()) || !/^-{3,}\s*$/.test(lines[i + 1])) continue;
    const body = [];
    for (let j = i + 2; j < lines.length && !/^-{3,}\s*$/.test(lines[j + 1] ?? ""); j++) {
      body.push(lines[j]);
    }
    return body.join("\n").trim();
  }
  return "";
}

function argumentsFromDoc(doc) {
  const entries = [];
  const lines = doc.split("\n");
  let inInputs = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^-{3,}\s*$/.test(lines[i + 1] ?? "")) {
      inInputs = /^(Parameters|Other Parameters|Keyword Arguments|Args|Arguments)$/i.test(line.trim());
      i++;
      continue;
    }
    if (!inInputs || /^\s/.test(line)) continue;
    const match = /^([\w*, ]+?)\s*:\s*(\S.*)$/.exec(line);
    if (!match) continue;
    let name = match[1].trim();
    const notes = [];
    let next = i + 1;
    while (next < lines.length && (/^\s+\S/.test(lines[next]) || !lines[next].trim())) {
      notes.push(lines[next++].trim());
    }
    entries.push([name, match[2] + (notes.join(" ").trim() ? "\n" + notes.join(" ").trim() : "")]);
    i = next - 1;
  }
  return entries;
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
  if (!match) return [token, "書式に含まれる指定です。元の説明で受け取る値を確認できます。"];
  const [, stars, name, suffix] = match;
  const optional = suffix.includes("=") ? " 省略すると書式に記された既定値が使われます。" : "";
  const meaning = stars === "**" ? "追加の「名前=値」を受け取ります。" : stars === "*" ? "追加の位置引数を複数受け取ります。" : commonParameterMeanings[name] ?? "渡す値の名前です。型や制約は下の項目別仕様で確認できます。";
  return [token, meaning + optional];
}

const dictionaryForms = {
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

function appendApiDocs(panel, note, guide, record) {
  const [runtimeSignature, runtimeDoc = "", suppliedLanguage, reference] = record ?? [];
  const actual = runtimeSignature || note?.runtime?.[2] || note?.authored?.signature;
  const raw = runtimeDoc || note?.runtime?.[3] || "";
  const language = suppliedLanguage ?? (/[ぁ-んァ-ン]/.test(raw) ? "ja" : "en");
  const displayName = note.name.replace(/^builtins\./, "");
  const forms = dictionaryForms[note.name];
  panel.replaceChildren();
  if (reference) panel.append(dictionaryElement("p",
    (reference === "reference" ? "公式リファレンス" : reference + " の資料") +
    "の仕様です。実行環境の版やOSによっては利用できません。"));
  if (forms) {
    panel.append(dictionaryElement("h4", "書き方の違い"), dictionaryCode(forms.join("\n")));
  }
  if (actual) {
    if (!forms) panel.append(dictionaryElement("h4", "呼び出し書式"));
    panel.append(dictionaryCode(displayName + actual));
    const tokens = splitParameterList(actual);
    if (tokens.length) {
      const syntax = dictionaryDetails("書式に出てくる引数・記号");
      syntax.append(dictionaryTerms(tokens.map(explainParameter)));
      panel.append(syntax);
    }
  }
  if (guide?.inputs?.length) panel.append(dictionaryElement("h4", "各引数は何を指定するか"), dictionaryTerms(guide.inputs));
  else if (note?.authored?.arguments) panel.append(dictionaryElement("h4", "引数の意味"), dictionaryElement("p", note.authored.arguments));
  if (guide?.result) panel.append(dictionaryElement("h4", "戻り値・影響する範囲"), dictionaryElement("p", guide.result));
  if (guide?.variants?.length) panel.append(dictionaryElement("h4", "使い分け・つまずきやすい点"), dictionaryList(guide.variants));

  const argumentsList = raw ? argumentsFromDoc(raw) : [];
  if (argumentsList.length) {
    const options = dictionaryDetails("項目別の引数仕様（原文）");
    options.append(dictionaryTerms(argumentsList));
    options.lang = language;
    panel.append(options);
  }
  for (const [headings, label] of [
    [["Returns", "Yields"], "戻り値・繰り返しで生成する値"],
    [["Raises", "Warns", "Warnings"], "例外・警告"],
    [["Examples"], "値を入れた例"]
  ]) {
    const section = extractDocSection(raw, headings);
    if (!section) continue;
    const fold = dictionaryDetails(label + (language === "en" ? "（原文）" : ""));
    fold.append(dictionaryCode(section, language));
    panel.append(fold);
  }
  if (raw) {
    const full = dictionaryDetails(language === "en" ? "仕様全文（原文）" : "仕様全文");
    full.append(dictionaryCode(raw, language));
    panel.append(full);
  } else if (!actual && !guide) {
    panel.append(dictionaryElement("p", "この項目の詳しい仕様は、下の資料またはエディタの実行環境で確認できます。ライブラリの版によって利用できる項目や引数が異なります。"));
  }
}

function renderApiDictionary(panel, lesson, searchIndex) {
  const {name, type} = lesson.apiLesson;
  const runtime = searchIndex?.notes[name] ?? supplementalLessonNotes[name];
  const authored = japaneseLessonNotes[name];
  const guide = dictionaryGuides[name];
  const title = dictionaryElement("h3", "辞書で使い方を読む");
  const category = type || runtime?.[0];
  const kind = category === "method" ? "メソッドは、対象を作ってから「対象.名前(...)」として呼び出す機能です。"
    : category === "attribute" ? "属性は、対象に付随する値です。「対象.名前」で参照します。"
    : category === "module" ? "モジュールは、関数や値をまとめたものです。import して、中にある名前を参照します。"
    : category === "class" ? "クラスは、データと操作の型を定義します。名前(...) と書くと、その型のオブジェクトを作れます。"
    : "関数は、括弧の中に入力を渡して実行する処理です。返された値は変数に代入できます。";
  const fallback = dictionaryElement("p", guide?.purpose ?? dictionarySupplement[name]?.[1]?.split("\n\n", 1)[0] ?? authored?.purpose ?? runtime?.[1] ??
    commonMemberNotes[name.split(".").at(-1)] ?? "用途と利用できる書式を確認してから、エディタで試せます。");
  if (!guide?.purpose && !dictionarySupplement[name] && !authored?.purpose && runtime?.[1] && !supplementalLessonNotes[name] && !name.startsWith("kinaco.")) fallback.lang = "en";
  panel.append(title, dictionaryElement("p", kind), fallback);

  const details = dictionaryElement("div");
  panel.append(details);
  const note = {name, runtime, authored};
  appendApiDocs(details, note, guide, dictionarySupplement[name]);
  if (!name.startsWith("kinaco")) {
    lookupDictionaryDoc(name).then(record => {
      if (record) appendApiDocs(details, note, guide, record);
    }).catch(() => {});
  }
  if (guide?.example) {
    panel.append(dictionaryElement("h4", "最小例と期待する結果"), dictionaryCode(guide.example),
      dictionaryElement("p", guide.expected));
  }
  const url = searchIndex?.sources?.get(name);
  if (url) {
    const link = dictionaryElement("a", "公式リファレンスで確認する", "dictionary-source");
    link.href = url;
    panel.append(link);
  }
}

function renderDictionary(panel, lesson, searchIndex) {
  panel.replaceChildren();
  if (lesson.apiLesson) {
    renderApiDictionary(panel, lesson, searchIndex);
    return;
  }
  const [, , , , , , , hint, example, , solution] = lesson.data;
  panel.append(dictionaryElement("h3", "コードと用語を確認する"));
  const terms = codeGlossary.filter(([pattern]) => pattern.test(example + "\n" + solution)).map(([, label, meaning]) => [label, meaning]);
  if (terms.length) {
    const basics = dictionaryDetails("先に知っておく用語と記号");
    basics.append(dictionaryTerms(terms));
    panel.append(basics);
  }

  if (lesson.fixture) {
    panel.append(dictionaryElement("p", "このレッスンは、実行前に模擬データや補助関数を準備します。例に出てくる名前の一部は、その準備で作られています。"));
  }
  const references = [...new Set(
    [...example.matchAll(/\b(?:np|plt)\.[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*/g)]
      .map(([name]) => name.replace(/^np\./, "numpy.").replace(/^plt\./, "matplotlib.pyplot."))
      .filter(name => dictionaryGuides[name] || searchIndex?.sources?.has(name))
  )];
  if (references.length) {
    const links = dictionaryDetails("この見本で使うAPIを辞書で引く");
    const list = dictionaryElement("ul", undefined, "dictionary-list");
    for (const name of references) {
      const item = dictionaryElement("li");
      const link = dictionaryElement("a", name);
      link.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: name});
      item.append(link);
      list.append(item);
    }
    links.append(list);
    panel.append(links);
  }
  appendWalkthrough(panel, "見本のコードを1行ずつ読む", example);
  if (solution && solution !== example) {
    appendWalkthrough(panel, "解答の書き方と検算を1行ずつ読む", solution, hint);
  } else if (hint) {
    panel.append(dictionaryElement("p", "練習の手がかり　" + hint));
  }
}
