kinacoLesson(kinacoFr, "fr-step-dz", "鉛直フラックス①｜上下の高さの差を測る", "上の高さから下の高さを引き、中心間の距離を m で求める",
  '<p>今日は、上下に並ぶ二つの点の距離を求めます。先に使う決まりは、<a href="index.html?lesson=analysis-adjacent-difference">後ろの値から手前の値を引く</a>ことです。</p><p>高さ <code>z</code> の <code>0.0</code> m は海面です。下の層の中心が <code>-7.0</code> m なら海面より7 m下、上の層の中心が <code>-3.0</code> m なら海面より3 m下です。底の方から海面へ動くと、高さは <code>-7.0</code> から <code>-3.0</code> へ増えます。</p>',
  '<p><code>upper_z - lower_z</code> には、上の中心 <code>-3.0</code> と下の中心 <code>-7.0</code> が入ります。<code>-3.0 - (-7.0)</code> は <code>-3.0 + 7.0</code> なので <code>4.0</code>。水深7 mの点から水深3 mの点までは上へ4 mです。引く順番は毎回「上から下」です。</p>',
  "height_gap(lower_z, upper_z) を完成させてください。下の中心 -9.0 m と上の中心 -4.0 m をこの順に渡します。求めた距離を返し、出力欄に 5.0 と表示してください。入力は下の中心より上の中心が高い場合です。",
  "lower_z に -9.0、upper_z に -4.0 が入ります。-4.0 から -9.0 を引いてください。", {
  example: `lower_z = -7.0
upper_z = -3.0
distance = upper_z - lower_z
print(distance)`,
  starter: `def height_gap(lower_z, upper_z):
    # 上と下のどちらを先に書くか決め、return に続ける
    pass

print(height_gap(-9.0, -4.0))`,
  solution: `def height_gap(lower_z, upper_z):
    return upper_z - lower_z

print(height_gap(-9.0, -4.0))`,
  checks: `assert height_gap(-9.0, -4.0) == 5.0, "上の -4.0 から下の -9.0 を引きます"
assert height_gap(-3.0, -1.0) == 2.0`
});

kinacoLesson(kinacoFr, "fr-step-gradient", "鉛直フラックス②｜1 mあたりの塩分の変化を求める", "塩分の差を距離で割り、変化の向きと大きさを一つの数で表す",
  '<p>前の<a href="index.html?lesson=kinaco-fr-step-dz">高さの差を測るレッスン</a>で求めた距離を使います。塩分は水の塩辛さを示す数で、ここでは単位を psu と表します。塩分が28から32へ増えたなら、上の32から下の28を引いた差は <code>4.0</code> psu です。</p><p>その差が4 mの間で起きたら、1 mあたりの変化は割り算 <code>4.0 / 4.0</code> で <code>1.0</code> psu/m です。<code>/</code> の左が塩分の変化、右がその変化が起きた距離です。1 mあたりの変化を「勾配」と呼びます。値が正なら上ほど塩分が高く、負なら上ほど低いという意味です。</p>',
  '<p>見本の <code>change = -2.0</code> は、上の塩分30から下の塩分32を引いた結果です。<code>distance = 2.0</code> はその間の距離です。<code>change / distance</code> で <code>-2.0 / 2.0</code> を計算し、表示は <code>-1.0</code> です。上へ1 m進むごとに塩分が平均1 psu下がったという意味です。</p>',
  "change_per_meter(change, distance) を完成させてください。上へ3.0 m進む間に塩分が6.0 psu減ったので、塩分の変化 -6.0 と距離 3.0 を渡します。1 mあたりの変化を返し、-2.0 と表示してください。距離は0より大きいものを使います。",
  "-6.0 は既に求めた塩分の差です。change を distance で割ります。", {
  example: `change = -2.0
distance = 2.0
gradient = change / distance
print(gradient)`,
  starter: `def change_per_meter(change, distance):
    # 1 m分に直して返す
    pass

print(change_per_meter(-6.0, 3.0))`,
  solution: `def change_per_meter(change, distance):
    return change / distance

print(change_per_meter(-6.0, 3.0))`,
  checks: `assert change_per_meter(-6.0, 3.0) == -2.0, "分子は変化 -6.0、分母は距離 3.0 です"
assert change_per_meter(4.0, 4.0) == 1.0
assert change_per_meter(0.0, 2.0) == 0.0`
});

