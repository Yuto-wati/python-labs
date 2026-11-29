// Source extracts at frResearchRevision. The geometry fixture supplies kinaco locally.
const frComparisonPython = {
  settings: String.raw`from dataclasses import dataclass, field
from collections.abc import Mapping
from types import MappingProxyType, SimpleNamespace
from pathlib import Path
import csv
import json
import sys
import numpy as np

@dataclass(frozen=True)
class FrComparisonSettings:
    """Case paths, fixed grid, time selection and output options for Fr comparisons."""

    nx: int = 500
    ny: int = 150
    nz: int = 40
    raw_dtype: str = ">f4"
    run_delta_includes_metric: bool = False
    x_index: int = 73
    surface_index: int = 39
    mouth_x: slice = field(default_factory=lambda: slice(70, 76))
    mouth_z: slice = field(default_factory=lambda: slice(30, 40))
    mouth_y: int = 19          # V[:, j, :] is the north face of j; 19|20 is the river mouth
    mouth_face: str = "positive"
    mouth_average: str = "area"
    h: float = 2.0
    mouth_river_salinity: float = 20.0
    mouth_ocean_salinity: float = 35.0
    g_prime: float | None = None   # None: g(S_ocean-S_river)/S_ocean unless use_linear_eos
    use_linear_eos: bool = False
    time_selection: slice = field(default_factory=lambda: slice(None))
    strict_times: bool = True
    do_interface_flux: bool = True
    contour_salinity: float = 32.0
    make_png: bool = True
    make_gif: bool = True
    save_s_slices: bool = False
    show_figures: bool = True
    fps: float = 10
    dpi: int = 150
    figsize: tuple = (12, 7)
    case_colors: tuple = ("red", "blue", "green", "orange", "purple", "brown", "hotpink", "black")
    reference_color: str = "magenta"
    case_linewidth: float = 1.6
    reference_linewidth: float = 2.5
    legend_columns: int = 3
    surface_xlim: tuple | None = None
    surface_ylim: tuple | None = None
    cross_ylim: tuple | None = None
    cross_zlim: tuple | None = None
    interface_s: float = 32.0
    band_width: int = 3
    save_profile_npy: bool = True
    profile_y_max_grid: int = 150
    profile_ylim: tuple | None = None
    do_interface_turbulence: bool = True
    interface_turbulence_variables: tuple = ("TKE", "GLS")
    turbulence_anchor: str = "upper"
    turbulence_ylims: Mapping = field(default_factory=lambda: {"TKE": None, "GLS": None})
    do_interface_check: bool = True
    save_interface_masks: bool = True
    case_dirs: Mapping = field(default_factory=dict)
    case_number_by_label: Mapping = field(default_factory=lambda: {"const": 0})
    reference_label: str = "const"
    reference_dir: str | Path | None = None
    use_reference: bool = True
    root_dir: Path = Path(".")
    output_dir: Path = Path("comparison_results/Fr")
    kinaco_python_dir: str | None = None

    def __post_init__(self):
        for name in ("case_dirs", "case_number_by_label", "turbulence_ylims"):
            object.__setattr__(self, name, MappingProxyType(dict(getattr(self, name))))
        object.__setattr__(self, "case_colors", tuple(self.case_colors))`,

  listing: String.raw`def list_files(case_dir, variable):
    prefix = variable + "."
    files = {}
    for path in (case_dir / variable).glob(prefix + "*"):
        stamp = path.name[len(prefix):]
        if (path.is_file() and stamp and stamp[0].isdigit()
                and all(c.isdigit() or c == "_" for c in stamp)):
            files[stamp] = path
    if not files:
        raise FileNotFoundError(f"{case_dir / variable}: 出力がありません")
    return files

def align_times(settings: FrComparisonSettings, file_maps):
    sets = {label: set(files) for label, files in file_maps.items()}
    labels = list(sets)
    first = sets[labels[0]]
    if settings.strict_times and any(times != first for times in sets.values()):
        details = {label: {"missing_vs_first": sorted(first - times)[:5],
                           "extra_vs_first": sorted(times - first)[:5]}
                   for label, times in sets.items() if times != first}
        raise ValueError(f"時刻集合が一致しません: {details}")
    common = set.intersection(*sets.values())
    for label, times in sets.items():
        if times - common:
            print(f"{label}: 共通時刻にない {len(times-common)} 出力を除外")
    stamps = sorted(common)[settings.time_selection]
    if not stamps:
        raise ValueError("共通する処理対象時刻がありません")
    return stamps`,

  geometry: String.raw`def open_raw(settings: FrComparisonSettings, path, shape, dtype=None):
    dtype = settings.raw_dtype if dtype is None else dtype
    expected = int(np.prod(shape)) * np.dtype(dtype).itemsize
    if path.stat().st_size != expected:
        raise ValueError(f"{path}: サイズ不一致 expected={expected}, actual={path.stat().st_size}")
    return np.memmap(path, dtype=dtype, mode="r", shape=shape)

def metric_vector(settings: FrComparisonSettings, case_dir, axis, size):
    path = case_dir / f"METRIC_{axis.upper()}"
    if not path.exists():
        return np.ones(size)
    data = np.fromfile(path, dtype=">f8")
    if data.size == size:
        return data
    if axis in ("x", "y") and data.size == settings.nx * settings.ny:
        field = data.reshape(settings.ny, settings.nx)
        line = field[0, :] if axis == "x" else field[:, 0]
        reference = line[None, :] if axis == "x" else line[:, None]
        if np.allclose(field, reference, rtol=1e-10, atol=1e-12):
            return line.copy()
        raise ValueError(f"{path}: 2D曲線座標を1D座標へ分離できません")
    raise ValueError(f"{path}: metricの要素数が不正です")

def validate_selection(settings: FrComparisonSettings):
    if not (0 <= settings.x_index < settings.nx and 0 <= settings.surface_index < settings.nz and 0 <= settings.mouth_y < settings.ny):
        raise ValueError("断面・層・河口y番号が範囲外です")
    for selection, count in ((settings.mouth_x, settings.nx), (settings.mouth_z, settings.nz)):
        if (selection.start is None or selection.stop is None
                or not 0 <= selection.start < selection.stop <= count
                or selection.step not in (None, 1)):
            raise ValueError("河口sliceは範囲内の連続する区間にしてください")

def load_geometry(settings: FrComparisonSettings, case_dir):
    validate_selection(settings)
    if not (case_dir / "RUNINFO").is_file():
        raise FileNotFoundError(case_dir / "RUNINFO")
    if settings.kinaco_python_dir:
        module_dir = str(Path(settings.kinaco_python_dir).expanduser())
        if module_dir not in sys.path:
            sys.path.append(module_dir)
    run = kinaco.Run(str(case_dir / "RUNINFO"))
    geo = {}
    for axis, count in (("x", settings.nx), ("y", settings.ny), ("z", settings.nz)):
        width = np.asarray(getattr(run, f"delta_{axis}"), dtype=float).reshape(-1)
        if width.size == 1:
            width = np.full(count, width.item())
        if width.size != count:
            raise ValueError(f"{case_dir}: delta_{axis}の長さが不正です")
        if not settings.run_delta_includes_metric:
            width = width * metric_vector(settings, case_dir, axis, count)
        if not np.all(np.isfinite(width) & (width > 0)):
            raise ValueError(f"{case_dir}: {axis}方向の格子幅が不正です")
        edges = np.r_[0., np.cumsum(width)]
        if axis == "z":
            edges -= edges[-1]
        geo[f"d{axis}"] = width
        geo[f"{axis}_edges"] = edges
        geo[f"{axis}_center"] = (edges[:-1] + edges[1:]) / 2
    mask = open_raw(settings, case_dir / "TOPOMASK", (settings.nz, settings.ny, settings.nx), np.int8)
    geo["wet_surface"] = np.array(mask[settings.surface_index] != 0, copy=True)
    geo["wet_cross"] = np.array(mask[:, :, settings.x_index] != 0, copy=True)
    wet = np.array(mask[settings.mouth_z, settings.mouth_y, settings.mouth_x] != 0, copy=True)
    if settings.mouth_face == "positive":
        if settings.mouth_y + 1 >= settings.ny:
            raise ValueError("河口Vの正側隣接セルが範囲外です")
        wet &= mask[settings.mouth_z, settings.mouth_y + 1, settings.mouth_x] != 0
    elif settings.mouth_face == "negative":
        if settings.mouth_y == 0:
            raise ValueError("河口Vの負側隣接セルが範囲外です")
        wet &= mask[settings.mouth_z, settings.mouth_y - 1, settings.mouth_x] != 0
    elif settings.mouth_face != "center_like":
        raise ValueError("MOUTH_FACEはcenter_like/positive/negativeから選びます")
    geo["wet_mouth"] = wet
    geo["mouth_area"] = geo["dz"][settings.mouth_z, None] * geo["dx"][None, settings.mouth_x]
    del mask
    return geo`,

  mouth: String.raw`def _case_id(case_number: int | str) -> str:
    case_name = str(case_number)
    if case_name in ("0", "const"):
        return "0"
    if case_name not in _CASE_NAMES:
        raise ValueError(f"Case must be 1–8, 0 or 'const', got {case_number!r}")
    return case_name

def comparison_case_tag(case_numbers) -> str:
    """Return sorted, distinct case IDs joined by a hyphen for shared results."""
    ids = sorted({_case_id(case_number) for case_number in case_numbers})
    if not ids:
        raise ValueError("At least one case is needed to name a result")
    return "-".join(ids)

def result_path(path: str | Path, case_number: int | str) -> Path:
    """Add the case number, or a combined comparison tag, before the extension."""
    parts = str(case_number).split("-")
    identifier = comparison_case_tag(parts)
    path = Path(path)
    return path.with_name(f"{path.stem}_{identifier}{path.suffix}")

SALINITY_RATIO_GRAVITY = 9.81

SALINITY_RATIO_SOURCE = "salinity_ratio"

def linear_eos(runinfo):
    """Read the verified linear EOS and its documented defaults."""
    import f90nml

    params = f90nml.read(Path(runinfo)).get("parameters", {})
    if params.get("eq_of_state") != 1:
        return None
    beta = float(params.get("eos_lin_beta", 8e-4))
    gravity = float(params.get("gravity", 9.80665))
    if not np.isfinite([beta, gravity]).all() or min(beta, gravity) <= 0:
        raise ValueError("EOS_LIN_BETA and GRAVITY must be positive and finite")
    return {"beta_per_psu": beta, "gravity_m_s2": gravity}

def eos_reduced_gravity(eos, ocean_salinity, river_salinity):
    """Return g β (S_ocean − S_river) in m/s²."""
    gap = float(ocean_salinity) - float(river_salinity)
    if not np.isfinite(gap) or gap <= 0:
        raise ValueError("Ocean salinity must exceed the river salinity")
    return eos["gravity_m_s2"]*eos["beta_per_psu"]*gap

def salinity_ratio_gravity(ocean_salinity=35.0, river_salinity=20.0, gravity=SALINITY_RATIO_GRAVITY):
    """Return the mouth-Fr reduced gravity g (S_ocean − S_river)/S_ocean in m/s².

    This is the convention used for the existing mouth Fr peaks and the Fr_2
    calibration: 9.81 × (35 − 20)/35 ≈ 4.2043 m/s². The linear-EOS value from
    reduced_gravity (≈0.118 m/s² for β=8e-4 /psu) is a separate option.
    """
    ocean, river, gravity = float(ocean_salinity), float(river_salinity), float(gravity)
    if not np.isfinite([ocean, river, gravity]).all() or not ocean > river >= 0 or gravity <= 0:
        raise ValueError("Need finite gravity > 0 and ocean salinity > river salinity >= 0")
    return gravity * (ocean - river) / ocean

def section_statistics(values, wet, area, *, average="area"):
    """Return signed velocity, reference discharge and finite-area fraction."""
    values, wet, area = map(np.asarray, (values, wet, area))
    if values.shape != wet.shape or values.shape != area.shape:
        raise ValueError("Mouth velocity, mask and cell areas must have matching shapes")
    weights = area[wet]
    if not weights.size or np.any(~np.isfinite(weights) | (weights <= 0)):
        raise ValueError("Expected positive, finite areas in the wet mouth")
    total_area = float(weights.sum())
    valid = wet & np.isfinite(values)
    coverage = float(area[valid].sum() / total_area)
    if not np.array_equal(valid, wet):
        return np.nan, np.nan, coverage
    discharge = float(np.sum(values[wet] * weights))
    if average == "area":
        velocity = discharge / total_area
    elif average == "cell":
        velocity = float(values[wet].mean())
    else:
        raise ValueError("average must be 'area' or 'cell'")
    return velocity, discharge, coverage

def prepare_folder(settings: FrComparisonSettings, name):
    folder = settings.output_dir / name
    for kind in ("png", "gif", "npy", "csv"):
        (folder / kind).mkdir(parents=True, exist_ok=True)
    return folder

def save_geometry(settings: FrComparisonSettings, folder, label, geo):
    safe_label = label.replace(" ", "_")
    np.savez(result_path(folder / "npy" / f"coordinates.{safe_label}.npz",
                         settings.case_number_by_label[label]), **geo)

def save_metadata(settings: FrComparisonSettings, folder, paths, stamps, extra=None):
    case_numbers = {label: settings.case_number_by_label[label] for label in paths}
    tag = comparison_case_tag(case_numbers.values())
    metadata = {
        "root_dir": str(settings.root_dir.resolve()), "labels": list(paths),
        "case_numbers": case_numbers,
        "case_dirs": {label: str(path) for label, path in paths.items()},
        "reference_dir": str(paths[settings.reference_label]) if settings.reference_label in paths else None,
        "shape_3d": [settings.nz, settings.ny, settings.nx], "raw_dtype": settings.raw_dtype,
        "x_index": settings.x_index, "surface_index": settings.surface_index,
        "mouth_x": [settings.mouth_x.start, settings.mouth_x.stop],
        "mouth_z": [settings.mouth_z.start, settings.mouth_z.stop], "mouth_y": settings.mouth_y,
        "mouth_face": settings.mouth_face, "mouth_average": settings.mouth_average,
        "h_m": settings.h, "g_prime": settings.g_prime, "use_linear_eos": settings.use_linear_eos,
        "run_delta_includes_metric": settings.run_delta_includes_metric,
        "strict_times": settings.strict_times, "timestamps": list(stamps),
        "contour_salinity": settings.contour_salinity,
        "fps": settings.fps, "fixed_reference_geometry": True,
    }
    if extra:
        metadata.update(extra)
    result_path(folder / "metadata.json", tag).write_text(json.dumps(metadata, ensure_ascii=False, indent=2))

def reduced_gravity(settings: FrComparisonSettings, case_dir=None):
    """Return (g′ [m/s²], source) for the mouth Fr.

    The default is the salinity-ratio convention g(S_ocean−S_river)/S_ocean
    (4.2043 m/s² for 35/20 psu), the same as mouth_calibration. The linear EOS
    gβΔS is used only with use_linear_eos=True; G_PRIME overrides both.
    """
    if settings.g_prime is not None:
        if settings.use_linear_eos:
            raise ValueError("G_PRIME指定とUSE_LINEAR_EOS=Trueは同時に使わないでください")
        if not (np.isfinite(settings.g_prime) and settings.g_prime > 0):
            raise ValueError("G_PRIMEは正の有限値にしてください")
        return float(settings.g_prime), "manual"
    if settings.use_linear_eos:
        if case_dir is None:
            raise ValueError("USE_LINEAR_EOS=TrueにはケースのRUNINFOが必要です")
        eos = linear_eos(Path(case_dir) / "RUNINFO")
        if eos is None:
            raise ValueError(f"{case_dir}: RUNINFOがEQ_OF_STATE=1ではないため線形EOSのg′を計算できません")
        return eos_reduced_gravity(eos, settings.mouth_ocean_salinity, settings.mouth_river_salinity), "linear_eos"
    return salinity_ratio_gravity(settings.mouth_ocean_salinity, settings.mouth_river_salinity), "salinity_ratio"

def mouth_statistics(settings: FrComparisonSettings, values, geo):
    return section_statistics(values, geo["wet_mouth"], geo["mouth_area"], average=settings.mouth_average)

def draw_comparison(settings: FrComparisonSettings, folder, results, stamps, key, ylabel, filename, reference=None):
    fig, ax = plt.subplots(figsize=settings.figsize)
    try:
        for i, (label, fields) in enumerate(results.items()):
            ax.plot(np.arange(len(stamps)), fields[key], label=label,
                    color=settings.case_colors[i % len(settings.case_colors)], linewidth=2)
        if reference is not None:
            ax.axhline(reference, color="gray", linestyle="--", label=f"Reference = {reference:g}")
        ax.set(xlabel="Selected output step", ylabel=ylabel, title=filename.replace("_", " "))
        ax.grid(alpha=.3)
        ax.legend(ncol=settings.legend_columns)
        fig.tight_layout()
        if settings.make_png:
            tag = comparison_case_tag(settings.case_number_by_label[label] for label in results)
            fig.savefig(result_path(folder / "png" / f"{filename}.png", tag), dpi=settings.dpi)
        if settings.show_figures:
            plt.show()
    finally:
        plt.close(fig)

@dataclass(frozen=True)
class MouthComparison:
    folder: Path
    results: dict
    stamps: list
    is_proxy: bool

def collect_mouth(settings: FrComparisonSettings):
    """Read the selected raw V and save the existing mouth statistics."""
    if not (np.isfinite(settings.h) and settings.h > 0):
        raise ValueError("Hは正の有限値にしてください")
    gravity_by_case, gravity_source_by_case, eos_by_case = {}, {}, {}
    file_maps = {label: list_files(path, "V") for label, path in settings.case_dirs.items()}
    stamps = align_times(settings, file_maps)
    folder = prepare_folder(settings, "mouth")
    results, rows = {}, []
    for label, case_dir in settings.case_dirs.items():
        g_prime, g_prime_source = reduced_gravity(settings, case_dir)
        is_proxy = False
        gravity_by_case[label] = g_prime
        gravity_source_by_case[label] = g_prime_source
        eos_by_case[label] = linear_eos(Path(case_dir) / "RUNINFO")
        geo = load_geometry(settings, case_dir)
        save_geometry(settings, folder, label, geo)
        fields = {"mean_V": [], "Q_ref": [], "coverage": [], "Fr": []}
        for step, stamp in enumerate(stamps):
            raw = open_raw(settings, file_maps[label][stamp], (settings.nz, settings.ny, settings.nx))
            v = np.array(raw[settings.mouth_z, settings.mouth_y, settings.mouth_x], dtype=float, copy=True)
            del raw
            mean_v, q, coverage = mouth_statistics(settings, v, geo)
            fields["mean_V"].append(mean_v)
            fields["Q_ref"].append(q)
            fields["coverage"].append(coverage)
            row = {"case": label, "step": step, "stamp": stamp,
                   "mean_V_m_s": mean_v, "Q_ref_m3_s": q,
                   "finite_area_fraction": coverage}
            fr = abs(mean_v) / np.sqrt(g_prime * settings.h)
            fields["Fr"].append(fr)
            row.update(Fr=fr, g_prime_m_s2=g_prime, g_prime_source=g_prime_source,
                       mouth_v_y_index=settings.mouth_y, h_m=settings.h)
            rows.append(row)
            del v
        results[label] = {key: np.asarray(value) for key, value in fields.items()}
        np.savez(result_path(folder / "npy" / f"mouth.{label.replace(' ', '_')}.npz",
                             settings.case_number_by_label[label]),
                 stamps=np.asarray(stamps), Fr_is_proxy=is_proxy,
                 case_number=settings.case_number_by_label[label], g_prime_m_s2=g_prime,
                 g_prime_source=g_prime_source, mouth_v_y_index=settings.mouth_y, h_m=settings.h,
                 **results[label])
        print(f"{label}: 河口の{len(stamps)}時刻を保存")
    tag = comparison_case_tag(settings.case_number_by_label[label] for label in results)
    with result_path(folder / "csv" / "mouth_comparison.csv", tag).open("w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(dict.fromkeys(k for row in rows for k in row)))
        writer.writeheader()
        writer.writerows(rows)
    np.save(result_path(folder / "npy" / "processed_times.npy", tag), np.asarray(stamps))
    save_metadata(settings, folder, settings.case_dirs, stamps, {"g_prime_used": g_prime if len(set(gravity_by_case.values())) == 1 else None,
                  "g_prime_by_case": gravity_by_case, "g_prime_source_by_case": gravity_source_by_case,
                  "eos_by_case": eos_by_case, "mouth_v_y_index": settings.mouth_y,
                  "mouth_v_face": f"north face of j={settings.mouth_y} (between y={settings.mouth_y} and {settings.mouth_y + 1})",
                  "mouth_river_salinity_psu": settings.mouth_river_salinity,
                  "mouth_ocean_salinity_psu": settings.mouth_ocean_salinity,
                  "Fr_is_proxy": is_proxy, "area": "fixed reference dx*dz"})
    return MouthComparison(folder, results, stamps, is_proxy)

def load_mouth_comparison(settings: FrComparisonSettings):
    """Load saved time series for plotting without reading model V again."""
    folder = settings.output_dir / "mouth"
    tag = comparison_case_tag(settings.case_number_by_label[label] for label in settings.case_dirs)
    stamps = np.load(result_path(folder / "npy" / "processed_times.npy", tag), allow_pickle=False).tolist()
    results = {}
    for label in settings.case_dirs:
        name = f"mouth.{label.replace(' ', '_')}.npz"
        path = result_path(folder / "npy" / name, settings.case_number_by_label[label])
        with np.load(path, allow_pickle=False) as data:
            if data["stamps"].tolist() != stamps:
                raise ValueError(f"{path}: 保存済み時刻が揃っていません。同じ設定で河口計算セルを実行してください。")
            results[label] = {key: data[key] for key in ("mean_V", "Q_ref", "coverage", "Fr") if key in data}
            is_proxy = bool(data["Fr_is_proxy"].item())
    return MouthComparison(folder, results, stamps, is_proxy)

def draw_mouth_result(settings: FrComparisonSettings, comparison: MouthComparison, key):
    """Draw one comparison using the same plot settings as the original notebook."""
    folder, results, stamps = comparison.folder, comparison.results, comparison.stamps
    if key == "mean_V":
        draw_comparison(settings, folder, results, stamps, key, "Mouth mean V [m/s]",
                        "Mouth_velocity_comparison")
    elif key == "Q_ref":
        draw_comparison(settings, folder, results, stamps, key, "Reference discharge [m3/s]",
                        "Mouth_discharge_comparison")
    elif key == "Fr":
        fr_cases = {label: fields for label, fields in results.items() if "Fr" in fields}
        if fr_cases:
            proxy = comparison.is_proxy
            draw_comparison(settings, folder, fr_cases, stamps, key,
                            "Legacy proxy (not physical Fr)" if proxy else "Mouth Froude number Fr",
                            "Mouth_Fr_proxy_comparison" if proxy else "Mouth_Froude_number_comparison",
                            reference=1.)
        else:
            print("保存済みの結果にFrがありません。河口計算セルを実行し直してください。")
    else:
        raise ValueError(f"Unknown mouth comparison: {key}")`,

  bands: String.raw`def nearest_salinity_cells(salt, threshold):
    """各yで塩分範囲に閾値を含む場合だけ最近傍の水域セルを選ぶ。同点なら小さいz番号。"""
    if salt.ndim != 2 or not np.isfinite(threshold):
        raise ValueError("有限の閾値と二次元S断面を指定してください")
    difference = np.where(np.isfinite(salt), np.abs(salt-threshold), np.inf)
    k = np.argmin(difference, axis=0)
    j = np.arange(salt.shape[1])
    # その水柱の有限な塩分範囲に閾値が含まれる場合だけ選ぶ。
    finite = np.isfinite(salt)
    minimum = np.min(np.where(finite, salt, np.inf), axis=0)
    maximum = np.max(np.where(finite, salt, -np.inf), axis=0)
    exists = (np.isfinite(difference[k, j])
              & (minimum <= threshold) & (threshold <= maximum))
    selected = np.zeros_like(salt, dtype=bool)
    selected[k[exists], j[exists]] = True
    distance = np.full(salt.shape[1], np.nan)
    distance[exists] = difference[k[exists], j[exists]]
    return selected, distance

def sum_selected_band(values, selected, width):
    if values.shape != selected.shape or not isinstance(width, int) or width < 0:
        raise ValueError("値と選択マスクの形状、および0以上の整数幅を確認してください")
    band = np.zeros_like(selected, dtype=bool)
    k, j = np.nonzero(selected)
    for offset in range(-width, width+1):
        indices = k+offset
        inside = (indices >= 0) & (indices < values.shape[0])
        band[indices[inside], j[inside]] = True
    summed = np.sum(np.where(band & np.isfinite(values), values, 0.), axis=0)
    summed[~selected.any(axis=0) | (band & ~np.isfinite(values)).any(axis=0)] = np.nan
    return summed, band

def nearest_center_band_sum(salt, values, threshold, width):
    if values.shape != salt.shape:
        raise ValueError("Sと中心変数の形状が一致しません")
    selected, _ = nearest_salinity_cells(salt, threshold)
    summed, band = sum_selected_band(values, selected, width)
    return summed, selected, band

def nearest_flux_band_sum(salt, flux, threshold, width, z_center):
    if flux.shape != (salt.shape[0]-1, salt.shape[1]):
        raise ValueError("SとF_zの形状が対応しません")
    z_center = np.asarray(z_center)
    if z_center.shape != (salt.shape[0],) or not np.all(np.diff(z_center) > 0):
        raise ValueError("z_centerは下から上へ昇順に指定してください")
    selected, _ = nearest_salinity_cells(salt, threshold)
    z_grad = (z_center[:-1]+z_center[1:])/2
    k, j = np.nonzero(selected)
    flux_selected = np.zeros_like(flux, dtype=bool)
    if k.size:
        nearest_k = np.argmin(np.abs(z_grad[:, None]-z_center[k][None, :]), axis=0)
        flux_selected[nearest_k, j] = True
    summed, band = sum_selected_band(flux, flux_selected, width)
    return summed, selected, band

def interface_band_sum(salt, flux, threshold, width):
    """32 psuをまたぐ位置を検出し、上下width格子の符号付き合計を返す。"""
    if not isinstance(width, int) or width < 0:
        raise ValueError("BAND_WIDTHは0以上の整数にしてください")
    if salt.ndim != 2:
        raise ValueError("S断面は二次元配列にしてください")
    expected = (salt.shape[0] - 1, salt.shape[1])
    if flux.shape != expected:
        raise ValueError(f"SとF_zの形状が対応しません: S={salt.shape}, F_z={flux.shape}")
    lower, upper = salt[:-1, :], salt[1:, :]
    finite = np.isfinite(lower) & np.isfinite(upper)
    interface = finite & (
        ((lower <= threshold) & (upper > threshold))
        | ((upper <= threshold) & (lower > threshold))
    )
    # Trueの格子を上下へ拡張。重なる位置はTrueのままなので二重に足さない。
    band = np.zeros_like(interface, dtype=bool)
    k_interface, j_interface = np.nonzero(interface)
    for offset in range(-width, width + 1):
        k = k_interface + offset
        inside = (k >= 0) & (k < flux.shape[0])
        band[k[inside], j_interface[inside]] = True
    summed = np.sum(np.where(band & np.isfinite(flux), flux, 0.0), axis=0)
    has_interface = interface.any(axis=0)
    has_missing = (band & ~np.isfinite(flux)).any(axis=0)
    summed[~has_interface | has_missing] = np.nan
    return summed, interface, band

def center_interface_band_sum(salt, values, threshold, width, anchor):
    """補間せず、S境界に隣接するセル番号を基準に上下widthセルを合計。"""
    if salt.ndim != 2 or values.shape != salt.shape:
        raise ValueError("Sと対象変数は同じ二次元形状にしてください")
    if anchor not in ("upper", "lower"):
        raise ValueError("TURBULENCE_ANCHORはupperまたはlowerです")
    if not isinstance(width, int) or width < 0:
        raise ValueError("幅は0以上の整数にしてください")
    _, interface, _ = interface_band_sum(
        salt, np.zeros((salt.shape[0]-1, salt.shape[1])), threshold, 0)
    k, j = np.nonzero(interface)
    center = k + (1 if anchor == "upper" else 0)
    band = np.zeros_like(values, dtype=bool)
    for offset in range(-width, width+1):
        indices = center + offset
        inside = (indices >= 0) & (indices < values.shape[0])
        band[indices[inside], j[inside]] = True
    summed = np.sum(np.where(band & np.isfinite(values), values, 0.), axis=0)
    summed[~interface.any(axis=0) | (band & ~np.isfinite(values)).any(axis=0)] = np.nan
    return summed, interface, band`,

  plots: String.raw`def profile_plot_limits(records, y_max_grid, manual_ylim, scale="log"):
    """全ケース・選択時刻で共通の表示範囲を決める。"""
    if scale not in ("linear", "log"):
        raise ValueError("scaleはlinearまたはlogを指定してください")
    if not records:
        raise ValueError("描画対象のケースがありません")
    if not isinstance(y_max_grid, int) or y_max_grid <= 0:
        raise ValueError("PROFILE_Y_MAX_GRIDは正の整数にしてください")
    for record in records:
        if y_max_grid >= len(record["geo"]["y_edges"]):
            raise ValueError("PROFILE_Y_MAX_GRIDがy方向の格子数を超えています")
    xlim = (
        min(float(record["geo"]["y_edges"][0]) for record in records),
        max(float(record["geo"]["y_edges"][y_max_grid]) for record in records),
    )
    if manual_ylim is not None:
        if not (len(manual_ylim) == 2 and np.all(np.isfinite(manual_ylim))
                and manual_ylim[0] < manual_ylim[1]
                and (scale == "linear" or manual_ylim[0] > 0)):
            raise ValueError("縦軸は有限な下限・上限の順に指定してください（対数軸は正値のみ）")
        return xlim, tuple(float(value) for value in manual_ylim)
    if scale == "linear":
        minimum, maximum = 0.0, 0.0
        for record in records:
            values = record["profiles"][:, :y_max_grid]
            finite = values[np.isfinite(values)]
            if finite.size:
                minimum = min(minimum, float(finite.min()))
                maximum = max(maximum, float(finite.max()))
        span = maximum - minimum
        if span == 0:
            return xlim, (0.0, 1.0)
        padding = 0.05 * span
        return xlim, (minimum - padding if minimum < 0 else 0.0,
                      maximum + padding if maximum > 0 else 0.0)
    minimum, maximum = np.inf, -np.inf
    for record in records:
        values = record["profiles"][:, :y_max_grid]
        positive = values[np.isfinite(values) & (values > 0)]
        if positive.size:
            minimum = min(minimum, float(positive.min()))
            maximum = max(maximum, float(positive.max()))
    if not np.isfinite(minimum):
        return xlim, (1e-10, 1e-1)  # 全時刻に正値がなくても軸は固定する
    lower = float(10.0 ** np.floor(np.log10(minimum)))
    upper = float(10.0 ** np.ceil(np.log10(maximum)))
    if lower == upper:
        lower /= 10.0
        upper *= 10.0
    return xlim, (lower, upper)

def plot_interface_profile(settings: FrComparisonSettings, y, widths, summed, label, stamp, step, frame_path,
                           xlim, ylim, quantity="Flux", ylabel=None, scale="log"):
    # 度数分布ではなく、y格子ごとのフラックス合計を棒の高さで示す。
    valid = np.isfinite(summed)
    if scale == "log":
        valid &= summed > 0
    fig, ax = plt.subplots(figsize=settings.figsize)
    try:
        ax.bar(y[valid], summed[valid], width=widths[valid], align="center",
               color="tab:blue", edgecolor="white", linewidth=.3)
        ax.set_yscale(scale)
        ax.set_xlim(*xlim)
        ax.set_ylim(*ylim)
        if not np.any(valid):
            ax.text(.5, .5, "No valid sum" if scale == "linear" else "No positive valid sum", transform=ax.transAxes,
                    ha="center", va="center")
        ax.set(title=f"{quantity} | S={settings.interface_s:g} band sum (+/-{settings.band_width} cells)"
                     f" | {label} | Step {step} | {stamp}",
               xlabel="Y (offshore distance) [m]",
               ylabel=ylabel or r"Sum of vertical salt flux [psu m s$^{-1}$]")
        ax.grid(alpha=.3, which="both", axis="y")
        ax.set_axisbelow(True)
        fig.tight_layout()
        fig.savefig(frame_path, dpi=settings.dpi)
    finally:
        plt.close(fig)

def save_interface_gif(settings: FrComparisonSettings, frame_dir, gif_path, stamps, fps, *, case_number, frame_prefix=None):
    """今回選んだ時刻のPNGだけを、1枚ずつ読み込んでGIFへ追加する。"""
    if not (np.isfinite(fps) and fps > 0):
        raise ValueError("FPSは正の有限値にしてください")
    if len(stamps) == 0:
        raise ValueError("GIFにする時刻がありません")
    # globではなく今回の時刻一覧から名前を作る。古い別時刻のPNGは混ぜない。
    prefix = frame_prefix or f"S{settings.interface_s:g}_band_sum_x_{settings.x_index}"
    frame_paths = [result_path(frame_dir / f"{prefix}.{stamp}.png", case_number)
                   for stamp in stamps]
    missing = [str(path) for path in frame_paths if not path.is_file()]
    if missing:
        raise FileNotFoundError(f"GIF用PNGがありません: {missing[:5]}")
    gif_path.parent.mkdir(parents=True, exist_ok=True)
    # Pillowの公開APIを使う。durationの単位はミリ秒。
    from PIL import Image

    def remaining_frames():
        for path in frame_paths[1:]:
            with Image.open(path) as source:
                frame = source.convert("RGB")
            try:
                yield frame
            finally:
                frame.close()

    with Image.open(frame_paths[0]) as source:
        first_frame = source.convert("RGB")
    try:
        first_frame.save(
            gif_path, format="GIF", save_all=True,
            append_images=remaining_frames(),
            duration=max(10, round(1000.0 / fps)), loop=0, disposal=2,
        )
    finally:
        first_frame.close()
    return gif_path`
};
