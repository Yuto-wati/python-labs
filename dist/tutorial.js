const tutorialBase = "https://yasushifujiwara.github.io/dataanalysistutorial/";
const tutorialChapters = [
  {id:"setup", name:"環境構築", pages:[["L0_installation.html","環境構築"]]},
  {id:"python", name:"Pythonの基礎", pages:[["L1_pythonbasic.html","解説"],["Drill1_pythonbasic.html","原典の練習80問"]]},
  {id:"series", name:"時系列データの描画", pages:[["L2_matplotlib.html","解説"],["Drill2_matplotlib.html","夏・冬の追加演習とデータ"],["process_data_KEO.html","KEOデータの前処理"]]},
  {id:"numpy", name:"配列の取り扱い", pages:[["L3_numpy1.html","解説"],["Drill3_numpy1.html","追加演習"]]},
  {id:"fields", name:"多次元データの処理", pages:[["L4_numpy2.html","解説"]]},
  {id:"ode", name:"常微分方程式", pages:[["L5_ODE.html","解説"]]},
  {id:"pde", name:"偏微分方程式への入門", pages:[["#第6回-数値シミュレーションの基礎-2","原典の予告"]]}
].map(chapter => ({...chapter, entries:[]}));

function tutorialLesson(chapterIndex, id, title, objective, explanation, syntax, task, hint, setup, example, answer, files = []) {
  const chapter = tutorialChapters[chapterIndex];
  const compose = body => [setup.trim(), body.trim()].filter(Boolean).join("\n\n");
  const links = chapter.pages.map(([page, label]) => '<a href="' + tutorialBase + page + '">' + label + '</a>').join(" · ");
  const data = [title, title, chapter.name, objective, explanation,
    syntax + '<p class="lesson-source">原典の資料　' + links + '</p>',
    task, hint, compose(example), compose("# " + task), compose(answer)];
  chapter.entries.push({id:"tutorial-" + id, data, files});
}

tutorialLesson(0, "environment", "Python環境とJupyterLab", "実行しているPythonを確かめる",
  "アプリ内にはブラウザ用のPythonがあります。PCで原典と同じように作業するなら、Minicondaで環境を作成し、JupyterLabと解析ライブラリを入れます。ターミナルで環境を有効にしてから <code>jupyter lab</code> を実行します。",
  "ターミナルで <code>conda create -n ocean -c conda-forge python jupyterlab numpy matplotlib netcdf4 scipy</code>、続けて <code>conda activate ocean</code>。Jupyterのセルは実行順に状態が変わるため、カーネルを再起動して上から実行すると依存関係を確認できます。",
  "sys.version_info.major と Path.cwd() を表示してください。", "sys と pathlib は標準ライブラリです。",
  "import sys\nfrom pathlib import Path",
  "print(sys.version.split()[0])", "print(sys.version_info.major)\nprint(Path.cwd())");

tutorialLesson(1, "arithmetic", "式の順序・型・文字列", "計算式を小さく分ける",
  "<code>=</code> で名前に値を代入します。<code>/</code> は通常の除算、<code>//</code> は切り下げ除算、<code>%</code> は余りです。括弧で評価順を指定できます。Pythonでは半角の引用符・記号を使い、コメントは <code>#</code> から書きます。",
  "<code>print()</code>、<code>type()</code>、<code>int()</code>、<code>float()</code>、<code>str()</code> を試します。<code>+ </code> は数値なら加算、文字列同士なら連結です。",
  "『18を3で割ってから2で割る』と『18を、3を2で割った値で割る』の両方を表示しましょう。", "右の計算か左の計算のどちらを先にするか、括弧で示します。",
  "a, b, c = 18, 3, 2", "result = a / b\nprint('結果: ' + str(result), type(result))\nprint(a // b, a % b)",
  "print((a / b) / c)\nprint(a / (b / c))\nassert (a / b) / c == 3 and a / (b / c) == 12");

tutorialLesson(1, "list-range", "リスト・スライス・range", "範囲を作り、必要な要素を選ぶ",
  "<code>range(start, stop, step)</code> は終点を含みません。<code>list()</code> でリストにできます。リストは0番から数え、負の添字は末尾から数えます。",
  "<code>a[start:stop:step]</code> の終点も含まれません。<code>len(a)</code> は要素数で、最大の正の添字は <code>len(a)-1</code> です。",
  "4から28までの4の倍数をリスト化し、2番目から末尾まで1つおきに表示しましょう。", "range の終点を29にし、スライスは添字1から始めます。",
  "", "items = list(range(0, 12, 2))\nprint(items, items[1:4], items[-1], len(items))",
  "items = list(range(4, 29, 4))\nprint(items[1::2])\nassert items[1::2] == [8, 16, 24]");

tutorialLesson(1, "series-loop", "forで級数と階乗を計算", "ループで集計を更新する",
  "for文は、range、リスト、文字列などから順に値を取り出します。足すなら初期値を0に、掛けるなら1にします。字下げの範囲が繰り返されます。",
  "<code>total += term</code>、<code>product *= term</code> を使い、更新過程を小さな入力で検算します。",
  "1から6の平方和と6の階乗を1つのループで求めましょう。", "平方和は91、階乗は720です。",
  "n = 6", "total = 0\nfor k in range(1, n + 1):\n    total += 1 / k\nprint(total)",
  "total, product = 0, 1\nfor k in range(1, n + 1):\n    total += k**2\n    product *= k\nprint(total, product)\nassert (total, product) == (91, 720)");

tutorialLesson(1, "logic", "条件分岐・約数・素数", "条件ごとに処理を選ぶ",
  "<code>==</code>、<code>!=</code>、<code>&lt;</code> などで真偽値を作り、<code>and</code>、<code>or</code>、<code>not</code> で組み合わせます。<code>if/elif/else</code> は最初に成り立った枝だけを実行します。",
  "<code>n % k == 0</code> は割り切れる条件です。関数の中で <code>return</code> すると、その時点で処理を終えられます。",
  "1を素数から除外し、2以上の整数について素数を判定する関数を書いて、1〜15から素数を列挙しましょう。",
  "2から n の直前までを調べ、割り切れたら False を返します。",
  "", "n = 12\nfor k in range(1, n + 1):\n    if n % k == 0:\n        print(k)",
  "def is_prime(n):\n    if n < 2:\n        return False\n    for k in range(2, n):\n        if n % k == 0:\n            return False\n    return True\n\nprimes = [n for n in range(1, 16) if is_prime(n)]\nprint(primes)\nassert primes == [2, 3, 5, 7, 11, 13]");

tutorialLesson(1, "functions-scope", "関数の引数・戻り値・スコープ", "同じ計算を別の入力で使う",
  "引数が0個でも複数でも関数にできます。既定値は定義時に指定します。<code>return</code> なしで処理を終えると <code>None</code> が返ります。",
  "同名の変数でも通常は関数内の代入が外側には影響しません。<code>global x</code> はモジュールの名前を指定しますが、計算結果を <code>return</code> で返すと、呼び出す側で使い道を決められます。",
  "摂氏を受け取り、既定でケルビン、unit='F' なら華氏を返す関数を作りましょう。", "ケルビンは c+273.15、華氏は 9*c/5+32 です。",
  "offset = 273.15", "def kelvin(c, offset=273.15):\n    return c + offset\n\ndef show():\n    offset = 0\n    print(offset)\n\nshow()\nprint(offset, kelvin(0), kelvin(0, offset=100))",
  "def convert(c, unit='K'):\n    if unit == 'K':\n        return c + 273.15\n    if unit == 'F':\n        return 9*c/5+32\n    raise ValueError('K か F を指定してください')\n\nprint(convert(0), convert(10, unit='F'))\nassert convert(10, unit='F') == 50");