kinacoLesson(kinacoFr, "fr-step-midpoint", "鉛直フラックス③｜上下の中心の真ん中を求める", "上下の高さを足して2で割り、計算を置く座標を決める",
  '<p>二つの中心から求める計算結果には、上下の間の場所を割り当てます。今日はその場所を中心どうしの真ん中に取ります。真ん中の点は、下の点からも上の点からも同じ距離です。これを「中点」と呼びます。</p>',
  '<p><code>(lower_z + upper_z) / 2.0</code> は<a href="index.html?lesson=fundamentals-expression-rules">丸括弧の中から計算します</a>。下の <code>-7.0</code> と上の <code>-3.0</code> を足して <code>-10.0</code>、それを <code>2.0</code> で割って <code>-5.0</code> m。出力に <code>-5.0</code> が現れます。<a href="index.html?lesson=kinaco-fr-step-dz">上下の高さの差</a>の順に確かめると、<code>-5.0 - (-7.0)</code> も <code>-3.0 - (-5.0)</code> も <code>2.0</code> m です。各層の厚さが違うとき、この中点は実際の層の境目とずれる場合があります。</p>',
  "center_midpoint(lower_z, upper_z) を完成させてください。下の中心 -8.0 m と上の中心 -4.0 m を渡し、中点の高さを返してください。出力は -6.0 になります。",
  "二つの高さの和を先に求めるため、足し算を丸括弧に入れてから 2.0 で割ります。", {
  example: `lower_z = -7.0
upper_z = -3.0
midpoint = (lower_z + upper_z) / 2.0
print(midpoint)`,
  starter: `def center_midpoint(lower_z, upper_z):
    # 二つの高さの平均を返す
    pass

print(center_midpoint(-8.0, -4.0))`,
  solution: `def center_midpoint(lower_z, upper_z):
    return (lower_z + upper_z) / 2.0

print(center_midpoint(-8.0, -4.0))`,
  checks: `assert center_midpoint(-8.0, -4.0) == -6.0, "二つの高さを足した -12.0 を 2.0 で割ります"
assert center_midpoint(-3.0, -1.0) == -2.0`
});

kinacoLesson(kinacoFr, "fr-step-fraction", "鉛直フラックス④｜下から何割進んだかを求める", "下の中心から計算先までの距離が、全区間の何割かを求める",
  '<p>同じ二つの中心でも、計算する場所を変えられます。ここでは場所を <code>0.0</code> から <code>1.0</code> の数字で表します。下の中心は <code>0.0</code>、<a href="index.html?lesson=kinaco-fr-step-midpoint">中点</a>は <code>0.5</code>、上の中心は <code>1.0</code> です。<code>0.25</code> なら、下から上へ向かう区間の4分の1まで進んだ位置です。</p>',
  '<p>見本では、下の中心が <code>-6.0</code> m、上が <code>-2.0</code> m、計算先が <code>-5.0</code> m です。<code>target_z - lower_z</code> は下から計算先までの <code>-5.0 - (-6.0) = 1.0</code> m。<code>upper_z - lower_z</code> は区間全体の <code>-2.0 - (-6.0) = 4.0</code> m。<code>part / whole</code> は <code>1.0 / 4.0</code> なので <code>0.25</code> と表示されます。</p>',
  "fraction_from_lower(lower_z, upper_z, target_z) を完成させてください。下が -10.0 m、上が -2.0 m、計算先が -4.0 m なら、下から上の区間の何割まで進んだ位置でしょうか。割合を返し、0.75 と表示してください。上下の中心には異なる高さを渡します。",
  "下から計算先まで何 m か、下から上まで何 m かを別々に求めます。最初の距離を二つ目の距離で割り、割合にします。", {
  example: `lower_z = -6.0
upper_z = -2.0
target_z = -5.0
part = target_z - lower_z
whole = upper_z - lower_z
fraction = part / whole
print(fraction)`,
  starter: `def fraction_from_lower(lower_z, upper_z, target_z):
    # 部分の距離と全体の距離を求めてから割る
    pass

print(fraction_from_lower(-10.0, -2.0, -4.0))`,
  solution: `def fraction_from_lower(lower_z, upper_z, target_z):
    part = target_z - lower_z
    whole = upper_z - lower_z
    return part / whole

print(fraction_from_lower(-10.0, -2.0, -4.0))`,
  checks: `assert fraction_from_lower(-10.0, -2.0, -4.0) == 0.75, "部分の距離 6.0 m を全体の距離 8.0 m で割ります"
assert fraction_from_lower(-6.0, -2.0, -5.0) == 0.25
assert fraction_from_lower(-6.0, -2.0, -4.0) == 0.5`
});

