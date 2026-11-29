const pulseScript = "experiment-settings/Fr_2/generate_V_SOUTH_SERIES.py";
const settingsScript = "experiment-settings/Fr_2/summarize_settings.py";
const frPulse = frSettingsPython.pulse + "\nU_base = 0.3\n";
const frInputSettings = frSettingsPython.config + `

runinfo = Path('RUNINFO')
runinfo.write_text("&inflow mode='LINEAR', interval='10M' /\\n&inflow mode='CONSTANT' /\\n")
`;
const frInflow = frSettingsPython.config + "\n\n" + frSettingsPython.inflow + `

case = Path('.')
geometry = dict(dimx=3, dimy=2, dimz=2, delta_x=2., delta_z=[1., 2.])
`;
const frInputParticles = frSettingsPython.config + "\n\n" + frSettingsPython.particles + `

case = Path('.')
(case / 'river_particles.csv').write_text('ID,x,y,z,category\\n1,2,0,1,1\\n2,4,0,1,1\\n3,3,0,1,2\\n')
text = """&particles use_particles=.true., output_start='0000000', output_end='0000000_000020',
  output_interval='10S' /
&particle_input filename='river_particles.csv', mode='BURST', rate_relative=.true.,
  rate=1, start='0000000', end='0000000_000020', interval='10S' /"""
settings_path = Path('PARTICLE_RUNINFO')
settings_path.write_text(text)
namelist = f90nml.read(settings_path)
`;

researchSyntaxStep({
  id:"settings-gaussian", title:"背景流速にガウス形の増水を重ねる",
  rule:"時刻がピークに近いほど exp の結果が1に近づきます。増水の倍率 A を掛け、背景を表す1を足してから背景流速を掛けます。最初と24時間以降は増水を0にします。",
  values:"<table><tr><th>時刻</th><th>make_gauss が返す値</th><th>A=2での速度</th></tr><tr><td>0 h</td><td>0</td><td>0.3 × (1 + 2 × 0) = 0.3</td></tr><tr><td>12 h</td><td>1</td><td>0.3 × (1 + 2 × 1) = 0.9</td></tr><tr><td>24 h</td><td>0</td><td>0.3</td></tr></table>146個の時刻の並びで12時間は番号72です。間隔は600秒、1時間に6件あります。",
  prior:["api:numpy.exp","自然対数の底を使った指数関数"],
  file:pulseScript,lines:"L55-L86",api:[],fixture:frPulse,
  demo:"g = make_gauss(8)\nu = U_base * (1 + 2 * g)\nprint(u[[0, 72, 144]].round(1).tolist())",
  before:"width_h = 4\namplitude = 4\ng = make_gauss(width_h)\n",
  fragment:"u = U_base * (1 + amplitude * g)",after:"print(u[[0, 72, 144]].round(1).tolist())",
  task:"幅4時間、振幅4で、用意されたガウス値に背景を足して時刻ごとの流速を作ります。",
  hint:"1を足してから背景の U_base を全体に掛けます。",
  expected:"[0.3, 1.5, 0.3]",checks:"assert u.shape == (146,)\nnp.testing.assert_allclose(u[[0, 72, 144]], [0.3, 1.5, 0.3])"
});

researchSyntaxStep({
  id:"settings-added-volume", title:"背景を引いた流量を秒で積分して体積にする",
  rule:"毎秒入る流量のうち、背景360 m³/sを超える分だけを足し合わせます。隣り合う時刻の追加流量を平均し、間隔の600秒を掛けて一つの台形にします。",
  values:"<table><tr><th>2時刻の流量</th><th>背景を引いた値</th><th>この区間の体積</th></tr><tr><td>360、720 m³/s</td><td>0、360 m³/s</td><td>(0 + 360) ÷ 2 × 600 = 108000 m³</td></tr></table>幅 L は時間でガウス値を求めます。積分に使う刻み dt は秒です。",
  prior:["kinaco-fr-step-trapezoid-integral","2点の間の台形積分"],
  file:pulseScript,lines:"L93-L99",api:[],fixture:frPulse,
  demo:"print(round(integrate([0., 360.], dx=dt)))",
  before:"amplitude = 4\nwidth_h = 4\n",
  fragment:"volume = calc_volume(amplitude, width_h)",after:"print(round(volume))",
  task:"ガウス形の時系列から背景を除いた体積を求め、四捨五入して表示します。",
  hint:"calc_volume は振幅、時間幅の順で受け取ります。",
  expected:"20736000",checks:"assert np.isclose(volume, V_target, rtol=1e-10)"
});

