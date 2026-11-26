const coverageStandardPractices = Object.create(null);

function addStandardCoverage(name, practice) {
  coverageStandardPractices[name] = practice;
}

function addCoverageSteps(name, {goal, task, hint, setup = "", exampleSetup = "", practiceSetup = exampleSetup,
  work, practiceWork = work, output, expected, starterWork = "# ここに練習の処理を書く"}) {
  const program = (...parts) => parts.filter(Boolean).join("\n\n");
  addStandardCoverage(name, {goal, task, hint, output, expected,
    example: program(setup, exampleSetup, work),
    starter: program(setup, practiceSetup, starterWork),
    solution: program(setup, practiceSetup, practiceWork)
  });
}

function addCoveragePath(member, {goal, task, hint, exampleSetup, practiceSetup, work, practiceWork = work,
  output, expected, extraImport = ""}) {
  const imports = "from pathlib import Path\nfrom tempfile import TemporaryDirectory" + extraImport;
  const scoped = (setup, body) => "with TemporaryDirectory() as folder:\n    directory = Path(folder)\n" +
    [setup, body].filter(Boolean).join("\n").split("\n").map(line => "    " + line).join("\n");
  addStandardCoverage("pathlib.Path." + member, {goal, task, hint, expected, output,
    example: imports + "\n\n" + scoped(exampleSetup, work),
    starter: imports + "\n\n" + scoped(practiceSetup, "# この字下げの位置に処理を書く"),
    solution: imports + "\n\n" + scoped(practiceSetup, practiceWork)
  });
}

addCoveragePath("chmod", {
  goal: "ファイルを誰が読んだり書いたりできるかを表すモードを変更する",
  task: "一時フォルダにある notes.txt のモードを 0o600（所有者だけが読み書きできる）にして、変更後のモードを8進数で表示してください。",
  hint: "path.chmod(モード) で変更します。stat.S_IMODE(path.stat().st_mode) で読み書きなどの許可を表す部分を取得できます。",
  exampleSetup: "path = directory / 'reading.txt'\npath.write_text('12', encoding='utf-8')",
  practiceSetup: "path = directory / 'notes.txt'\npath.write_text('海', encoding='utf-8')",
  work: "path.chmod(0o640)\nprint(oct(stat.S_IMODE(path.stat().st_mode)))",
  practiceWork: "path.chmod(0o600)\nprint(oct(stat.S_IMODE(path.stat().st_mode)))",
  output: "0o640", expected: "0o600", extraImport: "\nimport stat"
});

addCoveragePath("exists", {
  goal: "名前で指した場所にファイルやフォルダがあるかを確認する",
  task: "用意された depth.txt と、作られていない current.txt の存在をこの順に調べ、2つの結果を1行に表示してください。",
  hint: "それぞれの Path に .exists() を付けます。ある場合は True、なければ False です。",
  exampleSetup: "present = directory / 'temp.txt'\npresent.touch()\nmissing = directory / 'salt.txt'",
  practiceSetup: "present = directory / 'depth.txt'\npresent.touch()\nmissing = directory / 'current.txt'",
  work: "print(present.exists(), missing.exists())", output: "True False", expected: "True False"
});

addCoveragePath("is_dir", {
  goal: "指定した場所がフォルダかを調べる",
  task: "測定値ファイル depth.txt と、測定結果用のフォルダ output をこの順に調べ、それぞれがフォルダかを1行で表示してください。",
  hint: ".is_dir() はフォルダなら True です。ファイルも存在しますが、フォルダには数えません。",
  exampleSetup: "first = directory / 'stations'\nfirst.mkdir()\nsecond = directory / 'temp.txt'\nsecond.touch()",
  practiceSetup: "first = directory / 'depth.txt'\nfirst.touch()\nsecond = directory / 'output'\nsecond.mkdir()",
  work: "print(first.is_dir(), second.is_dir())", output: "True False", expected: "False True"
});

addCoveragePath("is_file", {
  goal: "指定した場所が普通のファイルかを調べる",
  task: "フォルダ output と、測定値ファイル depth.txt をこの順に調べ、それぞれが普通のファイルかを1行で表示してください。",
  hint: "それぞれの Path に .is_file() を付けます。フォルダは False です。",
  exampleSetup: "first = directory / 'temp.txt'\nfirst.touch()\nsecond = directory / 'stations'\nsecond.mkdir()",
  practiceSetup: "first = directory / 'output'\nfirst.mkdir()\nsecond = directory / 'depth.txt'\nsecond.touch()",
  work: "print(first.is_file(), second.is_file())", output: "True False", expected: "False True"
});

addCoveragePath("iterdir", {
  goal: "一つのフォルダの直下にある項目を列挙する",
  task: "output の直下にある項目の名前だけを取り出し、名前順に並べたリストを表示してください。logs の中にある today.txt は直下にありません。",
  hint: "output.iterdir() は、中にある項目を Path として一つずつ渡します。各項目の .name を取り出して sorted() で並べます。",
  exampleSetup: "output = directory / 'output'\noutput.mkdir()\n(output / 'b.txt').touch()\n(output / 'a.txt').touch()",
  practiceSetup: "output = directory / 'output'\noutput.mkdir()\n(output / 'depth.txt').touch()\n(output / 'logs').mkdir()\n(output / 'logs' / 'today.txt').touch()",
  work: "print(sorted(child.name for child in output.iterdir()))",
  output: "['a.txt', 'b.txt']", expected: "['depth.txt', 'logs']"
});

addCoveragePath("mkdir", {
  goal: "指定した場所にフォルダを作る",
  task: "まだ存在しない output の下に reports を作ってください。親の output もいっしょに作る指定を使い、output と reports がフォルダか順に表示してください。",
  hint: "一つ上のフォルダも作るには .mkdir(parents=True) と書きます。path.parent と path を .is_dir() で確かめます。",
  exampleSetup: "path = directory / 'processed' / 'tables'",
  practiceSetup: "path = directory / 'output' / 'reports'",
  work: "path.mkdir(parents=True)\nprint(path.parent.is_dir(), path.is_dir())",
  output: "True True", expected: "True True"
});

addCoveragePath("read_bytes", {
  goal: "ファイルを文字に変換せずバイトの並びで読む",
  task: "3バイトの sample.bin を読み、各バイトを0から255の整数にして並べてください。",
  hint: "path.read_bytes() で取り出した bytes を list() に渡すと、バイトごとの整数の一覧を作れます。",
  exampleSetup: "path = directory / 'sample.bin'\npath.write_bytes(bytes([65, 66]))",
  practiceSetup: "path = directory / 'sample.bin'\npath.write_bytes(bytes([10, 0, 255]))",
  work: "data = path.read_bytes()\nprint(list(data))", output: "[65, 66]", expected: "[10, 0, 255]"
});

addCoveragePath("read_text", {
  goal: "ファイルに保存された文字を指定した文字コードで読む",
  task: "UTF-8 で保存された station.txt の文字を読み、その文字列と文字数をこの順に表示してください。",
  hint: "path.read_text(encoding='utf-8') で1つの文字列を読みます。文字数は len() で数えます。",
  exampleSetup: "path = directory / 'station.txt'\npath.write_text('海', encoding='utf-8')",
  practiceSetup: "path = directory / 'station.txt'\npath.write_text('内湾', encoding='utf-8')",
  work: "text = path.read_text(encoding='utf-8')\nprint(text, len(text))", output: "海 1", expected: "内湾 2"
});

