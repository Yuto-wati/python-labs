/* research-history: plume.particles.plot_boundary_exits, plume.particles.plot_release_positions */
const particlesFile = "plume/particles.py";
const particleBinary = frParticlePython.snapshot + `

def write_particle(path, cell, position, particle_id=11):
    record = np.zeros(1, dtype=PARTICLE_DTYPE)
    record['id'] = particle_id
    record['cell'] = cell
    record['position'] = position
    record['category'] = 1
    record['property'][0, 2] = 28
    record.tofile(path)

`;

researchSyntaxStep({
  id: "particle-record", title: "粒子ファイルの長さから記録の個数を求める",
  rule: "スナップショットは、一時刻の粒子の状態を書いたファイルです。記録1件が64バイトなので、ファイルのバイト数を64で割ります。余りがあれば途中で切れた記録として止めます。",
  values: "<table><tr><th>長さ</th><th>64で割った商</th><th>余り</th></tr><tr><td>128</td><td>2件</td><td>0</td></tr><tr><td>129</td><td>2件</td><td>1バイト。読込エラー</td></tr></table>研究では各記録に粒子番号、格子番号、セル内位置などの欄があります。",
  prior: ["kinaco-fr-step-grammar-structured-dtype", "名前付きの欄を持つ記録を読む"],
  file: particlesFile, lines: "L15-L44", api: [],
  fixture: "from pathlib import Path\nfile = Path('length_demo.bin')\n",
  demo: "file.write_bytes(bytes(128))\nprint(divmod(file.stat().st_size, 64))",
  before: "file.write_bytes(bytes(192))\n",
  fragment: "count, remainder = divmod(file.stat().st_size, 64)",
  after: "print(count, remainder)",
  task: "模擬ファイルの記録数と余りを求め、count, remainder に入れます。",
  hint: "stat().st_size がバイト数で、divmod の第2引数が1記録の幅です。",
  expected: "3 0", checks: "assert (count, remainder) == (3, 0)"
});

researchSyntaxStep({
  id: "particle-grid-position", title: "セル番号とセル内の位置を足して格子座標にする",
  rule: "ファイルのセル番号は1始まりです。番号から1を引いてセルの下端を求め、下端からどれだけ進んだかを表す0〜1の値を足します。",
  values: "<table><tr><th>方向</th><th>番号</th><th>下端</th><th>セル内の位置</th><th>結果</th></tr><tr><td>x</td><td>2</td><td>1</td><td>0.5</td><td>1.5</td></tr><tr><td>z</td><td>1</td><td>0</td><td>0.25</td><td>0.25</td></tr></table>形の指定は (z, y, x) ですが、記録に並ぶ番号は (x, y, z) です。",
  prior: ["kinaco-fr-step-cgrid-faces", "セルと境目の位置"],
  file: particlesFile, lines: "L44-L51", api: [], fixture: "import numpy as np\n",
  demo: "cells = np.array([2, 1, 1])\noffsets = np.array([0.5, 0.0, 0.25])\nprint((cells - 1 + offsets).tolist())",
  before: "cells = np.array([3, 2, 1])\noffsets = np.array([0.25, 0.5, 1.0])\n",
  fragment: "grid = cells - 1 + offsets", after: "print(grid.tolist())",
  task: "3方向の格子座標を grid に入れてください。",
  hint: "番号を整数の下端に直してから割合を足します。",
  expected: "[2.25, 1.5, 1.0]", checks: "np.testing.assert_array_equal(grid, [2.25, 1.5, 1])"
});