const dailyFiles = ["airt","sst","wind"].map(name => "data_KEO/KEO" + name + "_2019daily.csv");
const hourlyFiles = ["2018JAhourly","2019JFhourly"].flatMap(season =>
  ["airt","sst","wind"].map(name => "data_KEO/KEO" + name + "_" + season + ".csv"));
const sstFile = "data_ERA5/sst_nwpac.nc";
const adcpFile = "data_KEO/KEO_2018typhoon.npz";
const dailyData = `
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt

daily_paths = {name: Path("tutorial_input") / f"KEO{name}_2019daily.csv"
               for name in ("airt", "sst", "wind")}
present = [path.is_file() for path in daily_paths.values()]
if any(present) and not all(present):
    raise ValueError("日別の気温・SST・風速の3ファイルを揃えてください")

def read_daily(name, fallback):
    return np.loadtxt(daily_paths[name], delimiter=",") if all(present) else np.asarray(fallback)

day = np.arange(365)
season = np.sin(2*np.pi*(day-110)/365)
air = read_daily("airt", 17+7*season)
sst = read_daily("sst", 19+6*season)
wind = read_daily("wind", 6-2*season+np.cos(day*0.7))
t = np.arange(air.size)
`;

tutorialLesson(2, "load-plot", "CSVを読み込んで折れ線を描く", "手入力とnp.loadtxtを使い分ける",
  "観測列が少なければリストを用意し、長い時系列は <code>np.loadtxt(path, delimiter=',')</code> で読みます。原典のKEOファイルは1行1観測です。横軸の1日目を0とし、列の長さが揃うかを確かめます。",
  "<code>plt.figure(figsize=(幅, 高さ))</code>、<code>plt.plot(x, y, 'o-')</code>、<code>plt.xlabel()</code>、<code>plt.ylabel()</code>、<code>plt.xlim()</code>、<code>plt.ylim()</code>、<code>plt.tick_params()</code>、<code>plt.savefig()</code>。凡例は <code>plt.legend()</code> で表示します。",
  "風速を青い破線で描き、日と m/s の軸ラベルを付け、PNGに保存しましょう。",
  "plt.plot(t, wind, '--', color='tab:blue') を組み合わせます。",
  dailyData, "plt.plot(t, air, label='Air')\nplt.plot(t, sst, label='SST')\nplt.xlabel('Day of year (zero-based)')\nplt.ylabel('Temperature (°C)')\nplt.xlim(0, 364)\nplt.ylim(0, 32)\nplt.legend()",
  "plt.figure(figsize=(6, 3))\nplt.plot(t, wind, '--', color='tab:blue')\nplt.xlabel('Day of year (zero-based)')\nplt.ylabel('Wind speed (m/s)')\nplt.tick_params(labelsize=9)\nplt.grid(alpha=.3)\nplt.savefig('wind.png', dpi=120, bbox_inches='tight')",
  dailyFiles);

tutorialLesson(2, "scatter-time", "季節別の散布図・ヒストグラム・日時", "気温と水温の関係を季節で比較する",
  "散布図は同じ時刻の2変数を対にします。夏と冬を色分けすると、年間の相関が季節差から生じる場合を見分けやすくなります。ヒストグラムでは値の分布を確認できます。",
  "<code>datetime(2019, 1, 1, tzinfo=timezone.utc) + timedelta(days=n)</code> で暦日に変換。<code>ax.scatter(x,y)</code>、<code>ax.hist(x,bins=10)</code>、<code>ax.legend()</code> を使います。",
  "6〜8月と12・1・2月を色分けした気温対SSTの散布図と、風速のヒストグラムを並べましょう。",
  "datetime の month を配列にして、np.isin(months, [6,7,8]) で夏を選びます。",
  dailyData + `
from datetime import datetime, timedelta, timezone
first_day = datetime(2019, 1, 1, tzinfo=timezone.utc)
dates = [first_day + timedelta(days=int(i)) for i in t]
months = np.array([date.month for date in dates])
`,
  "plt.scatter(air, sst, s=8, alpha=.5)\nplt.xlabel('Air (°C)')\nplt.ylabel('SST (°C)')\nprint(dates[0], dates[-1])",
  "fig, axes = plt.subplots(1, 2, figsize=(8, 3), layout='constrained')\nfor label, season in [('JJA', [6, 7, 8]), ('DJF', [12, 1, 2])]:\n    mask = np.isin(months, season)\n    axes[0].scatter(air[mask], sst[mask], label=label, s=10)\naxes[0].set(xlabel='Air (°C)', ylabel='SST (°C)')\naxes[0].legend()\naxes[1].hist(wind, bins=12)\naxes[1].set(xlabel='Wind (m/s)', ylabel='Count')",
  dailyFiles);

const hourlyData = `
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt

def hourly(season, base):
    t = np.arange(24*62)
    cycle = np.cos(2*np.pi*(t-15)/24)
    data = [base+cycle, base+0.7+0.25*cycle, 7+1.5*np.cos(t/66)]
    paths = [Path("tutorial_input") / f"KEO{name}_{season}.csv"
             for name in ("airt", "sst", "wind")]
    present = [path.is_file() for path in paths]
    if any(present) and not all(present):
        raise ValueError("同じ季節の気温・SST・風速の3ファイルを揃えてください")
    if all(present):
        data = [np.loadtxt(path, delimiter=",") for path in paths]
    if len({arr.size for arr in data}) != 1:
        raise ValueError("同じ季節の3ファイルを揃えてください")
    return data
`;
tutorialLesson(2, "hourly", "夏・冬の1時間データと日平均", "観測間隔で見え方が変わる",
  "1時間ごとの観測は、日平均で消える日周期や短いイベントを表します。原典の夏は2018年7・8月、冬は2019年1・2月の各ファイルを使います。",
  "<code>reshape(-1, 24)</code> で連続する24時間を1行にまとめ、<code>mean(axis=1)</code> で日平均を取ります。日付に欠けがあるデータは先に時間軸を揃えます。",
  "夏・冬それぞれの海面水温を、1時間値と日平均で比較する図を作りましょう。",
  "日平均の横軸は、各24時間区間の中央に置けます。",
  hourlyData,
  "air, sst, wind = hourly('2018JAhourly', 25)\nplt.plot(np.arange(sst.size)/24, sst)\nplt.xlabel('Day')\nplt.ylabel('Hourly SST (°C)')",
  "fig, axes = plt.subplots(2, 1, figsize=(7, 5), layout='constrained')\nfor ax, season, base in zip(axes, ['2018JAhourly', '2019JFhourly'], [25, 16]):\n    air, sst, wind = hourly(season, base)\n    hourly_sst = sst[:sst.size//24*24]\n    daily = hourly_sst.reshape(-1, 24).mean(axis=1)\n    ax.plot(np.arange(hourly_sst.size)/24, hourly_sst, alpha=.6, label='Hourly')\n    ax.plot(np.arange(daily.size)+.5, daily, label='Daily mean')\n    ax.set(title=season, xlabel='Day', ylabel='SST (°C)')\n    ax.legend()",
  hourlyFiles);

tutorialLesson(2, "preprocessing", "観測ファイルの前処理", "固定幅テキストと欠測記号を扱う",
  "元の観測ファイルは、列幅、日時、欠測を表す値がデータ製品ごとに異なります。固定幅のファイルは <code>pd.read_fwf()</code> で取り込み、欠測記号をNaNに変えてから時刻を揃えます。",
  "<code>pd.to_datetime()</code>、<code>set_index()</code>、<code>replace()</code>、<code>resample('D').mean()</code>、<code>np.savetxt()</code> が使えます。時刻が偶数・奇数でずれている列などは先に整列します。",
  "模擬の気温列で999.9を欠測に変換し、日平均をCSVに出力しましょう。",
  "2日目は1つだけ有効なので日平均は21になります。",
  `from io import StringIO
import numpy as np
import pandas as pd

raw = """2019-01-01 00  18.0
2019-01-01 12  24.0
2019-01-02 00 999.9
2019-01-02 12  21.0
"""
df = pd.read_fwf(StringIO(raw), widths=[13, 6], names=["stamp", "air"])
df["stamp"] = pd.to_datetime(df["stamp"], format="%Y-%m-%d %H", utc=True)
df = df.set_index("stamp")`,
  "print(df)\nprint(df.resample('D').size())",
  "daily = df.replace(999.9, np.nan).resample('D').mean()\nnp.savetxt('daily_air.csv', daily['air'], delimiter=',', fmt='%.2f')\nprint(daily)\nassert daily['air'].tolist() == [21.0, 21.0]");

