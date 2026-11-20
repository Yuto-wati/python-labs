const stringExercises = {
  upper: ["各文字列の英字を大文字にする", "['Sea', 'sand']", "['Map', 'river']", "", "['SEA', 'SAND']", "['MAP', 'RIVER']"],
  lower: ["各文字列の英字を小文字にする", "['SEA', 'Sand']", "['MAP', 'River']", "", "['sea', 'sand']", "['map', 'river']"],
  swapcase: ["各文字列の大文字と小文字を入れ替える", "['Sea', 'SaNd']", "['Map', 'RivER']", "", "['sEA', 'sAnD']", "['mAP', 'rIVer']"],
  capitalize: ["各文字列の先頭を大文字にし、残りを小文字にする", "['sEA ice', 'sAND']", "['rIVER bed', 'bAY']", "", "['Sea ice', 'Sand']", "['River bed', 'Bay']"],
  title: ["文字列に含まれる各単語の先頭を大文字にする", "['sea ice', 'ocean']", "['river bed', 'open sea']", "", "['Sea Ice', 'Ocean']", "['River Bed', 'Open Sea']"],
  strip: ["文字列の両端の空白を取り除く", "[' A ', ' B  ']", "[' M ', '  N ']", "", "['A', 'B']", "['M', 'N']"],
  lstrip: ["文字列の左端の空白を取り除く", "['  A', ' B']", "['  M', ' N']", "", "['A', 'B']", "['M', 'N']"],
  rstrip: ["文字列の右端の空白を取り除く", "['A  ', ' B ']", "['M  ', ' N ']", "", "['A', ' B']", "['M', ' N']"],
  startswith: ["各文字列が指定した文字から始まるか調べる", "['SEA', 'BAY']", "['S01', 'R02']", "'S'", "[True, False]", "[True, False]"],
  endswith: ["各文字列の末尾が指定した文字と一致するか調べる", "['S1', 'S2']", "['B2', 'C1']", "'1'", "[True, False]", "[False, True]"],
  count: ["指定した文字が、重ならずに何回現れるか数える", "['ABBA', 'BC']", "['CABA', 'BBB']", "'A'", "[2, 0]", "[2, 0]"],
  find: ["指定した文字が最初に現れる位置を探す", "['ABBA', 'BC']", "['BCA', 'CCC']", "'A'", "[0, -1]", "[2, -1]"],
  rfind: ["指定した文字が最後に現れる位置を探す", "['ABBA', 'BC']", "['ABA', 'CAA']", "'A'", "[3, -1]", "[2, 2]"],
  index: ["必ず含まれる文字が最初に現れる位置を調べる", "['BAA', 'AB']", "['CCA', 'BAA']", "'A'", "[1, 0]", "[2, 1]"],
  rindex: ["必ず含まれる文字が最後に現れる位置を調べる", "['BAA', 'AB']", "['CAA', 'AB']", "'A'", "[2, 0]", "[2, 0]"],
  replace: ["指定した部分文字列を別の文字列へ置き換える", "['S.001', 'V.001']", "['S.020', 'V.030']", "'.', '-'", "['S-001', 'V-001']", "['S-020', 'V-030']"],
  zfill: ["指定した幅になるまで先頭にゼロを足す", "['4', '29']", "['8', '52']", "3", "['004', '029']", "['008', '052']"],
  ljust: ["左に文字を寄せ、右を指定した文字で埋める", "['A', 'BB']", "['C', 'DD']", "4, '.'", "['A...', 'BB..']", "['C...', 'DD..']"],
  rjust: ["右に文字を寄せ、左を指定した文字で埋める", "['A', 'BB']", "['C', 'DD']", "4, '.'", "['...A', '..BB']", "['...C', '..DD']"],
  center: ["指定した幅の中央に文字列を配置する", "['A', 'B']", "['M', 'N']", "3, '.'", "['.A.', '.B.']", "['.M.', '.N.']"],
  split: ["文字列を指定した区切りで分割する", "['S.001', 'V.002']", "['X.003', 'Y.010']", "'.'", "[['S', '001'], ['V', '002']]", "[['X', '003'], ['Y', '010']]"],
  rsplit: ["文字列を右側から指定した回数だけ分割する", "['S.day.01', 'V.day.02']", "['X.hr.05', 'Y.hr.10']", "'.', 1", "[['S.day', '01'], ['V.day', '02']]", "[['X.hr', '05'], ['Y.hr', '10']]"],
  splitlines: ["文字列を改行の箇所で分ける", "['A\\nB', 'C']", "['S\\nV', 'U\\nW']", "", "[['A', 'B'], ['C']]", "[['S', 'V'], ['U', 'W']]"],
  join: ["各文字列の文字と文字の間に区切りを入れる", "['AB', 'CD']", "['XY', 'MNO']", "", "['A-B', 'C-D']", "['X-Y', 'M-N-O']"],
  isdigit: ["数字だけでできた文字列を見つける", "['123', 'S1']", "['V3', '007']", "", "[True, False]", "[False, True]"],
  isdecimal: ["十進数の桁に使える文字だけでできた文字列を見つける", "['003', '2.0']", "['-4', '25']", "", "[True, False]", "[False, True]"],
  isnumeric: ["数を表す文字だけでできた文字列を見つける", "['3', 'X7']", "['+2', '007']", "", "[True, False]", "[False, True]"],
  isalnum: ["文字か数字だけでできた文字列を見つける", "['A12', 'A-2']", "['V 2', 'V02']", "", "[True, False]", "[False, True]"],
  isalpha: ["文字だけでできた文字列を見つける", "['SEA', 'S2']", "['S-2', 'BAY']", "", "[True, False]", "[False, True]"],
  islower: ["大文字と小文字の区別がある文字が、すべて小文字の要素を見つける", "['sea', 'Bay']", "['V02', 'v02']", "", "[True, False]", "[False, True]"],
  isupper: ["大文字と小文字の区別がある文字が、すべて大文字の要素を見つける", "['SEA', 'Bay']", "['v02', 'V02']", "", "[True, False]", "[False, True]"],
  isspace: ["空白文字だけでできた要素を見つける", "[' ', 'A']", "['B ', '\\t']", "", "[True, False]", "[False, True]"],
  istitle: ["各単語が大文字で始まり、残る英字が小文字の要素を見つける", "['Sea Ice', 'sea']", "['river', 'River Bed']", "", "[True, False]", "[False, True]"],
  str_len: ["文字列ごとの文字数を数える", "['A', 'SEA']", "['S01', 'UP']", "", "[1, 3]", "[3, 2]"],
  expandtabs: ["タブを、次の桁まで進める個数の空白へ置き換える", "['A\\tB', 'AB\\tC']", "['X\\tY', 'XY\\tZ']", "4", "['A   B', 'AB  C']", "['X   Y', 'XY  Z']"],
  add: ["同じ位置の文字列の後ろに、指定した文字を付ける", "['S', 'V']", "['X', 'Y']", "'.bin'", "['S.bin', 'V.bin']", "['X.bin', 'Y.bin']"],
  multiply: ["各文字列を指定回数繰り返す", "['A', 'BC']", "['X', 'YZ']", "2", "['AA', 'BCBC']", "['XX', 'YZYZ']"],
  equal: ["指定した文字列と同じか調べる", "['S', 'V']", "['V', 'S']", "'S'", "[True, False]", "[False, True]"],
  not_equal: ["指定した文字列と異なるか調べる", "['S', 'V']", "['V', 'S']", "'S'", "[False, True]", "[True, False]"],
  greater: ["英字の並び順で指定した文字より後か調べる", "['A', 'C']", "['C', 'B']", "'B'", "[False, True]", "[True, False]"],
  greater_equal: ["英字の並び順で指定した文字より後か、同じかを調べる", "['A', 'B']", "['C', 'A']", "'B'", "[False, True]", "[True, False]"],
  less: ["英字の並び順で指定した文字より前か調べる", "['A', 'C']", "['C', 'A']", "'B'", "[True, False]", "[False, True]"],
  less_equal: ["英字の並び順で指定した文字より前か、同じかを調べる", "['B', 'C']", "['C', 'A']", "'B'", "[True, False]", "[False, True]"],
  encode: ["Unicodeの文字を指定した規則でバイト列にする", "['é', 'A']", "['é', 'B']", "'utf-8'", "[b'\\xc3\\xa9', b'A']", "[b'\\xc3\\xa9', b'B']"],
  decode: ["バイト列の要素から指定した規則を使って文字を復元する", "[b'\\xc3\\xa9', b'A']", "[b'\\xc3\\xa9', b'B']", "'utf-8'", "['é', 'A']", "['é', 'B']"],
  partition: ["最初の区切りの前、区切り自身、区切りの後を求める", "['S.01', 'V.02']", "['X.20', 'Y.30']", "'.'", "[['S', '.', '01'], ['V', '.', '02']]", "[['X', '.', '20'], ['Y', '.', '30']]"],
  rpartition: ["最後の区切りの前、区切り自身、区切りの後を求める", "['S.day.01', 'V.day.02']", "['X.hr.20', 'Y.hr.30']", "'.'", "[['S.day', '.', '01'], ['V.day', '.', '02']]", "[['X.hr', '.', '20'], ['Y.hr', '.', '30']]"],
  slice: ["各文字列から同じ範囲の文字を切り出す", "['S010', 'V020']", "['X025', 'Y071']", "1, 4", "['010', '020']", "['025', '071']"],
};

