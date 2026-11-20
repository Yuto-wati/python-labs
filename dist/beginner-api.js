const beginnerArrayMethods = {
  all: ["満たすべき条件が、すべての位置で成立するか調べます。", "axis=0", "軸を残す指定がなければ、集約した軸が結果から消えます。"],
  any: ["条件が成立する位置が少なくとも一つあるか調べます。", "axis=0", "どれか一つでも成り立てば True です。"],
  sum: ["値を足し合わせます。軸を指定すると、その軸の方向に足し合わせた値が返ります。", "axis=0", "2行3列で axis=0 なら、各列の2個を足し、結果は3個です。"],
  prod: ["値を掛け合わせます。軸を指定すると、その軸の方向ごとに積を求めます。", "axis=0", "整数を掛ける場合は結果を保存する dtype の範囲にも注意します。"],
  mean: ["値の合計を個数で割った平均を求めます。", "axis=0", "axis=0 では行の方向に集約し、列ごとに一つの平均を返します。"],
  std: ["値が平均からどれくらい散らばっているかを、元の値と同じ単位で表します。", "axis=0", "ddof を指定すると分母の個数からその値を引きます。"],
  var: ["平均からのずれを二乗して集約し、散らばりの大きさを求めます。", "axis=0", "標準偏差は分散の平方根です。"],
  min: ["指定した範囲で一番小さい値を取り出します。", "axis=0", "返るのは値です。位置を調べるには argmin を使います。"],
  max: ["指定した範囲で一番大きい値を取り出します。", "axis=0", "返るのは値です。位置を調べるには argmax を使います。"],
  argmin: ["一番小さい値の位置を、0から数えた整数で返します。", "axis=0", "同じ最小値が複数ある場合は先に見つかった位置が返ります。"],
  argmax: ["一番大きい値の位置を、0から数えた整数で返します。", "axis=0", "同じ最大値が複数ある場合は先に見つかった位置が返ります。"],
  cumsum: ["左から順に足し、各位置までの途中経過を配列にして返します。", "axis=1", "最後の要素だけでなく、途中の合計も残ります。"],
  cumprod: ["順に掛け、各位置までの積を配列にして返します。", "axis=1", "axis=1 の例では、行が変わると別の累積計算を始めます。"],
  reshape: ["中身の個数を保ったまま、配列を別の軸の長さに組み直します。", "(3, 2)", "形を変えても要素数は同じです。元のデータを共有できる場合もあります。"],
  ravel: ["配列の要素を順に並べた1次元配列を返します。", "", "可能なら元のデータを共有します。必要ならコピーを作ります。"],
  flatten: ["配列の要素を1列に並べた、新しい配列を返します。", "", "flatten の結果を書き換えても、コピー元の配列データは変わりません。"],
  transpose: ["軸を指定した順に並べ替えます。2次元の場合、引数を省くと行と列が入れ替わります。", "", "通常は同じ要素を別の向きから参照するビューを返します。"],
  swapaxes: ["指定した二つの軸だけを入れ替えます。", "0, 1", "軸番号は0から数えます。"],
  squeeze: ["長さが1の軸を除いた形で配列を扱います。", "", "axis で除く場所を指定した場合、その軸の長さは1である必要があります。"],
  copy: ["同じ値を持つ別の配列を作ります。", "", "配列の格納場所は別です。dtype=object の場合は中に入っているPythonオブジェクトまで複製しません。"],
  astype: ["配列の値を指定したデータ型へ変換します。", "'float64'", "型を狭くすると、値の精度や表現できる範囲が変わる場合があります。"],
  repeat: ["各要素を指定した回数だけ繰り返します。", "2, axis=1", "列方向に2回ずつ繰り返すので、各行の長さは2倍になります。"],
  take: ["並べた添字の順に要素を集めます。", "[2, 0], axis=1", "この例では3番目の列を先に、1番目の列を次に取り出します。"],
  clip: ["下限より小さい値を下限へ、上限より大きい値を上限へ置き換えます。", "2, 5", "下限と上限の間にある要素はそのままです。"],
  round: ["指定した桁で値を丸めます。", "decimals=0", "ちょうど中間の値を丸める場合や浮動小数点の誤差に注意します。"],
  sort: ["配列の要素を指定した軸に沿って並べ替えます。", "axis=1", "配列の内容が変わり、この呼び出しの戻り値は None です。"],
  argsort: ["値を昇順に読むための添字の並びを返します。", "axis=1", "元の値の並べ替えには、この添字を使って値を取り出します。"],
  partition: ["指定した順位を境に、小さい側と大きい側に値を振り分けます。", "1, axis=1", "配列をその場で変更します。各側の値すべてを順番に並べる操作ではありません。"],
  fill: ["配列のすべての位置に同じ値を書き込みます。", "9", "配列の中身が変わり、この呼び出しの戻り値は None です。"],
  item: ["選んだ1要素をPythonの数値などとして取り出します。", "2", "複数要素を持つ配列では、どの位置かを指定します。"],
  tolist: ["配列の値をPythonのリストなどに変換します。2次元配列はリストの中にリストが入ります。", "", "数値配列に戻すには np.array(...) が使えます。"],
  tobytes: ["配列の中身をバイト列にします。", "", "形やdtypeは別に管理します。値と一緒に保存したい場合は .npy 形式にします。"],
  nonzero: ["0以外の要素がある位置を調べます。", "", "各軸の添字配列が入ったタプルを返します。"],
  diagonal: ["対角線上の要素を選びます。", "", "offset=0 は主対角線です。上下にずらすには offset を変えます。"],
  trace: ["対角線上の値を足し合わせます。", "", "例の配列では左上と、その右下の値の和を確認できます。"],
  conjugate: ["複素数の虚部の符号を反転した値を求めます。", "", "実数の例では値が変わりません。複素数を入力すると差を確認できます。"],
  conj: ["複素数の虚部の符号を反転した値を求めます。", "", "conjugate と同じ操作です。"],
  byteswap: ["各要素の中のバイトの並びを逆にします。", "", "表示される数値とdtypeのバイト順を合わせて確認します。"],
  view: ["同じ配列データを参照する別の配列を作ります。", "", "データを共有しているビューの書き換えは元にも反映する場合があります。"],
  compress: ["条件の並びで True に対応する位置を取り出します。", "[True, False, True], axis=1", "この例は1列目と3列目を選びます。"],
  choose: ["整数の添字を読み、候補から位置ごとの値を選びます。", "[10, 20, 30, 40, 50, 60, 70]", "候補6を選ぶ配列の位置では70が返ります。"]
};