tutorialLesson(3, "numpy-math", "初等関数・複素数・丸め", "数学の関数を配列に適用する",
  "定数は <code>np.pi</code>、<code>np.e</code>。三角関数はラジアンなので、角度は <code>np.deg2rad()</code> で変換します。対数は入力の範囲に注意します。",
  "<code>sin/cos/tan</code>、<code>arcsin/arccos/arctan/arctan2(y,x)</code>、<code>exp/log/log2/log10</code>、<code>sinh/cosh/tanh</code> とその逆関数、<code>sqrt/power/abs/floor/ceil</code>、<code>real/imag/angle/conj</code> はいずれも <code>np.</code> を付けて呼びます。",
  "角度・対数・逆関数・複素数の例を実行した後、np.tanh を指数関数で再現し、引数0を含めて一致を調べましょう。",
  "分子は exp(x)−exp(−x)、分母は exp(x)+exp(−x) です。",
  "import numpy as np\nx = np.array([-1., 0., 1.])",
  `angle = np.deg2rad(30)
print(np.sin(angle), np.cos(angle), np.tan(angle))
print(np.arcsin(.5), np.arccos(.5), np.arctan(1), np.arctan2(1, -1))
print(np.exp(1), np.e, np.log(np.e), np.log2(8), np.log10(100))
print(np.sinh(x), np.cosh(x), np.tanh(x))
print(np.arcsinh(np.sinh(x)), np.arccosh(1), np.arctanh(.5))
print(np.sqrt(4), np.power(2, 3), np.abs(-3), np.floor(-1.2), np.ceil(-1.2))
z = 1 + 2j
print(np.real(z), np.imag(z), np.angle(z), np.conj(z))`,
  "manual = (np.exp(x) - np.exp(-x))/(np.exp(x) + np.exp(-x))\nprint(manual)\nassert np.allclose(manual, np.tanh(x))");

tutorialLesson(3, "vector", "配列の生成・スライス・ベクトル演算", "リストとndarrayの演算を比較する",
  "同じ型の要素を持つ <code>ndarray</code> では、配列全体に演算できます。<code>np.array()</code>、<code>zeros()</code>、<code>ones()</code>、<code>zeros_like()</code>、<code>ones_like()</code>、<code>arange()</code>、<code>linspace()</code> で配列を作ります。",
  "<code>x[::2]</code> は一つおき、<code>x[::-1]</code> は逆順です。NumPyのスライスは元配列とデータを共有することがあり、独立させるには <code>copy()</code> を使います。<code>np.roll(x, 1)</code> は末尾を先頭に回します。",
  "−2から2までを41点で生成し、ループとベクトル演算の両方で e^(−x²) を計算して一致を検算しましょう。",
  "np.linspace(-2, 2, 41) を使います。",
  "import numpy as np",
  "a = np.arange(6)\nprint(np.zeros(3), np.ones(3), np.zeros_like(a), np.ones_like(a))\nprint(a[::-1], np.roll(a, 1), (a ** 2)[::2], a.dtype, a.size)",
  "x = np.linspace(-2, 2, 41)\nslow = np.array([np.exp(-value**2) for value in x])\nfast = np.exp(-x**2)\nprint(fast[20])\nassert np.allclose(slow, fast)");

tutorialLesson(3, "array-curves", "関数グラフとパラメトリック曲線", "1つのパラメータから座標を2つ作る",
  "周波数や振幅を変えた関数を、同じサンプル点で比較できます。<code>np.exp()</code> と <code>np.cos()</code> を組み合わせると減衰振動を描けます。",
  "<code>ax.plot(t, y)</code> は時系列、<code>ax.plot(x(t), y(t))</code> は平面上の軌跡です。<code>ax.set_aspect('equal')</code> で縦横の単位長を揃えます。",
  "m=2、n=3として、x=cos(mt)、y=sin(nt) の軌跡を描きましょう。",
  "t は0から2π、点数は数百点にします。",
  "import numpy as np\nimport matplotlib.pyplot as plt\nt = np.linspace(0, 2*np.pi, 500)",
  "fig, ax = plt.subplots()\nax.plot(t, np.exp(-t)*np.cos(3*t))\nax.set(xlabel='t', ylabel='Amplitude')",
  "fig, ax = plt.subplots()\nax.plot(np.cos(2*t), np.sin(3*t))\nax.set_aspect('equal')\nax.set(xlabel='x', ylabel='y')");

tutorialLesson(3, "stats-mask", "乱数・統計・ブールマスク", "条件に合う要素だけ集計する",
  "乱数生成器 <code>np.random.default_rng(seed)</code> と <code>rng.integers(low, high, size)</code> で再現可能な配列を作れます。highは含まれません。",
  "<code>sum/mean/var/std/min/max/median</code> で統計量を計算します。<code>np.logical_and/or/not</code>、または <code>&amp; | ~</code> で条件を組み合わせ、<code>a[mask]</code> で選びます。",
  "1000個の整数から20以上80未満の偶数を選び、件数・平均・分散・中央値を表示しましょう。",
  "各比較を括弧で囲み、& で3条件をつなぎます。",
  "import numpy as np\nrng = np.random.default_rng(42)\na = rng.integers(0, 100, size=1000)",
  "print(a.sum(), a.mean(), a.var(), a.std(), a.min(), a.max(), np.median(a))\nprint(np.logical_or(a < 20, a >= 80).sum(), np.logical_not(a % 2 == 0).sum())",
  "mask = (a >= 20) & (a < 80) & (a % 2 == 0)\nx = a[mask]\nprint(len(x), x.mean(), x.var(), np.median(x))\nassert np.logical_and(x >= 20, x < 80).all()");

tutorialLesson(3, "binary", "テキストとNumPyバイナリ入出力", "保存形式と再読み込みを比較する",
  "テキストでは区切り記号と表示精度を指定します。<code>.npy</code> は1つの配列、<code>.npz</code> は複数の配列と名前を格納します。配列と共に形状・dtypeも保存されます。",
  "<code>np.savetxt()</code> → <code>np.loadtxt()</code>、<code>np.save()</code> / <code>np.savez()</code> → <code>np.load()</code>。npzのアーカイブは <code>with</code> で開閉します。",
  "風速と気温を 'wind' と 'air' の名前でNPZに保存し、元の配列と一致することを確認しましょう。",
  "np.savez('obs.npz', wind=wind, air=air) のキーワードが読み出し名になります。",
  "import numpy as np\nwind = np.array([4.5, 5.0, 7.2])\nair = np.array([12., 14., 15.])",
  "np.savetxt('wind.csv', wind, fmt='%.2f', delimiter=',')\nnp.save('wind.npy', wind)\nprint(np.loadtxt('wind.csv', delimiter=','), np.load('wind.npy'))",
  "np.savez('obs.npz', wind=wind, air=air)\nwith np.load('obs.npz') as archive:\n    print(archive.files, archive['wind'])\n    assert np.array_equal(archive['air'], air)\n    assert np.array_equal(archive['wind'], wind)");

