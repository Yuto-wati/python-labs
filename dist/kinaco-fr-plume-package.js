/* research-history: plume.vertical_flux */
const plumeDemoModules = {
  "__init__.py": '"""小さなデータで実行するPython Labの練習用パッケージ。"""',
  "fr_paths.py": `from pathlib import Path

def resolve_fr_dir(fr_dir: str | Path | None = None, *, series: str | None = None) -> Path:
    directory = Path(fr_dir) if fr_dir is not None else Path('data') / (series or 'Fr')
    if not any(directory.glob('*/RUNINFO')):
        raise FileNotFoundError(directory)
    return directory

def _case_id(number):
    name = str(number)
    if name in ('0', 'const'):
        return 0
    if name not in tuple(str(n) for n in range(1, 9)):
        raise ValueError('ケースは1〜8、0、constです')
    return int(name)

def resolve_case_selection(fr_dir, case_number=None, case_numbers=None, *, control_dir=None):
    requested = (case_number,) if case_number is not None or case_numbers is None else tuple(case_numbers)
    if not requested:
        raise ValueError('ケースを1つ以上指定します')
    selected = {}
    for number in requested:
        case_id = _case_id(1 if number is None else number)
        folder = Path(fr_dir) / str(case_id)
        if case_id == 0:
            folder = Path(control_dir) if control_dir is not None else Path(fr_dir) / 'const'
        if not (folder / 'RUNINFO').is_file():
            raise FileNotFoundError(folder)
        if case_id in selected:
            raise ValueError('ケースが重複しています')
        selected[case_id] = folder
    return dict(sorted(selected.items()))

def result_path(path: str | Path, case_number: int | str) -> Path:
    parts = str(case_number).split('-')
    identifier = '-'.join(str(n) for n in sorted({_case_id(part) for part in parts}))
    path = Path(path)
    return path.with_name(f'{path.stem}_{identifier}{path.suffix}')
`,
  "salinity_budget_io.py": `from dataclasses import dataclass

@dataclass(frozen=True)
class OutputTime:
    stamp: str
    seconds: int
`,
  "vertical_flux.py": `import numpy as np

def vertical_diffusive_flux(S_cross, K_cross, wet, z_center, z_grad):
    valid = (
        wet[:-1] & wet[1:]
        & np.isfinite(S_cross[:-1]) & np.isfinite(S_cross[1:])
        & np.isfinite(K_cross[:-1]) & np.isfinite(K_cross[1:])
        & (K_cross[:-1] >= 0) & (K_cross[1:] >= 0)
    )
    dz = np.diff(z_center)
    dS_dz = np.diff(S_cross, axis=0) / dz[:, None]
    d0 = np.abs(z_grad - z_center[:-1])
    d1 = np.abs(z_center[1:] - z_grad)
    K_grad = (d1[:, None] * K_cross[:-1] + d0[:, None] * K_cross[1:]) / (d0 + d1)[:, None]
    flux = -K_grad * dS_dz
    flux[~valid] = np.nan
    return flux
`,
  "section_views.py": `from dataclasses import dataclass
import matplotlib.pyplot as plt
import numpy as np

@dataclass(frozen=True)
class SectionViews:
    nx: int
    ny: int
    nz: int
    x_index: int
    surface_index: int
    raw_dtype: str
    kinaco_python_dir: object
    run_delta_includes_metric: bool
    time_selection: slice
    grid_layout: dict
    plot_settings: dict
    shear2_min: float
    ri_reference: float
    fps: float
    figsize: tuple
    dpi: int
    contour_salinity: float
    make_png: bool
    make_gif: bool
    save_arrays: bool

    def process_variable(self, variable, views, case_dir, analysis_dir, case_number):
        field = np.load(case_dir / 'S.npy')
        for view in views:
            values = field[self.surface_index] if view == 'surface' else field[:, :, self.x_index]
            figure, axes = plt.subplots(figsize=self.figsize)
            axes.imshow(values, origin='lower', vmin=20, vmax=35)
            axes.set_title(f'{variable} {view} case {case_number}')
`
};