addCoveragePath("write_bytes", {
  goal: "バイトの並びをそのままファイルに保存する",
  task: "用意された3バイトを sample.bin に保存してください。書いたバイト数と、読み直した値の一覧を1行に表示します。",
  hint: "path.write_bytes(data) は書いたバイト数を返します。path.read_bytes() と list() で内容を確かめます。",
  exampleSetup: "path = directory / 'sample.bin'\ndata = bytes([10, 20])",
  practiceSetup: "path = directory / 'sample.bin'\ndata = bytes([0, 128, 255])",
  work: "count = path.write_bytes(data)\nprint(count, list(path.read_bytes()))",
  output: "2 [10, 20]", expected: "3 [0, 128, 255]"
});

addCoveragePath("write_text", {
  goal: "文字列を指定した文字コードでファイルに保存する",
  task: "文字列「内湾」を station.txt に UTF-8 で保存し、書いた文字の個数とファイルから読み直した文字を順に表示してください。",
  hint: "path.write_text(text, encoding='utf-8') は書いた文字数を返します。読み直しにも同じ文字コードを指定します。",
  exampleSetup: "path = directory / 'station.txt'\ntext = '海'",
  practiceSetup: "path = directory / 'station.txt'\ntext = '内湾'",
  work: "count = path.write_text(text, encoding='utf-8')\nprint(count, path.read_text(encoding='utf-8'))",
  output: "1 海", expected: "2 内湾"
});

addCoveragePath("resolve", {
  goal: "パスの .. とシンボリックリンクを解決し、実際に指す絶対パスを得る",
  task: "work フォルダの一つ上にある depth.txt を指すパスを解決し、絶対パスかどうかと、ファイル名の2つを出力してください。",
  hint: "path.resolve() が返した Path を使います。 .is_absolute() と .name で2つの情報を確認できます。",
  exampleSetup: "(directory / 'logs').mkdir()\n(directory / 'temp.txt').touch()\npath = directory / 'logs' / '..' / 'temp.txt'",
  practiceSetup: "(directory / 'work').mkdir()\n(directory / 'depth.txt').touch()\npath = directory / 'work' / '..' / 'depth.txt'",
  work: "actual = path.resolve()\nprint(actual.is_absolute(), actual.name)", output: "True temp.txt", expected: "True depth.txt"
});

addCoveragePath("symlink_to", {
  goal: "別のファイルの場所を指すシンボリックリンクを作る",
  task: "data.txt を指す別名 latest.txt を作ってください。別名がリンクかどうかと、リンクをたどって読める値を表示します。",
  hint: ".symlink_to() を付けるのは新しく作る別名の Path です。括弧の中に指し先を渡します。",
  exampleSetup: "target = directory / 'reading.txt'\ntarget.write_text('8', encoding='utf-8')\nalias = directory / 'saved.txt'",
  practiceSetup: "target = directory / 'data.txt'\ntarget.write_text('12', encoding='utf-8')\nalias = directory / 'latest.txt'",
  work: "alias.symlink_to(target)\nprint(alias.is_symlink(), alias.read_text(encoding='utf-8'))",
  output: "True 8", expected: "True 12"
});

addCoveragePath("readlink", {
  goal: "シンボリックリンクが指しているパスを読み取る",
  task: "latest.txt が指しているパスを調べ、そのパスのファイル名を表示してください。",
  hint: "alias.readlink() で指し先を Path として取得します。 .name で最後の名前だけを取ります。",
  exampleSetup: "target = directory / 'reading.txt'\ntarget.touch()\nalias = directory / 'saved.txt'\nalias.symlink_to(target)",
  practiceSetup: "target = directory / 'depth.txt'\ntarget.touch()\nalias = directory / 'latest.txt'\nalias.symlink_to(target)",
  work: "target_path = alias.readlink()\nprint(target_path.name)", output: "reading.txt", expected: "depth.txt"
});

addCoveragePath("lchmod", {
  goal: "シンボリックリンク自体のモードを変える",
  task: "リンク latest.txt のモードを 0o600 に変更し、リンクと指し先のモードを順に8進数で表示してください。ブラウザ教材のファイル環境で試します。",
  hint: "link.lchmod() はリンク自体に使います。link.lstat() もリンク自体の情報を返します。",
  exampleSetup: "target = directory / 'reading.txt'\ntarget.touch()\ntarget.chmod(0o640)\nlink = directory / 'saved.txt'\nlink.symlink_to(target)",
  practiceSetup: "target = directory / 'depth.txt'\ntarget.touch()\ntarget.chmod(0o644)\nlink = directory / 'latest.txt'\nlink.symlink_to(target)",
  work: "link.lchmod(0o700)\nprint(oct(stat.S_IMODE(link.lstat().st_mode)), oct(stat.S_IMODE(target.stat().st_mode)))",
  practiceWork: "link.lchmod(0o600)\nprint(oct(stat.S_IMODE(link.lstat().st_mode)), oct(stat.S_IMODE(target.stat().st_mode)))",
  output: "0o700 0o640", expected: "0o600 0o644", extraImport: "\nimport stat"
});

addCoveragePath("is_mount", {
  goal: "パスがファイルシステムの取り付け先か調べる",
  task: "作業用の一時フォルダとファイルシステムの頂点 / をこの順に調べ、取り付け先かどうかを表示してください。",
  hint: "各 Path で .is_mount() を呼びます。実習の / は取り付け先として扱われます。",
  exampleSetup: "first = Path('/')\nsecond = directory",
  practiceSetup: "first = directory\nsecond = Path('/')",
  work: "print(first.is_mount(), second.is_mount())", output: "True False", expected: "False True"
});

addCoveragePath("is_char_device", {
  goal: "通常のファイルと、文字デバイスを区別する",
  task: "書かれたデータを捨てるデバイス /dev/null と、普通のファイル record.txt をこの順に調べ、文字デバイスかどうかを表示してください。",
  hint: "各 Path に .is_char_device() を付けます。この実習環境の /dev/null は、保存用のファイルとは異なるデバイスです。",
  exampleSetup: "first = directory / 'reading.txt'\nfirst.touch()\nsecond = Path('/dev/null')",
  practiceSetup: "first = Path('/dev/null')\nsecond = directory / 'record.txt'\nsecond.touch()",
  work: "print(first.is_char_device(), second.is_char_device())", output: "False True", expected: "True False"
});

for (const [member, kind, check, question] of [
  ["is_block_device", "ブロックデバイス", "/dev/null", "ディスクのようにデータをブロック単位で扱う機器"],
  ["is_fifo", "名前付きパイプ", "/dev/null", "別の処理へ順番にデータを渡す入れ物"],
  ["is_socket", "ソケット", "/dev/null", "プログラム同士が通信するための接続口"],
  ["is_junction", "Windows のジャンクション", "alias", "別のフォルダを指す Windows 固有の機能"]
]) {
  const junction = member === "is_junction";
  addCoveragePath(member, {
    goal: "パスが" + kind + "かどうかを調べる",
    task: junction ? "別のフォルダを指すシンボリックリンク alias を、Windows のジャンクションに当たるか調べてください。"
      : "通常のフォルダと /dev/null が" + kind + "かを this_path の2つの Path から調べ、順に結果を表示してください。",
    hint: "." + member + "() を使います。" + kind + "は、" + question + "です。" +
      (junction ? "この実習環境のシンボリックリンクはジャンクションに数えません。" : " /dev/null は文字デバイスです。"),
    exampleSetup: "path = directory / 'data.txt'\npath.touch()",
    practiceSetup: junction ? "target = directory / 'output'\ntarget.mkdir()\nalias = directory / 'current'\nalias.symlink_to(target, target_is_directory=True)"
      : "this_path = [directory, Path('" + check + "')]",
    work: "print(path." + member + "())",
    practiceWork: junction ? "print(" + check + "." + member + "())" : "print(this_path[0]." + member + "(), this_path[1]." + member + "())",
    output: "False", expected: junction ? "False" : "False False"
  });
}

