const apiKindLabels = {
  function: "関数", method: "メソッド", class: "クラス", module: "モジュール",
  attribute: "属性", callable: "呼び出せる値", parameter: "引数", syntax: "書き方"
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
  const edit = Object.hasOwn(plan?.edits ?? {}, name) ? plan.edits[name] : plan?.edit;
  const expected = plan?.output || guide?.expected || guide?.result || "";
  const label = name.replace(/^builtins\./, "");
  const goal = guide?.goal || guide?.purpose || note?.purpose || label + " を使い、見本と同じ結果を得る";
  const fixture = !guide?.example && !note?.example && direct?.fixture ? callPracticeFixture : "";
  if (!edit || !expected) {
    if (!expected) return;
    if (example !== direct?.data[8] || !direct.data[6] || !direct.data[9] || !direct.data[10]) {
      return {goal, intro: guide?.setup || "", example, fixture, output: plan?.output || "", observation: guide?.result || expected};
    }
    return {
      goal, intro: guide?.setup || "", task: direct.data[6], expected, example, fixture,
      hint: direct.data[7], starter: direct.data[9], solution: direct.data[10]
    };
  }
  const {line, last, functionName, inputs, assigned, needsOutput} = edit;
  const position = line === last ? line + "行目" : line + "〜" + last + "行目";
  const source = example.split("\n");
  const indent = source[line - 1].match(/^\s*/)[0];
  const blank = edit.blank ?? (assigned
    ? assigned + " = ...  # ここに式を書く"
    : needsOutput ? "print(...)  # 括弧の中に表示したい値を書く" : "...  # ここに処理を書く");
  const starter = [...source.slice(0, line - 1), indent + blank, ...source.slice(last)].join("\n");
  const useInputs = inputs ? "この行で使う入力・設定は " + inputs + " です。" : "";
  const operation = functionName || label;
  const write = assigned ? operation + " を使う式を書き、結果を " + assigned + " に入れてください。"
    : needsOutput ? operation + " について求めた値を print の括弧に書き、下に示した結果を表示してください。"
      : operation + " を使う処理を書き、実行後に下に示した結果を確認してください。";
  const task = useInputs + "練習用コードの" + position + "にある ... を置き換えます。" + write;
  return {
    goal, intro: guide?.setup || "", task, example, starter, solution: example,
    expected, fixture, hint: "見本の " + position + " に処理の形が出ています。" + (assigned ? "「=」の右側で計算します。" : ""),
    output: plan.output || ""
  };
}

function getApiLessonPractice(name, kind, guide, note, direct) {
  const researchOutput = researchOutputPractices[name];
  if (researchOutput) return {...researchOutput, expectedOutput: researchOutput.expected};
  const existing = getNumericApiPractice(name, kind) ?? getStandardApiPractice(name, kind) ??
    getExtendedApiPractice(name, kind) ?? getArrayApiPractice(name, kind) ??
    getValueApiPractice(name) ?? existingApiPractice(name, guide, note, direct);
  if (existing?.task) return existing;
  const added = frAnalysisPracticeEntries[name] ?? coverageSysPractices[name] ?? coverageArrayPractices[name] ?? coverageNumpyPractices[name] ??
    coverageStandardPractices[name] ?? coveragePlotPractices[name] ?? coverageObjectPractices[name];
  return added ? {...added, expectedOutput: added.outputSuffix ? undefined : added.expected} : existing;
}

const frAddedPracticeEntries = {...researchStandardPractices, ...researchMemberPractices, ...researchModelPractices, ...frNewAnalysisPractices, ...researchOutputPractices};

const frAnalysisPracticeEntries = {...frAnalysisCorePractices, ...frPillowPractices, ...frAnalysisStandardPractices, ...frAnalysisPlotPractices,
  ...frAddedPracticeEntries};

function renderApiLessonPractice(panel, lesson) {
  panel.replaceChildren();
  panel.hidden = !lesson.apiLesson;
  if (panel.hidden) return;
  const sample = lesson.apiPractice ?? lesson.apiExample;
  if (!sample) {
    panel.hidden = true;
    return;
  }
  const prerequisites = sample.prerequisites ?? (sample.link ? [sample.link] : []);
  for (const [id, title] of prerequisites) {
    const link = dictionaryElement("a", title);
    const params = id.startsWith("api:")
      ? {lesson: "api-lesson", api: id.slice(4)} : {lesson: id};
    link.href = "index.html?" + new URLSearchParams(params);
    const preparation = dictionaryElement("p", "先に確認すること ");
    preparation.append(link);
    panel.append(preparation);
  }
  if (sample.source) {
    const reference = dictionaryElement("a", "研究コードの該当箇所を開く");
    reference.href = sample.source;
    panel.append(reference);
  }
  const example = dictionaryDetails("見本のコードと結果");
  example.open = true;
  example.append(dictionaryCode(sample.example));
  if (sample.output) example.append(dictionaryElement("h4", "出力例"), dictionaryCode(sample.output));
  if (sample.observation || sample.expected && !sample.output) {
    example.append(dictionaryElement("p", sample.observation || sample.expected));
  }
  panel.append(example);
}
