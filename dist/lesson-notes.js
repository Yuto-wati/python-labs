const lessonKinds = {basic: "基礎文法", exercise: "練習", function: "関数", method: "メソッド", class: "クラス", attribute: "属性", module: "モジュール", practice: "処理演習"};
const helpShards = ["stdlib", "graphics", "numpy-0", "numpy-1", "numpy-2", "numpy-3"];

// Platform-specific, version-specific and protocol entries that cannot be
// resolved as attributes of the build interpreter.
const supplementalLessonNotes = {
  "sys._emscripten_info": ["attribute", "Emscripten上のPythonで、ビルド時の環境情報をまとめたタプルです。"],
  "sys._path0": ["attribute", "Pythonの起動時に決まるモジュール探索パスの先頭候補です。実行環境で値を確認します。"],
  "sys.abi_info": ["attribute", "PythonのABIに関わるバイト順、ポインタ幅、ビルド設定などをまとめた情報です。"],
  "sys.abiflags": ["attribute", "PythonのABIタグに使われるビルドフラグを含む文字列です。提供される環境に限ります。"],
  "sys.flags.lazy_imports": ["attribute", "起動フラグが選んだ遅延インポート設定を表します。"],
  "sys.get_lazy_imports": ["function", "現在の遅延インポート設定を取得します。", "()"],
  "sys.get_lazy_imports_filter": ["function", "現在設定されている遅延インポートのフィルターを取得します。", "()"],
  "sys.getandroidapilevel": ["function", "Android環境で、実行中のシステムのAPIレベルを整数で取得します。", "()"],
  "sys.getdlopenflags": ["function", "拡張モジュールの読み込みで dlopen に渡すフラグを取得します。", "()"],
  "sys.getobjects": ["function", "トレース参照対応でビルドされたPythonで、追跡されているオブジェクトを調べます。"],
  "sys.last_exc": ["attribute", "対話環境で処理されなかった最後の例外です。例外が表示された後の調査に使えます。"],
  "sys.last_traceback": ["attribute", "対話環境で処理されなかった最後の例外のトレースバックです。"],
  "sys.last_type": ["attribute", "対話環境で処理されなかった最後の例外の型です。"],
  "sys.last_value": ["attribute", "対話環境で処理されなかった最後の例外オブジェクトです。"],
  "sys.lazy_modules": ["attribute", "遅延インポートに関係するモジュールの情報です。利用できるPythonの版で値を確認します。"],
  "sys.ps1": ["attribute", "対話モードで最初の入力行に表示するプロンプト文字列です。"],
  "sys.ps2": ["attribute", "対話モードで継続行に表示するプロンプト文字列です。"],
  "sys.set_lazy_imports": ["function", "遅延インポートの設定を変更します。対象の版で許容値と影響範囲を確認します。"],
  "sys.set_lazy_imports_filter": ["function", "遅延させるインポートを選ぶフィルターを設定します。"],
  "sys.setdlopenflags": ["function", "拡張モジュールの読み込みで dlopen に渡すフラグを変更します。", "(flags)"],
  "sys.tracebacklimit": ["attribute", "未処理例外を表示するときのトレースバックの長さを調整します。"],
  "csv.csvreader.__next__": ["method", "次のCSVレコードをフィールドのリストとして返します。入力を読み切ると StopIteration が発生します。", "()"],
  "csv.csvreader.dialect": ["attribute", "reader が区切り文字や引用符を解釈するために使う方言です。"],
  "csv.csvreader.line_num": ["attribute", "reader が入力から消費した行数です。改行を含むフィールドではレコード数と異なります。"],
  "csv.csvwriter.dialect": ["attribute", "writer がレコードを出力するために使う方言です。"],
  "csv.csvwriter.writerow": ["method", "一つのレコードを出力します。配列などで渡したフィールドを順に書き込みます。", "(row)"],
  "csv.csvwriter.writerows": ["method", "反復可能オブジェクトから複数のレコードを取り出して出力します。", "(rows)"],
  "csv.Dialect.strict": ["attribute", "不正なCSV入力を検出したときに csv.Error を発生させる設定です。"],
  "csv.Sniffer.preferred": ["attribute", "区切り文字の候補を同程度に推定したときに使う優先順です。"],
  "numpy.class.__array__": ["method", "オブジェクトを ndarray に変換するために NumPy から呼ばれるプロトコルです。"],
  "numpy.class.__array_finalize__": ["method", "ndarray のサブクラスがビューやスライスから作られるときに、追加情報を引き継ぐために使います。"],
  "numpy.class.__array_function__": ["method", "NumPy関数が独自の配列型を受け取ったときに、その型の実装へ処理を振り分けるためのプロトコルです。"],
  "numpy.class.__array_priority__": ["attribute", "複数の配列型が演算に関わるときに、優先する型を決めるための設定です。"],
  "numpy.class.__array_ufunc__": ["method", "ufunc を独自の型に適用するときに呼び出されるプロトコルです。対応外の操作は NotImplemented で示せます。"],
  "numpy.class.__array_wrap__": ["method", "NumPyの計算結果を配列サブクラスの返り値へ変換するために使います。"]
};
for (const [prefix, members] of Object.entries({
  "sys._emscripten_info": {emscripten_version: "Emscriptenのバージョン番号", pthreads: "POSIXスレッドの対応有無", runtime: "実行しているJavaScript環境", shared_memory: "共有メモリの対応有無"},
  "sys.abi_info": {byteorder: "バイト順", debug: "デバッグビルドかどうか", free_threaded: "フリースレッド対応ビルドかどうか", pointer_bits: "ポインタのビット幅"},
  "json.JSONDecodeError": {colno: "エラーが起きた列番号", doc: "解析対象のJSON文書", lineno: "エラーが起きた行番号", msg: "エラー理由", pos: "文書の先頭から数えたエラー位置"}
})) {
  for (const [name, description] of Object.entries(members)) {
    supplementalLessonNotes[prefix + "." + name] = ["attribute", description + "を表す値です。"];
  }
}
for (const [name, bits] of Object.entries({complex192: 192, complex256: 256, float128: 128, float96: 96})) {
  supplementalLessonNotes["numpy." + name] = ["class",
    `${bits}ビットの領域を使う${name.startsWith("complex") ? "複素数" : "浮動小数点数"}の型名です。OSとビルドにより利用可否、有効精度、型の別名が異なります。`];
}

