kinacoLesson(kinacoFr, "fr-step-match-stamp", "時刻名を手がかりに2つのファイルを選ぶ",
  "2つの辞書に同じ時刻名を渡して、同時刻のファイルを1個ずつ取り出す",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=fundamentals-mapping'>辞書でキーから値を取り出す</a>、<a href='index.html?lesson=fundamentals-functions'>関数に値を渡す</a>。</p><p><strong>ここで学ぶこと</strong> 比較する2つの実験で、同じ時刻名を目印にします。実験Aの時刻順やファイル名の一部として出てくる <code>'000_010'</code> は、この演習では計算から同じ時間が経ったことを表す名前です。</p>",
  "<p>Aは <code>'000_002'</code>、<code>'000_010'</code> の順に登録します。Bは逆順です。<code>a['000_010']</code> には時刻名 <code>'000_010'</code> を渡すので <code>'A/V.000_010'</code> が返ります。<code>b['000_010']</code> にも同じ時刻名を渡すと <code>'B/V.000_010'</code> が返ります。結果の2つはそろって <code>000_010</code> で終わります。</p>",
  "files_at(a, b, stamp) を定義してください。stamp は両方の辞書にあります。例題の辞書で stamp に '000_002' を渡した場合は、('A/V.000_002', 'B/V.000_002') を返します。",
  "角括弧の中に変数 stamp を書きます。a[stamp] と b[stamp] で得た値を、左からA、Bの順に丸括弧でまとめて返します。", {
    fixture: `A_FILES = {"000_002": "A/V.000_002", "000_010": "A/V.000_010"}
B_FILES = {"000_010": "B/V.000_010", "000_002": "B/V.000_002"}`,
    example: `a = A_FILES
b = B_FILES
stamp = "000_010"
file_a = a[stamp]
file_b = b[stamp]
print(file_a, file_b)`,
    starter: `def files_at(a, b, stamp):
    pass

print(files_at(A_FILES, B_FILES, "000_002"))`,
    solution: `def files_at(a, b, stamp):
    return (a[stamp], b[stamp])

print(files_at(A_FILES, B_FILES, "000_002"))`,
    checks: `assert files_at(A_FILES, B_FILES, "000_002") == ("A/V.000_002", "B/V.000_002")
assert files_at({"7": "C/S.7"}, {"7": "D/S.7", "8": "D/S.8"}, "7") == ("C/S.7", "D/S.7")`
});

kinacoLesson(kinacoFr, "fr-step-same-times", "時刻の名前が全部そろっているか調べる",
  "時刻名の集合を比べ、全時刻が一致するかを真偽値で返す",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=fundamentals-mapping'>辞書のキーと集合</a>、<a href='index.html?lesson=fundamentals-conditions'>値を比べる <code>==</code></a>、<a href='index.html?lesson=kinaco-fr-step-match-stamp'>時刻名でファイルを選ぶ</a>。</p><p><strong>ここで学ぶこと</strong> 全時刻が同じという条件を調べます。集合には並び順がないので、2つの集合は入っている名前がすべて同じときに <code>==</code> が <code>True</code> になります。</p>",
  "<p><code>set(a)</code> に例題の辞書を渡すと、ファイルの場所を表す文字列は取らず、時刻名 <code>'000_002'</code> と <code>'000_010'</code> を集めます。<code>set(b)</code> に別の辞書を渡しても、同じ2つが集まります。<code>times_a == times_b</code> にはその2つの集合が入り、画面には <code>True</code> と出ます。仮に片方に <code>'000_020'</code> が1個加わると <code>False</code> になります。</p>",
  "same_times(first, second) を定義してください。両方とも「時刻名 → ファイル」の辞書です。時刻名が全部同じときだけ True を返します。例題と同じ A_FILES と、'000_020' が加わった C_FILES を渡した場合は False を返します。",
  "左右の辞書をそれぞれ set(...) に渡します。ファイルの中身もファイル名の文字列も比べず、得られた集合どうしを == で比べます。", {
    fixture: `A_FILES = {"000_002": "A/V.000_002", "000_010": "A/V.000_010"}
B_FILES = {"000_010": "B/V.000_010", "000_002": "B/V.000_002"}
C_FILES = {"000_010": "C/V.000_010", "000_002": "C/V.000_002", "000_020": "C/V.000_020"}`,
    example: `times_a = set(A_FILES)
times_b = set(B_FILES)
print(times_a == times_b)`,
    starter: `def same_times(first, second):
    pass

print(same_times(A_FILES, C_FILES))`,
    solution: `def same_times(first, second):
    times_first = set(first)
    times_second = set(second)
    return times_first == times_second

print(same_times(A_FILES, C_FILES))`,
    checks: `assert same_times(A_FILES, C_FILES) is False
assert same_times(A_FILES, B_FILES) is True
assert same_times({"7": "x"}, {"8": "x"}) is False`
});

