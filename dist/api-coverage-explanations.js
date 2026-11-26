const coverageNpzExample = "import numpy as np を先に書きます。np.savez('grid.npz', x=[10, 20], z=[-3, -1]) で x と z を保存し、data = np.load('grid.npz') で開いた例を使います。";
const coverageMaskExample = "a = np.ma.array([2, 99, 6], mask=[False, True, False], fill_value=-9) とします。真ん中の99には、計算から外す印が付いています。";
const coverageRecordExample = "rows = np.rec.fromarrays([['海', '湾'], [7, 12]], names=['place', 'depth']) とします。地点名の列 place と水深の列 depth を作っています。";
const coverageMaskClass = {
  purpose: "一つ一つの値に「その値を計算に使うか」を示す印を付けたNumPy配列です。MaskedArray と masked_array は、NumPyに用意されている同じクラスの名前です。np.ma.array(...) もこの種類の配列を作ります。",
  setup: coverageMaskExample,
  inputs: [
    ["data", "元の値を並べた配列やリストです。例は [2, 99, 6] です。"],
    ["mask", "位置ごとの印です。例の [False, True, False] では、2番目だけを計算から外します。"],
    ["fill_value", "印がある位置を普通の配列に書き出すとき、データの代わりに使う値です。"]
  ],
  result: "a.tolist() は [2, None, 6]。None はこのメソッドの出力で、元のデータ a.data.tolist() には [2, 99, 6] が残ります。a.mean() は両端だけで (2 + 6) / 2 = 4.0 を求めます。"
};
const coverageMaskedArrayMembers = {
  mask: {
    purpose: "値を計算に使わない場所に付いた印を読み取ります。True はその場所の値を外す印です。",
    setup: coverageMaskExample,
    result: "a.mask.tolist() は [False, True, False] です。印の配列を持たない a.mask は False のことがあります。常に元の配列と同じ形の真偽値配列を得たいときは np.ma.getmaskarray(a) を使います。"
  },
  data: {
    purpose: "印を付ける前からその位置にある数を読みます。返る配列は元のデータを共有します。",
    setup: coverageMaskExample,
    result: "a.data.tolist() は [2, 99, 6] です。a.data[1] = 100 と書くと元の数も変わりますが、その位置の印は残るため a.tolist() は [2, None, 6] のままです。"
  },
  fill_value: {
    purpose: "印がある位置を普通の配列へ変換するとき、代わりに入れる既定の値です。属性なので丸括弧は付けません。",
    setup: coverageMaskExample,
    result: "a.fill_value は -9 です。a.filled().tolist() は [2, -9, 6]。a.fill_value = -8 とすると、次に a.filled() で使う置き換えの値が -8 になります。"
  },
  filled: {
    purpose: "印のある位置を指定した数で置き換え、普通のNumPy配列を返します。印がない位置には元の数が入ります。",
    setup: coverageMaskExample,
    inputs: [["fill_value", "入れ替えに使う値です。括弧を空にすると a.fill_value の値を使います。"]],
    result: "a.filled().tolist() は [2, -9, 6]、a.filled(-1).tolist() は [2, -1, 6] です。どちらの呼び出しの後も元の a.tolist() は [2, None, 6] です。"
  },
  fill: {
    purpose: "一つの数で元の配列のデータをすべて上書きする操作です。各位置にある印はそのままです。",
    setup: coverageMaskExample,
    inputs: [["value", "すべての位置に書き込む一つの値です。5 を渡すと元の数をすべて5にします。"]],
    result: "a.fill(5) の戻り値は None。a.data.tolist() は [5, 5, 5]、印を含めて a.tolist() を見ると [5, None, 5] です。欠測箇所だけに補う値を入れた普通の配列が必要なら、同じ名前によく似た a.filled(5) を使います。"
  },
  hardmask: {
    purpose: "印がある場所へ値を代入したとき、その印を残す設定になっているかを確認します。",
    setup: coverageMaskExample,
    result: "a.harden_mask() の後では a.hardmask は True です。a[1] = 7 と書いても a.tolist() は [2, None, 6] です。a.soften_mask() の後で同じ位置へ7を代入すると [2, 7, 6] になります。"
  },
  harden_mask: {
    purpose: "印の付いた位置に普通の数を代入しても、その印と元の数を保持する設定に切り替えます。",
    setup: coverageMaskExample,
    result: "a.harden_mask() の後、a.hardmask は True です。a[1] = 7 を試しても、a.data.tolist() は [2, 99, 6]、a.mask.tolist() は [False, True, False] のままです。"
  },
  soften_mask: {
    purpose: "印の付いた位置に普通の数を代入すると、値を書き込み、その位置の印を外す設定に切り替えます。",
    setup: coverageMaskExample,
    result: "a.soften_mask() の後、a.hardmask は False です。a[1] = 7 を実行すると、a.tolist() は [2, 7, 6] になります。"
  },
  astype: {
    purpose: "値の格納形式を指定した型へ変えます。既定では元の配列を保ち、欠測の印が引き継がれた配列を返します。",
    setup: coverageMaskExample,
    inputs: [["dtype", "変換先の型です。'float64' なら、今回の整数を小数も扱う型へ変換します。"]],
    result: "a.astype('float64').tolist() は [2.0, None, 6.0] です。印のない位置の整数2と6は 2.0 と6.0へ変わり、真ん中の欠測の印は残ります。"
  },
  compressed: {
    purpose: "マスクという印が付いた位置を外して、残りの値だけを一列に並べた新しい配列を作ります。",
    result: "a = np.ma.array([[1, 99], [7, 4]], mask=[[False, True], [False, False]]) なら、a.compressed().tolist() は [1, 7, 4] です。もとの2行2列の位置は結果には残りません。"
  }
};

