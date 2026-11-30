const standardApiPractices = Object.create(null);

function standardPracticeResults(description) {
  const pair = /^見本(?:では|は) (.+?)、練習(?:では|は|でも) (.+)$/.exec(description);
  if (!pair) return {expected: description};
  return {observation: "見本の出力は " + pair[1] + " です。", expected: pair[2]};
}

function addStandardApiPractice(name, purpose, task, expected, exampleSetup, exampleBody, practiceSetup, practiceBody, hint, inputs = [], result = purpose) {
  const setup = practiceSetup ?? exampleSetup;
  standardApiPractices[name] = {
    goal: purpose, intro: purpose, task, hint, ...standardPracticeResults(expected), purpose, inputs, result,
    example: [exampleSetup, exampleBody].filter(Boolean).join("\n\n"),
    starter: [setup, "# ここに練習のコードを書きます。"].filter(Boolean).join("\n\n"),
    solution: [setup, practiceBody].filter(Boolean).join("\n\n")
  };
}

function addStandardValuePractice(name, purpose, task, expected, exampleValue, practiceValue, options = {}) {
  const {setup = "", practiceSetup = null, show = "print(result)", hint = "", inputs, result} = options;
  addStandardApiPractice(name, purpose, task, expected, setup, "result = " + exampleValue + "\n" + show,
    practiceSetup, "result = " + practiceValue + "\n" + show, hint, inputs, result);
}

function getStandardApiPractice(name) {
  return standardApiPractices[name];
}

addStandardValuePractice("builtins.bin", "整数を2進数の文字列に直します。先頭の 0b は2進数の目印です。",
  "整数 6 を2進数に直して表示してください。4 + 2 = 6 なので、2進数の桁は 110 になります。",
  "見本では 0b101、練習では 0b110 が表示されます。", "bin(5)", "bin(6)",
  {hint: "bin の括弧に 6 を入れ、返った値を print へ渡します。", inputs: [["number", "2進数で表したい整数です。"]], result: "0b で始まる文字列です。"});

addStandardValuePractice("builtins.oct", "整数を8進数の文字列に直します。先頭の 0o は8進数の目印です。",
  "整数 19 を8進数に直して表示してください。2 × 8 + 3 = 19 になる桁を確かめます。",
  "見本では 0o10、練習では 0o23 が表示されます。", "oct(8)", "oct(19)",
  {hint: "oct(19) を計算します。", inputs: [["number", "8進数で表したい整数です。"]], result: "0o で始まる文字列です。"});

addStandardValuePractice("builtins.hex", "整数を16進数の文字列に直します。16進数では10〜15の桁に a〜f を使います。",
  "色の成分を表す整数 255 を16進数に直して表示してください。15 × 16 + 15 = 255 です。",
  "見本では 0x10、練習では 0xff が表示されます。0x は16進数の目印です。", "hex(16)", "hex(255)",
  {hint: "hex の入力は数値 255 です。引用符は付けません。", result: "0x で始まる文字列です。"});

addStandardValuePractice("builtins.ascii", "値を、ASCII の文字だけで読める表現に直します。日本語などは文字コードを示す記号に置き換わります。",
  "文字列「海」の ascii 表現を表示してください。元の文字と表示を比べます。",
  "見本では 'cat'、練習では引用符付きの '\\u6d77' が表示されます。", "ascii('cat')", "ascii('海')",
  {hint: "ascii('海') を print で表示します。文字列を直接 print した場合と見比べます。", result: "元の値を調べるための文字列表現です。"});

addStandardValuePractice("builtins.complex", "実数の部分と虚数の部分を1つの値にまとめ、複素数を作ります。",
  "実数の部分が 3、虚数の部分が -2 の複素数を作ってください。2つの部分を取り出して順に表示します。",
  "見本では 2.0 4.0、練習では 3.0 -2.0 が表示されます。", "complex(2, 4)", "complex(3, -2)",
  {show: "print(result.real, result.imag)", hint: "complex(実数の部分, 虚数の部分) と書きます。real と imag は括弧を付けずに読み取ります。",
    inputs: [["real", "実数の部分です。"], ["imag", "虚数の部分です。省略すると0です。"]], result: ".real と .imag を持つ complex 型の値です。"});

addStandardValuePractice("builtins.issubclass", "あるクラスが、別のクラスを元にしたクラスか調べます。",
  "bool が int の一種かを調べてください。結果が True なら、真偽値のクラスは整数クラスの機能も受け継ぎます。",
  "見本では False、練習では True が表示されます。", "issubclass(str, int)", "issubclass(bool, int)",
  {hint: "1つ目に調べたいクラス bool、2つ目に元になったか確かめたいクラス int を渡します。",
    inputs: [["class", "調べたいクラスです。例えば bool を渡します。"], ["classinfo", "比較先のクラスです。例えば int を渡します。"]], result: "関係があれば True、なければ False です。"});

addStandardValuePractice("builtins.id", "実行中に、2つの変数が同じ1つのオブジェクトを指すか調べます。",
  "a を b に代入した後、2つの id が等しいか表示してください。代入でリストの中身がコピーされたかを確かめます。",
  "見本では False、練習では True です。id の整数そのものは実行によって変わります。", "id(a) == id(b)", "id(a) == id(b)",
  {setup: "a = [4, 8]\nb = [4, 8]", practiceSetup: "a = [4, 8]\nb = a", hint: "id(a) と id(b) を == で比較します。", result: "オブジェクトを区別する整数です。同じ対象が生きている間は同じ値です。"});

addStandardValuePractice("builtins.hash", "辞書のキーなどの照合に使う整数を求めます。同じと判定される値ならハッシュ値も同じになります。",
  "整数 7 と小数の 7.0 のハッシュ値を比べてください。2つの値が等しいことも表示して確かめます。",
  "見本では False False、練習では True True です。", "hash(a) == hash(b)", "hash(a) == hash(b)",
  {setup: "a = 7\nb = 8", practiceSetup: "a = 7\nb = 7.0", show: "print(a == b, result)", hint: "hash(a) == hash(b) で比較します。",
    inputs: [["object", "ハッシュ値を計算できる値。整数や文字列を渡せます。リストでは TypeError が起きます。"]],
    result: "ハッシュ値を表す整数です。ハッシュ値が同じだけでは、元の値が等しいとは判断できません。"});

addStandardValuePractice("builtins.dir", "オブジェクトが持つ名前として、どんなものが見つかるかを一覧にします。",
  "文字列 'sea' の一覧に upper という名前があるか調べてください。それが True なら、'sea'.upper() も試して SEA を表示します。",
  "見本では True と [10, 20, 30]、練習では True と SEA が順に表示されます。", "'append' in dir(values)", "'upper' in dir(text)",
  {setup: "values = [10, 20]", practiceSetup: "text = 'sea'", show: "print(result)", hint: "'upper' in dir(text) で一覧に名前があるかを確認し、次に print(text.upper()) を書きます。", result: "属性などの名前を並べた文字列のリストです。"});
standardApiPractices["builtins.dir"].example += "\nvalues.append(30)\nprint(values)";
standardApiPractices["builtins.dir"].solution += "\nprint(text.upper())";

addStandardApiPractice("builtins.object", "独自のデータを何も持たない、最も基本的なオブジェクトを作ります。",
  "object() を1回呼び、同じ結果を a と b の2つの名前で参照してください。a is b が True になることを確かめます。",
  "見本では False、練習では True です。呼ぶ回数が違うため参照する対象が変わります。",
  "", "a = object()\nb = object()\nprint(a is b)", "", "a = object()\nb = a\nprint(a is b)",
  "is は左右の値が同じ1つのオブジェクトを指すかを調べます。");

addStandardValuePractice("builtins.vars", "オブジェクトに保存されている属性の名前と値を辞書として確認します。",
  "観測所を表す reading の属性を vars で辞書として取得してください。depth に対応する値 12 を表示します。",
  "見本では 18、練習では 12 が表示されます。", "vars(reading)", "vars(reading)",
  {setup: "from types import SimpleNamespace\n\nreading = SimpleNamespace(site='A', depth=18)",
    practiceSetup: "from types import SimpleNamespace\n\nreading = SimpleNamespace(site='B', depth=12)", show: "print(result['depth'])",
    hint: "vars(reading) で辞書を受け取り、辞書のキー 'depth' を使って取り出します。",
    result: "属性名をキー、属性の値を値にする辞書です。属性辞書を持たない対象では TypeError が起きます。"});

addStandardApiPractice("builtins.delattr", "指定した属性を、オブジェクトから取り除きます。",
  "reading の depth 属性を delattr で消してください。site は残し、depth が存在するかと site の値を順に表示します。",
  "見本では False 3、練習では False B です。消した属性だけがなくなります。",
  "from types import SimpleNamespace\n\nreading = SimpleNamespace(label='old', count=3)",
  "delattr(reading, 'label')\nprint(hasattr(reading, 'label'), reading.count)",
  "from types import SimpleNamespace\n\nreading = SimpleNamespace(site='B', depth=12)",
  "delattr(reading, 'depth')\nprint(hasattr(reading, 'depth'), reading.site)", "2つ目の引数は属性名の文字列 'depth' です。",
  [["obj", "属性を持つ対象です。"], ["name", "消す属性の名前を文字列で指定します。"]], "戻り値は None です。オブジェクトの状態が変わります。");

addStandardValuePractice("builtins.globals", "このファイル全体で使える名前を辞書として取得します。",
  "関数の中から globals() を呼び、ファイルの先頭にある STATION の値と、関数内だけの local_name が含まれるかを表示してください。",
  "見本では A False、練習では B False です。ファイル全体の名前と関数内の名前を区別できます。", "read_station()", "read_station()",
  {setup: "STATION = 'A'\n\ndef read_station():\n    local_name = 'temp'\n    values = globals()\n    return values['STATION'], 'local_name' in values",
    practiceSetup: "STATION = 'B'\n\ndef read_station():\n    local_name = 'temp'\n    # globals() で辞書を取得し、2つの答えを return します。",
    show: "print(*result)", hint: "関数内で values = globals() と書き、return values['STATION'], 'local_name' in values を使います。"});
standardApiPractices["builtins.globals"].solution = "STATION = 'B'\n\ndef read_station():\n    local_name = 'temp'\n    values = globals()\n    return values['STATION'], 'local_name' in values\n\nprint(*read_station())";

addStandardApiPractice("builtins.locals", "今いるスコープで使える名前と値を辞書の形で調べます。",
  "関数の引数 depth に 12 を渡し、関数の中で locals() から depth の値を取り出して表示してください。",
  "見本では 8、練習では 12 です。同じ名前の引数に渡した値の違いが見えます。",
  "def show_depth(depth):\n    values = locals()\n    print(values['depth'])",
  "show_depth(8)", "", "def show_depth(depth):\n    values = locals()\n    print(values['depth'])\n\nshow_depth(12)",
  "関数の中で locals() を呼びます。返った辞書のキーは 'depth' です。");

addStandardApiPractice("builtins.property", "メソッドの計算結果を、括弧を付けない属性の書き方で読み取れるようにします。",
  "幅 4、高さ 3 の長方形を作ってください。area を属性として読み、表示が 12 になることを確かめます。",
  "見本では 10、練習では 12 です。area は読み取るたびに width と height から計算されます。",
  "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    @property\n    def area(self):\n        return self.width * self.height",
  "shape = Rectangle(5, 2)\nprint(shape.area)", null, "shape = Rectangle(4, 3)\nprint(shape.area)",
  "クラスを呼ぶと長方形が作られます。その変数に続けて .area と書きます。",
  [["getter", "読み取るたびに実行するメソッドです。@property を付けて指定できます。"]]);

addStandardApiPractice("builtins.classmethod", "メソッドの最初の引数に、呼び出したクラスを受け取るようにします。",
  "Celsius.from_kelvin に 283.15 を渡して Celsius の値を作ってください。結果の value が約 10 度になることを確かめます。",
  "見本では 0、練習では 10 です。入力のケルビンから 273.15 を引いた数を Celsius の中に保存します。",
  "class Celsius:\n    def __init__(self, value):\n        self.value = value\n\n    @classmethod\n    def from_kelvin(cls, kelvin):\n        return cls(kelvin - 273.15)",
  "temperature = Celsius.from_kelvin(273.15)\nprint(round(temperature.value))", null,
  "temperature = Celsius.from_kelvin(283.15)\nprint(round(temperature.value))",
  "既に作ったオブジェクトがなくても、Celsius.from_kelvin(...) とクラス名から呼べます。メソッド内の cls は Celsius です。");

addStandardApiPractice("builtins.staticmethod", "クラスの名前の下に置いた関数を、オブジェクトやクラスを自動で渡さず呼べるようにします。",
  "Units.cm_to_m を使って 125 cm をメートルへ変換してください。結果を表示し、1.25 m になることを確かめます。",
  "見本では 0.5、練習では 1.25 です。両方とも入力の数を100で割った値です。",
  "class Units:\n    @staticmethod\n    def cm_to_m(cm):\n        return cm / 100", "print(Units.cm_to_m(50))", null,
  "print(Units.cm_to_m(125))", "cm_to_m の引数は cm の値1個です。クラス名 Units から直接呼べます。");

