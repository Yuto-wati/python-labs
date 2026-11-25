const kinacoChapters = [];

function kinacoChapter(name) {
  const entries = [];
  kinacoChapters.push({name, entries});
  return entries;
}

function kinacoLesson(chapter, id, title, objective, explanation, reasoning, exercise, hint, {
  example, starter, solution, checks, fixture = "", project = false
}) {
  chapter.push({
    id: "kinaco-" + id, fixture, checks, project,
    data: [title, title, "KINACO解析を自分で書く", objective,
      explanation, reasoning, exercise, hint, example, starter, solution]
  });
}

const kinacoBasics = kinacoChapter("基礎の到達確認");
kinacoLesson(kinacoBasics, "trace", "値を追いかけて関数を書く", "入力・途中の値・戻り値を言葉にする",
  "関数は引数から値を受け取り、<code>return</code>で呼び出し元へ渡します。<code>print</code>は確認用です。最初はリストを2〜3個の値で手計算し、どの行で何が変わるかを予想します。",
  "平均の分母を全件数にするか、有効件数にするかで意味が変わります。<code>None</code>を欠測とし、0や負の数は観測値として残します。<code>is None</code>で判定します。",
  "report(values) を定義し、Noneを除いた件数と平均を (件数, 平均) で返す。空や全欠測なら (0, None)。最初に [0, None, -2] の結果を予想してください。",
  "forで1件ずつ読み、Noneでないときだけ合計と件数を更新。件数が0の場合は割る前にreturnします。", {
  example: `values = [0, None, -2]
for index, value in enumerate(values):
    print(index, value, value is None)`,
  starter: `def report(values):
    count = 0
    total = 0
    # 集計して結果を返す
    pass`,
  solution: `def report(values):
    count = 0
    total = 0
    for value in values:
        if value is not None:
            count += 1
            total += value
    if count == 0:
        return 0, None
    return count, total / count`,
  checks: `assert report([0, None, -2]) == (2, -1), "0と負値も集計します"
assert report([4, 2, 9]) == (3, 5), "分子と分母を追ってください"
assert report([None, None]) == report([]) == (0, None), "欠測のみと空入力を確認してください"`
});

kinacoLesson(kinacoBasics, "debug", "エラーを読み、原因を直す", "例外の名前と失敗した入力を結びつける",
  "エラー表示の末尾に例外名とメッセージがあります。その上にある自分のコードの行へ戻り、値・型・添字を順に確認します。例の範囲を変えてエラーの違いを観察してください。",
  "スライスの終点は含まれません。負の添字はPythonでは有効ですが、この課題では設定値として拒否します。広い <code>except</code> で隠すと入力誤りを見逃します。",
  "section(values, start, stop) を定義し、0 ≤ start < stop ≤ len(values) のときだけ部分リストを返す。その他は理由が分かる ValueError を出す。",
  "スライスの前に if not (...) を置き、エラーメッセージに指定範囲を含めます。", {
  example: `values = [10, 20, 30]
print(values[1:3])
try:
    print(values[3])
except IndexError as error:
    print(type(error).__name__, str(error))`,
  starter: `def section(values, start, stop):
    # 範囲を検査してから切り出す
    pass`,
  solution: `def section(values, start, stop):
    if not 0 <= start < stop <= len(values):
        raise ValueError(f"範囲が不正です: {start}:{stop}、全{len(values)}点")
    return values[start:stop]`,
  checks: `assert section([1, 2, 3], 1, 3) == [2, 3], "stopの1つ手前までです"
for start, stop in [(-1, 2), (1, 1), (0, 4)]:
    try:
        section([1, 2, 3], start, stop)
    except ValueError as error:
        assert str(error), "エラーの理由を添えてください"
    else:
        raise AssertionError(f"{start}:{stop} は拒否してください")`
});

