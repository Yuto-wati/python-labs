const frNewAnalysisPractices = Object.create(null);
const newAnalysis = (...args) => addResearchPractice(frNewAnalysisPractices, ...args);

const enumLessonSetup = "from enum import IntEnum\nimport numpy as np";
newAnalysis("enum.IntEnum", "class", "水柱の分類を名前の付いた整数で扱う。",
  [["class Column(IntEnum):", "分類をまとめるクラスを定義します。その内側に名前と整数を書きます。"],
    ["Column(2)", "整数の2に対応する項目を取り出します。2が未登録なら ValueError です。"]],
  "IntEnum は列挙型です。決められた選択肢に名前を付けます。たとえば LAND = 0、EMPTY = 2 とすると、Column.EMPTY と整数2を等しいものとして比べられます。Column(2).name は文字列の 'EMPTY'、.value は整数の2です。通常の Enum の要素と整数は、このようには等しくなりません。",
  {
    example: enumLessonSetup + "\nclass Column(IntEnum):\n    LAND = 0\n    EMPTY = 2\ncodes = np.array([0, 2, 2])\nempty = codes == Column.EMPTY\nitem = Column(2)\nanswer = (empty.tolist(), item.name, item.value)",
    result: "([False, True, True], 'EMPTY', 2)",
    solution: enumLessonSetup + "\nclass Column(IntEnum):\n    LAND = 0\n    INTERFACE = 1\n    BED = 3\ncodes = np.array([3, 0, 1, 3])\nfull_depth = codes == Column.BED\nselected = Column(3)\nanswer = (full_depth.tolist(), selected.name)",
    hole: "full_depth = codes == Column.BED", expected: "([True, False, False, True], 'BED')",
    task: "数3を持つ分類 BED を使い、各値が海底まで達する分類かを真偽値の配列にしてください。結果は full_depth に入れます。",
    hint: "NumPy 配列の == は、各要素に対して一つずつ比較します。右辺には整数3の代わりに Column.BED を書けます。",
    link: ["fundamentals-classes", "クラスの定義と作った値"]
  });

newAnalysis("builtins.dict.setdefault", "method", "集計する列がないときだけ空の一覧を用意する。",
  [["key", "値を読みたいキー。見本は 'surface'。"], ["default", "キーがないとき登録する値。省略すれば None。"]],
  "get は値を読むだけです。setdefault はキーが存在しない場合に限って第2引数を辞書へ登録し、辞書の中の値そのものを返します。見本では1回目に空リストを入れ、同じリストへ10を追加します。2回目に空リストを渡しても、先にできたリストを受け取るので、10の後ろに12が付きます。リストをキーにすると TypeError です。",
  {
    example: "saved = {}\nitems = saved.setdefault('surface', [])\nitems.append(10)\nitems = saved.setdefault('surface', [])\nitems.append(12)\nanswer = saved",
    result: "{'surface': [10, 12]}",
    solution: "saved = {'surface': [11]}\nfor key, value in [('cross', 4), ('surface', 14), ('cross', 8)]:\n    values = saved.setdefault(key, [])\n    values.append(value)\nanswer = saved",
    hole: "    values = saved.setdefault(key, [])", expected: "{'surface': [11, 14], 'cross': [4, 8]}",
    task: "各 key に対応する一覧を取り出してください。ないときは空の一覧を作ったうえで values に入れます。",
    hint: "辞書 saved の setdefault に key と [] を渡し、戻ってきた一覧を values に代入します。",
    verify: "assert saved['surface'] == [11, 14] and saved['cross'] == [4, 8]",
    link: ["fundamentals-dict-store", "辞書にキーと値を登録する"]
  });

