const groups = [
  {name: "Python の基礎", lessons: [
    ["変数とデータ型", "Pythonをはじめよう", "変数と print() を使って、値を保存して表示してみましょう。", "変数に値を入れる",
     "変数は値に付ける名前です。<code>name = 'Python'</code> は、文字列 <code>'Python'</code> を変数 <code>name</code> に代入します。数値には整数 <code>int</code> や小数 <code>float</code> があります。",
     "<code>print()</code> で値を表示できます。文字列の先頭に <code>f</code> を付けると、波括弧 <code>{ }</code> の中に変数や式を埋め込めます。",
     "価格を120円、個数を3個とし、掛け算で合計を求めて「合計は360円です」と表示しましょう。",
     "掛け算には * を使います。f文字列の {total} に計算結果を入れられます。",
     "# 変数に値を入れる\nname = 'Python'\nlessons = 9\n\n# f文字列で値を埋め込む\nprint(f'{name} のレッスンは {lessons} 個です')\nprint(type(lessons))",
     "price = 120\nquantity = 3\n# 価格と個数を掛けて、合計を表示する",
     "price = 120\nquantity = 3\ntotal = price * quantity\nprint(f'合計は{total}円です')"],
    ["条件分岐と繰り返し", "条件と繰り返し", "点数のリストから合格者を数えましょう。", "if と for を組み合わせる",
     "<code>for</code> はリストの要素を順番に取り出し、<code>if</code> は条件が真のときに処理を実行します。行頭のインデントで処理のまとまりを表します。",
     "<code>score &gt;= 60</code> は60点以上かどうかを判定します。<code>passed += 1</code> で人数を1増やせます。",
     "点数リストから80点以上の人数を数えましょう。", "60を80に変えると、同じ仕組みを使えます。",
     "scores = [52, 81, 79, 95, 60]\npassed = 0\nfor score in scores:\n    if score >= 60:\n        passed += 1\nprint(passed)",
     "scores = [52, 81, 79, 95, 60]\npassed = 0\n# 80点以上の人数を数える",
     "scores = [52, 81, 79, 95, 60]\npassed = 0\nfor score in scores:\n    if score >= 80:\n        passed += 1\nprint(passed)"],
    ["関数とコレクション", "関数をつくる", "何度も使う処理を関数にまとめましょう。", "リストを関数に渡す",
     "<code>def</code> で関数を定義し、<code>return</code> で計算結果を返します。リストは複数の値を順序付きで保持できます。",
     "<code>sum()</code> は合計、<code>len()</code> は要素数を返します。辞書はキーで値を参照できるので、複数の集計結果を名前付きで返せます。",
     "点数の合計と最大値を、キーが total と max の辞書にして返しましょう。", "最大値は max(values) で求められます。",
     "def summarize(values):\n    return {'count': len(values), 'mean': sum(values) / len(values)}\n\nprint(summarize([56, 82, 90]))",
     "def summarize(values):\n    # 合計と最大値を辞書にする\n    pass\n\nprint(summarize([56, 82, 90]))",
     "def summarize(values):\n    return {'total': sum(values), 'max': max(values)}\n\nprint(summarize([56, 82, 90]))"]
  ]},
  {name: "データ分析", lessons: [
    ["NumPy", "配列でまとめて計算", "NumPy を使い、複数の数値を一度に処理しましょう。", "配列とベクトル化",
     "<code>np.array()</code> で配列を作ります。配列に定数を足したり掛けたりすると、各要素に同じ演算が適用されます。",
     "<code>np.mean()</code> で平均を計算します。<code>np.std()</code> の既定値は母標準偏差です。",
     "摂氏 [0, 10, 20, 30] を華氏に変換して表示しましょう。", "配列 c に対し c * 9 / 5 + 32 を計算します。",
     "import numpy as np\n\nscores = np.array([52, 81, 79, 95, 60])\nprint('平均:', np.mean(scores))\nprint('平均との差:', scores - np.mean(scores))",
     "import numpy as np\nc = np.array([0, 10, 20, 30])\n# 華氏に変換する",
     "import numpy as np\nc = np.array([0, 10, 20, 30])\nprint(c * 9 / 5 + 32)"],
    ["pandas", "表データを集計する", "pandas で売上データを読み解きましょう。", "DataFrame と groupby",
     "<code>DataFrame</code> は行と列を持つ表です。<code>df['sales']</code> で売上列を取得できます。CSVファイルを読む場合は <code>pd.read_csv()</code> が使えます。",
     "<code>groupby('store')['sales'].sum()</code> は店舗ごとに行をまとめ、売上の合計を返します。",
     "店舗 A と B の1件あたりの平均売上を求めましょう。", "sum() の代わりに mean() を使います。",
     "import pandas as pd\n\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'B'],\n                   'sales': [120, 200, 180, 300]})\nprint(df.groupby('store')['sales'].sum())",
     "import pandas as pd\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'B'],\n                   'sales': [120, 200, 180, 300]})\n# 店舗ごとの平均を表示する",
     "import pandas as pd\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'B'],\n                   'sales': [120, 200, 180, 300]})\nprint(df.groupby('store')['sales'].mean())"],
    ["Matplotlib", "グラフを描く", "値の並びをグラフにして、変化を見てみましょう。", "関数を折れ線で可視化する",
     "<code>np.linspace(-3, 3, 100)</code> は −3 から 3 までの等間隔な100点を作ります。各点で関数の値を求めます。",
     "<code>plt.plot(x, y)</code> は点を線でつなぎます。複数の線にラベルを付けて <code>plt.legend()</code> で凡例を表示できます。",
     "同じグラフに y = x³ を追加し、凡例で2本を区別しましょう。", "plot を2回呼び、最後に legend() を呼びます。",
     "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(-3, 3, 100)\nplt.plot(x, x**2, label='x^2')\nplt.xlabel('x')\nplt.ylabel('y')\nplt.grid(alpha=0.3)\nplt.legend()\nplt.show()",
     "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(-3, 3, 100)\nplt.plot(x, x**2, label='x^2')\n# x^3 を追加して凡例を表示する",
     "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(-3, 3, 100)\nplt.plot(x, x**2, label='x^2')\nplt.plot(x, x**3, label='x^3')\nplt.legend()\nplt.show()"]
  ]},
  {name: "数学と数値計算", lessons: [
    ["微分 · SymPy", "変化の速さを求める", "関数を微分し、ある点でのグラフの傾きを求めましょう。", "導関数と接線の傾き",
     "導関数は、入力の変化に対して関数値がどれくらい変わるかを表します。たとえば f(x) = x² の導関数は 2x です。",
     "SymPy の <code>symbols()</code> で数式に使う記号を作り、<code>diff(f, x)</code> で x について微分します。<code>subs(x, 2)</code> は x に2を代入します。",
     "f(x) = x³ − 4x を微分し、x = 2 での傾きを求めましょう。", "x**3 - 4*x を diff に渡し、導関数に2を代入します。",
     "import sympy as sp\n\nx = sp.symbols('x')\nf = x**2\nderivative = sp.diff(f, x)\nprint('導関数:', derivative)\nprint('x = 2 の傾き:', derivative.subs(x, 2))",
     "import sympy as sp\nx = sp.symbols('x')\nf = x**3 - 4*x\n# 導関数と x = 2 での傾きを表示する",
     "import sympy as sp\nx = sp.symbols('x')\nf = x**3 - 4*x\nderivative = sp.diff(f, x)\nprint(derivative)\nprint(derivative.subs(x, 2))"],
    ["積分 · SymPy", "面積を積分で求める", "不定積分と定積分を Python で計算しましょう。", "原始関数と区間の面積",
     "<code>integrate(f, x)</code> は原始関数の一つを求めます。不定積分を式で表すときは積分定数 C を加えます。",
     "<code>integrate(f, (x, a, b))</code> は区間 [a, b] の定積分を求めます。グラフが x 軸より下にある区間では面積が負として数えられます。",
     "sin(x) を 0 から π まで積分しましょう。", "関数は sp.sin(x)、π は sp.pi で表します。",
     "import sympy as sp\n\nx = sp.symbols('x')\nf = x**2\nprint('原始関数:', sp.integrate(f, x), '+ C')\nprint('定積分:', sp.integrate(f, (x, 0, 2)))",
     "import sympy as sp\nx = sp.symbols('x')\n# sin(x) を 0 から π まで積分する",
     "import sympy as sp\nx = sp.symbols('x')\nprint(sp.integrate(sp.sin(x), (x, 0, sp.pi)))"],
    ["数値積分 · SciPy", "積分を数値で近似", "SciPy で定積分の値と誤差の推定を求めましょう。", "quad で定積分を計算する",
     "数値積分は、区間内のいくつかの点で関数を評価し、定積分の値を近似します。原始関数を簡単な形で書けない関数にも使えます。",
     "<code>quad(f, a, b)</code> は近似値と絶対誤差の推定値を返します。<code>lambda x: ...</code> で短い関数をその場で定義できます。",
     "1 / (1 + x²) を 0 から 1 まで積分し、π / 4 と比較しましょう。", "math.pi / 4 を使い、abs() で差の絶対値を求めます。",
     "from math import exp\nfrom scipy.integrate import quad\n\nvalue, error = quad(lambda x: exp(-x**2), 0, 1)\nprint(f'近似値: {value:.10f}')\nprint(f'推定誤差: {error:.2e}')",
     "from math import pi\nfrom scipy.integrate import quad\n# 近似値と π / 4 の差を表示する",
     "from math import pi\nfrom scipy.integrate import quad\nvalue, error = quad(lambda x: 1 / (1 + x**2), 0, 1)\nprint(value)\nprint('π / 4 との差:', abs(value - pi / 4))"]
  ]}
];

