import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createContext, runInContext} from "node:vm";

const ctx = createContext();
for (const file of ["python-grammar.js", "python-editor-language.js", "python-editor.js"]) {
  runInContext(readFileSync(new URL("../dist/" + file, import.meta.url), "utf8"), ctx, {filename: file});
}
const analyze = runInContext(`
  (code, caret, fixture, entries) => {
    const catalog = pythonEditorCatalog(entries);
    const setup = indexPythonEditor(fixture, pythonGrammar.parser.parse(fixture), catalog).root;
    setup.isFixture = true;
    const tree = pythonGrammar.parser.parse(code);
    const symbols = indexPythonEditor(code, tree, catalog, setup);
    const completion = pythonEditorSuggestions(code, tree, symbols, catalog, caret);
    return {
      ...completion,
      tokens: pythonEditorHighlights(code, tree).map(({kind, from, to}) => [kind, code.slice(from, to)])
    };
  }
`, ctx);

function analyzeAt(signedSource, fixture = "", entries = []) {
  const caret = signedSource.indexOf("|");
  const source = signedSource.replace("|", "");
  return analyze(source, caret < 0 ? source.length : caret, fixture, entries);
}
const hasSuggestion = (result, name, kind) => {
  assert.ok(result.items.some(row => row.name === name && (!kind || row.kind === kind)),
    "Missing " + name + " in " + JSON.stringify(result.items));
};

const simple = analyzeAt([
  "# 注記",
  "def double(x):",
  "    return x * 2",
  "data = ['3', 4]",
  "point = (1, 2)",
  "grouped = (3 + 1)",
  "data.append(5)",
  "print(double(2))",
  "label = f'水温 {double(3)} ℃'"
].join("\n"));
for (const [kind, value] of [
  ["comment", "# 注記"], ["keyword", "def"], ["function", "double"], ["method", "append"],
  ["string", "'3'"], ["number", "4"], ["list", "["], ["list", "]"], ["tuple", ","], ["tuple", "("],
  ["bracket", "("], ["string", "f'水温 "], ["bracket", "{"], ["number", "3"]
]) {
  assert.ok(simple.tokens.some(token => token[0] === kind && token[1] === value), kind + " " + value);
}

hasSuggestion(analyzeAt("water_depth = 18\nwater_d|"), "water_depth", "variable");
hasSuggestion(analyzeAt("def read_data(values):\n    return values\nread_da|"), "read_data", "function");
hasSuggestion(analyzeAt("def setup(data_source):\n    instance = data_source\n    data_s|"), "data_source", "parameter");
hasSuggestion(analyzeAt("for depth in [10, 20]:\n    de|"), "depth", "variable");
hasSuggestion(analyzeAt("import numpy as np\nnp.ar|"), "array", "function");
hasSuggestion(analyzeAt("np.ar|", "import numpy as np"), "array", "function");
hasSuggestion(analyzeAt("import numpy as np\nnp.li|", "", [{name: "numpy.linalg.solve", kind: "function"}]), "linalg", "module");
hasSuggestion(analyzeAt("import numpy as np\na = np.array([1,2])\na.resh|"), "reshape", "method");
hasSuggestion(analyzeAt("values = [1, 2]\nvalues.app|"), "append", "method");
hasSuggestion(analyzeAt("values = [1, 2]\nvalues.|"), "append", "method");
hasSuggestion(analyzeAt("data = {'temperature': 1}\ndata.ge|"), "get", "method");
hasSuggestion(analyzeAt("from pathlib import Path as FilePath\np = FilePath('depth.csv')\np.read_|"), "read_text", "method");
hasSuggestion(analyzeAt("import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.pl|"), "plot", "method");
hasSuggestion(analyzeAt("class Reading:\n    def temperature(self):\n        return 20\nr = Reading()\nr.temp|"), "temperature", "method");
hasSuggestion(analyzeAt("class Reading:\n    def __init__(self):\n        self.depth = 3\n    def get(self):\n        return self.de|"), "depth", "attribute");
hasSuggestion(analyzeAt("収録値 = 11\n収録|"), "収録値", "variable");
hasSuggestion(analyzeAt("water_temp = 20\nshown = f'{water_t|}'"), "water_temp", "variable");

assert.equal(analyzeAt("def sample():\n    inside = 1\nsam = 1\ninsi|").items.length, 0);
assert.equal(analyzeAt("trace = 10\n'Tracing tr|'").items.length, 0);
assert.equal(analyzeAt("trace = 10\n# tr|").items.length, 0);
assert.equal(analyzeAt("value = 3.\nvalue = 3.|").items.length, 0);
assert.equal(analyzeAt("value = 3\nunknown.ap|").items.length, 0);
const midword = analyzeAt("prin|xxxx", "");
hasSuggestion(midword, "print", "function");
assert.equal(midword.from, 0);
assert.equal(midword.to, 8);

const indentBackspace = runInContext("pythonIndentBackspaceStart", ctx);
function removeWithBackspace(marked) {
  const caret = marked.indexOf("|");
  const source = marked.replace("|", "");
  const start = indentBackspace(source, caret, caret);
  return start === null ? null : source.slice(0, start) + "|" + source.slice(caret);
}
assert.equal(removeWithBackspace("if condition:\n    |run()"), "if condition:\n|run()");
assert.equal(removeWithBackspace("if first:\n    if second:\n        |run()"), "if first:\n    if second:\n    |run()");
assert.equal(removeWithBackspace("if condition:\n      |"), "if condition:\n    |");
assert.equal(removeWithBackspace("if condition:\n \t\t|run()"), "if condition:\n \t|run()");
assert.equal(removeWithBackspace("    print('a')  |"), null);
assert.equal(removeWithBackspace("if condition:\n|    run()"), null);
assert.equal(removeWithBackspace("|"), null);
assert.equal(indentBackspace("    print('a')", 1, 4), null);
console.log("Python editor token colors, local names, libraries, fixtures, replacement ranges, and indent deletion passed");


const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const symbols = html.match(/<div id="symbols"[^>]*>([\s\S]*?)<\/div>/)[1];
for (const token of ["!", "%", "|", "^", "~", "@", ";", "\\"]) {
  const tag = symbols.split("\n").find(line => line.includes('data-insert="' + token + '"'));
  assert.ok(tag?.includes('aria-label=') && !tag.includes('data-pair'), token);
}
assert.equal((symbols.match(/data-pair/g) ?? []).length, 5);
const insert = runInContext("insertPythonSymbol", ctx);
ctx.Event = Event;
function applySymbol(token, pair) {
  const input = {
    value: "abc", selectionStart: 0, selectionEnd: 3,
    focus() {},
    setRangeText(text) { this.value = text; },
    setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; },
    dispatchEvent(event) { assert.equal(event.type, "input"); }
  };
  insert(input, token, pair);
  return [input.value, input.selectionStart, input.selectionEnd];
}
assert.equal(applySymbol("!", false)[0], "!");
assert.equal(applySymbol("!=", false)[0], "!=");
assert.deepEqual(applySymbol("()", true), ["(abc)", 1, 4]);
