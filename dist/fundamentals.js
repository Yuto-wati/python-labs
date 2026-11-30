const fundamentals = [
  [
    "出力・print", "画面に数字を出す",
    "Pythonに、画面へ数字を出す指示を1行で書きます。", "print の丸括弧に入れた数を表示する",
    "<p>Pythonは、書いた指示を読み取って実行する道具です。<code>print</code> の読み方は「プリント」。このアプリでは、「出力（しゅつりょく）」と書かれた場所に、数字などを表示する指示です。</p>",
    "<p><code>print(3)</code> は、英字5文字の <code>print</code>、左の丸括弧 <code>(</code>、表示したい数字 <code>3</code>、右の丸括弧 <code>)</code> の順です。「実行」を押すと、丸括弧の中にある <code>3</code> だけが出力欄に現れます。<code>print</code> や丸括弧は、Pythonに伝えるための記号なので出力欄には表示されません。</p>",
    "「練習用コードを開く」を押してください。コード欄に半角で print(7) と書きます。用意された print( ) の空白は消しても残しても実行できます。「実行」を押し、出力に 7 が1行だけ出たら「出力が合ったので次へ」を押します。",
    "左の ( と右の ) の間を押し、半角の数字 7 を入れます。エラーが表示されたら、全角の ７・（・）を使っていないか確かめ、半角の print(7) に直します。スマホでは記号ボタンの () と数字ボタンの 7 も使えます。",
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
    "number_text に入っている文字列 '2.5' を float() に渡し、返った数を number に入れてください。number と、前に習った type() で調べた number の型をこの順で表示します。1行目は 2.5、2行目は <class 'float'> です。'2.5' をそのまま表示した場合も1行目は 2.5 ですが、型は <class 'str'> になります。",
    "number = float(number_text) と書きます。表示の2行目のために type(number) で調べた型に名前を付けてから、print() にその名前を渡します。",
    "number_text = '7'\nnumber = float(number_text)\nprint(number)",
    "number_text = '2.5'\n",
    "number_text = '2.5'\nnumber = float(number_text)\nkind = type(number)\nprint(number)\nprint(kind)"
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
    "<p><code>filename = files[time]</code> は、まず <code>time</code> の中の整数20を読みます。次に <code>files</code> からキー20に対応する文字列 <code>'S.020'</code> を取り出して <code>filename</code> に入れます。リストの角括弧は左から数えた位置を指定します。辞書の角括弧に今回入る20は、登録された時刻のキーです。最後の <code>print(filename)</code> では出力欄に <code>S.020</code> と表示します。</p><p>関連する使い方は <a href=\"index.html?lesson=api-lesson&amp;api=builtins.dict.get\">キーが見つからないときの読み方</a>、<a href=\"index.html?lesson=kinaco-fr-align-cases\">複数の実験で共通する時刻を選ぶ</a> から学べます。</p>",
    "files から、用意した変数 time に入っている時刻のファイル名を取り出し、1行表示します。そのあと time を20に更新し、同じ書き方で取り出して表示してください。出力は1行目が V.010、2行目が V.020 です。",
    "files[time] の角括弧にある time を先に読み、そこで見つかった整数をキーとして使います。引用符を付けると、文字列の 'time' という別のキーを探します。",
    "files = {0: 'S.000', 20: 'S.020'}\ntime = 20\nfilename = files[time]\nprint(filename)",
    "files = {20: 'V.020', 10: 'V.010'}\ntime = 10\n",
    "files = {20: 'V.020', 10: 'V.010'}\ntime = 10\nfilename = files[time]\nprint(filename)\ntime = 20\nfilename = files[time]\nprint(filename)"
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
    "<p>前のレッスンで <code>depth &gt;= 5</code> は、水深が5以上のときに <code>True</code>、5より小さいときに <code>False</code> を返すと学びました。見本の <code>ready</code> にはこの比較の結果を入れます。</p><p><code>if ready:</code> と書くと、<code>ready</code> の値を読み、<code>True</code> のときだけ内側を実行します。コロン <code>:</code> の後で改行し、内側の行を半角スペース4個分右へ書きます。</p>",
    "<p>見本の水深は5なので、<code>5 &gt;= 5</code> の結果は <code>True</code>。内側の <code>print('基準に到達')</code> が動きます。次の <code>print('記録終了')</code> は字下げを戻しているので、比較の結果にかかわらず動きます。水深4なら比較は <code>False</code> で、出力は「記録終了」だけです。</p>",
    "用意された depth が 7 以上のときだけ「基準に到達」と表示し、いつでも最後に「記録終了」と表示するコードを書きます。まず比較の結果を ready に入れてください。depth が 6 の場合は「記録終了」の1行、境目の 7 の場合は「基準に到達」「記録終了」の2行です。",
    "ready = depth >= 7 で比較します。if ready: より下で「基準に到達」の print だけを一段右へ書き、「記録終了」の print は左に戻します。",
    "depth = 5\nready = depth >= 5\nif ready:\n    print('基準に到達')\nprint('記録終了')",
    "depth = 6\n",
    "depth = 6\nready = depth >= 7\nif ready:\n    print('基準に到達')\nprint('記録終了')"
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
    "<p>見本の <code>answer = add_two(4)</code> では括弧に入れた4が <code>depth</code> に入ります。字下げした <code>return depth + 2</code> で <code>4 + 2</code> を計算し、<code>return</code> がその答え6を呼んだ場所へ渡します。その6が <code>answer</code> に入り、最後に <code>print(answer)</code> の括弧へ渡すことで出力欄に <code>6</code> と表示されます。</p><p>関連するレッスンには <a href=\"index.html?lesson=fundamentals-return-value\">戻り値の使い方</a>、<a href=\"index.html?lesson=fundamentals-keyword-arguments\">入力を名前で指定する方法</a>、<a href=\"index.html?lesson=fundamentals-function-call\">省略時の値の決め方</a> があります。</p>",
    "最初の空いている2行に、受け取った整数に3を足して返す add_three(depth) を定義してください。あらかじめ用意した後半のコードが、5と8を渡して順に呼びます。出力は1行目が「8」、2行目が「11」です。",
    "1行目は def add_three(depth): です。2行目を半角スペース4個分だけ右にずらし、depth + 3 の結果を return で返します。",
    "def add_two(depth):\n    return depth + 2\n\nanswer = add_two(4)\nprint(answer)",
    "\n\n\nfirst = add_three(5)\nsecond = add_three(8)\nprint(first)\nprint(second)",
    "def add_three(depth):\n    return depth + 3\n\nfirst = add_three(5)\nsecond = add_three(8)\nprint(first)\nprint(second)"
  ]
];