groups.push({name: "海洋データ解析", lessons: []}, {name: "自力で組み立てる", lessons: []});

function addPractice(group, data, setup, demonstration, task, solution) {
  const join = body => [setup.trim(), body.trim()].filter(Boolean).join("\n\n");
  groups[group].lessons.push([...data, join(demonstration), join(task), join(solution)]);
}

addPractice(3, [
  "ファイルと時刻", "データを時刻順に読む", "出力ファイルの一覧から解析対象を取り出しましょう。", "Path・辞書・sorted",
  "<code>Path.glob()</code> で候補を探し、<code>path.suffix</code> から時刻を取り出します。辞書に時刻とファイル名を保存すると、同じ時刻に出力された別の変数を照合できます。",
  "<code>sorted()</code> で時刻順に並べます。数値の時刻には <code>int()</code> を使い、文字列としての順序と混同しないようにします。",
  "S と V の両方が存在する時刻だけを表示しましょう。", "それぞれの辞書のキーを set() に変換し、& で共通部分を取ります。"
], `
from pathlib import Path

root = Path("demo_files")
root.mkdir(exist_ok=True)
for name in ["S.1", "S.10", "V.10", "V.2"]:
    (root / name).touch()

def index_files(variable):
    return {int(p.suffix[1:]): p for p in root.glob(f"{variable}.*")}
`, `
salinity = index_files("S")
for time in sorted(salinity):
    print(time, salinity[time])
`, `
salinity = index_files("S")
velocity = index_files("V")
# 共通の時刻を表示する
`, `
salinity = index_files("S")
velocity = index_files("V")
print(sorted(set(salinity) & set(velocity)))
`);

