frFunctionStep("fw-fraction", "塩分35を基準に淡水の割合を求める",
  "セルの淡水相当の割合は 1−S/35 です。35より塩分が高いセルはマイナスで、集計するときもその符号を保ちます。",
  "20 psuなら約0.429、32なら約0.086、35なら0、36なら約−0.029。体積70m³で塩分36なら淡水相当量は −2m³です。基準より濃い分が全体の合計を下げます。",
  ["kinaco-fr-step-freshwater-transport", "基準塩分から淡水相当を決める"], "fraction(salt, reference) を使えるようにし、21、28、35、42 psu の淡水相当の割合を表示してください。",
  "np.asarray で塩分を配列にし、全部を35で割って1から引きます。負の値もそのまま返します。", {
    imports: "import numpy as np", signature: "fraction(salt, reference=35)", body: "    return 1 - np.asarray(salt) / reference",
    demo: "print(fraction([20, 32, 35, 36]).round(3).tolist())",
    practice: "print(fraction([21, 28, 35, 42]).round(3).tolist())",
    expected: "[0.4, 0.2, 0.0, -0.2]", checks: "assert np.allclose(fraction([0, 35, 70]), [1, 0, -1])"
  });

frFunctionStep("fw-depth-split", "固定深さをまたぐセルを厚さの割合で分ける",
  "深さは下ほど正です。研究の既定値2mは河口の深さに合わせています。境界までの厚さを0からセル全体の厚さに収め、セルの淡水量にその割合を掛けます。残りは境界より下です。",
  "深さ1〜3mのセルに淡水量6m³、境界2mなら、上1mと下1mに分かれるので3と3です。境界がセルの下より深いなら、全量が上側に入ります。",
  ["kinaco-fr-step-cut-cell", "セルの一部分に重なる厚さ"], "split(top, bottom, amount, limit) を実装してください。深さ1.5〜3.5mのセルを境界2mで分け、淡水量12の上側と下側を返します。",
  "上に入る厚さは min(max(limit - top, 0), bottom - top) です。割合を使って上を求め、元の量から引いて下を求めます。", {
    signature: "split(top, bottom, amount, limit)",
    body: "    thickness = bottom - top\n    above = min(max(limit - top, 0), thickness)\n    upper = amount * above / thickness\n    return upper, amount - upper",
    demo: "print(split(1, 3, 6, 2))", practice: "print(split(1.5, 3.5, 12, 2))", expected: "(3.0, 9.0)",
    checks: "assert split(1, 3, 6, 1) == (0, 6)\nassert split(1, 3, -6, 4) == (-6, 0)"
  });

frFunctionStep("fw-bands", "塩分の帯ごとに淡水量を足す",
  "塩分を境目と比べて帯の番号にし、各セルの淡水量をその帯に足します。境目と同じ塩分は右側の帯です。",
  "境目25・30・32・34に対し、塩分 [24,25,29,30,32,35] の帯は [0,1,1,2,3,4] です。重みが [4,3,2,1,1,0] なら各帯の足し算は [4,5,1,1,0] です。実解析の重みは体積×淡水の割合です。",
  ["kinaco-fr-step-zone-offshore", "境目と番号の決め方"], "bands(salt, amounts, cuts) を実装し、練習の6セルの淡水量を5つの帯に分けてください。",
  "searchsorted で帯番号を得て、bincount の weights に各セルの淡水量を渡します。minlength は境目の本数＋1です。", {
    imports: "import numpy as np", signature: "bands(salt, amounts, cuts=(25, 30, 32, 34))",
    body: "    codes = np.searchsorted(cuts, salt, side='right')\n    return np.bincount(codes, weights=amounts, minlength=len(cuts) + 1)",
    demo: "print(bands([24, 25, 29, 30, 32, 35], [4, 3, 2, 1, 1, 0]).tolist())",
    practice: "print(bands([20, 30, 31, 32, 34, 36], [3, 2, 1, 1, 0, -1]).tolist())",
    expected: "[3.0, 0.0, 3.0, 1.0, -1.0]",
    checks: "assert np.allclose(bands([25, 34], [3, -1]), [0, 3, 0, 0, -1])"
  });

