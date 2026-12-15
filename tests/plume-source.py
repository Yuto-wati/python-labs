"""Check packaged source, and verify it byte-for-byte against research Git when supplied."""

import argparse
import ast
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / "dist/plume-source"
sys.path.insert(0, str(ROOT / "tools"))
from plume_source import ANALYSIS_DIRS, PLUME_DIRECTORY, definition_changes


def read_json(path):
    return json.loads(path.read_bytes())


def verify(checkout=None, require_notes=False):
    manifest = read_json(DIRECTORY / "manifest.json")
    revision = manifest["revision"]
    hashes = manifest["hashes"]
    entries = {}
    files = {}
    for path in sorted(DIRECTORY.glob("*.json")):
        if path.name == "manifest.json":
            continue
        content = read_json(path)
        assert content["revision"] == revision
        table = content["entries"]
        assert not (entries.keys() & table.keys())
        entries.update(table)
        module, = (entry for entry in table.values() if entry["kind"] == "module")
        file = module["file"]
        files[module["name"]] = (file, module["code"])
        assert any(file.startswith(f"{directory / PLUME_DIRECTORY}/") for directory in ANALYSIS_DIRS) and file.endswith(".py")
        assert module["end"] == len(module["code"].splitlines())
        if checkout:
            original = subprocess.check_output(["git", "-C", checkout, "show", f"{revision}:{file}"])
            assert original == module["code"].encode(), file
        for name, entry in table.items():
            assert entry["url"].endswith(f"/blob/{revision}/{file}#L{entry['start']}-L{entry['end']}"), name

    reference = {}
    for name, (file, source) in files.items():
        tree = ast.parse(source, file)
        for node in tree.body:
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                key = f"{name}.{node.name}"
                reference[key] = node
                if isinstance(node, ast.ClassDef):
                    for method in node.body:
                        if isinstance(method, (ast.FunctionDef, ast.AsyncFunctionDef)):
                            reference[key + "." + method.name] = method

    assert definition_changes(
        {"plume.changed": "a", "plume.removed": "b", "plume.same": "c"},
        {"plume.added": "d", "plume.changed": "e", "plume.same": "c"},
    ) == [("plume.added", "追加"), ("plume.changed", "変更"), ("plume.removed", "削除")]
    assert set(entries) == set(files) | set(reference)
    assert set(hashes) == {name for name, row in entries.items() if row["kind"] in {"function", "method"}}
    for name, entry in entries.items():
        for member in entry.get("members", []):
            assert member in entries and member.rsplit(".", 1)[0] == name, member
        for called in entry.get("calls", []):
            assert name in entries[called].get("calledBy", []), name
        for caller in entry.get("calledBy", []):
            assert name in entries[caller].get("calls", []), name
        for notebook in entry.get("notebooks", []):
            assert notebook["url"].endswith(f"/blob/{revision}/{notebook['file']}")
            assert notebook["cell"] > 0
            if checkout:
                data = subprocess.check_output(["git", "-C", checkout, "show", f"{revision}:{notebook['file']}"])
                assert json.loads(data)["cells"][notebook["cell"] - 1]["cell_type"] == "code"
        if name in reference:
            node = reference[name]
            module = name.rsplit(".", 2)[0] if entry["kind"] == "method" else name.rsplit(".", 1)[0]
            lines = files[module][1].encode().splitlines(keepends=True)
            first = min([node.lineno, *(decorator.lineno for decorator in node.decorator_list)])
            assert (entry["start"], entry["end"]) == (first, node.end_lineno), name
            segment = b"".join(lines[first - 1:node.end_lineno - 1]) + lines[node.end_lineno - 1][:node.end_col_offset]
            assert entry["code"].encode() == segment, name
        if name in hashes:
            assert entry["hash"] == hashes[name] == sha256(entry["code"].encode()).hexdigest(), name
        notes = entry["notes"]
        sections = notes.get("sections", [])
        for first, last, reason in sections:
            assert entry["start"] <= first <= last <= entry["end"] and reason, name
        if require_notes:
            assert notes.get("summary") and re.search(r"[ぁ-んァ-ン一-龯]", " ".join(notes["summary"])), name
            if entry["kind"] != "module":
                assert 2 <= " ".join(notes["summary"]).count("。") <= 4, name
            if entry["docstring"] and not re.search(r"[ぁ-んァ-ン一-龯]", entry["docstring"]):
                assert notes.get("translation"), name
            if entry.get("notebooks") and entry["kind"] in {"function", "method"}:
                assert sections, name

    notebook_entry = ("plume.salt_run.compute_salt_run" if "plume.salt_run.compute_salt_run" in entries
                      else "plume.column_transport.ColumnRun.layer_transport")
    assert any(link["file"].endswith("/salinity_budget_analysis.ipynb") for link in entries[notebook_entry]["notebooks"])

    index = (DIRECTORY / "index.js").read_text()
    rows = json.loads(index.split("const plumeSourceRows = ", 1)[1].rstrip(";\n"))
    assert len(rows) == len(entries) and {row[0] for row in rows} == set(entries)
    for name, kind, shard, first, last, *_ in rows:
        entry = entries[name]
        assert kind == entry["kind"] and (first, last) == (entry["start"], entry["end"])
        assert name in read_json(DIRECTORY / (shard + ".json"))["entries"]

    counts = Counter(item["kind"] for item in entries.values())
    print(f"{len(entries)} source entries verified: {dict(counts)}; {len(hashes)} hashes")
    print(f"{sum(bool(item['notes'].get('summary')) for item in entries.values())} Japanese descriptions; "
          f"{sum(bool(item['notes'].get('sections')) for item in entries.values())} step-by-step explanations")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path, nargs="?")
    parser.add_argument("--require-notes", action="store_true")
    args = parser.parse_args()
    verify(args.checkout, args.require_notes)
