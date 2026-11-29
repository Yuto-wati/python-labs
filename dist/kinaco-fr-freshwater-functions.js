const freshCore = budgetCommon + "\n\n" + frFreshwaterPython.storage + "\n\n" + frFreshwaterPython.faces + "\n\n" + frFreshwaterPython.layout;
const freshEvents = "import numpy as np\n\n" + frFreshwaterPython.events + `

def make_rows(volumes, river, north):
    base_rates = dict.fromkeys(BUDGET_RATES, 0.)
    return [dict(base_rates, seconds=10 * k, fw_m3=volume, river_in=river, north_out=north)
            for k, volume in enumerate(volumes)]
rows = make_rows([0., 1., 2., 3.], .2, .1)
`;
const freshMix = budgetCommon + "\n\n" + frBudgetPython.interface + "\n\n" + frFreshwaterPython.mixing + `

salt = np.array([[[34.]], [[32.]], [[30.]]])
edges = [-3., -2., -1., 0.]
wet = np.ones_like(salt, dtype=bool)
kz = np.full_like(salt, .25)
`;
const freshForcing = budgetDataset + "\n\n" + frFreshwaterPython.layout + "\n\n" + frFreshwaterPython.forcing;
const matchingForcing = freshForcing + `

def forcing_case(label, start='0000000', mode='CONSTANT'):
    folder = Path(label)
    folder.mkdir(exist_ok=True)
    config = SimpleNamespace(shape_zyx=(1, 2, 2), delta_x=1., delta_y=1.,
                             start_stamp=start, runinfo_path=folder / 'RUNINFO', input_dir=folder)
    lines = ["&input varname='S_SOUTH', filename='$20', mode='CONSTANT' /",
             "&initial varname='S', filename='$35' /"]
    if mode == 'CONSTANT':
        lines.append("&input varname='V_SOUTH', filename='V_SOUTH', mode='CONSTANT' /")
        np.ones((1, 2), dtype='>f4').tofile(folder / 'V_SOUTH')
    else:
        lines.append("&input varname='V_SOUTH', filename='V.$n', mode='LINEAR', interval='10S', periods=3 /")
        for k, value in enumerate([1., 1., 2.]):
            np.full((1, 2), value, dtype='>f4').tofile(folder / f'V.{k}')
    config.runinfo_path.write_text('\\n'.join(lines))
    return SimpleNamespace(config=config, z_interfaces=np.array([-1., 0.]),
                           read_wet_mask=lambda: np.ones((1, 2, 2), bool))
pulse = forcing_case('pulse', mode='LINEAR')
control = forcing_case('steady')
`;

function freshwaterStep({module, member, ...lesson}) {
  researchSyntaxStep({file:"plume/" + module + ".py", api:member ? [["plume." + module + "." + member, "function"]] : [],
    fixture:freshCore, ...lesson});
}