const beginnerArrayAttributes = {
  shape: "軸ごとの長さをタプルで返します。2行3列なら (2, 3) です。",
  ndim: "データの位置を指定するために必要な軸の個数です。",
  size: "全体に入っている要素の個数です。各軸の長さを掛けると求められます。",
  dtype: "一つの要素に使われている数値の型、容量、バイト順などの情報です。",
  itemsize: "一つの要素を保存するのに使うバイト数です。",
  nbytes: "配列の要素が使うバイト数です。配列オブジェクトの管理情報は含みません。",
  strides: "軸の添字を一つ進めるときに、データの格納場所を何バイト進むかを表す値です。",
  flags: "配列が書き換え可能か、データの並びが連続かなどの情報です。",
  base: "元のデータを別の配列などから借りている場合、その元のオブジェクトが入ります。",
  T: "軸の順序を逆にした配列です。2次元では行と列が入れ替わります。",
  real: "各要素の実部です。複素数 3+4j では 3 を取り出します。",
  imag: "各要素の虚部です。複素数 3+4j では 4 を取り出します。",
  flat: "配列のすべての位置を順に扱う反復子です。list(a.flat) なら列にした値を確認できます。",
  mask: "マスク付き配列で、無効として扱う位置を表します。True の位置がマスクされています。",
  fill_value: "マスクされた位置を普通の配列の値で置き換える際の既定値です。",
  device: "配列データを置く装置の名前です。通常のNumPy配列では CPU を表します。"
};

const beginnerScalarClasses = {
  bool: "True", bool_: "True", byte: "3", short: "3", intc: "3", int_: "3", int8: "3", int16: "3",
  int32: "3", int64: "3", intp: "3", longlong: "3", ubyte: "3", ushort: "3", uintc: "3",
  uint: "3", uint8: "3", uint16: "3", uint32: "3", uint64: "3", uintp: "3", ulonglong: "3",
  half: "3.5", single: "3.5", double: "3.5", float16: "3.5", float32: "3.5", float64: "3.5",
  longdouble: "3.5", csingle: "3+4j", cdouble: "3+4j", clongdouble: "3+4j", complex64: "3+4j",
  complex128: "3+4j", str_: "'海'", bytes_: "b'ABC'", datetime64: "'2024-02-10'", timedelta64: "3, 'D'"
};

function beginnerArrayGuide(name) {
  const [, cls, member] = name.match(/^numpy\.(ndarray|matrix|ma\.MaskedArray|ma\.masked_array|[A-Za-z_]\w*)\.([A-Za-z_]\w*)$/) ?? [];
  if (!cls) return;
  const scalar = Object.hasOwn(beginnerScalarClasses, cls);
  const masked = cls.startsWith("ma.");
  if (!scalar && !masked && !["ndarray", "matrix"].includes(cls)) return;
  const method = beginnerArrayMethods[member];
  const attribute = beginnerArrayAttributes[member];
  if (!method && !attribute) return;
  const input = scalar ? `np.${cls}(${beginnerScalarClasses[cls]})`
    : masked ? "np.ma.array([[6, 1, 4], [3, 5, 2]], mask=[[0, 1, 0], [0, 0, 0]])"
    : cls === "matrix" ? "np.matrix([[6, 1, 4], [3, 5, 2]])"
    : member === "squeeze" ? "np.array([[[6, 1, 4], [3, 5, 2]]])"
    : member === "imag" || member === "real" ? "np.array([3+4j, 1-2j])"
    : "np.array([[6, 1, 4], [3, 5, 2]])";
  const lostSubclass = ["reshape", "transpose", "copy", "sum", "mean", "prod", "argsort", "max", "min"];
  const runnable = attribute ? !scalar || ["shape", "ndim", "size", "dtype", "itemsize", "nbytes", "strides", "flags", "base", "T", "real", "imag", "flat"].includes(member)
    : !scalar && (!masked && cls === "ndarray" || lostSubclass.includes(member));
  const expression = method ? `values.${member}(${method[1]})` : member === "flat" ? "list(values.flat)" : `values.${member}`;
  return {
    purpose: method?.[0] ?? attribute,
    setup: scalar ? "values は配列の中に一つずつ入るような、NumPyの単独の値です。"
      : masked ? "values の mask で、1の位置を集計から除く指定にしています。"
      : "values に小さな配列を用意します。添字と軸番号は0から数えます。",
    example: runnable ? `import numpy as np\nvalues = ${input}\nprint("入力:", values)\nresult = ${expression}\nprint("結果:", result)\nprint("実行後の入力:", values)` : "",
    result: method?.[2] ?? "属性を読み取った値が得られます。この読み取りだけで元のデータは変わりません。",
    exercise: "入力の値を1か所だけ変えて、出力のどこに影響するか予想してください。最後の行で、元の値が変わったかも確認します。"
  };
}

const beginnerPolynomialOperations = {
  basis: ["指定した次数の基底を一つだけ使う級数を作ります。基底とは、式を組み立てる部品です。", "Series.basis(2)", "2番目の基底の係数だけが1です。基底によって式の形は変わります。"],
  fit: ["与えた点に近く通るように、指定次数の式の係数を求めます。", "Series.fit([-1, 0, 1], [1, 3, 5], deg=1)", "求まるのはその級数のオブジェクトです。result(0) のように、値を代入して予測できます。"],
  fromroots: ["指定した x で値が0になる式を作ります。", "Series.fromroots([-1, 1])", "返った式に -1 と 1 を代入して、丸め誤差の範囲で0になることを確認できます。"],
  identity: ["x を渡すと同じ値を返す式を作ります。", "Series.identity()", "result(0.5) は 0.5 になります。"],
  deriv: ["式の傾きを表す、微分後の新しい式を作ります。", "series.deriv()", "元の級数はそのまま残ります。m を変えると微分する回数を指定できます。"],
  integ: ["積分後の式を作ります。下限と積分定数に応じて、新しい式が決まります。", "series.integ()", "返るのは数値の面積ではなく、値を代入できる新しい級数です。"],
  roots: ["式の値が0になる x を計算します。", "series.roots()", "根の配列が返ります。複素数の根や丸め誤差が生じる場合があります。"],
  degree: ["級数の係数が何次まであるかを調べます。", "series.degree()", "0次の係数もあるので、係数が3個なら通常は2です。"],
  trim: ["末尾に並ぶ小さな係数を落とした級数を作ります。", "series.trim(tol=0.6)", "末尾の係数が指定した許容値以下なら省きます。"],
  cutdeg: ["指定した次数より高い部分を省いた級数を作ります。", "series.cutdeg(1)", "この例では0次と1次の係数を残します。"],
  truncate: ["残す係数の個数を決めて、末尾の項を省きます。", "series.truncate(2)", "2を渡すと先頭の2個を残します。"],
  linspace: ["区間を等間隔で区切った x と、その位置での計算値をまとめて返します。", "series.linspace(n=3)", "二つの配列を返します。1つ目が x、2つ目が級数の値です。"],
  copy: ["同じ係数と区間設定を持つ級数を作ります。", "series.copy()", "結果は別の級数オブジェクトです。"],
  convert: ["基底や区間の表現を変えた級数を作ります。", "series.convert(kind=Polynomial)", "表現する値を保ちながら、係数の並びや大きさが変わることがあります。"],
  __call__: ["x の値を式へ代入して、対応する y を求めます。", "series(0.5)", "series は関数のように括弧をつけて使えます。"],
  coef: ["小さい次数から順に並んだ、式を表す係数です。", "series.coef", "coef[0] は0次の基底に掛かる係数です。"],
  domain: ["実際の入力 x を扱う区間を表します。", "series.domain", "区間の両端を並べた配列です。"],
  window: ["級数の内部計算で x を変換した先の区間です。", "series.window", "domain と window が異なる場合、評価前に x の尺度が変換されます。"],
  symbol: ["式を文字で表示する際に使う変数名です。", "series.symbol", "式に代入できる値の種類を変える設定ではありません。"]
};

