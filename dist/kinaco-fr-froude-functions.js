const froudeLayerFixture = budgetCase + "\n\n" + frFroudePython.gravity + "\n\n" + frFroudePython.layer;
const froudeMetrics = budgetCore + "\n\n" + frFroudePython.metrics + `

times = np.array([0., 3600., 7200., 10800., 14400.])
data = {'seconds': times}
for name in SCALES:
    data[f'scale_{name}'] = np.zeros(5)
data['scale_area'] = np.array([0., 1., 2., 1., 0.])
data['scale_front'] = np.array([0., 2., 3., 4., 0.])
phase = (7200., 7200.)
`;
const froudePulse = matchingForcing + "\n\n" + frFroudePython.metrics + `

cfg = pulse.config
cfg.runinfo_path.write_text(cfg.runinfo_path.read_text().replace('periods=3', 'periods=5'))
for k, speed in enumerate([1., 2., 4., 2., 1.]):
    np.full((1, 2), speed, dtype='>f4').tofile(cfg.input_dir / f'V.{k}')
wet_mouth = np.array([[True, False]])
`;
const froudeStudyFigures = froudeMetrics + `

data.update(y_m=np.array([0., 1.]), x_index=np.array(1), salinity_cuts_psu=np.array([32.]))
for key in ('section_b_m', 'section_fz_psu_m_s', 'band_freshwater_m3', 'band_mixing'):
    data[key] = np.array([[k, k+1] for k in range(5)], dtype=float)
for coord in ('front', 'salinity', 'mouth'):
    data[f'edges_{coord}'] = np.array([0., 1., 2.])
    for key in FIELDS:
        data[f'binned_{coord}_{key}'] = np.array([[.1*k, .2*k] for k in range(5)])
`;

function froudeStep({module = "froude", member, ...lesson}) {
  researchSyntaxStep({file:"plume/" + module + ".py",
    api:member ? [["plume." + module + "." + member, "function"]] : [],
    fixture:frFroudePython.gravity, ...lesson});
}

froudeStep({
  id:"frf-salinity-ratio",title:"海水と河川の塩分の割合から既定の換算重力を求める",member:"salinity_ratio_gravity",lines:"L33-L49",
  rule:"海の塩分から河川の塩分を引き、海の塩分で割ってから重力を掛けます。海の塩分は川より大きく、川は0以上、重力は正が必要です。",
  values:"<table><tr><th>海</th><th>川</th><th>計算</th><th>戻り値</th></tr><tr><td>35</td><td>20</td><td>9.81 × 15 ÷ 35</td><td>約4.2043 m/s²</td></tr><tr><td>35</td><td>35</td><td>海が川より大きくない</td><td>ValueError</td></tr></table>研究側の河口Frの既定値です。線形EOSを指定する場合は別の式を使います。",
  prior:["kinaco-fr-step-linear-eos","線形EOSの式とその指定"],
  demo:"print(round(salinity_ratio_gravity(), 4))",
  before:"sea, river = 30., 10.\n",fragment:"gravity = salinity_ratio_gravity(sea, river)",
  after:"print(round(gravity, 2))",task:"海30、川10の塩分比による換算重力を求めてください。",
  hint:"海、河川の順に渡し、重力は既定の9.81を使います。",
  expected:"6.54",checks:"assert np.isclose(gravity, 6.54) and np.isclose(salinity_ratio_gravity(), 4.204285714285714)"
});

