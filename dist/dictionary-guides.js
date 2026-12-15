const dictionaryGuides = Object.create(null);

function explainApi(names, purpose, inputs, result, variants, example, expected) {
  for (const name of names.split(" ")) {
    dictionaryGuides[name] = {purpose, inputs, result, variants, example, expected};
  }
}

explainApi("builtins.print",
  "値を人が読める文字にして出力します。エディタの画面に結果を表示するときの基本です。",
  [["*objects", "表示する値を左から並べます。0個なら改行だけです。"],
   ["sep", "複数の値の間に置く文字。既定は半角スペースです。"],
   ["end", "最後に置く文字。既定は改行です。"],
   ["file", "書き込み先。既定は標準出力です。書き込み可能なファイルを渡せます。"],
   ["flush", "True にすると、貯めていた出力を直ちに送り出します。"]],
  "戻り値は None です。出力欄に見える文字と、変数に代入できる戻り値は別です。",
  ["値を2個渡すと両方が表示されます。sep と end は名前を付けて指定します。", "print('3') と print(3) の見た目は同じでも、前者の入力は文字列、後者は整数です。"],
  "result = print('水温', 21, sep=': ', end=' ℃\\n')\nprint(result)", "1行目は「水温: 21 ℃」、2行目は None。");

explainApi("builtins.range",
  "規則的に並ぶ整数を表します。for に渡すと、1つずつ値が取り出されます。",
  [["start", "最初に含める整数。引数1個のときは0です。"], ["stop", "境界の整数。この値そのものは含めません。"],
   ["step", "次へ進むときに足す数。既定は1で、0は指定できません。"]],
  "range オブジェクトです。値を一覧にして確認するには list() を使います。",
  ["range(stop) は0から stop の直前まで。", "range(start, stop) は start から1ずつ進みます。", "range(start, stop, step) は step ずつ進みます。step が負なら stop より大きい間だけ進みます。向きが合わない場合は空です。"],
  "print(list(range(4)))\nprint(list(range(2, 5)))\nprint(list(range(6, 0, -2)))", "[0, 1, 2, 3]、[2, 3, 4]、[6, 4, 2]。");

explainApi("builtins.slice",
  "スタート、終点、間隔という切り出しの指定を、変数に入れたり関数に渡したりできる形にまとめます。",
  [["start", "切り出しの開始位置。None は省略と同じです。"], ["stop", "範囲の終点。通常、この位置は含みません。"], ["step", "要素を拾う間隔。負なら逆向き。0は使用できません。"]],
  "slice オブジェクトです。実際に切り出すには values[selection] のように添字として使います。",
  ["slice(stop) は開始と間隔を省略。", "slice(start, stop) は間隔を省略。", "slice(start, stop, step) で3つを指定できます。負の添字・省略値は適用先の長さに従って解釈されます。"],
  "values = [10, 20, 30, 40, 50]\nprint(values[slice(1, 4, 2)])\nprint(values[slice(None, None, -1)])", "[20, 40]、逆順の [50, 40, 30, 20, 10]。");

explainApi("builtins.int",
  "整数を作ります。小数、数値を表す文字列、整数化を定義している値を変換できます。",
  [["x", "変換する値。省略時は0です。有限の小数は小数部分が切り捨てられます。"], ["base", "文字列・バイト列を読む基数。既定10。2〜36、または接頭辞を使う0を指定できます。"]],
  "任意精度の整数です。整数として読めない文字列は ValueError になります。",
  ["int() は0。int(-2.8) は -2 で、負の方向に丸める // や math.floor と異なります。", "int('101', 2) は二進数で5。int('0x10', 0) は接頭辞を見て16です。", "int('2.5') は ValueError。小数の文字列を切り捨てたいなら int(float('2.5')) と2段階で変換します。"],
  "print(int(), int(-2.8), int('101', 2), int('0x10', 0))", "0 -2 5 16。");

explainApi("builtins.len",
  "入れ物や文字列などの長さを整数で返します。要素の中身は足しません。",
  [["obj", "リスト・辞書・文字列など長さを持つ対象。引数は1個です。"]],
  "要素数。辞書ならキーの個数、文字列なら Unicode コードポイントの個数です。",
  ["空のリストの長さは0。表のような二重リストでは外側の行数です。NumPy配列では先頭の軸の長さで、全要素数は size を使います。", "整数や一般のジェネレーターには長さがないので TypeError です。"],
  "print(len([10, 20, 30]), len({'x': 2}), len('海洋'))", "3 1 2。");

explainApi("builtins.sorted",
  "[10, 2, 1] を渡すと、数の大小を比べて [1, 2, 10] に並べます。['10', '2', '1'] のように値が文字列なら、左端から文字を比べて ['1', '10', '2'] に並べます。数で比較する key や、逆向きにする reverse も指定できます。",
  [["iterable", "リスト、文字列、range など順に取り出せる対象。"], ["key", "各要素から比較する値を返す関数。既定 None は要素そのものを比較します。"],
   ["reverse", "True なら降順。既定 False は昇順です。"]],
  "並べ替えたリストです。比較キーが同じ要素は入力での順序を保ちます。",
  ["数値と文字列では比較規則が異なります。数字の文字列を数値順にするには key=int。", "key=int() とすると関数を呼んだ結果を渡してしまいます。key=int と括弧なしで渡します。", "list.sort() は元のリストを書き換え、None を返します。"],
  "a = ['10', '2', '1']\nprint(sorted(a))\nprint(sorted(a, key=int, reverse=True))\nprint(a)", "文字の昇順、数値の降順、変更前のリストが順に出ます。");

explainApi("builtins.list.sort",
  "ドットの左に置いたリストの中身を、指定したルールで並べ替えます。numbers が [3, 1, 2] なら numbers.sort() の後に [1, 2, 3] になります。",
  [["key", "省略時は値そのものを比較します。key=int のように、並び順を決める値を作る関数を渡せます。"],
   ["reverse", "省略時は小さい順です。reverse=True にすると大きい順です。"]],
  "None が返り、並び替え後のリストは元の名前で読めます。",
  ["同じ比較値を持つ要素は元の順番を保ちます。"],
  "numbers = [3, 1, 2]\nresult = numbers.sort()\nprint(numbers)\nprint(result)", "1行目は [1, 2, 3]、2行目は None です。");

explainApi("builtins.str.split",
  "文字列を区切りで切り分け、できた部分を順にリストへ入れます。'S.10'.split('.') なら、点の前の 'S' と点の後ろの '10' が入ります。",
  [["sep", "切る目印の文字列です。省略時や None は、続いた空白のまとまりを境目にします。"],
   ["maxsplit", "左から最大で何回切るかです。省略時の -1 なら全部切ります。"]],
  "切り分けた文字列を、左から並べたリストです。元の文字列はそのまま使えます。",
  ["区切りの指定があると、先頭・末尾・連続した区切りから空文字列ができます。"],
  "label = 'S.10'\nparts = label.split('.')\nprint(parts)\nprint(label)", "1行目は ['S', '10']、2行目は S.10 です。");

explainApi("builtins.list.append",
  "ドットの左に置いたリストの最後に、丸括弧で渡した値を1個加えます。",
  [["object", "追加する値を1個渡します。整数 30 もリスト [30, 40] も、どちらも1個として追加されます。"]],
  "None が返り、追加後のリストは元の名前で読めます。",
  ["リストの中身を1つずつ入れたいときは .extend() を使います。"],
  "values = [10, 20]\nresult = values.append(30)\nprint(values)\nprint(result)", "1行目は [10, 20, 30]、2行目は None です。");

explainApi("builtins.enumerate",
  "反復中の値に数え上げ番号を付けます。何番目かと、その場所の値が同時に必要なときに使います。",
  [["iterable", "元の値を順に取り出せる対象。"], ["start", "番号の始まり。既定は0です。"]],
  "(番号, 値) のタプルを1つずつ返す反復子です。リスト化すると全ペアを確認できます。",
  ["for i, name in enumerate(names): の i と name は、1つの組を2つの変数に分けたものです。", "start=1 は表示番号を変えるだけで、元のリストの添字の始まりは0です。"],
  "print(list(enumerate(['S', 'SSH'], start=1)))", "[(1, 'S'), (2, 'SSH')]。");

explainApi("builtins.zip",
  "複数の列から、同じ位置の要素を1組ずつ取り出します。",
  [["*iterables", "組にする入力。入力の個数が1組の要素数になります。"], ["strict", "True なら入力の長さ違いを ValueError として報告します。既定は False です。"]],
  "タプルを順に返す反復子です。値を使うには for で回すか、list() に渡します。",
  ["通常は一番短い入力を使い切ったところで終了します。", "時刻と観測値など同じ長さを期待する場合は strict=True を使うと欠落に気づけます。"],
  "print(list(zip(['x', 'z'], [20, 3], strict=True)))", "[('x', 20), ('z', 3)]。");

explainApi("builtins.getattr",
  "値を持っている対象と、その値に付いた名前を渡すと、Pythonがその対象の属性を調べて値を返します。調べる名前がデータによって変わるときに使います。",
  [["object", "属性を調べる対象そのものです。例では、格子幅を記録した run を渡します。'run' という文字列を渡すと、その文字列自体が調査対象になります。"],
   ["name", "探す属性の名前を文字列で渡します。'delta_y' は直接名前を指定し、name は変数 name に入っている文字列を使います。"],
   ["default", "属性が見つからないときにそのまま返す値です。省略して見つからない場合は AttributeError が発生します。"]],
  "見つかった属性の値を返します。値が数値なら数値、文字列なら文字列、メソッドなら対象に結び付いた呼び出し可能な値です。結果を表示するには print() を使います。",
  ["run.delta_y は delta_y という固定の名前を探します。getattr(run, name) は name の値が 'delta_x' なら delta_x を、'delta_y' なら delta_y を探します。",
   "3番目の値は属性が見つからない場合に返ります。属性が存在して値が None の場合は None が返ります。0 や False にも置き換えは起きません。",
   "name は文字列が必要です。例えば getattr(run, 1) は TypeError です。辞書のキーには row['delta_y'] または row.get('delta_y') を使います。",
   "第3引数に関数呼び出しを書くと、その関数は getattr を呼ぶ前に評価されます。属性が存在して第3引数を戻り値として使わない場合も同じです。",
   "メソッドを取得しただけでは、そのメソッドは実行されません。method = getattr('sea', 'upper') の後に method() と書くと実行できます。属性がプロパティなら、取り出す段階でその取得処理が動くことがあります。"],
  "from types import SimpleNamespace\nrun = SimpleNamespace(delta_x=500, delta_y=750, note=None)\naxis = 'y'\nname = f'delta_{axis}'\nvalue = getattr(run, name)\nprint(value)", "750。run の delta_y を読み取り、その整数を value に代入して表示します。");

explainApi("builtins.all builtins.any",
  "入力された値を順に真偽判定します。all は全部が真か、any は少なくとも1つが真かを調べます。",
  [["iterable", "真偽値や条件式を並べた対象。for で順に取り出せる必要があります。"]],
  "Pythonの True または False。結論が出た時点で次の値を調べるのを止めます。",
  ["空の場合、all([]) は True、any([]) は False。", "NumPyの多次元配列では axis を取る np.all / np.any を使うと行・列単位の判定ができます。"],
  "print(all([True, False]), any([True, False]))\nprint(all([]), any([]))", "False True、True False。");