addPractice(3, [
  "3次元配列と断面", "3次元格子から断面を取る", "配列の軸と物理座標の対応を確認しましょう。", "shape・reshape・memmap",
  "この教材では <code>(z, y, x)</code> の順で配列を持ちます。<code>field[0, :, :]</code> は表層の平面、<code>field[:, 1, :]</code> は y の添字を1に固定した鉛直断面です。",
  "<code>np.memmap()</code> はバイナリを配列のように扱います。実データを読むには、型・バイト順・軸順・形状を出力仕様と照合します。",
  "y の添字が1の断面を取り、形状と値を確認しましょう。", "第2軸だけを整数にすると、残る軸は z と x の順になります。"
], `
import numpy as np

shape = (2, 3, 4)
np.arange(24, dtype="<f4").tofile("grid.bin")
field = np.memmap("grid.bin", dtype="<f4", mode="r", shape=shape)
`, `
plane = field[0, :, :]
print(plane.shape)
print(plane)
`, `
# y = 1 の断面を取り出す
`, `
section = field[:, 1, :]
print(section.shape)
print(section)
`);

addPractice(3, [
  "欠損と水域マスク", "有効な点だけ集計する", "陸域や欠損値を除いて、集計結果を確かめましょう。", "np.isfinite とブール配列",
  "<code>np.isfinite()</code> は有限値の場所を True にします。水域マスクと <code>&amp;</code> で組み合わせると、両方を満たす値を取り出せます。",
  "有効点がゼロのときは集計できません。件数を先に確認し、ゼロなら欠損として出力します。",
  "有効な点の最小値・最大値を表示しましょう。", "values.size を確認してから min() と max() を呼びます。"
], `
import numpy as np

ssh = np.array([[0.04, np.nan], [-0.03, 99.]])
wet = np.array([[True, True], [True, False]])
valid = wet & np.isfinite(ssh)
values = ssh[valid]
`, `
print("有効点:", values.size)
print("平均:", values.mean() if values.size else np.nan)
`, `
# 有効点があれば最小値と最大値を出す
`, `
if values.size:
    print(values.min(), values.max())
else:
    print(np.nan, np.nan)
`);

