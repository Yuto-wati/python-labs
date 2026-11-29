frFunctionStep("linear-eos", "線形EOSを指定した場合の換算重力を計算する",
  "状態方程式は温度・塩分と密度を結ぶ式です。温度が同じなら、線形の式での密度差は基準密度ρ₀×β×塩分差ΔSです。密度差をρ₀で割り、重力gを掛けると換算重力g′になります。",
  "海の35と河川の20の差は15 psu。g=9.80665、β=0.0008なら 9.80665×0.0008×15≃0.118m/s²。密度は同じ体積あたりの質量です。g′ は密度が異なる水どうしの浮力の差の尺度です。研究コードでは、河口Frの既定は <a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/src/plume/froude.py#L33-L49\">塩分比の定義</a>です。海35、河川20なら 9.81 × (35 − 20) ÷ 35 ≃ 4.2043 m/s² です。線形EOSは明示した場合に使う選択肢です。<a href=\"index.html?lesson=kinaco-fr-step-frf-salinity-ratio\">塩分比の式を練習する</a>。層内Frでは、塩分比の式の河川塩分の位置に <a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/src/plume/froude.py#L94-L106\">各地点の層平均塩分</a>を入れます。",
  ["kinaco-fr-step-layer-salinity", "層の塩分を数値で求める"], "reduced_gravity(gravity, beta, sea, river) を実装し、g=9.8、β=0.001、海34、河川24の場合を表示します。",
  "sea - river を先に計算し、gravity と beta を掛けます。", {
    imports: "from math import isclose", signature: "reduced_gravity(gravity, beta, sea, river)",
    body: "    difference = sea - river\n    return gravity * beta * difference",
    demo: "print(round(reduced_gravity(9.80665, 0.0008, 35, 20), 4))",
    practice: "print(round(reduced_gravity(9.8, 0.001, 34, 24), 3))",
    expected: "0.098", checks: "assert isclose(reduced_gravity(9.80665, 0.0008, 35, 20), 0.1176798)\nassert reduced_gravity(9.8, 0.001, 35, 35) == 0"
  });

frFunctionStep("eos-defaults", "設定ファイルの定数と既定値を使い分ける",
  "RUNINFO の PARAMETERS を読んだ後、指定済みの値を優先し、キーがない項目には既定値を使います。線形の設定 EQ_OF_STATE=1 以外では換算重力を求めません。",
  "辞書に {'eq_of_state': 1, 'eos_lin_beta': 0.001} がある場合、βは0.001、重力は既定値9.80665。実際に使った二つを組で記録します。ここではファイルを読み終えた辞書から始めます。",
  ["api:f90nml.read", "ファイルから設定のまとまりを読む"], "constants(params) を書いてください。重力9.8を指定し、βを省略した辞書では (0.0008, 9.8) を返し、線形以外は None を返します。",
  "params.get('eos_lin_beta', 8e-4) と params.get('gravity', 9.80665) で、キーがないときの値を指定します。", {
    signature: "constants(params)",
    body: "    if params.get('eq_of_state') != 1:\n        return None\n    beta = params.get('eos_lin_beta', 8e-4)\n    gravity = params.get('gravity', 9.80665)\n    return beta, gravity",
    demo: "print(constants({'eq_of_state': 1, 'eos_lin_beta': 0.001}))",
    practice: "print(constants({'eq_of_state': 1, 'gravity': 9.8}))\nprint(constants({'eq_of_state': 2, 'gravity': 9.8}))",
    expected: "(0.0008, 9.8)\nNone", checks: "assert constants({'eq_of_state': 1}) == (0.0008, 9.80665)\nassert constants({'eq_of_state': 4}) is None"
  });

frFunctionStep("center-velocity", "両側の面の流速からセル中心の流速を作る",
  "セルの両端の流速を足して半分にすると、そのセルの中心で使う流速になります。面が n+1 個なら中心は n 個です。",
  "西から面の流速が [0, 2, 4] なら、セル0は (0＋2)÷2=1、セル1は (2＋4)÷2=3です。Wでは上下の二面、Vでは南北の二面を使います。",
  ["kinaco-fr-step-cgrid-faces", "面と中心の対応"], "center(faces) を実装し、面の速度 [-1, 1, 3, 5] を三つの中心の速度に変えます。",
  "先頭から最後の手前までと、二番目から最後までを zip で同時に読みます。", {
    signature: "center(faces)", body: "    return [(left + right) / 2 for left, right in zip(faces[:-1], faces[1:])]",
    demo: "print(center([0, 2, 4]))", practice: "print(center([-1, 1, 3, 5]))", expected: "[0.0, 2.0, 4.0]",
    checks: "assert center([2]) == []\nassert center([2, 4]) == [3]"
  });

