"""Build line-by-line descriptions for the examples and answers in the lesson catalog."""

import ast
import json
import subprocess
from pathlib import Path

DIST = Path(__file__).resolve().parents[1] / "dist"
CATALOG = r"""
const fs = require("node:fs");
const vm = require("node:vm");
const context = vm.createContext();
const html = fs.readFileSync("index.html", "utf8");
for (const [, file] of html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)) {
  if (!["app.js", "dictionary.js"].includes(file)) {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, {filename: file});
  }
}
const rows = vm.runInContext(`[
  ...groups.flatMap(group => group.lessons),
  ...fundamentals,
  ...[kinacoChapters, tutorialChapters, callPracticeChapters].flatMap(chapters =>
    chapters.flatMap(chapter => chapter.entries.map(entry => entry.data))),
  ...referenceEntries.map(entry => entry.data)
]`, context);
process.stdout.write(JSON.stringify(rows.map(data => [data[0], data[8], data[10]])));
"""

OPERATORS = {
    ast.Add: "+ で加えるか、同じ種類の並びを結合する",
    ast.Sub: "− で右の値を左の値から引く",
    ast.Mult: "* で掛ける",
    ast.Div: "/ で左を右で割る",
    ast.FloorDiv: "// で商を下方向の整数へ丸める",
    ast.Mod: "% で割った余りを出す",
    ast.Pow: "** で左を右の回数だけ累乗する",
    ast.MatMult: "@ で行列・ベクトルの積を求める",
    ast.BitAnd: "& で対応するビット、集合、または配列マスクの共通部分を取る",
    ast.BitOr: "| で対応するビット、集合、または配列マスクの和を取る",
    ast.BitXor: "^ で対応するビットの片方だけが立つ場所を取る",
}


def shown(node):
    return "「" + ast.unparse(node) + "」"


def slice_piece(node):
    if isinstance(node, ast.Slice):
        bound = f"{shown(node.lower)} から" if node.lower else "始点を省略し"
        stop = f"{shown(node.upper)} の手前まで" if node.upper else "終点を省略して"
        step = f"{shown(node.step)} 間隔" if node.step else "1つずつ"
        return bound + stop + step
    if isinstance(node, ast.Constant) and node.value is None:
        return "None でNumPy配列に長さ1の軸を足す"
    return f"{shown(node)} で位置・キー・条件を指定する"


def expr(node):
    if isinstance(node, ast.Call):
        fields = []
        for item in node.args:
            fields.append(("展開 " if isinstance(item, ast.Starred) else "") + shown(item))
        for item in node.keywords:
            fields.append((item.arg + " に " if item.arg else "名前付き引数を展開 ") + shown(item.value))
        arguments = "、".join(fields) if fields else "引数なし"
        return f"{shown(node.func)} を呼び出す。渡す値は {arguments}"
    if isinstance(node, ast.Subscript):
        positions = node.slice.elts if isinstance(node.slice, ast.Tuple) else [node.slice]
        return f"{shown(node.value)} から取り出す。" + "、".join(slice_piece(item) for item in positions)
    if isinstance(node, ast.BinOp):
        return f"{shown(node.left)} と {shown(node.right)} について、{OPERATORS.get(type(node.op), '演算する')}"
    if isinstance(node, ast.Compare):
        return f"{shown(node)} が成り立つか比較する。通常の値なら True/False、NumPy配列なら対応する要素ごとの真偽になる"
    if isinstance(node, ast.BoolOp):
        relation = "すべての条件" if isinstance(node.op, ast.And) else "少なくとも一つの条件"
        return f"{shown(node)} を左から調べ、{relation}が成り立つか確認する"
    if isinstance(node, ast.IfExp):
        return f"{shown(node.test)} が真なら {shown(node.body)}、偽なら {shown(node.orelse)} を選ぶ"
    if isinstance(node, (ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)):
        source = "、".join(f"{shown(gen.iter)} から {shown(gen.target)} を取り出す" +
                           ("。条件 " + "、".join(map(shown, gen.ifs)) + " に合うものだけ使う" if gen.ifs else "")
                           for gen in node.generators)
        value = f"キー {shown(node.key)} と値 {shown(node.value)}" if isinstance(node, ast.DictComp) else shown(node.elt)
        output = {ast.ListComp: "リストに加える", ast.SetComp: "集合に加える",
                  ast.DictComp: "辞書に追加する", ast.GeneratorExp: "必要になった順に渡す"}[type(node)]
        return f"{source}。各回で {value} を {output}"
    if isinstance(node, ast.Dict):
        return f"{len(node.values)} 組のキーと値を持つ辞書を作る"
    if isinstance(node, (ast.Tuple, ast.List, ast.Set)):
        kind = {ast.Tuple: "タプル（組）", ast.List: "リスト", ast.Set: "集合"}[type(node)]
        return f"{len(node.elts)} 個の要素をまとめた{kind}を作る"
    if isinstance(node, ast.JoinedStr):
        return f"f文字列を作る。波括弧の式を評価して、値を文字列に埋め込む"
    if isinstance(node, ast.Attribute):
        return f"{shown(node.value)} が持つ属性 {shown(node)} を取り出す"
    return f"{shown(node)} を使う"


