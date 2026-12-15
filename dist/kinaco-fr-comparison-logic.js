/* research-history: plume.interface_band */
const comparisonFile = "plume/fr_comparison.py";
const interfaceFile = "plume/interface_band.py";
const comparisonPython = frComparisonPython.settings + "\n\n" + frComparisonPython.listing;
const comparisonGeometry = comparisonPython + "\n\n" + frComparisonPython.geometry + `

kinaco = SimpleNamespace(Run=lambda path: SimpleNamespace(delta_x=2., delta_y=3., delta_z=1.))
case = Path('case-a')
case.mkdir(exist_ok=True)
(case / 'RUNINFO').write_text('&parameters eq_of_state=1 /')
shape = (2, 2, 3)
np.ones(shape, dtype=np.int8).tofile(case / 'TOPOMASK')
settings = FrComparisonSettings(nx=3, ny=2, nz=2, x_index=0, surface_index=1,
    mouth_x=slice(0, 3), mouth_z=slice(0, 2), mouth_y=0)
`;
const comparisonMouth = comparisonGeometry + "\nimport matplotlib.pyplot as plt\n_CASE_NAMES = {str(n) for n in range(1, 9)}\n\n"
  + frComparisonPython.mouth + `

from dataclasses import replace
other = Path('case-b')
other.mkdir(exist_ok=True)
(other / 'RUNINFO').write_text('&parameters eq_of_state=1 /')
np.ones(shape, dtype=np.int8).tofile(other / 'TOPOMASK')
for directory, values in [(case, [1., 2.]), (other, [2., 3.])]:
    (directory / 'V').mkdir(exist_ok=True)
    for time, value in zip(('000', '010'), values):
        np.full(shape, value, dtype='>f4').tofile(directory / 'V' / ('V.' + time))
settings = replace(settings, output_dir=Path('comparison'), case_dirs={'A': case, 'B': other},
    case_number_by_label={'A': 1, 'B': 2}, show_figures=False, dpi=48)
`;
const comparisonBands = "import numpy as np\n\n" + frComparisonPython.bands + `

salt = np.array([[34., 35.], [31., 35.], [33., 35.], [30., 35.]])
flux = np.array([[2., 1.], [4., 1.], [-1., 1.]])
z_center = [-7., -4., -2., -1.]
`;
const comparisonProfile = comparisonBands + "\n\n" + frComparisonPython.settings + "\nimport matplotlib.pyplot as plt\n"
  + frComparisonPython.plots + "\n_CASE_NAMES = {str(n) for n in range(1, 9)}\n" + frComparisonPython.mouth.split("SALINITY_RATIO_GRAVITY")[0] + `

settings = FrComparisonSettings(interface_s=32, band_width=1, x_index=0, dpi=54, figsize=(4, 3))
centers = np.array([1., 3.])
widths = np.array([2., 2.])
records = [{'geo': {'y_edges': [0., 2., 4.]}, 'profiles': np.array([[0., -2.], [4., 1.]])}]
`;

