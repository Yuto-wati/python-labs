researchSyntaxStep({
  id:"grammar-yield", title:"yieldで断面を一つ渡し、次の呼び出しまで待つ",
  rule:"yield がある関数を呼ぶと、次にどこから処理するかを覚えるジェネレーターができます。for が値を求めるたび、次の yield まで進みます。",
  values:"見本では最初の組が (0, [2, 3])、次の組が (10, [4, 5]) です。elapsed は秒、section は小さな流速の並びです。研究コードの south_velocity も時刻と断面を同じ順の組で渡します。",
  prior:["fundamentals-generator-yield","yield がいつ値を渡すか基礎編で確かめる"],file:"plume/fr_forcing.py",lines:"L40-L59",api:[],
  task:"各行から秒と断面を一つの組として順番に渡す profiles を完成させてください。",hint:"ループの内側に yield seconds, data と書きます。",
  before:"def profiles(rows):\n    for seconds, data in rows:\n        pass\n",fragment:"        yield seconds, data",
  after:"result = list(profiles([(0, [1]), (30, [2])]))\nprint(result)",expected:"[(0, [1]), (30, [2])]",
  checks:"assert result == [(0, [1]), (30, [2])] and list(profiles([])) == []",
  demo:"def profiles(rows):\n    for seconds, section in rows:\n        yield seconds, section\nfor pair in profiles([(0, [2, 3]), (10, [4, 5])]):\n    print(pair)"
});

researchSyntaxStep({
  id:"grammar-null-writer", title:"保存しない場合も同じwithブロックを使う",
  rule:"nullcontext(None) は with に入ったとき None を渡し、抜けるときの後片付けを追加しません。",
  values:"見本では save=False なので writer に None が入ります。save=True の場合は text を書き込めるファイルが渡り、ブロックを出ると閉じます。研究の writer は保存時にはGIFへコマを送る役です。",
  prior:["api:contextlib.nullcontext","処理の範囲をそろえる"],file:"plume/fr_comparison.py",lines:"L441-L447",api:[],
  task:"save=False の場合に None が with から渡るように、manager を作ってください。",hint:"ファイルを開く形と nullcontext(None) を条件式で選びます。",
  before:"from contextlib import nullcontext\nfrom pathlib import Path\npath = Path('frames.txt')\nsave = False\n",
  fragment:"manager = path.open('w') if save else nullcontext(None)",
  after:"with manager as writer:\n    if writer is not None:\n        writer.write('frame-1')\nprint(writer is None, path.exists())",expected:"True False",
  checks:"assert writer is None and not path.exists()",
  demo:"from contextlib import nullcontext\nwith nullcontext(None) as writer:\n    print(writer is None)"
});

researchSyntaxStep({
  id:"grammar-shape-guard",title:"配列の形を最初に確かめ、合わなければ止める",
  rule:"入力の形が想定と違うとき、raise ValueError(...) で計算前に止め、実際の形をメッセージに入れます。",
  values:"見本の (2, 3) は高さ2行、横3列です。必要なのが横1列の場合、合計の前に ValueError: expected one column, got (2, 3) と出します。研究の界面帯集計も塩分と流束の断面の形を先に確認します。",
  prior:["fundamentals-raise-error","自分で例外を起こす"],file:"plume/interface_band.py",lines:"L17-L33",api:[],
  task:"配列の横が2列でない場合に止める行を入れてください。",hint:"a.shape[1] を確かめ、違う場合は raise で止めます。",
  before:"import numpy as np\ndef sum_two(a):\n    pass\n",fragment:"    if a.shape[1] != 2:\n        raise ValueError(f'expected two columns, got {a.shape}')",
  after:"    return int(a.sum())\nanswer = sum_two(np.array([[1, 2], [3, 4]]))\nprint(answer)",expected:"10",
  checks:"assert answer == 10\ntry:\n    sum_two(np.zeros((2, 3)))\nexcept ValueError as error:\n    assert '(2, 3)' in str(error)\nelse:\n    raise AssertionError('形を先に確かめます')",
  demo:"import numpy as np\na = np.zeros((2, 3))\ntry:\n    if a.shape[1] != 1:\n        raise ValueError(f'expected one column, got {a.shape}')\nexcept ValueError as error:\n    print(type(error).__name__, str(error))"
});

