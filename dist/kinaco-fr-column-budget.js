function frAnalysisStep(id, title, rule, workedValues, prior, task, hint, source) {
  const [destination, label] = prior;
  const link = String(destination).startsWith("api:")
    ? "index.html?lesson=api-lesson&amp;api=" + encodeURIComponent(destination.slice(4))
    : "index.html?lesson=" + encodeURIComponent(destination);
  kinacoLesson(kinacoFr, "fr-step-" + id, title, rule,
    "<p>" + rule + '</p><p>前提を確認する <a href="' + link + '">' + label + "</a></p>",
    "<p>" + workedValues + "</p>", task, hint, source);
}

frAnalysisStep("cgrid-faces", "セル数から面の数を求める",
  "C格子では、塩分はセルの中心、流速はセルとセルの境目に置きます。セルが n 個並ぶと、境目は n−1 枚あり、両端を足すと面は n+1 枚です。",
  "4セルなら、西端を面0、各セルの東側を面1・2・3・4にします。例えばセル2は面2と面3に挟まれます。図の代わりに pairs がこの左右の番号を順に並べます。zは下から上、yは南から北、xは西から東です。",
  ["kinaco-grid", "セル中心と格子の座標"], "face_pairs(n) を書き、左と右の面番号を一組にしてください。n=3の場合は (0, 1)、(1, 2)、(2, 3) の順です。",
  "各セルを左から 0、1、2 と数え、右側の面には番号を一つ足します。0セルなら組はありません。", {
    example: "pairs = [(i, i + 1) for i in range(4)]\nprint(pairs)",
    starter: "def face_pairs(n):\n    pass\nprint(face_pairs(3))",
    solution: "def face_pairs(n):\n    return [(i, i + 1) for i in range(n)]\nprint(face_pairs(3))",
    expected: "[(0, 1), (1, 2), (2, 3)]",
    checks: "assert face_pairs(3) == [(0, 1), (1, 2), (2, 3)]\nassert face_pairs(0) == [] and face_pairs(1) == [(0, 1)]"
  });

frAnalysisStep("compact-face", "省かれた端の面を戻す",
  "upper は各セルの上側が保存された場合で、端の空欄は先頭に置きます。lower は各セルの下側が保存された場合で、空欄は末尾です。",
  "values が [2, 4, 6] なら upper は [None, 2, 4, 6]、lower は [2, 4, 6, None] です。None は面の値が保存されていない印です。壁で実際の流速が0だと分かる場合も、保存されていなかったこととは区別します。NumPy の小数配列では同じ印に NaN を使えます。",
  ["kinaco-fr-step-cgrid-faces", "セルと面の個数"], "expand(values, side) を作り、[5, 8] の二つの保存方法を表示してください。upper では先頭、lower では末尾に None が一つ入ります。",
  "先頭に足すときは [None] + values を返します。末尾のときは足す順番を入れ替えます。", {
    example: "values = [2, 4, 6]\nprint([None] + values)\nprint(values + [None])",
    starter: "def expand(values, side):\n    pass\nprint(expand([5, 8], 'upper'))\nprint(expand([5, 8], 'lower'))",
    solution: "def expand(values, side):\n    if side == 'upper':\n        return [None] + values\n    if side == 'lower':\n        return values + [None]\n    raise ValueError('side は upper または lower')\nprint(expand([5, 8], 'upper'))\nprint(expand([5, 8], 'lower'))",
    expected: "[None, 5, 8]\n[5, 8, None]",
    checks: "assert expand([9], 'upper') == [None, 9]\nassert expand([9], 'lower') == [9, None]"
  });

