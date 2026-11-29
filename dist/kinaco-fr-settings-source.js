// Source extracts at frResearchRevision. The lesson runtime provides NumPy trapezoid.
const frSettingsPython = {
  pulse: String.raw`import numpy as np
Q_base = 360.0

Q_target = 1080.0

T_ref = 8.0

dt = 600.0

t_peak = 12.0

t_end = 24.0

hours = np.arange(146) * dt / 3600
V_target = (Q_target - Q_base) * T_ref * 3600
integrate = np.trapezoid

def make_gauss(L):

    gauss = np.exp(
        -np.pi * ((hours - t_peak) / L) ** 2
    )

    # 計算開始時と24時間以降を背景流に戻す
    gauss[hours >= t_end] = 0.0
    gauss[0] = 0.0

    return gauss

def calc_volume(A, L):

    gauss = make_gauss(L)

    Q_extra = Q_base * A * gauss

    return integrate(Q_extra, dx=dt)

def solve_L(A):

    L_theory = V_target / (
        Q_base * A * 3600
    )

    low = 0.001
    high = L_theory * 2

    if calc_volume(A, high) < V_target:
        raise ValueError(
            "入力時間が不足しています"
        )

    # 二分法による時間幅の補正
    for _ in range(100):

        mid = (low + high) / 2

        if calc_volume(A, mid) < V_target:
            low = mid
        else:
            high = mid

    return (low + high) / 2`,

  config: String.raw`from datetime import date
from pathlib import Path
import re
import f90nml

def seconds(value, *, duration=False):
    """Read KINACO relative timestamps, calendar timestamps, and duration units."""
    if value is None:
        return None
    if duration:
        unit = re.fullmatch(r"([0-9]+)([SMHD])", str(value), flags=re.I)
        if unit:
            return int(unit[1]) * {"S": 1, "M": 60, "H": 3600, "D": 86400}[unit[2].upper()]
    match = re.fullmatch(r"(\d{4})(\d{3})(?:_(\d{2})(\d{2})(\d{2}))?", str(value))
    if not match:
        raise ValueError(f"KINACO の日時を読めません: {value!r}")
    year, day, hour, minute, second = (int(item or 0) for item in match.groups())
    if hour >= 24 or minute >= 60 or second >= 60:
        raise ValueError(f"無効な時刻です: {value!r}")
    if year and not duration:
        if not 1 <= day <= (date(year, 12, 31).timetuple().tm_yday):
            raise ValueError(f"無効な通算日です: {value!r}")
        day += date(year, 1, 1).toordinal() - 1
    elif year:
        raise ValueError(f"期間は0000dddで指定してください: {value!r}")
    return ((day * 24 + hour) * 60 + minute) * 60 + second

def entries(namelist, key):
    groups = namelist.get(key, [])
    return groups if isinstance(groups, list) else [groups]

def field_list(group, key):
    value = group.get(key)
    return value if isinstance(value, list) else [value]

def filename(group):
    return next((value for value in field_list(group, "filename") if value), None)

def with_defaults(group, names):
    return {**dict.fromkeys(names), **group}`,

  inflow: String.raw`import numpy as np

def read_binary(path, size, precision=None):
    dtype = {4 * size: ">f4", 8 * size: ">f8"}.get(path.stat().st_size)
    required = {"SINGLE": ">f4", "DOUBLE": ">f8"}.get(str(precision).upper())
    if dtype is None or (required and dtype != required):
        raise ValueError(f"{path}: 要素数 {size} または精度 {precision} にサイズが合いません")
    data = np.fromfile(path, dtype=dtype).astype(float)
    if not np.isfinite(data).all():
        raise ValueError(f"{path}: NaN/Inf を含みます")
    return data

def face_area(geometry, grid_dir, case_dir):
    nx, ny, nz = (int(geometry[f"dim{axis}"]) for axis in "xyz")
    dz = np.broadcast_to(geometry["delta_z"], (nz,)).astype(float).copy()
    if geometry.get("metric_z"):
        dz *= read_binary(grid_dir / geometry["metric_z"], nz)
    # Fr_2 の DX はハローを含む >f8。全点一定なら並べ方によらず南端も同じ。
    dx_path = next((p for p in (case_dir / "DX", grid_dir / "DX") if p.is_file()), None)
    if dx_path is None:
        dx = np.broadcast_to(geometry["delta_x"], (nx,)).astype(float).copy()
        if geometry.get("metric_x"):
            dx *= read_binary(grid_dir / geometry["metric_x"], ny * nx).reshape(ny, nx)[0]
        source = "RUNINFO DELTA_X / METRIC_X" if geometry.get("metric_x") else "RUNINFO DELTA_X"
    elif dx_path.stat().st_size == 8 * nx:
        dx = read_binary(dx_path, nx, "DOUBLE")
        source = "DX (x)"
    elif dx_path.stat().st_size == 8 * nx * ny:
        dx = read_binary(dx_path, nx * ny, "DOUBLE").reshape(ny, nx)[0]
        source = "DX (y,x), y=0"
    else:
        values = read_binary(dx_path, dx_path.stat().st_size // 8, "DOUBLE")
        if not values.size or not np.all(values == values[0]):
            raise ValueError(f"{dx_path}: 非一様なハロー付きDXの南端位置は未確認です")
        dx = np.full(nx, values[0])
        source = "DX (一定、ハロー含む)"
    if not np.all(np.isfinite(dx) & (dx > 0)) or not np.all(np.isfinite(dz) & (dz > 0)):
        raise ValueError("DX と Δz は有限の正値である必要があります")
    return dz[:, None] * dx, source

def half_max_width(times, flows, background, peak):
    """Interpolate half-height crossings contiguous with the peak."""
    half = (flows[peak] + background) / 2
    left = np.flatnonzero(flows[:peak] <= half)
    right = np.flatnonzero(flows[peak + 1:] <= half)
    if flows[peak] <= background or not left.size or not right.size:
        return None
    lo, hi = int(left[-1]), int(peak + 1 + right[0])
    rise = np.interp(half, flows[lo:lo + 2], times[lo:lo + 2])
    fall = np.interp(half, flows[hi - 1:hi + 1][::-1], times[hi - 1:hi + 1][::-1])
    return float(fall - rise) / 3600

def inflow_metrics(blocks, checks, directory, area, constant, start, wave_speed):
    wet = constant > 0
    if not wet.any():
        raise ValueError("V_SOUTH に正の流入格子がありません")
    zi, xi = np.where(wet)
    weights = area[wet]
    section = float(weights.sum())
    base = float(constant[wet] @ weights)
    result = dict(inlet_cells=int(wet.sum()), x_0based=[int(xi.min()), int(xi.max())],
                  z_0based=[int(zi.min()), int(zi.max())], inlet_area_m2=section,
                  constant_q_m3_s=base)
    if not checks and len(blocks) == 1 and blocks[0].get("mode", "").upper() in {"CONST", "CONSTANT"}:
        return dict(result, inflow_status="定常", background_q_m3_s=base, peak_q_m3_s=base,
                    background_u_m_s=base / section, peak_u_m_s=base / section,
                    amplitude=0., extra_m3=0., background_fr=base / section / wave_speed,
                    peak_fr=base / section / wave_speed), []

    block, files = checks[0]
    interval = seconds(block.get("interval"), duration=True)
    if not interval or interval < 0:
        raise ValueError("LINEAR の INTERVAL に正の値を指定してください")
    t0 = seconds(block["start"]) - start
    times = t0 + np.arange(len(files)) * interval
    flows = np.empty(len(files))
    endpoints = {}
    for index, path in enumerate(files.values()):
        values = read_binary(path, area.size, block.get("precision")).reshape(area.shape)
        flows[index] = values[wet] @ weights
        if index in (0, len(files) - 1):
            endpoints[index] = values
    if flows[0] <= 0:
        raise ValueError("最初の系列ファイルの流量が正ではありません")
    peak = int(np.argmax(flows))
    fwhm = half_max_width(times, flows, flows[0], peak)
    width = fwhm / (2 * np.sqrt(np.log(2) / np.pi)) if fwhm is not None else None
    amplitude = float(flows[peak] / flows[0] - 1)
    excess = float(interval * np.sum((flows[:-1] + flows[1:]) / 2 - flows[0]))
    theory = float(3600 * flows[0] * amplitude * width) if width is not None else None
    result.update(inflow_status="系列解析済み", background_q_m3_s=float(flows[0]),
                  peak_q_m3_s=float(flows[peak]), background_u_m_s=float(flows[0] / section),
                  peak_u_m_s=float(flows[peak] / section), amplitude=amplitude,
                  peak_hour=float(times[peak]) / 3600, fwhm_h=fwhm, L_h=width,
                  sigma_h=width / float(np.sqrt(2 * np.pi)) if width is not None else None,
                  extra_m3=excess, theory_extra_m3=theory, extra_to_theory=excess / theory if theory else None,
                  background_fr=float(flows[0] / section / wave_speed),
                  peak_fr=float(flows[peak] / section / wave_speed))
    for name, index in (("first", 0), ("last", -1)):
        result[f"{name}_minus_constant_q_m3_s"] = float(flows[index] - base)
        result[f"{name}_minus_constant_q_fraction"] = float(flows[index] / base - 1)
        values = endpoints[index % len(files)]
        result[f"{name}_minus_background_q_m3_s"] = float(flows[index] - flows[0])
        result[f"{name}_minus_constant_max_abs_m_s"] = float(np.max(np.abs(values - constant)))
    result["last_matches_constant_exactly"] = bool(np.array_equal(endpoints[len(files) - 1], constant))
    result["switch_hour"] = (seconds(block["end"]) - start) / 3600 if block.get("end") else None
    if result["switch_hour"] is not None and times[0] <= result["switch_hour"] * 3600 <= times[-1]:
        switch_q = float(np.interp(result["switch_hour"] * 3600, times, flows))
        result["switch_minus_constant_q_m3_s"] = switch_q - base
    return result, [
        {"elapsed_h": int(t) / 3600, "u_m_s": float(q / section), "q_m3_s": float(q),
         "fr_estimate": float(q / section / wave_speed)}
        for t, q in zip(times, flows)
    ]`,

  particles: String.raw`from collections import Counter
import csv
import numpy as np

CATEGORY_FIELDS = (
    "category_code category_name integration fix_x fix_y fix_z disph dispv "
    "remove_surface remove_bottom buoyancy_coupling"
).split()

PARTICLE_INPUT_FIELDS = "filename mode rate rate_relative start end interval cyclic ignore_id".split()

def schedules(start, end, interval):
    if start is None or end is None or interval is None or interval <= 0 or end < start:
        return []
    return range(start, end + 1, interval)

def particle_csv(path):
    counts = Counter()
    limits = {}
    with path.open(encoding="utf-8-sig", newline="") as stream:
        for line, row in enumerate(csv.reader(stream), 1):
            if not row or not any(item.strip() for item in row):
                continue
            if row[0].strip().lower() == "id":
                continue
            if len(row) < 5:
                raise ValueError(f"{path}:{line}: ID,x,y,z,category の5列が必要です")
            coords = np.array(row[1:4], dtype=float)
            if not np.isfinite(coords).all():
                raise ValueError(f"{path}:{line}: 無効な粒子座標です")
            key = str(int(row[4]))
            counts[key] += 1
            lo, hi = limits.get(key, (coords, coords))
            limits[key] = (np.minimum(lo, coords), np.maximum(hi, coords))
    return dict(counts), {key: dict(zip(("x", "y", "z"), np.stack((lo, hi), axis=1).tolist()))
                          for key, (lo, hi) in limits.items()}

def particle_details(namelist, case_dir, first, last, flow, samples):
    config = [dict(group) for group in entries(namelist, "particles")]
    enabled = any(group.get("use_particles") is not False for group in config)
    categories = []
    output_times = []
    if enabled:
        group = next(group for group in config if group.get("use_particles") is not False)
        output_times = schedules(seconds(group.get("output_start")), seconds(group.get("output_end")),
                                 seconds(group.get("output_interval"), duration=True))
    output_count = sum(first <= t <= last for t in output_times) if output_times else None
    for group in entries(namelist, "particle_category"):
        item = with_defaults(group, CATEGORY_FIELDS)
        for name, size in (("property_name", 6), ("dispersion_sc", 3)):
            values = field_list(group, name)
            index = group.start_index.get(name, [1])[0]
            item.pop(name, None)
            for position in range(1, size + 1):
                offset = position - index
                item[f"{name}({position})"] = values[offset] if 0 <= offset < len(values) else None
        categories.append({key: "既定" if value is None else value for key, value in item.items()})

    inputs, releases = [], []
    sample_hours = [sample["elapsed_h"] for sample in samples]
    sample_flows = [sample["q_m3_s"] for sample in samples]
    totals = []
    for block in entries(namelist, "particle_input"):
        item = with_defaults(block, PARTICLE_INPUT_FIELDS)
        name = filename(block)
        path = case_dir / block.get("inputdir", ".") / name if name else None
        rows = None
        if path and path.is_file():
            try:
                counts, bounds = particle_csv(path)
                rows = sum(counts.values())
                item.update(csv_status="読込済み", counts_per_category=counts, coordinates_by_category=bounds,
                            csv_rows_per_release=rows)
            except ValueError as error:
                item["csv_status"] = f"読込エラー ({error})"
        else:
            item["csv_status"] = "未作成"
        burst = block.get("mode", "").upper() == "BURST"
        times = schedules(seconds(block.get("start")), seconds(block.get("end")),
                          seconds(block.get("interval"), duration=True)) if burst and enabled else []
        rate = field_list(block, "rate")
        total = None
        active_times = [t for t in times if first <= t <= last]
        if active_times and rows is not None and block.get("rate_relative") is True and rate == [1.0]:
            total = rows * len(active_times)
        totals.append(total)
        item.update(releases=len(active_times) if burst else None, particles_total=total,
                    output_bytes_upper=64 * total * output_count if total is not None and output_count is not None else None)
        inputs.append(item)
        for t in active_times:
            hour = (t - first) / 3600
            delta = hour - flow["peak_hour"] if flow.get("peak_hour") is not None else None
            q = flow.get("constant_q_m3_s") if flow.get("inflow_status") == "定常" else None
            switch = flow.get("switch_hour")
            if samples and switch is not None and hour >= switch:
                q = flow["constant_q_m3_s"]
            elif samples and samples[0]["elapsed_h"] <= hour <= samples[-1]["elapsed_h"]:
                q = float(np.interp(hour, sample_hours, sample_flows))
            releases.append(dict(input=len(inputs), elapsed_h=hour, from_peak_h=delta,
                                 xi=delta / flow["sigma_h"] if delta is not None and flow.get("sigma_h") else None,
                                 q_m3_s=q))
    releases.sort(key=lambda row: row["elapsed_h"])
    total = sum(totals) if totals and all(value is not None for value in totals) else None
    summary = dict(particle_status="設定あり" if enabled else "粒子設定なし／無効",
                   release_hours=[row["elapsed_h"] for row in releases],
                   release_xi=[row["xi"] for row in releases], particles_total=total,
                   particle_output_count=output_count,
                   particle_output_bytes_upper=64 * total * output_count if total is not None and output_count is not None else None)
    return summary, config, categories, inputs, releases`,

  report: String.raw`import csv
import json
from pathlib import Path
from tempfile import NamedTemporaryFile

FR_NOTE = (
    "Fr = U/√(g′H)。河口 y=19 の断面平均流速が入力流速とほぼ等しいと仮定した見積もりです。"
    "モデル出力の河口 Fr とは別に扱います。既定の g′=9.81×(35−20)/35 は塩分比による換算で、"
    "線形状態方程式（β=8e-4）の物理的な g′≈0.118 m/s² とは異なります。"
)

def encode(value):
    if isinstance(value, (list, dict)):
        return json.dumps(value, ensure_ascii=False)
    return value

def display(value):
    if value is None:
        return "—"
    if isinstance(value, float):
        return f"{value:.8g}"
    return str(encode(value)).replace("|", "\\|").replace("\n", "<br>")

def table(rows, fields):
    return "\n".join([
        "| " + " | ".join(fields) + " |",
        "| " + " | ".join("---" for _ in fields) + " |",
        *["| " + " | ".join(display(row.get(key)) for key in fields) + " |" for row in rows],
    ])

def case_markdown(summary):
    section_names = {"inflow_blocks": "流入の設定と照合", "particles": "粒子の設定",
                     "particle_categories": "粒子カテゴリー", "particle_inputs": "粒子入力",
                     "release_details": "BURST 投入時刻"}
    metadata = [dict(item=key, value=value) for key, value in summary.items()
                if key not in section_names and key != "fr_note"]
    sections = [f"# Fr_2 / {summary['case']}", FR_NOTE, table(metadata, ("item", "value")),
                "背景流速・流量は最初の系列ファイルの値です。定常断面との差は個別に表示します。"
                "L と σ は入力流量の半値全幅をガウス式に換算した推定です。",
                "粒子 CSV の座標は格子相対座標です。投入数は相対率 1 の BURST を対象とし、"
                "容量は投入した全粒子が全出力回に残ると仮定した上限です（64 byte/粒子/回）。"]
    for key, title in section_names.items():
        rows = summary[key]
        sections.append(f"## {title}")
        if key == "release_details":
            sections.append(table(rows, ("input", "elapsed_h", "from_peak_h", "xi", "q_m3_s")) if rows else "該当なし")
            continue
        if not rows:
            sections.append("該当なし")
        for index, row in enumerate(rows, 1):
            sections.append(f"### {index}\n\n" + table(
                [{"item": name, "value": value}
                 for name, value in row.items()], ("item", "value")))
    return "\n\n".join(sections) + "\n"

def write_report(path, *, markdown=None, rows=None, fields=None):
    # Replace only the report pathname. Even a symlink/hardlink named like a
    # report cannot cause its target to be overwritten.
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(dir=path.parent, mode="w", encoding="utf-8", newline="", delete=False) as stream:
        temp = Path(stream.name)
        try:
            if markdown is not None:
                stream.write(markdown)
            else:
                writer = csv.DictWriter(stream, fieldnames=fields, extrasaction="ignore")
                writer.writeheader()
                for row in rows:
                    writer.writerow({key: encode(row.get(key)) for key in fields})
            stream.close()
            temp.replace(path)
        finally:
            temp.unlink(missing_ok=True)`
};
