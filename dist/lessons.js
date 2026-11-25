const groups = [
  {name: "基礎の復習", lessons: [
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
     "<p><code>np.array([12, 18, 30])</code> は、3個の数を順番に持つNumPy配列を作ります。配列に一つの数を足す、引く、掛ける、または割ると、それぞれの位置で同じ計算が行われます。</p>",
     "<p>見本の <code>raw - 6</code> は <code>[6, 12, 24]</code>、それを <code>3</code> で割った結果は <code>[2.0, 4.0, 8.0]</code> です。途中の値に名前を付けると、計算の順序が分かります。Pythonのリスト <code>[12, 18, 30]</code> に直接 <code>- 6</code> を使うと <code>TypeError</code> が出ます。ここでは最初に <code>np.array()</code> で配列にします。</p>",
     "摂氏 [0, 10, 20, 30] を華氏に変換します。各値に 9 を掛け、その結果を 5 で割り、最後に 32 を足してください。華氏の配列を表示すると [32. 50. 68. 86.] になります。", "9 を掛けて 5 で割った結果を scaled に入れ、次の行で 32 を足すと、手順を一つずつ確認できます。",
     "import numpy as np\n\nraw = np.array([12, 18, 30])\ncorrected = raw - 6\nscaled = corrected / 3\nprint(corrected)\nprint(scaled)",
     "import numpy as np\nc = np.array([0, 10, 20, 30])\n# 華氏に変換する",
     "import numpy as np\nc = np.array([0, 10, 20, 30])\nscaled = c * 9 / 5\nfahrenheit = scaled + 32\nprint(fahrenheit)"],
    ["pandas", "表データを集計する", "pandas で売上データを読み解きましょう。", "DataFrame と groupby",
     "<p><code>DataFrame</code> は行と列を持つ表です。同じ位置の店舗名と売上が一つの行になります。たとえば位置0は店舗 <code>'A'</code> の売上 <code>120</code> です。<code>df.groupby('store')</code> は <code>store</code> 列の値が同じ行をグループにします。見本ではAの行に <code>120</code> と <code>180</code>、Bの行に <code>200</code> と <code>300</code> が入ります。</p>",
     "<p><code>by_store['sales']</code> で、各グループから集計する売上列を選びます。<code>.sum()</code> ならグループごとの合計、<code>.mean()</code> ならグループごとの合計をそのグループの件数で割った平均、<code>.count()</code> なら売上がある行の件数を得ます。<code>.to_dict()</code> は結果を店舗名をキーとする辞書にします。</p>",
     "AとBで行の数が違う売上表を、店舗ごとに集計してください。1件あたりの平均売上と件数を、この順で辞書にして表示します。出力は {'A': 180.0, 'B': 250.0} と {'A': 3, 'B': 2} です。", "store でグループ化して sales を選び、その同じ集計対象に mean() と count() を使います。",
     "import pandas as pd\n\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'B'],\n                   'sales': [120, 200, 180, 300]})\nby_store = df.groupby('store')\nsales_by_store = by_store['sales']\ntotals = sales_by_store.sum()\nprint(totals.to_dict())",
     "import pandas as pd\n\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'A', 'B'],\n                   'sales': [120, 200, 180, 240, 300]})\n# 店舗ごとの平均と件数を表示する",
     "import pandas as pd\n\ndf = pd.DataFrame({'store': ['A', 'B', 'A', 'A', 'B'],\n                   'sales': [120, 200, 180, 240, 300]})\nby_store = df.groupby('store')\nsales_by_store = by_store['sales']\nprint(sales_by_store.mean().to_dict())\nprint(sales_by_store.count().to_dict())"],
    ["Matplotlib", "グラフを描く", "値の並びをグラフにして、変化を見てみましょう。", "関数を折れ線で可視化する",
     "<p><code>plt.plot(x, y)</code> は、同じ位置にある <code>x</code> と <code>y</code> を1点にして、順に線でつなぎます。見本では最初の組 <code>(-2, 4)</code> を置き、続いて <code>(-1, 1)</code>、<code>(0, 0)</code> へ進みます。左右の配列の長さをそろえます。</p>",
     "<p><code>x**2</code> では、配列の各値を2回掛けた二乗を得ます。三乗は <code>x**3</code> です。<code>plot()</code> をもう一度呼ぶと同じ図に線が増えます。それぞれの <code>label</code> に線の名前を指定し、2本を描いてから <code>plt.legend()</code> を呼ぶと凡例が並びます。最後に <code>plt.show()</code> で図を表示します。</p>",
     "同じ5個の x を使い、二乗と三乗の2本をグラフに描いてください。凡例は x^2 と x^3 です。x が −2 のとき、二乗の線は 4、三乗の線は −8 を通ります。", "squared = x**2 と cubed = x**3 を作り、それぞれを同じ x と組み合わせて plot に渡します。",
     "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([-2, -1, 0, 1, 2])\nsquared = x**2\nplt.plot(x, squared, label='x^2')\nplt.legend()\nplt.show()",
     "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([-2, -1, 0, 1, 2])\n# 二乗と三乗を同じ図に描く",
     "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([-2, -1, 0, 1, 2])\nsquared = x**2\ncubed = x**3\nplt.plot(x, squared, label='x^2')\nplt.plot(x, cubed, label='x^3')\nplt.legend()\nplt.show()"]
  ]},
  {name: "数学と数値計算", lessons: [
    ["微分 · SymPy", "変化の速さを求める", "関数を微分し、ある点でのグラフの傾きを求めましょう。", "導関数と接線の傾き",
     "<p>導関数は、グラフの各点での瞬間の傾きを与える式です。上がっている所では正、下がっている所では負になります。たとえば <code>f(x) = x²</code> の導関数は <code>2x</code> なので、<code>x = 2</code> の傾きは <code>4</code>、<code>x = -2</code> の傾きは <code>-4</code> です。</p>",
     "<p><code>x = sp.symbols('x')</code> は、数式に残しておける記号を作ります。<code>sp.diff(f, x)</code> はその記号について微分した新しい式 <code>2*x</code> を返します。先に微分してから <code>derivative.subs(x, 2)</code> と書くと、その導関数の <code>x</code> に <code>2</code> を入れた <code>4</code> が得られます。元の式 <code>f</code> に <code>2</code> を入れた場合に得る値は、グラフ上の縦の座標です。たとえば <code>x = 1</code> では座標が <code>1</code>、傾きが <code>2</code> です。</p>",
     "f(x) = x³ − 4x を微分し、導関数、x = 0 の傾き、x = 2 の傾きをこの順で表示します。出力は 3*x**2 - 4、-4、8 です。", "sp.diff(f, x) で一度だけ微分し、その同じ導関数に 0 と 2 を別々に代入します。",
     "import sympy as sp\n\nx = sp.symbols('x')\nf = x**2\nderivative = sp.diff(f, x)\nprint('導関数:', derivative)\nprint('x = 2 の傾き:', derivative.subs(x, 2))",
     "import sympy as sp\nx = sp.symbols('x')\nf = x**3 - 4*x\n# 導関数と x = 0、x = 2 での傾きを表示する",
     "import sympy as sp\nx = sp.symbols('x')\nf = x**3 - 4*x\nderivative = sp.diff(f, x)\nprint(derivative)\nprint(derivative.subs(x, 0))\nprint(derivative.subs(x, 2))"],
    ["積分 · SymPy", "面積を積分で求める", "不定積分と定積分を Python で計算しましょう。", "原始関数と区間の面積",
     "<p><code>sp.integrate(f, x)</code> は、微分すると元の <code>f</code> に戻る式を一つ返します。この式を原始関数と呼びます。見本では <code>x**2</code> の原始関数は <code>x**3/3</code> です。定数を足した式も微分すると同じ <code>x**2</code> になるので、原始関数全部を式で表すときは <code>+ C</code> を添えます。</p>",
     "<p><code>sp.integrate(f, (x, 0, 2))</code> の2番目の入力は、記号・左端・右端の3つを一組にした値です。定積分は原始関数の右端での値から左端での値を引いた数です。見本では <code>8/3 - 0 = 8/3</code> です。グラフが軸より上の面積を正、下の面積を負として足すので、上下に同じ大きさの部分があれば打ち消し合います。練習の <code>sp.sin(x)</code> は正弦、<code>sp.pi</code> は円周率の記号です。</p>",
     "同じ sin(x) について、0 から π までの定積分と、−π から π までの定積分を計算します。この順で表示すると 2 と 0 です。2番目の区間で、軸より上と下の部分がどう合わさるか確かめてください。", "f = sp.sin(x) と right = sp.pi を使い、(x, 0, right) と (x, -right, right) の2組を作ります。",
     "import sympy as sp\n\nx = sp.symbols('x')\nf = x**2\nprint('原始関数:', sp.integrate(f, x), '+ C')\nprint('定積分:', sp.integrate(f, (x, 0, 2)))",
     "import sympy as sp\nx = sp.symbols('x')\nf = sp.sin(x)\nright = sp.pi\n# 2つの区間で積分する",
     "import sympy as sp\nx = sp.symbols('x')\nf = sp.sin(x)\nright = sp.pi\nprint(sp.integrate(f, (x, 0, right)))\nprint(sp.integrate(f, (x, -right, right)))"],
    ["数値積分 · SciPy", "積分を数値で近似", "SciPy で定積分の値と誤差の推定を求めましょう。", "quad で定積分を計算する",
     "<p>数値積分では、区間の中で何度も関数を呼び、得た数から定積分を近似します。<code>quad(square, 0, 1)</code> は、関数を呼ぶための名前 <code>square</code> と区間の端 <code>0</code>、<code>1</code> を受け取ります。<code>square(0)</code> と書くと数 <code>0</code> に変わるので、その数を関数の位置に渡すと <code>quad()</code> は呼び出せずエラーになります。</p>",
     "<p><code>value, estimated_error = quad(square, 0, 1)</code> は、返った2つの数を順に近似値と推定誤差に分けます。<code>square</code> の定積分は <code>1/3</code> と分かっているので、<code>abs(value - 1/3)</code> で既知の値との差も確認できます。この差と、<code>quad()</code> が計算の過程から見積もった誤差には、それぞれ用途があります。</p>",
     "1 / (1 + x²) を 0 から 1 まで数値積分してください。近似値を小数第6位まで表示し、既知の値 π / 4 との差の絶対値が 0.00000001 未満かも表示します。出力は 0.785398 と True です。", "関数を def で作って quad に名前を渡します。round(value, 6) と abs(value - pi / 4) < 0.00000001 を別々に表示します。",
     "from scipy.integrate import quad\n\ndef square(x):\n    return x**2\n\nvalue, estimated_error = quad(square, 0, 1)\nprint(round(value, 6))\nprint(estimated_error)\nprint(abs(value - 1/3) < 0.00000001)",
     "from math import pi\nfrom scipy.integrate import quad\n# 関数を定義し、近似値と既知の値との差を確かめる",
     "from math import pi\nfrom scipy.integrate import quad\n\ndef integrand(x):\n    return 1 / (1 + x**2)\n\nvalue, estimated_error = quad(integrand, 0, 1)\nprint(round(value, 6))\nprint(abs(value - pi / 4) < 0.00000001)"]
  ]}
];

