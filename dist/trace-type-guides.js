const generatorTypeExample = `def depths():
    yield 10
    yield 20

pending = depths()
print(next(pending))
print(next(pending))
print(next(pending, '終了'))`;

const traceTypeGuides = new Map(Object.entries({
  ...coveragePlotTypeGuides,
  ...coverageRandomTypeGuides,
  excel: ["列をカンマで区切るCSV設定", "csv.excel() で作る設定には、列を分ける文字や、値を囲う引用符の決まりが入っています。", "import csv\nsettings = csv.excel()\nprint(repr(settings.delimiter))\nprint(next(csv.reader(['A,3'], dialect=settings)))", "区切り文字は ',' です。'A,3' をカンマで分け、文字列のリスト ['A', '3'] が得られます。"],
  excel_tab: ["列をタブで区切るCSV設定", "csv.excel_tab() は、カンマの代わりにタブを列の境目として使う設定です。", "import csv\nsettings = csv.excel_tab()\nprint(repr(settings.delimiter))\nprint(next(csv.reader(['A\\t3'], dialect=settings)))", "区切り文字は '\\t' です。A と 3 の間のタブで行が分かれ、['A', '3'] が得られます。"],
  Zero: ["SymPyで正確に扱う0", "数式を扱うSymPyで値がちょうど0になるときの数です。", "from sympy import Integer\nremaining = Integer(4) - Integer(4)\nprint(remaining)", "同じ整数同士を引くので、結果はちょうど0です。出力欄には 0 と表示されます。"],
  Boat: ["演習で作った調査船の値", "Boat に船の名前を渡して作ります。作った船はそれぞれ name という項目に自分の名前を持ちます。", "class Boat:\n    def __init__(self, name):\n        self.name = name\n\nboat = Boat('調査船')\nprint(boat.name)", "Boat に '調査船' を渡して作った値が boat です。boat.name を読むと '調査船' が返るので、調査船 と表示されます。"],
  Buoy: ["演習で作った水上の目印の値", "Buoy に目印の名前を渡して作ります。作った目印はそれぞれ name という項目に自分の名前を持ちます。", "class Buoy:\n    def __init__(self, name):\n        self.name = name\n\nbuoy = Buoy('湾の目印')\nprint(buoy.name)", "Buoy に '湾の目印' を渡して作った値が buoy です。buoy.name を読むと '湾の目印' が返るので、湾の目印 と表示されます。"],
  Run: ["KINACOの実験設定を読む値", "演習の模擬版では、実験設定の代わりに x・y・z 方向の格子幅を 2、3、1 に固定しています。",
    "class Run:\n    def __init__(self, path):\n        self.delta_x, self.delta_y, self.delta_z = 2, 3, 1\n\nrun = Run('RUNINFO')\nprint(getattr(run, 'delta_x'))",
    "Run の丸括弧に文字列 'RUNINFO' を渡します。この模擬版で run が持つ delta_x は 2 なので、getattr が整数 2 を返し、出力欄に 2 と表示されます。"],
  generator: ["ジェネレーター", "次を求められるたびに、途中から処理を再開して値を1つ渡します。", generatorTypeExample,
    "pending = depths() は、どこまで進んだかを覚えるための値を作ります。処理の中身は最初の next(pending) で動き、最初の yield で 10 を渡して止まります。2回目は続きから 20 を渡します。3回目には値が尽き、ここでは指定した '終了' が返ります。代わりの値を省略すると StopIteration が発生します。同じ pending をもう一度使っても10には戻らず、depths() と呼び直すと最初から進められます。"],
  Generator: ["NumPyの乱数を作る道具", "指定した範囲から値を選ぶなど、乱数を使う計算を行います。", "import numpy as np\nrng = np.random.default_rng(42)\nrng.integers(0, 10, size=3).tolist()", "整数0以上10未満から3個選び、この設定では [0, 7, 6] を得ます。42は乱数の並びを再現するための初期値です。"],
  RandomState: ["従来方式のNumPyの乱数を作る道具", "乱数を使う古いコードで、次にどの値を作るかを覚えます。", "import numpy as np\nrng = np.random.RandomState(1)\nrng.randint(0, 10, size=3).tolist()", "初期値を1にすると、この設定では [5, 8, 9] が得られます。"],
  list_iterator: ["リストの次の要素を渡す値", "元のリストのどこまで読んだかを覚えます。", "it = iter([10, 20])\nnext(it), next(it)", "(10, 20) です。1回目で10、2回目で20を読み、次の位置は末尾です。"],
  list_reverseiterator: ["リストを末尾から読む値", "次の要素を、右から左へ1個ずつ渡します。", "it = reversed([10, 20])\nnext(it), next(it)", "(20, 10) です。元のリストはそのままです。"],
  reversed: ["並びを末尾から読む値", "後ろから順番に、次の要素を1個ずつ渡します。", "it = reversed('AB')\nnext(it), next(it)", "('B', 'A') です。"],
  enumerate: ["番号と値を組にして渡す値", "次の要素の前に、自分で指定した開始番号から番号を振ります。", "it = enumerate(['海', '湾'], start=1)\nnext(it), next(it)", "((1, '海'), (2, '湾')) です。"],
  zip: ["同じ位置の要素を組にして渡す値", "複数の並びから同じ位置にある値を集めます。", "it = zip(['海', '湾'], [10, 20])\nnext(it), next(it)", "(('海', 10), ('湾', 20)) です。"],
  map: ["値を1つずつ計算し直して渡す値", "次が必要になったとき、その値を関数へ渡します。", "it = map(int, ['10', '20'])\nnext(it), next(it)", "(10, 20) です。各文字列を取り出したときに整数へ変換します。"],
  filter: ["条件に合う値だけを渡す値", "次を求められると、条件に合う値を探すまで元の並びを進めます。", "it = filter(lambda n: n > 0, [-1, 10, 20])\nnext(it), next(it)", "(10, 20) です。-1 は条件 n > 0 を満たさないので飛ばします。"],
  dict_keys: ["辞書の名前（キー）を見る値", "元の辞書が持つ名前を順に取り出せます。", "d = {'海': 10}\nnames = d.keys()\nd['湾'] = 20\nlist(names)", "['海', '湾'] です。辞書に追加した内容を、先に受け取った names からも読めます。"],
  dict_values: ["辞書の中身を見る値", "名前に対応する値を、辞書に登録された順に読みます。", "d = {'海': 10, '湾': 20}\nlist(d.values())", "[10, 20] です。"],
  dict_valueiterator: ["辞書の値を1個ずつ読む道具", "辞書のキーに対応する値を、登録された順に1個ずつ渡します。どこまで読んだかを覚えます。", "d = {'海': 10, '湾': 20}\nreader = iter(d.values())\nprint(next(reader), next(reader), next(reader, '終了'))", "1回目で 10、2回目で 20 が返ります。3回目は値が尽きたので、予備の '終了' が返ります。出力は 10 20 終了 です。"],
  dict_items: ["辞書の名前と中身を組にして見る値", "辞書の各項目を、名前と値の対で読めます。", "d = {'海': 10, '湾': 20}\nlist(d.items())", "[('海', 10), ('湾', 20)] です。"],
  Match: ["文字列がパターンに一致した記録", "正規表現という文字列の書き方で指定した形に一致したとき、見つかった文字や位置を取り出せる値です。", "import re\nmatched = re.fullmatch(r'S[.]([0-9]{3})', 'S.010')\nif matched is not None:\n    print(matched.group(0), matched.group(1))", "第1引数は S. の後に数字3個が続く形、第2引数は調べる文字列です。一致すると group(0) が全体の 'S.010'、group(1) が最初の丸括弧に対応する '010' を返します。出力は S.010 010 です。"],
  datetime: ["日付と時刻を持つ値", "年・月・日と、時・分・秒をひとまとめに持ちます。", "from datetime import datetime\nobserved = datetime(2025, 4, 1, 12, 30)\nobserved.hour, observed.minute", "(12, 30) です。"],
  date: ["日付を持つ値", "日付を、年と月と日として取り出せます。", "from datetime import date\nd = date(2025, 4, 1)\nd.year, d.month, d.day", "(2025, 4, 1) です。"],
  timedelta: ["2つの時刻や日付の間隔を表す値", "時刻を進めたり時間差を扱ったりします。", "from datetime import timedelta\ndelta = timedelta(hours=2)\ndelta.total_seconds()", "2時間を秒に直した 7200.0 が得られます。"],
  timezone: ["時刻とUTCのずれを表す値", "表示された時刻が世界共通の基準時刻から何時間ずれているかを保持します。", "from datetime import datetime, timedelta, timezone\nt = datetime(2025, 4, 1, 12, tzinfo=timezone(timedelta(hours=9)))\nt.astimezone(timezone.utc).hour", "UTCより9時間進んだ12時は、UTCでは3時です。"],
  Decimal: ["十進数の桁を使って計算する数", "文字列で渡した十進の小数を、指定された桁の精度で扱います。", "from decimal import Decimal\nDecimal('0.1') + Decimal('0.2')", "Decimal('0.3') です。"],
  bytearray: ["あとから書き換えられるバイト列", "1バイトを0から255までの整数で扱います。", "data = bytearray(b'AB')\ndata[0] = 67\nbytes(data)", "67 は大文字 C を表すので、結果は b'CB' です。"],
  memoryview: ["元のバイト列を共有して見る値", "元のバイト列をコピーせず、指定した部分を読み書きできます。", "data = bytearray(b'AB')\npart = memoryview(data)\npart[0] = 67\nbytes(data)", "part が元の data と同じ場所を見ているため、data も b'CB' になります。"],
  StringIO: ["ファイルと同じ書き方で文字列を扱う値", "読み書きする場所を、実際のファイルの代わりにメモリ上に用意します。", "from io import StringIO\nf = StringIO('海\\n湾')\nf.readline()", "最初の行の '海\\n' を読みます。"],
  BytesIO: ["ファイルと同じ書き方でバイト列を扱う値", "メモリ上のバイト列を、何バイト読むか指定して取り出せます。", "from io import BytesIO\nf = BytesIO(b'ABC')\nf.read(2)", "最初の2バイト b'AB' が得られます。"],
  TextIOWrapper: ["開いたテキストファイルを操作する値", "TextIOWrapper は、開いたファイルを文字として扱うための値の種類です。書き込み用で開けば write に文字列を渡せます。読み取り用で開けば read で中身を文字列として受け取れます。どの文字コードで変換するかは encoding で指定します。", "with open('sample.txt', 'w', encoding='utf-8') as file:\n    file.write('海')", "書き込み用に開いたファイルが file に入ります。write で「海」が入り、字下げされた範囲を出るとファイルが閉じます。"],
  BufferedReader: ["バイトとしてファイルを読む値", "ファイルから何バイト読むか指定できます。", "with open('sample.bin', 'wb') as f:\n    f.write(b'ABC')\nwith open('sample.bin', 'rb') as f:\n    first = f.read(2)", "first は b'AB' です。"],
  TemporaryDirectory: ["使い終わると消える作業フォルダを作る値", "処理の間だけ使うフォルダを作り、with を出たときに片付けます。", "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'sample.txt'\n    path.write_text('海', encoding='utf-8')\npath.exists()", "with の後ではフォルダごと消えるので False です。"],
  ExitStack: ["複数の片付けを一か所にまとめる値", "この例では、リストに二つの文字を追加する仕事を登録します。どの行で登録し、どの時点でリストが変わるかをコードの前の表で確認できます。", "from contextlib import ExitStack\nitems = []\nwith ExitStack() as stack:\n    stack.callback(items.append, '先に登録')\n    stack.callback(items.append, '後に登録')\nprint(items)", "出力欄に ['後に登録', '先に登録'] と表示されます。"],
  nullcontext: ["with で受け取る値をそのまま渡す道具", "with を使う形を揃え、指定した値を as の名前に入れます。", "from contextlib import nullcontext\nwith nullcontext(10) as n:\n    result = n + 2", "as n には10が入るので result は12です。"],
  _GeneratorContextManager: ["yield を使って with の前後を決めた値", "with に入ると最初の yield まで進み、出るとその後の片付けへ進みます。", "from contextlib import contextmanager\n@contextmanager\ndef ready():\n    yield 10\nwith ready() as n:\n    result = n + 2", "as n に10が渡るので result は12です。"],
  reader: ["CSVの行を順に読む処理", "カンマで区切った文字を、1行ずつ文字列のリストにします。", "import csv\nrows = csv.reader(['海,10', '湾,20'])\nnext(rows)", "最初の行は ['海', '10'] です。10はここでは文字列です。"],
  writer: ["並びをCSVの行として書く処理", "渡した値をカンマなどでつなぎ、書き込み先へ送ります。", "import csv\nfrom io import StringIO\nf = StringIO()\nw = csv.writer(f, lineterminator='\\n')\nw.writerow(['海', 10])\nf.getvalue()", "'海,10\\n' です。末尾に改行が1つ入ります。"],
  DictReader: ["CSVの列名を使って1行を辞書にする処理", "1行目の見出しと、次からの各行の値を対応づけます。", "import csv\nrows = csv.DictReader(['place,depth', '海,10'])\nnext(rows)", "{'place': '海', 'depth': '10'} です。"],
  DictWriter: ["辞書をCSVの行に書く処理", "指定した列名の順に辞書の中身を取り出して書きます。", "import csv\nfrom io import StringIO\nf = StringIO()\nw = csv.DictWriter(f, ['place', 'depth'], lineterminator='\\n')\nw.writerow({'depth': 10, 'place': '海'})\nf.getvalue()", "列の順は辞書に書いた順に関わらず、'海,10\\n' です。"],
  Sniffer: ["CSVの区切り方を見本から推定する道具", "手元の短い文字から、列を区切る印などを調べます。", "import csv\ncsv.Sniffer().sniff('place;depth\\nsea;10').delimiter", "この見本では ';' を区切りとして推定します。"],
  Dialect: ["CSVの区切り文字などをまとめた設定", "区切りや、値の中に区切りが出たとき使う引用符を持ちます。", "import csv\nsettings = csv.get_dialect('excel')\nsettings.delimiter", "登録済みの excel 設定では区切りはカンマ ',' です。"],
  JSONEncoder: ["Pythonの値をJSONの文字列に変える道具", "辞書やリストなどを、他のプログラムで読みやすい決まった形式の文字にします。", "import json\nencoder = json.JSONEncoder()\nencoder.encode({'depth': 10})", "結果はJSONの文字列 '{\"depth\": 10}' です。"],
  JSONDecoder: ["JSONの文字列をPythonの値に戻す道具", "受け取った文字が表す値を、辞書や整数などに組み立てます。", "import json\ndecoder = json.JSONDecoder()\ndecoder.decode('{\"depth\": 10}')['depth']", "辞書から名前 'depth' の値を読み、整数10を得ます。"],
  masked: ["欠測を表す印", "値を測れなかった位置を表す、NumPyのマスク付き配列の印です。", "import numpy as np\na = np.ma.array([3, 99], mask=[False, True])\na[1] is np.ma.masked", "2個目の位置は欠測としたので True です。"],
  MaskedArray: ["使わない位置に印を置いた配列", "数字の列と、どの位置を計算から外すかの印を一緒に持ちます。", "import numpy as np\na = np.ma.array([3, 99], mask=[False, True])\na.mean()", "2個目の99を計算から外すため、平均は 3.0 です。"],
  memmap: ["ファイルの一部を配列として読み書きする値", "ファイルを数値の並びとして扱い、必要な位置の値にアクセスできます。", "import numpy as np\nnp.array([10, 20], dtype='i2').tofile('m.bin')\na = np.memmap('m.bin', dtype='i2', mode='r', shape=(2,))\nint(a[1])", "2番目に保存した数の20です。i2は1個を2バイトの整数として読む指定です。"],
  chararray: ["文字列を並べたNumPy配列", "同じ操作を中の文字列にまとめて適用できます。", "import numpy as np\na = np.char.array(['sea', 'bay'])\na.upper().tolist()", "各要素を大文字にして ['SEA', 'BAY'] を得ます。"],
  recarray: ["各列に名前を付けたNumPy配列", "記録の各項目を列名で選べます。", "import numpy as np\na = np.rec.array([(1, 10), (2, 20)], dtype=[('time', 'i4'), ('depth', 'i4')])\na.depth.tolist()", "'depth' 列の [10, 20] が得られます。"],
  matrix: ["行と列を持つ、旧来のNumPyの行列型", "2次元を保ち、行列同士の * が行列の積になります。", "import numpy as np\na = np.matrix([[1, 2]])\nb = np.matrix([[3], [4]])\n(a * b).tolist()", "1×3 + 2×4 を計算して [[11]] です。"],
  nditer: ["NumPy配列の次の要素を取り出す道具", "複数の行や列を含む配列から、決まった順で次の要素を読みます。", "import numpy as np\na = np.array([[1, 2], [3, 4]])\nit = np.nditer(a)\n[int(n) for n in it]", "この配列では [1, 2, 3, 4] です。"],
  flatiter: ["配列を1列として読み書きする値", "各軸の位置を、先頭からの通し番号で指定できます。", "import numpy as np\na = np.array([[1, 2], [3, 4]])\na.flat[2]", "行を順に数えた3個目、つまり3です。"],
  broadcast: ["形を合わせたときの要素の組を表す値", "片方の軸の長さが1なら、長いほうに合わせて繰り返しているように扱います。", "import numpy as np\nlist(np.broadcast([1, 2], [10]))", "[(1, 10), (2, 10)] です。実際の足し算はこの組を使う別の操作です。"],
  flagsobj: ["NumPy配列の持ち方や書き換え可否を読む値", "writeable など、配列に関する設定を属性から読めます。", "import numpy as np\na = np.array([1, 2])\na.flags.writeable", "新しく作ったこの配列では True です。"],
  finfo: ["小数の型で使える精度や範囲の情報", "その型の小数が表現できる限界を調べられます。", "import numpy as np\nnp.finfo('float64').eps", "1に加えた差を区別できる目安は約 2.22×10⁻¹⁶ です。"],
  iinfo: ["整数の型で使える最小値と最大値の情報", "何を超えるとその型に保存できないかを調べます。", "import numpy as np\ni = np.iinfo('int8')\ni.min, i.max", "(-128, 127) です。"],
  errstate: ["NumPyの計算で起きた警告の扱いを一時的に変える値", "with の中で、ゼロで割った場合などの扱いを変えられます。", "import numpy as np\nwith np.errstate(divide='ignore'):\n    value = np.divide(1.0, 0.0)", "この範囲ではゼロ除算の警告を表示せず、value は正の無限大 inf になります。"],
  NpzFile: ["NPZの中の配列を名前で開く値", "複数の配列をまとめたファイルから、選んだ名前の配列を読みます。", "import numpy as np\nnp.savez('data.npz', depth=[10, 20])\nwith np.load('data.npz') as f:\n    depth = f['depth'].tolist()", "depth は [10, 20] です。"],
  Dataset: ["NetCDFファイル全体を扱う値", "観測値や座標を持つ変数を、ファイル内の名前から取り出せます。", "from netCDF4 import Dataset\nwith Dataset('memory.nc', 'w', diskless=True) as nc:\n    nc.createDimension('time', 2)\n    length = len(nc.dimensions['time'])", "時刻の軸を長さ2で作ったので length は2です。"],
  Dimension: ["NetCDFの軸の長さを表す値", "時刻や深さ方向にいくつ場所があるかを扱います。", "from netCDF4 import Dataset\nwith Dataset('memory.nc', 'w', diskless=True) as nc:\n    dim = nc.createDimension('time', 2)\n    length = len(dim)", "time の並びに2個の位置を使う指定なので length は2です。"],
  Variable: ["NetCDFファイル中の1つのデータ項目", "例えば水深の列を名前で開き、角括弧で位置や範囲を指定して読み書きします。", "from netCDF4 import Dataset\nwith Dataset('memory.nc', 'w', diskless=True) as nc:\n    nc.createDimension('time', 2)\n    depth = nc.createVariable('depth', 'i4', ('time',))\n    depth[:] = [10, 20]\n    values = depth[:].tolist()", "変数 depth に時刻ごとの整数を入れたため values は [10, 20] です。"]
}));

