const coverageSysPractices = Object.create(null);

function addSysPractice(path, purpose, task, hint, exampleBody, starterBody, solutionBody, expected, output, expectedOutput = expected) {
  const prepare = body => "import sys\n\n" + body;
  coverageSysPractices["sys." + path] = {
    goal: purpose, purpose, task, hint, expected, output, expectedOutput,
    example: prepare(exampleBody), starter: prepare(starterBody), solution: prepare(solutionBody)
  };
}

const sysNumberAttributes = {
  "float_info.dig": [15, "10進数を小数の値に変換してから元の桁数に丸め直したとき、元の数字に戻ることを保証できる有効桁数です。"],
  "float_info.mant_dig": [53, "小数の有効な数字を内部で保持するときに使う2進数の桁数です。2進数の1桁は0か1です。"],
  "float_info.max_10_exp": [308, "10を何回掛けた数まで有限のfloatで扱えるかを、10の指数で表した上限です。"],
  "float_info.max_exp": [1024, "2を底とする指数の境界です。2の1023乗は表せます。2の1024乗はfloatの有限範囲を超えます。"],
  "float_info.min_10_exp": [-307, "10進数で表した、正規化されたfloatの最小範囲に関わる指数です。10の-307乗はその範囲内です。"],
  "float_info.min_exp": [-1021, "2を底にした指数の下限の指標です。正規化されたfloatの最小の正の値は2の-1022乗です。"],
  "float_info.radix": [2, "floatの内部表現に用いる底です。2なら内部では0と1で数を表します。"],
  "float_info.rounds": [1, "Pythonの起動時に見たfloatの丸め方の番号です。1は最も近い値へ丸める設定です。"],
  "int_info.bits_per_digit": [30, "巨大な整数を小分けにして保持するとき、ひとかたまりが表す情報量です。この環境では0と1を30桁分保持します。"],
  "int_info.sizeof_digit": [4, "巨大な整数を保持する一部分が、メモリーを何バイト使うかを表します。1バイトは8ビットです。"],
  "int_info.default_max_str_digits": [4300, "10進数の文字列と整数を相互変換するときに、元の設定で許される桁数です。正負の符号は桁数に含みません。"],
  "int_info.str_digits_check_threshold": [640, "桁数制限を有効にするときに選べる最低値です。制限を無効にする値0には、この下限を適用しません。"],
  "hash_info.width": [32, "ハッシュ値を格納する数のビット幅です。ハッシュ値は、辞書などが値をすばやく探すために使う整数です。"],
  "hash_info.modulus": [2147483647, "数値のハッシュ計算で、割った余りを求めるときに使う正の整数です。"],
  "hash_info.inf": [314159, "float('inf') で作る正の無限大に対して、hash が返す整数です。"],
  "hash_info.nan": [0, "古い互換性のため残る数値の欄です。現在のPythonで hash(float('nan')) が常に0になるという意味ではありません。"],
  "hash_info.imag": [1000003, "複素数の虚部がハッシュ値に加わるときの係数です。"],
  "hash_info.hash_bits": [32, "選ばれた文字列などのハッシュ方式で使うハッシュ値のビット数です。"],
  "hash_info.seed_bits": [64, "ハッシュ計算を開始する内部の種に使うビット数です。この値を読んでも種そのものは分かりません。"],
  "hash_info.cutoff": [0, "短い文字列を別の方式で処理する場合の長さの境界です。0はその別方式を使わない設定です。"]
};

for (const [path, [number, purpose]] of Object.entries(sysNumberAttributes)) {
  const expression = "sys." + path;
  addSysPractice(path, purpose,
    "…を置き換えて、" + expression + " に記録された数を capacity に入れ、出力してください。",
    "sys の後ろにドットで情報のまとまりと欄名を続けます。数が入った欄なので丸括弧は付けません。",
    "print(" + expression + ")", "capacity = ...\nprint(capacity)", "capacity = " + expression + "\nprint(capacity)",
    String(number), String(number));
}