const fluxFormula = `
rho, cp, ch = 1.3, 1004., 0.0012
def heat_flux(air, sst, wind):
    # 正の符号は、大気から海へ。
    # 原典と同じく4 mでの風速を仮定し、べき乗則で10 m風速に換算する。
    u10 = (10/4)**(1/7) * wind
    return rho*cp*ch*u10*(air-sst)
`;
tutorialLesson(3, "heat-flux", "顕熱フラックス・時間積分・寄与率", "条件付きの積分を単位つきで計算する",
  "簡単なバルク式 H = ρ cₚ Cₕ U (Tair − Tsfc) で顕熱フラックスを計算します。原典と同じく観測風を4 mから10 mへ換算し、下向きを正とします。一定間隔の観測では、フラックス W/m² に時間間隔（秒）を掛けて足すと J/m² になります。",
  "<code>np.isfinite()</code> で有効データを選びます。強風日の『熱放出への寄与』を計算するときは H が負の日の放出量 −H を使います。符号付きの正味熱量を分母にする定義とは区別します。",
  "風速8 m/s以上の日数の割合と、それらの日が海からの熱放出に占める割合を計算しましょう。",
  "有効日のうち H<0 の放出量を合計し、強風かつ H<0 の放出量をその値で割ります。",
  dailyData + fluxFormula,
  "H = heat_flux(air, sst, wind)\nvalid = np.isfinite(H)\nprint('Net (MJ/m²):', H[valid].sum()*86400/1e6)\nplt.plot(t, H)\nplt.axhline(0, color='gray')\nplt.ylabel('Sensible heat flux (W/m²)')",
  "H = heat_flux(air, sst, wind)\nvalid = np.isfinite(H)\nstrong = valid & (wind >= 8)\nrelease = valid & (H < 0)\ntotal_release = -H[release].sum()\nprint('Fraction of days:', strong.sum()/valid.sum())\nprint('Fraction of release:', -H[strong & release].sum()/total_release if total_release > 0 else np.nan)",
  dailyFiles);

tutorialLesson(3, "season-correlation", "季節別の相関と時間積算", "気温差・風速・顕熱を同じ時刻で比較する",
  "相関は同時刻の2列から求めます。また、日ごとの解析と1時間ごとの解析では積分の時間幅を変えます。相関だけでは因果関係を判定できません。",
  "<code>np.corrcoef(x[mask], y[mask])[0, 1]</code> はPearson相関です。数が足りないときや片方が定数のときは定義できません。",
  "夏と冬の1時間値について、水温−気温と風速の相関、顕熱の正味積算量をそれぞれ表示しましょう。",
  "1時間は3600秒です。気温・SST・風速すべてが有限な時刻だけを使います。",
  hourlyData + fluxFormula,
  "air, sst, wind = hourly('2018JAhourly', 25)\nvalid = np.isfinite(air) & np.isfinite(sst) & np.isfinite(wind)\nprint(np.corrcoef((sst-air)[valid], wind[valid]))",
  "for name, base in [('2018JAhourly', 25), ('2019JFhourly', 16)]:\n    air, sst, wind = hourly(name, base)\n    difference = sst-air\n    flux = heat_flux(air, sst, wind)\n    valid = np.isfinite(difference) & np.isfinite(wind)\n    x, y = difference[valid], wind[valid]\n    r = np.corrcoef(x, y)[0, 1] if len(x) >= 2 and np.ptp(x) and np.ptp(y) else np.nan\n    print(name, 'r =', r, 'net MJ/m² =', flux[valid].sum()*3600/1e6)",
  hourlyFiles);

tutorialLesson(3, "linear-algebra", "内積・連立方程式・最小二乗・固有値", "行列の式を関数に落とし込む",
  "内積は <code>np.dot(a,b)</code>。正方行列の連立方程式 Ax=b を <code>np.linalg.solve(A,b)</code> で解きます。未知数より観測が多い場合は <code>lstsq(A,b,rcond=None)</code> で残差を最小化できます。",
  "<code>np.linalg.eig(A)</code> は一般の固有値分解、<code>eigh(A)</code> は実対称・エルミート行列向けです。戻り値は固有値と、列に並ぶ固有ベクトルです。",
  "3点から切片と傾きを最小二乗で推定し、推定値と残差を表示してください。",
  "説明変数の列は [1, x]。np.column_stack で行列を作れます。",
  "import numpy as np\nx = np.array([0., 1., 2.])\ny = np.array([2., 4.9, 8.1])",
  "A = np.array([[3., 1.], [1., 2.]])\nb = np.array([7., 5.])\ncoef = np.linalg.solve(A, b)\nprint(np.dot(A, coef))\nprint(np.linalg.eig(A)[0], np.linalg.eigh(A)[0])",
  "A = np.column_stack([np.ones_like(x), x])\ncoef, _, _, _ = np.linalg.lstsq(A, y, rcond=None)\nprint('Intercept and slope:', coef)\nprint('Residual:', y-A @ coef)\nassert np.allclose(A.T @ (y-A @ coef), 0)");

tutorialLesson(3, "fft-random", "乱数生成と離散フーリエ変換", "周波数成分から周期を調べる",
  "<code>np.random.rand()</code> は一様、<code>randn()</code> は標準正規、<code>randint()</code> は範囲から整数。再現可能なコードでは <code>default_rng(seed)</code> と <code>uniform/normal/integers</code> が使えます。",
  "<code>np.fft.fft/ifft</code> は複素スペクトルと逆変換、<code>rfft/irfft</code> は実数信号に適した片側スペクトルと逆変換です。<code>rfftfreq(n, d)</code> では d がサンプリング間隔です。",
  "8周期の模擬信号に小さな乱数を足し、FFTからピーク周波数を求め、逆変換で元に戻ることを確認しましょう。",
  "直流成分を除くならスペクトルの添字1以降を探します。",
  "import numpy as np\nn = 128\nt = np.arange(n)/n\nsignal = np.sin(2*np.pi*8*t)",
  "print(np.random.rand(2), np.random.randn(2), np.random.randint(0, 5, 2))\nfull = np.fft.fft(signal)\nprint(np.max(np.abs(np.fft.ifft(full)-signal)))",
  "rng = np.random.default_rng(9)\nx = signal + rng.normal(0, .1, size=n)\nspectrum = np.fft.rfft(x)\nfrequencies = np.fft.rfftfreq(n, d=1/n)\npeak = 1 + np.argmax(np.abs(spectrum[1:]))\nprint(frequencies[peak])\nassert frequencies[peak] == 8 and np.allclose(np.fft.irfft(spectrum, n=n), x)");

tutorialLesson(3, "sort-interpolate", "検索・並べ替え・線形内挿", "観測点の間の値を推定する",
  "<code>np.sort()</code> は値を並べ替え、<code>argmax()/argmin()</code> は極値の添字、<code>argwhere(condition)</code> は条件に合う添字の組を返します。",
  "<code>np.interp(x, xp, fp)</code> は昇順の観測位置 xp と値 fp から x での線形内挿を行います。範囲外は <code>left/right</code> で指定できます。",
  "0 mと10 mの水温から2.5 mと7.5 mの値を内挿し、範囲外をNaNにしましょう。",
  "観測位置 [0,10]、水温 [20,16] の場合、2.5 mは19°Cです。",
  "import numpy as np\ndepth = np.array([0., 10.])\ntemp = np.array([20., 16.])",
  "a = np.array([5, 2, 8, 1])\nprint(np.sort(a), np.argmax(a), np.argmin(a), np.argwhere(a>=5).ravel())",
  "estimate = np.interp([-1., 2.5, 7.5, 11.], depth, temp, left=np.nan, right=np.nan)\nprint(estimate)\nassert np.allclose(estimate[1:3], [19, 17])");

