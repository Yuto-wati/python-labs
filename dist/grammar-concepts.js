const grammarOverview = {
  title: "Python文法の見取り図",
  rule: "まず「どんな仕事を指示する文か」を見分けます。次に、その仕事に使う値を式から求めます。文には、if のように字下げした複数の行を含むものもあります。",
  diagram: [
    ["文を見分ける", "名前 = 式 は代入の文です。右で得た値に、左の名前を付けます。"],
    ["必要な式を読む", "count = 2 + 3 では、右の式を計算して 5 を得ます。"],
    ["文の仕事をする", "count が整数 5 を指すようにします。次の行で count と書くと 5 を使えます。"]
  ],
  rows: [
    ["count = 2 + 3", "代入の文です。まず 2 + 3 から 5 を得て、count という名前を結びます。"],
    ["print(count)", "呼び出しを1行に書きました。count の値である 5 を print に渡すと、出力欄に 5 が出ます。"],
    ["if count > 3:\n    print('多い')", "条件で進む文です。5 > 3 が True なので、字下げした行を実行し、「多い」を表示します。"],
    ["for word in ['海', '湾']:\n    print(word)", "繰り返す文です。word を '海'、次に '湾' に結び、それぞれについて字下げした行を実行します。"],
    ["def double(n):\n    return n * 2", "後で使う処理を定義する文です。double(5) と呼んだときに、n が 5 になり、10 が呼び出した場所に戻ります。"]
  ],
  check: ["count が 5 のとき、next_count = count + 1 の行を実行すると、画面に何が出て、どの名前が何を指しますか？", "この行からの表示はありません。右の count + 1 が 6 になり、next_count は 6、count は引き続き 5 を指します。"]
};

const grammarExpressions = {
  title: "式の形から、次に何をするかを決める",
  rule: "式は値を得るための部品です。式の後ろに .名前、(入力)、[指定] が続くと、手前で得た値を使う操作が一つ増えます。",
  diagram: [
    ["式", "最初の値を求めます。名前なら、その名前が指す値を取り出します。"],
    [".名前", "直前の値から、ドットの右に書いた名前を選びます。"],
    ["(入力)", "直前に得た値を呼びます。括弧に書いた式を評価し、得た値を渡します。"],
    ["[指定]", "直前に得た値の中から、位置の番号や、辞書で使う手掛かり（キー）で中身を選びます。"]
  ],
  rows: [
    ["text.split", "text が文字列を指しているとき、その文字列用の split の処理を取り出します。分ける処理を呼ぶには、続けて丸括弧を書きます。"],
    ["text.split(',')", "取り出した split に文字列 ',' を渡します。text が '海,湾' なら、カンマで分けたリスト ['海', '湾'] が返ります。"],
    ["len('海')", "len が指す処理を取り出し、'海' を渡して呼びます。文字が1個あるので 1 が返ります。"],
    ["type('海').__name__", "type に '海' を渡すと、文字列の型である str が得られます。.__name__ で、その型の名前を表す文字列 'str' を読みます。前後の下線は名前の一部です。"],
    ["(2 + 3) * 4", "ここでは式が始まるところに ( があります。中を先に一まとまりとして計算し、5 に 4 を掛けて 20 を得ます。"],
    ["(5)   (5,)   ()", "(5) は式をまとめた整数 5 です。(5,) はカンマがあるため、5 を一つ持つタプルです。() は空のタプルです。"],
    ["def double(n):", "def で始まる行の括弧は、処理を定義する形の一部です。後で呼ばれたときに値を受け取る名前 n を書きます。"]
  ],
  check: ["text が '海,湾' を指しています。choice = text.split(',')[0] で、choice は何を指しますか？", "text を読み、.split で処理を選び、(',') で呼ぶと ['海', '湾'] です。最後の [0] は位置0の '海' を選ぶので、choice は文字列 '海' を指します。"]
};

