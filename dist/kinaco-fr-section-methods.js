const sectionFile = "plume/section_views.py";
const sectionPathFile = "plume/fr_paths.py";
const sectionIoFile = "plume/kinaco_io.py";

const sectionReading = frSectionPython.common + "\n\n" + frSectionPython.views + `

kinaco = SimpleNamespace(Run=lambda path: SimpleNamespace(delta_x=2., delta_y=3., delta_z=1.))
shape = (2, 3, 4)
sections = SectionViews(nx=4, ny=3, nz=2, x_index=1, surface_index=1, raw_dtype='>f4',
    kinaco_python_dir=None, run_delta_includes_metric=False, time_selection=slice(None),
    grid_layout={'S': 'center', 'SSH': 'center'},
    plot_settings={'S': {'scale': 'linear', 'limits': (10, 80), 'cmap': 'viridis', 'label': 'psu'}},
    shear2_min=1.e-8, ri_reference=0.25, fps=5, figsize=(4, 3), dpi=45, contour_salinity=32.,
    make_png=False, make_gif=False, save_arrays=True)
case = Path('case_1')
analysis = Path('analysis')
raw = np.arange(24., dtype='>f4').reshape(shape)
stamps = ['000', '010', '020']
def create_case(directory, offset=0):
    (directory / 'S').mkdir(parents=True, exist_ok=True)
    (directory / 'SSH').mkdir(exist_ok=True)
    (directory / 'RUNINFO').write_text('mock geometry')
    wet = np.ones(shape, dtype=np.int8)
    wet[:, :, 0] = 0
    wet.tofile(directory / 'TOPOMASK')
    for step, stamp in enumerate(stamps):
        (raw + offset + 10 * step).astype('>f4').tofile(directory / 'S' / f'S.{stamp}')
        (raw[-1] / 100).astype('>f4').tofile(directory / 'SSH' / f'SSH.{stamp}')

create_case(case)
`;

function sectionStep({method, ...lesson}) {
  researchSyntaxStep({
    file: sectionFile, fixture: sectionReading,
    api: method ? [["plume.section_views.SectionViews." + method, "method"]] : [],
    ...lesson
  });
}

sectionStep({
  id:"section-list-files", title:"変数名付きファイルを時刻とパスの辞書へ集める",method:"list_files",lines:"L48-L60",
  rule:"変数名とドットの後ろが数字で始まり、数字とアンダースコアだけなら出力時刻です。戻り値は時刻文字列をキー、パスを値に持つ辞書です。",
  values:"<table><tr><th>名前</th><th>選ぶか</th></tr><tr><td>S.010</td><td>'010' として選ぶ</td></tr><tr><td>S.010.bak</td><td>末尾に文字と追加のドットがあるので除く</td></tr><tr><td>S.README</td><td>数字で始まらないので除く</td></tr></table>ケースの中の S フォルダーを探します。",
  prior:["kinaco-fr-step-comparison-list-files","時刻とファイルの対応を作る別の実装"],
  demo:"(case / 'S/S.010.bak').touch()\nprint(sorted(sections.list_files('S', case)))",
  before:"(case / 'S/S.README').touch()\nvariable = 'S'\n",
  fragment:"files = sections.list_files(variable, case)",after:"print(files['020'].name)",
  task:"模擬ケースの塩分ファイルを集め、時刻020のファイル名を表示してください。",
  hint:"SectionViews のメソッドは変数名を先に、ケースのパスを後に受け取ります。",
  expected:"S.020",checks:"assert sorted(files) == ['000', '010', '020']"
});

sectionStep({
  id:"section-selected-stamps", title:"時刻を順に並べてから必要な範囲を選ぶ",method:"selected_stamps",lines:"L164-L168",
  rule:"辞書の時刻を文字列として並べ替え、time_selection で選んだ区間を取ります。範囲が空なら ValueError で止まります。",
  values:"<table><tr><th>ソート後</th><th>区間</th><th>残る値</th></tr><tr><td>000、010、020</td><td>slice(1, 3)</td><td>010、020</td></tr><tr><td>同じ</td><td>slice(3, 4)</td><td>空になり停止</td></tr></table>番号1は2件目で、終点の3は含めません。",
  prior:["kinaco-fr-step-slice-common","並べた時刻へ区間を適用する"],
  demo:"files = sections.list_files('S', case)\nprint(replace(sections, time_selection=slice(0, 2)).selected_stamps(files))",
  before:"files = sections.list_files('S', case)\nsettings = replace(sections, time_selection=slice(1, 3))\n",
  fragment:"selected = settings.selected_stamps(files)",after:"print(selected)",
  task:"2件目以降の2時刻を selected に入れてください。",hint:"メソッドの左には変更した設定 settings を使います。",
  expected:"['010', '020']",checks:"assert selected == ['010', '020']"
});