researchSyntaxStep({
  id:"settings-bisect-width", title:"二分法で目標の追加体積になる幅を探す",
  rule:"幅を広げると、この計算期間に入る増水が増えます。区間の中点で体積を調べ、少なければ下端を上げ、多ければ上端を下げます。研究コードは100回反復してから中点を返します。",
  values:"<table><tr><th>A=4の試行</th><th>中点 L [h]</th><th>体積 [m³]</th><th>目標20,736,000との比較</th></tr><tr><td>1</td><td>4.0005</td><td>20,738,592</td><td>上端を下げる</td></tr><tr><td>2</td><td>2.00075</td><td>10,371,888</td><td>下端を上げる</td></tr><tr><td>3</td><td>3.000625</td><td>15,555,240</td><td>下端を上げる</td></tr></table>理論幅16/Aを元に、最初の区間は0.001から2×16/Aです。上端でも体積が足りなければ ValueError です。",
  prior:["kinaco-fr-step-settings-added-volume","ある幅が作る体積を計算する"],
  file:pulseScript,lines:"L106-L133",api:[],fixture:frPulse,
  demo:"print(round(solve_L(4), 5))",
  before:"amplitude = 2\n",
  fragment:"width = solve_L(amplitude)",after:"print(round(width, 5), round(abs(calc_volume(amplitude, width) / V_target - 1), 8))",
  task:"振幅2に対して補正幅を求め、目標体積との相対誤差も表示してください。",
  hint:"研究の solve_L には振幅だけを渡します。",
  expected:"8.00151 0.0",checks:"assert np.isclose(width, 8.001510678242628)\nassert np.isclose(calc_volume(amplitude, width), V_target, rtol=1e-10)"
});

researchSyntaxStep({
  id:"settings-sigma", title:"幅 L をガウス形の標準偏差 σ に換算する",
  rule:"このガウス式の幅 L を √(2π) で割ると、標準偏差 σ です。L と σ の単位はどちらも時間です。",
  values:"<table><tr><th>L</th><th>分母</th><th>σ</th></tr><tr><td>4 h</td><td>約2.5066</td><td>約1.596 h</td></tr></table>標準偏差は山の横への広がりを表す値です。",
  prior:["kinaco-fr-step-settings-bisect-width","増水の時間幅を求める"],
  file:"experiment-settings/Fr_2/README.md",lines:"L7-L9",api:[],fixture:"import numpy as np",
  demo:"print(round(4 / np.sqrt(2 * np.pi), 3))",before:"width = 2.0\n",
  fragment:"sigma = width / np.sqrt(2 * np.pi)",after:"print(round(sigma, 3))",
  task:"時間幅2 hを標準偏差に換算して表示してください。",hint:"平方根は np.sqrt(2 * np.pi) です。",
  expected:"0.798",checks:"assert np.isclose(sigma, 0.7978845608)"
});

researchSyntaxStep({
  id:"settings-fwhm", title:"ガウス形の山を半分の高さで横切る幅を求める",
  rule:"増水分がピークの半分になる左右の時刻の差を半値全幅と呼びます。このガウス式の半値全幅は 2L × √(ln(2) ÷ π) です。",
  values:"<table><tr><th>両側の片幅</th><th>L=4 h の全幅</th></tr><tr><td>4 × √(ln(2) ÷ π) ≃ 1.879 h</td><td>両側を合わせて 3.758 h</td></tr></table>半分にする高さは背景から増えた分です。",
  prior:["kinaco-fr-step-half-width","ピークから半分の高さを探す"],
  file:"experiment-settings/Fr_2/README.md",lines:"L7-L9",api:[],fixture:"import numpy as np",
  demo:"print(round(2 * 4 * np.sqrt(np.log(2) / np.pi), 3))",before:"width = 2.0\n",
  fragment:"fwhm = 2 * width * np.sqrt(np.log(2) / np.pi)",after:"print(round(fwhm, 3))",
  task:"時間幅2 hの半値全幅を求めてください。",hint:"ln(2) は np.log(2) と書きます。",
  expected:"1.879",checks:"assert np.isclose(fwhm, 1.8788745574)"
});

