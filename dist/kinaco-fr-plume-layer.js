function frFunctionStep(id, title, rule, values, prior, task, hint, lesson) {
  const {signature, body, demo, practice, expected, checks, imports = ""} = lesson;
  const header = (imports ? imports + "\n\n" : "") + "def " + signature + ":\n";
  const worked = header + body;
  frAnalysisStep(id, title, rule, values, prior, task, hint, {
    example: worked + "\n\n" + demo,
    starter: header + "    # ここに判定や計算を書く\n    pass\n\n" + practice,
    solution: worked + "\n\n" + practice, expected, checks
  });
}

const layerContiguous = `    fresh = np.asarray(salt) < threshold
    top_first = fresh[::-1]
    connected_top_first = np.logical_and.accumulate(top_first)
    return connected_top_first[::-1]`;
frFunctionStep("surface-connected", "表層から続く低塩分のセルだけを残す",
  "塩分32未満を True にし、表層から下に向かって一度でも False に当たれば、それより下は False にします。",
  "底から [29, 34, 30, 31] なら True, False, True, True。逆から読むと True, True, False, True。累積した列は True, True, False, False です。もう一度逆に戻して底から [False, False, True, True] と表示します。離れた底の29は数えません。",
  ["api:numpy.logical_and.accumulate", "途中までの and をすべて返す"], "connected(salt, threshold) を書き、底から [28, 29, 32, 31] の表層につながるセルを選んでください。",
  "塩分32は条件を満たしません。格子の下から上という順に戻して返します。", {
    imports: "import numpy as np", signature: "connected(salt, threshold)", body: layerContiguous,
    demo: "print(connected([29, 34, 30, 31], 32).tolist())", practice: "print(connected([28, 29, 32, 31], 32).tolist())",
    expected: "[False, False, False, True]",
    checks: "assert connected([31, 30], 32).tolist() == [True, True]\nassert connected([30, 32], 32).tolist() == [False, False]"
  });

const layerInterpolation = `    fraction = (threshold - s_top) / (s_below - s_top)
    return z_top + fraction * (z_below - z_top)`;
frFunctionStep("interpolate-base", "32 psuを挟む二点から層の下端を求める",
  "閾値までに塩分の差を何割進むかを求め、その割合を二つの中心の高さの差に掛けます。",
  "上の中心 −0.3m、塩分30。下の中心 −0.5m、塩分34。32は (32−30)/(34−30)=0.5 だけ進んだ地点です。上から −0.2×0.5=−0.1m移るので下端 b は −0.4mです。上下が同じ塩分だと分母が0になるので、ここでは閾値を挟む二点を使います。",
  ["kinaco-fr-step-interpolate", "二点の間を割合で求める"], "base(z_top, s_top, z_below, s_below, threshold) を定義し、高さ −0.2mの塩分31と −0.8mの塩分35から32の高さを求めます。",
  "塩分差で求めた fraction は1/4です。高さの差を同じ割合だけ進めます。", {
    imports: "from math import isclose", signature: "base(z_top, s_top, z_below, s_below, threshold)", body: layerInterpolation,
    demo: "print(round(base(-0.3, 30, -0.5, 34, 32), 2))", practice: "print(round(base(-0.2, 31, -0.8, 35, 32), 2))",
    expected: "-0.35", checks: "assert isclose(base(-0.3, 30, -0.5, 34, 32), -0.4)\nassert isclose(base(-0.3, 30, -0.5, 32, 32), -0.5)"
  });

const layerClassificationImports = `from enum import IntEnum
from math import isfinite

class LayerColumn(IntEnum):
    LAND = 0
    INTERFACE = 1
    EMPTY = 2
    BED = 3
    UNDEFINED = 4`;
const layerClassification = `    if not salt:
        return LayerColumn.LAND
    if not all(isfinite(value) for value in salt):
        return LayerColumn.UNDEFINED
    fresh = [value < 32 for value in reversed(salt)]
    hit_salt = False
    for low in fresh:
        if low and hit_salt:
            return LayerColumn.UNDEFINED
        if not low:
            hit_salt = True
    if not fresh[0]:
        return LayerColumn.EMPTY
    if all(fresh):
        return LayerColumn.BED
    return LayerColumn.INTERFACE`;
