"""Create Japanese lesson explanations from the shipped, public API specifications.

Pass an English-to-Japanese Argos model directory with CTranslate2 and
SentencePiece installed. The model runs locally and is not part of the site.
The source specifications stay available to the example parser.
"""

import argparse
import json
import re
from pathlib import Path

import ctranslate2
import sentencepiece

DIST = Path(__file__).resolve().parents[1] / "dist"
JAPANESE = re.compile(r"[ぁ-んァ-ヶ一-龠]")
HEADING = re.compile(r"(?:^|\n)([A-Z][A-Za-z /-]{1,40})\n-{3,}(?=\n|$)")
FIELD = re.compile(r"^([\w*][\w.* ,/\-]*?)\s*:\s*(\S.*)$")
CODE = re.compile(r"^(?:>>>|\.\.\. |In \[|from [\w.]+ import |import [\w.]+)")

DIRECT = {
    "Input array.": "計算する元の配列です。",
    "Input arrays.": "計算する元の配列を渡します。",
    "Array to be sorted.": "並べ替えたい配列を渡します。",
    "Array to be reshaped.": "形を変更する元の配列を渡します。",
    "Shape of the new array.": "新しい配列の、軸ごとの要素数を指定します。",
    "New shape.": "処理後の軸ごとの長さを指定します。",
    "See Also": "",
    "bool": "真偽値（True または False）",
    "int": "整数",
    "float": "浮動小数点数（小数を扱える型）",
    "str": "文字列",
    "string": "文字列",
    "ndarray": "NumPyの配列",
    "array": "配列",
    "array_like": "配列、リストなど配列に変換できる値",
    "list": "リスト（順番のある値の集まり）",
    "tuple": "タプル（並びを変更できない組）",
    "tuple of ints": "整数を並べたタプル（組）",
    "callable": "関数として呼び出せる値",
    "dict": "辞書（キーに対応する値を持つ入れ物）",
    "optional": "省略できる指定",
    "None": "None（値なし）",
    "scalar": "数値などの単独の値",
    "object": "Pythonの値やオブジェクト",
    "int or None": "整数、または None",
    "int or tuple of ints": "整数、または整数を並べたタプル（組）",
    "None or int or tuple of ints, optional": "None、整数、または整数のタプル（省略可）",
    "ndarray, optional": "NumPyの配列（省略可）",
    "bool, optional": "真偽値（省略可）",
    "int, optional": "整数（省略可）",
    "float, optional": "浮動小数点数（省略可）",
}
EASY_WORDS = {
    "配列放送": "配列のブロードキャスト",
    "放送可能": "形をそろえて計算可能",
    "放送され": "形をそろえて計算され",
    "放送ルール": "形をそろえて計算する規則",
    "を放送": "に合わせて形をそろえ",
    "フラットされた配列": "1列に並べた配列",
    "フラットテンド配列": "1列に並べた配列",
    "フローティングポイント": "浮動小数点数",
    "ユニークな値": "重複を除いた値",
    "ユニークな要素": "重複を除いた要素",
    "フォールス": "False",
    "そうしないと偽りします": "条件を満たさなければ False を返します",
    "型をキャスト": "型を変換",
    "アウト配列": "結果を書き込む配列",
    "NNs": "NaN",
    "NaNs": "NaN",
    "軸線": "軸",
    "アレイ": "配列",
    "アラインメント": "配置",
    "ブール値": "真偽値",
    "スカラ": "スカラー",
    "バイナリー": "バイナリ",
    "イテレーター": "イテレータ",
    "エレメント": "要素",
    "変数の名前.": "変数の名前。",
    "レイズ。": "例外が発生します。",
    "オプション": "省略できる指定",
    "元の配列のコピーを返します": "元の配列と同じ内容の、別の配列を返します",
}