researchSyntaxStep({
  id:"settings-write-section", title:"南の断面をビッグエンディアンの32ビット小数で保存する",
  rule:"南の断面を z の行、x の列で用意してから、各要素を4バイトの >f4 に変えます。行の左から右への順序で書き、同じ型で読み直します。",
  values:"<table><tr><th>断面の形</th><th>並び</th><th>ファイルの長さ</th></tr><tr><td>(2, 2)</td><td>行0の左と右、行1の左と右</td><td>4要素 × 4バイト = 16バイト</td></tr></table>ビッグエンディアンは1要素のバイト列のうち上位のバイトを先に置く形式です。",
  prior:["kinaco-binary","形と型を指定して配列を読み書きする"],
  file:pulseScript,lines:"L202-L219",api:[],fixture:"import numpy as np\nfrom pathlib import Path\n",
  demo:"data = np.array([[1., 2.], [3., 4.]])\ndata.astype('>f4').tofile('V_SOUTH.demo')\nprint(np.fromfile('V_SOUTH.demo', dtype='>f4').tolist())",
  before:"data = np.array([[0., 0.5], [1., 1.5]])\npath = Path('V_SOUTH.7')\n",
  fragment:"data.astype('>f4').tofile(path)",
  after:"print(path.stat().st_size, np.fromfile(path, dtype='>f4').reshape(data.shape).tolist())",
  task:"断面をファイルに保存し、読み直したバイト数と値を表示してください。",
  hint:"変換して得た配列に .tofile(path) を呼びます。",
  expected:"16 [[0.0, 0.5], [1.0, 1.5]]",
  checks:"assert path.read_bytes() == bytes.fromhex('000000003f0000003f8000003fc00000')"
});

researchSyntaxStep({
  id:"settings-read-runinfo", title:"同じ名前のRUNINFOの設定群をリストで受け取る",
  rule:"RUNINFOは設定を名前付きのグループに分けます。f90nml.read がファイルを読み、entries はグループが1つの場合も常にリストの形にそろえます。",
  values:"<table><tr><th>ファイルの内容</th><th>entries の戻り値</th></tr><tr><td>inflow に LINEAR と CONSTANT の設定が1組ずつ</td><td>[最初の設定, 次の設定]</td></tr><tr><td>名前がない</td><td>[]</td></tr></table>1件目の mode は文字列 'LINEAR' です。",
  prior:["api:f90nml.read","Fortran形式の設定ファイルを読む"],
  file:settingsScript,lines:"L57-L73",api:[],fixture:frInputSettings,
  demo:"nml = f90nml.read(runinfo)\nprint(entries(nml, 'inflow')[0]['mode'])",
  before:"nml = f90nml.read(runinfo)\n",
  fragment:"blocks = entries(nml, 'inflow')",after:"print([item['mode'] for item in blocks])",
  task:"inflowの設定群を blocks に入れ、並び順にモードを表示します。",
  hint:"第2引数はグループの名前です。",expected:"['LINEAR', 'CONSTANT']",
  checks:"assert len(blocks) == 2 and entries(nml, 'unknown') == []"
});

researchSyntaxStep({
  id:"settings-default-fields", title:"省いた設定の欄も保持して一覧にする",
  rule:"必要な名前にまず None を入れた辞書を作り、実際の設定を後から重ねます。同じ名前では後ろの値が使われます。",
  values:"<table><tr><th>実際の指定</th><th>一覧に要る名前</th><th>結果</th></tr><tr><td>mode='CONSTANT'</td><td>mode、interval</td><td>mode は 'CONSTANT'、interval は None</td></tr></table>None はここでは未指定を表します。",
  prior:["kinaco-fr-step-settings-read-runinfo","設定のグループを取り出す"],
  file:settingsScript,lines:"L57-L73",api:[],fixture:frInputSettings,
  demo:"print(with_defaults({'mode': 'CONSTANT'}, ['mode', 'interval']))",
  before:"group = {'interval': '10M'}\nfields = ['mode', 'interval']\n",
  fragment:"row = with_defaults(group, fields)",after:"print(row)",
  task:"mode が未指定の流入設定の一覧を作ってください。",
  hint:"第1引数が指定済みの辞書、第2引数が一覧に出す欄です。",
  expected:"{'mode': None, 'interval': '10M'}",checks:"assert row == {'mode': None, 'interval': '10M'}"
});

