const kinacoCase = `from pathlib import Path
from types import SimpleNamespace
import json
import numpy as np

def practice_run(path):
    """教材のRUNINFOを読む。実機では kinaco.Run を渡す。"""
    return SimpleNamespace(**json.loads(Path(path).read_text(encoding="utf-8")))

def make_case(case, offset=0, stamps=("010", "002"), shape=(4, 3, 4)):
    """解析関数を提供せず、小さな生ファイルだけを生成する。"""
    nz, ny, nx = shape
    k, j, i = np.indices(shape)
    dx = np.arange(nx) + 1.
    dz = 2. ** (np.arange(nz) % 3)
    z_edge = np.r_[0., np.cumsum(dz)] - dz.sum()
    z = (z_edge[:-1] + z_edge[1:]) / 2
    case.mkdir(parents=True, exist_ok=True)
    (case / "RUNINFO").write_text(json.dumps({"delta_x": 1, "delta_y": 3, "delta_z": [1] * nz}), encoding="utf-8")
    np.broadcast_to(dx, (ny, nx)).astype(">f8").tofile(case / "METRIC_X")
    dz.astype(">f8").tofile(case / "METRIC_Z")
    wet = np.ones(shape, dtype=np.int8)
    wet[0, 1, 0] = 0
    wet[-1, 0, 0] = 0
    wet[0, 0, 1] = 0
    wet.tofile(case / "TOPOMASK")
    for stamp in stamps:
        t = int(stamp.split("_")[-1]) / 100
        salinity = 34. + .4 * z[:, None, None] + j * .2 + i * .1 + t + offset
        shear = np.full(shape, .01)
        shear[0, :, :] = 0
        shear[1, 1, :] = -.01
        buoyancy = np.where(j == 0, -.002, .003) * np.ones(shape)
        tke = 1e-4 * (k + 1 + t)
        tke[:, 0, 1] = 0
        tke[:, 1, 1] = -1e-4
        v = .1 * (k + i + 1) + t + offset
        if t > .05:
            v[-1, 1, 0] = np.nan
        fields = {
            "SSH": .03 * (i[-1] - j[-1]) + t + offset,
            "S": salinity, "U": .05 * (i - 1) + t + offset,
            "V": v, "W": .005 * (k - 1) + t / 100,
            "TKE": tke, "GLS": tke * 2, "VISCT": tke * 3, "DIFFT": tke * 4,
            "BFREQ2": buoyancy, "SFREQ2": shear,
        }
        for variable, values in fields.items():
            folder = case / variable
            folder.mkdir(exist_ok=True)
            values.astype(">f4").tofile(folder / f"{variable}.{stamp}")
    (case / "SSH" / "SSH.010.npy").touch()
    return case
`;