addCoverageSteps("pathlib.PosixPath", {
  goal: "POSIX 形式のパスを明示して、ファイル名や構成部分を読む",
  task: "'/data/measurements/salt.csv' から PosixPath を作り、末尾のファイル名とその直前のフォルダ名を1行に表示してください。",
  hint: "PosixPath(text) は、この教材のような POSIX 系環境で使えます。 .name と .parent.name を読みます。",
  setup: "from pathlib import PosixPath",
  exampleSetup: "text = '/data/example/depth.csv'", practiceSetup: "text = '/data/measurements/salt.csv'",
  work: "path = PosixPath(text)\nprint(path.name, path.parent.name)", output: "depth.csv example", expected: "salt.csv measurements"
});

addCoverageSteps("pathlib.PurePath.with_segments", {
  goal: "元と同じ種類のパスを、別の並びの構成要素から作る",
  task: "用意した PurePosixPath の with_segments() を使い、output と report.csv をつないだ新しいパスを作ってください。元のパスと新しいパスを順に表示します。",
  hint: "path.with_segments('output', 'report.csv') のように構成要素を渡します。呼び出しは新しい PurePosixPath を返します。",
  setup: "from pathlib import PurePosixPath",
  exampleSetup: "path = PurePosixPath('raw', 'temp.csv')", practiceSetup: "path = PurePosixPath('raw', 'salt.csv')",
  work: "new_path = path.with_segments('clean', 'temp.csv')\nprint(path)\nprint(new_path)",
  practiceWork: "new_path = path.with_segments('output', 'report.csv')\nprint(path)\nprint(new_path)",
  output: "raw/temp.csv\nclean/temp.csv", expected: "raw/salt.csv\noutput/report.csv"
});

function addCoverageHandler(name, {goal, task, hint = "try の本文で用意した処理を実行します。except " + name +
  " as error: で捕まえ、指定の情報を表示します。", setup, exampleSetup, practiceSetup = exampleSetup,
  operation, show, output, expected}) {
  addCoverageSteps("builtins." + name, {
    goal, task, hint, setup, exampleSetup, practiceSetup, output, expected,
    work: "try:\n" + operation.split("\n").map(line => "    " + line).join("\n") +
      "\nexcept " + name + " as error:\n    " + show,
    starterWork: "try:\n" + operation.split("\n").map(line => "    " + line).join("\n") +
      "\nexcept Exception:\n    ...  # 捕まえる例外の種類と、表示する内容を書く"
  });
}

for (const [name, operation, goal, exampleName, practiceName, errorCode] of [
  ["OSError", "read", "ファイルの読み込みなどで起きる OS の例外をまとめて扱う", "survey.csv", "tide.csv", "ENOENT"],
  ["EnvironmentError", "read", "古いコードの EnvironmentError が現在の OSError に対応することを確かめる", "raw.csv", "report.csv", "ENOENT"],
  ["IOError", "read", "古いコードの IOError が現在の OSError に対応することを確かめる", "temp.csv", "depth.csv", "ENOENT"],
  ["FileNotFoundError", "read", "ファイルが存在しないときだけ、入力ファイルを求める案内を出す", "old.csv", "missing.csv", "ENOENT"],
  ["FileExistsError", "mkdir", "同じ場所がすでに存在する場合を処理する", "daily", "reports", "EEXIST"],
  ["IsADirectoryError", "readFolder", "ファイルのつもりでフォルダを読んだ場合を識別する", "raw", "output", "EISDIR"],
  ["NotADirectoryError", "listFolder", "普通のファイルをフォルダとして開いた場合を識別する", "data.txt", "summary.txt", "ENOTDIR"]
]) {
  const isAlias = name === "IOError" || name === "EnvironmentError";
  const prepare = filename => "with TemporaryDirectory() as folder:\n    path = Path(folder) / " + JSON.stringify(filename) +
    (operation === "listFolder" ? "\n    path.write_text('ok', encoding='utf-8')"
      : ["mkdir", "readFolder"].includes(operation) ? "\n    path.mkdir()" : "");
  const command = operation === "mkdir" ? "path.mkdir()" : operation === "listFolder" ? "list(path.iterdir())" : "path.read_bytes()";
  const show = isAlias ? "print(" + name + " is OSError, errno.errorcode[error.errno], path.name)"
    : "print(errno.errorcode[error.errno], path.name)";
  const lessonTask = operation === "mkdir" ? "すでにあるフォルダを同じ名前で作る処理"
    : operation === "readFolder" ? "指定されたフォルダを普通のファイルとして読む処理"
      : operation === "listFolder" ? "普通のファイルをフォルダとして開いて中身の一覧を得る処理" : "作られていないファイルを読む処理";
  const work = "    try:\n        " + command + "\n    except " + name + " as error:\n        " + show;
  const result = filename => (isAlias ? "True " : "") + errorCode + " " + filename;
  addStandardCoverage("builtins." + name, {
    goal, task: lessonTask + "で起きた例外を " + name + " で捕まえます。" +
      (isAlias ? name + " が OSError と同じ値かの結果に続けて、" : "") + "エラー番号を表す名前とパスの末尾を表示してください。",
    hint: "except " + name + " as error: で捕まえます。errno.errorcode[error.errno] で番号に対応する名前を得ます。",
    output: result(exampleName), expected: result(practiceName),
    example: "import errno\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\n" + prepare(exampleName) + "\n" + work,
    starter: "import errno\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\n" + prepare(practiceName) +
      "\n    try:\n        " + command + "\n    except Exception:\n        ...  # 捕まえる例外の種類と、表示する内容を書く",
    solution: "import errno\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\n" + prepare(practiceName) + "\n" + work
  });
}

for (const [name, code, example, exercise, goal] of [
  ["BlockingIOError", "EAGAIN", "入力は保留", "受信は保留", "すぐに読めない非ブロッキング入出力を検知する"],
  ["BrokenPipeError", "EPIPE", "読取側が終了", "送信先が終了", "読み手が閉じたパイプへの書き込みを検知する"],
  ["ChildProcessError", "ECHILD", "待つ子プロセスがない", "対象の子プロセスがない", "待機できる子プロセスがない状態を検知する"],
  ["ConnectionAbortedError", "ECONNABORTED", "転送が中断", "接続が中断", "途中の中止で接続が失われたときに処理を分ける"],
  ["ConnectionError", "ECONNRESET", "接続が切断", "接続が失われた", "接続の異常をまとめて捕まえる"],
  ["ConnectionRefusedError", "ECONNREFUSED", "測定器が応答を拒否", "送信先が接続を拒否", "相手が接続を受け付けなかった場合を検知する"],
  ["ConnectionResetError", "ECONNRESET", "受信中に切断", "転送中に切断", "通信相手に接続を強制終了された場合を検知する"],
  ["InterruptedError", "EINTR", "読取が中断", "書込が中断", "信号などで OS の操作が中断された場合を検知する"],
  ["PermissionError", "EACCES", "読取の許可なし", "更新の許可なし", "許可が足りない場合を検知する"],
  ["ProcessLookupError", "ESRCH", "読取プロセスなし", "計算プロセスなし", "指定したプロセスが見つからない場合を検知する"],
  ["TimeoutError", "ETIMEDOUT", "応答の待ち時間切れ", "受信の待ち時間切れ", "待ち時間の上限を超えた場合を検知する"]
]) {
  const kind = name === "ConnectionError" ? "ConnectionResetError" : name;
  addCoverageHandler(name, {
    goal,
    task: "模擬処理が返す OS 番号 " + code + " から作られた例外を " + name +
      " で捕まえて、例外の型の名前とメッセージを表示してください。実際の接続先や別プロセスは使いません。",
    hint: "OSError(番号, メッセージ) は番号に応じた種類を作ります。except " + name +
      " as error: で処理し、.strerror で元のメッセージを読みます。",
    setup: "import errno",
    exampleSetup: "message = " + JSON.stringify(example), practiceSetup: "message = " + JSON.stringify(exercise),
    operation: "raise OSError(errno." + code + ", message)", show: "print(type(error).__name__, error.strerror)",
    output: kind + " " + example, expected: kind + " " + exercise
  });
}

