kinacoLesson(kinacoFr, "fr-step-cell-average", "河口｜区画を同じ重さで平均する",
  "水がある区画の速度を足し、区画の個数で割る",
  "<p>先に使う知識は <a href='index.html?lesson=kinaco-mask'>真偽値で配列から値を選ぶ操作</a>です。ここでは区画の大きさに関係なく、各区画を1票として数えます。</p>",
  "<p><code>wet = [True, True, False]</code> の <code>True</code> は最初の2か所です。<code>speeds[wet]</code> は <code>[-2, -6]</code>。<code>.mean()</code> は合計 <code>-8</code> を個数 <code>2</code> で割った <code>-4.0</code> を返します。陸に入っていた <code>99</code> は合計と個数の両方から外れます。</p>",
  "cell_average(speeds, wet) を書いてください。speeds が [-3, 80, -9]、wet が [True, False, True] の配列なら -6.0 を返してください。水域の数は1以上で全て有効です。",
  "True の位置の -3 と -9 を選び、合計の -12 を個数の 2 で割ります。", {
    fixture: "import numpy as np\n",
    example: `speeds = np.array([-2., -6., 99.])
wet = np.array([True, True, False])
wet_speeds = speeds[wet]
print(wet_speeds.tolist())
print(wet_speeds.mean())`,
    starter: "def cell_average(speeds, wet):\n    pass",
    solution: "def cell_average(speeds, wet):\n    return float(speeds[wet].mean())",
    checks: `assert cell_average(np.array([-3., 80., -9.]), np.array([True, False, True])) == -6
assert cell_average(np.array([60., 0., 6.]), np.array([False, True, True])) == 3`
  });

kinacoLesson(kinacoFr, "fr-step-mean-option", "河口｜指定された平均値を選ぶ",
  "設定の名前を読んで、計算済みの平均を1つ選ぶ",
  "<p>先に使う知識は <a href='index.html?lesson=fundamentals-conditions'>条件分岐</a>です。ここでは2種類の平均をすでに計算してあり、条件に合う平均を選びます。</p>",
  "<p><code>pick_mean(-5.0, -4.0, 'cell')</code> では順に <code>area_mean=-5.0</code>、<code>cell_mean=-4.0</code>、<code>average='cell'</code> が入ります。<code>average == 'cell'</code> が真なので <code>-4.0</code> が返ります。<code>'area'</code> で呼ぶと条件が偽になり、最後の行の <code>-5.0</code> が返ります。</p>",
  "pick_mean(area_mean, cell_mean, average) を書いてください。average は 'area' または 'cell' です。(-9.0, -6.0, 'area') では -9.0、(-9.0, -6.0, 'cell') では -6.0 を返してください。",
  "条件で比べるのは average。return の右に置くのは平均値が入った名前です。", {
    example: `def pick_mean(area_mean, cell_mean, average):
    if average == "cell":
        return cell_mean
    return area_mean

print(pick_mean(-5.0, -4.0, "cell"))
print(pick_mean(-5.0, -4.0, "area"))`,
    starter: "def pick_mean(area_mean, cell_mean, average):\n    pass",
    solution: `def pick_mean(area_mean, cell_mean, average):
    if average == "cell":
        return cell_mean
    return area_mean`,
    checks: `assert pick_mean(-9.0, -6.0, "area") == -9
assert pick_mean(-9.0, -6.0, "cell") == -6
assert pick_mean(0.0, -6.0, "area") == 0`
  });

