const foundationCheckpointTopics = [
  {
    id: "basics", title: "書き方とエラー",
    questions: [
      ["if True:\nprint(3)", "2行目の IndentationError", "1行目の NameError", "3 を表示", "コロンの次には、if の内側に入る行が必要です。2行目の print が if と同じ位置から始まるので、IndentationError: expected an indented block after 'if' statement on line 1 と出ます。print(3) の左に半角空白を4個入れると、if の内側になり、3が表示されます。", "error-indent"],
      ["depth = 8\nprint(depths)", "2行目の NameError", "1行目の SyntaxError", "8 を表示", "2行目で NameError: name 'depths' is not defined が出ます。最初の行で8に付けた名前は depth です。print(depth) と綴りをそろえると8を表示します。", "error-name"],
      ["depth = '8'\nprint(depth + 2)", "2行目の TypeError", "82 を表示", "10 を表示", "文字列に整数はそのまま足せません。TypeError: can only concatenate str (not \"int\") to str が出ます。数として足す場合は int(depth) を使います。", "error-type"],
      ["# print(8)\nprint(2)", "2", "8、その次に 2", "表示なし", "# から行末まではコメントです。2行目の print(2) だけが動きます。", "comment"],
      ["print(1)\nprint(2", "2行目の SyntaxError。表示なし", "1 を表示してから停止", "1、その次に 2", "2行目で SyntaxError: '(' was never closed が出ます。Pythonは実行前に全体を読み取ります。閉じ括弧を補うと実行できます。", "error-syntax"],
    ],
    task: "depth という名前に整数8を入れ、数を保存する行に短いコメントを書いてください。depth を使って「水深 8」と一行で表示します。",
    code: "depth = 8  # 観測した水深\nprint('水深', depth)", output: "水深 8",
    apis: ["builtins.print", "builtins.int", "builtins.IndentationError", "builtins.NameError", "builtins.TypeError", "builtins.SyntaxError"],
    checks: "assert type(globals().get('depth')) is int and depth == 8, '整数の8を depth に入れてください。'"
  },
  {
    id: "numbers", title: "数と演算",
    questions: [
      ["print(-7 // 2)", "-4", "-3", "-3.5", "-7 / 2 の答えは -3.5 です。// は、その答え以下の整数のうち一番大きいものを選びます。-4 と -3 の間なら、-3.5 以下の -4 を選びます。print に渡るのは整数 -4 です。", "floor-division"],
      ["print(-7 % 3)", "2", "-1", "1", "商を −3 とするので、−7 = 3 × (−3) + 2 の2が余りです。", "remainder"],
      ["print(2 ** 3 ** 2)", "512", "64", "36", "** が連続すると右を先に計算します。3 ** 2 が9になり、2 ** 9 は512です。", "power"],
      ["print(0.1 + 0.2 == 0.3)", "False", "True", "0.3", "小数を二進数で近似するため、左は 0.30000000000000004 になります。差が許容範囲かを調べることもできます。", "float-tolerance"],
      ["print(round(2.5))", "2", "3", "2.5", "2.5 は2と3のちょうど中間なので、偶数の2を選びます。", "round-value"],
    ],
    task: "7件の記録を3件ずつの組にします。7を total、3を group に入れ、完全な組の数と余る件数をその順に別々の行へ表示してください。",
    code: "total = 7\ngroup = 3\nprint(total // group)\nprint(total % group)", output: "2\n1",
    apis: ["builtins.round"],
    checks: "assert globals().get('total') == 7 and globals().get('group') == 3, '7を total に、3を group に入れてください。'"
  },
  {
    id: "conditions", title: "真偽と条件",
    questions: [
      ["depth = 8\nif depth > 2:\n    print('A')\nelif depth > 5:\n    print('B')", "A", "B", "A、その次に B", "先に depth > 2 が成り立つため A の行へ進みます。この分岐では後ろの elif を調べません。", "elif-order"],
      ["print(0 != 0 and 8 / 0 > 2)", "False", "True", "ZeroDivisionError", "左の 0 != 0 が False です。and の答えが決まったので右の割り算を行いません。", "short-circuit"],
      ["print(bool('0'))", "True", "False", "0", "'0' は一文字の文字列です。空でない文字列は真として扱われます。", "truthiness"],
      ["print(0 or 5)", "5", "True", "0", "左の0は偽として扱われるので、or は右の5をそのまま返します。", "or-default"],
      ["left = [1]\nright = [1]\nprint(left is right)", "False", "True", "[1]", "is は同じ一つの値かを調べます。二つの角括弧で別のリストを作っています。中身を比べる == なら True です。", "is-or-equal"],
    ],
    task: "depth を5にします。8以上なら「深い」、5以上なら「境界」、残りは「浅い」と表示する分岐を書いてください。8以上かを先に調べます。",
    code: "depth = 5\nif depth >= 8:\n    print('深い')\nelif depth >= 5:\n    print('境界')\nelse:\n    print('浅い')", output: "境界",
    apis: ["builtins.bool"],
  },
  {
    id: "loops", title: "繰り返し",
    questions: [
      ["print(list(range(5, 0, -2)))", "[5, 3, 1]", "[5, 3, 1, 0]", "[3, 1]", "5から2ずつ減らします。止まる目安の0は並びに入れません。", "range-descending"],
      ["for depth in [8, 3]:\n    if depth < 4:\n        break\nelse:\n    print('終了')", "表示なし", "終了", "3", "depth が3の回で break します。for に対応する else は、途中で break しなかったときに動きます。", "loop-else"],
      ["count = 0\nfor first in [1, 2]:\n    for second in [4, 5, 6]:\n        count += 1\nprint(count)", "6", "5", "3", "外の一回ごとに内側が三回動くので、2 × 3 で6回です。", "nested-loop"],
      ["values = [1, 1, 2]\nfor n in values:\n    if n == 1:\n        values.remove(n)\nprint(values)", "[1, 2]", "[2]", "[1, 1, 2]", "先頭の1を消すと二つ目の1が添字0へ移ります。for は次の添字1へ進むため、移った1を飛ばします。", "loop-mutation-pitfall"],
      ["for n in [0, 4, 7]:\n    if n == 4:\n        continue\n    print(n)", "0、その次に 7", "0、その次に 4", "0、4、7 の順", "4の回は continue から次の周へ進み、その回の print(n) を飛ばします。", "continue-loop"],
    ],
    task: "8、3、6、1をこの順にリストへ書き、for で読みます。3より小さい値が現れたら break し、そこまでの数の合計を表示してください。",
    code: "values = [8, 3, 6, 1]\ntotal = 0\nfor value in values:\n    if value < 3:\n        break\n    total += value\nprint(total)", output: "17",
    apis: ["builtins.list", "builtins.range", "builtins.list.remove"],
  },
  {
    id: "strings", title: "文字列",
    questions: [
      ["print('ABCDE'[1:4])", "BCD", "BCDE", "ABC", "添字1の B から読み、添字4の E の手前で止まります。", "str-slice"],
      ["text = '川,,海'\nprint('/'.join(text.split(',')))", "川//海", "川/海", "川,,海", "まず text.split(',') が '川,,海' をカンマで切り、['川', '', '海'] を返します。カンマ二つの間は文字が0個なので、空の文字列が1個入ります。次に '/'.join(...) がこの三つの間に / を1文字ずつはさみます。できた文字列 '川//海' を print が表示します。", "split-empty-field"],
      ["x = 2.5\nprint(f'{x:06.2f}')", "002.50", "02.500", "2.5", ".2f が小数を2桁にそろえます。幅6に足りない先頭二つを0で埋めます。", "fstring-width"],
      ["print('河口'.find('岸'))", "-1", "0", "ValueError", "find は見つからない場合に −1 を返します。index は、その場合にエラーを出します。", "str-find"],
      ["print(repr('河\\n海'))", "'河\\n海' と一行", "河、海の二行", "河海", "repr は文字列の改行を \\n の形で読める一行の文字列にして返します。", "str-repr"],
    ],
    task: "label を '  ID:08  ' とします。両端の空白を strip で除き、コロンで分けて、末尾の '08' だけを表示してください。",
    code: "label = '  ID:08  '\nclean = label.strip()\nparts = clean.split(':')\nprint(parts[-1])", output: "08",
    apis: ["builtins.str.strip", "builtins.str.split", "builtins.str.join", "builtins.str.find", "builtins.repr"],
  },
  {
    id: "collections", title: "タプルとリスト",
    questions: [
      ["first, second = (1, 2, 3)", "ValueError", "first が1、second が (2, 3)", "first が1、second が2", "左は受け取り先が2個、右は3要素です。ValueError: too many values to unpack (expected 2) が出ます。残りをまとめて受け取る形では * を使います。", "unpack-assign"],
      ["values = [4, 1]\nresult = values.sort()\nprint(result, values)", "None [1, 4]", "[1, 4] [4, 1]", "[1, 4] [1, 4]", "sort() は左にあるリストの中身を並べ替え、呼び出した結果は None です。", "list-sort-method"],
      ["grid = [[0] * 2] * 2\ngrid[0][0] = 9\nprint(grid)", "[[9, 0], [9, 0]]", "[[9, 0], [0, 0]]", "[[0, 0], [0, 0]]", "外の * 2 は中の行を作り直さず、同じ行を二か所に置きます。一つの行を変更すると両方から見えます。", "nested-list-pitfall"],
      ["print(max([]))", "ValueError", "0", "None", "内側の max に空のリスト [] が渡ります。一番大きい値を選ぶ相手が0件なので、ValueError: max() iterable argument is empty が出ます。外側の print には値が届かず、何も表示できません。空の場合は別の処理をするか、max([], default=0) のように使う値を決めます。", "list-extremes"],
      ["one = (8,)\nprint(len(one))", "1", "8", "TypeError", "単一要素のタプルにはカンマが必要です。(8,) は数8を一つ持ちます。", "tuple-single"],
    ],
    task: "組 ('河口', 9) を station と depth に分けます。depth を用意したリスト [4, 6] の最後に追加し、地点名と更新されたリストを別々の行に表示してください。",
    code: "station, depth = ('河口', 9)\nvalues = [4, 6]\nvalues.append(depth)\nprint(station)\nprint(values)", output: "河口\n[4, 6, 9]",
    apis: ["builtins.len", "builtins.list.sort", "builtins.list.append", "builtins.max", "builtins.ValueError"],
    checks: "assert globals().get('station') == '河口' and globals().get('depth') == 9, 'タプルから station と depth に値を受け取ってください。'"
  },
  {
    id: "mapping", title: "辞書・集合・コピー",
    questions: [
      ["counts = {'川': 0}\nprint(counts.get('川', 9), counts.get('海', 9))", "0 9", "9 9", "0 None", "川のキーは存在し、値が0です。9を使うのは海のキーが存在しない場合だけです。", "dict-get"],
      ["print(sorted({1, 2, 3} & {2, 4}))", "[2]", "[1, 2, 3, 4]", "[1, 3]", "& は両方にある値を残します。2だけが共通です。sorted で表示の順を決めています。", "set-ops"],
      ["print([a * 10 + b for a in [1, 2] for b in [3, 4]])", "[13, 14, 23, 24]", "[13, 23, 14, 24]", "[13, 24]", "左側の for a が外の繰り返しです。a が1の間に b が3、4となり、その後 a が2になります。", "comprehension-nested"],
      ["first = [[1]]\nsecond = first.copy()\nsecond[0][0] = 6\nprint(first)", "[[6]]", "[[1]]", "[6]", "copy が作るのは外側のリストです。内側の行は共有しているので、行の中の変更が first からも見えます。", "shallow-copy"],
      ["print(sorted({x for x in [2, 2, 3] if x > 1}))", "[2, 3]", "[2, 2, 3]", "[3]", "条件を満たす2、2、3が候補です。集合に等しい値が一つずつ入るため2と3になります。", "set-comprehension"],
    ],
    task: "辞書 {'岸': 2, '沖': 4} の、登録されていない '河口' を既定値0で読みます。その値を表示し、辞書の値にある数と [4, 6] の共通の数を昇順のリストにして次の行へ表示してください。",
    code: "depths = {'岸': 2, '沖': 4}\nprint(depths.get('河口', 0))\nshared = set(depths.values()) & set([4, 6])\nprint(sorted(shared))", output: "0\n[4]",
    apis: ["builtins.dict.get", "builtins.dict.values", "builtins.set", "builtins.sorted"],
  },
  {
    id: "functions", title: "関数",
    questions: [
      ["def add(value, items=[]):\n    items.append(value)\n    return items\n\nprint(add(1))\nprint(add(2))", "[1]、次に [1, 2]", "[1]、次に [2]", "[1, 2] を二回", "既定値の [] は定義のとき一度だけ作られます。二回目は1が入った同じリストに2を追加します。", "mutable-default"],
      ["count = 3\ndef step():\n    print(count)\n    count = 5\nstep()", "3行目の UnboundLocalError", "3", "5", "本体に count = 5 があるため、print も関数内の count を探します。まだ値がなく、UnboundLocalError: cannot access local variable 'count' where it is not associated with a value が出ます。先に代入するか、別の名前を使います。", "scope-assign"],
      ["def make(offset):\n    def shift(x):\n        return x + offset\n    return shift\n\nmove = make(3)\nprint(move(4))", "7", "4", "NameError", "6行目の make(3) は offset に3を受け取り、内側で shift を作ります。4行目の return shift は丸括弧がないので、この行で返す値は shift という関数そのものです。7行目の move(4) で初めてその shift が動き、x は4、覚えていた offset は3になります。4 + 3 の答えを print が表示します。", "nested-function"],
      ["def change(items):\n    items.append(8)\n\nvalues = [1]\nchange(values)\nprint(values)", "[1, 8]", "[1]", "None", "items と values は同じリストを指します。append した8は values からも見えます。", "argument-mutation"],
      ["def reading():\n    yield 8\n\nstream = reading()\nprint(list(stream), list(stream))", "[8] []", "[8] [8]", "[] []", "最初の list が一件読み、最後まで進みます。二回目に同じ取り出し口を使うと次の値がありません。", "generator-yield"],
    ],
    task: "二つの整数を受け取って合計と差（左から右を引いた数）をその順に返す summarize(left, right) を定義します。8と3を渡し、二つの値を別々の名前に受けて表示してください。",
    code: "def summarize(left, right):\n    return left + right, left - right\n\ntotal, gap = summarize(8, 3)\nprint(total)\nprint(gap)", output: "11\n5",
    apis: ["builtins.list.append", "builtins.UnboundLocalError"],
    checks: "assert callable(globals().get('summarize')), 'summarize という名前で関数を定義してください。'\nassert summarize(4, 9) == (13, -5), '別の入力 4 と 9 では (13, -5) を返します。'"
  },
  {
    id: "classes", title: "クラス",
    questions: [
      ["class Station:\n    unit = 'm'\nleft = Station()\nright = Station()\nleft.unit = 'cm'\nprint(left.unit, right.unit)", "cm m", "cm cm", "m m", "left だけに unit が保存されます。right は個別の unit を持たないためクラスの m を読みます。", "class-attribute-shadow"],
      ["class Station:\n    pass\n\nprint(Station() == Station())", "False", "True", "TypeError", "このクラスは == の独自の決まりを用意していません。別々に作った値の比較は False です。", "dunder-eq"],
      ["class Parent:\n    def __init__(self):\n        self.depth = 8\nclass Child(Parent):\n    def __init__(self):\n        pass\nprint(Child().depth)", "AttributeError", "8", "None", "Child の __init__ が選ばれ、親の self.depth の行は実行されません。AttributeError: 'Child' object has no attribute 'depth' が出ます。子の初期化から super().__init__() を呼びます。", "super-call"],
      ["class Station:\n    @property\n    def depth(self):\n        return 7\nprint(Station().depth)", "7", "メソッドそのもの", "TypeError", "@property によって、depth を読むとその本体が動きます。返る整数7を print に渡します。", "property"],
      ["class Parent:\n    pass\nclass Child(Parent):\n    pass\nprint(isinstance(Child(), Parent))", "True", "False", "TypeError", "isinstance は指定の型から受け継いだクラスの値でも True を返します。", "isinstance"],
    ],
    task: "Station クラスを作ります。作るときに渡された depth を自分の属性に保存し、measure() でその値を返してください。水深7と12の二つの地点を作り、それぞれの measure() の答えを表示します。",
    code: "class Station:\n    def __init__(self, depth):\n        self.depth = depth\n    def measure(self):\n        return self.depth\n\nfirst = Station(7)\nsecond = Station(12)\nprint(first.measure())\nprint(second.measure())", output: "7\n12",
    apis: ["builtins.isinstance", "builtins.super", "builtins.property", "builtins.AttributeError"],
    checks: "assert isinstance(globals().get('Station'), type), 'Station という名前でクラスを定義してください。'\nassert Station(0).measure() == 0, '渡された水深0も measure() で返してください。'"
  },
  {
    id: "errors-files", title: "例外・ファイル・import",
    questions: [
      ["try:\n    int('河')\nexcept Exception:\n    print('A')\nexcept ValueError:\n    print('B')", "A", "B", "A、その次に B", "ValueError は Exception の一種です。先に当てはまった except 一つだけが動きます。", "except-several"],
      ["try:\n    print(int('3'))\nexcept ValueError:\n    print('A')\nelse:\n    print('B')\nfinally:\n    print('C')", "3、B、C の順", "3、A、C の順", "3、C、B の順", "変換に成功したので else で B を出します。そこから出るときに finally の C が出ます。", "try-else"],
      ["with open('log.txt', 'w') as file:\n    file.write('A')\nwith open('log.txt', 'w') as file:\n    file.write('B')\nwith open('log.txt', 'a') as file:\n    file.write('C')\nwith open('log.txt', 'r') as file:\n    print(file.read())", "BC", "ABC", "B と C が別の行", "最初に 'A' を書きます。3行目で 'w' を渡して同じファイルを開いた瞬間に A が消え、4行目で B を書きます。5行目では 'a' で開くので B が残り、6行目でその直後に C が加わります。write に渡した 'B' と 'C' には改行がありません。最後に 'r' で開き、read() が返した 'BC' を print が一行に表示します。", "open-append-mode"],
      ["import math as calc\nprint(calc.sqrt(9))", "3.0", "9", "NameError", "as calc によって math の機能を calc という名前で使えます。sqrt に9を渡すと3.0です。", "import-as"],
      ["def read(raw):\n    return int(raw)\ntry:\n    read('河')\nexcept ValueError:\n    print('欠測')", "欠測", "表示なし", "ValueError で停止", "read の中の例外が呼んだ場所に伝わり、外側の except ValueError に入ります。", "exception-propagation"],
    ],
    task: "ブラウザの練習用ファイル station.txt を作り、「岸」と改行を保存します。追記モードでもう一度開いて「沖」を足します。最後に読み取りモードで全文を読み、岸、沖を二行に表示してください。すべての open に encoding='utf-8' を指定します。",
    code: "with open('station.txt', 'w', encoding='utf-8') as file:\n    file.write('岸\\n')\nwith open('station.txt', 'a', encoding='utf-8') as file:\n    file.write('沖')\nwith open('station.txt', 'r', encoding='utf-8') as file:\n    text = file.read()\nprint(text)", output: "岸\n沖",
    apis: ["builtins.open", "builtins.Exception", "builtins.ValueError"],
    checks: "from pathlib import Path as _CheckPath\n_path = _CheckPath('station.txt')\nassert _path.is_file() and _path.read_text(encoding='utf-8') == '岸\\n沖', 'station.txt に岸と沖を2行で保存してください。'"
  }
];