frFunctionStep("weighted-mean", "層と重なる厚さで平均する",
  "各セルの値に層内の厚さを掛けて足し、厚さの合計で割ります。層内に長く含まれるセルほど平均への寄与が大きくなります。",
  "速度2と6で重なる厚さが0.25mと0.75mなら、(2×0.25＋6×0.75)÷1=5m/sです。単純平均は4で、厚さの差を反映しません。全厚さ0では平均は未計算です。",
  ["kinaco-fr-step-cut-cell", "層内に重なる厚さだけ取る"], "weighted(values, widths) を書き、値1と5、重なる厚さ0.5と1.5の平均を表示します。",
  "合計厚さが0なら NaN を返し、それ以外は重み付きの合計を厚さで割ります。", {
    imports: "from math import isnan", signature: "weighted(values, widths)",
    body: "    total = sum(widths)\n    if total == 0:\n        return float('nan')\n    return sum(value * width for value, width in zip(values, widths) if width > 0) / total",
    demo: "print(weighted([2, 6], [0.25, 0.75]))", practice: "print(weighted([1, 5], [0.5, 1.5]))", expected: "4.0",
    checks: "assert weighted([1, float('nan')], [2, 0]) == 1\nassert isnan(weighted([1, 4], [0, 0]))"
  });

const localFroudeMap = `    h = np.asarray(h, dtype=float)
    reduced = np.asarray(reduced, dtype=float)
    speed = np.hypot(u, v)
    valid = (h > 0) & (reduced > 0) & np.isfinite(h) & np.isfinite(reduced) & np.isfinite(speed)
    denominator = np.sqrt(np.where(valid, reduced * h, 1.0))
    return np.divide(speed, denominator, out=np.full_like(h, np.nan), where=valid)`;
frFunctionStep("layer-froude", "各地点の層内フルード数を地図にする",
  "層内平均の速度の大きさを √(g′×厚さ) で割ります。層がない、換算重力が正でない、欠測がある地点は NaN にします。",
  "u=3、v=4なら速さ5。g′=1、厚さ4なら分母2なので Fr=2.5です。厚さ0の地点は割らずに NaN のままです。見本の g′=1 は計算を追うための模擬入力です。研究コードでは各地点の塩分比から g′ を作り、その地点の層内平均流速を使います。下層との速度差を使う別の定義もあります。",
  ["kinaco-fr-step-weighted-mean", "厚さで流速を平均する"], "froude(u, v, h, reduced) を書き、2×2の位置ごとに計算します。0の厚さ、またはガードを満たさない場所は NaN です。",
  "np.hypot で速さを作り、np.divide の where に有効な位置を渡します。", {
    imports: "import numpy as np", signature: "froude(u, v, h, reduced)", body: localFroudeMap,
    demo: "print(froude([3, 1], [4, 0], [4, 0], [1, 1]).tolist())",
    practice: "print(froude([[2, 3], [4, 0]], [[0, 4], [0, 0]], [[4, 4], [0, 1]], [[1, 1], [1, 1]]).tolist())",
    expected: "[[1.0, 2.5], [nan, 0.0]]",
    checks: "assert np.isnan(froude([1], [0], [1], [0])[0])\nassert np.isnan(froude([float('nan')], [0], [1], [1])[0])"
  });

