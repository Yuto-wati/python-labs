"""Build fill-in exercise metadata from the lab's original Python examples."""

import argparse
import ast
import contextlib
import io
import json
import os
import re
import subprocess
import warnings
from pathlib import Path
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[1]
CATALOG_SCRIPT = ROOT / "tools" / "lesson-catalog.cjs"
DUNDER_EXPRESSIONS = {
    "__len__": ast.Call,
    "__getitem__": ast.Subscript,
    "__contains__": ast.Compare,
    "__neg__": ast.UnaryOp,
    "__abs__": ast.Call,
    "__pos__": ast.UnaryOp,
    "__invert__": ast.UnaryOp,
    "__matmul__": ast.BinOp,
}

OPERATOR_NAMES = {
    "add": (ast.Add, "+"), "sub": (ast.Sub, "-"), "mul": (ast.Mult, "*"),
    "truediv": (ast.Div, "/"), "floordiv": (ast.FloorDiv, "//"), "mod": (ast.Mod, "%"),
    "pow": (ast.Pow, "**"), "matmul": (ast.MatMult, "@"),
    "and": (ast.BitAnd, "&"), "or": (ast.BitOr, "|"), "xor": (ast.BitXor, "^"),
    "lshift": (ast.LShift, "<<"), "rshift": (ast.RShift, ">>"),
    "eq": (ast.Eq, "=="), "ne": (ast.NotEq, "!="), "lt": (ast.Lt, "<"),
    "le": (ast.LtE, "<="), "gt": (ast.Gt, ">"), "ge": (ast.GtE, ">="),
}


def expression_plan(statement, candidate, function_name, print_statement, source):
    assigned = None
    if isinstance(statement, ast.Assign) and len(statement.targets) == 1:
        assigned = ast.unparse(statement.targets[0])
    if isinstance(candidate, ast.Call):
        arguments = [*map(ast.unparse, candidate.args), *map(ast.unparse, candidate.keywords)]
    elif isinstance(candidate, ast.Attribute):
        arguments = [ast.unparse(candidate.value)]
    else:
        arguments = []
    edit = {
        "line": statement.lineno, "last": statement.end_lineno,
        "functionName": function_name, "inputs": "、".join(arguments)[:180],
        "assigned": assigned, "needsOutput": print_statement,
    }
    if print_statement and statement.lineno == statement.end_lineno == candidate.lineno == candidate.end_lineno:
        line = source.splitlines()[statement.lineno - 1].encode("utf-8")
        edit["blank"] = (line[:candidate.col_offset] + b"..." + line[candidate.end_col_offset:]).decode("utf-8")
    return edit


def operator_plan(target, statement):
    if not target.startswith("__") or not target.endswith("__"):
        return None
    operation = target[2:-2]
    augmented = operation.startswith("i")
    name = operation if operation in OPERATOR_NAMES else operation[1:]
    if name not in OPERATOR_NAMES:
        return None
    operator, symbol = OPERATOR_NAMES[name]
    if augmented and isinstance(statement, ast.AugAssign) and isinstance(statement.op, operator):
        return {"line": statement.lineno, "last": statement.end_lineno, "functionName": symbol + "=",
                "inputs": "、".join(map(ast.unparse, [statement.target, statement.value])),
                "assigned": None, "needsOutput": False}
    if augmented or isinstance(statement, ast.AugAssign):
        return None
    expression = statement.value
    if isinstance(expression, ast.BinOp) and isinstance(expression.op, operator):
        return expression, symbol
    if isinstance(expression, ast.Compare) and len(expression.ops) == 1 and isinstance(expression.ops[0], operator):
        return expression, symbol
    return None


