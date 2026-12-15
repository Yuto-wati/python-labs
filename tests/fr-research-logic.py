"""Compare the browser exercises with a local checkout of the published research revision."""

import argparse
import io
import json
import math
import subprocess
import sys
from contextlib import redirect_stdout
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]


def lesson_answers():
    # Read the authored solutions through the app's lesson registration.
    script = """
const fs = require('node:fs'), vm = require('node:vm');
const rows = {};
const context = vm.createContext({
  kinacoFr: [],
  kinacoLesson(chapter, id, title, objective, explanation, reasoning, exercise, hint, data) {
    rows[id] = data;
  }
});
vm.runInContext(fs.readFileSync('dist/kinaco-fr-research-logic.js', 'utf8'), context);
process.stdout.write(JSON.stringify(rows));
"""
    source = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    answers = {}
    for name, lesson in json.loads(source).items():
        scope = {}
        with redirect_stdout(io.StringIO()) as output:
            exec(compile(lesson["solution"], name, "exec"), scope)
            exec(compile(lesson["checks"], name + " checks", "exec"), scope)
        assert output.getvalue().rstrip() == lesson["expected"], (name, output.getvalue())
        answers[name.removeprefix("fr-step-").removeprefix("fr-research-")] = scope
    return answers


def double(value):
    if value < 0:
        raise ValueError("欠測")
    return 2 * value


def compare_intermediate(solutions):
    from plume.fr_paths import saved_result_path
    from plume.intermediate import describe_run, publish_intermediate, reuse_intermediate, verify_intermediate

    with TemporaryDirectory() as temp:
        folder = Path(temp) / "analysis_results" / "case"
        settings = {"LAYER": 5, "DPI": 96, "START": 4}
        descriptor = describe_run("S_analysis", settings, inputs=[], stamps=["S.001"])
        assert solutions["intermediate-settings"]["calculation_settings"](settings) == descriptor["settings"]

        # Observe the actual commits of staged paths without making the exercise depend on elapsed clock time.
        moves = []
        replace_file = Path.replace

        def record_move(source, target):
            moves.append((source, target))
            return replace_file(source, target)

        def publish(contents):
            with publish_intermediate(folder, descriptor) as staging:
                saved_result_path(staging / "value.csv", None).write_bytes(contents)

        with patch.object(Path, "replace", record_move), redirect_stdout(io.StringIO()):
            publish(b"24")
        publish_order = solutions["intermediate-publish-order"]["publication_order"]
        assert [target.name for _, target in moves] == publish_order(["value.csv"])

        path = saved_result_path(folder / "value.csv", None)
        expected_digest = sha256(b"24").hexdigest()
        compare = solutions["intermediate-checksum"]["matches"]
        assert compare(expected_digest, path.read_bytes()) == (verify_intermediate(folder) == [])

        allowed = solutions["intermediate-mode"]["allowed"]
        with redirect_stdout(io.StringIO()):
            for mode in ("auto", "recompute", "saved_only"):
                assert allowed(mode, True) == reuse_intermediate(folder, descriptor, mode)
            path.write_bytes(b"25")
            assert compare(expected_digest, path.read_bytes()) == (verify_intermediate(folder) == [])
            assert allowed("auto", False) == reuse_intermediate(folder, descriptor, "auto")
            for check in (lambda: allowed("saved_only", False), lambda: reuse_intermediate(folder, descriptor, "saved_only")):
                try:
                    check()
                except ValueError:
                    pass
                else:
                    raise AssertionError("Modified file passed saved_only")

        moves.clear()
        with patch.object(Path, "replace", record_move), redirect_stdout(io.StringIO()):
            publish(b"26")
        archived = next(target for origin, target in moves if origin == path and "_old" in target.parts)
        assert solutions["intermediate"]["archive_path"](path, archived.parent.name) == archived


