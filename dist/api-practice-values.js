const integerLimitExercises = {
  min: ["整数型が保持できる一番小さい数を調べる", "-128", "-32768"],
  max: ["整数型が保持できる一番大きい数を調べる", "127", "32767"],
  bits: ["整数型の1要素が使うビット数を読む", "8", "16"],
  kind: ["整数型の種類を表す符号を読む", "i", "i"],
};

const decimalLimitExercises = {
  bits: ["小数を扱う型の1要素のビット数を確認する", "result", "32", "64"],
  eps: ["1から次の表現できる数までの間隔を求める", "format(result, '.3e')", "1.192e-07", "2.220e-16"],
  epsneg: ["1のすぐ下の表現できる数までの間隔を調べる", "format(result, '.3e')", "5.960e-08", "1.110e-16"],
  max: ["型で表現できる有限の最大値を調べる", "format(result, '.3e')", "3.403e+38", "1.798e+308"],
  min: ["型で表現できる有限の最小値を調べる", "format(result, '.3e')", "-3.403e+38", "-1.798e+308"],
  tiny: ["丸め方が変わらずに表せる正の値の下限を調べる", "format(result, '.3e')", "1.175e-38", "2.225e-308"],
  smallest_normal: ["正規化した通常の浮動小数点数で最小の正の値を求める", "format(result, '.3e')", "1.175e-38", "2.225e-308"],
  smallest_subnormal: ["型が持てる最小の0より大きい値を求める", "format(result, '.3e')", "1.401e-45", "4.941e-324"],
  nmant: ["値の細かさを決める部分に明示的に使われるビット数を読む", "result", "23", "52"],
  nexp: ["数の大きさを決める指数の格納に使うビット数を読む", "result", "8", "11"],
  minexp: ["正規化された値が使う指数の下端を調べる", "result", "-126", "-1022"],
  maxexp: ["範囲の上端より一つ先の2の指数を調べる", "result", "128", "1024"],
  precision: ["型がどのくらいの十進の桁数で数値を表せるかを確認する", "result", "6", "15"],
  resolution: ["十進の精度から計算された、おおよその刻み幅を確認する", "format(result, '.1e')", "1.0e-06", "1.0e-15"],
};

function typeLimitsPractice(name) {
  const [, owner, member] = name.match(/^numpy\.(iinfo|finfo)(?:\.([a-z_]\w*))?$/) ?? [];
  if (!owner) return;
  const integer = owner === "iinfo";
  const recipe = member
    ? integer ? integerLimitExercises[member] : decimalLimitExercises[member]
    : integer ? integerLimitExercises.max : decimalLimitExercises.eps;
  if (!Array.isArray(recipe)) return;
  const [goal] = recipe;
  const initial = integer ? "int8" : "float32";
  const exercise = integer ? "int16" : "float64";
  const setupFor = type => "import numpy as np\nnumber_type = np." + type + "\n";
  const display = member ? integer ? "result" : recipe[1] : integer ? "result.max" : "format(result.eps, '.3e')";
  const call = "np." + owner + "(number_type)";
  const suffix = member ? "." + member : "";
  return arrayPractice({
    goal: member ? goal : "型の表現範囲と精度を表す情報を取得する",
    setup: setupFor(initial), taskSetup: setupFor(exercise),
    expression: call + suffix, display,
    intro: "ここでは数値そのものを計算に渡す代わりに、どんな数値を格納できるかを表す型を渡します。" +
      (display.includes("format(") ? " 出力の e- は10の負の冪による表記です。表示用に数を丸めています。" : ""),
    inputName: "見本の型は " + initial + "、練習で指定する型は " + exercise + " です",
    call: call + suffix,
    observed: recipe.at(-2), expected: recipe.at(-1),
    inputs: [["dtype", "調べる型を指定します。ここでは np." + exercise + " を使います。"]],
    result: member ? goal + "ための値を返します。" : "上限や精度など、数値の型についての情報をまとめた値を返します。"
  });
}

const broadcastExercises = {
  shape: ["組み合わせて計算する場合の配列の形を求める", "pairs.shape", "(2, 3)", "(3, 2)"],
  size: ["入力同士を組み合わせたときの要素の個数を調べる", "pairs.size", "6", "6"],
  ndim: ["入力同士を組み合わせた後の軸数を調べる", "pairs.ndim", "2", "2"],
  nd: ["入力同士を組み合わせた後の軸数を調べる", "pairs.nd", "2", "2"],
  index: ["1組読み進めた後に、何組処理したかを調べる", "pairs.index", "1", "1"],
  numiter: ["組み合わせている入力がいくつあるかを数える", "pairs.numiter", "2", "2"],
};

function broadcastPractice(name) {
  const [, member] = name.match(/^numpy\.broadcast(?:\.([a-z_]\w*))?$/) ?? [];
  if (name !== "numpy.broadcast" && !member) return;
  const recipe = member ? broadcastExercises[member] : broadcastExercises.shape;
  if (!Array.isArray(recipe)) return;
  const [goal, expression, observed, expected] = recipe;
  const prepare = (left, right) => "import numpy as np\nleft = " + left + "\nright = " + right +
    "\npairs = np.broadcast(left, right)\n" + (member === "index" ? "next(pairs)  # 1組だけ取り出す\n" : "");
  return arrayPractice({
    goal,
    setup: prepare("[[1], [2]]", "[10, 20, 30]"), taskSetup: prepare("[[1], [2], [3]]", "[10, 20]"),
    expression, observed, expected,
    intro: "行に1つだけある値を左側で、列に並ぶ値を右側で用意します。計算の際には、1つしかない側の値を繰り返し使うように組み合わせられます。この規則をブロードキャストと呼びます。",
    inputName: "練習では縦に3つの値と、横に2つの値を組み合わせます",
    call: member ? expression : "np.broadcast を使って作った pairs.shape",
    result: "ここでは足し算などを実行せず、計算する場合の入力の組み合わせを確認できます。"
  });
}

