import {readFileSync, writeFileSync} from "node:fs";

const source = process.argv[2];
if (!source) throw new Error("Usage: node tools/build-api-index.mjs <python_kinaco_reference_ja.md>");
const markdown = readFileSync(source, "utf8");
const appendix = markdown.split(/^## 付録[^\n]*/m)[1]?.split(/^### 索引を補う公式資料/m)[0];
if (!appendix) throw new Error("API appendix not found");

const origins = [
  "https://docs.python.org/3/library/",
  "https://numpy.org/doc/stable/",
  "https://matplotlib.org/stable/",
  "https://imageio.readthedocs.io/en/stable/"
];
const groups = [];
const items = [];
for (const line of appendix.split(/\r?\n/)) {
  const heading = line.match(/^### (.+)$/);
  if (heading) {
    groups.push(heading[1]);
    continue;
  }
  const entry = line.match(/^- \[\x60([^\x60]+)\x60\]\((https:\/\/[^)]+)\)$/);
  if (!entry) continue;
  const [, name, url] = entry;
  const origin = origins.findIndex(prefix => url.startsWith(prefix));
  if (origin === -1) throw new Error("Unexpected documentation origin: " + url);
  items.push([name, groups.length - 1, origin, url.slice(origins[origin].length).replaceAll(name, "~")]);
}
if (groups.length !== 10 || items.length < 3000) throw new Error("Incomplete API appendix");
const serialized = JSON.stringify({origins, groups, items});
writeFileSync(new URL("../dist/kinaco-api.json", import.meta.url), serialized + "\n", "utf8");
console.log(`${items.length} entries in ${groups.length} groups`);
