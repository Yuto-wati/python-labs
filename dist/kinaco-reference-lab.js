const referenceExtras = {
  2: `import sys
print(sys.version_info, sys.platform, sys.byteorder)
print("実行環境:", sys.executable)
print("探索パスの最初の3件:", sys.path[:3])
try:
    int("KINACO")
except ValueError:
    print("処理中の例外:", sys.exception())
print("ファイル名の文字コード:", sys.getfilesystemencoding())`,
  3: `import json
from pathlib import Path

path = Path("metadata.json")
settings = {"変数": "塩分", "shape": [2, 3, 4], "missing": None}
with path.open("w", encoding="utf-8") as file:
    json.dump(settings, file, ensure_ascii=False, indent=2, allow_nan=False)
with path.open(encoding="utf-8") as file:
    print(json.load(file))
print(json.loads(json.dumps({1: "時刻"})))`,
  7: `import numpy as np
import matplotlib.pyplot as plt

x_edges, y_edges = [0, 1, 3, 7], [-4, -1, 0]
z = np.array([[2., 3., 4.], [1., 4., 5.]])
fig, ax = plt.subplots(layout="constrained")
artist = ax.pcolormesh(x_edges, y_edges, z, shading="flat")
fig.colorbar(artist, ax=ax, label="Value")
ax.set(xlabel="Distance [m]", ylabel="z [m]")`,
  8: `import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import Normalize, LogNorm, SymLogNorm

data = np.array([[-1., 0., .01, 1.]])
norms = (Normalize(-1, 1), LogNorm(.01, 1), SymLogNorm(.01, vmin=-1, vmax=1))
fig, axes = plt.subplots(3, 1, layout="constrained")
for ax, norm in zip(axes, norms):
    visible = np.ma.masked_less_equal(data, 0) if isinstance(norm, LogNorm) else data
    artist = ax.imshow(visible, cmap="RdBu_r", norm=norm, aspect="auto")
    ax.set_title(type(norm).__name__)
    fig.colorbar(artist, ax=ax)`
};

const referenceFixtures = {
  0: "import numpy, matplotlib, imageio, PIL",
  1: 'from pathlib import Path\nPath("RUNINFO").touch()',
  4: 'from pathlib import Path\noutput = Path(".")',
  5: `from contextlib import contextmanager

@contextmanager
def make_gif_writer():
    class DemoWriter:
        def append_data(self, data):
            print("フレームを追加:", data)
    try:
        yield DemoWriter()
    finally:
        print("writerを閉じました")

save_gif = True
frame = "frame 0"`,
  6: `from pathlib import Path
import numpy as np
case = Path(".")
shape = (2, 3, 4)
np.arange(24, dtype=">f4").tofile(case / "S.0000000_001000")
mask_3d = np.ones(shape, dtype=np.int8)
mask_3d[0, 0, 1] = 0`,
  9: `from pathlib import Path
import numpy as np
output = Path(".")
y_centers, z_centers = [0., 1., 3.], [-3., -1., 0.]
diffusivity = np.geomspace(1e-8, 1e-3, 9).reshape(3, 3)
diffusivity[0, 0] = 0`,
  10: `from pathlib import Path
import numpy as np
import imageio.v2 as imageio
output = Path(".")
(output / "frames").mkdir()
for i in range(3):
    frame = np.zeros((12, 12, 3), dtype=np.uint8)
    frame[:, i:i+5, 1] = 255
    imageio.imwrite(output / "frames" / f"{i:02}.png", frame)`,
  11: `from pathlib import Path
from importlib import invalidate_caches

module_dir = Path("demo_modules").absolute()
module_dir.mkdir()
(module_dir / "kinaco.py").write_text(
    "class Run:\\n    def __init__(self, path):\\n        self.delta_x, self.delta_y, self.delta_z = 2, 3, 1\\n",
    encoding="utf-8",
)
invalidate_caches()`
};

function referenceSource(id) {
  const original = referenceExamples[id] ?? referenceExtras[id];
  if (id === 1) return original + "\nprint(output, runinfo.is_file())";
  if (id === 4) return original + '\nprint((output / "summary.csv").read_text(encoding="utf-8"))';
  if (id === 6) return original.replace("shape = (40, 150, 500)", "shape = (2, 3, 4)").replace("x_index = 73", "x_index = 1") + "\nprint(cross)";
  if (id === 9) return original.replace("plt.close(fig)", "# ブラウザは実行後にFigureを表示します。");
  if (id === 10) return original.replace('format="GIF-PIL", ', "").replace("duration=1.0 / fps", "duration=1000 / fps") +
    '\nfrom PIL import Image\nwith Image.open(output / "S.gif") as gif:\n    print(gif.n_frames, gif.info["duration"], "ms")';
  if (id === 11) return original.replace('module_dir = "/path/to/kinaco/python"', "module_dir = str(module_dir)") +
    '\nsys.modules.pop("kinaco", None)\nsys.path.remove(module_dir)';
  return original;
}

function apiInspectionSource(name) {
  const root = name.split(".")[0];
  const packageImport = {numpy: "import numpy\n", matplotlib: "import matplotlib\n", imageio: "import imageio\n"}[root] ?? "";
  return packageImport + `import importlib
import inspect

name = ${JSON.stringify(name)}
parts = name.split(".")
try:
    obj = importlib.import_module(parts[0])
    for i, part in enumerate(parts[1:], 1):
        try:
            obj = getattr(obj, part)
        except AttributeError:
            obj = importlib.import_module(".".join(parts[:i+1]))
except (ImportError, AttributeError) as error:
    print("このブラウザの実行環境には、この名前がありません。レッスンの書式と引数の説明は引き続き読めます。")
    print(error)
else:
    print(name)
    try:
        print("シグネチャ:", inspect.signature(obj))
    except (TypeError, ValueError):
        pass
    if inspect.isclass(obj):
        print("種類: クラス（値を作るための型）")
    elif callable(obj):
        print("種類: 括弧を付けて呼べる値")
    else:
        print("種類: その名前から読み取れる値")
    print("使う場面や引数の意味は、レッスンの日本語の説明で確認できます。")`;
}

