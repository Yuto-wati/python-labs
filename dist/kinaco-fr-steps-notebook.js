function notebookSettingLesson(id, title, rule, reasoning, prerequisite, task, hint, example, starter, solution, expected, checks) {
  kinacoLesson(kinacoFr, "fr-step-" + id, title, rule,
    "<p>" + rule + ' 前提は <a href="index.html?lesson=' + prerequisite[0] + '">' + prerequisite[1] + "</a>です。</p>",
    "<p>" + reasoning + "</p>", task, hint, {example, starter, solution, expected, checks});
}

notebookSettingLesson("cell-order", "設定・関数の定義・実行のセルを順に読む",
  "セルは実行した順に状態を作ります。def を実行すると、その関数が次のセルから呼べます。",
  "初回の実行では report が未定義です。見本の最初の report() は NameError になり、except で受け取ります。設定で CASE = 1 を決め、def を実行した後なら report() の戻り値は1です。実際の解析では、設定 → 読込 → 描画・保存 → 解析の関数 → 実行の順に読みます。",
  ["fundamentals-functions", "関数の定義と呼び出し"], "CASE が3の設定、report の定義、report() の呼び出しを見本の順に置き、変数 chosen に3を入れて表示してください。",
  "設定と def を実行してから、最後に chosen = report() と書きます。",
  "try:\n    report()\nexcept NameError:\n    print('まだ定義がない')\nCASE = 1\ndef report():\n    return CASE\nprint(report())",
  "# 設定 → 関数の定義 → 実行の順に書く",
  "CASE = 3\ndef report():\n    return CASE\nchosen = report()\nprint(chosen)", "3", "assert chosen == 3 and report() == 3");

notebookSettingLesson("upper-settings", "大文字の設定名から変更する場所を見つける",
  "Notebookでは、まとめて変更する設定に大文字と下線を使うことがあります。大小文字は別の名前として扱います。",
  "CASE_NUMBER に2、DO_SURFACE に True を結び付けます。summary がそれを組にして返すので (2, True) が表示されます。case_number という小文字の名前へ代入しても、関数が読む CASE_NUMBER の値は変わりません。",
  ["fundamentals-names", "名前と代入"], "用意した summary が (4, False) を返すように、関数が読む二つの設定名に値を入れて表示してください。",
  "CASE_NUMBER = 4、DO_SURFACE = False のように、関数内と同じつづりを使います。",
  "CASE_NUMBER = 2\nDO_SURFACE = True\ndef summary():\n    return CASE_NUMBER, DO_SURFACE\nprint(summary())",
  "# この下で設定を用意する\n\ndef summary():\n    return CASE_NUMBER, DO_SURFACE\n",
  "CASE_NUMBER = 4\nDO_SURFACE = False\ndef summary():\n    return CASE_NUMBER, DO_SURFACE\nprint(summary())", "(4, False)", "assert summary() == (4, False)");

notebookSettingLesson("setting-in-function", "呼ぶときの設定が関数に届くことを確かめる",
  "関数の本体が外の名前を読む場合、その名前の値は実際に呼び出した時点で決まります。",
  "見本の choose() を1回目に実行すると CASE が1なので1を返します。CASE を8に変えたあとに呼ぶと8が返ります。先に first に保存した1は残ります。設定を見直したら設定セルと実行セルを順に実行し直します。",
  ["fundamentals-local-names", "関数の内外の名前"], "CASE が2の時点で choose() を呼んで first に入れます。次に CASE を6に更新して choose() を呼び second に入れます。順に表示してください。",
  "一つ目の代入の後、CASE の値を変える位置と、二つ目の呼び出しの位置を分けます。",
  "CASE = 1\ndef choose():\n    return CASE\nfirst = choose()\nCASE = 8\nprint(first, choose())",
  "CASE = 2\ndef choose():\n    return CASE\n# 2回の戻り値を first と second に入れる",
  "CASE = 2\ndef choose():\n    return CASE\nfirst = choose()\nCASE = 6\nsecond = choose()\nprint(first, second)", "2 6", "assert (first, second, choose()) == (2, 6, 6)");