const grammarConceptsByLesson = {
  execution: "overview",
  names: "values",
  numbers: "values",
  strings: "expressions",
  sequences: "collections",
  mapping: "collections",
  indexing: "collections",
  references: "values",
  conditions: "blocks",
  iteration: "blocks",
  comprehensions: "blocks",
  functions: "calls",
  "function-call": "calls",
  "next-default": "calls",
  "type-hints-more": "calls",
  "type-hint-callable": "calls",
  "type-hint-typealias": "calls",
  "type-hint-tuple": "calls",
  "walrus": "blocks",
  "assert-message": "blocks",
  "with-several": "blocks",
  "yield-from": "blocks",
  "if-name-after": "blocks",
  "coroutine-create": "blocks",
  "async-run": "blocks",
  "async-await-read": "blocks",
  "async-yield": "blocks",
  "async-for": "blocks",
  "ellipsis-pass": "expressions",
  "bytes-literal": "expressions",
  "bytes-encode": "expressions",
  "encode-decode": "expressions",
  "percent-format": "expressions",
  "format-method-read": "expressions",
  "notebook-constants": "values",
  "return-none": "calls",
  "return-several": "calls",
  "args-star": "calls",
  "kwargs-star": "calls",
  "keyword-only": "calls",
  "positional-only": "calls",
  "scope-read": "calls",
  "function-value": "calls",
  lambda: "calls",
  "type-hints": "calls",
  "decorator-read": "calls",
  "iterator-start": "blocks",
  "generator-yield": "blocks",
  sorting: "calls",
  objects: "objects",
  classes: "objects",
  "class-attribute": "objects",
  "class-attribute-shadow": "objects",
  "class-shared-list": "objects",
  "method-calls-method": "objects",
  "attribute-error": "objects",
  "hasattr-check": "objects",
  "dunder-str": "objects",
  "dunder-repr": "objects",
  "inheritance": "objects",
  "override-method": "objects",
  "super-call": "objects",
  "isinstance": "objects",
  "dunder-eq": "objects",
  "property": "objects",
  "classmethod-basic": "objects",
  "staticmethod-basic": "objects",
  "dataclass-basic": "objects",
  "dataclass-frozen": "objects",
  "dunder-len": "objects",
  "dunder-len-getitem": "objects",
  "dunder-iter": "objects",
  "private-convention": "objects",
  attributes: "expressions",
  methods: "objects",
  exceptions: "blocks",
  imports: "modules",
  "import-as": "modules",
  "from-import-as": "modules",
  "own-module": "modules",
  "module-name": "modules",
  "main-guard": "modules",
  "except-as": "blocks",
  "except-several": "blocks",
  "except-tuple": "blocks",
  "try-else": "blocks",
  "exception-propagation": "blocks",
  "reraise": "blocks",
  "raise-from": "blocks",
  "custom-exception": "blocks",
  "broad-except-pitfall": "blocks",
  "with-protocol": "blocks",
  "with-exit": "blocks",
  "open-read-mode": "blocks",
  "open-modes": "blocks",
  "open-append-mode": "blocks",
  "read-lines": "blocks",
  "write-newline": "blocks",
  "file-encoding": "blocks",
  "module-basics": "modules",
  "expression-rules": "expressions",
  "api-map": "objects",
  files: "blocks",
  contexts: "blocks",
  "continue-line": "expressions",
  "str-index": "expressions",
  "fstring-decimals": "expressions",
  "tuple-make": "collections",
  "set-make": "collections",
  "shallow-copy": "collections",
  "tuple-or-list": "collections",
  "nested-list": "collections",
  precedence: "expressions",
  "indent-rule": "blocks",
  "error-indent": "blocks",
  "name-rules": "values",
  "print-several": "calls",
  "checkpoint-basics": "values",
  "checkpoint-numbers": "expressions",
  "checkpoint-conditions": "blocks",
  "checkpoint-loops": "blocks",
  "checkpoint-strings": "expressions",
  "checkpoint-collections": "collections",
  "checkpoint-mapping": "collections",
  "checkpoint-functions": "calls",
  "checkpoint-classes": "objects",
  "checkpoint-errors-files": "blocks"
};

