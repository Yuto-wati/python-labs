// Original teaching notes. Examples use small inputs and temporary files.
const beginnerNumericGuides = Object.create(null);

function addBeginnerNumericGuide(names, purpose, inputs, result, pitfalls, example, expected) {
  const guide = {purpose, inputs, result, pitfalls, example, expected};
  for (const name of names) {
    beginnerNumericGuides[name] = guide;
    if (name.startsWith("matplotlib.axes.Axes.")) {
      beginnerNumericGuides[name.replace("matplotlib.axes.Axes.", "matplotlib.pyplot.Axes.")] = guide;
    }
    if (name.startsWith("matplotlib.figure.Figure.")) {
      beginnerNumericGuides[name.replace("matplotlib.figure.Figure.", "matplotlib.pyplot.Figure.")] = guide;
    }
  }
}

addBeginnerNumericGuide(["numpy.zeros"],
  "指定した形の数値配列を作り、全要素を0にします。計算結果を後から所定の場所へ入れたいときに使います。",
  [["shape", "要素数を整数で指定するか、各軸の長さを (2, 3) のようなタプルで指定します。"], ["dtype", "1要素の型。省略すると浮動小数点です。整数の個数を記録するなら int などを指定します。"], ["order", "C は最後の軸、F は最初の軸をメモリ上で連続させます。通常は既定の C を使います。"], ["like / device", "他の配列実装への委譲、または対応する配列APIのデバイス指定に使う設定です。"]],
  "指定した形と型の新しい配列です。配列を作った後、a[0, 1] = 4 のように代入できます。",
  ["2行3列は np.zeros((2, 3)) です。2と3を別々の引数に渡す書き方では形を指定できません。", "0が有効な測定値なら、未測定を0で初期化すると区別できません。欠測を表すには np.full(shape, np.nan) などを使います。"],
  "import numpy as np\na = np.zeros((2, 3), dtype=int)\na[0, 1] = 4\nprint(a.tolist(), a.shape)", "[[0, 4, 0], [0, 0, 0]] (2, 3)");

addBeginnerNumericGuide(["numpy.ones"],
  "指定した形の配列を1で初期化します。全部の場所を有効にする真偽マスクや、一様な重みの出発点を作れます。",
  [["shape", "整数なら1次元、(行数, 列数) などのタプルなら多次元です。"], ["dtype", "要素の型。dtype=bool なら値は True になります。"], ["order", "配列のメモリ配置を C または F で指定します。"], ["like / device", "他の配列実装との互換性や配列APIのデバイスを明示するための設定です。"]],
  "指定した形と型の、すべての要素が1の新しい配列です。",
  ["数値の配列と真偽マスクは型が違います。a[mask] で有効な位置を選ぶなら mask の dtype が bool か確認します。", "既存の配列の形をそのまま使うときは np.ones_like(a) が便利です。"],
  "import numpy as np\nvalid = np.ones((2, 2), dtype=bool)\nvalid[1, 0] = False\nprint(valid.tolist())", "[[True, True], [False, True]]");

addBeginnerNumericGuide(["numpy.full"],
  "指定した形の配列を1つの値などで埋めます。未測定の欄を NaN で準備し、測れた値だけ後から書き込むときに便利です。",
  [["shape", "配列の寸法。例の (2, 2) は2行2列です。"], ["fill_value", "埋める値。配列を渡す場合は出力の形へブロードキャストできる必要があります。"], ["dtype", "要素の型。省略すると埋める値から推定します。"], ["order / like / device", "並び順や、対応する配列実装・デバイスの指定です。"]],
  "値が入った新しい配列です。",
  ["NaN は浮動小数点の特別な値です。dtype=int と組み合わせると、NaN をそのまま保存できません。", "後から 2.8 などの小数を入れる予定なら dtype=float を指定できます。整数配列へ小数を代入すると小数部が失われます。"],
  "import numpy as np\na = np.full((2, 2), np.nan)\na[0, 1] = 18.5\nprint(a)\nprint(np.isfinite(a).tolist())", "18.5 は1行目の右に入り、残りは nan です。真偽表は [[False, True], [False, False]] になります。");

addBeginnerNumericGuide(["numpy.empty"],
  "値を入れる場所だけを確保します。直後に全要素を書き換える処理で、初期値を書く手間を省けます。",
  [["shape", "必要な要素数、または軸ごとの長さ。"], ["dtype", "要素の型。省略すると浮動小数点型です。"], ["order / like / device", "配列のメモリ配置や、対応する配列実装・デバイスの指定です。"]],
  "指定した形と型の配列です。通常の数値型では作成直後の中身が定まりません。",
  ["全部の要素を埋めるまでは読み出しや集計をしません。途中で代入しない場所が生じるなら zeros や full を使います。", "配列の長さは shape で決まっています。empty の「空」は値を初期化しないという意味です。"],
  "import numpy as np\na = np.empty(3, dtype=int)\na[:] = [5, 10, 15]\nprint(a.tolist())", "[5, 10, 15]。すべて代入してから表示しています。");

addBeginnerNumericGuide(["numpy.eye"],
  "主対角線やその隣の対角線に1を置き、残りを0にした2次元配列を作ります。3行3列で主対角線を選ぶと単位行列になります。",
  [["N / M", "行数と列数。M を省略すると列数は N と同じです。"], ["k", "1を置く対角線。0は左上から右下、正数は右上側、負数は左下側へずらします。"], ["dtype / order", "要素の型と配列のメモリ配置。"], ["device / like", "対応する配列実装・デバイスを指定する設定です。"]],
  "1と0で構成された形 (N, M) の新しい配列です。",
  ["範囲外の対角線を指定すると1が入る場所はありません。", "単位行列を行列積で使うと元のベクトルや行列の値が保たれます。要素ごとの積 * では対角線以外が0になります。"],
  "import numpy as np\na = np.eye(2, 3, k=1, dtype=int)\nprint(a.tolist())", "[[0, 1, 0], [0, 0, 1]]");

addBeginnerNumericGuide(["numpy.ndarray.shape", "numpy.shape"],
  "何行・何列・何層あるかを確認します。軸を指定する計算や、座標とデータの長さの照合に使います。",
  [["a", "np.shape(a) では調べる対象を渡します。配列 a.shape と書く場合は括弧や引数は要りません。"]],
  "各軸の長さを左から並べたタプルです。2行3列では (2, 3)、スカラーでは空のタプル () になります。",
  ["shape の各数値が何を表すかは作成時の約束で決まります。KINACOなどの3次元データでは z, y, x のどの順かを先に確認します。", "1次元で要素が3個の (3,) と、1行3列の (1, 3) は別の形です。"],
  "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(a.shape, np.shape([10, 20, 30]))", "(2, 3) (3,)");

addBeginnerNumericGuide(["numpy.ndarray.ndim", "numpy.ndim"],
  "配列に軸が何本あるかを確認します。1次元の時系列、2次元の断面、3次元の格子を見分けるときに使います。",
  [["a", "np.ndim(a) に調べる対象を渡します。配列 a.ndim は属性なので括弧なしで読み取ります。"]],
  "軸の本数を表す整数です。np.array(5) は0次元、np.array([5]) は1次元です。",
  ["軸の本数は要素数と別です。2行3列は ndim が2、要素数は6です。", "axis=2 を指定できるのは通常、軸を3本以上持つ配列です。"],
  "import numpy as np\nprint(np.array(5).ndim, np.array([5]).ndim, np.array([[5]]).ndim)", "0 1 2");

addBeginnerNumericGuide(["numpy.ndarray.size", "numpy.size"],
  "配列に値がいくつ入るかを数えます。配列の変形ができるか、ファイルの長さと格子寸法が合うかを検算できます。",
  [["a", "np.size(a) で対象を渡します。配列なら a.size と書くだけでも全要素数が分かります。"], ["axis", "np.size で軸を指定すると、その軸の長さだけを返します。a.size には引数はありません。"]],
  "整数です。全体の size は shape に並ぶ長さの積です。",
  ["len(a) は先頭軸の長さです。2行3列では len(a) は2、a.size は6です。", "size はバイト数ではありません。生データの必要なバイト数は size × dtype.itemsize で計算します。"],
  "import numpy as np\na = np.zeros((2, 3))\nprint(len(a), a.size, np.size(a, axis=1))", "2 6 3");

addBeginnerNumericGuide(["numpy.ndarray.dtype", "numpy.dtype"],
  "配列の1要素が、整数・小数・真偽値などのどの形式で保存されているかを確認します。データ読み込みでは1要素のバイト数とバイト順も重要です。",
  [["dtype", "np.dtype に int、'float32'、'>f4' などの型指定を渡せます。a.dtype には引数がありません。"], ["align / copy", "dtype を組み立てる際の配置・複製の設定です。複数の名前付きフィールドを定義する場合に関係します。"]],
  "型を表す dtype オブジェクトです。itemsize は1要素のバイト数、byteorder はバイト順を確認する属性です。",
  ["文字列の '>f4' はビッグエンディアンの4バイト浮動小数点です。'<f4' に変えると同じファイルでもバイトの解釈が変わります。", "a.dtype を読んでも値は変わりません。型を変換するには a.astype(...) を使います。"],
  "import numpy as np\na = np.array([1, 2], dtype='int16')\nprint(a.dtype.name, a.dtype.itemsize, np.dtype('>f4').byteorder)", "int16 2 >");

addBeginnerNumericGuide(["numpy.ndarray.astype"],
  "配列の数値を別の型に変換します。割り算の結果を保存する前に、整数配列を浮動小数点の配列へ変換する場面などに使います。",
  [["dtype", "変換後の型。float、np.int32 などを渡します。"], ["casting", "どこまで型変換を許すかを決めます。'safe' は値を失う可能性のある変換を拒否します。"], ["order / subok", "メモリ配置、元の配列サブクラスを維持するかを指定します。"], ["copy", "既定は True です。False では型などの要件を既に満たせば元の配列をそのまま返せます。"]],
  "変換後の配列です。通常は元の配列が書き換わらないため、使う場合は別の変数に受け取ります。",
  ["float から int への変換は、通常、小数部が0に向かって切り捨てられます。四捨五入したい場合は丸めを先に行います。", "大きな整数を小さな型へ変換すると収まらない場合があります。変換前に型の範囲を確認します。"],
  "import numpy as np\na = np.array([2.9, -2.9])\nb = a.astype(int)\nprint(a.tolist(), b.tolist())", "[2.9, -2.9] [2, -2]");

addBeginnerNumericGuide(["numpy.ndarray.copy", "numpy.copy"],
  "元の配列とは独立に数値を書き換えられるように、データを複製します。",
  [["a", "np.copy(a) では複製する対象。a.copy() では a が対象です。"], ["order", "複製後のメモリ配置。メソッドと関数で既定が異なり、'C' は最後の軸を、'F' は最初の軸を連続させます。"], ["subok", "np.copy の設定です。True なら配列のサブクラスを維持するようにします。"]],
  "新しい配列です。数値配列では複製後に要素を書き換えても元の数値へは影響しません。",
  ["b = a は同じ配列にもう一つ名前を付ける書き方です。独立した b が必要なら b = a.copy() と書きます。", "dtype=object の配列では、中に格納したリストなどのオブジェクトは共有される浅いコピーになります。"],
  "import numpy as np\na = np.array([10, 20])\nb = a.copy()\nb[0] = 99\nprint(a.tolist(), b.tolist())", "[10, 20] [99, 20]");

addBeginnerNumericGuide(["numpy.ndarray.flatten"],
  "多次元配列の要素を指定した順序で読み、1列の独立した配列にまとめます。",
  [["order", "C では行を左から右へ順に読み、F では列を上から下へ読みます。A と K は元の配置を考慮して順序を選びます。"]],
  "1次元の新しい配列です。元の形は変わりません。",
  ["flatten の結果は常にコピーです。必要なときだけコピーすることを許すなら ravel も選べます。", "格子を1次元へ直すと軸の情報が消えます。元の形が必要なら先に a.shape を記録しておきます。"],
  "import numpy as np\na = np.array([[1, 2], [3, 4]])\nprint(a.flatten().tolist())\nprint(a.flatten(order='F').tolist())", "[1, 2, 3, 4] と [1, 3, 2, 4]");