frAnalysisStep("face-mask", "両側が水の面に印を付ける",
  "内側の面は隣の2セルがどちらも水のときだけ開きます。端の面は、開境界の指定があり、内側のセルが水のときだけ開きます。",
  "wet=[True, False, True] では内側の2面はどちらも片方が陸なので閉じます。左を壁、右を開境界とすれば、結果は [False, False, False, True] です。開境界は格子の外側との出入りを許す端です。",
  ["kinaco-mask", "水域をTrueで表す"], "open_faces(wet, left, right) を書きます。[True, True, False] で左が開、右も開の場合、面0と面1の二つだけを True にします。空の列は [] を返します。",
  "左端を一つ作り、zip(wet[:-1], wet[1:]) で隣を組にします。最後に右端を足します。", {
    example: "wet = [True, False, True]\ninner = [a and b for a, b in zip(wet[:-1], wet[1:])]\nprint([False] + inner + [wet[-1]])",
    starter: "def open_faces(wet, left, right):\n    pass\nprint(open_faces([True, True, False], True, True))",
    solution: "def open_faces(wet, left, right):\n    if not wet:\n        return []\n    inner = [a and b for a, b in zip(wet[:-1], wet[1:])]\n    return [left and wet[0]] + inner + [right and wet[-1]]\nprint(open_faces([True, True, False], True, True))",
    expected: "[True, True, False, False]",
    checks: "assert open_faces([True, False], False, True) == [False, False, False]\nassert open_faces([True], True, False) == [True, False]\nassert open_faces([], True, True) == []"
  });

frAnalysisStep("diagnose-face", "閉じた面の矛盾を数えて保存方向を選ぶ",
  "閉じた面で非ゼロの流速が記録されていたら、面の割り当てと合いません。候補それぞれの矛盾を数え、一方だけ0ならその候補を選びます。",
  "閉じている面が0と2で、upper=[None, 3, 0]、lower=[3, 0, None] と比べます。upper は閉じた面に数値0しかなく0件、lower は面0に3があるので1件です。None は保存されていないので、この診断の数には入れません。両候補が0なら、この検査だけで方向は決まりません。",
  ["kinaco-fr-step-face-mask", "閉じた面を調べる"], "count_invalid(values, open_mask) を書き、[None, 2, 0, -3] と [False, True, False, False] の矛盾を数えてください。",
  "閉じている、値がある、値が0でない、の3条件がそろう面だけを数えます。", {
    example: "values = [3, 0, None]\nopen_mask = [False, True, False]\ninvalid = [v for v, wet in zip(values, open_mask) if not wet and v is not None and v != 0]\nprint(len(invalid))",
    starter: "def count_invalid(values, open_mask):\n    pass\nprint(count_invalid([None, 2, 0, -3], [False, True, False, False]))",
    solution: "def count_invalid(values, open_mask):\n    return sum(1 for v, wet in zip(values, open_mask) if not wet and v is not None and v != 0)\nprint(count_invalid([None, 2, 0, -3], [False, True, False, False]))",
    expected: "1",
    checks: "assert count_invalid([None, 3, 0], [False, True, False]) == 0\nassert count_invalid([3, 0, None], [False, True, False]) == 1"
  });

frAnalysisStep("volume-transport", "流速と面積から水の輸送を求める",
  "一秒間に面を通る水の体積は、面に垂直な流速と面積の積です。東・北・上向きを正とするので、逆向きの流速を入れると輸送も負です。",
  "厚さ2m、幅3mの面積は6m²です。流速が4m/sなら 4×6=24m³/s、−4m/sなら逆向きに −24m³/s です。流速は長さ、輸送は体積の速さを示します。",
  ["kinaco-fr-step-cgrid-faces", "流速を置く面"], "transport(speed, dz, width) を書き、二つの面の輸送を順に表示してください。流速3・厚さ2・幅5と、流速−2・厚さ1・幅4です。",
  "まず area = dz * width を作り、次の行で speed と掛けます。", {
    example: "speed, dz, width = 4, 2, 3\narea = dz * width\nprint(speed * area)",
    starter: "def transport(speed, dz, width):\n    pass\nprint(transport(3, 2, 5))\nprint(transport(-2, 1, 4))",
    solution: "def transport(speed, dz, width):\n    area = dz * width\n    return speed * area\nprint(transport(3, 2, 5))\nprint(transport(-2, 1, 4))",
    expected: "30\n-8", checks: "assert transport(0, 2, 4) == 0\nassert transport(-1, 2, 4) == -8"
  });