sectionStep({
  id:"section-size-check", title:"ファイルの長さが形と型に合うか確かめる",method:"map_file",lines:"L62-L67",
  rule:"形の各数字を掛けると総要素数になります。1要素の長さを掛けて、ファイルの長さと一致する場合だけ読みます。",
  values:"<table><tr><th>形</th><th>型</th><th>必要な長さ</th></tr><tr><td>(2, 3, 4)</td><td>&gt;f4。4バイトずつ</td><td>2 × 3 × 4 × 4 = 96バイト</td></tr><tr><td>同じ指定で実ファイルが92バイト</td><td>1要素足りない</td><td>ValueError</td></tr></table>map_file は読込専用のメモリーマップを返します。",
  prior:["kinaco-binary","型と形を指定してバイナリを読む"],
  demo:"path = case / 'S/S.000'\nprint(path.stat().st_size, sections.map_file(path, shape).shape)",
  before:"path = case / 'S/S.010'\n",
  fragment:"view = sections.map_file(path, shape)",after:"print(view.shape, float(view[0, 0, 0]))",
  task:"時刻010の模擬ファイルを指定の形で読み、先頭セルを表示してください。",
  hint:"dtypeを省略すると設定の >f4 です。",
  expected:"(2, 3, 4) 10.0",checks:"assert view.shape == shape and not view.flags.writeable"
});

sectionStep({
  id:"section-read-view", title:"三次元配列から決めたxの断面を写して取り出す",method:"read_view",lines:"L69-L84",
  rule:"断面は、全ての z と y、指定の x だけを選びます。表層は、指定の z と全ての y と x を選びます。どちらも別の配列へコピーします。",
  values:"<table><tr><th>入力の形</th><th>設定</th><th>戻る形と値</th></tr><tr><td>(2, 3, 4)</td><td>x=1</td><td>(2, 3)。最初の行は [1, 5, 9]</td></tr><tr><td>同じ</td><td>z=1</td><td>(3, 4)。最初の行は [12, 13, 14, 15]</td></tr></table>コピーなので、戻り値を変えてもディスクの配列は元のままです。",
  prior:["kinaco-shape","配列の軸の意味を確認する"],
  demo:"print(sections.read_view(case / 'S/S.000', 'S', 'surface')[0].tolist())",
  before:"path = case / 'S/S.000'\n",
  fragment:"view = sections.read_view(path, 'S', 'cross')",after:"print(view.shape, view[0].tolist())",
  task:"x=1に固定した塩分変数の断面を表示してください。",
  hint:"第2引数は変数 'S'、最後は断面を表す 'cross' です。",
  expected:"(2, 3) [1.0, 5.0, 9.0]",checks:"np.testing.assert_array_equal(view, raw[:, :, 1])"
});

sectionStep({
  id:"section-ssh-view", title:"二次元で保存されたSSHは表層の指定で読む",lines:"L69-L77",
  rule:"SSHは海面の上下の差を、yの行、xの列で保存します。一つの層しかないので、view='surface' のときだけ読み込めます。",
  values:"<table><tr><th>変数</th><th>元の形</th><th>view</th></tr><tr><td>S</td><td>(z, y, x)</td><td>surface または cross</td></tr><tr><td>SSH</td><td>(y, x)</td><td>surface。cross は ValueError</td></tr></table>エラー「SSHはsurface表示のみ」は第3引数を 'surface' に直します。",
  prior:["kinaco-fr-step-section-read-view","Sの表層と断面を選ぶ"],
  demo:"path = case / 'SSH/SSH.000'\ntry:\n    sections.read_view(path, 'SSH', 'cross')\nexcept ValueError as error:\n    print(error)",
  before:"path = case / 'SSH/SSH.010'\n",
  fragment:"surface = sections.read_view(path, 'SSH', 'surface')",
  after:"print(surface.shape)",task:"時刻010のSSHを二次元配列で読み取ってください。",
  hint:"変数名は大文字の 'SSH'、表示方向は小文字の 'surface' です。",
  expected:"(3, 4)",checks:"np.testing.assert_allclose(surface, raw[-1] / 100)"
});

sectionStep({
  id:"section-raw-array",title:"kinaco_ioの関数で正しい大きさのバイナリを開く",
  rule:"map_raw_array はファイル、形、型を引数に受けます。形の各方向が正の個数で、成り立つバイト数がファイルと一致すれば読込専用のメモリーマップを返します。",
  values:"<table><tr><th>ファイル</th><th>形と型</th><th>結果</th></tr><tr><td>S.000</td><td>(2, 3, 4)、&gt;f4</td><td>96バイト</td></tr><tr><td>TOPOMASK</td><td>(2, 3, 4)、i1</td><td>24バイト</td></tr></table>呼び出すときに型まで指定するので、利用する変数の既定型はありません。",
  prior:["kinaco-fr-step-section-size-check","ファイルのバイト数を照合する"],
  file:sectionIoFile, lines:"L11-L20",api:[["plume.kinaco_io.map_raw_array","function"]],
  demo:"data = map_raw_array(case / 'S/S.000', shape, '>f4')\nprint(data.shape, data.nbytes)",
  before:"path = case / 'TOPOMASK'\n",
  fragment:"mask = map_raw_array(path, shape, 'i1')",after:"print(mask.shape, mask.nbytes)",
  task:"1バイトの整数で書いた水域マスクを指定の形で読みます。",
  hint:"i1 は1バイトの符号付き整数です。",
  expected:"(2, 3, 4) 24",checks:"assert mask.dtype == np.int8 and not mask.flags.writeable"
});

