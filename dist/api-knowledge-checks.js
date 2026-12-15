const apiFoundationLessons = {
  function: [["function-call", "丸括弧で処理を実行し、結果を受け取る"]],
  method: [["methods", "操作の相手をドットの左に置く"], ["function-call", "丸括弧の中で入力を渡す"]],
  class: [["class-instances", "型の名前と、その型から作った一つの値を区別する"]],
  attribute: [["read-attribute", "ドットの右に読み取りたい名前を書く"]],
  module: [["module-basics", "関連する機能をまとめたモジュールを読み込む"]],
  callable: [["function-call", "名前を読む操作と、丸括弧で実行する操作を区別する"]]
};

const apiDomainFoundation = {
  pathlib: ["fundamentals-files", "パスで対象のファイルやフォルダを指定する"],
  contextlib: ["fundamentals-contexts", "処理の範囲を決め、抜けるときに後片付けする"],
  json: [19, "Pythonの値とJSONの文字列を行き来する"],
  csv: ["reference-5", "行と列を持つ表をファイルから読み書きする"],
  sys: ["reference-0", "実行中のPythonの版や環境を調べる"],
  numpy: [3, "NumPyの配列を作り、要素と配列の形を読む"],
  matplotlib: [5, "図全体と、その中にデータを描く領域を用意する"],
  imageio: ["reference-10", "画像をフレームの並びとして扱う"],
  PIL: ["reference-10", "画像をフレームの並びとして扱う"],
  dataclasses: ["fundamentals-classes", "クラスから値を作り、属性を持たせる"],
  collections: ["fundamentals-sequences", "順序のある値を読む"],
  numbers: ["fundamentals-numbers", "整数や小数の型を区別する"],
  f90nml: ["kinaco-grid", "RUNINFO と格子数から配列の形を確認する"],
  kinaco: ["reference-11", "解析で使う補助モジュールにデータを渡す"]
};

const apiRuntimeNotes = {
  "pathlib.Path.from_uri": "このブラウザのPython 3.12では使えません。ファイルの場所が文字列で分かっている場合は Path('data.csv') でパスを作れます。",
  "pathlib.PurePath.full_match": "このブラウザのPython 3.12では使えません。手元のPythonで試すときは、版と照合対象がパス全体かを確認します。",
  "pathlib.PurePath.parser": "このブラウザのPython 3.12では使えません。パスの書式の違いは PurePosixPath と PureWindowsPath で確認できます。",
  "pathlib.UnsupportedOperation": "このエラーの種類はPython 3.13で追加されました。たとえば使っている環境が対応しないファイル操作を呼んだときに使われます。",
  "pathlib.Path.hardlink_to": "このブラウザではハードリンクを作る操作を使えません。ハードリンクは二つの名前を同じファイルのデータに結び付けます。",
  "pathlib.Path.group": "このブラウザではファイルを管理するグループ名の問い合わせに対応していません。",
  "pathlib.Path.owner": "このブラウザではファイルを所有するユーザー名の問い合わせに対応していません。",
  "sys.dllhandle": "Windows版のPythonが持つ値です。このブラウザのWebAssembly版にはありません。",
  "sys.winver": "Windows版のPythonが持つ値です。このブラウザのWebAssembly版にはありません。",
  "sys.getandroidapilevel": "Android版のPythonで、AndroidのAPIレベルを数として取得します。このブラウザのWebAssembly版にはありません。",
  "matplotlib.pyplot.ginput": "開いた図でクリックした場所を読み取ります。このアプリの図は画像として表示されるため、クリックした座標はPythonへ渡りません。",
  "matplotlib.pyplot.waitforbuttonpress": "図を表示した窓で、キーを押すかクリックするまで待ちます。このアプリでは、その操作を受け取る窓が開きません。",
  "matplotlib.pyplot.subplot_tool": "図の余白やグラフ間隔を画面で調整する機能です。使うには、図の窓を操作するツールバーが必要です。",
  "matplotlib.pyplot.install_repl_displayhook": "一行ずつPythonに入力する環境で、コマンドを実行するたび図を更新する仕組みを登録します。このアプリではエディタのコードをまとめて実行します。",
  "matplotlib.pyplot.uninstall_repl_displayhook": "一行ずつPythonに入力する環境で登録した図の自動更新を取り外します。このアプリではその更新を使わず、実行の後に図を画像で表示します。",
  "matplotlib.pyplot.grouped_bar": "このアプリのMatplotlib 3.8.4ではこの名前を使えません。棒を並べるときは matplotlib.pyplot.bar に渡す横位置を系列ごとにずらせます。",
  "matplotlib.pyplot.pie_label": "このアプリのMatplotlib 3.8.4ではこの名前を使えません。円グラフの名前を付けるには matplotlib.pyplot.pie に labels を渡します。",
  "matplotlib.colors.Normalize.n_components": "このアプリのMatplotlib 3.8.4では Normalize のクラスや作成した値からこの属性を取得できません。色の範囲を確認する値は vmin と vmax です。"
};
for (const name of ["Path.copy", "Path.copy_into", "Path.info", "Path.move", "Path.move_into", "types.PathInfo", "types.PathInfo.exists", "types.PathInfo.is_dir", "types.PathInfo.is_file", "types.PathInfo.is_symlink"]) {
  apiRuntimeNotes["pathlib." + name] = "この機能が加わったのはPython 3.14です。このブラウザはPython 3.12を使います。";
}