const foundationCheckpoints = Object.fromEntries(foundationCheckpointTopics.map(topic => ["fundamentals-checkpoint-" + topic.id, topic]));
const foundationCheckpointSteps = Object.entries(foundationCheckpoints).map(([id, topic]) => ({
  id, expected: topic.output, checkOutput: true, checks: topic.checks,
  data: [
    "到達確認・" + topic.title, topic.title + "の到達確認", "Python基礎", "コードの結果を予想し、学んだ決まりを使って自分で書く",
    "", "", topic.task, "", "", "# ここから自分で書く\n", topic.code
  ]
}));

function renderFoundationCheckpoint(panel, topic, onPass) {
  panel.hidden = !topic;
  panel.replaceChildren();
  if (!topic) return;
  const form = dictionaryElement("form");
  const explanations = [];
  const fields = topic.questions.map(([source, answer, second, third, reason, reference], index) => {
    const set = dictionaryElement("fieldset");
    set.append(dictionaryElement("legend", "問題 " + (index + 1)), dictionaryCode(source));
    const alternatives = [answer, second, third];
    for (let offset = 0; offset < alternatives.length; offset++) {
      const choice = alternatives[(index + offset) % alternatives.length];
      const label = dictionaryElement("label");
      const radio = dictionaryElement("input");
      radio.type = "radio";
      radio.name = "question-" + index;
      radio.value = choice;
      label.append(radio, document.createTextNode(choice));
      set.append(label);
    }
    const feedback = dictionaryElement("div", undefined, "checkpoint-feedback");
    feedback.hidden = true;
    const target = grammarLessonLink("この決まりを復習する", reference);
    explanations.push({answer, reason, feedback, target});
    set.append(feedback);
    return set;
  });
  const summary = dictionaryElement("p");
  summary.setAttribute("role", "status");
  const button = dictionaryElement("button", "判定する", "secondary");
  button.type = "submit";
  form.append(...fields, button, summary);
  form.onchange = event => {
    const field = event.target.closest("fieldset");
    if (field) field.lastElementChild.hidden = true;
    summary.textContent = "";
  };
  form.onsubmit = event => {
    event.preventDefault();
    const responses = new FormData(form);
    let correct = 0;
    explanations.forEach(({answer, reason, feedback, target}, index) => {
      const response = responses.get("question-" + index);
      const passed = response === answer;
      if (passed) correct++;
      feedback.replaceChildren(dictionaryElement("p", passed ? "正解。 " + reason :
        response ? "答えは「" + answer + "」です。 " + reason : "答えを選んでください。"));
      if (!passed) feedback.append(target);
      feedback.hidden = false;
    });
    summary.textContent = correct + " / " + explanations.length + " 問正解。";
    if (correct === explanations.length) summary.textContent += onPass() ? " 到達確認が完了しました。" : " 続けて白紙の課題に取り組みましょう。";
  };
  const dictionary = dictionaryElement("details", undefined, "checkpoint-dictionary");
  const names = dictionaryElement("ul");
  for (const api of topic.apis) {
    const item = dictionaryElement("li");
    const link = dictionaryElement("a", api.replace(/^builtins\./, ""));
    link.href = "index.html?lesson=api-lesson&api=" + encodeURIComponent(api);
    item.append(link);
    names.append(item);
  }
  dictionary.append(dictionaryElement("summary", "問題に出てくる関数・メソッド・エラーの辞書"), names);
  panel.append(dictionaryElement("h3", "実行前に結果を予想する"),
    dictionaryElement("p", "五つの答えを選び、判定してください。続いて、下の課題を白紙から書きます。"), form, dictionary);
}