const iteratorExercises = {
  iterindex: ["配列の読み取りを1回進めてから位置を読む", "cursor.iterindex", "1", "1", "cursor.iternext()  # 次の位置へ進める\n"],
  itersize: ["値を全部取り出すときの個数を読む", "cursor.itersize", "4", "6", ""],
  ndim: ["読み取りで使う軸の本数を読む", "cursor.ndim", "2", "2", ""],
  finished: ["全部読み終える前に完了状態を確認する", "cursor.finished", "False", "False", ""],
  value: ["今の読み取り位置にある値を得る", "int(cursor.value)", "10", "30", ""],
  iternext: ["読み取り位置を次へ進めてから値を読む", "cursor.iternext()", "True 20", "True 40", ""],
  iterationneedsapi: ["Pythonのオブジェクトへのアクセスが必要か調べる", "cursor.iterationneedsapi", "False", "False", ""],
};

function iterationPractice(name) {
  const [, member] = name.match(/^numpy\.nditer(?:\.([a-z_]\w*))?$/) ?? [];
  if (name !== "numpy.nditer" && !member) return;
  const recipe = member ? iteratorExercises[member] : ["配列の値を一つずつ読み取る", "[int(value) for value in cursor]", "[10, 20, 30, 40]", "[30, 40, 50, 60, 70, 80]", ""];
  if (!Array.isArray(recipe)) return;
  const [goal, expression, observed, expected, action] = recipe;
  const prepare = data => "import numpy as np\nvalues = np.array(" + data + ")\ncursor = np.nditer(values, flags=['multi_index'])\n" + action;
  return arrayPractice({
    goal, intro: "nditer は、配列の値を順に一つずつ取り出すための道具です。flags=['multi_index'] を渡すと、元の複数の軸も区別して記録します。",
    setup: prepare("[[10, 20], [30, 40]]"), taskSetup: prepare("[[30, 40], [50, 60], [70, 80]]"),
    expression, observed, expected,
    display: member === "iternext" ? "result, int(cursor.value)" : "result",
    inputName: "練習用の配列は中身が30から80までの3行2列です",
    call: member ? "cursor." + member : "np.nditer で作った cursor",
    result: "読み取り位置や取り出した値を、次の処理で使えます。"
  });
}

const simpleCheckExercises = {
  assert_equal: ["二つの並びが一要素ずつ等しいか検査する", "[1, 2], [1, 2]", "[3, 4], [3, 4]", "[3, 4] と [3, 4] を渡します"],
  assert_array_equal: ["配列の形と対応する値が一致するか検査する", "np.array([1, 2]), np.array([1, 2])", "np.array([[3, 4]]), np.array([[3, 4]])", "同じ形の [[3, 4]] を二つ渡します"],
  assert_array_less: ["最初の配列が、比較相手の配列よりすべての位置で小さいことを検査する", "[1, 2], [2, 3]", "[3, 4], [4, 8]", "[3, 4] と [4, 8] をこの順に渡します"],
  assert_almost_equal: ["小数の値が指定した桁数の範囲で近いか検査する", "1.003, 1.0, decimal=2", "2.003, 2.0, decimal=2", "2.003 と 2.0 を、小数第2位で比較する decimal=2 付きで渡します"],
  assert_array_almost_equal: ["配列の値を小数の丸め誤差を許して比較する", "[1.0001, 2.0], [1.0, 2.0], decimal=3", "[3.0001, 4.0], [3.0, 4.0], decimal=3", "小数第3位までを許容範囲にして [3.0001, 4.0] と [3.0, 4.0] を比較します"],
  assert_allclose: ["数値の差が指定した許容範囲内か検査する", "[1.01, 2.0], [1.0, 2.0], atol=0.02", "[3.005, 4.0], [3.0, 4.0], atol=0.01", "atol=0.01 を指定して [3.005, 4.0] と [3.0, 4.0] を比較します"],
};

function checkArrayPractice(name) {
  if (!name.startsWith("numpy.testing.")) return;
  const member = name.split(".").at(-1);
  const recipe = simpleCheckExercises[member];
  if (!Array.isArray(recipe)) return;
  const [goal, example, solution, task] = recipe;
  const prefix = "import numpy as np\nfrom numpy.testing import " + member + "\n";
  const finish = "\nprint('検査を通りました')\n";
  return {
    goal, purpose: goal, intro: "この機能は計算結果を検査します。条件が成り立つと先へ進み、成り立たないと AssertionError という例外を出します。出力欄の文字は最後の print が表示します。",
    task: task + "。練習用コードに検査する行を書き、最後のメッセージが表示されることを確認してください。",
    hint: member + " の丸括弧へ、検査する値と期待する値を順番に渡します。",
    example: prefix + member + "(" + example + ")" + finish,
    starter: prefix + "\n# ここに検査を書く\n" + finish,
    solution: prefix + member + "(" + solution + ")" + finish,
    output: "検査を通りました", expected: "検査を通りました",
    inputs: [["比較する値", "実際の値と、期待した値の組です。"]],
    result: "成功時の戻り値は使いません。失敗した場合はここで例外が起こり、後ろの処理へ進みません。"
  };
}

function getValueApiPractice(name) {
  return typeLimitsPractice(name) ?? broadcastPractice(name) ?? iterationPractice(name) ?? checkArrayPractice(name);
}
