/* research-history: vertical_diffusive_flux_reformed-Copy1.ipynb */
const verticalNotebook = "vertical_diffusive_flux_reformed-Copy1.ipynb";
const freshNotebook = "freshwater_transport_analysis.ipynb";
const saltNotebook = "salinity_budget_analysis.ipynb";
const responseNotebook = "transient_response_analysis.ipynb";

const glueVertical = sectionReading + sectionGifRuntime + "\n" + frNotebookPython.vertical + `

from matplotlib.ticker import FuncFormatter
def calculate_flux(S_cross, K_cross, wet, z_center, z_grad):
    """Compute upward salt flux [psu m/s] between adjacent tracer centers."""
    # 上下のセルが両方とも海水の場合だけ評価
    valid = (
        wet[:-1] & wet[1:]
        & np.isfinite(S_cross[:-1]) & np.isfinite(S_cross[1:])
        & np.isfinite(K_cross[:-1]) & np.isfinite(K_cross[1:])
        & (K_cross[:-1] >= 0) & (K_cross[1:] >= 0)
    )
    dz = np.diff(z_center)
    dS_dz = np.diff(S_cross, axis=0) / dz[:, None]

    # 補間先から上下のセル中心までの距離：内分公式
    d0 = np.abs(z_grad - z_center[:-1])
    d1 = np.abs(z_center[1:] - z_grad)
    K_grad = (
        d1[:, None] * K_cross[:-1]
        + d0[:, None] * K_cross[1:]
    ) / (d0 + d1)[:, None]

    # 上向き正 [psu m/s]
    flux = -K_grad * dS_dz
    flux[~valid] = np.nan
    return flux

nz, ny, nx = 3, 2, 4
x_idx = 1
KINACO_PYTHON_DIR = None
TIME_SELECTION = slice(None)
kinaco = SimpleNamespace(Run=lambda path: SimpleNamespace(delta_y=1., delta_z=.2))
case = Path('flux_case')
(case / 'S').mkdir(parents=True, exist_ok=True)
(case / 'DIFFT').mkdir(exist_ok=True)
(case / 'RUNINFO').write_text('mock geometry')
np.ones((nz,ny,nx), np.int8).tofile(case / 'TOPOMASK')
for n, stamp in enumerate(['000','010']):
    salt = np.broadcast_to(np.array([34.,32.,30.])[:,None,None], (nz,ny,nx))
    salt.astype('>f4').tofile(case / 'S' / ('S.'+stamp))
    np.full((nz,ny,nx), .2 * (1+n), dtype='>f4').tofile(case / 'DIFFT' / ('DIFFT.'+stamp))
output_dir = Path('flux_results')
array_dir = output_dir / 'npy'
LINEAR_THRESHOLD, FLUX_LIMIT = .01, 5.
FPS, FIGSIZE, DPI = 5, (4,3), 45
`;

const glueFresh = freshCore + "\n\n" + freshEvents + "\n\n" + frBudgetPython.config + "\n\n" + frFreshwaterPython.mixing
  + "\n\n" + frBudgetPython.interface + "\n\n" + frNotebookPython.freshwater + `

import matplotlib.pyplot as plt
from contextlib import redirect_stdout
from io import StringIO
from PIL import Image

DEMO, series_name = True, 'synthetic'
series_dir = Path('series')
events = {'all': (0, 30)}
S_REF, SALINITY_EDGES, depth = 35., (32.,), None
TIME_SELECTION = slice(None)
geometry_basis, surface_mode = 'reference', 'zero'
PRE_PULSE_END_S, OFFSHORE_DISTANCES_M, USE_MOUTH_LAYOUT = 20., (1.,), False
min_inflow, SENSITIVITY_STRIDE = 1., 1
EXTRA_RATES = ()
DO_VERTICAL_MIXING = False
condition = '20261129_demo_a'
explicit_output = None
metadata = {'A': {'case_number': 1, 'runinfo': {'case_dir': Path('A')}},
            'B': {'case_number': 2, 'runinfo': {'case_dir': Path('B')}}}
representative = 'A'
layout = physical_layout((2, 3), 1, 1, x_cuts_m=(1,), y_cuts_m=(1,))
maps = [('000', np.zeros((2,3))), ('010', np.full((2,3), .5)), ('020', np.full((2,3), -.25))]
`;

const glueSalt = budgetCore + "\n\n" + frNotebookPython.salinity + `

DEMO, series_name = True, 'synthetic'
events = {'all': (0, 360)}
analyze_plume, layer_targets = True, [32.]
LAYER_DISTANCE_CUTS_M, LAYER_S_REF, TIME_SELECTION = (), 35., slice(0, 2)
LAYER_RAW_TRANSPORT, LAYER_FACE_BASE_METHOD = False, None
explicit_output, condition, series_dir = None, '20261129_demo_s', Path('series')
metadata = {'A': {'runinfo': {'case_dir': Path('A')}}}
`;
const glueResponse = budgetCommon + "\n\n" + frNotebookPython.transient + `

TARGET, X_INDEX, INCLUDE_LAYER_FROUDE = 32., 1, True
SALINITY_RATIO_SOURCE = 'salinity_ratio'
case = Path('case_1')
folder = transient_output_dir(case, 'S_32_x_1')
(folder / 'npz').mkdir(parents=True, exist_ok=True)
np.savez(result_path(folder / 'npz/summary.npz', 1), seconds=np.array([0.,10.]),
         pulse_peak_s=np.array(10.), pulse_width_s=np.array(5.))
`;

function glueStep({file, names, cell, ...lesson}) {
  researchSyntaxStep({file:"experiments/Fr/analysis/" + file, lines:cell,
    api:[], notebook:{file, functions:names}, ...lesson});
}

