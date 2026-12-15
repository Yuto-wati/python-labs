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
  },
  {
    "id": "research-dec15-lru-cache",
    "prior": [
      "decorator-read",
      "@ を付けた関数の名前で、設定を加えた関数を呼ぶ"
    ],
    "api": [
      [
        "functools.lru_cache",
        "function"
      ]
    ],
    "title": "lru_cache() で、同じ引数の結果を再利用する",
    "goal": "同じ入力で呼ばれたときに計算を繰り返さない関数を作る",
    "rule": "関数の定義の上に <code>@lru_cache(maxsize=None)</code> を置くと、引数ごとに返り値を保存します。同じ引数で次に呼ぶと、関数の中を動かさずに保存した値を返します。maxsize=None は保存する件数に上限を設けない指定です。数や文字列など、辞書のキーに使える値を引数にします。",
    "compare": "デコレーターがなければ <code>minutes(2)</code> を呼ぶたびに、関数内の print と掛け算を実行します。保存した答えを使う場合、外側の print は動いても関数内の print は動きません。",
    "trace": "<table><tr><th>呼び出し</th><th>関数の中</th><th>返り値</th></tr><tr><td>minutes(2)</td><td>「計算 2」を表示</td><td>120 を保存して返す</td></tr><tr><td>minutes(1)</td><td>「計算 1」を表示</td><td>60 を保存して返す</td></tr><tr><td>minutes(2)</td><td>動かない</td><td>保存した 120 を返す</td></tr></table>",
    "question": "さらに minutes(1) を呼ぶと「計算 1」は表示されますか？",
    "prediction": "関数の中は動かず、すでに保存した 60 が返ります。",
    "task": "cell_width の定義に lru_cache を付け、同じセル数なら計算済みの幅を使うようにしてください。「計算 4」「20」「20」「計算 3」「15」の順に表示します。",
    "hint": "def cell_width のすぐ上に、保存件数の上限を設けないデコレーターを書きます。",
    "demo": "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef minutes(hours):\n    print('計算', hours)\n    return hours * 60\n\nprint(minutes(2))\nprint(minutes(1))\nprint(minutes(2))",
    "demoOutput": "計算 2\n120\n計算 1\n60\n120",
    "input": "from functools import lru_cache\n\n# 次の関数に結果の保存を設定する\ndef cell_width(cells):\n    print('計算', cells)\n    return cells * 5\n\nprint(cell_width(4))\nprint(cell_width(4))\nprint(cell_width(3))",
    "solution": "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef cell_width(cells):\n    print('計算', cells)\n    return cells * 5\n\nprint(cell_width(4))\nprint(cell_width(4))\nprint(cell_width(3))",
    "output": "計算 4\n20\n20\n計算 3\n15"
  },
  {
    "id": "research-dec15-combinations",
    "prior": [
      "unpack-assign",
      "一組の値を複数の名前で受け取る"
    ],
    "api": [
      [
        "itertools.combinations",
        "class"
      ]
    ],
    "title": "combinations() で、地点のペアを一組ずつ作る",
    "goal": "地点どうしを一度ずつ比べるためのペアを作る",
    "rule": "<code>combinations(並び, 個数)</code> は、並びの異なる位置から指定した個数を選び、タプルで一組ずつ渡します。組の内側は元の並びと同じ順です。選べる位置が足りないと、一組も返りません。",
    "compare": "二重の for で全地点を組み合わせると、同じ地点を二回選んだり、「岸 沖」と「沖 岸」の両方が出たりします。combinations で二つずつ選ぶ場合は、左の位置とその右の位置を一度ずつ組にします。",
    "trace": "二つずつ選ぶと、一つ目に「岸」を選ぶ組が「岸 川」「岸 沖」、続いて一つ目に「川」を選ぶ組が「川 沖」です。各組の二つの値を for の左側で受け取ります。",
    "question": "combinations(['岸'], 2) を for で読むと、ループの内側は何回動きますか？",
    "prediction": "0回です。一つの位置から二つは選べません。",
    "task": "stations から二地点ずつの組を作り、二つの地点名を一行に表示してください。「岬 港」「岬 沖」「港 沖」の三行です。",
    "hint": "combinations に stations と 2 を渡します。for の左側で二つの名前をカンマで区切って受け取ります。",
    "demo": "from itertools import combinations\n\nfor first, second in combinations(['岸', '川', '沖'], 2):\n    print(first, second)",
    "demoOutput": "岸 川\n岸 沖\n川 沖",
    "input": "from itertools import combinations\n\nstations = ['岬', '港', '沖']\n",
    "solution": "from itertools import combinations\n\nstations = ['岬', '港', '沖']\nfor first, second in combinations(stations, 2):\n    print(first, second)",
    "output": "岬 港\n岬 沖\n港 沖"
  },
  {
    "id": "research-dec15-removeprefix",
    "prior": [
      "str-starts-ends",
      "文字列の先頭が指定の文字列かを調べる"
    ],
    "api": [
      [
        "str.removeprefix",
        "method"
      ]
    ],
    "title": "removeprefix() で、決まった接頭辞を一度だけ外す",
    "goal": "研究結果の名前から先頭の印を外して、ケース名を取り出す",
    "rule": "<code>名前.removeprefix(接頭辞)</code> は、先頭が接頭辞の文字列と完全に一致したら、その長さだけ先頭から外した文字列を返します。先頭が一致しない場合は同じ内容を返します。元の名前は変わりません。",
    "compare": "<code>name.startswith(\"case_\")</code> は一致するかどうかを True または False で返します。<code>name.removeprefix(\"case_\")</code> は、その先頭を外したあとの文字列を返します。",
    "trace": "case_east は case_ で始まるので east になります。old_case_west では case_ が途中にあるので、old_case_west のままです。",
    "question": "文字列 'case_case_north' から 'case_' を一回だけ removeprefix() で外すとどうなりますか？",
    "prediction": "case_north になります。1回の呼び出しで外すのは先頭の一つです。",
    "task": "headings の各名前に対し、先頭にある run_ を一つだけ外した結果を表示してください。出力は「north」「old_run_south」「run_west」の三行です。",
    "hint": "for で名前を一つずつ読み、その名前の removeprefix() に取り除く接頭辞を渡します。",
    "demo": "for name in ['case_east', 'old_case_west']:\n    print(name.removeprefix('case_'))",
    "demoOutput": "east\nold_case_west",
    "input": "headings = ['run_north', 'old_run_south', 'run_run_west']\n",
    "solution": "headings = ['run_north', 'old_run_south', 'run_run_west']\nfor name in headings:\n    print(name.removeprefix('run_'))",
    "output": "north\nold_run_south\nrun_west"
  },
  {
    "id": "research-dec15-isalnum",
    "prior": [
      "bool-not",
      "真偽の結果を条件に使う"
    ],
    "api": [
      [
        "str.isalnum",
        "method"
      ]
    ],
    "title": "isalnum() で、地点名が文字と数字だけか調べる",
    "goal": "地点の入力から文字と数字だけでできた名前を選ぶ",
    "rule": "<code>名前.isalnum()</code> は、1文字以上あり、全ての文字が文字（漢字やかななどを含む）または数字なら True を返します。空文字、空白やハイフンが入る名前では False を返します。",
    "compare": "<code>名前.isalpha()</code> は全てが文字の場合に True を返します。たとえば「岸2」は数字も入っているため isalpha() では False、isalnum() では True です。",
    "trace": "A7 は文字と数字なので True、A_7 は下線を含むので False、空文字は一文字もないため False です。",
    "question": "「38」は文字が一つもない場合でも isalnum() が True になりますか？",
    "prediction": "True になります。全ての文字が数字だからです。",
    "task": "labels を一つずつ調べ、isalnum() が True の名前だけを表示してください。出力は「B12」「河口3」の二行です。",
    "hint": "for の内側で名前の isalnum() を呼び、その結果を if の条件に使います。",
    "demo": "for label in ['A7', 'A_7', '']:\n    print(label.isalnum())",
    "demoOutput": "True\nFalse\nFalse",
    "input": "labels = ['B12', '河口3', '沖-東', '', 'N 2']\n",
    "solution": "labels = ['B12', '河口3', '沖-東', '', 'N 2']\nfor label in labels:\n    if label.isalnum():\n        print(label)",
    "output": "B12\n河口3"
  },
  {
    "id": "research-dec15-shebang",
    "prior": [
      "comment",
      "# で始まる行を Python はコメントとして読む"
    ],
    "api": [
      [
        "shebang",
        "syntax"
      ]
    ],
    "title": "シェバンで、直接起動するスクリプトの Python を指定する",
    "goal": "POSIX 系の環境で直接起動するスクリプトの先頭に、使う処理系を指定する",
    "rule": "<code>#!/usr/bin/env python3</code> はシェバンと呼ばれる指定です。Linux などで実行権限のあるファイルを <code>./report.py</code> として起動すると、OS が先頭行を読み、env が PATH から python3 を探します。",
    "compare": "<code>python3 report.py</code> ではコマンドの python3 が処理系を決めます。Python 自身は <code>#!</code> で始まる行をコメントとして読みます。この練習では、文字列に用意したスクリプトの先頭行を取り出して、指定を確認します。",
    "trace": "三重引用符の内側が、ファイルに書く内容です。splitlines() がその文字列を行ごとに分け、[0] が先頭行の #!/usr/bin/env python3 を選びます。",
    "question": "シェバンの前に空行を入れると、OS はそのシェバンを使って直接起動できますか？",
    "prediction": "シェバンはファイルの最初に必要です。空行があると、先頭の二文字が #! になりません。",
    "task": "source の一行目を、PATH から python3 を探すシェバンに書き換えてください。出力欄で「#!/usr/bin/env python3」を確認します。",
    "hint": "三重引用符の直後から #! で始め、/usr/bin/env と python3 の間に空白を一つ書きます。",
    "demo": "source = \"\"\"#!/usr/bin/env python3\nprint('観測開始')\n\"\"\"\nprint(source.splitlines()[0])",
    "demoOutput": "#!/usr/bin/env python3",
    "input": "source = \"\"\"# このファイルの最初の行\nprint('集計準備')\n\"\"\"\nprint(source.splitlines()[0])",
    "solution": "source = \"\"\"#!/usr/bin/env python3\nprint('集計準備')\n\"\"\"\nprint(source.splitlines()[0])",
    "output": "#!/usr/bin/env python3"
  },
  {
    "id": "research-dec15-sys-path-insert",
    "prior": [
      "own-module",
      "別ファイルに定義した名前を import する"
    ],
    "api": [
      [
        "sys.path.insert",
        "method"
      ]
    ],
    "title": "sys.path.insert(0, ...) で、別の場所にある補助モジュールを読む",
    "goal": "補助ファイルのあるフォルダーを import の探索先の先頭に加える",
    "rule": "sys.path は、ファイルからモジュールを読み込むときの探索先を並べたリストです。<code>sys.path.insert(0, str(フォルダー))</code> は、その場所をリストの先頭に加えます。たとえばスクリプトが <code>scripts/report.py</code>、補助が <code>tools/labels.py</code> なら、補助を置いた tools の場所を加えます。",
    "compare": "<code>sys.path.append(...)</code> は末尾に加えます。<code>insert(0, ...)</code> なら、ほかの探索先より先に調べます。すでに import 済みの同名モジュールがある場合は、通常そのモジュールが再利用されます。",
    "trace": "練習用の一時フォルダーに tools とその中の補助ファイルを作ります。tools_dir を文字列にして先頭に加えると、import がファイルを見つけます。最後に追加した探索先と読み込んだ補助モジュールを外します。",
    "question": "探索先のリストに補助ファイルそのもののパスを加えると、そのファイルを補助モジュールの名前で読めますか？",
    "prediction": "この例ではフォルダーのパスが必要です。import はそのフォルダーでモジュール名に対応する .py ファイルを探します。",
    "task": "tools_dir を探索先の先頭に入れ、lab_dec15_station.py の label を読み込んで表示してください。出力は「河口」です。最後に探索先とモジュールを元に戻してください。",
    "hint": "str(tools_dir) を探索先の先頭へ入れます。try の中で from import と print を書き、finally では探索先と読み込んだ名前を除きます。後片付けの行は初期コードにあります。",
    "demo": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport sys\n\nwith TemporaryDirectory() as folder:\n    tools_dir = Path(folder) / 'tools'\n    tools_dir.mkdir()\n    (tools_dir / 'lab_dec15_labels.py').write_text(\n        \"label = '沖'\\n\", encoding='utf-8'\n    )\n    sys.path.insert(0, str(tools_dir))\n    try:\n        from lab_dec15_labels import label\n        print(label)\n    finally:\n        sys.path.remove(str(tools_dir))\n        sys.modules.pop('lab_dec15_labels', None)",
    "demoOutput": "沖",
    "input": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport sys\n\nwith TemporaryDirectory() as folder:\n    tools_dir = Path(folder) / 'tools'\n    tools_dir.mkdir()\n    (tools_dir / 'lab_dec15_station.py').write_text(\n        \"label = '河口'\\n\", encoding='utf-8'\n    )\n    # ここに探索先を追加する\n    try:\n        # ここで label を読み込んで表示する\n        pass\n    finally:\n        if str(tools_dir) in sys.path:\n            sys.path.remove(str(tools_dir))\n        sys.modules.pop('lab_dec15_station', None)",
    "solution": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport sys\n\nwith TemporaryDirectory() as folder:\n    tools_dir = Path(folder) / 'tools'\n    tools_dir.mkdir()\n    (tools_dir / 'lab_dec15_station.py').write_text(\n        \"label = '河口'\\n\", encoding='utf-8'\n    )\n    sys.path.insert(0, str(tools_dir))\n    try:\n        from lab_dec15_station import label\n        print(label)\n    finally:\n        sys.path.remove(str(tools_dir))\n        sys.modules.pop('lab_dec15_station', None)",
    "output": "河口"
  },
  {
    "id": "research-dec15-argparse-nargs",
    "prior": [
      "from-import-as",
      "標準モジュールから必要な名前を読み込む"
    ],
    "api": [
      [
        "argparse.ArgumentParser.add_argument.nargs",
        "parameter"
      ]
    ],
    "title": "nargs='+' で、一つのオプションに複数の値を受け取る",
    "goal": "一つ以上の地点名を、入力された順のリストで受け取る",
    "rule": "argparse で <code>parser.add_argument('--zones', nargs='+')</code> と登録すると、--zones の直後に一つ以上の値が必要になり、読んだ値をリストにします。練習の parse_args() には、コマンドの代わりに単語のリストを渡します。",
    "compare": "通常の <code>add_argument(\"--zones\")</code> は --zones が指定された場合に値を一つ読み、文字列で渡します。nargs=\"+\" の場合は、一件だけ受け取ったときもリストになります。",
    "trace": "parse_args() が --zones を見つけると、その直後の「岸」「沖」「湾」を順に読みます。受け取った結果の zones に三つの名前がリストで入ります。",
    "question": "--zones を入力した直後に値が一つもないと、zones は空リストになりますか？",
    "prediction": "引数のエラーで終了します。nargs=\"+\" は、そのオプションが現れたときに少なくとも一件を求める指定です。",
    "task": "--stations を、一つ以上の値を受け取るオプションとして登録してください。用意された入力を解析して「['岬', '港']」を表示します。",
    "hint": "add_argument() のキーワード引数 nargs に、プラス記号を文字列で渡します。",
    "demo": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--zones', nargs='+')\nargs = parser.parse_args(['--zones', '岸', '沖', '湾'])\nprint(args.zones)",
    "demoOutput": "['岸', '沖', '湾']",
    "input": "import argparse\n\nparser = argparse.ArgumentParser()\n# --stations を登録する\n# args = parser.parse_args(['--stations', '岬', '港'])\n# print(args.stations)",
    "solution": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--stations', nargs='+')\nargs = parser.parse_args(['--stations', '岬', '港'])\nprint(args.stations)",
    "output": "['岬', '港']"
  },
  {
    "id": "research-dec15-argparse-store-true",
    "prior": [
      "from-import-as",
      "標準モジュールから必要な名前を読み込む"
    ],
    "api": [
      [
        "argparse.ArgumentParser.add_argument.action",
        "parameter"
      ]
    ],
    "title": "action='store_true' で、オプションの有無を真偽にする",
    "goal": "試運転を指示するスイッチを作る",
    "rule": "argparse の <code>add_argument(..., action=\"store_true\")</code> で、値が続かないスイッチを登録できます。指定があれば True、指定がなければ標準では False です。練習では parse_args() に、コマンドに書く単語をリストで渡します。",
    "compare": "<code>add_argument(\"--preview\")</code> では、--preview の次に値が必要です。<code>add_argument(\"--preview\", action=\"store_true\")</code> では、--preview という単語だけで True になります。",
    "trace": "最初に空の入力を読み、preview の False が表示されます。次に --preview を一つ含む入力を読み、preview の True が表示されます。",
    "question": "action=\"store_true\" で登録した --preview のあとに、さらに False と入力する必要はありますか？",
    "prediction": "ありません。使うときは --preview だけを入力し、False にしたいときはオプションを省きます。",
    "task": "--dry-run を真偽のスイッチとして登録してください。結果を読む属性の名前は dry_run です。スイッチのない入力とある入力で、「False」「True」を表示します。",
    "hint": "add_argument() の action に文字列 \"store_true\" を渡します。長いオプション名にあるハイフンは、受け取る属性の名前で下線になります。",
    "demo": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--preview', action='store_true')\nprint(parser.parse_args([]).preview)\nprint(parser.parse_args(['--preview']).preview)",
    "demoOutput": "False\nTrue",
    "input": "import argparse\n\nparser = argparse.ArgumentParser()\n# --dry-run を登録する\n# print(parser.parse_args([]).dry_run)\n# print(parser.parse_args(['--dry-run']).dry_run)",
    "solution": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--dry-run', action='store_true')\nprint(parser.parse_args([]).dry_run)\nprint(parser.parse_args(['--dry-run']).dry_run)",
    "output": "False\nTrue"
  },
  {
    "id": "research-dec15-argparse-type-path",
    "prior": [
      "from-import-as",
      "標準モジュールから必要な名前を読み込む"
    ],
    "api": [
      [
        "argparse.ArgumentParser.add_argument.type",
        "parameter"
      ]
    ],
    "title": "type=Path で、入力された文字列をパスに変換する",
    "goal": "コマンドで受け取ったファイルの名前と拡張子を調べる",
    "rule": "argparse の <code>add_argument(\"data\", type=Path)</code> では、parse_args() が入力文字列を Path に渡して変換します。受け取った属性はパスを扱える値です。練習の parse_args() には、入力を単語のリストで渡します。",
    "compare": "<code>add_argument(\"data\")</code> なら結果の data は文字列です。<code>type=Path</code> を指定した場合は、Path の name や suffix で末尾の名前や拡張子を読めます。",
    "trace": "入力の \"obs/depth.tsv\" が Path に渡され、args.data に入ります。args.data.name は depth.tsv、args.data.suffix は .tsv です。",
    "question": "入力されたファイルがまだ存在しない場合も、type=Path でその場所を表す Path は作れますか？",
    "prediction": "作れます。Path への変換は、ファイルが存在するかの確認と別の処理です。",
    "task": "位置引数 output を、Path へ変換するように登録してください。用意された入力から、ファイル名と拡張子を表示します。出力は「profile.csv」「.csv」の二行です。",
    "hint": "一つ目の引数に登録名を書き、キーワード引数 type に Path を括弧なしで渡します。",
    "demo": "from pathlib import Path\nimport argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('data', type=Path)\nargs = parser.parse_args(['obs/depth.tsv'])\nprint(args.data.name)\nprint(args.data.suffix)",
    "demoOutput": "depth.tsv\n.tsv",
    "input": "from pathlib import Path\nimport argparse\n\nparser = argparse.ArgumentParser()\n# output を登録する\n# args = parser.parse_args(['results/profile.csv'])\n# print(args.output.name)\n# print(args.output.suffix)",
    "solution": "from pathlib import Path\nimport argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('output', type=Path)\nargs = parser.parse_args(['results/profile.csv'])\nprint(args.output.name)\nprint(args.output.suffix)",
    "output": "profile.csv\n.csv"
  },
  {
    "id": "research-dec15-argparse-raw-help",
    "prior": [
      "from-import-as",
      "標準モジュールから必要な名前を読み込む"
    ],
    "api": [
      [
        "argparse.RawDescriptionHelpFormatter",
        "class"
      ]
    ],
    "title": "RawDescriptionHelpFormatter で、説明文の改行を保つ",
    "goal": "ヘルプの概要を、用意した行分けと字下げのまま見せる",
    "rule": "argparse.ArgumentParser の <code>formatter_class=argparse.RawDescriptionHelpFormatter</code> は、概要の description や末尾の epilog に書いた改行と字下げを保つ指定です。format_help() で組み立てたヘルプを文字列として受け取れます。",
    "compare": "通常のヘルプでは、説明文の行や字下げが整え直されます。RawDescriptionHelpFormatter を使うと、description の「使い方」と、その下に字下げした各行を維持できます。",
    "trace": "description に改行と空白二つの字下げが入っています。format_help() にできた全文の中に description がそのまま含まれるので、in は True を返します。",
    "question": "formatter_class に説明文そのものを渡すと、説明の改行を保つ指定になりますか？",
    "prediction": "formatter_class に書くのは書式を決めるクラスです。説明の内容は description に書きます。",
    "task": "ArgumentParser の括弧の中に、description の改行と字下げを保つ設定を追加してください。出力は「True」です。",
    "hint": "キーワード formatter_class の値として argparse.RawDescriptionHelpFormatter を括弧なしで指定します。",
    "demo": "import argparse\n\ndescription = '使い方\\n  地点を選ぶ\\n  水深を読む'\nparser = argparse.ArgumentParser(\n    description=description,\n    formatter_class=argparse.RawDescriptionHelpFormatter,\n)\nprint(description in parser.format_help())",
    "demoOutput": "True",
    "input": "import argparse\n\ndescription = '流れ\\n  CSV を読む\\n  表を作る'\nparser = argparse.ArgumentParser(\n    description=description,\n    # ここに説明文の書式の設定を加える\n)\nprint(description in parser.format_help())",
    "solution": "import argparse\n\ndescription = '流れ\\n  CSV を読む\\n  表を作る'\nparser = argparse.ArgumentParser(\n    description=description,\n    formatter_class=argparse.RawDescriptionHelpFormatter,\n)\nprint(description in parser.format_help())",
    "output": "True"
  },
  {
    "id": "research-dec15-argparse-exit",
    "prior": [
      "except-several",
      "処理の途中で起きた例外を種類で受け取る"
    ],
    "api": [
      [
        "argparse.ArgumentParser.exit",
        "method"
      ]
    ],
    "title": "parser.exit() で、選んだ終了番号を返す",
    "goal": "入力を読み終えたあとに見つかった問題を終了番号で伝える",
    "rule": "argparse の <code>parser.exit(status=番号)</code> は SystemExit を起こして処理を終了します。受け取らなければ、その番号がプログラムの終了状態になります。message も渡すと、終了前にエラー用の出力先へその文を出します。",
    "compare": "関数の return は、その関数から呼び出し元へ戻ります。<code>parser.exit(status=3)</code> はスクリプトの終了を求めます。この練習では try と except で SystemExit を受け取り、終了番号を表示します。",
    "trace": "見本では limit が 0 なので parser.exit(status=3) に進みます。その下の「上限」の表示は飛ばされ、except が error.code の 3 を読んで表示します。",
    "question": "exit() を番号を指定せずに呼ぶと、終了番号は何になりますか？",
    "prediction": "既定の終了番号 0 になります。0 は正常終了を表す番号です。",
    "task": "validate() で測定点の数が 0 の場合に、終了番号 4 で終了する行を書いてください。出力は「終了番号 4」の一行です。",
    "hint": "if の内側の pass を、parser.exit() を status=4 で呼ぶ行に置き換えます。",
    "demo": "import argparse\n\nparser = argparse.ArgumentParser()\n\ntry:\n    limit = 0\n    if limit == 0:\n        parser.exit(status=3)\n    print('上限', limit)\nexcept SystemExit as error:\n    print('終了番号', error.code)",
    "demoOutput": "終了番号 3",
    "input": "import argparse\n\nparser = argparse.ArgumentParser()\n\ndef validate(samples):\n    if samples == 0:\n        # 測定点がなければ、ここで処理を終了する\n        pass\n    print('測定点', samples)\n\ntry:\n    validate(0)\nexcept SystemExit as error:\n    print('終了番号', error.code)",
    "solution": "import argparse\n\nparser = argparse.ArgumentParser()\n\ndef validate(samples):\n    if samples == 0:\n        # 測定点がなければ、ここで処理を終了する\n        parser.exit(status=4)\n    print('測定点', samples)\n\ntry:\n    validate(0)\nexcept SystemExit as error:\n    print('終了番号', error.code)",
    "output": "終了番号 4"
  },
  {
    "id": "research-dec15-argparse-suppress",
    "prior": [
      "from-import-as",
      "標準モジュールから必要な名前を読み込む"
    ],
    "api": [
      [
        "argparse.SUPPRESS",
        "constant"
      ]
    ],
    "title": "argparse.SUPPRESS で、受け取れるオプションをヘルプから隠す",
    "goal": "旧版の呼び出しを保ちながら、ヘルプには今使うオプションだけを表示する",
    "rule": "argparse で引数を登録するとき、<code>help=argparse.SUPPRESS</code> を渡すと、format_help() や --help にその引数を表示しません。parse_args() は登録した引数を引き続き受け取れます。",
    "compare": "<code>help=\"古い形式\"</code> を登録すると、ヘルプに引数名と説明が出ます。SUPPRESS は、その引数の説明をヘルプから隠すための決められた値です。",
    "trace": "見本の --internal は SUPPRESS を指定したので、ヘルプの文字列を調べた結果は False です。--internal と ok を渡すと、結果の internal に ok が入ります。",
    "question": "ヘルプから隠した --internal を、今までのように入力しても読めますか？",
    "prediction": "読めます。この指定が変えるのはヘルプへの表示です。",
    "task": "--legacy を受け取れる状態のまま、ヘルプから隠してください。用意された二行で「False」「2024」を表示します。",
    "hint": "add_argument() のキーワード help に argparse.SUPPRESS を指定します。",
    "demo": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--internal', help=argparse.SUPPRESS)\nprint('--internal' in parser.format_help())\nprint(parser.parse_args(['--internal', 'ok']).internal)",
    "demoOutput": "False\nok",
    "input": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\n    '--legacy',\n    # ヘルプからこのオプションを隠す\n)\nprint('--legacy' in parser.format_help())\nprint(parser.parse_args(['--legacy', '2024']).legacy)",
    "solution": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\n    '--legacy',\n    help=argparse.SUPPRESS,\n)\nprint('--legacy' in parser.format_help())\nprint(parser.parse_args(['--legacy', '2024']).legacy)",
    "output": "False\n2024"
  },
  {
    "id": "research-dec15-figure-subfigures",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Figure.subfigures で観測図を二つの区画に分ける",
    "goal": "一枚の図に、描画枠を別々に持てる区画を横並びで作る",
    "rule": "<code>fig.subfigures(行数, 列数, wspace=間隔)</code> は親図の中に小図を作ります。<code>wspace</code> は小図の平均幅に対する横方向のすき間の比です。1行2列なら左と右の小図を順に受け取れます。",
    "compare": "<code>plt.subplots</code> はデータを描く枠を作ります。<code>fig.subfigures</code> で作る区画には、<code>left.subplots()</code> などで描画枠を追加できます。",
    "trace": "1行2列を作り、左に1枠、右に上下2枠を置きます。<code>right.bbox.x0</code> は右区画の左端、<code>left.bbox.x1</code> は左区画の右端です。",
    "question": "右区画を横に2枠にするには、どこを変えますか？",
    "prediction": "<code>right.subplots(1, 2)</code> と書きます。親図の分け方は同じです。",
    "task": "図を左右に分け、横のすき間の比を0.3にしてください。左区画に上下2枠、右区画に1枠を作り、「2 1 True」と表示します。",
    "hint": "<code>left, right = fig.subfigures(1, 2, wspace=0.3)</code> と書き、それぞれの区画で <code>subplots</code> を呼びます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\nleft, right = fig.subfigures(1, 2, wspace=0.2)\nleft.subplots()\nright.subplots(2, 1)\nprint(len(left.axes), len(right.axes), right.bbox.x0 > left.bbox.x1)\nplt.close(fig)",
    "demoOutput": "1 2 True",
    "input": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\nleft = right = None\n# ここに書く\nif left is not None and right is not None:\n    print(len(left.axes), len(right.axes), right.bbox.x0 > left.bbox.x1)\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\nleft = right = None\nleft, right = fig.subfigures(1, 2, wspace=0.3)\nleft.subplots(2, 1)\nright.subplots()\nif left is not None and right is not None:\n    print(len(left.axes), len(right.axes), right.bbox.x0 > left.bbox.x1)\nplt.close(fig)",
    "output": "2 1 True",
    "api": [
      [
        "matplotlib.figure.Figure.subfigures",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-figure-add-gridspec",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Figure.add_gridspec で描画枠の縦横比を決める",
    "goal": "地図を広く、時刻欄を低く取れるように、行と列の相対的な大きさを指定する",
    "rule": "<code>fig.add_gridspec(行数, 列数, width_ratios=列の比, height_ratios=行の比)</code> は枠を置くための格子を返します。比は左の列から、上の行から順に渡します。",
    "compare": "<code>fig.subplots_adjust</code> は図の端と描画枠の間などの余白を調整します。<code>add_gridspec</code> の比は各行・各列が取る大きさを調整します。",
    "trace": "列の比を3対1、行の比を4対1にすると、左列に右列の3倍、上段に下段の4倍の場所を取ります。<code>fig.add_subplot(grid[0, 0])</code> は格子の左上に描画枠を作ります。",
    "question": "2列の幅を同じにしたいときは、どの引数を変えますか？",
    "prediction": "<code>width_ratios=[1, 1]</code> とします。行の高さの比はそのまま使えます。",
    "task": "2行2列の格子を、列の比が5対2、行の比が6対1になるように作り、左上に描画枠を追加してください。出力は「[5, 2]」と「[6, 1]」の2行です。",
    "hint": "<code>width_ratios</code> に左からの比、<code>height_ratios</code> に上からの比を渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\ngrid = fig.add_gridspec(2, 2, width_ratios=[3, 1], height_ratios=[4, 1])\nfig.add_subplot(grid[0, 0])\nprint(grid.get_width_ratios())\nprint(grid.get_height_ratios())\nplt.close(fig)",
    "demoOutput": "[3, 1]\n[4, 1]",
    "input": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\ngrid = None\n# ここに書く\nif grid is not None and len(fig.axes) == 1:\n    print(grid.get_width_ratios())\n    print(grid.get_height_ratios())\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig = plt.figure()\ngrid = None\ngrid = fig.add_gridspec(2, 2, width_ratios=[5, 2], height_ratios=[6, 1])\nfig.add_subplot(grid[0, 0])\nif grid is not None and len(fig.axes) == 1:\n    print(grid.get_width_ratios())\n    print(grid.get_height_ratios())\nplt.close(fig)",
    "output": "[5, 2]\n[6, 1]",
    "api": [
      [
        "matplotlib.figure.Figure.add_gridspec",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-figure-set-layout-engine",
    "prior": [
      "research-figure-subplots-adjust",
      "図の中の描画枠の位置を調整する"
    ],
    "title": "Figure.set_layout_engine で描画枠の配置を固定する",
    "goal": "最初に自動配置を済ませ、アニメーションの次のコマで枠が動かないようにする",
    "rule": "<code>fig.set_layout_engine(方式名)</code> は描画時の配置を制御します。<code>constrained</code> でラベルなどに合わせて余白を調整し、描画した後で <code>none</code> を渡すと、以降の自動調整を止めます。",
    "compare": "<code>plt.subplots(layout=\"constrained\")</code> は図を作るときに方式を選びます。<code>fig.set_layout_engine</code> はすでにある図の方式を変えます。",
    "trace": "最初の描画で縦軸のタイトルのための余白を取ります。次に自動調整を止めて横軸にタイトルを追加し、2回目の描画でも枠の位置が同じかを表示します。",
    "question": "自動調整を止める前に <code>fig.canvas.draw()</code> を呼ぶのは何のためですか？",
    "prediction": "最初に付けたラベルに合わせて余白を調整し、その結果を次の描画でも使うためです。",
    "task": "最初の描画の後、横軸にタイトルを追加する前に自動調整を止めてください。描画枠が動かなければ「True」が表示されます。",
    "hint": "<code>fig.set_layout_engine(\"none\")</code> の引数は文字列です。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(layout='constrained')\nax.set_ylabel('Current (m/s)')\nfig.canvas.draw()\ninitial = ax.get_position().bounds\nfig.set_layout_engine('none')\nax.set_xlabel('Time (h)')\nfig.canvas.draw()\nprint(ax.get_position().bounds == initial)\nplt.close(fig)",
    "demoOutput": "True",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(layout='constrained')\nax.set_ylabel('Salinity')\nfig.canvas.draw()\ninitial = ax.get_position().bounds\n# ここに書く\nax.set_xlabel('Distance (m)')\nfig.canvas.draw()\nprint(ax.get_position().bounds == initial)\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(layout='constrained')\nax.set_ylabel('Salinity')\nfig.canvas.draw()\ninitial = ax.get_position().bounds\nfig.set_layout_engine('none')\nax.set_xlabel('Distance (m)')\nfig.canvas.draw()\nprint(ax.get_position().bounds == initial)\nplt.close(fig)",
    "output": "True",
    "api": [
      [
        "matplotlib.figure.Figure.set_layout_engine",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-figure-align-ylabels",
    "prior": [
      "research-figure-subplots-adjust",
      "図の中の描画枠の位置を調整する"
    ],
    "title": "Figure.align_ylabels で縦軸タイトルをそろえる",
    "goal": "縦に並べた観測図で、縦軸タイトルの横位置を合わせる",
    "rule": "<code>fig.align_ylabels([上の枠, 下の枠])</code> は、同じ列にある描画枠の縦軸タイトルをそろえます。タイトルの位置は自動配置のままにし、位置を確かめる前に <code>fig.canvas.draw()</code> で描画します。",
    "compare": "<code>set_ylabel</code> に渡す文字列はタイトルの内容です。<code>align_ylabels</code> に渡す描画枠のリストは、位置をそろえる対象です。",
    "trace": "上段の縦軸に0と2000、下段に0と2の目盛りを置きます。上段は数字が長いので、その幅に合わせて下段のタイトルも左へ寄せます。",
    "question": "そろえた後、下段の縦軸タイトルの文字は上段と同じになりますか？",
    "prediction": "それぞれの文字を保ったまま、図の左端からの横位置がそろいます。",
    "task": "上段の水位と下段の流速の描画枠を指定して、縦軸タイトルをそろえてください。位置を照合して「True」を表示します。",
    "hint": "<code>fig.align_ylabels([upper, lower])</code> と書いてから描画します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, (upper, lower) = plt.subplots(2, 1)\nupper.set_yticks([0, 2000])\nlower.set_yticks([0, 2])\nupper.set_ylabel('Discharge')\nlower.set_ylabel('Salinity')\nfig.align_ylabels([upper, lower])\nfig.canvas.draw()\nprint(upper.yaxis.label.get_position()[0] == lower.yaxis.label.get_position()[0])\nplt.close(fig)",
    "demoOutput": "True",
    "input": "import matplotlib.pyplot as plt\n\nfig, (upper, lower) = plt.subplots(2, 1)\nupper.set_yticks([0, 5000])\nlower.set_yticks([0, 5])\nupper.set_ylabel('Water level')\nlower.set_ylabel('Current speed')\n# ここに書く\nfig.canvas.draw()\nprint(upper.yaxis.label.get_position()[0] == lower.yaxis.label.get_position()[0])\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (upper, lower) = plt.subplots(2, 1)\nupper.set_yticks([0, 5000])\nlower.set_yticks([0, 5])\nupper.set_ylabel('Water level')\nlower.set_ylabel('Current speed')\nfig.align_ylabels([upper, lower])\nfig.canvas.draw()\nprint(upper.yaxis.label.get_position()[0] == lower.yaxis.label.get_position()[0])\nplt.close(fig)",
    "output": "True",
    "api": [
      [
        "matplotlib.figure.Figure.align_ylabels",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-figure-legend",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Figure.legend で複数の描画枠に共通の凡例を置く",
    "goal": "異なる枠の観測線を、一か所の凡例で説明する",
    "rule": "<code>fig.legend(loc=\"upper center\")</code> は図全体の凡例を上中央に置きます。凡例は線の見た目と名前の対応表です。<code>plot(..., label=名前)</code> で名前を付けた線が、各描画枠から集まります。",
    "compare": "<code>ax.legend</code> は一つの描画枠を対象にします。<code>fig.legend</code> は複数の枠をまたいで使えます。",
    "trace": "左と右の枠の線に <code>North</code> と <code>South</code> を付けます。返された凡例の <code>get_texts()</code> で文字の要素を取り出し、各要素の <code>get_text()</code> を表示します。",
    "question": "図の下中央に凡例を置くには、何を変えますか？",
    "prediction": "<code>loc=\"lower center\"</code> を渡します。凡例に載る名前は同じです。",
    "task": "左の河口と右の沖のデータをまとめた凡例を図の下中央に置き、返り値を legend に入れてください。「Estuary」「Offshore」が別々の行に出ます。",
    "hint": "<code>legend = fig.legend(loc=\"lower center\")</code> と書きます。各観測線の名前は用意済みです。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [10, 12], label='North')\nright.plot([0, 1], [8, 9], label='South')\nlegend = fig.legend(loc='upper center')\nfor label in legend.get_texts():\n    print(label.get_text())\nplt.close(fig)",
    "demoOutput": "North\nSouth",
    "input": "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [7, 12], label='Estuary')\nright.plot([0, 1], [18, 20], label='Offshore')\nlegend = None\n# ここに書く\nif legend is not None:\n    for label in legend.get_texts():\n        print(label.get_text())\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2)\nleft.plot([0, 1], [7, 12], label='Estuary')\nright.plot([0, 1], [18, 20], label='Offshore')\nlegend = None\nlegend = fig.legend(loc='lower center')\nif legend is not None:\n    for label in legend.get_texts():\n        print(label.get_text())\nplt.close(fig)",
    "output": "Estuary\nOffshore",
    "api": [
      [
        "matplotlib.figure.Figure.legend",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-figure-size",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Figure の幅を読み取り、図を横に広げる",
    "goal": "高さを確かめながら、保存する図の横幅を設定する",
    "rule": "<code>fig.get_figwidth()</code> は幅、<code>fig.get_figheight()</code> は高さをインチで返します。<code>fig.set_figwidth(幅)</code> は渡した数値を新しい幅に設定します。",
    "compare": "<code>figsize=(幅, 高さ)</code> は図を作るときの指定です。<code>set_figwidth</code> は作成後の図を横に広げるときに使います。",
    "trace": "幅6インチ、高さ3インチで作り、幅を9インチにします。1行目の6.0は変更前の幅、2行目の9.0と3.0は変更後の幅と高さです。",
    "question": "幅を12インチに設定すると、高さは何インチですか？",
    "prediction": "3インチです。<code>set_figwidth</code> が変えるのは幅です。",
    "task": "幅5、高さ4インチの図で、変更前の幅を表示してください。幅を8インチにした後、幅と高さをこの順に同じ行に表示します。出力は「5.0」と「8.0 4.0」の2行です。",
    "hint": "幅を読む、<code>set_figwidth</code> で変更する、幅と高さを読む、の順です。",
    "demo": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(6, 3))\nprint(fig.get_figwidth())\nfig.set_figwidth(9)\nprint(fig.get_figwidth(), fig.get_figheight())\nplt.close(fig)",
    "demoOutput": "6.0\n9.0 3.0",
    "input": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(5, 4))\n# ここに書く\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(5, 4))\nprint(fig.get_figwidth())\nfig.set_figwidth(8)\nprint(fig.get_figwidth(), fig.get_figheight())\nplt.close(fig)",
    "output": "5.0\n8.0 4.0",
    "api": [
      [
        "matplotlib.figure.Figure.get_figwidth",
        "method"
      ],
      [
        "matplotlib.figure.Figure.set_figwidth",
        "method"
      ],
      [
        "matplotlib.figure.Figure.get_figheight",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-set-xticks",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Axes.set_xticks で測った時刻に横軸の目盛りを置く",
    "goal": "等間隔とは限らない測定時刻を、横軸の見出しに使う",
    "rule": "<code>ax.set_xticks(位置のリスト)</code> は、横軸の主目盛りをデータの座標で指定します。位置が現在の表示範囲の外なら、その位置を含むように範囲が広がります。",
    "compare": "<code>ax.set_xlim(左, 右)</code> は横軸の見える範囲を決めます。<code>ax.set_xticks</code> はその軸上で目盛りを打つ位置を決めます。",
    "trace": "測定した時刻は0、2、7時間です。線を描いてから <code>set_xticks</code> に同じ時刻のリストを渡し、確認用の <code>get_xticks()</code> で目盛りの位置を読みます。",
    "question": "<code>[0, 2, 7]</code> を渡したら、2から7までの目盛りの間隔は何時間ですか？",
    "prediction": "5時間です。隣り合う位置の差で決まります。",
    "task": "1、4、6時間に観測した値を描いた図があります。用意した times を横軸の目盛りに使い、「[1, 4, 6]」と表示してください。",
    "hint": "<code>ax.set_xticks(times)</code> と書きます。",
    "demo": "import matplotlib.pyplot as plt\n\ntimes = [0, 2, 7]\nfig, ax = plt.subplots()\nax.plot(times, [10, 14, 12])\nax.set_xticks(times)\nprint(ax.get_xticks().tolist())\nplt.close(fig)",
    "demoOutput": "[0, 2, 7]",
    "input": "import matplotlib.pyplot as plt\n\ntimes = [1, 4, 6]\nfig, ax = plt.subplots()\nax.plot(times, [11, 12, 15])\n# ここに書く\nprint(ax.get_xticks().tolist())\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\ntimes = [1, 4, 6]\nfig, ax = plt.subplots()\nax.plot(times, [11, 12, 15])\nax.set_xticks(times)\nprint(ax.get_xticks().tolist())\nplt.close(fig)",
    "output": "[1, 4, 6]",
    "api": [
      [
        "matplotlib.axes.Axes.set_xticks",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-margins",
    "prior": [
      "research-figure-subplots-adjust",
      "図の中の描画枠の位置を調整する"
    ],
    "title": "Axes.margins で観測線の両端に余白を取る",
    "goal": "データの幅に応じて、横軸の左右に同じだけ余白を加える",
    "rule": "<code>ax.margins(x=比)</code> は、自動で範囲を決める横軸の左右に、データ幅に対する余白の比を設定します。比が0.1なら、左右にそれぞれデータ幅の10%を取ります。",
    "compare": "<code>ax.set_xlim</code> には表示範囲の端を数で指定します。<code>ax.margins</code> はデータ幅に応じて端を決めるときに使います。",
    "trace": "距離0から20 mまでの線に、左右それぞれ2 mの余白を足します。<code>get_xlim()</code> で得た表示範囲は -2.0 から22.0です。",
    "question": "同じ線で <code>x=0.2</code> にすると、左右に何 mずつ余りますか？",
    "prediction": "左右それぞれ4 mです。データ幅20 mに0.2を掛けます。",
    "task": "距離4から16 mまでの線に、左右それぞれデータ幅の25%の余白を設定してください。「1.0 19.0」と表示します。",
    "hint": "<code>ax.margins(x=0.25)</code> と書き、余白を含む範囲を読みます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 20], [8, 10])\nax.margins(x=0.1)\nleft, right = ax.get_xlim()\nprint(float(left), float(right))\nplt.close(fig)",
    "demoOutput": "-2.0 22.0",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([4, 16], [12, 15])\n# ここに書く\nleft, right = ax.get_xlim()\nprint(float(left), float(right))\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([4, 16], [12, 15])\nax.margins(x=0.25)\nleft, right = ax.get_xlim()\nprint(float(left), float(right))\nplt.close(fig)",
    "output": "1.0 19.0",
    "api": [
      [
        "matplotlib.axes.Axes.margins",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-broken-barh",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Axes.broken_barh で観測した時間帯を帯で示す",
    "goal": "観測を始めた時刻と続いた時間から、途切れた横帯を描く",
    "rule": "<code>ax.broken_barh([(開始, 長さ), ...], (下端, 高さ))</code> は、同じ高さに複数の横長の長方形を描きます。開始・長さは横軸の単位、下端・高さは縦軸の単位です。",
    "compare": "<code>plot</code> は観測値を線で結びます。<code>broken_barh</code> は、記録が続いた時間帯を塗りつぶして示せます。",
    "trace": "第1引数の <code>(1, 2)</code> は1時間目から2時間分、<code>(6, 3)</code> は6時間目から3時間分です。第2引数 <code>(0, 1)</code> は、帯の下端が0で高さが1という指定です。",
    "question": "<code>(6, 3)</code> の帯は何時間目まで伸びますか？",
    "prediction": "9時間目です。開始時刻6に長さ3を足します。",
    "task": "2時間目から1時間分、7時間目から2時間分の帯を、高さ1、下端0で描いてください。帯の集まりを bars に入れ、帯の数「2」を表示します。",
    "hint": "用意した intervals を第1引数に、<code>(0, 1)</code> を第2引数に渡してください。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nbars = ax.broken_barh([(1, 2), (6, 3)], (0, 1))\nprint(len(bars.get_paths()))\nplt.close(fig)",
    "demoOutput": "2",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nintervals = [(2, 1), (7, 2)]\nbars = None\n# ここに書く\nif bars is not None:\n    print(len(bars.get_paths()))\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nintervals = [(2, 1), (7, 2)]\nbars = None\nbars = ax.broken_barh(intervals, (0, 1))\nif bars is not None:\n    print(len(bars.get_paths()))\nplt.close(fig)",
    "output": "2",
    "api": [
      [
        "matplotlib.axes.Axes.broken_barh",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-vlines",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "Axes.vlines で粒子を放した時刻を縦線で示す",
    "goal": "同じ高さの縦線を、複数の時刻にまとめて描く",
    "rule": "<code>ax.vlines(横位置, 下端, 上端)</code> は、指定した横位置に縦線を描きます。横位置にリストを渡し、下端・上端に数を一つずつ渡すと、全ての線でその下端・上端を使います。",
    "compare": "<code>plot</code> は並べた点を結びます。<code>vlines</code> は横位置ごとに独立した線を描きます。",
    "trace": "2時間目と5時間目に、縦軸の0.1から0.8までの線を引きます。返された線の集まりから座標を読み、2本目の線の下端を確認します。",
    "question": "上端を0.9に変えると、どの線が長くなりますか？",
    "prediction": "2本とも長くなります。上端の数をすべての横位置で共有するからです。",
    "task": "処理を始めた時刻は1、4、8時間目です。各位置に0.2から0.9まで縦線を引き、返り値を markers に入れてください。3本目の下端が「[8.0, 0.2]」と表示されます。",
    "hint": "時刻のリスト times、下端0.2、上端0.9の順に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nmarkers = ax.vlines([2, 5], 0.1, 0.8)\nprint(markers.get_segments()[1][0].tolist())\nplt.close(fig)",
    "demoOutput": "[5.0, 0.1]",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ntimes = [1, 4, 8]\nmarkers = None\n# ここに書く\nif markers is not None:\n    print(markers.get_segments()[2][0].tolist())\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ntimes = [1, 4, 8]\nmarkers = None\nmarkers = ax.vlines(times, 0.2, 0.9)\nif markers is not None:\n    print(markers.get_segments()[2][0].tolist())\nplt.close(fig)",
    "output": "[8.0, 0.2]",
    "api": [
      [
        "matplotlib.axes.Axes.vlines",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-max-n-locator-tick-values",
    "prior": [
      "research-dec15-axes-set-xticks",
      "目盛りの位置を指定する"
    ],
    "title": "MaxNLocator.tick_values で目盛りの候補を求める",
    "goal": "数値の範囲と区間数の上限から、断面図に使える区切りの候補を出す",
    "rule": "<code>MaxNLocator(nbins=上限)</code> は、範囲に収まる区間の数を抑えながら、読みやすい間隔を選びます。<code>tick_values(下端, 上端)</code> は、その間隔で並ぶ数値の配列を返します。範囲の外側の値が含まれることがあります。",
    "compare": "<code>set_xticks</code> は渡された位置を図の目盛りに使います。<code>tick_values</code> は端の値から目盛りの候補を計算します。",
    "trace": "区間数の上限が4、範囲が0から8なら、2ずつ進む位置0、2、4、6、8が得られます。5個の目盛りが4区間を作ります。",
    "question": "候補が0、2、4、6、8なら、隣り合う目盛りの間は何区間ですか？",
    "prediction": "4区間です。<code>nbins</code> は目盛りの個数ではなく、その間の区間数を指定します。",
    "task": "深さ0から15 mの範囲について、区間数の上限3で目盛り候補を計算してください。出力は「[0.0, 5.0, 10.0, 15.0]」です。",
    "hint": "<code>MaxNLocator(nbins=3)</code> で計算の規則を作り、<code>tick_values</code> に範囲の端を渡します。",
    "demo": "from matplotlib.ticker import MaxNLocator\n\nlocator = MaxNLocator(nbins=4)\nticks = locator.tick_values(0, 8)\nprint(ticks.tolist())",
    "demoOutput": "[0.0, 2.0, 4.0, 6.0, 8.0]",
    "input": "from matplotlib.ticker import MaxNLocator\n\nlow, high = 0, 15\nticks = None\n# ここに書く\nif ticks is not None:\n    print(ticks.tolist())",
    "solution": "from matplotlib.ticker import MaxNLocator\n\nlow, high = 0, 15\nticks = None\nlocator = MaxNLocator(nbins=3)\nticks = locator.tick_values(low, high)\nif ticks is not None:\n    print(ticks.tolist())",
    "output": "[0.0, 5.0, 10.0, 15.0]",
    "api": [
      [
        "matplotlib.ticker.MaxNLocator",
        "class"
      ],
      [
        "matplotlib.ticker.MaxNLocator.tick_values",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axis-multiple-locator",
    "prior": [
      "research-dec15-max-n-locator-tick-values",
      "目盛りの位置を決める規則を作る"
    ],
    "title": "MultipleLocator と set_major_locator で主目盛りを等間隔に置く",
    "goal": "時刻を表示する横軸に、一定の間隔で主目盛りを付ける",
    "rule": "<code>MultipleLocator(間隔)</code> は指定した間隔の倍数を選ぶ規則を作ります。<code>ax.xaxis.set_major_locator(規則)</code> は、その規則を横軸の主目盛りに使います。主目盛りは通常、軸に数字が付く目盛りです。",
    "compare": "<code>MaxNLocator</code> は区間数を基に間隔を選びます。<code>MultipleLocator</code> は指定した間隔を使います。",
    "trace": "横軸の表示範囲を1から8時間に絞り、3時間間隔の規則を取り付けます。<code>get_xticks()</code> には表示範囲の外の候補も入るため、確認では範囲内の3と6だけを表示します。",
    "question": "表示範囲が1〜8時間のまま、間隔を4時間にすると何時間の目盛りが見えますか？",
    "prediction": "4時間と8時間です。間隔の倍数のうち、表示範囲に入るものです。",
    "task": "表示範囲が2〜10時間の横軸に、4時間間隔の主目盛りの規則を取り付けてください。範囲内の「[4.0, 8.0]」を表示します。",
    "hint": "<code>MultipleLocator(4)</code> を作り、<code>ax.xaxis.set_major_locator</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import MultipleLocator\n\nfig, ax = plt.subplots()\nlow, high = 1, 8\nax.set_xlim(low, high)\nax.xaxis.set_major_locator(MultipleLocator(3))\nprint([float(tick) for tick in ax.get_xticks() if low <= tick <= high])\nplt.close(fig)",
    "demoOutput": "[3.0, 6.0]",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import MultipleLocator\n\nfig, ax = plt.subplots()\nlow, high = 2, 10\nax.set_xlim(low, high)\n# ここに書く\nprint([float(tick) for tick in ax.get_xticks() if low <= tick <= high])\nplt.close(fig)",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.ticker import MultipleLocator\n\nfig, ax = plt.subplots()\nlow, high = 2, 10\nax.set_xlim(low, high)\nax.xaxis.set_major_locator(MultipleLocator(4))\nprint([float(tick) for tick in ax.get_xticks() if low <= tick <= high])\nplt.close(fig)",
    "output": "[4.0, 8.0]",
    "api": [
      [
        "matplotlib.ticker.MultipleLocator",
        "class"
      ],
      [
        "matplotlib.axis.Axis.set_major_locator",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-listed-colormap-set-bad",
    "prior": [
      "research-colormaps",
      "数値に色を対応付けるカラーマップを取り出す"
    ],
    "title": "ListedColormap.set_bad で欠測値の色を変える",
    "goal": "観測できなかった場所に、値の読める場所とは区別できる色を付ける",
    "rule": "<code>ListedColormap([色, ...])</code> は色を並べたカラーマップを作ります。<code>cmap.set_bad(色)</code> は、<code>NaN</code> などの欠測値に使う色を、そのカラーマップに設定します。返り値は <code>None</code> です。",
    "compare": "<code>ListedColormap</code> に渡すリストは観測値を示す色です。<code>set_bad</code> に渡す色は、値が欠けた場所に使います。",
    "trace": "白と青の配色に、欠測値の色として黒を設定します。<code>cmap(float(\"nan\"))</code> はその色を赤・緑・青・不透明度の4成分で返します。<code>to_hex</code> で色を <code>#000000</code> と表示します。",
    "question": "<code>cmap = cmap.set_bad(\"black\")</code> と書くと、<code>cmap</code> には何が入りますか？",
    "prediction": "<code>None</code> が入ります。設定の行では代入せず、後の行で同じ <code>cmap</code> を使います。",
    "task": "白と緑で塗る観測図の配色 cmap で、欠測値を薄い灰色 <code>lightgray</code> にしてください。出力は「#d3d3d3」です。",
    "hint": "用意した <code>cmap</code> の <code>set_bad</code> に、色名の文字列を渡します。",
    "demo": "from matplotlib.colors import ListedColormap, to_hex\n\ncmap = ListedColormap(['white', 'blue'])\ncmap.set_bad('black')\nprint(to_hex(cmap(float('nan'))))",
    "demoOutput": "#000000",
    "input": "from matplotlib.colors import ListedColormap, to_hex\n\ncmap = ListedColormap(['white', 'green'])\n# ここに書く\nprint(to_hex(cmap(float('nan'))))",
    "solution": "from matplotlib.colors import ListedColormap, to_hex\n\ncmap = ListedColormap(['white', 'green'])\ncmap.set_bad('lightgray')\nprint(to_hex(cmap(float('nan'))))",
    "output": "#d3d3d3",
    "api": [
      [
        "matplotlib.colors.ListedColormap",
        "class"
      ],
      [
        "matplotlib.colors.ListedColormap.set_bad",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-colormap-with-extremes",
    "prior": [
      "research-dec15-listed-colormap-set-bad",
      "カラーマップで欠測値の色を設定する"
    ],
    "title": "Colormap.with_extremes で欠測値の色を変えた配色を作る",
    "goal": "元の配色を使い続けながら、欠測値だけ別の色で描ける配色を用意する",
    "rule": "<code>cmap.with_extremes(bad=色)</code> は、欠測値を表す色を指定したカラーマップのコピーを返します。戻り値を別の変数に入れると、元とコピーの両方を使えます。",
    "compare": "<code>set_bad</code> は呼び出した配色を変更します。<code>with_extremes</code> は設定済みの新しい配色を得たいときに使います。",
    "trace": "登録済みの <code>viridis</code> から、欠測値を黒で示す配色を作ります。確認用の <code>keep_alpha=True</code> は色を16進数で表示するときに、不透明度も末尾に含めます。元の値は末尾が00で透明、新しい値はffで不透明です。",
    "question": "コピーを作った後に元の配色を使って描くと、欠測値は何色になりますか？",
    "prediction": "元の配色と同じ透明のままです。",
    "task": "plasma の配色 base から、欠測値を灰色 <code>#888888</code> で表示する配色を作って adjusted に入れてください。出力は「#00000000」と「#888888ff」の2行です。",
    "hint": "<code>adjusted = base.with_extremes(bad=\"#888888\")</code> のように、<code>bad</code> の名前を付けて色を渡します。",
    "demo": "from matplotlib import colormaps\nfrom matplotlib.colors import to_hex\n\nbase = colormaps['viridis']\nadjusted = base.with_extremes(bad='black')\nmissing = float('nan')\nprint(to_hex(base(missing), keep_alpha=True))\nprint(to_hex(adjusted(missing), keep_alpha=True))",
    "demoOutput": "#00000000\n#000000ff",
    "input": "from matplotlib import colormaps\nfrom matplotlib.colors import to_hex\n\nbase = colormaps['plasma']\nadjusted = None\n# ここに書く\nmissing = float('nan')\nif adjusted is not None:\n    print(to_hex(base(missing), keep_alpha=True))\n    print(to_hex(adjusted(missing), keep_alpha=True))",
    "solution": "from matplotlib import colormaps\nfrom matplotlib.colors import to_hex\n\nbase = colormaps['plasma']\nadjusted = None\nadjusted = base.with_extremes(bad='#888888')\nmissing = float('nan')\nif adjusted is not None:\n    print(to_hex(base(missing), keep_alpha=True))\n    print(to_hex(adjusted(missing), keep_alpha=True))",
    "output": "#00000000\n#888888ff",
    "api": [
      [
        "matplotlib.colors.Colormap.with_extremes",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-line-xdata",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Line2D.set_xdata で時刻の目印を動かす",
    "goal": "縦線の横位置を、観測時刻に合わせて更新する",
    "rule": "<code>line.set_xdata(xs)</code> は、すでにある線の横座標を数の並び <code>xs</code> で置き換え、<code>None</code> を返します。縦座標との点数をそろえます。",
    "compare": "<code>ax.plot()</code> は線を作ります。<code>set_xdata()</code> は作った線を次の時刻にも使います。",
    "trace": "<code>ax.axvline(1)</code> で結んだ2点の横座標を <code>[4, 4]</code> に変えます。2点の横座標が同じなので縦線です。",
    "question": "横座標を <code>[2, 5]</code> にすると、両端の時刻は同じですか？",
    "prediction": "一方は2、もう一方は5なので、両端の時刻は異なります。",
    "task": "時刻の観測値が2件届きます。ループの中を埋めて、毎回同じ縦線を現在時刻へ移してください。横座標が <code>[5, 5]</code>、<code>[7, 7]</code> の順に表示されます。",
    "hint": "ループで受け取る <code>hour</code> を2点分の並びにして <code>marker.set_xdata()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nmarker = ax.axvline(1)\nmarker.set_xdata([4, 4])\nprint(list(marker.get_xdata()))\nplt.close(fig)",
    "demoOutput": "[4, 4]",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nmarker = ax.axvline(0)\nfor hour in [5, 7]:\n    # ここに処理を書く\n    print(list(marker.get_xdata()))\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nmarker = ax.axvline(0)\nfor hour in [5, 7]:\n    marker.set_xdata([hour, hour])\n    print(list(marker.get_xdata()))\nplt.close(fig)",
    "output": "[5, 5]\n[7, 7]",
    "api": [
      [
        "matplotlib.lines.Line2D.set_xdata",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-scatter-colors",
    "prior": [
      "research-figure-add-axes",
      "図に描画枠を追加する"
    ],
    "title": "scatter の c・cmap・norm・plotnonfinite で観測値を色にする",
    "goal": "色分けの範囲をそろえ、色の値が欠けた点にも色を付ける",
    "rule": "<code>ax.scatter(x, y, c=values, cmap=palette, norm=scale, plotnonfinite=True)</code> は、点ごとの数値 <code>c</code> を <code>norm</code> で色の目盛りに変え、色の並び <code>cmap</code> から色を選びます。<code>plotnonfinite=True</code> は、色の数値が <code>nan</code> や無限大でも、位置が描ける点に <code>cmap</code> の欠測色を使います。戻り値は散布図の点をまとめた <code>PathCollection</code> です。",
    "compare": "<code>c=[0, 5]</code> は2点分の数値で色分けします。<code>color='red'</code> はすべての点を同じ赤色にします。",
    "trace": "<code>Normalize(0, 10)</code> では5が目盛りの中央0.5です。残りの1点には数値が欠けている印 <code>nan</code> が入っています。点の位置がそろっているので描画後の色の数は2です。",
    "question": "<code>Normalize(0, 20)</code> で値10は、色の目盛りのどこに来ますか？",
    "prediction": "最小値と最大値のちょうど中間なので0.5です。",
    "task": "3点の <code>values</code> に、用意した色の並びと目盛りを使って散布図 <code>cloud</code> を作ってください。欠測値の点も表示し、出力は「割合 0.5」「欠測は赤 True」の2行です。",
    "hint": "<code>c</code> に <code>values</code>、<code>cmap</code> に <code>palette</code>、<code>norm</code> に <code>scale</code>、<code>plotnonfinite</code> に <code>True</code> を渡します。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.colors import Normalize\n\nfig, ax = plt.subplots()\nscale = Normalize(0, 10)\ncloud = ax.scatter([0, 1], [0, 1], c=[5, float('nan')],\n                   cmap='viridis', norm=scale, plotnonfinite=True)\nfig.canvas.draw()\nprint('割合', cloud.norm(5))\nprint('色の数', len(cloud.get_facecolors()))\nplt.close(fig)",
    "demoOutput": "割合 0.5\n色の数 2",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.colors import Normalize\n\nfig, ax = plt.subplots()\nvalues = [10, float('nan'), 16]\npalette = plt.get_cmap('viridis').with_extremes(bad='red')\nscale = Normalize(0, 20)\ncloud = None\n# ここに処理を書く\nif cloud is not None:\n    fig.canvas.draw()\n    print('割合', cloud.norm(10))\n    print('欠測は赤', cloud.get_facecolors()[1].tolist() == [1, 0, 0, 1])\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.colors import Normalize\n\nfig, ax = plt.subplots()\nvalues = [10, float('nan'), 16]\npalette = plt.get_cmap('viridis').with_extremes(bad='red')\nscale = Normalize(0, 20)\ncloud = None\ncloud = ax.scatter([0, 1, 2], [2, 2, 2], c=values,\n                   cmap=palette, norm=scale, plotnonfinite=True)\nif cloud is not None:\n    fig.canvas.draw()\n    print('割合', cloud.norm(10))\n    print('欠測は赤', cloud.get_facecolors()[1].tolist() == [1, 0, 0, 1])\nplt.close(fig)",
    "output": "割合 0.5\n欠測は赤 True",
    "api": [
      [
        "matplotlib.axes.Axes.scatter",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-scatter-offsets",
    "prior": [
      "research-dec15-scatter-colors",
      "散布図に点を置く"
    ],
    "title": "PathCollection.set_offsets で散布図の点を動かす",
    "goal": "散布図の点をひとまとまりのまま次の位置に移す",
    "rule": "<code>cloud.set_offsets(points)</code> は、既存の散布図の点を <code>[[x1, y1], [x2, y2]]</code> のような座標の並びで置き換え、<code>None</code> を返します。<code>get_offsets()</code> で現在の位置を読み取れます。",
    "compare": "<code>ax.scatter(xs, ys)</code> は横・縦を別々の並びで受け取ります。<code>set_offsets()</code> に複数の点を渡すときは、1点の横と縦を一組にします。",
    "trace": "散布図の点は <code>(0, 0)</code> にあります。<code>[[2, 5]]</code> を渡すとその1点が <code>(2, 5)</code> に移ります。",
    "question": "<code>[[2, 5], [4, 8]]</code> にある2点目の横座標はいくつですか？",
    "prediction": "2組目の先頭の値である4です。",
    "task": "点の横座標は <code>locations</code> の各値です。全点を縦座標2にそろえた新しい位置を作り、<code>cloud</code> を更新してください。出力は <code>[[3.0, 2.0], [7.0, 2.0]]</code> です。",
    "hint": "<code>[[x, height] for x in locations]</code> の各組が1点です。その並びを <code>cloud.set_offsets()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncloud = ax.scatter([0], [0])\ncloud.set_offsets([[2, 5]])\nprint(cloud.get_offsets().tolist())\nplt.close(fig)",
    "demoOutput": "[[2.0, 5.0]]",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncloud = ax.scatter([0, 0], [0, 0])\nlocations = [3, 7]\nheight = 2\n# ここに処理を書く\nprint(cloud.get_offsets().tolist())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncloud = ax.scatter([0, 0], [0, 0])\nlocations = [3, 7]\nheight = 2\npoints = [[x, height] for x in locations]\ncloud.set_offsets(points)\nprint(cloud.get_offsets().tolist())\nplt.close(fig)",
    "output": "[[3.0, 2.0], [7.0, 2.0]]",
    "api": [
      [
        "matplotlib.collections.PathCollection.set_offsets",
        "method"
      ],
      [
        "matplotlib.collections.Collection.set_offsets",
        "method"
      ],
      [
        "matplotlib.collections.PathCollection.get_offsets",
        "method"
      ],
      [
        "matplotlib.collections.Collection.get_offsets",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-scatter-set-array",
    "prior": [
      "research-dec15-scatter-colors",
      "観測値と色の対応を決める"
    ],
    "title": "PathCollection.set_array で点の色に使う数を更新する",
    "goal": "動かさずに散布図の点の色を次の観測値に合わせる",
    "rule": "<code>cloud.set_array(values)</code> は、色分けに使う数値の配列を既存の散布図に設定し、<code>None</code> を返します。色の見え方は設定済みの色の並びと目盛りに従い、次の描画で更新されます。点の位置は保持されます。",
    "compare": "<code>set_offsets()</code> に渡す組は点の位置です。<code>set_array()</code> に渡す並びには、1点ごとに色分け用の数を置きます。",
    "trace": "横位置1と2の点に最初は色用の数 <code>[1, 2]</code> が入ります。<code>set_array()</code> の後は、それぞれの位置で <code>3</code> と <code>7</code> を使います。",
    "question": "2点目だけ色分け用の数を8にするとき、両方の点に対応する並びは何ですか？",
    "prediction": "<code>[3, 8]</code> です。1点目に対応する3も並びに残します。",
    "task": "<code>before</code> の数を <code>after</code> に替え、描画した色を比べてください。1点目の色の変化が <code>True</code>、2点目の色の変化が <code>False</code> と表示されます。",
    "hint": "<code>after</code> を <code>np.array()</code> に渡して数の配列にし、<code>cloud.set_array()</code> で更新します。",
    "demo": "import matplotlib.pyplot as plt\nimport numpy as np\n\nfig, ax = plt.subplots()\ncloud = ax.scatter([1, 2], [0, 0], c=[1, 2], vmin=0, vmax=10)\ncloud.set_array(np.array([3, 7]))\nprint(cloud.get_array().tolist())\nplt.close(fig)",
    "demoOutput": "[3, 7]",
    "input": "import matplotlib.pyplot as plt\nimport numpy as np\n\nfig, ax = plt.subplots()\nbefore = [2, 6]\nafter = [8, 6]\ncloud = ax.scatter([1, 2], [0, 0], c=before, vmin=0, vmax=10)\nfig.canvas.draw()\nold_colors = cloud.get_facecolors().tolist()\n# ここに処理を書く\nfig.canvas.draw()\nnew_colors = cloud.get_facecolors().tolist()\nprint(old_colors[0] != new_colors[0])\nprint(old_colors[1] != new_colors[1])\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nimport numpy as np\n\nfig, ax = plt.subplots()\nbefore = [2, 6]\nafter = [8, 6]\ncloud = ax.scatter([1, 2], [0, 0], c=before, vmin=0, vmax=10)\nfig.canvas.draw()\nold_colors = cloud.get_facecolors().tolist()\ncloud.set_array(np.array(after))\nfig.canvas.draw()\nnew_colors = cloud.get_facecolors().tolist()\nprint(old_colors[0] != new_colors[0])\nprint(old_colors[1] != new_colors[1])\nplt.close(fig)",
    "output": "True\nFalse",
    "api": [
      [
        "matplotlib.collections.PathCollection.set_array",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-text-set-text",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Text.set_text で現在の観測名を表示する",
    "goal": "図に置いた文字の内容を観測地点に合わせて更新する",
    "rule": "<code>text.set_text(label)</code> は、描画済みの文字を持つ <code>Text</code> の内容を、文字列 <code>label</code> に置き換えます。戻り値は <code>None</code> です。",
    "compare": "<code>ax.set_title()</code> で枠の題名を指定し、その <code>Text</code> を受け取れます。受け取った題名の文字を <code>set_text()</code> で更新できます。",
    "trace": "題名を <code>'準備中'</code> で作り、<code>'観測中'</code> に書き換えます。<code>get_text()</code> は更新後の文字列を返します。",
    "question": "空文字列 <code>''</code> を渡すと、文字の内容はどうなりますか？",
    "prediction": "文字の内容が空になり、題名の文字が表示されなくなります。",
    "task": "<code>station</code> を使って題名を作り、<code>title</code> に設定してください。出力は「観測地点 河口」です。",
    "hint": "文字列を <code>'観測地点 ' + station</code> で組み立て、<code>title.set_text()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ntitle = ax.set_title('準備中')\ntitle.set_text('観測中')\nprint(title.get_text())\nplt.close(fig)",
    "demoOutput": "観測中",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nstation = '河口'\ntitle = ax.set_title('')\n# ここに処理を書く\nprint(title.get_text())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nstation = '河口'\ntitle = ax.set_title('')\ntitle.set_text('観測地点 ' + station)\nprint(title.get_text())\nplt.close(fig)",
    "output": "観測地点 河口",
    "api": [
      [
        "matplotlib.text.Text.set_text",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-alpha",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Artist.set_alpha で観測線を透けさせる",
    "goal": "線の重なりを読みやすくするために不透明度を指定する",
    "rule": "<code>artist.set_alpha(alpha)</code> は描画要素の不透明度を設定し、<code>None</code> を返します。基本の値は0から1で、0は透明、1は不透明です。<code>None</code> を渡すと上書きした不透明度を解除します。",
    "compare": "<code>set_alpha(0.2)</code> は向こう側の色を透かします。<code>set_visible(False)</code> は描画要素を非表示にします。",
    "trace": "<code>ax.plot()</code> が返す1本の線を <code>line,</code> で取り出します。その線に <code>0.3</code> を設定して読み返します。",
    "question": "<code>0.3</code> と <code>0.8</code> ではどちらの線がより透けますか？",
    "prediction": "<code>0.3</code> です。0に近いほど透明です。",
    "task": "水位の基準線と観測線があります。基準線 <code>guide</code> の不透明度を0.2、観測線 <code>observed</code> を1に設定してください。出力は <code>0.2 1</code> です。",
    "hint": "2本の線にそれぞれ <code>set_alpha()</code> を呼び出します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nline, = ax.plot([0, 1], [4, 5])\nline.set_alpha(0.3)\nprint(line.get_alpha())\nplt.close(fig)",
    "demoOutput": "0.3",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [4, 4])\nobserved, = ax.plot([0, 1], [4, 5])\n# ここに処理を書く\nprint(guide.get_alpha(), observed.get_alpha())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [4, 4])\nobserved, = ax.plot([0, 1], [4, 5])\nguide.set_alpha(0.2)\nobserved.set_alpha(1)\nprint(guide.get_alpha(), observed.get_alpha())\nplt.close(fig)",
    "output": "0.2 1",
    "api": [
      [
        "matplotlib.artist.Artist.set_alpha",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-line-width",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Line2D.set_linewidth で基準線の太さを調整する",
    "goal": "線の読み分けに使う太さをポイントで指定する",
    "rule": "<code>line.set_linewidth(width)</code> は <code>Line2D</code> の線幅をポイント単位の数で設定し、<code>None</code> を返します。1ポイントは72分の1インチです。描画要素一般の <code>Artist</code> を継承した線が持つ操作です。",
    "compare": "<code>ax.plot(..., linewidth=2)</code> は線を作るときの指定です。<code>line.set_linewidth(2)</code> は既存の線の太さを更新します。",
    "trace": "幅を2.5ポイントに設定して、<code>get_linewidth()</code> で設定後の値を読み取ります。",
    "question": "1ポイントから3ポイントに変更すると、線幅はいくつ分になりますか？",
    "prediction": "設定した線幅は最初の3倍になります。",
    "task": "<code>observed</code> の太さは4ポイントです。<code>guide</code> をその半分の太さに設定し、<code>2.0</code> を表示してください。",
    "hint": "<code>observed.get_linewidth()</code> で太さを読み、2で割った数を <code>guide.set_linewidth()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nline, = ax.plot([0, 1], [4, 5])\nline.set_linewidth(2.5)\nprint(line.get_linewidth())\nplt.close(fig)",
    "demoOutput": "2.5",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [4, 4])\nobserved, = ax.plot([0, 1], [4, 5], linewidth=4)\n# ここに処理を書く\nprint(guide.get_linewidth())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [4, 4])\nobserved, = ax.plot([0, 1], [4, 5], linewidth=4)\nguide.set_linewidth(observed.get_linewidth() / 2)\nprint(guide.get_linewidth())\nplt.close(fig)",
    "output": "2.0",
    "api": [
      [
        "matplotlib.lines.Line2D.set_linewidth",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-visibility",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Artist.set_visible で空いた描画枠を隠す",
    "goal": "データのない観測枠を、図に残したまま非表示にする",
    "rule": "<code>artist.set_visible(flag)</code> は、描画要素の表示を <code>True</code>、非表示を <code>False</code> に設定します。戻り値は <code>None</code> です。",
    "compare": "<code>set_visible(False)</code> は表示の設定を変えます。<code>fig.delaxes(ax)</code> は枠を図から外します。",
    "trace": "<code>ax.set_visible(False)</code> により枠の表示設定が <code>False</code> になります。枠がまだ図にあるので <code>len(fig.axes)</code> は1です。",
    "question": "また同じ枠を表示するには、どんな値を渡しますか？",
    "prediction": "<code>True</code> を渡します。",
    "task": "観測結果 <code>counts</code> を基に、<code>coast</code> は件数が正のとき表示し、<code>river</code> も同じ規則で設定してください。出力は <code>True False</code> です。",
    "hint": "たとえば <code>counts['coast'] > 0</code> は真偽値です。その値を <code>coast.set_visible()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.set_visible(False)\nprint(ax.get_visible(), len(fig.axes))\nplt.close(fig)",
    "demoOutput": "False 1",
    "input": "import matplotlib.pyplot as plt\n\nfig, (coast, river) = plt.subplots(1, 2)\ncounts = {'coast': 3, 'river': 0}\n# ここに処理を書く\nprint(coast.get_visible(), river.get_visible())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (coast, river) = plt.subplots(1, 2)\ncounts = {'coast': 3, 'river': 0}\ncoast.set_visible(counts['coast'] > 0)\nriver.set_visible(counts['river'] > 0)\nprint(coast.get_visible(), river.get_visible())\nplt.close(fig)",
    "output": "True False",
    "api": [
      [
        "matplotlib.axes.Axes.set_visible",
        "method"
      ],
      [
        "matplotlib.artist.Artist.set_visible",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-zorder",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Artist.set_zorder で前に重ねたい線を決める",
    "goal": "同じ描画枠で重なる線の描画順を数値で指定する",
    "rule": "<code>artist.set_zorder(level)</code> は描画順を決める数値を設定し、<code>None</code> を返します。同じ枠の中で数値が小さい要素から描かれ、大きい要素が手前に重なります。",
    "compare": "<code>zorder</code> は重ねる順です。<code>set_alpha()</code> は色の透け方を設定します。",
    "trace": "基準線の順を2、目印を5に設定します。その2本は同じ枠にあるので目印が手前です。",
    "question": "順を2と3に設定した2本の線は、どちらが先に描かれますか？",
    "prediction": "数の小さい2の線です。",
    "task": "基準線 <code>guide</code> の描画順を読み取り、<code>signal</code> を基準線より1だけ大きい順に設定してください。出力は <code>6 7</code> です。",
    "hint": "<code>guide.get_zorder()</code> に1を足して <code>signal.set_zorder()</code> に渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [0, 1], zorder=2)\nmarker, = ax.plot([0, 1], [1, 0])\nmarker.set_zorder(5)\nprint(guide.get_zorder(), marker.get_zorder())\nplt.close(fig)",
    "demoOutput": "2 5",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [0, 1], zorder=6)\nsignal, = ax.plot([0, 1], [1, 0])\n# ここに処理を書く\nprint(guide.get_zorder(), signal.get_zorder())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nguide, = ax.plot([0, 1], [0, 1], zorder=6)\nsignal, = ax.plot([0, 1], [1, 0])\nsignal.set_zorder(guide.get_zorder() + 1)\nprint(guide.get_zorder(), signal.get_zorder())\nplt.close(fig)",
    "output": "6 7",
    "api": [
      [
        "matplotlib.artist.Artist.set_zorder",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-layout",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Artist.set_in_layout で自動配置に含める要素を選ぶ",
    "goal": "補助の文字を表示しながら、自動配置の計算の対象から外す",
    "rule": "<code>artist.set_in_layout(flag)</code> は、自動配置や余白の切り詰めを計算するときに描画要素を含めるか設定します。<code>False</code> は計算の対象から外し、<code>True</code> は対象に含めます。戻り値は <code>None</code> です。",
    "compare": "<code>set_in_layout(False)</code> は自動配置の計算に関する指定です。<code>set_visible(False)</code> は表示に関する指定です。",
    "trace": "補助メモを <code>ax.text()</code> で置き、自動配置の計算から外します。設定を読むと配置は <code>False</code> で、表示は <code>True</code> です。",
    "question": "配置の設定を <code>False</code> にした文字の表示を確認するには、何を読みますか？",
    "prediction": "<code>get_visible()</code> を読みます。表示の設定を確かめられます。",
    "task": "2種類の表示文字のうち <code>draft</code> だけを自動配置の計算から外し、<code>record</code> と <code>draft</code> の配置設定 <code>True False</code> を表示してください。",
    "hint": "外したい文字の名前を選んで <code>set_in_layout(False)</code> を呼び出します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nnote = ax.text(1, 1, 'memo')\nnote.set_in_layout(False)\nprint(note.get_in_layout(), note.get_visible())\nplt.close(fig)",
    "demoOutput": "False True",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nrecord = ax.text(0, 1, 'record')\ndraft = ax.text(1, 1, 'draft')\n# ここに処理を書く\nprint(record.get_in_layout(), draft.get_in_layout())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nrecord = ax.text(0, 1, 'record')\ndraft = ax.text(1, 1, 'draft')\ndraft.set_in_layout(False)\nprint(record.get_in_layout(), draft.get_in_layout())\nplt.close(fig)",
    "output": "True False",
    "api": [
      [
        "matplotlib.artist.Artist.set_in_layout",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-clear",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Axes.clear と Figure.clear で描き直す範囲を選ぶ",
    "goal": "描画枠の中だけ、または図全体を初期化する",
    "rule": "<code>ax.clear()</code> は描画枠の中身と設定を初期化します。<code>fig.clear()</code> は図を初期化し、図から描画枠を外します。どちらも戻り値は <code>None</code> です。",
    "compare": "<code>ax.clear()</code> の後には同じ枠へ描けます。<code>fig.clear()</code> の後に図へ描くには、改めて図に枠を用意します。",
    "trace": "線のある枠を <code>ax.clear()</code> で初期化すると、枠は1個で、線は0本です。<code>fig.clear()</code> の後は枠が0個です。",
    "question": "2枠ある図の1枠だけで <code>clear()</code> を呼ぶと、枠はいくつ残りますか？",
    "prediction": "どちらの枠も残るので2枠です。",
    "task": "2つの描画枠のうち <code>second</code> だけを空にし、その枠に用意した <code>values</code> の線を描いてください。2枠の線の数として <code>1 1</code> が表示されます。",
    "hint": "<code>second.clear()</code> を先に呼び、続けて同じ枠の <code>plot()</code> に <code>values</code> を渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1], [4, 5])\nax.clear()\nprint(len(fig.axes), len(ax.lines))\nfig.clear()\nprint(len(fig.axes))\nplt.close(fig)",
    "demoOutput": "1 0\n0",
    "input": "import matplotlib.pyplot as plt\n\nfig, (first, second) = plt.subplots(1, 2)\nfirst.plot([0, 1], [3, 4])\nsecond.plot([0, 1], [4, 5])\nsecond.plot([0, 1], [6, 7])\nvalues = [8, 9]\n# ここに処理を書く\nprint(len(first.lines), len(second.lines))\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (first, second) = plt.subplots(1, 2)\nfirst.plot([0, 1], [3, 4])\nsecond.plot([0, 1], [4, 5])\nsecond.plot([0, 1], [6, 7])\nvalues = [8, 9]\nsecond.clear()\nsecond.plot([0, 1], values)\nprint(len(first.lines), len(second.lines))\nplt.close(fig)",
    "output": "1 1",
    "api": [
      [
        "matplotlib.axes.Axes.clear",
        "method"
      ],
      [
        "matplotlib.figure.Figure.clear",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-legend-remove",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Axes.get_legend と remove で重複する凡例を外す",
    "goal": "複数の枠で重複している凡例の一つを取り除く",
    "rule": "<code>ax.get_legend()</code> は、枠に作られた凡例を <code>Legend</code> として返します。凡例がなければ <code>None</code> です。取得した凡例で <code>remove()</code> を呼ぶと枠から外れ、<code>None</code> が返ります。<code>remove()</code> は <code>Legend</code> が <code>Artist</code> から受け継ぐ操作です。",
    "compare": "<code>ax.legend()</code> は線などの名前を示す凡例を作ります。<code>ax.get_legend()</code> は現在の凡例を取り出します。",
    "trace": "線に <code>label</code> を付けて凡例を作ります。取り出した凡例を外すと、再び取り出した結果は <code>None</code> です。線は1本残ります。",
    "question": "線に名前を付けた直後、<code>ax.legend()</code> をまだ呼んでいないなら、<code>get_legend()</code> は何を返しますか？",
    "prediction": "凡例がまだないので <code>None</code> です。",
    "task": "2枠のうち <code>detail</code> の凡例だけを対象にします。凡例を取得し、あれば外してください。「主図の凡例あり True」「詳細の凡例あり False」の2行を確認します。",
    "hint": "<code>detail.get_legend()</code> の結果を変数で受け取り、<code>is not None</code> を確かめてから <code>remove()</code> を呼びます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([0, 1], [5, 6], label='water level')\nax.legend()\nlegend = ax.get_legend()\nlegend.remove()\nprint(ax.get_legend(), len(ax.lines))\nplt.close(fig)",
    "demoOutput": "None 1",
    "input": "import matplotlib.pyplot as plt\n\nfig, (main, detail) = plt.subplots(1, 2)\nmain.plot([0, 1], [1, 2], label='water level')\ndetail.plot([0, 1], [1, 2], label='water level')\nmain.legend()\ndetail.legend()\n# ここに処理を書く\nprint('主図の凡例あり', main.get_legend() is not None)\nprint('詳細の凡例あり', detail.get_legend() is not None)\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, (main, detail) = plt.subplots(1, 2)\nmain.plot([0, 1], [1, 2], label='water level')\ndetail.plot([0, 1], [1, 2], label='water level')\nmain.legend()\ndetail.legend()\nlegend = detail.get_legend()\nif legend is not None:\n    legend.remove()\nprint('主図の凡例あり', main.get_legend() is not None)\nprint('詳細の凡例あり', detail.get_legend() is not None)\nplt.close(fig)",
    "output": "主図の凡例あり True\n詳細の凡例あり False",
    "api": [
      [
        "matplotlib.axes.Axes.get_legend",
        "method"
      ],
      [
        "matplotlib.legend.Legend.remove",
        "method"
      ],
      [
        "matplotlib.artist.Artist.remove",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-bbox-intersection",
    "prior": [
      "call-unpack",
      "並びの値を個別の引数に渡す"
    ],
    "title": "Bbox.from_bounds と intersection で重なる長方形を測る",
    "goal": "図上の2つの長方形から、重なりの幅と高さを調べる",
    "rule": "<code>Bbox.from_bounds(x, y, width, height)</code> は、左下の位置と幅・高さから長方形を返します。<code>Bbox.intersection(first, second)</code> は2つの長方形の共通部分を新しい <code>Bbox</code> で返します。共通部分がなければ <code>None</code> です。辺だけが接すると幅か高さが0になります。",
    "compare": "<code>from_bounds()</code> に渡す最後の2値は幅と高さです。<code>box.x1</code> と <code>box.y1</code> は右上の位置です。",
    "trace": "1つ目は横0から4、縦0から3、2つ目は横2から6、縦1から4です。重なるのは横2から4、縦1から3で、幅と高さはどちらも2です。",
    "question": "横0から4の長方形に横5から7の長方形を重ねると、共通部分はありますか？",
    "prediction": "ありません。横の範囲が離れているので <code>intersection()</code> は <code>None</code> を返します。",
    "task": "用意した4つの数の組 <code>panel_values</code> と <code>label_values</code> から長方形を作り、共通部分を <code>shared</code> に入れてください。重なりの幅と高さは <code>1.0 2.0</code> です。",
    "hint": "<code>Bbox.from_bounds(*panel_values)</code> の <code>*</code> は、組の4つの値を順に4引数へ渡します。同様に文字の枠も作り、両方を <code>Bbox.intersection()</code> に渡します。",
    "demo": "from matplotlib.transforms import Bbox\n\nfirst = Bbox.from_bounds(0, 0, 4, 3)\nsecond = Bbox.from_bounds(2, 1, 4, 3)\nshared = Bbox.intersection(first, second)\nprint(shared.width, shared.height)",
    "demoOutput": "2.0 2.0",
    "input": "from matplotlib.transforms import Bbox\n\npanel_values = (0, 0, 6, 6)\nlabel_values = (5, 2, 3, 2)\nshared = None\n# ここに処理を書く\nif shared is not None:\n    print(shared.width, shared.height)\n",
    "solution": "from matplotlib.transforms import Bbox\n\npanel_values = (0, 0, 6, 6)\nlabel_values = (5, 2, 3, 2)\nshared = None\npanel = Bbox.from_bounds(*panel_values)\nlabel = Bbox.from_bounds(*label_values)\nshared = Bbox.intersection(panel, label)\nif shared is not None:\n    print(shared.width, shared.height)",
    "output": "1.0 2.0",
    "api": [
      [
        "matplotlib.transforms.Bbox",
        "class"
      ],
      [
        "matplotlib.transforms.Bbox.from_bounds",
        "method"
      ],
      [
        "matplotlib.transforms.Bbox.intersection",
        "method"
      ],
      [
        "matplotlib.transforms.BboxBase.intersection",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-bbox-expanded",
    "prior": [
      "research-dec15-bbox-intersection",
      "長方形の位置と大きさを計算する"
    ],
    "title": "Bbox.expanded で文字のまわりの余白を広げる",
    "goal": "元の長方形の中心を保ちながら縦横の大きさを変える",
    "rule": "<code>box.expanded(sx, sy)</code> は、幅を <code>sx</code> 倍、高さを <code>sy</code> 倍にした長方形を返します。中心と元の長方形はそのままです。倍率1はその方向の大きさを保ちます。",
    "compare": "<code>from_bounds()</code> では幅と高さを直接指定します。<code>expanded()</code> では元の幅と高さに掛ける倍率を指定します。",
    "trace": "左端2、幅4の枠の中心の横位置は4です。横を2倍にすると、その中心から左右へ4ずつ広がって、左端0、幅8になります。",
    "question": "幅4、高さ2の枠を <code>expanded(1, 3)</code> で広げると、幅と高さはいくつですか？",
    "prediction": "幅は4、高さは6です。",
    "task": "文字枠 <code>label</code> の幅を保ち、高さを3倍にした枠を <code>padded</code> に入れてください。出力は <code>6.0 12.0 0.0</code> です。",
    "hint": "横と縦の倍率をその順に <code>label.expanded()</code> に渡します。",
    "demo": "from matplotlib.transforms import Bbox\n\nlabel = Bbox.from_bounds(2, 1, 4, 2)\npadded = label.expanded(2, 1)\nprint(padded.x0, padded.width, padded.height)",
    "demoOutput": "0.0 8.0 2.0",
    "input": "from matplotlib.transforms import Bbox\n\nlabel = Bbox.from_bounds(2, 4, 6, 4)\npadded = None\n# ここに処理を書く\nif padded is not None:\n    print(padded.width, padded.height, padded.y0)\n",
    "solution": "from matplotlib.transforms import Bbox\n\nlabel = Bbox.from_bounds(2, 4, 6, 4)\npadded = None\npadded = label.expanded(1, 3)\nif padded is not None:\n    print(padded.width, padded.height, padded.y0)",
    "output": "6.0 12.0 0.0",
    "api": [
      [
        "matplotlib.transforms.Bbox.expanded",
        "method"
      ],
      [
        "matplotlib.transforms.BboxBase.expanded",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-axes-data-transform",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Axes.transData.transform で観測値を画面の座標に変換する",
    "goal": "データの横・縦の値を、図の左下から測る描画位置に変換する",
    "rule": "<code>ax.transData</code> はその枠のデータ用座標変換です。<code>ax.transData.transform(points)</code> に横・縦を組にした座標を渡すと、表示座標が NumPy の配列で返ります。Agg の表示座標はピクセル単位です。",
    "compare": "データ座標 <code>(5, 5)</code> は軸に記された値です。表示座標は、図の左下を基準にして実際に描く位置を表します。",
    "trace": "1インチ四方の図を1インチ100ピクセルとし、枠を図いっぱいに置きます。両軸の0から10が0から100ピクセルに対応するので、<code>(5, 2)</code> は <code>(50, 20)</code> です。",
    "question": "同じ図で、データ座標 <code>(10, 0)</code> はどこに来ますか？",
    "prediction": "右下の <code>(100, 0)</code> です。",
    "task": "観測点の並び <code>stations</code> をまとめて表示座標に変えて <code>pixels</code> に入れてください。出力は <code>[[50.0, 75.0], [100.0, 0.0]]</code> です。",
    "hint": "<code>ax.transData.transform(stations)</code> は1点ごとの組を含む並びをそのまま受け取れます。",
    "demo": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 10), ylim=(0, 10))\npixels = ax.transData.transform((5, 2))\nprint(pixels.tolist())\nplt.close(fig)",
    "demoOutput": "[50.0, 20.0]",
    "input": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 2), ylim=(0, 4))\nstations = [(1, 3), (2, 0)]\npixels = None\n# ここに処理を書く\nif pixels is not None:\n    print(pixels.tolist())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 2), ylim=(0, 4))\nstations = [(1, 3), (2, 0)]\npixels = None\npixels = ax.transData.transform(stations)\nif pixels is not None:\n    print(pixels.tolist())\nplt.close(fig)",
    "output": "[[50.0, 75.0], [100.0, 0.0]]",
    "api": [
      [
        "matplotlib.axes.Axes.transData",
        "attribute"
      ],
      [
        "matplotlib.transforms.Transform.transform",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-line-xydata",
    "prior": [
      "research-figure-add-axes",
      "Matplotlibで描画枠を用意する"
    ],
    "title": "Line2D.get_xydata で線の頂点を読み取る",
    "goal": "折れ線の各頂点から横と縦のデータ座標を取り出す",
    "rule": "<code>line.get_xydata()</code> は、各行が横・縦の1組である NumPy 配列を返します。データ座標のままなので、表示位置を知りたいときは座標変換を使います。",
    "compare": "<code>ax.plot(xs, ys)</code> は横と縦の並びを個別に受け取ります。<code>get_xydata()</code> で読み出すと、1点ごとの組になります。",
    "trace": "横座標 <code>[0, 1]</code> と縦座標 <code>[4, 7]</code> は、<code>[[0.0, 4.0], [1.0, 7.0]]</code> という2行の配列になります。",
    "question": "1点目の縦座標だけ読むには、行と列をどう選びますか？",
    "prediction": "先頭の行を0、縦座標の列を1で指定します。",
    "task": "線 <code>line</code> の頂点を取り出し、最後の1点の座標を <code>point</code> に入れてください。出力は <code>[6.0, 9.0]</code> です。",
    "hint": "<code>line.get_xydata()</code> の結果を <code>[-1]</code> で選ぶと末尾の行です。",
    "demo": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nline, = ax.plot([0, 1], [4, 7])\npoints = line.get_xydata()\nprint(points.tolist())\nplt.close(fig)",
    "demoOutput": "[[0.0, 4.0], [1.0, 7.0]]",
    "input": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nline, = ax.plot([0, 3, 6], [3, 5, 9])\npoint = None\n# ここに処理を書く\nif point is not None:\n    print(point.tolist())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nline, = ax.plot([0, 3, 6], [3, 5, 9])\npoint = None\npoint = line.get_xydata()[-1]\nif point is not None:\n    print(point.tolist())\nplt.close(fig)",
    "output": "[6.0, 9.0]",
    "api": [
      [
        "matplotlib.lines.Line2D.get_xydata",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-scatter-offset-transform",
    "prior": [
      "research-dec15-axes-data-transform",
      "データ座標を表示位置に変換する"
    ],
    "title": "PathCollection.get_offset_transform で散布図の表示位置を調べる",
    "goal": "散布図の各点の元の座標を、その点に適用される変換で表示座標に移す",
    "rule": "<code>cloud.get_offsets()</code> は配置された点の座標の配列を返します。<code>cloud.get_offset_transform()</code> はその座標を表示位置に変える変換を返します。変換の <code>transform()</code> に座標を渡すと表示位置の配列を得られます。",
    "compare": "点の形を描く座標変換と、その形をどこに置くかの変換は別に設定されます。点の位置を調べる場合は <code>get_offset_transform()</code> を使います。",
    "trace": "100ピクセル四方の枠を用意し、各軸の範囲を0から1にします。<code>get_offsets()</code> で受け取った位置 <code>(0.25, 0.5)</code> は表示上の <code>(25, 50)</code> に移ります。",
    "question": "表示座標へ変換する前の <code>(0.25, 0.5)</code> は、横・縦どちらの値が大きいですか？",
    "prediction": "縦座標が大きいです。先頭が横座標の0.25で、次が縦座標の0.5です。",
    "task": "散布図 <code>cloud</code> から点の元の位置と、その位置に使う変換を取り出してください。表示位置を <code>pixels</code> に入れると、出力は <code>[[25.0, 75.0], [75.0, 25.0]]</code> です。",
    "hint": "<code>transform = cloud.get_offset_transform()</code> で変換を受け取り、<code>transform.transform()</code> に <code>cloud.get_offsets()</code> の結果を渡します。",
    "demo": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 1), ylim=(0, 1))\ncloud = ax.scatter([0.25], [0.5])\npoints = cloud.get_offsets()\ntransform = cloud.get_offset_transform()\npixels = transform.transform(points)\nprint(pixels.tolist())\nplt.close(fig)",
    "demoOutput": "[[25.0, 50.0]]",
    "input": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 4), ylim=(0, 4))\ncloud = ax.scatter([1, 3], [3, 1])\npixels = None\n# ここに処理を書く\nif pixels is not None:\n    print(pixels.tolist())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\n\nfig = plt.figure(figsize=(1, 1), dpi=100)\nax = fig.add_axes((0, 0, 1, 1))\nax.set(xlim=(0, 4), ylim=(0, 4))\ncloud = ax.scatter([1, 3], [3, 1])\npixels = None\npoints = cloud.get_offsets()\ntransform = cloud.get_offset_transform()\npixels = transform.transform(points)\nif pixels is not None:\n    print(pixels.tolist())\nplt.close(fig)",
    "output": "[[25.0, 75.0], [75.0, 25.0]]",
    "api": [
      [
        "matplotlib.collections.PathCollection.get_offset_transform",
        "method"
      ],
      [
        "matplotlib.collections.Collection.get_offset_transform",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-annotation",
    "prior": [
      "isinstance",
      "値が指定した型に当てはまるか調べる"
    ],
    "title": "Annotation で点の注釈を見分ける",
    "goal": "グラフの文字から、データ点に結び付いた注釈を選ぶ",
    "rule": "<code>ax.annotate(text, xy, ...)</code> は、文字列 <code>text</code> と示したい座標 <code>xy</code> を受け取り、注釈 <code>Annotation</code> を返します。<code>isinstance(item, Annotation)</code> で注釈か確かめられます。<code>xytext</code> と <code>textcoords</code> を指定すると文字の位置を点からずらせます。",
    "compare": "<code>ax.text()</code> は指定位置に通常の文字を置きます。<code>ax.annotate()</code> は文字を説明対象の点に結び付けます。",
    "trace": "注釈 <code>'peak'</code> を <code>(2, 8)</code> の点に結び付けます。<code>xytext=(4, 6)</code> と <code>textcoords='offset points'</code> を指定して、文字を点より右へ4ポイント、上へ6ポイントずらします。",
    "question": "<code>ax.text()</code> で置いた通常の文字は <code>isinstance(item, Annotation)</code> で何になりますか？",
    "prediction": "<code>False</code> です。通常の文字は <code>Text</code> です。",
    "task": "描画枠の文字の並び <code>ax.texts</code> から、注釈だけの内容を順番に表示してください。出力は <code>start</code> と <code>end</code> の2行です。",
    "hint": "<code>for item in ax.texts:</code> の中で <code>isinstance(item, Annotation)</code> を確かめ、真なら <code>item.get_text()</code> を表示します。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.text import Annotation\n\nfig, ax = plt.subplots()\nax.plot([1, 2], [5, 8])\nnote = ax.annotate('peak', (2, 8), xytext=(4, 6), textcoords='offset points')\nprint(isinstance(note, Annotation), note.xy)\nplt.close(fig)",
    "demoOutput": "True (2, 8)",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.text import Annotation\n\nfig, ax = plt.subplots()\nax.plot([0, 1], [3, 6])\nax.annotate('start', (0, 3))\nax.text(0.5, 5, 'memo')\nax.annotate('end', (1, 6))\n# ここに処理を書く\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.text import Annotation\n\nfig, ax = plt.subplots()\nax.plot([0, 1], [3, 6])\nax.annotate('start', (0, 3))\nax.text(0.5, 5, 'memo')\nax.annotate('end', (1, 6))\nfor item in ax.texts:\n    if isinstance(item, Annotation):\n        print(item.get_text())\nplt.close(fig)",
    "output": "start\nend",
    "api": [
      [
        "matplotlib.text.Annotation",
        "class"
      ],
      [
        "matplotlib.axes.Axes.annotate",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-window-extent",
    "prior": [
      "research-dec15-bbox-intersection",
      "長方形の幅と高さを読む"
    ],
    "title": "get_renderer と get_window_extent で文字の表示範囲を測る",
    "goal": "実際に描画した文字の横幅や高さをピクセルで確かめる",
    "rule": "<code>canvas.get_renderer()</code> は Agg で図を描く道具 <code>RendererAgg</code> を返します。描画後に <code>artist.get_window_extent(renderer)</code> を呼ぶと、文字や凡例では表示範囲を表す <code>Bbox</code> が得られます。描画要素の種類によっては空の範囲が返ります。",
    "compare": "<code>ax.transData.transform()</code> はデータ点の表示位置を求めます。文字の <code>get_window_extent()</code> は、その文字が表示上で占める長方形を求めます。",
    "trace": "Agg の描画先を図に結び付けて <code>draw()</code> します。描画に使った <code>renderer</code> を渡し、題名の表示範囲の横幅と縦幅が正かどうかを確かめます。",
    "question": "図のサイズや文字の大きさを変更したとき、どの範囲を読みますか？",
    "prediction": "変更後に図を描画し、その描画で使った <code>renderer</code> で範囲を測り直します。",
    "task": "同じ書体・サイズの <code>short</code> と <code>long</code> の表示範囲を読み取り、<code>long_box</code> と <code>short_box</code> に入れてください。出力は「長い文字の方が広い True」です。",
    "hint": "<code>canvas.get_renderer()</code> を呼び、その結果をそれぞれの文字の <code>get_window_extent()</code> に渡します。",
    "demo": "from matplotlib.backends.backend_agg import FigureCanvasAgg\nfrom matplotlib.figure import Figure\n\nfig = Figure()\ncanvas = FigureCanvasAgg(fig)\nax = fig.add_subplot()\ntitle = ax.set_title('Water level')\ncanvas.draw()\nrenderer = canvas.get_renderer()\nbox = title.get_window_extent(renderer)\nprint(box.width > 0, box.height > 0)",
    "demoOutput": "True True",
    "input": "from matplotlib.backends.backend_agg import FigureCanvasAgg\nfrom matplotlib.figure import Figure\n\nfig = Figure()\ncanvas = FigureCanvasAgg(fig)\nax = fig.add_subplot()\nshort = ax.text(0, 0.5, 'X')\nlong = ax.text(0, 0, 'XXXXX')\ncanvas.draw()\nshort_box = long_box = None\n# ここに処理を書く\nif short_box is not None and long_box is not None:\n    print('長い文字の方が広い', long_box.width > short_box.width)\n",
    "solution": "from matplotlib.backends.backend_agg import FigureCanvasAgg\nfrom matplotlib.figure import Figure\n\nfig = Figure()\ncanvas = FigureCanvasAgg(fig)\nax = fig.add_subplot()\nshort = ax.text(0, 0.5, 'X')\nlong = ax.text(0, 0, 'XXXXX')\ncanvas.draw()\nshort_box = long_box = None\nrenderer = canvas.get_renderer()\nshort_box = short.get_window_extent(renderer)\nlong_box = long.get_window_extent(renderer)\nif short_box is not None and long_box is not None:\n    print('長い文字の方が広い', long_box.width > short_box.width)",
    "output": "長い文字の方が広い True",
    "api": [
      [
        "matplotlib.backends.backend_agg.FigureCanvasAgg.get_renderer",
        "method"
      ],
      [
        "matplotlib.artist.Artist.get_window_extent",
        "method"
      ],
      [
        "matplotlib.text.Text.get_window_extent",
        "method"
      ],
      [
        "matplotlib.legend.Legend.get_window_extent",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-artist-draw",
    "prior": [
      "override-method",
      "子クラスでメソッドを上書きする"
    ],
    "title": "Artist.draw と Axes.add_artist で描画時の処理を登録する",
    "goal": "図を描くたびに小さな処理を実行する描画要素を登録する",
    "rule": "<code>class Update(Artist)</code> の中で <code>draw(self, renderer)</code> を上書きすると、その要素を描画するときに自分で決めた処理が呼ばれます。<code>ax.add_artist(item)</code> は描画要素を枠に登録し、その要素を返します。描画時に <code>renderer</code> が Matplotlib から渡されます。",
    "compare": "<code>item = Update()</code> は要素を作ります。<code>ax.add_artist(item)</code> で枠に登録すると、枠の描画に処理が組み込まれます。",
    "trace": "<code>Update.draw()</code> の中で <code>calls</code> に文字を追加します。登録直後は空です。<code>fig.canvas.draw()</code> の後には文字が一つ追加されています。",
    "question": "<code>fig.canvas.draw()</code> をもう一度呼び出すと、<code>calls</code> の件数はどうなりますか？",
    "prediction": "登録した処理がもう一度呼ばれるので、件数は2になります。",
    "task": "<code>LabelUpdate</code> の <code>draw()</code> を完成させ、<code>caption</code> の文字を <code>next_label</code> に更新する処理を枠へ登録してください。出力は「描画前 pending」「描画後 ready」の2行です。",
    "hint": "<code>draw()</code> の中を <code>caption.set_text(next_label)</code> に置き換えます。クラスの外で <code>ax.add_artist(update)</code> を呼んで描画に組み込みます。",
    "demo": "import matplotlib.pyplot as plt\nfrom matplotlib.artist import Artist\n\ncalls = []\n\nclass Update(Artist):\n    def draw(self, renderer):\n        calls.append('描画')\n\nfig, ax = plt.subplots()\nupdate = Update()\nax.add_artist(update)\nprint(len(calls))\nfig.canvas.draw()\nprint(len(calls))\nplt.close(fig)",
    "demoOutput": "0\n1",
    "input": "import matplotlib.pyplot as plt\nfrom matplotlib.artist import Artist\n\nfig, ax = plt.subplots()\ncaption = ax.text(0, 0, 'pending')\nnext_label = 'ready'\n\nclass LabelUpdate(Artist):\n    def draw(self, renderer):\n        pass\n\nupdate = LabelUpdate()\nupdate.set_zorder(0)\n# ここに処理を書く\nprint('描画前', caption.get_text())\nfig.canvas.draw()\nprint('描画後', caption.get_text())\nplt.close(fig)\n",
    "solution": "import matplotlib.pyplot as plt\nfrom matplotlib.artist import Artist\n\nfig, ax = plt.subplots()\ncaption = ax.text(0, 0, 'pending')\nnext_label = 'ready'\n\nclass LabelUpdate(Artist):\n    def draw(self, renderer):\n        caption.set_text(next_label)\n\nupdate = LabelUpdate()\nupdate.set_zorder(0)\nax.add_artist(update)\nprint('描画前', caption.get_text())\nfig.canvas.draw()\nprint('描画後', caption.get_text())\nplt.close(fig)",
    "output": "描画前 pending\n描画後 ready",
    "api": [
      [
        "matplotlib.artist.Artist",
        "class"
      ],
      [
        "matplotlib.artist.Artist.draw",
        "method"
      ],
      [
        "matplotlib.axes.Axes.add_artist",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-array-read",
    "prior": [
      "nested-list",
      "リストの中の行を読む"
    ],
    "title": "NumPyの配列を作り、行と列の個数を読む",
    "goal": "行のリストを NumPy に渡し、配列の形と一つの値を読む",
    "rule": "np.array(行を並べたリスト) は同じ数の値を持つ行から格子状の配列を作ります。shape は (行数, 列数) の組です。",
    "compare": "リストでは箱を一つずつ開きます。配列では shape を読めば、全体の行数と各行の列数が分かります。tolist() は配列の値を再びリストで読む手段です。",
    "trace": "見本の [[2, 4], [6, 8]] は、2値を持つ行が2つです。shape は (2, 2) です。tolist() で行のリストに戻し、行の位置1、列の位置0を選ぶと6です。",
    "question": "行が2つで各行に値が3つなら shape は何ですか？",
    "prediction": "(2, 3) です。行の数を最初、列の数を次に置きます。",
    "task": "rows を np.array に渡して配列を作り、shape、次に2行目の3番目の値の順に表示してください。期待する表示は (2, 3) と9です。",
    "hint": "配列を作った後、.shape を読みます。行の位置は1、列の位置は2です。",
    "demo": "import numpy as np\n\nrows = [[2, 4], [6, 8]]\nfield = np.array(rows)\nprint(field.shape)\nprint(field.tolist()[1][0])",
    "demoOutput": "(2, 2)\n6",
    "input": "import numpy as np\n\nrows = [[1, 2, 3], [7, 8, 9]]\n# 配列を作って表示する",
    "solution": "import numpy as np\n\nrows = [[1, 2, 3], [7, 8, 9]]\nfield = np.array(rows)\nprint(field.shape)\nprint(field.tolist()[1][2])",
    "output": "(2, 3)\n9",
    "api": []
  },
  {
    "id": "research-dec15-array-nan",
    "prior": [
      "research-dec15-array-read",
      "NumPyの配列を作る"
    ],
    "title": "数が欠けている位置を NaN で表す",
    "goal": "値が欠けた位置を残し、そこが欠測かを判定する",
    "rule": "np.nan は数として扱えない値を表します。配列の中で観測値が無い位置にも使えます。np.isnan に値を渡すと、その値が NaN のときだけ True です。",
    "compare": "観測結果が0だった回は0.0と書きます。観測値が欠けていた回は np.nan を入れると、その位置も記録に残せます。",
    "trace": "values[0] は0.0なので、np.isnan へ渡すと False です。values[1] は np.nan なので、同じ関数が True を返します。",
    "question": "値がある 3.5 を渡すと True ですか？",
    "prediction": "False です。3.5 は普通の数です。",
    "task": "配列の位置0と位置2が欠測か確認し、結果を1行ずつ表示してください。順に True、False です。",
    "hint": "各位置の値を np.isnan の括弧へ一つずつ渡します。",
    "demo": "import numpy as np\nvalues = np.array([0.0, np.nan])\nprint(np.isnan(values[0]))\nprint(np.isnan(values[1]))",
    "demoOutput": "False\nTrue",
    "input": "import numpy as np\nvalues = np.array([np.nan, 1.0, 2.0])\n# それぞれの位置を確かめる",
    "solution": "import numpy as np\nvalues = np.array([np.nan, 1.0, 2.0])\nprint(np.isnan(values[0]))\nprint(np.isnan(values[2]))",
    "output": "True\nFalse",
    "api": []
  },
  {
    "id": "research-dec15-array-select-mask",
    "prior": [
      "research-dec15-array-read",
      "NumPyの配列を作る"
    ],
    "title": "真偽値の並びで、集計する位置を選ぶ",
    "goal": "元の配列の位置と True・False を一対一で対応させる",
    "rule": "values[mask] の mask に True・False の配列を渡すと、True の位置だけを順番どおりに取り出せます。mask の長さは values と同じです。",
    "compare": "整数1を渡すと位置1を一つ読みます。True・False の並びを渡すと、指定した個数だけ値を読めます。",
    "trace": "見本の位置0は値4・True、位置1は値6・False、位置2は値9・Trueです。残る値は4と9です。",
    "question": "全部 False なら何個残りますか？",
    "prediction": "0個です。元の配列には3個の値が残ります。",
    "task": "同じ順に並んだ mask を使い、対象の2件だけを取り出してください。リストに直して [8, 2] と表示します。",
    "hint": "mask を values の角括弧に置き、戻り値を tolist() で表示します。",
    "demo": "import numpy as np\nvalues = np.array([4, 6, 9])\nmask = np.array([True, False, True])\nprint(values[mask].tolist())",
    "demoOutput": "[4, 9]",
    "input": "import numpy as np\nvalues = np.array([5, 8, 2])\nmask = np.array([False, True, True])\n# 対応する値を取り出す",
    "solution": "import numpy as np\nvalues = np.array([5, 8, 2])\nmask = np.array([False, True, True])\nprint(values[mask].tolist())",
    "output": "[8, 2]",
    "api": []
  },
  {
    "id": "research-dec15-numpy-meshgrid-ij",
    "prior": [
      "research-dec15-array-read",
      "NumPy の配列の形と行を読む"
    ],
    "title": "meshgrid(indexing='ij') で、入力順に座標の軸を並べる",
    "goal": "南北と東西の座標から、行番号と列番号で読める格子を作る",
    "rule": "np.meshgrid(行座標, 列座標, indexing='ij') は、同じ形の座標配列を二つ返します。形は (行座標の個数, 列座標の個数) です。位置 [i, j] には、最初の配列で行座標の i 番目、二つ目で列座標の j 番目が入ります。",
    "compare": "<code>indexing='xy'</code> は既定値です。二つの入力を x、y の順に渡すと形は (y の個数, x の個数) になります。<code>indexing='ij'</code> では引数と軸が同じ順です。",
    "trace": "行座標は10と20、列座標は1、2、3です。両方の格子は2行3列です。位置 [1, 2] は行座標20、列座標3です。",
    "question": "行座標が三つ、列座標が一つのとき、ij の格子は何行何列ですか？",
    "prediction": "3行1列です。最初の引数が行の数を決めます。",
    "task": "north と east を使い、indexing='ij' で二つの格子を作ってください。最初の格子の形を一行目に、位置 [2, 1] の南北座標と東西座標を二行目に表示します。出力は「(3, 2)」「120 7」です。",
    "hint": "north_grid, east_grid = np.meshgrid(north, east, indexing='ij') と受け取ります。二つの配列で同じ添字 [2, 1] を使います。",
    "demo": "import numpy as np\n\nrow, col = np.meshgrid([10, 20], [1, 2, 3], indexing='ij')\nprint(row.shape)\nprint(row.tolist()[1][2], col.tolist()[1][2])",
    "demoOutput": "(2, 3)\n20 3",
    "input": "import numpy as np\n\nnorth = np.array([100, 110, 120])\neast = np.array([5, 7])\n",
    "solution": "import numpy as np\n\nnorth = np.array([100, 110, 120])\neast = np.array([5, 7])\nnorth_grid, east_grid = np.meshgrid(north, east, indexing='ij')\nprint(north_grid.shape)\nprint(north_grid[2, 1], east_grid[2, 1])",
    "output": "(3, 2)\n120 7",
    "api": [
      [
        "numpy.meshgrid",
        "function"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-nanmax-initial",
    "prior": [
      "research-dec15-array-nan",
      "欠測を表す NaN を見分ける"
    ],
    "title": "nanmax(initial=) で、欠測を除いた最大値に初期候補を加える",
    "goal": "欠測だけの観測列も含めて、区間ごとの最大値を求める",
    "rule": "np.nanmax(配列, initial=数値) は NaN を除き、残った値と initial の中で最大の値を返します。空の配列や NaN だけの配列では、指定した数値が結果になります。",
    "compare": "<code>np.nanmax([np.nan, 4.0])</code> は 4.0 を返します。<code>initial=5.0</code> を加えると初期候補の方が大きいので 5.0 を返します。",
    "trace": "見本はどちらも初期候補を 0.0 にします。一行目は 0.0 と 6.0 から 6.0、二行目は初期候補だけなので 0.0 を表示します。",
    "question": "負の値もあり得るとき、initial=0.0 で [-8.0, -3.0] を集計すると何が出ますか？",
    "prediction": "0.0 です。負の値も最大値の候補として残したいときは、候補より小さい初期値を選びます。",
    "task": "波高の配列 morning と evening それぞれについて、欠測を除いた最大値を求めてください。どちらも初期候補に 0.0 を使い、結果を一行ずつ表示します。出力は「3.5」「0.0」です。",
    "hint": "それぞれの配列を np.nanmax() の最初の引数に渡し、initial=0.0 を加えます。",
    "demo": "import numpy as np\n\nprint(np.nanmax(np.array([np.nan, 6.0]), initial=0.0))\nprint(np.nanmax(np.array([np.nan]), initial=0.0))",
    "demoOutput": "6.0\n0.0",
    "input": "import numpy as np\n\nmorning = np.array([2.0, np.nan, 3.5])\nevening = np.array([np.nan, np.nan])\n",
    "solution": "import numpy as np\n\nmorning = np.array([2.0, np.nan, 3.5])\nevening = np.array([np.nan, np.nan])\nprint(np.nanmax(morning, initial=0.0))\nprint(np.nanmax(evening, initial=0.0))",
    "output": "3.5\n0.0",
    "api": [
      [
        "numpy.nanmax",
        "function"
      ]
    ]
  },
  {
    "id": "research-dec15-ndarray-min-where",
    "prior": [
      "research-dec15-array-select-mask",
      "真偽値で配列の位置を選ぶ"
    ],
    "title": "ndarray.min(where=, initial=) で、選んだ場所の最小値を求める",
    "goal": "同じ位置の真偽値を使って、集計対象の観測値だけから最小値を求める",
    "rule": "配列の min(where=真偽値の配列, initial=数値) は、where が True の位置と initial を候補にして最小値を返します。選ばれる位置がなければ initial が返ります。配列の中身はそのままです。",
    "compare": "<code>values[valid].min()</code> では選んだ値の配列を作ってから最小値を求めます。<code>values.min(where=valid, initial=np.inf)</code> は選ぶ条件を直接渡し、選ばれる値がなくても正の無限大を返せます。",
    "trace": "見本では 2.0 が False、9.0 と 5.0 が True です。np.inf は正の無限大なので、9.0 と 5.0 のうち小さい 5.0 が返ります。",
    "question": "見本で valid の三つをすべて False にすると何が表示されますか？",
    "prediction": "inf です。初期候補 np.inf が唯一の候補です。",
    "task": "depths のうち valid が True の値を対象に、最小値を表示してください。初期候補に np.inf を使い、depths.min() の where 引数に valid を渡します。出力は「7.0」です。",
    "hint": "depths.min(where=valid, initial=np.inf) の戻り値を表示します。",
    "demo": "import numpy as np\n\nvalues = np.array([2.0, 9.0, 5.0])\nvalid = np.array([False, True, True])\nprint(values.min(where=valid, initial=np.inf))",
    "demoOutput": "5.0",
    "input": "import numpy as np\n\ndepths = np.array([1.0, 12.0, 7.0, 3.0])\nvalid = np.array([False, True, True, False])\n",
    "solution": "import numpy as np\n\ndepths = np.array([1.0, 12.0, 7.0, 3.0])\nvalid = np.array([False, True, True, False])\nprint(depths.min(where=valid, initial=np.inf))",
    "output": "7.0",
    "api": [
      [
        "numpy.ndarray.min",
        "method"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-nan-to-num",
    "prior": [
      "research-dec15-array-nan",
      "欠測を表す NaN を見分ける"
    ],
    "title": "nan_to_num(nan=) で、NaN の置き換え先を決める",
    "goal": "欠測を指定した数値で埋めた別の配列を作る",
    "rule": "np.nan_to_num(配列, nan=数値) は NaN の位置に指定した数値を入れた配列を返します。有限の数値はそのまま残り、既定では元の配列を変えません。正と負の無限大にも、それぞれ別の置き換え規則があります。",
    "compare": "<code>np.nan_to_num(values)</code> では NaN の置き換え先が 0.0 です。<code>nan=-1.0</code> を渡すと、その位置に -1.0 が入ります。",
    "trace": "見本では二番目の値だけが NaN です。その位置が 0.0 になり、前後の 1.5 と 2.0 が残ります。",
    "question": "見本の 1.5 が最初から 0.0 なら、置き換えた後の最初の二つはどうなりますか？",
    "prediction": "どちらも 0.0 です。元からあった 0.0 と、NaN から置き換わった 0.0 を区別するには元の配列も使います。",
    "task": "fractions の欠測を表示用の値 -1.0 で埋めた配列を作ってください。結果を tolist() でリストにして表示します。出力は「[-1.0, 0.5, -1.0, 1.0]」です。",
    "hint": "np.nan_to_num() に fractions と nan=-1.0 を渡し、戻り値に tolist() を使います。",
    "demo": "import numpy as np\n\nvalues = np.array([1.5, np.nan, 2.0])\nfilled = np.nan_to_num(values, nan=0.0)\nprint(filled.tolist())",
    "demoOutput": "[1.5, 0.0, 2.0]",
    "input": "import numpy as np\n\nfractions = np.array([np.nan, 0.5, np.nan, 1.0])\n",
    "solution": "import numpy as np\n\nfractions = np.array([np.nan, 0.5, np.nan, 1.0])\nfilled = np.nan_to_num(fractions, nan=-1.0)\nprint(filled.tolist())",
    "output": "[-1.0, 0.5, -1.0, 1.0]",
    "api": [
      [
        "numpy.nan_to_num",
        "function"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-pad-constant",
    "prior": [
      "research-dec15-array-read",
      "NumPy の配列を作る"
    ],
    "title": "pad(mode=, constant_values=) で、配列の端に指定の値を足す",
    "goal": "観測列の両端に境界を表す枠を足す",
    "rule": "np.pad(配列, (左の個数, 右の個数), mode='constant', constant_values=数値) は、一次元配列の両端に指定個数の要素を足した新しい配列を返します。足した位置だけに constant_values の値が入ります。",
    "compare": "<code>mode='constant'</code> は指定した値で端を埋めます。<code>mode='edge'</code> は元の配列の端にある値を繰り返します。",
    "trace": "見本では左に一個、右に二個の枠を足します。元の 4 と 6 の前後で、足した三つの位置に -1 が入ります。",
    "question": "見本の個数を (0, 1) にすると、どんな配列が返りますか？",
    "prediction": "[4, 6, -1] です。左には追加せず、右に一個足します。",
    "task": "depths の左に二個、右に一個の枠を足し、すべて 0 で埋めてください。mode='constant' と constant_values=0 を指定し、結果をリストにして表示します。出力は「[0, 0, 5, 8, 9, 0]」です。",
    "hint": "np.pad() の二番目の引数に (2, 1) を渡し、戻り値を tolist() でリストにします。",
    "demo": "import numpy as np\n\nvalues = np.array([4, 6])\npadded = np.pad(values, (1, 2), mode='constant', constant_values=-1)\nprint(padded.tolist())",
    "demoOutput": "[-1, 4, 6, -1, -1]",
    "input": "import numpy as np\n\ndepths = np.array([5, 8, 9])\n",
    "solution": "import numpy as np\n\ndepths = np.array([5, 8, 9])\npadded = np.pad(depths, (2, 1), mode='constant', constant_values=0)\nprint(padded.tolist())",
    "output": "[0, 0, 5, 8, 9, 0]",
    "api": [
      [
        "numpy.pad",
        "function"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-argsort-stable",
    "prior": [
      "research-dec15-array-read",
      "NumPy の配列の項目を読む"
    ],
    "title": "argsort(kind='stable') で、同点の順番を保つ",
    "goal": "値の小さい順に読むための添字を求め、同じ値は観測順のままにする",
    "rule": "np.argsort(配列, kind='stable') は、値を小さい順に読めるように元の添字を並べて返します。同じ値の添字は元の順で返ります。元の配列はそのままです。",
    "compare": "<code>np.sort(values)</code> は値の並びを返します。<code>np.argsort(values, kind='stable')</code> は添字の並びを返すので、同じ位置にある地点名などにもその並びを使えます。",
    "trace": "見本では 4 の添字 1 と 2 が先に来ます。両方の値が同じなので 1 が先です。最後は 8 の添字 0 です。",
    "question": "値がすべて同じ三要素の配列なら、添字はどう並びますか？",
    "prediction": "[0, 1, 2] です。元の添字の順がすべて残ります。",
    "task": "peaks を小さい順に読むための添字を np.argsort() で求めてください。kind='stable' を指定し、添字の配列をリストにして表示します。出力は「[2, 0, 3, 1, 4]」です。",
    "hint": "np.argsort(peaks, kind='stable') の戻り値に tolist() を使います。4 が二つ、9 が二つあります。",
    "demo": "import numpy as np\n\nvalues = np.array([8, 4, 4])\norder = np.argsort(values, kind='stable')\nprint(order.tolist())",
    "demoOutput": "[1, 2, 0]",
    "input": "import numpy as np\n\npeaks = np.array([4, 9, 1, 4, 9])\n",
    "solution": "import numpy as np\n\npeaks = np.array([4, 9, 1, 4, 9])\norder = np.argsort(peaks, kind='stable')\nprint(order.tolist())",
    "output": "[2, 0, 3, 1, 4]",
    "api": [
      [
        "numpy.argsort",
        "function"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-errstate-divide",
    "prior": [
      "with-exit",
      "with の終了時に設定を戻す"
    ],
    "title": "errstate(divide=) で、ゼロ除算の警告を一時的に扱う",
    "goal": "ゼロで割る位置を含む NumPy の計算を、警告設定の範囲を限定して実行する",
    "rule": "with np.errstate(divide='ignore'): の内側では、NumPy の浮動小数点計算でゼロ除算の警告を出しません。正の数を 0.0 で割った結果は inf で、with を出ると以前の設定に戻ります。",
    "compare": "<code>divide='warn'</code> は警告を出し、<code>divide='ignore'</code> は警告を抑えます。0.0 を 0.0 で割る場合の警告は別の設定 <code>invalid</code> が受け持ちます。",
    "trace": "見本では 8.0 を 2.0 で割って 4.0、8.0 を 0.0 で割って inf が得られます。計算は with の内側で行い、結果の表示は外で行います。",
    "question": "with の内側に print() だけ置き、その外で除算を行うと、除算にこの設定が使われますか？",
    "prediction": "with の中を実行する間だけ設定が有効です。除算を内側に置きます。",
    "task": "values を divisors で要素ごとに割ってください。with np.errstate(divide='ignore') の内側で割り算を実行して result に保存します。with の外でリストにして表示し、「[3.0, 6.0, inf]」を確かめます。",
    "hint": "with np.errstate(divide='ignore'): の次の行を字下げし、result = values / divisors と書きます。",
    "demo": "import numpy as np\n\nvalues = np.array([8.0, 8.0])\ndivisors = np.array([2.0, 0.0])\nwith np.errstate(divide='ignore'):\n    result = values / divisors\nprint(result.tolist())",
    "demoOutput": "[4.0, inf]",
    "input": "import numpy as np\n\nvalues = np.array([12.0, 12.0, 12.0])\ndivisors = np.array([4.0, 2.0, 0.0])\n",
    "solution": "import numpy as np\n\nvalues = np.array([12.0, 12.0, 12.0])\ndivisors = np.array([4.0, 2.0, 0.0])\nwith np.errstate(divide='ignore'):\n    result = values / divisors\nprint(result.tolist())",
    "output": "[3.0, 6.0, inf]",
    "api": [
      [
        "numpy.errstate",
        "class"
      ]
    ]
  },
  {
    "id": "research-dec15-numpy-savez-compressed",
    "prior": [
      "research-dec15-array-read",
      "名前を付けた配列を作る"
    ],
    "title": "savez_compressed() で、ケース番号と座標を同じ NPZ に保存する",
    "goal": "観測ケースを識別する番号とメートル単位の座標をまとめて保存する",
    "rule": "np.savez_compressed(保存先, 名前=値, ...) は、指定した値を配列として圧縮し、一つの NPZ ファイルに保存します。キーワード名は読み戻すときのキーになります。数値一つも配列として保存できます。",
    "compare": "<code>np.savez()</code> と <code>np.savez_compressed()</code> はどちらも名前付き NPZ を作ります。圧縮版では各配列を圧縮して保存し、同じ <code>np.load()</code> で読み戻せます。",
    "trace": "見本で case_number に 3、x_m に 0.0 と 25.0 の座標を保存します。読み戻しでは case_number を一行目に、x_m をリストにして二行目に表示します。",
    "question": "保存するときのキーワードを x_m から distance に変えると、座標はどのキーで読み戻せますか？",
    "prediction": "distance です。ファイルに入る名前は、渡す値の変数名にかかわらずキーワード名です。",
    "task": "case_number と x_m を同じ名前のキーで path に圧縮保存してください。with TemporaryDirectory() の内側のコメントを保存の一行に置き換えます。用意した読み戻しの出力は「7」「[50.0, 75.0, 100.0]」です。",
    "hint": "np.savez_compressed() に path を渡し、その後に case_number=case_number と x_m=x_m を指定します。",
    "demo": "import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ncase_number = 3\nx_m = np.array([0.0, 25.0])\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'grid.npz'\n    np.savez_compressed(path, case_number=case_number, x_m=x_m)\n    with np.load(path) as saved:\n        print(saved['case_number'])\n        print(saved['x_m'].tolist())",
    "demoOutput": "3\n[0.0, 25.0]",
    "input": "import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ncase_number = 7\nx_m = np.array([50.0, 75.0, 100.0])\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'grid.npz'\n    # 圧縮保存の一行をここに書く\n    if path.exists():\n        with np.load(path) as saved:\n            print(saved['case_number'])\n            print(saved['x_m'].tolist())\n",
    "solution": "import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ncase_number = 7\nx_m = np.array([50.0, 75.0, 100.0])\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'grid.npz'\n    np.savez_compressed(path, case_number=case_number, x_m=x_m)\n    with np.load(path) as saved:\n        print(saved['case_number'])\n        print(saved['x_m'].tolist())",
    "output": "7\n[50.0, 75.0, 100.0]",
    "api": [
      [
        "numpy.savez_compressed",
        "function"
      ]
    ]
  }
];

const researchToolModuleLinks = {
  "functools": ["research-dec15-lru-cache", "既存の関数に結果の保存などの働きを足す道具です。"],
  "matplotlib.transforms": ["research-dec15-bbox-intersection", "図の位置や長方形の範囲を、描画に使える座標として扱います。"],
  "matplotlib.artist": ["research-dec15-artist-draw", "線、文字、図形など、図へ描く部品の共通の仕組みがあります。"],
  "matplotlib.text": ["research-dec15-annotation", "図の文字と注釈を作り、位置や実際の表示範囲を読みます。"],
  "matplotlib.collections": ["research-dec15-scatter-offsets", "散布図の点のような図形の集まりを一つの部品として扱います。"],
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
Object.assign(researchToolApi, {
  "urllib.parse": {
    "kind": "module",
    "purpose": "URL を構成要素に分けたり、% で符号化された文字を復元したりする標準ライブラリのモジュールです。"
  },
  "urllib.parse.urlsplit": {
    "kind": "function",
    "purpose": "URL を方式、接続先、パス、クエリ、断片の五つに分けます。パス内の % 符号化は残ります。"
  },
  "urllib.parse.unquote": {
    "kind": "function",
    "purpose": "文字列内にある %E6%B8%AF などのパーセント符号化を読み戻します。文字への復号には既定で UTF-8 を使います。"
  },
  "latex2mathml.converter.convert": {
    "kind": "function",
    "purpose": "LaTeX で書いた数式を、ウェブページで使える MathML の文字列に変換します。 このアプリには latex2mathml が含まれないため、書き方を読む項目です。"
  },
  "fnmatch": {
    "kind": "module",
    "purpose": "ファイル名などの文字列を、* や ? を含むパターンと照合する標準ライブラリのモジュールです。"
  },
  "fnmatch.fnmatchcase": {
    "kind": "function",
    "purpose": "文字列が * や ? を含むパターンに合うかを真偽値で返します。英字の大文字と小文字を区別します。"
  },
  "zlib": {
    "kind": "module",
    "purpose": "データの圧縮、展開、チェックサムの計算に使える標準ライブラリのモジュールです。"
  },
  "zlib.compress": {
    "kind": "function",
    "purpose": "バイト列を圧縮し、読み戻せるバイト列を返します。"
  },
  "zlib.crc32": {
    "kind": "function",
    "purpose": "バイト列から CRC-32 チェックサムを符号なしの整数として求めます。データの破損を調べるのに使えます。"
  },
  "struct": {
    "kind": "module",
    "purpose": "数値などを指定したバイト配置で書き出し、同じ配置に従って読み戻す標準ライブラリのモジュールです。"
  },
  "struct.pack": {
    "kind": "function",
    "purpose": "書式文字列に従って値を一つのバイト列にまとめます。書式で値の種類やバイト順を指定できます。"
  },
  "concurrent.futures.as_completed": {
    "kind": "function",
    "purpose": "Future を終了したものから順に渡します。取り消された Future も対象で、結果は各 Future の result() で取り出します。"
  },
  "os.replace": {
    "kind": "function",
    "purpose": "移動元のパスを移動先の名前に変更します。移動先に置き換え可能なファイルがあれば上書きします。"
  },
  "os.utime": {
    "kind": "function",
    "purpose": "ファイルやディレクトリのアクセス時刻と更新時刻を設定します。時刻を省略すると現在時刻を使います。"
  },
  "shutil.copy2": {
    "kind": "function",
    "purpose": "ファイルの内容をコピーし、更新時刻や権限などの情報も可能な範囲で引き継ぎます。"
  },
  "hashlib.sha1": {
    "kind": "function",
    "purpose": "バイト列から SHA-1 のハッシュ値を計算するオブジェクトを作ります。hexdigest() で16進文字列を取り出せます。"
  },
  "time.monotonic": {
    "kind": "function",
    "purpose": "後戻りしない時計の値を秒で返します。二回読んだ値の差から経過時間を測れます。"
  },
  "datetime.date.today": {
    "kind": "method",
    "purpose": "実行環境の現地時刻に基づく、今日の年月日を date オブジェクトで返します。"
  },
  "date.today": {
    "kind": "method",
    "purpose": "from datetime import date で読み込んだ date から、実行環境の今日の年月日を得ます。"
  },
  "as_completed": {
    "kind": "function",
    "purpose": "from concurrent.futures import as_completed で読み込めます。Future を終了したものから順に渡します。"
  },
  "numpy.min": {
    "kind": "function",
    "purpose": "配列を第1引数に渡して最小値を取り出します。where に True・False の配列を渡すと、True の位置だけを比べます。",
    "id": "research-dec15-ndarray-min-where"
  }
});
const foundationResearchToolSteps = researchToolLessons.map(lesson => guidedFoundationLesson({
  ...lesson,
  links: lesson.api.map(([name]) => ["index.html?lesson=api-lesson&amp;api=" + encodeURIComponent(name), "辞書で読む｜" + name])
}, lesson.prior));
