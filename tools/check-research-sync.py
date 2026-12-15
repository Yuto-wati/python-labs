"""Compare the research checkout with the Python Lab catalog without importing research code."""

import argparse
import ast
import builtins
from collections import Counter, defaultdict
from fnmatch import fnmatchcase
from importlib.util import resolve_name
import json
from pathlib import Path
import re
import subprocess


ROOT = Path(__file__).resolve().parent.parent
SETTINGS = Path("experiment-settings/Fr_2")
NOTEBOOK_REF = re.compile(r"(?<![\w.-])([\w][\w.-]*\.ipynb)\b")
PLUME_REF = re.compile(r"\bplume((?:\.\w+)+)")
PLUME_IMPORT = re.compile(r"\bfrom (plume(?:\.\w+)*) import ([A-Za-z_][A-Za-z_0-9]*)")
MODULE_METADATA = {"__file__", "__name__", "__path__", "__doc__", "__package__", "__spec__", "__loader__", "__cached__", "__dict__", "__builtins__"}
BUILTINS = vars(builtins)

# Calls for which the receiver (or each returned component) is clear.
RETURN_TYPES = {
    "matplotlib.pyplot.subplots": ("matplotlib.figure.Figure", "matplotlib.axes.Axes"),
    "matplotlib.pyplot.figure": "matplotlib.figure.Figure",
    "matplotlib.pyplot.gca": "matplotlib.axes.Axes",
    "matplotlib.figure.Figure.add_subplot": "matplotlib.axes.Axes",
    "matplotlib.figure.Figure.colorbar": "matplotlib.colorbar.Colorbar",
    "matplotlib.axes.Axes.twinx": "matplotlib.axes.Axes",
    "numpy.array": "numpy.ndarray", "numpy.asarray": "numpy.ndarray",
    "numpy.zeros": "numpy.ndarray", "numpy.ones": "numpy.ndarray",
    "numpy.full": "numpy.ndarray", "numpy.memmap": "numpy.memmap",
    "plume.fr_paths.resolve_fr_dir": "pathlib.Path",
    "plume.fr_paths.result_path": "pathlib.Path",
    "pathlib.Path.cwd": "pathlib.Path", "pathlib.Path.home": "pathlib.Path",
    "pathlib.Path.resolve": "pathlib.Path", "pathlib.Path.expanduser": "pathlib.Path",
    "builtins.list": "builtins.list", "builtins.dict": "builtins.dict",
    "builtins.set": "builtins.set", "builtins.str": "builtins.str",
}