researchSyntaxStep({
  id:"settings-seconds", title:"記号付きの時間間隔を秒数に直す",
  rule:"duration=True を指定すると 10M の M を分として読めます。分は60倍、時間は3600倍です。0000で始まる時刻は年を使わない相対時刻です。",
  values:"<table><tr><th>値</th><th>指定</th><th>秒にした値</th></tr><tr><td>10M</td><td>duration=True</td><td>10 × 60 = 600</td></tr><tr><td>0000000_001000</td><td>既定</td><td>0日0時10分0秒。600</td></tr></table>0000000_006000 は分が60なので ValueError です。1時間なら 0000000_010000 と直します。",
  prior:["kinaco-fr-step-grammar-calendar-date","暦の日付を扱う"],
  file:settingsScript,lines:"L34-L54",api:[],fixture:frSettingsPython.config,
  demo:"print(seconds('10M', duration=True), seconds('0000000_001000'))",
  before:"interval = '2H'\n",fragment:"elapsed = seconds(interval, duration=True)",after:"print(elapsed)",
  task:"2時間の間隔を整数の秒にして表示します。",hint:"名前付き引数 duration を True にします。",
  expected:"7200",checks:"assert elapsed == 7200 and seconds('0000001_000000') == 86400"
});

researchSyntaxStep({
  id:"settings-face-area", title:"南端の面積を層の厚さとx方向の幅から求める",
  rule:"南端断面の各区画は、x方向の幅とz方向の厚さを掛けた面積を持ちます。face_area はzの行、xの列に並んだ面積と、幅の出典を組で返します。",
  values:"<table><tr><th>厚さ</th><th>各列の幅</th><th>1行の面積</th></tr><tr><td>1 m</td><td>各2 m</td><td>[2, 2, 2] m²</td></tr><tr><td>2 m</td><td>各2 m</td><td>[4, 4, 4] m²</td></tr></table>模擬データは DX と METRIC のファイルがないため、RUNINFO相当の辞書から値を読みます。",
  prior:["kinaco-fr-step-comparison-metric","格子幅に使う倍率の読み方"],
  file:settingsScript,lines:"L86-L112",api:[],fixture:frInflow,
  demo:"area, source = face_area(geometry, case, case)\nprint(area.tolist())",
  before:"geometry['delta_x'] = 3.0\n",
  fragment:"area, source = face_area(geometry, case, case)",after:"print(area.tolist())",
  task:"x方向の幅を3 mにした設定から、区画の面積を求めてください。",
  hint:"第2、第3引数はいずれも模擬のフォルダー case です。",
  expected:"[[3.0, 3.0, 3.0], [6.0, 6.0, 6.0]]",
  checks:"np.testing.assert_allclose(area, [[3, 3, 3], [6, 6, 6]])\nassert source == 'RUNINFO DELTA_X'"
});