SEARCH_OVERRIDES = {
    "builtins.anext": "非同期の取り出し口から次の一件を求める値を返します。await すると、実際の次の値が届くまで待ちます。",
    "builtins.aiter": "async for で順番に使う、非同期の取り出し口を用意します。",
    "builtins.bytes.decode": "バイト列を、書いたときの文字コードに合わせて読み取り、文字列に戻します。",
    "builtins.str.encode": "文字列を UTF-8 などの文字コードに従ってバイト列へ変えます。河口を UTF-8 にすると6バイトになります。",
    "builtins.open": "ファイルを開く関数です。r は読み取り、w は中身を消して書き込み、a は末尾へ追記します。encoding に UTF-8 などの文字コードを指定できます。",
    "builtins.FileNotFoundError": "読むモードで指定したファイルやフォルダーが見つからないときに出るエラーです。場所や名前を確かめます。",
    "builtins.AttributeError": "ドットの左の値は見つかったものの、右に書いた属性が見つからないというエラーです。保存した名前とつづりを照らし合わせます。",
    "builtins.hasattr": "hasattr(対象, 名前の文字列) は、属性の名前を読めれば True、AttributeError なら False を返します。",
    "builtins.isinstance": "指定された型、またはその子の型から作った値かを確かめます。継承した型の値も True です。",
    "builtins.super": "子のメソッドの中から、同じ値に対して親など次に探すクラスの処理を呼ぶために使います。初期化は super().__init__(値) のように書きます。",
    "builtins.property": "@property を付けた処理は、layer.center のように属性を読む書き方で実行され、計算した値を返します。",
    "builtins.len": "文字列の文字数やリストの要素数を返します。書式の len(obj, /) は調べる対象を名前なしの位置引数で渡す決まりを表します。",
    "builtins.help": "関数などの説明を表示します。関数の本体の最初に書いた docstring（説明の文字列）を読みます。",
    "builtins.iter": "リストなどの内容を順に読む取り出し口（イテレーター）を作ります。使った取り出し口は途中まで読んだ位置を覚えます。",
    "builtins.next": "取り出し口から次の値を一件返します。残りがなければ StopIteration が出ます。次が無い時だけ返す値を、第2引数で指定できます。",
    "builtins.dict.get": "辞書のキーを調べ、無い場合は指定した既定値を返します。辞書を変更しません。",
    "builtins.dict.items": "辞書のキーと値を登録順に組で取り出すためのメソッドです。",
    "builtins.set": "順番を持たず、等しい値を重複して入れない集合を作ります。",
    "copy.copy": "外側を浅くコピーします。入れ子のリストでは内側の行を共有します。",
    "copy.deepcopy": "入れ子の行まで複製する深いコピーです。元を残してデータを試しに変更できます。",
    "builtins.str.strip": "文字列の両端にある空白、タブ、改行を取り除きます。真ん中にある空白は残ります。",
    "builtins.str.join": "文字列をつなぐメソッドです。リストに並んだ値の間へ指定の区切りを挟み、フォルダー名などを作ります。",
    "builtins.str.startswith": "ファイル名などが指定の文字列で始まるか調べます。始まりが一致すれば真になります。",
    "builtins.str.format": "波括弧で差し込む場所を示し、桁数・幅・0埋めなどの書式で表示用の文字列を組み立てます。",
    "builtins.range": "終わりの値を含まない整数の並びです。for で使う回数、開始、終点、間隔を指定できます。負の間隔では逆向きに進みます。",
    "builtins.enumerate": "観測などの並びから番号と値を一組ずつ受け取ります。番号は0から始まり、start で変更できます。",
    "builtins.zip": "二つ以上の並びから同じ位置の値を組にします。通常は最も短い並びで停止します。時刻と観測値の対応に使えます。",
    "builtins.bool": "数の0や空の文字列・リスト・辞書を偽（False）として扱い、条件分岐で使う真偽を確かめます。文字列の「0」は真です。",
    "builtins.print": "値を出力欄に表示する関数です。複数の値の区切り文字は sep、改行などの行末は end で指定できます。",
    "builtins.NameError": "使った名前がまだ作られていない、または綴りや大文字と小文字が違うときのエラーです。",
    "builtins.SyntaxError": "コロンや閉じ括弧の付け忘れなど、コードを実行する前に書き方の規則に合わない箇所が見つかったときのエラーです。",
    "builtins.IndentationError": "ブロックに必要な字下げがない、または半角スペースによる字下げの深さが合わないときのエラーです。",
    "builtins.TypeError": "文字列と整数をプラスでつなぐなど、値の型に合わない操作をしたときのエラーです。",
    "builtins.IndexError": "リストなどから添字で取り出すとき、その位置が範囲外であることを示すエラーです。",
    "builtins.KeyError": "辞書を角括弧で読んだとき、指定したキーが登録されていないことを示すエラーです。",
    "builtins.ValueError": "int に小数点を含む文字列を渡すなど、操作に使えない中身の値を渡したときのエラーです。",
}