frFunctionStep("classify-column", "水柱を五種類に分ける",
  "水のない列はLANDです。欠測または表層とつながらない低塩分水がある列を先にUNDEFINEDに分け、残りを下端の場所で分類します。",
  "空の列はLAND=0、底から [34, 29] は途中で32に達するのでINTERFACE=1、[34, 32] は表層が32なのでEMPTY=2、[30, 29] はBED=3です。[28, 34, 29] では途中の34の下に28が離れているのでUNDEFINED=4です。欠測は測れていない値で、0とは区別します。",
  ["api:enum.IntEnum", "名前の付いた整数"], "classify(salt) を完成させ、表層から低塩分が続くかを確かめた上で用意した5列を分類します。配列に入れる場面を想定して番号で表示します。",
  "空と欠測を先に確かめます。表層から下へ進み、塩分32以上に出会った後で低塩分が現れれば未定義です。", {
    imports: layerClassificationImports, signature: "classify(salt)", body: layerClassification,
    demo: "print(classify([34, 30]).name, classify([34, 32]).name)",
    practice: "columns = [[], [33, 31], [35, 32], [31, 29], [29, 34, 30]]\nprint([int(classify(column)) for column in columns])",
    expected: "[0, 1, 2, 3, 4]", checks: "assert classify([35, float('nan')]) == LayerColumn.UNDEFINED\nassert classify([29, 32]) == LayerColumn.UNDEFINED"
  });

frFunctionStep("cut-cell", "下端より上だけを切り出して体積にする",
  "各セルの上面から下端 b を引いて重なりを求めます。厚さより大きいときはセル全体、0以下なら層に入らないセルです。",
  "上面が −1mと0m、各厚さ1m、b=−1.25mなら差は0.25と1.25です。0〜1mに収めると [0.25, 1.0] になります。面積4m²を掛ければ体積は1m³と4m³です。",
  ["kinaco-fr-step-interpolate-base", "層の下端 b を計算する"], "overlap(tops, dz, b) を実装し、上面 −2、−1、0m、厚さ各1m、b=−1.5m における各セルの厚さを返してください。",
  "np.clip の第1引数に tops - b、下限に0、上限にdzを渡します。", {
    imports: "import numpy as np", signature: "overlap(tops, dz, b)", body: "    return np.clip(np.asarray(tops) - b, 0, dz)",
    demo: "print(overlap([-1, 0], 1, -1.25).tolist())", practice: "print(overlap([-2, -1, 0], 1, -1.5).tolist())",
    expected: "[0.0, 0.5, 1.0]", checks: "assert overlap([-1, 0], 1, 0).tolist() == [0, 0]\nassert overlap([-1, 0], 1, -3).tolist() == [1, 1]"
  });

frFunctionStep("layer-area", "層がある列を数えて面積を求める",
  "INTERFACE と BED の列では層に厚みがあるので、その列の水平面積を足します。その面積と同じ円の半径は √(面積÷π) です。",
  "分類の2行が [0, 1, 2] と [3, 1, 2] なら層がある列は3つです。各セルの面積4m²なら合計12m²、同じ面積の円の半径は約1.954mです。EMPTY は厚さ0なので面積に含めません。",
  ["kinaco-fr-step-classify-column", "水柱の番号を分類する"], "area(codes, dx, dy) を実装してください。練習は3×3、各セルの幅2mと3mです。層のある面積と等価半径を表示します。",
  "番号1と3を数え、dx と dy を掛けます。円の面積は π×半径² です。", {
    imports: "from math import pi, sqrt", signature: "area(codes, dx, dy)", body: "    columns = sum(state in (1, 3) for row in codes for state in row)\n    return columns * dx * dy",
    demo: "total = area([[0, 1, 2], [3, 1, 2]], 2, 2)\nprint(total, round(sqrt(total / pi), 3))",
    practice: "total = area([[0, 1, 2], [1, 2, 3], [0, 2, 1]], 2, 3)\nprint(total, round(sqrt(total / pi), 3))",
    expected: "24 2.764", checks: "assert area([[0, 2], [2, 0]], 3, 7) == 0\nassert area([[1, 3]], 2, 3) == 12"
  });