addBeginnerNumericGuide(["numpy.ndarray.item"],
  "配列に入っている特定の要素を、Pythonの数値などに取り出します。集計の結果を JSON へ保存する前の変換にも使えます。",
  [["args", "省略できるのは全要素数が1の配列です。整数1個なら平らに並べた番号、(行, 列) なら各軸の添字を指定します。"]],
  "通常は Python の int や float です。Pythonに同等の型がない精度では、情報を保つため NumPy のスカラーになることがあります。",
  ["配列全体を Python のリストにする処理には tolist() を使います。", "複数要素の配列に item() とだけ書くと、どれを取り出すか分からず ValueError になります。"],
  "import numpy as np\na = np.array([[10, 20], [30, 40]])\nvalue = a.item((1, 0))\nprint(value, type(value).__name__)", "30 int");

addBeginnerNumericGuide(["numpy.expand_dims"],
  "配列に長さ1の軸を追加します。深さ別の重みを、深さ・緯度・経度を持つ立体データの各深さに掛けたいときなどに使います。",
  [["a", "軸を追加する配列。"], ["axis", "新しい軸を入れる位置。0は先頭、-1は末尾です。タプルで複数の位置も指定できます。"]],
  "長さ1の軸が増えたビューです。要素の総数は変わりません。",
  ["(3,) に axis=1 を入れると (3, 1)、axis=0 に入れると (1, 3) になります。同じ位置に重みが掛かるかを shape で確認します。", "元の配列とデータを共有します。独立した結果へ書き込む場合は copy() を使います。"],
  "import numpy as np\na = np.array([2, 4, 6])\nprint(np.expand_dims(a, 0).shape, np.expand_dims(a, 1).shape)", "(1, 3) (3, 1)");

addBeginnerNumericGuide(["numpy.squeeze", "numpy.ndarray.squeeze"],
  "長さが1の軸を取り除きます。測定時刻が1回だけのデータから時刻の軸を外し、断面だけを使う例があります。",
  [["a", "np.squeeze(a) では対象を渡します。a.squeeze() は a が対象です。"], ["axis", "取り除く軸。省略時は長さ1の軸をすべて取り除きます。軸番号を指定すると、その軸の長さは1である必要があります。"]],
  "不要な軸が消えた元データのビューです。すべての軸が消えても0次元の配列として返ります。",
  ["時刻が増える場合も同じコードで動かすには、取り除く軸の長さを確認します。", "長さ1の緯度や経度まで消したくない場合は、軸を省略せず axis を指定します。"],
  "import numpy as np\na = np.zeros((1, 2, 1))\nprint(np.squeeze(a, axis=0).shape, a.squeeze().shape)", "(2, 1) (2,)");

addBeginnerNumericGuide(["numpy.moveaxis"],
  "指定した軸を別の位置へ移し、それ以外の軸の相対順序を保ちます。例えば z が最後にある配列を、z を先頭にする処理へ渡せます。",
  [["a", "元の配列。"], ["source", "移動する軸の番号。"], ["destination", "移動後の軸の番号。source と destination はそれぞれ同数の軸を指定します。"]],
  "軸の順序を変えたビューです。要素の総数は変わらず、元データを共有します。",
  ["元の shape と移動後の shape を表示して、どの添字がどの座標か確認します。", "軸番号は0から数えます。2次元の配列へ axis=2 に相当する位置を指定するとエラーです。"],
  "import numpy as np\na = np.zeros((2, 3, 4))\nb = np.moveaxis(a, -1, 0)\nprint(a.shape, b.shape)", "(2, 3, 4) (4, 2, 3)");

addBeginnerNumericGuide(["numpy.broadcast_to"],
  "長さ1の場所を繰り返して見せ、配列を指定した形に合わせます。同じ列の座標をすべての行へ対応させるときに使えます。",
  [["array", "繰り返して使う値や配列。"], ["shape", "見せたい結果の形。元と結果を末尾の軸から対応させ、元の軸の長さが一致するか1なら拡張できます。"], ["subok", "True なら配列のサブクラスを維持するようにします。"]],
  "指定した形の読み取り専用ビューです。見かけ上の異なる位置が元配列の同じ値を参照することがあります。",
  ["要素を実際に複製する処理は行いません。書き換えたい場合は結果をコピーします。", "元の長さ2の軸を長さ3に伸ばすことはできません。任意の反復なら repeat や tile を使います。"],
  "import numpy as np\na = np.array([10, 20, 30])\nb = np.broadcast_to(a, (2, 3))\nprint(b.tolist(), b.flags.writeable)", "[[10, 20, 30], [10, 20, 30]] False");

addBeginnerNumericGuide(["numpy.flip"],
  "指定した軸で要素の順を逆にします。深さの向きを変更する例では、値と深さ座標の対応を保って並べ直します。",
  [["m", "逆順にする配列。"], ["axis", "どの方向の順序を反転するか。省略するとすべての軸を反転します。タプルで複数軸を指定できます。"]],
  "形が同じビューです。並び順だけが変わり、データを共有します。",
  ["2次元の axis=0 は行の並び、axis=1 は各行の中の列の並びを反転します。", "元ファイルに書き戻す前に、反転した座標もプロットで照合すると上下の取り違えを防げます。"],
  "import numpy as np\na = np.array([[1, 2], [3, 4]])\nprint(np.flip(a, axis=0).tolist(), np.flip(a, axis=1).tolist())", "[[3, 4], [1, 2]] [[2, 1], [4, 3]]");

addBeginnerNumericGuide(["numpy.roll"],
  "配列の要素を指定した個数だけずらし、端から外へ出た値を反対側へ戻します。周期的な並びで隣の点を参照するのに使えます。",
  [["a", "ずらす配列。"], ["shift", "移動量。正なら添字が大きくなる方向、負なら小さくなる方向です。"], ["axis", "ずらす軸。省略すると一度平らに並べてからずらし、元の形に戻します。"]],
  "元と形が同じ新しい配列です。",
  ["端の値が欠測で埋まる処理が欲しい場合は、ずらした後に該当箇所へ NaN を設定するなど、境界条件を自分で決めます。", "縦方向だけをずらすつもりなら axis=0 を明記します。"],
  "import numpy as np\na = np.array([10, 20, 30])\nprint(np.roll(a, 1).tolist(), np.roll(a, -1).tolist())", "[30, 10, 20] [20, 30, 10]");

addBeginnerNumericGuide(["numpy.take", "numpy.ndarray.take"],
  "軸を決めて、必要な添字の要素を指定順に取り出します。観測の時刻を [2, 0] の順で抽出することもできます。",
  [["a", "np.take(a, ...) で対象を渡します。a.take(...) では a が対象です。"], ["indices", "取り出す添字を並べます。添字の繰り返しも可能です。"], ["axis", "添字を当てる軸。None では平らな並びに対して使います。"], ["out", "結果を書き込む先の配列です。"], ["mode", "'raise' は範囲外でエラー、'wrap' は循環、'clip' は範囲の端へ丸めます。"]],
  "指定した順序で取り出した値の配列です。out を渡すとそこへ書き込みます。",
  ["各行で違う添字を使いたい場合は np.take_along_axis(...) の意味と形を確認します。", "mode='clip' では負の添字は0へ丸められます。通常の -1 で末尾を取る設定と混同しないようにします。"],
  "import numpy as np\na = np.array([[10, 20, 30], [40, 50, 60]])\nprint(np.take(a, [2, 0], axis=1).tolist())", "[[30, 10], [60, 40]]");

addBeginnerNumericGuide(["numpy.repeat"],
  "各要素を連続して繰り返します。例えば観測区分が [1, 2] なら、それぞれを3個ずつ並べて [1, 1, 1, 2, 2, 2] にできます。",
  [["a", "繰り返す配列。"], ["repeats", "各要素を何回出すか。1つの整数や、軸の長さに対応する繰り返し回数を指定します。"], ["axis", "繰り返す軸。省略時は平らに並べた結果が1次元で返ります。"]],
  "指定した軸が長くなった配列です。元の配列は変わりません。",
  ["tile は並び全体を反復し、repeat は各要素を続けて繰り返します。", "repeats に0を指定した要素は、結果に入りません。"],
  "import numpy as np\na = np.array([1, 2])\nprint(np.repeat(a, 3).tolist(), np.repeat(a, [1, 3]).tolist())", "[1, 1, 1, 2, 2, 2] [1, 2, 2, 2]");

addBeginnerNumericGuide(["numpy.tile"],
  "配列をひとかたまりとして繰り返します。短い周期のラベルを何周期分かの並びにしたいときなどに使います。",
  [["A", "繰り返す元の配列。"], ["reps", "各軸へ何回並べるか。整数1個または軸ごとの繰り返し回数のタプルです。"]],
  "反復した値を持つ配列です。たとえば 1行3列を (2, 4) 回並べると2行12列になります。",
  ["単に同じ重みを複数の行へ掛けたい場合は、ブロードキャストに任せると複製分のメモリを増やさずに済みます。", "先にベクトルの形を (1, 3) や (3, 1) に整えると、どの軸へ並べるかを判断しやすくなります。"],
  "import numpy as np\nprint(np.tile([0, 10, 20], 2).tolist())\nprint(np.tile([[1, 2]], (2, 3)).shape)", "[0, 10, 20, 0, 10, 20] (2, 6)");

addBeginnerNumericGuide(["numpy.split", "numpy.array_split"],
  "配列を複数のまとまりに分けます。等しい大きさが必要なら split、割り切れない場合も扱うなら array_split を使います。",
  [["ary", "分ける配列。"], ["indices_or_sections", "整数なら分割後の個数です。切る位置を並べる場合は、添字の境界を昇順で指定します。"], ["axis", "分ける軸。既定の0は先頭の軸です。"]],
  "分けた配列を順に並べたリストです。各部分は元データを共有するビューです。",
  ["split に整数を渡して等分できないと ValueError になります。array_split では大きいまとまりと小さいまとまりの差は最大1要素です。", "添字 [2, 4] は2個に分ける指示ではなく、2と4の位置で切って3個に分ける指示です。"],
  "import numpy as np\na = np.arange(5)\nprint([x.tolist() for x in np.array_split(a, 2)])\nprint([x.tolist() for x in np.split(a, [2, 4])])", "[[0, 1, 2], [3, 4]] と [[0, 1], [2, 3], [4]]");

addBeginnerNumericGuide(["numpy.nonzero", "numpy.ndarray.nonzero"],
  "ゼロでない要素の場所を、軸ごとの添字として取り出します。真偽配列なら True の位置を求められます。",
  [["a", "np.nonzero(a) に対象を渡します。a.nonzero() でメソッドとしても呼べます。"]],
  "軸ごとの整数配列を並べたタプルです。2次元なら (行の番号, 列の番号) です。",
  ["戻り値は値そのものではありません。元の値が必要なら a[np.nonzero(a)] と書きます。", "NaN はゼロと異なるので、欠測を除きたい場合は np.isfinite(a) で別途条件を作ります。"],
  "import numpy as np\na = np.array([[0, 5], [7, 0]])\nrow, col = np.nonzero(a)\nprint(row.tolist(), col.tolist(), a[row, col].tolist())", "[0, 1] [1, 0] [5, 7]");

addBeginnerNumericGuide(["numpy.argwhere"],
  "条件を満たした場所の添字を、場所ごとに1行へまとめます。条件に合う格子の行番号と列番号を組で表示するときに便利です。",
  [["a", "検査する配列。真偽配列を渡すと True の位置を並べます。"]],
  "形 (条件に合う要素数, 元の配列の次元数) の整数配列です。",
  ["a[np.argwhere(...)] は各点を値として選ぶ適切な書き方ではありません。元の値だけを取り出す場合は a[条件] が簡単です。", "2次元なら結果の1行 [i, j] は、元の a[i, j] を指します。"],
  "import numpy as np\na = np.array([[1, 7], [9, 2]])\nprint(np.argwhere(a > 5).tolist())", "[[0, 1], [1, 0]]");

addBeginnerNumericGuide(["numpy.count_nonzero"],
  "ゼロではない要素を数えます。真偽マスクを入力にすると True の数を集計できます。",
  [["a", "調べる配列。"], ["axis", "数える軸。省略すると全要素が対象です。"], ["keepdims", "True なら集計後も対象軸を長さ1で残します。"]],
  "全体を数えるなら整数、軸を指定して複数の集計値が出る場合は整数配列です。",
  ["欠測の NaN は自動で除かれません。有限な測定値の件数なら np.count_nonzero(np.isfinite(a)) と書きます。", "値を足したい場合は sum です。count_nonzero([10, 10]) は20ではなく2です。"],
  "import numpy as np\na = np.array([[0, 2, 3], [4, 0, 0]])\nprint(np.count_nonzero(a), np.count_nonzero(a, axis=1).tolist())", "3 [2, 1]");