glueStep({
  id:"glue-list-output",title:"Notebookのファイル一覧から時刻名だけを取り出す",
  file:verticalNotebook,names:["list_output_files"],cell:"L103-L117",fixture:glueVertical,
  rule:"ファイル名の変数とドットを除き、時刻名をキーにします。数字と下線だけの名前を残すので、計算後の派生ファイルを除けます。",
  values:"<table><tr><th>名前</th><th>選ぶ結果</th></tr><tr><td>DIFFT.010</td><td>'010'として追加</td></tr><tr><td>DIFFT.010.npy</td><td>追加しない</td></tr></table>",
  prior:["kinaco-fr-step-section-list-files","ファイル名から時刻を集める"],
  demo:"print(sorted(list_output_files(case, 'S')))",
  before:"(case / 'DIFFT/DIFFT.010.npy').touch()\n",
  fragment:"files = list_output_files(case, 'DIFFT')",after:"print(sorted(files))",
  task:"DIFFTだけの時刻一覧を作ってください。",hint:"第1引数がケース、2番目が変数名です。",
  expected:"['000', '010']",checks:"assert files['010'].name == 'DIFFT.010'"
});
glueStep({
  id:"glue-match-times",title:"塩分と拡散係数の時刻が違うときに不足を確かめる",
  file:verticalNotebook,names:["compute_case_flux"],cell:"L205-L252",fixture:glueVertical,
  rule:"SとDIFFTの時刻の集合を比べ、別の集合なら計算に進まず ValueError を出します。それぞれに不足する時刻を最大5件ずつ示します。",
  values:"<table><tr><th>S</th><th>DIFFT</th><th>エラーに出る項目</th></tr><tr><td>000、010</td><td>000</td><td>DIFFTにない時刻 ['010']</td></tr></table>数字を適当に補わず不足したファイルを確認します。",
  prior:["kinaco-fr-step-comparison-align","時刻の集合を比べる"],
  demo:"print(sorted(set(list_output_files(case, 'S')) - {'000'}))",
  before:"(case / 'DIFFT/DIFFT.010').unlink()\nmessage = ''\ntry:\n    pass\n",
  fragment:"    compute_case_flux(1, case, array_dir)",
  after:"except ValueError as error:\n    message = str(error)\nprint(message.splitlines()[1])",
  task:"時刻010の拡散係数が欠けた模擬ケースに計算を呼び、どちらのファイルが足りないか確かめてください。",
  hint:"ケース番号、ケースのフォルダー、配列の出力先を順に渡します。",
  expected:"DIFFTにない時刻: ['010']",checks:"assert message and not array_dir.exists()"
});
glueStep({
  id:"glue-read-cross",title:"xを一つ選んで断面だけをコピーする",
  file:verticalNotebook,names:["read_cross_section"],cell:"L118-L129",fixture:glueVertical,
  rule:"3次元の値をディスクから参照する値にし、xを一つに絞ってから z×y のコピーを作ります。",
  values:"<table><tr><th>元の形</th><th>指定</th><th>結果</th></tr><tr><td>(3,2,4)</td><td>x=1</td><td>(3,2) のコピー</td></tr></table>サイズが期待より違えばValueErrorです。",
  prior:["kinaco-fr-step-section-read-view","表層と断面を切り出す"],
  demo:"print(read_cross_section(case / 'S/S.000', '>f4', (nz,ny,nx), 1).tolist())",
  before:"path = case / 'DIFFT/DIFFT.010'\n",
  fragment:"cross = read_cross_section(path, '>f4', (nz,ny,nx), 1)",
  after:"print(cross.shape, round(float(cross[0,0]), 1))",
  task:"時刻010の拡散係数をx=1の面だけ読んでください。",hint:"形の引数は (nz,ny,nx) です。",
  expected:"(3, 2) 0.4",checks:"assert cross.shape == (3, 2) and np.isclose(cross[0,0], .4)"
});
glueStep({
  id:"glue-z-from-metric",title:"層厚倍率から層端・層中心・勾配点を受け取る",
  file:verticalNotebook,names:["make_z_coordinates"],cell:"L151-L183",fixture:glueVertical,
  rule:"基準の層厚に倍率を掛け、層の端を求めます。隣り合う端の中点が層中心で、さらに隣り合う中心の中点が勾配点です。",
  values:"<table><tr><th>基準0.2、倍率</th><th>厚さ</th><th>勾配点</th></tr><tr><td>5/3、1</td><td>約0.333、0.2 m</td><td>約−0.233 m</td></tr></table>倍率が無い場合は1です。KINACOが既に倍率を掛けた値を返す版では二重に掛けない確認が必要です。",
  prior:["kinaco-fr-step-section-edges-centers","基準面から層中心を計算する"],
  demo:"print(make_z_coordinates(case, 3)[1].round(3).tolist())",
  before:"np.array([5/3, 1.], dtype='>f8').tofile(case / 'METRIC_Z')\n",
  fragment:"edges, centers, points = make_z_coordinates(case, 2)",
  after:"print(edges.round(3).tolist(), points.round(3).tolist())",
  task:"2層の模擬倍率から端と勾配点を表示してください。",hint:"第2引数は層の個数2です。",
  expected:"[-0.533, -0.2, 0.0] [-0.233]",checks:"assert points.shape == (1,) and len(centers) == 2"
});
glueStep({
  id:"glue-compute-then-save",title:"計算した断面を時刻ごとのファイルに保存する",
  file:verticalNotebook,names:["compute_case_flux"],cell:"L205-L252",fixture:glueVertical,
  rule:"時刻を照合してから、一時刻の断面を読み、フラックスを計算して保存します。描画は保存した配列を使う別の処理です。",
  values:"<table><tr><th>模擬の時刻</th><th>保存例</th><th>先頭の鉛直フラックス</th></tr><tr><td>000</td><td>F_z_x_1.000_1.npy</td><td>2 psu m/s</td></tr><tr><td>010</td><td>F_z_x_1.010_1.npy</td><td>4 psu m/s</td></tr></table>",
  prior:["kinaco-fr-step-gradient","塩分の鉛直勾配を求める"],
  demo:"with redirect_stdout(StringIO()):\n    compute_case_flux(1, case, array_dir)\nprint(np.load(array_dir / 'F_z_x_1.000_1.npy').shape)",
  before:"log = StringIO()\nwith redirect_stdout(log):\n    pass\n",
  fragment:"    compute_case_flux(1, case, array_dir)",
  after:"saved = np.load(array_dir / 'F_z_x_1.010_1.npy')\nprint(saved.shape, round(float(saved[0,0]),1))",
  task:"模擬の2時刻を計算・保存し、時刻010だけを読み返してください。",
  hint:"番号は1で、保存先は array_dir です。",
  expected:"(2, 2) 4.0",checks:"assert np.allclose(saved, 4) and len(list(array_dir.glob('F_z*.npy'))) == 2"
});

