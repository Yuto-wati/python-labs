/* research-history: plume.interface_band */
const frNearestBandFixture = `import numpy as np

def nearest_salinity_cells(salt, threshold):
    finite = np.isfinite(salt)
    difference = np.where(finite, np.abs(salt - threshold), np.inf)
    rows = np.argmin(difference, axis=0)
    columns = np.arange(salt.shape[1])
    minimum = np.min(np.where(finite, salt, np.inf), axis=0)
    maximum = np.max(np.where(finite, salt, -np.inf), axis=0)
    valid = (minimum <= threshold) & (threshold <= maximum) & np.isfinite(difference[rows, columns])
    selected = np.zeros_like(salt, dtype=bool)
    selected[rows[valid], columns[valid]] = True
    distance = np.full(salt.shape[1], np.nan)
    distance[valid] = difference[rows[valid], columns[valid]]
    return selected, distance

def sum_selected_band(values, selected, width):
    band = np.zeros_like(selected, dtype=bool)
    rows, columns = np.nonzero(selected)
    for offset in range(-width, width + 1):
        shifted = rows + offset
        inside = (shifted >= 0) & (shifted < values.shape[0])
        band[shifted[inside], columns[inside]] = True
    finite = np.isfinite(values)
    totals = np.sum(np.where(band & finite, values, 0.0), axis=0)
    invalid = ~selected.any(axis=0) | (band & ~finite).any(axis=0)
    totals[invalid] = np.nan
    return totals, band

practice_salt = np.array([
    [29., 30., 33., 29., np.nan, 31.],
    [31., 30., 34., 32., np.nan, np.nan],
    [35., 31., 35., 34., np.nan, 33.],
    [36., 31., 34., 35., np.nan, np.nan],
])
practice_z = np.array([-9., -7., -3., -2.])
center_values = np.array([
    [1., 20., 30., 4., 10., 7.],
    [2., 21., 31., -5., 11., 8.],
    [3., 22., 32., 6., 12., 8.],
    [4., 23., 33., 7., 13., 9.],
])
flux_values = np.array([
    [4., 20., 70., 5., 40., 8.],
    [-4., 21., 71., -2., 41., np.nan],
    [90., 22., 72., 1., 42., 22.],
])`;

const frNearestBandSolution = `def nearest_band_profile(salt, values, z_center, threshold, width, *, location):
    if salt.ndim != 2 or salt.shape[0] < 1 or not np.isfinite(threshold):
        raise ValueError("塩分の断面と有限な閾値が必要です")
    if not isinstance(width, int) or width < 0:
        raise ValueError("幅は0以上の整数です")
    selected, distance = nearest_salinity_cells(salt, threshold)
    if location == "center":
        if values.shape != salt.shape:
            raise ValueError("中心の値は塩分と同じ形です")
        value_positions = selected
    elif location == "flux":
        nz, ny = salt.shape
        z_center = np.asarray(z_center)
        if nz < 2 or values.shape != (nz - 1, ny):
            raise ValueError("フラックスの行は塩分より1つ少なくします")
        if z_center.shape != (nz,) or not np.all(np.isfinite(z_center)) or not np.all(np.diff(z_center) > 0):
            raise ValueError("中心の高さを下から上へ昇順に並べます")
        z_grad = (z_center[:-1] + z_center[1:]) / 2
        rows, columns = np.nonzero(selected)
        value_positions = np.zeros_like(values, dtype=bool)
        if rows.size:
            differences = np.abs(z_grad[:, None] - z_center[rows][None, :])
            nearest_rows = np.argmin(differences, axis=0)
            value_positions[nearest_rows, columns] = True
    else:
        raise ValueError("location は center または flux です")

    totals, band = sum_selected_band(values, value_positions, width)
    return totals, selected, band, distance`;

const frNearestBandDisplay = `for location, values in [("center", center_values), ("flux", flux_values)]:
    totals, selected, band, distance = nearest_band_profile(
        practice_salt, values, practice_z, 32.0, 1, location=location
    )
    print(location, totals.tolist())
print("32との差", distance.tolist())`;

