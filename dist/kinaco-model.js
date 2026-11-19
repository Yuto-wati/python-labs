// Python building blocks used by the worked examples and project solutions.
const kinacoPython = {
  files: `from pathlib import Path

def list_files(case, variable):
    prefix = variable + "."
    files = {}
    for path in (case / variable).glob(prefix + "*"):
        stamp = path.name[len(prefix):]
        if path.is_file() and stamp and stamp[0].isdigit() and all(c.isdigit() or c == "_" for c in stamp):
            files[stamp] = path
    if not files:
        raise FileNotFoundError(case / variable)
    return files

def selected_stamps(files, selection=slice(None)):
    stamps = sorted(files)[selection]
    if not stamps:
        raise ValueError("処理対象の時刻がありません")
    return stamps
`,
  binary: `import numpy as np

def map_file(path, shape, dtype=">f4"):
    expected = int(np.prod(shape)) * np.dtype(dtype).itemsize
    actual = path.stat().st_size
    if actual != expected:
        raise ValueError(f"{path.name}: {actual} bytes, expected {expected}")
    return np.memmap(path, shape=shape, dtype=dtype, mode="r")

def read_view(path, variable, view, shape, x_index, surface_index, dtype=">f4"):
    if variable == "SSH":
        if view != "surface":
            raise ValueError("SSHはsurfaceのみ")
        raw = map_file(path, shape[1:], dtype)
        return np.array(raw, dtype=float, copy=True)
    raw = map_file(path, shape, dtype)
    if view == "surface":
        plane = raw[surface_index, :, :]
    elif view == "cross":
        plane = raw[:, :, x_index]
    else:
        raise ValueError(f"未知のview: {view}")
    return np.array(plane, dtype=float, copy=True)
`,
  grid: `def metric_vector(case, axis, shape):
    nz, ny, nx = shape
    count = {"x": nx, "y": ny, "z": nz}[axis]
    path = case / f"METRIC_{axis.upper()}"
    if not path.is_file():
        return np.ones(count)
    if path.stat().st_size % np.dtype(">f8").itemsize:
        raise ValueError(f"{path.name}: 要素境界に余分なバイトがあります")
    data = np.fromfile(path, dtype=">f8")
    if data.size == count:
        return data
    if axis in ("x", "y") and data.size == nx * ny:
        field = data.reshape(ny, nx)
        line = field[0] if axis == "x" else field[:, 0]
        reference = line[None, :] if axis == "x" else line[:, None]
        if np.allclose(field, reference, rtol=1e-10, atol=1e-12):
            return line.copy()
    raise ValueError(f"{path.name}: 1次元の格子幅に変換できません")

def axis_geometry(base, metric, vertical=False):
    base = np.asarray(base, dtype=float).reshape(-1)
    if base.size not in (1, len(metric)):
        raise ValueError("deltaの要素数が不正です")
    width = base * metric
    if not np.all(np.isfinite(width) & (width > 0)):
        raise ValueError("セル幅は正の有限値が必要です")
    edges = np.r_[0., np.cumsum(width)]
    if vertical:
        edges -= edges[-1]
    return width, edges, (edges[:-1] + edges[1:]) / 2

def geometry(case, shape, run_factory, includes_metric=False):
    if not (case / "RUNINFO").is_file():
        raise FileNotFoundError(case / "RUNINFO")
    run = run_factory(str(case / "RUNINFO"))
    grid = {}
    for axis, count in zip("xyz", reversed(shape)):
        metric = np.ones(count) if includes_metric else metric_vector(case, axis, shape)
        grid[axis] = axis_geometry(getattr(run, f"delta_{axis}"), metric, axis == "z")
    return grid

def coordinates(grid, view, layout):
    axes = "xy" if view == "surface" else "yz"
    vectors = []
    for axis in axes:
        width, edges, centers = grid[axis]
        if layout == "index":
            vectors.append(np.arange(width.size))
        elif layout == f"{axis}_face_upper":
            vectors.append(edges[1:])
        else:
            vectors.append(centers)
    return tuple(vectors)
`,
  mask: `def mask_values(values, wet):
    if values.shape != wet.shape:
        raise ValueError("配列とマスクのshapeが異なります")
    result = np.array(values, dtype=float, copy=True)
    result[~wet.astype(bool) | ~np.isfinite(result)] = np.nan
    return result

def summarize(values):
    finite = values[np.isfinite(values)]
    return {
        "valid_count": int(finite.size),
        "sample_mean": float(finite.mean()) if finite.size else np.nan,
        "min": float(finite.min()) if finite.size else np.nan,
        "max": float(finite.max()) if finite.size else np.nan,
    }
`,
  gradient: `def salinity_gradient(salinity, z, wet):
    if len(z) < 2 or salinity.shape != wet.shape or salinity.shape[0] != len(z):
        raise ValueError("塩分、湿潤マスク、zのshapeを確認してください")
    distance = np.diff(z)
    if not np.all(np.isfinite(distance) & (distance > 0)):
        raise ValueError("zは有限で単調増加である必要があります")
    gradient = np.diff(mask_values(salinity, wet), axis=0) / distance[:, None]
    both_wet = wet[:-1] & wet[1:]
    return mask_values(gradient, both_wet), (z[:-1] + z[1:]) / 2
`,
  richardson: `def paired_stamps(buoyancy_files, shear_files, selection=slice(None)):
    if buoyancy_files.keys() != shear_files.keys():
        missing_shear = sorted(buoyancy_files.keys() - shear_files.keys())
        missing_buoyancy = sorted(shear_files.keys() - buoyancy_files.keys())
        raise ValueError(f"時刻不一致: SFREQ2にない {missing_shear}, BFREQ2にない {missing_buoyancy}")
    return selected_stamps(buoyancy_files, selection)

def richardson(buoyancy, shear, minimum):
    if buoyancy.shape != shear.shape or not np.isfinite(minimum) or minimum < 0:
        raise ValueError("shapeとシアの下限を確認してください")
    valid = np.isfinite(buoyancy) & np.isfinite(shear) & (shear > minimum)
    result = np.full(buoyancy.shape, np.nan)
    with np.errstate(over="ignore"):
        np.divide(buoyancy, shear, out=result, where=valid)
    result[~np.isfinite(result)] = np.nan
    return result

def ri_diagnostics(ri, shear, minimum, reference=0.25):
    finite = ri[np.isfinite(ri)]
    return (
        {"fraction_Ri_negative": float((finite < 0).mean()) if finite.size else np.nan,
         "fraction_0_le_Ri_lt_reference": float(((finite >= 0) & (finite < reference)).mean()) if finite.size else np.nan},
        {"negative_count": int((np.isfinite(shear) & (shear < 0)).sum()),
         "excluded_small_shear_count": int((np.isfinite(shear) & (shear >= 0) & (shear <= minimum)).sum())},
    )
`,
  mouth: `def mouth_mask(topomask, j, z_range, x_range, face):
    nz, ny, nx = topomask.shape
    z0, z1 = z_range
    x0, x1 = x_range
    if not (0 <= j < ny and 0 <= x0 < x1 <= nx and 0 <= z0 < z1 <= nz):
        raise ValueError("河口の範囲が格子の外にあります")
    z, x = slice(z0, z1), slice(x0, x1)
    if face == "center_like":
        return topomask[z, j, x] != 0
    offset = {"positive": 1, "negative": -1}.get(face)
    if offset is None or not 0 <= j + offset < ny:
        raise ValueError("面の指定または隣接セルを確認してください")
    return (topomask[z, j, x] != 0) & (topomask[z, j + offset, x] != 0)

def mouth_summary(values, wet, dx, dz, g_prime=None, depth=None):
    area = dz[:, None] * dx[None, :]
    wet_area = float(area[wet].sum())
    if wet_area <= 0:
        raise ValueError("河口に水セルがありません")
    valid = wet & np.isfinite(values)
    q = float((area[valid] * values[valid]).sum()) if np.array_equal(valid, wet) else np.nan
    result = {
        "wet_area_m2": wet_area,
        "finite_area_fraction": float(area[valid].sum()) / wet_area,
        "Q_m3_s_reference": q,
        "mean_V_m_s": q / wet_area,
    }
    if g_prime is not None:
        if depth is None or not (np.isfinite(g_prime) and g_prime > 0 and np.isfinite(depth) and depth > 0):
            raise ValueError("換算重力と水深は正の有限値が必要です")
        result["Fr"] = abs(result["mean_V_m_s"]) / np.sqrt(g_prime * depth)
    return result
`,
  plot: `import matplotlib.pyplot as plt
from matplotlib.colors import Normalize, LogNorm, SymLogNorm
from matplotlib.ticker import FixedLocator, FuncFormatter, LogFormatterMathtext

def color_scale(scale, limits, linthresh=None):
    low, high = limits
    if not np.isfinite([low, high]).all() or low >= high:
        raise ValueError("色範囲を確認してください")
    if scale == "linear":
        return Normalize(low, high), np.linspace(low, high, 21)
    if scale == "log" and low > 0:
        return LogNorm(low, high), np.geomspace(low, high, 21)
    if scale == "symlog" and low == -high and linthresh is not None and 0 < linthresh < high:
        positive = np.geomspace(linthresh, high, 11)
        return SymLogNorm(linthresh, vmin=low, vmax=high), np.r_[-positive[::-1], 0., positive]
    raise ValueError("logは正範囲、symlogは対称範囲と正のlinthreshが必要です")

def draw_field(values, x, y, title, setting, labels, reference=None):
    scale, limits, linthresh, unit = setting
    norm, levels = color_scale(scale, limits, linthresh)
    visible = np.where(values > 0, values, np.nan) if scale == "log" else values
    visible = np.ma.masked_invalid(visible)
    if visible.shape != (len(y), len(x)):
        raise ValueError("図の配列shapeが座標と一致しません")
    fig, ax = plt.subplots(figsize=(5, 3), dpi=70)
    try:
        cmap = "plasma" if scale == "log" else "RdBu_r"
        ax.set_facecolor("0.87")
        if visible.count() and min(visible.shape) >= 2:
            artist = ax.contourf(x, y, visible, levels=levels, norm=norm, cmap=cmap, extend="both")
            if reference is not None and visible.min() < reference < visible.max():
                ax.contour(x, y, visible, levels=[reference], colors=["green"])
        elif visible.count():
            xx, yy = np.meshgrid(x, y)
            artist = ax.scatter(xx.ravel(), yy.ravel(), c=visible.ravel(), cmap=cmap, norm=norm)
        else:
            artist = plt.cm.ScalarMappable(norm=norm, cmap=cmap)
            ax.text(.5, .5, "No valid data", transform=ax.transAxes, ha="center")
        bar = fig.colorbar(artist, ax=ax, label=unit)
        if scale == "log":
            powers = 10.0 ** np.arange(np.ceil(np.log10(limits[0])), np.floor(np.log10(limits[1])) + 1)
            if powers.size:
                bar.locator = FixedLocator(powers)
                bar.formatter = LogFormatterMathtext()
        else:
            ticks = [limits[0], 0., limits[1]] if scale == "symlog" else np.linspace(*limits, 5)
            bar.locator = FixedLocator(ticks)
            bar.formatter = FuncFormatter(lambda value, position: f"{value:g}")
        bar.update_ticks()
        ax.set(xlabel=labels[0], ylabel=labels[1], title=title)
        fig.tight_layout()
        return fig
    except BaseException:
        plt.close(fig)
        raise
`,
  outputs: `import csv
import json
from contextlib import ExitStack, nullcontext
import imageio.v2 as imageio

def write_rows(path, rows):
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)

def write_metadata(path, settings):
    path.write_text(json.dumps(settings, ensure_ascii=False, indent=2, allow_nan=False), encoding="utf-8")

def writer_for(path, make_gif, fps):
    if not make_gif:
        return nullcontext()
    if not np.isfinite(fps) or fps <= 0:
        raise ValueError("fpsは正の有限値が必要です")
    return imageio.get_writer(path, mode="I", duration=1000 / fps, loop=0)

def save_frame(fig, path, writer, make_png=True):
    try:
        if make_png:
            fig.savefig(path)
        if writer is not None:
            fig.canvas.draw()
            rgb = np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()
            writer.append_data(rgb)
    finally:
        plt.close(fig)

def write_timeseries(path, rows, key, label, reference=None):
    fig, ax = plt.subplots(figsize=(5, 3), dpi=70)
    try:
        ax.plot([row["step"] for row in rows], [row[key] for row in rows])
        ax.set(xlabel="Selected output step", ylabel=label)
        ax.grid(alpha=.3)
        if reference is not None:
            ax.axhline(reference, color="gray", linestyle="--")
        fig.tight_layout()
        fig.savefig(path)
    finally:
        plt.close(fig)
`
};
