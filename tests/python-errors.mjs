import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {createContext, runInContext} from "node:vm";

const read = file => readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
const scope = createContext();
runInContext(read("error-guide.js"), scope);
const explain = runInContext("explainExecutionError", scope);

assert.match(explain({phase: "timeout", ready: false}, "").reason, /準備が90秒以内/);
assert.match(explain({phase: "timeout", ready: true}, "").next, /繰り返し/);
assert.match(explain({phase: "files"}, "").next, /拡張子/);
assert.match(explain({phase: "packages"}, "").reason, /ライブラリ/);
assert.match(explain({phase: "runtime", python: {type: "TypeError"}}, "").reason, /準備が失敗/);
assert.equal(explain({phase: "code", python: {type: "ValueError", source: "code", line: 7}}, "x = 1").line, undefined);

const modulePath = process.argv[2];
if (!modulePath) {
  console.log("Error guide fallback cases passed. Provide the Pyodide module path to test real Python failures.");
} else {
  const {loadPyodide} = await import(pathToFileURL(resolve(modulePath)));
  const worker = {};
  const events = [];
  runInContext(read("python-worker.js"), createContext({
    self: worker, importScripts() {},
    loadPyodide: ({env, indexURL}) => loadPyodide({env, packageBaseUrl: indexURL}),
    postMessage: data => events.push(data)
  }));
  const cases = [
    {code: "raw = '7'\ntry:\n    depth = int(row)\n    print(depth)\nexcept ValueError:\n    print('記録なし')",
      type: "NameError", line: 3, reason: /row/,
      rawMessage: "NameError: name 'row' is not defined. Did you mean: 'raw'?"},
    {code: "import math as m\nmath.sqrt(25)", type: "NameError", line: 2, reason: /math/,
      rawMessage: "NameError: name 'math' is not defined. Did you forget to import 'math'"},
    {code: "print('準備済み')\nprint(dept)", type: "NameError", line: 2, reason: /dept/, log: "準備済み"},
    {code: "print('3' + 2)", type: "TypeError", line: 1, reason: /左に文字列.*右に整数/, example: /int\('3'\) \+ 2/},
    {code: "depth = 10\nprint(depth())", type: "TypeError", line: 2, reason: /丸括弧.*整数/},
    {code: "def add(a, b):\n    return a+b\nadd(1)", type: "TypeError", line: 3, reason: /必要な入力 'b'/},
    {code: "if True\n    print(1)", type: "SyntaxError", line: 1, reason: /コロン/},
    {code: "values = [10, 20", type: "SyntaxError", line: 1, reason: /「\[」.*「\]」/},
    {code: "print('水深)", type: "SyntaxError", line: 1, reason: /引用符/},
    {code: "x ＝ 20", type: "SyntaxError", line: 1, reason: /「＝」/},
    {code: "print(７)", type: "SyntaxError", line: 1, reason: /全角/, next: /「７」を半角の「7」/},
    {code: "print（7）", type: "SyntaxError", line: 1, reason: /全角/, next: /「（」を半角の「\(」/},
    {code: "print(　7)", type: "SyntaxError", line: 1, reason: /全角/, next: /半角スペース/},
    {code: "print(1 ！= 2)", type: "SyntaxError", line: 1, reason: /「！」/, next: /「！」を半角の「!」/},
    {code: "print(5 ％ 2)", type: "SyntaxError", line: 1, reason: /「％」/, next: /「％」を半角の「%」/},
    {code: "print(“海”)", type: "SyntaxError", line: 1, reason: /スマート引用符「“」/, next: /「“」を半角の「"」/},
    {code: "if True:\nprint(1)", type: "IndentationError", line: 2, reason: /字下げ/},
    {code: "def ratio():\n    return 3 / 0\nratio()", type: "ZeroDivisionError", line: 2, reason: /0 では割れません/},
    {code: "int('河口')", type: "ValueError", line: 1, reason: /'河口'.*10進数/},
    {code: "readings = []\nprint(max(readings))", type: "ValueError", line: 2,
      message: "max() iterable argument is empty", reason: /値が一つも.*最大値/, next: /記録なし/, example: /print\(max\(readings\)\)/},
    {code: "print(min([]))", type: "ValueError", line: 1,
      message: "min() iterable argument is empty", reason: /値が一つも.*最小値/, next: /記録なし/, example: /print\(min\(readings\)\)/},
    {code: "print([10, 20][2])", type: "IndexError", line: 1, reason: /位置/},
    {code: "print({'depth': 10}['place'])", type: "KeyError", line: 1, reason: /'place'.*キー/},
    {code: "result = [2, 1].sort()\nresult.append(3)", type: "AttributeError", line: 2, reason: /None.*「append」/},
    {code: "import lesson_missing_package", type: "ModuleNotFoundError", line: 1, reason: /lesson_missing_package/},
    {code: "open('観測.csv')", type: "FileNotFoundError", line: 1, reason: /観測.csv/},
    {code: "import json\njson.loads('{\"a\":}')", type: "JSONDecodeError", line: 2, reason: /JSONデータ側の1行目・6文字目/},
    {code: "import numpy as np\nnp.arange(3).reshape(2, 2)", type: "ValueError", line: 2, reason: /3個.*\(2,2\)/},
    {code: "import numpy as np\nnp.array([1,2]) + np.array([1,2,3])", type: "ValueError", line: 2, reason: /配列の形/},
    {code: "def calculate():\n    return 1/0", checks: "calculate()", phase: "checks", type: "ZeroDivisionError", line: 2, reason: /0 では割れません/},
    {code: "answer = 4", checks: "assert answer == 5, '合計を確認してください'", phase: "checks", type: "AssertionError", location: "アプリの判定コードの 1 行目", reason: /練習問題の判定.*合計を確認してください/},
    {code: "pass", fixture: "raise ValueError('教材の値がありません')", phase: "fixture", type: "ValueError", location: "教材の準備コードの 1 行目", reason: /中身/},
    {code: "pass", files: [{name: "draft.txt", bytes: new ArrayBuffer(0)}], phase: "files", reason: /渡せませんでした/},
    {code: "x = 1\ncompile('if True:\\npass', '<other>', 'exec')", type: "IndentationError", line: 2, reason: /字下げ/},
    {code: "class CustomError(Exception):\n    pass\nraise CustomError('example')", type: "CustomError", line: 3, reason: /CustomError/, next: /原因をここで特定/}
  ];
  for (const scenario of cases) {
    events.length = 0;
    await worker.onmessage({data: {isolated: true, ...scenario}});
    const failure = events.find(event => event.type === "error");
    assert.ok(failure, scenario.code);
    assert.equal(failure.phase, scenario.phase ?? "code", scenario.code);
    assert.equal(failure.python?.type, scenario.type, scenario.code);
    if (scenario.type) assert.ok(failure.text.includes(scenario.type), scenario.code);
    if (scenario.message) {
      assert.equal(failure.python.message, scenario.message, scenario.code);
      assert.ok(failure.text.includes(scenario.type + ": " + scenario.message), scenario.code);
    }
    if (scenario.rawMessage) {
      assert.equal(failure.text.trimEnd().split("\n").at(-1), scenario.rawMessage, scenario.code);
    }
    if (scenario.log) assert.ok(events.some(event => event.type === "stdout" && event.text === scenario.log));
    const guide = explain(failure, scenario.code);
    assert.match(guide.reason, scenario.reason, scenario.code);
    assert.equal(guide.line, scenario.line, scenario.code);
    if (scenario.line) assert.equal(guide.code, scenario.code.split("\n")[scenario.line - 1]);
    if (scenario.location) assert.equal(guide.location, scenario.location);
    if (scenario.example) assert.match(guide.example, scenario.example);
    if (scenario.next) assert.match(guide.next, scenario.next);
  }
  events.length = 0;
  await worker.onmessage({data: {code: "print(21 * 2)"}});
  assert.ok(events.some(event => event.type === "stdout" && event.text === "42"));
  assert.equal(events.at(-1).type, "done");
  console.log(cases.length + " real Python failures and a successful retry passed");
}
