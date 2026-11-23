const fundamentals = [
  [
    "文法の見取り図・実行順序と出力", "文と式から、Pythonの読み方をつかむ",
    "文で仕事を見分け、式で使う値を求めます。", "一行の役割を見分け、出力を予想する",
    "Pythonはコードの構文を確認してから実行します。通常、同じ段の文は上から順に進みます。<code>2 + 3</code> のような式は値を生み、<code>print(2 + 3)</code> はその値を表示します。",
    "「コード」を開いて「実行」を押すと、<code>print(...)</code> の結果が出力欄に現れます。計算式だけを書いた行は計算されますが、その値は表示されません。<code>#</code> から行末までのコメントは、人が読むための説明です。",
    "出力を予想してから例を実行しましょう。練習では、最初に「開始」、次に 2 と 3 の和、最後に「終了」を表示してください。",
    "print() を3回、表示したい順に書きます。",
    "print('開始')\n2 + 3  # この式の値は表示されない\nprint(2 * 3)\nprint('終了')",
    "# 開始、和、終了の順に表示する",
    "print('開始')\nprint(2 + 3)\nprint('終了')"
  ],
  [
    "名前・値・型", "代入で名前を値に結びつける",
    "変数を更新したとき、別の変数が何を指すか確かめましょう。", "代入と再代入を追う",
    "<code>depth = depth + 2</code> では右辺を先に計算し、左辺の名前を新しい値に結びつけます。整数・小数・文字列・真偽値には、それぞれ <code>int</code>、<code>float</code>、<code>str</code>、<code>bool</code> という型があります。",
    "<code>None</code> は「値が指定されていない」などを表せます。<code>type(x)</code> で型を確認できます。設定名の <code>CASE_DIR</code> のような大文字は定数として扱う慣習です。",
    "以前の水深を old に残し、depth だけ2増やして、両方の値と depth の型を表示しましょう。",
    "old = depth を更新より前に書きます。",
    "depth = 3\nold = depth\ndepth = depth + 1\nprint(old, depth, type(depth))\nprint(type(0.5), type('3'), type(True), type(None))",
    "depth = 3\n# 更新前の値を残し、水深を2増やす",
    "depth = 3\nold = depth\ndepth = depth + 2\nprint(old, depth, type(depth))"
  ],
  [
    "数値・演算・型変換", "単位を意識して計算する",
    "入力値を数値に変え、算術演算の順序を確かめましょう。", "演算の優先順位と丸め",
    "<code>+ - * /</code> は算術演算です。<code>//</code> は切り下げ除算、<code>%</code> は余り、<code>**</code> は累乗です。括弧で計算のまとまりを指定できます。",
    "<code>int('20')</code> は文字列を整数に、<code>float('0.5')</code> は小数に変えます。小数は近似値なので、比較には許容差を設けることがあります。<code>abs()</code> は絶対値を返します。",
    "文字列の流速 '0.2' と面積 40 m² から流量を計算しましょう。期待値は 8 m³/s です。",
    "流速を float() で変換してから面積を掛けます。",
    "print(2 + 3 * 4, (2 + 3) * 4)\nprint(17 // 5, 17 % 5, 2**3)\nprint(0.1 + 0.2, abs(0.1 + 0.2 - 0.3) < 1e-12)",
    "speed_text = '0.2'\narea = 40\n# 流量を計算する",
    "speed_text = '0.2'\narea = 40\nflow = float(speed_text) * area\nprint(flow)"
  ],
  [
    "文字列・メソッド・f文字列", "ファイル名を作って読み解く",
    "ファイル名や出力ラベルの中に値を組み込みましょう。", "文字列の結合、判定、整形",
    "<code>str()</code> で値を文字列にできます。文字列には <code>upper()</code> や <code>isdigit()</code> があり、<code>値.メソッド()</code> の形で呼び出します。文字列は変更できないので、<code>upper()</code> は新しい文字列を返します。",
    "<code>f'{step:03d}'</code> は整数を3桁にゼロ埋めし、<code>f'{speed:.2f}'</code> は小数点以下2桁で表示します。<code>\\n</code> はPython文字列の改行を表します。",
    "軸名 'z' を大文字に変え、時刻7と合わせて 'Z.007' を作りましょう。",
    "軸は .upper()、時刻は :03d で整形します。",
    "axis = 'x'\nstep = 12\nstamp = f'{step:03d}'\nprint(f'{axis.upper()}.{stamp}')\nprint(stamp.isdigit(), axis, str(step))",
    "axis = 'z'\nstep = 7\n# ファイル名を作る",
    "axis = 'z'\nstep = 7\nname = f'{axis.upper()}.{step:03d}'\nprint(name)"
  ],
  [
    "リスト・タプル・スライス", "並んだデータから範囲を選ぶ",
    "時刻一覧の先頭・末尾・一部を取り出しましょう。", "添字と slice オブジェクト",
    "添字は0から数えます。<code>times[-1]</code> は最後の要素、<code>times[1:3]</code> は添字1以上3未満です。<code>times[::2]</code> は1つおきです。<code>slice(1, 3)</code> は範囲指定そのものを変数にできます。",
    "リストは要素を変更でき、<code>append()</code> は末尾に追加します。タプルは要素の差し替えができず、<code>view = ('cross', 1)</code> のように値をひとまとめにできます。",
    "範囲を slice に入れて、一覧のうち10と20だけを取り出しましょう。",
    "添字1から、終点の添字3を含めずに取り出します。",
    "times = [0, 10, 20, 30]\nprint(times[0], times[-1], times[::2])\nprint(times[slice(None)])\naxis, index = ('y', 1)\nprint(axis, index)",
    "times = [0, 10, 20, 30]\n# slice を作って時刻を絞る",
    "times = [0, 10, 20, 30]\nselection = slice(1, 3)\nprint(times[selection])"
  ],
  [
    "辞書・集合・共通キー", "時刻に対応するファイルを引く",
    "辞書で名前と値を対応させ、共通する時刻を探しましょう。", "キーと値を区別する",
    "辞書の <code>d[key]</code> は値を取得し、キーが存在しないと <code>KeyError</code> になります。<code>d.get(key)</code> は既定で <code>None</code> を返します。<code>key in d</code> はキーの有無を調べます。",
    "<code>keys()</code> はキーのビュー、<code>items()</code> はキーと値の組のビューです。<code>a.keys() &amp; b.keys()</code> で共通キーを求め、<code>sorted()</code> で順番を揃えられます。",
    "SとVに共通する時刻を昇順にし、各時刻と対応する2つのファイル名を表示しましょう。",
    "共通キーの集合を sorted() に渡します。",
    "s = {0: 'S.000', 20: 'S.020'}\nprint(s[0], s.get(10))\nfor time, name in s.items():\n    print(time, name)",
    "s = {0: 'S.000', 20: 'S.020'}\nv = {10: 'V.010', 20: 'V.020', 0: 'V.000'}\n# 共通時刻からファイル名を引く",
    "s = {0: 'S.000', 20: 'S.020'}\nv = {10: 'V.010', 20: 'V.020', 0: 'V.000'}\nshared = sorted(s.keys() & v.keys())\nfor time in shared:\n    print(time, s[time], v[time])\nassert shared == [0, 20]"
  ],
  [
    "参照・変更・コピー", "同じリストを指すとどうなる？",
    "集計に使うリストを更新するとき、元データが変わるか確認しましょう。", "代入、浅いコピー、del",
    "<code>other = rows</code> はリストを複製せず、同じリストに別の名前を付けます。<code>other.append()</code> でそのリストを変更すると、<code>rows</code> からも変更が見えます。",
    "<code>rows.copy()</code> は外側のリストを複製します。内側の辞書などは共有されます。<code>del other</code> は名前の結びつきを外します。ほかから参照されるオブジェクトは使い続けられます。",
    "元のリストを保ち、コピーだけに時刻20を追加しましょう。",
    ".copy() の戻り値を別の名前に代入します。",
    "rows = [0, 10]\nother = rows\nother.append(20)\ndel other\nprint(rows)\ncopy = rows.copy()\ncopy.append(30)\nprint(rows, copy)",
    "rows = [0, 10]\n# コピー側だけに20を追加する",
    "rows = [0, 10]\nselected = rows.copy()\nselected.append(20)\nprint(rows, selected)\nassert rows == [0, 10] and selected == [0, 10, 20]"
  ],
  [
    "比較・真偽・条件分岐", "条件ごとに処理を変える",
    "未指定、基準未満、基準以上の処理を分けましょう。", "if・elif・else と短絡評価",
    "<code>==</code> は値が等しいか、<code>is</code> は同じオブジェクトかを調べます。未指定の確認は <code>x is None</code>。空のリストや0も条件では偽なので、<code>if x</code> と意味が異なります。",
    "<code>and</code> は左が偽なら右を評価せず、<code>or</code> は左が真なら右を評価しません。<code>A if 条件 else B</code> は値を選ぶ式です。<code>not</code> や <code>0 &lt;= y &lt; 3</code> も使えます。",
    "値が None なら「未設定」、0.25未満なら「基準未満」、それ以外なら「基準以上」と表示しましょう。",
    "None との大小比較を避けるため、未設定の判定を最初に書きます。",
    "threshold = None\nprint('未設定' if threshold is None else f'{threshold:.2f}')\nprint(threshold is not None and threshold > 0)",
    "value = 0.2\n# 未設定、基準未満、基準以上に分ける",
    "value = 0.2\nif value is None:\n    print('未設定')\nelif value < 0.25:\n    print('基準未満')\nelse:\n    print('基準以上')"
  ],
  [
    "for・enumerate・展開", "時刻を一件ずつ処理する",
    "順番と値を受け取り、無効な項目を飛ばしましょう。", "反復とインデントの範囲",
    "<code>for item in items</code> は一件ずつ値を取り出します。<code>enumerate()</code> は番号と値の組を返し、<code>for i, item in ...</code> で展開できます。<code>range(3)</code> は0から2を順に渡します。",
    "<code>continue</code> は次の反復へ、<code>break</code> はループの外へ進みます。<code>+=</code> は集計を更新するときに使えます。インデントを戻した文はループの終了後に実行されます。",
    "None を飛ばし、元の行番号と値を表示して、有効点数を数えましょう。",
    "continue の後ろに件数を増やす処理を書きます。",
    "for i, axis in enumerate(('x', 'y', 'z'), start=1):\n    print(i, axis)\nprint('処理終了')",
    "values = [2, None, 5]\ncount = 0\n# 元の行番号を保って集計する",
    "values = [2, None, 5]\ncount = 0\nfor i, value in enumerate(values):\n    if value is None:\n        continue\n    print(i, value)\n    count += 1\nprint(count)\nassert count == 2"
  ],
  [
    "関数・引数・戻り値", "処理を登録し、必要なときに呼ぶ",
    "入力と出力を決めて、同じ処理を何度も使いましょう。", "定義、呼び出し、ローカル変数",
    "<code>def</code> で関数を定義すると、関数本体は呼び出しまで実行されません。関数の引数や本体で代入した名前は通常ローカルです。<code>return</code> は値を返して関数を終えます。",
    "位置引数とキーワード引数を使えます。<code>def f(x, scale=1)</code> の <code>scale</code> は省略可能です。<code>return a, b</code> の戻り値はタプルで、受け取り側で展開できます。<code>return</code> がなければ <code>None</code> が返ります。",
    "有効点のリストを受け取り、件数と平均を返しましょう。空なら件数0と None を返してください。",
    "空リストを最初に判定して return すると、ゼロ除算を避けられます。",
    "def scale_value(value, scale=1):\n    \"\"\"値に倍率を掛ける。\"\"\"\n    result = value * scale\n    return result\n\nprint(scale_value(5), scale_value(5, scale=2))",
    "def summarize(values):\n    # 件数と平均を返す\n    pass\n\nprint(summarize([2, 4]), summarize([]))",
    "def summarize(values):\n    if not values:\n        return 0, None\n    return len(values), sum(values) / len(values)\n\nprint(summarize([2, 4]), summarize([]))\nassert summarize([2, 4]) == (2, 3)\nassert summarize([]) == (0, None)"
  ]
];

