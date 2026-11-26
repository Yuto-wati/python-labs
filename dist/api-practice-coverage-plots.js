const coveragePlotPractices = Object.create(null);

function addCoveragePlot(name, purpose, target, [preparation, exampleAction, practiceAction, observe, output, expected], options = {}) {
  const {library = "import matplotlib.pyplot as plt", explanation = "", inputs, examplePreparation = preparation} = options;
  const render = (action, setup = preparation) => [library, setup, action, observe].filter(Boolean).join("\n");
  const label = name.split(".").at(-1);
  const marker = name === "pyplot" ? /^import matplotlib\.pyplot\b/ : new RegExp("\\." + label + "\\b");
  const practiceLines = practiceAction.split("\n");
  const taskLine = practiceLines.findIndex(line => marker.test(line));
  let unfinished = "...  # 書く場所";
  if (taskLine >= 0) {
    const line = practiceLines[taskLine];
    const indent = line.match(/^\s*/)[0];
    const assignment = line.match(/^\s*([\w, ]+?)\s*=/)?.[1];
    const prompt = line.trimStart().startsWith("with ") ? "with ...:"
      : assignment ? assignment + " = ..." : "...";
    practiceLines[taskLine] = indent + prompt + "  # 書く場所";
    unfinished = practiceLines.join("\n");
  }
  coveragePlotPractices["matplotlib." + name] = {
    goal: purpose,
    purpose,
    intro: explanation,
    inputs,
    result: "出力欄に表示する確認の値は " + expected.replaceAll("\n", "、") + " です。",
    task: target + " 練習用コードの「書く場所」を埋め、指定した結果を表示してください。",
    hint: "見本の " + label + " を使う行と、練習で指定した値を照らし合わせてください。表示する行は用意されています。",
    output,
    expected,
    example: render(exampleAction, examplePreparation),
    starter: render(unfinished),
    solution: render(practiceAction)
  };
}

addCoveragePlot("pyplot", "pyplotを読み込み、描画用の名前を使う。",
  "import matplotlib.pyplot as charts と書いて、用意した charts.plot を動かします。",
  ["values = [3, 6]", "import matplotlib.pyplot as charts", "import matplotlib.pyplot as charts",
    "line, = charts.plot([0, 1], values)\nprint(list(map(int, line.get_ydata())))", "[2, 4]", "[3, 6]"],
  {library: "", examplePreparation: "values = [2, 4]", explanation: "pyplot はグラフを作る処理をまとめたモジュールです。as charts を付けると、それ以降に charts と書けば pyplot を指します。"});

for (const [name, method, display, input, output] of [
  ["acorr", "自己相関", "plt.acorr(first, normed=False, maxlags=1)", "first", "[-1, 0, 1]"],
  ["xcorr", "相互相関", "plt.xcorr(first, second, normed=False, maxlags=1)", "first と second", "[-1, 0, 1]"]
]) {
  const practice = display.replace("maxlags=1", "maxlags=2");
  addCoveragePlot("pyplot." + name, method + "を計算し、いつのずれを比べたかを読む。",
    input + " を " + name + " に渡します。maxlags は2、normed は False にし、マイナス2から2までのずれを比べます。",
    ["first = [1, 2, 0, -1, 2, 0]\nsecond = [0, 1, 2, 0, -1, 2]", "lags, values, marks, baseline = " + display,
      "lags, values, marks, baseline = " + practice, "print(lags.tolist())", output, "[-2, -1, 0, 1, 2]"],
    {explanation: "ずれは、値の並びを何個分横にずらすかを表します。0なら同じ位置の値を比べます。maxlags=2 なら、負の2から正の2までの5通りを扱います。"});
}

for (const [name, quantity] of [
  ["angle_spectrum", "ずれの角度"], ["phase_spectrum", "連続するように調整したずれの角度"],
  ["magnitude_spectrum", "振動の強さ"]
]) {
  addCoveragePlot("pyplot." + name, "データに含まれる振動を周波数ごとに分け、" + quantity + "を求める。",
    "6個の観測値 sample を渡し、Fs=12 を指定してください。戻り値の2番目に入る周波数の並びを frequencies に入れます。",
    ["sample = [0, 1, 0, -1, 0, 1]", "values, frequencies, line = plt." + name + "(sample, Fs=6)",
      "values, frequencies, line = plt." + name + "(sample, Fs=12)", "print(frequencies.tolist())",
      "[0.0, 1.0, 2.0, 3.0]", "[0.0, 2.0, 4.0, 6.0]"],
    {explanation: "周波数は1秒の間に何回繰り返す振動かを表します。ここでは6個の値があり、Fs は1秒に記録した個数です。Fs が12なら周波数を12 ÷ 6 = 2ずつに分けます。"});
}

for (const [name, description, args] of [
  ["cohere", "2つの時系列の振動のつながりの強さ", "sample, other"],
  ["csd", "2つの時系列に共通する振動のための密度", "sample, other"],
  ["psd", "1つの時系列に含まれる強さの密度", "sample"]
]) {
  addCoveragePlot("pyplot." + name, description + "を周波数ごとに求める。",
    args + " を " + name + " に渡し、NFFT=8、Fs=16 に設定します。得られる周波数は frequencies に入れます。",
    ["sample = [1, 2, 2, 4, 3, 1, 4, 2] * 3\nother = [4, 3, 2, 2, 3, 1, 3, 4] * 3",
      "values, frequencies = plt." + name + "(" + args + ", NFFT=8, Fs=8)",
      "values, frequencies = plt." + name + "(" + args + ", NFFT=8, Fs=16)",
      "print(frequencies.tolist())", "[0.0, 1.0, 2.0, 3.0, 4.0]", "[0.0, 2.0, 4.0, 6.0, 8.0]"],
    {explanation: "この練習では時系列を8個ずつのかたまりに分け、振動の種類を調べます。Fs=16 は1秒分に16個のデータがあるという指定です。結果は 16 ÷ 8 = 2 Hz 刻みの周波数で並びます。"});
}

addCoveragePlot("pyplot.specgram", "観測値を時間ごとに区切り、各区間の振動の強さを画像にする。",
  "sample を plt.specgram に渡し、NFFT=4、Fs=4、noverlap=0 を指定します。戻り値の最初を powers に入れます。",
  ["sample = [1, 3, 2, 6, 2, 8, 4, 7, 1, 2, 5, 3, 2, 6, 2, 1]",
    "powers, frequencies, times, image = plt.specgram(sample, NFFT=8, Fs=4, noverlap=0)",
    "powers, frequencies, times, image = plt.specgram(sample, NFFT=4, Fs=4, noverlap=0)",
    "print(powers.shape)", "(5, 2)", "(3, 4)"],
  {explanation: "noverlap=0 なら区間は重なりません。練習では16個を4個ずつ区切って4列にし、各区間には0 Hz・1 Hz・2 Hzの結果を1行ずつ置きます。"});

addCoveragePlot("pyplot.barbs", "風の位置に、向きや速さを羽根で表した矢印を置く。",
  "x=[1, 3, 5]、y=[2, 2, 2]、u=[5, 10, 15]、v=[0, 0, 0] を順に渡し、戻り値を gusts に入れます。",
  ["", "gusts = plt.barbs([0, 2], [1, 1], [5, 10], [0, 0])",
    "gusts = plt.barbs([1, 3, 5], [2, 2, 2], [5, 10, 15], [0, 0, 0])",
    "print(gusts.get_offsets().astype(float).tolist())", "[[0.0, 1.0], [2.0, 1.0]]", "[[1.0, 2.0], [3.0, 2.0], [5.0, 2.0]]"],
  {explanation: "先頭の2つの引数は矢印を置く横と縦の位置です。例題の1本目は座標 (0, 1) です。3番目と4番目の値は、その位置で東西と南北に向かう風の成分です。"});