for (const [name, goal, example, exercise] of [
  ["FloatingPointError", "数値処理が計算を続けられないことを報告した場合に処理を分ける", "オーバーフロー", "無効な浮動小数点演算"],
  ["KeyboardInterrupt", "利用者の割り込みを受けた場合に終了の案内を出す", "計算を中止", "読取を中止"],
  ["MemoryError", "メモリを確保できなかった場合に別の処理へ切り替える", "配列を確保できない", "集計表を確保できない"],
  ["SystemError", "Python 処理系や拡張機能に内部の問題が起きたことを表す例外を識別する", "拡張機能の初期化失敗", "拡張機能の内部エラー"]
]) {
  addCoverageHandler(name, {
    goal, task: "教材が模擬的に発生させる " + name + " を捕まえて、型の名前とメッセージを表示してください。",
    hint: "except " + name + " as error: で捕まえます。type(error).__name__ が型の名前です。例外を print に渡すとメッセージが表示されます。",
    exampleSetup: "message = " + JSON.stringify(example), practiceSetup: "message = " + JSON.stringify(exercise),
    operation: "raise " + name + "(message)", show: "print(type(error).__name__, error)",
    output: name + " " + example, expected: name + " " + exercise
  });
}

addCoverageHandler("RuntimeError", {
  goal: "辞書を読み進めている途中で項目数を変えると使えなくなる場合を確認する",
  task: "observations のキーを読み取る途中で項目を増やすと失敗します。RuntimeError を捕まえて、最初に読めたキーと例外の型の名前を順に表示してください。",
  hint: "最初のキーは first にあります。次の next(cursor) が起こす RuntimeError を捕まえます。",
  exampleSetup: "observations = {'bay': 4}\ncursor = iter(observations)\nfirst = next(cursor)\nobservations['sea'] = 8",
  practiceSetup: "observations = {'coast': 8}\ncursor = iter(observations)\nfirst = next(cursor)\nobservations['offshore'] = 12",
  operation: "next(cursor)", show: "print(first, type(error).__name__)",
  output: "bay RuntimeError", expected: "coast RuntimeError"
});

addCoverageHandler("ReferenceError", {
  goal: "弱い参照の参照先がなくなったことを検知する",
  task: "観測地点のプロキシ proxy を作った後で元の地点を削除します。proxy.name を読めなくなったら ReferenceError で捕まえ、地点名と例外の型の名前を表示してください。",
  hint: "proxy は参照先を生かし続けません。except ReferenceError as error: で処理します。元の名前は name に用意されています。",
  setup: "from weakref import proxy as weak_proxy\n\nclass Station:\n    def __init__(self, name):\n        self.name = name",
  exampleSetup: "name = '内湾'\nstation = Station(name)\nproxy = weak_proxy(station)\ndel station",
  practiceSetup: "name = '沖合'\nstation = Station(name)\nproxy = weak_proxy(station)\ndel station",
  operation: "print(proxy.name)", show: "print(name, type(error).__name__)",
  output: "内湾 ReferenceError", expected: "沖合 ReferenceError"
});

addCoverageHandler("TabError", {
  goal: "字下げでタブと半角スペースが食い違う箇所を特定する",
  task: "用意したコードを compile に渡して、TabError を捕まえます。問題がある行番号と型の名前を表示してください。",
  hint: "compile はソースを実行せず、書き方を検査します。TabError の .lineno に行番号があります。",
  exampleSetup: String.raw`source = "if True:\n\tpass\n        pass"`,
  practiceSetup: String.raw`source = "flag = True\nif flag:\n\tpass\n        pass"`,
  operation: "compile(source, 'sample.py', 'exec')", show: "print(error.lineno, type(error).__name__)",
  output: "3 TabError", expected: "4 TabError"
});

addCoverageHandler("ValueError", {
  goal: "数値に変換できない文字列を入力として受け取った場合を処理する",
  task: "測定値の文字列 '12m' を float() に渡したときの ValueError を捕まえ、変換できなかった文字列と型の名前を表示してください。",
  exampleSetup: "text = 'なし'", practiceSetup: "text = '12m'", operation: "float(text)",
  show: "print(text, type(error).__name__)", output: "なし ValueError", expected: "12m ValueError"
});

addCoverageHandler("TypeError", {
  goal: "足し算へ渡した値の型が使えない場合を処理する",
  task: "文字列の測定値と整数を + で足したとき、TypeError を捕まえて両方の入力の型を順に表示してください。",
  exampleSetup: "left = 3\nright = '2'", practiceSetup: "left = '12'\nright = 2",
  operation: "left + right", show: "print(type(left).__name__, type(right).__name__)",
  output: "int str", expected: "str int"
});

addCoverageHandler("SystemExit", {
  goal: "終了要求に含まれる終了コードを確認する",
  task: "模擬処理の sys.exit() が通知する SystemExit を捕まえ、終了コードを表示してください。ブラウザでの実行は続きます。",
  hint: "SystemExit の .code に sys.exit() へ渡したコードが残ります。通常はプログラム全体の終了に使います。",
  setup: "import sys", exampleSetup: "status = 2", practiceSetup: "status = 3",
  operation: "sys.exit(status)", show: "print(error.code)", output: "2", expected: "3"
});

addCoverageSteps("builtins.GeneratorExit", {
  goal: "ジェネレーターを途中で閉じたときに後片づけを行う",
  task: "最初の測定値を1回読み、その後は読み取りを閉じます。readings() に GeneratorExit を捕まえる処理を書き、閉じたときに『読取停止』と地点名が出るようにしてください。",
  hint: "close() で閉じると yield で止まっていたところに GeneratorExit が届きます。yield を try に置きます。",
  exampleSetup: "station = '内湾'", practiceSetup: "station = '沖合'",
  work: "def readings():\n    try:\n        yield 12\n    except GeneratorExit:\n        print('読取停止', station)\n\nsource = readings()\nprint(next(source))\nsource.close()",
  starterWork: "def readings():\n    try:\n        yield 12\n    except Exception:\n        ...  # 捕まえる例外の種類と、表示する内容を書く\n\nsource = readings()\nprint(next(source))\nsource.close()",
  output: "12\n読取停止 内湾", expected: "12\n読取停止 沖合"
});

addCoverageSteps("builtins.UnicodeTranslateError", {
  goal: "文字の置き換えに失敗した文字と位置を読み出す",
  task: "装置内のラベル変換で '北海岸' の位置1の文字を置き換えられなかったとします。UnicodeTranslateError に問題の範囲と理由を保存し、該当する文字と理由を表示してください。",
  hint: "UnicodeTranslateError(元の文字列, 開始位置, 終了位置, 理由) で作ります。終了位置の文字は範囲に含めません。",
  exampleSetup: "text = '内湾'\nstart = 1\nstop = 2\nreason = '装置の文字表にない'",
  practiceSetup: "text = '北海岸'\nstart = 1\nstop = 2\nreason = '装置の文字表にない'",
  work: "error = UnicodeTranslateError(text, start, stop, reason)\nprint(error.object[error.start:error.end], error.reason)",
  output: "湾 装置の文字表にない", expected: "海 装置の文字表にない"
});