function renderFoundationChecklist(panel, completed, labelFor) {
  const list = dictionaryElement("div");
  function lessonLink(id, label) {
    const link = grammarLessonLink(label, id);
    if (completed.has("fundamentals-" + id)) link.append(" ✓ 完了済み");
    return link;
  }
  for (const [heading, rows] of foundationChecklist) {
    const section = dictionaryElement("section");
    const table = dictionaryElement("table");
    const columns = dictionaryElement("tr");
    for (const label of ["項目", "レッスンと到達確認"]) {
      const th = dictionaryElement("th", label);
      th.scope = "col";
      columns.append(th);
    }
    const head = dictionaryElement("thead");
    head.append(columns);
    const body = dictionaryElement("tbody");
    for (const [label, checkpoint, ...ids] of rows) {
      const row = dictionaryElement("tr");
      const name = dictionaryElement("th", label);
      name.scope = "row";
      const cell = dictionaryElement("td");
      for (const id of ids) cell.append(lessonLink(id, labelFor(id)));
      cell.append(lessonLink("checkpoint-" + checkpoint, "到達確認"));
      for (const api of foundationChecklistApis[label] ?? []) {
        const link = dictionaryElement("a", "辞書 " + api.replace(/^builtins\./, ""));
        link.href = "index.html?lesson=api-lesson&api=" + encodeURIComponent(api);
        cell.append(link);
      }
      row.append(name, cell);
      body.append(row);
    }
    table.append(head, body);
    section.append(dictionaryElement("h3", heading), table);
    list.append(section);
  }
  const intro = dictionaryElement("p");
  intro.append(foundationOutlineLink("基礎編の目次に戻る"));
  panel.replaceChildren(dictionaryElement("summary", "基礎編の文法チェックリスト"), intro, list);
}
