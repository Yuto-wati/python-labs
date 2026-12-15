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


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("research_checkout", type=Path)
    options = parser.parse_args()
    sys.path.insert(0, str(options.research_checkout.resolve() / "analysis" / "src"))
    answers = lesson_answers()
    for compare in (compare_intermediate, compare_parallel, compare_plot, compare_fr2, compare_base):
        compare(answers)
        print(compare.__name__ + " passed")
    print(f"{len(answers)} reference exercises passed")