function plumePackageFixture({modules = ["fr_paths.py"], install = true, setup = "", imports = ""} = {}) {
  const files = {"__init__.py": plumeDemoModules["__init__.py"]};
  for (const name of modules) files[name] = plumeDemoModules[name];
  return `from pathlib import Path
import sys
${imports}
_demo_src = Path.cwd() / 'src'
_demo_package = _demo_src / 'plume'
_demo_package.mkdir(parents=True)
for _filename, _text in ${JSON.stringify(files)}.items():
    (_demo_package / _filename).write_text(_text, encoding='utf-8')

def _plume_module(name):
    return name == 'plume' or name.startswith('plume.')

_demo_prior_path = sys.path[:]
_demo_prior_modules = {name: module for name, module in sys.modules.items() if _plume_module(name)}

def _python_lab_cleanup():
    for name in tuple(sys.modules):
        if _plume_module(name):
            del sys.modules[name]
    sys.modules.update(_demo_prior_modules)
    sys.path[:] = _demo_prior_path
    for key in tuple(sys.path_importer_cache):
        if key == str(_demo_src) or key.startswith(str(_demo_src) + '/'):
            del sys.path_importer_cache[key]

for _name in _demo_prior_modules:
    del sys.modules[_name]
${install ? "sys.path.insert(0, str(_demo_src))" : ""}
${setup}`;
}

const plumeFixturePaths = plumePackageFixture({
  setup: `for _series in ('Fr', 'Fr_1'):
    for _case in ('1', '2', '3', 'const'):
        _folder = Path('data') / _series / _case
        _folder.mkdir(parents=True)
        (_folder / 'RUNINFO').write_text('練習用', encoding='utf-8')`
});
const plumeFixtureFlux = plumePackageFixture({modules: ["vertical_flux.py"], imports: "import numpy as np"});
const plumeFixtureViews = plumePackageFixture({
  modules: ["section_views.py"], imports: "import numpy as np\nimport matplotlib.pyplot as plt",
  setup: `case_dir = Path('2')
case_dir.mkdir()
analysis_dir = case_dir / 'analysis_results' / 'S'
np.save(case_dir / 'S.npy', np.array([[[34, 33], [32, 34]], [[27, 28], [29, 30]]]))
settings = dict(
    nx=2, ny=2, nz=2, x_index=1, surface_index=1, raw_dtype='>f4',
    kinaco_python_dir=None, run_delta_includes_metric=False, time_selection=slice(None),
    grid_layout={}, plot_settings={}, shear2_min=1e-10, ri_reference=0.25,
    fps=5.0, figsize=(3, 2), dpi=90, contour_salinity=32.0,
    make_png=False, make_gif=False, save_arrays=False,
)`
});

function plumeStep(id, title, goal, rule, values, task, hint, exercise) {
  kinacoLesson(kinacoFr, "fr-step-" + id, title, goal,
    '<p>' + rule + '</p><p>読む前に <a href="index.html?lesson=' + exercise.prior[0] + '">' + exercise.prior[1] + '</a> を見返せます。</p>',
    values, task, hint, exercise);
}

plumeStep("plume-package", "モジュールを収める箱としてパッケージを読む",
  "import の名前から、読むファイルの場所を判断する。",
  "ここでのパッケージは、関連するモジュールを収めたフォルダーです。研究リポジトリでは plume フォルダーに __init__.py があり、fr_paths.py が中のモジュールです。__init__.py を使わないパッケージの形もあります。",
  '<pre>src/\n  plume/\n    __init__.py\n    fr_paths.py</pre><p><code>import plume</code> で <code>plume/__init__.py</code> が読み込まれます。この実ファイルには説明文があり、下のモジュールは別々に読みます。モジュールのドットはフォルダーの階層をたどる目印です。</p>',
  "練習用の plume を読み込み、用意した print でパッケージ名と初期化ファイル名を表示してください。出力は plume __init__.py です。",
  "1行目で import に続けてパッケージの名前を書きます。", {
    prior: ["fundamentals-module-basics", "モジュールの基本"], fixture: plumeFixturePaths,
    example: "import plume.fr_paths\nprint(plume.fr_paths.__name__)",
    starter: "# パッケージを読み込む\nprint(plume.__name__, Path(plume.__file__).name)",
    solution: "import plume\nprint(plume.__name__, Path(plume.__file__).name)",
    expected: "plume __init__.py", checks: "assert plume.__path__ and Path(plume.__file__).name == '__init__.py'"
  });