function apiPreparationLessons(name, kind, byName) {
  const [root, ...parts] = name.split(".");
  const links = (apiFoundationLessons[kind] ?? []).map(([id, label]) => ["fundamentals-" + id, label]);
  const researchTool = researchToolApi[name];
  if (researchTool?.id) links.unshift(["fundamentals-" + researchTool.id, "入力を一つずつ追う"]);
  const writing = {
    "builtins.print": [["print-several", "複数の値を表示する"], ["print-sep-end", "sep で区切る"], ["print-end", "end で行末を変える"]],
    "builtins.str": [["error-type", "文字列に変えてからつなぐ"]],
    "builtins.int": [["error-value", "整数に変換できる文字を見分ける"], ["int-truncate", "小数の部分を取り除く"]],
    "builtins.float": [["error-value", "小数の文字列を数に直す"], ["float-error", "float の近似を調べる"]],
    "builtins.tuple": [["tuple-make", "タプルを組として作る"], ["tuple-single", "一つの値のタプルを作る"]],
    "builtins.dict.update": [["dict-update", "設定を上書きする"]],
    "builtins.set": [["set-make", "異なる値だけを集める"]],
    "builtins.set.intersection": [["set-ops", "両方にある値を選ぶ"]],
    "builtins.set.union": [["set-union", "どちらかにある値を選ぶ"]],
    "builtins.set.difference": [["set-difference", "左だけにある値を残す"]],
    "copy.copy": [["shallow-copy", "外側だけをコピーする"]],
    "builtins.repr": [["str-repr", "見えにくい文字を調べる"]],
    "builtins.str.split": [["str-split-more", "空白で分ける"], ["split-empty-field", "カンマ間の空欄を残す"]],
    "builtins.str.replace": [["str-replace", "文字を置き換えた写しを作る"]],
    "builtins.str.format": [["fstring-decimals", "f文字列でも小数の桁を決める"], ["format-method-read", "古い書き方からf文字列に直す"]],
    "builtins.list.insert": [["list-insert", "位置で追加する"]],
    "builtins.list.pop": [["list-pop", "値を取り出して元から外す"]],
    "builtins.list.remove": [["list-remove", "値を指定して最初の一つを消す"]],
    "builtins.list.extend": [["list-extend", "要素を一つずつ足す"]],
    "builtins.list.count": [["list-count", "同じ値を数える"]],
    "builtins.list.index": [["list-index-count", "最初に現れる位置を読む"]],
    "builtins.list.sort": [["list-sort-method", "元の並びを変える sort を読む"]],
    "builtins.sorted": [["sort-reverse-key", "大きい順に並べる"], ["sort-key", "比べる値を作る関数を渡す"], ["lambda-key", "lambda で並べる基準を書く"]],
    "builtins.len": [["list-builtins", "リストの個数を数える"], ["str-len", "文字列の文字数を数える"], ["positional-only", "書式にある / の左を位置で渡す"], ["dunder-len", "自作のクラスで件数を返す"]],
    "builtins.AttributeError": [["attribute-error", "ドットの右の名前が無い場合を読む"]],
    "builtins.hasattr": [["hasattr-check", "属性の有無で処理を分ける"]],
    "builtins.isinstance": [["isinstance", "子から作った値を親の型として調べる"]],
    "builtins.super": [["super-call", "親の初期化を呼び出す"]],
    "builtins.property": [["property", "計算された値を属性として読む"]],
    "builtins.classmethod": [["classmethod-basic", "クラスを受け取る別の作り方を定義する"]],
    "builtins.staticmethod": [["staticmethod-basic", "暗黙の引数を受け取らない処理を置く"]],
    "dataclasses.dataclass": [["dataclass-basic", "属性の一覧から初期化を作る"], ["dataclass-frozen", "属性の入れ直しを防ぐ"]],
    "builtins.open": [["open-read-mode", "既存のファイルを読む"], ["open-modes", "前の中身を消して書く"],
      ["open-append-mode", "末尾に追記する"], ["file-encoding", "日本語をUTF-8で保存して読み戻す"]],
    "builtins.FileNotFoundError": [["open-read-mode", "読むファイルが見つからない理由を読む"]],
    "builtins.help": [["docstring", "関数に説明を付ける"]],
    "builtins.iter": [["iterator-start", "途中まで読んだ並びの続きを扱う"], ["dunder-iter", "自作のクラスで有効な値だけを渡す"]],
    "builtins.next": [["iterator-next", "次の値を一件だけ取り出す"], ["next-default", "読み終わったときの値を指定する"]],
    "builtins.aiter": [["async-for", "準備できた値を繰り返し取り出す"]],
    "builtins.anext": [["async-for", "非同期の値を待ちながら読む"]],
    "builtins.str.encode": [["bytes-encode", "文字をUTF-8のバイト列にする"]],
    "builtins.bytes.decode": [["encode-decode", "UTF-8のバイト列を文字に戻す"]],
    "builtins.sum": [["list-sum", "リストの合計を求める"]],
    "builtins.any": [["any-all", "一つでも真か確かめる"]],
    "builtins.all": [["all-values", "すべてが真か確かめる"]],
    "builtins.range": [["range-stop", "0から番号を受け取る"], ["range-start-step", "間隔を指定する"], ["range-descending", "大きい方から番号を受け取る"]],
    "builtins.enumerate": [["enumerate-loop", "番号と値を同時に受け取る"], ["enumerate-start", "番号の開始を指定する"]],
    "builtins.zip": [["zip-loop", "同じ位置の値を組にして受け取る"]],
    "builtins.bool": [["truthiness", "数や文字列の真偽を確かめる"], ["truthy-collections", "空の入れ物の真偽を確かめる"]],
    "builtins.round": [["round-value", "指定した桁に丸める"]],
    "builtins.abs": [["abs-min-max", "0からの距離を求める"]],
    "builtins.min": [["min-values", "小さい方を選ぶ"]],
    "builtins.max": [["max-values", "大きい方を選ぶ"]],
    "math.isclose": [["float-tolerance", "許容する差を決めて比べる"]]
  };
  const textGuide = name.startsWith("builtins.str.") &&
    textMethodGuides.find(({method}) => name === "builtins.str." + method);
  if (textGuide) links.push(["fundamentals-" + textGuide.lesson, "基礎文法の例と練習で使う"]);
  const mappingGuide = mappingMethodGuides.find(guide => guide.name === name);
  if (mappingGuide) links.push(["fundamentals-" + mappingGuide.lesson, "基礎文法の例と練習で使う"]);
  for (const [id, label] of writing[name] ?? []) links.push(["fundamentals-" + id, label]);
  for (const topic of foundationCheckpointTopics) {
    if (topic.apis.includes(name)) links.push(["fundamentals-checkpoint-" + topic.id, topic.title + "の到達確認で使う"]);
  }
  if (root !== "builtins" && kind !== "module") links.push(["fundamentals-imports", "ライブラリを読み込み、使う名前を用意する"]);
  if (apiDomainFoundation[root]) links.push(apiDomainFoundation[root]);
  const owner = [root, ...parts.slice(0, -1)].join(".");
  const parent = parts.length && byName?.get(owner);
  if (parent && ["class", "module", "attribute"].includes(parent.kind)) {
    links.push(["api:" + owner, owner + " が持つ値と操作を確かめる", parent]);
  }
  return links;
}