researchSyntaxStep({
  id: "particle-read", title: "粒子の格子座標からメートル単位の位置を読む",
  rule: "水平は格子座標に1区画の幅を掛けます。鉛直は区画ごとに厚さが違うため、下端に (上端 − 下端) × セル内の割合を足します。",
  values: "<table><tr><th>方向</th><th>見本の計算</th><th>戻る位置</th></tr><tr><td>x</td><td>1.5 × 2 m</td><td>3 m</td></tr><tr><td>y</td><td>0.5 × 3 m</td><td>1.5 m</td></tr><tr><td>z</td><td>−8 + 0.5 × (−4 − (−8))</td><td>−6 m</td></tr></table><code>coordinates_m[0]</code> は最初の粒子の3座標です。zが負なら基準面より下です。",
  prior: ["kinaco-fr-step-particle-grid-position", "ファイルの番号を格子座標にする"],
  file: particlesFile, lines: "L35-L58", api: [["plume.particles.read_snapshot", "function"]],
  fixture: particleBinary,
  demo: "file = Path('PARTICLES.demo')\nwrite_particle(file, (2, 1, 1), (0.5, 0.5, 0.5))\nsnapshot = read_snapshot(file, shape_zyx=(2, 2, 3), dx=2, dy=3, z_interfaces=[-8, -4, 0])\nprint(snapshot.coordinates_m[0].tolist())",
  before: "file = Path('PARTICLES.practice')\nwrite_particle(file, (3, 2, 2), (0.25, 0.5, 0.75))\n",
  fragment: "snapshot = read_snapshot(file, shape_zyx=(2, 2, 3), dx=2, dy=3, z_interfaces=[-8, -4, 0])",
  after: "print(snapshot.coordinates_m[0].tolist())",
  task: "xの幅2 m、yの幅3 m、zの境目 [-8, -4, 0] m、配列の形 (2, 2, 3) で読み込んでください。",
  hint: "file に続けて、shape_zyx、dx、dy、z_interfaces を名前付きで指定します。",
  expected: "[4.5, 4.5, -1.0]",
  checks: "np.testing.assert_allclose(snapshot.coordinates_m, [[4.5, 4.5, -1]])\nassert snapshot.ids.tolist() == [11]"
});

researchSyntaxStep({
  id: "particle-birth", title: "出力時刻と粒子の年齢から生まれた時刻を求める",
  rule: "研究コードの時刻は、モデルの開始から何秒たったかを表します。出力時刻から年齢を引くと、その粒子が生まれた時刻になります。",
  values: "<table><tr><th>出力時刻</th><th>年齢</th><th>引き算</th></tr><tr><td>30秒</td><td>20秒</td><td>10秒</td></tr><tr><td>30秒</td><td>5秒</td><td>25秒</td></tr></table>年齢が記録されていない粒子では引いた結果も NaN です。放出番号は次の練習で求めます。",
  prior: ["fundamentals-add-values", "名前に入った数を使って計算する"],
  file: particlesFile, lines: "L61-L72", api: [], fixture: "import numpy as np\n",
  demo: "ages = np.array([20, 5])\nprint((30 - ages).tolist())",
  before: "snapshot_seconds = 45\nages = np.array([40, 15])\n",
  fragment: "birth = snapshot_seconds - ages", after: "print(birth.tolist())",
  task: "模擬粒子2個が生まれた時刻を birth に入れてください。",
  hint: "出力した時刻は、両方の粒子で同じです。",
  expected: "[5, 30]", checks: "np.testing.assert_array_equal(birth, [5, 30])"
});

researchSyntaxStep({
  id: "particle-assign-release", title: "最も近い放出時刻を放出番号にする",
  rule: "生まれた時刻を前後の放出時刻と比べ、差が小さい方を選びます。許容幅を超える、左右が同点、候補が未来、年齢が無効のどれかに当てはまれば0です。放出番号は1から始まります。",
  values: "<table><tr><th>出力時刻</th><th>年齢</th><th>生まれた時刻</th><th>[0, 10, 20, 30] に許容幅5秒で照合</th></tr><tr><td>23</td><td>12</td><td>11</td><td>10秒の第2回</td></tr><tr><td>23</td><td>8</td><td>15</td><td>10と20が同距離なので0</td></tr><tr><td>23</td><td>−1</td><td>24</td><td>年齢が負なので0</td></tr></table>出力時刻27、年齢0で30秒が最も近い場合、その放出は出力より未来なので0です。許容幅2秒で時刻が18秒なら20秒との差がちょうど2なので含めます。",
  prior: ["kinaco-fr-step-grammar-bisect", "前後を探すための並べた時刻"],
  file: particlesFile, lines: "L61-L78", api: [["plume.particles.assign_release", "function"]], fixture: frParticlePython.assign,
  demo: "print(assign_release(23, [12, 8, -1], [0, 10, 20, 30], 5).tolist())",
  before: "ages = [18, 1, 6, 0, float('nan')]\nreleases = [0, 10, 20, 30]\n",
  fragment: "membership = assign_release(27, ages, releases, 2)",
  after: "print(membership.tolist())",
  task: "出力時刻27秒、許容幅2秒で、ages の各粒子の放出番号を membership に入れてください。",
  hint: "第2引数は年齢の並び、第3引数は放出時刻の並びです。",
  expected: "[2, 0, 3, 0, 0]", checks: "np.testing.assert_array_equal(membership, [2, 0, 3, 0, 0])\nassert assign_release(23, [8], [10, 20], 5).item() == 0"
});

