const foundationOutlineRoute = "foundation-outline";
const foundationOutlineParts = [
  ["はじめの一歩", [
    ["execution", "実行・名前・エラーの読み方", "print で表示し、値に名前を付けます。型の違いとエラーメッセージの最後の行を読みます。"],
    ["numbers", "数と計算", "整数と小数を使い、四則演算・余り・べき乗・丸めを行います。式を計算する順番も確かめます。"],
    ["strings", "文字列・並び・if の入口", "引用符で文字列を作り、リストから値を選び、if と else で処理を分けます。字下げと小数の誤差を扱います。"]
  ]],
  ["条件と繰り返し", [
    ["compare-less", "比較と論理", "二つの値を比べ、and・or・not で条件を組み合わせます。複数の条件を調べる順番を学びます。"],
    ["iteration", "繰り返し", "for・range・while で処理を繰り返し、break・continue で途中の進み方を変えます。"]
  ]],
  ["データをまとめる", [
    ["append-item", "リストと文字列の基本操作", "値を追加・削除し、長さや合計を求めます。同じリストを指す名前や、文字列の両端の空白を扱います。"],
    ["mapping", "辞書・in・None", "名前と値を対応付けて保存し、in で値の有無、None で未設定を調べます。match と case で処理も分けます。"]
  ]],
  ["関数とクラス", [
    ["functions", "関数", "引数を受け取り、処理の結果を return で渡します。既定値、名前が通じる範囲、型ヒントを読みます。"],
    ["class-instances", "クラス", "値と操作をクラスにまとめ、self で操作する相手を指定します。継承、property、特殊メソッドを扱います。"]
  ]],
  ["道具を増やす", [
    ["digit-text", "文字列の変換・内包表記・スライス・タプル", "文字と数を変換し、文字列を分割・結合します。並びの一部分を取り出し、タプルを複数の名前で受け取ります。"],
    ["return-several", "引数の詳細と辞書の応用", "複数の戻り値、個数を決めない引数、名前付き・位置専用の指定と、enumerate・zip を扱います。"],
    ["iterator-start", "イテレーター・集合・コピー", "値を一件ずつ取り出し、yield で渡す処理を作ります。集合の演算と、外側だけをコピーする場合を確かめます。"],
    ["assert-result", "例外・import・with", "例外を受け止めたり起こしたりし、モジュールを読み込みます。with で後片付けを任せ、dataclass で項目を持つ値を作ります。"]
  ]],
  ["ファイルと仕上げ", [
    ["text-template", "f文字列・ファイル・自作モジュール", "値を文字列に埋め込み、UTF-8のテキストを読み書きします。自作モジュールの読み込みと、並べ替えの基準を指定します。"],
    ["ascii-text", "発展：研究コードで出会う書き方", "代入式、バイト列、従来の文字列の整形、yield from、async・await、詳しい型ヒントを小さなコードで確かめます。"]
  ]],
  ["研究で使う標準ライブラリと描画", [
    ["research-itertools-groupby", "標準ライブラリでデータを扱う", "データを区間に分け、ファイルをコピーし、文字列を検索します。数学の関数や、値・コードを調べる道具も使います。"],
    ["research-matplotlib-use", "Matplotlibで図を整える", "描画方式、図の中の位置と余白、軸のラベル、配色、ふちどり、数式を確認します。"],
    ["research-subprocess-check-output", "別プロセスとファイルの鍵", "PCで別プロセスを起動する書き方や、同じファイルを同時に書き換えないための決まりを読みます。ブラウザでは小さな模擬例を動かします。"]
  ]],
  ["解析スクリプト・図の点検・配列", [
    ["research-dec15-lru-cache", "端末用スクリプトと標準ライブラリ", "同じ入力の計算結果を使い回し、端末から渡された設定を読みます。"],
    ["research-dec15-figure-subfigures", "図の配置・更新・重なり判定", "図の配置、軸と凡例、点や文字の更新、図の部品の位置を確かめます。"],
    ["research-dec15-array-read", "NumPy配列の格子・欠測・保存", "座標の格子、欠測の印、集計と並べ替え、名前付きの保存を扱います。"]
  ]]
];

function foundationOutlineChapters(order = foundationOrder) {
  const chapters = foundationOutlineParts.flatMap(([, rows]) => rows);
  const starts = chapters.map(([id]) => order.indexOf(id));
  return chapters.map(([id, title, description], index) => {
    const ids = order.slice(starts[index], starts[index + 1] ?? order.length);
    return {id, title, description, ids};
  });
}

function startInFoundationOutline(requestedLesson, savedLesson) {
  return requestedLesson === foundationOutlineRoute || (requestedLesson === null && !savedLesson);
}

function foundationOutlineLink(label) {
  const link = dictionaryElement("a", label);
  link.href = "index.html?lesson=" + foundationOutlineRoute;
  return link;
}

function renderFoundationOutline(panel, completed, labelFor) {
  const chapters = foundationOutlineChapters();
  const byId = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const parts = dictionaryElement("div", undefined, "outline-parts");
  for (const [index, [name, rows]] of foundationOutlineParts.entries()) {
    const details = dictionaryElement("details", undefined, "outline-part");
    const list = dictionaryElement("ol");
    for (const [id] of rows) {
      const {title, description, ids} = byId.get(id);
      const lessons = ids.filter(key => !key.startsWith("checkpoint-"));
      const checkpoints = ids.filter(key => key.startsWith("checkpoint-"));
      const count = lessons.filter(key => completed.has("fundamentals-" + key)).length;
      const item = dictionaryElement("li", undefined, "outline-chapter");
      item.append(dictionaryElement("h3", title), dictionaryElement("p", description),
        dictionaryElement("p", `${count} / ${lessons.length} 完了`, "outline-count"),
        grammarLessonLink("章の最初へ · " + labelFor(id), id));
      for (const key of checkpoints) {
        const mark = completed.has("fundamentals-" + key) ? " ✓ 完了済み" : "";
        item.append(grammarLessonLink(labelFor(key) + mark, key));
      }
      list.append(item);
    }
    details.append(dictionaryElement("summary", `第${index + 1}部 ${name}`), list);
    parts.append(details);
  }
  panel.replaceChildren(parts);
}
