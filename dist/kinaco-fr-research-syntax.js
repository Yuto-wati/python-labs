const frResearchRevision = "da068054a1ce2f7ca8b52e3633807eef3d5ab3ba";
const researchSyntaxCatalog = Object.create(null);

function researchSyntaxStep({id, title, rule, values, prior, file, lines, api, task, hint, before = "", fragment, after, expected, checks, demo, fixture = "", notebook}) {
  const source = file.startsWith("plume/")
    ? "experiments/Fr/analysis/src/" + file : file;
  const url = "https://github.com/Yuto-wati/river-plume-research/blob/" + frResearchRevision + "/" + source + "#" + lines;
  const lessonId = "kinaco-fr-step-" + id;
  for (const [name, kind] of api) researchSyntaxCatalog[name] = {kind, purpose: rule, id: lessonId, url};
  const sourceLabel = "研究コードの " + file + " " + lines.replaceAll("L", "").replace("-", "〜") + " 行目";
  const indent = fragment.match(/^[ \t]*/)[0];
  frAnalysisStep(id, title, rule, values + ' <a href="' + url + '">' + sourceLabel + '</a>。',
    prior, task + " 出力は " + expected + " です。", hint, {
      fixture, notebook, example: demo,
      starter: before + indent + "# ここを埋める\n" + after,
      solution: before + fragment + "\n" + after,
      expected, checks
    });
}

researchSyntaxStep({
  id:"grammar-counter", title:"Counterで同じ種類の個数を数える",
  rule:"Counter に種類名を並べたリストを渡すと、名前をキー、現れた回数を値にする入れ物ができます。",
  values:"見本は ['fresh', 'salt', 'fresh']。最初は fresh が1、次に salt が1、最後に fresh が2になります。存在しない名前を角括弧で読むと0です。研究コードの counts は同じように放出時刻別の粒子数を持ちます。",
  prior:["fundamentals-dict-key-loop","辞書のキーと値"], file:"plume/particles.py", lines:"L82-L91", api:[["collections.Counter","class"]],
  task:"particles を種類ごとに数え、counts に入れてください。", hint:"Counter(particles) の戻り値を counts に結び付けます。",
  before:"from collections import Counter\nparticles = ['salt', 'fresh', 'salt', 'salt']\n",
  fragment:"counts = Counter(particles)", after:"print(counts['salt'], counts['fresh'], counts['unknown'])",
  expected:"3 1 0", checks:"assert isinstance(counts, Counter) and counts == {'salt': 3, 'fresh': 1}",
  demo:"from collections import Counter\ncounts = Counter(['fresh', 'salt', 'fresh'])\nprint(dict(counts), counts['unknown'])"
});

researchSyntaxStep({
  id:"grammar-defaultdict", title:"初めてのグループに空リストを作る",
  rule:"defaultdict(list) は、存在しないキーを角括弧で初めて読んだときに list() を呼び、その空リストをキーに登録します。",
  values:"見本では grouped[1] が初めて読むキーなので [] が作られ、7を追加します。grouped[2] は独立したリストです。普通の辞書で同じ読み方をしてキーが未登録なら KeyError です。研究コードの grouped は放出番号ごとに値を集めます。",
  prior:["fundamentals-mapping","辞書で値をまとめる"],file:"plume/particles.py",lines:"L194-L199",api:[["collections.defaultdict","class"]],
  task:"grouped を作る行を埋め、値を放出番号別に集めてください。",hint:"丸括弧には、呼び出す前の list を入れます。",
  before:"from collections import defaultdict\nrows = [(2, 11), (4, 30), (2, 12)]\n",fragment:"grouped = defaultdict(list)",
  after:"for release, particle in rows:\n    grouped[release].append(particle)\nprint(dict(grouped))",expected:"{2: [11, 12], 4: [30]}",
  checks:"assert isinstance(grouped, defaultdict) and grouped[2] == [11, 12] and grouped[2] is not grouped[4]",
  demo:"from collections import defaultdict\ngrouped = defaultdict(list)\ngrouped[1].append(7)\ngrouped[2].append(8)\nprint(dict(grouped))"
});