addCoveragePlot("pyplot.broken_barh", "同じ高さに、開始位置と幅を指定した横棒を並べる。",
  "横の区間 (2, 2)、(7, 1)、(10, 3) と、縦の区間 (1, 2) を指定し、横棒のまとまりを bars に入れます。",
  ["", "bars = plt.broken_barh([(1, 2), (5, 3)], (1, 2))",
    "bars = plt.broken_barh([(2, 2), (7, 1), (10, 3)], (1, 2))",
    "print(len(bars.get_paths()))", "2", "3"],
  {explanation: "(2, 2) は横の2から幅2だけ、つまり4までを塗ります。(1, 2) は下の端が1で、高さが2という指定です。"});

addCoveragePlot("pyplot.figimage", "小さな画像データを図全体の指定位置へ置く。",
  "pixel を図全体の右へ10、上へ20ずらして置き、戻り値を image に入れます。",
  ["pixel = [[0, 1], [1, 0]]\nplt.figure()", "image = plt.figimage(pixel, xo=3, yo=5)",
    "image = plt.figimage(pixel, xo=10, yo=20)", "print(image.ox, image.oy)", "3 5", "10 20"],
  {explanation: "xo と yo は描画枠の目盛り座標ではなく図の左下からの画素単位のずれです。"});

addCoveragePlot("pyplot.figlegend", "図全体に所属する凡例に、表示する文字を指定する。",
  "line を指す凡例の文字を 'before' から 'after' に変更し、戻り値を legend に入れます。",
  ["line, = plt.plot([0, 1], [1, 3])", "legend = plt.figlegend([line], ['before'])",
    "legend = plt.figlegend([line], ['after'])", "print(legend.get_texts()[0].get_text())", "before", "after"],
  {explanation: "凡例は線の見本と名前を合わせた表示です。先頭のリストに線を、次のリストに同じ順序で名前を入れます。"});

addCoveragePlot("pyplot.findobj", "図の中から指定した種類の描画部品を探す。",
  "fig の中に含まれる Line2D を取り出し、戻り値を artists に入れます。",
  ["from matplotlib.axes import Axes\nfrom matplotlib.lines import Line2D\nfig, ax = plt.subplots()\nax.plot([0, 1], [2, 4])",
    "artists = plt.findobj(fig, match=Axes)", "artists = plt.findobj(fig, match=Line2D)",
    "print(isinstance(artists[0], Axes), isinstance(artists[0], Line2D))", "True False", "False True"],
  {explanation: "match=Axes なら、図にはまっている描画枠を探します。match=Line2D なら、線を表す部品を探します。"});

for (const name of ["get", "getp"]) {
  addCoveragePlot("pyplot." + name, "グラフの線から、名前を指定して設定値を読む。",
    "line の 'color' を " + name + " で読み、setting に入れます。",
    ["line, = plt.plot([0, 1], [0, 2], color='green', linewidth=4)",
      "setting = plt." + name + "(line, 'linewidth')", "setting = plt." + name + "(line, 'color')",
      "print(setting)", "4.0", "green"],
    {explanation: "この線を作るとき、色には green、幅には4を設定しました。2番目の引数に設定名を文字列で渡すと、その値だけを読み取れます。"});
}

addCoveragePlot("pyplot.setp", "すでに描いた複数の線に同じ設定を与える。",
  "lines のすべての線の色を plt.setp で 'orange' に設定します。",
  ["lines = plt.plot([0, 1], [1, 2], [0, 1], [2, 4])", "plt.setp(lines, color='blue')",
    "plt.setp(lines, color='orange')", "print([line.get_color() for line in lines])", "['blue', 'blue']", "['orange', 'orange']"],
  {explanation: "最初の引数に線をまとめて渡すので、次に指定した color が1本目と2本目にどちらにも入ります。"});

addCoveragePlot("pyplot.hexbin", "点を六角形の升目に分け、その升目に含まれる点の個数を求める。",
  "練習では (1, 1) に点を3つ、(4, 4) に点を1つ渡します。gridsize=5 と mincnt=1 の指定を使い、戻り値を cells に入れます。",
  ["", "cells = plt.hexbin([1, 1, 4], [1, 1, 4], gridsize=5, mincnt=1)",
    "cells = plt.hexbin([1, 1, 1, 4], [1, 1, 1, 4], gridsize=5, mincnt=1)",
    "print(sorted(cells.get_array().tolist()))", "[1.0, 2.0]", "[1.0, 3.0]"],
  {explanation: "同じ座標の点は同じ升目に入り、離れた (4, 4) は別の升目に入ります。mincnt=1 は点がない升目を取り除く指定です。"});

const coveragePlotImageSetup = "from io import BytesIO\nimport numpy as np\nbuffer = BytesIO()";
addCoveragePlot("pyplot.imsave", "数を並べた表からPNG画像を保存する。",
  "画素の配列 pixels を buffer へ保存します。format='png'、cmap='gray' と指定してください。",
  [coveragePlotImageSetup + "\npixels = np.array([[0, 1], [1, 0]])",
    "plt.imsave(buffer, pixels, format='png', cmap='viridis')", "plt.imsave(buffer, pixels, format='png', cmap='gray')",
    "buffer.seek(0)\nimage = plt.imread(buffer, format='png')\nprint(image.shape)\nprint(bool(image[0, 0, 0] == image[0, 0, 1] == image[0, 0, 2]))",
    "(2, 2, 4)\nFalse", "(2, 2, 4)\nTrue"],
  {explanation: "buffer はファイルと同じ使い方ができるメモリ上の入れ物です。gray を指定すると赤・緑・青の量が各画素で等しくなり、灰色の濃さで値を表します。"});

addCoveragePlot("pyplot.imread", "PNG画像から、画素ごとの数が入った配列を読み込む。",
  "3行2列のPNGを buffer から plt.imread で読み、image に保存します。",
  [coveragePlotImageSetup + "\npixels = np.array([[0, 1], [1, 0], [0, 1]])\nplt.imsave(buffer, pixels, format='png', cmap='gray')\nbuffer.seek(0)",
    "image = plt.imread(buffer, format='png')", "image = plt.imread(buffer, format='png')",
    "print(image.shape)\nprint(float(image[0, 1, 0]))", "(2, 2, 4)\n1.0", "(3, 2, 4)\n1.0"],
  {examplePreparation: coveragePlotImageSetup + "\npixels = np.array([[0, 1], [1, 0]])\nplt.imsave(buffer, pixels, format='png', cmap='gray')\nbuffer.seek(0)",
    explanation: "shape の順は行、列、色の成分数です。4成分は赤・緑・青・透明度の順です。"});

addCoveragePlot("pyplot.polar", "点を、角度と中心からの距離で指定して描く。",
  "角度を [0.0, 1.0]、中心からの距離を [2, 4] に指定し、描いた唯一の線を line に入れます。",
  ["", "line, = plt.polar([0.0, 1.0], [1, 3])", "line, = plt.polar([0.0, 1.0], [2, 4])",
    "print(plt.gca().name)\nprint(list(map(int, line.get_ydata())))", "polar\n[1, 3]", "polar\n[2, 4]"],
  {explanation: "ここで角度を表す数字の単位はラジアンです。2番目の点には角度1.0と中心からの距離4が対応します。"});

