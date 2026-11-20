const numericApiPractice = Object.create(null);

numericApiPractice["numpy.arccosh"] = numericApiPractice["numpy.acosh"] = function (name) {
  const source = (values, writing) => [
    "import numpy as np",
    "values = " + values,
    writing ? "angles = [0.0, 0.0]  # 右側の仮の値を np." + name + " の呼び出しに置き換えます。" : "angles = np." + name + "(values)",
    "print(\"入力:\", values)",
    "print(\"求めた値:\", np.round(angles, 6).tolist())",
    "print(\"cosh で確認:\", np.round(np.cosh(angles), 6).tolist())"
  ].join("\n");
  const purpose = "双曲線余弦 cosh の値から、cosh に渡したときにその値になる0以上の数を逆算します。たとえば cosh(0) は1なので、逆算すると0です。";
  return {
    goal: "cosh の結果から入力を逆算し、元の値に戻ることを確かめる",
    intro: purpose + " cosh は正負が反対の数に同じ値を返すので、逆算では0以上の答えを選びます。コードでは NumPy を np と略し、np." + name + "(values) の括弧に逆算したい値を入れます。返された配列は angles に保存します。cosh で計算し直すと、丸め誤差の範囲内で元の入力に戻ります。round(…, 6) は表示を小数第6位までに整え、tolist() は配列を読みやすいリストに変えます。",
    task: "練習用コードには [1.0, 3.0] が入っています。angles = の右側に置いた仮の値を、np." + name + " で values を逆算する式に置き換えてください。実行すると「求めた値」は [0.0, 1.762747]、「cosh で確認」は [1.0, 3.0] になります。0.0 が変わらず、二番目の値だけが見本から変わる理由を、二つの入力を比べて確かめます。",
    hint: "angles = の右側に np." + name + "(values) を書きます。cosh は逆算結果を受け取り、元の値に戻るかを確かめる役目です。",
    example: source("[1.0, 2.0]", false),
    starter: source("[1.0, 3.0]", true),
    solution: source("[1.0, 3.0]", false),
    output: "入力: [1.0, 2.0]\n求めた値: [0.0, 1.316958]\ncosh で確認: [1.0, 2.0]",
    expected: "入力: [1.0, 3.0]\n求めた値: [0.0, 1.762747]\ncosh で確認: [1.0, 3.0]",
    purpose,
    inputs: [["x", "逆算したい数、またはその並びです。実数の答えが得られるのは x が1以上の場合です。x が1未満の実数では、通常は NaN が返ります。NaN は実数の答えがない位置を示します。"], ["out", "省略すると戻り値のための配列が新しく作られます。指定すると用意した配列へ書き込みます。"], ["where", "True の位置だけを計算する指定です。計算を飛ばした位置を保ちたいときは、値を入れた out も用意します。"]],
    result: "数を一つ渡すと値を一つ、数の並びを渡すと同じ形の配列を返します。実数の範囲では戻り値は0以上です。見本の 1.316958 は表示を丸めた値です。"
  };
};

function numericInputDisplay(source) {
  return source.replace(/np\.(nan|inf)\b/g, "$1");
}

function teachNumericVector(rows, formats = {}) {
  for (const [aliases, operation, input, output, practiceInput, practiceOutput, detail] of rows) {
    for (const name of aliases.split(" ")) {
      numericApiPractice["numpy." + name] = () => {
        const display = formats.rounded ? "np.round(result, 6).tolist()" : "result.tolist()";
        const source = (values, writing) => [
          "import numpy as np",
          "values = " + values,
          writing ? "# np." + name + "(values) の戻り値を result へ入れてください。" : "result = np." + name + "(values)",
          "print(\"入力:\", values)",
          "print(\"" + name + " の結果:\", " + display + ")"
        ].join("\n");
        const result = formats.result ?? "入力の各値に順番に処理を適用し、同じ位置に結果を並べた配列を返します。";
        return {
          goal: operation,
          intro: operation + " " + detail + " NumPy を np と略して読み込み、値の並びを np." + name + "(values) に渡します。結果は result に代入してから表示します。" + (formats.rounded ? " 表示は小数第6位までです。" : ""),
          task: "練習用コードの values は " + practiceInput + " です。np." + name + "(values) の戻り値を result に代入する行を書いてください。表示される結果の目安は " + practiceOutput + " です。入力の左から順に、どの値がどの結果になったかを対応させます。",
          hint: "result = の右側に np." + name + "(values) を書き、変数 result の名前は残します。" + (formats.rounded ? " round は表示のために丸め、tolist() は結果をリストとして読みやすくするために使います。" : " tolist() は結果を読みやすいリストに変える操作です。"),
          example: source(input, false), starter: source(practiceInput, true), solution: source(practiceInput, false),
          output: "入力: " + numericInputDisplay(input) + "\n" + name + " の結果: " + output,
          expected: "入力: " + numericInputDisplay(practiceInput) + "\n" + name + " の結果: " + practiceOutput,
          purpose: operation,
          inputs: [["x", detail]],
          result
        };
      };
    }
  }
}

function teachNumericPair(rows, rounded = false) {
  for (const [aliases, operation, first, second, output, practiceFirst, practiceSecond, practiceOutput, detail] of rows) {
    for (const name of aliases.split(" ")) {
      numericApiPractice["numpy." + name] = () => {
        const display = rounded ? "np.round(result, 6).tolist()" : "result.tolist()";
        const source = (left, right, writing) => [
          "import numpy as np",
          "left = " + left,
          "right = " + right,
          writing ? "# np." + name + "(left, right) の戻り値を result に入れてください。" : "result = np." + name + "(left, right)",
          "print(\"左の入力:\", left)",
          "print(\"右の入力:\", right)",
          "print(\"" + name + " の結果:\", " + display + ")"
        ].join("\n");
        return {
          goal: operation,
          intro: operation + " " + detail + " NumPy を np と略して読み込み、二つの並びを np." + name + "(left, right) の順に渡します。同じ位置の値を組にして処理します。" + (rounded ? " 表示は小数第6位までです。" : ""),
          task: "左が " + practiceFirst + "、右が " + practiceSecond + " のとき、np." + name + " の戻り値を result に代入してください。表示される結果の目安は " + practiceOutput + " です。先頭の結果を作った左と右の値を出力欄で確認します。",
          hint: "result = の右側で np." + name + "(left, right) を呼び出します。left と right を書く順番を確認します。tolist() で結果をリストにして表示します。",
          example: source(first, second, false), starter: source(practiceFirst, practiceSecond, true),
          solution: source(practiceFirst, practiceSecond, false),
          output: "左の入力: " + numericInputDisplay(first) + "\n右の入力: " + numericInputDisplay(second) + "\n" + name + " の結果: " + output,
          expected: "左の入力: " + numericInputDisplay(practiceFirst) + "\n右の入力: " + numericInputDisplay(practiceSecond) + "\n" + name + " の結果: " + practiceOutput,
          purpose: operation,
          inputs: [["x1, x2", detail]],
          result: "各位置の組を処理した結果が並びます。見本のように同じ長さのリストを二つ渡すと、その長さの配列が返ります。"
        };
      };
    }
  }
}

function getNumericApiPractice(name, kind) {
  return numericApiPractice[name]?.(name.split(".").at(-1), kind);
}

teachNumericVector([
  ["absolute", "各数の絶対値を求める", "[-3, 0, 4]", "[3, 0, 4]", "[-6, 0, 4]", "[6, 0, 4]", "絶対値は0からの距離です。x が負なら符号が取れ、0と正の数は同じ値になります。"],
  ["fabs", "実数の絶対値を小数として求める", "[-3.0, 0.0, 4.0]", "[3.0, 0.0, 4.0]", "[-6.0, 0.0, 4.0]", "[6.0, 0.0, 4.0]", "実数 x の0からの距離を求めます。複素数の絶対値には absolute を使います。"],
  ["negative", "数の符号を一つずつ反転する", "[-3, 0, 4]", "[3, 0, -4]", "[-6, 0, 4]", "[6, 0, -4]", "x を -x にします。負の数は正に、正の数は負になり、0は0です。"],
  ["positive", "数に単項プラスを付ける操作を確認する", "[-3, 0, 4]", "[-3, 0, 4]", "[-6, 0, 4]", "[-6, 0, 4]", "x に +x を適用します。実数の場合、符号も値も入力と同じです。"],
  ["square", "各数を自分自身に掛ける", "[-3, 0, 4]", "[9, 0, 16]", "[-6, 0, 4]", "[36, 0, 16]", "x の各要素について x × x を計算します。負の数も結果は0以上です。"],
  ["sign", "各数の符号を -1・0・1 で表す", "[-3, 0, 4]", "[-1, 0, 1]", "[6, 0, -4]", "[1, 0, -1]", "実数 x は、負なら -1、0なら0、正なら1になります。絶対値の大きさは判定に影響しません。"],
  ["signbit", "負の符号が付いた位置を見つける", "[-3.0, 0.0, 4.0]", "[True, False, False]", "[6.0, -0.0, -4.0]", "[False, True, True]", "x の記録上の符号を調べます。実数の -0.0 は0と等しく比較されますが、負の符号を持つので True です。"],
  ["logical_not", "True と False を位置ごとに反転する", "[True, False, True]", "[False, True, False]", "[True, False, False]", "[False, True, True]", "x が True の位置は False に、False の位置は True になります。"],
  ["isfinite", "計算に使える有限の位置を確認する", "[2.0, np.inf, np.nan]", "[True, False, False]", "[np.nan, -np.inf, 0.0]", "[False, False, True]", "x が正負の無限大や NaN 以外なら True です。NaN は欠測などを表す特別な値です。"],
  ["isinf", "正負いずれかの無限大がある位置を確認する", "[2.0, np.inf, np.nan]", "[False, True, False]", "[np.nan, -np.inf, 0.0]", "[False, True, False]", "x が np.inf または -np.inf なら True です。NaN は無限大ではありません。"],
  ["isnan", "欠測を表す NaN がある位置を確認する", "[2.0, np.inf, np.nan]", "[False, False, True]", "[np.nan, -np.inf, 0.0]", "[True, False, False]", "x の値が NaN の位置だけ True です。NaN を == で等しいか比較すると一致しないため、isnan で調べます。"],
  ["isneginf", "負の無限大がある位置を確認する", "[-np.inf, np.inf, np.nan]", "[True, False, False]", "[np.nan, -np.inf, 0.0]", "[False, True, False]", "x のうち -np.inf の位置だけ True です。有限の負の数は False です。"],
  ["isposinf", "正の無限大がある位置を確認する", "[-np.inf, np.inf, np.nan]", "[False, True, False]", "[np.nan, 0.0, np.inf]", "[False, False, True]", "x のうち np.inf の位置だけ True です。有限の正の数は False です。"],
  ["invert bitwise_invert", "整数のビットを反転する", "[0, 1, 2]", "[-1, -2, -3]", "[-1, 0, 5]", "[0, -1, -6]", "x の二進数の各桁の 0 と 1 を入れ替えます。ここで使う符号付き整数では結果は -(x + 1) です。"],
  ["bitwise_count", "整数を二進数で表したときの1の個数を数える", "[0, 3, 8]", "[0, 2, 1]", "[1, 7, 10]", "[1, 3, 2]", "x は整数です。たとえば 3 は二進数で 11 なので、1が2個あります。負の数なら数の絶対値のビットを数えます。"],
  ["ceil", "元の数以上になる最も近い整数へ切り上げる", "[2.4, -2.4, 0.0]", "[3.0, -2.0, 0.0]", "[2.8, -2.8, 3.0]", "[3.0, -2.0, 3.0]", "x を数直線の右へ動かし、最初に当たる整数を返します。整数の値はその位置に留まります。"],
  ["floor", "元の数以下になる最も近い整数へ切り下げる", "[2.4, -2.4, 0.0]", "[2.0, -3.0, 0.0]", "[2.8, -2.8, 3.0]", "[2.0, -3.0, 3.0]", "x を数直線の左へ動かし、最初に当たる整数を返します。負の数では、例えば -2.4 は -3 です。"],
  ["trunc fix", "小数部分を削って0に近い整数へ丸める", "[2.4, -2.4, 0.0]", "[2.0, -2.0, 0.0]", "[2.8, -2.8, 3.0]", "[2.0, -2.0, 3.0]", "x の整数部分を残します。正負のどちらも0に近づく向きなので、-2.8 は -2 になります。"],
  ["rint", "最も近い整数へ丸め、真ん中では偶数を選ぶ", "[2.4, 2.5, 3.5]", "[2.0, 2.0, 4.0]", "[-2.5, -3.5, 6.6]", "[-2.0, -4.0, 7.0]", "x がちょうど二つの整数の真ん中なら偶数を選びます。2.5 は2、3.5 は4です。"],
  ["reciprocal", "各数について 1 をその数で割る", "[2.0, 4.0]", "[0.5, 0.25]", "[2.0, 8.0]", "[0.5, 0.125]", "小数の逆数を求めるため x を小数で渡します。例えば 4.0 の逆数は 1 ÷ 4.0 の 0.25 です。"],
  ["sqrt", "二乗すると元の数になる0以上の数を求める", "[4.0, 9.0]", "[2.0, 3.0]", "[4.0, 25.0]", "[2.0, 5.0]", "例えば 3 × 3 = 9 なので x が9なら答えは3です。x が負の実数だと、通常は NaN が返ります。"],
  ["cbrt", "三乗すると元の数になる数を求める", "[-8.0, 27.0]", "[-2.0, 3.0]", "[-27.0, 64.0]", "[-3.0, 4.0]", "例えば (-2) × (-2) × (-2) = -8 だから、x が -8 なら答えは -2 です。立方根は負の数にも使えます。"],
  ["exp2", "各数を指数にして 2 のべき乗を計算する", "[0.0, 3.0]", "[1.0, 8.0]", "[0.0, -2.0]", "[1.0, 0.25]", "x が3なら 2 × 2 × 2、x が -2 なら 1 ÷ (2 × 2) です。x が0なら1です。"],
  ["log2", "2を何乗すれば元の数になるかを求める", "[1.0, 8.0]", "[0.0, 3.0]", "[1.0, 32.0]", "[0.0, 5.0]", "x は正の数です。2 を3乗すると8なので、x が8のときの答えは3です。"],
  ["log10", "10を何乗すれば元の数になるかを求める", "[1.0, 100.0]", "[0.0, 2.0]", "[1.0, 1000.0]", "[0.0, 3.0]", "x は正の数です。10 を2乗すると100なので、x が100のときの答えは2です。"],
]);