kinacoLesson(kinacoFr, "fr-step-froude-number", "河口｜2つの速さを割ってフルード数を求める",
  "流れの速さが、波が伝わる速さの何倍かを数にする",
  "<p>先に使う知識は <a href='index.html?lesson=api-lesson&amp;api=builtins.abs&amp;kind=function'>絶対値</a>と <a href='index.html?lesson=api-lesson&amp;api=numpy.sqrt&amp;kind=function'>平方根</a>です。<code>abs(-6)</code> は <code>6</code>、<code>np.sqrt(9)</code> は2乗すると9になる <code>3.0</code> を返します。ここでは流れと波の速さを比べます。</p>",
  "<p><code>mean_v=-6</code> m/s、<code>g_prime=3</code> m/s²、<code>depth=3</code> m の例です。<code>g_prime</code> は密度の違いに対応する換算重力、<code>depth</code> は代表の水深です。このモデルで波が伝わる速さは <code>sqrt(3 × 3) = 3</code> m/s。流れの速さは <code>abs(-6) = 6</code> m/s なので <code>6 / 3 = 2.0</code>。流れが波の速さの2倍という意味です。</p>",
  "froude(mean_v, g_prime, depth) を書いてください。g_prime と depth は正の数です。(-9.0, 2.0, 8.0) なら 2.25、(0.0, 2.0, 8.0) なら 0.0 を返してください。",
  "練習の分母は np.sqrt(2.0 * 8.0) で 4.0 です。分子には abs(mean_v) を入れます。", {
    fixture: "import numpy as np\n",
    example: `mean_v, g_prime, depth = -6.0, 3.0, 3.0
flow_speed = abs(mean_v)
wave_speed = np.sqrt(g_prime * depth)
print(flow_speed, wave_speed)
print(flow_speed / wave_speed)`,
    starter: "def froude(mean_v, g_prime, depth):\n    pass",
    solution: "def froude(mean_v, g_prime, depth):\n    return abs(mean_v) / np.sqrt(g_prime * depth)",
    checks: `assert froude(-9.0, 2.0, 8.0) == 2.25
assert froude(0.0, 2.0, 8.0) == 0
assert froude(4.0, 1.0, 4.0) == 2`
  });

kinacoLesson(kinacoFr, "fr-step-froude-if-configured", "河口｜結果の項目を条件つきで加える",
  "換算重力を指定した場合だけ、結果に Fr の欄を作る",
  "<p>先に使う知識は <a href='index.html?lesson=fundamentals-mapping'>辞書に名前つきで値を入れる方法</a>です。<code>None</code> は換算重力の指定を受け取っていない印です。ここでは計算済みのフルード数を辞書に加える条件を扱います。</p>",
  "<p><code>g_prime = 2.0</code> なら <code>g_prime is not None</code> が真なので、<code>report['Fr'] = 2.5</code> でキーと値が加わります。<code>g_prime = None</code> のときは字下げした行が飛ばされ、辞書は空の <code>{}</code> のままです。</p>",
  "make_row(g_prime, calculated_fr) を書いてください。(None, 2.25) なら {}、(2.0, 2.25) なら {'Fr': 2.25} を返してください。",
  "まず空の辞書を作ります。g_prime が None 以外の場合にだけキーを加え、最後に辞書を返します。", {
    example: `report = {}
g_prime = 2.0
if g_prime is not None:
    report["Fr"] = 2.5
print(report)`,
    starter: "def make_row(g_prime, calculated_fr):\n    report = {}\n    # 必要な場合だけ 'Fr' を加える\n    return report",
    solution: `def make_row(g_prime, calculated_fr):
    report = {}
    if g_prime is not None:
        report["Fr"] = calculated_fr
    return report`,
    checks: `assert make_row(None, 2.25) == {}
assert make_row(2.0, 2.25) == {"Fr": 2.25}
assert make_row(1.0, 0.0) == {"Fr": 0.0}`
  });