for (const [name, goal, example, exercise] of [
  ["Warning", "すべての警告に共通する親クラスで警告の種類を調べる", "測定が不安定", "計算精度を確認"],
  ["BytesWarning", "バイト列と文字列の取り違えを警告で知らせる", "バイト列に対して文字列を比較", "ヘッダーの文字コードが未変換"],
  ["DeprecationWarning", "Python を使って書く人に、古い機能を新しい機能へ移すよう知らせる", "old_parse は廃止予定", "old_import は廃止予定"],
  ["EncodingWarning", "ファイルを読むときの文字コードが明示されていないことを知らせる", "入力の文字コードが未指定", "出力の文字コードが未指定"],
  ["FutureWarning", "アプリを使う人に、将来の動作の変更を知らせる", "次の版から列名が変わる", "次の版から時刻の単位が変わる"],
  ["ImportWarning", "モジュールの読み込み時の問題を警告として知らせる", "読み込み先を予備に変更", "拡張の読み込みを省略"],
  ["PendingDeprecationWarning", "将来保守対象外になる可能性がある機能を、早い段階で知らせる", "古い抽出関数の置き換えを検討", "古い設定名の置き換えを検討"],
  ["ResourceWarning", "ファイルなどの使い終えた資源が閉じられていないことを知らせる", "測定値ファイルが開いたまま", "報告書ファイルが開いたまま"],
  ["RuntimeWarning", "処理中に問題を見つけたが、実行は続けられることを知らせる", "空の観測を除外", "不正な測定点を除外"],
  ["UnicodeWarning", "文字の処理で生じた問題を警告として知らせる", "未対応の文字を置き換え", "古い文字表にない文字を置き換え"],
  ["UserWarning", "自分のプログラムの利用者へ一般的な警告を出す", "観測点が1件だけ", "有効な測定値が1件だけ"]
]) {
  const base = name === "Warning";
  const emit = base ? "UserWarning" : name;
  const observe = base ? "print(issubclass(warning.category, Warning), warning.message)" : "print(warning.category.__name__, warning.message)";
  const leading = base ? "True " : name + " ";
  const work = "with warnings.catch_warnings(record=True) as recorded:\n    warnings.simplefilter('always')\n    warnings.warn(message, " + emit +
    ")\n\nwarning = recorded[0]\n";
  addCoverageSteps("builtins." + name, {
    goal, task: base ? "用意した UserWarning を受け取り、警告の種類が Warning の子クラスかと、警告文を出力してください。"
      : "用意した文を " + name + " として発生させてください。記録した警告の種類と警告文を順に出力します。",
    hint: base ? "警告の .category は警告のクラスです。issubclass(warning.category, Warning) で関係を確認します。"
      : "用意した with の中で warnings.warn(message, " + name + ") を呼びます。記録した警告の .category.__name__ と .message を読みます。",
    setup: "import warnings", exampleSetup: "message = " + JSON.stringify(example), practiceSetup: "message = " + JSON.stringify(exercise),
    work: work + observe,
    starterWork: base ? work + "# Warning との関係とメッセージを出力する"
      : "with warnings.catch_warnings(record=True) as recorded:\n    warnings.simplefilter('always')\n    # この字下げの位置で警告を出す\n\n# 記録した警告の種類と内容を出力する",
    output: leading + example, expected: leading + exercise
  });
}

addCoverageSteps("builtins.SyntaxWarning", {
  goal: "実行前に見つかった、直した方がよい書き方を警告として読む",
  task: "文字列の内容を is で調べようとした断片を compile() に渡してください。記録した最初の警告の種類と行番号を表示します。",
  hint: "compile は指定したコードを実行せず、書き方を確認します。文字列の内容を比較するには == を使います。",
  setup: "import warnings",
  exampleSetup: "source = \"result = depth is 12\"",
  practiceSetup: String.raw`source = "name = '内湾'\nresult = name is '沖合'"`,
  work: "with warnings.catch_warnings(record=True) as recorded:\n    warnings.simplefilter('always')\n    compile(source, 'sample.py', 'exec')\n\nwarning = recorded[0]\nprint(warning.category.__name__, warning.lineno)",
  starterWork: "with warnings.catch_warnings(record=True) as recorded:\n    warnings.simplefilter('always')\n    # source のコードを compile に渡す\n\n# 警告の種類と行番号を表示する",
  output: "SyntaxWarning 1", expected: "SyntaxWarning 2"
});

addCoverageSteps("builtins.ExceptionGroup", {
  goal: "複数の入力エラーをひとまとめにして、その内訳を処理する",
  task: "2件の測定を確認して見つかった errors を ExceptionGroup にまとめて raise し、捕まえてメッセージと中にある例外の型の名前を出力してください。",
  hint: "ExceptionGroup(見出し, 例外の一覧) と書きます。グループの .message と .exceptions から見出しと内訳を読めます。",
  exampleSetup: "message = '観測点A'\nerrors = [ValueError('単位が不明'), TypeError('数でない')]",
  practiceSetup: "message = '観測点B'\nerrors = [ValueError('範囲外'), KeyError('地点なし')]",
  work: "try:\n    raise ExceptionGroup(message, errors)\nexcept ExceptionGroup as group:\n    print(group.message)\n    print([type(error).__name__ for error in group.exceptions])",
  output: "観測点A\n['ValueError', 'TypeError']", expected: "観測点B\n['ValueError', 'KeyError']"
});

addCoverageSteps("builtins.BaseExceptionGroup", {
  goal: "処理の失敗と中断のような、Exception だけには収まらない例外をまとめる",
  task: "数値の入力エラーと利用者による中断が同時に報告されたとします。BaseExceptionGroup に両方をまとめ、見出しと種類、その中の例外の型を表示してください。",
  hint: "BaseExceptionGroup(見出し, 例外の一覧) に KeyboardInterrupt も渡せます。内訳は .exceptions から確認できます。",
  exampleSetup: "message = '読取中'\nerrors = [TypeError('文字列を受信'), KeyboardInterrupt()]",
  practiceSetup: "message = '集計中'\nerrors = [ValueError('範囲外'), KeyboardInterrupt()]",
  work: "group = BaseExceptionGroup(message, errors)\nprint(group.message, type(group).__name__)\nprint([type(error).__name__ for error in group.exceptions])",
  output: "読取中 BaseExceptionGroup\n['TypeError', 'KeyboardInterrupt']",
  expected: "集計中 BaseExceptionGroup\n['ValueError', 'KeyboardInterrupt']"
});

addCoverageSteps("builtins.NotImplemented", {
  goal: "その組み合わせで演算を実施できないときの目印を判別する",
  task: "用意された整数の __add__ メソッドに文字列を直接渡して返り値を調べてください。返り値が NotImplemented そのものか表示します。",
  hint: "a.__add__(b) が返した値について result is NotImplemented と書きます。 + を直接使う場合、その値を見た Python は別の処理を探し、どちらも使えなければ TypeError を出します。",
  exampleSetup: "a = 8\nb = 2", practiceSetup: "a = 8\nb = '2'",
  work: "result = a.__add__(b)\nprint(result is NotImplemented)",
  output: "False", expected: "True"
});

const coverageAsyncReadings = "import asyncio\n\nasync def readings(values):\n    for value in values:\n        yield value";