function apiKnowledgeCheck(name, kind) {
  const parts = name.split(".");
  const member = parts.at(-1);
  const documentation = name.startsWith("numpy.class.");
  const owner = documentation ? "自分で定義した配列の型" : parts.slice(0, -1).join(".");
  const builtin = parts[0] === "builtins";
  const qualified = name.replace(/^builtins\./, "");
  const receiver = /(?:^[A-Z]|array$|^(broadcast|dtype|finfo|iinfo|flatiter|nditer|dict|str|tuple|list|ufunc|void|record)$)/.test(parts.at(-2) ?? "");
  const target = kind === "method" || (kind === "attribute" && (receiver || documentation)) ? "value." + member : qualified;
  const binding = target.startsWith("value.") ? "value は " + owner + " の機能を備えた値を指す名前とします。" :
    builtin ? "Pythonの組み込みの名前は、読み込みをしなくても使えます。" :
      "ドットでつながった名前のうち、左側に必要なモジュールを読み込んであるとします。";
  const input = "必要な入力";
  const call = target + "(" + input + ")";
  const callHint = "「必要な入力」は書き方を示す目印です。実際のコードでは、この項目の書式で指定された値に置き換えます。引数が不要なら丸括弧の中は空にします。";
  const invoke = "丸括弧の手前で「" + target + "」を取り出し、その処理へ丸括弧内の値を渡します。";
  const retrieve = target + " と書くと、右端の名前に結び付いた値が得られます。";
  const runtimeNote = documentation ? "numpy.class は、NumPyの資料で自分が定義する型を表す見出しです。コードではその型から作った値を使います。" : apiRuntimeNotes[name];
  const response = (prompt, answer, feedback, ...alternatives) => ({binding, prompt, answer, feedback, alternatives, runtimeNote});
  if (kind === "module") {
    return response(name + " を読み込み、ファイルやライブラリの中にある機能を使う準備をする行はどれですか。",
      "import " + name, "import の右側に読み込むモジュールの名前を書きます。たとえば import json の後で、json.dumps を選べます。",
      name + "()", "print(" + JSON.stringify(name) + ")");
  }
  if (kind === "attribute") {
    return response(name + " という属性を読み取り、得られた値を result に入れる行はどれですか。",
      "result = " + target, retrieve + " = の左に result を書くと、その値に result という名前を付けられます。丸括弧を足すと、読み取った値をさらに呼び出す操作になります。",
      "result = " + target + "()", "result = " + JSON.stringify(target));
  }
  if (kind === "class") {
    return response(name + " という型そのものを別の名前 cls で指し、値の作成は後で行う行はどれですか。",
      "cls = " + qualified, "型の名前の後に丸括弧を付けずに代入すると、cls には型そのものが入ります。その型で値を作れるか、どの値を渡すかは型ごとの書式で決まります。",
      "cls = " + call, "cls = " + JSON.stringify(qualified));
  }
  return response(name + " の処理を今実行する書き方はどれですか。",
    call, invoke + " " + callHint, target, JSON.stringify(target));
}

