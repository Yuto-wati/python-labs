"""Supplement missing browser docstrings using the linked public reference pages.

Requires lxml. Existing runtime documentation is retained.
"""

import concurrent.futures
import json
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from lxml import html

DIST = Path(__file__).resolve().parents[1] / "dist"


def load(url):
    try:
        with urllib.request.urlopen(url, timeout=12) as response:
            return html.fromstring(response.read())
    except (urllib.error.URLError, ValueError, TimeoutError):
        return None


def text(block):
    # text_content preserves the source order of markup and its tails.
    pieces = block.text_content().replace("¶", "")
    return re.sub(r"\n{3,}", "\n\n", pieces).strip()


def entry(tree, name, fragment):
    if tree is None:
        return "", ""
    found = tree.xpath("//*[@id=$anchor]", anchor=fragment) if fragment else []
    if not found:
        found = tree.xpath("//*[@id=$anchor]", anchor=name)
    if not found:
        return "", ""
    block = found[0]
    if block.tag not in ("dt", "dd", "section"):
        ancestors = block.xpath("ancestor::dt[1] | ancestor::dd[1]")
        if ancestors:
            block = ancestors[-1]
    if block.tag == "dt":
        heading = text(block)
        following = block.getnext()
        overloads = [heading]
        while following is not None and following.tag == "dt":
            overloads.append(text(following))
            following = following.getnext()
        doc = text(following) if following is not None and following.tag == "dd" else ""
        match = re.search(r"(\([^\n]*\))", heading)
        display = ("\n".join(overloads) + "\n\n" if len(overloads) > 1 else "") + doc
        return match[1] if match else "", display.strip()
    if block.tag in ("dd", "section"):
        return "", text(block)
    next_block = block.getnext()
    if next_block is not None and next_block.tag in ("dd", "p", "section"):
        return "", text(next_block)
    return "", ""


def main():
    meta = json.loads((DIST / "kinaco-api.json").read_text())
    paths = sorted((DIST / "dictionary-docs").glob("[0-9]*.json"))
    shards = {int(path.stem): json.loads(path.read_text()) for path in paths}
    documented = {name for shard in shards.values() for name in shard}
    rows = []
    for name, _, root, link in meta["items"]:
        if name in documented:
            continue
        url = meta["origins"][root] + link.replace("~", name)
        base, fragment = urllib.parse.urldefrag(url)
        japanese = base.replace("docs.python.org/3/", "docs.python.org/ja/3/") if root == 0 else None
        rows.append((name, base, fragment, japanese))

    urls = sorted({url for _, base, _, ja in rows for url in (base, ja) if url})
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
        pages = dict(zip(urls, pool.map(load, urls)))

    added = 0
    for name, url, fragment, japanese in rows:
        form, doc = entry(pages.get(japanese), name, fragment)
        language = "ja" if re.search(r"[ぁ-んァ-ン]", doc) else "en"
        if not (form or doc):
            form, doc = entry(pages[url], name, fragment)
            language = "en"
        if not (form or doc):
            continue
        index = 0
        for character in name:
            index = (index * 31 + ord(character)) % len(shards)
        shards[index][name] = [form, doc, language, "reference"]
        added += 1
    for path in paths:
        path.write_text(json.dumps(shards[int(path.stem)], ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"Added public reference material for {added}/{len(rows)} unavailable browser entries")


if __name__ == "__main__":
    main()
