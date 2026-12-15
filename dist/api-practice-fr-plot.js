/* research-history: turbulence_analysis.ipynb, plume.interface_band */
const frAnalysisPlotPractices = {
  "matplotlib.colors.ListedColormap": {
    kind: "class",
    purpose: "色の名前を順に並べ、その並びを数値から色へ変換するために使います。",
    intro: "2026年12月10日に研究コードから削除された旧版の近傍帯モジュールの plot_interface_check では、陸用に lightgray だけを入れた色の表、選ばれた境界セル用に deepskyblue だけを入れた色の表を作ります。各色の表を pcolormesh の cmap に渡して、印の付いたセルを色分けします。",
    inputs: [
      ["colors", "使う色を順に並べたリストです。['lightgray', 'deepskyblue'] なら、色番号0は薄い灰色、色番号1は空色です。"],
      ["cmap=色の表", "pcolormesh に渡すと、配列の値を色へ変換するときに使われます。例題は vmin=0、vmax=1 とし、数値の0と1に表の最初と最後の色を当てます。"]
    ],
    result: "戻り値は色の表を表す ListedColormap です。cmap(0) のように整数を渡すと、0番目の色を4つの値で読みます。to_hex はこの色を #d3d3d3 のような6桁の色番号にします。",
    goal: "3種類のセルに、指定された順で3色を当てる",
    task: "練習の格子では、数値0を white、1を lightgray、2を deepskyblue で表示します。この順で3色の ListedColormap を作り、cmap に入れてください。図に加え、各色が #ffffff、#d3d3d3、#00bfff の順で表示されます。",
    hint: "ListedColormap の丸括弧の中に3つの色の名前を入れたリストを書きます。リストの先頭は、格子にある値0へ対応させたい色です。",
    example: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import ListedColormap, to_hex\n\nfig, ax = plt.subplots()\ncmap = ListedColormap(['lightgray', 'deepskyblue'])\nax.pcolormesh([0, 1, 2], [0, 1], [[0, 1]], cmap=cmap,\n              vmin=0, vmax=1, shading='flat')\nprint([to_hex(cmap(i)) for i in range(cmap.N)])",
    starter: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import ListedColormap, to_hex\n\nfig, ax = plt.subplots()\ncmap = ...\nax.pcolormesh([0, 1, 2, 3], [0, 1], [[0, 1, 2]], cmap=cmap,\n              vmin=0, vmax=2, shading='flat')\nprint([to_hex(cmap(i)) for i in range(cmap.N)])",
    solution: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import ListedColormap, to_hex\n\nfig, ax = plt.subplots()\ncmap = ListedColormap(['white', 'lightgray', 'deepskyblue'])\nax.pcolormesh([0, 1, 2, 3], [0, 1], [[0, 1, 2]], cmap=cmap,\n              vmin=0, vmax=2, shading='flat')\nprint([to_hex(cmap(i)) for i in range(cmap.N)])",
    output: "['#d3d3d3', '#00bfff']",
    expected: "['#ffffff', '#d3d3d3', '#00bfff']"
  },
  "matplotlib.patches.Patch": {
    kind: "class",
    purpose: "塗りつぶした形が持つ色や名前を設定できます。凡例に渡すと、その色の四角い見本と名前を表示できます。",
    intro: "2026年12月10日に研究コードから削除された旧版の近傍帯モジュールの plot_interface_check では、deepskyblue で塗った境界セルの意味を、Patch を使って凡例に示します。凡例は、図に使う色と意味を並べた説明欄です。",
    inputs: [
      ["facecolor", "四角い見本の中を塗る色です。例題は deepskyblue です。"],
      ["label", "色の横に表示する名前です。例題は Selected cell です。"],
      ["handles=[部品, …]", "ax.legend にこの名前つき引数を渡すと、並べた部品の色とラベルで凡例を作ります。"]
    ],
    result: "戻り値は塗りつぶしの部品を表す Patch です。部品を ax.legend の handles に入れると、図の凡例に表示できます。",
    goal: "陸の色と境界セルの色から2項目の凡例を作る",
    task: "lightgray で Land、deepskyblue で Boundary cell と表示する Patch を一つずつ作ってください。land、boundary の順で凡例に渡します。出力では名前と対応する色番号が2行に並びます。",
    hint: "Patch(facecolor=色, label=名前) で部品を作ります。色と名前は引用符で囲みます。",
    example: "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Patch\nfrom matplotlib.colors import to_hex\n\nfig, ax = plt.subplots()\nselected = Patch(facecolor='deepskyblue', label='Selected cell')\nax.legend(handles=[selected])\nprint(selected.get_label(), to_hex(selected.get_facecolor()))",
    starter: "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Patch\nfrom matplotlib.colors import to_hex\n\nfig, ax = plt.subplots()\nland = ...\nboundary = ...\nax.legend(handles=[land, boundary])\nfor part in (land, boundary):\n    print(part.get_label(), to_hex(part.get_facecolor()))",
    solution: "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Patch\nfrom matplotlib.colors import to_hex\n\nfig, ax = plt.subplots()\nland = Patch(facecolor='lightgray', label='Land')\nboundary = Patch(facecolor='deepskyblue', label='Boundary cell')\nax.legend(handles=[land, boundary])\nfor part in (land, boundary):\n    print(part.get_label(), to_hex(part.get_facecolor()))",
    output: "Selected cell #00bfff",
    expected: "Land #d3d3d3\nBoundary cell #00bfff"
  },
  "matplotlib.lines.Line2D": {
    kind: "class",
    purpose: "面上の座標を結ぶ線を表す部品を作り、色、太さ、名前を設定します。座標が空の線も、色と名前の見本として凡例に使えます。",
    intro: "plume.fr_comparison の compare_salinity では実験ごとの線の色、2026年12月10日に研究コードから削除された旧版の近傍帯モジュールの plot_interface_check では基準塩分の線の色を説明するため、x と y の座標を空のリストにした線を凡例に渡しています。研究コードでは Line2D で凡例用の線を作ります。",
    inputs: [
      ["xdata, ydata", "線の横座標と縦座標です。[] と [] なら線を描く点が0個になり、凡例の見本として使えます。"],
      ["color, linewidth, label", "線の色、太さ、名前です。例えば color='red', linewidth=2, label='S = 32 psu' は凡例に見える赤い線、太さ2、横に添える文字を指定します。"]
    ],
    result: "戻り値は1本の線の情報を持つ Line2D です。ax.legend の handles へ入れると、座標が0個でも指定した線の形と名前を表示できます。",
    goal: "2つの実験の線を、データの線を増やさずに凡例で区別する",
    task: "x と y の点がともに0個の Line2D を2個作ります。Case A は緑で太さ1、Reference は赤で太さ2です。ケース、参照の順で凡例に渡します。各行に名前、色、太さ、x の点の数が出ます。",
    hint: "Line2D の1番目と2番目に空のリストを渡し、続けて color=、linewidth=、label= を指定します。",
    example: "import matplotlib.pyplot as plt\nfrom matplotlib.lines import Line2D\n\nfig, ax = plt.subplots()\nlevel = Line2D([], [], color='red', linewidth=2, label='S = 32 psu')\nax.legend(handles=[level])\nprint(level.get_label(), level.get_color(), level.get_linewidth(), len(level.get_xdata()))",
    starter: "import matplotlib.pyplot as plt\nfrom matplotlib.lines import Line2D\n\nfig, ax = plt.subplots()\ncase = ...\nreference = ...\nax.legend(handles=[case, reference])\nfor line in (case, reference):\n    print(line.get_label(), line.get_color(), line.get_linewidth(), len(line.get_xdata()))",
    solution: "import matplotlib.pyplot as plt\nfrom matplotlib.lines import Line2D\n\nfig, ax = plt.subplots()\ncase = Line2D([], [], color='green', linewidth=1, label='Case A')\nreference = Line2D([], [], color='red', linewidth=2, label='Reference')\nax.legend(handles=[case, reference])\nfor line in (case, reference):\n    print(line.get_label(), line.get_color(), line.get_linewidth(), len(line.get_xdata()))",
    output: "S = 32 psu red 2.0 0",
    expected: "Case A green 1.0 0\nReference red 2.0 0"
  },
  "matplotlib.axes.Axes.set_axisbelow": {
    kind: "method",
    purpose: "目盛りと格子線を、描いた線や棒などの前後どちらに重ねるかを決めます。",
    intro: "2026年12月10日に研究コードから削除された旧版の近傍帯モジュールの plot_interface_profile では、フラックスの合計を棒で示します。先に ax.grid で横向きの格子線を表示し、set_axisbelow(True) によって目盛りと格子線を棒の後ろへ置きます。",
    inputs: [
      ["b=True", "目盛りと格子線を、標準設定の棒や線より後ろへ置きます。"],
      ["b=False", "目盛りと格子線を、標準設定の棒や線より前へ置きます。"],
      ["b='line'", "目盛りと格子線を、標準設定の棒より前、線より後ろへ置きます。"]
    ],
    result: "描画枠の重なり順が変わります。zorder は、数が小さい部品から描く順を決める値です。例題では縦軸の0.5が棒の1より小さいので、格子線が棒の後ろになります。",
    goal: "同じ棒グラフで、格子線を後ろに置く図と前に置く図を作る",
    task: "描画枠 ax_back では格子線を棒より後ろへ置き、ax_front では棒より前へ置きます。それぞれ set_axisbelow を呼んで設定してください。確認用の比較で、ax_back は True、ax_front は False と表示されます。",
    hint: "格子線を棒の後ろにするには True、棒の前にするには False を set_axisbelow に渡します。",
    example: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nbars = ax.bar([0, 1], [3, 6])\nax.grid(axis='y')\nax.set_axisbelow(True)\nprint(ax.yaxis.get_zorder() < bars[0].get_zorder())",
    starter: "import matplotlib.pyplot as plt\n\nfig, (ax_back, ax_front) = plt.subplots(1, 2)\nback_bars = ax_back.bar([0, 1], [4, 8])\nfront_bars = ax_front.bar([0, 1], [4, 8])\nax_back.grid(axis='y')\nax_front.grid(axis='y')\n...\n...\nprint(ax_back.yaxis.get_zorder() < back_bars[0].get_zorder())\nprint(ax_front.yaxis.get_zorder() < front_bars[0].get_zorder())",
    solution: "import matplotlib.pyplot as plt\n\nfig, (ax_back, ax_front) = plt.subplots(1, 2)\nback_bars = ax_back.bar([0, 1], [4, 8])\nfront_bars = ax_front.bar([0, 1], [4, 8])\nax_back.grid(axis='y')\nax_front.grid(axis='y')\nax_back.set_axisbelow(True)\nax_front.set_axisbelow(False)\nprint(ax_back.yaxis.get_zorder() < back_bars[0].get_zorder())\nprint(ax_front.yaxis.get_zorder() < front_bars[0].get_zorder())",
    output: "True",
    expected: "True\nFalse"
  },
  "matplotlib.colorbar.Colorbar.update_ticks": {
    kind: "method",
    purpose: "カラーバーに設定した目盛りの位置と文字の書式を、実際に表示される軸へ再び反映します。",
    intro: "研究で2026年12月10日に使わなくなった乱流解析ノートのセル10では、色と数値の対応を見せるカラーバーを作ります。10の累乗に目盛りを固定し、同じく10の累乗で文字を書く設定をしてから update_ticks() を呼びます。プロパティの代入だけでも設定が反映される版があります。この見本では軸へ直接別の目盛りを書き、それを保存済みの設定に戻す様子を比べます。",
    inputs: [
      ["bar.locator", "目盛りの場所を決める値です。FixedLocator([1, 10, 100]) なら、この3つの値に固定します。"],
      ["bar.formatter", "目盛りに添える文字を決める値です。LogFormatterMathtext(base=10) は10の累乗を使います。"],
      ["update_ticks()", "設定を受け取ったカラーバー自身を対象にし、丸括弧は空にします。"]
    ],
    result: "例題では、軸へ直接指定した [2.0, 20.0, 200.0] が先に表示されます。update_ticks() の後は、カラーバーに保存した [1.0, 10.0, 100.0] に戻り、表示に使う書式は LogFormatterMathtext になります。",
    goal: "カラーバーに設定した3か所の目盛りと書式を反映する",
    task: "カラーバーに 0.01、0.1、1.0 の目盛りを保存し、軸だけに 0.02、0.2、2.0 を設定しました。軸にカラーバーの設定を戻すよう、bar に update_ticks を使ってください。出力は、変更前の位置、戻した位置、書式名の3行です。",
    hint: "最初の print の次で bar.update_ticks() を呼びます。2番目の print は、実際に表示に使われる軸から変更後の位置を読みます。",
    example: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm\nfrom matplotlib.ticker import FixedLocator, LogFormatterMathtext\n\nfig, ax = plt.subplots()\nimage = ax.imshow([[1, 10], [100, 1000]], norm=LogNorm(vmin=1, vmax=1000))\nbar = fig.colorbar(image, ax=ax)\nbar.locator = FixedLocator([1, 10, 100])\nbar.formatter = LogFormatterMathtext(base=10)\nbar.ax.yaxis.set_major_locator(FixedLocator([2, 20, 200]))\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\nbar.update_ticks()\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\nprint(type(bar.ax.yaxis.get_major_formatter()).__name__)",
    starter: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm\nfrom matplotlib.ticker import FixedLocator, LogFormatterMathtext\n\nfig, ax = plt.subplots()\nimage = ax.imshow([[0.01, 0.1], [1.0, 10.0]], norm=LogNorm(vmin=0.01, vmax=10.0))\nbar = fig.colorbar(image, ax=ax)\nbar.locator = FixedLocator([0.01, 0.1, 1.0])\nbar.formatter = LogFormatterMathtext(base=10)\nbar.ax.yaxis.set_major_locator(FixedLocator([0.02, 0.2, 2.0]))\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\n...\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\nprint(type(bar.ax.yaxis.get_major_formatter()).__name__)",
    solution: "import matplotlib.pyplot as plt\nfrom matplotlib.colors import LogNorm\nfrom matplotlib.ticker import FixedLocator, LogFormatterMathtext\n\nfig, ax = plt.subplots()\nimage = ax.imshow([[0.01, 0.1], [1.0, 10.0]], norm=LogNorm(vmin=0.01, vmax=10.0))\nbar = fig.colorbar(image, ax=ax)\nbar.locator = FixedLocator([0.01, 0.1, 1.0])\nbar.formatter = LogFormatterMathtext(base=10)\nbar.ax.yaxis.set_major_locator(FixedLocator([0.02, 0.2, 2.0]))\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\nbar.update_ticks()\nprint(bar.ax.yaxis.get_majorticklocs().astype(float).tolist())\nprint(type(bar.ax.yaxis.get_major_formatter()).__name__)",
    output: "[2.0, 20.0, 200.0]\n[1.0, 10.0, 100.0]\nLogFormatterMathtext",
    expected: "[0.02, 0.2, 2.0]\n[0.01, 0.1, 1.0]\nLogFormatterMathtext"
  }
};
