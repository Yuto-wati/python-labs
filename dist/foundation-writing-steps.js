const writingPrerequisites = {
  comment: ["execution", "print で出力する"],
  "name-rules": ["names", "数に名前を付ける"],
  "reserved-words": ["name-rules", "名前に使える記号を読む"],
  "name-style": ["reserved-words", "名前に使えない単語を読む"],
  "print-several": ["objects", "数と文字列の種類を見分ける"],
  "print-sep-end": ["print-several", "複数の値を1行に出す"],
  "print-end": ["print-sep-end", "sep で値の間を指定する"],
  "continue-line": ["list-item", "角括弧に値を並べる"],
  "del-name": ["rebind-name", "同じ値を別の名前で使う"],
  "indent-rule": ["conditions", "if で内側を選ぶ"],
  "error-last-line": ["names", "数に名前を付けて表示する"],
  "error-name": ["error-last-line", "エラー表示から行番号を読む"],
  "number-to-text": ["objects", "数と文字列の種類を見分ける"],
  "join-text-plus": ["number-to-text", "str() で数を文字列へ変える"],
  "error-type": ["join-text-plus", "文字列を + でつなぐ"],
  "error-value": ["integer-text", "整数の文字列を数にする"],
  "error-index-key": ["list-item", "リストの位置で値を読む"],
  "error-key": ["mapping", "辞書のキーで値を読む"],
  "error-syntax": ["error-indent", "if の見出しとブロックを見分ける"],
  "error-indent": ["indent-rule", "ブロックの字下げをそろえる"]
};

const writingLesson = ({id, title, goal, rule, compare, trace, question, prediction, task, hint, demo, input, solution, demoOutput, output, links = []}) => {
  const [prior, label] = writingPrerequisites[id];
  const prerequisites = [["index.html?lesson=fundamentals-" + prior, "前提を読む｜" + label], ...links];
  const reference = prerequisites.map(([href, label]) => `<a href="${href}">${label}</a>`).join("　");
  return {
    id: "fundamentals-" + id,
    exampleOutput: demoOutput,
    checkOutput: true,
    expected: output,
    data: [
      title, goal, rule, goal,
      `<p>${rule}</p><div>${compare}</div>`,
      `<p>${trace}</p><p>${question}</p><details><summary>予想した答えを確かめる</summary><p>${prediction}</p></details>${reference ? "<p>" + reference + "</p>" : ""}`,
      task, hint, demo, input, solution
    ]
  };
};

const writingPrintLink = ["index.html?lesson=api-lesson&amp;api=builtins.print", "辞書で print の引数を見る"];
const writingErrorLink = ["index.html?lesson=kinaco-debug", "エラーを直す復習へ"];
const writingBlockLink = ["grammar-index.html#blocks-syntax", "字下げする構文の一覧へ"];