const kinacoInputs = kinacoChapter("入力・配列・格子");
kinacoLesson(kinacoInputs, "stamps", "時刻から生ファイルを探す", "ファイル名の規則をコードにする",
  "<code>Path / 名前</code>でパスを組み立て、<code>glob</code>で候補を列挙します。接頭辞を除いた残りを辞書のキーにすると、別変数の時刻集合と比較できます。",
  "元ノートと同じく、桁がそろったラベルを想定して文字列順に並べます。可変桁の出力を扱う場合は仕様に従って並べ方を選び直します。選択後が空なら後続のCSV処理より前に検出します。",
  "list_files(case, variable) と selected_stamps(files, selection) を書く。接頭辞以降は先頭が数字で、数字とアンダースコアだけの実ファイルを採用。対象が空なら FileNotFoundError、選択が空なら ValueError。",
  "ファイル名の末尾だけなので stem でなく path.name[len(prefix):]。sorted(files)[selection] でラベルを選べます。", {
  example: kinacoPython.files + `print(selected_stamps({"010": "late", "002": "early"}, slice(0, 1)))`,
  starter: `from pathlib import Path

def list_files(case, variable):
    pass

def selected_stamps(files, selection):
    pass`,
  solution: kinacoPython.files,
  checks: `from pathlib import Path
root = Path("stamp-check")
folder = root / "S"
folder.mkdir(parents=True)
for name in ("S.000_010", "S.000_002", "S.000_010.npy", "S._020", "T.005", "S."):
    (folder / name).touch()
(folder / "S.000_001").mkdir()
files = list_files(root, "S")
assert files == {stamp: folder / ("S." + stamp) for stamp in ("000_002", "000_010")}, "接頭辞・生ファイル・実ファイルを確認してください"
assert selected_stamps(files, slice(1, None)) == ["000_010"], "並べ替えてからsliceを適用します"
for call, expected in ((lambda: list_files(root, "SSH"), FileNotFoundError),
                       (lambda: selected_stamps(files, slice(0, 0)), ValueError)):
    try:
        call()
    except expected:
        pass
    else:
        raise AssertionError("対象が空の場合の例外が必要です")`
});

kinacoLesson(kinacoInputs, "shape", "表層と断面を切り出す", "(z, y, x) の軸を図の縦横へ対応させる",
  "<code>shape</code>は軸ごとの要素数です。<code>arr[k]</code>でzを固定すると残りは(y, x)、<code>arr[:, :, i]</code>でxを固定すると(z, y)になります。図のデータは縦軸、横軸の順です。",
  "基本スライスは元と領域を共有します。整数配列にNaNを代入できないので、欠測処理をする面は浮動小数点の独立配列にします。SSHは最初から2次元で、zを選ぶ必要がありません。",
  "take_plane(data, view, x_index, surface_index) を書く。3次元ではsurfaceとcrossを選び、2次元ではsurfaceだけ。常にfloatのコピーを返し、不明なviewや2次元crossは ValueError。",
  "ndimを確認してから、選んだ面を np.array(plane, dtype=float, copy=True) に渡します。", {
  fixture: "import numpy as np",
  example: `a = np.arange(24).reshape(2, 3, 4)
print(a[1].shape, a[1])
print(a[:, :, 2].shape, a[:, :, 2])`,
  starter: `def take_plane(data, view, x_index, surface_index):
    pass`,
  solution: `def take_plane(data, view, x_index, surface_index):
    if view == "surface" and data.ndim == 2:
        plane = data
    elif view == "surface" and data.ndim == 3:
        plane = data[surface_index]
    elif view == "cross" and data.ndim == 3:
        plane = data[:, :, x_index]
    else:
        raise ValueError("次元とviewを確認してください")
    return np.array(plane, dtype=float, copy=True)`,
  checks: `a = np.arange(24).reshape(2, 3, 4)
surface = take_plane(a, "surface", 3, 0)
cross = take_plane(a, "cross", 2, 1)
assert np.array_equal(surface, a[0]) and np.array_equal(cross, a[:, :, 2]), "固定する軸と添字が違います"
ssh = take_plane(a[1], "surface", 0, 7)
assert np.array_equal(ssh, a[1]) and ssh.dtype.kind == "f", "SSHは2次元のfloatコピーです"
cross[0, 0] = np.nan
assert a[0, 0, 2] == 2, "元配列を変更しないようにします"
try:
    take_plane(a[1], "cross", 0, 0)
except ValueError:
    pass
else:
    raise AssertionError("2次元SSHのcrossは拒否します")`
});

kinacoLesson(kinacoInputs, "binary", "バイト数を検査してバイナリを読む", "dtype・shape・エンディアンを入力仕様として扱う",
  "<code>&gt;f4</code>はビッグエンディアンの4バイト浮動小数点。TOPOMASKは1バイト整数、METRICは<code>&gt;f8</code>です。生データには軸やdtypeの情報が入っていません。",
  "<code>np.fromfile</code>は配列を読み込み、<code>np.memmap</code>はファイルを配列のように参照します。要素数×itemsizeを先に照合し、read-onlyのマップから必要な面をコピーします。",
  "map_file(path, shape, dtype='>f4') と read_view(path, variable, view, shape, x_index, surface_index) を書く。shapeは常に(nz, ny, nx)。バイト数が違う場合とSSHのcrossでは ValueError。",
  "path.stat().st_size と int(np.prod(shape)) * np.dtype(dtype).itemsize を比較。SSHを読むshapeは shape[1:]。", {
  fixture: "from pathlib import Path\nimport numpy as np",
  example: `path = Path("tiny.bin")
np.array([1., 2., -4.], dtype=">f4").tofile(path)
print(path.stat().st_size)
print(np.fromfile(path, dtype=">f4"))
print(np.fromfile(path, dtype="<f4"))`,
  starter: `def map_file(path, shape, dtype=">f4"):
    pass

def read_view(path, variable, view, shape, x_index, surface_index):
    pass`,
  solution: kinacoPython.binary,
  checks: `shape = (2, 3, 4)
path = Path("field.bin")
values = np.arange(24, dtype=">f4").reshape(shape)
values.tofile(path)
raw = map_file(path, shape)
assert isinstance(raw, np.memmap) and not raw.flags.writeable, "read-onlyのmemmapを返してください"
del raw
assert np.array_equal(read_view(path, "S", "cross", shape, 2, 1), values[:, :, 2]), "shape、dtype、断面を確認"
values[1].tofile(path)
assert np.array_equal(read_view(path, "SSH", "surface", shape, 2, 1), values[1]), "SSHのshapeは(ny,nx)"
with path.open("ab") as file:
    file.write(bytes([0]))
try:
    map_file(path, shape[1:])
except ValueError:
    pass
else:
    raise AssertionError("余分な1バイトも検出してください")`
});