frFunctionStep("supercritical-area", "Frが1を超える地点の面積と到達距離を調べる",
  "Fr > 1 の領域を超臨界と呼びます。その地点の面積を足し、その中で河口から最も遠い距離を求めます。",
  "Frが [1.0, 1.1, 0.9, 2.0] なら二つ目と四つ目だけを選びます。面積は両方2m²なら4m²です。Frがちょうど1の地点や NaN は数えません。",
  ["kinaco-fr-step-layer-froude", "地図にFrを計算する"], "supercritical(fr, areas, distances) を作り、練習の4地点から面積と最大距離を求めます。条件に合う地点がなければ両方0です。",
  "zip で値・面積・距離を組にし、Fr が1より大きい組だけを残します。", {
    signature: "supercritical(fr, areas, distances)",
    body: "    selected = [(a, d) for value, a, d in zip(fr, areas, distances) if value > 1]\n    return sum(a for a, _ in selected), max((d for _, d in selected), default=0)",
    demo: "print(supercritical([1, 1.1, 0.9, 2], [2, 2, 2, 2], [0, 3, 4, 5]))",
    practice: "print(supercritical([1, 2, float('nan'), 1.5], [3, 4, 6, 7], [1, 5, 9, 4]))",
    expected: "(11, 5)", checks: "assert supercritical([1, 0.4], [5, 8], [8, 9]) == (0, 0)"
  });

frFunctionStep("save-maps", "時刻ごとの地図を値のまま保存する",
  "np.savez_compressed は複数の配列を名前付きで一つのファイルにまとめます。後で数値で比較するなら画像の色に変える前の配列を保存します。",
  "fr と seconds という名前で保存すると、np.load の戻り値の ['fr'] と ['seconds'] で取り出せます。配列の形が (2, 1, 2) なら、2時刻、南北1行、東西2列です。",
  ["kinaco-fr-step-layer-froude", "地点ごとの値を配列にする"], "save_maps(path, values, seconds) を定義し、配列に fr、時刻に seconds の名前を付けて保存します。用意した読み戻しで形と時刻を確かめます。",
  "np.savez_compressed(path, fr=values, seconds=seconds) のように、1番目に保存場所、その後ろに名前と配列を書きます。", {
    imports: "import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory", signature: "save_maps(path, values, seconds)",
    body: "    np.savez_compressed(path, fr=values, seconds=seconds)",
    demo: "with TemporaryDirectory() as folder:\n    path = Path(folder) / 'map.npz'\n    save_maps(path, np.array([[[1, 2]]]), np.array([0]))\n    with np.load(path) as loaded:\n        print(loaded['fr'].tolist())",
    practice: "with TemporaryDirectory() as folder:\n    path = Path(folder) / 'map.npz'\n    save_maps(path, np.array([[[1, 2]], [[2, 3]]]), np.array([0, 5]))\n    with np.load(path) as loaded:\n        print(loaded['fr'].shape, loaded['seconds'].tolist())",
    expected: "(2, 1, 2) [0, 5]",
    checks: "with TemporaryDirectory() as folder:\n    path = Path(folder) / 'check.npz'\n    save_maps(path, np.array([[3.0]]), np.array([7]))\n    with np.load(path) as loaded:\n        assert loaded['fr'].tolist() == [[3.0]] and loaded['seconds'].tolist() == [7]"
  });

const pulseHalfWidth = `    if len(times) < 3 or len(times) != len(rates):
        raise ValueError('時刻と流速を3組以上そろえます')
    peak = max(range(len(rates)), key=rates.__getitem__)
    halfway = rates[0] + (rates[peak] - rates[0]) / 2
    before = next((i for i in range(peak - 1, -1, -1) if rates[i] < halfway <= rates[i + 1]), None)
    after = next((i for i in range(peak, len(rates) - 1) if rates[i] >= halfway > rates[i + 1]), None)
    if before is None or after is None:
        raise ValueError('半分の高さを上りと下りの両方で確認します')
    def crossing(i):
        fraction = (halfway - rates[i]) / (rates[i + 1] - rates[i])
        return times[i] + fraction * (times[i + 1] - times[i])
    return times[peak], crossing(after) - crossing(before)`;
