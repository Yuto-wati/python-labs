kinacoLesson(kinacoFr, "fr-step-contour-corner-mask", "欠測の角がある格子を塗り分ける",
  "部分的に欠測した四角形を残すか、corner_mask で選ぶ",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-mask'>欠測の場所に印を付ける</a>、<a href='index.html?lesson=kinaco-frame'>座標と値を渡して図を描く</a>。</p><p>格子点を2行2列に配置すると、4点の間に四角形が1つできます。例題は横座標が0と1、縦座標も0と1です。横も縦も座標0の点を欠測にし、ほかの3点には1.0、1.0、2.0を入れます。</p>",
  "<table><thead><tr><th>呼び出しの指定</th><th>この格子で起きること</th></tr></thead><tbody><tr><td><code>corner_mask=True</code></td><td>欠測した角の周りを外し、値がある3点で作る三角形は塗ります。用意した <code>filled_vertex_count</code> が輪郭の座標を数えると4件です。最後に始点をもう一度記録して三角形を閉じるためです。</td></tr><tr><td><code>corner_mask=False</code></td><td>角が1つでも欠測している四角形は丸ごと外します。この例には四角形が1つなので、塗った輪郭の座標は0件です。</td></tr></tbody></table><p>左の図は <code>True</code>、右の図は <code>False</code> です。5本の解析ノートブックの <code>contourf</code> では、欠測に接する格子を描画から外すために <code>False</code> を渡しています。</p>",
  "draw_whole_cells(ax, x, y, salt) を書いてください。横と縦の座標には x と y、塗り分ける値には salt を使います。levels は [0, 40] です。欠測の角がある四角形を丸ごと外して、描画結果を返します。用意された練習用の塩分には、右下の点に欠測の印があります。出力は「頂点数: 0」です。",
  "ax.contourf の括弧に x、y、salt をこの順に書き、levels=[0, 40] と corner_mask=False を続けます。得られた描画結果を return で返します。", {
    fixture: `import numpy as np
import matplotlib.pyplot as plt

EXAMPLE_SALT = np.ma.array(
    [[0.0, 1.0], [1.0, 2.0]],
    mask=[[True, False], [False, False]],
)
PRACTICE_SALT = np.ma.array(
    [[29.0, 31.0], [33.0, 35.0]],
    mask=[[False, True], [False, False]],
)

def filled_vertex_count(contours):
    return sum(len(path.vertices) for path in contours.get_paths())`,
    example: `fig, (left, right) = plt.subplots(ncols=2)
left.set_title("True")
right.set_title("False")
partial = left.contourf([0, 1], [0, 1], EXAMPLE_SALT, levels=[0, 3], corner_mask=True)
whole = right.contourf([0, 1], [0, 1], EXAMPLE_SALT, levels=[0, 3], corner_mask=False)
print(True, filled_vertex_count(partial))
print(False, filled_vertex_count(whole))`,
    starter: `def draw_whole_cells(ax, x, y, salt):
    # 欠測した角を持つ四角形を外し、描画結果を返す
    pass

fig, ax = plt.subplots()
contours = draw_whole_cells(ax, [0, 2], [0, 1], PRACTICE_SALT)
if contours is not None:
    print("頂点数:", filled_vertex_count(contours))`,
    solution: `def draw_whole_cells(ax, x, y, salt):
    return ax.contourf(x, y, salt, levels=[0, 40], corner_mask=False)

fig, ax = plt.subplots()
contours = draw_whole_cells(ax, [0, 2], [0, 1], PRACTICE_SALT)
print("頂点数:", filled_vertex_count(contours))`,
    checks: `check_figure, check_axis = plt.subplots()
try:
    other_mask = np.ma.array(
        [[22.0, 24.0], [30.0, 32.0]],
        mask=[[False, False], [True, False]],
    )
    other = draw_whole_cells(check_axis, [3, 4], [10, 20], other_mask)
    assert other.levels.tolist() == [0.0, 40.0], "levels は [0, 40] です"
    assert filled_vertex_count(other) == 0, "欠測の角がある四角形を全体ごと外します"
    valid = draw_whole_cells(check_axis, [3, 4], [10, 20], other_mask.data)
    assert filled_vertex_count(valid) > 0, "欠測がない四角形は塗ります"
finally:
    plt.close(check_figure)`,
    expected: "頂点数: 0"
});
