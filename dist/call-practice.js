/* research-history: Richardson_analysis.ipynb, velocity_analysis.ipynb */
const callPracticeChapters = [
  {
    "name": "Python組み込みと文字列",
    "entries": [
      {
        "id": "call-ce953a0eb08246",
        "data": [
          "print",
          "print() を練習",
          "流速と単位を同じ行に表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>print(0.2, &#x27;m/s&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>print(f&#x27;保存先: {folder}&#x27;)</code></li><li><code>print(f&#x27;Richardson/{view}: {i + 1}/{len(stamps)}  {stamp}&#x27;)</code></li><li><code>print(f&#x27;{variable}/{view}: {i + 1}/{len(stamps)}  {stamp}&#x27;)</code></li></ul></details>",
          "流速と単位を同じ行に表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず print に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(0.2, \"m/s\")",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 流速と単位を同じ行に表示する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(0.2, \"m/s\")"
        ]
      },
      {
        "id": "call-78da4a596a88bc",
        "data": [
          "abs",
          "abs() を練習",
          "負の流速から大きさを求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>abs(-0.3)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>abs(mean_v)</code></li></ul></details>",
          "負の流速から大きさを求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず abs に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(abs(-0.3))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 負の流速から大きさを求める。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(abs(-0.3))"
        ]
      },
      {
        "id": "call-5ef5ef0364b693",
        "data": [
          "all",
          "all() を練習",
          "時刻文字列の全ての文字が数字か判定する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>all((c.isdigit() for c in stamp))</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>all((c.isdigit() or c == &#x27;_&#x27; for c in stamp))</code></li></ul></details>",
          "時刻文字列の全ての文字が数字か判定する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず all に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(all(c.isdigit() for c in stamp))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 時刻文字列の全ての文字が数字か判定する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(all(c.isdigit() for c in stamp))"
        ]
      },
      {
        "id": "call-6da88c34ba124c",
        "data": [
          "int",
          "int() を練習",
          "ゼロ埋めされた時刻を整数に変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>int(stamp)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>int(np.prod(shape))</code></li><li><code>int(np.sum(np.isfinite(s2) &amp; (s2 &lt; 0)))</code></li><li><code>int(np.sum(np.isfinite(s2) &amp; (s2 &gt;= 0) &amp; (s2 &lt;= SHEAR2_MIN)))</code></li></ul></details>",
          "ゼロ埋めされた時刻を整数に変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず int に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(int(stamp))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# ゼロ埋めされた時刻を整数に変換する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(int(stamp))"
        ]
      },
      {
        "id": "call-76a7e234dc54e9",
        "data": [
          "float",
          "float() を練習",
          "文字列で与えた流速を小数に変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>float(&#x27;0.35&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（9通り）</summary><ul><li><code>float(finite.max())</code></li><li><code>float(finite.min())</code></li><li><code>float(finite.mean())</code></li><li><code>float(areas[wet].sum())</code></li><li><code>float(areas[valid].sum())</code></li><li><code>float(np.mean(finite &lt; 0))</code></li><li><code>float(np.sum(values[valid] * areas[valid]))</code></li><li><code>float(np.sum(values[valid] * areas[valid]) / wet_area)</code></li><li><code>float(np.mean((finite &gt;= 0) &amp; (finite &lt; RI_REFERENCE)))</code></li></ul></details>",
          "文字列で与えた流速を小数に変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず float に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(float(\"0.35\"))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 文字列で与えた流速を小数に変換する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(float(\"0.35\"))"
        ]
      },
      {
        "id": "call-8c25cb3686462e",
        "data": [
          "str",
          "str() を練習",
          "時刻番号を名前に付けられる文字列に変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>str(20)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（4通り）</summary><ul><li><code>str(KINACO_PYTHON_DIR)</code></li><li><code>str(CASE_DIR.resolve())</code></li><li><code>str(CASE_DIR / &#x27;RUNINFO&#x27;)</code></li><li><code>str(folder / &#x27;gif&#x27; / f&#x27;{variable}.gif&#x27;)</code></li></ul></details>",
          "時刻番号を名前に付けられる文字列に変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず str に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(\"S.\" + str(20))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 時刻番号を名前に付けられる文字列に変換する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(\"S.\" + str(20))"
        ]
      },
      {
        "id": "call-6ab47d70854a8c",
        "data": [
          "dict",
          "dict() を練習",
          "格子設定を辞書にコピーし、元と比較する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>dict(geo)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>dict(geo)</code></li></ul></details>",
          "格子設定を辞書にコピーし、元と比較する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず dict に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(dict(geo))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 格子設定を辞書にコピーし、元と比較する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(dict(geo))"
        ]
      },
      {
        "id": "call-a330395cc0a53a",
        "data": [
          "list",
          "list() を練習",
          "辞書のキーをCSVの列名リストに変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>list(geo)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>list(rows[0])</code></li></ul></details>",
          "辞書のキーをCSVの列名リストに変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず list に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(list(geo))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 辞書のキーをCSVの列名リストに変換する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(list(geo))"
        ]
      },
      {
        "id": "call-71fa9faaa6f884",
        "data": [
          "len",
          "len() を練習",
          "時刻一覧の件数を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>len(stamps)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>len(prefix)</code></li><li><code>len(stamps)</code></li></ul></details>",
          "時刻一覧の件数を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず len に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(len(stamps))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 時刻一覧の件数を表示する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(len(stamps))"
        ]
      },
      {
        "id": "call-94826c502928b9",
        "data": [
          "enumerate",
          "enumerate() を練習",
          "0から始まる処理番号と時刻を組にする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>enumerate(stamps)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>enumerate(stamps)</code></li></ul></details>",
          "0から始まる処理番号と時刻を組にする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず enumerate に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(list(enumerate(stamps)))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 0から始まる処理番号と時刻を組にする。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(list(enumerate(stamps)))"
        ]
      },
      {
        "id": "call-db8cf3338c2984",
        "data": [
          "sorted",
          "sorted() を練習",
          "数字の文字列を整数値の昇順に並べる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>sorted(stamps, key=int)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>sorted(files)</code></li><li><code>sorted(n_files.keys() - s_files.keys())</code></li><li><code>sorted(s_files.keys() - n_files.keys())</code></li></ul></details>",
          "数字の文字列を整数値の昇順に並べる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず sorted に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(stamps, key=int))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 数字の文字列を整数値の昇順に並べる。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(stamps, key=int))"
        ]
      },
      {
        "id": "call-03fdb065d956f3",
        "data": [
          "slice",
          "slice() を練習",
          "時刻の先頭2件を指定する範囲を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>slice(0, 2)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>slice(None)</code></li></ul></details>",
          "時刻の先頭2件を指定する範囲を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず slice に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(stamps[slice(0, 2)])",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 時刻の先頭2件を指定する範囲を作る。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(stamps[slice(0, 2)])"
        ]
      },
      {
        "id": "call-7c40dc7dfb0d02",
        "data": [
          "getattr",
          "getattr() を練習",
          "軸名から属性名を組み立ててセル幅を取得する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>getattr(run, f&#x27;delta_{axis}&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>getattr(run, f&#x27;delta_{axis}&#x27;)</code></li></ul></details>",
          "軸名から属性名を組み立ててセル幅を取得する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず getattr に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(getattr(run, f\"delta_{axis}\"))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 軸名から属性名を組み立ててセル幅を取得する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(getattr(run, f\"delta_{axis}\"))"
        ]
      },
      {
        "id": "call-5a4108feac8250",
        "data": [
          "axis.upper",
          "axis.upper() を練習",
          "軸名を大文字にして出力名に利用する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>axis.upper()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>axis.upper()</code></li></ul></details>",
          "軸名を大文字にして出力名に利用する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず axis.upper に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(\"METRIC_\" + axis.upper())",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 軸名を大文字にして出力名に利用する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(\"METRIC_\" + axis.upper())"
        ]
      },
      {
        "id": "call-b8ccd10c6abcb3",
        "data": [
          "c.isdigit",
          "c.isdigit() を練習",
          "1文字が数字か確かめる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>c.isdigit()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>c.isdigit()</code></li></ul></details>",
          "1文字が数字か確かめる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず c.isdigit に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(c.isdigit())",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 1文字が数字か確かめる。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(c.isdigit())"
        ]
      },
      {
        "id": "call-09ceea15624bc7",
        "data": [
          "stamp[0].isdigit",
          "stamp[0].isdigit() を練習",
          "時刻ラベルの先頭が数字か確かめる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>stamp[0].isdigit()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>stamp[0].isdigit()</code></li></ul></details>",
          "時刻ラベルの先頭が数字か確かめる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず stamp[0].isdigit に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(stamp[0].isdigit())",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 時刻ラベルの先頭が数字か確かめる。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(stamp[0].isdigit())"
        ]
      },
      {
        "id": "call-9d051d8eec3e84",
        "data": [
          "n_files.keys",
          "n_files.keys() を練習",
          "浮力振動数のファイル辞書から時刻の集合を取得する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>n_files.keys()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>n_files.keys()</code></li></ul></details>",
          "浮力振動数のファイル辞書から時刻の集合を取得する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず n_files.keys に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(n_files.keys()))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 浮力振動数のファイル辞書から時刻の集合を取得する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(n_files.keys()))"
        ]
      },
      {
        "id": "call-3a0e14a9460269",
        "data": [
          "s_files.keys",
          "s_files.keys() を練習",
          "シアのファイルに含まれる時刻を調べ、共通時刻を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>s_files.keys()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>s_files.keys()</code></li></ul></details>",
          "シアのファイルに含まれる時刻を調べ、共通時刻を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず s_files.keys に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(s_files.keys() & set(n_files)))",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# シアのファイルに含まれる時刻を調べ、共通時刻を表示する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nprint(sorted(s_files.keys() & set(n_files)))"
        ]
      },
      {
        "id": "call-d0674daf5f43c4",
        "data": [
          "fields.items",
          "fields.items() を練習",
          "変数名と値を対にしてループで表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fields.items()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>fields.items()</code></li></ul></details>",
          "変数名と値を対にしてループで表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fields.items に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nfor name, value in fields.items():\n    print(name, value)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 変数名と値を対にしてループで表示する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nfor name, value in fields.items():\n    print(name, value)"
        ]
      },
      {
        "id": "call-daff17519e0b3e",
        "data": [
          "rows.append",
          "rows.append() を練習",
          "集計結果を既存の行リストに1件追加する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>rows.append(row)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>rows.append(row)</code></li><li><code>rows.append(summary_row(i, stamp, values))</code></li><li><code>rows.append(summary_row(i, stamp, gradient))</code></li></ul></details>",
          "集計結果を既存の行リストに1件追加する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず rows.append に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nrows.append(row)\nprint(rows)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 集計結果を既存の行リストに1件追加する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nrows.append(row)\nprint(rows)"
        ]
      },
      {
        "id": "call-970b827b16ddfb",
        "data": [
          "rows[variable].append",
          "rows[variable].append() を練習",
          "変数名で選んだ行リストに集計結果を1件追加する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>rows[variable].append(row)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>rows[variable].append(row)</code></li></ul></details>",
          "変数名で選んだ行リストに集計結果を1件追加する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず rows[variable].append に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\nrows = {\"V\": []}\n\nrows[variable].append(row)\nprint(rows)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\nrows = {\"V\": []}\n\n# 変数名で選んだ行リストに集計結果を1件追加する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\nrows = {\"V\": []}\n\nrows[variable].append(row)\nprint(rows)"
        ]
      },
      {
        "id": "call-94f442f9c1283b",
        "data": [
          "sys.path.append",
          "sys.path.append() を練習",
          "模擬モジュールのあるフォルダを検索パスに追加し、最後に戻す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>sys.path.append(module_dir)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>sys.path.append(module_dir)</code></li></ul></details>",
          "模擬モジュールのあるフォルダを検索パスに追加し、最後に戻す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず sys.path.append に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nsys.path.append(module_dir)\nprint(sys.path.pop() == module_dir)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 模擬モジュールのあるフォルダを検索パスに追加し、最後に戻す。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\nsys.path.append(module_dir)\nprint(sys.path.pop() == module_dir)"
        ]
      },
      {
        "id": "call-27d40bea304b25",
        "data": [
          "FileNotFoundError",
          "FileNotFoundError() を練習",
          "必須ファイルがない状況を例外で表し、呼び出し側で捕捉する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>FileNotFoundError(&#x27;RUNINFO が見つかりません&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>FileNotFoundError(f&#x27;{CASE_DIR / variable}: 生の出力がありません&#x27;)</code></li><li><code>FileNotFoundError(f&#x27;{CASE_DIR}: RUNINFOがありません。CASE_DIRを実験フォルダへ変更してください&#x27;)</code></li></ul></details>",
          "必須ファイルがない状況を例外で表し、呼び出し側で捕捉する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず FileNotFoundError に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\ntry:\n    raise FileNotFoundError(\"RUNINFO が見つかりません\")\nexcept FileNotFoundError as error:\n    print(error)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 必須ファイルがない状況を例外で表し、呼び出し側で捕捉する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\ntry:\n    raise FileNotFoundError(\"RUNINFO が見つかりません\")\nexcept FileNotFoundError as error:\n    print(error)"
        ]
      },
      {
        "id": "call-b6276ba72bbc50",
        "data": [
          "ValueError",
          "ValueError() を練習",
          "範囲外の添字を例外で報告し、呼び出し側で捕捉する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ValueError(&#x27;y の添字が範囲外です&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（25通り）</summary><ul><li><code>ValueError(&#x27;正側の隣接セルが必要です&#x27;)</code></li><li><code>ValueError(&#x27;負側の隣接セルが必要です&#x27;)</code></li><li><code>ValueError(&#x27;処理対象の時刻がありません&#x27;)</code></li><li><code>ValueError(&#x27;指定範囲に水域がありません&#x27;)</code></li><li><code>ValueError(&#x27;FPSは正の値にしてください&#x27;)</code></li><li><code>ValueError(&#x27;SSHはsurface表示のみ&#x27;)</code></li><li><code>ValueError(&#x27;河口の指定範囲を確認してください&#x27;)</code></li><li><code>ValueError(f&#x27;未知のview: {view}&#x27;)</code></li><li><code>ValueError(&#x27;乱流関連の4変数から選んでください&#x27;)</code></li><li><code>ValueError(&#x27;MOUTH_V_FACEを確認してください&#x27;)</code></li><li><code>ValueError(f&#x27;{axis}方向のセル幅に異常があります&#x27;)</code></li><li><code>ValueError(f&#x27;{variable}: 表示範囲が不正です&#x27;)</code></li><li><code>ValueError(&#x27;SHEAR2_MINは有限の0以上の値にしてください&#x27;)</code></li><li><code>ValueError(&#x27;X_INDEX / SURFACE_INDEXが範囲外です&#x27;)</code></li><li><code>ValueError(f&#x27;GRID_LAYOUT[{variable}]が不正です&#x27;)</code></li><li><code>ValueError(&#x27;G_PRIMEとMOUTH_DEPTHは正の有限値が必要です&#x27;)</code></li><li><code>ValueError(f&#x27;{variable}: logの表示範囲は正にしてください&#x27;)</code></li><li><code>ValueError(&#x27;ACTIVE_VARIABLESはU V Wから選んでください&#x27;)</code></li><li><code>ValueError(&#x27;BFREQ2、SFREQ2、Riは同じ格子配置を指定してください&#x27;)</code></li><li><code>ValueError(f&#x27;delta_{axis}: 要素数が{count}ではありません&#x27;)</code></li><li><code>ValueError(f&#x27;{path.name}: 要素数を確認してください ({data.size})&#x27;)</code></li><li><code>ValueError(f&#x27;{variable}: symlogは対称範囲と正のlinthreshを設定してください&#x27;)</code></li><li><code>ValueError(f&#x27;{path.name}は二次元的に変化します。直交した1D実座標に分離できません。曲線座標用の描画が必要です。&#x27;)</code></li><li><code>ValueError(f&#x27;{path.name}: サイズ不一致 expected={expected}, actual={path.stat().st_size}&#x27;)</code></li><li><code>ValueError(f&#x27;時刻不一致。SFREQ2にない: {sorted(n_files.keys() - s_files.keys())[:5]}, BFREQ2にない: {sorted(s_files.keys() - n_files.keys())[:5]}&#x27;)</code></li></ul></details>",
          "範囲外の添字を例外で報告し、呼び出し側で捕捉する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ValueError に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\ntry:\n    raise ValueError(\"y の添字が範囲外です\")\nexcept ValueError as error:\n    print(error)",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\n# 範囲外の添字を例外で報告し、呼び出し側で捕捉する。\n",
          "from types import SimpleNamespace\nimport sys\n\nstamps = [\"020\", \"007\", \"100\"]\nstamp = stamps[1]\naxis = \"x\"\nc = \"7\"\nrun = SimpleNamespace(delta_x=2.0)\ngeo = {\"dx\": 2.0, \"dy\": 3.0}\nn_files = {\"000\": \"BFREQ2.000\", \"010\": \"BFREQ2.010\"}\ns_files = {\"010\": \"SFREQ2.010\", \"020\": \"SFREQ2.020\"}\nfields = {\"S\": 32, \"V\": 0.2}\nrow = {\"step\": 0, \"value\": 0.2}\nrows = []\nvariable = \"V\"\nmodule_dir = \"demo_modules\"\n\ntry:\n    raise ValueError(\"y の添字が範囲外です\")\nexcept ValueError as error:\n    print(error)"
        ]
      }
    ]
  },
  {
    "name": "Path・JSON・CSV",
    "entries": [
      {
        "id": "call-62fa5a5b0d3c31",
        "data": [
          "Path",
          "Path() を練習",
          "文字列から相対パスを作り、ファイル名部分を得る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>Path(&#x27;demo/RUNINFO&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>Path(&#x27;/path/to/kinaco/python&#x27;)</code></li></ul></details>",
          "文字列から相対パスを作り、ファイル名部分を得る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず Path に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(Path(\"demo/RUNINFO\").name)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 文字列から相対パスを作り、ファイル名部分を得る。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(Path(\"demo/RUNINFO\").name)"
        ]
      },
      {
        "id": "call-941d3828074a5c",
        "data": [
          "Path.cwd",
          "Path.cwd() を練習",
          "作業フォルダを取得して絶対パスか確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>Path.cwd()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>Path.cwd()</code></li></ul></details>",
          "作業フォルダを取得して絶対パスか確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず Path.cwd に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(Path.cwd().is_absolute())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 作業フォルダを取得して絶対パスか確認する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(Path.cwd().is_absolute())"
        ]
      },
      {
        "id": "call-0c99fba6430731",
        "data": [
          "CASE_DIR.resolve",
          "CASE_DIR.resolve() を練習",
          "実験フォルダを絶対パスに変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>CASE_DIR.resolve()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>CASE_DIR.resolve()</code></li></ul></details>",
          "実験フォルダを絶対パスに変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず CASE_DIR.resolve に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(CASE_DIR.resolve().name)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 実験フォルダを絶対パスに変換する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(CASE_DIR.resolve().name)"
        ]
      },
      {
        "id": "call-909c080d24ad44",
        "data": [
          "(CASE_DIR / 'RUNINFO').is_file",
          "(CASE_DIR / 'RUNINFO').is_file() を練習",
          "フォルダ内のRUNINFOが通常のファイルか確かめる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(CASE_DIR / &#x27;RUNINFO&#x27;).is_file()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>(CASE_DIR / &#x27;RUNINFO&#x27;).is_file()</code></li></ul></details>",
          "フォルダ内のRUNINFOが通常のファイルか確かめる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (CASE_DIR / 'RUNINFO').is_file に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint((CASE_DIR / \"RUNINFO\").is_file())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# フォルダ内のRUNINFOが通常のファイルか確かめる。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint((CASE_DIR / \"RUNINFO\").is_file())"
        ]
      },
      {
        "id": "call-4564f84aa87d99",
        "data": [
          "(CASE_DIR / variable).glob",
          "(CASE_DIR / variable).glob() を練習",
          "Sフォルダから S. で始まるファイルを探す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(CASE_DIR / variable).glob(&#x27;S.*&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>(CASE_DIR / variable).glob(prefix + &#x27;*&#x27;)</code></li></ul></details>",
          "Sフォルダから S. で始まるファイルを探す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (CASE_DIR / variable).glob に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(sorted(p.name for p in (CASE_DIR / variable).glob(\"S.*\")))",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# Sフォルダから S. で始まるファイルを探す。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(sorted(p.name for p in (CASE_DIR / variable).glob(\"S.*\")))"
        ]
      },
      {
        "id": "call-9e6da695c284ad",
        "data": [
          "path.exists",
          "path.exists() を練習",
          "ファイルやディレクトリが存在するか調べる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>path.exists()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>path.exists()</code></li></ul></details>",
          "ファイルやディレクトリが存在するか調べる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず path.exists に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.exists())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# ファイルやディレクトリが存在するか調べる。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.exists())"
        ]
      },
      {
        "id": "call-2c52a90bb34364",
        "data": [
          "path.is_file",
          "path.is_file() を練習",
          "存在する対象がファイルか確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>path.is_file()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>path.is_file()</code></li></ul></details>",
          "存在する対象がファイルか確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず path.is_file に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.is_file())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 存在する対象がファイルか確認する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.is_file())"
        ]
      },
      {
        "id": "call-54da39e5916b94",
        "data": [
          "path.stat",
          "path.stat() を練習",
          "ファイルのバイト数を取得する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>path.stat()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>path.stat()</code></li></ul></details>",
          "ファイルのバイト数を取得する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず path.stat に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.stat().st_size)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# ファイルのバイト数を取得する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(path.stat().st_size)"
        ]
      },
      {
        "id": "call-f65a654e342589",
        "data": [
          "folder.mkdir",
          "folder.mkdir() を練習",
          "親フォルダごと出力フォルダを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>folder.mkdir(parents=True, exist_ok=True)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>folder.mkdir(parents=True, exist_ok=True)</code></li></ul></details>",
          "親フォルダごと出力フォルダを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず folder.mkdir に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nfolder.mkdir(parents=True, exist_ok=True)\nprint(folder.is_dir())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 親フォルダごと出力フォルダを作る。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nfolder.mkdir(parents=True, exist_ok=True)\nprint(folder.is_dir())"
        ]
      },
      {
        "id": "call-4e5144c0893b6c",
        "data": [
          "(folder / kind).mkdir",
          "(folder / kind).mkdir() を練習",
          "出力形式別のサブフォルダを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(folder / kind).mkdir(parents=True, exist_ok=True)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>(folder / kind).mkdir(parents=True, exist_ok=True)</code></li></ul></details>",
          "出力形式別のサブフォルダを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (folder / kind).mkdir に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n(folder / kind).mkdir(parents=True, exist_ok=True)\nprint((folder / kind).is_dir())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 出力形式別のサブフォルダを作る。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n(folder / kind).mkdir(parents=True, exist_ok=True)\nprint((folder / kind).is_dir())"
        ]
      },
      {
        "id": "call-5665e2226fbd01",
        "data": [
          "(folder / 'csv' / 'summary.csv').open",
          "(folder / 'csv' / 'summary.csv').open() を練習",
          "集計用CSVを開き、ヘッダーを書いて閉じる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(folder / &#x27;csv&#x27; / &#x27;summary.csv&#x27;).open(&#x27;w&#x27;, newline=&#x27;&#x27;, encoding=&#x27;utf-8&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>(folder / &#x27;csv&#x27; / &#x27;summary.csv&#x27;).open(&#x27;w&#x27;, newline=&#x27;&#x27;)</code></li></ul></details>",
          "集計用CSVを開き、ヘッダーを書いて閉じる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (folder / 'csv' / 'summary.csv').open に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith (folder / \"csv\" / \"summary.csv\").open(\"w\", newline=\"\", encoding=\"utf-8\") as file:\n    print(\"step,value\", file=file)\nprint((folder / \"csv\" / \"summary.csv\").read_text().strip())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 集計用CSVを開き、ヘッダーを書いて閉じる。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith (folder / \"csv\" / \"summary.csv\").open(\"w\", newline=\"\", encoding=\"utf-8\") as file:\n    print(\"step,value\", file=file)\nprint((folder / \"csv\" / \"summary.csv\").read_text().strip())"
        ]
      },
      {
        "id": "call-8daa88f1572045",
        "data": [
          "(folder / 'csv' / 'mouth_velocity.csv').open",
          "(folder / 'csv' / 'mouth_velocity.csv').open() を練習",
          "流速用CSVを開き、流速の行を保存する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(folder / &#x27;csv&#x27; / &#x27;mouth_velocity.csv&#x27;).open(&#x27;w&#x27;, newline=&#x27;&#x27;, encoding=&#x27;utf-8&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>(folder / &#x27;csv&#x27; / &#x27;mouth_velocity.csv&#x27;).open(&#x27;w&#x27;, newline=&#x27;&#x27;)</code></li></ul></details>",
          "流速用CSVを開き、流速の行を保存する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (folder / 'csv' / 'mouth_velocity.csv').open に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith (folder / \"csv\" / \"mouth_velocity.csv\").open(\"w\", newline=\"\", encoding=\"utf-8\") as file:\n    print(\"0,0.2\", file=file)\nprint((folder / \"csv\" / \"mouth_velocity.csv\").read_text().strip())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 流速用CSVを開き、流速の行を保存する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith (folder / \"csv\" / \"mouth_velocity.csv\").open(\"w\", newline=\"\", encoding=\"utf-8\") as file:\n    print(\"0,0.2\", file=file)\nprint((folder / \"csv\" / \"mouth_velocity.csv\").read_text().strip())"
        ]
      },
      {
        "id": "call-2bcde1c76a6df2",
        "data": [
          "(folder / 'metadata.json').write_text",
          "(folder / 'metadata.json').write_text() を練習",
          "日本語のメタデータをJSONファイルに保存する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>(folder / &#x27;metadata.json&#x27;).write_text(json.dumps(metadata, ensure_ascii=False), encoding=&#x27;utf-8&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>(folder / &#x27;metadata.json&#x27;).write_text(json.dumps(metadata, ensure_ascii=False, indent=2))</code></li><li><code>(folder / &#x27;metadata.json&#x27;).write_text(json.dumps({&#x27;case_dir&#x27;: str(CASE_DIR.resolve()), &#x27;x_range&#x27;: [x0, x1], &#x27;z_range&#x27;: [z0, z1], &#x27;y_index&#x27;: j, &#x27;v_face&#x27;: MOUTH_V_FACE, &#x27;g_prime&#x27;: G_PRIME, &#x27;mouth_depth&#x27;: MOUTH_DEPTH, &#x27;area&#x27;: &#x27;fixed reference dx*dz; no SSH/partial-cell correction&#x27;, &#x27;note&#x27;: &#x27;Confirm raw V face position; output is not a verified model-integrated discharge&#x27;}, ensure_ascii=False, indent=2))</code></li></ul></details>",
          "日本語のメタデータをJSONファイルに保存する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず (folder / 'metadata.json').write_text に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n(folder / \"metadata.json\").write_text(json.dumps(metadata, ensure_ascii=False), encoding=\"utf-8\")\nprint((folder / \"metadata.json\").read_text(encoding=\"utf-8\"))",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 日本語のメタデータをJSONファイルに保存する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n(folder / \"metadata.json\").write_text(json.dumps(metadata, ensure_ascii=False), encoding=\"utf-8\")\nprint((folder / \"metadata.json\").read_text(encoding=\"utf-8\"))"
        ]
      },
      {
        "id": "call-ae23da37330152",
        "data": [
          "json.dumps",
          "json.dumps() を練習",
          "辞書を日本語が読める整形済みJSONに変換する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>json.dumps(metadata, ensure_ascii=False, indent=2)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>json.dumps(metadata, ensure_ascii=False, indent=2)</code></li><li><code>json.dumps({&#x27;case_dir&#x27;: str(CASE_DIR.resolve()), &#x27;x_range&#x27;: [x0, x1], &#x27;z_range&#x27;: [z0, z1], &#x27;y_index&#x27;: j, &#x27;v_face&#x27;: MOUTH_V_FACE, &#x27;g_prime&#x27;: G_PRIME, &#x27;mouth_depth&#x27;: MOUTH_DEPTH, &#x27;area&#x27;: &#x27;fixed reference dx*dz; no SSH/partial-cell correction&#x27;, &#x27;note&#x27;: &#x27;Confirm raw V face position; output is not a verified model-integrated discharge&#x27;}, ensure_ascii=False, indent=2)</code></li></ul></details>",
          "辞書を日本語が読める整形済みJSONに変換する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず json.dumps に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(json.dumps(metadata, ensure_ascii=False, indent=2))",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 辞書を日本語が読める整形済みJSONに変換する。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nprint(json.dumps(metadata, ensure_ascii=False, indent=2))"
        ]
      },
      {
        "id": "call-2f1a37656a013d",
        "data": [
          "csv.DictWriter",
          "csv.DictWriter() を練習",
          "辞書の列を指定してCSVライターを作り、1行書く。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>csv.DictWriter(file, fieldnames=[&#x27;step&#x27;, &#x27;value&#x27;])</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>csv.DictWriter(f, fieldnames=list(rows[0]))</code></li></ul></details>",
          "辞書の列を指定してCSVライターを作り、1行書く。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず csv.DictWriter に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\nwriter.writerow(row)\nprint(file.getvalue().strip())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 辞書の列を指定してCSVライターを作り、1行書く。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\nwriter.writerow(row)\nprint(file.getvalue().strip())"
        ]
      },
      {
        "id": "call-242f03c4e4ffb9",
        "data": [
          "writer.writeheader",
          "writer.writeheader() を練習",
          "CSVライターに列名の行を書かせる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>writer.writeheader()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>writer.writeheader()</code></li></ul></details>",
          "CSVライターに列名の行を書かせる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず writer.writeheader に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter.writeheader()\nprint(file.getvalue().strip())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# CSVライターに列名の行を書かせる。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter.writeheader()\nprint(file.getvalue().strip())"
        ]
      },
      {
        "id": "call-994812163ae853",
        "data": [
          "writer.writerows",
          "writer.writerows() を練習",
          "複数の辞書をCSVの行としてまとめて書く。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>writer.writerows(rows)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>writer.writerows(rows)</code></li></ul></details>",
          "複数の辞書をCSVの行としてまとめて書く。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず writer.writerows に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter.writerows(rows)\nprint(file.getvalue().strip())",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 複数の辞書をCSVの行としてまとめて書く。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwriter.writerows(rows)\nprint(file.getvalue().strip())"
        ]
      },
      {
        "id": "call-aeba088e53ce5e",
        "data": [
          "ExitStack",
          "ExitStack() を練習",
          "複数のリソースを扱う with ブロックを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ExitStack()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ExitStack()</code></li></ul></details>",
          "複数のリソースを扱う with ブロックを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ExitStack に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith ExitStack() as stack:\n    print(type(stack).__name__)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 複数のリソースを扱う with ブロックを作る。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith ExitStack() as stack:\n    print(type(stack).__name__)"
        ]
      },
      {
        "id": "call-756842ba2cdd22",
        "data": [
          "stack.enter_context",
          "stack.enter_context() を練習",
          "開いたメモリ上のファイルをスタックに登録して自動で閉じる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>stack.enter_context(StringIO())</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>stack.enter_context(writer_for(folders[v], v))</code></li></ul></details>",
          "開いたメモリ上のファイルをスタックに登録して自動で閉じる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず stack.enter_context に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith ExitStack() as stack:\n    resource = stack.enter_context(StringIO())\n    resource.write(\"集計\")\nprint(resource.closed)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 開いたメモリ上のファイルをスタックに登録して自動で閉じる。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith ExitStack() as stack:\n    resource = stack.enter_context(StringIO())\n    resource.write(\"集計\")\nprint(resource.closed)"
        ]
      },
      {
        "id": "call-95fc76d1cb72f0",
        "data": [
          "nullcontext",
          "nullcontext() を練習",
          "出力が不要なとき、with に渡せる処理なしのコンテキストを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>nullcontext(None)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>nullcontext(None)</code></li></ul></details>",
          "出力が不要なとき、with に渡せる処理なしのコンテキストを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず nullcontext に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith nullcontext(None) as writer:\n    print(writer is None)",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\n# 出力が不要なとき、with に渡せる処理なしのコンテキストを作る。\n",
          "from pathlib import Path\nfrom contextlib import ExitStack, nullcontext\nfrom io import StringIO\nimport csv\nimport json\n\nCASE_DIR = Path(\"practice_case\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text(\"demo\", encoding=\"utf-8\")\nvariable = \"S\"\n(CASE_DIR / variable).mkdir(exist_ok=True)\n(CASE_DIR / variable / \"S.000\").touch()\npath = CASE_DIR / \"RUNINFO\"\nfolder = CASE_DIR / \"output\"\nkind = \"png\"\n(folder / \"csv\").mkdir(parents=True, exist_ok=True)\nmetadata = {\"地点\": \"河口\", \"view\": \"cross\"}\nfile = StringIO()\nrow = {\"step\": 0, \"value\": 0.2}\nrows = [row, {\"step\": 1, \"value\": 0.3}]\nwriter = csv.DictWriter(file, fieldnames=[\"step\", \"value\"])\n\nwith nullcontext(None) as writer:\n    print(writer is None)"
        ]
      }
    ]
  },
  {
    "name": "NumPyの配列と計算",
    "entries": [
      {
        "id": "call-21421b5bb05552",
        "data": [
          "np.arange",
          "np.arange() を練習",
          "格子の添字0から3を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.arange(4)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>np.arange(nx)</code></li><li><code>np.arange(ny)</code></li><li><code>np.arange(nz)</code></li></ul></details>",
          "格子の添字0から3を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.arange に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.arange(4))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 格子の添字0から3を作る。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.arange(4))"
        ]
      },
      {
        "id": "call-ff0380753c39c3",
        "data": [
          "np.array",
          "np.array() を練習",
          "読み込んだ値を独立した浮動小数点の配列にする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.array(raw, dtype=float, copy=True)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（7通り）</summary><ul><li><code>np.array(raw, dtype=float, copy=True)</code></li><li><code>np.array(raw_mask[z0:z1, j, x0:x1] != 0)</code></li><li><code>np.array(raw[:, :, X_INDEX] != 0, copy=True)</code></li><li><code>np.array(raw[SURFACE_INDEX] != 0, copy=True)</code></li><li><code>np.array(raw[:, :, X_INDEX], dtype=float, copy=True)</code></li><li><code>np.array(raw[SURFACE_INDEX], dtype=float, copy=True)</code></li><li><code>np.array(raw[z0:z1, j, x0:x1], dtype=float, copy=True)</code></li></ul></details>",
          "読み込んだ値を独立した浮動小数点の配列にする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.array に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.array(raw, dtype=float, copy=True))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 読み込んだ値を独立した浮動小数点の配列にする。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.array(raw, dtype=float, copy=True))"
        ]
      },
      {
        "id": "call-bbfdc8a9689c53",
        "data": [
          "np.asarray",
          "np.asarray() を練習",
          "時刻一覧をNumPyの配列にする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.asarray(stamps)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>np.asarray(stamps)</code></li><li><code>np.asarray(fig.canvas.buffer_rgba())</code></li><li><code>np.asarray(getattr(run, f&#x27;delta_{axis}&#x27;), dtype=float)</code></li></ul></details>",
          "時刻一覧をNumPyの配列にする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.asarray に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.asarray(stamps))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 時刻一覧をNumPyの配列にする。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.asarray(stamps))"
        ]
      },
      {
        "id": "call-ff08c72b46d0e3",
        "data": [
          "np.asarray(getattr(run, f'delta_{axis}'), dtype=float).reshape",
          "np.asarray(getattr(run, f'delta_{axis}'), dtype=float).reshape() を練習",
          "指定した軸の格子幅を属性から取り出し、1次元に整える。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.asarray(getattr(run, f&#x27;delta_{axis}&#x27;), dtype=float).reshape(-1)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.asarray(getattr(run, f&#x27;delta_{axis}&#x27;), dtype=float).reshape(-1)</code></li></ul></details>",
          "指定した軸の格子幅を属性から取り出し、1次元に整える。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.asarray(getattr(run, f'delta_{axis}'), dtype=float).reshape に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.asarray(getattr(run, f\"delta_{axis}\"), dtype=float).reshape(-1))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 指定した軸の格子幅を属性から取り出し、1次元に整える。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.asarray(getattr(run, f\"delta_{axis}\"), dtype=float).reshape(-1))"
        ]
      },
      {
        "id": "call-e2ae640cd5d7a9",
        "data": [
          "data.reshape",
          "data.reshape() を練習",
          "6個の値を2行3列の格子に並べる。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>data.reshape(2, 3)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>data.reshape(ny, nx)</code></li></ul></details>",
          "6個の値を2行3列の格子に並べる。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず data.reshape に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(data.reshape(2, 3))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 6個の値を2行3列の格子に並べる。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(data.reshape(2, 3))"
        ]
      },
      {
        "id": "call-22e3ec1778ff20",
        "data": [
          "base.item",
          "base.item() を練習",
          "要素が1個の配列からPythonの値を取り出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>base.item()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>base.item()</code></li></ul></details>",
          "要素が1個の配列からPythonの値を取り出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず base.item に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(base.item())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 要素が1個の配列からPythonの値を取り出す。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(base.item())"
        ]
      },
      {
        "id": "call-e35edf78f75e35",
        "data": [
          "np.full",
          "np.full() を練習",
          "同じセル幅で3要素の配列を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.full(3, base.item())</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>np.full(count, base.item())</code></li><li><code>np.full(buoyancy2.shape, np.nan)</code></li></ul></details>",
          "同じセル幅で3要素の配列を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.full に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.full(3, base.item()))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 同じセル幅で3要素の配列を作る。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.full(3, base.item()))"
        ]
      },
      {
        "id": "call-26d25d5f2cbde9",
        "data": [
          "np.ones",
          "np.ones() を練習",
          "補正が不要な軸のために1を3個用意する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.ones(3)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.ones(count)</code></li></ul></details>",
          "補正が不要な軸のために1を3個用意する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.ones に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.ones(3))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 補正が不要な軸のために1を3個用意する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.ones(3))"
        ]
      },
      {
        "id": "call-b4be15249fc951",
        "data": [
          "np.prod",
          "np.prod() を練習",
          "格子の各軸の長さを掛け、総要素数を求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.prod(shape)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.prod(shape)</code></li></ul></details>",
          "格子の各軸の長さを掛け、総要素数を求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.prod に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.prod(shape))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 格子の各軸の長さを掛け、総要素数を求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.prod(shape))"
        ]
      },
      {
        "id": "call-da332807d2b865",
        "data": [
          "np.cumsum",
          "np.cumsum() を練習",
          "セル幅の累積和から、端の座標を出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.cumsum(width)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.cumsum(width)</code></li></ul></details>",
          "セル幅の累積和から、端の座標を出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.cumsum に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.cumsum(width))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# セル幅の累積和から、端の座標を出す。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.cumsum(width))"
        ]
      },
      {
        "id": "call-d1ddf1804ed79e",
        "data": [
          "np.diff",
          "np.diff() を練習",
          "隣り合う深さの差を求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.diff(z)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>np.diff(z)</code></li><li><code>np.diff(salinity, axis=0)</code></li></ul></details>",
          "隣り合う深さの差を求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.diff に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.diff(z))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 隣り合う深さの差を求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.diff(z))"
        ]
      },
      {
        "id": "call-42b27cbb7bede5",
        "data": [
          "np.linspace",
          "np.linspace() を練習",
          "−1から1までを5個の等間隔な値に分ける。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.linspace(-1, 1, 5)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.linspace(low, high, 61)</code></li></ul></details>",
          "−1から1までを5個の等間隔な値に分ける。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.linspace に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.linspace(-1, 1, 5))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# −1から1までを5個の等間隔な値に分ける。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.linspace(-1, 1, 5))"
        ]
      },
      {
        "id": "call-f9a9bbff236170",
        "data": [
          "np.geomspace",
          "np.geomspace() を練習",
          "1から1000までを比が共通の4点に分ける。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.geomspace(1, 1000, 4)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>np.geomspace(low, high, 61)</code></li><li><code>np.geomspace(threshold, high, 50)</code></li></ul></details>",
          "1から1000までを比が共通の4点に分ける。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.geomspace に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.geomspace(1, 1000, 4))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 1から1000までを比が共通の4点に分ける。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.geomspace(1, 1000, 4))"
        ]
      },
      {
        "id": "call-c3b9860a725210",
        "data": [
          "np.isfinite",
          "np.isfinite() を練習",
          "NaNと無限大を除外するマスクを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.isfinite(values)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（12通り）</summary><ul><li><code>np.isfinite(ri)</code></li><li><code>np.isfinite(s2)</code></li><li><code>np.isfinite(width)</code></li><li><code>np.isfinite(result)</code></li><li><code>np.isfinite(shear2)</code></li><li><code>np.isfinite(values)</code></li><li><code>np.isfinite(G_PRIME)</code></li><li><code>np.isfinite(plotted)</code></li><li><code>np.isfinite(gradient)</code></li><li><code>np.isfinite(buoyancy2)</code></li><li><code>np.isfinite(SHEAR2_MIN)</code></li><li><code>np.isfinite(MOUTH_DEPTH)</code></li></ul></details>",
          "NaNと無限大を除外するマスクを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.isfinite に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.isfinite(values))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# NaNと無限大を除外するマスクを作る。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.isfinite(values))"
        ]
      },
      {
        "id": "call-4e459232ee802c",
        "data": [
          "np.all",
          "np.all() を練習",
          "セル幅が全て有限かつ正か判定する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.all(np.isfinite(width) &amp; (width &gt; 0))</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.all(np.isfinite(width) &amp; (width &gt; 0))</code></li></ul></details>",
          "セル幅が全て有限かつ正か判定する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.all に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.all(np.isfinite(width) & (width > 0)))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# セル幅が全て有限かつ正か判定する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.all(np.isfinite(width) & (width > 0)))"
        ]
      },
      {
        "id": "call-d65e16ccfebc18",
        "data": [
          "np.any",
          "np.any() を練習",
          "有効な値が少なくとも1つあるか判定する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.any(np.isfinite(values))</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.any(np.isfinite(plotted))</code></li></ul></details>",
          "有効な値が少なくとも1つあるか判定する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.any に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.any(np.isfinite(values)))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 有効な値が少なくとも1つあるか判定する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.any(np.isfinite(values)))"
        ]
      },
      {
        "id": "call-c93f312f7e32ef",
        "data": [
          "np.allclose",
          "np.allclose() を練習",
          "小数誤差を許容して幅が一致するか確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.allclose([0.1 + 0.2], [0.3], rtol=1e-10, atol=1e-12)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.allclose(field, reference, rtol=1e-10, atol=1e-12)</code></li></ul></details>",
          "小数誤差を許容して幅が一致するか確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.allclose に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.allclose([0.1 + 0.2], [0.3], rtol=1e-10, atol=1e-12))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 小数誤差を許容して幅が一致するか確認する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.allclose([0.1 + 0.2], [0.3], rtol=1e-10, atol=1e-12))"
        ]
      },
      {
        "id": "call-c6c770c37fc119",
        "data": [
          "np.array_equal",
          "np.array_equal() を練習",
          "有効点マスクと水域マスクの要素が完全に一致するか比較する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.array_equal(valid, wet)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.array_equal(valid, wet)</code></li></ul></details>",
          "有効点マスクと水域マスクの要素が完全に一致するか比較する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.array_equal に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.array_equal(valid, wet))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 有効点マスクと水域マスクの要素が完全に一致するか比較する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.array_equal(valid, wet))"
        ]
      },
      {
        "id": "call-60b9cfb0f44955",
        "data": [
          "np.ma.masked_invalid",
          "np.ma.masked_invalid() を練習",
          "描画に使う配列のNaNと無限大をマスクする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.ma.masked_invalid(values)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.ma.masked_invalid(plotted)</code></li></ul></details>",
          "描画に使う配列のNaNと無限大をマスクする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.ma.masked_invalid に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.ma.masked_invalid(values))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 描画に使う配列のNaNと無限大をマスクする。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.ma.masked_invalid(values))"
        ]
      },
      {
        "id": "call-157315ba3eed41",
        "data": [
          "np.divide",
          "np.divide() を練習",
          "分母が正の場所だけ割り算し、0の場所はNaNにする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.divide(n2, s2, out=out, where=s2 &gt; 0)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.divide(buoyancy2, shear2, out=ri, where=valid)</code></li></ul></details>",
          "分母が正の場所だけ割り算し、0の場所はNaNにする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.divide に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nout = np.full(n2.shape, np.nan)\nnp.divide(n2, s2, out=out, where=s2 > 0)\nprint(out)",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 分母が正の場所だけ割り算し、0の場所はNaNにする。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nout = np.full(n2.shape, np.nan)\nnp.divide(n2, s2, out=out, where=s2 > 0)\nprint(out)"
        ]
      },
      {
        "id": "call-7baab3902ccac7",
        "data": [
          "np.mean",
          "np.mean() を練習",
          "負の値を含む割合を、真偽値の平均で求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.mean(finite &lt; 0)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>np.mean(finite &lt; 0)</code></li><li><code>np.mean((finite &gt;= 0) &amp; (finite &lt; RI_REFERENCE))</code></li></ul></details>",
          "負の値を含む割合を、真偽値の平均で求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.mean に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.mean(finite < 0))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 負の値を含む割合を、真偽値の平均で求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.mean(finite < 0))"
        ]
      },
      {
        "id": "call-511f811fd0a57a",
        "data": [
          "np.sum",
          "np.sum() を練習",
          "セル面積と流速の積を足して流量を求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.sum(areas * 0.2)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>np.sum(np.isfinite(s2) &amp; (s2 &lt; 0))</code></li><li><code>np.sum(values[valid] * areas[valid])</code></li><li><code>np.sum(np.isfinite(s2) &amp; (s2 &gt;= 0) &amp; (s2 &lt;= SHEAR2_MIN))</code></li></ul></details>",
          "セル面積と流速の積を足して流量を求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.sum に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.sum(areas * 0.2))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# セル面積と流速の積を足して流量を求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.sum(areas * 0.2))"
        ]
      },
      {
        "id": "call-3903645ad61d48",
        "data": [
          "np.sqrt",
          "np.sqrt() を練習",
          "換算重力と水深の積の平方根を求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.sqrt(0.2 * 2)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.sqrt(G_PRIME * MOUTH_DEPTH)</code></li></ul></details>",
          "換算重力と水深の積の平方根を求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.sqrt に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.sqrt(0.2 * 2))",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 換算重力と水深の積の平方根を求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(np.sqrt(0.2 * 2))"
        ]
      },
      {
        "id": "call-cee2abc602f775",
        "data": [
          "finite.min",
          "finite.min() を練習",
          "有限な値の最小値を取り出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>finite.min()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>finite.min()</code></li></ul></details>",
          "有限な値の最小値を取り出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず finite.min に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.min())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 有限な値の最小値を取り出す。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.min())"
        ]
      },
      {
        "id": "call-ff88a6f8a3d8a8",
        "data": [
          "finite.max",
          "finite.max() を練習",
          "有限な値の最大値を取り出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>finite.max()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>finite.max()</code></li></ul></details>",
          "有限な値の最大値を取り出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず finite.max に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.max())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 有限な値の最大値を取り出す。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.max())"
        ]
      },
      {
        "id": "call-77ad04328b9860",
        "data": [
          "finite.mean",
          "finite.mean() を練習",
          "有限な値の平均を求める。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>finite.mean()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>finite.mean()</code></li></ul></details>",
          "有限な値の平均を求める。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず finite.mean に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.mean())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 有限な値の平均を求める。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(finite.mean())"
        ]
      },
      {
        "id": "call-740b92feed6733",
        "data": [
          "areas[valid].sum",
          "areas[valid].sum() を練習",
          "データが有効な水域の面積だけを合計する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>areas[valid].sum()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>areas[valid].sum()</code></li></ul></details>",
          "データが有効な水域の面積だけを合計する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず areas[valid].sum に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(areas[valid].sum())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# データが有効な水域の面積だけを合計する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(areas[valid].sum())"
        ]
      },
      {
        "id": "call-556f55442cfb13",
        "data": [
          "areas[wet].sum",
          "areas[wet].sum() を練習",
          "水域セルの面積を合計する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>areas[wet].sum()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>areas[wet].sum()</code></li></ul></details>",
          "水域セルの面積を合計する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず areas[wet].sum に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(areas[wet].sum())",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 水域セルの面積を合計する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nprint(areas[wet].sum())"
        ]
      },
      {
        "id": "call-b0bdc192e49cff",
        "data": [
          "line.copy",
          "line.copy() を練習",
          "元の配列を保ち、コピーだけを更新する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>line.copy()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>line.copy()</code></li></ul></details>",
          "元の配列を保ち、コピーだけを更新する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず line.copy に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nother = line.copy()\nother[0] = 99\nprint(line, other)",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 元の配列を保ち、コピーだけを更新する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nother = line.copy()\nother[0] = 99\nprint(line, other)"
        ]
      },
      {
        "id": "call-fb02ced2fbc200",
        "data": [
          "values.copy",
          "values.copy() を練習",
          "欠損値を含む配列をコピーして、一時的な描画用に加工する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>values.copy()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>values.copy()</code></li></ul></details>",
          "欠損値を含む配列をコピーして、一時的な描画用に加工する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず values.copy に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nplotted = values.copy()\nplotted[~np.isfinite(plotted)] = 0\nprint(values, plotted)",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\n# 欠損値を含む配列をコピーして、一時的な描画用に加工する。\n",
          "from types import SimpleNamespace\nimport numpy as np\n\nraw = [1, 2, 3]\nstamps = [\"000\", \"010\"]\naxis = \"z\"\nrun = SimpleNamespace(delta_z=[[2.0], [3.0]])\ndata = np.arange(6)\nbase = np.array([2.0])\nshape = (2, 3, 4)\nwidth = np.array([2., 3., 4.])\nz = np.array([-5., -2., 0.])\nvalues = np.array([-1., 3., np.nan, np.inf])\nfinite = values[np.isfinite(values)]\nwet = np.array([True, True, True])\nvalid = np.array([True, False, True])\nareas = np.array([2., 3., 4.])\nn2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.])\nline = np.array([1., 2., 3.])\n\nplotted = values.copy()\nplotted[~np.isfinite(plotted)] = 0\nprint(values, plotted)"
        ]
      }
    ]
  },
  {
    "name": "NumPyのファイル入出力",
    "entries": [
      {
        "id": "call-2e867edbb73124",
        "data": [
          "np.dtype",
          "np.dtype() を練習",
          "ビッグエンディアンのfloat32を指定し、1要素のバイト数を取得する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.dtype(&#x27;&gt;f4&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.dtype(dtype)</code></li></ul></details>",
          "ビッグエンディアンのfloat32を指定し、1要素のバイト数を取得する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.dtype に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nprint(np.dtype(\">f4\").itemsize)",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\n# ビッグエンディアンのfloat32を指定し、1要素のバイト数を取得する。\n",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nprint(np.dtype(\">f4\").itemsize)"
        ]
      },
      {
        "id": "call-f692d544bc4d87",
        "data": [
          "np.fromfile",
          "np.fromfile() を練習",
          "型を指定して模擬バイナリファイルを全て読み込む。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.fromfile(path, dtype=&#x27;&gt;f4&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.fromfile(path, dtype=&#x27;&gt;f8&#x27;)</code></li></ul></details>",
          "型を指定して模擬バイナリファイルを全て読み込む。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.fromfile に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nprint(np.fromfile(path, dtype=\">f4\"))",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\n# 型を指定して模擬バイナリファイルを全て読み込む。\n",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nprint(np.fromfile(path, dtype=\">f4\"))"
        ]
      },
      {
        "id": "call-045149f4064043",
        "data": [
          "np.memmap",
          "np.memmap() を練習",
          "バイナリファイルに読み取り専用で接続し、2次元として1行を取る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.memmap(path, dtype=&#x27;&gt;f4&#x27;, mode=&#x27;r&#x27;, shape=(2, 3))</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.memmap(path, dtype=dtype, mode=&#x27;r&#x27;, shape=shape)</code></li></ul></details>",
          "バイナリファイルに読み取り専用で接続し、2次元として1行を取る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.memmap に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\ndata = np.memmap(path, dtype=\">f4\", mode=\"r\", shape=(2, 3))\nprint(data[1, :])",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\n# バイナリファイルに読み取り専用で接続し、2次元として1行を取る。\n",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\ndata = np.memmap(path, dtype=\">f4\", mode=\"r\", shape=(2, 3))\nprint(data[1, :])"
        ]
      },
      {
        "id": "call-1116107f9d39d7",
        "data": [
          "np.save",
          "np.save() を練習",
          "1つの配列を .npy に保存して確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.save(folder / &#x27;field.npy&#x27;, raw)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（4通り）</summary><ul><li><code>np.save(folder / &#x27;npy&#x27; / f&#x27;dS_dz.{stamp}.npy&#x27;, gradient)</code></li><li><code>np.save(folder / &#x27;npy&#x27; / f&#x27;{variable}.{stamp}.npy&#x27;, values)</code></li><li><code>np.save(folder / &#x27;npy&#x27; / &#x27;processed_times.npy&#x27;, np.asarray(stamps))</code></li><li><code>np.save(folders[variable] / &#x27;npy&#x27; / f&#x27;{variable}.{stamp}.npy&#x27;, values)</code></li></ul></details>",
          "1つの配列を .npy に保存して確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.save に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nnp.save(folder / \"field.npy\", raw)\nprint(np.load(folder / \"field.npy\"))",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\n# 1つの配列を .npy に保存して確認する。\n",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nnp.save(folder / \"field.npy\", raw)\nprint(np.load(folder / \"field.npy\"))"
        ]
      },
      {
        "id": "call-9f9b8328a7009c",
        "data": [
          "np.savez",
          "np.savez() を練習",
          "座標を名前付きで1つの .npz にまとめて保存する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.savez(folder / &#x27;coordinates.npz&#x27;, horizontal=x, vertical=z)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.savez(folder / &#x27;npy&#x27; / &#x27;coordinates.npz&#x27;, horizontal=a, vertical=b, xlabel=xlabel, ylabel=ylabel, layout=GRID_LAYOUT[variable], x_index=X_INDEX, surface_index=SURFACE_INDEX, x_edges=geo[&#x27;x_edges&#x27;], y_edges=geo[&#x27;y_edges&#x27;], z_edges=geo[&#x27;z_edges&#x27;])</code></li></ul></details>",
          "座標を名前付きで1つの .npz にまとめて保存する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.savez に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nnp.savez(folder / \"coordinates.npz\", horizontal=x, vertical=z)\nwith np.load(folder / \"coordinates.npz\") as archive:\n    print(archive[\"vertical\"])",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\n# 座標を名前付きで1つの .npz にまとめて保存する。\n",
          "from pathlib import Path\nimport numpy as np\n\nfolder = Path(\"practice_array\")\nfolder.mkdir(exist_ok=True)\npath = folder / \"field.bin\"\nraw = np.arange(6, dtype=\">f4\")\nraw.tofile(path)\nx = np.array([1., 2., 3.])\nz = np.array([-5., -2.])\n\nnp.savez(folder / \"coordinates.npz\", horizontal=x, vertical=z)\nwith np.load(folder / \"coordinates.npz\") as archive:\n    print(archive[\"vertical\"])"
        ]
      }
    ]
  },
  {
    "name": "Matplotlibと描画",
    "entries": [
      {
        "id": "call-035a7f047807ae",
        "data": [
          "plt.subplots",
          "plt.subplots() を練習",
          "図と座標軸をまとめて用意する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>plt.subplots(figsize=(4, 3))</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>plt.subplots(figsize=(9, 4))</code></li><li><code>plt.subplots(figsize=FIGSIZE, dpi=DPI)</code></li></ul></details>",
          "図と座標軸をまとめて用意する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず plt.subplots に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\n\nfig, ax = plt.subplots(figsize=(4, 3))\nprint(type(fig).__name__, type(ax).__name__)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\n\n# 図と座標軸をまとめて用意する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\n\nfig, ax = plt.subplots(figsize=(4, 3))\nprint(type(fig).__name__, type(ax).__name__)"
        ]
      },
      {
        "id": "call-d57e9d4d352deb",
        "data": [
          "plt.close",
          "plt.close() を練習",
          "指定した図を閉じて、開いている図の数を確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>plt.close(fig)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>plt.close(fig)</code></li></ul></details>",
          "指定した図を閉じて、開いている図の数を確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず plt.close に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nplt.close(fig)\nprint(len(plt.get_fignums()))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 指定した図を閉じて、開いている図の数を確認する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nplt.close(fig)\nprint(len(plt.get_fignums()))"
        ]
      },
      {
        "id": "call-b72123d566c03f",
        "data": [
          "ax.plot",
          "ax.plot() を練習",
          "時刻ごとの集計値を折れ線でつなぐ。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.plot(x, timeseries, color=&#x27;purple&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>ax.plot([r[&#x27;step&#x27;] for r in rows], [r[key] for r in rows])</code></li><li><code>ax.plot([r[&#x27;step&#x27;] for r in rows], [r[&#x27;sample_mean&#x27;] for r in rows])</code></li></ul></details>",
          "時刻ごとの集計値を折れ線でつなぐ。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.plot に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.plot(x, timeseries, color=\"purple\")\nprint(len(ax.lines))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 時刻ごとの集計値を折れ線でつなぐ。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.plot(x, timeseries, color=\"purple\")\nprint(len(ax.lines))"
        ]
      },
      {
        "id": "call-2993c45416e954",
        "data": [
          "ax.axhline",
          "ax.axhline() を練習",
          "y=1に灰色の破線で基準線を引く。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.axhline(1, color=&#x27;gray&#x27;, linestyle=&#x27;--&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ax.axhline(1.0, color=&#x27;gray&#x27;, linestyle=&#x27;--&#x27;)</code></li></ul></details>",
          "y=1に灰色の破線で基準線を引く。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.axhline に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.axhline(1, color=\"gray\", linestyle=\"--\")\nprint(list(ax.lines[-1].get_ydata()))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# y=1に灰色の破線で基準線を引く。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.axhline(1, color=\"gray\", linestyle=\"--\")\nprint(list(ax.lines[-1].get_ydata()))"
        ]
      },
      {
        "id": "call-69e0b70ca8a82a",
        "data": [
          "ax.grid",
          "ax.grid() を練習",
          "補助線を表示して折れ線の値を読み取りやすくする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.grid(alpha=0.3)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ax.grid(alpha=0.3)</code></li></ul></details>",
          "補助線を表示して折れ線の値を読み取りやすくする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.grid に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.grid(alpha=0.3)\nprint(ax.get_xgridlines()[0].get_visible())",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 補助線を表示して折れ線の値を読み取りやすくする。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.grid(alpha=0.3)\nprint(ax.get_xgridlines()[0].get_visible())"
        ]
      },
      {
        "id": "call-a61946d738a5e0",
        "data": [
          "ax.set",
          "ax.set() を練習",
          "グラフのタイトルと軸ラベルを設定する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.set(title=&#x27;Velocity&#x27;, xlabel=&#x27;Time&#x27;, ylabel=&#x27;m/s&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>ax.set(xlabel=&#x27;Selected output step&#x27;, ylabel=label)</code></li><li><code>ax.set(title=f&#x27;{variable} | {view} | {stamp}&#x27;, xlabel=xlabel, ylabel=ylabel)</code></li><li><code>ax.set(xlabel=&#x27;Selected output step&#x27;, ylabel=PLOT_SETTINGS[variable][&#x27;label&#x27;], title=f&#x27;{variable}: unweighted sample mean&#x27;)</code></li></ul></details>",
          "グラフのタイトルと軸ラベルを設定する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.set に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set(title=\"Velocity\", xlabel=\"Time\", ylabel=\"m/s\")\nprint(ax.get_title(), ax.get_ylabel())",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# グラフのタイトルと軸ラベルを設定する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set(title=\"Velocity\", xlabel=\"Time\", ylabel=\"m/s\")\nprint(ax.get_title(), ax.get_ylabel())"
        ]
      },
      {
        "id": "call-2824e2ac558572",
        "data": [
          "ax.set_facecolor",
          "ax.set_facecolor() を練習",
          "欠損部分の背景が見えるよう座標軸の背景色を設定する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.set_facecolor(&#x27;lightgray&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ax.set_facecolor(&#x27;lightgray&#x27;)</code></li></ul></details>",
          "欠損部分の背景が見えるよう座標軸の背景色を設定する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.set_facecolor に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set_facecolor(\"lightgray\")\nprint(ax.get_facecolor())",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 欠損部分の背景が見えるよう座標軸の背景色を設定する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set_facecolor(\"lightgray\")\nprint(ax.get_facecolor())"
        ]
      },
      {
        "id": "call-44307d1624d038",
        "data": [
          "ax.text",
          "ax.text() を練習",
          "軸の中央に欠損の注記を付ける。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.text(0.5, 0.5, &#x27;No valid data&#x27;, transform=ax.transAxes, ha=&#x27;center&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ax.text(0.5, 0.5, &#x27;No valid data&#x27;, transform=ax.transAxes, ha=&#x27;center&#x27;)</code></li></ul></details>",
          "軸の中央に欠損の注記を付ける。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.text に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nlabel = ax.text(0.5, 0.5, \"No valid data\", transform=ax.transAxes, ha=\"center\")\nprint(label.get_text())",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 軸の中央に欠損の注記を付ける。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nlabel = ax.text(0.5, 0.5, \"No valid data\", transform=ax.transAxes, ha=\"center\")\nprint(label.get_text())"
        ]
      },
      {
        "id": "call-427ed16be627e7",
        "data": [
          "Normalize",
          "Normalize() を練習",
          "線形の色正規化を構成し、範囲の中央が0.5になるか確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>Normalize(vmin=-1, vmax=1)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>Normalize(low, high)</code></li></ul></details>",
          "線形の色正規化を構成し、範囲の中央が0.5になるか確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず Normalize に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = Normalize(vmin=-1, vmax=1)\nprint(norm(0))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 線形の色正規化を構成し、範囲の中央が0.5になるか確認する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = Normalize(vmin=-1, vmax=1)\nprint(norm(0))"
        ]
      },
      {
        "id": "call-328e6d4afe0c4c",
        "data": [
          "LogNorm",
          "LogNorm() を練習",
          "正のデータ用の対数色正規化を構成する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>LogNorm(vmin=1, vmax=100)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>LogNorm(low, high)</code></li></ul></details>",
          "正のデータ用の対数色正規化を構成する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず LogNorm に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = LogNorm(vmin=1, vmax=100)\nprint(norm(10))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 正のデータ用の対数色正規化を構成する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = LogNorm(vmin=1, vmax=100)\nprint(norm(10))"
        ]
      },
      {
        "id": "call-28cc2a95a8e650",
        "data": [
          "SymLogNorm",
          "SymLogNorm() を練習",
          "負・0・正の値を含むとき、0の近くを線形にした色正規化を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>SymLogNorm(0.1, vmin=-10, vmax=10, base=10)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>SymLogNorm(threshold, vmin=low, vmax=high, base=10)</code></li></ul></details>",
          "負・0・正の値を含むとき、0の近くを線形にした色正規化を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず SymLogNorm に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = SymLogNorm(0.1, vmin=-10, vmax=10, base=10)\nprint(norm([-10, 0, 10]))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 負・0・正の値を含むとき、0の近くを線形にした色正規化を作る。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nnorm = SymLogNorm(0.1, vmin=-10, vmax=10, base=10)\nprint(norm([-10, 0, 10]))"
        ]
      },
      {
        "id": "call-840fe3e8ae3b8a",
        "data": [
          "ax.contour",
          "ax.contour() を練習",
          "格子の値が2の位置に等値線を描く。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.contour(x, y, field, levels=[2], colors=&#x27;black&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[RI_REFERENCE], colors=&#x27;black&#x27;, linewidths=1.2)</code></li><li><code>ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[CONTOUR_SALINITY], colors=&#x27;green&#x27;, linewidths=1.2)</code></li></ul></details>",
          "格子の値が2の位置に等値線を描く。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.contour に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\ncontours = ax.contour(x, y, field, levels=[2], colors=\"black\")\nprint(contours.levels)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 格子の値が2の位置に等値線を描く。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\ncontours = ax.contour(x, y, field, levels=[2], colors=\"black\")\nprint(contours.levels)"
        ]
      },
      {
        "id": "call-88e04e88cd55ff",
        "data": [
          "ax.contourf",
          "ax.contourf() を練習",
          "指定した値の間を色で塗り分けて分布を描く。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>ax.contourf(x, y, field, levels=[0, 1, 2, 3, 4], cmap=&#x27;viridis&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>ax.contourf(a, b, np.ma.masked_invalid(plotted), levels=levels, norm=norm, cmap=settings[&#x27;cmap&#x27;], extend=&#x27;both&#x27;, corner_mask=False)</code></li></ul></details>",
          "指定した値の間を色で塗り分けて分布を描く。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず ax.contourf に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\ncontours = ax.contourf(x, y, field, levels=[0, 1, 2, 3, 4], cmap=\"viridis\")\nprint(contours.levels)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 指定した値の間を色で塗り分けて分布を描く。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\ncontours = ax.contourf(x, y, field, levels=[0, 1, 2, 3, 4], cmap=\"viridis\")\nprint(contours.levels)"
        ]
      },
      {
        "id": "call-ea7ee3558c8028",
        "data": [
          "plt.cm.ScalarMappable",
          "plt.cm.ScalarMappable() を練習",
          "図にデータの線を描かず、色と値の対応を表すオブジェクトを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>plt.cm.ScalarMappable(norm=Normalize(0, 4), cmap=&#x27;viridis&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>plt.cm.ScalarMappable(norm=norm, cmap=settings[&#x27;cmap&#x27;])</code></li></ul></details>",
          "図にデータの線を描かず、色と値の対応を表すオブジェクトを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず plt.cm.ScalarMappable に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nmapper = plt.cm.ScalarMappable(norm=Normalize(0, 4), cmap=\"viridis\")\nprint(mapper.to_rgba(2))",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 図にデータの線を描かず、色と値の対応を表すオブジェクトを作る。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nmapper = plt.cm.ScalarMappable(norm=Normalize(0, 4), cmap=\"viridis\")\nprint(mapper.to_rgba(2))"
        ]
      },
      {
        "id": "call-0a590ce12a0963",
        "data": [
          "fig.colorbar",
          "fig.colorbar() を練習",
          "塗り分けの値を解釈するため、単位付きのカラーバーを付ける。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fig.colorbar(contour, ax=ax, label=&#x27;Salinity (psu)&#x27;)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>fig.colorbar(contour, ax=ax, label=settings[&#x27;label&#x27;])</code></li></ul></details>",
          "塗り分けの値を解釈するため、単位付きのカラーバーを付ける。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fig.colorbar に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\ncontour = ax.contourf(x, y, field)\n\nbar = fig.colorbar(contour, ax=ax, label=\"Salinity (psu)\")\nprint(bar.ax.get_ylabel())",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\ncontour = ax.contourf(x, y, field)\n\n# 塗り分けの値を解釈するため、単位付きのカラーバーを付ける。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\ncontour = ax.contourf(x, y, field)\n\nbar = fig.colorbar(contour, ax=ax, label=\"Salinity (psu)\")\nprint(bar.ax.get_ylabel())"
        ]
      },
      {
        "id": "call-a3db5c65c83511",
        "data": [
          "fig.tight_layout",
          "fig.tight_layout() を練習",
          "長い軸ラベルが図からはみ出しにくいように余白を調整する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fig.tight_layout()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>fig.tight_layout()</code></li></ul></details>",
          "長い軸ラベルが図からはみ出しにくいように余白を調整する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fig.tight_layout に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set(xlabel=\"Horizontal coordinate (m)\")\nfig.tight_layout()\nprint(\"余白を調整しました\")",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 長い軸ラベルが図からはみ出しにくいように余白を調整する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nax.set(xlabel=\"Horizontal coordinate (m)\")\nfig.tight_layout()\nprint(\"余白を調整しました\")"
        ]
      },
      {
        "id": "call-e49871ac1b7ff4",
        "data": [
          "fig.savefig",
          "fig.savefig() を練習",
          "図をPNGに保存し、ファイルが作られたことを確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fig.savefig(path, dpi=80)</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>fig.savefig(folder / &#x27;png&#x27; / f&#x27;{key}.png&#x27;, dpi=DPI)</code></li><li><code>fig.savefig(folder / &#x27;png&#x27; / f&#x27;{variable}.{stamp}.png&#x27;, dpi=DPI)</code></li><li><code>fig.savefig(folder / &#x27;png&#x27; / &#x27;sample_mean_timeseries.png&#x27;, dpi=DPI)</code></li></ul></details>",
          "図をPNGに保存し、ファイルが作られたことを確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fig.savefig に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.savefig(path, dpi=80)\nprint(path.stat().st_size > 0)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 図をPNGに保存し、ファイルが作られたことを確認する。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.savefig(path, dpi=80)\nprint(path.stat().st_size > 0)"
        ]
      },
      {
        "id": "call-6d48528dc40f27",
        "data": [
          "fig.canvas.draw",
          "fig.canvas.draw() を練習",
          "描画を実行して、画像バッファを取得できる状態にする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fig.canvas.draw()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>fig.canvas.draw()</code></li></ul></details>",
          "描画を実行して、画像バッファを取得できる状態にする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fig.canvas.draw に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nprint(len(fig.canvas.buffer_rgba()) > 0)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 描画を実行して、画像バッファを取得できる状態にする。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nprint(len(fig.canvas.buffer_rgba()) > 0)"
        ]
      },
      {
        "id": "call-b3e5e75334eb6e",
        "data": [
          "fig.canvas.buffer_rgba",
          "fig.canvas.buffer_rgba() を練習",
          "描画済みの図からRGBAの画素バッファを取り出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>fig.canvas.buffer_rgba()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>fig.canvas.buffer_rgba()</code></li></ul></details>",
          "描画済みの図からRGBAの画素バッファを取り出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず fig.canvas.buffer_rgba に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nprint(np.asarray(fig.canvas.buffer_rgba()).shape)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# 描画済みの図からRGBAの画素バッファを取り出す。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nprint(np.asarray(fig.canvas.buffer_rgba()).shape)"
        ]
      },
      {
        "id": "call-434a97f9f79f8b",
        "data": [
          "np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy",
          "np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy() を練習",
          "RGBA画像からRGBの3チャンネルを抽出し、独立した配列にする。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()</code> です。",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()</code></li></ul></details>",
          "RGBA画像からRGBの3チャンネルを抽出し、独立した配列にする。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nrgb = np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()\nprint(rgb.shape, rgb.flags.owndata)",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\n# RGBA画像からRGBの3チャンネルを抽出し、独立した配列にする。\n",
          "from pathlib import Path\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, Normalize, SymLogNorm\n\nx = np.arange(3)\ny = np.arange(3)\ntimeseries = [0.3, 1.2, 0.7]\nfield = x[None, :] + y[:, None]\npath = Path(\"practice_figure.png\")\nfig, ax = plt.subplots(figsize=(4, 3))\n\nfig.canvas.draw()\nrgb = np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy()\nprint(rgb.shape, rgb.flags.owndata)"
        ]
      }
    ]
  },
  {
    "name": "GIFと実験設定",
    "entries": [
      {
        "id": "call-26c6f8707e0246",
        "data": [
          "imageio.get_writer",
          "imageio.get_writer() を練習",
          "繰り返し再生するGIFライターを作り、フレームを1枚登録する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>imageio.get_writer(str(path), format=&#x27;pillow&#x27;, mode=&#x27;I&#x27;, duration=200, loop=0)</code> です。<p>ブラウザでは Pillow の新しいプラグインを使用します。<code>format=\"pillow\"</code> では <code>duration</code> をミリ秒で指定します。元の <code>format=\"GIF-PIL\"</code> の書き方は下に掲載しています。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>imageio.get_writer(str(folder / &#x27;gif&#x27; / f&#x27;{variable}.gif&#x27;), format=&#x27;GIF-PIL&#x27;, mode=&#x27;I&#x27;, duration=1.0 / FPS, loop=0)</code></li></ul></details>",
          "繰り返し再生するGIFライターを作り、フレームを1枚登録する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず imageio.get_writer に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\nwith imageio.get_writer(str(path), format=\"pillow\", mode=\"I\", duration=200, loop=0) as writer:\n    writer.append_data(frame)\nprint(path.stat().st_size > 0)",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\n# 繰り返し再生するGIFライターを作り、フレームを1枚登録する。\n",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\nwith imageio.get_writer(str(path), format=\"pillow\", mode=\"I\", duration=200, loop=0) as writer:\n    writer.append_data(frame)\nprint(path.stat().st_size > 0)"
        ]
      },
      {
        "id": "call-696f7fc799815b",
        "data": [
          "writer.append_data",
          "writer.append_data() を練習",
          "2枚の異なる画像を順番にライターへ追加する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>writer.append_data(frame)</code> です。<p>ブラウザでは Pillow の新しいプラグインを使用します。<code>format=\"pillow\"</code> では <code>duration</code> をミリ秒で指定します。元の <code>format=\"GIF-PIL\"</code> の書き方は下に掲載しています。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>writer.append_data(np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy())</code></li></ul></details>",
          "2枚の異なる画像を順番にライターへ追加する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず writer.append_data に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\nwith imageio.get_writer(str(path), format=\"pillow\", mode=\"I\", duration=200, loop=0) as writer:\n    writer.append_data(frame)\n    writer.append_data(255 - frame)\nprint(len(imageio.mimread(path)) == 2)",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\n# 2枚の異なる画像を順番にライターへ追加する。\n",
          "from pathlib import Path\nimport imageio.v2 as imageio\nimport numpy as np\n\npath = Path(\"practice_frames.gif\")\nframe = np.zeros((12, 12, 3), dtype=np.uint8)\nframe[:, :6, 0] = 255\n\nwith imageio.get_writer(str(path), format=\"pillow\", mode=\"I\", duration=200, loop=0) as writer:\n    writer.append_data(frame)\n    writer.append_data(255 - frame)\nprint(len(imageio.mimread(path)) == 2)"
        ]
      },
      {
        "id": "call-5888fb4fc5619b",
        "data": [
          "kinaco.Run",
          "kinaco.Run() を練習",
          "RUNINFOのパスを渡し、模擬の実験設定から x 方向のセル幅を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>kinaco.Run(str(CASE_DIR / &#x27;RUNINFO&#x27;))</code> です。<p>この練習は模擬のRUNINFOを使います。実際のKINACOの読み込みには、実験のRUNINFOと対応するkinaco.pyが必要です。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>kinaco.Run(str(CASE_DIR / &#x27;RUNINFO&#x27;))</code></li></ul></details>",
          "RUNINFOのパスを渡し、模擬の実験設定から x 方向のセル幅を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず kinaco.Run に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "from types import SimpleNamespace\nfrom pathlib import Path\nimport json\n\nCASE_DIR = Path(\"practice_runinfo\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text('{\"delta_x\": 2.0}', encoding=\"utf-8\")\n\n# 学習用の代役。実際のkinaco.RunはKINACOのRUNINFOを解析する。\ndef demo_run(path):\n    return SimpleNamespace(**json.loads(Path(path).read_text(encoding=\"utf-8\")))\n\nkinaco = SimpleNamespace(Run=demo_run)\n\nrun = kinaco.Run(str(CASE_DIR / \"RUNINFO\"))\nprint(run.delta_x)",
          "from types import SimpleNamespace\nfrom pathlib import Path\nimport json\n\nCASE_DIR = Path(\"practice_runinfo\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text('{\"delta_x\": 2.0}', encoding=\"utf-8\")\n\n# 学習用の代役。実際のkinaco.RunはKINACOのRUNINFOを解析する。\ndef demo_run(path):\n    return SimpleNamespace(**json.loads(Path(path).read_text(encoding=\"utf-8\")))\n\nkinaco = SimpleNamespace(Run=demo_run)\n\n# RUNINFOのパスを渡し、模擬の実験設定から x 方向のセル幅を表示する。\n",
          "from types import SimpleNamespace\nfrom pathlib import Path\nimport json\n\nCASE_DIR = Path(\"practice_runinfo\")\nCASE_DIR.mkdir(exist_ok=True)\n(CASE_DIR / \"RUNINFO\").write_text('{\"delta_x\": 2.0}', encoding=\"utf-8\")\n\n# 学習用の代役。実際のkinaco.RunはKINACOのRUNINFOを解析する。\ndef demo_run(path):\n    return SimpleNamespace(**json.loads(Path(path).read_text(encoding=\"utf-8\")))\n\nkinaco = SimpleNamespace(Run=demo_run)\n\nrun = kinaco.Run(str(CASE_DIR / \"RUNINFO\"))\nprint(run.delta_x)"
        ]
      }
    ]
  },
  {
    "name": "ノートブックで定義した関数",
    "entries": [
      {
        "id": "call-a6706d548faf61",
        "data": [
          "list_files",
          "list_files() を練習",
          "Sの出力ファイルを探し、時刻ラベルを表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>list_files(&#x27;S&#x27;)</code> です。<p>定義の引数は <code>list_files(variable)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（5通り）</summary><ul><li><code>list_files(&#x27;S&#x27;)</code></li><li><code>list_files(&#x27;V&#x27;)</code></li><li><code>list_files(&#x27;BFREQ2&#x27;)</code></li><li><code>list_files(&#x27;SFREQ2&#x27;)</code></li><li><code>list_files(variable)</code></li></ul></details>",
          "Sの出力ファイルを探し、時刻ラベルを表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず list_files に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "print(sorted(list_files(\"S\")))",
          "# Sの出力ファイルを探し、時刻ラベルを表示する。\n",
          "print(sorted(list_files(\"S\")))"
        ],
        "fixture": true
      },
      {
        "id": "call-9ed42f9f646d31",
        "data": [
          "map_file",
          "map_file() を練習",
          "流速のバイナリを寸法付きでメモリマップし、形状を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>map_file(CASE_DIR / &#x27;V&#x27; / &#x27;V.000&#x27;, (nz, ny, nx))</code> です。<p>定義の引数は <code>map_file(path, shape, dtype=RAW_DTYPE)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>map_file(path, shape)</code></li><li><code>map_file(files[stamp], (nz, ny, nx))</code></li><li><code>map_file(CASE_DIR / &#x27;TOPOMASK&#x27;, (nz, ny, nx), np.int8)</code></li></ul></details>",
          "流速のバイナリを寸法付きでメモリマップし、形状を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず map_file に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "data = map_file(CASE_DIR / \"V\" / \"V.000\", (nz, ny, nx))\nprint(data.shape)",
          "# 流速のバイナリを寸法付きでメモリマップし、形状を表示する。\n",
          "data = map_file(CASE_DIR / \"V\" / \"V.000\", (nz, ny, nx))\nprint(data.shape)"
        ],
        "fixture": true
      },
      {
        "id": "call-e63e03a411983e",
        "data": [
          "read_view",
          "read_view() を練習",
          "塩分の鉛直断面を読み込み、値を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>read_view(CASE_DIR / &#x27;S&#x27; / &#x27;S.000&#x27;, &#x27;S&#x27;, &#x27;cross&#x27;)</code> です。<p>定義の引数は <code>read_view(path, variable, view)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（4通り）</summary><ul><li><code>read_view(files[stamp], &#x27;S&#x27;, &#x27;cross&#x27;)</code></li><li><code>read_view(files[stamp], variable, view)</code></li><li><code>read_view(n_files[stamp], &#x27;BFREQ2&#x27;, view)</code></li><li><code>read_view(s_files[stamp], &#x27;SFREQ2&#x27;, view)</code></li></ul></details>",
          "塩分の鉛直断面を読み込み、値を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず read_view に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "print(read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\"))",
          "# 塩分の鉛直断面を読み込み、値を表示する。\n",
          "print(read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\"))"
        ],
        "fixture": true
      },
      {
        "id": "call-f8a977b1f10151",
        "data": [
          "metric_vector",
          "metric_vector() を練習",
          "x方向の格子補正を読み込み、要素数を確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>metric_vector(&#x27;x&#x27;, nx)</code> です。<p>定義の引数は <code>metric_vector(axis, count)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>metric_vector(axis, count)</code></li></ul></details>",
          "x方向の格子補正を読み込み、要素数を確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず metric_vector に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "print(metric_vector(\"x\", nx))",
          "# x方向の格子補正を読み込み、要素数を確認する。\n",
          "print(metric_vector(\"x\", nx))"
        ],
        "fixture": true
      },
      {
        "id": "call-8148b7fefaf89e",
        "data": [
          "geometry",
          "geometry() を練習",
          "格子の幅・座標とマスクを読み込み、z方向の端の座標を表示する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>geometry()</code> です。<p>定義の引数は <code>geometry()</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>geometry()</code></li></ul></details>",
          "格子の幅・座標とマスクを読み込み、z方向の端の座標を表示する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず geometry に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nprint(geo[\"z_edges\"])",
          "# 格子の幅・座標とマスクを読み込み、z方向の端の座標を表示する。\n",
          "geo = geometry()\nprint(geo[\"z_edges\"])"
        ],
        "fixture": true
      },
      {
        "id": "call-a815a9bb53a026",
        "data": [
          "wet_for_view",
          "wet_for_view() を練習",
          "鉛直断面の水域マスクを取得する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>wet_for_view(&#x27;cross&#x27;, geo)</code> です。<p>定義の引数は <code>wet_for_view(view, geo)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>wet_for_view(view, geo)</code></li></ul></details>",
          "鉛直断面の水域マスクを取得する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず wet_for_view に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nprint(wet_for_view(\"cross\", geo))",
          "# 鉛直断面の水域マスクを取得する。\n",
          "geo = geometry()\nprint(wet_for_view(\"cross\", geo))"
        ],
        "fixture": true
      },
      {
        "id": "call-1fc99a6ea6813e",
        "data": [
          "view_coordinates",
          "view_coordinates() を練習",
          "塩分断面の水平・鉛直座標と軸ラベルを取り出す。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>view_coordinates(&#x27;S&#x27;, &#x27;cross&#x27;, geo)</code> です。<p>定義の引数は <code>view_coordinates(variable, view, geo)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>view_coordinates(variable, view, geo)</code></li></ul></details>",
          "塩分断面の水平・鉛直座標と軸ラベルを取り出す。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず view_coordinates に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nprint(view_coordinates(\"S\", \"cross\", geo))",
          "# 塩分断面の水平・鉛直座標と軸ラベルを取り出す。\n",
          "geo = geometry()\nprint(view_coordinates(\"S\", \"cross\", geo))"
        ],
        "fixture": true
      },
      {
        "id": "call-b7aa2793e7575a",
        "data": [
          "mask_values",
          "mask_values() を練習",
          "塩分断面の陸域や非有限値をNaNに置き換える。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>mask_values(values, &#x27;cross&#x27;, geo)</code> です。<p>定義の引数は <code>mask_values(values, view, geo)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（4通り）</summary><ul><li><code>mask_values(read_view(files[stamp], variable, view), view, geo)</code></li><li><code>mask_values(read_view(files[stamp], &#x27;S&#x27;, &#x27;cross&#x27;), &#x27;cross&#x27;, geo)</code></li><li><code>mask_values(read_view(n_files[stamp], &#x27;BFREQ2&#x27;, view), view, geo)</code></li><li><code>mask_values(read_view(s_files[stamp], &#x27;SFREQ2&#x27;, view), view, geo)</code></li></ul></details>",
          "塩分断面の陸域や非有限値をNaNに置き換える。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず mask_values に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nvalues = read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\")\nprint(mask_values(values, \"cross\", geo))",
          "# 塩分断面の陸域や非有限値をNaNに置き換える。\n",
          "geo = geometry()\nvalues = read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\")\nprint(mask_values(values, \"cross\", geo))"
        ],
        "fixture": true
      },
      {
        "id": "call-5df5003c7cd644",
        "data": [
          "selected_stamps",
          "selected_stamps() を練習",
          "ファイル辞書から範囲選択後の時刻一覧を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>selected_stamps(files)</code> です。<p>定義の引数は <code>selected_stamps(files)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>selected_stamps(files)</code></li><li><code>selected_stamps(n_files)</code></li></ul></details>",
          "ファイル辞書から範囲選択後の時刻一覧を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず selected_stamps に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "files = list_files(\"S\")\nprint(selected_stamps(files))",
          "# ファイル辞書から範囲選択後の時刻一覧を作る。\n",
          "files = list_files(\"S\")\nprint(selected_stamps(files))"
        ],
        "fixture": true
      },
      {
        "id": "call-cac188d794e404",
        "notebook": false,
        "data": [
          "prepare_output",
          "prepare_output() を練習",
          "塩分断面用の出力フォルダ・座標・メタデータを準備する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>prepare_output(&#x27;S&#x27;, &#x27;cross&#x27;, geo)</code> です。<p>定義の引数は <code>prepare_output(variable, view, geo)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>prepare_output(v, view, geo)</code></li><li><code>prepare_output(variable, view, geo)</code></li><li><code>prepare_output(&#x27;dS_dz&#x27;, &#x27;cross&#x27;, grad_geo)</code></li></ul></details>",
          "塩分断面用の出力フォルダ・座標・メタデータを準備する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず prepare_output に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nprint((folder / \"metadata.json\").is_file())",
          "# 塩分断面用の出力フォルダ・座標・メタデータを準備する。\n",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nprint((folder / \"metadata.json\").is_file())"
        ],
        "fixture": true
      },
      {
        "id": "call-81637f08ebc53a",
        "data": [
          "color_settings",
          "color_settings() を練習",
          "リチャードソン数の表示に使うレベル配列と色正規化を確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>color_settings(&#x27;Ri&#x27;)</code> です。<p>定義の引数は <code>color_settings(variable)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（1通り）</summary><ul><li><code>color_settings(variable)</code></li></ul></details>",
          "リチャードソン数の表示に使うレベル配列と色正規化を確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず color_settings に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "levels, norm = color_settings(\"Ri\")\nprint(len(levels), type(norm).__name__)",
          "# リチャードソン数の表示に使うレベル配列と色正規化を確認する。\n",
          "levels, norm = color_settings(\"Ri\")\nprint(len(levels), type(norm).__name__)"
        ],
        "fixture": true
      },
      {
        "id": "call-24b8b753ce9ca9",
        "data": [
          "draw_frame",
          "draw_frame() を練習",
          "塩分断面を描画し、PNGが保存されたことを確認する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>draw_frame(&#x27;S&#x27;, &#x27;cross&#x27;, values, &#x27;000&#x27;, geo, folder, None)</code> です。<p>定義の引数は <code>draw_frame(variable, view, values, stamp, geo, folder, writer)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>draw_frame(variable, view, values, stamp, geo, folder, writer)</code></li><li><code>draw_frame(&#x27;dS_dz&#x27;, &#x27;cross&#x27;, gradient, stamp, grad_geo, folder, writer)</code></li><li><code>draw_frame(variable, view, values, stamp, geo, folders[variable], writers[variable])</code></li></ul></details>",
          "塩分断面を描画し、PNGが保存されたことを確認する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず draw_frame に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nvalues = read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\")\nfolder = prepare_output(\"S\", \"cross\", geo)\ndraw_frame(\"S\", \"cross\", values, \"000\", geo, folder, None)\nprint((folder / \"png\" / \"S.000.png\").is_file())",
          "# 塩分断面を描画し、PNGが保存されたことを確認する。\n",
          "geo = geometry()\nvalues = read_view(CASE_DIR / \"S\" / \"S.000\", \"S\", \"cross\")\nfolder = prepare_output(\"S\", \"cross\", geo)\ndraw_frame(\"S\", \"cross\", values, \"000\", geo, folder, None)\nprint((folder / \"png\" / \"S.000.png\").is_file())"
        ],
        "fixture": true
      },
      {
        "id": "call-4e2f123f8168ea",
        "data": [
          "writer_for",
          "writer_for() を練習",
          "GIFを無効にした設定でライター用コンテキストを作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>writer_for(folder, &#x27;S&#x27;)</code> です。<p>定義の引数は <code>writer_for(folder, variable)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>writer_for(folders[v], v)</code></li><li><code>writer_for(folder, &#x27;dS_dz&#x27;)</code></li><li><code>writer_for(folder, variable)</code></li></ul></details>",
          "GIFを無効にした設定でライター用コンテキストを作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず writer_for に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nwith writer_for(folder, \"S\") as writer:\n    print(writer is None)",
          "# GIFを無効にした設定でライター用コンテキストを作る。\n",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nwith writer_for(folder, \"S\") as writer:\n    print(writer is None)"
        ],
        "fixture": true
      },
      {
        "id": "call-84c363b457e5dd",
        "data": [
          "summary_row",
          "summary_row() を練習",
          "2点と欠損を含む断面から、1時刻分の集計行を作る。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>summary_row(0, &#x27;000&#x27;, np.array([1.0, np.nan, 3.0]))</code> です。<p>定義の引数は <code>summary_row(i, stamp, values)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（2通り）</summary><ul><li><code>summary_row(i, stamp, values)</code></li><li><code>summary_row(i, stamp, gradient)</code></li></ul></details>",
          "2点と欠損を含む断面から、1時刻分の集計行を作る。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず summary_row に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "print(summary_row(0, \"000\", np.array([1., np.nan, 3.])))",
          "# 2点と欠損を含む断面から、1時刻分の集計行を作る。\n",
          "print(summary_row(0, \"000\", np.array([1., np.nan, 3.])))"
        ],
        "fixture": true
      },
      {
        "id": "call-f35453f8b5130c",
        "data": [
          "finish_summary",
          "finish_summary() を練習",
          "1時刻分の集計行をCSVと時系列図に出力する。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>finish_summary(folder, &#x27;S&#x27;, [&#x27;000&#x27;], rows)</code> です。<p>定義の引数は <code>finish_summary(folder, variable, stamps, rows)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（3通り）</summary><ul><li><code>finish_summary(folder, &#x27;dS_dz&#x27;, stamps, rows)</code></li><li><code>finish_summary(folder, variable, stamps, rows)</code></li><li><code>finish_summary(folders[variable], variable, stamps, rows[variable])</code></li></ul></details>",
          "1時刻分の集計行をCSVと時系列図に出力する。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず finish_summary に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nrows = [summary_row(0, \"000\", np.array([1., 2.]))]\nfinish_summary(folder, \"S\", [\"000\"], rows)\nprint((folder / \"csv\" / \"summary.csv\").read_text())",
          "# 1時刻分の集計行をCSVと時系列図に出力する。\n",
          "geo = geometry()\nfolder = prepare_output(\"S\", \"cross\", geo)\nrows = [summary_row(0, \"000\", np.array([1., 2.]))]\nfinish_summary(folder, \"S\", [\"000\"], rows)\nprint((folder / \"csv\" / \"summary.csv\").read_text())"
        ],
        "fixture": true
      },
      {
        "id": "call-b690d0a4de99c0",
        "data": [
          "process_variable",
          "process_variable() を練習",
          "海面変位の模擬データを平面表示で処理し、集計結果を読む。",
          "呼び出し方と引数",
          "例題の呼び出しは <code>process_variable(&#x27;SSH&#x27;, (&#x27;surface&#x27;,))</code> です。<p>定義の引数は <code>process_variable(variable, views)</code> です。教材の小さな模擬格子を使用します。</p>",
          "<details class=\"call-syntax\"><summary>ノートブックでの書き方（4通り）</summary><ul><li><code>process_variable(&#x27;S&#x27;, (&#x27;cross&#x27;,))</code></li><li><code>process_variable(variable, VIEWS)</code></li><li><code>process_variable(&#x27;S&#x27;, (&#x27;surface&#x27;,))</code></li><li><code>process_variable(&#x27;SSH&#x27;, (&#x27;surface&#x27;,))</code></li></ul></details>",
          "海面変位の模擬データを平面表示で処理し、集計結果を読む。 練習用コードに呼び出しを書き、実行結果を確かめましょう。",
          "まず process_variable に渡す値を決めます。上の書き方と、エディタに用意した値を対応させましょう。",
          "process_variable(\"SSH\", (\"surface\",))\nprint((ANALYSIS_DIR / \"SSH\" / f\"surface_k_{SURFACE_INDEX}\" / \"csv\" / \"summary.csv\").read_text())",
          "# 海面変位の模擬データを平面表示で処理し、集計結果を読む。\n",
          "process_variable(\"SSH\", (\"surface\",))\nprint((ANALYSIS_DIR / \"SSH\" / f\"surface_k_{SURFACE_INDEX}\" / \"csv\" / \"summary.csv\").read_text())"
        ],
        "fixture": true
      },
      {
        "id": "call-9876dfcac2209e",
        "data": [
          "process_mouth_velocity",
          "process_mouth_velocity() を練習",
          "ケースを指定して河口Frを計算し、CSVの1行目を読める。",
          "呼び出し方と引数",
          "<p>上流の <code>G_PRIME</code> が <code>None</code> の場合、海35 psu・河川20 psuを使って <code>9.81 × (35 − 20) ÷ 35</code> から換算重力約4.2043 m/s²を得ます。<a href=\"index.html?lesson=kinaco-fr-step-frf-salinity-ratio\">塩分比の式を練習する</a>。水域の面積で重み付けした最初の流速は約0.2 m/sです。厚さ2 mを掛けた値の平方根で0.2を割るので、Frは約0.0690です。水域に欠測がある時刻は流速・流量・Frに <code>NaN</code> が残ります。</p><p><a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/velocity_analysis.ipynb\">研究Notebookで定義を見る</a></p>",
          "<table><tr><th>引数</th><th>見本で渡す値</th></tr><tr><td>case_dir</td><td>CASE_DIR。VとTOPOMASKがある模擬ケース</td></tr><tr><td>analysis_dir</td><td>ANALYSIS_DIR。V_mouth/salinity_ratio を作る場所</td></tr><tr><td>case_number</td><td>2。mouth_velocity_2.csv の末尾を決める整数</td></tr></table>",
          "用意した number=3 を最後の引数に使い、ケース3の結果を指定場所へ保存してください。1行目の表示は salinity_ratio 4.2043 0.069 です。",
          "入力側は CASE_DIR、保存側は ANALYSIS_DIR です。ケース番号付きの保存は <a href=\"index.html?lesson=kinaco-fr-step-plume-result-path\">保存先を組み立てる練習</a> で確認できます。",
          "number = 2\nprocess_mouth_velocity(CASE_DIR, ANALYSIS_DIR, number)\ncsv_path = ANALYSIS_DIR / 'V_mouth' / 'salinity_ratio' / 'csv' / f'mouth_velocity_{number}.csv'\nwith csv_path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(rows[0]['g_prime_source'], round(float(rows[0]['g_prime_m_s2']), 4), round(float(rows[0]['Fr']), 4))",
          "number = 3\n# ここに河口流速を処理する呼び出しを書く\ncsv_path = ANALYSIS_DIR / 'V_mouth' / 'salinity_ratio' / 'csv' / f'mouth_velocity_{number}.csv'\nwith csv_path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(rows[0]['g_prime_source'], round(float(rows[0]['g_prime_m_s2']), 4), round(float(rows[0]['Fr']), 4))",
          "number = 3\nprocess_mouth_velocity(CASE_DIR, ANALYSIS_DIR, number)\ncsv_path = ANALYSIS_DIR / 'V_mouth' / 'salinity_ratio' / 'csv' / f'mouth_velocity_{number}.csv'\nwith csv_path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(rows[0]['g_prime_source'], round(float(rows[0]['g_prime_m_s2']), 4), round(float(rows[0]['Fr']), 4))"
        ],
        "fixture": true,
        "notebook": "velocity_analysis.ipynb",
        "training": {
          "checks": "assert len(rows) == 2\nexpected_gravity = 9.81 * (35 - 20) / 35\nassert all(r['g_prime_source'] == 'salinity_ratio' for r in rows)\nassert all(np.isclose(float(r['g_prime_m_s2']), expected_gravity) for r in rows)\nassert np.isclose(float(rows[0]['Fr']), 0.2 / np.sqrt(expected_gravity * 2))\nassert np.isclose(float(rows[0]['Q_m3_s_reference']), 3.6)",
          "expected": "salinity_ratio 4.2043 0.069",
          "exampleOutput": "salinity_ratio 4.2043 0.069"
        }
      },
      {
        "id": "call-6af2cea6a0c4ed",
        "data": [
          "calculate_richardson",
          "calculate_richardson() を練習",
          "同じ位置の浮力振動数の二乗とシアの二乗からRiを得る。",
          "呼び出し方と引数",
          "<p>浮力振動数の二乗は、上下にずれた水が戻ろうとする強さの指標です。シアの二乗は、位置によって流速が変わる強さの指標です。Ri は2つの指標の比です。見本の1地点目は 0.002 ÷ 0.01 = 0.2 です。2地点目は分母が0なので割らず、計算できない値を表す <code>NaN</code> が残ります。戻る配列は2要素です。<code>print(ri)</code> が出力を作ります。</p><p><a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/Richardson_analysis.ipynb\">研究Notebookで定義を見る</a></p>",
          "<table><tr><th>引数</th><th>見本の値</th></tr><tr><td>buoyancy2</td><td>n2。配列 [0.002, 0.004]</td></tr><tr><td>shear2</td><td>s2。配列 [0.01, 0.0]</td></tr></table>",
          "n2 と s2 から ri を取得し、[-0.2  nan] を表示してください。",
          "n2 を最初の引数、s2 を2番目に書き、受け取った配列を ri に付けます。",
          "n2 = np.array([0.002, 0.004])\ns2 = np.array([0.01, 0.0])\nri = calculate_richardson(n2, s2)\nprint(ri)",
          "n2 = np.array([-0.002, 0.004])\ns2 = np.array([0.01, 0.0])\nri = ...\nprint(ri)",
          "n2 = np.array([-0.002, 0.004])\ns2 = np.array([0.01, 0.0])\nri = calculate_richardson(n2, s2)\nprint(ri)"
        ],
        "fixture": true,
        "notebook": "Richardson_analysis.ipynb",
        "training": {
          "checks": "assert np.isclose(ri[0], -0.2) and np.isnan(ri[1])\nassert np.isnan(calculate_richardson(np.array([1.]), np.array([SHEAR2_MIN]))[0])",
          "expected": "[-0.2  nan]",
          "exampleOutput": "[0.2 nan]"
        }
      },
      {
        "id": "call-91b1b8e6e7a6d9",
        "data": [
          "process_richardson",
          "process_richardson() を練習",
          "図を作るかどうかを指定してRiのCSVと配列を保存する。",
          "呼び出し方と引数",
          "<p>最初にBFREQ2とSFREQ2の時刻名を比べます。模擬データはどちらも 000 と 010 なので、同じ時刻どうしで割ります。<code>draw=False</code> と渡すと、数字の配列とCSVを保存する行は動き、図を描く行は飛ばします。戻り値は <code>None</code> です。最後の <code>print</code> でCSV名と図の枚数を表示します。</p><p><a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/Richardson_analysis.ipynb\">研究Notebookで定義を見る</a></p>",
          "<table><tr><th>引数</th><th>見本の値</th></tr><tr><td>views</td><td>('cross',)。断面だけを指定する1要素のタプル</td></tr><tr><td>case_dir / analysis_dir</td><td>CASE_DIR は読込場所、ANALYSIS_DIR は保存場所</td></tr><tr><td>case_number</td><td>2。summary_2.csv の番号</td></tr><tr><td>draw</td><td>False。名前を添えて渡す。省略時は True</td></tr></table>",
          "ケース3について断面を処理し、CSVと配列だけを保存してください。最後に ['summary_3.csv'] 0 が表示されます。",
          "<a href=\"index.html?lesson=fundamentals-keyword-arguments\">名前付き引数</a>の形で draw=False を添えます。",
          "views = ('cross',)\nnumber = 2\nprocess_richardson(views, CASE_DIR, ANALYSIS_DIR, number, draw=False)\nfolder = ANALYSIS_DIR / 'Ri' / f'cross_x_{X_INDEX}'\ncsv_files = sorted(p.name for p in (folder / 'csv').iterdir())\nprint(csv_files, len(list((folder / 'png').iterdir())))",
          "views = ('cross',)\nnumber = 3\n# ここに描画を省く呼び出しを書く\nfolder = ANALYSIS_DIR / 'Ri' / f'cross_x_{X_INDEX}'\ncsv_files = sorted(p.name for p in (folder / 'csv').iterdir())\nprint(csv_files, len(list((folder / 'png').iterdir())))",
          "views = ('cross',)\nnumber = 3\nprocess_richardson(views, CASE_DIR, ANALYSIS_DIR, number, draw=False)\nfolder = ANALYSIS_DIR / 'Ri' / f'cross_x_{X_INDEX}'\ncsv_files = sorted(p.name for p in (folder / 'csv').iterdir())\nprint(csv_files, len(list((folder / 'png').iterdir())))"
        ],
        "fixture": true,
        "notebook": "Richardson_analysis.ipynb",
        "training": {
          "checks": "assert csv_files == ['summary_3.csv'] and not list((folder / 'png').iterdir())\ndata = np.load(folder / 'npy' / 'Ri.000_3.npy')\nassert data.shape == (3, 3)\nassert np.isfinite(data).any()",
          "expected": "['summary_3.csv'] 0",
          "exampleOutput": "['summary_2.csv'] 0"
        }
      },
      {
        "id": "call-0f5d2a10dbf09a",
        "data": [
          "process_salinity_gradient",
          "process_salinity_gradient() を練習",
          "ケースを指定して鉛直塩分勾配を保存し、1時刻目のCSVを読む。",
          "呼び出し方と引数",
          "<p>隣り合う高さが1 m違い、塩分が上へ1 psu小さくなると、差 −1 を高さの差1で割って −1 psu/m になります。計算位置は高さ2点の中間です。両方が水で有限な勾配だけが集計に入ります。最初の時刻 000 では6地点が有効で、単純平均は −1.0 です。</p><p><a href=\"https://github.com/Yuto-wati/river-plume-research/blob/da068054a1ce2f7ca8b52e3633807eef3d5ab3ba/experiments/Fr/analysis/S_analysis.ipynb\">研究Notebookで定義を見る</a></p>",
          "<table><tr><th>引数</th><th>見本の値</th></tr><tr><td>case_dir / analysis_dir</td><td>CASE_DIR は塩分のある場所。ANALYSIS_DIR は結果を書く場所</td></tr><tr><td>case_number</td><td>2。summary_2.csv の番号</td></tr></table>",
          "ケース3の勾配を計算してください。保存したCSVの1行目を読むと summary_3.csv 6 -1.0 が表示されます。",
          "保存先を第2引数、指定の番号を第3引数にします。差の計算は <a href=\"index.html?lesson=analysis-adjacent-difference\">隣り合う値の差</a> で復習できます。",
          "number = 2\nprocess_salinity_gradient(CASE_DIR, ANALYSIS_DIR, number)\npath = ANALYSIS_DIR / 'dS_dz' / f'cross_x_{X_INDEX}' / 'csv' / f'summary_{number}.csv'\nwith path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(path.name, rows[0]['valid_count'], rows[0]['sample_mean'])",
          "number = 3\n# ここに塩分勾配を処理する呼び出しを書く\npath = ANALYSIS_DIR / 'dS_dz' / f'cross_x_{X_INDEX}' / 'csv' / f'summary_{number}.csv'\nwith path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(path.name, rows[0]['valid_count'], rows[0]['sample_mean'])",
          "number = 3\nprocess_salinity_gradient(CASE_DIR, ANALYSIS_DIR, number)\npath = ANALYSIS_DIR / 'dS_dz' / f'cross_x_{X_INDEX}' / 'csv' / f'summary_{number}.csv'\nwith path.open() as stream:\n    rows = list(csv.DictReader(stream))\nprint(path.name, rows[0]['valid_count'], rows[0]['sample_mean'])"
        ],
        "fixture": true,
        "notebook": "S_analysis.ipynb",
        "training": {
          "checks": "assert len(rows) == 2 and rows[0]['stamp'] == '000'\nassert int(rows[0]['valid_count']) == 6 and np.isclose(float(rows[0]['sample_mean']), -1.0)\ndata = np.load(path.parent.parent / 'npy' / 'dS_dz.000_3.npy')\nassert data.shape == (2, 3) and np.allclose(data, -1.0)",
          "expected": "summary_3.csv 6 -1.0",
          "exampleOutput": "summary_2.csv 6 -1.0"
        }
      }
    ]
  }
];
const callPracticeFixture = "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nfrom types import SimpleNamespace\nimport csv\nimport json\nimport sys\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm, SymLogNorm, Normalize\n\n_demo_directory = TemporaryDirectory()\nCASE_DIR = Path(_demo_directory.name)\nANALYSIS_DIR = CASE_DIR / \"output\"\nKINACO_PYTHON_DIR = Path.cwd()\nnx, ny, nz = 3, 3, 3\nX_INDEX, SURFACE_INDEX = 1, 2\nMOUTH_X_RANGE, MOUTH_Z_RANGE, MOUTH_Y_INDEX = (0, 3), (0, 3), 1\nMOUTH_V_FACE = \"center_like\"\nG_PRIME, MOUTH_DEPTH = None, 2.\nRUN_DELTA_INCLUDES_METRIC = True\nRAW_DTYPE = \">f4\"\nTIME_SELECTION = slice(None)\nSHEAR2_MIN, RI_REFERENCE, CONTOUR_SALINITY = 1e-12, 0.25, 32.\nMAKE_PNG, MAKE_GIF, SAVE_ARRAYS = True, False, True\nDPI, FIGSIZE, FPS = 75, (4, 3), 10\n\n# 教材用の模擬RUNINFOと、実環境の代わりに設定を返すオブジェクト。\n(CASE_DIR / \"RUNINFO\").write_text('{\"delta_x\": 2, \"delta_y\": 3, \"delta_z\": 1}')\ndef _demo_run(path):\n    return SimpleNamespace(**json.loads(Path(path).read_text()))\n_demo_kinaco = SimpleNamespace(Run=_demo_run)\nshape = (nz, ny, nx)\nwet = np.ones(shape, dtype=np.int8)\nwet[0, 0, 0] = 0\nwet.tofile(CASE_DIR / \"TOPOMASK\")\n_demo_fields = {\n    \"S\": 33 - np.arange(nz)[:, None, None] + np.zeros(shape),\n    \"V\": np.full(shape, 0.2),\n    \"BFREQ2\": np.full(shape, 0.002),\n    \"SFREQ2\": np.full(shape, 0.01),\n    \"SSH\": np.full((ny, nx), 0.05),\n}\nfor variable, field in _demo_fields.items():\n    (CASE_DIR / variable).mkdir()\n    for stamp in (\"000\", \"010\"):\n        field.astype(RAW_DTYPE).tofile(CASE_DIR / variable / f\"{variable}.{stamp}\")\nGRID_LAYOUT = {name: \"center\" for name in (*_demo_fields, \"Ri\", \"dS_dz\")}\n_limits = {\"S\": (30, 34), \"V\": (-1, 1), \"BFREQ2\": (0, .01), \"SFREQ2\": (0, .02),\n           \"SSH\": (-.1, .1), \"Ri\": (0, 1), \"dS_dz\": (-2, 0)}\nPLOT_SETTINGS = {name: {\"limits\": limits, \"scale\": \"linear\", \"cmap\": \"viridis\", \"label\": name}\n                 for name, limits in _limits.items()}\n\n\ndef list_files(variable, case_dir=CASE_DIR):\n    \"\"\"数値配列は読まず、時刻→ファイルの辞書だけを作る。\"\"\"\n    prefix = variable + '.'\n    result = {}\n    for path in (case_dir / variable).glob(prefix + '*'):\n        stamp = path.name[len(prefix):]\n        if path.is_file() and stamp and stamp[0].isdigit() and all((c.isdigit() or c == '_' for c in stamp)):\n            result[stamp] = path\n    if not result:\n        raise FileNotFoundError(f'{case_dir / variable}: 生の出力がありません')\n    return result\n\ndef map_file(path, shape, dtype=RAW_DTYPE):\n    expected = int(np.prod(shape)) * np.dtype(dtype).itemsize\n    if path.stat().st_size != expected:\n        raise ValueError(f'{path.name}: サイズ不一致 expected={expected}, actual={path.stat().st_size}')\n    return np.memmap(path, dtype=dtype, mode='r', shape=shape)\n\ndef read_view(path, variable, view):\n    \"\"\"必要な面だけをコピー。SSHは元データ自体が二次元。\"\"\"\n    shape = (ny, nx) if variable == 'SSH' else (nz, ny, nx)\n    raw = map_file(path, shape)\n    if variable == 'SSH':\n        if view != 'surface':\n            raise ValueError('SSHはsurface表示のみ')\n        result = np.array(raw, dtype=float, copy=True)\n    elif view == 'surface':\n        result = np.array(raw[SURFACE_INDEX], dtype=float, copy=True)\n    elif view == 'cross':\n        result = np.array(raw[:, :, X_INDEX], dtype=float, copy=True)\n    else:\n        raise ValueError(f'未知のview: {view}')\n    del raw\n    return result\n\ndef metric_vector(axis, count, case_dir=CASE_DIR):\n    \"\"\"1D metricと、方向に分離できる2D水平metricに対応。\"\"\"\n    path = case_dir / f'METRIC_{axis.upper()}'\n    if not path.exists():\n        return np.ones(count)\n    data = np.fromfile(path, dtype='>f8')\n    if data.size == count:\n        return data\n    if axis in ('x', 'y') and data.size == nx * ny:\n        field = data.reshape(ny, nx)\n        line = field[0, :] if axis == 'x' else field[:, 0]\n        reference = line[None, :] if axis == 'x' else line[:, None]\n        if np.allclose(field, reference, rtol=1e-10, atol=1e-12):\n            return line.copy()\n        raise ValueError(f'{path.name}は二次元的に変化します。直交した1D実座標に分離できません。曲線座標用の描画が必要です。')\n    raise ValueError(f'{path.name}: 要素数を確認してください ({data.size})')\n\ndef geometry(case_dir=CASE_DIR):\n    \"\"\"必要になった時点で初めてRUNINFO、metric、固定マスクを読む。\"\"\"\n    if not (0 <= X_INDEX < nx and 0 <= SURFACE_INDEX < nz):\n        raise ValueError('X_INDEX / SURFACE_INDEXが範囲外です')\n    if not (case_dir / 'RUNINFO').is_file():\n        raise FileNotFoundError(f'{case_dir}: RUNINFOがありません。CASE_DIRを実験フォルダへ変更してください')\n    module_dir = str(KINACO_PYTHON_DIR)\n    if module_dir not in sys.path:\n        sys.path.append(module_dir)\n    kinaco = _demo_kinaco\n    run = kinaco.Run(str(case_dir / 'RUNINFO'))\n    result = {}\n    for axis, count in (('x', nx), ('y', ny), ('z', nz)):\n        base = np.asarray(getattr(run, f'delta_{axis}'), dtype=float).reshape(-1)\n        if base.size == 1:\n            base = np.full(count, base.item())\n        if base.size != count:\n            raise ValueError(f'delta_{axis}: 要素数が{count}ではありません')\n        width = base if RUN_DELTA_INCLUDES_METRIC else base * metric_vector(axis, count, case_dir)\n        if not np.all(np.isfinite(width) & (width > 0)):\n            raise ValueError(f'{axis}方向のセル幅に異常があります')\n        edges = np.r_[0.0, np.cumsum(width)]\n        if axis == 'z':\n            edges -= edges[-1]\n        result[f'd{axis}'] = width\n        result[f'{axis}_edges'] = edges\n        result[f'{axis}_center'] = (edges[:-1] + edges[1:]) / 2\n    raw = map_file(case_dir / 'TOPOMASK', (nz, ny, nx), np.int8)\n    result['wet_cross'] = np.array(raw[:, :, X_INDEX] != 0, copy=True)\n    result['wet_surface'] = np.array(raw[SURFACE_INDEX] != 0, copy=True)\n    del raw\n    return result\n\ndef wet_for_view(view, geo):\n    return geo[f'wet_{view}']\n\ndef view_coordinates(variable, view, geo):\n    layout = GRID_LAYOUT[variable]\n    if layout == 'index':\n        if view == 'surface':\n            return (np.arange(nx), np.arange(ny), 'X index', 'Y index')\n        return (np.arange(ny), np.arange(nz), 'Y index', 'Z index (bottom to top)')\n    if layout not in ('center', 'x_face_upper', 'y_face_upper', 'z_face_upper'):\n        raise ValueError(f'GRID_LAYOUT[{variable}]が不正です')\n    coords = {}\n    for axis in 'xyz':\n        coords[axis] = geo[f'{axis}_edges'][1:] if layout == f'{axis}_face_upper' else geo[f'{axis}_center']\n    if view == 'surface':\n        return (coords['x'], coords['y'], 'X [m]', 'Y [m]')\n    return (coords['y'], coords['z'], 'Y [m]', 'Z reference [m]')\n\ndef mask_values(values, view, geo):\n    result = values.copy()\n    result[~wet_for_view(view, geo) | ~np.isfinite(result)] = np.nan\n    return result\n\ndef selected_stamps(files):\n    stamps = sorted(files)[TIME_SELECTION]\n    if not stamps:\n        raise ValueError('処理対象の時刻がありません')\n    return stamps\n\ndef prepare_output(variable, view, geo, case_dir=CASE_DIR, analysis_dir=ANALYSIS_DIR, case_number=None):\n    folder = analysis_dir / variable / (f'cross_x_{X_INDEX}' if view == 'cross' else f'surface_k_{SURFACE_INDEX}')\n    folder.mkdir(parents=True, exist_ok=True)\n    for kind in ('png', 'gif', 'npy', 'csv'):\n        (folder / kind).mkdir(parents=True, exist_ok=True)\n    a, b, xlabel, ylabel = view_coordinates(variable, view, geo)\n    np.savez(result_path(folder / 'npy' / 'coordinates.npz', case_number), horizontal=a, vertical=b, xlabel=xlabel, ylabel=ylabel, layout=GRID_LAYOUT[variable], x_index=X_INDEX, surface_index=SURFACE_INDEX, x_edges=geo['x_edges'], y_edges=geo['y_edges'], z_edges=geo['z_edges'])\n    metadata = {'case_dir': str(case_dir.resolve()), 'variable': variable, 'view': view, 'shape_3d': [nz, ny, nx], 'raw_dtype': RAW_DTYPE, 'grid_layout': GRID_LAYOUT[variable], 'x_index': X_INDEX, 'surface_index': SURFACE_INDEX, 'run_delta_includes_metric': RUN_DELTA_INCLUDES_METRIC, 'metric_dtype': '>f8', 'fixed_reference_z': True, 'mask': 'tracer TOPOMASK; face-specific masks are not reconstructed', 'summary': 'unweighted mean of finite grid samples, not transport', 'time_axis': 'selected output sequence index; original timestamp preserved', 'shear2_min': SHEAR2_MIN if variable == 'Ri' else None, 'ri_reference': RI_REFERENCE if variable == 'Ri' else None, 'plot': PLOT_SETTINGS[variable], 'fps': FPS}\n    result_path(folder / 'metadata.json', case_number).write_text(json.dumps(metadata, ensure_ascii=False, indent=2))\n    return folder\n\ndef color_settings(variable):\n    setting = PLOT_SETTINGS[variable]\n    low, high = setting['limits']\n    if setting['scale'] == 'log':\n        if not 0 < low < high:\n            raise ValueError(f'{variable}: logの表示範囲は正にしてください')\n        return (np.geomspace(low, high, 61), LogNorm(low, high))\n    if not low < high:\n        raise ValueError(f'{variable}: 表示範囲が不正です')\n    if setting['scale'] == 'symlog':\n        threshold = setting['linthresh']\n        positive = np.geomspace(threshold, high, 50)\n        if low != -high or not 0 < threshold < high:\n            raise ValueError(f'{variable}: symlogは対称範囲と正のlinthreshを設定してください')\n        return (np.r_[-positive[::-1], 0.0, positive], SymLogNorm(threshold, vmin=low, vmax=high, base=10))\n    return (np.linspace(low, high, 61), Normalize(low, high))\n\ndef draw_frame(variable, view, values, stamp, geo, folder, writer, case_number=None):\n    if not (MAKE_PNG or MAKE_GIF):\n        return\n    settings = PLOT_SETTINGS[variable]\n    levels, norm = color_settings(variable)\n    plotted = values.copy()\n    if settings['scale'] == 'log':\n        plotted[plotted <= 0] = np.nan\n    a, b, xlabel, ylabel = view_coordinates(variable, view, geo)\n    fig, ax = plt.subplots(figsize=FIGSIZE, dpi=DPI)\n    try:\n        ax.set_facecolor('lightgray')\n        if np.any(np.isfinite(plotted)):\n            contour = ax.contourf(a, b, np.ma.masked_invalid(plotted), levels=levels, norm=norm, cmap=settings['cmap'], extend='both', corner_mask=False)\n            finite = plotted[np.isfinite(plotted)]\n            if variable == 'S' and finite.min() < CONTOUR_SALINITY < finite.max():\n                ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[CONTOUR_SALINITY], colors='green', linewidths=1.2)\n            if variable == 'Ri' and finite.min() < RI_REFERENCE < finite.max():\n                ax.contour(a, b, np.ma.masked_invalid(plotted), levels=[RI_REFERENCE], colors='black', linewidths=1.2)\n        else:\n            contour = plt.cm.ScalarMappable(norm=norm, cmap=settings['cmap'])\n            ax.text(0.5, 0.5, 'No valid data', transform=ax.transAxes, ha='center')\n        fig.colorbar(contour, ax=ax, label=settings['label'])\n        ax.set(title=f'{variable} | {view} | {stamp}', xlabel=xlabel, ylabel=ylabel)\n        fig.tight_layout()\n        if MAKE_PNG:\n            fig.savefig(result_path(folder / 'png' / f'{variable}.{stamp}.png', case_number), dpi=DPI)\n        if writer is not None:\n            fig.canvas.draw()\n            writer.append_data(np.asarray(fig.canvas.buffer_rgba())[:, :, :3].copy())\n    finally:\n        plt.close(fig)\n\ndef writer_for(folder, variable, case_number=None):\n    from contextlib import nullcontext\n    if not MAKE_GIF:\n        return nullcontext(None)\n    if FPS <= 0:\n        raise ValueError('FPSは正の値にしてください')\n    return imageio.get_writer(str(result_path(folder / 'gif' / f'{variable}.gif', case_number)), format='GIF-PIL', mode='I', duration=1.0 / FPS, loop=0)\n\ndef summary_row(i, stamp, values):\n    finite = values[np.isfinite(values)]\n    return {'step': i, 'stamp': stamp, 'valid_count': finite.size, 'sample_mean': float(finite.mean()) if finite.size else np.nan, 'min': float(finite.min()) if finite.size else np.nan, 'max': float(finite.max()) if finite.size else np.nan}\n\ndef finish_summary(folder, variable, stamps, rows, case_number=None, *, draw_mean=True):\n    with result_path(folder / 'csv' / 'summary.csv', case_number).open('w', newline='') as f:\n        writer = csv.DictWriter(f, fieldnames=list(rows[0]))\n        writer.writeheader()\n        writer.writerows(rows)\n    np.save(result_path(folder / 'npy' / 'processed_times.npy', case_number), np.asarray(stamps))\n    if not draw_mean:\n        return\n    fig, ax = plt.subplots(figsize=(9, 4))\n    try:\n        ax.plot([r['step'] for r in rows], [r['sample_mean'] for r in rows])\n        ax.set(xlabel='Selected output step', ylabel=PLOT_SETTINGS[variable]['label'], title=f'{variable}: unweighted sample mean')\n        ax.grid(alpha=0.3)\n        fig.tight_layout()\n        fig.savefig(result_path(folder / 'png' / 'sample_mean_timeseries.png', case_number), dpi=DPI)\n    finally:\n        plt.close(fig)\n    print(f'保存先: {folder}')\n\ndef process_variable(variable, views):\n    files = list_files(variable)\n    stamps = selected_stamps(files)\n    geo = geometry()\n    for view in views:\n        folder = prepare_output(variable, view, geo)\n        rows = []\n        with writer_for(folder, variable) as writer:\n            for i, stamp in enumerate(stamps):\n                values = mask_values(read_view(files[stamp], variable, view), view, geo)\n                if SAVE_ARRAYS:\n                    np.save(folder / 'npy' / f'{variable}.{stamp}.npy', values)\n                rows.append(summary_row(i, stamp, values))\n                draw_frame(variable, view, values, stamp, geo, folder, writer)\n                del values\n                if i == 0 or (i + 1) % 20 == 0 or i + 1 == len(stamps):\n                    print(f'{variable}/{view}: {i + 1}/{len(stamps)}  {stamp}')\n        finish_summary(folder, variable, stamps, rows)\n\n\ndef result_path(path, case_number):\n    # 模擬ケースは整数のケース番号を使う。\n    if case_number is None:\n        return path\n    return path.with_name(f'{path.stem}_{case_number}{path.suffix}')\n\nsections = SimpleNamespace(\n    list_files=list_files, selected_stamps=selected_stamps, geometry=geometry,\n    map_file=map_file, mask_values=mask_values, read_view=read_view,\n    prepare_output=prepare_output, writer_for=writer_for,\n    summary_row=summary_row, draw_frame=draw_frame, finish_summary=finish_summary,\n)\n\nSALINITY_RATIO_GRAVITY = 9.81\n\"\"\"Gravity [m/s²] of the project's salinity-ratio convention.\"\"\"\n\nSALINITY_RATIO_SOURCE = \"salinity_ratio\"\n\n\ndef salinity_ratio_gravity(ocean_salinity=35.0, river_salinity=20.0, gravity=SALINITY_RATIO_GRAVITY):\n    \"\"\"Return the mouth-Fr reduced gravity g (S_ocean − S_river)/S_ocean in m/s².\n\n    This is the convention used for the existing mouth Fr peaks and the Fr_2\n    calibration: 9.81 × (35 − 20)/35 ≈ 4.2043 m/s². The linear-EOS value from\n    ``reduced_gravity`` (≈0.118 m/s² for β=8e-4 /psu) is a separate option.\n    \"\"\"\n    ocean, river, gravity = float(ocean_salinity), float(river_salinity), float(gravity)\n    if not np.isfinite([ocean, river, gravity]).all() or not ocean > river >= 0 or gravity <= 0:\n        raise ValueError(\"Need finite gravity > 0 and ocean salinity > river salinity >= 0\")\n    return gravity * (ocean - river) / ocean\n\ndef process_mouth_velocity(case_dir, analysis_dir, case_number):\n    files = sections.list_files(\"V\", case_dir)\n    stamps = sections.selected_stamps(files)\n    geo = sections.geometry(case_dir)\n    x0, x1 = MOUTH_X_RANGE\n    z0, z1 = MOUTH_Z_RANGE\n    j = MOUTH_Y_INDEX\n    if not (0 <= x0 < x1 <= nx and 0 <= z0 < z1 <= nz and 0 <= j < ny):\n        raise ValueError(\"河口の指定範囲を確認してください\")\n    raw_mask = sections.map_file(case_dir / \"TOPOMASK\", (nz, ny, nx), np.int8)\n    wet = np.array(raw_mask[z0:z1, j, x0:x1] != 0)\n    if MOUTH_V_FACE == \"positive\":\n        if j + 1 >= ny:\n            raise ValueError(\"正側の隣接セルが必要です\")\n        wet &= raw_mask[z0:z1, j + 1, x0:x1] != 0\n    elif MOUTH_V_FACE == \"negative\":\n        if j == 0:\n            raise ValueError(\"負側の隣接セルが必要です\")\n        wet &= raw_mask[z0:z1, j - 1, x0:x1] != 0\n    elif MOUTH_V_FACE != \"center_like\":\n        raise ValueError(\"MOUTH_V_FACEを確認してください\")\n    del raw_mask\n    areas = geo[\"dz\"][z0:z1, None] * geo[\"dx\"][None, x0:x1]\n    wet_area = float(areas[wet].sum())\n    if wet_area <= 0:\n        raise ValueError(\"指定範囲に水域がありません\")\n    g_prime = salinity_ratio_gravity() if G_PRIME is None else G_PRIME\n    g_prime_source = SALINITY_RATIO_SOURCE if G_PRIME is None else \"manual\"\n    if not (np.isfinite(g_prime) and g_prime > 0 and np.isfinite(MOUTH_DEPTH) and MOUTH_DEPTH > 0):\n        raise ValueError(\"G_PRIMEとMOUTH_DEPTHは正の有限値が必要です\")\n    folder = analysis_dir / \"V_mouth\" / g_prime_source\n    folder.mkdir(parents=True, exist_ok=True)\n    for kind in (\"png\", \"gif\", \"npy\", \"csv\"):\n        (folder / kind).mkdir(parents=True, exist_ok=True)\n    rows = []\n    for i, stamp in enumerate(stamps):\n        raw = sections.map_file(files[stamp], (nz, ny, nx))\n        values = np.array(raw[z0:z1, j, x0:x1], dtype=float, copy=True)\n        del raw\n        valid = wet & np.isfinite(values)\n        valid_area = float(areas[valid].sum())\n        # 欠測がある場合、部分的な流量を河口全体の流量として表示しない。\n        complete = np.array_equal(valid, wet)\n        mean_v = float(np.sum(values[valid] * areas[valid]) / wet_area) if complete else np.nan\n        q = float(np.sum(values[valid] * areas[valid])) if complete else np.nan\n        row = {\"step\": i, \"stamp\": stamp, \"mean_V_m_s\": mean_v,\n               \"Q_m3_s_reference\": q, \"wet_area_m2\": wet_area,\n               \"finite_area_fraction\": valid_area / wet_area,\n               \"Fr\": abs(mean_v) / np.sqrt(g_prime * MOUTH_DEPTH),\n               \"g_prime_m_s2\": g_prime, \"g_prime_source\": g_prime_source}\n        rows.append(row)\n    with result_path(folder / \"csv\" / \"mouth_velocity.csv\", case_number).open(\"w\", newline=\"\") as f:\n        writer = csv.DictWriter(f, fieldnames=list(rows[0]))\n        writer.writeheader(); writer.writerows(rows)\n    result_path(folder / \"metadata.json\", case_number).write_text(json.dumps({\n        \"case_dir\": str(case_dir.resolve()), \"x_range\": [x0,x1], \"z_range\": [z0,z1],\n        \"y_index\": j, \"v_face\": MOUTH_V_FACE, \"g_prime\": g_prime,\n        \"g_prime_m_s2\": g_prime, \"g_prime_source\": g_prime_source,\n        \"mouth_depth\": MOUTH_DEPTH, \"area\": \"fixed reference dx*dz; no SSH/partial-cell correction\",\n        \"note\": \"Confirm raw V face position; output is not a verified model-integrated discharge\",\n    },ensure_ascii=False,indent=2))\n    for key, label in ((\"mean_V_m_s\", \"Area-weighted mouth V [m/s]\"),\n                       (\"Q_m3_s_reference\", \"Reference-area discharge [m3/s]\"), (\"Fr\", \"Mouth Fr\")):\n        fig, ax = plt.subplots(figsize=(9, 4))\n        try:\n            ax.plot([r[\"step\"] for r in rows], [r[key] for r in rows])\n            ax.set(xlabel=\"Selected output step\", ylabel=label)\n            if key == \"Fr\": ax.axhline(1., color=\"gray\", linestyle=\"--\")\n            ax.grid(alpha=.3); fig.tight_layout()\n            fig.savefig(result_path(folder / \"png\" / f\"{key}.png\", case_number), dpi=DPI)\n        finally: plt.close(fig)\n    print(f\"保存先: {folder}\")\n\ndef calculate_richardson(buoyancy2, shear2):\n    valid = np.isfinite(buoyancy2) & np.isfinite(shear2) & (shear2 > SHEAR2_MIN)\n    ri = np.full(buoyancy2.shape, np.nan)\n    # where指定で、無効な分母による割り算そのものを避ける。\n    np.divide(buoyancy2, shear2, out=ri, where=valid)\n    ri[~np.isfinite(ri)] = np.nan\n    return ri\n\n\ndef process_richardson(views, case_dir, analysis_dir, case_number, *, draw=True):\n    n_files, s_files = sections.list_files(\"BFREQ2\", case_dir), sections.list_files(\"SFREQ2\", case_dir)\n    if n_files.keys() != s_files.keys():\n        raise ValueError(\n            f\"時刻不一致。SFREQ2にない: {sorted(n_files.keys()-s_files.keys())[:5]}, \"\n            f\"BFREQ2にない: {sorted(s_files.keys()-n_files.keys())[:5]}\"\n        )\n    if SHEAR2_MIN < 0 or not np.isfinite(SHEAR2_MIN):\n        raise ValueError(\"SHEAR2_MINは有限の0以上の値にしてください\")\n    if not GRID_LAYOUT[\"BFREQ2\"] == GRID_LAYOUT[\"SFREQ2\"] == GRID_LAYOUT[\"Ri\"]:\n        raise ValueError(\"BFREQ2、SFREQ2、Riは同じ格子配置を指定してください\")\n    stamps = sections.selected_stamps(n_files)\n    geo = sections.geometry(case_dir)\n    for view in views:\n        folders = {v: sections.prepare_output(v, view, geo, case_dir, analysis_dir, case_number) for v in (\"BFREQ2\", \"SFREQ2\", \"Ri\")}\n        # 入力2変数の描画も同じループで行う。無関係な変数は読まない。\n        from contextlib import ExitStack\n        rows = {v: [] for v in folders}\n        with ExitStack() as stack:\n            writers = ({v: stack.enter_context(sections.writer_for(folders[v], v, case_number)) for v in folders}\n                       if draw else {})\n            for i, stamp in enumerate(stamps):\n                n2 = sections.mask_values(sections.read_view(n_files[stamp], \"BFREQ2\", view), view, geo)\n                s2 = sections.mask_values(sections.read_view(s_files[stamp], \"SFREQ2\", view), view, geo)\n                ri = calculate_richardson(n2, s2)\n                fields = {\"BFREQ2\": n2, \"SFREQ2\": s2, \"Ri\": ri}\n                for variable, values in fields.items():\n                    if SAVE_ARRAYS:\n                        np.save(result_path(folders[variable] / \"npy\" / f\"{variable}.{stamp}.npy\", case_number), values)\n                    row = sections.summary_row(i, stamp, values)\n                    if variable == \"Ri\":\n                        finite = values[np.isfinite(values)]\n                        row[\"fraction_Ri_negative\"] = float(np.mean(finite < 0)) if finite.size else np.nan\n                        row[\"fraction_0_le_Ri_lt_reference\"] = float(np.mean((finite >= 0) & (finite < RI_REFERENCE))) if finite.size else np.nan\n                        # 分母はRiを計算できた格子点数。体積割合ではない。\n                    elif variable == \"SFREQ2\":\n                        row[\"negative_count\"] = int(np.sum(np.isfinite(s2) & (s2 < 0)))\n                        row[\"excluded_small_shear_count\"] = int(np.sum(np.isfinite(s2) & (s2 >= 0) & (s2 <= SHEAR2_MIN)))\n                    rows[variable].append(row)\n                    if draw:\n                        sections.draw_frame(variable, view, values, stamp, geo, folders[variable], writers[variable], case_number)\n                del fields, n2, s2, ri, values\n                if i == 0 or (i+1)%20 == 0 or i+1 == len(stamps):\n                    print(f\"Richardson/{view}: {i+1}/{len(stamps)}  {stamp}\")\n        for variable in folders:\n            sections.finish_summary(folders[variable], variable, stamps, rows[variable], case_number, draw_mean=draw)\n\ndef process_salinity_gradient(case_dir, analysis_dir, case_number):\n    files = sections.list_files(\"S\", case_dir)\n    stamps = sections.selected_stamps(files)\n    geo = sections.geometry(case_dir)\n    z = geo[\"z_center\"]\n    grad_geo = dict(geo)\n    grad_geo[\"z_center\"] = (z[:-1] + z[1:]) / 2\n    grad_geo[\"wet_cross\"] = geo[\"wet_cross\"][:-1] & geo[\"wet_cross\"][1:]\n    folder = sections.prepare_output(\"dS_dz\", \"cross\", grad_geo, case_dir, analysis_dir, case_number)\n    rows = []\n    with sections.writer_for(folder, \"dS_dz\", case_number) as writer:\n        for i, stamp in enumerate(stamps):\n            salinity = sections.mask_values(sections.read_view(files[stamp], \"S\", \"cross\"), \"cross\", geo)\n            gradient = np.diff(salinity, axis=0) / np.diff(z)[:, None]\n            gradient[~grad_geo[\"wet_cross\"] | ~np.isfinite(gradient)] = np.nan\n            if SAVE_ARRAYS:\n                np.save(result_path(folder / \"npy\" / f\"dS_dz.{stamp}.npy\", case_number), gradient)\n            rows.append(sections.summary_row(i, stamp, gradient))\n            sections.draw_frame(\"dS_dz\", \"cross\", gradient, stamp, grad_geo, folder, writer, case_number)\n            del salinity, gradient\n        sections.finish_summary(folder, \"dS_dz\", stamps, rows, case_number)";
