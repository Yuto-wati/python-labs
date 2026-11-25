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
      1: "保存しない回に使う nullcontext を読み込みます。",
      2: "ファイルの場所を表す Path を読み込みます。",
      4: "文字列 'station.txt' を Path に渡し、これから書くファイルの場所を用意します。",
      5: "settings には False と True がこの順で入ります。最初の回は保存なし、次の回は保存ありです。"
    },
    summary: "準備したファイルの場所を使い、settings の値ごとに、ファイルを開くか決める処理を書き足します。"
  },
  solution: {
    lines: {
      4: "場所の値 Path('station.txt') を path に入れます。この時点でファイルは開きません。",
      5: "settings は最初が False、次が True の2個の値です。",
      6: "1回目の enabled は False、2回目は True です。",
      7: "1回目は nullcontext(None) の開始処理から None が返って writer に入ります。2回目は path.open('w', encoding='utf-8') で station.txt を開き、writer がそのファイルを指します。",
      8: "1回目は None そのものなので True、2回目は開いたファイルなので False と表示します。",
      9: "1回目の writer は None なので書き込みを飛ばします。2回目は writer が開いたファイルなので字下げされた行へ進みます。",
      10: "書き込むときは writer.write の引数に文字列 '沿岸' を渡します。戻り値は書いた文字の数の2です。2回目の with を出るとファイルが閉じます。",
      11: "2回の繰り返しを出た後で station.txt を UTF-8 の文字列として読み直し、出力欄に 沿岸 と表示します。"
    },
    summary: "保存しない回はファイルを開きません。保存する回だけ station.txt に「沿岸」を書きます。",
    output: "True\nFalse\n沿岸"
  }
};