def make_edit(name, source):
    tree = ast.parse(source)
    owner, _, target = name.rpartition(".")
    class_name = owner.split(".")[-1]
    # Recognize a locally renamed import of the taught item.
    aliases = {target}
    for node in ast.walk(tree):
        if isinstance(node, ast.ImportFrom):
            aliases.update(item.asname for item in node.names if item.name == target and item.asname)
    class_aliases = {class_name}
    for node in ast.walk(tree):
        if isinstance(node, ast.ImportFrom):
            class_aliases.update(item.asname for item in node.names if item.name == class_name and item.asname)
    instances = set()
    statements = sorted((node for node in ast.walk(tree)
                         if isinstance(node, (ast.Assign, ast.AugAssign, ast.Expr)) and node.col_offset == 0),
                        key=lambda node: node.lineno)
    output = []
    for statement in statements:
        expression = statement.value
        print_statement = (isinstance(statement, ast.Expr) and isinstance(expression, ast.Call)
                           and isinstance(expression.func, ast.Name) and expression.func.id == "print")
        if isinstance(statement, ast.Assign) and len(statement.targets) != 1:
            continue
        operation = operator_plan(target, statement)
        if isinstance(operation, dict):
            return operation
        if operation:
            node, symbol = operation
            edit = expression_plan(statement, node, symbol, print_statement, source)
            parts = (node.left, node.right) if isinstance(node, ast.BinOp) else (node.left, node.comparators[0])
            edit["inputs"] = "、".join(map(ast.unparse, parts))
            return edit
        if target == "__call__" and isinstance(statement, ast.Assign) and isinstance(expression, ast.Call):
            if isinstance(expression.func, ast.Name) and expression.func.id in class_aliases:
                instances.add(ast.unparse(statement.targets[0]))
            elif isinstance(expression.func, ast.Name) and expression.func.id in instances:
                return expression_plan(statement, expression, expression.func.id + "()", False, source)
        candidates = [node for node in ast.walk(expression) if isinstance(node, (ast.Call, ast.Attribute))]
        for candidate in candidates:
            accessor = candidate.func if isinstance(candidate, ast.Call) else candidate
            member = accessor.id if isinstance(accessor, ast.Name) else getattr(accessor, "attr", None)
            if member in aliases:
                if isinstance(candidate, ast.Attribute) and not (print_statement or isinstance(statement, ast.Assign)):
                    continue
                title = ast.unparse(accessor) + ("()" if isinstance(candidate, ast.Call) else "")
                return expression_plan(statement, candidate, title, print_statement, source)
        if print_statement and expression.args:
            output.append((statement, expression.args[-1]))
    if output:
        statement, value = output[-1]
        function_name = ast.unparse(value.func) + "()" if isinstance(value, ast.Call) else ""
        for method, kind in DUNDER_EXPRESSIONS.items():
            if target == method and isinstance(value, kind):
                function_name = ast.unparse(value)
        return expression_plan(statement, value, function_name, True, source)
    return None


def capture_output(source, matplotlib):
    # Input is existing authored lab code, run with disposable practice data.
    if re.search(r"\b(?:subprocess|os\.system|webbrowser|requests|urllib|socket|__import__)\b", source):
        return ""
    if "input(" in source or "https://" in source:
        return ""
    with TemporaryDirectory() as folder, contextlib.chdir(folder):
        stream = io.StringIO()
        try:
            with contextlib.redirect_stdout(stream), warnings.catch_warnings():
                warnings.simplefilter("ignore")
                exec(compile(source, "<authored example>", "exec"), {"__name__": "__main__"})
        except (Exception, SystemExit):
            return ""
        finally:
            if matplotlib:
                matplotlib.close("all")
        output = stream.getvalue().strip()
        if len(output) > 600 or re.search(r"(?:[A-Z]:[\\/]| object at 0x|<memory at 0x|/tmp/)", output):
            return ""
        return output


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--observe", action="store_true", help="capture outputs from the lab's authored examples with your local Python")
    args = parser.parse_args()
    candidates = json.loads(subprocess.check_output(["node", str(CATALOG_SCRIPT), "--practice-plans"], cwd=ROOT))
    recorded = json.loads((ROOT / "dist/dictionary-outputs.json").read_text(encoding="utf-8"))
    target = ROOT / "dist/api-practice-plans.js"
    previous = json.loads(target.read_text(encoding="utf-8").strip()
                          .removeprefix("const apiExamplePlans = ").removesuffix(";")) if target.exists() else {}
    matplotlib = None
    if args.observe:
        os.environ["MPLBACKEND"] = "Agg"
        import matplotlib.pyplot as plt
        matplotlib = plt
    plans = {}
    used = {}
    for row in candidates:
        key, name, source = row["key"], row["name"], row["source"]
        edit = make_edit(name, source)
        if key in plans:
            if used[key] != source:
                raise ValueError(f"Source checksum collision in {name}")
            if plans[key]["edit"] != edit:
                plans[key].setdefault("edits", {})[name] = edit
            continue
        output = recorded.get(key, "")
        if not output and args.observe and not row["fixture"]:
            output = capture_output(source, matplotlib)
        if not output:
            output = previous.get(key, {}).get("output", "")
        if edit or output:
            plans[key] = {"edit": edit, "output": output}
            used[key] = source
    target.write_text("const apiExamplePlans = " + json.dumps(plans, ensure_ascii=False, separators=(",", ":")) + ";\n",
                      encoding="utf-8", newline="\n")
    print(f"{len(plans)} exercise plans, {sum(bool(p['output']) for p in plans.values())} observed outputs")


if __name__ == "__main__":
    main()
