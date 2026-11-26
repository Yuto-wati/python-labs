const frVerticalFluxSteps = `valid = (
    wet[:-1] & wet[1:]
    & np.isfinite(salt[:-1]) & np.isfinite(salt[1:])
    & np.isfinite(difft[:-1]) & np.isfinite(difft[1:])
    & (difft[:-1] >= 0) & (difft[1:] >= 0)
)
d0 = z_grad - z_center[:-1]
d1 = z_center[1:] - z_grad
with np.errstate(invalid="ignore"):
    gradient = np.diff(salt, axis=0) / dz[:, None]
    K = (d1[:, None] * difft[:-1] + d0[:, None] * difft[1:]) / (d0 + d1)[:, None]
    flux = -K * gradient
flux[~valid] = np.nan`;

kinacoLesson(kinacoFr, "fr-vertical-flux", "Fr｜塩分の鉛直拡散フラックス", "隣り合う層から、上向きを正とするフラックスを求める",
  "<p>ここでのフラックスは、塩分（海水の塩の濃さの指標）が、上下にどれだけ運ばれるかを向き付きで表した値です。断面の配列で、行は下から上への層、列は横の位置です。たとえば鉛直座標 <code>[-7., -3., -1.]</code> m では、<code>-7.</code> が一番深い中心、<code>-1.</code> が一番上の中心です。海面の基準は <code>0</code> m です。上下の中心の間で値を求めるので、3層なら結果は2行になります。結果の座標 <code>z_grad</code> は、隣り合う中心の平均で、この例では <code>[-5., -2.]</code> m です。層の厚さが異なると、中心の平均は実際の層の境目とずれることがあります。</p><p>実データでは <code>RUNINFO</code> の基準の厚さに <code>METRIC_Z</code> の倍率を掛けます。倍率のファイルがない場合は1です。実際の厚さが下から <code>[6., 2., 2.]</code> m なら、下端からの距離は <code>[0., 6., 8., 10.]</code> m。全体から10 mを引いて海面を0にすると、層の境目は <code>[-10., -4., -2., 0.]</code> m です。隣の境目の平均が、この例で使う層の中心 <code>[-7., -3., -1.]</code> m です。</p><p>塩分が上へ行くほど高いと、拡散で塩分は下へ移ります。フラックスを上向き正で表すので、塩分勾配に拡散係数 DIFFT を掛け、符号を反転します。単位は、塩分勾配が psu/m、DIFFT が m²/s、掛けた結果が psu m/s です。例題は手で計算しやすい模擬値です。</p>",
  "<ol><li><code>np.diff(z_center)</code> に中心 <code>[-7., -3., -1.]</code> を渡すと、上の中心から下を引いた <code>[4., 2.]</code> m が返ります。<code>[:, None]</code> でこの距離を縦長にすると、各段で同じ距離を横の列すべてに使えます。</li><li><code>np.diff(salt, axis=0)</code> の <code>axis=0</code> は行を上下に比べる指定です。例の塩分は下から <code>28., 32., 30.</code> なので、差は <code>32 − 28 = 4.</code> と <code>30 − 32 = -2.</code>。中心間距離で割ると勾配は <code>[1., -1.]</code> になります。</li><li><code>d0</code> は計算する位置から下の中心まで、<code>d1</code> は上の中心までの距離です。最初の区間ではどちらも2 mです。下の DIFFT <code>2.</code> と上の <code>4.</code> を、式 <code>(2 × 2 + 2 × 4) / (2 + 2)</code> で合わせると <code>3.</code>。次の区間も中点なので <code>4.</code> と <code>6.</code> から <code>5.</code> になります。</li><li><code>-K * gradient</code> は最初の区間で <code>-3. × 1. = -3.</code>、次は <code>-5. × -1. = 5.</code>。負は下向き、正は上向きです。</li><li>上下とも水で、塩分と DIFFT がどちらも有限、かつ DIFFT が上下とも0以上の場所だけを使います。陸・<code>NaN</code>・無限大・負の DIFFT があればその区間を <code>NaN</code> にします。<code>~valid</code> は使えない場所を選ぶ目印です。途中の <code>NaN</code> などによる警告を <code>np.errstate</code> で抑え、最後にその場所を <code>NaN</code> にそろえます。例では全区間を使います。<code>flux[:, 0]</code> で最初の列を読み、<code>.tolist()</code> で表示用のリストにすると <code>[-3.0, 5.0]</code> です。</li></ol>",
  "calculate_flux(salt, difft, wet, z_center, z_grad) を定義してください。salt と difft は同じ形の二次元配列で、wet は同じ形の真偽値（水は True）です。z_center は層の数だけの座標、z_grad はそれより1個少ない計算先の座標です。上下の中心間の距離で勾配を計算し、z_grad から上下の中心までの距離で DIFFT を補間して、上向き正のフラックスだけを返します。z_grad は通常中点で、中心間の他の位置でも距離で重み付けします。形が合わない、2層に満たない、中心が有限の昇順になっていない、計算先が対応する中心の間にないときは ValueError を出します。練習用の3層2列では表示の1行目が [-3.0, nan]、2行目が [5.0, nan] です。",
  "まず上下が両方使えるかを wet[:-1] と wet[1:] などから組み合わせます。下側の DIFFT には上までの距離 d1、上側の DIFFT には下までの距離 d0 を掛け、d0 + d1 で割ります。最後に flux[~valid] を np.nan にします。", {
    fixture: "import numpy as np",
    example: `z_center = np.array([-7., -3., -1.])
z_grad = (z_center[:-1] + z_center[1:]) / 2.
dz = np.diff(z_center)
salt = np.array([[28.], [32.], [30.]])
difft = np.array([[2.], [4.], [6.]])
wet = np.array([[True], [True], [True]])

${frVerticalFluxSteps}

print("中点:", z_grad.tolist())
print("中心間距離:", dz.tolist())
print("塩分勾配:", gradient[:, 0].tolist())
print("中点の DIFFT:", K[:, 0].tolist())
print("上向き正のフラックス:", flux[:, 0].tolist())`,
    starter: `def calculate_flux(salt, difft, wet, z_center, z_grad):
    # 断面の形と、鉛直座標の長さ・並び・計算先を確認する
    # 上下の水域、塩分、DIFFT から計算できる場所を調べる
    # 塩分勾配と、計算先での DIFFT を使って上向き正の値を返す
    pass

# 自分で試すための入力。判定では別の入力にも対応することを確認します。
salt = np.array([[28., 30.], [32., 35.], [30., 38.]])
difft = np.array([[2., 2.], [4., 4.], [6., 6.]])
wet = np.array([[True, True], [True, False], [True, True]])
z_center = np.array([-7., -3., -1.])
z_grad = np.array([-5., -2.])
# calculate_flux を上の5つの値で呼び、返った配列を print で表示する`,
    solution: `def calculate_flux(salt, difft, wet, z_center, z_grad):
    if salt.ndim != 2 or salt.shape[0] < 2:
        raise ValueError("塩分断面を二次元にし、2層以上にしてください")
    if difft.shape != salt.shape or wet.shape != salt.shape:
        raise ValueError("塩分・DIFFT・水域の配列の形をそろえてください")
    nz = salt.shape[0]
    if z_center.shape != (nz,) or z_grad.shape != (nz - 1,):
        raise ValueError("中心と計算先の座標の個数を確認してください")
    if not np.isfinite(z_center).all():
        raise ValueError("中心座標は有限の数にしてください")
    dz = np.diff(z_center)
    if (dz <= 0).any():
        raise ValueError("中心座標は下から上へ増える順にしてください")
    if not ((z_center[:-1] < z_grad) & (z_grad < z_center[1:])).all():
        raise ValueError("計算先は対応する上下の中心の間に置いてください")

${frVerticalFluxSteps.replace(/^/gm, "    ")}
    return flux`,
    checks: `z = np.array([-7., -3., -1.])
mid = np.array([-5., -2.])
s = np.array([[28., 36., 30.], [32., 32., 35.], [30., 34., 38.]])
k = np.array([[2., 1., 2.], [4., 3., 4.], [6., 5., 6.]])
wet = np.array([[True, True, True], [True, True, False], [True, True, True]])
want = [[-3., 2., np.nan], [5., -4., np.nan]]
assert np.allclose(calculate_flux(s, k, wet, z, mid), want, equal_nan=True), "上下差、距離、上向き正の符号と水域を確認してください"

off_center = calculate_flux(np.array([[1.], [3.]]), np.array([[2.], [10.]]),
                            np.ones((2, 1), dtype=bool), np.array([-6., -2.]), np.array([-5.]))
assert np.allclose(off_center, [[-2.]]), "計算先から上下中心への距離を使って補間してください"

all_water = np.ones((3, 3), dtype=bool)
unavailable = k.copy()
unavailable[1, 0] = -1.
unavailable[0, 1] = np.inf
missing = s.copy()
missing[2, 2] = np.nan
invalid = calculate_flux(missing, unavailable, all_water, z, mid)
assert np.array_equal(np.isnan(invalid), [[True, True, False], [True, False, True]])
assert np.allclose(calculate_flux(s, np.zeros_like(k), all_water, z, mid), 0.)

for args in ((s, k[:, :2], wet, z, mid), (s, k, wet, z[::-1], mid),
             (s, k, wet, z, np.array([-5., -3.])),
             (s[:1], k[:1], wet[:1], z[:1], mid[:0])):
    try:
        calculate_flux(*args)
    except ValueError:
        pass
    else:
        raise AssertionError("配列の形と鉛直座標を確認してください")`
  });