def compare_parallel(solutions):
    from plume import analysis_parallel as parallel

    jobs = [(6, (3,)), (4, (2,))]
    for worker_count in (1, 2):
        result = parallel.run_case_jobs(double, jobs, worker_count)
        assert solutions["parallel-submit-order"]["in_order"]([6, 4], {4: 4, 6: 6}) == result
    try:
        parallel.run_case_jobs(double, [(2, (-2,)), (3, (3,)), (4, (-4,))], 2)
    except RuntimeError as error:
        answers, failures = solutions["parallel-job-failures"]["collect"]([-2, 3, -4])
        assert answers == [parallel.run_case_jobs(double, [(3, (3,))], 1)[0][1]]
        assert failures == [-2, -4]
        assert str(error).splitlines()[1:] == ["ケース 2: ValueError: 欠測", "ケース 4: ValueError: 欠測"]
    else:
        raise AssertionError("Expected both case failures")

    assert list(solutions["parallel-frame-order"]["frames"]([5, 15, 25])) == list(
        parallel.ordered_frames(frame_name, [5, 15, 25], 2)
    )
    scope = solutions["parallel-timing"]
    timing = parallel.Timing()
    events = [("read", 0, 1), ("calculate", 1, 3), ("read", 3, 6)]
    totals = {"read": 0, "calculate": 0}
    with patch.object(parallel, "perf_counter", side_effect=[t for _, start, end in events for t in (start, end)]):
        for phase, start, end in events:
            scope["record"](totals, phase, start, end)
            with timing.measure(phase):
                pass
    assert totals == {key: timing.seconds[key] for key in totals}

    with patch.object(parallel.os, "cpu_count", return_value=6), patch.object(
        parallel, "available_memory_bytes", return_value=1_200_000_000
    ):
        max_workers = solutions["parallel"]["limit"](6, 840_000_000, 300_000_000)
        parallel.validate_parallel(max_workers, case_bytes=300_000_000)
        try:
            parallel.validate_parallel(max_workers + 1, case_bytes=300_000_000)
        except ValueError:
            pass
        else:
            raise AssertionError("Expected the next worker to exceed the memory limit")


def frame_name(time):
    return f"コマ {time}"


def compare_plot(solutions):
    from matplotlib import colormaps
    from matplotlib.colors import SymLogNorm
    from plume import plot_colors, plot_labels

    choose = solutions["plot-linear-core"]["choose_threshold"]
    for requested, upper in ((0.2, 0.02), (0.2, 2), (1, 1)):
        assert choose(requested, upper) == plot_colors.automatic_linthresh(requested, upper)
    assert solutions["colors"]["signed_ticks"]([1, 10, 100]) == plot_colors.signed_colorbar_ticks(
        SymLogNorm(1, vmin=-100, vmax=100)
    )["ticks"]
    registered = solutions["plot-berlin"]["choose_color"]
    for name in ("berlin", "Blues", "missing"):
        if name in colormaps:
            assert registered(colormaps, name) == plot_colors.checked_cmap(name)
        else:
            for check in (registered, lambda _, selected: plot_colors.checked_cmap(selected)):
                try:
                    check(colormaps, name)
                except ValueError:
                    pass
                else:
                    raise AssertionError(name)

    record = plot_labels.LABELS["U"]
    assert solutions["plot-dictionary-label"]["labels"]({"U": record}, "U") == (
        plot_labels.axis_label("U"), plot_labels.legend_label("U", explain=False)
    )
    for explain in (False, True):
        assert solutions["plot-explain-legend"]["legend_label"](record, explain) == plot_labels.legend_label("U", explain=explain)
    for compact in (False, True):
        assert solutions["labels"]["axis_label"](record, compact) == plot_labels.axis_label("U", compact=compact)