for (const [name, description, coordinates, setup] of [
  ["rgrids", "中心からの距離", "[1, 3]", ""], ["thetagrids", "中心まわりの角度（度）", "[0, 90]", ""]
]) {
  addCoveragePlot("pyplot." + name, "極座標の目盛りの" + description + "と文字を設定する。",
    "位置を " + coordinates + "、書く文字を ['one', 'two'] にします。戻り値の2番目を texts に入れます。",
    ["plt.subplot(projection='polar')" + setup, "lines, texts = plt." + name + "(" + coordinates + ", ['A', 'B'])",
      "lines, texts = plt." + name + "(" + coordinates + ", ['one', 'two'])",
      "print([text.get_text() for text in texts])", "['A', 'B']", "['one', 'two']"],
    {explanation: "最初の並びは目盛りを置く位置です。次の並びは、最初の位置に書く文字、2番目の位置に書く文字の順です。"});
}

addCoveragePlot("pyplot.quiverkey", "矢印の長さがどの速さを示すか、見本の矢印と文字で示す。",
  "既に描いた vectors を渡し、枠内の (0.8, 0.9) に長さ2、文字 '2 m/s' の見本を置きます。",
  ["vectors = plt.quiver([0, 1], [0, 1], [1, 2], [0, 0])",
    "key = plt.quiverkey(vectors, 0.8, 0.9, 1, '1 m/s')",
    "key = plt.quiverkey(vectors, 0.8, 0.9, 2, '2 m/s')", "print(key.text.get_text())", "1 m/s", "2 m/s"],
  {explanation: "0.8 と 0.9 は既定では描画枠内の相対位置です。長さは元の矢印と同じ数の尺度で指定します。"});

addCoveragePlot("pyplot.spy", "数の表の中から、指定した大きさを超える位置を図に出す。",
  "table_data を渡し、precision=2、marker='o' にして、残った点を marks に入れます。",
  ["table_data = [[0, 1, 3], [2, 0, 0]]", "marks = plt.spy(table_data, precision=0, marker='o')",
    "marks = plt.spy(table_data, precision=2, marker='o')", "print(len(marks.get_xdata()))", "3", "1"],
  {explanation: "判定には値の絶対値を使います。2より大きいのは3だけです。2と等しい位置は選ばれません。"});

addCoveragePlot("pyplot.streamplot", "格子に記録された流れの向きから、流れに沿った線を描く。",
  "座標 x と y に、横の成分 faster、縦の成分 still を渡します。start_points は [[1.0, 1.0]] のまま使い、戻り値を stream に入れます。",
  ["import numpy as np\nx = [0, 1, 2]\ny = [0, 1, 2]\nright = np.ones((3, 3))\nfaster = right * 2\nstill = np.zeros((3, 3))",
    "stream = plt.streamplot(x, y, still, right, start_points=[[1.0, 1.0]])",
    "stream = plt.streamplot(x, y, faster, still, start_points=[[1.0, 1.0]])",
    "segments = stream.lines.get_segments()\nprint(bool(segments))\nprint(all(point[1] == 1.0 for segment in segments for point in segment))",
    "True\nFalse", "True\nTrue"],
  {explanation: "縦の成分が0なら、線の縦座標は変わりません。ここでは縦座標1.0の位置から線を作るので、各線分の両端が1.0の高さになります。"});

addCoveragePlot("pyplot.table", "図の中に、行と列を持つ表を置く。",
  "cellText に [['A', 3], ['B', 5]] を指定して表を作り、表を sheet に入れます。",
  ["", "sheet = plt.table(cellText=[['A', 1], ['B', 2]], loc='center')",
    "sheet = plt.table(cellText=[['A', 3], ['B', 5]], loc='center')",
    "print(sheet[1, 1].get_text().get_text())", "2", "5"],
  {explanation: "行や列は0から数えます。sheet[1, 1] は2行目の2列目のセルです。セルの文字の表示内容を順に取得します。"});

const coveragePlotTriangle = "x = [0, 1, 0]\ny = [0, 0, 1]\nz = [1, 3, 3]";
for (const [name, description, keyword, exampleArg, practiceArg, output, expected] of [
  ["tricontour", "線で表す", "levels", "[1.5, 2.5]", "[2.0]", "[1.5, 2.5]", "[2.0]"],
  ["tricontourf", "区間を色で塗る", "levels", "[1.0, 2.0, 3.0]", "[1.0, 1.5, 3.0]", "[1.0, 2.0, 3.0]", "[1.0, 1.5, 3.0]"]
]) {
  addCoveragePlot("pyplot." + name, "三角形でつないだ測定点の間の値を補い、しきい値の境目を" + description + "。",
    "座標 x、y と点の値 z を渡し、" + keyword + "=" + practiceArg + " に設定します。戻り値を contours に入れます。",
    [coveragePlotTriangle, "contours = plt." + name + "(x, y, z, " + keyword + "=" + exampleArg + ")",
      "contours = plt." + name + "(x, y, z, " + keyword + "=" + practiceArg + ")",
      "print(contours.levels.tolist())", output, expected],
    {explanation: "3点は (0, 0)、(1, 0)、(0, 1) にあります。z の1つ目は (0, 0) の値1、2つ目と3つ目はそれぞれ3です。levels はどの値で線や色を区切るかの指定です。"});
}

addCoveragePlot("pyplot.tripcolor", "三角形に値を与え、値に対応する色で区画を塗る。",
  "三角形1枚に値6.0を割り当てます。x と y を渡し、facecolors=[6.0] と指定した結果を painted に入れます。",
  [coveragePlotTriangle, "painted = plt.tripcolor(x, y, facecolors=[3.0])",
    "painted = plt.tripcolor(x, y, facecolors=[6.0])", "print(painted.get_array().tolist())", "[3.0]", "[6.0]"],
  {explanation: "facecolors で指定する数は、色そのものではなく各三角形に割り当てたい値です。この図では三角形が1枚なので数も1個です。"});

addCoveragePlot("pyplot.triplot", "測定点どうしを結んだ三角形の辺を描く。",
  "x と y を渡し、丸い印と実線を表す 'o-' を指定します。戻り値の並びを parts に入れます。",
  [coveragePlotTriangle, "parts = plt.triplot(x, y, 's-')",
    "parts = plt.triplot(x, y, 'o-')", "print(parts[1].get_marker())", "s", "o"],
  {explanation: "戻り値は二つの線部品をまとめたものです。parts[1] には頂点の印が入り、's' は四角、'o' は丸です。"});

addCoveragePlot("pyplot.color_sequences", "Matplotlibに登録された色の並びを名前で取り出す。",
  "plt.color_sequences から 'tab20' をキーにして20色の並びを選び、colors に入れます。",
  ["", "colors = plt.color_sequences['tab10']", "colors = plt.color_sequences['tab20']",
    "print(len(colors))\nprint(colors[0][:1])", "10\n(0.12156862745098039,)", "20\n(0.12156862745098039,)"],
  {explanation: "これらは別々の項目に色を割り振る用途の並びです。tab10 は10色、tab20 は20色です。先頭の色を赤・緑・青の数で読み取れます。"});

