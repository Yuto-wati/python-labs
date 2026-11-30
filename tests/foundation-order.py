"""Check when the actual Python syntax used by the foundations is introduced."""

import ast
import io
import json
import subprocess
import tokenize
from collections import defaultdict
from contextlib import redirect_stdout
from functools import lru_cache
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
INTRO = {
    "comment": "comment", "assignment": "names", "delete": "del-name",
    "add": "add-values", "subtract": "subtract-values", "multiply": "multiply-values",
    "divide": "numbers", "floor-divide": "floor-division", "modulo": "remainder",
    "power": "power", "augmented-assignment": "augmented-assign", "unary-sign": "negative-number",
    "numeric-exponent": "sci-notation", "string": "objects", "triple-quoted-string": "triple-quote",
    "raw-string": "raw-string", "escaped-newline": "escape", "escaped-tab": "escape-tab",
    "escaped-backslash": "escape-backslash",
    "call": "execution", "call-keyword": "print-sep-end", "attribute": "strings",
    "list": "list-item", "tuple": "tuple-make", "one-item-tuple": "tuple-single",
    "subscript": "list-item", "slice": "sequences", "negative-index": "last-item",
    "slice-step": "slice-step", "dict": "mapping", "set": "set-make",
    "set-or-dict-or": "dict-union", "intersection-or-bit-and": "set-ops",
    "unpack-assignment": "unpack-assign", "starred-assignment": "star-unpack",
    "if": "conditions", "if-else": "else-branch", "elif": "elif", "ternary": "choose-value",
    "less-than": "compare-less", "less-or-equal": "compare-at-most", "greater-than": "compare-values",
    "greater-or-equal": "compare-values", "equal": "equal-values", "not-equal": "not-equal",
    "identity": "is-or-equal", "none-test": "test-none", "boolean": "compare-values",
    "none": "test-none", "and": "bool-and", "or": "bool-or", "not": "bool-not",
    "comparison-chain": "compare-chain", "membership": "dict-membership",
    "for": "iteration", "while": "while-loop", "for-else": "loop-else", "while-else": "while-else",
    "break": "break-loop", "continue": "continue-loop", "pass": "reserved-words",
    "def": "functions", "return": "functions", "default-parameter": "function-call",
    "positional-only": "positional-only", "keyword-only": "keyword-only",
    "collect-positional": "args-star", "collect-keyword": "kwargs-star",
    "expand-positional": "call-unpack", "expand-keyword": "call-unpack-keywords",
    "global": "global-statement", "nonlocal": "nonlocal-statement", "lambda": "lambda",
    "function-annotation": "type-hints", "variable-annotation": "dataclass-basic",
    "decorator": "decorator-read", "class": "class-instances", "inheritance": "inheritance",
    "yield": "generator-yield", "yield-from": "yield-from", "async-def": "coroutine-create",
    "await": "async-await-read", "async-for": "async-for",
    "try": "exceptions", "except-as": "except-as", "except-several": "except-several",
    "except-tuple": "except-tuple", "try-else": "try-else", "finally": "finally-block",
    "raise": "raise-error", "reraise": "reraise", "raise-from": "raise-from",
    "assert": "assert-result", "assert-message": "assert-message", "with": "with-protocol",
    "with-several": "with-several", "match": "match-case", "match-wildcard": "match-default",
    "import": "module-basics", "from-import": "from-import", "import-alias": "import-as",
    "from-import-alias": "from-import-as", "list-comprehension": "list-comprehension",
    "dict-comprehension": "comprehensions", "set-comprehension": "set-comprehension",
    "generator-expression": "generator-expression", "comprehension-filter": "filter-comprehension",
    "nested-comprehension": "comprehension-nested",
    "f-string": "text-template", "f-string-format": "fstring-decimals",
    "assignment-expression": "walrus", "ellipsis": "ellipsis-pass", "bytes": "bytes-literal",
    "nested-function": "nested-function", "tuple-subscript": "dict-key-types",
    "multi-axis-subscript": "indexing", "bit-invert": "indexing",
}
NODES = {
    ast.Assign: "assignment", ast.AnnAssign: "variable-annotation", ast.AugAssign: "augmented-assignment",
    ast.NamedExpr: "assignment-expression", ast.Delete: "delete",
    ast.Add: "add", ast.Sub: "subtract", ast.Mult: "multiply", ast.Div: "divide",
    ast.FloorDiv: "floor-divide", ast.Mod: "modulo", ast.Pow: "power",
    ast.UAdd: "unary-sign", ast.USub: "unary-sign", ast.BitOr: "set-or-dict-or",
    ast.BitAnd: "intersection-or-bit-and", ast.BitXor: "bit-xor", ast.Invert: "bit-invert",
    ast.LShift: "left-shift", ast.RShift: "right-shift", ast.MatMult: "matrix-multiply",
    ast.Eq: "equal", ast.NotEq: "not-equal", ast.Lt: "less-than", ast.LtE: "less-or-equal",
    ast.Gt: "greater-than", ast.GtE: "greater-or-equal", ast.In: "membership", ast.NotIn: "membership",
    ast.And: "and", ast.Or: "or", ast.Not: "not", ast.Attribute: "attribute",
    ast.List: "list", ast.Dict: "dict", ast.Set: "set", ast.Slice: "slice", ast.Subscript: "subscript",
    ast.If: "if", ast.IfExp: "ternary", ast.For: "for", ast.While: "while", ast.Break: "break",
    ast.Continue: "continue", ast.Pass: "pass", ast.Global: "global", ast.Nonlocal: "nonlocal",
    ast.Lambda: "lambda", ast.Return: "return", ast.Yield: "yield", ast.YieldFrom: "yield-from",
    ast.Await: "await", ast.AsyncFor: "async-for", ast.AsyncWith: "async-with",
    ast.Try: "try", ast.TryStar: "except-star", ast.With: "with", ast.Match: "match",
    ast.MatchMapping: "match-mapping", ast.MatchSequence: "match-sequence",
    ast.MatchClass: "match-class", ast.MatchOr: "match-or", ast.MatchStar: "match-star",
    ast.ListComp: "list-comprehension", ast.DictComp: "dict-comprehension",
    ast.SetComp: "set-comprehension", ast.GeneratorExp: "generator-expression",
    ast.JoinedStr: "f-string", ast.Import: "import", ast.ImportFrom: "from-import",
    ast.Assert: "assert", ast.Raise: "raise", ast.Call: "call", ast.ClassDef: "class",
    ast.FunctionDef: "def", ast.AsyncFunctionDef: "async-def", ast.TypeAlias: "type-statement",
}
BROKEN = {
    ("checkpoint-basics", "prediction 1"): IndentationError,
    ("checkpoint-basics", "prediction 5"): SyntaxError,
}
PREDICTION_RESULTS = {
    "basics": [("IndentationError", 2), ("NameError", 2), ("TypeError", 2), "2", ("SyntaxError", 2)],
    "numbers": ["-4", "2", "512", "False", "2"],
    "conditions": ["A", "False", "True", "5", "False"],
    "loops": ["[5, 3, 1]", "", "6", "[1, 2]", "0\n7"],
    "strings": ["BCD", "川//海", "002.50", "-1", "'河\\n海'"],
    "collections": [("ValueError", 1), "None [1, 4]", "[[9, 0], [9, 0]]", ("ValueError", 1), "1"],
    "mapping": ["0 9", "[2]", "[13, 14, 23, 24]", "[[6]]", "[2, 3]"],
    "functions": ["[1]\n[1, 2]", ("UnboundLocalError", 3), "7", "[1, 8]", "[8] []"],
    "classes": ["cm m", "False", ("AttributeError", 7), "7", "True"],
    "errors-files": ["A", "3\nB\nC", "BC", "3.0", "欠測"],
}