frFunctionStep("fw-thickness-map", "列の淡水量を面積で割って厚さにする",
  "列の淡水相当量をその列の水平面積で割ります。m³÷m²で、厚さの単位はmです。",
  "量6m³、面積4m²なら1.5mです。量−2m³、面積4m²なら−0.5mで、基準塩分より濃い分を残します。面積が0の列は NaN にします。",
  ["kinaco-fr-step-layer-area", "水平面積の求め方"], "fresh_height(volume, area) を作り、2×2の淡水量を厚さにして表示してください。",
  "形を合わせた面積で割り、面積が0なら出力に NaN を残します。", {
    imports: "import numpy as np", signature: "fresh_height(volume, area)",
    body: "    volume = np.asarray(volume, dtype=float)\n    area = np.asarray(area, dtype=float)\n    return np.divide(volume, area, out=np.full_like(volume, np.nan), where=area > 0)",
    demo: "print(fresh_height([6, -2], [4, 4]).tolist())",
    practice: "print(fresh_height([[8, 2], [-2, 6]], [[4, 4], [4, 2]]).tolist())",
    expected: "[[2.0, 0.5], [-0.5, 3.0]]", checks: "assert np.isnan(fresh_height([0], [0])[0])"
  });

frFunctionStep("fw-face-flux", "移流と拡散を合わせて面の淡水輸送にする",
  "水が運ぶぶんは流速×淡水の割合です。塩分が拡散で入るぶんは塩分拡散を基準塩分で割って引き、この差に面積を掛けます。",
  "面積2、流速1、塩分21なら移流は1×0.4=0.4。塩分拡散7を35で割ると0.2。面積を掛けると2×(0.4−0.2)=0.4m³/sです。正負は面に決めた向きで読みます。",
  ["kinaco-fr-step-freshwater-transport", "水が運ぶ淡水の量"], "flux(area, speed, salt, diffusion) を書きます。面積4、流速1、塩分28、拡散3.5の面と、流速0で拡散だけの面の結果を返してください。",
  "移流と拡散を別々の変数にしてから、外側で面積を掛けます。", {
    imports: "from math import isclose", signature: "flux(area, speed, salt, diffusion)",
    body: "    advective = speed * (1 - salt / 35)\n    diffusive = diffusion / 35\n    return area * (advective - diffusive)",
    demo: "print(round(flux(2, 1, 21, 7), 3))",
    practice: "print(round(flux(4, 1, 28, 3.5), 3), round(flux(4, 0, 28, 3.5), 3))",
    expected: "0.4 -0.4", checks: "assert isclose(flux(2, 1, 21, 7), 0.4)\nassert flux(1, 1, 35, 0) == 0"
  });

frFunctionStep("fw-cumulative", "河口から入った量を各時刻まで積み上げる",
  "隣り合う時刻の輸送を台形公式で足し、最初は0、次からそこまでの合計を記録します。",
  "0、1、2、4秒で流入が0、2、4、4なら、区間の量は1、3、8です。最初を0にすると累積は [0,1,4,12]。長い空白の後の値は、そこまでの量が分からないので合計にも使えません。",
  ["kinaco-fr-step-trapezoid-integral", "区間の量を台形公式で出す"], "cumulative(times, rates) を実装し、時刻0、2、3、5秒と流入1、3、3、5を使って各時刻の累積を出します。",
  "totals を [0.0] で始め、区間量と1つ前の totals[-1] の和を append します。", {
    signature: "cumulative(times, rates)",
    body: "    if not times:\n        return []\n    totals = [0.0]\n    for left, right, low, high in zip(times[:-1], times[1:], rates[:-1], rates[1:]):\n        amount = (low + high) / 2 * (right - left)\n        totals.append(totals[-1] + amount)\n    return totals",
    demo: "print(cumulative([0, 1, 2, 4], [0, 2, 4, 4]))",
    practice: "print(cumulative([0, 2, 3, 5], [1, 3, 3, 5]))", expected: "[0.0, 4.0, 7.0, 15.0]",
    checks: "assert cumulative([3], [9]) == [0]\nassert cumulative([], []) == []"
  });

