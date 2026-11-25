const frMouthFixture = "import numpy as np\n" + kinacoPython.mouth + `
river_v = np.array([[-2., -6., 99.]])
river_wet = np.array([[True, True, False]])
river_dx = np.array([1., 3., 5.])
river_dz = np.array([1.])
`;

const frMouthSolution = `def report_mouth(values, wet, dx, dz, average="area", *, g_prime=None, depth=2.0):
    if average not in ("area", "cell"):
        raise ValueError("averageはareaまたはcellです")
    if not (np.isfinite(depth) and depth > 0):
        raise ValueError("代表水深は正の有限値です")
    if g_prime is not None and not (np.isfinite(g_prime) and g_prime > 0):
        raise ValueError("換算重力は正の有限値です")

    row = mouth_summary(values, wet, dx, dz)
    if average == "cell" and row["finite_area_fraction"] == 1:
        row["mean_V_m_s"] = float(values[wet].mean())
    if g_prime is not None:
        row["Fr"] = abs(row["mean_V_m_s"]) / np.sqrt(g_prime * depth)
    return row`;

kinacoLesson(kinacoFr, "fr-mouth-options", "河口｜平均の方法とFrの設定を選ぶ",
  "基準面積で足す流量と、Frに使う速度を分ける",
  "<p>水の2区画の面積は <code>1</code>、<code>3</code> m²、速度は <code>-2</code>、<code>-6</code> m/s です。面積を掛けて足すと参考流量は <code>-2 × 1 + -6 × 3 = -20</code> m³/s です。面積加重平均は <code>-20 / 4 = -5</code> m/s、格子点単純平均は <code>(-2 - 6) / 2 = -4</code> m/s になります。</p>",
  "<p><code>g_prime=2.0</code> と <code>depth=2.0</code> を指定した例では、どちらの平均も絶対値を取り、<code>sqrt(2 × 2) = 2</code> で割ります。Frはそれぞれ <code>2.5</code> と <code>2.0</code> です。換算重力を省略すると、上流コードの通常設定と同じく Fr の項目を作りません。塩分の比を使う旧互換値は、換算重力を確かめた物理的なFrと区別して扱います。</p>",
  "report_mouth(values, wet, dx, dz, average='area', *, g_prime=None, depth=2.0) を定義してください。準備済みの mouth_summary で符号付き参考流量と有効面積率を計算し、average='cell' では欠測のない水域の平均だけを単純平均に差し替えます。g_prime を指定したときだけ Fr を辞書に加えます。river_v、river_wet、river_dx、river_dz を渡すと、area では平均 -5、cell では -4、参考流量は両方 -20 です。g_prime=2.0、depth=2.0 では Fr は順に 2.5 と 2.0 です。不明な average と正の有限値以外の depth・g_prime は ValueError にしてください。",
  "mouth_summary には最初の4引数だけを渡します。結果の finite_area_fraction が1なら水域がすべて有効です。そこで values[wet].mean() を使えます。Frは、平均を決めたあとで作ります。", {
    fixture: frMouthFixture,
    example: frMouthSolution + `

for average in ("area", "cell"):
    row = report_mouth(river_v, river_wet, river_dx, river_dz, average, g_prime=2.0)
    print(average, row["mean_V_m_s"], row["Q_m3_s_reference"], row["Fr"])
print("Fr" in report_mouth(river_v, river_wet, river_dx, river_dz))
`,
    starter: `def report_mouth(values, wet, dx, dz, average="area", *, g_prime=None, depth=2.0):
    # 設定を検査する
    # 基準面積の流量と有効面積率を求める
    # 必要なら平均を変え、Frを加える
    pass`,
    solution: frMouthSolution,
    checks: `weighted = report_mouth(river_v, river_wet, river_dx, river_dz, g_prime=2.0)
simple = report_mouth(river_v, river_wet, river_dx, river_dz, "cell", g_prime=2.0)
assert weighted["mean_V_m_s"] == -5 and simple["mean_V_m_s"] == -4, "面積平均と単純平均を分けます"
assert weighted["Q_m3_s_reference"] == simple["Q_m3_s_reference"] == -20, "参考流量は符号付きの面積和です"
assert weighted["Fr"] == 2.5 and simple["Fr"] == 2.0, "選んだ平均速度の絶対値を使います"
assert "Fr" not in report_mouth(river_v, river_wet, river_dx, river_dz), "換算重力を指定した場合だけFrを追加します"

missing = river_v.copy()
missing[0, 1] = np.nan
row = report_mouth(missing, river_wet, river_dx, river_dz, "cell", g_prime=2)
assert row["finite_area_fraction"] == 0.25, "有効面積1を全水域面積4で割ります"
assert all(np.isnan(row[name]) for name in ("Q_m3_s_reference", "mean_V_m_s", "Fr")), "水域が一部欠測なら集計値はNaNです"
for options in ({"average": "unknown"}, {"g_prime": 0}, {"g_prime": np.inf}, {"depth": -1}):
    try:
        report_mouth(river_v, river_wet, river_dx, river_dz, **options)
    except ValueError:
        pass
    else:
        raise AssertionError("無効な平均方法・換算重力・水深を検査してください")`
  });