researchSyntaxStep({
  id:"settings-inflow-metrics", title:"正の流入がある区画の平均流速からFrを見積もる",
  rule:"背景の断面で正の流入がある区画を選びます。各区画の流速×面積を足すと流量です。その流量を面積の合計で割ると平均流速になり、波の速さで割ると入力からのFrの見積もりになります。",
  values:"<table><tr><th>区画の速度</th><th>面積</th><th>流量</th></tr><tr><td>1 m/s</td><td>2 m²</td><td>2 m³/s</td></tr><tr><td>2 m/s</td><td>4 m²</td><td>8 m³/s</td></tr><tr><td>0 m/s</td><td>2 m²</td><td>対象外</td></tr></table>合計10、面積6なので平均は10/6です。波の速さ3とするとFrは10/18です。ここでのFrは入力断面からの見積もりです。",
  prior:["kinaco-fr-step-settings-face-area","南端の面積を作る"],
  file:settingsScript,lines:"L157-L173",api:[],fixture:frInflow + "\nblocks = [{'mode': 'CONSTANT'}]\narea = np.array([[2., 4., 2.]])\n",
  demo:"metrics, samples = inflow_metrics(blocks, [], case, area, np.array([[1., 2., 0.]]), 0, 3.)\nprint(metrics['peak_q_m3_s'], round(metrics['peak_fr'], 3))",
  before:"velocity = np.array([[2., 2., 0.]])\n",
  fragment:"metrics, samples = inflow_metrics(blocks, [], case, area, velocity, 0, 3.)",
  after:"print(metrics['peak_q_m3_s'], round(metrics['peak_fr'], 3))",
  task:"一定の入力に対し、流量とFrを求めてください。波の速さは3 m/sです。",
  hint:"系列ファイルの照合結果が無い定常入力なので第2引数は空リストです。",
  expected:"12.0 0.667",checks:"assert metrics['inlet_area_m2'] == 6 and np.isclose(metrics['peak_fr'], 2 / 3) and samples == []"
});

researchSyntaxStep({
  id:"settings-sampled-width", title:"流量の時系列から半値の通過時刻を求める",
  rule:"背景とピークの平均を半値とし、ピークの前後でそれをまたぐ区間をそれぞれ探します。区間の両端の値を直線で結び、半値を通る秒差を時間に変換します。",
  values:"<table><tr><th>時刻 [秒]</th><th>流量</th><th>背景2とピーク6の半値4</th></tr><tr><td>0、3600、7200</td><td>2、6、2</td><td>1800秒と5400秒。幅は1時間</td></tr></table>両側に通過がない場合は幅を求められず None です。",
  prior:["kinaco-fr-step-half-width","半振幅の考え方"],
  file:settingsScript,lines:"L144-L154",api:[],fixture:frInflow + "\n",
  demo:"print(half_max_width(np.array([0, 3600, 7200]), np.array([2, 6, 2]), 2, 1))",
  before:"times = np.array([0, 7200, 14400])\nflows = np.array([2., 6., 2.])\n",
  fragment:"width = half_max_width(times, flows, 2, 1)",after:"print(width)",
  task:"背景2、ピーク位置番号1の系列で半値全幅を求めてください。",
  hint:"第3引数は背景、第4引数は時刻そのものではなくピークの位置番号です。",
  expected:"2.0",checks:"assert width == 2 and half_max_width(times[:2], flows[:2], 2, 1) is None"
});

researchSyntaxStep({
  id:"settings-particle-csv", title:"粒子CSVから種類ごとの件数と座標範囲を読む",
  rule:"見出しの行を飛ばし、各粒子の第5列を種類として数えます。種類ごとに x、y、z それぞれの最小と最大を覚えます。",
  values:"<table><tr><th>種類</th><th>模擬のx座標</th><th>件数</th><th>xの範囲</th></tr><tr><td>1</td><td>2と4</td><td>2</td><td>[2, 4]</td></tr><tr><td>2</td><td>3</td><td>1</td><td>[3, 3]</td></tr></table>範囲の値は格子相対座標です。種類の辞書キーは文字列です。",
  prior:["kinaco-fr-step-grammar-counter","個数を種類ごとに数える"],
  file:settingsScript,lines:"L227-L246",api:[],fixture:frInputParticles,
  demo:"counts, bounds = particle_csv(case / 'river_particles.csv')\nprint(counts)",
  before:"path = case / 'river_particles.csv'\n",
  fragment:"counts, bounds = particle_csv(path)",
  after:"print(counts['1'], bounds['1']['x'])",
  task:"模擬CSVを読み、種類1の個数とxの範囲を表示してください。",
  hint:"最初に返る辞書が件数、次に返る辞書が座標範囲です。",
  expected:"2 [2.0, 4.0]",checks:"assert counts == {'1': 2, '2': 1} and bounds['1']['x'] == [2., 4.]"
});