function arrayPractice({goal, intro, setup, taskSetup, expression, taskExpression = expression, display = "result",
    expected, observed, inputName, call, inputs, result, extra = ""}) {
  const example = setup + "result = " + expression + "\nprint('結果:', " + display + ")\n" + extra;
  taskSetup ??= setup;
  const starter = taskSetup + "# " + call + " を使った後、結果を表示してください。\n";
  return {
    goal, purpose: goal + "処理です。", intro, inputs, result: result || "計算した結果を result に入れ、出力欄で確認します。",
    task: inputName + "。練習用コードで " + call + " を使い、結果を表示してください。",
    hint: "見本と同じ形で result に入れ、print で表示します。",
    example, starter,
    solution: taskSetup + "result = " + taskExpression + "\nprint('結果:', " + display + ")\n" + extra,
    output: "結果: " + observed, expected: "結果: " + expected
  };
}

function stringArrayPractice(name) {
  const [, namespace, suffix, member] = name.match(/^numpy\.(char|strings)(\.chararray)?\.([a-z_]\w*)$/) ?? [];
  const recipe = Object.hasOwn(stringExercises, member) ? stringExercises[member] : undefined;
  if (!recipe || (suffix && ["str_len", "equal", "not_equal", "less", "greater", "greater_equal", "less_equal", "slice", "join", "add", "multiply"].includes(member))) return;
  const [goal, demo, exercise, args, observed, expected] = recipe;
  if (namespace === "strings" && ["split", "rsplit", "splitlines", "join", "partition", "rpartition", "slice"].includes(member)) return;
  const base = "import numpy as np\n";
  const setupFor = data => base + "values = " + (suffix ? "np.char.array(" + data + ")" : "np.array(" + data + ")") + "\n";
  const label = suffix ? "values." + member : "np." + namespace + "." + member;
  const argumentsCode = member === "join" ? ["'-'", "values"]
    : [suffix ? "" : "values", args].filter(Boolean);
  return arrayPractice({
    goal, intro: "values は複数の文字列を並べた配列です。処理は要素ごとに行われます。" +
      (["find", "rfind", "index", "rindex"].includes(member) ? " 先頭の位置は0です。find は見つからない場合に -1 を返します。" : ""),
    setup: setupFor(demo), taskSetup: setupFor(exercise),
    expression: label + "(" + argumentsCode.join(", ") + ")",
    display: "result.tolist()", observed, expected,
    inputName: "入力は " + exercise + (args ? "、追加指定は " + args : member === "join" ? "、区切りは '-' です" : " です"),
    call: label + "()", inputs: [suffix ? ["対象", "ドットの左に文字列を並べた配列を置きます。"] : ["入力", "文字列を並べた配列を渡します。"],
      ...(args ? [["追加指定", "この例に渡す値は " + args + " です。"]] : [])],
    result: "元の配列の要素に対応する結果が得られます。tolist() でPythonのリストに変えて表示します。"
  });
}