frFunctionStep("layer-salinity", "層内の淡水量から平均塩分を計算する",
  "体積 V に占める淡水相当量の割合を出し、1から引いて基準塩分35を掛けると層平均塩分になります。",
  "層が14m³あり、淡水相当量が4m³なら淡水の割合は4÷14。35×(1−4÷14)=25 psuです。平均を出す分母の体積が0なら、塩分の平均は決められません。",
  ["kinaco-fr-step-freshwater-transport", "塩分35で淡水が0になる決まり"], "mean_salt(volume, freshwater) を書き、体積35m³で淡水相当量が5m³の層の平均を表示してください。層がなければ NaN です。",
  "volume == 0 を先に調べます。volume に値があれば式を使います。", {
    imports: "from math import isclose, isnan", signature: "mean_salt(volume, freshwater)",
    body: "    if volume == 0:\n        return float('nan')\n    fraction = freshwater / volume\n    return 35 * (1 - fraction)",
    demo: "print(round(mean_salt(14, 4), 2))", practice: "print(round(mean_salt(35, 5), 2))", expected: "30.0",
    checks: "assert isclose(mean_salt(14, 4), 25)\nassert isnan(mean_salt(0, 0))"
  });

frFunctionStep("reach", "層が最も遠くまで達した距離を求める",
  "層がある場所だけを選び、河口から各点までの直線距離の最大を返します。層がなければこの見本の到達距離は0です。",
  "河口が (0, 0)、層のある点が (3, 4) なら距離は5。層のない点 (20, 20) はどれだけ遠くても候補から外します。直線距離は hypot(横の差, 縦の差) で計算できます。",
  ["kinaco-fr-step-layer-area", "面積に含める列を選ぶ"], "reach(mouth, columns) を作ります。河口は (1, 1)、各組は (x, y, 分類番号) です。用意した列で一番遠い層の距離を表示してください。",
  "分類が1か3の列を選び、河口からの座標差を hypot に渡します。", {
    imports: "from math import hypot", signature: "reach(mouth, columns)",
    body: "    distances = [hypot(x - mouth[0], y - mouth[1]) for x, y, state in columns if state in (1, 3)]\n    return max(distances, default=0.0)",
    demo: "print(reach((0, 0), [(3, 4, 1), (20, 20, 2)]))",
    practice: "print(reach((1, 1), [(1, 2, 1), (4, 5, 3), (12, 12, 2)]))",
    expected: "5.0", checks: "assert reach((0, 0), [(3, 4, 2)]) == 0\nassert reach((0, 0), [(3, 4, 3)]) == 5"
  });

frFunctionStep("zone-offshore", "河口からの沖向きの距離で区切る",
  "南から北へ伸びる距離を y 座標の差で求めます。境目は広い方の区画に含めます。",
  "河口 y=0m、y=900、1000、3000m なら番号は0、1、2です。x の値で面の南北の位置が変わらないため、x 方向に離れていても区画は同じです。",
  ["kinaco-fr-step-reach", "河口からの距離を測る"], "offshore(y, mouth_y) を完成させ、河口 y=200m と各位置を使って区画番号を返してください。",
  "まず差を出し、np.searchsorted へ境目と差を渡します。ちょうど境目なら side='right' により次の区画です。", {
    imports: "import numpy as np", signature: "offshore(y, mouth_y)",
    body: "    distance = np.asarray(y) - mouth_y\n    return np.searchsorted([1000, 3000], distance, side='right')",
    demo: "print(offshore([900, 1000, 3000], 0).tolist())", practice: "print(offshore([1100, 1200, 3199, 3200], 200).tolist())",
    expected: "[0, 1, 1, 2]", checks: "assert offshore([200, 1200, 3200], 200).tolist() == [0, 1, 2]"
  });

