const frLearningPaths = [
  {
    id: "notebook-settings", title: "解析Notebookの構成と設定セルを読む",
    steps: [
      ["cell-order", "設定・定義・実行の順番"],
      ["upper-settings", "大文字の設定名"],
      ["setting-in-function", "関数が設定を読む時点"],
      ["none-means-auto", "None で保存先を自動選択"],
      ["single-over-list", "一つのケースを優先"],
      ["series-from-path", "作業場所から系列を選ぶ"],
      ["save-or-show", "図の表示とファイル保存"],
      ["flag-switch", "真偽値で処理を切り替える"],
      ["slice-setting", "処理する時刻の範囲"],
      ["unused-setting", "この解析が読む設定"]
    ]
  },
  {
    id: "case-config", title: "Frフォルダと実験ケースを選ぶ",
    steps: [
      ["path-priority", "明示した場所と環境変数の優先順"],
      ["configured-path", "相対パスの出発点"],
      ["parent-search", "現在地から近い親へ"],
      ["toml-value", "TOMLから値を1つ読む"],
      ["case-number", "フォルダ名からケース番号を選ぶ"]
    ]
  },
  {
    id: "surface-api", title: "表層塩分と海域マスクを読み込む",
    steps: [
      ["stamp-match", "ファイル名が最後まで一致するか"],
      ["surface-layer", "zの位置で表層を選ぶ"],
      ["surface-bytes", "格子数と1点のバイト数からファイルの長さを求める"],
      ["wet-missing", "海域のうち値が欠けた場所を選ぶ"]
    ]
  },
  {
    id: "align-cases", title: "複数ケースの時刻をそろえる",
    steps: [
      ["match-stamp", "順番に頼らず、同じ時刻名で対応づける"],
      ["same-times", "全時刻が一致するかを確かめる"],
      ["common-times", "すべてのケースに共通する時刻を選ぶ"],
      ["slice-common", "共通時刻を求めたあとに範囲を選ぶ"]
    ]
  },
  {
    id: "compare-contours", title: "ケースごとの格子で32 psu等値線を重ねる",
    steps: [
      ["contour-crossing", "2点の間で値が32になる位置"],
      ["contour-level", "線を描ける範囲に32が入る条件"],
      ["contour-case-grid", "ケースごとの座標を同じ図に渡す"],
      ["contour-connected", "欠測の間に実際に線が引けたかを調べる"],
      ["contour-corner-mask", "欠測を含む四角を塗りつぶしから除く"]
    ]
  },
  {
    id: "mouth-options", title: "河口流量とフルード数の設定を選ぶ",
    steps: [
      ["cell-average", "区画を同じ重さで平均する"],
      ["mean-option", "指定された平均値を選ぶ"],
      ["froude-number", "2つの速さからフルード数を求める"],
      ["froude-if-configured", "設定があるときだけ結果に欄を加える"]
    ]
  },
  {
    id: "vertical-flux", title: "鉛直塩分フラックスを計算する",
    steps: [
      ["dz", "隣り合う層の高さの差"],
      ["gradient", "高さ1 mあたりに塩分が変わる量"],
      ["midpoint", "2つの層のちょうど中間の高さ"],
      ["fraction", "2点の間でどこまで進んだかを割合で表す"],
      ["interpolate", "割合から途中の拡散係数を求める"],
      ["flux-sign", "塩分が移る向きと量を求める"],
      ["pair-wet", "上下両方が水の場所だけを選ぶ"],
      ["interval-rows", "鉛直方向の距離を各行のすべての列に使う"]
    ]
  },
  {
    id: "plume-reading", title: "研究Notebookが呼ぶplumeパッケージを読む",
    steps: [
      ["plume-package", "パッケージとモジュールの配置"],
      ["plume-qualified-import", "フルネームの import"],
      ["plume-from-import", "from import で名前を選ぶ"],
      ["plume-import-alias", "as で別名を付ける"],
      ["plume-import-group", "丸括弧で複数の名前を読む"],
      ["plume-src-search", "src を探索先に加える"],
      ["plume-output-time", "OutputTime の時刻を読む"],
      ["plume-type-hints", "引数と戻り値の型を読む"],
      ["plume-keyword-only", "キーワード専用引数を渡す"],
      ["plume-result-path", "結果のファイル名を組み立てる"],
      ["plume-case-dict", "ケース番号から場所を引く"],
      ["plume-section-config", "SectionViews に設定をまとめる"],
      ["plume-shared-flux", "鉛直拡散フラックスの共通関数を使う"]
    ]
  },
  {
    id: "research-syntax", title: "文法編①｜研究コードのデータの持ち方",
    steps: [
      ["grammar-counter", "Counterで同じ種類の個数を数える"],
      ["grammar-defaultdict", "初めてのグループに空リストを作る"],
      ["grammar-bisect", "同じ値の右側に入る位置を求める"],
      ["grammar-mapping-proxy", "設定を読み取り専用の対応表にする"],
      ["grammar-default-factory", "fieldの既定値を作る関数を渡す"],
      ["grammar-class-factory", "クラスメソッドで値の別の作り方を用意する"],
      ["grammar-structured-dtype", "NumPyの構造化dtypeから欄を名前で読む"],
      ["grammar-filename-regex", "ファイル名全体が時刻の形と合うか調べる"],
      ["grammar-toml-values", "TOMLの値を設定の辞書に読む"],
      ["grammar-calendar-date", "dateで暦上の一日を表す"]
    ]
  },
  {
    id: "research-flow", title: "文法編②｜研究コードの処理の流れ",
    steps: [
      ["grammar-yield", "yieldで断面を一つ渡し、次の呼び出しまで待つ"],
      ["grammar-null-writer", "保存しない場合も同じwithブロックを使う"],
      ["grammar-shape-guard", "配列の形を最初に確かめ、合わなければ止める"],
      ["grammar-recover-cleanup", "読み込めない候補を飛ばし、後片付けは毎回行う"],
      ["grammar-warn", "警告で続行中の制約を伝える"],
      ["grammar-assignment-expression", ":=で値を覚えながら条件を調べる"],
      ["grammar-star-sets", "星印で集合を一つずつ引数に渡す"],
      ["grammar-add-argument", "コマンドで受け取る名前と型を登録する"],
      ["grammar-parse-args", "ブラウザでコマンドの引数をリストから読む"],
      ["grammar-parser-error", "コマンドの値が条件外ならparser.errorで止める"],
      ["grammar-main-entry", "ファイルを直接実行したときだけ入口を呼ぶ"],
      ["grammar-test-array", "一時フォルダーで書き出した配列を検査する"]
    ]
  },
  {
    id: "column-budget", title: "箱の出入りで全水柱の収支を確かめる",
    steps: [
      ["cgrid-faces", "セルと面の数を数える"],
      ["compact-face", "保存されなかった端を戻す"],
      ["face-mask", "両側が水の面を選ぶ"],
      ["diagnose-face", "閉じた面から保存方向を診断する"],
      ["volume-transport", "面を通る水の輸送を求める"],
      ["face-salinity", "面の塩分を中心平均と風上で決める"],
      ["freshwater-transport", "淡水の輸送に直す"],
      ["region-inventory", "箱の中の量を足す"],
      ["mouth-detect", "水域と塩分から河口を選ぶ"],
      ["trapezoid-integral", "隣の時刻の平均で積分する"],
      ["budget-residual", "増えた量と出入りを比べる"],
      ["mean-output", "平均済みの出力を積分する"]
    ]
  },
  {
    id: "saved-flux", title: "保存済みフラックスの時刻と座標を照合する",
    steps: [
      ["recorded-stamps", "処理の記録にない古い時刻を外す"],
      ["flux-file-name", "断面番号と時刻からファイル名を組み立てる"],
      ["section-id", "保存側と今回の断面番号を比べる"],
      ["coordinate-shape", "高さを比べる前に配列の形を調べる"],
      ["coordinate-close", "許せる誤差で高さを照合する"]
    ]
  },
  {
    id: "interface-band", title: "比較用｜旧方式で層の間の塩分境界を集計する",
    steps: [
      ["band-crossing", "塩分が32をまたぐ場所を判定する"],
      ["band-positions", "水平方向の列を保って境界の行番号を取り出す"],
      ["band-width", "境界の上下で選ぶ行の範囲"],
      ["band-union", "重なる行を一度だけ数える"],
      ["band-signed-sum", "選んだ値を符号つきで足す"],
      ["band-missing", "選んだ場所に欠測がある列を見分ける"],
      ["band-empty", "境界なしと、足した結果が0の列を区別する"]
    ]
  },
  {
    id: "interface-nearest", title: "最新版｜32 psuに最も近い水域セルの上下を集計する",
    steps: [
      ["nearest-water-range", "有限な水域塩分の範囲に32が入るか確かめる"],
      ["nearest-salt-distance", "塩分の32との差を絶対値で比べる"],
      ["nearest-column-cell", "範囲が合う列から、最も近いセルを一つ選ぶ"],
      ["nearest-flux-height", "層の中間にあるフラックスの位置を高さで選ぶ"],
      ["nearest-log-limits", "ケース間で同じ対数グラフの目盛りを使う"]
    ]
  },
  {
    id: "plume-layer", title: "32 psuの層を見つけて広がりと交換を測る",
    steps: [
      ["surface-connected", "表層から続くセルを選ぶ"],
      ["interpolate-base", "32 psuの高さを内挿する"],
      ["classify-column", "水柱を五つに分ける"],
      ["cut-cell", "下端より上だけを数える"],
      ["layer-area", "層の面積と等価半径"],
      ["layer-salinity", "層の平均塩分"],
      ["reach", "河口からの最大到達距離"],
      ["zone-offshore", "沖向きの区画"],
      ["zone-radial", "同心円の区画"],
      ["undefined-propagates", "未定義の列がある場合"],
      ["base-motion", "界面の時間変化"],
      ["slope-advection", "傾きに沿う水平移流"],
      ["exchange-sum", "四項の和と交換"],
      ["face-base", "横の面での下端"]
    ]
  },
  {
    id: "freshwater-mixing", title: "増やした淡水の行先と混ざる量を測る",
    steps: [
      ["fw-fraction", "基準塩分と淡水の割合"],
      ["fw-depth-split", "深さの境目をまたぐセル"],
      ["fw-bands", "塩分帯ごとに集計"],
      ["fw-thickness-map", "列の淡水量を厚さに換算"],
      ["fw-face-flux", "移流と拡散を合わせる"],
      ["fw-cumulative", "流入の累積"],
      ["fw-zone-budget", "区画の境界で流れの向きを数える"],
      ["control-check", "対照実験との条件の照合"],
      ["control-fraction", "増えた淡水の配分"],
      ["chi-kz-center", "上下の拡散係数を平均する"],
      ["chi-formula", "塩分勾配からχを求める"],
      ["chi-volume", "体積で混合量に直す"],
      ["chi-bands", "平均塩分で混合の帯を選ぶ"],
      ["sp-decomposition", "層平均塩分の変化を三項に分ける"]
    ]
  },
  {
    id: "transient-summary", title: "フルード数の地図とパルスへの応答をまとめる",
    steps: [
      ["linear-eos", "線形の状態方程式から換算重力"],
      ["eos-defaults", "物理定数と既定値"],
      ["center-velocity", "面の流速を中心へ移す"],
      ["weighted-mean", "層の厚さで重み付けする"],
      ["layer-froude", "層内フルード数の地図"],
      ["supercritical-area", "Frが1を超える面積"],
      ["save-maps", "時刻付きの配列を保存する"],
      ["half-width", "ピーク時刻と半振幅幅"],
      ["normalized-time", "幅を使って時刻をそろえる"],
      ["hovmoller", "時刻と座標を色の図にする"],
      ["front-distance", "前線までの符号付き距離"],
      ["binned-mean", "区間ごとの平均"],
      ["lag-peak", "ピークまでの遅れ"],
      ["case-scatter", "ケースを散布図で比べる"]
    ]
  },
  {
    id: "particles", title: "ロジック編①｜粒子の放出と境界からの流出を集計する",
    steps: [
      ["particle-record", "ファイルの長さと粒子の個数"],
      ["particle-grid-position", "セル番号とセル内位置"],
      ["particle-read", "粒子の位置をメートルに直す"],
      ["particle-birth", "年齢から生まれた時刻を求める"],
      ["particle-assign-release", "放出時刻と粒子を対応づける"],
      ["particle-release-schedule", "放出の時刻を並べる"],
      ["particle-grave-csv", "消失記録のCSVを読む"],
      ["particle-open-boundary", "開いている境界を判定する"],
      ["particle-present", "残っている粒子の割合"],
      ["particle-exit-fraction", "確認済みの流出割合"],
      ["particle-event-prefix", "その時刻までの流出だけを集計"],
      ["particle-release-colors", "放出時刻と色の対応表を作る"],
      ["particle-position-plot", "放出から同じ時間の位置を描く"],
      ["particle-fraction-plot", "経過時間ごとの割合を描く"],
      ["particle-boundary-plot", "検証済みの境界別流出を描く"]
    ]
  },
  {
    id: "comparison-logic", title: "ロジック編②｜ケースを比べて界面帯を集計する",
    steps: [
      ["comparison-settings", "ケース比較の設定を一つにする"],
      ["comparison-list-files", "時刻とファイルを対応づける"],
      ["comparison-align", "時刻の違いを扱う"],
      ["comparison-metric", "格子幅に掛ける倍率を読む"],
      ["comparison-load-geometry", "層の端の高さを読む"],
      ["comparison-collect-mouth", "河口の数値を時刻別に保存する"],
      ["comparison-reload-mouth", "保存した数値を読み戻す"],
      ["comparison-draw-mouth", "図にする列を選ぶ"],
      ["comparison-nearest-cell", "基準値に最も近いセルを選ぶ"],
      ["comparison-crossing-band", "またぐ面をすべて足す"],
      ["comparison-center-band", "境界の上または下のセルを足す"],
      ["comparison-nearest-flux", "最近傍セルに近い面を選ぶ"],
      ["comparison-profile-limits", "共通の表示範囲を作る"],
      ["comparison-profile-frame", "各時刻の棒グラフを保存する"],
      ["comparison-profile-gif", "選んだ時刻を順にGIFにする"]
    ]
  },
  {
    id: "settings-logic", title: "ロジック編③｜実験の流入と設定の要約を作る",
    steps: [
      ["settings-gaussian", "背景流速へ増水を重ねる"],
      ["settings-added-volume", "背景分を除いて体積を計算する"],
      ["settings-bisect-width", "二分法で目標体積に合わせる"],
      ["settings-sigma", "幅を標準偏差へ換算する"],
      ["settings-fwhm", "ガウス形の半値全幅を求める"],
      ["settings-write-section", "断面をバイナリに保存する"],
      ["settings-read-runinfo", "RUNINFOから設定群を読む"],
      ["settings-default-fields", "指定しなかった欄を残す"],
      ["settings-seconds", "時間の表記を秒に直す"],
      ["settings-face-area", "南端の区画の面積を求める"],
      ["settings-inflow-metrics", "入力から流量とFrを見積もる"],
      ["settings-sampled-width", "時系列から半値全幅を読む"],
      ["settings-particle-csv", "粒子CSVで種類と座標を読む"],
      ["settings-particle-total", "投入数を数える"],
      ["settings-report-table", "Markdownの設定表を作る"],
      ["settings-save-report", "要約ファイルを置き換える"]
    ]
  },
  {
    id: "section-methods", title: "ロジック編④｜断面Notebookの読込・保存・図を組み立てる",
    steps: [
      ["section-list-files", "時刻別のファイルを集める"],
      ["section-selected-stamps", "並べた時刻から範囲を選ぶ"],
      ["section-size-check", "形と型からバイト数を確かめる"],
      ["section-read-view", "表層や断面を取り出す"],
      ["section-ssh-view", "二次元のSSHを読む"],
      ["section-raw-array", "指定した型で読込専用に開く"],
      ["section-edges-centers", "層の端と中心の高さ"],
      ["section-mask-values", "陸と無効値を除いた写し"],
      ["section-mask-io", "値とマスクの形をそろえる"],
      ["section-surface-io", "表層と水域のマスクを読む"],
      ["section-output-folder", "断面と表層で保存先を分ける"],
      ["section-prepare-output", "座標と解析条件を保存する"],
      ["section-analysis-path", "ケースの結果フォルダー"],
      ["fr-result-dir", "条件をフォルダー名にする"],
      ["fr-result-path", "拡張子とケース番号で保存先を決める"],
      ["fr-existing-result", "保存済みの番号付きファイルを探す"],
      ["section-summary-row", "有限なセルの統計を作る"],
      ["section-unweighted-mean", "単純平均と面積加重を使い分ける"],
      ["section-writer-for", "GIFを書くかどうかを設定する"],
      ["section-plot-copy", "描画のために配列を写す"],
      ["section-finish-summary", "時刻ごとの記録をCSVに書く"],
      ["section-process-order", "一時刻ずつ処理する順番"],
      ["section-process-cases", "ケースごとに処理する"],
      ["section-draw-saved", "保存済みの配列から図を作る"]
    ]
  },
  {
    id: "budget-functions", title: "ロジック編⑤｜研究コードの収支関数を使う",
    steps: [
      ["budget-open-case", "前提を明記して固定格子を開く"],
      ["budget-stamp-seconds", "開始からの経過秒に直す"],
      ["budget-region-halo", "領域と周囲1セルを読む"],
      ["budget-detect-mouth", "河口の位置と範囲を受け取る"],
      ["budget-face-mask", "軸ごとの面を選ぶ"],
      ["budget-expand-compact", "省かれた面を補う"],
      ["budget-boundary-salinity", "境界塩分の設定を読む"],
      ["budget-time-integral", "積分値と有効な時間の割合"],
      ["budget-callback", "時刻別の読み込みを関数で渡す"],
      ["budget-event-endpoints", "イベントの端点を照合する"],
      ["budget-column-history", "方法ごとの時系列を得る"],
      ["budget-diagnose-cases", "閉じた面を複数時刻で診断する"],
      ["budget-column-events", "方法とイベントの組ごとに記録する"],
      ["budget-display-warning", "残差が大きい場合の警告"],
      ["budget-write-rows", "収支の記録をCSVにする"],
      ["budget-save-diagnostics", "ケース番号付きでまとめる"],
      ["budget-plume-base", "層の底の高さを受け取る"],
      ["budget-plume-classify", "海底・層なし・欠測を区別する"],
      ["budget-interface-exchange", "指定した時刻の交換を得る"]
    ]
  },
  {
    id: "freshwater-functions", title: "ロジック編⑥｜研究コードの淡水収支と混合を計算する",
    steps: [
      ["fwf-face-align", "メートルの指定を面に合わせる"],
      ["fwf-mouth-cuts", "河口から沖へ区切りを置く"],
      ["fwf-depth-warning", "深さが面に合わないときの警告"],
      ["fwf-face-shapes", "x面・y面の形を確認する"],
      ["fwf-negative-storage", "高塩分による負の淡水寄与"],
      ["fwf-storage-bands", "塩分帯ごとの淡水を得る"],
      ["fwf-snapshot", "1時刻の記録と厚さの地図"],
      ["fwf-sign-convention", "流入と流出の符号をそろえる"],
      ["fwf-cumulative", "時刻ごとの淡水収支を積算する"],
      ["fwf-running-relative", "それまでの最大残差で相対値を作る"],
      ["fwf-event-endpoints", "イベントの端点を照合する"],
      ["fwf-control-forcing", "増水前の条件を照合する"],
      ["fwf-control-difference", "定常との差と配分を求める"],
      ["mixf-dissipation", "χ・高さ・平均塩分を受け取る"],
      ["mixf-snapshot", "1時刻の混合を帯ごとに積分する"],
      ["mixf-cumulative-nan", "混合の累積で欠測を残す"],
      ["mixf-tendencies", "塩分の変化を3項で読む"]
    ]
  },
  {
    id: "froude-functions", title: "ロジック編⑦｜研究の河口Fr・層内Frとパルス応答を確かめる",
    steps: [
      ["frf-salinity-ratio", "研究で既定の換算重力"],
      ["frf-two-gravities", "二つの換算重力でFrを比べる"],
      ["frf-layer-gprime", "各水柱の換算重力を読む"],
      ["frf-mouth-face-index", "河口の面番号と配列の添字"],
      ["frf-linear-eos-none", "線形EOSの有無を確かめる"],
      ["frf-eos-dict", "係数の辞書を渡す"],
      ["frf-mouth-area-mean", "面積加重と単純平均を選ぶ"],
      ["frf-mouth-coverage", "欠測時の面積の割合を受け取る"],
      ["frf-south-velocity", "流入断面を順番に受け取る"],
      ["frf-forcing-scale", "強制のピークと幅を求める"],
      ["frf-layer-case", "時刻別のFrの地図と面積を保存"],
      ["frf-pulse-metrics", "ピーク・遅れ・積分を読む"],
      ["frf-response-row", "同じイベントの応答をまとめる"],
      ["frf-summary-figures", "図を名前で選ぶ"],
      ["frf-comparison-figures", "ケースを散布図で比べる"]
    ]
  },
  {
    id: "notebook-glue", title: "ロジック編⑧｜Notebookの読み込み・保存・図の流れを書く",
    steps: [
      ["glue-list-output", "Notebookのファイル一覧から時刻名だけを取り出す"],
      ["glue-match-times", "塩分と拡散係数の時刻が違うときに不足を確かめる"],
      ["glue-read-cross", "xを一つ選んで断面だけをコピーする"],
      ["glue-z-from-metric", "層厚倍率から層端・層中心・勾配点を受け取る"],
      ["glue-compute-then-save", "計算した断面を時刻ごとのファイルに保存する"],
      ["glue-plot-saved-flux", "保存した時刻一覧の順でフラックスの図を作る"],
      ["glue-values-column", "辞書の各行から同じ名前の列を取り出す"],
      ["glue-write-records", "全行に出る列名を集めてCSVにする"],
      ["glue-condition-folder", "日時と識別子が入る条件フォルダーを一度だけ作る"],
      ["glue-save-settings", "使用した基準塩分と時刻の選択をJSONに残す"],
      ["glue-layer-residual", "上下の層で上向き輸送の符号を逆にする"],
      ["glue-thinning", "時刻を間引いても最後の観測を残す"],
      ["glue-demo-case", "答えを用意できる合成ケースを作って流れを試す"],
      ["glue-salt-demo", "塩分と輸送を別々に読む関数を合成データから受け取る"],
      ["glue-case-loop", "同じ処理をケースごとの読込み関数で呼ぶ"],
      ["glue-mixing-inputs", "必要な時刻に拡散係数だけを読む関数を受け取る"],
      ["glue-save-case", "一つのケースの表と地図をそれぞれの場所に保存する"],
      ["glue-salt-settings", "塩分収支の設定を結果の条件フォルダーへ書く"],
      ["glue-common-color", "全時刻で共通の色範囲を決める"],
      ["glue-map-plot", "座標の単位と色範囲を指定して地図を描く"],
      ["glue-style-time", "時系列の各図へ0の補助線を入れる"],
      ["glue-plot-case", "一つのケースから複数の図を名前で受け取る"],
      ["glue-plot-classes", "塩分帯の図にケース差の欄を加えるか選ぶ"],
      ["glue-plot-band-mixing", "同じ塩分帯を2つの図で対応させる"],
      ["glue-frame-generator", "共通色で1枚ずつ作った画像をGIFに渡す"],
      ["glue-read-summary", "保存済みの要約NPZと強制のピークを読み戻す"]
    ]
  }
];

