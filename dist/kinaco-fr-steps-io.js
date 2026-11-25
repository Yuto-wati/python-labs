kinacoLesson(kinacoFr, "fr-step-path-priority", "Frの場所を明示指定から先に選ぶ", "場所の候補が二つあるとき、優先順位を使って一つを返す",
  "<p>先に使う知識は、辞書から値を読むことと、<code>if</code> で条件を調べることです。<a href=\"index.html?lesson=fundamentals-mapping\">辞書の基本</a>・<a href=\"index.html?lesson=fundamentals-conditions\">分岐の基本</a></p><p>解析コードは実験フォルダの場所を二つの方法で受け取れます。<strong>明示指定</strong>は、実行する人が今回の引数 <code>explicit</code> に入れた場所です。<strong>環境の設定</strong>は、あらかじめ実行環境に登録した名前と値です。例題の <code>settings</code> はその登録を模した辞書です。今回はどの候補を使うかだけを選びます。</p>",
  "<p><strong>今回の決まり</strong>　<code>explicit</code> に文字列があればその値を返し、<code>None</code> なら辞書の <code>PLUME_FR_DIR</code> を探します。見つかる場合はその場所、辞書にそのキーがなければ <code>None</code> を返します。</p><p>例題の最初の呼び出しでは、<code>explicit</code> に <code>'work/Fr'</code>、<code>settings</code> に <code>{'PLUME_FR_DIR': 'shared/Fr'}</code> が入ります。<code>explicit is not None</code> が <code>True</code> なので、最初の <code>return</code> で文字列 <code>'work/Fr'</code> が返ります。2回目は <code>explicit</code> が <code>None</code> なので、辞書から <code>'shared/Fr'</code> が返ります。</p>",
  "choose_configured(explicit, settings) を書いてください。choose_configured('new/Fr', {'PLUME_FR_DIR': 'old/Fr'}) は 'new/Fr'、choose_configured(None, {'PLUME_FR_DIR': 'old/Fr'}) は 'old/Fr'、choose_configured(None, {}) は None を返します。3回の結果を1行ずつ表示します。",
  "explicit is not None が True なら、そこで return explicit します。辞書の get に 'PLUME_FR_DIR' を渡すと、キーがある場合は登録された値、キーがなければ None が返ります。", {
    example: `def choose_configured(explicit, settings):
    if explicit is not None:
        return explicit
    return settings.get("PLUME_FR_DIR")

env = {"PLUME_FR_DIR": "shared/Fr"}
print(choose_configured("work/Fr", env))
print(choose_configured(None, env))`,
    starter: `def choose_configured(explicit, settings):
    pass

env = {"PLUME_FR_DIR": "old/Fr"}
print(choose_configured("new/Fr", env))
print(choose_configured(None, env))
print(choose_configured(None, {}))`,
    solution: `def choose_configured(explicit, settings):
    if explicit is not None:
        return explicit
    return settings.get("PLUME_FR_DIR")

env = {"PLUME_FR_DIR": "old/Fr"}
print(choose_configured("new/Fr", env))
print(choose_configured(None, env))
print(choose_configured(None, {}))`,
    checks: `assert choose_configured("local/Fr", {"PLUME_FR_DIR": "remote/Fr"}) == "local/Fr"
assert choose_configured(None, {"PLUME_FR_DIR": "remote/Fr"}) == "remote/Fr"
assert choose_configured(None, {"FR": "another/Fr"}) is None`
  });