froudeStep({
  id:"frf-two-gravities",title:"換算重力の選び方で同じ流れのFrがどう変わるか計算する",lines:"L25-L49",
  rule:"同じ流速と厚さであっても、Frは換算重力と厚さを掛けた値の平方根で割るので、換算重力の選択が結果を変えます。",
  values:"<table><tr><th>塩分35・20</th><th>換算重力</th><th>流速1、厚さ2でのFr</th></tr><tr><td>塩分比</td><td>約4.2043</td><td>約0.345</td></tr><tr><td>線形EOS</td><td>約0.11768</td><td>約2.061</td></tr></table>換算重力の比は約35.7、Frの比はその平方根で約6です。",
  prior:["kinaco-fr-step-frf-salinity-ratio","塩分比で換算重力を計算する"],
  demo:"eos = {'gravity_m_s2': 9.80665, 'beta_per_psu': .0008}\nprint(round(salinity_ratio_gravity()/reduced_gravity(eos,35,20), 1))",
  before:"eos = {'gravity_m_s2': 9.80665, 'beta_per_psu': .0008}\ng1, g2 = salinity_ratio_gravity(), reduced_gravity(eos, 35, 20)\nu, depth = 1., 2.\n",
  fragment:"first, second = u / np.sqrt(g1 * depth), u / np.sqrt(g2 * depth)",
  after:"print(round(first, 3), round(second, 3))",task:"厚さと速さを同じにし、2通りのFrを表示してください。",
  hint:"各換算重力に depth を掛け、平方根で u を割ります。",
  expected:"0.345 2.061",checks:"assert np.isclose(second / first, np.sqrt(g1/g2))"
});

const froudeLayerMap = budgetCommon + "\n\n" + frBudgetPython.interface + "\n\n" + frFroudePython.gravity + "\n\n" + frFroudePython.layer + `

salt = np.array([[[20., 25., 30.]], [[20., 25., 30.]]])
wet = np.ones_like(salt, bool)
u = np.ones_like(salt)
v = np.zeros_like(salt)
edges = [-2., -1., 0.]
`;
froudeStep({
  id:"frf-layer-gprime",title:"水柱ごとの層平均塩分から換算重力の地図を読む",member:"layer_froude",lines:"L84-L106",fixture:froudeLayerMap,
  rule:"層内Frでは、河川塩分を使う位置に各地点の層平均塩分を入れます。そのため、同じ海でも場所ごとに換算重力が変わります。",
  values:"<table><tr><th>層平均塩分</th><th>海35との差</th><th>換算重力 [m/s²]</th></tr><tr><td>20</td><td>15</td><td>4.2043</td></tr><tr><td>25</td><td>10</td><td>2.8029</td></tr><tr><td>30</td><td>5</td><td>1.4014</td></tr></table>この見本は3列とも1層目と2層目の塩分が同じです。座標の順は (z, y, x)、戻る地図は (y, x) です。",
  prior:["kinaco-fr-step-layer-salinity","層の厚さで平均塩分を求める"],
  demo:"result = layer_froude(salt, wet, u, v, edges, 35)\nprint(result['g_prime_m_s2'].round(4).tolist())",
  before:"ocean = 40.\n",fragment:"result = layer_froude(salt, wet, u, v, edges, ocean)",
  after:"print(result['g_prime_m_s2'].round(4).tolist())",task:"海40の条件で3地点の換算重力を表示してください。",
  hint:"第6引数に ocean を渡し、換算重力の欄を読みます。",
  expected:"[[4.905, 3.6788, 2.4525]]",checks:"np.testing.assert_allclose(result['g_prime_m_s2'], 9.81 * np.array([[20,15,10]]) / 40)"
});

froudeStep({
  id:"frf-mouth-face-index",title:"河口の面番号をVの配列の添字に直す",lines:"L155-L166",
  rule:"Vの並びが各セルの北側の面を持つとき、面番号は直前の南側セルの番号より1大きくなります。面20のVの添字は19です。",
  values:"<table><tr><th>セル (南から)</th><th>セルの北の面番号</th><th>北側保存のVの添字</th></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>2</td><td>1</td></tr><tr><td>2</td><td>3</td><td>2</td></tr></table>河口面番号と生のVの格納番号を区別します。",
  prior:["kinaco-fr-step-budget-expand-compact","どの面を保存した配列か確認する"],
  fixture:"import numpy as np\nvelocity = np.array([[[1, 2], [3, 4], [5, 6], [7, 8]]])\n",
  demo:"print(velocity[:,2-1,:].tolist())",before:"mouth_y = 3\n",
  fragment:"section = velocity[:, mouth_y - 1, :]",after:"print(section.tolist())",
  task:"河口面3に対応するz×x断面を取り出してください。",
  hint:"y方向の添字だけを固定します。",expected:"[[5, 6]]",
  checks:"assert section.shape == (1, 2) and section.tolist() == [[5, 6]]"
});