class Inventory(ast.NodeVisitor):
    def __init__(self, package="", local_modules=()):
        self.package = package
        self.local_modules = local_modules
        self.bindings = {}
        self.usage = Counter()

    def visit_Import(self, node):
        for item in node.names:
            root = item.name.split(".")[0]
            if root in self.local_modules:
                self.bindings[item.asname or root] = None
                continue
            self.bindings[item.asname or root] = item.name if item.asname else root
            self.usage["import", item.name] += 1

    def visit_ImportFrom(self, node):
        module = node.module or ""
        if node.level:
            if not self.package:
                return
            module = resolve_name("." * node.level + module, self.package)
        if not node.level and module.split(".")[0] in self.local_modules:
            for item in node.names:
                if item.name != "*":
                    self.bindings[item.asname or item.name] = None
            return
        self.usage["import", module] += 1
        for item in node.names:
            if item.name != "*":
                qualified = f"{module}.{item.name}"
                self.bindings[item.asname or item.name] = qualified
                self.usage["import", qualified] += 1

    def name(self, node):
        if isinstance(node, ast.Name):
            return self.bindings.get(node.id, f"builtins.{node.id}" if node.id in BUILTINS else None)
        if isinstance(node, ast.Attribute):
            receiver = self.value_type(node.value)
            if receiver == "pathlib.Path" and node.attr in {"name", "stem", "suffix"}:
                return "builtins.str"
            if receiver == "types.SimpleNamespace":
                return None  # Its instance fields do not belong to the type.
            return f"{receiver}.{node.attr}" if isinstance(receiver, str) else None
        return None

    def value_type(self, node):
        if isinstance(node, ast.Call):
            name = self.name(node.func)
            if name in RETURN_TYPES:
                return RETURN_TYPES[name]
            if name and "." in name and name.rsplit(".", 1)[1][:1].isupper():
                return name
        if isinstance(node, (ast.List, ast.Dict, ast.Set, ast.Tuple)):
            return f"builtins.{type(node).__name__.lower()}"
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            return "builtins.str"
        if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Div) and self.value_type(node.left) == "pathlib.Path":
            return "pathlib.Path"
        return self.name(node)

    def visit_Call(self, node):
        name = self.name(node.func)
        if name:
            self.usage["call", name] += 1
        self.generic_visit(node)

    def bind(self, target, value):
        if isinstance(target, ast.Name):
            self.bindings[target.id] = value if isinstance(value, str) else None
        elif isinstance(target, (ast.Tuple, ast.List)):
            values = value if isinstance(value, tuple) and len(value) == len(target.elts) else [None] * len(target.elts)
            for item, item_type in zip(target.elts, values):
                self.bind(item, item_type)

    def visit_Assign(self, node):
        self.generic_visit(node)
        value = self.value_type(node.value)
        for target in node.targets:
            self.bind(target, value)

    def visit_AnnAssign(self, node):
        self.generic_visit(node)
        self.bind(node.target, self.value_type(node.value) or self.name(node.annotation))

    def visit_FunctionDef(self, node):
        for item in [*node.decorator_list, *node.args.defaults, *filter(None, node.args.kw_defaults)]:
            self.visit(item)
        previous = self.bindings
        self.bindings = previous.copy()
        args = node.args
        for arg in [*args.posonlyargs, *args.args, *args.kwonlyargs, *filter(None, [args.vararg, args.kwarg])]:
            self.bindings[arg.arg] = self.name(arg.annotation)
        for statement in node.body:
            self.visit(statement)
        self.bindings = previous
        self.bindings[node.name] = None

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_ClassDef(self, node):
        for item in [*node.decorator_list, *node.bases, *node.keywords]:
            self.visit(item)
        previous = self.bindings
        self.bindings = previous.copy()
        for statement in node.body:
            self.visit(statement)
        self.bindings = previous
        self.bindings[node.name] = None


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def source_blocks(path):
    if path.suffix == ".py":
        yield str(path), path.read_text(encoding="utf-8")
        return
    for index, cell in enumerate(read_json(path)["cells"], 1):
        if cell["cell_type"] == "code":
            yield f"{path} (cell {index})", "".join(cell["source"])


def parse(source, location):
    try:
        return ast.parse(source, filename=location)
    except SyntaxError:
        # Standalone notebook line magics and shell commands are outside Python.
        if "(cell " not in location:
            raise
        cleaned = re.sub(r"(?m)^([ \t]*)(?:%|!)[^\n]*", r"\1pass", source)
        return ast.parse(cleaned, filename=location)


def analysis_directory(checkout):
    from plume_source import ANALYSIS_DIRS

    return next((path for path in ANALYSIS_DIRS if (checkout / path).is_dir()), ANALYSIS_DIRS[0])


