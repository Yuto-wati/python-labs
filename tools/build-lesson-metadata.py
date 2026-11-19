"""Extract short help and signatures from installed Python distributions."""
import importlib
import inspect
import json
import re
import warnings
from pathlib import Path


DIST = Path(__file__).resolve().parents[1] / "dist"
SOURCES = ["pathlib", "sys", "json", "csv", "contextlib", "numpy", "matplotlib", "imageio"]


def resolve(name):
    parts = name.split(".")
    target = importlib.import_module(parts[0])
    owner = None
    for i, part in enumerate(parts[1:], 1):
        owner = target
        try:
            target = getattr(target, part)
        except AttributeError:
            target = importlib.import_module(".".join(parts[:i + 1]))
    return owner, target


def kind_of(owner, value):
    if inspect.ismodule(value):
        return "module"
    if inspect.isclass(value):
        return "class"
    if inspect.isclass(owner) and callable(value):
        return "method"
    if inspect.isroutine(value) or callable(value):
        return "function"
    return "attribute"


def summary_and_signature(name, value):
    doc = inspect.getdoc(value) or ""
    # Ignore C-extension call signatures preceding the description.
    lines = [line.strip() for line in doc.splitlines()]
    signature_line = ""
    while lines:
        line = lines[0]
        if not line or re.match(r"^[\w.]+\(.*\)(\s*->.*)?$", line):
            if line and not signature_line:
                signature_line = line[line.index("("):]
            lines.pop(0)
        else:
            break
    summary = " ".join(line for line in lines[:5] if line).split(". ", 1)[0].strip()
    # Reference metadata should stay short on a phone.
    if len(summary) > 225:
        summary = summary[:222].rsplit(" ", 1)[0] + "…"
    try:
        signature = str(inspect.signature(value))
    except (TypeError, ValueError):
        signature = getattr(value, "__text_signature__", None) or signature_line
    if len(signature) > 360 or "0x" in signature:
        signature = ""
    return summary, signature


def main():
    names = [row[0] for row in json.loads((DIST / "kinaco-api.json").read_text(encoding="utf8"))["items"]]
    results = {name: {} for name in SOURCES}
    missing = []
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        for name in names:
            root = name.split(".")[0]
            try:
                owner, obj = resolve(name)
                kind = kind_of(owner, obj)
                summary, signature = summary_and_signature(name, obj)
            except Exception:
                missing.append(name)
                continue
            results[root][name] = [kind, summary, signature]
    # Keep NumPy shards small enough to serve independently.
    numpy = results.pop("numpy")
    shards = {"stdlib": {name: row for root in SOURCES[:5] for name, row in results[root].items()},
              "graphics": results["matplotlib"] | results["imageio"]}
    rows = list(numpy.items())
    for index, offset in enumerate(range(0, len(rows), 650)):
        shards[f"numpy-{index}"] = dict(rows[offset:offset + 650])
    for shard, items in shards.items():
        output = DIST / f"lesson-help-{shard}.json"
        output.write_text(json.dumps(items, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    print(f"{len(names) - len(missing)}/{len(names)} available in installed distributions")
    print("Missing:", ", ".join(missing[:80]))


if __name__ == "__main__":
    main()
