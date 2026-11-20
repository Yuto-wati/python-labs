// 日本語で書き下ろした標準ライブラリの学習例。各例は独立したスクリプトです。
const beginnerStandardGuides = Object.create(null);

function addBeginnerStandardGuide(name, purpose, inputs, result, pitfalls, example, expected) {
  beginnerStandardGuides[name] = {purpose, inputs, result, pitfalls, example, expected};
}

addBeginnerStandardGuide("builtins.bool",
  "値を条件として使ったときの判定を見える形にします。たとえば観測値の一覧が空なら False、1件以上入っていれば True です。if の条件で何が起きるかを小さな値で確かめたいときに使います。",
  [["x", "判定したい値を位置で1つ渡します。省略すると False。None、数値の 0、空の文字列や入れ物は False です。"]],
  "True または False という真偽値を返します。元の数値や入れ物は書き換えません。",
  ["bool('False') は True です。文字列の中身を真偽値として読み取る処理ではなく、空かどうかで決まります。",
   "bool([0]) は True です。リストの各要素が真かどうかではなく、リストに要素があるかを見ます。"],
  "samples = [0]\nprint(bool([]), bool(samples))\nprint(bool('False'), bool(''))\nprint(samples)",
  "1行目は False True。2行目は True False。最後に元のリスト [0] が表示されます。");

addBeginnerStandardGuide("builtins.abs",
  "数値が0からどれだけ離れているかを求めます。目標値との差を計算したあとに使うと、超過か不足かに関わらず誤差の大きさを比較できます。",
  [["x", "距離を求めたい数値を1つ渡します。複素数では実部と虚部を使った原点からの距離になります。"]],
  "整数なら通常は整数、浮動小数点数なら浮動小数点数を返します。複素数では実数です。元の変数を上書きするには代入を書きます。",
  ["abs('4') は TypeError です。文字列から数値に直す必要があれば abs(int('4')) とします。",
   "リストに一度に適用するには、たとえば [abs(value) for value in values] と1要素ずつ処理します。"],
  "difference = 17 - 20\nerror = abs(difference)\nprint(difference, error)\nprint(abs(3 + 4j))",
  "1行目は -3 3。2行目は 5.0。difference には負の差が残ります。");

addBeginnerStandardGuide("builtins.float",
  "小数を含む数値を扱える形に変換します。CSVなどから '18.5' のような文字列を受け取ったあと、足し算や平均を計算できる数値に直すのが典型です。",
  [["x", "整数、小数を表す文字列などを位置で1つ渡します。省略時は 0.0。'1e3' のような指数表記も読めます。"]],
  "float 型の数値を返します。変換できない文字列では ValueError、変換対象として扱えない型では TypeError が起きます。",
  ["'18,5' は小数として読めません。入力の小数点表記を確認します。",
   "float('nan') や float('inf') は変換できます。測定値として有限な値だけを扱うなら、math.isfinite() などでも確認します。",
   "小数の多くは近似値として保存されます。例えば 0.1 + 0.2 == 0.3 が False になることがあります。"],
  "text = '18.5'\ntemperature = float(text)\nprint(temperature + 1)\nprint(type(text).__name__, type(temperature).__name__)",
  "1行目は 19.5、2行目は str float。変換後も text は文字列です。");

addBeginnerStandardGuide("builtins.str",
  "数値やほかの値を文字列にします。文字列として結果を保存したり、文の一部に使ったりするときに役立ちます。",
  [["object", "文字列にしたい対象。省略すると空文字列 '' です。"],
   ["encoding", "バイト列を文字に戻す形で使います。どの文字コードで作ったバイト列かを指定します。"],
   ["errors", "バイト列を文字へ戻せない場合の設定。通常はエラーにして誤りを見つける 'strict' のままにします。"]],
  "str 型の値を返します。数値を文字列にしても元の変数の型は変わりません。",
  ["str(12) + '回' は '12回' です。str(12) + 3 は、文字列と整数をそのまま足すので TypeError になります。",
   "str(b'abc') はバイト列の表示を表す文字列です。文字 'abc' が必要なら b'abc'.decode('utf-8') または str(b'abc', 'utf-8') とします。"],
  "count = 12\nlabel = str(count) + '回'\nprint(label)\nprint(str(b'sea', 'utf-8'))\nprint(count + 1)",
  "12回、sea、13 が別々の行に表示されます。");

addBeginnerStandardGuide("builtins.bytes",
  "ファイルや通信でやりとりする0〜255の整数の並びを作ります。文字列をファイルの生データにするときは、どの文字をどのバイトにするかを文字コードで決めます。",
  [["source", "整数ならその個数の0バイト、0〜255の整数の並びならその値、文字列なら文字コードで変換した値を使います。省略時は空です。"],
   ["encoding", "source が文字列のときに必要です。普通は 'utf-8' を使います。"],
   ["errors", "文字を指定した文字コードへ変換できないときの扱いです。通常はエラーで知らせる設定のまま使います。"]],
  "変更できない bytes を返します。1要素を添字で指定すると整数が返ります。後から書き換えたい場合は bytearray を使います。",
  ["bytes(3) は整数3を1バイトにするのではなく、0バイトを3個作ります。1バイトの値3が必要なら bytes([3]) とします。",
   "len(bytes('海', 'utf-8')) は3、len('海') は1です。バイト数と文字数は使い分けます。"],
  "packet = bytes([65, 66])\nprint(packet, packet[0])\nprint(len(bytes('海', 'utf-8')))",
  "1行目は b'AB' 65、2行目は 3。");

addBeginnerStandardGuide("builtins.bytearray",
  "ファイルなどから受け取ったバイト列の一部を入れ替えられるようにします。たとえばヘッダーの2バイト目だけを修正してから、書き込み用の bytes に変換できます。",
  [["source", "空で始める場合は省略します。整数を渡すと、その長さの0バイトを作ります。バイト列や0〜255の整数列を渡すとその内容を使います。"],
   ["encoding / errors", "文字列を source に渡す形では文字コードが必要です。変換できない文字をどう扱うかも選べます。"]],
  "変更可能な bytearray を返します。data[1] = 90 は新しい値を返す操作ではなく、data の2番目を更新します。",
  ["バイトに 256 や負の数を代入すると ValueError です。",
   "bytes(data) はその時点の内容を変換して返します。その後 data を変更しても、以前作った bytes は変わりません。"],
  "data = bytearray([65, 66])\nbefore = bytes(data)\ndata[1] = 90\nprint(before, bytes(data))",
  "b'AB' b'AZ' と表示されます。");

addBeginnerStandardGuide("builtins.isinstance",
  "観測値が期待する種類かを調べます。例えば関数が文字列を受け取った場合だけ変換し、数値の入力はそのまま使う条件にできます。",
  [["object", "調べる値。型名ではなく実際の値を渡します。"],
   ["classinfo", "認める型。1種類なら int のような型、複数なら (int, float) のような型のタプルを渡します。"]],
  "該当する型か、その型を元に作ったサブクラスの値なら True を返します。値そのものは変えません。",
  ["型名に引用符をつけた isinstance(4, 'int') は TypeError です。",
   "bool は int のサブクラスなので isinstance(True, int) は True です。真偽値を除きたい条件は別に書きます。"],
  "value = '8'\nprint(isinstance(value, (int, float)))\nif isinstance(value, str):\n    value = int(value)\nprint(isinstance(value, int), value + 1)",
  "最初は False。変換して value を入れ替えた後は True 9。");

addBeginnerStandardGuide("builtins.iter",
  "値の並びから、次の要素を1つずつ取り出せる反復子を作ります。for の中で行われる『先頭から順に取り出す』動きを2回だけ手動で追うと、リストとの違いがわかります。",
  [["iterable", "リスト、文字列、range など、順に値を取り出せるもの。"],
   ["callable, sentinel", "2引数の形。引数なしで呼べる関数と終了を表す値を渡します。返った値が終了値と等しいところで、終了値を出さずに反復を終えます。"]],
  "反復子を返します。next() で1個取り出すたび、次に読む位置が進みます。元がリストなら、取り出した値がリストから消えるわけではありません。",
  ["反復子の位置は元へ戻りません。リストを最初から読み直すときは iter(values) をもう一度呼びます。",
   "iter(iterator) は普通その反復子自身を返すので、すでに読んだ位置から再開します。"],
  "values = ['海', '川', '湖']\ncursor = iter(values)\nprint(next(cursor))\nprint(list(cursor))\nprint(values)",
  "海、['川', '湖']、['海', '川', '湖'] の順に表示されます。");