addStandardApiPractice("builtins.super", "子クラスのメソッドから、次の継承先にある同じ機能を呼び出します。",
  "Temperature('海上') の label を呼んでください。親クラスで作る文字列に単位が付くことを表示して確かめます。",
  "見本では 沿岸 (℃)、練習では 海上 (℃) と表示されます。末尾の単位を加える処理だけが子クラスにあります。",
  "class Reading:\n    def __init__(self, place):\n        self.place = place\n\n    def label(self):\n        return self.place\n\nclass Temperature(Reading):\n    def label(self):\n        base_label = super().label()\n        return base_label + ' (℃)'",
  "reading = Temperature('沿岸')\nprint(reading.label())", null, "reading = Temperature('海上')\nprint(reading.label())",
  "super().label() は Reading 側の label を呼びます。受け取った文字列へ子クラスで単位を付けます。");

addStandardApiPractice("builtins.True", "条件が成立したことを表す真偽値 True を使います。",
  "測定値を 18、基準を 16 として、測定値が基準以上か表示してください。True が表示された後、条件付きの「要確認」も表示します。",
  "見本では True と 要確認、練習でも True と 要確認 が順に表示されます。",
  "value = 21\nlimit = 20", "reached = value >= limit\nprint(reached)\nif reached:\n    print('要確認')",
  "value = 18\nlimit = 16", "reached = value >= limit\nprint(reached)\nif reached:\n    print('要確認')",
  ">= で比較すると True または False になります。if の条件が True なら字下げした処理が動きます。");

addStandardApiPractice("builtins.False", "条件が成立しなかったことを表す真偽値 False を使います。",
  "測定値を 14、基準を 16 として、測定値が基準以上か表示してください。False の場合の表示を「平常」にします。",
  "見本では False と 平常、練習でも False と 平常 が順に表示されます。",
  "value = 19\nlimit = 20", "reached = value >= limit\nprint(reached)\nif not reached:\n    print('平常')",
  "value = 14\nlimit = 16", "reached = value >= limit\nprint(reached)\nif not reached:\n    print('平常')",
  "not は条件の真偽を反転します。元の比較が False なら if not reached の行より下の字下げした処理が動きます。");

addStandardApiPractice("builtins.None", "値が入っていないことを示す None を使い、測定値の 0 と区別します。",
  "2つの測定結果 0 と None を順に調べてください。None のときだけ「未測定」を表示します。",
  "見本では 未測定 と 5、練習では 0 と 未測定 です。",
  "values = [None, 5]", "for value in values:\n    if value is None:\n        print('未測定')\n    else:\n        print(value)",
  "values = [0, None]", "for value in values:\n    if value is None:\n        print('未測定')\n    else:\n        print(value)",
  "value is None なら、空の値かを確かめられます。0 は測定済みの数値なので、元の値を表示します。");

addStandardApiPractice("builtins.Ellipsis", "3個の点 ... で書ける特別な値 Ellipsis を使い、通常の文字列と区別します。",
  "b に Ellipsis を入れ、a に書いてある ... と同じオブジェクトか表示してください。",
  "見本では False、練習では True です。引用符付きの '...' は文字列です。",
  "a = ...", "b = '...'\nprint(a is b)", null, "b = Ellipsis\nprint(a is b)",
  "Ellipsis は Python に組み込まれた名前です。... と Ellipsis は同じ1つの値を指します。");

addStandardApiPractice("pathlib", "ファイルやフォルダーの場所を、Path という値として組み立てます。",
  "data フォルダー内の ocean.csv を指す Path を作ってください。場所全体と最後のファイル名を順に表示します。",
  "見本では notes/sea.txt と sea.txt、練習では data/ocean.csv と ocean.csv です。",
  "import pathlib", "folder = pathlib.Path('notes')\nfile = folder / 'sea.txt'\nprint(file.as_posix())\nprint(file.name)",
  null, "folder = pathlib.Path('data')\nfile = folder / 'ocean.csv'\nprint(file.as_posix())\nprint(file.name)",
  "pathlib.Path('data') でフォルダーの場所を作ります。/ はパスに次の名前をつなげる書き方です。この例でファイルは作りません。");

const purePathValueTasks = [
  ["anchor", "パスの起点を取り出します。Windowsの絶対パスならドライブ名と区切り文字が含まれます。",
    "D ドライブの data フォルダーを指すパスから起点を取り出して表示してください。", "見本では C:\\、練習では D:\\ です。",
    "PureWindowsPath('C:/logs').anchor", "PureWindowsPath('D:/data').anchor", "PureWindowsPath(...).anchor と書きます。", "PureWindowsPath"],
  ["as_posix", "フォルダー名を区切る記号を / に統一した文字列を作ります。",
    "D:/ocean/a.txt を as_posix で表示してください。Windows形式のパスでも、区切りが / になった文字列を確認します。",
    "見本では C:/logs、練習では D:/ocean/a.txt です。",
    "PureWindowsPath('C:/logs').as_posix()", "PureWindowsPath('D:/ocean/a.txt').as_posix()", "as_posix はメソッドなので括弧を付けます。", "PureWindowsPath"],
  ["drive", "Windowsのパスからドライブ名を読み取ります。",
    "D:/ocean/a.txt のドライブ名を読み、D: と表示してください。", "見本では C:、練習では D: です。",
    "PureWindowsPath('C:/logs').drive", "PureWindowsPath('D:/ocean/a.txt').drive", "drive は属性なので、ドットの後に drive とだけ書きます。", "PureWindowsPath"],
  ["is_absolute", "場所をたどる起点から指定された、絶対パスかどうか調べます。",
    "/data/ocean.csv が絶対パスか調べて表示してください。", "見本は False、練習は True です。最初の / が起点を表します。",
    "PurePosixPath('ocean.csv').is_absolute()", "PurePosixPath('/data/ocean.csv').is_absolute()", "is_absolute() を作ったパスから呼びます。"],
  ["is_relative_to", "あるパスが、指定の場所から始まっているか調べます。",
    "/data/logs/temp.csv が /data の内側を指すか調べ、True を表示してください。", "見本は False、練習は True です。",
    "PurePosixPath('/work/logs/a.csv').is_relative_to('/data')", "PurePosixPath('/data/logs/temp.csv').is_relative_to('/data')", "ドットの左に確認するパス、括弧の中に基準の場所を書きます。"],
  ["joinpath", "パスの末尾へ、必要なフォルダー名やファイル名を順につなげます。",
    "data に 2025 と temp.csv をつなげ、data/2025/temp.csv を表示してください。", "見本では data/2024/a.csv、練習では data/2025/temp.csv です。",
    "PurePosixPath('data').joinpath('2024', 'a.csv')", "PurePosixPath('data').joinpath('2025', 'temp.csv')", "追加する名前を joinpath の括弧に順番に入れます。"],
  ["match", "パスの名前が、ワイルドカードを使った規則に合うか調べます。* は文字の並びに対応します。",
    "data/ocean.csv が *.csv に合うか調べ、結果を表示してください。", "見本は False、練習は True です。",
    "PurePosixPath('data/example.txt').match('*.csv')", "PurePosixPath('data/ocean.csv').match('*.csv')", "規則 '*.csv' を括弧の中に文字列で渡します。"],
  ["name", "パスの最後にあるファイル名やフォルダー名を取り出します。",
    "data/2025/ocean.csv から最後の名前 ocean.csv を表示してください。", "見本では temp.txt、練習では ocean.csv です。",
    "PurePosixPath('logs/temp.txt').name", "PurePosixPath('data/2025/ocean.csv').name", "name は属性です。括弧を付けません。"],
  ["parent", "最後の名前を1つ外し、親の場所を取り出します。",
    "data/2025/ocean.csv の親を取り出し、data/2025 と表示してください。", "見本では logs、練習では data/2025 です。",
    "PurePosixPath('logs/temp.txt').parent", "PurePosixPath('data/2025/ocean.csv').parent", "ブロックを1つ外すには .parent と書きます。"],
  ["parents", "近い親から遠い親まで、順に取り出せる一覧を取得します。",
    "data/2025/ocean.csv の parents を読み、2件目を表示してください。2件目は data です。",
    "見本では region、練習では data です。0件目が直近の親で、1件目がその1つ上の親です。",
    "PurePosixPath('region/2024/temp.txt').parents[1]", "PurePosixPath('data/2025/ocean.csv').parents[1]", "数え始めが0なので、2件目の添字は [1] です。"],
  ["parts", "パスを区切りごとの名前に分け、順番を保つ組にして受け取ります。",
    "data/2025/ocean.csv の各部分を順に表示してください。", "見本では ('logs', 'temp.txt')、練習では ('data', '2025', 'ocean.csv') です。",
    "PurePosixPath('logs/temp.txt').parts", "PurePosixPath('data/2025/ocean.csv').parts", "parts は属性です。受け取る値はタプルです。"],
  ["relative_to", "基準パスを取り除き、そこからの道順を表す相対パスを作ります。",
    "/data/2025/ocean.csv から /data を基準にした道順を取得し、2025/ocean.csv を表示してください。", "見本では raw/a.csv、練習では 2025/ocean.csv です。",
    "PurePosixPath('/work/raw/a.csv').relative_to('/work')", "PurePosixPath('/data/2025/ocean.csv').relative_to('/data')", "省きたい起点を relative_to の括弧に入れます。"],
  ["root", "パスのルートを表す区切り記号を読み取ります。",
    "起点から書いた /ocean/reading.csv からルートを取り出してください。", "見本では空の文字列 ''、練習では '/' です。",
    "repr(PurePosixPath('reading.csv').root)", "repr(PurePosixPath('/ocean/reading.csv').root)", "属性 root が空か見えるように repr へ渡して表示します。"],
  ["stem", "最後の名前から末尾の拡張子を取り除きます。",
    "data/ocean.csv の拡張子を除いた名前を表示してください。", "見本では temp、練習では ocean です。",
    "PurePosixPath('logs/temp.txt').stem", "PurePosixPath('data/ocean.csv').stem", "名前本体を読むには .stem と書きます。"],
  ["suffix", "最後の名前から末尾の拡張子を取得します。先頭の点も含まれます。",
    "archive.tar.gz の末尾の拡張子を表示してください。", "見本では .csv、練習では .gz です。",
    "PurePosixPath('temp.csv').suffix", "PurePosixPath('archive.tar.gz').suffix", "最後の1つを読む属性は suffix です。"],
  ["suffixes", "最後の名前に連なる拡張子を古い順に並べたリストを取得します。",
    "archive.tar.gz の拡張子をすべて表示してください。", "見本では ['.csv']、練習では ['.tar', '.gz'] です。",
    "PurePosixPath('temp.csv').suffixes", "PurePosixPath('archive.tar.gz').suffixes", "複数の拡張子を読む属性は suffixes です。"],
  ["with_name", "パスの最後の名前を変えた新しいパスを作ります。",
    "data/temp.csv の temp.csv を ocean.csv に変えたパスを表示してください。", "見本では data/new.txt、練習では data/ocean.csv です。",
    "PurePosixPath('data/old.txt').with_name('new.txt')", "PurePosixPath('data/temp.csv').with_name('ocean.csv')", "with_name の括弧に新しい最後の名前を指定します。"],
  ["with_stem", "拡張子を残し、最後の名前の拡張子より前だけを変更したパスを作ります。",
    "data/temp.csv の temp を ocean に変更したパスを表示してください。", "見本では data/new.txt、練習では data/ocean.csv です。",
    "PurePosixPath('data/old.txt').with_stem('new')", "PurePosixPath('data/temp.csv').with_stem('ocean')", "新しい名前本体 'ocean' だけを渡します。"]
];

for (const [member, purpose, task, expected, example, practice, hint, pathClass = "PurePosixPath"] of purePathValueTasks) {
  addStandardValuePractice("pathlib.PurePath." + member, purpose, task, expected, example, practice,
    {setup: "from pathlib import " + pathClass, hint});
}

addStandardValuePractice("pathlib.Path.as_uri", "絶対パスを file: で始まる場所の文字列に変換します。",
  "同じフォルダーの ocean.csv の URI を作り、末尾が /ocean.csv かも確認してください。",
  "見本では file: True、練習でも file: True が表示されます。file: は場所の種類を示し、末尾はファイル名です。",
  "Path('temp.csv').absolute().as_uri()", "Path('ocean.csv').absolute().as_uri()",
  {setup: "from pathlib import Path\n\nfile_name = 'temp.csv'", practiceSetup: "from pathlib import Path\n\nfile_name = 'ocean.csv'",
    show: "print(result[:5], result.endswith('/' + file_name))", hint: "先に absolute() で絶対パスにし、その結果へ as_uri() を使います。", result: "file: から始まる文字列です。"});

addStandardValuePractice("pathlib.Path.absolute", "相対パスの先頭に現在のフォルダーを加えた、絶対パスを返します。",
  "ocean.csv への絶対パスを作ってください。最後の名前と、絶対パスであるかの判定を表示します。",
  "見本では temp.csv True、練習では ocean.csv True です。パスを作るだけなのでファイルの存在は不要です。",
  "Path('temp.csv').absolute()", "Path('ocean.csv').absolute()",
  {setup: "from pathlib import Path", show: "print(result.name, result.is_absolute())", hint: "Path('ocean.csv').absolute() と書きます。", result: "絶対パスの Path を返します。"});

addStandardValuePractice("pathlib.Path.home", "実行環境で設定された利用者のホームフォルダーを表すパスを取得します。",
  "Path.home() が返すパスに ocean.csv をつなげ、最後の名前と親がホームに一致するかを表示してください。",
  "見本では temp.csv True、練習では ocean.csv True です。ホームの具体的なパスは環境によって異なります。",
  "Path.home() / 'temp.csv'", "Path.home() / 'ocean.csv'",
  {setup: "from pathlib import Path", show: "print(result.name, result.parent == Path.home())", hint: "Path.home() の後に / 'ocean.csv' を続けます。"});

