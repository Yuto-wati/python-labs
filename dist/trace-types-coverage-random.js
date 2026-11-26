function randomEngineGuide(name, description, output) {
  return [
    "NumPyの乱数を裏で作る道具",
    description + " 42は最初の状態を決める数です。同じ種類の道具を42で作り直すと、同じ操作で同じ並びを得られます。",
    "import numpy as np\nengine = np.random." + name + "(42)\nrng = np.random.Generator(engine)\nprint(rng.integers(0, 10, size=3).tolist())",
    "作った engine を Generator に渡します。integers の0は含める最小値、10は含めない上限で、size=3 は3個を作る指定です。この環境での出力は " + output + " です。"
  ];
}

const coverageRandomTypeGuides = {
  SeedSequence: [
    "NumPyの乱数の初期状態を組み立てる道具",
    "最初の状態を決める値を受け取り、乱数の道具が使う初期値の並びを作ります。例えば小さな整数の42から、起点に使える整数を複数作れます。",
    "import numpy as np\nseed = np.random.SeedSequence(42)\nstate = seed.generate_state(2)\nprint(state.tolist())",
    "42を SeedSequence に渡し、generate_state の2で初期値を2個要求しています。出力は [3444837047, 2669555309] です。"
  ],
  PCG64: randomEngineGuide("PCG64", "PCG64は、この環境の default_rng が既定で使う乱数の作り方です。", "[0, 7, 6]"),
  PCG64DXSM: randomEngineGuide("PCG64DXSM", "PCG64DXSMは、内部の状態から出力に使う整数を取り出す規則がPCG64と異なる道具です。", "[5, 6, 3]"),
  Philox: randomEngineGuide("Philox", "Philoxは、何番目の乱数かを示すカウンターと初期状態から、乱数の材料を作る道具です。", "[9, 0, 1]"),
  MT19937: randomEngineGuide("MT19937", "MT19937は、メルセンヌ・ツイスタという規則で、内部に覚えた状態から次の乱数の材料を作る道具です。", "[5, 9, 6]"),
  SFC64: randomEngineGuide("SFC64", "SFC64は、内部のいくつかの整数とカウンターを更新しながら、次の乱数の材料を作る道具です。", "[2, 5, 4]"),
  poly1d: [
    "一つの文字を含む数式を持つ値",
    "係数という数を、高い次数から順に入れて作ります。係数 [2, 3] は、x に2を掛けてから3を足す式の 2 と 3 です。この値は丸括弧を付けて呼び、数を式に代入できます。",
    "import numpy as np\nformula = np.poly1d([2, 3])\nprint(formula(4))",
    "4が式の x に入ります。2 × 4 + 3 を計算するので、出力は 11 です。"
  ],
  ndindex: [
    "配列の位置を一つずつ渡す値",
    "軸ごとの長さを受け取り、その形のすべての位置を順に渡します。軸二つの長さが2ずつなら、各軸の位置は0または1です。",
    "import numpy as np\npositions = np.ndindex(2, 2)\nprint(list(positions))",
    "先に行0の列0と列1、次に行1の列0と列1を渡します。出力は [(0, 0), (0, 1), (1, 0), (1, 1)] です。"
  ],
  vectorize: [
    "一つの値用の関数を配列の各位置で使う値",
    "一つの値を受け取る関数を包み、配列を渡すと各位置の値を順にその関数へ渡して、結果を配列に並べます。",
    "import numpy as np\ndef double(value):\n    return value * 2\n\napply_each = np.vectorize(double, otypes=[int])\nprint(apply_each([2, 4]).tolist())",
    "double自体を渡して処理を登録し、otypes=[int] で結果の型を指定します。double(2) は4、double(4) は8を返すので、出力は [4, 8] です。"
  ],
  IndexExpression: [
    "角括弧の範囲指定を値として作る道具",
    "a[1:3] と同じ範囲を後から使いたいとき、np.s_[1:3] で選び方を表す値を作れます。",
    "import numpy as np\nexpression = np.s_\nselection = expression[1:3]\nvalues = np.array([10, 20, 30, 40])\nprint(values[selection].tolist())",
    "expression は範囲を作る道具です。selection が表すのは位置1から3の手前までなので、位置1の20と位置2の30を取り出し、[20, 30] と表示します。"
  ],
  MGridClass: [
    "格子の全地点に座標を入れた配列を作る道具",
    "軸ごとの範囲を角括弧で指定すると、格子の点ごとに座標を並べた配列ができます。二つの軸なら、一つ目の軸の座標表と二つ目の軸の座標表を得ます。",
    "import numpy as np\ngrid = np.mgrid\ny, x = grid[0:2, 10:13]\nprint(y.tolist())\nprint(x.tolist())",
    "最初の範囲の0、1が行ごとに決まり、2番目の範囲の10、11、12が列ごとに決まります。出力の1行目は [[0, 0, 0], [1, 1, 1]]、2行目は [[10, 11, 12], [10, 11, 12]] です。"
  ],
  OGridClass: [
    "格子の各軸の座標を一列ずつ作る道具",
    "格子全体に同じ座標を何度も並べず、それぞれの軸に必要な値を一つずつ並べて受け取れます。",
    "import numpy as np\ngrid = np.ogrid\ny, x = grid[0:2, 10:13]\nprint(y.tolist())\nprint(x.tolist())",
    "最初の範囲 [0, 1] は縦2行1列、2番目の範囲 [10, 11, 12] は横1行3列です。出力の1行目は [[0], [1]]、2行目は [[10, 11, 12]] です。"
  ],
  ndenumerate: [
    "配列の位置と値を組にして渡す値",
    "配列の各位置を移動し、行番号と列番号の組と、そこに入っている値を一緒に渡します。",
    "import numpy as np\npoints = np.ndenumerate(np.array([[7, 9], [8, 1]]))\nfor position, value in points:\n    print(position, value)",
    "一行目の左から先に読むので、出力は (0, 0) 7、(0, 1) 9、(1, 0) 8、(1, 1) 1 の順に4行です。"
  ],
  UniqueAllResult: [
    "重複をまとめた値と、もとの位置の情報を持つ結果",
    "np.unique_all が返す値です。異なる値、各値が最初に出た位置、元の並びを戻すための番号、出た回数がそれぞれ名前付きで入っています。",
    "import numpy as np\nresult = np.unique_all([7, 2, 7])\nprint(result.values.tolist())\nprint(result.indices.tolist())\nprint(result.inverse_indices.tolist())\nprint(result.counts.tolist())",
    "この環境では values は [2, 7]、indices は [1, 0]、inverse_indices は [1, 0, 1]、counts は [1, 2] です。例えば2は元の位置1に一度だけ、7は最初に位置0に現れ、合計で二度出ています。"
  ],
  UniqueCountsResult: [
    "重複をまとめた値と、各値が出た回数を持つ結果",
    "np.unique_counts が返す値です。values と counts の同じ位置を組にすると、どの値が何回出たか分かります。",
    "import numpy as np\nresult = np.unique_counts([7, 2, 7])\nprint(result.values.tolist())\nprint(result.counts.tolist())",
    "この環境で1行目は [2, 7]、2行目は [1, 2] です。2は1回、7は2回現れています。"
  ],
  UniqueInverseResult: [
    "重複をまとめた値と、元の並びを再現する番号を持つ結果",
    "np.unique_inverse が返す値です。values は重複をまとめた値で、inverse_indices は元の位置ごとに values の何番目を使えばよいかを示します。",
    "import numpy as np\nresult = np.unique_inverse([7, 2, 7])\nprint(result.values.tolist())\nprint(result.inverse_indices.tolist())\nprint(result.values[result.inverse_indices].tolist())",
    "この環境で values は [2, 7]、番号は [1, 0, 1] です。[2, 7] から位置1の7、位置0の2、もう一度位置1の7を使うため、3行目は元と同じ [7, 2, 7] です。"
  ],
  ufunc: [
    "対応する位置ごとに計算するNumPyの関数",
    "たとえば np.add は、二つの配列の対応する位置にある値を足し、新しい配列に並べる関数です。関数として丸括弧を付けて呼べます。",
    "import numpy as np\ncombine = np.add\nprint(combine([2, 4], [3, 6]).tolist())",
    "一番目で 2 + 3、二番目で 4 + 6 を計算するので、出力は [5, 10] です。"
  ]
};