researchSyntaxStep({
  id:"grammar-recover-cleanup",title:"読み込めない候補を飛ばし、後片付けは毎回行う",
  rule:"try の中の決まった例外だけを except で受け取れます。finally の行は、成功した場合も例外が起きた場合も動きます。",
  values:"見本で 'x' を int に渡すと ValueError が起きます。except が 'skip' を記録し、finally が 'close' を記録します。研究の load_mouth_fr_peaks は読めない候補の OSError と ValueError を受け取り、別の候補を探します。描画の後片付けの例は fr_comparison の finally にあります。",
  prior:["fundamentals-finally-block","後片付けがいつ動くか"],file:"plume/froude.py",lines:"L296-L312",api:[],
  task:"値の読み込みに失敗した場合だけ None を記録する処理を入れてください。",hint:"except ValueError: の内側で values.append(None) を呼びます。",
  before:"values = []\nclosed = []\nfor text in ['8', 'x']:\n    try:\n        values.append(int(text))\n",
  fragment:"    except ValueError:\n        values.append(None)",
  after:"    finally:\n        closed.append(text)\nprint(values, closed)",expected:"[8, None] ['8', 'x']",
  checks:"assert values == [8, None] and closed == ['8', 'x']",
  demo:"events = []\ntry:\n    int('x')\nexcept ValueError:\n    events.append('skip')\nfinally:\n    events.append('close')\nprint(events)"
});

researchSyntaxStep({
  id:"grammar-warn",title:"警告で続行中の制約を伝える",
  rule:"warnings.warn は通常、注意を伝えて処理を続けます。この後の計算を行えない条件は raise で止めます。",
  values:"見本の図は二つのケースで地形が違います。研究コードが警告を出す理由は、灰色を最初のケースの地形として読む必要があるためです。ここでは出た警告を集め、その後の表示にも到達したことを確かめます。",
  prior:["kinaco-fr-step-grammar-shape-guard","例外で処理を止める"],file:"plume/fr_comparison.py",lines:"L430-L432",api:[],
  task:"地形が違う条件の中で警告を出してください。",hint:"warnings.warn('基準ケースの地形を表示') を使います。",
  before:"import warnings\nwith warnings.catch_warnings(record=True) as messages:\n    warnings.simplefilter('always')\n    if [True, False] != [True, True]:\n        pass\n",
  fragment:"        warnings.warn('基準ケースの地形を表示')",after:"print(len(messages), '描画を続ける')",
  expected:"1 描画を続ける",checks:"assert str(messages[0].message) == '基準ケースの地形を表示'",
  demo:"import warnings\nwith warnings.catch_warnings(record=True) as messages:\n    warnings.simplefilter('always')\n    warnings.warn('地形が異なります')\nprint(str(messages[0].message), '続行')"
});

researchSyntaxStep({
  id:"grammar-assignment-expression",title:":=で値を覚えながら条件を調べる",
  rule:"name := 式 は、式の値を name に結び付け、その値を条件にも渡します。",
  values:"研究コードでは array_difference(...) が空文字なら分岐を飛ばし、説明の文字列なら difference として記録します。見本の strip() は空白を消し、空文字なら if の中を実行しません。",
  prior:["fundamentals-walrus","条件の中で値を名前に入れる決まりを読む"],file:"experiments/Fr/tools/compare_result_trees.py",lines:"L28-L31",api:[],
  task:"text から両端の空白を除き、空でなければ notes に追加してください。条件に := を使います。",hint:"if cleaned := text.strip(): と書き、その中で cleaned を追加します。",
  before:"notes = []\nfor text in [' ', ' 差あり ']:\n    pass\n",fragment:"    if cleaned := text.strip():\n        notes.append(cleaned)",
  after:"answer = notes[0]\nprint(answer)",expected:"差あり",checks:"assert answer == '差あり' and notes == ['差あり']",
  demo:"text = ' Fr '\nif label := text.strip():\n    print(label)"
});

researchSyntaxStep({
  id:"grammar-star-sets",title:"星印で集合を一つずつ引数に渡す",
  rule:"関数を呼ぶとき * を付けた並びは、要素を一つずつ位置引数に広げます。",
  values:"見本の sets は A が {1,2}、B が {2,3} です。*sets.values() は二つを1番目と2番目の引数に広げます。両方にある2だけが残ります。研究コードは各ケースの時刻の共通部分を取ります。",
  prior:["fundamentals-positional-arguments","位置で引数を渡す"],file:"plume/fr_comparison.py",lines:"L112-L123",api:[],
  task:"三ケースに共通する時刻を調べ、common に集合で入れてください。",hint:"set.intersection(*sets.values()) を使います。",
  before:"sets = {'A': {1, 2, 3}, 'B': {2, 3}, 'C': {3, 4}}\n",fragment:"common = set.intersection(*sets.values())",
  after:"print(sorted(common))",expected:"[3]",checks:"assert common == {3}",
  demo:"sets = {'A': {1, 2}, 'B': {2, 3}}\nprint(sorted(set.intersection(*sets.values())))"
});

