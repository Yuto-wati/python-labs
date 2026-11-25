const frConfigFixture = `from pathlib import Path
import json
import tomllib

case_names = tuple(str(number) for number in range(1, 9))

def make_series(path, number):
    case = path / str(number)
    case.mkdir(parents=True, exist_ok=True)
    (case / "RUNINFO").touch()
    return path

def has_case(series_dir):
    return any((series_dir / name / "RUNINFO").is_file() for name in case_names)

root = Path("fr-demo").resolve()
manual = make_series(root / "manual" / "Fr", 4)
environment = make_series(root / "env" / "Fr", 2)
nearby = make_series(root / "nearby" / "Fr", 3)
shared = make_series(root / "shared" / "Fr", 1)
outside = root / "outside" / "notebooks"
inside = nearby / "3" / "notebooks"
outside.mkdir(parents=True, exist_ok=True)
inside.mkdir(parents=True, exist_ok=True)
config_path = root / "fr_defaults.toml"
config_path.write_text("fr_dir = " + json.dumps(shared.as_posix(), ensure_ascii=False) + "\\n", encoding="utf-8")
`;

const frConfigDemo = `
settings = {"PLUME_FR_DIR": str(environment)}
print("明示:", resolve_fr_dir(manual, environ=settings, cwd=inside, config_path=config_path).parent.name)
print("環境:", resolve_fr_dir(environ=settings, cwd=inside, config_path=config_path).parent.name)
print("近く:", resolve_fr_dir(environ={}, cwd=inside, config_path=config_path).parent.name)
print("既定:", resolve_fr_dir(environ={}, cwd=outside, config_path=config_path).parent.name)
print("ケース:", resolve_case_dir(environ={}, cwd=inside, config_path=config_path).name)`;

kinacoLesson(kinacoFr, "fr-case-config", "Frの設定からケースを探す", "優先順位、系列フォルダ、RUNINFOの確認",
  "<code>resolve_fr_dir(fr_dir=None)</code> は、番号付きケースをまとめたFrの場所を返します。指定した場所、環境変数 <code>PLUME_FR_DIR</code>、今の作業フォルダとその親、共有TOMLの順に候補を調べます。環境変数はJupyterの外から設定を渡す仕組みです。この練習では、その値を辞書 <code>environ</code>、作業フォルダを <code>cwd</code> で渡し、4種類の候補を比べます。",
  "明示指定や環境変数で選んだ候補が無効なら、その場で <code>FileNotFoundError</code> です。作業フォルダを探すときは、今の場所から順に、名前がFrである場所そのものと、そこから見える子の <code>Fr</code> を確認します。系列として選べるのは <code>1</code>〜<code>8</code> のどれかに <code>RUNINFO</code> がある場所です。<code>resolve_case_dir(fr_dir=None, case_number=None)</code> は、その系列の下で選んだ番号にも <code>RUNINFO</code> があるかを確認します。番号を省略したときは、系列内の作業フォルダから番号を読み、それ以外では1を使います。",
  "resolve_fr_dir と resolve_case_dir を完成させます。共有TOMLは config_path、環境の設定がある場合は {'PLUME_FR_DIR': str(environment)} を渡してください。cwd=inside で明示パス manual があれば「明示: manual」、明示なしなら「環境: env」、環境も空にすると「近く: nearby」です。同じく両方なしで cwd=outside なら「既定: shared」です。cwd=inside、環境は空で番号を省くと「ケース: 3」です。番号9は ValueError、番号は範囲内でも RUNINFO がなければ FileNotFoundError にします。",
  "系列の確認は has_case が担当します。TOML は config_path.open('rb') で開き、tomllib.load(file)['fr_dir'] を読めます。cwd.relative_to(series_dir).parts を使う前に、cwd.is_relative_to(series_dir) で内側かを調べます。", {
    fixture: frConfigFixture,
    example: `settings = {"PLUME_FR_DIR": str(environment)}
for explicit in (manual, None):
    configured = explicit if explicit is not None else settings.get("PLUME_FR_DIR")
    selected = Path(configured)
    print("指定を優先:", selected.parent.name, has_case(selected))

with config_path.open("rb") as file:
    fallback = tomllib.load(file)["fr_dir"]
print("TOMLの候補:", Path(fallback).relative_to(root).as_posix(), has_case(Path(fallback)))
print("今いるケース:", inside.relative_to(nearby).parts[0])`,
    starter: `def resolve_fr_dir(fr_dir=None, *, environ, cwd, config_path):
    # パスの指定がある場合、候補を検査して返す
    # cwd と親フォルダを調べ、最後にTOMLの既定値を読む
    pass

def resolve_case_dir(fr_dir=None, case_number=None, *, environ, cwd, config_path):
    # 系列を決め、番号を選び、選んだケースのRUNINFOを確認する
    pass
`,
    solution: `def resolve_fr_dir(fr_dir=None, *, environ, cwd, config_path):
    current = Path(cwd).resolve()
    configured = fr_dir if fr_dir is not None else environ.get("PLUME_FR_DIR")
    if configured:
        selected = (current / Path(configured).expanduser()).resolve()
        if not has_case(selected):
            raise FileNotFoundError(f"番号付きケースのRUNINFOがありません: {selected}")
        return selected

    for folder in (current, *current.parents):
        if folder.name == "Fr" and has_case(folder):
            return folder
        candidate = folder / "Fr"
        if has_case(candidate):
            return candidate

    with config_path.open("rb") as file:
        selected = (current / Path(tomllib.load(file)["fr_dir"]).expanduser()).resolve()
    if has_case(selected):
        return selected
    raise FileNotFoundError(f"Frが見つかりません: {selected}")

def resolve_case_dir(fr_dir=None, case_number=None, *, environ, cwd, config_path):
    series_dir = resolve_fr_dir(fr_dir, environ=environ, cwd=cwd, config_path=config_path)
    if case_number is None:
        current = Path(cwd).resolve()
        parts = current.relative_to(series_dir).parts if current.is_relative_to(series_dir) else ()
        case_number = parts[0] if parts and parts[0] in case_names else "1"
    number = str(case_number)
    if number not in case_names:
        raise ValueError(f"ケース番号は1〜8です: {case_number}")
    case_dir = series_dir / number
    if not (case_dir / "RUNINFO").is_file():
        raise FileNotFoundError(case_dir / "RUNINFO")
    return case_dir
` + frConfigDemo,
    checks: `options = {"environ": {"PLUME_FR_DIR": str(environment)}, "cwd": inside, "config_path": config_path}
assert resolve_fr_dir(manual, **options) == manual, "明示指定が先です"
assert resolve_fr_dir(**options) == environment, "環境変数は近くのFrより先です"
options["environ"] = {}
assert resolve_fr_dir(**options) == nearby, "ケース内の親Frも探します"
options["cwd"] = nearby.parent
assert resolve_fr_dir(**options) == nearby, "現在の場所の子Frも探します"
options["cwd"] = outside
assert resolve_case_dir(**options) == shared / "1", "TOMLから系列を探し、番号を省略すると1です"
assert resolve_fr_dir("../../manual/Fr", **options) == manual, "相対パスは作業フォルダが基準です"
options["cwd"] = inside
assert resolve_case_dir(**options) == nearby / "3", "作業フォルダが系列内ならケース番号を推定します"
assert resolve_case_dir(manual, "4", **options) == manual / "4", "番号は数字の文字列でも指定できます"
for call, expected in (
    (lambda: resolve_fr_dir(root / "missing", **options), FileNotFoundError),
    (lambda: resolve_fr_dir(environ={"PLUME_FR_DIR": str(root / "missing")}, cwd=inside, config_path=config_path), FileNotFoundError),
    (lambda: resolve_case_dir(manual, 1, **options), FileNotFoundError),
    (lambda: resolve_case_dir(manual, 9, **options), ValueError),
):
    try:
        call()
    except expected:
        pass
    else:
        raise AssertionError("候補の優先と番号別のRUNINFOを確認してください")`
  });