groups.push({name: "海洋データ解析", lessons: []}, {name: "自力で組み立てる", lessons: []});

function addPractice(group, data, setup, demonstration, task, solution) {
  const join = body => [setup.trim(), body.trim()].filter(Boolean).join("\n\n");
  groups[group].lessons.push([...data, join(demonstration), join(task), join(solution)]);
}

addPractice(3, [
  "ファイルと時刻", "データを時刻順に読む", "出力ファイルの一覧から解析対象を取り出しましょう。", "Path・辞書・sorted",
  "<p><code>root.glob('S.*')</code> で <code>S.</code> で始まるファイルを探します。名前が <code>S.10</code> のとき、<code>path.suffix</code> は <code>'.10'</code>、先頭のドットを飛ばした <code>path.suffix[1:]</code> は <code>'10'</code> です。<code>int()</code> で整数 <code>10</code> にして、時刻をキー、パスを値とする辞書へ入れます。</p>",
  "<p><code>set(salinity)</code> は辞書のキーを集めるので、ファイルの中身を読まずに時刻をそろえられます。集合の <code>&amp;</code> は両側にある値だけを選びます。たとえば <code>{2, 3, 10} &amp; {2, 10, 12}</code> は <code>{2, 10}</code> になります。<code>sorted()</code> で整数の時刻を小さい順に並べます。文字列の <code>'10'</code> と <code>'2'</code> を並べると <code>'10'</code> が先になります。</p>",
  "S と V が両方ある時刻を小さい順に表示してください。出力は [2, 10] です。片方にしかない時刻 3 と 12 は集合を照合したときに外れます。", "index_files() を S と V で呼び、それぞれの辞書のキーを set() に変換します。"
], `
from pathlib import Path

root = Path("demo_files")
root.mkdir(exist_ok=True)
for name in ["S.2", "S.3", "S.10", "V.10", "V.12", "V.2"]:
    (root / name).touch()

def index_files(variable):
    return {int(p.suffix[1:]): p for p in root.glob(f"{variable}.*")}
`, `
salinity = index_files("S")
print(sorted(salinity))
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
  "3次元配列と断面", "3次元格子から断面を取る", "配列の軸と物理座標の対応を確認しましょう。", "3つの軸のうち一つを固定して断面を取る",
  "<p>この格子の軸順は <code>(z, y, x)</code>、<code>shape</code> は <code>(2, 3, 4)</code> です。上下の層が2つあり、各層には行が3つ、各行には列が4つあります。添字を3つ並べると、この順で各軸を指定します。<code>:</code> はその軸の全体、整数はその軸の一か所を選びます。<code>field[0, :, :]</code> は上の層だけを選び、y と x の軸が残るので形は <code>(3, 4)</code> です。</p>",
  "<p>格子の準備では、整数0から23を4バイトの小数として <code>grid.bin</code> に書き、<code>np.memmap()</code> で配列のように読みます。<code>dtype='&lt;f4'</code> は4バイトの小数とバイト順を、<code>mode='r'</code> は読み取り専用を指定します。実際の出力では型、バイト順、軸順、形状を出力の仕様と照らし合わせます。上下の層は値が <code>0</code> と <code>12</code> から始まります。各層の行1は、行0の4個の次にあるので <code>4</code> と <code>16</code> から始まります。</p>",
  "y の添字が1の断面を取り、形状と値を表示します。形状は (2, 4)、値は [[4.0, 5.0, 6.0, 7.0], [16.0, 17.0, 18.0, 19.0]] です。", "添字を z、y、x の順に並べ、y だけを 1 にします。値は section.tolist() でリストにします。"
], `
import numpy as np

shape = (2, 3, 4)
np.arange(24, dtype="<f4").tofile("grid.bin")
field = np.memmap("grid.bin", dtype="<f4", mode="r", shape=shape)
`, `
plane = field[0, :, :]
print(plane.shape)
print(plane.tolist())
`, `
# y = 1 の断面を取り出す
`, `
section = field[:, 1, :]
print(section.shape)
print(section.tolist())
`);

addPractice(3, [
  "欠損と水域マスク", "有効な点だけ集計する", "陸域や欠損値を除いて、集計結果を確かめましょう。", "np.isfinite とブール配列",
  "<p><code>np.isfinite(ssh)</code> は、値が有限な場所を <code>True</code>、<code>np.nan</code> や無限大の場所を <code>False</code> にします。水域を表す <code>wet</code> と同じ形の真偽値が返ります。<code>wet &amp; finite</code> は同じ位置を一つずつ照合し、水域と有限の両方を満たす場所だけ <code>True</code> になります。見本の <code>99.0</code> は有限でも陸域なので、この条件を満たしません。</p>",
  "<p><code>ssh[valid]</code> で <code>True</code> の位置から値を選ぶと、<code>[0.04, -0.03]</code> が1次元に並びます。<code>values.size</code> は2です。集計の前に件数を確かめます。0件なら欠損を表す <code>np.nan</code> を使い、値があるときに最小値や最大値を求めます。</p>",
  "水域で有限の値だけを選び、最小値と最大値をこの順で表示してください。出力は -0.03 0.04 です。次に wet の4か所をすべて False に変え、nan nan になることも確かめます。", "np.isfinite() と wet を & で組み合わせます。選んだ値の size が0より大きいときに min() と max() を呼びます。"
], `
import numpy as np

ssh = np.array([[0.04, np.nan], [-0.03, 99.]])
wet = np.array([[True, True], [True, False]])
`, `
finite = np.isfinite(ssh)
valid = wet & finite
values = ssh[valid]
print("有効点:", values.size)
`, `
# 有効点を選び、件数を確認してから最小値と最大値を出す
`, `
valid = wet & np.isfinite(ssh)
values = ssh[valid]
if values.size > 0:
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
  "<code>np.diff(section, axis=0)</code> で深さの行の差を取り、各行の値をその区間の <code>dz</code> で割ります。見本の1列目は塩分 <code>30、32、35</code>、座標 <code>0、-2、-5</code> なので、勾配は <code>2 / -2 = -1</code>、<code>3 / -3 = -1</code> です。<code>dz[:, None]</code> が距離の形を <code>(2, 1)</code> にし、横の何列にも使えます。<a href='index.html?lesson=analysis-column-broadcast'>行ごとの計算の前提練習</a>",
  "3行3列の塩分断面を鉛直方向に差分し、勾配の配列と中点を表示してください。勾配は先頭行が [-1.0, -0.5, -0.5]、次の行が [-1.0, 約 -0.667, -2.0]。高さの中点は [-1.0, -3.5] です。",
  "section の形は (3, 3)、差分は (2, 3) になります。2区間の距離を dz[:, None] で縦一列にしてから割ります。"
], `
import numpy as np

z = np.array([0., -2., -5.])
section = np.array([[30., 31., 28.], [32., 32., 29.], [35., 34., 35.]])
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
  "この練習で作るのは一時刻の集計です。複数時刻の処理は <a href='index.html?lesson=kinaco-ssh'>SSHの総合課題</a> で扱います。<a href='index.html?lesson=kinaco-turbulence'>乱流</a> と <a href='index.html?lesson=kinaco-ri'>リチャードソン数</a> には別々の演習があります。",
  "SSHを1時刻分だけ集計する summarize_ssh(field, wet) を書いてください。有効点数と平均の組を返し、水域マスクに真が一つもない場合は (0, np.nan) にします。",
  "SSH の最初のケースは、有効点2、平均0.01 m。全点無効なら有効点0、平均NaNです。"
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