teachNumericVector([
  ["exp", "e を底として、各数を指数にした結果を求める", "[0.0, 1.0]", "[1.0, 2.718282]", "[0.0, 2.0]", "[1.0, 7.389056]", "e はおよそ 2.718282 の定数です。x が2なら e × e、0なら1です。"],
  ["expm1", "e のべき乗から1を引いた値を求める", "[0.0, 1.0]", "[0.0, 1.718282]", "[0.0, 2.0]", "[0.0, 6.389056]", "各 x について e の x 乗から1を引きます。x がとても小さいとき、e の x 乗を別に計算して1を引くより精度を保ちやすい関数です。"],
  ["log", "e を何乗すれば元の数になるかを求める", "[1.0, 2.0]", "[0.0, 0.693147]", "[1.0, 4.0]", "[0.0, 1.386294]", "実数の x は正の数を使います。e の0乗は1なので、x が1なら0で、x が大きくなると結果も大きくなります。"],
  ["log1p", "元の数に1を足した値の自然対数を求める", "[0.0, 1.0]", "[0.0, 0.693147]", "[0.0, 3.0]", "[0.0, 1.386294]", "x に1を足した値が正になるとき、e の何乗がその値になるか答えます。x が1なら log(2) と同じです。"],
  ["sin", "ラジアンで与えた角度の正弦を求める", "[0.0, 1.0]", "[0.0, 0.841471]", "[0.0, -1.0]", "[0.0, -0.841471]", "x はラジアンで表した角度です。角度 1.0 の符号だけを変えると、正弦の符号も反転します。"],
  ["cos", "ラジアンで与えた角度の余弦を求める", "[0.0, 1.0]", "[1.0, 0.540302]", "[0.0, -1.0]", "[1.0, 0.540302]", "x はラジアンで表した角度です。x が0なら1です。角度 1.0 でも -1.0 でも同じ値です。"],
  ["tan", "ラジアンで与えた角度の正接を求める", "[0.0, 0.5]", "[0.0, 0.546302]", "[0.0, -0.5]", "[0.0, -0.546302]", "x はラジアンで表した角度です。余弦が0にならない場所で、正弦を余弦で割った値が正接です。"],
  ["arcsin asin", "正弦が指定した値になる角度を逆算する", "[0.0, 1.0]", "[0.0, 1.570796]", "[0.0, -1.0]", "[0.0, -1.570796]", "実数 x は -1 から1の間を使います。返す角度はラジアンで、値1なら約1.570796ラジアン、つまり90度です。"],
  ["arccos acos", "余弦が指定した値になる角度を逆算する", "[1.0, 0.0]", "[0.0, 1.570796]", "[1.0, -1.0]", "[0.0, 3.141593]", "実数 x は -1 から1の間を使います。返す角度は0〜約3.141593ラジアンで、値 -1 なら180度です。"],
  ["arctan atan", "正接が指定した値になる角度を逆算する", "[0.0, 1.0]", "[0.0, 0.785398]", "[0.0, -1.0]", "[0.0, -0.785398]", "x に正接の値を渡します。値1なら45度に当たる約0.785398ラジアンを返します。"],
  ["sinh", "双曲線正弦を求め、入力と結果の符号を確かめる", "[0.0, 1.0]", "[0.0, 1.175201]", "[0.0, -1.0]", "[0.0, -1.175201]", "各 x について、e の x 乗から e の -x 乗を引いて2で割ります。x の符号を変えると結果も符号が反転します。"],
  ["cosh", "双曲線余弦を求め、正負の入力の結果を比べる", "[0.0, 1.0]", "[1.0, 1.543081]", "[0.0, -1.0]", "[1.0, 1.543081]", "各 x について、e の x 乗と e の -x 乗を足して2で割ります。x が0なら1です。x の符号を変えても結果は同じです。"],
  ["tanh", "双曲線正接を求め、正負の入力を比べる", "[0.0, 1.0]", "[0.0, 0.761594]", "[0.0, -1.0]", "[0.0, -0.761594]", "双曲線正弦を双曲線余弦で割った値です。有限の実数 x を入れると -1 より大きく1より小さい値になります。"],
  ["arcsinh asinh", "双曲線正弦が指定した値になる入力を逆算する", "[0.0, 1.0]", "[0.0, 0.881374]", "[0.0, -2.0]", "[0.0, -1.443635]", "x に sinh の結果を入れると、元の入力を返します。sinh は負の値も返すため、逆算にも負の実数を渡せます。"],
  ["arctanh atanh", "双曲線正接が指定した値になる入力を逆算する", "[0.0, 0.5]", "[0.0, 0.549306]", "[0.0, -0.5]", "[0.0, -0.549306]", "x に tanh の結果を入れると、元の入力を返します。有限の実数を求めるときは -1 より大きく1より小さい値を使います。"],
  ["degrees rad2deg", "ラジアンで表した角度を度に直す", "[0.0, 1.0]", "[0.0, 57.29578]", "[0.0, 2.0]", "[0.0, 114.591559]", "x はラジアンの角度です。π ラジアンが180度なので、各 x を180倍して円周率で割ります。"],
  ["radians deg2rad", "度で表した角度をラジアンに直す", "[0.0, 90.0]", "[0.0, 1.570796]", "[0.0, 180.0]", "[0.0, 3.141593]", "x は度の角度です。180度が π ラジアンなので、各 x に円周率を掛けて180で割ります。"],
  ["sinc", "0とそれ以外で sinc が返す値を確かめる", "[0.0, 1.0]", "[1.0, 0.0]", "[0.0, 0.5]", "[1.0, 0.63662]", "x が0でなければ sin(πx) を πx で割ります。x が0の場所には、0に近づけたときの値1を返します。"],
], {rounded: true});

