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
  const packageImport = {numpy: "import numpy\n", matplotlib: "import matplotlib\n", imageio: "import imageio\n", PIL: "import PIL\n"}[root] ?? "";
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
  if (Object.hasOwn(researchToolApi, name)) return true;
  return typeof name === "string" && name.length <= 180 &&
    /^(?:builtins|pathlib|sys|json|csv|contextlib|copy|numpy|matplotlib|imageio|kinaco|PIL|os|tomllib|importlib|re|math|warnings|dataclasses|uuid|numbers|collections|datetime|f90nml|enum|hashlib|contourpy|IPython|plume|argparse|bisect|types|tempfile)(?:\.[\p{ID_Start}_][\p{ID_Continue}]*)*$/u.test(name);
}

function findApiCallExercise(name) {
  if (name === "kinaco" || name.startsWith("kinaco.")) return;
  const lookup = name
    .replace(/^builtins\./, "")
    .replace(/^numpy\./, "np.")
    .replace(/^matplotlib\.pyplot\./, "plt.")
    .replace(/^imageio\.v2\./, "imageio.")
    .replace(/^(pathlib|contextlib|matplotlib\.colors|matplotlib\.ticker)\./, "");
  return callPracticeChapters.flatMap(chapter => chapter.entries)
    .find(entry => entry.data[0] === lookup);
}

function createApiLesson(name, kind) {
  kind = Object.hasOwn(apiKindLabels, kind) ? kind : (plumeCatalog[name] ?? researchSyntaxCatalog[name] ?? researchToolApi[name])?.kind ?? "";
  const type = apiKindLabels[kind] ?? "API";
  const kinaco = name === "kinaco" || name.startsWith("kinaco.");
  const note = japaneseLessonNotes[name];
  const guide = getBeginnerGuide(name);
  const direct = findApiCallExercise(name);
  const sample = getApiLessonPractice(name, kind, guide, note, direct);
  const practice = sample?.task ? sample : undefined;
  const purpose = (plumeCatalog[name] ?? researchSyntaxCatalog[name] ?? researchToolApi[name])?.purpose || coverageApiExplanations[name]?.purpose || sample?.purpose || guide?.purpose || note?.purpose;
  return {
    id: "api:" + name,
    apiLesson: {name, type: kind},
    apiPractice: practice,
    apiExample: practice ? undefined : sample,
    knowledgeCheck: sample?.reading ?? (practice ? undefined : apiKnowledgeCheck(name, kind)),
    training: practice?.checks ? {checks: practice.checks} : undefined,
    expectedOutput: practice?.expectedOutput,
    outputSuffix: practice?.outputSuffix,
    fixture: sample?.fixture || "",
    data: [
      name, name, type, sample?.goal || purpose || name + " の目的と書き方を理解する",
      apiKindExplanations[kind] || "",
      sample?.intro || (kinaco ? "登録したKINACOソースに含まれる項目です。" : ""),
      practice?.task || "", practice?.hint || "", sample?.example || "",
      practice?.starter || "", practice?.solution || ""
    ]
  };
}

const inspectionExample = `from inspect import signature

details = signature(sorted)
print(list(details.parameters))`;
const inspectionStarter = `import json
from inspect import signature

details = ...  # json.dump の書式を調べる
print(list(details.parameters)[:3])`;
const inspectionData = [
  "APIを実行環境で調べる", "APIを実行環境で調べる", "Python APIリファレンス",
  "手元で使えるシグネチャや説明を確認する",
  "signature に sorted という関数を渡すと、sorted がどの名前で入力を受け取るかを表す値が返ります。details.parameters から入力の名前を読み、list で順番に並べると ['iterable', 'key', 'reverse'] と表示されます。",
  "`sorted` の後ろに丸括弧を付けずに渡すので、ここでは並べ替えは起きません。辞書から特定の項目を開くと、その項目が実行環境にあるかも調べられます。",
  "…を置き換え、json.dump に渡せる最初の3つの引数の名前を表示してください。json.dump は値をJSONとしてファイルに書き込む関数です。ここでは入力欄の名前だけを調べます。",
  "signature の丸括弧に json.dump を、その後ろに丸括弧を足さずに渡します。[:3] が名前のリストから先頭3つを取り出します。",
  inspectionExample, inspectionStarter, inspectionStarter.replace("...  # json.dump の書式を調べる", "signature(json.dump)")
];

const referencePractices = {...referencePracticeBasics, ...referencePracticeFiles, ...referencePracticeAnalysis};
const referenceEntries = referenceChapters.map((heading, id) => {
  const title = id ? heading.replace(/^\d+\. /, "") : "Pythonとパッケージのバージョン";
  const source = referenceSource(id);
  const practice = referencePractices[id];
  return {
    id: "reference-" + id, fixture: referenceFixtures[id] ?? "", referenceAnchor: "reference-" + id, expected: practice?.expected,
    data: [
      title, title, "Pythonの使い方", "書き方を小さな例で試す",
      "このページの解説を読み、見本が受け取る値を確認してからエディタで実行します。",
      id === 11 ? "この演習の kinaco.py は説明用の模擬モジュールです。実環境では使用中のモジュールで確認してください。"
        : id === 10 ? "見本が使うPillowのGIF処理では、duration に1フレーム当たりのミリ秒を渡します。旧GIF-PILを指定する場合は秒です。"
        : "見本に必要なファイルや配列は、練習用に用意しています。",
      practice?.task ?? "", practice?.hint ?? "",
      source, practice?.starter ?? "", practice?.solution ?? ""
    ]
  };
});
referenceEntries.push({id: "reference-inspect", fixture: "", referenceAnchor: "appendix", data: inspectionData,
  expected: "['obj', 'fp', 'skipkeys']"});