researchSyntaxStep({
  id:"grammar-bisect", title:"同じ値の右側に入る位置を求める",
  rule:"並べた値に bisect_right を使うと、同じ値のすべてより右に挿入する位置番号が返ります。",
  values:"[10, 20, 20, 30] の20は番号1、2にあります。挿入位置は3です。配列で同じ規則は np.searchsorted に side='right' を渡します。研究コードの assign_release は既定の左側を使い、実際の放出選びでは左右を比較します。bisect_right は消失時刻をどこまで数えたかに使われます。",
  prior:["kinaco-fr-step-zone-offshore","境界と位置番号"],file:"plume/particles.py",lines:"L61-L76",api:[["bisect.bisect_right","function"]],
  task:"時刻20を挿入する位置を、bisect_right と NumPy でそれぞれ求めてください。",hint:"NumPy側の名前付き引数は side='right' です。",
  before:"from bisect import bisect_right\nimport numpy as np\nstamps = [0, 10, 20, 20, 40]\n",
  fragment:"cursor = bisect_right(stamps, 20)\nother = np.searchsorted(stamps, 20, side='right')",
  after:"print(cursor, other)", expected:"4 4", checks:"assert cursor == int(other) == 4 and bisect_right(stamps, 41) == len(stamps)",
  demo:"from bisect import bisect_right\nimport numpy as np\nstamps = [10, 20, 20, 30]\nprint(bisect_right(stamps, 20), np.searchsorted(stamps, 20, side='right'))"
});

researchSyntaxStep({
  id:"grammar-mapping-proxy", title:"設定を読み取り専用の対応表にする",
  rule:"MappingProxyType に辞書を渡すと、キーで読める窓口ができます。その窓口から代入すると TypeError です。",
  values:"見本で source['Fr'] を3に変えると view['Fr'] も3になります。窓口は同じ辞書を見るためです。研究コードは dict(...) で新しい辞書を作ってから窓口を作り、元の辞書の変更が設定に届かないようにします。",
  prior:["fundamentals-references","同じ値を指す名前"],file:"plume/fr_comparison.py",lines:"L90-L95",api:[["types.MappingProxyType","class"]],
  task:"raw の浅いコピーを読み取り専用で見る frozen を作ってください。",hint:"dict(raw) を作り、MappingProxyType に渡します。",
  before:"from types import MappingProxyType\nraw = {'Fr': 2}\n",fragment:"frozen = MappingProxyType(dict(raw))",
  after:"raw['Fr'] = 3\nprint(frozen['Fr'], raw['Fr'])",expected:"2 3",
  checks:"assert isinstance(frozen, MappingProxyType) and frozen['Fr'] == 2\ntry:\n    frozen['Fr'] = 5\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError('読み取り専用です')",
  demo:"from types import MappingProxyType\nsource = {'Fr': 1}\nview = MappingProxyType(source)\nsource['Fr'] = 3\nprint(view['Fr'])"
});

researchSyntaxStep({
  id:"grammar-default-factory", title:"fieldの既定値を作る関数を渡す",
  rule:"field(default_factory=関数) は、引数を省略した場合に、インスタンスごとにその関数を呼んで値を作ります。",
  values:"見本では field に lambda を渡します。Settings() を作る時点で slice(1, 3) が返り、[0, 10, 20, 30] の番号1、2が選ばれます。研究の time_selection は slice(None) なので初期状態で全時刻を選びます。",
  prior:["fundamentals-dataclass-basic","データクラスが作る初期化を読む"],file:"plume/fr_comparison.py",lines:"L39-L53",api:["dataclasses.field"],
  task:"省略時に最初の2件を選ぶ selection を定義し、Settings() でその範囲を使ってください。",hint:"field(default_factory=lambda: slice(0, 2)) と書きます。",
  before:"from dataclasses import dataclass, field\n@dataclass\nclass Settings:\n    pass\n",
  fragment:"    selection: slice = field(default_factory=lambda: slice(0, 2))",after:"settings = Settings()\nprint([10, 20, 30][settings.selection])",
  expected:"[10, 20]",checks:"assert settings.selection == slice(0, 2) and Settings(slice(None)).selection == slice(None)",
  demo:"from dataclasses import dataclass, field\n@dataclass\nclass Settings:\n    selection: slice = field(default_factory=lambda: slice(1, 3))\nprint([0, 10, 20, 30][Settings().selection])"
});