frFunctionStep("half-width", "パルスが半分の高さを超えている時間を測る",
  "初期値とピークの中間の高さを求め、その高さを上りと下りで横切る時刻を直線内挿し、時間差を取ります。",
  "0〜6秒の速度が [1,2,4,5,4,2,1] ならピークは3秒で、半分の高さは3。上りは1.5秒、下りは4.5秒なので幅は3秒です。これを半振幅幅と呼びます。まだ下がりきっていなければ幅は求められないので、計算を止めます。",
  ["kinaco-fr-step-interpolate-base", "二つの測定点の間を内挿する"], "peak_width(times, rates) を実装します。0〜6秒の速度 [0,1,2,6,2,1,0] で、ピークの時刻と幅を表示します。",
  "半分の高さは3です。前後で3を挟む区間を探してから、内挿を使います。", {
    signature: "peak_width(times, rates)", body: pulseHalfWidth,
    demo: "print(peak_width(list(range(7)), [1, 2, 4, 5, 4, 2, 1]))",
    practice: "print(peak_width(list(range(7)), [0, 1, 2, 6, 2, 1, 0]))", expected: "(3, 1.5)",
    checks: "assert peak_width(list(range(7)), [1, 2, 4, 5, 4, 2, 1]) == (3, 3)"
  });

frFunctionStep("normalized-time", "ピークと半振幅幅で時刻をそろえる",
  "時刻からピーク時刻を引き、半振幅幅で割ります。横軸の0が各ケースのピークに対応し、1がピークより幅一つ分後に対応します。",
  "幅5秒、ピーク10秒なら時刻5、10、15秒は −1、0、1に写ります。幅10秒、ピーク20秒なら 10、20、30秒が同じ軸位置になります。元の単位の秒は分子・分母で打ち消し合います。",
  ["kinaco-fr-step-half-width", "時間の物差しとなる半振幅幅"], "normalize(times, peak, width) を書き、幅の違う二つのケースを同じ軸上にそろえます。",
  "各値から peak を引き、width で割ります。0以下の幅は ValueError にします。", {
    signature: "normalize(times, peak, width)",
    body: "    if width <= 0:\n        raise ValueError('幅は正の値を指定します')\n    return [(t - peak) / width for t in times]",
    demo: "print(normalize([5, 10, 15], 10, 5))",
    practice: "print(normalize([3, 5, 7], 5, 2))\nprint(normalize([8, 10, 12], 10, 4))",
    expected: "[-1.0, 0.0, 1.0]\n[-0.5, 0.0, 0.5]",
    checks: "assert normalize([14], 6, 4) == [2]\nassert normalize([5], 6, 4) == [-0.25]"
  });

frFunctionStep("hovmoller", "時刻×地点の値を色で表示する",
  "pcolormesh の横に時刻、縦に地点を渡すと、色の配列は行が地点、列が時刻の順を求めます。手元が時刻×地点なら .T で行列を入れ替えます。",
  "元の配列が3時刻×4地点なら形は (3, 4)。.T は形を (4, 3) にし、例えば時刻0の地点2の値12を、図の縦の地点2・横の時刻0に置きます。こうした時間と座標の色の図をホフメラー図と呼びます。G2の縦は断面のyで色は下端の高さや鉛直塩分フラックス、G3の縦は塩分帯で色は淡水量や混合量です。",
  ["kinaco-fr-step-normalized-time", "横軸に並べる時刻"], "timeline(ax, time, locations, values) を書き、横を時刻、縦を地点とする色の図を描いてください。軸ラベルは '時刻' と '断面の位置' です。",
  "pcolormesh の3番目に values.T、shading に 'auto' を使います。", {
    imports: "import numpy as np\nimport matplotlib.pyplot as plt", signature: "timeline(ax, time, locations, values)",
    body: "    mesh = ax.pcolormesh(time, locations, values.T, shading='auto')\n    ax.set_xlabel('時刻')\n    ax.set_ylabel('断面の位置')\n    return mesh",
    demo: "fig, ax = plt.subplots()\nvalues = np.array([[10, 11, 12], [20, 21, 22]])\nmesh = timeline(ax, [0, 1], [0, 1, 2], values)\nprint(mesh.get_array().reshape(3, 2).tolist())",
    practice: "fig, ax = plt.subplots()\nvalues = np.arange(12).reshape(3, 4)\nmesh = timeline(ax, [0, 1, 2], [0, 1, 2, 3], values)\nprint(mesh.get_array().reshape(4, 3).tolist())",
    expected: "[[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]]",
    checks: "assert ax.get_xlabel() == '時刻' and ax.get_ylabel() == '断面の位置'\nassert np.array_equal(mesh.get_array().reshape(4, 3), values.T)"
  });

