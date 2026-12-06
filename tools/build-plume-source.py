"""Build the source dictionary from the selected research commit."""

import argparse
import ast
from collections import defaultdict
from importlib import import_module
import json
from pathlib import Path, PurePosixPath
import re

from plume_source import (
    FUNCTIONS, SOURCE_ROOT, code_hash, git, git_files, git_text,
    module_definitions, module_sources, source_span,
)

sync = import_module("check-research-sync")
ROOT = Path(__file__).resolve().parents[1]
SENSITIVE = [
    re.compile(r"(/[Uu]sers/|/home/|/mnt/|/media/|/Volumes/|/srv/|/net/|/share/|smb://|[A-Z]:\\|\\\\[\w.-]+\\)"),
    re.compile(r"\b[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}\b"),
    re.compile(r"(?im)^\s*#\s*(?:authors?|written by|maintainers?|著者|作成者|氏名)\s*[:：]"),
]


def inspect_publication(file, source):
    for number, line in enumerate(source.splitlines(), 1):
        if any(pattern.search(line) for pattern in SENSITIVE):
            raise ValueError(f"公開前に確認が必要です: {file}:{number}")


def link(revision, file, first, last):
    return f"{SOURCE_ROOT}{revision}/{file}#L{first}-L{last}"


def node_entry(name, kind, node, source, file, revision):
    first, last, code = source_span(source, node)
    entry = {
        "name": name, "kind": kind, "start": first, "end": last, "code": code,
        "url": link(revision, file, first, last), "docstring": ast.get_docstring(node),
        "decorators": [ast.unparse(part) for part in node.decorator_list],
        "internal": any(part.startswith("_") for part in name.split(".")[1:]),
    }
    if isinstance(node, FUNCTIONS):
        entry.update(signature=f"({ast.unparse(node.args)})",
                     returns=ast.unparse(node.returns) if node.returns else None,
                     hash=code_hash(code))
    else:
        entry.update(bases=[ast.unparse(base) for base in node.bases],
                     fields=[source_span(source, line)[2].strip() for line in node.body if isinstance(line, ast.AnnAssign)],
                     members=[])
    return entry


class Calls(sync.Inventory):
    def __init__(self, entries, definitions, aliases, package="", module=""):
        super().__init__(package)
        self.entries = entries
        self.definitions = definitions
        self.aliases = aliases
        self.location = module
        self.owner = None
        self.calls = defaultdict(set)
        self.known = {name.rsplit(".", 1)[-1]: name for name in definitions if name.rsplit(".", 1)[0] == module}

    def name(self, node):
        name = super().name(node)
        if isinstance(node, ast.Name) and node.id not in self.bindings and node.id in self.known:
            name = self.known[node.id]
        return self.aliases.get(name, name)

    def value_type(self, node):
        if isinstance(node, ast.Call):
            name = self.name(node.func)
            item = self.entries.get(name, {})
            annotation = item.get("returns")
            if annotation:
                candidates = [entry for entry in self.entries if entry.endswith("." + annotation) and self.entries[entry]["kind"] == "class"]
                if len(candidates) == 1:
                    return candidates[0]
        return super().value_type(node)

    def visit_Call(self, node):
        name = self.name(node.func)
        if self.location and name in self.definitions:
            self.calls[self.location].add(name)
        if self.location and name == "functools.partial" and node.args:
            callback = self.name(node.args[0])
            if callback in self.definitions:
                self.calls[self.location].add(callback)
        self.generic_visit(node)

    def visit_FunctionDef(self, node):
        name = self.location + "." + node.name
        previous, bindings = self.location, self.bindings
        self.location = name if name in self.definitions else previous
        self.bindings = bindings.copy()
        for arg in [*node.args.posonlyargs, *node.args.args, *node.args.kwonlyargs]:
            self.bindings[arg.arg] = self.owner if arg.arg in {"self", "cls"} else self.name(arg.annotation)
        for statement in node.body:
            self.visit(statement)
        self.location, self.bindings = previous, bindings
        self.bindings[node.name] = name if name in self.definitions else None

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_ClassDef(self, node):
        previous, owner, bindings = self.location, self.owner, self.bindings
        name = self.location + "." + node.name
        self.location = name if name in self.definitions else previous
        self.owner = name if name in self.definitions else None
        self.bindings = bindings.copy()
        for statement in node.body:
            self.visit(statement)
        self.location, self.owner, self.bindings = previous, owner, bindings
        self.bindings[node.name] = name if name in self.definitions else None


def notebook_calls(checkout, revision, analysis, entries, definitions, aliases):
    for file in git_files(checkout, revision):
        path = PurePosixPath(file)
        if path.suffix != ".ipynb" or not (path.parent == analysis or path.is_relative_to(sync.SETTINGS)):
            continue
        analyzer = Calls(entries, definitions, aliases)
        notebook = json.loads(git_text(checkout, revision, file))
        for cell, data in enumerate(notebook["cells"], 1):
            if data["cell_type"] != "code":
                continue
            analyzer.location = str(cell)
            analyzer.visit(sync.parse("".join(data["source"]), f"{file} (cell {cell})"))
        for cell, called in analyzer.calls.items():
            for name in called:
                yield name, {"file": file, "cell": int(cell), "url": f"{SOURCE_ROOT}{revision}/{file}"}


