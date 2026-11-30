const grammarBlocksControl = [
  {
    id: "conditions",
    exercises: [["elif", "elif で条件を追加する"], ["elif-order", "重なる条件を並べる"]],
    title: "if・elif・else で進む道を選ぶ",
    note: "if、elif、else の見出しは同じ深さにそろえます。Python は上から条件を確かめ、最初に成り立った見出しの内側を実行します。ひとつ選ぶと、その組の残りを飛ばして次の仕事へ進みます。",
    rows: [
      ["if 条件:", "最初にこの条件を調べます。成り立つと、その直後の字下げした行を実行します。"],
      ["elif 別の条件:", "手前の条件が全部成り立たなかったときに調べます。条件を追加したい数だけ並べられます。"],
      ["else:", "上の条件がどれも成り立たなかったときに実行します。条件を書く場所はありません。省略すると、この場合は組の次の行へ進みます。"]
    ],
    example: "depth = 8\nif depth > 12:\n    print('深い')\nelif depth > 6:\n    print('やや深い')\nelse:\n    print('浅い')\nprint('観測を続ける')",
    result: "8 > 12 は成り立たず、8 > 6 が成り立つので「やや深い」と表示します。else の中は飛ばします。最後は、字下げが if の深さに戻った print で「観測を続ける」と表示します。depth を 15 に変えると最初の if で「深い」、3 に変えると最後の else で「浅い」が選ばれます。"
  },
  {
    id: "loops",
    exercises: [["range-stop", "番号を受け取って繰り返す"], ["while-loop", "条件が成り立つ間だけ繰り返す"],
      ["break-loop", "途中で抜ける"], ["continue-loop", "今の回を飛ばす"], ["loop-else", "最後まで探した場合を扱う"],
      ["while-else", "条件が偽になったときの処理を分ける"], ["nested-loop", "二重の繰り返しを書く"]],
    title: "for・while と else で繰り返す",
    note: "for は値を一つずつ取り出し、while は毎回先に条件を確かめます。どちらでも else を使うと、繰り返しが予定どおりに終わったときの仕事を追加できます。else の見出しは for や while と同じ深さです。",
    rows: [
      ["for 名前 in 並び:", "並びから値を一つ取り出して名前に結び、字下げした行を実行します。次の値でも同じ行を実行し、残りがなくなれば終わります。"],
      ["for と組になる else:", "次の値がなくなって for が終わったときに実行します。空の並びで一度も繰り返さなかったときも実行します。"],
      ["while 条件:", "繰り返しのたびに、先に条件を調べます。成り立つ間は字下げした行を実行し、成り立たなくなったところで終わります。"],
      ["while と組になる else:", "条件が成り立たなくなって while が終わったときに実行します。最初から条件が成り立たない場合も実行します。"],
      ["break", "最も内側の繰り返しをその場で打ち切ります。その繰り返しに付いている else は飛ばし、組の次の行に進みます。"]
    ],
    example: "for place in ['海', '湾']:\n    if place == '湾':\n        print('湾を発見')\n        break\nelse:\n    print('湾は見つからない')\nprint('探す作業を終了')\n\nremaining = 2\nwhile remaining > 0:\n    print(remaining)\n    remaining = remaining - 1\nelse:\n    print('数え終わり')\nprint('次へ')",
    result: "for は2個目の '湾' で「湾を発見」と表示し、break で打ち切ります。else を飛ばし、字下げが元に戻った行で「探す作業を終了」と表示します。while は 2 と 1 を表示します。remaining が 0 になって条件で終わるので、else の中で「数え終わり」と表示し、字下げが元に戻った最後の行で「次へ」と表示します。"
  },
  {
    id: "exceptions",
    title: "try・except・except*・finally で例外を扱う",
    note: "処理中に起きてそのままでは続けられない出来事を、例外と呼びます。try とその後に続く見出しは同じ深さにそろえます。受け取り方は except か except* のどちらかで、混ぜると SyntaxError です。片付けだけが必要なら try と finally の組でも書けます。else を使う場合は、その前に except または except* が必要です。",
    rows: [
      ["try:", "まずここに字下げした行を上から実行します。途中で例外が起きると、その行で try の中は中断し、対応する受け取り先を探します。"],
      ["except 例外の種類:", "起きた例外が指定した種類に当てはまると、中を実行します。複数書いた場合は上から探し、最初に当てはまった一つを実行します。except ExceptionGroup: は例外のまとまり全体を一つとして受け取ります。"],
      ["except ValueError as error:", "ValueError を受け取るとき、起きた例外を error という名前で本体の中から使えます。except (ValueError, TypeError): と書けば、どちらかの種類を一つの本体で扱います。種類を省いた except: は全種類に当てはまるので、並べる場合は最後に置きます。"],
      ["except* 例外の種類:", "複数の例外を一つにまとめた ExceptionGroup などを、種類ごとに分けて受け取ります。グループに複数種類が入っていれば、該当する except* が上から順に複数実行されます。受け取り先が見つからない分は、外側へ伝わります。"],
      ["except* ValueError as errors:", "当てはまった部分を errors という名前で受け取れます。たとえば一つのまとまりに ValueError が2件あれば、errors はその2件を含むまとまりです。"],
      ["else:", "途中で例外が起きたり return などで外へ移ったりせず、try の最後まで進んだときに実行します。"],
      ["finally:", "Python がこの try の組を出るときに実行します。処理が終わったときも、例外が起きて外側へ伝わるときも、ここでファイルを閉じるなどの終了時の仕事ができます。"]
    ],
    example: "try:\n    value = int('海')\nexcept ValueError:\n    print('数字の形を確認')\nelse:\n    print('変換した値', value)\nfinally:\n    print('変換の確認を終了')\n\ntry:\n    raise ExceptionGroup('入力の問題', [ValueError('水温'), TypeError('水深')])\nexcept* ValueError:\n    print('値の問題を受け取る')\nexcept* TypeError:\n    print('型の問題を受け取る')\nprint('入力の確認を終了')",
    result: "int('海') で ValueError が起きるので「数字の形を確認」が表示されます。else は飛び、finally で「変換の確認を終了」と表示します。字下げが元に戻ったところで、次の try に進みます。そこでは raise で二つの例外をまとめて発生させるので「値の問題を受け取る」「型の問題を受け取る」の順に表示します。両方の受け取りが終わり、字下げが元に戻った最後の print で「入力の確認を終了」と表示します。"
  },
  {
    id: "matching",
    exercises: [["match-case", "文字列を case と照らし合わせる"], ["match-default", "case _ でほかの値を扱う"]],
    title: "match・case で値の形を照らし合わせる",
    note: "match で調べる値を一つ決め、case に書いた当てはめ方を上から試します。この当てはめ方をパターンと呼びます。case は match より一段、中の仕事は case よりさらに一段深く書きます。",
    rows: [
      ["match 調べる値:", "ここで調べる値を一度求め、内側の case を上から試します。"],
      ["case パターン:", "値がパターンに当てはまると、中の行を実行します。たとえば case '海': は値が文字列 '海' と等しいときに当てはまります。"],
      ["case パターン if 条件:", "パターンに当てはまってから追加の条件を調べます。条件も成り立つときに中を実行し、条件が成り立たなければ次の case を試します。"],
      ["case _:", "どんな値にも当てはまります。「ここまでどれも選ばれなかったとき」の行き先として、最後に書きます。不要なら省略でき、その場合はどれにも当てはまらなければ match の組の外に進みます。"]
    ],
    example: "place = '湾'\ndepth = 8\nmatch place:\n    case '海':\n        print('海の観測')\n    case '湾' if depth >= 10:\n        print('深い湾の観測')\n    case '湾':\n        print('湾の観測')\n    case _:\n        print('そのほかの観測')\nprint('観測を続ける')",
    result: "place は '湾' なので、最初の '海' には当てはまりません。2番目は '湾' に当てはまりますが、8 >= 10 が成り立ちません。そこで3番目の case が選ばれ、「湾の観測」と表示します。残りの case は飛ばします。最後は2段分の字下げが戻った print が動き、「観測を続ける」と表示します。"
  }
];