sectionStep({
  id:"section-edges-centers",title:"層の端から基準面の高さと中心を求める",method:"geometry",lines:"L106-L137",
  rule:"厚さを下から順に足して端を求めます。鉛直ではすべての端から全体の厚さを引き、上端を0にします。その後、隣の端を平均して中心を得ます。",
  values:"<table><tr><th>層厚</th><th>最初に求める端</th><th>上端を0にした端</th><th>中心</th></tr><tr><td>[2, 1] m</td><td>[0, 2, 3]</td><td>[-3, -1, 0]</td><td>[-2, -0.5]</td></tr></table>",
  prior:["kinaco-fr-step-comparison-load-geometry","累積した厚さの上端を0にする"],
  demo:"np.array([2., 1.], dtype='>f8').tofile(case / 'METRIC_Z')\nprint(sections.geometry(case)['z_center'].tolist())",
  before:"np.array([4., 2.], dtype='>f8').tofile(case / 'METRIC_Z')\n",
  fragment:"geo = sections.geometry(case)",after:"print(geo['z_edges'].tolist(), geo['z_center'].tolist())",
  task:"下から4 mと2 mの層で、端と中心の座標を表示してください。",
  hint:"模擬の基準幅1 mと倍率[4, 2]から層が決まります。",
  expected:"[-6.0, -2.0, 0.0] [-4.0, -1.0]",checks:"np.testing.assert_allclose(geo['z_center'], [-4, -1])"
});

sectionStep({
  id:"section-mask-values",title:"陸と無効な数をNaNにした写しを作る",method:"mask_values",lines:"L140-L164",
  rule:"対象の面の水域マスクから、水であり、数が有限な位置だけを残します。元の配列を複製してから置き換えます。",
  values:"<table><tr><th>値</th><th>水域か</th><th>戻る値</th></tr><tr><td>21</td><td>False</td><td>NaN</td></tr><tr><td>22</td><td>True</td><td>22</td></tr><tr><td>+Inf</td><td>True</td><td>NaN</td></tr></table>例では +Inf はどこまでも大きい状態を表す値です。",
  prior:["kinaco-mask","陸と欠測をマスクする"],
  demo:"values = np.array([[21., 22., np.inf]])\ngeo = {'wet_surface': np.array([[False, True, True]])}\nprint(sections.mask_values(values, 'surface', geo).tolist())",
  before:"values = np.array([[10., 20., 30.]])\ngeo = {'wet_surface': np.array([[True, False, True]])}\n",
  fragment:"masked = sections.mask_values(values, 'surface', geo)",
  after:"print(values.tolist(), masked.tolist())",task:"表層の陸だけをNaNに変え、元と結果を表示してください。",
  hint:"view は 'surface'、geoには wet_surface が入っています。",
  expected:"[[10.0, 20.0, 30.0]] [[10.0, nan, 30.0]]",
  checks:"assert np.isnan(masked[0, 1]) and values[0, 1] == 20"
});

sectionStep({
  id:"section-surface-io",title:"kinaco_ioで塩分の表層と水域を別々に読む",
  rule:"read_surface_salinity は選んだ層の値と、同じ位置が水かどうかを返します。陸のマスクは、水域の測定値が欠けている場合と区別できます。",
  values:"<table><tr><th>最初の行</th><th>読んだ値</th><th>水域のマスク</th></tr><tr><td>一番上の層</td><td>NaN、13、14、15</td><td>False、True、True、True</td></tr></table>層は0から数えます。layerを省くと最後の層です。",
  prior:["kinaco-fr-step-section-mask-values","陸と無効値の扱い"],
  file:sectionIoFile,lines:"L32-L56",api:[["plume.kinaco_io.read_surface_salinity","function"]],
  demo:"values, wet = read_surface_salinity(case, '000', shape_zyx=shape)\nprint(values[0].tolist())",
  before:"stamp = '010'\n",
  fragment:"values, wet = read_surface_salinity(case, stamp, shape_zyx=shape, layer=0)",
  after:"print(values[0].tolist(), wet[0].tolist())",
  task:"番号0の層を選び、時刻010の塩分と水域を読み込んでください。",
  hint:"layer=0 を追加します。shape_zyx には用意した shape を使います。",
  expected:"[nan, 11.0, 12.0, 13.0] [False, True, True, True]",
  checks:"assert values.shape == wet.shape == (3, 4) and np.array_equal(wet, raw[0] % 4 != 0)"
});

sectionStep({
  id:"section-output-folder",title:"断面と表層を別のフォルダーへ分ける",method:"output_folder",lines:"L170-L173",
  rule:"断面は cross_x_ に固定したx番号を、表層は surface_k_ に固定した層番号を付けます。変数名の下で別々に組み立てます。",
  values:"<table><tr><th>view</th><th>設定</th><th>組み立てる場所</th></tr><tr><td>cross</td><td>x_index=1</td><td>analysis/S/cross_x_1</td></tr><tr><td>surface</td><td>surface_index=1</td><td>analysis/S/surface_k_1</td></tr></table>模擬設定の番号です。パスを作るだけなので、ファイルはまだありません。",
  prior:["kinaco-fr-step-plume-result-path","保存先とファイル名を組み立てる"],
  demo:"print(sections.output_folder('S', 'cross', analysis))",
  before:"variable = 'S'\n",
  fragment:"folder = sections.output_folder(variable, 'surface', analysis)",after:"print(folder)",
  task:"塩分の表層結果を置くパスを作ってください。",
  hint:"第3引数の analysis は結果全体を置く場所です。",
  expected:"analysis/S/surface_k_1",checks:"assert folder == analysis / 'S' / 'surface_k_1'"
});

