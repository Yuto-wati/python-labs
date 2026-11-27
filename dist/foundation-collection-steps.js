const foundationCollectionSteps = [
  {
    id: "fundamentals-equal-values",
    exampleOutput: "True\nFalse",
    expected: "True\nFalse\n8",
    data: [
      "同じ値か調べる", "代入の = と、比較の == を読み分ける",
      "2つの値が等しいかを調べて True または False を得ます。", "左と右の値を == で比べる",
      "<p><code>target = 6</code> は、<code>target</code> という名前を整数6に結びつけます。<code>target == 6</code> は、左の <code>target</code> から整数6を読み、右の整数6と比べて <code>True</code> を返します。値を調べるだけなので、<code>target</code> への代入は起きません。</p>",
      "<p>見本の <code>target == '6'</code> では、左は整数6、右は文字列の <code>'6'</code> です。<code>print()</code> したときの見た目は同じ6でも、数と文字列の比較は <code>False</code> になります。等号が1つの <code>=</code> と、続けて2つ書く <code>==</code> は別々の指示です。</p>",
      "用意された actual と target を比べ、結果を表示してください。次に actual と文字列の '8' を比べて結果を表示します。最後に actual の元の値を表示してください。出力は True、False、8 の順です。",
      "比較の行では actual と比べたい値の間に == を入れます。結果を別の名前に入れる場合は、左の名前の直後に = を1つ書き、その右に比較の式を書きます。",
      "target = 6\nsame_number = target == 6\nsame_text = target == '6'\nprint(same_number)\nprint(same_text)",
      "actual = 8\ntarget = 8\n",
      "actual = 8\ntarget = 8\nprint(actual == target)\nprint(actual == '8')\nprint(actual)"
    ]
  },
  {
    id: "fundamentals-append-item",
    exampleOutput: "[4, 8]\n[4, 8, 11]",
    expected: "[5, 12]",
    data: [
      "リストの末尾に追加する", "リストの後ろに値を足す",
      "値が1個見つかるたび、リストの末尾に加えます。", "append() で同じリストの中身を増やす",
      "<p><code>depths</code> に <code>[4, 8]</code> が入っています。<code>depths.append(11)</code> は、ドットの左の <code>depths</code> を作業する相手にし、括弧の中の <code>11</code> を右端に加えます。位置0の4と位置1の8はそのままで、最後の位置2に11が入ります。</p>",
      "<p>1回目の <code>print(depths)</code> では <code>[4, 8]</code> が出ます。<code>append(11)</code> の後の <code>print(depths)</code> では <code>[4, 8, 11]</code> です。前に学んだ <code>upper()</code> は結果を別の値として受け取りました。<code>append()</code> はその場でリストを変更するので、追加した後も管理する名前は <code>depths</code> です。<code>append()</code> の戻り値は <code>None</code>（ここでは受け取って使う結果がない印）です。</p>",
      "用意した空のリスト passed に、5 と 12 をそれぞれ1回ずつ、この順に追加してください。最後に passed を1回表示します。出力は [5, 12] です。元の空リストを使い、代入で作り直す必要はありません。",
      "空から始めるので数を1個追加したときは [5]、2個目を追加したときは [5, 12] です。2行ともドットの左に passed を置きます。",
      "depths = [4, 8]\nprint(depths)\ndepths.append(11)\nprint(depths)",
      "passed = []\n",
      "passed = []\npassed.append(5)\npassed.append(12)\nprint(passed)"
    ]
  },
  {
    id: "fundamentals-dict-store",
    exampleOutput: "{}\n8",
    expected: "3\n9\n14",
    data: [
      "辞書のキーに値を登録する", "辞書に項目を追加・更新する",
      "角括弧で名前を決め、その名前で値をしまいます。", "辞書[キー] = 値 で登録する",
      "<p>辞書から値を読むときは <code>readings[hour]</code> を使いました。<code>readings[hour] = 8</code> のように代入の左側に置くと、<code>readings</code> の、<code>hour</code> が表すキーに値を置きます。見本の <code>readings = {}</code> は、まだ何も登録していない空の辞書です。この時点で <code>print(readings)</code> すると、出力は <code>{}</code> です。</p>",
      "<p>見本では <code>hour</code> に <code>10</code> が入っています。<code>readings[hour] = 8</code> で初めてキー10に8が登録されるので、最後に <code>readings[10]</code> を読むと8です。同じキーを左にしてもう一度代入すると、そこにあった値を上書きします。別のキーに登録済みの値は変わりません。</p>",
      "用意した readings は時刻10に 3 を記録しています。時刻20に 9 を追加し、時刻10の値を 14 に訂正してください。訂正の前に時刻10を表示し、訂正の後に時刻20と時刻10をこの順で表示します。出力は 3、9、14 の3行です。",
      "辞書の角括弧には時刻を入れます。時刻10を読む行は変更の前に、時刻20と時刻10を読む行は変更の後に置きます。",
      "readings = {}\nprint(readings)\nhour = 10\nreadings[hour] = 8\nprint(readings[10])",
      "readings = {10: 3}\n",
      "readings = {10: 3}\nreadings[20] = 9\nprint(readings[10])\nreadings[10] = 14\nprint(readings[20])\nprint(readings[10])"
    ]
  },
  {
    id: "fundamentals-split-label",
    exampleOutput: "['S', '010']",
    expected: "['bay', 'sensor', '003']\nsensor",
    data: [
      "区切りで文字列を分ける", "ファイル名を部品に分ける",
      "目印を指定し、区切りの間の文字を取り出します。", "ラベル.split('.') でピリオドの前後をリストにする",
      "<p><code>label</code> に <code>'S.010'</code> が入っています。<code>label.split('.')</code> のドットの左は作業する文字列 <code>'S.010'</code>、括弧の中は区切りに使う文字列 <code>'.'</code> です。区切りはコード中のドットと同じ形の文字ですが、ここでは引用符に囲み、文字列の中で探す値として渡しています。</p>",
      "<p><code>'S.010'</code> では最初の部分が <code>'S'</code>、区切りの後ろが <code>'010'</code> なので <code>['S', '010']</code> を返します。見本と練習の時刻部分は半角数字です。<code>split('.')</code> が調べるのは区切りの位置です。数字の種類はこの操作では判定しません。区切りの文字は結果に入りません。目印が複数あればそのたびに分かれ、<code>'bay.sensor.003'</code> なら3つの部分が残ります。</p>",
      "用意された label をピリオドで分けて parts に入れ、そのリストを表示してください。続けて、左から2番目の部分だけを表示してください。出力は ['bay', 'sensor', '003'] と sensor の2行です。",
      "目印のピリオドを引用符で囲って split() の引数に入れます。2番目にいる部分は位置1です。",
      "label = 'S.010'\nparts = label.split('.')\nprint(parts)",
      "label = 'bay.sensor.003'\n",
      "label = 'bay.sensor.003'\nparts = label.split('.')\nprint(parts)\nprint(parts[1])"
    ]
  },
  {
    id: "fundamentals-last-item",
    exampleOutput: "4",
    expected: "2\n10",
    data: [
      "リストを末尾から読む", "最後の項目を位置 -1 で読む",
      "部品の個数が違っても、同じ位置指定で末尾を読みます。", "[-1] で一番最後の値を1つ取り出す",
      "<p><code>values = [6, 9, 4]</code> の先頭は位置0でした。後ろから指定するときは、最後の1個を <code>-1</code>、その一つ手前を <code>-2</code> と数えます。<code>values[-1]</code> では数の <code>4</code> が返ります。選ぶのは値そのものなので <code>[4]</code> というリストにはなりません。</p>",
      "<p>前のレッスンの <code>label.split('.')</code> で <code>'QA.2'</code> を分けると <code>['QA', '2']</code>、<code>'run.S.010'</code> なら <code>['run', 'S', '010']</code> です。どちらも時刻の文字列は末尾にあるので、どちらも <code>parts[-1]</code> で読めます。<code>parts[1]</code> だと前者は <code>'2'</code>、後者は <code>'S'</code> になります。</p>",
      "用意した2つのファイル名を順にピリオドで分け、最後の部品を1個だけ取り出してください。先頭のゼロを除いた整数にして、2、10 の順で表示します。",
      "それぞれの split('.') の結果の [-1] を読むと文字列です。その文字列を int() の丸括弧に渡します。",
      "values = [6, 9, 4]\nprint(values[-1])",
      "first = 'QA.2'\nsecond = 'run.S.010'\n",
      "first = 'QA.2'\nsecond = 'run.S.010'\nfirst_parts = first.split('.')\nsecond_parts = second.split('.')\nprint(int(first_parts[-1]))\nprint(int(second_parts[-1]))"
    ]
  }
];