const frSavedFluxFixture = `from pathlib import Path
import numpy as np

flux_input = Path("flux-input")
flux_input.mkdir(exist_ok=True)
np.save(flux_input / "processed_times.npy", np.array(["010", "002"]))
for stamp in ("001", "002", "010"):
    np.save(flux_input / f"F_z_x_2.{stamp}.npy", np.array([[0.2], [-0.5]]))
z_center = np.array([-4.0, -2.0, -1.0])
z_grad_input = np.array([-3.0, -1.5])
np.savez(flux_input / "coordinates.npz", x_idx=2, z_center=z_center, z_grad=z_grad_input)
salt_stamps = {"001", "002", "010"}`;

const frSavedFluxSolution = `def load_flux_inputs(input_dir, salt_stamps, x_index, z_center, selection=slice(None)):
    recorded = np.load(input_dir / "processed_times.npy", allow_pickle=False)
    if recorded.ndim != 1:
        raise ValueError("時刻は一次元で保存します")
    stamps = recorded.tolist()
    if len(set(stamps)) != len(stamps):
        raise ValueError("保存された時刻が重複しています")
    stamps = sorted(stamps)[selection]
    if not stamps:
        raise ValueError("処理する時刻がありません")
    for stamp in stamps:
        flux_path = input_dir / f"F_z_x_{x_index}.{stamp}.npy"
        if stamp not in salt_stamps or not flux_path.is_file():
            raise FileNotFoundError(f"SかF_zが不足しています: {stamp}")

    z_grad = (z_center[:-1] + z_center[1:]) / 2
    with np.load(input_dir / "coordinates.npz", allow_pickle=False) as coords:
        saved_index = coords["x_idx"]
        if saved_index.shape != () or saved_index.dtype.kind not in "iu" or int(saved_index) != x_index:
            raise ValueError("断面番号が一致しません")
        for key, expected in (("z_center", z_center), ("z_grad", z_grad)):
            actual = coords[key]
            if actual.shape != expected.shape or not np.allclose(actual, expected):
                raise ValueError(f"保存された{key}が今回の格子と一致しません")
    return stamps, z_grad`;