const plotExamples = [
  ["Figure", "グラフ全体を置く図", "複数の描画領域を一つにまとめ、保存するときの単位になります。", "fig, ax = plt.subplots()\nlen(fig.axes)", "図の中には描画領域が1個あるので 1 です。"],
  ["Axes", "グラフを1枚描く領域", "横軸・縦軸・線・目盛りなどを扱います。", "fig, ax = plt.subplots()\nax.set_xlabel('時刻')\nax.get_xlabel()", "この領域の横軸の名前は '時刻' です。"],
  ["Axis", "グラフの片方の軸", "軸の目盛りの位置や文字などを管理します。", "fig, ax = plt.subplots()\nax.xaxis.set_label_text('時刻')\nax.xaxis.label.get_text()", "横軸のラベルの文字が '時刻' になります。"],
  ["XAxis", "横軸の設定を持つ値", "x 座標の目盛りや横軸の名前を調整します。", "fig, ax = plt.subplots()\nax.xaxis.set_label_text('時刻')\nax.xaxis.label.get_text()", "横軸の名前が '時刻' になります。"],
  ["Text", "図の中に置いた文字", "座標に置いた文字の内容や大きさを読み書きします。", "fig, ax = plt.subplots()\ntext = ax.text(0.5, 0.5, '湾')\ntext.get_text()", "ここで置いた文字 '湾' を取得します。"],
  ["Annotation", "図中の場所に添えた説明", "どの座標に対する説明かを指定して文字や矢印を置きます。", "fig, ax = plt.subplots()\nnote = ax.annotate('最深', xy=(1, 20))\nnote.xy, note.get_text()", "座標 (1, 20) に対応する説明 '最深' を得ます。"],
  ["Line2D", "2次元のグラフに描いた1本の線", "線を作った横・縦座標や見た目を読み書きします。", "fig, ax = plt.subplots()\nline, = ax.plot([0, 1], [10, 20])\nline.get_ydata().tolist()", "線を描くために指定した縦の値 [10, 20] が得られます。"],
  ["AxLine", "図の端まで伸びる直線", "通る点と傾きなどを指定して、描画範囲を貫く直線を描きます。", "fig, ax = plt.subplots()\nline = ax.axline((0, 1), slope=2)\nline.get_slope()", "横に1進むと縦に2進む直線なので、傾きは2です。"],
  ["AxesImage", "表を色のついた画像として置いた値", "画素に使う元の配列を取得し、色の割り当ても変えられます。", "fig, ax = plt.subplots()\nimage = ax.imshow([[10, 20], [30, 40]])\nimage.get_array().tolist()", "元の色の値の表 [[10, 20], [30, 40]] を読めます。"],
  ["BarContainer", "棒グラフの棒をまとめた値", "各棒に順にアクセスして、高さなどを読めます。", "fig, ax = plt.subplots()\nbars = ax.bar(['海', '湾'], [10, 20])\nbars[1].get_height()", "2本目の棒の高さは20です。"],
  ["ErrorbarContainer", "観測値と誤差棒をまとめた値", "観測値を示す線と、誤差を示す部品を一緒に扱います。", "fig, ax = plt.subplots()\nparts = ax.errorbar([0], [10], yerr=[2])\nparts.has_yerr", "縦の誤差として ±2 を指定したので True です。"],
  ["StemContainer", "縦線と点を組み合わせたグラフの部品", "各値を示す点とその下に伸びる線をひとまとめにします。", "fig, ax = plt.subplots()\nparts = ax.stem([0, 1], [10, 20])\nparts.markerline.get_ydata().tolist()", "点の縦座標 [10, 20] を読めます。"],
  ["StepPatch", "高さを途中で切り替える階段状の図形", "区間の境目と、区間ごとの高さを持ちます。", "fig, ax = plt.subplots()\nsteps = ax.stairs([10, 20], [0, 1, 3])\nsteps.get_data().edges.tolist()", "0〜1の間は10、1〜3の間は20で、境目は [0, 1, 3] です。"],
  ["LineCollection", "複数の線分をまとめた値", "複数の線分を一度に図へ置き、まとめて見た目を設定できます。", "from matplotlib.collections import LineCollection\nlines = LineCollection([[(0, 0), (1, 1)], [(0, 1), (1, 0)]])\nlen(lines.get_segments())", "座標2組で線分を2本作ったので 2 です。"],
  ["EventCollection", "出来事が起きた位置を短い線で示す値", "各イベントが起きた時刻などを並べて扱います。", "from matplotlib.collections import EventCollection\nevents = EventCollection([1, 3])\nlist(events.get_positions())", "イベントの位置は [1, 3] です。"],
  ["PathCollection", "散布図などで使う点をまとめた値", "各点を描いた座標をまとめて取り出せます。", "fig, ax = plt.subplots()\npoints = ax.scatter([1, 2], [3, 4])\npoints.get_offsets().tolist()", "点の座標 [[1.0, 3.0], [2.0, 4.0]] を得ます。"],
  ["PolyCollection", "いくつかの多角形をまとめた値", "三角形や四角形などを、頂点で指定して描きます。", "from matplotlib.collections import PolyCollection\nshapes = PolyCollection([[(0, 0), (1, 0), (0, 1)]])\nlen(shapes.get_paths())", "三角形を1個渡したので1です。"],
  ["QuadMesh", "四角い区画を色で塗った図", "表の値に合わせて、対応する四角い区画を塗ります。", "fig, ax = plt.subplots()\nmesh = ax.pcolormesh([[1, 2], [3, 4]])\nmesh.get_array().size", "この表には塗る区画が4個あります。"],
  ["PolyQuadMesh", "四角い区画を個別の多角形として扱う図", "各四角形を独立した図形として扱えるため、区画ごとの見た目を設定できます。", "fig, ax = plt.subplots()\nmesh = ax.pcolor([[1, 2], [3, 4]])\nlen(mesh.get_paths())", "2行2列の4区画です。"],
  ["QuadContourSet", "等しい値の線や、その間を塗った図をまとめた値", "どの値を境界として描いたかを持ちます。", "fig, ax = plt.subplots()\ncontours = ax.contour([[0, 1], [1, 2]], levels=[0.5, 1.5])\ncontours.levels.tolist()", "境界の値は [0.5, 1.5] です。"],
  ["Quiver", "場所ごとの向きを矢印で示した図", "各矢印の横向き・縦向きの成分から向きを決めます。", "fig, ax = plt.subplots()\narrows = ax.quiver([0], [0], [1], [0])\narrows.U.tolist(), arrows.V.tolist()", "成分は ([1], [0]) で、矢印は横へ向きます。"],
  ["Rectangle", "長方形の図形", "左下の位置、幅、高さなどを指定できます。", "from matplotlib.patches import Rectangle\nshape = Rectangle((0, 0), 2, 3)\nshape.get_width(), shape.get_height()", "幅と高さは (2, 3) です。"],
  ["Polygon", "頂点を順につないだ図形", "三角形など、任意の頂点を結んだ形を描けます。", "from matplotlib.patches import Polygon\nshape = Polygon([(0, 0), (2, 0), (0, 1)])\nshape.get_xy().tolist()", "閉じた形なので最後に最初の頂点 [0.0, 0.0] が加わります。"],
  ["Wedge", "扇形の図形", "円の中心、半径、開始角と終了角を持ちます。", "from matplotlib.patches import Wedge\nshape = Wedge((0, 0), 2, 0, 90)\nshape.r, shape.theta2", "半径2、終わる角が90度の (2, 90) です。"],
  ["FancyArrow", "向きと幅を持つ矢印の図形", "点からどちらへどれだけ進むかを指定して矢印を描けます。", "fig, ax = plt.subplots()\narrow = ax.arrow(0, 0, 2, 0, color='red')\narrow.get_facecolor()", "赤の色情報 (1.0, 0.0, 0.0, 1.0) が得られます。最後の1.0は不透明を表します。"],
  ["Legend", "線や図形の名前を載せた凡例", "色や記号がどのデータを表しているかを示します。", "fig, ax = plt.subplots()\nax.plot([0, 1], [10, 20], label='水深')\nlegend = ax.legend()\nlegend.get_texts()[0].get_text()", "凡例の最初の項目は '水深' です。"],
  ["Colorbar", "色と数の対応を示す帯", "色で表した値の大きさを、目盛りや名前で読めるようにします。", "fig, ax = plt.subplots()\nbar = fig.colorbar(ax.imshow([[0, 10]]))\nbar.set_label('水深')\nbar.ax.get_ylabel()", "色の帯のラベルから '水深' を読めます。"],
  ["Normalize", "値を色の位置へ線形に対応させる道具", "最小値を0、最大値を1に対応させ、間を同じ割合で配分します。", "from matplotlib.colors import Normalize\nscale = Normalize(vmin=10, vmax=30)\nscale(20)", "20は10〜30のちょうど半分なので 0.5 です。"],
  ["LogNorm", "桁の変化を色へ対応させる道具", "同じ倍数で増える場所に、色の間隔を同じに割り当てます。", "from matplotlib.colors import LogNorm\nscale = LogNorm(vmin=1, vmax=100)\nscale(10)", "1→10と10→100はどちらも10倍なので、中央の 0.5 です。"],
  ["SymLogNorm", "正・負を含む値を色へ対応させる道具", "ゼロの周辺は数の差で、離れた範囲は桁の違いで色の位置を調整します。", "from matplotlib.colors import SymLogNorm\nscale = SymLogNorm(linthresh=1, vmin=-100, vmax=100)\nscale(0)", "上下の範囲が対称なので、ゼロは中央の 0.5 になります。"],
  ["ListedColormap", "指定した色を順に並べた値", "自分で並べた色から、番号や割合に対応する色を取得できます。", "from matplotlib.colors import ListedColormap\ncolors = ListedColormap(['red', 'blue'])\ncolors(0)", "先頭の赤 (1.0, 0.0, 0.0, 1.0) です。"],
  ["LinearSegmentedColormap", "色の間を連続的につないだ値", "青から赤など、選んだ色の間の色を作って使います。", "from matplotlib.colors import LinearSegmentedColormap\ncolors = LinearSegmentedColormap.from_list('demo', ['black', 'white'])\ncolors(1.0)", "割合1.0は終点なので白 (1.0, 1.0, 1.0, 1.0) です。"],
  ["FixedLocator", "グラフに目盛りを置く位置を固定する道具", "与えた数を、どこに目盛りを描くかの指定として使います。", "from matplotlib.ticker import FixedLocator\nlocator = FixedLocator([0, 5, 10])\nlocator.tick_values(0, 10).tolist()", "固定した目盛りの位置 [0, 5, 10] が得られます。"],
  ["FuncFormatter", "目盛りの数を自分で決めた文字にする道具", "目盛りの値と位置番号を受け取る関数で表示を変えます。", "from matplotlib.ticker import FuncFormatter\nfmt = FuncFormatter(lambda value, pos: f'{value:g} m')\nfmt(10, 0)", "数の10に単位を付けて '10 m' を返します。"],
  ["LogFormatterMathtext", "対数の目盛りを10の何乗として書く道具", "例えば100の目盛りの表示を、10の2乗という書き方に変えられます。", "from matplotlib.ticker import LogFormatterMathtext\nfig, ax = plt.subplots()\nax.set_xscale('log')\nformatter = LogFormatterMathtext(base=10)\nax.xaxis.set_major_formatter(formatter)\nformatter(100)", "数式で10の2乗と表示するための文字列が得られます。"],
  ["Bbox", "図形などを囲む長方形の範囲", "左下の位置と、幅・高さなどをひとまとめにします。", "from matplotlib.transforms import Bbox\nbox = Bbox.from_bounds(0, 0, 20, 10)\nbox.width, box.height", "囲った範囲の幅と高さは (20.0, 10.0) です。"],
  ["BboxTransformTo", "0〜1の座標を長方形の中へ移す変換", "図形の相対位置を、実際の座標に変換できます。", "from matplotlib.transforms import Bbox, BboxTransformTo\nmove = BboxTransformTo(Bbox.from_bounds(10, 20, 4, 8))\nmove.transform((0.5, 0.5)).tolist()", "長方形の中央は [12.0, 24.0] です。"],
  ["FigureCanvasAgg", "図を画像の画素に描き出す部品", "図に置いたものを画像として計算し、画素の色を取得できます。", "from matplotlib.figure import Figure\nfrom matplotlib.backends.backend_agg import FigureCanvasAgg\ncanvas = FigureCanvasAgg(Figure(figsize=(2, 1), dpi=10))\ncanvas.draw()\ncanvas.get_width_height()", "横2インチ、縦1インチで1インチあたり10画素なので (20, 10) です。"],
  ["SubplotParams", "図を並べる余白や間隔の設定", "図全体の0〜1の尺度で、左端や右端などを決めます。", "from matplotlib.figure import SubplotParams\nsetting = SubplotParams(left=0.2, right=0.8)\nsetting.left, setting.right", "左20%、右80%から読み、(0.2, 0.8) です。"],
  ["ArtistList", "図の中の同じ種類の部品を並べた値", "描画領域から線だけ、画像だけなどを取り出せます。", "fig, ax = plt.subplots()\nax.plot([0, 1], [10, 20])\nlines = ax.lines\nlen(lines)", "線を1本作ったので1です。"],
  ["ScalarMappable", "数を色へ対応づける仕組みを持つ値", "数の範囲を参照して、対応する色を求めます。", "from matplotlib.cm import ScalarMappable\nfrom matplotlib.colors import ListedColormap, Normalize\nmapper = ScalarMappable(norm=Normalize(0, 10), cmap=ListedColormap(['red', 'blue']))\nmapper.to_rgba(0)", "範囲の先頭なので赤 (1.0, 0.0, 0.0, 1.0) です。"],
  ["XTick", "横軸の目盛り1か所の部品", "ある位置の短い線と、数字などを表示する文字を扱います。", "fig, ax = plt.subplots()\nax.set_xticks([5], labels=['5分'])\ntick = ax.xaxis.get_major_ticks()[0]\ntick.label1.get_text()", "横軸の目盛りの文字 '5分' が得られます。"],
  ["YTick", "縦軸の目盛り1か所の部品", "縦の位置に置く短い線と文字を扱います。", "fig, ax = plt.subplots()\nax.set_yticks([10], labels=['10 m'])\ntick = ax.yaxis.get_major_ticks()[0]\ntick.label1.get_text()", "縦軸の目盛りの文字 '10 m' が得られます。"]
];
for (const [type, label, meaning, code, result] of plotExamples) {
  traceTypeGuides.set(type, [label, meaning, "import matplotlib.pyplot as plt\n" + code, result]);
}

