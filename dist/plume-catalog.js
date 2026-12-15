/* research-history: plume.vertical_flux */
const legacyPlumeSource = "https://github.com/Yuto-wati/river-plume-research/blob/d647d8d1f43789291e7461ebd81c23f183446a47/analysis/src/plume/";
const plumeCatalog = Object.fromEntries([
  ["plume", "module", "Fr解析で共有するモジュールをまとめたパッケージです。", "plume-package"],
  ["plume.fr_paths", "module", "系列の場所を選び、ケース番号を入れたファイル名を組み立てます。", "plume-result-path"],
  ["plume.fr_forcing", "module", "河口で与える流速や塩分の条件を、定常対照と比較します。", "control-check"],
  ["plume.column_transport", "module", "格子の面を通る水と塩分の量から、水柱の出入りを調べます。", "volume-transport"],
  ["plume.freshwater_events", "module", "淡水の収支を時刻ごとに積分し、指定期間や対照との差を集計します。", "fw-cumulative"],
  ["plume.freshwater_flux", "module", "格子の面を通る淡水を、流速と塩分の拡散の両方から計算します。", "fw-face-flux"],
  ["plume.freshwater_storage", "module", "水の体積と塩分から、セルの淡水量を集計します。", "fw-fraction"],
  ["plume.freshwater_transport", "module", "流速の面配置を選び、淡水の分布と輸送を診断します。", "fw-zone-budget"],
  ["plume.froude", "module", "河口や層内のフルード数と、1を超える範囲を求めます。", "layer-froude"],
  ["plume.kinaco_io", "module", "格子の形とデータ型を使って、バイナリに保存した数値を読みます。", "region-inventory"],
  ["plume.mouth_calibration", "module", "河口の断面を読み、使う流速とフルード数の基準を照合します。", "mouth-detect"],
  ["plume.salinity_budget", "module", "範囲の塩分・淡水・体積を足し、境界から出入りした量と比べます。", "budget-residual"],
  ["plume.salinity_budget_io", "module", "格子や時刻の情報を読み出し、各ケースに共通する時刻を選びます。", "plume-output-time"],
  ["plume.salinity_interface", "module", "塩分32をまたぐ高さを探し、表層からつながる層を分類します。", "classify-column"],
  ["plume.section_views", "module", "塩分や流速などの表層・断面を読み、描画と保存を共通化します。", "plume-section-config"],
  ["plume.transient", "module", "パルスのピークと幅を決め、時間変化やケース比較を図にします。", "normalized-time"],
  ["plume.vertical_flux", "module", "研究コードでは2026年12月10日の出力の整理で削除されたモジュールです。以前の鉛直拡散フラックスの計算は教材で練習できます。", "plume-shared-flux"],
  ["plume.vertical_mixing", "module", "塩分勾配と拡散係数から混合を計算し、体積を掛けて集計します。", "chi-volume"],
  ["plume.fr_paths.resolve_fr_dir", "function", "フルパスや系列名から、RUNINFOが入ったケースを持つ系列フォルダーを決めます。", "plume-keyword-only"],
  ["plume.fr_paths.resolve_case_selection", "function", "ケース番号を整数キー、ケースのパスを値にした辞書を番号順に返します。", "plume-case-dict"],
  ["plume.fr_paths.result_path", "function", "元のファイル名の拡張子の前にケース番号を付け、新しいPathを返します。", "plume-result-path"],
  ["plume.fr_paths.resolve_control_dir", "function", "系列の中のconstを優先し、旧Frでconstがない場合は従来の対照の場所を選びます。", "plume-case-dict"],
  ["plume.fr_paths.comparison_case_tag", "function", "比較するケース番号の重複を除き、1-3のように小さい順でつなぎます。", "plume-result-path"],
  ["plume.section_views.SectionViews", "class", "格子数、見る面の位置、時刻の範囲や描画設定をひとまとめに持ちます。", "plume-section-config"],
  ["plume.section_views.SectionViews.process_variable", "method", "変数と面の名前を受け取り、時刻順にデータを読み、図や集計を作ります。", "kinaco-fr-plume-reading"],
  ["plume.salinity_budget.Region", "class", "x0以上x1未満、y0以上y1未満の四つの番号で、集計する水域を囲みます。", "region-inventory"],
  ["plume.salinity_budget.layer_distance_zones", "function", "河口からの距離に沿って水域を区画へ振り分けます。", "zone-radial"],
  ["plume.salinity_budget_io.OutputTime", "class", "ファイル名に使う時刻ラベルと計算に使う秒の整数を一組にします。", "plume-output-time"],
  ["plume.salinity_budget_io.FixedReferenceCase", "class", "一つのケースの格子・塩分などを、固定の基準格子で読めるようにします。", "region-inventory"],
  ["plume.salinity_budget_io.select_budget_events", "function", "時刻を切り出し、ケース間で共通の時刻から収支を比べる期間を選びます。", "slice-setting"],
  ["plume.vertical_flux.vertical_diffusive_flux", "function", "2026年12月10日に研究コードから削除された関数です。以前は上下の塩分勾配と拡散係数から、界面ごとの鉛直拡散フラックスを返しました。", "plume-shared-flux"],
  ["plume.froude.load_mouth_fr_peaks", "function", "ケースごとの河口フルード数のピークを、既存の結果から探して読みます。", "lag-peak"],
  ["plume.column_transport.ColumnRun", "class", "格子の流速やマスクを読み、ケースごとの面の配置と輸送を調べる入口です。", "diagnose-face"],
  ["plume.transient.summarize_case", "function", "ケースの時間ごとの層の指標や混合量を、図にするためにまとめます。", "kinaco-fr-transient-summary"]
].map(([name, kind, purpose, lesson]) => {
  const module = name.split(".")[1] || "__init__";
  const id = lesson.startsWith("kinaco-") ? lesson : "kinaco-fr-step-" + lesson;
  return [name, {kind, purpose, id, url: legacyPlumeSource + module + ".py"}];
}));