frAnalysisStep("face-salinity", "面の塩分を中心平均と風上で比べる",
  "中心平均は左右の塩分を足して2で割ります。風上は水が来る側を使い、流速が正なら左、負なら右の塩分を選びます。",
  "左が20、右が34なら中心平均は27です。4m/sの東向きなら風上は左の20、−4m/sなら右の34です。流速0では、どちらの塩分を選んでも輸送は0です。この見本では0の選択を左にそろえます。",
  ["kinaco-fr-step-volume-transport", "面を通る向きの符号"], "upwind(west, east, speed) を定義して、左25、右35について正向きと負向きの結果を表示してください。",
  "speed >= 0 のとき west、そうでなければ east を返します。", {
    example: "west, east, speed = 20, 34, 4\ncenter = (west + east) / 2\nupstream = west if speed >= 0 else east\nprint(center, upstream)",
    starter: "def upwind(west, east, speed):\n    pass\nprint(upwind(25, 35, 1), upwind(25, 35, -1))",
    solution: "def upwind(west, east, speed):\n    return west if speed >= 0 else east\nprint(upwind(25, 35, 1), upwind(25, 35, -1))",
    expected: "25 35", checks: "assert upwind(20, 34, -4) == 34\nassert upwind(20, 34, 0) == 20"
  });

frAnalysisStep("freshwater-transport", "水と塩分の輸送から淡水の輸送を求める",
  "基準塩分 S_ref の水を淡水0と決めます。塩分輸送を S_ref で割った分を水の輸送から引くと、残りが淡水相当の輸送です。",
  "水の輸送7m³/sで、塩分20なら塩分輸送は7×20=140です。基準35で割ると4が海水相当、引くと3が淡水相当です。同じ水量で塩分35なら淡水は0です。psu はここで用いる塩分の数値の単位です。",
  ["kinaco-fr-step-face-salinity", "面に当てはめる塩分"], "freshwater(q, salt_flux, reference) を書いてください。水14、塩分輸送280・490、基準35を使い、結果を順に表示します。",
  "q - salt_flux / reference の形です。割ってから引きます。", {
    example: "q, salinity, reference = 7, 20, 35\nsalt_flux = q * salinity\nprint(q - salt_flux / reference)",
    starter: "def freshwater(q, salt_flux, reference):\n    pass\nprint(freshwater(14, 280, 35), freshwater(14, 490, 35))",
    solution: "def freshwater(q, salt_flux, reference):\n    return q - salt_flux / reference\nprint(freshwater(14, 280, 35), freshwater(14, 490, 35))",
    expected: "6.0 0.0", checks: "assert freshwater(7, 0, 35) == 7\nassert freshwater(-7, -140, 35) == -3"
  });