tutorialLesson(4, "axes", "多次元配列のshape・転置・軸集計", "どの次元を残すか確かめる",
  "<code>a.ndim</code> は次元数、<code>a.shape</code> は軸ごとの長さ、<code>a.size</code> は総要素数です。添字に整数を使うとその軸は消え、スライスで選ぶと軸が残ります。",
  "<code>reshape()</code> は要素数を変えずに形を変え、<code>ravel()</code> は1次元化します。<code>.T</code> や <code>transpose(順番)</code> は軸を並べ替えます。<code>mean(axis=0)</code> は0番軸を集計します。",
  "(time, lat, lon)=(2,3,4) の配列で、時間平均の地図、経度平均の時系列断面、(lat, lon, time)に転置した形を表示しましょう。",
  "axis=0 と axis=2 の違いを shape で確認します。",
  "import numpy as np\na = np.arange(24).reshape(2, 3, 4)",
  "print(a.ndim, a.shape, a.size)\nprint(a[0, 1, 2], a[:, 1, :].shape, a[:, 1:2, :].shape)\nprint(a.ravel(), a[0].T.shape)",
  "mean_map = a.mean(axis=0)\nsection = a.mean(axis=2)\nrotated = a.transpose(1, 2, 0)\nprint(mean_map, section, rotated.shape)\nassert mean_map.shape == (3,4) and section.shape == (2,3)");

tutorialLesson(4, "broadcast", "ブロードキャストと2次元関数", "座標軸から格子を組み立てる",
  "ブロードキャストでは末尾の軸から比較し、長さが同じか、片方が1のときに演算できます。<code>x[None, :]</code> と <code>y[:, None]</code> はそれぞれ横・縦だけに長い配列です。",
  "<code>X, Y = np.meshgrid(x,y)</code> で同じ形の座標格子を作れます。<code>contourf(x,y,Z)</code> では、Zの形が <code>(len(y),len(x))</code> になります。",
  "e^(−x²−y²) cos(4x) をブロードキャストで計算し、等値線図を描きましょう。",
  "xは横軸、yは縦軸へ軸を揃えます。meshgrid でも形を検算できます。",
  "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(-2,2,81)\ny = np.linspace(-1,1,41)",
  "X, Y = np.meshgrid(x, y)\nplt.contourf(x, y, X+2*Y, levels=16)\nplt.colorbar()\nprint(X.shape, Y.shape)",
  "X, Y = x[None, :], y[:, None]\nZ = np.exp(-X**2-Y**2)*np.cos(4*X)\nplt.contourf(x, y, Z, levels=20, cmap='RdBu_r')\nplt.colorbar()\nassert Z.shape == (len(y), len(x))");

const sstData = `
from pathlib import Path
from datetime import datetime, timedelta
import numpy as np
import matplotlib.pyplot as plt
from netCDF4 import Dataset

path = Path("tutorial_input/sst_nwpac.nc")
if not path.is_file():
    # 小さな (time, latitude, longitude) のNetCDFを生成する。
    path = Path("practice_sst.nc")
    with Dataset(path, "w") as out:
        for name, size in [("time", 36), ("latitude", 11), ("longitude", 16)]:
            out.createDimension(name, size)
        time_var = out.createVariable("time", "f8", ("time",))
        time_var.units = "hours since 1900-01-01 00:00:00"
        base = datetime(1900, 1, 1)
        dates = [datetime(2007+i//12, 1+i%12, 1) for i in range(36)]
        time_var[:] = [(date-base).total_seconds()/3600 for date in dates]
        y = out.createVariable("latitude", "f4", ("latitude",))
        x = out.createVariable("longitude", "f4", ("longitude",))
        y[:] = np.linspace(22, 42, 11)
        x[:] = np.linspace(135, 165, 16)
        variable = out.createVariable("sst", "f4", ("time", "latitude", "longitude"), fill_value=-999.)
        variable.units = "K"
        month = np.arange(36)[:, None, None]
        latitude = y[:][None, :, None]
        longitude = x[:][None, None, :]
        values = 296 - .4*(latitude-22) + 4*np.sin(2*np.pi*(month-3)/12)
        values = values + .6*np.sin((longitude-145)/3 - month/5)
        values[:, 0, 0] = -999.
        variable[:] = values

with Dataset(path) as data:
    lon = np.asarray(data["longitude"][:])
    lat = np.asarray(data["latitude"][:])
    time = data["time"][:]
    origin = datetime.fromisoformat(data["time"].units.split(" since ", 1)[1].strip())
    dates = [origin + timedelta(hours=float(value)) for value in time]
    variable = data["sst"]
    sst = variable[:].astype(float).filled(np.nan)
    if variable.units.strip().lower() in ("k", "kelvin"):
        sst -= 273.15

months = np.array([date.month for date in dates])
`;

tutorialLesson(4, "netcdf", "NetCDF・日時・海面水温", "変数名・次元・単位を読み取る",
  "NetCDFは値と一緒に、次元、座標、単位、時刻の基準を保持します。ERA5のSSTファイルでは時間、緯度、経度の順にデータを扱います。",
  "<code>with Dataset(path) as data</code>、<code>data.dimensions</code>、<code>data.variables</code>、<code>variable.units</code>。<code>astype(float).filled(np.nan)</code> は欠測マスクをNaNにします。時刻はファイルに記載された基準日と単位から復元します。",
  "SST変数の次元と単位を取り出し、最初の観測日と海面水温の形を表示しましょう。",
  "変数は data['sst']、日時は dates[0] です。アプリで原典のNetCDFを選ぶと実データで走ります。",
  sstData,
  "with Dataset(path) as data:\n    print(list(data.dimensions), list(data.variables))\nprint(dates[0], dates[-1])",
  "with Dataset(path) as data:\n    variable = data['sst']\n    print(variable.dimensions, variable.units)\nprint(dates[0], sst.shape)\nassert len(dates) == sst.shape[0]",
  [sstFile]);

tutorialLesson(4, "sst-map", "海面水温の等値線分布図", "時刻を引数に描画する",
  "3次元の海面水温から時刻を1つ選ぶと緯度×経度の平面になります。等値線図は緯度と経度が格子のどの軸か確かめて描きます。",
  "<code>contourf(lon, lat, sst[n])</code>、<code>fig.colorbar(..., label=...)</code>。複数時刻を比べるときは <code>levels</code> を共通にし、欠測は埋めずに図に反映します。",
  "時刻0と時刻6を同じ色の範囲で並べる関数を作って実行しましょう。",
  "np.linspace() で共通の等値線レベルを作り、タイトルに dates[n] を入れます。",
  sstData,
  "fig, ax = plt.subplots()\nplot = ax.contourf(lon, lat, sst[0], levels=15, cmap='viridis')\nfig.colorbar(plot, ax=ax, label='SST (°C)')\nax.set(title=str(dates[0].date()), xlabel='Longitude', ylabel='Latitude')",
  "def compare(first, second):\n    fig, axes = plt.subplots(1, 2, figsize=(8,4), layout='constrained')\n    levels = np.linspace(np.nanmin(sst), np.nanmax(sst), 21)\n    for ax, n in zip(axes, [first, second]):\n        plot = ax.contourf(lon, lat, sst[n], levels=levels, cmap='viridis')\n        ax.set(title=str(dates[n].date()), xlabel='Longitude', ylabel='Latitude')\n    fig.colorbar(plot, ax=axes, label='SST (°C)')\n\ncompare(0, 6)",
  [sstFile]);