const particleSchedule = frParticlePython.schedule + `

Path('released.csv').write_text('ID,x,y,z,category\\n1,0,0,0,1\\n2,0,0,0,1\\n3,0,0,0,2\\n')
config = SimpleNamespace(case_dir=Path('.'), input_dir=Path('.'),
                         start_stamp='0000000', end_stamp='0000000_000020')
group = dict(mode='BURST', rate_relative=True, rate=1, filename='released.csv',
             start='0000000', end='0000000_000030', interval='10S')
`;
researchSyntaxStep({
  id: "particle-release-schedule", title: "放出の間隔を使って時刻の列を作る",
  rule: "BURST は指定時刻にCSVの粒子をひとまとめに放出します。開始を含め、放出終了と計算終了の早い方まで、設定した時間間隔を足します。終了と一致した時刻も含みます。",
  values: "<table><tr><th>開始・終了・間隔</th><th>時刻の候補</th><th>残る時刻</th></tr><tr><td>開始0秒、放出終了30秒、計算終了20秒、間隔10秒</td><td>0、10、20、30</td><td>0、10、20</td></tr></table>CSVの種類1は2行、種類2は1行なので、各放出で Counter の中身は {1: 2, 2: 1} です。同じ時刻の設定が複数あれば、個数を足します。",
  prior: ["kinaco-fr-step-grammar-counter", "種類別の個数を数える"],
  file: particlesFile, lines: "L102-L127", api: [["plume.particles.release_schedule", "function"]], fixture: particleSchedule,
  demo: "seconds, counts = release_schedule({'particle_input': group}, config)\nprint(seconds, dict(counts[0]))",
  before: "group['start'] = '0000000_000005'\nnamelist = {'particle_input': group}\n",
  fragment: "seconds, counts = release_schedule(namelist, config)",
  after: "print(seconds, dict(counts[-1]))",
  task: "放出を5秒から始める模擬設定で、時刻と種類別の個数を受け取ってください。",
  hint: "RUNINFOを読み終えた辞書 namelist と、計算期間を持つ config を渡します。",
  expected: "(5, 15) {1: 2, 2: 1}",
  checks: "assert seconds == (5, 15) and len(counts) == 2\nassert counts[0] == counts[1] == {1: 2, 2: 1}"
});

researchSyntaxStep({
  id: "particle-open-boundary", title: "開いている境界のうち位置が一致する辺を選ぶ",
  rule: "開境界は計算領域の外へ粒子が出られる辺です。粒子が触れた開境界が1本に決まればその名前を返します。0本または角で2本に当たれば None です。",
  values: "<table><tr><th>格子座標 (x, y)</th><th>北 y=3、東 x=4 が開いている場合</th></tr><tr><td>(2, 3)</td><td>北だけ。north</td></tr><tr><td>(4, 3)</td><td>北と東の両方。None</td></tr><tr><td>(2, 0)</td><td>南は閉じている。None</td></tr></table>tolerance_grid の既定は0.0001格子です。北なら3より0.0001手前の点も候補です。",
  prior: ["kinaco-fr-step-zone-offshore", "格子の範囲を位置で区切る"],
  file: particlesFile, lines: "L177-L190", api: [["plume.particles.exit_boundary", "function"]],
  fixture: frParticlePython.boundary + "\nconfig = SimpleNamespace(shape_zyx=(2, 3, 4), open_n=True, open_e=True, open_s=False, open_w=False)",
  demo: "points = [GraveEvent(20, 1, 1, 10, 2, 3), GraveEvent(20, 2, 1, 10, 4, 3)]\nprint([exit_boundary(event, config) for event in points])",
  before: "points = [GraveEvent(20, 1, 1, 10, 4, 1), GraveEvent(20, 2, 1, 10, 2, 0)]\n",
  fragment: "sides = [exit_boundary(event, config) for event in points]",
  after: "print(sides)", task: "2つのイベントを config に照らし、候補の辺を sides に作ってください。",
  hint: "各回の event を第1引数にします。None は境界名が一つに決まらない値です。",
  expected: "['east', None]", checks: "assert sides == ['east', None]\nassert exit_boundary(GraveEvent(0, 4, 1, 0, 4, 3), config) is None"
});

