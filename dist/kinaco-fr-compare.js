kinacoLesson(kinacoFr, "fr-align-cases", "全ケースの時刻を合わせる", "時刻の名前で照合してから、比較する範囲を選ぶ",
  "ケースは、設定を変えて計算した1回分の結果です。Fr.pyでは、各ケースについて「'000_010' という時刻名 → その時刻のファイル」という辞書を用意します。Aに '000_002'、'000_010'、'000_020'、Bに最初の2つ、Cに最初の2つと '000_030' があるとします。3ケースすべてにある名前は '000_002' と '000_010' です。各ケースの配列番号でなく、この名前で同じ時刻を選びます。",
  "BFREQ2とSFREQ2の練習では、一つの計算に必要な2変数を時刻で合わせました。今回は3ケース以上を同じ時刻で比較します。厳密モードでは、基準となる最初のケースと時刻が違うケースを知らせて止めます。共通時刻モードでは、Aの '000_020' とCの '000_030' を除外し、残る2時刻を並べます。各区切りの桁数を0でそろえているため、文字列順が時刻順と一致します。最後に <code>slice(1, 2)</code> を使うと、位置1の '000_010' だけが残ります。",
  "align_case_times(file_maps, selection, strict=True) を書いてください。用意した CASE_FILES で strict=True なら、基準Aと時刻が違うB・Cを示す ValueError を出します。strict=False と slice(1, 2) なら、AとCの除外を1件ずつ表示し、['000_010'] を返します。共通時刻がない場合や、切り出した後が空の場合も ValueError にしてください。",
  "set(files) で辞書のキー（時刻名）を集めます。set.intersection(*sets.values()) の * は、各ケースの集合を1つずつ引数に渡します。差を調べるときは first - times が不足、times - first が余分です。照合の後に sorted(common)[selection] を使います。", {
  fixture: `CASE_FILES = {
    "A": {"000_020": "A/V.000_020", "000_002": "A/V.000_002", "000_010": "A/V.000_010"},
    "B": {"000_010": "B/V.000_010", "000_002": "B/V.000_002"},
    "C": {"000_030": "C/V.000_030", "000_002": "C/V.000_002", "000_010": "C/V.000_010"},
}`,
  example: `times_a = set(CASE_FILES["A"])
times_b = set(CASE_FILES["B"])
times_c = set(CASE_FILES["C"])
common = times_a & times_b & times_c
print(sorted(common))
print(sorted(common)[1:2])`,
  starter: `def align_case_times(file_maps, selection, strict=True):
    # 各ケースの時刻を取り出す
    # 厳密モードの照合、共通時刻の計算、最後に範囲選択
    pass

# align_case_times(CASE_FILES, slice(1, 2), strict=False) の戻り値を表示する`,
  solution: `def align_case_times(file_maps, selection, strict=True):
    if not file_maps:
        raise ValueError("比較するケースがありません")
    sets = {label: set(files) for label, files in file_maps.items()}
    first = next(iter(sets.values()))
    if strict:
        differences = {
            label: {"不足": sorted(first - times), "余分": sorted(times - first)}
            for label, times in sets.items() if times != first
        }
        if differences:
            raise ValueError(f"基準ケースと時刻が一致しません: {differences}")

    common = set.intersection(*sets.values())
    for label, times in sets.items():
        excluded = len(times - common)
        if excluded:
            print(f"{label}: 共通時刻にない {excluded} 出力を除外")

    stamps = sorted(common)[selection]
    if not stamps:
        raise ValueError("共通する処理対象時刻がありません")
    return stamps

print(align_case_times(CASE_FILES, slice(1, 2), strict=False))`,
  checks: `from contextlib import redirect_stdout
from io import StringIO

printed = StringIO()
with redirect_stdout(printed):
    result = align_case_times(CASE_FILES, slice(1, 2), strict=False)
assert result == ["000_010"], "3ケースの共通時刻を並べてから位置1を選びます"
assert printed.getvalue().splitlines() == [
    "A: 共通時刻にない 1 出力を除外",
    "C: 共通時刻にない 1 出力を除外",
], "除外した件数をケース別に表示します"

try:
    align_case_times(CASE_FILES, slice(0, 1))
except ValueError as error:
    assert "B" in str(error) and "C" in str(error), "時刻が異なるケースを両方示します"
else:
    raise AssertionError("厳密モードではスライスで範囲を絞る前に比較します")

same = {
    "D": {"000_013": "d13", "000_003": "d03"},
    "E": {"000_003": "e03", "000_013": "e13"},
    "F": {"000_013": "f13", "000_003": "f03"},
}
assert align_case_times(same, slice(None)) == ["000_003", "000_013"], "挿入順ではなく時刻の順にします"
for cases, selection in [
    ({}, slice(None)),
    ({"D": {"000_003": "d"}, "E": {"000_013": "e"}}, slice(None)),
    (same, slice(2, None)),
]:
    try:
        align_case_times(cases, selection, strict=False)
    except ValueError:
        pass
    else:
        raise AssertionError("ケースまたは選択後の時刻が空なら停止します")`
});