kinacoLesson(kinacoFr, "fr-step-recorded-stamps", "保存したフラックス｜実行記録にある時刻だけを使う",
  "ファイルだけが残った時刻を外す",
  "<p>先に使う知識は <a href='index.html?lesson=fundamentals-iteration'>forで順番に読む操作</a>と <code>in</code> です。今回の実行で処理した時刻は <code>processed_times.npy</code> に記録されています。ここでは記録の側を出発点にします。</p>",
  "<p>ファイルがある時刻は <code>['001', '002', '010']</code>、記録は <code>['010', '002']</code>。記録を辿るので最初に <code>'010'</code>、次に <code>'002'</code> を調べます。どちらもファイルがあるため <code>True</code> です。<code>'001'</code> は記録にないので候補に入りません。出力は <code>['010', '002']</code> です。</p>",
  "recorded_available(recorded, available) を書いてください。recorded=['015', '020']、available=['001', '020', '015'] なら ['015', '020'] を返してください。記録にはあるのにファイルがなければ FileNotFoundError にします。",
  "for の右には recorded を置きます。available にすべてあれば recorded をその順で返します。", {
    example: `recorded = ["010", "002"]
available = ["001", "002", "010"]
for stamp in recorded:
    print(stamp, stamp in available)
print(recorded)`,
    starter: "def recorded_available(recorded, available):\n    pass",
    solution: `def recorded_available(recorded, available):
    for stamp in recorded:
        if stamp not in available:
            raise FileNotFoundError(stamp)
    return recorded`,
    checks: `assert recorded_available(["015", "020"], ["001", "020", "015"]) == ["015", "020"]
try:
    recorded_available(["005"], ["007"])
except FileNotFoundError:
    pass
else:
    raise AssertionError("記録にある005のファイルが不足しています")`
  });

kinacoLesson(kinacoFr, "fr-step-flux-file-name", "保存したフラックス｜断面番号と時刻から名前を作る",
  "決められた位置に断面番号と時刻ラベルを入れる",
  "<p>先に使う知識は <a href='index.html?lesson=fundamentals-strings'>文字列</a>です。<code>f'文字{名前}'</code> で、波括弧の場所に名前の値を入れられます。ここで覚えるのは、鉛直塩分フラックスを保存したファイル名の決まりです。</p>",
  "<p><code>F_z_x_</code> の次に断面番号、ピリオドの次に時刻ラベル、最後に <code>.npy</code> が入ります。<code>x_index=2</code>、<code>stamp='002'</code> なら <code>F_z_x_2.002.npy</code> と表示されます。時刻を文字列のまま使うので先頭の0が2つ残ります。</p>",
  "flux_filename(x_index, stamp) を書いてください。(4, '010') なら 'F_z_x_4.010.npy'、(12, '003') なら 'F_z_x_12.003.npy' を返してください。",
  "固定部分は F_z_x_ と . と .npy です。可変部分は {x_index}、{stamp} の順です。", {
    example: `x_index = 2
stamp = "002"
filename = f"F_z_x_{x_index}.{stamp}.npy"
print(filename)`,
    starter: "def flux_filename(x_index, stamp):\n    pass",
    solution: 'def flux_filename(x_index, stamp):\n    return f"F_z_x_{x_index}.{stamp}.npy"',
    checks: `assert flux_filename(4, "010") == "F_z_x_4.010.npy"
assert flux_filename(12, "003") == "F_z_x_12.003.npy"`
  });

kinacoLesson(kinacoFr, "fr-step-section-id", "保存したフラックス｜断面番号を照合する",
  "保存した値と今回の解析が、同じ場所を切っていると確かめる",
  "<p>先に使う知識は <a href='index.html?lesson=fundamentals-conditions'>2つの数を等号2個で比べること</a>です。断面とは、ある <code>x</code> の位置だけでデータを切ったものです。</p>",
  "<p>今回の解析が <code>x_index=2</code> を使い、保存した設定が <code>saved_index=2</code> なら <code>True</code>。保存時が <code>3</code> なら別の位置なので <code>False</code>。保存ファイルの <code>x_idx</code> が保存側の断面番号です。</p>",
  "same_section(saved_index, x_index) を書いてください。(4, 4) なら True、(3, 4) なら False を返してください。",
  "saved_index と x_index を == で比べると、結果は真偽値です。", {
    example: "x_index = 2\nsaved_index = 2\nprint(saved_index == x_index)\nprint(3 == x_index)",
    starter: "def same_section(saved_index, x_index):\n    pass",
    solution: "def same_section(saved_index, x_index):\n    return saved_index == x_index",
    checks: `assert same_section(4, 4) is True
assert same_section(3, 4) is False
assert same_section(0, 0) is True`
  });