addStandardValuePractice("pathlib.Path.expanduser", "パスの最初にある ~ を、ホームフォルダーの場所に置き換えます。",
  "'~/ocean.csv' を expanduser で展開し、最後のファイル名と親がホームかどうかを表示してください。",
  "見本では temp.csv True、練習では ocean.csv True です。",
  "Path('~/temp.csv').expanduser()", "Path('~/ocean.csv').expanduser()",
  {setup: "from pathlib import Path", show: "print(result.name, result.parent == Path.home())", hint: "Path に ~ を含む文字列を渡し、作ったパスの expanduser() を呼びます。"});

function addStandardTempPathPractice(member, purpose, task, expected, exampleBody, practiceBody, hint) {
  const base = "from pathlib import Path\nfrom tempfile import TemporaryDirectory";
  const open = "with TemporaryDirectory() as temporary:\n    folder = Path(temporary)\n";
  const block = code => open + code.split("\n").map(line => "    " + line).join("\n");
  addStandardApiPractice("pathlib.Path." + member, purpose, task, expected, base,
    block(exampleBody), base, block(practiceBody), hint);
  standardApiPractices["pathlib.Path." + member].starter = base + "\n\n" + open + "    # ここに練習のコードを書きます。";
}

addStandardTempPathPractice("touch", "指定の場所に空のファイルを作ります。すでにファイルがあれば、通常は内容を残して更新時刻を変更します。",
  "練習用フォルダーの reading.csv を touch で作ってください。前後の exists() とファイルのバイト数を表示します。",
  "見本も練習も、作成前は False、作成後は True 0 です。",
  "file = folder / 'temp.txt'\nprint(file.exists())\nfile.touch()\nprint(file.exists(), file.stat().st_size)",
  "file = folder / 'reading.csv'\nprint(file.exists())\nfile.touch()\nprint(file.exists(), file.stat().st_size)",
  "file.touch() で空のファイルを作ります。stat().st_size はサイズのバイト数です。");

addStandardTempPathPractice("stat", "ファイルについて、バイト数などの情報をまとめて取得します。",
  "reading.txt に 'ABC' を書き、stat でバイト数を取得して 3 と表示してください。",
  "見本では 2、練習では 3 です。ASCII文字は UTF-8 で1文字1バイトです。",
  "file = folder / 'reading.txt'\nfile.write_text('AB', encoding='utf-8')\ninfo = file.stat()\nprint(info.st_size)",
  "file = folder / 'reading.txt'\nfile.write_text('ABC', encoding='utf-8')\ninfo = file.stat()\nprint(info.st_size)",
  "stat の結果の st_size を表示します。");

addStandardTempPathPractice("lstat", "シンボリックリンクをたどらず、パスそのものの状態を取得します。通常ファイルでは stat と同じ情報を読み取れます。",
  "reading.txt に 'ABC' を書き、lstat で取得したサイズが 3 か確かめてください。",
  "見本では 2 True、練習では 3 True です。通常ファイルなので stat との比較結果は True です。",
  "file = folder / 'reading.txt'\nfile.write_text('AB', encoding='utf-8')\ninfo = file.lstat()\nprint(info.st_size, info.st_size == file.stat().st_size)",
  "file = folder / 'reading.txt'\nfile.write_text('ABC', encoding='utf-8')\ninfo = file.lstat()\nprint(info.st_size, info.st_size == file.stat().st_size)",
  "stat ではなく lstat を呼びます。結果からは同じ名前 st_size でバイト数を読みます。");

for (const [member, wording] of [["rename", "名前を変更します。"], ["replace", "指定した名前に移し、同名のファイルがあれば置き換えます。"]]) {
  const replaces = member === "replace";
  const lines = filename => "old = folder / 'raw.txt'\nold.write_text('観測', encoding='utf-8')\nnew = folder / '" + filename + "'\n" +
    (replaces ? "new.write_text('古い内容', encoding='utf-8')\n" : "") +
    "old." + member + "(new)\nprint(old.exists(), new.exists(), new.read_text(encoding='utf-8'))";
  addStandardTempPathPractice(member, wording,
    "練習フォルダーの raw.txt を final.txt へ" + (replaces ? "置き換えて" : "名前変更して") + "ください。元の場所にファイルがあるかと、新しいファイルの内容を表示します。",
    "見本も練習も False True 観測 です。元の名前が消え、同じ観測データを新しい名前で読めます。",
    lines("prepared.txt"), lines("final.txt"), "元のパスから " + member + "(移したい先のパス) を呼びます。");
}

addStandardTempPathPractice("unlink", "ファイルを削除します。この演習では作成した一時ファイルだけを扱います。",
  "練習フォルダーに作った scratch.txt を unlink で削除してください。削除前と後に存在を表示します。",
  "見本も練習も、削除前は True、削除後は False です。",
  "file = folder / 'temporary.txt'\nfile.touch()\nprint(file.exists())\nfile.unlink()\nprint(file.exists())",
  "file = folder / 'scratch.txt'\nfile.touch()\nprint(file.exists())\nfile.unlink()\nprint(file.exists())",
  "対象がファイルなので unlink() を使います。");

addStandardTempPathPractice("rmdir", "空のフォルダーを削除します。",
  "練習フォルダーの中に empty を作り、rmdir で削除してください。前後で is_dir() の結果を比べます。",
  "見本も練習も、削除前は True、削除後は False です。",
  "subfolder = folder / 'old'\nsubfolder.mkdir()\nprint(subfolder.is_dir())\nsubfolder.rmdir()\nprint(subfolder.is_dir())",
  "subfolder = folder / 'empty'\nsubfolder.mkdir()\nprint(subfolder.is_dir())\nsubfolder.rmdir()\nprint(subfolder.is_dir())",
  "空のフォルダーを指すパスから rmdir() を呼びます。");

addStandardTempPathPractice("samefile", "2つのパスが同じファイルを指しているか確かめます。",
  "folder / 'raw.txt' と folder / '.' / 'raw.txt' が同じファイルか調べて表示してください。",
  "見本は False、練習は True です。. は現在のフォルダーを表すので、2つのパスは同じ場所に着きます。",
  "a = folder / 'raw.txt'\nb = folder / 'other.txt'\na.touch()\nb.touch()\nprint(a.samefile(b))",
  "a = folder / 'raw.txt'\nb = folder / '.' / 'raw.txt'\na.touch()\nprint(a.samefile(b))",
  "一方のパスから samefile を呼び、括弧には比較相手のパスを入れます。存在するファイルで試します。");

addStandardTempPathPractice("is_symlink", "パスが、別の場所への参照として作られたシンボリックリンクか調べます。",
  "raw.txt を touch で作り、is_symlink でシンボリックリンクかを表示してください。",
  "見本も練習も True False です。ファイルは存在しますが、通常のファイルとして作ったためリンクではありません。",
  "file = folder / 'reading.txt'\nfile.touch()\nprint(file.exists(), file.is_symlink())",
  "file = folder / 'raw.txt'\nfile.touch()\nprint(file.exists(), file.is_symlink())",
  "exists() で存在を確認してから、別のメソッド is_symlink() を呼びます。");

addStandardTempPathPractice("walk", "フォルダーをたどり、現在の場所・直下のフォルダー名・ファイル名を1組ずつ受け取ります。",
  "練習フォルダーの sea の下に values.csv を作り、walk でどのフォルダーにあるか表示してください。",
  "見本では north ['a.csv']、練習では sea ['values.csv'] です。ファイルが入っているフォルダーだけ表示します。",
  "subfolder = folder / 'north'\nsubfolder.mkdir()\n(subfolder / 'a.csv').touch()\nfor current, directories, files in folder.walk():\n    if files:\n        print(current.name, files)",
  "subfolder = folder / 'sea'\nsubfolder.mkdir()\n(subfolder / 'values.csv').touch()\nfor current, directories, files in folder.walk():\n    if files:\n        print(current.name, files)",
  "walk() の1回分を、current, directories, files の3つで受け取ります。");

addStandardApiPractice("json", "JSONという文字の形と、Pythonの辞書やリストを相互に変換します。",
  "観測地点 B、測定回数 3 を Python の辞書にし、json.dumps と json.loads で往復させてください。戻した辞書から 3 を表示します。",
  "見本では 2、練習では 3 です。loads の戻り値は辞書なのでキーから値を読めます。",
  "import json\n\nreading = {'site': 'A', 'count': 2}", "text = json.dumps(reading)\nrestored = json.loads(text)\nprint(restored['count'])",
  "import json\n\nreading = {'site': 'B', 'count': 3}", "text = json.dumps(reading)\nrestored = json.loads(text)\nprint(restored['count'])",
  "dumps の入力は辞書、loads の入力は JSON の文字列です。");

const jsonDecodingSetup = "import json\n\ndecoder = json.JSONDecoder()";
for (const name of ["json.JSONDecoder", "json.JSONDecoder.decode"]) {
  addStandardValuePractice(name, "JSON形式の文字列を解釈し、辞書などのPythonの値に変えます。",
    "JSON文字列 " + "'{\"depth\": 12}' " + "を decoder の decode で辞書へ変え、depth の値を表示してください。",
    "見本では 8、練習では 12 です。文字列の中の数が、辞書の値として取り出せます。",
    "decoder.decode('{\"depth\": 8}')", "decoder.decode('{\"depth\": 12}')",
    {setup: jsonDecodingSetup, show: "print(result['depth'])", hint: "decode の括弧にJSON文字列を入れます。戻った辞書の ['depth'] を表示します。",
      inputs: [["s", "JSONの構文で書かれた文字列です。キーを二重引用符で囲みます。"]], result: "この例ではキー 'depth' を持つ Python の辞書です。"});
}

addStandardApiPractice("json.JSONDecoder.raw_decode", "文字列の先頭からJSONを1個だけ読み取り、読み終えた位置も受け取ります。",
  "'[2, 4] done' の先頭からJSONを読み取ってください。リストと、読み取られずに残った文字列を表示します。",
  "見本では {'ok': True} と 空白付きの ' next'、練習では [2, 4] と 空白付きの ' done' です。",
  jsonDecodingSetup + "\ntext = '{\"ok\": true} next'",
  "value, end = decoder.raw_decode(text)\nprint(value)\nprint(repr(text[end:]))",
  jsonDecodingSetup + "\ntext = '[2, 4] done'",
  "value, end = decoder.raw_decode(text)\nprint(value)\nprint(repr(text[end:]))",
  "raw_decode の結果を値 value と位置 end に分けます。text[end:] で最初のJSONより後ろだけを取り出します。",
  [["s", "先頭がJSONになっている文字列です。"], ["idx", "読み始めたい位置です。省略すると0になります。"]], "変換した値と次の位置を、2つ組で返します。");

const jsonEncodingSetup = "import json\n\nencoder = json.JSONEncoder(ensure_ascii=False)";
for (const name of ["json.JSONEncoder", "json.JSONEncoder.encode"]) {
  addStandardValuePractice(name, "Pythonの辞書などをJSONの文字列に変換します。",
    "地点名が '海'、回数が 3 の辞書を JSON 文字列にしてください。日本語が直接入っていることを確認します。",
    "見本では {\"site\": \"陸\", \"count\": 2}、練習では {\"site\": \"海\", \"count\": 3} が表示されます。",
    "encoder.encode({'site': '陸', 'count': 2})", "encoder.encode({'site': '海', 'count': 3})",
    {setup: jsonEncodingSetup, hint: "ensure_ascii=False の設定が、日本語をそのまま書くための指定です。変換したい辞書を encode に渡します。",
      inputs: [["o", "JSONに変換したいPythonの値です。"]], result: "JSONとして保存できる文字列を返します。"});
}

addStandardValuePractice("json.JSONEncoder.iterencode", "JSON を作る途中の文字列を順に受け取ります。大きな結果を少しずつ書き出す処理に使えます。",
  "[4, 6, 8] を iterencode へ渡してください。''.join で各部分をつなぎ、元のリストを表すJSONとして表示します。",
  "見本では [1, 3]、練習では [4, 6, 8] と表示されます。部分をつなぐと1つのJSONになります。",
  "encoder.iterencode([1, 3])", "encoder.iterencode([4, 6, 8])",
  {setup: "import json\n\nencoder = json.JSONEncoder()", show: "print(''.join(result))",
    hint: "iterencode の戻り値から文字列を順に受け取り、区切りを入れずにつなぎます。",
    inputs: [["o", "JSONに変換したいPythonの値です。"]], result: "文字列の断片を順に得られる値です。"});

addStandardApiPractice("json.JSONEncoder.default", "JSONで直接表せない値を、変換可能な値へ置き換える処理を定義します。",
  "range(2, 5) を RangeEncoder でJSONに変換して表示してください。range の値がリストになって書き出されます。",
  "見本では [0, 1, 2]、練習では [2, 3, 4] と表示されます。range の最後の値は範囲に入りません。",
  "import json\n\nclass RangeEncoder(json.JSONEncoder):\n    def default(self, value):\n        if isinstance(value, range):\n            return list(value)\n        return super().default(value)",
  "encoder = RangeEncoder()\nprint(encoder.encode(range(3)))", null, "encoder = RangeEncoder()\nprint(encoder.encode(range(2, 5)))",
  "default の return list(value) により range がリストになります。encode へ range(2, 5) を渡します。",
  [["value", "通常の変換で処理できなかった値です。"]], "JSONで表せるPythonの値を返します。未対応の型は元の default に任せます。");