def unpacking(target, found):
    if isinstance(target, (ast.Tuple, ast.List)):
        found.add("unpack-assignment")
        if any(isinstance(item, ast.Starred) for item in target.elts):
            found.add("starred-assignment")


@lru_cache(maxsize=None)
def features(source):
    tree = ast.parse(source)
    found = set()
    # Context marks where the same token has a different grammar role.
    unpack_targets = [target for node in ast.walk(tree) for target in (
        node.targets if isinstance(node, ast.Assign) else [node.target] if isinstance(node, (ast.For, ast.AsyncFor, ast.comprehension)) else []
    )]
    unpack_nodes = {item for target in unpack_targets if isinstance(target, (ast.Tuple, ast.List)) for item in ast.walk(target)}
    annotations = {item for node in ast.walk(tree) for annotation in (
        node.annotation if isinstance(node, (ast.arg, ast.AnnAssign)) else node.returns if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) else None,
    ) if annotation is not None for item in ast.walk(annotation)}
    for target in unpack_targets:
        unpacking(target, found)

    class NestedFunctions(ast.NodeVisitor):
        depth = 0

        def visit_FunctionDef(self, node):
            if self.depth:
                found.add("nested-function")
            self.depth += 1
            self.generic_visit(node)
            self.depth -= 1

        visit_AsyncFunctionDef = visit_FunctionDef

    NestedFunctions().visit(tree)
    for node in ast.walk(tree):
        item = NODES.get(type(node))
        if item and not (node in unpack_nodes and isinstance(node, ast.List)) and not (
            node in annotations and isinstance(node, (ast.List, ast.Subscript, ast.BitOr))
        ):
            found.add(item)
        if isinstance(node, ast.Constant):
            literal = {str: "string", bytes: "bytes", bool: "boolean", type(None): "none", type(Ellipsis): "ellipsis"}
            if type(node.value) in literal:
                found.add(literal[type(node.value)])
        elif isinstance(node, ast.Tuple) and node not in unpack_nodes and node not in annotations:
            found.add("one-item-tuple" if len(node.elts) == 1 else "tuple")
        elif isinstance(node, ast.Compare):
            if len(node.ops) > 1:
                found.add("comparison-chain")
            if any(isinstance(op, (ast.Is, ast.IsNot)) for op in node.ops):
                found.add("none-test" if any(isinstance(part, ast.Constant) and part.value is None
                    for part in [node.left, *node.comparators]) else "identity")
        elif isinstance(node, ast.If) and node.orelse:
            found.add("elif" if isinstance(node.orelse[0], ast.If) and node.orelse[0].col_offset == node.col_offset else "if-else")
        elif isinstance(node, (ast.For, ast.While)) and node.orelse:
            found.add("for-else" if isinstance(node, ast.For) else "while-else")
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)):
            args = node.args
            for present, feature in [
                (args.defaults or any(args.kw_defaults), "default-parameter"),
                (args.posonlyargs, "positional-only"), (args.kwonlyargs and not args.vararg, "keyword-only"),
                (args.vararg, "collect-positional"), (args.kwarg, "collect-keyword"),
                (getattr(node, "decorator_list", []), "decorator"),
                (getattr(node, "returns", None) or any(arg.annotation for arg in [*args.args, *args.posonlyargs, *args.kwonlyargs]), "function-annotation"),
            ]:
                if present: found.add(feature)
        elif isinstance(node, ast.Call):
            if any(keyword.arg for keyword in node.keywords): found.add("call-keyword")
            if any(keyword.arg is None for keyword in node.keywords): found.add("expand-keyword")
            if any(isinstance(arg, ast.Starred) for arg in node.args): found.add("expand-positional")
        elif isinstance(node, ast.ClassDef):
            if node.bases: found.add("inheritance")
            if node.decorator_list: found.add("decorator")
        elif isinstance(node, ast.Subscript):
            if isinstance(node.slice, ast.UnaryOp) and isinstance(node.slice.op, ast.USub): found.add("negative-index")
            if isinstance(node.slice, ast.Tuple) and node not in annotations:
                is_multiaxis = any(isinstance(axis, ast.Slice) or (isinstance(axis, ast.Constant) and axis.value is Ellipsis)
                                   for axis in node.slice.elts)
                found.add("multi-axis-subscript" if is_multiaxis else "tuple-subscript")
        elif isinstance(node, ast.Slice) and node.step:
            found.add("slice-step")
        elif isinstance(node, (ast.Import, ast.ImportFrom)) and any(name.asname for name in node.names):
            found.add("import-alias" if isinstance(node, ast.Import) else "from-import-alias")
        elif isinstance(node, ast.ImportFrom):
            if node.level: found.add("relative-import")
            if any(name.name == "*" for name in node.names): found.add("star-import")
        elif isinstance(node, ast.With) and len(node.items) > 1:
            found.add("with-several")
        elif isinstance(node, ast.match_case):
            if node.guard: found.add("match-guard")
            if isinstance(node.pattern, ast.MatchAs) and node.pattern.name is None and node.pattern.pattern is None:
                found.add("match-wildcard")
        elif isinstance(node, ast.Try):
            if len(node.handlers) > 1: found.add("except-several")
            if node.orelse: found.add("try-else")
            if node.finalbody: found.add("finally")
        elif isinstance(node, ast.ExceptHandler):
            if node.name: found.add("except-as")
            if isinstance(node.type, ast.Tuple): found.add("except-tuple")
            if node.type is None: found.add("bare-except")
        elif isinstance(node, ast.Raise):
            if node.exc is None: found.add("reraise")
            if node.cause is not None: found.add("raise-from")
        elif isinstance(node, ast.Assert) and node.msg is not None:
            found.add("assert-message")
        elif isinstance(node, ast.FormattedValue) and node.format_spec is not None:
            found.add("f-string-format")
        elif isinstance(node, (ast.ListComp, ast.DictComp, ast.SetComp, ast.GeneratorExp)):
            if len(node.generators) > 1: found.add("nested-comprehension")
            if any(gen.ifs for gen in node.generators): found.add("comprehension-filter")
    for token in tokenize.generate_tokens(io.StringIO(source).readline):
        kind, text = token.type, token.string
        if kind == tokenize.COMMENT: found.add("comment")
        if kind == tokenize.NUMBER and "e" in text.lower() and not text.lower().startswith(("0x", "0b", "0o")):
            found.add("numeric-exponent")
        if kind == tokenize.STRING:
            prefix = text.split('"', 1)[0].split("'", 1)[0].lower()
            if "r" in prefix: found.add("raw-string")
            if text[len(prefix):].startswith(("'''", '"""')): found.add("triple-quoted-string")
            if "r" not in prefix and "b" not in prefix:
                for marker, feature in [("\\n", "escaped-newline"), ("\\t", "escaped-tab"), ("\\\\", "escaped-backslash")]:
                    if marker in text: found.add(feature)
    return frozenset(found)