const maskedReductions = {
  sum: ["有効な値だけを足す", "4.0", "12.0"],
  prod: ["有効な値だけを掛ける", "3.0", "32.0"],
  product: ["有効な値だけを掛ける", "3.0", "32.0"],
  mean: ["無効な位置を除いて平均値を求める", "2.0", "6.0"],
  average: ["無効な位置を除いて平均値を求める", "2.0", "6.0"],
  median: ["有効な値を並べたときの中央の値を求める", "2.0", "6.0"],
  min: ["有効な値の最小値を求める", "1.0", "4.0"],
  amin: ["有効な値の最小値を求める", "1.0", "4.0"],
  max: ["有効な値の最大値を求める", "3.0", "8.0"],
  amax: ["有効な値の最大値を求める", "3.0", "8.0"],
  ptp: ["有効な最大値と最小値の差を求める", "2.0", "4.0"],
  std: ["有効な値の標準偏差を求める", "1.0", "2.0"],
  var: ["有効な値が平均からどれだけ離れているかを分散で表す", "1.0", "4.0"],
  count: ["有効な値の個数を数える", "2.0", "2.0"],
  count_masked: ["無効の印が付いている個数を数える", "1.0", "1.0"],
  argmin: ["有効な最小値が元の配列のどの位置にあるか調べる", "0.0", "0.0"],
  argmax: ["有効な最大値が元の配列のどの位置にあるか調べる", "2.0", "2.0"],
};

