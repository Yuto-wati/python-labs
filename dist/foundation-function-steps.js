const foundationFunctionSteps = [
  {
    id: "fundamentals-return-value",
    exampleOutput: "6\nNone\n6\n7",
    expected: "8\n11",
    data: [
      "表示と戻り値", "関数の答えを次の計算で使う",
      "関数の中で表示する処理と、呼び出した場所で使える値を分けて考えます。", "return で受け取った数を次の計算に使う",
      "<p><code>print()</code> は出力欄に表示します。<code>return</code> は呼び出した場所に値を返します。見本の二つの関数はどちらも <code>4 + 2</code> を計算します。実行する前に、最初の6がどの行で表示され、<code>shown</code> に何が入るかを予想しましょう。関数が値を返す指示を実行せずに終わると、呼び出した場所には <code>None</code>（ここでは答えの値が渡されなかったことを表す値）が返ります。</p>",
      "<p><code>shown = show_adjusted(4)</code> の行では、まず関数の中の <code>print()</code> が出力欄に6を表示し、呼び出しから返った <code>None</code> が <code>shown</code> に入ります。<code>shown</code> を表示するときは、この <code>None</code> を読み取ります。<code>saved = adjusted_depth(4)</code> の行では、<code>return</code> で返った6が <code>saved</code> に入り、<code>saved + 1</code> の計算に使えます。最後の三つの <code>print()</code> が、<code>None</code>、6、7を表示します。</p><table><thead><tr><th>同じ4を渡す</th><th>呼び出し中の表示</th><th>呼び出しが返す値</th></tr></thead><tbody><tr><td><code>shown = show_adjusted(4)</code></td><td>6 が1行出る</td><td><code>None</code> が <code>shown</code> に入る</td></tr><tr><td><code>saved = adjusted_depth(4)</code></td><td>表示はない</td><td>6 が <code>saved</code> に入り、次の <code>saved + 1</code> で7を作れる</td></tr></tbody></table>",
      "用意された show_adjusted を depth で呼び、補正した水深8を表示します。続いて、水深を一つ受け取り2を足して返す adjusted_depth を自分で定義してください。depth を渡した戻り値を corrected に入れ、corrected と extra を足した数を表示します。表示は8と11の2行です。",
      "show_adjusted の呼び出しでは関数の中で8が表示されます。自分で作る adjusted_depth の本体では、足し算の答えを return で返します。",
      "def show_adjusted(depth):\n    print(depth + 2)\n\ndef adjusted_depth(depth):\n    return depth + 2\n\nshown = show_adjusted(4)\nsaved = adjusted_depth(4)\nprint(shown)\nprint(saved)\nprint(saved + 1)",
      "def show_adjusted(depth):\n    print(depth + 2)\n\ndepth = 6\nextra = 3\n\n# show_adjusted を呼ぶ\n# adjusted_depth を定義し、戻り値を使ってもう一度計算する",
      "def show_adjusted(depth):\n    print(depth + 2)\n\ndepth = 6\nextra = 3\n\nshow_adjusted(depth)\n\ndef adjusted_depth(depth):\n    return depth + 2\n\ncorrected = adjusted_depth(depth)\nprint(corrected + extra)"
    ]
  },
  {
    id: "fundamentals-positional-arguments",
    exampleOutput: "河口\n18",
    expected: "沖合\n7\n岸壁\n4",
    data: [
      "二つの位置引数", "二つの入力を順に渡す",
      "定義で入力を受け取る名前を二つ決め、呼び出しで対応する値を渡します。", "括弧の左から順に、渡す値と受け取る名前を対応させる",
      "<p><code>def show_station(station, depth):</code> の括弧には、左から <code>station</code>、<code>depth</code> の順で、値を受け取る名前が並んでいます。二つの名前の間はカンマで区切ります。<code>show_station(place, 18)</code> と呼ぶと、Pythonは <code>place</code> の値 <code>'河口'</code> を1番目の <code>station</code> に、数の18を2番目の <code>depth</code> に入れてから本体を実行します。こうして並び順で渡す値を位置引数と呼びます。</p>",
      "<p>本体はまず <code>station</code> の値 <code>'河口'</code> を表示し、次に <code>depth</code> の値18を表示します。<code>show_station(18, place)</code> と入れ替えた場合を予想してみましょう。左に書いた18が <code>station</code> に、右に書いた <code>place</code> の値 <code>'河口'</code> が <code>depth</code> に入るので、表示も18、河口の順に変わります。</p>",
      "地点名と水深を表示する log_measurement を定義してください。定義の括弧は1番目が depth、2番目が station です。本体では先に station、次に depth を別々の行で表示します。まず水深7と地点名 '沖合' を渡し、次に用意された observed と spot を渡します。表示は「沖合」「7」「岸壁」「4」の順です。",
      "呼び出しの順番は定義の括弧に合わせます。表示の順番は本体の二つの print() で決まります。",
      "def show_station(station, depth):\n    print(station)\n    print(depth)\n\nplace = '河口'\nshow_station(place, 18)",
      "observed = 4\nspot = '岸壁'\n\n# log_measurement を定義し、二つの地点の値を渡す",
      "observed = 4\nspot = '岸壁'\n\ndef log_measurement(depth, station):\n    print(station)\n    print(depth)\n\nlog_measurement(7, '沖合')\nlog_measurement(observed, spot)"
    ]
  },
  {
    id: "fundamentals-local-names",
    exampleOutput: "6\n11\n40",
    expected: "11\n16\n30",
    data: [
      "関数の中の名前", "呼び出しごとの値をたどる",
      "同じ名前が関数の中と外にあるとき、どこでどの値を使うかを考えます。", "関数の中で作った値を return で呼び出し元へ渡す",
      "<p>関数を呼ぶたびに、関数の中で使う名前と値の組が用意されます。定義の括弧にある名前や、関数の本体で代入して作った名前は、その呼び出しの中で使えます。このような名前をローカルな名前と呼びます。関数の外に同じ名前があっても、関数の中の名前とは別に値を持ちます。</p>",
      "<p>1回目の <code>correct_depth(4)</code> では、関数の中の <code>depth</code> は4、<code>corrected</code> は6です。返った6が外側の <code>first</code> に入ります。2回目の呼び出しでは、内側の <code>depth</code> は9になり、11が <code>second</code> に入ります。最後の <code>print(depth)</code> がある場所を確認しましょう。この行は関数の外にあるので、最初に外側で <code>depth</code> と名前を付けた40が表示されます。</p>",
      "幅を一つ受け取る adjusted_width を定義してください。定義の括弧で受け取る名前は measured_width にします。本体で、その幅に4を足した値を width に入れて返してください。1回目は用意された reading、2回目は12を渡します。それぞれの戻り値と、最後に関数の外の width を表示します。表示は11、16、30の順です。",
      "本体の中と外に、それぞれ width ができます。外側の print(width) は、二つの呼び出しが終わった後に、字下げを戻した行へ書きます。",
      "depth = 40\n\ndef correct_depth(depth):\n    corrected = depth + 2\n    return corrected\n\nfirst = correct_depth(4)\nsecond = correct_depth(9)\nprint(first)\nprint(second)\nprint(depth)",
      "width = 30\nreading = 7\n\n# adjusted_width を定義して呼び出す\n# 二つの結果と外の width を表示する",
      "width = 30\nreading = 7\n\ndef adjusted_width(measured_width):\n    width = measured_width + 4\n    return width\n\nfirst = adjusted_width(reading)\nsecond = adjusted_width(12)\nprint(first)\nprint(second)\nprint(width)"
    ]
  },
  {
    id: "fundamentals-keyword-arguments",
    exampleOutput: "河口\n18\n河口\n18",
    expected: "防波堤\n8\n沿岸\n17",
    data: [
      "名前付き引数", "渡す先の名前を指定する",
      "呼び出しの括弧の中で、入力の行き先を定義にある名前で書きます。", "並び順を入れ替えても、同じ名前へ値を渡す",
      "<p>呼び出しの括弧で <code>受け取る名前=渡す値</code> と書くと、定義の括弧にある同じ名前へ値が届きます。これを名前付き引数と呼びます。<code>show_station(depth=18, station='河口')</code> では、先に書いた18は <code>depth</code> に、後に書いた <code>'河口'</code> は <code>station</code> に入ります。ここでの <code>=</code> は、値の行き先を指定する記号です。</p>",
      "<p>見本の1回目は、<code>station</code>、<code>depth</code> の順で名前を指定しています。2回目は <code>depth</code>、<code>station</code> の順です。どちらの回でも <code>station</code> は <code>'河口'</code>、<code>depth</code> は18なので、表示順はどちらも河口、18です。例えば <code>place='河口'</code> と書くと、定義には <code>place</code> がなく、対応する入力を見つけられません。渡す先は定義に書いた名前にそろえます。</p>",
      "report_reading を名前付き引数で二度呼んでください。1回目は depth を先に書いて水深8と地点名 '防波堤' を渡します。2回目は station を先に書き、用意された coast と observed をそれぞれ対応する場所へ渡します。表示は「防波堤」「8」「沿岸」「17」の順です。",
      "左側には定義にある depth と station を書き、右側にはその回に渡す値を書きます。外側で付けた coast と observed という名前は、渡す値を取り出すために使えます。",
      "def show_station(station, depth):\n    print(station)\n    print(depth)\n\nshow_station(station='河口', depth=18)\nshow_station(depth=18, station='河口')",
      "def report_reading(station, depth):\n    print(station)\n    print(depth)\n\ncoast = '沿岸'\nobserved = 17\n\n# 名前付き引数で report_reading を二度呼ぶ",
      "def report_reading(station, depth):\n    print(station)\n    print(depth)\n\ncoast = '沿岸'\nobserved = 17\n\nreport_reading(depth=8, station='防波堤')\nreport_reading(station=coast, depth=observed)"
    ]
  }
];
