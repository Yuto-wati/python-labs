"""Build the offline API reference from the Python runtime used by the app.

Run inside Pyodide with NumPy, Matplotlib and ImageIO loaded, or in a Python
environment with those distributions installed. Run from the repository root.
"""

import builtins
import importlib
import inspect
import json
import re
import subprocess
import sys
import warnings
from pathlib import Path

DIST = Path("dist")
SHARDS = 24


def resolve(name):
    parts = name.split(".")
    value = importlib.import_module(parts[0])
    for end, part in enumerate(parts[1:], 2):
        try:
            value = getattr(value, part)
        except AttributeError:
            value = importlib.import_module(".".join(parts[:end]))
    return value


def signature(value, doc):
    try:
        text = str(inspect.signature(value))
    except (ValueError, TypeError):
        text = getattr(value, "__text_signature__", None)
        if not text:
            first = doc.split("\n\n", 1)[0]
            match = re.fullmatch(r"[\w.]+\((.*)\)(\s*->[^\n]*)?", first, re.S)
            if match:
                text = "(" + match[1] + ")" + (match[2] or "")
    return "" if not text or re.search(r" at 0x[\da-f]+", text) else text


def shard(name):
    value = 0
    for character in name:
        value = (value * 31 + ord(character)) % SHARDS
    return value


def write_fr_research_reference():
    # Translate neither the hand-authored entries nor unrelated reference shards.
    practices = json.loads(subprocess.check_output(["node", "tools/lesson-catalog.cjs", "--fr-research"]))
    output = DIST / "dictionary-docs"
    search_path = DIST / "dictionary-ja-search.json"
    search = json.loads(search_path.read_text())
    by_shard = {}
    for name, practice in practices.items():
        search[name] = practice["purpose"]
        by_shard.setdefault(shard(name), {})[name] = [
            "", "", "ja", "Python Lab",
            [[practice["purpose"], practice["intro"]], [], [], [], []],
        ]
    for index, new_entries in by_shard.items():
        path = output / f"{index}.json"
        rows = json.loads(path.read_text())
        rows.update(new_entries)
        path.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n")
    search_path.write_text(json.dumps(search, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"Updated {len(practices)} original Japanese Fr references")


def main():
    if "--fr-research" in sys.argv:
        write_fr_research_reference()
        return
    index = json.loads((DIST / "kinaco-api.json").read_text())
    names = {row[0] for row in index["items"]}
    # Include APIs for which the app ships an original Japanese guide.
    guides = (DIST / "dictionary-guides.js").read_text()
    extra_names = {name for match in re.findall(r'explainApi\("([^"]+)"', guides) for name in match.split()}
    names.update(extra_names)
    # The interactive interpreter adds site-specific helpers such as quit().
    # Include the language builtins and ordinary public exceptions.
    builtin_rows = []
    for name, value in vars(builtins).items():
        if name.startswith("_") or name in ("credits", "copyright", "license", "exit", "quit"):
            continue
        kind = "class" if inspect.isclass(value) else "function" if callable(value) else "attribute"
        full = "builtins." + name
        names.add(full)
        builtin_rows.append([full, kind])

    output = DIST / "dictionary-docs"
    supplement = "--supplement" in sys.argv
    rows = [json.loads((output / f"{i}.json").read_text()) if supplement else {} for i in range(SHARDS)]
    extra_rows = []
    added = 0
    missing = []
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        for name in sorted(names):
            if name in rows[shard(name)]:
                continue
            if supplement and name.split(".")[0] != "numpy":
                continue
            try:
                value = resolve(name)
                doc = inspect.getdoc(value) or ""
                form = signature(value, doc)
                if doc or form:
                    row = [form, doc]
                    if supplement:
                        row.extend(["en", "NumPy " + importlib.import_module("numpy").__version__])
                    rows[shard(name)][name] = row
                    added += 1
                    if name in extra_names and not name.startswith("builtins."):
                        kind = "class" if inspect.isclass(value) else "function" if callable(value) else "attribute"
                        if kind == "function" and name.startswith("matplotlib.axes.Axes."):
                            kind = "method"
                        extra_rows.append([name, kind])
                else:
                    missing.append(name)
            except (AttributeError, ImportError, TypeError, ValueError):
                missing.append(name)

    output.mkdir(exist_ok=True)
    for index, entries in enumerate(rows):
        (output / f"{index}.json").write_text(json.dumps(entries, ensure_ascii=False, separators=(",", ":")) + "\n")
    if supplement:
        print(f"Added {added} reference entries from a newer NumPy")
        return
    versions = {name: importlib.import_module(name).__version__ for name in ("numpy", "matplotlib", "imageio")}
    (output / "builtins.json").write_text(json.dumps({"items": sorted(builtin_rows + extra_rows), "versions": versions, "python": sys.version.split()[0]}, ensure_ascii=False) + "\n")
    print(f"API descriptions or signatures: {len(names) - len(missing)}/{len(names)}")
    print("Missing examples:", ", ".join(missing[:20]))


if __name__ == "__main__":
    main()