addCoverageSteps("builtins.aiter", {
  goal: "非同期に届く値を一つずつ読み進めるための道具を取り出す",
  task: "readings([8, 12]) から aiter() で読み取り用の値を得て、最初に届く8を表示してください。",
  hint: "cursor = aiter(readings(values)) で準備できます。async def の中で await anext(cursor) と書くと、最初の値が届くまで待ちます。",
  setup: coverageAsyncReadings, exampleSetup: "values = [4, 7]", practiceSetup: "values = [8, 12]",
  work: "async def show_first():\n    cursor = aiter(readings(values))\n    first = await anext(cursor)\n    print(first)\n\nasyncio.run(show_first())",
  starterWork: "async def show_first():\n    ...  # aiter で読み取りを準備し、最初の値を表示する\n\nasyncio.run(show_first())",
  output: "4", expected: "8"
});

addCoverageSteps("builtins.anext", {
  goal: "非同期に届く値を一つ読み、終わったときに指定の値を得る",
  task: "値12を一つだけ返す読み取りから anext() を2回呼んでください。1回目は12、2回目は既定の文字列『終了』を表示します。",
  hint: "async def の中で await anext(cursor, '終了') と書くと、次の値が尽きた場合に『終了』が返ります。",
  setup: coverageAsyncReadings, exampleSetup: "values = [8]", practiceSetup: "values = [12]",
  work: "async def show_readings():\n    cursor = aiter(readings(values))\n    print(await anext(cursor, '終了'))\n    print(await anext(cursor, '終了'))\n\nasyncio.run(show_readings())",
  starterWork: "async def show_readings():\n    cursor = aiter(readings(values))\n    # anext を使い、2回読み取って表示する\n\nasyncio.run(show_readings())",
  output: "8\n終了", expected: "12\n終了"
});

addCoverageSteps("builtins.StopAsyncIteration", {
  goal: "非同期の値がすべて届いたことを例外から知る",
  task: "非同期の読み取りが返す12を表示してください。2回目に届く値がないときは StopAsyncIteration を捕まえ、出力に『読取完了』を加えてください。",
  hint: "既定の値を決めずに await anext(cursor) と書いて読むと、残りがない場合に StopAsyncIteration が発生します。",
  setup: coverageAsyncReadings, exampleSetup: "values = [7]", practiceSetup: "values = [12]",
  work: "async def show_readings():\n    cursor = aiter(readings(values))\n    print(await anext(cursor))\n    try:\n        print(await anext(cursor))\n    except StopAsyncIteration:\n        print('読取完了')\n\nasyncio.run(show_readings())",
  starterWork: "async def show_readings():\n    cursor = aiter(readings(values))\n    print(await anext(cursor))\n    # 次の値を取り出し、最後まで来たら完了の文を表示する\n\nasyncio.run(show_readings())",
  output: "7\n読取完了", expected: "12\n読取完了"
});

addCoverageSteps("builtins.breakpoint", {
  goal: "処理を調べたい地点で breakpoint() が設定済みの調査用処理を呼ぶことを確かめる",
  task: "測定値12を得た場所で breakpoint() を呼び、地点名と値を調査用の関数へ渡してください。準備された関数が値を表示します。",
  hint: "breakpoint(station, value) は sys.breakpointhook を呼びます。見本では端末を使う既定の処理の代わりに、教材用に受け取った値を表示する処理を用意しています。",
  setup: "import sys\n\ndef show_current(station, value):\n    print('調査', station, value)",
  exampleSetup: "station = '内湾'\nvalue = 8", practiceSetup: "station = '沖合'\nvalue = 12",
  work: "original = sys.breakpointhook\ntry:\n    sys.breakpointhook = show_current\n    breakpoint(station, value)\nfinally:\n    sys.breakpointhook = original",
  starterWork: "original = sys.breakpointhook\ntry:\n    sys.breakpointhook = show_current\n    # ここで調査用の処理を呼ぶ\nfinally:\n    sys.breakpointhook = original",
  output: "調査 内湾 8", expected: "調査 沖合 12"
});

addCoverageSteps("builtins.help", {
  goal: "Python の機能に付いた説明を閲覧する",
  task: "str.lower を help() に渡して説明を取得し、説明に lower という名前と lowercase という言葉が含まれるか順に表示してください。",
  hint: "説明は戻り値として返る代わりに表示されるので、redirect_stdout で教材が用意した buffer に書き込みます。 str.lower に括弧は付けません。",
  setup: "from contextlib import redirect_stdout\nfrom io import StringIO",
  exampleSetup: "method = str.upper\nname = 'upper'\nword = 'uppercase'",
  practiceSetup: "method = str.lower\nname = 'lower'\nword = 'lowercase'",
  work: "buffer = StringIO()\nwith redirect_stdout(buffer):\n    help(method)\n\ntext = buffer.getvalue()\nprint(name in text, word in text)",
  starterWork: "buffer = StringIO()\nwith redirect_stdout(buffer):\n    ...  # help() で説明を得る\n\n# 説明に指定した名前と言葉が含まれるかを表示する",
  output: "True True", expected: "True True"
});

// Show the same operation on two inputs and remove only the line being learned.
function miscCoveragePractice(name, {goal, task, hint, setup, practiceSetup, line, missing, after = "", output, expected, indent = ""}) {
  const code = (initial, operation) => [initial, indent + operation, after].filter(Boolean).join("\n");
  addStandardCoverage(name, {
    goal, task, hint, output, expected,
    example: code(setup, line),
    starter: code(practiceSetup, missing ?? "...  # ここに練習の処理を書く"),
    solution: code(practiceSetup, line)
  });
}

const jsonDumpSetup = data => "import json\nfrom io import StringIO\ndata = " + data + "\nfile = StringIO()";
miscCoveragePractice("json.dump", {
  goal: "Pythonの辞書をJSONにして書き込み先へ渡す",
  task: "補助コードの辞書 {'salinity': 12} を、json.dump で file に書いてください。実行するとJSONの1行が出力されます。",
  hint: "json.dump の1番目に元の辞書、2番目に書き込み先を渡します。StringIO は文字を一時的に出し入れできる場所です。",
  setup: jsonDumpSetup("{'depth': 7}"),
  practiceSetup: jsonDumpSetup("{'salinity': 12}"),
  line: "json.dump(data, file)", after: "print(file.getvalue())",
  output: '{"depth": 7}', expected: '{"salinity": 12}'
});

const jsonLoadSetup = data => "import json\nfrom io import StringIO\nfile = StringIO(" + JSON.stringify(data) + ")";
miscCoveragePractice("json.load", {
  goal: "読み込み先からJSONを取り出してPythonの値にする",
  task: "file に入っているJSONを json.load で読み、得た辞書を readings に入れてください。補助コードはその辞書から水温の18を表示します。",
  hint: "json.load の括弧には文字のかたまりそのものを置かず、読み込み先の file を置きます。",
  setup: jsonLoadSetup('{"temperature": 14}'),
  practiceSetup: jsonLoadSetup('{"temperature": 18}'),
  line: "readings = json.load(file)", missing: "readings = ...",
  after: "print(readings['temperature'])", output: "14", expected: "18"
});

const badJsonSetup = data => "import json\ntext = " + JSON.stringify(data) + "\ntry:\n    json.loads(text)";
miscCoveragePractice("json.JSONDecodeError", {
  goal: "JSONを読み取れなかった場所を例外から知る",
  task: '補助コードの `{"salinity": }` には値がありません。json.JSONDecodeError を捕まえて error という名前を付けてください。補助コードは読み取りに失敗した行と列を表示します。',
  hint: "except の直後に例外の種類、続いて as error とコロンを書きます。error.lineno と error.colno は位置を表す番号です。",
  setup: badJsonSetup('{"depth": }'),
  practiceSetup: badJsonSetup('{"salinity": }'),
  line: "except json.JSONDecodeError as error:",
  missing: "except ... as error:",
  after: "    print(error.lineno, error.colno)",
  output: "1 11", expected: "1 14"
});