glueStep({
  id:"glue-plot-saved-flux",title:"保存した時刻一覧の順でフラックスの図を作る",
  file:verticalNotebook,names:["plot_case_flux"],cell:"L307-L432",fixture:glueVertical + "\nwith redirect_stdout(StringIO()):\n    compute_case_flux(1, case, array_dir)\n",
  rule:"保存された時刻の一覧から配列を選び、共通の色範囲で描きます。この教材では研究版で計算済みの目盛りの並びを使い、設定と目盛りを一致させます。",
  values:"<table><tr><th>入力</th><th>図</th></tr><tr><td>000と010の配列</td><td>PNG2枚とGIFの2フレーム</td></tr></table>生データを再計算せず、計算済みの時刻を明示して読みます。",
  prior:["kinaco-fr-step-glue-compute-then-save","時刻別の計算結果を先に保存する"],
  demo:"print(np.load(array_dir / 'processed_times_1.npy').tolist())",
  before:"with redirect_stdout(StringIO()):\n    pass\n",
  fragment:"    plot_case_flux(1, case, output_dir)",
  after:"from PIL import Image\nwith Image.open(output_dir / 'gif/F_z_x_1_1.gif') as image:\n    print(image.n_frames)",
  task:"計算済みの2時刻を入力にし、図とGIFを作ってください。",
  hint:"第3引数は npy を含む結果全体のフォルダーです。",
  expected:"2",checks:"assert image.n_frames == 2 and len(list(output_dir.rglob('*.png'))) == 2"
});

glueStep({
  id:"glue-values-column",title:"辞書の各行から同じ名前の列を取り出す",
  file:freshNotebook,names:["values"],cell:"L394-L397",fixture:glueFresh,
  rule:"行ごとに同じキーを読み、キーが無ければ NaN を入れます。行数と同じ長さの配列を作ります。",
  values:"<table><tr><th>3行にある面積</th><th>読み取る値</th></tr><tr><td>3、欄がない、5</td><td>[3, NaN, 5]</td></tr></table>欄がない行も位置を保ちます。",
  prior:["kinaco-persist","表を行ごとの辞書で持つ"],
  demo:"print(values([{'area':3}, {}, {'area':5}], 'area').tolist())",
  before:"rows = [{'fw_m3': 2.}, {'stamp':'010'}, {'fw_m3':4.}]\n",
  fragment:"column = values(rows, 'fw_m3')",after:"print(column.tolist())",
  task:"3行の体積の列を読み、2行目の欠測を残してください。",
  hint:"第2引数は列名です。",expected:"[2.0, nan, 4.0]",
  checks:"assert np.isnan(column[1]) and column.shape == (3,)"
});
glueStep({
  id:"glue-write-records",title:"全行に出る列名を集めてCSVにする",
  file:freshNotebook,names:["write_records"],cell:"L524-L532",fixture:glueFresh,
  rule:"各キーを最初に現れた順に一回ずつ見出しに追加します。ある列がその行に無いときは空欄になります。",
  values:"<table><tr><th>行</th><th>キー</th><th>決まった見出し</th></tr><tr><td>1</td><td>stamp と volume</td><td>stamp,volume</td></tr><tr><td>2</td><td>stamp と north</td><td>stamp,volume,north</td></tr></table>2行目の volume は空欄です。",
  prior:["kinaco-fr-step-budget-write-rows","先頭の行から見出しを作る方法"],
  demo:"path=Path('demo.csv')\nwrite_records(path, [{'a':1}, {'b':2}])\nprint(path.read_text().splitlines()[0])",
  before:"path=Path('practice.csv')\nrows=[{'stamp':'000','volume':3}, {'stamp':'010','north':2}]\n",
  fragment:"write_records(path, rows)",after:"print(path.read_text().strip())",
  task:"異なるキーを含む2行を、3列のCSVに保存してください。",
  hint:"書込みの引数は path と rows です。",
  expected:"stamp,volume,north\n000,3,\n010,,2",
  checks:"assert path.read_text().strip().endswith('010,,2')"
});
glueStep({
  id:"glue-condition-folder",title:"日時と識別子が入る条件フォルダーを一度だけ作る",
  file:freshNotebook,names:["prepare_output"],cell:"L554-L564",fixture:glueFresh,
  rule:"条件名が決まっていれば結果フォルダーを作成します。同じ名前があった場合は FileExistsError が出ます。新しい実行には別の条件名を使います。",
  values:"<table><tr><th>設定セルの値</th><th>場所</th></tr><tr><td>case_dir=A、条件20261129_demo_a</td><td>A/analysis_results/freshwater_transport/20261129_demo_a</td></tr><tr><td>同じ名前で2回目</td><td>FileExistsError</td></tr></table>条件名は上の設定セルで作る値です。",
  prior:["api:pathlib.Path.parent.mkdir","同名のフォルダーがあるときの設定"],
  demo:"print(prepare_output('A').name)",
  before:"label = 'B'\n",fragment:"folder = prepare_output(label)",
  after:"print(folder.relative_to(Path('B')))",task:"模擬ケースBの新しい条件フォルダーを作ってください。",
  hint:"ケース名のlabelを渡します。",expected:"analysis_results/freshwater_transport/20261129_demo_a",
  checks:"assert folder.is_dir()\ntry:\n    prepare_output(label)\nexcept FileExistsError:\n    pass\nelse:\n    raise AssertionError('重複した名前で停止します')"
});
glueStep({
  id:"glue-save-settings",title:"使用した基準塩分と時刻の選択をJSONに残す",
  file:freshNotebook,names:["save_settings"],cell:"L533-L553",fixture:glueFresh,
  rule:"Notebookの設定セルで決めた値とケース別の条件をまとめてJSONに書きます。数字やリストを型が分かる形で読めます。",
  values:"<table><tr><th>設定セルの値</th><th>JSONの欄</th></tr><tr><td>S_REF=35</td><td>s_ref_psu に35</td></tr><tr><td>slice(0, 2, 1)</td><td>time_selection に [0, 2, 1]</td></tr></table>設定を結果と同じ場所に保存します。",
  prior:["kinaco-fr-step-budget-save-diagnostics","条件と計算結果を同じ場所に保存する"],
  demo:"save_settings(Path('demo'), 1, {'A':{}})\nprint(json.loads(Path('demo/json/settings_1.json').read_text())['s_ref_psu'])",
  before:"TIME_SELECTION = slice(0,2,1)\noutput = Path('results')\n",
  fragment:"save_settings(output, 2, {'B': metadata['B']})",
  after:"saved = json.loads((output / 'json/settings_2.json').read_text())\nprint(saved['s_ref_psu'], saved['time_selection'])",
  task:"模擬ケースBに対する結果の設定を保存してください。",
  hint:"番号2と、ケースBの設定を含む辞書を渡します。",
  expected:"35.0 [0, 2, 1]",checks:"assert saved['cases']['B']['case_number'] == 2"
});