teachNumericPair([
  ["add", "二つの並びを同じ位置ごとに足す", "[2, 5]", "[3, 4]", "[5, 9]", "[2, 5]", "[6, -2]", "[8, 3]", "先頭は左の先頭と右の先頭を足し、二番目は両方の二番目を足します。"],
  ["subtract", "二つの並びを同じ位置ごとに引く", "[2, 5]", "[3, 4]", "[-1, 1]", "[2, 5]", "[6, -2]", "[-4, 7]", "各位置で、左から右を引きます。順番を入れ替えると、差の符号が逆になります。"],
  ["multiply", "二つの並びを同じ位置ごとに掛ける", "[2, 5]", "[3, 4]", "[6, 20]", "[2, 5]", "[6, -2]", "[12, -10]", "先頭は左2と右3の積6、二番目は左5と右4の積20です。"],
  ["divide true_divide", "左の数を右の数で割り、小数の商を求める", "[7, 5]", "[2, 4]", "[3.5, 1.25]", "[7, 5]", "[4, 2]", "[1.75, 2.5]", "各位置で、左が割られる数、右が割る数です。整数を渡してもこの例の戻り値は小数になります。"],
  ["floor_divide", "割った結果を下の整数まで切り下げる", "[7, -7]", "[2, 2]", "[3, -4]", "[9, -9]", "[4, 4]", "[2, -3]", "7 ÷ 2 は3.5なので3、-7 ÷ 2 は -3.5 なのでそれ以下の最大の整数 -4 です。"],
  ["remainder mod", "割る数と同じ符号を持つ余りを求める", "[7, -7]", "[2, 2]", "[1, 1]", "[9, -9]", "[4, 4]", "[1, 3]", "余りの符号は右の数に従います。たとえば -7 = (-4) × 2 + 1 なので余りは1です。"],
  ["fmod", "割られる数の符号を保った余りを求める", "[7, -7]", "[2, 2]", "[1, -1]", "[9, -9]", "[4, 4]", "[1, -1]", "余りの符号は左の数に従います。たとえば -7 = (-3) × 2 + (-1) なので余りは -1 です。"],
  ["power pow", "位置ごとに左の数を右の数で指定した回数だけ掛ける", "[2, 3]", "[3, 2]", "[8, 9]", "[2, 3]", "[4, 0]", "[16, 1]", "左は底、右は指数です。3を0乗すると1になります。整数の底と指数で負の指数を使うとエラーになります。"],
  ["float_power", "整数を渡しても小数を扱えるべき乗を求める", "[2, 4]", "[-1, 2]", "[0.5, 16.0]", "[2, 4]", "[-2, -1]", "[0.25, 0.25]", "左は底、右は指数です。2 の -1 乗は逆数 1 ÷ 2 です。この関数は整数入力を小数を扱える型へ変換します。"],
  ["gcd", "各組の最大公約数を求める", "[12, 15]", "[18, 10]", "[6, 5]", "[8, 21]", "[12, 14]", "[4, 7]", "最大公約数は、左右の整数を両方とも割り切れる最大の正の整数です。12 と18なら6です。"],
  ["lcm", "各組の最小公倍数を求める", "[4, 6]", "[6, 8]", "[12, 24]", "[4, 7]", "[10, 3]", "[20, 21]", "最小公倍数は、左右どちらの数でも割り切れる最小の正の整数です。4 と6の倍数が最初に重なるのは12です。"],
  ["equal", "値が等しい位置に True を付ける", "[2, 5]", "[2, 4]", "[True, False]", "[2, 5]", "[6, 5]", "[False, True]", "対応する二つの値が等しければ True、違えば False です。"],
  ["not_equal", "値が異なる位置に True を付ける", "[2, 5]", "[2, 4]", "[False, True]", "[2, 5]", "[6, 5]", "[True, False]", "対応する二つの値が違えば True、等しければ False です。"],
  ["less", "左の値が右より小さい位置を見つける", "[1, 2, 3]", "[2, 2, 2]", "[True, False, False]", "[1, 2, 3]", "[1, 3, 2]", "[False, True, False]", "同じ値は小さいとは言えないので、二つが等しい位置は False です。"],
  ["less_equal", "左の値が右以下である位置を見つける", "[1, 2, 3]", "[2, 2, 2]", "[True, True, False]", "[1, 2, 3]", "[1, 3, 2]", "[True, True, False]", "左が小さい場合と、左右が等しい場合の両方を True にします。"],
  ["greater", "左の値が右より大きい位置を見つける", "[1, 2, 3]", "[2, 2, 2]", "[False, False, True]", "[1, 2, 3]", "[1, 3, 2]", "[False, False, True]", "左より右が小さい組だけを True にします。左右が等しい組は False です。"],
  ["greater_equal", "左の値が右以上である位置を見つける", "[1, 2, 3]", "[2, 2, 2]", "[False, True, True]", "[1, 2, 3]", "[1, 3, 2]", "[True, False, True]", "左が大きい場合と、左右が等しい場合の両方を True にします。"],
  ["logical_and", "二つの条件がそろった位置だけを選ぶ", "[True, False, True]", "[True, True, False]", "[True, False, False]", "[True, False, True]", "[False, True, True]", "[False, False, True]", "各位置で、左右どちらも True の場合だけ結果が True です。"],
  ["logical_or", "一つ以上の条件が当てはまった位置を選ぶ", "[True, False, True]", "[True, False, False]", "[True, False, True]", "[True, False, True]", "[False, True, True]", "[True, True, True]", "各位置で、左か右のどちらか一方でも True なら、結果も True です。"],
  ["logical_xor", "二つの条件の片方だけが当てはまった位置を選ぶ", "[True, False, True]", "[True, False, False]", "[False, False, True]", "[True, False, True]", "[False, True, True]", "[True, True, False]", "左右が異なる位置だけを True にします。左右が両方 True の位置も False です。"],
  ["bitwise_and", "二つの整数のビットで、両方が1の桁を残す", "[6, 5]", "[3, 2]", "[2, 0]", "[6, 5]", "[5, 7]", "[4, 5]", "6 は二進数の 110、3 は 011 です。共通して1の桁を残すと 010 となり、答えは2です。"],
  ["bitwise_or", "二つの整数のビットで、少なくとも一方が1の桁を残す", "[6, 5]", "[3, 2]", "[7, 7]", "[6, 5]", "[5, 7]", "[7, 7]", "6 は二進数の 110、3 は 011 です。どちらかが1の桁を残すと 111 となり、答えは7です。"],
  ["bitwise_xor", "二つの整数のビットで、片方だけが1の桁を残す", "[6, 5]", "[3, 2]", "[5, 7]", "[6, 5]", "[5, 7]", "[3, 2]", "6 は二進数の 110、3 は 011 です。片方だけが1の桁を残すと 101 となり、答えは5です。"],
  ["left_shift bitwise_left_shift", "整数の二進数の桁を左へ移す", "[3, 5]", "[1, 2]", "[6, 20]", "[3, 5]", "[2, 1]", "[12, 10]", "左が元の整数、右が動かす桁数です。例えば二進数の 11 を左へ1桁動かして 110 にすると、3は6になります。"],
  ["right_shift bitwise_right_shift", "整数の二進数の桁を右へ移す", "[12, 10]", "[1, 2]", "[6, 2]", "[12, 10]", "[2, 1]", "[3, 5]", "左が元の整数、右が動かす桁数です。正の整数を1桁右へ動かすと2で割って端数を捨てた値です。"],
  ["maximum", "各位置で大きい値を選び、欠測も残す", "[4.0, np.nan]", "[2.0, 7.0]", "[4.0, nan]", "[4.0, 7.0]", "[9.0, np.nan]", "[9.0, nan]", "各組から大きい値を選びます。一方が NaN なら、結果も欠測を表す NaN です。"],
  ["minimum", "各位置で小さい値を選び、欠測も残す", "[4.0, np.nan]", "[2.0, 7.0]", "[2.0, nan]", "[4.0, 7.0]", "[9.0, np.nan]", "[4.0, nan]", "各組から小さい値を選びます。一方が NaN なら、結果も欠測を表す NaN です。"],
  ["fmax", "欠測を避けて各位置の大きい値を選ぶ", "[4.0, np.nan]", "[2.0, 7.0]", "[4.0, 7.0]", "[4.0, np.nan]", "[np.nan, np.nan]", "[4.0, nan]", "片方だけが NaN の位置では数の側を使います。両側が NaN なら結果も NaN です。"],
  ["fmin", "欠測を避けて各位置の小さい値を選ぶ", "[4.0, np.nan]", "[2.0, 7.0]", "[2.0, 7.0]", "[4.0, np.nan]", "[np.nan, np.nan]", "[4.0, nan]", "片方だけが NaN の位置では数の側を使います。両側が NaN なら結果も NaN です。"],
  ["copysign", "左の数の大きさに右の数の符号を付ける", "[-4.0, 3.0]", "[2.0, -1.0]", "[4.0, -3.0]", "[-4.0, 3.0]", "[-0.0, 0.0]", "[-4.0, 3.0]", "左は大きさを提供します。右は数の符号だけを提供し、-0.0 の負の符号も結果に反映します。"],
  ["heaviside", "負・0・正で結果が切り替わる階段関数を使う", "[-2.0, 0.0, 3.0]", "[0.5, 0.5, 0.5]", "[0.0, 0.5, 1.0]", "[-2.0, 0.0, 3.0]", "[0.25, 0.25, 0.25]", "[0.0, 0.25, 1.0]", "左が負なら0、正なら1です。左がちょうど0のときだけ右の値を使います。"],
  ["hypot", "二つの辺から直角三角形の斜辺を求める", "[3.0, 5.0]", "[4.0, 12.0]", "[5.0, 13.0]", "[6.0, 8.0]", "[8.0, 15.0]", "[10.0, 17.0]", "左右の二つを直角を挟む辺の長さとして受け取ります。左右の二乗を足し、平方根を取ると斜辺の長さです。"],
  ["ldexp", "左の数を2のべき乗で伸縮する", "[0.5, 0.75]", "[2, 3]", "[2.0, 6.0]", "[0.5, 0.75]", "[-1, 2]", "[0.25, 3.0]", "左が元の値、右が2の指数です。右が2なら左を4倍、右が -1 なら左を半分にします。"],
  ["logaddexp2", "2のべき乗を足した結果を2の指数として求める", "[0.0, 3.0]", "[0.0, 3.0]", "[1.0, 4.0]", "[2.0, -1.0]", "[2.0, -1.0]", "[3.0, 0.0]", "左と右を2の指数として使います。2の3乗は8で、8と8を足した16は2の4乗です。"],
  ["nextafter", "指定した方向で直隣に表現できる小数を求める", "[1.0, 1.0]", "[2.0, 0.0]", "[1.0000000000000002, 0.9999999999999999]", "[1.0, 1.0]", "[0.0, 2.0]", "[0.9999999999999999, 1.0000000000000002]", "左が出発点、右の数は進む方向を表します。右が左より大きいと一つ大きい値、右が小さいと一つ小さい値を返します。"],
]);

teachNumericPair([
  ["arctan2 atan2", "横と縦の成分から、点が向いている角度を求める", "[1.0, 1.0]", "[1.0, -1.0]", "[0.785398, 2.356194]", "[-1.0, -1.0]", "[1.0, -1.0]", "[-0.785398, -2.356194]", "左の引数が縦成分 y、右が横成分 x です。x の符号も使うため、(x, y) が (1, 1) なら45度、(-1, 1) なら135度のラジアン値です。"],
  ["logaddexp", "e のべき乗を足した値を、e の指数として求める", "[0.0, 1.0]", "[0.0, 1.0]", "[0.693147, 1.693147]", "[0.0, 2.0]", "[0.0, 2.0]", "[0.693147, 2.693147]", "左と右を e の指数として使い、二つのべき乗を足して自然対数を取ります。左右とも0なら e の0乗である1を二つ足し、log(2) になります。"],
], true);

function teachNumericCase(names, definition) {
  for (const qualified of names.split(" ")) {
    numericApiPractice["numpy." + qualified] = () => {
      const expression = definition.expression.replaceAll("$api", "np." + qualified);
      const make = (values, writing) => [
        "import numpy as np",
        ...values.split("\n"),
        writing ? "# この下で " + qualified + " を使い、戻り値を result に入れてください。" : "result = " + expression,
        definition.display ?? "print(\"結果:\", result.tolist())"
      ].join("\n");
      return {
        goal: definition.goal,
        intro: definition.intro + " NumPy を np と略して読み込みます。" + (definition.displayNote ?? " tolist() は配列をリストにして表示するための操作です。"),
        task: definition.task,
        hint: "result = " + expression + " と書きます。" + (definition.hint ?? ""),
        example: make(definition.exampleValues, false),
        starter: make(definition.practiceValues, true),
        solution: make(definition.practiceValues, false),
        output: definition.output,
        expected: definition.expected,
        purpose: definition.goal,
        inputs: definition.inputs,
        result: definition.result
      };
    };
  }
}

teachNumericCase("divmod", {
  goal: "割り算の商と余りを一緒に求める",
  intro: "各位置で left を right で割ります。商は小数部分を下の整数に切り下げた値です。余りは、元の数から「商 × 割る数」を引いて求めます。7 = 3 × 2 + 1 のとき、商は3、余りは1です。",
  task: "9 と -9 をそれぞれ4で割り、商と余りを一度の np.divmod 呼び出しで求めてください。商は [2, -3]、余りは [1, 3] です。-9 が (-3) × 4 + 3 と表せることも確認します。",
  exampleValues: "left = [7, -7]\nright = [2, 2]",
  practiceValues: "left = [9, -9]\nright = [4, 4]",
  expression: "$api(left, right)",
  display: "quotients, remainders = result\nprint(\"商:\", quotients.tolist())\nprint(\"余り:\", remainders.tolist())",
  displayNote: " 戻り値の組を二つの名前に分け、tolist() で読みやすいリストにして表示します。",
  output: "商: [3, -4]\n余り: [1, 1]",
  expected: "商: [2, -3]\n余り: [1, 3]",
  inputs: [["x1", "割られる数です。"], ["x2", "割る数です。各位置の相手になります。"]],
  result: "商の配列と余りの配列を、この順に組にして返します。"
});

teachNumericCase("modf", {
  goal: "実数を小数部分と整数部分の二つに分ける",
  intro: "3.25 は3.0と0.25に分かれます。負の数では両方に負の符号が残るため、-3.25 は -3.0 と -0.25 に分かれます。",
  task: "[2.5, -1.75] を np.modf に渡し、小数部分 [0.5, -0.75] と整数部分 [2.0, -1.0] が別々に表示されるようにしてください。",
  exampleValues: "values = [3.25, -3.25]",
  practiceValues: "values = [2.5, -1.75]",
  expression: "$api(values)",
  display: "fractions, whole = result\nprint(\"小数部分:\", fractions.tolist())\nprint(\"整数部分:\", whole.tolist())",
  displayNote: " 戻り値の最初が小数部分、二番目が整数部分です。二つの名前で順に受け取り、tolist() で表示します。",
  output: "小数部分: [0.25, -0.25]\n整数部分: [3.0, -3.0]",
  expected: "小数部分: [0.5, -0.75]\n整数部分: [2.0, -1.0]",
  inputs: [["x", "整数部分と小数部分に分けたい実数を渡します。"]],
  result: "小数部分の配列と整数部分の配列を、この順に組にして返します。"
});