const kinacoAnalysis = kinacoChapter("計算・描画・保存");
kinacoLesson(kinacoAnalysis, "gradient", "非等間隔の塩分勾配", "上下差を中心間距離で割る",
  "差分は<code>np.diff(S, axis=0)</code>。中心間距離を<code>[:, None]</code>で縦長にすると、各列に同じ鉛直距離を適用できます。",
  "結果は元の層数より1つ少なく、座標は上下2中心の中点です。上下が両方とも水で有限のときだけ計算します。",
  "salinity_gradient(salinity, z, wet) を書き、勾配の断面と鉛直中点を返す。shape不整合、1層しかない入力、非増加のzは ValueError。",
  "すでに学んだ mask_values を使えます。z[:-1] と z[1:] は同じ長さです。", {
  fixture: "import numpy as np\n" + kinacoPython.mask,
  example: `z = np.array([-6., -3., -1.])
s = np.array([[28., 29.], [34., 32.], [38., 34.]])
print(np.diff(z)[:, None].shape)
print(np.diff(s, axis=0) / np.diff(z)[:, None])`,
  starter: `def salinity_gradient(salinity, z, wet):
    pass`,
  solution: kinacoPython.gradient,
  checks: `z = np.array([-6., -3., -1.])
s = np.array([[28., 29.], [34., 32.], [38., 34.]])
wet = np.array([[1, 1], [1, 0], [1, 1]], dtype=bool)
g, mid = salinity_gradient(s, z, wet)
assert np.allclose(g, [[2, np.nan], [2, np.nan]], equal_nan=True), "距離による割り算と上下のマスクを確認してください"
assert np.allclose(mid, [-4.5, -2.]), "中点はセル中心の平均です"
try:
    salinity_gradient(s, z[::-1], wet)
except ValueError:
    pass
else:
    raise AssertionError("単調増加でないzを拒否します")`
});

kinacoLesson(kinacoAnalysis, "mouth", "河口V・基準面積・流量", "面の水域と面積の分母を確認する",
  "固定yで<code>raw[z0:z1, j, x0:x1]</code>を選びます。正側・負側の面を使う場合は隣接セルも湿潤であることを確認します。C格子の配置は実出力の仕様と照合します。",
  "各面の面積はdx×dz、参考流量QはV×面積の符号付き和、平均VはQ/水域面積です。欠測があればQと平均をNaNにして、有効面積率を残します。Frは換算重力と水深が正で分かる場合に |平均V|/√(g′H)。",
  "mouth_mask(topomask, j, z_range, x_range, face) と mouth_summary(values, wet, dx, dz, g_prime=None, depth=None) を書く。面はcenter_like・positive・negative。キーは wet_area_m2、finite_area_fraction、Q_m3_s_reference、mean_V_m_s、必要な場合だけ Fr。",
  "面積は dz[:, None] * dx[None, :]。湿潤かつ有効な場所の面積が水域面積を満たすか確認します。", {
  fixture: "import numpy as np",
  example: `areas = np.array([1., 3.])[:, None] * np.array([2., 4.])[None, :]
v = np.array([[1., -1.], [2., 1.]])
print(areas, (areas * v).sum(), (areas * v).sum() / areas.sum())`,
  starter: `def mouth_mask(topomask, j, z_range, x_range, face):
    pass

def mouth_summary(values, wet, dx, dz, g_prime=None, depth=None):
    pass`,
  solution: kinacoPython.mouth,
  checks: `topo = np.ones((2, 3, 2), dtype=np.int8)
topo[1, 2, 1] = 0
wet = mouth_mask(topo, 1, (0, 2), (0, 2), "positive")
assert np.array_equal(wet, [[True, True], [True, False]]), "正側はj+1の湿潤セルを確認"
assert mouth_mask(topo, 1, (0, 2), (0, 2), "negative").all(), "負側はj-1を確認"
v = np.array([[1., -1.], [2., np.nan]])
dx, dz = np.array([2., 4.]), np.array([1., 3.])
row = mouth_summary(v, wet, dx, dz, .5, 2.)
assert row["wet_area_m2"] == 12 and row["Q_m3_s_reference"] == 10
assert np.isclose(row["mean_V_m_s"], 10 / 12) and np.isclose(row["Fr"], 10 / 12)
v[1, 0] = np.inf
row = mouth_summary(v, wet, dx, dz)
assert np.isnan(row["Q_m3_s_reference"]) and np.isnan(row["mean_V_m_s"]), "欠測時は全体の流量を出しません"
assert row["finite_area_fraction"] == .5 and "Fr" not in row`
});