const coveragePlotDrawSetup = "fig, ax = plt.subplots()\nax.plot([0, 1], [1, 3])\nevents = []\ndef record(event):\n    events.append(event.name)";
for (const [name, purpose, setup, example, action, output, expected] of [
  ["connect", "図に描画完了時の処理を登録する。",
    coveragePlotDrawSetup, "plt.connect('button_press_event', record)", "plt.connect('draw_event', record)", "[]", "['draw_event']"],
  ["disconnect", "登録番号でイベントの処理を外す。",
    coveragePlotDrawSetup + "\nconnection = plt.connect('draw_event', record)\nclick_connection = plt.connect('button_press_event', record)",
    "plt.disconnect(click_connection)", "plt.disconnect(connection)", "['draw_event']", "[]"]
]) {
  addCoveragePlot("pyplot." + name, purpose,
    name === "connect" ? "この図に draw_event と関数 record を登録します。" : "変数 connection にある番号を渡し、描画完了時の登録を外します。",
    [setup, example, action, "fig.canvas.draw()\nprint(events)", output, expected],
    {explanation: "record は描画が終わったことを受け取ると、イベント名をリストに追加します。表示の前に canvas.draw() で描画を発生させます。"});
}

addCoveragePlot("pyplot.draw", "すでにある図を描き直し、描画完了の通知を発生させる。",
  "線の色を 'orange' にした後で plt.draw() を呼びます。",
  [coveragePlotDrawSetup + "\nplt.connect('draw_event', record)\nline = ax.lines[0]",
    "line.set_color('green')\nplt.draw()", "line.set_color('orange')\nplt.draw()",
    "print(line.get_color(), events)", "green ['draw_event']", "orange ['draw_event']"],
  {explanation: "図の作成や色の変更と、描画の実行は別の操作です。Aggで plt.draw() を呼ぶと、図を画像として描いて draw_event が1回届きます。"});

addCoveragePlot("pyplot.draw_if_interactive", "対話型の描画でだけ図を描き直す操作を、画像作成用の環境で確かめる。",
  "対話モードをオフにした状態で plt.draw_if_interactive() を呼び、戻り値を rendered に入れます。",
  [coveragePlotDrawSetup + "\nplt.connect('draw_event', record)",
    "with plt.ion():\n    rendered = plt.draw_if_interactive()", "with plt.ioff():\n    rendered = plt.draw_if_interactive()",
    "print(rendered, events)", "None []", "None []"],
  {explanation: "この環境で画像を作る仕組みは、描画を即座に画面へ出す対話型の裏側を持ちません。この呼び出しは値を返さず、draw_event も追加されません。"});

addCoveragePlot("pyplot.get_current_fig_manager", "いちばん最近選んだ図を管理する値を取り出す。",
  "番号5の図を選び、plt.get_current_fig_manager() の結果を manager に入れます。",
  ["plt.figure(2)\nplt.figure(5)", "plt.figure(2)\nmanager = plt.get_current_fig_manager()",
    "plt.figure(5)\nmanager = plt.get_current_fig_manager()", "print(manager.num, manager.canvas.figure.number)",
    "2 2", "5 5"],
  {explanation: "figure(番号) は既に存在する図ならその図を選びます。管理する値の num と、そこから参照している図の番号が同じです。"});

addCoveragePlot("pyplot.new_figure_manager", "番号と大きさを指定して図を管理する値を組み立てる。",
  "番号8、figsize=(4, 2) を指定し、戻り値を manager に入れます。",
  ["", "manager = plt.new_figure_manager(3, figsize=(2, 3))",
    "manager = plt.new_figure_manager(8, figsize=(4, 2))",
    "print(manager.num, manager.canvas.figure.get_size_inches().tolist())",
    "3 [2.0, 3.0]", "8 [4.0, 2.0]"],
  {explanation: "これは図の裏側を操作するための関数です。figsize は幅と高さをインチで指定し、ここでは返ってきた管理用の値から図の大きさを読みます。"});

for (const [name, choice, opposite] of [["ion", "オン", "ioff"], ["ioff", "オフ", "ion"]]) {
  const on = name === "ion";
  const change = "with initial_setting():\n    with plt." + name + "():\n        inside = plt.isinteractive()\n    after = plt.isinteractive()";
  addCoveragePlot("pyplot." + name, "図を変更したときの自動表示の設定を" + choice + "にする。",
    "plt." + name + "() の結果を内側の with で使い、その範囲の中だけ対話モードを" + choice + "にしてください。",
    ["initial_setting = plt." + opposite, change, change, "print(inside, after)",
      on ? "True True" : "False False", on ? "True False" : "False True"],
    {examplePreparation: "initial_setting = plt." + name,
      explanation: "isinteractive() は現在の対話モードの真偽値を返します。最初の表示は内側の with の中の状態で、2番目は元に戻った状態です。ブラウザの画像表示はPython Lab側で行われます。"});
}

addCoveragePlot("pyplot.isinteractive", "現在の対話モードがオンか、真偽値で確認する。",
  "オフに設定された with の中で plt.isinteractive() を呼び、state に結果を入れます。",
  ["with plt.ioff():\n    pass", "with plt.ion():\n    state = plt.isinteractive()",
    "with plt.ioff():\n    state = plt.isinteractive()", "print(state)", "True", "False"],
  {explanation: "isinteractive() 自体は設定を変えません。周りで ion() を使うと True、ioff() を使うと False を返します。"});

addCoveragePlot("pyplot.locator_params", "横軸に置く目盛りを何区間に分けるか指定する。",
  "既存の描画枠の横軸に plt.locator_params(axis='x', nbins=2) を適用します。",
  ["plt.plot([0, 10], [0, 4])\nplt.xlim(0, 10)", "plt.locator_params(axis='x', nbins=5)",
    "plt.locator_params(axis='x', nbins=2)", "print(plt.xticks()[0].tolist())",
    "[0.0, 2.0, 4.0, 6.0, 8.0, 10.0]", "[0.0, 5.0, 10.0]"],
  {explanation: "nbins は目安となる区間の上限です。この横軸は長さ10で、例題の5区間では2刻み、練習の2区間では5刻みになります。区間2つを作るには端を含めて目盛りが3個必要です。"});

addCoveragePlot("pyplot.tick_params", "目盛りの線の見た目を変更する。",
  "横軸の目盛りの長さを9、幅を2にします。指定には length、width を使います。",
  ["fig, ax = plt.subplots()\nax.plot([0, 1], [2, 4])", "plt.tick_params(axis='x', length=4, width=3)",
    "plt.tick_params(axis='x', length=9, width=2)",
    "tick = ax.xaxis.get_ticklines()[0]\nprint(tick.get_markersize(), tick.get_markeredgewidth())",
    "4.0 3", "9.0 2"],
  {explanation: "length と width は数値の座標ではなく線の長さと太さです。get_ticklines() から最初の目盛り線を取り出して設定を読み返します。"});

addCoveragePlot("pyplot.ticklabel_format", "縦軸の大きな数を、10の何乗かと数値に分けて表示する。",
  "axis='y'、style='sci'、scilimits=(0, 0)、useOffset=False を指定してください。",
  ["fig, ax = plt.subplots()\nax.plot([0, 1], [10000, 20000])",
    "plt.ticklabel_format(axis='y', style='plain', useOffset=False)",
    "plt.ticklabel_format(axis='y', style='sci', scilimits=(0, 0), useOffset=False)",
    "fig.canvas.draw()\nprint(repr(ax.yaxis.get_offset_text().get_text()))",
    "''", "'1e4'"],
  {explanation: "例えば20000を2 × 10の4乗と表します。この練習では軸に共通する 1e4 が表示されます。軸の表示が2なら実際に示す値は20000です。"});

