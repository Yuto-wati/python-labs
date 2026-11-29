// Pinned source excerpts. Imports between research modules are supplied by the lesson.
const frBudgetPython = {
  imports: String.raw`from collections import deque
from dataclasses import dataclass, field
from enum import IntEnum
from pathlib import Path
from numbers import Integral
from numpy.typing import NDArray
import csv
import re
import json
import numpy as np`,

  config: String.raw`def _clock_seconds(stamp: str) -> int:
    """Read the Fr relative day/time syntax, without calendar-year semantics."""
    match = re.fullmatch(r"0000([0-9]{3})(?:_([0-9]{2})([0-9]{2})([0-9]{2}))?", stamp)
    if match is None:
        raise ValueError(f"Unsupported Fr timestamp {stamp!r}; expected 0000ddd[_HHMMSS]")
    day, hour, minute, second = (int(part or 0) for part in match.groups())
    if hour > 23 or minute > 59 or second > 59:
        raise ValueError(f"Invalid hour, minute, or second in Fr timestamp {stamp!r}")
    return day * 86400 + hour * 3600 + minute * 60 + second

def _interval_seconds(interval: str) -> int:
    match = re.fullmatch(r"([0-9]+)([SMHD])", interval)
    if match is not None:
        number, unit = match.groups()
        return int(number) * {"S": 1, "M": 60, "H": 3600, "D": 86400}[unit]
    return _clock_seconds(interval)

def stamp_to_seconds(stamp: str, *, start_stamp: str) -> int:
    """Return elapsed seconds from the actual RUNINFO start stamp."""
    seconds = _clock_seconds(stamp) - _clock_seconds(start_stamp)
    if seconds < 0:
        raise ValueError(f"Fr output {stamp!r} precedes RUNINFO start {start_stamp!r}")
    return seconds

@dataclass(frozen=True)
class OutputTime:
    stamp: str
    seconds: int

@dataclass(frozen=True)
class RunConfig:
    """Settings read from the selected Fr case, with resolved input paths."""

    case_dir: Path
    runinfo_path: Path
    input_dir: Path
    output_dir: Path
    topomask_path: Path
    metric_z_path: Path
    shape_zyx: tuple[int, int, int]
    delta_x: float
    delta_y: float
    delta_z: float
    start_stamp: str
    end_stamp: str
    model_step_seconds: float
    output_interval_seconds: int | None
    output_variables: tuple[str, ...]
    rigid_lid: bool | None
    horizontal_diffusivity: float | None
    open_w: bool | None
    open_e: bool | None
    open_s: bool | None
    open_n: bool | None
    cycle_x: bool | None
    cycle_y: bool | None

def read_run_config(case_dir: str | Path) -> RunConfig:
    """Read a local RUNINFO rather than applying the reference case settings."""
    # Use the same Fortran namelist reader already supplied by the notebook extra.
    import f90nml

    case_dir = Path(case_dir).expanduser().resolve()
    runinfo_path = case_dir / "RUNINFO"
    namelist = f90nml.read(runinfo_path)
    try:
        run = namelist["runinfo"]
        geometry = namelist["geometry"]
        shape = tuple(geometry[f"dim{axis}"] for axis in "zyx")
        deltas = tuple(geometry[f"delta_{axis}"] for axis in "xyz")
        start = run["start_date"]
        end = run["end_date"]
        step = run["dtime"]
        input_dir = case_dir / run.get("inputdir", ".")
        output_dir = case_dir / run.get("outputdir", ".")
        topomask_path = input_dir / geometry["topomask"]
        metric_z_path = input_dir / geometry["metric_z"]
    except KeyError as error:
        raise ValueError(f"{runinfo_path}: missing required setting {error}") from error

    if any(type(size) is not int or size <= 0 for size in shape):
        raise ValueError(f"{runinfo_path}: dimx/dimy/dimz must be positive integers")
    if any(type(width) not in (int, float) or not np.isfinite(width) or width <= 0
           for width in deltas):
        raise ValueError(f"{runinfo_path}: delta_x/y/z must be positive finite scalars")
    if type(step) not in (int, float) or not np.isfinite(step) or step <= 0:
        raise ValueError(f"{runinfo_path}: dtime must be a positive finite scalar")
    if stamp_to_seconds(end, start_stamp=start) == 0:
        raise ValueError(f"{runinfo_path}: end_date must be after start_date")
    for axis in "xy":
        if geometry.get(f"metric_{axis}") or (input_dir / f"METRIC_{axis.upper()}").is_file():
            raise ValueError(f"{runinfo_path}: horizontal METRIC_{axis.upper()} is unsupported")

    groups = namelist.get("output", [])
    if not isinstance(groups, list):
        groups = [groups]
    variables = tuple(group["varname"] for group in groups if "varname" in group)
    salinity_output = next((group for group in groups if group.get("varname", "").upper() == "S"), {})
    interval = salinity_output.get("interval", namelist.get("output_default", {}).get("interval"))
    if interval is not None:
        interval = _interval_seconds(interval)
        if interval == 0:
            raise ValueError(f"{runinfo_path}: output interval must be positive")

    return RunConfig(
        case_dir=case_dir, runinfo_path=runinfo_path, input_dir=input_dir.resolve(),
        output_dir=output_dir.resolve(), topomask_path=topomask_path.resolve(),
        metric_z_path=metric_z_path.resolve(), shape_zyx=shape,
        delta_x=float(deltas[0]), delta_y=float(deltas[1]), delta_z=float(deltas[2]),
        start_stamp=start, end_stamp=end, model_step_seconds=float(step),
        output_interval_seconds=interval, output_variables=variables,
        rigid_lid=run.get("rigid_lid"),
        horizontal_diffusivity=namelist.get("parameters", {}).get("diff_h"),
        open_w=geometry.get("open_w"),
        open_e=geometry.get("open_e"), open_s=geometry.get("open_s"),
        open_n=geometry.get("open_n"), cycle_x=geometry.get("cycle_x"),
        cycle_y=geometry.get("cycle_y"),
    )

def _region_slice(bounds: slice, size: int, axis: str) -> slice:
    if not isinstance(bounds, slice) or bounds.step not in (None, 1):
        raise ValueError(f"{axis}_slice must be a contiguous slice")
    start = 0 if bounds.start is None else bounds.start
    stop = size if bounds.stop is None else bounds.stop
    if not (isinstance(start, Integral) and isinstance(stop, Integral)
            and 0 <= start < stop <= size):
        raise ValueError(f"{axis}_slice must select a nonempty interval within [0, {size})")
    return slice(start, stop)

def _map_field(path, shape, allowed_dtypes):
    """Identify precision only after the full-grid field shape is known."""
    elements = prod(shape)
    layouts = {elements * np.dtype(dtype).itemsize: dtype for dtype in allowed_dtypes}
    size = path.stat().st_size
    if size not in layouts:
        raise ValueError(f"{path}: size mismatch; expected one of {sorted(layouts)}, found {size} bytes")
    return map_raw_array(path, shape, layouts[size])

@dataclass(frozen=True)
class FixedReferenceCase:
    """Fr data access with reference z, omitting SSH and time-varying metrics.

    The caller supplies the model version used for the run. This class records
    that provenance but cannot identify the binary's model version itself.
    """

    config: RunConfig
    model_version: str
    z_interfaces: NDArray[np.float64] = field(repr=False, compare=False)
    _topomask: np.memmap = field(repr=False, compare=False)

    @classmethod
    def open(
        cls,
        case_dir: str | Path,
        *,
        model_version: str,
        acknowledge_ssh_omission: bool,
    ) -> "FixedReferenceCase":
        if not isinstance(model_version, str) or not model_version.strip():
            raise ValueError("Record the model version used for this Fr case")
        if acknowledge_ssh_omission is not True:
            raise ValueError("Explicitly acknowledge fixed reference geometry and SSH omission")
        config = read_run_config(case_dir)
        nz, _, _ = config.shape_zyx
        metric_z = map_raw_array(config.metric_z_path, (nz,), ">f8")
        dz = config.delta_z * metric_z
        if not np.all(np.isfinite(dz) & (dz > 0)):
            raise ValueError(f"{config.metric_z_path}: layer widths must be positive and finite")
        interfaces = np.r_[0.0, np.cumsum(dz)]
        interfaces -= interfaces[-1]
        if not np.all(np.isfinite(interfaces)) or not np.all(np.diff(interfaces) > 0):
            raise ValueError(f"{config.metric_z_path}: invalid vertical reference interfaces")
        interfaces.setflags(write=False)
        # Existing Fr masks are int8. The KINACO README also describes
        # big-endian floating-point input masks with values of exactly 0/1.
        topomask = _map_field(config.topomask_path, config.shape_zyx, ("i1", ">f4", ">f8"))
        if topomask.dtype.kind == "f" and np.any((topomask != 0) & (topomask != 1)):
            raise ValueError(f"{config.topomask_path}: floating TOPOMASK must contain only 0 and 1")
        return cls(config, model_version.strip(), interfaces, topomask)

    def _selection(self, x_slice: slice, y_slice: slice) -> tuple[slice, slice, slice]:
        _, ny, nx = self.config.shape_zyx
        return slice(None), _region_slice(y_slice, ny, "y"), _region_slice(x_slice, nx, "x")

    def read_wet_mask(
        self, *, x_slice: slice = slice(None), y_slice: slice = slice(None)
    ) -> NDArray[np.bool_]:
        """Return the fixed tracer wet mask for a requested (z, y, x) rectangle."""
        return self._topomask[self._selection(x_slice, y_slice)] != 0

    def read_salinity(
        self, stamp: str, *, x_slice: slice = slice(None), y_slice: slice = slice(None)
    ) -> tuple[NDArray[np.float64], NDArray[np.bool_]]:
        """Read a full-depth rectangle for one time, with NaNs on land and missing values."""
        self._elapsed_seconds(stamp)
        selection = self._selection(x_slice, y_slice)
        path = self.field_path("S", stamp)
        raw = _map_field(path, self.config.shape_zyx, (">f4", ">f8"))
        wet = self._topomask[selection] != 0
        return mask_values(raw[selection].astype(np.float64), wet), wet

    def _elapsed_seconds(self, stamp: str) -> int:
        seconds = stamp_to_seconds(stamp, start_stamp=self.config.start_stamp)
        end = stamp_to_seconds(self.config.end_stamp, start_stamp=self.config.start_stamp)
        if seconds > end:
            raise ValueError(f"Fr output {stamp!r} follows RUNINFO end {self.config.end_stamp!r}")
        return seconds

    def field_path(self, variable, stamp, *, mean=False):
        """Locate a raw KINACO snapshot, including the end-stamped _MEAN form."""
        if re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*", variable) is None:
            raise ValueError(f"Invalid output variable name {variable!r}")
        self._elapsed_seconds(stamp)
        name = f"{variable}.{stamp}" + ("_MEAN" if mean else "")
        directory = self.config.output_dir
        path = directory / variable / name
        return path if path.is_file() else directory / name

    def read_field(self, variable, stamp, *, face_side=None):
        """Open compact U/V/W or tracer DIFFT and 2D SSH with size validation.

        An unmasked velocity is needed to diagnose the stored face direction.
        Once the direction is known, face masking honours impermeable sides.
        """
        if variable not in {"U", "V", "W", "DIFFT", "SSH"}:
            raise ValueError(f"Unsupported field {variable!r}")
        shape = self.config.shape_zyx
        raw = _map_field(self.field_path(variable, stamp), shape[1:] if variable == "SSH" else shape,
                         (">f4", ">f8"))
        if variable == "DIFFT":
            return mask_values(np.asarray(raw, dtype=float), self.read_wet_mask())
        if variable == "SSH":
            return mask_values(np.asarray(raw, dtype=float), self.read_wet_mask()[-1])
        if face_side is None:
            return raw
        cfg = self.config
        axes = {"U": (2, cfg.open_w, cfg.open_e), "V": (1, cfg.open_s, cfg.open_n),
                "W": (0, False, False)}
        axis, lower, upper = axes[variable]
        if face_side not in {"lower", "upper"}:
            raise ValueError("Choose 'lower' or 'upper' for the stored compact face")
        mask = face_mask(self.read_wet_mask(), axis, open_lower=lower, open_upper=upper)
        cut = [slice(None)] * 3
        cut[axis] = slice(None, -1) if face_side == "lower" else slice(1, None)
        return mask_values(np.asarray(raw, dtype=float), mask[tuple(cut)])

    def output_times(
        self,
        variables: tuple[str, ...] = ("S",),
        *,
        require_same: bool = True,
        mean: bool = False,
    ) -> tuple[OutputTime, ...]:
        """List existing common output times. This does not open variable data files."""
        if not variables or len(set(variables)) != len(variables):
            raise ValueError("Specify one or more distinct output variable names")
        files = {}
        for variable in variables:
            if re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*", variable) is None:
                raise ValueError(f"Invalid output variable name {variable!r}")
            directory = self.config.output_dir / variable
            prefix = variable + "."
            stamps = set()
            for path in (*directory.glob(prefix + "*"), *self.config.output_dir.glob(prefix + "*")):
                stamp = path.name[len(prefix):]
                if mean and stamp.endswith("_MEAN"):
                    stamp = stamp.removesuffix("_MEAN")
                elif mean:
                    continue
                if path.is_file() and re.fullmatch(r"[0-9][0-9_]*", stamp):
                    self._elapsed_seconds(stamp)
                    stamps.add(stamp)
            if not stamps:
                raise FileNotFoundError(f"No raw {variable} output timestamps under {directory}")
            files[variable] = stamps

        common = set.intersection(*files.values())
        if require_same and any(stamps != common for stamps in files.values()):
            details = {name: sorted(stamps - common)[:5] for name, stamps in files.items()}
            raise ValueError(f"Output timestamps differ across variables: {details}")
        if not common:
            raise ValueError("No common output timestamps")
        outputs = tuple(OutputTime(stamp, self._elapsed_seconds(stamp)) for stamp in sorted(common))
        if len({entry.seconds for entry in outputs}) != len(outputs):
            raise ValueError("Multiple KINACO output timestamps represent the same elapsed second")
        return outputs`,

  salt: String.raw`RATE_FIELDS = (
    "full_x_out", "full_y_out", "plume_x_out", "plume_y_out",
    "plume_base_advection_in", "plume_base_diffusion_in", "plume_base_volume_in",
)

EXCHANGE_FIELDS = (
    "vertical_velocity", "base_motion", "x_slope_advection", "y_slope_advection",
)

@dataclass(frozen=True)
class Region:
    """Half-open tracer bounds on the full grid, in x-start/end, y-start/end order."""

    x0: int
    x1: int
    y0: int
    y1: int

    def with_halo(self, ny, nx):
        if not (0 <= self.x0 < self.x1 <= nx and 0 <= self.y0 < self.y1 <= ny):
            raise ValueError(f"Invalid region {self} for grid (ny={ny}, nx={nx})")
        x0, y0 = max(0, self.x0 - 1), max(0, self.y0 - 1)
        x = slice(x0, min(nx, self.x1 + 1))
        y = slice(y0, min(ny, self.y1 + 1))
        core = np.s_[self.y0-y0:self.y1-y0, self.x0-x0:self.x1-x0]
        return y, x, core

def _strict_sum(values, used):
    """Sum over a prescribed footprint, propagating missing values on it."""
    selected = values[used]
    return float(selected.sum(dtype=np.float64)) if np.isfinite(selected).all() else np.nan

def _layer_thickness(z_edges, base=None):
    dz = np.diff(z_edges)
    if base is None:
        return dz[:, None, None]
    return np.clip(z_edges[1:, None, None] - base, 0.0, dz[:, None, None])

def inventory(salt, wet, z_edges, area, base=None, *, strict_columns=True):
    """Integrate cell-average tracer values, including cut-cell thickness.

    With a base, every surface-wet column in the specified region must have
    a finite base. One missing column invalidates the inventory for that time.
    """
    wet = np.asarray(wet, dtype=bool)
    salt = np.asarray(salt)
    z_edges = np.asarray(z_edges, dtype=float)
    if salt.ndim != 3 or salt.shape != wet.shape or z_edges.shape != (salt.shape[0] + 1,):
        raise ValueError("Expected matching salt/wet (z,y,x) and nz+1 z edges")
    if not np.isfinite(z_edges).all() or not (np.diff(z_edges) > 0).all() or z_edges[-1] != 0:
        raise ValueError("Expected finite, increasing z edges ending at the reference surface 0")
    if not (np.isfinite(area) and area > 0):
        raise ValueError("Cell area must be positive and finite")
    if not wet.any():
        raise ValueError("The fixed region contains no wet tracer cells")
    if strict_columns and np.any(wet[:-1] & ~wet[1:]):
        raise ValueError("Expected wet columns contiguous to the surface")
    if base is not None:
        base = np.asarray(base, dtype=float)
        if base.shape != wet.shape[1:]:
            raise ValueError("The plume base must have the tracer (y,x) shape")
        if not np.isfinite(base[wet[-1]]).all():
            return np.nan, np.nan
        bed = z_edges[np.argmax(wet, axis=0)]
        if np.any(wet[-1] & ((base < bed) | (base > z_edges[-1]))):
            raise ValueError("A plume base lies outside its wet water column")
    height = np.broadcast_to(_layer_thickness(z_edges, base), salt.shape)
    active = wet & (height > 0)
    return _strict_sum(salt * height, active) * area, _strict_sum(height, active) * area

def side_transport(flux, wet, z_edges, width, base=None):
    """Integrate signed face flux density (psu m/s) on one side (z,along_side).

    Flux is positive eastward or northward, as appropriate. For the layer
    cut by a supplied face base the flux density is held constant in the cell.
    """
    flux = np.asarray(flux)
    wet = np.asarray(wet)
    dz = np.diff(z_edges)[:, None]
    if flux.ndim != 2 or wet.shape != flux.shape or flux.shape[0] != dz.shape[0]:
        raise ValueError("Side transport needs matching flux/wet (z,along_side) arrays")
    if wet.dtype != np.bool_:
        raise ValueError("Side wet masks must contain Boolean values")
    if base is not None:
        base = np.asarray(base, dtype=float)
        face_wet = wet.any(axis=0)
        if base.shape == wet.shape:
            used = wet
        elif base.shape == face_wet.shape:
            used = face_wet
        else:
            raise ValueError("Face base must have one value per side column or face cell")
        if not np.isfinite(base[used]).all():
            return np.nan
        bed = np.asarray(z_edges)[np.argmax(wet, axis=0)]
        if np.any(used & ((base < bed) | (base > z_edges[-1]))):
            raise ValueError("A face base lies outside its wet water column")
        dz = np.clip(np.asarray(z_edges)[1:, None] - base, 0.0, dz)
    return _strict_sum(flux * dz, wet & (dz > 0)) * width

def load_transport(directory, stamp, region):
    """Read a region-specific, verified transport companion for one output."""
    path = Path(directory) / f"transport.{stamp}.npz"
    if not path.is_file():
        return None
    with np.load(path, allow_pickle=False) as source:
        if not np.array_equal(source["bounds"], (region.x0, region.x1, region.y0, region.y1)):
            raise ValueError(f"{path}: bounds do not match the selected region")
        if source["sampling"].item() != "instantaneous":
            raise ValueError(f"{path}: the budget requires instantaneous samples")
        return {key: source[key] for key in source.files if key not in ("bounds", "sampling")}

def face_layer_base(base, core, side, wet, z_edges, *, method, velocity=None):
    """Choose adjacent-column bases at each active side face."""
    y, x = core
    if min(y.start, x.start) < 1 or y.stop >= base.shape[0] or x.stop >= base.shape[1]:
        raise ValueError("Computing face bases needs one tracer halo past all four sides")
    low, high = {
        "west": (base[y, x.start-1], base[y, x.start]),
        "east": (base[y, x.stop-1], base[y, x.stop]),
        "south": (base[y.start-1, x], base[y.start, x]),
        "north": (base[y.stop-1, x], base[y.stop, x]),
    }[side]
    wet = np.asarray(wet)
    faces = wet.any(axis=0)
    bed = np.asarray(z_edges)[np.argmax(wet, axis=0)]
    if method == "centered":
        chosen = (low + high) * .5
    elif method == "upwind":
        if np.shape(velocity) != wet.shape:
            raise ValueError(f"Upwind layer base requires the signed velocity on {side}")
        chosen = np.where(velocity > 0, low, np.where(velocity < 0, high, (low+high)*.5))
        chosen = np.where(np.isfinite(velocity), chosen, np.nan)
    else:
        raise ValueError("Choose centered or upwind for the layer side base")
    # An adjacent column's base may be below the wetted part of the common face.
    return np.where(faces, np.maximum(chosen, bed), np.nan)

def _horizontal_rates(transport, z_edges, dx, dy, shape, *, use_base,
                      bases=None, core=None, face_method="centered", water=False):
    totals = []
    for side, width, count in (
        ("west", dy, shape[0]), ("east", dy, shape[0]),
        ("south", dx, shape[1]), ("north", dx, shape[1]),
    ):
        flux_key = f"salt_flux_{side}"
        if water:
            flux = transport[f"velocity_{side}"]
        elif flux_key in transport:
            flux = transport[flux_key]
        else:
            velocity = transport[f"velocity_{side}"]
            face_salt = transport[f"salinity_{side}"]
            if np.shape(velocity) != np.shape(face_salt):
                raise ValueError(f"Velocity and salt on the {side} side have different shapes")
            flux = velocity * face_salt
        if np.shape(flux) != (len(z_edges) - 1, count):
            raise ValueError(f"Wrong shape for salt_flux_{side}: {np.shape(flux)}")
        wet = transport[f"wet_{side}"]
        if not use_base:
            base = None
        elif bases is None:
            base = transport[f"base_{side}"]
        else:
            base = face_layer_base(bases, core, side, wet, z_edges, method=face_method,
                                   velocity=transport.get(f"velocity_{side}"))
        totals.append(side_transport(flux, wet, z_edges, width, base))
    west, east, south, north = totals
    return east - west, north - south

def _vertical_flux(transport, salt, wet, centers):
    if "fz" in transport:
        return transport["fz"], transport["z_flux"]
    kz = np.asarray(transport["kz"], dtype=float)
    wet_between = wet[:-1] & wet[1:]
    if kz.shape != wet_between.shape or np.any(kz[wet_between] < 0):
        raise ValueError("kz must be nonnegative at the gradient points between tracer centers")
    gradient = np.diff(salt, axis=0) / np.diff(centers)[:, None, None]
    fz = np.where(wet_between, -kz * gradient, np.nan)
    return fz, (centers[:-1] + centers[1:]) * 0.5

def budget_history(stamps, seconds, read_salinity, z_edges, dx, dy, core,
                   *, max_gap_seconds, read_transport=None, analyze_plume=False, target=32.0,
                   classify_layer=False, s_ref=35.0, mouth=None, distance_cuts=(),
                   face_base_method=None):
    """Stream one case on a fixed region. Callbacks take a model timestamp.

    read_salinity returns (salt, wet), both (z,y,x) including the one-cell halo
    where available. core is the (y,x) slice pair from Region.with_halo.
    """
    seconds = np.asarray(seconds, dtype=float)
    if (seconds.shape != (len(stamps),) or len(stamps) < 2
            or not np.isfinite(seconds).all() or not (np.diff(seconds) > 0).all()):
        raise ValueError("Budget history needs at least two increasing, finite times in seconds")
    if not all(np.isfinite(size) and size > 0 for size in (dx, dy)):
        raise ValueError("dx and dy must be positive and finite")
    if not np.isfinite(target):
        raise ValueError("The salinity threshold must be finite")
    if not np.isfinite(max_gap_seconds) or max_gap_seconds <= 0:
        raise ValueError("max_gap_seconds must be finite and positive")
    z_edges = np.asarray(z_edges, dtype=float)
    area = dx * dy
    if classify_layer and analyze_plume and not (np.isfinite(s_ref) and s_ref > 0):
        raise ValueError("s_ref must be positive and finite")
    if distance_cuts and mouth is None:
        raise ValueError("Supply the mouth coordinates for distance zones")
    if any(not np.isfinite(cut) or cut <= 0 for cut in distance_cuts) or np.any(np.diff(distance_cuts) <= 0):
        raise ValueError("Distance cuts must be positive, finite and strictly increasing")
    core_3d = (slice(None), *core)
    cache = deque()
    result = []
    for index, stamp in enumerate(stamps):
        window_size = min(3, len(stamps)) if analyze_plume else 1
        first = min(max(0, index - 1), len(stamps) - window_size) if analyze_plume else index
        last = first + window_size
        while cache and cache[0][0] < first:
            cache.popleft()
        next_index = cache[-1][0] + 1 if cache else first
        for i in range(next_index, last):
            salt, wet = read_salinity(stamps[i])
            state = None
            base = plume_base(salt, wet, z_edges, target, classify=classify_layer) if analyze_plume else None
            if classify_layer and analyze_plume:
                base, state = base
            cache.append((i, salt, wet, base, state))
        offset = index - first
        _, salt, wet, base, state = cache[offset]
        salt_core, wet_core = salt[core_3d], wet[core_3d]
        full_salt, full_volume = inventory(salt_core, wet_core, z_edges, area, strict_columns=not classify_layer)
        row = dict(stamp=stamp, seconds=seconds[index], full_salt=full_salt, full_volume=full_volume)
        row.update(dict.fromkeys(RATE_FIELDS, np.nan))
        transport = read_transport(stamp) if read_transport else None
        row["transport_available"] = transport is not None
        if transport is not None:
            row["full_x_out"], row["full_y_out"] = _horizontal_rates(
                transport, z_edges, dx, dy, wet_core.shape[1:], use_base=False,
            )
        if analyze_plume:
            base_core = base[core]
            plume_salt, plume_volume = inventory(
                salt_core, wet_core, z_edges, area, base_core, strict_columns=not classify_layer,
            )
            if state is not None and np.any(state[core] == LayerColumn.UNDEFINED):
                plume_salt = plume_volume = np.nan
            surface_wet = wet_core[-1]
            bases = base_core[surface_wet & np.isfinite(base_core)]
            largest_step = np.nan
            if index > 0 and seconds[index] - seconds[index - 1] <= max_gap_seconds:
                difference = base_core - cache[offset - 1][3][core]
                valid = surface_wet & np.isfinite(difference)
                if valid.any():
                    largest_step = np.max(np.abs(difference[valid]))
            row.update(
                plume_salt=plume_salt,
                plume_volume=plume_volume,
                plume_mean_salinity=plume_salt / plume_volume if plume_volume > 0 else np.nan,
                plume_mean_base_m=bases.mean() if bases.size else np.nan,
                plume_base_coverage=bases.size / surface_wet.sum(),
                plume_largest_step_m=largest_step,
            )
            active_interface = True
            if classify_layer:
                row.update(layer_indicators(salt_core, wet_core, z_edges, base_core,
                                            state[core], dx, dy, s_ref, mouth, distance_cuts))
                components = (*EXCHANGE_FIELDS, "exchange", "diffusive_flux")
                for component in EXCHANGE_FIELDS:
                    row[f"plume_base_{component}_m3_s"] = np.nan
                zones = layer_distance_zones(state[core].shape, dx, dy, mouth, distance_cuts)
                for iz in range(len(distance_cuts) + 1) if distance_cuts else ():
                    for component in components:
                        row[f"distance_{iz}_layer_{component}"] = (
                            0.0 if not np.any((zones == iz) & (
                                (state[core] == LayerColumn.INTERFACE) |
                                (state[core] == LayerColumn.UNDEFINED)
                            )) else np.nan
                        )
                active_interface = np.any(state[core] == LayerColumn.INTERFACE)
                if not active_interface and not np.any(state[core] == LayerColumn.UNDEFINED):
                    for term in ("volume", "advection", "diffusion"):
                        row[f"plume_base_{term}_in"] = 0.0
                    for component in EXCHANGE_FIELDS:
                        row[f"plume_base_{component}_m3_s"] = 0.0
            if transport is not None:
                row["plume_x_out"], row["plume_y_out"] = _horizontal_rates(
                    transport, z_edges, dx, dy, wet_core.shape[1:], use_base=True,
                    bases=base if face_base_method is not None else None,
                    core=core, face_method=face_base_method,
                )
                if all(f"velocity_{side}" in transport for side in ("west", "east", "south", "north")):
                    vx, vy = _horizontal_rates(
                        transport, z_edges, dx, dy, wet_core.shape[1:], use_base=True,
                        bases=base if face_base_method is not None else None, core=core,
                        face_method=face_base_method, water=True,
                    )
                    row["plume_water_out"] = vx + vy
                if not active_interface:
                    result.append(row)
                    continue
                centers = (z_edges[:-1] + z_edges[1:]) * 0.5
                fz_input, z_flux = _vertical_flux(transport, salt, wet, centers)
                exchange = interface_exchange(
                    [item[3] for item in cache], seconds[first:last], offset,
                    transport["u"], transport["v"], transport["w"], fz_input,
                    centers, z_flux, wet, dx, dy, state=state,
                )
                e = exchange["exchange"][core]
                fz = exchange["diffusive_flux"][core]
                if (np.diff(seconds[first:last]) <= max_gap_seconds).all():
                    row["plume_base_volume_in"] = _strict_sum(e, surface_wet) * area
                    if classify_layer:
                        for component in EXCHANGE_FIELDS:
                            row[f"plume_base_{component}_m3_s"] = _strict_sum(
                                exchange[component][core], surface_wet,
                            ) * area
                row["plume_base_advection_in"] = target * row["plume_base_volume_in"]
                row["plume_base_diffusion_in"] = _strict_sum(fz, surface_wet) * area
                if classify_layer and distance_cuts:
                    for iz in range(len(distance_cuts) + 1):
                        used = surface_wet & (zones == iz)
                        for component in components:
                            if component == "diffusive_flux" or (np.diff(seconds[first:last]) <= max_gap_seconds).all():
                                row[f"distance_{iz}_layer_{component}"] = (
                                    _strict_sum(exchange[component][core], used) * area
                                )
        result.append(row)
    if analyze_plume and classify_layer:

        observed = np.asarray([row["plume_mean_salinity"] for row in result])
        for index, row in enumerate(result):
            row.setdefault("plume_water_out", np.nan)
            tendency = salinity_tendencies(
                observed[index], row["plume_volume"], row["plume_water_out"],
                row["plume_x_out"] + row["plume_y_out"], row["plume_base_volume_in"],
                row["plume_base_diffusion_in"], target=target,
            )
            for key, value in tendency.items():
                row[f"plume_tendency_{key}"] = value
            first, last = max(0, index-1), min(index+1, len(result)-1)
            dt = np.diff(seconds[first:last+1])
            good = np.isfinite(observed[first:last+1]).all() and (dt <= max_gap_seconds).all()
            row["plume_tendency_observed"] = ((observed[last]-observed[first]) /
                (seconds[last]-seconds[first])) if good else np.nan
    return result

def layer_distance_zones(shape, dx, dy, mouth, cuts):
    """Integer radial zone at each cell center, with cuts in meters."""
    if not cuts:
        return None
    x = (np.arange(shape[1]) + .5)*dx - mouth[0]
    y = (np.arange(shape[0]) + .5)*dy - mouth[1]
    return np.searchsorted(cuts, np.hypot(x[None, :], y[:, None]), side="right")

def layer_indicators(salt, wet, z_edges, base, state, dx, dy, s_ref, mouth, distance_cuts):
    """Return column footprint diagnostics, counting undefined wet area separately."""
    area = dx * dy
    active = (state == LayerColumn.INTERFACE) | (state == LayerColumn.BED)
    undefined = state == LayerColumn.UNDEFINED
    height = np.broadcast_to(_layer_thickness(z_edges, base), np.shape(wet))
    volume = np.where(wet & active[None, :, :], height, 0.0) * area
    freshwater = np.where(volume > 0, (1-salt/s_ref)*volume, 0.0)
    # Reach and footprint describe the known layer. Inventories are strict.
    x = (np.arange(state.shape[1]) + .5) * dx
    y = (np.arange(state.shape[0]) + .5) * dy
    if mouth is not None:
        x -= mouth[0]
        y -= mouth[1]

    def metrics(mask):
        footprint = active & mask
        area_layer = float(np.count_nonzero(footprint)*area)
        incomplete = np.any(mask & undefined)
        vol = float(volume[:, mask].sum()) if not incomplete else np.nan
        fw = float(freshwater[:, mask].sum()) if not incomplete else np.nan
        return {
            "layer_area_m2": area_layer,
            "layer_radius_m": np.sqrt(area_layer/np.pi),
            "layer_volume_m3": vol,
            "layer_mean_thickness_m": vol/area_layer if area_layer else np.nan,
            "layer_freshwater_m3": fw,
            "layer_mean_salinity_psu": s_ref*(1-fw/vol) if vol > 0 else np.nan,
            "layer_offshore_reach_m": float(np.broadcast_to(y[:, None], state.shape)[footprint].max())
                if footprint.any() and mouth is not None else np.nan,
            "layer_alongshore_reach_m": float(np.broadcast_to(np.abs(x)[None, :], state.shape)[footprint].max())
                if footprint.any() and mouth is not None else np.nan,
            "layer_undefined_columns": int(np.count_nonzero(mask & undefined)),
            "layer_undefined_area_m2": float(np.count_nonzero(mask & undefined)*area),
        }
    row = metrics(np.ones(state.shape, dtype=bool))
    if distance_cuts:
        zones = layer_distance_zones(state.shape, dx, dy, mouth, distance_cuts)
        for i in range(len(distance_cuts) + 1):
            row.update({f"distance_{i}_{name}": value for name, value in metrics(zones == i).items()})
    return row

def time_integral(seconds, values, max_gap_seconds):
    """Signed trapezoidal integral of instantaneous rates and valid duration fraction."""
    seconds = np.asarray(seconds, dtype=float)
    values = np.asarray(values, dtype=float)
    dt = np.diff(seconds)
    if (seconds.ndim != 1 or values.shape != seconds.shape or not len(dt)
            or not np.isfinite(dt).all() or not (dt > 0).all()):
        raise ValueError("Integration requires one value at each of two or more increasing times")
    if not np.isfinite(max_gap_seconds) or max_gap_seconds <= 0:
        raise ValueError("max_gap_seconds must be finite and positive")
    valid = (dt <= max_gap_seconds) & np.isfinite(values[:-1]) & np.isfinite(values[1:])
    coverage = float(dt[valid].sum() / dt.sum())
    integral = float(np.dot(dt, (values[:-1] + values[1:]) * 0.5)) if valid.all() else np.nan
    return integral, coverage

def event_budget(history, start, end, max_gap_seconds, target=32.0):
    """Evaluate one event on exact observed endpoints, returning integrated terms."""
    if start >= end:
        raise ValueError("An event must end after it starts")
    history = [row for row in history if start <= row["seconds"] <= end]
    if not history or history[0]["seconds"] != start or history[-1]["seconds"] != end:
        raise ValueError(f"The event endpoints {start}, {end} must appear in the outputs")
    seconds = [row["seconds"] for row in history]
    result = {"start_seconds": start, "end_seconds": end, "duration_seconds": end - start}
    _, timeline_coverage = time_integral(seconds, np.zeros(len(seconds)), max_gap_seconds)
    result["timeline_coverage"] = timeline_coverage
    for name in ("full", "plume"):
        key = f"{name}_salt"
        if key in history[0]:
            result[f"{name}_storage_change"] = history[-1][key] - history[0][key]
    extra = (f"plume_base_{key}_m3_s" for key in EXCHANGE_FIELDS)
    terms = (*extra, *(key for key in history[0] if key.startswith("plume_tendency_")))
    for key in (*RATE_FIELDS, *(key for key in terms if key in history[0])):
        result[key], result[f"{key}_coverage"] = time_integral(
            seconds, [row[key] for row in history], max_gap_seconds,
        )
    result["full_residual"] = result["full_storage_change"] + result["full_x_out"] + result["full_y_out"]
    if "plume_storage_change" in result:
        result["minimum_plume_base_coverage"] = min(row["plume_base_coverage"] for row in history)
        if result["minimum_plume_base_coverage"] < 1.0:
            result["plume_storage_change"] = np.nan
        net = result["plume_storage_change"] + result["plume_x_out"] + result["plume_y_out"]
        inferred_advection = net - result["plume_base_diffusion_in"]
        result["plume_residual"] = inferred_advection - result["plume_base_advection_in"]
        if target != 0:
            result["plume_base_volume_from_residual"] = inferred_advection / target
    return result

def write_rows(path, rows):
    """Write a nonempty sequence of budget records to CSV."""
    with Path(path).open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)`,

  interface: String.raw`def _increasing_coordinates(values, name):
    coordinates = np.asarray(values, dtype=float)
    if (
        coordinates.ndim != 1
        or not coordinates.size
        or not np.isfinite(coordinates).all()
        or np.any(np.diff(coordinates) <= 0)
    ):
        raise ValueError(f"{name} must be a finite, strictly increasing vector")
    return coordinates

class LayerColumn(IntEnum):
    LAND = 0
    INTERFACE = 1
    EMPTY = 2
    BED = 3
    UNDEFINED = 4

def plume_base(salinity, wet, z_edges, target=32.0, *, classify=False):
    """Return the depth of the surface-connected low-salinity base as (y, x).

    The top cell must be wet with finite S < target. Follow adjoining cells
    downward until the first wet, finite cell with S >= target and linearly
    interpolate between those adjacent centers. Equality fixes the base at
    the center of that cell. A disconnected branch, a missing or dry cell
    before the crossing, or a low-salinity column without a crossing yields
    NaN in the legacy result. With classify=True, also return LayerColumn codes.
    Saline surface columns without a disconnected fresh body have thickness zero.
    Fresh water to a contiguous wet bed has its base at that bed. Missing,
    disconnected or geometrically invalid columns stay NaN. Coordinates are
    upward positive, with the fixed sea surface at zero.
    """
    salinity, wet = np.asarray(salinity, dtype=float), np.asarray(wet)
    if salinity.ndim != 3 or wet.shape != salinity.shape or wet.dtype != np.bool_:
        raise ValueError("salinity and the Boolean wet mask must have shape (z, y, x)")
    edges = _increasing_coordinates(z_edges, "z_edges")
    if edges.size != salinity.shape[0] + 1 or edges[-1] != 0.0:
        raise ValueError("z_edges must have one more element than z and end at the surface (0 m)")
    if np.ndim(target) != 0 or not np.isfinite(target):
        raise ValueError("target must be a finite scalar")

    centers = (edges[:-1] + edges[1:]) / 2.0
    valid = wet & np.isfinite(salinity)
    fresh = valid & (salinity < target)
    connected = np.logical_and.accumulate(fresh[::-1], axis=0)[::-1]
    lower, row, column = np.nonzero(
        connected[1:] & valid[:-1] & (salinity[:-1] >= target)
    )
    upper = lower + 1
    below = salinity[lower, row, column]
    above = salinity[upper, row, column]
    fraction = (below - target) / (below - above)

    base = np.full(salinity.shape[1:], np.nan)
    base[row, column] = centers[lower] + fraction * (centers[upper] - centers[lower])
    if not classify:
        return base

    state = np.full(base.shape, LayerColumn.UNDEFINED, dtype=np.uint8)
    state[~wet.any(axis=0)] = LayerColumn.LAND
    contiguous = ~np.any(wet[:-1] & ~wet[1:], axis=0)
    known = wet[-1] & contiguous & np.all(~wet | valid, axis=0)
    known &= ~np.any(fresh & ~connected, axis=0)
    state[known & np.isfinite(base)] = LayerColumn.INTERFACE
    empty = known & (salinity[-1] >= target)
    state[empty] = LayerColumn.EMPTY
    base[empty] = 0.0
    bed = known & ~empty & np.all(~wet | fresh, axis=0)
    state[bed] = LayerColumn.BED
    base[bed] = edges[np.argmax(wet, axis=0)[bed]]
    base[state == LayerColumn.UNDEFINED] = np.nan
    return base, state

def _horizontal_centers(widths, count, name):
    widths = np.asarray(widths, dtype=float)
    if widths.ndim == 0:
        widths = np.full(count, widths.item())
    if widths.shape != (count,) or not np.all(np.isfinite(widths) & (widths > 0)):
        raise ValueError(f"{name} must be a positive finite scalar or a vector of {count} widths")
    return np.cumsum(widths) - widths / 2.0

def _sample_at_base(values, coordinates, base, tracer_z, dry_count):
    """Interpolate across adjacent samples only, requiring continuous wet support."""
    row, column = np.nonzero((base >= coordinates[0]) & (base <= coordinates[-1]))
    locations = base[row, column]
    upper = np.searchsorted(coordinates, locations, side="left")
    exact = locations == coordinates[upper]
    lower = upper - (~exact)

    # For each interpolating span, include the tracer centers that enclose
    # it. A supplied boundary flux outside the extreme tracer centers uses
    # the neighboring end cell as wet support.
    first = np.clip(
        np.searchsorted(tracer_z, coordinates[lower], side="right") - 1,
        0, len(tracer_z) - 1,
    )
    last = np.clip(
        np.searchsorted(tracer_z, coordinates[upper], side="left"),
        0, len(tracer_z) - 1,
    )
    wet_span = dry_count[first, row, column] == dry_count[last + 1, row, column]
    below = values[lower, row, column].astype(float)
    above = values[upper, row, column].astype(float)
    finite = wet_span & np.isfinite(below) & np.isfinite(above)

    result = np.full(base.shape, np.nan)
    at_sample = finite & exact
    result[row[at_sample], column[at_sample]] = below[at_sample]
    between = finite & ~exact
    z0 = coordinates[lower[between]]
    z1 = coordinates[upper[between]]
    fraction = (locations[between] - z0) / (z1 - z0)
    result[row[between], column[between]] = (
        (1.0 - fraction) * below[between] + fraction * above[between]
    )
    return result

def interface_exchange(
    b_neighbors, seconds, index, u, v, w, fz, z_centers, z_flux, wet, dx, dy, *, state=None,
):
    """Evaluate exchange relative to the base at one of two or three times.

    b_neighbors is (time, y, x) in strictly increasing seconds. index
    selects the snapshot. Supply u/v/w in m/s on verified tracer positions
    (z, y, x), a tracer Boolean wet mask at that time, and F_z on its own
    increasing z_flux with upward-positive sign and units psu m/s. The
    horizontal grid widths dx/dy include one neighboring cell on every side.
    All outputs are NaN on the horizontal outer ring.

    Return signed components w_b, -b_t, -u_b b_x, -v_b b_y, their sum
    exchange (m/s, positive into the upper layer), and diffusive_flux
    at b. Three-time derivatives use quadratic differences on possibly
    unequal intervals, using one-sided stencils at the ends. Two times use
    a secant. The derivative requires a finite base at every stencil point.
    Data at b are interpolated without extrapolation or skipping gaps.
    """
    series = np.asarray(b_neighbors, dtype=float)
    times = _increasing_coordinates(seconds, "seconds")
    if series.ndim != 3 or times.size not in (2, 3) or series.shape[0] != times.size:
        raise ValueError("supply two or three base snapshots (time, y, x) at matching seconds")
    if not isinstance(index, (int, np.integer)) or not 0 <= index < times.size:
        raise ValueError("index must select one of the base snapshots")
    centers = _increasing_coordinates(z_centers, "z_centers")
    flux_z = _increasing_coordinates(z_flux, "z_flux")
    ny, nx = series.shape[1:]
    shape = (centers.size, ny, nx)
    u, v, w, fz, wet = map(np.asarray, (u, v, w, fz, wet))
    if any(component.shape != shape for component in (u, v, w)):
        raise ValueError("u, v and w must match the current tracer grid (z, y, x)")
    if wet.shape != shape or wet.dtype != np.bool_:
        raise ValueError("wet must be a Boolean mask on the current tracer grid")
    if fz.shape != (flux_z.size, ny, nx):
        raise ValueError("fz must use z_flux and the same horizontal grid")
    x = _horizontal_centers(dx, nx, "dx")
    y = _horizontal_centers(dy, ny, "dy")

    if state is None:
        series = np.where((series >= centers[0]) & (series <= centers[-1]), series, np.nan)
    elif np.shape(state) != (ny, nx):
        raise ValueError("Layer column classification must match the horizontal grid")
    current = series[index]
    inner = np.zeros(current.shape, dtype=bool)
    inner[1:-1, 1:-1] = True
    active = inner if state is None else inner & (state == LayerColumn.INTERFACE)
    base = np.where(active, current, np.nan)

    bt = np.gradient(series - current, times, axis=0, edge_order=times.size - 1)[index]
    base_motion = np.where(inner & np.isfinite(series).all(axis=0), -bt, np.nan)
    bx = np.full(current.shape, np.nan)
    by = np.full(current.shape, np.nan)
    if min(current.shape) >= 3:
        bx[1:-1, 1:-1] = np.gradient(current, x, axis=1)[1:-1, 1:-1]
        by[1:-1, 1:-1] = np.gradient(current, y, axis=0)[1:-1, 1:-1]

    # Count dry cells in a vertical prefix to check an entire interpolation span.
    dry_count = np.zeros((centers.size + 1, ny, nx), dtype=np.int32)
    np.cumsum(~wet, axis=0, dtype=np.int32, out=dry_count[1:])
    u_b = _sample_at_base(u, centers, base, centers, dry_count)
    v_b = _sample_at_base(v, centers, base, centers, dry_count)
    w_b = _sample_at_base(w, centers, base, centers, dry_count)
    fz_b = _sample_at_base(fz, flux_z, base, centers, dry_count)
    x_slope_advection = -u_b * bx
    y_slope_advection = -v_b * by
    result = {
        "exchange": w_b + base_motion + x_slope_advection + y_slope_advection,
        "diffusive_flux": fz_b,
        "vertical_velocity": w_b,
        "base_motion": base_motion,
        "x_slope_advection": x_slope_advection,
        "y_slope_advection": y_slope_advection,
    }
    if state is not None:
        inactive = (state == LayerColumn.EMPTY) | (state == LayerColumn.BED)
        for values in result.values():
            values[inactive] = 0.0
            values[state == LayerColumn.UNDEFINED] = np.nan
    return result`,

  column: String.raw`@dataclass(frozen=True)
class Mouth:
    y: int
    x: slice
    wet_zx: np.ndarray

def detect_mouth(wet, south_salinity, *, mouth_y=20, river_salinity=20.0, atol=1e-5):
    """Match the contiguous channel at the cut against the southern tracer input."""
    wet = np.asarray(wet, dtype=bool)
    south_salinity = np.asarray(south_salinity)
    if wet.ndim != 3 or south_salinity.shape != wet[:, 0, :].shape:
        raise ValueError("Expected TOPOMASK (nz,ny,nx) and S_SOUTH (nz,nx)")
    if not isinstance(mouth_y, (int, np.integer)) or not 0 < mouth_y < wet.shape[1]:
        raise ValueError("mouth_y must select an interior y face")
    channel = wet[:, mouth_y - 1, :]
    columns = np.flatnonzero(channel[-1])
    if not columns.size or not np.array_equal(columns, np.arange(columns[0], columns[-1] + 1)):
        raise ValueError("Expected one contiguous surface channel immediately upstream of the mouth")
    if not np.isfinite(south_salinity).all():
        raise ValueError("S_SOUTH contains missing values")
    river = np.isclose(south_salinity, river_salinity, atol=atol, rtol=0)
    if not np.array_equal(channel, river) or np.any(channel & ~wet[:, mouth_y, :]):
        raise ValueError("S_SOUTH and TOPOMASK disagree on the wet river opening")
    return Mouth(mouth_y, slice(int(columns[0]), int(columns[-1]) + 1), channel)

def face_mask(wet, axis, *, open_lower=False, open_upper=False):
    """Wet flow connections, including configured open exterior faces."""
    a = np.moveaxis(np.asarray(wet, dtype=bool), axis, -1)
    faces = np.zeros((*a.shape[:-1], a.shape[-1] + 1), dtype=bool)
    faces[..., 1:-1] = a[..., :-1] & a[..., 1:]
    faces[..., 0] = a[..., 0] if open_lower else False
    faces[..., -1] = a[..., -1] if open_upper else False
    return np.moveaxis(faces, -1, axis)

def expand_compact(values, axis, side, *, omitted=None):
    """Insert the missing exterior face from a verified array, or mark it missing."""
    a = np.moveaxis(np.asarray(values, dtype=float), axis, -1)
    face = np.full((*a.shape[:-1], a.shape[-1] + 1), np.nan)
    if omitted is not None and np.shape(omitted) != a.shape[:-1]:
        raise ValueError("Omitted face must match the exterior section shape")
    if side == "lower":
        face[..., :-1] = a
        if omitted is not None:
            face[..., -1] = omitted
    elif side == "upper":
        face[..., 1:] = a
        if omitted is not None:
            face[..., 0] = omitted
    else:
        raise ValueError("Choose 'lower' or 'upper' for the stored compact face")
    return np.moveaxis(face, -1, axis)

def diagnose_compact_side(values, wet, axis, *, open_lower=False, open_upper=False, atol=1e-8):
    """Count finite nonzero velocities on prescribed impermeable faces."""
    faces = np.moveaxis(face_mask(wet, axis, open_lower=open_lower, open_upper=open_upper), axis, -1)
    values = np.moveaxis(np.asarray(values), axis, -1)
    result = {}
    for side, candidate in (("lower", faces[..., :-1]), ("upper", faces[..., 1:])):
        valid = ~candidate & np.isfinite(values)
        result[side] = {
            "finite_closed_faces": int(valid.sum()),
            "nonzero_closed_faces": int(np.count_nonzero(valid & (np.abs(values) > atol))),
        }
    return result

def face_transport(salt, wet, velocity, area, axis, side, *,
                   method="centered", boundaries=(False, False), outside=(None, None),
                   omitted=None, model_salt=None):
    """Return positive-axis water [m³/s] and salt [psu m³/s] on all faces."""
    if method not in {"centered", "upwind"}:
        raise ValueError("method must be 'centered' or 'upwind'")
    valid = face_mask(wet, axis, open_lower=boundaries[0], open_upper=boundaries[1])
    speed = expand_compact(velocity, axis, side, omitted=omitted)
    if speed.shape != valid.shape or np.shape(salt) != np.shape(wet):
        raise ValueError("Velocity, salinity and TOPOMASK must describe the same compact grid")
    water = np.where(valid, speed * area, 0.0)
    if model_salt is not None:
        model_salt = np.asarray(model_salt, dtype=float)
        if model_salt.shape != valid.shape:
            raise ValueError("Model transport must have verified complete face shape")
        return water, np.where(valid, model_salt, 0.0)

    s = np.moveaxis(np.asarray(salt, dtype=float), axis, -1)
    lower = s[..., :1] if outside[0] is None else np.broadcast_to(outside[0], s.shape[:-1])[..., None]
    upper = s[..., -1:] if outside[1] is None else np.broadcast_to(outside[1], s.shape[:-1])[..., None]
    left = np.concatenate((lower, s), axis=-1)
    right = np.concatenate((s, upper), axis=-1)
    if method == "centered":
        donor = (left + right) * .5
    else:
        donor = np.where(np.moveaxis(water, axis, -1) >= 0, left, right)
    return water, np.where(water == 0, 0.0, water * np.moveaxis(donor, -1, axis))

def column_snapshot(salt, wet, ssh, z_edges, dx, dy, region: Region, mouth: Mouth,
                    water_x, water_y, salt_x, salt_y, *, s_ref=35.0):
    """Integrate tracer inventories and each outward face on the same domain."""
    _, ny, nx = wet.shape
    region.with_halo(ny, nx)  # validate bounds
    if region.y0 != mouth.y or not region.x0 <= mouth.x.start < mouth.x.stop <= region.x1:
        raise ValueError("Control volume must contain the mouth along its southern face")
    if not np.isfinite(s_ref) or s_ref <= 0:
        raise ValueError("s_ref must be positive and finite")
    x = slice(region.x0, region.x1)
    y = slice(region.y0, region.y1)
    core = np.s_[:, y, x]
    volume = np.diff(z_edges)[:, None, None] * dx * dy
    fixed_volume = np.sum(np.where(wet[core], volume, 0.0))
    inventory = np.sum(np.where(wet[core], salt[core] * volume, 0.0))
    sea = np.asarray(ssh)
    if sea.shape != (ny, nx):
        raise ValueError("SSH must have shape (ny,nx)")
    surface_volume = np.sum(np.where(wet[-1, y, x], sea[y, x] * dx * dy, 0.0))
    row = dict(reference_volume=float(fixed_volume), water_volume=float(fixed_volume + surface_volume),
               salt_inventory=float(inventory), freshwater_inventory=float(fixed_volume - inventory/s_ref))
    for name, fx, fy in (("water", water_x, water_y), ("salt", salt_x, salt_y)):
        south = -fy[:, region.y0, x]
        river = fy[:, region.y0, :]
        # Sum the complement directly so a bad river point does not contaminate
        # the separate south-outside-mouth flux.
        complement = south[~mouth.wet_zx[:, x]]
        for key, value in {
            "west_out": -fx[:, y, region.x0],
            "east_out": fx[:, y, region.x1],
            "south_out": complement,
            "north_out": fy[:, region.y1, x],
            "river_in": river[mouth.wet_zx],
        }.items():
            row[f"{name}_{key}"] = float(np.sum(value, dtype=np.float64))
    for key in SIDE_TERMS:
        row[f"freshwater_{key}"] = row[f"water_{key}"] - row[f"salt_{key}"]/s_ref
    return row

SIDE_TERMS = ("west_out", "east_out", "south_out", "north_out", "river_in")

def column_event(rows, start, end, max_gap_seconds, *, s_ref=35.0, mean_salt=False):
    """Mean salt rates are end-stamped interval means; water is instantaneous."""
    selected = [row for row in rows if start <= row["seconds"] <= end]
    if len(selected) < 2 or selected[0]["seconds"] != start or selected[-1]["seconds"] != end:
        raise ValueError("The event needs exact endpoints and at least two times")
    seconds = np.asarray([row["seconds"] for row in selected])
    dt = np.diff(seconds)
    if np.any(dt <= 0):
        raise ValueError("Times must increase strictly")
    result = {}
    for name, key in (("water", "water_volume"), ("salt", "salt_inventory"),
                      ("freshwater", "freshwater_inventory")):
        result[f"{name}_storage_change"] = selected[-1][key] - selected[0][key]
    result["ssh_storage_change_m3"] = (
        result["water_storage_change"] -
        (selected[-1]["reference_volume"] - selected[0]["reference_volume"])
    )
    for key in SIDE_TERMS:
        for tracer in ("water", "salt"):
            field = f"{tracer}_{key}"
            rates = [row[field] for row in selected]
            if tracer == "salt" and mean_salt:
                complete = np.array_equal(dt, [row["mean_interval_seconds"] for row in selected[1:]])
                ok = complete and np.all(dt <= max_gap_seconds) and np.isfinite(rates[1:]).all()
                value = float(np.dot(dt, rates[1:])) if ok else np.nan
            else:
                value, _ = time_integral(seconds, rates, max_gap_seconds)
            result[field] = value
        result[f"freshwater_{key}"] = result[f"water_{key}"] - result[f"salt_{key}"]/s_ref
    for tracer in ("water", "salt", "freshwater"):
        residual = (result[f"{tracer}_storage_change"]
                    + sum(result[f"{tracer}_{side}"] for side in SIDE_TERMS[:-1])
                    - result[f"{tracer}_river_in"])
        result[f"{tracer}_residual"] = residual
        river_rates = [abs(row[f"{tracer}_river_in"]) for row in selected]
        if mean_salt and tracer in {"salt", "freshwater"}:
            if tracer == "freshwater":
                river_rates = [
                    abs((a["water_river_in"] + b["water_river_in"])*.5 - b["salt_river_in"]/s_ref)
                    for a, b in zip(selected, selected[1:])
                ]
            else:
                river_rates = river_rates[1:]
            denom = float(np.dot(dt, river_rates)) if complete and np.all(dt <= max_gap_seconds) else np.nan
            if tracer == "freshwater" and not np.isfinite(result["water_river_in"]):
                denom = np.nan
        else:
            denom, _ = time_integral(seconds, river_rates, max_gap_seconds)
        result[f"{tracer}_absolute_river_integral"] = denom
        result[f"{tracer}_relative_residual"] = abs(residual)/denom if denom > 0 else np.nan
    # Only the independent water budget includes SSH, so remove it before
    # applying the freshwater identity to the fixed-grid tracer budgets.
    result["identity_error_m3"] = (
        result["freshwater_residual"] - result["water_residual"]
        + result["ssh_storage_change_m3"] + result["salt_residual"]/s_ref
    )
    return result

def configured_boundary_salinity(config, namelist, side, shape):
    """Read a configured constant exterior salinity, or None for zero-gradient."""

    variable = f"S_{side}"
    groups = namelist.get("input", [])
    for group in groups if isinstance(groups, list) else [groups]:
        if group.get("varname", "").upper() != variable:
            continue
        filename = group.get("filename")
        if group.get("mode", "CONSTANT").upper() != "CONSTANT" or not isinstance(filename, str):
            raise ValueError(f"{variable}: verify a time-dependent or indexed boundary input before use")
        if filename.startswith("$"):
            return np.full(shape, float(filename[1:]))
        return _map_field(config.input_dir / filename, shape, (">f4", ">f8"))
    return None

class ColumnRun:
    """Read one Fr snapshot at a time and reuse the same control-volume geometry."""

    def __init__(self, dataset, face_sides, *, mouth_y=20, river_salinity=20.0,
                 s_ref=35.0, region=None, boundary_velocity_dir=None, mean_sides=None):
        import f90nml

        self.dataset = dataset
        self.config = cfg = dataset.config
        self.wet = dataset.read_wet_mask()
        _, ny, nx = cfg.shape_zyx
        self.face_sides = dict(face_sides)
        if not {"U", "V"} <= self.face_sides.keys() or any(
            side not in {"lower", "upper"} for side in self.face_sides.values()
        ):
            raise ValueError("Set 'lower' or 'upper' for U and V after diagnosing the face orientation")
        self.namelist = f90nml.read(cfg.runinfo_path)
        if cfg.cycle_x or cfg.cycle_y or cfg.horizontal_diffusivity != 0:
            raise ValueError("This diagnostic requires a nonperiodic case and DIFF_H=0")
        if self.namelist.get("parameters", {}).get("radi_tracers") is not False:
            raise ValueError("This boundary reconstruction requires explicit RADI_TRACERS=F")
        self.boundary_velocity_dir = boundary_velocity_dir
        self.mean_sides = dict(mean_sides or {})
        self.boundaries = ((bool(cfg.open_w), bool(cfg.open_e)), (bool(cfg.open_s), bool(cfg.open_n)))
        self.outside = (
            (configured_boundary_salinity(cfg, self.namelist, "WEST", (cfg.shape_zyx[0], ny)),
             configured_boundary_salinity(cfg, self.namelist, "EAST", (cfg.shape_zyx[0], ny))),
            (configured_boundary_salinity(cfg, self.namelist, "SOUTH", (cfg.shape_zyx[0], nx)),
             configured_boundary_salinity(cfg, self.namelist, "NORTH", (cfg.shape_zyx[0], nx))),
        )
        if self.outside[1][0] is None:
            raise ValueError("S_SOUTH is required to check the mouth")
        self.mouth = detect_mouth(self.wet, self.outside[1][0], mouth_y=mouth_y,
                                  river_salinity=river_salinity)
        self.region = Region(0, nx, mouth_y, ny) if region is None else region
        self.s_ref = s_ref

    def _omitted_velocity(self, variable, stamp):
        from pathlib import Path

        if self.boundary_velocity_dir is None:
            return None
        path = Path(self.boundary_velocity_dir) / f"velocity.{stamp}.npz"
        if not path.is_file():
            return None
        with np.load(path, allow_pickle=False) as data:
            return data[variable] if variable in data else None

    def _mean_flux(self, variable, stamp, axis):

        nz, ny, nx = self.config.shape_zyx
        compact = (nz, ny, nx)
        complete = list(compact)
        complete[axis] += 1
        path = self.dataset.field_path(variable, stamp, mean=True)
        # Layout is declared, not inferred from file size (f4/f8 byte counts
        # can collide on small synthetic grids).
        shape = complete if self.mean_sides[variable] == "complete" else compact
        values = _map_field(path, tuple(shape), (">f4", ">f8"))
        if self.mean_sides[variable] == "complete":
            return values
        return expand_compact(values, axis, self.mean_sides[variable])

    def layer_transport(self, stamp, region, *, method="centered"):
        """Build instantaneous layer inputs on an interior region plus one-cell halo.

        DIFFT is interpreted on tracer centers here only when enabled in the
        notebook after the model's DIFFT output placement has been confirmed.
        """
        if "W" not in self.face_sides:
            raise ValueError("Set FACE_SIDES['W'] after diagnosing the compact W output")
        cfg = self.config
        y, x, _ = region.with_halo(*cfg.shape_zyx[1:])
        if region.x0 == 0 or region.y0 == 0 or region.x1 == cfg.shape_zyx[2] or region.y1 == cfg.shape_zyx[1]:
            raise ValueError("Layer reconstruction requires a halo past each region boundary")
        local = np.s_[:, y, x]
        salt, _ = self.dataset.read_salinity(stamp)
        thickness = np.diff(self.dataset.z_interfaces)[:, None, None]
        result = {}
        for var, axis, area, boundaries, outside, sides in (
            ("U", 2, thickness*cfg.delta_y, self.boundaries[0], self.outside[0],
             {"west": np.s_[:, region.y0:region.y1, region.x0],
              "east": np.s_[:, region.y0:region.y1, region.x1]}),
            ("V", 1, thickness*cfg.delta_x, self.boundaries[1], self.outside[1],
             {"south": np.s_[:, region.y0, region.x0:region.x1],
              "north": np.s_[:, region.y1, region.x0:region.x1]}),
            ("W", 0, 1.0, (False, not cfg.rigid_lid), (None, None), {}),
        ):
            velocity = self.dataset.read_field(var, stamp)
            face_wet = face_mask(self.wet, axis, open_lower=boundaries[0], open_upper=boundaries[1])
            velocity_faces = np.where(face_wet, expand_compact(
                velocity, axis, self.face_sides[var], omitted=self._omitted_velocity(var, stamp),
            ), 0.0)
            along_axis = np.moveaxis(velocity_faces, axis, -1)
            centered = np.moveaxis(.5*(along_axis[..., :-1] + along_axis[..., 1:]), -1, axis)
            result[var.lower()] = np.where(self.wet[local], centered[local], np.nan)
            if sides:
                _, flux = face_transport(salt, self.wet, velocity, area, axis, self.face_sides[var],
                                         method=method, boundaries=boundaries, outside=outside)
                density = flux / area
                for key, position in sides.items():
                    result[f"salt_flux_{key}"] = density[position]
                    result[f"wet_{key}"] = face_wet[position]
                    result[f"velocity_{key}"] = velocity_faces[position]
        diffusivity = self.dataset.read_field("DIFFT", stamp)[local]
        result["kz"] = 0.5*(diffusivity[:-1] + diffusivity[1:])
        return result

    def history(self, stamps):
        """Return centered/upwind histories and the selected transport provenance."""

        if not stamps:
            raise ValueError("Select at least one output time")
        averaged = ("TX_S", "TY_S")
        available = [
            (var, stamp) for var in averaged for stamp in stamps[1:]
            if self.dataset.field_path(var, stamp, mean=True).is_file()
        ]
        use_mean = bool(available)
        intervals = set()
        if use_mean:
            if len(available) != len(averaged) * (len(stamps) - 1):
                raise ValueError("TX_S and TY_S means must cover every selected interval endpoint")
            if any(self.mean_sides.get(var) not in {"lower", "upper", "complete"} for var in averaged):
                raise ValueError("Verify the face layout of TX_S and TY_S, then set MEAN_FACE_SIDES")
            defaults = self.namelist.get("output_default", {})
            groups = self.namelist.get("output", [])
            for group in groups if isinstance(groups, list) else [groups]:
                if group.get("varname", "").upper() in averaged:
                    interval = group.get("interval", defaults.get("interval"))
                    if group.get("mean", defaults.get("mean")) and interval:
                        intervals.add(_interval_seconds(interval))
            if len(intervals) != 1:
                raise ValueError("Confirm identical MEAN=T output intervals for TX_S and TY_S in RUNINFO")

        results = {"model_mean": []} if use_mean else {"centered": [], "upwind": []}
        cfg = self.config
        dz = np.diff(self.dataset.z_interfaces)[:, None, None]
        for i, stamp in enumerate(stamps):
            salt, _ = self.dataset.read_salinity(stamp)
            velocities = [self.dataset.read_field(var, stamp) for var in ("U", "V")]
            ssh = self.dataset.read_field("SSH", stamp)
            for method, rows in results.items():
                fluxes = []
                for var, mean_var, velocity, axis, area, boundaries, outside in zip(
                    ("U", "V"), averaged, velocities, (2, 1), (dz*cfg.delta_y, dz*cfg.delta_x),
                    self.boundaries, self.outside,
                ):
                    mean = None
                    if use_mean:
                        if i:
                            mean = self._mean_flux(mean_var, stamp, axis)
                        else:
                            shape = list(self.wet.shape)
                            shape[axis] += 1
                            mean = np.full(shape, np.nan)
                    fluxes.append(face_transport(
                        salt, self.wet, velocity, area, axis, self.face_sides[var],
                        method="centered" if use_mean else method, boundaries=boundaries,
                        outside=outside, omitted=self._omitted_velocity(var, stamp), model_salt=mean,
                    ))
                (wx, sx), (wy, sy) = fluxes
                row = column_snapshot(salt, self.wet, ssh, self.dataset.z_interfaces,
                                      cfg.delta_x, cfg.delta_y, self.region, self.mouth,
                                      wx, wy, sx, sy, s_ref=self.s_ref)
                row.update(stamp=stamp, seconds=self.dataset._elapsed_seconds(stamp), source=method)
                if use_mean:
                    row["mean_interval_seconds"] = next(iter(intervals))
                rows.append(row)
        return results

def diagnose_case_faces(dataset, stamps, *, atol=1e-8):
    """Aggregate closed-face violations for U, V and W over selected snapshots."""
    cfg = dataset.config
    wet = dataset.read_wet_mask()
    results = []
    for variable, axis, boundaries in (
        ("U", 2, (cfg.open_w, cfg.open_e)), ("V", 1, (cfg.open_s, cfg.open_n)),
        ("W", 0, (False, False)),
    ):
        by_side = {"lower": [0, 0], "upper": [0, 0]}
        for stamp in stamps:
            field = dataset.read_field(variable, stamp)
            for side, counts in diagnose_compact_side(
                field, wet, axis, open_lower=boundaries[0], open_upper=boundaries[1], atol=atol
            ).items():
                by_side[side][0] += counts["finite_closed_faces"]
                by_side[side][1] += counts["nonzero_closed_faces"]
        for side, (total, nonzero) in by_side.items():
            results.append(dict(variable=variable, stored_side=side,
                                finite_closed_faces=total, nonzero_closed_faces=nonzero))
    return results

def column_events(histories, events, max_gap_seconds, s_ref):
    """Evaluate all transport methods with one event definition."""
    records = []
    for method, rows in histories.items():
        for label, (start, end) in events.items():
            record = column_event(rows, start, end, max_gap_seconds, s_ref=s_ref,
                                  mean_salt=method == "model_mean")
            records.append(dict(event=label, source=method, **record))
    return records

def display_column_events(records, threshold):
    """Show one compact row per quantity, method and event."""
    import warnings


    header = "| Event / method | Quantity | Δ inventory | W out | E out | S out | N out | River in | Residual | Relative | Identity [m³] |"
    separator = "|---|---|" + "---:|" * 9
    lines = [header, separator]
    for record in records:
        for name in ("water", "salt", "freshwater"):
            fields = [record[f"{name}_{term}"] for term in ("storage_change", *SIDE_TERMS,
                                                           "residual", "relative_residual")]
            cells = [f"{val:.5g}" for val in (*fields, record["identity_error_m3"])]
            lines.append(f"| {record['event']} / {record['source']} | {name} | " + " | ".join(cells) + " |")
            relative = fields[-1]
            if not np.isfinite(fields[-2]):
                warnings.warn(f"{record['event']} {record['source']} {name}: incomplete storage or "
                              "face coverage; check the selected open boundaries and output intervals",
                              stacklevel=2)
            elif np.isfinite(relative) and relative > threshold:
                warnings.warn(f"{record['event']} {record['source']} {name}: relative residual "
                              f"{relative:.3g} exceeds {threshold:g}", stacklevel=2)
    if records:
        display(Markdown("\n".join(lines)))

def save_column_diagnostics(output, case_number, histories, records, metadata):
    """Write case-numbered diagnostics alongside the calling notebook's outputs."""
    import json


    for source, rows in histories.items():
        write_rows(analysis_result_path(output, f"column_{source}_history.csv", case_number), rows)
    write_rows(analysis_result_path(output, "column_events.csv", case_number), records)
    analysis_result_path(output, "column_settings.json", case_number).write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False), encoding="utf-8"
    )`,

  demoCase: String.raw`STAMPS = ("0000000_000000", "0000000_000100", "0000000_000200")

def column_case(tmp_path):
    case = tmp_path / "Fr_1" / "1"
    case.mkdir(parents=True, exist_ok=True)
    (case / "RUNINFO").write_text("""
&RUNINFO
 start_date='0000000_000000', end_date='0000000_000200', dtime=1
/
&GEOMETRY
 dimx=5, dimy=4, dimz=1, delta_x=1, delta_y=1, delta_z=1
 topomask='TOPOMASK', metric_z='METRIC_Z', open_s=.true., open_e=.true., open_n=.true.
/
&PARAMETERS
 diff_h=0, radi_tracers=.false.
/
&INPUT
 varname='S_SOUTH', filename='S_SOUTH', mode='CONSTANT'
/
&OUTPUT_DEFAULT
 interval='1M'
/
&OUTPUT
 varname='S'
/
&OUTPUT
 varname='TX_S', mean=.true.
/
&OUTPUT
 varname='TY_S', mean=.true.
/
""")
    wet = np.ones((1, 4, 5), dtype=np.int8)
    wet[0, 0] = [0, 1, 0, 0, 0]
    wet.tofile(case / "TOPOMASK")
    np.ones(1, dtype=">f8").tofile(case / "METRIC_Z")
    np.array([35, 20, 35, 35, 35], dtype=">f4").tofile(case / "S_SOUTH")
    salt = np.full(wet.shape, 20.)
    u = np.zeros(wet.shape)
    v = np.zeros(wet.shape)
    u[0, 1, 2] = 1.0  # upper face at x=3
    v[0, :2, 1] = 1.0  # lower faces at y=0 and y=1
    ssh = np.zeros(wet.shape[1:])
    for stamp in STAMPS:
        for name, values in (("S", salt), ("SSH", ssh), ("U", u), ("V", v),
                             ("W", np.zeros(wet.shape)), ("DIFFT", np.ones(wet.shape))):
            (case / name).mkdir(exist_ok=True)
            values.astype(">f4").tofile(case / name / f"{name}.{stamp}")
    return case`
};