sectionStep({
  id:"section-analysis-path",title:"指定の保存先がなければケースの下に置く",method:"analysis_path",lines:"L277-L279",
  rule:"analysis_dir が None ならケースの下に analysis_results と解析名をつなぎます。指定がある場合はそこを保存先にします。",
  values:"<table><tr><th>ケース</th><th>analysis_dir</th><th>戻るパス</th></tr><tr><td>case_1</td><td>None</td><td>case_1/analysis_results/S</td></tr><tr><td>case_1</td><td>'other'</td><td>other</td></tr></table>ケースを読みに行く場所は同じままです。",
  prior:["kinaco-fr-step-none-means-auto","None で自動設定を選ぶ"],
  demo:"print(sections.analysis_path(case, 'S'))",
  before:"requested = 'explicit_results'\n",fragment:"destination = sections.analysis_path(case, 'S', requested)",
  after:"print(destination)",task:"自動の場所に代えて、指定された保存先を受け取ってください。",
  hint:"第3引数に requested を渡します。",expected:"explicit_results",
  checks:"assert destination == Path('explicit_results')"
});

sectionStep({
  id:"fr-result-dir",title:"結果の分類名を一段ずつ指定する",
  rule:"analysis_result_dir は解析名と条件名を受け取ります。それぞれが一段のフォルダー名でなければ ValueError で止まります。",
  values:"<table><tr><th>解析名と条件名</th><th>戻るパスまたはエラー</th></tr><tr><td>S と threshold32</td><td>case_1/analysis_results/S/threshold32</td></tr><tr><td>S/x と threshold32</td><td>解析名に二段入っているので ValueError</td></tr><tr><td>S と ..</td><td>親を指す名前なので ValueError</td></tr></table>区切りにしたい条件名は第3引数に書きます。",
  prior:["kinaco-fr-step-section-analysis-path","ケースの結果を置く場所"],
  file:sectionPathFile,lines:"L164-L169",api:[["plume.fr_paths.analysis_result_dir","function"]],
  demo:"print(analysis_result_dir(case, 'S', 'threshold32'))",
  before:"condition = 'surface'\n",fragment:"folder = analysis_result_dir(case, 'S', condition)",
  after:"print(folder)",task:"解析名 S と条件 surface を別の段にしたパスを求めてください。",
  hint:"case、解析名、条件名の順です。",expected:"case_1/analysis_results/S/surface",
  checks:"assert folder == case / 'analysis_results' / 'S' / 'surface'\ntry:\n    analysis_result_dir(case, '..', 'surface')\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('単独の名前の条件を確認します')"
});

sectionStep({
  id:"fr-result-path",title:"拡張子の種類とケース番号で結果の名前を決める",
  rule:"拡張子の小文字をフォルダー名に使い、最後の拡張子の直前にケース番号を付けます。元の拡張子の表記を確かめながら見ます。",
  values:"<table><tr><th>名前</th><th>ケース</th><th>出力の相対パス</th></tr><tr><td>summary.CSV</td><td>3</td><td>csv/summary_3.CSV</td></tr><tr><td>map.png</td><td>1-2</td><td>png/map_1-2.png</td></tr></table>変換は保存先を組み立てる操作です。",
  prior:["kinaco-fr-step-plume-result-path","拡張子の直前にケース番号を入れる"],
  file:sectionPathFile,lines:"L172-L186",api:[["plume.fr_paths.analysis_result_path","function"]],
  demo:"print(analysis_result_path(analysis, 'summary.CSV', 3))",
  before:"combined = '1-2'\n",fragment:"path = analysis_result_path(analysis, 'map.png', combined)",
  after:"print(path)",task:"比較図をpngの場所に置き、2ケースの番号を名前に入れてください。",
  hint:"第2引数は拡張子を含む名前、第3引数はまとめた番号です。",
  expected:"analysis/png/map_1-2.png",checks:"assert path == analysis / 'png' / 'map_1-2.png'"
});

sectionStep({
  id:"fr-existing-result",title:"保存済みの番号付きファイルを先に探す",
  rule:"番号付きファイルがあれば優先して返します。番号付きがなく旧名だけがある場合は旧名を返します。両方がなければ通常の番号付きパスを返すので、開くときに見つからないことが分かります。",
  values:"<table><tr><th>summary_3.csv</th><th>summary.csv</th><th>選ぶ名前</th></tr><tr><td>ある</td><td>ある・なし</td><td>summary_3.csv</td></tr><tr><td>ない</td><td>ある</td><td>summary.csv</td></tr><tr><td>ない</td><td>ない</td><td>summary_3.csv</td></tr></table>これは既存結果の読込を助ける関数です。",
  prior:["kinaco-fr-step-fr-result-path","番号付きの名前を組み立てる"],
  file:sectionPathFile,lines:"L157-L161",api:[["plume.fr_paths.existing_result_path","function"]],
  demo:"old = Path('demo.csv')\nold.touch()\nprint(existing_result_path(old, 3))",
  before:"old = Path('summary.csv')\nold.touch()\nPath('summary_3.csv').touch()\n",
  fragment:"chosen = existing_result_path(old, 3)",
  after:"print(chosen)",task:"旧名と番号付きがあるときの読み込み先を求めてください。",
  hint:"従来のパス old とケース3を渡します。",
  expected:"summary_3.csv",checks:"assert chosen.name == 'summary_3.csv'\nassert existing_result_path(old, 4) == old"
});