const japaneseLessonNotes = {
  "numpy.apply_along_axis": {
    purpose: "多次元配列を指定した軸に沿って1次元ずつ取り出し、各断片に同じ関数を適用します。関数が数値を返すと対象の軸が消え、配列を返すとその軸が結果の形で置き換わります。",
    signature: "(func1d, axis, arr, *args, **kwargs)",
    arguments: "func1d は1次元の断片を受け取る関数、axis は断片を取り出す軸、arr は入力配列です。追加の位置引数とキーワード引数は func1d に渡ります。",
    example: `import numpy as np

values = np.array([[1, 4, 7], [2, 5, 9]])
def spread(row):
    return row.max() - row.min()

print(np.apply_along_axis(spread, 1, values))  # [6 7]
print(np.apply_along_axis(spread, 0, values))  # [1 1 2]`,
    exercise: "axis を 1 から 0 に変えたときに、どの断片が spread に渡るか書き出します。次に spread を最小値と最大値の2要素を返す関数に変え、出力の形を予想して試してください。"
  },
  "numpy.divide": {
    purpose: "対応する要素同士で割り算をします。形が異なる場合はブロードキャストできる必要があります。",
    arguments: "x1 は分子、x2 は分母です。out は結果の書き込み先、where は計算する場所です。where が偽の場所は用意した out の初期値が残ります。"
  },
  "numpy.ndarray.reshape": {purpose: "要素数を保って配列の軸と長さを組み直します。-1 を1か所使うと、残りの軸からその長さを計算します。"},
  "numpy.linalg.solve": {purpose: "正方で正則な係数行列 a に対して、連立一次方程式 a @ x = b の解 x を求めます。", arguments: "a は係数行列、b は右辺です。特異行列には解法を変更する必要があります。"},
  "pathlib.Path.open": {purpose: "Path が指すファイルを開きます。テキストなら文字列、バイナリならバイト列を読み書きできます。", arguments: "mode で読み書きを選び、テキストでは encoding を指定します。with を使うとブロックの終了時に閉じます。"},
  "json.dumps": {purpose: "辞書やリストなどのPython値をJSON文字列に変換します。", arguments: "ensure_ascii=False で日本語をそのまま出力でき、allow_nan=False で非有限な数値を拒否できます。"},
  "csv.DictWriter": {purpose: "辞書の各キーをCSVの列に対応させ、指定された順に行を書き込みます。", arguments: "開いたファイルと fieldnames を渡し、writeheader で見出し、writerow でデータ行を出力します。"},
  "contextlib.ExitStack": {purpose: "開くリソースの数が実行時に決まる場合に、後片付けをまとめて管理します。登録と逆の順に終了処理が呼ばれます。"},
  "matplotlib.pyplot.subplots": {purpose: "Figureと、その中に並ぶAxesを一度に作ります。軸が1個なら通常は単一のAxes、複数なら配列として受け取ります。"},
  "matplotlib.colors.LogNorm": {purpose: "正のデータを対数目盛りに対応する色へ割り当てます。ゼロや負の値を使えないため、描画前にマスクを確認します。"},
  "matplotlib.colors.SymLogNorm": {purpose: "負値と正値の両方を扱い、ゼロの近くは線形、その外は対数で色へ対応させます。"},
  "matplotlib.colors.Normalize": {purpose: "vmin から vmax までの値を色のための 0 から 1 に線形変換します。"},
  "matplotlib.ticker.FixedLocator": {purpose: "指定した値の位置に目盛りを置きます。表示する文字列の書式は Formatter で設定します。"},
  "matplotlib.ticker.FuncFormatter": {purpose: "目盛りの位置の値と番号を受け取る関数を使って、各目盛りのラベルを作ります。"},
  "matplotlib.ticker.LogFormatterMathtext": {purpose: "対数目盛りを底の累乗として数式表示します。目盛りの位置は Locator が決めます。"},
  "imageio.v2.get_writer": {purpose: "画像などを順次書き込む writer を開きます。GIFの場合は append_data でフレームを追加し、with の終了時にファイルを閉じます。"}
};