const climatology = `
def mean_ignore_missing(data, axis=0):
    counts = np.isfinite(data).sum(axis=axis)
    total = np.nansum(data, axis=axis)
    return np.divide(total, counts, out=np.full(total.shape, np.nan), where=counts>0)

clim = np.stack([mean_ignore_missing(sst[months==month]) for month in range(1, 13)])
`;
tutorialLesson(4, "climatology", "時間平均・月別気候値・偏差", "季節変動を取り除く",
  "時間平均から引いた偏差には季節差が残ります。1月は全ての年の1月、2月は全ての年の2月を平均すると、12カ月の月別気候値ができます。",
  "<code>mean(axis=0)</code> は時間軸を集計します。欠測を除くには <code>nanmean</code> や有効数での除算を使います。<code>clim[months-1]</code> を引くと各時刻の月に対応し、偏差は元と同じ形です。",
  "月別の気候値を各時刻から引き、時刻14の偏差を正負対称の色で描きましょう。",
  "偏差は sst - clim[months-1]、色の上限は abs の最大値です。",
  sstData + climatology,
  "year_average = mean_ignore_missing(sst)\nprint(year_average.shape, clim.shape)\nplt.contourf(lon, lat, clim[0], levels=16)\nplt.colorbar(label='January SST (°C)')",
  "anomaly = sst - clim[months-1]\nz = anomaly[14]\nlimit = np.nanmax(np.abs(z))\nplt.contourf(lon, lat, z, levels=np.linspace(-limit, limit, 17), cmap='RdBu_r')\nplt.colorbar(label='SST anomaly (°C)')\nplt.title(str(dates[14].date()))\nassert anomaly.shape == sst.shape",
  [sstFile]);

tutorialLesson(4, "hovmoller", "ホフメラー図で伝播を見る", "緯度を固定し、経度と時間を描く",
  "1つの緯度を選ぶと、SSTは時間×経度の配列になります。縦軸を時間にした図で、斜めの模様から変動の移動を読み取れます。生の海面水温と月別気候値からの偏差を見比べます。",
  "<code>sst[:, j, :]</code> は時間と経度を残します。<code>np.argmin(np.abs(lat - target))</code> で近い緯度を選べます。",
  "北緯32.5度と27.5度に最も近い格子で、月別気候値からの偏差のホフメラー図を並べましょう。",
  "各断面の shape は (len(dates), len(lon))。色範囲は共通にします。",
  sstData + climatology,
  "j = int(np.argmin(np.abs(lat - 32.5)))\nplt.contourf(lon, dates, sst[:,j,:], levels=20)\nplt.colorbar(label='SST (°C)')\nplt.xlabel('Longitude')\nplt.title(f'{lat[j]}°N')",
  "anom = sst - clim[months-1]\nfig, axes = plt.subplots(1,2,figsize=(8,4),layout='constrained',sharey=True)\nlimit = np.nanmax(np.abs(anom))\nlevels = np.linspace(-limit,limit,21)\nfor target, ax in zip([32.5, 27.5], axes):\n    j = int(np.argmin(np.abs(lat-target)))\n    field = ax.contourf(lon, dates, anom[:,j,:], levels=levels, cmap='RdBu_r')\n    ax.set(title=f'{lat[j]:.1f}°N', xlabel='Longitude')\nfig.colorbar(field, ax=axes, label='SST anomaly (°C)')",
  [sstFile]);

const inertial = `
import numpy as np
import matplotlib.pyplot as plt

latitude = 32.3
omega = 2*np.pi/86164
f = 2*omega*np.sin(np.deg2rad(latitude))
u0, v0 = 1., 0.

def exact(t):
    c, s = np.cos(f*t), np.sin(f*t)
    return u0*c + v0*s, -u0*s + v0*c
`;
const euler = `
def calc_forward(dt, steps):
    t = np.arange(steps+1)*dt
    u, v = np.zeros(steps+1), np.zeros(steps+1)
    u[0], v[0] = u0, v0
    for n in range(steps):
        u[n+1] = u[n] + f*dt*v[n]
        v[n+1] = v[n] - f*dt*u[n]
    return t, u, v
`;

tutorialLesson(5, "inertial-model", "ADCP観測・慣性振動の解析解", "観測と簡単なモデルをつなぐ",
  "ADCPは音波で流速を測ります。水平・一様で圧力勾配や粘性を省いたモデルでは、コリオリ力によって du/dt=fv、dv/dt=−fu と回ります。fは緯度に依存します。",
  "<code>f = 2*omega*np.sin(np.deg2rad(latitude))</code>、周期は <code>2*np.pi/abs(f)</code>。観測NPZは <code>np.load()</code> で時刻と東西・南北成分を読めます。",
  "1日分の解析解を計算し、fと周期を表示して、uとvを時系列に描きましょう。",
  "秒を時間に変換するには3600で割ります。模擬データの代わりに観測も選べます。",
  inertial + `
from pathlib import Path

path = Path("tutorial_input/KEO_2018typhoon.npz")
if path.is_file():
    with np.load(path) as obs:
        obs_t, obs_u, obs_v = obs["time"], obs["u"], obs["v"]
else:
    obs_t = np.arange(145)/6
    obs_u, obs_v = exact(3600*obs_t)
`,
  "plt.plot(obs_t, obs_u, label='u')\nplt.plot(obs_t, obs_v, label='v')\nplt.legend()\nplt.ylabel('Velocity (m/s)')",
  "t = np.linspace(0, 86400, 241)\nu, v = exact(t)\nprint('f (s^-1):', f, 'period (h):', 2*np.pi/abs(f)/3600)\nplt.plot(t/3600, u, label='u')\nplt.plot(t/3600, v, label='v')\nplt.xlabel('Hour')\nplt.legend()",
  [adcpFile]);

tutorialLesson(5, "recurrence", "漸化式・前進オイラー法", "微分方程式を1ステップずつ進める",
  "微分を <code>(u[n+1]−u[n])/dt</code> で近似し、傾きを現在の値で評価するのが前進オイラー法です。uとvの新しい値には、両方とも古いステップの値を使います。",
  "あらかじめ <code>np.zeros(steps+1)</code> で領域を作り、添字0に初期条件を設定します。解の時刻と刻みの単位は秒で揃えます。",
  "時間刻み600秒で1日分進め、uとvの近似と解析解を同じ時刻で比較しましょう。",
  "calc_forward(600, 144) で n=0〜144、exact(t) で同じ点の真値です。",
  inertial + euler,
  "t, u, v = calc_forward(600, 3)\nprint(t, u, v)",
  "t, u, v = calc_forward(600, 144)\ntrue_u, true_v = exact(t)\nplt.plot(t/3600,u,label='Euler u')\nplt.plot(t/3600,v,label='Euler v')\nplt.plot(t/3600,true_u,'--',label='Exact u')\nplt.plot(t/3600,true_v,'--',label='Exact v')\nplt.xlabel('Hour')\nplt.legend()");

tutorialLesson(5, "energy-error", "エネルギー・ホドグラム・刻み幅誤差", "誤差の指標で解法を比較する",
  "解析解の単位質量あたりの運動エネルギー (u²+v²)/2 は一定です。前進オイラー法では増加します。ホドグラムは横軸u、縦軸vで回転の向きや振幅を確認する図です。",
  "速度の誤差は <code>np.hypot(u-u_exact,v-v_exact)</code>。同じ終了時刻で dt を半分ずつにし、一次精度なら誤差比が約2になることを確かめます。",
  "1200、600、300秒の刻みで、1日後の誤差とエネルギーを比べ、u-v図も描きましょう。",
  "steps は 86400//dt。ax.set_aspect('equal') で縦横の単位長を揃えます。",
  inertial + euler,
  "t,u,v = calc_forward(600,144)\nplt.plot(t/3600,(u**2+v**2)/2)\nplt.axhline(.5,linestyle='--')\nplt.ylabel('Kinetic energy (J/kg)')",
  "fig,ax = plt.subplots()\nfor dt in (1200,600,300):\n    t,u,v = calc_forward(dt,86400//dt)\n    u_ref,v_ref = exact(t)\n    err = np.hypot(u-u_ref,v-v_ref)\n    print(dt, err[-1], (u[-1]**2+v[-1]**2)/2)\n    ax.plot(u,v,label=f'{dt} s')\nax.set_aspect('equal')\nax.legend()");