newAnalysis("hashlib.file_digest", "function", "ファイルの中身を比較するため、内容からハッシュ値を作る。",
  [["fileobj", "読み込み用に 'rb' で開いたファイル。"], ["digest", "計算法の名前。ここでは 'sha256'。"]],
  "ハッシュ値は、入力を決まった長さの印にする計算の結果です。同じファイル名でも中身が違うと照合結果は通常異なります。ファイル名が違っても中身が同じなら一致します。file_digest はハッシュを扱う値を返します。この例は hexdigest() で16進数の文字列にします。テキストで開くと文字として変換されるため、バイトを読む 'rb' を指定します。",
  {
    example: "from hashlib import file_digest, sha256\nfrom pathlib import Path\npath = Path('north.bin')\npath.write_bytes(b'ABC')\nwith path.open('rb') as stream:\n    checksum = file_digest(stream, 'sha256')\nanswer = checksum.hexdigest() == sha256(b'ABC').hexdigest()",
    result: "True",
    solution: "from hashlib import file_digest, sha256\nfrom pathlib import Path\npath = Path('west.bin')\npath.write_bytes(b'ABD')\nwith path.open('rb') as stream:\n    checksum = file_digest(stream, 'sha256')\nanswer = (checksum.hexdigest() == sha256(b'ABD').hexdigest(), checksum.hexdigest() == sha256(b'ABC').hexdigest())",
    hole: "    checksum = file_digest(stream, 'sha256')", expected: "(True, False)",
    task: "開いてある west.bin を SHA-256 で読み、checksum に入れてください。後ろの行が同じ内容と1バイト違う内容を照合します。",
    hint: "with の中で file_digest の最初の引数に stream、次に 'sha256' を渡します。",
    link: ["kinaco-binary", "ファイルをバイトで読む"]
  });

newAnalysis("hashlib._Hash.hexdigest", "method", "計算したハッシュ値を、記録して比べられる16進数の文字列にする。",
  [["hash_value.hexdigest()", "括弧の中は空。ハッシュ値を0〜9とa〜fの文字列で返します。"]],
  "digest() はバイト列を返し、hexdigest() は同じ内容を文字で返します。例えば空の入力の SHA-256 は e3b0 で始まる64文字です。1バイトを2文字で表すので32バイトが64文字になります。同じオブジェクトで繰り返し呼んでも元のハッシュは変わりません。",
  {
    example: "from hashlib import sha256\nchecksum = sha256(b'')\ntext = checksum.hexdigest()\nanswer = (text[:4], len(text))",
    result: "('e3b0', 64)",
    solution: "from hashlib import sha256\nchecksum = sha256(b'abc')\ntext = checksum.hexdigest()\nanswer = (text[:4], len(text))",
    hole: "text = checksum.hexdigest()", expected: "('ba78', 64)",
    task: "用意した checksum を16進数の文字列にし、text に入れてください。",
    hint: "作られた値の名前の後に .hexdigest() を付けます。",
    verify: "assert text == 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'",
    link: ["kinaco-binary", "バイトに並んだデータ"]
  });

const contourPrep = "from contourpy import contour_generator";
newAnalysis("contourpy.contour_generator", "function", "格子の塩分から、等値線の座標を取り出せるように準備する。",
  [["x, y", "各列の横座標と各行の縦座標。"], ["z", "yの行・xの列を持つ2次元配列。"]],
  "等値線は、値が同じになる点をつないだ線です。contour_generator は格子を受け取って線を計算する道具を返します。そこで lines(32.0) と呼ぶと塩分32の線の座標が取れます。x や y の個数と z の列数や行数が合わないと TypeError になります。図に描く場合は ax.contour の方を使えます。",
  {
    example: contourPrep + "\nx, y = [0, 2], [0, 1]\nsurface = [[30, 34], [30, 34]]\ngenerator = contour_generator(x=x, y=y, z=surface)\nanswer = len(generator.lines(32.0))",
    result: "1",
    solution: contourPrep + "\nx, y = [0, 2], [0, 1]\nsurface = [[31, 31], [31, 31]]\ngenerator = contour_generator(x=x, y=y, z=surface)\nanswer = len(generator.lines(32.0))",
    hole: "generator = contour_generator(x=x, y=y, z=surface)", expected: "0",
    task: "用意した格子と塩分を渡して generator を作ってください。32になる位置がないことを確認します。",
    hint: "x、y、z の三つを名前付き引数で指定し、z には surface を渡します。",
    link: ["kinaco-fr-compare-contours", "図に等塩分線を重ねる"]
  });

