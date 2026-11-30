const guidedFoundationLesson = ({id, title, goal, rule, compare, trace, question, prediction, task, hint, demo, input, solution, demoOutput, output, checks, links = []}, [prior, label]) => {
  const prerequisites = [["index.html?lesson=fundamentals-" + prior, "前提を読む｜" + label], ...links];
  const reference = prerequisites.map(([href, label]) => `<a href="${href}">${label}</a>`).join("　");
  return {
    id: "fundamentals-" + id,
    exampleOutput: demoOutput,
    checkOutput: true,
    checks,
    expected: output,
    data: [
      title, goal, rule, goal,
      `<p>${rule}</p><div>${compare}</div>`,
      `<p>${trace}</p><p>${question}</p><details><summary>予想した答えを確かめる</summary><p>${prediction}</p></details>${reference ? "<p>" + reference + "</p>" : ""}`,
      task, hint, demo, input, solution
    ]
  };
};