const jsonErrorMembers = [
  ["colno", "エラーが発生した列番号です。1から数えます。", "7", "1", "1行目では7列目、2行目に変えると1列目がエラーの位置になります。"],
  ["doc", "読み取ろうとしたJSON文字列の全体です。", "'{\"x\": }'", "'{\"x\":\\n}'", "repr に渡すと改行が \\n と見えるので、どこで切れた文字列か確認できます。"],
  ["lineno", "エラーが発生した行番号です。1から数えます。", "1", "2", "改行を入れてから閉じ括弧を書いているので、エラーの行番号が移動します。"],
  ["msg", "なぜJSONを読めなかったかを表す短い文です。", "Expecting value", "Expecting value", "どちらもキー x の後に必要な値がないため、同じ理由になります。"],
  ["pos", "エラー位置を、文字列の最初から数えた添字で表します。最初の文字は0です。", "6", "6", "空白を改行へ置き換えただけなので、エラー箇所の添字は同じです。"]
];
for (const [member, purpose, observed, expected, detail] of jsonErrorMembers) {
  const body = "try:\n    json.loads(text)\nexcept json.JSONDecodeError as error:\n    print(" +
    (member === "doc" ? "repr(error.doc)" : "error." + member) + ")";
  addStandardApiPractice("json.JSONDecodeError." + member, purpose,
    "キー x の後に値を書かずに改行したJSONを解析し、例外の " + member + " を表示してください。",
    "見本では " + observed + "、練習では " + expected + " です。" + detail,
    "import json\n\ntext = '{\"x\": }'", body, "import json\n\ntext = '{\"x\":\\n}'", body,
    "except で捕まえた error の属性 ." + member + " を読みます。属性なので括弧は付けません。");
}

const csvText = "import csv\nfrom io import StringIO";
addStandardApiPractice("csv", "カンマで区切られた表を、Pythonで扱える行と列に読み取ります。",
  "1行の観測結果 'sea,12' を読み、場所と測定値を分けて表示してください。CSVの読み取り結果は文字列です。",
  "見本では north 8、練習では sea 12 が表示されます。",
  csvText + "\n\ntext = StringIO('north,8\\n')", "reader = csv.reader(text)\nplace, measurement = next(reader)\nprint(place, measurement)",
  csvText + "\n\ntext = StringIO('sea,12\\n')", "reader = csv.reader(text)\nplace, measurement = next(reader)\nprint(place, measurement)",
  "csv.reader で読み取り器を作り、next に渡すと次の行が取得できます。");

addStandardApiPractice("csv.csvreader.__next__", "CSVの読み取り器を1行先へ進め、その行の列をリストとして受け取ります。",
  "1行目 'sea,12'、2行目 'bay,4' を持つ読み取り器を作りました。2回進め、行を読み取った順に表示してください。",
  "見本では ['A', '8'] と ['B', '7']、練習では ['sea', '12'] と ['bay', '4'] が順に表示されます。",
  csvText + "\n\nreader = csv.reader(StringIO('A,8\\nB,7\\n'))", "print(next(reader))\nprint(next(reader))",
  csvText + "\n\nreader = csv.reader(StringIO('sea,12\\nbay,4\\n'))", "print(next(reader))\nprint(next(reader))",
  "next(reader) の呼び出しで reader の __next__ が動きます。呼ぶごとに読み取り位置が前へ進みます。",
  [], "1行分を、列の文字列を並べたリストとして返します。読み終えた後は StopIteration です。");

addStandardApiPractice("csv.csvreader.line_num", "読み取り器が読み込んだ物理行の数を属性から取得します。",
  "見出しと観測値1行を順に読んでください。読む前と、各行を読んだ後の line_num を表示します。",
  "見本も練習も 0、1、2 が順に表示されます。この入力ではCSVの各レコードが1行に収まります。",
  csvText + "\n\nreader = csv.reader(StringIO('name,value\\nA,8\\n'))", "print(reader.line_num)\nnext(reader)\nprint(reader.line_num)\nnext(reader)\nprint(reader.line_num)",
  csvText + "\n\nreader = csv.reader(StringIO('site,depth\\nsea,12\\n'))", "print(reader.line_num)\nnext(reader)\nprint(reader.line_num)\nnext(reader)\nprint(reader.line_num)",
  "next で読み取る前後に .line_num を確認します。引用符の中に改行があれば、レコード数と物理行数は異なります。");

for (const [owner, setup, subject] of [
  ["csvreader", "device = csv.reader(StringIO('a;b\\n'), delimiter=';')", "読み取り器"],
  ["csvwriter", "device = csv.writer(StringIO(), delimiter=';')", "書き込み器"]
]) {
  addStandardValuePractice("csv." + owner + ".dialect", subject + "が使っているCSVの書式を調べます。",
    "区切りをセミコロンに指定した" + subject + "から dialect を読み、delimiter の値を表示してください。",
    "見本では ,、練習では ; です。実際に使われている区切り文字を確認できます。",
    "device.dialect", "device.dialect",
    {setup: csvText + "\n\n" + setup.replace("'a;b", "'a,b").replace(", delimiter=';'", ""), practiceSetup: csvText + "\n\n" + setup,
      show: "print(result.delimiter)", hint: ".dialect の結果から .delimiter を読みます。"});
}

for (const [member, example, practice, cells] of [
  ["writerow", "['A', 8]", "['sea', 12]", ["A,8", "sea,12"]],
  ["writerows", "[['A', 8], ['B', 7]]", "[['sea', 12], ['bay', 4]]", ["A,8 と B,7", "sea,12 と bay,4"]]
]) {
  const writesMany = member === "writerows";
  const setup = csvText + "\n\nout = StringIO()\nwriter = csv.writer(out, lineterminator='\\n')";
  addStandardApiPractice("csv.csvwriter." + member,
    writesMany ? "行を複数まとめてCSVへ書きます。行ごとに改行されます。" : "1行分の値を、区切り記号付きのCSV行に変換して書きます。",
    "用意した書き込み器の " + member + " に " + practice + " を渡してください。書いた内容を表示して、どこにカンマが入ったか確認します。",
    "見本では " + cells[0] + "、練習では " + cells[1] + " が表示されます。",
    setup, "writer." + member + "(" + example + ")\nprint(out.getvalue(), end='')", null,
    "writer." + member + "(" + practice + ")\nprint(out.getvalue(), end='')",
    "1行分をリストで表します。" + (writesMany ? "このメソッドには行を複数入れたリストを渡します。" : "このメソッドにはそのリスト1つを渡します。"),
    [["row" + (writesMany ? "s" : ""), writesMany ? "行の並びです。" : "1行分の列の値です。"]]);
}

addStandardValuePractice("csv.DictReader.fieldnames", "CSVを辞書として読むときのキー名の一覧を取得します。",
  "最初の行が site,depth のCSVから fieldnames を読み、列名の一覧を表示してください。",
  "見本では ['name', 'value']、練習では ['site', 'depth'] です。列名は最初の行から取得されます。",
  "reader.fieldnames", "reader.fieldnames",
  {setup: csvText + "\n\nreader = csv.DictReader(StringIO('name,value\\nA,8\\n'))",
    practiceSetup: csvText + "\n\nreader = csv.DictReader(StringIO('site,depth\\nsea,12\\n'))",
    hint: "fieldnames は属性なので、ドットの後に名前だけを書きます。"});

addStandardApiPractice("csv.Error", "CSVの内容や設定の問題により読み取りや書き込みができない場合の例外です。",
  "閉じる引用符がない行 '\"sea,12' を厳密に読んでください。csv.Error を捕まえ、「CSVの引用符を確認」と表示します。",
  "見本も練習も CSVの引用符を確認 です。strict=True にしたため、引用符を閉じていない入力をエラーとして扱います。",
  csvText + "\n\ntext = StringIO('\"A,8')", "try:\n    next(csv.reader(text, strict=True))\nexcept csv.Error:\n    print('CSVの引用符を確認')",
  csvText + "\n\ntext = StringIO('\"sea,12')", "try:\n    next(csv.reader(text, strict=True))\nexcept csv.Error:\n    print('CSVの引用符を確認')",
  "厳密に読むには csv.reader の strict=True を指定し、next を try の中で呼びます。");

const csvDialectDescriptions = [
  ["delimiter", "列と列を分ける1文字です。", "','", "';'", "delimiter=';'"],
  ["doublequote", "引用符の内側に引用符を書きたいとき、同じ記号を2回続けて表すかを指定します。", "True", "False", "doublequote=False"],
  ["escapechar", "区切り文字などを、普通の文字として扱うために手前へ置く記号です。", "None", "'!'", "escapechar='!'"],
  ["lineterminator", "書き込み時に付ける行末の文字の並びです。", "'\\r\\n'", "'\\n'", "lineterminator='\\n'"],
  ["quotechar", "カンマを含む値など、列の中身を囲うための文字です。", "'\"'", "'|'", "quotechar='|'"],
  ["quoting", "どの列を引用符で囲うかを決める方式です。", "0", "1", "quoting=csv.QUOTE_ALL"],
  ["skipinitialspace", "区切り記号のすぐ後にある空白を読み飛ばす設定です。", "False", "True", "skipinitialspace=True"],
  ["strict", "読み取り中に不正なCSVの内容を見つけたとき、例外にする設定です。", "False", "True", "strict=True"]
];
for (const [member, purpose, observed, expected, setting] of csvDialectDescriptions) {
  addStandardValuePractice("csv.Dialect." + member, purpose,
    "CSVの読み取り器を " + setting + " で作り、dialect." + member + " に入っている設定を表示してください。",
    "見本では " + observed + "、練習では " + expected + " です。指定した設定が読み取り器の書式に保存されます。",
    "reader.dialect." + member, "reader.dialect." + member,
    {setup: csvText + "\n\nreader = csv.reader(StringIO('a,b'))",
      practiceSetup: csvText + "\n\nreader = csv.reader(StringIO('a,b'), " + setting + ")",
      show: "print(repr(result))", hint: "読み取り器の dialect から ." + member + " を読みます。repr に渡すと文字の引用符や改行も確認できます。"});
}

for (const [name, delimiter, practice, observed, expected] of [
  ["excel", ",", ["sea", "12"], "'A,8'", "'sea,12'"],
  ["excel_tab", "\\t", ["sea", "12"], "'A\\t8'", "'sea\\t12'"],
  ["unix_dialect", ",", ["sea", "12"], "'\"A\",\"8\"'", "'\"sea\",\"12\"'"]
]) {
  addStandardApiPractice("csv." + name,
    name === "unix_dialect" ? "全ての列を引用符で囲うCSVの書式です。標準では改行に LF を使います。"
      : "列を " + (delimiter === "," ? "カンマ" : "タブ") + " で区切る、用意済みの表の書式です。",
    "CSV書き込み器に dialect=csv." + name + " を指定し、地点 " + practice[0] + " と数値 " + practice[1] + " を書いてください。",
    "見本では " + observed + "、練習では " + expected + " が表示されます。repr の表示ではタブが \\t になります。",
    csvText + "\n\nout = StringIO()\nwriter = csv.writer(out, dialect=csv." + name + ")",
    "writer.writerow(['A', 8])\nprint(repr(out.getvalue().strip()))", null,
    "writer.writerow(['sea', 12])\nprint(repr(out.getvalue().strip()))",
    "書式を dialect に渡し、writerow へ値のリストを渡します。");
}

for (const [style, name, exampleLine, practiceLine, observed, expected, settings] of [
  ["csv.QUOTE_ALL", "QUOTE_ALL", "['A', 8]", "['sea', 12]", "'\"A\",\"8\"'", "'\"sea\",\"12\"'", ""],
  ["csv.QUOTE_MINIMAL", "QUOTE_MINIMAL", "['A', 8]", "['sea,bay', 12]", "'A,8'", "'\"sea,bay\",12'", ""],
  ["csv.QUOTE_NONE", "QUOTE_NONE", "['A', 8]", "['sea,bay', 12]", "'A,8'", "'sea!,bay,12'", ", escapechar='!'"],
  ["csv.QUOTE_NONNUMERIC", "QUOTE_NONNUMERIC", "['A', 8]", "['sea', 12]", "'\"A\",8'", "'\"sea\",12'", ""],
  ["csv.QUOTE_NOTNULL", "QUOTE_NOTNULL", "['A', None]", "['sea', 12, None]", "'\"A\",'", "'\"sea\",\"12\",'", ""],
  ["csv.QUOTE_STRINGS", "QUOTE_STRINGS", "['A', None, 8]", "['sea', None, 12]", "'\"A\",,8'", "'\"sea\",,12'", ""]
]) {
  const setup = csvText + "\n\nout = StringIO()\nwriter = csv.writer(out, quoting=" + style + settings + ")";
  const meanings = {
    QUOTE_ALL: "全ての列の値を引用符で囲んで書きます。",
    QUOTE_MINIMAL: "カンマを含む値など、区切りと混同するものだけ引用符を付けて書きます。",
    QUOTE_NONE: "値を引用符で囲いません。カンマをデータとして書くときは、指定した escapechar で手前に目印を付けます。",
    QUOTE_NONNUMERIC: "数値ではない値を引用符で囲んで書きます。",
    QUOTE_NOTNULL: "None 以外の値を引用符で囲みます。None の列は空欄です。",
    QUOTE_STRINGS: "文字列を引用符で囲います。この例では数値は囲まず、None の列は空欄です。"
  };
  addStandardApiPractice("csv." + name, meanings[name],
    "quoting に " + style + " を指定して " + practiceLine + " をCSVへ1行書いてください。出力で引用符やカンマの位置を確かめます。",
    "見本では " + observed + "、練習では " + expected + " が表示されます。",
    setup, "writer.writerow(" + exampleLine + ")\nprint(repr(out.getvalue().strip()))", null,
    "writer.writerow(" + practiceLine + ")\nprint(repr(out.getvalue().strip()))",
    "quoting はどの値に引用符を付けるかを設定します。writerow に1行の値を渡します。");
}

