const frResearchLogicPaths = [];
function addFrResearchLogicPath(id, title, lessons) {
  const path = {id, title: "ロジック編｜" + title, finalTitle: lessons.at(-1).title,
    steps: lessons.slice(0, -1).map(({id, title}) => [id, title])};
  frResearchLogicPaths.push(path);
  if (typeof kinacoLesson !== "function") return;
  for (const [index, lesson] of lessons.entries()) {
    const lessonId = index === lessons.length - 1 ? "fr-" + path.id : "fr-step-" + lesson.id;
    const [prior, priorLabel] = lesson.prior;
    const sources = [lesson.source, lesson.additionalSource].filter(Boolean).map(name =>
      '<a href="index.html?lesson=api-lesson&amp;api=' + encodeURIComponent(name) + '">' + name + '</a>');
    kinacoLesson(kinacoFr, lessonId, lesson.title, lesson.rule,
      '<p>' + lesson.rule + '</p><p><a href="index.html?lesson=' + prior + '">' + priorLabel + '</a></p>',
      '<table class="dictionary-table"><thead><tr><th>見本の入力と結果</th><th>研究コードとの対応</th></tr></thead><tbody><tr><td>' +
        lesson.trace + '</td><td>' + lesson.compare + '</td></tr></tbody></table><p>原文を辞書で読む　' +
        sources.join("　") + '</p>', lesson.task, lesson.hint,
      {example: lesson.example, starter: lesson.starter, solution: lesson.solution,
        checks: lesson.checks, expected: lesson.expected});
  }
}