const implicit = `
def calc_implicit(dt, steps, trapezoid=False):
    t = np.arange(steps+1)*dt
    state = np.zeros((steps+1, 2))
    state[0] = [u0, v0]
    matrix = f*np.array([[0.,1.],[-1.,0.]])
    I = np.eye(2)
    factor = dt/2 if trapezoid else dt
    left = I - factor*matrix
    right = I + factor*matrix if trapezoid else I
    for n in range(steps):
        state[n+1] = np.linalg.solve(left, right @ state[n])
    return t, state[:,0], state[:,1]
`;
tutorialLesson(5, "implicit", "後退オイラー法と台形法", "次の時刻の傾きも使う",
  "後退オイラー法は次の時刻の値を傾きに使う陰解法です。慣性振動では振幅が減ります。台形法は両端の傾きの平均を使い、この線形モデルでは振幅を保ちます。",
  "速度ベクトルを q、線形演算子を A として、後退法は <code>(I−dt A) q_next = q</code>、台形法は <code>(I−dt A/2) q_next = (I+dt A/2)q</code>。<code>np.linalg.solve()</code> で解きます。",
  "1200・600・300秒の刻みで台形法の1日後の誤差を表示し、600秒の後退法と台形法のエネルギーを比較しましょう。",
  "台形法は trapezoid=True。誤差は解析解との速度ベクトル差の大きさです。",
  inertial + implicit,
  "for trap in (False,True):\n    t,u,v = calc_implicit(600,144,trapezoid=trap)\n    plt.plot(t/3600,(u*u+v*v)/2,label='trapezoid' if trap else 'backward')\nplt.legend()",
  "for dt in (1200,600,300):\n    t,u,v=calc_implicit(dt,86400//dt,True)\n    a,b=exact(t)\n    print(dt, np.hypot(u[-1]-a[-1],v[-1]-b[-1]))\nfor trap in (False,True):\n    t,u,v=calc_implicit(600,144,trap)\n    plt.plot(t/3600,(u*u+v*v)/2,label='trapezoid' if trap else 'backward')\nplt.legend()");

const rk = `
def rhs(q):
    u, v = q
    return f*np.array([v, -u])

def midpoint(q, dt):
    k1 = rhs(q)
    return q + dt*rhs(q+dt*k1/2)

def rk4(q, dt):
    k1 = rhs(q)
    k2 = rhs(q+dt*k1/2)
    k3 = rhs(q+dt*k2/2)
    k4 = rhs(q+dt*k3)
    return q + dt*(k1+2*k2+2*k3+k4)/6

def solve(step, dt):
    steps = 86400//dt
    t = np.arange(steps+1)*dt
    q = np.empty((steps+1,2))
    q[0] = [u0,v0]
    for n in range(steps):
        q[n+1] = step(q[n],dt)
    return t,q
`;
tutorialLesson(5, "runge-kutta", "中点法・4次ルンゲ＝クッタ法", "傾きの評価回数と精度を比べる",
  "中点法は半ステップ先の傾きを使う2次の陽解法です。RK4ではステップの始点・2個の中点・終点で傾きを計算し、1:2:2:1に重みづけします。",
  "同じ時刻で刻みを半減し、<code>error(dt)/error(dt/2)</code> を計算。十分小さい刻みでは2次なら約4、4次なら約16です。精度だけでなく安定性と計算量も考えます。",
  "中点法とRK4について1200秒と600秒の誤差を求め、誤差比を表示しましょう。",
  "np.linalg.norm(q[-1]-[u_exact,v_exact]) で終点誤差が出ます。",
  inertial + rk,
  "t,q = solve(rk4,1200)\nplt.plot(t/3600,q[:,0],label='RK4')\nplt.plot(t/3600,exact(t)[0],'--',label='Exact')\nplt.legend()",
  "for method in (midpoint,rk4):\n    errors = []\n    for dt in (1200,600):\n        t,q=solve(method,dt)\n        errors.append(np.linalg.norm(q[-1]-exact(t[-1])))\n    print(method.__name__, errors, 'ratio:',errors[0]/errors[1])");

tutorialLesson(6, "advection-diffusion", "移流・拡散の差分入門", "空間微分と時間微分を離散化する",
  "原典の第6回は公開目次で準備中です。この実習はその予告に沿った独自の補足です。1次元の周期境界で、移流は波形を運び、拡散は急な変化をならします。",
  "正の速度 c の一次風上差分は <code>(u-np.roll(u,1))/dx</code>、拡散の中心差分は <code>(roll(u,-1)-2*u+roll(u,1))/dx**2</code>。この陽解法では <code>c*dt/dx + 2*k*dt/dx**2 ≤ 1</code> を満たす刻みを選びます。",
  "cを0.4、拡散係数kを0.002にして、初期波形と300ステップ後の波形を描きましょう。",
  "np.roll を使って両隣を参照します。周期境界なので、総和がほぼ保存されるか検算できます。",
  "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(0,1,100,endpoint=False)\ndx,dt = x[1]-x[0],0.002\ninitial = np.exp(-((x-.3)/.06)**2)",
  "plt.plot(x,initial)\nprint('dx, dt:',dx,dt)",
  "c,k = .4,.002\nassert c*dt/dx+2*k*dt/dx**2 <= 1\nu = initial.copy()\nfor _ in range(300):\n    left,right = np.roll(u,1),np.roll(u,-1)\n    u += dt*(-c*(u-left)/dx+k*(right-2*u+left)/dx**2)\nplt.plot(x,initial,label='Initial')\nplt.plot(x,u,label='Later')\nplt.legend()\nassert np.isclose(u.sum(),initial.sum())");

tutorialLesson(1, "scope-mutations", "スコープと外側の値の変更", "代入と変更を見分ける",
  "関数の中の同名変数への代入は通常ローカルです。一方、引数として受け取ったリストを変更すると、呼び出し元からも同じ変更が見えます。",
  "<code>global counter</code> は関数内の代入をモジュールの名前に向けます。戻り値を使う書き方と結果を比較してみます。",
  "実行回数を2回増やす関数を global を使って作り、次に数値を受け取って加算結果を返す関数でも同じ結果を得ましょう。",
  "global counter を関数の冒頭に書きます。戻り値版では counter = step(counter) のように呼びます。",
  "counter = 0",
  "def local_only():\n    counter = 10\n    return counter\n\nprint(local_only(), counter)",
  "def increment():\n    global counter\n    counter += 1\n\ndef step(value):\n    return value + 1\n\nincrement()\nincrement()\nprint(counter, step(step(0)))\nassert counter == step(step(0))");

tutorialLesson(2, "csv-controls", "読み込みオプションとConverter", "列を指定し、表記の異なる数値を読む",
  "読み込み関数の仕様は <code>help(np.loadtxt)</code> や公式資料で確認できます。<code>skiprows</code> は行を飛ばし、<code>usecols</code> は使う列、<code>unpack=True</code> は各列を別々の配列にします。",
  "<code>converters={列番号: 関数}</code> で、その列の文字列を数値に変換できます。<code>functools.partial()</code> は引数の一部を先に固定します。<code>float.fromhex()</code> は16進浮動小数点表記を読み取ります。",
  "気温列の '%' を取り除く変換を指定し、時刻列と気温列をそれぞれ取り出してください。",
  "StringIO(text) を読み込み、ヘッダーをスキップ。変換関数を列1に設定します。",
  `from functools import partial
from io import StringIO
import numpy as np

text = "hour,reading\u005cn0,17.5%\u005cn1,18.0%\u005cn"
read_csv = partial(np.loadtxt, delimiter=",", skiprows=1, encoding=None)
`,
  `print(float.fromhex("0x1.8p+1"))
print(read_csv(StringIO(text), usecols=(0,)))
print(StringIO.__name__)`,
  `hour, reading = read_csv(StringIO(text), converters={1: lambda value: float(value.strip().removesuffix("%"))}, unpack=True)
print(hour, reading)
assert np.allclose(reading, [17.5, 18.0])`);