frLearningPaths.push(...frResearchLogicPaths);

const frPathsByLesson = new Map();
for (const path of frLearningPaths) {
  path.lessons = path.steps.map(([id, title]) => ["kinaco-fr-step-" + id, title]);
  path.lessons.push(["kinaco-fr-" + path.id, path.finalTitle ?? "まとめ演習｜" + path.title]);
  for (const [index, [id]] of path.lessons.entries()) frPathsByLesson.set(id, {path, index});
}
const frResearchOrder = [...frPathsByLesson.keys()];

function frLessonLink(id, title) {
  const link = document.createElement("a");
  link.href = "index.html?lesson=" + id;
  link.textContent = title;
  return link;
}

function renderFrLearningPath(container, lessonId) {
  container.replaceChildren();
  const current = frPathsByLesson.get(lessonId);
  container.hidden = !current;
  if (!current) return;
  const {path, index} = current;
  const stage = document.createElement("p");
  const stepCount = path.finalTitle ? path.lessons.length : path.steps.length;
  stage.textContent = index < stepCount
    ? `小レッスン ${index + 1}／${stepCount}　${path.title}`
    : "まとめ演習｜小レッスンで練習した処理をつなぎます";
  const nav = document.createElement("div");
  nav.className = "fr-learning-links";
  const overview = document.createElement("a");
  overview.href = "kinaco-guide.html#fr-" + path.id;
  overview.textContent = "このテーマの小レッスン一覧";
  nav.append(overview);
  if (index > 0) {
    const [previousId, previousTitle] = path.lessons[index - 1];
    nav.append(frLessonLink(previousId, "前へ｜" + previousTitle));
  }
  if (index + 1 < path.lessons.length) {
    const [nextId, nextTitle] = path.lessons[index + 1];
    nav.append(frLessonLink(nextId, "次へ｜" + nextTitle));
  }
  container.append(stage, nav);
}

function renderFrLearningOverview(container) {
  const topics = container.querySelector("#fr-learning-topics");
  for (const path of frLearningPaths) {
    const id = "fr-" + path.id;
    let section = container.querySelector("#" + id);
    if (!section) {
      section = document.createElement("section");
      section.id = id;
      container.append(section);
    }
    const topic = document.createElement("a");
    topic.href = "#" + section.id;
    topic.textContent = path.title;
    topics.append(topic);
    const title = document.createElement("h3");
    title.textContent = path.title;
    const list = document.createElement("ol");
    for (const lesson of path.lessons) {
      const item = document.createElement("li");
      item.append(frLessonLink(...lesson));
      list.append(item);
    }
    section.append(title, list);
  }
}

if (typeof document !== "undefined") {
  const frOverview = document.getElementById("fr-learning-overview");
  if (frOverview) renderFrLearningOverview(frOverview);
}