addFrResearchLogicPath("research-intermediate", "中間出力を保存してから描く", [
  {
    "id": "intermediate-settings",
    "title": "計算を再現する設定を manifest.json に残す",
    "prior": [
      "fundamentals-dict-membership",
      "辞書から名前で設定を選ぶ"
    ],
    "source": "plume.intermediate.describe_run",
    "rule": "計算結果を保存するときは、どの解析を、どの値で、どの入力から計算したかも残します。manifest.json は、その情報と保存ファイルの一覧を読むためのJSONファイルです。DPIは図の細かさにだけ関係するので、計算条件から外します。",
    "compare": "研究コードは解析の種類によって、計算条件から外す設定名を変えます。また、元ファイルの場所・大きさ・更新時刻や、上流の結果のSHA-256も持ちます。見本では温度の集計に必要な設定名をその場で一つ決めます。",
    "trace": "settings の1件目は LAYER と値2です。除外する DPI とは名前が違うので計算条件に残します。2件目の DPI と値72は除外します。settings の内側に保存される辞書は {'LAYER': 2} です。",
    "task": "渡された設定から DPI だけを外す calculation_settings(settings) を完成させてください。{'LAYER': 5, 'DPI': 96, 'START': 4} を渡すと、取得した LAYER が5、DPIの有無が False、START が4と表示されます。",
    "hint": "settings.items() を for name, value で読み、name != 'DPI' の回にだけ新しい辞書へ元の値を入れます。",
    "example": "settings = {'LAYER': 2, 'DPI': 72}\nchosen = {}\nfor name, value in settings.items():\n    if name != 'DPI':\n        chosen[name] = value\nmanifest = {'analysis': 'S_analysis', 'settings': chosen}\nprint(manifest['settings'])",
    "starter": "def calculation_settings(settings):\n    pass\n\nsettings = {'LAYER': 5, 'DPI': 96, 'START': 4}\nresult = calculation_settings(settings)\nif result is not None:\n    print(result['LAYER'], 'DPI' in result, result['START'])",
    "solution": "def calculation_settings(settings):\n    chosen = {}\n    for name, value in settings.items():\n        if name != 'DPI':\n            chosen[name] = value\n    return chosen\n\nsettings = {'LAYER': 5, 'DPI': 96, 'START': 4}\nresult = calculation_settings(settings)\nprint(result['LAYER'], 'DPI' in result, result['START'])",
    "expected": "5 False 4",
    "checks": "assert calculation_settings({'DPI': 72}) == {}\nassert calculation_settings({'LAYER': 3}) == {'LAYER': 3}"
  },
  {
    "id": "intermediate-publish-order",
    "title": "中間ファイルをそろえてから公開の印を置く",
    "prior": [
      "fundamentals-research-tempfile-mkdtemp",
      "一時フォルダを作る"
    ],
    "source": "plume.intermediate.publish_intermediate",
    "rule": "計算中のファイルは一時フォルダに書きます。保存先に全ファイルを移した後、manifest.json を最後に置きます。図を描く側は manifest.json を見つけてから、そこに載ったファイルを開きます。",
    "compare": "見本の append は、実際には書き込みや移動を行う位置を記録するために使います。研究コードは一時フォルダと同じファイルシステム上の保存先を使い、同時に保存する処理が重ならないように鍵をかけます。",
    "trace": "files に 'depth.csv' と 'velocity.csv' が入っています。for の1回目は 'depth.csv'、2回目は 'velocity.csv' を log へ足します。次の行は字下げが戻るので、2件とも移し終えた後に manifest.json を一度だけ足します。",
    "task": "publication_order(files) を完成させ、渡されたファイル名を同じ順で新しいリストに入れ、その末尾に 'manifest.json' を一度だけ追加してください。['salinity.csv', 'flow.npy'] の結果を表示します。",
    "hint": "log = [] から始めます。ファイルを追加する行だけを for の中に置き、manifest.json を追加する行はその下の、for と同じ段に書きます。",
    "example": "files = ['depth.csv', 'velocity.csv']\nlog = []\nfor file in files:\n    log.append(file)\nlog.append('manifest.json')\nprint(log)",
    "starter": "def publication_order(files):\n    pass\n\nprint(publication_order(['salinity.csv', 'flow.npy']))",
    "solution": "def publication_order(files):\n    log = []\n    for file in files:\n        log.append(file)\n    log.append('manifest.json')\n    return log\n\nprint(publication_order(['salinity.csv', 'flow.npy']))",
    "expected": "['salinity.csv', 'flow.npy', 'manifest.json']",
    "checks": "assert publication_order(['report.csv']) == ['report.csv', 'manifest.json']\nitems = ['a.csv', 'b.npy']\npublication_order(items)\nassert items == ['a.csv', 'b.npy']"
  },
  {
    "id": "intermediate-checksum",
    "title": "同じ長さのファイルが書き換わったことを見つける",
    "prior": [
      "fundamentals-bytes-encode",
      "文字列をバイト列へ直す"
    ],
    "source": "plume.intermediate.verify_intermediate",
    "rule": "SHA-256 はバイト列から決まった長さの印を計算します。保存時の印と、読み直した内容から計算した印を照らし合わせます。ファイルの大きさが同じでも、文字一つが変わるとこの計算で気づけます。",
    "compare": "ファイル全体を一度に持てないとき、研究コードは少しずつ読み、その都度同じ計算に足します。また、ファイルがない場合も確認します。見本のような短いデータなら、sha256 の引数に全バイト列を一度に渡せます。",
    "trace": "保存時の b'4' と現在の b'8' は、どちらも長さ1です。sha256 はそれぞれを計算し、hexdigest() は印を文字列で返します。二つの印が違うので印の比較は False です。",
    "task": "matches(saved_digest, current_bytes) を完成させてください。現在のバイト列から印を計算して保存時の印と比べ、同じなら True、違えば False を返します。b'24' の印と b'24'、b'25' を順に比較し、True、False を別の行に表示します。",
    "hint": "印の計算と文字化は sha256(current_bytes).hexdigest() です。この結果を saved_digest と == で比べます。",
    "example": "from hashlib import sha256\nsaved = b'4'\ncurrent = b'8'\nprint(len(saved) == len(current))\nprint(sha256(saved).hexdigest() == sha256(current).hexdigest())",
    "starter": "from hashlib import sha256\n\ndef matches(saved_digest, current_bytes):\n    pass\n\nbefore = sha256(b'24').hexdigest()\nprint(matches(before, b'24'))\nprint(matches(before, b'25'))",
    "solution": "from hashlib import sha256\n\ndef matches(saved_digest, current_bytes):\n    actual_digest = sha256(current_bytes).hexdigest()\n    return actual_digest == saved_digest\n\nbefore = sha256(b'24').hexdigest()\nprint(matches(before, b'24'))\nprint(matches(before, b'25'))",
    "expected": "True\nFalse",
    "checks": "assert matches(sha256(b'old').hexdigest(), b'old')\nassert not matches(sha256(b'old').hexdigest(), b'new')"
  },
  {
    "id": "intermediate-mode",
    "title": "保存結果を使うか設定と検査結果で決める",
    "prior": [
      "kinaco-fr-step-intermediate-checksum",
      "保存したファイルを検査する"
    ],
    "source": "plume.intermediate.reuse_intermediate",
    "rule": "recompute は先に False を返して再計算を選びます。auto は検査に通れば保存済みを使い、問題があれば False を返します。saved_only は検査に通れば保存済みを使い、問題があれば例外で止まります。",
    "compare": "研究では条件が前回と同じか、ファイルが欠けたり変わったりしていないかも調べます。この例ではチェックを済ませた結果を valid という True または False で受け取ります。",
    "trace": "allowed('auto', False) は自動の経路に入り、False を返します。allowed('saved_only', False) は問題のある保存結果を使えないので、ValueError を発生させます。",
    "task": "allowed(mode, valid) の三つの経路を書いてください。('auto', True) と ('recompute', True) の結果を順に出し、('saved_only', False) の例外を受けて『保存結果を使えない』と表示する見本の呼び出しも使います。",
    "hint": "最初に recompute を調べて False を返します。次に saved_only で valid が False のときだけ raise し、ほかは valid を返します。",
    "example": "def allowed(mode, valid):\n    if mode == 'recompute':\n        return False\n    if mode == 'saved_only' and not valid:\n        raise ValueError('保存結果を使えない')\n    return valid\n\nprint(allowed('auto', False))\ntry:\n    allowed('saved_only', False)\nexcept ValueError as error:\n    print(error)",
    "starter": "def allowed(mode, valid):\n    pass\n\nprint(allowed('auto', True))\nprint(allowed('recompute', True))\ntry:\n    allowed('saved_only', False)\nexcept ValueError as error:\n    print(error)",
    "solution": "def allowed(mode, valid):\n    if mode == 'recompute':\n        return False\n    if mode == 'saved_only' and not valid:\n        raise ValueError('保存結果を使えない')\n    return valid\n\nprint(allowed('auto', True))\nprint(allowed('recompute', True))\ntry:\n    allowed('saved_only', False)\nexcept ValueError as error:\n    print(error)",
    "expected": "True\nFalse\n保存結果を使えない",
    "checks": "assert allowed('auto', False) is False\nassert allowed('saved_only', True) is True\ntry:\n    allowed('saved_only', False)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('不正な保存結果を使っています')"
  },
  {
    "id": "intermediate-archive",
    "title": "上書き前に前回の結果を日時別の場所へ移す",
    "prior": [
      "fundamentals-research-path-joinpath",
      "フォルダ名を一つずつつなぐ"
    ],
    "source": "plume.intermediate.publish_intermediate",
    "rule": "新しい結果を同じ名前で保存するとき、古い結果は消さず、元のファイルと同じ場所の _old にある日時ごとのフォルダへ移します。日時が別なら同じファイル名でも行き先が別になります。",
    "compare": "研究コードはパスを組み立てた後、本当にファイルを移します。新しい結果を公開する途中で問題が出たら、移したファイルを元の場所へ戻します。この練習では移す先のパスを組み立てる判断を取り出します。",
    "trace": "元のファイルは 'csv/case/result.csv' です。parent は 'csv/case'、name は 'result.csv' です。joinpath に '_old'、'20261207T000000Z'、'result.csv' の順に渡すと、'csv/case/_old/20261207T000000Z/result.csv' になります。",
    "task": "archive_path(path, stamp) を完成させ、Path と日時の文字列を受け取って移動先の Path を返してください。'npy/Fr/profile.npy' と '20261207T103000Z' には 'npy/Fr/_old/20261207T103000Z/profile.npy' を返して表示します。",
    "hint": "path.parent から始めます。joinpath に '_old'、stamp、path.name をこの順に渡すと完成します。",
    "example": "from pathlib import Path\npath = Path('csv/case/result.csv')\nstamp = '20261207T000000Z'\ntarget = path.parent.joinpath('_old', stamp, path.name)\nprint(target)",
    "starter": "from pathlib import Path\n\ndef archive_path(path, stamp):\n    pass\n\nprint(archive_path(Path('npy/Fr/profile.npy'), '20261207T103000Z'))",
    "solution": "from pathlib import Path\n\ndef archive_path(path, stamp):\n    return path.parent.joinpath('_old', stamp, path.name)\n\nprint(archive_path(Path('npy/Fr/profile.npy'), '20261207T103000Z'))",
    "expected": "npy/Fr/_old/20261207T103000Z/profile.npy",
    "checks": "assert archive_path(Path('table.csv'), 'early') == Path('_old/early/table.csv')\nassert archive_path(Path('table.csv'), 'later') == Path('_old/later/table.csv')"
  }
]);