const grammarRoadmap = [
  ["文の構造", [
    ["インデントブロック", "字下げで作るまとまりと、すべての見出しを読む", "conditions"],
    ["処理を定義して呼ぶ", "受け取る名前と、実際に渡す値を対応させる", "functions"]
  ]],
  ["式の構造", [
    ["記号の読み方", "ドット・丸括弧・角括弧の位置を見る", "strings"],
    ["名前・値・型", "3 が数か文字かで、できる操作が変わる", "names"]
  ]],
  ["値と道具の構造", [
    ["値をまとめる", "位置・キー・有無のどれを知りたいかで選ぶ", "sequences"],
    ["オブジェクトとクラス", "一つの値、値の種類、その値から取り出せるもの", "objects"],
    ["モジュール", "別の場所にある道具を使える名前にする", "module-basics"]
  ]]
];

const grammarExpressionParts = [
  ["text", "最初の値を確かめる", "文字列 '海,湾' が得られます。下の続きはこの文字列に対して読みます。"],
  [".split", "名前で処理を選ぶ", "文字列が持つ、文字を区切る処理が取り出されます。どの文字列を使うかは、先ほどの '海,湾' で決まっています。"],
  ["(',')", "選んだ処理を呼ぶ", "文字列 ',' を区切りとして渡します。呼び出した結果はリスト ['海', '湾'] です。"],
  ["[1]", "返ってきた値から中身を選ぶ", "リストの位置は左から 0、1 と数えます。位置1の値は文字列 '湾' です。"]
];

function grammarConceptSearchWords(id) {
  return id === "fundamentals-execution" ? "文法の見取り図 文法の全体像 文型" :
    id === "fundamentals-strings" ? "式 ドット 丸括弧 角括弧 記号" :
      id === "fundamentals-conditions" ? "インデントブロック 字下げ ブロック コロン" : "";
}

function grammarLessonLink(label, id) {
  const link = dictionaryElement("a", label);
  link.href = "index.html?lesson=fundamentals-" + id;
  return link;
}

function grammarIndexLink(label, key) {
  const link = dictionaryElement("a", label);
  link.href = "grammar-index.html" + (key ? "#" + key : "");
  return link;
}

function grammarMap() {
  const map = dictionaryElement("nav", undefined, "grammar-map");
  map.setAttribute("aria-label", "文法の索引から説明を選ぶ");
  map.append(dictionaryElement("h4", "知りたいところから読む"));
  const branches = dictionaryElement("div", undefined, "grammar-map-branches");
  for (const [title, lessons] of grammarRoadmap) {
    const branch = dictionaryElement("div", undefined, "grammar-map-branch");
    branch.append(dictionaryElement("h5", title));
    const list = dictionaryElement("ul");
    for (const [label, meaning, id] of lessons) {
      const item = dictionaryElement("li");
      item.append(grammarIndexLink(label, grammarConceptsByLesson[id]), dictionaryElement("span", meaning));
      list.append(item);
    }
    branch.append(list);
    branches.append(branch);
  }
  map.append(branches);
  return map;
}

function grammarFigure(concept) {
  const figure = dictionaryElement("figure", undefined, "grammar-diagram");
  figure.append(dictionaryElement("figcaption", concept.diagramQuestion ?? "文法の形を図で読む"));
  const boxes = dictionaryElement(concept.diagramQuestion ? "ul" : "ol");
  for (const [title, explanation] of concept.diagram) {
    const box = dictionaryElement("li");
    box.append(dictionaryElement("strong", title), dictionaryElement("span", explanation));
    boxes.append(box);
  }
  figure.append(boxes);
  return figure;
}

function grammarExpressionDemo(headingTag) {
  const demo = dictionaryElement("section", undefined, "grammar-demo");
  const heading = dictionaryElement(headingTag, "記号を一つずつたどる");
  const group = dictionaryElement("div", undefined, "grammar-demo-steps");
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "text.split(',')[1] を構成する部品");
  const result = dictionaryElement("p", undefined, "grammar-demo-result");
  result.setAttribute("aria-live", "polite");
  const buttons = grammarExpressionParts.map(([part]) => {
    const button = dictionaryElement("button");
    button.type = "button";
    button.append(dictionaryElement("code", part));
    return button;
  });
  function selectPart(index) {
    buttons.forEach((button, position) => button.setAttribute("aria-pressed", String(position === index)));
    const [, operation, explanation] = grammarExpressionParts[index];
    const code = grammarExpressionParts.slice(0, index + 1).map(([part]) => part).join("");
    result.replaceChildren(dictionaryElement("strong", operation), dictionaryElement("code", code),
      dictionaryElement("span", explanation));
  }
  buttons.forEach((button, index) => button.addEventListener("click", () => selectPart(index)));
  group.append(...buttons);
  selectPart(0);
  demo.append(heading, dictionaryElement("p", "text = '海,湾' を出発点にします。左から順に部品を押すと、そこまでの式で得られる値を確かめられます。"),
    group, result);
  return demo;
}

