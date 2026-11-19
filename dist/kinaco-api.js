async function loadApiIndex() {
  const query = document.getElementById("api-query");
  const group = document.getElementById("api-group");
  const results = document.getElementById("api-results");
  const status = document.getElementById("api-status");
  const previous = document.getElementById("api-prev");
  const next = document.getElementById("api-next");
  const pageSize = 40;
  let page = 0;
  query.value = new URLSearchParams(location.search).get("q") ?? "";
  let completedApis = new Set();
  try { completedApis = new Set(JSON.parse(localStorage.getItem("python-lab-v1"))?.done ?? []); } catch {}
  try {
    const response = await fetch("kinaco-api.json");
    if (!response.ok) throw new Error("API index unavailable");
    const {origins, groups, items} = await response.json();
    for (const [index, label] of groups.entries()) group.add(new Option(label, index));

    function render() {
      const aliases = {np: "numpy", plt: "matplotlib.pyplot", "imageio": "imageio"};
      let term = query.value.trim().toLowerCase().replace(/\(\)$/, "");
      term = term.replace(/^(np|plt)\./, (_, alias) => aliases[alias] + ".");
      const matched = items.filter(([name, category]) =>
        (group.value === "" || Number(group.value) === category) && name.toLowerCase().includes(term));
      const start = page * pageSize;
      const end = Math.min(start + pageSize, matched.length);
      status.textContent = matched.length
        ? `${matched.length}件中 ${start + 1}〜${end}件`
        : "一致するAPIがありません。短い名前でも検索できます。";
      previous.disabled = page === 0;
      next.disabled = end >= matched.length;
      results.replaceChildren(...matched.slice(start, end).map(([name, , origin, path]) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        const inspect = document.createElement("a");
        const code = document.createElement("code");
        link.href = origins[origin] + path.replaceAll("~", name);
        link.setAttribute("aria-label", name + " の公式文書");
        inspect.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: name});
        inspect.className = "api-inspect";
        inspect.textContent = completedApis.has("api:" + name) ? "Lessonを復習" : "Lessonを開く";
        inspect.setAttribute("aria-label", name + " の" + inspect.textContent);
        code.textContent = name;
        link.append(code);
        item.append(link, inspect);
        return item;
      }));
    }

    function applyFilter() {
      page = 0;
      render();
    }
    query.addEventListener("input", applyFilter);
    group.addEventListener("change", applyFilter);
    previous.onclick = () => { page--; render(); status.scrollIntoView({block: "nearest"}); };
    next.onclick = () => { page++; render(); status.scrollIntoView({block: "nearest"}); };
    render();
  } catch {
    status.textContent = "索引を読み込めませんでした。HTTPでアプリを開き直してください。";
  }
}

loadApiIndex();