kinacoLesson(kinacoAnalysis, "paired", "時刻を照合してRiを求める", "対応しない入力・ゼロ除算・診断の分母を扱う",
  "BFREQ2とSFREQ2を同じ時刻・格子配置で対応させます。辞書のキー集合を照合してから時刻を絞ります。ファイル順だけで対応させると欠番でずれます。",
  "RiはBFREQ2/SFREQ2。有限でシアの下限を超えた点だけで割り、負の浮力項の符号を保ちます。Riの割合の分母はRiが計算できた点数で、0.25は参考線です。平均の比と比の時間平均も区別します。",
  "paired_stamps(buoyancy_files, shear_files, selection) と richardson(buoyancy, shear, minimum) を書く。キー差は ValueError、NaNや下限以下のシアはNaN、有限な負のRiは残す。",
  "出力を np.full(shape, np.nan) で初期化し、np.divide(..., out=result, where=valid) で無効点を割らないようにします。", {
  fixture: "import numpy as np\n" + kinacoPython.files,
  example: `b = np.array([-2., 3., 1.])
s = np.array([2., 0., 3.])
result = np.full(b.shape, np.nan)
np.divide(b, s, out=result, where=s > 0)
print(result)`,
  starter: `def paired_stamps(buoyancy_files, shear_files, selection):
    pass

def richardson(buoyancy, shear, minimum):
    pass`,
  solution: kinacoPython.richardson,
  checks: `b = np.array([-2., 3., 1., 4., 3., np.inf])
s = np.array([2., 0., -1., .25, .5, 2.])
expected = [-1, np.nan, np.nan, np.nan, 6, np.nan]
with np.errstate(divide="raise", invalid="raise"):
    assert np.allclose(richardson(b, s, .25), expected, equal_nan=True), "閾値と等しい分母も除外します"
assert paired_stamps({"010": 1, "002": 2}, {"002": 3, "010": 4}, slice(0, 1)) == ["002"]
try:
    paired_stamps({"010": 1, "002": 2}, {"002": 2}, slice(0, 1))
except ValueError:
    pass
else:
    raise AssertionError("sliceの前に全時刻の一致を検査してください")`
});

kinacoLesson(kinacoAnalysis, "color", "Figure・Axes・色と目盛り", "データ、座標、色変換、目盛りの役割を分ける",
  "<code>contourf(x, y, values)</code>はvaluesのshapeが(len(y), len(x))。非一様セルの幅をそのまま描く場合は<code>pcolormesh</code>とセル境界を使います。<code>contour(..., levels=[32])</code>は等値線です。",
  "線形Normalize、正値用LogNorm、0付近が線形のSymLogNormを選びます。ログ色では0と負値を描画用にだけ隠します。Locatorは目盛り位置、Formatterは文字列を設定します。",
  "color_scale(scale, limits, linthresh=None) を書く。正規化と増加順のlevelsを返す。linearは等間隔、logは等比で正の上下限、symlogは0を含む対称レベルで 0 < linthresh < vmax。",
  "np.linspace、np.geomspace、np.r_ を使います。対称な負側は -positive[::-1]。", {
  fixture: "import numpy as np",
  example: kinacoPython.plot + `z = np.array([[1e-3, 1e-2, 1.], [0., -1., 1e-1]])
fig = draw_field(z, [1, 2, 5], [-2, -1], "Positive values", ("log", (1e-3, 1.), None, "Value"), ("x [m]", "z [m]"))
print("保存値:", z[1])`,
  starter: `from matplotlib.colors import Normalize, LogNorm, SymLogNorm

def color_scale(scale, limits, linthresh=None):
    pass`,
  solution: kinacoPython.plot,
  checks: `linear, linear_levels = color_scale("linear", (-2., 2.))
assert type(linear) is Normalize and np.allclose(np.diff(linear_levels), np.diff(linear_levels)[0])
log, log_levels = color_scale("log", (1e-4, 1.))
assert isinstance(log, LogNorm) and np.allclose(np.diff(np.log10(log_levels)), np.diff(np.log10(log_levels))[0])
sym, levels = color_scale("symlog", (-100., 100.), .25)
assert isinstance(sym, SymLogNorm) and np.allclose(levels, -levels[::-1]) and 0 in levels
assert np.isclose(sym(0), .5) and np.all(np.diff(levels) > 0)
for args in (("log", (0., 10.)), ("symlog", (-1., 2.), .1), ("linear", (2., 1.))):
    try:
        color_scale(*args)
    except ValueError:
        pass
    else:
        raise AssertionError(f"不正な色設定を拒否します: {args}")`
});

