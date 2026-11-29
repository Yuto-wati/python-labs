const budgetCommon = frBudgetPython.imports + "\n\n" + frSectionPython.common;
const budgetCore = budgetCommon + "\n\n" + frBudgetPython.interface + "\n\n" + frBudgetPython.salt;
const budgetCase = budgetCore + "\n\n" + frBudgetPython.config + "\n\n" + frBudgetPython.column
  + "\n\n" + frBudgetPython.demoCase + "\ncase = column_case(Path('.'))\n";
const budgetDataset = budgetCase + "\ndataset = FixedReferenceCase.open(case, model_version='synthetic', acknowledge_ssh_omission=True)\n";
const budgetRun = budgetDataset
  + "\nregion = Region(1, 3, 1, 3)\nrun = ColumnRun(dataset, {'U': 'upper', 'V': 'lower'}, mouth_y=1, region=region)\n";

function budgetStep({module = "salinity_budget", member, kind = "function", ...lesson}) {
  researchSyntaxStep({
    file: "plume/" + module + ".py", fixture: budgetCore,
    api: member ? [["plume." + module + "." + member, kind]] : [],
    ...lesson
  });
}

budgetStep({
  id:"budget-open-case",title:"固定格子とSSH省略を明記してケースを開く",
  module:"salinity_budget_io",member:"FixedReferenceCase.open",kind:"method",lines:"L213-L240",fixture:budgetCase,
  rule:"研究コードは固定した基準z格子を使い、海面の上下の変化を表すSSHを省きます。その前提を True と明示し、モデルの版を空でない文字で渡したときだけ読み込みます。",
  values:"<table><tr><th>指定</th><th>結果</th></tr><tr><td>model_version='synthetic'、SSH省略=True</td><td>模擬の固定格子 (1, 4, 5) を読む</td></tr><tr><td>モデル名が空</td><td>ValueError。版名を渡す</td></tr><tr><td>SSH省略=False</td><td>ValueError。前提を採用できるケースでだけTrueを選ぶ</td></tr></table>版名は実行者が記録する文字列です。",
  prior:["kinaco-fr-step-grammar-class-factory","クラスメソッドで開く"],
  demo:"try:\n    FixedReferenceCase.open(case, model_version='', acknowledge_ssh_omission=True)\nexcept ValueError as error:\n    print(error)",
  before:"version = 'synthetic'\n",
  fragment:"dataset = FixedReferenceCase.open(case, model_version=version, acknowledge_ssh_omission=True)",
  after:"print(dataset.config.shape_zyx, dataset.model_version)",
  task:"模擬ケースのモデル版を記録し、SSHを省く固定格子として開いてください。",
  hint:"第2、第3引数は名前を付けて渡します。",
  expected:"(1, 4, 5) synthetic",checks:"assert dataset.config.shape_zyx == (1, 4, 5) and not dataset.z_interfaces.flags.writeable"
});

budgetStep({
  id:"budget-stamp-seconds",title:"出力時刻を実験開始からの秒数へ変える",
  module:"salinity_budget_io",member:"stamp_to_seconds",lines:"L15-L39",
  fixture:budgetCommon + "\n\n" + frBudgetPython.config,
  rule:"先に日・時・分・秒を秒数に直し、そこからRUNINFOの開始時刻の秒数を引きます。",
  values:"<table><tr><th>開始</th><th>出力</th><th>差</th></tr><tr><td>0日23時50分</td><td>1日0時0分</td><td>600秒</td></tr><tr><td>同じ開始</td><td>0日23時40分</td><td>開始より前なのでValueError</td></tr></table>0000001_000000 は1日と時刻00時00分00秒を結んだ名前です。",
  prior:["kinaco-fr-step-settings-seconds","文字列で書いた時間の意味"],
  demo:"print(stamp_to_seconds('0000001_000000', start_stamp='0000000_235000'))",
  before:"start = '0000000_235000'\nstamp = '0000001_001000'\n",
  fragment:"elapsed = stamp_to_seconds(stamp, start_stamp=start)",after:"print(elapsed)",
  task:"日をまたいだ出力時刻を、開始からの秒数に直してください。",
  hint:"start_stamp には start を渡します。",
  expected:"1200",checks:"assert elapsed == 1200"
});