researchSyntaxStep({
  id: "comparison-settings", title: "ケース比較で使う設定を一つの値にまとめる",
  rule: "格子の数、河口の位置、使う時刻の範囲を FrComparisonSettings に渡します。その値を他の関数に渡すと、読込・集計・描画が同じ設定を使えます。",
  values: "<table><tr><th>名前</th><th>見本の値</th><th>使う内容</th></tr><tr><td>nx</td><td>4</td><td>x方向に4セル</td></tr><tr><td>mouth_x</td><td>slice(1, 3)</td><td>河口のx番号は1と2</td></tr><tr><td>time_selection</td><td>slice(0, 2)</td><td>そろえた時刻の最初の2件</td></tr></table>模擬格子用に値を指定します。settings.nx は属性を読む書き方です。研究の河道は x=70〜75 の6列です。<code>slice(70, 76)</code> は70から始まり、76の手前で止まります。河道の6列を使う根拠は <code>topo[:,:,70:76]</code> です。<a href='https://github.com/Yuto-wati/river-plume-research/blob/2b144190bf3301766eb10240264f320f58894b8c/experiments/Fr/setup/makesetting.ipynb'>研究の格子設定</a>",
  prior: ["kinaco-fr-step-grammar-default-factory", "設定の項目に既定値を入れる"],
  file: comparisonFile, lines: "L31-L95", api: [["plume.fr_comparison.FrComparisonSettings", "class"]],
  fixture: frComparisonPython.settings,
  demo: "s = FrComparisonSettings(nx=4, mouth_x=slice(1, 3), time_selection=slice(0, 2))\nprint(s.nx, list(range(s.nx)[s.mouth_x]), [0, 10, 20][s.time_selection])",
  before: "x_count = 5\n",
  fragment: "settings = FrComparisonSettings(nx=x_count, mouth_x=slice(2, 5), time_selection=slice(1, 3))",
  after: "print(list(range(settings.nx)[settings.mouth_x]), [0, 10, 20, 30][settings.time_selection])",
  task: "x方向5セル、河口は2〜4、共通時刻の2件目と3件目を使う設定を作ってください。",
  hint: "slice の2番目は区間に入らない位置です。",
  expected: "[2, 3, 4] [10, 20]", checks: "assert settings.nx == 5 and settings.mouth_x == slice(2, 5) and settings.time_selection == slice(1, 3)"
});

researchSyntaxStep({
  id: "comparison-list-files", title: "時刻をキーとしてケースのファイルを並べる",
  rule: "変数名とドットが先頭にあるファイルを探します。その後にある時刻は数字で始まり、数字とアンダースコアで構成されます。時刻文字列が辞書のキー、パスが値です。",
  values: "<table><tr><th>名前</th><th>Vとして選ぶか</th><th>キー</th></tr><tr><td>V.000</td><td>選ぶ</td><td>'000'</td></tr><tr><td>V.000_000010</td><td>選ぶ</td><td>'000_000010'</td></tr><tr><td>V.notes</td><td>除く</td><td>なし</td></tr></table>ファイルの値は読まず、後で探せる名前を集めます。",
  prior: ["kinaco-fr-step-grammar-filename-regex", "解析ファイルの名前を読む"],
  file: comparisonFile, lines: "L98-L108", api: [["plume.fr_comparison.list_files", "function"]],
  fixture: comparisonPython + "\ncase = Path('case')\n(case / 'V').mkdir(parents=True, exist_ok=True)\nfor name in ('V.000', 'V.000_000010', 'V.help'):\n    (case / 'V' / name).touch()",
  demo: "maps = list_files(case, 'V')\nprint(maps['000'].name)",
  before: "variable = 'V'\n",
  fragment: "maps = list_files(case, variable)", after: "print(sorted(maps))",
  task: "模擬ケースの V ファイルを時刻別に集め、キーを並べてください。",
  hint: "第1引数は V フォルダーの親です。第2引数は変数名です。",
  expected: "['000', '000_000010']", checks: "assert maps == {stamp: case / 'V' / ('V.' + stamp) for stamp in ('000', '000_000010')}"
});

researchSyntaxStep({
  id: "comparison-align", title: "時刻がずれたケースを止めるか共通時刻に絞る",
  rule: "strict_times=True なら先頭ケースと別ケースで時刻が異なると止まります。False なら全ケースにある時刻だけを残し、除いた数を表示します。そのあと時刻の範囲を選びます。",
  values: "<table><tr><th>ケース</th><th>見本のキー</th><th>共通時刻</th></tr><tr><td>A</td><td>000、010、020</td><td rowspan='2'>010、020。Aの000を除く</td></tr><tr><td>B</td><td>010、020</td></tr></table>厳密な指定では、Bの missing_vs_first が ['000'] になる ValueError です。",
  prior: ["kinaco-fr-step-common-times", "ケースに共通する時刻を求める"],
  file: comparisonFile, lines: "L111-L127", api: [["plume.fr_comparison.align_times", "function"]],
  fixture: comparisonPython + "\nmaps = {'A': {'000': None, '010': None, '020': None}, 'B': {'010': None, '020': None}}",
  demo: "settings = FrComparisonSettings(strict_times=False)\nprint(align_times(settings, maps))",
  before: "settings = FrComparisonSettings(strict_times=False, time_selection=slice(1, None))\n",
  fragment: "stamps = align_times(settings, maps)", after: "print(stamps)",
  task: "用意した設定で共通時刻をそろえ、範囲指定で残る時刻を表示してください。",
  hint: "align_times の第1引数が設定、第2引数がファイルの辞書です。",
  expected: "A: 共通時刻にない 1 出力を除外\n['020']",
  checks: "assert stamps == ['020']\ntry:\n    align_times(FrComparisonSettings(), maps)\nexcept ValueError as error:\n    assert 'missing_vs_first' in str(error)\nelse:\n    raise AssertionError('厳密比較が時刻差を見逃しました')"
});