def verify_prediction(source, expected, workdir):
    def open_local(name, *args, **kwargs):
        return (workdir / name).open(*args, **kwargs)

    stdout = io.StringIO()
    with redirect_stdout(stdout):
        try:
            exec(compile(source, "<prediction>", "exec"), {"open": open_local})
        except Exception as error:
            if isinstance(error, SyntaxError):
                line = error.lineno
            else:
                trace = error.__traceback__
                while trace.tb_next:
                    trace = trace.tb_next
                line = trace.tb_lineno
            actual = type(error).__name__, line
            assert not stdout.getvalue(), (source, stdout.getvalue())
        else:
            actual = stdout.getvalue().rstrip("\n")
    assert actual == expected, (source, actual, expected)


def audit():
    data = json.loads(subprocess.check_output(["node", "tools/lesson-catalog.cjs", "--foundation-audit"], cwd=ROOT))
    lessons = {row["id"][13:]: row for row in data["base"] if isinstance(row["id"], str) and row["id"].startswith("fundamentals-")}
    order = [name[13:] for name in data["studyOrder"] if isinstance(name, str) and name.startswith("fundamentals-")]
    assert len(order) == len(set(order)) and set(order) == set(lessons), set(order) ^ set(lessons)
    position = {name: index for index, name in enumerate(order)}
    assert not (set(INTRO.values()) - position.keys())
    assert set(data["questions"]) == {"fundamentals-checkpoint-" + topic for topic in PREDICTION_RESULTS}
    assert set(data["checklistApis"]).issubset(label for _, rows in data["checklist"] for label, *_ in rows)
    api_ids = {row["id"] for row in data["api"]}
    referenced_apis = set(data["checkpointApis"]) | {name for group in data["checklistApis"].values() for name in group}
    assert not ({"api:" + name for name in referenced_apis} - api_ids), {"api:" + name for name in referenced_apis} - api_ids
    for _, rows in data["checklist"]:
        for label, topic, *references in rows:
            assert references and set(references) <= position.keys(), (label, references)
            assert topic in PREDICTION_RESULTS, (label, topic)
    inversions = set()
    uncovered_foundations = defaultdict(set)
    uncovered_later = defaultdict(set)
    bad = []

    def check(source, lesson, mode, is_foundations):
        if not source.strip():
            return
        try:
            observed = features(source)
        except (SyntaxError, tokenize.TokenError) as error:
            if is_foundations and not isinstance(error, BROKEN.get((lesson, mode), ())):
                bad.append((lesson, mode, str(error)))
            return
        if (lesson, mode) in BROKEN:
            bad.append((lesson, mode, "expected broken syntax"))
        for feature in observed:
            source_lesson = INTRO.get(feature)
            if not source_lesson:
                uncovered = uncovered_foundations if is_foundations else uncovered_later
                uncovered[feature].add(lesson)
            elif is_foundations and position[source_lesson] > position[lesson]:
                inversions.add((lesson, feature, source_lesson))
    for name in order:
        row = lessons[name]
        for mode, slot in [("example", 8), ("starter", 9), ("solution", 10)]:
            check(row["data"][slot], name, mode, True)
        questions = data["questions"].get("fundamentals-" + name)
        if questions is None:
            continue
        assert 5 <= len(questions) <= 8, name
        assert not row["data"][8] and features(row["data"][9]) == {"comment"} and row["data"][10].strip(), name
        with TemporaryDirectory() as workdir:
            for index, (question, expected) in enumerate(zip(questions, PREDICTION_RESULTS[name.removeprefix("checkpoint-")], strict=True), 1):
                source, answer, second, third, reason, reference = question
                assert len({answer, second, third}) == 3 and reason, (name, index)
                if position[reference] >= position[name]:
                    inversions.add((name, "prediction review", reference))
                check(source, name, f"prediction {index}", True)
                verify_prediction(source, expected, Path(workdir))
    foundation_ids = {"fundamentals-" + name for name in order}
    study_position = {name: index for index, name in enumerate(data["studyOrder"])}
    late_introductions = defaultdict(set)
    for row in data["base"]:
        if row["id"] in foundation_ids:
            continue
        for slot in (8, 9, 10):
            code = row["data"][slot]
            check(code, str(row["id"]), "later", False)
            if row["id"] not in study_position:
                continue
            try:
                observed = features(code)
            except (SyntaxError, tokenize.TokenError):
                continue
            for feature in observed:
                intro = "fundamentals-" + INTRO.get(feature, "")
                if intro in study_position and study_position[intro] > study_position[row["id"]]:
                    late_introductions[feature].add(str(row["id"]))
    for lesson, feature, source in sorted(inversions, key=lambda row: (position[row[0]], row[1])):
        print(f"{lesson}: {feature} → {source}")
    for lesson, mode, error in bad:
        print(f"{lesson} ({mode}): {error}")
    for location, coverage in [("Foundations", uncovered_foundations), ("Later course", uncovered_later)]:
        for feature, names in sorted(coverage.items()):
            print(f"{location}, unmapped {feature}: {len(names)} lesson(s), example {sorted(names)[0]}")
    for feature, names in sorted(late_introductions.items()):
        print(f"Later course, before introduction {feature}: {len(names)} lesson(s), example {sorted(names)[0]} → {INTRO[feature]}")
    print(f"{len(order)} foundation lessons, {len(inversions)} prerequisite inversions, {len(bad)} unexpected parse errors, "
          f"{sum(map(len, data['questions'].values()))} verified predictions")
    return bool(inversions or bad or uncovered_foundations)


if __name__ == "__main__":
    raise SystemExit(audit())