const coveragePlotStyleSetup = "import matplotlib\nbefore = matplotlib.rcParams['lines.linewidth']";
for (const [name, purpose, task, example, exercise, observation, output, expected] of [
  ["rc", "今後作る線の幅の既定値をまとめて設定する。",
    "線の設定グループ 'lines' の linewidth に5を指定します。",
    "with plt.rc_context():\n    plt.rc('lines', linewidth=3)\n    width = matplotlib.rcParams['lines.linewidth']",
    "with plt.rc_context():\n    plt.rc('lines', linewidth=5)\n    width = matplotlib.rcParams['lines.linewidth']",
    "print(width)", "3.0", "5.0"],
  ["rc_context", "描画設定を決めた範囲の中だけ変更する。",
    "plt.rc_context({'lines.linewidth': 5}) で作った範囲の中の幅を width に入れます。",
    "with plt.rc_context({'lines.linewidth': 3}):\n    width = matplotlib.rcParams['lines.linewidth']",
    "with plt.rc_context({'lines.linewidth': 5}):\n    width = matplotlib.rcParams['lines.linewidth']",
    "print(width, matplotlib.rcParams['lines.linewidth'] == before)", "3.0 True", "5.0 True"],
  ["rcdefaults", "描画設定をMatplotlibの既定値に戻す。",
    "幅を一時的に7にした状態のあと、plt.rcdefaults() で既定の線幅に戻します。",
    "with plt.rc_context({'lines.linewidth': 3}):\n    plt.rcdefaults()\n    width = matplotlib.rcParams['lines.linewidth']",
    "with plt.rc_context({'lines.linewidth': 7}):\n    plt.rcdefaults()\n    width = matplotlib.rcParams['lines.linewidth']",
    "print(width)", "1.5", "1.5"]
]) {
  addCoveragePlot("pyplot." + name, purpose, task,
    [coveragePlotStyleSetup, example, exercise, observation, output, expected],
    {explanation: "rcParams は図の設定を名前で記録します。'lines.linewidth' は線の幅です。with を使うと、範囲を出たときに練習の外の設定へ戻せます。"});
}

addCoveragePlot("pyplot.set_loglevel", "Matplotlibが詳しい診断メッセージを出す境目を指定する。",
  "plt.set_loglevel へ 'error' を渡し、現在の水準の名前を level に入れます。",
  ["import logging\nlogger = logging.getLogger('matplotlib')\nbefore = logger.level",
    "try:\n    plt.set_loglevel('warning')\n    level = logging.getLevelName(logger.level)\nfinally:\n    logger.setLevel(before)",
    "try:\n    plt.set_loglevel('error')\n    level = logging.getLevelName(logger.level)\nfinally:\n    logger.setLevel(before)",
    "print(level)", "WARNING", "ERROR"],
  {explanation: "この設定は数字を表示する print のためのものではありません。Matplotlib自身が必要に応じて発する診断を調整します。error ではエラー水準以上を表示します。"});

addCoveragePlot("pyplot.show", "図を表示する操作を呼び出す。",
  "アプリで描画した図について plt.show(block=False) を呼び、戻り値を shown に入れます。",
  ["line, = plt.plot([0, 1], [2, 4])", "shown = plt.show(block=True)",
    "shown = plt.show(block=False)", "print(shown is None, len(plt.get_fignums()))", "True 1", "True 1"],
  {explanation: "block はデスクトップで表示窓が閉じるまで待つかを表します。このアプリは実行後に図を画像へ変換して表示するため、操作を待つ窓は現れません。"});

addCoveragePlot("pyplot.switch_backend", "グラフを描く裏側の仕組みを選ぶ。",
  "SVGを書き出せる仕組みに切り替えるため、plt.switch_backend('svg') を使います。",
  ["import matplotlib\nprevious = matplotlib.get_backend()",
    "try:\n    plt.switch_backend('agg')\n    chosen = matplotlib.get_backend().lower()\nfinally:\n    plt.switch_backend(previous)",
    "try:\n    plt.switch_backend('svg')\n    chosen = matplotlib.get_backend().lower()\nfinally:\n    plt.switch_backend(previous)",
    "print(chosen)", "agg", "svg"],
  {explanation: "バックエンドは、作った線や文字を画面やファイルに描く係です。agg は画像の画素へ描き、svg は線や図形の情報を書き出せます。切り替えると既存の図に影響するため、ここでは図を作る前に試して元の設定に戻しています。"});

addCoveragePlot("pyplot.pause", "指定した秒数だけ、次の処理へ進むのを待つ。",
  "図を開いていない状態で plt.pause(0.02) を使い、0.02秒の待ち時間を指定します。",
  ["from time import perf_counter", "start = perf_counter()\nplt.pause(0.01)\nrequired = 0.01",
    "start = perf_counter()\nplt.pause(0.02)\nrequired = 0.02",
    "print(required)\nprint(perf_counter() - start >= required - 0.002)", "0.01\nTrue", "0.02\nTrue"],
  {explanation: "図が無い場合、pause は指定した秒数だけ待ちます。時間の読み方に小さな誤差があり得るので、確認では0.002秒の余裕を引いています。"});

addCoveragePlot("pyplot.xkcd", "図を手描き風にする設定を一時的に使う。",
  "plt.xkcd(scale=2.0) の範囲の中で、手描き風の設定を sketch に保存します。",
  ["import matplotlib", "with plt.xkcd(scale=1.0):\n    sketch = matplotlib.rcParams['path.sketch']",
    "with plt.xkcd(scale=2.0):\n    sketch = matplotlib.rcParams['path.sketch']",
    "print(float(sketch[0]))", "1.0", "2.0"],
  {explanation: "scale は線をまっすぐな位置からどれぐらいゆらすかの設定です。ここでは実行場所で見つかるフォントの影響を避けるため、図を作る前に線のゆらぎの設定を確認します。"});

function addCoverageTicker(name, purpose, task, sources, explanation, examplePreparation) {
  addCoveragePlot("ticker." + name, purpose, task, sources, {library: "from matplotlib import ticker", explanation, examplePreparation});
}

addCoverageTicker("FixedLocator.__call__", "固定しておいた目盛りの位置を、丸括弧で呼び出して得る。",
  "目盛りが [1, 3, 5] に固定された locator を locator() として呼び、positions に入れます。",
  ["locator = ticker.FixedLocator([1, 3, 5])", "positions = locator()", "positions = locator()",
    "print(positions.tolist())", "[0, 2]", "[1, 3, 5]"],
  "FixedLocator は指定した数字を目盛りの位置として保持します。オブジェクトに()を続けると、内部では __call__ が働きます。",
  "locator = ticker.FixedLocator([0, 2])");

addCoverageTicker("FixedLocator.set_params", "固定の目盛りが多いとき、離れた位置を残すように設定する。",
  "locator.set_params(nbins=2) で設定します。",
  ["locator = ticker.FixedLocator([-4, -2, 0, 2])", "locator.set_params(nbins=4)", "locator.set_params(nbins=2)",
    "print(locator().tolist())", "[-4, -2, 0, 2]", "[-4, 0]"],
  "nbins は位置を間引く目安です。この例の4個の位置から2個になるように順番に飛ばすと、絶対値が最も小さい0を含む [-4, 0] が残ります。");