const normalizationSetups = {
  Normalize: ["vmin=0, vmax=20", "vmin=0, vmax=40", "10", "10", "Linear な色の位置では、範囲内の距離の割合がそのまま色の位置になります。"],
  LogNorm: ["vmin=1, vmax=100", "vmin=1, vmax=10000", "10", "100", "LogNorm では同じ倍率だけ変化する点どうしが、色の位置で同じ間隔になります。"],
  SymLogNorm: ["linthresh=1, vmin=-10, vmax=10", "linthresh=1, vmin=-100, vmax=100", "0", "0", "SymLogNorm は0を含む正負両側に使えます。0の近くでは直線的に、離れると対数的に変化します。"]
};
for (const [colorClass, [params, exerciseParams, exampleValue, practiceValue, principle]] of Object.entries(normalizationSetups)) {
  const load = "from matplotlib.colors import " + colorClass + "\n\nnorm = " + colorClass;
  addStandardValuePractice("matplotlib.colors." + colorClass + ".__call__", "測定値を、色の範囲内での位置に換算します。" + principle,
    colorClass + "(" + exerciseParams + ") を用意しました。norm を関数の形で呼び、入力 " + practiceValue + " の色の位置を求めてください。",
    "見本では 0.5、練習では " + (colorClass === "Normalize" ? "0.25" : "0.5") + " です。",
    "norm(" + exampleValue + ")", "norm(" + practiceValue + ")",
    {setup: load + "(" + params + ")", practiceSetup: load + "(" + exerciseParams + ")",
      show: "print(round(float(result), 4))", hint: "norm(" + practiceValue + ") は " + colorClass + " の __call__ を動かす通常の書き方です。",
      inputs: [["value", "色の位置へ換算したい測定値です。"]], result: "入力を換算した色の位置です。通常、範囲内の値に対して0から1になります。"});

  addStandardValuePractice("matplotlib.colors." + colorClass + ".inverse", "換算済みの色の位置から、もとの測定値へ逆変換します。" + principle,
    colorClass + "(" + exerciseParams + ") で色の位置 0.5 が表す元の測定値を求めてください。",
    "見本では " + (colorClass === "SymLogNorm" ? "0.0" : "10.0") + "、練習では " +
      (colorClass === "SymLogNorm" ? "0.0" : colorClass === "LogNorm" ? "100.0" : "20.0") + " です。受け取った測定値を norm で換算し直すと 0.5 になります。",
    "norm.inverse(0.5)", "norm.inverse(0.5)",
    {setup: load + "(" + params + ")", practiceSetup: load + "(" + exerciseParams + ")",
      show: "print(round(float(result), 4))\nprint(round(float(norm(result)), 4))", hint: "norm.inverse(0.5) を使います。検算では norm に求めた値を入れます。",
      inputs: [["value", "色の位置です。例では0.5を渡します。"]], result: "色の位置に対応する測定値です。"});

  const lo = colorClass === "LogNorm" ? 1 : colorClass === "SymLogNorm" ? -10 : 0;
  const extra = colorClass === "SymLogNorm" ? "linthresh=1, " : "";
  const convert = "norm.autoscale_None(values)\nprint(norm.vmin, norm.vmax)";
  addStandardApiPractice("matplotlib.colors." + colorClass + ".autoscale_None",
    "色の範囲で、まだ設定していない端だけをデータの最小値または最大値で埋めます。",
    "下限 vmin を " + lo + " に固定し、上限を決めていない norm に [2, 20, 80] を渡してください。下限と上限を表示し、固定値と自動設定の違いを確認します。",
    "見本では " + lo + " と 40、練習では " + lo + " と 80 です。データの最小値の 2 は無視され、すでに指定した下限の " + lo + " が残ります。",
    load + "(" + extra + "vmin=" + lo + ")\nvalues = [2, 10, 40]", convert,
    load + "(" + extra + "vmin=" + lo + ")\nvalues = [2, 20, 80]", convert,
    "norm.autoscale_None(values) で norm の設定が変わります。その後で norm.vmin と norm.vmax を読みます。",
    [["A", "範囲の未設定部分を決めるための測定値です。LogNorm では正の有限値が対象です。"]], "戻り値は None です。norm の未設定の端が埋まります。");
}

addStandardApiPractice("matplotlib.colors.Normalize.autoscale", "色の範囲の上限と下限を、渡したデータの最小値と最大値に設定し直します。",
  "初期設定が 0〜20 の norm に [5, 8, 12] を渡して autoscale してください。下限が5、上限が12になったことを表示します。",
  "見本では 4 と 10、練習では 5 と 12 です。以前の 0 と 20 は両方とも置き換わります。",
  "from matplotlib.colors import Normalize\n\nnorm = Normalize(vmin=0, vmax=20)", "norm.autoscale([4, 8, 10])\nprint(norm.vmin, norm.vmax)",
  null, "norm.autoscale([5, 8, 12])\nprint(norm.vmin, norm.vmax)",
  "autoscale は既存の値も更新します。まだ値がない方だけ更新する autoscale_None とは、更新される範囲が異なります。",
  [["A", "色の上限と下限を決めるデータです。"]], "戻り値は None です。norm の vmin と vmax が変わります。");

addStandardValuePractice("matplotlib.colors.Normalize.clip", "範囲の外側の値を色の端へ切り詰める設定を表します。",
  "0〜10 の範囲で clip=True を指定し、-5 と 15 を換算してください。clip の属性と、端にそろう値を表示します。",
  "見本では False [-0.5, 1.5]、練習では True [0.0, 1.0] です。True にすると範囲外の場所を色の両端へ寄せます。",
  "norm([-5, 15])", "norm([-5, 15])",
  {setup: "from matplotlib.colors import Normalize\n\nnorm = Normalize(vmin=0, vmax=10, clip=False)",
    practiceSetup: "from matplotlib.colors import Normalize",
    show: "print(norm.clip, result.tolist())", hint: "まず norm = Normalize(vmin=0, vmax=10, clip=True) を書きます。その後で norm([-5, 15]) を呼びます。"});
standardApiPractices["matplotlib.colors.Normalize.clip"].solution = "from matplotlib.colors import Normalize\n\nnorm = Normalize(vmin=0, vmax=10, clip=True)\nresult = norm([-5, 15])\nprint(norm.clip, result.tolist())";

for (const [edge, initial, updated] of [["vmin", 0, 5], ["vmax", 20, 15]]) {
  addStandardValuePractice("matplotlib.colors.Normalize." + edge, "色の範囲に使う" + (edge === "vmin" ? "下限" : "上限") + "を属性から読み取ります。",
    "色の範囲を 5〜15 とする norm を作り、" + edge + " と測定値10の色位置を表示してください。",
    "見本では " + initial + " と 0.5、練習では " + updated + " と 0.5 です。どちらの範囲でも10は中間に当たります。",
    "norm." + edge, "norm." + edge,
    {setup: "from matplotlib.colors import Normalize\n\nnorm = Normalize(vmin=0, vmax=20)",
      practiceSetup: "from matplotlib.colors import Normalize", show: "print(result, float(norm(10)))",
      hint: "先に Normalize(vmin=5, vmax=15) から norm を作り、. " + edge + " を括弧なしで読み取ります。"});
  const exercise = standardApiPractices["matplotlib.colors.Normalize." + edge];
  exercise.solution = exercise.solution.replace("result = norm.", "norm = Normalize(vmin=5, vmax=15)\nresult = norm.");
}

addStandardApiPractice("matplotlib.colors.Normalize.scaled", "色の範囲に必要な下限と上限が両方とも設定済みか確かめます。",
  "下限だけを書いた norm に [5, 15] を渡して残りの端を決めてください。設定の前後に scaled() を表示します。",
  "見本も練習も False、True の順です。下限と上限がそろうと True になります。",
  "from matplotlib.colors import Normalize\n\nnorm = Normalize(vmin=0)", "print(norm.scaled())\nnorm.autoscale_None([1, 9])\nprint(norm.scaled())",
  null, "print(norm.scaled())\nnorm.autoscale_None([5, 15])\nprint(norm.scaled())",
  "norm.scaled() は設定の確認、norm.autoscale_None(...) は不足する設定の更新です。");

addStandardValuePractice("matplotlib.colors.Normalize.process_value", "値を色へ換算する前の、内部で扱える配列へ整えます。",
  "数を1つだけ渡す代わりに [3, 9] を process_value へ渡してください。整えた値と、入力が単独の値だったかを表示します。",
  "見本では [3.0] True、練習では [3.0, 9.0] False です。出力の1つ目は値の列、2つ目は入力が単独の値かどうかです。",
  "Normalize.process_value(3)", "Normalize.process_value([3, 9])",
  {setup: "from matplotlib.colors import Normalize", show: "data, was_scalar = result\nprint(data.tolist(), was_scalar)",
    hint: "result を2つの変数に分けます。値の列は tolist() で表示用のリストにできます。",
    result: "配列と、元の入力が単独の値だったかどうかの組です。"});