def compare_fr2(solutions):
    from plume import fr2_summary
    from plume.fr2_design import CASES

    for case in CASES.values():
        assert solutions["fr2-case-groups"]["series_pair"](case.number) == (case.series, case.pair)
        assert solutions["fr2-phase"]["phase"](15, case.width_hours) == case.phase(15)
        if case.series == "A":
            peak = solutions["fr2-peak"]["peak_fr"](CASES[0].estimated_peak_fr, case.amplitude)
            assert math.isclose(peak, case.estimated_peak_fr)
            assert math.isclose(
                solutions["fr2-extra-volume"]["volume"](case.amplitude, case.width_hours), case.extra_volume_m3
            )

    data = [{"case": 1, "value": 2}, {"case": 2, "value": 6}, {"case": 3, "value": 0}, {"case": 4, "value": 4}]
    results = fr2_summary.pair_metrics("sample", data, [], ["value"])
    for result, pair in zip(results, [(2, 6), (0, 4), (None, 3)]):
        difference, ratio, reason = solutions["fr2-pair-metrics"]["metrics"](*pair)
        research_difference, research_ratio = (result[key] for key in ("even_minus_odd", "even_over_odd"))
        assert difference == (None if math.isnan(research_difference) else research_difference)
        assert ratio == (None if math.isnan(research_ratio) else research_ratio)
        assert reason == result["reason"]

    with TemporaryDirectory() as temp:
        root = Path(temp)
        control = root / "control.csv"
        observed = root / "observed.csv"
        header = "start_seconds,end_seconds,storage_change_m3\n"
        control.write_text(header + "0,10,7\n10,20,8\n0,30,6\n")
        observed.write_text(header + "0,10,9\n0,20,12\n0,30,5\n")
        with patch.object(fr2_summary, "_paths_by_case", return_value={
            ("A", 0): control, ("A", 1): observed
        }), redirect_stdout(io.StringIO()):
            expected = fr2_summary.freshwater_time_difference({}, {})
        actual = solutions["fr2"]["changes"](
            [((0, 10), 9), ((0, 20), 12), ((0, 30), 5)], {(0, 10): 7, (10, 20): 8, (0, 30): 6}
        )
        assert [interval[1] for interval, _ in actual] == [report["seconds"] for report in expected]
        assert [value for _, value in actual] == [report.get("delta_storage_change_m3") for report in expected]


def compare_base(solutions):
    import numpy as np
    from plume.salinity_interface import LayerColumn, plume_base

    test_columns = ([30, 34, 29], [30, 32, 29], [31, 31, 31], [34, 29, 29])
    edges = np.array([-3, -2, -1, 0])
    centers = (edges[:-1] + edges[1:]) / 2
    for values in test_columns:
        cells = np.array(values[::-1]).reshape(-1, 1, 1)
        base, codes = plume_base(cells, np.ones_like(cells, dtype=bool), edges, classify=True)
        state = LayerColumn(int(codes[0, 0])).name
        assert solutions["base"]["state"](values) == state
        pair = solutions["salinity-first-crossing"]["crossing"](values)
        if pair is not None:
            assert state == "INTERFACE"
            above, below = pair
            assert base[0, 0] == solutions["salinity-base-depth"]["base_depth"](
                centers[-1 - below], values[below], centers[-1 - above], values[above]
            )
        else:
            assert state in {"BED", "EMPTY"}


def compare_run_entry(solutions):
    from importlib.util import module_from_spec, spec_from_file_location

    from plume import __path__ as plume_paths

    analysis = Path(plume_paths[0]).resolve().parents[1]
    run_path = analysis / "tools" / "salinity_budget" / "run.py"
    spec = spec_from_file_location("research_salinity_budget_run", run_path)
    run = module_from_spec(spec)
    spec.loader.exec_module(run)

    make_overrides = solutions["run-entry"]["make_overrides"]
    settings = {"SERIES": "Fr_1", "CASE_NUMBER": 1, "EVENTS": {"all": (0, 12)}}
    for series, cases, check in (
        (None, None, False),
        ("Fr_2", ["0", "3"], False),
        (None, ["const", "2"], True),
        (None, None, True),
    ):
        args = argparse.Namespace(
            series=series, cases=cases, check=check, recompute=False,
            parallel=None, no_column=False, demo=False, output=None,
        )
        expected = run._overrides(args, label=None)
        actual = make_overrides(args)
        assert settings | actual == settings | expected
        assert actual == expected