const particleCohort = frParticlePython.cohort + `

snapshot = SimpleNamespace(ids=np.array([11, 12, 13]),
    coordinates_grid=np.array([[0, 2, 0.], [0, 1, 0], [0, 3, 0]]),
    coordinates_m=np.array([[0, 6, -2.], [0, 3, -2], [0, 9, -2]]),
    probe_s=np.array([30., 32., np.nan]))
selected = np.array([True, True, True])
options = dict(elapsed=20, release=1, start=10, category='ADV', count=5,
               mouth_y=1, salt_threshold=32, deaths=[(20, 14, 'north'), (23, 15, None)])
`;

researchSyntaxStep({
  id: "particle-present", title: "見つかった粒子の個数を放出した個数で割る",
  rule: "残存率を出すため、同じ放出と種類の粒子だけを数え、最初に放出した個数で割ります。結果を読み取るための追加の割合です。",
  values: "<table><tr><th>区分</th><th>IDまたは個数</th></tr><tr><td>放出</td><td>5個</td></tr><tr><td>時刻のファイルで発見</td><td>11、12、13の3個</td></tr><tr><td>残存率</td><td>3 ÷ 5 = 0.6</td></tr></table>研究コードの表には <code>n_present</code> と <code>n_released</code> が入ります。この練習ではそこから比を求めます。ファイルが欠けたときの n_present は NaN なので、比も NaN です。",
  prior: ["kinaco-fr-step-particle-assign-release", "粒子が属する回を決める"],
  file: particlesFile, lines: "L210-L245", api: [], fixture: particleCohort,
  demo: "row = _cohort_row(snapshot, selected, grave_verified=True, **options)\nprint(row['n_present'] / row['n_released'])",
  before: "row = _cohort_row(snapshot, np.array([True, False, True]), grave_verified=True, **options)\n",
  fragment: "remaining = row['n_present'] / row['n_released']",
  after: "print(remaining)", task: "ID 11と13が残る場合に、row の2つの値から残存率を求めてください。",
  hint: "n_present が2、n_released が5です。", expected: "0.4", checks: "assert remaining == 0.4"
});

researchSyntaxStep({
  id: "particle-exit-fraction", title: "確認済みの流出を放出数で割って割合にする",
  rule: "境界が一つに決まった粒子番号を境界別に数え、放出数で割ります。研究コードは、検証済みの消失記録が渡されていない場合に、流出の割合を NaN にします。",
  values: "<table><tr><th>粒子番号</th><th>判定</th><th>北側の分子に入るか</th></tr><tr><td>14</td><td>north</td><td>入る</td></tr><tr><td>15</td><td>None</td><td>入らない</td></tr></table>放出5個なので北の割合は 1 ÷ 5 = 0.2 です。未分類の件数は1です。消失記録の検証が済んでいない場合は、消失数を0と判断できません。",
  prior: ["kinaco-fr-step-particle-open-boundary", "流出した辺を一つに決める"],
  file: particlesFile, lines: "L217-L235", api: [], fixture: particleCohort,
  demo: "row = _cohort_row(snapshot, selected, grave_verified=True, **options)\nprint(row['exit_north_fraction'], row['n_grave_unclassified'])",
  before: "row = _cohort_row(snapshot, selected, grave_verified=False, **(options | {'deaths': []}))\n",
  fragment: "north = row['exit_north_fraction']",
  after: "print(north)", task: "検証済みの消失記録がない場合の北の流出割合を row から読み出してください。",
  hint: "北の割合のキーは exit_north_fraction です。", expected: "nan", checks: "assert np.isnan(north)"
});