freshwaterStep({
  id:"fwf-face-align",title:"メートルの指定を格子の面番号に直す",module:"freshwater_transport",member:"physical_layout",lines:"L23-L66",
  rule:"原点からの距離を格子幅で割ります。割った値が整数の面番号と一致する場合だけ境界として使えます。",
  values:"<table><tr><th>幅</th><th>区切り</th><th>結果</th></tr><tr><td>500 m</td><td>1000 m</td><td>面2</td></tr><tr><td>500 m</td><td>1250 m</td><td>2.5。面に重ならないのでValueError</td></tr></table>誤差の許容は面番号で1e−8です。",
  prior:["kinaco-fr-step-fw-zone-budget","水の出入りを区画の境界で数える"],
  demo:"site = physical_layout((2, 4), 500, 500, x_cuts_m=(1000,))\nprint(site.x_cuts)",
  before:"cut = 1500\n",fragment:"layout = physical_layout((2, 4), 500, 500, x_cuts_m=(cut,))",
  after:"print(layout.x_cuts)",task:"区切り1500 mを持つ4列の領域を作ってください。",
  hint:"x_cuts_m に、一つの要素を持つタプル (cut,) を渡します。",
  expected:"(0, 3, 4)",checks:"assert layout.x_cuts == (0, 3, 4)"
});
freshwaterStep({
  id:"fwf-mouth-cuts",title:"河口を基準に沖の区切りを置く",module:"fr_forcing",member:"fr1_mouth_layout",lines:"L124-L146",fixture:freshForcing,
  rule:"河口のy位置に沖への距離を足し、格子の面と照合します。距離は正で有限です。",
  values:"<table><tr><th>模擬の河口面</th><th>河口からの距離</th><th>区切りの場所</th></tr><tr><td>y=1 m</td><td>1 m</td><td>y=2 m。領域の先頭が1なので区画用の番号は1</td></tr><tr><td>同じ</td><td>0 m</td><td>ValueError</td></tr></table>比較する基準位置は origin_m と海側の正方向で決まります。",
  prior:["kinaco-fr-step-budget-detect-mouth","河口を所在で確認する"],
  demo:"layout = fr1_mouth_layout(dataset, origin_m=(0,0), mouth_y=1, river_salinity=20, offshore_distances_m=(1,))\nprint(layout.y_cuts)",
  before:"distances = (2.,)\n",
  fragment:"layout = fr1_mouth_layout(dataset, origin_m=(0,0), mouth_y=1, river_salinity=20, offshore_distances_m=distances)",
  after:"print(layout.y_cuts, layout.river.start)",task:"河口から2 mの面を区切りにしてください。模擬の幅は1 mです。",
  hint:"名前付きの offshore_distances_m に distances を指定します。",
  expected:"(0, 2, 3) 1",checks:"assert layout.bounds == (0, 5, 1, 4) and layout.y_cuts == (0, 2, 3)"
});
freshwaterStep({
  id:"fwf-depth-warning",title:"格子面の間にある深さでは警告が出ることを確認する",
  module:"fr_forcing",member:"check_depth_face",lines:"L149-L155",fixture:"import warnings\nimport numpy as np\n\n"+frFreshwaterPython.forcing,
  rule:"深さは水面から下への正の長さです。面の座標ではその負数と一致する点を探します。一致しない深さで分ける場合は警告を出し、厚さの割合で配分する計算へ進みます。",
  values:"<table><tr><th>面の座標</th><th>入力深さ</th><th>警告</th></tr><tr><td>[−4, −2, −1, 0]</td><td>2 m</td><td>なし</td></tr><tr><td>同じ</td><td>1.5 m</td><td>1件</td></tr></table>研究の参照格子では上から0.2 mの層10個で2 mです。",
  prior:["kinaco-fr-step-fw-depth-split","深さに応じてセルの量を配分する"],
  demo:"with warnings.catch_warnings(record=True) as seen:\n    check_depth_face([-4,-2,-1,0], 2)\nprint(len(seen))",
  before:"depth = 1.5\nwith warnings.catch_warnings(record=True) as seen:\n    warnings.simplefilter('always')\n",
  fragment:"    check_depth_face([-4,-2,-1,0], depth)",
  after:"print(len(seen))",task:"面の間にある1.5 mで警告を受け取ってください。",
  hint:"関数の第1引数が面の座標、第2引数が深さです。",expected:"1",
  checks:"assert len(seen) == 1 and 'between native faces' in str(seen[0].message)"
});
const freshFaceInput = freshCore + `

bounds = (0, 3, 0, 2)
data = {'bounds': bounds, 'sampling': np.array('instantaneous')}
for axis, shape in [('x', (1, 2, 4)), ('y', (1, 3, 3))]:
    data[f'wet_{axis}'] = np.ones(shape, bool)
    data[f'area_{axis}'] = np.ones(shape)
    data[f'water_transport_{axis}'] = np.ones(shape)
    data[f'salt_transport_{axis}'] = np.full(shape, 20.)
`;
freshwaterStep({
  id:"fwf-face-shapes",title:"南北と東西の面に対応する配列の形を確認する",
  module:"freshwater_flux",member:"verified_face_fluxes",lines:"L160-L212",fixture:freshFaceInput,
  rule:"x面はxのセル数に1を、y面はyのセル数に1を足した形です。対象領域の番号と形が合うことを確認してから淡水の流量を返します。",
  values:"<table><tr><th>内部のセル</th><th>x面の形</th><th>y面の形</th></tr><tr><td>1×2×3</td><td>(1, 2, 4)</td><td>(1, 3, 3)</td></tr></table>例は面を通る水と塩の流量が用意された形式です。",
  prior:["kinaco-fr-step-budget-face-mask","セルと面の数を区別する"],
  demo:"figures = verified_face_fluxes(data, bounds=bounds, nz=1, s_ref=35)\nprint(figures.flux_x.shape)",
  before:"depth_layers = 1\n",fragment:"result = verified_face_fluxes(data, bounds=bounds, nz=depth_layers, s_ref=35)",
  after:"print(result.flux_x.shape, result.flux_y.shape)",task:"固定領域の面の配列を確認し、x面・y面の形を表示してください。",
  hint:"bounds、nz、s_refは名前付きで渡します。",expected:"(1, 2, 4) (1, 3, 3)",
  checks:"assert result.mode == 'native_transport' and np.allclose(result.flux_x, 1 - 20 / 35)"
});
const freshStorage = freshCore + "\nsalt = np.array([[[20., 35., 36.]]])\nwet = np.ones_like(salt, bool)\nvolume = 35.\n";
freshwaterStep({
  id:"fwf-negative-storage",title:"基準より高い塩分の負の寄与を取り出す",
  module:"freshwater_storage",member:"freshwater_storage",lines:"L136-L196",fixture:freshStorage,
  rule:"基準塩分から各塩分を引き、基準塩分で割って体積を掛けます。基準より高ければ、そのセルは全体を減らす負の寄与になります。",
  values:"<table><tr><th>塩分</th><th>体積35 m³、基準35での寄与</th></tr><tr><td>20</td><td>15</td></tr><tr><td>35</td><td>0</td></tr><tr><td>36</td><td>−1</td></tr></table>合計14 m³、負の寄与だけは−1 m³です。",
  prior:["kinaco-fr-step-fw-fraction","塩分から淡水に換算する"],
  demo:"storage = freshwater_storage(salt, wet, volume, 35, z_edges=[-1, 0])\nprint(storage.total.negative_freshwater_m3)",
  before:"salt[0, 0, 2] = 37\n",fragment:"storage = freshwater_storage(salt, wet, volume, 35, z_edges=[-1, 0])",
  after:"print(round(storage.total.freshwater_m3), round(storage.total.negative_freshwater_m3))",
  task:"最後のセルが37 psuのとき、全体と負の分を表示してください。",hint:"storage.totalの2つの属性を表示する行は用意してあります。",
  expected:"13 -2",checks:"assert np.isclose(storage.total.negative_freshwater_m3, -2)"
});
freshwaterStep({
  id:"fwf-storage-bands",title:"塩分の境目ごとに淡水の量を受け取る",
  module:"freshwater_storage",lines:"L103-L121",fixture:freshStorage,
  rule:"区切りが30、32なら、30未満、30以上32未満、32以上の三つです。境目と同じ値は大きい側の帯に入ります。",
  values:"<table><tr><th>塩分</th><th>帯</th><th>体積35 m³、基準35の淡水寄与</th></tr><tr><td>20</td><td>1</td><td>15</td></tr><tr><td>30</td><td>2</td><td>5</td></tr><tr><td>36</td><td>3</td><td>−1</td></tr></table>",
  prior:["kinaco-fr-step-fwf-negative-storage","貯留量と負の寄与"],
  demo:"storage = freshwater_storage(salt, wet, volume, 35, z_edges=[-1,0], salinity_edges=(32,))\nprint(len(storage.salinity_bands))",
  before:"salt[0, 0, 1] = 30\n",
  fragment:"storage = freshwater_storage(salt, wet, volume, 35, z_edges=[-1,0], salinity_edges=(30,32))",
  after:"print([round(band.freshwater_m3) for band in storage.salinity_bands])",
  task:"30と32を境目にした3帯を作り、淡水の量を表示してください。",
  hint:"名前付きの salinity_edges に (30,32) を指定します。",
  expected:"[15, 5, -1]",checks:"assert len(storage.salinity_bands) == 3 and storage.salinity_bands[1].water_volume_m3 == 35"
});
const freshSnapshot = freshCore + "\ndef sample(values):\n    return np.array([values], dtype=float)\nlayout = physical_layout((2,3), 1, 1)\n";
freshwaterStep({
  id:"fwf-snapshot",title:"1時刻の記録と淡水の厚さの地図を組で受け取る",
  module:"freshwater_transport",member:"diagnose_snapshot",lines:"L162-L250",fixture:freshSnapshot,
  rule:"塩分から得た淡水体積を全範囲で合計して記録にします。列ごとの淡水体積を水平面積で割ると、厚さを表す配列になります。",
  values:"<table><tr><th>模擬の2行×3列</th><th>各セルの条件</th><th>戻る値</th></tr><tr><td>全部塩分0</td><td>基準35、1 m³、面積1 m²</td><td>体積6 m³、地図は各セル1 m</td></tr><tr><td>全部35</td><td>同じ</td><td>体積0、地図は各セル0</td></tr></table>",
  prior:["kinaco-fr-step-fw-thickness-map","地図にする厚さの計算"],
  demo:"salt = np.zeros((1,2,3))\nrow, height = diagnose_snapshot(salt, np.ones_like(salt,bool), [-1,0], 1, layout, 35)\nprint(row['fw_m3'], height.shape)",
  before:"salt = sample([[0, 35, 35], [35, 35, 0]])\nwet = np.ones_like(salt, bool)\n",
  fragment:"row, height = diagnose_snapshot(salt, wet, [-1,0], 1, layout, 35)",
  after:"print(round(row['fw_m3']), height.tolist())",task:"1時刻の模擬塩分から、全体の体積と列別の厚さを受け取ってください。",
  hint:"塩分、水域、端の高さ、面積、領域、基準塩分の順です。",
  expected:"2 [[1.0, 0.0, 0.0], [0.0, 0.0, 1.0]]",checks:"assert np.isclose(row['identity_error_m3'], 0) and height.shape == (2, 3)"
});