budgetStep({
  id:"budget-region-halo",title:"領域を1セル広げ、読み出した中で元の範囲を選ぶ",
  member:"Region.with_halo",kind:"method",lines:"L29-L45",
  rule:"指定領域の外側1セルを追加した範囲を読むと、境界のすぐ外の値も使えます。外側の1セルをハローと呼びます。格子外は読まず、読み出し配列の中で元の区間を指す core を別に返します。",
  values:"<table><tr><th>元のxの範囲</th><th>読み出し</th><th>coreのx</th></tr><tr><td>2〜4</td><td>1〜5</td><td>読み出した列の1〜3</td></tr><tr><td>西端0〜2</td><td>0〜3</td><td>列の0〜2</td></tr></table>界面交換の水平微分には四辺の外側が要るため、その場合は領域自体を端から離します。",
  prior:["kinaco-fr-step-region-inventory","収支を取る範囲を選ぶ"],
  demo:"y, x, core = Region(2, 5, 1, 3).with_halo(6, 8)\nprint(y.start, y.stop, x.start, x.stop)",
  before:"region = Region(0, 3, 1, 4)\n",
  fragment:"y, x, core = region.with_halo(6, 8)",
  after:"print(y.start, y.stop, x.start, x.stop, core[1].start)",
  task:"西端に接する領域で読み出す範囲と、元の領域のxの始まりを表示してください。",
  hint:"第1引数はy方向のセル数、第2引数はx方向のセル数です。",
  expected:"0 5 0 4 0",checks:"assert core == (slice(1, 4), slice(0, 3))"
});

budgetStep({
  id:"budget-detect-mouth",title:"マスクと境界塩分が指す同じ河口の位置を受け取る",
  module:"column_transport",member:"detect_mouth",lines:"L21-L38",fixture:budgetDataset,
  rule:"河口のすぐ上流の水域がひと続きの水路かを確かめ、境界塩分が河川塩分20 psuの場所と照合します。範囲と水の断面を Mouth にまとめて返します。",
  values:"<table><tr><th>上流の水域</th><th>南の境界塩分</th><th>結果</th></tr><tr><td>列1だけ水</td><td>列1が20、他は35</td><td>y=1、x=slice(1, 2)</td></tr><tr><td>同じ水域</td><td>列2だけ20</td><td>ValueError。開口の位置が一致していない</td></tr></table>面番号1はセル0の北側です。",
  prior:["kinaco-fr-step-mouth-detect","水路から河口面を見つける"],
  demo:"wet = dataset.read_wet_mask()\ntry:\n    detect_mouth(wet, [[35, 35, 20, 35, 35]], mouth_y=1)\nexcept ValueError as error:\n    print(error)",
  before:"wet = dataset.read_wet_mask()\nsouth = [[35, 20, 35, 35, 35]]\n",
  fragment:"mouth = detect_mouth(wet, south, mouth_y=1)",
  after:"print(mouth.y, mouth.x.start, mouth.x.stop)",
  task:"水路の情報と南の境界塩分から、河口の面と横の範囲を受け取ってください。",
  hint:"指定する面の番号は mouth_y=1 です。",
  expected:"1 1 2",checks:"assert mouth.x == slice(1, 2) and mouth.wet_zx.tolist() == [[False, True, False, False, False]]"
});

budgetStep({
  id:"budget-face-mask",title:"軸を指定して水のセルから水の面を選ぶ",
  module:"column_transport",member:"face_mask",lines:"L41-L48",fixture:budgetCase,
  rule:"軸の方向で隣り合う両セルが水なら、内側の面も水です。端の面は開いている指定があり、隣のセルが水の場合だけ選びます。",
  values:"<table><tr><th>セル</th><th>端の設定</th><th>面の並び</th></tr><tr><td>[真、真、偽]</td><td>左だけ開く</td><td>[真、真、偽、偽]</td></tr></table>セルは3、面は4です。配列の形(z,y,x)でx方向は軸2、y方向は軸1です。",
  prior:["kinaco-fr-step-face-mask","水を通る面の選び方"],
  demo:"wet = np.array([[[True, True, False]]])\nprint(face_mask(wet, 2, open_lower=True).tolist())",
  before:"wet = np.array([[[True, False], [True, True]]])\n",
  fragment:"faces = face_mask(wet, 1, open_upper=True)",
  after:"print(faces.tolist())",task:"模擬のy方向の面を作り、北側だけを開いてください。",
  hint:"axis=1、open_upper=True です。",
  expected:"[[[False, False], [True, False], [True, True]]]",
  checks:"assert faces.shape == (1, 3, 2) and faces[0, -1].all()"
});