researchSyntaxStep({
  id: "particle-event-prefix", title: "その時刻までの流出だけを累積する",
  rule: "消失時刻を早い順に並べます。出力時刻より後の消失は集計に入れず、同じ時刻の消失は入れます。bisect_right が切り取りの右端を返します。",
  values: "<table><tr><th>消失時刻</th><th>集計時刻</th><th>切り取る件数</th></tr><tr><td>[10, 20, 20, 30]</td><td>20</td><td>3。時刻20が2件とも入る</td></tr><tr><td>[10, 20, 20, 30]</td><td>9</td><td>0</td></tr></table>放出回と種類ごとに、同じ操作をします。",
  prior: ["kinaco-fr-step-grammar-bisect", "同じ値の最後より右に入る位置"],
  file: particlesFile, lines: "L315-L346", api: [["plume.particles.analyze_releases", "function"]],
  fixture: "from bisect import bisect_right\n",
  demo: "times = [10, 20, 20, 30]\nprint(times[:bisect_right(times, 20)])",
  before: "deaths = [(9, 12, 'north'), (12, 15, 'east'), (20, 16, 'north')]\ntimes = [row[0] for row in deaths]\n",
  fragment: "known = deaths[:bisect_right(times, 12)]",
  after: "print([event[1] for event in known])",
  task: "経過12秒までに始まった2件の流出だけを known に入れてください。",
  hint: "右端は bisect_right(times, 12) です。",
  expected: "[12, 15]", checks: "assert known == [(9, 12, 'north'), (12, 15, 'east')]"
});

const particlePlots = frParticlePython.plots + `

config = SimpleNamespace(shape_zyx=(2, 3, 4), delta_x=2, delta_y=3,
    open_n=True, open_e=False, open_s=False, open_w=False)
rows = [
    dict(release=release, category='ADV', elapsed_hours=elapsed,
         offshore_observed_fraction=0.25, offshore_or_exit_fraction=0.5,
         fresh_released_fraction=0.25, open_exit_fraction=elapsed / 4,
         exit_north_fraction=elapsed / 4)
    for release in (1, 2) for elapsed in (0, 1)
]
result = SimpleNamespace(config=config, categories=('ADV',), release_seconds=(0, 3600),
    scatter_m={(1, 1, 'ADV'): np.array([[2., 3., -2.]]),
               (1, 2, 'ADV'): np.array([[4., 6., -1.]])},
    surface_wet=np.ones((3, 4), dtype=bool), bottom_z_m=-4.,
    grave_verified=True, salt_threshold=32, rows=rows)
colors = release_colors(result.release_seconds)
`;
researchSyntaxStep({
  id: "particle-position-plot", title: "放出から同じ時間がたった粒子の位置を描く",
  rule: "scatter_m は (放出からの時間, 放出番号, 種類) をキーにして位置を持ちます。同じ経過時間でキーを選び、比較します。放出色はモデル開始から何秒で放出したかで決めます。",
  values: "<table><tr><th>キー</th><th>位置 (x, y, z) m</th><th>yz表示で描く点</th></tr><tr><td>(1, 1, 'ADV')</td><td>(2, 3, −2)</td><td>(3, −2)</td></tr><tr><td>(1, 2, 'ADV')</td><td>(4, 6, −1)</td><td>(6, −1)</td></tr></table>同じ放出秒に同じ色を渡せば、図を変えても色で追えます。",
  prior: ["api:matplotlib.axes.Axes.scatter", "点の座標を図に渡す"],
  file: particlesFile, lines: "L347-L397", api: [["plume.particles.plot_release_positions", "function"]],
  fixture: particlePlots,
  demo: "figure = plot_release_positions(result, 1, view='xy', case_label='Demo', xy_window_grid=None, colors=colors)\nprint(figure.axes[0].get_xlabel())",
  fragment: "figure = plot_release_positions(result, 1, view='yz', case_label='Practice', colors=colors)",
  after: "print(figure.axes[0].get_ylabel())",
  task: "模擬ケースの放出1時間後を yz の断面で描いてください。",
  hint: "第2引数は経過時間1です。view には 'yz'、case_label には 'Practice'、colors には用意した色を渡します。",
  expected: "Reference z [m]",
  checks: "assert len(figure.axes) == 1 and figure.axes[0].get_ylim() == (-4, 0)\nnp.testing.assert_allclose(figure.axes[0].collections[0].get_offsets(), [[3, -2]])"
});