const maskedViews = {
  filled: ["無効の位置を指定した値で埋めた配列を作る", "-1", "[1, -1, 3]", "[4, -1, 8]"],
  compressed: ["無効な位置を抜き、有効な値だけを並べた配列を作る", "", "[1, 3]", "[4, 8]"],
  getmaskarray: ["無効な位置がどこかを True と False で取得する", "", "[False, True, False]", "[False, True, False]"],
  getdata: ["無効の印とは別に、格納されている元のデータを見る", "", "[1, 99, 3]", "[4, 500, 8]"],
  getmask: ["どの位置が無効かを表す印を読む", "", "[False, True, False]", "[False, True, False]"],
  cumsum: ["無効の位置を足さず、途中までの合計を並べる", "", "[1, None, 4]", "[4, None, 12]"],
  cumprod: ["無効の位置を掛けず、途中までの積を並べる", "", "[1, None, 3]", "[4, None, 32]"],
  anom: ["有効な値が、平均からどれだけ離れているかを並べる", "", "[-1.0, None, 1.0]", "[-2.0, None, 2.0]"],
  anomalies: ["有効な値が、平均からどれだけ離れているかを並べる", "", "[-1.0, None, 1.0]", "[-2.0, None, 2.0]"],
  sqrt: ["無効な位置の印を保ちながら、有効な値の平方根を求める", "", "[1.0, None, 1.7320508075688772]", "[2.0, None, 2.8284271247461903]"],
};

function maskedArrayPractice(name) {
  const [, owner, feature] = name.match(/^numpy\.ma(\.(?:MaskedArray|masked_array))?\.([a-z_]\w*)$/) ?? [];
  if (!feature) return;
  const reduction = Object.hasOwn(maskedReductions, feature) ? maskedReductions[feature] : undefined;
  const view = Object.hasOwn(maskedViews, feature) ? maskedViews[feature] : undefined;
  if (!reduction && !view) return;
  if (owner && ["average", "median", "count_masked", "amin", "amax", "getmaskarray", "getdata", "getmask", "anomalies", "sqrt"].includes(feature)) return;
  if (!owner && ["count", "anom"].includes(feature)) return;
  const [goal, observed, expected] = reduction || [view[0], view[2], view[3]];
  const setupFor = data => "import numpy as np\nvalues = np.ma.array(" + data + ", mask=[False, True, False])\n";
  const call = (owner ? "values." : "np.ma.") + feature;
  const args = [owner ? "" : "values", view?.[1]].filter(Boolean).join(", ");
  return arrayPractice({
    goal,
    intro: "mask はどの値を無効とするかを表す印です。True の位置は計算対象から外れます。見本と課題では真ん中の位置に印を付けます。",
    setup: setupFor("[1, 99, 3]"), taskSetup: setupFor("[4, 500, 8]"),
    expression: call + "(" + args + ")", display: reduction ? "float(result)" : "result.tolist()",
    observed, expected, inputName: "[4, 500, 8] の真ん中の値に無効の印を付けた配列を使います" + (view?.[1] ? "。追加の指定値は " + view[1] + " です" : ""),
    call: call + "()", inputs: [["マスク付き配列", "実数の並びと、同じ長さの無効印を持つ values を用意します。"]],
    result: reduction ? "無効の位置を区別して計算した数値を返します。" : "位置に対応した配列を返します。tolist() で表示すると、残った無効の位置は None になります。"
  });
}