budgetStep({
  id:"budget-expand-compact",title:"省かれた端の面を足して完全な並びにする",
  module:"column_transport",member:"expand_compact",lines:"L51-L67",fixture:budgetCase,
  rule:"値が各セルの小さい側の面なら lower、大きい側なら upper を指定します。省かれた端を補う値があれば omitted で渡し、未指定なら NaN のままにします。",
  values:"<table><tr><th>保存値のxの並び</th><th>指定</th><th>完全な並び</th></tr><tr><td>[3, 4]</td><td>lower</td><td>[3, 4, NaN]</td></tr><tr><td>[3, 4]</td><td>upper、omitted=[[2]]</td><td>[2, 3, 4]</td></tr></table>lower と upper 以外はエラーです。研究側では実データでの面の向きの確認がまだ終わっていません。",
  prior:["kinaco-fr-step-compact-face","省いた端がどちらかを区別する"],
  demo:"print(expand_compact(np.array([[[3., 4.]]]), 2, 'lower').tolist())",
  before:"saved = np.array([[[5., 8.]]])\n",
  fragment:"faces = expand_compact(saved, 2, 'upper', omitted=np.array([[2.]]))",
  after:"print(faces.tolist())",task:"xの大きい側の面を保存した値に、左端の値2を補ってください。",
  hint:"axisは2、sideは'upper'です。",
  expected:"[[[2.0, 5.0, 8.0]]]",checks:"np.testing.assert_allclose(faces, [[[2, 5, 8]]])"
});

budgetStep({
  id:"budget-boundary-salinity",title:"境界の塩分の設定から配列またはNoneを受け取る",
  module:"column_transport",member:"configured_boundary_salinity",lines:"L215-L230",fixture:budgetDataset,
  rule:"S_方向という設定を探します。一定値を表す $35 なら全箇所35の配列です。設定がなければ None になります。この処理は時間変化する境界を受け付けません。",
  values:"<table><tr><th>指定</th><th>戻る値</th></tr><tr><td>S_EAST、CONSTANT、$35</td><td>指定した形の各値が35</td></tr><tr><td>東の指定なし</td><td>None。収支では勾配ゼロの境界として扱う</td></tr><tr><td>LINEAR</td><td>ValueError</td></tr></table>",
  prior:["kinaco-fr-step-settings-read-runinfo","設定をグループとして読む"],
  demo:"print(configured_boundary_salinity(dataset.config, {}, 'EAST', (1, 4)))",
  before:"nml = {'input': {'varname': 'S_EAST', 'mode': 'CONSTANT', 'filename': '$35'}}\n",
  fragment:"east = configured_boundary_salinity(dataset.config, nml, 'EAST', (1, 4))",
  after:"print(east.tolist())",task:"東側の一定の塩分を形(1, 4)の配列で受け取ってください。",
  hint:"方向は大文字の 'EAST' です。",
  expected:"[[35.0, 35.0, 35.0, 35.0]]",checks:"assert east.shape == (1, 4) and np.all(east == 35)"
});

budgetStep({
  id:"budget-time-integral",title:"積分値と有効な時間の割合を組で受け取る",
  member:"time_integral",lines:"L427-L440",
  rule:"隣接する時刻の間隔が許容内で、両端の値が有限なら、その区間は有効です。全区間が有効なら符号付きの積分を返します。有効でない区間が一つでもあれば積分はNaNで、有効だった時間の割合だけは計算します。",
  values:"<table><tr><th>時刻</th><th>値</th><th>最大間隔</th><th>戻る値</th></tr><tr><td>0、2、5秒</td><td>1、3、1</td><td>3秒</td><td>(10, 1)</td></tr><tr><td>同じ</td><td>1、3、NaN</td><td>3秒</td><td>(NaN, 2/5)</td></tr></table>教材の台形の練習から変わる点は、割合も組で返すことです。時刻が逆なら ValueError です。",
  prior:["kinaco-fr-step-trapezoid-integral","台形の面積で時間積分を計算する"],
  demo:"print(time_integral([0, 2, 5], [1, 3, 1], 3))",
  before:"times = [0, 2, 5]\nrates = [1, 3, np.nan]\n",
  fragment:"total, coverage = time_integral(times, rates, 3)",
  after:"print(total, coverage)",task:"欠測のある例の積分値と時間の割合を表示してください。",
  hint:"第3引数は許容間隔3秒です。",
  expected:"nan 0.4",checks:"assert np.isnan(total) and np.isclose(coverage, 0.4)"
});