frFunctionStep("fw-zone-budget", "同じ境界を二つの区画で逆向きに数える",
  "区画の外へ向かう流れを正にします。左区画から右区画へ4の淡水が通ると、左では流出+4、右では流出−4です。",
  "最初に左10、右2。外から左へ3、左から右へ4、右外へ2。実解析は河口から1kmと3kmで、沖向きと同心円の二通りを集計します。左は10＋3−4=9、右は2＋4−2=4。合計の増加1は外からの3と外への2だけです。",
  ["kinaco-fr-step-budget-residual", "流出と流入の符号"], "update(left, right, inlet, between, outlet) を作ります。左が7、右が3、外から2、左から右へ5、右外へ1の結果を返してください。",
  "between は左から引き、右へ足します。負の between なら逆向きにも使えます。", {
    signature: "update(left, right, inlet, between, outlet)",
    body: "    new_left = left + inlet - between\n    new_right = right + between - outlet\n    return new_left, new_right",
    demo: "print(update(10, 2, 3, 4, 2))", practice: "print(update(7, 3, 2, 5, 1))",
    expected: "(4, 7)", checks: "assert update(5, 4, 0, -2, 0) == (7, 2)\nassert sum(update(5, 4, 1, -2, 0)) == 10"
  });

const controlImports = "from hashlib import file_digest\nfrom io import BytesIO\nfrom math import isfinite";
const controlGuard = `    for key in ('grid', 'mask', 'start', 'south_salt'):
        if pulse[key] != steady[key]:
            raise ValueError('条件が違います: ' + key)
    left_hash = file_digest(BytesIO(pulse['initial']), 'sha256').hexdigest()
    right_hash = file_digest(BytesIO(steady['initial']), 'sha256').hexdigest()
    if left_hash != right_hash:
        raise ValueError('初期条件の中身が違います')
    left = pulse['pre_south_speed']
    right = steady['pre_south_speed']
    if len(left) != len(right) or any(not (isfinite(a) and isfinite(b)) or abs(a - b) > 1e-7 for a, b in zip(left, right)):
        raise ValueError('パルス前の南境界の流速が違います')
    return True`;
const tinyControls = "base = {'grid': (1, 1, 2), 'mask': (True, True), 'start': 0, 'south_salt': 20, 'initial': b'AB', 'pre_south_speed': (1.0, 1.0)}";
frFunctionStep("control-check", "パルス前の条件を揃えてから差を取る",
  "格子・地形・開始時刻・南の塩分を照合します。初期ファイルは中身のハッシュを比べ、パルス前8時間の南の流速は許容差1e-7で比べます。8時間はパルスの入力が始まる直前です。",
  "練習では BytesIO に b'AB' を入れて、同じ二つのファイルを模擬します。名前が同じでも b'AC' ならハッシュが変わります。流速1.0と1.00000002の差は許容範囲です。条件が違うときに止めると、その差をパルスだけの効果として集計するのを防げます。",
  ["api:hashlib.file_digest", "ファイルをハッシュで照合する"], "check_control(pulse, steady) を実装し、用意した二つの条件が一致するとき True を返してください。違う条件では ValueError を出します。",
  "同じ名前の項目を順に照合します。初期条件には file_digest を使い、流速は対応する差を絶対値で比べます。", {
    imports: controlImports, signature: "check_control(pulse, steady)", body: controlGuard,
    demo: tinyControls + "\nprint(check_control(base, base.copy()))",
    practice: tinyControls + "\nclose = dict(base, pre_south_speed=(1.00000002, 1.0))\nprint(check_control(close, base))",
    expected: "True",
    checks: "for bad in (dict(base, initial=b'AC'), dict(base, pre_south_speed=(1.01, 1)), dict(base, pre_south_speed=(float('nan'), 1)), dict(base, south_salt=21)):\n    try:\n        check_control(bad, base)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError('違う開始条件を検出してください')"
  });