researchSyntaxStep({
  id: "comparison-metric", title: "格子幅に掛ける倍率を方向ごとに読む",
  rule: "METRIC は基準幅に掛ける倍率です。方向のセル数と同じ個数の数字ならそのまま読みます。ファイルが無ければ各倍率を1にします。",
  values: "<table><tr><th>zの基準幅</th><th>ファイルの倍率</th><th>実際の厚さ</th></tr><tr><td>1 m</td><td>[1, 2]</td><td>[1, 2] m</td></tr><tr><td>1 m</td><td>ファイルなし</td><td>[1, 1] m</td></tr></table>横方向の2次元データは、他方向へ値が変わらず、1方向の並びへ分離できる場合にだけ受け付けます。",
  prior: ["kinaco-grid", "格子幅と形の読み方"],
  file: comparisonFile, lines: "L145-L159", api: [["plume.fr_comparison.metric_vector", "function"]],
  fixture: comparisonGeometry,
  demo: "print(metric_vector(settings, case, 'z', 2).tolist())",
  before: "np.array([1.5, 2.5], dtype='>f8').tofile(case / 'METRIC_Z')\n",
  fragment: "factors = metric_vector(settings, case, 'z', 2)", after: "print(factors.tolist())",
  task: "模擬ケースの2層分の z 方向の倍率を読み取ってください。",
  hint: "方向は小文字の 'z'、必要な個数は2です。",
  expected: "[1.5, 2.5]", checks: "np.testing.assert_allclose(factors, [1.5, 2.5])"
});

researchSyntaxStep({
  id: "comparison-load-geometry", title: "ケースの層の端を基準面からの高さに直す",
  rule: "厚さの累積で下端からの距離を出します。各端から全体の厚さを引くと、最も上の端が0になります。陸と水の配列も同じ格子の形で読みます。",
  values: "<table><tr><th>下からの層厚</th><th>下端からの距離</th><th>上端を0にした高さ</th></tr><tr><td>1、2 m</td><td>[0, 1, 3]</td><td>[-3, -2, 0] m</td></tr></table>幅には METRIC を掛けます。すでに掛けた値を RUNINFO の読込結果が返す版では設定で二重適用を防ぎます。例の RUNINFO とマスクは模擬です。",
  prior: ["kinaco-fr-step-comparison-metric", "基準幅に掛ける倍率"],
  file: comparisonFile, lines: "L172-L216", api: [["plume.fr_comparison.load_geometry", "function"]],
  fixture: comparisonGeometry,
  demo: "np.array([1., 2.], dtype='>f8').tofile(case / 'METRIC_Z')\nprint(load_geometry(settings, case)['z_edges'].tolist())",
  before: "np.array([1.5, 2.5], dtype='>f8').tofile(case / 'METRIC_Z')\n",
  fragment: "geo = load_geometry(settings, case)", after: "print(geo['z_edges'].tolist())",
  task: "下から1.5 m、2.5 m の2層を持つケースの端の高さを得てください。",
  hint: "戻り値の辞書から z_edges を読む表示行は用意してあります。",
  expected: "[-4.0, -2.5, 0.0]", checks: "np.testing.assert_allclose(geo['z_edges'], [-4, -2.5, 0])\nassert geo['wet_mouth'].shape == (2, 3)"
});

