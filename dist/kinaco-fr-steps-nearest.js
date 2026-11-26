kinacoLesson(kinacoFr, "fr-step-nearest-water-range", "最近傍①｜基準の塩分が水柱の範囲に入るか調べる",
  "水柱にある有限な塩分の最小と最大を使い、その範囲に基準が入る列だけを残す",
  '<p>水柱とは、海の同じ横位置にある下から上までの層です。このレッスンでは、水柱ひとつを下から上へ並べた配列で表します。<a href="index.html?lesson=kinaco-mask">欠測や陸を区別するレッスン</a>で出てきた <code>np.isfinite()</code> を使い、普通の数だけを残します。最新の解析では、残した塩分の最小値と最大値のあいだに基準がある列だけを使います。最小値や最大値と基準が等しい場合も含めます。</p>',
  '<p>見本では塩分 <code>[30.0, nan, 34.0]</code> に対して <code>np.isfinite(column)</code> が <code>[True, False, True]</code> になるため、<code>column[np.isfinite(column)]</code> には <code>[30.0, 34.0]</code> が入ります。一番小さい <code>30.0</code> と一番大きい <code>34.0</code> のあいだに <code>32.0</code> があるので、最後に <code>True</code> と表示されます。たとえば全層が32未満や32より上なら <code>False</code>。全部欠測なら最小も最大も求められないため、値の個数が0の時点で <code>False</code> を返します。</p>',
  "contains_threshold(column, threshold) を完成させてください。基準は32.0です。練習用の水柱を上から順に渡した結果は [False, False, True, False, True] になります。3番目はちょうど32.0の層があり、5番目は31.0から33.0の範囲に32.0が入ります。",
  "有限な値だけを取り、個数が0なら False。それ以外は finite.min() <= threshold <= finite.max() です。", {
    fixture: "import numpy as np",
    expected: "[False, False, True, False, True]",
    example: `column = np.array([30.0, np.nan, 34.0])
finite = column[np.isfinite(column)]
minimum = finite.min()
maximum = finite.max()
print(finite.tolist())
print(minimum <= 32.0 <= maximum)`,
    starter: `def contains_threshold(column, threshold):
    finite = column[np.isfinite(column)]
    # 有効な値の個数を確認してから最小・最大を比べる
    pass

columns = [[29.0, 31.0], [33.0, 35.0], [29.0, 32.0],
           [np.nan, np.inf], [31.0, 33.0]]
print([contains_threshold(np.array(column), 32.0) for column in columns])`,
    solution: `def contains_threshold(column, threshold):
    finite = column[np.isfinite(column)]
    if finite.size == 0:
        return False
    return bool(finite.min() <= threshold <= finite.max())

columns = [[29.0, 31.0], [33.0, 35.0], [29.0, 32.0],
           [np.nan, np.inf], [31.0, 33.0]]
print([contains_threshold(np.array(column), 32.0) for column in columns])`,
    checks: `assert contains_threshold(np.array([29., 31.]), 32.) is False, "全て32未満なら範囲外です"
assert contains_threshold(np.array([33., 35.]), 32.) is False, "全て32を超えていれば範囲外です"
assert contains_threshold(np.array([29., 32.]), 32.) is True, "最大がちょうど32なら範囲内です"
assert contains_threshold(np.array([32., 35.]), 32.) is True, "最小がちょうど32でも範囲内です"
assert contains_threshold(np.array([np.nan, np.inf]), 32.) is False, "有限な値が無い列は除きます"
assert contains_threshold(np.array([31., np.nan, 33.]), 32.) is True`
  });