kinacoLesson(kinacoFr, "fr-step-configured-path", "相対パスの基準を決める", "選んだパスが相対指定のとき、作業フォルダからの場所を組み立てる",
  "<p>先に使う知識は、<code>Path('名前')</code> と、<code>/</code> でフォルダ名をつなぐ書き方です。<a href=\"index.html?lesson=fundamentals-files\">パスとファイルの基本</a></p><p><strong>相対パス</strong>は「ある場所からどこへ進むか」を表します。<code>'run/Fr'</code> は、基準の場所の子にある <code>run</code> を経由して <code>Fr</code> へ進む指定です。<strong>絶対パス</strong>はファイルシステムのいちばん上から場所を指定します。<code>'/archive/Fr'</code> は先頭の <code>/</code> がその目印です。</p>",
  "<p><strong>今回の決まり</strong>　<code>cwd / Path(request)</code> は、右が相対パスなら左の基準からその場所をつなぎ、右が絶対パスならその絶対パスを結果にします。</p><p>例題では左辺の <code>cwd</code> は <code>Path('/lab')</code> です。1回目の右辺は <code>Path('runs/Fr')</code> なので <code>/lab/runs/Fr</code> と表示されます。2回目の右辺は <code>Path('/archive/Fr')</code> なので <code>/archive/Fr</code> と表示されます。この時点で使うのは、どの場所を示すかという情報です。フォルダの確認は後の段階です。</p>",
  "place_request(cwd, request) を書いてください。cwd=Path('/analysis') として、request='today/Fr' のときは Path('/analysis/today/Fr')、request='/backup/Fr' のときは Path('/backup/Fr') を返し、それぞれを表示してください。",
  "request の文字列を Path(request) に変換します。スラッシュの左には作業フォルダ cwd、右には変換したパスを置きます。", {
    fixture: "from pathlib import Path",
    example: `cwd = Path("/lab")
print(cwd / Path("runs/Fr"))
print(cwd / Path("/archive/Fr"))`,
    starter: `def place_request(cwd, request):
    pass

cwd = Path("/analysis")
print(place_request(cwd, "today/Fr"))
print(place_request(cwd, "/backup/Fr"))`,
    solution: `def place_request(cwd, request):
    return cwd / Path(request)

cwd = Path("/analysis")
print(place_request(cwd, "today/Fr"))
print(place_request(cwd, "/backup/Fr"))`,
    checks: `assert place_request(Path("/study"), "experiment/Fr") == Path("/study/experiment/Fr")
assert place_request(Path("/study"), "/shared/Fr") == Path("/shared/Fr")
assert place_request(Path("/study/2026"), "Fr") == Path("/study/2026/Fr")`
  });

kinacoLesson(kinacoFr, "fr-step-parent-search", "現在地から近い親フォルダを探す", "Path.parents を使って、近い場所から最初に見つかった候補を返す",
  "<p>先に使う知識は、<code>Path</code> と <code>for</code> と、<code>in</code> で値が含まれるか調べることです。<a href=\"index.html?lesson=fundamentals-files\">パスの基本</a>・<a href=\"index.html?lesson=fundamentals-iteration\">繰り返しの基本</a></p><p><strong>親フォルダ</strong>は、いまのフォルダを1つ外から囲む入れ物です。たとえば <code>/work/Fr/3/notebooks</code> が現在地なら、1つ上は <code>/work/Fr/3</code>、2つ上は <code>/work/Fr</code> です。</p>",
  "<p><strong>今回の決まり</strong>　<code>current.parents</code> からは、1つ上、その次に2つ上という順番で親を読めます。<code>[current] + list(current.parents)</code> は、最初に現在地を置き、その後にすべての親を続けたリストです。</p><p>例題の現在地は <code>/work/Fr/3/notebooks</code> です。1番目の <code>/work/Fr/3/notebooks</code> と2番目の <code>/work/Fr/3</code> は <code>eligible</code> に入っていません。3番目の <code>/work/Fr</code> は入っているので、この時点で <code>return folder</code> が動きます。出力は <code>/work/Fr</code> です。例題では、候補として使える場所が <code>eligible</code> にそろっています。</p>",
  "first_nearby(current, eligible) を書いてください。current=Path('/survey/Fr/6/logs') から始め、eligible=[Path('/survey'), Path('/survey/Fr')] なら近い Path('/survey/Fr') を返します。eligible=[current] なら current、eligible=[] なら None を返します。",
  "現在地を先頭にして親を近い順に並べます。for の中で、folder が eligible に入っていた時点で返すと、そこで関数が終わります。全部見終えたときの return None は for の外に書きます。", {
    fixture: "from pathlib import Path",
    example: `def first_nearby(current, eligible):
    for folder in [current] + list(current.parents):
        if folder in eligible:
            return folder
    return None

current = Path("/work/Fr/3/notebooks")
eligible = [Path("/work"), Path("/work/Fr")]
print(first_nearby(current, eligible))`,
    starter: `def first_nearby(current, eligible):
    pass

current = Path("/survey/Fr/6/logs")
eligible = [Path("/survey"), Path("/survey/Fr")]
print(first_nearby(current, eligible))`,
    solution: `def first_nearby(current, eligible):
    for folder in [current] + list(current.parents):
        if folder in eligible:
            return folder
    return None

current = Path("/survey/Fr/6/logs")
eligible = [Path("/survey"), Path("/survey/Fr")]
print(first_nearby(current, eligible))`,
    checks: `base = Path("/tests/Fr")
current = base / "2" / "figures"
assert first_nearby(current, [base.parent, base]) == base
assert first_nearby(current, [base, current]) == current
assert first_nearby(current, [Path("/")]) == Path("/")
assert first_nearby(current, [current / "child"]) is None
assert first_nearby(current, []) is None`
  });