kinacoLesson(kinacoFr, "fr-step-interpolate", "鉛直フラックス⑤｜上下の拡散係数から途中の値を求める", "位置の割合に応じて上下の値を混ぜ、途中の拡散係数を1個求める",
  '<p><code>DIFFT</code> は、塩分がどの程度混ざりやすいかを表す値です。単位は m²/s です。ここでは、下の中心が <code>2.0</code>、上が <code>10.0</code> のとき、間の値をどのように決めるかを考えます。上下の間で値が一定のペースで変わると考え、途中の値を求めることを「線形補間」と呼びます。</p>',
  '<p><a href="index.html?lesson=kinaco-fr-step-fraction">下からの位置の割合</a>が <code>0.25</code> なら、下の中心に近い位置です。上の値には <code>0.25</code>、下の値には残りの <code>1.0 - 0.25 = 0.75</code> を掛けます。上の <code>10.0 × 0.25 = 2.5</code> と下の <code>2.0 × 0.75 = 1.5</code> を足すと <code>4.0</code>。下の中心そのものなら割合は <code>0.0</code> で下の値だけ、上の中心なら割合は <code>1.0</code> で上の値だけが残ります。</p>',
  "mix_diffusivity(lower_k, upper_k, fraction) を完成させてください。下の拡散係数 3.0、上の拡散係数 11.0、下からの位置の割合 0.75 を渡します。その位置の値を返してください。出力は 9.0 になります。",
  "上の値には fraction、下の値には 1.0 - fraction を掛け、二つを足します。", {
  example: `lower_k = 2.0
upper_k = 10.0
fraction = 0.25
lower_part = lower_k * (1.0 - fraction)
upper_part = upper_k * fraction
difft_here = lower_part + upper_part
print(difft_here)`,
  starter: `def mix_diffusivity(lower_k, upper_k, fraction):
    # 下と上がそれぞれどれだけ効くかを計算する
    pass

print(mix_diffusivity(3.0, 11.0, 0.75))`,
  solution: `def mix_diffusivity(lower_k, upper_k, fraction):
    lower_part = lower_k * (1.0 - fraction)
    upper_part = upper_k * fraction
    return lower_part + upper_part

print(mix_diffusivity(3.0, 11.0, 0.75))`,
  checks: `assert mix_diffusivity(3.0, 11.0, 0.75) == 9.0, "下は3.0の4分の1、上は11.0の4分の3を使います"
assert mix_diffusivity(2.0, 10.0, 0.25) == 4.0
assert mix_diffusivity(2.0, 10.0, 0.0) == 2.0
assert mix_diffusivity(2.0, 10.0, 1.0) == 10.0`
});

kinacoLesson(kinacoFr, "fr-step-flux-sign", "鉛直フラックス⑥｜塩分が移る向きを符号で表す", "塩分の変化と反対向きを示すため、掛け算の結果に負号を付ける",
  '<p>拡散では、塩の濃い場所から薄い場所へ塩分が広がります。その運ばれ方を向きも含めて表す数を、ここでは「フラックス」と呼びます。<strong>上へ運ばれる値は正、下へ運ばれる値は負</strong>と決めています。<a href="index.html?lesson=kinaco-fr-step-gradient">塩分の勾配</a>が正なら、上の方が濃いので、塩分は下へ広がります。勾配が負なら、下の方が濃いので上へ広がります。</p>',
  '<p>見本では勾配 <code>1.0</code> psu/m、途中の<a href="index.html?lesson=kinaco-fr-step-interpolate">拡散係数</a> <code>3.0</code> m²/s を入れます。<code>-(diffusivity * gradient)</code> は先に括弧の中を掛けて <code>3.0</code>、次に先頭の <code>-</code> で符号を反転し <code>-3.0</code> psu m/s です。出力は <code>-3.0</code> で、下向きを意味します。たとえば勾配が <code>-1.0</code>、拡散係数が <code>5.0</code> なら、<code>-(5.0 * -1.0)</code> が <code>5.0</code> になり上向きです。</p>',
  "vertical_flux(diffusivity, gradient) を完成させてください。拡散係数 4.0 と勾配 -2.0 を渡し、上向きを正としたフラックスを返してください。出力は 8.0 になります。",
  "4.0 と -2.0 を掛けると -8.0 です。そのまま使うと下向きになるため、掛け算全体の符号をひっくり返します。", {
  example: `diffusivity = 3.0
gradient = 1.0
flux = -(diffusivity * gradient)
print(flux)`,
  starter: `def vertical_flux(diffusivity, gradient):
    # 掛け算をして、塩分が広がる向きに合わせる
    pass

print(vertical_flux(4.0, -2.0))`,
  solution: `def vertical_flux(diffusivity, gradient):
    return -(diffusivity * gradient)

print(vertical_flux(4.0, -2.0))`,
  checks: `assert vertical_flux(4.0, -2.0) == 8.0, "勾配が負なら塩分は上に広がるため、フラックスは正です"
assert vertical_flux(3.0, 1.0) == -3.0
assert vertical_flux(3.0, 0.0) == 0.0`
});

