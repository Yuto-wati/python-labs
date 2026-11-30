const grammarBlockBoundaries = [
  ["if True:\n    for name in ['海', '湾']:\n        print(name)\n    print('記録済み')\nprint('終わり')",
    "空白8個の print(name) は for の内側です。「海」「湾」を一度ずつ表示します。空白4個の「記録済み」は for の外で、まだ if の内側です。空白なしの「終わり」で if の外に戻ります。"],
  ["values = [\n    10,\n    20,\n]\nselected = [n for n in values if n > 10]",
    "[ と ] の間は一つの式の続きです。行をまたいでも、空白はブロックを作りません。2つ目のリストを作る式にも for と if が入っていますが、式の部品です。selected の中身は [20] です。"],
  ["{'海': 10}\n['海', '湾'][0:2]\ncount: int = 2\nlambda n: n + 1",
    "ここでのコロンは、辞書のキーと値、取り出す範囲、型の注記、短い関数の入力と式をそれぞれ区切っています。どれも一つの式や文の中にある区切りです。"],
  ["if True: print('海')",
    "単純な処理なら、見出しと本体を一行で書ける場合もあります。これは「海」と表示します。見出しの中に別の見出しを入れたいときは改行と字下げを使います。match の直後も必ず改行し、一段深く case を置きます。"],
  ["if True:\n    # ここに処理を後で書く\n    pass\nprint('次へ')",
    "本体には文が必要です。空行やコメントだけでは文が足りません。まだ行うことがない場合に pass を一文として置くと、何もせずに次へ進みます。この例では「次へ」とだけ表示します。"]
];

function appendGrammarBlockCatalog(panel) {
  const heading = dictionaryElement("h3", "インデントブロックを作る構文の一覧");
  heading.id = "blocks-syntax";
  heading.tabIndex = -1;
  const nav = dictionaryElement("nav", undefined, "grammar-block-links");
  nav.setAttribute("aria-label", "インデントブロックの構文");
  const list = dictionaryElement("ul");
  const catalog = dictionaryElement("div", undefined, "grammar-block-catalog");
  nav.append(list);
  for (const {id, title, note, rows, example, result, exercises} of [...grammarBlocksControl, ...grammarBlocksScopes]) {
    const details = dictionaryDetails(title);
    details.id = "blocks-" + id;
    details.tabIndex = -1;
    details.classList.add("grammar-block-topic");
    details.append(dictionaryElement("p", note),
      dictionaryTerms(rows, ["見出し・関連する書き方", "内側の行が動くとき"]),
      dictionaryCode(example), dictionaryElement("p", result));
    if (exercises) {
      const links = dictionaryElement("p", undefined, "grammar-back");
      links.append(...exercises.map(([lesson, label]) => grammarLessonLink(label, lesson)));
      details.append(links);
    }
    catalog.append(details);

    const link = dictionaryElement("a", title);
    link.href = "#" + details.id;
    link.addEventListener("click", () => { details.open = true; });
    const item = dictionaryElement("li");
    item.append(link);
    list.append(item);
  }
  const boundaries = dictionaryDetails("字下げがブロックになる場合と、式の続きになる場合");
  boundaries.id = "blocks-boundaries";
  boundaries.tabIndex = -1;
  boundaries.classList.add("grammar-block-topic");
  boundaries.append(dictionaryTerms(grammarBlockBoundaries, ["短いコード", "どこでまとまりが変わるか"]));
  panel.append(heading, nav, catalog, boundaries);
}