const frameDefinition = kinacoPython.plot.indexOf("\ndef draw_field(");
kinacoLesson(kinacoAnalysis, "frame", "座標付きの図を1枚組み立てる", "等値線・色の目盛り・全欠測を処理する",
  "まず座標とデータのshapeを照合します。<code>fig, ax = plt.subplots()</code>で図と描画領域を作り、<code>ax.contourf</code>の返り値を<code>fig.colorbar</code>に渡します。",
  "描画用の別配列を作り、LogNormでは非正値を欠測にします。等値線は指定値が有効値の範囲内にあるときだけ描き、全欠測でも図と単位を残します。",
  "draw_field(values, x, y, title, setting, labels, reference=None) を書く。settingは(scale, limits, linthresh, unit)。軸とカラーバーにラベルを付け、描画範囲内のreferenceは等値線、全欠測はNo valid dataを表示。Figureを返す。",
  "plt.cm.ScalarMappable(norm=norm, cmap=cmap)は、データが全欠測でもカラーバーを作れます。生成したFigureを呼び出し側で閉じます。", {
  fixture: "import numpy as np\n" + kinacoPython.plot.slice(0, frameDefinition),
  example: `fig, ax = plt.subplots()
artist = ax.contourf([1., 3., 8.], [-2., 0.], [[0., 1., 2.], [1., 2., 3.]])
bar = fig.colorbar(artist, ax=ax, label="Example")
bar.locator = FixedLocator([0, 1, 2, 3])
bar.formatter = FuncFormatter(lambda value, position: f"{value:g}")
bar.update_ticks()
ax.set(xlabel="Y [m]", ylabel="Z [m]")`,
  starter: `def draw_field(values, x, y, title, setting, labels, reference=None):
    pass`,
  solution: kinacoPython.plot.slice(frameDefinition),
  checks: `values = np.array([[0., -.1, .01], [.1, .1, 1.]])
setting = ("log", (.001, 1.), None, "TKE [m²/s²]")
fig = draw_field(values, [1, 3, 7], [-1, 0], "test", setting, ("Y [m]", "Z [m]"))
try:
    ax, bar_ax = fig.axes
    assert ax.get_xlabel() == "Y [m]" and ax.get_ylabel() == "Z [m]" and ax.get_title() == "test"
    assert bar_ax.get_ylabel() == "TKE [m²/s²]"
    contour = ax.collections[0]
    assert isinstance(contour.norm, LogNorm) and np.all(contour.levels > 0)
    assert values[0, 0] == 0 and values[0, 1] == -.1, "表示用のマスクは元配列と分けます"
finally:
    plt.close(fig)
fig = draw_field(np.full((2, 3), np.nan), [1, 3, 7], [-1, 0], "empty", setting, ("Y", "Z"))
try:
    assert any("No valid data" in item.get_text() for item in fig.axes[0].texts)
finally:
    plt.close(fig)`
});

kinacoLesson(kinacoAnalysis, "persist", "CSV・JSON・NPY・NPZを保存する", "後から同じ条件で結果を調べられる形にする",
  "CSVは1行1時刻、JSONはshapeやマスクなどの設定です。CSVは<code>newline=''</code>、テキストはUTF-8を指定します。JSONにNumPyスカラーやNaNをそのまま渡さず、普通のPython型とNoneなどに直します。",
  "NPYは時刻別の配列と処理時刻を形・型ごと保持します。NPZは名前付きの座標をまとめ、<code>with np.load(..., allow_pickle=False)</code>で読み戻します。配列・座標・時刻の対応が検算の入口になります。",
  "save_result(folder, rows, metadata, field, horizontal, vertical) を書く。summary.csv、metadata.json、field.npy、coordinates.npzを作り、座標のキー名は horizontal と vertical。",
  "Path.mkdir、csv.DictWriter、json.dumps(..., allow_nan=False)、np.save、np.savez の順に考えます。", {
  fixture: "from pathlib import Path\nimport csv, json\nimport numpy as np",
  example: `np.savez("coordinates.npz", horizontal=[1., 2.], vertical=[-1., 0.])
with np.load("coordinates.npz", allow_pickle=False) as coords:
    print(coords.files, coords["vertical"])`,
  starter: `def save_result(folder, rows, metadata, field, horizontal, vertical):
    pass`,
  solution: `def save_result(folder, rows, metadata, field, horizontal, vertical):
    folder.mkdir(parents=True, exist_ok=True)
    with (folder / "summary.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    (folder / "metadata.json").write_text(json.dumps(metadata, ensure_ascii=False, allow_nan=False), encoding="utf-8")
    np.save(folder / "field.npy", field)
    np.savez(folder / "coordinates.npz", horizontal=horizontal, vertical=vertical)`,
  checks: `folder = Path("persist/nested")
field = np.array([[1., np.nan], [5., -2.]])
save_result(folder, [{"stamp": "010", "valid_count": 3}], {"変数": "塩分"}, field, [2, 6], [-3, -1])
with (folder / "summary.csv").open(encoding="utf-8", newline="") as file:
    assert list(csv.DictReader(file)) == [{"stamp": "010", "valid_count": "3"}], "ヘッダーと桁を保持"
assert json.loads((folder / "metadata.json").read_text(encoding="utf-8")) == {"変数": "塩分"}
assert np.allclose(np.load(folder / "field.npy", allow_pickle=False), field, equal_nan=True)
with np.load(folder / "coordinates.npz", allow_pickle=False) as data:
    assert np.array_equal(data["horizontal"], [2, 6]) and np.array_equal(data["vertical"], [-3, -1])`
});

