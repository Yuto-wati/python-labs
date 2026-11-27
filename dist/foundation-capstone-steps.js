const foundationCapstoneSteps = [
  {
    id: "fundamentals-dict-membership",
    exampleOutput: "True\nFalse",
    expected: "False\nTrue\n見つかった",
    data: [
      "辞書のキーの有無・in", "読む前に辞書のキーを確かめる",
      "キーが登録されている場合だけ、そのキーで値を読みます。", "キー in 辞書 が返す真偽値で、読み取りを分ける",
      "<p><code>時刻 in 辞書</code> は、その時刻が<strong>キー</strong>として登録されているかを調べます。あるときは <code>True</code>、ないときは <code>False</code> です。この書き方では、辞書の値は探しません。繰り返しの <code>for 時刻 in ...:</code> とは用途が違い、この式だけで真偽値が得られます。</p>",
      "<p>見本の <code>files</code> はキー <code>7</code> に文字列 <code>'S.007'</code> を対応させています。<code>7 in files</code> は <code>True</code> です。<code>'S.007' in files</code> は <code>False</code> です。その文字列は値の方にあります。存在しないキーで値を読もうとすると <code>KeyError</code> が出るので、先にキーの有無を確かめられます。</p>",
      "files にキー missing とキー selected があるかを順に表示してください。次に selected がキーとしてあるときだけ、そのキーの値を表示します。出力は False、True、見つかった の3行です。",
      "比較の左に調べるキー、右に辞書を書きます。selected の値を読む print は、if の内側に置きます。",
      "files = {7: 'S.007'}\nprint(7 in files)\nprint('S.007' in files)",
      "files = {15: '見つかった', 39: '予備'}\nmissing = 39 + 1\nselected = 15\n",
      "files = {15: '見つかった', 39: '予備'}\nmissing = 39 + 1\nselected = 15\nprint(missing in files)\nprint(selected in files)\nif selected in files:\n    print(files[selected])"
    ]
  },
  {
    id: "fundamentals-dict-key-loop",
    exampleOutput: "7\nS.007\n20\nS.020",
    expected: "[4, 9]\n[]",
    data: [
      "辞書のキーを順に読む", "辞書からキーを一つずつ取り出す",
      "for に辞書を渡したとき、各回で使えるものを確認します。", "for キー in 辞書 で、取り出したキーを使う",
      "<p>リストを <code>for</code> で読むと、中にある値が順に渡りました。辞書を <code>for time in files:</code> と読むと、<code>time</code> に入るのは辞書の<strong>キー</strong>です。各回で対応する値も使いたいときは、取り出したキーで <code>files[time]</code> を読みます。</p>",
      "<p>見本では、辞書に先に書いたキー7が1回目、キー20が2回目です。キーは登録した順に渡ります。空の辞書ではキーが一つもないので、<code>for</code> の本体は一度も動きません。</p>",
      "measurements のキーを for で一つずつ取り、空の keys リストに加えてから keys を表示してください。次に empty でも同じ手順を実行してください。出力は [4, 9] と [] の2行です。",
      "リストは for の前に用意します。for の本体では、リストの append() に、その回に受け取ったキーを渡します。",
      "files = {7: 'S.007', 20: 'S.020'}\nfor time in files:\n    print(time)\n    print(files[time])",
      "measurements = {4: '港', 9: '沖合'}\nempty = {}\n",
      "measurements = {4: '港', 9: '沖合'}\nempty = {}\nkeys = []\nfor time in measurements:\n    keys.append(time)\nprint(keys)\nempty_keys = []\nfor time in empty:\n    empty_keys.append(time)\nprint(empty_keys)"
    ]
  },
  {
    id: "fundamentals-sort-numbers",
    exampleOutput: "[2, 4, 11]\n[11, 2, 4]",
    expected: "[3, 3, 8, 12]\n[12, 3, 3, 8]",
    data: [
      "数の並べ替え・sorted()", "数を小さい順に並べたリストを作る",
      "元の記録の順番を保ったまま、別の順番で使います。", "sorted(数のリスト) の戻り値を別の名前に入れる",
      "<p><code>sorted()</code> に数のリストを渡すと、数が小さい順に並んだ新しいリストが返ります。元のリストの順番は変わりません。同じ値が2個あれば、並べ替えた結果にも2個あります。</p>",
      "<p>見本の <code>times</code> は11、2、4の順です。<code>sorted(times)</code> で受け取るリストは <code>[2, 4, 11]</code> です。元の <code>times</code> を表示すると <code>[11, 2, 4]</code> が出ます。空のリストを渡した場合は、新しい空のリストが返ります。</p>",
      "観測時刻 readings を小さい順に並べ、戻り値を ordered に入れてください。ordered と readings を順に表示します。出力は [3, 3, 8, 12] と [12, 3, 3, 8] です。",
      "並べ替えたリストは元の名前に代入し直さず、ordered に入れます。",
      "times = [11, 2, 4]\nordered = sorted(times)\nprint(ordered)\nprint(times)",
      "readings = [12, 3, 3, 8]\n",
      "readings = [12, 3, 3, 8]\nordered = sorted(readings)\nprint(ordered)\nprint(readings)"
    ]
  },
  {
    id: "fundamentals-raise-error",
    exampleOutput: "2\n空の容器は使えません",
    expected: "8\n上限を超えています",
    data: [
      "例外を起こす・raise", "受け付けない入力を呼び出し側に知らせる",
      "条件に合わない入力では、理由を付けた例外を起こします。", "raise ValueError(理由) で、その場の処理を中断する",
      "<p>呼び出し側に入力の間違いを伝えるには、<code>raise ValueError('理由')</code> と書けます。右側で理由の文字列を渡して <code>ValueError</code> を作り、<code>raise</code> で今の処理を止めます。呼び出し側に対応する <code>except ValueError</code> があれば、処理はそこへ進みます。</p>",
      "<p>見本の <code>check_count(2)</code> は、条件の <code>count &gt;= 1</code> が成り立つので、<code>return</code> で2を返します。続く <code>check_count(0)</code> は条件が <code>False</code> なので、<code>raise</code> の行へ進みます。呼び出し側で <code>error</code> に入った例外を表示すると「空の容器は使えません」が出ます。</p>",
      "check_size の本体を書いてください。size が limit 以下なら size を返し、上限を超えたら理由「上限を超えています」の ValueError を起こします。用意した呼び出しで、8、上限を超えています の2行を確かめます。",
      "有効な条件は limit >= size です。その回は return で終わります。条件を満たさなかった回が、字下げを戻した raise に進みます。",
      "def check_count(count):\n    if count >= 1:\n        return count\n    raise ValueError('空の容器は使えません')\n\nprint(check_count(2))\ntry:\n    check_count(0)\nexcept ValueError as error:\n    print(error)",
      "def check_size(size, limit):\n    # 本体をここに書く\n    pass\n\nprint(check_size(8, 8))\ntry:\n    check_size(9, 8)\nexcept ValueError as error:\n    print(error)",
      "def check_size(size, limit):\n    if limit >= size:\n        return size\n    raise ValueError('上限を超えています')\n\nprint(check_size(8, 8))\ntry:\n    check_size(9, 8)\nexcept ValueError as error:\n    print(error)"
    ]
  },
  {
    id: "fundamentals-finally-block",
    exampleOutput: "17\n記録終了",
    expected: "4\n確認終了\n時刻を読めません\n確認終了",
    data: [
      "成功時も失敗時も行う処理・finally", "例外の有無にかかわらず後始末を行う",
      "try から出るときに、毎回必要な処理を一箇所に書きます。", "finally の本体が成功と失敗の両方で動くことを確かめる",
      "<p><code>try</code> に対する <code>finally:</code> の本体は、<code>try</code> が最後まで動いた場合にも、途中で例外が起きた場合にも実行されます。<code>except</code> もある形では、その後ろで <code>try</code> と同じ位置に <code>finally:</code> を置きます。</p>",
      "<p>見本では <code>int('17')</code> が成功し、<code>except</code> を飛ばします。その後でも <code>finally</code> が動き、出力は17と「記録終了」です。入力を <code>'欠測'</code> にした場合、先に <code>except</code> が「数字に変換できません」、続いて <code>finally</code> が「記録終了」を表示します。</p>",
      "時刻を整数に変換する read_time の各呼び出しで、成功と失敗に関係なく最後に「確認終了」と表示してください。出力は 4、確認終了、時刻を読めません、確認終了 の4行です。",
      "except の本体の後ろで、半角スペースを1段戻して finally: と書きます。print はその一段右です。",
      "try:\n    print(int('17'))\nexcept ValueError:\n    print('数字に変換できません')\nfinally:\n    print('記録終了')",
      "def read_time(raw):\n    try:\n        print(int(raw))\n    except ValueError:\n        print('時刻を読めません')\n    # 両方の結果に共通する処理をここに書く\n\nread_time('4')\nread_time('欠測')",
      "def read_time(raw):\n    try:\n        print(int(raw))\n    except ValueError:\n        print('時刻を読めません')\n    finally:\n        print('確認終了')\n\nread_time('4')\nread_time('欠測')"
    ]
  },
  {
    id: "fundamentals-from-import",
    exampleOutput: "5.0",
    expected: "8.0\n3.141592653589793",
    data: [
      "モジュールから名前を選ぶ・from import", "選んだ関数や値を短い名前で使う",
      "一つのモジュールから、コードに必要な名前を選びます。", "from モジュール import 名前 で直接使える名前を作る",
      "<p><code>from math import sqrt</code> は、<code>math</code> モジュールの中の <code>sqrt</code> を取り出して、このコードで <code>sqrt</code> という名前を使えるようにします。左にモジュール名を付けず <code>sqrt(25)</code> と呼べます。</p>",
      "<p>見本では <code>sqrt(25)</code> が5.0を返し、それを表示します。この1行で取り出したのは <code>sqrt</code> なので、同じコードで <code>math.sqrt(25)</code> と書くには別に <code>import math</code> が必要です。関数だけでなく、円周率の値 <code>pi</code> も同じ形で選べます。</p>",
      "math から sqrt と pi をそれぞれ直接使えるようにしてください。sqrt に用意された area を渡して表示し、次に pi の値を表示します。出力は 8.0 と 3.141592653589793 の2行です。",
      "from math import sqrt のように1行で名前を一つ選べます。値の pi を表示するときは pi のすぐ後ろに括弧を付けません。",
      "from math import sqrt\n\nroot = sqrt(25)\nprint(root)",
      "area = 64\n",
      "area = 64\nfrom math import sqrt\nfrom math import pi\n\nprint(sqrt(area))\nprint(pi)"
    ]
  },
  {
    id: "fundamentals-text-template",
    exampleOutput: "delta_z\n水深7m",
    expected: "S.txt\n有効点数: 4",
    data: [
      "値を埋め込む文字列・f文字列", "用意された値から名前や表示文を作る",
      "文字の並びの一部に、変数の値を入れて新しい文字列を作ります。", "引用符の外に f、内側の { } に使う名前を書く",
      "<p><code>f'delta_{axis}'</code> では、引用符の直前の <code>f</code> が、波括弧の中にある式を実行する印です。<code>{axis}</code> の代わりに <code>axis</code> が指す値の文字が入ります。波括弧の外の <code>delta_</code> はそのまま残ります。</p>",
      "<p>見本では <code>axis</code> が <code>'z'</code> なので、<code>f'delta_{axis}'</code> の結果は文字列 <code>'delta_z'</code> です。<code>depth</code> が整数7のとき、<code>f'水深{depth}m'</code> は文字列 <code>'水深7m'</code> を作ります。<code>f</code> を外して普通の引用符だけにすると、波括弧の中身もそのままの文字として残ります。</p>",
      "variable の後ろに .txt を付けた文字列を filename に入れて表示してください。次に count を埋め込んだ「有効点数: 4」を message に入れて表示します。出力は S.txt と 有効点数: 4 の2行です。",
      "f と引用符は間を空けずに書きます。variable と count は埋め込む値なので、波括弧の中に置きます。",
      "axis = 'z'\ndepth = 7\nattribute = f'delta_{axis}'\nmessage = f'水深{depth}m'\nprint(attribute)\nprint(message)",
      "variable = 'S'\ncount = 4\n",
      "variable = 'S'\ncount = 4\nfilename = f'{variable}.txt'\nmessage = f'有効点数: {count}'\nprint(filename)\nprint(message)"
    ]
  },
  {
    id: "fundamentals-write-text-file",
    exampleOutput: "4",
    expected: "5",
    data: [
      "文字列を1回で保存・Path.write_text()", "文字列をUTF-8でファイルに保存する",
      "場所を表す値を用意し、その場所に保存する文字列を渡します。", "Path.write_text() に保存する文字列と文字コードを渡す",
      "<p><code>Path('note.txt')</code> は、今の作業フォルダの中にある <code>note.txt</code> の場所を表す値です。保存するには、その場所を指す <code>path</code> に対して <code>path.write_text('観測開始', encoding='utf-8')</code> を呼びます。<code>encoding</code> は文字をファイルにどう記録するかの指定です。<code>'utf-8'</code> は日本語にも使える方式です。</p>",
      "<p><code>write_text()</code> はファイルを開いて文字を書き、閉じます。その場所にファイルがなければ作り、あれば、中身を渡した文字列に置き換えます。戻り値は書いた文字数です。見本は「観測開始」を保存して、4を表示します。</p>",
      "summary という場所を表す変数を使って、用意された message をUTF-8で summary.txt に保存してください。write_text が返す文字数を表示すると5になります。",
      "ドットの左は summary です。括弧の中の最初は保存する message、次は名前付きの encoding です。",
      "from pathlib import Path\n\npath = Path('note.txt')\nsize = path.write_text('観測開始', encoding='utf-8')\nprint(size)",
      "from pathlib import Path\n\nsummary = Path('summary.txt')\nmessage = '調査を開始'\n",
      "from pathlib import Path\n\nsummary = Path('summary.txt')\nmessage = '調査を開始'\nsize = summary.write_text(message, encoding='utf-8')\nprint(size)"
    ]
  },
  {
    id: "fundamentals-read-text-file",
    exampleOutput: "河口の水深",
    expected: "沖合の観測記録\nTrue",
    data: [
      "文字列を1回で読む・Path.read_text()", "保存済みの文字を取り出す",
      "書くときと同じ文字コードで、ファイル全体を読みます。", "Path.read_text() が返す文字列を保存して使う",
      "<p><code>path.read_text(encoding='utf-8')</code> は、<code>path</code> の場所を開いてファイル全体を読み、文字列を返します。この呼び出しの中でファイルを閉じます。読みたい文字はすでにファイルにあるので、括弧には文字列の中身を渡しません。読むときは、書いたときと同じ文字コードを指定します。</p>",
      "<p>見本は、既習の <code>write_text()</code> で最初に「河口の水深」を用意します。次に <code>read_text()</code> でその文字列を取り出して <code>loaded</code> に入れます。表示するのはファイル名ではなく <code>loaded</code> の文字列です。指定した場所にファイルがなければ <code>FileNotFoundError</code> が起きます。</p>",
      "用意された report の中身をUTF-8で読み、loaded に入れて表示してください。続けて、読み取った loaded が保存した message と等しいかを表示します。出力は 沖合の観測記録、True の2行です。",
      "report.read_text の括弧に encoding='utf-8' を入れます。保存前の文字列との比較には == を使います。",
      "from pathlib import Path\n\npath = Path('measurement.txt')\npath.write_text('河口の水深', encoding='utf-8')\nloaded = path.read_text(encoding='utf-8')\nprint(loaded)",
      "from pathlib import Path\n\nreport = Path('report.txt')\nmessage = '沖合の観測記録'\nreport.write_text(message, encoding='utf-8')\n",
      "from pathlib import Path\n\nreport = Path('report.txt')\nmessage = '沖合の観測記録'\nreport.write_text(message, encoding='utf-8')\nloaded = report.read_text(encoding='utf-8')\nprint(loaded)\nprint(loaded == message)"
    ]
  },
  {
    id: "fundamentals-test-none",
    exampleOutput: "True\nFalse",
    expected: "欠測\n0",
    data: [
      "値が用意されているか・is None", "未測定と観測値0を区別する",
      "観測値の有無を表す None を見分けます。", "is None または is not None で None かどうか確かめる",
      "<p><code>None</code> は、ここでは記録する値がないことを表すために使います。<code>reading is None</code> は <code>reading</code> がその値のときに <code>True</code> です。<code>reading is not None</code> なら、数字など何か値があるときに <code>True</code> になります。</p>",
      "<p>見本の <code>empty</code> は <code>None</code> なので1回目は <code>True</code>。次の <code>measured</code> は実際に測った <code>0</code> なので、<code>measured is None</code> は <code>False</code> です。整数0を捨てず、値がない記録だけを分けられます。</p>",
      "observations を順に読み、値が None の回には「欠測」を、値がある回にはその値を表示してください。出力は 欠測、0 の2行です。",
      "for の内側で if reading is None: と比較します。else の中では、実際に読んだ reading を表示します。",
      "empty = None\nmeasured = 0\nprint(empty is None)\nprint(measured is None)",
      "observations = [None, 0]\n",
      "observations = [None, 0]\nfor reading in observations:\n    if reading is None:\n        print('欠測')\n    else:\n        print(reading)"
    ]
  },
  {
    id: "fundamentals-choose-value",
    exampleOutput: "未測定",
    expected: "記録なし\n潮位",
    data: [
      "値を選ぶ式・A if 条件 else B", "条件に応じて二つの式から値を一つ選ぶ",
      "条件を先に確かめ、選んだ側の式だけを実行します。", "A if 条件 else B の結果を名前に入れる",
      "<p><code>A if 条件 else B</code> は、まず中央の条件を判断します。<code>True</code> なら左の <code>A</code>、<code>False</code> なら右の <code>B</code> を読み、その値を式全体の答えにします。通常の <code>if</code> 文と違い、ここでは字下げの本体もコロンも使いません。</p>",
      "<p>見本の <code>available</code> は <code>False</code> なので、右側の <code>'未測定'</code> が <code>first</code> に入ります。左の <code>readings[0]</code> は読まれません。リストが空なのでこの左側を読むとエラーになりますが、選ばれなければエラーは起きません。</p>",
      "has_first が True なら empty の先頭、False なら「記録なし」を選んで表示してください。次に has_second が True なら full の先頭、False なら「記録なし」を選んで表示します。出力は 記録なし、潮位 の2行です。",
      "条件を中央に書きます。先頭を読む角括弧の位置番号は0です。",
      "readings = []\navailable = False\nfirst = readings[0] if available else '未測定'\nprint(first)",
      "empty = []\nfull = ['潮位']\nhas_first = False\nhas_second = True\n",
      "empty = []\nfull = ['潮位']\nhas_first = False\nhas_second = True\nfirst = empty[0] if has_first else '記録なし'\nsecond = full[0] if has_second else '記録なし'\nprint(first)\nprint(second)"
    ]
  },
  {
    id: "fundamentals-exit-stack",
    exampleOutput: "False\nTrue\n湾",
    expected: "True\nTrue\n水面\n水底",
    data: [
      "複数の後始末を登録・ExitStack", "開いたファイルを一つの with で閉じる",
      "同じ with の終了時に閉じる対象を、開くたびに登録します。", "stack.enter_context() に開く処理を渡し、終了時にファイルを閉じる",
      "<p><code>with ExitStack() as stack:</code> は、内側で登録した後始末を、字下げの外へ出るときにまとめて行います。<code>stack.enter_context(path.open('w', encoding='utf-8'))</code> にファイルを開いた結果を渡すと、そのファイルが登録されて、書き込みに使う値が返ります。後から登録したものが先に閉じます。内側でエラーが起きても、登録済みのファイルは閉じます。</p>",
      "<table><thead><tr><th>見本の north.txt を追う</th><th>この時点で起こること</th></tr></thead><tbody><tr><td><code>stack.enter_context(north.open('w', encoding='utf-8'))</code></td><td>north.txt を開き、with を終えるときに閉じる対象として登録します。開いたファイルが <code>north_file</code> に入ります。</td></tr><tr><td><code>north_file.write('湾')</code></td><td>湾の1文字を書き、ファイルが開いているので次の <code>print(north_file.closed)</code> は False です。</td></tr><tr><td>字下げを戻して <code>print(north_file.closed)</code></td><td>with を出る際に登録したファイルを閉じます。この行では True と表示します。</td></tr><tr><td><code>print(north.read_text(encoding='utf-8'))</code></td><td>ファイルの場所 <code>north</code> を使って読み直し、湾と表示します。</td></tr></tbody></table><p>練習では、この登録を同じ stack に二度行います。受け取るファイルの名前を二つに分けると、それぞれに書き込めます。</p>",
      "surface と bottom を書き込み用に開き、一つの ExitStack に登録して、それぞれのファイルに「水面」と「水底」を書いてください。with の外で、ファイルが閉じていることと、UTF-8 で読み戻した内容を順に表示します。出力は True、True、水面、水底 の4行です。",
      "with の内側で、開くたびに enter_context() の戻り値を別々の名前に入れます。閉じたかどうかはその名前の .closed で、内容は元の Path の read_text() で確かめます。",
      "from contextlib import ExitStack\nfrom pathlib import Path\n\nnorth = Path('north.txt')\nwith ExitStack() as stack:\n    north_file = stack.enter_context(north.open('w', encoding='utf-8'))\n    north_file.write('湾')\n    print(north_file.closed)\nprint(north_file.closed)\nprint(north.read_text(encoding='utf-8'))",
      "from contextlib import ExitStack\nfrom pathlib import Path\n\nsurface = Path('surface.txt')\nbottom = Path('bottom.txt')\n",
      "from contextlib import ExitStack\nfrom pathlib import Path\n\nsurface = Path('surface.txt')\nbottom = Path('bottom.txt')\nwith ExitStack() as stack:\n    surface_file = stack.enter_context(surface.open('w', encoding='utf-8'))\n    bottom_file = stack.enter_context(bottom.open('w', encoding='utf-8'))\n    surface_file.write('水面')\n    bottom_file.write('水底')\nprint(surface_file.closed)\nprint(bottom_file.closed)\nprint(surface.read_text(encoding='utf-8'))\nprint(bottom.read_text(encoding='utf-8'))"
    ]
  },
  {
    id: "fundamentals-ascii-text",
    exampleOutput: "True\nTrue\nTrue\nFalse",
    expected: "[7, 19]",
    data: [
      "半角の文字だけか・str.isascii()", "似た見た目の数字を区別する",
      "数に変換する前に、ファイル名の書式で使う文字だけか確かめます。", "数字の判定に isascii() を加えて、半角の数字だけを残す",
      "<p><code>文字列.isascii()</code> は、その文字列に使われている文字がすべてASCIIの範囲かを調べます。半角の <code>'7'</code>、英字や <code>'.'</code> などはその範囲ですが、全角の <code>'７'</code> は外です。この判定だけでは英字も通り、空文字列にも <code>True</code> になるので、数字かどうかは既習の <code>isdigit()</code> で続けて調べます。</p>",
      "<p>見本の半角 <code>'7'</code> は <code>isdigit()</code> でも <code>isascii()</code> でも <code>True</code> です。全角の <code>'７'</code> は最初の <code>isdigit()</code> では <code>True</code>、<code>isascii()</code> では <code>False</code> です。二つの <code>if</code> を重ねれば、外側の条件を通った場合だけ、内側の条件を調べられます。</p>",
      "stamps を順に読み、半角数字だけで書かれたラベルを int() で変換して、用意した numbers に加えてください。空文字列、全角数字、数字以外が混ざるラベルは除きます。出力は [7, 19] です。",
      "先に isascii() の条件を書き、その本体にもう一つの if を書きます。int() で変換するのは、両方の条件を通ったときだけです。",
      "plain = '7'\nwide = '７'\nprint(plain.isdigit())\nprint(plain.isascii())\nprint(wide.isdigit())\nprint(wide.isascii())",
      "stamps = ['007', '８', '', 'x5', '19']\nnumbers = []\n",
      "stamps = ['007', '８', '', 'x5', '19']\nnumbers = []\nfor stamp in stamps:\n    if stamp.isascii():\n        if stamp.isdigit():\n            numbers.append(int(stamp))\nprint(numbers)"
    ]
  },
  {
    id: "fundamentals-assert-result",
    exampleOutput: "検算を通過",
    expected: "検算を通過",
    data: [
      "予想どおりの値か・assert", "自分のコードを既知の入力で検算する",
      "答えが分かっている入力を使って、処理に間違いがないか確かめます。", "assert に正しいはずの条件を書き、違えば止まるようにする",
      "<p><code>assert 条件</code> は、条件の値を調べます。<code>True</code> なら何も表示せず次の行へ進みます。<code>False</code> なら <code>AssertionError</code> が起き、実行が止まります。答えが前もって分かっている入力を用意し、計算の結果が <code>==</code> で予想と等しいかを検算できます。</p>",
      "<p>見本で <code>sorted([9, 3])</code> は <code>[3, 9]</code> です。この二つのリストを <code>==</code> で比べると、値と順番が等しいので <code>True</code> になります。次の行で「検算を通過」と表示します。答えを <code>[9, 3]</code> と書いた場合は比較が <code>False</code> になり、<code>print</code> までは進みません。</p>",
      "用意した add_two を、入力が0のときと、入力が11のときで検算してください。呼び出しが返す値はそれぞれ2と13です。両方が期待どおりなら、最後に「検算を通過」と1行だけ表示します。",
      "それぞれの呼び出しの戻り値について assert を1行書きます。値を等しいか比べる記号は == です。",
      "ordered = sorted([9, 3])\nassert ordered == [3, 9]\nprint('検算を通過')",
      "def add_two(amount):\n    return amount + 2\n\n",
      "def add_two(amount):\n    return amount + 2\n\nassert add_two(0) == 2\nassert add_two(11) == 13\nprint('検算を通過')"
    ]
  }
];