teachNumericCase("frexp", {
  goal: "実数を、基準となる値と2の指数に分ける",
  intro: "例えば8.0は 0.5 × 2の4乗 と表せます。frexp は、この 0.5 と 4 を取り出します。有限の0以外の値で、先頭の値の絶対値は0.5以上1未満になります。",
  task: "[4.0, 0.75] を np.frexp に渡して、基準となる値 [0.5, 0.75] と指数 [3, 0] を確認してください。0.75 を 2の0乗で掛けても 0.75 のままです。",
  exampleValues: "values = [8.0, 0.5]",
  practiceValues: "values = [4.0, 0.75]",
  expression: "$api(values)",
  display: "mantissas, powers = result\nprint(\"基準となる値:\", mantissas.tolist())\nprint(\"2 の指数:\", powers.tolist())",
  displayNote: " 最初の配列と二番目の配列を別の名前で受け取り、tolist() で表示します。",
  output: "基準となる値: [0.5, 0.5]\n2 の指数: [4, 0]",
  expected: "基準となる値: [0.5, 0.75]\n2 の指数: [3, 0]",
  inputs: [["x", "2のべき乗との積として表したい数です。"]],
  result: "元の数を表す基準値の配列と、2の指数の整数配列を返します。"
});

teachNumericCase("conj conjugate", {
  goal: "複素数の虚数部分の符号を反転する",
  intro: "複素数 2+3j は、実数部分が2、虚数部分が3の数です。共役を取ると虚数部分の符号だけが反転し、2-3j になります。Python では虚数単位を j と書きます。",
  task: "[1-2j, 4+1j] に共役を適用してください。結果は [(1+2j), (4-1j)] です。表示の丸括弧は、一つずつの複素数を囲んでいます。",
  exampleValues: "values = [2+3j, 1-4j]",
  practiceValues: "values = [1-2j, 4+1j]",
  expression: "$api(values)",
  output: "結果: [(2-3j), (1+4j)]",
  expected: "結果: [(1+2j), (4-1j)]",
  inputs: [["x", "元の複素数、または複素数を並べた配列です。"]],
  result: "実数部分をそのまま残し、虚数部分の符号を反転した複素数を各位置に返します。"
});

teachNumericCase("around round", {
  goal: "丸める小数の桁を指定する",
  intro: "decimals=1 は小数第1位までを残す指定、decimals=2 は第2位までを残す指定です。2.34 を第1位までにすると2.3になります。",
  task: "練習用コードの values は [2.346, -7.124]、decimals は2です。両方を渡し、結果 [2.35, -7.12] を得てください。",
  exampleValues: "values = [2.34, -7.16]\nplaces = 1",
  practiceValues: "values = [2.346, -7.124]\nplaces = 2",
  expression: "$api(values, decimals=places)",
  output: "結果: [2.3, -7.2]",
  expected: "結果: [2.35, -7.12]",
  inputs: [["a", "丸めたい値です。"], ["decimals", "残す小数の桁数です。0なら整数の位置まで、負なら10の位など小数点より左で丸めます。"], ["out", "省略すると新しい結果が返ります。指定すると用意した配列へ書き込みます。"]],
  result: "各位置で丸めた値を、入力と同じ形の配列で返します。計算結果は小数を近似して格納します。"
});

teachNumericCase("matmul linalg.matmul", {
  goal: "左の行と右の列を組み合わせて行列の積を求める",
  intro: "行列は縦横に数が並ぶ表です。左の行 [1, 2] と右の列 [2, 1] を組み合わせると、同じ位置を掛けて足した 1 × 2 + 2 × 1 = 4 になります。左の列の数と右の行の数をそろえます。",
  task: "左の行が [2, 3] と [4, 5]、右の列が [1, 2] のときの積を result に入れてください。結果は [[8], [14]] です。先頭の8は 2 × 1 + 3 × 2 で確かめます。",
  exampleValues: "left = [[1, 2], [3, 4]]\nright = [[2], [1]]",
  practiceValues: "left = [[2, 3], [4, 5]]\nright = [[1], [2]]",
  expression: "$api(left, right)",
  output: "結果: [[4], [10]]",
  expected: "結果: [[8], [14]]",
  inputs: [["x1", "左の行列です。"], ["x2", "右の行列です。左の列数と同じ数の行が必要です。"]],
  result: "左の行数と右の列数を持つ配列です。見本では縦2行、横1列です。"
});

teachNumericCase("inner", {
  goal: "二つの並びの同じ位置を掛け、合計する",
  intro: "長さが同じ一次元の二つの並びで、対応する値同士の積を足します。見本では 1 × 3 + 2 × 4 = 11 です。",
  task: "[2, 5] と [4, 3] の内積を求めてください。2 × 4 + 5 × 3 = 23 が表示されれば成功です。",
  exampleValues: "left = [1, 2]\nright = [3, 4]",
  practiceValues: "left = [2, 5]\nright = [4, 3]",
  expression: "$api(left, right)",
  display: "print(\"内積:\", result)",
  displayNote: "",
  output: "内積: 11",
  expected: "内積: 23",
  inputs: [["a, b", "内積を取る二つの並びです。最後の軸の長さをそろえます。"]],
  result: "一次元同士なら、対応する積を合計した数を一つ返します。"
});

teachNumericCase("outer linalg.outer", {
  goal: "二つの並びから全組み合わせの積を表にする",
  intro: "左の値を一つ取るごとに、右の値すべてと掛けた結果を同じ行に並べます。見本の先頭行は、左の2に右の3と5を掛けた [6, 10] です。",
  task: "並び [2, 4] と [1, 3, 5] の全組み合わせの積を result に入れてください。答えは [[2, 6, 10], [4, 12, 20]] です。",
  exampleValues: "left = [2, 4]\nright = [3, 5]",
  practiceValues: "left = [2, 4]\nright = [1, 3, 5]",
  expression: "$api(left, right)",
  output: "結果: [[6, 10], [12, 20]]",
  expected: "結果: [[2, 6, 10], [4, 12, 20]]",
  inputs: [["a, b", "全組み合わせを作る二つの一次元の並びです。"]],
  result: "左の要素数を行数、右の要素数を列数とする二次元配列を返します。"
});

teachNumericCase("trace linalg.trace", {
  goal: "行列の左上から右下に並ぶ値だけを足す",
  intro: "行と列の番号が同じ位置を主対角線と呼びます。見本では左上の2と右下の7を足すので答えは9です。",
  task: "行列 [[3, 8], [5, 4]] の主対角線の合計を求めてください。8と5は対角線の外です。結果は 3 + 4 = 7 です。",
  exampleValues: "matrix = [[2, 5], [3, 7]]",
  practiceValues: "matrix = [[3, 8], [5, 4]]",
  expression: "$api(matrix)",
  display: "print(\"対角線の合計:\", result)",
  displayNote: "",
  output: "対角線の合計: 9",
  expected: "対角線の合計: 7",
  inputs: [["a, x", "行と列で値が並ぶ行列です。"], ["offset", "対角線をずらすときに指定します。省略すると主対角線を使います。"]],
  result: "二次元配列では、対角線にある要素を足した数を一つ返します。"
});

function teachNumericMatrix(rows) {
  for (const [names, goal, detail, exampleMatrix, exampleResult, practiceMatrix, practiceResult, result, display] of rows) {
    const labeled = "print(\"結果:\", " + (display ?? "result.tolist()") + ")";
    teachNumericCase(names, {
      goal,
      intro: "matrix は、行ごとに値を並べた二次元配列です。" + detail,
      task: "練習用コードの行列 " + practiceMatrix + " を使って result を計算してください。出力の目安は " + practiceResult + " です。" + result,
      exampleValues: "matrix = np.array(" + exampleMatrix + ")",
      practiceValues: "matrix = np.array(" + practiceMatrix + ")",
      expression: "$api(matrix)",
      display: labeled,
      output: "結果: " + exampleResult,
      expected: "結果: " + practiceResult,
      inputs: [["a / x", detail]],
      result
    });
  }
}

teachNumericMatrix([
  ["diagonal linalg.diagonal", "表の対角線にある値だけを取り出す", "左上から右下へ、行番号と列番号が同じ値を順に選びます。offset を指定すると、対角線の位置をずらせます。", "[[2, 5], [3, 7]]", "[2, 7]", "[[4, 7], [6, 3]]", "[4, 3]", "見本では左上と右下を取り出した一次元配列が返ります。"],
  ["matrix_transpose linalg.matrix_transpose", "行と列を入れ替え、縦横の形を交換する", "入力の最後の二つの軸を入れ替えます。二次元配列では、先頭の行を出力の先頭列に、その次の行を次の列にします。", "[[1, 2, 3], [4, 5, 6]]", "[[1, 4], [2, 5], [3, 6]]", "[[2, 4, 8], [1, 3, 9]]", "[[2, 1], [4, 3], [8, 9]]", "2行3列の表を渡すと、3行2列の配列が返ります。"],
  ["linalg.det", "2行2列の行列式を求める", "2行2列のときは「左上 × 右下 − 右上 × 左下」です。見本なら 2 × 5 − 1 × 3 = 7 です。", "[[2, 1], [3, 5]]", "7.0", "[[3, 2], [1, 4]]", "10.0", "行列式は数を一つ返します。この例の出力では round で小数第6位までに整えます。", "round(float(result), 6)"],
  ["linalg.inv", "掛けると単位行列になる逆行列を求める", "単位行列は対角が1、それ以外が0で、掛けても元の配列を変えません。逆行列が存在するとき、元の行列と逆行列を掛けると単位行列になります。", "[[2.0, 0.0], [0.0, 4.0]]", "[[0.5, 0.0], [0.0, 0.25]]", "[[4.0, 0.0], [0.0, 2.0]]", "[[0.25, 0.0], [0.0, 0.5]]", "元と同じ2行2列です。対角線だけに値があるこの例では、それぞれの値で1を割った値が対応する場所に入ります。"],
  ["linalg.pinv", "列が一つの行列を使って疑似逆行列を計算する", "疑似逆行列は、普通の逆行列を持たない縦長や横長の配列にも定義されます。見本の行列では列が一つしかないので、対応する結果は行が一つになります。", "[[1.0], [0.0]]", "[[1.0, 0.0]]", "[[2.0], [0.0]]", "[[0.5, 0.0]]", "入力が2行1列なので、結果は1行2列です。"],
  ["linalg.cholesky", "対称な行列を、下三角行列から組み立てる形に分ける", "左下と右上が同じで、任意のゼロ以外のベクトルに対する二次形式が正になる行列を使います。返る下三角行列 L を L の転置と掛けると元に戻ります。", "[[4.0, 2.0], [2.0, 2.0]]", "[[2.0, 0.0], [1.0, 1.0]]", "[[9.0, 3.0], [3.0, 2.0]]", "[[3.0, 0.0], [1.0, 1.0]]", "右上が0の下三角行列です。練習では右下が 1 × 1 + 1 × 1 = 2 になることを掛け算で確認できます。"],
  ["linalg.cond", "対角線の値から、行列が変化にどれほど敏感かを求める", "既定の設定では、行列の伸び縮みのうち最も大きい倍率と最も小さい倍率の比を求めます。この対角行列では各対角線の絶対値が二つの倍率です。", "[[4.0, 0.0], [0.0, 2.0]]", "2.0", "[[8.0, 0.0], [0.0, 2.0]]", "4.0", "この例では条件数を表す小数が返ります。8 ÷ 2 = 4 で、見本より倍率の差が大きくなります。", "float(result)"],
  ["linalg.matrix_rank", "独立な行がいくつあるか計算する", "二行目が一行目の倍だけなら、新しく加わる情報はないのでランクは1です。二行が互いの倍にならない独立な方向なら、2になります。", "[[1, 2], [2, 4]]", "1", "[[1, 0], [0, 1]]", "2", "入力に含まれる独立な方向の数を、整数で返します。", "int(result)"],
  ["linalg.matrix_norm", "行列の中にある数の大きさを一つにまとめる", "既定では、全ての要素を二乗して足し、最後に平方根を取ります。3と4があり、ほかの数が0なら、3² + 4² = 25 なので5です。", "[[3.0, 4.0], [0.0, 0.0]]", "5.0", "[[5.0, 12.0], [0.0, 0.0]]", "13.0", "この例では配列全体の大きさを小数で一つ返します。", "float(result)"],
  ["linalg.svdvals", "行列が伸び縮みさせる倍率を大きい順に取り出す", "特異値は0以上の値で、行列がある方向の長さを何倍にするかを表します。対角線だけに値がある見本なら、それぞれの対角の絶対値です。", "[[-3.0, 0.0], [0.0, 2.0]]", "[3.0, 2.0]", "[[2.0, 0.0], [0.0, -6.0]]", "[6.0, 2.0]", "特異値を大きい順に並べた一次元配列を返します。表示のため小数第6位まで丸めます。", "np.round(result, 6).tolist()"],
  ["linalg.eigvals", "行列を掛けても向きの軸が変わらない方向の倍率を求める", "その倍率を固有値と呼びます。この例の対角行列では、横と縦の方向がそのまま保たれ、対角線の値が倍率です。見本の倍率は実数なので、real で実数部分を取り、sort で並べ替えて表示します。", "[[3.0, 0.0], [0.0, 2.0]]", "[2.0, 3.0]", "[[6.0, 0.0], [0.0, -1.0]]", "[-1.0, 6.0]", "固有値の配列を返します。負の固有値ではその軸の向きが反転します。入力によっては複素数の固有値が返ります。", "np.sort(result.real).tolist()"],
  ["linalg.eigvalsh", "実対称行列の固有値を小さい順に取得する", "右上と左下が等しい行列が実対称行列です。この関数は実対称行列や、複素数の共役を取った転置が元と一致する行列に使います。例では対角線の値が固有値です。", "[[3.0, 0.0], [0.0, 2.0]]", "[2.0, 3.0]", "[[6.0, 0.0], [0.0, -1.0]]", "[-1.0, 6.0]", "固有値を小さい順に並べた実数の配列です。"],
]);