const sysEnvironmentAttributes = {
  "__stdin__": ["元から用意されている標準入力です。標準入力は文字を受け取る入口です。", "callable(value.read)", "値が持つ read が、文字を読むために呼べるか確かめます。"],
  "__stdout__": ["元から用意されている標準出力です。標準出力は結果などの文字を送る出口です。", "callable(value.write)", "値が持つ write が、文字を書くために呼べるか確かめます。"],
  "__stderr__": ["元から用意されている標準エラー出力です。標準エラー出力は問題を知らせる文字の送り先です。", "callable(value.write)", "値が持つ write が、文字を書くために呼べるか確かめます。"],
  "_emscripten_info.emscripten_version": ["PythonをWebAssemblyへ変換したEmscriptenの版です。数字の並びで表します。", "len(value) == 3", "版の数字が3個あるか調べます。"],
  "_emscripten_info.runtime": ["このPythonを動かしているJavaScript実行環境を表す文字列です。", "isinstance(value, str) and len(value) > 0", "名前が1文字以上の文字列として得られるか調べます。"],
  "_emscripten_info.pthreads": ["このビルドでPOSIXスレッドを使う設定が有効かを表す真偽値です。", "value is False", "このブラウザ向けのPythonではこの設定が無効か調べます。"],
  "_emscripten_info.shared_memory": ["WebAssemblyのメモリーをスレッド間で共有する設定が有効かを表します。", "value is False", "このブラウザ向けのPythonでメモリー共有が無効か調べます。"],
  "_xoptions": ["Pythonを起動するときに -X で渡した設定を、設定名と値の辞書として保持します。", "isinstance(value, dict)", "設定の保存先が辞書か調べます。"],
  abiflags: ["Pythonと外部の部品を接続するときに使うビルド識別用の文字列です。設定によっては空です。", "isinstance(value, str)", "識別用の値が文字列かを確認します。"],
  api_version: ["C言語向けのPythonの接続規約に付いた版番号です。Python本体の3.12.7という版とは別に管理されます。", "isinstance(value, int) and value > 0", "番号が正の整数か調べます。"],
  base_exec_prefix: ["元のPythonが環境共通の実行部品を探す基準のフォルダです。", "isinstance(value, str) and value.startswith('/')", "フォルダ名が / で始まる文字列かを調べます。"],
  builtin_module_names: ["Python本体に直接組み込まれたモジュールの名前を収めたタプルです。", "'sys' in value", "この中に文字列 'sys' が入っているか調べます。"],
  copyright: ["現在のPythonの著作権表示が入った文字列です。", "'Python' in value", "表示の中に文字列 'Python' があるか調べます。"],
  dont_write_bytecode: ["読み込んだPythonファイルから中間ファイル .pyc を書くのを抑える設定です。True なら書き込みを抑えます。", "type(value) is bool", "設定が True または False で表されるかを調べます。"],
  exec_prefix: ["このPythonで環境ごとの実行部品を置く場所を表すフォルダの文字列です。", "isinstance(value, str) and value.startswith('/')", "フォルダ名が / で始まる文字列か調べます。"],
  executable: ["実行中のPython本体のパスです。パスを取得できない環境では空の文字列や None になります。", "value is None or isinstance(value, str)", "未設定を含む、許される型が得られたか調べます。"],
  float_repr_style: ["repr(0.1) のようなfloatの表記方針です。short は同じfloatに戻せる短い十進表記を選ぶ方式です。", "value == 'short'", "表記方式の名前が short かを照合します。"],
  "hash_info.algorithm": ["文字列などのハッシュ値を作る方式に付いた名前です。たとえば fnv のような文字列が入ります。", "isinstance(value, str) and len(value) > 0", "方式名が空でない文字列かを調べます。"],
  hexversion: ["Pythonの版の各部分を、一つの整数に詰めた値です。右に24ビットずらすと一番上の版番号が残ります。", "value >> 24 == sys.version_info.major", "24ビットを取り除いた値とメジャー番号を照合します。"],
  meta_path: ["import がモジュールを探すときに、順に尋ねる検索担当を集めたリストです。", "len(value) > 0", "検索担当が少なくとも1個登録されているかを調べます。"],
  modules: ["import 済みのモジュールを名前で取り出せる辞書です。", "value['sys'] is sys", "キー 'sys' の先に、今使っている sys が入っているか調べます。"],
  orig_argv: ["起動時にPythonのプログラムへ渡された元の引数を、順番に持つリストです。", "isinstance(value, list)", "起動時の引数が順に読めるリストか確認します。"],
  path_hooks: ["import がフォルダを調べ始めるときに使う、検索担当を作る関数を並べたリストです。", "bool(value) and callable(value[0])", "リストに最初の要素があり、その要素を呼び出せるか調べます。"],
  path_importer_cache: ["各検索場所をどの検索担当で処理するか、または担当がいないかを保存する辞書です。", "isinstance(value, dict)", "検索場所をキーにできる辞書かを確認します。"],
  platform: ["Pythonが動くOSや環境に付けた短い名前です。ここではWebAssembly版の印である emscripten を得ます。", "value == 'emscripten'", "取得した文字列を 'emscripten' と照合します。"],
  platlibdir: ["Pythonの標準ライブラリを置く場所に使われるフォルダ名です。lib などが入ります。", "isinstance(value, str) and len(value) > 0", "フォルダ名として空でない文字列を受け取ったか調べます。"],
  pycache_prefix: ["キャッシュ .pyc の置き場所を別のフォルダに変える設定です。None なら別の置き場所が指定されていません。", "value is None or isinstance(value, str)", "未指定またはフォルダの文字列を受け取ったか調べます。"],
  stdlib_module_names: ["標準ライブラリに含まれるモジュール名のまとまりです。すべてを今の環境に読み込めることを示す一覧ではありません。", "'json' in value", "標準ライブラリに含まれる名前 'json' が一覧にあるかを調べます。"],
  "thread_info.lock": ["スレッドが同じデータを同時に変更しないために使う仕組みに付いた名前です。", "value is None or isinstance(value, str)", "名前が得られれば文字列、情報がなければ None になることを調べます。"],
  "thread_info.name": ["このPythonで使うスレッドの仕組みに付けられた名前です。", "isinstance(value, str) and len(value) > 0", "名前が書かれた文字列が入っているかを調べます。"],
  "thread_info.version": ["スレッドの仕組みを実装したライブラリの版です。情報を取得できない場合は None です。", "value is None or isinstance(value, str)", "版の文字列または情報なしを無理なく扱う条件式を書きます。"],
  warnoptions: ["警告の出し方をPython起動時に指定した設定のリストです。設定なしなら空のリストです。", "isinstance(value, list)", "複数の設定を順番に読めるリストか確認します。"]
};