addFrResearchLogicPath("research-parallel", "ケースとコマを並列に処理する", [
  {
    "id": "parallel-submit-order",
    "title": "ケース番号と答えを入力と同じ順に戻す",
    "prior": [
      "fundamentals-research-process-pool",
      "並列の結果を入力順で受け取る"
    ],
    "source": "plume.analysis_parallel.run_case_jobs",
    "rule": "ケース番号は仕事の名前です。結果は番号順や終了順で並べず、依頼したケースの並びを使って取り出します。各結果にはケース番号も付けます。",
    "compare": "研究コードは、並列数が1ならその場で一件ずつ計算し、2以上なら別々のPythonに依頼します。別々に終わっても入力順で結果と表示文を受け取ります。練習の ready は、計算が終わった状態を辞書で表します。",
    "trace": "依頼順は [3, 1, 2] です。ready の書いた順番が {1: 12, 2: 2, 3: 8} でも、最初に ready[3] の8を取るので、結果の最初の組は (3, 8) です。",
    "task": "in_order(cases, ready) を完成させてください。ケースの並びの順に、そのケースと対応する値を (ケース, 答え) の組で並べて返します。入力 [6, 4] と {4: 5, 6: 3} の結果を表示してください。",
    "hint": "for case in cases: の内側で (case, ready[case]) をリストへ追加します。",
    "example": "ready = {1: 12, 2: 2, 3: 8}\nresult = []\nfor case in [3, 1, 2]:\n    result.append((case, ready[case]))\nprint(result)",
    "starter": "def in_order(cases, ready):\n    pass\n\nprint(in_order([6, 4], {4: 5, 6: 3}))",
    "solution": "def in_order(cases, ready):\n    result = []\n    for case in cases:\n        result.append((case, ready[case]))\n    return result\n\nprint(in_order([6, 4], {4: 5, 6: 3}))",
    "expected": "[(6, 3), (4, 5)]",
    "checks": "assert in_order([8, 3, 5], {3: 'b', 5: 'c', 8: 'a'}) == [(8, 'a'), (3, 'b'), (5, 'c')]\nassert in_order([], {}) == []"
  },
  {
    "id": "parallel-job-failures",
    "title": "失敗したケースを記録し、次のケースへ進む",
    "prior": [
      "fundamentals-except-as",
      "エラーの中身を名前で受け取る"
    ],
    "source": "plume.analysis_parallel.run_case_jobs",
    "rule": "複数の計算の失敗をまとめて直したいときは、各ケースの処理を個別に try で囲みます。失敗した番号と理由を記録してから、次のケースを処理します。",
    "compare": "研究コードは並列経路で全ケースの失敗を集め、最後に一つの RuntimeError にまとめます。並列数1の経路は最初の失敗をそのまま知らせます。この練習は並列経路の失敗の集め方を一件ずつ処理して再現します。",
    "trace": "入力 [2, -1, 4] では、2の答えは4です。-1の処理の ValueError を受け止めるのでそこで終了せず、次の4から8も得ます。最後に答え [4, 8] と失敗したケース [-1] を表示します。",
    "task": "collect(values) を完成させ、計算できた答えのリストと、失敗した入力のリストをタプルにして返します。入力 [-2, 3, -4] で ([6], [-2, -4]) を表示してください。",
    "hint": "答えの追加を try の中に書き、except ValueError: の中では入力値を失敗一覧に追加します。",
    "example": "def double(number):\n    if number < 0:\n        raise ValueError('欠測')\n    return number * 2\n\nanswers = []\nfailures = []\nfor number in [2, -1, 4]:\n    try:\n        answers.append(double(number))\n    except ValueError:\n        failures.append(number)\nprint(answers, failures)",
    "starter": "def double(number):\n    if number < 0:\n        raise ValueError('欠測')\n    return number * 2\n\ndef collect(values):\n    pass\n\nprint(collect([-2, 3, -4]))",
    "solution": "def double(number):\n    if number < 0:\n        raise ValueError('欠測')\n    return number * 2\n\ndef collect(values):\n    answers = []\n    failures = []\n    for number in values:\n        try:\n            answers.append(double(number))\n        except ValueError:\n            failures.append(number)\n    return answers, failures\n\nprint(collect([-2, 3, -4]))",
    "expected": "([6], [-2, -4])",
    "checks": "assert collect([0, -1, 5]) == ([0, 10], [-1])\nassert collect([]) == ([], [])"
  },
  {
    "id": "parallel-frame-order",
    "title": "動画のコマを時刻の順で1枚ずつ渡す",
    "prior": [
      "fundamentals-generator-yield",
      "値を一件ずつ渡す yield"
    ],
    "source": "plume.analysis_parallel.ordered_frames",
    "rule": "GIFの作成には、コマの配列を時刻順で渡します。1コマを yield すると、受け取る側は次のコマを待つ前にその1枚を保存できます。",
    "compare": "研究コードは、並列数の2倍までを一組にし、組の中では入力順にコマを渡します。ここでは画像の代わりにコマ名の文字列を使い、順番だけを確かめます。",
    "trace": "時刻リストが [0, 10, 20] なら、処理を始める時点の値は0です。最初の next で 'コマ 0' を渡して止まり、2回目で 'コマ 10' を渡します。",
    "task": "frames(times) を完成させ、時刻 t ごとに文字列 'コマ t' を一つずつ yield します。list(frames([5, 15, 25])) を表示すると ['コマ 5', 'コマ 15', 'コマ 25'] になります。",
    "hint": "for t in times: の内側に yield f'コマ {t}' と書きます。",
    "example": "def frames(times):\n    for t in times:\n        yield f'コマ {t}'\n\npending = frames([0, 10, 20])\nprint(next(pending))\nprint(next(pending))",
    "starter": "def frames(times):\n    pass\n\nresult = frames([5, 15, 25])\nif result is not None:\n    print(list(result))",
    "solution": "def frames(times):\n    for t in times:\n        yield f'コマ {t}'\n\nprint(list(frames([5, 15, 25])))",
    "expected": "['コマ 5', 'コマ 15', 'コマ 25']",
    "checks": "assert iter(frames([1])) is not None\nassert list(frames([])) == []\nassert list(frames([2, 11])) == ['コマ 2', 'コマ 11']"
  },
  {
    "id": "parallel-timing",
    "title": "読み込みと計算の時間を別々に足す",
    "prior": [
      "fundamentals-dict-items",
      "辞書の名前と値の組を扱う"
    ],
    "source": "plume.analysis_parallel.Timing",
    "rule": "時間を測る対象の前後で時計の値を読み、終了時刻から開始時刻を引きます。同じ作業を何度も行った場合は、その作業の合計に足します。",
    "compare": "研究コードは perf_counter で時計を読み、with の終了処理で経過秒を足します。見本では、毎回同じ答えを確かめられるように、開始値と終了値を先に用意します。",
    "trace": "最初の読み込みが2秒から5秒なら、read へ3秒足します。次の読み込みが8秒から9秒なら1秒足し、read の合計は4秒です。",
    "task": "record(total, phase, started, finished) を完成させ、終了値と開始値の差を total[phase] に足してください。読み込みを1秒と3秒、計算を2秒追加した結果が {'read': 4, 'calculate': 2} になります。",
    "hint": "時計の読みの差は finished - started です。total[phase] += で以前の合計に加えます。",
    "example": "total = {'read': 0, 'calculate': 0}\ntotal['read'] += 5 - 2\ntotal['read'] += 9 - 8\nprint(total)",
    "starter": "def record(total, phase, started, finished):\n    pass\n\ntotals = {'read': 0, 'calculate': 0}\nrecord(totals, 'read', 0, 1)\nrecord(totals, 'calculate', 1, 3)\nrecord(totals, 'read', 3, 6)\nprint(totals)",
    "solution": "def record(total, phase, started, finished):\n    total[phase] += finished - started\n\ntotals = {'read': 0, 'calculate': 0}\nrecord(totals, 'read', 0, 1)\nrecord(totals, 'calculate', 1, 3)\nrecord(totals, 'read', 3, 6)\nprint(totals)",
    "expected": "{'read': 4, 'calculate': 2}",
    "checks": "test = {'draw': 3, 'read': 0}\nrecord(test, 'draw', 1, 1.5)\nassert test == {'draw': 3.5, 'read': 0}"
  },
  {
    "id": "parallel-worker-budget",
    "title": "コア数とメモリから同時に進められる数を確かめる",
    "prior": [
      "fundamentals-research-os-cpu-count",
      "使えるコア数を調べる"
    ],
    "source": "plume.analysis_parallel.validate_parallel",
    "rule": "同時に処理する件数には二つの上限があります。コアの上限と、使えるメモリを一件分の使用量で割った上限です。両方を守るため、二つのうち小さい方を使います。",
    "compare": "研究コードはケース数とコマ数の積をコア数と比較し、ケースのメモリ見積もりと空きメモリの7割も比較します。ここではコマ数を1に固定し、使用してよいメモリ量を引数で直接受け取ります。",
    "trace": "cores が8、budget が10、per_case が3なら、10 // 3 は3です。4件にすると12必要なので収まりません。コア上限8とメモリ上限3の小さい方は3です。",
    "task": "limit(cores, budget, per_case) を作り、指定のコア数とメモリ量から上限を返します。6コア、メモリ8、一件3なら2。3コア、メモリ20、一件2なら3です。二つを順に表示してください。",
    "hint": "整数の上限を budget // per_case で求め、min(cores, メモリの上限) を返します。",
    "example": "cores = 8\nbudget = 10\nper_case = 3\nprint(min(cores, budget // per_case))",
    "starter": "def limit(cores, budget, per_case):\n    pass\n\nprint(limit(6, 8, 3))\nprint(limit(3, 20, 2))",
    "solution": "def limit(cores, budget, per_case):\n    return min(cores, budget // per_case)\n\nprint(limit(6, 8, 3))\nprint(limit(3, 20, 2))",
    "expected": "2\n3",
    "checks": "assert limit(2, 2, 3) == 0\nassert limit(4, 12, 3) == 4"
  }
]);