const glueResidual = glueFresh + `

depth = 2.
EXTRA_RATES = ('vertical_adv_up','vertical_diff_up','upper_lateral_out','lower_lateral_out',
               'upper_surface_in','lower_surface_in')
history = make_rows([3.,3.], 0., 0.)
for i, item in enumerate(history):
    item.update(dict.fromkeys(EXTRA_RATES, 0.))
    item.update(upper_fw_m3=1.+i, lower_fw_m3=2.-i, vertical_adv_up=.1)
events = {'all': (0,10)}
`;
glueStep({
  id:"glue-layer-residual",title:"上下の層で上向き輸送の符号を逆にする",
  file:freshNotebook,names:["summarize_case"],cell:"L613-L640",fixture:glueResidual,
  rule:"上向きの輸送は上層には入る量、下層からは出る量です。残差の式では上層で引き、下層で足します。",
  values:"<table><tr><th>層</th><th>貯留の変化</th><th>上向き移流1 m³の符号</th><th>残差</th></tr><tr><td>上</td><td>+1</td><td>−1</td><td>0</td></tr><tr><td>下</td><td>−1</td><td>+1</td><td>0</td></tr></table>放っておくと水は下層から上層へ移り、全体では差し引き0になります。",
  prior:["kinaco-fr-step-fwf-sign-convention","領域へ入る量と出る量の符号"],
  demo:"result = summarize_case('A', history, 10)[0]\nprint(result['upper_storage_change_m3'], result['lower_storage_change_m3'])",
  before:"case_name = 'B'\n",
  fragment:"result = summarize_case(case_name, history, 10)[0]",
  after:"print(result['upper_residual_m3'], result['lower_residual_m3'])",
  task:"上下の貯留変化が逆になる模擬のBケースで、残差を表示してください。",
  hint:"第3引数が最大間隔の10秒です。",expected:"0.0 0.0",
  checks:"assert result['case'] == 'B' and result['upper_storage_change_m3'] == 1"
});

glueStep({
  id:"glue-thinning",title:"時刻を間引いても最後の観測を残す",
  file:freshNotebook,names:["summarize_case"],cell:"L613-L640",fixture:glueFresh,
  rule:"時刻を同じ歩幅で間引きます。最後の時刻が選ばれなければ足し、許容間隔にも歩幅を掛けて再計算します。",
  values:"<table><tr><th>時刻</th><th>1件飛ばし</th><th>最後を補う</th></tr><tr><td>0、10、20、30</td><td>0、20</td><td>0、20、30</td></tr></table>端点までの収支が元の時間帯と同じか比べます。",
  prior:["kinaco-fr-step-fwf-event-endpoints","イベントの端点を比較する"],
  demo:"SENSITIVITY_STRIDE = 2\nprint(summarize_case('A', rows, 10)[0]['thinned_river_in_m3'])",
  before:"SENSITIVITY_STRIDE = 3\nrows = make_rows([0.,1.,2.,3.,4.], .2, .1)\nevents = {'all': (0,40)}\n",
  fragment:"summary = summarize_case('B', rows, 10)[0]",
  after:"print(summary['thinned_river_in_m3'], summary['thinned_residual_m3'])",
  task:"幅3で間引いた場合にも40秒で終わる収支を得てください。",
  hint:"設定セルの SENSITIVITY_STRIDE は3にしてあります。",
  expected:"8.0 0.0",checks:"assert summary['end_seconds'] == 40"
});

const glueProcess = glueFresh + `

events = {'all': (0,2400)}
def samples_for(scale):
    layout, z, area, samples = demo_case(scale, S_REF)
    return layout, z, area, 1500, lambda: iter(samples[:4])
`;