const jsonToolSetup = data => [
  "import json.tool", "import sys", "from pathlib import Path", "from tempfile import TemporaryDirectory", "from unittest.mock import patch",
  "with TemporaryDirectory() as folder:",
  "    source = Path(folder) / 'input.json'",
  "    target = Path(folder) / 'output.json'",
  "    source.write_text(" + JSON.stringify(data) + ", encoding='utf-8')",
  "    arguments = ['json.tool', str(source), str(target), '--indent', '2']",
  "    with patch.object(sys, 'argv', arguments):"
].join("\n");
miscCoveragePractice("json.tool", {
  goal: "JSONの書式を検査し、読みやすく整えたファイルを作る",
  task: '入力ファイルの {"salinity":12} を json.tool で整形し、出力ファイルに書いてください。入力元、出力先、字下げ2個の指定は用意してあります。',
  hint: "補助コードは json.tool に渡す起動時の設定を一時的に用意しています。その中で json.tool.main() を呼びます。",
  setup: jsonToolSetup('{"depth":7}'),
  practiceSetup: jsonToolSetup('{"salinity":12}'),
  line: "json.tool.main()", indent: "        ",
  after: "    print(target.read_text(encoding='utf-8').rstrip())",
  output: '{\n  "depth": 7\n}', expected: '{\n  "salinity": 12\n}'
});

const csvReadSetup = text => "import csv\nfrom io import StringIO\nfile = StringIO(" + JSON.stringify(text) + ")";
miscCoveragePractice("csv.DictReader", {
  goal: "列名を使ってCSVの値を取り出す",
  task: "列名が site と depth のCSVを csv.DictReader で読み、reader に入れてください。補助コードは一番目の記録から depth の値を表示します。",
  hint: "csv.DictReader の括弧に file を渡すと、一行ずつ辞書として取り出せるものが手に入ります。",
  setup: csvReadSetup("site,depth\nA,2\n"),
  practiceSetup: csvReadSetup("site,depth\nB,5\n"),
  line: "reader = csv.DictReader(file)", missing: "reader = ...", after: "print(next(reader)['depth'])",
  output: "2", expected: "5"
});

const csvDictWriterSetup = (fields, values) => [
  "import csv", "from io import StringIO", "file = StringIO(newline='')",
  "fields = " + fields, "reading = " + values
].join("\n");
miscCoveragePractice("csv.DictWriter", {
  goal: "辞書の値を、指定した列の順番でCSVに書けるようにする",
  task: "記録 {'salinity': 12, 'site': 'B'} を、site、salinity の順で書き込める writer を作ってください。書き込み先は file です。",
  hint: "csv.DictWriter を使い、file と fieldnames=fields を指定します。",
  setup: csvDictWriterSetup("['site', 'depth']", "{'depth': 2, 'site': 'A'}"),
  practiceSetup: csvDictWriterSetup("['site', 'salinity']", "{'salinity': 12, 'site': 'B'}"),
  line: "writer = csv.DictWriter(file, fieldnames=fields, lineterminator='\\n')",
  missing: "writer = ...",
  after: "writer.writerow(reading)\nprint(file.getvalue().strip())",
  output: "A,2", expected: "B,12"
});
miscCoveragePractice("csv.DictWriter.writeheader", {
  goal: "CSVの先頭に観測項目の名前を書き込む",
  task: "データ行を書く前に、writer の writeheader で列名 site と salinity を出力してください。",
  hint: "列名は writer を作るときに渡してあります。writeheader の括弧の中は空です。",
  setup: csvDictWriterSetup("['site', 'depth']", "{'site': 'A', 'depth': 2}") +
    "\nwriter = csv.DictWriter(file, fieldnames=fields, lineterminator='\\n')",
  practiceSetup: csvDictWriterSetup("['site', 'salinity']", "{'site': 'B', 'salinity': 12}") +
    "\nwriter = csv.DictWriter(file, fieldnames=fields, lineterminator='\\n')",
  line: "writer.writeheader()",
  after: "writer.writerow(reading)\nprint(file.getvalue().strip())",
  output: "site,depth\nA,2", expected: "site,salinity\nB,12"
});

miscCoveragePractice("csv.reader", {
  goal: "区切り記号を指定してCSVの一行を複数の値として読む",
  task: "2件の観測記録をセミコロンで区切った補助コードから読み取ってください。csv.reader を使い、各行が地点名と値に分かれるようにします。",
  hint: "csv.reader の第1引数は file です。区切り記号は delimiter=separator のように渡します。",
  setup: csvReadSetup("A,2\nB,4\n") + "\nseparator = ','",
  practiceSetup: csvReadSetup("C;6\nD;8\n") + "\nseparator = ';'",
  line: "reader = csv.reader(file, delimiter=separator)", missing: "reader = ...",
  after: "for site, value in reader:\n    print(site, value)",
  output: "A 2\nB 4", expected: "C 6\nD 8"
});

const snifferSetup = (text, choice) => csvReadSetup(text) +
  "\nsniffer = csv.Sniffer()\npriority = " + choice + "\ntext = file.getvalue()";
miscCoveragePractice("csv.Sniffer.preferred", {
  goal: "区切り記号が複数考えられるときの優先順を指定する",
  task: "カンマとセミコロンのどちらでも区切れそうな2行があります。sniffer の preferred に priority を入れ、セミコロンが選ばれるようにしてください。",
  hint: "preferred は呼び出す処理ではなく、複数の候補を順に入れたリストです。sniff を呼ぶ前に sniffer.preferred へ代入します。",
  setup: snifferSetup("a,b;c\nd,e;f\n", "[',', ';']"),
  practiceSetup: snifferSetup("A,2;6\nB,4;8\n", "[';', ',']"),
  line: "sniffer.preferred = priority",
  after: "print(sniffer.sniff(text).delimiter)", output: ",", expected: ";"
});

const csvWriteSetup = (text, char) => [
  "import csv", "from io import StringIO", "file = StringIO(newline='')",
  "row = " + text, "separator = '" + char + "'"
].join("\n");
miscCoveragePractice("csv.writer", {
  goal: "一行分の値を指定した区切り記号でCSVに書く",
  task: "観測地点B、水深7をセミコロンで区切って書ける writer を作ります。書き込み先は file、区切り記号は separator です。",
  hint: "csv.writer に file と delimiter=separator を渡します。続く行が row を書き込みます。",
  setup: csvWriteSetup("['A', 4]", ","),
  practiceSetup: csvWriteSetup("['B', 7]", ";"),
  line: "writer = csv.writer(file, delimiter=separator, lineterminator='\\n')",
  missing: "writer = ...", after: "writer.writerow(row)\nprint(file.getvalue().strip())",
  output: "A,4", expected: "B;7"
});

const pushSetup = name => [
  "from contextlib import ExitStack", "name = " + JSON.stringify(name),
  "def close_record(error_type, error, traceback):",
  "    print(name + ' を閉じる')",
  "with ExitStack() as stack:",
  "    print(name + ' を読む')"
].join("\n");
miscCoveragePractice("contextlib.ExitStack.push", {
  goal: "with から出るときに呼ばれる処理を登録する",
  task: "補助コードの close_record を stack.push に渡し、with が終わったときに「水温記録 を閉じる」が表示されるようにしてください。",
  hint: "push へ渡すのは close_record という処理そのものです。いま呼び出すための括弧は名前の直後には置きません。",
  setup: pushSetup("水深記録"), practiceSetup: pushSetup("水温記録"),
  line: "stack.push(close_record)", indent: "    ",
  output: "水深記録 を読む\n水深記録 を閉じる", expected: "水温記録 を読む\n水温記録 を閉じる"
});