notebookSettingLesson("none-means-auto", "None で保存先を自動選択する",
  "解析設定で None は「指定なし」を表せます。自動かどうかは is None で調べます。",
  "ANALYSIS_DIR が None なら 'case-1/analysis_results' を選びます。文字列 'manual' が渡る回は、その文字列を使います。G_PRIME が None の場合は保存先の自動選択と違い、フルード数の計算を保留する指定です。",
  ["fundamentals-test-none", "None と具体的な値の違い"], "destination(setting) を完成させ、None なら 'case-2/analysis_results'、それ以外なら setting を返してください。None と 'figures' の結果を表示します。",
  "条件を if setting is None: と書き、二つの経路でそれぞれ return を使います。",
  "ANALYSIS_DIR = None\nif ANALYSIS_DIR is None:\n    ANALYSIS_DIR = 'case-1/analysis_results'\nprint(ANALYSIS_DIR)",
  "def destination(setting):\n    pass\n\nprint(destination(None))\nprint(destination('figures'))",
  "def destination(setting):\n    if setting is None:\n        return 'case-2/analysis_results'\n    return setting\n\nprint(destination(None))\nprint(destination('figures'))",
  "case-2/analysis_results\nfigures", "assert destination(None) == 'case-2/analysis_results'\nassert destination('') == ''");

notebookSettingLesson("single-over-list", "1ケースの指定をケース一覧より先に使う",
  "CASE_NUMBER に番号が入っていれば、その一つを選びます。None の場合は CASE_NUMBERS の一覧を使います。",
  "choose(0, (1, 2)) の戻り値は (0,) です。0も有効な定常ケースです。choose(None, (1, 2)) では一覧がそのまま返ります。",
  ["fundamentals-choose-value", "条件で使う値を選ぶ"], "choose(single, cases) を定義し、番号の指定があれば1個の組、指定なしなら元の組を返してください。choose(2, (3, 4)) と choose(None, (3, 4)) を表示します。",
  "1個だけのタプルは (single,) と書きます。単一指定があるかは is not None で調べます。",
  "def choose(single, cases):\n    return (single,) if single is not None else cases\nprint(choose(0, (1, 2)))\nprint(choose(None, (1, 2)))",
  "def choose(single, cases):\n    pass\nprint(choose(2, (3, 4)))\nprint(choose(None, (3, 4)))",
  "def choose(single, cases):\n    return (single,) if single is not None else cases\nprint(choose(2, (3, 4)))\nprint(choose(None, (3, 4)))", "(2,)\n(3, 4)", "assert choose(0, (1, 2)) == (0,)\nassert choose(None, ()) == ()");

notebookSettingLesson("series-from-path", "作業場所の親フォルダ名から系列を選ぶ",
  "SERIES に文字列があればそれを使います。None のときは作業場所の親フォルダの名前を使います。",
  "実際の Notebook は Path.cwd() で今の作業場所を受け取ります。見本ではその値を Path('/data/Fr_1/analysis') に固定しています。folder.parent は /data/Fr_1、folder.parent.name は文字列 'Fr_1' です。Fr_1/analysis の Notebook は Fr/analysis の同じファイルへのシンボリックリンクです。リンクは別の場所から同じファイルを開ける仕組みです。",
  ["kinaco-fr-step-parent-search", "フォルダの親をたどる"], "choose_series(folder, setting) を完成させてください。フォルダ '/data/Fr/analysis' で、設定 None の結果と、設定 'Fr_1' の結果をこの順で表示します。",
  "setting is None のときだけ folder.parent.name を返します。",
  "from pathlib import Path\nfolder = Path('/data/Fr_1/analysis')\nSERIES = None\nseries = folder.parent.name if SERIES is None else SERIES\nprint(series)",
  "from pathlib import Path\ndef choose_series(folder, setting):\n    pass\nfolder = Path('/data/Fr/analysis')\nprint(choose_series(folder, None))\nprint(choose_series(folder, 'Fr_1'))",
  "from pathlib import Path\ndef choose_series(folder, setting):\n    return folder.parent.name if setting is None else setting\nfolder = Path('/data/Fr/analysis')\nprint(choose_series(folder, None))\nprint(choose_series(folder, 'Fr_1'))",
  "Fr\nFr_1", "assert choose_series(Path('/data/Fr_1/analysis'), None) == 'Fr_1'\nassert choose_series(Path('/data/Fr_1/analysis'), 'Fr') == 'Fr'");