frAnalysisStep("region-inventory", "箱の中の塩分と淡水を体積で重み付けする",
  "箱は収支を調べる範囲で、例えば x が1以上3未満なら列1と2を選びます。選んだ水セルで、量とセル体積を掛けて足します。",
  "塩分20で体積2のセルは塩分の蓄積40、淡水量は 2×(1−20/35) です。陸は体積に含めません。水セルの塩分が欠測なら、箱の合計が未知になるので、合計も NaN にします。",
  ["kinaco-fr-step-freshwater-transport", "基準塩分と淡水相当量"], "inventory(salt, volume, wet, start, stop) を作ります。全水深の箱をスライスした後、水セルだけの塩分・淡水相当量を二つ返してください。練習の箱はx=1から3の手前です。",
  "三つの配列を同じ [:, :, start:stop] で切り、水域の真偽配列で選びます。np.isfinite を使い、欠測を先に調べます。", {
    example: "import numpy as np\nsalt = np.array([20, 35])\nvolume = np.array([7, 7])\nprint(np.sum(salt * volume), np.sum((1 - salt / 35) * volume))",
    starter: "import numpy as np\ndef inventory(salt, volume, wet, start, stop):\n    pass\ns = np.array([[[35, 20, 35], [30, 25, 35]], [[35, 35, 35], [35, 35, 35]]], dtype=float)\nv = np.full_like(s, 7)\nw = s != 25\nprint(inventory(s, v, w, 1, 3))",
    solution: "import numpy as np\ndef inventory(salt, volume, wet, start, stop):\n    selected = wet[:, :, start:stop]\n    s = salt[:, :, start:stop][selected]\n    v = volume[:, :, start:stop][selected]\n    if not np.isfinite(s).all():\n        return (np.nan, np.nan)\n    return (float(np.sum(s * v)), float(np.sum((1 - s / 35) * v)))\ns = np.array([[[35, 20, 35], [30, 25, 35]], [[35, 35, 35], [35, 35, 35]]], dtype=float)\nv = np.full_like(s, 7)\nw = s != 25\nprint(inventory(s, v, w, 1, 3))",
    expected: "(1610.0, 3.0)", checks: "missing = s.copy()\nmissing[0, 0, 1] = np.nan\nassert np.isnan(inventory(missing, v, w, 1, 3)).all()\nassert inventory(s, v, w, 0, 0) == (0, 0)"
  });

frAnalysisStep("mouth-detect", "水域と河川の塩分の両方から河口を見つける",
  "南境界のセルを、地形で水であることと、南境界の塩分が河川の20 psuであることの両方で選びます。",
  "地形が [True, False, True, True]、塩分が [35, 20, 20, 35] なら2番のセルだけが河口です。1番にも20と書いてありますが、地形では陸です。",
  ["kinaco-fr-step-face-mask", "水と陸を境界の判定に使う"], "mouth(wet, south) を定義し、河口の位置番号を返してください。地形 [True, True, False, True]、塩分 [20, 35, 20, 20] で確かめます。",
  "enumerate で番号を取り、wet と塩分20の二つを and で調べます。", {
    example: "wet = [True, False, True, True]\nsouth = [35, 20, 20, 35]\nprint([i for i, value in enumerate(south) if wet[i] and value == 20])",
    starter: "def mouth(wet, south):\n    pass\nprint(mouth([True, True, False, True], [20, 35, 20, 20]))",
    solution: "def mouth(wet, south):\n    return [i for i, salinity in enumerate(south) if wet[i] and salinity == 20]\nprint(mouth([True, True, False, True], [20, 35, 20, 20]))",
    expected: "[0, 3]", checks: "assert mouth([True, False], [35, 20]) == []\nassert mouth([True, True], [20, 20]) == [0, 1]"
  });

frAnalysisStep("trapezoid-integral", "隣り合う時刻の平均で輸送を積分する",
  "台形公式では、二つの時刻の輸送量の平均を、その時刻の間の長さに掛けます。区間の分を全部足すと、体積の合計になります。",
  "時刻0と2秒で毎秒2と4なら平均3を2秒分で6m³。次の5秒で毎秒8なら平均6を3秒分で18m³、合計は24m³です。長すぎる空白や欠測がある区間を飛ばすと合計が小さく見えるため、全体を未計算の NaN にします。",
  ["kinaco-fr-step-volume-transport", "輸送の単位 m³/s"], "integral(seconds, rates, max_gap) を書いてください。練習は 0、1、4秒の毎秒0、4、8の積分です。間隔が上限を超える場合や有限でない値があれば NaN を返します。",
  "区間ごとに次の時刻から前の時刻を引きます。長すぎないことを確かめてから両端の平均を掛けます。", {
    example: "first = (2 + 4) / 2 * (2 - 0)\nsecond = (4 + 8) / 2 * (5 - 2)\nprint(first, second, first + second)",
    starter: "from math import isfinite\ndef integral(seconds, rates, max_gap):\n    pass\nprint(integral([0, 1, 4], [0, 4, 8], 3))",
    solution: "from math import isfinite\ndef integral(seconds, rates, max_gap):\n    total = 0.0\n    for left, right, first, last in zip(seconds[:-1], seconds[1:], rates[:-1], rates[1:]):\n        dt = right - left\n        if dt > max_gap or not (isfinite(first) and isfinite(last)):\n            return float('nan')\n        total += (first + last) / 2 * dt\n    return total\nprint(integral([0, 1, 4], [0, 4, 8], 3))",
    expected: "20.0", checks: "assert integral([0, 2, 5], [2, 4, 8], 3) == 24\nassert not isfinite(integral([0, 8], [1, 2], 3))\nassert not isfinite(integral([0, 2], [1, float('nan')], 3))"
  });

