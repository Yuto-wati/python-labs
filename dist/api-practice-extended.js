const extendedApiPractices = Object.create(null);

function getExtendedApiPractice(name) {
  return extendedApiPractices[name];
}

function addPlotPractice(name, {
  purpose, inputs = [], result, task, example, exercise, setup = "", observe = "", methods = false
}) {
  const names = ["matplotlib.pyplot." + name];
  if (methods) names.push("matplotlib.axes.Axes." + name, "matplotlib.pyplot.Axes." + name);
  for (const qualified of names) {
    const receiver = qualified === names[0] ? "plt" : "ax";
    const renderSource = ([action, checks, , preparation], blank) => [
      receiver === "plt" ? "import matplotlib.pyplot as plt" : "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()",
      preparation ?? setup,
      blank ? action.match(/^\s*/)[0] + "# ここに " + receiver + "." + name + " を使う行を書きます。" : action.replaceAll("$target", receiver),
      checks?.replaceAll("$target", receiver)
    ].filter(Boolean).join("\n");
    extendedApiPractices[qualified] = {
      goal: purpose,
      intro: "Matplotlib はグラフを作るためのライブラリです。見本ではその描画用モジュールを plt という名前で使います。" +
        (receiver === "ax" ? " fig は図全体、ax はその中でデータを描く枠です。" : "") + " " +
        purpose + (observe ? " " + observe : ""),
      task: task.replaceAll("$target", receiver),
      hint: "見本で " + receiver + "." + name + " を呼んでいる行を確認し、練習で指定された値を入れてください。出力や図を確認する行は用意されています。",
      example: renderSource(example, false),
      starter: renderSource(exercise, true),
      solution: renderSource(exercise, false),
      expected: exercise[2],
      output: example[2],
      observation: observe,
      purpose,
      inputs,
      result
    };
  }
}

function teachAxisSettings(axis) {
  const label = axis === "x" ? "横軸" : "縦軸";
  const measure = axis === "x" ? "x" : "y";
  const query = "plt.gca().get_" + measure + "scale()";
  addPlotPractice(measure + "scale", {
    purpose: label + "を、同じ倍率ごとに等間隔になる対数目盛りへ切り替えます。",
    inputs: [["value", "'log' は正の値を倍率で比べる尺度です。'linear' は値の差を等間隔で表示します。"], ["base", "対数の底です。10なら1、10、100のように10倍ごとの位置が等間隔です。"]],
    result: "選んだ軸の尺度を設定します。確認用の get_" + measure + "scale() は尺度名を文字列で返します。",
    task: "グラフの" + label + "を $target." + measure + "scale() で線形目盛りに設定してください。引数は 'linear' です。見本の 'log' と比べ、1から10までの距離と10から100までの距離の関係を確かめます。",
    setup: "plt.plot([1, 10, 100], [1, 10, 100], marker='o')",
    example: ["$target." + measure + "scale('log', base=10)", "print(" + query + ")", "log"],
    exercise: ["$target." + measure + "scale('linear')", "print(" + query + ")", "linear"],
    observe: "見本の " + label + " では、1→10 と 10→100 はどちらも10倍なので、横または縦の軸に沿った距離が同じです。線形目盛りでは、距離は値の差に比例します。"
  });

  const tickName = measure + "ticks";
  addPlotPractice(tickName, {
    purpose: label + "に目盛りを置く位置と、そこに書く文字を一緒に設定します。",
    inputs: [["ticks", "数値で表した目盛りの位置の並びです。"], ["labels", "各位置に書く文字の並びです。位置と同じ個数を指定します。"]],
    result: "設定後は " + tickName + "() で位置とラベルを組にして読み返せます。",
    task: "目盛りの位置を [0, 2, 4]、ラベルを ['A', 'B', 'C'] に設定してください。位置2のところに B が出るか、図と出力を照らし合わせます。",
    setup: "plt.plot([0, 2, 4], [0, 2, 4])",
    example: ["$target." + tickName + "([0, 2, 4], ['low', 'mid', 'high'])", "positions, labels = plt." + tickName + "()\nprint(positions.tolist())\nprint([label.get_text() for label in labels])", "[0, 2, 4]\n['low', 'mid', 'high']"],
    exercise: ["$target." + tickName + "([0, 2, 4], ['A', 'B', 'C'])", "positions, labels = plt." + tickName + "()\nprint(positions.tolist())\nprint([label.get_text() for label in labels])", "[0, 2, 4]\n['A', 'B', 'C']"],
    observe: "get_text() は目盛りの文字を取り出します。位置の並びは同じでも、ラベルの引数を変えると表示する文字が変わります。"
  });
}

teachAxisSettings("x");
teachAxisSettings("y");

addPlotPractice("axis", {
  purpose: "一回の呼び出しで横軸と縦軸の下限・上限を指定します。",
  inputs: [["limits", "[横の下限, 横の上限, 縦の下限, 縦の上限] の順に、四つの数を渡します。"]],
  result: "描画に使う範囲を更新します。axis() に引数を渡さず呼ぶと、現在の四つの値を読み取れます。",
  task: "同じ折れ線を、横が0から8、縦が0から4までの範囲で表示してください。下限と上限の順に四つの数を $target.axis() に渡します。",
  setup: "plt.plot([1, 3, 5], [1, 2, 3], marker='o')",
  example: ["$target.axis([0, 6, 0, 8])", "print(tuple(float(edge) for edge in plt.axis()))", "(0.0, 6.0, 0.0, 8.0)"],
  exercise: ["$target.axis([0, 8, 0, 4])", "print(tuple(float(edge) for edge in plt.axis()))", "(0.0, 8.0, 0.0, 4.0)"],
  observe: "点の値は同じです。表示範囲を変えると、同じ線が枠のどこに表示されるかが変わります。",
  methods: true
});

addPlotPractice("axvline", {
  purpose: "指定した横軸の値に、基準位置を示す縦線を描きます。",
  inputs: [["x", "縦線を置く横軸の値です。"], ["ymin / ymax", "枠の下からどこまで線を伸ばすかを0から1で指定します。省略すると下から上までです。"]],
  result: "描いた線のオブジェクトを返します。get_xdata() で線の両端の横座標を読み取れます。",
  task: "横軸の3のところへ赤い縦線を描き、line に代入してください。縦線の両端の横座標が [3, 3] になっていることを確認します。",
  setup: "plt.plot([0, 4], [1, 3])",
  example: ["line = $target.axvline(2, color='red')", "print(list(line.get_xdata()))", "[2, 2]"],
  exercise: ["line = $target.axvline(3, color='red')", "print(list(line.get_xdata()))", "[3, 3]"],
  observe: "見本の赤い線は、青い線とは別に横軸の2の位置に描かれます。赤い線の上下の端は同じ横座標です。",
  methods: true
});

function teachPlotSpan(axis) {
  const vertical = axis === "x";
  const label = vertical ? "横軸" : "縦軸";
  const name = vertical ? "axvspan" : "axhspan";
  addPlotPractice(name, {
    purpose: label + "の二つの値の間を、半透明の帯で示します。",
    inputs: [[axis + "min / " + axis + "max", "帯の開始と終了をデータの値で指定します。"], ["alpha", "帯の不透明さです。0で透明、1で不透明です。"]],
    result: "描画枠に塗りつぶしを一つ追加します。その数は描画枠の patches 属性で確認できます。",
    task: "範囲の始まりを3、終わりを5にして帯を描きます。見本と同じく alpha=0.3 を使い、帯が" + label + "の3から5を覆うことを図で確かめます。",
    setup: "plt.plot([0, 3, 6], [0, 3, 6])",
    example: ["$target." + name + "(1, 2, alpha=0.3)", "print(len(plt.gca().patches))", "1"],
    exercise: ["$target." + name + "(3, 5, alpha=0.3)", "print(len(plt.gca().patches))", "1"],
    observe: "見本の図では" + label + "の1から2にだけ背景の帯があります。出力欄の1は追加した帯の数です。",
    methods: true
  });
}
teachPlotSpan("x");
teachPlotSpan("y");

