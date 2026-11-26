const frAnalysisStandardPractices = Object.create(null);

function addFrStandardPractice(name, {kind = "function", purpose, goal, inputs, result, task, hint,
  example, starter, solution, output, expected}) {
  frAnalysisStandardPractices[name] = {kind, purpose, goal, inputs, result, task, hint,
    example, starter, solution, output, expected, expectedOutput: expected};
}

const frResourcesExample = `from importlib.resources import files
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from unittest.mock import patch

package_name = 'lesson_plume_config'
with TemporaryDirectory() as folder:
    package = Path(folder) / package_name
    package.mkdir()
    (package / '__init__.py').touch()
    (package / 'fr_defaults.toml').write_text('fr_dir = "data/Fr"', encoding='utf-8')
    (package / 'local_defaults.toml').write_text('fr_dir = "runs/Fr"', encoding='utf-8')

    with patch.object(sys, 'path', [folder, *sys.path]):
        try:
            resources = ...
            source = resources.joinpath(filename)
            print(source.read_text(encoding='utf-8'))
        finally:
            sys.modules.pop(package_name, None)`;

addFrStandardPractice("importlib.resources.files", {
  purpose: "インポートできるパッケージに同梱された設定などのファイルを、パッケージ名から探します。",
  goal: "パッケージの中で設定ファイルを探す起点を得る",
  inputs: [["anchor", "パッケージ名の文字列、または読み込み済みのモジュールを渡します。Fr の解析では 'plume' を渡します。"]],
  result: "パッケージ内をたどれる値を返します。.joinpath('fr_defaults.toml') で設定への参照を作り、その後 .open('rb') などで読み取れます。",
  task: "補助コードのパッケージ名を files() に渡し、返った値を resources に入れてください。補助コードが、そのパッケージ内の local_defaults.toml の内容を出力します。",
  hint: "プログラムに渡すのは設定ファイル名ではなく、package_name に入ったパッケージ名です。ファイル名を指定するのは、その次の joinpath の行です。",
  example: "filename = 'fr_defaults.toml'\n\n" + frResourcesExample.replace("resources = ...", "resources = files(package_name)"),
  starter: "filename = 'local_defaults.toml'\n\n" + frResourcesExample,
  solution: "filename = 'local_defaults.toml'\n\n" + frResourcesExample.replace("resources = ...", "resources = files(package_name)"),
  output: 'fr_dir = "data/Fr"', expected: 'fr_dir = "runs/Fr"'
});

const frTomlPractice = `from pathlib import Path
from tempfile import TemporaryDirectory
import tomllib

with TemporaryDirectory() as folder:
    path = Path(folder) / 'fr_defaults.toml'
    path.write_text(setting, encoding='utf-8')
    with path.open('rb') as config:
        values = ...
    print(values['fr_dir'])`;

addFrStandardPractice("tomllib.load", {
  purpose: "バイトで読み取るように開いた TOML の設定ファイルを、Python の辞書に変えます。",
  goal: "TOML に書かれた Fr の場所を、設定値として読み取る",
  inputs: [["fp", "open('rb') で開いたファイルなど、バイト列を読み出せる入力元です。"]],
  result: "設定名をキーにした辞書です。例えば設定の fr_dir = \"data/Fr\" は、キー 'fr_dir' の文字列 'data/Fr' になります。",
  task: "設定ファイルを開いた config を tomllib.load() に渡し、得た辞書を values に入れてください。補助コードは fr_dir の値を表示します。",
  hint: "開いたファイルを tomllib.load(config) の形で渡します。'rb' はファイルの内容をバイト列として読む指定です。",
  example: "setting = 'fr_dir = \"data/Fr\"'\n\n" + frTomlPractice.replace("values = ...", "values = tomllib.load(config)"),
  starter: "setting = 'fr_dir = \"runs/Fr\"'\n\n" + frTomlPractice,
  solution: "setting = 'fr_dir = \"runs/Fr\"'\n\n" + frTomlPractice.replace("values = ...", "values = tomllib.load(config)"),
  output: "data/Fr", expected: "runs/Fr"
});

const frEnvironmentPractice = `import os
from unittest.mock import patch

with patch.dict(os.environ, settings, clear=True):
    configured = ...
    missing = os.environ.get('PLUME_KINACO_PYTHON_DIR')
    print(configured)
    print(missing)`;