for (const [path, [purpose, condition, task]] of Object.entries(sysEnvironmentAttributes)) {
  const expression = "sys." + path;
  const example = "value = " + expression + "\nprint(" + condition + ")";
  addSysPractice(path, purpose,
    "…に実際の名前を書き、" + expression + " から読み取った値を value に入れてください。" + task,
    "書き方を確認するときは、sys から始まる名前全体を = の右に置きます。次の行は受け取った値の特徴を調べます。",
    example, "value = ...\nprint(" + condition + ")", example, "True", "True");
}

const sysFlagPurpose = {
  bytes_warning: "バイト列と文字列を比べるなど、混同しやすい操作に出す警告の強さ",
  debug: "Pythonを起動するときに指定したデバッグ設定の水準",
  dev_mode: "開発中のミスを見つける確認を増やす開発モード",
  dont_write_bytecode: ".pyc の中間ファイルを書かない起動時の設定",
  hash_randomization: "文字列のハッシュ計算を起動ごとに変える設定",
  ignore_environment: "PYTHONから始まる環境変数を起動時に無視する設定",
  inspect: "処理のあと対話入力を続ける -i に関わる設定",
  int_max_str_digits: "起動時に選んだ、十進の文字列と整数を変換できる最大桁数",
  interactive: "対話モードに関わる起動時の設定",
  isolated: "環境変数などの影響を減らす分離モード",
  no_site: "起動時に site モジュールの自動読み込みを省く設定",
  no_user_site: "ユーザーの追加パッケージ置き場を検索先から省く設定",
  optimize: "起動時の最適化の段階。0、1、2などの数で表します",
  quiet: "対話モードの開始時にバージョン等の案内を表示しない設定",
  safe_path: "スクリプトや現在の場所を先頭の検索先へ自動追加しない設定",
  utf8_mode: "既定の文字コードをUTF-8にそろえる起動時の設定",
  verbose: "モジュールを読み込む過程の詳しい表示を出す設定",
  warn_default_encoding: "文字コードを省略したファイル操作について警告を出す設定"
};
for (const [flag, description] of Object.entries(sysFlagPurpose)) {
  const path = "flags." + flag;
  const expression = "sys." + path;
  const purpose = description + "を、起動時の設定を保持する sys.flags から読みます。";
  const checked = "print(isinstance(setting, int))";
  addSysPractice(path, purpose,
    "…に「" + description + "」を保持する欄を書き、setting に代入してください。整数として読み取れるかを結果で確かめます。",
    "sys.flags の後ろにドットと " + flag + " を続けます。True と False も Python では int の仲間として判定されます。",
    "setting = " + expression + "\n" + checked, "setting = ...\n" + checked,
    "setting = " + expression + "\n" + checked, "True", "True");
}