function teachManyLines(name, label, fixed, start, stop, segment) {
  addPlotPractice(name, {
    purpose: "複数の" + label + "の線を、指定した範囲にまとめて描きます。",
    inputs: [[fixed, "各線を置く軸の位置です。"], [start + " / " + stop, "線が始まる位置と終わる位置です。一つの数なら各線で共有します。"]],
    result: "線のまとまりを返します。get_segments() で各線の始点と終点を読み取れます。",
    task: "線を置く位置 [2, 4]、始まりを1、終わりを5として描き、線のまとまりを lines に入れます。出力で、先頭の線が位置2にあり、もう一方の座標が1から5まで伸びているか確認します。",
    example: ["lines = $target." + name + "([1, 3], 0, 4)", "print(lines.get_segments()[0].tolist())", segment(1, 0, 4)],
    exercise: ["lines = $target." + name + "([2, 4], 1, 5)", "print(lines.get_segments()[0].tolist())", segment(2, 1, 5)],
    observe: "出力の内側の二つの数は、横座標、縦座標の順です。先頭の二組は最初の線の始点と終点です。",
    methods: true
  });
}
teachManyLines("hlines", "水平", "y", "xmin", "xmax", (line, start, stop) =>
  "[[" + start + ".0, " + line + ".0], [" + stop + ".0, " + line + ".0]]");
teachManyLines("vlines", "垂直", "x", "ymin", "ymax", (line, start, stop) =>
  "[[" + line + ".0, " + start + ".0], [" + line + ".0, " + stop + ".0]]");

addPlotPractice("axline", {
  purpose: "通る一点と傾きを指定し、表示範囲を横切る直線を描きます。",
  inputs: [["xy1", "通る一点の横座標と縦座標です。"], ["slope", "横に1進んだときに縦に進む量です。負なら右下がりです。"]],
  result: "グラフに直線を1本加えます。見本は、指定した点を赤い点として一緒に描いています。",
  task: "通る点を (1, 1)、傾きを -1 にします。点を通る線が右下がりになることを図で確かめてください。",
  setup: "plt.scatter([1], [1], color='red')\nplt.axis([0, 3, 0, 3])",
  example: ["$target.axline((1, 1), slope=1)", "print(len(plt.gca().lines))", "1"],
  exercise: ["$target.axline((1, 1), slope=-1)", "print(len(plt.gca().lines))", "1"],
  observe: "見本の線は(1, 1)から右に1進むと縦にも1増えます。図が描かれ、出力欄に線の本数1が出ます。",
  methods: true
});

addPlotPractice("barh", {
  purpose: "名前ごとの数値を、横向きの棒の長さとして描きます。",
  inputs: [["y", "棒ごとの位置や名前を並べた値です。"], ["width", "各棒の横の長さを、名前と同じ順に並べます。"]],
  result: "描いた棒をまとめて返します。棒の get_width() で実際の横の長さを読めます。",
  task: "Aの測定値を5、Bの測定値を2として、横向きの棒に描いてください。出力が5、2の順になり、Aの棒が長いことも確認します。",
  example: ["bars = $target.barh(['A', 'B'], [3, 6])", "print(bars[0].get_width(), bars[1].get_width())", "3 6"],
  exercise: ["bars = $target.barh(['A', 'B'], [5, 2])", "print(bars[0].get_width(), bars[1].get_width())", "5 2"],
  observe: "棒の名前は縦軸に並び、数値が大きいほど右へ長く伸びます。",
  methods: true
});

addPlotPractice("step", {
  purpose: "値が変わるところだけ縦に動かし、その間は水平な階段の線を描きます。",
  inputs: [["x", "測定した位置や時刻です。"], ["y", "その位置での値です。"], ["where", "'post' では、各時刻の値が次の時刻の直前まで続きます。"]],
  result: "線を入れたリストを返します。添字0で一番目の線を選び、get_ydata() で元の値を読めます。",
  task: "時刻0、1、2で値が順に [4, 1, 3] となる階段を where='post' で描きます。時刻0から1の直前までの高さが4か確認してください。",
  example: ["lines = $target.step([0, 1, 2], [2, 3, 1], where='post')", "print(lines[0].get_ydata().tolist())", "[2, 3, 1]"],
  exercise: ["lines = $target.step([0, 1, 2], [4, 1, 3], where='post')", "print(lines[0].get_ydata().tolist())", "[4, 1, 3]"],
  observe: "見本では高さ2の水平線を、時刻0から時刻1まで描き、時刻1で3に上がります。",
  methods: true
});

addPlotPractice("stairs", {
  purpose: "各区間の両端と、その区間の高さを指定して階段を描きます。",
  inputs: [["values", "順番に並べた区間の高さです。"], ["edges", "区間の境界です。高さより一つ多く指定します。"]],
  result: "階段を表す部品を返します。確認用コードでは、描いた高さや境界を読み返します。",
  task: "区間 [0, 1] を高さ4、区間 [1, 3] を高さ2にして階段を描きましょう。二番目の水平線が一番目より長いことを図で確認します。",
  example: ["stairs = $target.stairs([2, 5], [0, 1, 3])", "print(stairs.get_data().values.tolist())\nprint(stairs.get_data().edges.tolist())", "[2, 5]\n[0, 1, 3]"],
  exercise: ["stairs = $target.stairs([4, 2], [0, 1, 3])", "print(stairs.get_data().values.tolist())\nprint(stairs.get_data().edges.tolist())", "[4, 2]\n[0, 1, 3]"],
  observe: "見本では、0から1まで高さ2、1から3まで高さ5を描きます。区間の幅が違っても指定した境界で切り替わります。",
  methods: true
});

addPlotPractice("stem", {
  purpose: "一つ一つの位置に、基準線から値までの縦線と点を描きます。",
  inputs: [["locs", "各値を置く位置です。"], ["heads", "縦線の先端の高さです。"], ["bottom", "線を伸ばす基準の高さです。"]],
  result: "点・縦線・基準線の部品を組にして返します。",
  task: "位置0、1、2に高さ [1, 4, 2] の縦線と点を描きます。出力の値の並びを見て、位置1が一番高いことを確かめてください。",
  example: ["markers, stems, baseline = $target.stem([0, 1, 2], [3, 1, 2])", "print(markers.get_ydata().tolist())", "[3, 1, 2]"],
  exercise: ["markers, stems, baseline = $target.stem([0, 1, 2], [1, 4, 2])", "print(markers.get_ydata().tolist())", "[1, 4, 2]"],
  observe: "見本では高さ3の位置0が最も高く、基準線の0からその点まで線が伸びています。",
  methods: true
});

