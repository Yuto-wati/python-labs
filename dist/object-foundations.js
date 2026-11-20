const objectFoundations = [
  {
    id: "fundamentals-objects",
    data: [
      "オブジェクトと型", "Pythonが扱う値を見分ける",
      "数字の12と文字の「12」が、どんな値かを確かめます。", "値・名前・型を区別する",
      "<p>オブジェクトは、Pythonが扱うひとつの値です。例えば、整数の <code>12</code>、文字列の <code>'12'</code>、リストの <code>[12, 15]</code> は、それぞれオブジェクトです。<code>distance = 12</code> と書くと、<code>distance</code> という名前を使って、値の <code>12</code> を取り出せます。</p><p>型は、その値がどんな種類で、どんな操作に使えるかを表します。<code>type(distance)</code> の括弧に調べる値を入れると、その型が得られます。<code>&lt;class 'int'&gt;</code> の <code>int</code> は整数、<code>&lt;class 'str'&gt;</code> の <code>str</code> は文字列です。ここでの <code>class</code> は型を表す言葉です。後のレッスンで自分でも型を作ります。</p>",
      "<p>見本の <code>distance + 3</code> は数の足し算なので15です。<code>label + '3'</code> は文字列同士をつなぐので、12の後ろに3をつないだ <code>123</code> という文字列になります。<code>print()</code> は文字列の引用符を表示しません。見た目だけで型が分からないときは <code>type()</code> で確かめましょう。<code>print('整数の型', type(distance))</code> のようにカンマで値を区切ると、左から順に空白を挟んで表示されます。</p>",
      "整数の7を meter に、文字列の '7' を label に代入します。meter に整数2を足した結果、label に文字列 '2' をつないだ結果、meter と label の型の順に、4行で表示してください。実行前に、1行目は9、2行目は72、3行目は int、4行目は str になる理由を考えましょう。",
      "文字列として使う値を、半角の引用符で囲みます。型は print(type(meter)) の形で表示できます。",
      "distance = 12\nlabel = '12'\n\nprint('整数の型', type(distance))\nprint('文字列の型', type(label))\nprint('12 に 3 を足す', distance + 3)\nprint('12 に文字の 3 をつなぐ', label + '3')",
      "meter = 7\nlabel = '7'\n\n# 計算結果と元の値の型を、指定された順に4行で表示する",
      "meter = 7\nlabel = '7'\n\nprint(meter + 2)\nprint(label + '2')\nprint(type(meter))\nprint(type(label))"
    ]
  },
  {
    id: "fundamentals-function-call",
    data: [
      "関数・引数・戻り値", "関数に渡した値と結果を追う",
      "水深に補正値を足し、結果を受け取って使います。", "入力、既定値、戻り値、表示を区別する",
      "<p>関数は、名前で呼び出せるひとまとまりの処理です。見本の <code>def add_offset(depth, offset=0):</code> では、水深を受け取る名前を <code>depth</code>、足す補正値を受け取る名前を <code>offset</code> と決めています。<code>offset=0</code> は、この入力を省略したときに0を使うという設定です。</p><p><code>add_offset(12, offset=3)</code> のように呼ぶと、12と3を関数へ渡します。渡す値を引数と呼びます。先頭の12は定義の先頭の <code>depth</code> に入り、<code>offset=3</code> の3は指定した名前の <code>offset</code> に入ります。<code>return depth + offset</code> は、足し算の結果を関数を呼んだ場所へ返します。この値が戻り値です。</p>",
      "<p>見本の <code>original = add_offset(measured)</code> では、水深12と既定の補正値0から12が返ります。<code>corrected = add_offset(measured, offset=3)</code> には15が入ります。この時点では結果は変数に入っただけです。続く <code>print()</code> が、変数に入った値を出力欄へ表示します。元の <code>measured</code> の12は変わりません。</p><p>呼び出し側の <code>offset=3</code> は今回だけの指定です。次の呼び出しで省略すると、定義で決めた0が使われます。</p>",
      "観測した水深20に対し、補正なし、補正値2、補正値−4で add_offset() を3回呼びます。戻り値をそれぞれ original、deeper、shallower に受け取ります。3つの戻り値と元の measured を順に表示し、20、22、16、20になることを確認してください。",
      "補正なしの呼び出しは add_offset(measured) です。水深から4を引くときは引数を offset=-4 とします。",
      "def add_offset(depth, offset=0):\n    return depth + offset\n\nmeasured = 12\noriginal = add_offset(measured)\ncorrected = add_offset(measured, offset=3)\n\nprint('補正なし', original)\nprint('補正値3', corrected)\nprint('入力した水深', measured)",
      "def add_offset(depth, offset=0):\n    return depth + offset\n\nmeasured = 20\n\n# 3回呼び出し、戻り値をそれぞれ変数に入れる\n# 3つの戻り値と元の水深を順に表示する",
      "def add_offset(depth, offset=0):\n    return depth + offset\n\nmeasured = 20\noriginal = add_offset(measured)\ndeeper = add_offset(measured, offset=2)\nshallower = add_offset(measured, offset=-4)\n\nprint(original)\nprint(deeper)\nprint(shallower)\nprint(measured)"
    ]
  },
  {
    id: "fundamentals-classes",
    data: [
      "クラスとインスタンス", "同じ型から観測地点を作る",
      "地点名と水深をひとまとまりにし、二つの地点の値を作ります。", "クラスの定義と、クラスに属する値を区別する",
      "<p>クラスは、同じ種類のオブジェクトがどんな値や処理を持つかを決める定義です。見本では <code>class Station:</code> の次に字下げした行が、観測地点という型の定義です。<code>int</code> や <code>str</code> はPythonに用意されているクラスで、<code>Station</code> は今回自分で作るクラスです。</p><p><code>Station('河口', 18)</code> と呼ぶと、新しい観測地点オブジェクトが作られます。特定のクラスから作ったオブジェクトを、そのクラスのインスタンスと呼びます。<code>station = Station('河口', 18)</code> では、返ったインスタンスを <code>station</code> という名前で使えます。</p>",
      "<p>インスタンスを作るとき、Pythonは最初の値を設定するために <code>__init__</code> という名前を探します。これはPythonが決めた名前なので、左右の下線を2本ずつ含めて書きます。<code>init</code> という名前で定義した場合は通常のメソッドになり、作った直後の初期化には使われません。<code>self</code> には作られた地点が自動で渡されるので、<code>Station(...)</code> の括弧には地点名と水深を渡します。<code>self.name = name</code> と <code>self.depth = depth</code> は、受け取った値をその地点の <code>name</code> と <code>depth</code> に保存しています。オブジェクトが名前で持つ値を属性と呼び、ここでは <code>station.depth</code> の形で読み取ります。</p><p>見本は二つの地点を作ります。型はどちらも <code>Station</code> で、値は「河口 18」と「湾口 30」です。同じクラスに属する別々のインスタンスなので、それぞれ異なる水深を持てます。</p>",
      "用意された Station を使い、「防波堤」では水深4、「沿岸」では水深12のオブジェクトを作り、pier と coast に保存します。各地点の名前と水深を1行ずつ表示してください。最後に type(pier) == type(coast) を表示し、同じクラスに属するかを確認します。出力は順に「防波堤 4」「沿岸 12」「True」です。",
      "新しい値を作るときは Station('防波堤', 4) と書きます。pier.name と pier.depth は括弧を付けずに読み取ります。",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\nstation = Station('河口', 18)\nother = Station('湾口', 30)\n\nprint(station.name, station.depth)\nprint(other.name, other.depth)\nprint(type(station) == type(other))",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n# 防波堤の pier と沿岸の coast を作る\n# 地点名と水深、二つの型が等しいかを表示する",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 4)\ncoast = Station('沿岸', 12)\n\nprint(pier.name, pier.depth)\nprint(coast.name, coast.depth)\nprint(type(pier) == type(coast))"
    ]
  },
  {
    id: "fundamentals-attributes",
    data: [
      "属性の読み取りと更新", "どの地点の水深が変わるか確かめる",
      "ドットの左に置く名前で、読み書きの対象を指定します。", "属性への代入と変数への代入を区別する",
      "<p>属性は、オブジェクトが名前を付けて持つ値です。<code>pier.depth</code> と書くと、ドットの左にある <code>pier</code> が指す地点から、右の <code>depth</code> という属性を取り出せます。水深を読むときは、属性名の後ろに括弧を付けずに書きます。</p><p><code>old_depth = pier.depth</code> は、水深を読み取って、その値を <code>old_depth</code> に記録します。<code>pier.depth = 6</code> は、地点が持つ水深を新しい値に変えます。このStationの <code>depth</code> は書き換え可能です。ほかのクラスには、読み取りだけに使える属性もあります。</p>",
      "<p>見本の最初の地点では水深5を <code>old_depth</code> に記録し、その後に <code>pier.depth</code> を6へ更新します。出力は「記録した値 5」「更新した地点 6」「別の地点 12」です。<code>old_depth</code> は読み取ったときの整数5を覚えています。<code>coast</code> は別に作った地点なので、<code>pier.depth</code> へ代入しても、その水深は変わりません。</p>",
      "防波堤の水深が8から10へ訂正されたことにします。訂正前の pier.depth を before に記録してから、pier.depth に10を代入してください。before、訂正後の pier.depth、沿岸の coast.depth を順に表示して、8、10、17になることを確認します。",
      "記録は before = pier.depth、訂正は pier.depth = 10 です。順番を入れ替えると before に訂正後の値が入ります。",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 5)\ncoast = Station('沿岸', 12)\nold_depth = pier.depth\npier.depth = 6\n\nprint('記録した値', old_depth)\nprint('更新した地点', pier.depth)\nprint('別の地点', coast.depth)",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\n# 現在の水深を記録し、防波堤だけ訂正して3つの値を表示する",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\nbefore = pier.depth\npier.depth = 10\n\nprint(before)\nprint(pier.depth)\nprint(coast.depth)"
    ]
  },
  {
    id: "fundamentals-methods",
    data: [
      "メソッドと呼び出す対象", "二つの地点で同じメソッドを使う",
      "ドットの左を変えると、同じ処理が別の地点に対して働きます。", "関数の呼び出しとインスタンスのメソッドを対応付ける",
      "<p>メソッドは、クラスに定義され、そのクラスのオブジェクトなどを対象にして呼び出せる処理です。<code>offset_depth</code> は <code>class Station:</code> の内側で <code>def</code> を使って定義しています。<code>pier.offset_depth(2)</code> と書くと、Pythonがドットの左の <code>pier</code> を <code>self</code> に、括弧の中の2を <code>offset</code> に渡します。</p><p>見本には、クラスの外で定義する関数 <code>add_offset(depth, offset)</code> もあります。<code>add_offset(pier.depth, 2)</code> では、自分で水深と補正値を両方渡します。<code>pier.offset_depth(2)</code> では、メソッドの中の <code>self.depth</code> が <code>pier</code> の水深を読み取るので、呼び出し側は補正値を渡せば計算できます。</p>",
      "<p>見本の水深は、防波堤が8、沿岸が17です。最初の3行の出力は <code>10</code>、<code>10</code>、<code>19</code> です。1行目と2行目は計算の対象が同じ防波堤です。3行目はドットの左が沿岸なので、17に2を足します。どちらの呼び出しでも計算結果を返すだけなので、最後に表示する防波堤の元の水深は8です。</p><p><code>pier.depth</code> は属性から値を読み、<code>pier.offset_depth(2)</code> はメソッドを実行します。メソッドの中で属性に代入すれば、対象の値を変更するメソッドも作れます。</p>",
      "防波堤の水深8と沿岸の水深17に、両方とも補正値−3を適用します。pier.offset_depth(...) と coast.offset_depth(...) の戻り値を一つずつ表示して、5と14になることを確認してください。その後、両地点の元の depth を1行で表示して「8 17」と確かめます。",
      "同じ補正値でも、ドットの左の対象によって使用する水深が変わります。補正値には -3 を使います。",
      "def add_offset(depth, offset):\n    return depth + offset\n\nclass Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\nprint(add_offset(pier.depth, 2))\nprint(pier.offset_depth(2))\nprint(coast.offset_depth(2))\nprint(pier.depth)",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\n# 両地点で補正値 -3 を渡して結果を表示する\n# 両地点の元の水深を1行に表示する",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\nprint(pier.offset_depth(-3))\nprint(coast.offset_depth(-3))\nprint(pier.depth, coast.depth)"
    ]
  },
  {
    id: "fundamentals-module-basics",
    data: [
      "モジュールとimport", "数学のモジュールから道具を取り出す",
      "mathに入っている関数と値を、ドットの後ろに名前を書いて使います。", "モジュールを読み込み、その中の関数と値を使う",
      "<p>モジュールは、関数、クラス、値などをまとめた単位です。再利用するために配布されたまとまりをライブラリと呼び、複数のモジュールを含むことがあります。<code>math</code> はPythonに含まれている数学用のモジュールです。<code>import math</code> を実行すると、このコードで <code>math</code> が使えるようになります。</p><p><code>math.sqrt(36)</code> はモジュールから <code>sqrt</code> を選び、引数36を渡して関数を呼び出します。<code>sqrt()</code> は、二乗すると入力と同じになる0以上の数を返します。<code>math.pi</code> はモジュールが持っている円周率の値です。<code>pi</code> の後ろは括弧なしで、値を読み取ります。</p>",
      "<p>見本は最初に <code>math.sqrt(36)</code> で6.0を求め、その後 <code>import math as m</code> で同じモジュールを <code>m</code> という別名でも使えるようにしています。<code>m.sqrt(36)</code> も6.0です。最後の <code>m.pi</code> は3.14159から始まる数を表示します。ドットの左はモジュール名または別名で、右はモジュールが持っている名前です。</p>",
      "mathをmという別名で使い、49の平方根と、円周率の値を順に表示してください。平方根の出力が7.0になることを確認しましょう。そのあと49を81に変更し、どの行が9.0に変わり、どの行が変わらないか確かめます。",
      "読み込みは import math as m、平方根は m.sqrt(49)、円周率は m.pi です。",
      "import math\nimport math as m\n\nprint('math で呼ぶ', math.sqrt(36))\nprint('m で呼ぶ', m.sqrt(36))\nprint('円周率', m.pi)",
      "import math as m\n\n# 49の平方根を表示する\n# 円周率の値を表示する",
      "import math as m\n\nprint(m.sqrt(49))\nprint(m.pi)"
    ]
  },
  {
    id: expressionRulesLesson,
    data: [
      "式を読む原則（ドット・丸括弧・アンダースコア）", "名前・ドット・丸括弧を順番に読む",
      "名前を書いたとき、ドットで属性を取ったとき、丸括弧で呼んだときの違いを追います。", "記号の位置と、その時点で得られた値から次の動きを判断する",
      "<p>長い式は、小さな式が順につながっています。<code>reading.offset(2)</code> なら、まず <code>reading</code> が指す観測データを取り出し、ドットで <code>offset</code> という処理を取り出し、最後に <code>(2)</code> で呼びます。呼ぶ時点では、先に取り出したものがどんな値かを考えます。</p>",
      "<p><code>type(reading.depth).__name__</code> では、<code>reading.depth</code> から整数 30、<code>type(30)</code> から整数の型 <code>int</code>、最後の <code>.__name__</code> から文字列 <code>'int'</code> を得ます。<code>__name__</code> の前後の下線は名前の一部です。この式で <code>type</code> の後に括弧があるのは型を調べる処理を呼ぶためで、<code>__name__</code> の後まで進むと、手に入るのはすでに名前を表す文字列です。</p>",
      "水深18の reading を使います。reading.offset を呼び出す前の状態で action に入れ、callable(action) を表示してください。次に action(3) を呼んで結果を表示します。さらに reading.depth、type(reading.depth).__name__、Reading.__name__ の順に表示してください。出力は5行で True、21、18、int、Reading です。実行前に、各行で丸括弧をどの値につけるかと、その理由を考えてみましょう。",
      "action = reading.offset で、対象を覚えた処理を受け取れます。補正の実行は action(3) です。型の名前は type(reading.depth).__name__ で読めます。",
      expressionRulesSetup + "\n\nprint(reading.depth)\nprint(callable(reading.offset), callable(reading.depth))\nprint(action(2))\nprint(reading.name, Reading.__name__)\nprint(type(reading.depth).__name__)\nprint(__name__)",
      expressionRulesClass + "\n\nreading = Reading(18)\n\n# 補正の処理を action に入れてから、指定の5行を表示する",
      expressionRulesClass + "\n\nreading = Reading(18)\naction = reading.offset\n\nprint(callable(action))\nprint(action(3))\nprint(reading.depth)\nprint(type(reading.depth).__name__)\nprint(Reading.__name__)\nassert reading.depth == 18"
    ]
  },
  {
    id: "fundamentals-api-map",
    data: [
      "モジュールからオブジェクトへ", "ファイル名の操作で6つの用語をつなぐ",
      "ファイル名を表す値を作り、属性を読み、メソッドで名前を組み替えます。", "一つのコードの中で、モジュール・クラス・オブジェクト・属性・メソッド・関数を識別する",
      "<p><code>import pathlib</code> で、ファイルやフォルダの場所を扱う「パス」のモジュールを使えるようにします。<code>pathlib.Path</code> はその中にあるクラスです。<code>pathlib.Path('summary.txt')</code> と呼ぶと、<code>summary.txt</code> という場所を表すオブジェクトが作られます。この行だけではファイルを作ったり開いたりしません。</p><p><code>path.name</code> は、そのオブジェクトの最後の名前を返す属性です。<code>path.with_suffix('.csv')</code> は、末尾の拡張子を置き換えた新しいパスを返すメソッドです。置き換える拡張子は、<code>'.csv'</code> のように先頭のドットを含めて渡します。<code>len(path.name)</code> では、Pythonに用意されている関数 <code>len()</code> にファイル名の文字列を渡し、その文字数を受け取ります。</p>",
      "<ul><li><code>pathlib</code> は道具をまとめたモジュールです。</li><li><code>pathlib.Path</code> はパスオブジェクトを作るクラスです。</li><li><code>path</code> は作ったパスオブジェクトを指す名前です。</li><li><code>path.name</code> はそのオブジェクトのデータを読む属性です。</li><li><code>path.with_suffix('.csv')</code> はそのオブジェクトを対象に呼ぶメソッドです。</li><li><code>len(path.name)</code> は必要な値を括弧に入れて呼ぶ関数です。</li></ul><p>見本の出力は、元の名前 <code>summary.txt</code>、新しい名前 <code>summary.csv</code>、元の名前の文字数11です。<code>with_suffix()</code> が作るのは新しいパスで、元のパスも実際のファイルも変わりません。</p>",
      "観測値のファイル名 'data.txt' を表すパスを作り、元のパスを path に入れます。拡張子を '.csv' に差し替えた新しいパスを output に入れましょう。path と output それぞれの name 属性を読み、最後に元の名前の文字数を表示してください。答えは順に「data.txt」「data.csv」「8」です。",
      "最後の名前は name 属性で読み取ります。len() の引数には、path.name で得た文字列を渡します。",
      "import pathlib\n\npath = pathlib.Path('summary.txt')\noutput = path.with_suffix('.csv')\n\nprint('元の名前', path.name)\nprint('新しい名前', output.name)\nprint('元の名前の文字数', len(path.name))",
      "import pathlib\n\nfilename = 'data.txt'\n\n# path を作り、拡張子を変更した結果を output に入れる\n# 元の名前、新しい名前、元の名前の文字数を順に表示する",
      "import pathlib\n\nfilename = 'data.txt'\npath = pathlib.Path(filename)\noutput = path.with_suffix('.csv')\n\nprint(path.name)\nprint(output.name)\nprint(len(path.name))"
    ]
  }
];
