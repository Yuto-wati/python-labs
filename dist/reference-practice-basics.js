const referencePracticeBasics = {
  0: {
    task: "numpy、matplotlib、imageio、Pillow と、未導入の例として用意した python-lab-exercise-missing を順に調べます。見つかった名前とバージョンを辞書 versions に、見つからなかった名前をリスト missing に入れてください。最後に、Pythonのバージョンの最初の数字が3かどうか、取得できた名前の一覧、未導入の名前の一覧、取得件数をこの順に表示します。",
    hint: "パッケージ名を version(package) に渡すとバージョンの文字列が返ります。見つからなければ PackageNotFoundError が起きるので、except の内側で missing に名前を追加します。取得できた名前は list(versions)、件数は len(versions) で取り出せます。",
    starter: `import sys
from importlib.metadata import PackageNotFoundError, version

packages = ("numpy", "matplotlib", "imageio", "Pillow", "python-lab-exercise-missing")
versions = {}
missing = []

# パッケージを1件ずつ調べ、成功と未導入を記録する
# Python 3 か、取得した名前、未導入の名前、取得件数を表示する`,
    solution: `import sys
from importlib.metadata import PackageNotFoundError, version

packages = ("numpy", "matplotlib", "imageio", "Pillow", "python-lab-exercise-missing")
versions = {}
missing = []
for package in packages:
    try:
        versions[package] = version(package)
    except PackageNotFoundError:
        missing.append(package)

print("Python 3:", sys.version_info.major == 3)
print("取得:", list(versions))
print("未導入:", missing)
print("取得件数:", len(versions))`,
    expected: `Python 3: True
取得: ['numpy', 'matplotlib', 'imageio', 'Pillow']
未導入: ['python-lab-exercise-missing']
取得件数: 4`
  },
  1: {
    task: "教材が作業フォルダに置いた RUNINFO を確認し、変数 U の x=12 の断面用に出力先を作ります。RUNINFO がファイルとして存在しなければ FileNotFoundError を出してください。存在するときは analysis/U/cross_x_12 を作り、その中の summary.txt に「U x=12」を書いて読み直します。RUNINFO があるか、作業フォルダから見た出力先、読み直した要約を表示してください。",
    hint: "Path.cwd() を起点に / で名前をつなぎます。親フォルダごと作るには mkdir(parents=True, exist_ok=True) を使います。作業フォルダを基準にしたパスは output.relative_to(case).as_posix() で表示用の文字列にできます。",
    starter: `from pathlib import Path

case = Path.cwd()
variable = "U"
x_index = 12

# case の中の RUNINFO がファイルか調べる
# 変数と位置から出力先を組み立てて作る
# summary.txt に書いて読み直し、確認結果を3行で表示する`,
    solution: `from pathlib import Path

case = Path.cwd()
variable = "U"
x_index = 12
runinfo = case / "RUNINFO"
if not runinfo.is_file():
    raise FileNotFoundError(runinfo)

output = case / "analysis" / variable / f"cross_x_{x_index}"
output.mkdir(parents=True, exist_ok=True)
summary = output / "summary.txt"
summary.write_text(f"{variable} x={x_index}", encoding="utf-8")

print("設定ファイル:", runinfo.is_file())
print("出力先:", output.relative_to(case).as_posix())
print("要約:", summary.read_text(encoding="utf-8"))`,
    expected: `設定ファイル: True
出力先: analysis/U/cross_x_12
要約: U x=12`
  },
  2: {
    task: "水深の記録 ['18', '欠測', '24'] を左から読み、整数に変換できた値を depths に集めます。変換できない値は、元の文字列と、そのとき sys.exception() で取得した例外の型名を組にして errors に集めてください。最後に入力件数、変換できた整数、変換エラーの組、処理中の例外が残っているかを表示します。",
    hint: "try の中で int(raw) の結果を depths に追加します。except ValueError の内側では sys.exception() がその例外を返すので、type(sys.exception()).__name__ で型名を読めます。繰り返しが終わった後に sys.exception() is not None で確認します。",
    starter: `import sys

raw_depths = ["18", "欠測", "24"]
depths = []
errors = []

# 一つずつ整数に変換し、成功した値を depths に追加する
# ValueError が起きたら、元の文字列と例外の型名を組にして errors に追加する
# 入力件数、整数、エラー、処理中の例外の有無を表示する`,
    solution: `import sys

raw_depths = ["18", "欠測", "24"]
depths = []
errors = []
for raw in raw_depths:
    try:
        depths.append(int(raw))
    except ValueError:
        kind = type(sys.exception()).__name__
        errors.append((raw, kind))

print("入力件数:", len(raw_depths))
print("水深:", depths)
print("変換エラー:", errors)
print("処理中の例外あり:", sys.exception() is not None)`,
    expected: `入力件数: 3
水深: [18, 24]
変換エラー: [('欠測', 'ValueError')]
処理中の例外あり: False`
  },
  3: {
    task: "河口の水深 4.5 と、湾口の欠測を表す None を metadata.json に保存し、読み直します。書き込むときは UTF-8 と ensure_ascii=False を指定し、None を JSON の null として保存してください。読み直した観測から、水深が None の地点名をリストに集めます。変数名、欠測地点、元の辞書と一致したか、保存した文字列に日本語の「河口」があるかを表示します。",
    hint: "書き込み用のファイルに json.dump(settings, file, ensure_ascii=False, indent=2, allow_nan=False) を使います。json.load(file) で読み直した辞書の ['観測'] から各行を取り出し、行の ['水深'] が None なら ['地点'] を集めます。",
    starter: `import json
from pathlib import Path

path = Path("metadata.json")
settings = {
    "変数": "水深",
    "観測": [{"地点": "河口", "水深": 4.5}, {"地点": "湾口", "水深": None}],
}

# settings を日本語が読める JSON として保存する
# JSON を読み直し、水深が欠測の地点名を集める
# 変数名、欠測地点、往復の一致、日本語が読めるかを表示する`,
    solution: `import json
from pathlib import Path

path = Path("metadata.json")
settings = {
    "変数": "水深",
    "観測": [{"地点": "河口", "水深": 4.5}, {"地点": "湾口", "水深": None}],
}
with path.open("w", encoding="utf-8") as file:
    json.dump(settings, file, ensure_ascii=False, indent=2, allow_nan=False)
with path.open(encoding="utf-8") as file:
    loaded = json.load(file)

missing_places = []
for record in loaded["観測"]:
    if record["水深"] is None:
        missing_places.append(record["地点"])
print("変数:", loaded["変数"])
print("欠測地点:", missing_places)
print("往復一致:", loaded == settings)
print("日本語のまま:", "河口" in path.read_text(encoding="utf-8"))`,
    expected: `変数: 水深
欠測地点: ['湾口']
往復一致: True
日本語のまま: True`
  }
};
