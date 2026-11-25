const foundationValueSteps = [
  {
    id: "fundamentals-rebind-name",
    exampleOutput: "3\n8",
    expected: "4\n9\n4",
    data: [
      "名前の付け直し",
      "数を別の名前で使い、元の名前を付け直す",
      "代入では、右に書いた名前がその時点で指す値を使います。",
      "値に別の名前を付け、片方の名前が指す値を変える",
      "<p><code>depth = 3</code> の次の行に <code>saved = depth</code> と書きます。Pythonは先に右側の <code>depth</code> を読んで値 <code>3</code> を取り出し、その値に左側の <code>saved</code> という名前も付けます。この時点で、<code>depth</code> と <code>saved</code> は同じ数 <code>3</code> を指します。</p>",
      "<p>次の <code>depth = 8</code> で、左側の <code>depth</code> が指す値が <code>8</code> に変わります。<code>saved</code> は引き続き <code>3</code> を指します。見本は <code>saved</code>、<code>depth</code> の順に表示するので、出力は <code>3</code>、<code>8</code> の2行です。もし <code>saved = depth</code> を <code>depth = 8</code> の後に移すと、右側の <code>depth</code> を読んだ時点で値が <code>8</code> なので、出力は <code>8</code> が2行になります。</p>",
      "width の最初の値に original_width という名前を付けます。width をいったん表示し、width が指す値を 9 に変えてもう一度表示します。最後に original_width を表示してください。出力は上から 4、9、4 です。",
      "最初に original_width = width を書いてから、最初の print(width) を書きます。width = 9 の下にも print(width) を置きます。",
      "depth = 3\nsaved = depth\ndepth = 8\nprint(saved)\nprint(depth)",
      "width = 4\n",
      "width = 4\noriginal_width = width\nprint(width)\nwidth = 9\nprint(width)\nprint(original_width)"
    ]
  },
  {
    id: "fundamentals-add-values",
    exampleOutput: "5\n3",
    expected: "2.5\n6",
    data: [
      "数の足し算・+",
      "測った数に補正値を足す",
      "半角の + で、左と右から得た数を足します。",
      "足し算の結果を新しい名前で受け取って表示する",
      "<p>水深を <code>depth</code>、足したい補正値を <code>correction</code> という名前で使います。<code>depth + correction</code> と書くと、Pythonは左右の名前から数を取り出して足します。このように、実行すると値が得られる書き方を<strong>式</strong>と呼びます。</p>",
      "<p><code>adjusted = depth + correction</code> では、先に <code>3 + 2</code> を計算し、結果の <code>5</code> に <code>adjusted</code> という名前を付けます。<code>depth</code> は引き続き <code>3</code> を指します。見本では結果の <code>5</code> と、測った水深の <code>3</code> を別々に表示します。<code>'0.5'</code> は文字列なので、そのまま <code>2</code> と足すと <code>TypeError</code> が出ます。<code>float()</code> で数にしてから <code>2</code> を足すと <code>2.5</code> が得られます。</p>",
      "朝の記録 morning_text を float() で数にして morning に入れます。morning と afternoon のそれぞれに、同じ correction を足してください。補正後の値を朝、午後の順に別々の行で表示します。出力は 2.5、6 です。",
      "朝は morning = float(morning_text) で数にします。続いて morning + correction と afternoon + correction の結果に別々の名前を付けます。",
      "depth = 3\ncorrection = 2\nadjusted = depth + correction\nprint(adjusted)\nprint(depth)",
      "morning_text = '0.5'\nafternoon = 4\ncorrection = 2\n",
      "morning_text = '0.5'\nafternoon = 4\ncorrection = 2\nmorning = float(morning_text)\nadjusted_morning = morning + correction\nadjusted_afternoon = afternoon + correction\nprint(adjusted_morning)\nprint(adjusted_afternoon)"
    ]
  },
  {
    id: "fundamentals-list-item",
    exampleOutput: "22",
    expected: "30\n6",
    data: [
      "リストの位置・添字",
      "並んだ値から一つ取り出す",
      "左端を位置0として、ほしい値の位置を角括弧に書きます。",
      "リスト[位置の番号] で値を一つ取り出す",
      "<p><code>[8, 14, 22, 31]</code> は、4つの値を順番に並べた<strong>リスト</strong>です。値は半角の角括弧 <code>[ ]</code> で囲み、間にカンマ <code>,</code> を書きます。Pythonは左端から <code>0</code>、<code>1</code>、<code>2</code>、<code>3</code> と数えます。この位置の番号を<strong>添字（そえじ）</strong>と呼びます。</p><table class=\"dictionary-table\"><thead><tr><th scope=\"col\">位置</th><th scope=\"col\">0</th><th scope=\"col\">1</th><th scope=\"col\">2</th><th scope=\"col\">3</th></tr></thead><tbody><tr><th scope=\"row\">値</th><td>8</td><td>14</td><td>22</td><td>31</td></tr></tbody></table>",
      "<p><code>times[2]</code> で、<code>times</code> が指すリストの位置2にある数 <code>22</code> が得られます。位置2は左から3番目で、左から2番目の値なら位置1を <code>times[1]</code> と指定します。見本では取り出した数に <code>chosen</code> という名前を付けて表示します。4つの値があるこのリストの最後は位置3です。<code>times[4]</code> を読むと、位置4は範囲の外なので <code>IndexError</code> が出ます。</p>",
      "times には5つの記録があります。最後の値を last、最初の値を first に入れてください。last、first の順に表示して、30、6 の2行になることを確かめます。",
      "5つの位置を左から 0、1、2、3、4 と数えます。最初の値は times[0] で取り出せます。",
      "times = [8, 14, 22, 31]\nchosen = times[2]\nprint(chosen)",
      "times = [6, 12, 18, 24, 30]\n",
      "times = [6, 12, 18, 24, 30]\nlast = times[4]\nfirst = times[0]\nprint(last)\nprint(first)"
    ]
  }
];