frFunctionStep("zone-radial", "河口を中心とする円で区切る",
  "河口からの直線距離を使えば、南北の距離が同じでも東西に離れた列を別の区画にできます。",
  "河口 (0, 0) から (0, 800) は800mで区画0、(1500, 800) は√(1500²＋800²)=1700mで区画1です。沖向きだけなら両方800mで区画0です。",
  ["kinaco-fr-step-zone-offshore", "直線の境目と区画番号"], "radial(x, y, mouth_x, mouth_y) を書き、用意した3点が内側・中間・外側のどこに入るか確かめてください。",
  "np.hypot で各点から河口までの直線距離を作り、1000と3000を境に番号へ変えます。", {
    imports: "import numpy as np", signature: "radial(x, y, mouth_x, mouth_y)",
    body: "    distance = np.hypot(np.asarray(x) - mouth_x, np.asarray(y) - mouth_y)\n    return np.searchsorted([1000, 3000], distance, side='right')",
    demo: "print(radial([0, 1500], [800, 800], 0, 0).tolist())",
    practice: "print(radial([100, 700, 2500], [200, 1000, 2000], 100, 200).tolist())",
    expected: "[0, 1, 2]", checks: "assert radial([0, 3000], [1000, 0], 0, 0).tolist() == [1, 2]"
  });

frFunctionStep("undefined-propagates", "未定義の列が全体の量に及ぼす影響を確かめる",
  "EMPTY の列は厚さが0と分かっています。UNDEFINED は厚さそのものが分からないため、一つでもあれば全列の合計も未定義にします。",
  "厚さ0、1、2なら合計3mです。中央が不明なら 0＋不明＋2 の答えは決まりません。np.nansum は不明の値を足さないので2を出しますが、この教材の全体の値としては使いません。",
  ["kinaco-fr-step-classify-column", "層がない列と未定義の列"], "total_with_state(values, codes) を書きます。未定義を含む場合は NaN、含まない場合は既知の合計を返します。",
  "分類番号4が codes に入っているかを足す前に調べます。", {
    imports: "from math import isnan", signature: "total_with_state(values, codes)",
    body: "    if 4 in codes:\n        return float('nan')\n    return sum(values)",
    demo: "print(total_with_state([0, 1, 2], [2, 1, 3]))",
    practice: "print(total_with_state([2, 0, 3], [1, 2, 3]))\nprint(total_with_state([2, 0, 3], [1, 4, 3]))",
    expected: "5\nnan", checks: "assert total_with_state([0], [2]) == 0\nassert isnan(total_with_state([0], [4]))"
  });

frFunctionStep("base-motion", "下端の時間変化から交換の一項を求める",
  "中央の時刻では両隣の b の差をその時間差で割ります。交換式で使う項は −∂b/∂t なので最後に符号を反転します。",
  "0秒で −0.2m、2秒で −0.6mなら b の変化は −0.4m、平均で −0.2m/s。負号を付けると +0.2m/sです。下端が下がると、一番上から下端までの厚さが増えます。",
  ["kinaco-fr-step-gradient", "変化を距離で割る考え方"], "motion(before, after, start, end) を定義してください。b が −0.5m から −1.5m、時刻0から4秒で動いたときの項を表示します。",
  "b の差を時間差で割ってから負にします。", {
    imports: "from math import isclose", signature: "motion(before, after, start, end)", body: "    return -(after - before) / (end - start)",
    demo: "print(round(motion(-0.2, -0.6, 0, 2), 2))", practice: "print(motion(-0.5, -1.5, 0, 4))",
    expected: "0.25", checks: "assert isclose(motion(-0.2, -0.6, 0, 2), 0.2)\nassert motion(-2, -2, 0, 1) == 0"
  });

frFunctionStep("slope-advection", "傾いた下端を横切る流れの項を求める",
  "東西の b の差を位置の差で割り、傾きを出します。その傾きと下端での東向き流速を掛け、符号を反転します。",
  "左の b が −1m、右が −0.5m、距離2mなら傾き0.25。流速2m/sを掛けて負にすると −0.5m/sです。界面が水平なら、流速だけが強くてもこの項は0です。",
  ["kinaco-fr-step-base-motion", "傾きと符号"], "advection(left, right, dx, speed) を書き、下端−1.2、−0.4m、距離4m、流速1.5m/sから結果を表示してください。",
  "slope = (right - left) / dx を作り、-speed * slope を返します。", {
    imports: "from math import isclose", signature: "advection(left, right, dx, speed)", body: "    slope = (right - left) / dx\n    return -speed * slope",
    demo: "print(advection(-1, -0.5, 2, 2))", practice: "print(round(advection(-1.2, -0.4, 4, 1.5), 2))",
    expected: "-0.3", checks: "assert advection(-1, -1, 2, 7) == 0\nassert isclose(advection(-1, -0.5, 2, -2), 0.5)"
  });