kinacoLesson(kinacoFr, "fr-step-toml-value", "TOML設定からFrの場所を1つ読む", "tomllib.load が返す辞書から fr_dir の値を取り出す",
  "<p>先に使う知識は、<code>with</code> でファイルを開き、辞書でキーを指定することです。<a href=\"index.html?lesson=fundamentals-files\">ファイルの基本</a>・<a href=\"index.html?lesson=fundamentals-mapping\">辞書の基本</a></p><p><strong>TOML</strong>は設定の名前と値を記録できる書式です。ファイルに <code>fr_dir = \"/shared/Fr\"</code> と1行あるとき、<code>fr_dir</code> が設定の名前で、<code>\"/shared/Fr\"</code> が場所を表す文字列です。ファイルを準備するところは、このレッスンでは用意済みです。</p>",
  "<p><strong>今回の決まり</strong>　<code>tomllib.load(file)</code> に、<code>\"rb\"</code> で開いた設定ファイルを渡すと、名前と値を読んで辞書にします。<code>\"rb\"</code> はファイルをバイトの並びとして読む指定です。</p><p>例題の <code>file</code> は <code>demo-fr.toml</code> を開いた値です。ファイルの1行目は <code>fr_dir = \"/shared/Fr\"</code>、2行目は <code>name = \"demo\"</code> です。<code>tomllib.load(file)</code> が返す辞書は <code>{'fr_dir': '/shared/Fr', 'name': 'demo'}</code> です。<code>config['fr_dir']</code> が文字列 <code>'/shared/Fr'</code> を取り出すので、画面には <code>/shared/Fr</code> と出ます。</p>",
  "read_fr_setting(path) を書き、ファイルの fr_dir の値を文字列で返してください。用意済みの practice_path には fr_dir = \"/survey/Fr\" と name = \"practice\" が書いてあります。print(read_fr_setting(practice_path)) の出力は /survey/Fr です。",
  "with path.open('rb') as file: で開きます。ブロックの中で config = tomllib.load(file) として、次に config['fr_dir'] を取り出します。", {
    fixture: `from pathlib import Path
import tomllib

demo_path = Path("demo-fr.toml")
practice_path = Path("practice-fr.toml")
demo_path.write_text('fr_dir = "/shared/Fr"\\nname = "demo"\\n', encoding="utf-8")
practice_path.write_text('fr_dir = "/survey/Fr"\\nname = "practice"\\n', encoding="utf-8")`,
    example: `with demo_path.open("rb") as file:
    config = tomllib.load(file)
print(config["fr_dir"])`,
    starter: `def read_fr_setting(path):
    pass

print(read_fr_setting(practice_path))`,
    solution: `def read_fr_setting(path):
    with path.open("rb") as file:
        config = tomllib.load(file)
    return config["fr_dir"]

print(read_fr_setting(practice_path))`,
    checks: `path = Path("check-fr.toml")
path.write_text('name = "check"\\nfr_dir = "/another/Fr"\\n', encoding="utf-8")
assert read_fr_setting(path) == "/another/Fr"
assert read_fr_setting(demo_path) == "/shared/Fr"`
  });