const historyDemo = budgetCore + `

data = {'a': 20., 'b': 25.}
visited = []
def read_salinity(stamp):
    visited.append(stamp)
    return np.array([[[data[stamp]]]]), np.ones((1,1,1), bool)
`;
const eventDemo = budgetCore + `

history = [dict(dict.fromkeys(RATE_FIELDS, 0.), seconds=t, full_salt=s)
           for t, s in [(0, 20.), (10, 22.), (20, 26.)]]
`;

budgetStep({
  id:"budget-callback",title:"時刻ごとの読み込みを関数として渡す",member:"budget_history",lines:"L210-L260",
  fixture:historyDemo,
  rule:"呼び出す前の関数名を渡すと、集計側は必要な時刻でその関数を呼べます。読み込む関数は時刻を受け取り、塩分と水域の配列を組で返します。",
  values:"<table><tr><th>呼ばれる順</th><th>受け取るstamp</th><th>その時刻の塩分</th></tr><tr><td>1</td><td>'a'</td><td>20</td></tr><tr><td>2</td><td>'b'</td><td>25</td></tr></table>幅・厚さをすべて1 mにすると体積は1 m³なので、塩分の体積積算も20と25です。",
  prior:["kinaco-fr-step-grammar-default-factory","呼ぶ前の関数を別の処理に渡す"],
  demo:"rows = budget_history(['a', 'b'], [0, 10], read_salinity, [-1, 0], 1, 1, np.s_[:, :], max_gap_seconds=10)\nprint(visited, [row['full_salt'] for row in rows])",
  before:"stamps, times = ['a', 'b'], [0, 10]\n",
  fragment:"rows = budget_history(stamps, times, read_salinity, [-1, 0], 2, 1, np.s_[:, :], max_gap_seconds=10)",
  after:"print(visited, [row['full_salt'] for row in rows])",
  task:"読み込む関数を渡し、xの幅を2 mにしたときの塩分の体積積算を表示してください。",
  hint:"第3引数に read_salinity と書きます。括弧は付けません。",
  expected:"['a', 'b'] [40.0, 50.0]",checks:"assert [row['full_volume'] for row in rows] == [2, 2] and visited == ['a', 'b']"
});

budgetStep({
  id:"budget-event-endpoints",title:"開始と終了がそろう出力区間だけで収支を計算する",
  member:"event_budget",lines:"L443-L474",fixture:eventDemo,
  rule:"区間に入る行を選んだ後、その先頭と末尾が指定した時刻かを確かめます。端点の出力が無ければ停止します。",
  values:"<table><tr><th>ある時刻</th><th>指定の区間</th><th>結果</th></tr><tr><td>0、10、20秒</td><td>0〜10秒</td><td>貯留の増加22−20=2</td></tr><tr><td>同じ</td><td>0〜15秒</td><td>ValueError。15秒の行がない</td></tr></table>端点は補間しません。",
  prior:["kinaco-fr-step-budget-time-integral","有効な時間の積分"],
  demo:"print(event_budget(history, 0, 10, 10)['full_storage_change'])",
  before:"start, end = 10, 20\n",
  fragment:"event = event_budget(history, start, end, 10)",
  after:"print(event['full_storage_change'])",task:"後半の10〜20秒の貯留の増加を求めてください。",
  hint:"開始と終了は引数の2番目、3番目です。",
  expected:"4.0",checks:"assert event['duration_seconds'] == 10 and event['full_storage_change'] == 4"
});

budgetStep({
  id:"budget-column-history",title:"輸送量の求め方ごとに履歴を受け取る",
  module:"column_transport",member:"ColumnRun.history",kind:"method",lines:"L342-L404",fixture:budgetRun,
  rule:"時間平均したモデル出力が無い場合、各時刻について中心平均と風上の2通りを計算します。戻り値は方法名からその方法の行の並びを読める辞書です。",
  values:"<table><tr><th>キー</th><th>模擬の時刻</th><th>意味</th></tr><tr><td>centered</td><td>0、60秒</td><td>両側の塩分の平均を利用</td></tr><tr><td>upwind</td><td>0、60秒</td><td>流れ込む側の塩分を利用</td></tr></table>この教材は平均輸送のファイルを作っていません。",
  prior:["kinaco-fr-step-face-salinity","面の塩分の決め方を比べる"],
  demo:"history = run.history(STAMPS[:2])\nprint(list(history), len(history['centered']))",
  before:"stamps = STAMPS\n",
  fragment:"history = run.history(stamps)",after:"print(list(history), [row['seconds'] for row in history['upwind']])",
  task:"3時刻の表を受け取り、方法名と風上の表の時刻を表示してください。",
  hint:"run.history の括弧に時刻の並びを渡します。",
  expected:"['centered', 'upwind'] [0, 60, 120]",checks:"assert len(history['centered']) == len(history['upwind']) == 3"
});