addBeginnerStandardGuide("builtins.next",
  "反復子から次の値を1件だけ取り出します。見出しとデータが続く入力で、1件目だけ先に読む場面などで使えます。",
  [["iterator", "iter(values) などで用意した反復子。リストそのものは直接渡せません。"],
   ["default", "もう値がないときに返す値。省略したまま終端へ進むと StopIteration が発生します。"]],
  "次の要素を返し、反復子の読み取り位置を進めます。次の要素がなければ、指定した default を返します。",
  ["next(values) と next(iter(values)) は区別します。後者を毎回書くと新しいリスト用反復子を作るので、毎回先頭を取得します。",
   "None を既定値に使う場合、入力にも None があると終端と区別できません。区別が必要なら専用の目印 object() を作れます。"],
  "lines = iter(['時刻', '9:00'])\nprint(next(lines))\nprint(next(lines))\nprint(next(lines, '終わり'))",
  "時刻、9:00、終わり が別々の行に表示されます。");

addBeginnerStandardGuide("builtins.reversed",
  "並びの後ろから値を読みたいときに使います。新しい並びを作らず、次に読む場所を最後から先頭へ進めます。",
  [["sequence", "リスト、タプル、文字列、range など、逆順で読む手段を持つもの。通常の反復子を直接渡すことはできません。"]],
  "逆順の反復子が返ります。中身を見るには list() でまとめるか for で1件ずつ取り出します。元のリストは変更しません。",
  ["list.reverse() は元の順序を書き換えて None を返します。reversed(values) と目的が違います。",
   "逆順は大小による並べ替えではありません。例えば [3, 1, 2] の逆順は [2, 1, 3] です。"],
  "values = [3, 1, 2]\nbackwards = list(reversed(values))\nprint(backwards)\nprint(values)",
  "[2, 1, 3] と [3, 1, 2] が順に表示されます。");

addBeginnerStandardGuide("builtins.round",
  "数値を指定した桁へ丸めます。温度の計算結果を小数第1位の値として保存するときなどに使えます。",
  [["number", "丸める数値。float を使うと、内部での近似も丸め結果に影響することがあります。"],
   ["ndigits", "何桁まで残すか。1なら小数第1位、0なら整数の位、-1なら十の位です。省略時は最も近い整数になります。"]],
  "組み込みの数値では、第2引数を省略すると整数を返します。浮動小数点数に ndigits を指定すると通常は float のままです。元の値は変更しません。",
  ["距離がまったく同じ丸め先が2つある場合は偶数側へ丸めます。round(2.5) は2、round(3.5) は4です。",
   "小数の近似のため round(2.675, 2) が 2.67 になる場合があります。表示する桁数だけを揃えるには f'{value:.2f}' のような書式を使います。"],
  "value = 18.76\nprint(round(value, 1))\nprint(round(2.5), round(3.5), round(146, -1))\nprint(value)",
  "18.8、2 4 150、18.76 が別々の行に表示されます。");

addBeginnerStandardGuide("builtins.divmod",
  "割り算の整数の商と余りを、1回で両方求めます。合計秒数を『何分と残り何秒』に分けるときなどに使えます。",
  [["a", "割られる数。例では合計の秒数です。"], ["b", "割る数。1分を60秒として分けるなら60を渡します。0 は指定できません。"]],
  "2要素のタプル (商, 余り) を返します。整数では a // b と a % b に対応します。",
  ["1番目の値は普通の割り算 / の結果ではありません。divmod(125, 60) の商は2です。",
   "負の整数の // は0に近づけるのではなく、負の方向へ丸めます。divmod(-1, 60) は (-1, 59) で、-1 * 60 + 59 は -1 です。"],
  "seconds = 125\nminutes, remaining = divmod(seconds, 60)\nprint(minutes, remaining)\nprint(minutes * 60 + remaining)",
  "1行目は 2 5。組み立て直した2行目は 125 です。");

addBeginnerStandardGuide("builtins.format",
  "数値や文字列を、桁数や余白をそろえた表示用の文字列にします。測定結果を『20.00』のように毎回同じ精度で見せることができます。",
  [["value", "表示したい値。値の型によって使える書式が決まります。"],
   ["format_spec", "表示の指定を書いた文字列。'.2f' は小数点以下2桁の固定小数点表示。'04d' は整数を4桁にし、不足を0で埋めます。省略時は通常の表示です。"]],
  "書式を当てはめた str を返します。表示を変えても、元の数値の計算精度は変わりません。",
  ["format(value, '.2f') の第2引数に '{:.2f}' は書きません。f'{value:.2f}' のコロン以降と同じ '.2f' だけを渡します。",
   "結果に足し算したいときは、表示用の文字列ではなく元の数値を使います。"],
  "value = 1.2\nprint(format(value, '.2f'))\nprint(format(7, '04d'))\nprint(value + 1)",
  "1.20、0007、2.2 が順に表示されます。");

addBeginnerStandardGuide("builtins.repr",
  "値がどのような形で入っているか、人が調べられる文字列にします。改行や余分な空白が問題のとき、普通に print するだけでは見落とす違いを見つけられます。",
  [["object", "中身を調べたい対象。文字列、数値、入れ物などを1つ渡します。"]],
  "調査用の str を返します。対象を変更せず、返った文字列には、例えば引用符や改行を示す記号が含まれることがあります。",
  ["repr() の出力は人が読むための情報です。あらゆる型で Python の式として再利用できるとは限りません。",
   "Unicode の文字を常にエスケープして見たい場合は ascii() も使えます。JSONにしたい場合は json.dumps() を使います。"],
  "line = '海\\n'\nprint(len(line))\nprint(repr(line))",
  "1行目は 2。2行目では引用符の中に「海」と、改行を示す \\n が表示されます。");

addBeginnerStandardGuide("builtins.map",
  "同じ変換を、入力の各要素に順に当てはめます。例えば文字で読んだ観測値を、全部小数に直したいときに使えます。",
  [["function", "各回に使う関数。float のように名前だけを渡します。括弧を付けた float() は、その場で呼んだ結果を渡す別の書き方です。"],
   ["iterable, *iterables", "変換する入力。複数の入力を使う場合は、同じ位置から1要素ずつ取り出して関数へ同時に渡します。"]],
  "必要になったときに変換結果を1つずつ返す反復子です。全結果が欲しいときは list(map(...)) とします。",
  ["変換そのものが始まるのは、for や list() が反復子から値を取り出したときです。不正な入力による例外もその段階で発生します。",
   "複数の入力では通常は一番短いものが終了したところで止まります。長さが一致するかを重視する場合は入力を先に検査します。"],
  "text_values = ['1.5', '2.0']\nvalues = list(map(float, text_values))\nprint(values)\nprint(text_values)",
  "[1.5, 2.0] と ['1.5', '2.0'] が順に表示されます。");

addBeginnerStandardGuide("builtins.filter",
  "要素を順番に調べ、条件が真になった元の値だけを残します。例えば観測値のうち、しきい値以上のものだけを次の集計に渡せます。",
  [["function", "値を1つ受け取り、条件を表す値を返す関数。None を指定すると、値そのものの真偽で条件を決めます。"],
   ["iterable", "調べる値が入っているリストなど。"]],
  "条件を満たす入力要素を1つずつ返す反復子です。条件関数の戻り値を集めたリストにはなりません。",
  ["filter(None, values) は 0 や空文字列も取り除きます。None だけを除くなら value is not None という条件を使います。",
   "条件の実行は値を取り出すときです。filter を変数に代入しただけでは一覧はできません。"],
  "def is_warm(value):\n    return value >= 20\n\nvalues = [18, 20, 23]\nprint(list(filter(is_warm, values)))\nprint(values)",
  "条件を満たす [20, 23] が表示され、元の values は [18, 20, 23] のままです。");

addBeginnerStandardGuide("builtins.hasattr",
  "対象が指定した名前の属性を取得できるか確かめます。例えば、格子データが緯度属性を持つ場合にだけ、それを読む分岐を書けます。",
  [["object", "調べる対象。辞書の場合はキーではなく、辞書オブジェクト自身の属性を調べます。"], ["name", "探す名前を文字列で指定します。"]],
  "属性を取得できれば True、取得時に AttributeError が出れば False を返します。属性の値が None でも取得できれば True です。",
  ["hasattr({}, 'length') は辞書のキーを調べません。キーの存在は 'length' in row と書きます。",
   "属性を取得する処理自体が動くことがあります。呼び出すと処理が走るプロパティでは、副作用にも注意します。"],
  "from types import SimpleNamespace\nsample = SimpleNamespace(depth=None)\nprint(hasattr(sample, 'depth'))\nprint(hasattr(sample, 'latitude'))",
  "depth の値は None でも属性が存在するため True。存在しない latitude は False。");

addBeginnerStandardGuide("builtins.setattr",
  "属性の名前を文字列で指定して、対象に値を設定します。名前が決まっているときは run.depth = 2 の形で書けます。名前を別の値から組み立てたい場合に setattr が役立ちます。",
  [["object", "設定する対象。指定した属性を書き込める値を渡します。"], ["name", "変更または追加する属性の名前を文字列で指定します。"], ["value", "属性として保存する値。"]],
  "戻り値は None です。操作の結果は object の属性に現れます。設定後に getattr() やドット記法で読むと確認できます。",
  ["関数の戻り値を object に代入すると、対象を None で上書きしてしまいます。",
   "属性を追加できない型や読み取り専用属性ではエラーが出ます。辞書のキーを書き換えるには row[name] = value を使います。"],
  "from types import SimpleNamespace\nrun = SimpleNamespace(depth=2)\nstatus = setattr(run, 'depth', 3)\nprint(run.depth, status)",
  "3 None と表示されます。run.depth が更新されます。");

