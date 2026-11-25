const fundamentals = [
  [
    "出力・print", "画面に数字を出す",
    "Pythonに、画面へ数字を出す指示を1行で書きます。", "print の丸括弧に入れた数を表示する",
    "<p>Pythonは、書いた指示を読み取って実行する道具です。<code>print</code> の読み方は「プリント」。このアプリでは、「出力（しゅつりょく）」と書かれた場所に、数字などを表示する指示です。</p>",
    "<p><code>print(3)</code> は、英字5文字の <code>print</code>、左の丸括弧 <code>(</code>、表示したい数字 <code>3</code>、右の丸括弧 <code>)</code> の順です。「実行」を押すと、丸括弧の中にある <code>3</code> だけが出力欄に現れます。<code>print</code> や丸括弧は、Pythonに伝えるための記号なので出力欄には表示されません。</p>",
    "「練習用コードを開く」を押してください。コード欄の print( ) の丸括弧の中に数字の 7 を入れます。「実行」を押し、出力に 7 が1行だけ出ることを確かめてください。",
    "すでにある左の ( と右の ) の間を押し、半角の数字 7 を入れます。数字も括弧も、幅のせまい半角のものを使います。",
    "print(3)",
    "print( )",
    "print(7)"
  ],
  [
    "名前・代入", "数に名前を付けて使う",
    "前のレッスンの print を、名前を付けた数にも使います。", "半角の = を使い、右の数を左の名前に結びつける",
    "<p><code>depth = 3</code> の <code>depth</code>（デプス）は、水の深さを表すために決めた名前です。<code>=</code> の右にある数 <code>3</code> を、左にある <code>depth</code> という名前であとから使えるようにします。この名前付けを「代入（だいにゅう）」と呼びます。</p>",
    "<p>見本は上から1行ずつ進みます。1行目の <code>depth = 3</code> で名前を付けても、この行には <code>print</code> がないので表示はありません。2行目の <code>print(depth)</code> で Python は <code>depth</code> に結びついた <code>3</code> を見つけ、出力欄に <code>3</code> を表示します。名前は、英字の順番を変えずに書きます。</p>",
    "幅を表す数 8 に width という名前を付けます。練習用コードの1行目に、左に width、中央に =、右に 8 を書いてください。2行目はすでに width を表示する指示です。実行して 8 が1行出れば完成です。",
    "1行目の横の余白は空白です。見本の depth を width に、右の数を 8 にした形を作ります。",
    "depth = 3\nprint(depth)",
    "\nprint(width)",
    "width = 8\nprint(width)"
  ],
  [
    "文字列を数に変換・float()", "数字の文字列を計算に使える数にする",
    "float() に文字列を1つ渡し、小数を扱える数を得ます。", "float(文字列) が返した数を表示する",
    "<p>前のレッスンでは、<code>'12'</code> のように引用符で囲った値は文字列だと学びました。このような数字の文字列を、計算に使える値にする方法の一つが <code>float()</code> です。<code>float</code> は、<code>7.0</code> や <code>0.5</code> のように小数を扱える数の型の名前です。</p>",
    "<p>見本では <code>number_text</code> に文字列の <code>'7'</code> が入っています。<code>float(number_text)</code> の括弧に入るのはその <code>'7'</code> です。<code>float()</code> はこの文字の並びを数として読み、数の <code>7.0</code> を返します。その結果を <code>number</code> に入れ、<code>print(number)</code> で <code>7.0</code> と表示します。小数点の付いた文字列 <code>'0.5'</code> を渡した場合は、数の <code>0.5</code> が返ります。</p>",
    "number_text に入っている文字列 '8' を float() に渡してください。返された数を number に入れ、次の行で print(number) を実行します。出力は 8.0 です。",
    "number = float(number_text) と書き、次の行で print(number) を呼びます。number_text の左右に引用符を付けず、すでにある名前として使います。",
    "number_text = '7'\nnumber = float(number_text)\nprint(number)",
    "number_text = '8'\n",
    "number_text = '8'\nnumber = float(number_text)\nprint(number)"
  ],
  [
    "文字列の大文字化・str.upper()", "文字列を大文字にして表示する",
    "ドットの左に置いた文字列を upper() に渡します。", "文字列.upper() が返した大文字の文字列を表示する",
    "<p><code>word</code> に文字列 <code>'river'</code> が入っているとします。<code>word.upper()</code> と書くと、Pythonはドットの左の <code>word</code> から <code>'river'</code> を取り出し、その文字列に使える <code>upper</code> を選びます。<code>upper</code> のように、対象となる値に結び付いている処理を<strong>メソッド</strong>と呼びます。</p>",
    "<p><code>upper</code> のすぐ後ろに <code>()</code> を付けると処理を実行します。対象の文字列はすでにドットの左で指定したので、今回は括弧の中は空です。<code>'river'</code> の <code>r</code>、<code>i</code>、<code>v</code>、<code>e</code>、<code>r</code> がそれぞれ大文字になり、新しい文字列 <code>'RIVER'</code> が返ります。<code>result = word.upper()</code> で結果に名前を付け、<code>print(result)</code> で <code>RIVER</code> と表示します。<code>word</code> は元の <code>'river'</code> を指しています。</p>",
    "word に入っている文字列 'plume' に upper() を使ってください。返された文字列を result に入れて表示します。出力は PLUME です。",
    "word.upper() のドットの左には word、右には upper() を書きます。result = word.upper() で受け取り、次の行で print(result) を呼びます。",
    "word = 'river'\nresult = word.upper()\nprint(result)",
    "word = 'plume'\n",
    "word = 'plume'\nresult = word.upper()\nprint(result)"
  ],
  [
    "リストの範囲指定・スライス", "並んだ値から続いた部分を取り出す",
    "左から0と数え、始める位置と止まる位置を指定します。", "リスト[始める位置:止まる位置] で連続した部分を選ぶ",
    "<p><code>[8, 14, 22, 31]</code> は、4個の数を左から順番に入れた<strong>リスト</strong>です。角括弧 <code>[ ]</code> の中に値を書き、値の間にはカンマを置きます。Pythonでは左端の位置を <code>0</code> と数えます。</p><table class=\"dictionary-table\"><thead><tr><th scope=\"col\">位置の番号</th><th scope=\"col\">その位置の値</th></tr></thead><tbody><tr><th scope=\"row\">位置0</th><td>8</td></tr><tr><th scope=\"row\">位置1</th><td>14</td></tr><tr><th scope=\"row\">位置2</th><td>22</td></tr><tr><th scope=\"row\">位置3</th><td>31</td></tr></tbody></table>",
    "<p><code>times[1:3]</code> のコロン <code>:</code> の左にある <code>1</code> は始める位置、右の <code>3</code> は止まる位置です。位置1の <code>14</code> を取り、位置2の <code>22</code> を取ります。位置3の <code>31</code> に着いたところで取るのをやめます。この取り出し方を<strong>スライス</strong>と呼びます。取った2つの値は新しいリスト <code>[14, 22]</code> になります。見本ではこの結果を <code>part</code> に入れ、<code>print(part)</code> で表示します。</p>",
    "times = [0, 10, 20, 30] から、左から2番目の10と3番目の20だけを取り出してください。スライスの結果を part に入れ、次の行で表示します。出力は [10, 20] です。",
    "左から2番目は位置1、3番目は位置2です。1から取り始め、2の次にある3で止まるので、times[1:3] と書きます。",
    "times = [8, 14, 22, 31]\npart = times[1:3]\nprint(part)",
    "times = [0, 10, 20, 30]\n",
    "times = [0, 10, 20, 30]\npart = times[1:3]\nprint(part)"
  ],
  [
    "辞書のキーで値を読む", "時刻を指定してファイル名を読む",
    "辞書の中から、指定した時刻のファイル名を取り出します。", "対応する値を辞書から1つ取り出す",
    "<p>観測の記録には、たとえば「時刻20のデータは <code>S.020</code> というファイルにある」という対応があります。この対応を <code>20: 'S.020'</code> と書き、複数あるときはカンマで区切って全体を <code>{ }</code> で囲むと辞書になります。コロンの左が探す手がかりの「キー」、右がそのキーに対応する「値」です。辞書を読むときは <code>辞書の名前[キー]</code> と書きます。</p>",
    "<p><code>filename = files[20]</code> は、<code>files</code> にあるキー20と対応する文字列 <code>'S.020'</code> を取り出し、<code>filename</code> に入れます。リストの角括弧は左から数えた位置を指定します。辞書の角括弧は登録されたキーを指定するので、見本の20は「20番目」ではなく「時刻20」です。最後の <code>print(filename)</code> の括弧に文字列 <code>'S.020'</code> が渡るので、出力欄に <code>S.020</code> と表示されます。</p><p>関連する使い方は <a href=\"index.html?lesson=api-lesson&amp;api=builtins.dict.get\">キーが見つからないときの読み方</a>、<a href=\"index.html?lesson=kinaco-fr-align-cases\">複数の実験で共通する時刻を選ぶ</a> から学べます。</p>",
    "用意された辞書 files から、時刻10に対応する値を first に、時刻20に対応する値を second に入れてください。first、second を別々の行に表示します。出力は1行目が「V.010」、2行目が「V.020」です。",
    "時刻10を指定するには files[10] と書きます。角括弧に書くのは辞書に登録された時刻です。",
    "files = {0: 'S.000', 20: 'S.020'}\nfilename = files[20]\nprint(filename)",
    "files = {20: 'V.020', 10: 'V.010'}\n",
    "files = {20: 'V.020', 10: 'V.010'}\nfirst = files[10]\nsecond = files[20]\nprint(first)\nprint(second)"
  ],
  [
    "リストのコピー", "元のリストを残して、別のリストを作る",
    "数字の入ったリストをコピーして、作業用のリストを用意します。", "rows.copy() で同じ数字を持つ別のリストを作る",
    "<p><code>rows = [2, 5]</code> では <code>rows</code> に数字を並べたリストが入ります。<code>trial = rows.copy()</code> は、ドットの左の <code>rows</code> から数字 <code>2</code> と <code>5</code> を同じ順に入れた新しいリストを作り、<code>trial</code> という名前を付けます。<code>copy()</code> の丸括弧の中には何も渡しません。</p>",
    "<p>見本の3行目には <code>trial.append(9)</code> を用意しました。この行は、<code>trial</code> の末尾に <code>9</code> を足します。コピーができているので、出力の1行目で元の <code>rows</code> を見ると <code>[2, 5]</code> のままです。2行目の <code>trial</code> は <code>[2, 5, 9]</code> になります。2行目を <code>trial = rows</code> と書くと、2つの名前が同じリストを指すため、どちらを表示しても <code>[2, 5, 9]</code> になります。</p>",
    "練習用コードの空いている2行目に、rows のコピーを trial に入れる指示を書いてください。3行目で trial に 20 を足す指示は用意してあります。出力1行目が [0, 10]、2行目が [0, 10, 20] なら完成です。",
    "2行目は = の左を trial、右を rows.copy() にします。",
    "rows = [2, 5]\ntrial = rows.copy()\ntrial.append(9)\nprint(rows)\nprint(trial)",
    "rows = [0, 10]\n\ntrial.append(20)\nprint(rows)\nprint(trial)",
    "rows = [0, 10]\ntrial = rows.copy()\ntrial.append(20)\nprint(rows)\nprint(trial)"
  ],
  [
    "ifで条件に合うときだけ実行する", "条件が成り立つときだけ知らせる",
    "条件の値を先に読み、字下げした行を実行するか決めます。", "ifの内側と外側でどの行が動くかを確かめる",
    "<p>見本の <code>is_shallow</code> は、水深が浅いかを示す名前です。<code>True</code> は「はい、浅い」、<code>False</code> は「いいえ、浅くない」を表す値です。先頭を大文字で書き、引用符は付けません。</p><p><code>if is_shallow:</code> と書くと、<code>is_shallow</code> に入っている値を先に読みます。行末のコロン <code>:</code> の後で改行し、<code>True</code> のときにすることを半角スペース4個分、右へ書きます。このまとまりを <code>if</code> の「本体」と呼びます。</p>",
    "<p>見本では <code>is_shallow</code> が <code>True</code> なので、本体の <code>print('浅い')</code> が動きます。次の <code>print('記録終了')</code> は字下げを戻して書いたので、本体の外です。条件にかかわらず最後に動きます。出力は「浅い」「記録終了」の2行です。<code>False</code> なら、本体を飛ばして「記録終了」だけが表示されます。</p><p>条件によって別の処理も選ぶときは <a href=\"grammar-index.html#blocks-syntax\">if・elif・elseの書き方</a> を参照できます。</p>",
    "is_shallow が True のときだけ「浅い」と表示する if を書いてください。次の行で字下げを戻し、いつでも「記録終了」と表示します。用意された is_shallow = False では「記録終了」の1行です。True を入れたときは「浅い」「記録終了」の2行になることも確認できます。",
    "見出しは if is_shallow: です。「浅い」の print だけ一段右へ書き、「記録終了」の print は見出しと同じ位置まで戻します。",
    "is_shallow = True\nif is_shallow:\n    print('浅い')\nprint('記録終了')",
    "is_shallow = False\n",
    "is_shallow = False\nif is_shallow:\n    print('浅い')\nprint('記録終了')"
  ],
  [
    "forでリストの値を1個ずつ使う", "時刻を一件ずつ表示する",
    "リストの先頭から順に値を受け取り、同じ処理を繰り返します。", "forの本体が値1個につき1回動くことを確かめる",
    "<p><code>for time in times:</code> の <code>times</code> は、値を順番に並べたリストの名前です。<code>time</code> は、その回に取り出した値を入れるための名前です。<code>in</code> はこの文で、どのリストから値を取り出すかを示します。見出しをコロンで終え、値1個ごとに行う処理は半角スペース4個分、右へ書きます。</p>",
    "<p>見本の <code>times</code> には整数の2と6が入っています。1回目は <code>time</code> に2が入り、<code>print(time)</code> に2を渡すので出力は <code>2</code> です。2回目は <code>time</code> に6が入り、次の行に <code>6</code> と出ます。リストに次の値がなくなったら繰り返しを終え、字下げを戻した行で「表示終了」が1回だけ表示されます。</p><p>応用は <a href=\"grammar-index.html#blocks-syntax\">繰り返しを途中で終える書き方</a> と <a href=\"index.html?lesson=api-lesson&amp;api=builtins.enumerate\">値と一緒に番号を受け取る方法</a> から参照できます。</p>",
    "用意された times から時刻を順番に1件ずつ取り出し、そのたびに1行表示する for を書きます。繰り返しの後に「表示終了」を1回表示してください。出力は上から「5」「8」「12」「表示終了」の4行です。",
    "見出しは for time in times: です。時刻の print は一段右へ、終了の print は for と同じ位置に書きます。",
    "times = [2, 6]\nfor time in times:\n    print(time)\nprint('表示終了')",
    "times = [5, 8, 12]\n",
    "times = [5, 8, 12]\nfor time in times:\n    print(time)\nprint('表示終了')"
  ],
  [
    "defで一つの計算をまとめる", "一つの計算を関数にして使う",
    "入力を1個受け取り、計算した値を返す関数を作ります。", "足し算を一度だけ書き、違う入力で同じ計算を使う",
    "<p>よく使う処理に名前を付けて呼べるようにしたものが関数です。<code>def add_two(depth):</code> は、関数の名前を <code>add_two</code>、渡された値を受け取る名前を <code>depth</code> にします。コロンの後で改行し、関数を呼ぶたびに行う処理を一段右に書きます。この内側の行は、定義した時点では計算しません。</p>",
    "<p>見本の <code>answer = add_two(4)</code> では括弧に入れた4が <code>depth</code> に入ります。字下げした <code>return depth + 2</code> で <code>4 + 2</code> を計算し、<code>return</code> がその答え6を呼んだ場所へ渡します。その6が <code>answer</code> に入り、最後に <code>print(answer)</code> の括弧へ渡すことで出力欄に <code>6</code> と表示されます。</p><p>入力を名前で指定する方法や、省略時の値の決め方は <a href=\"index.html?lesson=fundamentals-function-call\">次の関数レッスン</a> で扱います。</p>",
    "最初の空いている2行に、受け取った整数に3を足して返す add_three(depth) を定義してください。あらかじめ用意した後半のコードが、5と8を渡して順に呼びます。出力は1行目が「8」、2行目が「11」です。",
    "1行目は def add_three(depth): です。2行目を半角スペース4個分だけ右にずらし、depth + 3 の結果を return で返します。",
    "def add_two(depth):\n    return depth + 2\n\nanswer = add_two(4)\nprint(answer)",
    "\n\n\nfirst = add_three(5)\nsecond = add_three(8)\nprint(first)\nprint(second)",
    "def add_three(depth):\n    return depth + 3\n\nfirst = add_three(5)\nsecond = add_three(8)\nprint(first)\nprint(second)"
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
