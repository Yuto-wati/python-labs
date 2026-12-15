"""Extract introductory concepts from the Python that learners see in Python Lab."""

import ast
import builtins
import json
import subprocess
import sys
import tokenize
from collections import Counter
from io import StringIO
from pathlib import Path
from typing import NamedTuple


ROOT = Path(__file__).resolve().parents[1]
CODE_MODES = ("example", "starter", "solution")

SYNTAX = {
    ast.Assign: "assign", ast.AnnAssign: "annotation", ast.AugAssign: "update",
    ast.NamedExpr: "named-expression", ast.Expr: None, ast.Attribute: "dot",
    ast.List: "list", ast.Tuple: "tuple", ast.Dict: "dict", ast.Set: "set",
    ast.ListComp: "list-comprehension", ast.DictComp: "dict-comprehension",
    ast.SetComp: "set-comprehension", ast.GeneratorExp: "generator-expression",
    ast.JoinedStr: "f-string", ast.Subscript: "subscript", ast.Slice: "slice",
    ast.If: "if", ast.IfExp: "conditional-expression", ast.For: "for", ast.While: "while",
    ast.Continue: "continue", ast.Break: "break", ast.Pass: "pass", ast.Match: "match",
    ast.FunctionDef: "def", ast.AsyncFunctionDef: "async", ast.Lambda: "lambda",
    ast.ClassDef: "class", ast.Return: "return", ast.Yield: "yield", ast.YieldFrom: "yield-from",
    ast.Import: "import", ast.ImportFrom: "from-import", ast.Call: "call",
    ast.With: "with", ast.AsyncWith: "async", ast.AsyncFor: "async", ast.Await: "async",
    ast.Try: "try", ast.TryStar: "try", ast.ExceptHandler: "except", ast.Raise: "raise",
    ast.Assert: "assert", ast.Delete: "del", ast.Global: "global", ast.Nonlocal: "nonlocal",
    ast.Starred: "unpack-fields",
}

OPERATORS = {
    ast.Add: "add", ast.Sub: "subtract", ast.Mult: "multiply", ast.Div: "divide",
    ast.FloorDiv: "floor-divide", ast.Mod: "remainder", ast.Pow: "power", ast.MatMult: "matrix-product",
    ast.BitAnd: "bit-and", ast.BitOr: "bit-or", ast.BitXor: "bit-xor", ast.Invert: "invert",
    ast.LShift: "left-shift", ast.RShift: "right-shift",
    ast.UAdd: "positive", ast.USub: "negative", ast.Not: "not", ast.And: "and", ast.Or: "or",
    ast.Eq: "equal", ast.NotEq: "not-equal", ast.Lt: "less", ast.LtE: "less-equal",
    ast.Gt: "greater", ast.GtE: "greater-equal", ast.In: "in", ast.NotIn: "not-in",
    ast.Is: "is", ast.IsNot: "is-not",
}

LITERALS = {str: "str", int: "int", float: "float", complex: "complex", bool: "bool",
            bytes: "bytes", type(None): "none", type(Ellipsis): "ellipsis"}

CLASS_ALIASES = {"matplotlib.pyplot.Axes": "matplotlib.axes.Axes",
                 "matplotlib.pyplot.Figure": "matplotlib.figure.Figure"}