kinacoLesson(kinacoFr, "fr-step-nearest-salt-distance", "最近傍②｜それぞれの塩分が基準からどれだけ離れているか求める",
  "差の符号を外して距離を求め、欠測は選ばれないようにする",
  '<p>この段階では、塩分が基準からいくつ離れているかを求めます。基準を <code>32.0</code> とすると、<code>30.0 - 32.0</code> は <code>-2.0</code>、<code>34.0 - 32.0</code> は <code>2.0</code> です。離れ方の大きさは同じなので、<a href="index.html?lesson=api-lesson&amp;api=numpy.abs&amp;kind=function">np.abs()</a> で符号を外して両方とも <code>2.0</code> にします。欠測の位置も並びの中に残し、距離に <code>np.inf</code>（正の無限大）を置きます。</p>',
  '<p><code>np.where(usable, distance, np.inf)</code> の1番目は場所ごとの真偽、2番目は使える場所に置く値、3番目は使えない場所の値です。見本の <code>[30.0, nan, 34.0]</code> では、使える位置が <code>[True, False, True]</code> です。先頭と末尾の距離として <code>2.0</code> が残り、真ん中には <code>inf</code> が入り、出力は <code>[2.0, inf, 2.0]</code> です。</p>',
  "salinity_distances(column, threshold) を完成させ、[35.0, 32.0, nan, 31.0] と基準32.0を渡してください。出力は [3.0, 0.0, inf, 1.0] です。",
  "np.abs(column - threshold) で距離を作ります。np.where の条件には np.isfinite(column) を渡します。", {
    fixture: "import numpy as np",
    expected: "[3.0, 0.0, inf, 1.0]",
    example: `column = np.array([30.0, np.nan, 34.0])
threshold = 32.0
usable = np.isfinite(column)
distance = np.abs(column - threshold)
print(np.where(usable, distance, np.inf).tolist())`,
    starter: `def salinity_distances(column, threshold):
    usable = np.isfinite(column)
    # 基準からの距離を計算し、使えない位置を無限大にする
    pass

column = np.array([35.0, 32.0, np.nan, 31.0])
print(salinity_distances(column, 32.0).tolist())`,
    solution: `def salinity_distances(column, threshold):
    usable = np.isfinite(column)
    distance = np.abs(column - threshold)
    return np.where(usable, distance, np.inf)

column = np.array([35.0, 32.0, np.nan, 31.0])
print(salinity_distances(column, 32.0).tolist())`,
    checks: `assert salinity_distances(np.array([35., 32., np.nan, 31.]), 32.).tolist() == [3., 0., np.inf, 1.]
assert salinity_distances(np.array([33., 37., 35.]), 35.).tolist() == [2., 2., 0.]
assert salinity_distances(np.array([np.nan, -np.inf]), 32.).tolist() == [np.inf, np.inf]`
  });

kinacoLesson(kinacoFr, "fr-step-nearest-column-cell", "最近傍③｜塩分の距離が最小の行を一つ選ぶ",
  "使用する水柱から、塩分が基準に最も近い行番号を選ぶ",
  '<p><a href="index.html?lesson=kinaco-fr-step-nearest-water-range">基準を含む列を見つけるレッスン</a>で使う列を決め、<a href="index.html?lesson=kinaco-fr-step-nearest-salt-distance">塩分の距離を作るレッスン</a>で各層の距離を用意します。<code>np.argmin()</code> に距離を渡すと、最小の距離の値そのものではなく、その位置の番号が返ります。最小値が同じ場所が二つなら、先に現れる番号です。ここでは下から上へ並べるので、下の層が選ばれます。</p>',
  '<p>見本の距離は下から <code>[2.0, inf, 2.0]</code> です。最小は2.0で、位置は0と2にあります。<code>np.argmin(distances)</code> は先頭の位置0を返し、<code>distances[0]</code> を読むと距離2.0です。全部 <code>inf</code> の配列にも <code>np.argmin()</code> だけなら位置0を返します。練習の関数では有限な距離が一つもないとき、行番号に代えて <code>None</code> を返します。</p>',
  "nearest_row(distances) を完成させてください。練習の距離 [4.0, 1.0, 1.0, inf] は0始まりの位置1が答えです。全て無限大の列は None です。出力の1行目は 1、2行目は None にしてください。",
  "np.isfinite(distances).any() は有限な値が一つでもあれば True です。ある場合だけ np.argmin() の番号を返します。", {
    fixture: "import numpy as np",
    expected: "1\nNone",
    example: `distances = np.array([2.0, np.inf, 2.0])
row = np.argmin(distances)
print(row)
print(distances[row])`,
    starter: `def nearest_row(distances):
    # 有限な値が無ければ None、あれば距離が最小の位置を返す
    pass

print(nearest_row(np.array([4.0, 1.0, 1.0, np.inf])))
print(nearest_row(np.array([np.inf, np.inf])))`,
    solution: `def nearest_row(distances):
    if not np.isfinite(distances).any():
        return None
    return int(np.argmin(distances))

print(nearest_row(np.array([4.0, 1.0, 1.0, np.inf])))
print(nearest_row(np.array([np.inf, np.inf])))`,
    checks: `assert nearest_row(np.array([4., 1., 1., np.inf])) == 1, "最小値が同点なら最初の行です"
assert nearest_row(np.array([2., np.inf, 2.])) == 0
assert nearest_row(np.array([2., 0., 3.])) == 1
assert nearest_row(np.array([np.inf, np.inf])) is None`
  });