kinacoLesson(kinacoFr, "fr-interface-nearest", "最新版Fr｜選んだセルの上下を集計する",
  "塩分で選んだ位置を使い、中心の値と中間のフラックスをそれぞれの高さで集計する",
  `<p>先に<a href="index.html?lesson=kinaco-fr-step-nearest-water-range">32が水域の塩分範囲に入るか</a>、<a href="index.html?lesson=kinaco-fr-step-nearest-column-cell">どの塩分セルを選ぶか</a>、<a href="index.html?lesson=kinaco-fr-step-nearest-flux-height">フラックスの位置をどの高さで選ぶか</a>を練習します。<a href="https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/src/plume/interface_band.py">plume.interface_band の nearest_flux_band_sum で使う集計</a>を、小さな断面で組み立てます。</p>
  <p>塩分は4行6列です。1行が一つの高さ、1列が一つの水柱です。陸地や値が分からない場所を <code>np.nan</code> で示します。<code>nearest_salinity_cells</code> は各列で選んだ塩分セルの印と、基準32との差を返す準備済みの関数です。<code>sum_selected_band</code> には集計する値、基準位置の印、上下の行幅を渡します。選んだ帯に欠測があれば合計を <code>nan</code> にします。</p>`,
  `<table><thead><tr><th>例題の対象</th><th>集計までの順番</th></tr></thead><tbody>
  <tr><td>列0の塩分</td><td>下から29、31、35、36です。範囲29〜36に32が入り、32との差は順に3、1、3、4です。行1の31を選びます。</td></tr>
  <tr><td>列0の中心変数</td><td>行1を中心に幅1で行0〜2を使います。値1、2、3を足し、出力は6.0です。</td></tr>
  <tr><td>列0のフラックス</td><td>塩分セルの高さは−7 mです。フラックスの高さは−8、−5、−2.5 mなので、最も近い−8 mの行0を選びます。下側に行はないので幅1では行0〜1を使い、4と−4の合計は0.0です。</td></tr>
  <tr><td>列1・2・4</td><td>どの中心も選びません。列1は有効な塩分がすべて32未満、列2はすべて32より大きく、列4はすべて欠測です。合計は <code>nan</code> です。</td></tr>
  <tr><td>列5</td><td>有効な31と33の間に欠測があっても、範囲に32が入るので塩分セルは選びます。31と33は同じ差なので下側の31が選ばれます。フラックスの帯の中に欠測があるため、フラックスの合計は <code>nan</code> です。</td></tr>
  </tbody></table><p>実解析の既定値は上下3行です。ここでは範囲と足す値を目で確認できるよう幅1で練習します。</p>`,
  "nearest_band_profile を書いてください。塩分から選んだセルを取得し、location が center なら同じ行、flux なら物理的に最も近い層の中間を集計の基準にします。合計、選んだ塩分セル、集計した帯、塩分の差をこの順で返してください。中心変数とフラックスで配列の形を検査し、フラックスの高さは昇順に限定します。",
  "まず nearest_salinity_cells に salt と threshold を渡します。flux で選ぶのは値の添字ではなく高さです。z_grad の各高さと選択済みセルの高さの差を並べ、列ごとの最小を np.argmin(..., axis=0) で選びます。最後に両方の処理で sum_selected_band を呼べます。", {
    fixture: frNearestBandFixture,
    example: frNearestBandSolution + "\n\n" + frNearestBandDisplay,
    starter: `def nearest_band_profile(salt, values, z_center, threshold, width, *, location):
    # 塩分の位置を選び、中心または層の中間で集計します。
    pass

` + frNearestBandDisplay,
    solution: frNearestBandSolution + "\n\n" + frNearestBandDisplay,
    expected: "center [6.0, nan, nan, 5.0, nan, 15.0]\nflux [0.0, nan, nan, 3.0, nan, nan]\n32との差 [1.0, nan, nan, 0.0, nan, 1.0]",
    checks: `totals, selected, band, distance = nearest_band_profile(
    practice_salt, flux_values, practice_z, 32., 1, location="flux"
)
assert totals[0] == 0.0 and totals[3] == 3.0
assert np.isnan(totals[[1, 2, 4, 5]]).all(), "範囲外、全欠測、帯の欠測の扱いを確かめます"
assert np.nonzero(selected)[0].tolist() == [0, 1, 1]
assert np.nonzero(selected)[1].tolist() == [5, 0, 3]
assert distance[[0, 3, 5]].tolist() == [1.0, 0.0, 1.0]
assert band[:, 0].tolist() == [True, True, False], "高さが一番近い下の中間行を中心にします"

# 均一な高さでは前後の中間が同じ距離。小さい行番号のフラックスを選ぶ。
salt = np.array([[31.], [32.], [33.]])
values = np.array([[10.], [3.]])
totals, _, band, _ = nearest_band_profile(salt, values, [-4., -2., 0.], 32., 0, location="flux")
assert totals.tolist() == [10.0]
assert band.tolist() == [[True], [False]]
totals, _, _, _ = nearest_band_profile(practice_salt, center_values, practice_z, 32., 1, location="center")
assert totals[[0, 3, 5]].tolist() == [6.0, 5.0, 15.0]
for bad_z in ([0., -2., -4.], [0., 0., 1.], [0., 1., np.inf]):
    try:
        nearest_band_profile(salt, values, bad_z, 32., 0, location="flux")
    except ValueError:
        pass
    else:
        raise AssertionError("高さは有限で、下から上へ昇順です")`
  });