const froudeEos = frFroudePython.gravity + "\npath = Path('RUNINFO')\n";
froudeStep({
  id:"frf-linear-eos-none",title:"線形EOSの設定が使われているか確かめる",member:"linear_eos",lines:"L11-L22",fixture:froudeEos,
  rule:"RUNINFOのeq_of_state が1なら線形EOSの係数を辞書にして返します。1以外なら None が返ります。",
  values:"<table><tr><th>eq_of_state</th><th>戻り値</th></tr><tr><td>1、係数は省略</td><td>beta_per_psu=0.0008、gravity_m_s2=9.80665 の辞書</td></tr><tr><td>2</td><td>None</td></tr></table>値を指定した場合は有限で正の数が必要です。",
  prior:["kinaco-fr-step-eos-defaults","線形EOSの既定値"],
  demo:"path.write_text('&parameters eq_of_state=1 /')\nprint(linear_eos(path))",
  before:"path.write_text('&parameters eq_of_state=2 /')\n",
  fragment:"settings = linear_eos(path)",after:"print(settings)",
  task:"線形EOSを選んでいない模擬設定を読み、結果を表示してください。",
  hint:"linear_eosに渡すのは設定ファイル名です。",expected:"None",checks:"assert settings is None"
});

froudeStep({
  id:"frf-eos-dict",title:"線形EOSの係数の辞書を渡して換算重力を得る",member:"reduced_gravity",lines:"L25-L30",
  rule:"研究関数の最初の引数は係数の辞書全体です。中のgravity_m_s2とbeta_per_psuを読み、海と川の塩分の差を掛けます。",
  values:"<table><tr><th>係数辞書</th><th>塩分</th><th>計算</th></tr><tr><td>9.80665と0.0008</td><td>海35・川20</td><td>9.80665 × 0.0008 × 15 ≃ 0.11768</td></tr></table>教材の線形EOSの練習では各係数を個別に引数へ渡しました。",
  prior:["kinaco-fr-step-frf-linear-eos-none","係数の辞書を受け取る"],
  demo:"eos = {'gravity_m_s2': 9.80665, 'beta_per_psu': .0008}\nprint(round(reduced_gravity(eos,35,20), 5))",
  before:"eos = {'gravity_m_s2': 9.8, 'beta_per_psu': .001}\n",
  fragment:"g_prime = reduced_gravity(eos, 34, 24)",after:"print(round(g_prime, 3))",
  task:"用意した係数の辞書で海34・川24の換算重力を求めてください。",
  hint:"係数の辞書を第1引数、塩分2つをその後に渡します。",
  expected:"0.098",checks:"assert np.isclose(g_prime, .098)"
});