glueStep({
  id:"glue-case-loop",title:"同じ処理をケースごとの読込み関数で呼ぶ",
  file:freshNotebook,names:["process_case"],cell:"L685-L724",fixture:glueProcess,
  rule:"process_caseは領域、層の端、面積、時間間隔、読み込み関数を一組で受けます。読み込み関数を繰り返し、計算・積算・保存の順で進みます。",
  values:"<table><tr><th>ラベル</th><th>読む時刻</th><th>戻り値</th></tr><tr><td>A</td><td>0、600、1500、2400秒</td><td>履歴4行、イベント1行、保存先、代表ケースの図用データ</td></tr><tr><td>B</td><td>同じ4時刻</td><td>履歴4行、イベント1行、保存先、図用データはNone</td></tr></table>代表のラベルは設定セルの representative です。",
  prior:["kinaco-fr-step-section-process-cases","ケースごとに処理を繰り返す"],
  demo:"condition = None\nwith redirect_stdout(StringIO()):\n    result = process_case('A', samples_for(1.))\nprint(len(result[0]), result[3] is None)",
  before:"condition = None\nsettings = samples_for(0.)\nlog = StringIO()\nwith redirect_stdout(log):\n    pass\n",
  fragment:"    result = process_case('B', settings)",
  after:"print(len(result[0]), len(result[1]), result[3] is None)",
  task:"定常の模擬ケースBを処理し、戻った履歴・イベント・図用データの有無を表示します。",
  hint:"第1引数は B、第2引数が読み込みを含む settings です。",
  expected:"4 1 True",checks:"assert result[3] is None and result[1][0]['case'] == 'B'"
});
glueStep({
  id:"glue-common-color",title:"全時刻で共通の色範囲を決める",
  file:freshNotebook,names:["thickness_limit"],cell:"L725-L727",fixture:glueFresh,
  rule:"全フレームの有限な数の絶対値のうち最大を得ます。この数を正負対称の色範囲の端に使います。",
  values:"<table><tr><th>各時刻の最大絶対値</th><th>共通の色範囲</th></tr><tr><td>0、0.5、0.25</td><td>−0.5〜0.5</td></tr></table>すべて0の場合にも正のごく小さい下限を使います。",
  prior:["kinaco-color","値と色を対応づける"],
  demo:"print(thickness_limit(maps))",
  before:"frames = maps + [('030', np.full((2,3), -.75))]\n",
  fragment:"limit = thickness_limit(frames)",after:"print(limit)",
  task:"4時刻の共通色範囲の片側の端を求めてください。",hint:"渡すのは時刻と地図の組の並びです。",
  expected:"0.75",checks:"assert limit == .75"
});
glueStep({
  id:"glue-frame-generator",title:"共通色で1枚ずつ作った画像をGIFに渡す",
  file:freshNotebook,names:["save_map_gif"],cell:"L588-L612",fixture:glueFresh,
  rule:"中のジェネレーターは1回につき、時刻付きの地図を1枚だけ描きます。最初の画像に残りの画像を順に渡してGIFを保存します。",
  values:"<table><tr><th>用意した時刻</th><th>順序</th><th>全フレームの色範囲</th></tr><tr><td>000、010、020</td><td>000→010→020</td><td>−0.5〜0.5</td></tr></table>Pillowへ渡す時刻の長さは1フレーム200ミリ秒です。",
  prior:["kinaco-fr-step-glue-common-color","全時刻の色の端を求める"],
  demo:"print(thickness_limit(maps))",
  before:"output = Path('result')\nlimit = thickness_limit(maps)\n",
  fragment:"save_map_gif(output, layout, 'A', 1, maps, limit)",
  after:"with Image.open(output / 'gif/freshwater_thickness_1.gif') as gif:\n    print(gif.n_frames, gif.info['duration'])",
  task:"模擬ケースAの3時刻のGIFを作ってください。",
  hint:"最後に共通色範囲の上端 limit を渡します。",
  expected:"3 200",checks:"assert gif.n_frames == 3"
});
glueStep({
  id:"glue-demo-case",title:"答えを用意できる合成ケースを作って流れを試す",
  file:freshNotebook,names:["demo_case"],cell:"L169-L219",fixture:glueFresh,
  rule:"合成ケースでは、寸法と境界を先に決め、各時刻の流入・流出と矛盾しない量を設定します。これで時刻処理や保存の出力を確認できます。",
  values:"<table><tr><th>入力の指定</th><th>作るデータ</th></tr><tr><td>scale=0、基準35</td><td>3層×4行×6列の5時刻で一定の河川流量</td></tr><tr><td>scale=1、同じ基準</td><td>同じ格子で強さの時系列を加える</td></tr></table>実際の観測や解析の結果はここから判断しません。",
  prior:["kinaco-fr-step-glue-case-loop","ケースを読む流れ"],
  demo:"result = demo_case(0,35)\nprint(result[3][0][1].shape)",
  before:"scale = 1.\n",fragment:"layout, z, area, snapshots = demo_case(scale, 35)",
  after:"print(len(snapshots), snapshots[0][1].shape)",
  task:"ガウス型の増水とは別の合成例として、scale=1のサンプルを5時刻作ってください。",
  hint:"戻り値は領域・層の端・面積・サンプルの順です。",
  expected:"5 (3, 4, 6)",checks:"assert snapshots[-1][0].seconds == 3600"
});
glueStep({
  id:"glue-salt-demo",title:"塩分と輸送を別々に読む関数を合成データから受け取る",
  file:saltNotebook,names:["demo_inputs"],cell:"L157-L191",fixture:glueSalt,
  rule:"塩分収支の見本は、時刻を渡すとその時刻の模擬配列を返す関数を準備します。先に値を1回だけ渡す場合と違い、各時刻で必要な結果を求められます。",
  values:"<table><tr><th>ケース番号</th><th>塩分の形</th><th>最初の時刻</th></tr><tr><td>1または2</td><td>(4, 4, 4)</td><td>0秒。時刻による変化はこれより後に出る</td></tr></table>",
  prior:["kinaco-fr-step-budget-callback","読む関数を渡して必要な時刻に使う"],
  demo:"record, region = demo_inputs(1)\nprint(record[0][0])",
  before:"number = 2\n",
  fragment:"record, region = demo_inputs(number)",
  after:"stamp = record[0][-1]\nfield, wet = record[2](stamp)\nprint(field.shape, round(float(field[0,0,0]), 3))",
  task:"ケース2の合成入力を作り、最後の時刻の塩分を読んでください。",
  hint:"record[2] は読み込む関数です。用意した行が時刻を渡します。",
  expected:"(4, 4, 4) 34.928",checks:"assert wet.all() and region.x0 == 1"
});
glueStep({
  id:"glue-salt-settings",title:"塩分収支の設定を結果の条件フォルダーへ書く",
  file:saltNotebook,names:["prepare_output","save_settings"],cell:"L363-L390",fixture:glueSalt,
  rule:"条件名からフォルダーを作り、使った設定を同じ場所のJSONに書きます。塩分収支の設定には、計算で省いた物理の条件も含めます。",
  values:"<table><tr><th>条件</th><th>保存内容</th></tr><tr><td>固定の格子</td><td>fixed reference z, SSH omitted</td></tr><tr><td>設定した時刻の範囲</td><td>slice(0, 2, None)</td></tr></table>時刻の指定は、淡水Notebookのリスト形式と違い、このNotebookでは文字列です。",
  prior:["kinaco-fr-step-glue-save-settings","計算時の設定をJSONで保存する"],
  demo:"print(prepare_output('A').name)",
  before:"output = prepare_output('A')\n",
  fragment:"save_settings(output, 1, metadata)",
  after:"stored = json.loads((output/'json/settings_1.json').read_text())\nprint(stored['time_selection'], stored['geometry'])",
  task:"塩分収支の条件を保存してから、時刻設定と格子の前提を読み出してください。",
  hint:"保存先、番号、ケース設定を渡します。",
  expected:"slice(0, 2, None) fixed reference z, SSH omitted",
  checks:"assert stored['target_psu'] == 32"
});
glueStep({
  id:"glue-read-summary",title:"保存済みの要約NPZと強制のピークを読み戻す",
  file:responseNotebook,names:["transient_output_dir","read_transient_summary"],cell:"L126-L140",fixture:glueResponse,
  rule:"条件名と番号から保存したファイルを探します。ピークと幅の欄が両方あれば phase を組にします。どちらかが無ければ None です。",
  values:"<table><tr><th>ファイル内の欄</th><th>戻り値</th></tr><tr><td>秒 [0, 10]、ピーク10、幅5</td><td>時刻配列を持つ辞書と phase=(10, 5)</td></tr></table>層内Frを含む設定では保存先の条件名に salinity_ratio が付きます。",
  prior:["kinaco-fr-step-frf-summary-figures","保存済みデータで図を準備する"],
  demo:"print(transient_output_dir(case, 'S_32_x_1').name)",
  before:"number = 1\n",fragment:"folder, data, phase = read_transient_summary(case, number)",
  after:"print(data['seconds'].tolist(), phase)",task:"模擬の保存済み要約を読み、時刻と強制の情報を表示してください。",
  hint:"ケースと番号を渡します。",
  expected:"[0.0, 10.0] (10.0, 5.0)",checks:"assert phase == (10., 5.) and folder.name.endswith('_salinity_ratio')"
});