teachNumericCase("linalg.vector_norm linalg.norm", {
  goal: "横と縦の成分から原点までの距離を求める",
  intro: "ベクトルは向きや大きさの成分を並べた値です。既定の長さは、各成分を二乗して足した数の平方根です。3と4なら 3² + 4² = 25 なので長さは5です。",
  task: "練習用コードの [5.0, 12.0] に対して長さを求めてください。5² + 12² = 169 なので、13.0 が結果です。",
  exampleValues: "vector = [3.0, 4.0]",
  practiceValues: "vector = [5.0, 12.0]",
  expression: "$api(vector)",
  display: "print(\"長さ:\", float(result))",
  displayNote: " float は表示する値をPythonの小数に変えます。",
  output: "長さ: 5.0",
  expected: "長さ: 13.0",
  inputs: [["x", "長さを測る成分の並びです。"], ["ord", "長さの測り方を指定します。省略すると、一次元の例では通常のユークリッド距離を使います。"]],
  result: "一次元入力では全体の長さを一つ返します。"
});

teachNumericCase("linalg.solve", {
  goal: "二つの式を同時に満たす x と y を求める",
  intro: "二つの式 x + y = 5 と x − y = 1 を、一行ずつ係数だけ並べて coefficients に入れます。右辺の5と1は totals に入れます。戻り値の一番目が x、二番目が y です。",
  task: "練習用コードは x + y = 9 と x − y = 3 です。np.linalg.solve の戻り値を result に代入し、x と y が [6.0, 3.0] になるようにしてください。6 + 3 = 9、6 − 3 = 3 を確認します。",
  exampleValues: "coefficients = [[1, 1], [1, -1]]\ntotals = [5, 1]",
  practiceValues: "coefficients = [[1, 1], [1, -1]]\ntotals = [9, 3]",
  expression: "$api(coefficients, totals)",
  output: "結果: [3.0, 2.0]",
  expected: "結果: [6.0, 3.0]",
  inputs: [["a", "式ごとに左辺の係数を並べた正方行列です。解が一つに決まる組を使います。"], ["b", "それぞれの式の右辺の値を、係数の行と同じ順で並べます。"]],
  result: "最初の列の変数、次の列の変数という順で、元の連立方程式を同時に満たす値を返します。"
});

teachNumericCase("linalg.matrix_power", {
  goal: "同じ行列を指定回数だけ行列として掛ける",
  intro: "matrix を2乗すると、matrix と matrix を行列の積でつなぎます。この見本では左上と右下の1が固定され、右上の1が毎回足されて右上が2になります。",
  task: "練習用コードの times は3です。matrix の3乗を result に入れてください。右上が3になり、結果は [[1, 3], [0, 1]] です。",
  exampleValues: "matrix = [[1, 1], [0, 1]]\ntimes = 2",
  practiceValues: "matrix = [[1, 1], [0, 1]]\ntimes = 3",
  expression: "$api(matrix, times)",
  output: "結果: [[1, 2], [0, 1]]",
  expected: "結果: [[1, 3], [0, 1]]",
  inputs: [["a", "行と列の数が同じ行列です。"], ["n", "指数です。0は単位行列、負の指数は逆行列がある場合に使えます。"]],
  result: "同じ大きさの行列を返します。この例では行列として掛けるたび、右上が増えます。"
});

teachNumericCase("linalg.slogdet", {
  goal: "行列式を符号と絶対値の自然対数に分ける",
  intro: "対角線だけに値がある行列では、対角線の値の積が行列式です。見本は -2 × 3 = -6 です。符号は -1、絶対値の自然対数は log(6) になります。大きすぎる積や小さすぎる積を直接表さずに扱えます。",
  task: "[[2.0, 0.0], [0.0, 4.0]] の符号と対数を求めてください。符号は1.0、対数は2.079442です。見本では行列式が負、練習では正のため、符号が変わります。",
  exampleValues: "matrix = [[-2.0, 0.0], [0.0, 3.0]]",
  practiceValues: "matrix = [[2.0, 0.0], [0.0, 4.0]]",
  expression: "$api(matrix)",
  display: "sign, log_abs = result\nprint(\"符号:\", float(sign))\nprint(\"絶対値の自然対数:\", round(float(log_abs), 6))",
  displayNote: " 戻り値を sign と log_abs に分け、小数第6位までに丸めて表示します。",
  output: "符号: -1.0\n絶対値の自然対数: 1.791759",
  expected: "符号: 1.0\n絶対値の自然対数: 2.079442",
  inputs: [["a", "行列式を計算する正方行列です。"]],
  result: "符号と、行列式の絶対値の自然対数を組にして返します。"
});

teachNumericCase("cross linalg.cross", {
  goal: "三次元の二つの向きに垂直な向きを求める",
  intro: "3個の数を x、y、z の各成分として並べます。x方向 [1, 0, 0] と y方向 [0, 1, 0] の順で外積を取ると、z方向 [0, 0, 1] を向きます。順番を入れ替えると向きが反対になります。",
  task: "練習用の left は y方向、right は x方向です。外積を求め、結果が反対向きの [0, 0, -1] になることを確かめてください。",
  exampleValues: "left = np.array([1, 0, 0])\nright = np.array([0, 1, 0])",
  practiceValues: "left = np.array([0, 1, 0])\nright = np.array([1, 0, 0])",
  expression: "$api(left, right)",
  output: "結果: [0, 0, 1]",
  expected: "結果: [0, 0, -1]",
  inputs: [["a, b / x1, x2", "x、y、z の3成分を持つ二つのベクトルです。順番によって結果の向きが変わります。"]],
  result: "元の二方向に垂直な3成分の配列です。"
});

teachNumericCase("linalg.lstsq", {
  goal: "観測点の傾向を表す直線の傾きと切片を求める",
  intro: "観測した x と y に対し、y = 傾き × x + 切片 を当てはめます。coefficients の各行には x と1を入れ、観測した y は readings に並べます。最小二乗法は、各観測と直線の差を二乗して足した値が最小になる直線を選びます。",
  task: "x が0、1、2のとき y が2、5、8だったとします。練習用コードで当てはめ、傾き3.0、切片2.0となるようにしてください。x が1なら 3 × 1 + 2 = 5 です。",
  exampleValues: "coefficients = [[0, 1], [1, 1], [2, 1]]\nreadings = [1, 3, 5]",
  practiceValues: "coefficients = [[0, 1], [1, 1], [2, 1]]\nreadings = [2, 5, 8]",
  expression: "$api(coefficients, readings, rcond=None)",
  display: "line, residuals, rank, singular_values = result\nprint(\"傾きと切片:\", np.round(line, 6).tolist())",
  displayNote: " 戻り値を四つの名前に分け、最初の傾きと切片だけを表示します。",
  output: "傾きと切片: [2.0, 1.0]",
  expected: "傾きと切片: [3.0, 2.0]",
  inputs: [["a", "係数を行ごとに並べた行列です。"], ["b", "観測した値です。"], ["rcond", "極端に小さい特異値を0として扱う基準です。ここでは None で既定の値を使います。"]],
  result: "推定値、残差平方和、行列のランク、特異値の四つを返します。"
});

for (const [functionName, symmetric] of [["eig", false], ["eigh", true]]) {
  teachNumericCase("linalg." + functionName, {
    goal: "行列が特定の向きのベクトルを何倍にするか確かめる",
    intro: "行列をベクトルに掛けたときに向きの軸が変わらず、ある数を掛けただけの結果になることがあります。その向きが固有ベクトル、「何倍」が固有値です。今回の対角行列では、横向きと縦向きがそのまま伸び縮みします。" + (symmetric ? " eigh は右上と左下が等しい実対称行列などに使います。" : " eig は対称でない正方行列にも使えます。"),
    task: "練習用コードの行列 [[5.0, 0.0], [0.0, 2.0]] に固有値と固有ベクトルを求める処理を書いてください。倍率は小さい順に [2.0, 5.0]、固有ベクトルは二列、倍率で計算した結果との一致は True です。",
    exampleValues: "matrix = np.array([[3.0, 0.0], [0.0, 2.0]])",
    practiceValues: "matrix = np.array([[5.0, 0.0], [0.0, 2.0]])",
    expression: "$api(matrix)",
    display: "scales, directions = result\nprint(\"倍率:\", np.sort(scales.real).tolist())\nprint(\"固有ベクトルの列数:\", directions.shape[1])\nprint(\"倍率で計算した結果と一致:\", np.allclose(matrix @ directions, directions * scales))",
    displayNote: " 戻り値を倍率と固有ベクトルに分けます。この例の倍率は実数なので、表示では real で実数部分を使います。shape[1] は列数です。@ は行列の積、* はここでは列を対応する倍率で伸び縮みさせます。allclose は丸め誤差を許して二つの配列が近いかを調べます。",
    output: "倍率: [2.0, 3.0]\n固有ベクトルの列数: 2\n倍率で計算した結果と一致: True",
    expected: "倍率: [2.0, 5.0]\n固有ベクトルの列数: 2\n倍率で計算した結果と一致: True",
    inputs: [["a", symmetric ? "実対称行列、または複素数の共役を取った転置が元と一致する行列です。" : "固有値と固有ベクトルを求める正方行列です。"]],
    result: "固有値の配列と、対応する固有ベクトルを列に並べた配列を返します。"
  });
}

teachNumericCase("linalg.qr", {
  goal: "行列を二つに分け、掛けて元に戻ることを確かめる",
  intro: "qr は行列を Q と R の積に分けます。この例では Q の列は互いに垂直で長さ1、R は左下が0です。たとえば Q を転置して Q と掛けると、同じ方向だけ1になる単位行列が得られます。",
  task: "練習用の [[4.0, 1.0], [0.0, 2.0]] を Q と R に分けてください。Q と R の積は [[4.0, 1.0], [0.0, 2.0]] に戻り、Q の列を組にして計算すると [[1.0, 0.0], [0.0, 1.0]] になります。",
  exampleValues: "matrix = np.array([[2.0, 3.0], [0.0, 5.0]])",
  practiceValues: "matrix = np.array([[4.0, 1.0], [0.0, 2.0]])",
  expression: "$api(matrix)",
  display: "q, r = result\nprint(\"Q と R の積:\", np.round(q @ r, 6).tolist())\nprint(\"Q の列同士の内積:\", np.round(q.T @ q, 6).tolist())",
  displayNote: " @ は行列の積、T は行と列を入れ替えた配列です。round は値を表示用に丸めます。",
  output: "Q と R の積: [[2.0, 3.0], [0.0, 5.0]]\nQ の列同士の内積: [[1.0, 0.0], [0.0, 1.0]]",
  expected: "Q と R の積: [[4.0, 1.0], [0.0, 2.0]]\nQ の列同士の内積: [[1.0, 0.0], [0.0, 1.0]]",
  inputs: [["a", "二つの行列へ分けたい元の配列です。"], ["mode", "返す行列の大きさや、どの行列を返すかを選びます。この例は既定の reduced です。"]],
  result: "Q と R を返します。同じ元の行列になる別の符号の組もあるため、各要素の値より積で確かめます。"
});