researchSyntaxStep({
  id: "comparison-collect-mouth", title: "共通時刻の河口流速をケースごとに集計する",
  rule: "ケースと時刻を決めてVの河口断面を選び、流速に区画の面積を掛けて足します。流量を全水面積で割ると面積加重平均です。水の区画に欠測が一つでもあれば、その時刻の流速と流量には NaN が入ります。",
  values: "<table><tr><th>ケースと時刻</th><th>各区画の速さ</th><th>面積</th><th>流量と平均</th></tr><tr><td>Aの000</td><td>6区画すべて1 m/s</td><td>各2 m²</td><td>12 m³/s、1 m/s</td></tr><tr><td>Bの000</td><td>すべて2 m/s</td><td>各2 m²</td><td>24 m³/s、2 m/s</td></tr></table>Fr はこの例では塩分比で得た換算重力を使います。幅や速度は教材用の模擬入力です。",
  prior: ["call-9876dfcac2209e", "単一ケースの河口Frを調べる"],
  file: comparisonFile, lines: "L305-L361", api: [["plume.fr_comparison.collect_mouth", "function"]],
  fixture: comparisonMouth,
  demo: "comparison = collect_mouth(settings)\nprint(comparison.results['A']['Q_ref'].tolist())",
  fragment: "comparison = collect_mouth(settings)", after: "print(comparison.results['B']['Q_ref'].tolist())",
  task: "用意した2ケースをまとめて処理し、Bの時刻順の基準面積流量を表示してください。",
  hint: "collect_mouth(settings) が返す値を comparison に受け取ります。",
  expected: "A: 河口の2時刻を保存\nB: 河口の2時刻を保存\n[24.0, 36.0]",
  checks: "np.testing.assert_allclose(comparison.results['B']['Q_ref'], [24, 36])\nassert comparison.stamps == ['000', '010']"
});

researchSyntaxStep({
  id: "comparison-reload-mouth", title: "保存した時刻を照合して河口の比較表を戻す",
  rule: "描画セルは保存したNPZを開きます。各ケースの時刻一覧が共通時刻のファイルと一致することを確かめてから、流速・流量などの列を取り出します。",
  values: "<table><tr><th>ファイル</th><th>見本の役割</th></tr><tr><td>processed_times_1-2.npy</td><td>時刻一覧 ['000', '010']</td></tr><tr><td>mouth.B_2.npz</td><td>Bの時刻と、その2時刻の平均流速 [2.0, 3.0]</td></tr></table>一つでも時刻が違うと ValueError です。同じ設定から河口計算をやり直して揃えます。",
  prior: ["kinaco-fr-step-comparison-collect-mouth", "比較用NPZを計算して保存する"],
  file: comparisonFile, lines: "L364-L378", api: [["plume.fr_comparison.load_mouth_comparison", "function"]],
  fixture: comparisonMouth + "\nfrom contextlib import redirect_stdout\nfrom io import StringIO\nwith redirect_stdout(StringIO()):\n    collect_mouth(settings)",
  demo: "saved = load_mouth_comparison(settings)\nprint(saved.stamps, saved.results['B']['mean_V'].tolist())",
  fragment: "saved = load_mouth_comparison(settings)", after: "print(saved.results['A']['mean_V'].tolist())",
  task: "保存済みの比較を saved に読み直し、ケースAの平均流速を表示してください。",
  hint: "同じ settings を load_mouth_comparison へ渡します。",
  expected: "[1.0, 2.0]", checks: "assert saved.stamps == ['000', '010']\nnp.testing.assert_allclose(saved.results['A']['mean_V'], [1, 2])"
});