frFunctionStep("control-fraction", "二つの実験の差で増分の割合を出す",
  "パルスの結果から定常の結果を引き、増えた河口流入で割ります。増えた流入が小さすぎるなら割合は未計算にします。",
  "パルスで箱に13、定常で箱に7なら増えたぶんは6。河口の流入が17と7なら増えたのは10、配分は6÷10=0.6です。パルスの13をそのまま17で割ると元からあったぶんも混ざります。",
  ["kinaco-fr-step-control-check", "差を取れる実験か確認する"], "share(pulse, steady, added_inlet) を定義し、蓄積14と8、増えた流入12から配分を出します。増分が1e-8以下なら NaN にします。",
  "分母を先に調べてから、(pulse - steady) / added_inlet を返します。", {
    imports: "from math import isnan", signature: "share(pulse, steady, added_inlet)",
    body: "    if abs(added_inlet) <= 1e-8:\n        return float('nan')\n    return (pulse - steady) / added_inlet",
    demo: "print(share(13, 7, 10))", practice: "print(share(14, 8, 12))", expected: "0.5",
    checks: "assert isnan(share(10, 7, 0))\nassert share(7, 9, 4) == -0.5"
  });

frFunctionStep("chi-kz-center", "上下の拡散係数から中心間の値を求める",
  "この例ではモデルの DIFFT をセル中心の値として扱い、上下の平均をその中心間で使います。",
  "下の値0.2、上の値0.6なら平均は (0.2＋0.6)÷2=0.4m²/s です。DIFFT がセルの上面の値なら、上面の値をそのまま使うなどの対応が要ります。研究の実データにおける値の位置は確認中です。",
  ["kinaco-fr-step-midpoint", "隣り合う位置の中間を読む"], "between_centers(values) を書き、底から 0.1、0.5、0.7 の中心間の拡散係数二つを表示してください。",
  "一つ目は (0.1 + 0.5) / 2、二つ目は (0.5 + 0.7) / 2 です。", {
    signature: "between_centers(values)",
    body: "    return [(lower + upper) / 2 for lower, upper in zip(values[:-1], values[1:])]",
    demo: "print(between_centers([0.2, 0.6]))",
    practice: "print(between_centers([0.1, 0.5, 0.7]))",
    expected: "[0.3, 0.6]", checks: "assert between_centers([0.4]) == []\nassert between_centers([0, 1, 0]) == [0.5, 0.5]"
  });

frFunctionStep("chi-formula", "塩分勾配から鉛直混合の指標χを求める",
  "塩分差÷中心間距離で勾配を出し、その二乗に鉛直拡散係数の2倍を掛けます。χの単位は psu²/s です。",
  "塩分30と34が2m離れていれば、勾配は2または−2です。どちらの順でも二乗は4。K_z=0.25m²/sなら χ=2×0.25×4=2です。拡散係数は小さな塩分差が水の中で広がる速さを表します。",
  ["kinaco-fr-step-chi-kz-center", "中心間の拡散係数を求める"], "chi(lower, upper, dz, kz) を実装し、下34・上28、距離2m、拡散係数0.5からχを出してください。",
  "gradient を先に作り、gradient ** 2 を掛けます。", {
    signature: "chi(lower, upper, dz, kz)", body: "    gradient = (upper - lower) / dz\n    return 2 * kz * gradient ** 2",
    demo: "print(chi(34, 30, 2, 0.25))", practice: "print(chi(34, 28, 2, 0.5))",
    expected: "9.0", checks: "assert chi(25, 25, 2, 0.5) == 0\nassert chi(28, 34, 2, 0.5) == 9"
  });

frFunctionStep("chi-volume", "体積を掛けた混合量を層内と層外に分ける",
  "χは1体積あたりの指標です。面積×中心間の距離で体積を作って掛けます。各部分を1回ずつ足せば、層内と層外の和は全体に一致します。",
  "χ が [2, 4]、面積3m²、中心間距離が [1,2]mなら混合量は [6,24] です。二つ目だけが層内なら、内24、外6、合計30です。",
  ["kinaco-fr-step-chi-formula", "各区間のχの値"], "partition(values, areas, dz, inside) を書きます。区間ごとの混合量から、層内と層外の合計を返してください。",
  "χ×面積×距離を一つずつ求め、inside が True なら内側を足します。", {
    signature: "partition(values, areas, dz, inside)",
    body: "    upper = lower = 0.0\n    for value, area, distance, layer in zip(values, areas, dz, inside):\n        amount = value * area * distance\n        if layer:\n            upper += amount\n        else:\n            lower += amount\n    return upper, lower",
    demo: "print(partition([2, 4], [3, 3], [1, 2], [False, True]))",
    practice: "print(partition([1, 3, 2], [2, 2, 2], [1, 2, 1], [False, True, True]))",
    expected: "(16.0, 2.0)", checks: "assert sum(partition([2, 4], [3, 3], [1, 2], [False, True])) == 30\nassert partition([2], [4], [1], [False]) == (0, 8)"
  });

