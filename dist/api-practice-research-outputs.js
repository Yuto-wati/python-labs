/* research-history: vertical_diffusive_flux_reformed-Copy1.ipynb */
const researchOutputPractices = Object.create(null);
function outputResearch(name, kind, purpose, inputs, rule, exercise) {
  addResearchPractice(researchOutputPractices, name, kind, purpose, inputs, rule, {
    ...exercise, prerequisites: outputPrerequisites[name]
  });
}
const axesLibraries = "import matplotlib.pyplot as plt\n";
const settingsNotebook = "experiment-settings/Fr_2/1/makesetting.ipynb";
const researchOutputSource = (file, line) => "https://github.com/Yuto-wati/river-plume-research/blob/" + frResearchRevision + "/" + file + "#" + line;
const settingsAxisSource = researchOutputSource(settingsNotebook, "L276-L300");
const plotMembers = [
  ["ax.set(xlabel=label)", "名前付き引数 xlabel に文字列を渡し、対象の軸へ横軸ラベルを付けます。"],
  ["ax.set_xlabel(label)", "横軸の説明を付けます。表示する文字は ax.get_xlabel() で読めます。"],
  ["ax.set_title(label)", "指定した軸に題名を付けます。表示する文字は ax.get_title() で読めます。"],
  ["ax.axvline(x)", "横軸の値 x の位置に縦線を引きます。"],
  ["fig.suptitle(label)", "図全体に共通タイトルを付けます。"]
];
const outputPrerequisites = {
  "matplotlib.axes.Axes.set_xlabel": [["api:matplotlib.axes.Axes.plot", "一つの軸にデータを描く"], ["api:matplotlib.axes.Axes.set", "軸の設定をまとめて指定する"]],
  "matplotlib.axes.Axes.set_title": [["api:matplotlib.axes.Axes.set_xlabel", "軸を選んで横軸のラベルを付ける"]],
  "matplotlib.axes.Axes.axvline": [["api:matplotlib.axes.Axes.set_xlabel", "軸を選んで横軸のラベルを付ける"]],
  "matplotlib.figure.Figure.suptitle": [["api:matplotlib.axes.Axes.set_title", "一つの軸に題名を付ける"]],
  "pathlib.Path.with_name": [["kinaco-fr-step-plume-result-path", "結果の保存先を組み立てる"]],
  "pathlib.Path.parent.mkdir": [["api:pathlib.Path.with_name", "保存先の最後の名前を取り替える"]],
  "pathlib.Path.parent.as_posix": [["api:pathlib.Path.parent.mkdir", "親フォルダーを取り出す"]],
  "tempfile.NamedTemporaryFile": [["api:pathlib.Path.parent.mkdir", "保存先の親フォルダーを用意する"], ["fundamentals-write-text-file", "文字列をファイルへ書き出す"]]
};


outputResearch("matplotlib.axes.Axes.set_xlabel", "method", "指定した軸に横軸ラベルを一つ付ける。",
  [...plotMembers,["ax.set_xlabel(label)", "ax は対象の描画領域です。label に横軸の説明を文字列で渡します。"], ["ax.get_xlabel()", "設定した文字を読み戻します。"]],
  "見本では左の軸を left と呼び、left.set_xlabel に 'Time [h]' を渡します。右の軸も同じ名前にする場合は right.set(xlabel=...) と書けます。plt.xlabel は pyplot が現在選んでいる軸へ書くため、軸が複数ある場合は対象を明示する書き方が使われます。戻り値はラベルの文字を描く Text です。",
  {example: axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.set_xlabel('Time [h]')\nright.set(xlabel='Time [h]')\nanswer = left.get_xlabel() == right.get_xlabel()",result:"True",
   solution:axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [2, 3])\nleft.set_xlabel('Time [h]')\nanswer = left.get_xlabel()",hole:"left.set_xlabel('Time [h]')",expected:"Time [h]",
   task:"左の図の横軸に Time [h] を設定してください。右の横軸は初期状態の空文字です。",hint:"left.set_xlabel に文字列を渡します。",
   verify:"assert right.get_xlabel() == '' and len(fig.axes) == 2 and len(plt.get_fignums()) == 1",source:settingsAxisSource});

outputResearch("matplotlib.axes.Axes.set_title", "method", "選んだ描画領域にタイトルを付ける。",
  [...plotMembers,["ax.set_title(label)", "対象の ax を左側に、タイトルの文字列を括弧内に書きます。"], ["ax.get_title()", "その軸のタイトルの文字列が得られます。"]],
  "fig は図全体で、left と right は中にある二つの描画領域です。left.set_title('Inflow') を呼ぶと左だけが変わり、右の題名は空文字です。set_title は Text を返すので、実際の文字列は get_title() で確かめます。",
  {example:axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.set_title('Inflow')\nanswer = (left.get_title(), right.get_title())",result:"('Inflow', '')",
   solution:axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.set_title('Inflow')\nright.set_title('Peak window')\nanswer = (left.get_title(), right.get_title())",hole:"right.set_title('Peak window')",expected:"('Inflow', 'Peak window')",
   task:"右の描画領域に Peak window と付けてください。",hint:"right をメソッドの左側にします。",
   verify:"assert len(fig.axes) == 2 and len(plt.get_fignums()) == 1",source:settingsAxisSource});