const gluePlots = glueFresh + `

history = [dict(dict.fromkeys(BUDGET_RATES, 0.), seconds=t, fw_m3=k, stamp=str(t),
                band_1_fw_m3=k, band_2_fw_m3=.5*k, mixing_band_0=.2*k, mixing_band_1=.3*k,
                x_zone_1_fw_m3=k, x_zone_2_fw_m3=0., y_zone_1_fw_m3=k, y_zone_2_fw_m3=0.)
           for k,t in enumerate([0,10,20])]
accum = cumulative_budget(history, 10)
thickness = maps[-1][1]
`;

glueStep({
  id:"glue-map-plot",title:"座標の単位と色範囲を指定して地図を描く",
  file:freshNotebook,names:["map_plot"],cell:"L398-L416",fixture:gluePlots,
  rule:"格子の端をメートルからキロメートルに直し、値を色で描きます。limitを渡すと、負と正に同じ幅の色範囲を使います。",
  values:"<table><tr><th>模擬のx範囲</th><th>limit</th><th>図</th></tr><tr><td>0〜3 m</td><td>0.5</td><td>xは0〜0.003 km、色は−0.5〜0.5</td></tr></table>",
  prior:["kinaco-fr-step-glue-common-color","全時刻の色範囲を共有する"],
  demo:"fig, ax = plt.subplots()\nimage = map_plot(ax, layout, thickness, 'Demo', .5)\nprint(image.get_clim())",
  before:"fig, ax = plt.subplots()\nlimit = .75\n",
  fragment:"image = map_plot(ax, layout, thickness, 'Practice', limit)",
  after:"print(image.get_clim(), ax.get_xlabel())",task:"地図を−0.75〜0.75の色範囲で描いてください。",
  hint:"最後にlimitを渡します。",expected:"(-0.75, 0.75) Alongshore x [km]",
  checks:"assert image.get_clim() == (-.75, .75)"
});
glueStep({
  id:"glue-style-time",title:"時系列の各図へ0の補助線を入れる",
  file:freshNotebook,names:["style_time"],cell:"L417-L423",fixture:gluePlots,
  rule:"各グラフに横の0を示す線を入れます。時刻の単位は最後の軸のラベルに付けます。",
  values:"<table><tr><th>グラフ</th><th>補助線</th><th>横軸の説明</th></tr><tr><td>上</td><td>y=0</td><td>なし</td></tr><tr><td>下</td><td>y=0</td><td>Elapsed time [h]</td></tr></table>",
  prior:["api:matplotlib.axes.Axes.set_xlabel","軸を選んで文字を付ける"],
  demo:"fig, ax = plt.subplots()\nstyle_time([ax])\nprint(ax.get_xlabel())",
  before:"fig, axes = plt.subplots(2,1)\n",
  fragment:"style_time(axes)",after:"print([len(ax.lines) for ax in axes], axes[-1].get_xlabel())",
  task:"二段の図に補助線を入れ、最後の軸のラベルを表示してください。",hint:"axesをそのまま渡します。",
  expected:"[1, 1] Elapsed time [h]",checks:"assert axes[0].get_xlabel() == ''"
});
glueStep({
  id:"glue-plot-case",title:"一つのケースから複数の図を名前で受け取る",
  file:freshNotebook,names:["plot_case"],cell:"L424-L487",fixture:gluePlots,
  rule:"履歴と積算から時系列、最後の厚さから地図を作ります。図が入った辞書の名前でどれを見るか選べます。",
  values:"<table><tr><th>図の元</th><th>名前</th></tr><tr><td>流入と流出の積算</td><td>01_cumulative_budget</td></tr><tr><td>区画ごとの時系列</td><td>02_zone_routes</td></tr><tr><td>最後の厚さ</td><td>03_freshwater_thickness</td></tr></table>深さを指定したときは分割の図も作ります。",
  prior:["kinaco-fr-step-frf-summary-figures","図を辞書から選ぶ"],
  demo:"figures=plot_case(layout, history, accum, thickness, 'A', .5)\nprint(len(figures))",
  before:"name = 'B'\n",
  fragment:"figures = plot_case(layout, history, accum, thickness, name, .5)",
  after:"print(list(figures))",task:"ケースBの記録から名前付きの図を作ってください。",
  hint:"領域、履歴、積算、厚さ、ラベル、色範囲の順です。",
  expected:"['01_cumulative_budget', '02_zone_routes', '03_freshwater_thickness']",
  checks:"assert figures['01_cumulative_budget'].axes[0].get_xlabel() == 'Elapsed time [h]'"
});
glueStep({
  id:"glue-plot-classes",title:"塩分帯の図にケース差の欄を加えるか選ぶ",
  file:freshNotebook,names:["plot_classes"],cell:"L488-L523",fixture:gluePlots,
  rule:"塩分帯の折れ線は常に描きます。差の行を渡すと下に棒の図が付きます。空なら上の図だけです。",
  values:"<table><tr><th>differences</th><th>軸の数</th></tr><tr><td>[]</td><td>1</td></tr><tr><td>[ケース差の辞書]</td><td>2</td></tr></table>模擬の塩分帯の境目は32です。",
  prior:["kinaco-fr-step-fwf-control-difference","ケース差の行の出し方"],
  demo:"print(len(plot_classes(history, 'A', []).axes))",
  before:"differences = [{'case':'A', 'event':'all', 'delta_river_in_m3':1.}]\n",
  fragment:"figure = plot_classes(history, 'A', differences)",
  after:"print(len(figure.axes), figure.axes[1].get_title())",
  task:"ケース差の情報を渡し、二段目の図の名前を表示してください。",
  hint:"第3引数に differences を渡します。",
  expected:"2 Pulse minus steady inflow control",checks:"assert len(figure.axes) == 2"
});
glueStep({
  id:"glue-plot-band-mixing",title:"同じ塩分帯を2つの図で対応させる",
  file:freshNotebook,names:["plot_band_mixing"],cell:"L668-L684",fixture:gluePlots,
  rule:"横に時刻、縦に塩分帯を並べます。上の色は淡水、下の色は混合で、帯の番号は同じです。",
  values:"<table><tr><th>塩分の区切り</th><th>図の中の帯番号</th></tr><tr><td>32</td><td>0が32未満、1が32以上</td></tr></table>この図では位置の対応を保ったまま量を比べられます。",
  prior:["kinaco-fr-step-mixf-snapshot","混合の値を塩分帯ごとに得る"],
  demo:"fig = plot_band_mixing(history, 'A')\nprint(len(fig.axes))",
  before:"label = 'B'\n",fragment:"figure = plot_band_mixing(history, label)",
  after:"print(len(figure.axes), figure.axes[1].get_xlabel())",
  task:"ケースBの帯の図を作り、カラーバーを含む軸数と横軸の単位を表示してください。",
  hint:"履歴の次に図のラベルを渡します。",
  expected:"4 Elapsed [h]",checks:"assert figure.axes[1].get_ylabel() == 'Salinity band [psu]'"
});