explainApi("builtins.list builtins.tuple builtins.set builtins.dict",
  "入力から入れ物を作ります。並び・重複・名前付きの対応のどれが必要かで選びます。",
  [["iterable / mapping", "元にする値。省略すると空です。dict には対応表や (キー, 値) の組を渡せます。"]],
  "list は変更できる並び、tuple は変更できない並び、set は重複のない集合、dict はキーから値への対応です。",
  ["list/tuple の添字は0から数えます。set には順序を前提とする添字がありません。", "dict はキーが重なると後の値を使います。set の要素や dict のキーには通常、整数・文字列などハッシュ可能な値が必要です。", "空の辞書は {}。空の集合は set() です。"],
  "print(list((1, 2)), tuple([1, 2]), sorted(set([2, 1, 2])))\nprint(dict([('S', 32), ('SSH', .1)]))", "並び、重複を除いた並び、キー付きの値を確認できます。");

explainApi("builtins.sum builtins.min builtins.max",
  "複数の値から1つの集計値を作ります。sum は合計、min は最小、max は最大を求めます。",
  [["iterable", "集計する値の並び。"], ["start", "sum の合計に最初から加える値。既定は0。"],
   ["key", "min/max で比較用の値を決める関数。"], ["default", "min/max で入力が空のときに返す値。並びを1個渡す形で使えます。"]],
  "sum は合計値。min/max は順位を決めた元の要素です。key の戻り値そのものは返しません。",
  ["sum([]) は0。min([])、max([]) は default を省略すると ValueError。", "min(a, b) と max(a, b) は並びを作らず複数の引数を直接比較します。", "文字列を結合するには sum ではなく ''.join(strings) を使います。"],
  "a = [-4, 2, 3]\nprint(sum(a), min(a), max(a, key=abs))\nprint(max([], default=None))", "1 -4 -4、None。");

explainApi("pathlib.Path.open builtins.open",
  "指定した場所のファイルを開き、そのファイルを操作するための値を返します。path.open(...) は path が指す場所を使います。open('demo_summary.txt', ...) と書く場合は、丸括弧の最初に場所を渡します。",
  [["file", "組み込みの open に渡す場所です。たとえば 'demo_summary.txt' は、今の作業フォルダ内のファイル名です。path.open(...) では、場所はすでに path に入っています。"],
   ["mode", "何をするために開くかの指定です。'r' は読むため、'w' は書くために開きます。'w' で開くと、ファイルがなければ作り、あれば開いた時点で中身を空にします。省略時は 'r' です。"],
   ["buffering", "データをまとめて読み書きする設定。-1は既定。0はバイナリ専用。"],
   ["encoding", "文字と、ファイルに保存される数字の並び（バイト列）を変換するための指定です。encoding='utf-8' は日本語を含む文字を扱える変換方法を選びます。読み戻すときも、書いたときと同じ文字コードを指定します。"],
   ["errors", "文字変換で問題が起きたときの扱い。通常は既定のままにします。"],
   ["newline", "改行の変換方法。CSVを csv モジュールで扱うときは '' を渡します。"],
   ["closefd / opener", "組み込みの open 固有。ファイル記述子の所有や、低レベルで開く関数を指定する上級用です。"]],
  "文字として開いた場合は、開いたファイルを操作する値（型の名前は TextIOWrapper）が返ります。with ... as file なら、その値を file という名前で使えます。書き込み用で開いた場合は file.write('水温') と書けます。読み取り用で開いた場合は file.read() が中身を文字列として返します。with の範囲を出ると、開いたファイルは自動で閉じます。'rb' などで開くと、文字に変換せずバイト列を扱う値が返ります。",
  ["r：読む。存在しなければ FileNotFoundError。", "w：書く。既存内容は開いた時点で空になります。", "x：新規作成。既に存在すると FileExistsError。", "a：末尾へ追加。存在しなければ作ります。", "t：文字を扱う既定。b：生のバイトを扱い、encoding を使いません。", "+：読取りと書込みを両方許可。r+ は既存内容を残し、w+ は内容を消し、a+ の書込みは末尾です。"],
  "from pathlib import Path\npath = Path('dictionary_demo.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('水温')\nwith path.open('rb') as file:\n    raw = file.read()\nprint(type(raw).__name__, raw.decode('utf-8'))", "bytes 水温。テキストとバイトの違いを確認できます。");

explainApi("pathlib.Path pathlib.PurePath",
  "ファイルやフォルダの場所を、文字列の足し算なしで扱います。Path は場所の表現に加えて実ファイルの調査や読み書きができます。PurePath はパスの構造を扱います。",
  [["*pathsegments", "パスの部品。文字列や別のパスを指定できます。空の場合は現在位置を表す . です。"]],
  "パスのオブジェクトを返します。Path(...) を作っただけではファイルを作成しません。",
  ["相対パスは作業ディレクトリを基準に解釈します。絶対パスはファイルシステムの起点から指定します。", "path / '子' で部品をつなぎます。途中に絶対パスが来ると、それより前の部分が置き換わります。", "name、stem、suffix、parent は属性なので括弧は付けません。"],
  "from pathlib import Path\np = Path('output') / 'data.csv'\nprint(p.name, p.stem, p.suffix, p.parent)", "data.csv data .csv output。");

explainApi("json.dumps json.dump json.loads json.load",
  "JSONは文字列・数値・真偽値・null・配列・オブジェクトで情報を表すテキスト形式です。Pythonでは主に dict/list/str/int/float/bool/None と相互変換します。",
  [["obj / s", "dump 系は Python の値、load 系のうち loads は JSON の文字列やバイト列を受け取ります。"],
   ["fp", "末尾に s がない dump/load で渡すファイルオブジェクト。"],
   ["ensure_ascii / indent", "出力用。False は日本語などを文字のまま保存、indent は読みやすく字下げします。"],
   ["allow_nan / check_circular / skipkeys", "出力用。標準JSONなら allow_nan=False。循環参照の確認や、対応外キーの扱いも設定できます。"],
   ["sort_keys / separators", "出力用。キー順と区切り文字を制御します。"],
   ["default / cls", "標準で扱えない型の変換関数や、変換器のクラスを指定できます。"],
   ["object_hook / object_pairs_hook / parse_float / parse_int / parse_constant", "読み込み時に辞書や数値などの変換方法を指定します。"]],
  "dumps は str、dump はファイルへ書いて None。loads と load は復元した Python の値。構文の誤りは JSONDecodeError です。",
  ["Python の None は JSON の null、True/False は true/false になります。", "JSONのキーは文字列で、整数キーは往復の途中で文字列に変わります。タプルはJSON配列になり、読み戻すとリストです。", "JSONの文字列とキーは二重引用符を使います。末尾カンマやコメントは標準JSONで使えません。"],
  "import json\ntext = json.dumps({'地点': '河口', '深さ': None}, ensure_ascii=False, indent=2)\nprint(text)\nprint(json.loads(text)['深さ'] is None)", "日本語を保持したJSONと True が表示されます。");

explainApi("csv.reader csv.writer csv.DictReader csv.DictWriter",
  "CSVの1行を列の集まりとして読み書きします。通常の reader/writer は行を並びで扱い、DictReader/DictWriter は列名付きの辞書で扱います。",
  [["csvfile / f", "読み書きするテキスト。ファイルは encoding と newline='' を指定して開きます。"],
   ["fieldnames", "辞書版の列名と順序。DictWriter では必須。DictReader は省略すると1行目を列名にします。"],
   ["dialect / delimiter / quotechar", "区切りや引用符の規則。既定の区切りはカンマです。"],
   ["restkey / restval / extrasaction", "列数や辞書キーが合わない場合の扱い。読み込み側の余分列は restkey、足りない列は restval。DictWriter の余分キーは既定でエラーです。"]],
  "Reader は行を順に生成します。値は通常文字列で、数値として使うときは int/float で変換します。Writer はファイルに行を書き込むオブジェクトです。",
  ["writeheader() は列名を出力します。writerow() は1行、writerows() は複数行です。", "引用符で囲った列の内部には、区切り文字や改行を入れられます。単純な split(',') と結果が異なる場面です。"],
  "import csv\nfrom io import StringIO\nf = StringIO(newline='')\nw = csv.DictWriter(f, fieldnames=['time', 'name'])\nw.writeheader()\nw.writerow({'time': 0, 'name': '湾, 奥'})\nf.seek(0)\nprint(list(csv.DictReader(f)))", "time の値が文字列 '0'、name はカンマを含む1つの文字列です。");

explainApi("numpy.divide numpy.true_divide",
  "分子と分母の対応する要素を割ります。配列の形が異なる場合は、末尾から各軸が同じ長さか片方が1のときに揃えて計算できます。",
  [["x1 / x2", "分子・分母。数値または配列を渡します。"], ["out", "書き込み先の配列。指定する場合は結果と形・型を合わせます。"],
   ["where", "どこを計算するかを True/False で指定。False の場所は out の既存値が残ります。"],
   ["casting / dtype / order / subok", "型変換規則、計算する型、メモリの配置、配列サブクラスを扱う方法を決める共通オプションです。"]],
  "商を返します。out を指定したときは同じ配列へ結果が書き込まれます。整数同士を渡しても商は通常浮動小数点です。",
  ["where を使って out を省略すると、False の位置が未初期化のままになることがあります。欠測値で初期化して渡します。",
   "そのままゼロで割ると、NumPyでは設定により警告、inf、NaN などが生じます。np.floor_divide は小数点以下を負方向に丸める別の演算です。"],
  "import numpy as np\nx = np.array([8., 6., 9.])\ny = np.array([2., 0., 3.])\nquotient = np.full(x.shape, np.nan)\nnp.divide(x, y, out=quotient, where=y != 0)\nprint(quotient)", "[4. nan 3.]。中央のスロットは初期値が残ります。");

explainApi("numpy.mean numpy.ndarray.mean numpy.nanmean",
  "算術平均は、有効とみなす値を足して個数で割った値です。axis でどの方向の値をまとめるかを選べます。",
  [["a / self", "集計する配列。np.mean(a) と a.mean() では入力の渡し方が異なります。"],
   ["axis", "つぶす軸の番号。None は全要素。番号のタプルなら複数軸をまとめます。負の番号は後ろから数えます。"],
   ["dtype", "途中の計算に使う数値型。必要なら np.float64 を指定できます。"],
   ["out", "結果を書き込む配列。結果の形に合わせます。"],
   ["keepdims", "True なら集計した軸を長さ1で残し、元の配列とのブロードキャストがしやすくなります。"],
   ["where", "True の場所だけ平均に含めるマスク。"]],
  "全体をまとめると数値、指定した軸をつぶすと残りの軸を持つ配列です。",
  ["shape (2, 3) で axis=0 は行の方向をつぶすので列ごとに3個、axis=1 は列をつぶすので行ごとに2個です。", "mean に NaN が入ると通常 NaN。nanmean は NaN を除外します。対象が全部欠測の場合は NaN と警告が出ます。", "面積などの重みを考慮した平均には np.average(..., weights=...) を使います。"],
  "import numpy as np\na = np.array([[1, 3, 5], [2, 4, 6]])\nprint(a.mean(), a.mean(axis=0), a.mean(axis=1))\nprint(a.mean(axis=1, keepdims=True).shape)", "全体は 3.5、列ごとは [1.5 3.5 5.5]、行ごとは [3. 4.]。軸を残すと (2, 1)。");

