const objectFoundations = [
  {
    id: "fundamentals-objects",
    data: [
      "値の型・type()", "数字の12と文字の「12」を見分ける",
      "type() で、この値が数か文字かを確かめます。", "type(調べたい値) の結果を表示する",
      "<p>前のレッスンでは、値に名前を付けてから <code>print()</code> で表示しました。今回は、その値がどんな種類かを調べます。Pythonでは値の種類を<strong>型</strong>と呼びます。<code>12</code> は数の12です。<code>'12'</code> は数字の文字が2個並んだ値です。このような文字の並びを<strong>文字列</strong>と呼びます。コードで文字列を書くときは、半角の <code>'</code> を最初と最後に1個ずつ置きます。</p>",
      "<p><code>type()</code> の括弧には、種類を知りたい値を1個入れます。見本の <code>number</code> に入っているのは、引用符を付けずに書いた数の <code>12</code> です。<code>number_kind = type(number)</code> で調べた結果を <code>number_kind</code> に入れ、<code>print(number_kind)</code> で表示すると <code>&lt;class 'int'&gt;</code> と出ます。<code>int</code> は整数の型です。同じ操作を <code>label</code> の文字列 <code>'12'</code> に行うと、表示は <code>&lt;class 'str'&gt;</code> です。<code>str</code> は文字列の型です。</p><p><code>print(label)</code> と書くと、文字列の中身の <code>12</code> だけが表示されます。引用符はコードで文字列の範囲を指定する記号なので、外側の引用符は出力には現れません。<code>print(number)</code> も見た目は <code>12</code> です。この違いを確かめるのが <code>type()</code> です。</p>",
      "補助コードには数の7を入れた number と、文字列の '7' を入れた label があります。type() で number の型を調べて number_kind に入れ、label の型を調べて label_kind に入れてください。両方をこの順で別々に表示します。出力は1行目が <class 'int'>、2行目が <class 'str'> です。",
      "例題と同じように、number_kind = type(number) と label_kind = type(label) を書きます。次の2行は print(number_kind) と print(label_kind) です。",
      "number = 12\nlabel = '12'\nnumber_kind = type(number)\nlabel_kind = type(label)\nprint(number_kind)\nprint(label_kind)",
      "number = 7\nlabel = '7'\n",
      "number = 7\nlabel = '7'\nnumber_kind = type(number)\nlabel_kind = type(label)\nprint(number_kind)\nprint(label_kind)"
    ]
  },
  {
    id: "fundamentals-function-call",
    data: [
      "関数の既定値", "引数が省かれたときの値を決める",
      "呼ぶたびに、指定した値があるかを確認します。", "定義の中に既定値を書き、省略時に使う",
      "<p><code>def add_offset(depth, offset=0):</code> の <code>offset=0</code> は、呼ぶときに補正値が省かれた場合に0を使うという設定です。この用意された値を<strong>既定値（きていち）</strong>と呼びます。<code>depth</code> には既定値を書いていないので、水深は毎回渡します。</p>",
      "<p>見本の1回目 <code>add_offset(12, offset=3)</code> では <code>depth=12</code>、<code>offset=3</code> で、<code>12 + 3</code> の結果15が返ります。続く <code>add_offset(12)</code> では補正値が省かれたので、<code>offset=0</code> です。<code>12 + 0</code> の結果12が返ります。1回目に渡した3は、2回目の設定には引き継がれません。</p><p><a href=\"index.html?lesson=fundamentals-mutable-default\">既定値が空のリストの場合に起きることを読む</a></p>",
      "add_offset の定義を完成させ、補正値の既定値を 2 にしてください。実行末尾のコードは、水深4で補正値を省く、水深4に補正値5を指定する、水深7でまた省く、の順で呼びます。出力は 6、9、9 の3行です。",
      "def の丸括弧に depth と offset=2 を置きます。呼ぶ側に offset=5 が書いてあるときだけ5を使います。",
      "def add_offset(depth, offset=0):\n    return depth + offset\n\nchanged = add_offset(12, offset=3)\noriginal = add_offset(12)\nprint(changed)\nprint(original)",
      "\n\nfirst = add_offset(4)\nsecond = add_offset(4, offset=5)\nthird = add_offset(7)\nprint(first)\nprint(second)\nprint(third)",
      "def add_offset(depth, offset=2):\n    return depth + offset\n\nfirst = add_offset(4)\nsecond = add_offset(4, offset=5)\nthird = add_offset(7)\nprint(first)\nprint(second)\nprint(third)"
    ]
  },
  {
    id: "fundamentals-classes",
    data: [
      "クラスで最初の値を設定する", "作った観測地点に初めの水深を記録する",
      "クラスを呼んで地点を作るたびに、その地点に値を入れます。", "__init__ で作った直後の地点に記録する",
      "<p>前のレッスンでは <code>self</code> に処理の相手となる地点が入ることを確認しました。<code>Station(18)</code> で新しい地点ができると、Pythonはその地点を <code>self</code>、括弧で渡した <code>18</code> を <code>depth</code> に入れて <code>__init__</code> を呼びます。<code>__init__</code> はPythonが探す決まった名前で、左右に下線を2本ずつ書きます。</p>",
      "<p><code>self.depth = depth</code> の右の <code>depth</code> は、この1回に受け取った数です。見本の1回目では18を取り出し、左の <code>self.depth</code>、つまり作った地点の水深の項目に入れます。あとで <code>pier.depth</code> を読むと18です。2回目の <code>Station(30)</code> では別の地点の水深に30が入り、<code>pier</code> の水深は18のままです。</p><table><thead><tr><th>練習の pier = Station(4)</th><th>どこに入るか</th></tr></thead><tbody><tr><td>Pythonが新しく作った地点</td><td>Pythonが最初の <code>self</code> に渡します。</td></tr><tr><td>丸括弧に書いた数4</td><td>二番目の <code>depth</code> に入ります。<code>self.depth = depth</code> で、その地点の水深として4を保存します。</td></tr></tbody></table>",
      "Station を完成させます。用意された def __init__ の内側にある pass は、今は何もしないという仮の目印です。その1行を、水深の引数 depth を新しい地点の depth 属性へ記録する行に置き換えてください。用意した2つの呼び出しで、それぞれ4と12が表示されます。",
      "def の行よりさらに半角スペース4個分右に書きます。= の右が今回の深さ depth、左が作られる地点の水深 self.depth です。",
      "class Station:\n    def __init__(self, depth):\n        self.depth = depth\n\npier = Station(18)\ncoast = Station(30)\nprint(pier.depth)\nprint(coast.depth)",
      "class Station:\n    def __init__(self, depth):\n        pass\n\npier = Station(4)\ncoast = Station(12)\nprint(pier.depth)\nprint(coast.depth)",
      "class Station:\n    def __init__(self, depth):\n        self.depth = depth\n\npier = Station(4)\ncoast = Station(12)\nprint(pier.depth)\nprint(coast.depth)"
    ]
  },
  {
    id: "fundamentals-attributes",
    data: [
      "属性の読み取りと更新", "どの地点の水深が変わるか確かめる",
      "ドットの左に置く名前で、読み書きの対象を指定します。", "属性への代入と変数への代入を区別する",
      "<p>属性は、オブジェクトが名前を付けて持つ値です。<code>pier.depth</code> と書くと、ドットの左にある <code>pier</code> が指す地点から、右の <code>depth</code> という属性を取り出せます。水深を読むときは、属性名の後ろに括弧を付けずに書きます。</p><p><code>old_depth = pier.depth</code> は、水深を読み取って、その値を <code>old_depth</code> に記録します。<code>pier.depth = 6</code> は、地点が持つ水深を新しい値に変えます。このStationの <code>depth</code> は書き換え可能です。ほかのクラスには、読み取りだけに使える属性もあります。</p>",
      "<p>見本の最初の地点では水深5を <code>old_depth</code> に記録し、その後に <code>pier.depth</code> を6へ更新します。出力は「記録した値 5」「更新した地点 6」「別の地点 12」です。<code>old_depth</code> は読み取ったときの整数5を覚えています。<code>coast</code> は別に作った地点なので、<code>pier.depth</code> へ代入しても、その水深は変わりません。</p>",
      "防波堤の水深が8から10へ訂正されたことにします。用意された record と pier は、同じ防波堤の地点を指しています。変更前の pier.depth を before に記録し、record の水深を10に変更してください。before、record.depth、pier.depth、coast.depth を順に表示します。出力は8、10、10、17です。",
      "最初に before = pier.depth で数を記録します。record.depth = 10 が変更するのは、record と pier が共に指す地点です。沿岸の coast は別に作った地点です。",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 5)\ncoast = Station('沿岸', 12)\nold_depth = pier.depth\npier.depth = 6\n\nprint('記録した値', old_depth)\nprint('更新した地点', pier.depth)\nprint('別の地点', coast.depth)",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\nrecord = pier\n",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\nrecord = pier\nbefore = pier.depth\nrecord.depth = 10\n\nprint(before)\nprint(record.depth)\nprint(pier.depth)\nprint(coast.depth)"
    ]
  },
  {
    id: "fundamentals-methods",
    data: [
      "メソッドと呼び出す対象", "二つの地点で同じメソッドを使う",
      "ドットの左を変えると、同じ処理が別の地点に対して働きます。", "関数の呼び出しとインスタンスのメソッドを対応付ける",
      "<p>メソッドは、クラスに定義され、そのクラスのオブジェクトなどを対象にして呼び出せる処理です。<code>offset_depth</code> は <code>class Station:</code> の内側で <code>def</code> を使って定義しています。<code>pier.offset_depth(2)</code> と書くと、Pythonがドットの左の <code>pier</code> を <code>self</code> に、括弧の中の2を <code>offset</code> に渡します。</p><p>見本には、クラスの外で定義する関数 <code>add_offset(depth, offset)</code> もあります。<code>add_offset(pier.depth, 2)</code> では、自分で水深と補正値を両方渡します。<code>pier.offset_depth(2)</code> では、メソッドの中の <code>self.depth</code> が <code>pier</code> の水深を読み取るので、呼び出し側は補正値を渡せば計算できます。</p>",
      "<p>見本の水深は、防波堤が8、沿岸が17です。最初の3行の出力は <code>10</code>、<code>10</code>、<code>19</code> です。1行目と2行目は計算の対象が同じ防波堤です。3行目はドットの左が沿岸なので、17に2を足します。どちらの呼び出しでも計算結果を返すだけなので、最後に表示する防波堤の元の水深は8です。</p><p><code>pier.depth</code> は属性から値を読み、<code>pier.offset_depth(2)</code> はメソッドを実行します。メソッドの中で属性に代入すれば、対象の値を変更するメソッドも作れます。</p>",
      "防波堤 pier の水深8には補正値2を、沿岸 coast の水深17には補正値4を渡してください。各地点の offset_depth() が返した補正後の水深を順に表示し、そのあと各地点の元の水深を順に表示します。出力は 10、21、8、17 の4行です。",
      "防波堤ではドットの左が pier、括弧の中は2です。元の水深を読むときは .depth を使います。",
      "def add_offset(depth, offset):\n    return depth + offset\n\nclass Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\nprint(add_offset(pier.depth, 2))\nprint(pier.offset_depth(2))\nprint(coast.offset_depth(2))\nprint(pier.depth)",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n",
      "class Station:\n    def __init__(self, name, depth):\n        self.name = name\n        self.depth = depth\n\n    def offset_depth(self, offset):\n        return self.depth + offset\n\npier = Station('防波堤', 8)\ncoast = Station('沿岸', 17)\n\nprint(pier.offset_depth(2))\nprint(coast.offset_depth(4))\nprint(pier.depth)\nprint(coast.depth)"
    ]
  },
  {
    id: "fundamentals-module-basics",
    data: [
      "モジュールとimport", "数学のモジュールから道具を取り出す",
      "mathに入っている関数と値を、ドットの後ろに名前を書いて使います。", "モジュールを読み込み、その中の関数と値を使う",
      "<p>モジュールは、関数、クラス、値などをまとめた単位です。再利用するために配布されたまとまりをライブラリと呼び、複数のモジュールを含むことがあります。<code>math</code> はPythonに含まれている数学用のモジュールです。<code>import math</code> を実行すると、このコードで <code>math</code> が使えるようになります。</p><p><code>math.sqrt(36)</code> はモジュールから <code>sqrt</code> を選び、引数36を渡して関数を呼び出します。<code>sqrt()</code> は、二乗すると入力と同じになる0以上の数を返します。<code>math.pi</code> はモジュールが持っている円周率の値です。<code>pi</code> の後ろは括弧なしで、値を読み取ります。</p>",
      "<p>見本の1行目 <code>import math</code> で、このコードに <code>math</code> という名前を用意します。<code>print(math.sqrt(36))</code> では、内側の <code>sqrt</code> に36を渡します。36の平方根6.0が返り、外側の <code>print</code> が <code>6.0</code> を表示します。次に <code>math.pi</code> が持っている数を読み、<code>3.141592653589793</code> を表示します。<code>pi</code> は読み取る値なので、右に丸括弧を付けません。</p>",
      "math を読み込み、用意された size の値49の平方根を求めて表示し、次に円周率を読み取って表示します。期待する出力は1行目が 7.0、2行目が 3.141592653589793 です。",
      "import math と書いた後は、ドットの左に math と書きます。平方根を求める式は math.sqrt(size)、円周率を読む式は math.pi です。",
      "import math\n\nprint(math.sqrt(36))\nprint(math.pi)",
      "size = 49\n",
      "size = 49\nimport math\n\nprint(math.sqrt(size))\nprint(math.pi)"
    ]
  },
  {
    id: expressionRulesLesson,
    data: [
      "式を読む原則（ドット・丸括弧・アンダースコア）", "名前・ドット・丸括弧を順番に読む",
      "名前を書いたとき、ドットで属性を取ったとき、丸括弧で呼んだときの違いを追います。", "記号の位置と、その時点で得られた値から次の動きを判断する",
      "<p>長い式は、小さな式が順につながっています。<code>reading.offset(2)</code> なら、まず <code>reading</code> が指す観測データを取り出し、ドットで <code>offset</code> という処理を取り出し、最後に <code>(2)</code> で呼びます。呼ぶ時点では、先に取り出したものがどんな値かを考えます。</p>",
      "<p><code>type(reading.depth).__name__</code> では、<code>reading.depth</code> から整数 30、<code>type(30)</code> から整数の型 <code>int</code>、最後の <code>.__name__</code> から文字列 <code>'int'</code> を得ます。<code>__name__</code> の前後の下線は名前の一部です。この式で <code>type</code> の後に括弧があるのは型を調べる処理を呼ぶためで、<code>__name__</code> の後まで進むと、手に入るのはすでに名前を表す文字列です。</p><p><a href=\"index.html?lesson=fundamentals-private-convention\">下線の位置で区別する練習へ進む</a></p>",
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