tutorialLesson(2, "merge-twinx", "観測時刻の結合と二重軸", "同じ観測時刻だけで変数を比較する",
  "前処理では日付とHHMMを時刻に変換してから、時刻をキーに表を結合します。異なる単位の変数に二重軸を使う場合は、軸ラベルを明記します。",
  "<code>astype(str).str.zfill(4)</code>、<code>pd.to_datetime(..., format=...)</code>、<code>merge(on='time')</code>、<code>drop(columns=...)</code>、<code>ax.twinx()</code>、<code>to_csv(index=False)</code> を使います。",
  "気温と風速をタイムスタンプで内部結合し、図を二重軸で描き、結合済みCSVを書き出しましょう。",
  "共通のタイムスタンプは2つです。別々のy軸を作りラベルを付けます。",
  `import pandas as pd
import matplotlib.pyplot as plt

air = pd.DataFrame({"date":[20190101]*3,"hhmm":[0,100,200],"temperature":[18,19,21]})
wind = pd.DataFrame({"date":[20190101]*3,"hhmm":[100,200,300],"wind":[5,8,7]})

def stamp(frame):
    labels = frame["date"].astype(str) + frame["hhmm"].astype(str).str.zfill(4)
    return frame.assign(time=pd.to_datetime(labels, format="%Y%m%d%H%M")).drop(columns=["date","hhmm"])

air, wind = stamp(air), stamp(wind)
`,
  "print(air.merge(wind,on='time',how='outer'))",
  "merged = air.merge(wind,on='time',how='inner')\nfig, ax = plt.subplots()\nsecondary = ax.twinx()\nax.plot(merged['time'],merged['temperature'],color='red')\nsecondary.plot(merged['time'],merged['wind'],color='blue')\nax.set_ylabel('Air (°C)')\nsecondary.set_ylabel('Wind (m/s)')\nfig.autofmt_xdate()\nmerged.to_csv('aligned.csv',index=False)\nprint(merged)\nassert len(merged) == 2");

tutorialLesson(3, "sinc-missing", "ゼロ特例とNaNを含む統計", "定義できない値を区別して扱う",
  "sin(x)/x は x=0 でそのまま評価できないので、極限値1をセットします。<code>np.sinc(x/np.pi)</code> はこの定義と同じになります。",
  "<code>np.nanmean()</code>、<code>np.nanmin()</code>、<code>np.nanmax()</code>、<code>np.nansum()</code> はNaNを除いて集計します。欠測しかない場合、<code>nansum()</code> は0になるので件数も確認します。",
  "where を指定した np.divide で sinc を計算し、欠測を含む配列の有効点数、平均、合計、最小、最大を表示しましょう。",
  "出力を ones_like で初期化すれば、x=0の値を1のまま残せます。",
  "import numpy as np\nx = np.array([0., .001, .01, .1, 1.])\nvalues = np.array([np.nan, 2., 4., np.nan])",
  "print(np.sinc(x/np.pi))\nprint(np.mean(values), np.nanmean(values))",
  "y = np.ones_like(x)\nnp.divide(np.sin(x),x,out=y,where=x!=0)\nprint(y)\nprint(np.isfinite(values).sum(),np.nanmean(values),np.nansum(values),np.nanmin(values),np.nanmax(values))\nassert np.allclose(y,np.sinc(x/np.pi))");

tutorialLesson(1, "math-drills", "科学表記・部分和・収束", "ループの途中経過を数式と比較する",
  "<code>1e6</code> は100万を表す浮動小数点リテラルです。指数演算 <code>**</code> とループを使うと、自然対数の底 e に収束する数列や、交代級数の部分和を調べられます。",
  "<code>range(5,0,-1)</code> は逆順。部分和はループの外で初期化し、各項を加えるたびに表示します。",
  "n=10, 100, 1000 で (1+1/n)^n を比べ、交代調和級数の20項目までの部分和も計算しましょう。",
  "n=1 の符号を正にするには (-1)**(n-1) を使えます。",
  "from math import e, log",
  "print((1 + 1e-6)**1e6, e)\nprint(list(range(5, 0, -1)))",
  "for n in [10, 100, 1000]:\n    print(n,(1+1/n)**n)\ntotal = 0.0\nfor n in range(1,21):\n    total += (-1)**(n-1)/n\n    print(n,total)\nprint('limit',log(2))\nassert abs(total-log(2)) < .03");

tutorialLesson(1, "function-drills", "ベクトル・集計・素因数を関数にする", "複数の小さな関数を検算する",
  "内積は成分積の和、平行四辺形の面積は2次元の行列式の絶対値です。リストの平均・分散・最大値は、定義通りに走査して求める練習ができます。座標の象限は符号を分けて判定します。",
  "素因数分解では、割り切れる素因数を見つけるたびに元の数を割って続けます。<code>while</code> は条件を満たしている間、同じ処理を繰り返します。",
  "内積・平行四辺形の面積を返す関数と、自然数の素因数を重複込みで返す関数を書きましょう。",
  "72の素因数は [2,2,2,3,3]。まだ同じ数で割り切れるなら約数を増やさずに繰り返します。",
  "",
  "def length(u,v,w=0):\n    return (u*u+v*v+w*w)**.5\n\nvalues = [1,3,5]\nmean = sum(values)/len(values)\nprint(length(3,4),mean,sum((x-mean)**2 for x in values)/len(values),max(values))",
  "def geometry(u1,v1,u2,v2):\n    return u1*u2+v1*v2, abs(u1*v2-v1*u2)\n\ndef factors(n):\n    if n < 1:\n        raise ValueError('正の整数を指定してください')\n    result, k = [], 2\n    while k*k <= n:\n        if n%k == 0:\n            result.append(k)\n            n //= k\n        else:\n            k += 1\n    if n > 1:\n        result.append(n)\n    return result\n\nprint(geometry(2,0,0,3),factors(72))\nassert geometry(2,0,0,3) == (0,6) and factors(72) == [2,2,2,3,3]");

tutorialLesson(3, "heat-contribution", "風速と熱交換への寄与曲線", "閾値ごとに条件付き積算を繰り返す",
  "原典は風速閾値を変え、全期間の符号付き正味熱量に対して条件付き積算が占める割合を描きます。海からの放出だけで計算した割合とは、分母と結果の意味が異なります。",
  "風速ごとに条件マスクを作り、<code>mask.mean()</code> で頻度、<code>H[mask].sum()/H.sum()</code> で正味寄与を求めます。時間間隔が共通なら、比の分子と分母から時間間隔は相殺されます。",
  "風速0〜20 m/sを閾値にして、閾値未満の日の割合と正味熱交換への寄与をグラフにしましょう。",
  "横軸が日数割合で縦軸が正味寄与。45度の基準線と比べます。",
  dailyData + fluxFormula,
  "H = heat_flux(air,sst,wind)\nvalid = np.isfinite(H) & np.isfinite(wind)\nselected = valid & (wind >= 8)\nprint(selected.sum()/valid.sum())\nprint(H[selected].sum()/H[valid].sum())",
  "H = heat_flux(air,sst,wind)\nvalid = np.isfinite(H) & np.isfinite(wind)\nvalues,speed = H[valid],wind[valid]\nnet = values.sum()\nif np.isclose(net,0):\n    raise ValueError('正味熱量が0に近いので比を定義できません')\nx,y = [],[]\nfor limit in np.linspace(0,20,101):\n    mask = speed < limit\n    x.append(mask.mean())\n    y.append(values[mask].sum()/net)\nplt.plot(x,y)\nplt.plot([0,1],[0,1],'k--')\nplt.xlabel('Fraction of days')\nplt.ylabel('Fraction of net heat exchange')\nplt.grid()",
  dailyFiles);