const kinacoProjectPipeline = `PLOT = {
    "SSH": ("linear", (-.3, .3), None, "SSH [m]"),
    "S": ("linear", (29., 35.), None, "S [psu]"),
    "dS_dz": ("symlog", (-1., 1.), .01, "dS/dz [psu/m]"),
    "U": ("linear", (-.5, .5), None, "U [m/s]"),
    "V": ("linear", (-1., 1.), None, "V [m/s]"),
    "W": ("linear", (-.02, .02), None, "W [m/s]"),
    "TKE": ("log", (1e-7, 1.), None, "TKE [m²/s²]"),
    "GLS": ("log", (1e-7, 1.), None, "GLS [scheme-dependent]"),
    "VISCT": ("log", (1e-7, 1.), None, "VISCT [m²/s]"),
    "DIFFT": ("log", (1e-7, 1.), None, "DIFFT [m²/s]"),
    "BFREQ2": ("symlog", (-1., 1.), 1e-6, "BFREQ2 [s⁻²]"),
    "SFREQ2": ("log", (1e-10, 1.), None, "SFREQ2 [s⁻²]"),
    "Ri": ("symlog", (-10., 10.), .25, "Ri [dimensionless]"),
}

def stream_frames(out, specs, stamps, frames, make_gif, fps, context):
    """framesから1時刻ずつ受け取り、数値の小さな集計行だけを保持する。"""
    rows = {name: [] for name in specs}
    folders = {name: out / name for name in specs}
    with ExitStack() as stack:
        writers = {}
        for name, (axes, layout) in specs.items():
            folder = folders[name]
            folder.mkdir(parents=True, exist_ok=True)
            np.savez(folder / "coordinates.npz", horizontal=axes[0], vertical=axes[1], layout=layout)
            norm, limits, linthresh, label = PLOT[name.split("/")[0]]
            write_metadata(folder / "metadata.json", {
                **context, "variable": name.split("/")[0], "view": name.split("/")[1],
                "layout": layout, "scale": norm, "limits": list(limits), "linthresh": linthresh,
                "unit_label": label, "fps": fps,
            })
            writers[name] = stack.enter_context(writer_for(folder / "frames.gif", make_gif, fps))
        for step, (stamp, fields) in enumerate(zip(stamps, frames, strict=True)):
            for name, (values, extra) in fields.items():
                folder = folders[name]
                rows[name].append({"step": step, "stamp": stamp, **summarize(values), **extra})
                np.save(folder / f"{stamp}.npy", values)
                (x, y), layout = specs[name]
                variable, view = name.split("/")
                units = "index" if layout == "index" else "m"
                axes = "XY" if view == "surface" else "YZ"
                labels = tuple(f"{axis} [{units}]" for axis in axes)
                reference = {"S": 32., "Ri": .25}.get(variable)
                fig = draw_field(values, x, y, f"{variable} {stamp}", PLOT[variable], labels, reference)
                save_frame(fig, folder / f"{stamp}.png", writers[name])
    for name, folder in folders.items():
        np.save(folder / "processed_times.npy", np.asarray(stamps))
        write_rows(folder / "summary.csv", rows[name])
        write_timeseries(folder / "sample_mean_timeseries.png", rows[name], "sample_mean", PLOT[name.split("/")[0]][3])

def project_context(case, shape, x_index, surface_index, includes_metric):
    return {
        "case": str(case.resolve()), "shape_3d": list(shape), "raw_dtype": ">f4",
        "x_index": x_index, "surface_index": surface_index,
        "run_delta_includes_metric": includes_metric, "fixed_reference_z": True,
        "mask": "tracer TOPOMASK", "mean": "unweighted finite samples",
        "time_axis": "selected output sequence index",
    }

def process_field(case, out, variable, view, layout, shape, grid, wet, x_index, surface_index,
                  selection, make_gif, fps, context):
    files = list_files(case, variable)
    stamps = selected_stamps(files, selection)
    name = f"{variable}/{view}"
    specs = {name: (coordinates(grid, view, layout), layout)}

    def frames():
        mask = wet[surface_index] if view == "surface" else wet[:, :, x_index]
        for stamp in stamps:
            values = read_view(files[stamp], variable, view, shape, x_index, surface_index)
            yield {name: (mask_values(values, mask), {})}

    stream_frames(out, specs, stamps, frames(), make_gif, fps, context)

def prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric):
    nz, ny, nx = shape
    if not (nz > 0 and ny > 0 and nx > 0 and 0 <= x_index < nx and 0 <= surface_index < nz):
        raise ValueError("shapeと断面・表層の添字を確認してください")
    grid = geometry(case, shape, run_factory, includes_metric)
    wet = map_file(case / "TOPOMASK", shape, "i1")
    return grid, wet, project_context(case, shape, x_index, surface_index, includes_metric)
`;

const kinacoProjectSignature = `def analyze(case, out, shape, x_index, surface_index, run_factory,
            selection=slice(None), make_gif=True, fps=5, includes_metric=False`;