const sysCallScenarios = {
  _getframe: ["現在の処理や、それを呼び出した処理の情報を取得します。深さ0は現在の処理、深さ1はそれを呼び出した処理です。",
    "def read_name():\n    return sys._getframe(0).f_code.co_name\n\nprint(read_name())", "sys._getframe(0)", "read_name"],
  getfilesystemencodeerrors: ["ファイル名の文字を内部のバイト列に変換するときの失敗の扱いを表す名称を読みます。",
    "mode = sys.getfilesystemencodeerrors()\nprint(mode == 'surrogateescape')", "sys.getfilesystemencodeerrors()", "True"],
  get_int_max_str_digits: ["十進の文字列と整数を相互変換するときに、現在許されている桁数を読みます。0なら制限が無効です。",
    "digits = sys.get_int_max_str_digits()\nprint(digits == 0 or digits >= 640)", "sys.get_int_max_str_digits()", "True"],
  get_coroutine_origin_tracking_depth: ["コルーチンが作られた場所の追跡で保持する呼び出しの段数を読みます。0なら追跡を止めます。",
    "before = sys.get_coroutine_origin_tracking_depth()\ntry:\n    sys.set_coroutine_origin_tracking_depth(2)\n    depth = sys.get_coroutine_origin_tracking_depth()\n    print(depth)\nfinally:\n    sys.set_coroutine_origin_tracking_depth(before)", "depth = sys.get_coroutine_origin_tracking_depth()", "2"],
  getprofile: ["Pythonが関数の呼び出しなどを観測するために登録している処理を読みます。自分が登録した関数を取得して戻り値の同一性を確認できます。",
    "def profile(frame, event, arg):\n    pass\n\noriginal = sys.getprofile()\ntry:\n    sys.setprofile(profile)\n    current = sys.getprofile()\n    print(current is profile)\nfinally:\n    sys.setprofile(original)", "current = sys.getprofile()", "True"],
  gettrace: ["デバッガーなどのために行の実行を観測する処理を読みます。Noneを設定した後なら返る値はNoneです。",
    "original = sys.gettrace()\ntry:\n    sys.settrace(None)\n    current = sys.gettrace()\n    print(current is None)\nfinally:\n    sys.settrace(original)", "current = sys.gettrace()", "True"],
  getrefcount: ["対象の値を指している参照の数を返します。新しい名前で同じリストを指すと、同じリストへの参照が一つ増えます。",
    "data = []\nfirst = sys.getrefcount(data)\ncopy_of_name = data\nsecond = sys.getrefcount(data)\nprint(second - first)", "second = sys.getrefcount(data)", "1"],
  getswitchinterval: ["Pythonのスレッドを切り替える目安の間隔を秒で返します。浮動小数点数です。",
    "seconds = sys.getswitchinterval()\nprint(seconds > 0)", "sys.getswitchinterval()", "True"],
  intern: ["同じ文字内容の登録済み文字列があれば、その同じ文字列オブジェクトを返します。is が True なら左右の名前が同じ値そのものを指します。",
    "first = sys.intern('river' + str(20))\nsecond = sys.intern('river' + str(20))\nprint(first is second)", "second = sys.intern('river' + str(20))", "True"],
  is_finalizing: ["Pythonが終了処理に入っているかを真偽値で返します。通常のセル実行中は False です。",
    "closing = sys.is_finalizing()\nprint(closing)", "sys.is_finalizing()", "False"]
};
for (const [path, [purpose, example, fragment, output]] of Object.entries(sysCallScenarios)) {
  addSysPractice(path, purpose,
    "…のところに sys." + path + " を呼ぶ処理を書き、下の出力になるようにしてください。準備した値や設定は見本と共通です。",
    "丸括弧の内側は、見本の sys." + path + " を呼んでいる行で確認できます。" + purpose,
    example, example.replace(fragment, fragment.includes(" = ") ? fragment.split(" = ")[0] + " = ..." : "..."), example, output, output);
}