kinacoLesson(kinacoFr, "fr-step-nearest-flux-height", "最近傍④｜選んだセルにいちばん近いフラックスの高さを探す",
  "塩分は層の中心、フラックスは中心と中心のあいだで測るため、高さを使って対応させる",
  '<p>塩分の行とフラックスの行は、並べてある高さが違います。塩分は各層の中心、フラックスは隣り合う二つの中心の<a href="index.html?lesson=kinaco-fr-step-midpoint">中点</a>にあります。例えば中心が下から <code>[-10.0, -9.0, -3.0, -1.0]</code> m なら、二つずつ平均したフラックスの高さは <code>[-9.5, -6.0, -2.0]</code> m です。</p>',
  '<p>見本で選んだ塩分の高さは <code>-3.0</code> m です。それぞれの中点からこの高さを引いて差の符号を外すと <code>[6.5, 3.0, 1.0]</code> m になります。最小は <code>1.0</code> m で、<code>np.argmin()</code> の結果は0から数えた位置 <code>2</code>。その位置のフラックスの高さは <code>-2.0</code> m です。同じ距離なら先頭に近いもの、つまり下の中点を選びます。</p>',
  "nearest_flux_row(z_center, salinity_row) を完成させてください。中心の高さ [-12.0, -8.0, -6.0, 0.0] m と塩分の行番号2を渡します。中点は [-10.0, -7.0, -3.0] m なので、高さ -6.0 m に一番近いのは -7.0 m の中点です。その番号 1 を表示してください。中心は下から上へ並び、2個以上あります。",
  "中点の配列から z_center[salinity_row] を引いて np.abs() を使い、一番小さい値の位置を np.argmin() で求めます。", {
    fixture: "import numpy as np",
    expected: "1",
    example: `z_center = np.array([-10.0, -9.0, -3.0, -1.0])
salinity_row = 2
z_grad = (z_center[:-1] + z_center[1:]) / 2.0
salinity_height = z_center[salinity_row]
distances = np.abs(z_grad - salinity_height)
print(z_grad.tolist())
print(distances.tolist())
print(np.argmin(distances))`,
    starter: `def nearest_flux_row(z_center, salinity_row):
    z_grad = (z_center[:-1] + z_center[1:]) / 2.0
    salinity_height = z_center[salinity_row]
    # 物理的な高さの差から、中点の行番号を返す
    pass

z = np.array([-12.0, -8.0, -6.0, 0.0])
print(nearest_flux_row(z, 2))`,
    solution: `def nearest_flux_row(z_center, salinity_row):
    z_grad = (z_center[:-1] + z_center[1:]) / 2.0
    salinity_height = z_center[salinity_row]
    distances = np.abs(z_grad - salinity_height)
    return int(np.argmin(distances))

z = np.array([-12.0, -8.0, -6.0, 0.0])
print(nearest_flux_row(z, 2))`,
    checks: `assert nearest_flux_row(np.array([-12., -8., -6., 0.]), 2) == 1, "近さは行番号でなく高さで測ります"
assert nearest_flux_row(np.array([-10., -9., -3., -1.]), 2) == 2
assert nearest_flux_row(np.array([-8., -4., 0.]), 1) == 0, "距離が同じなら下の中点を選びます"
assert nearest_flux_row(np.array([-8., -4., 0.]), 2) == 1`
  });