addPlotPractice("hist2d", {
  purpose: "二つの数で表した観測点を格子に区切り、各区画に入る点の数を色で示します。",
  inputs: [["x / y", "点の横座標と縦座標です。同じ長さで、同じ位置の二つを一組として渡します。"], ["bins", "横方向と縦方向に、各区画を区切る境界を一つずつ指定します。"]],
  result: "数えた配列、両軸の境界、色付きの図の部品を四つ組にして返します。配列の外側の順は横軸です。",
  task: "三つの点の座標を、横 [0.2, 1.2, 1.8]、縦 [0.1, 0.2, 1.5] にして描いてください。横が1以上の区画の列に、下と上に1点ずつ入ることを確かめます。",
  example: ["counts, xedges, yedges, image = $target.hist2d([0.2, 0.5, 1.5], [0.1, 0.4, 1.1], bins=[[0, 1, 2], [0, 1, 2]], cmap='Blues')", "print(counts.tolist())", "[[2.0, 0.0], [0.0, 1.0]]"],
  exercise: ["counts, xedges, yedges, image = $target.hist2d([0.2, 1.2, 1.8], [0.1, 0.2, 1.5], bins=[[0, 1, 2], [0, 1, 2]], cmap='Blues')", "print(counts.tolist())", "[[1.0, 0.0], [1.0, 1.0]]"],
  observe: "見本の左下には2点が入るので、出力の先頭は2.0で、その区画が濃く見えます。",
  methods: true
});

addPlotPractice("boxplot", {
  purpose: "値の中央や散らばりを、箱と線でまとめて表示します。",
  inputs: [["x", "箱ひげ図で集計したい値の並びです。"], ["showfliers", "基準から大きく外れた点を描くかどうかの設定です。"]],
  result: "図を構成する部品を辞書で返します。'medians' は中央値を描いた線です。",
  task: "観測値 [2, 4, 6, 8, 9] を箱ひげ図にしてください。値を小さい順に並べたとき真ん中になる6が、箱の中の線に表示されることを確認します。",
  example: ["parts = $target.boxplot([1, 3, 4, 8, 9])", "middle = parts['medians'][0]\nprint(float(middle.get_ydata()[0]))", "4.0"],
  exercise: ["parts = $target.boxplot([2, 4, 6, 8, 9])", "middle = parts['medians'][0]\nprint(float(middle.get_ydata()[0]))", "6.0"],
  observe: "中央の線を中央値と呼びます。見本の5個の値では3番目にある4が中央値です。",
  methods: true
});

addPlotPractice("pie", {
  purpose: "部分ごとの数値が全体の何割を占めるかを円の面積で表します。",
  inputs: [["x", "各部分の0以上の値です。"], ["labels", "各部分の名前です。"], ["autopct", "割合を書く書式です。'%1.0f%%' では整数に丸めて末尾に % を付けます。"]],
  result: "図形、名前の文字、割合の文字をそれぞれリストで返します。割合の文字は autopct を指定した場合に得られます。",
  task: "Aの値を1、Bの値を4にして円グラフを作ります。見本と同じ書式で割合を表示し、A の 20% が読めることを確かめましょう。",
  example: ["wedges, labels, ratios = $target.pie([3, 1], labels=['A', 'B'], autopct='%1.0f%%')", "print(labels[0].get_text(), ratios[0].get_text())", "A 75%"],
  exercise: ["wedges, labels, ratios = $target.pie([1, 4], labels=['A', 'B'], autopct='%1.0f%%')", "print(labels[0].get_text(), ratios[0].get_text())", "A 20%"],
  observe: "見本では全体の4のうち3がAなので、円の4分の3に A 75% と出ます。",
  methods: true
});

addPlotPractice("ecdf", {
  purpose: "ある値以下の観測が、全体の何割あるかを階段の線で表します。",
  inputs: [["x", "集計する観測値の並びです。"], ["complementary", "True なら上側に残る割合を表示します。"]],
  result: "割合を描いた線を返します。get_ydata() は、線が通る点の縦座標を返します。",
  task: "観測値 [1, 3, 8, 9] の累積割合を描きます。観測が4件なので、高さの増え方が0.25ずつになることを出力で確認してください。",
  example: ["line = $target.ecdf([1, 4])", "print(line.get_ydata().tolist())", "[0.0, 0.5, 1.0]"],
  exercise: ["line = $target.ecdf([1, 3, 8, 9])", "print(line.get_ydata().tolist())", "[0.0, 0.25, 0.5, 0.75, 1.0]"],
  observe: "見本には観測が2件あります。値1のところで半分の0.5、値4のところで全体の1.0に達します。",
  methods: true
});

addPlotPractice("get_cmap", {
  purpose: "どんな色をどの順に使うかを表す、カラーマップを名前で得ます。",
  inputs: [["name", "色の並びの名前です。'viridis' や 'plasma' などを指定できます。"]],
  result: "カラーマップを表すオブジェクトです。name 属性から、選ばれた色の名前が分かります。",
  task: "'plasma' のカラーマップを取得して colors に入れます。色の名前が plasma と表示され、見本と違う配色になることを確かめてください。",
  example: ["colors = $target.get_cmap('viridis')", "plt.imshow([[0, 1, 2], [0, 1, 2]], cmap=colors)\nprint(colors.name)", "viridis"],
  exercise: ["colors = $target.get_cmap('plasma')", "plt.imshow([[0, 1, 2], [0, 1, 2]], cmap=colors)\nprint(colors.name)", "plasma"],
  observe: "両方の図は同じ数値の表を描きます。取得したカラーマップが、値から色への対応だけを変えます。"
});

addPlotPractice("colormaps", {
  purpose: "現在のMatplotlibで使えるカラーマップの名前を一覧で受け取ります。",
  inputs: [],
  result: "利用できる名前の並びです。in を使うと、指定の名前が含まれているか確かめられます。",
  task: "一覧を names に入れ、名前 'plasma' がその中にあるかを表示してください。True なら、この名前を画像の色の指定に使えます。",
  example: ["names = $target.colormaps()", "print('viridis' in names)", "True"],
  exercise: ["names = $target.colormaps()", "print('plasma' in names)", "True"],
  observe: "見本は、色の並びの名前一覧に 'viridis' があるかを調べています。in に渡すのは調べたい名前と名前一覧です。"
});

addPlotPractice("set_cmap", {
  purpose: "現在の画像の色の並びを、指定したカラーマップに切り替えます。",
  inputs: [["cmap", "設定するカラーマップ名またはカラーマップを表す値です。"]],
  result: "現在の画像と、続けて描画するときの既定のカラーマップを更新します。見本の with plt.rc_context() は一時的な設定を終了時に戻すためのものです。",
  task: "'gray' を指定し、同じ数値表が白黒の濃淡で描かれるようにしてください。出力の1行目は最初の viridis、2行目は更新後の gray です。",
  setup: "with plt.rc_context():\n    image = plt.imshow([[0, 1, 2], [0, 1, 2]], cmap='viridis')\n    print(image.get_cmap().name)",
  example: ["    $target.set_cmap('plasma')", "    print(image.get_cmap().name)", "viridis\nplasma"],
  exercise: ["    $target.set_cmap('gray')", "    print(image.get_cmap().name)", "viridis\ngray"],
  observe: "get_cmap() で、描いた画像が実際に使っているカラーマップを確認できます。名前と図の配色を一緒に見てください。"
});

addPlotPractice("clim", {
  purpose: "色の両端に対応する最小値と最大値を、描画後に指定し直します。",
  inputs: [["vmin", "カラーマップの下端に対応させる数値です。"], ["vmax", "色の上端に対応させる数値です。"]],
  result: "現在の画像の設定が変わります。get_clim() で下限と上限を読み返せます。",
  task: "値を色に対応させる範囲を0から8に指定します。図の右側のカラーバーと出力の数値で、新しい範囲を確かめます。",
  setup: "image = plt.imshow([[0, 1], [2, 4]])\nplt.colorbar(image)",
  example: ["$target.clim(0, 4)", "print(tuple(float(edge) for edge in image.get_clim()))", "(0.0, 4.0)"],
  exercise: ["$target.clim(0, 8)", "print(tuple(float(edge) for edge in image.get_clim()))", "(0.0, 8.0)"],
  observe: "見本で値4は一番上の色です。範囲を0から8へ広げると、同じ4が色の範囲の真ん中に移ります。"
});