budgetStep({
  id:"budget-diagnose-cases",title:"閉じた面の非ゼロ件数を複数時刻で合計する",
  module:"column_transport",member:"diagnose_case_faces",lines:"L407-L427",fixture:budgetDataset,
  rule:"U・V・Wの各配列について、保存位置を lower または upper とした場合に、閉じた面で0と違う点を数えます。時刻ごとの件数を足して、変数と向きの組ごとに返します。",
  values:"<table><tr><th>変数</th><th>保存位置の候補</th><th>行数</th></tr><tr><td>U、V、W</td><td>各 lower・upper</td><td>3 × 2 = 6</td></tr></table>模擬ケースのVはlowerで閉じた面の非ゼロが0です。非ゼロ件数以外にも記録や仕様で面の位置を照合します。研究側では実データでの面の向きの確認がまだ終わっていません。",
  prior:["kinaco-fr-step-diagnose-face","閉じた面を調べる規則"],
  demo:"rows = diagnose_case_faces(dataset, STAMPS[:1])\nprint([(row['variable'], row['stored_side']) for row in rows[:2]])",
  before:"stamps = STAMPS[:2]\n",
  fragment:"rows = diagnose_case_faces(dataset, stamps)",
  after:"print(len(rows), next(row['nonzero_closed_faces'] for row in rows if row['variable'] == 'V' and row['stored_side'] == 'lower'))",
  task:"模擬ケースの最初の2時刻で面の向きを診断してください。",
  hint:"ケースは読み込み済みの dataset です。",
  expected:"6 0",checks:"assert len(rows) == 6 and any(row['finite_closed_faces'] > 0 for row in rows)"
});

const columnEventsFixture = budgetRun + "\nhistories = run.history(STAMPS)\n";
budgetStep({
  id:"budget-column-events",title:"選んだ方法とイベントの全組み合わせで収支を受け取る",
  module:"column_transport",member:"column_events",lines:"L430-L438",fixture:columnEventsFixture,
  rule:"方法ごとの履歴に対し、イベントの開始・終了を渡します。外側は方法、内側はイベントを順に選ぶので、2方法×2イベントで4行になります。",
  values:"<table><tr><th>方法</th><th>イベント</th><th>出る行</th></tr><tr><td>centered</td><td>early と late</td><td>1、2行目</td></tr><tr><td>upwind</td><td>early と late</td><td>3、4行目</td></tr></table>最大時刻差は60秒、基準塩分は35 psuです。",
  prior:["kinaco-fr-step-budget-column-history","方法ごとの時系列を得る"],
  demo:"rows = column_events(histories, {'early': (0, 60)}, 60, 35)\nprint([(row['event'], row['source']) for row in rows])",
  before:"events = {'early': (0, 60), 'late': (60, 120)}\n",
  fragment:"rows = column_events(histories, events, 60, 35)",
  after:"print(len(rows), rows[-1]['event'], rows[-1]['source'])",
  task:"2つの時刻区間の収支を両方の方法で受け取ってください。",
  hint:"第3引数が許容間隔、第4引数が基準塩分です。",
  expected:"4 late upwind",checks:"assert len(rows) == 4 and all(np.isclose(row['salt_residual'], 0) for row in rows)"
});

