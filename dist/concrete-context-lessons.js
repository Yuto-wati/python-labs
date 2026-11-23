const contextLessonWalkthroughs = {
  example: {
    lines: {
      1: "Pythonに付属する contextlib から nullcontext という名前の道具を読み込みます。nullcontext を呼ぶと、開いたファイルがない場合にも with に渡せる値を作れます。この行で読み込んだ名前を5行目で使います。",
      2: "pathlib から Path を読み込みます。Path はファイルやフォルダの場所を表す値を作るクラスです。4行目でファイル名の文字列を渡します。",
      3: "真偽を表す値 False を write に結び付けます。ここでは write は「ファイルに書く設定か」を覚える名前です。入力がこの False なので、5行目では書き込み用のファイルを選ばない方向に進みます。",
      4: "Path の丸括弧に文字列 'optional.txt' を渡します。今の作業フォルダの中の optional.txt という場所を表す値ができ、path がその値を指します。ここで用意するのは、5行目の path.open が使える場所の情報です。",
      5: "先に if の直後の write を読みます。値は False なので else 側の nullcontext(None) だけを呼びます。左側の path.open('w') は実行されません。nullcontext の1番目の受け取り口 enter_result に None（ここでは書き込み先がないことを表す値）が入り、None を覚えた with 用の値が一つできます。with がその値の開始処理 __enter__() を呼ぶと、渡しておいた None が返ります。as writer により、writer はその None を指します。",
      6: "writer はいま None そのものです。is は左と右が同じ一個の値を指すかを調べ、is not はその反対を調べます。writer is not None は「writer が指すのは None 以外か」と尋ねるので、結果は False です。if の直下で一段深く字下げした7行目を飛ばします。",
      7: "この行は6行目の条件が True のときにだけ動きます。今回は False なので、writer.write を取り出すところも、文字列 'result' を渡すところも実行されません。次は一段浅い8行目へ進みます。",
      8: "6行目の if と同じ深さまで字下げが戻ります。with の中で、if の判断が済んだあとに実行する行です。writer is None を先に調べると、writer は None そのものなので True になります。print に渡る1番目の引数は、この真偽値 True です。出力欄に True と1行表示されます。この行でコードが終わり、with から出ると nullcontext の終了処理が働きます。今回は閉じるファイルがなく、終了処理では追加の仕事をしません。"
    },
    summary: "write の False により、選ばれるのは nullcontext(None) です。その開始処理から None を受け取った writer を使って、書き込みを飛ばします。出力欄は True の1行です。optional.txt を作ったり開いたりする処理は実行されません。",
    output: "True",
    observations: [
      ["3行目の直後。同じ字下げで加える", "print(write)", "False"],
      ["4行目の直後。同じ字下げで加える", "print(path)", "optional.txt"],
      ["5行目のすぐ下。半角スペース4個で字下げして加える", "    print(writer)", "None"],
      ["5行目のすぐ下。半角スペース4個で字下げして加える", "    print(writer is not None)", "False"]
    ],
    alternative: {
      change: "3行目を write = True にすると、同じコードがファイルに書く方向に進みます。",
      rows: [
        ["write = True", "write は真偽値 True を指します。5行目の if write が成立します。"],
        ["with (path.open('w') if write else nullcontext(None)) as writer:", "左側の path.open('w') だけを呼びます。ドットの左の path は optional.txt の場所を指し、丸括弧の文字列 'w' が、開き方を決める引数 mode に入ります。ファイルは文字の書き込み用に開き、なければ作り、すでにあればこの時点で中身を空にします。with の開始処理は開いたファイルの値を返すので、writer はそのファイルを指します。"],
        ["    if writer is not None:", "writer が指すのは開いたファイルの値です。None と同じ一個の値ではないため、条件は True になります。"],
        ["        writer.write('result')", "ドットの左の writer は開いた optional.txt を指します。右の write の丸括弧に渡した文字列 'result' が引数 text に入り、そのファイルに書かれます。戻り値は書いた文字数の 6 です。この行には print がないため、6 は出力欄に現れません。"],
        ["    print(writer is None)", "writer は開いたファイルを指しているので、writer is None が返すのは False です。print の1番目の引数に False が入り、出力欄に False と表示されます。これが with の最後の行です。with を出るとファイルが閉じ、optional.txt の中身が result になります。"]
      ],
      output: "False"
    }
  },
  starter: {
    lines: {
      1: "contextlib から ExitStack を読み込みます。ExitStack() を呼ぶと、後で閉じるものなどを登録するための空の管理役を作れます。",
      2: "pathlib から、ファイルの場所を表す値を作る Path を読み込みます。練習では 'S.txt' と 'V.txt' の場所を作るときに使います。",
      3: "文字列 'S' と 'V' をこの順でまとめたタプルを作り、names がその値を指すようにします。for で読むと、最初に 'S'、次に 'V' を取り出せます。",
      4: "# で始まる行は人が読むコメントです。ここから、二つのファイルを開く、文字を書く、閉じた状態を調べる処理を足します。"
    },
    summary: "ここまで実行すると、読み込んだ二つの名前と、names が指す ('S', 'V') が使えるようになります。ファイルを開く行や print を追加すると、ファイルの中身や出力欄で結果を確認できます。"
  },
  solution: {
    lines: {
      1: "contextlib から ExitStack を読み込みます。4行目で、この名前を丸括弧付きで呼び、片付けをまとめる値を一つ作ります。",
      2: "pathlib から、ファイルの場所を表す値を作る Path を読み込みます。5行目で、開く二つのファイルの場所を一つずつ作ります。",
      3: "文字列 'S' と 'V' をこの順でまとめたタプルを作り、names がその値を指すようにします。5行目の for で一つずつ取り出します。",
      4: "引数なしの ExitStack() で、片付けをまだ何も登録していない管理役を作ります。with がその値の __enter__() を呼ぶと同じ管理役が返り、as stack により stack がその値を指します。字下げした範囲が終わるとき、ここに登録した終了処理を後に登録したものから行います。",
      5: "波括弧の中の for name in names で、最初は name に 'S' が入ります。f'{name}.txt' の {name} に文字 S を入れて、文字列 'S.txt' を作ります。Path('S.txt') が表す場所を .open('w') で文字の書き込み用に開くと、開いたファイルの値ができます。これを stack.enter_context の1番目の引数に渡すと、使い始める処理が行われ、そのファイルを閉じる仕事が stack に登録されます。返ったファイルの値を、辞書のキー 'S' に対応させます。次は name に 'V' が入り、同じ手順で V.txt を開き、返ったファイルの値をキー 'V' に対応させます。writers が指す辞書には、文字列 'S' と 'V' に、開いた二つのファイルの値が対応しています。",
      6: "writers.items() を呼んで、辞書のキーと対応する値をペアで取り出せるようにします。for name, writer in ... の1回目では、name が文字列 'S'、writer が開いている S.txt の値を指します。2回目では、name が文字列 'V'、writer が開いている V.txt の値を指します。字下げした7行目を組ごとに一回ずつ実行します。",
      7: "1回目は S.txt の writer.write に 'S' を渡し、2回目は V.txt の writer.write に 'V' を渡します。それぞれ1文字が書かれ、write が返す値はどちらも整数 1 です。この行は1を出力欄には表示しません。繰り返しが終わると with の外へ出ます。そこで stack は先に V.txt、次に S.txt を閉じます。",
      8: "字下げが元に戻り、ここでは二つとも閉じています。writers.values() で辞書の値を入れた順に取り出すので、最初は S.txt のファイルの値、次に V.txt のファイルの値です。それぞれの .closed を読むと True が得られます。角括弧の中の繰り返しでリスト [True, True] ができ、print の引数にそのリストを入れるので、出力欄に [True, True] と表示されます。",
      9: "8行目と同じ順に、S.txt、V.txt の .closed を一つずつ調べます。all は受け取る値がすべて真なら True を返します。この例では True が二つなので all の結果も True です。assert が確認してそのまま先へ進みます。False なら確認に失敗したことを知らせる AssertionError が起きます。"
    },
    summary: "S.txt の中身は S、V.txt の中身は V です。with の出口で V.txt、S.txt の順に閉じます。閉じた状態は辞書に入れた S.txt、V.txt の順で読み取るので、出力欄に [True, True] が1行表示されます。",
    output: "[True, True]"
  }
};