const settingsParserFile = "experiment-settings/Fr_2/summarize_settings.py";
researchSyntaxStep({
  id:"grammar-add-argument",title:"コマンドで受け取る名前と型を登録する",
  rule:"ArgumentParser.add_argument は、受け取る引数の名前や型を記録します。type=float なら入力した文字列を浮動小数に変換します。",
  values:"見本で ['--depth', '2.5'] を読むと depth に小数2.5が入ります。--depth を省けば default=2.0 が使われます。研究スクリプトは河口水深をこの形で受け取ります。",
  prior:["fundamentals-keyword-arguments","名前付き引数"],file:settingsParserFile,lines:"L458-L465",
  api:[["argparse.ArgumentParser","class"],["argparse.ArgumentParser.add_argument","method"]],
  task:"--depth を小数で読み、省略時に 2.0 を使う登録を書いてください。",hint:"parser.add_argument の括弧に '--depth'、type=float、default=2.0 を渡します。",
  before:"from argparse import ArgumentParser\nparser = ArgumentParser(prog='settings')\n",
  fragment:"entry = parser.add_argument('--depth', type=float, default=2.0)",
  after:"print(parser.parse_args(['--depth', '3']).depth)",expected:"3.0",
  checks:"assert entry.dest == 'depth' and parser.parse_args([]).depth == 2.0",
  demo:"from argparse import ArgumentParser\nparser = ArgumentParser()\nparser.add_argument('--depth', type=float, default=2.0)\nprint(parser.parse_args(['--depth', '2.5']).depth)"
});

researchSyntaxStep({
  id:"grammar-parse-args",title:"ブラウザでコマンドの引数をリストから読む",
  rule:"parse_args に文字列のリストを渡すと、そのリストにある引数を読みます。受け取った値は結果の属性です。",
  values:"['--depth', '1.5'] は、左から指定名と値です。args.depth は 1.5 になります。研究スクリプトはこの後、正で有限かどうかを調べます。",
  prior:["kinaco-fr-step-grammar-add-argument","受け取る名前を登録する"],file:settingsParserFile,lines:"L463-L467",
  api:[["argparse.ArgumentParser.parse_args","method"]],
  task:"command を読み取って args に入れ、指定された水深を表示してください。",hint:"parser.parse_args(command) の戻り値に depth があります。",
  before:"from argparse import ArgumentParser\nparser = ArgumentParser()\nparser.add_argument('--depth', type=float)\ncommand = ['--depth', '6']\n",
  fragment:"args = parser.parse_args(command)",after:"print(args.depth)",expected:"6.0",
  checks:"assert args.depth == 6.0 and type(args.depth) is float",
  demo:"from argparse import ArgumentParser\nparser = ArgumentParser()\nparser.add_argument('--depth', type=float)\nargs = parser.parse_args(['--depth', '1.5'])\nprint(args.depth)"
});

researchSyntaxStep({
  id:"grammar-parser-error",title:"コマンドの値が条件外ならparser.errorで止める",
  rule:"parser.error(message) は入力エラーを伝え、SystemExit(2) を起こします。たとえば、水深が0以下ならここで終了します。",
  values:"見本では --depth -1 を読めても計算に使えません。parser.error の行で止まるため、その次にある計算は動きません。演習では終了を捕まえ、終了番号を表示します。",
  prior:["kinaco-fr-step-grammar-parse-args","引数を読んで値を受け取る"],file:settingsParserFile,lines:"L463-L467",
  api:[["argparse.ArgumentParser.error","method"]],
  task:"水深0以下で理由を報告する行を書いてください。",hint:"parser.error('depth must be positive') を呼びます。",
  before:"from argparse import ArgumentParser\nfrom contextlib import redirect_stderr\nfrom io import StringIO\nparser = ArgumentParser(prog='settings')\nparser.add_argument('--depth', type=float)\nargs = parser.parse_args(['--depth', '0'])\nlog = StringIO()\ntry:\n    with redirect_stderr(log):\n        if args.depth <= 0:\n            pass\n",
  fragment:"            parser.error('depth must be positive')",
  after:"except SystemExit as error:\n    code = error.code\nprint(code)",expected:"2",
  checks:"assert code == 2 and 'depth must be positive' in log.getvalue()",
  demo:"from argparse import ArgumentParser\nparser = ArgumentParser(prog='settings')\ntry:\n    parser.error('depth must be positive')\nexcept SystemExit as error:\n    print(error.code)"
});