def research_inventory(checkout):
    from plume_source import PLUME_DIRECTORY

    analysis = analysis_directory(checkout)
    modules_directory = analysis / PLUME_DIRECTORY
    paths = sorted({
        *(checkout / analysis).glob("*.ipynb"),
        *(checkout / modules_directory).glob("*.py"),
        *(checkout / analysis / "tools").rglob("*.py"),
        *(checkout / analysis / "config").glob("*.py"),
        *(checkout / SETTINGS).rglob("*.ipynb"),
        *(checkout / SETTINGS).rglob("*.py"),
    })
    usage = defaultdict(Counter)
    notebooks = {path.name for path in paths if path.suffix == ".ipynb"}
    modules = {}
    for path in paths:
        relative = path.relative_to(checkout)
        in_package = relative.parent == modules_directory
        local_modules = ()
        if relative.is_relative_to(analysis / "tools") or relative.is_relative_to(analysis / "config"):
            local_modules = {sibling.stem for sibling in path.parent.glob("*.py")}
        analyzer = Inventory("plume" if in_package else "", local_modules)
        for location, source in source_blocks(path):
            tree = parse(source, location)
            analyzer.visit(tree)
            if in_package:
                module = "plume" if path.stem == "__init__" else "plume." + path.stem
                members = {item.name for item in tree.body if isinstance(item, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef))}
                for item in tree.body:
                    if isinstance(item, ast.Assign):
                        members.update(target.id for target in item.targets if isinstance(target, ast.Name))
                    elif isinstance(item, (ast.Import, ast.ImportFrom)):
                        members.update(alias.asname or alias.name.split(".")[0] for alias in item.names)
                modules[module] = members
                usage["module", module][relative.as_posix()] += 1
        for key, count in analyzer.usage.items():
            usage[key][relative.as_posix()] += count
    return len(paths), notebooks, modules, usage


def function_definitions(tree):
    for node in tree.body:
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            yield node.name, f"({ast.unparse(node.args)})"


def notebook_definitions(checkout):
    analysis = analysis_directory(checkout)
    definitions = defaultdict(set)
    for path in sorted((checkout / analysis).glob("*.ipynb")):
        for location, source in source_blocks(path):
            cell = int(location.rsplit("(cell ", 1)[1][:-1])
            for name, signature in function_definitions(parse(source, location)):
                definitions[path.name, name].add((cell, signature))
    return definitions


def lesson_notebook_definitions(lessons, known):
    definitions = defaultdict(set)
    by_name = defaultdict(set)
    for notebook, name in known:
        by_name[name].add(notebook)
    cache = {}
    for lesson in lessons:
        lesson_id = str(lesson["id"])
        provenance = lesson.get("notebook")
        explicit = provenance["file"] if isinstance(provenance, dict) else provenance
        selected_functions = set(provenance["functions"]) if isinstance(provenance, dict) else None
        if explicit is False:
            continue
        if not explicit and not lesson_id.startswith(("call-", "kinaco-fr-")):
            continue
        name_in_title = lesson["data"][0] if lesson_id.startswith("call-") else None
        for source in (lesson.get("fixture"), lesson["data"][8], lesson["data"][10]):
            if not source:
                continue
            if source not in cache:
                try:
                    cache[source] = list(function_definitions(ast.parse(source)))
                except SyntaxError:
                    cache[source] = []
            for name, signature in cache[source]:
                if (name_in_title and name != name_in_title) or (selected_functions is not None and name not in selected_functions):
                    continue
                notebooks = [explicit] if explicit else by_name[name]
                for notebook in notebooks:
                    definitions[notebook, name].add((lesson_id, signature))
    return definitions


def notebook_differences(research, lessons):
    missing, mismatch, obsolete, matches = [], [], [], []
    for (notebook, name), entries in sorted(research.items()):
        taught = lessons.get((notebook, name), set())
        for cell, signature in sorted(entries):
            if not taught:
                missing.append((name, signature, notebook, cell))
                continue
            same = sorted(lesson_id for lesson_id, args in taught if args == signature)
            if same:
                matches.append((name, signature, notebook, cell, ", ".join(same)))
        signatures = {signature for _, signature in entries}
        for lesson_id, signature in sorted(taught):
            if signature not in signatures:
                reference = ", ".join(f"{args} (セル{cell})" for cell, args in sorted(entries))
                mismatch.append((name, notebook, reference, signature, lesson_id))
    for (notebook, name), entries in sorted(lessons.items()):
        if (notebook, name) not in research:
            obsolete.extend((name, signature, notebook, lesson_id) for lesson_id, signature in sorted(entries))
    return missing, mismatch, obsolete, matches