function beginnerPolynomialGuide(name) {
  const [, module, cls, member] = name.match(/^numpy\.polynomial\.([a-z_]+)\.(Polynomial|Chebyshev|Legendre|Laguerre|HermiteE?)(?:\.(\w+))?$/) ?? [];
  if (!cls) return;
  const operation = member ? beginnerPolynomialOperations[member] : [
    "係数を並べて、値を代入できる多項式のオブジェクトを作ります。使用する型ごとに式の組み立て方が異なります。",
    "series",
    "coefficients は小さい次数から順に並べます。この値は series(0.5) のように使えます。"
  ];
  if (!operation) return;
  return {
    purpose: operation[0],
    setup: "series は小さい次数から係数を並べて作った式です。係数は、採用している基底に掛かる重みを表します。",
    example: `from numpy.polynomial.${module} import ${cls} as Series\n${member === "convert" ? "from numpy.polynomial import Polynomial\n" : ""}coefficients = [1, 2, 0.5]\nseries = Series(coefficients)\nresult = ${operation[1]}\nprint("入力の式:", series)\nprint("結果:", result)\nif isinstance(result, Series):\n    print("x=0 の値:", result(0))`,
    result: operation[2],
    exercise: "見本の係数を一つ変え、式の表示と x=0 の値のどちらが変わるか確認します。新しい式が返る操作では、元の式の表示も比較してください。"
  };
}

const beginnerPolynomialFunctions = {
  add: ["2本の式を足します。各次数の係数を足し、短い方に足りない次数の係数はゼロとして扱います。", "[2, 3], [5, 1]", [["c1, c2", "足す二つの式の係数です。どちらも小さい次数から並べます。"]], "足した式の係数が低い次数から並びます。見本では [7, 4] です。"],
  sub: ["左の式から右の式を引きます。各次数で対応する係数を引きます。", "[2, 3], [5, 1]", [["c1", "引かれる側の式です。"], ["c2", "引く側の式です。"]], "差の式の係数が低い次数から並びます。見本では [-3, 2] です。"],
  mul: ["2本の式の積を作ります。同じ x をそれぞれの式へ代入した値を掛けて得られる、新しい式です。", "[2, 3], [5, 1]", [["c1, c2", "掛ける二つの式の係数です。両方に同じ種類の基底を使います。"]], "積を表す係数の配列です。基底の種類によって積の係数の組み立て方が違います。"],
  mulx: ["式に x を掛けた新しい式を作ります。例えば x=2 での新しい値は、元の値の2倍です。", "[2, 3]", [["c", "x を掛けたい式の係数です。"]], "x を掛けた式の係数です。次数が一つ上がることがあります。"],
  div: ["式を別の式で割り、商と余りを求めます。元の式は「割る式 × 商 + 余り」で復元できます。", "[2, 3, 1], [1, 1]", [["c1", "割られる側の式の係数です。"], ["c2", "割る側の式の係数です。すべての係数が0の式では割れません。"]], "商の係数と余りの係数が二つの配列で返ります。quotient, remainder = ... と受け取れます。"],
  pow: ["同じ式を何回か掛け合わせた式を作ります。2乗なら元の式どうしを1回掛けた式です。", "[2, 3], 2", [["c", "元の式の係数です。"], ["pow", "非負の整数で掛ける回数を指定します。0乗の結果は定数1です。"], ["maxpower", "大きすぎる累乗で計算量や係数数が増えるのを抑える上限です。"]], "指定した累乗を表す係数の配列です。"],
  val: ["指定した x を式に入れて、その x に対する計算結果を得ます。", "[-1, 0, 1], [2, 3]", [["x", "式に代入する一つまたは複数の数です。"], ["c", "小さい次数から並べた式の係数です。"], ["tensor", "複数の係数列を同時に扱う場合に、x の形と係数の形をどう組み合わせるか選びます。"]], "一つの x なら計算値、x を並べて渡すと対応する値が配列で得られます。"],
  val2d: ["x と y の組ごとに、2変数の式へ代入して値を求めます。", "[0, 1], [1, 2], [[2, 3], [1, 0]]", [["x, y", "同じ形の座標の並びです。x の1番目と y の1番目が一つの地点です。"], ["c", "x と y の次数の組ごとに使う係数です。最初の軸が x、次が y の次数です。"]], "座標の組ごとの評価値です。この例では2地点を指定しています。"],
  val3d: ["x、y、z の組ごとに、3変数を使う式の値を求めます。", "[0, 1], [1, 2], [2, 3], [[[2, 1]]]", [["x, y, z", "形をそろえて座標を並べます。同じ位置の3要素を一つの座標として使います。"], ["c", "x、y、z の次数の並びに対応した係数です。"]], "指定した地点ごとの評価値が返ります。"],
  grid2d: ["x の候補それぞれと y の候補それぞれの、全ての組を式に代入します。", "[0, 1], [1, 2, 3], [[2, 3], [1, 0]]", [["x, y", "各軸で使う候補です。この例では x を2個、y を3個渡します。"], ["c", "x と y の次数の組に対応する係数です。"]], "この例では全6通りが (2, 3) の配列に入ります。"],
  grid3d: ["x、y、z の候補を全て組み合わせ、格子上の地点ごとに式を評価します。", "[0, 1], [1, 2, 3], [2, 3], [[[2, 1]]]", [["x, y, z", "格子の各軸で使う座標の並びです。"], ["c", "x、y、z の各次数に対応する係数です。"]], "この例では (2, 3, 2) の配列で計算結果を受け取れます。"],
  der: ["式の変化の速さを表す、微分した式に変換します。", "[2, 3, 1], m=1", [["c", "微分する式の係数です。"], ["m", "微分する回数です。0なら微分しません。"], ["scl", "1回微分するたびに掛ける数です。x の尺度を変換して扱うときに使います。"], ["axis", "係数を複数列まとめる場合、どの軸を次数の列として扱うか選びます。"]], "微分後の新しい式を表す係数です。"],
  int: ["式を積分し、微分すると元の式へ戻る式を作ります。指定された点での値に合わせて積分定数を決めます。", "[2, 3], m=1, lbnd=0", [["c", "積分する式の係数です。"], ["m", "積分の回数です。"], ["k", "各回の積分後、lbnd の位置で持たせたい値です。"], ["lbnd", "積分後の式の値を k に合わせる x の位置です。"], ["scl", "1回積分するたびに掛ける尺度です。"], ["axis", "どの軸が次数の順に並ぶか指定します。"]], "積分後の式の係数です。区間の面積を知りたいときは、積分後の式を区間の両端で評価して差を取ります。"],
  line: ["指定した切片と傾きを持つ、y=切片+傾き×x の式を作ります。", "2, 3", [["off", "x=0 のときの値です。"], ["scl", "x が1増えたときに変わる量です。"]], "選んだ基底で直線を表す係数の配列が返ります。"],
  fromroots: ["指定した x で値が0になる式を作ります。一つずつ根を掛け合わせ、全てを通るようにします。", "[-1, 1]", [["roots", "式の値を0にしたい x を並べます。"]], "指定した根を持つ式の係数です。同じ系列の評価関数で、指定した位置がほぼ0になるか確かめられます。"],
  roots: ["式の値を0にする x を数値で求めます。", "[-1, 0, 1]", [["c", "根を調べたい式の係数です。"]], "根の配列です。丸め誤差でごく小さなずれが出ることがあり、式によっては複素数を含みます。"],
  vander: ["各 x に0次から指定した次数までの基底を当てはめ、結果を表にまとめます。", "[-1, 0, 1], 2", [["x", "基底の値を調べる x の一覧です。"], ["deg", "最後に含める次数です。2なら0次、1次、2次の計3列です。"]], "末尾の軸に次数が並ぶ配列です。同じ順で係数を掛けて足すと、式を各 x で評価した値になります。"],
  vander2d: ["x と y の組で、各次数の基底の積をまとめた表を作ります。", "[0, 1], [1, 2], [1, 1]", [["x, y", "同じ位置どうしを一つの座標として使います。"], ["deg", "x と y それぞれの最高次数です。"]], "2座標について、最後の軸に (1+1)×(1+1) の4通りが並びます。"],
  vander3d: ["x、y、z の各座標で、3軸の基底を組み合わせた値の表を作ります。", "[0, 1], [1, 2], [2, 3], [1, 1, 1]", [["x, y, z", "形をそろえた座標の並びです。"], ["deg", "3軸それぞれで含める最高次数です。"]], "最終の軸に次数の組が並びます。この例では2地点ごとに8通りです。"],
  fit: ["観測点になるべく近い値を返すように、指定次数の式を求めます。", "[-1, 0, 1], [1, 3, 5], deg=1", [["x, y", "同じ添字が一つの観測点で、x は横軸、y はそこでの観測値です。"], ["deg", "求める式の最高次数です。見本の1は直線です。"], ["rcond", "丸め誤差に弱い小さな成分を、どの程度取り除くかを指定します。"], ["full", "True なら係数に加えて、近似の状態を判断するための値も返ります。"], ["w", "点ごとに誤差へ掛ける重みです。省略時に重み付けの差は付きません。"]], "近似した式を表す係数です。見本は x=0 で3、x が1増えると2増える直線です。"],
  companion: ["係数を使って、式の根と関係する行列を作ります。行列の固有値を求めると、式の根を取り出せます。", "[2, 3, 1]", [["c", "定数だけではなく、1次以上も含む式の係数です。"]], "行列として使える2次元配列が返ります。見本のような2次式では2行2列です。"],
  trim: ["高い次数の側から、絶対値が許容値以下の係数を落とします。途中にある小さな係数をまとめて消す操作ではありません。", "[2, 0, 0.0001], tol=0.001", [["c", "低い次数から並べた係数です。"], ["tol", "末尾から取り除ける係数の大きさの上限です。"]], "末尾を縮めた係数の配列が返ります。見本は [2] です。"]
};