addCoverageTicker("FixedLocator.tick_values", "指定範囲に関係なく、設定しておいた目盛りを読む。",
  "locator.tick_values(1, 3) を呼び、positions に入れます。",
  ["locator = ticker.FixedLocator([-2, 2, 6])", "positions = locator.tick_values(-3, 7)",
    "positions = locator.tick_values(1, 3)", "print(positions.tolist())", "[-2, 2, 6]", "[-2, 2, 6]"],
  "FixedLocator は今回の下限1や上限3を使って目盛り候補を削りません。はじめに記録した -2、2、6 がそのまま返ります。");

const coveragePlotFormatterSetup = "formatter = ticker.FuncFormatter(lambda x, pos: f'{x:g} m')";
addCoverageTicker("Formatter", "目盛りを文字にする共通の型を使い、固有の書き方を持つ種類を作る。",
  "下にある DepthLabel の定義で、括弧の中に ticker.Formatter を書いてください。深さを表示する型として使います。",
  ["", "class DepthLabel(ticker.Formatter):\n    def __call__(self, value, position=None):\n        return f'{value:g} cm'",
    "class DepthLabel(ticker.Formatter):\n    def __call__(self, value, position=None):\n        return f'{value:g} m'",
    "formatter = DepthLabel()\nprint(formatter.format_data(4))", "4 cm", "4 m"],
  "Formatter を土台にすると、値を表示用の文字へ変換する型を定義できます。__call__ はここでは受け取った数の右に単位を付けます。");
coveragePlotPractices["matplotlib.ticker.Formatter"].starter =
  "from matplotlib import ticker\n\nclass DepthLabel(...):  # 書く場所\n    def __call__(self, value, position=None):\n        return f'{value:g} m'\n\nformatter = DepthLabel()\nprint(formatter.format_data(4))";

const coveragePlotBaseFormatter = "formatter = ticker.Formatter()";
addCoverageTicker("Formatter.__call__", "目盛り表示の標準の土台だけでは、値の文字への変換が未実装であることを確かめる。",
  "目盛りの値を6、位置の番号を1として formatter(6, 1) と書き、捕まえた例外の種類を kind に入れます。",
  [coveragePlotBaseFormatter,
    "try:\n    formatter(3, 0)\nexcept NotImplementedError as error:\n    kind = type(error).__name__",
    "try:\n    formatter(6, 1)\nexcept NotImplementedError as error:\n    kind = type(error).__name__",
    "print(kind)", "NotImplementedError", "NotImplementedError"],
  "目盛りの書き方がないため、Formatter をそのまま呼ぶと NotImplementedError を送ります。専用の型で __call__ を定義すると、同じ呼び方で文字を返せるようになります。");
coveragePlotPractices["matplotlib.ticker.Formatter.__call__"].starter =
  "from matplotlib import ticker\nformatter = ticker.Formatter()\ntry:\n    ...  # 書く場所\nexcept NotImplementedError as error:\n    print(type(error).__name__)";

addCoverageTicker("Formatter.fix_minus", "文字列のハイフンを、設定に従ってマイナス記号に置き換える。",
  "ticker.Formatter.fix_minus に '-8' を渡し、text に入れます。",
  ["from matplotlib import rc_context", "with rc_context({'axes.unicode_minus': True}):\n    text = ticker.Formatter.fix_minus('-3')",
    "with rc_context({'axes.unicode_minus': True}):\n    text = ticker.Formatter.fix_minus('-8')",
    "print(text)", "−3", "−8"],
  "設定 axes.unicode_minus がTrueの場合、- の文字を幅が広い負号 − にします。負の大きさを変える計算ではなく、表示用の文字の変更です。");

for (const [name, purpose, example, exercise, exampleText, exerciseText] of [
  ["format_data", "目盛りの並びで何番目かを指定せず、値を文字列にする。", "4", "7", "4 m", "7 m"],
  ["format_data_short", "カーソル位置などに使う短い表示用の文字を返す。", "2.5", "6.5", "2.5 m", "6.5 m"]
]) {
  addCoverageTicker("Formatter." + name, purpose,
    "変数 formatter の " + name + " に " + exercise + " を渡し、text に入れます。",
    [coveragePlotFormatterSetup, "text = formatter." + name + "(" + example + ")",
      "text = formatter." + name + "(" + exercise + ")", "print(text)", exampleText, exerciseText],
    "この練習の formatter は数に m を付けます。見本の " + name + " は、その設定を使って数字の後ろに単位を付けた文字列を返します。");
}
addCoverageTicker("Formatter.format_ticks", "目盛りの位置をまとめて、表示する文字列の並びに変える。",
  "formatter.format_ticks に [2, 4, 6] を渡し、labels に入れます。",
  [coveragePlotFormatterSetup, "labels = formatter.format_ticks([1, 3])",
    "labels = formatter.format_ticks([2, 4, 6])", "print(labels)", "['1 m', '3 m']", "['2 m', '4 m', '6 m']"],
  "1個ずつ取り出して同じ書き方を当てはめます。返されるリストの順は渡した数の順と同じです。");

addCoverageTicker("Formatter.get_offset", "目盛りの値に共通する補助表示を、文字列として取得する。",
  "目盛りの位置を [1000, 1010] に設定した formatter で、formatter.get_offset() の結果を offset に入れます。",
  [coveragePlotBaseFormatter + "\nformatter.set_locs([1000, 1010])", "offset = formatter.get_offset()", "offset = formatter.get_offset()",
    "print(repr(offset))", "''", "''"],
  "共通の補助表示には、例えばグラフ全体で10,000を足す +1e4 のような文字があります。機能を追加していない Formatter は目盛り位置を指定した場合も文字数0の空文字列を返します。repr を使うと引用符が付いて空でも見えます。",
  coveragePlotBaseFormatter);

addCoverageTicker("Formatter.set_locs", "どの位置に目盛りがあるかを、目盛りの文字を作る値に渡す。",
  "formatter.set_locs に [0, 2, 4] を渡します。",
  [coveragePlotBaseFormatter, "formatter.set_locs([1, 3])", "formatter.set_locs([0, 2, 4])",
    "print(formatter.locs)", "[1, 3]", "[0, 2, 4]"],
  "locs は目盛りの位置を表します。位置の並びを渡すと、formatter.locs でその並びを確認できます。");

addCoverageTicker("Formatter.locs", "文字の書き方を決める値が記憶している目盛りの位置を読む。",
  "設定済みの formatter の locs 属性を読み、saved に入れます。",
  [coveragePlotBaseFormatter + "\nformatter.set_locs([2, 5, 8])",
    "saved = formatter.locs", "saved = formatter.locs", "print(saved)", "[0, 1]", "[2, 5, 8]"],
  "locs は記憶した目盛りの位置の値です。丸括弧は付けず、formatter.locs と書くとリストを読み取れます。",
  coveragePlotBaseFormatter + "\nformatter.set_locs([0, 1])");

addCoverageTicker("FuncFormatter.__call__", "自分で決めた関数に目盛りの値と位置の番号を渡して表示を得る。",
  "formatter を数7、位置の番号2で呼び出し、label に結果を入れます。",
  ["formatter = ticker.FuncFormatter(lambda x, pos: f'{pos}: {x:g} m')", "label = formatter(4, 0)",
    "label = formatter(7, 2)", "print(label)", "0: 4 m", "2: 7 m"],
  "丸括弧で呼び出すと内部の __call__ がはたらき、登録した関数へ x=7 と pos=2 が渡ります。位置の番号は0から始めるので2は3番目の目盛りです。");