addFrResearchLogicPath("research-colors", "正負がある量の色と目盛りを決める", [
  {
    "id": "plot-linear-core",
    "title": "正負の色を分け、0の近くで細かい差を見る",
    "prior": [
      "fundamentals-research-colormaps",
      "数値を色に対応させる配色を選ぶ"
    ],
    "source": "plume.plot_colors.automatic_linthresh",
    "rule": "対称な範囲を SymLogNorm に渡すと、負の側、0、正の側を同じ尺度に並べられます。0は配色の中央です。linthresh が示す -linthresh から +linthresh までは、同じ値の差が同じ色の位置の差になるように割り当てます。",
    "compare": "研究の berlin は、負を青系、正を暖色系に見せます。0付近を線形にすると、正負と小さな差の両方を読み取れます。実行例は色そのものの前に、0が中央の0.5に来ることを確かめます。",
    "trace": "上限100、下限-100、線形の幅1を渡すと、norm(-100)、norm(0)、norm(100) はそれぞれ0.0、0.5、1.0です。小範囲の上限を0.02、指定した幅を0.2とすると、幅が範囲に収まらないので 0.02 / 10 の0.002を選びます。",
    "task": "choose_threshold(requested, upper) を完成させてください。幅が上限より小さい場合は指定のまま、そうでなければ上限を10で割ります。(0.2, 0.02) と (0.2, 2) の結果を表示します。",
    "hint": "条件は requested < upper です。等しい場合も、上限を10で割る側です。",
    "example": "from matplotlib.colors import SymLogNorm\nnorm = SymLogNorm(1, vmin=-100, vmax=100)\nprint(norm(-100), norm(0), norm(100))",
    "starter": "def choose_threshold(requested, upper):\n    pass\n\nprint(choose_threshold(0.2, 0.02))\nprint(choose_threshold(0.2, 2))",
    "solution": "def choose_threshold(requested, upper):\n    if requested < upper:\n        return requested\n    return upper / 10\n\nprint(choose_threshold(0.2, 0.02))\nprint(choose_threshold(0.2, 2))",
    "expected": "0.002\n0.2",
    "checks": "assert choose_threshold(0.1, 0.1) == 0.01\nassert choose_threshold(1, 100) == 1"
  },
  {
    "id": "plot-berlin",
    "title": "図の全時刻で正負を同じ色の決まりで読む",
    "prior": [
      "kinaco-fr-step-plot-linear-core",
      "0付近を中央の線形範囲に割り当てる"
    ],
    "source": "plume.plot_colors.checked_cmap",
    "rule": "研究コードは、正負のある量を描くとき berlin を使います。同じ図の中で、負の値は青系、正の値は暖色系です。各時刻で同じ表示設定を使えば、時刻間で同じ色は同じ値を表します。",
    "compare": "研究が指定する berlin は、以前の RdBu から切り替えた配色です。色の割り当てに SymLogNorm を組み合わせて0の近くも読めるようにします。練習では、配色名が使える環境かを先に確認する決まりを扱います。",
    "trace": "使える名前の一覧に 'berlin' があれば、その値を返して図に使えます。なければ、コードは自動で似た色へ替えず、どの配色が使えないかを知らせます。",
    "task": "choose_color(available, name) を作り、登録済みなら name を返し、登録されていなければ ValueError を発生させます。二つの一覧で berlin の有無を確かめ、berlin、配色が見つからない、の順に表示します。",
    "hint": "name in available が真なら名前を返します。残りの経路で raise ValueError('配色が見つからない') を書きます。",
    "example": "available = ['berlin', 'Blues']\nname = 'berlin'\nprint(name in available)",
    "starter": "def choose_color(available, name):\n    pass\n\nprint(choose_color(['berlin', 'Blues'], 'berlin'))\ntry:\n    choose_color(['RdBu'], 'berlin')\nexcept ValueError as error:\n    print(error)",
    "solution": "def choose_color(available, name):\n    if name in available:\n        return name\n    raise ValueError('配色が見つからない')\n\nprint(choose_color(['berlin', 'Blues'], 'berlin'))\ntry:\n    choose_color(['RdBu'], 'berlin')\nexcept ValueError as error:\n    print(error)",
    "expected": "berlin\n配色が見つからない",
    "checks": "assert choose_color(['Blues'], 'Blues') == 'Blues'\ntry:\n    choose_color([], 'berlin')\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('登録されていない名前を選びました')"
  },
  {
    "id": "plot-signed-ticks",
    "title": "色の説明欄に0と正負の10の累乗を置く",
    "prior": [
      "fundamentals-research-math-log10",
      "10の何乗かを求める"
    ],
    "source": "plume.plot_colors.signed_colorbar_ticks",
    "rule": "正側に表示したい目盛りが [1, 10, 100] なら、負側に同じ大きさの目盛りを用意します。左から小さい順に並ぶよう、負側は [-100, -10, -1] の順に書き、中央に0を挟みます。",
    "compare": "研究コードでは上限と線形幅から10の累乗を選び、数式に見える目盛りの文字も用意します。この練習は求めた正側の目盛りを受け取り、負側と0を組み立てる部分です。",
    "trace": "positive が [1, 10] のとき、reversed から10、1の順に読みます。前にマイナスを付けて [-10, -1] にします。これに [0] と [1, 10] を順に足すと5件になります。",
    "task": "signed_ticks(positive) を完成させ、与えられた正側の目盛りに対応する負側と0を追加します。[0.01, 0.1, 1] を渡した結果を表示してください。",
    "hint": "負側のリストを作ったら、negative + [0] + positive の順でつなぎます。",
    "example": "positive = [1, 10]\nnegative = []\nfor number in reversed(positive):\n    negative.append(-number)\nprint(negative + [0] + positive)",
    "starter": "def signed_ticks(positive):\n    pass\n\nprint(signed_ticks([0.01, 0.1, 1]))",
    "solution": "def signed_ticks(positive):\n    negative = []\n    for number in reversed(positive):\n        negative.append(-number)\n    return negative + [0] + positive\n\nprint(signed_ticks([0.01, 0.1, 1]))",
    "expected": "[-1, -0.1, -0.01, 0, 0.01, 0.1, 1]",
    "checks": "assert signed_ticks([1, 10, 100]) == [-100, -10, -1, 0, 1, 10, 100]"
  }
]);