frFunctionStep("front-distance", "前線の線分までの距離に内外の符号を付ける",
  "32 psuの等値線を短い線分に分け、点ごとに最も近い線分までの距離を選びます。層内は負、外は正です。",
  "線分 x=1、y=0〜2 に (0, 1) から最も近いのは (1, 1) です。内側なら距離−1です。点 (1, 3) の引いた垂線は線分の外に落ちるため、端 (1, 2) までの距離1を使います。",
  ["api:contourpy.ContourGenerator.lines", "等値線を点の配列で得る"], "signed_distances(points, segments, inside) を完成させ、用意した4点から最も近い線までの距離を表示します。",
  "点を線に射影する割合を0〜1へ収めます。各線分の距離を計算して最小を取り、内側だけに負号を付けます。", {
    imports: "import numpy as np", signature: "signed_distances(points, segments, inside)",
    body: `    distances = []
    for point, low_salt in zip(points, inside):
        point = np.asarray(point)
        candidates = []
        for start, stop in segments:
            start = np.asarray(start)
            direction = np.asarray(stop) - start
            length_squared = np.dot(direction, direction)
            fraction = np.dot(point - start, direction) / length_squared if length_squared else 0
            closest = start + np.clip(fraction, 0, 1) * direction
            candidates.append(float(np.linalg.norm(point - closest)))
        distance = min(candidates, default=float('nan'))
        distances.append(-distance if low_salt else distance)
    return distances`,
    demo: "print(signed_distances([(0, 1), (1, 3)], [((1, 0), (1, 2))], [True, False]))",
    practice: "points = [(0, 0), (2, 1), (4, 2), (4, 4)]\nsegments = [((1, 0), (1, 2)), ((1, 2), (4, 2))]\nprint(signed_distances(points, segments, [True, True, False, False]))",
    expected: "[-1.0, -1.0, 0.0, 2.0]",
    checks: "assert signed_distances([(3, 0)], [((1, 0), (1, 0))], [False]) == [2]\nassert signed_distances([], [], []) == []"
  });

frFunctionStep("binned-mean", "座標の帯ごとに値の平均を出す",
  "座標で区間（ビン）を決め、入った値の和を個数で割ります。入った値が0個の区間は NaN にします。",
  "座標0.2と0.9が同じ0〜1の区間に入り、値が3と5なら平均は4です。ちょうど1は次の区間です。G1では前線からの距離、層平均塩分、河口からの距離の三通りで帯を試します。前線の内外、塩分の違い、河口からの広がりのそれぞれを見られます。",
  ["kinaco-fr-step-fw-bands", "帯の番号に分けて足す"], "binned_mean(coordinate, values, edges) を実装し、六つの位置を三つの区間に分けます。範囲外の座標は足さず、値のない区間は NaN にします。",
  "searchsorted の結果から1を引くと区間番号です。bincount を重みあり・なしで一回ずつ呼びます。", {
    imports: "import numpy as np", signature: "binned_mean(coordinate, values, edges)",
    body: `    values = np.asarray(values, dtype=float)
    codes = np.searchsorted(edges, coordinate, side='right') - 1
    count = len(edges) - 1
    valid = (codes >= 0) & (codes < count) & np.isfinite(values)
    sizes = np.bincount(codes[valid], minlength=count)
    totals = np.bincount(codes[valid], weights=values[valid], minlength=count)
    return np.divide(totals, sizes, out=np.full(count, np.nan), where=sizes > 0)`,
    demo: `values = [3, 5, 2, 6]
print('前線距離', binned_mean([-0.9, -0.2, 0.1, 1.1], values, [-1, 0, 1, 2]).round(2).tolist())
print('平均塩分', binned_mean([30, 31, 29, 30], values, [28, 30, 32, 35]).round(2).tolist())
print('河口距離', binned_mean([0.2, 1.2, 1.9, 2.3], values, [0, 1, 2, 3]).round(2).tolist())`,
    practice: "print(binned_mean([-1, 0.0, 0.5, 1.0, 2.0, 3.0], [8, 2, 4, 5, 6, 9], [0, 1, 2, 3]).tolist())",
    expected: "[3.0, 5.0, 6.0]",
    checks: "assert np.isnan(binned_mean([0], [1], [0, 1, 2])[1])\nassert binned_mean([1, 1.5], [2, 4], [1, 2]).tolist() == [3]"
  });