for (const [name, purpose, task, setup, example, practice, observation, output, expected] of [
  ["get_offset", "表示用の文字を作る値が持つ補助表示を取得する。",
    "formatter.get_offset() の結果を offset に保存します。",
    coveragePlotFormatterSetup + "\nformatter.set_offset_string('+200')",
    "offset = formatter.get_offset()", "offset = formatter.get_offset()", "print(offset)", "+100", "+200"],
  ["set_offset_string", "軸の目盛りに共通する補助表示の文字を設定する。",
    "formatter.set_offset_string に '+200' を渡します。",
    coveragePlotFormatterSetup, "formatter.set_offset_string('+100')",
    "formatter.set_offset_string('+200')", "print(formatter.get_offset())", "+100", "+200"]
]) {
  addCoverageTicker("FuncFormatter." + name, purpose, task,
    [setup, example, practice, observation, output, expected],
    "ここでの '+200' は軸に添える文字です。表示用の関数が各目盛りについて返す文字を、自動的に200だけ増やす操作ではありません。",
    name === "get_offset" ? coveragePlotFormatterSetup + "\nformatter.set_offset_string('+100')" : undefined);
}

const coveragePlotLocatorSetup = "locator = ticker.Locator()";
addCoverageTicker("Locator", "目盛りの位置を決める型に共通する、値の範囲を整える動きを試す。",
  "ticker.Locator() を locator に入れ、nonsingular(40, 40) で計算した範囲を表示します。",
  ["", "locator = ticker.Locator()\nlimits = locator.nonsingular(20, 20)",
    "locator = ticker.Locator()\nlimits = locator.nonsingular(40, 40)", "print(limits)", "(19.0, 21.0)", "(38.0, 42.0)"],
  "Locator は目盛り位置をどこに置くかを決める型の土台です。ここでは共通機能を使い、値が1種類しかない40〜40の幅を広げます。");

for (const [name, demo, invocation, targeted, purpose] of [
  ["__call__", "locator.__call__()", "locator()", "丸括弧で locator() を呼びます。", "基底のLocatorをそのまま呼んだときの例外を確かめる。"],
  ["tick_values", "locator.tick_values(-2, 4)", "locator.tick_values(0, 10)", "locator.tick_values(0, 10) を呼びます。", "範囲内の目盛りを求めるメソッドが、基底のLocatorでは未実装であることを確かめる。"]
]) {
  const action = line => "try:\n    " + line + "\nexcept NotImplementedError as error:\n    kind = type(error).__name__";
  addCoverageTicker("Locator." + name, purpose, targeted + " 例外の種類を kind に入れます。",
    [coveragePlotLocatorSetup, action(demo), action(invocation), "print(kind)", "NotImplementedError", "NotImplementedError"],
    "Locator だけでは、目盛りの値をどこに置くかの規則がありません。この呼び出しは NotImplementedError を送り、FixedLocator などの専用の型で規則を決めます。");
  coveragePlotPractices["matplotlib.ticker.Locator." + name].starter =
    "from matplotlib import ticker\nlocator = ticker.Locator()\ntry:\n    ...  # 書く場所\nexcept NotImplementedError as error:\n    print(type(error).__name__)";
}

addCoverageTicker("Locator.MAXTICKS", "目盛りが多すぎるときの警告の境界となる数を読む。",
  "ticker.Locator.MAXTICKS を使い、999個と1000個が警告の境界以上かを比較します。",
  ["", "limit = ticker.Locator.MAXTICKS\ncounts = [4, 1000]",
    "limit = ticker.Locator.MAXTICKS\ncounts = [999, 1000]", "print(limit)\nprint([count >= limit for count in counts])",
    "1000\n[False, True]", "1000\n[False, True]"],
  "MAXTICKS はクラスが持つ整数でこの版では1000です。999はこの数より小さく、1000はちょうどなので境界に含まれます。");

for (const [name, purpose, observed, example, exercise, result1, result2] of [
  ["nonsingular", "下限と上限が等しいとき、図に幅を作る。", "両方の限界に40を渡します。",
    "20, 20", "40, 40", "(19.0, 21.0)", "(38.0, 42.0)"],
  ["view_limits", "データの範囲から表示に使う下限と上限を作る。", "引数に -2 と 8 を順に渡します。",
    "3, 5", "-2, 8", "(3.0, 5.0)", "(-2.0, 8.0)"]
]) {
  addCoverageTicker("Locator." + name, purpose,
    "locator." + name + " を呼び、戻り値を limits に入れます。" + observed,
    [coveragePlotLocatorSetup, "limits = locator." + name + "(" + example + ")",
      "limits = locator." + name + "(" + exercise + ")", "print(tuple(map(float, limits)))", result1, result2],
    name === "nonsingular"
      ? "上下が同じだと図に奥行きがないので、ここでは中心の5%だけ両側に広げます。40の5%は2なので38から42が選ばれます。"
      : "このクラスの基本の処理では、範囲に幅があればその範囲がそのまま選ばれます。継承している専用の型では規則が異なることがあります。");
}

addCoverageTicker("Locator.raise_if_exceeds", "目盛りが多すぎるときに警告する関数から、元の並びが戻るか確かめる。",
  "candidates を locator.raise_if_exceeds に渡し、戻り値を retained に入れます。",
  [coveragePlotLocatorSetup + "\ncandidates = [2, 4, 6]", "retained = locator.raise_if_exceeds(candidates)",
    "retained = locator.raise_if_exceeds(candidates)", "print(retained, retained is candidates)",
    "[0, 1] True", "[2, 4, 6] True"],
  "少ない候補では警告を出さず、渡したリストを同じまま返します。is による True は、同じリストを指していることを示します。",
  coveragePlotLocatorSetup + "\ncandidates = [0, 1]");

addCoverageTicker("Locator.set_params", "設定を持たない共通のLocatorに設定を渡すと警告が出るか確かめる。",
  "warnings.catch_warnings の中で locator.set_params(nbins=3) を試し、取れた警告を調べます。",
  ["import warnings\n" + coveragePlotLocatorSetup,
    "with warnings.catch_warnings(record=True) as notes:\n    warnings.simplefilter('always')\n    locator.set_params(nbins=2)",
    "with warnings.catch_warnings(record=True) as notes:\n    warnings.simplefilter('always')\n    locator.set_params(nbins=3)",
    "print(notes[0].category.__name__)\nprint('set_params()' in str(notes[0].message))",
    "UserWarning\nTrue", "UserWarning\nTrue"],
  "共通の Locator にはこの設定を受け付ける処理がありません。警告は、処理が続いても注意が必要なことを知らせます。専用の型では設定を受け付けるものがあります。");
coveragePlotPractices["matplotlib.ticker.Locator.set_params"].starter =
  "from matplotlib import ticker\nimport warnings\nlocator = ticker.Locator()\nwith warnings.catch_warnings(record=True) as notes:\n    warnings.simplefilter('always')\n    ...  # 書く場所\nprint(notes[0].category.__name__)\nprint('set_params()' in str(notes[0].message))";