outputResearch("matplotlib.axes.Axes.axvline", "method", "データの横座標を一つ指定して縦線を引く。",
  [...plotMembers,["x", "横軸の値。見本は時間の6です。"], ["ymin, ymax", "軸の下端0から上端1までの割合です。省略すると下端から上端までです。"], ["line.get_xdata()", "線を作る二点の横座標を読みます。"]],
  "見本で ax.axvline(6) を呼ぶと線の両端の x はどちらも6です。戻る Line2D は図の線を表す値です。ymin と ymax は軸の端からの割合です。参照先では横軸が位置で、河口の x=0 を示します。この練習では横軸が時間で、模擬データのピークは12時間です。",
  {example:axesLibraries+"fig, ax = plt.subplots()\nline = ax.axvline(6)\nanswer = list(line.get_xdata())",result:"[6, 6]",
   solution:axesLibraries+"fig, ax = plt.subplots()\nax.plot([0, 12, 24], [1, 3, 1])\nline = ax.axvline(12, linestyle='--')\nanswer = list(line.get_xdata())",hole:"line = ax.axvline(12, linestyle='--')",expected:"[12, 12]",
   task:"ピーク時刻の12時間に破線を引き、line に受け取ってください。",hint:"ax.axvline の最初に12、linestyle に '--' を渡します。",
   verify:"assert list(line.get_ydata()) == [0, 1] and len(fig.axes) == 1",source:researchOutputSource(settingsNotebook, "L125-L136")});

outputResearch("matplotlib.figure.Figure.suptitle", "method", "図全体の共通タイトルを付ける。",
  [...plotMembers,["fig.suptitle(text)", "図全体の説明の文字を表示する Text が返ります。"], ["ax.set_title(text)", "対象の軸だけのタイトルを付けます。"]],
  "二つの軸を置いた一枚の図で、fig.suptitle('Case 2') を呼ぶと両方の軸をまとめる名前が付きます。軸の名前は既存のままです。戻り値の get_text() で表示する文字を読み戻せます。",
  {example:axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.set_title('Inflow')\ncaption = fig.suptitle('Case 2')\nanswer = (caption.get_text(), left.get_title())",result:"('Case 2', 'Inflow')",
   solution:axesLibraries+"fig, (left, right) = plt.subplots(1, 2)\nleft.set_title('Surface')\nright.set_title('Cross section')\ncaption = fig.suptitle('Case 3')\nanswer = caption.get_text()",hole:"caption = fig.suptitle('Case 3')",expected:"Case 3",
   task:"二つの軸が入った図全体に Case 3 のタイトルを付けてください。",hint:"図の変数 fig に suptitle を呼びます。",
   verify:"assert fig._suptitle.get_text() == 'Case 3' and [ax.get_title() for ax in fig.axes] == ['Surface', 'Cross section']",source:researchOutputSource("experiments/Fr/analysis/src/plume/transient.py","L267-L270")});

const pathImport = "from pathlib import Path\n";
const pathPracticeRows = [["path.name / path.stem / path.suffix", "out/summary.csv なら summary.csv、summary、.csv を返します。"],
 ["path.parent", "out/summary.csv から親の out を Path として返します。"],
 ["path.with_name(name)", "最後の名前だけを替えた Path を返します。"]];
outputResearch("pathlib.Path.with_name", "method", "親フォルダーを保ったままファイル名を変える。",
  pathPracticeRows,
  "Path('out/summary.csv').with_name('summary_1.csv') は Path('out/summary_1.csv') を返します。ディスクの名前を変更したり書き出したりする操作は行いません。with_name にはフォルダーを含まない一つの名前を渡します。パスの最後の名前が空の場合や、不正な名前は ValueError です。",
  {example:pathImport+"path = Path('out/summary.csv')\nnew = path.with_name('summary_1.csv')\nanswer = (str(path), str(new))",result:"('out/summary.csv', 'out/summary_1.csv')",
   solution:pathImport+"path = Path('out/summary.csv')\nnew_name = f'{path.stem}_3{path.suffix}'\nnew = path.with_name(new_name)\nanswer = new.as_posix()",hole:"new = path.with_name(new_name)",expected:"out/summary_3.csv",
   task:"用意した new_name を使い、新しい保存先の Path を作ってください。",hint:"path.with_name(new_name) の結果を受け取ります。",verify:"assert new.parent == path.parent and path.name == 'summary.csv'",
   source:researchOutputSource("experiments/Fr/analysis/src/plume/fr_paths.py","L149-L155")});