def compare_events(solutions):
    import numpy as np
    from plume.exchange_map import event_map_periods

    select_times = solutions["events"]["event_times"]
    events = {"pre": (0, 3), "pulse": (3, 5), "late": (6, 7)}
    periods = event_map_periods(events)
    assert [(p.name, p.kind, p.start, p.end) for p in periods] == [
        ("pre", "clock", 0, 3), ("pulse", "clock", 3, 5), ("late", "clock", 6, 7),
    ]
    for series_times in ([0, 3, 5, 8], [1, 2, 3, 6, 7], []):
        seconds = np.asarray(series_times)
        expected = {
            p.name: seconds[(seconds >= p.start) & (seconds <= p.end)].tolist()
            for p in periods
        }
        assert select_times(series_times, events) == expected


def compare_accumulate(solutions):
    import numpy as np
    from plume.exchange_map import ExchangeMapAccumulator, event_map_periods

    running_integral = solutions["accumulate"]["running_integral"]
    for seconds, values in (
        ([1, 3, 7], [1, 3, 5]),
        ([0, 1, 4, 6], [2, 4, -1, 3]),
    ):
        periods = event_map_periods({"all": (seconds[0], seconds[-1])})
        accumulator = ExchangeMapAccumulator(
            periods, max_gap_seconds=max(np.diff(seconds)),
            rate_fields=("exchange",), state_fields=(),
        )
        for second, value in zip(seconds, values):
            accumulator.add(second, {"exchange": np.array([[value]])})
        actual = running_integral(zip(seconds, values))
        assert math.isclose(actual, np.trapezoid(values, x=seconds))
        assert math.isclose(actual, accumulator.integral["exchange"][0, 0, 0])

def compare_layer_entrainment(solutions):
    import numpy as np
    from plume.salinity_budget import full_layer_volume_divergence

    lesson = solutions["layer-entrainment"]
    start, end = lesson["start"], lesson["end"]
    x_faces, y_faces = lesson["x_faces"], lesson["y_faces"]
    seconds, dx, dy = 2, 2, 3
    instantaneous = []
    for thickness in (start, end):
        x_padding = np.pad(thickness, ((0, 0), (1, 1)), mode="edge")
        y_padding = np.pad(thickness, ((1, 1), (0, 0)), mode="edge")
        x_thickness = (x_padding[:, 1:] + x_padding[:, :-1]) / 2
        y_thickness = (y_padding[1:, :] + y_padding[:-1, :]) / 2
        # One wet layer spans both interfaces; use the centered face thickness
        # to express the same depth-integrated mock transports as velocities.
        x_velocity = (x_faces / (dy * x_thickness))[None, :, :]
        y_velocity = (y_faces / (dx * y_thickness))[None, :, :]
        instantaneous.append(full_layer_volume_divergence(
            -thickness, x_velocity, np.ones_like(x_velocity, dtype=bool),
            y_velocity, np.ones_like(y_velocity, dtype=bool), [-4, 0], dx, dy,
        ))
    expected = (end - start) / seconds + np.mean(instantaneous, axis=0)
    actual = lesson["layer_entrainment"](start, end, seconds, x_faces, y_faces, dx, dy)
    np.testing.assert_allclose(actual, expected)