researchSyntaxStep({
  id: "comparison-draw-mouth", title: "保存した比較表から選んだ列だけを描く",
  rule: "draw_mouth_result の key に選んだ列名を渡すと、各ケースの同じ列を同じ図にします。Fr の図には基準の1を補助線で描きます。",
  values: "<table><tr><th>key</th><th>選ぶ数</th><th>横軸</th></tr><tr><td>mean_V</td><td>ケース別平均流速</td><td rowspan='3'>選んだ時刻の順番0、1</td></tr><tr><td>Q_ref</td><td>ケース別基準面積流量</td></tr><tr><td>Fr</td><td>ケース別河口Fr</td></tr></table>練習では make_png=True、show_figures=False です。関数はPNGを保存して図を閉じ、表示用にはファイル名を読みます。",
  prior: ["kinaco-fr-step-comparison-reload-mouth", "保存した比較値を読む"],
  file: comparisonFile, lines: "L381-L402", api: [["plume.fr_comparison.draw_mouth_result", "function"]],
  fixture: comparisonMouth + "\nfrom contextlib import redirect_stdout\nfrom io import StringIO\nwith redirect_stdout(StringIO()):\n    comparison = collect_mouth(settings)",
  demo: "draw_mouth_result(settings, comparison, 'mean_V')\nprint(sorted(p.name for p in (comparison.folder / 'png').glob('*')))",
  fragment: "saved = draw_mouth_result(settings, comparison, 'Fr')",
  after: "print(sorted(p.name for p in (comparison.folder / 'png').glob('*')))",
  task: "二つのケースを比べる河口FrのPNGを作ってください。",
  hint: "第3引数を文字列 'Fr' にします。",
  expected: "['Mouth_Froude_number_comparison_1-2.png']",
  checks: "assert saved is None\nassert result_path(comparison.folder / 'png' / 'Mouth_Froude_number_comparison.png', '1-2').is_file()\nassert not (comparison.folder / 'png' / 'Mouth_velocity_comparison_1-2.png').exists()"
});

researchSyntaxStep({
  id: "comparison-nearest-cell", title: "32 psuを範囲に含む水柱で最も近いセルを選ぶ",
  rule: "一つの水柱にある有限な塩分の最小と最大の間に基準値がある場合だけ、差が最小のセルを一つ選びます。同じ差なら、下から数えた番号が小さい方です。",
  values: "<table><tr><th>水柱</th><th>下からの塩分</th><th>結果</th></tr><tr><td>0</td><td>34、31、33、30</td><td>31と33はどちらも差1。下の31を選ぶ</td></tr><tr><td>1</td><td>すべて35</td><td>32を含まないので選ばない。距離は NaN</td></tr></table>戻り値は選んだセルを True にする二次元配列と、各列の塩分差です。",
  prior: ["kinaco-fr-step-nearest-column-cell", "差が最小のセルを選ぶ"],
  file: interfaceFile, lines: "L14-L31", api: [["plume.interface_band.nearest_salinity_cells", "function"]],
  fixture: comparisonBands,
  demo: "selected, distance = nearest_salinity_cells(salt, 32)\nprint(np.nonzero(selected)[0].tolist(), distance.tolist())",
  before: "threshold = 33\n",
  fragment: "selected, distance = nearest_salinity_cells(salt, threshold)",
  after: "print(np.nonzero(selected)[0].tolist(), distance.tolist())",
  task: "同じ模擬断面で基準を33 psuにし、選んだ高さと差を表示してください。",
  hint: "第2引数に threshold を渡します。",
  expected: "[2] [0.0, nan]", checks: "assert np.nonzero(selected)[0].tolist() == [2] and np.isnan(distance[1])"
});

researchSyntaxStep({
  id: "comparison-crossing-band", title: "複数の塩分境界をまとめて面の帯を集計する",
  rule: "隣接するセルのうち一方が32以下でもう一方が32超なら、間にある面を選びます。それぞれの上下に指定した幅だけ足し、重なる面は一度だけ数えます。選んだ面に欠測がある列は NaN です。",
  values: "<table><tr><th>位置</th><th>挟む塩分</th><th>フラックス</th></tr><tr><td>面0</td><td>34と31</td><td>2</td></tr><tr><td>面1</td><td>31と33</td><td>4</td></tr><tr><td>面2</td><td>33と30</td><td>−1</td></tr></table>3面を足すと5です。右の列はすべて35なので境界がなく NaN です。",
  prior: ["kinaco-fr-step-band-union", "重なった面を一度だけ選ぶ"],
  file: interfaceFile, lines: "L73-L99", api: [["plume.interface_band.interface_band_sum", "function"]],
  fixture: comparisonBands,
  demo: "out, crossings, band = interface_band_sum(salt, flux, 32, 0)\nprint(out.tolist())",
  before: "flux[1, 0] = np.nan\n",
  fragment: "out, crossings, band = interface_band_sum(salt, flux, 32, 1)",
  after: "print(out.tolist(), band[:, 0].tolist())",
  task: "上下幅1の帯を選び、選んだ面に欠測がある左列も NaN になることを確認してください。",
  hint: "第4引数は幅の個数1です。",
  expected: "[nan, nan] [True, True, True]",
  checks: "assert np.isnan(out).all() and band[:, 0].all() and not band[:, 1].any()"
});