researchSyntaxStep({
  id:"grammar-main-entry",title:"ファイルを直接実行したときだけ入口を呼ぶ",
  rule:"Python は直接実行するファイルの __name__ に '__main__' を入れます。読み込んだモジュールにはそのモジュールの名前を入れます。",
  values:"見本では mode='imported' のとき中を飛ばし、mode='__main__' のとき main() の処理を行います。演習では受け取る名前を引数で模擬し、二つのケースを一度に確認します。",
  prior:["fundamentals-main-guard","直接実行に限って main を呼ぶ条件を確かめる"],file:settingsParserFile,lines:"L501-L502",api:[],
  task:"直接実行のときだけ '実行' を返すように入口の条件を埋めてください。",hint:"name == '__main__' の場合を if にします。",
  before:"def main():\n    return '実行'\ndef run(name):\n    pass\n",
  fragment:"    if name == '__main__':\n        return main()",
  after:"    return '待機'\nanswer = (run('settings'), run('__main__'))\nprint(answer)",expected:"('待機', '実行')",
  checks:"assert answer == ('待機', '実行')",
  demo:"for mode in ['imported', '__main__']:\n    if mode == '__main__':\n        print('execute')"
});

researchSyntaxStep({
  id:"grammar-test-array",title:"一時フォルダーで書き出した配列を検査する",
  rule:"テストは、小さな入力に対して何が成り立つかを書きます。np.testing.assert_array_equal は形と各値が一致しないと AssertionError を起こします。",
  values:"見本の [2,4] は保存前と読み戻し後で一致します。一時フォルダーは with を抜けると片付きます。研究のテストは、保存したフルード数の配列と、関数が返したフルード数が同じかを確かめています。",
  prior:["fundamentals-assert-result","期待した値と照合する"],file:"experiments/Fr/tests/test_froude.py",lines:"L50-L57",api:[],
  task:"sample.npy の内容が expected と一致するか確かめる行をwithの中に書いてください。",hint:"np.testing.assert_array_equal の最初に実際の値、次に期待する値を渡します。",
  before:"import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\nexpected = np.array([[1, 3]])\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'sample.npy'\n    np.save(path, expected)\n    actual = np.load(path)\n",
  fragment:"    np.testing.assert_array_equal(actual, expected)\n    checked = True",
  after:"print(checked, actual.shape)",expected:"True (1, 2)",
  checks:"assert checked and actual.shape == expected.shape and not path.exists()",
  demo:"import numpy as np\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'demo.npy'\n    np.save(path, [2, 4])\n    actual = np.load(path)\n    np.testing.assert_array_equal(actual, [2, 4])\n    print(actual.tolist())"
});

kinacoLesson(kinacoFr, "fr-research-flow", "まとめ｜入力の確認とテストを付ける",
  "形状の確認を入れた小さな関数を書き、成功と失敗の両方をテストする。",
  '<p>二つの列を持つ断面だけを受け取り、全セルの和を返します。<a href="index.html?lesson=kinaco-fr-step-grammar-shape-guard">入力の確認</a>と<a href="index.html?lesson=kinaco-fr-step-grammar-test-array">結果の確認</a>を使います。</p>',
  '<p>見本の [[1, 2]] は2列なので3を返します。横が1列の [[1], [2]] は ValueError で止まり、和の計算は行われません。</p>',
  'sum_section と verify を完成させてください。verify では正常な配列で10が返ることと、1列の配列では ValueError になることを確かめ、成功時に True を返します。出力は True です。',
  'a.ndim と a.shape[1] を先に調べ、違えば raise します。verify は正常な結果を assert してから、不正な入力を try で確認します。', {
    example:"import numpy as np\na = np.array([[1, 2]])\nassert a.shape[1] == 2\nprint(int(a.sum()))",
    starter:"import numpy as np\ndef sum_section(a):\n    pass\n\ndef verify():\n    pass\n\nanswer = verify()\nprint(answer)",
    solution:"import numpy as np\ndef sum_section(a):\n    if a.ndim != 2 or a.shape[1] != 2:\n        raise ValueError('断面は2列が必要です')\n    return int(a.sum())\n\ndef verify():\n    assert sum_section(np.array([[1, 2], [3, 4]])) == 10\n    try:\n        sum_section(np.array([[1], [2]]))\n    except ValueError:\n        return True\n    raise AssertionError('想定外の入力を検出してください')\n\nanswer = verify()\nprint(answer)",
    expected:"True", checks:"assert answer is True and sum_section(np.array([[8, 2]])) == 10\ntry:\n    sum_section(np.array([1, 2]))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('配列の次元を確かめます')"
  });