const frLogBoundsSolution = `def positive_plot_bounds(values):
    positive = values[np.isfinite(values) & (values > 0)]
    if positive.size == 0:
        return 1e-10, 1e-1
    smallest = positive.min()
    largest = positive.max()
    lower = float(10.0 ** np.floor(np.log10(smallest)))
    upper = float(10.0 ** np.ceil(np.log10(largest)))
    if lower == upper:
        lower = lower / 10.0
        upper = upper * 10.0
    return lower, upper`;

kinacoLesson(kinacoFr, "fr-step-nearest-log-limits", "Fr｜対数グラフの目盛りを10の累乗にそろえる",
  "複数の図で使う共通の表示範囲を、最小と最大の正の値から決める",
  `<p>複数のケースの棒グラフは、同じ縦の範囲で描くと高さを比べやすくなります。<a href="index.html?lesson=api-lesson&amp;api=numpy.log10&amp;kind=function">np.log10</a> は「10を何回掛けるとその数になるか」を読みます。たとえば <code>np.log10(0.01)</code> は <code>-2</code> です。グラフのこの軸は0以下を表示できないので、範囲を求めるときは有限で0より大きい値だけを集めます。</p>
  <p>plume.interface_band の <code>profile_plot_limits</code> は、各時刻・各ケースで表示する範囲から値を集めます。見本では集めた後の値が <code>[nan, -2.0, 0.025, 4.3]</code> だとします。</p>`,
  `<table><thead><tr><th>どこを計算するか</th><th>実際の値と結果</th></tr></thead><tbody>
  <tr><td>下限</td><td>最小の正の値は0.025です。<code>np.log10(0.025)</code> は約−1.60です。<code>np.floor</code> で下の整数−2にして <code>10.0 ** -2</code> を計算すると0.01です。</td></tr>
  <tr><td>上限</td><td>最大は4.3です。<code>np.log10(4.3)</code> は約0.63です。<code>np.ceil</code> で上の整数1にして <code>10.0 ** 1</code> を計算すると10.0です。</td></tr>
  <tr><td>下限と上限が同じ</td><td>たとえば正の値が0.1だけなら、計算途中ではどちらも0.1になります。下限を10で割り、上限を10倍して <code>(0.01, 1.0)</code> を使います。</td></tr>
  <tr><td>正の値が見つからない</td><td>この解析で決めている予備の範囲 <code>(1e-10, 1e-1)</code> を返します。0以下の数や欠測値を <code>np.log10</code> に渡す必要はありません。</td></tr>
  </tbody></table>`,
  "positive_plot_bounds(values) を完成させてください。配列のうち有限で正の値だけで範囲を決め、10の累乗を使った (下限, 上限) を返してください。正の値がなければ予備の範囲を使います。",
  "下限側は floor、上限側は ceil で、対数を整数にします。同じ範囲になった場合は上下に1桁ずつ広げます。", {
    fixture: "import numpy as np",
    example: frLogBoundsSolution + "\n\nprint(positive_plot_bounds(np.array([np.nan, -2., 0.025, 4.3])))",
    starter: `def positive_plot_bounds(values):
    positive = values[np.isfinite(values) & (values > 0)]
    # 正の値の最小・最大から目盛りの両端を計算する
    pass

print(positive_plot_bounds(np.array([np.nan, -1., .05, 35.])))
print(positive_plot_bounds(np.array([.1])))
print(positive_plot_bounds(np.array([np.nan, -1., 0.])))`,
    solution: frLogBoundsSolution + `

print(positive_plot_bounds(np.array([np.nan, -1., .05, 35.])))
print(positive_plot_bounds(np.array([.1])))
print(positive_plot_bounds(np.array([np.nan, -1., 0.])))`,
    expected: "(0.01, 100.0)\n(0.01, 1.0)\n(1e-10, 0.1)",
    checks: `assert positive_plot_bounds(np.array([np.nan, -1., .05, 35.])) == (.01, 100.)
assert positive_plot_bounds(np.array([.1])) == (.01, 1.)
assert positive_plot_bounds(np.array([np.nan, -1., 0.])) == (1e-10, 1e-1)
assert positive_plot_bounds(np.array([np.inf, .2, .8])) == (.1, 1.)`
  });