frFunctionStep("chi-bands", "上下の平均塩分で混合量の帯を決める",
  "χは二つのセル中心の間にあるので、その区間の塩分は両端の平均です。この平均に対応する帯へ混合量を足します。",
  "底から [34,32,30,28] なら区間の平均は [33,31,29]。境目25・30・32・34の区画番号は [3,2,1]。境目と等しい場合は右側の帯に入ります。",
  ["kinaco-fr-step-fw-bands", "番号ごとに重みを足す"], "mixture_bands(centers, amounts, cuts) を作り、塩分 [36,32,28,26] と区間の混合量 [6,4,2] を帯別に集計してください。",
  "centers[:-1] と centers[1:] を足して2で割ります。平均を searchsorted に渡します。", {
    imports: "import numpy as np", signature: "mixture_bands(centers, amounts, cuts=(25, 30, 32, 34))",
    body: "    centers = np.asarray(centers)\n    middle = (centers[:-1] + centers[1:]) / 2\n    codes = np.searchsorted(cuts, middle, side='right')\n    return np.bincount(codes, weights=amounts, minlength=len(cuts) + 1)",
    demo: "print(mixture_bands([34, 32, 30, 28], [3, 2, 1]).tolist())",
    practice: "print(mixture_bands([36, 32, 28, 26], [6, 4, 2]).tolist())",
    expected: "[0.0, 2.0, 4.0, 0.0, 6.0]", checks: "assert sum(mixture_bands([36, 32, 28, 26], [6, 4, 2])) == 12"
  });

frFunctionStep("sp-decomposition", "層平均塩分の変化を三項に分ける",
  "取り込み (32−S_p)E/V、界面の拡散 F_z/V、横からの出入り −(Q_s−S_pQ_v)/V を別に計算し、和を実測の変化率と比べます。",
  "V=4、S_p=28、E=1なら取り込み1 psu/s。F_z=2なら拡散0.5。Q_s=30、Q_v=1なら横の項は −(30−28)÷4=−0.5。全体は1 psu/sで、1秒に28から29へ変化する例と一致します。ここでのEは交換速度に界面の面積を掛けた水量です。",
  ["kinaco-fr-step-exchange-sum", "界面を通る交換の考え方"], "terms(volume, salt, exchange, diffusion, q_volume, q_salt) を実装し、練習の三項と合計を表示してください。",
  "各項を別々の名前に入れて順に返します。練習では横の項が負になることも確かめます。", {
    signature: "terms(volume, salt, exchange, diffusion, q_volume, q_salt)",
    body: "    entrained = (32 - salt) * exchange / volume\n    diffused = diffusion / volume\n    horizontal = -(q_salt - salt * q_volume) / volume\n    return entrained, diffused, horizontal",
    demo: "parts = terms(4, 28, 1, 2, 1, 30)\nprint(parts, sum(parts))",
    practice: "parts = terms(8, 30, 2, 2, 1, 34)\nprint(parts, sum(parts))",
    expected: "(0.5, 0.25, -0.5) 0.25", checks: "assert terms(4, 28, 1, 2, 1, 30) == (1, 0.5, -0.5)\nassert sum(terms(8, 30, 2, 2, 1, 34)) == (31 - 30) / 4"
  });