def module_parts(tree, source):
    imports, constants = [], []
    for node in tree.body:
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            imports.append([node.lineno, ast.get_source_segment(source, node)])
        if isinstance(node, (ast.Assign, ast.AnnAssign)):
            targets = node.targets if isinstance(node, ast.Assign) else [node.target]
            if any(isinstance(target, ast.Name) and (target.id.isupper() or target.id == "__all__") for target in targets):
                constants.append([node.lineno, ast.get_source_segment(source, node)])
    return imports, constants


def collect(checkout, revision, notes):
    sources = list(module_sources(checkout, revision))
    if not sources:
        raise ValueError("指定したコミットに plume の Python ファイルがありません。")
    entries, shards = {}, {}
    for module, file, source, tree in sources:
        inspect_publication(file, source)
        imports, constants = module_parts(tree, source)
        count = len(source.splitlines())
        entries[module] = {
            "name": module, "kind": "module", "start": 1, "end": count,
            "file": file, "url": link(revision, file, 1, max(1, count)), "code": source,
            "docstring": ast.get_docstring(tree), "imports": imports, "constants": constants, "members": [],
        }
        shards[module] = {"revision": revision, "entries": {module: entries[module]}}
        for name, kind, node in module_definitions(tree, module):
            entry = node_entry(name, kind, node, source, file, revision)
            entries[name] = shards[module]["entries"][name] = entry
            entries[name.rsplit(".", 1)[0]]["members"].append(name)
    entries["plume"]["members"] += sorted(name for name in shards if name != "plume")
    definitions = set(entries) - set(shards)
    aliases = {}
    for module, _, _, tree in sources:
        analyzer = sync.Inventory("plume")
        for node in tree.body:
            if isinstance(node, (ast.Import, ast.ImportFrom)):
                analyzer.visit(node)
        aliases.update({f"{module}.{name}": target for name, target in analyzer.bindings.items() if target in entries})
    for module, _, _, tree in sources:
        analyzer = Calls(entries, definitions, aliases, package="plume", module=module)
        analyzer.visit(tree)
        for caller, called in analyzer.calls.items():
            entries[caller]["calls"] = sorted(called)
            for name in called:
                entries[name].setdefault("calledBy", []).append(caller)
    analysis = PurePosixPath(sources[0][1]).parents[2]
    for name, caller in notebook_calls(checkout, revision, analysis, entries, definitions, aliases):
        entries[name].setdefault("notebooks", []).append(caller)
    unknown = set(notes) - set(entries)
    if unknown:
        raise ValueError(f"コードに見つからない解説: {', '.join(sorted(unknown))}")
    for name, entry in entries.items():
        entry["notes"] = notes.get(name, {})
        for first, last, _ in entry["notes"].get("sections", []):
            if not entry["start"] <= first <= last <= entry["end"]:
                raise ValueError(f"解説の行がコード範囲外です: {name} {first}–{last}")
    return shards


def write_dictionary(output, revision, shards):
    output.mkdir(parents=True, exist_ok=True)
    rows = []
    for module, content in sorted(shards.items()):
        shard = module.removeprefix("plume.") if module != "plume" else "__init__"
        (output / f"{shard}.json").write_text(json.dumps(content, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        for name, entry in content["entries"].items():
            summary = entry["notes"].get("summary", [])
            rows.append([name, entry["kind"], shard, entry["start"], entry["end"],
                         summary[0] if summary else "", entry.get("signature", ""), entry.get("returns", ""), entry["url"]])
    version = code_hash(json.dumps(shards, ensure_ascii=False, sort_keys=True))[:16]
    script = f"const plumeRevision = {json.dumps(revision)};\nconst plumeSourceVersion = {json.dumps(version)};\nconst plumeSourceRows = "
    (output / "index.js").write_text(script + json.dumps(rows, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    manifest = {"revision": revision, "hashes": {name: entry["hash"] for shard in shards.values()
                for name, entry in shard["entries"].items() if "hash" in entry}}
    (output / "manifest.json").write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    current_files = {("__init__" if module == "plume" else module.removeprefix("plume.")) + ".json" for module in shards}
    for file in output.glob("*.json"):
        if file.name not in current_files | {"manifest.json"} and file.stem.isidentifier():
            previous = json.loads(file.read_text(encoding="utf-8"))
            if isinstance(previous, dict) and "revision" in previous and "entries" in previous:
                file.unlink()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    parser.add_argument("commit")
    parser.add_argument("--output", type=Path, default=ROOT / "dist/plume-source")
    parser.add_argument("--notes", type=Path, default=ROOT / "tools/plume-source-notes.json")
    args = parser.parse_args()
    revision = git(args.checkout, "rev-parse", "--verify", "--end-of-options", f"{args.commit}^{{commit}}").strip()
    notes = json.loads(args.notes.read_text(encoding="utf-8"))
    shards = collect(args.checkout, revision, notes)
    write_dictionary(args.output, revision, shards)
    print(f"{revision}: {len(shards)} modules, {sum(len(shard['entries']) for shard in shards.values())} entries")


if __name__ == "__main__":
    main()