def lesson_inventory(catalog):
    dist = ROOT / "dist"
    names = set(read_json(dist / "dictionary-ja-search.json"))
    names.update(row[0] for row in read_json(dist / "kinaco-api.json")["items"])
    names.update(row[0] for row in read_json(dist / "dictionary-docs/builtins.json")["items"])
    for shard in (dist / "dictionary-docs").glob("[0-9]*.json"):
        names.update(read_json(shard))
    for lesson in catalog["base"] + catalog["api"]:
        if lesson.get("apiLesson"):
            names.add(lesson["apiLesson"]["name"])
        analyzer = Inventory()
        for source in [lesson.get("fixture"), *lesson["data"][8:11]]:
            if source:
                try:
                    analyzer.visit(ast.parse(source))
                except SyntaxError:
                    # Some existing teaching examples are deliberately invalid.
                    continue
        names.update(name for _, name in analyzer.usage)
    names.update(prefix for name in list(names) for prefix in module_prefixes(name))
    return names


def module_prefixes(name):
    parts = name.split(".")
    return [".".join(parts[:count]) for count in range(1, len(parts))]


def obsolete_names(text, notebooks, modules):
    for name in NOTEBOOK_REF.findall(text):
        if name not in notebooks:
            yield "Notebook", name
    for dotted in PLUME_REF.findall(text):
        parts = dotted[1:].split(".")
        if parts[0] in MODULE_METADATA:
            continue
        module = f"plume.{parts[0]}"
        if module not in modules:
            yield "モジュール", module
        elif len(parts) > 1 and parts[1] not in modules[module] | MODULE_METADATA:
            yield "メンバー", f"{module}.{parts[1]}"
    for module, member in PLUME_IMPORT.findall(text):
        if module in modules and member not in modules[module] | MODULE_METADATA and f"{module}.{member}" not in modules:
            yield "メンバー", f"{module}.{member}"


def stale_references(notebooks, modules):
    references, historical = defaultdict(Counter), defaultdict(Counter)
    for path in sorted((ROOT / "dist").glob("*")):
        if path.suffix not in {".html", ".js"}:
            continue
        text = path.read_text(encoding="utf-8")
        # The declaration identifies exact course references that intentionally use the retired revision.
        marker = r"(?m)^(?:/\*|<!--) research-history: ([^\n]+?) (?:\*/|-->)$"
        names = {name for group in re.findall(marker, text) for name in group.split(", ")}
        location = path.relative_to(ROOT).as_posix()
        for key in obsolete_names(re.sub(marker, "", text), notebooks, modules):
            target = historical if key[1] in names else references
            target[key][location] += 1
    return references, {key: counts for key, counts in historical.items() if counts}


def table(title, labels, rows, markdown):
    if markdown:
        def cell(value):
            return str(value).replace("|", "\\|").replace("\n", "<br>")
        print(f"### {title}\n")
        print("| " + " | ".join(labels) + " |")
        print("| " + " | ".join("---" for _ in labels) + " |")
        for row in rows:
            print("| " + " | ".join(map(cell, row)) + " |")
    else:
        print(f"[{title}]")
        print("\t".join(labels))
        for row in rows:
            print("\t".join(map(str, row)))
    if not rows:
        print("\n該当なし")
    print()


def is_private_plume(name):
    return name.startswith("plume.") and name.rsplit(".", 1)[-1].startswith("_")