teachNumericCase("linalg.svd", {
  goal: "行列を方向と伸び縮みの倍率に分け、元へ組み立てる",
  intro: "特異値分解は、行列の作用を向きの変更、伸び縮み、もう一度の向きの変更という組に分けます。三つの戻り値のうち二番目が、大きい順の倍率です。",
  task: "練習では [[5.0, 0.0], [0.0, 1.0]] を分解してください。倍率は [5.0, 1.0] です。三つを組み立て直すと元に戻るので「元に戻る」は True になります。",
  exampleValues: "matrix = np.array([[4.0, 0.0], [0.0, 2.0]])",
  practiceValues: "matrix = np.array([[5.0, 0.0], [0.0, 1.0]])",
  expression: "$api(matrix, full_matrices=False)",
  display: "u, scales, vh = result\nprint(\"倍率:\", scales.tolist())\nprint(\"元に戻る:\", np.allclose(u @ np.diag(scales) @ vh, matrix))",
  displayNote: " diag は倍率を対角線に並べた行列を作ります。@ で行列を掛け、allclose で値がほぼ同じか調べます。",
  output: "倍率: [4.0, 2.0]\n元に戻る: True",
  expected: "倍率: [5.0, 1.0]\n元に戻る: True",
  inputs: [["a", "分解する行列です。"], ["full_matrices", "False なら元の行列の復元に必要な大きさに合わせます。"], ["compute_uv", "False なら倍率だけを返します。"]],
  result: "通常は方向の行列 u、倍率の配列 scales、もう一方の方向の行列 vh の順で返します。"
});

teachNumericCase("tensordot linalg.tensordot", {
  goal: "二つの表で指定した軸の位置同士を掛けて足す",
  intro: "axes=1 は、左の最後の軸と右の最初の軸を対応させて、それぞれの積を合計する指定です。この二次元の例では、左の行と右の列を選んで掛けて足します。",
  task: "左 [[2, 3], [4, 5]] と右 [[1], [2]] を axes=1 で計算してください。結果は [[8], [14]] です。先頭の8を 2 × 1 + 3 × 2 で確かめます。",
  exampleValues: "left = np.array([[1, 2], [3, 4]])\nright = np.array([[2], [1]])",
  practiceValues: "left = np.array([[2, 3], [4, 5]])\nright = np.array([[1], [2]])",
  expression: "$api(left, right, axes=1)",
  output: "結果: [[4], [10]]",
  expected: "結果: [[8], [14]]",
  inputs: [["a, b / x1, x2", "二つの配列です。合計する軸の長さをそろえます。"], ["axes", "合計する軸を指定します。整数1なら、左の最後の軸と右の最初の軸を対応させます。"]],
  result: "対応させて合計した軸が取り除かれ、他の軸は結果に残ります。"
});

teachNumericCase("linalg.multi_dot", {
  goal: "三つの行列を順番に掛ける",
  intro: "行列の積では順番が重要です。multi_dot は与えられた順番を保ち、途中の計算が少なくなる括弧の付け方を選びます。ここでは先頭の形が1行2列、真ん中が2行2列、末尾が2行1列です。",
  task: "練習では真ん中の [[3, 0], [0, 2]] で各成分を変換し、三つの積を求めてください。横に [1, 2] を置き、真ん中を掛けると [3, 4]、最後の列 [1, 1] と掛けると7です。",
  exampleValues: "parts = [[[1, 2]], [[2, 0], [0, 2]], [[1], [1]]]",
  practiceValues: "parts = [[[1, 2]], [[3, 0], [0, 2]], [[1], [1]]]",
  expression: "$api(parts)",
  output: "結果: [[6]]",
  expected: "結果: [[7]]",
  inputs: [["arrays", "掛ける行列の並びです。左から右へ、接する軸の長さをそろえます。"]],
  result: "この例では最初の行数1と、最後の列数1を持つ、1行1列の配列を返します。"
});

teachNumericCase("vecdot linalg.vecdot", {
  goal: "二つの表の行を対応させ、行ごとに内積を求める",
  intro: "行ごとに、同じ列の値を掛けて合計します。例えば左の第一行 [1, 2] と右の第一行 [3, 4] なら、1 × 3 + 2 × 4 = 11 です。",
  task: "左の各行 [2, 5]、[1, 3] と、右の各行 [4, 3]、[2, 1] の内積を求めてください。答えは [23, 5] です。",
  exampleValues: "left = np.array([[1, 2], [3, 4]])\nright = np.array([[3, 4], [1, 2]])",
  practiceValues: "left = np.array([[2, 5], [1, 3]])\nright = np.array([[4, 3], [2, 1]])",
  expression: "$api(left, right)",
  output: "結果: [11, 11]",
  expected: "結果: [23, 5]",
  inputs: [["x1, x2", "対応するベクトルを並べた配列です。既定では最後の軸で積と和を計算します。"], ["axis", "各ベクトルの成分が並ぶ軸を指定します。"]],
  result: "各行に対し内積を一つずつ返します。複素数の場合は左を共役にしてから掛けます。"
});

const randomArgumentOrder = {
  uniform: "low high", normal: "loc scale", binomial: "n p", poisson: "lam", exponential: "scale",
  beta: "a b", gamma: "shape scale", standard_gamma: "shape", standard_t: "df", chisquare: "df", f: "dfnum dfden",
  geometric: "p", negative_binomial: "n p", hypergeometric: "ngood nbad nsample",
  lognormal: "mean sigma", laplace: "loc scale", logistic: "loc scale", gumbel: "loc scale", logseries: "p",
  pareto: "a", power: "a", rayleigh: "scale", triangular: "left mode right", wald: "mean scale",
  weibull: "a", zipf: "a", noncentral_chisquare: "df nonc", noncentral_f: "dfnum dfden nonc",
  vonmises: "mu kappa", choice: "candidates", integers: "low high", randint: "low high",
  multinomial: "n pvals", dirichlet: "alpha", multivariate_normal: "mean cov", multivariate_hypergeometric: "colors nsample"
};

function teachRandomSamples(method, setup, namespaces = ["", "RandomState", "Generator"]) {
  const {goal, setting, changed, check, condition, arguments: argumentHelp, elements = 1, sampleCount = 2, exerciseCount = 3} = setup;
  const names = randomArgumentOrder[method]?.split(" ") ?? [];
  const assignments = values => {
    if (!names.length) return [];
    return [names.join(", ") + " = " + (names.length === 1 ? values.slice(1, -2) : values)];
  };
  for (const owner of namespaces) {
    const access = owner ? "rng." : "np.random.";
    const initialize = owner === "Generator" ? "rng = np.random.default_rng(42)" : owner === "RandomState" ?
      "rng = np.random.RandomState(42)" : "np.random.seed(42)";
    const rootName = "numpy.random." + (owner ? owner + "." : "") + method;
    const expression = count => access + method + "(" + [...names, "size=" + count].join(", ") + ")";
    const displayCheck = check.replaceAll("$result", "result").replace(/parameters\[(\d+)\]/g, (_, index) => names[index]);
    const make = (parameters, count, writing) => [
      "import numpy as np",
      initialize,
      ...assignments(parameters),
      writing ? "# " + count + " 件分を抽出して result に代入します。" : "result = " + expression(count),
      "print(\"配列の形:\", result.shape)",
      "print(\"" + condition + ":\", bool(" + displayCheck + "))",
      "print(\"抽出した値:\", np.round(result, 4).tolist())"
    ].join("\n");
    const shape = count => elements > 1 ? "(" + count + ", " + elements + ")" : "(" + count + ",)";
    numericApiPractice[rootName] = () => ({
      goal,
      intro: goal + " " + argumentHelp + " NumPy を np と略し、初期値42で乱数を作る順番を固定しています。size は抽出する件数、shape は配列の縦横の長さなどを表します。round と tolist は抽出した値を小数第4位までのリストとして表示するために使います。True は確かめた条件を満たしたことを示します。",
      task: (names.length ? "練習用コードに入っている " + names.join("、") + " を使います。" : "") + "size=" + exerciseCount + " を指定して抽出し、result に入れてください。「配列の形」が " + shape(exerciseCount) + "、「" + condition + "」が True になることを確かめます。出力の最下行で、実際に選ばれた値を確認できます。",
      hint: "result = " + expression(exerciseCount) + " と書きます。size が変わると何件分を受け取るかが変わります。",
      example: make(setting, sampleCount, false),
      starter: make(changed, exerciseCount, true),
      solution: make(changed, exerciseCount, false),
      observation: "配列の形: " + shape(sampleCount) + "\n" + condition + ": True\n「抽出した値」に初期値42から作られた数が並びます。",
      expected: "配列の形: " + shape(exerciseCount) + "\n" + condition + ": True\n「抽出した値」に " + exerciseCount + " 件分の値が並びます。",
      purpose: goal,
      inputs: [...(names.length ? [[names.join(", "), argumentHelp]] : []), ["size", "抽出する件数です。"]],
      result: elements > 1 ? "抽出一件につき " + elements + " 個の値を1行に並べた配列を返します。" : "抽出一件につき一つの値の、指定件数分の配列を返します。"
    });
  }
}