const frInterfaceBandSteps = `lower, upper = salt[:-1, :], salt[1:, :]
finite = np.isfinite(lower) & np.isfinite(upper)
interface = finite & (((lower <= threshold) & (upper > threshold))
                     | ((upper <= threshold) & (lower > threshold)))
band = np.zeros_like(interface, dtype=bool)
rows, columns = np.nonzero(interface)
for offset in range(-width, width + 1):
    indices = rows + offset
    inside = (indices >= 0) & (indices < flux.shape[0])
    band[indices[inside], columns[inside]] = True
finite_flux = np.isfinite(flux)
summed = np.sum(np.where(band & finite_flux, flux, 0.0), axis=0)
has_interface = interface.any(axis=0)
has_missing = (band & ~finite_flux).any(axis=0)
summed[~has_interface | has_missing] = np.nan`;

const frInterfaceBandInput = `salt = np.array([[31., 30., 34.],
                 [33., 31., 32.],
                 [31., 31., 31.],
                 [30., 32., 30.]])
flux = np.array([[ 2., 5., -2.],
                 [-5., 6., np.nan],
                 [ 1., 7., 7.]])
threshold = 32.
width = 1`;

kinacoLesson(kinacoFr, "fr-interface-band", "比較用Fr｜層の間の塩分境界で帯を集計する", "上下で指定塩分をまたぐ場所を見つけ、横の列ごとに符号付きで集計する",
  '<p>ここでは比較用に残っている層間交差方式を扱います。現在の一括解析では、<a href="index.html?lesson=kinaco-fr-interface-nearest">塩分が基準に最も近い水域セルを使う方式</a>で集計します。</p>' +
  "<p>塩分 <code>salt</code> は層の中心、フラックス <code>flux</code> は隣り合う中心の間の値です。塩分が4行なら、フラックスは3行で、横の列数は同じです。実データでは陸の塩分を <code>NaN</code> で表して渡します。上下の塩分がどちらも有限で、片方が基準以下、もう片方が基準より大きい区間が境界です。基準が32なら <code>31 → 33</code>、<code>33 → 31</code>、<code>34 → 32</code> が該当し、<code>31 → 32</code> は両方とも基準以下です。</p><p>境界を見つけたら、そのフラックスの行と上下 <code>width</code> 行を同じ列で選びます。配列の端を越えた行は飛ばし、帯が重なった場所は1回だけ足します。合計は <strong>符号付きで、距離を掛けない和</strong> です。鉛直方向に足した値として扱います。基準の塩分を結んだ線は、等塩分線と呼ばれます。この線に垂直な流れや、水深での積分を計算する場合は別の式を使います。</p>",
  "<ol><li><code>salt[:-1, :]</code> は最後の行を除いた下側、<code>salt[1:, :]</code> は最初の行を除いた上側です。左列の最初の2区間は <code>31 → 33</code> と <code>33 → 31</code> なので、フラックスの行0と行1が境界になります。</li><li><code>np.nonzero(interface)</code> は境界に当たる場所の行番号と列番号を別々の配列で返します。左列で <code>width = 1</code> なら、行0からは行0・1、行1からは行0・1・2を選びます。範囲外の行−1を除き、同じ場所に <code>True</code> を何度入れても1か所として数えます。</li><li><code>np.where(..., flux, 0.0)</code> で足す場所の値を選び、<code>np.sum(..., axis=0)</code> で同じ列の行を足します。左列は <code>2 − 5 + 1 = -2.</code> です。真ん中の列は境界がないので <code>NaN</code>。右列は行0が境界ですが帯に入る行1のフラックスが <code>NaN</code> なので、列の合計を <code>NaN</code> にします。</li><li>3つの戻り値は横の列ごとの合計 <code>[-2., nan, nan]</code>、境界の場所だけが真の <code>interface</code>、上下へ広げた場所が真の <code>band</code> です。表示では <code>np.argwhere</code> で真の場所の番号を <code>[行, 列]</code> の形にまとめています。</li></ol>",
  "interface_band_sum(salt, flux, threshold, width) を定義してください。塩分の二次元配列に対して、フラックスには1行少なく同じ列数の配列を使います。基準 threshold 以下とそれより大きい塩分が上下に並ぶところを境界にし、上下 width 行分を選んで同じ列で符号付き合計を作ります。境界なし、または選んだ帯に一つでも非有限なフラックスがある列は NaN にします。戻り値は (summed, interface, band) の順です。width が0以上の整数でない、塩分が二次元でない、配列の形が対応しないときは ValueError。練習用の入力で幅1なら合計は [-2.0, nan, nan]、幅0なら [-3.0, nan, -2.0] です。",
  "範囲内だけを選ぶには、行が0以上かつ flux.shape[0] 未満かを確認します。重複対策には、境界ごとに直接足す前に、帯に入る場所を真偽値で記録する配列を1つ作ります。列に境界があるかと、帯の中に欠測があるかは、それぞれ .any(axis=0) で調べられます。", {
    fixture: "import numpy as np",
    example: `${frInterfaceBandInput}

${frInterfaceBandSteps}

print("境界の行と列:", np.argwhere(interface).tolist())
print("帯の行と列:", np.argwhere(band).tolist())
print("列ごとの合計:", summed.tolist())`,
    starter: `def interface_band_sum(salt, flux, threshold, width):
    # width と配列の形を確認する
    # 上と下の塩分を比べて境界の場所を記録する
    # 境界の上下 width 行を選び、範囲内の場所を記録する
    # 列ごとに足し、境界や欠測を確認して3つの値を返す
    pass

${frInterfaceBandInput}
# interface_band_sum を呼び、戻り値のうち列ごとの合計を表示する`,
    solution: `def interface_band_sum(salt, flux, threshold, width):
    if not isinstance(width, int) or width < 0:
        raise ValueError("width は0以上の整数にしてください")
    if salt.ndim != 2:
        raise ValueError("塩分の断面には二次元配列を使ってください")
    if flux.shape != (salt.shape[0] - 1, salt.shape[1]):
        raise ValueError("フラックスには塩分より1行少ない配列を使ってください")

${frInterfaceBandSteps.replace(/^/gm, "    ")}
    return summed, interface, band`,
    checks: `${frInterfaceBandInput}
summed, interface, band = interface_band_sum(salt, flux, threshold, width)
assert np.array_equal(np.argwhere(interface), [[0, 0], [0, 2], [1, 0]]), "32以下と32より大きい値の境界です"
assert np.array_equal(np.argwhere(band), [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0]])
assert np.allclose(summed, [-2., np.nan, np.nan], equal_nan=True), "重複は一回、列内の選択欠測は NaN にします"
summed, interface_zero, band_zero = interface_band_sum(salt, flux, threshold, 0)
assert np.array_equal(interface_zero, band_zero)
assert np.allclose(summed, [-3., np.nan, -2.], equal_nan=True), "帯の外の欠測は合計しません"

salt = np.array([[np.nan, 31., 31.], [33., 33., 33.]])
flux = np.array([[3., np.inf, -4.]])
summed, interface, band = interface_band_sum(salt, flux, 32., 5)
assert np.array_equal(interface, [[False, True, True]]) and np.array_equal(interface, band)
assert np.allclose(summed, [np.nan, np.nan, -4.], equal_nan=True)
summed, interface, band = interface_band_sum(salt[:1], flux[:0], 32., 0)
assert np.isnan(summed).all() and interface.shape == band.shape == (0, 3)

for args in ((salt, flux, 32., -1), (salt, flux, 32., 1.5),
             (salt.ravel(), flux, 32., 0), (salt, flux[:, :2], 32., 0)):
    try:
        interface_band_sum(*args)
    except ValueError:
        pass
    else:
        raise AssertionError("width と配列の形を確認してください")`
  });