const plotSetup = "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()";
const pyplotShapeTasks = [
  ["axhspan", "指定した縦軸の範囲を、横向きの帯として塗ります。",
    "縦軸の 3〜6 に帯を描いてください。帯の y 座標と高さも表示します。", "1 と 2", "3 と 3",
    "plt.axhspan(1, 3)", "plt.axhspan(3, 6)", "low, high = ax.dataLim.intervaly\nprint(round(low), round(high - low))",
    "1つ目の数が帯の下端、2つ目が帯の上端です。高さはその差になります。"],
  ["axvspan", "指定した横軸の範囲を、縦向きの帯として塗ります。",
    "横軸の 3〜6 に帯を描いてください。帯の x 座標と幅も表示します。", "1 と 2", "3 と 3",
    "plt.axvspan(1, 3)", "plt.axvspan(3, 6)", "low, high = ax.dataLim.intervalx\nprint(round(low), round(high - low))",
    "1つ目の数が帯の左端、2つ目が帯の右端です。幅はその差になります。"],
  ["axvline", "横軸の1か所に、図の上から下へ通る線を引きます。",
    "横軸の値 4 に赤い縦線を追加してください。線の2つの端点の x 座標がともに4になることも確認します。", "[2, 2]", "[4, 4]",
    "plt.axvline(2, color='red')", "plt.axvline(4, color='red')", "print(list(result.get_xdata()))",
    "axvline の最初の引数が線を固定する x 座標です。color は色の指定です。"],
  ["barh", "横に伸びる棒グラフを描きます。2つ目の引数は棒の長さです。",
    "地点 sea と bay の回数 4 と 8 を、横棒で表示してください。2本の棒の長さも表示します。", "[2, 5]", "[4, 8]",
    "plt.barh(['sea', 'bay'], [2, 5])", "plt.barh(['sea', 'bay'], [4, 8])", "print([int(bar.get_width()) for bar in result])",
    "1つ目の引数を名前のリスト、2つ目の引数を同じ順の値のリストにします。"],
  ["bar_label", "各棒の端に、棒の数値を文字で書き込みます。",
    "高さが 4 と 8 の棒2本に数値ラベルを追加してください。描画された文字の一覧も表示します。", "['2', '5']", "['4', '8']",
    "plt.bar_label(bars)", "plt.bar_label(bars)", "print([label.get_text() for label in result])",
    "plt.bar が返した棒のまとまりを plt.bar_label へ渡します。", "bars = plt.bar(['sea', 'bay'], [2, 5])", "bars = plt.bar(['sea', 'bay'], [4, 8])"],
  ["axis", "現在の図の横軸と縦軸で、表示する範囲をまとめて指定します。",
    "横軸を 0〜4、縦軸を 10〜20 に指定して、図の端の値を表示してください。", "[0, 3, 0, 5]", "[0, 4, 10, 20]",
    "plt.axis([0, 3, 0, 5])", "plt.axis([0, 4, 10, 20])", "print([int(edge) for edge in result])",
    "リストの順番は x の最小・最大、y の最小・最大です。"],
  ["boxplot", "値のばらつきや中央の値などを、箱と線で表します。",
    "[1, 4, 8] の箱ひげ図を描いてください。真ん中の値を示す線の y 座標を表示し、中央の値が4だと確かめます。", "3", "4",
    "plt.boxplot([1, 3, 5])", "plt.boxplot([1, 4, 8])", "print(int(result['medians'][0].get_ydata()[0]))",
    "辞書の 'medians' に中央の値を描いた線が入っています。"],
  ["pie", "数の比を使い、円全体の何割を各項目が占めるかを描きます。",
    "1件と3件の比で円グラフを描いてください。最初の扇形が何度になったか表示します。", "180", "90",
    "plt.pie([1, 1])", "plt.pie([1, 3])",
    "first = result[0][0]\nprint(round(first.theta2 - first.theta1))",
    "割合 1 / (1 + 3) に円1周の360度を掛けると、最初の扇形の角度になります。"],
  ["fill", "指定した点を結び、囲まれた内側を色で塗ります。",
    "点 (0, 0)、(4, 0)、(2, 3) から三角形を作って塗ってください。最初から3点の座標を表示します。",
    "[[0.0, 0.0], [2.0, 0.0], [1.0, 2.0]]", "[[0.0, 0.0], [4.0, 0.0], [2.0, 3.0]]",
    "plt.fill([0, 2, 1], [0, 0, 2])", "plt.fill([0, 4, 2], [0, 0, 3])", "print(result[0].get_xy()[:3].tolist())",
    "同じ位置にある x と y をセットにして1点が決まります。"],
  ["hlines", "指定の y に、右端と左端を持つ水平な線を描きます。",
    "y が 3 の場所に、x が 1 から 4 まで伸びる水平線を描き、両端の座標を表示してください。", "[[0.0, 1.0], [2.0, 1.0]]", "[[1.0, 3.0], [4.0, 3.0]]",
    "plt.hlines(1, 0, 2)", "plt.hlines(3, 1, 4)", "print(result.get_segments()[0].tolist())",
    "引数の順番は、共通の y、左の x、右の x です。"],
  ["vlines", "指定の x に、上端と下端を持つ縦の線を描きます。",
    "x が 3 の場所に、y が 1 から 4 まで伸びる縦線を描き、両端の座標を表示してください。", "[[1.0, 0.0], [1.0, 2.0]]", "[[3.0, 1.0], [3.0, 4.0]]",
    "plt.vlines(1, 0, 2)", "plt.vlines(3, 1, 4)", "print(result.get_segments()[0].tolist())",
    "引数の順番は、共通の x、下の y、上の y です。"],
  ["step", "隣の点まで値を一定に保ち、段差で変化する線を描きます。",
    "[0, 1, 2] の時点で [4, 8, 2] と変わる値を where='post' で描いてください。段差が各時点の後ろに続くことを図で確かめます。",
    "steps-pre と [2, 5, 3]", "steps-post と [4, 8, 2]",
    "plt.step([0, 1, 2], [2, 5, 3], where='pre')", "plt.step([0, 1, 2], [4, 8, 2], where='post')",
    "print(result[0].get_drawstyle(), list(map(int, result[0].get_ydata())))",
    "where='post' は、指定した y を、その x から次の x の手前まで維持します。"],
  ["stairs", "隣り合う境界の間に、一定の高さを持つ段を描きます。",
    "境界を [0, 1, 3]、高さを [4, 8] として段を描いてください。1から3の区間が高さ8になることを確かめます。",
    "[2, 5] と [0, 1, 2]", "[4, 8] と [0, 1, 3]",
    "plt.stairs([2, 5], [0, 1, 2])", "plt.stairs([4, 8], [0, 1, 3])",
    "data = result.get_data()\nprint(data.values.tolist(), data.edges.tolist())",
    "境界の個数を、高さの個数より1つ多くします。"],
  ["stem", "各値の位置に、基準線から点まで伸びる縦線を描きます。",
    "位置 [1, 2, 3] で値 [4, 8, 2] を stem で描いてください。各点の高さも表示します。", "[2, 5, 3]", "[4, 8, 2]",
    "plt.stem([1, 2, 3], [2, 5, 3])", "plt.stem([1, 2, 3], [4, 8, 2])", "print(list(map(int, result.markerline.get_ydata())))",
    "1つ目のリストは点の位置、2つ目のリストは点の高さです。"],
  ["title", "図の上に題名を付けます。",
    "現在の図に Depth という題名を付けてください。図の表示と、保存された題名を確認します。", "Temperature", "Depth",
    "plt.title('Temperature')", "plt.title('Depth')", "print(ax.get_title())",
    "title へ題名の文字列 'Depth' を渡します。ax.get_title() で現在の題名を読み取ります。"],
  ["suptitle", "複数の描画欄をまとめる、図全体の題名を付けます。",
    "図全体の題名に Ocean observations を付けてください。個別の描画欄の題名とは別に表示されます。", "Local readings", "Ocean observations",
    "plt.suptitle('Local readings')", "plt.suptitle('Ocean observations')", "print(result.get_text())",
    "suptitle の入力は図全体の題名です。"],
  ["figtext", "図全体の中で相対的な位置を指定し、文字を置きます。",
    "図の横幅の10%、縦の高さの90%の位置に Station B と表示してください。保存された文字と位置を表示します。",
    "Station A (0.2, 0.8)", "Station B (0.1, 0.9)",
    "plt.figtext(0.2, 0.8, 'Station A')", "plt.figtext(0.1, 0.9, 'Station B')", "print(result.get_text(), result.get_position())",
    "x、y ともに図全体を0から1で表した位置で、原点は左下です。"],
  ["get_cmap", "色の名前を指定して、0から1の位置に色を割り当てる道具を取得します。",
    "名前 'plasma' のカラーマップを取得してください。名前と、中央位置の色に何個の成分があるかを表示します。", "viridis 4", "plasma 4",
    "plt.get_cmap('viridis')", "plt.get_cmap('plasma')", "print(result.name, len(result(0.5)))",
    "get_cmap へ色の並びの名前を渡します。返された道具に 0.5 を渡すと、赤・緑・青・不透明度の4成分が返ります。"]
];

for (const [member, purpose, task, observed, expected, example, solution, show, hint, setup = "", practice = setup] of pyplotShapeTasks) {
  addStandardValuePractice("matplotlib.pyplot." + member, purpose, task,
    "見本では " + observed + "、練習では " + expected + " が表示されます。", example, solution,
    {setup: [plotSetup, setup].filter(Boolean).join("\n"), practiceSetup: [plotSetup, practice].filter(Boolean).join("\n"), show, hint});
}

for (const [method, shown, axis] of [["semilogx", "横軸", "log linear"], ["semilogy", "縦軸", "linear log"], ["loglog", "両方の軸", "log log"]]) {
  const getScale = "print(ax.get_xscale(), ax.get_yscale())";
  addStandardApiPractice("matplotlib.pyplot." + method, shown + "を対数目盛りにした折れ線を描きます。対数目盛りでは10倍になるたびに同じ距離だけ移動します。",
    "x が [1, 10, 100] で y が [2, 20, 200] の折れ線を " + method + " で描いてください。両方の軸の目盛り設定も表示します。",
    "見本も練習も " + axis + " です。1つ目が横、2つ目が縦で、log が対数目盛りです。",
    plotSetup, "plt." + method + "([1, 2, 4], [2, 4, 8])\n" + getScale, null,
    "plt." + method + "([1, 10, 100], [2, 20, 200])\n" + getScale,
    "対数目盛りで比較したいデータには正の数を渡します。ax.get_xscale() と ax.get_yscale() で設定を読み取れます。");
}

for (const [method, axis, get, points] of [["xscale", "横軸", "ax.get_xscale()", "plt.plot([1, 10, 100], [2, 4, 6])"],
  ["yscale", "縦軸", "ax.get_yscale()", "plt.plot([1, 2, 3], [1, 10, 100])"]]) {
  addStandardApiPractice("matplotlib.pyplot." + method, axis + "の目盛りの種類を変更します。",
    axis + "を 'log' に変更してください。1、10、100 が等間隔に表示されることと、変更前後の設定名を確かめます。",
    "見本では linear と linear、練習では linear と log が順に表示されます。",
    plotSetup + "\n" + points, "print(" + get + ")\nplt." + method + "('linear')\nprint(" + get + ")", null,
    "print(" + get + ")\nplt." + method + "('log')\nprint(" + get + ")",
    "'log' を関数へ渡します。対数目盛りは同じ倍率の変化を同じ間隔で表示します。");
}

for (const [method, axis, getter] of [["xticks", "横軸", "ax.get_xticklabels()"], ["yticks", "縦軸", "ax.get_yticklabels()"]]) {
  addStandardApiPractice("matplotlib.pyplot." + method, axis + "の目盛りを表示する位置や文字を指定します。",
    axis + "の位置 0 を start、4 を end と表示する目盛りにしてください。実際に設定された文字も確認します。",
    "見本では ['low', 'high']、練習では ['start', 'end'] が表示されます。",
    plotSetup, "plt." + method + "([0, 2], ['low', 'high'])\nprint([label.get_text() for label in " + getter + "])", null,
    "plt." + method + "([0, 4], ['start', 'end'])\nprint([label.get_text() for label in " + getter + "])",
    "1つ目のリストは位置、2つ目は対応する文字です。2つのリストの個数をそろえます。");
}

addStandardValuePractice("matplotlib.pyplot.gca", "次の描画に使われる現在の描画欄を取得します。",
  "2つの描画欄のうち左を現在の欄にしてから、gca で取り出してください。取り出した欄が left と同じか表示します。",
  "見本では False、練習では True です。sca で現在の欄を選んでから取得すると結果が変わります。",
  "plt.gca()", "plt.gca()", {setup: "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2)\nplt.sca(right)",
    practiceSetup: "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2)\nplt.sca(left)",
    show: "print(result is left)", hint: "plt.gca() を呼びます。is は、同じ1つの描画欄を指している場合に True です。"});

addStandardValuePractice("matplotlib.pyplot.gcf", "現在選択中の Figure を取得します。Figure は描画欄を収める図全体です。",
  "2つの図のうち 3 番を選んでから gcf を呼び、取得した図の番号を表示してください。",
  "見本では 5、練習では 3 です。最後に plt.figure(番号) で選んだ図を gcf が返します。",
  "plt.gcf()", "plt.gcf()", {setup: "import matplotlib.pyplot as plt\n\nplt.close('all')\nplt.figure(3)\nplt.figure(5)",
    practiceSetup: "import matplotlib.pyplot as plt\n\nplt.close('all')\nplt.figure(3)\nplt.figure(5)\nplt.figure(3)",
    show: "print(result.number)", hint: "plt.gcf() の戻り値の number 属性を表示します。"});

addStandardValuePractice("matplotlib.pyplot.fignum_exists", "指定した番号の図が現在開かれているか確かめます。",
  "3 番の図は開き、5 番の図は開かない状態です。fignum_exists に 3 を渡し、開いているか表示してください。",
  "見本では False、練習では True です。",
  "plt.fignum_exists(5)", "plt.fignum_exists(3)", {setup: "import matplotlib.pyplot as plt\n\nplt.close('all')\nplt.figure(3)",
    hint: "fignum_exists の括弧に調べたい図の番号を渡します。"});

addStandardValuePractice("matplotlib.pyplot.get_fignums", "現在開いている図の番号をリストで取得します。",
  "2 番と 7 番の図を開き、get_fignums で取得した番号を表示してください。",
  "見本では [3, 5]、練習では [2, 7] です。番号の小さい順に並びます。",
  "plt.get_fignums()", "plt.get_fignums()", {setup: "import matplotlib.pyplot as plt\n\nplt.close('all')\nplt.figure(3)\nplt.figure(5)",
    practiceSetup: "import matplotlib.pyplot as plt\n\nplt.close('all')\nplt.figure(7)\nplt.figure(2)", hint: "図を開いた後に get_fignums() を呼び出します。"});

addStandardApiPractice("builtins.input", "入力された1行を、改行を除いた文字列として受け取ります。",
  "練習では、観測値 12 が入力された状態をコードで用意しました。input で受け取り、int で整数へ変換して1を足し、13 を表示してください。",
  "見本では 9、練習では 13 です。入力直後は文字列なので、足し算をする前に数に変換します。",
  "import sys\nfrom io import StringIO\n\noriginal = sys.stdin\nsys.stdin = StringIO('8\\n')",
  "try:\n    text = input()\n    print(int(text) + 1)\nfinally:\n    sys.stdin = original",
  "import sys\nfrom io import StringIO\n\noriginal = sys.stdin",
  "sys.stdin = StringIO('12\\n')\ntry:\n    text = input()\n    print(int(text) + 1)\nfinally:\n    sys.stdin = original",
  "まず sys.stdin = StringIO('12\\n') を書くと入力を再現できます。見本の try と finally も使い、元の入力先に戻します。",
  [["prompt", "省略できます。入力前に知らせる文章を表示する場合に指定します。"]], "入力された行から末尾の改行を取り除いた文字列を返します。");

for (const [name, purpose, task, example, practice, observed, expected, hint] of [
  ["compile", "文字で書かれた式を、その後に実行できるコードの形へ変換します。",
    "式 '3 * 4' を、compile のモード 'eval' で変換してください。そのコードを eval に渡して 12 を表示します。",
    "compiled = compile('2 + 3', '<lesson>', 'eval')\nprint(eval(compiled))",
    "compiled = compile('3 * 4', '<lesson>', 'eval')\nprint(eval(compiled))", "5", "12",
    "1つ目は式、2つ目はエラーなどで表示される出所の名前、3つ目の 'eval' は式用のモードです。"],
  ["eval", "コードとして書かれた式を実行し、式が表す1つの値を受け取ります。",
    "この教材で指定した固定の式 '3 * 4' を eval し、出力が 12 になるか確かめてください。",
    "result = eval('2 + 3')\nprint(result)", "result = eval('3 * 4')\nprint(result)", "5", "12",
    "eval('3 * 4') の値を受け取ります。他人から受け取った文字列をコードとして実行しません。"],
  ["exec", "文を含むPythonコードを、文字列などから実行します。",
    "この教材で指定した固定の文 'depth = 12' を実行し、辞書 environment から depth を取り出してください。",
    "environment = {}\nresult = exec('depth = 8', environment)\nprint(result, environment['depth'])",
    "environment = {}\nresult = exec('depth = 12', environment)\nprint(result, environment['depth'])", "None 8", "None 12",
    "exec の戻り値は None です。代入でできた変数の値は2つ目の引数の辞書に入ります。外部から受け取った文字列を渡しません。"]
]) {
  addStandardApiPractice("builtins." + name, purpose, task,
    "見本では " + observed + "、練習では " + expected + " が表示されます。", "", example, "", practice, hint);
}

