const grammarBlocksScopes = [
  {
    id: "functions",
    title: "def で処理を用意し、呼び出しで中へ入る",
    note: "def の行まで来ると、後で呼び出せる関数を作ります。下に字下げした部分を関数の本体と呼びます。普通の関数では、名前の後ろに丸括弧を付けて呼び出したときに、その本体を実行します。",
    rows: [
      ["def 名前(受け取る名前):", "名前と、渡された値を受け取る場所を用意します。add_one(4) と呼べば、受け取る名前 number に 4 が入り、字下げした本体へ進みます。"],
      ["return 値", "本体の中で return に来たら、普通の関数では値を呼び出した場所へ返して、その関数の実行を終えます。例えば return number + 1 は、number が 4 なら 5 を返します。return だけで終える場合や、return を通らずに最後まで実行した場合は None（返す値がないことを表す値）が返ります。"],
      ["yield 値", "yield を含む def を呼ぶと、ジェネレーター（値を一つずつ取り出せるもの）が手に入ります。最初の next(...) で本体を先頭から進め、yield に達すると値を一つ渡してそこで待ちます。次の next(...) でその続きから進みます。"]
    ],
    example: `def add_one(number):
    return number + 1

def counts():
    yield 2
    yield 3

waiting = counts()
print(add_one(4))
print(next(waiting))
print(next(waiting))`,
    result: "waiting = counts() の位置で字下げが戻り、関数の外の処理が始まります。ここでは waiting にジェネレーターが入ります。次の行の add_one(4) が戻した 5 を表示し、その後の二つの next(waiting) で本体を順に進めて 2、3 を別々の行に表示します。"
  },
  {
    id: "classes",
    title: "class の中では、その場で型を組み立てる",
    note: "class の行まで来ると、その直下に字下げした本体をその場で上から実行します。中に def があれば、クラスで使える処理を用意します。その def の下にもう一段字下げした本体は、後でその処理を呼んだときに動きます。",
    rows: [
      ["class 名前:", "下の字下げへすぐに進みます。その段の print は、クラスが作られるときに実行されます。class の本体を終えると、作ったクラスをその名前で使えます。"],
      ["class の内側の def 処理名(self):", "class の字下げへ進んだときに、処理を定義します。この処理を、作った値のメソッドとして呼べます。card.show() と書くと self には card が指す値が入り、def の内側の字下げを実行します。"]
    ],
    example: `class Card:
    print('型を作る')

    def show(self):
        print('カードを表示')

print('定義の外')
card = Card()
card.show()`,
    exercises: [
      ["class-attribute", "クラス直下に共通の設定を置く"],
      ["inheritance", "親のメソッドを受け継ぐ"],
      ["property", "属性を読み取ると計算するようにする"],
      ["dataclass-basic", "属性の一覧から初期化を用意する"]
    ],
    result: "最初に class の直下の print が動き、「型を作る」と表示します。print('定義の外') の行で字下げが一番左まで戻り、次に「定義の外」と表示します。その後 Card() で作った値に対して card.show() と書いたところで、def の内側へ進み「カードを表示」が出ます。"
  },
  {
    id: "contexts",
    title: "with に入るときと出るときの仕事を任せる",
    note: "with は、使う前の準備と使った後の片付けを、対応している対象に任せる書き方です。下に字下げした部分の間だけ、その準備が整った状態で作業できます。字下げの外へ進むと、対象が決めた片付けが行われます。",
    rows: [
      ["with 対象 as 名前:", "まず対象の「入るときの仕事」を行います。そこから返った値を as の右の名前で使い、下の字下げに進みます。例えば StringIO は、文字を読み書きする道具そのものを渡します。受け取る名前は省略できます。"],
      ["with 対象1 as a, 対象2 as b:", "二つの対象を一つの本体で使います。左から順に対象1、対象2へ入り、字下げ部分を実行します。出るときは対象2、対象1の順です。with を二段に重ねたときと同じ順番になります。"],
      ["with の字下げを抜けるとき", "通常の終わりに加えて、途中で return したりエラーで外へ出たりする場合も、対象の「出るときの仕事」が先に行われます。例えば読み書き用のファイルはこの時点で閉じられます。"]
    ],
    example: `from io import StringIO

with StringIO('海') as first, StringIO('湾') as second:
    print(first.read(), second.read())
    print(first.closed, second.closed)

print(first.closed, second.closed)`,
    exercises: [["with-protocol", "with の入口と as が受ける文字列を見る"], ["with-exit", "例外が起きたときの片付けを見る"]],
    result: "StringIO は、ファイルと同じ書き方で文字を読み書きできる道具です。本体の一行目で「海 湾」、二行目では両方とも開いているので False False が出ます。最後の print で字下げが一番左に戻り、その手前で second、first の順に閉じられます。最後の表示は True True です。"
  },
  {
    id: "async",
    title: "async def・async for・async with で待ち時間をはさむ",
    note: "時間がかかる仕事を待つ間に、Python が別の仕事へ進める仕組みを非同期と呼びます。async の見出しは、関数を作る、次の値を受け取る、準備と片付けをする、という処理を待ち時間のある場面で使えるようにします。",
    rows: [
      ["async def 名前(受け取る名前):", "見出しで、待ち時間をはさめる関数を定義します。この例の main() を呼ぶと、これから進める仕事が得られます。Python Lab では await main() で main の本体へ進みます。yield のある readings は、値を渡すたびに待ち合わせできる作りで、async for から使います。"],
      ["async for 名前 in 値を順に渡す対象:", "次の値が届くのを待ち、値が届いたら名前に入れて下の字下げを一回実行します。この例では readings() から 3 が届くので depth に入れます。"],
      ["else:（async for と同じ深さ）", "値を最後まで受け取り終えた場合に、この下の字下げを一度実行します。最初から値が0個の場合もここへ進みます。break で途中終了した場合は、ループ全体の外へ進みます。"],
      ["async with 対象 as 名前:", "「入るときの仕事」の完了を待ち、その処理で得た値を as の右の名前で受け取れます。出るときは「出るときの仕事」の完了を待ちます。この例は as を省略しており、lock を使う権利を得てから本体に入り、出るときにその権利を返します。"],
      ["await 待つ対象", "指定した仕事が終わるまで待ち、結果がそろえば後ろの処理へ進みます。待つ間に別の仕事が進むこともあります。await は式の一部です。文末に : を付けて下に本体を書く見出しは、async for や async with などです。"]
    ],
    example: `import asyncio

async def readings():
    await asyncio.sleep(0)
    yield 3

async def main():
    lock = asyncio.Lock()
    async with lock:
        async for depth in readings():
            print(depth, lock.locked())
        else:
            print('全部読んだ')
    print(lock.locked())

await main()`,
    result: "ロックは一度に一つの仕事だけが中へ入れるようにする道具です。readings は await で待機をはさんでから 3 を渡します。最初の print では 3 が届き、ロックを使っているので 3 True と表示します。else は字下げを async for とそろえた位置にあり、値を最後まで読んで「全部読んだ」と表示します。次の print は async with と同じ深さまで字下げが戻った位置です。その前にロックが解放されるので False と表示します。最後の await main() は定義の外にあり、この一連の処理を始めます。通常の .py ファイルとして動かす場合は、最後の行を asyncio.run(main()) に置き換えます。"
  }
];