const otherTypeExamples = [
  ["ABCMeta", "抽象クラスを作るための型", "子クラスが必ず用意する処理を決め、揃っているかを確認します。", "from abc import ABC, ABCMeta\nclass Base(ABC):\n    pass\ntype(Base) is ABCMeta", "ABC を引き継いだ Base を作ったのは ABCMeta なので True です。"],
  ["DataFrame", "行と列のあるデータ表", "列名を使って、同じ項目の値をまとめて選びます。", "import pandas as pd\nrows = pd.DataFrame({'depth': [10, 20], 'place': ['海', '湾']})\nrows['depth'].tolist()", "水深列から [10, 20] を得ます。"],
  ["Series", "位置や名前を付けた1列のデータ", "値と一緒に位置の名前を持ち、名前で指定して取り出せます。", "import pandas as pd\ns = pd.Series([10, 20], index=['海', '湾'])\ns['湾']", "'湾' に対応する20です。"],
  ["DataFrameGroupBy", "表の行を、同じ名前で分けて集計する値", "例えば同じ観測地点の行をひと組にまとめて平均を求めます。", "import pandas as pd\nrows = pd.DataFrame({'place': ['海', '海', '湾'], 'depth': [10, 20, 30]})\ngroups = rows.groupby('place')\ngroups['depth'].mean().loc['海']", "海の2行の平均は (10 + 20) ÷ 2 = 15.0 です。"],
  ["SeriesGroupBy", "1列の値をグループごとに集計する値", "各値がどのグループに属するかを指定し、同じグループだけを足せます。", "import pandas as pd\ns = pd.Series([10, 20, 30])\ngroups = s.groupby(['海', '海', '湾'])\ngroups.sum().loc['海']", "海に属する10と20を足した30です。"],
  ["DatetimeIndexResampler", "時刻付きの値を別の間隔にそろえる値", "何件かの測定を同じ時間枠に入れ直して集計します。", "import pandas as pd\ns = pd.Series([10, 20], index=pd.date_range('2025-01-01', periods=2, freq='h'))\nhours = s.resample('2h')\nhours.mean().tolist()", "0時と1時が同じ2時間枠に入るので [15.0] です。"],
  ["StringMethods", "表の1列にある文字列を操作する道具", "列を1件ずつ手で取り出さず、大文字化などを列全体に行えます。", "import pandas as pd\ns = pd.Series(['sea', 'bay'])\nwords = s.str\nwords.upper().tolist()", "列にあった2つの文字列は ['SEA', 'BAY'] になります。"],
  ["stat_result", "ファイルやフォルダの状態をまとめた値", "バイト数や更新時刻などを属性の名前で読めます。", "from pathlib import Path\np = Path('sample.bin')\np.write_bytes(b'abc')\np.stat().st_size", "'abc' は3バイトなので3です。"],
  ["RClass", "NumPyで数や配列をつなぐ np.r_ の値", "角括弧の中で渡した数や配列を、1つの数の並びにまとめられます。", "import numpy as np\na = np.r_[0, [10, 20]]\na.tolist()", "0の後ろに2個の値が入り [0, 10, 20] です。"],
  ["Array", "画像の画素と付加情報を持つImageIOの配列", "NumPy配列と同じように位置を指定して、画素の値を取り出せます。", "from imageio.core import Array\nimport numpy as np\nimage = Array(np.array([[10, 20]], dtype='uint8'))\nint(image[0, 1])", "先頭の行の2番目にある画素の20です。"],
  ["LegacyWriter", "ImageIOで画像を1枚ずつ書き込む値", "画像の配列を渡してファイルに保存し、with の最後に書き込みを閉じます。", "import imageio.v2 as imageio\nimport numpy as np\npixels = np.zeros((2, 2), dtype='uint8')\nwith imageio.get_writer('demo.gif', mode='I') as writer:\n    writer.append_data(pixels)", "4画素をすべて0（黒）とした画像を、GIFの1コマとして保存します。"],
  ["LegacyReader", "ImageIOで画像を番号で読み出す値", "複数の画像を含むファイルから、ほしい1コマを取り出します。", "import imageio.v2 as imageio\nimport numpy as np\nimageio.imwrite('demo.gif', np.zeros((2, 2), dtype='uint8'))\nwith imageio.get_reader('demo.gif') as reader:\n    frame = reader.get_data(0)\nframe.shape[:2]", "先頭のコマは縦2・横2なので (2, 2) です。"],
  ["GifImageFile", "GIFを開き、画像の大きさやコマ数を読む値", "保存したGIFファイルを開き、何枚を含むかを属性で確認できます。", "from PIL import Image\nImage.new('P', (2, 2)).save('demo.gif')\nwith Image.open('demo.gif') as image:\n    frames = image.n_frames\nframes", "1枚だけ保存したので1です。"],
  ["MaskedIterator", "欠測の印を保ったまま配列を1個ずつ読む値", "データを順に読み出し、欠測の位置からは欠測を表す値が出ます。", "import numpy as np\nitems = list(np.ma.array([3, 99], mask=[False, True]).flat)\nitems[1] is np.ma.masked", "2個目に欠測の印を付けたので True です。"],
  ["MaskedConstant", "NumPyの配列で、この場所は欠測だと示す値", "マスク付き配列の、使わない場所を読んだときに手に入ります。", "import numpy as np\na = np.ma.array([3, 99], mask=[False, True])\na[1] is np.ma.masked", "2個目の位置を欠測にしたため True です。"],
  ["StairData", "階段状の図の元データをまとめた値", "各区間の高さと境界を、後から属性で取り出せます。", "import matplotlib.pyplot as plt\nsteps = plt.stairs([10, 20], [0, 1, 3])\ndata = steps.get_data()\ndata.values.tolist(), data.edges.tolist()", "高さ [10, 20] と境界 [0, 1, 3] の組です。"],
  ["silent_list", "図に付いた複数の文字などをまとめたリスト", "Matplotlibの処理が返す、順番や個数を調べられる入れ物です。", "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nlines = ax.contour([[0, 1, 2], [0, 1, 2]], levels=[0.5, 1.5])\nlabels = ax.clabel(lines, manual=[(0.5, 0.5)])\nlen(labels)", "等高線にラベルを置く場所を1個指定したので、得られる文字も1個です。"],
  ["flags", "Pythonを起動したときの選択をまとめた値", "実行環境がどの設定で起動したかを、設定名で読みます。", "import sys\nsettings = sys.flags\nsettings.optimize", "たとえば通常の起動では0、python -O で起動した場合は1です。"],
  ["version_info", "Python本体のバージョン番号をまとめた値", "大きな版の番号や、小さな更新の番号を別々に読みます。", "import sys\nsys.version_info.major, sys.version_info.minor", "Python 3.12では (3, 12) が得られます。"],
  ["float_info", "通常の小数で使える範囲や精度の情報", "floatで何桁の精度があるかなどを属性で読みます。", "import sys\nsys.float_info.dig", "通常のPythonでは15です。これは十進表記で保証される有効桁の目安です。"],
  ["object", "他の型の土台になる一番基本の値", "毎回作った個体を区別できるため、独自の目印にも使えます。", "missing = object()\nvalue = missing\nvalue is missing", "同じ1個を指しているので True です。"],
  ["ellipsis", "Pythonで ... と書く特別な値", "NumPyでは省略した方向の残り全部を指定する印として使えます。", "import numpy as np\na = np.array([[1, 2], [3, 4]])\na[..., 0].tolist()", "前にある各行をまとめて対象にし、列0だけ取って [1, 3] になります。"],
  ["traceback", "エラーが起きるまでに通った場所を示す値", "どの関数のどの行で止まったかをたどれます。", "try:\n    int('海')\nexcept ValueError as error:\n    location = error.__traceback__\nlocation.tb_lineno", "この短いコードでは、エラーが起きた2行目の 2 が得られます。"],
  ["code", "Pythonが実行できる形に変換済みのコード", "文字列のコードを compile で準備し、必要なときに実行できます。", "prepared = compile('2 + 3', '<例>', 'eval')\neval(prepared)", "式を実行して5を得ます。"],
  ["Signature", "関数にどんな名前の引数があるかをまとめた値", "どの値を渡すか、名前や既定値を確かめられます。", "from inspect import signature\ndef depth(n=10):\n    return n\nstr(signature(depth))", "括弧の中の名前と既定値は '(n=10)' です。"],
  ["partial", "関数の入力の一部を先に決めておく値", "残りの値だけを後から渡して呼べます。", "from functools import partial\nbinary = partial(int, base=2)\nbinary('101')", "整数への変換で2進数と前もって決めたので結果は5です。"],
  ["mappingproxy", "元にある対応表を読み取り専用で見る値", "名前に対応する値を取り出せます。元の対応表を変更するとこちらからも見えます。", "from types import MappingProxyType\nsource = {'depth': 10}\nview = MappingProxyType(source)\nsource['depth'] = 20\nview['depth']", "前に作った view でも新しい値20が得られます。"],
  ["ModuleSpec", "Pythonがモジュールをどう読み込むかの情報", "モジュールの名前や、読み込みに使う仕組みを保持します。", "import importlib.util\nspec = importlib.util.find_spec('math')\nspec.name", "対象のモジュール名 'math' です。"],
  ["super", "継承先の次のクラスにある処理を選ぶ値", "元のクラスに書いた処理を、子クラス側の処理から利用できます。", "class Base:\n    def depth(self):\n        return 10\nclass Coast(Base):\n    def depth(self):\n        return super().depth() + 2\nCoast().depth()", "Base の処理で10を得て、子の計算で2を足すので12です。"],
  ["Recorder", "教材で作る計測器の値", "Recorder を呼ぶと、観測の数値や地点を記録する値が一つできます。次の例では reading を一つ保存します。", "class Recorder:\n    def __init__(self, reading):\n        self.reading = reading\n\nrecorder = Recorder(12)\nprint(recorder.reading)", "定義で付けた名前 reading を読むので、12が表示されます。"],
  ["RiverRecorder", "Recorder を受け継いだ河川用の計測器", "親の初期化で reading に観測値を入れ、子の初期化で region に地点を入れます。", "class Recorder:\n    def __init__(self, reading):\n        self.reading = reading\n\nclass RiverRecorder(Recorder):\n    def __init__(self, reading, region):\n        super().__init__(reading)\n        self.region = region\n\nriver = RiverRecorder(12, '河口')\nprint(river.reading, river.region)", "親から受け継いだ reading が12、子で追加した region が河口です。"],
  ["Track", "観測した時刻を順に持つ値", "Track([0, 5, 10]) は時刻を3件持つ値です。__len__ の定義が len の答えを決めます。", "class Track:\n    def __init__(self, minutes):\n        self.minutes = minutes\n    def __len__(self):\n        return len(self.minutes)\n\ntrack = Track([0, 5, 10])\nprint(len(track))", "内部の minutes に3個の時刻があり、3が表示されます。"],
  ["TideRecorder", "観測対象を子の処理で指定した潮位の計測器", "TideRecorder は Recorder から作り方を受け継ぎ、自分の name() では文字列 '潮位' を返します。", "class Recorder:\n    def name(self):\n        return '共通'\n\nclass TideRecorder(Recorder):\n    def name(self):\n        return '潮位'\n\nrecorder = TideRecorder()\nprint(recorder.name())", "子の name が先に見つかり、潮位が表示されます。"],
  ["TimeScale", "分を時間に換算する処理を持つクラスの値", "定義に @staticmethod を置いた hours() は、TimeScale() で作った値から呼んでも、括弧に書いた分だけを受け取ります。", "class TimeScale:\n    @staticmethod\n    def hours(minutes):\n        return minutes / 60\n\nscale = TimeScale()\nprint(scale.hours(30))", "minutes に30が入り、30÷60の0.5が表示されます。"],
  ["Layer", "厚さを持つ水の層を表す値", "Layer(8) は厚さが8の層です。center の読み取りに使う処理が、厚さの半分を返します。", "class Layer:\n    def __init__(self, thickness):\n        self.thickness = thickness\n    @property\n    def center(self):\n        return self.thickness / 2\n\nlayer = Layer(8)\nprint(layer.center)", "center を読んだ時に8÷2が計算され、4.0が表示されます。"],
  ["Records", "値がある観測だけを順に渡す値", "Records([0, None, 7]) を for に渡すと、定義した __iter__ が None を飛ばして0と7を順に渡します。", "class Records:\n    def __init__(self, samples):\n        self.samples = samples\n    def __iter__(self):\n        for sample in self.samples:\n            if sample is not None:\n                yield sample\n\nrecords = Records([0, None, 7])\nfor value in records:\n    print(value)", "0と7が別々の行に表示されます。記録されている0は読み飛ばしません。"],
  ["Prepare", "入口から観測の準備状況を渡す値", "with Prepare() as note では Prepare() を作り、__enter__ が返した準備状況を note に受け取ります。", "class Prepare:\n    def __enter__(self):\n        return '観測準備'\n    def __exit__(self, kind, error, trace):\n        pass\n\nwith Prepare() as note:\n    print(note)", "note が '観測準備' になり、観測準備と表示されます。"],
  ["StartReading", "計測開始の文字を受け渡す値", "__enter__ が返した '計測開始' は、with の as の右に書いた名前で使えます。", "class StartReading:\n    def __enter__(self):\n        return '計測開始'\n    def __exit__(self, kind, error, trace):\n        pass\n\nwith StartReading() as label:\n    print(label)", "label に文字列 '計測開始' が入り、計測開始と表示されます。"],
  ["Finish", "with の出口で片付けを知らせる値", "with の外へ出る前に __exit__ を実行します。この例では「片付け」を表示します。", "class Finish:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        print('片付け')\n\nwith Finish():\n    print('計測')", "内側の「計測」の次に、出口の処理で「片付け」が表示されます。"],
  ["CheckSignal", "with の出口で受信終了を知らせる値", "__exit__ は、内側の処理が KeyError で終わる場合も動きます。元の失敗は外の except に届きます。", "class CheckSignal:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        print('受信終了')\n\ntry:\n    with CheckSignal():\n        signals = {}\n        signals['河口']\nexcept KeyError:\n    print('記録なし')", "出口で「受信終了」、外側の except で「記録なし」を表示します。"],
  ["Station", "教材で作る観測地点", "1つの値に、場所の名前と水深をまとめます。", "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\nstation = Station('河口', 18)\nstation.name, station.depth", "保存した ('河口', 18) を読み出します。"],
  ["Reading", "教材で作る水深の記録", "測った水深を、名前を付けた値として扱います。", "class Reading:\n    def __init__(self, depth):\n        self.depth = depth\nreading = Reading(30)\nreading.depth", "水深30を保存したので30です。"],
  ["Celsius", "教材で作る摂氏温度の記録", "値を摂氏の数としてオブジェクトに入れます。", "class Celsius:\n    def __init__(self, value):\n        self.value = value\nt = Celsius(20)\nt.value", "保存した摂氏20度の数20を読み取ります。"],
  ["Temperature", "教材で作る観測地点に結び付いた温度の記録", "自分で定義した項目の名前を使って、観測の情報を持たせます。", "class Temperature:\n    def __init__(self, place):\n        self.place = place\nreading = Temperature('沿岸')\nreading.place", "受け取った観測地点 '沿岸' を読み取ります。"],
  ["DemoWriter", "書き込みを練習するための教材の値", "本番のファイルに書く代わりに、何を受け取ったかを記録できます。", "class DemoWriter:\n    def __init__(self):\n        self.frames = []\n    def append_data(self, frame):\n        self.frames.append(frame)\nwriter = DemoWriter()\nwriter.append_data([0, 255])\nwriter.frames", "渡した1コマが記録され、結果は [[0, 255]] です。"]
];
for (const [type, ...guide] of otherTypeExamples) traceTypeGuides.set(type, guide);

