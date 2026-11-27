const researchMemberPractices = Object.create(null);

function researchMember(name, kind, purpose, rule, task, setup, demo, result, input, edit, tail, expected, options = {}) {
  addResearchPractice(researchMemberPractices, name, kind, purpose,
    options.inputs ?? [["書き方", edit]], rule, {
      example: [setup, demo].join("\n"), result,
      solution: [setup, input, edit, tail].filter(Boolean).join("\n"), hole: edit, expected,
      task, hint: options.hint ?? "見本の操作を、練習用に用意された値に対して行います。answer に最後の結果を入れます。",
      verify: options.verify, link: options.link, fixture: options.fixture, starter: options.starter
    });
}

researchMember("collections.deque", "class", "両端から出し入れできる順番付きの入れ物を作る。",
  "リストと同じく左から順に値を並べます。deque は特に両端の出し入れに向いています。deque(['000', '010']) は左端が '000'、右端が '010' です。list(queue) で表示用のリストを作れます。",
  "stamps を deque に入れ、新しい時刻 '030' を右端に加えます。deque を作る行を書いてください。",
  "from collections import deque", "queue = deque(['000', '010'])\nanswer = list(queue)", "['000', '010']",
  "stamps = ['010', '020']", "queue = deque(stamps)", "queue.append('030')\nanswer = list(queue)", "['010', '020', '030']",
  {verify: "assert isinstance(queue, deque)"});

researchMember("collections.deque.popleft", "method", "先頭の値を取り出し、キャッシュから削除する。",
  "append は右端に加えます。popleft() は左端を一つ削除して、その値を返します。pop() は反対側です。空の deque で popleft() を呼ぶと IndexError です。",
  "上限を2件とし、'030' を追加した後に最古の時刻を取り出します。最古の時刻を dropped に入れてください。",
  "from collections import deque", "cache = deque(['000', '010'])\nold = cache.popleft()\nanswer = (old, list(cache))", "('000', ['010'])",
  "cache = deque(['010', '020'])\ncache.append('030')\nif len(cache) > 2:", "    dropped = cache.popleft()", "answer = (dropped, list(cache))", "('010', ['020', '030'])",
  {inputs: [["cache", "ドットの左の deque を変更します。"], ["()", "値は渡しません。左端の値が戻ります。"]]});

researchMember("collections.abc.Mapping", "class", "キーから値を読める入力を型注釈で表す。",
  "Mapping は辞書などのようにキーで値を読める型を表します。dict も含み、dict への書き込みは前提にしません。def の注釈を書くことだけで実行時に型検査が始まることはありません。",
  "関数の data に、キーが文字列で値が整数の対応表を受け取る注釈を付け、渡された辞書の 'case' の値を返してください。",
  "from collections.abc import Mapping", "def read_depth(data: Mapping[str, int]):\n    return data['depth']\nanswer = read_depth({'depth': 3})", "3",
  "", "def read_case(data: Mapping[str, int]):", "    return data['case']\nanswer = read_case({'case': 2})", "2",
  {starter: "from collections.abc import Mapping\ndef read_case(data: ...):  # 注釈をここに書く\n    return data['case']\nanswer = read_case({'case': 2})",
    verify: "assert read_case.__annotations__['data'] == Mapping[str, int]"});

researchMember("datetime.datetime.now", "method", "現在時刻を指定した時間帯で受け取る。",
  "now(timezone.utc) は現在時刻をUTCで表す datetime を返します。now() だけでは時間帯を明示しません。見本の True は、取得した時刻がUTCを覚えているかを確かめた結果です。",
  "UTCで現在時刻を取得して stamp に入れてください。時刻の値は変動するので、時間帯を確かめます。",
  "from datetime import datetime, timezone", "seen = datetime.now(timezone.utc)\nanswer = seen.tzinfo is timezone.utc", "True",
  "", "stamp = datetime.now(timezone.utc)", "answer = stamp.tzinfo is timezone.utc", "True");

researchMember("datetime.timezone.utc", "attribute", "UTCの時間帯を、時刻に添える。",
  "UTCは世界共通の時刻の基準です。timezone.utc を添えると、その時刻のずれが0時間だと分かります。tzinfo は時間帯の情報です。固定の値を使うので出力は毎回同じです。",
  "見本を参考に、2026年11月27日12時をUTCとして表す時刻を stamp に入れてください。",
  "from datetime import datetime, timezone", "stamp = datetime(2026, 11, 27, 6, tzinfo=timezone.utc)\nanswer = stamp.isoformat()", "2026-11-27T06:00:00+00:00",
  "", "stamp = datetime(2026, 11, 27, 12, tzinfo=timezone.utc)", "answer = stamp.isoformat()", "2026-11-27T12:00:00+00:00");

