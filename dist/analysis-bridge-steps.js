const analysisBridgeSteps = [
  {
    id: "analysis-axis-reduction",
    exampleOutput: "(2, 3)\n[3.0, 9.0, 15.0]",
    expected: "[3.0, 5.0]\n(2,)",
    data: [
      "NumPyの軸と平均",
      "行または列を残して平均する",
      "axis には、平均して一つにまとめる方向の番号を指定します。",
      "2次元配列で、どの軸を平均してどの軸を残すか選ぶ",
      "<p><code>readings.shape</code> は <code>(2, 3)</code> です。<code>axis=0</code> は最初の長さ <code>2</code> に対応する行の方向、<code>axis=1</code> は次の長さ <code>3</code> に対応する列の方向です。<code>readings[0, 1]</code> は行0・列1の <code>8</code> を選びます。平均では、<code>axis</code> で指定した方向に値をたどり、一つの数にまとめます。</p>",
      "<p><code>np.mean(readings, axis=0)</code> では、各列の中を行0から行1へたどります。1列目は <code>(2 + 4) / 2 = 3</code>、2列目は <code>(8 + 10) / 2 = 9</code>、3列目は <code>(14 + 16) / 2 = 15</code> です。行の軸が消え、列ごとの3個が残ります。同じ配列を <code>axis=1</code> で平均すると、行ごとの <code>[8.0, 10.0]</code> が得られます。</p>",
      "与えられた2行について、各行にある3個の測定値を平均します。平均の配列をリストにして1行目に、その配列の shape を2行目に表示してください。出力は [3.0, 5.0] と (2,) です。",
      "入口の shape は (2, 3) です。列の方向をまとめる axis を選び、平均の配列を result に入れます。表示に result.tolist() と result.shape を使います。",
      "import numpy as np\n\nreadings = np.array([[2, 8, 14], [4, 10, 16]])\naverages = np.mean(readings, axis=0)\nprint(readings.shape)\nprint(averages.tolist())",
      "import numpy as np\n\nreadings = np.array([[1, 3, 5], [2, 5, 8]])\n",
      "import numpy as np\n\nreadings = np.array([[1, 3, 5], [2, 5, 8]])\nresult = np.mean(readings, axis=1)\nprint(result.tolist())\nprint(result.shape)"
    ]
  },
  {
    id: "analysis-adjacent-difference",
    exampleOutput: "[-2.0, -3.0]",
    expected: "[3, 2, 6]\n[5, 4, -2]",
    data: [
      "NumPyの隣接差分",
      "となり合う2点の変化を求める",
      "np.diff() は、次の値からその直前の値を引きます。",
      "np.diff() で区間ごとの増減を順に取り出す",
      "<p>深さを表す座標 <code>z = [0.0, -2.0, -5.0]</code> が並んでいます。最初の2点の座標の変化は <code>-2.0 - 0.0 = -2.0</code> です。次の2点の変化は <code>-5.0 - (-2.0) = -3.0</code> です。<code>np.diff(z)</code> は、このように隣り合う2点ごとに後ろから前を引いた結果を返します。</p>",
      "<p>測定点が3個なら、その間の区間は2個です。見本の結果は <code>[-2.0, -3.0]</code> になります。引く順番を逆にすると <code>[2.0, 3.0]</code> となり、移動の向きが逆になります。このあと、測定値の差を座標の差で割ると、区間ごとの勾配が求まります。</p>",
      "観測した時刻 times と、その時刻ごとの測定値 readings が与えられています。時刻の間隔と測定値の増減を別々に求め、リストにしてこの順で表示してください。出力は [3, 2, 6] と [5, 4, -2] です。",
      "np.diff() を2回使います。1回目は times、2回目は readings を渡し、それぞれの結果を .tolist() で表示します。",
      "import numpy as np\n\nz = np.array([0.0, -2.0, -5.0])\nintervals = np.diff(z)\nprint(intervals.tolist())",
      "import numpy as np\n\ntimes = np.array([1, 4, 6, 12])\nreadings = np.array([10, 15, 19, 17])\n",
      "import numpy as np\n\ntimes = np.array([1, 4, 6, 12])\nreadings = np.array([10, 15, 19, 17])\nintervals = np.diff(times)\nchanges = np.diff(readings)\nprint(intervals.tolist())\nprint(changes.tolist())"
    ]
  },
  {
    id: "analysis-column-broadcast",
    exampleOutput: "(2, 1)\n[[3.0, 5.0, 1.0], [3.0, 1.0, 4.0]]",
    expected: "(3, 1)\n[[2.0, 3.0], [1.0, 2.0], [2.0, 4.0]]",
    data: [
      "行ごとの計算・ブロードキャスト",
      "行ごとに決まった数で割る",
      "[:, None] で1次元配列を縦一列にし、行に対応させます。",
      "行ごとに異なる割り算の分母を指定する",
      "<p>見本の <code>changes</code> は2行3列です。行0の3個を全部 <code>2</code> で、行1の3個を全部 <code>3</code> で割ります。間隔を並べた <code>spacing</code> の形は <code>(2,)</code> です。<code>spacing[:, None]</code> は、<code>:</code> で2個とも選び、次の位置の <code>None</code> で長さ1の軸を加えます。形は <code>(2, 1)</code>、並びは <code>[[2], [3]]</code> です。</p>",
      "<p>形 <code>(2, 3)</code> を形 <code>(2, 1)</code> で割ると、各行で唯一の分母が3列すべてに使われます。このように長さ1の方向へ同じ値を使う仕組みを<strong>ブロードキャスト</strong>と呼びます。最初の行は <code>[6 / 2, 10 / 2, 2 / 2]</code> です。元の <code>spacing</code> のまま割ると、NumPyは右端の長さ <code>3</code> と <code>2</code> を合わせようとして <code>ValueError</code> を出します。もし2列の配列なら、1次元のままだと左の列を <code>2</code> で、右の列を <code>3</code> で割る計算になってしまいます。</p>",
      "3行2列の changes を、行ごとに spacing の 4、3、5 で割ってください。分母に使った配列の shape と、割り算の結果をリストにしたものをこの順で表示します。出力は (3, 1) と [[2.0, 3.0], [1.0, 2.0], [2.0, 4.0]] です。",
      "spacing[:, None] を denominators に入れ、changes / denominators の結果を表示します。",
      "import numpy as np\n\nchanges = np.array([[6, 10, 2], [9, 3, 12]])\nspacing = np.array([2, 3])\ncolumn = spacing[:, None]\nrates = changes / column\nprint(column.shape)\nprint(rates.tolist())",
      "import numpy as np\n\nchanges = np.array([[8, 12], [3, 6], [10, 20]])\nspacing = np.array([4, 3, 5])\n",
      "import numpy as np\n\nchanges = np.array([[8, 12], [3, 6], [10, 20]])\nspacing = np.array([4, 3, 5])\ndenominators = spacing[:, None]\nrates = changes / denominators\nprint(denominators.shape)\nprint(rates.tolist())"
    ]
  }
];