frFunctionStep("exchange-sum", "四つの項を足して界面の交換を求める",
  "鉛直流 w_b に、界面の時間変化と水平移流の三つの符号付きの項を足します。層なしと海底到達は界面がないので0です。",
  "w_b = 0.3、時間項 −0.2、東西項 −0.1、南北項0なら打ち消し合って約0です。水と同じように動く下端を水が横切っていない例です。上向きの交換が正です。",
  ["kinaco-fr-step-slope-advection", "交換の水平移流項"], "exchange(w, motion, x_term, y_term, state) を書き、界面のある列と、海底まで層が達する列の結果を出してください。",
  "INTERFACE の番号1の場合に四つを足します。UNDEFINED の番号4は NaN です。", {
    imports: "from math import isclose, isnan", signature: "exchange(w, motion, x_term, y_term, state)",
    body: "    if state == 4:\n        return float('nan')\n    if state != 1:\n        return 0.0\n    return w + motion + x_term + y_term",
    demo: "print(round(exchange(0.3, -0.2, -0.1, 0, 1) + 0.0, 6))",
    practice: "print(round(exchange(0.6, -0.2, -0.1, 0.1, 1), 2), exchange(0.6, -0.2, -0.1, 0.1, 3))",
    expected: "0.4 0.0", checks: "assert isclose(exchange(0.3, -0.2, -0.1, 0, 1), 0, abs_tol=1e-10)\nassert isnan(exchange(0, 0, 0, 0, 4))"
  });

frFunctionStep("face-base", "横の面の下端を平均か風上から決める",
  "横の面での層の下端は、両側の下端の平均か、流れが来る側の下端で決めます。",
  "左の層の下端が −2m、右は層がなく b=0。平均なら −1m。東向きなら左が風上なので −2m、西向きなら右で0mです。前線の面ではこの違いが輸送に影響します。",
  ["kinaco-fr-step-face-salinity", "中心平均と風上の違い"], "face_base(left, right, speed, mode) を書き、左 −3m・右0m・流速−1で平均と風上の結果を表示します。",
  "mode が 'mean' なら平均です。'upwind' は流速の符号で左か右を選びます。", {
    signature: "face_base(left, right, speed, mode)",
    body: "    if mode == 'mean':\n        return (left + right) / 2\n    if mode == 'upwind':\n        return left if speed >= 0 else right\n    raise ValueError('mode は mean または upwind')",
    demo: "print(face_base(-2, 0, 1, 'mean'), face_base(-2, 0, 1, 'upwind'))",
    practice: "print(face_base(-3, 0, -1, 'mean'), face_base(-3, 0, -1, 'upwind'))",
    expected: "-1.5 0", checks: "assert face_base(-2, 0, 1, 'upwind') == -2\nassert face_base(-2, 0, -1, 'mean') == -1"
  });

const plumeLayerFixture = "import numpy as np\n" + layerClassificationImports + "\n\ndef classify(salt):\n" + layerClassification + `
def base(z_top, s_top, z_below, s_below, threshold):
` + layerInterpolation + `

z_centers = [-3.5, -2.5, -1.5, -0.5]
cell_tops = np.array([-3.0, -2.0, -1.0, 0.0])
x = np.array([500, 1500, 2500, 3500])
y = np.array([500, 500, 500, 500])
cuts = [1000, 3000]
offshore = np.searchsorted(cuts, y, side='right')
radial = np.searchsorted(cuts, np.hypot(x, y), side='right')

def snapshot(active):
    wet = [35.0, 35.0, 34.0, 30.0]
    empty = [35.0, 35.0, 35.0, 35.0]
    return np.array([wet if i < active else empty for i in range(4)]).T[:, None, :]

def column_info(salt):
    state = classify(list(salt))
    if state == LayerColumn.BED:
        return state, -4.0
    if state != LayerColumn.INTERFACE:
        return state, 0.0
    upper = next(i for i in range(3, 0, -1) if salt[i - 1] >= 32)
    return state, base(z_centers[upper], salt[upper], z_centers[upper - 1], salt[upper - 1], 32)
`;