const plotLimitReadout = "print(tuple(float(edge) for edge in plt.xlim()), tuple(float(edge) for edge in plt.ylim()))";

addPlotPractice("margins", {
  purpose: "点がグラフの枠に触れないよう、データの幅に対する余白を軸ごとに設定します。",
  inputs: [["x / y", "それぞれ横と縦の余白です。0.2ならその軸のデータの幅の20%を両端に追加します。"]],
  result: "描画範囲を調整します。現在の上下限は xlim() と ylim() で読めます。",
  task: "横軸に10%、縦軸に20%の余白を指定します。元の値は両方の軸で0から10なので、横は -1から11、縦は -2から12になります。",
  setup: "plt.plot([0, 10], [0, 10], marker='o')",
  example: ["$target.margins(x=0.2, y=0.1)", plotLimitReadout, "(-2.0, 12.0) (-1.0, 11.0)"],
  exercise: ["$target.margins(x=0.1, y=0.2)", plotLimitReadout, "(-1.0, 11.0) (-2.0, 12.0)"],
  observe: "見本では横軸の幅10の20%が2なので、両端が0から -2、10から12へ広がります。",
  methods: true
});

addPlotPractice("autoscale", {
  purpose: "いったん手動で狭く指定した描画範囲を、データ全体が見えるように設定し直します。",
  inputs: [["enable", "True で自動調整を有効にします。"], ["axis", "'x' は横軸、'y' は縦軸、'both' は両方です。"], ["tight", "True でデータの両端まで描く範囲を合わせます。"]],
  result: "指定した軸の描画範囲を再計算します。xlim() と ylim() の出力で確認できます。",
  task: "縦軸だけを自動調整してください。axis='y' と tight=True を指定し、横軸は 0から1、縦軸はデータ全体の 0から8になるか確かめます。",
  setup: "plt.plot([0, 4], [0, 8], marker='o')\nplt.xlim(0, 1)\nplt.ylim(0, 1)",
  example: ["$target.autoscale(enable=True, axis='x', tight=True)", plotLimitReadout, "(0.0, 4.0) (0.0, 1.0)"],
  exercise: ["$target.autoscale(enable=True, axis='y', tight=True)", plotLimitReadout, "(0.0, 1.0) (0.0, 8.0)"],
  observe: "見本では横軸だけが0から4の範囲に戻ります。縦軸の範囲は自動調整を掛ける軸で決まります。",
  methods: true
});

for (const [name, axes, output] of [
  ["semilogx", "横軸だけ", "log linear"], ["semilogy", "縦軸だけ", "linear log"], ["loglog", "横軸と縦軸の両方", "log log"]
]) {
  addPlotPractice(name, {
    purpose: "点を線で結び、" + axes + "を倍率が等間隔の対数目盛りにします。",
    inputs: [["x / y", "各点の横・縦座標です。対数目盛りを使う軸では正の値を渡します。"], ["base", "倍率の基準です。既定の10では1、10、100の位置が等間隔になります。"]],
    result: "描画した線のリストを返します。get_xscale() と get_yscale() で現在の目盛りを読み返せます。",
    task: "横が [1, 10, 100]、縦が [1, 100, 10000] の折れ線を $target." + name + "() で描きます。「" + output + "」の表示で、どの軸が対数目盛りか確認してください。",
    example: ["$target." + name + "([1, 10, 100], [1, 10, 100], marker='o')", "print(plt.gca().get_xscale(), plt.gca().get_yscale())", output],
    exercise: ["$target." + name + "([1, 10, 100], [1, 100, 10000], marker='o')", "print(plt.gca().get_xscale(), plt.gca().get_yscale())", output],
    observe: "出力欄は横軸、縦軸の順です。log は対数目盛り、linear は数値の差が等間隔の目盛りです。",
    methods: true
  });
}

addPlotPractice("title", {
  purpose: "描画枠の上に、グラフの名前を表示します。",
  inputs: [["label", "表示したい文字列です。"], ["loc", "タイトルの位置です。'left'、'center'、'right' から選べます。"]],
  result: "タイトルを描く文字オブジェクトを返します。get_text() で、設定した文字列を確認できます。",
  task: "折れ線の中央上部に 'Water level' というタイトルを設定し、title に入れます。図と出力欄の両方で設定した文字列を確認します。",
  setup: "plt.plot([0, 1, 2], [2, 1, 3])",
  example: ["title = $target.title('Harbor depth')", "print(title.get_text())", "Harbor depth"],
  exercise: ["title = $target.title('Water level')", "print(title.get_text())", "Water level"],
  observe: "見本のタイトルは Harbor depth です。入力した文字列と、折れ線の上に出る文字列が一致します。"
});

addPlotPractice("suptitle", {
  purpose: "複数の描画枠を含む、図全体に一つのタイトルを付けます。",
  inputs: [["t", "図全体の上に表示するタイトルです。"]],
  result: "設定したタイトルを表す文字オブジェクトです。get_text() で文字を読み取れます。",
  task: "二つの描画枠をまとめた図に 'July surveys' という見出しを付け、図の一番上に一つだけ表示されることを確かめましょう。",
  setup: "fig, axes = plt.subplots(1, 2)\naxes[0].plot([0, 1], [1, 2])\naxes[1].plot([0, 1], [2, 1])",
  example: ["heading = $target.suptitle('June surveys')", "print(heading.get_text(), len(fig.axes))", "June surveys 2"],
  exercise: ["heading = $target.suptitle('July surveys')", "print(heading.get_text(), len(fig.axes))", "July surveys 2"],
  observe: "見本では、左右にある二つの枠を、June surveys という共通の見出しがまとめます。出力の2は描画枠の数です。"
});

addPlotPractice("box", {
  purpose: "描画枠の外を囲む線を表示するかどうかを切り替えます。",
  inputs: [["on", "True にすると枠線を表示し、False にすると枠線を隠します。"]],
  result: "現在の描画枠の状態を更新します。get_frame_on() は枠線を表示する設定なら True を返します。",
  task: "描画枠の枠線を表示する設定にします。見本で消した囲み線が、練習では表示され、出力が True になることを確かめます。",
  setup: "plt.plot([0, 1], [2, 4])",
  example: ["$target.box(False)", "print(plt.gca().get_frame_on())", "False"],
  exercise: ["$target.box(True)", "print(plt.gca().get_frame_on())", "True"],
  observe: "見本の線グラフは残り、その外を囲んでいた枠線が消えます。"
});

for (const [name, opposite, hasMinor] of [
  ["minorticks_on", "minorticks_off", true], ["minorticks_off", "minorticks_on", false]
]) {
  const description = hasMinor ? "小さな目盛りを表示" : "小さな目盛りを隠す";
  const output = hasMinor ? "False\nTrue" : "True\nFalse";
  const setup = "plt.plot([0, 1], [0, 1])\nplt." + opposite + "()\nprint(len(plt.gca().get_xticks(minor=True)) > 0)";
  addPlotPractice(name, {
    purpose: "主目盛りの間にある" + description + "ように設定します。",
    inputs: [],
    result: "小さな補助目盛りの表示設定を更新します。get_xticks(minor=True) はその目盛りの位置を返します。",
    task: "練習では横が0から2の図で、" + description + "設定に変更します。変更前と変更後の True・False の順を出力で確かめます。",
    setup,
    example: ["$target." + name + "()", "print(len(plt.gca().get_xticks(minor=True)) > 0)", output],
    exercise: ["$target." + name + "()", "print(len(plt.gca().get_xticks(minor=True)) > 0)", output, setup.replace("[0, 1], [0, 1]", "[0, 2], [0, 1]")],
    observe: "長さが0より大きければ、横軸に補助目盛りがあります。True は存在する、False は存在しないことを示します。",
    methods: true
  });
}