kinacoLesson(kinacoFr, "fr-step-case-number", "作業フォルダからケース番号を決める", "Frから見た最初のフォルダ名を、定められたケース番号と照合する",
  "<p>先に使う知識は、タプルの <code>[0]</code> で最初の値を取り出し、<code>in</code> で値が含まれるか調べることです。<a href=\"index.html?lesson=fundamentals-sequences\">並びと添字の基本</a>・<a href=\"index.html?lesson=fundamentals-conditions\">分岐の基本</a></p><p>実験ケースとは、設定をひとまとまりにした番号付きのフォルダです。<code>Fr/3/notebooks</code> の場合、<code>Fr</code> から進む道は <code>'3'</code>、<code>'notebooks'</code> の順です。例題の <code>parts</code> には、<code>Fr</code> から現在地までの道をこの順で並べたタプルを渡します。</p>",
  "<p><strong>今回の決まり</strong>　道が1つ以上あるときは、<code>parts[0]</code> が文字列 <code>'1'</code> から <code>'8'</code> までのどれかかを調べます。この範囲ならその番号を使い、道が空か最初の名前が範囲の外なら既定の <code>'1'</code> を使います。</p><p>例題の1回目は <code>parts=('3', 'notebooks')</code> なので、最初の名前 <code>'3'</code> が返ります。2回目は <code>parts=('notes', '4')</code> なので最初の名前は <code>'notes'</code> です。2番目の <code>'4'</code> は <code>notes</code> の下にある名前なので、既定の <code>'1'</code> が返ります。</p>",
  "guess_case(parts) を書いてください。guess_case(('6', 'figures')) は '6'、guess_case(('9', 'notes')) と guess_case(()) は '1' を返します。許可された番号は用意済みの case_names にあります。3つの結果を1行ずつ表示します。",
  "最初に len(parts) == 0 を調べると、値がないタプルに [0] を使うエラーを防げます。次に parts[0] が case_names に含まれるかを調べます。", {
    fixture: 'case_names = ("1", "2", "3", "4", "5", "6", "7", "8")',
    example: `def guess_case(parts):
    if len(parts) == 0:
        return "1"

    first = parts[0]
    if first in case_names:
        return first
    return "1"

print(guess_case(("3", "notebooks")))
print(guess_case(("notes", "4")))`,
    starter: `def guess_case(parts):
    pass

print(guess_case(("6", "figures")))
print(guess_case(("9", "notes")))
print(guess_case(()))`,
    solution: `def guess_case(parts):
    if len(parts) == 0:
        return "1"

    first = parts[0]
    if first in case_names:
        return first
    return "1"

print(guess_case(("6", "figures")))
print(guess_case(("9", "notes")))
print(guess_case(()))`,
    checks: `assert guess_case(("8", "output")) == "8"
assert guess_case(("2",)) == "2"
assert guess_case(()) == "1"
assert guess_case(("04", "4")) == "1"
assert guess_case(("9",)) == "1"`
  });

kinacoLesson(kinacoFr, "fr-step-stamp-match", "時刻ラベルの全体が決まりに合うか調べる", "re.fullmatch で、先頭から末尾まで合うラベルだけを通す",
  "<p>先に使う知識は、文字列と、空の結果を表す <code>None</code> です。<a href=\"index.html?lesson=fundamentals-strings\">文字列の基本</a>・<a href=\"index.html?lesson=kinaco-stamps\">解析出力の時刻ラベル</a></p><p>塩分ファイル <code>S.0000000_001000</code> の時刻ラベルは、<code>S.</code> の後ろにある <code>'0000000_001000'</code> です。先頭のゼロも名前の一部なので、文字列で扱います。今回のラベルの決まりは「1文字目は数字。2文字目以降は数字か下線」です。決まりは用意済みの <code>STAMP_PATTERN</code> に入っています。</p>",
  "<p><strong>今回の決まり</strong>　<code>re.fullmatch(STAMP_PATTERN, stamp)</code> の第1引数は照合の決まり、第2引数は調べるラベルです。先頭から末尾まで合うと一致の記録が返り、どこかが決まりから外れると <code>None</code> が返ります。</p><p><code>'000_010'</code> は最初の <code>0</code> が数字で、残りの <code>00_010</code> は数字と下線なので、一致の記録が返ります。<code>'000_010.csv'</code> は途中まで合いますが、ピリオドから後ろが外れるので <code>None</code> です。<code>is not None</code> を使うと結果を <code>True</code> と <code>False</code> で表示できます。</p>",
  "valid_stamp(stamp) を書き、'7_000' が True、'_7_000' と '7_000.npy' が False になるようにします。それぞれ1行ずつ表示してください。照合の決まりは STAMP_PATTERN をそのまま使います。",
  "re.fullmatch の1番目に STAMP_PATTERN、2番目に stamp を渡します。結果を matched に入れ、return matched is not None と書くと判定した真偽値を返せます。", {
    fixture: `import re
STAMP_PATTERN = r"[0-9][0-9_]*"`,
    example: `ok = re.fullmatch(STAMP_PATTERN, "000_010")
extra = re.fullmatch(STAMP_PATTERN, "000_010.csv")
print(ok is not None)
print(extra is not None)`,
    starter: `def valid_stamp(stamp):
    pass

print(valid_stamp("7_000"))
print(valid_stamp("_7_000"))
print(valid_stamp("7_000.npy"))`,
    solution: `def valid_stamp(stamp):
    matched = re.fullmatch(STAMP_PATTERN, stamp)
    return matched is not None

print(valid_stamp("7_000"))
print(valid_stamp("_7_000"))
print(valid_stamp("7_000.npy"))`,
    checks: `assert valid_stamp("0000000_090000") is True
assert valid_stamp("5") is True
assert valid_stamp("") is False
assert valid_stamp("5/02") is False
assert valid_stamp("5\\n") is False`
  });