kinacoLesson(kinacoFr, "fr-step-pair-wet", "鉛直フラックス⑦｜上下が両方とも水域かを調べる", "二つの層の水域表示を見て、間のフラックスを計算できる水域か判断する",
  '<p><a href="index.html?lesson=kinaco-mask">水域マスク</a>は、調べる場所が水なら <code>True</code>、陸なら <code>False</code> を入れた目印です。フラックスの計算には上下二つの層の値が必要なので、水域の条件は「両方の層が水」です。どちらか一方が陸ならこの条件を満たさず、総合演習では間のフラックスを欠測として扱います。</p>',
  '<p><code>lower_wet and upper_wet</code> の左が <code>True</code>、右が <code>False</code> なら、両方が水という条件を満たさず <code>False</code> と表示されます。左右とも <code>True</code> のときだけ <code>True</code> になります。ここで受け取る値は <code>True</code> または <code>False</code> を1個ずつです。<a href="index.html?lesson=kinaco-mask">配列のマスク</a>で同じ判断を各位置にする場合は、二つの配列を <code>&amp;</code> でつなぎます。</p>',
  "pair_is_wet(lower_wet, upper_wet) を完成させてください。1回目の pair_is_wet(False, True) では、下が陸で上が水なので False を返します。2回目の pair_is_wet(True, True) では、上下が水なので True を返します。出力の1行目は False、2行目は True です。",
  "「下も水であり、上も水である」を lower_wet and upper_wet と書きます。", {
  example: `lower_wet = True
upper_wet = False
wet_between = lower_wet and upper_wet
print(wet_between)`,
  starter: `def pair_is_wet(lower_wet, upper_wet):
    # 上下が両方とも水のとき True を返す
    pass

print(pair_is_wet(False, True))
print(pair_is_wet(True, True))`,
  solution: `def pair_is_wet(lower_wet, upper_wet):
    return lower_wet and upper_wet

print(pair_is_wet(False, True))
print(pair_is_wet(True, True))`,
  checks: `assert pair_is_wet(False, True) is False, "下が陸のときは、上が水でも False です"
assert pair_is_wet(True, False) is False
assert pair_is_wet(True, True) is True
assert pair_is_wet(False, False) is False`
});

kinacoLesson(kinacoFr, "fr-step-interval-rows", "鉛直フラックス｜行ごとの距離をすべての列に使う",
  "距離の形を (行数, 1) にして、各行を対応する距離で割る",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-shape'>断面の配列の形</a>と<a href='index.html?lesson=kinaco-fr-step-gradient'>塩分の差を距離で割る理由</a>です。今度は断面に横の列が2本あります。<code>changes = [[4., 12.], [-2., 4.]]</code> において、1行目の値は上下の中心の間隔4 m、2行目の値は別の上下間隔2 mに対応します。</p>",
  "<p><code>distance = [4., 2.]</code> の形は <code>(2,)</code> です。<code>distance[:, None]</code> と書くと、<code>:</code> がすべての距離を残し、<code>None</code> が列の軸を付けて <code>[[4.], [2.]]</code>、形 <code>(2, 1)</code> にします。この列を使うと最初の行の2つを両方4で割り、次の行の2つを両方2で割って <code>[[1.0, 3.0], [-1.0, 2.0]]</code> を得ます。<code>changes / distance</code> と書くと、幅2の列に順番に4と2が当たり、形は同じでも結果が変わります。</p>",
  "divide_interval_rows(changes, distance) を完成させてください。changes に [[6., -3., 9.], [8., 0., -4.]]、distance に [3., 2.] を渡すと、[[2.0, -1.0, 3.0], [4.0, 0.0, -2.0]] を返します。",
  "距離は行の数だけ並びます。distance[:, None] で縦一列にしてから changes を割り、その配列を返します。", {
    fixture: "import numpy as np\n",
    example: `changes = np.array([[4., 12.], [-2., 4.]])
distance = np.array([4., 2.])
distance_column = distance[:, None]
print(distance_column.tolist())
print((changes / distance_column).tolist())`,
    starter: `def divide_interval_rows(changes, distance):
    pass

changes = np.array([[6., -3., 9.], [8., 0., -4.]])
distance = np.array([3., 2.])`,
    solution: `def divide_interval_rows(changes, distance):
    return changes / distance[:, None]

changes = np.array([[6., -3., 9.], [8., 0., -4.]])
distance = np.array([3., 2.])
print(divide_interval_rows(changes, distance).tolist())`,
    checks: `changes = np.array([[6., -3., 9.], [8., 0., -4.]])
assert np.array_equal(divide_interval_rows(changes, np.array([3., 2.])),
                      [[2., -1., 3.], [4., 0., -2.]])
changes = np.array([[8., 12.], [4., -6.]])
assert np.array_equal(divide_interval_rows(changes, np.array([4., 2.])),
                      [[2., 3.], [2., -3.]]), "形が正方形でも距離を列でなく行に対応させます"
assert np.array_equal(divide_interval_rows(np.array([[6.], [3.]]), np.array([3., 1.])),
                      [[2.], [3.]])`
  });