kinacoLesson(kinacoFr, "fr-step-common-times", "すべての実験にある時刻を残す",
  "集合の & で、すべての実験にそろっている時刻だけを選ぶ",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=fundamentals-mapping'>集合</a>、<a href='index.html?lesson=kinaco-fr-step-same-times'>時刻が一致するかを調べる</a>。</p><p><strong>ここで学ぶこと</strong> 3つのケースを比べるとき、3つすべてにある時刻だけを取り出すことがあります。集合 <code>a &amp; b</code> は、集合 <code>a</code> と <code>b</code> の両方に入る値を集めます。集めた新しい集合に <code>&amp; c</code> を続けると、<code>c</code> にもあるものだけが残ります。</p>",
  "<p>Aの時刻が002・010・020、Bが002・010、Cが010・030です。<code>a &amp; b</code> には、002と010の2つが残ります。次に、その2つとCの010・030を比べます。010だけが両方にあるので、画面には <code>['000_010']</code> と出ます。<code>sorted</code> は、ここでは結果を決まった順で表示するためにだけ使っています。</p>",
  "times_in_all(a, b, c) を定義してください。3つの引数はすでに集合です。Aに '000_002', '000_013'、Bに '000_004', '000_013'、Cに '000_002', '000_004', '000_013' があれば、返す集合は {'000_013'} です。",
  "最初の2つの集合を & で比べてから、続けて3つめの集合とも & で比べます。", {
    example: `a = {"000_002", "000_010", "000_020"}
b = {"000_002", "000_010"}
c = {"000_010", "000_030"}
in_a_and_b = a & b
in_all = in_a_and_b & c
print(sorted(in_all))`,
    starter: `def times_in_all(a, b, c):
    pass

print(times_in_all(
    {"000_002", "000_013"}, {"000_004", "000_013"},
    {"000_002", "000_004", "000_013"},
))`,
    solution: `def times_in_all(a, b, c):
    in_a_and_b = a & b
    return in_a_and_b & c

print(sorted(times_in_all(
    {"000_002", "000_013"}, {"000_004", "000_013"},
    {"000_002", "000_004", "000_013"},
)))`,
    checks: `assert times_in_all({"000_002", "000_013"}, {"000_004", "000_013"}, {"000_002", "000_004", "000_013"}) == {"000_013"}
assert times_in_all({"1", "2"}, {"2", "3"}, {"1", "3"}) == set()
assert times_in_all({"1", "2"}, {"1", "2", "3"}, {"1", "2"}) == {"1", "2"}`
});

kinacoLesson(kinacoFr, "fr-step-slice-common", "共通の時刻をそろえてから範囲を選ぶ",
  "ケースごとの位置ではなく、共通の時刻リストに対して範囲を指定する",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-fr-step-common-times'>共通の時刻を作る</a>、<a href='index.html?lesson=fundamentals-indexing'>位置の範囲を選ぶ</a>、<a href='index.html?lesson=fundamentals-sorting'>並べ替える</a>。</p><p><strong>ここで学ぶこと</strong> ケースごとの位置0が指す時刻は、同じとは限りません。両方のケースにある時刻を集め、並べて、同じリストに対して範囲を選びます。</p>",
  "<p>例題ではAを時刻順に並べると002、010、020で、Bは010、020です。位置0の時刻はAで002、Bで010です。まず <code>a &amp; b</code> で010・020を残し、<code>sorted(common)</code> で <code>['000_010', '000_020']</code> にそろえます。<code>ordered[0:1]</code> では位置0から位置1の直前まで、つまり010だけを選びます。画面には <code>['000_010']</code> と出ます。</p>",
  "take_common_window(a, b, start, stop) を書いてください。a が {'000_001', '000_010', '000_020', '000_030'}、b が {'000_010', '000_020', '000_030'} で、start=1、stop=3 のとき、共通時刻の位置1と2を選び、['000_020', '000_030'] を返します。",
  "共通の時刻を集合にし、その集合を sorted に渡すとリストになります。start と stop は、そのリストの角括弧に書きます。", {
    example: `a = {"000_002", "000_010", "000_020"}
b = {"000_010", "000_020"}
common = a & b
ordered = sorted(common)
print(ordered[0:1])`,
    starter: `def take_common_window(a, b, start, stop):
    pass

print(take_common_window(
    {"000_001", "000_010", "000_020", "000_030"},
    {"000_010", "000_020", "000_030"}, 1, 3,
))`,
    solution: `def take_common_window(a, b, start, stop):
    common = a & b
    ordered = sorted(common)
    return ordered[start:stop]

print(take_common_window(
    {"000_001", "000_010", "000_020", "000_030"},
    {"000_010", "000_020", "000_030"}, 1, 3,
))`,
    checks: `assert take_common_window({"000_001", "000_010", "000_020", "000_030"}, {"000_010", "000_020", "000_030"}, 1, 3) == ["000_020", "000_030"]
assert take_common_window({"001", "003"}, {"002", "003"}, 0, 1) == ["003"]
assert take_common_window({"001"}, {"002"}, 0, 1) == []`
});