const memberNotes = {
  "pathlib.types.PathInfo": {exists: "パスが存在するか確認します。", is_dir: "ディレクトリを指すか確認します。", is_file: "通常のファイルを指すか確認します。", is_symlink: "シンボリックリンクか確認します。"},
  "sys.monitoring": {clear_tool_id: "指定したツールのイベントとコールバック設定を消去します。", free_tool_id: "ツールIDの予約を解放します。", get_events: "ツールに有効なグローバルイベントのビットマスクを取得します。", get_local_events: "指定したコードオブジェクトに設定されているイベントを取得します。", get_tool: "予約されているツールIDの名前を取得します。", register_callback: "イベント発生時に呼び出される関数を登録します。", restart_events: "無効化されていたイベントを再開します。", set_events: "ツールのグローバルイベントを設定します。", set_local_events: "指定したコードオブジェクトのイベントを設定します。", use_tool_id: "ツールIDを名前とともに予約します。"},
  "csv.DictReader": {fieldnames: "CSVの列名です。指定を省くと先頭行から読み取ります。"},
  "csv.DictWriter": {writeheader: "fieldnames を使ってCSVの見出し行を書き込みます。"},
  "csv.Sniffer": {has_header: "サンプルから先頭行が見出しらしいかを推定します。推定結果が実際と異なる場合があります。"},
  "numpy.finfo": {epsneg: "1.0 より小さい隣の表現可能な値までの差です。", iexp: "指数部に使われるビット数です。", machep: "1.0 と異なる次の値を加算で表すときの2の指数です。", negep: "1.0 より小さい次の値との差を表す2の指数です。", nexp: "指数部に使われるビット数です。", resolution: "通常の十進での分解能の目安です。"},
  "numpy.nditer": {dtypes: "反復中に用いるオペランドのdtypeです。", finished: "反復が終了したかを示します。", has_delayed_bufalloc: "反復用バッファの確保が延期されているかを示します。", has_index: "フラットな添字を追跡するかを示します。", has_multi_index: "軸ごとの添字を追跡するかを示します。", index: "現在位置のフラットな添字です。", iterationneedsapi: "反復操作がPython APIに依存するかを示します。", iterindex: "反復順で数えた現在位置です。", iterrange: "反復位置の開始と終了です。", itersize: "反復対象全体のサイズです。", itviews: "反復対象のオペランドを見渡すビューです。", multi_index: "現在位置を各軸の添字で表したタプルです。", ndim: "反復対象の次元数です。", nop: "オペランド数です。", shape: "反復する空間の軸長です。", value: "現在位置の値です。"},
  "numpy.random.BitGenerator": {capsule: "低水準コードから乱数生成器にアクセスするためのカプセルです。", lock: "乱数生成器の共有状態を安全に扱うためのロックです。"},
  "numpy.random.SeedSequence": {entropy: "状態を作るときに使った種の情報です。", n_children_spawned: "すでに生成した子SeedSequenceの数です。", pool: "混合したエントロピーを保持する配列です。", pool_size: "エントロピープールの要素数です。", spawn_key: "子を識別する整数のタプルです。", state: "SeedSequenceの再構成に使う状態を記録した辞書です。"}
};
for (const [prefix, members] of Object.entries(memberNotes)) {
  for (const [name, purpose] of Object.entries(members)) japaneseLessonNotes[prefix + "." + name] = {purpose};
}
Object.assign(japaneseLessonNotes, Object.fromEntries(Object.entries({
  "sys.monitoring": "Pythonの実行を監視するために、イベントの選択とコールバックの登録を行うモジュールです。",
  "csv.DictReader": "CSVの行を、列名をキーにした辞書として読み取ります。",
  "numpy.lib.format.isfileobj": "対象が実ファイルを表すオブジェクトか判定します。",
  "numpy.ma.masked": "マスクされた値を表す単一のオブジェクトです。",
  "numpy.ma.take": "指定した添字の要素を取り出し、マスクも対応させます。",
  "numpy.recarray.field": "名前または位置でレコード配列の一つのフィールドを取り出します。",
  "numpy.matlib": "行列を扱う関数を提供する互換用モジュールです。新規コードでは通常 ndarray と @ を使います。",
  "matplotlib.ticker.TickHelper": "目盛りを扱うロケータやフォーマッタが、対象の軸を管理するときの共通クラスです。",
  "matplotlib.ticker.TickHelper.set_axis": "対象Axesの xaxis または yaxis を目盛り処理に関連付けます。",
  "matplotlib.ticker.TickHelper.create_dummy_axis": "実際に描画する軸がないときに使える仮の軸を用意します。"
}).map(([name, purpose]) => [name, {purpose}])));
const commonMemberNotes = {
  device: "配列のデータが置かれているデバイスを表します。",
  nbytes: "対象要素のデータ領域をバイト数で表します。",
  symbol: "多項式の変数として表示する文字列です。",
  __setstate__: "保存したオブジェクトを復元するときに内部状態を設定します。",
  __abs__: "要素ごとの絶対値を返します。",
  __complex__: "単一の値を複素数に変換します。",
  __float__: "単一の値を浮動小数点数に変換します。",
  __int__: "単一の値を整数に変換します。",
  astype: "指定したdtypeに変換した配列を返します。",
  byteswap: "各要素を構成するバイトの順序を入れ替えます。",
  copy: "配列をコピーします。",
  tobytes: "配列データをバイト列に変換します。",
  set_fill_value: "マスク部分を埋めるときに使う値を設定します。",
  inverse: "正規化によって変換した値をデータの尺度に戻します。",
  autoscale_None: "まだ設定されていない正規化の上下限だけを入力データから決めます。",
  __call__: "呼び出しで渡された値を、設定された正規化に従って色の尺度へ変換します。",
  get_offset: "目盛りラベルとは別に表示する補助文字列を取得します。",
  set_offset_string: "目盛りラベルとは別に表示する補助文字列を設定します。"
};

async function loadLessonNotes() {
  const results = await Promise.allSettled(helpShards.map(async shard => {
    const response = await fetch(`lesson-help-${shard}.json`);
    if (!response.ok) throw new Error(shard);
    return response.json();
  }));
  const notes = Object.assign({}, supplementalLessonNotes, ...results.map(result => result.value ?? {}));
  return {notes, partial: results.some(result => result.status === "rejected")};
}