addPractice(3, [
  "平面図・等値線", "塩分の分布を描く", "2次元の値を色で表示し、等値線を重ねましょう。", "pcolormesh と contour",
  "<code>pcolormesh()</code> は格子上の値を色で表示します。<code>contour()</code> は同じ値を結ぶ線を描きます。",
  "比較する図は <code>vmin</code> と <code>vmax</code> を揃えます。座標の単位、色が示す量、海岸などのマスクも確認しましょう。",
  "図に塩分32と33の等値線を重ねましょう。", "ax.contour(x, y, salinity, levels=[32, 33]) を使います。"
], `
import numpy as np
import matplotlib.pyplot as plt

x, y = np.arange(6), np.arange(5)
salinity = 29 + 0.6*x[None, :] + 0.5*y[:, None]
fig, ax = plt.subplots()
mesh = ax.pcolormesh(x, y, salinity, vmin=29, vmax=35, shading="auto")
fig.colorbar(mesh, ax=ax, label="Salinity (psu)")
ax.set(xlabel="x (m)", ylabel="y (m)")
`, `
plt.show()
`, `
# 等値線を追加してから図を表示する
`, `
lines = ax.contour(x, y, salinity, levels=[32, 33], colors="white")
ax.clabel(lines)
plt.show()
`);

addPractice(3, [
  "塩分の鉛直差分", "測定点から勾配を求める", "間隔の異なる深さで、塩分の鉛直勾配を計算しましょう。", "np.diff とブロードキャスト",
  "隣接点の差を座標差で割ると、その区間の勾配が得られます。結果の座標には隣接点の中点を使います。z を上向き正とするので、深くなるほど塩分が増える場合の勾配は負になります。",
  "2次元断面の軸順が <code>(z, x)</code> なら <code>np.diff(section, axis=0)</code> が鉛直差分です。<code>dz[:, None]</code> は各区間の dz を x 方向に適用します。",
  "2列の塩分断面を鉛直方向に差分し、勾配と中点を表示しましょう。", "section の形は (3, 2)、勾配の形は (2, 2) になります。"
], `
import numpy as np

z = np.array([0., -2., -5.])
section = np.array([[30., 31.], [32., 32.], [35., 34.]])
`, `
print(np.diff(section[:, 0]) / np.diff(z))
`, `
# 断面全体の勾配と、勾配を配置する z の中点を計算する
`, `
dz = np.diff(z)
gradient = np.diff(section, axis=0) / dz[:, None]
midpoints = (z[:-1] + z[1:]) / 2
print(gradient)
print(midpoints)
`);

addPractice(3, [
  "河口流量と面積加重", "流速を断面で積分する", "格子セルの流速と面積から、流量を求めましょう。", "Q = Σ(V × ΔA)",
  "各セルの断面積 ΔA に断面に垂直な流速 V を掛け、和を取ります。V が m/s、面積が m² なら流量 Q は m³/s です。符号は選んだ流向に従います。",
  "有効なセルの面積の和で流量を割ると、面積加重平均の流速になります。実データでは格子位置や水域マスクも照合します。",
  "有効な断面での面積加重平均流速を表示しましょう。", "flow を area[valid].sum() で割ります。"
], `
import numpy as np

velocity = np.array([[0.5, -0.1], [0.3, np.nan]])
area = np.array([[2., 4.], [3., 6.]])
valid = np.isfinite(velocity) & (area > 0)
flow = np.sum(velocity[valid] * area[valid])
`, `
print("流量 (m³/s):", flow)
`, `
# 面積が正の場合は面積加重平均を表示する
`, `
wet_area = area[valid].sum()
print("平均流速 (m/s):", flow / wet_area if wet_area else np.nan)
`);