addBeginnerNumericGuide(["numpy.nan_to_num"],
  "NaN や正負の無限大を指定した値で置き換えます。欠測や発散した値を、分析上のルールに従って変換する用途に使います。",
  [["x", "変換前の値や配列。"], ["copy", "既定 True は元の入力と独立した結果を用意します。False では可能なら元の配列を更新します。"], ["nan / posinf / neginf", "NaN、正無限大、負無限大の置換値。既定の無限大の置換値は型で表せる有限な端の値です。"]],
  "置き換えた値や配列です。整数などに存在しない状態は置き換えません。",
  ["欠測を0にすると、その後の平均などが変わります。欠測を除いて集計したい場合は nanmean などの意味を調べます。", "既定では無限大が非常に大きい値へ置き換わります。値に上限を設けたい場合は posinf と neginf も明示します。"],
  "import numpy as np\na = np.array([np.nan, np.inf, -np.inf, 2.])\nb = np.nan_to_num(a, nan=0., posinf=9., neginf=-9.)\nprint(b.tolist(), np.isnan(a[0]))", "[0.0, 9.0, -9.0, 2.0] True");

addBeginnerNumericGuide(["numpy.sum", "numpy.ndarray.sum"],
  "値を足し合わせます。すべての地点を一度に足したり、時刻を表す軸だけを足して地点ごとの総量を作ったりできます。",
  [["a", "np.sum(a) では対象を渡します。a.sum() では a 自体を使います。"], ["axis", "足して消す軸。None なら全要素、0なら各列に対して行方向の値を足します。"], ["dtype / out", "計算に使う型と結果を入れる配列。整数の大きな合計は十分な型を使います。"], ["keepdims", "True なら足した軸を長さ1で残します。"], ["initial / where", "足し合わせの初期値と、対象に含めるかを指定する真偽条件です。"]],
  "全体の合計なら数値です。軸を指定して複数の合計があるときは、残りの軸を持つ配列です。",
  ["np.sum(a, axis=0) は各行の値を縦に足すので、列の数だけ値が残ります。", "欠測の NaN が入ると通常、合計も NaN になります。np.nansum は NaN を除きますが、全欠測と合計0の区別には有効件数も必要です。"],
  "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.sum(), a.sum(axis=0).tolist(), a.sum(axis=1).tolist())", "21 [5, 7, 9] [6, 15]");

addBeginnerNumericGuide(["numpy.average"],
  "重要度を表す重み付き平均を求めます。格子の面積が場所によって異なる場合は、広い格子の値に大きな重みを与えられます。",
  [["a", "平均する配列。"], ["axis", "平均を取る軸。None なら入力全体を平均します。"], ["weights", "重みの配列。通常は入力と同じ形か、axis に対応した長さを使います。省略時は各要素に同じ重みです。"], ["returned", "True なら平均に加えて、使った重みの合計も返します。"], ["keepdims", "True なら集計で使った軸を長さ1で残します。"]],
  "重みを掛けた値の合計を、重みの合計で割った値です。returned=True の場合は (平均, 重みの合計) の組です。",
  ["重みの合計が0の場合は割れないためエラーです。平均に使える測定があるかを先に確認します。", "NaN は自動で除外されません。除外する場合は値と重みの両方へ同じ真偽条件を適用します。"],
  "import numpy as np\na = np.array([10, 20, 50])\nvalue, total = np.average(a, weights=[1, 1, 3], returned=True)\nprint(value, total)", "36.0 5.0。分子は10×1 + 20×1 + 50×3です。");

addBeginnerNumericGuide(["numpy.std", "numpy.ndarray.std", "numpy.var", "numpy.ndarray.var", "numpy.nanstd"],
  "データが平均の周りにどれくらい散らばるかを数値にします。var は偏差の二乗を平均する分散、std はその平方根である標準偏差です。nanstd は NaN を除外して標準偏差を求めます。",
  [["a", "対象の配列。a.std() のように呼ぶ場合は a が対象です。"], ["axis", "集計する軸。None では配列全体を計算します。"], ["ddof / correction", "分母の件数をどれだけ減らすか。通常の全体記述では0、標本分散として計算する場合は1など、用途に合わせます。correction は対応版で同じ役割です。"], ["where / keepdims / dtype / out", "対象を選ぶ条件、長さ1で軸を残す指定、計算型、結果の入れ先です。"], ["mean", "対応する版で、事前計算した平均を指定して平均の計算を省略できます。"]],
  "分散または標準偏差の数値です。軸を指定して複数の値を得る場合は配列になります。分散の単位は元の単位を二乗したもの、標準偏差は元の単位と同じです。",
  ["欠測が混じる場合は有効な件数を把握します。nanstd で全件が欠測、または件数が ddof 以下の場合は有効な標準偏差を計算できません。", "同じデータでも ddof が違うと値が変わります。比較するグラフでは設定をそろえます。"],
  "import numpy as np\na = np.array([1., 1., 5., 5.])\nprint(np.var(a), np.std(a))\nprint(np.nanstd([1., np.nan, 5.]))", "4.0 2.0、その次に 2.0。");

addBeginnerNumericGuide(["numpy.median", "numpy.nanmedian"],
  "値を小さい順に並べたときの中央を求めます。件数が偶数なら中央2個の平均です。大きな外れ値があるデータの中心を確認できます。",
  [["a", "調べる配列。"], ["axis", "集計する軸。省略時は全体です。"], ["out", "結果を入れる配列。"], ["overwrite_input", "True は計算中に入力を並べ替えるなど、書き換えることを許可します。元の並びを保持するなら省略します。"], ["keepdims", "True は集計した軸を長さ1で残します。"]],
  "中央値を返します。複数の集計対象があれば中央値の配列です。nanmedian は NaN を除外して考えます。",
  ["非負のデータでも中央値と平均は一致するとは限りません。", "整数配列で中央2つが [2, 3] なら、中央値は小数の2.5になります。"],
  "import numpy as np\na = np.array([1, 2, 3, 100])\nprint(np.median(a), np.mean(a))", "2.5 26.5");

addBeginnerNumericGuide(["numpy.quantile", "numpy.percentile", "numpy.nanquantile", "numpy.nanpercentile"],
  "値を小さい順に並べたとき、指定した割合の位置にあたる値を求めます。中央値や上位側の境界をまとめて確認できます。",
  [["a", "対象の配列。"], ["q", "quantile は0〜1、percentile は0〜100で割合を指定します。たとえば0.75と75は同じ意味です。複数指定できます。"], ["axis / keepdims", "どの軸を集計し、集計した軸を残すか。"], ["method", "並びにぴったりの位置がない場合の値の決め方。既定の 'linear' は隣どうしを直線で補間します。"], ["out / overwrite_input / weights", "結果の入れ先、入力の上書き許可、および対応版・対応方式で使える重みの指定です。"]],
  "指定した境界の値です。q を複数指定すると、指定順の境界値が先頭軸に並びます。nan が付く関数は NaN を除外します。",
  ["始めに quantile と percentile の割合の書き方を確認します。", "method の変更によって、小さなデータではとくに結果が変わります。データや図を比較するなら設定を明記します。"],
  "import numpy as np\na = np.array([0, 10, 20, 30, 40])\nprint(np.quantile(a, [0.25, 0.5, 0.75]).tolist())\nprint(np.percentile(a, 75))", "[10.0, 20.0, 30.0]、次の行は 30.0。");

addBeginnerNumericGuide(["numpy.gradient"],
  "値が座標に沿ってどのくらい変わるかを、各点の近くで近似します。例えば深さ方向の温度変化を計算するときに使います。",
  [["f", "測定値の配列。"], ["*varargs", "軸の点間隔、または点ごとの座標です。全方向が単位間隔なら省略します。間隔が不均一なら座標配列を渡します。"], ["axis", "勾配を求める軸。省略時はすべての軸が対象です。"], ["edge_order", "端の点で使う近似の次数。1か2です。2ではその軸に少なくとも3点が必要です。"]],
  "各点の勾配を持つ、元と同じ形の配列です。複数の軸を対象にすると軸ごとの勾配配列をまとめて返します。",
  ["間隔を省略した結果の単位は「1添字あたり」です。メートルあたりの変化ならメートル単位の座標を指定します。", "中央の点と端の点では使える隣接点が違います。欠測値がある周辺では計算結果にも NaN が現れることがあります。"],
  "import numpy as np\nz = np.array([0., 2., 5.])\nt = 20. - 2. * z\nprint(np.gradient(t, z).tolist())", "[-2.0, -2.0, -2.0]。深さが1増えるごとに温度が2下がる例です。");

addBeginnerNumericGuide(["numpy.interp"],
  "測定点の間にある座標の値を、両隣の点を結んだ直線から求めます。異なる時刻に測った値を同じ時刻列にそろえるときなどに使います。",
  [["x", "新しく値を知りたい座標。1個でも複数でも指定できます。"], ["xp / fp", "既存の座標と対応する測定値。どちらも1次元で同じ長さです。通常、xp は増加する順に並べます。"], ["left / right", "既存の範囲より外側で使う値。省略すると最初・最後の測定値を採用します。"], ["period", "角度など周期を持つ座標を扱う場合の周期です。指定時は left と right は使われません。"]],
  "新しい座標 x の位置に対応する補間値です。x を配列で指定した場合、その形にそった配列になります。",
  ["範囲外で直線を延長する処理は既定では行いません。範囲外を欠測扱いにするなら left=np.nan, right=np.nan を指定できます。", "xp と fp の順序は対応させます。座標を並べ替えるときは測定値も同じ順に並べ替えます。"],
  "import numpy as np\nprint(np.interp([1, 3, 5], [0, 2, 4], [10, 20, 40], right=np.nan))", "[15. 30. nan]");

addBeginnerNumericGuide(["numpy.sort", "numpy.ndarray.sort"],
  "配列の要素を順に並べ替えます。np.sort(a) は結果を新しい配列として返し、a.sort() は a の中身をその場で並べ替えます。",
  [["a", "np.sort の第1引数で、並べ替える配列です。メソッドでは対象が a 自身です。"], ["axis", "どの軸に沿って並べ替えるか。既定の -1 は最後の軸です。np.sort の axis=None なら平らにして全体を並べます。"], ["kind / stable", "並べ替え方式や等しい要素が元の順番を保つかの指定です。stable は対応する NumPy 版で使えます。"], ["order", "名前付きの列を持つ構造化配列で、どの項目を優先するか指定します。"]],
  "np.sort は整列後の配列、a.sort() の戻り値は None です。",
  ["温度と時刻を同じ順序で並べたいときは、時刻の並び替え順を np.argsort で取り出して両方へ適用します。", "元の順番を保持する必要がある場合は、メソッドで書き換える前にコピーを用意します。"],
  "import numpy as np\na = np.array([40, 10, 20])\nb = np.sort(a)\nprint(a.tolist(), b.tolist())\nprint(a.sort(), a.tolist())", "[40, 10, 20] [10, 20, 40]、次に None [10, 20, 40]。");

addBeginnerNumericGuide(["numpy.argsort", "numpy.ndarray.argsort"],
  "並べ替え後の値そのものではなく、値を読む順番を決める添字を求めます。時刻と観測値の対応を保った並べ替えに使えます。",
  [["a", "比較する値。メソッドでは呼び出し対象の配列が使われます。"], ["axis", "並べ替えの順を求める軸。None では平らに並べた添字になります。"], ["kind / stable", "並べ替え方式や、同じ値の元の順序を保持するかを指定します。"], ["order", "構造化配列でのフィールドの比較順です。"]],
  "並べ替え順を表す整数の配列です。1次元なら a[順番] で小さい順の値を取得できます。",
  ["戻された添字は0始まりです。表示用の通し番号に1を足す場合でも、配列を選ぶ添字は変えません。", "多次元配列を軸ごとに並べ替える場合、添字を適用するのに take_along_axis を使えます。"],
  "import numpy as np\ntime = np.array([20, 0, 10])\ntemp = np.array([24, 20, 21])\norder = np.argsort(time)\nprint(order.tolist(), time[order].tolist(), temp[order].tolist())", "[1, 2, 0] [0, 10, 20] [20, 21, 24]");

