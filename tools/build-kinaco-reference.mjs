import {readFileSync, writeFileSync} from "node:fs";

const input = process.argv[2];
if (!input) throw new Error("Usage: node tools/build-kinaco-reference.mjs <reference.md>");
const md = readFileSync(input, "utf8").replace(/\r\n/g, "\n")
  .replace(/"\/home\/[^"\n]+"/g, '"/path/to/kinaco/python"')
  .replace(/\[参照した解析ノート\]\(https:\/\/chatgpt\.com\/library[^)]+\)/g, "参照した解析ノート（添付ファイル）");
const [body, appendix] = md.split(/^## 付録/m);
if (!appendix) throw new Error("API appendix not found");
const synopsis = appendix.slice(0, appendix.indexOf("\n###"));
const notes = appendix.slice(appendix.indexOf("### 索引を補う公式資料"));
const chapters = [];
const examples = {};
let chapter;
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const inline = (s) => s.split(/(`[^`]+`|\[[^\]]+\]\(https:\/\/[^)]+\))/g).map(part => {
  if (part.startsWith("`") && part.endsWith("`")) return "<code>" + escape(part.slice(1, -1)) + "</code>";
  const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
  return link ? `<a href="${escape(link[2])}">${escape(link[1])}</a>` : escape(part);
}).join("");
const editorLink = (id) => `<a class="reference-try" href="index.html?lesson=reference-${id}">エディタで試す</a>`;

function render(markdown) {
  const lines = markdown.trim().split("\n");
  const html = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    if (line.startsWith("```")) {
      const code = [];
      while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
      if (i === lines.length) throw new Error("Unterminated code block");
      if (examples[chapter]) throw new Error(`Multiple examples in chapter ${chapter}`);
      examples[chapter] = code.join("\n");
      html.push(`<pre><code>${escape(examples[chapter])}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,3}) (.+)$/);
    if (heading) {
      const [, depth, label] = heading;
      if (depth.length < 3) {
        if (chapter !== undefined) html.push(editorLink(chapter), "</section>");
        chapter = chapters.length;
        chapters.push(label);
        if (chapter > 0) html.push(`<section id="reference-${chapter}">`);
      }
      html.push(`<h${depth.length}>${inline(label)}</h${depth.length}>`);
      if (chapter === 0 && depth.length === 1) html.push('<section id="reference-0">');
      continue;
    }
    if (line.startsWith("|")) {
      const cells = (row) => row.trim().slice(1, -1).split("|").map(value => inline(value.trim()));
      const header = cells(line);
      i++; // Column separator
      html.push('<dl class="reference-table" aria-label="' + escape(line.trim().slice(1, -1).split("|").map(value => value.trim()).join("・")) + '">');
      while (lines[i + 1]?.startsWith("|")) {
        const row = cells(lines[++i]);
        if (row.length !== header.length) throw new Error("Unexpected reference table shape");
        html.push(`<div><dt>${row[0]}</dt>${row.slice(1).map(item => `<dd>${item}</dd>`).join("")}</div>`);
      }
      html.push("</dl>");
      continue;
    }
    if (line.startsWith("- ")) {
      html.push("<ul>", "<li>" + inline(line.slice(2)) + "</li>");
      while (lines[i + 1]?.startsWith("- ")) html.push("<li>" + inline(lines[++i].slice(2)) + "</li>");
      html.push("</ul>");
      continue;
    }
    html.push(`<p>${inline(line)}</p>`);
  }
  return html.join("\n");
}

let rendered = render(body);
if (chapters.length !== 12 || Object.keys(examples).length !== 8) throw new Error("Incomplete reference body");
const titleEnd = rendered.indexOf("\n");
const title = rendered.slice(0, titleEnd);
rendered = rendered.slice(titleEnd + 1);
rendered += "\n" + editorLink(chapter) + "\n</section>";
const contents = chapters.map((label, index) =>
  `<li><a href="#reference-${index}">${index ? escape(label) : "実行環境とAPIの全体像"}</a></li>`).join("");
const page = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>KINACO解析で使う Python API リファレンス — Python Lab</title>
<link rel="stylesheet" href="style.css?v=9">
</head>
<body>
<main class="kinaco-guide reference-page">
  <a href="index.html">Python Labへ戻る</a>
  ${title}
  <nav aria-label="リファレンス目次"><h2>目次</h2><ul>${contents}<li><a href="#appendix">付録の公式API索引</a></li></ul></nav>
  ${rendered}
  <section id="appendix">
    <h2>付録${escape(synopsis.split("\n")[0])}</h2>
    <p>${inline(synopsis.split("\n").slice(1).join(" ").trim())}</p>
    <p><a href="kinaco-api.html">公式API索引を検索する</a> · <a href="api-inventory.html">実行環境の関数・メソッドを一覧にする</a></p>
    <h3>索引を補う公式資料</h3>
    <ul>${notes.split("\n").filter(line => line.startsWith("- ")).map(line => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>
  </section>
</main>
</body>
</html>
`;
const out = new URL("../dist/", import.meta.url);
writeFileSync(new URL("kinaco-reference.html", out), page, "utf8");
writeFileSync(new URL("kinaco-reference-examples.js", out),
  "// Generated by tools/build-kinaco-reference.mjs\n" +
  "const referenceChapters = " + JSON.stringify(chapters, null, 2) + ";\n" +
  "const referenceExamples = " + JSON.stringify(examples, null, 2) + ";\n", "utf8");
