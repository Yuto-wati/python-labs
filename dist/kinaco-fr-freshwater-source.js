// Research source at frResearchRevision with adjacent modules provided by the lesson fixture.
const frFreshwaterPython = {
  layout: String.raw`"""Assemble freshwater storage and transport diagnostics for a fixed Fr region."""

from dataclasses import dataclass

import numpy as np



@dataclass(frozen=True)
class Layout:
    """Absolute tracer bounds and local face indices for the analysis."""

    bounds: tuple
    x_edges_m: np.ndarray
    y_edges_m: np.ndarray
    x_cuts: tuple
    y_cuts: tuple
    river: slice | None


def physical_layout(shape_yx, dx, dy, *, origin_m=(0., 0.), bounds_m=None,
                    x_cuts_m=(), y_cuts_m=(), river_x_m=None):
    """Require all requested boundaries to coincide with native horizontal faces."""
    ny, nx = shape_yx
    ox, oy = origin_m
    spacing = np.array([dx, dy], dtype=float)
    if not np.all(np.isfinite(spacing) & (spacing > 0)) or not np.isfinite([ox, oy]).all():
        raise ValueError("The origin and positive grid spacings must be finite")

    def index(value, origin, width, size):
        position = (float(value) - origin) / width
        if not np.isfinite(position):
            raise ValueError(f"Face coordinate {value} m is not finite")
        nearest = round(position)
        if not np.isclose(position, nearest, rtol=0, atol=1e-8) or not 0 <= nearest <= size:
            raise ValueError(f"Face coordinate {value} m must align with the native grid")
        return nearest

    x0, x1, y0, y1 = 0, nx, 0, ny
    if bounds_m is not None:
        x_lower, x_upper, y_lower, y_upper = bounds_m
        x0, x1 = (index(v, ox, dx, nx) for v in (x_lower, x_upper))
        y0, y1 = (index(v, oy, dy, ny) for v in (y_lower, y_upper))
    if x0 >= x1 or y0 >= y1:
        raise ValueError("Requested physical region is empty or reversed")

    def cuts(values, origin, width, size, first, last):
        faces = [index(v, origin, width, size) for v in values]
        if faces != sorted(set(faces)) or any(not first < v < last for v in faces):
            raise ValueError("Internal cut faces must be distinct, increasing, and inside the region")
        return tuple(v - first for v in (first, *faces, last))

    x_cuts = cuts(x_cuts_m, ox, dx, nx, x0, x1)
    y_cuts = cuts(y_cuts_m, oy, dy, ny, y0, y1)
    river = None
    if river_x_m is not None:
        left, right = (index(v, ox, dx, nx) for v in river_x_m)
        if not x0 <= left < right <= x1:
            raise ValueError("The river mouth must be a nonempty interval on the southern side")
        river = slice(left - x0, right - x0)
    return Layout(
        (x0, x1, y0, y1), ox + np.arange(x0, x1 + 1) * dx, oy + np.arange(y0, y1 + 1) * dy,
        x_cuts, y_cuts, river,
    )


def _sum(values):
    return float(np.sum(values, dtype=np.float64)) if np.isfinite(values).all() else np.nan


def _transport_sum(values, area, wet):
    wet_area = area[wet]
    total = float(np.sum(wet_area, dtype=np.float64))
    valid = float(np.sum(wet_area[np.isfinite(values[wet])], dtype=np.float64))
    return _sum(values[wet]), total, valid / total if total > 0 else 1.0


def _outer_faces(fx, fy):
    return -fx[:, :, 0], fx[:, :, -1], -fy[:, 0, :], fy[:, -1, :]


def _outflow(fx, fy):
    return sum(_sum(side) for side in _outer_faces(fx, fy))


def _zone_rates(row, x_flux, y_flux, layout):
    for axis, cuts in (("x", layout.x_cuts), ("y", layout.y_cuts)):
        net = []
        for i, (start, stop) in enumerate(zip(cuts[:-1], cuts[1:]), start=1):
            if axis == "x":
                fx, fy = x_flux[:, :, start:stop+1], y_flux[:, :, start:stop]
            else:
                fx, fy = x_flux[:, start:stop, :], y_flux[:, start:stop+1, :]
            value = _outflow(fx, fy)
            row[f"{axis}_zone_{i}_out"] = value
            net.append(value)
        row[f"{axis}_zone_out_check_m3_s"] = sum(net) - _outflow(x_flux, y_flux)
        for i, face in enumerate(cuts[1:-1], start=1):
            values = x_flux[:, :, face] if axis == "x" else y_flux[:, face, :]
            row[f"cross_{axis}_{i}"] = _sum(values)


def _upper_flux(total, fraction, wet):
    fraction = np.asarray(fraction)
    if (fraction.shape != total.shape or not np.isfinite(fraction[wet]).all()
            or np.any((fraction[wet] < 0) | (fraction[wet] > 1))):
        raise ValueError("Upper face fractions must match the wet faces and lie in [0, 1]")
    fraction = np.where(wet, fraction, 0.)
    upper = np.where(fraction > 0, total * fraction, 0.)
    lower = np.where(fraction < 1, total * (1 - fraction), 0.)
    return upper, lower


def _record_transport(row, faces, layout, auxiliary, depth_m):
    fx, fy = faces.flux_x, faces.flux_y
    values = _outer_faces(fx, fy)
    # Area and masks have the face shapes, with no direction attached.
    areas = tuple(abs(a) for a in _outer_faces(faces.area_x, faces.area_y))
    masks = (faces.wet_x[:, :, 0], faces.wet_x[:, :, -1],
             faces.wet_y[:, 0, :], faces.wet_y[:, -1, :])
    for name, amount, area, wet in zip(("west", "east", "south", "north"), values, areas, masks):
        row[f"{name}_out"], row[f"{name}_wet_area_m2"], row[f"{name}_valid_area_fraction"] = (
            _transport_sum(amount, area, wet)
        )

    south = values[2]
    river_mask = np.zeros(south.shape[-1], dtype=bool)
    if layout.river is not None:
        river_mask[layout.river] = True
    for key, selection, direction in (("river_in", river_mask, -1),
                                      ("south_rest_out", ~river_mask, 1)):
        amount, area, coverage = _transport_sum(
            south[:, selection], areas[2][:, selection], masks[2][:, selection],
        )
        row[key] = direction * amount
        row[f"{key}_wet_area_m2"] = area
        row[f"{key}_valid_area_fraction"] = coverage
    _zone_rates(row, fx, fy, layout)

    if depth_m is None:
        return
    if faces.vertical_adv is not None:
        for key, values in (("vertical_adv_up", faces.vertical_adv),
                            ("vertical_diff_up", faces.vertical_diff)):
            amount, area, coverage = _transport_sum(values, faces.area_z, faces.wet_z)
            row[key] = amount
            row[f"{key}_wet_area_m2"] = area
            row[f"{key}_valid_area_fraction"] = coverage
    upper_fraction_keys = ("upper_fraction_x", "upper_fraction_y")
    if any(key in auxiliary for key in upper_fraction_keys):
        bounds = [auxiliary[key] for key in upper_fraction_keys]
        if not np.isclose(float(auxiliary["depth_m"]), depth_m, rtol=0, atol=1e-8):
            raise ValueError("Upper face fractions must use the selected fixed depth")
        upper_x, lower_x = _upper_flux(fx, bounds[0], faces.wet_x)
        upper_y, lower_y = _upper_flux(fy, bounds[1], faces.wet_y)
        row["upper_lateral_out"] = _outflow(upper_x, upper_y)
        row["lower_lateral_out"] = _outflow(lower_x, lower_y)


def diagnose_snapshot(salt, wet, reference_z_edges, column_area, layout, s_ref, *,
                      geometry_basis="reference", surface_mode="unknown", auxiliary=None,
                      depth_m=None, salinity_edges=(32.,)):
    """Return a scalar record and H_fw (y,x) for one snapshot and region.

    Auxiliary arrays have physical units and verified placement. A missing
    auxiliary frame on the reference grid leaves the rates unavailable.
    """
    if geometry_basis not in ("reference", "verified"):
        raise ValueError("geometry_basis must be reference or verified")
    if surface_mode not in ("zero", "unknown", "provided"):
        raise ValueError("surface_mode must be zero, unknown or provided")

    auxiliary = {} if auxiliary is None else auxiliary
    if len(auxiliary):
        if not np.array_equal(auxiliary["bounds"], layout.bounds):
            raise ValueError("The auxiliary shape bounds differ from the selected physical region")
        if auxiliary["sampling"].item() != "instantaneous":
            raise ValueError("Auxiliary data must be instantaneous")
        if auxiliary["geometry_basis"].item() != geometry_basis:
            raise ValueError("Auxiliary and analysis geometry_basis differ")

    if geometry_basis == "verified":
        if not len(auxiliary):
            raise ValueError("Verified geometry requires a geometry file for every salinity timestamp")
        z_edges = auxiliary["z_edges"]
        cell_volume = auxiliary["cell_volume"]
        column_area = auxiliary["column_area"]
    else:
        z_edges = np.asarray(reference_z_edges)
        cell_volume = np.diff(z_edges)[:, None, None] * column_area

    storage = freshwater_storage(
        salt, wet, cell_volume, s_ref, z_edges=z_edges, depth_m=depth_m,
        salinity_edges=salinity_edges, column_area=column_area,
    )
    total = storage.total
    thickness = storage.freshwater_thickness_m
    row = {
        "fw_m3": total.freshwater_m3, "water_m3": total.water_volume_m3,
        "salt_psu_m3": total.salt_content_psu_m3,
        "negative_fw_m3": total.negative_freshwater_m3,
        "valid_volume_m3": total.valid_volume_m3,
        "valid_volume_fraction": total.valid_volume_fraction,
        "identity_error_m3": total.freshwater_m3 - (
            total.water_volume_m3 - total.salt_content_psu_m3 / s_ref
        ),
    }
    for index, band in enumerate(storage.salinity_bands, start=1):
        row[f"band_{index}_fw_m3"] = band.freshwater_m3
        row[f"band_{index}_water_m3"] = band.water_volume_m3
    row["band_sum_error_m3"] = sum(band.freshwater_m3 for band in storage.salinity_bands) - row["fw_m3"]

    column_wet = wet.any(axis=0)
    column_volume = np.where(column_wet, thickness * column_area, 0.)
    for axis, cuts in (("x", layout.x_cuts), ("y", layout.y_cuts)):
        amounts = []
        for index, (start, stop) in enumerate(zip(cuts[:-1], cuts[1:]), start=1):
            zone = column_volume[:, start:stop] if axis == "x" else column_volume[start:stop, :]
            amounts.append(_sum(zone))
            row[f"{axis}_zone_{index}_fw_m3"] = amounts[-1]
        row[f"{axis}_zone_sum_error_m3"] = sum(amounts) - row["fw_m3"]

    surface = np.full(column_wet.shape, 0. if surface_mode == "zero" else np.nan)
    if surface_mode == "provided" and "surface_source" in auxiliary:
        surface = auxiliary["surface_source"]
        if surface.shape != column_wet.shape:
            raise ValueError("surface_source must have shape (ny,nx) and units m³/s per cell")
    row["surface_in"] = _sum(surface[column_wet])
    if depth_m is not None:
        row["upper_fw_m3"] = storage.upper.freshwater_m3
        row["lower_fw_m3"] = storage.lower.freshwater_m3
        row["upper_valid_volume_fraction"] = storage.upper.valid_volume_fraction
        row["lower_valid_volume_fraction"] = storage.lower.valid_volume_fraction
        row["depth_sum_error_m3"] = row["upper_fw_m3"] + row["lower_fw_m3"] - row["fw_m3"]
        surface_z = z_edges[-1]
        row["upper_surface_in"] = _sum(surface[column_wet & (surface_z > -depth_m)])
        row["lower_surface_in"] = _sum(surface[column_wet & (surface_z <= -depth_m)])

    if any(key.endswith(("_x", "_y", "_z")) and key.startswith(("wet_", "velocity_", "salt_transport_"))
           for key in auxiliary):
        faces = verified_face_fluxes(auxiliary, bounds=layout.bounds, nz=salt.shape[0],
                                     s_ref=s_ref, depth_m=depth_m)
        row["flux_mode"] = faces.mode
        row["horizontal_diffusion_included"] = faces.diffusion_included
        _record_transport(row, faces, layout, auxiliary, depth_m)
    else:
        row["flux_mode"] = "unavailable"
    return row, thickness`,

  faces: String.raw`"""Signed freshwater-equivalent transport on verified logical faces.

The input producer must establish native indexing, wet faces, positive face
directions, and areas. This module does not read or remap raw KINACO velocity
or salt fields.
"""

from collections.abc import Mapping
from dataclasses import dataclass
from numbers import Integral
from pathlib import Path

import numpy as np
from numpy.typing import NDArray


def _real_array(value, name, shape):
    array = np.asarray(value)
    if array.shape != shape or array.dtype.kind not in "fiu":
        raise ValueError(f"{name} must be a real array with shape {shape}")
    return array.astype(np.float64, copy=False)


def _face_geometry(wet, area, shape):
    wet = np.asarray(wet)
    if wet.dtype != np.bool_ or wet.shape != shape:
        raise ValueError(f"wet must be a Boolean array with shape {shape}")
    area = _real_array(area, "area", shape)
    wet_area = area[wet]
    if not np.all(np.isfinite(wet_area) & (wet_area > 0)):
        raise ValueError("Wet face areas must be positive and finite")
    return wet, area


def _positive_reference(s_ref):
    value = _real_array(s_ref, "s_ref", ()).item()
    if not np.isfinite(value) or value <= 0:
        raise ValueError("s_ref must be a positive finite reference salinity")
    return value


def _finish_flux(wet, wet_flux):
    result = np.zeros(wet.shape, dtype=np.float64)
    result[wet] = np.where(np.isfinite(wet_flux), wet_flux, np.nan)
    return result


def freshwater_face_flux(
    *,
    s_ref: float,
    wet: NDArray[np.bool_],
    area: NDArray,
    velocity: NDArray | None = None,
    salinity: NDArray | None = None,
    salt_diffusion: NDArray | None = None,
    water_transport: NDArray | None = None,
    salt_transport: NDArray | None = None,
) -> NDArray[np.float64]:
    """Return signed freshwater-equivalent transport in m³/s per face.

    For face velocity [m/s] and face salinity [psu], the result is
    area * (velocity * (1 - salinity / s_ref) - salt_diffusion / s_ref),
    with optional signed salt_diffusion [psu m/s]. Without the diffusion
    field this is the advective term alone. Integrated native inputs use
    water_transport [m³/s] - salt_transport [psu m³/s] / s_ref. The
    integrated salt transport already represents the salt term to be used.
    Dry faces are zero and missing wet samples remain NaN. Wet areas must
    be supplied even with native transport to permit coverage diagnostics.
    """
    reference = _positive_reference(s_ref)
    shape = np.shape(wet)
    wet, area = _face_geometry(wet, area, shape)
    if water_transport is not None or salt_transport is not None:
        if water_transport is None or salt_transport is None:
            raise ValueError("Supply both native water_transport and salt_transport")
        if velocity is not None or salinity is not None or salt_diffusion is not None:
            raise ValueError("Native transport and reconstructed terms cannot be combined")
        water = _real_array(water_transport, "water_transport", shape)[wet]
        salt = _real_array(salt_transport, "salt_transport", shape)[wet]
        with np.errstate(over="ignore", invalid="ignore"):
            flux = water - salt / reference
        return _finish_flux(wet, flux)

    if velocity is None or salinity is None:
        raise ValueError("Supply both velocity and face salinity")
    speed = _real_array(velocity, "velocity", shape)[wet]
    salt = _real_array(salinity, "salinity", shape)[wet]
    with np.errstate(over="ignore", invalid="ignore"):
        flux = speed * (1 - salt / reference)
        if salt_diffusion is not None:
            diffusion = _real_array(salt_diffusion, "salt_diffusion", shape)[wet]
            flux -= diffusion / reference
        flux *= area[wet]
    return _finish_flux(wet, flux)


@dataclass(frozen=True)
class HorizontalFaceFluxes:
    """Verified per-face transports in m³/s, positive east, north, and upward."""

    flux_x: NDArray[np.float64]
    flux_y: NDArray[np.float64]
    wet_x: NDArray[np.bool_]
    wet_y: NDArray[np.bool_]
    area_x: NDArray[np.float64]
    area_y: NDArray[np.float64]
    mode: str
    diffusion_included: bool | None
    vertical_adv: NDArray[np.float64] | None = None
    vertical_diff: NDArray[np.float64] | None = None
    wet_z: NDArray[np.bool_] | None = None
    area_z: NDArray[np.float64] | None = None
    depth_m: float | None = None
    path: Path | None = None


def _required(data, key):
    if key not in data:
        raise ValueError(f"Missing verified face field {key!r}")
    return data[key]


def _bounds_array(value, name):
    array = np.asarray(value)
    if array.shape != (4,) or array.dtype.kind not in "iu":
        raise ValueError(f"{name} must contain integer [x0, x1, y0, y1] bounds")
    x0, x1, y0, y1 = map(int, array)
    if not (0 <= x0 < x1 and 0 <= y0 < y1):
        raise ValueError(f"{name} must specify nonempty intervals with nonnegative starts")
    return x0, x1, y0, y1


def _vertical_components(data, shape, s_ref, depth_m):
    keys = {"wet_z", "area_z", "velocity_z", "salinity_z", "salt_diffusion_z"}
    if depth_m is None or not any(key in data for key in keys):
        return {}
    requested = _real_array(depth_m, "requested depth_m", ()).item()
    recorded = _real_array(_required(data, "depth_m"), "depth_m", ()).item()
    if not np.isfinite(requested) or recorded != requested:
        raise ValueError(f"Verified depth_m {recorded!r} does not match {requested!r}")

    wet, area = _face_geometry(_required(data, "wet_z"), _required(data, "area_z"), shape)
    if "velocity_z" in data or "salinity_z" in data:
        adv = freshwater_face_flux(
            s_ref=s_ref, wet=wet, area=area,
            velocity=_required(data, "velocity_z"), salinity=_required(data, "salinity_z"),
        )
    else:
        adv = _finish_flux(wet, np.nan)
    if "salt_diffusion_z" in data:
        salt_flux = _real_array(data["salt_diffusion_z"], "salt_diffusion_z", shape)[wet]
        with np.errstate(over="ignore", invalid="ignore"):
            diff = _finish_flux(wet, -salt_flux / s_ref * area[wet])
    else:
        diff = _finish_flux(wet, np.nan)

    return dict(vertical_adv=adv, vertical_diff=diff, wet_z=wet, area_z=area, depth_m=recorded)


def verified_face_fluxes(
    data: Mapping[str, NDArray],
    *,
    bounds: tuple[int, int, int, int],
    nz: int,
    s_ref: float,
    depth_m: float | None = None,
) -> HorizontalFaceFluxes:
    """Convert a verified instantaneous ROI face mapping into transports.

    Bounds are half-open [x0, x1, y0, y1]. X-face fields have shape
    (nz, ny, nx+1), and Y-face fields have shape (nz, ny+1, nx). Logical
    indices increase east and north, respectively. For a requested exact
    fixed depth, optional Z-plane fields are (ny, nx) and positive upward.
    """
    expected_bounds = _bounds_array(bounds, "requested bounds")
    if _bounds_array(_required(data, "bounds"), "bounds") != expected_bounds:
        raise ValueError(f"Verified bounds do not match requested bounds {expected_bounds}")
    sampling = np.asarray(_required(data, "sampling"))
    if sampling.shape != () or sampling.item() != "instantaneous":
        raise ValueError('Verified transport sampling must be "instantaneous"')
    if not isinstance(nz, Integral) or isinstance(nz, bool) or nz <= 0:
        raise ValueError("nz must be a positive integer")
    reference = _positive_reference(s_ref)
    x0, x1, y0, y1 = expected_bounds
    nx, ny = x1 - x0, y1 - y0
    native_fields = ("water_transport", "salt_transport")
    reconstructed_fields = ("velocity", "salinity", "salt_diffusion")
    native = any(f"{key}_{axis}" in data for key in native_fields for axis in "xy")
    reconstructed = any(f"{key}_{axis}" in data for key in reconstructed_fields for axis in "xy")
    if native == reconstructed:
        raise ValueError("Use exactly one format for both face axes: native or reconstructed transport")

    has_diffusion = tuple(f"salt_diffusion_{axis}" in data for axis in "xy")
    if has_diffusion[0] != has_diffusion[1]:
        raise ValueError("Supply horizontal salt diffusion for both axes or omit both")
    fields = native_fields if native else reconstructed_fields[: 2 + has_diffusion[0]]
    results = {}
    for axis, shape in (("x", (nz, ny, nx + 1)), ("y", (nz, ny + 1, nx))):
        wet, area = _face_geometry(_required(data, f"wet_{axis}"), _required(data, f"area_{axis}"), shape)
        components = {key: _required(data, f"{key}_{axis}") for key in fields}
        results[f"flux_{axis}"] = freshwater_face_flux(
            s_ref=reference, wet=wet, area=area, **components,
        )
        results[f"wet_{axis}"] = wet
        results[f"area_{axis}"] = area

    return HorizontalFaceFluxes(
        **results,
        mode="native_transport" if native else "velocity_salinity",
        diffusion_included=None if native else all(has_diffusion),
        **_vertical_components(data, (ny, nx), reference, depth_m),
    )


def load_verified_face_fluxes(
    path: str | Path,
    *,
    bounds: tuple[int, int, int, int],
    nz: int,
    s_ref: float,
    depth_m: float | None = None,
) -> HorizontalFaceFluxes:
    """Open a verified NPZ without pickle and read logical face transports."""
    from dataclasses import replace

    path = Path(path)
    with np.load(path, allow_pickle=False) as data:
        fluxes = verified_face_fluxes(data, bounds=bounds, nz=nz, s_ref=s_ref, depth_m=depth_m)
    return replace(fluxes, path=path)`,

  storage: String.raw`"""Freshwater-equivalent storage on caller-supplied tracer cell geometry."""

from dataclasses import dataclass, field

import numpy as np
from numpy.typing import NDArray


@dataclass(frozen=True)
class Storage:
    """Integrated storage and known-salinity coverage for a fixed volume."""

    water_volume_m3: float
    salt_content_psu_m3: float
    freshwater_m3: float
    negative_freshwater_m3: float
    valid_volume_m3: float
    valid_volume_fraction: float


@dataclass(frozen=True)
class SalinityBand:
    """Storage from cells in one half-open interval of tracer salinity."""

    lower_psu: float
    upper_psu: float
    label: str
    water_volume_m3: float
    freshwater_m3: float


@dataclass(frozen=True)
class FreshwaterStorage:
    """Full-column totals, optional fixed-depth partition and salinity bands."""

    total: Storage
    upper: Storage | None
    lower: Storage | None
    salinity_bands: tuple[SalinityBand, ...]
    depth_m: float | None
    freshwater_thickness_m: NDArray[np.float64] | None = field(repr=False, compare=False)


def _broadcast(values, shape, name):
    try:
        return np.broadcast_to(np.asarray(values, dtype=float), shape)
    except ValueError as error:
        raise ValueError(f"{name} must broadcast to {shape}") from error


def _summarize(salt, fraction, volume, valid):
    water = float(np.sum(volume))
    known_water = float(np.sum(volume, where=valid))
    coverage = known_water / water if water > 0 else np.nan
    active = volume > 0
    if np.any(active & ~valid):
        return Storage(water, np.nan, np.nan, np.nan, known_water, coverage)

    volumes = volume[active]
    freshwater = fraction[active] * volumes
    return Storage(
        water, float(np.sum(salt[active] * volumes)), float(np.sum(freshwater)),
        float(np.sum(freshwater, where=freshwater < 0)), known_water, coverage,
    )


def _vertical_edges(z_edges, wet):
    edges = np.asarray(z_edges, dtype=float)
    nz, ny, nx = wet.shape
    if edges.shape == (nz + 1,):
        if not np.isfinite(edges).all() or np.any(edges[1:] <= edges[:-1]):
            raise ValueError("The shared z_edges vector must be finite and strictly increasing")
        edges = edges[:, None, None]
    elif edges.shape != (nz + 1, ny, nx):
        raise ValueError("z_edges must have shape (nz+1,) or (nz+1, y, x)")
    bottom, top = edges[:-1], edges[1:]
    if np.any(wet & (~np.isfinite(bottom) | ~np.isfinite(top) | (top <= bottom))):
        raise ValueError("Wet cells require finite z edges with positive thickness")
    return bottom, top


def _depth_volumes(volume, wet, bottom, top, depth_m):
    # z increases upward, and the split is fixed relative to the vertical
    # datum even when the provided interfaces vary in space or time.
    thickness = np.subtract(top, bottom, out=np.ones_like(volume), where=wet)
    above = np.subtract(top, -depth_m, out=np.zeros_like(volume), where=wet)
    np.clip(above, 0, thickness, out=above)
    above /= thickness
    upper = volume * above
    return upper, volume - upper


def _band_label(low, high):
    if np.isneginf(low) and np.isposinf(high):
        return "All finite S"
    if np.isneginf(low):
        return f"S < {high:g} psu"
    if np.isposinf(high):
        return f"S ≥ {low:g} psu"
    return f"{low:g} ≤ S < {high:g} psu"


def _salinity_bands(cuts, salt, fraction, volume, wet, valid):
    limits = np.r_[-np.inf, cuts, np.inf]
    count = cuts.size + 1
    if np.any(wet & ~valid):
        # Unknown wet salinity may belong to any bin. Class totals cannot be
        # assigned without it, even if no known cell occupies a given bin.
        water = freshwater = np.full(count, np.nan)
    else:
        band_index = np.searchsorted(cuts, salt[wet], side="right")
        volumes = volume[wet]
        water = np.bincount(band_index, weights=volumes, minlength=count)
        freshwater = np.bincount(
            band_index, weights=volumes * fraction[wet], minlength=count,
        )
    return tuple(
        SalinityBand(float(low), float(high), _band_label(low, high),
                     float(water[index]), float(freshwater[index]))
        for index, (low, high) in enumerate(zip(limits[:-1], limits[1:]))
    )


def _thickness_map(fraction, volume, wet, valid, column_area):
    area = _broadcast(column_area, wet.shape[1:], "column_area")
    wet_column = wet.any(axis=0)
    if np.any(wet_column & (~np.isfinite(area) | (area <= 0))):
        raise ValueError("Wet columns require positive finite horizontal area")
    complete = wet_column & ~np.any(wet & ~valid, axis=0)
    water_equivalent = np.multiply(fraction, volume, out=np.zeros_like(volume), where=wet & valid)
    return np.divide(
        water_equivalent.sum(axis=0), area, out=np.full(area.shape, np.nan), where=complete,
    )


def freshwater_storage(
    salt, wet, cell_volume, s_ref, *, z_edges, depth_m=None,
    salinity_edges=(32.0,), column_area=None,
):
    """Summarize one time of salt, water and freshwater-equivalent volume.

    salt and Boolean wet are (z, y, x) tracer cells from bottom to top.
    Supply actual cell volumes [m³], broadcastable to that shape, a positive
    reference salinity, and verified physical interfaces z_edges [m].
    Interfaces may be a shared 1D vector or one vector per water column.
    Dry-cell geometry and salinity are ignored. This routine does not infer
    a free-surface correction or a cell volume from nominal thickness.

    The signed freshwater volume is sum((1 - salt / s_ref) * volume).
    negative_freshwater_m3 is its signed contribution from salt > s_ref.
    Unknown wet salt invalidates the relevant salt and freshwater totals
    and all salinity bands. Known geometric water volume and valid-salinity
    coverage remain available. Empty layers have zero volume and salt/fresh
    water with undefined coverage; a dry column in the map is NaN.

    depth_m specifies a nonnegative depth below the fixed z=0 datum.
    Cells cut by z=-depth_m contribute using their fractional thickness,
    holding salinity and horizontal section area constant within each cell.
    salinity_edges contains increasing finite inner cut points. The outer
    bands extend to infinity and equality belongs to the higher band.
    Optionally supply column_area [m²] to obtain freshwater thickness
    (y, x) as column freshwater volume divided by horizontal area.
    """
    salt = np.asarray(salt, dtype=float)
    wet = np.asarray(wet)
    if salt.ndim != 3 or 0 in salt.shape or wet.shape != salt.shape or wet.dtype != np.bool_:
        raise ValueError("salt and the Boolean wet mask must share a nonempty (z, y, x) shape")
    if np.ndim(s_ref) != 0 or not np.isfinite(s_ref) or s_ref <= 0:
        raise ValueError("s_ref must be a positive finite scalar")
    cuts = np.asarray(salinity_edges, dtype=float)
    if cuts.ndim != 1 or not np.isfinite(cuts).all() or np.any(np.diff(cuts) <= 0):
        raise ValueError("salinity_edges must be a strictly increasing vector of finite cut points")
    if depth_m is not None and (np.ndim(depth_m) != 0 or not np.isfinite(depth_m) or depth_m < 0):
        raise ValueError("depth_m must be a nonnegative finite scalar")

    supplied = _broadcast(cell_volume, salt.shape, "cell_volume")
    if np.any(wet & (~np.isfinite(supplied) | (supplied <= 0))):
        raise ValueError("Wet cells require positive finite volumes")
    volume = np.where(wet, supplied, 0.0)
    bottom, top = _vertical_edges(z_edges, wet)

    valid = np.isfinite(salt)
    fraction = np.subtract(s_ref, salt, out=np.zeros_like(salt), where=wet & valid)
    fraction /= s_ref
    total = _summarize(salt, fraction, volume, valid)
    upper = lower = None
    if depth_m is not None:
        depth_m = float(depth_m)
        upper_volume, lower_volume = _depth_volumes(volume, wet, bottom, top, depth_m)
        upper = _summarize(salt, fraction, upper_volume, valid)
        lower = _summarize(salt, fraction, lower_volume, valid)
    bands = _salinity_bands(cuts, salt, fraction, volume, wet, valid)
    thickness = None if column_area is None else _thickness_map(
        fraction, volume, wet, valid, column_area,
    )
    return FreshwaterStorage(total, upper, lower, bands, depth_m, thickness)`,

  events: String.raw`"""Integrate fixed-region freshwater budgets at their observed output times."""

import numpy as np


OUTFLOW_RATES = ("south_rest_out", "west_out", "east_out", "north_out")
BUDGET_RATES = ("river_in", *OUTFLOW_RATES, "surface_in")


def _history(rows):
    rows = list(rows)
    if not rows:
        raise ValueError("Freshwater history requires at least one snapshot")
    seconds = np.asarray([row["seconds"] for row in rows], dtype=float)
    if not np.isfinite(seconds).all() or not (np.diff(seconds) > 0).all():
        raise ValueError("Snapshot seconds must be finite and strictly increasing")
    return rows, seconds


def _cumulative_budgets(rows, seconds, max_gap_seconds, extra_rates):
    if not np.isfinite(max_gap_seconds) or max_gap_seconds <= 0:
        raise ValueError("max_gap_seconds must be positive and finite")
    rate_keys = (*BUDGET_RATES, *extra_rates, "abs_river_in")
    if len(rate_keys) != len(set(rate_keys)):
        raise ValueError("Extra rate keys must be distinct from budget rates")
    rates = np.asarray([
        [row.get(key, np.nan) for key in rate_keys[:-1]] for row in rows
    ], dtype=float)
    rates = np.column_stack((rates, np.abs(rates[:, 0])))

    dt = np.diff(seconds)
    timeline_valid = dt <= max_gap_seconds
    finite_rates = np.isfinite(rates)
    valid_intervals = timeline_valid[:, None] & finite_rates[:-1] & finite_rates[1:]
    half_rates = np.where(finite_rates, rates * 0.5, 0.0)
    sample_means = half_rates[:-1] + half_rates[1:]
    amounts = np.vstack((
        np.zeros(len(rate_keys)),
        np.cumsum(np.where(valid_intervals, sample_means, 0.0) * dt[:, None], axis=0),
    ))
    amounts[1:] = np.where(np.logical_and.accumulate(valid_intervals, axis=0), amounts[1:], np.nan)

    coverage = np.vstack((
        np.ones(len(rate_keys)),
        np.cumsum(valid_intervals * dt[:, None], axis=0) / (seconds[1:] - seconds[0])[:, None],
    ))
    timeline_coverage = np.r_[
        1.0, np.cumsum(timeline_valid * dt) / (seconds[1:] - seconds[0]),
    ]

    storage = np.asarray([row["fw_m3"] for row in rows], dtype=float)
    storage = np.where(np.isfinite(storage), storage, np.nan)
    change = storage - storage[0]
    river, *others, surface = amounts[:, :len(BUDGET_RATES)].T
    abs_river = amounts[:, -1]
    residual = change + np.sum(others, axis=0) - river - surface
    max_abs_residual = np.maximum.accumulate(np.abs(residual))
    relative = np.full(len(rows), np.nan)
    np.divide(max_abs_residual, abs_river, out=relative, where=abs_river > 0)

    results = []
    for i, second in enumerate(seconds):
        result = {
            "start_seconds": float(seconds[0]),
            "end_seconds": float(second),
            "storage_start_m3": float(storage[0]),
            "storage_end_m3": float(storage[i]),
            "storage_change_m3": float(change[i]),
        }
        for j, key in enumerate(rate_keys):
            result[f"{key}_m3"] = float(amounts[i, j])
            result[f"{key}_coverage"] = float(coverage[i, j])
        result.update(
            timeline_coverage=float(timeline_coverage[i]),
            residual_m3=float(residual[i]),
            abs_residual_m3=float(abs(residual[i])),
            max_abs_residual_m3=float(max_abs_residual[i]),
            relative_residual=float(relative[i]),
        )
        results.append(result)
    return results


def cumulative_budget(rows, max_gap_seconds, *, extra_rates=()):
    """Return one cumulative budget per snapshot, relative to the first sample.

    Each row contains elapsed seconds, fw_m3, and signed instantaneous
    freshwater rates in m³/s. river_in and surface_in are positive into
    the region. south_rest_out, west_out, east_out, and north_out
    are positive out of the region. The river is excluded from the remaining
    south boundary. Expected rates absent from a row count as missing.

    Returns inventories and cumulative amounts in m³, coverage as fractions,
    and the residual ΔV + sum(out) − river − surface. At each time,
    relative_residual is the running largest |R| divided by the cumulative
    integral of |river_in| (trapezoidal on the sampled absolute rates).
    Integrals with incomplete coverage remain NaN. Extra rates are integrated
    and reported without changing the residual equation or its denominator.
    """
    rows, seconds = _history(rows)
    return _cumulative_budgets(rows, seconds, max_gap_seconds, tuple(extra_rates))


def event_budget(rows, start_seconds, end_seconds, max_gap_seconds, *, extra_rates=()):
    """Return the cumulative budget over an event with exact observed endpoints."""
    rows, seconds = _history(rows)
    if not (np.isfinite(start_seconds) and np.isfinite(end_seconds) and start_seconds < end_seconds):
        raise ValueError("An event requires finite start and end seconds with start < end")
    start, end = np.searchsorted(seconds, (start_seconds, end_seconds))
    if end == len(seconds) or seconds[start] != start_seconds or seconds[end] != end_seconds:
        raise ValueError(f"Event endpoints {start_seconds}, {end_seconds} are not both observed")
    selected = slice(start, end + 1)
    return _cumulative_budgets(
        rows[selected], seconds[selected], max_gap_seconds, tuple(extra_rates),
    )[-1]


def control_difference(pulse, control, *, min_extra_inflow_m3, extra_rates=()):
    """Compare event budgets on the same observed interval, keeping signed terms.

    Fractions normalize by a positive extra net river influx above the
    requested minimum. Storage fractions use the difference of each case's
    storage change, so unequal starting inventories do not enter the numerator.
    A difference in surface input, when present, also has an inward-positive
    fraction. Spatial, forcing, and reference-salinity compatibility are
    checked by the caller.
    """
    if not np.isfinite(min_extra_inflow_m3) or min_extra_inflow_m3 < 0:
        raise ValueError("min_extra_inflow_m3 must be nonnegative and finite")
    keys = ("start_seconds", "end_seconds")
    if any(pulse[key] != control[key] for key in keys):
        raise ValueError("Pulse and steady-control budgets must share event endpoints")

    result = {key: pulse[key] for key in keys}
    terms = ("storage_start", "storage_end", "storage_change", *BUDGET_RATES, "residual", *extra_rates)
    for term in terms:
        key = f"{term}_m3"
        result[f"delta_{key}"] = pulse[key] - control[key]
    extra_inflow = result["delta_river_in_m3"]
    meaningful = np.isfinite(extra_inflow) and extra_inflow > min_extra_inflow_m3
    for term in ("storage_change", *OUTFLOW_RATES, "surface_in"):
        result[f"fraction_{term}"] = result[f"delta_{term}_m3"] / extra_inflow if meaningful else np.nan
    return result`,

  forcing: String.raw`"""Check initial conditions and documented southern forcing of the Fr series."""

from hashlib import file_digest

import numpy as np



def _groups(namelist, name):
    value = namelist.get(name, [])
    return value if isinstance(value, list) else [value]


def _input(namelist, variable):
    found = [group for group in _groups(namelist, "input") if group.get("varname", "").upper() == variable]
    if len(found) != 1:
        raise ValueError(f"RUNINFO must specify one {variable} input")
    return found[0]


def _filename(group):
    value = group.get("filename")
    if isinstance(value, list) and len(value) == 1:
        value, = value
    if not isinstance(value, str) or not value:
        raise ValueError("Expected one RUNINFO input file or uniform value")
    return value


def _profile(config, filename):
    nz, _, nx = config.shape_zyx
    if filename.startswith("$"):
        return np.full((nz, nx), float(filename[1:]))
    return _map_field(config.input_dir / filename, (nz, nx), (">f4", ">f8"))


def south_velocity(config, settings, *, stop_seconds=None):
    """Yield (elapsed seconds, z/x profile) from a CONSTANT or LINEAR V_SOUTH input."""
    group = _input(settings, "V_SOUTH")
    filename = _filename(group)
    mode = group.get("mode", "CONSTANT").upper()
    if mode == "CONSTANT":
        yield 0, _profile(config, filename)
        return
    if mode != "LINEAR" or filename.count("$n") != 1:
        raise ValueError("V_SOUTH must use CONSTANT or the LINEAR filename containing one $n")
    start = _clock_seconds(group.get("start", config.start_stamp)) - _clock_seconds(config.start_stamp)
    period = _interval_seconds(group["interval"])
    count = group["periods"]
    if start != 0 or period <= 0 or type(count) is not int or count < 2:
        raise ValueError("LINEAR forcing must start with the model and specify at least two frames")
    for index in range(count):
        elapsed = index * period
        if stop_seconds is not None and elapsed >= stop_seconds:
            break
        yield elapsed, _profile(config, filename.replace("$n", str(index)))


def _initial_signatures(config, settings):
    records = {}
    for group in _groups(settings, "initial"):
        name = group["varname"].upper()
        filename = _filename(group)
        if name in records:
            raise ValueError(f"Duplicate INITIAL group for {name}")
        options = {key: value for key, value in group.items() if key not in {"filename", "varname"}}
        if filename.startswith("$"):
            identity = ("constant", float(filename[1:]))
        else:
            # KINACO's filename@Z etc. carry input shape semantics.
            path, _, axis = filename.partition("@")
            with (config.input_dir / path).open("rb") as stream:
                identity = (axis, file_digest(stream, "sha256").hexdigest())
        records[name] = (options, identity)
    return records


def compare_control_forcing(pulse, control, *, pre_pulse_end_s, atol=1e-7):
    """Require matching grid, initial conditions and pre-pulse forcing."""
    import f90nml

    pc, cc = pulse.config, control.config
    data_p, data_c = (f90nml.read(config.runinfo_path) for config in (pc, cc))
    if (pc.shape_zyx != cc.shape_zyx or (pc.delta_x, pc.delta_y) != (cc.delta_x, cc.delta_y)
            or pc.start_stamp != cc.start_stamp or not np.array_equal(pulse.z_interfaces, control.z_interfaces)
            or not np.array_equal(pulse.read_wet_mask(), control.read_wet_mask())):
        raise ValueError("Control and pulse grid, mask or start time differs")
    first = _initial_signatures(pc, data_p)
    second = _initial_signatures(cc, data_c)
    if not first or first != second:
        raise ValueError("Control and pulse INITIAL inputs differ or are not declared")
    nz, _, nx = pc.shape_zyx
    salts = [configured_boundary_salinity(config, data, "SOUTH", (nz, nx))
             for config, data in ((pc, data_p), (cc, data_c))]
    if any(item is None or not np.isfinite(item).all() for item in salts) or not np.array_equal(*salts):
        raise ValueError("Control and pulse S_SOUTH differ or are missing")
    if not np.isfinite(pre_pulse_end_s) or pre_pulse_end_s <= 0:
        raise ValueError("Specify a positive pre-pulse comparison window")
    first_control = None
    for _, profile in south_velocity(cc, data_c):
        if first_control is None:
            first_control = np.array(profile)
        if not np.allclose(profile, first_control, rtol=0, atol=atol):
            raise ValueError("Control V_SOUTH is not steady or is missing")
    pulse_count = 0
    pulse_interval = _input(data_p, "V_SOUTH").get("interval")
    if _input(data_p, "V_SOUTH").get("mode", "CONSTANT").upper() == "LINEAR":
        expected = int(np.ceil(pre_pulse_end_s / _interval_seconds(pulse_interval)))
    else:
        expected = 1
    for tick, profile in south_velocity(pc, data_p, stop_seconds=pre_pulse_end_s):
        if not np.allclose(first_control, profile, rtol=0, atol=atol):
            raise ValueError(f"Pre-pulse V_SOUTH differs from control at {tick} s")
        pulse_count += 1
    if pulse_count != expected:
        raise ValueError("Pulse V_SOUTH does not cover the full pre-pulse window")
    return {"pre_pulse_end_s": pre_pulse_end_s, "pre_pulse_samples": pulse_count,
            "velocity_atol_m_s": atol, "matching_initial_variables": sorted(first)}


def fr1_mouth_layout(dataset, *, origin_m, mouth_y, river_salinity, bounds_m=None,
                     x_cuts_m=(), y_cuts_m=(), offshore_distances_m=(), river_x_m=None):
    """Use native grid faces at the mouth and at specified offshore distances."""
    import f90nml

    cfg = dataset.config
    nz, ny, nx = cfg.shape_zyx
    ox, oy = origin_m
    south = configured_boundary_salinity(cfg, f90nml.read(cfg.runinfo_path), "SOUTH", (nz, nx))
    mouth = detect_mouth(dataset.read_wet_mask(), south, mouth_y=mouth_y, river_salinity=river_salinity)
    y_m = oy + mouth.y*cfg.delta_y
    if bounds_m is None:
        bounds_m = (ox, ox+nx*cfg.delta_x, y_m, oy+ny*cfg.delta_y)
    if river_x_m is None:
        if not np.isclose(bounds_m[2], y_m, rtol=0, atol=1e-8):
            raise ValueError("An automatically detected river must lie on the analysis's south face")
        river_x_m = (ox+mouth.x.start*cfg.delta_x, ox+mouth.x.stop*cfg.delta_x)
    if not y_cuts_m:
        if any(not np.isfinite(distance) or distance <= 0 for distance in offshore_distances_m):
            raise ValueError("Offshore cut distances must be positive and finite")
        y_cuts_m = tuple(y_m + distance for distance in offshore_distances_m)
    return physical_layout(cfg.shape_zyx[1:], cfg.delta_x, cfg.delta_y, origin_m=origin_m,
                           bounds_m=bounds_m, x_cuts_m=x_cuts_m, y_cuts_m=y_cuts_m, river_x_m=river_x_m)


def check_depth_face(z_edges, depth_m):
    """Diagnose the chosen projection depth before calculating partitions."""
    import warnings

    if depth_m is not None and not np.any(np.isclose(z_edges, -depth_m, rtol=0, atol=1e-8)):
        warnings.warn(f"Depth {depth_m:g} m is between native faces; "
                      "freshwater storage will divide the crossing cells by thickness", stacklevel=2)`,

  mixing: String.raw`"""Resolved vertical diffusive salinity-variance dissipation on reference levels."""

import numpy as np



def vertical_dissipation(salt, diffusivity, wet, z_edges):
    """Return χ, dual-cell bounds, and average salt on adjacent-center spans."""
    salt, diffusivity, wet = map(np.asarray, (salt, diffusivity, wet))
    edges = np.asarray(z_edges, dtype=float)
    if salt.ndim != 3 or salt.shape != diffusivity.shape or salt.shape != wet.shape:
        raise ValueError("Expected matching (z,y,x) tracer fields")
    if edges.shape != (len(salt) + 1,) or not np.isfinite(edges).all() or np.any(np.diff(edges) <= 0):
        raise ValueError("Expected nz+1 increasing finite layer edges")
    centers = 0.5*(edges[1:] + edges[:-1])
    gradient = np.diff(salt.astype(float), axis=0) / np.diff(centers)[:, None, None]
    valid = (wet[:-1] & wet[1:] & np.isfinite(gradient)
             & np.isfinite(diffusivity[:-1]) & np.isfinite(diffusivity[1:])
             & (diffusivity[:-1] >= 0) & (diffusivity[1:] >= 0))
    kz = (diffusivity[:-1].astype(float) + diffusivity[1:]) * 0.5
    return np.where(valid, 2*kz*gradient**2, np.nan), centers, (
        salt[:-1].astype(float) + salt[1:]
    )*.5


def mixing_snapshot(salt, diffusivity, wet, z_edges, area, salinity_cuts, *,
                    target=32.0, depth_m=None, distance_zones=None, n_zones=None):
    """Integrate χ, split by layer, depth, salinity band or radial zone."""
    chi, centers, gradient_salt = vertical_dissipation(salt, diffusivity, wet, z_edges)
    wet_spans = wet[:-1] & wet[1:]
    thickness = np.diff(centers)[:, None, None]
    if not np.isfinite(area) or area <= 0:
        raise ValueError("Horizontal cell area must be positive")
    cuts = np.asarray(salinity_cuts, dtype=float)
    if cuts.ndim != 1 or not np.isfinite(cuts).all() or np.any(np.diff(cuts) <= 0):
        raise ValueError("Salinity cuts must be finite and strictly increasing")

    def integrate(height, use=wet_spans):
        volume = area * np.broadcast_to(height, chi.shape)
        active = use & (volume > 0)
        return float(np.sum(chi[active] * volume[active]))

    def fraction_above(z):
        return np.clip(centers[1:, None, None] - z, 0.0, thickness)

    row = {"mixing_total": integrate(thickness),
           "mixing_valid_volume_m3": float(np.sum(np.where(wet_spans & np.isfinite(chi), thickness*area, 0.))),
           "mixing_wet_volume_m3": float(np.sum(np.where(wet_spans, thickness*area, 0.)))}
    base, state = plume_base(salt, wet, z_edges, target, classify=True)
    if not np.any(state == LayerColumn.UNDEFINED):
        layer = fraction_above(base)
        row["mixing_layer_inside"] = integrate(layer)
        row["mixing_layer_outside"] = integrate(thickness-layer)
    else:
        row.update(mixing_layer_inside=np.nan, mixing_layer_outside=np.nan)

    if depth_m is not None:
        if not np.isfinite(depth_m) or depth_m <= 0:
            raise ValueError("Depth must be positive")
        above = fraction_above(-depth_m)
        row["mixing_above"] = integrate(above)
        row["mixing_below"] = integrate(thickness-above)

    bands = np.searchsorted(cuts, gradient_salt, side="right")
    missing_band = np.any(wet_spans & ~np.isfinite(gradient_salt))
    for i in range(len(cuts) + 1):
        row[f"mixing_band_{i}"] = np.nan if missing_band else integrate(thickness, wet_spans & (bands == i))
    if distance_zones is not None:
        if np.shape(distance_zones) != wet.shape[1:] or n_zones is None:
            raise ValueError("Supply the zone count and (y,x) radial zone IDs")
        for i in range(n_zones):
            row[f"mixing_distance_{i}"] = integrate(thickness, wet_spans & (distance_zones == i))
    return row


def cumulative_mixing(rows, max_gap_seconds):
    """Cumulative time integrals from the first output, preserving missing intervals."""
    rates = [key for key in rows[0] if key.startswith("mixing_") and not key.endswith("_volume_m3")]
    output = [{"stamp": row["stamp"], "seconds": row["seconds"]} for row in rows]
    seconds = np.asarray([row["seconds"] for row in rows])
    dt = np.diff(seconds)
    if np.any(dt <= 0) or not np.isfinite(max_gap_seconds) or max_gap_seconds <= 0:
        raise ValueError("Mixing integrals require increasing times and a positive maximum gap")
    for key in rates:
        values = np.asarray([row[key] for row in rows])
        valid = (dt <= max_gap_seconds) & np.isfinite(values[:-1]) & np.isfinite(values[1:])
        cum = np.r_[0., np.cumsum(np.where(valid, dt*.5*(values[:-1]+values[1:]), np.nan))]
        for row, value in zip(output, cum):
            row[key] = float(value)
    return output


def salinity_tendencies(mean, volume, external_water, external_salt, exchange, diffusion, *,
                        target=32.0):
    """Layer-mean salinity tendencies [psu/s] from mass and volume budgets."""
    if not np.isfinite(volume) or volume <= 0:
        return dict(entrainment=np.nan, diffusion=np.nan, horizontal=np.nan, total=np.nan)
    entrainment = (target-mean)*exchange/volume
    diffusive = diffusion/volume
    horizontal = -(external_salt-mean*external_water)/volume
    return dict(entrainment=entrainment, diffusion=diffusive, horizontal=horizontal,
                total=entrainment+diffusive+horizontal)`
};
