const textSearchBounds = [
  ["start", "省略すると先頭から調べます。指定する場合は開始位置です。"],
  ["end", "省略すると末尾まで調べます。指定した場合はその位置を含めません。"]
];
const textStripCharacters = [["chars", "省略または None なら空白文字を除きます。文字列を渡すと、その中の文字を一文字ずつ候補として扱います。"]];

const textMethodGuides = [
  {
    method: "strip", lesson: "str-strip", purpose: "前後に続く空白、タブ、改行などを除いた文字列を返します。",
    inputs: textStripCharacters, result: "両端を取り除いた文字列です。元の文字列はそのままです。",
    variants: ["真ん中の空白は残ります。'--S-'.strip('-') は 'S' です。指定した文字の並び全体を一度だけ消す処理ではありません。"]
  },
  {
    method: "lstrip", lesson: "str-lstrip", purpose: "左端から続く空白文字を取り除きます。右端はそのままです。",
    inputs: textStripCharacters, result: "左だけを整えた文字列です。元の文字列は変更しません。",
    variants: ["'..S.'.lstrip('.') は 'S.' です。途中で候補以外の文字に着いたら削除を止めます。"]
  },
  {
    method: "rstrip", lesson: "str-rstrip", purpose: "右端から続く空白文字や改行を取り除きます。先頭の字下げは残します。",
    inputs: textStripCharacters, result: "右だけを整えた文字列です。元の文字列は変更しません。",
    variants: ["'  S..'.rstrip('.') は '  S' です。右から見て、候補以外の文字で止まります。"]
  },
  {
    method: "join", lesson: "str-join", purpose: "ドットの左に書いた区切りを、受け取った文字列の間に挟みます。",
    inputs: [["iterable", "文字列を一つずつ取り出せる並びです。例は ['S', '32', 'x73']。"]],
    result: "区切りを挟んだ一つの文字列です。並びや区切りは変更しません。",
    variants: ["'_'.join([]) は空の文字列、一項目だけならその項目だけです。要素に数などが混ざると TypeError です。"]
  },
  {
    method: "startswith", lesson: "str-starts-ends", purpose: "調べる範囲の先頭が指定の文字列で始まるか答えます。",
    inputs: [["prefix", "先頭にあるか探す文字列です。複数の候補をタプルで渡すと、どれか一つで一致します。"], ...textSearchBounds],
    result: "一致した場合は True、しない場合は False です。",
    variants: ["途中で見つかるだけでは False です。大文字と小文字も区別します。"]
  },
  {
    method: "endswith", lesson: "str-endswith", purpose: "調べる範囲の最後が指定の文字列で終わるか答えます。",
    inputs: [["suffix", "末尾にあるか探す文字列です。候補のタプルを渡すこともできます。"], ...textSearchBounds],
    result: "末尾で一致した場合は True、しない場合は False です。",
    variants: ["'.csv.bak'.endswith('.csv') は False です。調べる範囲を変えると、範囲の終わりで一致するかを調べます。"]
  },
  {
    method: "find", lesson: "str-find", purpose: "指定の文字列が最初に現れる位置を探します。",
    inputs: [["sub", "見つけたい文字の並びです。"], ...textSearchBounds],
    result: "元の文字列を左から0と数えた位置です。ない場合は -1 です。",
    variants: ["範囲を指定しても、番号は元の文字列の先頭から数えます。-1 を添字として読む前には、見つかったか確かめます。"]
  },
  {
    method: "index", lesson: "str-index-method", purpose: "指定した文字列が最初に現れる位置を探し、なければエラーを出します。",
    inputs: [["sub", "見つけたい文字の並びです。"], ...textSearchBounds],
    result: "元の文字列を先頭から数えた位置です。なければ ValueError: substring not found です。",
    variants: ["find も最初の位置を返します。ない場合の find は -1、index は ValueError です。"]
  },
  {
    method: "lower", lesson: "str-lower", purpose: "文字列の大文字を小文字に変えた結果を返します。",
    inputs: [], result: "小文字へ変換した文字列です。元の変数に入っている文字列は変わりません。",
    variants: ["引数はありません。'Salt.NPY'.lower() は 'salt.npy' です。点と数字には変化がありません。"]
  }
];

for (const {method, lesson, purpose, inputs, result, variants} of textMethodGuides) {
  const row = textLessons.find(({id}) => id === lesson);
  const name = "builtins.str." + method;
  explainApi(name, purpose, inputs, result, variants, row.demo, row.demoOutput);
  addStandardApiPractice(name, purpose, row.task, "練習の出力は " + row.output, "", row.demo,
    "", row.solution, row.hint, inputs, result);
  standardApiPractices[name].starter = row.input;
}

explainApi("builtins.str.format",
  "文字列の波括弧で示した場所へ、渡した値を差し込んだ新しい文字列を返します。",
  [["args", "位置で渡す値です。{} は渡した順で受け取ります。{0} は最初、{1} は二番目です。"],
   ["kwargs", "名前で渡す値です。{depth} には depth=値 で渡します。"]],
  "差し込みが済んだ文字列です。型の指定や桁数は {depth:.1f} のように指定できます。",
  ["波括弧自体を出すには {{ や }} と続けます。必要な位置の値がなければ IndexError、名前がなければ KeyError です。"],
  "template = '水深{depth:.1f}'\nprint(template.format(depth=7.25))", "水深7.2");

addStandardApiPractice("builtins.str.format", "書式を持つ文字列に、名前付きの値を差し込みます。",
  "用意した template に塩分31.46を渡し、「塩分31.5」と表示してください。",
  "見本では 水深7.2、練習では 塩分31.5", "template = '水深{depth:.1f}'",
  "label = template.format(depth=7.25)\nprint(label)", "template = '塩分{salt:.1f}'\nsalinity = 31.46",
  "label = template.format(salt=salinity)\nprint(label)", "波括弧にある salt を引数の名前に使います。",
  [["salt", "テンプレートが {salt:.1f} で受け取る数です。"]], "値を指定の桁で差し込んだ文字列です。");
