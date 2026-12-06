"""Regression checks for the static research sync report."""

import importlib.util
import json
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
import sys


script = Path(__file__).resolve().parent.parent / "tools/check-research-sync.py"
sys.path.insert(0, str(script.parent))
from plume_source import ANALYSIS_DIRS, PLUME_DIRECTORY, module_sources

spec = importlib.util.spec_from_file_location("research_sync", script)
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)


class ResearchSyncTest(unittest.TestCase):
    def test_source_layout_follows_the_requested_git_revision(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)

            def git(*args):
                return subprocess.check_output(["git", "-C", root, *args], text=True, stderr=subprocess.DEVNULL).strip()

            git("init")
            for directory in reversed(ANALYSIS_DIRS):
                path = root / directory / PLUME_DIRECTORY / "__init__.py"
                path.parent.mkdir(parents=True)
                path.write_text("def main(): return 1\n", encoding="utf-8")
                git("add", ".")
                git("-c", "user.name=Python Lab", "-c", "user.email=tests@example.invalid", "commit", "-m", str(directory))
            for directory, revision in zip(ANALYSIS_DIRS, ("HEAD", "HEAD~1"), strict=True):
                entries = list(module_sources(root, git("rev-parse", revision)))
                self.assertEqual([entry[1] for entry in entries], [str(directory / PLUME_DIRECTORY / "__init__.py")])

    def test_notebook_aliases_relative_imports_and_counts(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)
            analysis = ANALYSIS_DIRS[0]
            modules = analysis / PLUME_DIRECTORY
            (root / modules).mkdir(parents=True)
            (root / sync.SETTINGS / "2").mkdir(parents=True)
            (root / modules / "section.py").write_text(
                "from .fr_paths import result_path as output\noutput('a.png', 1)\n", encoding="utf-8"
            )
            (root / modules / "fr_paths.py").write_text("def result_path(): pass\n", encoding="utf-8")
            notebook = {
                "cells": [
                    {"cell_type": "markdown", "source": "import ignored"},
                    {"cell_type": "code", "source": ["%matplotlib inline\n", "import matplotlib.pyplot as plt\n",
                                                        "from plume.fr_paths import result_path as out\n", "fig, ax = plt.subplots()\n"]},
                    {"cell_type": "code", "source": "ax.pcolormesh([])\nout('a.png', 2)\nout('b.png', 3)"},
                ]
            }
            path = root / analysis / "Fr.ipynb"
            path.write_text(json.dumps(notebook), encoding="utf-8")
            settings = root / sync.SETTINGS / "2" / "settings.py"
            settings.write_text("import numpy as np\nnp.trapezoid([])", encoding="utf-8")
            count, notebooks, modules, usage = sync.research_inventory(root)
            self.assertEqual(count, 4)
            self.assertEqual(notebooks, {"Fr.ipynb"})
            self.assertIn("result_path", modules["plume.fr_paths"])
            self.assertNotIn(("import", "ignored"), usage)
            self.assertEqual(usage["call", "matplotlib.axes.Axes.pcolormesh"][path.relative_to(root).as_posix()], 1)
            self.assertEqual(sum(usage["call", "plume.fr_paths.result_path"].values()), 3)
            self.assertEqual(usage["call", "numpy.trapezoid"][settings.relative_to(root).as_posix()], 1)

    def test_notebook_definition_signatures_and_removed_functions(self):
        notebook = "analysis.ipynb"
        with TemporaryDirectory() as folder:
            root = Path(folder)
            analysis = ANALYSIS_DIRS[1]
            (root / analysis).mkdir(parents=True)
            (root / analysis / notebook).write_text(json.dumps({"cells": [
                {"cell_type": "markdown", "source": "def ignored(): pass"},
                {"cell_type": "code", "source":
                    "def fetch(case, *, draw=True): pass\ndef extra(value): pass\n"
                    "class Example:\n    def method(self): pass"},
                {"cell_type": "code", "source": "def same(n, /): pass"}
            ]}), encoding="utf-8")
            research = sync.notebook_definitions(root)
        self.assertEqual(research[notebook, "fetch"], {(2, "(case, *, draw=True)")})
        self.assertNotIn((notebook, "method"), research)
        lessons = sync.lesson_notebook_definitions([
            {"id": "call-fetch", "notebook": notebook, "fixture": "def fetch(case): pass",
             "data": ["fetch"] + [""] * 10},
            {"id": "call-removed", "notebook": notebook, "fixture": "def gone(): pass",
             "data": ["gone"] + [""] * 10},
            {"id": "kinaco-fr-example", "notebook": {"file": notebook, "functions": ["same"]},
             "fixture": "def same(n, /): pass\ndef helper(): pass", "data": [""] * 11}
        ], research)
        missing, changed, removed, matching = sync.notebook_differences(research, lessons)
        self.assertEqual(missing, [("extra", "(value)", notebook, 2)])
        self.assertEqual(changed, [("fetch", notebook, "(case, *, draw=True) (セル2)", "(case)", "call-fetch")])
        self.assertEqual(removed, [("gone", "()", notebook, "call-removed")])
        self.assertEqual(matching, [("same", "(n, /)", notebook, 3, "kinaco-fr-example")])

    def test_private_research_names(self):
        self.assertTrue(sync.is_private_plume("plume.salinity_budget._vertical_flux"))
        self.assertFalse(sync.is_private_plume("plume.salinity_budget.vertical_flux"))
        self.assertFalse(sync.is_private_plume("plume._helpers.public"))
        self.assertFalse(sync.is_private_plume("numpy._private"))

    def test_stale_notebook_module_and_members(self):
        text = "Fr.ipynb ENTRAINMENT.ipynb plume.fr_paths.result_path plume.removed plume.__file__ plume.fr_paths.__name__ from plume.fr_paths import old_name"
        self.assertEqual(
            set(sync.obsolete_names(text, {"Fr.ipynb"}, {"plume.fr_paths": {"result_path"}})),
            {("Notebook", "ENTRAINMENT.ipynb"), ("モジュール", "plume.removed"), ("メンバー", "plume.fr_paths.old_name")},
        )


if __name__ == "__main__":
    unittest.main()