researchSyntaxStep({
  id:"settings-particle-total", title:"一回分の粒子数と放出回数から予定投入数を求める",
  rule:"BURST で相対率1のとき、CSVに並んだ粒子を各時刻に1回ずつ投入します。1回の粒子数に計算期間内の放出回数を掛けます。",
  values:"<table><tr><th>1回の粒子数</th><th>放出時刻</th><th>予定投入数</th></tr><tr><td>3個</td><td>0、10、20秒</td><td>3 × 3 = 9個</td></tr><tr><td>3個</td><td>0、10秒までに絞る</td><td>6個</td></tr></table>研究の容量見積もりは全粒子が全出力に残るとした上限で、実ファイルの測定ではありません。",
  prior:["kinaco-fr-step-particle-release-schedule","放出の開始・終了・間隔を使う"],
  file:settingsScript,lines:"L249-L320",api:[],fixture:frInputParticles + "\nflow = {'inflow_status': '定常', 'constant_q_m3_s': 360}\n",
  demo:"summary, _, _, inputs, releases = particle_details(namelist, case, 0, 20, flow, [])\nprint(summary['particles_total'])",
  before:"first, last = 0, 10\n",
  fragment:"summary, _, _, inputs, releases = particle_details(namelist, case, first, last, flow, [])",
  after:"print(inputs[0]['releases'], summary['particles_total'])",
  task:"0〜10秒の範囲で、放出回数と予定投入数を調べてください。",
  hint:"第3と第4引数に対象期間、第6引数に空リストを渡します。",
  expected:"2 6",checks:"assert len(releases) == 2 and summary['particles_total'] == 6"
});

researchSyntaxStep({
  id:"settings-report-table", title:"設定の辞書を指定順でMarkdownの表にする",
  rule:"fields の順が列の順です。各行の辞書から指定された名前で値を読みます。値が無い欄は「—」です。case_markdown はこの表を設定群ごとに組み立てます。",
  values:"<table><tr><th>fields</th><th>行の辞書</th><th>表の1行</th></tr><tr><td>['case', 'peak']</td><td>{'case': 3, 'peak': 1800}</td><td>| 3 | 1800 |</td></tr><tr><td>同じ</td><td>{'case': 4}</td><td>| 4 | — |</td></tr></table>Markdownは表などの表示を行の文字で指定する書き方です。",
  prior:["fundamentals-dict-key-loop","名前ごとの値を読む"],
  file:settingsScript,lines:"L391-L430",api:[],fixture:frSettingsPython.report,
  demo:"print(table([{'case': 3, 'peak': 1800}], ['case', 'peak']))",
  before:"rows = [{'case': 4}, {'case': 3, 'peak': 1800}]\ncolumns = ['case', 'peak']\n",
  fragment:"text = table(rows, columns)",after:"print(text)",
  task:"模擬の2行を、case、peakの順にしたMarkdown表へ変えてください。",
  hint:"列の順を決める columns を第2引数に渡します。",
  expected:"| case | peak |\n| --- | --- |\n| 4 | — |\n| 3 | 1800 |",
  checks:"assert text.splitlines()[2:] == ['| 4 | — |', '| 3 | 1800 |']"
});

researchSyntaxStep({
  id:"settings-save-report", title:"作ったMarkdownを完成後に要約ファイルへ置き換える",
  rule:"要約をすぐに元のファイルへ書かず、一時ファイルを使います。一時ファイルを閉じてから、できた内容を目的のファイル名へ移します。",
  values:"<table><tr><th>引数</th><th>模擬例</th></tr><tr><td>path</td><td>summary.md という保存先</td></tr><tr><td>markdown</td><td>先に組み立てた表の文字列</td></tr></table>write_report の戻り値は None です。読み直す処理を実行すると保存後の内容を表示できます。",
  prior:["api:tempfile.NamedTemporaryFile","一時ファイルを使う保存"],
  file:settingsScript,lines:"L433-L450",api:[],fixture:frSettingsPython.report,
  demo:"path = Path('demo.md')\nwrite_report(path, markdown='初回')\nprint(path.read_text())",
  before:"path = Path('summary.md')\npath.write_text('下書き')\ntext = '# Fr_2 設定'\n",
  fragment:"write_report(path, markdown=text)",after:"print(path.read_text())",
  task:"用意したテキストで要約ファイルを置き換えてください。",
  hint:"置き換える内容は名前付き引数 markdown で渡します。",
  expected:"# Fr_2 設定",checks:"assert path.read_text() == '# Fr_2 設定' and len(list(path.parent.glob('summary.md'))) == 1"
});