sectionStep({
  id:"section-summary-row",title:"有限な値だけで件数・平均・最小・最大を記録する",method:"summary_row",lines:"L269-L275",
  rule:"NaN と無限大を除いた値で件数、単純平均、最小、最大を計算し、時刻のラベルと同じ辞書に入れます。全部が無効なら件数0、他の数はNaNです。",
  values:"<table><tr><th>値</th><th>残る値</th><th>件数・平均・最小・最大</th></tr><tr><td>2、4、NaN、+Inf</td><td>2、4</td><td>2、3、2、4</td></tr></table>step は処理の順番、stamp は元ファイルの時刻名です。",
  prior:["kinaco-fr-step-section-mask-values","使う値を先に選ぶ"],
  demo:"print(sections.summary_row(0, '000', np.array([2., 4., np.nan, np.inf])))",
  before:"values = np.array([[1., np.nan, 9.], [4., np.nan, 6.]])\n",
  fragment:"row = sections.summary_row(1, '010', values)",after:"print(row['valid_count'], row['sample_mean'], row['min'], row['max'])",
  task:"模擬値の第2時刻について1行分の統計を作ってください。",
  hint:"第1引数は順番1、第2引数は文字列 '010' です。",
  expected:"4 5.0 1.0 9.0",checks:"assert row['stamp'] == '010' and row['sample_mean'] == 5"
});

sectionStep({
  id:"section-unweighted-mean",title:"単純平均と面積で重み付けした平均を使い分ける",lines:"L269-L275",
  rule:"summary_row の sample_mean は各セルを1票とする平均です。面積加重では広いセルの値ほど寄与が大きくなります。",
  values:"<table><tr><th>値</th><th>面積</th><th>単純平均</th><th>面積加重平均</th></tr><tr><td>1、4、7</td><td>1、1、4</td><td>(1 + 4 + 7) ÷ 3 = 4</td><td>(1×1 + 4×1 + 7×4) ÷ 6 = 5.5</td></tr></table>標本の平均を表示する場面では sample_mean、面全体の代表流速を出す場面では面積加重を使います。",
  prior:["kinaco-fr-step-section-summary-row","有限なセルの単純平均を出す"],
  demo:"print(sections.summary_row(0, '000', np.array([1., 4., 7.]))['sample_mean'])",
  before:"values = np.array([2., 4., 6.])\nweights = np.array([1., 2., 3.])\n",
  fragment:"average = np.sum(values * weights) / np.sum(weights)",after:"print(round(average, 3))",
  task:"模擬の3地点を面積で重み付けして平均してください。",
  hint:"各値と面積を掛けてから足し、面積の合計で割ります。",
  expected:"4.667",checks:"assert np.isclose(average, 28 / 6)"
});

sectionStep({
  id:"section-writer-for",title:"GIFを作らないケースでも同じwithを使う",method:"writer_for",lines:"L261-L267",
  rule:"make_gifが偽ならwithで受け取る値は None です。真ならGIFへ画像を追加する値を返します。真の場合に fps が正でなければ ValueError です。",
  values:"<table><tr><th>make_gif</th><th>fps</th><th>with の値</th></tr><tr><td>False</td><td>5</td><td>None</td></tr><tr><td>True</td><td>5</td><td>毎秒5枚の保存先</td></tr><tr><td>True</td><td>0</td><td>エラー。正の枚数に直す</td></tr></table>",
  prior:["kinaco-fr-step-grammar-null-writer","保存がないときのwith"],
  demo:"with sections.writer_for(analysis, 'S', 1) as writer:\n    print(writer)",
  before:"folder = analysis / 'S'\n",
  fragment:"with sections.writer_for(folder, 'S', 1) as writer:\n    is_empty = writer is None",
  after:"print(is_empty)",task:"GIFを作らない設定のwriterを受け取り、Noneかどうかを表示してください。",
  hint:"用意した設定のmake_gifはFalseです。",expected:"True",checks:"assert is_empty"
});

sectionStep({
  id:"section-plot-copy",title:"対数の色に使えない0を描画用の写しだけから外す",method:"draw_frame",lines:"L219-L252",
  rule:"対数の色では0以下の値の色を決められないため、描画の直前にコピーして NaN にします。保存する配列の0や負の値は観測値として残します。",
  values:"<table><tr><th>元の行</th><th>描画のコピー</th><th>元の行の0</th></tr><tr><td>[0, 0.001, 0.1]</td><td>[NaN, 0.001, 0.1]</td><td>保存できる</td></tr></table>有効な色の下限・上限は設定から読みます。",
  prior:["kinaco-fr-step-section-mask-values","条件で写しの値を変える"],
  fixture:sectionReading + "\nvalues = np.array([0., 0.001, 0.1])\n",
  demo:"plotted = values.copy()\nplotted[plotted <= 0] = np.nan\nprint(plotted.tolist(), values.tolist())",
  before:"plotted = values.copy()\n",
  fragment:"plotted[plotted <= 0] = np.nan",after:"print(plotted.tolist(), values.tolist())",
  task:"コピーの0以下だけをNaNにし、値を両方表示してください。",
  hint:"左側で絞り込む対象も plotted です。",
  expected:"[nan, 0.001, 0.1] [0.0, 0.001, 0.1]",
  checks:"assert np.isnan(plotted[0]) and values[0] == 0"
});

const sectionOutput = sectionReading + `

geo = sections.geometry(case)
folder = sections.prepare_output('S', 'surface', geo, case, analysis, 1)
file_map = sections.list_files('S', case)
`;