addFrStandardPractice("os.environ.get", {
  kind: "method",
  purpose: "環境変数の名前から設定された文字列を調べ、名前がなければ既定値を返します。",
  goal: "解析環境で指定されたフォルダの場所を読む",
  inputs: [["key", "環境変数の名前です。Fr の場所を調べる場合は 'PLUME_FR_DIR' を使います。"],
    ["default", "名前が設定されていないときに返す値です。省略すると None になります。"]],
  result: "環境変数があればその文字列を返します。例えば PLUME_FR_DIR が runs/Fr なら 'runs/Fr' が返ります。",
  task: "練習用の環境変数 PLUME_FR_DIR を os.environ.get() で読み、configured に入れてください。設定した場所と未設定の環境変数の値が順に表示されます。",
  hint: "名前を引用符で囲みます。補助コード内では、settings に書いた項目だけが一時的に環境変数に入ります。",
  example: "settings = {'PLUME_FR_DIR': 'data/Fr'}\n\n" + frEnvironmentPractice.replace("configured = ...", "configured = os.environ.get('PLUME_FR_DIR')"),
  starter: "settings = {'PLUME_FR_DIR': 'runs/Fr'}\n\n" + frEnvironmentPractice,
  solution: "settings = {'PLUME_FR_DIR': 'runs/Fr'}\n\n" + frEnvironmentPractice.replace("configured = ...", "configured = os.environ.get('PLUME_FR_DIR')"),
  output: "data/Fr\nNone", expected: "runs/Fr\nNone"
});

const frStampPattern = String.raw`r'\.(\d+)\.npy$'`;
const frSearchPractice = filename => "import re\n\nfilename = " + filename + "\npattern = " + frStampPattern + "\n";

addFrStandardPractice("re.search", {
  purpose: "文字列のどこかに指定した正規表現と合う部分があるか探します。",
  goal: "測定結果のファイル名の末尾から時刻に当たる部分を見つける",
  inputs: [["pattern", "探す形です。\\. は実際のピリオド、\\d+ は1文字以上の数字、$ は末尾を表します。"],
    ["string", "探す先の文字列です。解析では filename.name に入ったファイル名を渡します。"]],
  result: "最初に見つかった部分の Match を返します。該当箇所がなければ None です。",
  task: "2つのファイル名を pattern で検索してください。どちらも re.search() を呼び、戻り値のうち見つかった部分の文字列か None を表示します。",
  hint: "re.search(pattern, filename) の順で渡します。見つかっていれば matched.group(0) で、パターン全体に合った文字列を読めます。",
  example: frSearchPractice("'dS_dz.024.npy'") + "matched = re.search(pattern, filename)\nprint(matched.group(0) if matched is not None else None)\nprint(re.search(pattern, 'dS_dz.note.npy'))",
  starter: frSearchPractice("'F_z_x_73.064.npy'") + "missing = 'F_z_x_73.064.png'\nmatched = ...\nprint(matched.group(0) if matched is not None else None)\nprint(...)",
  solution: frSearchPractice("'F_z_x_73.064.npy'") + "missing = 'F_z_x_73.064.png'\nmatched = re.search(pattern, filename)\nprint(matched.group(0) if matched is not None else None)\nprint(re.search(pattern, missing))",
  output: ".024.npy\nNone", expected: ".064.npy\nNone"
});

addFrStandardPractice("re.Match.group", {
  kind: "method",
  purpose: "正規表現で見つかった部分から、パターンの丸括弧に対応する文字列などを取り出します。",
  goal: "一致したファイル名のうち時刻の数字だけを読む",
  inputs: [["group", "0 はパターン全体に合った部分、1 はパターンの最初の丸括弧に合った部分を指します。"]],
  result: "例えば 'dS_dz.024.npy' を検索した結果の .group(1) は '024' です。int('024') と書くと整数24になります。",
  task: "用意された matched から、パターンの最初の丸括弧に合った文字列を stamp に入れてください。補助コードが文字列と整数に直した時刻を順に表示します。",
  hint: "matched の .group() を呼びます。丸括弧の位置を数えるときは1から始めます。",
  example: frSearchPractice("'dS_dz.024.npy'") + "matched = re.search(pattern, filename)\nstamp = matched.group(1)\nprint(stamp, int(stamp))",
  starter: frSearchPractice("'F_z_x_73.064.npy'") + "matched = re.search(pattern, filename)\nstamp = ...\nprint(stamp, int(stamp))",
  solution: frSearchPractice("'F_z_x_73.064.npy'") + "matched = re.search(pattern, filename)\nstamp = matched.group(1)\nprint(stamp, int(stamp))",
  output: "024 24", expected: "064 64"
});