const mouthArithmetic = frFroudePython.gravity + "\nwet = np.array([True, True, False])\nareas = np.array([2., 4., 1.])\n";
froudeStep({
  id:"frf-mouth-area-mean",title:"面積加重とセルの単純平均を引数で選ぶ",member:"mouth_statistics",lines:"L52-L72",fixture:mouthArithmetic,
  rule:"面積で平均する場合は流速×面積を足してから面積の合計で割ります。セル平均の場合は各区画の流速を同じ重みで平均します。",
  values:"<table><tr><th>水の速度</th><th>面積</th><th>面積平均</th><th>単純平均</th></tr><tr><td>1、4</td><td>2、4</td><td>(2+16)÷6=3</td><td>(1+4)÷2=2.5</td></tr></table>戻り値は平均流速、流量、有限な面積の割合の組です。陸の値には関係しません。",
  prior:["kinaco-fr-step-section-unweighted-mean","単純平均と面積平均の違い"],
  demo:"print(mouth_statistics([1.,4.,9.], wet, areas, average='area'))",
  before:"speed = [1., 4., 9.]\n",fragment:"velocity, flow, coverage = mouth_statistics(speed, wet, areas, average='cell')",
  after:"print(velocity, flow, coverage)",task:"単純平均を選び、3つの値を表示してください。",
  hint:"第4引数を average='cell' と書きます。",expected:"2.5 18.0 1.0",
  checks:"assert (velocity, flow, coverage) == (2.5, 18, 1)"
});
froudeStep({
  id:"frf-mouth-coverage",title:"水の一部に欠測があるときに面積の割合だけを受け取る",lines:"L57-L64",fixture:mouthArithmetic,
  rule:"有効な水域の面積を水域全体の面積で割ると coverage です。水の位置に欠測が一つでもあれば平均流速と流量はNaNです。",
  values:"<table><tr><th>水の面積</th><th>欠測</th><th>戻る3値</th></tr><tr><td>2と4</td><td>面積4の点</td><td>NaN、NaN、2/6</td></tr></table>欠測部分を0として流量を計算する処理はありません。",
  prior:["kinaco-fr-step-frf-mouth-area-mean","水域の面積で値を集計する"],
  demo:"print(mouth_statistics([1.,np.nan,9.], wet, areas))",
  before:"speed = [np.nan, 4., 9.]\n",fragment:"mean, flow, coverage = mouth_statistics(speed, wet, areas)",
  after:"print(mean, flow, round(coverage, 3))",task:"面積2の区画が欠測ならどの割合になるか確かめてください。",
  hint:"第1引数は欠測を含む speed です。",expected:"nan nan 0.667",
  checks:"assert np.isnan(mean) and np.isnan(flow) and np.isclose(coverage, 2/3)"
});