def plain(line):
    line = re.sub(r":(?:[\w]+:)*[\w]+:`([^<`]+?)(?:\s*<[^>]+>)?`", r"\1", line)
    line = re.sub(r"`([^`<>]+?)\s*<[^>]+>`_", r"\1", line)
    line = re.sub(r"\[[0-9, ]+\]_", "", line)
    line = line.replace("`", "").replace("\\", "").replace("~numpy.", "numpy.")
    return re.sub(r"\s+", " ", line).strip(" \n")


def paragraphs(text):
    clean = []
    for paragraph in re.split(r"\n\s*\n", text.strip()):
        lines = paragraph.splitlines()
        if not lines or any(CODE.match(line.lstrip()) for line in lines):
            continue
        if lines[0].lstrip().startswith((".. ", ":See", "See Also", "References")):
            continue
        retained = [line for line in lines if not line.lstrip().startswith((".. ", "http://", "https://"))]
        part = plain(" ".join(retained))
        if not part or re.fullmatch(r"[\s\d=*_#.-]+", part):
            continue
        if re.fullmatch(r"[\w.]+\(.*\)(\s*->.*)?", part):
            continue
        sentences = re.split(r"(?<=[.!?。])\s+(?=[A-Z\u3040-\u9fff])", part)
        clean.extend(sentence for sentence in sentences if sentence.strip())
    return clean


def parse_fields(text, mode):
    rows = []
    key = ""
    type_name = ""
    body = []

    def finish():
        if key or type_name or body:
            rows.append([key, type_name, paragraphs("\n".join(body))[:4]])

    for line in text.strip("\n").splitlines():
        field = FIELD.match(line)
        if field:
            finish()
            key, type_name = field.groups()
            body = []
        elif line and not line[0].isspace() and mode in ("returns", "errors") and re.fullmatch(r"[\w., /\-()]+", line):
            finish()
            key, type_name, body = line, "", []
        else:
            body.append(line)
    finish()
    return rows


def parse_document(source):
    sections = {}
    headings = list(HEADING.finditer(source))
    if not headings:
        return paragraphs(source)[:3], [], [], [], []
    intro = paragraphs(source[:headings[0].start()])[:3]
    for index, heading in enumerate(headings):
        end = headings[index + 1].start() if index + 1 < len(headings) else len(source)
        sections.setdefault(heading[1], []).append(source[heading.end():end])
    fields = lambda keys, mode: parse_fields(
        "\n".join(part for key in keys for part in sections.get(key, [])), mode
    )
    params = fields(("Parameters", "Other Parameters", "Keyword Arguments", "Args", "Arguments"), "params")
    returns = fields(("Returns", "Yields"), "returns")
    errors = fields(("Raises", "Warns", "Warnings"), "errors")
    context = paragraphs("\n".join(sections.get("Notes", [])))[:2]
    return intro, params, returns, errors, context


def clean_japanese(text):
    text = text.replace("。.", "。").replace(" .", "。").replace(" ,", "、")
    for old, new in EASY_WORDS.items():
        text = text.replace(old, new)
    text = re.sub(r"スカラー+", "スカラー", text)
    return text.strip()