function beginnerPolynomialFunctionGuide(name) {
  const [, module, prefix, operation] = name.match(/^numpy\.polynomial\.(polynomial|chebyshev|hermite|hermite_e|laguerre|legendre)\.(poly|cheb|herme|herm|lag|leg)([a-z0-9]+)$/) ?? [];
  const guide = beginnerPolynomialFunctions[operation];
  if (!prefix || !guide) return;
  const member = prefix + operation;
  return {
    purpose: guide[0],
    setup: "係数は低い次数から書きます。添字0は0次、添字1は1次の基底に掛かる係数です。基底は式の部品で、このモジュールの種類で決まります。",
    example: "from numpy.polynomial." + module + " import " + member + "\nresult = " + member + "(" + guide[1] + ")\nprint(result)",
    inputs: guide[2],
    result: guide[3],
    exercise: "係数または x の値を一つ変えます。結果が係数の並びなのか、元の式へ代入した値なのか、戻り値の説明で確かめてから比較します。"
  };
}

const beginnerDtypeAttributes = {
  alignment: ["メモリー上で要素を配置するときに求められる境界の間隔です。バイト単位で表します。", "'i4'"],
  base: ["要素が小さな配列になっている型なら、その小さな配列の各要素の型を返します。それ以外では、その型自身です。", "('i2', (2, 3))"],
  byteorder: ["要素のバイトを並べる順序です。'<' は下位バイトが先、'>' は上位バイトが先、'=' は実行環境の順序、'|' は順序の区別がない型を表します。", "'>i2'"],
  char: ["型を短く表す1文字のコードです。i が整数の一種であるように、使える文字は型によって決まります。", "'i4'"],
  descr: ["各フィールドの名前と型を使って型を組み立て直すための情報です。名前付きの列を持つ型で、列の組とその順序を確認できます。", "[('time', 'i4'), ('value', 'f4')]"],
  fields: ["フィールド名をキーとし、その型や先頭からのバイト位置を値とする対応表です。通常の単純な型では None です。", "[('time', 'i4'), ('value', 'f4')]"],
  flags: ["型の特徴を整数にまとめたものです。複数の条件をビットで表します。Pythonの値を内部に持つかだけを知りたいなら hasobject を使います。", "'O'"],
  hasobject: ["要素の中にPythonオブジェクトへの参照が入る型かどうかを True または False で返します。object 型を含む構造化データでも True になります。", "[('value', 'O')]"],
  isalignedstruct: ["フィールドの位置を、型に合う境界へそろえる構造化dtypeとして作られているか調べます。True または False が返ります。", "np.dtype([('a', 'i1'), ('b', 'i4')], align=True)"],
  isnative: ["その型のバイト順が実行している環境のバイト順として扱えるか調べます。結果は True または False です。", "'>i2'"],
  itemsize: ["1要素の格納に使うバイト数です。int16 の16はビット数なので、8で割ると2バイトになります。", "'i2'"],
  kind: ["型の大まかな種類を1文字で返します。例えば 'i' は符号付き整数、'f' は浮動小数点数、'O' はPythonオブジェクトです。", "'f4'"],
  metadata: ["型に付けた補足情報を返します。値がある場合はキーで取り出せます。分析用の単位や注釈をデータ型に持たせる例です。", "np.dtype('f4', metadata={'unit': 'm/s'})"],
  name: ["型を表す名前が文字列で返ります。短い指定 'f4' から作った型の名前は float32 です。", "'f4'"],
  names: ["構造化型で、フィールドの名前を定義順に並べたタプルです。名前付きのフィールドがなければ None です。", "[('time', 'i4'), ('value', 'f4')]"],
  ndim: ["1要素の中に小さな配列を持つdtypeなら、その配列の軸数です。元の ndarray 全体の軸数は、配列側の ndim で調べます。", "('i2', (2, 3))"],
  shape: ["1要素として格納する小さな配列の形です。配列全体の形を知りたいときは ndarray の shape を使います。", "('i2', (2, 3))"],
  str: ["型を簡潔に表す文字列が返ります。普通の数値型なら、バイト順、種類、要素のバイト数を含む書式です。", "'>i2'"],
  subdtype: ["要素が小さな配列になっている型から、各要素の型とその配列の形をタプルで返します。小さな配列を持たない型なら None です。", "('i2', (2, 3))"],
  type: ["このdtypeを持つ配列の単独の値に対応する、NumPyのスカラー型が返ります。dtype 自身は、加えてバイト順などの情報も持ちます。", "'i2'"]
};