def compare_freshwater_share(solutions):
    import numpy as np
    from plume.plume_volume import integrate_piecewise
    from plume.primary_metrics import period_freshwater

    lesson = solutions["freshwater-share"]
    times, discharge = lesson["times"], lesson["discharge"]
    start, end, s_ref, river_salinity = 1, 6, 40, 10
    summary = {
        "seconds": [0, 6],
        "salinity_cuts_psu": [32],
        "band_freshwater_m3": [[2.4, 1.2], [24., 12.]],
    }
    expected, note = period_freshwater(
        summary, times, discharge, start, end, target=32, s_ref=s_ref, river_salinity=river_salinity,
    )
    assert note is None
    actual = lesson["freshwater_shares"](
        times, discharge, start, end, s_ref, river_salinity,
        expected["freshwater_low_change_m3"], expected["freshwater_all_change_m3"],
    )
    np.testing.assert_allclose(actual[0], integrate_piecewise(times, discharge, [end], start)[0])
    np.testing.assert_allclose(actual, [expected[key] for key in (
        "river_volume_m3", "river_freshwater_m3", "fw_stayed_share", "fw_mixed_share", "fw_left_share",
    )])


def compare_zone_budget(solutions):
    import numpy as np
    from plume.salinity_budget import Region
    from plume.zone_budget import period_zone_totals, zone_masks

    lesson = solutions["zone-budget"]
    zones = lesson["zones"]
    seconds, area = 2, 3
    for first_row in ([0, 0], [2, 5]):
        rate = lesson["rate"].copy()
        rate[0] = first_row
        nx = rate.shape[1]
        masks = zone_masks(rate.shape, 1000, {
            name: Region(0, nx, y0, y1) for name, (y0, y1) in zones.items()
        })
        zero = np.zeros_like(rate)
        rates = {
            "storage": rate,
            "horizontal_in": 2 * rate,
            "base_advection": -rate,
            "base_diffusion": rate,
            "residual": -rate,
        }
        maps = {
            "start_seconds": [10],
            "end_seconds": [10 + seconds],
            "cell_area_m2": area,
            "full_mean_layer_entrainment": [rates["base_advection"] / 32],
            **{f"full_budget_{term}": [values] for term, values in rates.items()},
            **{f"full_layer_{quantity}_{endpoint}": [zero]
               for quantity in ("thickness", "salt") for endpoint in ("start", "end")},
        }
        reference = {
            name: period_zone_totals(maps, 0, mask, s_ref=40)
            for name, (mask, _, _) in masks.items()
        }
        for term, values in rates.items():
            actual = lesson["zone_totals"](values, zones, seconds, area)
            assert actual == {name: row[f"{term}_psu_m3"] for name, row in reference.items()}
        assert reference["all"]["storage_psu_m3"] - sum(
            reference[name]["storage_psu_m3"] for name in zones
        ) == sum(first_row) * seconds * area


def compare_footprint(solutions):
    import numpy as np
    from plume.exchange_map import share_cells, share_mask
    from plume.plume_footprint import period_footprint

    lesson = solutions["footprint"]
    values = lesson["values"]
    fractions = np.where(lesson["footprint"], .25, 0.)
    footprint = period_footprint({"mean_footprint": [fractions]}, 0)
    for cells in (values, np.where(values == 4, np.nan, values), np.zeros_like(values)):
        actual = lesson["top_half"](cells, footprint)
        np.testing.assert_array_equal(actual, share_mask(cells, footprint, .5))
        expected_count, = share_cells(cells, footprint & np.isfinite(cells), [.5])
        assert actual.sum() == expected_count

def compare_mixing_maps(solutions):
    import numpy as np
    from plume import vertical_mixing_maps

    lesson = solutions["mixing-map-ratio"]["mixing_ratio"]
    maps = solutions["mixing-map-ratio"]["maps"]
    ratio_decades = vertical_mixing_maps.RATIO_DECADES
    for grid in (maps, {
        "mean_horizontal_salinity": [[1, 0], [np.nan, 200]],
        "mean_entrainment_salinity": [[5, 0], [1, 2]],
        "mean_diffusive_flux": [[5, 0], [1, np.nan]],
    }):
        np.testing.assert_allclose(
            lesson(grid, ratio_decades), vertical_mixing_maps.mixing_ratio(grid)
        )

    lesson = solutions["mixing-maps"]["supercritical_fraction"]
    sample = solutions["mixing-maps"]["snapshots"]
    grid = [
        (0, [[0, np.inf], [2, np.nan]]),
        (10, [[1, 2], [-np.inf, 1]]),
        (20, [[2, 1], [3, np.nan]]),
    ]
    for snapshots in (sample, grid):
        ny, nx = np.shape(snapshots[0][1])
        starts, ends = [0, 10, 20, 40], [10, 20, 20, 50]
        actual_fraction, actual_counts = lesson(snapshots, starts, ends)
        expected_fraction, expected_counts = vertical_mixing_maps.supercritical_fraction(
            iter(snapshots), starts, ends, np.arange(ny), np.arange(nx)
        )
        np.testing.assert_allclose(actual_fraction, expected_fraction)
        np.testing.assert_array_equal(actual_counts, expected_counts)