const frFullmatchPractice = String.raw`import re

pattern = r'[0-9][0-9_]*'

for stamp in stamps:
    matched = ...
    print(stamp, matched is not None)`;

addFrStandardPractice("re.fullmatch", {
  purpose: "指定した正規表現に文字列の最初から最後までが合うか調べます。",
  goal: "解析データの時刻ラベルに、定めた書き方を使っているか確認する",
  inputs: [["pattern", "一致条件です。[0-9] は数字を1文字、[0-9_]* は数字とアンダースコアを0文字以上表します。"],
    ["string", "検査する時刻ラベルです。例えば '000_02' は解析コードで許される形です。"]],
  result: "文字列すべてが条件に合えば Match が得られ、合わなければ None です。",
  task: "時刻ラベルを1件ずつ、パターンに全体が合うか調べてください。数字で始まり、その後は数字とアンダースコアだけのラベルが True です。",
  hint: "re.fullmatch(pattern, stamp) と書きます。たとえば '06_02' は一致し、'06_02x' は末尾まで一致しません。",
  example: "stamps = ['024', '024_1', 'T024']\n\n" + frFullmatchPractice.replace("matched = ...", "matched = re.fullmatch(pattern, stamp)"),
  starter: "stamps = ['06_02', '_06', '06_02x']\n\n" + frFullmatchPractice,
  solution: "stamps = ['06_02', '_06', '06_02x']\n\n" + frFullmatchPractice.replace("matched = ...", "matched = re.fullmatch(pattern, stamp)"),
  output: "024 True\n024_1 True\nT024 False", expected: "06_02 True\n_06 False\n06_02x False"
});

function frProdPractice(shape, itemsize, calculation) {
  return "from math import prod\n\nshape = " + shape + "\nitemsize = " + itemsize + "\ncount = " + calculation +
    "\nprint(count, count * itemsize)";
}

addFrStandardPractice("math.prod", {
  purpose: "並びの中にある数を全部掛け合わせます。",
  goal: "配列の各軸の長さを掛けて、値の総数を求める",
  inputs: [["iterable", "掛け算に使う数の並びです。shape が (2, 3, 5) なら2、3、5を順に掛けます。"],
    ["start", "最初に掛ける数です。省略すると1なので、空の並びに対しては1が返ります。"]],
  result: "入力の積です。ファイルの大きさを調べるときは、さらに各値が占めるバイト数を掛けます。",
  task: "軸の長さ (2, 3, 5) をまとめて prod() に渡し、値の総数を count に入れてください。補助コードは値の総数と、1個4バイトとして計算したバイト数を表示します。",
  hint: "タプル shape をそのまま prod() の括弧に入れます。ファイルのバイト数を求める掛け算は次の行にあります。",
  example: frProdPractice("(2, 3, 4)", 2, "prod(shape)"), starter: frProdPractice("(2, 3, 5)", 4, "..."),
  solution: frProdPractice("(2, 3, 5)", 4, "prod(shape)"), output: "24 48", expected: "30 120"
});

const frWarningsPractice = `import warnings

with warnings.catch_warnings(record=True) as recorded:
    warnings.simplefilter('always')
    ...  # ここで警告を出す
    print('比較を続けます')

print(recorded[0].category.__name__)
print(recorded[0].message)`;

addFrStandardPractice("warnings.warn", {
  purpose: "計算時の注意点を警告として伝えます。通常は警告の後に処理を続けます。",
  goal: "複数ケースの地形条件を比べるときに、条件の違いを警告する",
  inputs: [["message", "利用者に伝えたい文です。ケース名と違いを書けます。"],
    ["category", "警告の種類です。文字列を渡し、種類を省略すると UserWarning になります。"]],
  result: "警告を出します。例題では警告と種類を確認できるように、warning の記録に入れています。",
  task: "補助コードの警告文 message を warnings.warn() に渡してください。比較が続いたこと、警告の種類、警告文が順に表示されます。",
  hint: "with の字下げを保ったまま warnings.warn(message) を実行します。補助コードが警告を一時的に記録して表示します。",
  example: "message = 'Fr02: Fr01 と地形マスクが異なります。'\n\n" + frWarningsPractice.replace("...  # ここで警告を出す", "warnings.warn(message)"),
  starter: "message = 'Fr03: Fr01 と地形マスクが異なります。'\n\n" + frWarningsPractice,
  solution: "message = 'Fr03: Fr01 と地形マスクが異なります。'\n\n" + frWarningsPractice.replace("...  # ここで警告を出す", "warnings.warn(message)"),
  output: "比較を続けます\nUserWarning\nFr02: Fr01 と地形マスクが異なります。",
  expected: "比較を続けます\nUserWarning\nFr03: Fr01 と地形マスクが異なります。"
});