kinacoLesson(kinacoFr, "fr-step-contour-crossing", "隣り合う2点の間で指定の塩分になる場所を求める",
  "塩分が同じ割合で変わると仮定し、指定の塩分になる横座標を計算する",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=fundamentals-numbers'>足し算・引き算・掛け算・割り算</a>、<a href='index.html?lesson=fundamentals-functions'>関数と引数</a>。</p><p><strong>ここで学ぶこと</strong> 横に隣り合う2点の間で、どこを通ると指定の塩分になるかを求めます。2点の間では <strong>同じ距離を進むたびに同じ量だけ塩分が変わる</strong> と仮定します。これを直線補間と呼びます。</p>",
  "<p>横座標4 mで塩分30、横座標10 mで塩分34の例で、32になる場所を探します。塩分が30から34まで変わる全体は <code>34 - 30 = 4</code> です。30から32までは <code>32 - 30 = 2</code> なので、全体の <code>2 / 4 = 0.5</code> を進むと32になります。横座標も4 mから10 mまでの6 mのうち半分だけ進み、<code>4 + 0.5 * 6 = 7.0</code> mです。画面には割合 <code>0.5</code>、横座標 <code>7.0</code> の順に出ます。</p>",
  "crossing_x(x_left, x_right, salt_left, salt_right, level) を定義してください。塩分の値は左右で異なり、level はその2つの間とします。横座標10 mで28、横座標18 mで36のとき、塩分30になる横座標 12.0 を返してください。",
  "左側の塩分から目的の塩分までの差を、左から右までの塩分の差で割ります。その割合が 0.25 なら、横の長さ8 mの4分の1である2 mを左の10 mに足します。", {
    example: `x_left = 4
x_right = 10
salt_left = 30
salt_right = 34
level = 32
fraction = (level - salt_left) / (salt_right - salt_left)
position = x_left + fraction * (x_right - x_left)
print(fraction)
print(position)`,
    starter: `def crossing_x(x_left, x_right, salt_left, salt_right, level):
    pass

print(crossing_x(10, 18, 28, 36, 30))`,
    solution: `def crossing_x(x_left, x_right, salt_left, salt_right, level):
    fraction = (level - salt_left) / (salt_right - salt_left)
    return x_left + fraction * (x_right - x_left)

print(crossing_x(10, 18, 28, 36, 30))`,
    checks: `assert crossing_x(10, 18, 28, 36, 30) == 12.0
assert crossing_x(10, 18, 36, 28, 30) == 16.0
assert crossing_x(0, 6, 30, 34, 32) == 3.0`
});

