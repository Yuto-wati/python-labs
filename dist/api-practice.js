const apiKindLabels = {
  function: "関数", method: "メソッド", class: "クラス", module: "モジュール",
  attribute: "属性", callable: "呼び出せる値"
};

const apiKindExplanations = {
  function: "関数は呼び出せる処理です。たとえば len だけなら関数の値を取り出し、len('sea') と書くと、その関数に文字列 'sea' を渡して文字の個数3を得ます。括弧で渡す値が引数で、返ってくる値が戻り値です。",
  method: "メソッドは、対象に結び付いた処理です。'sea'.upper はドットの右の upper という処理を取り出し、'sea'.upper() は取り出した処理を呼んで文字列 'SEA' を得ます。",
  class: "クラスは、値の種類と、その値に備わるデータや処理の定義です。クラスから作った一つの値を、そのクラスのオブジェクトと呼びます。",
  module: "モジュールは関連する関数や設定をまとめたものです。読み込んだ名前の後ろにドットを付けて、中の項目を選びます。",
  attribute: "属性は、対象が名前で持つ値です。type(30).__name__ では、ドットの左で整数の型を得て、その型の __name__ を読んで文字列 'int' を受け取ります。",
  callable: "丸括弧を付けると処理を実行できる値です。括弧内に引数を渡し、返された値を変数に入れられます。"
};

function existingApiPractice(name, guide, note, direct) {
  const example = guide?.example || note?.example || direct?.data[8];
  if (!example) return;
  const plan = apiExamplePlans[codeKey(example)];
  const expected = guide?.expected || plan?.output || guide?.result || "";
  const label = name.replace(/^builtins\./, "");
  const goal = guide?.goal || guide?.purpose || note?.purpose || label + " を使い、見本と同じ結果を得る";
  const fixture = !guide?.example && !note?.example && direct?.fixture ? callPracticeFixture : "";
  if (!plan?.edit) {
    const task = direct?.data[6] || (expected && "見本の入力を使って " + label + " の処理を書き、下の結果と一致させてください。");
    if (!task) return;
    return {
      goal, intro: guide?.setup || "", task, expected, example, fixture,
      hint: direct?.data[7] || "見本で最初に作った値と、処理を呼び出す行を探します。",
      starter: direct?.data[9] || "# 見本と同じ入力を用意し、処理を呼び出すコードを書きます。\n",
      solution: direct?.data[10] || example
    };
  }
  const {line, last, functionName, inputs, assigned, needsOutput} = plan.edit;
  const position = line === last ? line + "行目" : line + "〜" + last + "行目";
  const source = example.split("\n");
  const indent = source[line - 1].match(/^\s*/)[0];
  const blank = assigned
    ? assigned + " = ...  # ここに式を書く"
    : needsOutput ? "print(...)  # 括弧の中に表示したい値を書く" : "...  # ここに処理を書く";
  const starter = [...source.slice(0, line - 1), indent + blank, ...source.slice(last)].join("\n");
  const invoke = functionName ? functionName + (needsOutput ? " で得た値を表示" : " を使って処理") : "見本と同じ操作を実行";
  const useInputs = inputs ? "この行で使う入力・設定は " + inputs + " です。" : "";
  const write = assigned ? assigned + " に結果を入れてください。" : needsOutput ? "結果を出力欄に表示してください。" : "見本と同じ効果を起こしてください。";
  const task = useInputs + "練習用コードの " + position + " の ... を埋め、" + invoke + "します。" + write;
  return {
    goal, intro: guide?.setup || "", task, example, starter, solution: example,
    expected, fixture, hint: "見本の " + position + " に処理の形が出ています。" + (assigned ? "「=」の右側で計算します。" : ""),
    output: plan.output || ""
  };
}

function getApiLessonPractice(name, kind, guide, note, direct) {
  return getNumericApiPractice(name, kind) ?? getStandardApiPractice(name, kind) ??
    getExtendedApiPractice(name, kind) ?? getArrayApiPractice(name, kind) ??
    getValueApiPractice(name) ?? existingApiPractice(name, guide, note, direct);
}

function renderApiLessonPractice(panel, lesson) {
  panel.replaceChildren();
  panel.hidden = !lesson.apiLesson;
  if (panel.hidden) return;
  const practice = lesson.apiPractice;
  if (!practice) {
    panel.append(dictionaryElement("p", "この項目は下の「使い方」で、目的、入力、得られる値を確認できます。ブラウザで動かす練習例は準備中です。"));
    return;
  }
  const example = dictionaryDetails("見本のコードと結果");
  example.open = true;
  example.append(dictionaryCode(practice.example));
  if (practice.output) example.append(dictionaryElement("h4", "出力例"), dictionaryCode(practice.output));
  if (practice.observation || practice.expected && !practice.output) {
    example.append(dictionaryElement("p", practice.observation || practice.expected));
  }
  panel.append(example);
}
