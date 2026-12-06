const executionPhaseLabels = {
  "f90nml-package": "f90nml の準備",
  fixture: "教材データの準備中",
  checks: "練習問題の判定中",
  result: "実行結果の表示中"
};

const pythonErrorLessons = {
  NameError: "error-name",
  AttributeError: "attribute-error",
  TypeError: "error-type",
  ValueError: "error-value",
  FileNotFoundError: "open-read-mode",
  UnicodeDecodeError: "file-encoding",
  ZeroDivisionError: "zero-division",
  IndexError: "error-index-key",
  KeyError: "error-key",
  SyntaxError: "error-syntax",
  IndentationError: "error-indent",
  TabError: "error-indent"
};

const pythonErrorTypes = {
  int: "整数",
  float: "小数を扱う数",
  str: "文字列",
  bool: "真偽値",
  NoneType: "値がないことを表す None",
  list: "リスト",
  tuple: "タプル",
  dict: "辞書",
  set: "集合",
  ndarray: "NumPyの配列",
  module: "読み込んだモジュール",
  function: "関数"
};

function pythonErrorType(name) {
  return Object.hasOwn(pythonErrorTypes, name) ? pythonErrorTypes[name] : name + " 型の値";
}

function explainPythonError({type, message = "", name, filename, source, dataLine, dataColumn, phase}, code) {
  let match;
  switch (type) {
    case "TabError":
      return ["行頭の字下げに、タブと半角スペースが混ざっています。", "同じまとまりの行は、半角スペースだけで字下げをそろえます。このアプリでは1段を4個にします。"];
    case "IndentationError":
      if (/expected an indented block/.test(message)) {
        return ["if、for、def などで始まるまとまりの中に、字下げした処理が見つかりません。", "コロン「:」で終わる行の次に、半角スペースを4個追加して処理を書きます。", "if True:\n    print('実行する')"];
      }
      if (/unexpected indent/.test(message)) {
        return ["この位置では、行頭にこれ以上の字下げを置けません。", "該当行の左端を見て、同じまとまりにある前の行と字下げをそろえます。最も外側の行は左端から書き始めます。"];
      }
      return ["この行の字下げ幅が、前に作ったまとまりと合っていません。", "どの if や for の中にある行かを確認し、そのまとまりのほかの行と先頭の半角スペースの数を合わせます。"];
    case "SyntaxError": {
      const invalid = message.match(/invalid (?:non-printable )?character\b.*?U\+([0-9a-f]+)\b/i);
      if (invalid) {
        const point = Number.parseInt(invalid[1], 16);
        const quote = {0x2018: "'", 0x2019: "'", 0x201c: '"', 0x201d: '"'}[point];
        const replacement = point >= 0xff01 && point <= 0xff5e ? String.fromCodePoint(point - 0xfee0)
          : point === 0x3000 ? " " : quote;
        if (replacement !== undefined) {
          const found = String.fromCodePoint(point);
          const explanation = quote ? "スマート引用符" : "全角の文字";
          const half = replacement === " " ? "半角スペース" : `半角の「${replacement}」`;
          return [`${explanation}「${found}」は、この位置でPythonの記号として使えません。`,
            `エラーが示した「${found}」を${half}に打ち直します。`];
        }
      }
      if (/expected ':'/.test(message)) {
        return ["Pythonが行末にコロン「:」を必要としています。", "if、for、def などでまとまりを始める行の末尾に、半角の : を書きます。", "depth = 10\nif depth > 0:\n    print(depth)  # 10"];
      }
      if ((match = message.match(/['"]([([{])['"] was never closed/))) {
        const closing = {"(": ")", "[": "]", "{": "}"}[match[1]];
        return ["開いた「" + match[1] + "」に対応する閉じ記号「" + closing + "」が見つかりません。", "該当行から下をたどり、そのまとまりの終わりに「" + closing + "」を入れます。", "print([10, 20])"];
      }
      if ((match = message.match(/unmatched ['"]([)\]}])['"]/))) {
        return ["閉じ記号「" + match[1] + "」に対応する開き記号が見つかりません。", "該当行と直前の行で、開く記号と閉じる記号が1組ずつになっているか数えます。", "print(10)"];
      }
      if (/does not match opening parenthesis/.test(message)) {
        return ["開いた記号と閉じた記号の種類が合っていません。", "丸括弧は ( と )、角括弧は [ と ] のように、同じ種類で閉じます。", "print([10, 20])"];
      }
      if (/unterminated (?:triple-quoted )?string literal|EOL while scanning string literal/.test(message)) {
        return ["文字列を始める引用符に対応する、最後の引用符が見つかりません。", "文字列の前後に同じ種類の半角引用符を書きます。", "print('海')"];
      }
      if ((match = message.match(/invalid character ['‘](.+?)['’] \(U\+/))) {
        return ["「" + match[1] + "」は、この位置でPythonの記号として使えません。", "括弧、カンマ、イコール、引用符を、見本と同じ半角の記号で打ち直します。表示したい文章の文字は引用符で囲みます。", "value = 10\nprint('海', value)"];
      }
      if (/invalid decimal literal|leading zeros in decimal/.test(message)) {
        return ["数の書き方として読めない文字や、先頭の0が含まれています。", "計算する数なら 2 のように書き、'002' のように桁を残す時刻ラベルなら引用符で囲みます。", "number = 2\nstamp = '002'"];
      }
      if (/forgot a comma|maybe you meant.*comma/i.test(message)) {
        return ["並べて書いた値の間に、区切りのカンマ「,」が足りない可能性があります。", "リストの要素や関数に渡す値を一つずつ確認し、それぞれを半角のカンマで区切ります。", "values = [10, 20]"];
      }
      if (/cannot assign to|assignment.*expression/.test(message)) {
        return ["「=」の左側に、値を保存する場所として使えない式が書かれています。", "値を入れるときは左側に変数名を書きます。2つを比べる条件では == を使います。", "depth = 10\nif depth == 10:\n    print(depth)"];
      }
      if (/outside (?:function|loop)|not properly in loop/.test(message)) {
        return ["return や break などを使えるまとまりの外に、その命令が書かれています。", "return は def の中、break と continue は for や while の中に書きます。行頭の字下げで、その内側になっていることを確認します。"];
      }
      return ["Pythonがこの部分を文として組み立てられませんでした。", "示された行とその直前で、括弧・引用符の閉じ忘れ、カンマ、行末の : を確認します。示された行は、Pythonが書き方の問題に気づいた場所です。"];
    }
    case "UnboundLocalError":
      name ??= message.match(/cannot access local variable ['"](.+?)['"]/)?.[1];
      return [name ? "関数の中で「" + name + "」に値を入れる前に、その名前を読もうとしました。" : "関数の中の変数を、値を入れる前に読もうとしました。", "if に入らない場合も含め、読まれる前に必ず代入されるか確かめます。", "def count(wet):\n    total = 0\n    if wet:\n        total = 1\n    return total"];
    case "NameError":
      name ??= message.match(/name ['"](.+?)['"] is not defined/)?.[1];
      return [name ? "「" + name + "」という名前を使いましたが、その時点でPythonはその名前を見つけられませんでした。" : "使った名前が、その時点で見つかりませんでした。",
        "名前のつづりや大文字・小文字をそろえます。変数なら使う行より先で代入し、道具の名前なら先に import します。文字そのものを表示したい場合は引用符で囲みます。",
        name === "np" ? "import numpy as np\nprint(np.array([10, 20]))" : "depth = 10\nprint(depth)"];
    case "TypeError": {
      if ((match = message.match(/unsupported operand type\(s\) for (.+?): ['"]([^'"]+)['"] and ['"]([^'"]+)['"]/))) {
        return ["「" + match[1] + "」の左右に、" + pythonErrorType(match[2]) + "と" + pythonErrorType(match[3]) + "が入っています。この組み合わせでは、その計算ができません。",
          "左右の値を確かめます。数字を表す文字列を計算に使うなら int や float で数へ変え、数を文字としてつなぐなら str で文字列へ変えます。", "print(int('3') + 2)  # 5\nprint('水深 ' + str(2))  # 水深 2"];
      }
      if ((match = message.match(/can only concatenate (str|list|tuple) \(not ['"]([^'"]+)['"]\)/))) {
        if (match[1] === "str") return ["「+」の左に文字列があり、右に" + pythonErrorType(match[2]) + "があります。文字列をつなぐには、右側も文字列にする必要があります。",
          "数を足したいなら、数字を表す文字列を int や float で変換します。文字をつなぎたいなら、右側を str で文字列へ変えます。",
          "print(int('3') + 2)  # 5\nprint('3' + str(2))  # 32"];
        const container = pythonErrorType(match[1]);
        return [container + "に「+」で" + pythonErrorType(match[2]) + "を直接つなごうとしました。", "つなげる値を両方とも同じ種類の並びにします。リストに1個だけ付け足すなら append を使えます。",
          match[1] === "list" ? "[10, 20] + [30]  # [10, 20, 30]" : "(10, 20) + (30,)  # (10, 20, 30)"];
      }
      if ((match = message.match(/['"]([^'"]+)['"] object is not callable/))) {
        return ["丸括弧「()」のすぐ前を評価すると" + pythonErrorType(match[1]) + "になります。この値は関数のように呼べません。",
          "丸括弧の左の値を確認します。数や属性を読むだけなら丸括弧を外します。関数を呼ぶつもりなら、同じ名前に数や None を代入していないか確認します。",
          "depth = 10\nprint(depth)  # depth() とは書かない"];
      }
      if ((match = message.match(/['"]([^'"]+)['"] object is not subscriptable/))) {
        return ["角括弧「[ ]」の左は" + pythonErrorType(match[1]) + "です。この値から位置やキーを指定して取り出すことはできません。",
          "角括弧の左を確認し、並びの位置ならリストや文字列、名前で選ぶなら辞書を用意します。", "depths = [10, 20]\nprint(depths[0])  # 10"];
      }
      if ((match = message.match(/['"]([^'"]+)['"] object is not iterable/))) {
        return [pythonErrorType(match[1]) + "から、値を一つずつ取り出そうとしました。この値には、その取り出し方がありません。",
          "for の in の右や、list() に渡した値を確認します。1個の数を1回だけ取り出すなら、その数をリストに包めます。", "for depth in [10]:\n    print(depth)"];
      }
      if (/indices must be integers|string indices must be integers/.test(message)) {
        return ["並びの要素を取り出す場所に、整数の位置として使えない値が入っています。",
          "先頭の位置は 0 です。リストや文字列の [ ] には位置の整数を入れます。名前で値を取り出したいなら、辞書が必要です。", "values = [10, 20]\nvalues[0]  # 10\nrecord = {'depth': 20}\nrecord['depth']  # 20"];
      }
      if ((match = message.match(/missing \d+ required (?:positional|keyword-only) argument[s]?: (.+)/))) {
        return ["関数の丸括弧に、必要な入力 " + match[1] + " が足りません。", "関数の def や辞書の呼び出し書式を見て、必要な値を丸括弧の中に追加します。",
          "def double(value):\n    return value * 2\nprint(double(10))  # value に 10 を渡す"];
      }
      if ((match = message.match(/unexpected keyword argument ['"](.+?)['"]/))) {
        return ["「" + match[1] + "=」という名前付きの入力を渡しましたが、この関数はその名前を受け取りません。",
          "辞書にある関数の引数の名前とつづりを照合します。受け取る位置が決まっている引数は、書式に従って名前を付けずに渡します。"];
      }
      if ((match = message.match(/multiple values for argument ['"](.+?)['"]/))) {
        return ["「" + match[1] + "」に対応する値を2回渡しています。", "順番で渡した値と「名前=値」で渡した値が同じ引数に対応していないか確認し、その入力を1回にします。"];
      }
      if (/takes .*arguments? but .* (?:were|was) given|takes (?:at most|exactly|no) .*argument|expected at most .*argument/.test(message)) {
        return ["関数に渡した値の個数が、受け取れる個数と合っていません。", "丸括弧内の値をカンマごとに数え、関数の書式に合わせます。メソッドではドットの左の対象を、括弧の中で重ねて渡していないか確認します。"];
      }
      return ["この操作に渡った値の種類、または渡し方が、受け取り側の決まりに合っていません。", "該当行で使っている値を一つずつ確認します。type(値) で値の種類を調べ、関数なら辞書で引数の種類と個数を確かめます。", "print(type('3').__name__)  # str\nprint(type(3).__name__)  # int"];
    }
    case "FrozenInstanceError":
      return ["frozen=True で作った値の属性に、後から新しい値を入れようとしました。",
        "一部の値を変えた版が必要な場合は、dataclasses.replace(元の値, 属性名=新しい値) を呼び、新しい値を受け取ります。"];
    case "AttributeError": {
      match = message.match(/['"]([^'"]+)['"] object has no attribute ['"](.+?)['"]/);
      name ??= match?.[2] ?? message.match(/has no attribute ['"](.+?)['"]/)?.[1];
      const module = message.match(/module ['"](.+?)['"] has no attribute/)?.[1];
      const target = module ? "読み込んだ「" + module + "」" : match ? pythonErrorType(match[1]) : "ドットの左側の値";
      return [target + "から" + (name ? "「" + name + "」" : "指定した名前") + "を取り出そうとしましたが、その名前が見つかりません。",
        match?.[1] === "NoneType" ? "ドットの左側に入るはずの値が None です。どの行の戻り値が None になったかを確かめ、期待した値を受け取るようにします。sort() のように元の値を変更して None を返す処理もあります。" :
          "ドットの右のつづりと、左側に実際に入っている値を確かめます。辞書に登録した名前から取り出す形は record['depth'] です。", "record = {'depth': 10}\nprint(record['depth'])"];
    }
    case "IndexError":
      if (/pop from an empty deque/.test(message)) {
        return ["左端や右端から値を取り出そうとしましたが、deque に値が一つもありません。",
          "if cache: で中身があることを確かめてから cache.popleft() を実行します。"];
      }
      if ((match = message.match(/index (-?\d+) is out of bounds for axis (\d+) with size (\d+)/))) {
        return ["配列の方向（軸）" + match[2] + "には値が" + match[3] + "個あります。位置 " + match[1] + " を指定しましたが、その位置は範囲の外です。",
          "配列の shape で各方向の長さを調べます。先頭は0番で、たとえば長さ3なら0、1、2番を選べます。"];
      }
      if (/pop from empty/.test(message)) return ["空のリストから値を取り出そうとしました。", "取り出す前にリストに中身があるかを調べます。", "values = []\nif values:\n    print(values.pop())"];
      return ["指定した位置に値がありません。", "先頭は0番です。たとえば2個しかないリストの位置は0番と1番です。len(並び) で個数を確認します。", "values = [10, 20]\nprint(values[1])  # 20"];
    case "KeyError":
      return [(message ? "「" + message + "」というキー（値を取り出す名前）が見つかりません。" : "指定したキー（値を取り出す名前）が見つかりません。"),
        "辞書なら keys()、データ表なら columns を見て、登録された名前を確かめます。数の 1 と文字列の '1' は異なるキーです。", "record = {'depth': 10}\nprint(list(record.keys()))  # ['depth']"];
    case "ValueError":
      if ((match = message.match(/^(min|max)\(\) (?:iterable argument is empty|arg is an empty sequence)$/))) {
        const operation = match[1];
        const result = operation === "max" ? "最大値" : "最小値";
        return [operation + "() の丸括弧に渡した並びに、値が一つもありません。そのため " + result + "を選べません。",
          "リストが空の場合の扱いを先に決めます。例えば、データがなければ「記録なし」と表示し、データがある場合だけ " + operation + "() を実行します。",
          "readings = []\nif len(readings) == 0:\n    print('記録なし')\nelse:\n    print(" + operation + "(readings))"];
      }
      if ((match = message.match(/invalid literal for int\(\) with base (\d+): (.+)/))) {
        return ["int() に渡した " + match[2] + " は、" + match[1] + "進数の整数として読めません。",
          "入力が整数を表す書き方になっているかを確かめます。例えば '12.5' を小数として読むなら float('12.5') を使います。", "int('12')       # 12\nfloat('12.5')   # 12.5"];
      }
      if ((match = message.match(/could not convert string to float: (.+)/))) {
        return ["float() に渡した " + match[1] + " は、小数も扱える数として読めません。",
          "単位や説明の文字を分けて、数字の部分だけを渡します。CSVを読んでいる場合、見出しの行を数として扱っていないかも確認します。", "float('12.5')  # 12.5"];
      }
      if ((match = message.match(/cannot reshape array of size (\d+) into shape (.+)/))) {
        return ["配列には値が" + match[1] + "個ありますが、指定した形 " + match[2] + " に入る個数と合っていません。",
          "reshape に渡す各方向の長さを掛け、元の値の個数と同じになるようにします。", "import numpy as np\nnp.arange(6).reshape(2, 3)  # 2 × 3 = 6個"];
      }
      if ((match = message.match(/could not be broadcast together with shapes (.+)/))) {
        return ["配列の形 " + match[1] + " を、位置ごとに計算できるよう対応づけられません。",
          "両方の shape を右端から比べます。同じ長さか、片方が1の方向は対応できます。どの方向のデータをそろえるか見直します。", "import numpy as np\nnp.array([[1], [2]]) + np.array([10, 20])  # [[11, 21], [12, 22]]"];
      }
      if (/values to unpack/.test(message)) {
        return ["「=」の右にある値の個数が、左側で受け取る名前の数と合っていません。", "右側の値の個数を確かめ、左側の名前を同じ数だけ並べます。", "x, y = [10, 20]  # x は10、y は20"];
      }
      if (/range\(\) arg 3 must not be zero|slice step cannot be zero/.test(message)) {
        return ["値を取り出すときの進み幅に 0 が指定されています。0ずつ進むと次の位置に移れません。", "1つずつ進むなら 1 を使い、逆向きに1つずつなら -1 を使います。", "list(range(0, 6, 2))  # [0, 2, 4]"];
      }
      if (/math domain error/.test(message)) {
        return ["数学の演算に、実数で答えを出せる範囲の外の値を渡しました。",
          "渡した数と演算の条件を確かめます。例えば平方根を求める math.sqrt() の入力は0以上、自然対数を求める math.log() の入力は0より大きい数です。", "import math\nmath.sqrt(4)  # 2.0"];
      }
      return ["操作には値を渡せましたが、その中身が、この操作で許される条件に合っていません。", "該当行の入力を表示して、関数の辞書にある使える範囲や書き方と比べます。たとえば int('12') は読めますが、int('海') は整数として読めません。"];
    case "ZeroDivisionError":
      if (/cannot be raised to a negative power/.test(message)) {
        return ["0 を負の回数だけ累乗しようとしました。例えば 0 ** -1 は 1 を 0 で割る計算になるため実行できません。", "「**」の左の値が 0、右が負になる場合を分けて扱います。"];
      }
      return ["割り算または余りを求める計算で、右側の値が 0 になりました。0 では割れません。",
        "「/」「//」「%」の右側を確かめます。変数なら、その直前で値を表示します。0 の場合の扱いを決め、分けて処理します。", "total = 10\ncount = 2\nif count != 0:\n    print(total / count)  # 5.0"];
    case "ModuleNotFoundError":
      name ??= message.match(/No module named ['"](.+?)['"]/)?.[1];
      if (name === "plume") return ["Pythonが探索先から plume パッケージを見つけられませんでした。",
        "研究Notebookでは PLUME_REPO_DIR にクローンの場所を指定し、plume フォルダーの親である src を sys.path に加える設定セルを再実行します。Python Labでは「sys.path にパッケージの親フォルダーを加える」で試せます。"];
      if (name === "f90nml") return ["RUNINFO を読む f90nml がPythonに読み込まれていません。",
        "接続を確認し、辞書の f90nml.read レッスンを開き直して実行します。このレッスンが必要なパッケージを準備します。"];
      return [name ? "読み込もうとした「" + name + "」が、今のPython環境で見つかりません。" : "指定したモジュールが、今のPython環境に見つかりません。",
        "import のつづりを教材と比べます。外部ライブラリの場合は、Python Labで使えるライブラリか、見本の読み込み方を確認します。", "import numpy as np"];
    case "ImportError":
      return ["読み込みを始めましたが、指定した名前や、読み込みに必要な機能を用意できませんでした。",
        "from … import … の前側と後ろ側のつづりを、教材の見本と比べます。モジュール内の名前を選ぶ書き方は、たとえば from math import sqrt です。", "from math import sqrt\nprint(sqrt(9))  # 3.0"];
    case "FileNotFoundError":
      return [filename ? "指定した場所「" + filename + "」に、読み込むファイルやフォルダが見つかりません。" : "指定した場所に、読み込むファイルやフォルダが見つかりません。",
        "ファイルを選んだか確認します。名前、拡張子（.csv など）、フォルダの指定が、実際に選んだファイルと一致しているか見ます。"];
    case "IsADirectoryError":
      return ["ファイルを開く場所に、フォルダの名前を渡しました。", "フォルダ名に加え、中のファイル名と拡張子まで指定します。", "from pathlib import Path\nPath('data') / 'depth.csv'"];
    case "PermissionError":
      return ["指定されたファイルに対する読み取りや書き込みが許可されていません。", "読みたいときはモード 'r' を使います。保存するときは、教材の保存例にある書き込めるフォルダとファイル名を選びます。"];
    case "FileExistsError":
      return ["新しく作る指定をしましたが、指定した名前のファイルやフォルダがすでにあります。", "別のファイル名を指定するか、既存のフォルダをそのまま使う処理なら mkdir(exist_ok=True) を検討します。"];
    case "OSError":
      if (/NetCDF: Unknown file format|NetCDF: HDF error/.test(message)) {
        return ["NetCDFを開こうとしましたが、読み込みに使うライブラリがファイルの中身を読み取れませんでした。",
          "選んだファイルが教材で指定した .nc かを確かめます。ダウンロードが完了したファイルや、見本の模擬データで同じ処理を試すと、ファイルに問題があるかを切り分けられます。"];
      }
      break;
    case "JSONDecodeError":
      return ["読み込んだ文字が、JSONの書き方に合っていません。" + (dataLine ? " JSONデータ側の" + dataLine + "行目・" + dataColumn + "文字目付近で問題が見つかりました。" : ""),
        "JSONの名前と文字列には二重引用符を使います。閉じ括弧の前に余分なカンマがないか、文字列やファイルが空でないかを確かめます。", '{"depth": 10}'];
    case "UnicodeDecodeError":
      return ["ファイルの中のバイトを、指定された文字コードの文字として読めませんでした。", "ファイルを作ったときの文字コードに合わせます。たとえばUTF-8で保存したCSVなら、開くときも encoding='utf-8' を指定します。", "open('depth.csv', encoding='utf-8')"];
    case "UnicodeEncodeError":
      return ["書き出す文字の中に、指定の文字コードで表せない文字があります。", "日本語を含むファイルを保存するなら、書き込み先で使える文字コードを選びます。UTF-8で保存する例を確認できます。", "open('depth.csv', 'w', encoding='utf-8')"];
    case "AssertionError": {
      const detail = message && /[ぁ-んァ-ヶ一-龠]/u.test(message) ? " 確認された条件についてのメモ「" + message + "」" : "";
      if (phase === "checks" && source !== "code") {
        return ["練習問題の判定で、コードの動きや結果が、期待された条件に一致しませんでした。" + detail,
          "問題文の入力と期待される結果を確認し、同じ入力で関数を呼んで実際の戻り値を表示します。"];
      }
      return ["assert が確認した条件が成り立たなかったため、実行が止まりました。" + detail,
        /^\s*assert\b/.test(code ?? "") ? "示された assert の条件を見ます。比較している場合は、左右の値をそれぞれ print して、どこが違うか確かめます。" :
          "条件を確かめた場所で、実際の値がどうなっているかを表示します。"];
    }
    case "StopIteration":
      return ["next() が次の値を求めましたが、すでに最後まで取り出しています。", "終わりを表す値を next の2つ目の引数で渡すか、for で順に取り出します。for は値が尽きると繰り返しを終えます。", "it = iter([10])\nprint(next(it))  # 10\nprint(next(it, '終了'))  # 終了"];
    case "EOFError":
      return ["入力の終わりに達し、受け取れるデータが残っていません。", "input() を使う練習では、入力の代わりに文字列を変数へ直接入れられます。ファイルを読んでいる場合は、必要な中身が入っているか確認します。", "depth_text = '12'\nprint(int(depth_text))"];
    case "RecursionError":
      return ["関数が自分自身などを呼び続け、Pythonが許す呼び出しの深さを超えました。", "どの入力で呼び出しを終えるかを確かめます。例えば数を1ずつ減らす処理なら、0のときに戻る条件と、次に渡す数を確認します。"];
    case "OverflowError":
      return ["計算や変換で、指定された型に入れられる数の範囲を超えました。", "元の値の大きさと、変換先に入れられる範囲を確かめます。たとえば1バイトの符号なし整数は0〜255です。"];
    case "MemoryError":
      return ["処理中の値を置くために、ブラウザ内で使えるメモリが足りなくなりました。", "小さいデータで動きを確かめます。ファイルを順に処理している場合は、全部を同時に読み込まず、必要な分だけ読みます。"];
    case "LinAlgError":
      return ["行列を使う計算が、入力された行列の条件を満たさず進められませんでした。", "行列の形と実際の値を見ます。例えば逆行列を求める場合は、行と列の数が同じで、元の変換を逆にたどれる行列が必要です。"];
    case "SystemExit":
      return ["コードが Python に実行を終了するよう指示しました。", "続ける予定だった場合は、sys.exit() や raise SystemExit がどの条件で実行されたかを確認します。"];
    case "AxisError":
      return ["配列に存在しない方向（軸）を指定しました。", "shape で、配列にいくつの方向があるか確認します。例えば2行3列の表では、方向の指定 axis=0 と axis=1 が使えます。"];
    case "RuntimeError":
      if (/generator raised StopIteration/.test(message)) {
        return ["ジェネレーターの中から、次の値がないことを表す StopIteration がそのまま外に出ました。", "ジェネレーターの処理を終えるときは return を使います。中で別の並びに next() を使う場合は、残りの値がないときの扱いも決めます。"];
      }
      break;
  }
  return ["実行中に " + type + " が発生しました。" + (message && /[ぁ-んァ-ヶ一-龠]/u.test(message) ? " メッセージ「" + message + "」" : ""),
    "この種類のエラーは、原因をここで特定できませんでした。示された行で使った値や、呼び出した関数の入力を一つずつ確認します。"];
}

function explainExecutionError(problem, source) {
  const python = problem.python;
  const lines = source.split("\n");
  const line = python?.source === "code" && Number.isInteger(python.line) && python.line > 0 &&
    python.line <= lines.length ? python.line : undefined;
  const code = line ? lines[line - 1] : undefined;
  let advice;
  if (problem.phase === "timeout") {
    advice = problem.ready ?
      ["この実行は90秒で終わらなかったため、アプリが停止しました。", "終了する条件を満たさない繰り返しや、処理するデータ量を確かめます。まず少ない件数で試すと、どこまで進んだかを確認できます。"] :
      ["Pythonの準備が90秒以内に終わりませんでした。", "接続を確認してから再実行します。最初にライブラリを読み込むときは時間がかかることがあります。"];
  } else if (problem.phase === "f90nml-package") {
    advice = ["RUNINFO を読むための f90nml をダウンロードできませんでした。", "インターネット接続を確認してページを開き直し、もう一度実行してください。"];
  } else if (problem.phase === "packages") {
    advice = ["実行の準備で、import に必要なライブラリを読み込めませんでした。", "通信状況と、見本にある import の書き方を確認して再実行します。"];
  } else if (problem.phase === "files") {
    advice = ["選択されたファイルを実行環境に渡せませんでした。", "教材の指定どおりの名前と拡張子のファイルを選び直し、もう一度実行します。"];
  } else if (problem.phase === "runtime") {
    advice = ["Pythonの実行を始めるための準備が失敗しました。", "接続を確認し、実行をやり直します。続く場合はページを開き直します。"];
  } else if (python?.type) {
    advice = explainPythonError({...python, phase: problem.phase}, code);
  } else {
    advice = ["実行を続けられない問題が発生し、原因を特定できませんでした。", "もう一度実行し、同じ場所で止まる場合は、問題が出る行の入力を小さくして確かめます。"];
  }
  const [reason, next, example] = advice;
  const sourceLabel = {fixture: "教材の準備コード", checks: "アプリの判定コード"}[python?.source];
  const location = line ? "実行したコードの " + line + " 行目" :
    sourceLabel && Number.isInteger(python.line) ? sourceLabel + "の " + python.line + " 行目" : undefined;
  return {reason, next, example, line, code, location, type: python?.type, phase: executionPhaseLabels[problem.phase]};
}