for (const [name, shared, independent, set, get] of [
  ["twinx", "横軸", "右側の縦軸", "set_ylim", "get_ylim"],
  ["twiny", "縦軸", "上側の横軸", "set_xlim", "get_xlim"]
]) {
  const readout = "print(tuple(float(edge) for edge in original." + get + "()), tuple(float(edge) for edge in twin." + get + "()))";
  addPlotPractice(name, {
    purpose: shared + "を共有し、" + independent + "には別の目盛りを使える描画枠を追加します。",
    inputs: [],
    result: "重ねて作った新しい描画枠を返します。新しい枠に設定した独立側の軸の範囲を読み返せます。",
    task: "元の枠に新しい目盛りの枠を重ね、twin に入れてください。新しく作った枠の範囲は用意した行が0から30に設定します。元の範囲が0から10、新しい範囲が0から30と表示されるか確かめます。",
    setup: "fig, original = plt.subplots()\noriginal.plot([0, 2], [0, 2])\noriginal." + set + "(0, 10)",
    example: ["twin = $target." + name + "()", "twin." + set + "(0, 20)\n" + readout, "(0.0, 10.0) (0.0, 20.0)"],
    exercise: ["twin = $target." + name + "()", "twin." + set + "(0, 30)\n" + readout, "(0.0, 10.0) (0.0, 30.0)"],
    observe: "目盛りを二つ持つ図になります。共有する" + shared + "に沿って位置を比べながら、単位の異なる値をそれぞれの目盛りで読めます。"
  });
}

addPlotPractice("bar_label", {
  purpose: "すでに描いた棒グラフの各棒に、棒の数値を文字で表示します。",
  inputs: [["container", "bar() などで作った棒のまとまりです。"], ["fmt", "数値を文字にするときの書式です。'%.0f m' は小数なしで表示し、m を付けます。"]],
  result: "各棒に追加した文字の部品をリストにして返します。",
  task: "入力の棒グラフに '%.1f m' の書式で、小数第1位まで値を表示します。最初の棒のラベルが '3.0 m' になることを確かめてください。",
  setup: "bars = plt.bar(['A', 'B'], [3, 5])",
  example: ["labels = $target.bar_label(bars, fmt='%.0f m')", "print(labels[0].get_text())", "3 m"],
  exercise: ["labels = $target.bar_label(bars, fmt='%.1f m')", "print(labels[0].get_text())", "3.0 m"],
  observe: "確認用の get_text() は、最初の棒に追加したラベルの文字を読み取ります。表示の桁数は fmt の %. の直後に置く数字で変えられます。",
  methods: true
});

addPlotPractice("fill", {
  purpose: "横座標と縦座標で指定した点を順につなぎ、囲まれた内側を塗ります。",
  inputs: [["x / y", "輪郭を作る各点の横・縦座標です。"], ["color", "塗る色です。"]],
  result: "描いた多角形を入れたリストを返します。fill へ渡した最後の点から最初の点へ戻る線により図形を閉じます。",
  task: "点 (0, 0)、(3, 0)、(1, 2) を結ぶ三角形を塗ってください。縦座標は [0, 0, 2] です。一つの塗りつぶしが追加され、頂点が図の (1, 2) にあるか確かめます。",
  example: ["polygons = $target.fill([0, 3, 1], [0, 0, 1], color='green')", "print(len(polygons))", "1"],
  exercise: ["polygons = $target.fill([0, 3, 1], [0, 0, 2], color='green')", "print(len(polygons))", "1"],
  observe: "見本では右端が (3, 0)、上端が (1, 1) の三角形が一つ見えます。",
  methods: true
});

for (const [name, axis, direction] of [["fill_between", "x", "縦方向"], ["fill_betweenx", "y", "横方向"]]) {
  addPlotPractice(name, {
    purpose: "同じ位置で比べる二つの線の間を、" + direction + "に塗りつぶします。",
    inputs: [[axis, "二つの線が座標を共有する側の位置です。"], ["線A / 線B", "各位置にある二つの線の値です。"]],
    result: "二つの線の間を塗る図の部品を追加します。",
    task: "共通の位置 [0, 1, 2]、線A [1, 1, 1]、線B [2, 4, 2] の間を塗ってください。位置1で塗りつぶしの幅が最大になります。",
    example: ["$target." + name + "([0, 1, 2], [1, 1, 1], [3, 2, 3], alpha=0.4)", "print(len(plt.gca().collections))", "1"],
    exercise: ["$target." + name + "([0, 1, 2], [1, 1, 1], [2, 4, 2], alpha=0.4)", "print(len(plt.gca().collections))", "1"],
    observe: "見本で出力する1は、塗りつぶしのまとまりの数です。図では二つの線の距離が広い位置ほど、色の付いた帯が広くなります。",
    methods: true
  });
}

addPlotPractice("violinplot", {
  purpose: "値がどの付近に多いかを、左右の幅で表します。",
  inputs: [["dataset", "分布を表示する値の並びです。"], ["showmedians", "True なら値を小さい順に並べた中央の値も線で描きます。"]],
  result: "描画部品を辞書で返します。'cmedians' は中央値の線のまとまりです。",
  task: "観測値 [1, 4, 6, 7, 10] の分布を描き、showmedians=True にしてください。中央値の線の高さが6になることを確かめます。",
  example: ["parts = $target.violinplot([1, 2, 4, 8, 9], showmedians=True)", "print(parts['cmedians'].get_segments()[0][:, 1].tolist())", "[4.0, 4.0]"],
  exercise: ["parts = $target.violinplot([1, 4, 6, 7, 10], showmedians=True)", "print(parts['cmedians'].get_segments()[0][:, 1].tolist())", "[6.0, 6.0]"],
  observe: "確認用コードは、中央値の線の両端から縦座標を読みます。両端の高さが等しいので、中央値は横向きの線です。",
  methods: true
});

addPlotPractice("stackplot", {
  purpose: "複数の値を下から順に積み上げ、時間ごとの内訳を面積で表示します。",
  inputs: [["x", "時刻などの横座標です。"], ["y1, y2, …", "時刻ごとの値の並びです。渡した順に下から積み上げます。"]],
  result: "各系列の塗りつぶしをリストで返します。",
  task: "時刻 [0, 1, 2] に対し、下の系列 [2, 2, 3]、上の系列 [1, 3, 2] を積み上げてください。出力の2が二つの塗りつぶしを意味し、時刻1で上端が5になることを図で確認します。",
  example: ["areas = $target.stackplot([0, 1, 2], [1, 2, 1], [2, 1, 3])", "print(len(areas))", "2"],
  exercise: ["areas = $target.stackplot([0, 1, 2], [2, 2, 3], [1, 3, 2])", "print(len(areas))", "2"],
  observe: "見本では時刻2で下の系列が1、上の系列が3です。積み上げ全体の上端は1 + 3の4です。",
  methods: true
});