const warningFixture = columnEventsFixture + `

import warnings
row = column_events(histories, {'all': (0, 120)}, 60, 35)[0]
notebook_tables = []
def Markdown(text):
    return text
def display(text):
    notebook_tables.append(text)
`;
budgetStep({
  id:"budget-display-warning",title:"相対残差が閾値を超えた場合に警告を受け取る",
  module:"column_transport",member:"display_column_events",lines:"L441-L465",fixture:warningFixture,
  rule:"相対残差が設定した数より大きいときに警告します。計算済みの値はそのまま記録します。残差が有限でないときは、欠測や時刻の間隔を調べるための別の警告です。",
  values:"<table><tr><th>相対残差</th><th>閾値</th><th>警告</th></tr><tr><td>0.1</td><td>0.1</td><td>なし</td></tr><tr><td>0.2</td><td>0.1</td><td>超過として1件</td></tr></table>模擬ではNotebookの表示処理を文字列の受け取りに置き換えています。",
  prior:["kinaco-fr-step-grammar-warn","警告で続行中の制約を伝える"],
  demo:"row['water_relative_residual'] = 0.1\nwith warnings.catch_warnings(record=True) as recorded:\n    display_column_events([row], 0.1)\nprint(len(recorded))",
  before:"row['water_relative_residual'] = 0.2\nwith warnings.catch_warnings(record=True) as recorded:\n    warnings.simplefilter('always')\n",
  fragment:"    display_column_events([row], 0.1)",
  after:"print(len(recorded), 'exceeds' in str(recorded[0].message))",
  task:"閾値0.1で表を作り、0.2に対する警告を受け取ってください。",
  hint:"第1引数は行を一つ入れたリスト、第2引数は閾値です。",
  expected:"1 True",checks:"assert len(recorded) == 1 and row['water_relative_residual'] == 0.2"
});

budgetStep({
  id:"budget-write-rows",title:"複数の収支の記録を同じ順のCSV列に書く",
  member:"write_rows",lines:"L477-L482",
  rule:"1行目の辞書に入っている名前の順が、CSVの列の順です。次の行もその名前で値を取り、同じ順に書きます。",
  values:"<table><tr><th>1件目</th><th>2件目</th><th>CSVの列と行</th></tr><tr><td>time=0、salt=20</td><td>salt=25、time=10</td><td>列time,salt。行は0,20と10,25</td></tr></table>辞書の並べ方が違っても、見出しに照らして列が決まります。",
  prior:["kinaco-fr-step-section-finish-summary","時刻ごとのCSVを書く"],
  demo:"path = Path('demo.csv')\nwrite_rows(path, [{'time': 0, 'salt': 20}, {'salt': 25, 'time': 10}])\nprint(path.read_text().strip())",
  before:"path = Path('practice.csv')\nrows = [{'stamp': '000', 'residual': 0}, {'residual': 2, 'stamp': '010'}]\n",
  fragment:"write_rows(path, rows)",after:"lines = path.read_text().splitlines()\nprint(lines[-1])",
  task:"模擬の2行をCSVに書き、最後の行を表示してください。",
  hint:"第1引数はファイル名、第2引数は辞書の並びです。",
  expected:"010,2",checks:"assert lines == ['stamp,residual', '000,0', '010,2']"
});

budgetStep({
  id:"budget-save-diagnostics",title:"履歴・イベント・設定をケース番号付きで保存する",
  module:"column_transport",member:"save_column_diagnostics",lines:"L468-L482",fixture:columnEventsFixture,
  rule:"履歴とイベントはCSV、条件はJSONに分け、すべての名前にケース番号を付けます。設定値と計算結果の対応を後から追えます。",
  values:"<table><tr><th>入力</th><th>ケース3の保存名</th></tr><tr><td>centered の履歴</td><td>csv/column_centered_history_3.csv</td></tr><tr><td>イベント表</td><td>csv/column_events_3.csv</td></tr><tr><td>モデル版と基準塩分</td><td>json/column_settings_3.json</td></tr></table>",
  prior:["kinaco-fr-step-fr-result-path","拡張子と番号から場所を作る"],
  demo:"events = column_events(histories, {'all': (0, 120)}, 60, 35)\nsave_column_diagnostics(Path('demo'), 1, histories, events, {'s_ref': 35})\nprint(Path('demo/json/column_settings_1.json').is_file())",
  before:"output = Path('results')\nrecords = column_events(histories, {'all': (0, 120)}, 60, 35)\nmeta = {'s_ref': 35, 'model_version': 'synthetic'}\n",
  fragment:"save_column_diagnostics(output, 3, histories, records, meta)",
  after:"paths = sorted(path.name for path in (output / 'csv').iterdir())\nprint(len(paths), (output / 'json' / 'column_settings_3.json').is_file())",
  task:"ケース3の履歴とイベント、設定を保存してください。",
  hint:"保存先、ケース番号、履歴、イベント、設定の順です。",
  expected:"3 True",checks:"assert len(paths) == 3 and json.loads((output / 'json/column_settings_3.json').read_text()) == meta"
});

