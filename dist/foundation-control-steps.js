const foundationControlSteps = [
  {
    id: "fundamentals-compare-values",
    exampleOutput: "False\nTrue",
    expected: "False\nTrue\nTrue",
    data: [
      "数の比較・真偽値",
      "二つの数を比べて True か False を得る",
      "「5以上」に5を含め、足りるかどうかを調べます。",
      "二つの値を >= で比べ、結果を名前に入れる",
      "<p>二つの数を比べる式から、条件が成り立つときは <code>True</code>、成り立たないときは <code>False</code> が得られます。この二つを<strong>真偽値</strong>と呼びます。コードに直接書くときは先頭を大文字にし、引用符は付けません。</p><p><code>左 &gt;= 右</code> は「左の数が右の数以上」かどうかを調べます。左が右より大きいときと、左と右が等しいときに <code>True</code> になります。<code>&gt;</code> と <code>=</code> は続けて書きます。</p>",
      "<p>見本では、観測に水深5以上が必要です。<code>first_ready = first_depth &gt;= 5</code> では、まず右側の式で水深4と5を比べます。4は5に届かないので <code>False</code> を得て、<code>first_ready</code> にその値を入れます。次の水深はちょうど5なので、<code>second_ready</code> には <code>True</code> が入ります。最後の2行で比べた結果を表示します。</p>",
      "作業に使えるロープは、長さが minimum_length 以上のものです。short_rope、edge_rope、long_rope の長さを minimum_length と比べる式を書いてください。比べた結果を順に short_fits、edge_fits、long_fits に入れ、1行ずつ表示します。最低限必要な長さと同じ edge_rope も使えるので、出力は順に False、True、True です。",
      "各比較式の左にロープの長さを表す名前、右に最低限必要な長さを表す名前 minimum_length を書きます。比較式は代入の = の右側に置きます。",
      "first_depth = 4\nsecond_depth = 5\nfirst_ready = first_depth >= 5\nsecond_ready = second_depth >= 5\nprint(first_ready)\nprint(second_ready)",
      "minimum_length = 10\nshort_rope = 8\nedge_rope = 10\nlong_rope = 12\n",
      "minimum_length = 10\nshort_rope = 8\nedge_rope = 10\nlong_rope = 12\nshort_fits = short_rope >= minimum_length\nedge_fits = edge_rope >= minimum_length\nlong_fits = long_rope >= minimum_length\nprint(short_fits)\nprint(edge_fits)\nprint(long_fits)"
    ]
  },
  {
    id: "fundamentals-else-branch",
    exampleOutput: "最低水深に届かない\n記録終了",
    expected: "作業できる\n確認終了",
    data: [
      "if・elseで処理を選ぶ",
      "条件が成り立つ場合と成り立たない場合を分ける",
      "一つの条件で、二つの本体のどちらを動かすか決めます。",
      "if と else のどちらかで結果を決め、外側で使う",
      "<p><code>if 条件:</code> の下には、条件が <code>True</code> のときに動かす行を書きます。<code>False</code> のときにも行うことがあれば、その本体の直後で <code>if</code> と同じ位置に <code>else:</code> と書き、さらに一段右に <code>False</code> のときの処理を書きます。<code>else:</code> の行には条件式を書きません。<code>if</code> で調べた条件の結果で、どちらか一方の本体が動きます。</p>",
      "<p>見本では <code>depth</code> が4です。<code>depth &gt;= 5</code> は <code>False</code> なので、<code>else</code> の本体で「最低水深に届かない」を表示します。もし水深が5なら、比較は <code>True</code> になり、<code>if</code> の本体で「観測できる」を表示します。最後の <code>print('記録終了')</code> は字下げを戻してあるので、どちらの場合も1回動きます。</p>",
      "作業には minimum_ropes 本以上のロープが必要です。用意した本数 ropes が条件を満たすなら status に「作業できる」、それ以外なら「作業できない」を入れる if と else を書いてください。字下げを戻し、status と「確認終了」を別々の行に表示します。最低限の8本では「作業できる」「確認終了」、7本では「作業できない」「確認終了」です。8本と7本で確かめてください。",
      "前のレッスンの >= で必要な本数を比較します。if と else の本体では、表示に使う文字列を status に代入します。print(status) は字下げを戻して一度だけ書きます。",
      "depth = 4\nif depth >= 5:\n    print('観測できる')\nelse:\n    print('最低水深に届かない')\nprint('記録終了')",
      "ropes = 8\nminimum_ropes = 8\n",
      "ropes = 8\nminimum_ropes = 8\nif ropes >= minimum_ropes:\n    status = '作業できる'\nelse:\n    status = '作業できない'\nprint(status)\nprint('確認終了')"
    ]
  },
  {
    id: "fundamentals-loop-total",
    exampleOutput: "8",
    expected: "15",
    data: [
      "forで合計を更新する",
      "リストの値を一つずつ合計に足す",
      "一つ前の合計を次の繰り返しでも使います。",
      "最初の合計、本体での更新、最後の表示を書く位置を決める",
      "<p>リストを順に読みながら合計を出すには、途中までの合計を覚える名前を一つ用意します。まだ何も足していないので、見本では繰り返しの前に <code>total = 0</code> と書きます。<code>for</code> の本体の <code>total = total + amount</code> は、今の <code>total</code> と今回の <code>amount</code> を足した結果で <code>total</code> を更新します。</p>",
      "<p>見本では <code>amount</code> が順に2、5、1になります。1回目は <code>0 + 2</code> で合計2、2回目は <code>2 + 5</code> で7、3回目は <code>7 + 1</code> で8です。すべて足したあと、字下げを戻した行で8を一度だけ表示します。リストが空の <code>[]</code> なら本体は一度も動かず、最初に用意した0が表示されます。</p>",
      "朝の在庫は opening_stock にあり、そのあと arrivals の数だけ順番に品物が届きます。練習コードは、届くたびに stock を朝の数に戻してしまうため、最後に届いた分だけが加わって6と表示されます。朝の在庫にすべての入荷数を足せるよう、初期値を入れる行の位置を直してください。最終在庫は15と1行だけ表示されます。arrivals が空の [] の場合は4と表示されることも確かめてください。",
      "朝の在庫を stock に入れるのは1回です。for の前、本体の中、for の後のうち、最初の入荷を読む前に1回だけ動く位置はどこでしょうか。",
      "amounts = [2, 5, 1]\ntotal = 0\nfor amount in amounts:\n    total = total + amount\nprint(total)",
      "opening_stock = 4\narrivals = [3, 6, 0, 2]\n\nfor arrived in arrivals:\n    stock = opening_stock\n    stock = stock + arrived\nprint(stock)",
      "opening_stock = 4\narrivals = [3, 6, 0, 2]\n\nstock = opening_stock\nfor arrived in arrivals:\n    stock = stock + arrived\nprint(stock)"
    ]
  }
];