const polynomialExamples = [
  ["Polynomial", "普通の多項式", "x の2乗", 4],
  ["Chebyshev", "チェビシェフ多項式", "2 × x の2乗 − 1", 7],
  ["Hermite", "エルミート多項式", "4 × x の2乗 − 2", 14],
  ["HermiteE", "確率論で使う形のエルミート多項式", "x の2乗 − 1", 3],
  ["Legendre", "ルジャンドル多項式", "(3 × x の2乗 − 1) ÷ 2", 5.5],
  ["Laguerre", "ラゲール多項式", "1 − 2 × x + x の2乗 ÷ 2", -1]
];
for (const [name, label, second, answer] of polynomialExamples) {
  traceTypeGuides.set(name, [label, "数を入れて計算できる式を、係数という数字の並びで保存した値です。",
    "from numpy.polynomial import " + name + "\nf = " + name + "([0, 0, 1])\nf(2)",
    "[0, 0, 1] は3番目の式だけを使う指定です。その式「" + second + "」へ x=2 を入れると " + answer + " になります。"]);
}

for (const [name, dtype, size, description] of [
  ["Int8DType", "int8", 1, "負の数も入る整数"],
  ["UInt8DType", "uint8", 1, "0以上の整数"],
  ["Int16DType", "int16", 2, "負の数も入る整数"],
  ["Int32DType", "int32", 4, "負の数も入る整数"],
  ["Float32DType", "float32", 4, "小数も入る数"],
  ["Float64DType", "float64", 8, "小数も入る数"]
]) {
  traceTypeGuides.set(name, [size + "バイトで表す" + description + "の設定", "NumPy配列の要素1個につき、どんな数を何バイトに入れるかを指定します。",
    "import numpy as np\nsettings = np.dtype('" + dtype + "')\nsettings.name, settings.itemsize", "型名と要素1個のバイト数は ('" + dtype + "', " + size + ") です。"]);
}
traceTypeGuides.set("VoidDType", ["要素の中に複数の名前付きの項目が入る配列などの設定",
  "1件が複数の項目を持つ、決まった並び方を表せます。",
  "import numpy as np\nsettings = np.dtype([('time', 'i4'), ('depth', 'f4')])\nsettings.names, settings.itemsize",
  "項目名は ('time', 'depth') です。各4バイトを合わせ、1件は8バイトです。"]);