kinacoLesson(kinacoAnalysis, "gif", "PNGとGIFを1時刻ずつ書く", "後片付けとメモリ使用量を制御する",
  "Figureを保存し、canvasを描画してRGBAからRGBをコピーできます。既存PNGを使うときは<code>imageio.imread</code>。全時刻の画像をリストに貯めず、writerへ1枚ずつ追加します。",
  "GIF無効時は<code>nullcontext()</code>。複数writerは<code>ExitStack</code>で管理します。Figureの解放は<code>finally</code>。このGIFバックエンドではdurationはミリ秒です。バックエンド内にフレームが蓄積される場合もあるため、大規模ケースではGIFを無効にするか、実測して保存方法を選びます。",
  "writer_for(path, make_gif, fps) と save_frame(fig, path, writer, make_png=True) を書く。GIFが無効なら None を返すコンテキスト。Figureは保存の成否にかかわらず閉じる。",
  "duration=1000/fps。fig.canvas.draw() の後、np.asarray(...buffer_rgba())[:, :, :3].copy() を渡します。", {
  fixture: "from pathlib import Path\nimport numpy as np\n" + kinacoPython.plot,
  example: kinacoPython.outputs + `with writer_for("disabled.gif", False, 5) as writer:
    fig, ax = plt.subplots()
    ax.plot([2, 1, 4])
    save_frame(fig, "line.png", writer)
print(Path("line.png").is_file(), Path("disabled.gif").is_file())`,
  starter: `from contextlib import nullcontext
import imageio.v2 as imageio

def writer_for(path, make_gif, fps):
    pass

def save_frame(fig, path, writer, make_png=True):
    pass`,
  solution: kinacoPython.outputs,
  checks: `from PIL import Image
from contextlib import ExitStack
with writer_for("disabled.gif", False, 5) as writer:
    assert writer is None
assert not Path("disabled.gif").exists()
with ExitStack() as stack:
    writers = [stack.enter_context(writer_for(Path(f"frames-{i}.gif"), True, 5)) for i in range(2)]
    for step in range(2):
        for index, writer in enumerate(writers):
            fig, ax = plt.subplots(figsize=(2, 2), dpi=50)
            ax.plot([0, 1], [step, 1 - step])
            ax.set_title(str(step))
            save_frame(fig, Path(f"{index}-{step}.png"), writer, make_png=index == 0)
            assert not plt.fignum_exists(fig.number), "処理が終わったFigureを閉じてください"
assert Path("0-1.png").is_file() and not Path("1-1.png").exists()
for index in range(2):
    with Image.open(f"frames-{index}.gif") as gif:
        assert gif.n_frames == 2, "両方のGIFに2枚ずつ追加します"
        assert gif.info["duration"] == 200, "5 fpsは200ミリ秒です"`
});