addPlotPractice("arrow", {
  purpose: "始点と、そこから横・縦にどれだけ動くかを指定して矢印を描きます。",
  inputs: [["x / y", "矢印の始点の横・縦座標です。"], ["dx / dy", "始点からの横・縦方向の変化量です。"], ["length_includes_head", "True を指定すると、先端を含めた矢印全体の長さが移動量に対応します。"]],
  result: "矢印の図形を描画枠へ追加します。",
  task: "点 (1, 1) から、横に0、縦に2進む矢印を作りましょう。追加数が1、図は上向きで先端が (1, 3) になることを確かめます。",
  setup: "plt.axis([0, 4, 0, 4])",
  example: ["$target.arrow(1, 1, 2, 0, width=0.06, length_includes_head=True)", "print(len(plt.gca().patches))", "1"],
  exercise: ["$target.arrow(1, 1, 0, 2, width=0.06, length_includes_head=True)", "print(len(plt.gca().patches))", "1"],
  observe: "見本では、(1, 1) から右向きに1本の矢印が描かれます。幅 width は図形を見やすくするために指定しています。",
  methods: true
});

addPlotPractice("quiver", {
  purpose: "位置ごとに横方向と縦方向の成分を指定し、風や流れの向きを矢印で示します。",
  inputs: [["X / Y", "矢印を置く位置の横・縦座標です。"], ["U / V", "各矢印が表す横・縦方向の成分です。"], ["angles / scale_units / scale", "見本は 'xy'、'xy'、1 を使い、データの座標に沿って成分に対応した長さと向きを描きます。"]],
  result: "複数の矢印をまとめた部品を返します。get_offsets() で始点の座標を読み取れます。",
  task: "(1, 1) と (3, 1) に矢印を置き、左を上向き、右を右向きにします。横成分は [0, 1]、縦成分は [1, 0] です。",
  setup: "plt.axis([0, 5, 0, 5])",
  example: ["arrows = $target.quiver([1, 3], [1, 1], [1, 0], [0, 1], angles='xy', scale_units='xy', scale=1)", "print(arrows.get_offsets().tolist())", "[[1.0, 1.0], [3.0, 1.0]]"],
  exercise: ["arrows = $target.quiver([1, 3], [1, 1], [0, 1], [1, 0], angles='xy', scale_units='xy', scale=1)", "print(arrows.get_offsets().tolist())", "[[1.0, 1.0], [3.0, 1.0]]"],
  observe: "見本の左は右向き、右は上向きです。出力は二つの始点です。位置を保ったまま成分だけを変えると、矢印が同じ場所で向きを変えます。",
  methods: true
});

addPlotPractice("eventplot", {
  purpose: "事象が起きた時刻を、時刻ごとの短い線で描きます。",
  inputs: [["positions", "事象が起きた時刻の並びです。グループごとに並びを分けられます。"], ["lineoffsets", "各グループを表示する高さです。"]],
  result: "グループごとの目印をリストで返します。get_positions() は時刻の並びを返します。",
  task: "グループAの時刻 [1, 2, 5] とグループBの時刻 [2, 4] を二段に描きます。線の位置が見本から変わり、Aの時刻が1、2、5であると出力されるか確かめます。",
  example: ["events = $target.eventplot([[1, 3, 5], [2, 4]], lineoffsets=[1, 2])", "print([int(number) for number in events[0].get_positions()])", "[1, 3, 5]"],
  exercise: ["events = $target.eventplot([[1, 2, 5], [2, 4]], lineoffsets=[1, 2])", "print([int(number) for number in events[0].get_positions()])", "[1, 2, 5]"],
  observe: "見本は下段に3本、上段に2本の短い線があります。線が並ぶ横座標で、それぞれの事象がいつ起きたか分かります。",
  methods: true
});

addPlotPractice("clabel", {
  purpose: "等値線の上に、その線が表す数を文字で追加します。",
  inputs: [["CS", "contour() で作った等値線の部品です。"], ["levels", "文字を付けたい値の並びです。"], ["fmt", "数を表示するときの書式です。'%.0f' は整数部分に丸めて表示します。"]],
  result: "追加した文字を、読み取れる部品のリストで返します。",
  task: "値2を表す線だけに文字を付けてください。等値線は2本のままで、文字の出力は ['2'] になります。",
  setup: "values = [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3]]\ncurves = plt.contour(values, levels=[1, 2])",
  example: ["labels = $target.clabel(curves, levels=[1, 2], fmt='%.0f')", "print([label.get_text() for label in labels])", "['1', '2']"],
  exercise: ["labels = $target.clabel(curves, levels=[2], fmt='%.0f')", "print([label.get_text() for label in labels])", "['2']"],
  observe: "見本では、値1と値2の二つの水平な等値線に文字が付きます。ラベルを付ける値の指定は、線を描く指定と別々にできます。",
  methods: true
});

addPlotPractice("matshow", {
  purpose: "二次元の数の表を、行と列を保った色付きの図として表示します。",
  inputs: [["A", "行を順番に並べた、長方形の数の表です。"], ["cmap", "小さい値から大きい値までを色に対応させる設定です。"]],
  result: "描画した画像の部品を返します。get_array() で実際に使われた数を読み取れます。",
  task: "一行目を [4, 1, 2]、二行目を [0, 3, 7] にして表示します。右下が7となり、一番明るくなることを確認します。",
  example: ["image = $target.matshow([[1, 2, 3], [4, 5, 6]], cmap='gray')", "print(image.get_array().tolist())", "[[1, 2, 3], [4, 5, 6]]"],
  exercise: ["image = $target.matshow([[4, 1, 2], [0, 3, 7]], cmap='gray')", "print(image.get_array().tolist())", "[[4, 1, 2], [0, 3, 7]]"],
  observe: "見本の図は2行3列です。灰色の色設定では、最小値の左上が暗く、最大値の右下が明るくなります。",
  methods: true
});

addPlotPractice("pcolor", {
  purpose: "数の表に入っている値ごとに、区画を色で塗り分けます。",
  inputs: [["C", "各区画に割り当てる値を、行ごとに並べた表です。"], ["cmap", "小さい値から大きい値までの色を決める設定です。"]],
  result: "塗り分けを表す図の部品です。get_clim() で色の範囲を読み取れます。",
  task: "2行2列の値 [[0, 3], [5, 8]] を色で描きます。出力に最小値0.0、最大値8.0が出ることを確認しましょう。",
  example: ["cells = $target.pcolor([[1, 2], [3, 4]], cmap='Blues')", "print(tuple(float(edge) for edge in cells.get_clim()))", "(1.0, 4.0)"],
  exercise: ["cells = $target.pcolor([[0, 3], [5, 8]], cmap='Blues')", "print(tuple(float(edge) for edge in cells.get_clim()))", "(0.0, 8.0)"],
  observe: "見本の図には四つの区画があり、数が大きい場所ほど濃くなります。この例の列は左から、行は下から並びます。",
  methods: true
});

addPlotPractice("figtext", {
  purpose: "横軸と縦軸の目盛りから独立した、図全体の位置に文字を置きます。",
  inputs: [["x / y", "図全体の横・縦の位置です。左下が (0, 0)、右上が (1, 1) です。"], ["s", "表示する文字列です。"]],
  result: "追加した文字の部品です。get_position() と get_text() で位置と文字を読めます。",
  task: "図全体の位置 (0.7, 0.85) に 'Station B' と表示してください。出力でも同じ位置と文字が読めることを確かめます。",
  setup: "plt.plot([0, 1], [2, 4])",
  example: ["note = $target.figtext(0.1, 0.05, 'Station A')", "print(note.get_position(), note.get_text())", "(0.1, 0.05) Station A"],
  exercise: ["note = $target.figtext(0.7, 0.85, 'Station B')", "print(note.get_position(), note.get_text())", "(0.7, 0.85) Station B"],
  observe: "見本はグラフ内の数値の位置に関係なく、図の左下付近に文字を置きます。練習は同じ図の右上側に文字を置きます。"
});