kinacoLesson(kinacoFr, "fr-saved-flux", "保存済みフラックスを同じ時刻・同じ断面で使う",
  "時刻一覧と座標ファイルを検査してから、次の解析へ渡す",
  "<p><code>processed_times.npy</code> は、その解析で処理した元の時刻名を保存するファイルです。見本では <code>['010', '002']</code> を読み、ゼロ埋めされているので並べると <code>['002', '010']</code> になります。<code>slice(0, 1)</code> を当てると <code>['002']</code> です。フォルダに古い <code>F_z_x_2.001.npy</code> があっても、今回の時刻一覧に <code>'001'</code> がないので候補には入りません。</p>",
  "<p>新しい解析の <code>z_center</code> は <code>[-4, -2, -1]</code> です。隣り合う中心を足して2で割ると、フラックスを置く高さは <code>[-3, -1.5]</code> です。<code>coordinates.npz</code> の <code>x_idx</code> は、整数1個を次元のない配列にして保存したものです。形は <code>()</code> で、<code>dtype.kind</code> は符号あり整数の <code>'i'</code> か符号なし整数の <code>'u'</code> です。小数 <code>2.9</code> を先に <code>int()</code> へ渡すと2になり、誤って合格するので、先に保存した型を検査します。</p><p>高さは <code>np.allclose</code> の既定の許容差を使います。基準値が -4 なら、許容差は 10⁻⁸ + 10⁻⁵ × 4 です。この範囲を超えた差は違う格子として扱います。</p>",
  "load_flux_inputs(input_dir, salt_stamps, x_index, z_center, selection=slice(None)) を書いてください。保存済み一次元時刻の重複を拒否し、ソートしてから selection を適用します。選んだ時刻に塩分データと対応する F_z のファイルがそろっているか確認します。coordinates.npz の断面番号と高さが今回と一致したら (処理する時刻のリスト, 中点の配列) を返してください。準備済みの flux_input、salt_stamps、断面番号2、z_center、slice(0, 1) なら ['002'] と [-3.0, -1.5] です。対応するファイルや時刻が足りない場合は FileNotFoundError、重複・空選択・異なる座標なら ValueError にします。",
  "np.load(input_dir / 'processed_times.npy', allow_pickle=False) で時刻を読みます。coordinates.npz は with で開きます。x_idx の形が () で、dtype.kind が i または u のときに int() で番号を取り出します。高さは shape が一致してから np.allclose を使います。", {
    fixture: frSavedFluxFixture,
    example: frSavedFluxSolution + `

stamps, middle = load_flux_inputs(flux_input, salt_stamps, 2, z_center, slice(0, 1))
print(stamps)
print(middle.tolist())
`,
    starter: `def load_flux_inputs(input_dir, salt_stamps, x_index, z_center, selection=slice(None)):
    # 一覧を読み、時刻とファイルを照合する
    # 保存済みの断面番号と高さを検算して返す
    pass`,
    solution: frSavedFluxSolution,
    checks: `stamps, midpoints = load_flux_inputs(flux_input, salt_stamps, 2, z_center, slice(0, 1))
assert stamps == ["002"], "古い001を混ぜず、選択はソート後です"
assert midpoints.tolist() == [-3., -1.5], "セル中心間の中点を返してください"
try:
    load_flux_inputs(flux_input, {"010"}, 2, z_center, slice(0, 1))
except FileNotFoundError:
    pass
else:
    raise AssertionError("002の塩分ファイル不足を検出します")
try:
    load_flux_inputs(flux_input, salt_stamps, 2, z_center + 1)
except ValueError:
    pass
else:
    raise AssertionError("配列の形が同じでも、異なる高さを拒否します")
try:
    load_flux_inputs(flux_input, salt_stamps, 2, z_center, slice(0, 0))
except ValueError:
    pass
else:
    raise AssertionError("選択時刻が空なら停止します")
np.savez(flux_input / "coordinates.npz", x_idx=2.9, z_center=z_center, z_grad=z_grad_input)
try:
    load_flux_inputs(flux_input, salt_stamps, 2, z_center)
except ValueError:
    pass
else:
    raise AssertionError("保存断面番号を小数から切り捨ててはいけません")
np.save(flux_input / "processed_times.npy", np.array(["002", "002"]))
try:
    load_flux_inputs(flux_input, salt_stamps, 2, z_center)
except ValueError:
    pass
else:
    raise AssertionError("時刻表の重複を検出します")`
  });
