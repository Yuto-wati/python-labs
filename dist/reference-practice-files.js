const referenceCsvInput = `import csv

records = [
    {"sample_mean": 32.0, "stamp": "0000000_001000", "valid_count": 4},
    {"sample_mean": None, "stamp": "0000000_002000", "valid_count": 0},
    {"sample_mean": 30.5, "stamp": "0000000_003000", "valid_count": 6},
]
path = output / "summary.csv"`;

const referenceContextInput = `from contextlib import ExitStack, nullcontext

jobs = [
    (True, ["frame A", "frame B"]),
    (False, ["frame C"]),
]`;

const referenceBinaryInput = `import numpy as np

shape = (2, 3, 4)
path = case / "S.0000000_001000"
x_index = 1`;

const referencePlotInput = `import numpy as np
import matplotlib.pyplot as plt

x_edges = [0, 2, 5, 9]
y_edges = [-6, -2, 0]
salinity = np.array([[31., 32., 33.], [29., 30., 34.]])`;

const referencePracticeFiles = {
  4: {
    task: "records に3時刻分の集計が入っています。valid_count が 1 以上の行だけを元の順で summary.csv に保存してください。先頭行の列名は左から stamp、valid_count、sample_mean です。ファイルを閉じたら UTF-8 の文字列として読み直し、中身をそのまま表示します。",
    hint: "準備済みの output はファイルを置く場所です。path.open('w', encoding='utf-8', newline='') で書き込み先を開き、DictWriter の fieldnames に列名のリストを渡します。writeheader() で先頭行を書いた後、各 record の valid_count を調べてから writerow(record) を呼びます。",
    starter: referenceCsvInput + `

# path を開き、列名を指定した DictWriter を作る
# 先頭行を書き、件数が 1 以上の行を一つずつ書く
# with の外でファイルを読み直し、その中身を表示する`,
    solution: referenceCsvInput + `

with path.open("w", encoding="utf-8", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=["stamp", "valid_count", "sample_mean"])
    writer.writeheader()
    for record in records:
        if record["valid_count"] >= 1:
            writer.writerow(record)

print(path.read_text(encoding="utf-8"), end="")`,
    expected: "stamp,valid_count,sample_mean\n0000000_001000,4,32.0\n0000000_003000,6,30.5"
  },
  5: {
    task: "jobs から、保存するかどうかの真偽値とフレーム名のリストを1組ずつ取り出してください。組の始めに「保存:」と真偽値を表示します。組ごとに ExitStack を作り、True の場合は準備済みの make_gif_writer()、False の場合は nullcontext(None) を登録します。登録から書き込み役を受け取れた場合は、組の全フレームを1枚ずつ渡します。最後に、with の外で毎回「次の処理へ」と表示してください。練習用の書き込み役は、受け取ったフレームと閉じるタイミングを表示します。",
    hint: "for save, frames in jobs: で組を分けます。選んだ with 用の値を stack.enter_context(...) に渡し、その戻り値を writer に入れます。writer is not None なら、for で frames から1枚ずつ取り出し、writer.append_data(frame) に渡せます。",
    starter: referenceContextInput + `

# 組ごとに「保存:」と真偽値を表示する
# with ExitStack() の中で、保存の有無に合わせて使う値を登録する
# 書き込み役があれば、今回のフレームを順に追加する
# with を出てから「次の処理へ」と表示する`,
    solution: referenceContextInput + `

for save, frames in jobs:
    print("保存:", save)
    with ExitStack() as stack:
        context = make_gif_writer() if save else nullcontext(None)
        writer = stack.enter_context(context)
        if writer is not None:
            for frame in frames:
                writer.append_data(frame)
    print("次の処理へ")`,
    expected: "保存: True\nフレームを追加: frame A\nフレームを追加: frame B\nwriterを閉じました\n次の処理へ\n保存: False\n次の処理へ"
  },
  6: {
    task: "準備済みの塩分ファイルを、dtype に '>f4' を指定して読み込んでください。要素が指定した形 (2, 3, 4) に必要な数だけあるか確認し、その形の配列にします。x_index が 1 の面を取り出して複製し、同じ面の mask_3d が 0 の場所を np.nan に置き換えます。最後に断面の形、有効な数の個数、その数だけの平均を表示してください。",
    hint: "np.prod(shape) で各方向の長さを掛け、raw.size と比べます。salinity[:, :, x_index].copy() なら元の配列とは別に断面を作れます。mask_3d[:, :, x_index] == 0 は置き換える位置を選びます。有効な数は np.isfinite で調べ、np.count_nonzero で数えられます。np.nanmean は nan を飛ばして平均を出します。",
    starter: referenceBinaryInput + `

# ファイルを読み、要素数を確認してから reshape する
# 塩分とマスクの同じ面を選び、マスクが 0 の位置を nan にする
# 断面の形、有効な値の個数、平均を表示する`,
    solution: referenceBinaryInput + `

raw = np.fromfile(path, dtype=">f4")
if raw.size != np.prod(shape):
    raise ValueError("塩分ファイルの要素数が合いません")
salinity = raw.reshape(shape)
cross = salinity[:, :, x_index].copy()
cross[mask_3d[:, :, x_index] == 0] = np.nan

print("shape:", cross.shape)
print("有効な値の個数:", np.count_nonzero(np.isfinite(cross)))
print("有効な値の平均:", np.nanmean(cross))`,
    expected: "shape: (2, 3)\n有効な値の個数: 5\n有効な値の平均: 13.0"
  },
  7: {
    task: "salinity の2行3列を、x_edges と y_edges が示す境界線で区切った色付きの図にしてください。pcolormesh に横の境界、縦の境界、塩分の配列の順に渡し、shading='flat' を指定します。横軸に「Distance [m]」、縦軸に「Depth [m]」の名前を付け、色と値の対応を示す目盛りに「Salinity」と付けます。図に加え、配列の形と図に付いた横軸・縦軸の名前を出力欄に表示してください。",
    hint: "plt.subplots() で図と描画する場所を受け取ります。ax.pcolormesh(...) が返す色付きの描画結果を fig.colorbar(...) に渡します。軸の名前は ax.set(xlabel=..., ylabel=...) で付け、ax.get_xlabel() と ax.get_ylabel() で読み取れます。",
    starter: referencePlotInput + `

# 図と描画する場所を用意し、境界で区切られた色付きの図を描く
# 軸の名前と、色と値の対応を示す目盛りを付ける
# 配列の形と、図に付いた横軸・縦軸の名前を表示する`,
    solution: referencePlotInput + `

fig, ax = plt.subplots(layout="constrained")
artist = ax.pcolormesh(x_edges, y_edges, salinity, shading="flat")
fig.colorbar(artist, ax=ax, label="Salinity")
ax.set(xlabel="Distance [m]", ylabel="Depth [m]")

print("shape:", salinity.shape)
print("xlabel:", ax.get_xlabel())
print("ylabel:", ax.get_ylabel())`,
    expected: "shape: (2, 3)\nxlabel: Distance [m]\nylabel: Depth [m]"
  }
};
