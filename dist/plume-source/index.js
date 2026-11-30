const plumeRevision = "39760e6d932759417e0f27ddb0d66d549497f62f";
const plumeSourceVersion = "747b41920c79e9d2";
const plumeSourceRows = [
 [
  "plume",
  "module",
  "__init__",
  1,
  1,
  "河口から海に広がる流れの解析で共用する処理を集めたパッケージです。配下のモジュールから、ファイル読み込みや塩分の計算などを選べます。",
  "",
  ""
 ],
 [
  "plume.column_transport",
  "module",
  "column_transport",
  1,
  480,
  "KINACOの固定格子で、領域内にある水・塩分・淡水と、各境界を通る量を同じ範囲で集計します。",
  "",
  ""
 ],
 [
  "plume.column_transport.Mouth",
  "class",
  "column_transport",
  14,
  18,
  "河口を表すデータクラスです。",
  "",
  ""
 ],
 [
  "plume.column_transport.detect_mouth",
  "function",
  "column_transport",
  21,
  38,
  "海水セルの配列 wet と南の境界塩分 south_salinity を受け取り、河口面の番号・x の範囲・深さごとの開口部を Mouth にまとめて返します。",
  "(wet, south_salinity, *, mouth_y=20, river_salinity=20.0, atol=1e-05)",
  null
 ],
 [
  "plume.column_transport.face_mask",
  "function",
  "column_transport",
  41,
  48,
  "海水セルを True とする wet と軸番号を受け取り、流れが通れる面を True とする配列を返します。",
  "(wet, axis, *, open_lower=False, open_upper=False)",
  null
 ],
 [
  "plume.column_transport.expand_compact",
  "function",
  "column_transport",
  51,
  67,
  "各セルの片側だけが入った配列を axis に沿って1マス広げ、全ての面が並ぶ浮動小数点の配列を返します。",
  "(values, axis, side, *, omitted=None)",
  null
 ],
 [
  "plume.column_transport.diagnose_compact_side",
  "function",
  "column_transport",
  70,
  81,
  "流速配列 values と海水セルの配列 wet から、各セルが座標の小さい側の面を記録している場合と、大きい側を記録している場合の両方を調べます。",
  "(values, wet, axis, *, open_lower=False, open_upper=False, atol=1e-08)",
  null
 ],
 [
  "plume.column_transport.face_transport",
  "function",
  "column_transport",
  84,
  110,
  "セルの塩分・海水セルの位置・流速・面積を受け取り、axis の正方向を正とする全ての面の水輸送率と塩分輸送率を返します。",
  "(salt, wet, velocity, area, axis, side, *, method='centered', boundaries=(False, False), outside=(None, None), omitted=None, model_salt=None)",
  null
 ],
 [
  "plume.column_transport.column_snapshot",
  "function",
  "column_transport",
  113,
  150,
  "塩分・海水セルの位置・海面高度 SSH・格子寸法と、x・y の面ごとの輸送率を使い、1時刻の収支に必要な量を辞書で返します。",
  "(salt, wet, ssh, z_edges, dx, dy, region: Region, mouth: Mouth, water_x, water_y, salt_x, salt_y, *, s_ref=35.0)",
  null
 ],
 [
  "plume.column_transport.column_event",
  "function",
  "column_transport",
  156,
  212,
  "1時刻ごとの収支の行と、期間の開始・終了秒、許容できる最大時刻間隔を受け取り、水・塩分・淡水の蓄積量の変化、各境界の積算輸送量、収支の残差などを辞書で返します。",
  "(rows, start, end, max_gap_seconds, *, s_ref=35.0, mean_salt=False)",
  null
 ],
 [
  "plume.column_transport.configured_boundary_salinity",
  "function",
  "column_transport",
  215,
  230,
  "設定 config と RUNINFO の内容 namelist、境界の向き side と断面形状 shape を受け取り、外側の塩分を返します。",
  "(config, namelist, side, shape)",
  null
 ],
 [
  "plume.column_transport.ColumnRun",
  "class",
  "column_transport",
  233,
  404,
  "Frのデータセットを受け取り、流速の保存位置、開放境界、河口、収支を取る領域を保持します。",
  "",
  ""
 ],
 [
  "plume.column_transport.ColumnRun.__init__",
  "method",
  "column_transport",
  236,
  268,
  "データセットと U・V の格納面を受け取り、格子の海水セル、RUNINFO の境界設定、河口、集計領域をインスタンスに保持します。",
  "(self, dataset, face_sides, *, mouth_y=20, river_salinity=20.0, s_ref=35.0, region=None, boundary_velocity_dir=None, mean_sides=None)",
  null
 ],
 [
  "plume.column_transport.ColumnRun._omitted_velocity",
  "method",
  "column_transport",
  270,
  279,
  "変数名と時刻識別子 stamp を受け取り、boundary_velocity_dir の velocity.<stamp>.npz からその変数の外側の面の値を返します。",
  "(self, variable, stamp)",
  null
 ],
 [
  "plume.column_transport.ColumnRun._mean_flux",
  "method",
  "column_transport",
  281,
  295,
  "塩分輸送率の変数名・時刻・軸を受け取り、区間平均ファイルから全ての面を並べた配列を返します。",
  "(self, variable, stamp, axis)",
  null
 ],
 [
  "plume.column_transport.ColumnRun.layer_transport",
  "method",
  "column_transport",
  297,
  340,
  "時刻識別子 stamp、領域 region、塩分輸送率を求める方法 method を受け取り、指定領域と周囲1セルの流速 u・v・w、隣接する中心間の拡散係数 kz、指定領域の各側面の塩分フラックス・水の有無・流速を辞書で返します。",
  "(self, stamp, region, *, method='centered')",
  null
 ],
 [
  "plume.column_transport.ColumnRun.history",
  "method",
  "column_transport",
  342,
  404,
  "時刻識別子のリスト stamps を受け取り、方法名をキー、時刻別の収支の行を値にした辞書を返します。",
  "(self, stamps)",
  null
 ],
 [
  "plume.column_transport.diagnose_case_faces",
  "function",
  "column_transport",
  407,
  427,
  "データセットと時刻識別子の並びを受け取り、U・V・W の各流速について、保存位置を lower と仮定した場合と upper と仮定した場合を比べます。",
  "(dataset, stamps, *, atol=1e-08)",
  null
 ],
 [
  "plume.column_transport.column_events",
  "function",
  "column_transport",
  430,
  438,
  "方法ごとの時系列 histories、イベント名から開始・終了秒を引く辞書 events、許容する最大時刻間隔と基準塩分を使って、全ての方法と期間の組み合わせごとに収支を計算します。",
  "(histories, events, max_gap_seconds, s_ref)",
  null
 ],
 [
  "plume.column_transport.display_column_events",
  "function",
  "column_transport",
  441,
  465,
  "期間別の収支のリスト records と警告のしきい値 threshold を受け取り、水・塩分・淡水ごとに蓄積量の変化・各境界の輸送量・収支の残差などを Notebook の Markdown 表に表示します。",
  "(records, threshold)",
  null
 ],
 [
  "plume.column_transport.save_column_diagnostics",
  "function",
  "column_transport",
  468,
  480,
  "出力フォルダーとケース番号、方法別の時系列 histories、イベントの結果 records、設定 metadata を受け取ります。",
  "(output, case_number, histories, records, metadata)",
  null
 ],
 [
  "plume.fr_comparison",
  "module",
  "fr_comparison",
  1,
  563,
  "KINACO のケース出力を共通の時刻でそろえ、海面を z=0 とする固定格子で河口の V と塩分等値線を比較するモジュールです。",
  "",
  ""
 ],
 [
  "plume.fr_comparison.FrComparisonSettings",
  "class",
  "fr_comparison",
  31,
  95,
  "ケースのパスと番号、格子の形状、河口・断面・時刻の選択、計算方法、保存と表示の設定を保持する frozen データクラスです。",
  "",
  ""
 ],
 [
  "plume.fr_comparison.FrComparisonSettings.__post_init__",
  "method",
  "fr_comparison",
  92,
  95,
  "初期化直後の self に対して、case_dirs・case_number_by_label・turbulence_ylims をそれぞれ dict にコピーして MappingProxyType で包みます。",
  "(self)",
  null
 ],
 [
  "plume.fr_comparison.list_files",
  "function",
  "fr_comparison",
  98,
  108,
  "case_dir / variable にある variable. で始まる通常ファイルから、直後の文字が数字で、以降が数字とアンダースコアだけの時刻名を採用します。",
  "(case_dir, variable)",
  null
 ],
 [
  "plume.fr_comparison.align_times",
  "function",
  "fr_comparison",
  111,
  127,
  "ラベル別のファイル辞書 file_maps から時刻集合を作り、共通部分を文字列順に並べ、settings.time_selection を適用したリストを返します。",
  "(settings: FrComparisonSettings, file_maps)",
  null
 ],
 [
  "plume.fr_comparison.open_raw",
  "function",
  "fr_comparison",
  130,
  135,
  "path のファイルを shape と dtype で読み取ります。dtype の省略時は settings.raw_dtype が使われます。",
  "(settings: FrComparisonSettings, path, shape, dtype=None)",
  null
 ],
 [
  "plume.fr_comparison.prepare_folder",
  "function",
  "fr_comparison",
  138,
  142,
  "settings.output_dir / name の下に png・gif・npy・csv の各サブディレクトリを作ります。",
  "(settings: FrComparisonSettings, name)",
  null
 ],
 [
  "plume.fr_comparison.metric_vector",
  "function",
  "fr_comparison",
  145,
  159,
  "case_dir の METRIC_X などをビッグエンディアンの float64 で読み、指定した size の1次元格子係数を返します。ファイルがなければ長さ size の全要素が1の配列を返します。",
  "(settings: FrComparisonSettings, case_dir, axis, size)",
  null
 ],
 [
  "plume.fr_comparison.validate_selection",
  "function",
  "fr_comparison",
  162,
  169,
  "settings の x_index・surface_index・mouth_y が各軸の範囲内にあることを確認します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.load_geometry",
  "function",
  "fr_comparison",
  172,
  216,
  "settings と case_dir の RUNINFO・METRIC_*・TOPOMASK から、各軸の格子幅・境界・中心座標と、表層・断面・河口の水域マスクを辞書で返します。",
  "(settings: FrComparisonSettings, case_dir)",
  null
 ],
 [
  "plume.fr_comparison.save_geometry",
  "function",
  "fr_comparison",
  219,
  222,
  "geo の座標、マスク、格子幅、河口面積を展開して、folder / npy の座標 NPZ に保存します。",
  "(settings: FrComparisonSettings, folder, label, geo)",
  null
 ],
 [
  "plume.fr_comparison.save_metadata",
  "function",
  "fr_comparison",
  225,
  246,
  "settings・paths・stamps から、ケースパス、格子形状、選択した断面と河口、時刻、描画条件などを辞書にします。",
  "(settings: FrComparisonSettings, folder, paths, stamps, extra=None)",
  null
 ],
 [
  "plume.fr_comparison.reduced_gravity",
  "function",
  "fr_comparison",
  249,
  269,
  "settings と必要に応じて case_dir を受け取り、河口 Fr に使う換算重力 g′ と、算出元を表す文字列の組を返します。",
  "(settings: FrComparisonSettings, case_dir=None)",
  null
 ],
 [
  "plume.fr_comparison.mouth_statistics",
  "function",
  "fr_comparison",
  272,
  273,
  "河口断面の V 値 values と、geo の wet_mouth・mouth_area、settings.mouth_average をフルード数計算用の断面集計に渡します。",
  "(settings: FrComparisonSettings, values, geo)",
  null
 ],
 [
  "plume.fr_comparison.draw_comparison",
  "function",
  "fr_comparison",
  276,
  294,
  "results の各ケースから key の時系列を取り、stamps の選択順を横軸とする折れ線図を作ります。reference を渡すと水平の基準線を追加します。",
  "(settings: FrComparisonSettings, folder, results, stamps, key, ylabel, filename, reference=None)",
  null
 ],
 [
  "plume.fr_comparison.MouthComparison",
  "class",
  "fr_comparison",
  297,
  302,
  "河口比較の出力先 folder、ラベル別の時系列辞書 results、時刻リスト stamps、Fr が旧方式の代理指標かどうかを示す is_proxy を受け取る frozen データクラスです。",
  "",
  ""
 ],
 [
  "plume.fr_comparison.collect_mouth",
  "function",
  "fr_comparison",
  305,
  361,
  "settings で選んだケースの V を共通時刻ごとに読み、固定格子の河口断面から符号付き平均 V、参照流量、有効面積比、Fr = |平均 V| / √(g′h) を求めます。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.load_mouth_comparison",
  "function",
  "fr_comparison",
  364,
  378,
  "settings のケース一覧と番号を使って mouth フォルダーの共通時刻 NPY とケース別の河口 NPZ を読み、MouthComparison を返します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.draw_mouth_result",
  "function",
  "fr_comparison",
  381,
  401,
  "settings と保存済み比較 comparison を受け取り、key が mean_V、Q_ref、Fr のどれかに応じて河口平均流速、参照流量、フルード数の図を作ります。",
  "(settings: FrComparisonSettings, comparison: MouthComparison, key)",
  null
 ],
 [
  "plume.fr_comparison.read_salinity_view",
  "function",
  "fr_comparison",
  405,
  415,
  "settings の格子形状で path の S を読み、view が surface なら surface_index の面を、cross なら x_index の断面を float の配列としてコピーします。",
  "(settings: FrComparisonSettings, path, view, geo)",
  null
 ],
 [
  "plume.fr_comparison.compare_salinity",
  "function",
  "fr_comparison",
  418,
  504,
  "settings と view（surface または cross）を受け取り、共通時刻の S から各ケースの塩分等値線を同じ図に重ね、設定に応じて対照ケースも追加します。",
  "(settings: FrComparisonSettings, view)",
  null
 ],
 [
  "plume.fr_comparison.reference_case_dir",
  "function",
  "fr_comparison",
  507,
  508,
  "settings.reference_dir が指定されていれば、チルダを展開した Path を返します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.analyze_layer_froude",
  "function",
  "fr_comparison",
  511,
  523,
  "case_dirs の各ケースを固定参照格子として開き、S・U・V の共通出力時刻に time_selection を適用します。選択時刻が空なら ValueError を送出します。",
  "(case_dirs, case_numbers, time_selection, *, stored_sides, target, mouth_y, river_salinity, ocean_salinity)",
  null
 ],
 [
  "plume.fr_comparison.compare_layer_response",
  "function",
  "fr_comparison",
  526,
  563,
  "case_dirs のうち response_tables に登録されたケースについて、保存済み河口 Fr のピークと、指定イベントの交換量・混合積分・層淡水量変化を表と散布図にします。",
  "(root, case_numbers, case_dirs, response_tables, *, mouth_csv=None, dpi=150, show_figures=True)",
  null
 ],
 [
  "plume.fr_forcing",
  "module",
  "fr_forcing",
  1,
  155,
  "Fr系列の計算開始条件と河口から与える流速を読みます。変動するケースを定常対照と比べる前に、同じ条件から始めたことを確かめます。",
  "",
  ""
 ],
 [
  "plume.fr_forcing._groups",
  "function",
  "fr_forcing",
  12,
  14,
  "設定と項目名を受け取ります。項目が1件ならリストに包み、設定になければ空のリストを返します。",
  "(namelist, name)",
  null
 ],
 [
  "plume.fr_forcing._input",
  "function",
  "fr_forcing",
  17,
  21,
  "設定と変数名を受け取ります。input 欄から変数名を大文字にそろえて照合し、1件だけ見つかった設定を返します。0件や複数件なら ValueError です。",
  "(namelist, variable)",
  null
 ],
 [
  "plume.fr_forcing._filename",
  "function",
  "fr_forcing",
  24,
  30,
  "設定の一まとまりを受け取り、filename にあるファイル名または一様値の指定を文字列で返します。単独の要素が入ったリストも読めます。空や文字列以外は ValueError です。",
  "(group)",
  null
 ],
 [
  "plume.fr_forcing._profile",
  "function",
  "fr_forcing",
  33,
  37,
  "格子設定と名前を受け取ります。例えば '$0.2' なら高さ×横方向の配列を0.2で満たし、名前がファイルならその形で読みます。数に直らない一様値は ValueError です。",
  "(config, filename)",
  null
 ],
 [
  "plume.fr_forcing.south_velocity",
  "function",
  "fr_forcing",
  40,
  59,
  "RUNINFOの格子設定と境界設定を使い、南側の流速を時刻と (z, x) 配列の組で一件ずつ渡します。CONSTANT は0秒だけを渡し、LINEAR は名前の $n に時刻の通し番号を入れます。モード、開始時刻、間隔、枚数が規則に合わなければ ValueError です。",
  "(config, settings, *, stop_seconds=None)",
  null
 ],
 [
  "plume.fr_forcing._initial_signatures",
  "function",
  "fr_forcing",
  62,
  78,
  "格子と初期条件を読み、変数ごとに設定の選択肢と入力の識別情報を辞書にします。同じファイルの内容かは SHA-256 という内容から作る短い識別値で照合でき、重複した変数は ValueError です。",
  "(config, settings)",
  null
 ],
 [
  "plume.fr_forcing.compare_control_forcing",
  "function",
  "fr_forcing",
  81,
  121,
  "変動ケースと定常対照、変動前の比較秒数を受け取り、格子、初期値、境界塩分、変動前の流速が一致するかを確認します。異なるか必要な記録が不足すると ValueError、一致すれば比べた時間や枚数を辞書で返します。",
  "(pulse, control, *, pre_pulse_end_s, atol=1e-07)",
  null
 ],
 [
  "plume.fr_forcing.fr1_mouth_layout",
  "function",
  "fr_forcing",
  124,
  146,
  "格子、基準点、河口の位置・塩分、区切りの距離を受け取り、格子の面に基づく解析範囲を返します。自動検出した河口が南側の面に乗らない場合や、沖合の距離が正の有限値でなければ ValueError です。",
  "(dataset, *, origin_m, mouth_y, river_salinity, bounds_m=None, x_cuts_m=(), y_cuts_m=(), offshore_distances_m=(), river_x_m=None)",
  null
 ],
 [
  "plume.fr_forcing.check_depth_face",
  "function",
  "fr_forcing",
  149,
  155,
  "高さの境目と分けたい水深を受け取ります。水深の位置が格子の境目ではなくセルの途中なら、厚さで分けることを警告します。値は返さないので、戻り値は None です。",
  "(z_edges, depth_m)",
  null
 ],
 [
  "plume.fr_paths",
  "module",
  "fr_paths",
  1,
  182,
  "Fr・Fr_1・Fr_2 のデータ、各ケース、解析結果の場所を組み立てます。ケース3の図なら、例えば figure.png から figure_3.png を作れます。",
  "",
  ""
 ],
 [
  "plume.fr_paths._has_case",
  "function",
  "fr_paths",
  12,
  15,
  "系列フォルダーの Path を受け取ります。1〜8と const を順に調べ、どれかの下に RUNINFO があれば True を返します。",
  "(series_dir: Path)",
  "bool"
 ],
 [
  "plume.fr_paths._default_fr_dir",
  "function",
  "fr_paths",
  18,
  21,
  "引数を受け取らず、同梱ファイルの fr_dir の設定を読み、~ を展開した絶対パスを返します。設定項目がないと KeyError、ファイルが読めなければファイル読み込みエラーです。",
  "()",
  "Path"
 ],
 [
  "plume.fr_paths.resolve_fr_dir",
  "function",
  "fr_paths",
  24,
  72,
  "系列のパスや Fr_2 などの系列名を受け取り、RUNINFO のあるケースを含むフォルダーの Path を返します。未知の系列名は ValueError、指定や探索の結果が見つからない場合は FileNotFoundError です。",
  "(fr_dir: str | Path | None=None, *, series: str | None=None)",
  "Path"
 ],
 [
  "plume.fr_paths.resolve_control_dir",
  "function",
  "fr_paths",
  75,
  81,
  "系列のパスから一定条件の対照ケースの場所を求めます。Fr_1 と Fr_2、または系列内に const があるときは const の Path を返し、それ以外は系列の隣の exp23 の Path を返します。",
  "(fr_dir: str | Path)",
  "Path"
 ],
 [
  "plume.fr_paths._case_id",
  "function",
  "fr_paths",
  84,
  90,
  "ケース番号か文字列を受け取って文字列にし、0 と const は文字列 '0' にそろえます。1〜8、0、const 以外は ValueError です。",
  "(case_number: int | str)",
  "str"
 ],
 [
  "plume.fr_paths.resolve_case_dir",
  "function",
  "fr_paths",
  93,
  110,
  "系列とケース番号を受け取り、RUNINFO のあるケースの Path を返します。番号を省くと作業場所からケースを推定し、当てはまらなければ1を使います。選んだケースに RUNINFO がなければ FileNotFoundError です。",
  "(fr_dir: str | Path | None=None, case_number: int | str | None=None, *, series: str | None=None)",
  "Path"
 ],
 [
  "plume.fr_paths.resolve_case_selection",
  "function",
  "fr_paths",
  113,
  138,
  "系列、一つの番号または番号の集まりを受け取ります。番号を整数のキー、場所を Path の値にした辞書を番号順に返し、空の選択や重複なら ValueError、指定の対照に RUNINFO がなければ FileNotFoundError です。",
  "(fr_dir: str | Path, case_number: int | str | None=None, case_numbers=None, *, control_dir: str | Path | None=None)",
  "dict[int, Path]"
 ],
 [
  "plume.fr_paths.comparison_case_tag",
  "function",
  "fr_paths",
  141,
  146,
  "ケース番号を並べた値を受け取ります。例えば [3, 1, 3] は重複を消して '1-3' を返し、空の入力と範囲外の番号は ValueError です。",
  "(case_numbers)",
  "str"
 ],
 [
  "plume.fr_paths.result_path",
  "function",
  "fr_paths",
  149,
  154,
  "元の場所とケース番号または比較用の番号列を受け取ります。例えば ('plot.png', '3-1') から Path('plot_1-3.png') を返します。番号が規則に合わない場合は ValueError です。",
  "(path: str | Path, case_number: int | str)",
  "Path"
 ],
 [
  "plume.fr_paths.existing_result_path",
  "function",
  "fr_paths",
  157,
  161,
  "元の場所とケース番号を受け取ります。番号付きのファイルがなく既存の旧名があると旧名の Path、それ以外では番号付きの Path を返します。",
  "(path: str | Path, case_number: int | str)",
  "Path"
 ],
 [
  "plume.fr_paths.analysis_result_dir",
  "function",
  "fr_paths",
  164,
  169,
  "起点のフォルダー、解析名、条件名を受け取って、起点の下の analysis_results/解析名/条件名 を返します。解析名・条件名に親フォルダーを指す '..' や階層を含む指定を渡すと ValueError です。",
  "(root: str | Path, analysis: str, condition: str)",
  "Path"
 ],
 [
  "plume.fr_paths.analysis_result_path",
  "function",
  "fr_paths",
  172,
  182,
  "条件のフォルダー、拡張子付きの単一のファイル名、ケース番号を受け取ります。拡張子ごとの下位フォルダーを作り、ケース番号を付けた Path を返します。不正なファイル名や番号は ValueError です。",
  "(condition_dir: str | Path, filename: str | Path, case_number: int | str)",
  "Path"
 ],
 [
  "plume.freshwater_events",
  "module",
  "freshwater_events",
  1,
  143,
  "一定範囲の淡水量と、そこを出入りした流量を時系列でまとめます。ケースごとの収支と、定常対照を引いた差を求める処理があります。",
  "",
  ""
 ],
 [
  "plume.freshwater_events._history",
  "function",
  "freshwater_events",
  10,
  17,
  "秒と観測値を含む行の並びを受け取ります。行はリスト、秒は数値配列にそろえて返し、行が空または秒が有限で厳密な昇順でなければ ValueError です。",
  "(rows)",
  null
 ],
 [
  "plume.freshwater_events._cumulative_budgets",
  "function",
  "freshwater_events",
  20,
  81,
  "時刻順の行、秒、最大間隔、追加の流量名を受け取り、各時刻までの流入出量と残差を辞書のリストで返します。最大間隔が正の有限値でないか、追加名が既存名などと重複すると ValueError です。欠けた流量を含む積分は NaN になります。",
  "(rows, seconds, max_gap_seconds, extra_rates)",
  null
 ],
 [
  "plume.freshwater_events.cumulative_budget",
  "function",
  "freshwater_events",
  84,
  101,
  "出力時刻ごとの淡水量と流入出の流量を受け取ります。最初の時刻から、出入りした量、値が得られた時間の割合、収支の残りを1時刻ずつ返します。時刻が有限な昇順でない、行がない、最大間隔が正の有限値でない場合は ValueError です。",
  "(rows, max_gap_seconds, *, extra_rates=())",
  null
 ],
 [
  "plume.freshwater_events.event_budget",
  "function",
  "freshwater_events",
  104,
  115,
  "淡水の時系列と、開始・終了の秒、許容する記録間隔を受け取ります。指定の両端を含む期間だけで積分し、最後の収支を一つ返します。開始・終了の順が逆か、どちらかの秒が実際に記録されていなければ ValueError です。",
  "(rows, start_seconds, end_seconds, max_gap_seconds, *, extra_rates=())",
  null
 ],
 [
  "plume.freshwater_events.control_difference",
  "function",
  "freshwater_events",
  118,
  143,
  "同じ期間の変動ケースと定常対照の結果を引き算し、流入・流出・貯留変化の差を辞書で返します。河川からの追加流入量がしきい値を超えれば、その量を分母にした割合も返します。二つの期間が異なるか、しきい値が有限な0以上でなければ ValueError です。",
  "(pulse, control, *, min_extra_inflow_m3, extra_rates=())",
  null
 ],
 [
  "plume.freshwater_flux",
  "module",
  "freshwater_flux",
  1,
  229,
  "モデルの格子面ごとに、流速・塩分・面積、または面を通る水と塩分の輸送量から淡水相当の輸送率を求めます。",
  "",
  ""
 ],
 [
  "plume.freshwater_flux._real_array",
  "function",
  "freshwater_flux",
  17,
  21,
  "入力値 value を配列にし、指定した shape と一致する数値配列か確かめます。",
  "(value, name, shape)",
  null
 ],
 [
  "plume.freshwater_flux._face_geometry",
  "function",
  "freshwater_flux",
  24,
  32,
  "面の湿りを表す wet と面積 area を受け取り、両方の形が shape と一致するか確かめます。",
  "(wet, area, shape)",
  null
 ],
 [
  "plume.freshwater_flux._positive_reference",
  "function",
  "freshwater_flux",
  35,
  39,
  "淡水相当量の基準にする塩分 s_ref を一つ受け取ります。",
  "(s_ref)",
  null
 ],
 [
  "plume.freshwater_flux._finish_flux",
  "function",
  "freshwater_flux",
  42,
  45,
  "湿った面の位置を表す wet と、その位置だけの輸送率 wet_flux を受け取ります。",
  "(wet, wet_flux)",
  null
 ],
 [
  "plume.freshwater_flux.freshwater_face_flux",
  "function",
  "freshwater_flux",
  48,
  94,
  "基準塩分 s_ref、各面の wet と area、および輸送の入力を受け取り、各面の符号付き淡水相当輸送率を m³/s で返します。",
  "(*, s_ref: float, wet: NDArray[np.bool_], area: NDArray, velocity: NDArray | None=None, salinity: NDArray | None=None, salt_diffusion: NDArray | None=None, water_transport: NDArray | None=None, salt_transport: NDArray | None=None)",
  "NDArray[np.float64]"
 ],
 [
  "plume.freshwater_flux.HorizontalFaceFluxes",
  "class",
  "freshwater_flux",
  97,
  114,
  "東向きを正とする flux_x、北向きを正とする flux_y と、それぞれの湿った面の位置・面積をまとめるデータクラスです。",
  "",
  ""
 ],
 [
  "plume.freshwater_flux._required",
  "function",
  "freshwater_flux",
  117,
  120,
  "面データの辞書などを data として受け取り、指定した key の値を返します。",
  "(data, key)",
  null
 ],
 [
  "plume.freshwater_flux._bounds_array",
  "function",
  "freshwater_flux",
  123,
  130,
  "範囲を表す value を受け取り、4 個の整数 x0、x1、y0、y1 をタプルで返します。",
  "(value, name)",
  null
 ],
 [
  "plume.freshwater_flux._vertical_components",
  "function",
  "freshwater_flux",
  133,
  157,
  "指定深さにある面の流速・塩分・拡散・面積などを data から読み、移流と拡散の淡水相当輸送率を上向き正で辞書に返します。",
  "(data, shape, s_ref, depth_m)",
  null
 ],
 [
  "plume.freshwater_flux.verified_face_fluxes",
  "function",
  "freshwater_flux",
  160,
  212,
  "位置を確認済みの面データ、対象範囲 bounds、鉛直層数 nz、基準塩分 s_ref を受け取り、水平方向の面輸送率をまとめた HorizontalFaceFluxes を返します。",
  "(data: Mapping[str, NDArray], *, bounds: tuple[int, int, int, int], nz: int, s_ref: float, depth_m: float | None=None)",
  "HorizontalFaceFluxes"
 ],
 [
  "plume.freshwater_flux.load_verified_face_fluxes",
  "function",
  "freshwater_flux",
  215,
  229,
  "確認済みの面データを保存した NPZ の path と、対象範囲・層数・基準塩分を受け取ります。",
  "(path: str | Path, *, bounds: tuple[int, int, int, int], nz: int, s_ref: float, depth_m: float | None=None)",
  "HorizontalFaceFluxes"
 ],
 [
  "plume.freshwater_storage",
  "module",
  "freshwater_storage",
  1,
  196,
  "呼び出し側が与える体積と格子の高さを使い、塩分から淡水相当の体積を計算します。",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.Storage",
  "class",
  "freshwater_storage",
  9,
  18,
  "一つの範囲を積分した水の体積、塩分量、淡水相当量と、そのうち負に寄与した淡水相当量を保持します。",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.SalinityBand",
  "class",
  "freshwater_storage",
  21,
  29,
  "一つの塩分帯の下限 lower_psu、上限 upper_psu、表示ラベル、水の体積、符号付きの淡水相当量を保持します。",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.FreshwaterStorage",
  "class",
  "freshwater_storage",
  32,
  41,
  "全水柱の集計 total と、各塩分帯の集計 salinity_bands をまとめます。",
  "",
  ""
 ],
 [
  "plume.freshwater_storage._broadcast",
  "function",
  "freshwater_storage",
  44,
  48,
  "体積や面積の値 values を浮動小数点の配列に変え、指定の shape にブロードキャストします。",
  "(values, shape, name)",
  null
 ],
 [
  "plume.freshwater_storage._summarize",
  "function",
  "freshwater_storage",
  51,
  64,
  "塩分 salt、淡水相当の割合 fraction、対象体積 volume、有効な塩分を示す valid を受け取り、積分結果を Storage にまとめます。",
  "(salt, fraction, volume, valid)",
  null
 ],
 [
  "plume.freshwater_storage._vertical_edges",
  "function",
  "freshwater_storage",
  67,
  79,
  "セルの上下の境界 z_edges と湿りを表す wet を受け取り、各セルの下端 bottom と上端 top を返します。",
  "(z_edges, wet)",
  null
 ],
 [
  "plume.freshwater_storage._depth_volumes",
  "function",
  "freshwater_storage",
  82,
  90,
  "各セルの体積と上下端から、固定面 z = -depth_m の上下に入る体積を二つの配列で返します。",
  "(volume, wet, bottom, top, depth_m)",
  null
 ],
 [
  "plume.freshwater_storage._band_label",
  "function",
  "freshwater_storage",
  93,
  100,
  "塩分帯の下限 low と上限 high から、表示用の文字列を返します。",
  "(low, high)",
  null
 ],
 [
  "plume.freshwater_storage._salinity_bands",
  "function",
  "freshwater_storage",
  103,
  121,
  "塩分の区切り cuts と、各セルの塩分・淡水相当割合・体積・有効性を受け取り、帯別の SalinityBand をタプルで返します。",
  "(cuts, salt, fraction, volume, wet, valid)",
  null
 ],
 [
  "plume.freshwater_storage._thickness_map",
  "function",
  "freshwater_storage",
  124,
  133,
  "各セルの体積と淡水相当割合を掛けて列ごとに合計し、水平面積 column_area で割った (y, x) の厚さを返します。",
  "(fraction, volume, wet, valid, column_area)",
  null
 ],
 [
  "plume.freshwater_storage.freshwater_storage",
  "function",
  "freshwater_storage",
  136,
  196,
  "一時刻の塩分 salt、湿りを表す wet、セル体積と上下の境界、基準塩分 s_ref を受け取り、FreshwaterStorage を返します。",
  "(salt, wet, cell_volume, s_ref, *, z_edges, depth_m=None, salinity_edges=(32.0,), column_area=None)",
  null
 ],
 [
  "plume.freshwater_transport",
  "module",
  "freshwater_transport",
  1,
  250,
  "Fr の決められた領域で、塩分場と確認済みの格子面データを使って淡水相当量を診断します。",
  "",
  ""
 ],
 [
  "plume.freshwater_transport.Layout",
  "class",
  "freshwater_transport",
  11,
  20,
  "解析する範囲の絶対格子番号 bounds、x・y 方向の面座標 [m]、領域内で数えた区画の境界番号を保持します。",
  "",
  ""
 ],
 [
  "plume.freshwater_transport.physical_layout",
  "function",
  "freshwater_transport",
  23,
  66,
  "水平格子の形 shape_yx、格子幅 dx と dy、原点、領域の境界・内部断面・河口の座標を受け取り、対応する格子番号を Layout にまとめます。",
  "(shape_yx, dx, dy, *, origin_m=(0.0, 0.0), bounds_m=None, x_cuts_m=(), y_cuts_m=(), river_x_m=None)",
  null
 ],
 [
  "plume.freshwater_transport._sum",
  "function",
  "freshwater_transport",
  69,
  70,
  "values の要素がすべて有限なら、float64 で合計して Python の float を返します。",
  "(values)",
  null
 ],
 [
  "plume.freshwater_transport._transport_sum",
  "function",
  "freshwater_transport",
  73,
  77,
  "面ごとの輸送率 values、面積 area、湿りを表す wet から、輸送率の合計、湿った面積の合計、有効な面積の割合を返します。",
  "(values, area, wet)",
  null
 ],
 [
  "plume.freshwater_transport._outer_faces",
  "function",
  "freshwater_transport",
  80,
  81,
  "東向き正の fx と北向き正の fy から、領域の最も外側の西・東・南・北の面を返します。",
  "(fx, fy)",
  null
 ],
 [
  "plume.freshwater_transport._outflow",
  "function",
  "freshwater_transport",
  84,
  85,
  "X・Y の格子面の輸送率 fx と fy を受け取り、4 辺を外向き正にそろえた輸送率の合計を返します。",
  "(fx, fy)",
  null
 ],
 [
  "plume.freshwater_transport._zone_rates",
  "function",
  "freshwater_transport",
  88,
  102,
  "各区画の外向き輸送率と、区画同士を分ける断面の軸正方向の通過率を計算して、渡された辞書 row に追加します。",
  "(row, x_flux, y_flux, layout)",
  null
 ],
 [
  "plume.freshwater_transport._upper_flux",
  "function",
  "freshwater_transport",
  105,
  113,
  "各面の総輸送率 total、固定深さより上にある割合 fraction、面の湿りを表す wet を受け取り、上下それぞれの輸送率配列を返します。",
  "(total, fraction, wet)",
  null
 ],
 [
  "plume.freshwater_transport._record_transport",
  "function",
  "freshwater_transport",
  116,
  159,
  "配置を確認済みの各面の輸送率と領域の設定を受け取り、四方の外向き輸送・湿った面積・有効面積の割合を row に追加します。",
  "(row, faces, layout, auxiliary, depth_m)",
  null
 ],
 [
  "plume.freshwater_transport.diagnose_snapshot",
  "function",
  "freshwater_transport",
  162,
  250,
  "一時刻の塩分と湿ったセル、格子・領域・基準塩分を受け取り、診断値の辞書 row と淡水相当厚さ thickness の (y, x) 配列を返します。",
  "(salt, wet, reference_z_edges, column_area, layout, s_ref, *, geometry_basis='reference', surface_mode='unknown', auxiliary=None, depth_m=None, salinity_edges=(32.0,))",
  null
 ],
 [
  "plume.froude",
  "module",
  "froude",
  1,
  308,
  "河口の流速から求めるフルード数と、基準格子上で塩分から判定した表層プルームのフルード数を扱う。",
  "",
  ""
 ],
 [
  "plume.froude.linear_eos",
  "function",
  "froude",
  11,
  22,
  "RUNINFO の parameters を読み、eq_of_state が 1 のときに線形状態方程式の塩分係数と重力加速度を辞書で返す。",
  "(runinfo)",
  null
 ],
 [
  "plume.froude.reduced_gravity",
  "function",
  "froude",
  25,
  30,
  "線形状態方程式の係数を入れた辞書と海水・河川水の塩分を受け取り、重力加速度 × 塩分係数 × 塩分差を m/s² で返す。",
  "(eos, ocean_salinity, river_salinity)",
  null
 ],
 [
  "plume.froude.salinity_ratio_gravity",
  "function",
  "froude",
  39,
  49,
  "海水塩分、河川水塩分、重力加速度を受け取り、河口フルード数に使う換算重力を m/s² で返す。既定値では約 4.2043 m/s² になる。",
  "(ocean_salinity=35.0, river_salinity=20.0, gravity=SALINITY_RATIO_GRAVITY)",
  null
 ],
 [
  "plume.froude.mouth_statistics",
  "function",
  "froude",
  52,
  72,
  "河口の流速、海域マスク、セル面積を受け取り、符号付き平均流速、流量、有限な流速が得られた面積の割合をタプルで返す。",
  "(values, wet, area, *, average='area')",
  null
 ],
 [
  "plume.froude.centered_velocity",
  "function",
  "froude",
  75,
  81,
  "格子面上の流速配列と海域マスクを受け取り、指定軸に沿って各格子中心を挟む 2 面の平均を返す。",
  "(compact, wet, axis, stored_side, *, open_lower=False, open_upper=False)",
  null
 ],
 [
  "plume.froude.layer_froude",
  "function",
  "froude",
  84,
  106,
  "塩分、海域マスク、格子中心の水平流速 U・V、鉛直格子境界、海水塩分から、プルームの底面・厚さ・層平均塩分・流速の大きさ・フルード数などの水平分布を辞書で返す。",
  "(salt, wet, u, v, z_edges, ocean_salinity, *, target=32.0)",
  null
 ],
 [
  "plume.froude.supercritical_footprint",
  "function",
  "froude",
  109,
  118,
  "水平分布のフルード数、列分類、格子間隔、河口の位置から、Fr > 1 の面積、該当セル中心の河口からの最大距離、判定できなかった面積を返す。",
  "(froude, state, dx, dy, mouth_xy)",
  null
 ],
 [
  "plume.froude.layer_froude_output_dir",
  "function",
  "froude",
  121,
  125,
  "ケースのディレクトリとプルーム底面を判定する目標塩分を受け取る。",
  "(case_dir, target)",
  null
 ],
 [
  "plume.froude.load_layer_froude_snapshot",
  "function",
  "froude",
  128,
  139,
  "ケース、目標塩分、出力時刻 stamp から保存済みの層フルード数の NPZ を探し、プルーム底面の b_m と froude を辞書で返す。",
  "(case_dir, case_number, target, stamp)",
  null
 ],
 [
  "plume.froude.write_layer_froude_case",
  "function",
  "froude",
  142,
  185,
  "参照格子のデータセットと出力時刻の列、ケース番号、U・V の保存方向、河口や塩分の設定を受け取る。",
  "(dataset, stamps, case_number, *, stored_sides, target, mouth_y, river_salinity, ocean_salinity)",
  null
 ],
 [
  "plume.froude.response_row",
  "function",
  "froude",
  188,
  217,
  "指定したイベント名を基に、イベント表、層の淡水量の時系列、混合の時系列を読み込み、ケースの応答を表す辞書を返す。",
  "(number, mouth_peak, legacy_peak, layer_history, layer_events, mixing_history, event)",
  null
 ],
 [
  "plume.froude.finite_mouth_fr_peak",
  "function",
  "froude",
  220,
  224,
  "河口フルード数の値を浮動小数点配列に変換し、有限なサンプルだけから最大値を返す。",
  "(values)",
  null
 ],
 [
  "plume.froude._mouth_csv_values",
  "function",
  "froude",
  227,
  260,
  "河口比較 CSV のパスを受け取り、物理的なフルード数の値をケース番号ごとに並べた辞書を返す。",
  "(path)",
  null
 ],
 [
  "plume.froude.load_mouth_fr_peaks",
  "function",
  "froude",
  263,
  308,
  "系列ディレクトリと対象ケース番号を受け取り、有限な物理的河口フルード数の最大値をケース別の辞書にまとめ、採用したファイルの絶対パスとともに返す。",
  "(series_dir, case_numbers, *, path=None)",
  null
 ],
 [
  "plume.interface_band",
  "module",
  "interface_band",
  1,
  590,
  "指定した断面と時刻の塩分を調べ、閾値（通常は32 psu）に最も近いセルを可視化します。",
  "",
  ""
 ],
 [
  "plume.interface_band.nearest_salinity_cells",
  "function",
  "interface_band",
  14,
  31,
  "二次元の塩分断面 salt と有限な閾値 threshold を受け取り、各 y 列で閾値との差が最も小さいセルを最大1個選びます。",
  "(salt, threshold)",
  null
 ],
 [
  "plume.interface_band.sum_selected_band",
  "function",
  "interface_band",
  34,
  45,
  "値の配列 values と同形状の選択マスク selected、0以上の整数の半幅 width を受け取り、選択セルの上下を含む帯を列ごとに作ります。",
  "(values, selected, width)",
  null
 ],
 [
  "plume.interface_band.nearest_center_band_sum",
  "function",
  "interface_band",
  48,
  53,
  "セル中心の塩分 salt と同形状の変数 values、閾値 threshold、帯の半幅 width を受け取ります。",
  "(salt, values, threshold, width)",
  null
 ],
 [
  "plume.interface_band.nearest_flux_band_sum",
  "function",
  "interface_band",
  56,
  70,
  "塩分断面 salt、鉛直塩分フラックス flux、閾値 threshold、半幅 width、および下から上に昇順の塩分セル中心座標 z_center を受け取ります。",
  "(salt, flux, threshold, width, z_center)",
  null
 ],
 [
  "plume.interface_band.interface_band_sum",
  "function",
  "interface_band",
  73,
  99,
  "二次元の塩分断面 salt、隣接する中心の間にあるフラックス flux、閾値 threshold、非負の整数半幅 width を受け取ります。",
  "(salt, flux, threshold, width)",
  null
 ],
 [
  "plume.interface_band.profile_paths",
  "function",
  "interface_band",
  102,
  113,
  "解析設定 settings とケースのディレクトリ case_dir を受け取ります。",
  "(settings: FrComparisonSettings, case_dir)",
  null
 ],
 [
  "plume.interface_band.profile_plot_limits",
  "function",
  "interface_band",
  116,
  165,
  "各ケースの格子境界と時刻別プロファイルを含む records、表示に使う格子数 y_max_grid、縦軸の手動範囲 manual_ylim、軸の種類 scale を受け取ります。",
  "(records, y_max_grid, manual_ylim, scale='log')",
  null
 ],
 [
  "plume.interface_band.plot_interface_profile",
  "function",
  "interface_band",
  168,
  193,
  "設定、セル中心 y と幅 widths、列ごとの合計 summed、ケース名・時刻・処理番号、保存先、両軸の表示範囲を受け取ります。",
  "(settings: FrComparisonSettings, y, widths, summed, label, stamp, step, frame_path, xlim, ylim, quantity='Flux', ylabel=None, scale='log')",
  null
 ],
 [
  "plume.interface_band.save_interface_gif",
  "function",
  "interface_band",
  196,
  232,
  "設定とフレームディレクトリ、GIF の保存先、時刻の並び stamps、fps、ケース番号を受け取ります。",
  "(settings: FrComparisonSettings, frame_dir, gif_path, stamps, fps, *, case_number, frame_prefix=None)",
  null
 ],
 [
  "plume.interface_band.collect_interface_flux",
  "function",
  "interface_band",
  235,
  297,
  "設定、ケースラベル、ケースディレクトリから、既存の鉛直塩分フラックスと塩分断面を選択時刻ごとに読み込みます。",
  "(settings: FrComparisonSettings, label, case_dir)",
  null
 ],
 [
  "plume.interface_band.save_interface_flux",
  "function",
  "interface_band",
  300,
  339,
  "設定と1ケースの集計辞書 record、共通の横軸・縦軸範囲を受け取ります。",
  "(settings: FrComparisonSettings, record, xlim, ylim)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_flux",
  "function",
  "interface_band",
  342,
  346,
  "設定の case_dirs にある各ケースの鉛直塩分フラックスを集計します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.center_interface_band_sum",
  "function",
  "interface_band",
  349,
  368,
  "同じ二次元形状の塩分 salt と変数 values、閾値 threshold、非負の整数半幅 width、境界の上側または下側を指定する anchor を受け取ります。",
  "(salt, values, threshold, width, anchor)",
  null
 ],
 [
  "plume.interface_band.interface_turbulence_variables",
  "function",
  "interface_band",
  371,
  379,
  "設定から乱流解析変数の並びを取得し、元の順序でタプルを返します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.collect_interface_turbulence",
  "function",
  "interface_band",
  382,
  410,
  "設定、ケースラベル、ケースディレクトリ、乱流変数名を受け取り、塩分と変数の共通時刻と同じマスク付き断面を使って、閾値に最も近いセルの周囲を合計します。",
  "(settings: FrComparisonSettings, label, case_dir, variable)",
  null
 ],
 [
  "plume.interface_band.save_interface_turbulence",
  "function",
  "interface_band",
  413,
  440,
  "設定、1ケースの集計辞書、乱流変数名、共通の両軸範囲を受け取ります。",
  "(settings: FrComparisonSettings, record, variable, xlim, ylim)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_turbulence",
  "function",
  "interface_band",
  443,
  449,
  "設定から検証済みの乱流変数を順に取り出し、変数ごとに全ケースの帯の合計を計算します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.plot_interface_check",
  "function",
  "interface_band",
  452,
  483,
  "設定、二次元の塩分、選択マスク、断面格子、ケース名、時刻、画像の保存先を受け取ります。",
  "(settings: FrComparisonSettings, salt, interface, geo, label, stamp, frame_path)",
  null
 ],
 [
  "plume.interface_band.check_case_interface",
  "function",
  "interface_band",
  486,
  530,
  "設定、ケースラベル、ケースディレクトリを受け取り、選択された塩分断面を時刻順に確認します。",
  "(settings: FrComparisonSettings, label, case_dir)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_check",
  "function",
  "interface_band",
  533,
  536,
  "設定 settings の case_dirs から、ケースラベルとディレクトリを登録順に取り出します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.run_interface_batch",
  "function",
  "interface_band",
  539,
  568,
  "一つの設定から、境界確認、塩分フラックス、乱流変数のうち有効な解析をケース順に進めます。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.collect_flux_cases",
  "function",
  "interface_band",
  570,
  572,
  "設定 settings のケース一覧を順にたどり、各ケースで鉛直塩分フラックスの帯合計を計算します。",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.draw_flux_cases",
  "function",
  "interface_band",
  575,
  578,
  "設定と、集計済みのフラックスプロファイルを持つケース辞書の並び records を受け取ります。",
  "(settings: FrComparisonSettings, records)",
  null
 ],
 [
  "plume.interface_band.collect_turbulence_cases",
  "function",
  "interface_band",
  581,
  584,
  "設定と1種類の変数名 variable を受け取り、全ケースで塩分に基づく帯の合計を順に計算します。",
  "(settings: FrComparisonSettings, variable)",
  null
 ],
 [
  "plume.interface_band.draw_turbulence_cases",
  "function",
  "interface_band",
  587,
  590,
  "設定、乱流の帯合計を計算済みのケース記録、変数名を受け取ります。",
  "(settings: FrComparisonSettings, records, variable)",
  null
 ],
 [
  "plume.kinaco_io",
  "module",
  "kinaco_io",
  1,
  58,
  "KINACOが保存した数値だけのファイルから、配列を読みます。陸地のセルと読み取れない水中の値を扱う方法もまとめています。",
  "",
  ""
 ],
 [
  "plume.kinaco_io.map_raw_array",
  "function",
  "kinaco_io",
  11,
  20,
  "ファイルの場所、配列の形、1個の値の記録形式を受け取ります。例えば形が (2, 3) で1個4バイトなら、ファイルが24バイトであることを確かめてから、読み取り専用のメモリマップを返します。形が空、各方向の個数が0以下、またはバイト数が不一致なら ValueError です。",
  "(path: str | Path, shape: tuple[int, ...], dtype: str)",
  "np.memmap"
 ],
 [
  "plume.kinaco_io.mask_values",
  "function",
  "kinaco_io",
  23,
  29,
  "数値の配列と、セルが海水なら True の配列を受け取ります。元の値をコピーし、陸地と有限でない値を NaN（値を利用できない印）に置き換えて返します。2つの配列の形が違うと ValueError です。",
  "(values: NDArray[np.floating], wet: NDArray[np.bool_])",
  "NDArray[np.floating]"
 ],
 [
  "plume.kinaco_io.read_surface_salinity",
  "function",
  "kinaco_io",
  32,
  58,
  "ケースのフォルダー、ファイル名に入る時刻、(z, y, x) の形を受け取り、選んだ高さの (y, x) の塩分と海水の位置を返します。高さの指定を省くと最後の層です。時刻に数字・アンダースコア以外が混じるか、層番号が範囲外なら ValueError です。",
  "(case_dir: str | Path, stamp: str, *, shape_zyx: tuple[int, int, int], layer: int | None=None)",
  "tuple[NDArray[np.float64], NDArray[np.bool_]]"
 ],
 [
  "plume.mouth_calibration",
  "module",
  "mouth_calibration",
  1,
  158,
  "Fr_2 の入力条件を決めるために、Fr と Fr_1 の出力から河口のフルード数 Fr の最大値を求め、入力流速の最大値との対応を直線で近似します。",
  "",
  ""
 ],
 [
  "plume.mouth_calibration.inlet_grid",
  "function",
  "mouth_calibration",
  15,
  27,
  "データセットと南側の流速入力ファイル名を受け取り、(z, x) 形の基準流速・水中で正の流速がある場所のマスク・面積配列を返します。",
  "(dataset, filename='V_SOUTH')",
  null
 ],
 [
  "plume.mouth_calibration.mouth_history",
  "function",
  "mouth_calibration",
  30,
  68,
  "データセット、河口の面を選ぶ north_face_y、換算重力 g_prime、平常時の集計を終える秒数などを受け取ります。",
  "(dataset, *, north_face_y=19, g_prime=None, background_end_seconds=8 * 3600, ocean_salinity=35.0, river_salinity=20.0, gravity=9.81)",
  null
 ],
 [
  "plume.mouth_calibration.fit_amplitudes",
  "function",
  "mouth_calibration",
  71,
  80,
  "各ケースの入力最大流速 inlet_peak_m_s と河口の最大 Fr を入れた行を受け取り、最小二乗法で直線を当てはめて傾きと切片を返します。",
  "(rows)",
  null
 ],
 [
  "plume.mouth_calibration.estimate_amplitude",
  "function",
  "mouth_calibration",
  83,
  91,
  "目標の Fr、基準流速、近似直線の傾きと切片を受け取り、必要な最大流速が基準の何倍かを求めてから1を引き、その増分を返します。",
  "(target_fr, base_speed, fit)",
  null
 ],
 [
  "plume.mouth_calibration._write_csv",
  "function",
  "mouth_calibration",
  94,
  98,
  "保存先の Path と各行を表す辞書の列を受け取ります。",
  "(path, rows)",
  null
 ],
 [
  "plume.mouth_calibration.main",
  "function",
  "mouth_calibration",
  101,
  154,
  "コマンドラインで Fr と Fr_1 がある親フォルダー、新しい出力フォルダー、モデルのバージョンなどを受け取り、2系列のケース1〜8を処理します。",
  "()",
  null
 ],
 [
  "plume.particles",
  "module",
  "particles",
  1,
  463,
  "KINACO の PARTICLES 出力から粒子の位置と観測値を読み、同じ時刻に放流した粒子をグループにまとめて追跡する。",
  "",
  ""
 ],
 [
  "plume.particles.ParticleSnapshot",
  "class",
  "particles",
  24,
  32,
  "一時刻の粒子データを保持する、フィールドの再代入を禁止したデータクラス。",
  "",
  ""
 ],
 [
  "plume.particles.read_snapshot",
  "function",
  "particles",
  35,
  58,
  "生の PARTICLES ファイル、格子形状 (z, y, x)、水平格子間隔、鉛直格子境界を受け取り、ParticleSnapshot を返す。",
  "(path, *, shape_zyx, dx, dy, z_interfaces)",
  null
 ],
 [
  "plume.particles.assign_release",
  "function",
  "particles",
  61,
  78,
  "出力時刻から各粒子の経過秒 AGE を引き、許容秒差以内で最も近い放流時刻を 1 始まりの番号で返す。",
  "(snapshot_seconds, age_s, release_seconds, tolerance_s)",
  null
 ],
 [
  "plume.particles._category_counts",
  "function",
  "particles",
  81,
  94,
  "粒子入力 CSV の 5 列目を分類コードの整数として読み、コードごとの件数を Counter で返す。",
  "(path)",
  null
 ],
 [
  "plume.particles._particle_groups",
  "function",
  "particles",
  97,
  99,
  "ネームリストから指定名の設定グループを取り出し、リストで返す。",
  "(namelist, name)",
  null
 ],
 [
  "plume.particles.release_schedule",
  "function",
  "particles",
  102,
  126,
  "RUNINFO の粒子入力設定とケース情報から、モデル開始からの放流時刻と、各時刻の分類コード別粒子数を対応させて返す。",
  "(namelist, config)",
  null
 ],
 [
  "plume.particles._snapshots",
  "function",
  "particles",
  129,
  143,
  "ケースの出力ディレクトリとその下の PARTICLES ディレクトリを調べ、出力時刻をモデル開始からの秒に直したキーとファイルパスの辞書を返す。",
  "(config)",
  null
 ],
 [
  "plume.particles.GraveEvent",
  "class",
  "particles",
  146,
  153,
  "GRAVE に記録された粒子イベント 1 件について、フィールドの再代入を禁止したデータクラス。",
  "",
  ""
 ],
 [
  "plume.particles.read_grave_events",
  "function",
  "particles",
  156,
  162,
  "GRAVE ファイルのパスを、呼び出し側が用意した検証済みのデコーダーに渡す。",
  "(path, verified_decoder)",
  null
 ],
 [
  "plume.particles.read_grave_csv",
  "function",
  "particles",
  165,
  174,
  "検証済みの GRAVE 読み取り処理で整形した CSV を受け取り、各行を GraveEvent として順に生成する。",
  "(path)",
  null
 ],
 [
  "plume.particles.exit_boundary",
  "function",
  "particles",
  177,
  190,
  "GRAVE イベントの水平格子座標と開放境界の設定を受け取り、指定の許容差で一致する開放面が一つなら north、east、south、west のいずれかを返す。",
  "(event, config, *, tolerance_grid=0.0001)",
  null
 ],
 [
  "plume.particles._grave_cohorts",
  "function",
  "particles",
  193,
  207,
  "検証済みの GRAVE イベントから選択された粒子分類を抽出し、放流番号と分類コードでグループ化する。",
  "(events, config, releases, categories, tolerance_grid)",
  null
 ],
 [
  "plume.particles._cohort_row",
  "function",
  "particles",
  210,
  248,
  "時刻ごとのスナップショット、その放流・分類に属する粒子の選択、放流数と GRAVE の記録を受け取り、集計表の 1 行を辞書で返す。",
  "(snapshot, selected, *, elapsed, release, start, category, count, mouth_y, salt_threshold, deaths, grave_verified)",
  null
 ],
 [
  "plume.particles.ParticleReleaseResult",
  "class",
  "particles",
  251,
  261,
  "ケース設定と、放流グループ別の集計表・散布図の座標を保持する、フィールドの再代入を禁止したデータクラス。",
  "",
  ""
 ],
 [
  "plume.particles.analyze_releases",
  "function",
  "particles",
  264,
  344,
  "ケースディレクトリ、粒子分類、散布図に残す放流後の経過時間を指定し、出力を時刻順に読んで ParticleReleaseResult を返す。",
  "(case_dir, *, elapsed_hours=(2, 4, 6), categories=('ADV', 'ADV_DIFF'), mouth_y=20.0, salt_threshold=32.0, grave_events=None, boundary_tolerance_grid=0.0001, model_version='see case RUNINFO')",
  null
 ],
 [
  "plume.particles.release_colors",
  "function",
  "particles",
  347,
  352,
  "放流時刻の秒の列を受け取り、重複を除いて昇順に並べ、各時刻の色を辞書で返す。",
  "(release_seconds)",
  null
 ],
 [
  "plume.particles.plot_release_positions",
  "function",
  "particles",
  355,
  397,
  "解析結果と放流後の経過時間を受け取り、粒子分類ごとの位置を散布図にして Matplotlib の Figure を返す。",
  "(result, hours, *, view, case_label, mouth_y=20.0, xy_window_grid=((60, 90), (15, 55)), colors=None)",
  null
 ],
 [
  "plume.particles.plot_release_fractions",
  "function",
  "particles",
  400,
  432,
  "放流グループ別の集計結果とケースの表示名を受け取り、分類ごとに 3 種類の割合を時系列で描いた Figure を返す。",
  "(result, case_label, *, colors=None)",
  null
 ],
 [
  "plume.particles.plot_boundary_exits",
  "function",
  "particles",
  435,
  463,
  "検証済みの GRAVE を含む粒子解析結果から、開放境界ごとの累積流出数を放流数で割った割合の時系列を描く。",
  "(result, case_label, *, colors=None)",
  null
 ],
 [
  "plume.salinity_budget",
  "module",
  "salinity_budget",
  1,
  482,
  "水平範囲と基準格子を固定し、塩分の貯留量と境界を通る輸送を計算するモジュールです。",
  "",
  ""
 ],
 [
  "plume.salinity_budget.Region",
  "class",
  "salinity_budget",
  29,
  45,
  "全体格子の中の矩形を x0、x1、y0、y1 の4つの添字で表す、作成後に値を変更できないデータクラスです。",
  "",
  ""
 ],
 [
  "plume.salinity_budget.Region.with_halo",
  "method",
  "salinity_budget",
  38,
  45,
  "全体格子の行数 ny と列数 nx を受け取り、領域を四方に1セル広げた切り出し範囲 y、x と、その切り出し結果の中で元の領域を指す core を返します。",
  "(self, ny, nx)",
  null
 ],
 [
  "plume.salinity_budget._strict_sum",
  "function",
  "salinity_budget",
  48,
  51,
  "値の配列 values から used が真の要素を取り出し、すべて有限なら float64 で加算して float を返します。",
  "(values, used)",
  null
 ],
 [
  "plume.salinity_budget._layer_thickness",
  "function",
  "salinity_budget",
  54,
  58,
  "下から上に並んだ層境界 z_edges と任意の底面の高さ base から、各層のうち底面より上にある部分の厚さを求めます。",
  "(z_edges, base=None)",
  null
 ],
 [
  "plume.salinity_budget.inventory",
  "function",
  "salinity_budget",
  61,
  91,
  "同じ形状 (z, y, x) の塩分 salt と海水セルのマスク wet、層境界 z_edges、セル面積 area から、塩分貯留量と体積を返します。",
  "(salt, wet, z_edges, area, base=None, *, strict_columns=True)",
  null
 ],
 [
  "plume.salinity_budget.side_transport",
  "function",
  "salinity_budget",
  94,
  122,
  "横境界1面のフラックス密度 flux、同じ形状 (z, 境界に沿う方向) の真偽値マスク wet、層境界 z_edges、セル幅 width を受け取り、符号付き輸送量を返します。",
  "(flux, wet, z_edges, width, base=None)",
  null
 ],
 [
  "plume.salinity_budget.load_transport",
  "function",
  "salinity_budget",
  125,
  135,
  "directory、時刻名 stamp、対象の region を受け取り、transport.<stamp>.npz に入った輸送用の配列を辞書で返します。",
  "(directory, stamp, region)",
  null
 ],
 [
  "plume.salinity_budget.face_layer_base",
  "function",
  "salinity_budget",
  138,
  162,
  "周囲1セルを含む底面配列 base と core、境界の向き side、その境界の海水マスク wet、層境界 z_edges から、境界で使う層の底面を求めます。",
  "(base, core, side, wet, z_edges, *, method, velocity=None)",
  null
 ],
 [
  "plume.salinity_budget._horizontal_rates",
  "function",
  "salinity_budget",
  165,
  195,
  "四方の境界データとセル幅 dx、dy、対象領域の形状、層境界 z_edges を受け取り、x 方向と y 方向の正味の外向き輸送量を返します。",
  "(transport, z_edges, dx, dy, shape, *, use_base, bases=None, core=None, face_method='centered', water=False)",
  null
 ],
 [
  "plume.salinity_budget._vertical_flux",
  "function",
  "salinity_budget",
  198,
  207,
  "輸送データ transport、塩分 salt、海水セルのマスク wet、各層の中心高度 centers を受け取り、鉛直拡散フラックスとその高度を返します。",
  "(transport, salt, wet, centers)",
  null
 ],
 [
  "plume.salinity_budget.budget_history",
  "function",
  "salinity_budget",
  210,
  372,
  "時刻名 stamps、経過秒 seconds、塩分と海水マスクを読む関数 read_salinity、格子情報、対象領域 core を受け取り、1時刻につき1つの収支の辞書を順に返します。",
  "(stamps, seconds, read_salinity, z_edges, dx, dy, core, *, max_gap_seconds, read_transport=None, analyze_plume=False, target=32.0, classify_layer=False, s_ref=35.0, mouth=None, distance_cuts=(), face_base_method=None)",
  null
 ],
 [
  "plume.salinity_budget.layer_distance_zones",
  "function",
  "salinity_budget",
  375,
  381,
  "水平格子の形状 shape とセル間隔 dx、dy、河口の座標 mouth、メートル単位の距離境界 cuts から、各セル中心の距離帯を示す (y, x) の整数配列を返します。",
  "(shape, dx, dy, mouth, cuts)",
  null
 ],
 [
  "plume.salinity_budget.layer_indicators",
  "function",
  "salinity_budget",
  384,
  424,
  "塩分、海水セルのマスク、層境界とプルームの底面、水柱の状態、格子間隔、基準塩分 s_ref から、層の面積、体積、淡水量、平均塩分などを辞書で返します。",
  "(salt, wet, z_edges, base, state, dx, dy, s_ref, mouth, distance_cuts)",
  null
 ],
 [
  "plume.salinity_budget.time_integral",
  "function",
  "salinity_budget",
  427,
  440,
  "増加順の seconds、各時刻の瞬間値 values、許容間隔 max_gap_seconds を受け取り、符号付きの台形積分値と有効な時間の割合を返します。",
  "(seconds, values, max_gap_seconds)",
  null
 ],
 [
  "plume.salinity_budget.event_budget",
  "function",
  "salinity_budget",
  443,
  474,
  "予め計算した時刻別履歴 history から開始秒 start と終了秒 end の間の行を選び、塩分貯留量の変化、各輸送量の期間積算と有効時間割合、収支残差を辞書で返します。",
  "(history, start, end, max_gap_seconds, target=32.0)",
  null
 ],
 [
  "plume.salinity_budget.write_rows",
  "function",
  "salinity_budget",
  477,
  482,
  "保存先 path と1件以上の辞書の並び rows を受け取り、先頭の辞書のキーを列名にして UTF-8 の CSV ファイルを書きます。",
  "(path, rows)",
  null
 ],
 [
  "plume.salinity_budget_io",
  "module",
  "salinity_budget_io",
  1,
  348,
  "Fr のケースディレクトリを受け取り、RUNINFO の設定、固定した鉛直格子、海水マスクを使って塩分などの出力を読めるようにします。",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io._clock_seconds",
  "function",
  "salinity_budget_io",
  15,
  23,
  "Fr 形式の時刻名 stamp から、相対日番号と日内時刻を合わせた秒数を整数で返します。",
  "(stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io._interval_seconds",
  "function",
  "salinity_budget_io",
  26,
  31,
  "出力間隔を示す interval を受け取り、秒数を整数で返します。",
  "(interval: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.stamp_to_seconds",
  "function",
  "salinity_budget_io",
  34,
  39,
  "出力の時刻名 stamp と RUNINFO の開始時刻名 start_stamp を受け取り、開始からの経過秒を整数で返します。",
  "(stamp: str, *, start_stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.OutputTime",
  "class",
  "salinity_budget_io",
  42,
  45,
  "1件の出力時刻を、ファイル名に使われる文字列 stamp と実行開始後の整数秒 seconds の組で表します。",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.select_budget_events",
  "function",
  "salinity_budget_io",
  48,
  83,
  "ケースごとの OutputTime の並び available_by_case、イベント指定 events、時刻を絞るスライス time_selection を受け取り、イベント端点とケースごとの採用時刻を返します。",
  "(available_by_case, events, time_selection)",
  null
 ],
 [
  "plume.salinity_budget_io.RunConfig",
  "class",
  "salinity_budget_io",
  86,
  112,
  "ケースのファイルパス、格子の形と間隔、モデルの開始・終了時刻、出力間隔や境界設定をまとめる、作成後に値を変更できないデータクラスです。",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.read_run_config",
  "function",
  "salinity_budget_io",
  115,
  175,
  "対象ケースのディレクトリ case_dir にある Fortran 形式の RUNINFO を読み、入力と出力のパス、格子と実行時刻、出力や境界の設定を RunConfig で返します。",
  "(case_dir: str | Path)",
  "RunConfig"
 ],
 [
  "plume.salinity_budget_io._region_slice",
  "function",
  "salinity_budget_io",
  178,
  186,
  "軸の切り出し指定 bounds、軸の長さ size、エラー表示用の軸名 axis を受け取り、有効な区間の slice を返します。",
  "(bounds: slice, size: int, axis: str)",
  "slice"
 ],
 [
  "plume.salinity_budget_io._map_field",
  "function",
  "salinity_budget_io",
  189,
  196,
  "バイナリの path、全格子の形状 shape、候補のデータ型 allowed_dtypes を受け取り、ファイルの総バイト数と一致する型で読み取り専用のメモリマップを返します。",
  "(path, shape, allowed_dtypes)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase",
  "class",
  "salinity_budget_io",
  199,
  348,
  "実行設定 config、入力されたモデル版 model_version、基準海面を 0 m とする層境界 z_interfaces、固定の地形マスクを保持するデータクラスです。",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.open",
  "method",
  "salinity_budget_io",
  212,
  240,
  "ケースディレクトリ case_dir、実行に使ったモデル版 model_version、固定格子で SSH を反映しないことを確認する acknowledge_ssh_omission=True を受け取り、FixedReferenceCase を返します。",
  "(cls, case_dir: str | Path, *, model_version: str, acknowledge_ssh_omission: bool)",
  "'FixedReferenceCase'"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase._selection",
  "method",
  "salinity_budget_io",
  242,
  244,
  "x_slice と y_slice を受け取り、塩分・マスク配列で使う (z, y, x) 順のスライスを返します。",
  "(self, x_slice: slice, y_slice: slice)",
  "tuple[slice, slice, slice]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_wet_mask",
  "method",
  "salinity_budget_io",
  246,
  250,
  "x_slice、y_slice で指定した水平矩形の全層について、(z, y, x) 順の真偽値マスクを返します。",
  "(self, *, x_slice: slice=slice(None), y_slice: slice=slice(None))",
  "NDArray[np.bool_]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_salinity",
  "method",
  "salinity_budget_io",
  252,
  261,
  "1時刻の名前 stamp と任意の水平切り出し範囲 x_slice、y_slice を受け取り、全水深の塩分配列と海水マスクを (z, y, x) 順で返します。",
  "(self, stamp: str, *, x_slice: slice=slice(None), y_slice: slice=slice(None))",
  "tuple[NDArray[np.float64], NDArray[np.bool_]]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase._elapsed_seconds",
  "method",
  "salinity_budget_io",
  263,
  268,
  "時刻名 stamp をケース開始からの秒数に直し、整数で返します。",
  "(self, stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.field_path",
  "method",
  "salinity_budget_io",
  270,
  278,
  "変数名 variable と時刻名 stamp を受け取り、その生データの候補パスを返します。mean=True ならファイル名の末尾に _MEAN を付けます。",
  "(self, variable, stamp, *, mean=False)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_field",
  "method",
  "salinity_budget_io",
  280,
  307,
  "変数名と出力時刻を受け取り、格子面の流速 U、V、W、トレーサー格子上の DIFFT、あるいは2次元の SSH を読み込みます。",
  "(self, variable, stamp, *, face_side=None)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.output_times",
  "method",
  "salinity_budget_io",
  309,
  348,
  "変数名の組 variables を受け取り、該当するすべての変数に共通する出力時刻を OutputTime のタプルで返します。データ本体は読みません。",
  "(self, variables: tuple[str, ...]=('S',), *, require_same: bool=True, mean: bool=False)",
  "tuple[OutputTime, ...]"
 ],
 [
  "plume.salinity_interface",
  "module",
  "salinity_interface",
  1,
  209,
  "固定された鉛直格子で、海面につながる低塩分層の底面を求める処理を収めています。",
  "",
  ""
 ],
 [
  "plume.salinity_interface._increasing_coordinates",
  "function",
  "salinity_interface",
  8,
  17,
  "値 values を浮動小数点の NumPy 配列として読み取り、名前 name はエラーの表示に使います。",
  "(values, name)",
  null
 ],
 [
  "plume.salinity_interface.LayerColumn",
  "class",
  "salinity_interface",
  20,
  25,
  "海面につながる低塩分層の状態を水平格子の列ごとに表す整数列挙型です。",
  "",
  ""
 ],
 [
  "plume.salinity_interface.plume_base",
  "function",
  "salinity_interface",
  28,
  81,
  "(z, y, x) の塩分と真偽値の海水マスク、上向き正で海面が0のセル境界座標、塩分の閾値を受け取ります。",
  "(salinity, wet, z_edges, target=32.0, *, classify=False)",
  null
 ],
 [
  "plume.salinity_interface._horizontal_centers",
  "function",
  "salinity_interface",
  84,
  90,
  "幅 widths とセル数 count、エラー表示に使う名前 name を受け取ります。",
  "(widths, count, name)",
  null
 ],
 [
  "plume.salinity_interface._sample_at_base",
  "function",
  "salinity_interface",
  93,
  127,
  "鉛直値 values と対応座標 coordinates、各列の底面 base、トレーサー中心座標 tracer_z、乾燥セル数の累積配列 dry_count を受け取ります。",
  "(values, coordinates, base, tracer_z, dry_count)",
  null
 ],
 [
  "plume.salinity_interface.interface_exchange",
  "function",
  "salinity_interface",
  130,
  209,
  "2または3時刻の底面、対応する秒時刻と対象番号、現在時刻のトレーサー格子上の流速 u・v・w と湿潤マスク、独自の鉛直座標を持つ拡散フラックス fz、水平格子幅 dx・dy を受け取ります。",
  "(b_neighbors, seconds, index, u, v, w, fz, z_centers, z_flux, wet, dx, dy, *, state=None)",
  null
 ],
 [
  "plume.section_views",
  "module",
  "section_views",
  1,
  342,
  "KINACOの表層や鉛直断面を読んで、時刻ごとの図・GIF・数値配列・CSVに整理します。",
  "",
  ""
 ],
 [
  "plume.section_views.SectionViews",
  "class",
  "section_views",
  20,
  342,
  "格子の大きさ、取り出す面の位置、出力する時刻、色や保存形式をまとめて持つクラスです。作成すると設定を持つ SectionViews の値ができ、同じ条件で複数ケースのファイルを読めます。範囲外の面は、実際に格子を読む geometry() で検査します。",
  "",
  ""
 ],
 [
  "plume.section_views.SectionViews.list_files",
  "method",
  "section_views",
  48,
  60,
  "変数名とケースの場所を受け取り、名前の末尾から読んだ時刻をキー、ファイルの Path を値にした辞書を返します。該当するファイルがなければ FileNotFoundError です。",
  "(variable, case_dir)",
  null
 ],
 [
  "plume.section_views.SectionViews.map_file",
  "method",
  "section_views",
  62,
  67,
  "ファイルの場所と配列の形、必要なら数値の形式を受け取ります。ファイルのサイズが指定の形と型から計算したバイト数に合えば読み取り専用のメモリマップを返し、違えば ValueError です。",
  "(self, path, shape, dtype=None)",
  null
 ],
 [
  "plume.section_views.SectionViews.read_view",
  "method",
  "section_views",
  69,
  84,
  "ファイルの場所、変数名、見たい面を受け取ります。表層なら指定の高さの (y, x)、断面なら指定した x の (z, y) の配列を新たに作って返します。SSH で断面を要求したり、未知の面を指定したりすると ValueError です。",
  "(self, path, variable, view)",
  null
 ],
 [
  "plume.section_views.SectionViews.metric_vector",
  "method",
  "section_views",
  86,
  104,
  "方向、セル数、ケースの場所を受け取り、その方向の格子幅の倍率を返します。ファイルがなければ全て1、二次元の値が方向別に分けられないか個数が異なるなら ValueError です。",
  "(self, axis, count, case_dir)",
  null
 ],
 [
  "plume.section_views.SectionViews.geometry",
  "method",
  "section_views",
  106,
  138,
  "ケースの場所からセルの幅、境目、中心、海水の位置を読み、辞書で返します。面番号やセル幅が不正なら ValueError、RUNINFO がないなら FileNotFoundError です。",
  "(self, case_dir)",
  null
 ],
 [
  "plume.section_views.SectionViews.wet_for_view",
  "method",
  "section_views",
  140,
  143,
  "面の名前と geometry() が作った辞書を受け取り、その面で海水のセルが True の配列を返します。名前に対応するキーがなければ KeyError です。",
  "(view, geo)",
  null
 ],
 [
  "plume.section_views.SectionViews.view_coordinates",
  "method",
  "section_views",
  145,
  158,
  "変数名、面、格子の辞書を受け取り、横座標・縦座標と軸ラベル2つを返します。座標を番号で返すか、位置をメートルで返すかは変数ごとの設定で決まり、未知の設定であれば ValueError です。",
  "(self, variable, view, geo)",
  null
 ],
 [
  "plume.section_views.SectionViews.mask_values",
  "method",
  "section_views",
  160,
  162,
  "面の値と、面の名前・格子の辞書を受け取ります。海水でない位置や数として使えない位置を NaN とした新しい配列を返し、マスクと値の形が異なると ValueError です。",
  "(values, view, geo)",
  null
 ],
 [
  "plume.section_views.SectionViews.selected_stamps",
  "method",
  "section_views",
  164,
  168,
  "ファイルの辞書など、時刻ラベルが取り出せる値を受け取ります。並べた時刻の中で設定した範囲に入るものをリストで返し、一つも残らないと ValueError です。",
  "(self, files)",
  null
 ],
 [
  "plume.section_views.SectionViews.output_folder",
  "method",
  "section_views",
  170,
  173,
  "変数と面、解析の保存先を受け取り、変数名と位置を含む保存先の Path を返します。例えば断面で x_index が2なら最後のフォルダーは cross_x_2 です。",
  "(self, variable, view, analysis_dir)",
  null
 ],
 [
  "plume.section_views.SectionViews.prepare_output",
  "method",
  "section_views",
  175,
  200,
  "変数、面、格子、ケースと保存先を受け取り、形式ごとの下位フォルダーを作ります。ケース番号付きの座標ファイルと設定のJSONを書いて保存先を返します。書き込めない場合はファイル操作のエラーが伝わります。",
  "(self, variable, view, geo, case_dir, analysis_dir, case_number)",
  null
 ],
 [
  "plume.section_views.SectionViews.color_settings",
  "method",
  "section_views",
  202,
  217,
  "変数名を受け取り、図で分ける数値の範囲と、値を色へ変換する設定を返します。対数の範囲が正でない、最小値と最大値が逆、対称対数の設定が条件に合わない場合などは ValueError です。",
  "(self, variable)",
  null
 ],
 [
  "plume.section_views.SectionViews.draw_frame",
  "method",
  "section_views",
  219,
  259,
  "変数、面の配列、時刻、座標、出力先を受け取り、1コマの図を描きます。設定に応じてPNGに保存し、GIFを作る処理へ渡します。塩分やRiの特定の値を線で示す場合があり、色の範囲が不正なら ValueError が伝わります。",
  "(self, variable, view, values, stamp, geo, folder, writer, case_number)",
  null
 ],
 [
  "plume.section_views.SectionViews.writer_for",
  "method",
  "section_views",
  261,
  267,
  "保存先、変数名、ケース番号から、GIFへコマを追加する道具を返します。GIFが不要なら with の内側に None が渡り、GIFを作るときに1秒間のコマ数が0以下なら ValueError です。",
  "(self, folder, variable, case_number)",
  null
 ],
 [
  "plume.section_views.SectionViews.summary_row",
  "method",
  "section_views",
  269,
  275,
  "処理順、時刻、面の配列を受け取ります。有限な値だけの個数・平均・最小・最大を辞書で返し、値が0件なら個数が0、各統計値は NaN になります。",
  "(i, stamp, values)",
  null
 ],
 [
  "plume.section_views.SectionViews.analysis_path",
  "method",
  "section_views",
  277,
  279,
  "ケースの場所と解析名、必要なら明示の保存先を受け取ります。保存先を省けばケースの中の analysis_results/解析名、指定すればその値を Path にして返します。",
  "(case_dir, analysis_name, analysis_dir=None)",
  null
 ],
 [
  "plume.section_views.SectionViews.process_cases",
  "method",
  "section_views",
  281,
  285,
  "変数、面、ケース番号と場所の辞書を受け取ります。辞書の順に一つずつ保存先を決めて読み込み・描画を行い、戻り値は None です。読み込みや保存に失敗すれば、その例外が伝わります。",
  "(self, variable, view, case_dirs, analysis_name, analysis_dir=None)",
  null
 ],
 [
  "plume.section_views.SectionViews.finish_summary",
  "method",
  "section_views",
  287,
  296,
  "保存先、変数、時刻、集計した行を受け取り、集計CSVと時刻配列を保存します。設定に応じて平均の図を追加し、最後に保存先を表示します。集計の行が空のときは、先頭行が読めず IndexError です。",
  "(self, folder, variable, stamps, rows, case_number, *, draw_mean=True)",
  null
 ],
 [
  "plume.section_views.SectionViews.draw_summary",
  "method",
  "section_views",
  298,
  308,
  "保存先、変数、集計行とケース番号を受け取ります。処理順を横、各行の平均を縦にした図をPNGに保存して閉じます。行に必要な列がなければ KeyError です。",
  "(self, folder, variable, rows, case_number)",
  null
 ],
 [
  "plume.section_views.SectionViews.draw_saved_variable",
  "method",
  "section_views",
  310,
  323,
  "変数、面、ケースと解析結果の場所を受け取ります。保存した時刻・値の配列から図を描き直し、CSVから平均の図も再作成します。必要な保存ファイルが読めなければファイル操作のエラーが伝わります。",
  "(self, variable, view, case_dir, analysis_dir, case_number)",
  null
 ],
 [
  "plume.section_views.SectionViews.process_variable",
  "method",
  "section_views",
  325,
  342,
  "変数、一つ以上の面、ケースと保存先を受け取ります。採用する時刻を順に読み、陸地を外して必要な形式で保存し、面ごとの集計も作ります。データがなければ FileNotFoundError、時刻の選択結果が空なら ValueError が伝わります。",
  "(self, variable, views, case_dir, analysis_dir, case_number)",
  null
 ],
 [
  "plume.transient",
  "module",
  "transient",
  1,
  337,
  "KINACO の固定参照格子で出力時刻ごとの塩分場などを読み、プルームの層、混合、交換と Fr の応答を要約するモジュールです。",
  "",
  ""
 ],
 [
  "plume.transient.pulse_scale",
  "function",
  "transient",
  19,
  37,
  "seconds と speed から最大流速の時刻と、初期流速から最大流速までの差の半分を基準にしたパルス幅を、秒単位の2要素タプルで返します。",
  "(seconds, speed)",
  null
 ],
 [
  "plume.transient.forcing_scale",
  "function",
  "transient",
  40,
  52,
  "dataset.config の RUNINFO と南境界の V_SOUTH を読み、wet_mouth に含まれる河川セルで各時刻の北向き流速の符号付き最大値を取ります。",
  "(dataset, wet_mouth)",
  null
 ],
 [
  "plume.transient.front_distance",
  "function",
  "transient",
  55,
  81,
  "表層塩分 surface と水域マスク wet、セル中心の x・y、塩分閾値 target から、補間した等値線までの平面上の最短距離をセルごとに計算します。",
  "(surface, wet, x, y, target)",
  null
 ],
 [
  "plume.transient.binned_mean",
  "function",
  "transient",
  84,
  95,
  "values と座標 coordinate の両方が有限で active が真のセルを、edges が定める左端を含み右端を含まない区間に振り分け、区間別の算術平均を返します。",
  "(values, coordinate, edges, active)",
  null
 ],
 [
  "plume.transient._sum_on_grid",
  "function",
  "transient",
  98,
  100,
  "array のうち mask で選んだ要素の合計を float で返します。",
  "(array, mask)",
  null
 ],
 [
  "plume.transient._sample_diffusive_flux",
  "function",
  "transient",
  103,
  114,
  "隣接する湿潤層について salt の鉛直差分に、非負の diffusivity の両層平均を負符号付きで掛けて上向きの拡散フラックスを求めます。",
  "(salt, diffusivity, wet, centers, base, state)",
  null
 ],
 [
  "plume.transient._layer_average",
  "function",
  "transient",
  117,
  122,
  "salt・wet・z_edges・base を使って、プルーム底面から海面までに含まれる各水域セル部分の厚さを求めます。",
  "(salt, wet, z_edges, base)",
  null
 ],
 [
  "plume.transient.summarize_case",
  "function",
  "transient",
  125,
  229,
  "dataset の stamps を順に処理し、塩分閾値 target のプルーム底面、固定 x_index 断面、cuts で分けた塩分帯の淡水量と混合、各時刻の応答指標を辞書の配列として返します。",
  "(dataset, stamps, *, x_index, target, s_ref, cuts, mouth_xy=None, coordinate_bins=None, layer_at=None, exchange_transport=None, max_gap_seconds=None)",
  null
 ],
 [
  "plume.transient._heatmap",
  "function",
  "transient",
  232,
  235,
  "t と coordinates を座標軸にして、時刻が先頭軸の field を転置して pcolormesh で描画します。",
  "(figure, axis, t, coordinates, field, label, **colors)",
  null
 ],
 [
  "plume.transient.summary_figures",
  "function",
  "transient",
  238,
  292,
  "summarize_case の data から、経過時間を横軸とする断面 G2 と塩分帯 G3 の図を作ります。",
  "(data, phase=None)",
  null
 ],
 [
  "plume.transient.pulse_metrics",
  "function",
  "transient",
  295,
  319,
  "data の各 scale_ 系列から、有限値の最大、強制ピーク時刻 phase[0] からの遅れ（時間）、符号付きの台形積分を求め、3行×6列の配列を返します。",
  "(data, phase, max_gap_seconds, event=None)",
  null
 ],
 [
  "plume.transient.comparison_figures",
  "function",
  "transient",
  322,
  337,
  "ケース ID の列 case_ids、各ケースの河口 Fr ピーク mouth_fr、ケース×統計量×指標の配列 metrics を受け取ります。",
  "(case_ids, mouth_fr, metrics)",
  null
 ],
 [
  "plume.vertical_flux",
  "module",
  "vertical_flux",
  1,
  29,
  "鉛直方向に並ぶセル間で、拡散によって塩分がどれだけ移るかを求めます。セルは格子で区切った計算上の小さな区画です。",
  "",
  ""
 ],
 [
  "plume.vertical_flux.vertical_diffusive_flux",
  "function",
  "vertical_flux",
  6,
  29,
  "断面の塩分 S_cross、拡散係数 K_cross、海水の位置 wet、セル中心と計算位置の高さを受け取ります。上向きを正とする塩分の移動率をセルの間ごとに返し、上下が海水でない箇所や無効な係数には NaN を入れます。入力の形は演算で揃えられる必要があります。",
  "(S_cross, K_cross, wet, z_center, z_grad)",
  null
 ],
 [
  "plume.vertical_mixing",
  "module",
  "vertical_mixing",
  1,
  103,
  "上下の塩分差と拡散係数から、鉛直混合の強さを計算します。区画別の集計や、各時刻の値をつないだ積分にも使えます。",
  "",
  ""
 ],
 [
  "plume.vertical_mixing.vertical_dissipation",
  "function",
  "vertical_mixing",
  8,
  24,
  "塩分、拡散係数、海水の場所、高さの境目を受け取ります。上下のセル中心間で混合の指標 χ を計算し、中心の高さと上下の平均塩分も返します。配列の形の不一致、または境目が有限な昇順でなければ ValueError です。",
  "(salt, diffusivity, wet, z_edges)",
  null
 ],
 [
  "plume.vertical_mixing.mixing_snapshot",
  "function",
  "vertical_mixing",
  27,
  74,
  "1時刻の塩分、拡散係数、海水の位置、格子と区分の設定を受け取ります。混合の指標に各範囲の体積を掛け、全体、層の内外、塩分帯などに分けて辞書に返します。面積が0以下、塩分の境目が昇順でない、区分の形が合わない場合などは ValueError です。",
  "(salt, diffusivity, wet, z_edges, area, salinity_cuts, *, target=32.0, depth_m=None, distance_zones=None, n_zones=None)",
  null
 ],
 [
  "plume.vertical_mixing.cumulative_mixing",
  "function",
  "vertical_mixing",
  77,
  91,
  "時刻ごとの結果の行と、つないでよい最大の秒数を受け取ります。隣の時刻との平均に間隔を掛けて足し、最初の時刻からの積分を各行に返します。時刻が増加していないか、最大間隔が有限な正の値でないと ValueError です。空の行は先頭を読めず IndexError です。",
  "(rows, max_gap_seconds)",
  null
 ],
 [
  "plume.vertical_mixing.salinity_tendencies",
  "function",
  "vertical_mixing",
  94,
  103,
  "平均塩分、体積、外部からの水・塩分、交換と拡散の値を受け取ります。交換、拡散、水平方向の寄与をそれぞれ体積で割って辞書にし、合計も返します。体積が有限な正の値でなければ、各結果を NaN にします。",
  "(mean, volume, external_water, external_salt, exchange, diffusion, *, target=32.0)",
  null
 ]
];