def compare_plot_check(solutions):
    from plume.plot_check import check_plot_layout

    lesson = solutions["plot-check"]
    for y in (.6, .2):
        figure = lesson["label_figure"](y)
        assert lesson["check_label_overlap"](figure) == check_plot_layout(figure)


def compare_animation(solutions):
    from types import SimpleNamespace

    import numpy as np
    from plume import particle_animation, plot_time

    display = solutions["animation"]["time_text"]
    for stamp, start in (
        ("0000002_013000", "0000001_230000"),
        ("0000001_230000", "0000001_230000"),
        ("0000000_000059", None),
        ("0000001_013000", None),
        ("unknown", None),
        ("0000001_013000", "unknown"),
    ):
        assert display(stamp, start, plot_time.elapsed_hours) == plot_time.time_text(stamp, start)

    plan = SimpleNamespace(
        number=0, pulse=(0, 1), frames=(0, 3600), releases=(0,), included=(0,),
        counts=({7: 2},),
    )
    grid = SimpleNamespace(
        shape=(2, 2, 2), z_interfaces=np.array([-2, -1, 0]),
        wet=np.ones((2, 2), dtype=bool), dx=10, dy=10,
    )
    settings = {
        "DPI": 80, "MOUTH_Y": 1, "YZ_X_RANGE_GRID": None,
        "MARKER_SIZE": 12, "SALINITY_LIMITS": [20, 35],
    }
    lesson = solutions["animation-frame"]
    actual = lesson["particle_figure"]()
    limits = particle_animation.color_limits(None, grid, settings)
    with patch.object(particle_animation, "geometry_windows", return_value=((0, 2), (0, 2), (0, 2))):
        with patch.dict(particle_animation.CATEGORY_CODES, {"synthetic": 7}):
            fig, update = particle_animation.animation_figure(
                plan, grid, "synthetic", "salinity", limits, settings
            )
    expected = fig.axes[0].collections[-1]
    for seconds, points, salinity in (
        (0, np.array([[3, 4, -1], [5, 6, -2]]), np.array([29, 33])),
        (3600, np.array([[1, 2, -1]]), np.array([np.nan])),
    ):
        lesson["update_particles"](actual, points[:, :2], salinity)
        update(seconds, points, salinity, None)
        np.testing.assert_array_equal(actual.get_offsets(), expected.get_offsets())
        np.testing.assert_array_equal(
            np.ma.getmaskarray(actual.get_array()), np.ma.getmaskarray(expected.get_array())
        )
        np.testing.assert_array_equal(actual.get_array().compressed(), expected.get_array().compressed())
        assert actual.get_clim() == expected.get_clim()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("research_checkout", type=Path)
    options = parser.parse_args()
    sys.path.insert(0, str(options.research_checkout.resolve() / "analysis" / "src"))
    answers = lesson_answers()
    for compare in (
        compare_intermediate, compare_parallel, compare_plot, compare_fr2, compare_base,
        compare_run_entry, compare_events, compare_accumulate, compare_layer_entrainment,
        compare_freshwater_share, compare_zone_budget, compare_footprint, compare_mixing_maps,
        compare_plot_check, compare_animation,
    ):
        compare(answers)
        print(compare.__name__ + " passed")
    print(f"{len(answers)} reference exercises passed")
