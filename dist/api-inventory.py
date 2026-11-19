import ast
import importlib
import inspect
import json
import pkgutil
import sys
import types
import warnings


def callable_kind(value):
    if inspect.isclass(value):
        return "class"
    if isinstance(value, (staticmethod, classmethod)) or inspect.isroutine(value):
        return "function"
    if callable(value):
        return "callable"
    return None


def inspect_class(cls, name, rows, chain=()):
    if any(cls is parent for parent in chain):
        return
    chain = (*chain, cls)
    for label in dir(cls):
        try:
            value = inspect.getattr_static(cls, label)
        except AttributeError:
            continue
        kind = callable_kind(value)
        member = f"{name}.{label}"
        if kind == "class":
            rows[member] = kind
            inspect_class(value, member, rows, chain)
        elif kind:
            rows[member] = "method"


def inspect_modules(names):
    rows = {}
    skipped = []
    queue = list(names)
    seen = set()
    for name in queue:
        if name in seen:
            continue
        seen.add(name)
        try:
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                module = importlib.import_module(name)
        except Exception:
            skipped.append(name)
            continue
        if name == "numpy" or name.startswith("numpy."):
            for child in pkgutil.iter_modules(getattr(module, "__path__", ())):
                if not child.name.startswith("_") and child.name not in {"setup", "tests", "test", "conftest"}:
                    queue.append(f"{name}.{child.name}")
        exports = getattr(module, "__all__", ())
        for label in sorted(set(dir(module)) | set(exports)):
            try:
                with warnings.catch_warnings():
                    warnings.simplefilter("ignore")
                    value = getattr(module, label)
            except Exception:
                continue
            if isinstance(value, types.ModuleType):
                continue
            kind = callable_kind(value)
            full = f"{name}.{label}"
            if kind:
                rows[full] = kind
            if kind == "class":
                inspect_class(value, full, rows)
    root = names[0].split(".")[0]
    version = getattr(sys.modules.get(root), "__version__", None)
    return {"rows": sorted(rows.items()), "skipped": skipped, "version": version or sys.version.split()[0]}


def inspect_sources(files):
    rows = {}
    classes = {}
    notes = {}
    errors = []

    def scan(body, prefix, in_class=False):
        for node in body:
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                name = f"{prefix}.{node.name}"
                rows[name] = "method" if in_class else "function"
                doc = ast.get_docstring(node) or ""
                notes[name] = [rows[name], doc.split("\n", 1)[0], "(" + ast.unparse(node.args) + ")", doc]
            elif isinstance(node, ast.ClassDef):
                name = f"{prefix}.{node.name}"
                rows[name] = "class"
                doc = ast.get_docstring(node) or ""
                initializer = next((child for child in node.body if isinstance(child, ast.FunctionDef)
                                    and child.name == "__init__"), None)
                signature = "(" + ast.unparse(initializer.args) + ")" if initializer else ""
                notes[name] = ["class", doc.split("\n", 1)[0], signature, doc]
                classes[name] = tuple(ast.unparse(base) for base in node.bases if isinstance(base, (ast.Name, ast.Attribute)))
                scan(node.body, name, True)
            elif isinstance(node, (ast.If, ast.Try, ast.TryStar, ast.With, ast.AsyncWith, ast.For, ast.AsyncFor, ast.While, ast.Match)):
                for field in ("body", "orelse", "finalbody"):
                    scan(getattr(node, field, ()), prefix, in_class)
                for branch in (*getattr(node, "handlers", ()), *getattr(node, "cases", ())):
                    scan(branch.body, prefix, in_class)

    for filename, source in files:
        try:
            tree = ast.parse(source, filename=filename)
        except (SyntaxError, ValueError) as error:
            errors.append(f"{filename}: {error}")
            continue
        module = filename.removesuffix(".py")
        prefix = "kinaco" if module in ("kinaco", "__init__") else f"kinaco.{module}"
        scan(tree.body, prefix)
    methods = {name: set() for name in classes}
    for name, kind in rows.items():
        if kind == "method":
            owner, label = name.rsplit(".", 1)
            methods[owner].add(label)

    def inherited(name, chain):
        if name in chain:
            return {}
        labels = {label: f"{name}.{label}" for label in methods[name]}
        scope = name.rsplit(".", 1)[0]
        for base in classes[name]:
            parent = next((candidate for candidate in (f"{scope}.{base}", f"kinaco.{base}", base)
                           if candidate in classes), None)
            if parent:
                for label, source in inherited(parent, chain | {name}).items():
                    labels.setdefault(label, source)
        return labels

    for name in classes:
        for label, source in inherited(name, set()).items():
            rows.setdefault(f"{name}.{label}", "method")
            if source in notes:
                notes.setdefault(f"{name}.{label}", notes[source])
    return {"rows": sorted(rows.items()), "skipped": errors, "notes": notes}