kinacoLesson(kinacoFr, "fr-step-contour-level", "指定の塩分が値の範囲の内側にあるか調べる",
  "この解析で線を描く候補にする塩分の範囲を決める",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=fundamentals-sequences'>リスト</a>、<a href='index.html?lesson=fundamentals-conditions'>条件と大小比較</a>、<a href='index.html?lesson=kinaco-fr-step-contour-crossing'>2点の間で指定の塩分になる位置</a>。</p><p><strong>ここで学ぶこと</strong> 線を描く準備として、入力に指定の塩分より小さい値と大きい値の両方があるか調べます。欠測と陸は取り除いた後の値を使います。全部の値が同じ塩分だったり、指定の塩分が観測値の最小または最大と同じだったりする場合は、この演習の規則では描画の候補から外します。</p>",
  "<p>例題は有効な塩分値が <code>[30, 34, 31]</code>、指定が <code>32</code> です。<code>min</code> の括弧には同じリストが入り、いちばん小さい <code>30</code> が返ります。<code>max</code> はそのリストからいちばん大きい <code>34</code> を返します。<code>30 &lt; 32 &lt; 34</code> は2つの比べ方をまとめた式で、左右とも成り立つので画面に <code>True</code> と出ます。指定値を <code>34</code> にしたときは右側の <code>34 &lt; 34</code> が成り立たず、<code>False</code> が出ます。</p>",
  "has_inside_level(values, level) を書いてください。values は有効な塩分だけが入ったリストです。[28, 33, 34] と 33 を渡すと True、同じリストと 34 を渡すと False を返します。空のリストなら小さい値も大きい値もないので False を返します。",
  "空のリストを先に調べて return False で終了します。値があるときだけ min(values) < level < max(values) を計算します。", {
    example: `values = [30, 34, 31]
lowest = min(values)
highest = max(values)
print(lowest < 32 < highest)
print(lowest < 34 < highest)`,
    starter: `def has_inside_level(values, level):
    pass

print(has_inside_level([28, 33, 34], 33))
print(has_inside_level([28, 33, 34], 34))`,
    solution: `def has_inside_level(values, level):
    if not values:
        return False
    return min(values) < level < max(values)

print(has_inside_level([28, 33, 34], 33))
print(has_inside_level([28, 33, 34], 34))`,
    checks: `assert has_inside_level([28, 33, 34], 33) is True
assert has_inside_level([28, 33, 34], 34) is False
assert has_inside_level([28, 33, 34], 28) is False
assert has_inside_level([], 33) is False
assert has_inside_level([33, 33], 33) is False`
});

kinacoLesson(kinacoFr, "fr-step-contour-case-grid", "ケースごとの座標を渡し、同じ図に線を重ねる",
  "ax.contour に各ケースの座標と塩分を組で渡して、同じ図で位置を比べる",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=5'>Matplotlibで描画する枠を作る</a>、<a href='index.html?lesson=kinaco-fr-step-contour-crossing'>指定値を通る位置</a>、<a href='index.html?lesson=kinaco-fr-step-contour-level'>指定値を描く条件</a>。</p><p><strong>ここで学ぶこと</strong> <code>ax.contour(x, y, salt, levels=[32])</code> で指定の塩分を通る線を描きます。丸括弧の1番目には列の横座標、2番目には行の縦座標、3番目にはその行と列が交わる場所の塩分を渡します。<code>levels=[32]</code> は32 psuの線を1本分の設定で探す指定です。同じ <code>ax</code> で再び呼ぶと、2ケース目の線も同じ描画枠に加わります。</p>",
  "<p>例題の2ケースはどちらも各行の塩分が左30、右34です。例題の左2点は1ケース目で横座標0 mと2 m、2ケース目で10 mと20 mです。32は30と34の真ん中なので、青い線は横座標1 m、橙色の線は15 mに縦に現れます。2ケース目にも1ケース目の横座標を渡すと、2本とも1 mになり、実際の位置の違いが図から読めません。</p>",
  "add_case_line(ax, x, y, salt, color) を定義してください。それぞれの座標 x と y、その座標に対応する塩分 salt を使い、32 psuの線を color で ax に描き足します。練習用コードの2回の呼び出しができるようにしてください。緑の線は横座標2 m、紫の線は横座標25 mになります。",
  "levels には 32 のリスト、colors には受け取った color だけを入れたリストを指定します。同じ ax を使い、x と y と salt には、呼び出しごとに渡された値を使います。", {
    fixture: `import matplotlib.pyplot as plt`,
    example: `fig, ax = plt.subplots()
salt = [[30, 34], [30, 34]]
ax.contour([0, 2], [0, 1], salt, levels=[32], colors=["blue"])
ax.contour([10, 20], [0, 1], salt, levels=[32], colors=["orange"])`,
    starter: `def add_case_line(ax, x, y, salt, color):
    pass

fig, ax = plt.subplots()
salt = [[28, 36], [28, 36]]
add_case_line(ax, [0, 4], [0, 2], salt, "green")
add_case_line(ax, [20, 30], [0, 2], salt, "purple")`,
    solution: `def add_case_line(ax, x, y, salt, color):
    ax.contour(x, y, salt, levels=[32], colors=[color])

fig, ax = plt.subplots()
salt = [[28, 36], [28, 36]]
add_case_line(ax, [0, 4], [0, 2], salt, "green")
add_case_line(ax, [20, 30], [0, 2], salt, "purple")`,
    checks: `recorded = []
def record(x, y, salt, *, levels, colors):
    recorded.append((x, y, salt, levels, colors))

class Drawing:
    pass

drawing = Drawing()
drawing.contour = record
test_salt = [[26, 38], [26, 38]]
add_case_line(drawing, [10, 12], [0, 3], test_salt, "black")
add_case_line(drawing, [20, 24], [-2, 0], test_salt, "red")
assert recorded == [
    ([10, 12], [0, 3], test_salt, [32], ["black"]),
    ([20, 24], [-2, 0], test_salt, [32], ["red"]),
], "各ケースから渡された座標と塩分を、同じ ax に渡します"`
});