const kinacoProjectBodies = {
  ssh: `${kinacoProjectSignature}):
    grid, wet, context = prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric)
    process_field(case, out, "SSH", "surface", "center", shape, grid, wet,
                  x_index, surface_index, selection, make_gif, fps, context)
`,
  salinity: `${kinacoProjectSignature}):
    grid, wet, context = prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric)
    for view in ("surface", "cross"):
        process_field(case, out, "S", view, "center", shape, grid, wet,
                      x_index, surface_index, selection, make_gif, fps, context)
    files = list_files(case, "S")
    stamps = selected_stamps(files, selection)
    y, z = coordinates(grid, "cross", "center")
    midpoints = (z[:-1] + z[1:]) / 2
    name = "dS_dz/cross"
    cross_wet = wet[:, :, x_index] != 0

    def frames():
        for stamp in stamps:
            salinity = read_view(files[stamp], "S", "cross", shape, x_index, surface_index)
            gradient, _ = salinity_gradient(salinity, z, cross_wet)
            yield {name: (gradient, {})}

    stream_frames(out, {name: ((y, midpoints), "center")}, stamps, frames(), make_gif, fps, context)
`,
  turbulence: `${kinacoProjectSignature},
            variables=("TKE", "GLS", "VISCT", "DIFFT")):
    if set(variables) - {"TKE", "GLS", "VISCT", "DIFFT"}:
        raise ValueError("乱流変数名を確認してください")
    grid, wet, context = prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric)
    for variable in variables:
        layout = "center" if variable in ("TKE", "GLS") else "index"
        process_field(case, out, variable, "cross", layout, shape, grid, wet,
                      x_index, surface_index, selection, make_gif, fps, context)
`,
  velocity: `${kinacoProjectSignature},
            variables=("U", "V", "W"), mouth=None):
    if set(variables) - {"U", "V", "W"}:
        raise ValueError("流速成分名を確認してください")
    grid, wet, context = prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric)
    for variable in variables:
        process_field(case, out, variable, "cross", "index", shape, grid, wet,
                      x_index, surface_index, selection, make_gif, fps, context)
    if mouth is None:
        return
    j, z_range, x_range, face, g_prime, depth = mouth
    plane_wet = mouth_mask(wet, j, z_range, x_range, face)
    z, x = slice(*z_range), slice(*x_range)
    dx, dz = grid["x"][0][x], grid["z"][0][z]
    files = list_files(case, "V")
    stamps = selected_stamps(files, selection)
    rows = []
    for step, stamp in enumerate(stamps):
        raw = map_file(files[stamp], shape)
        values = np.array(raw[z, j, x], dtype=float, copy=True)
        del raw
        rows.append({"step": step, "stamp": stamp, **mouth_summary(values, plane_wet, dx, dz, g_prime, depth)})
    folder = out / "V_mouth"
    folder.mkdir(parents=True, exist_ok=True)
    write_rows(folder / "mouth_velocity.csv", rows)
    write_metadata(folder / "metadata.json", {
        **context, "x_range": list(x_range), "y_index": j, "z_range": list(z_range),
        "v_face": face, "g_prime": g_prime, "depth": depth, "area": "fixed dx*dz reference",
    })
    for key, label in (("mean_V_m_s", "Mouth V [m/s]"), ("Q_m3_s_reference", "Reference Q [m³/s]"), ("Fr", "Fr")):
        if key in rows[0]:
            write_timeseries(folder / f"{key}.png", rows, key, label, 1. if key == "Fr" else None)
`,
  ri: `${kinacoProjectSignature}, shear_min=1e-12):
    if not np.isfinite(shear_min) or shear_min < 0:
        raise ValueError("シアの下限は有限の0以上が必要です")
    buoyancy_files = list_files(case, "BFREQ2")
    shear_files = list_files(case, "SFREQ2")
    stamps = paired_stamps(buoyancy_files, shear_files, selection)
    grid, wet, context = prepare_case(case, shape, x_index, surface_index, run_factory, includes_metric)
    cross_wet = wet[:, :, x_index]
    names = ("BFREQ2/cross", "SFREQ2/cross", "Ri/cross")
    axes = coordinates(grid, "cross", "index")
    specs = {name: (axes, "index") for name in names}

    def frames():
        for stamp in stamps:
            b = read_view(buoyancy_files[stamp], "BFREQ2", "cross", shape, x_index, surface_index)
            s = read_view(shear_files[stamp], "SFREQ2", "cross", shape, x_index, surface_index)
            b, s = mask_values(b, cross_wet), mask_values(s, cross_wet)
            ri = richardson(b, s, shear_min)
            ri_stats, shear_stats = ri_diagnostics(ri, s, shear_min)
            yield {names[0]: (b, {}), names[1]: (s, shear_stats), names[2]: (ri, ri_stats)}

    stream_frames(out, specs, stamps, frames(), make_gif, fps,
                  {**context, "shear_min": shear_min, "ri_reference": .25})
`
};