addBeginnerNumericGuide(["numpy.isclose"],
  "浮動小数点どうしを許容誤差つきで比べます。計算で生じる小さな丸め誤差を許しながら、結果が期待値に近いか確かめられます。",
  [["a / b", "比較する値。ここでは b を基準として、差 |a-b| と許容幅を比べます。"], ["rtol", "基準値の大きさに比例する許容誤差。"], ["atol", "基準値が小さくても許す固定の差。"], ["equal_nan", "True で両方が NaN の場合を近いとみなします。"]],
  "要素ごとの真偽値です。すべての場所が近いかを1回で確認する場合は np.allclose も使えます。",
  ["許容幅は atol + rtol × |b| です。a と b の役割を交換すると境界付近の結果が異なる場合があります。", "小さな値を比べるとき、既定の atol では期待より大きい差を許すことがあります。必要な単位と精度に合わせます。"],
  "import numpy as np\nprint(np.isclose([3.0001, 3.3], 3, rtol=0, atol=0.001).tolist())", "[True, False]。誤差が0.001以下の値だけが True です。");

addBeginnerNumericGuide(["numpy.errstate", "numpy.seterr"],
  "ゼロ除算や無効な数値演算で、警告・例外などのどの反応を選ぶか決めます。errstate は with の間だけ設定を適用し、seterr は設定を変更して以前の設定を返します。",
  [["all", "浮動小数点エラーの設定を一括指定します。"], ["divide / over / under / invalid", "ゼロ除算、上限超過、非常に小さい値の丸め、無効演算を個別に扱います。"], ["設定値", "'ignore' は通知しない、'warn' は警告、'raise' は例外です。call / print / log も利用できます。"]],
  "errstate は with で使える設定オブジェクトです。seterr は変更前の設定の辞書を返します。",
  ["エラー処理の方針を変えても、本来得られない計算結果が有効な値に変わるわけではありません。NaN や inf の扱いも決めます。", "Pythonの通常の 1 / 0 は引き続き ZeroDivisionError です。ここでは NumPy の配列演算に適用されます。"],
  "import numpy as np\nwith np.errstate(divide='raise'):\n    try:\n        np.divide([1.], [0.])\n    except FloatingPointError:\n        print('NumPy のゼロ除算を検出')", "NumPy のゼロ除算を検出");