const beginnerMaskedMembers = {
  compressed: ["無効な要素を落とし、有効な値だけを1次元の通常の NumPy 配列にまとめます。", "values.compressed()", "[6 2]。真ん中の値16が落ちます。"],
  count: ["有効な位置がいくつあるか数えます。axis を指定すれば、その軸に沿って有効数を数えます。", "values.count()", "2。マスクされた位置は数えません。"],
  filled: ["無効という情報を持たない通常の配列へ変え、無効だった位置に代わりの値を入れます。", "values.filled(-999)", "[6 -999 2]。元のマスク付き配列の表示も比較できます。"],
  get_fill_value: ["無効な位置を別の数値へ置き換えるときに使う、既定の値を調べます。", "values.get_fill_value()", "-999。作成時に指定した値です。"],
  set_fill_value: ["無効な位置を置き換えるときに使う既定の値を変更します。元の値やマスクそのものは変えません。", "values.set_fill_value(-5)", "戻り値は None です。values.filled() と書くと、新しい既定値 -5 が使われます。"],
  anom: ["各値から平均を引いて、平均からのずれを求めます。マスクされた値は、平均の計算から除かれます。", "values.anom()", "有効値6と2の平均は4です。結果は [2.0 -- -2.0] のように表示されます。"],
  data: ["マスクの印を外側に持つ前の、数値の部分を取得します。無効な場所の値も含まれます。", "values.data", "[6 16 2]。無効印は別に values.mask に入っています。"],
  harden_mask: ["マスクを変更しにくい状態にします。マスクされた位置へ数値を代入しても無効の印が外れなくなります。", "values.harden_mask()", "戻り値はありません。次に values[1] = 11 を試すと、無効の印が残ります。"],
  soften_mask: ["マスクされた位置へ値を代入することで、その位置の無効の印を外せる状態にします。", "values.soften_mask()", "戻り値はありません。次に values[1] = 11 を試すと、無効だった位置に11を代入できます。"],
  hardmask: ["マスクが固定されているかを、True または False で取得します。", "values.hardmask", "初期値を変更していなければ False です。"]
};

function beginnerArrayRelatedGuide(name) {
  if (name.startsWith("numpy.dtype.")) {
    const member = name.split(".").at(-1);
    const info = beginnerDtypeAttributes[member];
    if (info) return {
      purpose: info[0],
      example: "import numpy as np\nvalue_type = np.dtype(" + info[1] + ")\nprint(value_type." + member + ")",
      result: info[0],
      exercise: "dtype を作る行の型を、整数から小数などへ一つ変えます。出力を見て、変わるものが要素全体のバイト数か、バイト順か、それ以外の情報か確かめます。"
    };
  }
  const [, maskedMember] = name.match(/^numpy\.ma\.(?:MaskedArray|masked_array)\.([A-Za-z_]\w*)$/) ?? [];
  const info = beginnerMaskedMembers[maskedMember];
  if (!info) return;
  return {
    purpose: info[0],
    setup: "3つの数値を用意し、mask の True で2番目の値16を無効にします。-- はこの例で無効な場所を示す表示です。",
    example: "import numpy as np\nvalues = np.ma.array([6, 16, 2], mask=[False, True, False], fill_value=-999)\nprint('実行前:', values)\nprint('結果:', " + info[1] + ")\nprint('実行後:', values)",
    expected: info[2],
    result: info[2],
    exercise: "マスクする位置を2番目から1番目へ変えます。先に有効な数を確認し、どんな結果になるか予想します。"
  };
}

const beginnerOperators = {
  add: ["+", "左右の値を足します。", "2"], sub: ["-", "左から右を引きます。", "2"],
  mul: ["*", "対応する値を掛けます。", "2"], truediv: ["/", "割り算をし、小数も含めた商を計算します。", "2"],
  floordiv: ["//", "割った値を、その値以下の最も近い整数へ丸めます。負の値でも小さい方向へ進みます。", "2"],
  mod: ["%", "割った余りを求めます。Pythonの % では、0でなければ結果の符号は通常、割る側と同じです。", "2"],
  pow: ["**", "左の値を右の回数だけ掛ける累乗を計算します。", "2"],
  and: ["&", "両方の値で1になっている同じ位置のビットだけを1にします。真偽値の配列なら、両方の条件が真の位置を選びます。", "3"],
  or: ["|", "少なくとも一方で1になっている同じ位置のビットを1にします。真偽値の配列なら、どちらかの条件が真の位置を選びます。", "3"],
  xor: ["^", "同じ位置のビットのうち、一方だけが1なら結果を1にします。", "3"],
  lshift: ["<<", "整数のビットの位置を左にずらします。正の値では一つずらすたびに2倍になります。", "1"],
  rshift: [">>", "整数のビットの位置を右にずらします。正の値では一つずらすと2で割り、小数部分を捨てた結果になります。", "1"],
  eq: ["==", "左右の値が等しいか調べます。", "6"], ne: ["!=", "左右の値が異なるか調べます。", "6"],
  lt: ["<", "左が右より小さいか調べます。", "6"], le: ["<=", "左が右以下か調べます。", "6"],
  gt: [">", "左が右より大きいか調べます。", "6"], ge: [">=", "左が右以上か調べます。", "6"]
};

function beginnerOperatorGuide(name) {
  const [, owner, operation] = name.match(/^numpy\.(ndarray|ma\.MaskedArray|ma\.masked_array)\.__([a-z]+)__$/) ?? [];
  const prefix = operation && !Object.hasOwn(beginnerOperators, operation) ? operation[0] : "";
  const key = prefix ? operation.slice(1) : operation;
  const rule = owner && ["", "r", "i"].includes(prefix) && beginnerOperators[key];
  if (!rule) return;
  const [symbol, purpose, other] = rule;
  if (prefix === "i" && key === "truediv") return; // An integer array cannot store a fractional result in place.
  const masked = owner.startsWith("ma.");
  const expression = prefix === "i" ? "values " + symbol + "= other\nprint(values)"
    : "result = " + (prefix === "r" ? "other " + symbol + " values" : "values " + symbol + " other") + "\nprint(result)";
  return {
    purpose,
    setup: "前後に __ が付く名前は、Pythonが演算子を使ったときに呼ぶ仕組みです。この例では、通常のコードで使う演算子で書きます。"
      + (masked ? " マスクされた2番目の位置は、演算しても無効の印が残ります。" : ""),
    inputs: [["other", "演算の相手です。例では一つの数を渡し、その数を配列の各要素と組み合わせます。"]],
    result: prefix === "i" ? "演算結果で、左側の配列の値を更新します。右辺から得た値を別の変数へ代入する必要はありません。"
      : /^(?:eq|ne|lt|le|gt|ge)$/.test(key) ? "対応する位置の比較結果が、True または False の並びとして返ります。"
        : "各位置で計算した値が返ります。右と左の順番で意味が変わる演算では、書いた式の順に計算します。",
    example: "import numpy as np\nvalues = " + (masked ? "np.ma.array([6, 2, 4], mask=[False, True, False])" : "np.array([6, 2, 4])") +
      "\nother = " + other + "\nprint('実行前:', values)\n" + expression + "\nprint('実行後:', values)",
    exercise: "other を一つ変え、1番目の結果だけを自分で計算してから実行します。元の配列の表示に変化があるかも確認します。"
  };
}