def main():
    from plume_source import PLUME_DIRECTORY, definition_changes, function_hashes

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    parser.add_argument("--markdown", action="store_true")
    parser.add_argument("--previous-research", type=Path,
                        help="also check removed notebook definitions against an older research checkout")
    parser.add_argument("--include-private", action="store_true", help="show private plume names in the missing-coverage table")
    parser.add_argument("--all-uses", action="store_true", help="include covered APIs in the per-file table")
    parser.add_argument("--exclude", type=Path, default=Path(__file__).with_name("research-sync-exclusions.txt"))
    args = parser.parse_args()
    checkout = args.checkout.resolve()
    analysis = analysis_directory(checkout)
    for directory in (analysis / PLUME_DIRECTORY, SETTINGS):
        if not (checkout / directory).is_dir():
            parser.error(f"研究リポジトリのフォルダーがありません: {checkout / directory}")
    ignored = [line.split("#", 1)[0].strip() for line in args.exclude.read_text(encoding="utf-8").splitlines()]
    count, notebooks, modules, usage = research_inventory(checkout)
    catalog = json.loads(subprocess.check_output(["node", ROOT / "tools/lesson-catalog.cjs"], text=True, encoding="utf-8"))
    names = lesson_inventory(catalog)
    current_definitions = notebook_definitions(checkout)
    known_definitions = current_definitions.keys()
    if args.previous_research:
        previous = args.previous_research.resolve()
        previous_analysis = analysis_directory(previous)
        if not (previous / previous_analysis).is_dir():
            parser.error(f"以前の研究リポジトリのフォルダーがありません: {previous / previous_analysis}")
        known_definitions = current_definitions.keys() | notebook_definitions(previous).keys()
    taught_definitions = lesson_notebook_definitions(catalog["base"], known_definitions)
    missing_defs, changed_defs, obsolete_defs, matching_defs = notebook_differences(current_definitions, taught_definitions)
    usage = {key: files for key, files in usage.items() if not any(fnmatchcase(key[1], rule) for rule in ignored if rule)}
    gaps = {key: files for key, files in usage.items() if key[1] not in names}
    private = {name for _, name in gaps if is_private_plume(name)}
    if not args.include_private:
        gaps = {key: files for key, files in gaps.items() if key[1] not in private}
    obsolete, historical = stale_references(notebooks, modules)
    try:
        revision = subprocess.check_output(["git", "-C", checkout, "rev-parse", "HEAD"], stderr=subprocess.DEVNULL, text=True).strip()
    except subprocess.CalledProcessError:
        revision = "Gitの履歴なし"
    source_manifest = ROOT / "dist/plume-source/manifest.json"
    if source_manifest.is_file() and revision != "Gitの履歴なし":
        manifest = read_json(source_manifest)
        table("辞書の収録版から追加・変更・削除された plume の関数・メソッド",
              ("名前", "差分"),
              definition_changes(manifest["hashes"], function_hashes(checkout, revision)), args.markdown)
        print(f"辞書の収録版 {manifest['revision']}／比較先 {revision}\n")
    print(f"研究コード {revision}／対象 {count} ファイル／未収録 {len(gaps)} 項目／古い参照 {len(obsolete)} 項目\n")
    if not args.include_private:
        print(f"未収録一覧から除外した plume 内部名 {len(private)} 件" +
              (" — " + ", ".join(sorted(private)) if private else "") + "\n")
    table("研究コードにあり、教材に未収録", ("種類", "名前", "件数"),
          [(kind, name, sum(files.values())) for (kind, name), files in sorted(gaps.items())], args.markdown)
    table("研究コードに見当たらない教材の参照", ("種類", "名前", "教材ファイルと件数"),
          [(kind, name, ", ".join(f"{file} ({n})" for file, n in sorted(files.items())))
           for (kind, name), files in sorted(obsolete.items())], args.markdown)
    table("旧版の練習として明記した参照", ("種類", "名前", "教材ファイルと件数"),
          [(kind, name, ", ".join(f"{path} ({count})" for path, count in sorted(files.items())))
           for (kind, name), files in sorted(historical.items())], args.markdown)
    table("研究コードでの使用箇所", ("種類", "名前", "研究ファイルと件数"),
          [(kind, name, ", ".join(f"{file} ({n})" for file, n in sorted(files.items())))
           for (kind, name), files in sorted((usage if args.all_uses else gaps).items())], args.markdown)

    table("研究Notebookで定義されているが教材にない関数", ("名前", "引数", "Notebook", "セル（1始まり）"),
          missing_defs, args.markdown)
    table("研究Notebookと引数が異なる教材の関数", ("名前", "Notebook", "研究の引数", "教材の引数", "レッスン"),
          changed_defs, args.markdown)
    table("教材にあるが研究Notebookから削除された関数", ("名前", "教材の引数", "Notebook", "レッスン"),
          obsolete_defs, args.markdown)
    table("研究Notebookと引数が一致する教材の関数", ("名前", "引数", "Notebook", "セル（1始まり）", "レッスン"),
          matching_defs, args.markdown)


if __name__ == "__main__":
    main()