const layerDemo = budgetCommon + "\n\n" + frBudgetPython.interface + `

edges = [-4., -2., 0.]
salt = np.array([[[34., 34., 28., np.nan]], [[30., 34., 29., 28.]]])
wet = np.ones_like(salt, dtype=bool)
`;
budgetStep({
  id:"budget-plume-base",title:"層の底の高さを横方向の地図として受け取る",
  module:"salinity_interface",member:"plume_base",lines:"L28-L81",fixture:layerDemo,
  rule:"表面から下へ、基準より塩分が低い水が続く部分を追います。基準をまたぐ場合は前後の高さと塩分から、その位置を求めます。",
  values:"<table><tr><th>下からの塩分</th><th>塩分32への結果</th></tr><tr><td>34、30</td><td>中心(z=−3、−1 m)の中点、底は−2 m</td></tr><tr><td>34、34</td><td>表面から層がない</td></tr><tr><td>28、29</td><td>海底まで基準より低い</td></tr></table>高さは上向きが正です。",
  prior:["kinaco-fr-step-layer-salinity","層の塩分の考え方"],
  demo:"base = plume_base(salt, wet, edges, 32)\nprint(float(base[0, 0]))",
  before:"target = 31.0\n",
  fragment:"base = plume_base(salt, wet, edges, target)",
  after:"print(float(base[0, 0]))",task:"基準31 psuの最初の柱の底を求めてください。",
  hint:"第4引数に研究の32の代わりに用意した target を渡します。",
  expected:"-1.5",checks:"assert base.shape == (1, 4) and base[0, 0] == -1.5"
});

budgetStep({
  id:"budget-plume-classify",title:"底の高さと層の状態を組で受け取る",
  module:"salinity_interface",lines:"L68-L81",fixture:layerDemo,
  rule:"classify=True を指定すると高さと分類の二つを返します。層が無い場所、海底まで続く場所、欠測で判定できない場所を区別します。",
  values:"<table><tr><th>下からの塩分</th><th>状態</th><th>分類番号</th></tr><tr><td>34、30</td><td>界面あり</td><td>1</td></tr><tr><td>34、34</td><td>層がない</td><td>2</td></tr><tr><td>28、29</td><td>海底まで続く</td><td>3</td></tr><tr><td>NaN、28</td><td>未定義</td><td>4</td></tr></table>NaNは欠測を表します。陸の番号は0です。",
  prior:["kinaco-fr-step-budget-plume-base","塩分から層の底を得る"],
  demo:"base, states = plume_base(salt, wet, edges, 32, classify=True)\nprint(states.tolist())",
  before:"wet[:, 0, 0] = False\n",
  fragment:"base, states = plume_base(salt, wet, edges, 32, classify=True)",
  after:"print(states.tolist())",
  task:"最初の柱が陸に変わる場合の分類を表示してください。",
  hint:"名前付きの classify=True を指定します。",
  expected:"[[0, 2, 3, 4]]",checks:"assert states.tolist() == [[0, 2, 3, 4]]"
});

const interfaceDemo = budgetCommon + "\n\n" + frBudgetPython.interface + `

bases = np.stack([np.full((3, 3), height) for height in [-2., -1.9, -1.8]])
times = [0., 10., 20.]
u = v = np.zeros((2, 3, 3))
w = np.full_like(u, .2)
fz = np.zeros_like(u)
wet = np.ones_like(u, dtype=bool)
centers = [-3., -1.]
`;
budgetStep({
  id:"budget-interface-exchange",title:"指定した時刻の層の底を通る交換を受け取る",
  module:"salinity_interface",member:"interface_exchange",lines:"L130-L209",fixture:interfaceDemo,
  rule:"2〜3時刻の底の地図を渡し、indexで結果を求める時刻を選びます。上下に動く水と、時刻で変わる底の動きの差に、底の傾きに沿う寄与を足します。",
  values:"<table><tr><th>中央のセル</th><th>値</th></tr><tr><td>水の上向き速さ</td><td>0.2 m/s</td></tr><tr><td>底が上昇する速さ</td><td>(−1.8−(−2.0)) ÷ 20 = 0.01 m/s</td></tr><tr><td>中央の交換</td><td>0.19 m/s。上層への向きが正</td></tr></table>外周は水平の差を取る隣接セルが足りないのでNaNです。",
  prior:["kinaco-fr-step-budget-plume-base","層の底を高さの地図にする"],
  demo:"result = interface_exchange(bases, times, 0, u, v, w, fz, centers, centers, wet, 1, 1)\nprint(round(result['exchange'][1, 1], 2))",
  before:"index = 1\n",
  fragment:"result = interface_exchange(bases, times, index, u, v, w, fz, centers, centers, wet, 1, 1)",
  after:"print(round(result['exchange'][1, 1], 2), np.isnan(result['exchange'][0, 1]))",
  task:"真ん中の時刻の結果を求め、中央の交換量と外周の欠測を表示してください。",
  hint:"時刻を選ぶ index は第3引数です。",
  expected:"0.19 True",checks:"assert np.isclose(result['exchange'][1, 1], .19) and np.isnan(result['exchange'][0]).all()"
});