kinacoLesson(kinacoAnalysis, "stream", "時刻ごとの処理をつなぐ", "読み込み・計算・保存をループの中で完結させる",
  "<code>yield</code>に達するとその時点の結果を渡し、次に要求されたときだけ処理を再開します。大きな配列は一つずつ流し、時系列に必要な集計行だけを保持します。",
  "配列を触る前に時刻ラベルを選びます。読み込み、マスク、集計、保存を別関数にすると、入出力や計算だけを置き換えて検算できます。",
  "frames(stamps, read, wet) を定義し、時刻ごとにread(stamp)で1枚読み、マスク付きの (stamp, values) をyieldする。呼び出しただけでは読み込まず、指定順で読む。",
  "for stamp in stamps で回し、yield stamp, mask_values(read(stamp), wet) とします。", {
  fixture: "import numpy as np\n" + kinacoPython.mask,
  example: `def read_one_at_a_time(stamps):
    for stamp in stamps:
        print("読み込み", stamp)
        yield stamp

pending = read_one_at_a_time(["002", "010"])
print("準備済み")
print(next(pending))
print(next(pending))`,
  starter: `def frames(stamps, read, wet):
    pass`,
  solution: `def frames(stamps, read, wet):
    for stamp in stamps:
        yield stamp, mask_values(read(stamp), wet)`,
  checks: `seen = []
def read(stamp):
    seen.append(stamp)
    return np.array([[float(stamp), np.inf]])
pending = iter(frames(["010", "004"], read, np.array([[True, True]])))
assert seen == [], "関数を呼んだだけでは読み込みません"
stamp, values = next(pending)
assert stamp == "010" and seen == ["010"]
assert np.allclose(values, [[10., np.nan]], equal_nan=True)
stamp, values = next(pending)
assert stamp == "004" and seen == ["010", "004"]
assert np.allclose(values, [[4., np.nan]], equal_nan=True) and list(pending) == []`
});

kinacoLesson(kinacoInputs, "grid", "RUNINFOと非一様格子", "幅・境界・中心を区別し、実座標を組む",
  "<code>kinaco.Run(str(path))</code>から<code>delta_x/y/z</code>を読む入口を作ります。教材のRUNINFOは模擬形式です。実機では使うカーネル、<code>Path.cwd()</code>、<code>kinaco.__file__</code>、metric適用済みかを確認します。",
  "幅はdelta×metric、境界は累積和、中心は隣接境界の平均です。鉛直境界は最後を0にします。分離可能な水平2D metricだけ1Dへ変換し、位置不明の面変数はindexで表示します。",
  "metric_vector(case, axis, shape) と axis_geometry(base, metric, vertical=False) を書く。metricなしは1、1Dと方向だけに変化する水平2Dを許容し、変換不能なら ValueError。幅・境界・中心の3配列を返す。",
  "xはfield[0]を行に、yはfield[:, 0]を列にしてブロードキャスト比較。zの境界は累積してから全要素から末尾を引きます。", {
  fixture: kinacoCase,
  example: `case = make_case(Path("example"))
run = practice_run(case / "RUNINFO")
print(run.delta_x, run.delta_y, run.delta_z)
width = np.array([1., 2., 4., 1.])
edges = np.r_[0, np.cumsum(width)] - width.sum()
print(edges, (edges[1:] + edges[:-1]) / 2)`,
  starter: `def metric_vector(case, axis, shape):
    pass

def axis_geometry(base, metric, vertical=False):
    pass`,
  solution: kinacoPython.grid,
  checks: `case = make_case(Path("grid-check"))
shape = (4, 3, 4)
assert np.allclose(metric_vector(case, "x", shape), [1, 2, 3, 4]), "分離可能なMETRIC_Xを1次元へ"
assert np.allclose(metric_vector(case, "y", shape), [1, 1, 1]), "metricがない場合の倍率は1"
width, edges, centers = axis_geometry(1, metric_vector(case, "z", shape), True)
assert np.allclose(width, [1, 2, 4, 1])
assert np.allclose(edges, [-8, -7, -5, -1, 0]) and np.allclose(centers, [-7.5, -6, -3, -.5]), "鉛直境界と中心を手計算と比較してください"
np.arange(12, dtype=">f8").tofile(case / "METRIC_X")
for call in (lambda: metric_vector(case, "x", shape), lambda: axis_geometry(1, np.array([1., 0.]))):
    try:
        call()
    except ValueError:
        pass
    else:
        raise AssertionError("変換不能なmetricや非正の幅を拒否します")`
});

kinacoLesson(kinacoInputs, "mask", "水域・欠測と有効件数", "陸、0、NaN、無限大を区別する",
  "TOPOMASKでは0が陸、非0が水です。元データと同じ添字でマスクを切り出し、陸または非有限の場所をNaNにします。",
  "有効点の平均は格子点ごとの単純平均です。0や負は有限値です。欠測しかないときは件数0で、平均・最小・最大はNaNにします。面変数にトレーサーマスクを使う場合はその前提を記録します。",
  "mask_values(values, wet) と summarize(values) を定義する。summaryは valid_count、sample_mean、min、max の辞書。データはコピーし、shape不一致は ValueError。",
  "np.isfinite でNaNと±infを除けます。平均などは finite.size が正のときだけ計算します。", {
  fixture: "import numpy as np",
  example: `values = np.array([[0., np.inf, 40.], [-2., 8., np.nan]])
wet = np.array([[1, 1, 0], [1, 1, 1]], dtype=bool)
print(values[wet & np.isfinite(values)])`,
  starter: `def mask_values(values, wet):
    pass

def summarize(values):
    pass`,
  solution: kinacoPython.mask,
  checks: `values = np.array([[0., np.inf, 40.], [-2., 8., np.nan]])
wet = np.array([[1, 1, 0], [1, 1, 1]], dtype=np.int8)
result = mask_values(values, wet)
assert np.allclose(result, [[0, np.nan, np.nan], [-2, 8, np.nan]], equal_nan=True), "水域と有限値の両方を確認してください"
assert values[0, 2] == 40, "元のデータは更新しません"
assert summarize(result) == {"valid_count": 3, "sample_mean": 2, "min": -2, "max": 8}
empty = summarize(np.array([np.nan, -np.inf]))
assert empty["valid_count"] == 0 and all(np.isnan(empty[key]) for key in ("sample_mean", "min", "max"))`
});