const foundationWritingSteps = [
  {
    id: "comment", title: "コメント・# から行末まで", goal: "コードに人が読む説明を書き添える",
    rule: "引用符の外の半角の # から、その行が終わるまではコメントです。Pythonはその部分を実行しません。",
    compare: "<code># print(99)</code> は行全体がコメントです。<code>print(3)  # 水深</code> なら、# より左の <code>print(3)</code> は動きます。",
    trace: "見本の1行目では <code>print</code> の括弧に数の3が入るので、出力欄に3だけが出ます。1行目の「水深」と2行目の <code>print(99)</code> はコメントです。",
    question: "見本を閉じて考えます。<code>print('#')</code> は何を表示しますか？",
    prediction: "# が1文字出ます。<code>' '</code> の中は文字として読む場所です。その中にある # はコメントの始まりになりません。",
    task: "1行目は出力6を残して行末に「観測値」というコメントを付けます。2行目の print(99) は消さず、コメントに変えてください。出力は6の1行です。",
    hint: "1行目には print の閉じ括弧より右に # を置きます。2行目は # を行頭に置きます。",
    demo: "print(3)  # 水深\n# print(99)", demoOutput: "3",
    input: "print(6)\nprint(99)", solution: "print(6)  # 観測値\n# print(99)", output: "6"
  },
  {
    id: "name-rules", title: "名前の規則・数字と大文字小文字", goal: "使える名前を見分け、同じ綴りで読み出す",
    rule: "英字で名前を書く場合、最初は英字か下線 _ です。その後ろには英字、_、数字を置けます。大文字と小文字は区別します。",
    compare: "<code>depth2</code> は使えます。<code>2depth</code> は数字から始まるので <code>SyntaxError: invalid decimal literal</code> になります。Pythonでは日本語など、一部のUnicode文字も名前に使えます。",
    trace: "<code>depth = 3</code> と <code>Depth = 8</code> は別々の名前を作ります。3行目の括弧に入るのは小文字で始まる <code>depth</code> の3です。",
    question: "見本を閉じて考えます。<code>_depth = 2</code> と書いた直後の <code>print(_depth)</code> は動きますか？",
    prediction: "動きます。_ は先頭にも置けるので、出力は2です。",
    task: "時刻8に time2 という名前を付け、別の名前 Time2 の30を変えずに time2、Time2 の順に表示します。出力は8、30の2行です。",
    hint: "数字は末尾に置きます。最初の print の括弧は t を小文字で書きます。",
    demo: "depth = 3\nDepth = 8\nprint(depth)", demoOutput: "3",
    input: "Time2 = 30\n\n", solution: "Time2 = 30\ntime2 = 8\nprint(time2)\nprint(Time2)", output: "8\n30"
  },
  {
    id: "reserved-words", title: "予約語・名前に使えない単語", goal: "Pythonが文の形として使う単語を名前から外す",
    rule: "Pythonが文の種類を示すために確保している単語を予約語と呼びます。if、for、class などは代入の左の名前には使えません。",
    compare: "<code>class = 3</code> は <code>SyntaxError: invalid syntax</code> です。<code>case_id</code> は一つの別の名前なので、数に付けられます。",
    trace: "見本の1行目で <code>case_id</code> に3が入ります。2行目は括弧へ3を渡すので3が表示されます。",
    question: "見本を閉じて考えます。<code>print = 3</code> と、その次の行の <code>print(5)</code> はどうなりますか？",
    prediction: "print は予約語ではないので代入できます。次の行では数の3を呼ぼうとして <code>TypeError: 'int' object is not callable</code> になります。普段は表示のため、print を数の名前に使わずに残します。",
    task: "コメントにしてある2行をコードへ戻します。for を sample_count に変え、表示する行も同じ名前に直して、5の1行を出します。",
    hint: "2行とも先頭の # と空白を取り、左辺と print の括弧内で sample_count を同じ綴りにします。",
    demo: "case_id = 3\nprint(case_id)", demoOutput: "3",
    input: "# for = 5\n# print(for)", solution: "sample_count = 5\nprint(sample_count)", output: "5",
    links: [writingErrorLink]
  },
  {
    id: "name-style", title: "名前付けの慣習・小文字と大文字", goal: "名前を読む人に役割が伝わるように書く",
    rule: "複数の単語をつなぐ名前は小文字と _ で書く慣習があります。途中で変えずに使う設定を、大文字と _ で示すこともあります。",
    compare: "<code>max_depth</code> は最大水深、<code>S_REF</code> は基準塩分です。大文字にしても、Pythonが代入を禁止するわけではありません。",
    trace: "見本の <code>S_REF</code> に35、<code>max_depth</code> に12が入ります。<code>print</code> にこの順に渡すため、表示は35、12の2行です。",
    question: "見本を閉じて考えます。<code>TIME_SELECTION = 2</code> の次の行に <code>TIME_SELECTION = 4</code> があると、どちらの値が残りますか？",
    prediction: "4です。大文字は読む人への目印です。代入は普通の名前と同じように上から実行されます。",
    task: "毎回使う設定の測定時刻を15として SAMPLE_TIME に付け、今回測った数4を water_depth に付けます。この順に表示して15、4の2行を出します。",
    hint: "設定は大文字と _、測った数は小文字と _ を使います。",
    demo: "S_REF = 35\nmax_depth = 12\nprint(S_REF)\nprint(max_depth)", demoOutput: "35\n12",
    input: "# 設定の時刻15\n\n# 今回測った水深4\n",
    solution: "# 設定の時刻15\nSAMPLE_TIME = 15\n# 今回測った水深4\nwater_depth = 4\nprint(SAMPLE_TIME)\nprint(water_depth)", output: "15\n4"
  },
  {
    id: "print-several", title: "print() に複数の値を渡す", goal: "数や文字を1行に並べて表示する",
    rule: "print の丸括弧に、値をカンマで区切って渡すと、通常は空白1つで並べて1行に表示します。",
    compare: "<code>print(3)</code> は3だけを表示します。<code>print('水深', 3, 'm')</code> では3つの値を一度で渡します。引用符は文字列の境界なので出力に出ません。",
    trace: "左から順に文字の並び「水深」、数の3、文字の並び「m」が入ります。表示は <code>水深 3 m</code> です。3を文字に変える作業は print が行います。",
    question: "見本を閉じて考えます。<code>print('海', 0)</code> はどう表示されますか？",
    prediction: "<code>海 0</code> です。文字列と数を同じ括弧に渡しても、位置ごとに表示できるのでエラーになりません。",
    task: "場所を表す「河口」、すでに用意した salinity の値、単位「psu」の3つを、一つの print に渡してください。出力は「河口 32 psu」の1行です。",
    hint: "文字の「河口」と「psu」に引用符を付け、変数 salinity には引用符を付けません。",
    demo: "print('水深', 3, 'm')", demoOutput: "水深 3 m",
    input: "salinity = 32\n", solution: "salinity = 32\nprint('河口', salinity, 'psu')", output: "河口 32 psu",
    links: [writingPrintLink]
  },
  {
    id: "print-sep-end", title: "print() の sep=・値の区切り", goal: "同じ行の値の間に表示する文字を決める",
    rule: "print の中で値を並べた後に sep= を書くと、値と値の間に入れる文字列を指定できます。",
    compare: "<code>print(12, 30)</code> の間には空白1つが入ります。<code>print(12, 30, sep=':')</code> の間には半角の : が1個入ります。",
    trace: "12と30が表示する値で、<code>sep=':'</code> の ':' は表示の設定です。出力は12、:、30をつないだ <code>12:30</code> です。",
    question: "見本を閉じて考えます。渡す値が一つの <code>print(8, sep=':')</code> は、8の後に : が出ますか？",
    prediction: "8だけが出ます。値と値の間がないので、区切りが入る場所もありません。",
    task: "時、分、秒の数を一つの print に渡し、それぞれの間を : にしてください。出力は「7:15:20」です。",
    hint: "hour、minute、second の順で値を渡し、最後に sep=':' を置きます。",
    demo: "print(12, 30, sep=':')", demoOutput: "12:30",
    input: "hour = 7\nminute = 15\nsecond = 20\n", solution: "hour = 7\nminute = 15\nsecond = 20\nprint(hour, minute, second, sep=':')", output: "7:15:20",
    links: [writingPrintLink]
  },
  {
    id: "print-end", title: "print() の end=・行の最後", goal: "続く表示を同じ行に書く",
    rule: "print は最後に改行を足します。end= を書くと、その改行の代わりに置く文字列を指定できます。",
    compare: "<code>sep=</code> は同じ呼び出しの値の間です。<code>end=</code> は最後の値を表示した後です。",
    trace: "1行目は「深さ=」を表示し、<code>end=''</code> が空の文字列なので改行しません。2行目は6をすぐ後ろに表示し、通常どおり改行します。",
    question: "見本を閉じて考えます。最初の行を <code>print('深さ=')</code> に戻すと、6はどこへ出ますか？",
    prediction: "2行目です。最初の print が普段どおり改行を足すためです。",
    task: "用意した2つの print を使います。最初の行の末尾を変えて、「塩分=32」が1行に出るようにします。",
    hint: "1つ目の括弧の中で表示する文字の後に、カンマと end='' を足します。",
    demo: "print('深さ=', end='')\nprint(6)", demoOutput: "深さ=6",
    input: "print('塩分=')\nprint(32)", solution: "print('塩分=', end='')\nprint(32)", output: "塩分=32",
    links: [writingPrintLink]
  },
  {
    id: "continue-line", title: "括弧の中の改行・文を続ける", goal: "長い値の並びを読みやすく複数行に書く",
    rule: "半角の (、[、{ の中では、閉じ括弧が来るまで改行しても同じ文を続けられます。",
    compare: "角括弧を閉じた後の改行では代入が終わります。<code>times =</code> だけで改行して次の行に <code>[0]</code> を置くと、代入が途中で終わるので <code>SyntaxError: invalid syntax</code> になります。",
    trace: "<code>times = [</code> の後で閉じ括弧を待ちます。0と10をカンマで区切り、] で二つの値の並びが完成します。最後の行に <code>[0, 10]</code> と表示されます。",
    question: "見本を閉じて考えます。同じリストを <code>times = [0, 10]</code> と一行で書くと、値は変わりますか？",
    prediction: "変わりません。括弧の中の改行は、見た目のために置けます。値と値を分けるカンマは必要です。",
    task: "readings に観測値4、7、9を入れ、3個を1個ずつ別の行に並べます。最後の print で [4, 7, 9] と表示します。",
    hint: "開く [ は readings = の右側に置き、最後の値の後で ] を閉じます。",
    demo: "times = [\n    0,\n    10\n]\nprint(times)", demoOutput: "[0, 10]",
    input: "readings = []\nprint(readings)", solution: "readings = [\n    4,\n    7,\n    9\n]\nprint(readings)", output: "[4, 7, 9]",
    links: [writingBlockLink]
  },
  {
    id: "del-name", title: "del・名前を消す", goal: "一つの名前だけを片付ける",
    rule: "del の後ろに名前を置くと、その名前と値の結び付きを消します。その後に同じ名前を使うには、代入をやり直します。",
    compare: "<code>del depth</code> は depth という名前に作用します。別の名前 <code>saved</code> が同じ数に結び付いているなら、saved は使い続けられます。",
    trace: "1行目で3に depth、2行目で同じ数に saved という名前を付けます。3行目で depth を消します。4行目で saved を読むと3が見つかります。",
    question: "見本を閉じて考えます。3行目の <code>del depth</code> の直後に <code>print(depth)</code> を入れるとどうなりますか？",
    prediction: "<code>NameError: name 'depth' is not defined</code> です。depth と3の結び付きが消えています。",
    task: "用意した時刻10を saved_time に残します。古い名前 time を del し、saved_time を表示してください。出力は10です。",
    hint: "二つ目の名前を付ける代入を先に書き、次の行に del time を置きます。",
    demo: "depth = 3\nsaved = depth\ndel depth\nprint(saved)", demoOutput: "3",
    input: "time = 10\n\nprint(saved_time)", solution: "time = 10\nsaved_time = time\ndel time\nprint(saved_time)", output: "10"
  },
  {
    id: "indent-rule", title: "字下げ・処理が属するブロック", goal: "一緒に動く行を同じ深さにそろえる",
    rule: "まとまった指示の範囲をブロックと呼びます。if の下で実行する行は同じ深さにそろえます。if と同じ位置まで戻った行は外側です。",
    compare: "<code>if</code> の下を半角スペース4個分右へ書きます。間の行だけスペースを1つ増やすと <code>IndentationError: unexpected indent</code> が出ます。",
    trace: "見本は ready が True なので、右へそろえた「測定」「保存」が先に出ます。最後の「終了」は左に戻してあるので、条件にかかわらず表示されます。",
    question: "見本を閉じて考えます。最初の行の ready が False のとき、どの文字が出ますか？",
    prediction: "「終了」だけです。測定と保存はどちらも if のブロック内にあるため、まとめて飛ばされます。",
    task: "ready は False です。「記録」「保存」をブロック内、「終了」を外にそろえます。出力は「終了」だけです。",
    hint: "記録の print と保存の print の左をスペース4個にそろえます。終了の print は左端です。",
    demo: "ready = True\nif ready:\n    print('測定')\n    print('保存')\nprint('終了')", demoOutput: "測定\n保存\n終了",
    input: "ready = False\nif ready:\n    print('記録')\nprint('保存')\nprint('終了')",
    solution: "ready = False\nif ready:\n    print('記録')\n    print('保存')\nprint('終了')", output: "終了",
    links: [writingBlockLink]
  },
  {
    id: "error-last-line", title: "Traceback・最後の行から読む", goal: "エラーの種類と、動いていた行を探す",
    rule: "実行中に止まったときの記録を Traceback と呼びます。まず最後の「種類: 説明」を読み、その上で line に続く数字を探します。",
    compare: "<pre>Traceback (most recent call last):\n  File &quot;main.py&quot;, line 2, in &lt;module&gt;\nNameError: name 'dept' is not defined</pre>この例では種類が NameError、理由は dept という名前が見つからないことです。line 2 はPythonのコード欄の2行目です。",
    trace: "見本の元は1行目 <code>depth = 3</code>、2行目 <code>print(dept)</code> でした。エラーの行番号2と名前 dept を照らし合わせ、見本では2行目を <code>print(depth)</code> に直しました。出力欄に3が出ます。",
    question: "見本を閉じて考えます。別の表示に <code>line 5</code> と <code>NameError: name 'time' is not defined</code> があるとき、どの行の何を見ますか？",
    prediction: "5行目で time を使っている場所を見ます。time を作る行が上にあるか、綴りが同じかを確かめます。",
    task: "練習のコメントにあるエラー表示を読み、line が指す行番号を print で表示します。出力は4です。",
    hint: "最後の行は原因を示します。番号は1つ上の line の直後です。",
    demo: "depth = 3\nprint(depth)", demoOutput: "3",
    input: "# File 'main.py', line 4, in <module>\n# NameError: name 'time' is not defined\nprint( )",
    solution: "# File 'main.py', line 4, in <module>\n# NameError: name 'time' is not defined\nprint(4)", output: "4",
    links: [writingErrorLink]
  },
  {
    id: "error-name", title: "NameError・まだない名前", goal: "名前の綴りや書く順番を直す",
    rule: "Pythonは名前を使う行に来た時点で、その名前を探します。まだ名前を作っていない、または綴りが違う場合は NameError です。",
    compare: "<code>depth = 3</code> のすぐ下で <code>print(dept)</code> と書くと、2行目に <code>NameError: name 'dept' is not defined</code> が出ます。",
    trace: "見本では最後に h を足して <code>print(depth)</code> に直しました。Pythonは1行目で作った depth から3を取り出し、括弧に渡します。",
    question: "見本を閉じて考えます。<code>print(depth)</code> を1行目へ移すとどうなりますか？",
    prediction: "1行目で <code>NameError: name 'depth' is not defined</code> です。綴りが同じでも、2行目の代入にはまだ進んでいません。",
    task: "練習では正しい綴りの record を先に表示してしまっています。名前を作る行を先に動かし、7を表示してください。",
    hint: "record = 7 を上、print(record) を下に並べます。",
    demo: "depth = 3\nprint(depth)", demoOutput: "3",
    input: "print(record)\nrecord = 7", solution: "record = 7\nprint(record)", output: "7",
    links: [writingErrorLink]
  },
  {
    id: "number-to-text", title: "str()・数を表示用の文字列にする", goal: "数から同じ見た目の文字列を作る",
    rule: "str の括弧に数を渡すと、数字の並びを文字列として返します。",
    compare: "<code>print(12)</code> と <code>print('12')</code> の表示は同じです。表示に出る見た目が同じでも、元の数と、str が返す文字列は型が違います。",
    trace: "見本では depth の数12を str に渡し、label に文字列 '12' を入れます。1つ目の print は12、2つ目の print は label の型を表示します。",
    question: "見本を閉じて考えます。変換後に <code>print(type(depth))</code> と書くと何が表示されますか？",
    prediction: "<code>&lt;class 'int'&gt;</code> です。str が返した値を label に入れても、depth の数はそのままです。",
    task: "観測回の number を str で文字列へ変え、stamp に入れます。stamp とその型を別々に表示します。出力は7、<class 'str'> の2行です。",
    hint: "str の括弧へ渡すのは number です。次に type の括弧に stamp を入れます。",
    demo: "depth = 12\nlabel = str(depth)\nprint(label)\nprint(type(label))", demoOutput: "12\n<class 'str'>",
    input: "number = 7\n\n", solution: "number = 7\nstamp = str(number)\nprint(stamp)\nprint(type(stamp))", output: "7\n<class 'str'>",
    links: [["index.html?lesson=api-lesson&amp;api=builtins.str", "文字列型 str の辞書"]]
  },
  {
    id: "join-text-plus", title: "文字列の +・左右の文字をつなぐ", goal: "二つの文字列から表示用のまとまりを作る",
    rule: "左右が文字列の + は、左の文字の後に右の文字を続け、新しい文字列を作ります。間に空白は足しません。",
    compare: "<code>2 + 3</code> は数の5です。<code>'2' + '3'</code> は文字の並び '23' です。値の型が違うので、同じ + で行う処理が違います。",
    trace: "見本では左に <code>'海'</code>、右に <code>'岸'</code> があり、つないだ <code>'海岸'</code> が label に入ります。print を呼ぶのは最後の行です。",
    question: "見本を閉じて考えます。<code>'' + '岸'</code> の結果は何ですか？",
    prediction: "<code>'岸'</code> です。左の文字列は0文字なので、右の文字だけが結果に入ります。",
    task: "文字列の unit と label を使い、label の文字の後ろに単位をつないで combined に入れます。出力は「深さm」です。",
    hint: "半角の + の左に label、右に unit を置きます。print の括弧には combined を渡します。",
    demo: "left = '海'\nright = '岸'\nlabel = left + right\nprint(label)", demoOutput: "海岸",
    input: "unit = 'm'\nlabel = '深さ'\n", solution: "unit = 'm'\nlabel = '深さ'\ncombined = label + unit\nprint(combined)", output: "深さm"
  },
  {
    id: "error-type", title: "TypeError・型に合わない操作", goal: "値の種類を合わせて、文字をつなぐ",
    rule: "文字列の + は左右の文字をつなぎます。一方が文字列で他方が整数のときは、その組でつなげず TypeError が出ます。",
    compare: "<code>'水深' + 3</code> の + で <code>TypeError: can only concatenate str (not &quot;int&quot;) to str</code> が出ます。<code>str(3)</code> なら3の表示用の文字列を返します。",
    trace: "見本では3を str の括弧に渡して <code>'3'</code> を得ます。<code>'水深' + amount</code> の左右が文字列になり、表示は「水深3」です。",
    question: "見本を閉じて考えます。<code>3 * '水'</code> は + と同じ理由で止まりますか？",
    prediction: "止まりません。この組の * には文字列を指定回数繰り返す決まりがあり、「水水水」になります。",
    task: "塩分の整数32を文字列に変えて amount に入れ、文字列「塩分=」とつなげて表示します。出力は「塩分=32」です。",
    hint: "2行目の str の丸括弧に salinity を入れます。つなぐのは変換後の amount です。",
    demo: "depth = 3\namount = str(depth)\nprint('水深' + amount)", demoOutput: "水深3",
    input: "salinity = 32\n\nprint('塩分=' + amount)",
    solution: "salinity = 32\namount = str(salinity)\nprint('塩分=' + amount)", output: "塩分=32",
    links: [writingErrorLink, ["index.html?lesson=api-lesson&amp;api=builtins.str", "文字列型 str の辞書"]]
  },
  {
    id: "error-value", title: "ValueError・変換に使えない中身", goal: "文字の並びを見て変換方法を選ぶ",
    rule: "int は整数として読める文字列を受け取ります。文字列という型が合っていても、文字の並びが整数を表さなければ ValueError です。",
    compare: "<code>int('3.5')</code> では小数点があり、<code>ValueError: invalid literal for int() with base 10: '3.5'</code> が出ます。",
    trace: "見本の text は <code>'3.5'</code> です。小数として読む float の括弧に渡すと、数の3.5が返って depth に入ります。表示は3.5です。",
    question: "見本を閉じて考えます。<code>int('35')</code> の場合も止まりますか？",
    prediction: "止まりません。小数点がない整数の並びなので、数の35が返ります。",
    task: "2行目の int を選び直し、'2.75' を数へ変換します。その値の型も表示します。出力は2.75、<class 'float'> の2行です。",
    hint: "小数点を含む文字列は float に渡します。最後の type は変換後の値を受け取ります。",
    demo: "text = '3.5'\ndepth = float(text)\nprint(depth)", demoOutput: "3.5",
    input: "reading = '2.75'\nvalue = int(reading)\nprint(value)\nprint(type(value))",
    solution: "reading = '2.75'\nvalue = float(reading)\nprint(value)\nprint(type(value))", output: "2.75\n<class 'float'>",
    links: [writingErrorLink, ["index.html?lesson=api-lesson&amp;api=builtins.int", "整数型 int の辞書"], ["index.html?lesson=api-lesson&amp;api=builtins.float", "小数型 float の辞書"]]
  },
  {
    id: "error-index-key", title: "IndexError・リストの位置が範囲外", goal: "位置の数え方を見直し、存在する要素を読む",
    rule: "リストの位置は左端から0、1、2と数えます。要素が3個なら、3個目の値は位置2にあります。",
    compare: "<code>[4, 8, 12]</code> の <code>[3]</code> は範囲外です。処理はその行で止まり <code>IndexError: list index out of range</code> が出ます。",
    trace: "見本の <code>values[2]</code> が選ぶのは3個目の12です。それが last に入るので、出力欄は12です。",
    question: "見本を閉じて考えます。<code>samples = [5, 10, 15, 20]</code> のとき、<code>samples[3]</code> と <code>samples[4]</code> をそれぞれ読むとどうなりますか？",
    prediction: "左端を0と数えると、5は位置0、10は位置1、15は位置2、20は位置3です。<code>samples[3]</code> は20を取り出せます。位置4に値はないので、<code>samples[4]</code> は <code>IndexError: list index out of range</code> で止まります。",
    task: "時刻が4つあります。times[4] の番号を直し、最後の位置にある40を表示します。",
    hint: "左から0、1、2、3です。角括弧へ最後の番号を置きます。",
    demo: "values = [4, 8, 12]\nlast = values[2]\nprint(last)", demoOutput: "12",
    input: "times = [10, 20, 30, 40]\nlast = times[4]\nprint(last)",
    solution: "times = [10, 20, 30, 40]\nlast = times[3]\nprint(last)", output: "40",
    links: [writingErrorLink]
  },
  {
    id: "error-key", title: "KeyError・辞書にキーがない", goal: "辞書に登録されたキーで検索する",
    rule: "辞書[キー] は指定したキーに対応する値を探します。指定したキーが一つも登録されていなければ KeyError です。",
    compare: "<code>files = {20: 'S.020'}</code> では、キー20は登録済みです。<code>files[40]</code> は <code>KeyError: 40</code> です。辞書のキー40は左から数えた位置という意味ではありません。",
    trace: "見本は2行目で <code>files[20]</code> を読み、対応する文字列 <code>'S.020'</code> を filename に入れて表示します。",
    question: "見本を閉じて考えます。<code>files['20']</code> なら同じ結果ですか？",
    prediction: "整数20はありますが、文字の並び '20' はキーにないので <code>KeyError: '20'</code> です。",
    task: "load_times に登録された 0 と10を読んで、ファイル名を時刻順に表示します。誤ったキー2を直してください。出力は V.000、V.010 の2行です。",
    hint: "2の代わりに辞書で V.000 の左にあるキー0を使います。",
    demo: "files = {20: 'S.020'}\nfilename = files[20]\nprint(filename)", demoOutput: "S.020",
    input: "load_times = {10: 'V.010', 0: 'V.000'}\nprint(load_times[2])\nprint(load_times[10])",
    solution: "load_times = {10: 'V.010', 0: 'V.000'}\nprint(load_times[0])\nprint(load_times[10])", output: "V.000\nV.010",
    links: [writingErrorLink]
  },
  {
    id: "error-syntax", title: "SyntaxError・書き方を読む段階で止まる", goal: "コロンと閉じ括弧の付け忘れを直す",
    rule: "Pythonは実行する前に文の形を読みます。形が作れないと SyntaxError になり、その実行では前の行の print も動きません。",
    compare: "<code>if ready</code> のように行末のコロンを忘れると、見出しの行に <code>SyntaxError: expected ':'</code> が出ます。<code>print(3</code> なら <code>SyntaxError: '(' was never closed</code> です。",
    trace: "見本では2行目を <code>if ready:</code> に直しました。ready が True なので3行目の print に3を渡し、3を表示します。",
    question: "見本を閉じて考えます。2行目を <code>print(</code>、3行目を <code>7</code> と書いて閉じ忘れたら、Pythonが示すのはどの行ですか？",
    prediction: "括弧を開いた2行目です。直すときは、その括弧からどこまでが一つの文かを確かめて、正しい位置で閉じます。",
    task: "コメントにした2行をコードに戻し、if の見出しと print の括弧の抜けを直して観測値7を表示します。",
    hint: "2行とも # と直後の空白を取ります。if ready の直後にコロン、print(7 の直後に閉じ括弧を足します。print の先頭にスペース4つを残します。",
    demo: "ready = True\nif ready:\n    print(3)", demoOutput: "3",
    input: "ready = True\n# if ready\n#     print(7", solution: "ready = True\nif ready:\n    print(7)", output: "7",
    links: [writingErrorLink, writingBlockLink]
  },
  {
    id: "error-indent", title: "IndentationError・必要な字下げがない", goal: "見出しと本体の位置を直してブロックを作る",
    rule: "ブロックの見出しの次には、内側の行を1段右に書きます。必要な字下げが見つからないと、実行する前に IndentationError が出ます。",
    compare: "<code>if ready:</code> の次の print が左端にあると、2行目の if に対して <code>IndentationError: expected an indented block after 'if' statement on line 2</code> になります。",
    trace: "見本では3行目の先頭に半角スペース4つを入れ、ready が True のときだけ「開始」を表示します。4行目は左へ戻し、「終了」は必ず出します。",
    question: "見本を閉じて考えます。4行目も右へそろえ、ready を False にしたら何が出ますか？",
    prediction: "何も出ません。開始と終了の両方が、実行を飛ばす同じブロックに入るためです。",
    task: "コメントにした2行をコードへ戻します。「測定」は ready が True の場合だけ、「終了」は常に出るようにそろえます。出力は「測定」「終了」の順です。",
    hint: "if と「測定」の行の先頭から # と空白を取り、「測定」の行にだけ半角スペース4つを足します。",
    demo: "ready = True\nif ready:\n    print('開始')\nprint('終了')", demoOutput: "開始\n終了",
    input: "ready = True\n# if ready:\n# print('測定')\nprint('終了')",
    solution: "ready = True\nif ready:\n    print('測定')\nprint('終了')", output: "測定\n終了",
    links: [writingErrorLink, writingBlockLink]
  }
].map(writingLesson);