const maskingPredicates = {
  masked_equal: ["指定した値と等しい要素を無効にする", "0", "[-2, None, 3, 8]", "[-3, None, 1, 9]"],
  masked_not_equal: ["指定した値と異なる要素を無効にする", "0", "[None, 0, None, None]", "[None, 0, None, None]"],
  masked_greater: ["指定した境目より大きい要素を無効にする", "0", "[-2, 0, None, None]", "[-3, 0, None, None]"],
  masked_greater_equal: ["指定した境目以上の要素を無効にする", "0", "[-2, None, None, None]", "[-3, None, None, None]"],
  masked_less: ["指定した境目より小さい要素を無効にする", "0", "[None, 0, 3, 8]", "[None, 0, 1, 9]"],
  masked_less_equal: ["指定した境目以下の要素を無効にする", "0", "[None, None, 3, 8]", "[None, None, 1, 9]"],
  masked_inside: ["区間の内側にある要素を無効にする", "0, 3", "[-2, None, None, 8]", "[-3, None, None, 9]"],
  masked_outside: ["区間の外側にある要素を無効にする", "0, 3", "[None, 0, 3, None]", "[None, 0, 1, None]"],
  masked_values: ["指定値に近い値を無効にする", "0", "[-2, None, 3, 8]", "[-3, None, 1, 9]"],
};

const maskedComparisons = {
  equal: ["対応する位置の値が同じか調べる", "[True, None, True]", "[True, None, False]"],
  not_equal: ["対応する位置の値が異なるか調べる", "[False, None, False]", "[False, None, True]"],
  less: ["左の値が右の値より小さい位置を調べる", "[False, None, False]", "[False, None, True]"],
  less_equal: ["左の値が右の値以下か調べる", "[True, None, True]", "[True, None, True]"],
  greater: ["左の値が右の値より大きい位置を調べる", "[False, None, False]", "[False, None, False]"],
  greater_equal: ["左の値が右の値以上か調べる", "[True, None, True]", "[True, None, False]"],
  allequal: ["双方で有効な位置の値が全て等しいか調べる", "True", "False"],
  allclose: ["双方で有効な位置の値が全て十分近いか調べる", "True", "False"],
  add: ["対応する位置の値を足す", "[4, None, 12]", "[4, None, 13]"],
  subtract: ["左の配列から右の配列の値を引く", "[0, None, 0]", "[0, None, -1]"],
  multiply: ["対応する位置の値を掛ける", "[4, None, 36]", "[4, None, 42]"],
  maximum: ["対応する位置で大きい方を選ぶ", "[2, None, 6]", "[2, None, 7]"],
  minimum: ["対応する位置で小さい方を選ぶ", "[2, None, 6]", "[2, None, 6]"],
};

const maskedTransformations = {
  reshape: ["無効の印を値と一緒に移しながら形を変える", "(3, 2)", "[[1, None], [3, 4], [5, 6]]", "[[2, None], [4, 5], [6, 7]]"],
  transpose: ["行と列を入れ替え、無効の印も一緒に移す", "", "[[1, 4], [None, 5], [3, 6]]", "[[2, 5], [None, 6], [4, 7]]"],
  swapaxes: ["指定した二つの軸を、無効の印ごと入れ替える", "0, 1", "[[1, 4], [None, 5], [3, 6]]", "[[2, 5], [None, 6], [4, 7]]"],
  ravel: ["無効の印を保ったまま全要素を一列に並べる", "", "[1, None, 3, 4, 5, 6]", "[2, None, 4, 5, 6, 7]"],
  flatten: ["無効の印を保った独立した1次元のコピーを得る", "", "[1, None, 3, 4, 5, 6]", "[2, None, 4, 5, 6, 7]"],
  diagonal: ["左上から右下へ向かう斜めの値を取り出す", "", "[1, 5]", "[2, 6]"],
  take: ["第2軸の位置を指定して列を選ぶ", "[1], axis=1", "[[None], [5]]", "[[None], [6]]"],
  compress: ["条件に合う位置だけ選び、1次元の配列として受け取る", "[True, False, True, False, False, False]", "[1, 3]", "[2, 4]"],
};

