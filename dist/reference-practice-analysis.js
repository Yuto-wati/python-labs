const referencePracticeAnalysis = {
  8: {
    task: "濁度の測定値 [-1.0, 0.0, 0.01, 0.1, 1.0] のうち、0以下の2個を計算から外してください。残りを LogNorm で、0.01 が 0、1.0 が 1 になる尺度に変換します。計算から外した場所を True とするリストと、残った値の変換結果を2行に表示してください。",
    hint: "np.ma.masked_less_equal(readings, 0) は0以下の場所に印を付けます。LogNorm を作ってから印付きの配列を渡します。返った配列の mask.tolist() で印を、compressed().round(2).tolist() で印のない値を取り出せます。",
    starter: `import numpy as np
from matplotlib.colors import LogNorm

readings = np.array([-1.0, 0.0, 0.01, 0.1, 1.0])
# 0以下に印を付け、残りを対数尺度で変換する
# 印のリストと、変換された値のリストを表示する`,
    solution: `import numpy as np
from matplotlib.colors import LogNorm

readings = np.array([-1.0, 0.0, 0.01, 0.1, 1.0])
valid_readings = np.ma.masked_less_equal(readings, 0)
norm = LogNorm(vmin=0.01, vmax=1.0)
normalized = norm(valid_readings)
print(normalized.mask.tolist())
print(normalized.compressed().round(2).tolist())`,
    expected: "[True, True, False, False, False]\n[0.0, 0.5, 1.0]"
  },
  9: {
    task: "準備済みの diffusivity のうち0以下の値に印を付け、y_centers と z_centers を座標に使って対数尺度の等値線図を作ってください。色と値の対応表であるカラーバーの目盛りを 1e-8、1e-6、1e-3 の3か所に固定し、10の累乗の形でラベルを付けます。最後に、そのカラーバーから目盛りの値を読み出し、リストで表示してください。",
    hint: "np.ma.masked_less_equal(diffusivity, 0) で0以下に印を付けます。fig.colorbar の ticks に FixedLocator(ticks)、format に LogFormatterMathtext(base=10) を渡します。カラーバーから色の目盛りを読むには get_ticks() を使います。",
    starter: `import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LogNorm
from matplotlib.ticker import FixedLocator, LogFormatterMathtext

ticks = [1e-8, 1e-6, 1e-3]
levels = np.geomspace(1e-8, 1e-3, 6)
# 準備済みの diffusivity から、図で使う値を作る
# 対数の等値線図と、目盛りを固定したカラーバーを作る
# カラーバーから目盛りを読み出して表示する`,
    solution: `import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LogNorm
from matplotlib.ticker import FixedLocator, LogFormatterMathtext

ticks = [1e-8, 1e-6, 1e-3]
levels = np.geomspace(1e-8, 1e-3, 6)
plot_values = np.ma.masked_less_equal(diffusivity, 0)
fig, ax = plt.subplots()
artist = ax.contourf(
    y_centers, z_centers, plot_values, levels=levels, norm=LogNorm(vmin=1e-8, vmax=1e-3)
)
colorbar = fig.colorbar(
    artist, ax=ax, ticks=FixedLocator(ticks), format=LogFormatterMathtext(base=10)
)
print(colorbar.get_ticks().tolist())`,
    expected: "[1e-08, 1e-06, 0.001]"
  },
  10: {
    task: "準備済みの frames/00.png と frames/02.png をこの順で読み、2枚を1フレーム250ミリ秒で切り替える practice.gif を作ってください。保存後にGIFを開き、ファイル名、入っているフレームの数、1枚目の表示時間を1行に表示します。",
    hint: "imageio.get_writer に保存先と duration=250 を渡すと、1枚を250ミリ秒表示します。imageio.imread で画像を1枚読み、writer.append_data に渡します。書き込み用の with を出てから Image.open で開き直すと、n_frames と info['duration'] で確認できます。",
    starter: `import imageio.v2 as imageio
from PIL import Image

frame_paths = [output / "frames" / "00.png", output / "frames" / "02.png"]
gif_path = output / "practice.gif"
duration_ms = 250
# GIFの書き込み先を開き、2枚の画像を順に追加する
# GIFを開き直して、ファイル名、枚数、表示時間を確かめる`,
    solution: `import imageio.v2 as imageio
from PIL import Image

frame_paths = [output / "frames" / "00.png", output / "frames" / "02.png"]
gif_path = output / "practice.gif"
duration_ms = 250
with imageio.get_writer(str(gif_path), mode="I", duration=duration_ms, loop=0) as writer:
    for frame_path in frame_paths:
        writer.append_data(imageio.imread(frame_path))

with Image.open(gif_path) as gif:
    print(gif_path.name, gif.n_frames, gif.info["duration"], "ms")`,
    expected: "practice.gif 2 250 ms"
  },
  11: {
    task: "準備済みの模擬モジュール kinaco を読み込み、Run に文字列 'RUNINFO' を渡してください。x、y、z の各方向について、delta_ に方向を足して属性名を作り、その名前で値を読みます。属性名と値の組を、x、y、z の順に3行で表示してください。",
    hint: "kinaco.Run('RUNINFO') が返した値を run に入れます。たとえば direction が 'x' なら f'delta_{direction}' は 'delta_x' になり、getattr(run, 'delta_x') でその値を取り出せます。for の各回で同じ書き方を使います。",
    starter: `import sys

directions = ("x", "y", "z")
module_path = str(module_dir)
previous_kinaco = sys.modules.pop("kinaco", None)
sys.path.insert(0, module_path)
try:
    import kinaco
    # Run を呼び、x、y、z の値を1行ずつ表示する
    pass
finally:
    sys.path.remove(module_path)
    sys.modules.pop("kinaco", None)
    if previous_kinaco is not None:
        sys.modules["kinaco"] = previous_kinaco`,
    solution: `import sys

directions = ("x", "y", "z")
module_path = str(module_dir)
previous_kinaco = sys.modules.pop("kinaco", None)
sys.path.insert(0, module_path)
try:
    import kinaco
    run = kinaco.Run("RUNINFO")
    for direction in directions:
        attribute = f"delta_{direction}"
        print(attribute, getattr(run, attribute))
finally:
    sys.path.remove(module_path)
    sys.modules.pop("kinaco", None)
    if previous_kinaco is not None:
        sys.modules["kinaco"] = previous_kinaco`,
    expected: "delta_x 2\ndelta_y 3\ndelta_z 1"
  }
};