BUILTIN_NAMES = {name for name in vars(builtins) if not name.startswith("_")} | {"__import__"}
TYPED_RETURNS = {
    "pathlib.Path": "pathlib.Path", "pathlib.PurePath": "pathlib.PurePath",
    "tempfile.TemporaryDirectory": "tempfile.TemporaryDirectory", "io.StringIO": "io.StringIO",
    "io.BytesIO": "io.BytesIO", "builtins.open": "io.IOBase", "pathlib.Path.open": "io.IOBase",
    "pathlib.Path.cwd": "pathlib.Path", "pathlib.Path.home": "pathlib.Path",
    "pathlib.Path.resolve": "pathlib.Path", "pathlib.Path.joinpath": "pathlib.Path",
    "pathlib.Path.with_name": "pathlib.Path", "pathlib.Path.with_suffix": "pathlib.Path",
    "pathlib.Path.read_text": "builtins.str", "pathlib.Path.read_bytes": "builtins.bytes",
    "builtins.str.split": "builtins.list", "builtins.str.rsplit": "builtins.list",
    "builtins.dict.copy": "builtins.dict", "builtins.list.copy": "builtins.list",
    "json.dumps": "builtins.str", "builtins.str": "builtins.str", "builtins.list": "builtins.list",
    "builtins.dict": "builtins.dict", "builtins.set": "builtins.set", "builtins.tuple": "builtins.tuple",
    "builtins.sorted": "builtins.list", "builtins.bytearray": "builtins.bytearray",
    "csv.DictWriter": "csv.DictWriter", "csv.DictReader": "csv.DictReader",
    "csv.reader": "csv.csvreader", "csv.writer": "csv.csvwriter",
    "csv.Sniffer": "csv.Sniffer", "contextlib.ExitStack": "contextlib.ExitStack",
    "contextlib.nullcontext": "contextlib.nullcontext", "numpy.dtype": "numpy.dtype",
    "numpy.random.default_rng": "numpy.random.Generator", "numpy.random.Generator": "numpy.random.Generator",
    "numpy.random.RandomState": "numpy.random.RandomState", "numpy.memmap": "numpy.memmap",
    "numpy.finfo": "numpy.finfo", "numpy.iinfo": "numpy.iinfo",
    "numpy.broadcast": "numpy.broadcast", "numpy.nditer": "numpy.nditer",
    "numpy.ma.array": "numpy.ma.MaskedArray", "numpy.ma.masked_invalid": "numpy.ma.MaskedArray",
    "numpy.ndarray.T": "numpy.ndarray", "numpy.ndarray.dtype": "numpy.dtype",
    "numpy.ma.MaskedArray.mask": "numpy.ndarray", "numpy.ma.MaskedArray.data": "numpy.ndarray",
    "matplotlib.pyplot.figure": "matplotlib.figure.Figure", "matplotlib.pyplot.gca": "matplotlib.axes.Axes",
    "matplotlib.pyplot.subplots": ("matplotlib.figure.Figure", "matplotlib.axes.Axes"),
    "matplotlib.figure.Figure.subplots": "matplotlib.axes.Axes",
    "matplotlib.figure.Figure.colorbar": "matplotlib.colorbar.Colorbar",
    "matplotlib.pyplot.colorbar": "matplotlib.colorbar.Colorbar",
    "matplotlib.backends.backend_agg.FigureCanvasAgg": "matplotlib.backends.backend_agg.FigureCanvasAgg",
    "matplotlib.figure.Figure.canvas": "matplotlib.backends.backend_agg.FigureCanvasAgg",
    "matplotlib.axes.Axes.twinx": "matplotlib.axes.Axes",
    "matplotlib.axes.Axes.xaxis": "matplotlib.axis.XAxis", "matplotlib.axes.Axes.yaxis": "matplotlib.axis.YAxis",
    "matplotlib.colorbar.Colorbar.ax": "matplotlib.axes.Axes", "sys.path": "builtins.list",
    "sys.modules": "builtins.dict", "PIL.Image.open": "PIL.Image.Image",
    "imageio.v2.get_writer": "imageio.Writer", "imageio.get_writer": "imageio.Writer",
    "imageio.v2.get_reader": "imageio.Reader", "imageio.get_reader": "imageio.Reader",
    "netCDF4.Dataset": "netCDF4.Dataset",
}

ARRAY_OUTPUTS = {
    "arange", "array", "asarray", "asanyarray", "concatenate", "cumsum", "diff", "empty",
    "empty_like", "expand_dims", "frombuffer", "fromfile", "full", "full_like", "geomspace",
    "gradient", "isfinite", "linspace", "loadtxt", "ones", "ones_like", "reshape", "stack",
    "transpose", "zeros", "zeros_like",
}


class Symbol(NamedTuple):
    qualified: str
    instance: bool = False


def symbol(name):
    return Symbol(name, True)