addPlotPractice("axes", {
  purpose: "図全体の横幅と縦幅を1として、描画枠を好きな位置と大きさに置きます。",
  inputs: [["arg", "[左端, 下端, 幅, 高さ] の順で渡します。各値は図全体に対する割合です。"]],
  result: "新しく作った描画枠を返します。get_position().bounds で枠の位置と大きさを読み取れます。",
  task: "枠の位置・大きさを [0.4, 0.2, 0.5, 0.5] にします。見本の枠から右へ移動し、幅と高さも大きくなったことを確認しましょう。",
  example: ["ax = $target.axes([0.1, 0.2, 0.4, 0.3])", "ax.plot([0, 1], [1, 2])\nprint([round(float(value), 2) for value in ax.get_position().bounds])", "[0.1, 0.2, 0.4, 0.3]"],
  exercise: ["ax = $target.axes([0.4, 0.2, 0.5, 0.5])", "ax.plot([0, 1], [1, 2])\nprint([round(float(value), 2) for value in ax.get_position().bounds])", "[0.4, 0.2, 0.5, 0.5]"],
  observe: "見本では左端から10%、下端から20%の位置に、図全体に対して幅40%、高さ30%の枠を置きます。出力の round は表示を小数第2位までに整えます。"
});

addPlotPractice("subplot", {
  purpose: "図を行と列に分け、指定した区画をグラフの描画先にします。",
  inputs: [["nrows / ncols", "図を何行、何列に分けるかの指定です。"], ["index", "左上から1で数える区画番号です。"]],
  result: "指定位置の枠を描画先にし、その枠を返します。plt.plot() が次に描く場所もこの枠です。",
  task: "図を2行1列に分けて、2番目の下側に折れ線を描いてください。1番目の上側は空のままで、図の下側に線が出ます。",
  example: ["first = $target.subplot(2, 1, 1)", "plt.plot([0, 1], [1, 2])\nprint(len(first.lines))", "1"],
  exercise: ["first = $target.subplot(2, 1, 2)", "plt.plot([0, 1], [1, 2])\nprint(len(first.lines))", "1"],
  observe: "見本は上側に線を1本描きます。変数から lines を読むと、その枠に線が1本あることを確かめられます。"
});

addPlotPractice("subplot2grid", {
  purpose: "行と列の格子を作り、複数の区画にまたがる描画枠を置きます。",
  inputs: [["shape", "全体の行数と列数の組です。"], ["loc", "枠の左上がある行・列の組です。左上を (0, 0) と数えます。"], ["colspan", "枠の横幅を何列分にするか指定します。"]],
  result: "指定した格子の位置を占める描画枠を返します。",
  task: "2行2列の格子の下の行に、2列分を占める枠を確保します。開始を (1, 0)、colspan を2にして、折れ線が下いっぱいに描かれるかを見ます。",
  example: ["ax = $target.subplot2grid((2, 2), (0, 0), colspan=2)", "ax.plot([0, 1], [1, 2])\nprint(len(ax.lines))", "1"],
  exercise: ["ax = $target.subplot2grid((2, 2), (1, 0), colspan=2)", "ax.plot([0, 1], [1, 2])\nprint(len(ax.lines))", "1"],
  observe: "見本は左上から横2列分の枠を作ります。区画の位置は subplot() の番号指定と違い、行と列それぞれを0から数えます。"
});

addPlotPractice("subplot_mosaic", {
  purpose: "描画枠の名前を並べた表から、複数の枠をまとめて作ります。",
  inputs: [["mosaic", "各区画の名前を行ごとに並べた表です。同じ名前を隣り合う区画に書くと、一つの枠がそこをまとめて占めます。"]],
  result: "図全体の fig と、名前から枠を取り出せる辞書 axes を返します。",
  task: "上段を B と C、下段の2列分を A とする図を作ります。辞書の名前の順が B、C、A となり、Aの折れ線が図の下に出るかを確かめます。",
  example: ["fig, axes = $target.subplot_mosaic([['A', 'A'], ['B', 'C']])", "axes['A'].plot([0, 1], [1, 2])\nprint(list(axes))", "['A', 'B', 'C']"],
  exercise: ["fig, axes = $target.subplot_mosaic([['B', 'C'], ['A', 'A']])", "axes['A'].plot([0, 1], [1, 2])\nprint(list(axes))", "['B', 'C', 'A']"],
  observe: "見本では折れ線が描かれる A が上段全体を占めます。B と C はそれぞれ下段の一列分です。"
});

addPlotPractice("subplots_adjust", {
  purpose: "描画枠を置く範囲を、図全体に対する位置で調整します。",
  inputs: [["left / right", "描画枠を置く範囲の左端と右端です。図全体の横幅を1とした位置です。"]],
  result: "図の配置設定を変えます。fig.subplotpars から実際に設定された位置を読めます。",
  task: "左端を0.1、右端を0.9に広げてください。横の両端にそれぞれ10%の余白が残ることを確かめます。",
  setup: "fig, ax = plt.subplots()\nax.plot([0, 1], [1, 2])",
  example: ["$target.subplots_adjust(left=0.3, right=0.8)", "print(fig.subplotpars.left, fig.subplotpars.right)", "0.3 0.8"],
  exercise: ["$target.subplots_adjust(left=0.1, right=0.9)", "print(fig.subplotpars.left, fig.subplotpars.right)", "0.1 0.9"],
  observe: "見本では左側に30%の余白があり、描画枠は狭くなります。練習の範囲ではその枠が横に広がります。"
});

addPlotPractice("gca", {
  purpose: "直後の pyplot の描画先になっている枠を取得します。",
  inputs: [],
  result: "現在の描画枠 Axes を返します。枠を取得した後に set_title() で設定を変えられます。",
  task: "折れ線が描かれた現在の枠を current に取り出します。その枠に用意された行が 'New title' を設定し、図と出力欄に表示します。",
  setup: "plt.plot([0, 1, 2], [4, 6, 3])",
  example: ["current = $target.gca()", "current.set_title('Current axes')\nprint(current.get_title())", "Current axes"],
  exercise: ["current = $target.gca()", "current.set_title('New title')\nprint(current.get_title())", "New title"],
  observe: "見本では、先に描いた折れ線の枠を取得します。図のタイトルの変化で、どの枠が取得されたか確認できます。"
});

addPlotPractice("gcf", {
  purpose: "現在の図全体を表す Figure を取得します。",
  inputs: [],
  result: "現在の Figure です。ラベルの文字は get_label() で読めます。",
  task: "現在の図を current に取得してください。見本で使う二つの図のうち、練習では 'B' を最後に選び、取得した図の名前も B と表示することを確認します。",
  example: ["current = $target.gcf()", "print(current.get_label())", "A", "plt.figure('A')\nplt.figure('B')\nplt.figure('A')\nplt.plot([0, 1], [1, 2])"],
  exercise: ["current = $target.gcf()", "print(current.get_label())", "B", "plt.figure('A')\nplt.figure('B')\nplt.plot([0, 1], [2, 1])"],
  observe: "plt.figure('A') は名前 A の図に切り替えます。見本は二つの図を作った後、Aの方を選び直します。"
});