frFunctionStep("lag-peak", "各量の最大時刻とパルスに対する遅れを出す",
  "その量が最大になる時刻を選び、そこからパルスのピーク時刻を引きます。遅れて最大になると正です。同じ最大が続く場合はこの例では最初を使います。",
  "時刻 [0, 2, 4]、値 [1, 5, 2] なら最大は2秒。パルスのピークが1秒なら遅れは1秒です。最大値5と、その時刻2は別の情報です。",
  ["kinaco-fr-step-half-width", "元になるパルスのピーク"], "peak_lag(times, values, peak) を実装し、二つの時系列の最大時刻と遅れを表示してください。有限な値がなければ二つとも NaN です。",
  "欠測を外した後に max の key で値を見ると、組の時刻を取り出せます。", {
    imports: "from math import isfinite, isnan", signature: "peak_lag(times, values, peak)",
    body: "    pairs = [(time, value) for time, value in zip(times, values) if isfinite(value)]\n    if not pairs:\n        return float('nan'), float('nan')\n    stamp, _ = max(pairs, key=lambda pair: pair[1])\n    return stamp, stamp - peak",
    demo: "print(peak_lag([0, 2, 4], [1, 5, 2], 1))",
    practice: "print(peak_lag([0, 2, 4], [1, 1, 8], 2))\nprint(peak_lag([0, 2, 4], [7, 7, 1], 2))",
    expected: "(4, 2)\n(0, -2)",
    checks: "assert all(isnan(v) for v in peak_lag([0], [float('nan')], 2))"
  });

frFunctionStep("case-scatter", "ケースごとのピークを点で比較する",
  "横を河口のピークFr、縦を各ケースで観測した最大面積にします。点の隣にケース番号を付けると、元の実験の値を見直せます。",
  "ケース2のFrが1.2、面積3なら、横1.2、縦3の点へ '2' を置きます。点をつなぐ折れ線は時刻のように順番を持つ値の比較に向き、ここではケースごとの点を使います。",
  ["kinaco-fr-step-supercritical-area", "Frの面積を各ケースで集計する"], "case_plot(ax, fr, peak_areas, cases) を書き、練習の4ケースを散布図にしてください。軸ラベルは '河口のピークFr' と '最大面積' です。",
  "scatter の横・縦へ配列を渡し、番号と座標を zip で受けて ax.annotate で加えます。", {
    imports: "import matplotlib.pyplot as plt", signature: "case_plot(ax, fr, peak_areas, cases)",
    body: "    ax.scatter(fr, peak_areas)\n    for x, y, case in zip(fr, peak_areas, cases):\n        ax.annotate(str(case), (x, y))\n    ax.set_xlabel('河口のピークFr')\n    ax.set_ylabel('最大面積')",
    demo: "fig, ax = plt.subplots()\ncase_plot(ax, [0.8, 1.2], [2, 3], [1, 2])\nprint([label.get_text() for label in ax.texts])",
    practice: "fig, ax = plt.subplots()\ncase_plot(ax, [0.8, 1.2, 1.5, 2.0], [1, 3, 4, 6], [2, 4, 6, 8])\nprint([label.get_text() for label in ax.texts])",
    expected: "['2', '4', '6', '8']",
    checks: "assert ax.get_xlabel() == '河口のピークFr' and ax.get_ylabel() == '最大面積'\nassert ax.collections[0].get_offsets().tolist() == [[0.8, 1], [1.2, 3], [1.5, 4], [2, 6]]"
  });