const settingsProjectExpected = "| case | peak_Q_m3_s | peak_Fr |\n| --- | --- | --- |\n| 4 | 1800 | 0.517 |";
const settingsProjectEnd = "\nrun_case(4, Path('report.md'))\nprint(Path('report.md').read_text())";
kinacoLesson(kinacoFr, "fr-settings-logic", "まとめ｜振幅から流入の入力と要約表を作る",
  "振幅4から目標体積になる幅を求め、出力断面を読み直して流量とFrの見積もりを要約する。",
  "<p><a href='https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiment-settings/Fr_2/README.md#L16-L28'>研究のREADMEの比較表</a>と比べるため、振幅は4に固定します。研究の一括生成スクリプトは目標Frから振幅を逆算します。このまとめでは、その後に使うガウス形と幅の計算を再利用します。</p><p><a href='index.html?lesson=kinaco-fr-step-settings-bisect-width'>二分法</a>、<a href='index.html?lesson=kinaco-fr-step-settings-write-section'>断面の書き出し</a>、<a href='index.html?lesson=kinaco-fr-step-settings-save-report'>要約の保存</a>を見返せます。</p>",
  "<table><tr><th>入力</th><th>中間値</th><th>出力</th></tr><tr><td>背景0.3 m/s、振幅4、正の流入面積1200 m²</td><td>12時間で倍率5、入力の平均1.5 m/s</td><td>最大流量1800 m³/s、Frは約0.517</td></tr></table><p>模擬断面は2×3です。本来の形の代わりにセル面積の合計を1200 m²に合わせます。Frは塩分比による換算重力と厚さ2 mを使った入力からの見積もりです。</p>",
  "run_case(amplitude, report) を完成させます。幅から146個の倍率を求め、用意した背景断面に1個ずつ掛けて V_SOUTH_SERIES に >f4 で保存します。読み直した断面から流量とFrの最大値を求め、番号4の表を report に保存します。",
  "solve_L の後 make_gauss を使います。1時刻の断面を読み直したら区画ごとに面積を掛けて足します。表は table で作り write_report で保存します。",
  {
    fixture: frPulse + "\n\n" + frSettingsPython.report + `

background = np.full((2, 3), 0.3)
cell_area = 200.
section_area = cell_area * background.size
wave_speed = np.sqrt(9.81 * (35 - 20) / 35 * 2)
output = Path('V_SOUTH_SERIES')
output.mkdir(exist_ok=True)
`,
    example: "amplitude = 4\nwidth = solve_L(amplitude)\nprint(round(width, 5), round(calc_volume(amplitude, width)))",
    starter: "def run_case(amplitude, report):\n    # 幅を求め、146時刻の入力と要約表を保存する\n    ...\n" + settingsProjectEnd,
    solution: `def run_case(amplitude, report):
    width = solve_L(amplitude)
    factors = 1 + amplitude * make_gauss(width)
    flows = []
    for step, factor in enumerate(factors):
        path = output / f'V_SOUTH.{step}'
        (background * factor).astype('>f4').tofile(path)
        values = np.fromfile(path, dtype='>f4').reshape(background.shape)
        flows.append(float(values.sum(dtype=np.float64) * cell_area))
    peak_flow = max(flows)
    peak_fr = peak_flow / section_area / wave_speed
    row = dict(case=amplitude, peak_Q_m3_s=round(peak_flow), peak_Fr=round(peak_fr, 3))
    text = table([row], ['case', 'peak_Q_m3_s', 'peak_Fr'])
    write_report(report, markdown=text)
` + settingsProjectEnd,
    expected: settingsProjectExpected,
    checks: "assert callable(run_case)\nassert len(list(output.glob('V_SOUTH.*'))) == 146\nassert Path('report.md').read_text() == " + JSON.stringify(settingsProjectExpected) +
      "\nflows = np.array([np.fromfile(output / f'V_SOUTH.{i}', dtype='>f4').sum(dtype=np.float64) * cell_area for i in range(146)])\nassert np.argmax(flows) == 72 and np.isclose(flows.max(), 1800)\nassert np.isclose(integrate(flows - flows[0], dx=dt), V_target, rtol=1e-5)"
  });