function otherMaskedPractice(name) {
  const [, instance, member] = name.match(/^numpy\.ma(\.(?:MaskedArray|masked_array))?\.([a-z_]\w*)$/) ?? [];
  if (!member) return;
  const method = (instance ? "values." : "np.ma.") + member;
  const init = "import numpy as np\n";
  const predicate = Object.hasOwn(maskingPredicates, member) ? maskingPredicates[member] : undefined;
  if (predicate && !instance) {
    const [goal, options, observed, expected] = predicate;
    const data = "[-3, 0, 1, 9]";
    return arrayPractice({
      goal,
      intro: "条件に合った位置を、マスクという印で無効にします。結果を tolist() で表示したときの None が無効な場所です。",
      setup: init + "values = [-2, 0, 3, 8]\n", taskSetup: init + "values = " + data + "\n",
      expression: method + "(values, " + options + ")", display: "result.tolist()", observed, expected,
      inputName: "入力は " + data + " で、判定に使う値を " + options + " とします",
      call: method + "()", inputs: [["a", "判定する数値を並べます。"], ["境目", "一つの値で判定する操作と、区間の両端を渡す操作があります。"]],
      result: "元の位置の順番を保つマスク付き配列が返ります。"
    });
  }
  const comparison = Object.hasOwn(maskedComparisons, member) ? maskedComparisons[member] : undefined;
  if (comparison && !instance) {
    const [goal, observed, expected] = comparison;
    const setupFor = last => init + "left = np.ma.array([2, 99, 6], mask=[False, True, False])\nright = np.ma.array([2, 500, " + last + "], mask=[False, True, False])\n";
    return arrayPractice({
      goal,
      intro: "二つの配列の同じ位置を対応させます。真ん中は両方とも mask で無効にしたため、99 と 500 の違いは計算に加えません。",
      setup: setupFor(6), taskSetup: setupFor(7), expression: method + "(left, right)",
      display: member.startsWith("all") ? "bool(result)" : "result.tolist()", observed, expected,
      inputName: "練習では右の配列の最後を7にし、左の配列の最後の6と比べます",
      call: method + "()", result: member.startsWith("all") ? "有効な位置全体の判断を真偽値で返します。" : "位置ごとの結果を返します。無効だった場所は表示上の None です。"
    });
  }
  const transform = Object.hasOwn(maskedTransformations, member) ? maskedTransformations[member] : undefined;
  if (!transform || (!instance && ["flatten", "diagonal", "compress"].includes(member))) return;
  const [goal, options, observed, expected] = transform;
  const data = "[[2, 90, 4], [5, 6, 7]]";
  const setupFor = body => init + "values = np.ma.array(" + body + ", mask=[[False, True, False], [False, False, False]])\n";
  const args = [instance ? "" : "values", options].filter(Boolean).join(", ");
  return arrayPractice({
    goal,
    intro: "2行3列の配列のうち、1行目の中央だけを無効にします。処理の後で None が移る位置も確認してください。",
    setup: setupFor("[[1, 99, 3], [4, 5, 6]]"), taskSetup: setupFor(data), expression: method + "(" + args + ")",
    display: "result.tolist()", observed, expected, inputName: "練習では " + data + " を使います" + (options ? "。追加の指定は " + options + " です" : ""),
    call: method + "()", result: "値の並べ方に合わせて無効の印も移ります。"
  });
}

