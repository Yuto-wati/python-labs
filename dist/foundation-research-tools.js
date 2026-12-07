const researchToolLessons = [
  {
    "id": "research-itertools-groupby",
    "prior": [
      "dict-group",
      "辞書で同じキーの記録をまとめる"
    ],
    "title": "groupby() で、同じ値が続く区間をまとめる",
    "goal": "観測地点が切り替わるたびに、続いた記録の件数を数える",
    "rule": "groupby(並び) は、同じ値が隣り合って続く区間ごとに、値とその区間の取り出し口を一組ずつ渡します。区間の中身は、次の区間に進む前に list() などで取り出します。",
    "compare": "<code>['岬', '河口', '岬']</code> は、地点が変わるたびに区切ると三つの区間です。地点をキーにした辞書なら、離れた二つの「岬」も同じキーに入ります。",
    "trace": "見本は「河口」「河口」を最初の区間にします。「沖」で二つ目の区間に移ります。最後に戻ってきた「河口」は三つ目の区間です。",
    "question": "同じ値「沖」が三つ続くだけの並びなら、区間はいくつできますか？",
    "prediction": "一つです。その区間から「沖」を三回取り出せます。",
    "task": "stations は船が通った地点の記録です。groupby() で地点が続く区間ごとに、地点名と件数を表示してください。出力は「港 1」「沖 2」「港 2」の三行です。",
    "hint": "for station, records in groupby(stations): で一組ずつ読み、ループの内側で len(list(records)) を求めます。",
    "demo": "from itertools import groupby\n\nstations = ['河口', '河口', '沖', '河口']\nfor station, records in groupby(stations):\n    print(station, len(list(records)))",
    "demoOutput": "河口 2\n沖 1\n河口 1",
    "input": "from itertools import groupby\n\nstations = ['港', '沖', '沖', '港', '港']\n",
    "solution": "from itertools import groupby\n\nstations = ['港', '沖', '沖', '港', '港']\nfor station, records in groupby(stations):\n    print(station, len(list(records)))",
    "output": "港 1\n沖 2\n港 2",
    "api": [
      [
        "itertools.groupby",
        "class"
      ]
    ]
  },
  {
    "id": "research-itertools-chain",
    "prior": [
      "yield-from",
      "並びから値を一つずつ渡す"
    ],
    "title": "chain() で、複数の並びを順に読む",
    "goal": "日ごとに分かれた観測番号を、一つの for で順に取り出す",
    "rule": "chain(一つ目, 二つ目, ...) は、一つ目の並びから値を一つずつ取り出し、読み終わると二つ目へ進む取り出し口を作ります。",
    "compare": "<code>[1, 2] + [3]</code> は新しいリストを作ります。<code>chain([1, 2], [3])</code> は順に値を渡し、for で使えます。リストにしたい場合は list() に渡します。",
    "trace": "見本では午前の M01 と M02 を先に表示します。午前の並びを読み終わったあと、午後の A01 を表示します。",
    "question": "最初に空の並びを渡しても、その次の並びの値は出ますか？",
    "prediction": "出ます。空の並びから渡す値がなく、次の並びの先頭に進みます。",
    "task": "day1、day2、day3 をこの順に chain() へ渡し、観測番号を一行に一つ表示してください。出力は「S12」「S15」「S18」の三行です。",
    "hint": "for code in chain(day1, day2, day3): とし、ループの内側で code を表示します。",
    "demo": "from itertools import chain\n\nmorning = ['M01', 'M02']\nafternoon = ['A01']\nfor code in chain(morning, afternoon):\n    print(code)",
    "demoOutput": "M01\nM02\nA01",
    "input": "from itertools import chain\n\nday1 = ['S12']\nday2 = []\nday3 = ['S15', 'S18']\n",
    "solution": "from itertools import chain\n\nday1 = ['S12']\nday2 = []\nday3 = ['S15', 'S18']\nfor code in chain(day1, day2, day3):\n    print(code)",
    "output": "S12\nS15\nS18",
    "api": [
      [
        "itertools.chain",
        "class"
      ]
    ]
  },
  {
    "id": "research-itertools-islice",
    "prior": [
      "iterator-next",
      "取り出し口を一件ずつ進める"
    ],
    "title": "islice() で、取り出し口から先頭の数件だけ読む",
    "goal": "順に届く記録のうち、見本に使う件数だけ読み取る",
    "rule": "islice(取り出し口, 件数) は、現在の位置から最大で指定した件数を渡します。それを list() や for で読むと、元の取り出し口も同じだけ進みます。",
    "compare": "<code>values[:2]</code> は、添字で読めるリストなどから先頭の二件を取ります。<code>islice(stream, 2)</code> は、iter() が作った取り出し口から現在の位置以降を読めます。",
    "trace": "見本では list() が islice から12と15を取り出して止まります。その次の next(stream) は、まだ読んでいない18を返します。",
    "question": "一件しか残っていない取り出し口から islice で二件読もうとすると、list() の答えはどうなりますか？",
    "prediction": "残った一件だけのリストになります。",
    "task": "順に届く depths から、islice() を使ってまず三件を見本として表示してください。続けて同じ取り出し口から、次の一件も表示します。出力は「[4, 9, 12]」「20」の二行です。",
    "hint": "list(islice(depths, 3)) で三件を取り出します。そのあとで next(depths) を一回呼びます。",
    "demo": "from itertools import islice\n\nstream = iter([12, 15, 18])\nprint(list(islice(stream, 2)))\nprint(next(stream))",
    "demoOutput": "[12, 15]\n18",
    "input": "from itertools import islice\n\ndepths = iter([4, 9, 12, 20, 25])\n",
    "solution": "from itertools import islice\n\ndepths = iter([4, 9, 12, 20, 25])\nprint(list(islice(depths, 3)))\nprint(next(depths))",
    "output": "[4, 9, 12]\n20",
    "api": [
      [
        "itertools.islice",
        "class"
      ]
    ]
  },
  {
    "id": "research-counter-values",
    "prior": [
      "dict-values",
      "辞書から値だけを順に読む"
    ],
    "title": "Counter.values() で、項目名を除いて件数を読む",
    "goal": "集計済みの件数を調べ、複数回出た地点がいくつあるか数える",
    "rule": "Counter は、項目とその出現回数を対応づけます。Counter の values() は辞書と同じように、各項目に対応する回数を一つずつ読めるようにします。",
    "compare": "<code>for station in counts</code> で受け取るのは地点名です。<code>for visits in counts.values()</code> で受け取るのは地点ごとの件数です。",
    "trace": "「沖」が二回、「岬」が一回なので、values() から2と1を読めます。sum() に渡すと、記録の合計は3です。",
    "question": "「湾」の記録が三件だけなら、values() から取り出す値はいくつありますか？",
    "prediction": "一つです。「湾」に対応する値の3を受け取ります。",
    "task": "visits は地点ごとの訪問件数です。values() から件数を読み、訪問件数が2以上の地点の個数を表示してください。出力は「2」です。",
    "hint": "地点の個数を入れる変数を0から始め、values() の件数が2以上のたびに1増やします。",
    "demo": "from collections import Counter\n\ncounts = Counter(['沖', '岬', '沖'])\nprint(list(counts.values()))\nprint(sum(counts.values()))",
    "demoOutput": "[2, 1]\n3",
    "input": "from collections import Counter\n\nvisits = Counter(['港', '岬', '港', '沖', '岬', '岬'])\n",
    "solution": "from collections import Counter\n\nvisits = Counter(['港', '岬', '港', '沖', '岬', '岬'])\nrepeated = 0\nfor count in visits.values():\n    if count >= 2:\n        repeated += 1\nprint(repeated)",
    "output": "2",
    "api": [
      [
        "collections.Counter.values",
        "method"
      ]
    ]
  },
  {
    "id": "research-tempfile-mkdtemp",
    "prior": [
      "with-exit",
      "with を出ると後片付けが動く"
    ],
    "title": "mkdtemp() で、実行ごとの一時フォルダを作る",
    "goal": "同じ処理を二回行っても、途中のファイルが混ざらないようにする",
    "rule": "mkdtemp() は、呼ぶたびに新しい一時フォルダを実際に作り、そのパスを文字列で返します。prefix に名前の先頭、dir に親フォルダを指定できます。作ったフォルダの削除は呼び出し側が行います。",
    "compare": "<code>Path('preview')</code> はパスを表す値を作ります。<code>mkdtemp(prefix='preview-')</code> は、まだ使われていない名前を選んで、一時フォルダを作ります。",
    "trace": "見本では、自動で片づく親フォルダ parent を用意します。mkdtemp() でその中に一時フォルダを作り、実在するフォルダか、その名前が preview- で始まるかを表示します。",
    "question": "同じ prefix と dir で続けて二回 mkdtemp() を呼ぶと、フォルダ名は同じですか？",
    "prediction": "異なります。二回目も、その時点で使われていない名前のフォルダを作ります。",
    "task": "parent の中に、prefix が batch- の一時フォルダを二つ作ってください。用意されている二行で、両方ともフォルダであることと、二つのパスが異なることを表示します。出力は「True」「True」です。",
    "hint": "with の中で mkdtemp(prefix='batch-', dir=parent) を二回呼びます。戻った文字列を一つずつ Path() に渡して、first と second に保存します。",
    "demo": "from pathlib import Path\nfrom tempfile import TemporaryDirectory, mkdtemp\n\nwith TemporaryDirectory() as parent:\n    folder = Path(mkdtemp(prefix='preview-', dir=parent))\n    print(folder.is_dir())\n    print(folder.name.startswith('preview-'))",
    "demoOutput": "True\nTrue",
    "input": "from pathlib import Path\nfrom tempfile import TemporaryDirectory, mkdtemp\n\nwith TemporaryDirectory() as parent:\n    # この二行で一時フォルダを作る\n    first = Path(parent)\n    second = Path(parent)\n    print(first.is_dir() and second.is_dir())\n    print(first != second)\n",
    "solution": "from pathlib import Path\nfrom tempfile import TemporaryDirectory, mkdtemp\n\nwith TemporaryDirectory() as parent:\n    first = Path(mkdtemp(prefix='batch-', dir=parent))\n    second = Path(mkdtemp(prefix='batch-', dir=parent))\n    print(first.is_dir() and second.is_dir())\n    print(first != second)",
    "output": "True\nTrue",
    "api": [
      [
        "tempfile.mkdtemp",
        "function"
      ]
    ]
  },
  {
    "id": "research-shutil-copyfileobj",
    "prior": [
      "with-several",
      "読み取り用と書き込み用のファイルを開く"
    ],
    "title": "copyfileobj() で、開いてある入出力間で内容を写す",
    "goal": "読み出せる入れ物から、書き込める入れ物に残りの内容を写す",
    "rule": "copyfileobj(入力元, 出力先) は、入力元の現在の位置から終わりまで読み、読んだ内容を出力先へ書きます。どちらも、すでに開いたファイルなどの値を渡します。",
    "compare": "<code>shutil.copyfile()</code> にはファイルのパスを渡します。<code>shutil.copyfileobj()</code> には読み書きができる入れ物を渡します。ここでは、文字をメモリの中で読み書きできる StringIO を使います。",
    "trace": "見本では source の先頭行を readline() で読み飛ばします。copyfileobj() は残りの「沖,8」を target に書きます。getvalue() で target の中身全体を確認します。",
    "question": "見本で readline() の行を消すと、target に何が入りますか？",
    "prediction": "先頭の「地点,水深」も含めた二行が入ります。source の読み取り位置は最初の文字の手前です。",
    "task": "source から見出しの一行を読み飛ばしたあと、残りを copyfileobj() で target に写してください。target の内容を表示し、「岬,5」「港,9」の二行を確認します。",
    "hint": "source.readline() を一回呼び、copyfileobj(source, target) のあとで print(target.getvalue()) を実行します。",
    "demo": "from io import StringIO\nfrom shutil import copyfileobj\n\nsource = StringIO('地点,水深\\n沖,8')\ntarget = StringIO()\nsource.readline()\ncopyfileobj(source, target)\nprint(target.getvalue())",
    "demoOutput": "沖,8",
    "input": "from io import StringIO\nfrom shutil import copyfileobj\n\nsource = StringIO('地点,水深\\n岬,5\\n港,9')\ntarget = StringIO()\n",
    "solution": "from io import StringIO\nfrom shutil import copyfileobj\n\nsource = StringIO('地点,水深\\n岬,5\\n港,9')\ntarget = StringIO()\nsource.readline()\ncopyfileobj(source, target)\nprint(target.getvalue())",
    "output": "岬,5\n港,9",
    "api": [
      [
        "shutil.copyfileobj",
        "function"
      ]
    ]
  },
  {
    "id": "research-zipfile-zipfile",
    "prior": [
      "with-exit",
      "with の内側で開いたものを使う"
    ],
    "title": "ZipFile() で、ZIP の中に入った名前を調べる",
    "goal": "受け取った ZIP を開いて、入っているファイル名を確かめる",
    "rule": "ZipFile(入力元, 'r') は ZIP を読み取り用に開きます。with の内側で namelist() を呼ぶと、ZIP に登録されている名前の一覧が得られます。",
    "compare": "<code>open(パス, 'rb')</code> はファイルをバイトの並びとして開きます。<code>ZipFile(パス, 'r')</code> は ZIP として開き、中の名前を読めます。この練習では、パスの代わりに ZIP を入れた BytesIO を渡します。",
    "trace": "用意された buffer には二つのファイルを入れました。下の with で読み取り用に開き直すと、namelist() から readings.csv と note.txt を順に受け取れます。",
    "question": "ZIP 内の名前が east/depth.csv なら、namelist() の一覧にはどの名前が入りますか？",
    "prediction": "east/depth.csv が入ります。ZIP の中に登録された名前を、ディレクトリ部分も含めて返します。",
    "task": "用意された buffer を ZipFile() で読み取り用に開き、namelist() で得た名前のうち末尾が .csv のものを一行ずつ表示してください。出力は「east/depth.csv」「west/depth.csv」の二行です。",
    "hint": "with ZipFile(buffer, 'r') as archive: と書き、archive.namelist() の各 name に name.endswith('.csv') を使います。",
    "demo": "from io import BytesIO\nfrom zipfile import ZipFile\n\n# 練習用の ZIP をメモリの中に用意する\nbuffer = BytesIO()\nwith ZipFile(buffer, 'w') as archive:\n    archive.writestr('readings.csv', 'station,depth')\n    archive.writestr('note.txt', 'field note')\nbuffer.seek(0)\n\n# ZIP を読み取り用に開く\nwith ZipFile(buffer, 'r') as archive:\n    for name in archive.namelist():\n        print(name)",
    "demoOutput": "readings.csv\nnote.txt",
    "input": "from io import BytesIO\nfrom zipfile import ZipFile\n\n# 練習用の ZIP をメモリの中に用意する\nbuffer = BytesIO()\nwith ZipFile(buffer, 'w') as archive:\n    archive.writestr('east/depth.csv', '12')\n    archive.writestr('west/depth.csv', '18')\n    archive.writestr('notes.txt', 'survey')\nbuffer.seek(0)\n",
    "solution": "from io import BytesIO\nfrom zipfile import ZipFile\n\n# 練習用の ZIP をメモリの中に用意する\nbuffer = BytesIO()\nwith ZipFile(buffer, 'w') as archive:\n    archive.writestr('east/depth.csv', '12')\n    archive.writestr('west/depth.csv', '18')\n    archive.writestr('notes.txt', 'survey')\nbuffer.seek(0)\n\n# ZIP を読み取り用に開く\nwith ZipFile(buffer, 'r') as archive:\n    for name in archive.namelist():\n        if name.endswith('.csv'):\n            print(name)",
    "output": "east/depth.csv\nwest/depth.csv",
    "api": [
      [
        "zipfile.ZipFile",
        "class"
      ],
      [
        "zipfile.ZipFile.namelist",
        "method"
      ]
    ]
  },
  {
    "id": "research-path-joinpath",
    "prior": [
      "read-text-file",
      "ファイルをパスで指定して読む"
    ],
    "title": "Path.joinpath() で、保存場所のパスを組み立てる",
    "goal": "起点のフォルダから、読みたい観測ファイルまでのパスを作る",
    "rule": "Path の joinpath() に相対パスの部品を順に渡すと、それらをつないだ新しい Path が返ります。joinpath() を呼ぶだけでは、フォルダやファイルは作られません。",
    "compare": "<code>root.joinpath('station', 'depth.csv')</code> と <code>root / 'station' / 'depth.csv'</code> は、同じパスを組み立てます。",
    "trace": "起点は reports です。まずサブフォルダを表す may、次にファイル名を表す coast.csv が続き、reports/may/coast.csv になります。",
    "question": "見本で joinpath() のあとに root を表示すると、どんな文字が出ますか？",
    "prediction": "reports のままです。つないだパスは別の Path として返るため、root は変わりません。",
    "task": "root、station、filename を使い、joinpath() で観測地点のサブフォルダ内にあるファイルのパスを作ってください。表示は「observations/bay/salinity.csv」です。",
    "hint": "root.joinpath(station, filename) に、サブフォルダ名、ファイル名の順で渡します。",
    "demo": "from pathlib import Path\n\nroot = Path('reports')\ntarget = root.joinpath('may', 'coast.csv')\nprint(target.as_posix())",
    "demoOutput": "reports/may/coast.csv",
    "input": "from pathlib import Path\n\nroot = Path('observations')\nstation = 'bay'\nfilename = 'salinity.csv'\n",
    "solution": "from pathlib import Path\n\nroot = Path('observations')\nstation = 'bay'\nfilename = 'salinity.csv'\ntarget = root.joinpath(station, filename)\nprint(target.as_posix())",
    "output": "observations/bay/salinity.csv",
    "api": [
      [
        "pathlib.Path.joinpath",
        "method"
      ]
    ]
  },
  {
    "id": "research-path-suffix-lower",
    "prior": [
      "str-lower",
      "文字列を小文字にそろえる"
    ],
    "title": "Path の suffix を lower() で小文字にそろえる",
    "goal": "名前に大文字が混ざっていても拡張子で観測ファイルを選ぶ",
    "rule": "Path の suffix は、ファイル名の最後の拡張子をドット付きの文字列で返します。path.suffix.lower() と書くと、その文字列を小文字にそろえて比較できます。",
    "compare": "<code>Path('coast.CSV').suffix</code> は <code>'.CSV'</code> です。その文字列に <code>.lower()</code> を続けると <code>'.csv'</code> になります。",
    "trace": "見本では写真の名前から .JPG を取り出します。小文字にそろえると .jpg になり、調べたい拡張子と一致します。",
    "question": "Path('readings.CSV.GZ').suffix.lower() の結果は何ですか？",
    "prediction": ".gz です。suffix が返すのは最後の拡張子で、lower() はその部分を小文字にします。",
    "task": "files の中から、拡張子を小文字にそろえると .csv になる Path を選び、元のファイル名を順に表示してください。出力は「north.CSV」「bay.Csv」の二行です。",
    "hint": "for path in files: の内側で path.suffix.lower() == '.csv' を調べます。表示する名前は path.name です。",
    "demo": "from pathlib import Path\n\nphoto = Path('shore.JPG')\nprint(photo.suffix)\nprint(photo.suffix.lower() == '.jpg')",
    "demoOutput": ".JPG\nTrue",
    "input": "from pathlib import Path\n\nfiles = [Path('north.CSV'), Path('field.txt'), Path('bay.Csv')]\n",
    "solution": "from pathlib import Path\n\nfiles = [Path('north.CSV'), Path('field.txt'), Path('bay.Csv')]\nfor path in files:\n    if path.suffix.lower() == '.csv':\n        print(path.name)",
    "output": "north.CSV\nbay.Csv",
    "api": [
      [
        "pathlib.Path.suffix.lower",
        "method"
      ],
      [
        "pathlib.Path.suffix",
        "attribute"
      ],
      [
        "builtins.str.lower",
        "method"
      ]
    ]
  },
  {
    "id": "research-re-compile",
    "prior": [
      "raw-string",
      "r を付けた文字列を読む"
    ],
    "title": "re.compile() で、同じ検索パターンを繰り返し使う",
    "goal": "決まった書式の観測番号だけを見分ける",
    "rule": "re.compile(パターン文字列) は正規表現を使うためのオブジェクトを返します。そこに .fullmatch(調べる文字列) を呼ぶと、文字列全体がその形に合うか確認できます。一回作ったオブジェクトは何件にも使えます。",
    "compare": "<code>re.fullmatch(形, 文字列)</code> はパターン文字列を引数にします。<code>check = re.compile(形)</code> としておくと、各レコードでは <code>check.fullmatch(文字列)</code> と書けます。",
    "trace": "見本の [0-9] は数字一文字に合います。B のあとに数字一文字が続く B3 は合いますが、B12 には数字が二文字あるため、文字列全体では合いません。",
    "question": "見本のパターンでは、文字列 AB3 は合いますか？",
    "prediction": "合いません。fullmatch() は文字列全体を調べるため、先頭に余分な A があると一致しません。",
    "task": "R のあとに数字が二文字続く形を re.compile() で用意します。labels のうち、その形に全体が合う番号を順に表示してください。出力は「R07」「R12」の二行です。",
    "hint": "パターンには r'R[0-9][0-9]' を使います。if check.fullmatch(label): の内側で label を表示します。",
    "demo": "import re\n\ncheck = re.compile(r'B[0-9]')\nfor label in ['B3', 'B12', 'C3']:\n    print(label, bool(check.fullmatch(label)))",
    "demoOutput": "B3 True\nB12 False\nC3 False",
    "input": "import re\n\nlabels = ['R07', 'R7', 'R12', 'XR12']\n",
    "solution": "import re\n\nlabels = ['R07', 'R7', 'R12', 'XR12']\ncheck = re.compile(r'R[0-9][0-9]')\nfor label in labels:\n    if check.fullmatch(label):\n        print(label)",
    "output": "R07\nR12",
    "api": [
      [
        "re.compile",
        "function"
      ],
      [
        "re.Pattern.fullmatch",
        "method"
      ]
    ]
  },
  {
    "id": "research-re-escape",
    "prior": [
      "escape-backslash",
      "バックスラッシュを含む文字列を読む"
    ],
    "title": "re.escape() で、記号を含む名前をそのまま探す",
    "goal": "観測地点の名前にある記号を、正規表現の指示と区別する",
    "rule": "re.escape(文字列) は、正規表現で特別な意味を持つ文字を、書かれた文字そのものとして探せるパターンに変えます。",
    "compare": "<code>re.fullmatch('A+B', 'AAAB')</code> は一致します。正規表現の + は直前のものが一回以上続くという意味です。<code>re.escape('A+B')</code> から作るパターンでは、+ がある A+B に一致します。",
    "trace": "見本は A+B を re.escape() に渡します。結果を fullmatch() に渡すと、A+B 全体に合い、+ のない AAAB には合いません。",
    "question": "名前が '.' だけなら、re.escape() を通したパターンは数字の「7」に合いますか？",
    "prediction": "合いません。正規表現では . に任意の一文字を表す意味があります。re.escape() を通すと、ピリオドそのものを探します。",
    "task": "chosen には地図に載っている地点名が入っています。re.escape() でパターンを作り、candidates のうち fullmatch() で地点名全体が一致するものを表示してください。出力は「P.3」です。",
    "hint": "pattern = re.escape(chosen) を先に書きます。for の中では re.fullmatch(pattern, name) が一致したときに name を表示します。",
    "demo": "import re\n\nname = 'A+B'\npattern = re.escape(name)\nprint(bool(re.fullmatch(pattern, 'A+B')))\nprint(bool(re.fullmatch(pattern, 'AAAB')))",
    "demoOutput": "True\nFalse",
    "input": "import re\n\nchosen = 'P.3'\ncandidates = ['Px3', 'P.3側', 'P.3']\n",
    "solution": "import re\n\nchosen = 'P.3'\ncandidates = ['Px3', 'P.3側', 'P.3']\npattern = re.escape(chosen)\nfor name in candidates:\n    if re.fullmatch(pattern, name):\n        print(name)",
    "output": "P.3",
    "api": [
      [
        "re.escape",
        "function"
      ],
      [
        "re.fullmatch",
        "function"
      ]
    ]
  },
  {
    "id": "research-re-findall",
    "prior": [
      "raw-string",
      "検索パターンを r 付きの文字列で書く"
    ],
    "title": "re.findall() で、文章内の一致をまとめて取り出す",
    "goal": "文章に混ざった観測番号を、現れた順にリストへ集める",
    "rule": "re.findall(パターン, 文字列) は、文字列を左から探し、重ならない一致をすべて集めてリストで返します。パターンに丸括弧で囲んだグループがない場合、一致した部分全体が入ります。",
    "compare": "<code>re.search()</code> は最初の一致を調べるときに使います。<code>re.findall()</code> なら、二箇所目以降の一致もまとめて取り出せます。",
    "trace": "見本のパターンは B のあとに [0-9] の数字一文字が続く形です。文章の先にある B2、次にある B5 の順でリストに入ります。",
    "question": "見本の文章が「欠測」だけなら、findall() の戻り値は何ですか？",
    "prediction": "空のリスト [] です。B のあとに数字が続く箇所が一つもありません。",
    "task": "notes から、R に数字二文字が続く観測番号を re.findall() ですべて取り出し、リストを表示してください。出力は「['R03', 'R15']」です。",
    "hint": "パターンは r'R[0-9][0-9]' です。re.findall() にパターン、notes の順に渡します。",
    "demo": "import re\n\nnotes = '午前 B2、午後 B5 を測定'\ncodes = re.findall(r'B[0-9]', notes)\nprint(codes)",
    "demoOutput": "['B2', 'B5']",
    "input": "import re\n\nnotes = '先に R03、次に R15。予備 R は未測定'\n",
    "solution": "import re\n\nnotes = '先に R03、次に R15。予備 R は未測定'\ncodes = re.findall(r'R[0-9][0-9]', notes)\nprint(codes)",
    "output": "['R03', 'R15']",
    "api": [
      [
        "re.findall",
        "function"
      ]
    ]
  },
  {
    "id": "research-difflib-get-close-matches",
    "prior": [
      "in-sequence",
      "並びに同じ値があるか調べる"
    ],
    "title": "get_close_matches() で、入力に似た名前の候補を出す",
    "goal": "入力した列名に打ち間違いがあったとき、候補の列名を示す",
    "rule": "get_close_matches(入力文字列, 候補の並び, n=件数, cutoff=基準) は、基準以上に似た候補を、似ているものから最大 n 件返します。cutoff は0から1の範囲で、値が大きいほど候補を絞れます。",
    "compare": "<code>typed in columns</code> は同じ名前があるかを True か False で返します。<code>get_close_matches(typed, columns)</code> は似た候補のリストを返します。",
    "trace": "見本の depht に対して候補を調べると、基準の0.7以上で一番似ている depth が一件返ります。",
    "question": "似ている候補が基準以上に一件もなければ、どんな値を返しますか？",
    "prediction": "空のリスト [] を返します。",
    "task": "入力された列名 typed に対して、columns の中から似ている候補を探してください。基準は0.7、件数は最大1件にして、候補のリストを表示します。出力は「['temperature']」です。",
    "hint": "get_close_matches(typed, columns, n=1, cutoff=0.7) の戻り値を表示します。",
    "demo": "from difflib import get_close_matches\n\ncolumns = ['depth', 'station', 'date']\ntyped = 'depht'\nmatches = get_close_matches(typed, columns, n=1, cutoff=0.7)\nprint(matches)",
    "demoOutput": "['depth']",
    "input": "from difflib import get_close_matches\n\ncolumns = ['temperature', 'salinity', 'depth', 'time']\ntyped = 'temprature'\n",
    "solution": "from difflib import get_close_matches\n\ncolumns = ['temperature', 'salinity', 'depth', 'time']\ntyped = 'temprature'\nmatches = get_close_matches(typed, columns, n=1, cutoff=0.7)\nprint(matches)",
    "output": "['temperature']",
    "api": [
      [
        "difflib.get_close_matches",
        "function"
      ]
    ]
  },
  {
    "id": "research-math-erf",
    "prior": [
      "fstring-decimals",
      "f 文字列で小数点以下の桁数をそろえる"
    ],
    "title": "math.erf() で研究コードの補正係数を求める",
    "goal": "長さ L が変わったときの補正係数を比べる",
    "rule": "math.erf(x) は、x に対する誤差関数の値を返します。研究コードの補正係数では、先に <code>math.sqrt(math.pi) * 4 / L</code> を計算して x に渡します。",
    "compare": "<code>math.sqrt(math.pi)</code> で得るのは平方根です。<code>math.erf(argument)</code> で得るのは、式全体 argument に対する補正係数です。",
    "trace": "見本では L が2、4、6、8の順に変わります。各行の左に L、右に補正係数を表示します。L が2のときは約0.999999、L が8のときは約0.789909です。",
    "question": "L が4から8に増えると、補正係数はどう変わりますか？",
    "prediction": "小さくなります。L が分母にあるため argument が小さくなり、誤差関数の値も小さくなります。",
    "task": "用意されたループで、L が6と8の補正係数を求めます。各行に L と、小数点以下6桁の補正係数を空白一つで区切って表示してください。",
    "hint": "ループの中で <code>factor = math.erf(argument)</code> と書き、見本の f 文字列を使います。",
    "demo": "import math\n\nfor L in [2, 4, 6, 8]:\n    argument = math.sqrt(math.pi) * 4 / L\n    factor = math.erf(argument)\n    print(f'{L} {factor:.6f}')",
    "demoOutput": "2 0.999999\n4 0.987811\n6 0.905295\n8 0.789909",
    "input": "import math\n\nfor L in [6, 8]:\n    argument = math.sqrt(math.pi) * 4 / L\n    # ここで補正係数を求め、L と一緒に表示する\n",
    "solution": "import math\n\nfor L in [6, 8]:\n    argument = math.sqrt(math.pi) * 4 / L\n    factor = math.erf(argument)\n    print(f'{L} {factor:.6f}')\n",
    "output": "6 0.905295\n8 0.789909",
    "api": [
      [
        "math.erf",
        "function"
      ]
    ]
  },
  {
    "id": "research-math-log10",
    "prior": [
      "from-import",
      "モジュールから使う関数を読み込む"
    ],
    "title": "math.log10() で10を底とする対数を求める",
    "goal": "目盛りの候補を10の何乗かで表す",
    "rule": "正の数 x に対する <code>math.log10(x)</code> は、10を何乗すると x になるかを返します。たとえば100を渡すと2.0です。",
    "compare": "<code>10 ** 3</code> は指数3から1000を作ります。<code>math.log10(1000)</code> は1000から指数3.0を求めます。",
    "trace": "見本の0.1は10の−1乗、1000は10の3乗です。指数を求めて表示すると −1.0 と 3.0 になります。",
    "question": "<code>math.log10(1)</code> はいくつですか？",
    "prediction": "0.0 です。10の0乗は1です。",
    "task": "用意された目盛りの候補 0.01 と 100 について、10を底とする対数を求めて順に一行ずつ表示してください。",
    "hint": "for の中で <code>math.log10(tick)</code> の戻り値を表示します。",
    "demo": "import math\n\nprint(math.log10(0.1))\nprint(math.log10(1000))",
    "demoOutput": "-1.0\n3.0",
    "input": "import math\n\nticks = [0.01, 100]\n",
    "solution": "import math\n\nticks = [0.01, 100]\nfor tick in ticks:\n    print(math.log10(tick))",
    "output": "-2.0\n2.0",
    "api": [
      [
        "math.log10",
        "function"
      ]
    ]
  },
  {
    "id": "research-math-ceil-floor",
    "prior": [
      "from-import",
      "math モジュールの関数を使う"
    ],
    "title": "math.ceil() と math.floor() で整数の境目を求める",
    "goal": "目盛りに使える整数の指数の範囲を求める",
    "rule": "<code>math.ceil(x)</code> は x 以上で最も小さい整数を返します。<code>math.floor(x)</code> は x 以下で最も大きい整数を返します。",
    "compare": "<table><thead><tr><th>式</th><th>結果</th><th>整数を選ぶ向き</th></tr></thead><tbody><tr><td><code>math.ceil(-1.2)</code></td><td><code>-1</code></td><td>大きい側</td></tr><tr><td><code>math.floor(-1.2)</code></td><td><code>-2</code></td><td>小さい側</td></tr></tbody></table>",
    "trace": "指数の下限 −1.2 に ceil を使うと最初の候補は −1 です。上限 2.8 に floor を使うと最後の候補は2です。",
    "question": "x がすでに整数の 2.0 なら、ceil と floor はそれぞれ何を返しますか？",
    "prediction": "どちらも整数の2を返します。x 自身が「x 以上」と「x 以下」の境目になります。",
    "task": "用意された指数の下限と上限から、範囲内で最初と最後の整数を求めます。最初の整数、最後の整数の順に別々の行に表示してください。",
    "hint": "lower に <code>math.ceil</code>、upper に <code>math.floor</code> を使います。",
    "demo": "import math\n\nlower = -1.2\nupper = 2.8\nprint(math.ceil(lower))\nprint(math.floor(upper))",
    "demoOutput": "-1\n2",
    "input": "import math\n\nlower = -2.4\nupper = 3.1\n",
    "solution": "import math\n\nlower = -2.4\nupper = 3.1\nfirst = math.ceil(lower)\nlast = math.floor(upper)\nprint(first)\nprint(last)",
    "output": "-2\n3",
    "api": [
      [
        "math.ceil",
        "function"
      ],
      [
        "math.floor",
        "function"
      ]
    ]
  },
  {
    "id": "research-dataclasses-is-dataclass",
    "prior": [
      "dataclass-basic",
      "dataclass で記録の型を作る"
    ],
    "title": "dataclasses.is_dataclass() でデータクラスかを調べる",
    "goal": "設定や観測の記録を、受け取った値の種類に合わせて扱う",
    "rule": "<code>is_dataclass(value)</code> は、データクラスまたはそのインスタンスを受け取ると True を返します。",
    "compare": "見本のインスタンスにも辞書にも深さ8が入っています。データクラスとして作ったインスタンスでは True、辞書では False になります。",
    "trace": "<code>Reading(8)</code> は <code>@dataclass</code> を付けた Reading のインスタンスです。is_dataclass に渡すと True が出ます。同じ項目を辞書にした値を渡すと False が出ます。",
    "question": "インスタンスを作らず <code>is_dataclass(Reading)</code> と書くとどうなりますか？",
    "prediction": "True です。データクラスそのものも判定の対象です。",
    "task": "用意された設定のインスタンス setting と辞書 plain を is_dataclass で調べ、結果を順に一行ずつ表示してください。",
    "hint": "<code>print(is_dataclass(setting))</code> を書いてから、plain でも同じように調べます。",
    "demo": "from dataclasses import dataclass, is_dataclass\n\n@dataclass\nclass Reading:\n    depth: int\n\nprint(is_dataclass(Reading(8)))\nprint(is_dataclass({'depth': 8}))",
    "demoOutput": "True\nFalse",
    "input": "from dataclasses import dataclass, is_dataclass\n\n@dataclass\nclass Setting:\n    limit: int\n\nsetting = Setting(12)\nplain = {'limit': 12}\n",
    "solution": "from dataclasses import dataclass, is_dataclass\n\n@dataclass\nclass Setting:\n    limit: int\n\nsetting = Setting(12)\nplain = {'limit': 12}\nprint(is_dataclass(setting))\nprint(is_dataclass(plain))",
    "output": "True\nFalse",
    "api": [
      [
        "dataclasses.is_dataclass",
        "function"
      ]
    ]
  },
  {
    "id": "research-numbers-real",
    "prior": [
      "isinstance",
      "isinstance で値の型を確かめる"
    ],
    "title": "numbers.Real で実数として扱える型かを調べる",
    "goal": "観測データから整数や小数として扱える値を見分ける",
    "rule": "<code>isinstance(value, Real)</code> は、値の型が Python の実数の分類に入るかを調べます。int や float はこの分類に入ります。",
    "compare": "<code>isinstance(5, Real)</code> は True です。<code>isinstance(5 + 0j, Real)</code> は、虚部が0でも complex 型なので False です。",
    "trace": "見本では整数3と小数2.5が True です。数のように見える文字列 '3' は str 型なので False になります。",
    "question": "<code>isinstance(True, Real)</code> の結果はどうなりますか？",
    "prediction": "True です。Python の bool は int の一種です。研究コードでは真偽値を測定値から外す判定も別に加えています。",
    "task": "用意された readings の各値が Real かを調べ、順に一行ずつ結果を表示してください。",
    "hint": "<code>for value in readings:</code> の中で <code>isinstance(value, Real)</code> を表示します。",
    "demo": "from numbers import Real\n\nprint(isinstance(3, Real))\nprint(isinstance(2.5, Real))\nprint(isinstance('3', Real))",
    "demoOutput": "True\nTrue\nFalse",
    "input": "from numbers import Real\n\nreadings = [8.5, 3 + 0j, '4', 6]\n",
    "solution": "from numbers import Real\n\nreadings = [8.5, 3 + 0j, '4', 6]\nfor value in readings:\n    print(isinstance(value, Real))",
    "output": "True\nFalse\nFalse\nTrue",
    "api": [
      [
        "numbers.Real",
        "class"
      ]
    ]
  },
  {
    "id": "research-collections-abc-callable",
    "prior": [
      "type-hint-callable",
      "Callable で引数と戻り値の型を示す"
    ],
    "title": "collections.abc.Callable で読み取り処理の型を示す",
    "goal": "時刻を受け取る読み取り処理を、関数への引数として渡す",
    "rule": "<code>from collections.abc import Callable</code> で取り込んだ <code>Callable[[float], int]</code> は、float を一つ受け取り int を返す呼び出し可能な値を表す型ヒントです。",
    "compare": "<code>hours: float</code> は時刻の値の型を示します。<code>read: Callable[[float], int]</code> は中で呼ぶ読み取り処理の型を示します。",
    "trace": "見本では estimate が read に、2.5 が hours に入ります。<code>read(hours)</code> が <code>estimate(2.5)</code> を呼ぶので、結果は5です。",
    "question": "読み取り処理が float を一つ受け取って文字列を返す場合、Callable の型ヒントはどう書きますか？",
    "prediction": "<code>Callable[[float], str]</code> と書きます。内側のリストが受け取る値の型で、その後が戻り値の型です。",
    "task": "用意された read_at の引数 read に、float を一つ受け取って int を返す Callable の型ヒントを付けてください。用意された確認コードで True と9を確かめます。",
    "hint": "<code>read</code> を <code>read: Callable[[float], int]</code> に書き換えます。",
    "demo": "from collections.abc import Callable\n\ndef estimate(hours: float) -> int:\n    return int(hours * 2)\n\ndef read_at(read: Callable[[float], int], hours: float) -> int:\n    return read(hours)\n\nprint(read_at(estimate, 2.5))",
    "demoOutput": "5",
    "input": "from collections.abc import Callable\n\ndef read_surface(hours: float) -> int:\n    return int(hours * 3)\n\ndef read_at(read, hours: float) -> int:\n    return read(hours)\n\nprint(read_at.__annotations__.get('read') == Callable[[float], int])\nprint(read_at(read_surface, 3.0))\n",
    "solution": "from collections.abc import Callable\n\ndef read_surface(hours: float) -> int:\n    return int(hours * 3)\n\ndef read_at(read: Callable[[float], int], hours: float) -> int:\n    return read(hours)\n\nprint(read_at.__annotations__.get('read') == Callable[[float], int])\nprint(read_at(read_surface, 3.0))\n",
    "output": "True\n9",
    "api": [
      [
        "collections.abc.Callable",
        "class"
      ]
    ]
  },
  {
    "id": "research-ast-parse",
    "prior": [
      "module-basics",
      "import でモジュールを使う"
    ],
    "title": "ast.parse() で設定の文字列を構文木として読む",
    "goal": "設定の文字列から、どのような文が並んでいるかを確認する",
    "rule": "<code>ast.parse(source)</code> は文字列を Python の文として解析し、文や式の構造を表す構文木（AST）を返します。構文を解析する段階では、文字列の中の代入や呼び出しは実行されません。",
    "compare": "<code>source</code> には設定の文字列が入ります。解析後の <code>tree.body</code> には、上から順に文の情報が入ります。",
    "trace": "見本では <code>limit = 8</code> が一つの代入文です。先頭の文 <code>tree.body[0]</code> の型名を表示すると Assign が出ます。",
    "question": "文字列に <code>print(8)</code> が入っていたら、ast.parse を呼ぶだけで8が表示されますか？",
    "prediction": "表示されません。ast.parse は文の構造を写した構文木を返します。",
    "task": "二つの設定を書いた source を ast.parse に渡してください。構文木の <code>body</code> に文がいくつ入ったかと、先頭の文の型名を順に表示します。",
    "hint": "<code>tree = ast.parse(source)</code> として、文の個数は <code>len(tree.body)</code>、先頭の文の型名は見本と同じ方法で調べます。",
    "demo": "import ast\n\nsource = 'limit = 8'\ntree = ast.parse(source)\nprint(type(tree.body[0]).__name__)",
    "demoOutput": "Assign",
    "input": "import ast\n\nsource = 'surface = 12\\nbottom = 20'\n",
    "solution": "import ast\n\nsource = 'surface = 12\\nbottom = 20'\ntree = ast.parse(source)\nprint(len(tree.body))\nprint(type(tree.body[0]).__name__)",
    "output": "2\nAssign",
    "api": [
      [
        "ast.parse",
        "function"
      ]
    ]
  },
  {
    "id": "research-ast-get-source-segment",
    "prior": [
      "module-basics",
      "import でモジュールを使う"
    ],
    "title": "ast.get_source_segment() で設定値に対応する元の文字を取り出す",
    "goal": "設定ファイルにどう書かれていたかを元の表記のまま確認する",
    "rule": "<code>ast.get_source_segment(source, node)</code> は、構文木の node が表す部分を元の文字列 source から切り出します。 この見本では、前の ast.parse レッスンと同じ書き方で先に構文木を用意します。",
    "compare": "代入文全体を示すノードなら <code>limit = 3 * 2</code> が取れます。右辺のノードを渡したときは <code>3 * 2</code> が取れます。",
    "trace": "見本の <code>tree.body[0].value</code> は、代入文の右辺を示すノードです。そのノードを使うと、元の文字列のうち <code>3 * 2</code> の部分が表示されます。",
    "question": "元の式を <code>3*2</code> と空白なしで書いた場合、取り出す文字列に空白は入りますか？",
    "prediction": "入りません。元の文字列から切り出すため、<code>3*2</code> のまま返ります。",
    "task": "用意された expression に対応する部分を source から取り出して表示します。+ の後ろの二つの空白も含めて表示してください。",
    "hint": "<code>ast.get_source_segment(source, expression)</code> の戻り値を表示します。",
    "demo": "import ast\n\nsource = 'limit = 3 * 2'\ntree = ast.parse(source)\nexpression = tree.body[0].value\ntext = ast.get_source_segment(source, expression)\nprint(text)",
    "demoOutput": "3 * 2",
    "input": "import ast\n\nsource = 'duration = 8 +  4'\ntree = ast.parse(source)\nexpression = tree.body[0].value\n",
    "solution": "import ast\n\nsource = 'duration = 8 +  4'\ntree = ast.parse(source)\nexpression = tree.body[0].value\ntext = ast.get_source_segment(source, expression)\nprint(text)",
    "output": "8 +  4",
    "api": [
      [
        "ast.get_source_segment",
        "function"
      ]
    ]
  },
  {
    "id": "research-os-cpu-count",
    "prior": [
      "module-basics",
      "import でモジュールを使う"
    ],
    "title": "os.cpu_count() で論理 CPU 数を調べる",
    "goal": "CPU 数が分からない環境でも処理数の初期値を決める",
    "rule": "<code>os.cpu_count()</code> はシステムの論理 CPU 数を整数で返します。数を取得できない場合は None を返すので、研究コードでは <code>os.cpu_count() or 1</code> で1を補います。",
    "compare": "CPU 数が4なら <code>4 or 1</code> は4を返します。CPU 数が None なら <code>None or 1</code> は1を返します。",
    "trace": "見本では None を渡して1になることを確かめます。実際の CPU 数を渡したときは、環境によって数が違うため、結果が1以上かどうかを表示します。",
    "question": "os.cpu_count() から8を受け取る環境では cpu_or_one の戻り値はいくつですか？",
    "prediction": "8です。count に真として扱える整数が入ると、or の左側の値が返ります。",
    "task": "用意された cpu_or_one で、count を取得できたときはその値、None のときは1を返してください。テストの表示で4、1、Trueを確かめます。",
    "hint": "<code>return count or 1</code> と書きます。用意された呼び出しが、指定した数・None・実際の取得値を順に試します。",
    "demo": "import os\n\ndef cpu_or_one(count):\n    return count or 1\n\nprint(cpu_or_one(None))\nprint(cpu_or_one(os.cpu_count()) >= 1)",
    "demoOutput": "1\nTrue",
    "input": "import os\n\ndef cpu_or_one(count):\n    pass\n\nprint(cpu_or_one(4))\nprint(cpu_or_one(None))\nchosen = cpu_or_one(os.cpu_count())\nprint(chosen is not None and chosen >= 1)\n",
    "solution": "import os\n\ndef cpu_or_one(count):\n    return count or 1\n\nprint(cpu_or_one(4))\nprint(cpu_or_one(None))\nprint(cpu_or_one(os.cpu_count()) >= 1)\n",
    "output": "4\n1\nTrue",
    "api": [
      [
        "os.cpu_count",
        "function"
      ]
    ]
  },
  {
    "id": "research-os-environ-pop",
    "prior": [
      "finally-block",
      "finally で後片付けを行う"
    ],
    "title": "os.environ.pop() で一時的な環境変数を取り除く",
    "goal": "一時設定を片付けるとき、以前の設定があれば戻す",
    "rule": "<code>os.environ</code> は実行中のプロセスの環境変数を辞書のように扱います。<code>os.environ.pop(key, None)</code> はキーの値を返して取り除き、キーがなければ None を返します。",
    "compare": "見本では最初の pop が設定値 <code>trial</code> を返します。二度目の pop の時点ではキーが消えているため、既定値の None を返します。",
    "trace": "一時設定を入れる前に、同名の設定があれば old に控えます。try の中で pop を試した後、用意した finally が開始前の状態に戻します。",
    "question": "キーがすでにないとき、既定値を付けずに <code>os.environ.pop(key)</code> と呼ぶとどうなりますか？",
    "prediction": "KeyError が発生します。<code>os.environ.pop(key, None)</code> なら None が返り、キーがない状態のまま処理が進みます。",
    "task": "try の中で一時設定のキーを pop し、取り除いた値を表示してください。用意された次の行で、キーが消えたことを確かめます。出力は2、Falseです。",
    "hint": "<code>print(os.environ.pop(key, None))</code> をコメントの場所に書きます。最後の finally が開始前の値を戻します。",
    "demo": "import os\n\nkey = 'PYTHON_LAB_LESSON_DEMO_SETTING'\nold = os.environ.get(key)\ntry:\n    os.environ[key] = 'trial'\n    print(os.environ.pop(key, None))\n    print(os.environ.pop(key, None))\nfinally:\n    if old is not None:\n        os.environ[key] = old\n    elif key in os.environ:\n        del os.environ[key]",
    "demoOutput": "trial\nNone",
    "input": "import os\n\nkey = 'PYTHON_LAB_LESSON_PRACTICE_SETTING'\nold = os.environ.get(key)\ntry:\n    os.environ[key] = '2'\n    # ここでキーを取り除き、以前の値を表示する\n    print(key in os.environ)\nfinally:\n    if old is not None:\n        os.environ[key] = old\n    elif key in os.environ:\n        del os.environ[key]\n",
    "solution": "import os\n\nkey = 'PYTHON_LAB_LESSON_PRACTICE_SETTING'\nold = os.environ.get(key)\ntry:\n    os.environ[key] = '2'\n    print(os.environ.pop(key, None))\n    print(key in os.environ)\nfinally:\n    if old is not None:\n        os.environ[key] = old\n    elif key in os.environ:\n        del os.environ[key]\n",
    "output": "2\nFalse",
    "api": [
      [
        "os.environ.pop",
        "method"
      ]
    ]
  },
  {
    "id": "research-matplotlib-use",
    "prior": [
      "import-as",
      "import で描画に使うモジュールを読み込む"
    ],
    "title": "matplotlib.use で保存用の描画方式を選ぶ",
    "goal": "画面を開かず、観測グラフを PNG にできるようにする",
    "rule": "画像の描画や表示を受け持つ仕組みをバックエンドと呼びます。<code>matplotlib.use('Agg')</code> で、画面を開かずに PNG へ描ける方式を選べます。スクリプトの先頭で <code>pyplot</code> の読み込みより前に指定します。",
    "compare": "<code>matplotlib.use('Agg')</code> は以降の描画に使う方式を選びます。用意済みの <code>fig.savefig</code> は、その方式を使って図を画像にします。",
    "trace": "水温の観測値を線にし、PNG としてメモリ上の <code>image</code> に保存します。確認用の <code>image.getvalue()[:8]</code> は、画像の先頭に PNG を示す8バイトがあるか調べるために使います。",
    "question": "同じ設定のまま観測値を一件増やしたら、画像の先頭8バイトは変わりますか？",
    "prediction": "変わりません。PNG 形式を示す先頭8バイトは同じで、描いた線を表す画像の中身が変わります。",
    "task": "仮の流速データの図を PNG にするため、select_backend の中で Agg を選び、使われている方式名を小文字で返してください。設定名と PNG の確認結果が別々の行に出ます。",
    "hint": "<code>select_backend</code> の中で <code>matplotlib.use('Agg')</code> と書き、次の行で <code>matplotlib.get_backend().lower()</code> を返します。",
    "demo": "from io import BytesIO\nimport matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [12, 14, 13])\nimage = BytesIO()\nfig.savefig(image, format='png')\nplt.close(fig)\nprint(matplotlib.get_backend().lower())\nprint(image.getvalue()[:8] == b'\\x89PNG\\r\\n\\x1a\\n')",
    "demoOutput": "agg\nTrue",
    "input": "from io import BytesIO\nimport matplotlib\n\ndef select_backend():\n    pass\n\nbackend = select_backend()\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [3, 5, 4])\nimage = BytesIO()\nfig.savefig(image, format='png')\nplt.close(fig)\nprint(backend)\nprint(image.getvalue()[:8] == b'\\x89PNG\\r\\n\\x1a\\n')",
    "solution": "from io import BytesIO\nimport matplotlib\n\ndef select_backend():\n    matplotlib.use('Agg')\n    return matplotlib.get_backend().lower()\n\nbackend = select_backend()\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [3, 5, 4])\nimage = BytesIO()\nfig.savefig(image, format='png')\nplt.close(fig)\nprint(backend)\nprint(image.getvalue()[:8] == b'\\x89PNG\\r\\n\\x1a\\n')",
    "output": "agg\nTrue",
    "api": [
      [
        "matplotlib.use",
        "function"
      ]
    ]
  },
  {
    "id": "research-figure-add-axes",
    "prior": [
      "tuple-make",
      "順番の決まった数を一組にする"
    ],
    "title": "Figure.add_axes で小さな描画枠を置く",
    "goal": "観測グラフの上に、位置と大きさを決めて拡大図の枠を作る",
    "rule": "<code>fig.add_axes((左, 下, 幅, 高さ))</code> は、図全体に対する比率で新しい描画枠を作ります。位置は図の左下から測ります。戻り値は、新しく作った描画枠です。",
    "compare": "<code>plt.subplots()</code> は既定の配置で主図の枠を作れます。<code>fig.add_axes(...)</code> は、同じ図に好きな位置と大きさで枠を追加できます。",
    "trace": "見本は左端0.6、下端0.6、幅0.25、高さ0.25の枠 <code>detail</code> を追加します。右上の枠に最後の2点を描きます。<code>fig.axes</code> で図に属する描画枠の数を数えます。",
    "question": "最初の値だけを0.4に変えると、拡大図の枠はどちらへ動きますか？",
    "prediction": "左へ動きます。最初の値は左端の位置なので、小さくすると図の左端へ近づきます。",
    "task": "指定の <code>position</code> を使って拡大図の枠 <code>detail</code> を追加してください。用意された線が新しい枠に入り、描画枠の数と拡大図の左端・下端の比率が表示されます。",
    "hint": "<code>detail = fig.add_axes(position)</code> で、用意された4つの値をまとめて渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, main = plt.subplots()\nmain.plot([0, 1, 2], [8, 5, 6])\ndetail = fig.add_axes((0.6, 0.6, 0.25, 0.25))\ndetail.plot([1, 2], [5, 6])\nplaced = detail.get_position()\nplt.close(fig)\nprint('描画枠の数', len(fig.axes))\nprint('左端と下端', placed.x0, placed.y0)",
    "demoOutput": "描画枠の数 2\n左端と下端 0.6 0.6",
    "input": "import matplotlib.pyplot as plt\n\nfig, main = plt.subplots()\nmain.plot([0, 1, 2], [9, 6, 7])\nposition = (0.55, 0.65, 0.25, 0.2)\ndetail = ...\nif detail is not ...:\n    detail.plot([1, 2], [6, 7])\n    placed = detail.get_position()\n    print('描画枠の数', len(fig.axes))\n    print('左端と下端', placed.x0, placed.y0)\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, main = plt.subplots()\nmain.plot([0, 1, 2], [9, 6, 7])\nposition = (0.55, 0.65, 0.25, 0.2)\ndetail = fig.add_axes(position)\ndetail.plot([1, 2], [6, 7])\nplaced = detail.get_position()\nplt.close(fig)\nprint('描画枠の数', len(fig.axes))\nprint('左端と下端', placed.x0, placed.y0)",
    "output": "描画枠の数 2\n左端と下端 0.55 0.65",
    "api": [
      [
        "matplotlib.figure.Figure.add_axes",
        "method"
      ]
    ]
  },
  {
    "id": "research-figure-delaxes",
    "prior": [
      "unpack-assign",
      "複数の結果を別々の名前で受け取る"
    ],
    "title": "Figure.delaxes で使わない描画枠を外す",
    "goal": "観測地点より描画枠が多い図から、空いた枠を取り除く",
    "rule": "<code>fig.delaxes(ax)</code> は、渡された描画枠 <code>ax</code> を図から外します。対象は番号で指定せず、<code>plt.subplots</code> などで受け取った描画枠そのものを渡します。",
    "compare": "<code>ax.clear()</code> は枠の中を初期化して枠を残します。<code>fig.delaxes(ax)</code> は枠ごと外します。",
    "trace": "二つの枠を <code>observed</code> と <code>empty</code> で受け取ります。<code>fig.delaxes(empty)</code> の後、図の描画枠の並び <code>fig.axes</code> には、観測データを描いた枠が一つ残ります。",
    "question": "空の枠を外したら、残った枠は空いた場所まで広がりますか？",
    "prediction": "もとの位置と大きさを保ちます。<code>delaxes</code> が行うのは指定した枠を図から外す処理です。",
    "task": "二地点の仮の観測値を描いた図に、余分な枠 <code>unused</code> が一つあります。その枠を外してください。残った枠の数が2になります。",
    "hint": "<code>fig.delaxes(unused)</code> を閉じる処理の前に書きます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, (observed, empty) = plt.subplots(1, 2)\nobserved.plot([0, 1, 2], [3, 5, 4])\nfig.delaxes(empty)\nremaining = len(fig.axes)\nplt.close(fig)\nprint('残った描画枠', remaining)",
    "demoOutput": "残った描画枠 1",
    "input": "import matplotlib.pyplot as plt\n\nfig, (river, coast, unused) = plt.subplots(1, 3)\nriver.plot([0, 1, 2], [3, 5, 4])\ncoast.plot([0, 1, 2], [9, 8, 7])\n# ここで余った枠を外す\nremaining = len(fig.axes)\nplt.close(fig)\nprint('残った描画枠', remaining)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (river, coast, unused) = plt.subplots(1, 3)\nriver.plot([0, 1, 2], [3, 5, 4])\ncoast.plot([0, 1, 2], [9, 8, 7])\nfig.delaxes(unused)\nremaining = len(fig.axes)\nplt.close(fig)\nprint('残った描画枠', remaining)",
    "output": "残った描画枠 2",
    "api": [
      [
        "matplotlib.figure.Figure.delaxes",
        "method"
      ]
    ]
  },
  {
    "id": "research-figure-subplots-adjust",
    "prior": [
      "keyword-arguments",
      "引数の名前と渡す値を対応させる"
    ],
    "title": "Figure.subplots_adjust で図の下に余白を取る",
    "goal": "観測グラフの下に軸ラベルを置けるようにする",
    "rule": "<code>fig.subplots_adjust(bottom=比率)</code> は、図の下端から描画枠を置く領域の下端までの距離を設定します。図の高さが1なので、<code>bottom=0.25</code> なら下から高さの4分の1です。",
    "compare": "<code>ax.set_xlabel('Time (h)')</code> は横軸に書く文字を決めます。<code>fig.subplots_adjust(bottom=0.25)</code> は、その文字を置けるように図の下側を空けます。",
    "trace": "水温3点のグラフに時刻のラベルを入れ、<code>bottom=0.25</code> を指定します。確認用の <code>fig.subplotpars.bottom</code> から下端の比率0.25を読みます。",
    "question": "見本の <code>bottom</code> を0.35に増やすと、下に空ける場所はどうなりますか？",
    "prediction": "広がります。描画枠を置く領域の下端が、図の下からより上の位置に変わります。",
    "task": "塩分の観測グラフで、横軸ラベルのために図の下から高さの30%を確保してください。出力で設定が0.3になったことを確かめます。",
    "hint": "<code>fig.subplots_adjust(bottom=0.3)</code> を確認用の値を読む前に書きます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [12, 14, 13])\nax.set_xlabel('Time (h)')\nfig.subplots_adjust(bottom=0.25)\nbottom = fig.subplotpars.bottom\nplt.close(fig)\nprint('下端の比率', bottom)",
    "demoOutput": "下端の比率 0.25",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [30, 32, 31])\nax.set_xlabel('Time since sampling began (h)')\n# ここで下側に余白を取る\nbottom = fig.subplotpars.bottom\nplt.close(fig)\nprint('下端の比率', bottom)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1, 2], [30, 32, 31])\nax.set_xlabel('Time since sampling began (h)')\nfig.subplots_adjust(bottom=0.3)\nbottom = fig.subplotpars.bottom\nplt.close(fig)\nprint('下端の比率', bottom)",
    "output": "下端の比率 0.3",
    "api": [
      [
        "matplotlib.figure.Figure.subplots_adjust",
        "method"
      ]
    ]
  },
  {
    "id": "research-figure-supxlabel",
    "prior": [
      "read-attribute",
      "ドットの左にある対象を見分ける"
    ],
    "title": "Figure.supxlabel で図全体に共通の横軸ラベルを付ける",
    "goal": "横軸の意味が同じ二つの図に、一つのラベルを付ける",
    "rule": "<code>fig.supxlabel('文字')</code> は、図全体の下に共通の横軸ラベルを置きます。戻り値は、作ったラベルを表す <code>Text</code> です。",
    "compare": "<code>ax.set_xlabel(...)</code> は一つの描画枠にラベルを付けます。<code>fig.supxlabel(...)</code> は図全体にラベルを付けます。",
    "trace": "二地点の水温を時刻で並べ、図に <code>Time (h)</code> の共通ラベルを置きます。戻り値の <code>label</code> から <code>get_text()</code> で書いた文字を読みます。",
    "question": "河口の枠 <code>river</code> に別の横軸ラベルを付けたら、図全体のラベルも置き換わりますか？",
    "prediction": "図全体のラベルは残ります。描画枠のラベルと図全体のラベルは別々に設定できます。",
    "task": "仮の二地点の塩分データは横軸が両方とも河口からの距離です。<code>Distance (km)</code> を図全体の共通ラベルにし、<code>label</code> で受け取ってください。",
    "hint": "<code>fig.supxlabel('Distance (km)')</code> の戻り値を <code>label</code> に入れます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, (river, coast) = plt.subplots(1, 2)\nriver.plot([0, 1, 2], [12, 14, 13])\ncoast.plot([0, 1, 2], [15, 16, 15])\nlabel = fig.supxlabel('Time (h)')\nplt.close(fig)\nprint(label.get_text())",
    "demoOutput": "Time (h)",
    "input": "import matplotlib.pyplot as plt\n\nfig, (surface, deep) = plt.subplots(1, 2)\nsurface.plot([0, 1, 2], [22, 25, 27])\ndeep.plot([0, 1, 2], [28, 29, 30])\nlabel = ...\nif label is not ...:\n    print(label.get_text())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (surface, deep) = plt.subplots(1, 2)\nsurface.plot([0, 1, 2], [22, 25, 27])\ndeep.plot([0, 1, 2], [28, 29, 30])\nlabel = fig.supxlabel('Distance (km)')\nplt.close(fig)\nprint(label.get_text())",
    "output": "Distance (km)",
    "api": [
      [
        "matplotlib.figure.Figure.supxlabel",
        "method"
      ]
    ]
  },
  {
    "id": "research-rectangle",
    "prior": [
      "tuple-make",
      "点の二つの座標を一組にする"
    ],
    "title": "Rectangle で図の注目範囲を囲む",
    "goal": "観測図の一部分を、データの座標で指定して囲む",
    "rule": "<code>Rectangle((x, y), 幅, 高さ)</code> は長方形の部品を作ります。この例では通常の向きの軸を使うので、<code>(x, y)</code> は左下の座標です。<code>fill=False</code> にすると枠線だけを描けます。",
    "compare": "<code>Rectangle</code> で寸法を決めて部品を作ります。用意された <code>ax.add_patch</code> に渡すと、その描画枠のデータ座標に長方形が加わります。",
    "trace": "左下を <code>(1, 2)</code>、幅を2、高さを3にします。右上は <code>(3, 5)</code> です。確認用の <code>get_bbox()</code> は、できた部品の両端の座標を読める形にします。",
    "question": "左下の点を変えずに高さだけを4にした場合、右上の座標はどうなりますか？",
    "prediction": "右上は <code>(3, 6)</code> です。横の位置はそのままで、縦の位置は左下の2に新しい高さ4を足します。",
    "task": "仮の流速の図で、左下が <code>(2, 1)</code>、右上が <code>(5, 4)</code> の注目範囲を枠線だけで囲む長方形 <code>window</code> を作ってください。",
    "hint": "右上から左下を引くと、幅と高さはともに3です。角の二組を渡す代わりに、左下・幅・高さの順で書きます。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Rectangle\n\nfig, ax = plt.subplots()\nax.plot([0, 2, 4], [1, 3, 6])\nwindow = Rectangle((1, 2), 2, 3, fill=False)\nax.add_patch(window)\nbounds = window.get_bbox()\nplt.close(fig)\nprint('左下', bounds.x0, bounds.y0)\nprint('右上', bounds.x1, bounds.y1)",
    "demoOutput": "左下 1.0 2.0\n右上 3.0 5.0",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Rectangle\n\nfig, ax = plt.subplots()\nax.plot([0, 3, 6], [2, 3, 5])\nwindow = ...\nif window is not ...:\n    ax.add_patch(window)\n    bounds = window.get_bbox()\n    print('左下', bounds.x0, bounds.y0)\n    print('右上', bounds.x1, bounds.y1)\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.patches import Rectangle\n\nfig, ax = plt.subplots()\nax.plot([0, 3, 6], [2, 3, 5])\nwindow = Rectangle((2, 1), 3, 3, fill=False)\nax.add_patch(window)\nbounds = window.get_bbox()\nplt.close(fig)\nprint('左下', bounds.x0, bounds.y0)\nprint('右上', bounds.x1, bounds.y1)",
    "output": "左下 2.0 1.0\n右上 5.0 4.0",
    "api": [
      [
        "matplotlib.patches.Rectangle",
        "class"
      ]
    ]
  },
  {
    "id": "research-path-effects",
    "prior": [
      "list-item",
      "並べた値を順番どおりに読む"
    ],
    "title": "Stroke と Normal で図の文字を縁取る",
    "goal": "観測点のラベルを、背景と重なっても読めるようにする",
    "rule": "描画効果のリストは先頭から適用されます。<code>Stroke</code> は輪郭の太さと色を変えて描く効果です。その上に <code>Normal()</code> で本来の色の文字を重ねると、輪郭が縁取りになります。",
    "compare": "<code>Stroke(linewidth=3, foreground='black')</code> は黒く太い輪郭を描きます。<code>Normal()</code> は <code>ax.text</code> で決めた白い文字を通常の形で描き直します。",
    "trace": "白い観測点ラベルに、黒い輪郭と元の文字を順に重ねます。用意された <code>set_path_effects</code> に効果のリストを渡します。描画の後で、設定した効果の名前を順に表示します。",
    "question": "効果の並びを <code>[Normal(), Stroke(...)]</code> にすると、どの色が後から描かれますか？",
    "prediction": "輪郭の色が後から描かれます。太い輪郭で元の文字の一部が覆われることがあるので、ここでは最後に <code>Normal()</code> を置きます。",
    "task": "観測地点 <code>Coast</code> の白い文字に、太さ4の黒い縁を付けます。<code>effects</code> に輪郭、元の文字の順で効果を用意してください。",
    "hint": "<code>effects = [Stroke(linewidth=4, foreground='black'), Normal()]</code> と書きます。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.patheffects import Normal, Stroke\n\nfig, ax = plt.subplots()\nax.set_facecolor('gray')\nax.plot([0, 1, 2], [7, 8, 6])\nlabel = ax.text(1, 8, 'River', color='white')\neffects = [Stroke(linewidth=3, foreground='black'), Normal()]\nlabel.set_path_effects(effects)\nfig.canvas.draw()\nnames = [type(effect).__name__ for effect in label.get_path_effects()]\nplt.close(fig)\nprint(', '.join(names))",
    "demoOutput": "Stroke, Normal",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.patheffects import Normal, Stroke\n\nfig, ax = plt.subplots()\nax.set_facecolor('gray')\nax.plot([0, 1, 2], [6, 8, 9])\nlabel = ax.text(1, 8, 'Coast', color='white')\neffects = ...\nif effects is not ...:\n    label.set_path_effects(effects)\n    fig.canvas.draw()\n    names = [type(effect).__name__ for effect in label.get_path_effects()]\n    print(', '.join(names))\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.patheffects import Normal, Stroke\n\nfig, ax = plt.subplots()\nax.set_facecolor('gray')\nax.plot([0, 1, 2], [6, 8, 9])\nlabel = ax.text(1, 8, 'Coast', color='white')\neffects = [Stroke(linewidth=4, foreground='black'), Normal()]\nlabel.set_path_effects(effects)\nfig.canvas.draw()\nnames = [type(effect).__name__ for effect in label.get_path_effects()]\nplt.close(fig)\nprint(', '.join(names))",
    "output": "Stroke, Normal",
    "api": [
      [
        "matplotlib.patheffects.Stroke",
        "class"
      ],
      [
        "matplotlib.patheffects.Normal",
        "class"
      ]
    ]
  },
  {
    "id": "research-colormaps",
    "prior": [
      "dict-store",
      "キーを使い、対応するものを取り出す"
    ],
    "title": "matplotlib.colormaps から配色を名前で取り出す",
    "goal": "観測値を色分けする図に、登録された配色を使う",
    "rule": "<code>matplotlib.colormaps['名前']</code> は、数値を色に対応付けるカラーマップを取り出します。名前は辞書のキーのように角括弧で指定します。",
    "compare": "<code>'Blues'</code> は配色の名前を表す文字列です。<code>matplotlib.colormaps['Blues']</code> は、青の濃さを変えて値を表すカラーマップそのものです。",
    "trace": "青系のカラーマップを取り出し、<code>cmap=cmap</code> で格子の図に渡します。確認用の <code>image.get_cmap().name</code> で実際に図に付いた配色の名前を読みます。",
    "question": "<code>'Blues'</code> を <code>'Greens'</code> に変えると、格子の観測値も変わりますか？",
    "prediction": "元の観測値は同じです。各値を示す色が、緑の濃さを使う配色に変わります。",
    "task": "仮の水深を並べた格子を、<code>plasma</code> の配色で描いてください。<code>matplotlib.colormaps</code> から取り出したカラーマップを <code>cmap</code> に入れます。",
    "hint": "<code>cmap = matplotlib.colormaps['plasma']</code> と書きます。登録された名前の大文字と小文字を保ちます。",
    "demo": "import matplotlib\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncmap = matplotlib.colormaps['Blues']\nimage = ax.imshow([[2, 4], [3, 6]], cmap=cmap)\nused = image.get_cmap().name\nplt.close(fig)\nprint('配色', used)",
    "demoOutput": "配色 Blues",
    "input": "import matplotlib\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncmap = ...\nif cmap is not ...:\n    image = ax.imshow([[2, 5], [4, 8]], cmap=cmap)\n    used = image.get_cmap().name\n    print('配色', used)\nplt.close(fig)\n",
    "solution": "import matplotlib\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncmap = matplotlib.colormaps['plasma']\nimage = ax.imshow([[2, 5], [4, 8]], cmap=cmap)\nused = image.get_cmap().name\nplt.close(fig)\nprint('配色', used)",
    "output": "配色 plasma",
    "api": [
      [
        "matplotlib.colormaps",
        "attribute"
      ]
    ]
  },
  {
    "id": "research-mathtext-parser",
    "prior": [
      "str-len",
      "len で並びにある要素の個数を数える"
    ],
    "title": "MathTextParser で図に書く数式を読み取る",
    "goal": "軸ラベルに使う数式が Matplotlib で読み取れるか確かめる",
    "rule": "<code>MathTextParser('path')</code> は数式を読み取る道具を作ります。<code>parser.parse(ラベル)</code> に文字列を渡すと、文字の形と配置の情報が返ります。Matplotlib の数式部分は <code>$</code> 二つで囲みます。",
    "compare": "<code>'N2'</code> は文字と数字を横に並べます。<code>'$N^2$'</code> の <code>^</code> は、その後の2を上付きの位置に置く指定です。",
    "trace": "<code>parser.parse('$N^2$')</code> は、図に置く <code>N</code> と上付きの <code>2</code> の情報を返します。<code>result.glyphs</code> は、図に描く文字の形と位置を並べたものです。",
    "question": "<code>'$N_2$'</code> と書いたら、2の位置と描く文字の個数はどうなりますか？",
    "prediction": "2は下付きになります。描く文字は <code>N</code> と <code>2</code> の二つです。",
    "task": "観測の式ラベル <code>formula</code> を読み取ってください。<code>MathTextParser('path')</code> で <code>parser</code> を作り、読み取った結果を <code>result</code> に入れます。出力の3は <code>u</code> と下付きの <code>1</code>、<code>0</code> を数えた値です。",
    "hint": "<code>parser.parse(formula)</code> を使います。用意されたラベルでは <code>_</code> の後の <code>{10}</code> が、下付きにする二桁を一組にします。",
    "demo": "from matplotlib.mathtext import MathTextParser\n\nparser = MathTextParser('path')\nresult = parser.parse('$N^2$')\nprint('描く文字の数', len(result.glyphs))",
    "demoOutput": "描く文字の数 2",
    "input": "from matplotlib.mathtext import MathTextParser\n\nformula = '$u_{10}$'\nparser = ...\nresult = ...\nif result is not ...:\n    print('描く文字の数', len(result.glyphs))",
    "solution": "from matplotlib.mathtext import MathTextParser\n\nformula = '$u_{10}$'\nparser = MathTextParser('path')\nresult = parser.parse(formula)\nprint('描く文字の数', len(result.glyphs))",
    "output": "描く文字の数 3",
    "api": [
      [
        "matplotlib.mathtext.MathTextParser",
        "class"
      ],
      [
        "matplotlib.mathtext.MathTextParser.parse",
        "method"
      ]
    ]
  },
  {
    "id": "research-subprocess-check-output",
    "prior": [
      "encode-decode",
      "出力のバイト列を文字に直す"
    ],
    "api": [
      [
        "subprocess",
        "module"
      ],
      [
        "subprocess.check_output",
        "function"
      ]
    ],
    "title": "subprocess.check_output で別プログラムの出力を受け取る",
    "goal": "別プログラムの出力と、画面に表示する操作を区別する",
    "rule": "subprocess.check_output にプログラム名と引数をリストで渡すと、実行が成功した場合に標準出力を返します。text=True を付けない場合はバイト列、付けると文字列です。終了コードが0以外なら CalledProcessError が出ます。",
    "compare": "<table><tr><th>書き方</th><th>起きること</th></tr><tr><td><code>subprocess.check_output(['python', '-c', \"print('件数 8')\"], text=True)</code></td><td>PCでは <code>python</code> を起動し、<code>-c</code> の直後の指示を渡します。別のPythonが書いた「件数 8」と末尾の改行を一つの文字列として受け取ります。ブラウザ版のPyodide 0.27.7では起動時に OSError: [Errno 138] emscripten does not support processes が出ます。</td></tr><tr><td><code>format_output(8)</code></td><td>見本では同じ文字をこのPythonの関数で組み立てます。</td></tr></table>",
    "trace": "見本の引数は整数8です。format_output は末尾が改行の文字列を返し、変数 text に保存します。print(text, end='') が一行だけ表示します。",
    "question": "text を変数に保存した時点で、8が画面に表示されますか？",
    "prediction": "表示には print が必要です。値を受け取る行と表示する行は別です。",
    "task": "ファイル件数5を format_output に渡し、戻った文字列を out に受け取ります。用意された print が「件数 5」を一行に表示するようにしてください。",
    "hint": "関数へ渡すのは count です。戻り値を out に代入します。",
    "demo": "def format_output(count):\n    return f'件数 {count}\\n'\n\ntext = format_output(8)\nprint(text, end='')",
    "demoOutput": "件数 8",
    "input": "def format_output(count):\n    return f'件数 {count}\\n'\n\ncount = 5\nout = ''  # この空欄に、用意済みの関数の戻り値を入れる\nprint(out, end='')",
    "solution": "def format_output(count):\n    return f'件数 {count}\\n'\n\ncount = 5\nout = format_output(count)\nprint(out, end='')",
    "output": "件数 5"
  },
  {
    "id": "research-process-pool",
    "prior": [
      "argument-mutation",
      "関数へ値を渡す"
    ],
    "api": [
      [
        "concurrent.futures",
        "module"
      ],
      [
        "concurrent.futures.ProcessPoolExecutor",
        "class"
      ]
    ],
    "title": "ProcessPoolExecutor でケースごとに処理を渡す",
    "goal": "ケースを別々に処理するとき、結果を入力順に受け取る",
    "rule": "ProcessPoolExecutor は別プロセスに仕事を分ける道具です。pool.map(関数, 並び) は並びの各値を関数へ渡し、結果を取り出すときは入力順です。先に終わった順とは異なります。",
    "compare": "<table><tr><th>環境</th><th>書き方</th><th>順番</th></tr><tr><td>PCのPython</td><td><code>with ProcessPoolExecutor(max_workers=2) as pool:</code> の内側で <code>list(pool.map(double, cases))</code></td><td>例えば、ケース <code>[3, 1, 2]</code> が <code>1 → 2 → 3</code> の順に終わっても、受け取る値は <code>[6, 2, 4]</code> です。</td></tr><tr><td>ブラウザ版</td><td>別プロセスに必要な _multiprocessing がなく、ModuleNotFoundError が出ます。練習では for で一件ずつ呼びます。</td><td>この練習では実行も受け取りも入力順です。</td></tr></table>",
    "trace": "cases が [3, 1, 2] なので double(3)、double(1)、double(2) の順に呼ぶと、戻り値が6、2、4になります。out に追加すると、この順のリストが見えます。",
    "question": "3、1、2を小さい順に並べてから処理する必要がありますか？",
    "prediction": "受け取る結果を入力と同じ順にしたいので、そのまま渡します。最初の答えは3から作ります。",
    "task": "与えられた [4, 1] を for で読み、一つずつ double へ渡します。戻り値を results に追加し、最後に [8, 2] を表示します。",
    "hint": "繰り返しの内側に results.append(double(case)) を置きます。",
    "demo": "def double(case):\n    return case * 2\n\ncases = [3, 1, 2]\nout = []\nfor case in cases:\n    out.append(double(case))\nprint(out)",
    "demoOutput": "[6, 2, 4]",
    "input": "def double(case):\n    return case * 2\n\ncases = [4, 1]\nresults = []\n",
    "solution": "def double(case):\n    return case * 2\n\ncases = [4, 1]\nresults = []\nfor case in cases:\n    results.append(double(case))\nprint(results)",
    "output": "[8, 2]"
  },
  {
    "id": "research-spawn-context",
    "prior": [
      "main-guard",
      "直接実行した場合だけ処理する"
    ],
    "api": [
      [
        "multiprocessing",
        "module"
      ],
      [
        "multiprocessing.get_context",
        "function"
      ]
    ],
    "title": "multiprocessing.get_context で仕事の始め方を選ぶ",
    "goal": "spawn と、処理に必要な引数を明示して渡す意味を読む",
    "rule": "multiprocessing.get_context('spawn') は、新しいPythonを起動する方式を選びます。Process(target=関数, args=タプル) に渡した引数は、その新しいPythonで関数を呼ぶときに使います。get_context の時点では仕事は始まりません。",
    "compare": "<table><tr><th>段階</th><th>PCのPythonでの書き方</th></tr><tr><td>方式の選択</td><td><code>ctx = multiprocessing.get_context('spawn')</code></td></tr><tr><td>開始と待機</td><td><code>p = ctx.Process(target=report, args=(7,))</code>、<code>p.start()</code>、<code>p.join()</code>。起動処理は main ガードの内側へ置きます。</td></tr></table><p>ブラウザ版のPyodideでは子プロセスの開始に必要な _multiprocessing がないため、開始処理で ModuleNotFoundError が出ます。見本は別プロセスを作らず、引数をタプルから渡します。</p>",
    "trace": "args は (7,) なので、report(*args) を実行すると count に7が入ります。report が戻した文字列「ケース 7」を print が表示します。",
    "question": "args=(7) と書くと、要素が一つのタプルになりますか？",
    "prediction": "なりません。一つの要素をタプルにするには (7,) とカンマを書きます。",
    "task": "report に渡すケース番号2を一つだけ入れたタプル job を作ります。job の中身を report の引数に広げて渡し、「ケース 2」を表示します。",
    "hint": "job = (2,) と書き、print(report(*job)) でタプルの中身を渡します。",
    "demo": "def report(count):\n    return f'ケース {count}'\n\nargs = (7,)\nprint(report(*args))",
    "demoOutput": "ケース 7",
    "input": "def report(count):\n    return f'ケース {count}'\n",
    "solution": "def report(count):\n    return f'ケース {count}'\n\njob = (2,)\nprint(report(*job))",
    "output": "ケース 2"
  },
  {
    "id": "research-file-lock",
    "prior": [
      "finally-block",
      "処理が終わったときに片付ける"
    ],
    "api": [
      [
        "fcntl",
        "module"
      ],
      [
        "fcntl.flock",
        "function"
      ]
    ],
    "title": "fcntl.flock で同じファイルへの書き込みを順番にする",
    "goal": "排他ロックを取る、書く、解放するの順を読む",
    "rule": "対応するOSでは fcntl.flock(開いたファイルの番号, fcntl.LOCK_EX) で排他ロックを取れます。同じファイルのロックを使う書き手は、先に取った側が解放するまで待ちます。LOCK_UN を渡すと解放します。",
    "compare": "<table><tr><th>書き方</th><th>意味</th></tr><tr><td><code>fcntl.flock(file.fileno(), fcntl.LOCK_EX)</code></td><td>開いたファイルを指す番号で、そのファイルを一人で使う権利を取ります。</td></tr><tr><td><code>fcntl.flock(file.fileno(), fcntl.LOCK_UN)</code></td><td>解放します。途中の例外でも解放処理を通るように finally を使えます。</td></tr></table><p>ブラウザ版では import fcntl が ModuleNotFoundError になります。練習ではロックを作らず、二件の処理の順番を文字で確かめます。</p>",
    "trace": "A について「A 開始」「A 保存」「A 終了」を順に出します。最後まで終わってからBに進みます。これはブラウザで一件ずつ処理する例です。",
    "question": "保存で例外が起きた場合でも、解放に相当する処理を保証するには、どこへ書きますか？",
    "prediction": "finally の内側です。途中でエラーがあっても最後の処理に進みます。",
    "task": "ケース岸と沖を順に処理します。各ケースで「名前 開始」の直後に「名前 終了」を出し、岸 開始、岸 終了、沖 開始、沖 終了の4行にしてください。",
    "hint": "for で一件ずつ取り出し、2つの print を同じ深さで並べます。",
    "demo": "for case in ['A', 'B']:\n    print(case, '開始')\n    print(case, '保存')\n    print(case, '終了')",
    "demoOutput": "A 開始\nA 保存\nA 終了\nB 開始\nB 保存\nB 終了",
    "input": "cases = ['岸', '沖']\n",
    "solution": "cases = ['岸', '沖']\nfor case in cases:\n    print(case, '開始')\n    print(case, '終了')",
    "output": "岸 開始\n岸 終了\n沖 開始\n沖 終了"
  }
];