const frSurfaceFixture = `from pathlib import Path
import re
` + kinacoPython.binary + kinacoPython.mask + `
case = Path("demo-Fr") / "1"
stamp = "0000000_001000"
shape = (2, 2, 3)
salt = np.array([
    [[21, 22, 23], [24, 25, 26]],
    [[31, 32, np.nan], [np.inf, 35, 0]],
], dtype=">f4")
topomask = np.array([
    [[1, 0, 1], [1, 1, 1]],
    [[0, 1, 1], [1, 1, 1]],
], dtype="i1")
(case / "S").mkdir(parents=True, exist_ok=True)
salt.tofile(case / "S" / f"S.{stamp}")
topomask.tofile(case / "TOPOMASK")
`;

const frSurfaceResult = `print("塩分:", surface.tolist())
print("海域:", wet.tolist())
print("有効点:", int((wet & np.isfinite(surface)).sum()))
print("海域の欠測:", int((wet & ~np.isfinite(surface)).sum()))`;

kinacoLesson(kinacoFr, "fr-surface-api", "表層塩分を読み、陸と欠測を見分ける", "read_surface_salinityの引数・戻り値と入力検査",
  "<code>read_surface_salinity(case_dir, stamp, *, shape_zyx, layer=None)</code> に、ケースの場所、時刻を表す文字列、<code>(z, y, x)</code> の格子数を渡します。実データでは <code>RUNINFO</code> の <code>dimz</code>、<code>dimy</code>、<code>dimx</code> から格子数を取ります。定義の <code>*</code> より後ろは名前を指定するため、呼び出しは <code>shape_zyx=(2, 2, 3)</code> のように書きます。例は上下2層、各層の縦に2点、横に3点です。鉛直層は下から上の順です。<code>layer</code> を省略したときは最後の層 <code>nz - 1</code> を選びます。",
  "時刻 <code>'0000000_001000'</code> はゼロを含めてファイル名の一部です。<code>re.fullmatch</code> で、全体が「先頭は0〜9、続きは0〜9か下線」の規則に合うか確かめ、<code>S/S.0000000_001000</code> を組み立てます。塩分は4バイトのビッグエンディアン浮動小数点 <code>&gt;f4</code>、TOPOMASKは1バイト整数 <code>i1</code> です。両方を同じ <code>(z, y, x)</code> でサイズ確認してから読みます。戻る組は <code>(surface, wet)</code> です。陸と海域内の欠測はどちらも塩分が <code>NaN</code> になります。陸は <code>~wet</code>、海域内の欠測は <code>wet &amp; ~np.isfinite(surface)</code> で見分けます。",
  "read_surface_salinity を完成させ、shape_zyx=(2, 2, 3) の時刻 '0000000_001000' を読みます。既定の上の層では、左上が陸、右上と左下は海域の欠測、右下の0.0は有効です。塩分と海域の2行を表示し、有効点は3、海域の欠測は2と表示してください。layer=0 では下の層を返し、規則に合わない時刻や範囲外の層は ValueError にします。",
  "map_file は shape の全要素数と dtype の1要素のバイト数から、ファイルの長さを先に照合します。既習の mask_values(raw[layer], wet) は、float64 のコピーを作り、陸と非有限値を NaN にします。", {
    fixture: frSurfaceFixture,
    example: `layer = shape[0] - 1
raw = map_file(case / "S" / f"S.{stamp}", shape, ">f4")
land_file = map_file(case / "TOPOMASK", shape, "i1")
wet = land_file[layer] != 0
surface = mask_values(raw[layer], wet)
` + frSurfaceResult,
    starter: `def read_surface_salinity(case_dir, stamp, *, shape_zyx, layer=None):
    # 時刻ラベルと格子数を確認し、鉛直層を選ぶ
    # 塩分とTOPOMASKを読み、水域マスクを作る
    # 陸と欠測をNaNにし、塩分と水域マスクを返す
    pass`,
    solution: `def read_surface_salinity(case_dir, stamp, *, shape_zyx, layer=None):
    if re.fullmatch(r"[0-9][0-9_]*", stamp) is None:
        raise ValueError(f"不正な時刻ラベルです: {stamp!r}")
    if len(shape_zyx) != 3 or any(size <= 0 for size in shape_zyx):
        raise ValueError(f"格子数は正の3要素です: {shape_zyx}")
    nz, _, _ = shape_zyx
    if layer is None:
        layer = nz - 1
    if not 0 <= layer < nz:
        raise ValueError(f"層番号は0から{nz - 1}までです: {layer}")

    case_dir = Path(case_dir)
    raw = map_file(case_dir / "S" / f"S.{stamp}", shape_zyx, ">f4")
    land_file = map_file(case_dir / "TOPOMASK", shape_zyx, "i1")
    wet = land_file[layer] != 0
    return mask_values(raw[layer], wet), wet

surface, wet = read_surface_salinity(case, stamp, shape_zyx=shape)
` + frSurfaceResult,
    checks: `plane, mask = read_surface_salinity(case, stamp, shape_zyx=shape)
assert plane.shape == mask.shape == (2, 3), "zの1層を選ぶとy×xになります"
assert plane.dtype == np.float64 and mask.dtype == np.bool_, "塩分はfloat64、水域は真偽値です"
assert mask.tolist() == [[False, True, True], [True, True, True]], "TOPOMASKの0が陸です"
assert int((mask & np.isfinite(plane)).sum()) == 3 and plane[1, 2] == 0, "有効な0も数えます"
assert np.isnan(plane[0, 0]) and int((mask & ~np.isfinite(plane)).sum()) == 2, "陸を海域の欠測に数えません"
bottom, bottom_wet = read_surface_salinity(str(case), stamp, shape_zyx=shape, layer=0)
assert bottom[0, 0] == 21 and not bottom_wet[0, 1] and np.isnan(bottom[0, 1]), "layer=0は一番下の層です"
for call, expected in (
    (lambda: read_surface_salinity(case, stamp, shape), TypeError),
    (lambda: read_surface_salinity(case, "0000000_001000.csv", shape_zyx=shape), ValueError),
    (lambda: read_surface_salinity(case, "_001000", shape_zyx=shape), ValueError),
    (lambda: read_surface_salinity(case, stamp, shape_zyx=shape, layer=2), ValueError),
    (lambda: read_surface_salinity(case, stamp, shape_zyx=(2, 2, 2)), ValueError),
    (lambda: read_surface_salinity(case, "0000000_999999", shape_zyx=shape), FileNotFoundError),
):
    try:
        call()
    except expected:
        pass
    else:
        raise AssertionError("時刻と層とファイルの仕様を検査してください")`
  });