fundamentals.push(
  [
    "辞書の内包表記", "時刻の数と元の文字列を対応させる",
    "すでに選んだラベルごとに、辞書のキーと値を1組作ります。", "{キー: 値 for 名前 in リスト} で辞書を作る",
    "<p>リストの内包表記では <code>[値 for stamp in valid]</code> の形で、<code>valid</code> から読み出したラベルを使いました。辞書を作るときは外側を <code>{ }</code> にして、最初の部分を <code>キー: 値</code> にします。見本の <code>{int(stamp): stamp for stamp in valid}</code> では、整数にした時刻が検索用のキーで、元のラベルは文字列のまま値になります。</p>",
    "<p>見本の2行目は、半角の数字だけを使うデータから <code>'007'</code> と <code>'020'</code> を残す、前のレッスンの条件つきリストです。<code>''</code> や <code>'x10'</code> は <code>.isdigit()</code> が <code>False</code> なので、このあと <code>int()</code> には渡りません。3行目では、最初に <code>stamp='007'</code> から <code>7: '007'</code>、次に <code>stamp='020'</code> から <code>20: '020'</code> ができます。あとで <code>times[7]</code> を読むと整数の7から文字列 <code>'007'</code> が見つかります。</p><p>値を1個ずつ次の処理に渡す形は <a href=\"index.html?lesson=kinaco-stream\">ジェネレーターのレッスン</a> で扱います。</p>",
    "用意した stamps から空のラベル、文字が混ざったラベル、小数のラベルを外します。このデータで数字に使われるのは半角の 0〜9 です。残ったラベルについて、整数をキー、元の文字列を値にした辞書 times を内包表記で作ります。時刻10と時刻3をこの順で探して表示してください。出力は 0010、003 の2行です。",
    "先に .isdigit() が真になるラベルのリストを作ります。そのリストを辞書の内包表記の for の右側に置き、コロンの左で int() を使います。",
    "stamps = ['007', '', 'x10', '020']\nvalid = [stamp for stamp in stamps if stamp.isdigit()]\ntimes = {int(stamp): stamp for stamp in valid}\nprint(times)",
    "stamps = ['d6', '', '003', '0010', '4.5']\n",
    "stamps = ['d6', '', '003', '0010', '4.5']\nvalid = [stamp for stamp in stamps if stamp.isdigit()]\ntimes = {int(stamp): stamp for stamp in valid}\nprint(times[10])\nprint(times[3])"
  ],
  [
    "並べ替えと関数を渡す", "時刻の順序を数値で揃える",
    "文字としての順番と、数字としての順番の違いを見ましょう。", "sorted の key と反復可能な値",
    "<p><code>key=step</code> と <code>step('S.10')</code> を比べます。前者では処理を sorted に渡します。後者は実際の呼び出しで、<code>name</code> に <code>'S.10'</code> が入り、整数10が返ります。<code>sorted(names, key=step)</code> は、リスト <code>names</code> の各項目を、1個ずつ <code>step</code> に渡して比較用の数を受け取ります。<code>key=step</code> の <code>step</code> に丸括弧を付けるとその場で1回呼び出すことになるので、ここでは名前だけを書いて処理を渡します。</p>",
    "<p>見本では、末尾の時刻を読む前のレッスンの書き方を <code>step</code> にまとめました。<code>step('QA.2')</code> は、<code>split('.')</code> の結果 <code>['QA', '2']</code> から末尾の <code>'2'</code> を取り出し、<code>int('2')</code> の <code>2</code> を返します。同じように <code>'S.10'</code> から10、<code>'long.S.001'</code> から1。数は1、2、10の順なので、ファイル名は <code>['long.S.001', 'QA.2', 'S.10']</code> の順で並びます。</p>",
    "names のファイル名を、末尾のピリオドの後の時刻を使って数が小さい順に並べてください。step(name) を定義し、sorted() の key に渡します。出力は ['S.1', 'S.2', 'S.10'] です。区切りの前が長い 'long.S.001' も同じ決まりで時刻1を返すようにします。",
    "step は 1 個のファイル名を受け取り、末尾の部品を整数で返します。sorted() には step に丸括弧を付けずに渡します。",
    "names = ['S.10', 'QA.2', 'long.S.001']\ndef step(name):\n    parts = name.split('.')\n    stamp = parts[-1]\n    return int(stamp)\n\nordered = sorted(names, key=step)\nprint(ordered)",
    "names = ['S.10', 'S.2', 'S.1']\n# 末尾の時刻で並べる",
    "names = ['S.10', 'S.2', 'S.1']\ndef step(name):\n    return int(name.split('.')[-1])\n\nordered = sorted(names, key=step)\nprint(ordered)\nassert ordered == ['S.1', 'S.2', 'S.10']"
  ],
  [
    "エラーを受け止める try / except", "読めない値があっても次の観測を読む",
    "起きたときの処理だけを別の段に書きます。", "ValueError を except で受け止める",
    "<p><code>int('河口')</code> の括弧に入った文字列は整数として読めません。Pythonは値の内容に問題があるという意味の <code>ValueError</code> を出します。<code>try:</code> の右にずらした範囲でそれが起きると、同じ深さに戻った <code>except ValueError</code> の内側へ移ります。</p>",
    "<p>見本では <code>int('河口')</code> が数を返さないので、外側の <code>print()</code> は実行されません。<code>except ValueError:</code> の内側にある <code>print('読み取り失敗')</code> が実行されるので、出力欄には「読み取り失敗」とだけ出ます。コードに <code>except</code> がなければ、2行目の <code>int('河口')</code> で <code>ValueError: invalid literal for int() with base 10: '河口'</code> と表示されます。「河口」は十進数の数字として読めない、という意味です。数字にできない文字が混じる入力は、この見本のように例外を受け止められます。練習で <code>raw='17'</code> の回は数を追加し、<code>raw='欠測'</code> の回だけ失敗時の表示をします。</p>",
    "readings から文字を1つずつ読みます。int() で整数にできた数は values に追加してください。ValueError が起きた回だけ「欠測」を1行表示します。繰り返しの後に values を表示します。期待する出力は「欠測」、[17, 0] の2行です。",
    "for の内側に try と except ValueError: を同じ深さで書きます。int(raw) と values.append の行は try の内側に入れます。",
    "try:\n    print(int('河口'))\nexcept ValueError:\n    print('読み取り失敗')",
    "readings = ['17', '欠測', '0']\nvalues = []\n",
    "readings = ['17', '欠測', '0']\nvalues = []\nfor raw in readings:\n    try:\n        values.append(int(raw))\n    except ValueError:\n        print('欠測')\nprint(values)"
  ],
  [
    "import・属性・getattr", "他のモジュールから機能を使う",
    "名前空間とドットの意味を確認し、属性名を組み立てましょう。", "モジュール・オブジェクト・属性",
    "<p>用意した <code>grid</code> には <code>delta_x=10</code> と <code>delta_z=2</code> があります。読みたい項目が最初から決まっていれば <code>grid.delta_z</code> です。項目名をあとで文字列から決めるときは <code>getattr(対象, '項目名')</code> を使います。</p>",
    "<p>見本で <code>axis</code> が <code>'z'</code> なので <code>f'delta_{axis}'</code> は <code>'delta_z'</code> です。<code>getattr(grid, field)</code> の1個目に格子設定、2個目に文字列 <code>'delta_z'</code> を渡すと、整数 <code>2</code> が返ります。<code>grid.field</code> と書いた場合は <code>field</code> という名前の項目を探すので、変数の中身を使う場合とは動きが異なります。</p>",
    "用意された axes を先頭から調べます。軸の文字を使って属性名を作り、getattr() でその軸の間隔を読み、1行ずつ表示してください。axes は 'z' と 'x' の順なので、期待する出力は 2、10 です。",
    "f'delta_{axis}' の結果を field に入れ、getattr(grid, field) を print() に渡します。",
    "from types import SimpleNamespace\ngrid = SimpleNamespace(delta_x=10, delta_z=2)\naxis = 'z'\nfield = f'delta_{axis}'\nprint(field)\nprint(getattr(grid, field))",
    "from types import SimpleNamespace\ngrid = SimpleNamespace(delta_x=10, delta_z=2)\naxes = ['z', 'x']\n",
    "from types import SimpleNamespace\ngrid = SimpleNamespace(delta_x=10, delta_z=2)\naxes = ['z', 'x']\nfor axis in axes:\n    field = f'delta_{axis}'\n    print(getattr(grid, field))"
  ],
  [
    "パスとファイルの開閉", "読み書きする場所を指定する",
    "作業フォルダ、ファイルのパス、開いたファイルを区別しましょう。", "Path と with as",
    "<code>path = Path('demo_summary.txt')</code> で、今の作業フォルダの中の <code>demo_summary.txt</code> の場所を <code>path</code> に入れます。次の <code>path.open('w', encoding='utf-8')</code> で、ファイルがなければ作ります。同名のファイルがあれば、開いた時点で中身は空になります。",
    "<code>'w'</code> は書き込み用、<code>encoding='utf-8'</code> は日本語を含む文字を保存するための変換方法の指定です。開いたファイルは <code>as file</code> によって <code>file</code> という名前で使えます。字下げされた行で「集計開始」と書き、字下げを戻すとファイルが閉じます。続けて二つ目の <code>with path.open('r', encoding='utf-8') as file:</code> で、同じ場所を読み込み用の <code>'r'</code> で開き直します。その内側で <code>text = file.read()</code> と書くと、丸括弧が空なので先頭から末尾まで読み、<code>text</code> に文字列 <code>'集計開始'</code> が入ります。二つ目の <code>with</code> を出てから、ファイルがあることと中身を <code>True 集計開始</code> と表示します。",
    "summary.txt に「有効点数: 2」をUTF-8で書き、読み直して表示しましょう。出力欄に「有効点数: 2」と1行表示できれば成功です。",
    "最初の with は 'w' で開き、字下げした行に file.write(...) を書きます。字下げを戻し、2つ目の with では 'r' で開いて file.read() の結果を text に入れます。",
    "from pathlib import Path\npath = Path('demo_summary.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('集計開始')\nwith path.open('r', encoding='utf-8') as file:\n    text = file.read()\nprint(path.is_file(), text)",
    "from pathlib import Path\npath = Path('summary.txt')\n# 書き込み、別の with で読み込む",
    "from pathlib import Path\npath = Path('summary.txt')\nwith path.open('w', encoding='utf-8') as file:\n    file.write('有効点数: 2')\nwith path.open('r', encoding='utf-8') as file:\n    text = file.read()\nprint(text)\nassert text == '有効点数: 2'"
  ],
  [
    "任意のファイルを開く", "設定に合わせてファイル出力を切り替える",
    "保存しない回も、同じ with の形で進めます。", "nullcontext によって書き込み先のない回を表す",
    "<code>with</code> に渡す値は、ブロックに入るときと出るときの処理を持つコンテキストマネージャーです。<code>nullcontext(None)</code> は入ったときに None を返し、終了時は何も行いません。",
    "<p>見本の <code>write = False</code> では <code>nullcontext(None)</code> を選びます。<code>writer</code> は <code>None</code>、<code>writer is not None</code> は <code>False</code> なので <code>writer.write</code> の行を飛ばします。出力は <code>True</code> です。</p><p><code>write = True</code> の回は <code>path.open('w')</code> を選びます。<code>writer</code> に開いたファイルが入り、<code>writer.write('result')</code> が動きます。出力は <code>False</code> です。どちらの回も <code>print</code> は <code>if</code> の外かつ <code>with</code> の内側にあり、必ず動きます。<code>with</code> を出ると、開いたファイルがある回だけそれを閉じます。</p>",
    "settings の False、True を順に使い、False の回はファイルを開かず、True の回だけ station.txt を開いて「沿岸」を書いてください。どちらの回も with の内側で writer is None を表示します。最後にファイルを読み直します。出力は True、False、沿岸 の3行です。",
    "for の内側で with を使います。保存しない回は nullcontext(None) を選び、writer が None なら write を行わないようにします。",
    "from contextlib import nullcontext\nfrom pathlib import Path\nwrite = False\npath = Path('optional.txt')\nwith (path.open('w') if write else nullcontext(None)) as writer:\n    if writer is not None:\n        writer.write('result')\n    print(writer is None)",
    "from contextlib import nullcontext\nfrom pathlib import Path\n\npath = Path('station.txt')\nsettings = [False, True]\n",
    "from contextlib import nullcontext\nfrom pathlib import Path\n\npath = Path('station.txt')\nsettings = [False, True]\nfor enabled in settings:\n    with (path.open('w', encoding='utf-8') if enabled else nullcontext(None)) as writer:\n        print(writer is None)\n        if writer is not None:\n            writer.write('沿岸')\nprint(path.read_text(encoding='utf-8'))"
  ],
  [
    "添字の組と配列マスク", "Pythonの構文を配列へつなぐ",
    "解析ノートで頻出する角括弧と論理演算子を読み分けましょう。", "タプル添字・None・要素ごとの判定",
    "<code>field[:, 1, :]</code> では複数の添字をタプルとして配列に渡します。<code>line[:, None]</code> はNumPyでは軸を1つ増やします。通常のPythonリストにこうした多次元添字を渡すことはできません。",
    "<code>and</code> と <code>or</code> は条件の真偽を判定します。NumPy配列の要素ごとの判定には <code>(a &gt; 0) &amp; (a &lt; 2)</code>、いずれかには <code>|</code>、反転には <code>~</code> を使います。比較を括弧で囲みます。",
    "練習の line は [-1, 0, 1, 2] です。0以上かつ2未満の位置を表す mask を作り、print(line[mask], line[~mask]) で対象と対象外を1行に表示してください。NumPyの出力は [0 1] [-1  2] です。",
    "条件式を & でつなぎ、対象外は ~mask で選びます。",
    "import numpy as np\nline = np.array([0, 1, 2])\nprint(line.shape, line[:, None].shape)\nprint((line == 0) | (line == 2))",
    "import numpy as np\nline = np.array([-1, 0, 1, 2])\n# 対象の要素と対象外を表示する",
    "import numpy as np\nline = np.array([-1, 0, 1, 2])\nmask = (line >= 0) & (line < 2)\nprint(line[mask], line[~mask])\nassert line[mask].tolist() == [0, 1]"
  ],
  [
    "基礎の総合演習", "時刻一覧の処理を自分で書く",
    "有効な名前を選び、複数変数の共通時刻を集計しましょう。", "仕様を関数に分けて検算する",
    "<p>先に <code>index_names</code> を作ります。例題の <code>'A.008'</code> を <code>split('.')</code> に通すと <code>['A', '008']</code> です。<code>len(parts)</code> はリスト内の2個を数えます。2個に分けられたときだけ後ろを調べ、半角数字だけなら整数8をキー、元の文字列 <code>'A.008'</code> を値にして辞書へ入れます。</p>",
    "<p>例題では <code>'A.log'</code> を外すので、Aの辞書のキーは2と8、Bの辞書のキーは8と11です。<code>sorted(a_files)</code> でAのキーを数の順に見て、<code>step in b_files</code> でBにもある時刻だけを選びます。両方にあるのは8なので、その時刻と両方のファイル名を空白区切りで1行表示します。</p>",
    "SとVに共通する時刻を取り出してください。index_names(names) を定義し、ピリオドで2個に分けられ、後ろが半角の数字だけのファイルを辞書に入れます。文字が混じる S.log は外し、空のリストでは空の辞書を返します。共通の時刻、Sの名前、Vの名前を並べて表示します。出力は 7 S.007 V.007 です。",
    "辞書を作る関数と、共通時刻だけを表示する処理に分けます。最初に sorted(s_files) で S のキーを数の昇順にし、その時刻が v_files にある回だけ出力します。",
    "def index_names(names):\n    indexed = {}\n    for name in names:\n        parts = name.split('.')\n        if len(parts) == 2:\n            stamp = parts[1]\n            if stamp.isascii():\n                if stamp.isdigit():\n                    indexed[int(stamp)] = name\n    return indexed\n\na_files = index_names(['A.002', 'A.log', 'A.008'])\nb_files = index_names(['B.008', 'B.011'])\nfor step in sorted(a_files):\n    if step in b_files:\n        print(step, a_files[step], b_files[step])",
    "s_names = ['S.007', 'S.log', 'S.010']\nv_names = ['V.007', 'V.020']\n# 時刻からファイル名を引ける辞書を作る\n# 共通時刻を求め、空の入力でも検算する",
    "s_names = ['S.007', 'S.log', 'S.010']\nv_names = ['V.007', 'V.020']\n\ndef index_names(names):\n    indexed = {}\n    for name in names:\n        parts = name.split('.')\n        if len(parts) == 2:\n            stamp = parts[1]\n            if stamp.isascii():\n                if stamp.isdigit():\n                    indexed[int(stamp)] = name\n    return indexed\n\ns_files = index_names(s_names)\nv_files = index_names(v_names)\nfor step in sorted(s_files):\n    if step in v_files:\n        print(step, s_files[step], v_files[step])\nassert index_names([]) == {}\nassert index_names(['S.log', 'abc', '007', 'S.']) == {}"
  ]
);