glueStep({
  id:"glue-mixing-inputs",title:"必要な時刻に拡散係数だけを読む関数を受け取る",
  file:freshNotebook,names:["mixing_inputs"],cell:"L641-L667",fixture:gluePlots+`

DEMO = False
ORIGIN_M = (0.,0.)
MIXING_DISTANCE_CUTS_M = ()
mock = SimpleNamespace(config=SimpleNamespace(delta_x=1., delta_y=1.),
    read_field=lambda name, stamp: np.full((2,2,3), float(stamp)))
datasets = {'A': (None, mock)}
`,
  rule:"関数を受け取る段階では拡散係数の配列をまだ読みません。受け取った関数に時刻を渡すと、その時刻の領域だけを返します。",
  values:"<table><tr><th>渡す時刻</th><th>模擬で返す値</th></tr><tr><td>'010'</td><td>値10の2層×2行×3列</td></tr></table>距離帯を設定しない例なので zones は None です。",
  prior:["kinaco-fr-step-budget-callback","時刻を受け取る読込関数"],
  demo:"reader, zones = mixing_inputs('A', layout)\nprint(reader('010').shape)",
  before:"label = 'A'\n",fragment:"reader, zones = mixing_inputs(label, layout)",
  after:"field = reader('020')\nprint(field.shape, float(field[0,0,0]), zones)",
  task:"読込関数を受け取り、時刻020の範囲を表示してください。",
  hint:"先に mixing_inputs を呼び、戻る関数を reader に入れます。",
  expected:"(2, 2, 3) 20.0 None",
  checks:"assert zones is None and np.all(field == 20)"
});