addPractice(3, [
  "リチャードソン数", "安全に比を計算する", "浮力振動数の二乗とシアの二乗から Ri を求めましょう。", "np.divide の where と out",
  "勾配リチャードソン数は <code>Ri = N² / S²</code> です。添付の解析では BFREQ2 と SFREQ2 の時刻と格子位置を対応させます。",
  "分母がゼロや閾値以下の場所は欠損とします。<code>np.divide(..., out=ri, where=valid)</code> は有効な場所だけ計算し、ほかは <code>ri</code> の初期値を保持します。",
  "Ri が有限かつ 0.25 未満の点数を表示しましょう。", "比較結果はブール配列です。np.count_nonzero() で True の数を数えられます。"
], `
import numpy as np

n2 = np.array([0.002, 0.004, -0.001, np.nan])
s2 = np.array([0.01, 0, 0.02, 0.01])
valid = np.isfinite(n2) & np.isfinite(s2) & (s2 > 1e-12)
ri = np.full(n2.shape, np.nan)
np.divide(n2, s2, out=ri, where=valid)
`, `
print(ri)
`, `
# 有限で 0.25 未満の点数を表示する
`, `
print(np.count_nonzero(np.isfinite(ri) & (ri < 0.25)))
`);

addPractice(3, [
  "時系列と保存", "時刻ごとに処理して保存する", "乱流データや海面変位の集計をファイルに残しましょう。", "ファイルを1つずつ処理する",
  "長い時系列は、各時刻を順に読んで集計し、大きな配列を蓄積せずに処理できます。<code>csv.DictWriter</code> は列名と値の辞書からCSVを書き出します。",
  "配列は <code>np.save()</code>、図は <code>fig.savefig()</code> で保存できます。連続描画では保存後に <code>plt.close(fig)</code> を呼ぶと図を解放できます。",
  "各時刻の最大値を max 列へ追加しましょう。", "列名のリストと writerow() の辞書の両方に max を追加します。"
], `
from pathlib import Path
import csv
import numpy as np

root = Path("tke_demo")
root.mkdir(exist_ok=True)
for time in range(3):
    np.save(root / f"{time:03}.npy", np.array([0.001, 0.002 + time / 1000]))

def summarize(fields, calculate):
    with open(root / "summary.csv", "w", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=["time"] + fields)
        writer.writeheader()
        for path in sorted(root.glob("*.npy")):
            field = np.load(path)
            writer.writerow({"time": int(path.stem), **calculate(field)})
`, `
summarize(["mean"], lambda field: {"mean": field.mean()})
print((root / "summary.csv").read_text())
`, `
# 平均と最大値を集計したCSVを作る
`, `
summarize(["mean", "max"], lambda field: {"mean": field.mean(), "max": field.max()})
print((root / "summary.csv").read_text())
`);