const frInsertPractice = `search_paths = ['shared/src', 'tools/src']
...
print(search_paths)`;

addFrStandardPractice("builtins.list.insert", {
  kind: "method",
  purpose: "リストの指定した位置の手前に、値を1個入れます。",
  goal: "追加の検索場所をリストの先頭に置く",
  inputs: [["index", "入れる場所の番号です。先頭は0です。"], ["object", "その位置に入れたい値です。例では検索場所の文字列を渡します。"]],
  result: "リスト自体に値が加わり、戻り値は None です。解析では sys.path.insert(0, ...) で新しい検索場所を先頭に置きます。",
  task: "補助コードの search_paths の先頭に、今回先に探したい場所 source_dir を追加してください。表示して順番を確認します。",
  hint: "0 を最初の引数に、source_dir を次の引数に使います。補助コードの search_paths は練習用のリストです。",
  example: "source_dir = 'local/analysis/src'\n" + frInsertPractice.replace("...", "search_paths.insert(0, source_dir)"),
  starter: "source_dir = 'experiments/Fr/analysis/src'\n" + frInsertPractice,
  solution: "source_dir = 'experiments/Fr/analysis/src'\n" + frInsertPractice.replace("...", "search_paths.insert(0, source_dir)"),
  output: "['local/analysis/src', 'shared/src', 'tools/src']",
  expected: "['experiments/Fr/analysis/src', 'shared/src', 'tools/src']"
});

const frSafeLabelPractice = `safe_label = ...
print(f'coordinates.{safe_label}.npz')`;

addFrStandardPractice("builtins.str.replace", {
  kind: "method",
  purpose: "文字列の指定した一部分を別の文字列に置き換えます。",
  goal: "ケース名の空白をアンダースコアに置き換えて保存名を作る",
  inputs: [["old", "探す文字列です。ケース名の空白なら ' ' を渡します。"],
    ["new", "置き換え先の文字列です。ここでは '_' です。"],
    ["count", "置き換える回数の上限です。省略すると一致した箇所をすべて置き換えます。"]],
  result: "置き換えた新しい文字列を返します。例えば 'Fr 2 low' から 'Fr_2_low' が得られます。",
  task: "ケース名 label の各空白をアンダースコアに置き換え、結果を safe_label に入れてください。補助コードが座標データのファイル名を表示します。",
  hint: "label.replace() に空白の文字とアンダースコアの文字をこの順に渡します。",
  example: "label = 'Fr 1 high'\n" + frSafeLabelPractice.replace("...", "label.replace(' ', '_')"),
  starter: "label = 'Fr 2 low'\n" + frSafeLabelPractice,
  solution: "label = 'Fr 2 low'\n" + frSafeLabelPractice.replace("...", "label.replace(' ', '_')"),
  output: "coordinates.Fr_1_high.npz", expected: "coordinates.Fr_2_low.npz"
});

const frMetadataPractice = `metadata = {'case': case, 'view': 'cross'}
...
print(metadata)`;

addFrStandardPractice("builtins.dict.update", {
  kind: "method",
  purpose: "別の辞書にある項目を取り込み、同じキーの値は入れ替えます。",
  goal: "解析結果の基本情報に、追加の設定を反映する",
  inputs: [["other", "取り込みたいキーと値を持つ辞書です。解析コードでは追加の情報が入った extra を渡します。"]],
  result: "呼び出し前からあった辞書が更新されます。例えば extra が持つ同名の 'view' が採用され、新しい 'step' が追加されます。戻り値は None です。",
  task: "metadata に、別の辞書 extra が持つ設定を取り込んでください。case はそのまま使い、view を新しい値に置き換え、step を追加します。",
  hint: "metadata.update(extra) を使います。更新後の辞書は引き続き metadata という名前で使います。",
  example: "case = 'Fr 1'\nextra = {'view': 'surface', 'step': 24}\n" + frMetadataPractice.replace("...", "metadata.update(extra)"),
  starter: "case = 'Fr 2'\nextra = {'view': 'mouth', 'step': 64}\n" + frMetadataPractice,
  solution: "case = 'Fr 2'\nextra = {'view': 'mouth', 'step': 64}\n" + frMetadataPractice.replace("...", "metadata.update(extra)"),
  output: "{'case': 'Fr 1', 'view': 'surface', 'step': 24}",
  expected: "{'case': 'Fr 2', 'view': 'mouth', 'step': 64}"
});