researchSyntaxStep({
  id: "comparison-center-band", title: "中心に保存した値を境界の上または下のセルで集計する",
  rule: "乱流量のようにセル中心にある値を足す場合は、境界の上側か下側のセルを選びます。面にある鉛直フラックスとは、対応する行数が1つ違います。",
  values: "<table><tr><th>境界</th><th>upperで選ぶ行</th><th>lowerで選ぶ行</th></tr><tr><td>面0</td><td>1</td><td>0</td></tr><tr><td>面1</td><td>2</td><td>1</td></tr><tr><td>面2</td><td>3</td><td>2</td></tr></table>中心の値 [2, 4, 6, 8]、幅0では upper の合計は18、lower は12です。右列は選ばれません。",
  prior: ["kinaco-fr-step-comparison-crossing-band", "面で塩分境界を選ぶ"],
  file: interfaceFile, lines: "L349-L368", api: [["plume.interface_band.center_interface_band_sum", "function"]],
  fixture: comparisonBands + "\ncenter_values = np.array([[2., 1.], [4., 1.], [6., 1.], [8., 1.]])",
  demo: "out, _, band = center_interface_band_sum(salt, center_values, 32, 0, 'upper')\nprint(out.tolist())",
  fragment: "out, _, band = center_interface_band_sum(salt, center_values, 32, 0, 'lower')",
  after: "print(out.tolist())",
  task: "基準32、幅0で、境界の直下にある中心の値を足してください。",
  hint: "最後の引数は 'lower' です。",
  expected: "[12.0, nan]", checks: "assert out[0] == 12 and np.isnan(out[1])\nassert band[:, 0].tolist() == [True, True, True, False]"
});

researchSyntaxStep({
  id: "comparison-nearest-flux", title: "最近傍のセルに高さが近い一つの面を選ぶ",
  rule: "塩分が最近いセルを一つ選びます。そのセルの高さを、面の高さと比べて一番近い面を決めます。複数の境界を全部数える方法は crossing の練習で扱いました。",
  values: "<table><tr><th>同じ左列で使う方法</th><th>起点の面</th><th>幅0で得る合計</th></tr><tr><td>境界をすべて選ぶ</td><td>0、1、2</td><td>2 + 4 − 1 = 5</td></tr><tr><td>最近傍の塩分セルを一つ選ぶ</td><td>セル1の高さは−4 m。面の高さは−5.5、−3、−1.5 mで面1が最も近い</td><td>4</td></tr></table>複数の境界をすべて対象にするなら前者、代表点一つの周囲を調べるなら後者を使えます。",
  prior: ["kinaco-fr-step-nearest-flux-height", "中心の高さから近い面を選ぶ"],
  file: interfaceFile, lines: "L56-L70", api: [["plume.interface_band.nearest_flux_band_sum", "function"]],
  fixture: comparisonBands,
  demo: "out, _, band = nearest_flux_band_sum(salt, flux, 32, 0, z_center)\nprint(out.tolist())",
  fragment: "out, _, band = nearest_flux_band_sum(salt, flux, 32, 1, z_center)",
  after: "print(out.tolist())",
  task: "同じ起点から上下幅1の面を集めてください。",
  hint: "第4引数を1、第5引数を z_center にします。",
  expected: "[5.0, nan]", checks: "assert out[0] == 5 and np.isnan(out[1]) and band[:, 0].all()"
});