sectionStep({
  id:"section-finish-summary",title:"時刻ごとの記録をCSVに保存する",method:"finish_summary",lines:"L287-L297",
  rule:"最初の行のキーを見出しに使い、行をすべて書きます。時刻の並びは別の配列ファイルへ保存します。draw_mean=False ならこの段階では平均の図を作りません。",
  values:"<table><tr><th>入力の行の例</th><th>ファイル</th></tr><tr><td>{step: 0, stamp: '000', sample_mean: 12.0}</td><td>summary_1.csv の1行目の数値</td></tr><tr><td>['000', '010']</td><td>processed_times_1.npy の2件</td></tr></table>元の数値を後で図に使うため、計算時に画像は不要な場合があります。",
  prior:["kinaco-fr-step-section-summary-row","時刻ごとの行を作る"],
  fixture:sectionOutput + "\nrows = [dict(step=0, stamp='000', sample_mean=12.), dict(step=1, stamp='010', sample_mean=22.)]\n",
  demo:"sections.finish_summary(folder, 'S', stamps[:1], rows[:1], 1, draw_mean=False)\nprint((folder / 'csv' / 'summary_1.csv').read_text().splitlines()[-1])",
  fragment:"sections.finish_summary(folder, 'S', stamps[:2], rows, 1, draw_mean=False)",
  after:"summary = (folder / 'csv' / 'summary_1.csv').read_text().splitlines()\nprint(summary[-1])",
  task:"2時刻の模擬結果をCSVに保存してください。平均の図は作りません。",
  hint:"最後に名前付きの draw_mean=False を渡します。",
  expected:"保存先: analysis/S/surface_k_1\n1,010,22.0",
  checks:"assert len(summary) == 3 and not list((folder / 'png').iterdir())"
});

sectionStep({
  id:"section-process-order",title:"1時刻ずつ読み、陸を除いてから集計する",method:"process_variable",lines:"L325-L345",
  rule:"集計に使う配列は読込後にマスクします。処理の順は時刻を選ぶ、1時刻分を読む、マスクする、保存と集計、次の時刻です。",
  values:"<table><tr><th>時刻</th><th>表層の最初の行</th><th>陸をマスクした後</th></tr><tr><td>000</td><td>12、13、14、15</td><td>NaN、13、14、15</td></tr><tr><td>010</td><td>22、23、24、25</td><td>NaN、23、24、25</td></tr></table>模擬入力は同じxの列が陸です。各時刻のCSVには有効な9地点で計算した値を記録します。",
  prior:["kinaco-fr-step-section-finish-summary","最後に集計をCSVへ書く"],
  fixture:sectionOutput,
  demo:"values = sections.read_view(file_map['000'], 'S', 'surface')\nvalues = sections.mask_values(values, 'surface', geo)\nprint(values[0].tolist())",
  before:"stamp = '010'\nvalues = sections.read_view(file_map[stamp], 'S', 'surface')\n",
  fragment:"values = sections.mask_values(values, 'surface', geo)",
  after:"print(sections.summary_row(1, stamp, values)['valid_count'])",
  task:"時刻010の配列に水域のマスクを適用してから、有限な地点を数えてください。",
  hint:"値、表示方向、格子の情報を mask_values に渡してください。",
  expected:"9",checks:"assert np.isnan(values[:, 0]).all() and values[0, 1] == 23"
});

sectionStep({
  id:"section-process-cases",title:"ケース辞書の順で保存先と結果を作る",method:"process_cases",lines:"L281-L285",
  rule:"ケース辞書の一組は番号と元のケースフォルダーです。同じ手順を各ケースで呼び、番号を結果の名前に入れます。",
  values:"<table><tr><th>辞書の順</th><th>選ばれる保存先</th><th>CSVの名前</th></tr><tr><td>2、case_2</td><td>case_2/analysis_results/section</td><td>summary_2.csv</td></tr><tr><td>1、case_1</td><td>case_1/analysis_results/section</td><td>summary_1.csv</td></tr></table>最初のケースから処理します。模擬では各ケースの先頭時刻だけを処理します。",
  prior:["kinaco-fr-step-section-process-order","各時刻で呼ぶ順番を追う"],
  fixture:sectionReading + "\nother = Path('case_2')\ncreate_case(other, 20)\nsettings = replace(sections, time_selection=slice(0, 1))\n",
  demo:"with redirect_stdout(StringIO()):\n    settings.process_cases('S', 'surface', {1: case}, 'demo')\nprint((case / 'analysis_results/demo/S/surface_k_1/csv/summary_1.csv').is_file())",
  before:"cases = {2: other, 1: case}\nlog = StringIO()\n",
  fragment:"with redirect_stdout(log):\n    settings.process_cases('S', 'surface', cases, 'section')",
  after:"paths = [folder / f'analysis_results/section/S/surface_k_1/csv/summary_{number}.csv' for number, folder in cases.items()]\nprint([path.name for path in paths])",
  task:"ケース2とケース1の順で、表層塩分の要約を作ってください。",
  hint:"変数、面、辞書、解析名の順です。",
  expected:"['summary_2.csv', 'summary_1.csv']",
  checks:"assert all(path.is_file() for path in paths)\nassert log.getvalue().index('case_2') < log.getvalue().index('case_1')"
});