function validApiLessonName(name) {
  return typeof name === "string" && name.length <= 180 &&
    /^(?:builtins|pathlib|sys|json|csv|contextlib|numpy|matplotlib|imageio|kinaco)(?:\.[\p{ID_Start}_][\p{ID_Continue}]*)*$/u.test(name);
}

function createApiLesson(name, kind) {
  const kindLabels = {method: "メソッド", function: "関数", class: "クラス", callable: "呼び出せるオブジェクト", module: "モジュール", attribute: "属性"};
  kind = Object.hasOwn(kindLabels, kind) ? kind : "";
  const type = kindLabels[kind] ?? "API";
  const kinaco = name === "kinaco" || name.startsWith("kinaco.");
  const note = japaneseLessonNotes[name];
  const guide = getBeginnerGuide(name);
  const lookup = name
    .replace(/^builtins\./, "")
    .replace(/^numpy\./, "np.")
    .replace(/^matplotlib\.pyplot\./, "plt.")
    .replace(/^imageio\.v2\./, "imageio.")
    .replace(/^(pathlib|contextlib|matplotlib\.colors|matplotlib\.ticker)\./, "");
  const direct = kinaco ? undefined : callPracticeChapters.flatMap(chapter => chapter.entries)
    .find(entry => entry.data[0] === lookup);
  const instructions = {
    method: "対象クラスのインスタンスを最小の入力で作り、このメソッドを呼び出してください。引数を変えて、戻り値と元のオブジェクトの変化を比べてください。",
    function: "引数と戻り値を調べ、最小の入力と値を一つ変えた入力でこの関数を試してください。実行前に結果を予想します。",
    class: "作成時の必須引数を調べ、最小のインスタンスを作ってください。使いたいメソッドを一つ選び、呼び出したときの結果を確認します。",
    callable: "受け取る入力と出力を確認し、最小の呼び出しを書いてください。NumPyのufuncならスカラーと配列で結果の型や形を比較できます。"
  };
  const exercise = guide?.exercise ?? note?.exercise ?? (kinaco
    ? "使っているKINACOと同じ環境で例題を実行し、引数と戻り値を調べてください。小さなコピーの実験データで呼び出しを試し、元データと結果を照合します。"
    : (guide?.example ? "見本を実行して結果を確認します。入力を1つ変え、どの出力が変わるか予想して再実行してください。" : direct?.data[6] ?? instructions[kind]) ?? "説明を読み、対象を使う最小のコードを書いてください。属性なら値を表示し、型と意味を確認します。");
  const inspect = apiInspectionSource(name);
  return {
    id: "api:" + name,
    apiLesson: {name, type: kind, hasSolution: Boolean(direct)},
    fixture: direct?.fixture ? callPracticeFixture : "",
    data: [
      name, name, type + "のLesson", "使い方を調べ、自分で再現する",
      kinaco ? "選択したKINACOソースで見つかった項目です。" : "",
      kinaco ? "この演習のPython環境では、KINACOをインストールした環境の代わりに使い方の確認ができます。実データでの呼び出しはKINACOが入った環境で行います。" : "",
      exercise,
      direct?.data[7] ?? "必須の引数を一つずつ確認します。メソッドにはインスタンスが必要な場合があります。",
      guide?.example ?? note?.example ?? direct?.data[8] ?? inspect,
      direct?.data[9] ?? (guide?.example ?? note?.example ?? inspect) + "\n\n# 入力を変え、結果を print で確認する。",
      direct?.data[10] ?? ""
    ]
  };
}

const inspectionData = [
  "APIを実行環境で調べる", "APIを実行環境で調べる", "Python APIリファレンス",
  "手元で使えるシグネチャや説明を確認する",
  "辞書から選んだ項目を、ブラウザのPythonで調べます。",
  "ライブラリの版によって、利用できる項目や引数が異なります。実行結果で、このブラウザにその名前があるかを確かめます。",
  "実行して使い方を読み、コード内の name を同じライブラリの別のAPIへ変更してください。",
  "別のライブラリを調べるときは、そのライブラリの import も追加してください。",
  apiInspectionSource("pathlib.Path"), apiInspectionSource("pathlib.Path"), apiInspectionSource("pathlib.Path")
];

const referenceEntries = referenceChapters.map((heading, id) => {
  const title = id ? heading.replace(/^\d+\. /, "") : "Pythonとパッケージのバージョン";
  const source = referenceSource(id);
  return {
    id: "reference-" + id, fixture: referenceFixtures[id] ?? "", referenceAnchor: "reference-" + id,
    data: [
      title, title, "Pythonの使い方", "書き方を小さな例で試す",
      "このページの解説を読み、見本が受け取る値を確認してからエディタで実行します。",
      id === 11 ? "この演習の kinaco.py は説明用の模擬モジュールです。実環境では使用中のモジュールで確認してください。"
        : id === 10 ? "見本が使うPillowのGIF処理では、duration に1フレーム当たりのミリ秒を渡します。旧GIF-PILを指定する場合は秒です。"
        : "見本に必要なファイルや配列は、練習用に用意しています。",
      "入力値や設定を1つ変え、実行結果がどう変わるか確認してください。",
      "変える前の出力を予想し、Pythonの結果と比べてください。",
      source, source, source
    ]
  };
});
referenceEntries.push({id: "reference-inspect", fixture: "", referenceAnchor: "appendix", data: inspectionData});