freshwaterStep({
  id:"fwf-sign-convention",title:"入る向きと出る向きを列名に合わせて読む",
  module:"freshwater_events",lines:"L84-L101",fixture:freshEvents,
  rule:"river_in と surface_in は入る向きが正です。北・東・西・南の残りの出入口は出る向きが正です。残差は貯留の増加に流出を足し、流入を引きます。",
  values:"<table><tr><th>貯留の増加</th><th>北への流出</th><th>河川からの流入</th><th>残差</th></tr><tr><td>1 m³</td><td>1 m³</td><td>2 m³</td><td>1 + 1 − 2 = 0</td></tr></table>南への逆流があれば、南から出る量としては負です。",
  prior:["kinaco-fr-step-fw-zone-budget","区画の流入・流出を数える"],
  demo:"amounts = cumulative_budget(rows[:2], 10)[-1]\nprint(amounts['north_out_m3'], amounts['river_in_m3'])",
  before:"change, north_out, river_in = 2., 1., 3.\n",
  fragment:"residual = change + north_out - river_in",after:"print(residual)",
  task:"貯留・流出・流入の符号を合わせて残差を求めてください。",
  hint:"river_in は合計から引きます。",expected:"0.0",checks:"assert residual == 0"
});
freshwaterStep({
  id:"fwf-cumulative",title:"最初の時刻から積み上げた淡水収支を受け取る",
  module:"freshwater_events",member:"cumulative_budget",lines:"L84-L101",fixture:freshEvents,
  rule:"時刻ごとに、最初からその時刻までの流入、流出、貯留の変化、残差が返ります。途中に不足があれば、それを含む積算はNaNになります。",
  values:"<table><tr><th>秒</th><th>流入0.2 m³/sの積算</th><th>北へ0.1 m³/sの積算</th></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>10</td><td>2</td><td>1</td></tr><tr><td>20</td><td>4</td><td>2</td></tr></table>",
  prior:["kinaco-fr-step-budget-time-integral","区間の積分と有効な時間"],
  demo:"report = cumulative_budget(rows, 10)\nprint([item['river_in_m3'] for item in report])",
  before:"gap = 10\n",fragment:"report = cumulative_budget(rows, gap)",
  after:"print([item['north_out_m3'] for item in report])",
  task:"許容間隔10秒で、北へ出た累積体積を時刻順に表示してください。",
  hint:"結果は時刻ごとの辞書のリストです。",expected:"[0.0, 1.0, 2.0, 3.0]",
  checks:"assert all(np.isclose(item['residual_m3'], 0) for item in report)"
});
freshwaterStep({
  id:"fwf-running-relative",title:"それまでで最大の残差を流入の積算で割る",
  module:"freshwater_events",lines:"L48-L73",fixture:freshEvents,
  rule:"相対残差の分子は、過去から今までの残差の絶対値の最大です。分母は、河川流量の絶対値を時間積分した量です。",
  values:"<table><tr><th>時点</th><th>その時点の残差</th><th>それまでの最大</th><th>河川流入の積算</th><th>相対値</th></tr><tr><td>10秒</td><td>2</td><td>2</td><td>10</td><td>0.2</td></tr><tr><td>20秒</td><td>0</td><td>2</td><td>20</td><td>0.1</td></tr></table>後で収支が閉じても、それまでのずれを分子に残します。",
  prior:["kinaco-fr-step-fwf-cumulative","累積した値を時刻ごとに得る"],
  demo:"report = cumulative_budget(make_rows([0., 12., 20.], 1., 0.), 10)\nprint(report[-1]['relative_residual'])",
  before:"report = cumulative_budget(make_rows([0., 13., 20., 30.], 1., 0.), 10)\n",
  fragment:"relative = report[-1]['relative_residual']",after:"print(relative)",
  task:"最大残差3、累積流入30の場合の相対残差を取得してください。",
  hint:"最後の行の relative_residual を取り出します。",expected:"0.1",
  checks:"assert report[-1]['residual_m3'] == 0 and report[-1]['max_abs_residual_m3'] == 3 and np.isclose(relative, .1)"
});
freshwaterStep({
  id:"fwf-event-endpoints",title:"出力のある端点で淡水収支の区間を指定する",
  module:"freshwater_events",member:"event_budget",lines:"L104-L115",fixture:freshEvents,
  rule:"指定秒の開始と終了が両方出力にあるときだけ、その区間の積算を返します。前後の値の間を補う処理はありません。",
  values:"<table><tr><th>ある時刻</th><th>指定</th><th>結果</th></tr><tr><td>0、10、20、30秒</td><td>10〜30秒</td><td>20秒分。河川流入は4 m³</td></tr><tr><td>同じ</td><td>10〜25秒</td><td>ValueError。終了時刻を出力のある秒に合わせる</td></tr></table>",
  prior:["kinaco-fr-step-budget-event-endpoints","塩分収支で端点を照合する"],
  demo:"print(event_budget(rows, 0, 10, 10)['river_in_m3'])",
  before:"start, end = 10, 30\n",fragment:"report = event_budget(rows, start, end, 10)",
  after:"print(report['river_in_m3'])",task:"10〜30秒の河川流入を表示してください。",
  hint:"引数は行、開始、終了、許容間隔の順です。",expected:"4.0",
  checks:"assert report['start_seconds'] == 10 and report['end_seconds'] == 30"
});
freshwaterStep({
  id:"fwf-control-forcing",title:"差を取る前に増水前の条件をそろえる",
  module:"fr_forcing",member:"compare_control_forcing",lines:"L81-L121",fixture:matchingForcing,
  rule:"格子、マスク、開始時刻、初期条件と南の塩分が一致した上で、比較区間の流速が一致することを確かめます。比較区間の終わりと同じ時刻は、増水前の比較に入りません。",
  values:"<table><tr><th>秒</th><th>パルス側の速度</th><th>定常側</th><th>終了20秒の比較</th></tr><tr><td>0・10</td><td>1</td><td>1</td><td>一致する2件</td></tr><tr><td>20</td><td>2</td><td>1</td><td>区間外</td></tr></table>実研究での初期候補は終了8時間です。ここでは秒単位の小さな条件です。",
  prior:["kinaco-fr-step-control-check","定常ケースと比べる前の条件"],
  demo:"info = compare_control_forcing(pulse, control, pre_pulse_end_s=10)\nprint(info['pre_pulse_samples'])",
  before:"window = 20\n",fragment:"info = compare_control_forcing(pulse, control, pre_pulse_end_s=window)",
  after:"print(info['pre_pulse_samples'], info['matching_initial_variables'])",
  task:"20秒より前の条件を照合し、件数と照合した初期変数を表示してください。",
  hint:"終わりは pre_pulse_end_s という名前を付けます。",expected:"2 ['S']",
  checks:"assert info['pre_pulse_end_s'] == 20 and info['pre_pulse_samples'] == 2"
});
freshwaterStep({
  id:"fwf-control-difference",title:"増えた流入が基準を超えた場合にだけ配分の割合を求める",
  module:"freshwater_events",member:"control_difference",lines:"L118-L143",
  fixture:freshEvents + "\np = event_budget(rows, 0, 30, 10)\nc = event_budget(make_rows([0., .5, 1., 1.5], .1, .05), 0, 30, 10)\n",
  rule:"同じ区間のパルスと定常で各量の差を求めます。追加流入が指定の最小値より大きい場合だけ、差を追加流入で割ります。",
  values:"<table><tr><th>増えた流入</th><th>増えた貯留</th><th>最小値</th><th>貯留への割合</th></tr><tr><td>3 m³</td><td>1.5 m³</td><td>2 m³</td><td>0.5</td></tr><tr><td>同じ</td><td>同じ</td><td>3 m³</td><td>NaN。厳密に超えていない</td></tr></table>",
  prior:["kinaco-fr-step-fwf-control-forcing","本当に同じ条件の定常ケースかを確かめる"],
  demo:"diff = control_difference(p, c, min_extra_inflow_m3=2)\nprint(diff['fraction_storage_change'])",
  before:"minimum = 3.\n",fragment:"diff = control_difference(p, c, min_extra_inflow_m3=minimum)",
  after:"print(diff['delta_river_in_m3'], diff['fraction_storage_change'])",
  task:"追加流入が閾値と同じときの結果を求めてください。",
  hint:"第3引数は名前付きで指定します。",expected:"3.0 nan",
  checks:"assert np.isclose(diff['delta_river_in_m3'], 3) and np.isnan(diff['fraction_storage_change'])"
});
freshwaterStep({
  id:"mixf-dissipation",title:"上下の中心の間のχと座標、平均塩分を受け取る",
  module:"vertical_mixing",member:"vertical_dissipation",lines:"L8-L24",fixture:freshMix,
  rule:"隣り合う中心の塩分差を距離で割って勾配を求めます。平均の拡散係数をKとすると、χは2×K×勾配の二乗です。結果は層より1行少なくなります。",
  values:"<table><tr><th>塩分</th><th>離れた距離</th><th>平均K</th><th>χ</th></tr><tr><td>34、32、30</td><td>各1 m</td><td>0.25</td><td>両方2</td></tr></table>座標の並びは3中心、平均との差の並びは2位置です。",
  prior:["kinaco-fr-step-chi-formula","勾配からχを計算する"],
  demo:"chi, centers, mean_s = vertical_dissipation(salt, kz, wet, edges)\nprint(chi.ravel().tolist(), mean_s.ravel().tolist())",
  before:"diffusivity = kz * 2\n",fragment:"chi, centers, mean_s = vertical_dissipation(salt, diffusivity, wet, edges)",
  after:"print(chi.ravel().tolist(), centers.tolist())",
  task:"拡散係数を0.5にした例のχと中心の高さを求めてください。",
  hint:"第2引数に diffusivity を使います。",expected:"[4.0, 4.0] [-2.5, -1.5, -0.5]",
  checks:"assert chi.shape == (2, 1, 1) and mean_s.ravel().tolist() == [33., 31.]"
});
freshwaterStep({
  id:"mixf-snapshot",title:"χに体積を掛け、塩分帯ごとの1時刻の量を受け取る",
  module:"vertical_mixing",member:"mixing_snapshot",lines:"L27-L74",fixture:freshMix,
  rule:"上下の中心の間の距離と水平面積から体積を求めます。χ×体積を足し、平均塩分が入る帯ごとにも分けます。",
  values:"<table><tr><th>平均塩分</th><th>χ</th><th>体積</th><th>帯</th></tr><tr><td>33</td><td>2</td><td>1 m³</td><td>32以上</td></tr><tr><td>31</td><td>2</td><td>1 m³</td><td>32未満</td></tr></table>両方を足すと4です。",
  prior:["kinaco-fr-step-mixf-dissipation","χと平均塩分を得る"],
  demo:"row = mixing_snapshot(salt, kz, wet, edges, 1, (32,))\nprint(row['mixing_total'])",
  before:"area = 2.\n",fragment:"report = mixing_snapshot(salt, kz, wet, edges, area, (32,))",
  after:"print(report['mixing_total'], report['mixing_band_0'], report['mixing_band_1'])",
  task:"面積2 m²の場合の全体と2帯の積分を求めてください。",
  hint:"面積 area の後に境目 (32,) を渡します。",expected:"8.0 4.0 4.0",
  checks:"assert report['mixing_valid_volume_m3'] == 4"
});
freshwaterStep({
  id:"mixf-cumulative-nan",title:"混合の累積に欠測区間を引き継ぐ",
  module:"vertical_mixing",member:"cumulative_mixing",lines:"L77-L91",fixture:freshMix,
  rule:"各区間で2時刻の率を平均して時間差を掛け、順に足します。許容を超える区間が一つでもあれば、それを含む以後の累積はNaNです。",
  values:"<table><tr><th>時刻</th><th>率はすべて2、最大間隔10秒</th></tr><tr><td>0</td><td>0</td></tr><tr><td>10</td><td>20</td></tr><tr><td>30</td><td>20秒の区間があるためNaN</td></tr><tr><td>40</td><td>欠けた区間を含むのでNaN</td></tr></table>",
  prior:["kinaco-fr-step-mixf-snapshot","1時刻分の混合の値を得る"],
  demo:"rows = [dict(stamp=str(t), seconds=t, mixing_total=2.) for t in (0,10,30)]\nprint([item['mixing_total'] for item in cumulative_mixing(rows, 10)])",
  before:"rows = [dict(stamp=str(t), seconds=t, mixing_total=2.) for t in (0,10,30,40)]\n",
  fragment:"values = cumulative_mixing(rows, 10)",after:"print([item['mixing_total'] for item in values])",
  task:"欠けた時間を含む累積を求めてください。",
  hint:"最大間隔10秒は第2引数です。",expected:"[0.0, 20.0, nan, nan]",
  checks:"assert np.isnan(values[-1]['mixing_total']) and values[1]['mixing_total'] == 20"
});
freshwaterStep({
  id:"mixf-tendencies",title:"塩分の変化を3項と合計で受け取る",
  module:"vertical_mixing",member:"salinity_tendencies",lines:"L94-L103",fixture:freshMix,
  rule:"交換、拡散、水平方向の寄与は層の体積で割ります。体積が0以下なら、分けて計算できないため4欄ともNaNです。",
  values:"<table><tr><th>平均30、体積10の例</th><th>計算</th><th>値</th></tr><tr><td>交換1</td><td>(32−30)×1÷10</td><td>0.2</td></tr><tr><td>拡散2</td><td>2÷10</td><td>0.2</td></tr><tr><td>横の流れ0</td><td>0÷10</td><td>0</td></tr></table>合計は0.4 psu/sです。",
  prior:["kinaco-fr-step-sp-decomposition","塩分の増減を項に分ける"],
  demo:"result = salinity_tendencies(30, 10, 0, 0, 1, 2)\nprint(result['total'])",
  before:"volume = 0\n",fragment:"result = salinity_tendencies(30, volume, 0, 0, 1, 2)",
  after:"print(list(result), np.isnan(result['total']))",
  task:"層の体積が0のとき、辞書の欄と合計の状態を表示してください。",
  hint:"volume は第2引数です。",expected:"['entrainment', 'diffusion', 'horizontal', 'total'] True",
  checks:"assert all(np.isnan(value) for value in result.values())"
});