addFrResearchLogicPath("research-labels", "図の軸と凡例に数式を書く", [
  {
    "id": "plot-dictionary-label",
    "title": "量の記号を一つの辞書で管理し、軸と凡例に使う",
    "prior": [
      "fundamentals-research-mathtext-parser",
      "図で使う数式の文字列を読む"
    ],
    "source": "plume.plot_labels.axis_label",
    "additionalSource": "plume.plot_labels.legend_label",
    "rule": "ひとつの量に対し、記号、短い説明、単位を辞書に入れます。軸では短い説明と単位まで見せます。練習の凡例では記号だけを表示し、現行の研究コードで同じ形にするには explain=False を渡します。",
    "compare": "見本の辞書には沿岸方向の流速 U だけを入れています。研究コードは全変数の記号を一カ所に持ち、compact や explain で添える文字を切り替えます。",
    "trace": "U で辞書を読み出すと ('u', 'Alongshore velocity', 'm/s') です。u を半角ドル記号で囲んだ $u$ は、Matplotlibが数式として読む部分です。軸の結果は 'Alongshore velocity $u$ [m/s]'、凡例の結果は '$u$' です。",
    "task": "labels(rows, key) を作り、(軸ラベル, 凡例ラベル) を返してください。辞書の V から 'Cross-shore velocity $v$ [m/s]' と '$v$' を作ります。単位が空文字の場合は角括弧を付けません。",
    "hint": "symbol, name, unit = rows[key] で三つを受け取ります。legend = f'$' + symbol + '$' の形を軸にも使います。",
    "example": "rows = {'U': ('u', 'Alongshore velocity', 'm/s')}\nsymbol, name, unit = rows['U']\nlegend = f'$' + symbol + '$'\nprint(f'{name} {legend} [{unit}]')\nprint(legend)",
    "starter": "def labels(rows, key):\n    pass\n\nrows = {'V': ('v', 'Cross-shore velocity', 'm/s')}\npair = labels(rows, 'V')\nif pair is not None:\n    print(pair[0])\n    print(pair[1])",
    "solution": "def labels(rows, key):\n    symbol, name, unit = rows[key]\n    legend = f'$' + symbol + '$'\n    axis = f'{name} {legend}'\n    if unit:\n        axis += f' [{unit}]'\n    return axis, legend\n\nrows = {'V': ('v', 'Cross-shore velocity', 'm/s')}\naxis, legend = labels(rows, 'V')\nprint(axis)\nprint(legend)",
    "expected": "Cross-shore velocity $v$ [m/s]\n$v$",
    "checks": "assert labels({'U': ('u', 'Alongshore velocity', 'm/s')}, 'U') == ('Alongshore velocity $u$ [m/s]', '$u$')\nassert labels({'a': ('a', 'Ratio', '')}, 'a') == ('Ratio $a$', '$a$')"
  },
  {
    "id": "plot-explain-legend",
    "title": "凡例の記号へ短い説明を添える",
    "prior": [
      "kinaco-fr-step-plot-dictionary-label",
      "ひとつの辞書から軸と凡例の記号を作る"
    ],
    "source": "plume.plot_labels.legend_label",
    "rule": "凡例は、どの線が何の量かを見分けるための欄です。短い表示なら記号だけにし、explain=True を指定した場合は短い説明を丸括弧で添えます。",
    "compare": "軸では [m/s] のような単位を表示できます。研究コードの凡例は、説明を添える場合も記号と説明の二つを使います。",
    "trace": "記号 u に半角ドル記号を前後に付けると '$u$' です。explain が True なら、空白と丸括弧に入れた Alongshore velocity を末尾へ連結します。",
    "task": "legend_label(record, explain=False) を定義し、('u', 'Alongshore velocity', 'm/s') を渡したときの二種類の凡例を一行ずつ出します。",
    "hint": "先に '$' + symbol + '$' で記号を作ります。if explain: の内側で説明を追加します。",
    "example": "symbol, name, unit = ('v', 'Cross-shore velocity', 'm/s')\nprint('$' + symbol + '$ ' + '(' + name + ')')",
    "starter": "def legend_label(record, explain=False):\n    pass\n\nsample = ('u', 'Alongshore velocity', 'm/s')\nprint(legend_label(sample))\nprint(legend_label(sample, explain=True))",
    "solution": "def legend_label(record, explain=False):\n    symbol, name, unit = record\n    label = '$' + symbol + '$'\n    if explain:\n        label += ' (' + name + ')'\n    return label\n\nsample = ('u', 'Alongshore velocity', 'm/s')\nprint(legend_label(sample))\nprint(legend_label(sample, explain=True))",
    "expected": "$u$\n$u$ (Alongshore velocity)",
    "checks": "assert legend_label(('v', 'Cross-shore velocity', 'm/s'), True) == '$v$ (Cross-shore velocity)'"
  },
  {
    "id": "plot-compact-label",
    "title": "小さい図の軸から説明語だけを省く",
    "prior": [
      "kinaco-fr-step-plot-dictionary-label",
      "辞書から軸ラベルを作る"
    ],
    "source": "plume.plot_labels.axis_label",
    "rule": "同じ量の図を並べるとき、compact=True とすれば長い説明だけを省けます。記号と単位は同じなので、どの量をどんな単位で表示するかは読み取れます。",
    "compare": "たとえば通常の 'Alongshore velocity $u$ [m/s]' に対し、短い形は '$u$ [m/s]' です。省かれるのは先頭の Alongshore velocity と次の空白だけです。",
    "trace": "compact が True なら prefix は空文字です。そこへ '$u$' を続け、単位 m/s が空でないので ' [m/s]' を加えます。",
    "task": "axis_label(record, compact=False) で、(記号, 説明, 単位) から軸ラベルを作ってください。('u', 'Alongshore velocity', 'm/s') で通常形と、compact=True の短い形を一行ずつ表示します。",
    "hint": "先頭だけを '' if compact else name + ' ' で決めます。unit が空のときは角括弧も付けません。",
    "example": "symbol, name, unit = ('u', 'Alongshore velocity', 'm/s')\ncompact = True\nprefix = '' if compact else name + ' '\nprint(prefix + '$' + symbol + '$ [' + unit + ']')",
    "starter": "def axis_label(record, compact=False):\n    pass\n\nsample = ('u', 'Alongshore velocity', 'm/s')\nprint(axis_label(sample))\nprint(axis_label(sample, compact=True))",
    "solution": "def axis_label(record, compact=False):\n    symbol, name, unit = record\n    prefix = '' if compact else name + ' '\n    label = prefix + '$' + symbol + '$'\n    if unit:\n        label += ' [' + unit + ']'\n    return label\n\nsample = ('u', 'Alongshore velocity', 'm/s')\nprint(axis_label(sample))\nprint(axis_label(sample, compact=True))",
    "expected": "Alongshore velocity $u$ [m/s]\n$u$ [m/s]",
    "checks": "assert axis_label(('a', 'Ratio', ''), compact=True) == '$a$'\nassert axis_label(('a', 'Ratio', '')) == 'Ratio $a$'"
  }
]);