addPlotPractice("gci", {
  purpose: "カラーバーなどの対象になる、現在の画像や色付きの図の部品を取得します。",
  inputs: [],
  result: "選ばれている画像などの部品を返します。get_array() で画像に使われた値を確認できます。",
  task: "描画した直後の画像を image に取得してください。出力される表の右下が9で、色付きの図も同じ2行2列となることを確認します。",
  example: ["image = $target.gci()", "print(image.get_array().tolist())", "[[1, 2], [3, 4]]", "plt.imshow([[1, 2], [3, 4]])"],
  exercise: ["image = $target.gci()", "print(image.get_array().tolist())", "[[0, 2], [3, 9]]", "plt.imshow([[0, 2], [3, 9]])"],
  observe: "部品を取得して、描画に実際に使われた値を出力します。画像の色に対応する元の数を後から確認できます。"
});

addPlotPractice("sca", {
  purpose: "次に pyplot で描く枠を、すでに作成した枠の中から選び直します。",
  inputs: [["ax", "次の描画先にしたい枠です。"]],
  result: "現在の描画枠が切り替わります。次の pyplot の描画は選んだ枠に追加されます。",
  task: "右の right を描画先に指定してください。折れ線の数が左0、右1と表示され、実際に右だけに線が出ることを確かめます。",
  setup: "fig, (left, right) = plt.subplots(1, 2)",
  example: ["$target.sca(left)", "plt.plot([0, 1], [1, 2])\nprint(len(left.lines), len(right.lines))", "1 0"],
  exercise: ["$target.sca(right)", "plt.plot([0, 1], [1, 2])\nprint(len(left.lines), len(right.lines))", "0 1"],
  observe: "見本では先に左を選んだので、次に呼んだ plt.plot() は左の枠に描きます。"
});

addPlotPractice("sci", {
  purpose: "次の色の範囲指定などを、同じ枠に描画済みのどの画像へ適用するか選びます。",
  inputs: [["im", "現在の描画枠にある画像や色付きの図の部品です。"]],
  result: "選んだ画像が、次の clim() などの設定対象になります。",
  task: "右側に描いた right を設定対象に選びましょう。続く行が色の上限を12へ変えます。出力で、左の上限4.0、右の上限12.0を確認します。",
  setup: "left = plt.imshow([[0, 4]], extent=[0, 1, 0, 1])\nright = plt.imshow([[0, 8]], extent=[1, 2, 0, 1])\nplt.axis([0, 2, 0, 1])",
  example: ["$target.sci(left)", "plt.clim(0, 12)\nprint(float(left.get_clim()[1]), float(right.get_clim()[1]))", "12.0 8.0"],
  exercise: ["$target.sci(right)", "plt.clim(0, 12)\nprint(float(left.get_clim()[1]), float(right.get_clim()[1]))", "4.0 12.0"],
  observe: "見本では左を選んだので、左の色の上限だけが12になり、右の8はそのままです。"
});

addPlotPractice("delaxes", {
  purpose: "図全体から、指定した描画枠を取り除きます。",
  inputs: [["ax", "図全体から取り除く描画枠です。"]],
  result: "図に残る描画枠の数が減ります。fig.axes に残った枠が入っています。",
  task: "二つの枠のうち左を取り除いてください。枠は1個になり、残った枠は Right と表示されます。",
  setup: "fig, (left, right) = plt.subplots(1, 2)\nleft.set_title('Left')\nright.set_title('Right')\nprint(len(fig.axes))",
  example: ["$target.delaxes(right)", "print(len(fig.axes), fig.axes[0].get_title())", "2\n1 Left"],
  exercise: ["$target.delaxes(left)", "print(len(fig.axes), fig.axes[0].get_title())", "2\n1 Right"],
  observe: "見本では描画枠が2個から1個へ減ります。図を見ても右側の枠が消えたことを確認できます。"
});

addPlotPractice("cla", {
  purpose: "現在の描画枠に描いた線などを消し、描画枠を空にします。",
  inputs: [],
  result: "現在の描画枠が初期状態に戻り、ほかの枠に描いたものは残ります。",
  task: "左右の二つの枠で、左の内容だけを消します。用意した plt.sca(left) が現在の枠を左に切り替えています。線の数が左0、右1と表示されるか確認してください。",
  example: ["$target.cla()", "print(len(left.lines), len(right.lines))", "1 0", "fig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [1, 2])\nright.plot([0, 1], [2, 1])\nplt.sca(right)"],
  exercise: ["$target.cla()", "print(len(left.lines), len(right.lines))", "0 1", "fig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [1, 2])\nright.plot([0, 1], [2, 1])\nplt.sca(left)"],
  observe: "見本は右を現在の枠にしています。右だけが空になり、図全体の枠の数は二つです。"
});

addPlotPractice("clf", {
  purpose: "現在の図にあるすべての描画枠を取り除き、白紙の図にします。",
  inputs: [],
  result: "図自体は現在の図として残り、fig.axes の枠の数が0になります。",
  task: "二つの描画枠がある図を白紙にしてください。出力の2、0は、それぞれ前と後の枠の数です。",
  example: ["$target.clf()", "print(len(fig.axes))", "1\n0", "fig, ax = plt.subplots()\nax.plot([0, 1], [1, 2])\nprint(len(fig.axes))"],
  exercise: ["$target.clf()", "print(len(fig.axes))", "2\n0", "fig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [1, 2])\nright.plot([0, 1], [2, 1])\nprint(len(fig.axes))"],
  observe: "見本は1個の描画枠を作ってから白紙にします。出力の枠の数が1から0に変わります。"
});

addPlotPractice("get_fignums", {
  purpose: "現在開いている図の番号を一覧で取得します。",
  inputs: [],
  result: "開いている図の番号を小さい順に並べたリストです。",
  task: "図3と図9が開いている状態で、図の番号を nums に取り出してください。[3, 9] と表示されるか確かめます。",
  example: ["nums = $target.get_fignums()", "print(nums)", "[2, 5]", "plt.figure(5)\nplt.figure(2)"],
  exercise: ["nums = $target.get_fignums()", "print(nums)", "[3, 9]", "plt.figure(9)\nplt.figure(3)"],
  observe: "見本は5、2の順に図を開きます。一覧は番号順の [2, 5] です。"
});

addPlotPractice("get_figlabels", {
  purpose: "開いている図に付けたラベルの一覧を確認します。",
  inputs: [],
  result: "図のラベルを文字列のリストで返します。",
  task: "'Coast' と 'River' の図が開いています。図のラベルを labels に取得して表示しましょう。",
  example: ["labels = $target.get_figlabels()", "print(labels)", "['A', 'B']", "plt.figure('A')\nplt.figure('B')"],
  exercise: ["labels = $target.get_figlabels()", "print(labels)", "['Coast', 'River']", "plt.figure('Coast')\nplt.figure('River')"],
  observe: "plt.figure() に文字列を渡すと、図に名前を付けられます。見本では A と B の図を開いた後に一覧を確認します。"
});

addPlotPractice("fignum_exists", {
  purpose: "指定した番号や名前の図が開いているかを確認します。",
  inputs: [["num", "調べたい図の番号、または図に付けた名前です。"]],
  result: "その図が開いていれば True、開いていなければ False です。",
  task: "練習のコードは図7を開き、図3を開いていません。存在確認を2回呼び出し、図3、図7の順で表示しましょう。",
  example: ["print($target.fignum_exists(3), $target.fignum_exists(7))", "", "True False", "plt.figure(3)"],
  exercise: ["print($target.fignum_exists(3), $target.fignum_exists(7))", "", "False True", "plt.figure(7)"],
  observe: "plt.figure(3) は図3を開きます。存在確認は、どの図が開いているかを真偽値で確認します。"
});