traceTypeGuides.set("ObjectDType", ["NumPy配列にPythonのさまざまな値を入れる設定",
  "同じ数値の型に揃えず、位置ごとに整数や辞書などを持てます。",
  "import numpy as np\na = np.array([10, {'depth': 20}], dtype=object)\na[0], a[1]['depth']",
  "先頭の整数10と、次の辞書に入っている20から (10, 20) を得ます。"]);

const matrixResults = [
  ["EigResult", "行列で向きが変わらない方向と倍率の計算結果", "eig", "eigenvalues", "固有値と呼ぶ倍率は [2.0, 3.0] です。", [2, 3]],
  ["EighResult", "対角線を挟んで同じ値が並ぶ行列の、方向と倍率の計算結果", "eigh", "eigenvalues", "固有値と呼ぶ倍率は [2.0, 3.0] です。", [2, 3]],
  ["QRResult", "行列を方向を表すQと三角形の形のRに分けた結果", "qr", "R", "この例のRは [[2.0, 0.0], [0.0, 3.0]] です。", [2, 3]],
  ["SVDResult", "行列を、向きと伸びの強さの組み合わせに分けた結果", "svd", "S", "伸びの大きさを表す特異値は [3.0, 2.0] です。", [2, 3]]
];
for (const [name, label, method, member, answer, [a, b]] of matrixResults) {
  traceTypeGuides.set(name, [label, "1回の計算で得られる複数の値を、名前付きでまとめて受け取ります。",
    "import numpy as np\nresult = np.linalg." + method + "(np.diag([" + a + ", " + b + "]))\nresult." + member + ".tolist()", answer]);
}
traceTypeGuides.set("SlogdetResult", ["行列式の符号と大きさをまとめた計算結果", "非常に大きい値でも扱えるように、大きさは自然対数に直して持ちます。",
  "import numpy as np\nresult = np.linalg.slogdet([[2, 0], [0, 3]])\nresult.sign, round(float(np.exp(result.logabsdet)))",
  "行列式は 2×3 = 6 で正なので (1.0, 6) です。"]);