researchSyntaxStep({
  id: "particle-fraction-plot", title: "経過時間に沿った割合を0から1の範囲で描く",
  rule: "経過時間を横軸、放出粒子に占める割合を縦軸にします。縦軸が0〜1で共通なら、上までの高さを比較できます。",
  values: "<table><tr><th>経過時間</th><th>放出4個に対する北からの流出</th><th>グラフの値</th></tr><tr><td>0時間</td><td>0個</td><td>0</td></tr><tr><td>1時間</td><td>1個</td><td>0.25</td></tr></table>1種類の入力から3段の図が返ります。上段は沖または流出、中段は塩分しきい値より低い水で観測した粒子、下段は開境界流出です。",
  prior: ["kinaco-fr-step-particle-exit-fraction", "放出数で割って流出割合を作る"],
  file: particlesFile, lines: "L400-L432", api: [["plume.particles.plot_release_fractions", "function"]],
  fixture: particlePlots,
  demo: "figure = plot_release_fractions(result, 'Demo', colors=colors)\nprint(figure.axes[-1].lines[0].get_ydata().tolist())",
  fragment: "figure = plot_release_fractions(result, 'Practice', colors=colors)",
  after: "print(len(figure.axes), figure.axes[-1].get_xlabel())",
  task: "模擬結果を同じ colors で描き、図を figure に受け取ってください。",
  hint: "第1引数は result、第2引数は図の名前 'Practice' です。",
  expected: "3 Hours since release",
  checks: "assert len(figure.axes) == 3 and all(ax.get_ylim() == (0, 1) for ax in figure.axes)\nnp.testing.assert_allclose(figure.axes[-1].lines[0].get_ydata(), [0, 0.25])"
});

researchSyntaxStep({
  id: "particle-boundary-plot", title: "消失記録を検証した場合に開境界ごとの図を作る",
  rule: "検証済み記録があり、開いた辺があるケースだけに、境界別の絵を作ります。条件を満たさない場合は None が返ります。",
  values: "<table><tr><th>検証済みか</th><th>開いている境界</th><th>戻る値</th></tr><tr><td>True</td><td>北</td><td>北の軸がある図</td></tr><tr><td>False</td><td>北</td><td>None</td></tr><tr><td>True</td><td>なし</td><td>None</td></tr></table>流出記録が見つからないケースの図を省く判断と、検証済みの記録で流出が0件という結果を区別できます。",
  prior: ["kinaco-fr-step-particle-fraction-plot", "経過時間に沿った割合の図を描く"],
  file: particlesFile, lines: "L435-L460", api: [["plume.particles.plot_boundary_exits", "function"]],
  fixture: particlePlots,
  demo: "figure = plot_boundary_exits(result, 'Demo', colors=colors)\nprint(figure.axes[0].get_ylabel())",
  before: "result.grave_verified = False\n",
  fragment: "figure = plot_boundary_exits(result, 'Practice', colors=colors)",
  after: "print(figure)", task: "記録の検証がない模擬結果を渡し、戻る値を figure に入れて表示してください。",
  hint: "result、ケース名、colors の順に指定します。",
  expected: "None", checks: "assert figure is None"
});

const particleProjectFixture = frParticlePython.assign + "\n\n" + frParticlePython.boundary + "\n\n" + frParticlePython.cohort + `

import csv
from bisect import bisect_right
from pathlib import Path

releases = [0, 10]
categories = {'ADV': 1, 'ADV_DIFF': 2}
counts = {(release, category): 6 for release in (1, 2) for category in categories}
config = SimpleNamespace(shape_zyx=(2, 3, 4), open_n=True, open_e=True, open_s=False, open_w=False)
groups = {
    (1, 'ADV'): list(range(1, 7)),
    (1, 'ADV_DIFF'): list(range(7, 13)),
    (2, 'ADV'): list(range(13, 19)),
    (2, 'ADV_DIFF'): list(range(19, 25)),
}
events = [
    GraveEvent(10, 1, 1, 10, 2., 3.),
    GraveEvent(20, 7, 2, 20, 4., 2.),
    GraveEvent(20, 13, 1, 10, 4., 3.),
]
def make_snapshot(time):
    if time == 15:
        return None
    removed = {event.particle_id for event in events if event.seconds <= time}
    particles = [(particle, categories[name], time - releases[release - 1])
                 for (release, name), ids in groups.items() if time >= releases[release - 1]
                 for particle in ids if particle not in removed]
    ids, kinds, ages = np.array(particles).T
    coords = np.tile([1., 2., 0.5], (len(ids), 1))
    return SimpleNamespace(ids=ids, category=kinds, age_s=ages,
        coordinates_grid=coords, coordinates_m=coords * [2., 3., -4.],
        probe_s=np.full(len(ids), 30.))

times = [10, 15, 20]
snapshots = {time: make_snapshot(time) for time in times}
fields = ['time', 'release', 'category', 'present_fraction', 'north_fraction', 'east_fraction', 'unclassified']
`;

