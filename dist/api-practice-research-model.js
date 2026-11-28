const researchModelPractices = Object.create(null);
const modelResearch = (...args) => addResearchPractice(researchModelPractices, ...args);

const namelistSetup = `from pathlib import Path
import f90nml
path = Path('RUNINFO')`;
modelResearch("f90nml.read", "function", "RUNINFO を読み、配列の形をz・y・xの軸順で用意する。",
  [["書き方", "f90nml.read(path)"], ["path", "読み取るファイル名。見本は str(path) で 'RUNINFO' を渡します。"]],
  "Fortran のネームリストは、例えば &GEOMETRY から / までを一組にする設定形式です。read はファイルを読み、Namelist という辞書のような値を返します。['geometry'] で組を選び、['dimz'] のように小文字で中の値を取ります。ファイルが存在しなければ FileNotFoundError です。ファイルの内容は変わりません。配列の形は深さ z、横方向 y、もう一つの横方向 x の順です。",
  {
    example: namelistSetup + "\npath.write_text('&GEOMETRY DIMX=3, DIMY=2, DIMZ=1 /', encoding='utf-8')\nconfig = f90nml.read(str(path))\ngeometry = config['geometry']\nanswer = (geometry['dimz'], geometry['dimy'], geometry['dimx'])",
    result: "(1, 2, 3)",
    solution: namelistSetup + "\npath.write_text('&GEOMETRY DIMX=5, DIMY=3, DIMZ=2 /', encoding='utf-8')\nconfig = f90nml.read(str(path))\ngeometry = config['geometry']\nanswer = (geometry['dimz'], geometry['dimy'], geometry['dimx'])",
    hole: "config = f90nml.read(str(path))", expected: "(2, 3, 5)",
    task: "用意された RUNINFO を読み、深さ2・y方向3・x方向5の形を表示してください。読み取った値を config に入れる行を書きます。",
    hint: "f90nml.read の括弧に str(path) を渡します。次の行は config から 'geometry' を選びます。",
    link: ["kinaco-grid", "RUNINFO と格子"]
  });

const researchKinacoFixture = `from pathlib import Path
from types import ModuleType
import json
import numpy

for folder, dims, widths in (("example", (3, 2, 2), (10, 20, 5)), ("case-2", (4, 3, 2), (2, 4, 6))):
    Path(folder).mkdir()
    (Path(folder) / "RUNINFO").write_text(json.dumps({"dims": dims, "widths": widths}), encoding="utf-8")

_kinaco_file = Path('kinaco.py')
_kinaco_file.write_text("""
import json
from pathlib import Path
import numpy as np

class Run:
    def __init__(self, path):
        settings = json.loads(Path(path).read_text(encoding='utf-8'))
        dims, widths = settings['dims'], settings['widths']
        self.dimx, self.dimy, self.dimz = dims
        self.delta_x, self.delta_y, self.delta_z = widths
        self.cell_x = (np.arange(self.dimx) + 0.5) * self.delta_x
        self.cell_y = (np.arange(self.dimy) + 0.5) * self.delta_y
        self.cell_z = (np.arange(self.dimz) + 0.5) * self.delta_z

    def write_data(self, values, name):
        np.asarray(values, dtype='>f4').tofile(name)
""", encoding='utf-8')
kinaco = ModuleType('kinaco')
exec(compile(_kinaco_file.read_text(encoding='utf-8'), str(_kinaco_file), 'exec'), kinaco.__dict__)`;
const mockKinacoNote = "この練習では、教材が用意する小さな模擬 kinaco.py を使います。練習用 RUNINFO の中身は JSON です。実際の KINACO のファイル仕様は使用環境で確認してください。";

modelResearch("kinaco.Run", "class", "RUNINFO のパスを渡して、格子を表す Run を作る。",
  [["path", "RUNINFO の場所を示す文字列。例えば 'example/RUNINFO' を渡すと、そのフォルダの設定を読みます。"]],
  mockKinacoNote + " kinaco.Run(path) はファイルを開いて格子の情報を持つ値を返します。見本の example/RUNINFO は x が3、y が2、z が2です。run.dimx で x 方向の3を読みます。パスが違うと FileNotFoundError が出ます。",
  {
    example: "run = kinaco.Run('example/RUNINFO')\nanswer = run.dimx", result: "3",
    solution: "run = kinaco.Run('case-2/RUNINFO')\nanswer = run.dimx",
    hole: "run = kinaco.Run('case-2/RUNINFO')", expected: "4",
    task: "x が4、y が3、z が2の設定を持つ case-2/RUNINFO を開き、run に入れてください。",
    hint: "kinaco.Run の丸括弧に文字列 'case-2/RUNINFO' を一つだけ渡します。",
    fixture: researchKinacoFixture, link: ["call-5888fb4fc5619b", "Notebookでの kinaco.Run(path) の書き方"]
  });