const projectSetup = `
from pathlib import Path
import csv
import numpy as np
import matplotlib.pyplot as plt

# 模擬出力を生成する。shape は (z, y, x)。
root = Path("ocean_demo")
root.mkdir(exist_ok=True)
z = np.array([0., -2., -5.])
shape = (3, 2, 4)
wet = np.ones(shape, dtype=bool)
wet[-1, :, 0] = False
for time in (0, 10, 20):
    s = 30 - z[:, None, None] * 0.5 + np.zeros(shape) + time * 0.01
    v = np.full(shape, 0.2 + time * 0.01)
    v[0, 0, 1] = np.nan
    s.astype("<f4").tofile(root / f"S.{time:03}.bin")
    v.astype("<f4").tofile(root / f"V.{time:03}.bin")
`;
addPractice(4, [
  "総合課題 · 模擬解析", "解析をゼロから組み立てる", "流速と塩分の模擬出力から、時系列の解析結果を作りましょう。", "仕様を分解し、検算する",
  "ファイル名 <code>S.000.bin</code> と <code>V.000.bin</code> の中央部分が時刻です。両変数の共通時刻を見つけ、同じ時刻のデータを読みます。y = 0 の断面を取り、陸域・非有限値を除外します。",
  "横幅2 m、層厚 [1, 2, 3] m で各セルの面積を計算します。流量・塩分勾配の有効点数を時刻ごとに集計し、CSVと断面図を保存します。時刻0の流量は 8.0 m³/s、勾配の有効点は7点です。",
  "模擬データ生成部分だけを残し、読み込み・計算・描画・保存を自分で関数に分けて実装しましょう。流量と勾配件数を検算し、NaNを増やした場合も確認しましょう。",
  "① 時刻→パスの辞書を作る。② memmap で読み込む。③ mask と diff で計算する。④ CSV、PNGを書き、全時刻の共通色範囲を設定する。"
], projectSetup, `
print("模擬ファイル:")
for path in sorted(root.glob("*.bin")):
    print(path.name)
`, `
# ここから自分で設計する
# 1. 共通の時刻を探す
# 2. y = 0 の断面を読み込む
# 3. 流量と塩分勾配を計算する
# 4. 集計 CSV と断面 PNG を保存する
`, `
def index_files(name):
    return {int(p.name.split(".")[1]): p for p in root.glob(f"{name}.*.bin")}

def read_section(path):
    grid = np.memmap(path, dtype="<f4", mode="r", shape=shape)
    return np.where(wet[:, 0, :], grid[:, 0, :], np.nan)

def analyze(salinity, velocity):
    area = np.broadcast_to(2 * np.array([1., 2., 3.])[:, None], velocity.shape)
    usable = np.isfinite(velocity)
    flow = np.sum(velocity[usable] * area[usable]) if usable.any() else np.nan
    gradient = np.diff(salinity, axis=0) / np.diff(z)[:, None]
    return flow, gradient

def draw_section(time, gradient):
    midpoints = (z[:-1] + z[1:]) / 2
    fig, ax = plt.subplots()
    mesh = ax.pcolormesh(2 * np.arange(shape[2]), midpoints, gradient,
                         vmin=-1, vmax=0, shading="auto")
    fig.colorbar(mesh, ax=ax, label="dS/dz (psu/m)")
    ax.set(title=f"Salinity gradient at t={time}", xlabel="x (m)", ylabel="z (m)")
    fig.savefig(root / f"section_{time:03}.png")
    if time != 0:
        plt.close(fig)

s_files, v_files = index_files("S"), index_files("V")
with open(root / "summary.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["time", "flow_m3_s", "valid_gradient"])
    for time in sorted(s_files.keys() & v_files.keys()):
        flow, gradient = analyze(read_section(s_files[time]), read_section(v_files[time]))
        count = int(np.isfinite(gradient).sum())
        writer.writerow([time, round(flow, 6), count])
        draw_section(time, gradient)
        if time == 0:
            assert np.isclose(flow, 8.0)
            assert count == 7
print((root / "summary.csv").read_text())
`);

addPractice(4, [
  "応用課題 · SSH・乱流・Ri", "別の変数へ解析を広げる", "処理を再利用し、変数が変わるときの仕様を整理しましょう。", "入力・計算・出力を分ける",
  "SSH は <code>(y, x)</code> の2次元で、表層の水域マスクを使います。TKE・GLS・VISCT・DIFFT は変数ごとに出力時刻が違うことがあるので、分布と時系列は各変数の時刻で処理します。",
  "Ri は BFREQ2 と SFREQ2 を同じ時刻・格子で照合します。変数の単位と出力形状を確認し、集計値を手計算できる小配列でテストしてから処理を広げましょう。",
  "総合課題の構成を使い、SSHの時系列集計、乱流変数の最大値、Riの有効点数を出す処理をそれぞれ自作しましょう。ここでは少なくとも、SSHの集計関数を欠損あり・全点無効の両方で検算します。",
  "SSH の最初のケースは、有効点2、平均0.01 m。全点無効なら有効点0、平均NaN。解答例はSSHの単体処理です。"
], `
import numpy as np

ssh = np.array([[0.04, np.nan], [-0.02, 99.]])
wet_surface = np.array([[True, True], [True, False]])
`, `
print("SSH と水域マスクの形:", ssh.shape, wet_surface.shape)
`, `
def summarize_ssh(field, wet):
    # 有効点数と格子点平均を返す
    raise NotImplementedError

# 2種類のケースを検算する
`, `
def summarize_ssh(field, wet):
    values = field[wet & np.isfinite(field)]
    return values.size, values.mean() if values.size else np.nan

count, mean = summarize_ssh(ssh, wet_surface)
assert count == 2 and np.isclose(mean, 0.01)
count_empty, mean_empty = summarize_ssh(ssh, np.zeros_like(wet_surface))
assert count_empty == 0 and np.isnan(mean_empty)
print("検算OK", count, mean, count_empty, mean_empty)
`);