fundamentals.push(
  [
    "内包表記とジェネレーター", "条件で選んで集計する",
    "ループで書ける処理を、リストや辞書を作る式にまとめましょう。", "作る式と順次取り出す式",
    "<code>[v * 2 for v in values if v &gt; 0]</code> は、各値を確認してから条件を満たす値だけを変換します。<code>{v: v * 2 for v in values}</code> はキーと値から辞書を作ります。",
    "<code>g = (c.isdigit() for c in '019')</code> は、文字が数字かどうかを1つずつ調べるためのジェネレーターを作ります。<code>next(g)</code> を1回呼ぶと、最初の文字 <code>'0'</code> に対する <code>True</code> を返し、続きの位置を覚えます。2回目は <code>'1'</code>、3回目は <code>'9'</code> に対する <code>True</code> です。見本の <code>all(c.isdigit() for c in '019')</code> では、<code>all()</code> が次の結果を順に求め、3つとも真だったので <code>True</code> を返します。<code>'x19'</code> なら、最初の <code>'x'</code> で <code>False</code> が出た時点で結論が決まります。",
    "空でない数字だけの時刻文字列を選び、整数をキー、元の文字列を値にした辞書を作りましょう。",
    "空文字を先に除き、all() で各文字が半角数字か調べます。",
    "values = [3, -2, 5]\nprint([v * 2 for v in values if v > 0])\nprint({v: v * 2 for v in values})\nprint(all(c.isdigit() for c in '019'))",
    "stamps = ['007', '', 'x10', '020']\n# 有効な時刻を辞書にする",
    "stamps = ['007', '', 'x10', '020']\ntimes = {int(s): s for s in stamps if s and all(c in '0123456789' for c in s)}\nprint(times)\nassert times == {7: '007', 20: '020'}"
  ],
  [
    "並べ替えと関数を渡す", "時刻の順序を数値で揃える",
    "文字としての順番と、数字としての順番の違いを見ましょう。", "sorted の key と反復可能な値",
    "<code>sorted()</code> は反復可能な値から新しいリストを作ります。文字列は文字の順番で比較されます。<code>sorted(stamps, key=int)</code> は各文字列の整数値を比較の基準にします。",
    "<code>key=int</code> では関数自体を渡します。呼び出し結果を渡す <code>key=int(...)</code> とは働きが違います。<code>list()</code> で <code>range()</code> などの要素をリストにできます。",
    "ファイル名を末尾の時刻番号で昇順に並べましょう。",
    "def で名前から数字を取り出す関数を作り、key に渡します。",
    "stamps = ['10', '2', '1']\nprint(sorted(stamps))\nprint(sorted(stamps, key=int))\nprint(list(range(3)))",
    "names = ['S.10', 'S.2', 'S.1']\n# 末尾の時刻で並べる",
    "names = ['S.10', 'S.2', 'S.1']\ndef step(name):\n    return int(name.split('.')[-1])\n\nordered = sorted(names, key=step)\nprint(ordered)\nassert ordered == ['S.1', 'S.2', 'S.10']"
  ],
  [
    "エラーと例外処理", "失敗した場所を特定する",
    "エラーの種類と、どの文で起きたかを確認しましょう。", "raise・try・except・finally",
    "<code>SyntaxError</code> は構文に問題があるときに発生します。<code>NameError</code> や <code>ValueError</code> は実行中に現れます。トレースバックは一番下の例外名と理由を読み、その上で発生箇所を探します。",
    "<code>raise</code> でルール違反を知らせます。<code>except ValueError</code> のように処理する例外を限定できます。<code>finally</code> には成功・失敗にかかわらず実行する後始末を書きます。",
    "断面の添字を確認する関数を作り、範囲外なら ValueError を出しましょう。呼び出し側で理由を表示し、最後に必ず「確認終了」と表示します。",
    "有効範囲を 0 <= y < 3 と書きます。",
    "try:\n    print(int('河口'))\nexcept ValueError as error:\n    print(type(error).__name__, error)\nfinally:\n    print('確認終了')",
    "def check_index(y):\n    # 0〜2 の範囲を確認する\n    pass\n\n# y=4 を試し、例外と後始末を確認する",
    "def check_index(y):\n    if not 0 <= y < 3:\n        raise ValueError('y は 0〜2 を指定してください')\n    return y\n\nassert check_index(1) == 1\ntry:\n    check_index(4)\nexcept ValueError as error:\n    print(error)\nfinally:\n    print('確認終了')"
  ],
  [
    "import・属性・getattr", "他のモジュールから機能を使う",
    "名前空間とドットの意味を確認し、属性名を組み立てましょう。", "モジュール・オブジェクト・属性",
    "<code>import math as m</code> はモジュールに短い名前を付けます。<code>from math import sqrt</code> では関数を直接使えます。<code>m.pi</code> も <code>m.sqrt</code> も属性ですが、括弧を付けて呼び出せるのは後者です。",
    "<code>getattr(obj, name)</code> は文字列で属性を選びます。解析では座標軸に応じて <code>delta_x</code> などを選択します。<code>sys.path</code> はモジュールを検索する場所の一覧です。",
    "軸 'z' を使って属性名 'delta_z' を作り、格子間隔を取得しましょう。",
    "getattr(grid, f'delta_{axis}') を使います。",
    "import math as m\nfrom math import sqrt\nprint(m.pi, sqrt(9))\nprint(getattr(m, 'sqrt')(16))",
    "from types import SimpleNamespace\ngrid = SimpleNamespace(delta_x=10, delta_z=2)\naxis = 'z'\n# 軸名に対応する間隔を取得する",
    "from types import SimpleNamespace\ngrid = SimpleNamespace(delta_x=10, delta_z=2)\naxis = 'z'\nspacing = getattr(grid, f'delta_{axis}')\nprint(spacing)\nassert spacing == 2"
  ],
  [
    "パスとファイルの開閉", "読み書きする場所を指定する",
    "作業フォルダ、ファイルのパス、開いたファイルを区別しましょう。", "Path と with as",
    "<code>path = Path('demo_summary.txt')</code> で、今の作業フォルダの中の <code>demo_summary.txt</code> の場所を <code>path</code> に入れます。次の <code>path.open('w', encoding='utf-8')</code> で、ファイルがなければ作ります。同名のファイルがあれば、開いた時点で中身は空になります。",
    "<code>'w'</code> は書き込み用、<code>encoding='utf-8'</code> は日本語を含む文字を保存するための変換方法の指定です。開いたファイルは <code>as file</code> によって <code>file</code> という名前で使えます。字下げされた行で「集計開始」と書き、字下げを戻すとファイルが閉じます。最後に、ファイルがあることと読み戻した中身が <code>True 集計開始</code> と表示されます。",
    "summary.txt に「有効点数: 2」をUTF-8で書き、読み直して表示しましょう。出力欄に「有効点数: 2」と1行表示できれば成功です。",
    "最初の with は 'w' で開き、字下げした行に file.write(...) を書きます。字下げを戻し、2つ目の with では 'r' で開いて file.read() の結果を text に入れます。",
    "from pathlib import Path\npath = Path('demo_summary.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('集計開始')\nprint(path.is_file(), path.read_text(encoding='utf-8'))",
    "from pathlib import Path\npath = Path('summary.txt')\n# 書き込み、別の with で読み込む",
    "from pathlib import Path\npath = Path('summary.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('有効点数: 2')\nwith path.open('r', encoding='utf-8') as file:\n    text = file.read()\nprint(text)\nassert text == '有効点数: 2'"
  ],
  [
    "複数リソースと後始末", "必要な出力先をまとめて閉じる",
    "GIFなどの出力を任意に切り替える仕組みを、小さなファイルで練習しましょう。", "nullcontext と ExitStack",
    "<code>with</code> に渡す値は、ブロックに入るときと出るときの処理を持つコンテキストマネージャーです。<code>nullcontext(None)</code> は入ったときに None を返し、終了時は何も行いません。",
    "出力先の個数が変わるとき、<code>ExitStack</code> の <code>enter_context()</code> で複数のリソースを登録できます。途中で例外が起きても、すでに登録済みのリソースは閉じられます。",
    "変数 S と V ごとにファイルを開いて変数名を書き、with の外で両方が閉じたことを確かめましょう。",
    "辞書内包表記で、名前と stack.enter_context() の戻り値を対応させます。",
    "from contextlib import nullcontext\nfrom pathlib import Path\nwrite = False\npath = Path('optional.txt')\nwith (path.open('w') if write else nullcontext(None)) as writer:\n    if writer is not None:\n        writer.write('result')\n    print(writer is None)",
    "from contextlib import ExitStack\nfrom pathlib import Path\nnames = ('S', 'V')\n# ファイルを開いて変数名を書き、閉じたか確認する",
    "from contextlib import ExitStack\nfrom pathlib import Path\nnames = ('S', 'V')\nwith ExitStack() as stack:\n    writers = {name: stack.enter_context(Path(f'{name}.txt').open('w')) for name in names}\n    for name, writer in writers.items():\n        writer.write(name)\nprint([writer.closed for writer in writers.values()])\nassert all(writer.closed for writer in writers.values())"
  ],
  [
    "添字の組と配列マスク", "Pythonの構文を配列へつなぐ",
    "解析ノートで頻出する角括弧と論理演算子を読み分けましょう。", "タプル添字・None・要素ごとの判定",
    "<code>field[:, 1, :]</code> では複数の添字をタプルとして配列に渡します。<code>line[:, None]</code> はNumPyでは軸を1つ増やします。通常のPythonリストにこうした多次元添字を渡すことはできません。",
    "<code>and</code> と <code>or</code> は条件の真偽を判定します。NumPy配列の要素ごとの判定には <code>(a &gt; 0) &amp; (a &lt; 2)</code>、いずれかには <code>|</code>、反転には <code>~</code> を使います。比較を括弧で囲みます。",
    "配列から値が0以上2未満の要素を選び、対象外の要素も表示しましょう。",
    "条件式を & でつなぎ、対象外は ~mask で選びます。",
    "import numpy as np\nline = np.array([0, 1, 2])\nprint(line.shape, line[:, None].shape)\nprint((line == 0) | (line == 2))",
    "import numpy as np\nline = np.array([-1, 0, 1, 2])\n# 対象の要素と対象外を表示する",
    "import numpy as np\nline = np.array([-1, 0, 1, 2])\nmask = (line >= 0) & (line < 2)\nprint(line[mask], line[~mask])\nassert line[mask].tolist() == [0, 1]"
  ],
  [
    "基礎の総合演習", "時刻一覧の処理を自分で書く",
    "有効な名前を選び、複数変数の共通時刻を集計しましょう。", "仕様を関数に分けて検算する",
    "関数の入力から出力までを紙に書き出します。ここでは、各変数のファイル名一覧から「時刻 → ファイル名」の辞書を作り、共通の時刻を数値順に処理します。",
    "時刻がない入力、無効なファイル名が混じる入力、共通時刻がある入力を用意して <code>assert</code> で検算します。<code>assert</code> は学習時の検算に使い、入力値の検証には例外を使います。",
    "S.007、S.010、V.007、V.020 から共通時刻7を取り出してください。'S.log' を無視し、空リストでも動く関数にします。",
    "文字列の分割と数字判定を関数にまとめ、辞書のキーの共通部分を sorted() に渡します。",
    "names = ['S.007', 'S.log', 'V.020']\nfor name in names:\n    variable, stamp = name.split('.', 1)\n    print(variable, stamp, stamp.isascii() and stamp.isdigit())",
    "s_names = ['S.007', 'S.log', 'S.010']\nv_names = ['V.007', 'V.020']\n# 時刻からファイル名を引ける辞書を作る\n# 共通時刻を求め、空の入力でも検算する",
    "s_names = ['S.007', 'S.log', 'S.010']\nv_names = ['V.007', 'V.020']\n\ndef index_names(names):\n    indexed = {}\n    for name in names:\n        prefix, separator, stamp = name.partition('.')\n        if not separator or not stamp.isascii() or not stamp.isdigit():\n            continue\n        indexed[int(stamp)] = name\n    return indexed\n\ns_files, v_files = index_names(s_names), index_names(v_names)\nshared = sorted(s_files.keys() & v_files.keys())\nfor step in shared:\n    print(step, s_files[step], v_files[step])\nassert shared == [7]\nassert index_names([]) == {}"
  ]
);