sectionStep({
  id:"section-draw-saved",title:"保存済みの配列と要約から図を作り直す",method:"draw_saved_variable",lines:"L310-L323",
  rule:"先に保存された時刻の配列を読み、各時刻の保存済みデータで図を作ります。平均の図はCSVの step と sample_mean を読みます。",
  values:"<table><tr><th>ファイル</th><th>使う値</th></tr><tr><td>processed_times_1.npy</td><td>表示する時刻000と010</td></tr><tr><td>S.000_1.npy</td><td>陸を除いた時刻000の配列</td></tr><tr><td>summary_1.csv</td><td>時刻ごとの単純平均</td></tr></table>この模擬例ではSの生ファイルを取り除いても、格子の設定と保存済みデータで図を作れます。",
  prior:["kinaco-fr-step-section-finish-summary","時刻とCSVを保存する"],
  fixture:sectionReading + `

settings = replace(sections, time_selection=slice(0, 2))
with redirect_stdout(StringIO()):
    settings.process_variable('S', ('surface',), case, analysis, 1)
folder = settings.output_folder('S', 'surface', analysis)
(folder / 'png' / 'sample_mean_timeseries_1.png').unlink()
for path in (case / 'S').iterdir():
    path.unlink()
settings = replace(settings, make_png=True)
`,
  demo:"print((folder / 'npy' / 'S.000_1.npy').is_file())",
  fragment:"settings.draw_saved_variable('S', 'surface', case, analysis, 1)",
  after:"images = sorted(path.name for path in (folder / 'png').glob('*.png'))\nprint(images)",
  task:"保存した時刻000と010のPNG、および平均のPNGを作ってください。",
  hint:"対象の変数と表示方向に続けて、元のケース、解析の保存先、番号を指定します。",
  expected:"['S.000_1.png', 'S.010_1.png', 'sample_mean_timeseries_1.png']",
  checks:"assert len(images) == 3 and len(list((case / 'S').iterdir())) == 0"
});

const sectionGifRuntime = String.raw`
import sys
from PIL import Image

if sys.platform == 'emscripten':
    from contextlib import contextmanager
    @contextmanager
    def pillow_writer(path, *, format, mode, duration, loop):
        # This isolated exercise writes three frames. Pyodide ships Pillow's public GIF writer.
        frames = []
        writer = SimpleNamespace(append_data=lambda pixels: frames.append(Image.fromarray(pixels)))
        try:
            yield writer
            if frames:
                frames[0].save(path, format='GIF', save_all=True, append_images=frames[1:],
                               duration=round(1000 * duration), loop=loop)
        finally:
            for frame in frames:
                frame.close()

    imageio = SimpleNamespace(get_writer=pillow_writer)
`;

const sectionProjectExpected = "1 ['000', '010', '020'] [18.0, 28.0, 38.0] 3\n2 ['000', '010', '020'] [38.0, 48.0, 58.0] 3";
const sectionProjectEnd = `
run_sections(cases)
for number, case_dir in cases.items():
    folder = sections.output_folder('S', 'surface', sections.analysis_path(case_dir, 'section'))
    with result_path(folder / 'csv' / 'summary.csv', number).open(newline='') as stream:
        rows = list(csv.DictReader(stream))
    with Image.open(result_path(folder / 'gif' / 'S.gif', number)) as gif:
        print(number, [row['stamp'] for row in rows], [float(row['sample_mean']) for row in rows], gif.n_frames)`;