const simpleArrayMembers = {
  size: ["配列に含まれる値の総数を読む", "values.size", "6", "4", "3行×2列なら6、2行×2列なら4になります。"],
  shape: ["配列の軸の長さを読む", "values.shape", "(3, 2)", "(2, 2)", "(行数, 列数) の順に1つずつ値が返ります。"],
  ndim: ["配列が持つ軸の本数を読む", "values.ndim", "2", "2", "行と列の2つの方向を持つため、値の個数が変わっても結果は2です。"],
  dtype: ["配列の中身がどんな型で格納されているか確認する", "values.dtype", "int32", "int32", "dtype は要素の型の情報です。この例は2つの配列とも32ビットの整数です。"],
  itemsize: ["要素1個の大きさをバイト数で調べる", "values.itemsize", "4", "4", "1バイトは8ビットなので、32ビットの整数は1個4バイトです。"],
  nbytes: ["配列の要素を格納する合計バイト数を読む", "values.nbytes", "24", "16", "要素の個数に、1個の大きさである4バイトを掛けた値です。"],
  "__len__": ["配列の先頭の軸に要素がいくつ並ぶか調べる", "len(values)", "3", "2", "len(values) は配列の第1軸の長さ、ここでは行数を返します。"],
  "__contains__": ["配列の中に指定した数値があるか調べる", "4 in values", "True", "False", "in の左の値を、右の配列の中から探します。"],
  "__getitem__": ["行と列の番号から配列の値を1個取り出す", "int(values[1, 0])", "3", "7", "[] に2つの位置を書き、2行目、1列目の値を1個取り出します。位置は0から数えます。"],
  tolist: ["配列をPythonのリストとして受け取る", "values.tolist()", "[[1, 2], [3, 4], [5, 6]]", "[[5, 6], [7, 8]]", "各行を内側のリストにし、行の順に外側のリストへ並べます。"],
  diagonal: ["2次元配列の左上から右下へ並ぶ値を取る", "values.diagonal().tolist()", "[1, 4]", "[5, 8]", "斜めの位置 (0, 0) と (1, 1) の値を取り出します。"],
  transpose: ["配列の行と列を入れ替える", "values.transpose().tolist()", "[[1, 3, 5], [2, 4, 6]]", "[[5, 7], [6, 8]]", "元の列が結果の行に移ります。"],
  T: ["行と列を入れ替えた配列を属性として読む", "values.T.tolist()", "[[1, 3, 5], [2, 4, 6]]", "[[5, 7], [6, 8]]", "T の後ろに括弧は付けません。tolist() は表示用にリストへ変える処理です。"],
  copy: ["同じ中身を持つ別の配列を作る", "values.copy().tolist()", "[[1, 2], [3, 4], [5, 6]]", "[[5, 6], [7, 8]]", "copy() で作る配列は、この整数型の例では結果側を書き換えても元の要素は変わりません。"],
  ravel: ["配列の各行を順に1列に並べ直す", "values.ravel().tolist()", "[1, 2, 3, 4, 5, 6]", "[5, 6, 7, 8]", "標準の並べ方は1行目の左から右、次に2行目の左から右です。"],
  flatten: ["全ての値を独立した1次元配列にまとめる", "values.flatten().tolist()", "[1, 2, 3, 4, 5, 6]", "[5, 6, 7, 8]", "結果は元の配列のデータとは別のコピーです。"],
  sum: ["配列の値を合計する", "int(values.sum())", "21", "26", "丸括弧を空にすると、この例では全要素を足します。"],
  max: ["配列の中で最大の値を得る", "int(values.max())", "6", "8", "元の配列のうち、いちばん大きい値を1つ返します。"],
  min: ["配列の中で最小の値を得る", "int(values.min())", "1", "5", "元の配列のうち、いちばん小さい値を1つ返します。"],
  mean: ["配列の値の平均を求める", "float(values.mean())", "3.5", "6.5", "値をすべて足した合計を、要素の個数で割ります。"],
  argmax: ["配列で最も大きい要素の番号を求める", "int(values.argmax())", "5", "3", "引数を空にした場合、配列を一列に並べたときの0から始まる位置が返ります。"],
  argmin: ["配列で最も小さい要素の番号を求める", "int(values.argmin())", "0", "0", "引数を空にした場合、配列を一列に並べたときの0から始まる位置が返ります。"],
  astype: ["配列の要素を小数も持てる型に変換する", "values.astype('float32').tolist()", "[[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]]", "[[5.0, 6.0], [7.0, 8.0]]", "float32 を指定すると、整数を小数も表せる型で持つ新しい配列になります。"],
};

function copiedArrayPractice(name) {
  const [, subtype, member] = name.match(/^numpy\.(ndarray|memmap|recarray)\.([A-Za-z_]\w*)$/) ?? [];
  const info = Object.hasOwn(simpleArrayMembers, member) ? simpleArrayMembers[member] : undefined;
  if (!subtype || !info) return;
  const [goal, expression, observed, expected, result] = info;
  const setupFor = (data, rows) => subtype === "memmap"
    ? "from tempfile import TemporaryDirectory\nfrom pathlib import Path\nimport numpy as np\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'readings.bin'\n    values = np.memmap(path, dtype='int32', mode='w+', shape=(" + rows + ", 2))\n    values[:] = " + data + "\n    "
    : "import numpy as np\nvalues = np.array(" + data + ", dtype='int32')" + (subtype === "recarray" ? ".view(np.recarray)" : "") + "\n";
  const setup = setupFor("[[1, 2], [3, 4], [5, 6]]", 3);
  const taskSetup = setupFor("[[5, 6], [7, 8]]", 2);
  const indent = subtype === "memmap" ? "    " : "";
  const call = expression.includes("values.") ? "values." + member : expression;
  const practice = arrayPractice({
    goal, expression, observed, expected, result, setup, taskSetup,
    intro: "見本は3行2列、課題は2行2列の配列です。" + (subtype === "memmap" ? "一時フォルダにファイルを用意し、配列として操作します。" : ""),
    inputName: "入力は [[5, 6], [7, 8]] です", call,
  });
  if (indent) {
    practice.example = practice.example.replace("\nprint('結果:'", "\n    print('結果:'") + "    del result, values\n";
    practice.solution = practice.solution.replace("\nprint('結果:'", "\n    print('結果:'") + "    del result, values\n";
    practice.starter += "    pass\n";
  }
  return practice;
}

