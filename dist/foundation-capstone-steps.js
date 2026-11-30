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

const flowLessonLink = (id, label) => ["index.html?lesson=fundamentals-" + id, label];
const flowApiLink = (name, label) => ["index.html?lesson=api-lesson&amp;api=" + name, label];
const virtualFileNote = "<p>この練習のファイルは、ブラウザの中にあるPythonの作業場所に作られます。スマホのファイルを選ぶ必要はありません。</p>";
const guidedFlowLessons = [
  {
    id:"except-as", prior:["exceptions","例外が出たときに except へ進む"],
    title:"except … as で失敗の詳しい内容を受け取る", goal:"何を読めなかったかを、その場で画面に出す",
    rule:"except ValueError as error: と書くと、ValueError が起きてそこへ進んだとき、失敗の情報を error で使えます。print(error) はそのメッセージを表示します。",
    compare:"except ValueError: だけでも失敗を受け止められます。as error を足すと、読み取れなかった入力など、今回の詳しい内容を使えます。",
    trace:"int('欠測') では文字列 '欠測' を整数にできません。except の error に、整数にできなかった理由が入ります。print('変換失敗') が1行目を出し、print(error) が次の行にその理由を出します。",
    question:"見本の except の後で、字下げを戻して print(error) と書くと、まだ error を使えますか？",
    prediction:"<code>NameError: name 'error' is not defined</code> が出ます。except の終了時に as で受け取った名前は消えます。後でも使うなら、内側で message = str(error) など別の名前へ保存します。",
    task:"raw を int に渡します。ValueError を error で受け取り、「読めない値 12.5」と次の行に invalid literal for int() with base 10: '12.5' を表示してください。",
    hint:"except ValueError as error: の内側で print('読めない値', raw) と print(error) を別々に書きます。",
    demo:"try:\n    int('欠測')\nexcept ValueError as error:\n    print('変換失敗')\n    print(error)", demoOutput:"変換失敗\ninvalid literal for int() with base 10: '欠測'",
    input:"raw = '12.5'\n",
    solution:"raw = '12.5'\ntry:\n    int(raw)\nexcept ValueError as error:\n    print('読めない値', raw)\n    print(error)", output:"読めない値 12.5\ninvalid literal for int() with base 10: '12.5'"
  },
  {
    id:"except-several", prior:["except-as","種類が合う except へ進む"],
    title:"except を並べ、失敗の種類ごとに対応する", goal:"整数にできない場合と0で割った場合を別々に知らせる",
    rule:"except が複数ある場合は上から調べ、発生した例外に合う最初の一つだけを実行します。書いた例外の種類を親に持つ例外も、それに合います。",
    compare:"整数にできない ValueError 用の文章と、0で割れない ZeroDivisionError 用の文章を、異なる except に置けます。",
    trace:"raw が '欠測' の回は int(raw) で止まり、ValueError 用の文を表示します。raw が '0' の回は int が0を返し、10 / count で止まり、ZeroDivisionError 用の文を表示します。",
    question:"先頭に except Exception: を追加すると、これらの失敗はどの except に届きますか？",
    prediction:"どちらも最初の except Exception に届きます。二つとも Exception を親に持つ種類だからです。種類別の処理を先に置くと、それぞれに届きます。",
    task:"用意された ratio(raw) の続きを書きます。整数への変換で失敗したら「件数を読めない」、0で割ったら「0件」、計算できたら答えを返します。'x'、'0'、'4' の順に渡し、件数を読めない、0件、5.0 を別々の行に表示します。",
    hint:"try の内側で count = int(raw)、次に return 20 / count と書きます。その下に二種類の except を同じ字下げで並べます。",
    demo:"for raw in ['欠測', '0']:\n    try:\n        count = int(raw)\n        print(10 / count)\n    except ValueError:\n        print('文字を読めない')\n    except ZeroDivisionError:\n        print('割れない')", demoOutput:"文字を読めない\n割れない",
    input:"inputs = ['x', '0', '4']\n",
    solution:"inputs = ['x', '0', '4']\n\ndef ratio(raw):\n    try:\n        count = int(raw)\n        return 20 / count\n    except ValueError:\n        return '件数を読めない'\n    except ZeroDivisionError:\n        return '0件'\n\nfor raw in inputs:\n    print(ratio(raw))", output:"件数を読めない\n0件\n5.0"
  },
  {
    id:"except-tuple", prior:["except-several","失敗の種類で処理を分ける"],
    title:"except (A, B) で複数の種類を一か所で受け止める", goal:"別々の失敗に同じ対応が必要な場合、処理を一か所に書く",
    rule:"except (ValueError, ZeroDivisionError): は、括弧の中のどちらかに当てはまった場合に、同じ本体へ進みます。二つの種類はカンマで区切ります。",
    compare:"異なる対応をしたければ except を二行に分けます。同じ知らせ方や同じ戻り値を使うときは一つにまとめられます。",
    trace:"'x' では int で ValueError、'0' では8を0で割って ZeroDivisionError です。両方とも同じ except へ進み、返された None が呼び出す側で表示されます。",
    question:"見本の例外の組から ZeroDivisionError を外して '0' を渡すとどうなりますか？",
    prediction:"<code>ZeroDivisionError: division by zero</code> が呼んだ場所へ伝わります。int('0') は0を返しますが、8を0では割れません。0件を欠測扱いするなら、組へ ZeroDivisionError を戻します。",
    task:"read_sample(records, key) を書きます。records[key] の値を int に変えて返し、キーが無い KeyError と内容を読めない ValueError は一つの except で None を返します。用意された辞書へ 'a'、'b'、'c' を順に問い合わせ、None、8、None を表示します。",
    hint:"try で data = records[key] と return int(data) を行います。except の括弧には KeyError と ValueError を書きます。",
    demo:"def rate(raw):\n    try:\n        count = int(raw)\n        return 8 / count\n    except (ValueError, ZeroDivisionError):\n        return None\n\nfor raw in ['x', '0']:\n    print(rate(raw))", demoOutput:"None\nNone",
    input:"records = {'a': '欠測', 'b': '8'}\n",
    solution:"records = {'a': '欠測', 'b': '8'}\n\ndef read_sample(records, key):\n    try:\n        data = records[key]\n        return int(data)\n    except (KeyError, ValueError):\n        return None\n\nfor key in ['a', 'b', 'c']:\n    print(read_sample(records, key))", output:"None\n8\nNone"
  },
  {
    id:"try-else", prior:["finally-block","成功・失敗にかかわらず最後の処理を行う"],
    title:"try の else は処理を正常に終えたときに動く", goal:"失敗する可能性のある行と、成功した後の行を分ける",
    rule:"try の中が例外も途中終了もなく最後まで進んだ場合だけ、except の後の else に入ります。その場合は except の中を飛ばします。",
    compare:"else は正常に進んだとき用です。finally は、try やそれに続く処理から出るときに行います。else で起きた例外は同じ組の except では受け止めません。",
    trace:"int('7') が7を返して number に入ります。except を飛ばし、else の print は7 + 2の9を出します。その後 finally が「終了」を出します。",
    question:"見本で '7' が '欠測' なら、何が表示されますか？",
    prediction:"「欠測」、続いて「終了」です。int で例外が起きるので except に進み、9を表示する else は動きません。finally は動きます。",
    task:"inputs の各文字を int に変えます。try の中では変換だけを行い、失敗は「読めない」と表示します。成功なら else の中だけで10を足して表示します。出力は13、読めない、10です。",
    hint:"for の中に try、except、else を同じ字下げで並べます。int は try の内側、print(number + 10) は else の内側です。",
    demo:"try:\n    number = int('7')\nexcept ValueError:\n    print('欠測')\nelse:\n    print(number + 2)\nfinally:\n    print('終了')", demoOutput:"9\n終了",
    input:"inputs = ['3', 'x', '0']\n",
    solution:"inputs = ['3', 'x', '0']\nfor raw in inputs:\n    try:\n        number = int(raw)\n    except ValueError:\n        print('読めない')\n    else:\n        print(number + 10)", output:"13\n読めない\n10"
  },
  {
    id:"exception-propagation", prior:["except-several","発生した例外に合う処理を選ぶ"],
    title:"関数で受け止めない例外は呼び出した場所に届く", goal:"例外が起きた行と、例外を受け止める行を区別する",
    rule:"関数の途中で例外が出て、その関数で受け止めなければ、実行中の呼び出しを中断して呼んだ場所へ伝えます。そこに合う except があれば、その本体が動きます。",
    compare:"return は普通の値を呼び出した式へ渡します。例外が伝わる場合は、式の答えが得られず、= の左にも普通の値は入りません。",
    trace:"read_depth('欠測') で raw は '欠測' です。int(raw) が ValueError を出し、後の行を飛ばします。外側の read_depth(...) の行も途中で中断し、外の except が「読み取り不能」を表示します。",
    question:"外の except も無くしたら、Traceback（止まるまでに通った行の記録）はどの順に並びますか？",
    prediction:"この例なら外で read_depth を呼ぶ行、その下に関数内の int(raw) の行です。最後は <code>ValueError: invalid literal for int() with base 10: '欠測'</code> です。最後の原因を直すなら int に渡す文字を確かめます。欠測として処理するなら外に except を置きます。",
    task:"用意された count_depths を records の各地点名で呼びます。名前が無い場合の KeyError は呼び出す側で受け止め、「未登録」と表示してください。出力は4、未登録です。",
    hint:"関数の本体は変えません。for の内側で try を書き、呼び出しと表示をその中に置きます。",
    demo:"def read_depth(raw):\n    number = int(raw)\n    return number\n\ntry:\n    result = read_depth('欠測')\n    print(result)\nexcept ValueError:\n    print('読み取り不能')", demoOutput:"読み取り不能",
    input:"def count_depths(site):\n    return counts[site]\n\ncounts = {'河口': 4}\nrecords = ['河口', '沖合']\n",
    solution:"def count_depths(site):\n    return counts[site]\n\ncounts = {'河口': 4}\nrecords = ['河口', '沖合']\nfor site in records:\n    try:\n        total = count_depths(site)\n        print(total)\n    except KeyError:\n        print('未登録')", output:"4\n未登録"
  },
  {
    id:"reraise", prior:["exception-propagation","受け止めないと呼び出した場所へ例外が伝わる"],
    title:"except 内で raise だけを書き、同じ例外を伝える", goal:"失敗を知らせてから、外側に対応を任せる",
    rule:"except の中で処理している例外を、raise だけでもう一度出せます。新しい例外を作らず、失敗の種類とメッセージを外へ伝えます。",
    compare:"except の最後までそのまま進むと、受け止めた失敗は外に伝わりません。raise で終えれば、合う外側の except が実行されます。",
    trace:"int('欠測') が ValueError を出します。内側で「変換を記録」を表示し、raise がその ValueError を出し直します。外側の ValueError に合い、「呼び出し側で終了」が出ます。",
    question:"見本の raise を消したら、外側の「呼び出し側で終了」は出ますか？",
    prediction:"出ません。内側で失敗を受け止めたまま関数が終わり、外側には例外が届きません。",
    task:"用意された lookup の except の中で、名前が登録されていないことを「未登録を記録」と表示し、同じ KeyError を外に伝えます。用意された呼び出しの「集計を終了」と合わせて2行を表示してください。",
    hint:"except の print の直後、同じ字下げで raise とだけ書きます。",
    demo:"def parse(raw):\n    try:\n        return int(raw)\n    except ValueError:\n        print('変換を記録')\n        raise\n\ntry:\n    parse('欠測')\nexcept ValueError:\n    print('呼び出し側で終了')", demoOutput:"変換を記録\n呼び出し側で終了",
    input:"def lookup(records, key):\n    try:\n        return records[key]\n    except KeyError:\n        pass\n\ntry:\n    lookup({'河口': 4}, '沖合')\nexcept KeyError:\n    print('集計を終了')",
    solution:"def lookup(records, key):\n    try:\n        return records[key]\n    except KeyError:\n        print('未登録を記録')\n        raise\n\ntry:\n    lookup({'河口': 4}, '沖合')\nexcept KeyError:\n    print('集計を終了')", output:"未登録を記録\n集計を終了"
  },
  {
    id:"raise-from", prior:["reraise","受け止めた失敗を外側に伝える"],
    title:"raise … from … で、新しい説明と元の原因をつなぐ", goal:"作業全体の失敗を伝えながら、細かい原因を残す",
    rule:"raise 新しい例外 from 元の例外 と書くと、新しい例外を出すときに、何がその直接の原因だったかを一緒に記録します。",
    compare:"raise だけなら最初の種類と文章を伝えます。raise RuntimeError('集計できません') from error なら、集計が失敗したことを外側が読み取れ、元の原因も残ります。",
    trace:"read_limit('欠測') では int が ValueError を出し、error に入ります。そこから RuntimeError('水深設定を読めません') を作って出し、outer に入ります。用意した __cause__ は、from で結んでおいた元の例外です。二つの print は二つの説明を表示します。",
    question:"外の except が無い場合、止まるまでの画面にはどちらの例外が現れますか？",
    prediction:"両方です。最初に int で失敗した ValueError、その後に「直接の原因」としてつながった RuntimeError が表示されます。設定を直すには先に出た ValueError の入力を見ます。",
    task:"辞書から開始時刻を読む start_time の except を完成させます。KeyError を cause で受け、RuntimeError('開始時刻の設定がありません') を原因付きで出してください。2行目に 'start' が表示されます。",
    hint:"raise RuntimeError('開始時刻の設定がありません') from cause の一行を except の中に置きます。",
    demo:"def read_limit(raw):\n    try:\n        return int(raw)\n    except ValueError as error:\n        raise RuntimeError('水深設定を読めません') from error\n\ntry:\n    read_limit('欠測')\nexcept RuntimeError as outer:\n    print(outer)\n    print(outer.__cause__)", demoOutput:"水深設定を読めません\ninvalid literal for int() with base 10: '欠測'",
    input:"def start_time(options):\n    try:\n        return options['start']\n    except KeyError as cause:\n        pass\n\ntry:\n    start_time({'stop': 30})\nexcept RuntimeError as error:\n    print(error)\n    print(error.__cause__)",
    solution:"def start_time(options):\n    try:\n        return options['start']\n    except KeyError as cause:\n        raise RuntimeError('開始時刻の設定がありません') from cause\n\ntry:\n    start_time({'stop': 30})\nexcept RuntimeError as error:\n    print(error)\n    print(error.__cause__)", output:"開始時刻の設定がありません\n'start'"
  },
  {
    id:"custom-exception", prior:["inheritance","class 子(親) で型を受け継ぐ"],
    title:"class 名前(ValueError) で自分の失敗の種類を作る", goal:"格子の不一致だけを見分け、専用の文章を出す",
    rule:"class GridError(ValueError): と書くと、ValueError の扱い方を受け継いだ新しい種類の例外を作れます。raise GridError('列数を確認') のように、自分の種類で失敗を知らせます。",
    compare:"ValueError は値の問題を広く表します。GridError という専用の名前にすると、except GridError で格子の問題だけを選べます。",
    trace:"wanted=3、actual=2 なので二つの列数は一致しません。raise で GridError が作られ、その型を選ぶ except に進み、画面に「列数を確認」が出ます。",
    question:"見本の except GridError を except ValueError に変えても受け止められますか？",
    prediction:"はい。GridError は ValueError の子です。この書き方では、ほかの種類の ValueError も受け止めます。",
    task:"DepthError を ValueError から作ります。用意された check(depth) の負の水深の分岐から DepthError('水深が負です') を出してください。呼び出し側で DepthError だけを受けて文章を表示します。",
    hint:"例外クラスの本体には pass を置けます。呼ぶ側は except DepthError as error: の中で print(error) を使います。",
    demo:"class GridError(ValueError):\n    pass\n\nwanted = 3\nactual = 2\ntry:\n    if actual != wanted:\n        raise GridError('列数を確認')\nexcept GridError as error:\n    print(error)", demoOutput:"列数を確認",
    input:"def check(depth):\n    if depth < 0:\n        pass\n\nsample = -2\n",
    solution:"class DepthError(ValueError):\n    pass\n\ndef check(depth):\n    if depth < 0:\n        raise DepthError('水深が負です')\n\nsample = -2\ntry:\n    check(sample)\nexcept DepthError as error:\n    print(error)", output:"水深が負です"
  },
  {
    id:"broad-except-pitfall", prior:["custom-exception","親の種類で受け止めると複数の子が当てはまる"],
    title:"except Exception を使うと、想定外の書き間違いも隠れる", goal:"普通に起こりうる失敗に絞って例外を扱う",
    rule:"except Exception: は多くの例外をまとめて受け止めます。名前を書き間違えた場合もそこへ進むため、失敗の理由が画面に出ないまま続くことがあります。",
    compare:"except ValueError: は int が文字を読めないような失敗を扱えます。NameError は受け止めないので、つづりの問題は表示されます。種類を書かない except: はさらに広く、終了操作に関係する例外も受け止めます。",
    trace:"見本の読み取りでは raw='7' を用意しましたが、次の行の row は定義されていません。NameError が出たのに、広い except が受け止めるため「記録なし」だけが出ます。",
    question:"見本の except を except ValueError にだけ変えると、どうなりますか？",
    prediction:"<code>NameError: name 'row' is not defined. Did you mean: 'raw'?</code> が表示され、<code>int(row)</code> の行で止まります。Pythonは、用意済みでつづりが近い <code>raw</code> を候補に挙げています。<code>int(raw)</code> に直すと、文字列 <code>'7'</code> が <code>int</code> に渡り、整数の <code>7</code> が返ります。",
    task:"練習の read_measurement を直します。用意された raw を int に渡し、整数にできない ValueError だけは「欠測」を返してください。'8' と 'x' で呼び、8、欠測を表示します。",
    hint:"int(reading) の reading はこの関数に無い名前です。例外の種類は、入力が文字で読めない場合の ValueError に絞ります。",
    demo:"raw = '7'\ntry:\n    depth = int(row)\n    print(depth)\nexcept Exception:\n    print('記録なし')", demoOutput:"記録なし",
    input:"def read_measurement(raw):\n    try:\n        return int(reading)\n    except Exception:\n        return '欠測'\n",
    solution:"def read_measurement(raw):\n    try:\n        return int(raw)\n    except ValueError:\n        return '欠測'\n\nfor raw in ['8', 'x']:\n    print(read_measurement(raw))", output:"8\n欠測"
  },
  {
    id:"with-protocol", prior:["methods","対象を受け取るメソッドを定義する"],
    title:"with の入口で __enter__ が動き、as が結果を受け取る", goal:"with の中で使う名前に何が入るか説明する",
    rule:"with 対象 as 名前: に進むと、Python は対象の型が持つ __enter__ を呼びます。返った値が as の右の名前に入ります。with の対象には、出るときの __exit__ も用意します。",
    compare:"普通の代入 x = 対象 なら対象そのものが x に入ります。with 対象 as x では、__enter__ の戻り値が x に入ります。",
    trace:"with Prepare() as note: では、最初に Prepare の値を作ります。その値に対する __enter__ が「開始」を出し、'観測準備' を返します。note はその文字列なので、内側の print で「観測準備」が見えます。",
    question:"見本の __enter__ の return 行を取り除いた場合、print(note) は何を出しますか？",
    prediction:"None です。値を返す return がなければ戻り値は None になり、as の右の note に入ります。",
    task:"用意された StartReading の __enter__ の最後で「計測開始」を返します。with でその値を label に受け、内側の print で表示してください。",
    hint:"__enter__ で print を使って表示する代わりに、return '計測開始' を書きます。",
    demo:"class Prepare:\n    def __enter__(self):\n        print('開始')\n        return '観測準備'\n    def __exit__(self, kind, error, trace):\n        pass\n\nwith Prepare() as note:\n    print(note)", demoOutput:"開始\n観測準備",
    input:"class StartReading:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        pass\n\nwith StartReading() as label:\n    print(label)",
    solution:"class StartReading:\n    def __enter__(self):\n        return '計測開始'\n    def __exit__(self, kind, error, trace):\n        pass\n\nwith StartReading() as label:\n    print(label)", output:"計測開始"
  },
  {
    id:"with-exit", prior:["with-protocol","入口が動いてから内側へ入る"],
    title:"with の出口の __exit__ は、内側で失敗しても動く", goal:"例外が起きても片付けを行う処理を定義する",
    rule:"with の中に入った後は、内側から出るときに Python が __exit__ を呼びます。動作中に例外で出る場合も呼び、メソッドにその型・例外・止まるまでの行の情報を渡します。",
    compare:"普通に出るときはこの三つは None です。例外の場合に __exit__ が None を返すと、片付けの後で例外が外側へ伝わります。",
    trace:"with の内側で「計測」を出してから int('欠測') が ValueError を出します。__exit__ の kind は ValueError の型、error はその例外です。「片付け」を出した後、外側の except が「変換失敗」を出します。",
    question:"見本の int('欠測') を int('4') に変えると、三つの表示はどうなりますか？",
    prediction:"「計測」「片付け」の二つだけです。例外はないので、__exit__ は三つの None を受け取り、外の except には進みません。",
    task:"用意された CheckSignal の出口で「受信終了」を表示します。受信する場所で KeyError が起こるので、信号を読む、受信終了、記録なしの3行をその順に確認してください。",
    hint:"表示を足すのは def __exit__(...) の中です。戻り値を指定せず、例外は外へ伝えます。",
    demo:"class Finish:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        print('片付け')\n\ntry:\n    with Finish():\n        print('計測')\n        int('欠測')\nexcept ValueError:\n    print('変換失敗')", demoOutput:"計測\n片付け\n変換失敗",
    input:"class CheckSignal:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        pass\n\ntry:\n    with CheckSignal():\n        print('信号を読む')\n        readings = {}\n        readings['河口']\nexcept KeyError:\n    print('記録なし')",
    solution:"class CheckSignal:\n    def __enter__(self):\n        pass\n    def __exit__(self, kind, error, trace):\n        print('受信終了')\n\ntry:\n    with CheckSignal():\n        print('信号を読む')\n        readings = {}\n        readings['河口']\nexcept KeyError:\n    print('記録なし')", output:"信号を読む\n受信終了\n記録なし",
    links:[flowLessonLink("exception-propagation","片付けの後で例外が外に届く流れを読む")]
  },
  {
    id:"open-read-mode", prior:["files","with の中でファイルを読んだり書いたりする"],
    title:"open の 'r' で、すでにあるファイルを読む", goal:"保存済みの文字列を取り出すモードを選ぶ",
    rule:"open(場所, 'r', encoding='utf-8') は、その場所にあるファイルの中身を読むために開きます。read() で文字列を取り出します。既定のモードも 'r' です。",
    compare:"'r' では内容を消したり書き換えたりしません。'w' は書くためのモードで、前の内容が残りません。" + virtualFileNote,
    trace:"chart.txt には先に '河口' が入っています。open に場所と 'r' を渡し、読み取り用に開いた値を file に受けます。file.read() が '河口' を返し、print が表示します。",
    question:"見本のファイル名を、その場にない absent-note.txt に変えると？",
    prediction:"<code>FileNotFoundError: [Errno 2] No such file or directory: 'absent-note.txt'</code> が出ます。読むモードは新規作成をしません。名前を存在する chart.txt に戻します。",
    task:"用意された station.txt を 'r' で開いて文字列を note に読みます。「沖合 8」を表示してください。",
    hint:"with open(path, 'r', encoding='utf-8') as file: と書き、内側で note = file.read() を行います。",
    demo:"from pathlib import Path\npath = Path('chart.txt')\npath.write_text('河口', encoding='utf-8')\nwith open(path, 'r', encoding='utf-8') as file:\n    report = file.read()\nprint(report)", demoOutput:"河口",
    input:"from pathlib import Path\npath = Path('station.txt')\npath.write_text('沖合 8', encoding='utf-8')\n",
    solution:"from pathlib import Path\npath = Path('station.txt')\npath.write_text('沖合 8', encoding='utf-8')\nwith open(path, 'r', encoding='utf-8') as file:\n    note = file.read()\nprint(note)", output:"沖合 8",
    links:[flowApiLink("builtins.open","辞書で open の各モードを読む")]
  },
  {
    id:"open-modes", prior:["open-read-mode","読み取りの 'r' は元の内容を残す"],
    title:"open の 'w' は、開く時点で前の内容を空にする", goal:"前の下書きを消し、最終版だけを書く",
    rule:"open(場所, 'w', ...) は、なければ新しいファイルを作ります。すでにあるなら、開いた時点で中身を空にします。write を一度も呼ばない場合も空になります。",
    compare:"'r' は読むために開くだけです。'w' は新しい内容だけを入れたいときに使います。" + virtualFileNote,
    trace:"最初の 'w' で stage.txt を開き「仮」を書きます。二度目の 'w' で前の「仮」が消えます。そこで「確定」を書くため、最後の read_text は「確定」だけを返します。",
    question:"二度目の with の本体を pass に変えると、残る文字は何ですか？",
    prediction:"空文字列です。書かなくても、二度目の open の時点で「仮」は消えています。",
    task:"用意された report.txt には「未確定」が入っています。'w' で開いて「確認済み 7」に置き換え、read_text で表示してください。",
    hint:"with open(path, 'w', encoding='utf-8') as file: の中に file.write('確認済み 7') を置きます。",
    demo:"from pathlib import Path\npath = Path('stage.txt')\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write('仮')\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write('確定')\nprint(path.read_text(encoding='utf-8'))", demoOutput:"確定",
    input:"from pathlib import Path\npath = Path('report.txt')\npath.write_text('未確定', encoding='utf-8')\n",
    solution:"from pathlib import Path\npath = Path('report.txt')\npath.write_text('未確定', encoding='utf-8')\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write('確認済み 7')\nprint(path.read_text(encoding='utf-8'))", output:"確認済み 7",
    links:[flowApiLink("builtins.open","辞書で open の書き込みモードを読む")]
  },
  {
    id:"open-append-mode", prior:["open-modes","ファイルを開く二つのモードを比べる"],
    title:"open の 'a' で、前の文字を残して後ろに足す", goal:"すでにある観測ログの最後へ次の観測を追加する",
    rule:"open(場所, 'a', ...) は、元の内容を残したまま、最後に書き足すために開きます。まだそのファイルがなければ、新しく作ります。",
    compare:"'w' は全体を書き直すとき、'a' は次の記録を追加するときです。どちらも write の引数に、実際に追加する文字を渡します。" + virtualFileNote,
    trace:"notes.txt には最初に「観測」があります。'a' で開き write('完了') を行うと、そのすぐ後へ「完了」が続きます。read_text の答えは「観測完了」です。",
    question:"見本の 'a' を 'w' にしたら最後の表示はどうなりますか？",
    prediction:"「完了」だけです。open が先に「観測」を消してから、「完了」を書くためです。",
    task:"用意された history.txt は「朝」に続けて改行を持っています。既存の行を残し、次の行に「昼」を書き足してください。全体を読み、朝、昼がその順で2行表示されることを確認します。",
    hint:"'a' で開き、file.write('昼') を行います。この入力はすでに末尾に改行があるので、昼は次の行に入ります。",
    demo:"from pathlib import Path\npath = Path('notes.txt')\npath.write_text('観測', encoding='utf-8')\nwith open(path, 'a', encoding='utf-8') as file:\n    file.write('完了')\nprint(path.read_text(encoding='utf-8'))", demoOutput:"観測完了",
    input:"from pathlib import Path\npath = Path('history.txt')\npath.write_text('朝\\n', encoding='utf-8')\n",
    solution:"from pathlib import Path\npath = Path('history.txt')\npath.write_text('朝\\n', encoding='utf-8')\nwith open(path, 'a', encoding='utf-8') as file:\n    file.write('昼')\nprint(path.read_text(encoding='utf-8'))", output:"朝\n昼",
    links:[flowApiLink("builtins.open","辞書で open の追記モードを読む")]
  },
  {
    id:"read-lines", prior:["open-read-mode","読み取り用にファイルを開く"],
    title:"for line in file で一行ずつ読む", goal:"ファイルの各行から値を取り出し、数字にする",
    rule:"for line in 読み取り用のファイル: と書くと、一行の文字が line に順に入ります。保存時にその行の最後に改行があれば、読み取った文字列の最後にも改行が残ります。",
    compare:"read() は全体を一つの文字列で返します。for は一行ずつ次の処理に使えます。strip() で両端の空白と改行を外せます。" + virtualFileNote,
    trace:"texts.txt は '4\\n9\\n12' です。1回目の line は '4\\n'、2回目は '9\\n'、3回目は '12' です。repr が改行を \\n の文字で見せるので、最後の行にだけ無いことが分かります。",
    question:"同じファイルを空にしてから読むと、for が line を受け取るのは何回ですか？",
    prediction:"0回です。空ファイルは読める一行がなく、for の本体を実行しません。",
    task:"用意された depths.txt を開き、for で一行ずつ取り出します。各行に strip() を使って両端の空白と改行を落とし、int で整数に変えます。合計19を表示してください。",
    hint:"with の内側に for line in file: を置きます。for の中で clean = line.strip()、次に int(clean) を使います。",
    demo:"from pathlib import Path\npath = Path('texts.txt')\npath.write_text('4\\n9\\n12', encoding='utf-8')\nwith open(path, 'r', encoding='utf-8') as file:\n    for line in file:\n        print(repr(line))", demoOutput:"'4\\n'\n'9\\n'\n'12'",
    input:"from pathlib import Path\npath = Path('depths.txt')\npath.write_text(' 8 \\n 11 ', encoding='utf-8')\ntotal = 0\n",
    solution:"from pathlib import Path\npath = Path('depths.txt')\npath.write_text(' 8 \\n 11 ', encoding='utf-8')\ntotal = 0\nwith open(path, 'r', encoding='utf-8') as file:\n    for line in file:\n        clean = line.strip()\n        total = total + int(clean)\nprint(total)", output:"19",
    links:[flowLessonLink("str-strip","文字列の両端を整える strip を読む")]
  },
  {
    id:"write-newline", prior:["open-modes","書き込み用としてファイルを開く"],
    title:"write() では、必要な改行も自分で書く", goal:"複数の記録を別の行に保存する",
    rule:"file.write(文字列) は、括弧に渡した文字の並びをそのまま書き、最後に改行を追加しません。次の行を始めたいときは、文字列の中に改行の \\n を入れます。",
    compare:"print('文字', file=file) は普通は末尾に改行も書きます。write('文字') が書くのは括弧に入れた文字だけです。" + virtualFileNote,
    trace:"最初の write('朝') が文字『朝』を一つ書きます。次の write('昼') がそのすぐ後に続きます。まとめて読むと '朝昼' の一行です。",
    question:"最初の呼び出しを write('朝\\n') に変えると、どう見えますか？",
    prediction:"「朝」が一行目で終わり、「昼」は二行目に移ります。\\n は目に見えるバックスラッシュと文字 n ではなく、一つの改行として書かれます。",
    task:"用意された labels の二つの場所を、with と for で同じファイルに一行ずつ書きます。write の入力を地点名と改行をつないだ文字列にします。read_text で読み、「河口」「沖合」を2行にしてください。",
    hint:"for label in labels: の内側で file.write(label + '\\n') を呼びます。",
    demo:"from pathlib import Path\npath = Path('times.txt')\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write('朝')\n    file.write('昼')\nprint(path.read_text(encoding='utf-8'))", demoOutput:"朝昼",
    input:"from pathlib import Path\npath = Path('labels.txt')\nlabels = ['河口', '沖合']\n",
    solution:"from pathlib import Path\npath = Path('labels.txt')\nlabels = ['河口', '沖合']\nwith open(path, 'w', encoding='utf-8') as file:\n    for label in labels:\n        file.write(label + '\\n')\ntext = path.read_text(encoding='utf-8')\nprint(text.rstrip('\\n'))", output:"河口\n沖合"
  },
  {
    id:"file-encoding", prior:["open-append-mode","書く・追記するモードでファイルを開く"],
    title:"書くときと読むときに encoding='utf-8' を指定する", goal:"日本語を保存する形式を決め、同じ形式で読み戻す",
    rule:"文字をファイルに書くときは、決まった数の並びに変換して保存します。その変換方法を文字コードと呼びます。encoding='utf-8' は、日本語も保存できる変換方法 UTF-8 を指定します。",
    compare:"書いたときと同じ文字コードで読むと、もとの文字列になります。文字コードを省いた場合の選ばれ方は、Pythonを動かす環境によって変わります。" + virtualFileNote,
    trace:"'河口' を UTF-8 で note.txt に保存します。同じ指定で読み直すと、file.read() の答えは '河口' です。文字列を print に渡すので、出力欄でも河口と読めます。",
    question:"見本で、読む行だけ encoding='ascii' に変えたらどうなりますか？",
    prediction:"<code>UnicodeDecodeError: 'ascii' codec can't decode byte 0xe6 in position 0: ordinal not in range(128)</code> です。最初の日本語の文字の一部から、ASCII では文字を復元できません。読む側も utf-8 に戻します。",
    task:"用意された title を plan.txt に書き、読み直して「水深 7 m」と表示します。書くときの open と読むときの open の両方で、UTF-8 を明示してください。",
    hint:"open(path, 'w', encoding='utf-8') と open(path, 'r', encoding='utf-8') の両方を使います。",
    demo:"from pathlib import Path\npath = Path('note.txt')\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write('河口')\nwith open(path, 'r', encoding='utf-8') as file:\n    text = file.read()\nprint(text)", demoOutput:"河口",
    input:"from pathlib import Path\npath = Path('plan.txt')\ntitle = '水深 7 m'\n",
    solution:"from pathlib import Path\npath = Path('plan.txt')\ntitle = '水深 7 m'\nwith open(path, 'w', encoding='utf-8') as file:\n    file.write(title)\nwith open(path, 'r', encoding='utf-8') as file:\n    text = file.read()\nprint(text)", output:"水深 7 m",
    links:[flowApiLink("builtins.open","辞書で encoding の指定を読む")]
  },
  {
    id:"import-as", prior:["module-basics","import でモジュールを使えるようにする"],
    title:"import モジュール as 別名 で、使う名前を決める", goal:"読み込んだモジュールの機能を短い名前から呼ぶ",
    rule:"import math as m と書くと、数学の道具が入った math を、今のコードでは m という名前で使えます。ライブラリの名前自体は math のままです。",
    compare:"import math なら math.sqrt と書きます。import math as m なら m.sqrt です。解析コードでは同じ書き方で numpy を np、matplotlib.pyplot を plt にする慣習があります。",
    trace:"m は math を指します。m.sqrt(25) のドットの右で sqrt を取り出し、25を渡すと、2回掛けると25になる数5.0を返します。",
    question:"新しい実行で import math as m だけ書き、次に math.sqrt(25) を呼ぶと？",
    prediction:"<code>NameError: name 'math' is not defined. Did you forget to import 'math'</code> と表示されます。このメッセージは、<code>math</code> の読み込み忘れを候補に挙げています。<code>import math as m</code> ですでに読み込んでおり、このコードで使える名前は <code>m</code> です。読み込みを追加する必要はありません。呼び出す行を <code>m.sqrt(25)</code> に直すと <code>5.0</code> が返ります。",
    task:"用意された import と二つの呼び出しを直します。math を calc の別名で読み込み、二つの sqrt を calc から呼びます。7.0、0.0 を順に表示してください。",
    hint:"先頭を import math as calc にし、二つの呼び出しのドットの左に calc を書きます。ドットの右はそのままです。",
    demo:"import math as m\nanswer = m.sqrt(25)\nprint(answer)", demoOutput:"5.0",
    input:"import math\narea = 49\nempty = 0\nprint(math.sqrt(area))\nprint(math.sqrt(empty))",
    solution:"import math as calc\narea = 49\nempty = 0\nprint(calc.sqrt(area))\nprint(calc.sqrt(empty))", output:"7.0\n0.0",
    checks:"assert calc.__name__ == 'math', 'math を calc という別名で読み込んでください。'"
  },
  {
    id:"from-import-as", prior:["import-as","読み込んだモジュールに別名を付ける"],
    title:"from … import … as … で中の一つの機能に別名を付ける", goal:"呼び出す一つの関数を選び、手元で使う名前を変える",
    rule:"from math import sqrt as root は、math の中の sqrt という処理を取り出し、root の名前で直接使えるようにします。",
    compare:"import math as m は、読み込んだモジュールを m と呼ぶので m.sqrt(25) と書きます。from math import sqrt as root は、関数を root と呼ぶので root(25) と書きます。",
    trace:"root に入るのは平方根を求める関数です。root(36) の引数は36で、6×6が36になるため6.0を返します。",
    question:"見本で直後に <code>sqrt(36)</code> と書くと、実行できますか？",
    prediction:"<code>NameError: name 'sqrt' is not defined</code> です。手元では sqrt に root を付けたので <code>root(36)</code> と呼びます。",
    task:"math の sqrt だけを取り出し、side_length の名前で使えるようにします。観測格子の面積 area が81のとき、その名前で一辺の長さ9.0を求めて表示してください。",
    hint:"from math import sqrt as side_length を書き、answer = side_length(area) で呼びます。",
    demo:"from math import sqrt as root\nanswer = root(36)\nprint(answer)", demoOutput:"6.0",
    input:"area = 81\n",
    solution:"from math import sqrt as side_length\narea = 81\nanswer = side_length(area)\nprint(answer)", output:"9.0",
    checks:"assert side_length.__name__ == 'sqrt' and side_length.__module__ == 'math', 'math の sqrt に side_length という別名を付けてください。'"
  },
  {
    id:"own-module", prior:["write-text-file","ファイルへ文字列を書き込む"],
    title:"同じ作業場所にある、自分の .py ファイルを読み込む", goal:"処理を別のファイルに置き、呼ぶ側から使う",
    rule:"Python がファイルを探す場所に observe_demo.py があれば、import observe_demo と書けます。import には末尾の .py を書きません。用意した演習の作業場所は、読み込み先に含まれます。",
    compare:"def を同じファイルに置くなら adjusted(4) と直接呼べます。別のファイルとして読み込むと、その中の処理は observe_demo.adjusted(4) と使えます。" + virtualFileNote,
    trace:"observe_demo.py に保存する一つ目の行は「読み込んだ」という表示です。最初の import でその行と def が動きます。続いて adjusted(4) に4を渡し、2を足した6が返ります。import の直前の sys.modules.pop の行は、前の実行で覚えたモジュールを外し、書き直したファイルを最初から試すための準備です。",
    question:"見本で最初の import のすぐ下に、もう一度 import observe_demo と書くと「読み込んだ」は何回見えますか？",
    prediction:"1回です。同じ実行でまだ保存されているモジュールは再利用されるため、二度目の import は、このファイルの print を実行しません。",
    task:"observed_tools.py に、整数 value を3増やして返す correct(value) の定義を書きます。ファイルを読み込み、observed_tools.correct に8を渡して結果11を表示してください。",
    hint:"source の三重引用符の内側に def と return を書きます。ファイルを書いた後に import observed_tools と書きます。",
    demo:"from pathlib import Path\nimport sys\n\npath = Path('observe_demo.py')\nsource = \"\"\"print('読み込んだ')\ndef adjusted(value):\n    return value + 2\n\"\"\"\npath.write_text(source, encoding='utf-8')\nsys.modules.pop('observe_demo', None)\nimport observe_demo\nresult = observe_demo.adjusted(4)\nprint(result)", demoOutput:"読み込んだ\n6",
    input:"from pathlib import Path\nimport sys\n\npath = Path('observed_tools.py')\nsource = \"\"\"# ここに correct の定義を書く\n\"\"\"\npath.write_text(source, encoding='utf-8')\nsys.modules.pop('observed_tools', None)\n# ファイルを読み込み、関数を使う",
    solution:"from pathlib import Path\nimport sys\n\npath = Path('observed_tools.py')\nsource = \"\"\"def correct(value):\n    return value + 3\n\"\"\"\npath.write_text(source, encoding='utf-8')\nsys.modules.pop('observed_tools', None)\nimport observed_tools\nresult = observed_tools.correct(8)\nprint(result)", output:"11"
  },
  {
    id:"module-name", prior:["expression-rules","名前を保持する属性 __name__ の意味を読む"],
    title:"モジュールの __name__ で実行されている場所の名前を読む", goal:"直接動かしたコードと読み込んだモジュールの名前を見分ける",
    rule:"そのファイルの中に __name__ と書くと、実行中のモジュールにPythonが付けた名前を文字列で読めます。直接動かしたコードでは '__main__'、import された側ではモジュール名です。",
    compare:"今いるファイルなら __name__ をそのまま読みます。他から読み込んだ math の名前なら math.__name__ とドットで指定します。",
    trace:"見本の <code>import math as tools</code> で tools は math を指します。tools.__name__ は 'math' です。末尾の __name__ は今動かしているコードの名前なので '__main__' です。",
    question:"<code>import math as m</code> と別名を m にしても、<code>m.__name__</code> は同じですか？",
    prediction:"同じ 'math' です。as は、今のコードでそのモジュールを指す名前を付けるだけです。",
    task:"用意した p は pathlib という道具をまとめたモジュールです。最初に今の __name__、次に p が指すモジュールの名前を表示します。出力は __main__、pathlib の順です。",
    hint:"最初は print(__name__)、次は print の括弧の中で p.__name__ を読んでください。.__name__ の後には括弧を付けません。",
    demo:"import math as tools\nprint(tools.__name__)\nprint(__name__)", demoOutput:"math\n__main__",
    input:"import pathlib as p\n",
    solution:"import pathlib as p\nprint(__name__)\nprint(p.__name__)", output:"__main__\npathlib"
  },
  {
    id:"main-guard", prior:["module-name","直接実行されたコードの __name__ は '__main__'"],
    title:"if __name__ == '__main__': で直接実行の場合だけ動かす", goal:"他のファイルから読み込んだときに、計測の開始処理が動かないようにする",
    rule:"if __name__ == '__main__': は、今のファイルを直接実行したことを確かめる条件です。True の場合だけ、内側に書いた main() などの処理を呼びます。",
    compare:"本体の外に main() をそのまま置くと、import で読み込んだ場合にも動きます。if の内側に置くと、import した側は、必要になったときに定義済みの処理を呼べます。" + virtualFileNote,
    trace:"source の三重引用符の中を、一つの小さなPythonファイルに保存します。import ではそのファイルの __name__ は lab_guard_view なので False です。「準備済み」は出ません。最後の用意された run_path の行は、同じファイルを直接実行する場合を再現します。__name__ が '__main__' になり「準備済み」が出ます。",
    question:"三重引用符の中の if の行を消し、main() の字下げも外したら「準備済み」は何回見えますか？",
    prediction:"2回です。import でも最後の直接実行でも、決まりなく main() を呼んでしまいます。",
    task:"三重引用符で囲まれた source の中に条件を書き、直接実行された場合だけ main() を呼びます。「読み込み」「直接実行」「観測開始」の3行をその順で確認してください。",
    hint:"source の中で if __name__ == '__main__': を一番左から書き、次の行を4文字分字下げして main() を呼びます。",
    demo:"from pathlib import Path\nfrom runpy import run_path\nimport sys\n\nsource = \"\"\"def main():\n    print('準備済み')\n\nif __name__ == '__main__':\n    main()\n\"\"\"\npath = Path('lab_guard_view.py')\npath.write_text(source, encoding='utf-8')\nprint('読み込み')\nsys.modules.pop('lab_guard_view', None)\nimport lab_guard_view\nprint('直接実行')\nrun_path(str(path), run_name='__main__')", demoOutput:"読み込み\n直接実行\n準備済み",
    input:"from pathlib import Path\nfrom runpy import run_path\nimport sys\n\nsource = \"\"\"def main():\n    print('観測開始')\n\n# この下に条件を置く\n\"\"\"\npath = Path('lab_guard_practice.py')\npath.write_text(source, encoding='utf-8')\nprint('読み込み')\nsys.modules.pop('lab_guard_practice', None)\nimport lab_guard_practice\nprint('直接実行')\nrun_path(str(path), run_name='__main__')",
    solution:"from pathlib import Path\nfrom runpy import run_path\nimport sys\n\nsource = \"\"\"def main():\n    print('観測開始')\n\nif __name__ == '__main__':\n    main()\n\"\"\"\npath = Path('lab_guard_practice.py')\npath.write_text(source, encoding='utf-8')\nprint('読み込み')\nsys.modules.pop('lab_guard_practice', None)\nimport lab_guard_practice\nprint('直接実行')\nrun_path(str(path), run_name='__main__')", output:"読み込み\n直接実行\n観測開始",
    links:[flowLessonLink("own-module","自分で書いた .py を読み込む"), ["index.html?lesson=kinaco-fr-step-grammar-main-entry", "研究コードの main を呼ぶ条件を見る"]]
  }
];

const flowPrerequisites = Object.fromEntries(guidedFlowLessons.map(({id, prior}) => [id, prior]));
foundationCapstoneSteps.push(...guidedFlowLessons.map(lesson => guidedFoundationLesson(lesson, lesson.prior)));