notebookSettingLesson("save-or-show", "図の表示とファイル保存を別々に考える",
  "図は出力欄に表示し、保存は SAVE_RESULTS が True で DEMO が False の場合だけ行います。",
  "見本の shown は画面に表示する図の名前をまとめた一覧で、常に ['surface'] です。SAVE_RESULTS が False なので、保存名の一覧 files は空です。DEMO が True のときも、合成データの図は見られますがファイルは作りません。ここでは実際の図やファイルの代わりに名前を記録します。",
  ["fundamentals-conditions", "if が実行される条件"], "report(save, demo) を完成させてください。True と False を渡すと表示は ['cross']、保存は ['cross.png']。True と True を渡すと表示は ['cross']、保存は [] になるようにします。",
  "shown は if の前で作ります。保存名を追加する条件は if save and not demo: です。",
  "SAVE_RESULTS = False\nDEMO = False\nshown = ['surface']\nfiles = []\nif SAVE_RESULTS and not DEMO:\n    files.append('surface.png')\nprint(shown, files)",
  "def report(save, demo):\n    shown = ['cross']\n    files = []\n    # 保存する場合だけ名前を追加する\n    return shown, files\nprint(report(True, False))\nprint(report(True, True))",
  "def report(save, demo):\n    shown = ['cross']\n    files = []\n    if save and not demo:\n        files.append('cross.png')\n    return shown, files\nprint(report(True, False))\nprint(report(True, True))",
  "(['cross'], ['cross.png'])\n(['cross'], [])", "assert report(False, False) == (['cross'], [])\nassert report(True, False) == (['cross'], ['cross.png'])\nassert report(True, True) == (['cross'], [])");

notebookSettingLesson("flag-switch", "真偽値の設定で処理を選ぶ",
  "DO_SURFACE と DO_CROSS を別々の if で読み、True の処理をすべて実行します。",
  "見本は True と False なので 'surface' だけを記録します。二つとも True なら二つの if の本体が動きます。保存の MAKE_PNG、MAKE_GIF、SAVE_ARRAYS も同じ形の真偽値です。",
  ["fundamentals-conditions", "if の内側が実行される条件"], "plan(surface, cross) を作り、True の処理名だけを順にリストで返してください。(False, True) と (True, True) の結果を表示します。",
  "二つの if を同じ字下げにそろえます。後者は elif にせず、別々に調べます。",
  "DO_SURFACE = True\nDO_CROSS = False\nwork = []\nif DO_SURFACE:\n    work.append('surface')\nif DO_CROSS:\n    work.append('cross')\nprint(work)",
  "def plan(surface, cross):\n    pass\nprint(plan(False, True))\nprint(plan(True, True))",
  "def plan(surface, cross):\n    work = []\n    if surface:\n        work.append('surface')\n    if cross:\n        work.append('cross')\n    return work\nprint(plan(False, True))\nprint(plan(True, True))", "['cross']\n['surface', 'cross']", "assert plan(False, False) == [] and plan(True, True) == ['surface', 'cross']");

notebookSettingLesson("slice-setting", "時刻の範囲を slice に入れて後で使う",
  "slice で範囲指定を作り、時刻を並べたリストの角括弧に渡します。",
  "slice(0, 1) は位置0から1の手前までなので '000' だけを選びます。slice(None) は全件、slice(3, 4) はこの3件の外なので空リストです。順番は先に並べ替えてから選びます。",
  ["fundamentals-sequences", "スライスの終点と並び"], "pick(times, selection) を定義して、先に時刻を並べ替え、その後で渡された slice を適用してください。['020', '000', '010'] の最初の2件を表示します。",
  "ordered = sorted(times) で並べ替えた後、ordered[selection] を返します。",
  "times = ['000', '010', '020']\nTIME_SELECTION = slice(0, 1)\nprint(times[TIME_SELECTION])",
  "def pick(times, selection):\n    pass\nprint(pick(['020', '000', '010'], slice(0, 2)))",
  "def pick(times, selection):\n    ordered = sorted(times)\n    return ordered[selection]\nprint(pick(['020', '000', '010'], slice(0, 2)))", "['000', '010']", "assert pick(['010', '000'], slice(None)) == ['000', '010']\nassert pick(['000'], slice(3, 4)) == []");

