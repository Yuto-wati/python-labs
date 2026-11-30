const plumeRevision = "39760e6d932759417e0f27ddb0d66d549497f62f";
const plumeSourceVersion = "92b69aba8770ee74";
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
  "",
  "",
  ""
 ],
 [
  "plume.column_transport.Mouth",
  "class",
  "column_transport",
  14,
  18,
  "",
  "",
  ""
 ],
 [
  "plume.column_transport.detect_mouth",
  "function",
  "column_transport",
  21,
  38,
  "",
  "(wet, south_salinity, *, mouth_y=20, river_salinity=20.0, atol=1e-05)",
  null
 ],
 [
  "plume.column_transport.face_mask",
  "function",
  "column_transport",
  41,
  48,
  "",
  "(wet, axis, *, open_lower=False, open_upper=False)",
  null
 ],
 [
  "plume.column_transport.expand_compact",
  "function",
  "column_transport",
  51,
  67,
  "",
  "(values, axis, side, *, omitted=None)",
  null
 ],
 [
  "plume.column_transport.diagnose_compact_side",
  "function",
  "column_transport",
  70,
  81,
  "",
  "(values, wet, axis, *, open_lower=False, open_upper=False, atol=1e-08)",
  null
 ],
 [
  "plume.column_transport.face_transport",
  "function",
  "column_transport",
  84,
  110,
  "",
  "(salt, wet, velocity, area, axis, side, *, method='centered', boundaries=(False, False), outside=(None, None), omitted=None, model_salt=None)",
  null
 ],
 [
  "plume.column_transport.column_snapshot",
  "function",
  "column_transport",
  113,
  150,
  "",
  "(salt, wet, ssh, z_edges, dx, dy, region: Region, mouth: Mouth, water_x, water_y, salt_x, salt_y, *, s_ref=35.0)",
  null
 ],
 [
  "plume.column_transport.column_event",
  "function",
  "column_transport",
  156,
  212,
  "",
  "(rows, start, end, max_gap_seconds, *, s_ref=35.0, mean_salt=False)",
  null
 ],
 [
  "plume.column_transport.configured_boundary_salinity",
  "function",
  "column_transport",
  215,
  230,
  "",
  "(config, namelist, side, shape)",
  null
 ],
 [
  "plume.column_transport.ColumnRun",
  "class",
  "column_transport",
  233,
  404,
  "",
  "",
  ""
 ],
 [
  "plume.column_transport.ColumnRun.__init__",
  "method",
  "column_transport",
  236,
  268,
  "",
  "(self, dataset, face_sides, *, mouth_y=20, river_salinity=20.0, s_ref=35.0, region=None, boundary_velocity_dir=None, mean_sides=None)",
  null
 ],
 [
  "plume.column_transport.ColumnRun._omitted_velocity",
  "method",
  "column_transport",
  270,
  279,
  "",
  "(self, variable, stamp)",
  null
 ],
 [
  "plume.column_transport.ColumnRun._mean_flux",
  "method",
  "column_transport",
  281,
  295,
  "",
  "(self, variable, stamp, axis)",
  null
 ],
 [
  "plume.column_transport.ColumnRun.layer_transport",
  "method",
  "column_transport",
  297,
  340,
  "",
  "(self, stamp, region, *, method='centered')",
  null
 ],
 [
  "plume.column_transport.ColumnRun.history",
  "method",
  "column_transport",
  342,
  404,
  "",
  "(self, stamps)",
  null
 ],
 [
  "plume.column_transport.diagnose_case_faces",
  "function",
  "column_transport",
  407,
  427,
  "",
  "(dataset, stamps, *, atol=1e-08)",
  null
 ],
 [
  "plume.column_transport.column_events",
  "function",
  "column_transport",
  430,
  438,
  "",
  "(histories, events, max_gap_seconds, s_ref)",
  null
 ],
 [
  "plume.column_transport.display_column_events",
  "function",
  "column_transport",
  441,
  465,
  "",
  "(records, threshold)",
  null
 ],
 [
  "plume.column_transport.save_column_diagnostics",
  "function",
  "column_transport",
  468,
  480,
  "",
  "(output, case_number, histories, records, metadata)",
  null
 ],
 [
  "plume.fr_comparison",
  "module",
  "fr_comparison",
  1,
  563,
  "",
  "",
  ""
 ],
 [
  "plume.fr_comparison.FrComparisonSettings",
  "class",
  "fr_comparison",
  31,
  95,
  "",
  "",
  ""
 ],
 [
  "plume.fr_comparison.FrComparisonSettings.__post_init__",
  "method",
  "fr_comparison",
  92,
  95,
  "",
  "(self)",
  null
 ],
 [
  "plume.fr_comparison.list_files",
  "function",
  "fr_comparison",
  98,
  108,
  "",
  "(case_dir, variable)",
  null
 ],
 [
  "plume.fr_comparison.align_times",
  "function",
  "fr_comparison",
  111,
  127,
  "",
  "(settings: FrComparisonSettings, file_maps)",
  null
 ],
 [
  "plume.fr_comparison.open_raw",
  "function",
  "fr_comparison",
  130,
  135,
  "",
  "(settings: FrComparisonSettings, path, shape, dtype=None)",
  null
 ],
 [
  "plume.fr_comparison.prepare_folder",
  "function",
  "fr_comparison",
  138,
  142,
  "",
  "(settings: FrComparisonSettings, name)",
  null
 ],
 [
  "plume.fr_comparison.metric_vector",
  "function",
  "fr_comparison",
  145,
  159,
  "",
  "(settings: FrComparisonSettings, case_dir, axis, size)",
  null
 ],
 [
  "plume.fr_comparison.validate_selection",
  "function",
  "fr_comparison",
  162,
  169,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.load_geometry",
  "function",
  "fr_comparison",
  172,
  216,
  "",
  "(settings: FrComparisonSettings, case_dir)",
  null
 ],
 [
  "plume.fr_comparison.save_geometry",
  "function",
  "fr_comparison",
  219,
  222,
  "",
  "(settings: FrComparisonSettings, folder, label, geo)",
  null
 ],
 [
  "plume.fr_comparison.save_metadata",
  "function",
  "fr_comparison",
  225,
  246,
  "",
  "(settings: FrComparisonSettings, folder, paths, stamps, extra=None)",
  null
 ],
 [
  "plume.fr_comparison.reduced_gravity",
  "function",
  "fr_comparison",
  249,
  269,
  "",
  "(settings: FrComparisonSettings, case_dir=None)",
  null
 ],
 [
  "plume.fr_comparison.mouth_statistics",
  "function",
  "fr_comparison",
  272,
  273,
  "",
  "(settings: FrComparisonSettings, values, geo)",
  null
 ],
 [
  "plume.fr_comparison.draw_comparison",
  "function",
  "fr_comparison",
  276,
  294,
  "",
  "(settings: FrComparisonSettings, folder, results, stamps, key, ylabel, filename, reference=None)",
  null
 ],
 [
  "plume.fr_comparison.MouthComparison",
  "class",
  "fr_comparison",
  297,
  302,
  "",
  "",
  ""
 ],
 [
  "plume.fr_comparison.collect_mouth",
  "function",
  "fr_comparison",
  305,
  361,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.load_mouth_comparison",
  "function",
  "fr_comparison",
  364,
  378,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.draw_mouth_result",
  "function",
  "fr_comparison",
  381,
  401,
  "",
  "(settings: FrComparisonSettings, comparison: MouthComparison, key)",
  null
 ],
 [
  "plume.fr_comparison.read_salinity_view",
  "function",
  "fr_comparison",
  405,
  415,
  "",
  "(settings: FrComparisonSettings, path, view, geo)",
  null
 ],
 [
  "plume.fr_comparison.compare_salinity",
  "function",
  "fr_comparison",
  418,
  504,
  "",
  "(settings: FrComparisonSettings, view)",
  null
 ],
 [
  "plume.fr_comparison.reference_case_dir",
  "function",
  "fr_comparison",
  507,
  508,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.fr_comparison.analyze_layer_froude",
  "function",
  "fr_comparison",
  511,
  523,
  "",
  "(case_dirs, case_numbers, time_selection, *, stored_sides, target, mouth_y, river_salinity, ocean_salinity)",
  null
 ],
 [
  "plume.fr_comparison.compare_layer_response",
  "function",
  "fr_comparison",
  526,
  563,
  "",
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
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_flux._real_array",
  "function",
  "freshwater_flux",
  17,
  21,
  "",
  "(value, name, shape)",
  null
 ],
 [
  "plume.freshwater_flux._face_geometry",
  "function",
  "freshwater_flux",
  24,
  32,
  "",
  "(wet, area, shape)",
  null
 ],
 [
  "plume.freshwater_flux._positive_reference",
  "function",
  "freshwater_flux",
  35,
  39,
  "",
  "(s_ref)",
  null
 ],
 [
  "plume.freshwater_flux._finish_flux",
  "function",
  "freshwater_flux",
  42,
  45,
  "",
  "(wet, wet_flux)",
  null
 ],
 [
  "plume.freshwater_flux.freshwater_face_flux",
  "function",
  "freshwater_flux",
  48,
  94,
  "",
  "(*, s_ref: float, wet: NDArray[np.bool_], area: NDArray, velocity: NDArray | None=None, salinity: NDArray | None=None, salt_diffusion: NDArray | None=None, water_transport: NDArray | None=None, salt_transport: NDArray | None=None)",
  "NDArray[np.float64]"
 ],
 [
  "plume.freshwater_flux.HorizontalFaceFluxes",
  "class",
  "freshwater_flux",
  97,
  114,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_flux._required",
  "function",
  "freshwater_flux",
  117,
  120,
  "",
  "(data, key)",
  null
 ],
 [
  "plume.freshwater_flux._bounds_array",
  "function",
  "freshwater_flux",
  123,
  130,
  "",
  "(value, name)",
  null
 ],
 [
  "plume.freshwater_flux._vertical_components",
  "function",
  "freshwater_flux",
  133,
  157,
  "",
  "(data, shape, s_ref, depth_m)",
  null
 ],
 [
  "plume.freshwater_flux.verified_face_fluxes",
  "function",
  "freshwater_flux",
  160,
  212,
  "",
  "(data: Mapping[str, NDArray], *, bounds: tuple[int, int, int, int], nz: int, s_ref: float, depth_m: float | None=None)",
  "HorizontalFaceFluxes"
 ],
 [
  "plume.freshwater_flux.load_verified_face_fluxes",
  "function",
  "freshwater_flux",
  215,
  229,
  "",
  "(path: str | Path, *, bounds: tuple[int, int, int, int], nz: int, s_ref: float, depth_m: float | None=None)",
  "HorizontalFaceFluxes"
 ],
 [
  "plume.freshwater_storage",
  "module",
  "freshwater_storage",
  1,
  196,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.Storage",
  "class",
  "freshwater_storage",
  9,
  18,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.SalinityBand",
  "class",
  "freshwater_storage",
  21,
  29,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_storage.FreshwaterStorage",
  "class",
  "freshwater_storage",
  32,
  41,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_storage._broadcast",
  "function",
  "freshwater_storage",
  44,
  48,
  "",
  "(values, shape, name)",
  null
 ],
 [
  "plume.freshwater_storage._summarize",
  "function",
  "freshwater_storage",
  51,
  64,
  "",
  "(salt, fraction, volume, valid)",
  null
 ],
 [
  "plume.freshwater_storage._vertical_edges",
  "function",
  "freshwater_storage",
  67,
  79,
  "",
  "(z_edges, wet)",
  null
 ],
 [
  "plume.freshwater_storage._depth_volumes",
  "function",
  "freshwater_storage",
  82,
  90,
  "",
  "(volume, wet, bottom, top, depth_m)",
  null
 ],
 [
  "plume.freshwater_storage._band_label",
  "function",
  "freshwater_storage",
  93,
  100,
  "",
  "(low, high)",
  null
 ],
 [
  "plume.freshwater_storage._salinity_bands",
  "function",
  "freshwater_storage",
  103,
  121,
  "",
  "(cuts, salt, fraction, volume, wet, valid)",
  null
 ],
 [
  "plume.freshwater_storage._thickness_map",
  "function",
  "freshwater_storage",
  124,
  133,
  "",
  "(fraction, volume, wet, valid, column_area)",
  null
 ],
 [
  "plume.freshwater_storage.freshwater_storage",
  "function",
  "freshwater_storage",
  136,
  196,
  "",
  "(salt, wet, cell_volume, s_ref, *, z_edges, depth_m=None, salinity_edges=(32.0,), column_area=None)",
  null
 ],
 [
  "plume.freshwater_transport",
  "module",
  "freshwater_transport",
  1,
  250,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_transport.Layout",
  "class",
  "freshwater_transport",
  11,
  20,
  "",
  "",
  ""
 ],
 [
  "plume.freshwater_transport.physical_layout",
  "function",
  "freshwater_transport",
  23,
  66,
  "",
  "(shape_yx, dx, dy, *, origin_m=(0.0, 0.0), bounds_m=None, x_cuts_m=(), y_cuts_m=(), river_x_m=None)",
  null
 ],
 [
  "plume.freshwater_transport._sum",
  "function",
  "freshwater_transport",
  69,
  70,
  "",
  "(values)",
  null
 ],
 [
  "plume.freshwater_transport._transport_sum",
  "function",
  "freshwater_transport",
  73,
  77,
  "",
  "(values, area, wet)",
  null
 ],
 [
  "plume.freshwater_transport._outer_faces",
  "function",
  "freshwater_transport",
  80,
  81,
  "",
  "(fx, fy)",
  null
 ],
 [
  "plume.freshwater_transport._outflow",
  "function",
  "freshwater_transport",
  84,
  85,
  "",
  "(fx, fy)",
  null
 ],
 [
  "plume.freshwater_transport._zone_rates",
  "function",
  "freshwater_transport",
  88,
  102,
  "",
  "(row, x_flux, y_flux, layout)",
  null
 ],
 [
  "plume.freshwater_transport._upper_flux",
  "function",
  "freshwater_transport",
  105,
  113,
  "",
  "(total, fraction, wet)",
  null
 ],
 [
  "plume.freshwater_transport._record_transport",
  "function",
  "freshwater_transport",
  116,
  159,
  "",
  "(row, faces, layout, auxiliary, depth_m)",
  null
 ],
 [
  "plume.freshwater_transport.diagnose_snapshot",
  "function",
  "freshwater_transport",
  162,
  250,
  "",
  "(salt, wet, reference_z_edges, column_area, layout, s_ref, *, geometry_basis='reference', surface_mode='unknown', auxiliary=None, depth_m=None, salinity_edges=(32.0,))",
  null
 ],
 [
  "plume.froude",
  "module",
  "froude",
  1,
  308,
  "",
  "",
  ""
 ],
 [
  "plume.froude.linear_eos",
  "function",
  "froude",
  11,
  22,
  "",
  "(runinfo)",
  null
 ],
 [
  "plume.froude.reduced_gravity",
  "function",
  "froude",
  25,
  30,
  "",
  "(eos, ocean_salinity, river_salinity)",
  null
 ],
 [
  "plume.froude.salinity_ratio_gravity",
  "function",
  "froude",
  39,
  49,
  "",
  "(ocean_salinity=35.0, river_salinity=20.0, gravity=SALINITY_RATIO_GRAVITY)",
  null
 ],
 [
  "plume.froude.mouth_statistics",
  "function",
  "froude",
  52,
  72,
  "",
  "(values, wet, area, *, average='area')",
  null
 ],
 [
  "plume.froude.centered_velocity",
  "function",
  "froude",
  75,
  81,
  "",
  "(compact, wet, axis, stored_side, *, open_lower=False, open_upper=False)",
  null
 ],
 [
  "plume.froude.layer_froude",
  "function",
  "froude",
  84,
  106,
  "",
  "(salt, wet, u, v, z_edges, ocean_salinity, *, target=32.0)",
  null
 ],
 [
  "plume.froude.supercritical_footprint",
  "function",
  "froude",
  109,
  118,
  "",
  "(froude, state, dx, dy, mouth_xy)",
  null
 ],
 [
  "plume.froude.layer_froude_output_dir",
  "function",
  "froude",
  121,
  125,
  "",
  "(case_dir, target)",
  null
 ],
 [
  "plume.froude.load_layer_froude_snapshot",
  "function",
  "froude",
  128,
  139,
  "",
  "(case_dir, case_number, target, stamp)",
  null
 ],
 [
  "plume.froude.write_layer_froude_case",
  "function",
  "froude",
  142,
  185,
  "",
  "(dataset, stamps, case_number, *, stored_sides, target, mouth_y, river_salinity, ocean_salinity)",
  null
 ],
 [
  "plume.froude.response_row",
  "function",
  "froude",
  188,
  217,
  "",
  "(number, mouth_peak, legacy_peak, layer_history, layer_events, mixing_history, event)",
  null
 ],
 [
  "plume.froude.finite_mouth_fr_peak",
  "function",
  "froude",
  220,
  224,
  "",
  "(values)",
  null
 ],
 [
  "plume.froude._mouth_csv_values",
  "function",
  "froude",
  227,
  260,
  "",
  "(path)",
  null
 ],
 [
  "plume.froude.load_mouth_fr_peaks",
  "function",
  "froude",
  263,
  308,
  "",
  "(series_dir, case_numbers, *, path=None)",
  null
 ],
 [
  "plume.interface_band",
  "module",
  "interface_band",
  1,
  590,
  "",
  "",
  ""
 ],
 [
  "plume.interface_band.nearest_salinity_cells",
  "function",
  "interface_band",
  14,
  31,
  "",
  "(salt, threshold)",
  null
 ],
 [
  "plume.interface_band.sum_selected_band",
  "function",
  "interface_band",
  34,
  45,
  "",
  "(values, selected, width)",
  null
 ],
 [
  "plume.interface_band.nearest_center_band_sum",
  "function",
  "interface_band",
  48,
  53,
  "",
  "(salt, values, threshold, width)",
  null
 ],
 [
  "plume.interface_band.nearest_flux_band_sum",
  "function",
  "interface_band",
  56,
  70,
  "",
  "(salt, flux, threshold, width, z_center)",
  null
 ],
 [
  "plume.interface_band.interface_band_sum",
  "function",
  "interface_band",
  73,
  99,
  "",
  "(salt, flux, threshold, width)",
  null
 ],
 [
  "plume.interface_band.profile_paths",
  "function",
  "interface_band",
  102,
  113,
  "",
  "(settings: FrComparisonSettings, case_dir)",
  null
 ],
 [
  "plume.interface_band.profile_plot_limits",
  "function",
  "interface_band",
  116,
  165,
  "",
  "(records, y_max_grid, manual_ylim, scale='log')",
  null
 ],
 [
  "plume.interface_band.plot_interface_profile",
  "function",
  "interface_band",
  168,
  193,
  "",
  "(settings: FrComparisonSettings, y, widths, summed, label, stamp, step, frame_path, xlim, ylim, quantity='Flux', ylabel=None, scale='log')",
  null
 ],
 [
  "plume.interface_band.save_interface_gif",
  "function",
  "interface_band",
  196,
  232,
  "",
  "(settings: FrComparisonSettings, frame_dir, gif_path, stamps, fps, *, case_number, frame_prefix=None)",
  null
 ],
 [
  "plume.interface_band.collect_interface_flux",
  "function",
  "interface_band",
  235,
  297,
  "",
  "(settings: FrComparisonSettings, label, case_dir)",
  null
 ],
 [
  "plume.interface_band.save_interface_flux",
  "function",
  "interface_band",
  300,
  339,
  "",
  "(settings: FrComparisonSettings, record, xlim, ylim)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_flux",
  "function",
  "interface_band",
  342,
  346,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.center_interface_band_sum",
  "function",
  "interface_band",
  349,
  368,
  "",
  "(salt, values, threshold, width, anchor)",
  null
 ],
 [
  "plume.interface_band.interface_turbulence_variables",
  "function",
  "interface_band",
  371,
  379,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.collect_interface_turbulence",
  "function",
  "interface_band",
  382,
  410,
  "",
  "(settings: FrComparisonSettings, label, case_dir, variable)",
  null
 ],
 [
  "plume.interface_band.save_interface_turbulence",
  "function",
  "interface_band",
  413,
  440,
  "",
  "(settings: FrComparisonSettings, record, variable, xlim, ylim)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_turbulence",
  "function",
  "interface_band",
  443,
  449,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.plot_interface_check",
  "function",
  "interface_band",
  452,
  483,
  "",
  "(settings: FrComparisonSettings, salt, interface, geo, label, stamp, frame_path)",
  null
 ],
 [
  "plume.interface_band.check_case_interface",
  "function",
  "interface_band",
  486,
  530,
  "",
  "(settings: FrComparisonSettings, label, case_dir)",
  null
 ],
 [
  "plume.interface_band.analyze_interface_check",
  "function",
  "interface_band",
  533,
  536,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.run_interface_batch",
  "function",
  "interface_band",
  539,
  568,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.collect_flux_cases",
  "function",
  "interface_band",
  570,
  572,
  "",
  "(settings: FrComparisonSettings)",
  null
 ],
 [
  "plume.interface_band.draw_flux_cases",
  "function",
  "interface_band",
  575,
  578,
  "",
  "(settings: FrComparisonSettings, records)",
  null
 ],
 [
  "plume.interface_band.collect_turbulence_cases",
  "function",
  "interface_band",
  581,
  584,
  "",
  "(settings: FrComparisonSettings, variable)",
  null
 ],
 [
  "plume.interface_band.draw_turbulence_cases",
  "function",
  "interface_band",
  587,
  590,
  "",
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
  "",
  "",
  ""
 ],
 [
  "plume.mouth_calibration.inlet_grid",
  "function",
  "mouth_calibration",
  15,
  27,
  "",
  "(dataset, filename='V_SOUTH')",
  null
 ],
 [
  "plume.mouth_calibration.mouth_history",
  "function",
  "mouth_calibration",
  30,
  68,
  "",
  "(dataset, *, north_face_y=19, g_prime=None, background_end_seconds=8 * 3600, ocean_salinity=35.0, river_salinity=20.0, gravity=9.81)",
  null
 ],
 [
  "plume.mouth_calibration.fit_amplitudes",
  "function",
  "mouth_calibration",
  71,
  80,
  "",
  "(rows)",
  null
 ],
 [
  "plume.mouth_calibration.estimate_amplitude",
  "function",
  "mouth_calibration",
  83,
  91,
  "",
  "(target_fr, base_speed, fit)",
  null
 ],
 [
  "plume.mouth_calibration._write_csv",
  "function",
  "mouth_calibration",
  94,
  98,
  "",
  "(path, rows)",
  null
 ],
 [
  "plume.mouth_calibration.main",
  "function",
  "mouth_calibration",
  101,
  154,
  "",
  "()",
  null
 ],
 [
  "plume.particles",
  "module",
  "particles",
  1,
  463,
  "",
  "",
  ""
 ],
 [
  "plume.particles.ParticleSnapshot",
  "class",
  "particles",
  24,
  32,
  "",
  "",
  ""
 ],
 [
  "plume.particles.read_snapshot",
  "function",
  "particles",
  35,
  58,
  "",
  "(path, *, shape_zyx, dx, dy, z_interfaces)",
  null
 ],
 [
  "plume.particles.assign_release",
  "function",
  "particles",
  61,
  78,
  "",
  "(snapshot_seconds, age_s, release_seconds, tolerance_s)",
  null
 ],
 [
  "plume.particles._category_counts",
  "function",
  "particles",
  81,
  94,
  "",
  "(path)",
  null
 ],
 [
  "plume.particles._particle_groups",
  "function",
  "particles",
  97,
  99,
  "",
  "(namelist, name)",
  null
 ],
 [
  "plume.particles.release_schedule",
  "function",
  "particles",
  102,
  126,
  "",
  "(namelist, config)",
  null
 ],
 [
  "plume.particles._snapshots",
  "function",
  "particles",
  129,
  143,
  "",
  "(config)",
  null
 ],
 [
  "plume.particles.GraveEvent",
  "class",
  "particles",
  146,
  153,
  "",
  "",
  ""
 ],
 [
  "plume.particles.read_grave_events",
  "function",
  "particles",
  156,
  162,
  "",
  "(path, verified_decoder)",
  null
 ],
 [
  "plume.particles.read_grave_csv",
  "function",
  "particles",
  165,
  174,
  "",
  "(path)",
  null
 ],
 [
  "plume.particles.exit_boundary",
  "function",
  "particles",
  177,
  190,
  "",
  "(event, config, *, tolerance_grid=0.0001)",
  null
 ],
 [
  "plume.particles._grave_cohorts",
  "function",
  "particles",
  193,
  207,
  "",
  "(events, config, releases, categories, tolerance_grid)",
  null
 ],
 [
  "plume.particles._cohort_row",
  "function",
  "particles",
  210,
  248,
  "",
  "(snapshot, selected, *, elapsed, release, start, category, count, mouth_y, salt_threshold, deaths, grave_verified)",
  null
 ],
 [
  "plume.particles.ParticleReleaseResult",
  "class",
  "particles",
  251,
  261,
  "",
  "",
  ""
 ],
 [
  "plume.particles.analyze_releases",
  "function",
  "particles",
  264,
  344,
  "",
  "(case_dir, *, elapsed_hours=(2, 4, 6), categories=('ADV', 'ADV_DIFF'), mouth_y=20.0, salt_threshold=32.0, grave_events=None, boundary_tolerance_grid=0.0001, model_version='see case RUNINFO')",
  null
 ],
 [
  "plume.particles.release_colors",
  "function",
  "particles",
  347,
  352,
  "",
  "(release_seconds)",
  null
 ],
 [
  "plume.particles.plot_release_positions",
  "function",
  "particles",
  355,
  397,
  "",
  "(result, hours, *, view, case_label, mouth_y=20.0, xy_window_grid=((60, 90), (15, 55)), colors=None)",
  null
 ],
 [
  "plume.particles.plot_release_fractions",
  "function",
  "particles",
  400,
  432,
  "",
  "(result, case_label, *, colors=None)",
  null
 ],
 [
  "plume.particles.plot_boundary_exits",
  "function",
  "particles",
  435,
  463,
  "",
  "(result, case_label, *, colors=None)",
  null
 ],
 [
  "plume.salinity_budget",
  "module",
  "salinity_budget",
  1,
  482,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget.Region",
  "class",
  "salinity_budget",
  29,
  45,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget.Region.with_halo",
  "method",
  "salinity_budget",
  38,
  45,
  "",
  "(self, ny, nx)",
  null
 ],
 [
  "plume.salinity_budget._strict_sum",
  "function",
  "salinity_budget",
  48,
  51,
  "",
  "(values, used)",
  null
 ],
 [
  "plume.salinity_budget._layer_thickness",
  "function",
  "salinity_budget",
  54,
  58,
  "",
  "(z_edges, base=None)",
  null
 ],
 [
  "plume.salinity_budget.inventory",
  "function",
  "salinity_budget",
  61,
  91,
  "",
  "(salt, wet, z_edges, area, base=None, *, strict_columns=True)",
  null
 ],
 [
  "plume.salinity_budget.side_transport",
  "function",
  "salinity_budget",
  94,
  122,
  "",
  "(flux, wet, z_edges, width, base=None)",
  null
 ],
 [
  "plume.salinity_budget.load_transport",
  "function",
  "salinity_budget",
  125,
  135,
  "",
  "(directory, stamp, region)",
  null
 ],
 [
  "plume.salinity_budget.face_layer_base",
  "function",
  "salinity_budget",
  138,
  162,
  "",
  "(base, core, side, wet, z_edges, *, method, velocity=None)",
  null
 ],
 [
  "plume.salinity_budget._horizontal_rates",
  "function",
  "salinity_budget",
  165,
  195,
  "",
  "(transport, z_edges, dx, dy, shape, *, use_base, bases=None, core=None, face_method='centered', water=False)",
  null
 ],
 [
  "plume.salinity_budget._vertical_flux",
  "function",
  "salinity_budget",
  198,
  207,
  "",
  "(transport, salt, wet, centers)",
  null
 ],
 [
  "plume.salinity_budget.budget_history",
  "function",
  "salinity_budget",
  210,
  372,
  "",
  "(stamps, seconds, read_salinity, z_edges, dx, dy, core, *, max_gap_seconds, read_transport=None, analyze_plume=False, target=32.0, classify_layer=False, s_ref=35.0, mouth=None, distance_cuts=(), face_base_method=None)",
  null
 ],
 [
  "plume.salinity_budget.layer_distance_zones",
  "function",
  "salinity_budget",
  375,
  381,
  "",
  "(shape, dx, dy, mouth, cuts)",
  null
 ],
 [
  "plume.salinity_budget.layer_indicators",
  "function",
  "salinity_budget",
  384,
  424,
  "",
  "(salt, wet, z_edges, base, state, dx, dy, s_ref, mouth, distance_cuts)",
  null
 ],
 [
  "plume.salinity_budget.time_integral",
  "function",
  "salinity_budget",
  427,
  440,
  "",
  "(seconds, values, max_gap_seconds)",
  null
 ],
 [
  "plume.salinity_budget.event_budget",
  "function",
  "salinity_budget",
  443,
  474,
  "",
  "(history, start, end, max_gap_seconds, target=32.0)",
  null
 ],
 [
  "plume.salinity_budget.write_rows",
  "function",
  "salinity_budget",
  477,
  482,
  "",
  "(path, rows)",
  null
 ],
 [
  "plume.salinity_budget_io",
  "module",
  "salinity_budget_io",
  1,
  348,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io._clock_seconds",
  "function",
  "salinity_budget_io",
  15,
  23,
  "",
  "(stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io._interval_seconds",
  "function",
  "salinity_budget_io",
  26,
  31,
  "",
  "(interval: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.stamp_to_seconds",
  "function",
  "salinity_budget_io",
  34,
  39,
  "",
  "(stamp: str, *, start_stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.OutputTime",
  "class",
  "salinity_budget_io",
  42,
  45,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.select_budget_events",
  "function",
  "salinity_budget_io",
  48,
  83,
  "",
  "(available_by_case, events, time_selection)",
  null
 ],
 [
  "plume.salinity_budget_io.RunConfig",
  "class",
  "salinity_budget_io",
  86,
  112,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.read_run_config",
  "function",
  "salinity_budget_io",
  115,
  175,
  "",
  "(case_dir: str | Path)",
  "RunConfig"
 ],
 [
  "plume.salinity_budget_io._region_slice",
  "function",
  "salinity_budget_io",
  178,
  186,
  "",
  "(bounds: slice, size: int, axis: str)",
  "slice"
 ],
 [
  "plume.salinity_budget_io._map_field",
  "function",
  "salinity_budget_io",
  189,
  196,
  "",
  "(path, shape, allowed_dtypes)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase",
  "class",
  "salinity_budget_io",
  199,
  348,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.open",
  "method",
  "salinity_budget_io",
  212,
  240,
  "",
  "(cls, case_dir: str | Path, *, model_version: str, acknowledge_ssh_omission: bool)",
  "'FixedReferenceCase'"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase._selection",
  "method",
  "salinity_budget_io",
  242,
  244,
  "",
  "(self, x_slice: slice, y_slice: slice)",
  "tuple[slice, slice, slice]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_wet_mask",
  "method",
  "salinity_budget_io",
  246,
  250,
  "",
  "(self, *, x_slice: slice=slice(None), y_slice: slice=slice(None))",
  "NDArray[np.bool_]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_salinity",
  "method",
  "salinity_budget_io",
  252,
  261,
  "",
  "(self, stamp: str, *, x_slice: slice=slice(None), y_slice: slice=slice(None))",
  "tuple[NDArray[np.float64], NDArray[np.bool_]]"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase._elapsed_seconds",
  "method",
  "salinity_budget_io",
  263,
  268,
  "",
  "(self, stamp: str)",
  "int"
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.field_path",
  "method",
  "salinity_budget_io",
  270,
  278,
  "",
  "(self, variable, stamp, *, mean=False)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.read_field",
  "method",
  "salinity_budget_io",
  280,
  307,
  "",
  "(self, variable, stamp, *, face_side=None)",
  null
 ],
 [
  "plume.salinity_budget_io.FixedReferenceCase.output_times",
  "method",
  "salinity_budget_io",
  309,
  348,
  "",
  "(self, variables: tuple[str, ...]=('S',), *, require_same: bool=True, mean: bool=False)",
  "tuple[OutputTime, ...]"
 ],
 [
  "plume.salinity_interface",
  "module",
  "salinity_interface",
  1,
  209,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_interface._increasing_coordinates",
  "function",
  "salinity_interface",
  8,
  17,
  "",
  "(values, name)",
  null
 ],
 [
  "plume.salinity_interface.LayerColumn",
  "class",
  "salinity_interface",
  20,
  25,
  "",
  "",
  ""
 ],
 [
  "plume.salinity_interface.plume_base",
  "function",
  "salinity_interface",
  28,
  81,
  "",
  "(salinity, wet, z_edges, target=32.0, *, classify=False)",
  null
 ],
 [
  "plume.salinity_interface._horizontal_centers",
  "function",
  "salinity_interface",
  84,
  90,
  "",
  "(widths, count, name)",
  null
 ],
 [
  "plume.salinity_interface._sample_at_base",
  "function",
  "salinity_interface",
  93,
  127,
  "",
  "(values, coordinates, base, tracer_z, dry_count)",
  null
 ],
 [
  "plume.salinity_interface.interface_exchange",
  "function",
  "salinity_interface",
  130,
  209,
  "",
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
  "",
  "",
  ""
 ],
 [
  "plume.transient.pulse_scale",
  "function",
  "transient",
  19,
  37,
  "",
  "(seconds, speed)",
  null
 ],
 [
  "plume.transient.forcing_scale",
  "function",
  "transient",
  40,
  52,
  "",
  "(dataset, wet_mouth)",
  null
 ],
 [
  "plume.transient.front_distance",
  "function",
  "transient",
  55,
  81,
  "",
  "(surface, wet, x, y, target)",
  null
 ],
 [
  "plume.transient.binned_mean",
  "function",
  "transient",
  84,
  95,
  "",
  "(values, coordinate, edges, active)",
  null
 ],
 [
  "plume.transient._sum_on_grid",
  "function",
  "transient",
  98,
  100,
  "",
  "(array, mask)",
  null
 ],
 [
  "plume.transient._sample_diffusive_flux",
  "function",
  "transient",
  103,
  114,
  "",
  "(salt, diffusivity, wet, centers, base, state)",
  null
 ],
 [
  "plume.transient._layer_average",
  "function",
  "transient",
  117,
  122,
  "",
  "(salt, wet, z_edges, base)",
  null
 ],
 [
  "plume.transient.summarize_case",
  "function",
  "transient",
  125,
  229,
  "",
  "(dataset, stamps, *, x_index, target, s_ref, cuts, mouth_xy=None, coordinate_bins=None, layer_at=None, exchange_transport=None, max_gap_seconds=None)",
  null
 ],
 [
  "plume.transient._heatmap",
  "function",
  "transient",
  232,
  235,
  "",
  "(figure, axis, t, coordinates, field, label, **colors)",
  null
 ],
 [
  "plume.transient.summary_figures",
  "function",
  "transient",
  238,
  292,
  "",
  "(data, phase=None)",
  null
 ],
 [
  "plume.transient.pulse_metrics",
  "function",
  "transient",
  295,
  319,
  "",
  "(data, phase, max_gap_seconds, event=None)",
  null
 ],
 [
  "plume.transient.comparison_figures",
  "function",
  "transient",
  322,
  337,
  "",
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