for (const [axis, position, oldCount, newCount, oldWidth, newWidth] of [
  ["x", 0, 3, 4, 10, 2],
  ["y", 1, 2, 3, 20, 4],
  ["z", 2, 2, 2, 5, 6]
]) {
  const count = "dim" + axis;
  const centers = "cell_" + axis;
  const demo = "run = kinaco.Run('example/RUNINFO')\n";
  const exercise = "run = kinaco.Run('case-2/RUNINFO')\n";
  const centerList = (length, width) => "[" + Array.from({length}, (_, i) => ((i + 0.5) * width).toFixed(1)).join(", ") + "]";
  modelResearch("kinaco.Run." + count, "attribute", axis + "方向に並ぶセルの数を読む。",
    [["run." + count, "整数。丸括弧に渡す値はありません。"]],
    mockKinacoNote + " RUNINFO の dims の" + (position + 1) + "番目がこの軸の格子数です。セルの幅である delta_" + axis + " や、中心座標の配列 " + centers + " と用途を区別します。",
    {
      example: demo + "answer = run." + count, result: String(oldCount),
      solution: exercise + "answer = run." + count, hole: "answer = run." + count, expected: String(newCount),
      task: "用意された run から " + axis + "方向の格子数を取り出し、answer に入れてください。",
      hint: "run の後ろにドットと " + count + " を書きます。",
      fixture: researchKinacoFixture, link: ["kinaco-grid", "格子数の軸順"]
    });
  modelResearch("kinaco.Run." + centers, "attribute", axis + "方向に並ぶセルの中心座標を読む。",
    [["run." + centers, "中心座標を順番に持つ NumPy の配列。丸括弧に渡す値はありません。"]],
    mockKinacoNote + " 幅が " + oldWidth + " の区間は位置0から始まり、一つ目の中心は " + (oldWidth / 2) + " です。以降はセルの幅ずつ進みます。座標の個数は " + count + " と同じです。tolist() で配列を表示しやすいリストにします。",
    {
      example: demo + "centers = run." + centers + "\nanswer = centers.tolist()", result: centerList(oldCount, oldWidth),
      solution: exercise + "centers = run." + centers + "\nanswer = centers.tolist()", hole: "centers = run." + centers, expected: centerList(newCount, newWidth),
      task: "用意された run から " + axis + "方向の中心座標を取り出し、centers に入れてください。",
      hint: "丸括弧なしの run." + centers + " が中心座標の配列です。",
      fixture: researchKinacoFixture, link: ["kinaco-grid", "格子数と座標"]
    });
}

modelResearch("kinaco.Run.write_data", "method", "練習用モデルの入力ファイルを保存し、数値を読み戻す。",
  [["values", "ファイルに順に並べる数値の配列。"], ["name", "書き込むファイルの名前。既にあれば上書きします。"]],
  mockKinacoNote + " write_data は配列を >f4（1個4バイトで大きい桁のバイトを先に置く小数型）に変換して保存し、None を返します。元の配列は保たれます。np.fromfile に同じ型を渡すと、書き込んだ数値を表示して確認できます。",
  {
    example: "import numpy as np\nrun = kinaco.Run('example/RUNINFO')\nvalues = np.array([1.0, 0.5])\nrun.write_data(values, 'TOPOMASK')\nanswer = np.fromfile('TOPOMASK', dtype='>f4').tolist()", result: "[1.0, 0.5]",
    solution: "import numpy as np\nrun = kinaco.Run('case-2/RUNINFO')\nvalues = np.array([0.0, 1.0, 1.0])\nrun.write_data(values, 'TOPOMASK')\nanswer = np.fromfile('TOPOMASK', dtype='>f4').tolist()",
    hole: "run.write_data(values, 'TOPOMASK')", expected: "[0.0, 1.0, 1.0]",
    task: "用意された配列を TOPOMASK に保存し、続く行で同じ値を読み戻せるようにしてください。",
    hint: "run.write_data の最初に values、次に文字列 'TOPOMASK' を渡します。",
    verify: "assert Path('TOPOMASK').read_bytes().hex() == '000000003f8000003f800000'",
    fixture: researchKinacoFixture, link: ["kinaco-binary", "バイナリと型の指定"]
  });