researchMember("datetime.datetime.strftime", "method", "日時をファイル名に使える書式にする。",
  "%Y は4桁の年、%m は月、%d は日、%H は24時間制の時、%M は分、%S は秒です。T と Z は指定した文字のまま出ます。この例で Z がUTCを示せるのは、元の時刻をUTCで用意しているからです。",
  "stamp を 20261127T120407Z の形にし、answer に入れてください。",
  "from datetime import datetime, timezone", "stamp = datetime(2026, 11, 27, 6, 2, 3, tzinfo=timezone.utc)\nanswer = stamp.strftime('%Y%m%dT%H%M%SZ')", "20261127T060203Z",
  "stamp = datetime(2026, 11, 27, 12, 4, 7, tzinfo=timezone.utc)", "answer = stamp.strftime('%Y%m%dT%H%M%SZ')", "", "20261127T120407Z");

researchMember("builtins.list.extend", "method", "順番のある値を一個ずつ、元のリストの末尾に追加する。",
  "append(('a', 'b')) はタプル一個を入れます。extend(('a', 'b')) は 'a' と 'b' を別々の要素として追加します。戻り値は None なので、変化は元のリストを見て確かめます。",
  "locations に extra の中身を二要素として追加してください。", "",
  "locations = ['local']\nlocations.extend(('Fr/0', '0'))\nanswer = locations", "['local', 'Fr/0', '0']",
  "locations = ['work']\nextra = ('run/0', 'shared/0')", "locations.extend(extra)", "answer = locations", "['work', 'run/0', 'shared/0']",
  {link: ["fundamentals-append-item", "append で一個追加する"]});

researchMember("builtins.dict.fromkeys", "method", "キーの一覧から、同じ初期値を持つ辞書を作る。",
  "第1引数の順にキーを追加するので、同じキーが再登場しても位置を保ちます。第2引数を省略すると None を入れます。たとえば rate を一括で欠測扱いにするなら np.nan を渡せます。リストを初期値として渡すと全キーが同じリストを指すため、独立したリストが必要なら辞書内包表記を使います。",
  "fields の重複を除いた列名をキーにし、値をすべて '未測定' で初期化してください。", "",
  "keys = ['time', 'run', 'time']\nanswer = list(dict.fromkeys(keys))", "['time', 'run']",
  "fields = ['case', 'salinity', 'case', 'flux']", "answer = dict.fromkeys(fields, '未測定')", "", "{'case': '未測定', 'salinity': '未測定', 'flux': '未測定'}");

const stampPattern = String.raw`r'(\d{7})_(\d{2})(\d{2})(\d{2})?'`;
researchMember("re.Match.groups", "method", "一致した各括弧の中身を、順番を保ったタプルにまとめる。",
  "group(1) は1か所だけ読みます。groups() はすべてのグループを左から順に返します。一致した時刻の数字は文字列です。groups(default='0') と書くと省略されたグループに文字列の '0' を入れられます。? を付けて省略可能にしたグループが使われないと、既定では None が入ります。一致全体が失敗したときは Match 自体が None なので、先に確かめます。",
  "用意された match から、時刻のグループをまとめて取り出してください。秒は省略されています。",
  "import re\npattern = " + stampPattern,
  "match = re.fullmatch(pattern, '0000001_120000')\nanswer = match.groups()", "('0000001', '12', '00', '00')",
  "match = re.fullmatch(pattern, '0000002_1435')", "answer = match.groups()", "", "('0000002', '14', '35', None)");

researchMember("numpy.logical_and.accumulate", "method", "上から順に見て、表層から条件が続く範囲を残す。",
  "axis=0 は列ごとに縦方向をたどる指定です。普通の logical_and は二つの値を一度比べます。accumulate は途中の結果を全部並べます。層が底から表層の順なら [::-1] で表層から読み、計算後にもう一度逆順に戻します。途中が False なら、その先も False です。",
  "表層から毎層の条件を満たしたかを計算し、元の層順に戻してください。",
  "import numpy as np",
  "surface_first = np.array([True, False, True])\nconnected = np.logical_and.accumulate(surface_first, axis=0)\nanswer = connected.tolist()", "[True, False, False]",
  "fresh = np.array([[True, True], [False, True], [True, False]])\nsurface_first = fresh[::-1]",
  "connected = np.logical_and.accumulate(surface_first, axis=0)", "answer = connected[::-1].tolist()", "[[False, False], [False, False], [True, False]]",
  {link: ["fundamentals-indexing", "条件を配列として扱う"]});

researchMember("numpy.maximum.accumulate", "method", "各時点までの絶対値の最大を求める。",
  "np.max は配列全体なら1つの値に絞ります。np.maximum.accumulate は先頭からそこまでに見た最大を位置ごとに返します。見本の絶対値は [2, 1, 4, 3] なので、2、2、4、4 と決まります。",
  "残差の絶対値を使って、各時点までの最大を answer にリストとして入れてください。",
  "import numpy as np", "residual = np.array([-2, 1, -4, 3])\nmagnitude = np.abs(residual)\nanswer = np.maximum.accumulate(magnitude).tolist()", "[2, 2, 4, 4]",
  "residual = np.array([1, -4, 2, -6])\nmagnitude = np.abs(residual)", "answer = np.maximum.accumulate(magnitude).tolist()", "", "[1, 4, 4, 6]");