const researchToolModuleLinks = {
  "itertools": [
    "research-itertools-groupby",
    "for で順に読める値を、連続した区間に分けたり、つないだり、必要な位置だけ取ったりできます。"
  ],
  "ast": [
    "research-ast-parse",
    "Pythonのコードを文字で渡すと、代入や呼び出しのような部分を調べる道具が使えます。"
  ],
  "difflib": [
    "research-difflib-get-close-matches",
    "文字列を比べる道具です。例えば入力した設定名に似た候補を探せます。"
  ],
  "tempfile": [
    "research-tempfile-mkdtemp",
    "一時的に使うファイルやフォルダを、ほかの作業と名前が重ならないように作れます。"
  ],
  "shutil": [
    "research-shutil-copyfileobj",
    "ファイルのコピーなどの道具です。開いているファイルから別のファイルに中身を移すこともできます。"
  ],
  "zipfile": [
    "research-zipfile-zipfile",
    "ZIPファイルを開く道具です。例えば、格納されているファイルの名前を一覧にできます。"
  ],
  "matplotlib.patheffects": [
    "research-path-effects",
    "図の文字や線にふちどりを付けるなど、同じ形を重ねて描く方法を指定する道具です。"
  ],
  "matplotlib.mathtext": [
    "research-mathtext-parser",
    "Matplotlibの図で数式として描きたい文字を調べる道具です。"
  ]
};

const researchToolApi = Object.fromEntries(researchToolLessons.flatMap(({id, rule, api}) =>
  api.map(([name, kind]) => [name, {id, kind, purpose: rule.replace(/<\/?code>/g, "")}])));
for (const [name, [id, purpose]] of Object.entries(researchToolModuleLinks)) {
  researchToolApi[name] = {id, kind: "module", purpose};
}
const foundationResearchToolSteps = researchToolLessons.map(lesson => guidedFoundationLesson({
  ...lesson,
  links: lesson.api.map(([name]) => ["index.html?lesson=api-lesson&amp;api=" + encodeURIComponent(name), "辞書で読む｜" + name])
}, lesson.prior));