const fileLessonExampleNotes = {
  1: "pathlib は、ファイルやフォルダの場所を扱う機能を集めたモジュールです。from pathlib import Path で、その中から場所を作る Path という名前を使えるようにします。",
  2: "Path の括弧にファイル名の文字列 'demo_summary.txt' を渡します。名前だけを渡したので、Python が今作業しているフォルダの中の場所を表します。作った場所を path に入れます。この時点ではファイルはまだ開かれません。",
  4: "file は3行目で開いた demo_summary.txt を操作するための名前です。write に文字列 '集計開始' を渡すと、ファイルにその4文字を書きます。write は書いた文字数の 4 を返しますが、この例ではどの変数にも入れず、画面にも表示しません。",
  5: "字下げを戻したので、最初の with が書き込み用のファイルを閉じます。同じ場所を 'r' で開き直し、読むための値を file に入れます。",
  6: "file.read() の丸括弧を空にして、開いたばかりのファイルの先頭から末尾まで読みます。文字列 '集計開始' が返り、text に入ります。",
  7: "字下げを戻したので、読み取り用のファイルも閉じています。path.is_file() は True、text は '集計開始' です。print がこの二つを空白で区切り、出力欄に True 集計開始 と1行表示します。"
};

const fileLessonSolutionNotes = {
  1: fileLessonExampleNotes[1],
  2: "Path に 'summary.txt' を渡し、今の作業フォルダの中にある summary.txt の場所を path に入れます。",
  4: "書き込み用の file に文字列 '有効点数: 2' を渡します。summary.txt の中身は、この文字列だけになります。",
  6: "file.read() の括弧を空にすると、開いた位置からファイルの末尾まで読みます。今回の読み始めは先頭なので、文字列 '有効点数: 2' 全体が戻ります。= でその結果を text に入れます。",
  7: "字下げを戻したので読み取り用の file は閉じています。6行目で取り出した文字列は text に残っています。print(text) は、出力欄に 有効点数: 2 と表示します。",
  8: "== は2つの値が等しいかを調べます。text の中身と右側の文字列は同じなので True です。assert は True を確認して先に進みます。中身が違うと AssertionError が起きます。"
};