const researchAxes = "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()";
researchMember("matplotlib.axes.Axes.invert_yaxis", "method", "正の水深を描く図で、小さい水深を上に置く。",
  "通常の縦軸では数が上へ向かって増えます。invert_yaxis() は表示方向を反転します。水深0と30の順序は画面で入れ替わりますが、入力の水深リストはそのままです。反転した軸にもう一度呼ぶと元の向きです。",
  "水深の軸を反転して、元データが変わっていないことも確認してください。",
  researchAxes, "ax.set_ylim(0, 10)\nax.invert_yaxis()\nanswer = tuple(float(value) for value in ax.get_ylim())", "(10.0, 0.0)",
  "depths = [0, 30]\nax.plot([1, 2], depths)\nax.set_ylim(0, 30)", "ax.invert_yaxis()", "limits = tuple(float(value) for value in ax.get_ylim())\nanswer = (limits, depths)", "((30.0, 0.0), [0, 30])");

researchMember("matplotlib.axes.Axes.set_yscale", "method", "正の値の大小を対数の縦軸で比べる。",
  "linear は同じ差を同じ長さで表し、log は同じ倍率を同じ長さで表します。たとえば 0.01→0.1 と 0.1→1 は同じ10倍です。log 軸では0以下に対数が定義されないので、描画の前に正の値を選びます。",
  "用意した正の値を対数の縦軸で描く指定を書いてください。",
  researchAxes, "ax.bar([0, 1], [0.1, 10])\nax.set_yscale('log')\nanswer = ax.get_yscale()", "log",
  "ax.bar([0, 1, 2], [0.01, 0.1, 1.0])", "ax.set_yscale('log')", "answer = ax.get_yscale()", "log");

const researchColorbar = researchAxes + "\nmesh = ax.imshow([[0, 1]], vmin=0, vmax=1)\ncbar = fig.colorbar(mesh, ax=ax, ticks=[0, 1])";
researchMember("matplotlib.axes.Axes.set_yticklabels", "method", "カラーバーの既定の目盛り位置に、指定した文字を表示する。",
  "先に位置を [0, 1] に固定します。set_yticklabels は位置を動かさず文字を置き換えます。位置を先に固定することで、表示範囲が変わったときの不一致を避けます。",
  "カラーバーの位置0を Land、位置1を Water にしてください。",
  researchColorbar, "cbar.ax.set_yticklabels(['dry', 'wet'])\nanswer = [label.get_text() for label in cbar.ax.get_yticklabels()]", "['dry', 'wet']",
  "", "cbar.ax.set_yticklabels(['Land', 'Water'])", "answer = [label.get_text() for label in cbar.ax.get_yticklabels()]", "['Land', 'Water']");

researchMember("matplotlib.colorbar.Colorbar.set_ticks", "method", "カラーバーの目盛り位置と文字を一組ずつ指定する。",
  "第1引数の数が位置です。labels は同じ個数の文字列を順に渡します。位置0とラベル '0' は別の情報です。個数が合わないと ValueError になります。",
  "位置0、0.5、1に Land、Boundary、Water を同時に設定してください。",
  researchColorbar, "cbar.set_ticks([0, 1], labels=['dry', 'wet'])\nanswer = [label.get_text() for label in cbar.ax.get_yticklabels()]", "['dry', 'wet']",
  "", "cbar.set_ticks([0, 0.5, 1], labels=['Land', 'Boundary', 'Water'])", "answer = [label.get_text() for label in cbar.ax.get_yticklabels()]", "['Land', 'Boundary', 'Water']",
  {verify: "assert cbar.get_ticks().tolist() == [0, 0.5, 1]"});

researchMember("PIL.Image.Palette.ADAPTIVE", "attribute", "画像に合わせた色見本で GIF 用の色数を減らす。",
  "RGB は各画素に赤・緑・青を持ちます。P モードは画素に色見本の番号を持ちます。ADAPTIVE を指定すると、元の画像の色に合わせた色見本を作ります。convert の戻り値は別の画像です。Pillow 10.2 のこの書き方を使います。",
  "用意したRGB画像を P モードへ変え、画像に合わせて色見本を作るよう指定してください。",
  "from PIL import Image", "rgb = Image.new('RGB', (2, 1), 'red')\nindexed = rgb.convert('P', palette=Image.Palette.ADAPTIVE)\nanswer = (rgb.mode, indexed.mode)", "('RGB', 'P')",
  "rgb = Image.new('RGB', (2, 1), 'blue')", "indexed = rgb.convert('P', palette=Image.Palette.ADAPTIVE, colors=2)", "answer = (rgb.mode, indexed.mode, indexed.convert('RGB').getpixel((0, 0)))", "('RGB', 'P', (0, 0, 255))");