const budgetResult = "synthetic (1, 4, 5)\n6 ['centered', 'upwind'] 2\n[0.0, 0.0]";
const budgetEnd = "\nresult = run_budget(case)\nprint(result[0].model_version, result[0].config.shape_zyx)\nprint(len(result[1]), list(result[2]), len(result[3]))\nprint([round(row['salt_residual'], 8) for row in result[3]])";
kinacoLesson(kinacoFr, "fr-budget-functions", "まとめ｜合成のC格子を開いて収支の表を保存する",
  "河口と格子の位置を調べ、方法ごとの履歴とイベントの収支を保存する。",
  "<p>模擬ケースは高さ1、南北4、東西5セルで、河口の水路は列1です。<a href='index.html?lesson=kinaco-fr-step-budget-open-case'>ケースを開く</a>、<a href='index.html?lesson=kinaco-fr-step-budget-diagnose-cases'>面の診断</a>、<a href='index.html?lesson=kinaco-fr-step-budget-column-events'>イベントの収支</a>、<a href='index.html?lesson=kinaco-fr-step-budget-save-diagnostics'>CSVと設定を保存する</a>を見返せます。</p>",
  "<table><tr><th>模擬の条件</th><th>値</th></tr><tr><td>時刻</td><td>0、60、120秒</td></tr><tr><td>収支の対象</td><td>領域 (x=1〜2, y=1〜2)</td></tr><tr><td>時間平均の出力</td><td>無し。中心平均と風上を使う</td></tr><tr><td>塩分の残差</td><td>正しい面の指定で両方0</td></tr></table>SSHを省いた固定の基準格子で、水平拡散と海面・海底を通る塩分の輸送を0とします。残差は「貯留の増加＋東西の正味流出＋南北の正味流出」です。<a href='index.html?lesson=kinaco-fr-column-budget'>固定格子での収支の前提</a>も参照できます。",
  "run_budget(case) を作ります。ケースを開き、面を診断し、中心平均と風上の履歴と0〜120秒の収支を求め、resultsへ保存します。dataset、面の診断、履歴、イベント表を順に組で返してください。",
  "Region(1, 3, 1, 3)、mouth_y=1、Uはupper、Vはlowerを使います。出力名のケース番号は1です。",
  {
    fixture: budgetCase,
    example: "dataset = FixedReferenceCase.open(case, model_version='synthetic', acknowledge_ssh_omission=True)\nprint(dataset.config.shape_zyx)",
    starter: "def run_budget(case):\n    # ケースを開き、診断、履歴、イベント、保存を順につなぐ\n    ...\n" + budgetEnd,
    solution: `def run_budget(case):
    dataset = FixedReferenceCase.open(case, model_version='synthetic', acknowledge_ssh_omission=True)
    diagnostics = diagnose_case_faces(dataset, STAMPS)
    region = Region(1, 3, 1, 3)
    run = ColumnRun(dataset, {'U': 'upper', 'V': 'lower'}, mouth_y=1, region=region)
    histories = run.history(STAMPS)
    events = column_events(histories, {'all': (0, 120)}, 60, 35)
    save_column_diagnostics(Path('results'), 1, histories, events, {'model_version': 'synthetic', 's_ref': 35})
    return dataset, diagnostics, histories, events
` + budgetEnd,
    expected:budgetResult,
    checks:`assert callable(run_budget)
assert len(result[1]) == 6 and result[2].keys() == {'centered', 'upwind'}
for row in result[3]:
    assert all(np.isclose(row[key], 0) for key in ('water_residual', 'salt_residual', 'freshwater_residual'))
with Path('results/csv/column_events_1.csv').open(newline='') as stream:
    rows = list(csv.DictReader(stream))
assert len(rows) == 2 and rows[0]['source'] == 'centered'
assert json.loads(Path('results/json/column_settings_1.json').read_text())['s_ref'] == 35`
  });