groups.push({name: "JSON と解析設定", lessons: []});

addPractice(5, [
  "JSONの基本", "JSONと辞書を変換する", "Python標準の json を使って、データを文字列にしたり読み戻したりしましょう。", "json.loads と json.dumps",
  "JSONはデータをテキストで表す形式です。<code>json.loads()</code> でJSON文字列を読み込むと、オブジェクトは辞書、配列はリストになります。<code>true</code> と <code>null</code> はPythonの <code>True</code> と <code>None</code> になります。",
  "JSONのキーと文字列は二重引用符で囲みます。<code>json.dumps()</code> でPythonの値をJSON文字列に変換できます。<code>ensure_ascii=False</code> で日本語をそのまま表示し、<code>indent=2</code> で読みやすく整形します。",
  "観測地点を「湾奥」に変更し、時刻のリストに20を追加してから、整形したJSONを出力しましょう。",
  "辞書の site キーに代入し、times のリストに append(20) を使います。"
], `
import json

raw = '{"site": "河口", "times": [0, 10], "enabled": true, "note": null}'
record = json.loads(raw)
`, `
print(record["site"], record["enabled"], record["note"])
print(json.dumps(record, ensure_ascii=False, indent=2))
`, `
# site を変更し、times に 20 を追加する
# 結果を整形した JSON として表示する
`, `
record["site"] = "湾奥"
record["times"].append(20)
print(json.dumps(record, ensure_ascii=False, indent=2))
`);

addPractice(5, [
  "JSONファイルと解析設定", "設定ファイルで断面を切り替える", "解析する時刻や断面を、JSONファイルで指定しましょう。", "json.load と json.dump",
  "<code>json.dump()</code> は開いたファイルにJSONを書き込み、<code>json.load()</code> は開いたファイルから読み込みます。<code>with</code> を使うと処理後にファイルが閉じます。日本語を含む例では <code>encoding='utf-8'</code> を指定します。",
  "設定例では <code>time</code> が時刻、<code>y_index</code> が断面の行番号です。まず読み込んだ値が使えるかを確認し、それから配列を切り出します。模擬データの配列の軸順は <code>(z, y, x)</code> です。",
  "設定を時刻10・yの添字1に変更して保存し、読み直して断面を表示しましょう。最初の行が [104, 105, 106, 107] になれば成功です。",
  "save_config() に新しい辞書を渡してから run_analysis() を呼びます。範囲外の添字を指定した場合のエラーも確認できます。"
], `
import json
from pathlib import Path
import numpy as np

path = Path("ocean_config.json")
fields = {
    0: np.arange(24).reshape(2, 3, 4),
    10: 100 + np.arange(24).reshape(2, 3, 4),
}

def save_config(settings):
    with path.open("w", encoding="utf-8") as file:
        json.dump(settings, file, ensure_ascii=False, indent=2)

def run_analysis():
    with path.open(encoding="utf-8") as file:
        settings = json.load(file)
    time = settings["time"]
    y_index = settings["y_index"]
    if type(time) is not int or time not in fields:
        raise ValueError("時刻は 0 または 10 を指定してください")
    grid = fields[time]
    if type(y_index) is not int or not 0 <= y_index < grid.shape[1]:
        raise ValueError("y の添字は 0, 1, 2 のいずれかです")
    section = grid[:, y_index, :]
    print(path.read_text(encoding="utf-8"))
    print(section)
    return section
`, `
save_config({"time": 0, "y_index": 0})
run_analysis()
`, `
# 時刻10、y の添字1を設定してから解析を実行する
`, `
save_config({"time": 10, "y_index": 1})
section = run_analysis()
assert section[0].tolist() == [104, 105, 106, 107]
`);