const beginnerExtraGuides = {
  "builtins.UnboundLocalError": {
    purpose: "関数の中で、その関数自身が管理する変数を、値が入る前に読み取ったときに出るエラーです。",
    inputs: [["message", "この例のように Python 自身が出す場合、エラー文に読み取れなかった変数名が表示されます。自分で例外を作る場合は、説明の文字列を渡せます。"]],
    result: "処理は失敗した行で止まります。try と except があれば、この種類の例外だけを受け取って処理を続けられます。",
    example: "def reading(has_data):\n    if has_data:\n        temperature = 18\n    return temperature\n\nprint(reading(True))\ntry:\n    print(reading(False))\nexcept UnboundLocalError as error:\n    print(type(error).__name__)",
    expected: "True のときは 18。False では代入を通らず、UnboundLocalError が表示されます。",
    variants: ["欠測を None として扱えるなら、if の前で temperature = None を実行し、読めなかったケースも方針を決めて処理します。"]
  },
  "builtins.memoryview": {
    purpose: "バイトをまとめて持つ値の中身をコピーせずに参照します。大きなバイナリの一部分を選ぶときに使えます。",
    inputs: [["object", "bytes や bytearray など、バイトなどの並びを公開している対象を渡します。bytes は読み取り専用、bytearray は書き換えできます。"]],
    result: "元のデータを参照する memoryview が返ります。書き換え可能な対象では、ビューへの書き込みが元の対象へ反映されます。",
    example: "data = bytearray([10, 20, 30])\nwith memoryview(data) as view:\n    print(view[1])\n    view[1] = 99\nprint(list(data))",
    expected: "最初に 20 が、その後に書き換えたデータ [10, 99, 30] が表示されます。",
    variants: ["bytearray のサイズを変えるには、with の範囲を出るか view.release() を呼んでビューを使い終えます。"]
  },
  "numpy.char.chararray.dot": {
    purpose: "親クラスから受け継いだ内積のメソッドです。内積は、同じ位置の数値を掛け、その合計を求める演算です。",
    result: "内積を計算できる数値型の入力なら、入力の形に応じて数値または配列を返す処理です。",
    variants: ["chararray は文字列のための配列です。数値の文字列が入っているときは、先に astype(float) で数値の配列へ変換し、その結果で内積を計算します。"]
  },
  "numpy.recarray.dot": {
    purpose: "親クラスから受け継いだ内積のメソッドです。レコード配列には名前付きの列があるので、数値の列を選んでから計算します。",
    inputs: [["other", "内積を取る相手です。1次元の数値配列同士なら、相手も同じ要素数で用意します。"]],
    result: "1次元の場合、同じ添字の値を掛け合わせ、その合計を一つの数値として取得します。",
    example: "import numpy as np\nrecords = np.array([(2,), (3,)], dtype=[('score', 'i4')]).view(np.recarray)\nresult = records.score.dot([4, 5])\nprint(result)",
    expected: "2×4 と 3×5 を足して 23 です。"
  },
  "numpy.memmap.dot": {
    purpose: "ファイルを配列のように開いた値から内積を計算します。1次元の場合、同じ位置の数を掛け、その合計を返します。",
    inputs: [["b", "相手の配列です。1次元配列の例では、元の配列と同じ個数の数値を並べます。"], ["out", "指定する場合は、結果を書き込む配列を適切な型と形で用意します。"]],
    result: "入力の形に応じて、内積の数値や配列が返ります。通常、内積を取るだけなら参照元のファイルの中身は変更しません。",
    example: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'data.bin'\n    values = np.memmap(path, mode='w+', dtype='int32', shape=(2,))\n    values[:] = [2, 3]\n    print(values.dot([4, 5]))\n    del values",
    expected: "2×4 + 3×5 の結果、23 が表示されます。"
  },
  "numpy.matrix.dot": {
    purpose: "行列の積を計算します。左の行列から行を、右の行列から列を選び、同じ位置の値を掛け合わせて足します。",
    inputs: [["b", "右側の行列です。左の列数と右の行数が一致するように用意します。"]],
    result: "行の数は左側から、列の数は右側から決まります。2行2列に2行1列を掛けると2行1列になります。",
    example: "import numpy as np\nleft = np.matrix([[2, 3], [4, 5]])\nright = np.matrix([[4], [5]])\nprint(left.dot(right))",
    expected: "1行目は 2×4 + 3×5 の 23、2行目は 4×4 + 5×5 の 41 です。",
    variants: ["新しく行列を扱うコードでは、通常の NumPy 配列を作り、left @ right と書いて行列の積を求められます。"]
  },
  "numpy.lib.format.read_array_header_1_0": {
    purpose: ".npy 形式の先頭にある、配列の形や数値の型を記録した部分を読みます。記録された数値本体は、ここではまだ読みません。",
    inputs: [["fp", "バイナリで開いたファイル、または read() が使えるバイトの入れ物です。まず read_magic(fp) で形式を読み、読み取り位置をヘッダーの手前へ進めます。"],
      ["max_header_size", "ヘッダーに許す上限です。配布元が分からないファイルのために、この上限をむやみに大きく指定しないでください。"]],
    result: "配列の形、Fortran順で格納しているか、要素のdtypeの3個を、順にタプルで返します。ファイルの読み取り位置はヘッダーの後ろへ進みます。",
    example: "from io import BytesIO\nimport numpy as np\nfrom numpy.lib import format as npy\nbuffer = BytesIO()\nnpy.write_array(buffer, np.array([[4, 7, 8]], dtype='int16'), version=(1, 0))\nbuffer.seek(0)\nversion = npy.read_magic(buffer)\nshape, fortran_order, dtype = npy.read_array_header_1_0(buffer)\nprint(version, shape, fortran_order, dtype)",
    expected: "形式は (1, 0)、形は (1, 3)、今回の並びは False、データ型は int16 と表示されます。"
  },
  "numpy.testing.assert_warns": {
    purpose: "ある処理を実行したときに、指定した種類の警告が出ることをテストします。警告は、問題を知らせつつ通常は処理を続ける仕組みです。",
    inputs: [["warning_class", "出ることを期待する警告の種類です。例では UserWarning を指定します。"],
      ["func, *args, **kwargs", "関数と、その関数に渡す追加の値です。warn() と書くとその場で実行されるので、ここでは warn と書きます。"]],
    result: "期待どおりに警告された場合は、呼んだ関数の戻り値を受け取れます。期待した警告が出ないテストは失敗します。",
    example: "import warnings\nfrom numpy.testing import assert_warns\n\ndef convert_label(label):\n    warnings.warn('古い形式のラベルです', UserWarning)\n    return label.upper()\n\nresult = assert_warns(UserWarning, convert_label, 'sea')\nprint(result)",
    expected: "指定した種類の警告が確認され、関数の戻り値 SEA が表示されます。",
    variants: ["実行環境の版によっては、この補助関数に非推奨の表示が出ます。"]
  },
  "numpy.polynomial.polynomial.polyfit": {
    purpose: "観測した点の近くを通る多項式の係数を計算します。横軸の値 x から、縦軸の値 y を見積もる式を作りたいときに使います。",
    inputs: [["x, y", "同じ位置に対応する横軸と縦軸の値を並べます。例では x=0 に対し y=2 です。"],
      ["deg", "多項式の最高次数です。1なら直線、2なら二次式を使います。"],
      ["rcond", "解を安定して計算するため、ごく小さい成分をどの程度無視するかです。最初は既定値で試します。"],
      ["full", "Falseなら係数だけ、Trueなら係数と、近似の状態を調べる診断情報が返ります。"],
      ["w", "点ごとの残差に掛ける重みです。指定するなら x と同じ長さで用意します。"]],
    result: "係数は小さい次数から並びます。直線なら最初が切片、次が傾きです。",
    example: "from numpy.polynomial.polynomial import polyfit, polyval\nx = [0, 1, 2]\ny = [2, 5, 8]\ncoefficients = polyfit(x, y, deg=1)\nprint(coefficients.round(6))\nprint(round(float(polyval(3, coefficients)), 6))",
    expected: "係数は [2. 3.]、x=3 で予測した値は 11.0 です。"
  }
};