kinacoLesson(kinacoFr, "fr-step-coordinate-shape", "保存したフラックス｜値を比べる前に配列の形を調べる",
  "同じ位置どうしを比べられるように、まず軸ごとの長さを確かめる",
  "<p>先に使う知識は <a href='index.html?lesson=kinaco-shape'>配列の <code>shape</code></a> です。ここでは座標の比べ方を決める前に、配列の形を比べます。</p>",
  "<p><code>[-4, -2, -1]</code> の形は長さ3の1軸で <code>(3,)</code>。<code>[[-4, -2, -1]]</code> の形は1行と3列で <code>(1, 3)</code>。同じ3個の数が入っていても <code>(3,) == (1, 3)</code> は <code>False</code> です。</p>",
  "same_coordinate_shape(actual, expected) を書いてください。expected は [-8., -6.] の配列です。actual が [[-8., -6.]] なら False、[-8., -5.] なら True を返してください。",
  "actual.shape と expected.shape を比べます。配列に入った座標の数値はこの段階では使いません。", {
    fixture: "import numpy as np\n",
    example: `actual = np.array([[-4., -2., -1.]])
expected = np.array([-4., -2., -1.])
print(actual.shape, expected.shape)
print(actual.shape == expected.shape)`,
    starter: "def same_coordinate_shape(actual, expected):\n    pass",
    solution: "def same_coordinate_shape(actual, expected):\n    return actual.shape == expected.shape",
    checks: `expected = np.array([-8., -6.])
assert same_coordinate_shape(np.array([[-8., -6.]]), expected) is False
assert same_coordinate_shape(np.array([-8., -5.]), expected) is True
assert same_coordinate_shape(np.array([-8.]), expected) is False`
  });

kinacoLesson(kinacoFr, "fr-step-coordinate-close", "保存したフラックス｜許せる誤差で座標を照合する",
  "対応する値がすべて、決めた許容差に収まるか調べる",
  "<p>先に使う知識は <a href='index.html?lesson=kinaco-fr-step-coordinate-shape'>配列の形の比較</a>です。ここでは同じ形の座標を受け取ります。<code>np.allclose(actual, expected, rtol=0, atol=0.001)</code> は、各位置の差の大きさがすべて <code>0.001</code> 以下なら <code>True</code> を返します。</p>",
  "<p><code>actual=[-3.0004, -1.5]</code>、<code>expected=[-3.0, -1.5]</code> なら、差の大きさは約 <code>0.0004</code> と <code>0</code> なので <code>True</code>。最初の値を <code>-3.01</code> にすると約 <code>0.01</code> の差があり <code>False</code> です。この練習では <code>rtol=0</code> で元の数の大きさに応じた許容量を0とし、<code>atol</code> の値を練習用に明示します。</p>",
  "same_heights(actual, expected) を書いてください。練習での許容差は 0.001 です。expected が [-4.0, -2.0] のとき、actual が [-4.0005, -2.0] なら True、[-4.0, -2.02] なら False を返してください。",
  "np.allclose の1番目に actual、2番目に expected、続けて rtol=0、atol=0.001 を渡します。", {
    fixture: "import numpy as np\n",
    example: `actual = [-3.0004, -1.5]
expected = [-3.0, -1.5]
print(np.allclose(actual, expected, rtol=0, atol=0.001))
print(np.allclose([-3.01, -1.5], expected, rtol=0, atol=0.001))`,
    starter: "def same_heights(actual, expected):\n    pass",
    solution: "def same_heights(actual, expected):\n    return bool(np.allclose(actual, expected, rtol=0, atol=0.001))",
    checks: `assert same_heights([-4.0005, -2.0], [-4.0, -2.0]) is True
assert same_heights([-4.0, -2.02], [-4.0, -2.0]) is False
assert same_heights([0.0, 0.0], [0.0, 0.0]) is True`
  });