explainApi("numpy.reshape numpy.ndarray.reshape numpy.ravel numpy.ndarray.ravel",
  "要素を保ちながら、何行・何列・何層に見えるかを変えます。ravel は1次元にします。",
  [["a / self", "対象の配列。"], ["shape / *shape", "作り直す形。新旧の要素数は一致させます。-1 は1か所だけ自動計算できます。ravel にはありません。"],
   ["order", "要素を読む・並べる順序。reshape の既定 C は最後の軸が先、F は最初の軸が先、A は配列に合う方を選びます。ravel は K でメモリ上の順序にも対応します。"],
   ["copy", "対応する NumPy 版の reshape ではコピーを許すか指定できます。False でコピーが必要ならエラーです。"]],
  "指定した形の配列。可能なら元とメモリを共有するビューです。常に独立させるには copy() を明示します。",
  ["6個なら (2, 3) は可能、(2, 4) は不可能。", "転置 .T は軸の入れ替えです。reshape は値の並びを新しい形に詰め直します。"],
  "import numpy as np\na = np.arange(6)\nb = a.reshape(2, -1)\nprint(b)\nprint(b.ravel())", "[[0 1 2], [3 4 5]] の2行と [0 1 2 3 4 5]。");

explainApi("numpy.memmap",
  "バイナリファイルを配列のように扱い、必要な範囲を選んで読み書きします。生バイナリに軸の意味は記録されないので、型と形を利用者が指定します。",
  [["filename", "対象ファイル。"], ["dtype", "1要素の型とバイト順。例 >f4 はビッグエンディアンの4バイト浮動小数点。"],
   ["mode", "r は読取り専用、r+ は既存ファイルを読み書き、w+ は作成・上書き、c はコピーオンライトです。"],
   ["offset", "先頭から飛ばすバイト数。0ならファイル先頭から。"],
   ["shape", "軸の長さ。例 (z, y, x)。ファイル中の値の総数と合っているか確認します。"],
   ["order", "C は最後の軸、F は最初の軸が最も速く変わる並びです。"]],
  "ndarray に似た memmap オブジェクト。切り出した部分だけが必要なら、np.array(slice, copy=True) で独立させられます。",
  ["shape (2, 3) × 型4バイトで必要サイズは24バイト。ヘッダーがないなら、読み込み前にファイルサイズで検算します。", "c での変更は元ファイルに保存されません。書込みモードでは必要に応じて flush() します。NPYには np.load(..., mmap_mode='r') を使えます。"],
  "import numpy as np\nnp.arange(6, dtype='>f4').tofile('demo.bin')\na = np.memmap('demo.bin', dtype='>f4', mode='r', shape=(2, 3))\nprint(a[1, :])", "[3. 4. 5.]。2行目だけを取り出します。");

explainApi("numpy.apply_along_axis",
  "指定した軸の方向に配列を1次元の断片へ分け、各断片に同じ関数を適用します。",
  [["func1d", "断片1本を受け取る関数。関数名を括弧なしで渡します。"], ["axis", "断片が伸びる軸。2次元では 0 が各列、1 が各行。"],
   ["arr", "入力の配列。"], ["*args / **kwargs", "断片の後ろから func1d に追加で渡す引数。"]],
  "関数が数値を返せば選んだ軸が消えます。関数が配列を返せば、選んだ軸がその戻り値の形で置き換わります。",
  ["関数の出力の形は断片ごとに合わせます。", "単純な平均などは専用の np.mean(a, axis=...) を使えます。独自の処理を1次元関数で書きたいときに便利です。"],
  "import numpy as np\na = np.array([[1, 4, 7], [2, 5, 9]])\ndef spread(line):\n    return line.max() - line.min()\nprint(np.apply_along_axis(spread, 1, a))\nprint(np.apply_along_axis(spread, 0, a))", "行ごとの [6 7]、列ごとの [1 1 2]。");

explainApi("numpy.diff",
  "隣り合う2つの値について、後ろの値から前の値を引きます。微分の近似に使うには、さらに座標の差で割ります。",
  [["a", "差を求める配列。"], ["n", "差分を取る回数。既定は1。0なら入力そのまま。"],
   ["axis", "差を取る軸。既定 -1 は最後の軸。時刻や深さの軸の位置を確認して使います。"],
   ["prepend / append", "差を取る前に軸の先頭・末尾に加える値。"]],
  "差の配列。追加データなしで1階差分を取ると、対象の軸の長さが1減ります。",
  ["深さ z と塩分 S の間隔が不均一なら np.diff(S) / np.diff(z)。", "符号なし整数の負の差は型の範囲で回り込むため、負値が必要なら np.int64 などに変換してから計算します。"],
  "import numpy as np\nz = np.array([-9., -6., -2.])\ns = np.array([36., 33., 29.])\nprint(np.diff(s), np.diff(z))\nprint(np.diff(s) / np.diff(z))", "塩分差 [-3. -4.]、座標差 [3. 4.]、勾配 [-1. -1.]。");

explainApi("numpy.load numpy.save numpy.savez",
  "NumPyの形式で配列と、その形・型を保存・復元します。.npy は1配列、.npz は名前付きの複数配列です。",
  [["file", "入出力のパスまたは対応するファイルオブジェクト。save/savez は文字列パスに必要な拡張子を付けます。"],
   ["arr / *args / **kwds", "save は1配列、savez は複数。キーワード名で保存すると読み込み時のキーになります。"],
   ["mmap_mode", "load で NPY をメモリマップとして開くときに使います。"],
   ["allow_pickle", "Pythonオブジェクトの復元を許可する設定。入手元の分からないファイルには False のまま使います。"]],
  "保存関数はファイルに書き出します。load は NPY なら配列、NPZ なら名前で配列を取得できるアーカイブを返します。",
  [".npz は with np.load(...) as archive: で開きます。", "プレーンな数値配列を保存すれば pickle に頼らず復元できます。"],
  "import numpy as np\nnp.savez('ocean.npz', time=np.array([0, 10]), temp=np.array([21., 23.]))\nwith np.load('ocean.npz') as data:\n    print(data.files, data['temp'])", "time と temp の名前があり、temp は [21. 23.]。");

explainApi("matplotlib.pyplot.subplots",
  "Figure は図全体、Axes はその中でデータを描く領域です。図と描画領域を同時に作ります。",
  [["nrows / ncols", "描画領域を並べる行数・列数。既定は両方1。"],
   ["sharex / sharey", "軸を共有する設定。False/none は個別、True/all は全体、row と col は行ごと・列ごとに共有します。"],
   ["squeeze", "既定 True は長さ1の軸を除きます。False にすると常に2次元の Axes 配列です。"],
   ["width_ratios / height_ratios", "列幅・行高の相対比。"], ["subplot_kw / gridspec_kw", "各Axesや配置格子の追加設定。"],
   ["**fig_kw", "figsize、dpi、layout など Figure に渡す設定。"]],
  "(fig, ax) の組です。2つ目は設定により単独の Axes、1次元配列、2次元配列になります。",
  ["1領域なら ax.plot(...)。1行2列なら axes[0].plot(...) と axes[1].plot(...)。squeeze=False なら axes[0, 1]。", "figsize はインチで指定し、図の解像度は dpi が関係します。"],
  "import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, squeeze=False, figsize=(6, 2))\naxes[0, 0].plot([0, 1], [2, 4])\naxes[0, 1].plot([0, 1], [4, 2])\nprint(axes.shape)", "(1, 2) と、向きが違う2つの折れ線。");