const fileLessonExampleNotes = {
  1: "pathlib は、ファイルやフォルダの場所を扱う機能を集めたモジュールです。from pathlib import Path で、その中から場所を作る Path という名前を使えるようにします。",
  2: "Path の括弧にファイル名の文字列 'demo_summary.txt' を渡します。名前だけを渡したので、Python が今作業しているフォルダの中の場所を表します。作った場所を path に入れます。この時点ではファイルはまだ開かれません。",
  4: "file は3行目で開いた demo_summary.txt を操作するための名前です。write に文字列 '集計開始' を渡すと、ファイルにその4文字を書きます。write は書いた文字数の 4 を返しますが、この例ではどの変数にも入れず、画面にも表示しません。",
  5: [
    "字下げが戻ったので、この行を始める前に with が書き込み用のファイルを閉じます。",
    "path.is_file() が調べるのは、path の場所にファイルがあるかです。ここでは書いたファイルがあるので True が返ります。path.read_text(encoding='utf-8') は同じファイルを開き直し、書くときと同じ文字コードで中身の文字列 '集計開始' を読み、そのファイルも閉じます。",
    "print は True と '集計開始' を空白で区切り、出力欄に True 集計開始 と1行表示します。引用符は入力する文字列の範囲を示す記号です。"
  ]
};

const fileLessonSolutionNotes = {
  1: fileLessonExampleNotes[1],
  2: "Path に 'summary.txt' を渡し、今の作業フォルダの中にある summary.txt の場所を path に入れます。",
  4: "書き込み用の file に文字列 '有効点数: 2' を渡します。summary.txt の中身は、この文字列だけになります。",
  6: "file.read() の括弧を空にすると、開いた位置からファイルの末尾まで読みます。今回の読み始めは先頭なので、文字列 '有効点数: 2' 全体が戻ります。= でその結果を text に入れます。",
  7: "字下げを戻したので読み取り用の file は閉じています。6行目で取り出した文字列は text に残っています。print(text) は、出力欄に 有効点数: 2 と表示します。",
  8: "== は2つの値が等しいかを調べます。text の中身と右側の文字列は同じなので True です。assert は True を確認して先に進みます。中身が違うと AssertionError が起きます。"
};