const plumeSignatures = {
  "plume.fr_paths.resolve_fr_dir": "(fr_dir: str | Path | None = None, *, series: str | None = None) -> Path",
  "plume.fr_paths.resolve_case_selection": "(fr_dir: str | Path, case_number: int | str | None = None, case_numbers=None, *, control_dir: str | Path | None = None) -> dict[int, Path]",
  "plume.fr_paths.result_path": "(path: str | Path, case_number: int | str) -> Path",
  "plume.fr_paths.resolve_control_dir": "(fr_dir: str | Path) -> Path",
  "plume.fr_paths.comparison_case_tag": "(case_numbers) -> str",
  "plume.section_views.SectionViews": "(nx, ny, nz, x_index, surface_index, raw_dtype, kinaco_python_dir, run_delta_includes_metric, time_selection, grid_layout, plot_settings, shear2_min, ri_reference, fps, figsize, dpi, contour_salinity, make_png, make_gif, save_arrays, decade_colorbar_ticks=False, ri_contour_color='black', ri_contour_linewidth=1.2)",
  "plume.section_views.SectionViews.process_variable": "(self, variable, views, case_dir, analysis_dir, case_number)",
  "plume.salinity_budget.Region": "(x0: int, x1: int, y0: int, y1: int)",
  "plume.salinity_budget_io.OutputTime": "(stamp: str, seconds: int)",
  "plume.salinity_budget_io.select_budget_events": "(available_by_case, events, time_selection)",
  "plume.vertical_flux.vertical_diffusive_flux": "(S_cross, K_cross, wet, z_center, z_grad)",
  "plume.froude.load_mouth_fr_peaks": "(series_dir, case_numbers, *, path=None)"
};

for (const [name, kind, shard, start, end, summary, signature, returns, sourceUrl] of plumeSourceRows) {
  const existing = plumeCatalog[name];
  const internal = name.split(".").slice(1).some(part => part.startsWith("_"));
  plumeCatalog[name] = {...existing, kind, shard, start, end, internal,
    purpose: existing?.purpose ?? (summary || "研究コードの " + name.split(".").at(-1) + " の定義、行番号と関連する呼び出しを確認できます。"),
    url: sourceUrl ?? legacyPlumeSource + shard + ".py#L" + start + "-L" + end};
  if (signature) plumeSignatures[name] = signature + (returns ? " -> " + returns : "");
}