researchSyntaxStep({
  id:"grammar-class-factory",title:"クラスメソッドで値の別の作り方を用意する",
  rule:"@classmethod が付くと、最初の引数 cls に呼び出したクラスが入ります。@staticmethod はクラスを自動で受け取りません。",
  values:"見本の Grid.from_size(3) では cls に Grid、size に3が入り、cls(3) で Grid の値が戻ります。研究コードの FixedReferenceCase.open は入力を整えてから cls(...) を実行する別の入口です。",
  prior:["fundamentals-classmethod-basic","呼び出したクラスを cls で受け取る"],file:"plume/salinity_budget_io.py",lines:"L212-L245",api:["builtins.classmethod"],
  task:"Select.first(size) が、先頭から size 件を表す slice を持つ Select を作るようにしてください。",hint:"本体から cls(slice(0, size)) を返します。",
  before:"from dataclasses import dataclass\n@dataclass\nclass Select:\n    span: slice\n    @classmethod\n    def first(cls, size):\n        pass\n",
  fragment:"        return cls(slice(0, size))",after:"choice = Select.first(2)\nprint([4, 8, 12][choice.span])",
  expected:"[4, 8]",checks:"assert isinstance(choice, Select) and Select.first(0).span.stop == 0",
  demo:"from dataclasses import dataclass\n@dataclass\nclass Grid:\n    nx: int\n    @classmethod\n    def from_size(cls, size):\n        return cls(size)\nprint(Grid.from_size(3).nx)"
});

researchSyntaxStep({
  id:"grammar-structured-dtype",title:"NumPyの構造化dtypeから欄を名前で読む",
  rule:"構造化dtypeは、一つの記録を名前付きの欄に分けます。欄の名前で、全記録のその欄を取り出せます。",
  values:"見本の id は各粒子の整数、cell は3個の整数の配列です。'>i8' はビッグエンディアンで8バイトの符号付き整数です。('cell', '>i4', (3,)) は4バイト整数3個の欄を定義します。研究コードの PARTICLE_DTYPE はさらに座標や年齢の欄を持ちます。",
  prior:["kinaco-binary","バイト列と型情報"],file:"plume/particles.py",lines:"L16-L25",api:[],
  task:"records の全粒子から cell の欄を読み、cells に入れてください。",hint:"角括弧に文字列 'cell' を入れて、名前で選びます。",
  before:"import numpy as np\ndtype = np.dtype([('id', '>i8'), ('cell', '>i4', (3,))])\nrecords = np.array([(8, (2, 1, 0)), (9, (3, 4, 5))], dtype=dtype)\n",
  fragment:"cells = records['cell']",after:"print(cells.tolist())",expected:"[[2, 1, 0], [3, 4, 5]]",
  checks:"assert cells.shape == (2, 3) and cells[1, 0] == 3",
  demo:"import numpy as np\ndtype = np.dtype([('id', '>i8'), ('cell', '>i4', (3,))])\nrecords = np.array([(7, (1, 0, 2))], dtype=dtype)\nprint(records['id'].tolist(), records['cell'].tolist())"
});

researchSyntaxStep({
  id:"grammar-filename-regex",title:"ファイル名全体が時刻の形と合うか調べる",
  rule:"re.fullmatch は文字列全体が形に合えば一致の値を返し、違えば None を返します。丸括弧で囲んだ部分は group(1) などで読めます。",
  values:"見本では '0000002_000030' の前半7桁と後半6桁が一致します。後ろに .bak が付くと全体一致は失敗します。研究コードは最初に形を調べ、時刻部分は別の計算に渡します。",
  prior:["api:re.Match.groups","一致した値から括弧内を読む"],file:"plume/particles.py",lines:"L131-L138",api:[],
  task:"時刻名 stamp を調べ、1番目のグループを表示する用意をしてください。",hint:"re.fullmatch(pattern, stamp) を呼び、戻り値を match に受け取ります。",
  before:String.raw`import re
pattern = r"(\d{7})_(\d{6})"
stamp = '0000004_120000'
`,fragment:"match = re.fullmatch(pattern, stamp)",after:"print(match.group(1))",expected:"0000004",
  checks:"assert match.group(2) == '120000' and re.fullmatch(pattern, stamp + '.bak') is None",
  demo:String.raw`import re
pattern = r"(\d{7})_(\d{6})"
print(re.fullmatch(pattern, '0000002_000030').groups())`
});