class LessonReader(ast.NodeVisitor):
    def __init__(self, predefined=None, definitions=None, classes=None):
        self.scopes = [dict(predefined or {})]
        self.definitions = dict(definitions or {})
        self.features = {}
        self.modules = set()
        self.members = {}
        self.classes = dict(classes or {})
        self.calls = {}
        self.passed = set()

    def member(self, node, expression, receiver, owner, name, usage):
        self.members.setdefault((expression, receiver, owner, name, usage), node.lineno)

    def record_attribute(self, node):
        value = self.value_info(node.value)
        receiver = ast.unparse(node.value)
        owner = (value.qualified if isinstance(value, Symbol) else
                 "builtins.tuple" if isinstance(value, tuple) else "")
        name = owner + "." + node.attr if owner else node.attr
        call = self.calls.get(node)
        usage = ("call" if call else "pass" if node in self.passed else
                 "write" if isinstance(node.ctx, ast.Store) else
                 "delete" if isinstance(node.ctx, ast.Del) else "read")
        if owner in self.modules:
            usage = "module-" + usage
        self.member(node, ast.unparse(call or node), receiver, owner, name, usage)

    def add(self, key, node):
        if key:
            self.features[key] = min(self.features.get(key, node.lineno), node.lineno)

    def syntax(self, key, node):
        self.add("syntax:" + key, node)

    def visit(self, node):
        construct = SYNTAX.get(type(node))
        if construct:
            self.syntax(construct, node)
        return super().visit(node)

    def lookup(self, name):
        for scope in reversed(self.scopes):
            if name in scope:
                return scope[name]
        if name in BUILTIN_NAMES:
            return Symbol("builtins." + name)
        return None

    def resolve(self, expression):
        if isinstance(expression, ast.Name):
            return self.lookup(expression.id)
        if isinstance(expression, ast.Attribute):
            owner = self.value_info(expression.value)
            if isinstance(owner, Symbol):
                return Symbol(CLASS_ALIASES.get(owner.qualified, owner.qualified) + "." + expression.attr)
        if isinstance(expression, ast.Call):
            caller = self.resolve(expression.func)
            if isinstance(caller, Symbol):
                name = caller.qualified
                if name.startswith("local.") and name in self.classes:
                    return symbol(name)
                result = TYPED_RETURNS.get(name)
                if name == "matplotlib.pyplot.subplots":
                    dimensions = [*expression.args[:2], *(item.value for item in expression.keywords if item.arg in {"nrows", "ncols"})]
                    if any(not isinstance(size, ast.Constant) or size.value != 1 for size in dimensions):
                        return (symbol("matplotlib.figure.Figure"), symbol("numpy.ndarray"))
                if isinstance(result, tuple):
                    return tuple(map(symbol, result))
                if result:
                    return symbol(result)
                if name.startswith("numpy.") and name.split(".")[-1] in ARRAY_OUTPUTS:
                    return symbol("numpy.ndarray")
                if name.startswith("numpy.polynomial.") and not caller.instance and name.rsplit(".", 1)[-1][:1].isupper():
                    return symbol(name)
                if not caller.instance and name.startswith(("matplotlib.colors.", "matplotlib.ticker.", "builtins.")) and name.rsplit(".", 1)[-1][:1].isupper():
                    return symbol(name)
        if isinstance(expression, ast.Constant):
            if expression.value is Ellipsis or expression.value is None:
                return None
            name = LITERALS.get(type(expression.value))
            return symbol("builtins." + name) if name else None
        if isinstance(expression, ast.JoinedStr):
            return symbol("builtins.str")
        if isinstance(expression, (ast.List, ast.ListComp, ast.Dict, ast.DictComp, ast.Set, ast.SetComp)):
            return symbol("builtins." + (SYNTAX[type(expression)].split("-")[0]))
        if isinstance(expression, ast.Tuple):
            return tuple(self.resolve(value) for value in expression.elts)
        if isinstance(expression, ast.Subscript):
            owner = self.resolve(expression.value)
            if isinstance(owner, Symbol) and owner.qualified in {"numpy.ndarray", "numpy.memmap", "numpy.ma.MaskedArray"}:
                return owner
            if owner == symbol("builtins.str"):
                return owner
        if isinstance(expression, ast.BinOp):
            left = self.resolve(expression.left)
            if left in {symbol("pathlib.Path"), symbol("pathlib.PurePath"), symbol("builtins.str"), symbol("numpy.ndarray")}:
                return left
        return None

    def value_info(self, expression):
        source = self.resolve(expression)
        if isinstance(expression, ast.Attribute) and isinstance(source, Symbol):
            result = TYPED_RETURNS.get(source.qualified)
            if isinstance(result, str):
                return symbol(result)
        return source

    def bind(self, target, info):
        if isinstance(target, ast.Name):
            self.scopes[-1][target.id] = info
        if isinstance(target, (ast.Tuple, ast.List)):
            for i, item in enumerate(target.elts):
                child = info[i] if isinstance(info, tuple) and not isinstance(info, Symbol) and i < len(info) else None
                self.bind(item, child)

    def visit_Assign(self, node):
        self.visit(node.value)
        for target in node.targets:
            if isinstance(target, (ast.Tuple, ast.List)):
                self.syntax("unpack-target", target)
            self.visit(target)
            self.bind(target, self.value_info(node.value))

    def visit_AnnAssign(self, node):
        self.visit(node.annotation)
        if node.value:
            self.syntax("assign", node)
            self.visit(node.value)
        self.visit(node.target)
        self.bind(node.target, self.value_info(node.value))

    def visit_Import(self, node):
        for item in node.names:
            parts = item.name.split(".")
            self.modules.update(".".join(parts[:i]) for i in range(1, len(parts) + 1))
            self.add("library:" + item.name, node)
            if item.asname:
                self.syntax("alias", node)
            bound = item.asname or parts[0]
            self.scopes[-1][bound] = Symbol(item.name if item.asname else bound)
            self.member(node, "import " + item.name + (" as " + item.asname if item.asname else ""),
                        bound, item.name, item.name, "import")

    def visit_ImportFrom(self, node):
        module = "." * node.level + (node.module or "")
        self.modules.add(module)
        self.add("library:" + module, node)
        for item in node.names:
            if item.asname:
                self.syntax("alias", node)
            if item.name == "*":
                self.syntax("star-import", node)
                self.member(node, f"from {module} import *", "", module, module, "star-import")
                continue
            name = module + ("" if module.endswith(".") else ".") + item.name
            self.scopes[-1][item.asname or item.name] = Symbol(name)
            self.add("api:" + name, node)
            spelling = item.name + (" as " + item.asname if item.asname else "")
            self.member(node, f"from {module} import {spelling}", item.asname or item.name,
                        module, name, "from-import")

    def visit_Name(self, node):
        if isinstance(node.ctx, ast.Load):
            target = self.lookup(node.id)
            if isinstance(target, Symbol) and not target.instance and target.qualified not in self.modules and not target.qualified.startswith("local."):
                self.add("api:" + target.qualified, node)
            elif node.id in {"__name__", "__file__", "NotImplemented", "TYPE_CHECKING"}:
                self.add("special:" + node.id, node)

    def visit_Attribute(self, node):
        self.record_attribute(node)
        target = self.resolve(node)
        owner = self.resolve(node.value)
        if (isinstance(node.ctx, ast.Load) and isinstance(target, Symbol)
                and target.qualified not in self.modules and not target.qualified.startswith("local.")):
            self.add("api:" + target.qualified, node)
        elif isinstance(node.ctx, ast.Load) and not isinstance(owner, Symbol) and node not in self.calls:
            self.add("attribute:" + node.attr, node)
        self.visit(node.value)

    def visit_Call(self, node):
        target = self.resolve(node.func)
        if isinstance(node.func, ast.Attribute) and (not isinstance(target, Symbol) or target.qualified.startswith("local.")):
            self.add("method:" + node.func.attr, node)
        self.calls[node.func] = node
        self.passed.update(node.args)
        self.passed.update(item.value for item in node.keywords)
        self.visit(node.func)
        if isinstance(node.func, ast.Name) and isinstance(target, Symbol) and not target.instance:
            owner = target.qualified.rpartition(".")[0]
            if target.qualified in self.classes or any(
                    target.qualified.startswith(module + ".") for module in self.modules):
                self.member(node, ast.unparse(node), node.func.id, owner, target.qualified, "direct-call")
        if isinstance(node.func, ast.Name) and node.func.id in self.definitions and not isinstance(target, Symbol):
            self.add("local:" + self.definitions[node.func.id], node)
        for child in node.args:
            self.visit(child)
        for item in node.keywords:
            self.syntax("keyword-argument" if item.arg else "unpack-keywords", item)
            self.visit(item.value)

    def visit_Constant(self, node):
        if literal := LITERALS.get(type(node.value)):
            self.syntax(literal, node)

    def visit_BinOp(self, node):
        operator = OPERATORS[type(node.op)]
        if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Div):
            value = self.value_info(node.left)
            if value in {symbol("pathlib.Path"), symbol("pathlib.PurePath")}:
                operator = "path-join"
        self.syntax(operator, node)
        self.generic_visit(node)

    visit_UnaryOp = visit_BinOp
    visit_BoolOp = visit_BinOp
    visit_AugAssign = visit_BinOp

    def visit_Compare(self, node):
        for op in node.ops:
            self.syntax(OPERATORS[type(op)], node)
        self.generic_visit(node)

    def visit_Dict(self, node):
        if None in node.keys:
            self.syntax("unpack-keywords", node)
        self.generic_visit(node)

    def visit_Subscript(self, node):
        if isinstance(node.slice, ast.Tuple):
            self.syntax("multiple-axes", node)
        if isinstance(node.slice, ast.Compare) or (
            isinstance(node.slice, ast.Name) and node.slice.id in {"wet", "valid", "mask", "finite", "valid_mask", "wet_mask"}
        ):
            self.syntax("boolean-index", node)
        self.generic_visit(node)

    def visit_For(self, node):
        if isinstance(node.target, (ast.Tuple, ast.List)):
            self.syntax("unpack-target", node)
        self.generic_visit(node)

    def visit_With(self, node):
        for item in node.items:
            self.visit(item.context_expr)
            if item.optional_vars:
                self.syntax("with-as", item.optional_vars)
                self.bind(item.optional_vars, self.resolve(item.context_expr))
            owner = self.resolve(item.context_expr)
            if owner == symbol("contextlib.ExitStack"):
                text = "with " + ast.unparse(item.context_expr)
                if item.optional_vars:
                    text += " as " + ast.unparse(item.optional_vars)
                self.member(node, text + ":", ast.unparse(item.optional_vars or item.context_expr),
                            owner.qualified, owner.qualified, "exit-stack-with")
        for item in node.body:
            self.visit(item)

    def visit_ClassDef(self, node):
        owner = "local." + node.name
        self.classes[owner] = node
        for expression in [*node.bases, *node.decorator_list]:
            self.visit(expression)
        self.scopes.append({})
        for statement in node.body:
            if isinstance(statement, (ast.FunctionDef, ast.AsyncFunctionDef)):
                self.read_function(statement, owner)
            else:
                self.visit(statement)
        self.scopes.pop()
        self.scopes[-1][node.name] = Symbol(owner)

    def visit_FunctionDef(self, node):
        self.read_function(node)

    def read_function(self, node, owner=None):
        if owner:
            self.syntax("def", node)
            args = ast.unparse(node.args)
            self.member(node, f"def {node.name}({args}):", owner.removeprefix("local."),
                        owner, owner + "." + node.name, "definition")
        self.syntax("indent", node)
        fields = [item.arg for item in [*node.args.posonlyargs, *node.args.args, *node.args.kwonlyargs]]
        if node.args.vararg:
            fields.append("*" + node.args.vararg.arg)
        if node.args.kwarg:
            fields.append("**" + node.args.kwarg.arg)
        self.definitions[node.name] = node.name + "(" + ", ".join(fields) + ")"
        if fields:
            self.syntax("parameters", node)
        if node.args.defaults or any(node.args.kw_defaults):
            self.syntax("default-parameter", node)
        if node.args.kwonlyargs or node.args.posonlyargs or node.args.vararg or node.args.kwarg:
            self.syntax("parameter-kinds", node)
        if node.returns or any(arg.annotation for arg in [*node.args.posonlyargs, *node.args.args, *node.args.kwonlyargs]):
            self.syntax("annotation", node)
        if node.decorator_list:
            self.syntax("decorator", node)
        self.scopes[-1][node.name] = None
        annotations = [arg.annotation for arg in [*node.args.posonlyargs, *node.args.args, *node.args.kwonlyargs] if arg.annotation]
        for expression in [*node.args.defaults, *filter(None, node.args.kw_defaults), *node.decorator_list, *annotations]:
            self.visit(expression)
        self.scopes.append({field.lstrip("*"): None for field in fields})
        positional = [*node.args.posonlyargs, *node.args.args]
        if owner and positional:
            if positional[0].arg == "self":
                self.scopes[-1]["self"] = symbol(owner)
            elif positional[0].arg == "cls":
                self.scopes[-1]["cls"] = Symbol(owner)
        if node.returns:
            self.visit(node.returns)
        for statement in node.body:
            self.visit(statement)
        self.scopes.pop()

    visit_AsyncFunctionDef = visit_FunctionDef

    def finish(self, code):
        self.visit(ast.parse(code))
        for token in tokenize.generate_tokens(StringIO(code).readline):
            if token.type == tokenize.COMMENT:
                self.features.setdefault("syntax:comment", token.start[0])
            if token.type == tokenize.NAME and token.string in {"elif", "else", "finally"}:
                concept = "syntax:" + token.string
                self.features.setdefault(concept, token.start[0])
            if token.type == tokenize.INDENT:
                self.features.setdefault("syntax:indent", token.start[0])
        for key, line in list(self.features.items()):
            if key.startswith("api:"):
                name = key[4:]
                # A lesson may use a package preloaded by the practice setup.
                imported = [module for module in self.modules if name.startswith(module + ".")]
                if imported and not any("library:" + module in self.features for module in imported):
                    self.features["library:" + max(imported, key=len)] = line
        return self.features


