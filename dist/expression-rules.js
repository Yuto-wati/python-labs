const expressionRulesLesson = "fundamentals-expression-rules";

const expressionRulesClass = `class Reading:
    def __init__(self, depth):
        self.depth = depth
        self.name = '河口'

    def offset(self, change):
        return self.depth + change`;

const expressionRulesSetup = expressionRulesClass + "\n\nreading = Reading(30)\naction = reading.offset";

const expressionRulesSections = [
  {
    title: "名前を書くと、何が手に入るか",
    introduction: "式とは、Pythonが読んで値を得るコードです。たとえば 30 は整数を、'reading' は文字列を作ります。引用符を付けずに reading と書くと、Pythonは今の場所でその名前を探し、結び付いている値を取り出します。右側に書いた式の結果を、= の左の名前へ入れられます。",
    rows: [
      ["reading", "最初のコードで Reading(30) から作った観測データです。水深30と地点名 '河口' を持ちます。名前を読むと、そのデータが得られます。"],
      ["'reading'", "r、e、a、d、i、n、g を並べた文字列です。引用符の内側は文字として読みます。"],
      ["action = reading.offset", "水深30の reading に結び付いた処理が action に入ります。ここでの操作は受け渡しなので、補正はまだ計算されません。"]
    ]
  },
  {
    title: "ドットの左で対象、右で取り出す名前を決める",
    introduction: "対象.名前 という形では、Pythonは先に左を評価して対象を1つ決め、その対象から右に書いた名前を探します。対象が名前で持つ値を属性と呼びます。数や文字列が得られる属性も、呼び出せる処理が得られる属性もあります。",
    rows: [
      ["reading.depth", "左の reading から得た観測データの中で depth を探します。結果は整数の 30 です。右側の depth は、探す名前をそのまま書いたものです。"],
      ["depth", "ドットなしなので、今のコードで depth という名前を探します。この例ではクラスの外に depth という変数を作っていないため、ここで読むと NameError です。"],
      ["reading.offset", "同じ観測データから offset という処理を取り出します。取り出した処理は、どの観測データを使うかを覚えています。このような処理をメソッドと呼びます。"],
      ["field = 'depth'\ngetattr(reading, field)", "変数 field の中身を属性名として使いたいときは getattr に対象と名前の文字列を渡します。このコードは reading の depth を探して 30 を返します。reading.field と書く場合は、文字どおり field を探します。"],
      ["{'depth': 30}['depth']", "辞書が持つ登録名（キー）から値を取り出すときは角括弧を使います。この例ではキー 'depth' に対応する 30 が返ります。"],
      ["3.5\n'data.csv'", "3.5 の点は小数の書き方の一部です。'data.csv' の点は引用符の中の文字です。属性を取り出すドットは、reading.depth のように対象と名前の間にあります。"],
      ["class Gauge:\n    @property\n    def doubled(self):\n        return 3 * 2\n\nGauge().doubled", "属性を読む段階で計算が動く場合もあります。Gauge() で対象を作り、.doubled を読むと、@property で登録した計算が動いて整数6が得られます。.doubled() と書くと、得られた整数6をさらに呼ぼうとして TypeError になります。"]
    ]
  },
  {
    title: "値の後ろに丸括弧を書くと、その値を呼び出す",
    introduction: "式(引数) の形は、式で得た値に処理を実行させる形です。括弧で渡す値を引数と呼びます。関数、クラス、メソッドなど、呼べる種類の値があります。callable(値) で、Pythonがその値を呼び出せるかを調べられます。呼べる値でも、渡せる引数の種類や個数は処理ごとに決まっています。",
    rows: [
      ["reading.offset(2)", "まず reading.offset で処理を取り出し、次にその処理を整数2で呼びます。メソッドの中で self は水深30の reading、change は2です。足し算の結果は32です。"],
      ["action = reading.offset\naction(2)", "1行目で処理を受け取り、2行目の丸括弧で初めて呼びます。水深30の reading が self、整数2が change に入り、30 + 2 の答え32が返ります。練習の水深18で action(3) なら、18 + 3 の答え21です。"],
      ["callable(reading.offset)\ncallable(reading.depth)", "前者は True、後者は False です。offset は呼べる処理で、depth から得られる値は整数30です。reading.depth() と書くと、30を呼ぼうとするため TypeError が出ます。"],
      ["reading.offset()", "丸括弧が空でも呼び出しは行います。この処理には change が必要なため、引数が足りず TypeError になります。"],
      ["Reading(30)", "ドットなしで Reading というクラスの値を取り出し、30を渡して呼びます。このクラスでは、新しい観測データができ、水深が30に設定されます。"],
      ["import math as m\nfrom math import sqrt\nm.sqrt(36)\nsqrt(36)", "2つの import で、モジュールを指す m と、その中の関数を直接指す sqrt を用意します。m.sqrt(36) はモジュールから関数を取り出して呼び、sqrt(36) は直接取り出して呼びます。どちらも6.0を返します。"],
      ["import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\na.shape\na.reshape(3, 2).shape", "a.shape で2行3列を表す組 (2, 3) を読みます。a.reshape(3, 2) では取り出したメソッドに3行・2列を指定します。得られた配列から .shape を読むと (3, 2) です。"],
      ["(2 + 3) * 4\n(5)\n(5,)\n()", "値の後ろに続かない括弧にも使い道があります。(2 + 3) は先に足すまとまりで、全体の結果は20です。(5) は整数5、(5,) は5を1つ入れたタプル（値をまとめた組）、() は空のタプルです。"],
      ["def offset(self, change):", "def に続く括弧は、関数を定義するときの書き方です。中には値を受け取る名前を書くので、この行ではまだ self や change の値は決まりません。"]
    ]
  },
  {
    title: "下線は名前の一部。先頭と末尾の位置にも意味がある",
    introduction: "アンダースコア（_）も名前を作る文字です。depth、_depth、__depth、__depth__ は4つの異なる名前です。Pythonやライブラリが決めた名前を使う場合は、どこに何本あるかを含めて同じ名前を書きます。呼べるかどうかは、名前から得られる値で決まります。",
    rows: [
      ["_depth / depth_ / class_", "_depth のように先頭1本は、外から直接使うことを想定していない名前を示す慣習です。値を読めるかどうかは、属性や変数が実際にあるかで決まります。末尾の1本には、class のように文法で使う名前を避けて class_ と名付ける使い方があります。"],
      ["class Reading:\n    def __init__(self, depth):\n        self.__depth = depth", "クラスの中に書いた __depth のように先頭2本以上で末尾が2本未満の名前は、Pythonによって _Reading__depth のような名前に変換されます。親子のクラスで同じ名前を作ったときの衝突を避ける仕組みです。最初の見本の self.depth は下線のない別の属性です。"],
      ["__name__ / __init__ / __depth__", "先頭と末尾に2本ずつ付く形は、Pythonが決めた特別な名前に使われます。__name__ は名前を読む項目、__init__ は作った値を初期化するためのメソッドです。自分で __depth__ という名前を作るだけでは、その名前に対応して自動で行われる処理はありません。"],
      ["reading.name\nReading.__name__", "reading.name は、自分で self.name に保存した地点名 '河口' を読みます。Reading.__name__ は Python が Reading というクラスに付けた名前 'Reading' を読みます。どちらも得られるのは文字列なので、そのまま print に渡せます。"],
      ["type(reading.depth).__name__", "reading.depth から30を得て、type(30) で整数の型 int を得ます。int が持つ名前を .__name__ で読むと文字列 'int' です。さらに () を付けると、その文字列を呼ぼうとして TypeError になります。"],
      ["(30).__name__", "ドットの左が整数30そのものです。この値は __name__ を持たないので AttributeError です。整数の型 int のほうは名前を持つので、type(30).__name__ なら 'int' が得られます。"],
      ["print(__name__)", "ドットなしの __name__ は、実行中のモジュールが持つ変数を直接読みます。Python Labのエディタでは __main__ と表示されます。sensor.py を import sensor で読み込んだ場合、sensor.py 自身の中では sensor になります。"],
      ["Reading(30) と __init__\nlen([10, 20]) と __len__", "Pythonは特定の場面で決められた名前を自動で使います。この例の Reading(30) では、Pythonが __init__ を使って、新しいデータを self に、30を depth に渡します。len([10, 20]) では、リストの型が持つ __len__ を使って中身の個数2を求めます。init や length は通常の名前として使えます。"],
      ["class Twice:\n    def __call__(self, number):\n        return number * 2\n\noperation = Twice()\noperation(3)", "クラスで __call__ を定義すると、そのクラスで作った値も呼べます。Twice() で作った operation を整数3で呼ぶと、Pythonが __call__ にその値と3を渡し、6が返ります。"]
    ]
  },
  {
    title: "エラーから、どの段階で止まったかを判断する",
    introduction: "まず名前が見つかったか、次にドットの右を取り出せたか、最後に丸括弧で呼べたかを順に見ます。",
    rows: [
      ["depth", "この例では外側の名前 depth が見つからず NameError です。観測データに保存した属性を読む式は reading.depth です。"],
      ["reading.height", "reading は見つかります。そこに height がないため AttributeError です。"],
      ["reading.depth()", "reading.depth まで進むと整数30が見つかります。この整数は呼べないため TypeError です。"],
      ["reading.offset()", "reading.offset までは呼べる処理が見つかります。引数 change を渡していないため TypeError です。"]
    ]
  }
];