addBeginnerNumericGuide(["numpy.fromfile", "numpy.ndarray.tofile"],
  "生のファイルから数値を読むか、数値をファイルへ直接書き込みます。ファイルに配列の寸法や型の情報が入っていない場合、読み込む側が指定します。",
  [["file / fid", "パスか対応するファイルオブジェクトです。"], ["dtype / count", "fromfile が使う1要素の型と読む個数。count=-1 は最後まで読みます。"], ["sep", "空文字ならバイナリ形式です。文字を指定するとテキストの区切りとして使います。"], ["offset", "fromfile で現在位置から飛ばすバイト数。バイナリ読取り用です。"], ["format", "tofile のテキスト出力で数値を文字に変換する指定です。"]],
  "fromfile は1次元配列を返します。tofile は配列を書き込む処理で、戻り値は None です。",
  ["バイナリの値の順序と型を保存側と合わせます。ビッグエンディアンの4バイト浮動小数点なら '>f4' を指定できます。", "ヘッダーの有無とファイル長を確認し、値の個数が格子の寸法と合う場合に reshape します。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'sample.bin'\n    np.array([10, 20, 30], dtype='>i2').tofile(path)\n    data = np.fromfile(path, dtype='>i2')\n    print(path.stat().st_size, data.tolist())", "6 [10, 20, 30]。2バイトの値が3個で6バイトです。");

addBeginnerNumericGuide(["numpy.genfromtxt"],
  "行や列で並んだテキストを読み、空欄や欠測の印を指定した数値に変えて配列へ読み込みます。",
  [["fname", "入力のファイル名、ファイルオブジェクトなど。"], ["delimiter", "列の区切り文字。CSVなら通常 ',' です。"], ["dtype / names", "出力の型、列見出しを名前として使うかの指定。"], ["skip_header / usecols", "先頭で読み飛ばす行の数、使う列番号。列番号は0から数えます。"], ["missing_values / filling_values", "欠測を表す読み込み元の文字と、欠測を読み込んだ後に入れる値。"], ["usemask / invalid_raise", "欠測マスクを返す設定と、列数が合わない行をエラーにする設定。"]],
  "読み取った配列を返します。usemask=True の場合、欠測位置をマスク情報として返します。",
  ["予定した列が読み取れたか、最初の数行と shape を検算します。", "読み込みが成功しても、どの欄が欠測だったかを np.isnan や mask で確認します。空欄を0と解釈するかは分析の目的で決めます。"],
  "from io import StringIO\nimport numpy as np\ntext = StringIO('time,temp\\n0,21.5\\n1,NA\\n')\na = np.genfromtxt(text, delimiter=',', skip_header=1, missing_values='NA', filling_values=np.nan)\nprint(a)\nprint(np.isnan(a[:, 1]).tolist())", "時刻0と1のデータが2行。温度の欠測は [False, True]。");

addBeginnerNumericGuide(["numpy.savetxt"],
  "数値配列をテキストの表として書き出します。小さな計算結果を目視したり、他のソフトへ渡したりするときに使います。",
  [["fname", "出力先のパスまたは書き込み可能な対象。"], ["X", "保存する1次元または2次元の配列。"], ["fmt", "数値の表記を指定します。'%.2f' は小数点以下2桁の例です。列ごとの書式を並べることもできます。"], ["delimiter / newline", "列と行を分ける文字。"], ["header / footer / comments", "表の前後へ付ける文字と、その行をコメントとして示す接頭辞です。"], ["encoding", "テキスト書き出しの文字の符号化。"]],
  "指定した先へ文字を書き込み、戻り値は None です。",
  ["桁数を減らすと元の精度は保存されません。検算や再利用の目的に合う桁数を指定します。", "3次元以上の配列や dtype・shape の情報を保つ場合は NumPy 専用形式の save などを使います。"],
  "from io import StringIO\nimport numpy as np\nout = StringIO()\nresult = np.savetxt(out, [[0, 21.342], [1, 22.567]], fmt='%.2f', delimiter=',', header='time,temp', comments='')\nprint(result)\nprint(out.getvalue(), end='')", "None の後に、見出し time,temp と 0.00,21.34、1.00,22.57 が表示されます。");

addBeginnerNumericGuide(["numpy.savez_compressed"],
  "複数の NumPy 配列を名前付きで一つの圧縮ファイルへ保存します。値と座標をセットで持ち運ぶときに便利です。",
  [["file", "保存先のパスまたは対応するファイルオブジェクト。パスに拡張子がなければ .npz が追加されます。"], ["*args / **kwds", "位置引数の配列は arr_0 などの名前になります。temp=data などのキーワードで名前を付けられます。"], ["allow_pickle", "対応する版でオブジェクト配列を保存できるかを選ぶ設定。単純な数値と文字の配列であれば不要です。"]],
  "ファイルを書き出します。読み込むときは np.load で開き、キーで配列を得ます。",
  ["圧縮率はデータによります。圧縮のため通常の保存より時間がかかる場合があります。", "座標とデータの両方を保存したら、読み直して形と対応関係を確認します。"],
  "from io import BytesIO\nimport numpy as np\nstream = BytesIO()\nnp.savez_compressed(stream, time=[0, 1], temp=[21., 23.])\nstream.seek(0)\nwith np.load(stream) as dataset:\n    print(sorted(dataset.files), dataset['temp'].tolist())", "['temp', 'time'] [21.0, 23.0]");

addBeginnerNumericGuide(["numpy.random.default_rng"],
  "乱数を作る道具を用意します。この道具の integers、random、normal などを呼んで、用途に合う値を取り出します。",
  [["seed", "最初の状態を決める値。整数を明示すると、条件をそろえた同じ実行環境で例を再現できます。None では環境から初期値を得ます。"]],
  "Generator オブジェクトです。この時点では乱数の配列はまだ作られません。",
  ["同じ Generator を何回も使うと内部状態が進み、次の値が出ます。", "毎回同じシードで作り直すと最初の並びが繰り返されます。独立な乱数列がほしい場面では作り直す場所に注意します。"],
  "import numpy as np\na = np.random.default_rng(5)\nb = np.random.default_rng(5)\nprint(np.array_equal(a.integers(100, size=4), b.integers(100, size=4)))", "True。同じシードから始めると、最初の値の並びがそろいます。");

addBeginnerNumericGuide(["numpy.random.Generator.integers"],
  "指定した範囲にある整数から、どれも同じ確率で値を選びます。さいころや、架空の観測番号を用意できます。",
  [["low / high", "start に相当する下限と上限です。1つだけ渡すと0からその数の直前までが対象になります。"], ["size", "作る値の形。3なら1次元で3個、(2, 3) なら2行3列です。"], ["dtype", "整数の型。選ぶ範囲をその型で表せる必要があります。"], ["endpoint", "True なら上限も範囲に含めます。省略時は上限を含みません。"]],
  "size を指定しなければ整数1個、指定すれば整数配列です。",
  ["1から6を作るなら rng.integers(1, 7) と書くか、endpoint=True を使います。", "同じ整数が複数回選ばれることがあります。重複なしで選ぶなら choice(..., replace=False) を使います。"],
  "import numpy as np\nrng = np.random.default_rng(5)\na = rng.integers(1, 7, size=(2, 3))\nprint(a.shape, bool(np.all((1 <= a) & (a <= 6))))", "(2, 3) True");

addBeginnerNumericGuide(["numpy.random.Generator.random"],
  "0以上1未満の範囲から、小数の乱数を均等に生成します。確率 p と比較して、その割合で True になる条件を作れます。",
  [["size", "結果の形。省略時は1個の数値です。"], ["dtype", "生成する小数の型。通常は float64 または float32 を使います。"], ["out", "生成した値を書き込む先。形と型を生成条件に合わせます。"]],
  "均等に抽出された小数1個または配列です。上端の1は含みません。",
  ["整数の番号が必要なら integers を使います。乱数を整数に変換するだけでは、元が0以上1未満なので0になります。", "少ない回数で実測した割合は確率 p からずれることがあります。"],
  "import numpy as np\nrng = np.random.default_rng(8)\na = rng.random(4)\nprint(a.shape, bool(np.all((0 <= a) & (a < 1))))", "(4,) True");

addBeginnerNumericGuide(["numpy.random.Generator.normal"],
  "平均の近くがよく現れ、平均から遠い値ほどまれになる正規分布から、架空の観測値などを生成します。",
  [["loc", "正規分布の中心。既定は0です。"], ["scale", "標準偏差。0以上の値を使います。scale が大きいほど散らばります。"], ["size", "生成する値の個数・形。省略時は loc と scale の形から出力が決まります。"]],
  "設定した正規分布から得られた値です。size を指定すると指定した形の配列になります。",
  ["生成した少数の値の平均や標準偏差が loc・scale とぴったり一致する必要はありません。", "正規分布は範囲の端を持たないので、平均が正でも負の値を取り得ます。"],
  "import numpy as np\nrng = np.random.default_rng(8)\nfixed = rng.normal(loc=25, scale=0, size=3)\nprint(fixed.tolist())", "[25.0, 25.0, 25.0]。散らばりを0にした場合です。");

addBeginnerNumericGuide(["numpy.random.Generator.choice"],
  "入力の並びにある候補から、ランダムに値を選びます。測定地点の一覧から確認対象を抜き出す場合などに使います。",
  [["a", "選べる候補の配列です。整数なら0から a-1 までの番号を候補とします。"], ["size", "いくつ選ぶか、または結果の形。"], ["replace", "True では選んだ候補を再び選べます。False では同じ位置を繰り返し選びません。"], ["p", "各候補が選ばれる確率。指定すると候補と同じ長さで、合計1の確率を使います。"], ["axis / shuffle", "多次元入力で選ぶ軸と、非復元抽出で順序を混ぜるかの設定です。"]],
  "選んだ値または配列です。戻り値は候補の添字ではなく、配列に入っている候補そのものです。",
  ["replace=False で候補数を超える個数を求めるとエラーです。", "同じ値が別々の位置に複数ある場合、replace=False でも同じ値が結果に現れることがあります。"],
  "import numpy as np\nrng = np.random.default_rng(5)\na = rng.choice(['A', 'B', 'C'], size=3, replace=False)\nprint(sorted(a.tolist()))", "['A', 'B', 'C']。3候補から3個を重複なしで選んでいます。");

addBeginnerNumericGuide(["numpy.linalg.norm"],
  "値の集まりの大きさを1つの数などにまとめます。例えば東西流速3、南北流速4なら、速さは √(3²＋4²) で5です。",
  [["x", "大きさを調べるベクトルや行列。"], ["ord", "何を大きさとするか。通常のベクトルの長さは省略時の2ノルムです。1では各成分の絶対値を足します。行列では選べる方式が違います。"], ["axis", "ベクトルとしてまとめる軸。行列のノルムでは軸の組を指定する使い方もあります。"], ["keepdims", "True なら集計した軸を長さ1で残します。"]],
  "ベクトルや行列の大きさです。複数のベクトルを指定した場合は対象ごとの大きさを配列で返します。",
  ["2次元の表をまとめて渡す場合は、行ごとの流速の大きさなのか、表全体のノルムなのかを決めます。", "成分どうしを単純に合計した値は通常の速さになりません。"],
  "import numpy as np\nuv = np.array([[3., 4.], [0., 2.]])\nprint(np.linalg.norm(uv, axis=1).tolist())", "[5.0, 2.0]");

addBeginnerNumericGuide(["numpy.linalg.lstsq"],
  "式 A @ x ≈ b に対し、誤差の二乗和が最も小さい x を求めます。全ての測定点をぴったり通る線がなくても、測定点全体に合う直線を求められます。",
  [["a", "係数を並べた行列。行が観測、列が未知数の係数です。直線なら傾きに掛ける x と、切片に掛ける1を別々の列にします。"], ["b", "右辺。測定値が並びます。"], ["rcond", "どれほど小さい特異値を0として扱うかの比率です。通常は既定を使います。"]],
  "解 x、残差の二乗和、行列のランク、特異値を順に返します。残差の配列は階数や問題の大きさによって空になります。",
  ["a に定数1の列を入れない場合、直線の切片は別に推定されません。", "再現値 a @ x を元の b と比較すると、どの測定でずれが大きいかも確認できます。"],
  "import numpy as np\nx = np.array([0., 1., 2.])\ny = np.array([1., 3., 5.])\na = np.column_stack([x, np.ones_like(x)])\ncoef, residuals, rank, singular = np.linalg.lstsq(a, y, rcond=None)\nprint(coef.round(2).tolist(), rank)", "[2.0, 1.0] 2。直線は y = 2x + 1 です。");

addBeginnerNumericGuide(["numpy.fft.rfft"],
  "一定間隔の実数データを、周波数ごとの複素数の係数へ変換します。繰り返している信号の周期を探せます。",
  [["a", "実数の測定値。通常は同じ時間間隔で並んでいる値を使います。"], ["n", "変換に使う長さ。変更すると必要に応じて切り詰めるかゼロを追加します。"], ["axis", "時間など、変換する方向の軸。既定は最後の軸です。"], ["norm / out", "係数の大きさの正規化と、対応版での書き込み先の指定です。"]],
  "0以上の周波数に対応する複素数配列です。元の長さが n の場合、対象軸の長さは n // 2 + 1 になります。",
  ["係数の添字をヘルツへ換算するには rfftfreq に同じ n と測定間隔を渡します。", "絶対値には使用した点数や正規化が関係します。絶対値を測定信号の振幅そのものとして読む前に、換算方法を決めます。"],
  "import numpy as np\nx = np.arange(8)\ny = np.cos(2 * np.pi * x / 4)\nspectrum = np.fft.rfft(y)\nfreq = np.fft.rfftfreq(y.size, d=1)\nprint(spectrum.shape, freq[np.argmax(np.abs(spectrum))])", "(5,) 0.25。1秒間隔とすると、ピークは4秒周期です。");

addBeginnerNumericGuide(["matplotlib.pyplot.figure"],
  "図全体を入れる Figure を用意します。1つの Figure に複数の描画領域を配置したり、画像ファイルとして保存したりできます。",
  [["num", "図を識別する番号や名前。既存の番号を渡すとその図を使います。"], ["figsize / dpi", "図の幅と高さをインチで指定し、dpi で1インチあたりの画素数を決めます。"], ["facecolor / edgecolor / frameon", "図全体の背景・枠の色と、パッチを描くかの設定です。"], ["clear / layout", "既存の図を空にするか、各領域の間隔などをどう調整するか。layout='constrained' は対応版で使えます。"]],
  "図全体を表す Figure です。軸が必要なら add_subplot() で作ります。",
  ["fig は図全体、ax は図の中の座標を持つ領域です。figsize は軸の座標範囲ではありません。", "一度に両方を作るなら fig, ax = plt.subplots() が便利です。"],
  "import matplotlib.pyplot as plt\nfig = plt.figure(figsize=(4, 3), dpi=100)\nax = fig.add_subplot()\nax.plot([1, 2, 3])\nprint(fig.get_size_inches().tolist(), len(fig.axes))", "[4.0, 3.0] 1。Figure に1つの Axes が入り、線が描かれます。");

addBeginnerNumericGuide(["matplotlib.pyplot.imshow", "matplotlib.axes.Axes.imshow"],
  "2次元の表を色付きの画像として描きます。行と列の組にある値を、四角い画素の色へ対応させます。",
  [["X", "形 (行, 列) の数値配列、または形 (行, 列, 3) / (行, 列, 4) のRGB / RGBA画像。"], ["cmap / norm / vmin / vmax", "数値配列用の色の並び、値から色への変換、色に使う上下限。"], ["origin / extent", "第1行を上または下のどちらへ置くか、画像全体に対応する座標範囲 (左, 右, 下, 上)。"], ["interpolation / aspect", "画素間を補間する方法と、縦横の座標単位の比です。'nearest' は元の画素を明瞭に見せます。"], ["alpha", "透明度。0で透明、1で不透明です。"]],
  "AxesImage オブジェクトです。これを fig.colorbar(image, ax=ax) に渡すと色と数値の対応を示せます。",
  ["既定では行番号0が上側です。z の昇順がデータ表の先頭行から始まる場合は origin='lower' など座標との対応を確認します。", "最小と最大が自動で決まると別々の図で同じ色の値が変わり得ます。比較時は vmin・vmax や norm をそろえます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nimage = ax.imshow([[2, 4], [6, 8]], origin='lower', vmin=0, vmax=10, interpolation='nearest')\nfig.colorbar(image, ax=ax)\nprint(image.origin, image.get_clim())", "lower (0.0, 10.0)。値2は左下寄りに描かれます。");

addBeginnerNumericGuide(["matplotlib.pyplot.pcolormesh", "matplotlib.axes.Axes.pcolormesh"],
  "格子の各区画を値に応じた色で塗ります。画素を同じ大きさに並べる画像と違って、格子が狭い場所や広い場所を座標で示せます。",
  [["X / Y / C", "横・縦の座標と塗る値。shading='flat' では各区画の境界を座標に渡し、座標は各方向で値より1個多くします。"], ["shading", "'flat' は区画の境界を使い、'nearest' は中心座標の近くに色を配置します。既定の 'auto' は形から選びます。"], ["cmap / norm / vmin / vmax", "数値を何色へ割り当てるかの指定です。"], ["edgecolors / rasterized", "区画の縁の見た目や、ベクター形式で保存する際に格子部分を画像化する設定です。"]],
  "QuadMesh オブジェクトです。色の凡例が必要なら Figure の colorbar へ渡します。",
  ["値の shape (行, 列) と、座標の縦・横の対応を確認します。C[0, 1] は第1行の第2列の値です。", "座標が一様間隔という前提が合わない場面で、各区画の実際の境界を与えると幅の違いも表せます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nmesh = ax.pcolormesh([0, 1, 4], [0, 2, 3], [[10, 20], [30, 40]], shading='flat')\nfig.colorbar(mesh, ax=ax)\nprint(type(mesh).__name__)", "QuadMesh。区画の幅は左が1、右が3です。");

addBeginnerNumericGuide(["matplotlib.pyplot.colorbar"],
  "描画中の色が、どの値を示すかを読める目盛りを加えます。地図や断面図を見て数値を判断するための凡例です。",
  [["mappable", "imshow や pcolormesh などが返した描画オブジェクト。どの図の色を説明するか指定します。"], ["ax / cax", "目盛りを置くために使う元の軸、または目盛り専用に用意した軸。"], ["location / orientation", "目盛りの場所や向き。指定するときは縦横の指定と位置を矛盾させないようにします。"], ["ticks / format / label", "位置ごとの目盛り、ラベルの表示形式、単位を含む見出しです。"], ["shrink / pad / extend", "大きさ、図との間隔、範囲外を示す端の印です。"]],
  "Colorbar オブジェクトを返し、Figure に目盛りを追加します。",
  ["比較用の図では、色の範囲を描画オブジェクト側でそろえます。colorbar に目盛りを付けるだけでは範囲はそろいません。", "複数の図がある場合は、対象の mappable と ax を両方明示すると、どの図の色なのかが明確です。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nimage = ax.imshow([[0, 5], [10, 15]], vmin=0, vmax=20)\nbar = plt.colorbar(image, ax=ax, ticks=[0, 10, 20], label='Temperature (C)')\nprint(bar.get_ticks().tolist())", "[0, 10, 20]。温度の単位をつけた目盛りが描かれます。");

addBeginnerNumericGuide(["matplotlib.pyplot.savefig"],
  "現在の図を画像などのファイルとして保存します。結果を画面で見るだけでなく、報告書や後日の確認に使いたい場合に実行します。",
  [["fname", "保存先の名前や書き込み可能な対象。拡張子は .png、.svg、.pdf などです。"], ["format", "出力形式。省略時はファイル名の拡張子などから判断します。ファイルの名前と形式指定を合わせます。"], ["dpi", "ラスタ画像の解像度。高くすると画素数とファイルサイズが増えます。"], ["bbox_inches / pad_inches", "保存する範囲と余白。'tight' は表示物に合わせて範囲を詰めます。"], ["transparent / facecolor / metadata", "背景の透明化や色、形式が対応する付加情報です。"]],
  "ファイルを書き出し、戻り値は None です。",
  ["複数の図を扱う場合は fig.savefig(...) と書くと、保存したい図を明示できます。", "背景を透明にした画像を別の資料に貼ると、読みやすさが資料の背景色に左右されます。保存後は開き直して確認します。"],
  "from io import BytesIO\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 1], [1, 2])\nbuffer = BytesIO()\nresult = plt.savefig(buffer, format='png', dpi=80)\nprint(result is None, buffer.getvalue().startswith(b'\\x89PNG'))", "True True。PNGのデータができています。");

addBeginnerNumericGuide(["matplotlib.pyplot.hist", "matplotlib.axes.Axes.hist"],
  "測定値を幅のある区間へ振り分け、各区間に入る件数などを棒の高さで示します。数値の分布や偏りを見るときに使います。",
  [["x", "分類する測定値の並び。複数系列も指定できます。"], ["bins", "区間数、または区間の端を並べたもの。例えば [0, 10, 20] なら2区間です。"], ["range", "区間を自動で作るときの範囲。"], ["density / weights", "全体の面積を1にする指定と、各測定の件数への寄与を変える重みです。"], ["cumulative / histtype / orientation", "累積件数にするか、棒や階段などの表現、縦横の向きを指定します。"]],
  "各区間の件数など、区間の端、描いた棒などを順に返します。",
  ["棒の高さを件数として読むには density を省略します。density=True では、区間の幅を掛けた面積の合計が1です。", "通常の区間は左端を含んで右端を含みません。最後の区間だけ右端も含みます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\ncounts, edges, patches = ax.hist([1, 2, 11, 20], bins=[0, 10, 20])\nprint(counts.tolist(), edges.tolist())", "[2.0, 2.0] [0.0, 10.0, 20.0]。20は最後の棒へ入ります。");

addBeginnerNumericGuide(["matplotlib.pyplot.bar", "matplotlib.axes.Axes.bar"],
  "分類ごとの値を棒で比較します。例えば観測地点ごとの平均水温を、地点名を横に並べて見せられます。",
  [["x / height", "各棒の場所と高さ。x には文字列の分類名も使えます。"], ["width / bottom", "棒の幅と、棒が始まる高さ。bottom を使うと棒を上下に積めます。"], ["align", "指定した横の位置を棒の中央にするか、左端にするかの指定。"], ["color / label / yerr", "棒の色、凡例に出す名前、上下方向の誤差幅。"]],
  "棒をまとめた BarContainer を返します。その中の patches が各棒です。",
  ["棒の高さと棒の面積を混同しないようにします。同じ幅で比較すると値の差を読みやすくできます。", "x の分類名を重複させると、同じ位置に棒が重なります。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nbars = ax.bar(['A', 'B'], [18, 21], color=['navy', 'teal'])\nprint([int(bar.get_height()) for bar in bars.patches])", "[18, 21]。地点ごとに1本ずつ棒ができます。");

addBeginnerNumericGuide(["matplotlib.pyplot.errorbar", "matplotlib.axes.Axes.errorbar"],
  "観測値の点や線に、測定の不確かさなどを表す棒を重ねます。平均値だけでなく、どれほどの幅を伴う値か見せられます。",
  [["x / y", "点の横座標と縦座標。"], ["xerr / yerr", "各点から左右・上下へ伸ばす誤差の大きさ。一定の値、点ごとの値、または下側・上側を分けた (2, N) の配列を使えます。"], ["fmt", "点と線の書式。'o' は丸印で線なし、'none' は誤差棒のみです。"], ["capsize / ecolor / elinewidth", "誤差棒の端の短い線の長さ、色、太さです。"]],
  "データの線・端の線・誤差棒を含む ErrorbarContainer が返り、図にも描画されます。",
  ["誤差の引数は上下限の値ではなく、観測値からの距離です。10から下に2、上に3なら範囲は8〜13です。", "棒の意味が標準偏差、標準誤差、信頼区間のどれなのかは、自分で計算して図の説明に書きます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nplot = ax.errorbar([0, 1], [10, 12], yerr=[[2, 1], [3, 2]], fmt='o', capsize=4)\nprint(type(plot).__name__)", "ErrorbarContainer。最初の点の誤差棒は8から13までです。");

addBeginnerNumericGuide(["matplotlib.pyplot.legend", "matplotlib.axes.Axes.legend"],
  "グラフの線や記号がどの系列を表すかを示す凡例を表示します。各系列を描くときに label を指定し、最後に legend() を呼びます。",
  [["handles / labels", "凡例に入れる描画オブジェクトと表示文字。明示すると順番などを調整できます。"], ["loc", "凡例を置く位置。'upper left' などで指定できます。"], ["ncols / title / frameon", "列数、凡例の見出し、枠を表示するかの設定です。"], ["bbox_to_anchor", "凡例の基準位置を細かく調整する座標。一般に loc と組み合わせます。"]],
  "Legend オブジェクトです。既に描いたデータの数値は変えません。",
  ["label を与えただけでは凡例はまだ表示されません。系列を描き終えた後に legend() を呼びます。", "アンダースコアで始まるラベルは、通常の自動凡例から除外されます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], label='A')\nax.plot([2, 1], label='B')\nlegend = ax.legend(loc='upper left')\nprint([text.get_text() for text in legend.get_texts()])", "['A', 'B']");

addBeginnerNumericGuide(["matplotlib.pyplot.xlabel", "matplotlib.axes.Axes.set_xlabel"],
  "横軸が何を表すかを書きます。時間の軸なら「時刻」だけでなく、秒または時間のような単位まで示せます。",
  [["xlabel", "図に表示する文字列。"], ["labelpad", "ラベルと軸の間の余白。単位はポイントです。"], ["loc", "ラベルの置き方。'left'、'center'、'right' などです。"], ["**kwargs", "fontsize など文字の見た目を指定します。"]],
  "軸ラベルの Text を返します。横座標や測定値は変えません。",
  ["対象の軸が複数ある場合は ax.set_xlabel(...) と書くと指定を誤りにくくなります。", "図の右端の座標を変更したいときは、軸の名前ではなく xlim の設定を使います。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 60], [10, 15])\nlabel = ax.set_xlabel('Time (s)')\nprint(label.get_text())", "Time (s)");

addBeginnerNumericGuide(["matplotlib.pyplot.ylabel", "matplotlib.axes.Axes.set_ylabel"],
  "縦軸が何を表すかを書きます。たとえば水温を摂氏で描くなら、名前と単位をいっしょに表示します。",
  [["ylabel", "図に表示する文字列。"], ["labelpad", "ラベルと軸との距離です。"], ["loc", "ラベルを軸に沿って低い側、中央、高い側などへ寄せます。"], ["**kwargs", "fontsize、rotation など文字の表示に関する設定です。"]],
  "軸ラベルの Text を返します。元の配列の単位を変換する操作ではありません。",
  ["データがケルビンならラベルだけを摂氏に変えることはできません。数値の変換を先に行います。", "色で示した値の単位は、縦方向の座標の単位と区別し、カラーバーに書きます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 60], [10, 15])\nax.set_ylabel('Temperature (C)')\nprint(ax.get_ylabel())", "Temperature (C)");

addBeginnerNumericGuide(["matplotlib.pyplot.xlim", "matplotlib.axes.Axes.set_xlim"],
  "横軸に表示する座標の下限・上限を決めます。特定の時間範囲を拡大したり、複数の図を同じ範囲で比べたりできます。",
  [["left / right", "左端と右端の座標。タプル (左端, 右端) でまとめて指定できる形もあります。"], ["emit / auto", "Axes.set_xlim で変更イベントを送るか、自動調整を有効にするかを指定します。"]],
  "設定された両端の値を組で返します。元の座標やデータを削除することはありません。",
  ["left より right が小さい指定も可能で、その場合は軸の向きが反転します。", "表示範囲外の点を集計からも除きたい場合は、配列側で条件を作って抽出します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 10, 20], [2, 4, 5])\nprint(ax.set_xlim(0, 12))", "(0.0, 12.0)。横座標20の点は表示範囲の外です。");

addBeginnerNumericGuide(["matplotlib.pyplot.ylim", "matplotlib.axes.Axes.set_ylim"],
  "縦軸の見える座標範囲を指定します。深さを下向きに増やす表示や、図どうしで気温の幅をそろえる用途があります。",
  [["bottom / top", "図の下端と上端に置く座標。"], ["emit / auto", "Axes.set_ylim で変更イベントを送るか、自動調整を有効にするかを指定します。"]],
  "縦軸の両端の値をタプルとして返します。",
  ["set_ylim(100, 0) とすれば、縦値100が下、0が上に来ます。水面から測った正の深さを表示する例です。", "深さと値のどちらを縦座標に渡しているか確認してから範囲を設定します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([22, 18, 12], [0, 50, 100])\nprint(ax.set_ylim(100, 0))", "(100.0, 0.0)。深さ0が上になります。");

addBeginnerNumericGuide(["matplotlib.pyplot.grid", "matplotlib.axes.Axes.grid"],
  "目盛りに合わせて図の内側に線を引きます。棒や点がどの高さ・時刻に近いかを読み取りやすくします。",
  [["visible", "True で表示、False で非表示。指定がない場合は他の引数の有無で動きが変わるため、明示すると意図が伝わります。"], ["which", "'major' は主目盛り、'minor' は補助目盛り、'both' は両方です。"], ["axis", "'x'、'y'、'both' で、どの目盛りに合わせるか指定します。"], ["color / linestyle / alpha", "線の色、線種、透明度。"]],
  "軸の表示状態を変えます。戻り値は None です。",
  ["axis='y' は縦軸の目盛り位置を基準に、横向きの線を描きます。", "背景の線が濃すぎるとデータが読みにくくなります。alpha などで控えめにできます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(['A', 'B'], [2, 5])\nprint(ax.grid(True, axis='y', linestyle=':', alpha=0.4))", "None。縦軸の目盛りに対応する点線が見えます。");

addBeginnerNumericGuide(["matplotlib.pyplot.annotate", "matplotlib.axes.Axes.annotate"],
  "図の特定の点に説明の文字を置きます。点と文字の場所を分け、必要に応じて矢印で結びます。",
  [["text", "表示する説明文。"], ["xy", "説明する点の座標。"], ["xytext", "文字を置く座標。省略すると通常は点と同じ場所です。"], ["xycoords / textcoords", "点や文字をどの種類の座標で指定するか。'data' なら目盛りと同じ単位です。'offset points' なら xy からのずれです。"], ["arrowprops", "矢印の見た目を指定する辞書です。"]],
  "注釈を表す Annotation オブジェクトです。",
  ["xy をデータ座標にして xytext を 'offset points' で指定すると、軸の拡大縮小後も文字が点から少し離れて表示されます。", "座標を選ぶときは横が先、縦が後です。入力が行列の添字なら順序と単位を確認します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [2, 5, 1])\ntext = ax.annotate('Peak', xy=(1, 5), xytext=(12, -16), textcoords='offset points', arrowprops={'arrowstyle': '->'})\nprint(text.get_text(), text.xy)", "Peak (1, 5)。最大の点へ矢印が引かれます。");

addBeginnerNumericGuide(["imageio.v2.imread", "imageio.v2.imwrite"],
  "画像ファイルと配列を相互に変換します。画像の色を調べるには imread、数値から画像を作るには imwrite を使います。",
  [["uri", "画像を読む場所または書く場所。パスは通常、拡張子で形式を推定します。"], ["im", "imwrite で保存する配列。RGBの例では shape は (高さ, 幅, 3)、dtype は uint8 です。"], ["format / **kwargs", "使う形式、圧縮などの追加設定。使える引数や値はプラグインやファイル形式で異なります。"]],
  "imread は画素配列を返します。通常のファイルへ書く imwrite は画像ファイルを作ります。'<bytes>' を出力先にできる方式ではバイト列を得られます。",
  ["色の3要素の順序は通常 R、G、B です。uint8 の R=255 は赤を最大にする指定です。", "圧縮方式によって保存と読込みを往復したときに画素が変化します。この例の PNG は画素をそのまま保持します。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport imageio.v2 as imageio\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'pixel.png'\n    rgb = np.array([[[255, 0, 0], [0, 255, 0]]], dtype=np.uint8)\n    imageio.imwrite(path, rgb)\n    loaded = imageio.imread(path)\n    print(loaded.shape, loaded[0, 1].tolist())", "(1, 2, 3) [0, 255, 0]。2番目の画素は緑です。");

addBeginnerNumericGuide(["imageio.v2.mimread", "imageio.v2.mimwrite"],
  "GIFなどのファイルに、複数の画像をフレームとして読み書きします。時間変化の図を連続表示する場合に使えます。",
  [["uri", "読むファイル、または書き出すファイルのパスなど。"], ["ims", "mimwrite で書き出すときの画像の並び。GIFなら各フレームの形と型をそろえます。"], ["format / **kwargs", "プラグインと形式ごとの設定です。Pillow の GIF では duration は1枚あたりのミリ秒、loop=0 は繰り返し続ける指定です。"], ["memtest", "mimread で画像をまとめて読む際、メモリ使用量の上限を設定します。"]],
  "mimread はフレームの配列を並べたリストを返します。mimwrite は指定先へ複数フレームを書き込みます。",
  ["フレームが多い場合は全画像を保持せず、get_reader や get_writer で一枚ずつ扱えます。", "同じ画像を連続で書くと、プラグインがまとめて保存することがあります。保存後のフレーム数は実際に確認します。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport imageio.v2 as imageio\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'series.gif'\n    dark = np.zeros((3, 4, 3), dtype=np.uint8)\n    light = np.full((3, 4, 3), 255, dtype=np.uint8)\n    imageio.mimwrite(path, [dark, light], format='pillow', duration=120, loop=0)\n    frames = imageio.mimread(path, format='pillow')\n    print(len(frames), int(frames[1].max()))", "2 255。黒と白の2枚を読み戻します。");

addBeginnerNumericGuide(["imageio.v2.get_reader", "imageio.core.format.Format.Reader"],
  "連続画像などの入力を開き、必要なフレームを1つずつ読める reader を準備します。長い動画などを一度に配列へ展開せずに扱えます。",
  [["uri", "読み込むファイルのパスなど。"], ["format", "使用するプラグイン。省略時は拡張子などを使って推定できる場合があります。"], ["mode / **kwargs", "画像・系列・ボリュームの区別や、形式ごとの読み込み設定です。対応内容はプラグインにより異なります。"]],
  "reader オブジェクトです。for frame in reader で一枚ずつ受け取ったり、対応する場合は reader.get_data(index) で番号を指定したりできます。",
  ["with で開くと、処理を終えたときにファイルを閉じられます。", "プラグインによってフレーム数が事前に分からない場合があります。順番に全部確認する場合は、件数を自分で数えます。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport imageio.v2 as imageio\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'first.png'\n    imageio.imwrite(path, np.full((2, 3, 3), 7, dtype=np.uint8))\n    with imageio.get_reader(path) as reader:\n        frame = reader.get_data(0)\n        print(frame.shape, frame[0, 0].tolist())", "(2, 3, 3) [7, 7, 7]。0は先頭のフレーム番号です。");

addBeginnerNumericGuide(["numpy.ma.masked_invalid"],
  "NaN と正負の無限大に目印を付け、集計などで有効な数値だけを使えるようにします。値を格子の位置から取り除かずに等値線を描く場合にも使えます。",
  [["a", "測定値などの入力。既にマスクを持つ入力では今回の目印と合わせます。"], ["copy", "既定は True です。False を使うと可能な場合に元データの領域を共有します。"]],
  "MaskedArray です。shape は元の配列と同じです。mask の True は、その位置を隠すという意味です。",
  ["np.isfinite(a) では True が有効な位置です。mask では True が除外される位置なので、意味が反対です。", "元の値を0に変える処理とは違います。塗り分けに渡す前に a.count() で有効数を確認できます。"],
  "import numpy as np\nvalues = np.array([[12., np.nan], [np.inf, 20.]])\nclean = np.ma.masked_invalid(values)\nprint(clean.shape, clean.mask.tolist())\nprint(clean.count(), clean.mean())", "(2, 2) [[False, True], [True, False]]。有効数は2、平均は16.0です。");

addBeginnerNumericGuide(["numpy.geomspace"],
  "隣り合う値の比が一定になる数列を作ります。対数の色分けに入れる境界値や、範囲が広い量を測る間隔を作れます。",
  [["start / stop", "始点と終点の値そのもの。1から1000の3桁分を刻むなら 1 と 1000 を渡します。"], ["num", "点の数。正の整数で指定します。既定は50です。"], ["endpoint", "False にすると最後の値を含めません。"], ["dtype / axis", "結果の型と、始点や終点が配列の場合に点を並べる軸です。"]],
  "一定比で並ぶ NumPy の配列です。スカラーの始点と終点なら1次元になります。",
  ["対数目盛り向けの実数が必要な場合は両端を正にしてください。0を指定するとエラーです。", "np.linspace は値の差が一定です。等しい倍率ごとに境界を置くには geomspace を使います。"],
  "import numpy as np\nlevels = np.geomspace(0.01, 10, num=4)\nprint(levels.round(2).tolist())\nprint((levels[1:] / levels[:-1]).round().astype(int).tolist())", "[0.01, 0.1, 1.0, 10.0]。右隣の値は毎回10倍です。");

addBeginnerNumericGuide(["numpy.prod", "numpy.ndarray.prod"],
  "要素を順に掛け合わせます。格子の shape から、ファイルで期待する測定点の総数を計算できます。",
  [["a", "np.prod に掛ける値の並びを渡すか、配列に .prod() を呼びます。"], ["axis", "掛けて集約する軸。省略すると全要素です。"], ["dtype / out", "計算と結果の型、結果の入れ先。"], ["keepdims / initial / where", "軸を長さ1で残すか、最初に何を掛けるか、どの要素を選ぶかの設定です。"]],
  "全体の積は数値です。軸別に複数の積がある場合は配列です。選ぶ要素がない場合の積は、初期値を指定しなければ1です。",
  ["np.prod([2, 3, 4]) は24です。合計を求めたい場合は sum を使います。", "NumPy の固定幅整数では十分な型を選ばないと積が収まらないことがあります。"],
  "import numpy as np\nshape = (2, 3, 4)\nprint(np.prod(shape))\nrows = np.array([[2, 3], [4, 5]])\nprint(rows.prod(axis=1).tolist())", "24。行ごとの積は [6, 20] です。");

addBeginnerNumericGuide(["numpy.all", "numpy.ndarray.all"],
  "入力の真偽値を見て、確認対象がすべて True か判定します。読み込んだ全時刻で測定が有効かを検査する場合に使えます。",
  [["a", "np.all(a) の対象。または a.all() の a に判定したい配列を置きます。"], ["axis", "判定をまとめる軸。None なら入力全体をまとめます。"], ["out / keepdims / where", "出力先、対象軸を長さ1で残す設定、判定に含める要素の条件指定です。"]],
  "全体を確認すると真偽値です。軸を指定して判定が複数ある場合は真偽配列です。",
  ["生の測定値をそのまま渡すと、0でない数値の多くは True になります。すべて有限かなら np.all(np.isfinite(a)) と書きます。", "対象が空のときは False の要素がないため True になります。件数が必要な場合は size なども確認します。"],
  "import numpy as np\nvalid = np.isfinite([[21., 22.], [19., np.nan]])\nprint(np.all(valid), valid.all(axis=1).tolist())", "False [True, False]。2行目の一部は無効です。");

addBeginnerNumericGuide(["numpy.any", "numpy.ndarray.any"],
  "True が1個でも含まれるかを調べます。欠測が1件でもある行だけを調べたり、有効値がある時刻だけを選んだりできます。",
  [["a", "np.any(a) へ調べる真偽配列を渡せます。a.any() なら a を調べます。"], ["axis", "行や列などのうち、どの方向を1つにまとめるか。None は全体です。"], ["out / keepdims / where", "結果の入れ先、軸を長さ1で残すか、調べる要素を絞る条件です。"]],
  "全体判定は真偽値です。軸を指定して複数の結果が出る場合は真偽配列になります。",
  ["すべてが条件を満たすかは all で調べます。1件でも合うかを調べるときは any を選びます。", "対象が空なら True が1つもないため False です。"],
  "import numpy as np\nmissing = np.isnan([[1., np.nan], [2., 3.]])\nprint(np.any(missing), missing.any(axis=1).tolist())", "True [True, False]。1行目に欠測があります。");

addBeginnerNumericGuide(["numpy.array_equal"],
  "配列どうしの形が同じで、対応するすべての要素が等しいか調べます。座標の並びがファイル間で食い違っていないか検査できます。",
  [["a1 / a2", "比較する2つの値や配列。比較は形が同じ場合に対応する位置ごとに行います。"], ["equal_nan", "True なら両方が NaN の位置を等しいとみなします。"]],
  "全体の比較結果を1つの真偽値として返します。",
  ["少しの丸め差を許す比較は allclose を使います。", "例えば [1, 2] の shape は (2,) です。[[1, 2]] の shape は (1, 2) なので、値の並びが同じに見えても array_equal は False になります。"],
  "import numpy as np\nprint(np.array_equal([1, 2], [[1, 2]]))\nvalues = [1., np.nan]\nprint(np.array_equal(values, values), np.array_equal(values, values, equal_nan=True))", "最初は False。次の行は False True です。");

addBeginnerNumericGuide(["numpy.sqrt"],
  "値を二乗する前の非負の大きさを求めます。速度の成分を二乗して足した値などから、大きさに戻すのに使えます。",
  [["x", "ルートを取る数や配列。配列なら同じ位置の値ごとに計算します。"], ["out", "結果を書き込む配列。省略時は計算結果が新しく用意されます。"], ["where", "True の位置だけ計算する条件。計算しない位置を使うなら、out を初期値で埋めて先に用意します。"], ["dtype / casting / order", "計算型、型変換の許容範囲、配列の配置などの指定です。"]],
  "数値1個なら数値、配列なら平方根の配列です。負の実数を入れた場所は通常 NaN になります。",
  ["負の入力に複素数の答えが必要なら、複素数型を入力に使います。", "x**2 + y**2 の平方根を速度の大きさとして扱う場合、両方の速度単位を一致させます。"],
  "import numpy as np\nu = np.array([3., 5.])\nv = np.array([4., 12.])\nprint(np.sqrt(u**2 + v**2).tolist())", "[5.0, 13.0]。最初の値は √(9 + 16) です。");

addBeginnerNumericGuide(["matplotlib.axes.Axes.set"],
  "軸の名前や表示範囲などをまとめて設定します。時間と水温の軸名、図の見出しを同じ場所で確認できます。",
  [["**kwargs", "プロパティ名と設定値を名前付きで渡します。例えば xlabel='Time (s)'、title='Station A'、ylim=(10, 30) です。"]],
  "設定操作の結果を順に並べたリストを返します。実用では戻り値を使わず、ax をそのまま後続の描画に使えます。",
  ["名前は xlabel、ylabel、xlim のように書き、set_xlabel のようなメソッド名は使いません。", "複数の図に必要な場合は、それぞれの ax に対して設定します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 60], [19, 22])\nax.set(xlabel='Time (s)', ylabel='Temp (C)', title='Station A', ylim=(10, 30))\nprint(ax.get_xlabel(), tuple(float(value) for value in ax.get_ylim()))", "Time (s) (10.0, 30.0)。軸の名前と範囲が設定されています。");

addBeginnerNumericGuide(["matplotlib.figure.Figure.tight_layout", "matplotlib.pyplot.tight_layout"],
  "軸ラベルや目盛りが図の端で切れたり、隣のパネルに重なったりしにくいように、描画領域を配置し直します。",
  [["pad", "図の端と描画領域のまわりの余白。フォントサイズを基準にした値です。"], ["h_pad / w_pad", "上下・左右に並ぶ軸の間の余白。省略すると pad を使います。"], ["rect", "描画領域全体を収める箱 (左, 下, 右, 上)。図全体を0〜1の範囲で表します。"]],
  "図の配置を更新し、戻り値は None です。設定した後に同じ Figure を保存できます。",
  ["タイトルや軸ラベルを書いてから呼ぶと、その時点の文字の大きさを使って配置できます。", "一部の構成では自動調整が希望どおりにならないため、保存した画像で文字の切れや重なりを確認します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(4, 3))\nax.set(xlabel='Elapsed time (seconds)', ylabel='Temperature (C)')\nresult = fig.tight_layout(pad=1.4)\nprint(result, fig.subplotpars.left > 0)", "None True。左側に軸ラベルのための余白が残ります。");

addBeginnerNumericGuide(["matplotlib.pyplot.close"],
  "pyplot が管理する図を閉じます。フレーム画像を繰り返し作るとき、使用済みの図を描画管理から外せます。",
  [["fig", "Figure、図の番号または名前。引数なしでは現在の図、'all' は開いているすべての図です。"]],
  "管理中の図を閉じ、None を返します。",
  ["保存や画素の読み出しの後で閉じます。タイムステップで繰り返す場合は処理の各回で対象の fig を明示します。", "他の関数が図を使っている場合は、'all' で閉じる範囲に注意します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nnumber = fig.number\nprint(plt.fignum_exists(number))\nplt.close(fig)\nprint(plt.fignum_exists(number))", "最初は True、閉じた後は False です。");

addBeginnerNumericGuide(["matplotlib.figure.Figure.savefig"],
  "明示した Figure をファイルへ保存します。時刻ごとに別の変数や Figure を扱うとき、保存する図を呼び出し対象で指定できます。",
  [["fname", "画像の保存先。ここにはパスまたは書き込み可能なバッファーを渡せます。"], ["format", "出力形式。ファイル名の拡張子から決められない場合は 'png' などを指定します。"], ["dpi", "画像保存時の1インチあたりの画素数です。"], ["bbox_inches / pad_inches", "保存する範囲と、'tight' で範囲を決めた場合に追加する余白の指定。"], ["transparent / facecolor / edgecolor / metadata", "背景と境界の色、透明化、形式が対応する付加情報です。"]],
  "対象の図を出力し、None を返します。",
  ["fig.savefig(...) ではドットの左側でどの Figure を保存するか指定します。", "フォルダーが存在するか確かめ、ループ保存では時刻などでファイル名を変えて上書きを防ぎます。"],
  "from io import BytesIO\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([0, 60], [20, 23])\nbuffer = BytesIO()\nprint(fig.savefig(buffer, format='png', dpi=100))\nprint(buffer.getvalue()[:4] == bytes([137, 80, 78, 71]))", "None、その次の行は True。指定した図が PNG になっています。");

addBeginnerNumericGuide(["matplotlib.figure.Figure.colorbar"],
  "明示した Figure に、色と数値を対応させるカラーバーを加えます。描画する値の単位を、座標の軸ラベルとは別に添えられます。",
  [["mappable", "塗り分けで使ったオブジェクト。例えば contourf や pcolormesh の戻り値です。"], ["ax / cax", "カラーバーのための空間を確保する元の Axes、またはカラーバーを直接入れる Axes です。"], ["location / orientation", "目盛りを置く位置と向き。右側の縦長表示などに使います。"], ["ticks / format / label", "目盛りの位置、数値の表示方法、ラベルです。"], ["extend / shrink / pad", "色の範囲外を示す印、バーの長さ、図との間隔を指定できます。"]],
  "Colorbar です。Figure にカラーバー用の軸を追加し、目盛りとラベルを設定します。",
  ["複数の Axes があるときは ax を指定し、色を説明したい描画を mappable として渡します。", "時間ごとの色を比較する場合は、各フレームで共通の範囲・色・目盛りを選びます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nmesh = ax.pcolormesh([[12, 17], [20, 26]], vmin=10, vmax=30)\nbar = fig.colorbar(mesh, ax=ax, ticks=[10, 20, 30], label='Temp (C)')\nprint(len(fig.axes), bar.get_ticks().tolist())", "2 [10, 20, 30]。データの軸にカラーバー用の軸が加わります。");

addBeginnerNumericGuide(["matplotlib.axes.Axes.set_facecolor"],
  "グラフの内側の背景色を変えます。塗り分けで有効な値を持たない区画の下に何色が見えるか調整できます。",
  [["color", "色名や16進の色文字列、RGBまたはRGBAの数値タプルです。RGBAの各値は0〜1で、末尾は透明度です。"]],
  "描画領域の背景パッチの色を変更し、戻り値は None です。",
  ["Figure 全体の背景や、数値を色へ対応させるカラーマップは別の設定です。", "画像やマスクされた部分が背景とどのように重なるかは、実際に描画した結果で確認します。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.set_facecolor((0.2, 0.4, 0.6, 1.0))\nprint(ax.get_facecolor())", "(0.2, 0.4, 0.6, 1.0)。末尾の1.0は不透明を表します。");

addBeginnerNumericGuide(["matplotlib.axes.Axes.text", "matplotlib.pyplot.text"],
  "軸の中や周辺に短い文字を置きます。各時刻の図で現在の時刻を表示したり、測定の条件を書き添えたりできます。",
  [["x / y", "文字を配置する横・縦の座標。既定では目盛りと同じデータ座標です。"], ["s", "表示する文字列。"], ["transform", "x と y の座標の種類。ax.transAxes は左下 (0, 0)、右上 (1, 1) の固定した割合です。"], ["ha / va / fontsize / color", "文字の水平・垂直のそろえ方、大きさ、色です。"], ["bbox", "文字の背景や枠に使う色などを辞書で指定できます。"]],
  "Text です。set_text(...) を呼ぶと、同じ表示オブジェクトの文字を書き換えられます。",
  ["軸が拡大されても同じ隅に残したい時刻表示には ax.transAxes が便利です。", "座標が (0.05, 0.95) なら左から5%、下から95%付近です。va='top' を合わせると文字の上端がその位置に来ます。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nlabel = ax.text(0.05, 0.95, 't = 0 s', transform=ax.transAxes, va='top')\nlabel.set_text('t = 60 s')\nprint(label.get_position(), label.get_text())", "(0.05, 0.95) t = 60 s");

addBeginnerNumericGuide(["matplotlib.axes.Axes.axhline", "matplotlib.pyplot.axhline"],
  "指定した高さに横線を引きます。値の0や、比較に使う境界を図に表示するときに使います。",
  [["y", "縦軸のデータ座標。例えば y=0 は縦座標0の高さです。"], ["xmin / xmax", "線の左右端。軸の左を0、右を1とした割合です。"], ["color / linestyle / linewidth / label", "色、線種、線幅、凡例用の名前です。"]],
  "横線を表す Line2D です。縦座標の2値が同じになるように作られます。",
  ["xmin と xmax は横軸の実測値ではありません。横方向もデータ座標にしたい場合は hlines を使います。", "線を描くだけで、観測値を閾値で抽出する処理は行いません。"],
  "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nline = ax.axhline(y=0, xmin=0.1, xmax=0.8, linestyle='--')\nprint(list(line.get_xdata()), list(line.get_ydata()))", "[0.1, 0.8] [0, 0]。軸の左から10〜80%まで、高さ0の横線です。");

addBeginnerNumericGuide(["matplotlib.cm.ScalarMappable", "matplotlib.pyplot.cm.ScalarMappable"],
  "数値を色に変換する規則をひとまとめにします。特定の描画の戻り値がなくても、共通の色の範囲を表すカラーバーを作れます。",
  [["norm", "値を色の尺度へ変換するオブジェクト。Normalize(vmin=0, vmax=100) なら0と100を色の端に割り当てます。"], ["cmap", "色の並び。'viridis' のような名前や Colormap オブジェクトを渡します。"]],
  "値から色を求められるオブジェクトです。これ自体はグラフに値を描きません。to_rgba(...) は色を求め、fig.colorbar(...) は色の説明を図へ追加します。",
  ["複数の図で共通のカラーバーを使う場合は、描画側とここで同じ norm と cmap を使います。", "色の範囲を明示しないと、データから上下限を決める場面で意図した色がそろわない場合があります。"],
  "import matplotlib.pyplot as plt\nfrom matplotlib.cm import ScalarMappable\nfrom matplotlib.colors import Normalize\nfig, ax = plt.subplots()\nmapping = ScalarMappable(norm=Normalize(vmin=0, vmax=100), cmap='viridis')\nbar = fig.colorbar(mapping, ax=ax, ticks=[0, 50, 100])\nprint(len(mapping.to_rgba(50)), bar.get_ticks().tolist())", "4 [0, 50, 100]。RGBAには色の3成分と透明度が含まれます。");

addBeginnerNumericGuide(["matplotlib.backends.backend_agg.FigureCanvasAgg.draw"],
  "現在の Figure の軸・線・文字などを実際の画素に描きます。ファイルを介さず GIF のフレームを作る場合、画素を取り出す直前に呼びます。",
  [],
  "描画結果をキャンバスに反映します。戻り値は None です。",
  ["fig.canvas が使う描画方式によって画素を読む方法は変わります。Agg を明示するには FigureCanvasAgg(fig) を作れます。", "ラベルやデータを変更した後は draw() を再度呼びます。それから画素を読み出すと新しい図になります。"],
  "from matplotlib.backends.backend_agg import FigureCanvasAgg\nfrom matplotlib.figure import Figure\nfig = Figure(figsize=(2, 1), dpi=80)\ncanvas = FigureCanvasAgg(fig)\nfig.subplots().plot([0, 1], [1, 2])\nprint(canvas.draw(), canvas.get_width_height())", "None (160, 80)。幅と高さは2×80、1×80画素です。");

addBeginnerNumericGuide(["matplotlib.backends.backend_agg.FigureCanvasAgg.buffer_rgba"],
  "描画済みの図の画素を取り出します。図を各時刻の画像として並べて GIF にしたいときに使えます。",
  [],
  "Agg の描画領域を参照する memoryview を返します。np.asarray で見た shape は (高さ, 幅, 4) で、4成分は赤、緑、青、不透明度です。",
  ["値を取り出す前に draw() を呼びます。図を変更した後は、もう一度描画します。", "次の図を描くと描画領域が再利用される場合があります。フレームの独立した RGB 配列が必要なら [:, :, :3].copy() と書きます。"],
  "from matplotlib.backends.backend_agg import FigureCanvasAgg\nfrom matplotlib.figure import Figure\nimport numpy as np\nfig = Figure(figsize=(2, 1), dpi=80)\ncanvas = FigureCanvasAgg(fig)\nfig.subplots().plot([0, 1], [1, 2])\ncanvas.draw()\nrgba = np.asarray(canvas.buffer_rgba())\nrgb = rgba[:, :, :3].copy()\nprint(rgba.shape, rgb.shape, rgb.dtype)", "(80, 160, 4) (80, 160, 3) uint8。配列の順は高さ、幅、色成分です。");

addBeginnerNumericGuide(["matplotlib.ticker.FixedLocator", "matplotlib.pyplot.FixedLocator"],
  "目盛りを置く場所を数値で固定します。カラーバーなら比較したい温度や、対数の10の整数乗だけを表示できます。",
  [["locs", "目盛りを出す座標の並びです。"], ["nbins", "省略時はすべての位置を使います。指定すると目盛り数が nbins+1 以下になるように間引くことがあります。"]],
  "位置を管理する FixedLocator です。軸なら set_major_locator に渡し、カラーバーなら ticks= で渡せます。",
  ["目盛りの位置と、その場所に表示する文字は別の設定です。文字の形式は Formatter が決めます。", "カラーバーに渡す値は色を割り当てる前の元のデータ単位で選びます。"],
  "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import FixedLocator\nfig, ax = plt.subplots()\nax.xaxis.set_major_locator(FixedLocator([0, 2, 5]))\nprint(ax.get_xticks().tolist())", "[0, 2, 5]。目盛りの間隔は一定でなくても使えます。");

addBeginnerNumericGuide(["matplotlib.ticker.LogFormatterMathtext", "matplotlib.pyplot.LogFormatterMathtext"],
  "対数目盛りの値を10の累乗など、数式の形のラベルにします。たとえば100を10の2乗として表示します。",
  [["base", "累乗を作る底。10を使う目盛りなら base=10 とします。"], ["labelOnlyBase", "True にすると整数乗の位置を中心にラベルを付けます。"], ["minor_thresholds", "表示範囲の広さに応じ、補助目盛りのラベルをどれだけ省略するかの基準です。"], ["linthresh", "対称対数で0の周囲にある線形部分のしきい値です。"]],
  "文字の書式を整える Formatter です。軸なら set_major_formatter、カラーバーなら format= に渡せます。",
  ["この設定だけでは目盛りの位置や軸の尺度は変わりません。対数軸を設定し、Locator が使う底と base をそろえます。", "通常の対数スケールは正の値を対象にします。0や負の値が必要な場合は対称対数など用途に合う尺度を選びます。"],
  "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import FixedLocator, LogFormatterMathtext\nfig, ax = plt.subplots()\nax.set_xscale('log', base=10)\nax.xaxis.set_major_locator(FixedLocator([1, 10, 100]))\nax.xaxis.set_major_formatter(LogFormatterMathtext(base=10))\nlabels = [item.get_text() for item in ax.get_xticklabels()]\nprint(len(labels), '10^{2}' in labels[-1])", "3 True。100のラベルは10の2乗を表す数式です。");

addBeginnerNumericGuide(["matplotlib.ticker.FuncFormatter", "matplotlib.pyplot.FuncFormatter"],
  "自分で書いた関数を使い、軸やカラーバーの数値を読みやすい文字へ変えます。",
  [["func", "横または縦の数値 x と位置番号 pos を受け取り、文字列を返す関数です。pos を使わなくても2引数を受け取れる形にします。"]],
  "各目盛りに対して指定関数で表示文字列を作る Formatter です。",
  ["表示文字を変えてもデータや目盛りの座標は変わりません。図で単位を変えるときは、その変更がラベルと一致するようにします。", "目盛り位置は FixedLocator などで決めます。ここでは文字を作る処理だけを担当します。"],
  "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import FixedLocator, FuncFormatter\nfig, ax = plt.subplots()\nax.xaxis.set_major_locator(FixedLocator([0, 60, 120]))\nax.xaxis.set_major_formatter(FuncFormatter(lambda x, pos: f'{x / 60:.0f} min'))\nprint([label.get_text() for label in ax.get_xticklabels()])", "['0 min', '1 min', '2 min']。座標の秒を表示時だけ分にしています。");

addBeginnerNumericGuide(["imageio.core.format.Format.Writer.append_data", "imageio.core.Format.Writer.append_data"],
  "開いている ImageIO の writer に、画像を1枚追加します。時刻ごとに断面の図を作り、その場で GIF へ順番に書き込めます。",
  [["im", "これから追加する画素配列です。RGB画像の shape は (高さ, 幅, 3)、一般的な GIF 出力では uint8 の0〜255を使用します。"], ["meta", "形式が対応する場合のフレーム固有の追加情報を辞書で渡します。"]],
  "画像を渡す操作で、通常の戻り値は None です。writer を閉じることで、画像ファイルの書き出しが完了します。",
  ["for ループで書き出す場合は同じ writer に繰り返し追加します。with imageio.get_writer(...) を使うと最後に閉じられます。", "画素配列の高さ、幅、色の成分数をできるだけそろえます。保存後は画像が想定した順と件数になっているかを読み戻して確認できます。"],
  "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport imageio.v2 as imageio\nimport numpy as np\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'two.gif'\n    with imageio.get_writer(path, mode='I') as writer:\n        for level in [0, 255]:\n            writer.append_data(np.full((3, 3, 3), level, dtype=np.uint8))\n    frames = imageio.mimread(path)\n    print(len(frames), [int(frame.max()) for frame in frames])", "2 [0, 255]。暗いフレーム、明るいフレームの順です。");