plumeStep("plume-qualified-import", "モジュールをフルネームで読み込む",
  "import plume.fr_paths の後で、関数にフルネームでたどり着く。",
  "import plume.fr_paths と as なしで書くと、書いている側で使える先頭の名前は plume です。fr_paths は plume の属性になります。",
  '<table><thead><tr><th>書く形</th><th>使う名前</th><th>例</th></tr></thead><tbody><tr><td>import plume.fr_paths</td><td>plume</td><td>plume.fr_paths.result_path(...)</td></tr><tr><td>from plume.fr_paths import result_path</td><td>result_path</td><td>result_path(...)</td></tr><tr><td>from plume.vertical_flux import vertical_diffusive_flux as calculate_flux</td><td>calculate_flux</td><td>calculate_flux(S_cross, K_cross, wet, z_center, z_grad)</td></tr></tbody></table><p>見本で読むファイルは plume/fr_paths.py です。戻る値は Path で、print がそのパスを文字として表示します。</p>',
  "モジュールを読み込み、フルネームで result_path を呼び、'grid.npy' にケース2を付けて表示してください。",
  "plume から fr_paths、さらに result_path とドットでたどります。", {
    prior: ["kinaco-fr-step-plume-package", "パッケージとファイルの関係"], fixture: plumeFixturePaths,
    example: "import plume.fr_paths\nprint(plume.fr_paths.result_path('plot.png', 1))",
    starter: "# モジュールを読み込み、フルネームで呼ぶ\n",
    solution: "import plume.fr_paths\npath = plume.fr_paths.result_path('grid.npy', 2)\nprint(path)",
    expected: "grid_2.npy", checks: "assert path == Path('grid_2.npy') and 'result_path' not in globals()"
  });

