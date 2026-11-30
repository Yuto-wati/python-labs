const mappingMethodGuides = [
  {
    name: "builtins.dict.get", lesson: "dict-get", purpose: "辞書のキーを読み、キーが無い場合だけ指定した値を使います。",
    inputs: [["key", "調べるキーです。"], ["default", "キーが無い場合に返す値です。省略すると None です。"]],
    result: "辞書に登録された値、または指定した既定値です。辞書は変更しません。",
    variants: ["登録された値が0、False、Noneの場合も、その値が返ります。存在の区別には in を使えます。"]
  },
  {
    name: "builtins.dict.items", lesson: "dict-items", purpose: "辞書のキーと値を登録順で一組ずつ読めるようにします。",
    inputs: [], result: "その時点の辞書の組を読み取れるビューです。各組は (キー, 値) です。ビューは辞書の変更を反映します。",
    variants: ["引数はありません。for key, value in data.items(): のように使います。繰り返し中にキーを増減させると RuntimeError になる場合があります。"]
  },
  {
    name: "builtins.dict.values", lesson: "dict-values", purpose: "辞書の値だけを登録順に読めるようにします。",
    inputs: [], result: "その時点の辞書の値を読めるビューです。辞書を変えるとビューで読む値も変わります。",
    variants: ["引数はありません。異なるキーに同じ値が登録されていれば、その値は複数回出ます。"]
  },
  {
    name: "builtins.dict.pop", lesson: "dict-pop-del", purpose: "キーに対応する値を取り出し、そのキーと値の項目を辞書から外します。",
    inputs: [["key", "外したいキーです。"], ["default", "キーが無い場合に返す値です。省略して見つからないと KeyError です。"]],
    result: "見つかった値、または指定した既定値です。見つかったときだけ元の辞書を変更します。",
    variants: ["d.pop('x', 0) は x がなければ0を返します。x の値が None で登録されていれば None が返り、x を取り除きます。"]
  },
  {
    name: "copy.deepcopy", lesson: "deep-copy", purpose: "外側と内側をたどって、入れ子のリストなどを別々に複製します。",
    inputs: [["x", "写しを作る値です。"], ["memo", "複製済みの対応を保存する辞書です。通常は省略します。"]],
    result: "深いコピーです。同じ元の行が複数箇所にあれば、写しでもその箇所は同じ複製された行を指します。",
    variants: ["数などの不変の値まで常に別の値になるわけではありません。関数やクラスを渡すと同じものが返ります。"]
  }
];

for (const {name, lesson, purpose, inputs, result, variants} of mappingMethodGuides) {
  const row = mappingLessons.find(({id}) => id === lesson);
  explainApi(name, purpose, inputs, result, variants, row.demo, row.demoOutput);
  addStandardApiPractice(name, purpose, row.task, "練習の出力は " + row.output, "", row.demo,
    "", row.solution, row.hint, inputs, result);
  standardApiPractices[name].starter = row.input;
}

explainApi("copy.copy",
  "外側だけを複製し、入れ子のリストに並ぶ行などは元と共有します。",
  [["x", "写しの元となる値です。"]], "浅いコピーです。リストの場合、外側の並びは新しくなります。",
  ["コピーした側の外側だけを変更しても、元に影響しません。共有している中の行を変えると、元の側からも見えます。"],
  "import copy\ntable = [[1, 2]]\ntrial = copy.copy(table)\ntrial[0][1] = 7\nprint(table)", "[[1, 7]]");

addStandardApiPractice("copy.copy", "外側をコピーした後、先頭行全体を入れ替えます。",
  "コピーの先頭行を [8, 9] に交換し、元の表と写しの両方を表示します。",
  "出力は [[3, 4]]、[[8, 9]] の二行です。",
  "import copy\noriginal = [[1, 2]]", "trial = copy.copy(original)\ntrial[0][1] = 7\nprint(original)",
  "import copy\noriginal = [[3, 4]]", "trial = copy.copy(original)\ntrial[0] = [8, 9]\nprint(original)\nprint(trial)",
  "copy.copy に original を渡し、元ではなく trial の位置0を入れ直します。",
  [["x", "写しの元のリストです。"]], "外側だけが新しいリストです。");

const setMethodGuides = [
  ["intersection", "両方にある値を残す", "{0, 10, 20}", "{10, 30}", "[10]", "{5, 15, 25}", "{15, 25, 35}", "[15, 25]"],
  ["union", "片方でも含む値を集める", "{0, 10}", "{10, 30}", "[0, 10, 30]", "{5, 15}", "{15, 25}", "[5, 15, 25]"],
  ["difference", "左だけにある値を残す", "{0, 10, 20}", "{10, 30}", "[0, 20]", "{5, 15, 25}", "{15, 25, 35}", "[5]"]
];
for (const [method, label, left, right, example, practiceLeft, practiceRight, expected] of setMethodGuides) {
  const name = "builtins.set." + method;
  const body = `selected = a.${method}(b)\nprint(sorted(selected))`;
  const sample = `a = ${left}\nb = ${right}`;
  const starter = `a = ${practiceLeft}\nb = ${practiceRight}`;
  const inputs = [["others", "比べる要素の並びです。複数の並びも受け取れます。"]];
  explainApi(name, label, inputs, "新しい集合を返し、元の集合は変えません。",
    ["メソッドに渡す比較対象はリストでも構いません。記号で同じ操作を行う場合には両側に集合が必要です。"],
    sample + "\n" + body, example);
  addStandardApiPractice(name, label, "用意した集合で計算し、小さい順に " + expected + " と表示します。",
    "見本では " + example + "、練習では " + expected, sample, body, starter, body,
    "計算に使う " + method + " のドットの左は a、丸括弧の中は b です。", inputs, "選ばれた値からなる新しい集合です。");
}