const randomSampleDefinitions = [
  ["uniform", "指定した下限から上限まで等しく起こりやすい小数を抽出する", "(2.0, 5.0)", "(4.0, 6.0)", "np.all(($result >= parameters[0]) & ($result < parameters[1]))", "指定した範囲内", "一番目は下限 low、二番目は上限 high です。基本範囲は下限を含み、上限を含みません。丸めの影響で上限と等しい値が出る場合があります。"],
  ["normal", "平均の周りに値が集まりやすい正規分布から抽出する", "(10.0, 0.0)", "(25.0, 0.0)", "np.all($result == parameters[0])", "全件が指定した平均と等しい", "一番目は平均 loc、二番目は標準偏差 scale です。標準偏差はばらつきの大きさです。0にしたこの見本では全件が平均そのものです。"],
  ["binomial", "同じ試行を決まった回数行い、成功回数を抽出する", "(4, 1.0)", "(6, 1.0)", "np.all($result == parameters[0])", "全試行が成功した結果", "一番目は試行回数 n、二番目は一回が成功する確率 p です。p が1なら必ず成功するので、成功数は n に等しくなります。"],
  ["poisson", "一定の時間や面積に起きる件数を抽出する", "(0.0,)", "(4.0,)", "np.all($result >= 0)", "全件0以上", "lam は1区間あたりの平均発生件数です。平均が0なら必ず0で、正の値を指定すると0以上の件数が出ます。"],
  ["exponential", "一定の割合で起きる出来事の待ち時間を抽出する", "(1.0,)", "(3.0,)", "np.all($result >= 0)", "待ち時間は全件0以上", "scale は平均の待ち時間です。3.0 と指定すると平均3の待ち時間から抽出します。数件だけの平均は3と一致する必要はありません。"],
  ["beta", "0と1の間の値を、偏りを指定して抽出する", "(2.0, 5.0)", "(5.0, 2.0)", "np.all(($result >= 0) & ($result <= 1))", "全件が0から1の範囲内", "a と b は0より大きい形の設定です。a が b より小さいと0側、大きいと1側に平均が寄ります。"],
  ["gamma", "0以上の値の分布から、形と尺度を決めて抽出する", "(2.0, 1.0)", "(2.0, 3.0)", "np.all($result >= 0)", "全件0以上", "shape は分布の形、scale は値の大きさの尺度です。shape が同じなら scale が大きいほど全体の値の尺度も大きくなります。"],
  ["standard_gamma", "尺度が1のガンマ分布から値を抽出する", "(1.0,)", "(3.0,)", "np.all($result >= 0)", "全件0以上", "shape は分布の形を決める数です。尺度は1に固定され、shape を大きくすると平均が大きくなります。"],
  ["standard_exponential", "平均1の指数分布から待ち時間の例を抽出する", "()", "()", "np.all($result >= 0)", "待ち時間は全件0以上", "この例では分布の設定はありません。件数だけ指定します。平均1は多数の抽出をまとめたときの目安です。"],
  ["standard_normal", "平均0、標準偏差1の正規分布から抽出する", "()", "()", "np.all(np.isfinite($result))", "全件が有限の数", "この例では分布の設定はありません。件数だけ指定します。正負の値が出ます。"],
  ["standard_cauchy", "中心0のコーシー分布から大きな外れもあり得る値を抽出する", "()", "()", "np.all(np.isfinite($result))", "この抽出は全件有限", "この例では分布の設定はありません。件数だけ指定します。コーシー分布は両端に大きな値が出やすく、通常の意味では平均が定義されません。"],
  ["standard_t", "自由度を指定して t 分布から値を抽出する", "(3.0,)", "(10.0,)", "np.all(np.isfinite($result))", "この抽出は全件有限", "df は自由度です。値が小さいと中心から遠い値が出やすく、大きくすると標準正規分布に近づきます。"],
  ["chisquare", "正規分布の値を二乗して足すときの範囲を確認する", "(2.0,)", "(5.0,)", "np.all($result >= 0)", "全件0以上", "df は自由度です。整数なら、標準正規分布の値を二乗して何個足し合わせるかに当たります。"],
  ["f", "二つの二乗和を使う F 分布から比の例を抽出する", "(5.0, 7.0)", "(8.0, 9.0)", "np.all($result >= 0)", "全件0以上", "dfnum が分子の自由度、dfden が分母の自由度です。どちらも正の値を設定します。"],
  ["geometric", "初めて成功するまで何回かかるかを抽出する", "(1.0,)", "(0.25,)", "np.all($result >= 1)", "全件が1回以上", "p は一回の成功確率です。p が1なら1回目で必ず成功します。p を小さくすると、成功まで試す回数が増えやすくなります。"],
  ["negative_binomial", "指定した回数の成功に達するまでの失敗回数を抽出する", "(2, 1.0)", "(3, 0.25)", "np.all($result >= 0)", "全件が0回以上", "n が達したい成功数、p が一回の成功確率です。p が1なら失敗がないため結果は0です。"],
  ["hypergeometric", "当たりと外れの箱から、戻さず引いたときの当たり数を抽出する", "(4, 2, 3)", "(6, 2, 4)", "np.all(($result >= 0) & ($result <= parameters[2]))", "当たり数が引いた玉の個数以下", "ngood は当たりの玉数、nbad は外れの玉数、nsample は引く玉数です。一度引いた玉を戻さない条件です。"],
  ["lognormal", "対数で見たときに正規分布になる正の値を抽出する", "(1.0, 0.0)", "(2.0, 0.0)", "np.all($result > 0)", "全件が正の数", "mean と sigma は、元の正規分布の平均と標準偏差です。sigma が0なら、元の正規分布の値が mean になり、結果は e の mean 乗にそろいます。"],
  ["laplace", "中心からの距離とともに確率が下がる値を抽出する", "(0.0, 1.0)", "(3.0, 0.5)", "np.all(np.isfinite($result))", "この抽出は全件有限", "loc は山の中心、scale は山の広がりです。中心を変えると山全体が移動します。"],
  ["logistic", "中心と広がりを指定したロジスティック分布から抽出する", "(0.0, 1.0)", "(3.0, 0.5)", "np.all(np.isfinite($result))", "この抽出は全件有限", "loc は中心、scale は中心からの広がりを決めます。loc を増やすと同じ初期値での抽出値全体も増えます。"],
  ["gumbel", "最大値などを表すガンベル分布から抽出する", "(0.0, 1.0)", "(3.0, 0.5)", "np.all(np.isfinite($result))", "この抽出は全件有限", "loc は最も密度が高い位置、scale は広がりです。最大値の分布を近似するときなどに使われます。"],
  ["logseries", "1以上の整数が出る対数級数分布を使う", "(0.3,)", "(0.8,)", "np.all($result >= 1)", "全件が1以上", "p は0と1の間の形の設定です。p が1に近いほど、大きな整数が出やすくなります。"],
  ["pareto", "0以上の値を取り、ごく大きな値も出る分布から抽出する", "(2.0,)", "(4.0,)", "np.all($result >= 0)", "全件0以上", "a は分布の形を決めます。小さくすると大きな値が出やすくなります。NumPy が返すのは原点が0のパレートII型です。"],
  ["power", "0から1に収まるべき乗分布の値を抽出する", "(1.0,)", "(4.0,)", "np.all(($result >= 0) & ($result <= 1))", "全件が0から1の範囲内", "a は形を決める正の数です。1なら一様分布で、1より大きいと1の近くが出やすくなります。"],
  ["rayleigh", "二つの直交成分を組み合わせた大きさの例を抽出する", "(1.0,)", "(3.0,)", "np.all($result >= 0)", "全件0以上", "scale は、各成分に対応する値の大きさの尺度です。距離や大きさを表すので、結果は負になりません。"],
  ["triangular", "指定した範囲の中で、山の位置に近い値を抽出する", "(0.0, 2.0, 4.0)", "(1.0, 6.0, 9.0)", "np.all(($result >= parameters[0]) & ($result <= parameters[2]))", "全件が下限と上限の間", "left が下限、mode が山の頂点、right が上限です。指定順は下限、頂点、上限です。"],
  ["wald", "正の待ち時間などを表す逆ガウス分布から抽出する", "(2.0, 1.0)", "(4.0, 2.0)", "np.all($result > 0)", "全件が正の数", "mean は平均、scale は分布の形を決める正の数です。"],
  ["weibull", "ばらつきの形を指定して、寿命のモデルなどに使う値を抽出する", "(1.0,)", "(3.0,)", "np.all($result >= 0)", "全件0以上", "a は形の設定です。この関数の尺度は1です。寿命の単位や大きさを変えるときは、必要な尺度を結果に掛けます。"],
  ["zipf", "1以上の順位を、小さい順位が出やすい分布から抽出する", "(2.0,)", "(4.0,)", "np.all($result >= 1)", "全件が1以上", "a は1より大きい数です。a が大きくなると1などの小さい順位が出やすくなります。"],
  ["noncentral_chisquare", "中心をずらした正規分布の値を二乗して足した量を抽出する", "(3.0, 0.0)", "(3.0, 2.0)", "np.all($result >= 0)", "全件0以上", "df は自由度、nonc は中心のずれの大きさを表す非心度です。非心度0では通常のカイ二乗分布に一致します。"],
  ["noncentral_f", "分子に中心のずれを含めた F 分布から抽出する", "(5.0, 7.0, 0.0)", "(5.0, 7.0, 2.0)", "np.all($result >= 0)", "比は全件0以上", "分子の自由度 dfnum、分母の自由度 dfden、分子の非心度 nonc の順です。nonc が0なら通常の F 分布です。"],
  ["vonmises", "円の上で中心の向きの周りに集まる角度を抽出する", "(0.0, 1.0)", "(1.0, 5.0)", "np.all(($result >= -np.pi) & ($result <= np.pi))", "全件が -π から π の間", "mu は中心の角度、kappa は集中の強さです。角度はラジアンで、πラジアンは180度です。"],
  ["choice", "候補の中から値を選ぶ", "([10, 20, 30],)", "([6, 8, 9],)", "np.all(np.isin($result, parameters[0]))", "候補の中の値だけを抽出", "最初の引数は候補の並びです。既定では一度選んだ値も再び選べます。replace=False なら同じ位置を二度選びません。"],
];
for (const [method, goal, setting, changed, check, condition, argumentHelp] of randomSampleDefinitions) {
  teachRandomSamples(method, {goal, setting, changed, check, condition, arguments: argumentHelp});
}

teachRandomSamples("integers", {
  goal: "小さい端を含み、大きい端を含まない範囲で整数を抽出する",
  setting: "(2, 5)", changed: "(4, 7)", check: "np.all(($result >= parameters[0]) & ($result < parameters[1]))",
  condition: "全件が指定した範囲内",
  arguments: "low が含む下限、high が含まない上限です。上限も含めたい場合は endpoint=True を指定します。"
}, ["Generator"]);
teachRandomSamples("randint", {
  goal: "指定した範囲で整数を抽出する",
  setting: "(2, 5)", changed: "(4, 7)", check: "np.all(($result >= parameters[0]) & ($result < parameters[1]))",
  condition: "全件が指定した範囲内",
  arguments: "low が含む下限、high が含まない上限です。上限7のときは、結果に7は含まれません。"
}, ["", "RandomState"]);

teachRandomSamples("multinomial", {
  goal: "一つずつ分類された結果を、種類別の件数にまとめる",
  setting: "(4, [1.0, 0.0])", changed: "(6, [0.0, 1.0])", check: "np.all($result.sum(axis=1) == parameters[0])",
  condition: "どの行でも二種類の件数の合計は試行回数",
  arguments: "n が試行回数、pvals は分類ごとの確率です。各行が独立した試行一組の件数です。sum(axis=1) で一行の件数を足します。",
  elements: 2
});
teachRandomSamples("dirichlet", {
  goal: "何種類かの割合が合計1になる組を抽出する",
  setting: "([2.0, 2.0],)", changed: "([2.0, 5.0],)", check: "np.allclose($result.sum(axis=1), 1.0)",
  condition: "各行の割合を足すと1",
  arguments: "alpha は各種類そのものの正の形の設定です。大きい値の種類に、割合が多く配分される傾向があります。sum(axis=1) で行を足し、allclose で丸め誤差を許して比較します。",
  elements: 2
});
teachRandomSamples("multivariate_normal", {
  goal: "複数の値を、平均の組と互いのばらつきの関係を指定して抽出する",
  setting: "([1.0, 2.0], [[0.0, 0.0], [0.0, 0.0]])", changed: "([3.0, 4.0], [[0.0, 0.0], [0.0, 0.0]])",
  check: "np.allclose($result, parameters[0])", condition: "ばらつきが0なので各行が指定した平均と一致",
  arguments: "mean は一件分の平均の組、cov は分散と共分散の表です。全て0の表を使うと、ばらつきがなく毎回 mean と同じ組になります。allclose で丸め誤差を許して比較します。",
  elements: 2
});
teachRandomSamples("multivariate_hypergeometric", {
  goal: "二種類の玉を戻さず取り、種類ごとの個数を抽出する",
  setting: "([4, 2], 3)", changed: "([6, 5], 4)", check: "np.all($result.sum(axis=1) == parameters[1])",
  condition: "各行の合計が引いた玉数",
  arguments: "colors は種類ごとに箱へ入れた玉数です。nsample が引く個数です。一度引いた玉を戻しません。sum(axis=1) で行ごとの個数を足せます。",
  elements: 2
}, ["Generator"]);

for (const [method, owners] of [
  ["random", ["", "Generator"]],
  ["random_sample", ["", "RandomState"]],
  ["sample", [""]],
  ["ranf", [""]]
]) {
  teachRandomSamples(method, {
    goal: "0以上1未満で同じように起こりやすい小数を抽出する",
    setting: "()", changed: "()", check: "np.all(($result >= 0) & ($result < 1))",
    condition: "全件が0以上1未満", arguments: "数の範囲は0以上1未満です。この例で指定するのは抽出件数です。"
  }, owners);
}

function teachNumericArrayOperations(rows) {
  for (const [names, goal, detail, exampleValues, practiceValues, expression, first, second, result] of rows) {
    teachNumericCase(names, {
      goal,
      intro: detail,
      task: "練習用コードで " + practiceValues.replaceAll("\n", "、") + " を使って計算し、戻り値を result に入れてください。「結果」が " + second + " になれば成功です。",
      exampleValues,
      practiceValues,
      expression,
      output: "結果: " + first,
      expected: "結果: " + second,
      result
    });
  }
}