const freshProjectExpected = "2 3.0 0.5 0.5";
const freshProjectEnd = "\nresult = compare_cases()\nprint(result[0]['pre_pulse_samples'], round(result[1]['delta_river_in_m3'], 3), round(result[1]['fraction_storage_change'], 3), round(result[1]['fraction_north_out'], 3))";
kinacoLesson(kinacoFr, "fr-freshwater-functions", "まとめ｜定常ケースとの差から淡水の配分を求める",
  "合成の2ケースの貯留と流出を計算し、追加で入った淡水のどれだけが残ったかを求める。",
  "<p>1×4×5格子を2ケースに用意します。<a href='index.html?lesson=kinaco-fr-step-fwf-snapshot'>1時刻の貯留</a>、<a href='index.html?lesson=kinaco-fr-step-fwf-event-endpoints'>イベントの積算</a>、<a href='index.html?lesson=kinaco-fr-step-fwf-control-forcing'>増水前の照合</a>、<a href='index.html?lesson=kinaco-fr-step-fwf-control-difference'>定常との差</a>を使います。照合用の短い流入ファイルと収支用の模擬率は、それぞれ別の合成入力です。</p>",
  "<table><tr><th>ケース</th><th>0〜30秒に入る体積</th><th>貯留の増加</th><th>北へ出る体積</th></tr><tr><td>パルス</td><td>6</td><td>3</td><td>3</td></tr><tr><td>定常</td><td>3</td><td>1.5</td><td>1.5</td></tr><tr><td>差</td><td>3</td><td>1.5</td><td>1.5</td></tr></table>増えた3 m³のうち、貯留と北の流出の両方が1.5 m³で半分ずつです。</p>",
  "compare_cases(control_case) を作り、領域を設定し、両ケースの各時刻の貯留を計算してください。0〜30秒の収支を作り、増水前の流入を照合してから差を求めます。戻り値は照合結果と差の2つです。受け取った定常ケースが増水前から違う場合は、照合が ValueError で止まることも確かめます。",
  "make_rows に貯留の並びと率を渡せば、イベントの計算に必要な欄を作れます。比較前の区間は20秒より前です。",
  {
    fixture: matchingForcing + "\n\n" + frFreshwaterPython.storage + "\n\n" + frFreshwaterPython.faces + "\n\n" + freshEvents + `

time_shapes = (1, 4, 5)
tracer_wet = np.ones(time_shapes, dtype=bool)
pulse_salt = [np.full(time_shapes, 35 * (1 - k / 20)) for k in (0.,1.,2.,3.)]
control_salt = [np.full(time_shapes, 35 * (1 - k / 20)) for k in (0.,.5,1.,1.5)]
`,
    example:"print(compare_control_forcing(pulse, control, pre_pulse_end_s=20)['pre_pulse_samples'])",
    starter:"def compare_cases(control_case=control):\n    # 貯留、イベント、増水前の照合、差を順につなぐ\n    ...\n"+freshProjectEnd,
    solution:`def compare_cases(control_case=control):
    layout = physical_layout((4,5), 1, 1)
    budgets = []
    for arrays, river, north in [(pulse_salt, .2, .1), (control_salt, .1, .05)]:
        volumes = []
        for salt in arrays:
            item, _ = diagnose_snapshot(salt, tracer_wet, [-1,0], 1, layout, 35, surface_mode='zero')
            volumes.append(item['fw_m3'])
        rows = make_rows(volumes, river, north)
        budgets.append(event_budget(rows, 0, 30, 10))
    forcing = compare_control_forcing(pulse, control_case, pre_pulse_end_s=20)
    difference = control_difference(*budgets, min_extra_inflow_m3=2.)
    return forcing, difference
`+freshProjectEnd,
    expected:freshProjectExpected,
    checks:`assert callable(compare_cases)
assert result[0]['pre_pulse_samples'] == 2
assert np.isclose(result[1]['delta_residual_m3'], 0, atol=1e-12)
assert np.isclose(result[1]['fraction_storage_change'], .5) and np.isclose(result[1]['fraction_north_out'], .5)
different = forcing_case('different_control')
np.full((1, 2), 3., dtype='>f4').tofile(different.config.input_dir / 'V_SOUTH')
try:
    compare_cases(different)
except ValueError as error:
    assert 'V_SOUTH' in str(error)
else:
    raise AssertionError('増水前の流入が違う場合はそこで止めます')`
  });