froudeStep({
  id:"frf-south-velocity",title:"流入断面を経過秒と一緒に順番に受け取る",
  module:"fr_forcing",member:"south_velocity",lines:"L40-L59",fixture:matchingForcing+"\nimport f90nml\n",
  rule:"CONSTANTは1組、LINEARは時刻順に1組ずつ返します。LINEARの名前の $n は番号に置き換えます。stop_seconds と同じ秒は範囲に入りません。",
  values:"<table><tr><th>指定</th><th>経過秒</th><th>断面の値</th></tr><tr><td>定常</td><td>0</td><td>[[1, 1]]</td></tr><tr><td>10秒間隔の系列、終了20秒</td><td>0、10</td><td>[[1, 1]] が2組</td></tr></table>断面はzの行、xの列です。",
  prior:["kinaco-fr-step-grammar-yield","ジェネレーターから値を順番に受け取る"],
  demo:"nml = f90nml.read(control.config.runinfo_path)\nprint([sec for sec, values in south_velocity(control.config, nml)])",
  before:"nml = f90nml.read(pulse.config.runinfo_path)\n",
  fragment:"entries = list(south_velocity(pulse.config, nml, stop_seconds=20))",
  after:"print([sec for sec, values in entries])",task:"模擬の系列から20秒より前の断面だけを受け取ってください。",
  hint:"stop_seconds=20 を名前付きで指定します。",expected:"[0, 10]",
  checks:"assert len(entries) == 2 and entries[0][1].shape == (1, 2)"
});
froudeStep({
  id:"frf-forcing-scale",title:"河口の最大流速からピーク時刻と半値幅を求める",
  module:"transient",member:"forcing_scale",lines:"L19-L52",fixture:froudePulse,
  rule:"各時刻で河口の水の区画にある北向き流速の最大を取ります。背景とピークの中間を横切る時刻を左右で求め、差を幅にします。",
  values:"<table><tr><th>時刻 [秒]</th><th>最大速度</th><th>計算結果</th></tr><tr><td>0、10、20、30、40</td><td>1、2、4、2、1</td><td>ピーク20秒、半値2.5を横切るのは12.5秒と27.5秒、幅15秒</td></tr></table>速度が欠ける時刻がある場合は有効なピークを決められずエラーです。",
  prior:["kinaco-fr-step-frf-south-velocity","時間順に流入断面を受け取る"],
  demo:"print(pulse_scale([0,10,20,30,40], [1,2,4,2,1]))",
  before:"river = wet_mouth\n",fragment:"peak, width = forcing_scale(pulse, river)",
  after:"print(peak, width)",task:"用意した模擬河口の流速から、ピークと幅を秒で受け取ってください。",
  hint:"第2引数に水の区画の印 river を渡します。",
  expected:"20.0 15.0",checks:"assert (peak, width) == (20, 15)"
});
froudeStep({
  id:"frf-layer-case",title:"時刻ごとの層内Frと面積の時系列を保存する",member:"write_layer_froude_case",lines:"L142-L185",
  fixture:froudeLayerFixture + "\ndataset = FixedReferenceCase.open(case, model_version='synthetic', acknowledge_ssh_omission=True)\nsides = {'U': 'upper', 'V': 'lower'}\n",
  rule:"1時刻ずつ読み、流速の面を中心へ平均してからFrの地図を計算します。地図は時刻ごとに別ファイル、Frが1を超える面積は1つのCSVにまとめます。",
  values:"<table><tr><th>時刻</th><th>地図の保存</th><th>履歴の保存</th></tr><tr><td>0秒と60秒</td><td>時刻名付きNPZが2件</td><td>supercritical_historyのCSVに2行</td></tr></table>規則を識別できるよう g_prime_source に salinity_ratio を記録します。",
  prior:["kinaco-fr-step-save-maps","時刻別の配列を保存する"],
  demo:"folder = write_layer_froude_case(dataset, STAMPS[:1], 1, stored_sides=sides, target=32, mouth_y=1, river_salinity=20, ocean_salinity=35)\nprint(folder.name)",
  before:"stamps = STAMPS[:2]\n",
  fragment:"folder = write_layer_froude_case(dataset, stamps, 1, stored_sides=sides, target=32, mouth_y=1, river_salinity=20, ocean_salinity=35)",
  after:"print(folder.name, len(list((folder / 'npz').glob('*.npz'))))",
  task:"最初の2時刻の地図と履歴を保存してください。",
  hint:"面の保存位置は stored_sides=sides、他の条件は名前付きで指定します。",
  expected:"S_32_salinity_ratio 2",
  checks:"assert len(list((folder/'npz').glob('*.npz'))) == 2\nwith np.load(next((folder/'npz').glob('*.npz'))) as stored:\n    assert stored['froude'].shape == (4,5) and stored['g_prime_source'].item() == 'salinity_ratio'"
});
froudeStep({
  id:"frf-pulse-metrics",title:"指標ごとのピーク・遅れ・積分を3行の配列で読む",
  module:"transient",member:"pulse_metrics",lines:"L295-L319",fixture:froudeMetrics,
  rule:"1行目が最大、2行目が強制のピークからの遅れを時間で表した数、3行目が秒を使った符号付き積分です。同じ指標は同じ列に並びます。",
  values:"<table><tr><th>指標</th><th>ピーク</th><th>強制2時間からの遅れ</th><th>積分</th></tr><tr><td>面積</td><td>2</td><td>0 h</td><td>14,400</td></tr><tr><td>沖への到達</td><td>4</td><td>1 h</td><td>32,400</td></tr></table>模擬はこの2指標の値だけを変え、残り4指標は0です。",
  prior:["kinaco-fr-step-budget-time-integral","符号を残した時間積分"],
  demo:"result = pulse_metrics(data, phase, 3600)\nprint(result.shape)",
  before:"max_gap = 3600\n",fragment:"result = pulse_metrics(data, phase, max_gap)",
  after:"print(result[:, 1].tolist())",task:"沖への到達距離のピーク・遅れ・積分を順に表示してください。",
  hint:"戻り値の列1が到達距離です。",expected:"[4.0, 1.0, 32400.0]",
  checks:"assert result.shape == (3, 6) and result[1, 0] == 0"
});
const froudeResponse = budgetCore + "\n\n" + frFroudePython.response + `

layer = Path('layer.csv')
events = Path('events.csv')
mixing = Path('mixing.csv')
layer.write_text('seconds,layer_freshwater_m3\\n0,1\\n10,3\\n')
events.write_text('event,start_seconds,end_seconds,plume_base_volume_in\\npulse,0,10,4\\n')
mixing.write_text('seconds,mixing_total\\n0,2\\n10,2\\n')
`;
froudeStep({
  id:"frf-response-row",title:"同じイベントのファイルを照合して1行にまとめる",
  member:"response_row",lines:"L188-L217",fixture:froudeResponse,
  rule:"イベント名を共有する表から時刻の端を読み、時系列の先頭と末尾がそろうことを確かめます。イベント名に当たる行が1件でなければ止まります。",
  values:"<table><tr><th>模擬表</th><th>値</th><th>結果</th></tr><tr><td>層内淡水</td><td>0秒で1、10秒で3 m³</td><td>増加2 m³</td></tr><tr><td>混合</td><td>両端とも2</td><td>10秒の積分で20</td></tr></table>異なるイベントの行を混ぜません。",
  prior:["kinaco-fr-step-budget-event-endpoints","各表の端点を合わせる"],
  demo:"result = response_row(2, .4, .25, layer, events, mixing, 'pulse')\nprint(result['event_exchange_m3'])",
  before:"number = 3\n",fragment:"result = response_row(number, .4, .25, layer, events, mixing, 'pulse')",
  after:"print(result['case'], result['event_mixing_psu2_m3'], result['layer_freshwater_change_m3'])",
  task:"ケース3のイベントpulseを各表から読み、混合の積分と淡水の増加を表示してください。",
  hint:"3つのパスを順に渡し、最後にイベント名です。",expected:"3 20.0 2.0",
  checks:"assert np.isclose(result['peak_difference'], .15)"
});
froudeStep({
  id:"frf-summary-figures",title:"指定した名前の図を辞書から選ぶ",
  module:"transient",member:"summary_figures",lines:"L238-L292",fixture:froudeStudyFigures,
  rule:"図は名前で選べる辞書に入ります。座標を移動して集計した欄があるとG1、断面のG2と塩分帯のG3は常に作り、強制のピークと幅を渡すとG4が加わります。",
  values:"<table><tr><th>データ</th><th>phase</th><th>戻る図の名前</th></tr><tr><td>断面・帯の模擬値</td><td>None</td><td>G1、G2、G3</td></tr><tr><td>同じ模擬値</td><td>(7200, 7200) 秒</td><td>G1、G2、G3、G4</td></tr></table>G4の横軸は（時刻−ピーク）÷幅です。",
  prior:["kinaco-fr-step-hovmoller","横軸の時刻と座標を図にする"],
  demo:"figures = summary_figures(data)\nprint(list(figures))",
  before:"forcing = (7200., 7200.)\n",fragment:"figures = summary_figures(data, phase=forcing)",
  after:"print(list(figures))",task:"強制の情報を渡し、G4を含む図の辞書を作ってください。",
  hint:"phase にピークと幅の組を渡します。",
  expected:"['G1_moving_coordinate', 'G2_cross_section', 'G3_salinity_bands', 'G4_scales']",
  checks:"assert len(figures['G4_scales'].axes) == 6 and len(figures['G2_cross_section'].axes) == 4"
});
froudeStep({
  id:"frf-comparison-figures",title:"河口Frのピークを横軸にしてケース番号を付ける",
  module:"transient",member:"comparison_figures",lines:"L322-L337",fixture:froudeMetrics + "\ncases = [1,2,3]\nmouth_fr = [.2,.4,.6]\nmetrics = np.stack([pulse_metrics(data, phase, 3600) * k for k in cases])\n",
  rule:"ケース別の河口Frを横軸に、各応答指標を縦軸に取ります。数字が両方とも有限な点にはケース番号を添えます。",
  values:"<table><tr><th>ケース番号</th><th>Fr</th><th>面積のピーク</th></tr><tr><td>1</td><td>0.2</td><td>2</td></tr><tr><td>2</td><td>0.4</td><td>4</td></tr><tr><td>3</td><td>0.6</td><td>6</td></tr></table>ピーク・遅れ・積分について、1枚ずつ作ります。",
  prior:["kinaco-fr-step-frf-pulse-metrics","ケースごとの応答指標の配列"],
  demo:"figures = comparison_figures(cases, mouth_fr, metrics)\nprint(figures['G5_peak'].axes[0].get_xlabel())",
  fragment:"figures = comparison_figures(cases, mouth_fr, metrics)",
  after:"print(list(figures))",task:"3ケースの比較図を作り、図の名前を表示してください。",
  hint:"番号の並び、河口のピークの並び、指標の配列の順です。",
  expected:"['G5_peak', 'G5_lag', 'G5_integral']",
  checks:"assert all(fig.axes[0].get_xlabel() == 'Peak mouth Fr' for fig in figures.values())\nassert [text.get_text() for text in figures['G5_peak'].axes[0].texts] == ['1','2','3']"
});

