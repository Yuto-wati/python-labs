const grammarIndexToc = document.getElementById("grammar-index-toc");
const grammarIndexTopics = document.getElementById("grammar-index-topics");
const grammarIndexBranches = dictionaryElement("div", undefined, "grammar-map-branches");

for (const [index, [group, topics]] of grammarRoadmap.entries()) {
  const branch = dictionaryElement("div", undefined, "grammar-map-branch");
  branch.append(dictionaryElement("h3", group));
  const items = dictionaryElement("ul");
  const entries = index === 0 ? [["文と式の見取り図", "一行の仕事と、値を求める部品を見分ける", "execution"], ...topics] : topics;
  for (const [label, meaning, lesson] of entries) {
    const key = grammarConceptsByLesson[lesson];
    const item = dictionaryElement("li");
    const link = dictionaryElement("a", label);
    link.href = "#" + key;
    item.append(link, dictionaryElement("span", meaning));
    items.append(item);

    const section = dictionaryElement("section", undefined, "grammar-concept");
    section.id = key;
    section.tabIndex = -1;
    appendGrammarConcept(section, key, true);
    const heading = section.firstElementChild;
    heading.id = key + "-title";
    section.setAttribute("aria-labelledby", heading.id);
    const next = dictionaryElement("p", undefined, "grammar-back");
    next.append(grammarLessonLink("「" + label + "」の練習へ", lesson));
    if (key === "expressions") next.append(grammarLessonLink("ドット・丸括弧・下線の詳しいレッスンへ", "expression-rules"));
    section.append(next);
    grammarIndexTopics.append(section);
  }
  branch.append(items);
  grammarIndexBranches.append(branch);
}
grammarIndexToc.append(grammarIndexBranches);

// Resolve direct links after rendering and open any collapsed topic before scrolling.
function showGrammarIndexTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (!grammarIndexTopics.contains(target)) return;
  if (target.tagName === "DETAILS") target.open = true;
  requestAnimationFrame(() => {
    if (location.hash.slice(1) !== target.id) return;
    target.focus({preventScroll: true});
    target.scrollIntoView({block: "start"});
  });
}
showGrammarIndexTarget();
window.addEventListener("hashchange", showGrammarIndexTarget);