outputResearch("pathlib.Path.parent.mkdir", "method", "保存先を受け取って、親フォルダーを用意する。",
  [...pathPracticeRows, ["parents=True", "途中のフォルダーが無い場合も作ります。"], ["exist_ok=True", "同じ名前のフォルダーがある場合に続けられます。ファイルがある場合は停止します。"]],
  "out/npy/S.npy なら path.parent は out/npy です。path.parent.mkdir はその場所にフォルダーを作り、戻り値は None です。parents=False では途中の out が無ければ FileNotFoundError です。exist_ok=False で同じ場所に二回作ると FileExistsError です。2回実行する処理なら exist_ok=True に直します。parents と exist_ok は独立しており、前者は途中の場所、後者は最後の場所を判定します。演習では仮想のファイルシステムを使います。",
  {example:pathImport+"path = Path('out/npy/S.npy')\npath.parent.mkdir(parents=True, exist_ok=True)\nanswer = path.parent.is_dir()",result:"True",
   solution:pathImport+"path = Path('case2/arrays/field.npy')\npath.parent.mkdir(parents=True, exist_ok=True)\nanswer = path.parent.is_dir()",hole:"path.parent.mkdir(parents=True, exist_ok=True)",expected:"True",
   task:"case2/arrays を作る行を書いてください。二度目の実行も通る指定にします。",hint:"path.parent に対して parents と exist_ok を両方 True にします。",
   verify:"path.parent.mkdir(parents=True, exist_ok=True)\ntry:\n    path.parent.mkdir(exist_ok=False)\nexcept FileExistsError:\n    pass\nelse:\n    raise AssertionError('既存フォルダーで停止します')",
   source:researchOutputSource("experiments/Fr/analysis/vertical_diffusive_flux_reformed-Copy1.ipynb","L300-L405")});

outputResearch("pathlib.Path.parent.as_posix", "method", "親フォルダーをスラッシュ区切りの文字列にする。",
  [...pathPracticeRows,["path.parent.as_posix()", "親の Path を / で区切った文字列に変換します。引数はありません。"]],
  "見本の 1/V_SOUTH_SERIES/$n.bin は、parent で 1/V_SOUTH_SERIES になり、as_posix() で同じ形の文字列になります。Windows形式のパスを整形するときも区切りは / になります。フォルダーを作ったり変更したりする操作はありません。",
  {example:pathImport+"path = Path('1/V_SOUTH_SERIES/$n.bin')\nanswer = path.parent.as_posix()",result:"1/V_SOUTH_SERIES",
   solution:pathImport+"path = Path('3/inputs/U.bin')\nanswer = path.parent.as_posix()",hole:"answer = path.parent.as_posix()",expected:"3/inputs",
   task:"path から親フォルダーのスラッシュ区切りの文字列を作ってください。",hint:"parent で親を読み、その戻り値に as_posix() を呼びます。",
   verify:"assert type(answer) is str and path.name == 'U.bin'",source:researchOutputSource("experiment-settings/Fr_2/summarize_settings.py","L116-L123")});

const temporaryReport = `from pathlib import Path
from tempfile import NamedTemporaryFile
path = Path('report.md')
path.write_text('old', encoding='utf-8')

def update(text, fail):
    temp = None
    try:
        with NamedTemporaryFile(dir=path.parent, mode='w', encoding='utf-8', newline='', delete=False) as stream:
            temp = Path(stream.name)
            stream.write(text)
            if fail:
                raise OSError('simulated write failure')
        temp.replace(path)
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)
`;
outputResearch("tempfile.NamedTemporaryFile", "function", "同じフォルダーへ一時ファイルを書き、閉じてから報告書を置き換える。",
  [["dir", "一時ファイルを置く親フォルダーです。見本では report.md の親です。"],
   ["mode='w', encoding='utf-8', newline=''", "文字を書き込む指定です。改行を変換せず保存します。"],
   ["delete=False", "閉じた後もファイルが残り、後から replace できます。既定の delete=True では削除されます。"]],
  "一時ファイルへすべて書いて閉じた後、Path.replace が元の報告書の場所へ移します。書く途中で OSError が起きた見本では replace へ進まないので元の 'old' が残ります。delete=False では後片付けも自分で指定します。演習はブラウザの仮想のファイルシステムを使います。",
  {example:temporaryReport+"try:\n    update('partial', True)\nexcept OSError:\n    pass\nanswer = path.read_text()",result:"old",
   solution:temporaryReport+"update('new', False)\nanswer = path.read_text()",hole:"        with NamedTemporaryFile(dir=path.parent, mode='w', encoding='utf-8', newline='', delete=False) as stream:",
   starter:temporaryReport.replace("        with NamedTemporaryFile(dir=path.parent, mode='w', encoding='utf-8', newline='', delete=False) as stream:", "        with ... as stream:  # 開く一時ファイルをここに書く")+"update('new', False)\nanswer = path.read_text()",
   expected:"new",task:"同じフォルダーに、閉じた後も名前が残る一時ファイルを作る with 文を書いてください。",hint:"dir に path.parent、mode に 'w'、delete に False を指定します。",
   verify:"try:\n    update('partial', True)\nexcept OSError:\n    pass\nassert path.read_text() == 'new' and list(path.parent.iterdir()) == [path]",
   source:researchOutputSource("experiment-settings/Fr_2/summarize_settings.py","L432-L453")});