kinacoLesson(kinacoFr, "fr-step-contour-connected", "Fr｜欠測の間に実際に等塩分線が引けたかを調べる",
  "32をまたぐ最小値・最大値は候補の条件。線があるかは描画結果の座標で確認する",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-fr-step-contour-level'>指定塩分が範囲に入るか</a>、<a href='index.html?lesson=kinaco-fr-step-contour-case-grid'>ケースの座標で線を描く</a>。<code>[[30., 34.], [30., 34.]]</code> なら水の点がつながっているので、32の位置を上下につないだ線を描けます。<code>[[30., NaN], [NaN, 34.]]</code> も最小30・最大34ですが、有効な点は斜めの2点だけです。間に欠測があるので線の座標を作れません。</p>",
  "<p><code>ax.contour(...)</code> が返す結果の <code>allsegs</code> には、指定した塩分ごとに線の座標が入ります。<code>levels=[32]</code> だけ指定したときは <code>allsegs[0]</code> を使います。そこにある <code>segment</code> は、1つのつながった線を作る点の並びです。<code>len(segment) &gt; 1</code> で点が2個以上かを確かめ、<code>np.any(segment[1:] != segment[0])</code> で先頭と違う座標が1か所でもあるかを調べます。両方を満たすものが1つでもあれば <code>True</code> です。</p>",
  "has_drawn_line(result) を書いてください。levels=[32] で描画した結果 result について、長さがある線が少なくとも1本なら True、それ以外は False を返してください。用意された2つの塩分配列では、つながっている方が True、斜めの2点しかない方が False になります。",
  "result.allsegs[0] から線の候補を1本ずつ取り出します。点が2個以上あり、最初の点と違う点があればすぐに True を返します。どの候補も条件を満たさないときは False です。", {
    fixture: `import numpy as np
import matplotlib.pyplot as plt

solid = [[28., 36.], [28., 36.]]
gaps = [[28., np.nan], [np.nan, 36.]]`,
    example: `fig, (left, right) = plt.subplots(1, 2)
solid_result = left.contour([0, 2], [0, 1], solid, levels=[32.])
gaps_result = right.contour([0, 2], [0, 1], np.ma.masked_invalid(gaps), levels=[32.])
for result in (solid_result, gaps_result):
    has_line = any(len(segment) > 1 and np.any(segment[1:] != segment[0])
                   for segment in result.allsegs[0])
    print(has_line)`,
    starter: `def has_drawn_line(result):
    pass

fig, (left, right) = plt.subplots(1, 2)
solid_result = left.contour([0, 2], [0, 1], solid, levels=[32.])
gaps_result = right.contour([0, 2], [0, 1], np.ma.masked_invalid(gaps), levels=[32.])
print(has_drawn_line(solid_result))
print(has_drawn_line(gaps_result))`,
    solution: `def has_drawn_line(result):
    for segment in result.allsegs[0]:
        if len(segment) > 1 and np.any(segment[1:] != segment[0]):
            return True
    return False

fig, (left, right) = plt.subplots(1, 2)
solid_result = left.contour([0, 2], [0, 1], solid, levels=[32.])
gaps_result = right.contour([0, 2], [0, 1], np.ma.masked_invalid(gaps), levels=[32.])
print(has_drawn_line(solid_result))
print(has_drawn_line(gaps_result))`,
    checks: `fig, ax = plt.subplots()
assert has_drawn_line(ax.contour([0, 2], [0, 4], [[30., 35.], [31., 35.]], levels=[32.])) is True
missing = np.ma.masked_invalid([[30., np.nan], [np.nan, 35.]])
assert has_drawn_line(ax.contour([0, 2], [0, 4], missing, levels=[32.])) is False`
  });