const statefulSysScenarios = {
  set_coroutine_origin_tracking_depth: {
    purpose: "このスレッドで、コルーチンをどこで作ったか覚える段数を指定します。0は覚えず、2なら最大2段分の呼び出し位置を保持します。",
    setup: "before = sys.get_coroutine_origin_tracking_depth()",
    operation: "sys.set_coroutine_origin_tracking_depth(2)",
    verify: "print(sys.get_coroutine_origin_tracking_depth())",
    restore: "sys.set_coroutine_origin_tracking_depth(before)",
    output: "2",
    task: "コルーチンの作成場所を最大2段覚える設定を、try の中に1行で書いてください。"
  },
  set_int_max_str_digits: {
    purpose: "整数と10進の文字列を変換するときに許す最大桁数を設定します。0なら制限なしで、制限を有効にする場合は640以上を指定します。",
    setup: "before = sys.get_int_max_str_digits()",
    operation: "sys.set_int_max_str_digits(800)",
    verify: "print(sys.get_int_max_str_digits())",
    restore: "sys.set_int_max_str_digits(before)",
    output: "800",
    task: "変換を許す桁数の上限を800にする行を書いてください。"
  },
  setswitchinterval: {
    purpose: "Pythonがスレッドの切り替えを確認する間隔の目安を秒で指定します。0.02は20ミリ秒です。",
    setup: "before = sys.getswitchinterval()",
    operation: "sys.setswitchinterval(0.02)",
    verify: "print(sys.getswitchinterval())",
    restore: "sys.setswitchinterval(before)",
    output: "0.02",
    task: "切り替え間隔を0.02秒にする処理を書いてください。"
  },
  setprofile: {
    purpose: "処理を観測する関数を登録します。Pythonは観測中の場所と、call や return といった実行上の出来事を、登録した関数へ渡します。",
    setup: "def observe(frame, event, arg):\n    pass\n\nbefore = sys.getprofile()",
    operation: "sys.setprofile(observe)",
    verify: "print(sys.getprofile() is observe)",
    restore: "sys.setprofile(before)",
    output: "True",
    task: "定義済みの観測関数 observe を登録してください。自分で observe() を今呼ぶ代わりに、処理そのものを渡します。"
  },
  settrace: {
    purpose: "行の実行などを追う関数を登録します。新しく呼び出す関数で実行を追い続けるには、追跡関数が次の出来事で呼ぶ関数を返します。",
    setup: "def observe(frame, event, arg):\n    return observe\n\nbefore = sys.gettrace()",
    operation: "sys.settrace(observe)",
    verify: "print(sys.gettrace() is observe)",
    restore: "sys.settrace(before)",
    output: "True",
    task: "行の追跡用に用意した observe を登録してください。"
  },
  set_asyncgen_hooks: {
    purpose: "非同期ジェネレーターの最初の取り出しや片付けのときに呼ばれる処理を登録します。firstiter は最初に取り出す際の処理です。",
    setup: "def observe(generator):\n    pass\n\nbefore = sys.get_asyncgen_hooks()",
    operation: "sys.set_asyncgen_hooks(firstiter=observe)",
    verify: "print(sys.get_asyncgen_hooks().firstiter is observe)",
    restore: "sys.set_asyncgen_hooks(*before)",
    output: "True",
    task: "最初に取り出す際の処理として observe を登録します。括弧に firstiter=observe を指定してください。"
  }
};

for (const [path, {purpose, setup, operation, verify, restore, output, task}] of Object.entries(statefulSysScenarios)) {
  const code = step => setup + "\ntry:\n    " + step + "\n    " + verify + "\nfinally:\n    " + restore;
  addSysPractice(path, purpose, task + " …を使えるコードに置き換えてください。",
    operation + " が設定を変えます。try の中で結果を出力し、finally で元の設定に戻します。",
    code(operation), code("..."), code(operation), output, output);
}

const sysRecordScenarios = {
  float_info: ["浮動小数点数の範囲や精度を保持する値です。radix を読むと、内部で使う基数が分かります。", "radix", "2"],
  int_info: ["整数を保持するときに使う単位の大きさなどをまとめた値です。bits_per_digit を読むと、小分けにした一部分のビット数が分かります。", "bits_per_digit", "30"],
  hash_info: ["ハッシュ値の作り方に使う設定をまとめた値です。width を読むと、ハッシュ値を入れる整数のビット幅が分かります。", "width", "32"],
  thread_info: ["スレッドの機能に使われる仕組みの名前や版をまとめた値です。name には仕組みの名前が入ります。", "name", "True", "isinstance(info.name, str)"],
  _emscripten_info: ["このブラウザ向けにPythonを変換した際の情報をまとめた値です。emscripten_version の版番号には3つの数字が入ります。", "emscripten_version", "3", "len(info.emscripten_version)"]
};
for (const [path, [purpose, member, output, display = "info." + member]] of Object.entries(sysRecordScenarios)) {
  const expression = "sys." + path;
  const code = value => "info = " + value + "\nprint(" + display + ")";
  addSysPractice(path, purpose, "…を置き換え、情報のまとまり " + expression + " を info に入れてください。次の行はその中の " + member + " を読みます。",
    "丸括弧は付けず、" + expression + " を = の右に書きます。", code(expression), code("..."), code(expression), output, output);
}