const imageFolderSetup = (filename, input) => [
  "from pathlib import Path", "from tempfile import TemporaryDirectory", "import imageio.v2 as iio", "import numpy as np",
  "with TemporaryDirectory() as folder:",
  "    path = Path(folder) / '" + filename + "'",
  "    " + input
].join("\n");
const pngSetup = (input, ready = false) => imageFolderSetup("frame.png", "image = np.array(" + input + ", dtype='uint8')") +
  (ready ? "\n    iio.imwrite(path, image)" : "");
miscCoveragePractice("imageio.v2.imread", {
  goal: "PNGファイルを読み、画素を持つ配列として受け取る",
  task: "補助コードが2行2列のPNGを作ります。iio.imread で path の画像を読み、pixels に入れてください。実行すると左上と右下の画素が表示されます。",
  hint: "path はPNGファイルがある場所です。ファイル名を読み込みの括弧の中に置きます。",
  setup: pngSetup("[[2, 3], [4, 5]]", true),
  practiceSetup: pngSetup("[[7, 8], [9, 10]]", true),
  line: "pixels = iio.imread(path)", missing: "pixels = ...", indent: "    ",
  after: "    print(int(pixels[0, 0]), int(pixels[1, 1]))",
  output: "2 5", expected: "7 10"
});

miscCoveragePractice("imageio.v2.imwrite", {
  goal: "画素の配列をPNGファイルとして書く",
  task: "左上の画素が18の画像 image を path に書いてください。補助コードでファイルを開き直すと、左上の画素を確認できます。",
  hint: "iio.imwrite に、書き込み先の path、画像を持つ image の順に渡します。",
  setup: pngSetup("[[12, 13], [14, 15]]"),
  practiceSetup: pngSetup("[[18, 19], [20, 21]]"),
  line: "iio.imwrite(path, image)", indent: "    ",
  after: "    written = iio.imread(path)\n    print(int(written[0, 0]))",
  output: "12", expected: "18"
});

miscCoveragePractice("imageio.v2.get_reader", {
  goal: "必要なときに画像の1枚を取り出せる読み取り用の値を開く",
  task: "保存したPNGを iio.get_reader で開く行を書いてください。読み取り用に開いた値を reader という名前で使い、補助コードが最初の画像の左上の値を表示します。",
  hint: "with iio.get_reader(path) as reader: の形で開くと、with の終わりで閉じます。",
  setup: pngSetup("[[2, 3], [4, 5]]", true),
  practiceSetup: pngSetup("[[7, 8], [9, 10]]", true),
  line: "with iio.get_reader(path) as reader:", missing: "with ... as reader:", indent: "    ",
  after: "        print(int(reader.get_data(0)[0, 0]))",
  output: "2", expected: "7"
});

const pngLegacySetup = (input, role) => "from imageio.core.format import Format\n" +
  pngSetup(input, role === "reader") + "\n    with iio.get_" + role + "(path, format='PNG-PIL') as " + role + ":";
miscCoveragePractice("imageio.core.format.Format.Reader", {
  goal: "開いた値が ImageIO の読み取り用クラスの仲間かを確かめる",
  task: "PNGを開いた reader が Format.Reader の一種であることを isinstance で確かめてください。開いた値を使って左上の画素も確認します。",
  hint: "isinstance の第1引数が確認したい値、第2引数が調べたいクラスです。Format.Reader はライブラリが読み取り用の値を組み立てるときに使う元のクラスです。",
  setup: pngLegacySetup("[[2, 3], [4, 5]]", "reader"),
  practiceSetup: pngLegacySetup("[[7, 8], [9, 10]]", "reader"),
  line: "print(isinstance(reader, Format.Reader))", indent: "        ",
  after: "        print(int(reader.get_data(0)[0, 0]))",
  output: "True\n2", expected: "True\n7"
});
miscCoveragePractice("imageio.core.format.Format.Writer", {
  goal: "開いた値が ImageIO の書き込み用クラスの仲間かを確かめる",
  task: "PNGの writer が Format.Writer の一種であることを isinstance で確かめてください。補助コードが実際に画像を書いて、左上の画素を表示します。",
  hint: "isinstance の第1引数が確認したい値、第2引数が調べたいクラスです。Format.Writer はライブラリが書き込み用の値を組み立てるときに使う元のクラスです。",
  setup: pngLegacySetup("[[2, 3], [4, 5]]", "writer"),
  practiceSetup: pngLegacySetup("[[7, 8], [9, 10]]", "writer"),
  line: "print(isinstance(writer, Format.Writer))", indent: "        ",
  after: "        writer.append_data(image)\n    print(int(iio.imread(path)[0, 0]))",
  output: "True\n2", expected: "True\n7"
});

const gifSetup = (first, second, ready = false) => imageFolderSetup(
  "frames.gif", "frames = [np.full((2, 2), " + first + ", dtype='uint8'), np.full((2, 2), " + second + ", dtype='uint8')]"
) + (ready ? "\n    iio.mimwrite(path, frames)" : "");
miscCoveragePractice("imageio.v2.mimread", {
  goal: "GIFに入っている画像を順番にすべて読み込む",
  task: "2枚の画像を持つGIFを iio.mimread で読み、images に入れてください。補助コードは画像の枚数と、2枚目の左上の赤色成分を表示します。",
  hint: "iio.mimread にGIFを置いた場所 path を渡します。",
  setup: gifSetup("17", "39", true),
  practiceSetup: gifSetup("21", "58", true),
  line: "images = iio.mimread(path)", missing: "images = ...", indent: "    ",
  after: "    print(len(images), int(images[1][0, 0, 0]))",
  output: "2 39", expected: "2 58"
});
miscCoveragePractice("imageio.v2.mimwrite", {
  goal: "複数の画像を1つのGIFファイルに書く",
  task: "補助コードの2枚の画像 frames を、指定された path のGIFに順番に書いてください。実行すると読み直した画像の枚数と明るさを確認できます。",
  hint: "iio.mimwrite に書き込み先を最初に渡し、次に画像を並べたリストを渡します。",
  setup: gifSetup("17", "39"),
  practiceSetup: gifSetup("21", "58"),
  line: "iio.mimwrite(path, frames)", indent: "    ",
  after: "    images = iio.mimread(path)\n    print(len(images), int(images[0][0, 0, 0]), int(images[1][0, 0, 0]))",
  output: "2 17 39", expected: "2 21 58"
});

const imageHelpSetup = plugin => [
  "import imageio", "from contextlib import redirect_stdout", "from io import StringIO",
  "plugin = '" + plugin + "'", "capture = StringIO()",
  "with redirect_stdout(capture):"
].join("\n");
miscCoveragePractice("imageio.help", {
  goal: "名前を指定して画像形式を扱う道具の説明を表示する",
  task: "imageio.help を使って JPEG-PIL の説明を表示してください。補助コードは長い説明の1行目だけを出力欄に表示します。",
  hint: "括弧内にプラグイン名を持つ plugin を置きます。説明は戻り値ではなく、呼び出したときに表示されます。",
  setup: imageHelpSetup("PNG-PIL"),
  practiceSetup: imageHelpSetup("JPEG-PIL"),
  line: "imageio.help(plugin)", indent: "    ",
  after: "print(capture.getvalue().splitlines()[0])",
  output: "PNG-PIL - Portable network graphics via Pillow",
  expected: "JPEG-PIL - JPEG (ISO 10918) via Pillow"
});