def statement(node):
    if isinstance(node, ast.Import):
        return "モジュールを読み込む。" + "、".join(f"{alias.name} を {alias.asname} の名前で使う" if alias.asname else f"{alias.name} を使えるようにする" for alias in node.names)
    if isinstance(node, ast.ImportFrom):
        return f"{node.module or '相対位置のモジュール'} から " + "、".join(alias.asname or alias.name for alias in node.names) + " を取り込む"
    if isinstance(node, ast.Assign):
        targets = "、".join(map(shown, node.targets))
        action = "右辺の結果を順に分けて受け取る" if isinstance(node.targets[0], (ast.List, ast.Tuple)) else "右辺の結果を代入する"
        return f"先に右辺を評価する。{expr(node.value)}。{targets} に{action}"
    if isinstance(node, ast.AnnAssign):
        reason = f"{shown(node.target)} の型の目安を {shown(node.annotation)} として示す"
        return reason + (f"。{expr(node.value)}。結果を代入する" if node.value else "")
    if isinstance(node, ast.AugAssign):
        return f"{shown(node.target)} の現在値と {shown(node.value)} で計算し、同じ場所を更新する。{OPERATORS.get(type(node.op), '')}"
    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
        return f"関数 {node.name} を定義する。括弧内は受け取る引数。字下げした本体は関数が呼ばれたときに実行される"
    if isinstance(node, ast.ClassDef):
        return f"クラス {node.name} を定義する。字下げした部分に属性やメソッドを記述する"
    if isinstance(node, ast.Return):
        return f"{shown(node.value) if node.value else 'None'} を呼び出し元に返して関数を終える"
    if isinstance(node, (ast.For, ast.AsyncFor)):
        return f"{shown(node.iter)} から値を順に取り出し {shown(node.target)} に入れる。そのたびに内側の行を実行する"
    if isinstance(node, ast.While):
        return f"{shown(node.test)} が真の間、内側の行を繰り返す"
    if isinstance(node, ast.If):
        return f"{shown(node.test)} が真なら、次の字下げされた行を実行する"
    if isinstance(node, (ast.With, ast.AsyncWith)):
        items = "、".join(shown(item.context_expr) + (f" を {shown(item.optional_vars)} で受け取る" if item.optional_vars else "") for item in node.items)
        return f"{items}。字下げの範囲を出ると後片付けも実行される"
    if isinstance(node, (ast.Try, ast.TryStar)):
        return "この範囲を実行する。指定の例外が起きたときは該当する except へ進む。finally があれば終了時に実行する"
    if isinstance(node, ast.ExceptHandler):
        return (f"{shown(node.type)} を捕まえる" if node.type else "例外を捕まえる") + (f"。例外の値を {node.name} で参照する" if node.name else "")
    if isinstance(node, ast.Raise):
        return f"{shown(node.exc) if node.exc else '処理中の例外'} を発生させる。通常の実行経路を中断する"
    if isinstance(node, ast.Assert):
        return f"{shown(node.test)} が真であることを検算する。偽なら AssertionError"
    if isinstance(node, ast.Expr):
        if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):
            return "説明用の文字列。関数の先頭なら docstring として使われる"
        return expr(node.value)
    return {
        ast.Break: "このループをここで終える",
        ast.Continue: "この周の残りを飛ばし、次の値へ進む",
        ast.Pass: "処理をせず次へ進む",
        ast.Delete: "名前や添字で指定した要素を削除する",
        ast.Global: "この関数から代入する先の名前をモジュール側の名前にする",
    }.get(type(node))


def build_rows(source):
    if not source.strip():
        return []
    lines = source.splitlines()
    rows = {}
    for node in ast.walk(ast.parse(source)):
        if not isinstance(node, (ast.stmt, ast.ExceptHandler)):
            continue
        description = statement(node)
        if description:
            head = node.body[0].lineno - 1 if isinstance(getattr(node, "body", None), list) and node.body else node.end_lineno
            rows[node.lineno] = (max(node.lineno, head), description)
    for number, line in enumerate(lines, 1):
        keyword = line.strip()
        if keyword == "else:":
            rows[number] = (number, "対応する条件に当てはまらなかった場合に内側の行を実行する。ループでは break せずに終わった場合に実行する")
        if keyword == "finally:":
            rows[number] = (number, "例外が起きたかどうかに関係なく、終了時に内側の処理を実行する")
    return [[start, end, description] for start, (end, description) in sorted(rows.items())]


def checksum(source):
    units = source.encode("utf-16-le")
    value = 0
    for index in range(0, len(units), 2):
        value = (value * 31 + int.from_bytes(units[index:index + 2], "little")) & 0xffffffff
    return str(value)


def main():
    entries = json.loads(subprocess.check_output(["node", "-e", CATALOG], cwd=DIST))
    walks = {}
    sources = {}
    for title, *codes in entries:
        for source in codes:
            key = checksum(source)
            if key not in walks:
                try:
                    walks[key] = build_rows(source)
                except SyntaxError as error:
                    raise ValueError(f"{title}: {error}") from error
                sources[key] = source
            elif source != sources[key]:
                raise ValueError(f"Checksum collision in {title}")
    (DIST / "lesson-walkthroughs.json").write_text(json.dumps(walks, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{len(entries)} lessons, {len(walks)} distinct examples and solutions")


if __name__ == "__main__":
    main()