function getBeginnerGuide(name) {
  if (beginnerGuideCache.has(name)) return beginnerGuideCache.get(name);
  const original = dictionaryGuides[name];
  const scoped = beginnerStandardGuides[name] ?? beginnerPlatformGuides[name] ?? beginnerNumericGuides[name] ?? beginnerTransformGuides[name] ?? beginnerExtraGuides[name];
  const family = beginnerArrayGuide(name) ?? beginnerPolynomialGuide(name) ?? beginnerPolynomialFunctionGuide(name) ??
    beginnerArrayRelatedGuide(name) ?? beginnerOperatorGuide(name);
  if (!original && !scoped && !family) return;
  const base = original ?? family ?? {};
  const guide = {...base, ...scoped};
  guide.inputs = [...(scoped?.inputs ?? []), ...(base.inputs ?? []).filter(row => !(scoped?.inputs ?? []).some(other => other[0] === row[0]))];
  guide.variants = [...(scoped?.pitfalls ?? scoped?.variants ?? []), ...(base.variants ?? [])];
  if (scoped?.example && !scoped.expected) guide.expected = "";
  beginnerGuideCache.set(name, guide);
  return guide;
}

const beginnerGuideCache = new Map();

const beginnerTerminology = [
  [/ブロードキャスティング|放送/g, "ブロードキャスト"], [/スケーラ(?!ー)/g, "スカラー"],
  [/デフォルト(?:値)?/g, "既定値"], [/オプショナル|[,、]?\s*任意(?=[\s,、。]|$)/g, "（省略可）"],
  [/(?:配列|データ)の形状/g, "配列の形"], [/アレル|アレイ(?!ス)/g, "配列"],
  [/想像上の部分|虚数部分|虚数部/g, "虚部"], [/リアルパート/g, "実部"],
  [/メモリマップされた/g, "メモリマップの"], [/ミームマップ/g, "メモリマップ"],
  [/パス ライク|パスのようなオブジェクト/g, "パスとして扱える値"],
  [/ファイルのようなオブジェクト/g, "開いたファイルなどの読み書き用オブジェクト"],
  [/インツ/g, "整数"], [/コンプテックス/g, "複素数"], [/ダイバイザー/g, "分母"],
  [/ディレクトリー|ディレクトリ/g, "フォルダ"], [/ストリング/g, "文字列"],
  [/サンプル(?:を|が)描画(?:され|し)ます/g, "サンプルを生成します"], [/非否定的|非否定値/g, "0以上"],
  [/^\s*(?:返します|Returns)[。:：]?\s*$/g, ""]
];

function beginnerJapanese(raw, name) {
  if (typeof raw !== "string") return "";
  const paragraphs = raw.replace(/\r/g, "").replace(/:[a-z]+:\x60~?([^\x60]+)\x60/gi, "$1")
    .replace(/\s*\n\s*/g, " ").split(/(?<=[。！？])\s*/u);
  return paragraphs.map(paragraph => {
    let text = paragraph.trim().replace(/(\*{1,2})([^*]+?)\1/g, "$2")
      .replace(/\x60([^\x60]+)\x60/g, "$1").replace(/~(?=[A-Za-z_.])/g, "");
    if (/(?:https?:\/\/|参照(?:して|のこと)|参照ください|を参照|詳しくは|詳細は.{0,50}(?:資料|ドキュメント)|署名を呼ぶ|奇妙なdtype|太いイント|<=0>|スタタ|ベグとエンド)/i.test(text)) return "";
    for (const [pattern, replacement] of beginnerTerminology) text = text.replace(pattern, replacement);
    if (name.startsWith("numpy.polynomial.")) text = text.replace(/学位|度数/g, "次数").replace(/基質多項|シリーズ基礎多項/g, "基底多項式").replace(/デグ/g, "deg");
    if (name.startsWith("numpy.random.")) text = text.replace(/サンプルを引(?:き|い|く)/g, "乱数を生成し").replace(/描画/g, "生成");
    return /[ぁ-んァ-ヶ一-龠]/u.test(text) ? text : "";
  }).filter(Boolean).join("");
}

function beginnerType(raw = "") {
  const type = raw.trim().replace(/\x60/g, "");
  const basics = {
    int: "整数", float: "小数も扱える数値", str: "文字列", bool: "True または False",
    complex: "複素数", list: "リスト", dict: "辞書", tuple: "タプル（順序のある値の組）",
    bytes: "バイト列", ndarray: "NumPy配列", array_like: "NumPy配列に変換できる値（例として数のリスト）",
    ArrayLike: "NumPy配列に変換できる値（例として数のリスト）",
    scalar: "一つの数値などの単独の値", callable: "関数など、括弧を付けて呼べる値",
    None: "None（値がないことを表すPythonの値）"
  };
  return Object.hasOwn(basics, type) ? basics[type] : type;
}