addFrResearchLogicPath("research-fr2", "Fr_2 の系列と組を比べる", [
  {
    "id": "fr2-case-groups",
    "title": "Fr_2の観測ケースを系列と組で分ける",
    "prior": [
      "fundamentals-research-itertools-groupby",
      "続く値を区間に分ける"
    ],
    "source": "plume.fr2_design.Fr2Case",
    "rule": "Fr_2 の番号1〜8は、奇数を系列A、偶数を系列Bとし、隣り合う奇数と偶数を一組にします。0は流入を変えない定常ケース const です。",
    "compare": "Aは流入を増やす時間の幅をそろえます。Bでは追加流入体積をそろえ、幅を調節します。AとBの線を図で分けると、体積をそろえたBでも変わる部分と、Aのように体積も変わる場合の差を比較できます。ケース表には振幅 A、幅 L、追加流入体積、ピーク Fr も入ります。",
    "trace": "番号3は奇数なので系列Aです。位置を0から数えるため、3から1を引いて2を作り、2 // 2 + 1 で組2になります。番号4も同じ組ですが、偶数なのでBです。",
    "task": "series_pair(number) を完成させ、(系列, 組番号) のタプルを返してください。番号0は ('const', None)、番号5は ('A', 3)、番号6は ('B', 3) です。番号5と6を順に表示します。",
    "hint": "number % 2 == 1 なら A、残りは B です。組番号は (number - 1) // 2 + 1 で求めます。",
    "example": "for number in [1, 2, 3, 4]:\n    series = 'A' if number % 2 == 1 else 'B'\n    pair = (number - 1) // 2 + 1\n    print(number, series, pair)",
    "starter": "def series_pair(number):\n    pass\n\nprint(series_pair(5))\nprint(series_pair(6))",
    "solution": "def series_pair(number):\n    if number == 0:\n        return 'const', None\n    series = 'A' if number % 2 == 1 else 'B'\n    pair = (number - 1) // 2 + 1\n    return series, pair\n\nprint(series_pair(5))\nprint(series_pair(6))",
    "expected": "('A', 3)\n('B', 3)",
    "checks": "assert series_pair(0) == ('const', None)\nassert series_pair(7) == ('A', 4)\nassert series_pair(8) == ('B', 4)"
  },
  {
    "id": "fr2-extra-volume",
    "title": "系列Aの追加流入体積を振幅と幅で求める",
    "prior": [
      "fundamentals-research-math-erf",
      "区間に入る量の補正を erf で求める"
    ],
    "source": "plume.fr2_design.Fr2Case",
    "rule": "系列Aの追加流入体積は 360 × A × L × 3600 × erf(√π × 4 / L) です。Aは振幅、Lは時間幅を時間単位で表した数です。3600は時間を秒にそろえるための数です。",
    "compare": "Lを時間で表して1回だけ3600を掛けます。erf に渡す式は、12時を中心に前後4時間の区間に入る割合を決めます。幅3時間で扱う系列Aの例です。",
    "trace": "Aが2、Lが3なら先に sqrt(pi) × 4 / 3 を作ります。erf にその値を一つ渡してから、360 × 2 × 3 × 3600 を掛けます。立方メートルで約7,769,536になります。",
    "task": "volume(amplitude, width_hours) を実装してください。A=4、L=3で求め、round で整数に丸めて、15539072 と表示します。",
    "hint": "math.erf の丸括弧に math.sqrt(math.pi) * 4 / width_hours を書きます。関数は丸める前の値を返してください。",
    "example": "import math\namplitude = 2\nwidth = 3\nratio = math.erf(math.sqrt(math.pi) * 4 / width)\nprint(round(360 * amplitude * width * 3600 * ratio))",
    "starter": "import math\n\ndef volume(amplitude, width_hours):\n    pass\n\nresult = volume(4, 3)\nif result is not None:\n    print(round(result))",
    "solution": "import math\n\ndef volume(amplitude, width_hours):\n    ratio = math.erf(math.sqrt(math.pi) * 4 / width_hours)\n    return 360 * amplitude * width_hours * 3600 * ratio\n\nprint(round(volume(4, 3)))",
    "expected": "15539072",
    "checks": "assert math.isclose(volume(2, 3), 7769536.135966213)\nassert volume(0, 3) == 0"
  },
  {
    "id": "fr2-peak",
    "title": "系列AのピークFrを背景値と振幅から見積もる",
    "prior": [
      "kinaco-fr-step-fr2-case-groups",
      "ケースの系列と組を読み取る"
    ],
    "source": "plume.fr2_design.Fr2Case",
    "rule": "系列Aでは、パルスの中心で背景の流速に振幅A倍の流速を足します。他の条件を同じとする見積もりでは、ピークFrも背景Frの (1 + A) 倍です。",
    "compare": "背景Frは流入を増やす前のフルード数です。幅Lは変化が続く時間に関係しますが、ここで計算するのは流入が一番強い時点の高さです。系列Bの表は、指定したピークFrから必要な振幅を逆に決めます。",
    "trace": "背景Frが0.1、振幅が2なら、もとの1と増えた2を足して倍率3です。0.1 × 3 の結果を小数点以下2桁で表示すると0.30です。",
    "task": "peak_fr(background, amplitude) を作ってください。背景Frが0.12で振幅4なら、0.60と表示します。関数は丸める前の数を返し、最後の表示だけを小数点以下2桁にします。",
    "hint": "背景値に (1 + amplitude) を掛けます。f文字列の :.2f は表示だけを小数点以下2桁にします。",
    "example": "background = 0.1\namplitude = 2\npeak = background * (1 + amplitude)\nprint(f'{peak:.2f}')",
    "starter": "def peak_fr(background, amplitude):\n    pass\n\npeak = peak_fr(0.12, 4)\nif peak is not None:\n    print(f'{peak:.2f}')",
    "solution": "def peak_fr(background, amplitude):\n    return background * (1 + amplitude)\n\npeak = peak_fr(0.12, 4)\nprint(f'{peak:.2f}')",
    "expected": "0.60",
    "checks": "assert peak_fr(0.5, 0) == 0.5\nassert peak_fr(0.5, 2) == 1.5"
  },
  {
    "id": "fr2-phase",
    "title": "流入のピークからの距離を幅で割って比べる",
    "prior": [
      "fundamentals-true-division",
      "引き算と割り算で割合を求める"
    ],
    "source": "plume.fr2_design.Fr2Case.phase",
    "rule": "時間幅が違うケースを比べるには、観測時刻からピーク時刻12を引き、各ケースの幅で割ります。この値を位相と呼びます。",
    "compare": "開始から15時間経った時点を、幅3時間のケースで見ると位相は1です。幅6時間なら同じ時点でも0.5です。定常ケースにはパルスの幅がないので、研究コードは None を返します。",
    "trace": "時刻9から12を引くと-3です。幅3で割ると-1.0になるので、ピークの手前に幅一つ分の位置と分かります。",
    "task": "phase(hours, width) を実装し、width が None なら None、それ以外なら (hours - 12) / width を返します。時刻6、12、18を幅6で調べて順に表示してください。",
    "hint": "引き算を括弧で囲みます。width の有無は is None で調べます。",
    "example": "for hours in [9, 12, 15]:\n    print((hours - 12) / 3)",
    "starter": "def phase(hours, width):\n    pass\n\nfor hours in [6, 12, 18]:\n    print(phase(hours, 6))",
    "solution": "def phase(hours, width):\n    if width is None:\n        return None\n    return (hours - 12) / width\n\nfor hours in [6, 12, 18]:\n    print(phase(hours, 6))",
    "expected": "-1.0\n0.0\n1.0",
    "checks": "assert phase(15, 3) == 1\nassert phase(15, 6) == 0.5\nassert phase(15, None) is None"
  },
  {
    "id": "fr2-pair-metrics",
    "title": "偶数ケースと奇数ケースの差・比を求める",
    "prior": [
      "fundamentals-test-none",
      "欠けている値を None で表す"
    ],
    "source": "plume.fr2_summary.pair_metrics",
    "rule": "各組は偶数ケースの値から奇数ケースの値を引き、偶数ケースの値を奇数ケースの値で割ります。奇数側が0なら差は計算できますが、比には答えがありません。どちらかに保存がないときは、差と比の両方を未定義にします。",
    "compare": "研究コードは使えない数を NaN で表し、時刻の端点が合わないなどの理由も記録します。この練習の None は、答えがないことを表す値です。",
    "trace": "奇数側が2、偶数側が6なら差4、比3.0です。奇数側が0、偶数側が4なら差4です。比は4を0で割るので計算せず、理由を残します。",
    "task": "metrics(odd, even) を実装してください。(差, 比, 理由) を返します。片方が None、奇数が0、通常の三つを区別します。(2, 6)、(0, 4)、(None, 3) を順に表示してください。",
    "hint": "先に None を判定し、差を求めた後で odd == 0 を判定してから割ります。",
    "example": "odd = 2\neven = 6\nprint(even - odd, even / odd)",
    "starter": "def metrics(odd, even):\n    pass\n\nfor odd, even in [(2, 6), (0, 4), (None, 3)]:\n    print(metrics(odd, even))",
    "solution": "def metrics(odd, even):\n    if odd is None or even is None:\n        return None, None, '片方のケースが未保存'\n    difference = even - odd\n    if odd == 0:\n        return difference, None, '奇数ケースの値が0のため比は未定義'\n    return difference, even / odd, ''\n\nfor odd, even in [(2, 6), (0, 4), (None, 3)]:\n    print(metrics(odd, even))",
    "expected": "(4, 3.0, '')\n(4, None, '奇数ケースの値が0のため比は未定義')\n(None, None, '片方のケースが未保存')",
    "checks": "assert metrics(3, 0) == (-3, 0.0, '')\nassert metrics(3, None)[2] == '片方のケースが未保存'"
  },
  {
    "id": "fr2-constant-difference",
    "title": "同じ開始・終了時刻の定常ケースを引く",
    "prior": [
      "fundamentals-dict-membership",
      "同じ時刻の記録があるか調べる"
    ],
    "source": "plume.fr2_summary.freshwater_time_difference",
    "rule": "パルスを加えたケースの値から、開始と終了が両方同じ定常ケースの値を引きます。時刻が違う行同士を、行番号だけを見て引くと、自然な時間変化まで混ざります。",
    "compare": "研究コードはファイルの記録から両端の時刻が同じ基準値を取り出し、淡水量の差を列に残します。練習では定常ケースを辞書にします。同じ間隔の記録がなければ None を残します。",
    "trace": "(0, 10) の測定が9で定常ケースが7なら差は2です。(0, 20) の定常ケースが無ければ、終了だけが等しい (10, 20) の値を使わず None を保存します。",
    "task": "changes(readings, reference) を作り、入力の順で (時刻の組, 差) を返します。観測 [((0, 10), 9), ((0, 20), 12), ((0, 30), 5)] と基準 {(0, 10): 7, (10, 20): 8, (0, 30): 6} の結果を表示してください。",
    "hint": "for hour, value in readings: で読み、hour in reference が成り立つときだけ差を計算します。",
    "example": "reference = {(0, 10): 7, (10, 20): 8, (0, 30): 6}\nhour, value = (0, 10), 9\nprint(value - reference[hour])",
    "starter": "def changes(readings, reference):\n    pass\n\nprint(changes([((0, 10), 9), ((0, 20), 12), ((0, 30), 5)], {(0, 10): 7, (10, 20): 8, (0, 30): 6}))",
    "solution": "def changes(readings, reference):\n    result = []\n    for hour, value in readings:\n        delta = value - reference[hour] if hour in reference else None\n        result.append((hour, delta))\n    return result\n\nprint(changes([((0, 10), 9), ((0, 20), 12), ((0, 30), 5)], {(0, 10): 7, (10, 20): 8, (0, 30): 6}))",
    "expected": "[((0, 10), 2), ((0, 20), None), ((0, 30), -1)]",
    "checks": "assert changes([((0, 3), 4), ((0, 2), 6)], {(0, 2): 2, (1, 3): 0}) == [((0, 3), None), ((0, 2), 4)]\nassert changes([], {}) == []"
  }
]);