function renderApiKnowledgeCheck(panel, lesson) {
  panel.replaceChildren();
  const check = lesson.knowledgeCheck;
  panel.hidden = !check;
  if (!check) return;
  const {name} = lesson.apiLesson;
  const {binding, prompt, answer, feedback, alternatives, runtimeNote} = check;
  const explanation = dictionaryElement("p");
  explanation.setAttribute("role", "status");
  const choices = [...alternatives];
  const position = Array.from(name).reduce((total, letter) => total + letter.codePointAt(0), 0) % 3;
  choices.splice(position, 0, answer);
  const actions = dictionaryElement("div", undefined, "knowledge-choices");
  for (const option of choices) {
    const button = dictionaryElement("button", option, "secondary");
    button.type = "button";
    button.addEventListener("click", () => {
      const correct = option === answer;
      explanation.textContent = (correct ? "正解です。" : "正解は「" + answer + "」です。") + feedback;
    });
    actions.append(button);
  }
  panel.append(dictionaryElement("h3", "練習問題｜使う前の準備と書き方"),
    dictionaryElement("p", lesson.apiPractice?.reading ? "Notebookの出力欄で何が起こるかを考えて選びます。"
      : "この問題は書き方を選びます。項目そのものをPythonで実行する問題は未収録です。"));
  if (runtimeNote) panel.append(dictionaryElement("p", runtimeNote));
  panel.append(dictionaryElement("p", binding), dictionaryElement("p", prompt), actions, explanation);
}