glueStep({
  id:"glue-save-case",title:"一つのケースの表と地図をそれぞれの場所に保存する",
  file:freshNotebook,names:["save_case"],cell:"L565-L587",fixture:gluePlots,
  rule:"履歴・積算・イベントはCSV、最後の地図と座標はNPZ、計算の設定はJSONです。すべてにケース番号を付けて同じ条件フォルダーへ保存します。",
  values:"<table><tr><th>種類</th><th>名前の一例</th></tr><tr><td>履歴</td><td>csv/A_history_1.csv</td></tr><tr><td>最後の地図</td><td>npz/A_last_map_1.npz</td></tr><tr><td>設定</td><td>json/settings_1.json</td></tr></table>",
  prior:["kinaco-fr-step-glue-save-settings","設定のJSONを作る"],
  demo:"result = Path('demo')\nsave_case(result, 'A', layout, history, accum, [{'event':'all'}], thickness)\nprint((result/'json/settings_1.json').is_file())",
  before:"result = Path('case_results')\nrecords = [{'event':'all'}]\n",
  fragment:"save_case(result, 'A', layout, history, accum, records, thickness)",
  after:"paths = list(result.rglob('*.*'))\nprint(len(paths))",
  task:"模擬のケースAについて、指定された種類のファイルを保存してください。",
  hint:"履歴の後に積算、イベント、最後に厚さが続きます。",
  expected:"5",checks:"assert (result/'npz/A_last_map_1.npz').is_file() and (result/'json/settings_1.json').is_file()"
});

const glueProjectExpected = "4 4 35.0 [0, 4, None] 4 True";
const glueProjectEnd = "\noutput, histories, limit = run_notebook()\nwith Image.open(output/'gif/freshwater_thickness_1.gif') as gif:\n    frames = gif.n_frames\nconfig = json.loads((output/'json/settings_1.json').read_text())\nprint(len(histories['A']), len(histories['B']), config['s_ref_psu'], config['time_selection'], frames, colors_seen == [(-limit,limit)] * 4)";
kinacoLesson(kinacoFr, "fr-notebook-glue", "まとめ｜Notebookと同じ順で結果を読み、保存し、GIFにする",
  "4時刻ずつの2ケースを照合し、CSV、条件のJSON、共通色のGIFを作る。",
  "<p>ケースAとBの模擬ソースは0、600、1500、2400秒を持ちます。設定セルからS_REF=35と範囲slice(0, 4)を使います。<a href='index.html?lesson=kinaco-fr-step-glue-case-loop'>ケースの処理</a>、<a href='index.html?lesson=kinaco-fr-step-glue-save-settings'>設定の保存</a>、<a href='index.html?lesson=kinaco-fr-step-glue-frame-generator'>GIFの作り方</a>を見返せます。</p>",
  "<table><tr><th>確認する値</th><th>模擬の期待</th></tr><tr><td>AとBの履歴</td><td>各4行。時刻0、600、1500、2400秒</td></tr><tr><td>JSON</td><td>基準塩分35、時刻の選択[0, 4, None]</td></tr><tr><td>GIF</td><td>ケースAの4フレーム。すべて −limit〜limit</td></tr></table>",
  "run_notebook() を書きます。両ケースの時刻を照合し、順に処理して保存します。ケースAの保存結果と図用データを使い、計算した共通色の範囲でGIFを保存してください。Aの出力、両方の履歴、色範囲を組で返します。",
  "先に読み込み関数を呼び出して時刻だけを確認します。process_caseの4番目の戻り値は代表ケースの図用データで、最後の欄からフレームを選びます。",
  {
    fixture:glueProcess + `

TIME_SELECTION = slice(0,4)
settings = {'A': samples_for(1.), 'B': samples_for(0.)}
colors_seen = []
original_map_plot = map_plot
def map_plot(axis, layout, height, title, limit=None):
    image = original_map_plot(axis, layout, height, title, limit)
    colors_seen.append(image.get_clim())
    return image
`,
    notebook:{file:freshNotebook, functions:["process_case","save_case","save_settings","save_map_gif","thickness_limit"]},
    example:"print([[entry.seconds for entry, *_ in settings[label][-1]()] for label in settings])",
    starter:"def run_notebook():\n    # 時刻の照合、ケースの処理、色範囲、GIFを順番に書く\n    ...\n"+glueProjectEnd,
    solution:`def run_notebook():
    time_lists = [[entry.seconds for entry, *_ in read_samples()] for _, _, _, _, read_samples in settings.values()]
    if any(times != time_lists[0] for times in time_lists):
        raise ValueError('ケースの選択時刻をそろえてください')
    histories = {}
    with redirect_stdout(StringIO()):
        for label, inputs in settings.items():
            history, summary, output, plot_data = process_case(label, inputs)
            histories[label] = history
            if label == representative:
                main_output, main_plot = output, plot_data
    region, _, _, _, frames = main_plot
    limit = thickness_limit(frames)
    save_map_gif(main_output, region, representative, 1, frames, limit)
    return main_output, histories, limit
`+glueProjectEnd,
    expected:glueProjectExpected,
    checks:`assert callable(run_notebook)
assert config['s_ref_psu'] == 35 and config['time_selection'] == [0,4,None]
assert frames == 4 and colors_seen == [(-limit,limit)] * 4
for label, history in histories.items():
    number = metadata[label]['case_number']
    folder = metadata[label]['result_directory']
    with (folder / 'csv' / f'{label}_history_{number}.csv').open(newline='') as stream:
        records = list(csv.DictReader(stream))
    assert len(records) == 4 and [int(row['seconds']) for row in records] == [0,600,1500,2400]
    assert 'fw_m3' in records[0] and np.isclose(float(records[-1]['fw_m3']), history[-1]['fw_m3'])
    with (folder / 'csv' / f'events_{number}.csv').open(newline='') as stream:
        row = next(csv.DictReader(stream))
    assert np.isclose(float(row['residual_m3']), 0, atol=1e-5)`
  });