function renderGrammarConcept(panel, lessonId) {
  panel.replaceChildren();
  const key = typeof lessonId === "string" && lessonId.startsWith("fundamentals-")
    ? grammarConceptsByLesson[lessonId.slice("fundamentals-".length)] : undefined;
  panel.hidden = !key;
  if (!key) return;
  appendGrammarConcept(panel, key);
  const links = dictionaryElement("p", undefined, "grammar-back");
  links.append(grammarIndexLink("文法索引でこの説明を開く", key));
  if (lessonId === "fundamentals-strings") links.append(grammarLessonLink("ドット・丸括弧・下線をさらに読む", "expression-rules"));
  panel.append(links);
}

function appendGrammarConcept(panel, key, reference = false) {
  const concept = key === "overview" ? grammarOverview : key === "expressions" ? grammarExpressions :
    grammarConceptsValues[key] ?? grammarConceptsBlocks[key];
  panel.append(dictionaryElement(reference ? "h2" : "h3", concept.title), dictionaryElement("p", concept.rule, "grammar-rule"),
    grammarFigure(concept));
  if (key === "overview" && !reference) panel.append(grammarMap());
  if (key === "expressions") panel.append(grammarExpressionDemo(reference ? "h3" : "h4"));
  if (reference) {
    const practice = {
      overview: [["コメントを書く", "comment"], ["エラーを最後の行から読む", "error-last-line"]],
      expressions: [["括弧の中で改行する", "continue-line"], ["計算する順番を括弧で決める", "precedence"], ["引用符を使い分ける", "quote-kinds"], ["文字列の一部を取り出す", "str-slice"], ["f文字列で表示の桁をそろえる", "fstring-decimals"],
        ["... は Ellipsis という値、pass は何もしない指示", "ellipsis-pass"],
        ["b'...' でバイト列を作り、値を整数として読む", "bytes-literal"],
        ["文字列.encode() で文字をバイト列に変える", "bytes-encode"],
        ["バイト列.decode() で、保存したバイトから文字を取り出す", "encode-decode"],
        ["文字列の % 書式を読み、f文字列に書き直す", "percent-format"],
        ["str.format() の波括弧を読み、f文字列に書き直す", "format-method-read"]],
      values: [["名前に使える文字を確かめる", "name-rules"], ["名前だけを消す", "del-name"],
        ["設定用の大文字の名前は、先に決めて後で読む", "notebook-constants"]],
      modules: [["import モジュール as 別名 で、使う名前を決める", "import-as"],
        ["from … import … as … で中の一つの機能に別名を付ける", "from-import-as"],
        ["同じ作業場所にある、自分の .py ファイルを読み込む", "own-module"],
        ["モジュールの __name__ で実行されている場所の名前を読む", "module-name"],
        ["if __name__ == '__main__': で直接実行の場合だけ動かす", "main-guard"]],
      objects: [["クラス属性・同じ型から共通の値を読む", "class-attribute"],
        ["ある一つの値だけに、同じ名前の属性を置く", "class-attribute-shadow"],
        ["クラスに置いた空リストは複数の値から共有される", "class-shared-list"],
        ["self.別のメソッド() で、同じ値に対する処理をつなぐ", "method-calls-method"],
        ["AttributeError・ドットで探した名前が見つからない", "attribute-error"],
        ["hasattr() で読む前に属性の名前を確かめる", "hasattr-check"],
        ["__str__ で人が読むための文字列を決める", "dunder-str"],
        ["__repr__ でリストに入った値の見え方を決める", "dunder-repr"],
        ["class 子(親) で、別の型から処理を受け継ぐ", "inheritance"],
        ["子に同じ名前のメソッドを書くと、子の処理が選ばれる", "override-method"],
        ["super().__init__() で親が持つ初期化を使う", "super-call"],
        ["isinstance() は子の値も親の型として確かめる", "isinstance"],
        ["__eq__ で == の比較に使う項目を決める", "dunder-eq"],
        ["@property・値を計算する処理をドットだけで読む", "property"],
        ["@classmethod・クラスを受け取って別の作り方を用意する", "classmethod-basic"],
        ["@staticmethod・自動で self も cls も渡さない", "staticmethod-basic"],
        ["@dataclass・項目の一覧から初期化などを作る", "dataclass-basic"],
        ["@dataclass(frozen=True) で属性の入れ直しを防ぐ", "dataclass-frozen"],
        ["__len__ で値の件数を len() に伝える", "dunder-len"],
        ["__getitem__ で値[位置] の読み方を決める", "dunder-len-getitem"],
        ["__iter__ で for が読む値と順番を決める", "dunder-iter"],
        ["_名前 は中で使う目印、__名前__ はPythonが意味を決めた名前", "private-convention"]],
      blocks: [["字下げで範囲を決める", "indent-rule"], ["字下げのエラーを直す", "error-indent"], ["両方の条件を組み合わせる", "bool-and"],
        ["iter で途中の位置を覚える", "iterator-start"],
        ["next で一件を受け取る", "iterator-next"],
        ["yield で次に求められるまで止める", "generator-yield"],
        ["except … as で失敗の詳しい内容を受け取る", "except-as"],
        ["except を並べ、失敗の種類ごとに対応する", "except-several"],
        ["except (A, B) で複数の種類を一か所で受け止める", "except-tuple"],
        ["try の else は処理を正常に終えたときに動く", "try-else"],
        ["関数で受け止めない例外は呼び出した場所に届く", "exception-propagation"],
        ["except 内で raise だけを書き、同じ例外を伝える", "reraise"],
        ["raise … from … で、新しい説明と元の原因をつなぐ", "raise-from"],
        ["class 名前(ValueError) で自分の失敗の種類を作る", "custom-exception"],
        ["except Exception を使うと、想定外の書き間違いも隠れる", "broad-except-pitfall"],
        ["with の入口で __enter__ が動き、as が結果を受け取る", "with-protocol"],
        ["with の出口の __exit__ は、内側で失敗しても動く", "with-exit"],
        ["open の 'r' で、すでにあるファイルを読む", "open-read-mode"],
        ["open の 'w' は、開く時点で前の内容を空にする", "open-modes"],
        ["open の 'a' で、前の文字を残して後ろに足す", "open-append-mode"],
        ["for line in file で一行ずつ読む", "read-lines"],
        ["write() では、必要な改行も自分で書く", "write-newline"],
        ["書くときと読むときに encoding='utf-8' を指定する", "file-encoding"],
        [":= は、名前に入れた値をその場の判定にも使う", "walrus"],
        ["assert のカンマの後に、失敗の理由を書く", "assert-message"],
        ["一つの with に複数の対象を書くと、後から入ったものが先に出る", "with-several"],
        ["yield from で、並びの中の値を一つずつ渡す", "yield-from"],
        ["if の字下げを出ても、その中で作った名前を使える", "if-name-after"],
        ["async def の関数を呼ぶと、実行待ちの値が返る", "coroutine-create"],
        ["asyncio.run() にコルーチンを渡し、実行した答えを受け取る", "async-run"],
        ["await で、非同期関数の中から別の答えを待つ", "async-await-read"],
        ["async def の本体で yield を使うと、非同期で一件ずつ渡す", "async-yield"],
        ["async for で、次の値が届くのを待ちながら繰り返す", "async-for"]],
      collections: [["リストとタプルを使い分ける", "tuple-or-list"], ["二次元のリストを読む", "nested-list"], ["辞書のキーと値を同時に使う", "dict-items"], ["集合で重複を除く", "set-make"], ["外側だけをコピーする", "shallow-copy"]],
      calls: [["print で複数の値を表示する", "print-several"], ["print の区切りを指定する", "print-sep-end"], ["print の行末を指定する", "print-end"],
        ["戻り値がないときの None", "return-none"],
        ["途中の return で終える", "early-return"],
        ["二つの値を組で返す", "return-several"],
        ["既定値のリストを共有する", "mutable-default"],
        ["位置引数を組に集める", "args-star"],
        ["名前付き引数を辞書に集める", "kwargs-star"],
        ["並びを位置引数に展開する", "call-unpack"],
        ["辞書を名前付き引数に展開する", "call-unpack-keywords"],
        ["名前でだけ渡す引数", "keyword-only"],
        ["位置でだけ渡す引数", "positional-only"],
        ["外の名前を読む", "scope-read"],
        ["内側の名前に代入する", "scope-assign"],
        ["global で外の名前を更新する", "global-statement"],
        ["渡したリストの変更を追う", "argument-mutation"],
        ["関数を値として渡す", "function-value"],
        ["内側の関数で外の値を覚える", "nested-function"],
        ["nonlocal で覚えた値を更新する", "nonlocal-statement"],
        ["lambda で短い関数を書く", "lambda"],
        ["lambda で並べる基準を書く", "lambda-key"],
        ["再帰を止める条件を書く", "recursion"],
        ["関数に説明の文字列を書く", "docstring"],
        ["引数と戻り値の型を読む", "type-hints"],
        ["リストの要素の型を指定する", "type-hint-list"],
        ["複数の型を候補にする", "type-hint-union"],
        ["@ で定義に処理を適用する", "decorator-read"],
        ["next(取り出し口, 既定値) で、残りがない場合を決める", "next-default"],
        ["Optional[int] は int または None を表す型ヒント", "type-hints-more"],
        ["Callable[[int], float] で渡す関数の入力と戻り値を読む", "type-hint-callable"],
        ["TypeAlias で何度も書く型の説明に名前を付ける", "type-hint-typealias"],
        ["tuple[int, ...] は、個数を指定しない整数の組", "type-hint-tuple"]]
    }[key];
    const reviews = {
      values: [["書き方とエラーの到達確認", "checkpoint-basics"]],
      expressions: [["数と演算の到達確認", "checkpoint-numbers"], ["文字列の到達確認", "checkpoint-strings"]],
      blocks: [["真偽と条件の到達確認", "checkpoint-conditions"], ["繰り返しの到達確認", "checkpoint-loops"],
        ["例外・ファイル・import の到達確認", "checkpoint-errors-files"]],
      collections: [["タプルとリストの到達確認", "checkpoint-collections"], ["辞書・集合・コピーの到達確認", "checkpoint-mapping"]],
      calls: [["関数の到達確認", "checkpoint-functions"]],
      objects: [["クラスの到達確認", "checkpoint-classes"]],
      modules: [["例外・ファイル・import の到達確認", "checkpoint-errors-files"]]
    }[key] ?? [];
    if (practice || reviews.length) {
      const links = dictionaryElement("p", undefined, "grammar-back");
      links.append(...[...(practice ?? []), ...reviews].map(([label, id]) => grammarLessonLink(label, id)));
      panel.append(links);
    }
  }
  if (key === "blocks") {
    if (reference) appendGrammarBlockCatalog(panel);
    else {
      const link = dictionaryElement("p", undefined, "grammar-back");
      link.append(grammarIndexLink("ブロックを作る構文をすべて見る", "blocks-syntax"));
      panel.append(link);
    }
  }
  const examples = dictionaryDetails(key === "overview" ? "よく出る文の形を見比べる" : "同じルールを短いコードで見比べる");
  examples.open = key === "overview";
  if (concept.setup) examples.append(dictionaryElement("p", "下の例で共通して使う準備"), dictionaryCode(concept.setup));
  examples.append(dictionaryTerms(concept.rows, ["書くコード", "ルールを当てはめると"]));
  panel.append(examples, dictionaryElement("p", concept.check[0], "grammar-question"));
  const answer = dictionaryDetails("予想した答えを確かめる");
  answer.append(dictionaryElement("p", concept.check[1]));
  panel.append(answer);
}