def chunks(text):
    # Minimize loss from very long sentences without dropping conditions or constants.
    if len(text) <= 380:
        return [text]
    parts = re.split(r"(?<=[,;])\s+", text)
    if len(parts) == 1:
        parts = text.split()
        return [" ".join(parts[index:index + 55]) for index in range(0, len(parts), 55)]
    groups = [parts[0]]
    for part in parts[1:]:
        if len(groups[-1]) + len(part) < 380:
            groups[-1] += " " + part
        else:
            groups.extend(chunks(part))
    return groups


def translate_missing(sentences, translations, model_path):
    sentences = sorted(sentences - translations.keys(), key=lambda item: (len(item), item))
    if not sentences:
        return
    processor = sentencepiece.SentencePieceProcessor(model_file=str(model_path / "sentencepiece.model"))
    translator = ctranslate2.Translator(str(model_path / "model"), device="cpu",
                                       compute_type="int8", inter_threads=1, intra_threads=2)
    tokens = processor.encode(sentences, out_type=str)
    print(f"Translating {len(sentences)} strings ({sum(map(len, tokens)):,} tokens)", flush=True)
    for offset in range(0, len(sentences), 192):
        texts = sentences[offset:offset + 192]
        outputs = translator.translate_batch(tokens[offset:offset + 192],
                                             beam_size=1, max_batch_size=1024, batch_type="tokens",
                                             max_decoding_length=190, repetition_penalty=1.12)
        for original, result in zip(texts, outputs):
            translations[original] = clean_japanese(processor.decode(result.hypotheses[0]))
        if (offset // 192) % 12 == 0:
            print(f"Processed {min(offset + 192, len(sentences))}/{len(sentences)}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    parser.add_argument("--cache", type=Path, help="Temporary translation cache.")
    args = parser.parse_args()
    shard_dir = DIST / "dictionary-docs"
    paths = sorted(shard_dir.glob("[0-9]*.json"))
    records = {path: json.loads(path.read_text()) for path in paths}
    sentences = set()

    def visit(values):
        for text in values:
            if not text or JAPANESE.search(text) or text in DIRECT:
                continue
            sentences.update(chunks(text))

    def convert(text):
        if not text or JAPANESE.search(text):
            return text
        if text in DIRECT:
            return DIRECT[text]
        result = clean_japanese(" ".join(translations.get(part, "") for part in chunks(text)))
        return result if JAPANESE.search(result) else ""

    def rows_to_ja(rows):
        return [[name, convert(kind), " ".join(filter(None, map(convert, lines)))]
                for name, kind, lines in rows]

    plans = {}
    for rows in records.values():
        for name, (_, source, *_) in rows.items():
            if not source:
                continue
            intro, params, returns, errors, notes = parse_document(source)
            plans[name] = (intro, params, returns, errors, notes)
            visit(intro + notes)
            for _, kind, lines in params + returns + errors:
                visit([kind, *lines])

    translations = json.loads(args.cache.read_text()) if args.cache and args.cache.exists() else {}
    translate_missing(sentences, translations, args.model)
    if args.cache:
        args.cache.write_text(json.dumps(translations, ensure_ascii=False))
    count = 0
    search = {}
    for path, rows in records.items():
        for name, entry in rows.items():
            if name not in plans:
                continue
            intro, params, returns, errors, notes = plans[name]
            fields = [list(filter(None, map(convert, intro))), rows_to_ja(params), rows_to_ja(returns),
                      rows_to_ja(errors), list(filter(None, map(convert, notes)))]
            if any(fields):
                # Keep fixed positions for language, provenance and Japanese fields.
                rows[name] = (entry[:4] + [None] * 4)[:4] + [fields]
                if fields[0]:
                    search[name] = fields[0][0]
                count += 1
        path.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n")
    search.update(SEARCH_OVERRIDES)
    (DIST / "dictionary-ja-search.json").write_text(json.dumps(search, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"Japanese explanations: {count} API entries", flush=True)


if __name__ == "__main__":
    main()