function kinacoProjectSolution(kind) {
  const common = ["files", "binary", "grid", "mask", "plot", "outputs"];
  const extra = {salinity: "gradient", velocity: "mouth", ri: "richardson"}[kind];
  const sources = extra ? [...common, extra] : common;
  return [...sources.map(name => kinacoPython[name]), kinacoProjectPipeline, kinacoProjectBodies[kind]].join("\n\n");
}

const kinacoCheckArtifacts = `import csv
from PIL import Image

def project_file(folder, filename):
    path = folder / filename
    assert path.is_file(), f"{path}: このファイルを保存してください"
    return path

def check_field(folder, stamps, expected_shape, scale, layout, gif=False, fps=5):
    with project_file(folder, "summary.csv").open(encoding="utf-8", newline="") as file:
        table = csv.DictReader(file)
        required = {"step", "stamp", "valid_count", "sample_mean", "min", "max"}
        missing = required - set(table.fieldnames or [])
        assert not missing, f"{folder}/summary.csv: 不足している列は {', '.join(sorted(missing))} です"
        rows = list(table)
    csv_stamps = [row["stamp"] for row in rows]
    assert csv_stamps == list(stamps), f"{folder}/summary.csv: 時刻は {list(stamps)} の順です。現在は {csv_stamps} です"
    csv_steps = [int(row["step"]) for row in rows]
    assert csv_steps == list(range(len(stamps))), f"{folder}/summary.csv: step は選択後の順番を0から数えます"
    processed = np.load(project_file(folder, "processed_times.npy"), allow_pickle=False).tolist()
    assert processed == list(stamps), f"{folder}/processed_times.npy: CSVと同じ時刻ラベルを保存します"
    fields = []
    for stamp, row in zip(stamps, rows):
        path = project_file(folder, f"{stamp}.npy")
        values = np.load(path, allow_pickle=False)
        assert values.shape == expected_shape, f"{path}: 配列の形は {expected_shape} です。現在は {values.shape} です"
        assert not np.isinf(values).any(), f"{path}: 無限大を NaN に変換してください"
        finite = values[np.isfinite(values)]
        assert int(row["valid_count"]) == finite.size, f"{folder}/summary.csv: 時刻{stamp}のNPYにある有限値は{finite.size}個です"
        for key, fn in (("sample_mean", np.mean), ("min", np.min), ("max", np.max)):
            expected = fn(finite) if finite.size else np.nan
            assert np.isclose(float(row[key]), expected, equal_nan=True), f"{folder}/summary.csv: 時刻{stamp}の{key}をNPYの有限値から計算します"
        with Image.open(project_file(folder, f"{stamp}.png")) as image:
            assert image.format == "PNG", f"{folder}/{stamp}.png: PNG形式で保存してください"
        fields.append(values)
    project_file(folder, "sample_mean_timeseries.png")
    with np.load(project_file(folder, "coordinates.npz"), allow_pickle=False) as data:
        assert {"horizontal", "vertical"}.issubset(data.files), f"{folder}/coordinates.npz: 座標のキーは horizontal と vertical です"
        x, y = data["horizontal"], data["vertical"]
        assert x.ndim == y.ndim == 1 and (y.size, x.size) == expected_shape, f"{folder}/coordinates.npz: 縦と横の座標は一次元で、NPYの軸の長さと一致します"
        assert np.all(np.isfinite(x)) and np.all(np.isfinite(y)), f"{folder}/coordinates.npz: 座標には有限値を使います"
        assert np.all(np.diff(x) > 0) and np.all(np.diff(y) > 0), f"{folder}/coordinates.npz: 座標は小さい値から順に並べます"
    metadata = json.loads(project_file(folder, "metadata.json").read_text(encoding="utf-8"))
    assert metadata.get("scale") == scale, f"{folder}/metadata.json: scale に {scale} を記録してください"
    assert metadata.get("layout") == layout, f"{folder}/metadata.json: layout に {layout} を記録してください"
    assert metadata.get("raw_dtype") == ">f4", f"{folder}/metadata.json: raw_dtype に >f4 を記録してください"
    shape = metadata.get("shape_3d")
    assert isinstance(shape, list) and len(shape) == 3, f"{folder}/metadata.json: shape_3d に [nz, ny, nx] を記録してください"
    if gif:
        with Image.open(project_file(folder, "frames.gif")) as image:
            assert image.n_frames == len(stamps), f"{folder}/frames.gif: 選択した時刻の数だけフレームを追加します"
            expected_duration = int(100 / fps) * 10
            assert image.info.get("duration") == expected_duration, f"{folder}/frames.gif: {fps} fps では1枚の間隔は {expected_duration} ミリ秒です"
    else:
        assert not (folder / "frames.gif").exists(), f"{folder}: make_gif が False の場合は frames.gif を作りません"
    return fields, rows, x, y
`;

