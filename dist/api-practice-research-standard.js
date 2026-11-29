const researchStandardPractices = Object.create(null);

function addResearchPractice(entries, name, kind, purpose, inputs, rule, exercise) {
  const {example, result, solution, hole, expected, task, hint, fixture, link} = exercise;
  const padding = hole?.match(/^[ \t]*/)[0] ?? "";
  const starter = exercise.starter ?? solution.replace(hole, padding + "...  # ここを埋める");
  if (starter === solution) throw new Error("練習用コードに空欄がありません " + name);
  entries[name] = {
    kind, goal: purpose, purpose, inputs, intro: rule, result,
    task: task + " 結果は用意された print(answer) で表示します。", hint,
    example: example + "\nprint(answer)", starter: starter + "\nprint(answer)",
    solution: solution + "\nprint(answer)", output: result, expected, fixture, link,
    reading: exercise.reading, source: exercise.source, prerequisites: exercise.prerequisites,
    checks: "assert str(answer) == " + JSON.stringify(expected) + ", '課題で指定した結果を確認します'" +
      (exercise.verify ? "\n" + exercise.verify : "")
  };
}

const standardResearch = (...args) => addResearchPractice(researchStandardPractices, ...args);

standardResearch("dataclasses.dataclass", "function", "注釈を付けた設定名から、値を受け取るクラスを作る。",
  [["frozen=True", "作った値のフィールドへの再代入を禁じます。"]],
  "通常は __init__ を自分で書きます。@dataclass はクラスの定義の直上に置く指定で、注釈付きの項目から __init__ を作ります。見本では Layout(3) の3が nx に入ります。入れ物の中にリストがある場合、frozen はそのリストの操作まで禁止しません。",
  {
    example: "from dataclasses import dataclass, FrozenInstanceError\n@dataclass(frozen=True)\nclass Layout:\n    nx: int\nlayout = Layout(3)\ntry:\n    layout.nx = 4\nexcept FrozenInstanceError:\n    answer = layout.nx",
    result: "3",
    solution: "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Storage:\n    folder: str\nstorage = Storage(folder='case-2')\nanswer = storage.folder",
    hole: "@dataclass(frozen=True)", expected: "case-2",
    task: "folder を指定して作れ、後から属性を再代入できない Storage を完成させてください。",
    hint: "class の直上に @dataclass(frozen=True) を置きます。",
    verify: "assert Storage.__dataclass_params__.frozen",
    link: ["fundamentals-classes", "クラスと __init__"]
  });

standardResearch("dataclasses.field", "function", "一つの属性を、データクラスの表示と比較から外す。",
  [["repr=False", "作られた repr の表示から外します。"], ["compare=False", "作られた等値比較から外します。"]],
  "フィールドはクラスが初めに受け取る項目です。field は指定を渡す道具です。見本では異なる z を持つ二つの Layout を比べても、name が同じなので True です。z 自体は引き続き読み取れます。",
  {
    example: "from dataclasses import dataclass, field\n@dataclass\nclass Layout:\n    name: str\n    z: list = field(repr=False, compare=False)\nanswer = (repr(Layout('Fr', [1])), Layout('Fr', [1]) == Layout('Fr', [2]))",
    result: '("Layout(name=\'Fr\')", True)',
    solution: "from dataclasses import dataclass, field\n@dataclass\nclass Storage:\n    path: str\n    samples: list = field(repr=False, compare=False)\nfirst = Storage('case', [1])\nsecond = Storage('case', [2])\nanswer = ('samples=' in repr(first), first == second, second.samples)",
    hole: "samples: list = field(repr=False, compare=False)", expected: "(False, True, [2])",
    task: "samples を表示と比較の両方から外すように指定してください。",
    hint: "型注釈の後に = field(...) を書き、二つの名前付き引数を指定します。",
    verify: "assert Storage.__dataclass_fields__['samples'].compare is False"
  });