function addStandardException(name, meaning, practiceTask, before, after, label, setup = "", practiceSetup = null) {
  const body = source => "try:\n" + source.split("\n").map(line => "    " + line).join("\n") +
    "\nexcept " + name + " as error:\n    print('" + label + "', type(error).__name__)";
  addStandardApiPractice("builtins." + name, meaning, practiceTask + "。そのときの例外を " + name + " で捕まえて、表示を確かめてください。",
    "見本も練習も「" + label + "」と、実際に発生した例外の型名が表示されます。",
    setup, body(before), practiceSetup, body(after),
    "失敗する行を try の中に書き、except " + name + " as error に続けて type(error).__name__ を表示します。",
    [["message", "自分で例外を作る場合に、何が起きたかのメッセージを渡せます。"]], "捕まえた値が例外オブジェクトです。");
}

for (const [name, meaning, task, before, after, label, setup] of [
  ["ArithmeticError", "数値の計算で発生する例外のまとまりです。0で割ったときの ZeroDivisionError もこれに含まれます。",
    "4 を 0 で割ってください", "value = 8 / 0", "value = 4 / 0", "計算できません"],
  ["AssertionError", "assert に書いた条件が成り立たない場合の例外です。",
    "depth を -4 にして、0 以上か assert で検査してください", "assert -1 >= 0", "assert -4 >= 0", "測定値を確認"],
  ["AttributeError", "オブジェクトに用意されていない属性やメソッドを使おうとしたときに発生します。",
    "数値 12 の depth 属性を読み取ろうとしてください", "print((7).depth)", "print((12).depth)", "その属性はありません"],
  ["BaseException", "Python の例外が共通に受け継ぐ元のクラスです。通常のエラーより広い範囲を捕まえます。",
    "int('sea') を実行してください", "number = int('unknown')", "number = int('sea')", "整数ではありません"],
  ["BufferError", "中身を参照されているデータを変更できない場合などに発生します。",
    "bytearray に memoryview がある間に値を1つ追加してください", "data = bytearray([1])\nview = memoryview(data)\ndata.append(2)",
    "data = bytearray([4])\nview = memoryview(data)\ndata.append(8)", "使用中のため追加不可"],
  ["EOFError", "読み取りたい入力に続きがなく、入力の終端に達した場合の例外です。",
    "1行分の入力を2回読んでください", "input()\ninput()", "input()\ninput()", "入力は1行まで",
    "import sys\nfrom io import StringIO\n\noriginal = sys.stdin\nsys.stdin = StringIO('8\\n')"],
  ["Exception", "通常の実行エラーの多くが受け継ぐ共通のクラスです。この例は数に変換できない文字列で試します。",
    "int に 'sea' を渡してください", "number = int('unknown')", "number = int('sea')", "整数ではありません"],
  ["ImportError", "モジュールの読み込みや、モジュールから名前を取り出すときに失敗した場合の例外です。",
    "math に無い名前 sea_depth を from 文で読み込んでください", "from math import missing_value", "from math import sea_depth", "その名前はありません"],
  ["IndentationError", "行頭の空白がPythonの文法に合っていないときの例外です。",
    "先頭に空白が入った単独の行 ' depth = 12' を compile で読んでください", "compile(' count = 8', '<lesson>', 'exec')",
    "compile(' depth = 12', '<lesson>', 'exec')", "行頭の空白を確認"],
  ["LookupError", "辞書のキーやリストの位置が見つからない場合に起きる例外のまとまりです。",
    "辞書にまだ無いキー 'sea' を読んでください", "print({'A': 8}['B'])", "print({'bay': 4}['sea'])", "場所が登録されていません"],
  ["ModuleNotFoundError", "import で指定したモジュールが見つからないときに発生します。",
    "教材の例として実在しない名前 lesson_sea_sensor を import してください", "import lesson_missing_sensor", "import lesson_sea_sensor", "モジュールが見つかりません"],
  ["NotImplementedError", "実装すべき処理がまだ用意されていないことを明示的に示すために使います。",
    "未実装の read_depth を呼んでください", "def read_temp():\n    raise NotImplementedError('後で追加')\n\nread_temp()",
    "def read_depth():\n    raise NotImplementedError('後で追加')\n\nread_depth()", "まだ実装されていません"],
  ["OverflowError", "求めた数が、処理で表せる範囲より大きい場合に発生します。",
    "整数 512 を、符号なしの1バイトに収めようとしてください", "result = (256).to_bytes(1, 'big')",
    "result = (512).to_bytes(1, 'big')", "1バイトに収まりません"],
  ["RecursionError", "関数呼び出しが入れ子になりすぎて、Pythonの上限に到達した場合の例外です。",
    "終了条件のない repeat を3から始めてください", "def repeat(n):\n    return repeat(n + 1)\n\nrepeat(1)",
    "def repeat(n):\n    return repeat(n + 1)\n\nrepeat(3)", "終了条件を確認"],
  ["StopIteration", "続きから値を受け取る仕組みで、もう次の値がないことを表します。",
    "iter で作った1件の並びから next で2回読み出してください", "values = iter([8])\nprint(next(values))\nprint(next(values))",
    "values = iter([12])\nprint(next(values))\nprint(next(values))", "読み終えました"],
  ["SyntaxError", "Pythonがコードの書き方の規則を満たさないと判断した場合の例外です。",
    "閉じ括弧のない式 'len([12]' を compile で読んでください", "compile('len([8]', '<lesson>', 'eval')",
    "compile('len([12]', '<lesson>', 'eval')", "記号の対応を確認"],
  ["UnicodeError", "文字とバイトの変換に失敗した場合に起きる例外のまとまりです。",
    "文字 '海' を ASCII に変換してください", "'山'.encode('ascii')", "'海'.encode('ascii')", "その文字は表せません"],
  ["UnicodeEncodeError", "文字列を指定の文字コードのバイトに変換できない場合の例外です。",
    "文字 '海' を ASCII に変換してください", "'山'.encode('ascii')", "'海'.encode('ascii')", "その文字は表せません"],
  ["UnicodeDecodeError", "バイトの並びを指定の文字コードで読めない場合の例外です。",
    "数値255を1個入れた bytes を UTF-8 の文字列に戻してください", "bytes([254]).decode('utf-8')",
    "bytes([255]).decode('utf-8')", "そのバイト列はUTF-8ではありません"]
]) {
  addStandardException(name, meaning, task, before, after, label, setup);
}

const eofPractice = standardApiPractices["builtins.EOFError"];
for (const mode of ["example", "solution"]) {
  eofPractice[mode] += "\nfinally:\n    sys.stdin = original";
}
eofPractice.solution = eofPractice.solution.replace("StringIO('8\\n')", "StringIO('12\\n')");
eofPractice.expected = "「入力は1行まで EOFError」と表示されます。2回目の input は空の文字列を返すのではなく、入力がなくなったと知らせます。";
eofPractice.task = "練習用の入力を StringIO('12\\n') にして、input() で2回読んでください。2回目の EOFError を捕まえます。";
eofPractice.starter = "import sys\nfrom io import StringIO\n\noriginal = sys.stdin\n# 入力先と try / except / finally を見本と同じ形で設定します。";

const stopPractice = standardApiPractices["builtins.StopIteration"];
stopPractice.observation = "先に 8、その後に「読み終えました StopIteration」が表示されます。";
stopPractice.expected = "先に 12、その後に「読み終えました StopIteration」が表示されます。";

const recursionPractice = standardApiPractices["builtins.RecursionError"];
for (const mode of ["example", "solution"]) {
  recursionPractice[mode] = "import sys\n\nprevious_limit = sys.getrecursionlimit()\nsys.setrecursionlimit(80)\n\n" +
    recursionPractice[mode] + "\nfinally:\n    sys.setrecursionlimit(previous_limit)";
}
recursionPractice.starter = "import sys\n\nprevious_limit = sys.getrecursionlimit()\n# 見本のように上限を設定し、try / except / finally を書きます。";

const sysSetup = "import sys";

addStandardValuePractice("sys", "Pythonが動く環境の情報を、sys モジュールから読み取れます。",
  "sys.version_info から minor を読み、いま動いているPythonのバージョンの2つ目の番号として表示してください。",
  "見本では最初の番号の 3、練習では2つ目の番号が表示されます。たとえば Python 3.12 なら 12 です。",
  "sys.version_info.major", "sys.version_info.minor",
  {setup: sysSetup, hint: "version_info に続けて .minor と書きます。括弧は付けません。"});

addStandardApiPractice("sys.version", "Pythonの版とビルドに関する情報を、まとめて文字列として取得します。",
  "sys.version の文字列のうち、最初にあるPythonのバージョン番号だけを表示してください。",
  "見本では環境の情報がすべて表示され、練習では 3.12.7 のような版番号の部分だけ表示されます。",
  sysSetup, "version = sys.version\nprint(version)", null,
  "version = sys.version\nprint(version.split()[0])", "split() は空白で文字列を分けます。[0] は最初の部分の取り出しです。");

addStandardApiPractice("sys.maxsize", "Python内部で使われる長さや添字などで、符号付きの機械整数として扱える最大値です。",
  "sys.maxsize に1を足して表示し、足した結果が sys.maxsize より大きいことを確かめてください。",
  "表示される整数は環境によって異なります。比較結果は True です。Python の通常の整数はこの値より大きくなれます。",
  sysSetup, "maximum = sys.maxsize\nprint(maximum)\nprint(maximum > 0)", null,
  "value = sys.maxsize + 1\nprint(value)\nprint(value > sys.maxsize)",
  "sys.maxsize は関数ではなく整数の属性です。括弧を付けず、そのまま + 1 できます。");

addStandardValuePractice("sys.maxunicode", "Pythonが文字として扱えるUnicodeのコード番号の上限です。",
  "sys.maxunicode を16進数に変換し、0x10ffff と表示してください。",
  "見本では 1114111、練習では 0x10ffff です。同じ上限を10進数と16進数で表しています。",
  "sys.maxunicode", "hex(sys.maxunicode)", {setup: sysSetup, hint: "hex の入力に sys.maxunicode を渡します。"});

addStandardValuePractice("sys.getdefaultencoding", "Pythonの標準の文字コード名を確認します。",
  "Pythonの標準の文字コードを調べ、その方式で文字 '海' をバイト列へ変換し、何バイトか表示してください。",
  "見本では utf-8 と 1、練習では utf-8 と 3 が表示されます。UTF-8では 'A' と '海' でサイズが違います。",
  "sys.getdefaultencoding()", "sys.getdefaultencoding()",
  {setup: sysSetup + "\n\ntext = 'A'", practiceSetup: sysSetup + "\n\ntext = '海'",
    show: "print(result, len(text.encode(result)))", hint: "getdefaultencoding() で取得した文字コード名を encode に渡します。",
    result: "この処理に使える文字コードの名前です。端末やファイルの個別の設定は別です。"});

addStandardApiPractice("sys.float_info.epsilon", "小数値1と、それより大きくて表現できる最も近い値との差を取得します。",
  "1 に epsilon を足した結果と、epsilon の半分だけを足した結果を、それぞれ 1 と比較してください。",
  "見本では True、練習では True False です。丸めのため、半分だけ足すと 1 と同じ値に戻ります。",
  sysSetup + "\n\ngap = sys.float_info.epsilon", "print(1 + gap > 1)", null, "print(1 + gap > 1, 1 + gap / 2 > 1)",
  "epsilon は差の大きさです。1に足せる最も近い値を観察します。");

addStandardValuePractice("sys.float_info.max", "このPythonの float で表せる、正の有限値の上限を取得します。",
  "float の上限値を2倍し、math.isinf で無限大になったか調べてください。",
  "見本では False、練習では True です。約 1.8 × 10 の308乗の上限を超えるためです。",
  "sys.float_info.max", "sys.float_info.max * 2", {setup: "import sys\nimport math", show: "print(math.isinf(result))",
    hint: "上限そのものは有限です。この例では2倍した数を math.isinf に渡します。"});

addStandardValuePractice("sys.float_info.min", "このPythonの float の、通常の精度で扱われる最小の正の値を取得します。",
  "sys.float_info.min を 2 で割り、結果が 0 より大きく、かつ min より小さいことを表示してください。",
  "見本では True、練習では True です。min より小さくても精度が下がった形で残る数があります。",
  "0 < sys.float_info.min", "0 < sys.float_info.min / 2 < sys.float_info.min",
  {setup: sysSetup, hint: "0 < result < sys.float_info.min は2つの大小の条件を続けて書けます。"});

addStandardApiPractice("sys.exc_info", "いま処理している例外について、型・例外の値・失敗した場所の情報を3つ組で受け取ります。",
  "int('sea') が起こした例外を except で捕まえて、sys.exc_info から例外の型と、失敗した場所の情報があるかを表示してください。",
  "見本では ZeroDivisionError True、練習では ValueError True と表示されます。処理している例外の種類を読み分けられます。",
  sysSetup, "try:\n    print(4 / 0)\nexcept Exception:\n    kind, error, trace = sys.exc_info()\n    print(kind.__name__, trace is not None)", null,
  "try:\n    int('sea')\nexcept Exception:\n    kind, error, trace = sys.exc_info()\n    print(kind.__name__, trace is not None)",
  "例外が起きている except 内で呼びます。型の __name__ に表示用の名前が入っています。");