const kinacoProjects = kinacoChapter("白紙から書く5つの総合課題");
const kinacoProjectContracts = [
  ["ssh", "SSH｜海面変位の平面図", "SSHは二次元(ny, nx)です。TOPOMASKは三次元なので選択した表層を使います。格子中心と符号付きの値を保持し、色は線形で固定します。",
    "SSH/surface に平面図と時系列を作る。選択した時刻だけ処理し、表層マスクを当てて保存する。", ""],
  ["salinity", "S｜塩分分布と鉛直勾配", "Surfaceは(x, y)、crossは(y, z)の座標です。Sには32 psuの参考線を重ねます。鉛直勾配の座標はセル中心間の中点です。",
    "S/surface、S/cross、dS_dz/cross を作る。Sは線形色、勾配は符号付き対数色。隣接する両層の水域・有限値を確認する。", ""],
  ["turbulence", "乱流｜TKE・GLS・VISCT・DIFFT", "TKEは乱流運動エネルギー、GLSの単位は方式依存、VISCTは鉛直渦粘性、DIFFTは鉛直拡散係数です。各変数は独立の時刻列を持ちます。",
    "選択された各変数の cross を作る。LogNorm用の非正値の除外は描画だけ。TKE・GLSは中心、VISCT・DIFFTはindexを使う。",
    ', variables=("TKE", "GLS", "VISCT", "DIFFT")'],
  ["velocity", "流速｜U・V・Wと河口V", "U・V・Wの正方向はそれぞれ+x・+y・+zです。面配置が未確認のためindexを使います。河口Vは符号付きのまま固定基準面積で集計します。",
    "選択成分の cross と、mouth指定時は V_mouth のCSV・JSON・時系列PNGを作る。mouthは (j, (z0,z1), (x0,x1), face, g_prime, depth)。欠測がある時刻は参考Qと平均VをNaNにする。",
    ', variables=("U", "V", "W"), mouth=None'],
  ["ri", "Richardson｜浮力・シア・Ri", "BFREQ2とSFREQ2は同じ配置の出力を使う前提です。SFREQ2の負値と非負の下限以下を別々に数え、Riでは負値と0 ≤ Ri < 0.25の格子点割合を記録します。",
    "BFREQ2/cross、SFREQ2/cross、Ri/cross をindexで作る。時刻不一致は保存前に拒否する。色は順にsymlog・log・symlog。Riに0.25の参考線を入れる。",
    ", shear_min=1e-12"]
];

for (const [kind, title, explanation, exercise, args] of kinacoProjectContracts) {
  const fixture = kinacoCase;
  const exampleVariable = {ssh: "SSH", salinity: "S", turbulence: "TKE", velocity: "V", ri: "BFREQ2"}[kind];
  kinacoLesson(kinacoProjects, kind, title, "入力仕様を読み、解析と保存を最初からつなぐ",
    explanation,
    "機能を分けて小さく動かします。ファイル探索 → 格子とマスク → 1時刻の配列 → 計算 → 図 → 保存 → 複数時刻の順です。模擬データを手計算し、「課題仕様」の保存名と照合してください。",
    exercise + " エディタで analyze(...) を定義し、「判定する」で別設定の模擬データを実行します。",
    "最初は1時刻のNPYを正しく作ります。次にCSVと座標を読み戻し、最後にPNG・GIFと時系列を追加。共通処理は自分で関数に分けて再利用できます。", {
    fixture, project: true,
    example: `case = make_case(Path("example"))
for path in sorted((case / "${exampleVariable}").iterdir()):
    print(path.name, path.stat().st_size, "bytes")
print(practice_run(case / "RUNINFO"))`,
    starter: kinacoProjectSignature + args + "):\n    # 入力検証、格子、フレーム生成、保存の順に実装する\n    pass",
    solution: kinacoProjectSolution(kind),
    checks: kinacoCheckArtifacts + "\n" + kinacoProjectChecks[kind]
  });
}

const kinacoFr = kinacoChapter("KINACO Fr系列の実解析｜ケース比較と塩分フラックス");