const regionSetup = "from dataclasses import dataclass, asdict\n@dataclass\nclass Region:\n    nx: int\n@dataclass\nclass Layout:\n    region: Region\n";
standardResearch("dataclasses.asdict", "function", "入れ子のデータクラスを辞書へ変換する。",
  [["obj", "作ってあるデータクラスの値。Layout(Region(3)) なら region も辞書になります。"]],
  "属性名をキーにします。入れ子にあるデータクラスもたどって辞書に変えます。通常のクラスを渡すと TypeError です。辞書ならキーで引いたり、値がJSON対応型ならJSONに保存したりできます。",
  {
    example: regionSetup + "answer = asdict(Layout(Region(3)))", result: "{'region': {'nx': 3}}",
    solution: regionSetup + "layout = Layout(Region(5))\nanswer = asdict(layout)",
    hole: "answer = asdict(layout)", expected: "{'region': {'nx': 5}}",
    task: "layout を辞書に変え、answer に入れてください。region の内側も辞書にします。",
    hint: "asdict に layout を渡します。"
  });

const fluxSetup = "from dataclasses import dataclass, replace\n@dataclass(frozen=True)\nclass Flux:\n    value: int\n    path: str = ''\n";
standardResearch("dataclasses.replace", "function", "指定した項目を差し替えた、新しいデータクラスの値を作る。",
  [["obj", "もとにする値。"], ["path=...", "新しい値に与える項目を、名前と値で指定します。"]],
  "元の値はそのままです。見本の original.path は空の文字列のままで、changed.path だけが 'one.bin' です。フィールドにない名前を渡すと TypeError です。",
  {
    example: fluxSetup + "original = Flux(6)\nchanged = replace(original, path='one.bin')\nanswer = (original.path, changed.path, changed.value)", result: "('', 'one.bin', 6)",
    solution: fluxSetup + "original = Flux(9)\nchanged = replace(original, path='case-2.bin')\nanswer = (original.path, changed.path, changed.value)",
    hole: "changed = replace(original, path='case-2.bin')", expected: "('', 'case-2.bin', 9)",
    task: "値9を保ったまま、保存先だけ case-2.bin の新しい Flux を作ってください。",
    hint: "replace(original, path='case-2.bin') の戻り値を changed に入れます。",
    verify: "assert original is not changed"
  });

standardResearch("uuid.uuid4", "function", "解析の実行ごとに違う識別名を作る。",
  [["()", "引数なしでランダムな UUID を作ります。"], [".hex", "UUID をハイフンなしの32文字にします。[:8] なら最初の8文字です。"]],
  "UUID は見分けるための番号です。全体の文字列を短くすると、偶然同じ先頭になる可能性が上がります。練習では番号そのものに代え、接頭辞と文字数を確かめます。",
  {
    example: "from uuid import uuid4\nuid = uuid4()\nanswer = (uid.version, len(uid.hex), len(uid.hex[:8]))", result: "(4, 32, 8)",
    solution: "from uuid import uuid4\nuid = uuid4()\nrun_id = f'run-002-{uid.hex[:8]}'\nanswer = (run_id.startswith('run-002-'), len(run_id))",
    hole: "uid = uuid4()", expected: "(True, 16)",
    task: "uuid4 を呼んで uid に入れ、時刻002の実行名を作れるようにしてください。",
    hint: "uuid4() は引数なしで呼びます。続く行が .hex の先頭8文字を名前に使います。",
    verify: "assert run_id == 'run-002-' + uid.hex[:8]"
  });

standardResearch("numbers.Integral", "class", "PythonとNumPyの整数を受け取り、真偽値を除外する。",
  [["isinstance(value, Integral)", "整数の仲間か判定します。True と False もこの判定に入ります。"]],
  "int だけで調べると NumPy の整数を含められません。見本では 4 と np.int64(5) が通り、True と 4.0 は除外されます。真偽値は isinstance(value, bool) で別に調べます。",
  {
    example: "from numbers import Integral\nimport numpy as np\nvalues = [4, np.int64(5), True, 4.0]\nanswer = [int(v) for v in values if isinstance(v, Integral) and not isinstance(v, bool)]", result: "[4, 5]",
    solution: "from numbers import Integral\nimport numpy as np\nvalues = [False, np.int32(2), 8, 7.0]\nanswer = [int(v) for v in values if isinstance(v, Integral) and not isinstance(v, bool)]",
    hole: "answer = [int(v) for v in values if isinstance(v, Integral) and not isinstance(v, bool)]", expected: "[2, 8]",
    task: "整数だけを元の順に選び、表示をそろえるため int に直して answer に入れてください。",
    hint: "内包表記の if で Integral に含まれることと bool の除外を and でつなげます。"
  });