addBeginnerStandardGuide("pathlib.Path.cwd",
  "Pythonが相対パスをたどり始める場所を調べます。'data.csv' という短い名前のファイルが見つからないときに、まず確認する場所です。",
  [["引数なし", "Path.cwd() とだけ書きます。開きたいファイル名はここへ渡さず、後から / でつなぎます。"]],
  "現在の作業フォルダーを表す絶対パスの Path です。この呼び出しで作業フォルダーは変わりません。",
  ["作業フォルダーと Python ファイルが置かれたフォルダーは、起動方法によって一致しないことがあります。",
   "Path('data.csv').absolute() で、相対パスがどの場所を指すか確認できます。ファイルが実際にあるかは exists() などで別に調べます。"],
  "from pathlib import Path\nbase = Path.cwd()\nreport = base / 'data.csv'\nprint(base.is_absolute())\nprint(report.name)",
  "True と data.csv が別々の行に表示されます。");

addBeginnerStandardGuide("pathlib.Path.exists",
  "その場所にパスでたどれる対象があるかを確かめます。入力ファイルを開く前や、出力フォルダーを作った後に、場所の取り違えを調べるのに使えます。",
  [["対象の Path", "path.exists() の path 側で対象を指定します。括弧内にファイル名は渡しません。"],
   ["follow_symlinks", "対応するPythonでは False とすると、リンクが指す先を追わず、リンク自体の存在を調べます。省略時は指す先を追います。"]],
  "対象にたどれれば True。見つからない場合は False です。対象を作ったり、開いたりはしません。",
  ["フォルダーも exists() では True です。通常のファイルが必要なら is_file() を使います。",
   "存在確認後にファイルが消えることもあります。実際に開けることは open() の結果で確かめます。権限エラーの扱いにはPythonの版による違いがあります。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'station.txt'\n    print(path.exists())\n    path.touch()\n    print(path.exists())",
  "作る前は False、touch() で作った後は True。");

addBeginnerStandardGuide("pathlib.Path.is_file",
  "パスが通常のファイルを指しているときにだけ True を返します。フォルダーの中を調べ、読み込み対象にできるファイルだけを選ぶために使えます。",
  [["対象の Path", "file.is_file() の file が調べる対象です。複数の対象を調べるときは for で1件ずつ調べます。"],
   ["follow_symlinks", "対応するPythonでは False とすると、シンボリックリンクを追わずに調べます。既定ではリンクが指す先が通常のファイルかを見ます。"]],
  "True または False を返します。フォルダーや存在しないパスは False です。ファイルの内容を読んだり、変更したりはしません。",
  ["is_file() が True でも、読み取り権限や空き容量まではわかりません。",
   "拡張子 .csv が付いているかは別の条件です。中身が妥当なCSVかどうかは実際に読み込みます。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    base = Path(folder)\n    data = base / 'data.csv'\n    data.touch()\n    print(base.is_file(), data.is_file())",
  "False True と表示されます。");

addBeginnerStandardGuide("pathlib.Path.is_dir",
  "パスがフォルダーを指すか調べます。入力として渡された場所の中に、複数の観測ファイルが入っている前提を確認するときに使えます。",
  [["対象の Path", "folder.is_dir() の folder が調べる場所です。"],
   ["follow_symlinks", "対応するPythonで False を指定すると、シンボリックリンクを追いません。省略時はリンクが指す先を調べます。"]],
  "フォルダーなら True、通常のファイルや存在しない場所なら False。フォルダーの内容一覧は返さず、内容も変更しません。",
  ["名前に拡張子があるかや、末尾に区切り文字があるかでは判定しません。",
   "フォルダーであることと、中身を読み取れることは別です。中身は iterdir() などで調べます。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    base = Path(folder)\n    print(base.is_dir())\n    print((base / 'missing').is_dir())",
  "True、False の順に表示されます。");

addBeginnerStandardGuide("pathlib.Path.iterdir",
  "フォルダーの直下にある各項目のパスを取り出します。分析用の入力フォルダーに何が入っているかを確かめるときに最初に使えます。",
  [["対象の Path", "調べるフォルダーを Path にして folder.iterdir() と呼びます。括弧内に拡張子やパターンは渡しません。"]],
  "直下の項目ごとに Path を1個ずつ得られる反復子です。項目にはフォルダーも含まれます。中身を変更しません。",
  ["順序が保証されないので、毎回同じ名前順で処理するなら sorted(folder.iterdir()) を使います。",
   "子フォルダーの中まで探す処理ではありません。下の階層も探すなら rglob() などを使います。",
   "対象が存在しない、フォルダーでない、権限がない場合は例外が出ます。空のフォルダーなら項目は0件です。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    base = Path(folder)\n    (base / 'west.csv').touch()\n    (base / 'east.csv').touch()\n    for item in sorted(base.iterdir()):\n        print(item.name)",
  "east.csv、west.csv の順に1行ずつ表示されます。");

addBeginnerStandardGuide("pathlib.Path.mkdir",
  "指定した場所にフォルダーを作ります。解析の結果を入れる output フォルダーを、書き込み前に準備したい場合に使います。",
  [["mode", "Unix系で作成時の権限の目安を整数で指定します。最終的な権限は umask などにも依存します。通常は既定のまま使います。"],
   ["parents", "True のときは、足りない手前のフォルダーも作ります。False では手前のフォルダーが必要です。"],
   ["exist_ok", "True にすると、同じ場所にすでにフォルダーがある場合に限り、そのまま成功とします。"]],
  "戻り値は None です。結果はファイルシステムに現れ、path.is_dir() で確かめられます。",
  ["exist_ok=True でも、同名の通常ファイルがある場合はエラーです。",
   "parents=True を指定すると複数段のフォルダーが作られるため、例では一時フォルダーの中に作ります。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    output = Path(folder) / 'analysis' / 'figures'\n    result = output.mkdir(parents=True, exist_ok=True)\n    print(output.is_dir(), result)",
  "True None と表示されます。");

addBeginnerStandardGuide("pathlib.Path.read_text",
  "テキストファイルを開き、全内容を1つの文字列として読み、閉じるところまで行います。短い設定ファイルや見本データを、少ない行で読むときに便利です。",
  [["encoding", "何の文字コードで書かれたファイルか。新しく作る日本語ファイルなら 'utf-8' など、書き込み時と同じ指定をします。"],
   ["errors", "文字コードで読めないデータに出会ったときの設定。通常はエラーで気づける既定のまま使います。"],
   ["newline", "対応するPythonで改行変換を指定します。例えば空文字列を指定すると、読み取り時に元の改行表記を保持できます。"]],
  "改行も含んだ str を返し、ファイルは閉じられます。元のファイルは変更しません。",
  ["ファイルがない場合は FileNotFoundError です。場所がわからなければ Path.cwd() と、読みたい Path を print して確認します。",
   "非常に大きいファイルでは、with path.open(...) as file: と開いて for で1行ずつ読むほうが、一度に使うメモリを抑えられます。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'station.txt'\n    path.write_text('海\\n川\\n', encoding='utf-8')\n    text = path.read_text(encoding='utf-8')\n    print(text.splitlines())",
  "['海', '川'] と表示されます。splitlines() が区切りの改行を取り除いて行ごとに分けます。");

addBeginnerStandardGuide("pathlib.Path.write_text",
  "文字列を指定のパスにテキストとして書いて、閉じるところまで行います。短いメモや設定値の保存に使います。",
  [["data", "書きたい str。数値や辞書を書きたい場合は、文字列または適した形式に変換してから渡します。"],
   ["encoding", "文字列とバイトの対応を決める文字コード。読む側にも同じ指定を使います。"],
   ["errors / newline", "エンコードできない文字や改行をどう扱うかの設定です。特に条件がなければ既定で構いません。"]],
  "書いた文字数を整数で返します。ファイルがなければ作り、既にあれば内容を新しい文字列で置き換えます。",
  ["追記用ではありません。末尾に足したいときは with path.open('a', encoding='utf-8') as file: と開き、file.write() します。",
   "書き込み先の手前のフォルダーは自動では作られません。先に path.parent.mkdir(parents=True, exist_ok=True) などで準備できます。",
   "返る数は文字数です。UTF-8で何バイト使ったかは別です。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'title.txt'\n    path.write_text('古い内容', encoding='utf-8')\n    count = path.write_text('海', encoding='utf-8')\n    print(count, path.read_text(encoding='utf-8'))\n    print(len(path.read_bytes()))",
  "1 海 が表示され、2行目は UTF-8 のバイト数 3 です。");

addBeginnerStandardGuide("pathlib.Path.read_bytes",
  "ファイルを文字に変換せず、バイトの並びとして全て読みます。バイナリファイルの先頭数バイトや、どんな文字コードで書かれたかの手がかりを調べるときに使えます。",
  [["引数なし", "読みたいファイルのパスを path に入れ、path.read_bytes() と呼びます。文字コードは指定しません。"]],
  "ファイルの生データを bytes として返し、ファイルを閉じます。データの書き換えは行いません。",
  ["返った値が bytes なので、そのまま文字列の区切りで split() することはできません。文字コードがわかっているなら decode() で str にできます。",
   "内容全体をメモリへ載せるため、大きなバイナリから先頭だけ読むなら with path.open('rb') as file: と開き、file.read(必要なバイト数) を使います。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'demo.bin'\n    path.write_bytes(bytes([65, 0, 66]))\n    raw = path.read_bytes()\n    print(list(raw))",
  "[65, 0, 66] と表示されます。");

addBeginnerStandardGuide("pathlib.Path.write_bytes",
  "既にバイト列になっているデータを、文字コード変換をせずに丸ごとファイルへ書きます。バイナリ形式の小さな出力に使えます。",
  [["data", "書き込む bytes、bytearray などのバイト列。文字列は直接渡さず、必要なら '海'.encode('utf-8') でバイトに変換します。"]],
  "書いたバイト数を返し、ファイルを閉じます。ファイルがなければ作り、既にあれば内容を置き換えます。",
  ["書き込む列が空でもファイルを開くため、既存の内容は失われます。例では一時フォルダーにだけ書き込みます。",
   "値を表す文字列 '65' と、バイト値65は別です。前者をUTF-8にすると文字 '6' と '5' の2バイトになります。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'demo.bin'\n    count = path.write_bytes(bytes([65, 66]))\n    print(count, path.read_bytes())",
  "2 b'AB' と表示されます。");

addBeginnerStandardGuide("pathlib.PurePath.with_suffix",
  "パスの最後の名前に付いている拡張子を別のものに置き換えたパスを作ります。入力 station.csv に対応する出力名 station.json を作りたいときに使えます。Path でも同じメソッドを呼べます。",
  [["suffix", "新しい拡張子を '.json' のように先頭のドット付きで渡します。空文字列 '' は最後の拡張子を除きます。"]],
  "新しい Path を返します。元の Path の名前も、実際のファイル名も変更しません。",
  ["file.tar.gz の最後の拡張子は .gz です。with_suffix('.zip') の結果は file.tar.zip。すべての拡張子を変えたい場合とは区別します。",
   "実際にファイルを移動・改名する処理ではありません。例では文字列から新しいパスを組み立てるだけなのでファイルは不要です。"],
  "from pathlib import Path\nsource = Path('data') / 'station.csv'\noutput = source.with_suffix('.json')\nprint(source.name, output.name)",
  "station.csv station.json と表示されます。");

addBeginnerStandardGuide("pathlib.Path.resolve",
  "相対パスを絶対パスにし、途中にある '..' やシンボリックリンクをたどって整理します。異なる書き方のパスが、実際には同じ場所へ向かっているか調べるときに使えます。",
  [["strict", "True では途中のパスや最終位置が解決できなければ例外にします。False では、解決できる部分までたどり、見つからない残りは付けたまま返します。"]],
  "解決した新しい Path を返します。元の Path や作業フォルダー、ファイルの内容は変更しません。",
  ["strict=False で絶対パスが返ってきても、その場所にファイルが実在するとは限りません。",
   "Path.absolute() は絶対パスにする目的で使います。リンクをたどって実際の位置を確認したい場合は resolve() の役割です。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    base = Path(folder)\n    (base / 'raw').mkdir()\n    path = base / 'raw' / '..' / 'summary.txt'\n    result = path.resolve(strict=False)\n    print(result.parent == base.resolve())\n    print(result.name)",
  "True と summary.txt が表示されます。表示のために summary.txt を作ることはありません。");

addBeginnerStandardGuide("json.dumps",
  "Pythonの辞書やリストを、JSON形式の文字列へ変換します。まず文字列として中身を確認したい場合や、次の処理に文字列で渡す場合に使います。",
  [["obj", "変換したい値。辞書、リスト、文字列、数値、真偽値、None と、それらの組み合わせが基本です。"],
   ["ensure_ascii", "True の既定値では日本語などが Unicode エスケープ表記になります。False なら文字列の中に日本語をそのまま残します。"],
   ["indent / separators", "indent=2 なら入れ子を2文字ずつ字下げして表示します。separators はカンマとコロンの表記を変える2要素の組です。"],
   ["sort_keys / skipkeys", "sort_keys=True で辞書のキーを並べ替えます。skipkeys=True はJSON用に扱えない種類のキーを飛ばすので、欠落を見つける目的では既定の False が向いています。"],
   ["allow_nan", "False にすると NaN や無限大を見つけたときに ValueError にします。標準的なJSONを渡したいときに便利です。"],
   ["default / cls", "そのままJSON化できない値の変換方法を補います。default には値を1つ受け取る関数、cls にはカスタム JSONEncoder クラスを渡せます。"]],
  "JSONを含む str が返ります。元の辞書は変更されず、ファイルも作りません。",
  ["末尾の s は文字列を使う形を表します。既に開いているファイルへ直接書くなら json.dump(obj, file) を使います。",
   "JSONのオブジェクトのキーは文字列です。Pythonの辞書に整数キーがあった場合、読み戻したキーを元の整数と同じものとして扱うことはできません。"],
  "import json\nentry = {'地点': '海', '水温': 21.5, '有効': True}\ntext = json.dumps(entry, ensure_ascii=False, indent=2, allow_nan=False)\nprint(text)\nprint(type(text).__name__, entry['有効'])",
  "日本語を含む字下げ済みのJSONが表示され、最後の行に str True と表示されます。Pythonの True はJSONの中では true です。");

addBeginnerStandardGuide("json.dump",
  "Pythonの値をJSON形式に変換し、開いている書き込み先へ送ります。格子幅などの設定を別の実行で読み直せる形に保存できます。",
  [["obj", "保存する値。例では幅と奥行きを持つ辞書です。"],
   ["fp", "str を受け取る write() を持つ書き込み先。テキストモードで開いたファイルの変数を渡します。"],
   ["indent / ensure_ascii", "indent=2 で字下げを付け、ensure_ascii=False で日本語をそのまま書きます。文字コードはファイルを開くときに指定します。"],
   ["allow_nan / default / cls", "非有限の数値を許すか、未対応型をどう変換するかを設定します。ほかのJSON変換設定は dumps() と共通です。"]],
  "戻り値は None です。JSONは fp に書き込まれます。ファイルの閉じ方は呼び出し元が決めます。",
  ["fp にファイル名の文字列を渡しても開いてくれません。with path.open('w', encoding='utf-8') as file: で自分で開きます。",
   "同じファイルへ続けて dump() すると、複数のJSONが区切りなく連結されます。1つの文書に複数件を入れるなら、先にリストへまとめて1回で書きます。"],
  "import json\nfrom io import StringIO\n\nwith StringIO() as file:\n    status = json.dump({'幅': 3, '奥行き': 2}, file, ensure_ascii=False)\n    print(file.getvalue())\n    print(status)",
  "日本語のキーを含むJSONと None が表示されます。この例ではディスクの代わりにメモリ上のテキストに書きます。");

addBeginnerStandardGuide("json.loads",
  "JSON文字列をPythonの辞書やリストなどへ戻します。通信や設定ファイルから受け取った文字を、その後の計算や条件分岐に使うときの入り口です。",
  [["s", "JSON文書を含む str、bytes、bytearray。ファイルオブジェクトを渡す場合は json.load() を使います。"],
   ["parse_float / parse_int / parse_constant", "数値や非標準の NaN などを別の方法で解釈したいときに、数値表記の文字列を受け取る関数を渡します。"],
   ["object_hook / object_pairs_hook", "JSONオブジェクトが読まれるたびに結果を変換する関数です。前者は辞書、後者は出現順の (キー, 値) の並びを受け取ります。両方があれば後者が優先です。"],
   ["cls", "通常と異なる読み取り処理が必要なときの JSONDecoder クラス。普通の変換では指定しません。"]],
  "オブジェクトは dict、配列は list、true/false は bool、null は None に戻ります。入力文書自体は変わりません。",
  ["Python式を読む関数ではありません。JSONのキーや文字列はダブルクォートで囲みます。たとえば文字列 \"{'x': 1}\" は JSONDecodeError です。",
   "同じキーが重なった場合、既定の辞書変換では最後の値が残ります。重複を検出する場合は object_pairs_hook で組を確認します。"],
  "import json\nfrom decimal import Decimal\n\ntext = '{\"temperature\": 18.6, \"valid\": true}'\nrecord = json.loads(text, parse_float=Decimal)\nprint(type(record['temperature']).__name__, record['valid'])\nprint(record['temperature'] + Decimal('0.1'))",
  "Decimal True と 18.7 が順に表示されます。");

addBeginnerStandardGuide("json.load",
  "開いたファイルからJSONを読み、Pythonの値に変えます。設定ファイルに書かれた値を変数へ入れて、処理の切り替えに使うときに役立ちます。",
  [["fp", "read() を持つ入力。with で開いたファイルの変数を渡します。手元にあるものが文字列なら loads() です。"],
   ["parse_float / parse_int / parse_constant", "JSONの数値・定数を独自の値へ変換するときの関数です。loads() と同じ指定が使えます。"],
   ["object_hook / object_pairs_hook / cls", "辞書へ戻す途中の処理やデコーダーを変えるための設定です。普通の読み込みでは設定不要です。"]],
  "JSONに対応する dict、list、数値などを返します。入力は読み取られますが、load() 自身はファイルを閉じません。",
  ["json.load('settings.json') のように名前を直接渡すのではなく、先に open() します。",
   "ファイルが存在しない場合のエラーは open() で出ます。ファイルを開けた後、内容がJSONの規則に合わなければ JSONDecodeError が出ます。"],
  "import json\nfrom io import StringIO\n\nwith StringIO('{\"width\": 3, \"depth\": 2}') as file:\n    settings = json.load(file)\n    print(settings['width'] * settings['depth'])",
  "3 × 2 の結果 6 が表示されます。StringIO は例の中だけで使うテキストファイル代わりです。");

addBeginnerStandardGuide("json.JSONDecodeError",
  "JSONとして読めない内容があるときに発生する例外です。どの位置で読み取りが止まったかを表示すると、誤りのある入力を修正しやすくなります。",
  [["msg", "内部で例外を作る側が渡す、何が読めなかったかの短い説明。except で受け取った例外の .msg でも確認できます。"],
   ["doc", "読み込もうとした文書の全文。ログへそのまま書くと機密情報まで表示する可能性があります。"],
   ["pos", "問題が見つかった文書内の位置。最初を0として数えます。.lineno と .colno は1から始まる行番号と列番号です。"]],
  "通常は自分で作るのではなく、json.load/loads が発生させた例外を except json.JSONDecodeError as error: で受け取ります。ValueError の一種です。",
  ["読み取りが止まった場所と、本当の入力ミスが起きた場所が同じとは限りません。たとえば閉じ括弧の前で気付いても、前の行のカンマを見直す必要があることがあります。",
   "FileNotFoundError と区別すると、ファイルの場所が悪いのか内容が悪いのかを伝えられます。"],
  "import json\n\ntry:\n    json.loads('{\"depth\": }')\nexcept json.JSONDecodeError as error:\n    print(type(error).__name__)\n    print(error.lineno, error.colno)",
  "JSONDecodeError が表示され、次の行に値がない場所を示す 1 11 が表示されます。");

addBeginnerStandardGuide("csv.reader",
  "区切り文字付きの入力を、1レコードずつ取り出します。ダブルクォートで囲まれた中のカンマを区切りと区別できるため、単純な split(',') では読めない入力も扱えます。",
  [["csvfile", "文字列の行を順に返すファイルや反復可能オブジェクト。実ファイルは open(..., newline='', encoding=...) でテキストモードにします。"],
   ["dialect", "区切り、引用符などの規則をまとめた名前や Dialect オブジェクトです。省略時は excel です。"],
   ["delimiter / quotechar / quoting", "何で列を区切るか、何で値を囲むか、引用をどう扱うかを細かく指定します。"],
   ["escapechar / doublequote / skipinitialspace / strict", "特殊文字を逃がす方法、引用符を二重で読むか、区切り直後の空白を飛ばすか、不正な入力をエラーにするかを調整します。"]],
  "反復子が返ります。通常、1レコードは文字列のリストです。for や next() で読むと先へ進みます。",
  ["既定では数値らしい列も文字列です。計算する列だけ float(value) などで明示的に変換します。",
   "引用符で囲んだフィールドには改行が入り得ます。その場合、reader.line_num が示す入力行数とレコード数は異なります。"],
  "import csv\nfrom io import StringIO\n\nwith StringIO('name;temp\\n\"Ocean; North\";18.5\\n') as file:\n    rows = csv.reader(file, delimiter=';')\n    print(next(rows))\n    name, text = next(rows)\n    print(name, float(text) + 1)",
  "1行目は ['name', 'temp']。2行目は Ocean; North 19.5。名前に含まれるセミコロンは残ります。");

addBeginnerStandardGuide("csv.writer",
  "値を1行ずつ、読み直せる区切り付きテキストとして書きます。値の中に区切り文字が混ざるとき、必要な引用符を出力する処理も任せられます。",
  [["csvfile", "write() があるテキスト出力先。実ファイルは open(..., 'w', newline='', encoding=...) などで開きます。"],
   ["dialect", "区切りや引用などの規則をまとめた設定です。既定値は excel です。"],
   ["delimiter / quotechar / quoting / lineterminator", "列の区切り、引用文字、引用を付ける条件、および1レコードの終端を指定します。"],
   ["escapechar / doublequote", "区切り文字などを値として書くときのエスケープや、引用符を二重にして表すかの設定です。"]],
  "writer オブジェクトを返します。writer.writerow(row) で1レコード、writer.writerows(rows) で複数を書きます。writer を作っただけでは何も書かれません。",
  ["CSVの各列は文字の表現になります。None は通常空のフィールドに変換されるため、空文字列と区別して読み戻したいなら別の表現を決めます。",
   "writer.writerow('sea') は入力文字列を1文字ずつ取り出すため、1列にするなら writer.writerow(['sea']) とします。"],
  "import csv\nfrom io import StringIO\n\nwith StringIO() as file:\n    writer = csv.writer(file, lineterminator='\\n')\n    writer.writerow(['地点', '水温'])\n    writer.writerow(['湾,北', 20])\n    print(file.getvalue(), end='')",
  "地点,水温 の次に \"湾,北\",20 が表示されます。名前のカンマを区切りと誤解しないよう引用符が付きます。");

addBeginnerStandardGuide("csv.DictReader",
  "CSVの列を番号ではなく列名で読めるようにします。たとえば row['depth'] のように読めるので、列の並びが変わっても意味の取り違えを減らせます。",
  [["f", "テキストファイルや、文字列の行を順に返す入力。実ファイルは newline='' で開きます。"],
   ["fieldnames", "各列に対応する名前。省略すると最初のレコードを見出しとして使い、そのレコードはデータに含めません。指定すると最初のレコードからデータです。"],
   ["restkey / restval", "見出しより値が多い場合、余分な値を restkey の下にリストで保存します。値が足りない場合、欠けた列には restval が入ります。"],
   ["dialect / **kwds", "csv.reader と同じ区切りや引用の設定を渡せます。例えばタブ区切りでは delimiter='\\t' とします。"]],
  "1レコードごとに、列名をキーとする dict を返す反復子です。通常、読み取った列の値は文字列です。",
  ["fieldnames を自分で渡した場合、入力にも見出しが付いているとその見出しまでデータとして読みます。入力に見出しがあるか先に確認します。",
   "空のフィールド '' と、列自体が足りないために入った restval は違います。欠損を扱うときにこの区別が役立ちます。"],
  "import csv\nfrom io import StringIO\n\ntext = 'station,depth\\nA,2,extra\\nB\\n'\nwith StringIO(text) as file:\n    rows = csv.DictReader(file, restkey='extra', restval='missing')\n    first, second = list(rows)\n    print(first['depth'], first['extra'])\n    print(second['depth'])",
  "2 ['extra'] と missing が順に表示されます。第一行の depth は文字列です。");

addBeginnerStandardGuide("csv.DictWriter",
  "キーで列名を持つ辞書をCSVに書きます。行ごとに辞書のキーを入れた順番が違っても、指定した列順で出力します。",
  [["f", "テキストを書き込める出力。実際のCSVファイルでは newline='' を付けて開きます。"],
   ["fieldnames", "出力する列名を並べた必須の引数です。この順序がCSVの列の順序になります。"],
   ["restval", "fieldnames にある列が入力の辞書にないときに書く値。既定は空欄です。"],
   ["extrasaction", "fieldnames にないキーが来たときの設定。'raise' はエラーにし、'ignore' は余分なキーを捨てます。"],
   ["dialect / **kwds", "区切り、引用、改行の形を csv.writer と同様に指定できます。"]],
  "DictWriter オブジェクトを返します。writer.writeheader() で見出し、writer.writerow(record) でデータをファイルに書きます。",
  ["DictWriter を作っただけでは見出しは出ません。ヘッダーが必要なら最初に writeheader() を明示します。",
   "extrasaction='ignore' では入力の列が消えることがあります。列名のタイプミスに気づきたい段階では既定の 'raise' が便利です。"],
  "import csv\nfrom io import StringIO\n\nwith StringIO() as file:\n    writer = csv.DictWriter(file, fieldnames=['station', 'depth'], restval='NA', lineterminator='\\n')\n    writer.writeheader()\n    writer.writerow({'depth': 3, 'station': 'A'})\n    writer.writerow({'station': 'B'})\n    print(file.getvalue(), end='')",
  "station,depth の次に A,3 と B,NA が表示されます。");

addBeginnerStandardGuide("csv.DictWriter.writeheader",
  "DictWriterを作るときに指定した列名を、1行のCSVとして出力します。データを書き始める前に一度呼ぶと、読む側が列名を利用できます。",
  [["引数なし", "writer.writeheader() と呼びます。列名を渡す場所は csv.DictWriter(..., fieldnames=...) のほうです。"]],
  "基礎となる writer.writerow() の書き込み結果を返します。実際の効果は、出力先に見出し行が追加されることです。",
  ["writeheader() は今の出力位置に書きます。既にデータを出力したあとに呼ぶと、最初へ戻るのではなく途中に見出しが入ります。",
   "同じファイルへ追記するときは、既に見出しがあるか先に判断します。"],
  "import csv\nfrom io import StringIO\n\nwith StringIO() as file:\n    writer = csv.DictWriter(file, fieldnames=['x', 'y'], lineterminator='\\n')\n    writer.writeheader()\n    print(file.getvalue(), end='')",
  "x,y の見出し1行が表示されます。");

addBeginnerStandardGuide("csv.Sniffer.sniff",
  "サンプルの文字を見て、カンマ区切りかセミコロン区切りかなどを推定します。複数の規則で届く入力を受け取るときの補助です。",
  [["sample", "CSVの冒頭など、複数レコードを含むサンプル文字列。実際の入力に近い行を選ぶと判断の材料が増えます。"],
   ["delimiters", "推定の候補とする区切り文字を連ねた文字列。',;' ならその2種類に限定します。"]],
  "推定した規則を持つ Dialect を返します。推定できない場合は csv.Error が発生することがあります。",
  ["推定結果が実際の入出力ルールと合う保証はありません。形式が決まっている場合は delimiter を明示できます。",
   "ファイルから sample を読んだあとに、その同じファイルを先頭からパースするなら file.seek(0) で位置を戻します。"],
  "import csv\nfrom io import StringIO\n\ntext = 'x;y\\n1;2\\n3;4\\n'\ndialect = csv.Sniffer().sniff(text, delimiters=',;')\nprint(dialect.delimiter)\nprint(list(csv.reader(StringIO(text), dialect=dialect)))",
  "; に続いて [['x', 'y'], ['1', '2'], ['3', '4']] が表示されます。");

addBeginnerStandardGuide("contextlib.ExitStack",
  "複数の後片付けをまとめ、with を抜けるときに登録と逆の順序で進めます。処理中に読むファイルの数が決まるなど、with をいくつ書けばいいか前もってわからないときに便利です。",
  [["コンストラクター", "ExitStack() は引数を取らず、空の管理用オブジェクトを作ります。"],
   ["enter_context(cm)", "通常 with に渡す値を登録し、with の as に当たる値を受け取ります。"],
   ["callback(function, ...)", "with を抜けるときに呼ぶ普通の後片付け関数を登録します。"]],
  "ExitStack オブジェクトを返します。通常は with ExitStack() as stack: と使い、stack を経由してリソースを登録します。",
  ["ExitStack() を作っただけでは、既に開いたファイルは登録されません。開閉を任せたいものは enter_context() などへ渡します。",
   "with のブロックから出た後は登録したファイルが閉じています。閉じたファイルへ読み書きはできません。",
   "あとに登録した後片付けが先に行われます。互いに依存する後片付けを登録するときは、この順序が重要です。"],
  "from contextlib import ExitStack\nfrom io import StringIO\n\nwith ExitStack() as stack:\n    files = [stack.enter_context(StringIO(text)) for text in ['A', 'B']]\n    print([file.read() for file in files])\nprint([file.closed for file in files])",
  "['A', 'B'] の後に [True, True] が表示されます。両方の入力は with の終わりで閉じられています。");

addBeginnerStandardGuide("contextlib.ExitStack.enter_context",
  "with に渡せるオブジェクトを、既存の ExitStack に1件追加します。ブロックの中で開くファイルを順番に決める場合に使えます。",
  [["cm", "コンテキストマネージャー。通常は with cm as value: と書ける値です。例では StringIO で作ったメモリ上のテキストファイルを渡します。"]],
  "通常の with で as の右に入る値を返します。同時に、stack が終了したときの後片付けが登録されます。",
  ["渡した値が with に対応していない場合はエラーになります。例えばファイル名の文字列ではなく、実際に開く処理が返したオブジェクトを渡します。",
   "途中のリソースの開始に失敗しても、with ExitStack() の中で先に正常に登録したリソースは後片付けの対象になります。"],
  "from contextlib import ExitStack\nfrom io import StringIO\n\nwith ExitStack() as stack:\n    file = stack.enter_context(StringIO('station-A'))\n    print(file.read())\nprint(file.closed)",
  "station-A の後に True と表示されます。");

addBeginnerStandardGuide("contextlib.ExitStack.callback",
  "with が終わるときに呼ぶ後片付けの関数を登録します。開いたリソースの開始と終了が普通の関数で提供されている場合にも使えます。",
  [["callback", "後から呼んでほしい関数。関数を登録するため、通常は括弧を付けずに渡します。"],
   ["*args / **kwds", "後片付け関数を実際に呼ぶときの位置引数やキーワード引数です。"]],
  "渡したコールバック関数自体を返します。登録時に呼び出されるわけではありません。終了時の処理は最後に登録した関数から実行されます。",
  ["stack.callback(cleanup()) と書くと登録前に cleanup() を実行してしまいます。stack.callback(cleanup) とします。",
   "callback に登録した関数には例外の情報が渡されず、戻り値で処理中の例外を消すこともできません。"],
  "from contextlib import ExitStack\n\norder = []\nwith ExitStack() as stack:\n    stack.callback(order.append, 'first')\n    stack.callback(order.append, 'second')\n    print(order)\nprint(order)",
  "with の中は []。外へ出ると ['second', 'first'] です。");

addBeginnerStandardGuide("contextlib.ExitStack.close",
  "現在 stack に登録されている後片付けを、with の終わりを待たずにその場で実行します。",
  [["引数なし", "stack.close() と呼びます。個々のリソース名を指定する場所ではありません。"]],
  "後片付けを登録順の逆で行い、戻り値は None です。処理済みの後片付けは stack から取り除かれます。",
  ["close() を明示的に呼んだあと、登録したファイルを使おうとすると閉じています。",
   "普通は with ExitStack() に終了を任せます。close() では処理中の例外情報を後片付けに伝えないため、with の例外付き終了と同じ扱いにはなりません。"],
  "from contextlib import ExitStack\nfrom io import StringIO\n\nstack = ExitStack()\nfile = stack.enter_context(StringIO('A'))\nprint(file.closed)\nstack.close()\nprint(file.closed)",
  "False と True が順に表示されます。");

addBeginnerStandardGuide("contextlib.ExitStack.pop_all",
  "今まで登録した後片付けの責任を、別の ExitStack へ引き渡します。準備が全部成功した場合だけ、開いたファイルの管理を次の処理に移したいときに使えます。",
  [["引数なし", "元の stack に対して stack.pop_all() と呼びます。移し先は新しく作られます。"]],
  "登録が移った新しい ExitStack を返します。この呼び出しで後片付けは実行されず、元の stack は空になります。",
  ["返った stack を放置すると後片付けが行われません。with に渡すか、手元で close() します。",
   "元の stack を閉じても、移した処理には影響しません。"],
  "from contextlib import ExitStack\nfrom io import StringIO\n\nwith ExitStack() as original:\n    file = original.enter_context(StringIO('A'))\n    transferred = original.pop_all()\nwith transferred:\n    print(file.read(), file.closed)\nprint(file.closed)",
  "A False と True が順に表示されます。元の with から出てもファイルは開いたままです。");

addBeginnerStandardGuide("contextlib.ExitStack.push",
  "with の開始処理は行わず、終了処理だけを登録します。すでに自分で準備したリソースの終了を引き受けさせたい場合に使います。",
  [["exit", "__exit__ を持つコンテキストマネージャー、または例外の型・値・トレースバックの3引数を受け取る終了関数を渡します。"]],
  "渡した値を返します。後片付けが登録されますが __enter__ は呼びません。終了関数は条件に応じて例外を処理済みにできます。",
  ["単に引数付きの普通の関数を終了時に呼びたいだけなら callback() が使いやすくなります。",
   "with に渡すオブジェクトを今から開始し、as に当たる値を受け取る場合は enter_context() を使います。"],
  "from contextlib import ExitStack\n\nwith ExitStack() as stack:\n    def report(exc_type, exc, traceback):\n        print('終了', exc_type is None)\n\n    stack.push(report)\n    print('処理中')",
  "処理中 の後に 終了 True が表示されます。例外がないので exc_type は None です。");

addBeginnerStandardGuide("contextlib.nullcontext",
  "with が必要な処理と、既に用意された値をそのまま使う処理を、同じ書き方で扱えるようにします。nullcontext の場合は開始・終了のための特別な仕事をしません。",
  [["enter_result", "with の as で受け取る値。省略した場合は None です。"]],
  "何も開始せずに enter_result を渡すコンテキストマネージャーです。with を抜けても渡したファイルを閉じたり、例外を消したりはしません。",
  ["nullcontext(file) と open(...) で作ったファイルには、with の終了時に閉じるかに違いがあります。",
   "借りたファイルの使用権だけを使い、閉じる責任を元の持ち主に残す、という設計で使えます。"],
  "from contextlib import nullcontext\nfrom io import StringIO\n\nwith StringIO('A') as original:\n    with nullcontext(original) as borrowed:\n        print(borrowed.read())\n    print(original.closed)\nprint(original.closed)",
  "A、False、True が順に表示されます。内側の with は借りたファイルを閉じません。");

addBeginnerStandardGuide("sys.argv",
  "Pythonプログラムを起動するときに渡された追加情報を、文字列のリストとして読み取ります。例えばターミナルで python report.py station.csv と実行した情報から、読むファイルを選べます。",
  [["属性として読む", "import sys のあとに sys.argv と書きます。関数のような括弧は不要です。"],
   ["argv[0] / argv[1:]", "通常は最初にプログラム側の名前が入ります。その後ろの部分が利用者から渡された引数です。起動方法によって先頭の値は異なります。"]],
  "文字列のリストです。例えば数字 100 を渡しても、読み取った値は文字列 '100' のため、計算するなら int() などで変換します。",
  ["sys.argv[1] を読む前に len(sys.argv) を確認すると、引数がないときの IndexError を避けられます。",
   "ブラウザ内で実行する場合は実際の起動引数を自由に指定できない場合があります。例では仮のリストで扱い方を練習します。"],
  "simulated_argv = ['report.py', 'station.csv', '3']\nprogram, filename, count_text = simulated_argv\ncount = int(count_text)\nprint(filename, count + 1)",
  "station.csv 4 と表示されます。3 は文字列で受け取り、整数に直して計算しています。");

addBeginnerStandardGuide("sys.version_info",
  "実行中のPythonの版を数値で調べます。使いたい書き方が特定の版から利用できる場合に、プログラム内で条件を分けられます。",
  [["属性として読む", "import sys のあとに sys.version_info と書きます。括弧は不要です。"],
   ["major / minor / micro", "メジャー、マイナー、修正版の数値を属性で読めます。例えば Python 3.12.2 なら順に 3、12、2 です。"]],
  "版番号などをまとめたタプルのような値を返します。先頭2つを [:2] で取得して (3, 10) などと数値比較できます。",
  ["文字列で版を比較すると、たとえば '3.10' と '3.9' の大小を取り違えることがあります。",
   "Pythonの版しか調べません。NumPyなど追加ライブラリの版は、そのライブラリの情報を別に調べます。"],
  "import sys\nmajor, minor = sys.version_info[:2]\nprint(major, minor)\nprint((major, minor) >= (3, 10))",
  "現在使っているPythonのメジャー版・マイナー版と、3.10以降かどうかが表示されます。");

addBeginnerStandardGuide("sys.path",
  "import がモジュールを探す場所の一覧を調べます。自分の補助ファイルが見つからないとき、Pythonがどのフォルダーを候補にしているかを確認できます。",
  [["属性として読む", "import sys のあとに sys.path と書きます。関数の引数はありません。"],
   ["先頭と順序", "一部の起動方法では先頭にスクリプトの場所や、現在のフォルダーを意味する空文字列が入ります。既にロード済みのモジュールなどでは検索の挙動が異なります。"]],
  "検索候補を持つリストです。読むだけでは現在のフォルダーは変わりません。変更は後続の import に影響するため、例では表示だけ行います。",
  ["実際にどこから読み込んだかは、可能なら読み込んだモジュールの __file__ も確認します。",
   "sys.path へ手当たり次第にフォルダーを追加すると、意図しない同名モジュールが選ばれることがあります。目的と検索順を確かめます。"],
  "import sys\nprint(type(sys.path).__name__)\nfor directory in sys.path[:2]:\n    print(repr(directory))",
  "list と、先頭側の検索候補が表示されます。実際のパスは使っている環境で変わります。");

addBeginnerStandardGuide("sys.getsizeof",
  "あるPythonオブジェクトの直接の大きさを調べます。大きな入れ物がどれくらいの管理領域を使うか比較する手がかりになります。",
  [["object", "大きさを調べる値。たとえば空リストと要素入りリストを個別に渡せます。"],
   ["default", "対象の大きさを取得できなかったときに返す値。省略して取得に失敗すると TypeError の場合があります。"]],
  "通常、そのオブジェクト本体のバイト数を整数で返します。オブジェクトそのものは変更しません。",
  ["リストの場合、要素を参照するための領域は含まれますが、参照先の文字列や数値の実体を全部足すわけではありません。",
   "表示される数値はPythonの実装や環境に依存します。保存ファイルのサイズや、プログラム全体のメモリ量とは別です。"],
  "import sys\nsample = ['station-A', 'station-B']\nprint(isinstance(sys.getsizeof(sample), int))\nprint(sys.getsizeof(sample) > 0)",
  "一般的なPythonでは True と True が表示されます。実際のバイト数には環境差があります。");

addBeginnerStandardGuide("sys.exit",
  "Pythonプログラムに終了を指示します。必要な入力が揃わない場合に、エラーを無視して先へ進まないように使います。",
  [["arg", "終了を表す値。省略または None は通常の終了、整数は終了コードです。文字列などの値は未処理なら通常エラー側へ表示され、失敗扱いになります。"]],
  "呼び出し元へ値を返す代わりに SystemExit を発生させます。通常はそれがプログラムの終了につながります。",
  ["関数からだけ戻りたい場合は return が適切です。sys.exit() はより外側のプログラム全体へ終了を伝えます。",
   "終了までに finally などの後片付けが行われます。例では SystemExit を捕まえて、ブラウザを含む練習環境でもコードを続行できるようにしています。"],
  "import sys\n\ntry:\n    sys.exit(2)\nexcept SystemExit as error:\n    print('終了コード', error.code)\nprint('練習を続けます')",
  "終了コード 2 と 練習を続けます が順に表示されます。");

addBeginnerStandardGuide("builtins.ValueError",
  "値の種類は受け付けられるものの、値の中身が条件に合わないときの例外です。たとえば int() に文字列を渡せても、'未計測' を整数としては読めません。",
  [["メッセージ", "自分の関数から raise ValueError('深さは0以上です') のように発生させるとき、不正な条件を説明する文字列を渡せます。受け取るだけの場合はコンストラクターを呼びません。"]],
  "ValueError(...) は例外オブジェクトを作ります。raise と組み合わせるとその場所の処理を止め、対応する except へ移ります。",
  ["入力の中身の問題を直すか、許容する値を事前に検査します。例外を一律に無視すると、数値がないのに集計を続けることがあります。",
   "同じ変換でも int(None) は型が受け付けられないため TypeError です。発生した例外の種類を確認します。"],
  "text = '未計測'\ntry:\n    number = int(text)\nexcept ValueError:\n    print('整数に変換できません:', text)",
  "整数に変換できません: 未計測 と表示されます。number への代入は成功していません。");

addBeginnerStandardGuide("builtins.TypeError",
  "操作で使えない種類の値を渡したり、引数の数が合わなかったりしたときの例外です。エラー文から、どの値が整数で、どの値が文字列かを調べます。",
  [["メッセージ", "自分の関数で不適切な型を検出した場合は raise TypeError('数値を渡してください') のように理由を指定できます。"]],
  "TypeError(...) は例外オブジェクトを返します。計算や関数呼び出しで起きた TypeError は except TypeError: で扱えます。",
  ["文字列と整数を足して失敗した場合、数を計算したいなら int(text)、表示をつなげたいなら str(number) など、目的にあわせて変換します。",
   "値を表示するだけでは '3' と 3 の違いが分からないことがあります。type(value).__name__ または repr(value) で確認します。"],
  "value = '3'\ntry:\n    print(value + 1)\nexcept TypeError:\n    print(type(value).__name__)\n    print(int(value) + 1)",
  "str の後に 4 が表示されます。");

addBeginnerStandardGuide("builtins.IndexError",
  "リストなどの並びに、指定した番号の要素がないときの例外です。『2件目』を読むとき、Pythonの添字では 1 を使います。",
  [["例外を受け取る形", "except IndexError as error: なら、発生した例外を error に入れて扱えます。"]],
  "具体的な添字を使って取り出す処理が失敗し、値は返りません。入力の並び自体に要素が足されることはありません。",
  ["正の添字では、長さが n のときに使えるのは 0 から n - 1 です。[-1] は末尾に使えますが、空なら IndexError です。",
   "同じ入力でも values[0:10] のようなスライスでは、通常は実際にある範囲までが返ります。添字1個のアクセスとは振る舞いが違います。"],
  "values = [10, 20]\nprint(values[1])\ntry:\n    print(values[2])\nexcept IndexError:\n    print('要素数:', len(values))",
  "20 と 要素数: 2 が順に表示されます。");

addBeginnerStandardGuide("builtins.KeyError",
  "辞書で指定したキーが存在しないときの例外です。入っているキーを表示して、付けた名前と読むときの名前が一致しているか確認します。",
  [["例外を受け取る形", "except KeyError as error: と書きます。普通の辞書では error.args[0] に見つからなかったキーが入ります。"]],
  "dict[key] での取り出しが失敗して発生します。辞書に新しいキーが自動で入るわけではありません。",
  ["'depth' と 'Depth'、数値1と文字列 '1' などは別のキーとして扱われます。",
   "キーがないときに既定値で続ける設計なら record.get('depth', default) を使えます。入力にキーが必須なら、欠落が分かるメッセージを出すほうが適切です。"],
  "record = {'station': 'A'}\ntry:\n    print(record['depth'])\nexcept KeyError as error:\n    print('見つからないキー:', error.args[0])\nprint(record.get('depth', '未入力'))",
  "見つからないキー: depth と 未入力 が順に表示されます。");

addBeginnerStandardGuide("builtins.NameError",
  "書いた変数名や関数名が、Pythonから見える範囲に存在しないときの例外です。まず名前の綴りと、その名前を作る行を実行したかを確認します。",
  [["例外を受け取る形", "except NameError as error: と書くと情報を調べられます。対応するPythonでは error.name に未定義名が入ることがあります。"]],
  "名前を値へ結び付ける処理が失敗します。未定義名に空の値が入るわけではありません。",
  ["温度を temperature に代入した場合、Temperature や temprature は同じ名前とはみなされません。",
   "関数の中でのみ作った変数を外で使いたい場合は、return で値を返し、呼び出した側で受け取ります。"],
  "temperature = 20\ntry:\n    print(temprature)\nexcept NameError:\n    print('temperature と綴ります')\nprint(temperature)",
  "temperature と綴ります と 20 が順に表示されます。");

addBeginnerStandardGuide("builtins.FileNotFoundError",
  "開こうとしたファイルや、操作に必要な途中のフォルダーが見つからないときの例外です。ファイル名の綴りだけでなく、作業フォルダーも確認します。",
  [["例外を受け取る形", "except FileNotFoundError as error: で受け取れます。ファイル操作からの例外では error.filename に問題のパスが入ることがあります。"]],
  "ファイルを読む処理は失敗し、入力データは返りません。FileNotFoundError は OSError の一種です。",
  ["テキストが読めないすべての原因を示すわけではありません。アクセス権の問題では PermissionError、文字コードが合わないと UnicodeDecodeError の場合があります。",
   "relative/path は今の作業フォルダーを基準にします。Path.cwd() と、読もうとしたファイルの絶対パスを表示すると取り違えを発見しやすくなります。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'not-created.txt'\n    try:\n        path.read_text(encoding='utf-8')\n    except FileNotFoundError as error:\n        print(Path(error.filename).name)",
  "存在しないファイル名 not-created.txt が表示されます。");

addBeginnerStandardGuide("builtins.ZeroDivisionError",
  "Pythonの通常の数値で0による割り算や余りの計算をすると発生します。平均を計算する前に、使える観測値が0件になっていないかを確かめると防げます。",
  [["例外を受け取る形", "except ZeroDivisionError: と書くと、割り算で起きたエラーを個別に扱えます。"]],
  "割り算は完了せず、商は返りません。分母の値や元のデータを自動的に変更することもありません。",
  ["件数が0のときだけ平均を None にするなど、意味が通る対応を決めます。分母を適当な数に変更すると、存在しない平均値を計算してしまいます。",
   "NumPyの配列演算では、0による割り算を警告や無限大などで表す場合があります。使う型や設定を確認します。"],
  "values = []\ntry:\n    average = sum(values) / len(values)\nexcept ZeroDivisionError:\n    average = None\nprint(average)",
  "None と表示されます。0 という平均値を計算したわけではありません。");

addBeginnerStandardGuide("builtins.callable",
  "値を関数のように丸括弧付きで呼び出せそうか調べます。設定として渡された値が文字列か、実際に使える変換関数かを確認できます。",
  [["object", "調べる値を1つ渡します。関数名を引用符で囲まずに書くと関数そのものを渡せます。"]],
  "呼び出せる型の値なら True、それ以外なら False を返します。この確認自体が対象の関数を呼ぶことはありません。",
  ["callable(int) は True、callable('int') は False です。後者は文字列を渡しています。",
   "True でも、引数の数や値が正しいことまでは分かりません。例えば int は呼び出せますが、int('x') は失敗します。"],
  "converter = float\nprint(callable(converter), callable('float'))\nprint(converter('2.5'))",
  "True False と 2.5 が順に表示されます。");

addBeginnerStandardGuide("builtins.chr",
  "Unicodeで文字に対応づけられた番号を、長さ1の文字列に変えます。たとえば65が 'A' になるので、文字と番号の関係を調べることができます。",
  [["i", "0 以上 0x10ffff 以下の整数。0x から始まる書き方は十六進数を表します。"]],
  "対応する1文字の str を返します。範囲外の値には ValueError が発生します。",
  ["chr(65) は '65' ではなく 'A' です。数値をそのまま数字の文字列にする場合は str(65) を使います。",
   "文字に割り振られた番号と、UTF-8にしたときのバイト列は別です。ord() は chr() と逆向きに番号を求めます。"],
  "print(chr(65))\nprint(chr(0x6d77))\nprint(ord(chr(65)))",
  "A、海、65 が順に表示されます。");

addBeginnerStandardGuide("builtins.ord",
  "1文字に割り当てられたUnicodeの番号を調べます。見た目が似ている別の文字を区別したり、文字データの違いを確かめたりするときに使えます。",
  [["c", "長さ1の文字列。長さ1の bytes や bytearray も渡せ、その場合はそのバイト値が返ります。"]],
  "整数を返します。例えば 'A' なら65です。長さ0や2以上を渡すと TypeError になります。",
  ["ord('海洋') のように複数の文字を一度に渡せません。複数なら [ord(c) for c in text] と1文字ずつ調べます。",
   "返る番号は文字列の表示幅や、UTF-8にしたときのバイト数ではありません。"],
  "text = 'AB'\nprint([ord(c) for c in text])\nprint(ord('海'))",
  "[65, 66] と 28023 が別々の行に表示されます。");

addBeginnerStandardGuide("builtins.pow",
  "数を指定した回数だけ掛ける累乗を計算します。3引数の形では、大きな累乗をそのまま作ってから割る代わりに、指定した数で割った余りを直接求められます。",
  [["base", "累乗する元の数です。pow(2, 3) の 2 に当たります。"],
   ["exp", "何乗かを指定します。pow(2, 3) の 3 です。負の指数は、通常の2引数では逆数の計算になります。"],
   ["mod", "3引数目を指定する場合、整数の累乗を法 mod で割った余りを求めます。mod は0にできません。"]],
  "2引数なら base ** exp に相当する値を返します。3引数の整数の形では、指定した法で計算した整数を返します。",
  ["Pythonの ^ は累乗の演算子ではありません。累乗は ** または pow() を使います。",
   "3引数で負の指数を使う場合は逆元の計算になるため、元の整数と法が互いに素など追加の条件があります。まずは正の整数の例から確認します。"],
  "print(pow(2, 3))\nprint(pow(2, 3, 5))\nprint(pow(2, -2))",
  "8、3、0.25 が別々の行に表示されます。");

addBeginnerStandardGuide("builtins.frozenset",
  "重複のない集まりを作り、後から要素を追加・削除できない形にします。例えば複数の条件名の組を、順番に左右されない辞書のキーとして使えます。",
  [["iterable", "元にするリストなど。省略した場合は空です。要素には、数値や文字列など集合へ入れられる値を使います。"]],
  "変更できない frozenset を返します。そのまま辞書のキーや別の集合の要素に使えます。",
  ["普通の set には add() がありますが、frozenset を後から変更することはできません。",
   "順番は意味に含まれません。['a', 'b'] と ['b', 'a'] から作った frozenset は等しいです。"],
  "key = frozenset(['塩分', '温度', '塩分'])\nlabels = {key: '観測項目'}\nprint(len(key))\nprint(labels[frozenset(['温度', '塩分'])])",
  "重複を除いた長さ 2 と 観測項目 が表示されます。");