for (const [name, label, code, result] of [
  ["Symbol", "文字で表す数", "x = sp.Symbol('x')\n(x + 2).subs(x, 3)", "x に3を入れて5になります。"],
  ["Integer", "式の中で使える整数", "n = sp.Integer(2)\nn / 3", "分数を正確に保つので 2/3 です。"],
  ["Rational", "分子と分母で表す分数", "n = sp.Rational(1, 3)\nn + sp.Rational(1, 6)", "1/3 と 1/6 を足して 1/2 です。"],
  ["Add", "足し算の関係を保っている式", "x = sp.Symbol('x')\nexpr = x + 2\nexpr.subs(x, 3)", "x に3を入れて5です。"],
  ["Mul", "掛け算の関係を保っている式", "x = sp.Symbol('x')\nexpr = 2 * x\nexpr.subs(x, 3)", "2 × 3 なので6です。"],
  ["Pow", "ある数を指定した回数だけ掛ける式", "x = sp.Symbol('x')\nexpr = x**2\nexpr.subs(x, 3)", "3の2乗なので9です。"],
  ["sin", "角度の正弦を表す式", "x = sp.Symbol('x')\nexpr = sp.sin(x)\nexpr.subs(x, sp.pi / 2)", "直角に当たる π/2 の正弦は1です。"],
  ["Pi", "円周率 π を正確に表す値", "p = sp.pi\nstr(p.evalf(5))", "円周率を有効数字5桁で表示した '3.1416' です。"]
]) {
  traceTypeGuides.set(name, [label, "SymPyでは、式を文字のまま持って後で値を入れたり計算したりできます。",
    "import sympy as sp\n" + code, result]);
}