teachNumericArrayOperations([
  ["amax max", "並び全体で一番大きい値を求める", "values に観測値を並べます。最大の値そのものを返します。位置を知りたい場合は argmax を使えます。", "values = [3, 7, 4]", "values = [2, 6, 9]", "$api(values)", "7", "9", "値の並びから一番大きい数を返します。"],
  ["amin min", "並び全体で一番小さい値を求める", "values に観測値を並べます。最小の値そのものを返します。位置を知りたい場合は argmin を使えます。", "values = [3, 7, 4]", "values = [8, 6, 9]", "$api(values)", "3", "6", "値の並びから一番小さい数を返します。"],
  ["nanmax", "欠測を除外して一番大きい観測値を選ぶ", "np.nan を欠測の目印として使います。nanmax は目印を集計から除き、残った値だけを比べます。", "values = [3.0, np.nan, 4.0]", "values = [8.0, 6.0, np.nan]", "$api(values)", "4.0", "8.0", "欠測でない値の中から最大を返します。全件が欠測の場合は NaN と警告が出ます。"],
  ["nanmin", "欠測を除外して一番小さい観測値を選ぶ", "np.nan を欠測の目印として使います。nanmin はその位置を集計から除きます。", "values = [3.0, np.nan, 4.0]", "values = [8.0, 6.0, np.nan]", "$api(values)", "3.0", "6.0", "欠測でない値の中から最小を返します。全件が欠測の場合は NaN と警告が出ます。"],
  ["nansum", "欠測を除外した合計を求める", "np.nan を含む並びで、有効な値だけを足します。見本では 3 + 4 = 7 です。", "values = [3.0, np.nan, 4.0]", "values = [8.0, 6.0, np.nan]", "$api(values)", "7.0", "14.0", "足した値を返します。全件が欠測のとき既定の合計は0です。"],
  ["nanprod", "欠測を除外して残りの数を掛ける", "np.nan を含む並びで、有効な値だけを掛けます。見本では 3 × 4 = 12 です。", "values = [3.0, np.nan, 4.0]", "values = [8.0, 6.0, np.nan]", "$api(values)", "12.0", "48.0", "掛けた値を返します。全件が欠測の場合、既定では掛け算の出発点である1です。"],
  ["nanargmax", "欠測を除外して一番大きい値の位置を探す", "Python では位置を0から数えます。欠測を飛ばして探しますが、返される番号は飛ばす前の元の並びでの位置です。", "values = [3.0, np.nan, 4.0]", "values = [np.nan, 8.0, 6.0]", "$api(values)", "2", "1", "有効な最大値の元の位置を整数で返します。全件が欠測の場合はエラーです。"],
  ["nanargmin", "欠測を除外して一番小さい値の位置を探す", "Python では位置を0から数えます。欠測を飛ばして探しますが、返される番号は飛ばす前の元の並びでの位置です。", "values = [3.0, np.nan, 4.0]", "values = [np.nan, 8.0, 6.0]", "$api(values)", "0", "2", "有効な最小値の元の位置を整数で返します。全件が欠測の場合はエラーです。"],
  ["cumprod", "先頭からその場所までの積を残す", "入力を左から読み、現在の値を前までの積に掛けます。見本の [2, 3, 4] なら、2、2×3、2×3×4 の順です。", "values = [2, 3, 4]", "values = [2, 5, 3]", "$api(values)", "[2, 6, 24]", "[2, 10, 30]", "途中の積を含み、入力の並びと同じ個数を返します。"],
  ["nancumprod", "欠測の場所では手前までの積を維持する", "np.nan を掛け算の1のように扱います。欠測の手前も後ろも一つの積として扱います。", "values = [2.0, np.nan, 4.0]", "values = [3.0, np.nan, 5.0]", "$api(values)", "[2.0, 2.0, 8.0]", "[3.0, 3.0, 15.0]", "各位置の手前までを含めた積の配列です。"],
  ["nancumsum", "欠測の場所では手前までの合計を維持する", "np.nan を足し算の0のように扱い、各位置でそれまでの合計を計算します。", "values = [2.0, np.nan, 4.0]", "values = [3.0, np.nan, 5.0]", "$api(values)", "[2.0, 2.0, 6.0]", "[3.0, 3.0, 8.0]", "各位置までの合計の配列です。"],
  ["append", "入力の末尾につないだ配列を作る", "values の後ろに extra の値を順に並べます。戻り値に新しい配列を作るため、values の中身は変わりません。", "values = [10, 20]\nextra = [30]", "values = [2, 4]\nextra = [6, 8]", "$api(values, extra)", "[10, 20, 30]", "[2, 4, 6, 8]", "先頭の配列と追加分を並べた新しい配列を返します。"],
  ["insert", "指定した位置の手前に値を挿入する", "Python の位置番号は0から始まります。位置1は二番目の値を表すので、位置1を指定すると最初と二番目の間に入ります。", "values = [10, 20]\nindex = 1\nextra = 15", "values = [2, 8]\nindex = 1\nextra = 6", "$api(values, index, extra)", "[10, 15, 20]", "[2, 6, 8]", "挿入した内容を持つ新しい配列を返します。元の値には書き込みません。"],
  ["delete", "指定した番号の要素だけを取り除く", "Python の位置番号は0から始まります。位置1は二番目を表します。番号を指定し、取り除いた結果を受け取ります。", "values = [10, 20, 30]\nindex = 1", "values = [2, 6, 8]\nindex = 0", "$api(values, index)", "[10, 30]", "[6, 8]", "指定した位置が含まれない新しい配列が返ります。元の値には書き込みません。"],
  ["compress", "True を置いた位置の値だけを順に残す", "keep の順序は values の順序と対応します。True の位置を残し、False の位置を飛ばします。", "keep = [True, False, True]\nvalues = [10, 20, 30]", "keep = [False, True, True]\nvalues = [2, 6, 8]", "$api(keep, values)", "[10, 30]", "[6, 8]", "条件を満たした位置だけを並べた配列です。"],
  ["extract", "条件を満たした値を抜き出す", "keep の True がある位置と同じ位置から、values の値を選びます。この見本で False の値は結果に含まれません。", "keep = [True, False, True]\nvalues = [10, 20, 30]", "keep = [False, True, True]\nvalues = [2, 6, 8]", "$api(keep, values)", "[10, 30]", "[6, 8]", "条件を満たした値を一次元に並べて返します。"],
  ["flatnonzero", "0以外がある位置の番号を取り出す", "位置は0から数えます。同じ値が出る場合も、それぞれの出現位置を確認します。", "values = [0, 10, 0, 20]", "values = [6, 0, 9, 0]", "$api(values)", "[1, 3]", "[0, 2]", "0以外が現れた位置の配列を返します。入力が表なら一次元として数えます。"],
  ["resize", "値を繰り返して指定の長さの新しい配列を作る", "new_length が元の配列より長い場合、先頭に戻って繰り返します。短くした場合は末尾を切り取ります。", "values = [2, 3]\nnew_length = 5", "values = [4, 6, 8]\nnew_length = 5", "$api(values, new_length)", "[2, 3, 2, 3, 2]", "[4, 6, 8, 4, 6]", "指定した長さの新しい配列を返します。"],
  ["unique", "重複を取り除き、値を小さい順に並べる", "同じ値が何回出ても結果に一回だけ入ります。見本では4が二回現れますが、結果には一つだけ含まれます。", "values = [4, 2, 4, 7]", "values = [8, 6, 8, 6, 2]", "$api(values)", "[2, 4, 7]", "[2, 6, 8]", "重複を除いた値の配列です。"],
  ["intersect1d", "二つの並びに共通する値を選ぶ", "left にも right にも現れる値だけを選びます。何度現れても一回だけ返します。", "left = [1, 2, 2, 4]\nright = [2, 3, 4]", "left = [3, 5, 7]\nright = [1, 5, 9]", "$api(left, right)", "[2, 4]", "[5]", "両方にある値を小さい順に並べた配列です。"],
  ["union1d", "どちらかの並びにある値を集める", "left と right の全ての値を集め、重複を除きます。見本では片方にしかない1や3も入ります。", "left = [1, 2, 2, 4]\nright = [2, 3, 4]", "left = [3, 5, 7]\nright = [1, 5, 9]", "$api(left, right)", "[1, 2, 3, 4]", "[1, 3, 5, 7, 9]", "両方の並びをまとめた値の配列です。"],
  ["setdiff1d", "左の並びにあり、右にはない値を選ぶ", "left にある値を一つずつ調べ、right にもある値を除きます。左右を入れ替えると選ぶ値も変わります。", "left = [1, 2, 2, 4]\nright = [2, 3, 4]", "left = [3, 5, 7]\nright = [1, 5, 9]", "$api(left, right)", "[1]", "[3, 7]", "左にだけ存在する重複のない値の配列です。"],
  ["setxor1d", "左右どちらか片方にだけある値を選ぶ", "left と right に共通する値を除き、どちらか一方にだけあるものを集めます。", "left = [1, 2, 2, 4]\nright = [2, 3, 4]", "left = [3, 5, 7]\nright = [1, 5, 9]", "$api(left, right)", "[1, 3]", "[1, 3, 7, 9]", "片方だけにある値を小さい順に並べた配列です。"],
  ["isin", "候補に含まれる値に True の印を付ける", "values の各値が candidates に存在するかを一つずつ調べます。見本では候補の2だけが True です。", "values = [1, 2, 4]\ncandidates = [2, 3]", "values = [2, 6, 8]\ncandidates = [6, 8]", "$api(values, candidates)", "[False, True, False]", "[False, True, True]", "元の値が候補の中にあるかを、各位置の True または False として返します。"],
  ["bincount", "整数が何回ずつ出たかを、整数の番号順に数える", "0以上の整数を渡します。返る配列の位置0は整数0、位置1は整数1の回数です。", "values = [0, 1, 1, 3]", "values = [0, 0, 2, 3, 3]", "$api(values)", "[1, 2, 0, 1]", "[2, 0, 1, 2]", "整数ごとの出現回数の配列です。途中で一度も出ない整数には0が入ります。"],
  ["digitize", "値が境界線で分けたどの区間に入るか調べる", "edges は小さい順の区間の境目です。既定では境界値があるとその右側の区間に入ります。見本の20は二つの境界の間で、番号1です。", "values = [10, 20, 30]\nedges = [15, 25]", "values = [15, 25, 26]\nedges = [15, 25]", "$api(values, edges)", "[0, 1, 2]", "[1, 2, 2]", "どの区分かを表す番号が値ごとに返ります。"],
  ["fliplr", "表の左右を入れ替える", "各行の並びを後ろから読み直し、行の順番は保ちます。", "values = [[1, 2, 3], [4, 5, 6]]", "values = [[2, 4], [8, 6]]", "$api(values)", "[[3, 2, 1], [6, 5, 4]]", "[[4, 2], [6, 8]]", "各行で列の順序を反転した配列です。"],
  ["flipud", "表の上下を入れ替える", "行を下から上へ並べ直し、それぞれの行の中の数の順番は保ちます。", "values = [[1, 2, 3], [4, 5, 6]]", "values = [[2, 4], [8, 6]]", "$api(values)", "[[4, 5, 6], [1, 2, 3]]", "[[8, 6], [2, 4]]", "行の順序を反転した配列です。"],
  ["rot90", "長方形の表を90度反時計回りに回す", "2行3列の表を一回回すと3行2列になります。右端の列が先頭の行へ移ります。", "values = [[1, 2, 3], [4, 5, 6]]", "values = [[2, 4], [8, 6]]", "$api(values)", "[[3, 6], [2, 5], [1, 4]]", "[[4, 6], [2, 8]]", "回転した表を返します。k で回す回数を指定できます。"],
  ["trapezoid", "観測点の間を直線で結んだときの面積を求める", "隣り合う二点の高さの平均に、横の幅を掛けると一区間の台形の面積です。指定した全区間でこれを足します。", "values = [0.0, 2.0, 0.0]\npositions = [0.0, 1.0, 3.0]", "values = [0.0, 4.0, 0.0]\npositions = [0.0, 1.0, 3.0]", "$api(values, x=positions)", "3.0", "6.0", "各台形の面積を合計した近似値です。"],
]);