explainApi("matplotlib.axes.Axes.plot matplotlib.pyplot.plot",
  "横座標と縦座標を対にし、点や線として表示します。見た目を指定しても、入力データは変わりません。",
  [["x / y", "横・縦座標。同じ個数の値を指定します。y だけなら横座標は 0 からの整数になります。"],
   ["fmt", "短い表示指定。'-' は実線、'--' は破線、'o' は丸印、'ro--' は赤い丸と破線。"],
   ["data", "辞書や表。名前で列を指定するときに渡します。"],
   ["color / label / linewidth / marker / linestyle", "色、凡例に表示する名前、線幅、点、線種。"]],
  "描画した各系列の Line2D のリスト。fig の中に描かれる内容と、戻り値は別です。",
  ["pyplot.plot は現在の Axes を使います。複数の図で対象を明示したいなら ax.plot を使います。", "label を付けるだけでは凡例は出ないので ax.legend() も呼びます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 10, 20], [2, 4, 3], 'o--', label='SST')\nax.set(xlabel='Time (s)', ylabel='SST (°C)')\nax.legend()", "点 (0,2)、(10,4)、(20,3) が結ばれ、SST の凡例が出ます。");

explainApi("numpy.array numpy.asarray",
  "数値の並びや入れ子のリストを、要素の型・形を持つ配列に変換します。たとえば2行の表を作って、全要素に同じ計算を適用できます。",
  [["object / a", "変換元。単独の値、リスト、入れ子のリスト、既にある配列など。"],
   ["dtype", "各要素の型を指定します。省略すると入力から推定します。"], ["order", "C は最後の軸、F は最初の軸を連続させる指定です。"],
   ["copy", "複製を許すか指定します。NumPy 2系で False を指定した場合、コピーが必要になると ValueError になります。"],
   ["subok / ndmin", "array 固有。配列のサブクラスを維持するか、最低何次元にするか。"],
   ["like", "指定した配列型と互換の結果を要求するときに使います。"], ["device", "対応版の asarray で使う配列API互換の指定です。"]],
  "通常の戻り値は ndarray。元が配列で同じ dtype と order なら、asarray は同じデータを使うことがあります。",
  ["array は既定でコピーします。独立させたい場合に便利です。asarray は既定で必要な場合だけコピーします。", "各行の長さが違う入れ子は、長方形の配列になりません。欠測を NaN で埋めるなど、形を先に揃えます。"],
  "import numpy as np\na = np.array([[1, 2], [3, 4]], dtype=float)\nb = np.asarray(a)\nc = np.array(a)\nb[0, 0] = 9\nprint(a[0, 0], c[0, 0], a.shape)", "9.0 1.0 (2, 2)。b の変更は a に反映され、c は独立しています。");

explainApi("numpy.arange numpy.linspace",
  "区間に規則的に並ぶ数値を作ります。arange は間隔、linspace は点の個数を指定する方法です。",
  [["start / stop", "開始と終端。arange(stop) は0から始まり、stop は通常含みません。linspace は既定で両端を含みます。"],
   ["step", "arange で次に足す値。既定は1。"], ["num / endpoint", "linspace で点数と終端を含むかを指定。既定は50点、終端を含みます。"],
   ["retstep", "linspace で True を指定すると点列と間隔の組が返ります。"],
   ["dtype / axis", "出力の型、または配列の端点を使うときに点の軸を置く位置。"]],
  "等間隔の ndarray。linspace(..., retstep=True) は (配列, 間隔) を返します。",
  ["arange(2, 8, 2) は2、4、6。linspace(2, 8, 4) は2、4、6、8。", "小数間隔の arange では丸め誤差により点数や終端が直感とずれることがあります。点数と終端を管理したい場合は linspace を選びます。"],
  "import numpy as np\nprint(np.arange(2, 8, 2))\nprint(np.linspace(2, 8, 4, retstep=True))", "[2 4 6] と、2から8までの4点・間隔2.0。");

explainApi("numpy.isfinite numpy.isnan numpy.isinf",
  "数値の状態を1要素ずつ調べます。欠測値や無限大を除いてから集計するときの条件にできます。",
  [["x", "調べる数値または配列。"], ["out / where", "結果の書き込み先と、どこを検査するか指定する共通オプション。"]],
  "1値なら真偽値、配列なら入力と対応する形のブール配列です。",
  ["isfinite は通常の有限な値で True。NaN と正負の無限大は False。", "isnan は NaN だけを True、isinf は ±∞ だけを True。", "NaN は自分自身と == で比較しても等しくならないため、np.isnan を使います。"],
  "import numpy as np\na = np.array([0., np.nan, np.inf, -np.inf])\nprint(np.isfinite(a))\nprint(np.isnan(a))\nprint(np.isinf(a))", "True の場所が順に「0のみ」「NaNのみ」「正負の無限大」です。");

explainApi("numpy.linspace",
  "始点と終点から逆算して、指定した個数の等間隔の点を作ります。",
  [["start / stop", "最初・最後の値。"], ["num", "出力する点の個数。既定は50。両端を含む場合の区間数は num−1 です。"],
   ["endpoint", "True で stop を含め、False なら直前で止めます。"], ["retstep", "True で間隔も返します。"],
   ["dtype / axis / device", "数値型、配列の両端で作るときの軸位置、対応版の出力デバイス指定です。"]],
  "点の配列。retstep=True のときは (点の配列, 間隔) です。",
  ["波を1周期並べ、先頭と末尾を重複させたくないときに endpoint=False が使えます。", "整数型にすると、丸めで同じ整数が複数回現れる場合があります。"],
  "import numpy as np\nprint(np.linspace(0, 1, 5))\nprint(np.linspace(0, 1, 5, endpoint=False))", "[0. 0.25 0.5 0.75 1.] と [0. 0.2 0.4 0.6 0.8]。");

explainApi("numpy.linalg.solve",
  "係数行列 A と右辺 b から、A @ x が b になる未知数 x を求めます。方程式の個数と未知数の個数が同じ場合に使います。",
  [["a", "係数を並べた正方行列。各行が一つの方程式、各列が未知数の係数です。"],
   ["b", "各方程式の右辺。1組ならベクトル。複数の右辺を列として渡す形もあります。"]],
  "未知数を並べた配列。a が特異で一意に解けなければ LinAlgError です。",
  ["不定・過剰な方程式の近似解には np.linalg.lstsq などを検討します。", "結果は A @ x を計算して b と比較すると検算できます。"],
  "import numpy as np\na = np.array([[2., 1.], [1., -1.]])\nb = np.array([7., 2.])\nx = np.linalg.solve(a, b)\nprint(x, a @ x)", "[3. 1.] と右辺 [7. 2.]。");

explainApi("matplotlib.colors.Normalize matplotlib.colors.LogNorm matplotlib.colors.SymLogNorm",
  "数値を色の位置に対応付ける設定です。元の数値を変形して保存する処理ではなく、描画時にどの色に見えるかを決めます。",
  [["vmin / vmax", "色の範囲の上下限。複数の図を比較するときに揃えます。"], ["clip", "True なら範囲外を色範囲の端で止めます。"],
   ["linthresh / linscale / base", "SymLogNorm 固有。ゼロ近傍の線形幅、その見かけの広さ、対数の底を指定します。"]],
  "設定を持つ正規化オブジェクトを作ります。norm(value) は、値に対応する色の位置を返します。",
  ["Normalize：同じ値の差を同じ色の間隔にします。0や負も扱えます。", "LogNorm：正の値だけを対数で扱い、同じ倍率が同じ色の差になります。負や0は欠測や別色にします。", "SymLogNorm：正負を扱い、ゼロ付近を線形にし、その外側を対数にします。"],
  "from matplotlib.colors import Normalize, LogNorm, SymLogNorm\nprint(Normalize(0, 100)(10))\nprint(LogNorm(1, 100)(10))\nprint(SymLogNorm(1, vmin=-100, vmax=100)(0))", "0.1、0.5、0.5。どの位置に色が付くかを比較できます。");

explainApi("matplotlib.axes.Axes.contour matplotlib.axes.Axes.contourf matplotlib.pyplot.contour matplotlib.pyplot.contourf",
  "2次元の格子から同じ値を結んだ線を描きます。contour は線だけ、contourf は線で囲まれた範囲を色で塗ります。",
  [["X / Y / Z", "横座標・縦座標・格子上の値。座標を省略すると添字を使います。1次元座標なら Z の形は (len(Y), len(X)) です。"],
   ["levels", "描く値の一覧、または自動選択する段階数。明示した一覧は昇順です。"],
   ["colors / cmap / norm", "固定の色、色の系列、値から色への対応方法。"],
   ["extend / corner_mask", "塗り分け範囲の外を色で示す方向、部分的に欠測した格子の角をどう描くか。"]],
  "描画された等値線の情報を持つオブジェクトです。これを fig.colorbar に渡すと色と値を対応させられます。",
  ["水温32度の境界だけ見たいなら contour(..., levels=[32])。", "広い温度帯を区別したいなら contourf(..., levels=[...])。塗るには少なくとも2つの水準が必要です。"],
  "import numpy as np\nimport matplotlib.pyplot as plt\nz = np.array([[0, 1, 2], [1, 2, 3]])\nfig, ax = plt.subplots()\nvalues = ax.contourf([0, 1, 2], [0, 1], z, levels=[0, 1, 2, 3])\nax.contour([0, 1, 2], [0, 1], z, levels=[1.5], colors='black')\nfig.colorbar(values, ax=ax)", "色の面と、値1.5の位置を示す黒い線が出ます。");

explainApi("imageio.v2.get_writer",
  "繰り返し追加する画像を1つの出力に書き込む writer を開きます。GIFなら時刻ごとの画像がフレームになります。",
  [["uri", "出力ファイルのパスなど。拡張子で形式を選べる場合があります。"],
   ["format", "使うプラグイン。ブラウザ実習で GIF を出すなら pillow を明示できます。"],
   ["mode", "i/I/v/V/? など、単画像・複数画像・ボリュームを区別するヒントです。"],
   ["**kwargs", "duration、loop など。対応する設定と単位はプラグインに依存します。"]],
  "writer オブジェクトです。writer.append_data(frame) を順に呼び、with を出ると出力が閉じられます。",
  ["このブラウザで使う Pillow プラグインの GIF duration はミリ秒です。1フレーム0.2秒なら200を指定します。", "同じサイズと型のフレームを使い、完成ファイルからフレーム数と時間を確認します。"],
  "import imageio.v2 as imageio\nimport numpy as np\nwith imageio.get_writer('frames.gif', format='pillow', duration=200, loop=0) as writer:\n    writer.append_data(np.zeros((8, 8, 3), dtype=np.uint8))\n    writer.append_data(np.full((8, 8, 3), 255, dtype=np.uint8))\nprint(len(imageio.mimread('frames.gif')))", "0.2秒間隔の画像2枚が入り、2が表示されます。");

const dictionarySupplement = Object.create(null);
function addDictionaryNote(names, signature, description) {
  for (const name of names.split(" ")) dictionarySupplement[name] = [signature, description, "ja"];
}

addDictionaryNote("builtins.None", "",
  "None は値が存在しない、またはまだ設定されていないことを示す1つの値です。NoneType 型です。数値の0や空の文字列とは区別します。if value is None: と書くと None だけを判定します。関数が return の値を指定せずに終わったときにも返ります。");
addDictionaryNote("builtins.Ellipsis", "",
  "Ellipsis は ... と同じ1つの値です。NumPyの添字で a[...,0] と書くと、... は添字を省いた分の軸をまとめて表します。この例は末尾の軸の最初の要素を選びます。通常のリストにはこの多次元の添字を使用できません。");
addDictionaryNote("builtins.NotImplemented", "",
  "演算メソッドが、渡された相手の型との演算を処理できないことをPythonに伝えるための値です。たとえば __add__ がこれを返すと、Pythonは相手側の処理を試せます。実装されていない処理をエラーで知らせる NotImplementedError とは役割が異なります。");

for (const [name, description] of Object.entries({
  context_aware_warnings: "警告フィルターをコンテキストごとに管理する起動設定を表します。設定されている場合、warnings.catch_warnings の状態を他の実行コンテキストと分離できます。",
  gil: "起動時にグローバルインタプリタロックを強制的に有効・無効にする設定値です。何も指定していない場合の値と、実際にGILが有効かの判定は区別します。",
  lazy_imports: "遅延インポートをどう扱うかという起動設定です。この属性を提供するPythonでだけ読み取れます。インポートを後ろへ遅らせると、エラーを観測するタイミングも変わります。",
  thread_inherit_context: "新しいスレッドに親のコンテキストを引き継ぐかという既定設定です。threading.Thread を作るときの実行コンテキストに関係します。"
})) {
  addDictionaryNote("sys.flags." + name, "", description + " sys.flags は読取り用の情報です。ブラウザに含まれるPythonの版・ビルドで提供されるかを確認してください。");
}

for (const [name, signature, description] of [
  ["__array__", "(dtype=None, copy=None)", "独自オブジェクトから ndarray を作るときにNumPyが呼びます。dtype があれば要素型を揃え、copy=True なら独立した配列を返します。NumPy 2系で copy=False の要求に応えられない場合はエラーです。"],
  ["__array_finalize__", "(obj)", "ndarray のサブクラスが、別の配列からのビュー・スライスなどで作られたときに呼ばれます。obj が元の配列です。追加した属性を引き継ぐときに使います。obj は None の場合があります。"],
  ["__array_function__", "(func, types, args, kwargs)", "独自の配列型が NumPy の一般関数を受け取るときに使う振り分け用メソッドです。func は関数、types は関係する型、args と kwargs は元の引数です。対応外なら NotImplemented を返せます。"],
  ["__array_priority__", "", "複数種類の配列型を組み合わせた際に、一部の演算で戻り値をどの型で包み直すかを選ぶための優先値です。一般の数値の大小を比較する設定とは異なります。"],
  ["__array_ufunc__", "(ufunc, method, *inputs, **kwargs)", "np.add などの要素ごとの演算を独自型で処理します。ufunc は操作、method は __call__ や reduce などの呼び出し方、inputs は入力、kwargs は out などの追加指定を含みます。未対応なら NotImplemented を返します。"],
  ["__array_wrap__", "(array, context=None, return_scalar=False)", "NumPyが計算結果を独自の配列型へ戻すときに使う仕組みです。array は計算した配列、context は演算情報、return_scalar は対応する版でスカラー化の有無を示します。"]
]) {
  addDictionaryNote("numpy.class." + name, signature, "この項目は配列型が実装する取り決めです。numpy.class を import して呼び出す形式ではありません。\n\n" + description);
}

addDictionaryNote("numpy.dtype.__setstate__ numpy.generic.__setstate__", "(state)",
  "保存された内部状態を復元する際に使われます。state の内容と並びは保存形式と型によって決まります。通常の解析で dtype やスカラーを使うときは、公開コンストラクタや NumPy の保存・読み込み関数を使います。");
addDictionaryNote("numpy.dtype.type", "", "この dtype に対応するNumPyスカラーのクラスです。np.dtype('int32').type は np.int32 に対応します。dtype は配列要素の記述、type は値を作れるクラスです。");
addDictionaryNote("numpy.newaxis", "", "None の別名です。NumPyの添字の中で使うと長さ1の軸を1本追加します。例えば shape=(4,) の a に a[:, np.newaxis] を適用すると shape=(4,1) です。要素数は同じで、列ベクトルの向きが必要な演算に使えます。");
addDictionaryNote("numpy.ma.masked", "", "マスクされた値を表すNumPyの特別な値です。np.ma.is_masked(value) で判定できます。NaN が数値の特殊値なのに対して、マスクは、元のデータとは別に値を使うかどうかを保持します。");
addDictionaryNote("numpy.ma.masked_array.T numpy.ma.MaskedArray.T", "", "対象を転置した配列です。二次元では行と列、一般の多次元では軸の順序を逆にします。データとマスクの両方に同じ変換が適用されます。属性として a.T で参照します。");
addDictionaryNote("numpy.lib.npyio.NpzFile.fid", "", "NPZを読み込むオブジェクトが管理するファイルハンドルに関係する内部情報です。利用者は with np.load(...) as data: で有効期間を管理し、data['配列名'] で配列を取得します。");
addDictionaryNote("numpy.lib.npyio.NpzFile.zip", "", "NPZアーカイブの内部ZIPオブジェクトです。NPZはZIPの中に名前付きのNPYを格納します。通常は data.files で配列名を調べ、data['名前'] で取り出します。");
addDictionaryNote("numpy.matlib", "", "NumPyの matrix を返す処理をまとめた互換用モジュールです。matrix の * は行列積として扱われます。一方、通常の ndarray の * は要素ごとの積で、行列積には @ を使います。新しいコードでは ndarray に揃えると型の違いによる取り違えを避けられます。");
addDictionaryNote("numpy.ma.MaskType.nbytes numpy.record.nbytes", "", "対象のデータ領域が何バイトかを表します。例えば4バイトの型を10要素もつ配列なら40バイトです。コンテナの管理領域や他のオブジェクトが管理する領域をすべて含む数値ではありません。");
addDictionaryNote("numpy.char.chararray.device numpy.ma.masked_array.device numpy.ma.MaskType.device numpy.matrix.device numpy.memmap.device numpy.ndarray.device numpy.recarray.device numpy.record.device", "",
  "配列やスカラーのデータが置かれる計算デバイスの名前を返します。NumPyでは CPU です。対応版で a.device と属性を参照します。メモリマップの元ファイルの場所やファイル名は表しません。");
addDictionaryNote("numpy.polynomial.polynomial.Polynomial.basis_name", "", "多項式クラスが表現に利用する基底の名前を示す内部情報です。基底とは、多項式を係数の組み合わせで表すときの部品です。通常のべき基底とChebyshevなどでは、同じ係数でも表す関数が変わります。利用できる属性はNumPyの版で確認します。");
addDictionaryNote("numpy.polynomial.chebyshev.Chebyshev.symbol numpy.polynomial.hermite.Hermite.symbol numpy.polynomial.hermite_e.HermiteE.symbol numpy.polynomial.laguerre.Laguerre.symbol numpy.polynomial.legendre.Legendre.symbol numpy.polynomial.polynomial.Polynomial.symbol", "",
  "多項式を文字で表示するときの変数名です。通常は x です。この名前は表示と式の表現に使われ、評価するときは p(2) のように数値を渡します。係数や多項式の次数とは区別します。");
addDictionaryNote("matplotlib.ticker.TickHelper.axis", "",
  "目盛り処理が紐づいている軸です。描画領域 Axes の xaxis や yaxis に Locator や Formatter を設定すると、その目盛りがどの軸に対応するかが決まります。同じLocatorを複数軸で共有すると、対象範囲が上書きされるため軸ごとに作ります。");

for (const [prefix, label, context] of [
  ["numpy.nditer", "nditer", "nditer は複数の要素を順に取り出す反復オブジェクトです。この属性が示す範囲や値は、対象配列と現在の反復位置、設定した flags によって変わります。"],
  ["numpy.finfo", "finfo", "np.finfo(np.float32) のように、対象の浮動小数点型から調べます。結果はその型の表現範囲・精度についての情報で、観測値そのものではありません。"],
  ["numpy.random.BitGenerator", "BitGenerator", "乱数を作るための内部状態を持つオブジェクトです。通常のサンプリングでは np.random.default_rng を使います。この属性は内部との連携に使うものです。"],
  ["numpy.random.SeedSequence", "SeedSequence", "乱数の初期状態を再現できるようにするオブジェクトです。元のseedと、spawn() で派生させた系列を区別して扱います。"]
]) {
  for (const [member, purpose] of Object.entries(memberNotes[prefix] ?? {})) {
    addDictionaryNote(prefix + "." + member, "", purpose + "これは " + label + " の属性として参照します。\n\n" + context);
  }
}

for (const name of ["complex192", "float96"]) {
  const entry = "numpy." + name;
  addDictionaryNote(entry, "", supplementalLessonNotes[entry][1] + " ビット数は格納領域で、すべてが仮数の精度という意味ではありません。移植するコードでは np.longdouble など対応する公開型を選び、np.finfo で実際の精度を確認します。");
}

const dictionaryExecution = {
  "builtins.getattr": {
    setup: "例では run に delta_x=500、delta_y=750、note=None の3つの属性があります。属性とは、対象に名前を付けて持たせた値です。",
    trace: [
      ["run = SimpleNamespace(delta_x=500, delta_y=750, note=None)", "値を持つ入れ物を1つ作って run と名付けます。この時点で run.delta_x は500、run.delta_y は750です。"],
      ["axis = 'y'", "文字列 'y' を変数 axis に入れます。この行で run の値は変わりません。"],
      ["name = f'delta_{axis}'", "波括弧の axis を評価し、文字列 'delta_y' を作って変数 name に入れます。"],
      ["value = getattr(run, name)", "Pythonは run が指す対象と name の値 'delta_y' を受け取ります。run の属性を調べて750を返し、その750を value に入れます。"],
      ["print(value)", "value の中身である750が出力欄に表示されます。"]
    ],
    cases: [
      ["getattr(run, 'delta_x')", "750ではなく500を返します。文字列で delta_x を指定したためです。"],
      ["getattr(run, 'delta_z')", "その属性はありません。第3引数を省略しているので AttributeError が発生します。"],
      ["getattr(run, 'delta_z', '未設定')", "'未設定' を返します。run に delta_z を追加する処理は行いません。"],
      ["getattr(run, 'note', '未設定')", "None を返します。note は存在するので、第3引数は戻り値に使われません。"],
      ["getattr(run, name, 0)", "この例の name は 'delta_y' なので、750を返します。第3引数の0は属性が見つからなかった場合の代用です。"],
      ["getattr(run, 1)", "TypeError が発生します。属性名として整数は渡せません。"],
      ["method = getattr('sea', 'upper')", "'sea' の大文字化メソッドを取り出して method に入れます。この段階では 'SEA' はまだ返ってきません。"],
      ["method()", "取得したメソッドを実行し、文字列 'SEA' を返します。"],
      ["getattr({'delta_y': 750}, 'delta_y', None)", "None を返します。辞書の 'delta_y' はキーであって属性ではありません。キーなら {'delta_y': 750}['delta_y'] は750です。"]
    ],
    effect: "通常の属性を読むだけなら、run に属性を追加したり値を書き換えたりしません。属性の取得処理をクラスが独自に定義している場合、その処理は実行されます。"
  },
  "builtins.range": {
    trace: [
      ["values = range(2, 7, 2)", "2を最初の候補にします。7未満である間、候補に2を足して次へ進む指定を作ります。"],
      ["list(values)", "指定から2、4、6を順に取り出してリストにします。次の候補8は7未満ではないので終了します。"]
    ],
    cases: [
      ["list(range(4))", "[0, 1, 2, 3]。開始は0、間隔は1。境界4は入りません。"],
      ["list(range(2, 5))", "[2, 3, 4]。2から5の手前まで。"],
      ["list(range(6, 0, -2))", "[6, 4, 2]。0より大きい間だけ2ずつ減ります。"],
      ["list(range(2, 5, -1))", "[]。減る方向なのに最初の候補2が既に境界5以下です。"],
      ["range(1, 4, 0)", "ValueError。0を足し続けても次の位置へ進めません。"]
    ],
    effect: "range(...) だけでは値を表示せず、リストも作りません。for は指定から一つずつ値を受け取ります。"
  },
  "pathlib.Path.open": {
    setup: "path = Path('dictionary_demo.txt') は、作業フォルダにあるファイルの場所を表します。この代入だけではファイルは作られません。",
    trace: [
      ["with path.open('w', encoding='utf-8') as file:", "書き込み用で開きます。未作成なら作り、既にある場合は開いた時点で中身が空になります。開いたファイルを file で参照できます。"],
      ["    file.write('水温')", "2文字をUTF-8でファイルに書きます。この行が終わっただけでは自動的には改行されません。"],
      ["with path.open('rb') as file:", "前の with を出たので書き込み側は閉じています。同じファイルをバイナリ読み取り用で開き、file.read() は生のバイトを返します。"]
    ],
    cases: [
      ["path.open('r', encoding='utf-8')", "あるファイルを文字として読みます。存在しなければ FileNotFoundError。"],
      ["path.open('w', encoding='utf-8')", "書き込み用。存在すれば開くだけで中身が消えます。"],
      ["path.open('x', encoding='utf-8')", "新規ファイルだけを作って開きます。既存なら FileExistsError。"],
      ["path.open('a', encoding='utf-8')", "ファイルの末尾へ追記します。存在しない場合は作ります。"],
      ["path.open('rb')", "読んだ結果は bytes。b を指定すると encoding は渡せません。"],
      ["path.open('r+', encoding='utf-8')", "読み書きできます。内容を最初から消さず、現在位置から書くとそこを上書きします。"]
    ]
  },
  "numpy.divide": {
    trace: [
      ["x = np.array([8., 6., 9.])\ny = np.array([2., 0., 3.])", "x が分子の配列、y が分母の配列です。同じ位置の値同士が組になります。"],
      ["quotient = np.full(x.shape, np.nan)", "x と同じ形の出力を先に用意し、3か所すべてを NaN にします。"],
      ["np.divide(x, y, out=quotient, where=y != 0)", "まず y != 0 を評価し、[True, False, True] を作ります。次に True の位置だけを割り算し、quotient の先頭に4、末尾に3を書きます。中央は計算を飛ばすので元の NaN が残ります。"],
      ["print(quotient)", "出力欄に [4. nan 3.] が表示されます。"]
    ],
    cases: [
      ["np.divide(8, 2)", "4.0 を返します。"],
      ["np.divide([8, 9], 2)", "分母2を両方の要素に適用して [4. 4.5] を返します。"],
      ["np.divide(x, y, out=quotient, where=y != 0)", "結果は [4. nan 3.]。False の位置は出力先の値を残します。"],
      ["np.divide(x, y, where=y != 0)", "True の位置は計算します。出力先を指定していないため False の位置の値は保証されません。"]
    ],
    effect: "out=quotient を渡すと quotient の内容を書き換えます。出力先が x・y と独立していれば、分子・分母の配列は変わりません。"
  },
  "numpy.mean": {
    setup: "a = np.array([[1, 3, 5], [2, 4, 6]]) は2行3列で、shape は (2, 3) です。",
    cases: [
      ["np.mean(a)", "6要素全部の平均3.5を返します。"],
      ["np.mean(a, axis=0)", "各列で上と下を平均して [1.5 3.5 5.5]。行の方向を集約したので長さ3が残ります。"],
      ["np.mean(a, axis=1)", "各行で横の3個を平均して [3. 4.]。列の方向を集約したので長さ2が残ります。"],
      ["np.mean(a, axis=1, keepdims=True)", "[[3.], [4.]]。軸を長さ1で残すので shape は (2, 1) です。"],
      ["np.mean(a, axis=(0, 1))", "行・列の両方向を集約して3.5を返します。"]
    ],
    effect: "既定では元の a を書き換えません。out= を指定すると、その出力先へ結果を書き込みます。"
  }
};

explainApi("numpy.swapaxes numpy.ndarray.swapaxes",
  "数値を作り直さず、指定した2つの軸の位置だけを入れ替えます。例えば、3次元の観測値を「時間、緯度、経度」から「緯度、時間、経度」の順に見たいときに使います。",
  [["a / self", "元の配列です。np.swapaxes(a, ...) では第1引数に、a.swapaxes(...) ではドットの左に書きます。"],
   ["axis1", "入れ替える一方の軸番号。最初の軸は0です。"], ["axis2", "入れ替えるもう一方の軸番号。-1 は最後の軸です。"]],
  "指定した2軸が入れ替わった配列です。元が通常のNumPy配列なら、同じデータを別の軸順で見る配列（ビュー）が返ります。",
  ["軸0と軸1を交換すると、shape (2, 3, 4) は (3, 2, 4) になります。軸2の長さ4はそのままです。",
   "a の値を書き変える操作ではありません。ただし返ったビューの要素を変更すると、同じデータを使う a からも変更が見えます。独立させるなら .copy() を付けます。",
   "3本以上の軸をまとめて並べ替えるなら transpose を使います。指定できない軸番号はエラーになります。"],
  "import numpy as np\na = np.arange(24).reshape(2, 3, 4)\nb = np.swapaxes(a, 0, 1)\nprint(a.shape, b.shape)\nprint(a[1, 2, 3], b[2, 1, 3])",
  "元の形は (2, 3, 4)、結果は (3, 2, 4)。元の [1, 2, 3] と結果の [2, 1, 3] はどちらも23です。");

explainApi("numpy.transpose numpy.ndarray.transpose",
  "指定した順番に、配列の軸を並べ替えます。2次元では行と列を交換できます。3次元以上ならどの順番にしたいかを番号で指定できます。",
  [["a / self", "処理したい配列です。"], ["axes", "新しい軸順を示す組。例えば (2, 0, 1) は、元の第2軸を先頭、第0軸を2番目、第1軸を最後にします。省略すると軸順を逆にします。"]],
  "元と同じ値で、軸順を変えた配列です。通常は同じデータを参照するビューです。",
  [" shape (2, 3, 4) を axes=(2, 0, 1) で並べ替えると shape (4, 2, 3) です。", "軸は一つずつ使います。(0, 0, 2) のような重複は指定できません。",
   ".T は軸の並びを逆にしたもの。reshape は指定した形に詰め直すものなので、同じ数が並んでいても移動先が異なります。"],
  "import numpy as np\na = np.arange(24).reshape(2, 3, 4)\nprint(np.transpose(a, (2, 0, 1)).shape)\nprint(a.T.shape)", "(4, 2, 3) と (4, 3, 2)。軸の順番の違いが形に表れます。");

explainApi("numpy.argmax numpy.argmin numpy.ndarray.argmax numpy.ndarray.argmin",
  "配列から、最大値または最小値がある場所を探します。値そのものではなく、その場所の番号を返します。",
  [["a / self", "最大・最小を探したい配列です。"], ["axis", "どの軸に沿って探すか。None なら全要素を1列に並べたときの番号です。"],
   ["out / keepdims", "結果を書き込む場所と、集約した軸を長さ1で残すかを指定します。"]],
  "場所を表す整数か整数の配列です。同じ最大値・最小値が複数なら、最初に見つかった位置を返します。",
  ["np.argmax([20, 30, 10]) は1、値を求める np.max(...) は30です。",
   "2次元で axis=1 なら各行の中の列番号が返ります。axis=0 なら各列の中の行番号です。",
   "欠測値を無視したい場合は np.nanargmax / np.nanargmin を使い、全要素がNaNの場合に備えます。"],
  "import numpy as np\na = np.array([[1, 5, 5], [8, 4, 6]])\nprint(np.argmax(a, axis=1))\nprint(np.argmin(a, axis=0))",
  "各行の最大値は列1と列0。各列の最小値は行0、行1、行0です。");

explainApi("numpy.where",
  "条件が真か偽かで、配列の要素ごとにどちらの値を使うか選びます。また、条件だけを渡して真になる位置を調べる形もあります。",
  [["condition", "値ごとの条件。例えば a < 0 で、負の場所がTrueになります。"], ["x / y", "真なら使う値と偽なら使う値。配列や単独の数値を指定できます。両方を渡すか、両方を省略します。"]],
  "3つ渡す形では、選んだ値を並べた配列です。条件だけの形では、Trueの位置を軸ごとにまとめた組が返ります。",
  ["np.where(a < 0, 0, a) は負の値を0に置き換えた配列を返します。元の a は変わりません。",
   "np.where(a < 0) は負の値そのものではなくその位置です。値を取り出すには a[a < 0] と書けます。",
   "np.where(condition, f(), g()) の f() と g() はどちらも先に評価されます。ゼロ除算を避ける例では np.divide の where= を使えます。"],
  "import numpy as np\na = np.array([-2, 3, -1, 7])\nprint(np.where(a < 0, 0, a))\nprint(np.where(a < 0)[0])\nprint(a)", "置き換え後は [0 3 0 7]、負の位置は [0 2]。元の a は [-2 3 -1 7] です。");

explainApi("numpy.concatenate numpy.stack",
  "複数の配列を1つにまとめます。concatenate は既にある方向に並べ、stack は配列を入れる新しい方向を作ります。",
  [["arrays / a", "まとめる配列の並び。タプルやリストに入れて渡します。"],
   ["axis", "concatenate は結合する既存の軸。stack は新しく作る軸をどこに入れるかです。"],
   ["out / dtype / casting", "出力先、出力型、型変換の許可を選べます。out と dtype を同時に指定できない場合があります。"]],
  "結合された配列が返ります。どの軸を使うかで、結果の形が変わります。",
  ["形 (3,) の配列2つを concatenate すると (6,) になります。同じものを stack(..., axis=0) すると (2, 3) です。",
   "stack に渡す配列は同じ形が必要です。concatenate では結合する軸以外の長さが合っている必要があります。",
   "concatenate(..., axis=None) は元の配列をそれぞれ1次元にしてからつなぎます。"],
  "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(np.concatenate((a, b)))\nprint(np.stack((a, b), axis=0))\nprint(np.stack((a, b), axis=1).shape)", "1次元の6要素、2行3列、軸1でまとめたときの形 (3, 2) の順に表示されます。");

explainApi("numpy.cumsum numpy.ndarray.cumsum",
  "左から順に値を足し、途中までの合計を全部残します。格子の幅が [2, 3, 4] なら、端までの距離は 2、2+3、2+3+4 です。",
  [["a / self", "順に足す値の配列。"], ["axis", "どの軸に沿って足すか。None なら配列全体を1列の値として扱います。"],
   ["dtype", "足し算や結果に使う数値型です。"], ["out", "結果を書き込むための配列を指定できます。"]],
  "各位置までを足した配列です。常に合計が1つだけ出る np.sum と違い、途中の値を残します。",
  ["[2, 3, 4] なら [2, 5, 9] です。開始地点0も座標に含めるなら、結果に0を別途足すのではなく先頭に追加します。",
   "同じ形の表で axis=0 は各列を縦に、axis=1 は各行を横に足していきます。",
   "NaN を普通に加えると以降の合計も NaN になります。欠測を0扱いにできる場合は np.nancumsum が使えます。"],
  "import numpy as np\nwidth = np.array([2., 3., 4.])\nedges = np.concatenate(([0.], np.cumsum(width)))\nprint(edges)", "[0. 2. 5. 9.]。先頭の0は開始位置で、残りは各セルの終わりの位置です。");

explainApi("numpy.meshgrid",
  "横座標の一覧と縦座標の一覧から、各格子点の座標を表す配列を作ります。例えば (x=2, y=10) のようなすべての組み合わせをまとめて計算できます。",
  [["*xi", "軸ごとの1次元座標。2次元なら横の x と縦の y を別々に渡します。"],
   ["indexing", "'xy' は2次元で結果を (yの長さ, xの長さ) にします。'ij' は入力順に (xの長さ, yの長さ) にします。"],
   ["sparse", "Trueにすると、繰り返し部分を縮めた形で作ります。"], ["copy", "Trueならデータをコピーします。"]],
  "各軸の座標を入れた配列の組です。2軸なら X, Y の2つに受け取れます。",
  ["座標の数が違うと 'xy' と 'ij' で形がはっきり変わります。",
   "sparse=True では返った配列の形が別々ですが、X+Y のように演算すると形を補って計算できます。"],
  "import numpy as np\nx = [1, 2, 3]\ny = [10, 20]\nX, Y = np.meshgrid(x, y)\nprint(X)\nprint(Y)\nprint(X + Y)", "横の [1 2 3] は2行で繰り返されます。縦の10と20は、各行の3列に対応します。");

explainApi("numpy.loadtxt",
  "文字で書かれた数表を読み込み、数値に変換して配列にします。1行が表の1行、区切り記号で分けた値が各列になります。",
  [["fname", "読み込むファイルのパス、または読み取り可能なファイルです。"], ["dtype", "変換する型。既定では浮動小数点数です。"],
   ["delimiter / comments", "列の区切り文字とコメントの印。CSVでは delimiter=',' と書きます。"],
   ["skiprows / max_rows", "先頭で読み飛ばす行数と、取り込むデータ行数の上限です。"],
   ["usecols", "取り出す列番号。先頭列は0です。"], ["unpack / ndmin", "各列を別々に受け取るか、最低いくつの軸を持たせるかを指定します。"],
   ["converters / encoding / quotechar / like", "個別の文字変換、文字コード、引用符、別の配列型に合わせた読み込みを指定できます。"]],
  "読み取った値が並ぶ配列です。数値に変換できないセルや不揃いな行があるとエラーになることがあります。",
  ["見出しが1行ある場合には skiprows=1。usecols=(0, 2) は1列目と3列目だけを選びます。",
   "欠けたセルを決めた値で補いたいときは、np.genfromtxt など欠測に対応する読み方を選べます。"],
  "from io import StringIO\nimport numpy as np\nsource = StringIO('day,temp\\n0,21\\n1,23')\nprint(np.loadtxt(source, delimiter=',', skiprows=1))",
  "1行目の見出しを飛ばし、数値にした2行2列の表を表示します。");

explainApi("pathlib.Path.glob pathlib.Path.rglob",
  "フォルダの中から、名前のパターンに合うファイルやフォルダを探します。個別の名前を列挙せずに、解析対象をまとめて探せます。",
  [["self", "探し始めるフォルダを表す Path です。"], ["pattern", "名前のパターン。*.csv は拡張子が .csv のものに合います。"]],
  "見つけた場所を1つずつ返します。結果を再利用したい場合にはリストにします。返される順番を揃えたい場合は sorted を使います。",
  ["glob('*.csv') は直下。rglob('*.csv') や glob('**/*.csv') は下のフォルダも探します。",
   "一致するものがファイルと限らないので、必要なら p.is_file() を確認します。",
   "大文字・小文字やシンボリックリンクの扱いは、OSとPythonの版によって異なります。"],
  "from pathlib import Path\nroot = Path('glob_demo')\nnested = root / 'sub'\nnested.mkdir(parents=True, exist_ok=True)\n(root / 'a.csv').touch()\n(nested / 'b.csv').touch()\nprint(sorted(p.name for p in root.glob('*.csv')))\nprint(sorted(p.name for p in root.rglob('*.csv')))",
  "直下は ['a.csv']、下のフォルダまで探すと ['a.csv', 'b.csv'] です。");

explainApi("numpy.clip numpy.ndarray.clip",
  "決めた範囲に収めます。範囲より小さい値は下限に、範囲より大きい値は上限にし、その間の値はそのまま使います。",
  [["a / self", "範囲を制限したい数値や配列です。メソッドではドットの左に書いた配列が対象です。"],
   ["a_min / a_max", "含める範囲の下限と上限。片方を None にするとその側を制限しません。"],
   ["out", "結果を書き込む配列。省略した場合は新しい結果が返ります。"]],
  "上下限を超えた要素だけを境界の値に変えた配列または数値です。全要素は残り、要素の数や形は基本的に維持されます。",
  ["[-2, 4, 20] を0以上10以下にすると [0, 4, 10] です。範囲外の値を削除する処理ではありません。",
   "下限を上限より大きくすると、結果は上限の値になります。範囲を間違えないように指定前に比較します。",
   "out=a と指定すると元の配列へ書き戻します。新しい版の NumPy では min= / max= と書ける場合もあります。"],
  "import numpy as np\na = np.array([-2, 4, 20])\nprint(np.clip(a, 0, 10))\nprint(np.clip(a, 0, None))\nprint(a)", "両端を制限すると [0 4 10]、下限だけなら [0 4 20]。元の a は [-2 4 20] のままです。");

explainApi("numpy.add",
  "同じ位置にある値同士を足します。例えば [1, 2] と [10, 20] なら、左同士と右同士を別々に足します。",
  [["x1 / x2", "足し合わせる2つの入力です。片方が単独の数値なら、各位置で同じ数を使えます。"],
   ["out", "出力先。指定するとそこに書き込み、省略すると結果を新しく用意します。"],
   ["where", "どの位置を足すかを示す真偽値です。False の位置は、用意した out の値がそのまま残ります。"]],
  "対応する位置で足した値です。配列同士なら要素ごとの結果の配列が返ります。",
  ["リスト [1, 2] + [10, 20] は結合ですが、np.add は [11, 22] になります。",
   "片方の長さが合わない場合は、ブロードキャストできるかを確認します。例えば長さ2と長さ3の1次元配列はそのまま足せません。"],
  "import numpy as np\nprint(np.add([1, 2], [10, 20]))\nprint(np.add([1, 2], 10))", "[11 22] と [11 12]。");

explainApi("numpy.allclose",
  "2組の数値を場所ごとに比べ、差が認めたい範囲の中にすべて収まるか調べます。小数の計算には丸めの誤差があるため、厳密な一致ではなく許容できる差を基準にできます。",
  [["a / b", "比較する2つの配列や数値。b を基準に、位置ごとの差を測ります。"],
   ["atol", "基準が0に近い場合にも許す、値の単位で指定する差。"],
   ["rtol", "基準 b の大きさに比例して許す差。0.01 は基準の1%です。"],
   ["equal_nan", "True にすると同じ位置で両方がNaNなら一致とみなします。既定はFalseです。"]],
  "すべての比較が範囲内なら True、1つでも超えれば False を返します。",
  ["見る条件は abs(a-b) <= atol + rtol*abs(b) です。基準を b とするため、a と b を入れ替えると結果が変わる場合があります。",
   "0に近い測定値を比べるときは、観測値の単位で許容できる絶対差を atol に入れます。",
   "要素ごとの結果が欲しければ np.isclose を使います。配列全体の厳密一致を確認したいときとは目的が異なります。"],
  "import numpy as np\na = [10.02, 4.01]\nb = [10., 4.]\nprint(np.allclose(a, b, atol=.03, rtol=0))\nprint(np.allclose(a, b, atol=.015, rtol=0))", "差は約0.02と0.01です。0.03までなら True、0.015までなら先頭の差が大きくて False です。");

explainApi("numpy.unique",
  "同じ値が何回もある配列から、種類ごとに1つだけ取り出します。追加の指定をすると、出現回数や元の位置も受け取れます。",
  [["ar", "重複する値を調べる配列。"], ["return_index", "Trueなら、各種類が最初に出た元の位置も返します。"],
   ["return_inverse", "Trueなら、種類の一覧から元の並びを戻すための位置番号も返します。"],
   ["return_counts", "Trueなら、各種類が何個あったかも返します。"],
   ["axis", "既定では全要素をまとめます。例えば2次元で axis=0 とすると行全体を比較し、同じ行を重複として扱います。"],
   ["equal_nan", "Trueなら複数のNaNを1種類として扱います。"]],
  "種類を並べた配列です。追加の指定があれば、指定に応じて複数の配列を組にして返します。通常の結果は小さい順に並びます。",
  ["[5, 3, 5, 3, 5] では、値の種類が [3, 5]、回数はそれぞれ [2, 3] です。",
   "最初の位置と出現回数は別の指定です。return_index と return_counts はそれぞれ別の値を追加します。"],
  "import numpy as np\na = np.array([5, 3, 5, 3, 5])\nvalues, counts = np.unique(a, return_counts=True)\nprint(values, counts)", "[3 5] [2 3]。3が2回、5が3回出ています。");

explainApi("numpy.searchsorted numpy.ndarray.searchsorted",
  "小さい順に並んだ配列の中で、指定の値を差し込んでも順序が崩れない位置を調べます。配列へ値を入れる操作ではありません。",
  [["a / self", "基準になる小さい順の1次元配列。"], ["v", "差し込みたい値。1個でも複数でも指定できます。"],
   ["side", "同じ値がある場合の位置。'left' なら同じ値の先頭の前、'right' なら同じ値が終わった後です。"],
   ["sorter", "元の配列が並べ替えられていない場合に、小さい順の位置を示す添字の一覧を渡します。"]],
  "元の並びを壊さずに挿入できる位置番号です。先頭の前なら0、末尾の後なら配列の長さを返します。",
  ["[2, 4, 4, 9] に4を入れる位置は、'left' では1、'right' では3です。",
   "値が含まれているかを調べるには、返った位置が配列の範囲内か、そこの値が探した値と同じかを別に確認します。"],
  "import numpy as np\na = np.array([2, 4, 4, 9])\nprint(np.searchsorted(a, 4, side='left'))\nprint(np.searchsorted(a, 4, side='right'))\nprint(np.searchsorted(a, [0, 10]))", "1、3、[0 4]。配列 a はそのままです。");

explainApi("numpy.dot numpy.ndarray.dot",
  "入力の次元によって決まる積を計算します。数値を並べた1次元の配列2本なら、同じ位置同士を掛けて全部足した数を返します。",
  [["a / b", "掛け合わせる2組の値。ベクトル同士は同じ長さが必要です。"], ["out", "既に用意した配列に結果を書き込みたい場合に指定します。"]],
  "1次元同士なら内積の数値、2次元同士なら行列積の配列です。高次元では処理する軸を確認します。",
  ["[1,2] と [3,4] の内積は 1×3+2×4 = 11 です。",
   "2次元なら左側の行と右側の列ごとに同じ計算をします。コードで行列積を表したいなら A @ B も使えます。",
   "複素数で片方を共役にしてから内積を求める場合は np.vdot など目的の規則を持つ関数を選びます。"],
  "import numpy as np\nprint(np.dot([1, 2], [3, 4]))\nprint(np.dot([[1, 2], [3, 4]], [10, 20]))", "11 と [50 110]。");

explainApi("numpy.convolve",
  "2つの1次元配列をずらしながら組み合わせ、重なる位置の値同士を掛けて足します。信号をならしたり、周囲の値を決めた重さで混ぜたりできます。",
  [["a / v", "処理する1次元の値と、掛け合わせる重みなどの1次元の値。"], ["mode", "端でどの位置まで計算するかを選びます。"]],
  "ずらした位置ごとの合計が並ぶ配列です。v は向きを反転してからずらしながら重ねます。",
  ["'full' は少しでも重なる全範囲を返します。長さN、Mの入力なら結果はN+M−1です。",
   "'same' は長い方と同じ長さにして返します。端では全部の重みが重ならない場合があります。",
   "'valid' は短い配列が完全に重なる範囲だけです。長さは max(N,M)−min(N,M)+1 です。"],
  "import numpy as np\na = [1, 2, 3]\nw = [.5, .5]\nfor mode in ['full', 'same', 'valid']:\n    print(mode, np.convolve(a, w, mode=mode))", "両端までなら [0.5 1.5 2.5 1.]、長さ3なら [0.5 1.5 2.5]、2点ずつ完全に重なる範囲なら [1.5 2.5]。");

explainApi("matplotlib.pyplot.scatter",
  "相手になる横と縦の値を1組ずつ取り、点として描きます。例えば1日分の気温と水温を、1つの点にできます。",
  [["x / y", "横軸の値と縦軸の値。同じ位置にある2つの値が1点の座標です。"],
   ["s", "点の面積。数値1個なら全部同じ、配列なら点ごとに変えられます。"],
   ["c / color", "点の色や、色に変換する数値。全部同じ色なら color='red' のように書けます。"],
   ["marker / alpha", "点の形と透明度。"], ["cmap / norm", "数値を色にする場合の色の並びと対応する範囲を指定します。"]],
  "描いた点の集まりを表すオブジェクトを返します。図には点が追加され、元の気温や水温の配列は変わりません。",
  ["折れ線のように点を結びません。変数の関係や分布を見たい場合に使います。",
   "x と y の要素数は対応させます。横軸・縦軸の名前と単位を付けると図だけで内容が分かります。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.scatter([10, 15, 20], [11, 18, 21], s=[20, 40, 80], color='navy')\nax.set(xlabel='Air temperature (C)', ylabel='Sea temperature (C)')",
  "(10, 11)、(15, 18)、(20, 21) の3点が描かれます。最後の点が最も大きく表示されます。");

explainApi("builtins.type",
  "1つの値から型を調べます。型は、その値が整数・文字列・リストなどどの種類で、どんな操作ができるかを決めます。",
  [["object", "型を調べたい値です。"], ["name / bases / namespace", "3引数の形では、新しいクラスの名前、引き継ぐクラスの組、そのクラスで最初に持つ値の辞書を指定します。"]],
  "1引数ならその値の型、3引数なら新しく作ったクラスを返します。",
  ["type(3) は int、type('3') は str です。表示が似ていても '3' を足し算に使うには、先に int('3') のように変換します。",
   "継承している型も含めて確認したいときは isinstance(...) を使います。type(...) は値そのものの型です。"],
  "print(type(3).__name__, type('3').__name__)\nprint(type([3]).__name__)", "int str、次の行に list。");

addDictionaryNote("builtins.super", "(type, object_or_type=None)",
  "クラスが引き継いだメソッドを、Pythonが定めた探索順序の次の段階から探すための対象です。例えば子クラスの初期化で super().__init__(...) と書くと、子クラスの次に探索されるクラスの初期化を呼べます。メソッドの中では super() と引数を省略できます。複数のクラスから引き継ぐ場合には、単に「直接の親を指定する」操作とは動きが異なります。");
addDictionaryNote("sys.__interactivehook__", "",
  "対話型のPythonを開始するとき、利用者の入力を受ける前に呼ばれるよう設定できる関数です。端末でPythonを起動したときに、入力履歴などの準備に使われます。スクリプトの全行の前に呼ばれる処理ではありません。");
addDictionaryNote("sys._xoptions", "",
  "Pythonの起動時に -X で渡した追加の設定を、名前ごとに調べる辞書です。どんな -X の名前が使えるかは、Pythonの版により異なります。通常のimport文の引数ではありません。");
addDictionaryNote("sys.modules", "",
  "すでに読み込んだモジュールを、名前から探せる辞書です。例えば import csv の後なら sys.modules['csv'] で読み込まれたモジュールが得られます。要素を消しても、そのモジュールを既に使っている場所の参照が直ちに消えるわけではありません。");
addDictionaryNote("sys.path_importer_cache", "",
  "モジュールを探したパスごとに、見つける処理を保存する辞書です。次回も同じパスを探すとき、探し方を最初から決め直さずに使えます。読み込んだモジュールそのものは sys.modules に保存されます。");
addDictionaryNote("numpy.ctypeslib", "",
  "Pythonの ctypes と NumPy を組み合わせるための道具です。例えばC側のメモリをNumPyの配列として扱うときに使います。メモリをコピーせずに共有する形では、一方の書き換えがもう一方からも見えます。");
addDictionaryNote("numpy.typing.ArrayLike", "",
  "配列そのものや、配列へ変換できる値を表す型の目印です。例えば関数がリストでもNumPyの配列でも受け取ることを、コードを読む人や型を検査する道具に伝えるために使います。この名前だけで値を配列に変換するわけではありません。");
addDictionaryNote("numpy.typing.DTypeLike", "",
  "配列の要素型を指定できる値を表す型の目印です。例えば np.float64 や 'float64' を受け取る引数に使います。この目印は、入力を実行時に別の型へ変換する処理ではありません。");
addDictionaryNote("numpy.ma.masked_array.take numpy.ma.MaskedArray.take", "(indices, axis=None, out=None, mode='raise')",
  "位置番号を指定して配列の要素を選び、対応する欠測マスクも取り出します。indices は選ぶ位置、axis はどの方向の位置を指定するかです。axis=None のときは値を1列に並べた場合の位置を使います。範囲外の番号の扱いを mode で選べます。");

explainApi("builtins.list.pop",
  "リストの指定した位置から値を一つ取り出します。その位置から値を取り除き、後ろの値を左へ詰めます。",
  [["index", "省略すると最後の位置を使います。pop(0) は先頭、pop(-1) は最後です。添字は整数です。"]],
  "取り出した値がそのまま返ります。元のリストは一つ短くなります。",
  ["空のリストでは IndexError: pop from empty list。値があるリストでも範囲外の位置なら IndexError: pop index out of range です。",
   "values[0] は値を読むだけです。values.pop(0) は読み出しと取り除きを一度に行います。"],
  "times = [0, 10, 20]\nlast = times.pop()\nfirst = times.pop(0)\nprint(last, first, times)", "20 0 [10]");

explainApi("builtins.list.remove",
  "リストの中で指定した値に最初に出会った場所から、その値を一つ消します。",
  [["value", "消したい値を一つ、位置指定で渡します。数の0を渡したときは、添字0ではなく値0を探します。"]],
  "戻り値は None です。変更した元のリストを読むと、見つかった一個だけが消えています。",
  ["値がなければ ValueError: list.remove(x): x not in list です。場所で消したい場合は pop または del を使います。"],
  "readings = [0, 10, 0]\nresult = readings.remove(0)\nprint(readings, result)", "[10, 0] None");

explainApi("builtins.list.count",
  "リスト内で指定した値と等しい要素がいくつあるかを数えます。",
  [["value", "探したい値です。たとえば数の0を渡すと、0と等しい要素を数えます。"]],
  "該当する個数を整数で返します。元のリストは変更しません。",
  ["一件もない場合や空のリストでは0です。最初の位置を知りたい場合は index を使います。"],
  "values = [0, 10, 0]\nprint(values.count(0), values.count(20))", "2 0");

explainApi("builtins.list.index",
  "リストの中で指定した値が最初に現れる位置を整数で返します。",
  [["value", "調べる値を最初に渡します。"], ["start", "省略すると先頭から探します。値を渡すとその位置から始めます。"], ["stop", "指定した位置の手前まで探します。省略すると末尾まで含めます。"]],
  "元のリストを左端から0と数えた、最初に見つかった位置です。リストは変更しません。",
  ["開始・終了も位置で渡します。2番目の引数に1を渡すと、位置0を飛ばします。探す範囲に値がなければ ValueError です。"],
  "times = [10, 20, 10]\nprint(times.index(10), times.index(10, 1))", "0 2");

// 研究同期 ab35249 の文書ツール
explainApi("urllib.parse",
  "URLを部分に分け、%で表した文字も元の文字へ戻せるモジュールです。",
  [],
  "目的に応じて urlsplit や unquote を選びます。",
  ["ホストとパスを分けるなら urlsplit、%20 を空白へ戻すなら unquote です。"],
  "from urllib.parse import urlsplit\nprint(urlsplit('https://example.com/run?case=2').path)",
  "/run");
explainApi("urllib.parse.urlsplit",
  "URLから方式、ホスト、パス、問い合わせ、末尾の位置指定を分けます。",
  [["url", "分けたいURLの文字列を渡します。"]],
  "分かれた部分を .scheme、.netloc、.path、.query、.fragment で読めます。",
  ["パスにある %20 の文字の解読は unquote を使います。"],
  "from urllib.parse import urlsplit\nresult = urlsplit('https://example.com/maps/a?case=2')\nprint(result.path, result.query)",
  "/maps/a case=2");
explainApi("urllib.parse.unquote",
  "URL中の % と16進数で表した文字を元へ戻します。",
  [["string", "変換したい文字列。例えば sea%20level です。"], ["encoding", "バイトを文字に直す方式。既定は UTF-8 です。"]],
  "指定部分を解読した文字列が返ります。",
  ["+ を空白に変える場合は unquote_plus を使います。"],
  "from urllib.parse import unquote\nprint(unquote('sea%20level'))",
  "sea level");
explainApi("latex2mathml.converter",
  "LaTeXで書いた数式を、HTMLの中で数式を表せるMathMLに変換するモジュールです。",
  [],
  "convert に数式を渡すと、MathMLの文字列を受け取ります。",
  ["読むだけの項目です。このブラウザにはパッケージがありません。"],
  "",
  "");
explainApi("latex2mathml.converter.convert",
  "LaTeX式から、分数や添字の関係を保持したMathMLを作ります。",
  [["latex", "変換する式の文字列。例は r\"\\frac{1}{2}\" です。"]],
  "分数なら、分子と分母を含む <mfrac> 要素を持つ文字列が返ります。",
  ["読むだけの例。外部パッケージがあるPCでは convert(r\"\\frac{1}{2}\") と書きます。このブラウザには latex2mathml がありません。"],
  "",
  "");
explainApi("fnmatch",
  "ファイル名などをワイルドカード付きの書き方で調べるモジュールです。",
  [],
  "合えば True、合わなければ False を返す関数を使えます。",
  ["* は0文字以上に、? は1文字に一致します。"],
  "from fnmatch import fnmatchcase\nprint(fnmatchcase('case.csv', '*.csv'))",
  "True");
explainApi("fnmatch.fnmatchcase",
  "文字列全体がファイル名のパターンに合うか、大文字と小文字を区別して調べます。",
  [["name", "調べるファイル名。"], ["pat", "*.csv のようなパターン。"]],
  "一致した場合に True を返します。",
  ["*.csv は a.csv に合い、a.CSV には合いません。"],
  "from fnmatch import fnmatchcase\nprint(fnmatchcase('a.CSV', '*.csv'))",
  "False");
explainApi("zlib",
  "バイト列を圧縮したり、転送時に変わっていないかを確かめる短い値を作ったりします。",
  [],
  "compress と crc32 は別々の働きです。",
  ["元に直すには decompress、内容の変化を簡易に調べるには crc32 を使います。"],
  "import zlib\ndata = b'123456789'\nprint(zlib.decompress(zlib.compress(data)) == data)",
  "True");
explainApi("zlib.compress",
  "バイト列をzlib形式に圧縮します。",
  [["data", "圧縮するバイト列。"], ["level", "圧縮の強さ。0は圧縮を抑え、9は強い圧縮です。"]],
  "圧縮済みの bytes を返します。",
  ["既定の形式は zlib.decompress に渡せます。"],
  "import zlib\ndata = b'ABC' * 20\nprint(zlib.decompress(zlib.compress(data)) == data)",
  "True");
explainApi("zlib.crc32",
  "バイト列から、内容の変化を検査するための32ビット整数を計算します。",
  [["data", "確認するバイト列。"]],
  "0以上の整数が返ります。",
  ["CRC32で改変の可能性は調べられますが、相手の認証には使いません。"],
  "import zlib\nprint(zlib.crc32(b'123456789'))",
  "3421780262");
explainApi("struct",
  "整数や小数を、バイトの個数と順番を指定して読み書きするモジュールです。",
  [],
  "pack で数をバイト列へ、unpack で元へ直します。",
  ["保存形式に合わせて大きさやバイト順を指定します。"],
  "import struct\nprint(struct.pack('>H', 258).hex())",
  "0102");
explainApi("struct.pack",
  "指定の形式で、数値などをバイト列に並べます。",
  [["format", "例の >H は先頭を上位バイトにする符号なし16ビット整数です。"], ["values", "形式の並びに合わせて値を渡します。"]],
  "各値のバイトをつないだ bytes を返します。",
  ["258 は16進数で0102です。>H なら01、02の順になります。"],
  "import struct\nprint(struct.pack('>H', 258).hex())",
  "0102");
explainApi("concurrent.futures.as_completed",
  "投入順にかかわらず、終わった処理の結果を順に取り出せるようにします。",
  [["fs", "対象の Future の並び。"], ["timeout", "受け取りを待つ上限の秒数。省略できます。"]],
  "完了した Future を渡す反復可能な値を返します。",
  ["投入順の出力が必要な場合は、処理を並べ直します。すでに完了した値の相互の順序には依存しません。"],
  "from concurrent.futures import Future, as_completed\none = Future()\none.set_result('done')\nprint([item.result() for item in as_completed([one])])",
  "['done']");
explainApi("os.replace",
  "ファイル名や場所を変更し、移動先に同名のファイルがある場合は置き換えます。",
  [["src", "移動する元のファイル。"], ["dst", "移動先の名前。"]],
  "成功すると None を返し、元の名前からは読めなくなります。",
  ["一時ファイルを完成させてから本番の名前に置き換える場合に使えます。"],
  "import os\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as d:\n    src = Path(d) / 'draft.txt'\n    dst = Path(d) / 'current.txt'\n    src.write_text('new')\n    os.replace(src, dst)\n    print(dst.read_text())",
  "new");
explainApi("os.utime",
  "ファイルを最後に読んだ時刻と更新した時刻を変更します。",
  [["path", "対象ファイルの場所。"], ["times", "アクセス時刻と更新時刻を、1970年からの秒の組で渡します。"]],
  "時刻を変更し、None を返します。",
  ["同じ秒を2回渡すとアクセス時刻と更新時刻をそろえられます。"],
  "import os\nfrom tempfile import NamedTemporaryFile\nwith NamedTemporaryFile() as f:\n    os.utime(f.name, (1700000000, 1700000000))\n    print(int(os.stat(f.name).st_mtime))",
  "1700000000");
explainApi("shutil.copy2",
  "ファイルの中身と、更新時刻など保存できる追加情報をコピーします。",
  [["src", "コピー元のファイル。"], ["dst", "コピー先の場所。"]],
  "コピー先を表すパスを返します。",
  ["中身だけを扱う場合は copyfile も使えます。"],
  "from pathlib import Path\nfrom shutil import copy2\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as d:\n    src = Path(d) / 'input.txt'\n    dst = Path(d) / 'copy.txt'\n    src.write_text('data')\n    copy2(src, dst)\n    print(dst.read_text())",
  "data");
explainApi("hashlib.sha1",
  "バイト列からSHA-1の要約値を作ります。",
  [["data", "要約値を計算するバイト列。"]],
  "hexdigest() を呼ぶと16進数の文字列にできます。",
  ["古いファイルの照合形式と合わせる用途があります。改変対策にはより強い方式を選びます。"],
  "from hashlib import sha1\nprint(len(sha1(b'abc').hexdigest()))",
  "40");
explainApi("time.monotonic",
  "途中で時計を合わせても逆戻りしない経過時間用の時計を読みます。",
  [],
  "単位は秒の浮動小数点数です。二回の差を使います。",
  ["カレンダー上の時刻を得る場合は、この時計では扱いません。"],
  "from time import monotonic\nstart = monotonic()\nprint(monotonic() >= start)",
  "True");
explainApi("datetime.date.today",
  "実行する環境の現地時刻に基づき、今日の日付を返します。",
  [],
  "date の値が返り、年は .year、月は .month、日は .day で読めます。",
  ["毎回同じ日付を使う例は date(2026, 12, 15) のように固定します。"],
  "from datetime import date\nprint(isinstance(date.today(), date))",
  "True");