const coverageApiExplanations = {
  "numpy.ma.MaskedArray": coverageMaskClass,
  "numpy.ma.masked_array": coverageMaskClass,
  ...Object.fromEntries(["numpy.ma.MaskedArray", "numpy.ma.masked_array"].flatMap(owner =>
    Object.entries(coverageMaskedArrayMembers).map(([member, explanation]) => [owner + "." + member, explanation]))),
  "numpy.lib.npyio.NpzFile": {
    purpose: "一つの .npz ファイルの中に名前を付けて保存した配列を、名前ごとに読み出せる値です。普段は np.load('grid.npz') の戻り値として受け取ります。読み出す配列は、その名前を角括弧に入れたときに中から取り出されます。",
    setup: coverageNpzExample,
    inputs: [
      ["fid", "NpzFile を直接作る場合に、バイナリ読み取り用に開いた .npz ファイルを渡します。通常は np.load にファイル名を渡すだけで使えます。"],
      ["own_fid", "True を渡して直接作ると、NpzFile を閉じたときに、渡したファイルも一緒に閉じます。"],
      ["allow_pickle", "False は既定値です。水深など数字の配列を読む例では、このままで読み取れます。"],
      ["max_header_size", "各配列の型や形を書く先頭情報について、読み取る長さの上限です。小さな数値配列なら既定値の 10000 を使います。"]
    ],
    result: "data.files は ['x', 'z'] です。data['z'] の z は名前なので、整数 -3 と -1 が入った配列を取り出します。with np.load('grid.npz') as data: と書くと、字下げを戻したときに入れ物が閉じます。"
  },
  "numpy.lib.npyio.NpzFile.keys": {
    purpose: "保存した配列の名前を、一つずつ取り出せる値として返します。メソッドの括弧には何も渡しません。",
    setup: coverageNpzExample,
    result: "list(data.keys()) は ['x', 'z'] です。名前だけを参照する操作なので、x や z の配列の中身は読み出しません。"
  },
  "numpy.lib.npyio.NpzFile.items": {
    purpose: "保存した配列の名前と配列本体が組になっている値を、順番に取り出せるようにします。メソッドの括弧には何も渡しません。",
    setup: coverageNpzExample,
    result: "for name, values in data.items(): では最初に name が 'x'、values が [10, 20] の配列です。次は 'z' と [-3, -1] の配列です。各組を取り出すたびに、その名前の配列を読みます。"
  },
  "numpy.lib.npyio.NpzFile.values": {
    purpose: "保存した配列の本体を、一つずつ取り出せるようにします。メソッドの括弧には何も渡しません。",
    setup: coverageNpzExample,
    result: "[values.tolist() for values in data.values()] は [[10, 20], [-3, -1]] です。x と z という名前は、この結果には入りません。"
  },
  "numpy.lib.npyio.NpzFile.get": {
    purpose: "第1引数の名前で配列を探します。名前があると配列を読み、ないときは第2引数の値を返します。",
    setup: coverageNpzExample,
    inputs: [
      ["key", "探す名前の文字列です。'x' を渡すと x として保存した配列を探します。"],
      ["default", "見つからないときだけ返す値です。省略すると None を返します。"]
    ],
    result: "data.get('x') は [10, 20] の配列、data.get('y') は None、data.get('y', '見つからない') は文字列 '見つからない' です。"
  },
  "numpy.lib.npyio.NpzFile.close": {
    purpose: "ドットの左の NpzFile を閉じます。括弧には何も渡しません。with の本体を抜けると、この片付けが自動で行われます。",
    setup: coverageNpzExample,
    result: "x = data['x'] の後で data.close() を呼ぶと、閉じた data から新たに配列を読めなくなります。先に取り出した x はその後も使え、x.tolist() は [10, 20] です。"
  },
  "numpy.lib.npyio.NpzFile.files": {
    purpose: "保存した配列の名前が入ったリストです。属性なので、名前の後ろに丸括弧を付けずに読みます。",
    setup: coverageNpzExample,
    result: "data.files は ['x', 'z'] です。ファイル内部の名前が x.npy と z.npy でも、このリストでは拡張子を除いた名前を使えます。"
  },
  "numpy.lib.npyio.NpzFile.f": {
    purpose: "保存した配列をドットの右に名前を書いて取り出すための入口です。名前に空白などが含まれる場合は、角括弧に文字列を入れる書き方を使います。",
    setup: coverageNpzExample,
    result: "data.f.x と data['x'] はどちらも保存した整数 [10, 20] の配列を取り出します。"
  },
  "numpy.lib.npyio.NpzFile.zip": {
    purpose: "中のファイルをまとめた ZIP を操作するための値です。配列を読むときは、普段は data['x'] の形を使います。",
    setup: coverageNpzExample,
    result: "data.zip.namelist() は ['x.npy', 'z.npy'] と返します。data.close() の後では data.zip は None になります。"
  },
  "numpy.lib.npyio.NpzFile.fid": {
    purpose: "この NpzFile が片付けを担当する場合に、.npz を読み込む元のファイルを指す属性です。",
    result: "ファイル名を np.load に渡して開く場合は、そのファイルの片付けも NumPy が担当します。f = io.BytesIO() のような自分で管理する入れ物を開いた場合、data.fid は None になり、data.close() しても f は自動では閉じません。"
  },
  "numpy.lib.npyio.NpzFile.allow_pickle": {
    purpose: "Pythonの任意のオブジェクトを復元するための pickle を、この入れ物で許可しているかを示す値です。",
    setup: coverageNpzExample,
    result: "引数を省略した np.load('grid.npz') の場合、data.allow_pickle は False です。この設定のまま x や z のような数値配列を読めます。"
  },
  "numpy.lib.npyio.NpzFile.max_header_size": {
    purpose: "各配列のデータ型や形などを記したファイル先頭部分の、読み取り長さの上限です。",
    setup: coverageNpzExample,
    result: "data.max_header_size は既定で 10000 です。np.load('grid.npz', max_header_size=2000) で開くと 2000 になります。これは配列の要素数の上限とは別です。"
  },
  "numpy.lib.npyio.NpzFile.pickle_kwargs": {
    purpose: "pickle 形式の値を復元するときに使う設定を入れた辞書です。通常はこの属性を直接操作せず、必要なときは np.load の引数で設定します。",
    setup: coverageNpzExample,
    result: "この例の x と z は数値配列なので、読み出すときにこの設定を使いません。"
  },
  "numpy.ndarray.shape": {
    purpose: "配列の各軸に値が何個並ぶかを、先頭の軸から順に数の組で読み取ります。属性なので a.shape と書きます。",
    setup: "a = np.array([[10, 20, 30], [40, 50, 60]]) とします。",
    result: "a.shape は (2, 3) です。2は行の数、3は1行の列の数です。a.shape[0] は2、a.shape[1] は3です。np.array([10, 20, 30]).shape は (3,) で、3が1個だけ入った組です。"
  },
  "numpy.ndarray.ndim": {
    purpose: "配列に位置を指定する方向（軸）がいくつあるかを、整数で読み取ります。属性なので a.ndim と書きます。",
    result: "np.array([10, 20, 30]).ndim は1です。np.array([[10, 20, 30], [40, 50, 60]]).ndim は、行と列の2方向があるので2です。後者の値の個数は別の属性 size で、6です。"
  },
  "numpy.ndarray.size": {
    purpose: "配列全体にある値の個数を、整数で読み取ります。二次元の配列では行数と一行の列数を掛けた数になります。",
    result: "a = np.array([[10, 20, 30], [40, 50, 60]]) なら a.size は 2 × 3 = 6 です。a.shape は各軸の長さを別々に示す (2, 3) です。"
  },
  "numpy.ndarray.dtype": {
    purpose: "配列に入っている一つ一つの値を、どの型で保存するかを示します。配列が整数を何バイトで表すか調べるときにも使います。",
    result: "a = np.array([10, 20], dtype='int16') なら、print(a.dtype) は int16 と表示します。a.dtype.itemsize は2で、整数を1個あたり2バイト使って保存します。"
  },
  "numpy.ndarray.strides": {
    purpose: "配列の各軸で位置を一つ進めると、元のデータ内の場所が何バイト動くかを示す数の組です。",
    setup: "a = np.array([[10, 20, 30], [40, 50, 60]], dtype='int16') とします。値1個は2バイトです。",
    result: "a.strides は (6, 2) です。次の行の同じ列へは6バイト、同じ行の次の列へは2バイト進みます。a.T.strides は軸が入れ替わり (2, 6) になります。"
  },
  "numpy.ndarray.T": {
    purpose: "配列の軸の順番を逆にした見え方を取り出します。二次元の配列なら、行と列の位置を入れ替えます。",
    result: "a = np.array([[10, 20, 30], [40, 50, 60]]) なら、a.T.tolist() は [[10, 40], [20, 50], [30, 60]] で、形は (3, 2) です。元のデータを共有するため、a.T[0, 1] = 99 と書くと a[1, 0] も99になります。"
  },
  "numpy.ndarray.tolist": {
    purpose: "NumPy配列から、入っている値をPythonのリストへ移します。行と列がある配列は、1行分のリストを外側のリストに並べます。",
    result: "a = np.array([[10, 20], [30, 40]]) なら a.tolist() は [[10, 20], [30, 40]] です。形が () の配列 np.array(10) では、リストの代わりにPythonの整数10が返ります。"
  },
  "numpy.ndarray.reshape": {
    purpose: "配列の値の個数を保ったまま、軸ごとの長さを指定して並べ直します。指定した長さの積がもとの個数に合う必要があります。",
    inputs: [
      ["shape", "np.arange(6).reshape((2, 3)) では6個を2行3列に並べます。一つの軸に -1 を指定すると、ほかの軸の長さからその軸の長さを自動で決めます。"],
      ["order", "既定の 'C' では二次元配列の行の中を先に進む順番を使います。"]
    ],
    result: "np.arange(6).reshape((2, 3)).tolist() は [[0, 1, 2], [3, 4, 5]] です。形を (2, 4) にすると8個が必要なので ValueError になります。"
  },
  "numpy.ndarray.view": {
    purpose: "元の配列のバイト列を共有する、別の配列を作ります。型を渡すと、その同じバイトの並びを指定した型として読み替えます。",
    result: "a = np.array([1, 2], dtype='uint8') とすると、a.view('<u2').tolist() は [513] です。1バイトずつの値 1、2 を下位バイトから並ぶ2バイトの整数として読むため、1 + 2 × 256 になります。"
  },
  "numpy.ndarray.base": {
    purpose: "配列がほかの値にあるデータを使っているとき、そのもとの値を確認する属性です。配列の一部を切り出したときのデータ共有を調べる手がかりになります。",
    result: "a = np.array([10, 20, 30]) と b = a[1:] なら、a.base is None が True、b.base is a が True です。b[0] = 99 とすると、a.tolist() は [10, 99, 30] になります。切り出しを重ねると、base が中間の配列を飛ばしてもとの持ち主を指すことがあります。"
  },
  "numpy.ndarray.copy": {
    purpose: "別の配列を作り、元の配列の値をそこに複製します。数値の配列では、コピーを変更しても元の配列の位置にある数は変わりません。",
    inputs: [["order", "'C' は横方向に値が続く標準的な保存順、'F' は縦方向に先に値が続く保存順です。"]],
    result: "a = np.array([10, 20]); b = a.copy() の後で b[0] = 99 とすると、b.tolist() は [99, 20]、a.tolist() は [10, 20] です。オブジェクト型の配列に入れたリストなどは、要素の中身まで別々には複製されません。"
  },
  "numpy.ndarray.astype": {
    purpose: "要素の値を別の型の数へ変換します。astype は値を変換する操作で、view は同じバイトを別の型として読む操作です。",
    inputs: [
      ["dtype", "変換先の型です。'int32' は小数部分を持たない32ビットの整数です。"],
      ["copy", "既定の True では新しい配列を作ります。False を指定すると、同じ型などの条件が合う場合に元の配列をそのまま返せます。"]
    ],
    result: "a = np.array([2.9, -2.9]) なら a.astype('int32').tolist() は [2, -2] です。小数点より右を取り除くので、数は0に近づく方向に変わります。元の a.tolist() は [2.9, -2.9] です。"
  },
  "numpy.ndarray.flatten": {
    purpose: "複数の軸に並んだ値を順に取り出し、新しい一列の配列に複製します。",
    inputs: [["order", "既定の 'C' では行ごとに横へ読み、'F' では列ごとに縦へ読みます。"]],
    result: "a = np.array([[1, 2], [3, 4]]) のとき a.flatten().tolist() は [1, 2, 3, 4]。a.flatten(order='F').tolist() は [1, 3, 2, 4] です。返った配列に代入しても a は変わりません。"
  },
  "numpy.ndarray.ravel": {
    purpose: "配列の要素を一列に並べます。同じ順で元のデータを一列に参照できる場合は、そのデータを共有します。",
    result: "a = np.array([[1, 2], [3, 4]]) なら a.ravel().tolist() は [1, 2, 3, 4] です。a.ravel()[0] = 99 では a[0, 0] も99になります。a.T.ravel() は既定の行順を作り直すため、この例では別のデータを持ちます。常に別のデータが必要なら a.flatten() を使います。"
  },
  "numpy.dtype": {
    purpose: "NumPyの要素1個について、どんな種類の数を何バイトで保存し、バイトをどんな順で並べるかをまとめた設定を作ります。",
    inputs: [["dtype", "確認する型です。'>f4' は先頭の > が上位バイトを先に並べる指定、f が小数も扱う型、4 が1要素あたり4バイトです。"]],
    result: "kind = np.dtype('>f4') とすると、kind.itemsize は4、kind.byteorder は '>' です。KINACOの4バイトのバイナリ数値を読む際に、実際の保存方式と同じ設定を渡します。"
  },
  "numpy.dtype.byteorder": {
    purpose: "一つの数を複数のバイトに分けて保存するとき、どの順で並べるかを表す記号です。",
    result: "np.dtype('>i2').byteorder は '>' です。保存された2バイトが 01 02 なら、上の桁を先に読むので 1 × 256 + 2 = 258 です。'<' では下の桁を先に読みます。'=' は実行環境の並び、'|' は1バイトの型など順番が関係しない場合です。"
  },
  "numpy.finfo": {
    purpose: "NumPyが決まったビット数で小数を保存するときに、どれだけ小さい差を区別できるかなど、指定した型の数値の性質を調べます。",
    inputs: [["dtype", "小数の型です。np.float32 は一つの数を32ビットで保存する型です。"]],
    result: "info = np.finfo(np.float32) なら info.bits は32です。info.eps は1とそのすぐ上にある表せる数の差で、約 0.0000001192 です。"
  },
  "numpy.finfo.iexp": {
    purpose: "小数を2の何乗の大きさで記録するかを決める部分（指数）に、何ビットあるかを読みます。",
    setup: "先に info = np.finfo(np.float32) として32ビットの型について調べる値を用意します。",
    result: "info.iexp は8です。32ビット全部のうち、8ビットが数の大きさを表すための部分です。"
  },
  "numpy.finfo.machep": {
    purpose: "1のすぐ上にある表せる数との差を、2の何乗として書けるかを示します。",
    setup: "先に info = np.finfo(np.float32) とします。",
    result: "info.machep は -23 です。1のすぐ上にある表せる数との差 info.eps は 2 ** -23 で、約 0.0000001192 です。"
  },
  "numpy.finfo.negep": {
    purpose: "1のすぐ下にある表せる数との差を、2の何乗として書けるかを示します。",
    setup: "先に info = np.finfo(np.float32) とします。",
    result: "info.negep は -24 です。1のすぐ下にある表せる数との差 info.epsneg は 2 ** -24 で、約 0.0000000596 です。"
  },
  "numpy.frombuffer": {
    purpose: "すでに手元にあるバイト列を、指定した型の値の並びとして読み取ります。結果は元の記憶領域を見ている配列です。",
    inputs: [
      ["buffer", "位置ごとにバイトが並んだ値です。例えば bytes([1, 2, 3, 4]) を渡します。"],
      ["dtype", "'>u2' を渡すと、先に来たバイトを上の桁として、2バイトずつ符号のない整数にします。"],
      ["count / offset", "count で読む値の個数、offset で先に飛ばすバイト数を指定します。"]
    ],
    result: "np.frombuffer(bytes([1, 2, 3, 4]), dtype='>u2').tolist() は [258, 772] です。1 × 256 + 2 と 3 × 256 + 4 の2個を読み取ります。"
  },
  "numpy.fromfile": {
    purpose: "ファイルに並んだバイトを、指定した型の値の並びとして読み取ります。もとの行や列の形をファイルが持たない場合は、先に1列の並びとして読み取ります。",
    inputs: [
      ["file", "ファイルのパス、または対応する読み取り用ファイルです。"],
      ["dtype", "同じバイトをどう区切って数にするかを指定します。'>u2' は先に来たバイトを上の桁にして、2バイトずつ整数にします。"],
      ["count", "読む値の個数です。既定の -1 は残り全体を読みます。"],
      ["sep", "既定の空文字列はバイナリ読み取りです。',' を渡すと、文字で記録した値をカンマで区切って読み取ります。"]
    ],
    result: "ファイルに4バイト 01 02 03 04 があれば、np.fromfile('values.bin', dtype='>u2').tolist() は [258, 772] です。count=1 を加えると [258] だけを読みます。"
  },
  "numpy.memmap": {
    purpose: "バイナリファイルを配列のように参照し、必要な位置を選べる値を作ります。大きなファイルの一部分を取り出す解析で使います。",
    inputs: [
      ["filename", "バイナリファイルの場所です。"],
      ["dtype / shape", "ファイルが使う保存の型と、読み取った値の並べ方です。'>u2' と (2,) なら2バイトの整数を2個読み取れる形を用意します。"],
      ["mode / offset", "mode='r' は読み取り用です。offset にはデータ本体までに飛ばすバイト数を渡します。"]
    ],
    result: "ファイルに 01 02 03 04 があれば、data = np.memmap('values.bin', dtype='>u2', mode='r', shape=(2,)) とし、data[1] を読むと772です。.npy は先頭に追加情報があるので、.npy の読み取りには np.load(..., mmap_mode='r') を使えます。"
  },
  "numpy.load": {
    purpose: "NumPy形式で保存した配列を読みます。.npy は配列を一つ返し、.npz は中の配列を名前ごとに読める値を返します。",
    inputs: [
      ["file", "読み取るファイルのパスか、対応する読み取り用ファイルです。"],
      ["mmap_mode", "大きな .npy の必要な部分だけ読むときは 'r' を指定できます。"],
      ["allow_pickle", "既定の False のまま、通常の数値配列を読み取れます。"]
    ],
    result: "np.save('depth.npy', [10, 20]) の後で np.load('depth.npy').tolist() を実行すると [10, 20] です。np.savez('grid.npz', x=[10, 20], z=[-3, -1]) の後は with np.load('grid.npz') as data: の内側で data['z'] を読むと [-3, -1] の配列を得ます。"
  },
  "numpy.save": {
    purpose: "一つの配列を .npy ファイルに保存します。配列に入っている値に加えて、軸ごとの長さやデータ型を保存します。",
    inputs: [
      ["file", "書き込むパスか、バイナリ書き込み用のファイルです。文字列のパスが .npy で終わらない場合は、その拡張子が加わります。"],
      ["arr", "保存する配列です。リストを渡すと配列にして保存します。"]
    ],
    result: "np.save('depth', [10, 20]) は depth.npy を作り、戻り値は None です。np.load('depth.npy').tolist() で [10, 20] を読み直せます。"
  },
  "numpy.savez": {
    purpose: "複数の配列に名前を付け、一つの .npz ファイルにまとめて保存します。それぞれの値、軸ごとの長さ、データ型も保存されます。",
    inputs: [
      ["file", "保存するパスか、バイナリ書き込み用のファイルです。"],
      ["*args / **kwds", "x=[10, 20] の形なら 'x' という名前を付けます。名前を付けず位置だけで渡した配列には 'arr_0'、'arr_1' のような名前が付きます。"]
    ],
    result: "np.savez('grid.npz', x=[10, 20], z=[-3, -1]) は grid.npz を作ります。np.load('grid.npz') で開いたときの files は ['x', 'z'] で、角括弧に 'x' を入れて [10, 20] の配列を読みます。"
  },
  "numpy.savez_compressed": {
    purpose: "複数の配列を圧縮して一つの .npz ファイルに保存します。読み直すと保存した値・データ型・形が戻ります。",
    result: "np.savez_compressed('grid.npz', x=[10, 20], z=[-3, -1]) の後、np.load('grid.npz') で開き、data['z'] を読むと [-3, -1] の配列になります。名前の付け方と読み方は savez と同じです。"
  },
  "numpy.diff": {
    purpose: "並んだ値の隣同士を、後ろの値から前の値を引いて比べます。一回の差分で、その方向の値は一つ減ります。",
    inputs: [
      ["a", "差を求める値の並びです。例では [28, 32, 30] を渡します。"],
      ["n", "差を取る回数です。既定の1では隣同士の差を一度だけ取り、2ならその結果でもう一度隣同士の差を取ります。"],
      ["axis", "どの軸で隣同士を比べるか指定します。二次元で axis=0 は上下の行、axis=1 は左右の列です。"]
    ],
    result: "np.diff([28, 32, 30]).tolist() は [4, -2] です。32 - 28 が4、30 - 32 が -2 です。同じ並びで n=2 なら -2 - 4 を計算し、[-6] になります。"
  },
  "numpy.isfinite": {
    purpose: "各位置の値が有限の数かを調べます。ゼロや負の数でも有限なら True です。NaN と正負の無限大は False です。",
    inputs: [["x", "判定する数か配列です。例では [0.0, np.nan, np.inf, -2.0] を渡します。"]],
    result: "np.isfinite([0.0, np.nan, np.inf, -2.0]).tolist() は [True, False, False, True] です。元の各値と同じ位置に判定結果が入ります。"
  },
  "numpy.allclose": {
    purpose: "対応するすべての数の差が許容範囲に収まれば True を返します。小数の計算誤差がある座標などを照らし合わせるときに使います。",
    inputs: [
      ["a / b", "比べる数の並びです。各位置で abs(a - b) <= atol + rtol * abs(b) を確認します。右側の b が相対差の基準です。"],
      ["rtol / atol", "rtol は b の大きさに応じて許す割合です。atol は b が0でも許す差です。"],
      ["equal_nan", "True なら、両方で同じ場所にある NaN を一致とみなします。"]
    ],
    result: "np.allclose([1.0, 3.0], [1.01, 3.0], rtol=0, atol=0.02) は True です。最初の差は約0.01で0.02以内、2番目の差は0です。atol=0.001 にすると最初の差が許容範囲を超え False になります。"
  },
  "numpy.ma.array": {
    purpose: "配列に「計算から外す場所」の印を重ねます。印を付けても、元の数はその場所に残ります。",
    inputs: [
      ["data", "各位置に入れる値です。例では [2, 99, 6] を渡します。"],
      ["mask", "見えなくする場所が True です。例では [False, True, False] を渡して真ん中の 99 を外します。"]
    ],
    result: "values = np.ma.array([2, 99, 6], mask=[False, True, False]) は、表示すると [2 -- 6] です。values.mean() は (2 + 6) / 2 = 4.0 になり、values.data[1] を読むと元の99を確認できます。"
  },
  "numpy.ma.masked_invalid": {
    purpose: "配列の NaN や正負の無限大の場所に、計算から外す印を付けます。すでに印がある場所はそのまま外します。",
    result: "values = np.ma.masked_invalid([0.0, np.nan, np.inf, -2.0]) なら、values.mask.tolist() は [False, True, True, False] です。残る有限値は 0.0 と -2.0 です。"
  },
  "numpy.ma.MaskType": {
    purpose: "欠測の印一つを持つ NumPy の真偽値の型です。この環境では np.bool_ と同じ型です。",
    result: "mark = np.ma.MaskType(True) は、真を表す印一つを作ります。print(mark) の出力は True です。a = np.ma.array([2, 99], mask=[False, True]) で作る a は、印を複数持つ配列で、型は MaskedArray です。"
  },
  "numpy.ma.getmaskarray": {
    purpose: "計算から外す印を、入力と同じ形の真偽値配列で取り出します。印が一つもない場合は、各位置が False の配列になります。",
    setup: coverageMaskExample,
    result: "np.ma.getmaskarray(a).tolist() は [False, True, False] です。普通のリスト [2, 6] を渡すと、印が付いていないので [False, False] になります。"
  },
  "numpy.ma.getdata": {
    purpose: "欠測かどうかの印と別に、各位置に保存されている元のデータを取り出します。",
    setup: coverageMaskExample,
    result: "np.ma.getdata(a).tolist() は [2, 99, 6] です。印が True の位置を除いたデータがほしい場合は a.compressed() を使い、[2, 6] を得ます。"
  },
  "numpy.ma.nomask": {
    purpose: "マスクの配列を持たず、外す場所を設けないことを示すNumPyの値です。False と表示されます。",
    result: "a = np.ma.array([2, 6]) として印を指定しない場合、a.mask is np.ma.nomask は True です。この a で np.ma.getmaskarray(a) を呼ぶと、値ごとの印 [False, False] を読めます。"
  },
  "numpy.ma.filled": {
    purpose: "欠測の印がある場所を決めた値で補い、普通の配列を返します。印を付けた配列でも普通の配列でも渡せます。",
    setup: coverageMaskExample,
    inputs: [["fill_value", "欠測を置き換えるために使う値です。-1 を指定すると欠測の地点に -1 が入ります。"]],
    result: "np.ma.filled(a, -1).tolist() は [2, -1, 6] です。普通の配列 np.array([2, 6]) を渡した場合は、置き換える地点がないので [2, 6] のままです。"
  },
  "numpy.char.chararray": {
    purpose: "既存のコードで使われる、文字列に特化した種類のNumPy配列です。各要素の文字に対する strip などのメソッドがあります。新しく文字列の配列を作る場合は、通常の配列に np.strings の利用可能な関数を組み合わせる方法もあります。",
    setup: "letters = np.char.array([' a ', 'b '], unicode=True) とします。両端に半角スペースがある文字列を含めています。",
    result: "letters[0] を読み出すと、末尾の空白が省かれた ' a' になります。letters.strip().tolist() は、両端を取り除いた ['a', 'b'] です。"
  },
  "numpy.char.array": {
    purpose: "文字列の並びから、文字列専用の chararray を作ります。",
    inputs: [
      ["obj", "文字列を並べたリストなどです。例では ['海', '湾'] を渡します。"],
      ["unicode", "True なら、日本語のような文字を文字列として保存します。"]
    ],
    result: "words = np.char.array(['海', '湾'], unicode=True) なら、words.shape は (2,) で、words.tolist() は ['海', '湾'] です。"
  },
  "numpy.char.chararray.strip": {
    purpose: "配列の一つ一つの文字列について、両端にある空白などを取り除いた配列を作ります。途中に同じ文字があれば残します。",
    inputs: [["chars", "両端から削る文字の集合です。何も渡さないとスペースや改行などを取り除きます。'-/' なら両端から '-' または '/' を繰り返し取り除きます。"]],
    result: "np.char.array(['-海/', '/湾-', '海-湾'], unicode=True).strip('-/').tolist() は ['海', '湾', '海-湾'] です。3番目の '-' は両端ではないので残ります。"
  },
  "numpy.record": {
    purpose: "型の異なる項目を一つにまとめたレコード配列の一行を表します。行から項目名で一つの値を読めます。",
    setup: coverageRecordExample,
    result: "row = rows[0] を実行すると、一行目を表す record が得られます。row.place は '海'、row.depth は整数7で、row['depth'] でも整数7を読めます。"
  },
  "numpy.recarray": {
    purpose: "行を並べ、名前付きの列を持たせるNumPy配列です。列ごとに種類の違う値を入れられます。np.rec.fromarrays で、手元にある列からこの配列を作れます。",
    setup: coverageRecordExample,
    result: "rows.depth.tolist() と rows['depth'].tolist() はどちらも [7, 12] です。rows[0] は地点名と水深を持つ一行の record を返します。"
  },
  "numpy.matrix": {
    purpose: "古いNumPyコードで使われる二次元の行列型です。行列型同士で * を書くと、片方の行と他方の列で値を掛けて足す行列積になります。",
    setup: "m = np.matrix([[1, 2], [3, 4]])、a = np.array([[1, 2], [3, 4]]) とします。",
    result: "(m * m).tolist() は [[7, 10], [15, 22]] です。通常の配列で a * a は位置ごとの積 [[1, 4], [9, 16]] になり、同じ行列積を求めるには a @ a と書きます。"
  },
  "numpy.matrix.A": {
    purpose: "行列型を、同じ値と同じ二次元の形を持つ普通のNumPy配列として読めます。",
    result: "m = np.matrix([[1, 2], [3, 4]]) なら、m.A.tolist() は [[1, 2], [3, 4]] です。type(m.A).__name__ は 'ndarray' で、m.A * m.A は位置ごとの積になります。"
  },
  "numpy.matrix.A1": {
    purpose: "行列を普通の配列にし、行の先頭から順に値を読んで一列に並べます。",
    result: "m = np.matrix([[1, 2], [3, 4]]) なら、m.A1.tolist() は [1, 2, 3, 4] です。m.A1.shape は (4,) です。"
  },
  "numpy.matrix.H": {
    purpose: "行と列を入れ替え、複素数の虚数部分の符号も反対にした行列を作ります。この入れ替えを共役転置と呼びます。",
    result: "m = np.matrix([[1 + 2j, 3]]) は1行2列です。m.H は2行1列で、上に 1 - 2j、下に 3 が来ます。普通の配列なら a.conj().T と書けます。"
  },
  "numpy.matrix.I": {
    purpose: "行数と列数が同じ行列で逆行列が存在するとき、それを求めます。逆行列を元の行列に掛けると、対角線だけが1になり、ほかは0になります。",
    result: "m = np.matrix([[2.0, 0.0], [0.0, 4.0]]) なら、m.I.tolist() は [[0.5, 0.0], [0.0, 0.25]] です。正方形で逆行列を作れない場合は LinAlgError、行数と列数が異なる場合は一般化した逆の行列を求めます。"
  },
  "numpy.cumulative_sum": {
    purpose: "先頭からその位置までの値を順に足して、途中ごとの合計を並べます。",
    setup: "このアプリの NumPy 2.0.2 では np.cumulative_sum がありません。先頭の0を加えない通常の使い方は np.cumsum で試せます。",
    inputs: [["include_initial", "対応する版で True を指定すると、まだ一つも足していないことを示す0を結果の先頭に加えます。"]],
    result: "np.cumsum([3, 5, -1]).tolist() は [3, 8, 7] です。足し進める順に、3、3 + 5、3 + 5 - 1 です。対応する版で include_initial=True を使った結果は [0, 3, 8, 7] です。"
  },
  "numpy.cumulative_prod": {
    purpose: "先頭からその位置までの値を順に掛けて、途中ごとの答えを並べます。",
    setup: "このアプリの NumPy 2.0.2 では np.cumulative_prod がありません。先頭の1を加えない通常の使い方は np.cumprod で試せます。",
    inputs: [["include_initial", "対応する版で True を指定すると、まだ一つも掛けていないことを示す1を結果の先頭に加えます。"]],
    result: "np.cumprod([2, 3, 4]).tolist() は [2, 6, 24] です。2、2 × 3、2 × 3 × 4 の順です。対応する版で include_initial=True を使った結果は [1, 2, 6, 24] です。"
  },
  "numpy.unstack": {
    purpose: "指定した軸の位置を一つずつ選んで切り出し、その軸を外した配列の組を返します。",
    setup: "このアプリの NumPy 2.0.2 では np.unstack がありません。二次元配列を行に分ける例は tuple(a) で試せます。",
    inputs: [["axis", "切り出す方向です。a が二次元なら、0 は行ごと、1 は列ごとに切り出します。"]],
    result: "a = np.array([[1, 2], [3, 4]]) なら、対応版の np.unstack(a, axis=0) の結果は [1, 2] と [3, 4] の2つの配列を入れた組です。axis=1 の場合は [1, 3] と [2, 4] の2つです。"
  },
  "numpy.matvec": {
    purpose: "行列の各行と、一列に並んだ数の組を掛け合わせ、それぞれの行で掛けた数を足します。",
    setup: "このアプリの NumPy 2.0.2 では np.matvec がありません。二次元の行列一つと一次元の配列一つなら m @ v で試せます。",
    result: "m = np.array([[1, 2], [3, 4]])、v = np.array([10, 20]) なら、(m @ v).tolist() は [50, 110]。各行について 1 × 10 + 2 × 20 と 3 × 10 + 4 × 20 です。"
  },
  "numpy.vecmat": {
    purpose: "一列に並んだ数の組と、行列の各列を掛け合わせ、列ごとに掛けた数を足します。複素数の場合は最初の配列の虚数の符号を反対にしてから掛けます。",
    setup: "このアプリの NumPy 2.0.2 では np.vecmat がありません。一次元の配列一つと二次元の行列一つなら v.conj() @ m で試せます。",
    result: "v = np.array([10, 20])、m = np.array([[1, 2], [3, 4]]) なら、(v.conj() @ m).tolist() は [70, 100]。各列について 10 × 1 + 20 × 3 と 10 × 2 + 20 × 4 です。"
  },
  "numpy.strings.partition": {
    purpose: "文字列の配列に対して、最初に見つかった区切りの手前、区切り自体、その後ろの3つへ分けます。",
    setup: "このアプリの NumPy 2.0.2 では np.strings.partition がありません。同じ操作は np.char.partition で試せます。",
    result: "np.char.partition(['sea.bay', 'a.b.c'], '.').tolist() は [['sea', '.', 'bay'], ['a', '.', 'b.c']] です。2番目では最初の '.' で分けるので、後ろに 'b.c' が残ります。"
  },
  "numpy.strings.rpartition": {
    purpose: "文字列の配列に対して、最後に見つかった区切りの手前、区切り自体、その後ろの3つへ分けます。",
    setup: "このアプリの NumPy 2.0.2 では np.strings.rpartition がありません。同じ操作は np.char.rpartition で試せます。",
    result: "np.char.rpartition(['sea.bay', 'a.b.c'], '.').tolist() は [['sea', '.', 'bay'], ['a.b', '.', 'c']] です。2番目では最後の '.' で分けるので、手前は 'a.b' です。"
  },
  "numpy.strings.slice": {
    purpose: "文字列の配列に対して、文字ごとに位置を数え、各文字列から同じ位置の範囲を取り出します。",
    setup: "このアプリの NumPy 2.0.2 では np.strings.slice がありません。文字列一つに text[1:3] と書く形を使い、文字列を一つずつ処理できます。",
    result: "values = ['abcd', 'wxyz'] に [text[1:3] for text in values] を使うと ['bc', 'xy'] です。左から0、1、2、3と数え、位置1と2を取ります。"
  },
  "numpy.float96": {
    purpose: "一部の実行環境が提供する、浮動小数点数の拡張精度用の型名です。96は要素を格納するときのビット数を示します。格納領域の一部が詰め物になることがあり、計算の精度は実行環境で調べます。",
    setup: "このアプリの NumPy では np.float96 がありません。hasattr(np, 'float96') で、今の NumPy がこの型名を提供するか調べられます。",
    result: "このアプリで hasattr(np, 'float96') は False です。利用できる拡張精度の型 np.longdouble では、np.dtype(np.longdouble).itemsize が16バイトを返します。"
  },
  "numpy.complex192": {
    purpose: "一部の実行環境が提供する複素数用の型名です。実部と虚部を一つずつ保存し、この型名では合わせた格納領域が192ビットです。",
    setup: "このアプリの NumPy では np.complex192 がありません。hasattr(np, 'complex192') で、今の NumPy がこの型名を提供するか調べられます。",
    result: "このアプリで hasattr(np, 'complex192') は False です。利用できる拡張精度の複素数型は np.clongdouble で、np.dtype(np.clongdouble).itemsize は32バイトを返します。"
  },
  "numpy.polyval": {
    purpose: "x の2乗や1乗などを足し合わせる式に、指定した x を入れて結果を求めます。np.polyval には高い次数から順に係数を渡します。",
    inputs: [
      ["p", "係数の並びです。[2, 3] は 2 × x + 3 を表します。"],
      ["x", "式へ代入する値です。例では整数4を渡します。"]
    ],
    result: "np.polyval([2, 3], 4) は 2 × 4 + 3 = 11 です。numpy.polynomial.polynomial.polyval を使って同じ式を表す場合は、その関数が低い次数から受け取るので、polyval(4, [3, 2]) と書きます。"
  },
  "numpy.polynomial.polynomial.polyvalnd": {
    purpose: "複数の文字を含む多項式に、各点の座標を入れて結果を求めます。二つの文字 x と y のときは、係数の表で行の番号が x の次数、列の番号が y の次数です。",
    setup: "このアプリの NumPy 2.0.2 では polyvalnd がありません。x と y の二つなら、from numpy.polynomial.polynomial import polyval2d として試せます。",
    result: "polyval2d([1, 2], [3, 4], [[1, 3], [2, 0]]).tolist() は [12.0, 17.0] です。式は 1 + 2 × x + 3 × y で、点 (1, 3) では 1 + 2 + 9、点 (2, 4) では 1 + 4 + 12 です。"
  },
  "numpy.nanmean": {
    purpose: "NaN を除いた値の合計を、その値の個数で割って平均を求めます。0 は平均の計算に入ります。",
    result: "np.nanmean([2.0, np.nan, 6.0, 0.0]) は (2 + 6 + 0) / 3 = 2.6666666666666665 です。全て NaN の範囲からは NaN が返り、警告が出ます。無限大は自動では除かれません。"
  },
  "numpy.errstate": {
    purpose: "with の内側にあるNumPyの計算に限り、ゼロ除算や無効な計算が起きたときの反応を指定します。内側を抜けると以前の設定に戻ります。",
    inputs: [["divide / invalid", "divide='ignore' はゼロでの割り算の警告、invalid='ignore' は 0 ÷ 0 など無効な計算の警告を出さない設定です。"]],
    result: "with np.errstate(divide='ignore', invalid='ignore'): の内側で np.divide([1.0, 0.0], [0.0, 0.0]).tolist() を実行すると [inf, nan] が返ります。警告を抑えても、この結果が有限の数になるわけではありません。"
  },
  "numpy.broadcast_to": {
    purpose: "元の値を、指定した大きさの配列に繰り返して並べたように見せます。例えば同じ列の設定を、複数行に共通で使えます。",
    inputs: [
      ["array", "繰り返して見せる値です。例では [10, 20] を渡します。"],
      ["shape", "結果の各軸の長さです。(3, 2) にすると、元の2項目を3行に見せます。"]
    ],
    result: "np.broadcast_to([10, 20], (3, 2)).tolist() は [[10, 20], [10, 20], [10, 20]] です。返ってくる配列は読み取り用で、そこに代入して値を変更することはできません。"
  },
  "numpy.gradient": {
    purpose: "位置ごとの値の変わる速さを、隣の値と座標から近似します。結果は元の配列と同じ大きさで、内側と端では使う隣の点が異なります。",
    inputs: [
      ["f", "測定点ごとの値の並びです。例では [0.0, 1.0, 9.0] を渡します。"],
      ["座標または間隔", "各点の座標を [0.0, 1.0, 3.0] のように渡すと、不等間隔の測定点として扱います。すべて一定間隔なら、その間隔を一つの数で渡せます。"],
      ["axis / edge_order", "axis で計算する軸を選びます。edge_order=1 は端で片側の隣1点を使い、2 は片側の隣2点を使います。"]
    ],
    result: "np.gradient([0.0, 1.0, 9.0], [0.0, 1.0, 3.0]).tolist() は [1.0, 2.0, 4.0] です。左端は (1 - 0) / (1 - 0) = 1、右端は (9 - 1) / (3 - 1) = 4 です。"
  },
  "builtins.dict.get": {
    purpose: "辞書でキーを探し、あれば対応する値を返します。キーがないときに使う値も選べます。",
    inputs: [
      ["key", "辞書の項目を探す手がかりです。例では時刻の整数10を渡します。"],
      ["default", "見つからないときだけ返す値です。省略すると None を返します。"]
    ],
    result: "files = {10: 'V.010'} なら、files.get(10) は 'V.010'、files.get(20) は None、files.get(20, '未保存') は '未保存' です。どの場合も辞書に項目は追加されません。"
  }
};
