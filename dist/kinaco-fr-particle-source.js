// Extracts from plume/particles.py and salinity_budget_io.py at frResearchRevision.
const frParticlePython = {
  snapshot: String.raw`from pathlib import Path
from dataclasses import dataclass
import numpy as np

PARTICLE_DTYPE = np.dtype([
    ("id", ">i8"), ("cell", ">i4", (3,)), ("position", ">f4", (3,)),
    ("category", ">i4"), ("property", ">f4", (6,)), ("random_seed", ">i4"),
])

@dataclass(frozen=True)
class ParticleSnapshot:
    ids: np.ndarray
    coordinates_grid: np.ndarray  # (particle, x/y/z)
    coordinates_m: np.ndarray     # z is negative below the reference surface
    category: np.ndarray
    age_s: np.ndarray
    probe_s: np.ndarray
    probe_velocity_m_s: np.ndarray  # (particle, U/V/W)

def read_snapshot(path, *, shape_zyx, dx, dy, z_interfaces):
    """Decode one raw snapshot and convert 1-based cell positions to grid/metre coordinates."""
    path = Path(path)
    records, remainder = divmod(path.stat().st_size, PARTICLE_DTYPE.itemsize)
    if remainder:
        raise ValueError(f"{path}: expected a multiple of {PARTICLE_DTYPE.itemsize} bytes")
    data = np.fromfile(path, dtype=PARTICLE_DTYPE)
    if data.size != records:
        raise ValueError(f"{path}: file size changed during read")
    indices = data["cell"] - 1
    offsets = data["position"].astype(float)
    if (np.any(indices < 0) or np.any(indices >= np.asarray(shape_zyx[::-1]))
            or not np.isfinite(offsets).all() or np.any((offsets < 0) | (offsets > 1))):
        raise ValueError(f"{path}: invalid cell indices or fractional coordinates")
    if np.unique(data["id"]).size != records:
        raise ValueError(f"{path}: duplicate particle IDs")
    grid = indices + offsets
    z = indices[:, 2]
    edges = np.asarray(z_interfaces, dtype=float)
    coordinates = np.column_stack((grid[:, 0] * dx, grid[:, 1] * dy,
                                   edges[z] + offsets[:, 2] * (edges[z + 1] - edges[z])))
    properties = data["property"].astype(float)
    return ParticleSnapshot(data["id"], grid, coordinates, data["category"],
                            properties[:, 0], properties[:, 2], properties[:, 3:6])`,

  assign: String.raw`import numpy as np

def assign_release(snapshot_seconds, age_s, release_seconds, tolerance_s):
    """Return one-based release numbers, with 0 for unmatched or ambiguous ages."""
    release_seconds = np.asarray(release_seconds, dtype=float)
    if (release_seconds.ndim != 1 or not release_seconds.size
            or not np.isfinite(release_seconds).all() or np.any(np.diff(release_seconds) <= 0)
            or not np.isfinite(tolerance_s) or tolerance_s < 0):
        raise ValueError("Expected sorted, distinct releases and a finite nonnegative tolerance")
    age = np.asarray(age_s, dtype=float)
    birth = snapshot_seconds - age
    right = np.clip(np.searchsorted(release_seconds, birth), 0, len(release_seconds) - 1)
    left = np.maximum(0, right - 1)
    left_gap = np.abs(birth - release_seconds[left])
    right_gap = np.abs(birth - release_seconds[right])
    nearest = np.where(left_gap < right_gap, left, right)
    tied = (left != right) & (left_gap == right_gap)
    valid = np.isfinite(age) & (age >= 0) & (np.minimum(left_gap, right_gap) <= tolerance_s) & ~tied
    # A nearest release in the future is never valid, even within one step.
    return np.where(valid & (release_seconds[nearest] <= snapshot_seconds), nearest + 1, 0)`,

  schedule: String.raw`from collections import Counter
import csv
import re
from types import SimpleNamespace
from pathlib import Path

def _clock_seconds(stamp: str) -> int:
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

def _category_counts(path):
    counts = Counter()
    with path.open(encoding="utf-8-sig", newline="") as stream:
        for row in csv.reader(stream):
            if not row or not any(value.strip() for value in row):
                continue
            if row[0].strip().lower() == "id":
                continue
            if len(row) < 5:
                raise ValueError(f"{path}: expected ID,x,y,z,category particle input")
            counts[int(row[4])] += 1
    if not counts:
        raise ValueError(f"{path}: no particles")
    return counts

def _particle_groups(namelist, name):
    group = namelist.get(name, [])
    return group if isinstance(group, list) else [group]

def release_schedule(namelist, config):
    """Return ordered seconds since model start and the CSV counts for each BURST."""
    releases = {}
    groups = _particle_groups(namelist, "particle_input")
    for group in groups:
        rate = group.get("rate")
        if str(group.get("mode", "")).upper() != "BURST" or not group.get("rate_relative") or rate not in (1, [1]):
            raise ValueError("Particle release counts require BURST with RATE_RELATIVE and RATE(0)=1")
        filename = group["filename"]
        if isinstance(filename, list):
            filename = next(value for value in filename if value is not None)
        path = config.case_dir / group.get("inputdir", str(config.input_dir)) / filename
        counts = _category_counts(path)
        start = stamp_to_seconds(group["start"], start_stamp=config.start_stamp)
        end = stamp_to_seconds(group["end"], start_stamp=config.start_stamp)
        interval = _interval_seconds(group["interval"])
        run_end = stamp_to_seconds(config.end_stamp, start_stamp=config.start_stamp)
        if interval <= 0 or end < start or start > run_end:
            raise ValueError("Invalid PARTICLE_INPUT schedule")
        for time in range(start, min(end, run_end) + 1, interval):
            releases.setdefault(time, Counter()).update(counts)
    if not releases:
        raise ValueError("RUNINFO has no supported particle releases")
    seconds = tuple(sorted(releases))
    return seconds, [releases[time] for time in seconds]`,

  boundary: String.raw`import csv
from pathlib import Path
from dataclasses import dataclass
from types import SimpleNamespace
import numpy as np

@dataclass(frozen=True)
class GraveEvent:
    seconds: float
    particle_id: int
    category: int
    age_s: float
    x_grid: float
    y_grid: float

def read_grave_csv(path):
    """Read a normalized export from a verified KINACO grave reader."""
    columns = ("seconds", "id", "category", "age_s", "x_grid", "y_grid")
    with Path(path).open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if not set(columns) <= set(reader.fieldnames or ()):
            raise ValueError(f"{path}: expected columns {', '.join(columns)}")
        for row in reader:
            yield GraveEvent(float(row["seconds"]), int(row["id"]), int(row["category"]),
                             float(row["age_s"]), float(row["x_grid"]), float(row["y_grid"]))

def exit_boundary(event, config, *, tolerance_grid=1e-4):
    """Classify a uniquely identifiable open face, leaving other deaths unclassified."""
    _, ny, nx = config.shape_zyx
    x, y = event.x_grid, event.y_grid
    if not np.isfinite([x, y]).all():
        return None
    on_face = (
        ("north", config.open_n and y >= ny - tolerance_grid and -tolerance_grid <= x <= nx + tolerance_grid),
        ("east", config.open_e and x >= nx - tolerance_grid and -tolerance_grid <= y <= ny + tolerance_grid),
        ("south", config.open_s and y <= tolerance_grid and -tolerance_grid <= x <= nx + tolerance_grid),
        ("west", config.open_w and x <= tolerance_grid and -tolerance_grid <= y <= ny + tolerance_grid),
    )
    matches = [name for name, touches in on_face if touches]
    return matches[0] if len(matches) == 1 else None`,

  cohort: String.raw`from types import SimpleNamespace
import numpy as np

BOUNDARIES = ("north", "east", "south", "west")

def _cohort_row(snapshot, selected, *, elapsed, release, start, category, count, mouth_y,
                salt_threshold, deaths, grave_verified):
    observed = snapshot is not None
    row = dict(release=release, release_seconds=start, elapsed_hours=elapsed / 3600,
               category=category, n_released=count, snapshot_available=observed,
               grave_verified=grave_verified)
    row.update(dict.fromkeys(("n_present", "n_offshore", "n_fresh", "n_finite_salinity",
                             "offshore_observed_fraction", "fresh_present_fraction", "fresh_released_fraction",
                             "offshore_or_exit_fraction", "centroid_x_m", "centroid_y_m", "mean_depth_m"), np.nan))
    exits = {name: set() for name in BOUNDARIES}
    unknown = set()
    for _, particle_id, boundary in deaths:
        (unknown if boundary is None else exits[boundary]).add(particle_id)
    exited = set().union(*exits.values())
    row["n_grave_unclassified"] = len(unknown) if grave_verified else np.nan
    row["open_exit_fraction"] = len(exited) / count if grave_verified else np.nan
    for boundary, ids in exits.items():
        row[f"exit_{boundary}_fraction"] = len(ids) / count if grave_verified else np.nan
    if len(exited | unknown) > count:
        raise ValueError(f"Release {release}, {category}: GRAVE exceeds the released population")
    if observed:
        ids = snapshot.ids[selected]
        offshore = set(ids[snapshot.coordinates_grid[selected, 1] > mouth_y])
        salinity = snapshot.probe_s[selected]
        fresh = int(np.count_nonzero(np.isfinite(salinity) & (salinity < salt_threshold)))
        present = ids.size
        if len(set(ids) | exited | unknown) > count:
            raise ValueError(f"Release {release}, {category}: observed IDs exceed the released population")
        row.update(n_present=present, n_offshore=len(offshore), n_fresh=fresh,
                   n_finite_salinity=int(np.count_nonzero(np.isfinite(salinity))),
                   offshore_observed_fraction=len(offshore) / count,
                   fresh_present_fraction=fresh / present if present else np.nan,
                   fresh_released_fraction=fresh / count)
        if grave_verified:
            row["offshore_or_exit_fraction"] = len(offshore | exited) / count
        if present:
            x, y, z = snapshot.coordinates_m[selected].mean(axis=0)
            row.update(centroid_x_m=x, centroid_y_m=y, mean_depth_m=-z)
    return row`,

  plots: String.raw`from collections import defaultdict
from types import SimpleNamespace
import numpy as np

BOUNDARIES = ("north", "east", "south", "west")

def release_colors(release_seconds):
    """Assign the same color to the same model hour across case and control."""
    import matplotlib.pyplot as plt

    times = sorted(set(release_seconds))
    return dict(zip(times, plt.get_cmap("turbo")(np.linspace(.08, .92, len(times)))))

def plot_release_positions(result, hours, *, view, case_label, mouth_y=20.,
                           xy_window_grid=((60, 90), (15, 55)), colors=None):
    """Plot positions at one common elapsed time, with one panel per category."""
    import matplotlib.pyplot as plt

    if view not in {"xy", "yz"}:
        raise ValueError("Choose xy or yz")
    cfg = result.config
    _, ny, nx = cfg.shape_zyx
    colors = release_colors(result.release_seconds) if colors is None else colors
    fig, axes = plt.subplots(1, len(result.categories), figsize=(6 * len(result.categories), 5),
                             squeeze=False, sharex=True, sharey=True, layout="constrained")
    for axis, category in zip(axes.flat, result.categories):
        if view == "xy":
            land = np.ma.masked_where(result.surface_wet, np.ones((ny, nx)))
            axis.pcolormesh(np.arange(nx + 1) * cfg.delta_x, np.arange(ny + 1) * cfg.delta_y,
                            land, cmap="Greys", vmin=0., vmax=1.6, shading="flat")
            if xy_window_grid is None:
                axis.set(xlim=(0, nx * cfg.delta_x), ylim=(0, ny * cfg.delta_y))
            else:
                (x0, x1), (y0, y1) = xy_window_grid
                axis.set(xlim=(x0 * cfg.delta_x, x1 * cfg.delta_x), ylim=(y0 * cfg.delta_y, y1 * cfg.delta_y))
            axis.axhline(mouth_y * cfg.delta_y, color="0.45", linestyle=":")
            axis.set(xlabel="Alongshore x [m]", ylabel="Offshore y [m]", aspect="equal")
            horizontal, vertical = 0, 1
        else:
            axis.axvline(mouth_y * cfg.delta_y, color="0.45", linestyle=":")
            axis.set(xlabel="Offshore y [m]", ylabel="Reference z [m]",
                     xlim=(0, ny * cfg.delta_y), ylim=(result.bottom_z_m, 0))
            horizontal, vertical = 1, 2
        for release, began in enumerate(result.release_seconds, 1):
            color = colors[began]
            coordinates = result.scatter_m.get((hours, release, category))
            label = f"{began / 3600:g} h"
            if coordinates is None:
                axis.scatter([], [], s=5, color=color, label=f"{label} (missing)")
            else:
                axis.scatter(coordinates[:, horizontal], coordinates[:, vertical], s=3, alpha=.65,
                             color=color, label=label)
        axis.set_title(category)
    axes[0, -1].legend(title="Release (model h)", loc="best", fontsize=8)
    fig.suptitle(f"{case_label} · {hours:g} h since release")
    return fig

def plot_release_fractions(result, case_label, *, colors=None):
    """Plot three fractions versus time since release, keeping a common [0, 1] scale."""
    import matplotlib.pyplot as plt

    if result.grave_verified:
        offshore = ("offshore_or_exit_fraction", "Offshore or exited / released")
    else:
        offshore = ("offshore_observed_fraction", "Observed offshore / released")
    metrics = (offshore, ("fresh_released_fraction", f"S < {result.salt_threshold:g} psu / released"),
               ("open_exit_fraction", "Open-boundary exits / released"))
    colors = release_colors(result.release_seconds) if colors is None else colors
    by_cohort = defaultdict(list)
    for row in result.rows:
        by_cohort[row["release"], row["category"]].append(row)
    fig, axes = plt.subplots(3, len(result.categories), figsize=(5.5 * len(result.categories), 8),
                             squeeze=False, sharex=True, sharey=True, layout="constrained")
    for column, category in enumerate(result.categories):
        axes[0, column].set_title(category)
        for (key, title), axis in zip(metrics, axes[:, column]):
            axis.set(ylabel=title, ylim=(0., 1.))
            axis.grid(alpha=.25)
            if key == "open_exit_fraction" and not result.grave_verified:
                axis.text(.5, .5, "Verified GRAVE unavailable", transform=axis.transAxes, ha="center")
                continue
            for release, began in enumerate(result.release_seconds, 1):
                color = colors[began]
                rows = by_cohort[release, category]
                axis.plot([row["elapsed_hours"] for row in rows], [row[key] for row in rows],
                          color=color, label=f"{began / 3600:g} h")
        axes[-1, column].set_xlabel("Hours since release")
    axes[0, -1].legend(title="Release (model h)", loc="best", fontsize=8)
    fig.suptitle(case_label)
    return fig

def plot_boundary_exits(result, case_label, *, colors=None):
    """Plot cumulative boundary-specific fractions when verified events were provided."""
    import matplotlib.pyplot as plt

    by_cohort = defaultdict(list)
    for row in result.rows:
        by_cohort[row["release"], row["category"]].append(row)
    open_sides = [side for side in BOUNDARIES if getattr(result.config, f"open_{side[0]}")]
    if not result.grave_verified or not open_sides:
        return None
    colors = release_colors(result.release_seconds) if colors is None else colors
    fig, axes = plt.subplots(len(open_sides), len(result.categories),
                             figsize=(5.5 * len(result.categories), 2.4 * len(open_sides)),
                             squeeze=False, sharex=True, sharey=True, layout="constrained")
    for column, category in enumerate(result.categories):
        axes[0, column].set_title(category)
        for side, axis in zip(open_sides, axes[:, column]):
            axis.set(ylabel=f"{side.title()} / released", ylim=(0, 1))
            axis.grid(alpha=.25)
            for release, began in enumerate(result.release_seconds, 1):
                color = colors[began]
                rows = by_cohort[release, category]
                axis.plot([row["elapsed_hours"] for row in rows],
                          [row[f"exit_{side}_fraction"] for row in rows], color=color,
                          label=f"{began / 3600:g} h")
        axes[-1, column].set_xlabel("Hours since release")
    axes[0, -1].legend(title="Release (model h)", loc="best", fontsize=8)
    fig.suptitle(f"{case_label} · cumulative boundary exits")
    return fig`
};