const kinacoProjectChecks = {
  ssh: `shape = (4, 3, 5)
case = make_case(Path("input"), offset=.07, stamps=("075", "005", "025"), shape=shape)
out = Path("artifacts")
analyze(case, out, shape, 2, 3, practice_run, selection=slice(0, 2), fps=4)
fields, _, x, y = check_field(out / "SSH/surface", ["005", "025"], (3, 5), "linear", "center", gif=True, fps=4)
assert np.allclose(x, [.5, 2, 4.5, 8, 12.5]) and np.allclose(y, [1.5, 4.5, 7.5]), "metricとセル中心を確認"
assert np.isnan(fields[0][0, 0]), "TOPOMASKの表層を使って陸を除く"
assert np.isclose(fields[0][1, 4], .21) and np.isclose(fields[1][1, 4], .41), "時刻・軸・符号を確認"
assert np.isclose(fields[0][2, 0], .06), "正負を含む元の値で計算します"
assert not (out / "SSH/surface/075.npy").exists()`,
  salinity: `shape = (4, 3, 4)
case = make_case(Path("input"), offset=-.1)
out = Path("artifacts")
analyze(case, out, shape, 1, 3, practice_run, make_gif=False)
stamps = ["002", "010"]
surface, _, _, _ = check_field(out / "S/surface", stamps, (3, 4), "linear", "center")
cross, _, _, z = check_field(out / "S/cross", stamps, (4, 3), "linear", "center")
gradient, _, _, mid = check_field(out / "dS_dz/cross", stamps, (3, 3), "symlog", "center")
assert np.isnan(surface[0][0, 0]) and np.isnan(cross[0][0, 0])
assert np.isclose(surface[0][1, 1], cross[0][-1, 1])
assert np.allclose(z, [-7.5, -6., -3., -.5])
assert np.allclose(mid, [-6.75, -4.5, -1.75])
for values in gradient:
    assert np.isnan(values[0, 0]) and np.count_nonzero(np.isfinite(values)) == 8
    assert np.allclose(values[np.isfinite(values)], .4, atol=1e-5), "非等間隔でも直線の勾配は一定です"`,
  turbulence: `shape = (4, 3, 4)
case = make_case(Path("input"))
(case / "GLS" / "GLS.010").rename(case / "GLS" / "GLS.020")
out = Path("artifacts")
analyze(case, out, shape, 1, 3, practice_run, make_gif=False)
for name, factor in (("TKE", 1), ("GLS", 2), ("VISCT", 3), ("DIFFT", 4)):
    stamps = ["002", "020"] if name == "GLS" else ["002", "010"]
    layout = "center" if name in ("TKE", "GLS") else "index"
    fields, _, _, z = check_field(out / name / "cross", stamps, (4, 3), "log", layout)
    assert np.isnan(fields[0][0, 0])
    assert fields[0][1, 0] == 0 and fields[0][1, 1] < 0, "LogNorm用の欠測は図だけに適用"
    assert np.isclose(fields[0][2, 2], factor * 3.02e-4)
    assert np.allclose(z, [-7.5, -6, -3, -.5] if layout == "center" else [0, 1, 2, 3])
analyze(case, out / "subset", shape, 1, 3, practice_run,
        selection=slice(0, 1), make_gif=False, variables=("DIFFT",))
assert {path.name for path in (out / "subset").iterdir()} == {"DIFFT"}`,
  velocity: `shape = (4, 3, 4)
case = make_case(Path("input"))
out = Path("artifacts")
analyze(case, out, shape, 1, 3, practice_run, make_gif=False,
        mouth=(1, (0, 4), (0, 2), "positive", .5, 2.))
for variable, expected in (("U", .02), ("V", .32), ("W", .0002)):
    fields, _, x, z = check_field(out / variable / "cross", ["002", "010"], (4, 3), "linear", "index")
    assert np.isclose(fields[0][1, 1], expected), f"{variable}の成分や軸を確認"
    assert np.array_equal(x, [0, 1, 2]) and np.array_equal(z, [0, 1, 2, 3])
with (out / "V_mouth/mouth_velocity.csv").open(encoding="utf-8", newline="") as file:
    first, second = list(csv.DictReader(file))
assert np.isclose(float(first["wet_area_m2"]), 23.)
assert np.isclose(float(first["Q_m3_s_reference"]), 8.26, atol=1e-5)
assert np.isclose(float(first["mean_V_m_s"]), 8.26 / 23.) and np.isclose(float(first["Fr"]), 8.26 / 23.)
assert np.isnan(float(second["Q_m3_s_reference"])) and np.isnan(float(second["mean_V_m_s"]))
assert np.isclose(float(second["finite_area_fraction"]), 22 / 23)
for name in ("mean_V_m_s", "Q_m3_s_reference", "Fr"):
    assert (out / "V_mouth" / f"{name}.png").is_file()`,
  ri: `shape = (4, 3, 4)
case = make_case(Path("input"))
out = Path("artifacts")
analyze(case, out, shape, 1, 3, practice_run, make_gif=False)
for variable, scale in (("BFREQ2", "symlog"), ("SFREQ2", "log"), ("Ri", "symlog")):
    fields, rows, _, _ = check_field(out / variable / "cross", ["002", "010"], (4, 3), scale, "index")
    if variable == "SFREQ2":
        assert int(rows[0]["negative_count"]) == 1 and int(rows[0]["excluded_small_shear_count"]) == 2
    if variable == "Ri":
        assert np.allclose(fields[0], [[np.nan, np.nan, np.nan], [-.2, np.nan, .3], [-.2, .3, .3], [-.2, .3, .3]], equal_nan=True)
        assert np.isclose(float(rows[0]["fraction_Ri_negative"]), 3 / 8)
        assert float(rows[0]["fraction_0_le_Ri_lt_reference"]) == 0
(case / "SFREQ2" / "SFREQ2.010").rename(case / "SFREQ2" / "SFREQ2.020")
try:
    analyze(case, out / "mismatch", shape, 1, 3, practice_run, make_gif=False, selection=slice(0, 1))
except ValueError:
    assert not (out / "mismatch").exists(), "成果物を作る前に時刻不一致を検出"
else:
    raise AssertionError("選択範囲外の時刻の不一致も検出します")`
};