const particleProjectExpected = `time,release,category,present_fraction,north_fraction,east_fraction,unclassified
10,1,ADV,0.8333,0.1667,0.0000,0
10,1,ADV_DIFF,1.0000,0.0000,0.0000,0
10,2,ADV,1.0000,0.0000,0.0000,0
10,2,ADV_DIFF,1.0000,0.0000,0.0000,0
15,1,ADV,nan,0.1667,0.0000,0
15,1,ADV_DIFF,nan,0.0000,0.0000,0
15,2,ADV,nan,0.0000,0.0000,0
15,2,ADV_DIFF,nan,0.0000,0.0000,0
20,1,ADV,0.8333,0.1667,0.0000,0
20,1,ADV_DIFF,0.8333,0.0000,0.1667,0
20,2,ADV,0.8333,0.0000,0.0000,1
20,2,ADV_DIFF,1.0000,0.0000,0.0000,0`;
const particleProjectEnd = "\nreport(Path('release_table.csv'))\nprint(Path('release_table.csv').read_text().strip())";
kinacoLesson(kinacoFr, "fr-particles", "まとめ｜24個の模擬粒子から放出回別のCSVを作る",
  "放出回と種類で粒子を分け、観測した残存率と境界別の流出割合を保存する。",
  "<p>模擬ケースは0秒と10秒の2回に放出し、各回で ADV・ADV_DIFF が6個ずつです。ADV は流れだけで動く種類、ADV_DIFF は流れと拡散を含む種類です。<a href='index.html?lesson=kinaco-fr-step-particle-assign-release'>年齢から放出回を照合</a>し、<a href='index.html?lesson=kinaco-fr-step-particle-open-boundary'>消失座標を辺に分類</a>して、<a href='index.html?lesson=kinaco-fr-step-particle-event-prefix'>その時刻までの件数を累積</a>します。</p>",
  "<table><tr><th>時刻</th><th>起きること</th><th>表に書く変化</th></tr><tr><td>10秒</td><td>第1回のADVのID1が北から出た</td><td>第1回のADVの残存は5/6、北は1/6</td></tr><tr><td>15秒</td><td>粒子ファイルが欠けている</td><td>残存率は nan。検証済み消失記録の北1/6は残る</td></tr><tr><td>20秒</td><td>第1回のADV_DIFFのID7が東、ID13は北東の角</td><td>第1回のADV_DIFFの東は1/6。第2回のADVの未分類は1件</td></tr></table><p>CSVには時刻順、放出番号順、種類順で12行を保存します。模擬の消失イベントは検証済みの形式を仮定しています。実際のGRAVEバイナリの形式は検証していません。</p>",
  "report(path) を作ります。用意した times・snapshots・events を使って、時刻、放出番号、種類、残存割合、北・東の流出割合、未分類件数を fields の順でCSVへ書いてください。割合は小数点以下4桁です。保存された表が出力欄に表示されます。",
  "各時刻の行を作る前に、その時刻までのイベントを放出番号と種類で集めます。snapshot が None のときは selected も None を渡します。_cohort_row の n_present を n_released で割ります。",
  {
    fixture: particleProjectFixture,
    example: "snapshot = snapshots[10]\nmask = (assign_release(10, snapshot.age_s, releases, 0) == 1) & (snapshot.category == 1)\nprint(snapshot.ids[mask].tolist())",
    starter: "def report(path):\n    # 時刻、放出回、粒子の種類ごとにCSVの行を作る\n    ...\n" + particleProjectEnd,
    solution: `def report(path):
    exit_groups = {}
    for event in events:
        release = assign_release(event.seconds, [event.age_s], releases, 0).item()
        side = exit_boundary(event, config)
        exit_groups.setdefault((release, event.category), []).append((event.seconds, event.particle_id, side))

    with path.open('w', newline='', encoding='utf-8') as stream:
        writer = csv.writer(stream, lineterminator='\\n')
        writer.writerow(fields)
        for time in times:
            snapshot = snapshots[time]
            membership = assign_release(time, snapshot.age_s, releases, 0) if snapshot is not None else None
            for release, began in enumerate(releases, 1):
                if began > time:
                    break
                for name, category in categories.items():
                    deaths = sorted(exit_groups.get((release, category), []))
                    end = bisect_right([death[0] for death in deaths], time)
                    selected = (membership == release) & (snapshot.category == category) if snapshot is not None else None
                    row = _cohort_row(snapshot, selected, elapsed=time - began, release=release, start=began,
                        category=name, count=counts[release, name], mouth_y=1, salt_threshold=32,
                        deaths=deaths[:end], grave_verified=True)
                    present = row['n_present'] / row['n_released']
                    writer.writerow([time, release, name, f'{present:.4f}',
                        f"{row['exit_north_fraction']:.4f}", f"{row['exit_east_fraction']:.4f}",
                        row['n_grave_unclassified']])
` + particleProjectEnd,
    expected: particleProjectExpected,
    checks: "assert callable(report)\nassert Path('release_table.csv').read_text().strip() == " + JSON.stringify(particleProjectExpected)
  });