const froudeProjectExpected = "[0.69, 1.035, 1.379] 3";
const froudeProjectEnd = "\npeaks, figures = summarize_pulses()\nprint([round(float(fr), 3) for fr in peaks], len(figures))";
kinacoLesson(kinacoFr, "fr-froude-functions", "まとめ｜3ケースの河口Frとパルス応答を比較する",
  "同じ換算重力の定義で河口Frを求め、3ケースの応答を比較する図を作る。",
  "<p>模擬の3ケースは単位速度の時系列 [0.5、1、2、1、0.5] を1倍、1.5倍、2倍にします。河口面の厚さは2 mです。<a href='index.html?lesson=kinaco-fr-step-frf-salinity-ratio'>換算重力</a>と<a href='index.html?lesson=kinaco-fr-step-frf-pulse-metrics'>応答の値</a>を順に使います。</p>",
  "<table><tr><th>ケース</th><th>最大速度</th><th>塩分比のFr</th></tr><tr><td>1</td><td>2 m/s</td><td>約0.690</td></tr><tr><td>2</td><td>3 m/s</td><td>約1.035</td></tr><tr><td>3</td><td>4 m/s</td><td>約1.379</td></tr></table>それぞれの河口流速から最大を選び、強制の形を揃えて応答を比較します。",
  "summarize_pulses() を完成させてください。既定の換算重力を求め、速度から河口Frのピーク、強制のピークと幅、応答指標、3枚の比較図を作ります。",
  "波の速度は np.sqrt(g_prime * 2) です。速度の時系列から pulse_scale で強制のピークと幅を求めます。",
  {
    fixture: froudeMetrics + "\n\n" + frFroudePython.gravity + "\ncases = [1,2,3]\nspeeds = [np.array([.5,1.,2.,1.,.5]) * k for k in (1.,1.5,2.)]\n",
    example:"print(round(salinity_ratio_gravity(), 4))",
    starter:"def summarize_pulses():\n    # 既定の換算重力、ピーク、応答、図を順に求める\n    ...\n"+froudeProjectEnd,
    solution:`def summarize_pulses():
    g_prime = salinity_ratio_gravity()
    wave_speed = np.sqrt(g_prime * 2)
    peaks = []
    metrics = []
    for index, speed in enumerate(speeds, 1):
        velocity = [mouth_statistics([value], [True], [2.])[0] for value in speed]
        peaks.append(max(velocity) / wave_speed)
        phase = pulse_scale(times, speed)
        case_data = {key: values * index if key.startswith('scale_') else values for key, values in data.items()}
        metrics.append(pulse_metrics(case_data, phase, 3600))
    figures = comparison_figures(cases, peaks, np.asarray(metrics))
    return peaks, figures
`+froudeProjectEnd,
    expected:froudeProjectExpected,
    checks:`assert callable(summarize_pulses)
expected = np.array([2.,3.,4.]) / np.sqrt((9.81 * 15 / 35) * 2)
np.testing.assert_allclose(peaks, expected)
assert not np.allclose(peaks, np.array([2.,3.,4.]) / np.sqrt(.1176798 * 2))
assert len(figures) == 3 and all(fig.axes[0].get_xlabel() == 'Peak mouth Fr' for fig in figures.values())`
  });