kinacoLesson(kinacoFr, "fr-section-methods", "まとめ｜二つのケースの塩分表層をGIFとCSVにする",
  "各ケースの時刻に沿って読み込み、陸を除いた塩分の集計と画像を保存する。",
  "<p>どちらの模擬ケースも2×3×4格子、時刻名は000、010、020です。表層の x=0 の列が陸です。<a href='index.html?lesson=kinaco-fr-step-section-process-order'>時刻ごとの順番</a>に沿って、<a href='index.html?lesson=kinaco-fr-step-section-writer-for'>GIFの保存口</a>と<a href='index.html?lesson=kinaco-fr-step-section-finish-summary'>時刻ごとの要約</a>を使います。</p>",
  "<table><tr><th>ケース</th><th>時刻000で使う値</th><th>平均</th></tr><tr><td>1</td><td>13、14、15、17、18、19、21、22、23</td><td>18</td></tr><tr><td>2</td><td>ケース1の各値に20を足した値</td><td>38</td></tr></table><p>次の時刻になるごとに各値が10ずつ増えるので、平均も10ずつ増えます。各GIFは3フレームです。ブラウザではPillowで同じ3枚を保存します。</p>",
  "run_sections(cases) を作り、ケースごとにメソッドを順に呼んで表層塩分のGIFとCSVを保存してください。陸の値を除き、元の出力は変更しません。各CSVの全行を、別のフォルダーに保存した process_cases の結果と照合します。",
  "ケース番号ごとに保存先を設定します。時刻を選んで、読み込み、マスク、画像追加、集計を繰り返します。全時刻の処理後にCSVへ書き出します。",
  {
    fixture: sectionReading + sectionGifRuntime + "\nother = Path('case_2')\ncreate_case(other, 20)\ncases = {1: case, 2: other}\nsections = replace(sections, make_gif=True)\n",
    example: "geo = sections.geometry(case)\nvalues = sections.read_view(case / 'S/S.000', 'S', 'surface')\nprint(sections.summary_row(0, '000', sections.mask_values(values, 'surface', geo))['sample_mean'])",
    starter: "def run_sections(cases):\n    # 各ケースの設定、読込、描画、集計の順を書く\n    ...\n" + sectionProjectEnd,
    solution: `def run_sections(cases):
    for number, case_dir in cases.items():
        analysis_dir = sections.analysis_path(case_dir, 'section')
        files = sections.list_files('S', case_dir)
        stamps = sections.selected_stamps(files)
        geo = sections.geometry(case_dir)
        folder = sections.prepare_output('S', 'surface', geo, case_dir, analysis_dir, number)
        rows = []
        with sections.writer_for(folder, 'S', number) as writer:
            for step, stamp in enumerate(stamps):
                values = sections.read_view(files[stamp], 'S', 'surface')
                values = sections.mask_values(values, 'surface', geo)
                np.save(result_path(folder / 'npy' / f'S.{stamp}.npy', number), values)
                sections.draw_frame('S', 'surface', values, stamp, geo, folder, writer, number)
                rows.append(sections.summary_row(step, stamp, values))
        with redirect_stdout(StringIO()):
            sections.finish_summary(folder, 'S', stamps, rows, number, draw_mean=False)
` + sectionProjectEnd,
    expected: sectionProjectExpected,
    checks: `assert callable(run_sections)
reference = replace(sections, make_png=False, make_gif=False)
with redirect_stdout(StringIO()):
    reference.process_cases('S', 'surface', cases, 'reference')
for number, case_dir in cases.items():
    folder = sections.output_folder('S', 'surface', sections.analysis_path(case_dir, 'section'))
    with result_path(folder / 'csv' / 'summary.csv', number).open(newline='') as stream:
        rows = list(csv.DictReader(stream))
    comparison = reference.output_folder('S', 'surface', reference.analysis_path(case_dir, 'reference'))
    with result_path(comparison / 'csv' / 'summary.csv', number).open(newline='') as stream:
        assert rows == list(csv.DictReader(stream))
    assert len(rows) == 3 and all(row['valid_count'] == '9' for row in rows)
    assert [float(row['sample_mean']) for row in rows] == [18 + 20 * (number - 1) + 10 * step for step in range(3)]
    with Image.open(result_path(folder / 'gif' / 'S.gif', number)) as gif:
        assert gif.n_frames == 3
    saved = np.load(result_path(folder / 'npy' / 'S.000.npy', number))
    assert saved.shape == (3, 4) and np.isnan(saved[:, 0]).all()
    assert np.isfinite(np.fromfile(case_dir / 'S' / 'S.000', dtype='>f4')).all()`
  });

sectionStep({
  id:"section-mask-io",title:"値と水域の配列を並べて有効な値だけを写す",
  rule:"kinaco_io.mask_values の2つの配列は同じ形にします。位置ごとに水かどうかと数が有限かを確かめ、条件から外れた値をコピーの上でNaNにします。",
  values:"<table><tr><th>values</th><th>wet</th><th>出力</th></tr><tr><td>[4, 8]</td><td>[True, False]</td><td>[4, NaN]</td></tr></table>SectionViewsのメソッドは view から水域を選んでこの関数を呼びます。",
  prior:["kinaco-fr-step-section-mask-values","断面に応じたマスクの取り出し"],
  file:sectionIoFile,lines:"L23-L29",api:[["plume.kinaco_io.mask_values","function"]],
  demo:"print(mask_values(np.array([4., 8.]), np.array([True, False])).tolist())",
  before:"values = np.array([[0., np.inf, 9.]])\nwet = np.array([[True, True, False]])\n",
  fragment:"filtered = mask_values(values, wet)",after:"print(filtered.tolist())",
  task:"水の0はそのまま残し、無限大と陸の値をNaNにしてください。",
  hint:"第2引数には True・False の配列を渡します。",
  expected:"[[0.0, nan, nan]]",
  checks:"assert filtered[0, 0] == 0 and np.isnan(filtered[0, 1:]).all() and values[0, 2] == 9"
});

sectionStep({
  id:"section-prepare-output",title:"形と座標を座標ファイルと条件のJSONに保存する",method:"prepare_output",lines:"L175-L199",
  rule:"指定した表示方向の横軸・縦軸と、格子の端をファイルへ保存します。配列の形や変数、表示方向は条件のJSONに記録します。",
  values:"<table><tr><th>指定</th><th>出力</th></tr><tr><td>表層、ケース1</td><td>npy/coordinates_1.npz と metadata_1.json</td></tr><tr><td>断面、番号2</td><td>cross_x_1 の下にnpy/coordinates_2.npz と metadata_2.json</td></tr></table>模擬配列の形は (2, 3, 4) です。",
  prior:["kinaco-fr-step-section-output-folder","表示方向ごとに保存先を作る"],
  demo:"geo = sections.geometry(case)\nfolder = sections.prepare_output('S', 'surface', geo, case, analysis, 1)\nprint((folder / 'npy' / 'coordinates_1.npz').is_file())",
  before:"geo = sections.geometry(case)\n",
  fragment:"folder = sections.prepare_output('S', 'cross', geo, case, analysis, 2)",
  after:"path = folder / 'metadata_2.json'\nprint(folder.name, json.loads(path.read_text())['shape_3d'])",
  task:"断面とケース番号2の指定で、座標と解析条件を保存してください。",
  hint:"S、cross、格子情報、ケース、保存先、番号の順です。",
  expected:"cross_x_1 [2, 3, 4]",
  checks:"assert path.is_file() and (folder / 'npy' / 'coordinates_2.npz').is_file()"
});