kinacoLesson(kinacoFr, "fr-compare-contours", "各ケースの座標で32 psuの線を重ねる", "有効な水域と実際の位置をそろえて比較する",
  "32 psuの等塩分線は、塩分が32になる場所をつないだ線です。隣り合う値が30と34なら、32はその半分の位置です。Aの2点が横座標0と2 mにあれば線は1 m、Bの2点が10と20 mにあれば線は15 mです。<code>ax.contour(x, y, values, levels=[32])</code>には、ケースごとの格子の中心座標と値を渡します。plume.fr_comparison.compare_salinity は表層ならxとy、鉛直断面ならyとzを使います。この練習は小さな表層で試します。",
  "水域マスクのTrueは水、Falseは陸です。Aでは陸に書いてある90を、Bでは水域ですが測定値がない <code>NaN</code> や無限大を、線の計算から外します。Fr.pyでは灰色で描く陸地をマスクで判断し、欠測は別に扱います。有効な値の最小が30、最大が34なら、<code>30 &lt; 32 &lt; 34</code> なので線を作ります。Cは最小が32で同じため範囲の内側に入らず、Dには有効な値がないため、どちらも表に状態を残して次のケースへ進みます。",
  "overlay_salinity_contours(ax, cases, level=32.0) を書いてください。cases の各値は (横の中心座標, 縦の中心座標, 塩分配列, 水域マスク) です。陸と非有限値を除いた最小値と最大値の間にlevelがあるケースだけ、そのケースの座標で同じaxに線を描きます。各ケースの (名前, 有効点数, 線を描くか) のリストを返してください。SALINITY_CASESでは [('A', 6, True), ('B', 4, True), ('C', 4, False), ('D', 0, False)] になります。",
  "np.array(salinity, dtype=float, copy=True) で独立した配列を用意し、~wet または ~np.isfinite(values) の位置を np.nan にします。有限値が1個以上あるときだけ min() と max() を呼びます。np.ma.masked_invalid(values) を等値線に渡すと、無効な場所を除いて描けます。", {
  fixture: `import numpy as np
import matplotlib.pyplot as plt

SALINITY_CASES = {
    "A": (
        [0, 2, 4], [0, 1, 2],
        np.array([[30, 34, 90], [30, 34, 90], [30, 34, 90]]),
        np.array([[True, True, False]] * 3),
    ),
    "B": (
        [10, 20, 30], [4, 6],
        np.array([[30, 34, np.inf], [30, 34, np.nan]]),
        np.ones((2, 3), dtype=bool),
    ),
    "C": (
        [0, 2], [-3, -2],
        np.array([[32, 35], [32, 35]]),
        np.ones((2, 2), dtype=bool),
    ),
    "D": (
        [10, 20], [-3, -2],
        np.array([[30, np.nan], [34, np.inf]]),
        np.array([[False, True], [False, True]]),
    ),
}`,
  example: `fig, ax = plt.subplots()
salt = [[30, 34], [30, 34]]
ax.contour([0, 2], [0, 1], salt, levels=[32], colors=["blue"])
ax.contour([10, 20], [4, 6], salt, levels=[32], colors=["orange"])
print("Aの線は x = 1 m、Bの線は x = 15 m")`,
  starter: `def overlay_salinity_contours(ax, cases, level=32.0):
    # ケースごとに水域の有効値を選び、範囲を判定する
    # 線が描けるケースは自分の座標で描き、状態を一覧にする
    pass

# fig, ax = plt.subplots()
# print(overlay_salinity_contours(ax, SALINITY_CASES))`,
  solution: `def overlay_salinity_contours(ax, cases, level=32.0):
    status = []
    for index, (label, (x, y, salinity, wet)) in enumerate(cases.items()):
        values = np.array(salinity, dtype=float, copy=True)
        values[~wet | ~np.isfinite(values)] = np.nan
        finite = values[np.isfinite(values)]
        draw = bool(finite.size and finite.min() < level < finite.max())
        status.append((label, int(finite.size), draw))
        if draw:
            ax.contour(x, y, np.ma.masked_invalid(values), levels=[level], colors=[f"C{index % 10}"])
    return status

fig, ax = plt.subplots()
ax.set(xlabel="X [m]", ylabel="Y [m]", title="32 psu")
print(overlay_salinity_contours(ax, SALINITY_CASES))`,
  checks: `class PlotRecord:
    def __init__(self):
        self.calls = []

    def contour(self, x, y, values, *, levels, **options):
        self.calls.append((list(x), list(y), np.ma.asarray(values), list(levels)))

record = PlotRecord()
status = overlay_salinity_contours(record, SALINITY_CASES)
assert status == [
    ("A", 6, True), ("B", 4, True), ("C", 4, False), ("D", 0, False)
], "湿潤マスク、非有限値、境目と全欠測を確認してください"
assert len(record.calls) == 2, "線はAとBにだけ描きます"
for call, label in zip(record.calls, ["A", "B"]):
    x, y, values, levels = call
    original_x, original_y, _, _ = SALINITY_CASES[label]
    assert (x, y, levels) == (original_x, original_y, [32.0]), "ケース自身の中心座標を使います"
    assert np.ma.getmaskarray(values)[:, 2].all(), "陸または非有限な最後の列を描画から除きます"
    assert not np.ma.getmaskarray(values)[:, :2].any(), "有効な水域を描画に使います"
assert SALINITY_CASES["A"][2][0, 2] == 90, "元の塩分配列は書き換えません"

changed = PlotRecord()
status = overlay_salinity_contours(changed, SALINITY_CASES, level=34)
assert status == [
    ("A", 6, False), ("B", 4, False), ("C", 4, True), ("D", 0, False)
], "指定された塩分値を使い、最小値や最大値と同じ場合は描きません"
assert len(changed.calls) == 1 and changed.calls[0][3] == [34]`
});
