// Pinned Notebook functions. The vertical plot uses its calculated colorbar ticks.
const frNotebookPython = {
  vertical: String.raw`def list_output_files(case_dir, variable):
    prefix = variable + "."
    paths = {}
    for path in (case_dir / variable).glob(prefix + "*"):
        stamp = path.name[len(prefix):]
        # 生バイナリ出力のみ（npy等の派生ファイルは除く）
        if path.is_file() and stamp and stamp[0].isdigit() and all(
            c.isdigit() or c == "_" for c in stamp
        ):
            paths[stamp] = path
    if not paths:
        raise FileNotFoundError(f"{case_dir / variable}: 出力がありません")
    return paths

def read_cross_section(path, dtype, shape, x_idx):
    expected_size = int(np.prod(shape)) * np.dtype(dtype).itemsize
    if path.stat().st_size != expected_size:
        raise ValueError(
            f"ファイルサイズが不一致: {path.name}; "
            f"expected={expected_size}, actual={path.stat().st_size}"
        )
    field = np.memmap(path, dtype=dtype, mode="r", shape=shape)
    # 全三次元場を配列にせず、この断面だけをコピー
    cross = np.array(field[:, :, x_idx], dtype=np.float64, copy=True)
    del field
    return cross

def make_z_coordinates(case_dir, nz):
    if KINACO_PYTHON_DIR and KINACO_PYTHON_DIR not in sys.path:
        sys.path.append(KINACO_PYTHON_DIR)

    run = kinaco.Run(str(case_dir / "RUNINFO"))
    base_dz = np.asarray(run.delta_z, dtype=np.float64).reshape(-1)
    if base_dz.size == 1:
        base_dz = np.full(nz, base_dz.item())
    if base_dz.size != nz:
        raise ValueError("run.delta_zの要素数がnzと一致しません")

    # METRIC_Zを使わないケースでは倍率1
    metric_path = case_dir / "METRIC_Z"
    metric_z = (
        np.fromfile(metric_path, dtype=">f8")
        if metric_path.exists() else np.ones(nz)
    )
    if metric_z.size != nz:
        raise ValueError("METRIC_Zの要素数がnzと一致しません")

    cell_dz = base_dz * metric_z
    if not np.all(np.isfinite(cell_dz) & (cell_dz > 0)):
        raise ValueError("実セル厚に非有限値または0以下の値があります")

    z_edges = np.r_[0.0, np.cumsum(cell_dz)]
    z_edges -= z_edges[-1]
    z_center = (z_edges[:-1] + z_edges[1:]) / 2
    z_grad = (z_center[:-1] + z_center[1:]) / 2
    return z_edges, z_center, z_grad

def compute_case_flux(case_number, case_dir, array_dir):
    if not 0 <= x_idx < nx:
        raise ValueError("x_idxが範囲外です")

    # 一覧だけを取得（この段階ではS・DIFFT本体は読まない）
    s_files = list_output_files(case_dir, "S")
    k_files = list_output_files(case_dir, "DIFFT")
    if s_files.keys() != k_files.keys():
        raise ValueError(
            "SとDIFFTの時刻が一致しません。\n"
            f"DIFFTにない時刻: {sorted(s_files.keys() - k_files.keys())[:5]}\n"
            f"Sにない時刻: {sorted(k_files.keys() - s_files.keys())[:5]}"
        )
    stamps = sorted(s_files)[TIME_SELECTION]
    if not stamps:
        raise ValueError("処理対象の時刻がありません")

    # 計算に必要になった座標と固定マスクを、ここで初めて読む
    z_edges, z_center, z_grad = make_z_coordinates(case_dir, nz)
    wet = read_cross_section(
        case_dir / "TOPOMASK", np.int8, (nz, ny, nx), x_idx
    ) != 0
    array_dir.mkdir(parents=True, exist_ok=True)

    np.savez(result_path(array_dir / "coordinates.npz", case_number),
        z_edges=z_edges, z_center=z_center, z_grad=z_grad, x_idx=x_idx,
    )

    for i, stamp in enumerate(stamps):
        # この時刻の計算直前に必要な断面だけを読む
        S_cross = read_cross_section(
            s_files[stamp], ">f4", (nz, ny, nx), x_idx
        )
        K_cross = read_cross_section(
            k_files[stamp], ">f4", (nz, ny, nx), x_idx
        )

        F_z = calculate_flux(S_cross, K_cross, wet, z_center, z_grad)
        np.save(result_path(array_dir / f"F_z_x_{x_idx}.{stamp}.npy", case_number), F_z)

        # 次の時刻へ進む前に、この時刻のデータを解放
        del S_cross, K_cross, F_z
        if i == 0 or (i + 1) % 20 == 0 or i + 1 == len(stamps):
            print(f"保存完了: {i + 1}/{len(stamps)}  時刻={stamp}")

    # 今回処理した時刻を記録（古い出力をGIFへ混ぜないため）
    np.save(result_path(array_dir / "processed_times.npy", case_number), np.asarray(stamps))
    print(f"保存先: {array_dir}")

def plot_case_flux(case_number, case_dir, output_dir):
    array_dir = output_dir / "npy"
    frame_dir = output_dir / "flames" / "FLUX" / f"F_z_x_{x_idx}"
    gif_path = result_path(output_dir / "gif" / f"F_z_x_{x_idx}.gif", case_number)

    if not (0 < LINEAR_THRESHOLD < FLUX_LIMIT):
        raise ValueError("0 < LINEAR_THRESHOLD < FLUX_LIMIT にしてください")
    if FPS <= 0:
        raise ValueError("FPSは正の値にしてください")

    # 時刻一覧に合わせ、ケース番号付きの配列か従来名の配列をまとめて読む。
    time_list_path = array_dir / "processed_times.npy"
    saved_time_list = existing_result_path(time_list_path, case_number)
    use_tagged_arrays = saved_time_list == result_path(time_list_path, case_number)


    def saved_array(name):
        path = array_dir / name
        return result_path(path, case_number) if use_tagged_arrays else path


    plot_stamps = np.load(saved_time_list, allow_pickle=False)
    if plot_stamps.size == 0:
        raise ValueError("描画対象の時刻がありません")
    with np.load(saved_array("coordinates.npz"), allow_pickle=False) as coords:
        plot_z_grad = coords["z_grad"].copy()
        plot_z_edges = coords["z_edges"].copy()
        if int(coords["x_idx"]) != x_idx:
            raise ValueError("保存された断面位置とx_idxが一致しません")

    # y座標が必要になったので、ここでRUNINFO・METRIC_Yを読む
    if KINACO_PYTHON_DIR and KINACO_PYTHON_DIR not in sys.path:
        sys.path.append(KINACO_PYTHON_DIR)
    plot_run = kinaco.Run(str(case_dir / "RUNINFO"))
    base_dy = np.asarray(plot_run.delta_y, dtype=np.float64).reshape(-1)
    if base_dy.size == 1:
        base_dy = np.full(ny, base_dy.item())
    metric_y_path = case_dir / "METRIC_Y"
    metric_y = (
        np.fromfile(metric_y_path, dtype=">f8")
        if metric_y_path.exists() else np.ones(ny)
    )
    if base_dy.size != ny or metric_y.size != ny:
        raise ValueError("y方向の格子情報の要素数がnyと一致しません")
    cell_dy = base_dy * metric_y
    if not np.all(np.isfinite(cell_dy) & (cell_dy > 0)):
        raise ValueError("y方向の実格子幅に異常があります")
    y_edges = np.r_[0.0, np.cumsum(cell_dy)]
    y_center = (y_edges[:-1] + y_edges[1:]) / 2

    frame_dir.mkdir(parents=True, exist_ok=True)
    gif_path.parent.mkdir(parents=True, exist_ok=True)

    # 全時刻に共通のカラースケール
    positive_levels = np.geomspace(LINEAR_THRESHOLD, FLUX_LIMIT, 80)
    levels = np.r_[-positive_levels[::-1], 0.0, positive_levels]
    norm = SymLogNorm(
        linthresh=LINEAR_THRESHOLD, linscale=1,
        vmin=-FLUX_LIMIT, vmax=FLUX_LIMIT, base=10,
    )

    tick_positive = 10.0 ** np.arange(
        np.ceil(np.log10(LINEAR_THRESHOLD)),
        np.floor(np.log10(FLUX_LIMIT)) + 1,
    )
    colorbar_ticks = np.r_[-tick_positive[::-1], 0.0, tick_positive]

    # GIF-PILへフレームを順に追加。durationの単位は秒
    with imageio.get_writer(
        str(gif_path), format="GIF-PIL", mode="I",
        duration=1.0 / FPS, loop=0,
    ) as writer:
        for i, stamp in enumerate(plot_stamps):
            flux_path = saved_array(f"F_z_x_{x_idx}.{stamp}.npy")
            # この時刻の描画直前に初めてフラックスを読む
            flux = np.load(flux_path, allow_pickle=False)
            expected_shape = (len(plot_z_grad), len(y_center))
            if flux.shape != expected_shape:
                raise ValueError(f"{flux_path.name}: shapeが{expected_shape}ではありません")

            fig, ax = plt.subplots(figsize=FIGSIZE, dpi=DPI)
            try:
                ax.set_facecolor("lightgray")
                if np.any(np.isfinite(flux)):
                    contour = ax.contourf(
                        y_center, plot_z_grad, np.ma.masked_invalid(flux),
                        levels=levels, norm=norm, cmap="RdBu_r",
                        extend="both", corner_mask=False,
                    )
                else:
                    # 全点無効の時刻も、同じ色範囲のカラーバーを表示
                    contour = plt.cm.ScalarMappable(norm=norm, cmap="RdBu_r")
                    ax.text(
                        0.5, 0.5, "No finite flux data",
                        transform=ax.transAxes, ha="center", va="center",
                    )
                fig.colorbar(
                    contour, ax=ax, ticks=colorbar_ticks,
                    format=FuncFormatter(
                        lambda value, pos: "0" if value == 0 else f"{value:.0e}"
                    ),
                    label=r"Vertical salt flux [psu m s$^{-1}$]",
                )
                ax.set(
                    title=f"Vertical diffusive salt flux | x index={x_idx} | {stamp}",
                    xlabel="Y (offshore) [m]", ylabel="Z [m]",
                    xlim=(y_edges[0], y_edges[-1]),
                    ylim=(plot_z_edges[0], plot_z_edges[-1]),
                )
                fig.tight_layout()
                # 全フレームの画像寸法をそろえるためbbox_inches='tight'は使わない
                fig.savefig(result_path(frame_dir / f"F_z_x_{x_idx}.{stamp}.png", case_number), dpi=DPI)
                fig.canvas.draw()
                rgb = np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()
                writer.append_data(rgb)
                del rgb
            finally:
                plt.close(fig)
            del flux
            if i == 0 or (i + 1) % 20 == 0 or i + 1 == len(plot_stamps):
                print(f"描画完了: {i + 1}/{len(plot_stamps)}  時刻={stamp}")

    print(f"PNG保存先: {frame_dir}")
    print(f"GIF保存先: {gif_path}")
`,

  freshwater: String.raw`def demo_case(scale, reference):
    """Manufactured finite-volume data with a pulse and downward freshwater diffusion."""
    nz, ny, nx = 3, 4, 6
    layout = physical_layout((ny, nx), 100., 100., x_cuts_m=(200., 400.),
                             y_cuts_m=(100., 300.), river_x_m=(200., 400.))
    times = (0, 600, 1500, 2400, 3600)
    pulses = (0., 6., 12., 3., 0.)
    entries = [OutputTime(f"0000000_{t // 3600:02d}{t // 60 % 60:02d}00", t) for t in times]
    z = np.array([-6., -4., -2., 0.])
    wet = np.ones((nz, ny, nx), dtype=bool)
    area = 10_000.
    face_area = 200.
    fraction = np.broadcast_to(np.array([-.002, .05, .14])[:, None, None], wet.shape)
    volume = fraction * (2. * area)
    prior_tendency = None
    snapshots = []
    for index, strength in enumerate(pulses):
        inflow = 8. + scale * strength
        qx = np.zeros((nz, ny, nx+1))
        qx[-1] = np.linspace(0., .10 * inflow / ny, nx+1)
        qy = np.zeros((nz, ny+1, nx))
        qy[-1, :, 2:4] = np.linspace(inflow/2, .5 * inflow/2, ny+1)[:, None]
        vertical_adv = .003 * area * (1 - 30. / reference) / 10.
        vertical_diff = -.0002 * area / reference
        qz = np.zeros((nz+1, ny, nx))
        qz[-2] = vertical_adv + vertical_diff
        tendency = -(np.diff(qx, axis=2) + np.diff(qy, axis=1) + np.diff(qz, axis=0))
        if index:
            volume += (times[index] - times[index-1]) * (prior_tendency + tendency) / 2.
        prior_tendency = tendency
        fields = {
            "bounds": np.array(layout.bounds), "sampling": np.array("instantaneous"),
            "geometry_basis": np.array("reference"), "depth_m": np.array(2.),
            "wet_z": wet[-1], "area_z": np.full((ny, nx), area),
            "velocity_z": np.full((ny, nx), .0003), "salinity_z": np.full((ny, nx), 30.),
            "salt_diffusion_z": np.full((ny, nx), .0002),
        }
        for axis, q in (("x", qx), ("y", qy)):
            water = np.zeros_like(q)
            if axis == "y":
                water[-1, :, 2:4] = inflow / (2 * (1 - 20. / reference))
            fields[f"wet_{axis}"] = np.ones(q.shape, dtype=bool)
            fields[f"area_{axis}"] = np.full(q.shape, face_area)
            fields[f"water_transport_{axis}"] = water
            fields[f"salt_transport_{axis}"] = reference * (water - q)
            fraction = np.zeros_like(q)
            fraction[-1] = 1.
            fields[f"upper_fraction_{axis}"] = fraction
        # In the demo the south inflow has the prescribed 20 psu endmember.
        snapshots.append((entries[index], reference * (1 - volume / (2. * area)), wet, fields))
    return layout, z, area, snapshots

def values(rows, key):
    return np.asarray([row.get(key, np.nan) for row in rows], dtype=float)

def map_plot(axis, layout, h, title, limit=None):
    if limit is None:
        finite = np.abs(h[np.isfinite(h)])
        limit = max(float(finite.max()), 1e-12) if finite.size else 1.
    image = axis.pcolormesh(layout.x_edges_m / 1000, layout.y_edges_m / 1000, h,
                            cmap="RdBu", vmin=-limit, vmax=limit, shading="flat")
    for cut in layout.x_cuts[1:-1]:
        axis.axvline(layout.x_edges_m[cut] / 1000, color="#393939", linewidth=.8, linestyle="--")
    for cut in layout.y_cuts[1:-1]:
        axis.axhline(layout.y_edges_m[cut] / 1000, color="#393939", linewidth=.8, linestyle="--")
    if layout.river is not None:
        left, right = layout.river.start, layout.river.stop
        axis.hlines(layout.y_edges_m[0] / 1000, layout.x_edges_m[left] / 1000,
                    layout.x_edges_m[right] / 1000, color="#fd9f25", linewidth=4, clip_on=False)
    axis.set(xlabel="Alongshore x [km]", ylabel="Offshore y [km]", title=title, aspect="equal",
             xlim=layout.x_edges_m[[0, -1]] / 1000, ylim=layout.y_edges_m[[0, -1]] / 1000)
    return image

def style_time(axes):
    for axis in axes:
        axis.grid(alpha=.22)
        axis.axhline(0, color=".6", linewidth=.7)
    axes[-1].set_xlabel("Elapsed time [h]")

def plot_case(layout, history, accum, thickness, representative, limit):
    figures = {}
    hours = values(history, "seconds") / 3600

    fig, axis = plt.subplots(figsize=(9, 4), layout="constrained")
    for key, label in (
        ("river_in_m3", "Mouth input"), ("storage_change_m3", "Storage change"),
        ("west_out_m3", "West"), ("east_out_m3", "East"),
        ("south_rest_out_m3", "South other"), ("north_out_m3", "North"),
        ("surface_in_m3", "Surface supply"), ("residual_m3", "Residual"),
    ):
        data = values(accum, key)
        if key in ("storage_change_m3", "residual_m3") or np.isfinite(data[1:]).any():
            axis.plot(hours, data, label=label, linewidth=2 if "residual" in key else 1.4,
                      linestyle=":" if "residual" in key else "-")
    axis.set(ylabel="Cumulative freshwater [m³]", title=f"Whole-column budget · {representative}")
    axis.legend(ncol=3, fontsize=8)
    style_time([axis])
    figures["01_cumulative_budget"] = fig

    fig, axes = plt.subplots(2, 2, figsize=(11, 7), sharex=True, layout="constrained")
    for index, (axis_name, cuts, edges, heading) in enumerate((
        ("y", layout.y_cuts, layout.y_edges_m, "Offshore"),
        ("x", layout.x_cuts, layout.x_edges_m, "Alongshore"),
    )):
        a, b = axes[:, index]
        for k, (start, stop) in enumerate(zip(cuts[:-1], cuts[1:]), start=1):
            a.plot(hours, values(history, f"{axis_name}_zone_{k}_fw_m3"),
                   label=f"{edges[start]:g}–{edges[stop]:g} m")
        for k, face in enumerate(cuts[1:-1], start=1):
            b.plot(hours, values(history, f"cross_{axis_name}_{k}"),
                   label=f"{axis_name} = {edges[face]:g} m")
        a.set(title=f"{heading} zones", ylabel="Freshwater volume [m³]")
        b.set(ylabel="Section flux, axis-positive [m³/s]")
        if b.lines:
            b.legend(fontsize=8)
        a.legend(fontsize=8)
        style_time([a, b])
    figures["02_zone_routes"] = fig

    fig, axis = plt.subplots(figsize=(8, 5), layout="constrained")
    image = map_plot(axis, layout, thickness,
                     f"{representative} · {history[-1]['stamp']}", limit=limit)
    fig.colorbar(image, ax=axis, label="Freshwater-equivalent thickness [m]")
    figures["03_freshwater_thickness"] = fig

    if depth is not None:
        fig, axes = plt.subplots(3, 1, figsize=(9, 7), sharex=True, layout="constrained")
        axes[0].plot(hours, values(history, "upper_fw_m3"), label="Above")
        axes[0].plot(hours, values(history, "lower_fw_m3"), label="Below")
        for key, label in (("vertical_adv_up", "Advection"), ("vertical_diff_up", "Diffusion")):
            axes[1].plot(hours, values(history, key), label=label)
            axes[2].plot(hours, values(accum, f"{key}_m3"), label=label)
        axes[0].set(ylabel="Freshwater volume [m³]", title=f"Fixed depth · z = {-depth:g} m")
        axes[1].set_ylabel("Upward flux [m³/s]")
        axes[2].set_ylabel("Cumulative upward [m³]")
        for axis in axes:
            axis.legend()
        style_time(axes)
        figures["04_fixed_depth"] = fig

    return figures

def plot_classes(history, representative, differences):
    hours = values(history, "seconds") / 3600
    plot_count = 2 if differences else 1
    fig, axs = plt.subplots(plot_count, 1, figsize=(10, 3.6*plot_count), squeeze=False,
                            layout="constrained")
    axes = axs[:, 0]
    boundaries = [-np.inf, *SALINITY_EDGES, np.inf]
    for index, (low, high) in enumerate(zip(boundaries[:-1], boundaries[1:]), start=1):
        if not np.isfinite([low, high]).any():
            label = "All finite S"
        elif np.isneginf(low):
            label = f"S < {high:g}"
        elif np.isposinf(high):
            label = f"S ≥ {low:g}"
        else:
            label = f"{low:g} ≤ S < {high:g}"
        axes[0].plot(hours, values(history, f"band_{index}_fw_m3"), label=label)
    axes[0].set(title=f"Salinity classes · {representative}", ylabel="Freshwater [m³]", xlabel="Elapsed [h]")
    axes[0].legend()
    if differences:
        width = .8 / 7
        x = np.arange(len(differences))
        for index, (term, label) in enumerate((
            ("river_in", "Mouth"), ("storage_change", "Storage"), ("west_out", "West"),
            ("east_out", "East"), ("south_rest_out", "South other"),
            ("north_out", "North"), ("residual", "Residual"),
        )):
            axes[1].bar(x + (index - 3)*width, values(differences, f"delta_{term}_m3"),
                        width, label=label)
        axes[1].set_xticks(x, [f"{row['case']}\n{row['event']}" for row in differences])
        axes[1].set(title="Pulse minus steady inflow control", ylabel="Event difference [m³]")
        axes[1].axhline(0, color=".6", linewidth=.7)
        axes[1].legend(ncol=4, fontsize=8)
    return fig

def write_records(path, rows):
    if rows:
        keys = list(dict.fromkeys(key for row in rows for key in row))
        with path.open("w", encoding="utf-8", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=keys)
            writer.writeheader()
            writer.writerows(rows)

def save_settings(directory, tag, case_metadata):
    conditions = {
        "demo": DEMO, "series": series_name, "cases": case_metadata,
        "events_seconds_from_run_start": events,
        "time_selection": [TIME_SELECTION.start, TIME_SELECTION.stop, TIME_SELECTION.step],
        "s_ref_psu": S_REF, "salinity_edges_psu": SALINITY_EDGES, "fixed_depth_m": depth,
        "geometry_basis": geometry_basis, "surface_mode": surface_mode,
        "model_version": "synthetic" if DEMO else MODEL_VERSION,
        "auxiliary_provenance": "manufactured conservative snapshots" if DEMO else AUX_PROVENANCE,
        "control_notes": "same geometry, same initial field and steady basal influx" if DEMO else CONTROL_NOTES,
        "pre_pulse_end_s": PRE_PULSE_END_S, "offshore_distances_m": OFFSHORE_DISTANCES_M,
        "use_mouth_layout": USE_MOUTH_LAYOUT,
        "minimum_extra_inflow_m3": min_inflow, "sensitivity_stride": SENSITIVITY_STRIDE,
        "time_sampling": "instantaneous; signed trapezoidal integral",
    }
    analysis_result_path(directory, "settings.json", tag).write_text(
        json.dumps(conditions, ensure_ascii=False, indent=2, default=str) + "\n",
        encoding="utf-8",
    )

def prepare_output(label=None):
    if explicit_output is not None:
        return explicit_output
    if condition is None:
        return None
    root = series_dir if label is None else metadata[label]["runinfo"]["case_dir"]
    output = analysis_result_dir(root, "freshwater_transport", condition)
    output.mkdir(parents=True, exist_ok=False)
    return output

def save_case(output, label, region, history, accum, case_summary, thickness):
    number = metadata[label]["case_number"]
    write_records(analysis_result_path(output, f"{label}_history.csv", number), history)
    write_records(analysis_result_path(output, f"{label}_cumulative.csv", number), accum)
    write_records(analysis_result_path(output, "events.csv", number), case_summary)
    np.savez_compressed(
        analysis_result_path(output, f"{label}_last_map.npz", number),
        h_fw_m=thickness, x_edges_m=region.x_edges_m, y_edges_m=region.y_edges_m,
        stamp=history[-1]["stamp"],
    )
    metadata[label].update(
        result_directory=output,
        x_edges_m=region.x_edges_m.tolist(),
        y_edges_m=region.y_edges_m.tolist(),
        x_cuts_m=region.x_edges_m[list(region.x_cuts[1:-1])].tolist(),
        y_cuts_m=region.y_edges_m[list(region.y_cuts[1:-1])].tolist(),
        river_x_m=None if region.river is None else [
            float(region.x_edges_m[i]) for i in (region.river.start, region.river.stop)
        ],
    )
    save_settings(output, number, {label: metadata[label]})

def save_map_gif(output, region, representative, number, map_frames, limit):
    from io import BytesIO
    from PIL import Image

    def rendered_frames():
        for stamp, h in map_frames:
            fig, axis = plt.subplots(figsize=(8, 5), layout="constrained")
            try:
                image = map_plot(axis, region, h, f"{representative} · {stamp}", limit=limit)
                fig.colorbar(image, ax=axis, label="Freshwater-equivalent thickness [m]")
                with BytesIO() as buffer:
                    fig.savefig(buffer, format="png", dpi=90)
                    buffer.seek(0)
                    with Image.open(buffer) as frame:
                        indexed = frame.convert("P", palette=Image.Palette.ADAPTIVE)
            finally:
                plt.close(fig)
            yield indexed

    gif_path = analysis_result_path(output, "freshwater_thickness.gif", number)
    frames = rendered_frames()
    with next(frames) as first:
        first.save(gif_path, save_all=True, append_images=frames, duration=200, loop=0)

def summarize_case(label, history, gap):
    rows = []
    by_time = {row["seconds"]: row for row in history}
    for event, (start, end) in events.items():
        result = event_budget(history, start, end, gap, extra_rates=EXTRA_RATES)
        if depth is not None:
            adv = result["vertical_adv_up_m3"]
            diff = result["vertical_diff_up_m3"]
            for layer, direction in (("upper", -1), ("lower", 1)):
                delta = by_time[end][f"{layer}_fw_m3"] - by_time[start][f"{layer}_fw_m3"]
                result[f"{layer}_storage_change_m3"] = delta
                result[f"{layer}_residual_m3"] = (
                    delta + result[f"{layer}_lateral_out_m3"] + direction * (adv + diff)
                    - result[f"{layer}_surface_in_m3"]
                )
        if SENSITIVITY_STRIDE > 1 and np.isfinite(result["max_abs_residual_m3"]):
            selected = [row for row in history if start <= row["seconds"] <= end]
            coarse = selected[::SENSITIVITY_STRIDE]
            if coarse[-1] is not selected[-1]:
                coarse.append(selected[-1])
            if len(coarse) < len(selected):
                check = event_budget(coarse, start, end, gap * SENSITIVITY_STRIDE)
                result["thinned_residual_m3"] = check["residual_m3"]
                result["thinned_river_in_m3"] = check["river_in_m3"]
        rows.append(dict(case=label, event=event, **result))
    return rows

def mixing_inputs(label, layout):
    if DEMO:
        return None, None
    _, dataset = datasets[label]
    ix = np.rint(layout.x_edges_m[[0, -1]] / dataset.config.delta_x
                 - ORIGIN_M[0] / dataset.config.delta_x).astype(int)
    iy = np.rint(layout.y_edges_m[[0, -1]] / dataset.config.delta_y
                 - ORIGIN_M[1] / dataset.config.delta_y).astype(int)
    zones = None
    if MIXING_DISTANCE_CUTS_M:
        import f90nml
        if (not np.isfinite(MIXING_DISTANCE_CUTS_M).all()
                or any(cut <= 0 for cut in MIXING_DISTANCE_CUTS_M)
                or np.any(np.diff(MIXING_DISTANCE_CUTS_M) <= 0)):
            raise ValueError("MIXING_DISTANCE_CUTS_M must be positive and increasing")
        cfg = dataset.config
        nz, _, nx = cfg.shape_zyx
        south = configured_boundary_salinity(cfg, f90nml.read(cfg.runinfo_path), "SOUTH", (nz, nx))
        mouth = detect_mouth(dataset.read_wet_mask(), south, mouth_y=MOUTH_Y,
                             river_salinity=RIVER_SALINITY)
        origin = (cfg.delta_x*(.5*(mouth.x.start+mouth.x.stop)-ix[0]),
                  cfg.delta_y*(mouth.y-iy[0]))
        zones = layer_distance_zones((iy[1]-iy[0], ix[1]-ix[0]), cfg.delta_x, cfg.delta_y,
                                     origin, MIXING_DISTANCE_CUTS_M)
    return (lambda stamp: dataset.read_field("DIFFT", stamp)[:, iy[0]:iy[1], ix[0]:ix[1]]), zones

def plot_band_mixing(history, label):
    hours = values(history, "seconds")/3600.
    bounds = [-np.inf, *SALINITY_EDGES, np.inf]
    names = [f"{low:g}–{high:g}" for low, high in zip(bounds, bounds[1:])]
    fig, axes = plt.subplots(2, 1, figsize=(9, 6), layout="constrained", sharex=True)
    for axis, key, unit in ((axes[0], "band_{}_fw_m3", "Freshwater [m³]"),
                            (axes[1], "mixing_band_{}", "Dissipation [psu² m³/s]")):
        matrix = np.array([values(history, key.format(i)) for i in range(len(names))])
        mesh = axis.pcolormesh(hours, np.arange(len(names)), matrix, shading="nearest")
        axis.set_yticks(np.arange(len(names)), names)
        axis.set_ylabel("Salinity band [psu]")
        fig.colorbar(mesh, ax=axis, label=unit)
    axes[-1].set_xlabel("Elapsed [h]")
    fig.suptitle(label)
    return fig

def process_case(label, settings):
    layout, z_edges, area, gap, read_samples = settings
    output = prepare_output(label)
    map_frames = []
    history = []
    if DO_VERTICAL_MIXING:
        read_diffusivity, mixing_zones = mixing_inputs(label, layout)
    for entry, salt, wet, auxiliary in read_samples():
        row, thickness = diagnose_snapshot(
            salt, wet, z_edges, area, layout, S_REF, geometry_basis=geometry_basis,
            surface_mode=surface_mode, auxiliary=auxiliary, depth_m=depth,
            salinity_edges=SALINITY_EDGES,
        )
        if DO_VERTICAL_MIXING:
            diffusivity = np.full_like(salt, .002, dtype=float) if DEMO else read_diffusivity(entry.stamp)
            row.update(mixing_snapshot(
                salt, diffusivity, wet, z_edges, area, SALINITY_EDGES, target=MIXING_TARGET,
                depth_m=depth, distance_zones=mixing_zones, n_zones=len(MIXING_DISTANCE_CUTS_M)+1,
            ))
        history.append(dict(stamp=entry.stamp, seconds=entry.seconds, **row))
        if label == representative:
            map_frames.append((entry.stamp, thickness.astype(np.float32)))
    print(f"{label} 計算完了（{len(history)}時刻）")
    accum = cumulative_budget(history, gap, extra_rates=EXTRA_RATES)
    case_summary = summarize_case(label, history, gap)
    if output is not None:
        if DO_VERTICAL_MIXING:
            metadata[label]["mixing_assumptions"] = {
                "diffusivity": "DIFFT at tracer centers", "z_edges": "fixed reference",
                "target_psu": MIXING_TARGET, "distance_cuts_m": MIXING_DISTANCE_CUTS_M,
            }
            number = metadata[label]["case_number"]
            write_records(analysis_result_path(output, "mixing_cumulative.csv", number),
                          cumulative_mixing(history, gap))
        save_case(output, label, layout, history, accum, case_summary, thickness)
    plot_data = (layout, history, accum, thickness, map_frames) if label == representative else None
    if output is not None:
        print(f"{label} 保存完了: {output}")
    return history, case_summary, output, plot_data

def thickness_limit(map_frames):
    return max(1e-12, max(float(np.max(np.abs(h), initial=0., where=np.isfinite(h)))
                          for _, h in map_frames))

`,

  salinity: String.raw`def demo_inputs(case_number):
    times = np.array([0, 100, 240, 360])
    stamps = tuple(f"0000000_{t // 3600:02d}{t // 60 % 60:02d}{t % 60:02d}" for t in times)
    edges = np.arange(-4., 1.)
    wet = np.ones((4, 4, 4), dtype=bool)
    dz = 1.
    dx, dy = 10., 20.
    scaling = 1e-4 * case_number
    region = Region(1, 3, 1, 3)
    _, _, core = region.with_halo(*wet.shape[1:])

    def read_salinity(stamp):
        t = times[stamps.index(stamp)]
        profile = np.array([35. - scaling * t, 33., 31., 30.])
        return np.broadcast_to(profile[:, None, None], wet.shape), wet

    def read_transport(stamp):
        diffusion = 0.001 * case_number
        # 2×2 cells. Flux densities integrate to (scaling × area) for
        # the full column and (diffusion × area) for the plume.
        data = {}
        for side in ("west", "east", "south", "north"):
            data[f"salt_flux_{side}"] = np.zeros((4, 2))
            data[f"wet_{side}"] = np.ones((4, 2), dtype=bool)
            data[f"base_{side}"] = np.full(2, -2.)
        east = data["salt_flux_east"]
        east[0] = (scaling - diffusion) * 2 * dx / dz
        east[2] = diffusion * 2 * dx / dz
        data.update(
            u=np.zeros(wet.shape), v=np.zeros(wet.shape), w=np.zeros(wet.shape),
            fz=np.full((3, 4, 4), diffusion), z_flux=np.array([-3., -2., -1.]),
        )
        return data

    return (stamps, times, read_salinity, edges, dx, dy, core, read_transport), region

def save_settings(directory, tag, case_metadata):
    settings = {
        "demo": DEMO, "series": series_name, "cases": case_metadata,
        "events_seconds_from_run_start": events, "plume_enabled": analyze_plume, "layer_targets": layer_targets,
        "layer_distance_cuts_m": LAYER_DISTANCE_CUTS_M, "layer_s_ref_psu": LAYER_S_REF,
        "target_psu": layer_targets[0], "time_selection": repr(TIME_SELECTION),
        "layer_raw_transport": LAYER_RAW_TRANSPORT,
        "layer_face_base_method": LAYER_FACE_BASE_METHOD,
        "layer_face_sides": FACE_SIDES if LAYER_RAW_TRANSPORT else None,
        "geometry": "fixed reference z, SSH omitted",
        "assumed_boundary_terms": "impermeable bed/surface, zero net diffusive flux there, zero horizontal diffusion",
        "sampling": "instantaneous; signed trapezoidal integration",
        "transport_provenance": "synthetic" if DEMO else TRANSPORT_PROVENANCE,
    }
    analysis_result_path(directory, "settings.json", tag).write_text(
        json.dumps(settings, default=str, ensure_ascii=False, indent=2) + "\n", encoding="utf-8",
    )

def prepare_output(label=None):
    if explicit_output is not None:
        return explicit_output
    if condition is None:
        return None
    root = series_dir if label is None else metadata[label]["runinfo"]["case_dir"]
    output = analysis_result_dir(root, "salinity_budget", condition)
    output.mkdir(parents=True, exist_ok=False)
    return output

`,

  transient: String.raw`def transient_output_dir(root, condition):
    if INCLUDE_LAYER_FROUDE:
        condition += f"_{SALINITY_RATIO_SOURCE}"
    return analysis_result_dir(root, "transient_response", condition)

def read_transient_summary(case_dir, number):
    folder = transient_output_dir(case_dir, f"S_{TARGET:g}_x_{X_INDEX}")
    path = result_path(folder / "npz" / "summary.npz", number)
    with np.load(path, allow_pickle=False) as saved:
        data = dict(saved)
    phase = None
    if "pulse_peak_s" in data and "pulse_width_s" in data:
        phase = (data["pulse_peak_s"].item(), data["pulse_width_s"].item())
    return folder, data, phase

`
};