newAnalysis("contourpy.ContourGenerator.lines", "method", "指定した塩分の等値線を点の座標として受け取る。",
  [["level", "線上の値。塩分の見本は 32.0。"]],
  "lines(32.0) は線の一覧を返します。既定の Separate 形式では、つながった線1本が行ごとに x, y の組を持つ配列1個になります。図や画像ファイルは作りません。求める値が格子の範囲に見つからないと、空の一覧になります。見本は x=0 の30と x=2 の34の中点、x=1で線が縦に続きます。",
  {
    example: contourPrep + "\ngenerator = contour_generator(x=[0, 2], y=[0, 1], z=[[30, 34], [30, 34]])\nlines = generator.lines(32.0)\nanswer = sorted(lines[0].tolist())",
    result: "[[1.0, 0.0], [1.0, 1.0]]",
    solution: contourPrep + "\ngenerator = contour_generator(x=[0, 4], y=[3, 5], z=[[30, 34], [30, 34]])\nlines = generator.lines(32.0)\nanswer = sorted(lines[0].tolist())",
    hole: "lines = generator.lines(32.0)", expected: "[[2.0, 3.0], [2.0, 5.0]]",
    task: "塩分32の線の座標を取り出して lines に入れてください。",
    hint: "generator の .lines() に 32.0 を渡します。次の行が座標の配列を読みやすく並べます。",
    verify: "assert len(lines) == 1 and generator.lines(99.0) == []"
  });

const tableText = "lines = ['| ケース | 残差 |', '| --- | --- |', '| Fr_2 | 0.0 |']";
for (const [name, kind, purpose, rule, question, answer, alternatives] of [
  ["IPython.display.Markdown", "class", "表の文字列をNotebookに整形して渡す。",
    "Markdown は縦棒 | をセルの境界として使う書式です。表の2行目の | --- | --- | が見出しを区切ります。Markdown(text) は整形の指示を持つオブジェクトを作ります。それを display に渡すとNotebookの出力欄に見出しと列を持つ表が現れます。",
    "Markdown(text) を変数 table に代入した時点で得られるものはどれですか。",
    "表として表示できる値が table に入る", ["表示欄にだけ表が出て table には何も入らない", "入力の文字列から縦棒が取り除かれる"]],
  ["IPython.display.display", "function", "Notebookの出力欄に、整形した表を表示する。",
    "print(text) は '|' や '---' を含んだ元の文字を表示します。display(Markdown(text)) はNotebookの出力欄に2列の表を表示します。display の役割は表示で、通常の戻り値は None です。",
    "display(Markdown(text)) をJupyterのセルで実行すると出力欄で何が見えますか。",
    "ケースと残差の2列に分かれた表", ["print と同じ縦棒入りの文字列", "縦棒が列を分けずに1列だけの表"]]
]) {
  newAnalysis(name, kind, purpose,
    [[kind === "class" ? "Markdown(text)" : "display(table)", kind === "class" ? "text は表を書くための文字列です。" : "table は Markdown(text) で用意した値です。"]],
    rule + " Python Lab では、表の元になる文字列を print で確かめます。",
    {
      example: tableText + "\nanswer = '\\n'.join(lines)",
      result: "| ケース | 残差 |\n| --- | --- |\n| Fr_2 | 0.0 |",
      solution: tableText.replace("Fr_2 | 0.0", "Fr_3 | 0.2") + "\nanswer = '\\n'.join(lines)",
      hole: "answer = '\\n'.join(lines)", expected: "| ケース | 残差 |\n| --- | --- |\n| Fr_3 | 0.2 |",
      task: "Notebookへ渡す前に、用意した見出しと値を改行でつなぎ、元の表の文字列を出力してください。",
      hint: "改行を表す '\\n' に .join(lines) を付け、結果を answer に入れます。",
      reading: {binding: "Jupyterのコード例　from IPython.display import Markdown, display\ndisplay(Markdown(text))",
        prompt: question, answer, alternatives, feedback: rule,
        runtimeNote: "選んだ後は、Python Labで表の元になる文字列を実行して確かめられます。"}
    });
}