researchSyntaxStep({
  id: "comparison-profile-limits", title: "複数時刻で一つの表示範囲を使う",
  rule: "横軸は全ケースの同じ格子数までの位置を含めます。線形の縦軸は0と有限な最小・最大を含め、全体の幅の5%を端へ足して余白にします。",
  values: "<table><tr><th>表示する値</th><th>横軸</th><th>線形の縦軸</th></tr><tr><td>0、−2、4、1</td><td>格子2個で0〜4 m</td><td>−2から4までの幅6、余白0.3。−2.3〜4.3</td></tr></table>対数軸では0以下が描けないため、有限な正の値から範囲を決めます。",
  prior: ["kinaco-fr-step-nearest-log-limits", "対数軸の範囲を決める"],
  file: interfaceFile, lines: "L116-L165", api: [["plume.interface_band.profile_plot_limits", "function"]],
  fixture: comparisonProfile,
  demo: "print(profile_plot_limits(records, 2, None, scale='linear'))",
  before: "records[0]['profiles'] = np.array([[-3., 0.], [7., 1.]])\n",
  fragment: "xlim, ylim = profile_plot_limits(records, 2, None, scale='linear')",
  after: "print(xlim, ylim)", task: "模擬の全時刻で共通の線形の範囲を求めてください。",
  hint: "手動の縦軸を指定しないので第3引数に None を渡します。",
  expected: "(0.0, 4.0) (-3.5, 7.5)", checks: "assert xlim == (0, 4) and ylim == (-3.5, 7.5)"
});

researchSyntaxStep({
  id: "comparison-profile-frame", title: "各格子の合計を棒の高さとして保存する",
  rule: "yの格子中心が棒の位置、区画幅が棒の幅、界面帯の集計値が棒の高さです。線形の縦軸なら負の棒も描きます。欠測の棒は飛ばします。",
  values: "<table><tr><th>格子中心</th><th>幅</th><th>集計値</th></tr><tr><td>1 m</td><td>2 m</td><td>4</td></tr><tr><td>3 m</td><td>2 m</td><td>−2</td></tr></table>同じ範囲を全フレームに渡せば棒の高さを比較できます。戻り値は None で、作った画像は指定先にあります。",
  prior: ["kinaco-fr-step-comparison-profile-limits", "全時刻で共通の表示範囲を選ぶ"],
  file: interfaceFile, lines: "L168-L193", api: [["plume.interface_band.plot_interface_profile", "function"]],
  fixture: comparisonProfile + "\nxlim, ylim = (0, 4), (-3, 5)\nsummed = np.array([4., -2.])\n",
  demo: "path = Path('demo.png')\nplot_interface_profile(settings, centers, widths, summed, 'A', '000', 0, path, xlim, ylim, scale='linear')\nprint(path.is_file())",
  before: "path = Path('practice.png')\n",
  fragment: "plot_interface_profile(settings, centers, widths, summed, 'B', '010', 1, path, xlim, ylim, scale='linear')",
  after: "print(path.name, path.is_file())",
  task: "Bの時刻010を、指定された共通範囲の線形グラフとして保存してください。",
  hint: "ケース名の次は時刻の文字列、ループ番号、保存先です。",
  expected: "practice.png True", checks: "assert path.is_file() and path.stat().st_size > 8"
});

researchSyntaxStep({
  id: "comparison-profile-gif", title: "選んだ時刻のPNGだけをGIFにする",
  rule: "時刻の並びからPNGを探す順序を決めます。フォルダーに過去の画像があっても、渡した時刻の画像だけをアニメーションに使います。",
  values: "<table><tr><th>ある画像の時刻</th><th>渡す時刻の順</th><th>GIFの順</th></tr><tr><td>000、010、020</td><td>020、000</td><td>020、000</td></tr></table>fps=10 なら1秒を10枚に分け、各フレームは100ミリ秒です。",
  prior: ["kinaco-fr-step-grammar-yield", "フレームを一件ずつ読み進める"],
  file: interfaceFile, lines: "L196-L232", api: [["plume.interface_band.save_interface_gif", "function"]],
  fixture: comparisonProfile + "\nfrom PIL import Image\nframe_dir = Path('frames')\nframe_dir.mkdir(exist_ok=True)\nfor stamp, color in [('000', 'red'), ('010', 'green'), ('020', 'blue')]:\n    with Image.new('RGB', (3, 2), color) as frame:\n        frame.save(frame_dir / f'flux.{stamp}_2.png')\n",
  demo: "gif_path = save_interface_gif(settings, frame_dir, Path('demo.gif'), ['000', '010'], 10, case_number=2, frame_prefix='flux')\nwith Image.open(gif_path) as gif:\n    print(gif.n_frames)",
  before: "stamps = ['020', '000']\n",
  fragment: "gif_path = save_interface_gif(settings, frame_dir, Path('selected.gif'), stamps, 10, case_number=2, frame_prefix='flux')",
  after: "with Image.open(gif_path) as gif:\n    print(gif_path.name, gif.n_frames, gif.info['duration'])",
  task: "ケース2の指定時刻をこの順で使い、毎秒10枚の selected.gif を作ってください。",
  hint: "case_number=2 と frame_prefix='flux' が保存済みの名前に対応します。",
  expected: "selected.gif 2 100",
  checks: "with Image.open(gif_path) as gif:\n    assert gif.n_frames == 2 and gif.convert('RGB').getpixel((0, 0)) == (0, 0, 255)\n    gif.seek(1)\n    assert gif.convert('RGB').getpixel((0, 0)) == (255, 0, 0)"
});