const responseFixture = `import numpy as np
import matplotlib.pyplot as plt

def froude(u, v, h, reduced):
` + localFroudeMap + `

def peak_width(times, rates):
` + pulseHalfWidth + `

parameters = {'eq_of_state': 1, 'eos_lin_beta': 8e-4, 'gravity': 9.80665}
pulse_shape = np.array([0, 0.5, 1, 0.5, 0])
height = np.array([[1.0, 1.0], [1.0, 0.0]])
salinity = np.full((2, 2), 31.0)
velocity = np.array([[0.4, 0.24], [0.3, 1.0]])
cases = [(1, 0.5), (2, 1.0), (3, 1.5)]
`;
const responseEnd = `areas, reference, response_ax, cases_ax = summarize(cases)
print('河川と海の換算重力', round(reference, 6))
print('Frが1を超える面積', areas)`;
const responseSolution = `def summarize(cases):
    beta = parameters['eos_lin_beta']
    gravity = parameters['gravity']
    reference = gravity * beta * (35 - 20)
    local = gravity * beta * (35 - salinity)
    response_fig, response_ax = plt.subplots()
    cases_fig, cases_ax = plt.subplots()
    areas = []
    for case, amplitude in cases:
        times = np.arange(5)
        boundary = 0.4 * amplitude * pulse_shape
        peak, width = peak_width(times.tolist(), boundary.tolist())
        normalized = (times - peak) / width
        region = []
        for ramp in pulse_shape:
            speeds = ramp * amplitude * velocity
            field = froude(speeds, 0, height, local)
            region.append(int(np.count_nonzero(field > 1)))
        areas.append(region)
        response_ax.plot(normalized, region, label=str(case))
        mouth_peak = float(boundary.max() / np.sqrt(reference))
        cases_ax.scatter(mouth_peak, max(region))
        cases_ax.annotate(str(case), (mouth_peak, max(region)))
    response_ax.set(xlabel='正規化時刻', ylabel='Fr > 1の面積 (m²)')
    cases_ax.set(xlabel='河口のピークFr', ylabel='最大面積 (m²)')
    return areas, reference, response_ax, cases_ax`;

kinacoLesson(kinacoFr, "fr-transient-summary", "まとめ｜三つのパルス実験の応答を二枚の図にする",
  "換算重力からFrを出し、正規化時刻の図と、ピークFrでケースを比べる図を作る。",
  '<p>三つの合成ケースは強さだけが違い、各5時刻です。このまとめでは換算重力の定義として線形EOSを選びます。研究コードの既定は塩分比の定義です。<a href="index.html?lesson=kinaco-fr-step-linear-eos">換算重力</a>、<a href="index.html?lesson=kinaco-fr-step-layer-froude">地点のFr</a>、<a href="index.html?lesson=kinaco-fr-step-normalized-time">時刻をそろえる計算</a>を見返せます。</p>',
  "<p>この練習の線形EOSで河川20と海35から求めた g′ は約0.117680m/s²です。一方、地点の式では層平均の31を使うので g′ は約0.03138です。層の厚さ1mの地点は速度約0.177m/sを超えると Fr > 1 になります。最も弱いケースのピークは速度0.2の地点のみが該当します。フルード数の面積はG4、河口のピークと最大面積の比較はG5です。</p>",
  "summarize(cases) を完成させ、各ケースの5時刻で超臨界の面積を求めてください。一枚目の横軸は正規化時刻、二枚目は河口のピークFrです。面積は [[0,0,1,0,0], [0,1,3,1,0], [0,3,3,3,0]] になります。",
  "froude と peak_width は用意してあります。高さ0の場所は NaN なので面積に入りません。各時刻の面積を線で描いたあと、各ケースの最大値は散布図へ渡します。", {
    fixture: responseFixture,
    example: "local = parameters['gravity'] * parameters['eos_lin_beta'] * (35 - salinity)\nfield = froude(0.5 * velocity, 0, height, local)\nprint(field.round(2).tolist())\nprint(int(np.count_nonzero(field > 1)))",
    starter: "def summarize(cases):\n    # 設定から計算し、面積を集計して2枚の図に描く\n    pass\n\n" + responseEnd,
    solution: responseSolution + "\n\n" + responseEnd,
    expected: "河川と海の換算重力 0.11768\nFrが1を超える面積 [[0, 0, 1, 0, 0], [0, 1, 3, 1, 0], [0, 3, 3, 3, 0]]",
    checks: "assert np.isclose(reference, 0.1176798)\nassert areas == [[0, 0, 1, 0, 0], [0, 1, 3, 1, 0], [0, 3, 3, 3, 0]]\nassert len(plt.get_fignums()) == 2\nassert response_ax.get_xlabel() == '正規化時刻' and response_ax.get_ylabel() == 'Fr > 1の面積 (m²)'\nassert cases_ax.get_xlabel() == '河口のピークFr' and cases_ax.get_ylabel() == '最大面積 (m²)'\nassert len(response_ax.lines) == 3 and len(cases_ax.collections) == 3\nfor line in response_ax.lines:\n    assert np.allclose(line.get_xdata(), [-1, -0.5, 0, 0.5, 1])"
  });
