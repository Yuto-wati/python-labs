import argparse
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description="Build a lesson index from the app's Pyodide runtime.")
parser.add_argument("--browser-executable", help="Use an installed Chromium browser")
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / "dist"
version = re.search(r"/pyodide/v([^/]+)/", (root / "api-inventory-worker.js").read_text(encoding="utf-8")).group(1)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=root))
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=args.browser_executable)
    page = browser.new_page()
    page.goto(f"http://127.0.0.1:{server.server_port}/api-inventory.html")
    inventory = page.evaluate("""() => new Promise((resolve, reject) => {
      const worker = new Worker("api-inventory-worker.js");
      worker.onerror = reject;
      worker.onmessage = ({data}) => {
        worker.terminate();
        if (data.error) reject(Error(data.error));
        else resolve(data.result);
      };
      worker.postMessage({
        modules: [...new Set(Object.values(inventoryLibraries).flat())],
        packages: ["numpy", "matplotlib", "imageio"]
      });
    })""")
    groups = {}
    keys = {"function": "f", "method": "m", "class": "c", "callable": "o"}
    for name, kind in inventory["rows"]:
        namespace, leaf = name.rsplit(".", 1)
        groups.setdefault(namespace, {}).setdefault(keys[kind], []).append(leaf)
    sets = {}
    packed = []
    for namespace, types in groups.items():
        compact = {kind: sets.setdefault(" ".join(names), len(sets)) for kind, names in types.items()}
        packed.append([namespace, compact])
    out = root / "lesson-runtime-index.json"
    index = {"pyodide": version, "namespaces": packed, "sets": list(sets)}
    out.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
    print(len(inventory["rows"]), out.stat().st_size, "bytes", "skipped:", inventory["skipped"])
    browser.close()
server.shutdown()