frAnalysisStep("budget-residual", "増えた量と出入りから残差を計算する",
  "残差は、箱の蓄積の変化に外へ出た量を足し、中に入った量を引いたものです。入った量と同じだけが蓄積と流出に使われると0です。",
  "箱が12から15に増え、外へ4、河口から7が入ると (15−12)+4−7=0。残差を河口流入の絶対値で割ると流入に比べたずれを読めます。この解析は固定格子で、SSHによる最上層の厚さの変化を省きます。海面が上がる場合は、それで増えた体積が蓄積に入らず、残差に寄与することがあります。",
  ["kinaco-fr-step-trapezoid-integral", "毎秒の量を時間積分する"], "residual(start, end, outlet, inlet) を書き、箱が10から15・流出7・流入12の場合と、流入が11だった場合を表示します。",
  "まず end - start で変化を求めます。inlet は中に入った正の量として引きます。", {
    example: "start, end, outlet, inlet = 12, 15, 4, 7\nchange = end - start\nprint(change + outlet - inlet)",
    starter: "def residual(start, end, outlet, inlet):\n    pass\nprint(residual(10, 15, 7, 12), residual(10, 15, 7, 11))",
    solution: "def residual(start, end, outlet, inlet):\n    change = end - start\n    return change + outlet - inlet\nprint(residual(10, 15, 7, 12), residual(10, 15, 7, 11))",
    expected: "0 1", checks: "assert residual(15, 12, 3, 0) == 0\nassert residual(10, 15, 7, 13) == -1"
  });

frAnalysisStep("mean-output", "区間の平均が付く時刻を読んで積分する",
  "ファイル名が _MEAN で終わる出力の時刻は区間の終点です。すでに平均された値には、その区間の長さだけを掛けます。",
  "2秒のファイルが毎秒3なら0〜2秒で6、5秒のファイルが毎秒6なら2〜5秒で18、合計24です。この例の2と5は点の値ではありません。台形公式のようにもう一度平均する必要はありません。",
  ["kinaco-fr-step-trapezoid-integral", "点の観測を台形公式で積分する"], "integrate_means(edges, means) を作り、境界時刻0、1、4、6と、各区間の平均2、3、4から合計を求めてください。",
  "次の境界から前の境界を引き、その区間の平均を掛けます。zip で前の境界、次の境界、平均を並べます。", {
    example: "edges = [0, 2, 5]\nmeans = [3, 6]\namounts = [mean * (right - left) for left, right, mean in zip(edges[:-1], edges[1:], means)]\nprint(amounts, sum(amounts))",
    starter: "def integrate_means(edges, means):\n    pass\nprint(integrate_means([0, 1, 4, 6], [2, 3, 4]))",
    solution: "def integrate_means(edges, means):\n    return sum(mean * (right - left) for left, right, mean in zip(edges[:-1], edges[1:], means))\nprint(integrate_means([0, 1, 4, 6], [2, 3, 4]))",
    expected: "19", checks: "assert integrate_means([0, 2, 5], [3, 6]) == 24\nassert integrate_means([0], []) == 0"
  });

