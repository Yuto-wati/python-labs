const objectStepStationByName = "class Station:\n    def __init__(self, name):\n        self.name = name";
const objectStepStationByDepth = "class Station:\n    def __init__(self, depth):\n        self.depth = depth";
const objectStepStationWithMeasure = objectStepStationByDepth + "\n\n    def measure(self):\n        return self.depth";
const objectStepBoatAndBuoy = "class Boat:\n    def __init__(self, name):\n        self.name = name\n\nclass Buoy:\n    def __init__(self, name):\n        self.name = name";

const foundationObjectSteps = [
  {
    id: "fundamentals-class-instances",
    exampleOutput: "<class '__main__.Station'>\n<class '__main__.Station'>",
    expected: "<class '__main__.Buoy'>\n<class '__main__.Boat'>\n<class '__main__.Buoy'>",
    data: [
      "クラスから値を作る",
      "一つの型から別々の値を作る",
      "用意された型の名前を、丸括弧を付けて呼び出します。",
      "クラスと、そこから作った一つ一つの値を区別する",
      "<p><strong>クラス</strong>は値の種類を決めるものです。見本の字下げした定義は用意してあります。<code>Station</code> は観測地点という種類の名前です。<code>Station('防波堤')</code> と呼び出すと、「防波堤」という名前の地点が一つできます。作られた値をそのクラスの<strong>インスタンス</strong>と呼びます。<code>pier = Station('防波堤')</code> は、その地点を <code>pier</code> という名前で使えるようにする行です。</p>",
      "<p>次の <code>Station('沿岸')</code> でもう一つ別の地点ができ、その値を <code>coast</code> として使います。<code>type(pier)</code> と <code>type(coast)</code> は両方とも <code>Station</code> を返します。型を表示したときの <code>__main__.</code> は、このコードの中で定義された型に付く目印です。もし2つ目の呼び出しの代わりに <code>coast = pier</code> と書けば、<code>coast</code> も防波堤を指し、新しい地点は作られません。型の表示が同じ2行でも、どちらの場合かは作り方を確認します。</p>",
      "練習用コードでは Boat は船の型、Buoy は水上に浮かべる目印の型です。名前はそれぞれ半角の引用符で囲みます。「湾の目印」「調査船」「川の目印」の3つの値を型から個別に作って、bay、boat、river という名前を付けてください。type() で型を調べ、湾の目印、調査船、川の目印の順に表示します。",
      "目印は2つとも Buoy を呼びます。bay = Buoy('湾の目印') の形です。表示するときは、その行で作った値の名前を type() に渡します。",
      objectStepStationByName + "\n\npier = Station('防波堤')\ncoast = Station('沿岸')\nprint(type(pier))\nprint(type(coast))",
      objectStepBoatAndBuoy + "\n\n",
      objectStepBoatAndBuoy + "\n\nbay = Buoy('湾の目印')\nboat = Boat('調査船')\nriver = Buoy('川の目印')\nprint(type(bay))\nprint(type(boat))\nprint(type(river))"
    ]
  },
  {
    id: "fundamentals-read-attribute",
    exampleOutput: "7\n19",
    expected: "4\nTrue",
    data: [
      "属性・ドットで読む",
      "一つの地点から水深を取り出す",
      "ドットの左で、どの地点の値を使うかを決めます。",
      "対象.属性名 の形で、その対象が持つ値を読む",
      "<p><code>Station</code> は、丸括弧に最初の水深を入れると、その水深を持つ地点を作るように用意してあります。<code>Station(7)</code> で作った地点を <code>pier</code>、<code>Station(19)</code> で作った地点を <code>coast</code> と呼ぶことにします。こうして一つの値が持つ、名前が付いた項目を<strong>属性</strong>と呼びます。ここではどちらの地点にも <code>depth</code> という水深の項目があります。</p>",
      "<p><code>pier.depth</code> では、先にドットの左の <code>pier</code> から防波堤の地点を選び、次に右の <code>depth</code> から数の <code>7</code> を取り出します。<code>coast.depth</code> で選ぶ相手は沿岸の地点なので、同じ <code>depth</code> でも <code>19</code> が返ります。<code>pier.depth()</code> と書くと、取り出した数の7を丸括弧で呼び出そうとします。数は呼び出す処理を持たないので、その書き方は <code>TypeError</code> になります。</p>",
      "防波堤の地点 pier と沿岸の地点 coast が用意されています。pier が持つ水深を pier_depth に入れて表示してください。次に coast が持つ水深を coast_depth に入れ、必要な水深 minimum_depth 以上かを調べて表示します。出力は上から 4、True です。",
      "最初の2行で読む水深を、pier.depth と coast.depth で区別できます。比べる式では、左に coast_depth、右に minimum_depth を置きます。",
      objectStepStationByDepth + "\n\npier = Station(7)\ncoast = Station(19)\npier_depth = pier.depth\ncoast_depth = coast.depth\nprint(pier_depth)\nprint(coast_depth)",
      objectStepStationByDepth + "\n\npier = Station(4)\ncoast = Station(15)\nminimum_depth = 10\n",
      objectStepStationByDepth + "\n\npier = Station(4)\ncoast = Station(15)\nminimum_depth = 10\npier_depth = pier.depth\ncoast_depth = coast.depth\nprint(pier_depth)\nprint(coast_depth >= minimum_depth)"
    ]
  },
  {
    id: "fundamentals-self-target",
    exampleOutput: "3\n12",
    expected: "14\n5",
    data: [
      "メソッドが受け取る相手・self",
      "ドットの左の地点が self に入る",
      "同じ処理を呼んでも、選んだ地点によって返る水深が変わります。",
      "呼び出しの左側の値を手掛かりに、self が指す相手を説明する",
      "<p><a href=\"index.html?lesson=fundamentals-strings\">英字を大文字にする <code>word.upper()</code></a> では、ドットの左の <code>word</code> を対象にしました。地点に用意された <code>measure()</code> もその地点を相手にする処理です。定義の <code>def measure(self):</code> では、処理内で相手を <code>self</code> という名前で使います。<code>pier.measure()</code> で受け取る <code>self</code> は、ドットの左の <code>pier</code> が指す値です。</p>",
      "<p>見本で <code>pier.measure()</code> を呼ぶと、<code>self</code> は水深3の地点を指し、<code>return self.depth</code> は <code>3</code> を返します。次の <code>coast.measure()</code> では、<code>self</code> は水深12の地点に変わり、<code>12</code> が返ります。<code>pier.measure(pier)</code> と書くと、Pythonが入れた <code>self</code> に加えて丸括弧からもう一つ値を渡す形になり、この定義では値の数が多いという <code>TypeError</code> になります。</p>",
      "練習用コードでは、bay の地点を最初に作り、river の地点を次に作ります。表示する順は川、湾です。river と bay の measure() をそれぞれ呼び、戻り値を river_reading と bay_reading に入れて、その順に表示してください。出力は 14、5 です。",
      "呼ぶ名前は river.measure() と bay.measure() です。丸括弧の中は空にします。作った順と、呼んで表示する順は別々に決められます。",
      objectStepStationWithMeasure + "\n\npier = Station(3)\ncoast = Station(12)\npier_reading = pier.measure()\ncoast_reading = coast.measure()\nprint(pier_reading)\nprint(coast_reading)",
      objectStepStationWithMeasure + "\n\nbay = Station(5)\nriver = Station(14)\n",
      objectStepStationWithMeasure + "\n\nbay = Station(5)\nriver = Station(14)\nriver_reading = river.measure()\nbay_reading = bay.measure()\nprint(river_reading)\nprint(bay_reading)"
    ]
  }
];