addFrResearchLogicPath("research-base", "低塩分の上層の下端を求める", [
  {
    "id": "salinity-first-crossing",
    "title": "表面とつながる低塩分の層を見つける",
    "prior": [
      "fundamentals-break-loop",
      "条件に達した所で for を抜ける"
    ],
    "source": "plume.salinity_interface.plume_base",
    "rule": "上から塩分を読み、表面とつながる塩分32未満の層だけを数えます。初めて塩分32以上になった位置で止まります。32ちょうども境界の判定に入ります。",
    "compare": "研究コードは表面が32以上なら厚さ0とし、海底まで薄い水が続けば下端を海底にします。ここではまず、水面から追ったときに境界を挟む二つの層の位置を選びます。",
    "trace": "上から [30, 31, 32, 29] なら、30と31はつながる層に入ります。32の位置2で止まり、次の29は既に32を挟んだ深い位置なので入りません。境界を挟む位置は1と2です。",
    "task": "crossing(values) を完成させてください。表面が32未満なら、最初に32以上になる位置と、その一つ上の位置を (上, 下) の順で返します。表面が32以上、または全部が32未満なら None とします。[31, 35, 30] で (0, 1) を表示します。",
    "hint": "先頭を調べてから、位置1から末尾まで for で進みます。条件に合ったら直ちに return (index - 1, index) と書きます。",
    "example": "values = [30, 31, 32, 29]\nfor index in range(1, len(values)):\n    if values[index] >= 32:\n        print((index - 1, index))\n        break",
    "starter": "def crossing(values):\n    pass\n\nprint(crossing([31, 35, 30]))",
    "solution": "def crossing(values):\n    if not values or values[0] >= 32:\n        return None\n    for index in range(1, len(values)):\n        if values[index] >= 32:\n            return index - 1, index\n    return None\n\nprint(crossing([31, 35, 30]))",
    "expected": "(0, 1)",
    "checks": "assert crossing([30, 31, 32, 29]) == (1, 2)\nassert crossing([34, 31, 30]) is None\nassert crossing([29, 31]) is None"
  },
  {
    "id": "salinity-base-depth",
    "title": "上下二点に挟まれた塩分32の深さを求める",
    "prior": [
      "kinaco-fr-step-salinity-first-crossing",
      "境界の上と下で使う二つの層を決める"
    ],
    "source": "plume.salinity_interface.plume_base",
    "rule": "境界を挟む二点の間を、塩分が一定の割合で変わると考えて補います。下の塩分から32までの差を、下と上の塩分の差で割ると、下の点から上へ進む割合になります。",
    "compare": "研究では、表面とつながった低塩分の層の直下にある有効値を使います。ここでは上下二点を先に選び、位置を補う一つの式を練習します。",
    "trace": "下が -1.5 m、塩分34、上が -0.5 m、塩分30なら、割合は (34 - 32) / (34 - 30) = 0.5 です。深さの差1 mの半分を下の位置に足し、答えは -1.0 m です。",
    "task": "base_depth(below_z, below_s, above_z, above_s) を完成させ、深さを返してください。下が -3 m と34、上が -1 m と30 のとき、-2.0 m を表示します。",
    "hint": "最初に fraction = (below_s - 32) / (below_s - above_s) を求め、次に下の深さへ fraction * (above_z - below_z) を足します。",
    "example": "below_z, below_s = -1.5, 34\nabove_z, above_s = -0.5, 30\nfraction = (below_s - 32) / (below_s - above_s)\nprint(below_z + fraction * (above_z - below_z))",
    "starter": "def base_depth(below_z, below_s, above_z, above_s):\n    pass\n\nprint(base_depth(-3, 34, -1, 30))",
    "solution": "def base_depth(below_z, below_s, above_z, above_s):\n    fraction = (below_s - 32) / (below_s - above_s)\n    return below_z + fraction * (above_z - below_z)\n\nprint(base_depth(-3, 34, -1, 30))",
    "expected": "-2.0",
    "checks": "assert base_depth(-1.5, 34, -0.5, 30) == -1.0\nassert base_depth(-1.5, 32, -0.5, 30) == -1.5"
  },
  {
    "id": "salinity-base-status",
    "title": "表面から続く層の下端を水面・層の間・海底で区別する",
    "prior": [
      "kinaco-fr-step-salinity-base-depth",
      "上下二点から境界の深さを計算する"
    ],
    "source": "plume.salinity_interface.plume_base",
    "rule": "表面がすでに32以上なら、低塩分の層は厚さ0です。表面から海底まで全部が32未満なら、下端は海底です。途中で初めて32以上になる場合だけ、上下二点で下端を補います。",
    "compare": "研究コードの classify=True は、厚さ0を EMPTY、海底で終わる場合を BED、途中の境界を INTERFACE として返します。また陸地、欠測などの状態も別に扱います。この練習では全層が水で、全ての塩分が測れている列だけを受け取ります。",
    "trace": "上から [30, 34, 29] を読むと、表面の30は32未満で、二つ目の34は32以上です。なので INTERFACE です。下の29は途中の34を挟んでいるので、境界を海底へ移しません。",
    "task": "state(values) を完成させてください。[34, 29]、[30, 31]、[30, 34, 29] の順に渡し、EMPTY、BED、INTERFACE を別々の行に表示します。",
    "hint": "先頭を見る条件を最初に書きます。次に2層目以降をループし、32以上を見つけたときだけ INTERFACE を返します。",
    "example": "values = [30, 34, 29]\nprint(values[0] < 32)\nprint(values[1] >= 32)",
    "starter": "def state(values):\n    pass\n\nfor values in ([34, 29], [30, 31], [30, 34, 29]):\n    print(state(values))",
    "solution": "def state(values):\n    if values[0] >= 32:\n        return 'EMPTY'\n    for salinity in values[1:]:\n        if salinity >= 32:\n            return 'INTERFACE'\n    return 'BED'\n\nfor values in ([34, 29], [30, 31], [30, 34, 29]):\n    print(state(values))",
    "expected": "EMPTY\nBED\nINTERFACE",
    "checks": "assert state([32, 29]) == 'EMPTY'\nassert state([31, 32, 29]) == 'INTERFACE'\nassert state([31]) == 'BED'"
  }
]);
