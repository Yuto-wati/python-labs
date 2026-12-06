"""Read plume definitions from Git without running the research code."""

import ast
from hashlib import sha256
from pathlib import PurePosixPath
import subprocess

ANALYSIS_DIRS = (PurePosixPath("analysis"), PurePosixPath("experiments/Fr/analysis"))
PLUME_DIRECTORY = PurePosixPath("src/plume")
SOURCE_ROOT = "https://github.com/Yuto-wati/river-plume-research/blob/"
FUNCTIONS = (ast.FunctionDef, ast.AsyncFunctionDef)


def git(checkout, *args):
    return subprocess.check_output(["git", "-C", checkout, *args], encoding="utf-8")


def git_files(checkout, revision):
    return git(checkout, "ls-tree", "-rz", "--name-only", revision).strip("\0").split("\0")


def git_text(checkout, revision, path):
    return subprocess.check_output(["git", "-C", checkout, "show", f"{revision}:{path}"]).decode("utf-8")


def source_span(source, node):
    start = min((decorator.lineno for decorator in getattr(node, "decorator_list", [])), default=node.lineno)
    lines = source.splitlines(keepends=True)
    prefix = lines[node.lineno - 1].encode()[:node.col_offset].decode()
    code = "".join(lines[start - 1:node.lineno - 1]) + prefix + ast.get_source_segment(source, node)
    return start, node.end_lineno, code


def code_hash(code):
    return sha256(code.encode()).hexdigest()


def module_sources(checkout, revision):
    paths = [PurePosixPath(file) for file in git_files(checkout, revision) if file.endswith(".py")]
    for analysis in ANALYSIS_DIRS:
        modules = [path for path in paths if path.parent == analysis / PLUME_DIRECTORY]
        if modules:
            for path in modules:
                name = "plume" if path.stem == "__init__" else "plume." + path.stem
                source = git_text(checkout, revision, path)
                yield name, str(path), source, ast.parse(source, filename=str(path))
            return


def module_definitions(tree, module):
    for node in tree.body:
        if isinstance(node, (*FUNCTIONS, ast.ClassDef)):
            name = f"{module}.{node.name}"
            kind = "class" if isinstance(node, ast.ClassDef) else "function"
            yield name, kind, node
            if kind == "class":
                for method in node.body:
                    if isinstance(method, FUNCTIONS):
                        yield f"{name}.{method.name}", "method", method


def function_hashes(checkout, revision):
    return {
        name: code_hash(source_span(source, node)[2])
        for module, _, source, tree in module_sources(checkout, revision)
        for name, kind, node in module_definitions(tree, module)
        if kind in {"function", "method"}
    }


def definition_changes(previous, current):
    return [
        (name, "追加" if name not in previous else "削除" if name not in current else "変更")
        for name in sorted(previous.keys() | current.keys())
        if previous.get(name) != current.get(name)
    ]
