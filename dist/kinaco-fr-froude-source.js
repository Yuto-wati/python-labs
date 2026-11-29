// Research excerpts at frResearchRevision with local dependencies in the fixture.
const frFroudePython = {
  gravity: String.raw`from pathlib import Path
import numpy as np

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

def reduced_gravity(eos, ocean_salinity, river_salinity):
    """Return g β (S_ocean − S_river) in m/s²."""
    gap = float(ocean_salinity) - float(river_salinity)
    if not np.isfinite(gap) or gap <= 0:
        raise ValueError("Ocean salinity must exceed the river salinity")
    return eos["gravity_m_s2"]*eos["beta_per_psu"]*gap

SALINITY_RATIO_GRAVITY = 9.81

SALINITY_RATIO_SOURCE = "salinity_ratio"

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

def mouth_statistics(values, wet, area, *, average="area"):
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
    return velocity, discharge, coverage`,

  layer: String.raw`def centered_velocity(compact, wet, axis, stored_side, *, open_lower=False, open_upper=False):
    """Average verified adjacent C-grid faces at tracer centers."""
    valid = face_mask(wet, axis, open_lower=open_lower, open_upper=open_upper)
    faces = np.where(valid, expand_compact(compact, axis, stored_side), 0.)
    faces = np.moveaxis(faces, axis, -1)
    centered = np.moveaxis(.5*(faces[..., :-1]+faces[..., 1:]), -1, axis)
    return np.where(wet, centered, np.nan)

def layer_froude(salt, wet, u, v, z_edges, ocean_salinity, *, target=32.0):
    """Return fixed-grid maps based on signed thickness-weighted U/V means."""
    salt, wet, u, v = map(np.asarray, (salt, wet, u, v))
    if salt.shape != u.shape or salt.shape != v.shape:
        raise ValueError("Salinity and centered horizontal velocities must match")
    if not np.isfinite(ocean_salinity) or ocean_salinity <= 0:
        raise ValueError("Ocean salinity must be positive and finite")
    z_edges = np.asarray(z_edges)
    base, state = plume_base(salt, wet, z_edges, target, classify=True)
    dz = np.diff(z_edges)[:, None, None]
    weights = np.where(wet, np.clip(z_edges[1:, None, None]-base, 0, dz), 0.0)
    h = -base
    valid = np.isfinite(h) & (h > 0)
    def mean(values):
        total = np.sum(np.where(weights > 0, weights*values, 0.), axis=0)
        return np.divide(total, h, out=np.full(h.shape, np.nan), where=valid)
    sp = mean(salt)
    speed = np.hypot(mean(u), mean(v))
    g_prime = SALINITY_RATIO_GRAVITY * (ocean_salinity - sp) / ocean_salinity
    fr = np.divide(speed, np.sqrt(np.where(g_prime > 0, g_prime*h, np.nan)),
                   out=np.full(h.shape, np.nan), where=valid & (g_prime > 0))
    return {"b_m": base, "classification": state, "h_m": h, "layer_salinity_psu": sp,
            "g_prime_m_s2": g_prime, "layer_speed_m_s": speed, "froude": fr}

def supercritical_footprint(froude, state, dx, dy, mouth_xy):
    """Summarize known Fr>1 cells and the area that could not be evaluated."""
    x = dx*(np.arange(froude.shape[1]) + .5) - mouth_xy[0]
    y = dy*(np.arange(froude.shape[0]) + .5) - mouth_xy[1]
    distance = np.hypot(x[None, :], y[:, None])
    mask = froude > 1
    unknown = ~np.isfinite(froude) & ((state != LayerColumn.LAND) & (state != LayerColumn.EMPTY))
    return {"supercritical_area_m2": float(mask.sum()*dx*dy),
            "supercritical_max_distance_m": float(np.max(distance[mask])) if mask.any() else np.nan,
            "layer_froude_undefined_area_m2": float(unknown.sum()*dx*dy)}

def layer_froude_output_dir(case_dir, target):
    """Return the result directory for the salinity-ratio definition."""

    return analysis_result_dir(case_dir, "layer_froude", f"S_{target:g}_{SALINITY_RATIO_SOURCE}")

def load_layer_froude_snapshot(case_dir, case_number, target, stamp):
    """Read only a snapshot with the required reduced-gravity provenance."""

    folder = layer_froude_output_dir(case_dir, target)
    path = result_path(folder / "npz" / f"layer_fr.{stamp}.npz", case_number)
    if not path.is_file():
        raise FileNotFoundError(f"{path}: layer Fr is missing. Re-run layer_froude_analysis for this case and time.")
    with np.load(path, allow_pickle=False) as arrays:
        if "g_prime_source" not in arrays or arrays["g_prime_source"].item() != SALINITY_RATIO_SOURCE:
            raise ValueError(f"{path}: layer Fr requires g_prime_source=salinity_ratio. Re-run layer_froude_analysis.")
        return {key: arrays[key] for key in ("b_m", "froude")}

def write_layer_froude_case(dataset, stamps, case_number, *, stored_sides, target, mouth_y,
                           river_salinity, ocean_salinity):
    """Read a time at a time, write map arrays and a footprint time series."""
    import json
    import f90nml


    cfg = dataset.config
    if any(stored_sides.get(key) not in ("lower", "upper") for key in ("U", "V")):
        raise ValueError("Set LAYER_FACE_SIDES from the compact C-grid diagnosis")
    nz, ny, nx = cfg.shape_zyx
    salt_boundary = configured_boundary_salinity(cfg, f90nml.read(cfg.runinfo_path), "SOUTH", (nz, nx))
    wet = dataset.read_wet_mask()
    mouth = detect_mouth(wet, salt_boundary, mouth_y=mouth_y, river_salinity=river_salinity)
    position = (.5*(mouth.x.start+mouth.x.stop)*cfg.delta_x, mouth.y*cfg.delta_y)
    folder = layer_froude_output_dir(cfg.case_dir, target)
    rows = []
    for stamp in stamps:
        salt, _ = dataset.read_salinity(stamp)
        u = centered_velocity(dataset.read_field("U", stamp), wet, 2, stored_sides["U"],
                              open_lower=cfg.open_w, open_upper=cfg.open_e)
        v = centered_velocity(dataset.read_field("V", stamp), wet, 1, stored_sides["V"],
                              open_lower=cfg.open_s, open_upper=cfg.open_n)
        arrays = layer_froude(salt, wet, u, v, dataset.z_interfaces, ocean_salinity, target=target)
        rows.append(dict(stamp=stamp, seconds=dataset._elapsed_seconds(stamp),
                         g_prime_source=SALINITY_RATIO_SOURCE,
                         **supercritical_footprint(arrays["froude"], arrays["classification"],
                                                  cfg.delta_x, cfg.delta_y, position)))
        np.savez_compressed(analysis_result_path(folder, f"layer_fr.{stamp}.npz", case_number),
                           g_prime_source=SALINITY_RATIO_SOURCE,
                           **{key: values.astype("f4") if values.dtype.kind == "f" else values
                              for key, values in arrays.items()})
    write_rows(analysis_result_path(folder, "supercritical_history.csv", case_number), rows)
    analysis_result_path(folder, "settings.json", case_number).write_text(json.dumps({
        "g_prime_source": SALINITY_RATIO_SOURCE, "gravity_m_s2": SALINITY_RATIO_GRAVITY,
        "sea_salinity_psu": ocean_salinity, "river_salinity_psu": river_salinity,
        "target_psu": target, "mouth_xy_m": position, "dx_m": cfg.delta_x, "dy_m": cfg.delta_y,
        "shape_yx": [ny, nx], "case_number": case_number, "storage_order": "y,x",
        "fixed_reference": True, "ssh_omitted": True, "face_sides": stored_sides,
    }, indent=2), encoding="utf-8")
    return folder`,

  response: String.raw`def response_row(number, mouth_peak, legacy_peak, layer_history, layer_events, mixing_history, event):
    """Read user-selected tables and integrate one common event explicitly."""
    import csv


    def rows(filename):
        with Path(filename).open(encoding="utf-8", newline="") as stream:
            return list(csv.DictReader(stream))

    periods = [row for row in rows(layer_events) if row["event"] == event]
    if len(periods) != 1:
        raise ValueError(f"Expected exactly one event {event} in {layer_events}")
    period, = periods
    start, end = int(float(period["start_seconds"])), int(float(period["end_seconds"]))
    layer = {float(r["seconds"]): r for r in rows(layer_history)}
    mixing = [r for r in rows(mixing_history) if start <= float(r["seconds"]) <= end]
    times = [float(r["seconds"]) for r in mixing]
    if start not in layer or end not in layer or len(times) < 2 or (times[0], times[-1]) != (start, end):
        raise ValueError("Selected tables must cover the same event endpoints")
    integrated_mixing, _ = time_integral(times, [float(r["mixing_total"]) for r in mixing],
                                        float(np.min(np.diff(times))))
    return {
        "case": number, "mouth_fr_peak": mouth_peak, "legacy_fr_plot_peak": legacy_peak,
        "peak_difference": mouth_peak-legacy_peak, "event": event,
        "event_exchange_m3": float(period["plume_base_volume_in"]),
        "event_mixing_psu2_m3": integrated_mixing,
        "layer_freshwater_change_m3": (float(layer[end]["layer_freshwater_m3"]) -
                                      float(layer[start]["layer_freshwater_m3"])),
    }`,

  metrics: String.raw`import numpy as np

FIELDS = {"thickness": "Layer thickness [m]", "salinity": "Layer salinity [psu]",
          "chi": "Column dissipation [psu² m/s]", "exchange": "Exchange [m/s]",
          "froude": "Layer Fr"}

SCALES = {"area": "Layer area [m²]", "front": "Offshore reach [m]",
          "thickness": "Mean layer thickness [m]", "supercritical": "Fr > 1 area [m²]",
          "mixing": "Integrated dissipation [psu² m³/s]", "exchange": "Net exchange [m³/s]"}

def pulse_scale(seconds, speed):
    """Peak and interpolated half-amplitude width above the first sample."""
    seconds, speed = np.asarray(seconds, dtype=float), np.asarray(speed, dtype=float)
    if (speed.shape != seconds.shape or speed.ndim != 1 or len(speed) < 3
            or not np.isfinite(speed).all() or not np.isfinite(seconds).all()
            or not np.all(np.diff(seconds) > 0)):
        raise ValueError("A pulse needs three or more increasing finite forcing samples")
    peak = int(np.argmax(speed))
    level = speed[0] + .5*(speed[peak]-speed[0])
    if speed[peak] <= speed[0]:
        raise ValueError("No pulse above the initial velocity")
    left = np.flatnonzero(speed[:peak] <= level)
    right = np.flatnonzero(speed[peak+1:] <= level)
    if not left.size or not right.size:
        raise ValueError("The forcing window must bracket both half-amplitude crossings")
    a, b = left[-1], peak+right[0]
    def crossing(i):
        return seconds[i] + (seconds[i+1]-seconds[i])*(level-speed[i])/(speed[i+1]-speed[i])
    return float(seconds[peak]), float(crossing(b)-crossing(a))

def forcing_scale(dataset, wet_mouth):
    """Use the maximum signed northward V_SOUTH over active river cells."""
    import f90nml


    cfg = dataset.config
    times, speeds = [], []
    for seconds, velocity in south_velocity(cfg, f90nml.read(cfg.runinfo_path)):
        times.append(seconds)
        values = velocity[wet_mouth]
        speeds.append(np.max(values) if np.isfinite(values).all() else np.nan)
    return pulse_scale(times, speeds)

def _heatmap(figure, axis, t, coordinates, field, label, **colors):
    mesh = axis.pcolormesh(t, coordinates, field.T, shading="nearest", **colors)
    figure.colorbar(mesh, ax=axis, label=label)
    axis.set_xlabel("Elapsed time [h]")

def summary_figures(data, phase=None):
    """Return compact case figures G1–G4 with time on the horizontal axis."""
    import matplotlib.pyplot as plt

    hours = data["seconds"]/3600
    figures = {}
    if "edges_front" in data:
        fig, axes = plt.subplots(len(FIELDS), 3, figsize=(16, 13), layout="constrained")
        for column, (coord, label) in enumerate((("front", "Distance to front [m]"),
                                                  ("salinity", "Layer salinity [psu]"),
                                                  ("mouth", "Distance to mouth [m]"))):
            edges = data[f"edges_{coord}"]
            centers = (edges[1:]+edges[:-1])*.5
            froude = data[f"binned_{coord}_froude"]
            finite_fr = froude[np.isfinite(froude)]
            for row, (field, unit) in enumerate(FIELDS.items()):
                samples = np.concatenate([data[f"binned_{key}_{field}"].ravel()
                                          for key in ("front", "salinity", "mouth")])
                finite = samples[np.isfinite(samples)]
                scale = {} if not finite.size else {"vmin": finite.min(), "vmax": finite.max()}
                ax = axes[row, column]
                _heatmap(fig, ax, hours, centers, data[f"binned_{coord}_{field}"], unit, **scale)
                ax.set_ylabel(label)
                if min(froude.shape) >= 2 and finite_fr.size and finite_fr.min() < 1 < finite_fr.max():
                    ax.contour(hours, centers, froude.T, levels=[1], colors="white", linewidths=1)
        figures["G1_moving_coordinate"] = fig

    fig, axes = plt.subplots(2, 1, figsize=(9, 7), layout="constrained")
    for axis, key, unit in ((axes[0], "section_b_m", "Base z [m]"),
                             (axes[1], "section_fz_psu_m_s", "Upward F_z [psu m/s]")):
        _heatmap(fig, axis, hours, data["y_m"], data[key], unit)
        axis.set_ylabel("Cross-shore y [m]")
    fig.suptitle(f"x index {data['x_index'].item()}")
    figures["G2_cross_section"] = fig

    edges = np.r_[-np.inf, data["salinity_cuts_psu"], np.inf]
    bands = np.arange(len(edges)-1)
    fig, axes = plt.subplots(2, 1, figsize=(9, 7), layout="constrained")
    for axis, key, unit in ((axes[0], "band_freshwater_m3", "Freshwater [m³]"),
                             (axes[1], "band_mixing", "Mixing [psu² m³/s]")):
        _heatmap(fig, axis, hours, bands, data[key], unit)
        axis.set_yticks(bands, [f"{lo:g}–{hi:g}" for lo, hi in zip(edges, edges[1:])])
        axis.set_ylabel("Salinity band [psu]")
    figures["G3_salinity_bands"] = fig

    if phase is not None:
        peak, width = phase
        ntime = (data["seconds"]-peak)/width
        fig, axes = plt.subplots(3, 2, figsize=(10, 8), layout="constrained")
        for axis, (key, unit) in zip(axes.flat, SCALES.items()):
            axis.plot(ntime, data[f"scale_{key}"])
            axis.axvline(0, color="grey", linewidth=.5)
            axis.set(xlabel="(Time − peak) / pulse width", ylabel=unit)
        figures["G4_scales"] = fig
    return figures

def pulse_metrics(data, phase, max_gap_seconds, event=None):
    """Peak, lag from the forcing peak, and signed time integral per scale."""
    seconds = data["seconds"]
    if event is not None:
        start, end = event
        if start >= end or not np.isin([start, end], seconds).all():
            raise ValueError("Event endpoints must be distinct selected output times")
        used = (seconds>=start) & (seconds<=end)
    else:
        used = np.ones(seconds.shape, dtype=bool)
    times = seconds[used]
    peaks, lags, integrals = [], [], []
    for key in SCALES:
        values = data[f"scale_{key}"][used]
        valid = np.flatnonzero(np.isfinite(values))
        if not valid.size:
            peaks.append(np.nan)
            lags.append(np.nan)
        else:
            i = valid[np.argmax(values[valid])]
            peaks.append(values[i])
            lags.append((times[i]-phase[0])/3600)
        integral = time_integral(times, values, max_gap_seconds)[0] if len(times) > 1 else np.nan
        integrals.append(integral)
    return np.array([peaks, lags, integrals])

def comparison_figures(case_ids, mouth_fr, metrics):
    """Three G5 figures, each showing a set of scales against peak mouth Fr."""
    import matplotlib.pyplot as plt

    figures = {}
    for index, (quantity, label) in enumerate((("peak", ""), ("lag", "Lag [h]"),
                                              ("integral", "Integral (rate/value × s)"))):
        fig, axes = plt.subplots(3, 2, figsize=(11, 8), layout="constrained")
        for column, (axis, (key, unit)) in enumerate(zip(axes.flat, SCALES.items())):
            axis.scatter(mouth_fr, metrics[:, index, column])
            for fr, value, case_id in zip(mouth_fr, metrics[:, index, column], case_ids):
                if np.isfinite(fr) and np.isfinite(value):
                    axis.annotate(str(case_id), (fr, value), xytext=(4, 4), textcoords="offset points")
            axis.set(xlabel="Peak mouth Fr", ylabel=label or unit, title=key)
        figures[f"G5_{quantity}"] = fig
    return figures`
};