const coveragePlotLogFormatter = "formatter = ticker.LogFormatter(base=10, labelOnlyBase=True)\nformatter.create_dummy_axis()\nformatter.axis.set_view_interval(1, 1000)";
addCoverageTicker("LogFormatter", "10の何乗かを目安にする軸で、どの目盛りに文字を書くか選ぶ。",
  "base=10 と labelOnlyBase=True を指定して ticker.LogFormatter を作り、formatter に入れます。",
  ["", "formatter = ticker.LogFormatter(base=10, labelOnlyBase=False)",
    "formatter = ticker.LogFormatter(base=10, labelOnlyBase=True)",
    "formatter.create_dummy_axis()\nformatter.axis.set_view_interval(1, 1000)\nprint(repr(formatter(10)), repr(formatter(20)))",
    "'10' '20'", "'10' ''"],
  "base=10 の軸では1、10、100のように10倍ごとに並びます。labelOnlyBase が True なら 10 の累乗の目盛りだけに文字を書き、20には空の文字列を返します。");

addCoverageTicker("LogFormatter.__call__", "指定した位置に表示する文字を、フォーマッタを丸括弧で呼んで読む。",
  "formatter を引数100で呼び、label に結果を入れます。",
  [coveragePlotLogFormatter, "label = formatter(10)", "label = formatter(100)",
    "print(label)", "10", "100"],
  "formatter(100) と書くと、内部の __call__ へ目盛りの値100を渡します。100は10を2回掛けた値なので、この設定では文字 '100' を返します。");

addCoverageTicker("LogFormatter.format_data", "軸に表示しない場合でも、指定した位置の値を文字にする。",
  "formatter.format_data に 40 を渡し、full_label に入れます。",
  [coveragePlotLogFormatter, "point = 20\nfull_label = formatter.format_data(point)",
    "point = 40\nfull_label = formatter.format_data(point)",
    "print(repr(formatter(point)), repr(full_label))", "'' '20'", "'' '40'"],
  "40は10の累乗ではないので、普通の呼び出し formatter(40) は目盛りに表示する文字を持ちません。format_data(40) は値の表示を求めるため、文字列 '40' を返します。");

addCoverageTicker("LogFormatter.format_data_short", "値の短い文字表示を作る。",
  "formatter.format_data_short に8.25を渡し、label に入れます。",
  [coveragePlotLogFormatter, "label = formatter.format_data_short(4.50)",
    "label = formatter.format_data_short(8.25)", "print(label)", "4.5", "8.25"],
  "ここでは数値を短く文字にします。4.50の末尾にある0は値を変えないので、出力には 4.5 と表示されます。");

addCoverageTicker("LogFormatter.set_base", "何倍ごとの目盛りを基準にするか、フォーマッタの底を変更する。",
  "2倍ごとの値を基準にするため、formatter.set_base(2) を呼びます。",
  [coveragePlotLogFormatter, "formatter.set_base(10)", "formatter.set_base(2)",
    "print(repr(formatter(8)))", "''", "'8'"],
  "8は2を3回掛けた値です。基準を2にすると8にも文字が付きます。実際の図では、位置を決める目盛り側にも同じ底を設定します。");

addCoverageTicker("LogFormatter.set_label_minor", "大きな基準目盛りの間にある小さな目盛りにも文字を書くか設定する。",
  "formatter.set_label_minor(False) で、10の累乗だけに文字を付ける制限を解除します。",
  [coveragePlotLogFormatter, "formatter.set_label_minor(True)", "formatter.set_label_minor(False)",
    "print(repr(formatter(20)))", "''", "'20'"],
  "True なら10、100などに表示を絞ります。False にすると、この設定ではその間の20も文字列として得られます。");

addCoverageTicker("LogFormatter.set_locs", "対数目盛りの文字を絞るため、表示区間を元に目盛りの判定を更新する。",
  "formatter.axis の表示範囲を1から2にして、セット済みの formatter.set_locs([1, 2]) を使います。",
  ["formatter = ticker.LogFormatter(base=10, labelOnlyBase=False, minor_thresholds=(1.0, 0.4))\nformatter.create_dummy_axis()",
    "formatter.axis.set_view_interval(1, 100)\nformatter.set_locs([1, 2])",
    "formatter.axis.set_view_interval(1, 2)\nformatter.set_locs([1, 2])",
    "print(repr(formatter(2)))", "''", "'2'"],
  "このメソッドは渡した位置の並びより、実際の表示範囲から文字を絞る設定を更新します。1から100まで表示すると値2の文字は省かれ、1から2へ拡大すると表示されます。");

addCoverageTicker("LogFormatterMathtext.__call__", "10の何乗かを図に数式の上付き文字で表示できる形にする。",
  "formatter を1000で呼び、label に入れます。",
  ["formatter = ticker.LogFormatterMathtext(base=10)\nformatter.create_dummy_axis()\nformatter.axis.set_view_interval(1, 1000)",
    "label = formatter(100)", "label = formatter(1000)", "print(label)",
    "$\\mathdefault{10^{2}}$", "$\\mathdefault{10^{3}}$"],
  "10を3回掛けると1000なので、10の3乗を表す文字を返します。図の中では {3} の部分が上付きで描かれます。出力欄は生の文字を表示します。");

const coveragePlotHelper = "helper = ticker.TickHelper()";
addCoverageTicker("TickHelper", "目盛りの位置や文字を扱う型の共通の土台を組み立てる。",
  "ticker.TickHelper() で値を作って helper に入れ、何も結び付いていない axis を確認します。",
  ["", "helper = ticker.TickHelper()\nhelper.create_dummy_axis()", "helper = ticker.TickHelper()",
    "print(helper.axis is None)", "False", "True"],
  "TickHelper には表示を担当する軸を結び付けるための機能があります。見本では作った値に確認用の軸を結び付けます。練習では作った直後の値を読み、axis が None であることを確認します。");

addCoverageTicker("TickHelper.axis", "目盛り用の値に結び付いている軸を属性から読む。",
  "横軸を渡した helper から、括弧を付けず helper.axis と書いて attached に入れます。",
  [coveragePlotHelper + "\nfrom matplotlib import pyplot as plt\nfig, ax = plt.subplots()",
    "helper.set_axis(ax.yaxis)\nattached = helper.axis", "helper.set_axis(ax.xaxis)\nattached = helper.axis",
    "print(attached is ax.xaxis, attached is ax.yaxis)", "False True", "True False"],
  "ax.xaxis は横軸、ax.yaxis は縦軸です。この属性はどちらを割り当てたかを保持します。is で同じ軸を指しているかを確かめます。");

addCoverageTicker("TickHelper.create_dummy_axis", "図なしで目盛りの動きを試せる確認用の軸を作る。",
  "helper.create_dummy_axis(minpos=0.5) を実行し、minpos を0.5に設定します。",
  [coveragePlotHelper, "helper.create_dummy_axis(minpos=0.1)", "helper.create_dummy_axis(minpos=0.5)",
    "print(helper.axis.get_minpos())", "0.1", "0.5"],
  "create_dummy_axis の後では axis に試験用の軸が入ります。minpos はこの確認用の軸が返す最も小さい正の数です。");

addCoverageTicker("TickHelper.set_axis", "目盛りを扱う値を図の横軸か縦軸に結び付ける。",
  "helper.set_axis に ax.xaxis を渡し、横軸を結び付けます。",
  [coveragePlotHelper + "\nfrom matplotlib import pyplot as plt\nfig, ax = plt.subplots()",
    "helper.set_axis(ax.yaxis)", "helper.set_axis(ax.xaxis)",
    "print(helper.axis is ax.xaxis, helper.axis is ax.yaxis)", "False True", "True False"],
  "ここで渡すのは描画枠全体ではなく、その中の一本の軸です。xaxis を渡すと helper.axis が同じ横軸を指します。");