const beginnerDomains = [
  [/^numpy\.random(?:\.|$)/, "乱数を使う計算では、値の一つ一つよりも、何個返るかと分布を確認します。同じ入力で比較するときは、乱数の出発点を固定した np.random.default_rng(42) が役立ちます。"],
  [/^numpy\.fft(?:\.|$)/, "FFTを使うと、時刻ごとに並ぶ値から「どの周波数の波がどの程度入るか」を調べられます。結果の配列のどの軸が周波数を表すか確認します。"],
  [/^numpy\.linalg(?:\.|$)/, "行列は行と列のある数表です。入力を作ったら shape を表示し、必要な行数・列数を先に確認します。複数の行列をまとめて扱う場合は先頭側の軸が行列の組を表すことがあります。"],
  [/^numpy\.polynomial(?:\.|$)/, "多項式は、定数、x、x の2乗などを組み合わせた式です。NumPyのこの系列では、小さい次数から係数を並べます。Chebyshev などの型では、各係数が掛かる式そのものが変わります。"],
  [/^numpy\.ma(?:\.|$)/, "マスクは「この位置の値は無効」と印を付ける別の情報です。マスクの True は無効を表します。0を入れると計算に参加してしまうため、同じ扱いにはなりません。"],
  [/^numpy\.lib\.format(?:\.|$)/, ".npy は、配列の値と、復元に必要な形やデータ型を一緒に保存する形式です。ファイルを操作する例では、データ本体とファイル冒頭のヘッダーを分けて考えます。"],
  [/^numpy\.typing(?:\.|$)/, "型ヒントは、関数がどんな種類の値を受け取るかをコードに書くための情報です。型ヒントを書いても、渡した値が自動で変換されるわけではありません。"],
  [/^numpy\.testing(?:\.|$)/, "テストでは、あらかじめ予想した値と実際に返った値を比較します。小数の計算では丸め誤差があるため、比較に使う許容差も結果の一部として考えます。"],
  [/^numpy(?:\.|$)/, "配列は、数値などを規則的な位置に保存したものです。順番、軸ごとの長さを表す shape、要素の種類を表す dtype を区別すると、入力と出力の対応を追いやすくなります。"],
  [/^matplotlib\.ticker(?:\.|$)/, "目盛りの設定には、位置を選ぶ Locator と、その位置をどんな文字で表示するかを決める Formatter があります。目盛りの位置と文字を別々に確認します。"],
  [/^matplotlib\.colors(?:\.|$)/, "数値から色を付ける図では、値を色の範囲に割り当てる規則が必要です。同じ値を違う図でも同じ色にしたいときは、使う範囲や尺度の設定をそろえます。"],
  [/^matplotlib(?:\.|$)/, "Figure は図全体、Axes はデータを載せる一つの枠です。図を描く操作では、返るオブジェクト、画面に描かれるもの、ファイルに保存する操作を分けて考えます。"],
  [/^imageio(?:\.|$)/, "読み込みは、画像ファイルをピクセルの配列に変えます。書き込みは、ピクセルの配列を画像形式に変えます。動画やGIFのような連続画像では、画像1枚の形に加えて枚数と表示間隔を確認します。"],
  [/^pathlib(?:\.|$)/, "パスはファイルやフォルダの住所です。パス文字列の組み立てと、実際にディスクを変更する操作を区別します。ファイルを作る、上書きする例は練習用の場所で試します。"],
  [/^contextlib(?:\.|$)/, "with は、字下げした処理の前後に準備と後片付けを実行します。途中でエラーが起きても片付けが必要な、開いたファイルなどの扱いに使います。"],
  [/^csv(?:\.|$)/, "CSVは1件の記録を1レコードとして並べる形式です。区切り文字や引用符の設定によって、同じ文字列が何列に分かれるか変わります。"],
  [/^json(?:\.|$)/, "JSONはデータをやりとりするためのテキスト形式です。Pythonの辞書からJSON文字列を作る方向と、文字列を読んで辞書などへ戻す方向を区別します。"],
  [/^sys(?:\.|$)/, "sys は実行中のPythonに関する情報や設定を扱います。設定を書き換える項目では、その後の処理にも影響が続くか確認します。OSやPythonの版によって提供される項目が異なります。"],
  [/^kinaco(?:\.|$)/, "先に、解析対象の入力、配列の軸、数値の型と単位を書き出します。小さな模擬データで読み込みや検算を試すと、本番データで何が変わるか確認しやすくなります。"]
];

function beginnerDomain(name) {
  return beginnerDomains.find(([pattern]) => pattern.test(name))?.[1];
}

function beginnerApiAccess(name, kind, notes = {}, signature = "") {
  const parts = name.split(".");
  const last = parts.at(-1);
  const classIndex = parts.findIndex((part, index) => {
    if (index === 0) return false;
    const prefix = parts.slice(0, index + 1).join(".");
    return notes[prefix]?.[0] === "class" || (index < parts.length - 1 && /^[A-Z]\w*[a-z]/.test(part));
  });
  if (kind === "module") return [parts[0] === "builtins" ? "import builtins" : "import " + name, null];
  if (parts[0] === "builtins") return ["", parts.length > 2 ? "value." + last : last];
  const methodOnClass = /^\(\s*\$?cls\b/.test(signature) || /(?:\.basis|\.fit|\.fromroots|\.identity)$/.test(name) && name.startsWith("numpy.polynomial.");
  if (kind === "method" && !methodOnClass || kind === "attribute" && classIndex > 0 && classIndex < parts.length - 1) {
    return ["", "value." + last];
  }
  let offset = classIndex > 0 ? classIndex : parts.length - 1;
  for (let i = 1; i < offset; i++) {
    const ancestor = notes[parts.slice(0, i + 1).join(".")]?.[0];
    if (ancestor && ancestor !== "module") offset = i;
  }
  const module = parts.slice(0, offset).join(".");
  const item = parts.slice(offset).join(".");
  if (name.startsWith("numpy.") && module === "numpy") return ["import numpy as np", "np." + item];
  if (name.startsWith("matplotlib.pyplot.")) return ["import matplotlib.pyplot as plt", "plt." + item];
  if (name.startsWith("imageio.v2.")) return ["import imageio.v2 as imageio", "imageio." + item];
  return [module ? "import " + module : "", name];
}

function beginnerCallPattern(name, kind, signature = "", notes) {
  const [importLine, access] = beginnerApiAccess(name, kind, notes, signature);
  if (!access) return importLine;
  const fields = splitParameterList(signature);
  let keywords = false;
  const argumentsToPass = [];
  for (const field of fields) {
    if (field === "*" || /^\*[^*]/.test(field)) keywords = true;
    const match = /^([a-zA-Z_]\w*)(?:\s*:[^=]+)?$/.exec(field);
    if (!match || /^(?:self|cls|module)$/.test(match[1])) continue;
    const parameter = match[1];
    argumentsToPass.push(keywords ? parameter + "=" + parameter + "_value" : parameter + "_value");
  }
  const separated = argumentsToPass.join(", ");
  const expression = kind === "attribute" ? access : access + "(" + (separated || (signature && !fields.length ? "" : "…")) + ")";
  return [importLine, access.startsWith("value.") ? "value = …  # " + name.split(".").at(-2) + " の値を用意" : "", expression].filter(Boolean).join("\n");
}

function beginnerPractice(kind, signature) {
  const field = splitParameterList(signature ?? "").find(token => /^[A-Za-z_]\w*(?:\s*:[^=]+)?\s*=/.test(token));
  if (kind === "module") return "読み込んだモジュール名の後にドットを書き、辞書で見つけた関数や値の名前を一つつなげます。";
  if (kind === "attribute") return "属性を持つ対象を用意し、属性の値を result に代入します。print(result) と print(type(result)) で、値の中身と型をそれぞれ確認します。";
  if (field) return field.split(/[=:]/)[0].trim() + " を省略した場合と指定した場合を比べます。入力を固定してこの指定だけを変更すると、結果のどこに効いたか追えます。";
  if (kind === "class") return "入力に小さな値を選んで一つ作ります。同じ作り方で入力を一つ変えたものをもう一つ作り、二つの値を表示して違いを確認します。";
  return "はじめに入力と期待する結果を紙に書き出します。同じ入力をコードで用意し、呼び出しの前後で入力や戻り値を表示して予想と比較します。";
}
