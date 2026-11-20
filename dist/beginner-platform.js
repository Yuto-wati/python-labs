const beginnerPlatformGuides = {
  "sys.flags": {
    purpose: "Pythonをどの設定で起動したかを調べる属性です。同じ解析スクリプトでも、起動時のオプションによって警告や最適化の設定が変わることがあります。スクリプトで設定を検査したり、実行条件をログに残したりするときに使います。",
    inputs: [],
    result: "設定のまとまりです。たとえば sys.flags.optimize のように、ピリオドに続けて設定の名前を書きます。",
    pitfalls: ["設定の位置はPythonの版で増減するため、添字より名前で読みます。", "読み取り専用です。たとえば最適化は、端末で python -O script.py のように起動すると変更できます。"],
    example: `import sys

settings = sys.flags
print(settings.optimize in (0, 1, 2))
print(bool(settings.dont_write_bytecode))`,
    expected: "1行目は True です。2行目は、読み込んだモジュールの .pyc を書き出さない設定が有効かどうかです。"
  },
  "sys.platform": {
    purpose: "実行環境を表す短い名前を調べる属性です。たとえばWindowsでだけ使える機能を呼び出す前に分岐できます。ブラウザ版ではPythonを動かす仕組みが返す値なので、手元のスマートフォンやiPadのOS名とは限りません。",
    inputs: [],
    result: "文字列です。代表例は Windows の 'win32'、macOS の 'darwin'、Linux の 'linux'、Emscripten 環境の 'emscripten' です。",
    pitfalls: ["Windows 64ビット版でも 'win32' と表示されます。", "関数を呼ぶ括弧は付けません。機能の有無だけ知りたいときは hasattr() で確認できる場合があります。"],
    example: `import sys

if sys.platform == "win32":
    print("Windows向けの処理")
else:
    print("共通の処理")`,
    expected: "端末で動かしているPythonがWindows版なら Windows向けの処理 と表示されます。"
  },
  "sys.executable": {
    purpose: "このプログラムを動かしているPython実行ファイルの場所を調べます。複数のPythonを入れていると、端末に入力した python とエディターから起動したPythonが別のことがあります。現在どの実体が使われているかを確認します。",
    inputs: [],
    result: "通常は絶対パスを表す文字列です。場所を取得できない環境では空文字列、または None です。",
    pitfalls: ["ファイル名とフォルダー名がOSによって異なります。固定の出力を想定せず、値があるか調べてから Path に渡します。"],
    example: `import sys
from pathlib import Path

if sys.executable:
    print(Path(sys.executable).name)
else:
    print("場所を取得できません")`,
    expected: "実行ファイル名が取れればその名前が表示されます。Windowsでの一例は python.exe です。"
  },
  "sys.prefix": {
    purpose: "現在使っているPython環境の基準フォルダーを表します。仮想環境とは、プロジェクトごとに追加パッケージを別の場所へ入れる仕組みです。標準の venv で作った仮想環境を利用している場合は、その環境のフォルダーを確認できます。",
    inputs: [],
    result: "フォルダーのパスを表す文字列です。標準の仮想環境の外では sys.base_prefix と同じ値です。",
    pitfalls: ["作業フォルダーを知りたいときは Path.cwd() を使います。sys.prefix はPython環境の基準フォルダーを表します。"],
    example: `import sys

print(sys.prefix)
print(sys.prefix != sys.base_prefix)`,
    expected: "環境のフォルダーが表示されます。標準の仮想環境で実行すると2行目は True です。"
  },
  "sys.base_prefix": {
    purpose: "標準の仮想環境の土台に使われたPythonの場所を確認するための属性です。現在使っている環境のフォルダーは sys.prefix にあります。どのPythonから作った環境かを調べるときは、この2つを一緒に表示すると比較できます。",
    inputs: [],
    result: "土台となるインストール先のパスを表す文字列です。",
    pitfalls: ["解析対象のデータフォルダーを探す用途には、データのパスを引数で受け取るなど別の方法を使います。"],
    example: `import sys

print("現在の環境:", sys.prefix)
print("土台の環境:", sys.base_prefix)`,
    expected: "環境ごとの2つのパスが表示されます。標準の仮想環境の外では同じ値です。"
  },
  "sys.implementation": {
    purpose: "Pythonを実際に動かしている実装の情報をまとめて得る属性です。CPythonとPyPyはPythonを動かす別々の実装です。処理の失敗を調べるときに、Python言語の版と一緒に記録すると実行条件が分かります。",
    inputs: [],
    result: "ドットで属性を読めるオブジェクトです。name は実装名、version は実装自体の版、cache_tag はキャッシュファイル名に使われるタグか None です。",
    pitfalls: ["implementation.version と、使用できるPython言語の版を示す sys.version_info は別々の情報です。CPython以外では数値が異なることがあります。"],
    example: `import sys

print(sys.implementation.name)
print(sys.version_info.major)`,
    expected: "CPythonなら1行目は cpython です。Python 3系なら2行目は 3 です。"
  },
  "sys.byteorder": {
    purpose: "複数バイトに分けた整数を実行環境がどちらの順に並べるかを示します。例として16進数の 0x0102 は、2バイトでは 01 02 または 02 01 の順に表現できます。バイナリ観測データを読むときは、記録した機器が採用した順序を指定します。",
    inputs: [],
    result: "下位バイトから並べる 'little'、または上位バイトから並べる 'big' です。",
    pitfalls: ["ファイル形式で順序が決まっている場合は、その順序を int.from_bytes() に指定します。自分の端末の byteorder をいつも使えるとは限りません。"],
    example: `import sys

data = b"\\x01\\x02"
print(int.from_bytes(data, "big"))
print(int.from_bytes(data, "little"))
print(sys.byteorder)`,
    expected: "258、513 と表示されます。最後の行が現在の環境のバイト順です。"
  },
  "sys.getfilesystemencoding": {
    purpose: "Pythonがオペレーティングシステムのファイル名などとやり取りする際に使う文字コード名を調べます。文字コードは、文字とバイト列の対応規則です。",
    inputs: [],
    result: "文字コードの名前を表す文字列です。対応するエラー処理の設定は sys.getfilesystemencodeerrors() で調べられます。",
    pitfalls: ["たとえばファイル名を扱う設定が UTF-8 でも、古い表計算ソフトから書き出したCSVの中身は別の文字コードで保存されていることがあります。open(encoding=...) にはファイルの中身に合わせた文字コードを渡します。"],
    example: `import sys

encoding = sys.getfilesystemencoding()
print(type(encoding).__name__)
print(encoding)`,
    expected: "1行目は str です。2行目は実行環境に応じた名前です。"
  },
  "sys.getwindowsversion": {
    purpose: "Windows上のPythonで、OSの版をログに記録するときに使います。メジャー版、マイナー版、ビルド番号などを名前付きで読めます。",
    inputs: [],
    result: "major、minor、build などの名前で値を読めるオブジェクトです。platform_version は3つの整数を持ちます。",
    pitfalls: ["Windows専用なので、Linuxやブラウザなどと共用するコードでは属性があるかを先に確かめます。", "プロセスに見えているバージョンは互換モードの影響を受けることがあります。機能の有無はその機能を直接確認します。"],
    example: `import sys

if hasattr(sys, "getwindowsversion"):
    version = sys.getwindowsversion()
    print(version.major, version.minor, version.build)
else:
    print("Windowsの版を取得できない環境です")`,
    expected: "Windowsでは整数3つが表示されます。その他の環境では説明文が表示されます。"
  },
  "sys.stdout": {
    purpose: "通常の出力先を表す属性です。print() は既定でここへ文字を書きます。複数回の出力をつなげて改行のタイミングを自分で決めたいときは、write() で直接書けます。",
    inputs: [],
    result: "テキストを書き込めるオブジェクトです。write(text) は通常、書き込んだ文字数を返します。",
    pitfalls: ["write() は改行を足さないため、改行したいときは文字列に \\n を書きます。", "ブラウザやノートブックで出力が表示される場所は、実行環境が決めます。"],
    example: `import sys

written = sys.stdout.write("観測点A\\n")
print(written)`,
    expected: "観測点A と表示され、続く行に改行を含めた文字数 5 が表示されます。"
  },
  "sys.stderr": {
    purpose: "エラーや注意メッセージを伝えるための標準の出力先を表します。解析結果を標準出力からCSVとして保存する場合に、注意事項を別の流れに出せばCSVへ混ざりません。",
    inputs: [],
    result: "文字を書き込めるオブジェクトです。print(message, file=sys.stderr) はここへ出力し、戻り値は None です。",
    pitfalls: ["stderr に書く操作だけでは例外は発生せず、終了コードも変わりません。端末や学習画面では stdout と同じ場所に表示される場合があります。"],
    example: `import sys

print("station,depth")
print("A,5")
print("入力に欠測があります", file=sys.stderr)`,
    expected: "標準出力に2行の表、標準エラー出力に1行の注意が書かれます。表示順は環境で前後する場合があります。"
  },
  "sys.stdin": {
    purpose: "標準入力を表す属性です。端末に入力された文字や、別のプログラムから渡されたテキストを1行ずつ読みたいときに使います。readline() は改行を含む1行を返します。",
    inputs: [],
    result: "テキストを読み取れるオブジェクトです。行の読み取りが終わると readline() は空文字列 '' を返します。",
    pitfalls: ["空行を受け取ったときは通常 '\\n' です。入力の終わりの '' と区別してから改行を除きます。入力のないブラウザ実行環境では端末での入力と動きが異なります。"],
    example: `from io import StringIO

practice_input = StringIO("23\\n\\n")
print(practice_input.readline().strip())
print(repr(practice_input.readline()))
print(repr(practice_input.readline()))`,
    expected: "入力待ちを避けるため StringIO で標準入力を模した例です。23、改行だけの文字列、空文字列が順に表示されます。"
  },
  "pathlib.Path.info": {
    purpose: "パスがフォルダー、通常ファイル、リンクのどれかを問い合わせるための属性です。Path.iterdir() で一覧を得た後、各要素の種類を確かめる場合など、以前の確認結果を再利用できます。",
    inputs: [],
    result: "Python 3.14以降で使える PathInfo 互換のオブジェクトです。p.info.is_file() のように属性を読んでから判定メソッドを呼びます。",
    pitfalls: ["ファイルの移動や削除の後も、以前の判定結果が残る場合があります。現在の状態を重視するときは p.is_file() などを直接呼びます。", "info は属性なので p.info() とは書きません。"],
    example: `from pathlib import Path

folder = Path.cwd()
if hasattr(folder, "info"):
    print(folder.info.is_dir(), folder.info.is_file())
else:
    print(folder.is_dir(), folder.is_file())`,
    expected: "現在の作業フォルダーを調べるので True False が表示されます。"
  },
  "pathlib.types": {
    purpose: "パスに関する型注釈を付けるためのモジュールです。型注釈を書くと、エディターや型チェックツールが、関数に渡す値に必要なメソッドがそろっているかを調べやすくなります。",
    inputs: [],
    result: "Python 3.14以降で利用できるモジュールです。たとえば Path.info が備えるメソッドの約束を PathInfo として読み込めます。",
    pitfalls: ["ファイルを開く、書き込む、移動するときは pathlib.Path を使います。型注釈は必要な操作を記述するためのものです。"],
    example: `from pathlib import Path

def path_is_folder(path: Path) -> bool:
    return path.is_dir()

print(path_is_folder(Path.cwd()))`,
    expected: "型注釈の書き方を既存の Path クラスで試す例です。True が表示されます。"
  },
  "pathlib.types.PathInfo": {
    purpose: "Path.info のようにファイルの種類を問い合わせられる値を、引数の型注釈で表すための約束です。PathInfo 型を引数に使うと、呼び出す側は exists() や is_file() などを持つ値を渡すことが分かります。",
    inputs: [],
    result: "Python 3.14以降の Protocol です。調べる対象には Path('名前').info から得た値を使います。",
    pitfalls: ["PathInfo() を呼んで作るためのクラスではありません。問い合わせの結果は保持される場合があるため、ファイルが変更される処理では Path 自体の判定メソッドを検討します。"],
    example: `from pathlib import Path

folder = Path.cwd()
if hasattr(folder, "info"):
    from pathlib.types import PathInfo

    def describe(info: PathInfo) -> str:
        return "フォルダー" if info.is_dir() else "その他"

    print(describe(folder.info))`,
    expected: "Python 3.14以降では フォルダー と表示されます。"
  },
  "pathlib.types.PathInfo.exists": {
    purpose: "Path.info から得た情報を通じて、パスに何かが存在するかを調べます。通常のファイルやフォルダーに加え、リンクや特殊な種類も存在の判定対象です。",
    inputs: [["follow_symlinks", "既定の True ではシンボリックリンクの参照先まで確認します。False ではリンク自体があれば参照先が消えていても True です。"]],
    result: "存在すると True、存在しなければ False です。",
    pitfalls: ["種類は is_dir() や is_file() で確かめます。保存直後などの最新状態には Path.exists() を使います。"],
    example: `from pathlib import Path

p = Path.cwd()
if hasattr(p, "info"):
    print(p.info.exists(follow_symlinks=False))`,
    expected: "Python 3.14以降で、現在の作業フォルダーがあれば True が表示されます。"
  },
  "pathlib.types.PathInfo.is_dir": {
    purpose: "Path.info の判定機能でフォルダーかどうかを調べます。たとえばフォルダーの中身だけに二度目の探索をしたいときに、条件として使えます。",
    inputs: [["follow_symlinks", "True ならリンクの参照先がフォルダーでも True です。False ならリンク自体をフォルダーとして扱いません。"]],
    result: "フォルダーに該当すれば True です。通常ファイルや存在しないパスは False です。",
    pitfalls: ["以前の判定が再利用される場合があります。削除や移動直後に調べるときは Path.is_dir() を直接呼びます。"],
    example: `from pathlib import Path

p = Path.cwd()
if hasattr(p, "info"):
    print(p.info.is_dir())`,
    expected: "Python 3.14以降では True が表示されます。"
  },
  "pathlib.types.PathInfo.is_file": {
    purpose: "Path.info を通じて通常のファイルかどうかを調べます。一覧の中から読み込み対象を選ぶとき、フォルダーを開こうとして起きる例外を避ける条件として使えます。",
    inputs: [["follow_symlinks", "True はリンクの参照先が通常ファイルなら True です。False ではリンクそのものを通常ファイルとして扱いません。"]],
    result: "通常ファイルなら True です。フォルダーや存在しないパスなどは False です。",
    pitfalls: ["ファイルが実際に読み取れるかは、開くときの権限や、その間に削除されたかにも依存します。必要に応じて open() で起きる例外を処理します。"],
    example: `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as work:
    p = Path(work) / "profile.csv"
    p.touch()
    if hasattr(p, "info"):
        print(p.info.is_file())`,
    expected: "Python 3.14以降では、一時フォルダー内に作ったファイルの判定が True になります。"
  },
  "pathlib.types.PathInfo.is_symlink": {
    purpose: "パスそのものがシンボリックリンクか確かめます。シンボリックリンクは別のファイルやフォルダーを参照する入口です。リンクを別扱いにしたいときは、is_file() や is_dir() と組み合わせます。",
    inputs: [],
    result: "シンボリックリンク自体があれば True です。参照先が消えていてもリンクが残っていれば True になります。",
    pitfalls: ["リンクが参照する対象を確認するときは exists()、リンクが指すパスを取得するときは Path.readlink() を使います。"],
    example: `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as work:
    p = Path(work) / "normal.txt"
    p.touch()
    if hasattr(p, "info"):
        print(p.info.is_symlink())`,
    expected: "Python 3.14以降では、例のファイルが普通のファイルなので False が表示されます。"
  },
  "pathlib.WindowsPath": {
    purpose: "Windows上で、Windows形式のパスを使って実際のファイルを開いたり調べたりできるクラスです。通常は pathlib.Path(...) が実行環境に合わせてこのクラスを選びます。",
    inputs: [["*pathsegments", "パスを構成する文字列や Path オブジェクトです。例ではフォルダーとファイル名を別々に渡します。"]],
    result: "パスを表す WindowsPath オブジェクトです。作った時点でファイルは作成されません。",
    pitfalls: ["Windows以外で WindowsPath を作ると例外になります。Windows形式の文字列からファイル名などを取り出すだけなら PureWindowsPath を使えます。"],
    example: `from pathlib import PureWindowsPath, WindowsPath
import sys

path_type = WindowsPath if sys.platform == "win32" else PureWindowsPath
p = path_type("C:/observations", "profile.csv")
print(p.drive, p.name)`,
    expected: "どちらの分岐でも C: profile.csv が表示されます。"
  },
  "pathlib.PureWindowsPath": {
    purpose: "Windows形式のパスを、文字の組み合わせとして解析するクラスです。Linuxやブラウザでも C: のようなドライブ名を認識します。別の端末から届いたパスの文字列からファイル名を切り出す用途に向いています。",
    inputs: [["*pathsegments", "Windows形式のパスの部分です。文字列中のバックスラッシュを避けるなら 'C:/data' のように書けます。"]],
    result: "文字列としてのパスを表す PureWindowsPath オブジェクトです。name、drive、parts などの属性を調べられます。",
    pitfalls: ["実際に存在するかの判定やファイルの読み書きには、実行環境のファイルに対して Path を使います。"],
    example: `from pathlib import PureWindowsPath

p = PureWindowsPath("C:/observations/profile.csv")
print(p.drive, p.stem, p.suffix)`,
    expected: "C: profile .csv が表示されます。"
  },
  "pathlib.PurePosixPath": {
    purpose: "LinuxやmacOSなどでよく見るスラッシュ区切りのパスを解析するクラスです。Windows上でも、Linuxサーバーから受け取ったパス文字列を同じルールで分解できます。",
    inputs: [["*pathsegments", "先頭の / やフォルダー名など、パスの部分を順に指定します。"]],
    result: "PurePosixPath オブジェクトです。ファイル名や親フォルダーを文字の構造から取り出せます。",
    pitfalls: ["途中に / から始まる絶対パスを渡すと、それより前の部分は捨てられます。複数の部分をつなぐ場合は、後から渡す部分の先頭を確認します。"],
    example: `from pathlib import PurePosixPath

p = PurePosixPath("/data/ocean", "profile.csv")
print(p.parent, p.name)`,
    expected: "/data/ocean profile.csv が表示されます。"
  },
  "csv.Dialect": {
    purpose: "CSVの形式をまとめるクラスです。文字の区切り方はファイルごとに違うため、区切り記号、引用符、行末などの設定をひとまとめにして、読む処理と書く処理で共有できます。",
    inputs: [["dialect", "csv.reader() や csv.writer() に、既存の設定名 'excel-tab'、設定クラス、設定オブジェクトなどを渡せます。"]],
    result: "形式に関する設定をまとめたオブジェクトです。既存の設定は csv.get_dialect() で取得できます。",
    pitfalls: ["文字コードはCSV形式の設定と別に open(encoding=...) で指定します。設定を1項目だけ変えたい場合は、reader() に delimiter=';' のように直接渡せます。"],
    example: `import csv

settings = csv.get_dialect("excel-tab")
print(repr(settings.delimiter))
print(list(csv.reader(["name\\tdepth", "A\\t3"], dialect=settings)))`,
    expected: "タブの表現と、[['name', 'depth'], ['A', '3']] が表示されます。"
  },
  "csv.list_dialects": {
    purpose: "現在CSVモジュールに登録されている形式の名前を一覧にします。入力ファイルに合わせて形式を選ぶときや、独自形式を登録できたか確かめるときに使います。",
    inputs: [],
    result: "登録されている名前を文字列として並べたリストです。",
    pitfalls: ["ファイルの形式を推定する操作ではありません。一覧から候補を選ぶか、サンプルを csv.Sniffer().sniff() で調べます。"],
    example: `import csv

names = csv.list_dialects()
print("excel" in names)
print("excel-tab" in names)`,
    expected: "組み込みの形式が登録されているため True が2行表示されます。"
  },
  "csv.get_dialect": {
    purpose: "CSV形式の登録名から、区切りや引用符の設定を取り出します。区切り記号だけ知りたい場合は、その結果から delimiter を読みます。",
    inputs: [["name", "csv.list_dialects() にある名前です。タブ区切りなら 'excel-tab' を指定できます。"]],
    result: "読取り専用の形式オブジェクトです。未知の名前を渡すと csv.Error になります。",
    pitfalls: ["取得した形式の設定を書き換える代わりに、csv.reader(..., dialect=style, delimiter=';') のように必要な値だけ上書きします。"],
    example: `import csv

style = csv.get_dialect("excel-tab")
print(style.delimiter == "\\t")
print(style.quotechar)`,
    expected: "タブ区切りなので True が表示されます。2行目は引用符として使うダブルクォートです。"
  },
  "csv.register_dialect": {
    purpose: "CSV解析に使う設定を名前で登録します。たとえば複数のファイルが同じ計測器固有の形式なら、毎回同じ設定を書かずにその名前を reader() や writer() に渡せます。",
    inputs: [["name", "後から参照する名前です。"], ["dialect", "元になる形式を指定できます。"], ["**fmtparams", "delimiter=';' や lineterminator='\\n' のように、変更したい設定を名前付きで渡します。"]],
    result: "戻り値は None です。設定が現在のPythonの形式一覧に追加されます。",
    pitfalls: ["名前はファイルに保存されず、次の起動時には改めて登録が必要です。同じ名前を使う別処理との衝突を避けて命名します。"],
    example: `import csv

name = "practice_ocean_semicolon"
csv.register_dialect(name, delimiter=";")
try:
    rows = csv.reader(["station;depth", "A;5"], dialect=name)
    print(list(rows))
finally:
    csv.unregister_dialect(name)`,
    expected: "[['station', 'depth'], ['A', '5']] が表示されます。最後に練習用設定を一覧から消します。"
  },
  "csv.unregister_dialect": {
    purpose: "CSVモジュールに登録した形式を名前で削除します。テストや練習の間だけ登録した名前を、処理の終わりで片付けられます。",
    inputs: [["name", "削除したいCSV形式の登録名です。"]],
    result: "戻り値は None です。存在しない名前を渡すと csv.Error が発生します。",
    pitfalls: ["共通の形式を消すと、あとで同じ名前を使う処理が失敗します。片付ける対象を自分で登録した名前に絞ります。"],
    example: `import csv

name = "practice_cleanup"
csv.register_dialect(name, delimiter=";")
print(name in csv.list_dialects())
csv.unregister_dialect(name)
print(name in csv.list_dialects())`,
    expected: "登録後は True、削除後は False です。"
  },
  "csv.Sniffer": {
    purpose: "CSVの先頭部分を手がかりに、使われている区切り文字や、1行目が見出しかどうかを推定するクラスです。形式が固定されていない入力を扱うときに候補を絞れます。",
    inputs: [],
    result: "sniff(sample) や has_header(sample) を呼べるオブジェクトです。コンストラクターにサンプルは渡さず、メソッドで渡します。",
    pitfalls: ["数行だけでは推定しにくいため、桁数や列数の異なるデータも含めます。書式が決まっている場合は、区切り文字や見出しの有無を明示できます。"],
    example: `import csv

sample = "x;y\\n1;2\\n3;4\\n"
detector = csv.Sniffer()
style = detector.sniff(sample, delimiters=",;")
print(style.delimiter, detector.has_header(sample))`,
    expected: "; True が表示されます。"
  },
  "csv.Sniffer.has_header": {
    purpose: "CSVの先頭行が見出しらしいかを推定します。たとえば最初の行だけ文字による列名で、後の行が数値ばかりなら、見出しの可能性が高いと考えます。",
    inputs: [["sample", "先頭行と複数のデータ行を含む文字列です。ファイルから得たテキストなどを渡します。"]],
    result: "見出しがあると推定した場合に True、ないと推定した場合に False です。",
    pitfalls: ["列に文字列ばかり入っていたり、列名と値の長さが似ていたりすると推定を外すことがあります。ファイルを read() してから先頭に戻すには、読み取り位置を移動できるファイルなら seek(0) を使います。"],
    example: `import csv

sample = "depth,temp\\n3,12.5\\n8,11.2\\n"
print(csv.Sniffer().has_header(sample))`,
    expected: "1行目が見出しらしいので True が表示されます。"
  },
  "csv.field_size_limit": {
    purpose: "CSV読込み時に、区切り文字に挟まれた一つの欄へどこまで長い値を許すかを調べたり変更したりします。文章やログを入れた欄で上限エラーが出る場合に、入力仕様に合わせて調整します。",
    inputs: [["new_limit", "省略すると現在の上限を読みます。整数を渡すと、その長さを新しい上限に設定します。"]],
    result: "引数を省略したときは現在の上限です。設定したときは変更前の上限を整数で返します。",
    pitfalls: ["長さの上限は欄ごとです。行数やファイルサイズを制限する設定にはなりません。共有される設定を練習や一時処理で変更する場合は、finally で元に戻します。"],
    example: `import csv

previous = csv.field_size_limit(25)
try:
    print(csv.field_size_limit())
finally:
    csv.field_size_limit(previous)`,
    expected: "変更した上限 25 が表示され、練習の最後に元の設定へ戻ります。"
  }
};