function scalarMemberPractice(name) {
  const [, type, member] = name.match(/^numpy\.([a-zA-Z_]\w*)\.([a-z_]\w*)$/) ?? [];
  if (!Object.hasOwn(beginnerScalarClasses, type) || !/^(?:(?:u?int|float)\d*|int_|intp|longlong|ulonglong|byte|ubyte|short|ushort|single|double|half)$/.test(type)) return;
  const recipes = {
    item: ["NumPyの数値1個を、その数値と同じ値のPythonの数に戻す", "value.item()", "2", "7", "int と float のどちらが返るかは元の型によります。"],
    sum: ["数値が1個だけの場合に合計がどうなるか確かめる", "value.sum()", "2", "7", "値が1個の合計は、その値そのものです。"],
    min: ["数値が1個だけの場合の最小値を求める", "value.min()", "2", "7", "比べる候補が1個なので、その値を選びます。"],
    max: ["数値が1個だけの場合の最大値を求める", "value.max()", "2", "7", "比べる候補が1個なので、その値を選びます。"],
    mean: ["数値が1個だけの場合の平均を求める", "value.mean()", "2", "7", "1個の値を1で割ると、その値と同じ数になります。"],
    prod: ["数値が1個だけの場合の積を求める", "value.prod()", "2", "7", "掛け合わせる値の並びに要素が1個しかないと、その値と同じ数になります。"],
    std: ["数値が1個だけの場合の標準偏差を求める", "value.std()", "0", "0", "その値自身が平均なので、平均からの差は0です。"],
    var: ["数値が1個だけの場合の分散を求める", "value.var()", "0", "0", "その値自身が平均なので、平均からの差の二乗は0です。"],
    "__bool__": ["0以外の数が条件でどのように扱われるか調べる", "bool(value)", "True", "True", "2と7は0以外なので、bool に渡すと True になります。"],
    "__int__": ["NumPyの値をPythonの整数へ変換する", "int(value)", "2", "7", "int() を使うと、組み込みの整数の値として受け取れます。"],
    "__float__": ["NumPyの値をPythonの小数も扱える数へ変換する", "float(value)", "2", "7", "float() を使うと、Pythonの浮動小数点数として受け取れます。"],
    "__abs__": ["符号のない大きさを求める", "abs(value)", "2", "7", "値が正ならその値を得ます。符号付きの型で負なら、絶対値が返ります。"],
    tolist: ["数値1個をPythonの数値へ取り出す", "value.tolist()", "2", "7", "配列の tolist() はリストを作りますが、要素を持たない単独の値からは数値そのものを取り出します。"],
    round: ["数値を指定された桁で丸める", "value.round(0)", "2", "7", "引数0は小数点より前の整数の位置で丸める意味です。この例では値は変わりません。"],
  };
  const info = Object.hasOwn(recipes, member) ? recipes[member] : undefined;
  if (!info) return;
  const [goal, expression, observed, expected, result] = info;
  const setup = "import numpy as np\nvalue = np." + type + "(";
  const call = expression.startsWith("value.") ? "value." + member + "()" : expression;
  return arrayPractice({
    goal, intro: "値を一つ作り、その値を処理します。配列と違い、元の数値は1個です。",
    setup: setup + "2)\n", taskSetup: setup + "7)\n", expression,
    display: member === "__bool__" ? "result" : "int(result)",
    observed, expected, inputName: "練習は " + type + " で作った7を使います", call, result,
  });
}

function getArrayApiPractice(name) {
  return stringArrayPractice(name) ?? maskedArrayPractice(name) ?? otherMaskedPractice(name) ??
    copiedArrayPractice(name) ?? scalarMemberPractice(name);
}