const mixingFixture = `import numpy as np
` + controlImports + `

def check_control(pulse, steady):
` + controlGuard + `

cuts = [25, 30, 32, 34]
time = np.array([0.0, 1.0, 2.0, 3.0])
zones = np.array([[0, 1, 2], [0, 1, 2]])
steady_field = np.broadcast_to(np.array([34.0, 32.0, 28.0])[None, :, None, None], (4, 3, 2, 3)).copy()
step_changes = time[:, None, None, None] * np.array([2.0, 0.0, 1.0])[None, None, None, :]
pulse_field = steady_field - step_changes
settings = {'grid': (3, 2, 3), 'mask': (True,) * 18, 'start': 0,
            'south_salt': 20, 'initial': b'abc', 'pre_south_speed': (1.0, 1.0, 1.0)}
pulse = dict(settings, salt=pulse_field)
steady = dict(settings, salt=steady_field)

def mixing_by_salt(field):
    # 中心間距離1m、面積1m²、Kz=0.5m²/s の合成例。
    gradient = field[1:] - field[:-1]
    amount = gradient ** 2
    middle = (field[1:] + field[:-1]) / 2
    codes = np.searchsorted(cuts, middle, side='right')
    return np.bincount(codes.ravel(), weights=amount.ravel(), minlength=5)
`;

const mixingOutput = `by_zone, integrated = compare(pulse, steady)
print('最後の淡水増分', by_zone[-1].round(3).tolist())
print('帯別の累積混合量', integrated[-1].tolist())`;
const mixingAnswer = `def compare(pulse, steady):
    check_control(pulse, steady)
    additional = (steady['salt'] - pulse['salt']) / 35
    by_zone = []
    band_rates = []
    for delta, field in zip(additional, pulse['salt']):
        column_amount = delta.sum(axis=0)
        by_zone.append(np.bincount(zones.ravel(), weights=column_amount.ravel(), minlength=3))
        band_rates.append(mixing_by_salt(field))
    rates = np.asarray(band_rates)
    dt = np.diff(time)[:, None]
    increments = (rates[:-1] + rates[1:]) * dt / 2
    integrated = np.vstack([np.zeros(5), np.cumsum(increments, axis=0)])
    return np.asarray(by_zone), integrated`;

kinacoLesson(kinacoFr, "fr-freshwater-mixing", "まとめ｜対照実験と比べて淡水の行先と混合を集計する",
  "開始条件を照合してから、淡水の増分を区画別に、混合の累積を塩分の帯別に求める。",
  '<p>各実験は3層×2行×3列、4時刻です。格子の各辺は1mです。<a href="index.html?lesson=kinaco-fr-step-control-check">開始条件の照合</a>と<a href="index.html?lesson=kinaco-fr-step-chi-bands">帯別混合</a>を見返せます。</p>',
  "<p>最後の時刻、区画0は同じ体積の6セルが各6 psu薄まり、淡水増分は36÷35m³です。区画2では各3 psuで18÷35m³です。区画1は塩分が同じなので0です。混合は塩分差の二乗を時刻ごとに集計してから、帯ごとに台形の和を取ります。</p>",
  "compare(pulse, steady) を実装します。最初に照合し、各時刻の3区画の淡水増分と、5帯の累積混合量の配列を返します。初期条件が違う場合は集計を進めません。最後は淡水 [1.029, 0.0, 0.514]、混合 [16, 156, 148, 40, 0] です。",
  "淡水は塩分の差を35で割り、深さを足してから区画で集計します。混合は用意された mixing_by_salt を使い、前後二つの時刻の平均に間隔を掛けます。累積の最初は0です。", {
    fixture: mixingFixture,
    example: "check_control(pulse, steady)\nfirst = mixing_by_salt(pulse['salt'][0])\nprint(first.tolist(), first.sum())",
    starter: "def compare(pulse, steady):\n    # 照合、区画別の増分、帯別の積分をこの順に書く\n    pass\n\n" + mixingOutput,
    solution: mixingAnswer + "\n\n" + mixingOutput,
    expected: "最後の淡水増分 [1.029, 0.0, 0.514]\n帯別の累積混合量 [16.0, 156.0, 148.0, 40.0, 0.0]",
    checks: "assert np.allclose(by_zone.sum(axis=1), ((steady_field - pulse_field) / 35).sum(axis=(1, 2, 3)))\nassert np.allclose(integrated.sum(axis=1), [0, 120, 240, 360])\nassert np.allclose(integrated[-1], [16, 156, 148, 40, 0])\ntry:\n    compare(dict(pulse, initial=b'bad'), steady)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('初期条件が違う場合に停止してください')"
  });