const budgetFixture = `import numpy as np
# (z=1, y=4, x=5)。x の速度は東の面を保存した合成値。
compact_u = np.ones((1, 4, 5), dtype=float)
wet = np.ones_like(compact_u, dtype=bool)
south_velocity = np.array([[0.0, 0.0, 7.0, 0.0, 0.0]])
north_velocity = np.array([[0.0, 0.0, 1.0, 0.0, 0.0]])
`;
const budgetReport = `def budget(side, duration=2):
    z, y, x = compact_u.shape
    faces = np.zeros((z, y, x + 1))
    if side == 'upper':
        faces[..., 1:] = compact_u
    else:
        faces[..., :-1] = compact_u

    # 面積は1 m²。水の輸送と流速の数値が一致する。
    east_q = float(faces[..., -1].sum())
    north_q = float(north_velocity.sum())
    river_q = float(south_velocity.sum())
    output_q = east_q + north_q
    output_salt = east_q * 22 + north_q * 32
    river_salt = river_q * 20
    change_q, change_salt = 2 * duration, 20 * duration
    change_fw = change_q - change_salt / 35
    output_fw = output_q - output_salt / 35
    river_fw = river_q - river_salt / 35

    water = change_q + (output_q - river_q) * duration
    salt = change_salt + (output_salt - river_salt) * duration
    freshwater = change_fw + (output_fw - river_fw) * duration
    return water, salt, freshwater

side = select_layout(compact_u)
water, salt, freshwater = budget(side)
print('保存方向', side)
print('水・塩分・淡水の残差', tuple(round(value, 8) + 0.0 for value in (water, salt, freshwater)))`;

kinacoLesson(kinacoFr, "fr-column-budget", "まとめ｜C格子の水・塩分・淡水の収支を表にする",
  "閉じた面の流速を調べて保存方向を選び、三つの収支の残差を照合する。",
  '<p>合成の箱は1層・南北4列・東西5列です。西の面は壁、東と北は開境界で、南の1セルが河口です。<a href="index.html?lesson=kinaco-fr-step-diagnose-face">保存方向を診断する</a>、<a href="index.html?lesson=kinaco-fr-step-budget-residual">残差の決まり</a>を見返せます。</p>',
  "<p>東から毎秒4、北から1が出て、南から7が入ります。2秒で4だけ蓄積が増えるので、水の残差は 4＋(5−7)×2=0です。上側を保存した場合、西の壁の値が入力に含まれません。反対と解釈すると西の壁に毎秒4が現れ、東の出口が0になるため、流入に対するずれが大きくなります。水面に合わせた厚さの変動はこの固定格子では省きます。</p>",
  "select_layout(values) を完成させてください。values の最後の軸は西から東です。西の壁に非ゼロが現れる候補を外し、この箱では西だけが壁なので、lower に矛盾があれば 'upper' を返します。西の条件だけで両候補が残るときは ValueError にします。最後に三つの残差が0だと確認してください。",
  "lower なら先頭の値が西の壁の流速です。先頭に非ゼロがあれば upper を選びます。先頭がすべて0なら、西の壁の検査だけでは方向を決められません。", {
    fixture: budgetFixture,
    example: "values = [1, 2, 0]\nfor side, faces in [('upper', [None] + values), ('lower', values + [None])]:\n    invalid = [faces[i] for i in [0, 3] if faces[i] not in (None, 0)]\n    print(side, len(invalid))",
    starter: "def select_layout(values):\n    # 西端の条件を使ってこの箱の保存方向を診断する\n    pass\n\n" + budgetReport,
    solution: "def select_layout(values):\n    west_if_lower = values[..., 0]\n    if np.any(west_if_lower != 0):\n        return 'upper'\n    raise ValueError('西端の条件だけでは保存方向を決められません')\n\n" + budgetReport,
    expected: "保存方向 upper\n水・塩分・淡水の残差 (0.0, 0.0, 0.0)",
    checks: "assert side == 'upper' and np.allclose(budget(side), [0, 0, 0])\nassert abs(budget('lower')[0]) / (2 * 7) > 0.5\nassert np.allclose(budget(side, duration=4), [0, 0, 0])\ntry:\n    select_layout(np.zeros_like(compact_u))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('判断できない入力を確認してください')"
  });
