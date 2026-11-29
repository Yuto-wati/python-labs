// Pinned excerpts. A local fixture supplies kinaco.Run geometry.
const frSectionPython = {
  common: String.raw`from pathlib import Path
from dataclasses import dataclass, replace
from contextlib import nullcontext, redirect_stdout
from types import SimpleNamespace
from math import prod
from io import StringIO
import csv
import json
import re
import numpy as np
from numpy.typing import NDArray
_CASE_NAMES = tuple(str(number) for number in range(1, 9))

def _case_id(case_number: int | str) -> str:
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

def existing_result_path(path: str | Path, case_number: int | str) -> Path:
    """Prefer a numbered result, with a read-only fallback to a legacy name."""
    path = Path(path)
    numbered = result_path(path, case_number)
    return numbered if numbered.is_file() or not path.is_file() else path

def analysis_result_dir(root: str | Path, analysis: str, condition: str) -> Path:
    """Return the condition directory beneath the case or series results."""
    for name in (analysis, condition):
        if name in ("", ".", "..") or Path(name).name != name:
            raise ValueError(f"Expected a single result directory name, got {name!r}")
    return Path(root) / "analysis_results" / analysis / condition

def analysis_result_path(
    condition_dir: str | Path, filename: str | Path, case_number: int | str,
) -> Path:
    """Group outputs by extension and append the case ID before it."""
    name = str(filename)
    filename = Path(filename)
    if name != filename.name or not filename.suffix:
        raise ValueError(f"Expected a result filename with an extension, got {name!r}")
    extension_dir = Path(condition_dir) / filename.suffix[1:].lower()
    extension_dir.mkdir(parents=True, exist_ok=True)
    return result_path(extension_dir / filename, case_number)

def map_raw_array(path: str | Path, shape: tuple[int, ...], dtype: str) -> np.memmap:
    """Map a headerless array read-only after checking its exact byte count."""
    if not shape or any(size <= 0 for size in shape):
        raise ValueError(f"Expected positive array dimensions, got {shape}")
    path = Path(path)
    expected = prod(shape) * np.dtype(dtype).itemsize
    actual = path.stat().st_size
    if actual != expected:
        raise ValueError(f"{path}: size mismatch, expected {expected} bytes, found {actual}")
    return np.memmap(path, dtype=dtype, mode="r", shape=shape, order="C")

def mask_values(values: NDArray[np.floating], wet: NDArray[np.bool_]) -> NDArray[np.floating]:
    """Copy values, setting land and nonfinite samples to NaN."""
    if values.shape != wet.shape:
        raise ValueError(f"Values and wet mask must have the same shape: {values.shape}, {wet.shape}")
    result = values.copy()
    result[~wet | ~np.isfinite(result)] = np.nan
    return result

def read_surface_salinity(
    case_dir: str | Path,
    stamp: str,
    *,
    shape_zyx: tuple[int, int, int],
    layer: int | None = None,
) -> tuple[NDArray[np.float64], NDArray[np.bool_]]:
    """Read one (y, x) salinity plane and its wet mask from a case directory.

    S is big-endian float32. TOPOMASK is int8 on the same tracer grid,
    with zero on land. In the notebook's bottom-to-top ordering, the
    surface is the last layer. The returned values use float64 like the
    notebook, while the Boolean mask distinguishes land from missing water.
    """
    if re.fullmatch(r"[0-9][0-9_]*", stamp) is None:
        raise ValueError(f"Invalid KINACO output stamp: {stamp!r}")
    nz, _, _ = shape_zyx
    if layer is None:
        layer = nz - 1
    if not 0 <= layer < nz:
        raise ValueError(f"Layer {layer} is outside [0, {nz})")

    case_dir = Path(case_dir)
    raw = map_raw_array(case_dir / "S" / f"S.{stamp}", shape_zyx, ">f4")
    topomask = map_raw_array(case_dir / "TOPOMASK", shape_zyx, "i1")
    wet = topomask[layer] != 0
    return mask_values(raw[layer].astype(np.float64), wet), wet`,

  views: String.raw`
import imageio.v2 as imageio
import matplotlib.pyplot as plt
from matplotlib.colors import LogNorm, Normalize, SymLogNorm
from matplotlib.ticker import FixedLocator, LogFormatterMathtext
mask_wet_values = mask_values

@dataclass(frozen=True)
class SectionViews:
    """One notebook's grid, selection and plotting options."""

    nx: int
    ny: int
    nz: int
    x_index: int
    surface_index: int
    raw_dtype: str
    kinaco_python_dir: str | Path | None
    run_delta_includes_metric: bool
    time_selection: slice
    grid_layout: dict
    plot_settings: dict
    shear2_min: float
    ri_reference: float
    fps: float
    figsize: tuple[float, float]
    dpi: int
    contour_salinity: float
    make_png: bool
    make_gif: bool
    save_arrays: bool
    decade_colorbar_ticks: bool = False
    ri_contour_color: str = "black"
    ri_contour_linewidth: float = 1.2

    @staticmethod
    def list_files(variable, case_dir):
        """数値配列は読まず、時刻→ファイルの辞書だけを作る。"""
        prefix = variable + "."
        result = {}
        for path in (case_dir / variable).glob(prefix + "*"):
            stamp = path.name[len(prefix):]
            if (path.is_file() and stamp and stamp[0].isdigit()
                    and all(c.isdigit() or c == "_" for c in stamp)):
                result[stamp] = path
        if not result:
            raise FileNotFoundError(f"{case_dir / variable}: 生の出力がありません")
        return result

    def map_file(self, path, shape, dtype=None):
        dtype = self.raw_dtype if dtype is None else dtype
        expected = int(np.prod(shape)) * np.dtype(dtype).itemsize
        if path.stat().st_size != expected:
            raise ValueError(f"{path.name}: サイズ不一致 expected={expected}, actual={path.stat().st_size}")
        return np.memmap(path, dtype=dtype, mode="r", shape=shape)

    def read_view(self, path, variable, view):
        """必要な面だけをコピー。SSHは元データ自体が二次元。"""
        shape = (self.ny, self.nx) if variable == "SSH" else (self.nz, self.ny, self.nx)
        raw = self.map_file(path, shape)
        if variable == "SSH":
            if view != "surface":
                raise ValueError("SSHはsurface表示のみ")
            result = np.array(raw, dtype=float, copy=True)
        elif view == "surface":
            result = np.array(raw[self.surface_index], dtype=float, copy=True)
        elif view == "cross":
            result = np.array(raw[:, :, self.x_index], dtype=float, copy=True)
        else:
            raise ValueError(f"未知のview: {view}")
        del raw
        return result

    def metric_vector(self, axis, count, case_dir):
        """1D metricと、方向に分離できる2D水平metricに対応。"""
        path = case_dir / f"METRIC_{axis.upper()}"
        if not path.exists():
            return np.ones(count)
        data = np.fromfile(path, dtype=">f8")
        if data.size == count:
            return data
        if axis in ("x", "y") and data.size == self.nx * self.ny:
            field = data.reshape(self.ny, self.nx)
            line = field[0, :] if axis == "x" else field[:, 0]
            reference = line[None, :] if axis == "x" else line[:, None]
            if np.allclose(field, reference, rtol=1e-10, atol=1e-12):
                return line.copy()
            raise ValueError(
                f"{path.name}は二次元的に変化します。直交した1D実座標に分離できません。"
                "曲線座標用の描画が必要です。"
            )
        raise ValueError(f"{path.name}: 要素数を確認してください ({data.size})")

    def geometry(self, case_dir):
        """必要になった時点で初めてRUNINFO、metric、固定マスクを読む。"""
        if not (0 <= self.x_index < self.nx and 0 <= self.surface_index < self.nz):
            raise ValueError("X_INDEX / SURFACE_INDEXが範囲外です")
        if not (case_dir / "RUNINFO").is_file():
            raise FileNotFoundError(f"{case_dir}: RUNINFOがありません。FR_DIRとCASE_NUMBERを確認してください")
        if self.kinaco_python_dir:
            module_dir = str(Path(self.kinaco_python_dir).expanduser())
            if module_dir not in sys.path:
                sys.path.append(module_dir)
        run = kinaco.Run(str(case_dir / "RUNINFO"))
        result = {}
        for axis, count in (("x", self.nx), ("y", self.ny), ("z", self.nz)):
            base = np.asarray(getattr(run, f"delta_{axis}"), dtype=float).reshape(-1)
            if base.size == 1:
                base = np.full(count, base.item())
            if base.size != count:
                raise ValueError(f"delta_{axis}: 要素数が{count}ではありません")
            width = base if self.run_delta_includes_metric else base * self.metric_vector(axis, count, case_dir)
            if not np.all(np.isfinite(width) & (width > 0)):
                raise ValueError(f"{axis}方向のセル幅に異常があります")
            edges = np.r_[0., np.cumsum(width)]
            if axis == "z":
                edges -= edges[-1]
            result[f"d{axis}"] = width
            result[f"{axis}_edges"] = edges
            result[f"{axis}_center"] = (edges[:-1] + edges[1:]) / 2
        raw = self.map_file(case_dir / "TOPOMASK", (self.nz, self.ny, self.nx), np.int8)
        result["wet_cross"] = np.array(raw[:, :, self.x_index] != 0, copy=True)
        result["wet_surface"] = np.array(raw[self.surface_index] != 0, copy=True)
        del raw
        return result

    @staticmethod
    def wet_for_view(view, geo):
        # 基本マスクはトレーサーのTOPOMASK。面変数の境界は別途配置確認が必要。
        return geo[f"wet_{view}"]

    def view_coordinates(self, variable, view, geo):
        layout = self.grid_layout[variable]
        if layout == "index":
            if view == "surface":
                return np.arange(self.nx), np.arange(self.ny), "X index", "Y index"
            return np.arange(self.ny), np.arange(self.nz), "Y index", "Z index (bottom to top)"
        if layout not in ("center", "x_face_upper", "y_face_upper", "z_face_upper"):
            raise ValueError(f"GRID_LAYOUT[{variable}]が不正です")
        coords = {}
        for axis in "xyz":
            coords[axis] = geo[f"{axis}_edges"][1:] if layout == f"{axis}_face_upper" else geo[f"{axis}_center"]
        if view == "surface":
            return coords["x"], coords["y"], "X [m]", "Y [m]"
        return coords["y"], coords["z"], "Y [m]", "Z reference [m]"

    @staticmethod
    def mask_values(values, view, geo):
        return mask_wet_values(values, SectionViews.wet_for_view(view, geo))

    def selected_stamps(self, files):
        stamps = sorted(files)[self.time_selection]
        if not stamps:
            raise ValueError("処理対象の時刻がありません")
        return stamps

    def output_folder(self, variable, view, analysis_dir):
        return analysis_dir / variable / (
            f"cross_x_{self.x_index}" if view == "cross" else f"surface_k_{self.surface_index}"
        )

    def prepare_output(self, variable, view, geo, case_dir, analysis_dir, case_number):
        folder = self.output_folder(variable, view, analysis_dir)
        folder.mkdir(parents=True, exist_ok=True)
        for kind in ("png", "gif", "npy", "csv"):
            (folder / kind).mkdir(parents=True, exist_ok=True)
        a, b, xlabel, ylabel = self.view_coordinates(variable, view, geo)
        np.savez(result_path(folder / "npy" / "coordinates.npz", case_number), horizontal=a, vertical=b,
                 xlabel=xlabel, ylabel=ylabel, layout=self.grid_layout[variable],
                 x_index=self.x_index, surface_index=self.surface_index,
                 x_edges=geo["x_edges"], y_edges=geo["y_edges"], z_edges=geo["z_edges"])
        metadata = {
            "case_dir": str(case_dir.resolve()), "variable": variable, "view": view,
            "shape_3d": [self.nz, self.ny, self.nx], "raw_dtype": self.raw_dtype,
            "grid_layout": self.grid_layout[variable], "x_index": self.x_index,
            "surface_index": self.surface_index,
            "run_delta_includes_metric": self.run_delta_includes_metric,
            "metric_dtype": ">f8", "fixed_reference_z": True,
            "mask": "tracer TOPOMASK; face-specific masks are not reconstructed",
            "summary": "unweighted mean of finite grid samples, not transport",
            "time_axis": "selected output sequence index; original timestamp preserved",
            "shear2_min": self.shear2_min if variable == "Ri" else None,
            "ri_reference": self.ri_reference if variable == "Ri" else None,
            "plot": self.plot_settings[variable], "fps": self.fps,
        }
        result_path(folder / "metadata.json", case_number).write_text(json.dumps(metadata, ensure_ascii=False, indent=2))
        return folder

    def color_settings(self, variable):
        setting = self.plot_settings[variable]
        low, high = setting["limits"]
        if setting["scale"] == "log":
            if not 0 < low < high:
                raise ValueError(f"{variable}: logの表示範囲は正にしてください")
            return np.geomspace(low, high, 61), LogNorm(low, high)
        if not low < high:
            raise ValueError(f"{variable}: 表示範囲が不正です")
        if setting["scale"] == "symlog":
            threshold = setting["linthresh"]
            positive = np.geomspace(threshold, high, 50)
            if low != -high or not 0 < threshold < high:
                raise ValueError(f"{variable}: symlogは対称範囲と正のlinthreshを設定してください")
            return np.r_[-positive[::-1], 0., positive], SymLogNorm(threshold, vmin=low, vmax=high, base=10)
        return np.linspace(low, high, 61), Normalize(low, high)

    def draw_frame(self, variable, view, values, stamp, geo, folder, writer, case_number):
        if not (self.make_png or self.make_gif):
            return
        settings = self.plot_settings[variable]
        levels, norm = self.color_settings(variable)
        plotted = values.copy()
        if settings["scale"] == "log":
            plotted[plotted <= 0] = np.nan  # 保存する数値配列は変更しない
        a, b, xlabel, ylabel = self.view_coordinates(variable, view, geo)
        fig, ax = plt.subplots(figsize=self.figsize, dpi=self.dpi)
        try:
            ax.set_facecolor("lightgray")
            if np.any(np.isfinite(plotted)):
                contour = ax.contourf(a, b, np.ma.masked_invalid(plotted), levels=levels,
                                     norm=norm, cmap=settings["cmap"], extend="both", corner_mask=False)
                finite = plotted[np.isfinite(plotted)]
                if variable == "S" and finite.min() < self.contour_salinity < finite.max():
                    ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[self.contour_salinity],
                               colors="green", linewidths=1.2)
                if variable == "Ri" and finite.min() < self.ri_reference < finite.max():
                    ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[self.ri_reference],
                               colors=self.ri_contour_color, linewidths=self.ri_contour_linewidth)
            else:
                contour = plt.cm.ScalarMappable(norm=norm, cmap=settings["cmap"])
                ax.text(.5, .5, "No valid data", transform=ax.transAxes, ha="center")
            cbar = fig.colorbar(contour, ax=ax, label=settings["label"])
            if self.decade_colorbar_ticks and settings["scale"] == "log":
                low, high = settings["limits"]
                ticks = 10.0 ** np.arange(np.ceil(np.log10(low)), np.floor(np.log10(high)) + 1)
                cbar.locator = FixedLocator(ticks)
                cbar.formatter = LogFormatterMathtext(base=10)
                cbar.update_ticks()
            ax.set(title=f"{variable} | {view} | {stamp}", xlabel=xlabel, ylabel=ylabel)
            fig.tight_layout()
            if self.make_png:
                fig.savefig(result_path(folder / "png" / f"{variable}.{stamp}.png", case_number), dpi=self.dpi)
            if writer is not None:
                fig.canvas.draw()
                writer.append_data(np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy())
        finally:
            plt.close(fig)

    def writer_for(self, folder, variable, case_number):
        if not self.make_gif:
            return nullcontext(None)
        if self.fps <= 0:
            raise ValueError("FPSは正の値にしてください")
        return imageio.get_writer(str(result_path(folder / "gif" / f"{variable}.gif", case_number)), format="GIF-PIL",
                                  mode="I", duration=1. / self.fps, loop=0)

    @staticmethod
    def summary_row(i, stamp, values):
        finite = values[np.isfinite(values)]
        return {"step": i, "stamp": stamp, "valid_count": finite.size,
                "sample_mean": float(finite.mean()) if finite.size else np.nan,
                "min": float(finite.min()) if finite.size else np.nan,
                "max": float(finite.max()) if finite.size else np.nan}

    @staticmethod
    def analysis_path(case_dir, analysis_name, analysis_dir=None):
        return case_dir / "analysis_results" / analysis_name if analysis_dir is None else Path(analysis_dir)

    def process_cases(self, variable, view, case_dirs, analysis_name, analysis_dir=None):
        """Process one variable and view in the already resolved case order."""
        for case_number, case_dir in case_dirs.items():
            folder = self.analysis_path(case_dir, analysis_name, analysis_dir)
            self.process_variable(variable, (view,), case_dir, folder, case_number)

    def finish_summary(self, folder, variable, stamps, rows, case_number, *, draw_mean=True):
        # 数値の小さな集計表だけを保持。全時刻の場や画像は保持しない。
        with result_path(folder / "csv" / "summary.csv", case_number).open("w", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0]))
            writer.writeheader()
            writer.writerows(rows)
        np.save(result_path(folder / "npy" / "processed_times.npy", case_number), np.asarray(stamps))
        if draw_mean:
            self.draw_summary(folder, variable, rows, case_number)
        print(f"保存先: {folder}")

    def draw_summary(self, folder, variable, rows, case_number):
        fig, ax = plt.subplots(figsize=(9, 4))
        try:
            ax.plot([r["step"] for r in rows], [r["sample_mean"] for r in rows])
            ax.set(xlabel="Selected output step", ylabel=self.plot_settings[variable]["label"],
                   title=f"{variable}: unweighted sample mean")
            ax.grid(alpha=.3)
            fig.tight_layout()
            fig.savefig(result_path(folder / "png" / "sample_mean_timeseries.png", case_number), dpi=self.dpi)
        finally:
            plt.close(fig)

    def draw_saved_variable(self, variable, view, case_dir, analysis_dir, case_number):
        """Draw one result from the selected, saved arrays and summary CSV."""
        folder = self.output_folder(variable, view, analysis_dir)
        geo = self.geometry(case_dir)
        stamps = np.load(result_path(folder / "npy" / "processed_times.npy", case_number), allow_pickle=False)
        with self.writer_for(folder, variable, case_number) as writer:
            for stamp in stamps:
                values = np.load(result_path(folder / "npy" / f"{variable}.{stamp}.npy", case_number),
                                 allow_pickle=False)
                self.draw_frame(variable, view, values, stamp, geo, folder, writer, case_number)
        with result_path(folder / "csv" / "summary.csv", case_number).open(newline="") as stream:
            rows = [{"step": int(row["step"]), "sample_mean": float(row["sample_mean"])}
                    for row in csv.DictReader(stream)]
        self.draw_summary(folder, variable, rows, case_number)

    def process_variable(self, variable, views, case_dir, analysis_dir, case_number):
        files = self.list_files(variable, case_dir)
        stamps = self.selected_stamps(files)
        geo = self.geometry(case_dir)
        for view in views:
            folder = self.prepare_output(variable, view, geo, case_dir, analysis_dir, case_number)
            rows = []
            with self.writer_for(folder, variable, case_number) as writer:
                for i, stamp in enumerate(stamps):
                    values = self.mask_values(self.read_view(files[stamp], variable, view), view, geo)
                    if self.save_arrays:
                        np.save(result_path(folder / "npy" / f"{variable}.{stamp}.npy", case_number), values)
                    rows.append(self.summary_row(i, stamp, values))
                    self.draw_frame(variable, view, values, stamp, geo, folder, writer, case_number)
                    del values
                    if i == 0 or (i + 1) % 20 == 0 or i + 1 == len(stamps):
                        print(f"{variable}/{view}: {i + 1}/{len(stamps)}  {stamp}")
            self.finish_summary(folder, variable, stamps, rows, case_number)`
};