kinacoLesson(kinacoFr, "fr-step-surface-layer", "層の指定がなければいちばん上を選ぶ", "zの層数から、表層の番号 nz - 1 を求める",
  "<p>先に使う知識は、位置に0から番号を振ることと、<code>None</code> で省略を示すことです。<a href=\"index.html?lesson=fundamentals-sequences\">並びと添字の基本</a>・<a href=\"index.html?lesson=kinaco-shape\">z・y・xの軸と表層</a></p><p>Frの塩分データは <code>(z, y, x)</code> の順です。<code>shape=(3, 2, 4)</code> の最初の値 <code>3</code> は、鉛直方向に層が3枚あるという意味です。上に進むほど層の番号が大きくなります。3枚なら下から <code>0</code>、<code>1</code>、<code>2</code> です。</p>",
  "<p><strong>今回の決まり</strong>　<code>layer is None</code> が <code>True</code> のときだけ、層の数 <code>shape[0]</code> から1を引きます。例題の1回目では <code>shape[0]</code> は <code>3</code> なので、いちばん上を表す <code>2</code> を返します。2回目は <code>layer=0</code> が渡されています。<code>0</code> は一番下を示す番号なので、<code>0</code> のまま返します。</p><p>今回の関数には、層を指定する場合は有効な番号が渡されます。範囲の検査は一連の処理をつなぐ段階で扱います。</p>",
  "select_surface_layer(shape, layer=None) を書きます。shape=(5, 3, 2) を渡すと、省略時の結果は整数4です。同じ shape と layer=0 を渡すと整数0です。それぞれ表示してください。",
  "layer is None なら shape[0] - 1 を返します。それ以外は引数 layer の値を返します。", {
    example: `def select_surface_layer(shape, layer=None):
    if layer is None:
        return shape[0] - 1
    return layer

print(select_surface_layer((3, 2, 4)))
print(select_surface_layer((3, 2, 4), layer=0))`,
    starter: `def select_surface_layer(shape, layer=None):
    pass

print(select_surface_layer((5, 3, 2)))
print(select_surface_layer((5, 3, 2), layer=0))`,
    solution: `def select_surface_layer(shape, layer=None):
    if layer is None:
        return shape[0] - 1
    return layer

print(select_surface_layer((5, 3, 2)))
print(select_surface_layer((5, 3, 2), layer=0))`,
    checks: `assert select_surface_layer((4, 8, 2)) == 3
assert select_surface_layer((1, 5, 3)) == 0
assert select_surface_layer((4, 8, 2), layer=0) == 0
assert select_surface_layer((4, 8, 2), layer=2) == 2`
  });

kinacoLesson(kinacoFr, "fr-step-surface-bytes", "格子数から保存ファイルの長さを確かめる",
  "鉛直層・縦・横の点の総数に、1点が使うバイト数を掛ける",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-shape'>格子の形と配列の軸</a>。1層に縦2行・横3列の格子が2層あると、点の総数は <code>2 × 2 × 3 = 12</code> です。表面だけをあとで読む場合も、保存された塩分ファイルには全12点が入ります。バイトはファイルの中で使う記録量の単位です。</p>",
  "<p><code>np.dtype('&gt;f4').itemsize</code> は4を返します。<code>&gt;</code> は1点の中で大きい桁のバイトから並べる、<code>f4</code> は小数を扱う4バイトの型です。<code>np.dtype('i1').itemsize</code> は1を返します。<code>i1</code> は1バイトの整数です。同じ12点でも、塩分のファイルは <code>12 × 4 = 48</code> バイト、TOPOMASKは <code>12 × 1 = 12</code> バイトです。<code>np.prod(shape_zyx)</code> は、鉛直層・縦・横の3つの点数を掛け合わせます。</p>",
  "expected_bytes(shape_zyx, dtype) を書いてください。(3, 4, 5) の格子を '>f4' で保存するなら240バイト、'i1' なら60バイトです。両方を順番に表示してください。",
  "np.prod(shape_zyx) で点の総数、np.dtype(dtype).itemsize で1点のバイト数を得ます。2つを掛け、int で普通のPythonの整数にします。", {
    fixture: "import numpy as np\n",
    example: `shape_zyx = (2, 2, 3)
point_count = np.prod(shape_zyx)
salt_bytes = np.dtype(">f4").itemsize
mask_bytes = np.dtype("i1").itemsize
print(point_count)
print(point_count * salt_bytes)
print(point_count * mask_bytes)`,
    starter: `def expected_bytes(shape_zyx, dtype):
    pass

print(expected_bytes((3, 4, 5), ">f4"))
print(expected_bytes((3, 4, 5), "i1"))`,
    solution: `def expected_bytes(shape_zyx, dtype):
    point_count = int(np.prod(shape_zyx))
    return point_count * np.dtype(dtype).itemsize

print(expected_bytes((3, 4, 5), ">f4"))
print(expected_bytes((3, 4, 5), "i1"))`,
    checks: `assert expected_bytes((3, 4, 5), ">f4") == 240
assert expected_bytes((3, 4, 5), "i1") == 60
assert expected_bytes((1, 2, 7), ">f4") == 56, "あとで表層を選ぶ場合も、保存した全点を数えます"`
  });