const sysMonitoringScenarios = {
  use_tool_id: ["観測するプログラムに0から5までの番号と名前を割り当てます。get_tool(3) で番号3に登録した名前が返ります。",
    "m.use_tool_id(3, 'lesson')", "print(m.get_tool(3))", "lesson", "番号3に名前 'lesson' を登録する"],
  get_tool: ["観測するプログラムの番号から登録名を取得します。登録していない番号なら None です。",
    "m.use_tool_id(3, 'lesson')\n    name = m.get_tool(3)", "print(name)", "lesson", "番号3に対応する名前を name に入れる"],
  get_events: ["指定した番号で有効にした実行上の出来事を、種類ごとにビットを立てた整数で返します。",
    "m.use_tool_id(3, 'lesson')\n    m.set_events(3, m.events.PY_START)\n    selected = m.get_events(3)", "print(selected == m.events.PY_START)", "True", "番号3で観測を有効にした出来事を selected に入れる"],
  set_events: ["指定した番号で観測する出来事を設定します。PY_START はPythonの関数の開始を表します。",
    "m.use_tool_id(3, 'lesson')\n    m.set_events(3, m.events.PY_START)", "print(m.get_events(3) == m.events.PY_START)", "True", "番号3でPY_STARTを観測する設定をする"],
  get_local_events: ["指定された関数のコードにだけ登録した観測項目を返します。f.__code__ には関数fの実行内容を表す値が入ります。",
    "m.use_tool_id(3, 'lesson')\n    m.set_local_events(3, f.__code__, m.events.PY_START)\n    selected = m.get_local_events(3, f.__code__)", "print(selected == m.events.PY_START)", "True", "関数fにだけ設定した観測項目を selected に入れる"],
  set_local_events: ["一つの関数のコードを指定して、その中で観測する出来事を設定します。PY_STARTを指定するとその関数の開始を観測できます。",
    "m.use_tool_id(3, 'lesson')\n    m.set_local_events(3, f.__code__, m.events.PY_START)", "print(m.get_local_events(3, f.__code__) == m.events.PY_START)", "True", "番号3で関数fの開始だけを観測する設定をする"],
  register_callback: ["指定の番号と出来事に対して、その出来事のとき呼んでもらう関数を登録します。置き換える前に設定されていた関数またはNoneが返ります。",
    "m.use_tool_id(3, 'lesson')\n    previous = m.register_callback(3, m.events.PY_START, observe)", "print(previous is None)", "True", "PY_STARTのときに呼んでほしい関数 observe を番号3に登録する"],
  free_tool_id: ["観測ツールの登録番号を空き番号に戻します。Python 3.12では、解放する前に観測する出来事と処理の登録を別途解除します。",
    "m.use_tool_id(3, 'lesson')\n    m.free_tool_id(3)", "print(m.get_tool(3) is None)", "True", "使用中の番号3を解放する"]
};
for (const [path, [purpose, steps, verify, output, task]] of Object.entries(sysMonitoringScenarios)) {
  let setup = "m = sys.monitoring\n";
  if (path.includes("_local_")) setup += "def f():\n    return 10\n";
  if (path === "register_callback") setup += "def observe(code, offset):\n    pass\n";
  const cleanup = (path.includes("_local_") ? "\n        m.set_local_events(3, f.__code__, 0)" : "") +
    (path === "register_callback" ? "\n        m.register_callback(3, m.events.PY_START, None)" : "") +
    "\n        m.set_events(3, 0)\n        m.free_tool_id(3)";
  const original = steps.split("\n").at(-1).trim();
  const example = setup + "try:\n    " + steps + "\n    " + verify +
    "\nfinally:\n    if m.get_tool(3) == 'lesson':" + cleanup;
  const line = original.includes(" = ") ? original.split(" = ")[0] + " = ..." : "...";
  addSysPractice("monitoring." + path, purpose,
    "…を置き換えて、" + task + "行を書いてください。",
    "m は sys.monitoring です。" + original + " の形で書きます。finally で設定を元に戻します。",
    example, example.replace(original, line), example, output, output);
}