researchSyntaxStep({
  id:"grammar-toml-values",title:"TOMLの値を設定の辞書に読む",
  rule:"tomllib.loads は TOML の文字列を辞書にします。ファイルを開いた結果を渡すときは tomllib.load を使います。",
  values:"見本で peak_fr_from_plot = 1.25 の右辺は小数として読まれます。研究の spec にファイルがあるときは、その中身の文字列を loads で読み、peak_fr_from_plot の値を前回の値として使います。",
  prior:["api:tomllib.load","TOMLのファイルを直接読む"],file:"plume/fr_comparison.py",lines:"L542-L546",api:[],
  task:"text を TOML として読み、previous に保存済みのピーク値を入れてください。",hint:"loads に文字列を入れた結果は辞書です。キーは peak_fr_from_plot です。",
  before:"import tomllib\ntext = 'peak_fr_from_plot = 1.75'\n",fragment:"previous = tomllib.loads(text)['peak_fr_from_plot']",
  after:"print(previous)",expected:"1.75",checks:"assert isinstance(previous, float) and previous == 1.75",
  demo:"import tomllib\nvalues = tomllib.loads('peak_fr_from_plot = 1.25')\nprint(values['peak_fr_from_plot'])"
});

researchSyntaxStep({
  id:"grammar-calendar-date",title:"dateで暦上の一日を表す",
  rule:"date(年, 月, 日) は時刻を含まない暦の日付を作ります。存在しない日を渡すと ValueError です。",
  values:"2024年はうるう年です。その年の最後の日の timetuple().tm_yday は、1月1日を1とした366です。研究コードは、この数までをその年の有効な日番号として使います。",
  prior:["api:datetime.datetime.now","日時と時間帯"],file:"experiment-settings/Fr_2/summarize_settings.py",lines:"L48-L51",api:[["datetime.date","class"]],
  task:"2025年の12月31日を end に入れて、その年の最後の日番号を表示してください。",hint:"date に年、月、日の順で整数を渡します。",
  before:"from datetime import date\n",fragment:"end = date(2025, 12, 31)",after:"print(end.timetuple().tm_yday)",
  expected:"365",checks:"assert end.year == 2025 and date(2024, 12, 31).timetuple().tm_yday == 366",
  demo:"from datetime import date\nlast_day = date(2024, 12, 31)\nprint(last_day.timetuple().tm_yday)"
});

kinacoLesson(kinacoFr, "fr-research-syntax", "まとめ｜粒子を種類ごとに数えて固定する",
  "粒子IDと種類の構造化配列から、種類ごとの個数を持つ読み取り専用の対応表を作る。",
  '<p>研究の粒子記録を、粒子IDと種類の二欄に絞った演習です。<a href="index.html?lesson=kinaco-fr-step-grammar-structured-dtype">構造化dtype</a>、<a href="index.html?lesson=kinaco-fr-step-grammar-counter">数え上げ</a>、<a href="index.html?lesson=kinaco-fr-step-grammar-mapping-proxy">読み取り専用にする</a>を使います。</p>',
  '<p>見本はID10、20、30の種類が1、2、1なので、1の個数は2、2の個数は1です。種類を表す名前付き整数は既存の<a href="index.html?lesson=api-lesson&amp;api=enum.IntEnum">IntEnum</a>、設定の写しは<a href="index.html?lesson=api-lesson&amp;api=dataclasses.replace">dataclasses.replace</a>で練習できます。研究では水柱の分類にIntEnumを使い、読み込んだ淡水流束にパスだけ追加するときはreplaceを使います。</p>',
  'records から種類の欄を取り出し、個数を数え、書き換えられない表 grouped を作ってください。種類2が3個、種類3が1個です。',
  "records['category'] を Counter に渡します。数えた結果を dict で新しい辞書にし、MappingProxyType に渡します。", {
    example:"import numpy as np\nfrom collections import Counter\nfrom types import MappingProxyType\nrecords = np.array([(10, 1), (20, 2), (30, 1)], dtype=[('id', '>i8'), ('category', '>i4')])\ngrouped = MappingProxyType(dict(Counter(records['category'].tolist())))\nprint(dict(grouped))",
    starter:"import numpy as np\nfrom collections import Counter\nfrom types import MappingProxyType\nrecords = np.array([(10, 2), (20, 2), (30, 3), (40, 2)], dtype=[('id', '>i8'), ('category', '>i4')])\n# 種類の欄を数え、grouped を作る\nprint(dict(grouped))",
    solution:"import numpy as np\nfrom collections import Counter\nfrom types import MappingProxyType\nrecords = np.array([(10, 2), (20, 2), (30, 3), (40, 2)], dtype=[('id', '>i8'), ('category', '>i4')])\ncategories = records['category'].tolist()\ncounts = Counter(categories)\ngrouped = MappingProxyType(dict(counts))\nprint(dict(grouped))",
    expected:"{2: 3, 3: 1}", checks:"assert isinstance(grouped, MappingProxyType) and grouped == {2: 3, 3: 1}"
  });