kinacoLesson(kinacoFr, "fr-step-wet-missing", "海域の欠測だけに印をつける", "海域かどうかと値が欠けたかどうかを、同じ位置ごとに重ねて判定する",
  "<p>先に使う知識は、NumPyの真偽値の配列と、<code>np.isfinite</code> で値が有限か確かめることです。<a href=\"index.html?lesson=kinaco-mask\">海域マスクと有限値</a></p><p><strong>欠測</strong>は、海域なのに解析に使う値を得られなかった場所です。例題には塩分を並べた <code>surface = [NaN, NaN, 0.0]</code> と、海域を <code>True</code> で記した <code>wet = [False, True, True]</code> が入ります。1番目と2番目の塩分はどちらも <code>NaN</code> です。海域の印を見ると、1番目は陸、2番目は海域と判断できます。</p>",
  "<p><strong>今回の決まり</strong>　<code>np.isfinite(surface)</code> は <code>[False, False, True]</code> です。<code>~</code> で位置ごとに反転すると <code>[True, True, False]</code> になります。それを <code>wet</code> と <code>&amp;</code> で合わせると、両方が <code>True</code> の位置だけが残ります。</p><p>1番目は <code>False &amp; True</code> で <code>False</code>、2番目は <code>True &amp; True</code> で <code>True</code>、3番目は <code>True &amp; False</code> で <code>False</code> です。出力は <code>[False, True, False]</code>。海域の欠測は真ん中の1点です。</p>",
  "wet_missing(surface, wet) を書き、海域にあり塩分が有限でない場所だけを True にしてください。surface が [[NaN, 0.0], [inf, NaN]]、wet が [[True, True], [True, False]] のとき、結果を tolist() で表示すると [[True, False], [True, False]] になります。",
  "~np.isfinite(surface) で、NaN と無限大の位置に印を付けます。その印と wet を & で合わせます。左下の inf は欠測、右下の NaN は陸、右上の 0.0 は有効です。", {
    fixture: "import numpy as np",
    example: `surface = np.array([np.nan, np.nan, 0.0])
wet = np.array([False, True, True])
finite = np.isfinite(surface)
missing_value = ~finite
missing_in_water = wet & missing_value
print(missing_in_water.tolist())`,
    starter: `def wet_missing(surface, wet):
    pass

surface = np.array([[np.nan, 0.0], [np.inf, np.nan]])
wet = np.array([[True, True], [True, False]])
# 答えができたら print(wet_missing(surface, wet).tolist()) で表示する`,
    solution: `def wet_missing(surface, wet):
    finite = np.isfinite(surface)
    missing_value = ~finite
    return wet & missing_value

surface = np.array([[np.nan, 0.0], [np.inf, np.nan]])
wet = np.array([[True, True], [True, False]])
print(wet_missing(surface, wet).tolist())`,
    checks: `surface = np.array([[np.nan, -np.inf, 31.0], [0.0, np.inf, np.nan]])
wet = np.array([[False, True, True], [True, False, True]])
result = wet_missing(surface, wet)
assert result.shape == surface.shape and result.dtype == np.bool_
assert result.tolist() == [[False, True, False], [False, False, True]]
assert wet_missing(np.array([0.0, np.nan]), np.array([True, True])).tolist() == [False, True]`
  });
