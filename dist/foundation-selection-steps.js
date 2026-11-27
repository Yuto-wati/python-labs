const foundationSelectionSteps = [
  {
    id: "fundamentals-digit-text",
    exampleOutput: "True\nFalse\nFalse\nFalse",
    expected: "False\nTrue\nFalse\nTrue",
    data: [
      "文字列・isdigit()", "数字だけで書かれたラベルを見分ける",
      "ファイルの時刻ラベルに、数として読めそうな文字が入っているかを調べます。",
      "文字列の .isdigit() を呼び、空っぽの文字列や文字の混ざったラベルも判定する",
      "<p><code>label.isdigit()</code> は、ドットの左の <code>label</code> に入っている文字列を調べます。調べる相手はドットの左にあるため、右側の <code>isdigit()</code> の丸括弧は空です。文字が1つ以上あり、そのすべてが数字なら <code>True</code>、それ以外は <code>False</code> が返ります。返り値は条件分岐でも使う真偽値です。</p>",
      "<p>最初に <code>labels</code> の <code>'007'</code> が <code>label</code> に入ります。<code>'0'</code>、<code>'0'</code>、<code>'7'</code> の3文字すべてが数字なので、最初の出力は <code>True</code> です。次の <code>''</code> は引用符の内側に文字が0個なので <code>False</code> です。<code>'7.0'</code> は点 <code>.</code>、<code>'x7'</code> は英字 <code>x</code> が混ざるので、どちらも <code>False</code> です。</p><p>この演習は半角の数字 <code>0</code>〜<code>9</code>、英字、点を使います。実際の <code>isdigit()</code> は全角の <code>'７'</code> なども数字と判定します。そのため <code>'７'.isdigit()</code> も <code>True</code> です。半角の数字だけを選びたい場合は <a href='index.html?lesson=fundamentals-ascii-text'>半角の数字だけを残すレッスン</a>へ進みます。</p>",
      "用意された labels を for で上から順にたどり、各文字列を .isdigit() で調べた結果を1行ずつ表示してください。最初の 'x20' は False、'009' は True、文字が0個の '' は False、'32' は True になります。表示は各行に True または False だけです。",
      "for の1回分で label に文字列が1つ入ります。字下げした内側で label.isdigit() の結果に名前を付け、その名前を print() に渡してください。",
      "labels = ['007', '', '7.0', 'x7']\nfor label in labels:\n    digits = label.isdigit()\n    print(digits)",
      "labels = ['x20', '009', '', '32']\n",
      "labels = ['x20', '009', '', '32']\nfor label in labels:\n    digits = label.isdigit()\n    print(digits)"
    ]
  },
  {
    id: "fundamentals-integer-text",
    exampleOutput: "007\n7\n8",
    expected: "013\n14\n002\n3",
    data: [
      "文字列を整数に変換・int()", "時刻ラベルを数として使う",
      "ファイルを探すときに使う文字列を残し、計算するときは整数に変えます。",
      "int() で半角の数字だけの文字列を整数に変え、元の文字列と別々に使う",
      "<p>ファイルの名前にある <code>'007'</code> は、引用符で囲まれた3文字の並びです。<code>int(raw)</code> の括弧にこの文字列が渡ると、<code>int()</code> は <code>0</code> が百の位、次の <code>0</code> が十の位、<code>7</code> が一の位だと読み、整数の <code>7</code> を返します。先頭の2つの <code>0</code> は数の大きさを変えません。見本では <code>raw</code> に元の <code>'007'</code> を入れたまま、返された <code>7</code> を別の名前 <code>step</code> に入れます。</p>",
      "<p><code>print(raw)</code> は入力の文字の並びを <code>007</code> と表示し、<code>print(step)</code> は整数を <code>7</code> と表示します。<code>next_step = step + 1</code> では整数の <code>7</code> に整数の <code>1</code> を足し、<code>next_step</code> に <code>8</code> が入るので最後に <code>8</code> と出ます。文字列の先頭の0がなくなったように見えるのは、計算用に作った新しい整数の表示です。見本の <code>raw</code> は実行後も <code>'007'</code> です。</p><p>ここで渡すのは空でない半角数字の文字列です。たとえば <code>int('x7')</code> は整数として読めないのでエラーになります。</p>",
      "labels にある '013' と '002' を for で順に取り出します。各回で、元のラベルを1行、そのラベルを int() で整数に変えて1を足した値を次の1行に表示してください。出力は上から 013、14、002、3 の4行です。元のラベルを受け取る名前と、整数を入れる名前を分けてください。",
      "1回目は raw に '013' が入ります。step = int(raw) で 13 を得て、next_step = step + 1 で 14 を得ます。print(raw) と print(next_step) をこの順に書きます。",
      "raw = '007'\nstep = int(raw)\nnext_step = step + 1\nprint(raw)\nprint(step)\nprint(next_step)",
      "labels = ['013', '002']\n",
      "labels = ['013', '002']\nfor raw in labels:\n    step = int(raw)\n    next_step = step + 1\n    print(raw)\n    print(next_step)"
    ]
  },
  {
    id: "fundamentals-list-comprehension",
    exampleOutput: "[5, 3, 8]\n[4, 2, 7]",
    expected: "[8, 5]\n[14]\n[5, 2]",
    data: [
      "リスト内包表記", "各データを同じ計算で変えて新しいリストを作る",
      "for で一件ずつ読んだ結果を、角括弧の中に集めます。",
      "リスト内包表記で、取り出した値を順に計算して新しいリストに入れる",
      "<p><code>[depth + 1 for depth in depths]</code> は、角括弧の中で新しいリストを作る書き方です。読むときは、まず右の <code>for depth in depths</code> を見ます。<code>depths</code> から順番に値を1つずつ取り出し、毎回 <code>depth</code> という名前で使います。次に左側の <code>depth + 1</code> をその値で計算します。計算1回につき、答えを新しいリストの末尾に1つ入れます。この書き方を<strong>リスト内包表記</strong>と呼びます。</p>",
      "<p>見本の <code>depths</code> は <code>[4, 2, 7]</code> です。1回目は <code>depth = 4</code> なので <code>4 + 1</code> の答え <code>5</code>、2回目は <code>2 + 1</code> の <code>3</code>、3回目は <code>7 + 1</code> の <code>8</code> を入れます。結果は <code>[5, 3, 8]</code> です。入力と同じ順番で並びます。<code>adjusted</code> に入るのはこの新しいリストで、元の <code>depths</code> は <code>[4, 2, 7]</code> のままです。入力が空の <code>[]</code> なら、取り出す値が0個なので結果も <code>[]</code> になります。</p>",
      "small と large は別々の地点の水深です。各リストの値すべてに用意された offset を足し、それぞれ新しいリストを作ってください。加算後の small、加算後の large、元の small をこの順に表示します。出力は [8, 5]、[14]、[5, 2] です。元のリストの中身はそのままにしてください。",
      "1つ目は [depth + offset for depth in small] と書くと、small から 5、2 の順に depth に入り、8、5 が結果に入ります。large に対しても同じ形で書きます。",
      "depths = [4, 2, 7]\nadjusted = [depth + 1 for depth in depths]\nprint(adjusted)\nprint(depths)",
      "small = [5, 2]\nlarge = [11]\noffset = 3\n",
      "small = [5, 2]\nlarge = [11]\noffset = 3\nsmall_adjusted = [depth + offset for depth in small]\nlarge_adjusted = [depth + offset for depth in large]\nprint(small_adjusted)\nprint(large_adjusted)\nprint(small)"
    ]
  },
  {
    id: "fundamentals-filter-comprehension",
    exampleOutput: "[5, 8]",
    expected: "[6, 8]",
    data: [
      "リスト内包表記の if", "条件に合う値だけを新しいリストに集める",
      "各値を取り出すたびに条件を調べ、選んだ値だけを結果に入れます。",
      "リスト内包表記の末尾に if を書き、条件が True の回だけ左側の結果を入れる",
      "<p><code>[depth for depth in depths if depth &gt;= minimum]</code> は、右側の <code>for</code> で値を1つ取り出すたびに、末尾の <code>if</code> で条件を確かめます。<code>True</code> の回だけ、いちばん左の <code>depth</code> を結果のリストに入れます。<code>False</code> の回は何も入れず、次の値へ進みます。普通の <code>if</code> の行末に書いていたコロンは、この角括弧の末尾の <code>if</code> には付きません。</p>",
      "<table class=\"dictionary-table\"><thead><tr><th scope=\"col\">for が渡す値</th><th scope=\"col\">最低値 5 との比較</th><th scope=\"col\">その回の結果</th></tr></thead><tbody><tr><th scope=\"row\">3</th><td>3 は 5 未満なので False</td><td>入れない</td></tr><tr><th scope=\"row\">5</th><td>5 は 5 以上なので True</td><td>5 を入れる</td></tr><tr><th scope=\"row\">4</th><td>4 は 5 未満なので False</td><td>入れない</td></tr><tr><th scope=\"row\">8</th><td>8 は 5 以上なので True</td><td>8 を入れる</td></tr></tbody></table><p>したがって表示は <code>[5, 8]</code>。左側に <code>depth + 1</code> を置いた場合も、比較するのは足す前の <code>depth</code> です。例えば <code>4</code> は条件を通らないので、<code>4 + 1</code> の答えが5になることは選ぶ理由になりません。</p>",
      "levels の中から limit 以上の値だけを選び、選んだ値に1を足した数を、新しいリストにして表示してください。用意された levels は [2, 5, 7, 4]、limit は 5 です。5 と7 を選ぶので、完成時の表示は [6, 8] です。条件は足す前の値で調べます。",
      "for level in levels で順番を決め、末尾の if level >= limit で選びます。True の回に入れたい結果 level + 1 を、角括弧の左側に書いてください。",
      "depths = [3, 5, 4, 8]\nminimum = 5\nselected = [depth for depth in depths if depth >= minimum]\nprint(selected)",
      "levels = [2, 5, 7, 4]\nlimit = 5\n",
      "levels = [2, 5, 7, 4]\nlimit = 5\nselected = [level + 1 for level in levels if level >= limit]\nprint(selected)"
    ]
  }
];