researchSyntaxStep({
  id: "particle-grave-csv", title: "検証済みの消失記録をCSVから読む",
  rule: "研究側の読込関数には、検証済みの形式へ変換したCSVを渡します。ヘッダーが必要な6欄を持つことを確かめ、1行ずつ数字に直して返します。",
  values: "<table><tr><th>行</th><th>読み取る数</th><th>意味</th></tr><tr><td>20,13,1,10,4,3</td><td>seconds=20、particle_id=13、category=1、age_s=10、x_grid=4、y_grid=3</td><td>モデル開始から20秒で、10秒前に生まれた粒子13の記録</td></tr></table>CSVの読み方を学ぶ模擬例です。実物のGRAVEバイナリの並びはこの教材では検証していません。",
  prior: ["api:csv.DictReader", "ヘッダーの名前で列を読めるようにする"],
  file: particlesFile, lines: "L165-L174", api: [["plume.particles.read_grave_csv", "function"]],
  fixture: frParticlePython.boundary + "\nheader = 'seconds,id,category,age_s,x_grid,y_grid\\n'",
  demo: "file = Path('demo.csv')\nfile.write_text(header + '20,13,1,10,4,3\\n')\nrecords = list(read_grave_csv(file))\nprint(records[0].particle_id)",
  before: "file = Path('practice.csv')\nfile.write_text(header + '18,7,2,8,3,2\\n18,8,2,8,3,3\\n')\n",
  fragment: "records = list(read_grave_csv(file))",
  after: "print([event.particle_id for event in records])",
  task: "模擬の消失記録2行を読み、records に並べて保存してください。",
  hint: "read_grave_csv(file) は順番に値を渡すので、全行を手元に置くときは list() の括弧内に書きます。",
  expected: "[7, 8]", checks: "assert [event.particle_id for event in records] == [7, 8]\nassert records[0].seconds == 18 and records[1].y_grid == 3"
});

researchSyntaxStep({
  id: "particle-release-colors", title: "同じ放出時刻には同じ色を割り当てる",
  rule: "比べるケースに出る放出時刻を先に一つの並びへまとめ、時刻ごとに色を作ります。両方の図で同じ対応表を使うと、同じ色が同じ放出時刻を指します。",
  values: "<table><tr><th>ケース</th><th>モデル開始からの秒</th><th>共有する色のキー</th></tr><tr><td>比較元</td><td>0、3600</td><td>0、3600</td></tr><tr><td>比較先</td><td>3600、7200</td><td>3600、7200</td></tr></table>キー3600に同じ色が入ります。同じ秒数を複数渡しても色は1つです。",
  prior: ["fundamentals-dict-key-loop", "辞書のキーと値を読み取る"],
  file: particlesFile, lines: "L347-L352", api: [["plume.particles.release_colors", "function"]], fixture: frParticlePython.plots,
  demo: "colors = release_colors([0, 3600, 3600, 7200])\nprint(list(colors))",
  before: "times = [1800, 3600, 1800, 5400]\n",
  fragment: "colors = release_colors(times)",
  after: "print(list(colors))", task: "ケースを合わせた times に対し、共有する色の辞書を作ってください。",
  hint: "2回出た1800秒もキーとして1個にまとまります。",
  expected: "[1800, 3600, 5400]", checks: "assert list(colors) == [1800, 3600, 5400]\nassert len(colors[1800]) == 4"
});