notebookSettingLesson("unused-setting", "この解析が読む設定を見分ける",
  "設定の効果を確かめるには、関数がその設定名を値として読んでいる場所を探します。",
  "見本の関数が読む設定は DO_SURFACE だけです。SHEAR2_MIN は乱流など別の解析向けで、この関数の処理は変えません。この練習ではコードを読み、使われる名前を自分で書き出します。文字列やコメントの中にある表記だけでは、設定の値は使われません。",
  ["fundamentals-functions", "関数の本体の読み方"], "練習の run の本体を読み、実際に参照される設定名を文字列で used にまとめてください。使う順に2件です。結果のリストを表示します。",
  "if の条件の名前に加え、return の括弧で使う名前も確認します。",
  "def run():\n    if DO_SURFACE:\n        return 'surface'\nused = ['DO_SURFACE']\nprint(used)",
  "def run():\n    # RI_REFERENCE は別の計算向け\n    if DO_CROSS:\n        return ('cross', MAKE_PNG)\n# 参照される設定名を used に入れる",
  "def run():\n    # RI_REFERENCE は別の計算向け\n    if DO_CROSS:\n        return ('cross', MAKE_PNG)\nused = ['DO_CROSS', 'MAKE_PNG']\nprint(used)", "['DO_CROSS', 'MAKE_PNG']", "assert used == ['DO_CROSS', 'MAKE_PNG']");

const notebookMockWorkflow = `# 関数のセル
def notebook_plan():
    cases = (CASE_NUMBER,) if CASE_NUMBER is not None else CASE_NUMBERS
    times = sorted(['020', '000', '010'])[TIME_SELECTION]
    tasks = []
    files = []
    for case in cases:
        for stamp in times:
            if DO_SURFACE:
                tasks.append((case, stamp, 'surface'))
                if MAKE_PNG:
                    files.append(f'{case}/surface-{stamp}.png')
            if DO_CROSS:
                tasks.append((case, stamp, 'cross'))
                if MAKE_PNG:
                    files.append(f'{case}/cross-{stamp}.png')
        if MAKE_GIF and times:
            files.append(f'{case}/frames.gif')
    return tasks, files

# 実行のセル
tasks, files = notebook_plan()
print(tasks)
print(files)`;

const notebookStarterSettings = `# 設定のセル
CASE_NUMBER = None
CASE_NUMBERS = (1, 2)
TIME_SELECTION = slice(None)
DO_SURFACE = True
DO_CROSS = True
MAKE_PNG = True
MAKE_GIF = True`;

kinacoLesson(kinacoFr, "fr-notebook-settings", "まとめ｜1ケース・1時刻で解析を試す",
  "設定のセルを編集して、模擬解析が選ぶケース・時刻・処理・保存先を確かめる。",
  '<p>設定 → 関数 → 実行の順で読みます。実際の run_case も格子とマスクを読み、選んだ時刻を1件ずつ処理し、最後に集計CSVを書きます。ここでは処理と保存名をリストに記録します。<a href="index.html?lesson=kinaco-fr-step-single-over-list">ケース指定</a>と<a href="index.html?lesson=kinaco-fr-step-slice-setting">時刻の範囲</a>を復習できます。</p>',
  "<p>ケース1の最初の時刻は '000' です。表層だけ、PNGあり、GIFなしなら、処理に (1, '000', 'surface') が1件入り、保存名は '1/surface-000.png' が1件だけです。SERIES は系列、FR_DIR は場所の設定です。nx、ny、nz は RUNINFO の格子数とそろえます。</p>",
  "最初の設定だけを書き換え、ケース2、最初の1時刻、表層だけ、PNGあり、GIFなしにしてください。処理一覧は [(2, '000', 'surface')]、保存する名前は ['2/surface-000.png'] です。",
  "CASE_NUMBER に2を指定すると一覧より優先されます。TIME_SELECTION は slice(0, 1)。DO_CROSS と MAKE_GIF は False にします。", {
    example: `CASE_NUMBER = 1
CASE_NUMBERS = (1, 2)
TIME_SELECTION = slice(0, 1)
DO_SURFACE = True
DO_CROSS = False
MAKE_PNG = True
MAKE_GIF = False

` + notebookMockWorkflow,
    starter: notebookStarterSettings + "\n\n" + notebookMockWorkflow,
    solution: notebookStarterSettings.replace("CASE_NUMBER = None", "CASE_NUMBER = 2").replace("slice(None)", "slice(0, 1)")
      .replace("DO_CROSS = True", "DO_CROSS = False").replace("MAKE_GIF = True", "MAKE_GIF = False") + "\n\n" + notebookMockWorkflow,
    expected: "[(2, '000', 'surface')]\n['2/surface-000.png']",
    checks: "assert tasks == [(2, '000', 'surface')], 'ケース、時刻、表層の指定を確認します'\nassert files == ['2/surface-000.png'], 'PNGを残してGIFを外します'"
  });