def collect_features(lesson):
    fixture = lesson.get("fixture") or ""
    setup = LessonReader()
    if fixture:
        setup.finish(fixture)
    featured = {}
    members = {}
    for mode, code in enumerate(lesson["data"][8:11]):
        if not code.strip():
            continue
        reader = LessonReader(setup.scopes[0], setup.definitions, setup.classes)
        reader.modules.update(setup.modules)
        features = reader.finish(code)
        for key, line in sorted(features.items(), key=lambda item: item[1]):
            featured.setdefault(key, mode * 10_000 + line)
        for row, line in sorted(reader.members.items(), key=lambda item: item[1]):
            members.setdefault(row, mode * 10_000 + line)
    return featured, members


def main():
    catalog = json.loads(subprocess.check_output(["node", str(ROOT / "tools/lesson-catalog.cjs")], cwd=ROOT))
    type_examples = json.loads(subprocess.check_output(
        ["node", str(ROOT / "tools/lesson-catalog.cjs"), "--type-examples"], cwd=ROOT))
    lessons, counts = {}, Counter()
    terms = {}
    members, examples, member_terms = {}, {}, {}

    def encode(features):
        return [[terms.setdefault(key, len(terms)), spot] for key, spot in features.items()]

    def encode_members(rows):
        return [[member_terms.setdefault(key, len(member_terms)), spot] for key, spot in rows.items()]

    for lesson in catalog["base"] + catalog["api"]:
        try:
            features, references = collect_features(lesson)
        except SyntaxError as error:
            raise ValueError(f"Invalid Python in {lesson['id']}: {error}") from error
        if features:
            lessons[str(lesson["id"])] = encode(features)
            counts.update(features.keys())
        if references:
            members[str(lesson["id"])] = encode_members(references)
    for name, code in type_examples:
        reader = LessonReader()
        reader.finish(code)
        if reader.members:
            examples[name] = encode_members(dict(sorted(reader.members.items(), key=lambda item: item[1])))
    data = {"lessons": lessons, "terms": list(terms)}
    destination = ROOT / "dist/lesson-prerequisites.json"
    destination.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    member_data = {"lessons": members, "examples": examples, "terms": list(member_terms)}
    member_path = ROOT / "dist/lesson-members.json"
    member_path.write_text(json.dumps(member_data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{len(lessons)} lessons with distinct sources, {len(terms)} concepts, {destination.stat().st_size} bytes")
    print(f"{len(members)} lesson inventories and {len(examples)} type-example inventories, "
          f"{len(member_terms)} distinct member references, {member_path.stat().st_size} bytes")
    if "--inventory" in sys.argv:
        for key, count in counts.most_common():
            print(f"{count:4} {key}")


if __name__ == "__main__":
    main()