const compareBandExpected = "case,stamp,left,right\nA,010,5.0,nan\nA,020,10.0,nan\nB,010,15.0,nan\nB,020,20.0,nan";
const compareBandEnd = "\nwrite_comparison(Path('bands.csv'))\nprint(Path('bands.csv').read_text().strip())";
kinacoLesson(kinacoFr, "fr-comparison-logic", "まとめ｜ケース間の時刻をそろえて界面帯のCSVを作る",
  "2ケースに共通の時刻だけを使い、32 psuをまたぐ面の符号付き合計をケース順に保存する。",
  "<p><a href='index.html?lesson=kinaco-fr-step-comparison-align'>時刻の照合</a>、<a href='index.html?lesson=kinaco-fr-step-comparison-crossing-band'>境界をすべて数える方法</a>、<a href='index.html?lesson=kinaco-fr-interface-nearest'>最近傍を選ぶ方法</a>を見返せます。各断面は z を行、y を列にします。</p>",
  "<table><tr><th>模擬入力</th><th>共通時刻</th><th>CSVに書く値</th></tr><tr><td>Aは000、010、020。Bは010、020</td><td>010、020</td><td>左列は5、10、15、20。右列は両ケースとも基準をまたがず nan</td></tr></table><p>Aの010の左列の面には 2、4、−1 があるため符号を付けたまま足して5です。</p>",
  "write_comparison(path) を作り、全ケースにある時刻の帯を計算し、case,stamp,left,right のCSVを作ってください。ケースをA、Bの順、時刻を早い順に書きます。",
  "align_times の後、二重の for でケースと時刻を指定します。interface_band_sum の戻り値の最初が、列ごとの符号付き合計です。",
  {
    fixture: comparisonBands + "\n\n" + comparisonPython + `

maps = {'A': {'000': (salt, flux), '010': (salt, flux), '020': (salt, flux * 2)},
        'B': {'010': (salt, flux * 3), '020': (salt, flux * 4)}}
settings = FrComparisonSettings(strict_times=False)
`,
    example: "values, _, _ = interface_band_sum(salt, flux, 32, 1)\nprint(values.tolist())",
    starter: "def write_comparison(path):\n    # 共通時刻を求め、界面帯の集計をCSVに書く\n    ...\n" + compareBandEnd,
    solution: `def write_comparison(path):
    stamps = align_times(settings, maps)
    with path.open('w', newline='', encoding='utf-8') as stream:
        writer = csv.writer(stream, lineterminator='\\n')
        writer.writerow(['case', 'stamp', 'left', 'right'])
        for case, files in maps.items():
            for stamp in stamps:
                salinity, flux_by_face = files[stamp]
                values, _, _ = interface_band_sum(salinity, flux_by_face, 32, 1)
                writer.writerow([case, stamp, *values])
` + compareBandEnd,
    expected: "A: 共通時刻にない 1 出力を除外\n" + compareBandExpected,
    checks: "assert callable(write_comparison)\nassert Path('bands.csv').read_text().strip() == " + JSON.stringify(compareBandExpected)
  });