addStandardApiPractice("sys.exception", "いまの except 節で処理中の例外そのものを返します。",
  "辞書にない 'sea' を読み取ったときの例外を捕まえてください。sys.exception で例外の種類を表示し、except の外では None になるかも確認します。",
  "見本では ValueError と None、練習では KeyError と None が順に表示されます。",
  sysSetup, "try:\n    int('bay')\nexcept Exception:\n    error = sys.exception()\n    print(type(error).__name__)\nprint(sys.exception())", null,
  "try:\n    print({'bay': 4}['sea'])\nexcept Exception:\n    error = sys.exception()\n    print(type(error).__name__)\nprint(sys.exception())",
  "except の中で sys.exception() を呼ぶと、その節で捕まえた例外が返ります。外に出ると通常は処理中の例外がありません。");

addStandardApiPractice("sys.getrecursionlimit", "Pythonの関数が入れ子に呼ばれるときの深さの上限を取得します。",
  "いまの上限を保存し、一時的に 120 へ変えて確認してください。確認後は保存した値に戻します。",
  "見本では 80、練習では 120 と表示されます。上限を読む関数は getrecursionlimit、変更する関数は setrecursionlimit です。",
  sysSetup + "\n\nprevious = sys.getrecursionlimit()", "try:\n    sys.setrecursionlimit(80)\n    print(sys.getrecursionlimit())\nfinally:\n    sys.setrecursionlimit(previous)", null,
  "try:\n    sys.setrecursionlimit(120)\n    print(sys.getrecursionlimit())\nfinally:\n    sys.setrecursionlimit(previous)",
  "もとの値を previous に控え、finally で戻します。この練習は再帰を呼ばずに設定だけ確認します。");

const sysLimitPractice = standardApiPractices["sys.getrecursionlimit"];
standardApiPractices["sys.setrecursionlimit"] = {
  ...sysLimitPractice,
  goal: "Pythonの関数が入れ子に呼ばれる深さの上限を設定します。",
  intro: "Pythonの関数が入れ子に呼ばれる深さの上限を設定します。",
  purpose: "Pythonの関数が入れ子に呼ばれる深さの上限を設定します。",
  inputs: [["limit", "設定する深さを整数で指定します。小さすぎる値は、その場で例外になります。"]],
  result: "戻り値は None です。上限値は getrecursionlimit で読み直します。"
};

const volumeImports = "import imageio.v2 as imageio\nimport numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory";
const volumeFile = "with TemporaryDirectory() as folder:\n    file = Path(folder) / 'lesson.tiff'\n";

function addStandardVolumePractice(member, reads, multiple) {
  const body = (base, width) => {
    const shape = "(2, 3, " + width + ")";
    const data = "np.full(" + shape + ", " + base + ", dtype=np.uint8)";
    const writes = "imageio." + (multiple ? "mvolwrite" : "volwrite");
    const read = "imageio." + (multiple ? "mvolread" : "volread");
    const setup = volumeFile + (multiple ? "    layers = [" + data + ", np.full(" + shape + ", " +
      (base + 1) + ", dtype=np.uint8)]\n" : "    layers = " + data + "\n");
    const store = "    " + writes + "(file, layers, format='TIFF')\n";
    const replay = "    result = " + read + "(file, format='TIFF')\n";
    const probe = multiple ? "    print(len(result), result[0].shape, result[0][0, 0, 0], result[1][0, 0, 0])"
      : "    print(result.shape, result[0, 0, 0])";
    return [setup + store + replay + probe, setup + (reads ? store : "")];
  };
  const [example] = body(2, 5);
  const [solution, starter] = body(7, 6);
  const unit = multiple ? "3次元の画像を複数まとめたデータ" : "奥行き・高さ・幅を持つ3次元の画像";
  const purpose = unit + "をTIFF形式のファイル" + (reads ? "から読み取ります。" : "へ書き出します。");
  const action = reads ? "作成済みの lesson.tiff を " + member + " で読み取ってください。"
    : "用意された layers を " + member + " で lesson.tiff へ保存してください。その後で " + (multiple ? "mvolread" : "volread") + " を使い、保存内容を読み直します。";
  const expected = multiple ? "見本では 2 (2, 3, 5) 2 3、練習では 2 (2, 3, 6) 7 8 です。先頭は3次元画像の個数で、末尾の2つは画像ごとの最初の値です。"
    : "見本では (2, 3, 5) 2、練習では (2, 3, 6) 7 です。括弧の中は奥行き、高さ、幅で、最後は最初の位置の値です。";
  addStandardApiPractice("imageio.v2." + member, purpose,
    action + "画像の形と、各画像の最初の値を表示します。", expected,
    volumeImports, example, volumeImports, solution,
    "file は一時フォルダーの中にあります。format='TIFF' で形式を指定します。shape は配列の次元ごとの長さです。",
    [["uri", "保存先または読み込み先のファイルの場所です。"],
      ...(reads ? [] : [["ims", multiple ? "保存したい3次元配列の並びです。" : "保存したい3次元配列です。"]]),
      ["format", "この例では 'TIFF' を指定します。"]],
    reads ? (multiple ? "3次元の配列を複数並べた値です。" : "3次元の配列を返します。") : "情報をファイルに書き込みます。この例では読み直して結果を確認します。");
  standardApiPractices["imageio.v2." + member].starter = volumeImports + "\n\n" + starter + "    # ここに練習のコードを書きます。";
}

addStandardVolumePractice("volread", true, false);
addStandardVolumePractice("volwrite", false, false);
addStandardVolumePractice("mvolread", true, true);
addStandardVolumePractice("mvolwrite", false, true);

standardApiPractices.sys.observation = "現在のPythonのバージョンの最初の番号が表示されます。この教材の Python 3 では 3 です。";
standardApiPractices.sys.expected = "Pythonの版の2つ目にある数です。たとえば 3.12 を使用していれば 12 です。";
standardApiPractices["sys.version"].observation = "現在のPythonの版とビルドについて、長い文字列が表示されます。";
standardApiPractices["sys.version"].expected = "版番号だけが表示されます。例えば 3.12.7 です。";

addStandardValuePractice("pathlib.PurePath",
  "パスの名前を組み立て、ファイルを開かずに末尾を読み取ります。",
  "PurePath で figures/section.png を表し、最後の名前と拡張子をこの順で表示してください。",
  "見本は stations.csv .csv、練習は section.png .png と表示されます。",
  "PurePath('raw') / 'stations.csv'", "PurePath('figures') / 'section.png'",
  {setup: "from pathlib import PurePath", show: "print(result.name, result.suffix)", hint: "ドットの右に name と suffix を置いて読み取ります。"});

const commandArgumentsExample = "import sys\narguments = ['report.py', 'station.csv', '3']";
const readCommandArguments = "previous = sys.argv\ntry:\n    sys.argv = arguments\n    filename = sys.argv[1]\n    count = int(sys.argv[2])\n    print(filename, count)\nfinally:\n    sys.argv = previous";
addStandardApiPractice("sys.argv",
  "起動時に受け取った文字列を、名前とその後の項目に分けて読みます。",
  "用意した起動時の値を一時的に sys.argv に入れ、添字1のファイル名と、添字2を整数にした件数を表示してください。",
  "rate.csv 5 と表示されます。添字0は report.py、添字1は rate.csv、添字2は文字列 '5' です。",
  commandArgumentsExample, readCommandArguments, "import sys\narguments = ['report.py', 'rate.csv', '5']",
  readCommandArguments, "もとの sys.argv を覚え、finally で戻します。ファイル名と件数は sys.argv[1] と sys.argv[2] です。");

const readStandardInput = "previous = sys.stdin\ntry:\n    sys.stdin = stream\n    print(repr(sys.stdin.readline()))\n    print(repr(sys.stdin.readline()))\nfinally:\n    sys.stdin = previous";
addStandardApiPractice("sys.stdin",
  "sys.stdin は、文字の入力を1行ずつ読むための入口です。",
  "この演習の入力を一時的に sys.stdin に設定し、1行だけある「海」を読んだあと、もう一度読みます。両方を repr() で表示してください。",
  "1行目は '海\\n'、2行目は空文字列を表す '' です。改行は1行目の文字列に含まれます。",
  "import sys\nfrom io import StringIO\nstream = StringIO('湾\\n')", readStandardInput,
  "import sys\nfrom io import StringIO\nstream = StringIO('海\\n')", readStandardInput,
  "sys.stdin.readline() を2回呼びます。finally で元の入口へ戻します。");

addStandardValuePractice("csv.Dialect",
  "列の区切りや値を囲む引用符など、CSVを読む決まりを一組にします。",
  "csv.excel() で区切りの設定を作り、区切り文字と、読み取った1行を表示してください。",
  "練習は ',' と ['B', '11'] の2行です。csv.excel() の区切りはカンマです。",
  "csv.excel_tab()", "csv.excel()",
  {setup: "import csv\nrow = 'A\\t3'", practiceSetup: "import csv\nrow = 'B,11'",
    show: "print(repr(result.delimiter))\nprint(next(csv.reader([row], dialect=result)))",
    hint: "作った設定を csv.reader の dialect に渡すと、区切りの規則を適用して読みます。"});

for (const [name, label, exampleCall, practiceCall, result] of [
  ["nanmean", "平均", "np.nanmean(a)", "np.nanmean(a)", "7.0"],
  ["nanmedian", "中央値", "np.nanmedian(a)", "np.nanmedian(a)", "5.0"],
  ["nanpercentile", "75パーセント点", "np.nanpercentile(a, 75)", "np.nanpercentile(a, 75)", "9.0"],
  ["nanquantile", "0.75分位点", "np.nanquantile(a, 0.75)", "np.nanquantile(a, 0.75)", "9.0"]
]) {
  addStandardValuePractice("numpy." + name, "NaN を除いた数値から " + label + " を求めます。",
    "a の NaN を除いて " + label + " を計算し、表示してください。使われる数は 3、5、13 です。",
    "練習の出力は " + result + " です。",
    exampleCall, practiceCall, {
      setup: "import numpy as np\na = np.array([1., np.nan, 5., 9.])",
      practiceSetup: "import numpy as np\na = np.array([3., np.nan, 5., 13.])",
      hint: practiceCall + " の結果を print() に渡します。配列を事前に詰め直す必要はありません。"
    });
}

for (const [operation, side, first, second, check] of [
  ["xlabel", "横軸の名前", "'時刻'", "'距離 [m]'", "ax.get_xlabel()"],
  ["ylabel", "縦軸の名前", "'水温'", "'水深 [m]'", "ax.get_ylabel()"],
  ["xlim", "横軸の表示範囲", "0, 8", "1, 11", "ax.get_xlim()"],
  ["ylim", "縦軸の表示範囲", "0, 40", "30, 0", "ax.get_ylim()"]
]) {
  const labels = operation.endsWith("label");
  const expected = labels ? second.slice(1, -1) : "(" + second.split(", ").map(n => n + ".0").join(", ") + ")";
  const setup = "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 4, 10], [3, 14, 9])";
  addStandardApiPractice("matplotlib.pyplot." + operation,
    "plt." + operation + "() で現在選ばれている図の " + side + " を設定します。",
    "plt." + operation + "() に " + second + " を渡し、" + check + " で設定値を読み取って表示してください。",
    "練習の出力は " + expected + " です。図でも同じ設定が見えます。",
    setup, "plt." + operation + "(" + first + ")\nprint(" + check + ")", null,
    "plt." + operation + "(" + second + ")\nprint(" + check + ")",
    "plt." + operation + "() で設定する行と、ax から設定を読み出して表示する行を分けます。");
}

addStandardApiPractice("builtins.list.pop", "リストから一個取り出し、その値と残りを別々に確かめます。",
  "待ち列の位置1にある20を取り出し、取り出した値と待ち列を表示してください。",
  "見本は 30 と [10, 20]、練習は 20 と [10, 30] がそれぞれ出ます。",
  "queue = [10, 20, 30]", "picked = queue.pop()\nprint(picked)\nprint(queue)", null,
  "picked = queue.pop(1)\nprint(picked)\nprint(queue)", "ドットの左は queue、括弧内には位置1を置きます。",
  [["index", "省略時は最後。練習では添字1を位置で渡します。"]], "値を一つ返し、その値を元のリストから取り除きます。");

addStandardApiPractice("builtins.list.remove", "値を指定し、最初に現れる要素を一つ消します。",
  "待ち列から欠測の印 -999 を一つ消してください。最後の -999 は残ります。",
  "練習の出力は [20, -999] です。",
  "queue = [0, 10, 0]", "queue.remove(0)\nprint(queue)", "queue = [-999, 20, -999]",
  "queue.remove(-999)\nprint(queue)", "括弧に消したい値を一つ入れます。",
  [["value", "元のリストにある、消したい値です。"]], "None を返します。変更後のリストは元の名前で読みます。");

addStandardValuePractice("builtins.list.count", "指定した値と等しい要素の個数を求めます。",
  "読み込んだ三つの値に含まれる欠測の印 -999 を数えます。",
  "見本では 2、練習では 1", "values.count(0)", "values.count(-999)",
  {setup:"values = [0, 10, 0]", practiceSetup:"values = [20, -999, 30]",
   hint:"values.count(-999) と書きます。", inputs:[["value", "数えたい値です。"]], result:"該当する個数を整数で返します。"});

addStandardValuePractice("builtins.list.index", "指定した値が最初に現れる位置を見つけます。",
  "位置0の10を飛ばし、次に10が現れる位置を見つけて表示してください。",
  "見本では 0、練習では 2", "times.index(10)", "times.index(10, 1)",
  {setup:"times = [10, 20, 10]", hint:"第1引数は探す値10、第2引数は探し始める位置1です。",
   inputs:[["value", "探したい値です。"], ["start", "探し始める位置です。"], ["stop", "ここに達する手前で探すのをやめます。"]],
   result:"元のリストでの添字を返します。見つからない場合は ValueError になります。"});