const plumeReport = `for count in (1, 2, 3):
    states, area, depth, mean_salt, zones = summarize(snapshot(count))
    print(states, area, round(depth, 3), round(mean_salt, 3), zones)`;
const plumeSummary = `def summarize(field):
    states = []
    area_weights = []
    volume = 0.0
    freshwater = 0.0
    for col in field[:, 0, :].T:
        state, b = column_info(col)
        states.append(int(state))
        present = state in (LayerColumn.INTERFACE, LayerColumn.BED)
        area_weights.append(float(present))
        if present:
            thickness = np.clip(cell_tops - b, 0, 1)
            volume += float(thickness.sum())
            freshwater += float((thickness * (1 - col / 35)).sum())

    area = sum(area_weights)
    groups = [np.bincount(zones, weights=area_weights, minlength=3).tolist() for zones in (offshore, radial)]
    if not area or LayerColumn.UNDEFINED in states:
        return states, area, float('nan'), float('nan'), groups
    return states, area, volume / area, 35 * (1 - freshwater / volume), groups`;

kinacoLesson(kinacoFr, "fr-plume-layer", "まとめ｜広がる32 psuの層を三時刻で集計する",
  "分類・面積・平均厚さ・平均塩分と、二通りの区画の面積を時系列にする。",
  '<p>4層×1行×4列の合成データです。<a href="index.html?lesson=kinaco-fr-step-classify-column">水柱の分類</a>、<a href="index.html?lesson=kinaco-fr-step-cut-cell">下端より上の厚さ</a>、<a href="index.html?lesson=kinaco-fr-step-zone-radial">二通りの区画</a>を使います。</p>',
  "<p>1時刻目は1列だけ表層が30、下の中心は34。下端は −1mで厚さ1mです。層は面積1km²、平均塩分30。2時刻目には同じ厚さと塩分の列が一つ増えます。体積は100万m³を単位に計算しているので、km² の面積で割った厚さがmになります。EMPTYの列は厚さ0で、未定義の列とは別に扱います。</p>",
  "summarize(field) を完成させ、分類のリスト、面積km²、平均厚さm、平均塩分psu、沖向きと同心円の区画別面積を返してください。層の面積は1、2、3の順に増え、厚さ1mと塩分30は変わりません。",
  "column_info が列の分類と下端を返します。分類1か3だけを面積と体積に数えます。区画の番号と各列の面積を np.bincount に渡せば区画別に足せます。", {
    fixture: plumeLayerFixture,
    example: "field = snapshot(1)\nfor column in field[:, 0, :].T:\n    state, bottom = column_info(column)\n    print(state.name, bottom)",
    starter: "def summarize(field):\n    # 用意された column_info と各区画の配列を使う\n    pass\n\n" + plumeReport,
    solution: plumeSummary + "\n\n" + plumeReport,
    expected: "[1, 2, 2, 2] 1.0 1.0 30.0 [[1.0, 0.0, 0.0], [1.0, 0.0, 0.0]]\n[1, 1, 2, 2] 2.0 1.0 30.0 [[2.0, 0.0, 0.0], [1.0, 1.0, 0.0]]\n[1, 1, 1, 2] 3.0 1.0 30.0 [[3.0, 0.0, 0.0], [1.0, 2.0, 0.0]]",
    checks: "areas = []\nfor n in (1, 2, 3):\n    codes, area, thickness, salt, zones = summarize(snapshot(n))\n    assert codes == [1] * n + [2] * (4 - n)\n    assert np.isclose(thickness, 1) and np.isclose(salt, 30)\n    assert all(np.isclose(sum(group), area) for group in zones)\n    areas.append(area)\nassert areas == [1, 2, 3]\nbroken = snapshot(2)\nbroken[0, 0, 3] = np.nan\nassert np.isnan(summarize(broken)[2])"
  });