plumeStep("plume-from-import", "from import で関数の名前だけを使う",
  "モジュールから選んだ関数名を、コードの中で直接呼ぶ。",
  "from に読み込むモジュール、import に欲しい関数を一つ書きます。呼び出すときは import の右の名前を使います。",
  '<p><code>from plume.fr_paths import result_path</code> を実行すると <code>result_path</code> が使えます。見本では <code>result_path("summary.csv", 1)</code> から <code>Path("summary_1.csv")</code> が戻ります。</p>',
  "result_path を直接読み込み、'map.png' とケース3を渡して保存先の名前を表示してください。",
  "呼び出しの先頭は result_path だけです。", {
    prior: ["kinaco-fr-step-plume-qualified-import", "フルネームでの読み込み"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import result_path\nprint(result_path('summary.csv', 1))",
    starter: "# result_path をこの名前で読み込む\nprint(result_path('map.png', 3))",
    solution: "from plume.fr_paths import result_path\nprint(result_path('map.png', 3))",
    expected: "map_3.png", checks: "assert result_path('test.csv', 2).name == 'test_2.csv' and 'plume' not in globals()"
  });

plumeStep("plume-import-alias", "研究Notebookの as が付いた名前を読む",
  "読み込み元の名前と、読み込んだ後に使う名前を区別する。",
  "from … import … as … と書くと、as の右がこのセルで使う名前になります。呼び出す関数の中身と引数は元と同じです。",
  '<p>鉛直拡散のNotebookは <code>vertical_diffusive_flux</code> を選び、<code>calculate_flux</code> という名前で使います。見本の <code>__name__</code> を表示すると関数自身が覚えている元の名前、<code>vertical_diffusive_flux</code> が見えます。ここではまだ計算を呼びません。</p>',
  "vertical_diffusive_flux を calculate_flux として読み込んでください。用意した行で、同じ関数が結び付いたことを表示します。",
  "from には plume.vertical_flux、import には vertical_diffusive_flux、as には calculate_flux を書きます。", {
    prior: ["kinaco-fr-step-plume-from-import", "選んだ関数の直接読み込み"], fixture: plumeFixtureFlux,
    example: "from plume.vertical_flux import vertical_diffusive_flux as flux_fn\nprint(flux_fn.__name__)",
    starter: "# Notebook と同じ別名で読み込む\nfrom plume.vertical_flux import vertical_diffusive_flux as original\nprint(calculate_flux is original)",
    solution: "from plume.vertical_flux import vertical_diffusive_flux as calculate_flux\nfrom plume.vertical_flux import vertical_diffusive_flux as original\nprint(calculate_flux is original)",
    expected: "True", checks: "assert calculate_flux is original and 'vertical_diffusive_flux' not in globals()"
  });

plumeStep("plume-import-group", "丸括弧で複数の import 名を縦に並べる",
  "同じモジュールの二つ以上の関数を、丸括弧で改行して読み込む。",
  "import の右側を丸括弧で囲むと、名前をカンマで区切り、改行して書けます。読み込まれる名前は一行で書いた場合と同じです。",
  '<p>見本では <code>resolve_fr_dir</code> と <code>result_path</code> が使えるようになります。括弧は名前の一覧をひとまとめにする目印です。ここに値を渡して関数を実行する操作はありません。</p>',
  "resolve_case_selection と result_path を from plume.fr_paths import で、丸括弧を使って一行ずつ読み込んでください。",
  "各関数名の後ろにカンマを書き、最後の行で丸括弧を閉じます。", {
    prior: ["kinaco-fr-step-plume-import-alias", "import で使える名前を整理する"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import (\n    resolve_fr_dir,\n    result_path,\n)\nprint(resolve_fr_dir.__name__, result_path.__name__)",
    starter: "# 2つの名前を括弧付きで読み込む\nprint(resolve_case_selection.__name__, result_path.__name__)",
    solution: "from plume.fr_paths import (\n    resolve_case_selection,\n    result_path,\n)\nprint(resolve_case_selection.__name__, result_path.__name__)",
    expected: "resolve_case_selection result_path", checks: "assert callable(resolve_case_selection) and callable(result_path)"
  });

plumeStep("plume-src-search", "sys.path にパッケージの親フォルダーを加える",
  "plume が見つからないときに、クローンの src を探索先へ加える。",
  "sys.path は、import がモジュールを探す場所を並べたリストです。src/plume があるときに指定するのは親の src です。insert(0, ...) はリストの位置0に加えます。",
  '<p>見本で最初の import は <code>ModuleNotFoundError</code> を起こし、<code>error.name</code> は <code>"plume"</code> です。<code>sys.path.insert(0, str(source_dir))</code> の後なら <code>plume/fr_paths.py</code> を発見できます。実Notebookは <code>PLUME_REPO_DIR</code> や作業場所から候補を探し、<code>plume/fr_paths.py</code> が存在する <code>src</code> を選びます。別の依存名がエラーに出る場合は、その依存を確認します。</p>',
  "用意された候補の中から、plume/fr_paths.py が存在する親を選んで sys.path の先頭に加えてください。import が成功し、src result_path と表示されます。",
  "候補ごとに (candidate / 'plume' / 'fr_paths.py').is_file() を調べます。文字列として先頭に加え、選んだらループを抜けます。", {
    prior: ["kinaco-fr-step-plume-package", "親フォルダーとパッケージの配置"],
    fixture: plumePackageFixture({install:false}),
    example: "try:\n    from plume.fr_paths import result_path\nexcept ModuleNotFoundError as error:\n    print(error.name)\nsource_dir = Path.cwd() / 'src'\nsys.path.insert(0, str(source_dir))\nfrom plume.fr_paths import result_path\nprint(result_path.__name__)",
    starter: "candidates = [Path.cwd() / 'analysis/src', Path.cwd() / 'src']\n# ファイルのある場所だけを探索先に加える\nfrom plume.fr_paths import result_path\nprint(Path(sys.path[0]).name, result_path.__name__)",
    solution: "candidates = [Path.cwd() / 'analysis/src', Path.cwd() / 'src']\nfor candidate in candidates:\n    if (candidate / 'plume' / 'fr_paths.py').is_file():\n        sys.path.insert(0, str(candidate))\n        break\nfrom plume.fr_paths import result_path\nprint(Path(sys.path[0]).name, result_path.__name__)",
    expected: "src result_path", checks: "assert result_path('a.png', 2).name == 'a_2.png'\nassert Path(sys.path[0]) == Path.cwd() / 'src'"
  });

plumeStep("plume-output-time", "frozen dataclass の OutputTime から時刻を読む",
  "OutputTime の二つの欄に値を渡し、作った値から秒を読み出す。",
  "クラスに @dataclass(frozen=True) が付いた OutputTime では、stamp と seconds に渡した値が属性になります。frozen=True のため、作った後に record.seconds = 3 のように同じ値の属性へ再代入すると FrozenInstanceError です。",
  '<table><thead><tr><th>書き方</th><th>見本の値</th></tr></thead><tbody><tr><td>OutputTime(stamp=..., seconds=...)</td><td>文字列の時刻名と整数の秒から一組を作る</td></tr><tr><td>record.stamp</td><td>"10"。ファイル名に使う時刻の名前</td></tr><tr><td>record.seconds</td><td>10。時刻差の計算に使う整数</td></tr></tbody></table>',
  "stamp に '20'、seconds に20を渡して record を作り、record.seconds を表示してください。",
  "record のドットの後ろに seconds と書きます。値を読むので丸括弧は要りません。", {
    prior: ["fundamentals-dataclass-frozen", "frozen=True で持ち物の入れ直しを防ぐ"],
    fixture: plumePackageFixture({modules:["salinity_budget_io.py"]}),
    example: "from plume.salinity_budget_io import OutputTime\nrecord = OutputTime(stamp='10', seconds=10)\nprint(record.stamp, record.seconds)",
    starter: "from plume.salinity_budget_io import OutputTime\n# record を作って秒を表示する",
    solution: "from plume.salinity_budget_io import OutputTime\nrecord = OutputTime(stamp='20', seconds=20)\nprint(record.seconds)",
    expected: "20", checks: "assert isinstance(record, OutputTime) and (record.stamp, record.seconds) == ('20', 20)\nassert type(record.seconds) is int"
  });

plumeStep("plume-type-hints", "str | Path | None と -> Path の意味を読む",
  "resolve_fr_dir の書式から、受け取れる値と返る値を読み分ける。",
  "引数名の後の : は型の注釈です。縦棒で型が並ぶ場合は候補のどれかです。-> Path は、呼び出しに成功したときに得られる型を示します。",
  '<p><code>fr_dir: str | Path | None = None</code> なら、文字列・Path・None のどれかを想定し、省略すると None が入ります。<code>"data/Fr"</code> を渡しても、返る値はファイルの場所を扱う <code>Path</code> です。入力値の検査は関数の中の処理が行います。用意した練習データでは、該当ケースに RUNINFO があるので探索は成功します。実コードの戻り値は絶対パスで、練習のフォルダー名は短く読めるよう data からの相対パスでそろえています。</p>',
  "resolve_fr_dir に Path('data/Fr_1') を渡して folder に入れ、用意された行で戻り値が Path であることを表示してください。",
  "ファイルの場所を表す値を丸括弧の中へ渡し、結果を変数に受け取ります。", {
    prior: ["fundamentals-type-hint-union", "引数と戻り値の型、縦棒でつなぐ候補を基礎編で読む"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import resolve_fr_dir\nfolder = resolve_fr_dir('data/Fr')\nprint(folder.name, isinstance(folder, Path))",
    starter: "from plume.fr_paths import resolve_fr_dir\nsource = Path('data/Fr_1')\n# folder を取得する\nprint(folder.name, isinstance(folder, Path))",
    solution: "from plume.fr_paths import resolve_fr_dir\nsource = Path('data/Fr_1')\nfolder = resolve_fr_dir(source)\nprint(folder.name, isinstance(folder, Path))",
    expected: "Fr_1 True", checks: "assert isinstance(folder, Path) and folder.name == 'Fr_1'\nassert resolve_fr_dir(None).name == 'Fr'"
  });

plumeStep("plume-keyword-only", "* の後ろの引数を名前付きで渡す",
  "resolve_fr_dir で系列をキーワード専用引数として指定する。",
  "関数の定義にある * より後ろの引数は、呼ぶときに名前を添えます。fr_dir は位置で渡せます。series は series='Fr_1' の形です。",
  '<p><code>resolve_fr_dir(None, "Fr_1")</code> は位置で二つの値を受けることができず TypeError になります。<code>resolve_fr_dir(series="Fr_1")</code> なら fr_dir に既定値 None、series に文字列 "Fr_1" が入り、模擬フォルダー data/Fr_1 の Path を返します。実コードの環境変数と作業場所の探索順は、先に学んだ設定編へ戻れます。</p>',
  "明示のフォルダーは省略し、series を指定して Fr 系列の Path を folder に入れ、名前を表示してください。",
  "括弧内に series='Fr' と書きます。", {
    prior: ["fundamentals-keyword-only", "単独の * より後の引数を基礎編で確かめる"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import resolve_fr_dir\nfolder = resolve_fr_dir(series='Fr_1')\nprint(folder.name)",
    starter: "from plume.fr_paths import resolve_fr_dir\n# series を名前付きで指定する\nprint(folder.name)",
    solution: "from plume.fr_paths import resolve_fr_dir\nfolder = resolve_fr_dir(series='Fr')\nprint(folder.name)",
    expected: "Fr", checks: "assert folder.name == 'Fr' and resolve_fr_dir(series='Fr_1').name == 'Fr_1'\ntry:\n    resolve_fr_dir(None, 'Fr')\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError('series は名前付きで指定します')"
  });

plumeStep("plume-result-path", "result_path の中で番号がファイル名に入る順序を読む",
  "入力にケース番号を付けた Path を予想し、実行で確かめる。",
  "result_path はファイル名を組み立て、Path を返します。ケースが複数の比較名なら番号を小さい順に並べ、同じ番号は一度だけ残します。",
  '<table><thead><tr><th>処理</th><th>例の値</th></tr></thead><tbody><tr><td>呼ぶ</td><td>path="plots/salt.png", case_number="3-1-3"</td></tr><tr><td>str と split</td><td>["3", "1", "3"]</td></tr><tr><td>重複を外して並べ替え</td><td>["1", "3"]、連結すると "1-3"</td></tr><tr><td>stem・suffix に分ける</td><td>"salt" と ".png"</td></tr><tr><td>with_name で名前を付ける</td><td>Path("plots/salt_1-3.png") が戻る</td></tr></tbody></table><p>print が戻り値を表示するだけなので、まだ保存はしていません。</p>',
  "result_path で 'figures/surface.png' にケース比較 '3-2-3' を付け、戻り値を out に入れて表示してください。",
  "第1引数が元のパス、第2引数が番号の指定です。結果には 2-3 が付きます。", {
    prior: ["kinaco-fr-step-plume-from-import", "関数の名前を読み込む"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import result_path\nout = result_path('plots/salt.png', '3-1-3')\nprint(out)",
    starter: "from plume.fr_paths import result_path\n# out を作る\nprint(out)",
    solution: "from plume.fr_paths import result_path\nout = result_path('figures/surface.png', '3-2-3')\nprint(out)",
    expected: "figures/surface_2-3.png", checks: "assert out == Path('figures/surface_2-3.png') and not out.exists()\nassert result_path('data.csv', 'const').name == 'data_0.csv'"
  });

plumeStep("plume-case-dict", "resolve_case_selection の戻り値からケースの場所を引く",
  "指定したケースを選び、整数の番号から Path を取得する。",
  "resolve_case_selection は番号をキー、フォルダーの Path を値とする辞書を作ります。case_number があれば一つだけ選びます。一覧だけなら番号順に返します。",
  '<table><thead><tr><th>この例で起きる処理</th><th>値</th></tr></thead><tbody><tr><td>一覧を読む</td><td>case_number=None、case_numbers=(3, 1)</td></tr><tr><td>番号ごとに RUNINFO を確認</td><td>data/Fr/3/RUNINFO と data/Fr/1/RUNINFO</td></tr><tr><td>番号順の辞書を返す</td><td>キーは整数1、3の順</td></tr><tr><td>辞書の3番の値を読む</td><td>selected[3] は Path("data/Fr/3")</td></tr></tbody></table><p>実コードは、定常に control_dir が明示された場合にその場所を使います。重複は ValueError、設定ファイルがない場合は FileNotFoundError です。</p>',
  "Fr_1 の一覧 (3, 1) を用意しています。case_number=2 も明示して selected を作り、用意した出力行で番号と場所を表示してください。",
  "一つの番号を優先する設定は case_number です。case_numbers にも用意済みの一覧を渡して差を確かめます。", {
    prior: ["kinaco-fr-step-single-over-list", "単一指定と一覧の優先順"], fixture: plumeFixturePaths,
    example: "from plume.fr_paths import resolve_case_selection\nselected = resolve_case_selection('data/Fr', case_numbers=(3, 1))\nprint(list(selected), selected[3])",
    starter: "from plume.fr_paths import resolve_case_selection\nbatch = (3, 1)\n# selected を作る\nprint(list(selected), selected[2])",
    solution: "from plume.fr_paths import resolve_case_selection\nbatch = (3, 1)\nselected = resolve_case_selection('data/Fr_1', case_number=2, case_numbers=batch)\nprint(list(selected), selected[2])",
    expected: "[2] data/Fr_1/2", checks: "assert selected == {2: Path('data/Fr_1/2')}\nassert list(resolve_case_selection('data/Fr', case_numbers=(3, 0, 1))) == [0, 1, 3]\ntry:\n    resolve_case_selection('data/Fr', case_numbers=(1, 1))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('重複を確認します')"
  });

plumeStep("plume-section-config", "SectionViews に表層と断面の設定を渡す",
  "S_analysis.ipynb が作る sections の中で、面を指定する値を読む。",
  "SectionViews(**settings) の ** は、辞書のキーを名前、値をその引数にして渡します。値を作った後は、sections.surface_index などで設定を読みます。",
  '<table><thead><tr><th>設定のまとまり</th><th>この練習の具体値</th></tr></thead><tbody><tr><td>nx、ny、nz と面の番号</td><td>格子は各方向2。surface_index=1 は上の層、x_index=1 は右端の列。</td></tr><tr><td>raw_dtype、kinaco_python_dir、run_delta_includes_metric、time_selection</td><td>元の解析向けのファイル・格子・時刻の設定。ここでは >f4、None、False、slice(None)。</td></tr><tr><td>grid_layout、plot_settings、shear2_min、ri_reference</td><td>格子・描画の辞書は {}。乱流・Ri の条件は 1e-10 と 0.25。</td></tr><tr><td>fps、figsize、dpi、contour_salinity</td><td>5.0、(3, 2)、90、32.0。</td></tr><tr><td>make_png、make_gif、save_arrays</td><td>すべて False。演習の図は出力欄で見ます。</td></tr></tbody></table>',
  "用意された settings から SectionViews を作り、表層と断面の位置番号を用意した順に表示してください。",
  "辞書を引数の一覧として渡す形は SectionViews(**settings) です。", {
    prior: ["kinaco-fr-step-plume-output-time", "dataclass の値と属性"], fixture: plumeFixtureViews,
    example: "from plume.section_views import SectionViews\nsections = SectionViews(**settings)\nprint(sections.nx, sections.nz)",
    starter: "from plume.section_views import SectionViews\n# sections を作る\nprint(sections.surface_index, sections.x_index)",
    solution: "from plume.section_views import SectionViews\nsections = SectionViews(**settings)\nprint(sections.surface_index, sections.x_index)",
    expected: "1 1", checks: "assert isinstance(sections, SectionViews) and sections.x_index == 1\nassert sections.make_png is False"
  });

plumeStep("plume-shared-flux", "自作の −K×勾配を共通関数の配列へつなぐ",
  "研究コードと同じ引数で鉛直拡散フラックスの配列を受け取る。",
  "S_cross と K_cross は、行が高さ、列が横位置です。上下2セルがともに水で塩分と拡散係数が有限、拡散係数が0以上の場所だけで −K×勾配 を使います。結果の行数は元より1少なくなります。",
  '<table><thead><tr><th>順序</th><th>見本の左列で実際に使う値</th></tr></thead><tbody><tr><td>塩分勾配</td><td>中心 −2m と0m、塩分34と30から (30−34)÷2=−2</td></tr><tr><td>拡散係数を内挿</td><td>z_grad は −1.5m。下の中心から0.5m、上から1.5m。下1、上3なら (1.5×1＋0.5×3)÷2=1.5</td></tr><tr><td>上向きの量</td><td>−1.5×(−2)=3.0。右列は上が陸なので NaN が戻る</td></tr></tbody></table><p>この練習の計算関数は研究版と同じ式で動きます。print は返った配列をリストに直して表示します。</p>',
  "S_cross、K_cross、wet、z_center、z_grad を、別名 calculate_flux にこの順で渡してください。見本と違い練習の高さは中央で、左列は2.0、右列は負の拡散係数により NaN です。",
  "別名を呼び、配列の戻り値を flux に入れます。", {
    prior: ["kinaco-fr-step-flux-sign", "自分で −K×勾配 を書く"], fixture: plumeFixtureFlux,
    example: "from plume.vertical_flux import vertical_diffusive_flux as calculate_flux\nS_cross = np.array([[34., 30.], [30., 32.]])\nK_cross = np.array([[1., 2.], [3., 2.]])\nwet = np.array([[True, True], [True, False]])\nz_center = np.array([-2., 0.])\nz_grad = np.array([-1.5])\nflux = calculate_flux(S_cross, K_cross, wet, z_center, z_grad)\nprint(flux.tolist())",
    starter: "from plume.vertical_flux import vertical_diffusive_flux as calculate_flux\nS_cross = np.array([[36., 30.], [32., 32.]])\nK_cross = np.array([[0., -1.], [2., 2.]])\nwet = np.ones((2, 2), dtype=bool)\nz_center = np.array([-2., 0.])\nz_grad = np.array([-1.])\n# flux を取得する\nprint(flux.tolist())",
    solution: "from plume.vertical_flux import vertical_diffusive_flux as calculate_flux\nS_cross = np.array([[36., 30.], [32., 32.]])\nK_cross = np.array([[0., -1.], [2., 2.]])\nwet = np.ones((2, 2), dtype=bool)\nz_center = np.array([-2., 0.])\nz_grad = np.array([-1.])\nflux = calculate_flux(S_cross, K_cross, wet, z_center, z_grad)\nprint(flux.tolist())",
    expected: "[[2.0, nan]]", checks: "assert flux.shape == (1, 2) and np.isclose(flux[0, 0], 2)\nassert np.isnan(flux[0, 1])"
  });

const plumeSectionCell = `def process_salinity_views(case_dir, analysis_dir, case_number):
    if DO_SURFACE:
        sections.process_variable("S", ("surface",), case_dir, analysis_dir, case_number)
    if DO_CROSS:
        sections.process_variable("S", ("cross",), case_dir, analysis_dir, case_number)

result = process_salinity_views(case_dir, analysis_dir, 2)
axes = plt.gcf().axes[0]
print(axes.get_title())
print(axes.images[0].get_array().tolist())
print(result)`;
const plumeSectionSetup = "from plume.section_views import SectionViews\nsections = SectionViews(**settings)\n";
kinacoLesson(kinacoFr, "fr-plume-reading", "まとめ｜S_analysis.ipynb の塩分を描くセルを読む",
  "設定済みの sections に引数を渡し、断面が描かれるまでの流れをたどる。",
  '<p>研究版 <code>S_analysis.ipynb</code> の SectionViews を作るセルと、<code>process_salinity_views</code> を定義するセルを使います。後ろに合成ケース2を渡す呼び出しを足しました。<a href="index.html?lesson=kinaco-fr-step-plume-section-config">SectionViews の設定</a>を確認できます。</p>',
  '<table><thead><tr><th>コードで起きること</th><th>この例の値</th></tr></thead><tbody><tr><td>import → SectionViews</td><td>sections に、各方向2セルで surface_index=1、x_index=1 の設定が入る。</td></tr><tr><td>関数が受け取る値</td><td>case_dir は Path("2")、analysis_dir は Path("2/analysis_results/S")、case_number は整数2。</td></tr><tr><td>True の側だけメソッドを呼ぶ</td><td>variable は "S"、views は ("surface",) または ("cross",)。後ろのカンマは要素1個のタプルを作る。</td></tr><tr><td>読む面と描画</td><td>表層は上の行列 [[27,28],[29,30]]。断面は x=1 だけを取り出すので [[33,34],[28,30]]。試作用の SectionViews は読み出した面を imshow で表示する。</td></tr><tr><td>値と表示</td><td>メソッドが図を作り、関数の戻り値は None。print は図の表題と配列を確認用に別に表示する。</td></tr></tbody></table>',
  "設定欄を埋めて断面だけを描いてください。図は1枚で、表示は S cross case 2、[[33, 34], [28, 30]]、None の順になります。",
  "DO_SURFACE は False、DO_CROSS は True。二つの if はそれぞれ設定を調べます。", {
    fixture: plumeFixtureViews,
    example: plumeSectionSetup + "DO_SURFACE = True\nDO_CROSS = False\n\n" + plumeSectionCell,
    starter: plumeSectionSetup + "# 表層と断面の設定をここに書く\n\n" + plumeSectionCell,
    solution: plumeSectionSetup + "DO_SURFACE = False\nDO_CROSS = True\n\n" + plumeSectionCell,
    expected: "S cross case 2\n[[33, 34], [28, 30]]\nNone",
    checks: "assert DO_SURFACE is False and DO_CROSS is True\nassert len(plt.get_fignums()) == 1 and result is None\nassert axes.get_title() == 'S cross case 2'\nassert axes.images[0].get_array().tolist() == [[33, 34], [28, 30]]"
  });
