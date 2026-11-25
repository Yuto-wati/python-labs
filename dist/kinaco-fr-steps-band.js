kinacoLesson(kinacoFr, "fr-step-band-crossing", "Fr｜上下の塩分が基準をまたぐか調べる", "上下の塩分を基準の両側に分け、別の側にあるときに境界と判定する",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=fundamentals-conditions">数の比較と真偽値</a>、<a href="index.html?lesson=kinaco-mask">有限な値を確かめる方法</a>。</p><p>塩分を表す2個の数を上下の順で受け取ります。基準が32なら、32以下を一方の組、32より大きい値をもう一方の組に入れます。ちょうど32は「以下」に入れます。上下が違う組に入ると、2つの位置の間を塩分の境界として記録します。</p>',
  "<table><thead><tr><th>下の塩分</th><th>上の塩分</th><th>組の違いと結果</th></tr></thead><tbody><tr><td>31.0</td><td>33.0</td><td>下は32以下、上は32より大きいので <code>True</code>。</td></tr><tr><td>34.0</td><td>32.0</td><td>下は32より大きく、上は32以下なので <code>True</code>。向きが逆でも境界です。</td></tr><tr><td>31.0</td><td>32.0</td><td>上下とも32以下なので <code>False</code>。</td></tr><tr><td>NaN</td><td>33.0</td><td>下の値が分からないので <code>False</code>。この区間を境界の集計に使いません。</td></tr></tbody></table><p>例題の <code>lower_small</code> と <code>upper_small</code> は「その位置の塩分が基準以下なら真」という名前です。<code>lower_small != upper_small</code> は2つの真偽値が異なるかを調べます。1組目は <code>True != False</code> なので <code>True</code> を表示します。</p>",
  "crosses_threshold(lower, upper, threshold) を書いてください。有限な lower と upper が基準の別々の側にあるとき True、同じ側にあるか片方でも有限でなければ False を返します。基準30のとき、(29.0, 30.0) は False、(30.0, 31.0) と (34.0, 30.0) は True です。",
  "先に np.isfinite で上下を確認します。両方が有限なら、lower <= threshold と upper <= threshold の結果を != で比べてください。", {
    fixture: "import numpy as np",
    example: `threshold = 32.0
for lower, upper in [(31.0, 33.0), (34.0, 32.0), (31.0, 32.0), (np.nan, 33.0)]:
    if np.isfinite(lower) and np.isfinite(upper):
        lower_small = lower <= threshold
        upper_small = upper <= threshold
        print(lower_small != upper_small)
    else:
        print(False)`,
    starter: `def crosses_threshold(lower, upper, threshold):
    # 基準以下の組を決め、上下が別の組なら True を返す
    pass

print(crosses_threshold(29.0, 30.0, 30.0))
print(crosses_threshold(30.0, 31.0, 30.0))
print(crosses_threshold(34.0, 30.0, 30.0))`,
    solution: `def crosses_threshold(lower, upper, threshold):
    if not (np.isfinite(lower) and np.isfinite(upper)):
        return False
    lower_small = lower <= threshold
    upper_small = upper <= threshold
    return bool(lower_small != upper_small)

print(crosses_threshold(29.0, 30.0, 30.0))
print(crosses_threshold(30.0, 31.0, 30.0))
print(crosses_threshold(34.0, 30.0, 30.0))`,
    checks: `assert crosses_threshold(29.0, 30.0, 30.0) is False, "基準と等しい値を「基準以下」に入れます"
assert crosses_threshold(30.0, 31.0, 30.0) is True, "下が基準以下、上が基準より大きい組です"
assert crosses_threshold(34.0, 30.0, 30.0) is True, "大きい値が下にある場合も境界です"
assert crosses_threshold(27.0, np.nan, 28.0) is False
assert crosses_threshold(27.0, np.inf, 28.0) is False
assert crosses_threshold(32.0, 32.0, 32.0) is False`
  });

kinacoLesson(kinacoFr, "fr-step-band-positions", "Fr｜境界の行と列を別々に取り出す",
  "行番号と列番号を同じ順で残し、対応する場所を選ぶ",
  "<p><strong>先に使う知識</strong> <a href='index.html?lesson=kinaco-fr-step-band-crossing'>塩分の境界を真偽値で表す方法</a>と<a href='index.html?lesson=kinaco-shape'>行と列で位置を表す方法</a>です。境界を記録した <code>boundary</code> が <code>[[False, True], [True, False]]</code> なら、位置 <code>[0, 1]</code> と <code>[1, 0]</code> が <code>True</code> です。</p>",
  "<p><code>rows, columns = np.nonzero(boundary)</code> は、行番号の並び <code>[0, 1]</code> と、列番号の並び <code>[1, 0]</code> を順に返します。先頭どうしを合わせると <code>[0, 1]</code>、2番目どうしは <code>[1, 0]</code> です。<code>flux[rows, columns]</code> はこの2か所を読むので、<code>flux = [[2., 4.], [8., 16.]]</code> なら <code>[4.0, 8.0]</code> です。帯を上や下に広げるときは行番号だけを変え、同じ列の番号を保ちます。</p>",
  "boundary_positions(boundary) で、True の位置の行番号と列番号を順に返してください。[[False, False, True], [True, False, True]] では、行が [0, 1, 1]、列が [2, 0, 2] です。",
  "np.nonzero に boundary を渡します。1番目の戻り値が行番号、2番目が対応する列番号です。", {
    fixture: "import numpy as np\n",
    example: `boundary = np.array([[False, True], [True, False]])
flux = np.array([[2., 4.], [8., 16.]])
rows, columns = np.nonzero(boundary)
print(rows.tolist())
print(columns.tolist())
print(flux[rows, columns].tolist())`,
    starter: `def boundary_positions(boundary):
    pass

boundary = np.array([[False, False, True], [True, False, True]])`,
    solution: `def boundary_positions(boundary):
    return np.nonzero(boundary)

boundary = np.array([[False, False, True], [True, False, True]])
rows, columns = boundary_positions(boundary)
print(rows.tolist())
print(columns.tolist())`,
    checks: `boundary = np.array([[False, False, True], [True, False, True]])
rows, columns = boundary_positions(boundary)
assert rows.tolist() == [0, 1, 1]
assert columns.tolist() == [2, 0, 2]
rows, columns = boundary_positions(np.array([[True], [False], [True]]))
assert rows.tolist() == [0, 2] and columns.tolist() == [0, 0]
rows, columns = boundary_positions(np.zeros((2, 2), dtype=bool))
assert rows.tolist() == columns.tolist() == [], "境界がなければ番号もありません"`
  });

kinacoLesson(kinacoFr, "fr-step-band-width", "Fr｜境界の上下から指定した行を選ぶ", "境界の行を中心に、配列の中にある上下の行を得る",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=fundamentals-iteration">rangeと繰り返し</a>、<a href="index.html?lesson=fundamentals-indexing">0から始まる行番号</a>。<a href="index.html?lesson=kinaco-fr-step-band-crossing">境界の判定</a>は済んでいるものとして、その行番号を受け取ります。</p><p>この解析の幅は行の数です。境界が行0で幅1なら、境界の行0とその前後の行−1・1が候補です。行の数を <code>n_rows</code> とすると、選べるのは0以上、<code>n_rows</code> より小さい番号です。たとえば3行なら行0・1・2が実在します。</p>',
  "<table><thead><tr><th>例題のコード</th><th>この入力で起きること</th></tr></thead><tbody><tr><td><code>range(row - width, row + width + 1)</code></td><td>境界の行が0、幅が1なので <code>range(-1, 2)</code> になります。2に達する手前で止まるので、候補は−1・0・1です。</td></tr><tr><td><code>0 &lt;= candidate &lt; n_rows</code></td><td><code>n_rows</code> は3です。−1だけが0未満なので飛ばし、0と1だけを追加します。</td></tr><tr><td><code>print(selected)</code></td><td><code>[0, 1]</code> が表示されます。Pythonで負の添字を使うと末尾を指せるため、今回の目的では範囲を先に明示して選びます。</td></tr></tbody></table>",
  "band_rows(row, width, n_rows) を書いてください。整数の幅 width は0以上とします。境界の行 row と上下 width 行までの候補を調べ、0以上 n_rows 未満の行番号を昇順のリストで返します。band_rows(3, 2, 4) は [1, 2, 3]、band_rows(2, 0, 4) は [2] です。",
  "候補は row - width から row + width までです。range の右端は含まれないので最後に1を足します。", {
    example: `row = 0
width = 1
n_rows = 3
selected = []
for candidate in range(row - width, row + width + 1):
    if 0 <= candidate < n_rows:
        selected.append(candidate)
print(selected)`,
    starter: `def band_rows(row, width, n_rows):
    # 実在する行番号だけをリストに入れて返す
    pass

print(band_rows(3, 2, 4))
print(band_rows(2, 0, 4))`,
    solution: `def band_rows(row, width, n_rows):
    selected = []
    for candidate in range(row - width, row + width + 1):
        if 0 <= candidate < n_rows:
            selected.append(candidate)
    return selected

print(band_rows(3, 2, 4))
print(band_rows(2, 0, 4))`,
    checks: `assert band_rows(3, 2, 4) == [1, 2, 3], "4行あるので行4と5は範囲外です"
assert band_rows(2, 0, 4) == [2], "幅0では境界の行を選びます"
assert band_rows(0, 8, 4) == [0, 1, 2, 3], "上下両方の端を確認します"
assert band_rows(2, 1, 6) == [1, 2, 3], "前後で同じ数の行を選びます"`
  });

kinacoLesson(kinacoFr, "fr-step-band-union", "Fr｜複数の帯に入る行を一度だけ選ぶ", "行ごとに一つの真偽値を持たせ、帯の重なりを一か所として記録する",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=fundamentals-indexing">リストの指定した位置を読む・書く</a>、<a href="index.html?lesson=kinaco-fr-step-band-width">各境界の幅から行を選ぶ</a>。</p><p>境界が2つ近くにあると、同じ行が両方の帯に入ることがあります。各行の状態を真偽値1つで記録します。選んだ行には <code>True</code> を入れます。同じ場所にもう一度 <code>True</code> を入れても、その行の印は1つです。</p>',
  "<table><thead><tr><th>段階</th><th>行0・1・2・3の印</th></tr></thead><tbody><tr><td>4行の初期状態</td><td><code>[False, False, False, False]</code></td></tr><tr><td>最初の帯 <code>[0, 1]</code> を記録</td><td><code>[True, True, False, False]</code></td></tr><tr><td>次の帯 <code>[1, 2]</code> を記録</td><td><code>[True, True, True, False]</code>。2回選んだ行1も印は1つです。</td></tr></tbody></table><p><code>[False] * n_rows</code> の <code>n_rows</code> に4が入ると、最初は <code>False</code> が4個並びます。<code>band[row] = True</code> で、その行番号の位置だけが <code>True</code> になります。例題の表示は <code>[True, True, True, False]</code> です。</p>",
  "mark_band(n_rows, bands) を書いてください。n_rows 個の真偽値を返し、bands に含まれる行番号の位置を True にします。行番号は範囲内です。mark_band(5, [[1, 2], [2, 3]]) は [False, True, True, True, False]。mark_band(3, []) は [False, False, False] です。",
  "最初は全行を False にします。外側の for で帯を取り出し、内側の for で各行の印に True を入れます。", {
    example: `n_rows = 4
bands = [[0, 1], [1, 2]]
band = [False] * n_rows
for rows in bands:
    for row in rows:
        band[row] = True
    print(band)`,
    starter: `def mark_band(n_rows, bands):
    # 各行に印を一つ置き、一度でも選んだ行を True にする
    pass

print(mark_band(5, [[1, 2], [2, 3]]))
print(mark_band(3, []))`,
    solution: `def mark_band(n_rows, bands):
    band = [False] * n_rows
    for rows in bands:
        for row in rows:
            band[row] = True
    return band

print(mark_band(5, [[1, 2], [2, 3]]))
print(mark_band(3, []))`,
    checks: `assert mark_band(5, [[1, 2], [2, 3]]) == [False, True, True, True, False]
assert mark_band(3, []) == [False, False, False], "帯がなければ印を付けません"
assert mark_band(4, [[0, 2], [0, 3], [0]]) == [True, False, True, True]
assert mark_band(0, []) == []`
  });

kinacoLesson(kinacoFr, "fr-step-band-signed-sum", "Fr｜選んだ行のフラックスを符号付きで足す", "選んだ行の値を、上下の向きが分かる符号を保ったまま足す",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=fundamentals-numbers">負の数と足し算</a>、<a href="index.html?lesson=kinaco-fr-step-band-union">選んだ行を真偽値で記録する</a>。</p><p>フラックスの列には、上向きに運ばれる量が正、下向きに運ばれる量が負で入っています。選んだ行を足すと、上向きと下向きが互いに打ち消し合った後の量が分かります。この段階では選んだ値がすべて有限とします。</p>',
  "<table><thead><tr><th>行番号</th><th>値と印</th><th><code>total</code> の変化</th></tr></thead><tbody><tr><td>0</td><td><code>2.0</code> と <code>True</code></td><td><code>0.0 + 2.0 = 2.0</code></td></tr><tr><td>1</td><td><code>-5.0</code> と <code>True</code></td><td><code>2.0 + (-5.0) = -3.0</code></td></tr><tr><td>2</td><td><code>1.0</code> と <code>True</code></td><td><code>-3.0 + 1.0 = -2.0</code></td></tr><tr><td>3</td><td><code>99.0</code> と <code>False</code></td><td>足さないので <code>-2.0</code>。</td></tr></tbody></table><p><code>values[row]</code> と <code>band[row]</code> は同じ行の値と印です。印が真の行だけを足すので、表示は <code>-2.0</code> です。これは行の値の和です。層の厚さを掛けた積分をするときは別の計算になります。</p>",
  "sum_band(values, band) を書いてください。2つのリストは同じ長さで、values に有限な数、band に各行を選ぶ真偽値が入ります。True の場所の値だけを符号付きで足してください。[6.0, -2.0, -8.0, 40.0] と [True, True, True, False] を渡した場合、戻り値は -4.0 です。",
  "total を0.0から始め、band[row] が True の場合だけ values[row] を足してください。", {
    example: `values = [2.0, -5.0, 1.0, 99.0]
band = [True, True, True, False]
total = 0.0
for row in range(len(values)):
    if band[row]:
        total = total + values[row]
print(total)`,
    starter: `def sum_band(values, band):
    # 選んだ行の値をそのまま足す
    pass

print(sum_band([6.0, -2.0, -8.0, 40.0], [True, True, True, False]))`,
    solution: `def sum_band(values, band):
    total = 0.0
    for row in range(len(values)):
        if band[row]:
            total = total + values[row]
    return total

print(sum_band([6.0, -2.0, -8.0, 40.0], [True, True, True, False]))`,
    checks: `assert sum_band([6.0, -2.0, -8.0, 40.0], [True, True, True, False]) == -4.0
assert sum_band([4.0, 20.0, -4.0], [True, False, True]) == 0.0
assert sum_band([6.0, -8.0, 2.0], [False, False, True]) == 2.0
assert sum_band([], []) == 0.0`
  });

kinacoLesson(kinacoFr, "fr-step-band-missing", "Fr｜選んだ行に欠測があれば列の結果をNaNにする", "選んだ行に非有限な値が1つでもある列では、部分和を結果にしない",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=kinaco-mask">NaNと無限大、np.isfinite</a>、<a href="index.html?lesson=kinaco-fr-step-band-signed-sum">選んだ行の符号付き和</a>。</p><p>帯の中で1行の値が不明なら、その行が加わった後の和も不明です。たとえば帯に <code>2.0</code> と <code>NaN</code> があると、分かっている分の部分和は <code>2.0</code> ですが、帯全体の結果には <code>NaN</code> を使います。帯の外の値は今回の和に入る予定がないので、外にある <code>NaN</code> は判定に使いません。</p>',
  "<table><thead><tr><th>例題のコード</th><th>この入力で起きること</th></tr></thead><tbody><tr><td><code>band[row]</code></td><td>行0と行1は <code>True</code>。行2は <code>False</code>。</td></tr><tr><td><code>not np.isfinite(values[row])</code></td><td>行0の <code>2.0</code> は有限なのでこの式は <code>False</code>。行1の <code>NaN</code> は有限でないので <code>True</code>。</td></tr><tr><td><code>result = np.nan</code></td><td>行1は選んだ行で、値も有限ではありません。列の結果を <code>NaN</code> にします。出力欄には <code>nan</code> が出ます。</td></tr></tbody></table><p>ここでは、有限な値だけを足した部分和 <code>subtotal</code> は引数で受け取ります。演習では部分和を使えるかどうかを決めます。</p>",
  "require_finite_band(values, band, subtotal) を書いてください。True の行に NaN や無限大が1つでもあれば np.nan、それ以外なら部分和 subtotal を返します。値 [4.0, NaN, -1.0] で印が [True, False, True]、部分和が3.0なら、結果は3.0です。同じ値で印が [True, True, True] なら結果はnanです。",
  "各行で band[row] が True かを先に見ます。その行が選ばれ、値が有限でなければ return np.nan でその場で終えます。", {
    fixture: "import numpy as np",
    example: `values = [2.0, np.nan, 7.0]
band = [True, True, False]
subtotal = 2.0
result = subtotal
for row in range(len(values)):
    if band[row] and not np.isfinite(values[row]):
        result = np.nan
print(result)`,
    starter: `def require_finite_band(values, band, subtotal):
    # 選んだ行が欠測していれば、部分和は使わない
    pass

print(require_finite_band([4.0, np.nan, -1.0], [True, False, True], 3.0))
print(require_finite_band([4.0, np.nan, -1.0], [True, True, True], 3.0))`,
    solution: `def require_finite_band(values, band, subtotal):
    for row in range(len(values)):
        if band[row] and not np.isfinite(values[row]):
            return np.nan
    return subtotal

print(require_finite_band([4.0, np.nan, -1.0], [True, False, True], 3.0))
print(require_finite_band([4.0, np.nan, -1.0], [True, True, True], 3.0))`,
    checks: `assert require_finite_band([4.0, np.nan, -1.0], [True, False, True], 3.0) == 3.0
assert np.isnan(require_finite_band([4.0, np.nan, -1.0], [True, True, True], 3.0))
assert np.isnan(require_finite_band([3.0, -np.inf], [True, True], 3.0))
assert require_finite_band([7.0, np.inf, -7.0], [True, False, True], 0.0) == 0.0`
  });

kinacoLesson(kinacoFr, "fr-step-band-empty", "Fr｜境界のない列と合計が0の列を区別する", "合計とは別に境界の有無を使い、帯の無い列をNaNにする",
  '<p><strong>先に使う知識</strong> <a href="index.html?lesson=fundamentals-conditions">真偽値を条件にする方法</a>、<a href="index.html?lesson=kinaco-fr-step-band-crossing">塩分が基準をまたぐ条件</a>、<a href="index.html?lesson=kinaco-fr-step-band-signed-sum">符号付きの和</a>。</p><p>集計を0.0から始めると、何も足していない場合も、足した値が打ち消し合った場合も、途中の合計は0.0です。この2つを見分けるため、境界が1つでもあったかを <code>has_crossing</code> という真偽値で別に持ちます。</p>',
  "<table><thead><tr><th>列にあったもの</th><th>関数へ渡す値</th><th>列の最終結果</th></tr></thead><tbody><tr><td>帯に <code>4.0</code> と <code>-4.0</code></td><td><code>has_crossing = True</code>、<code>total = 0.0</code></td><td>実際に足した値の和なので <code>0.0</code>。</td></tr><tr><td>境界が1つも無い</td><td><code>has_crossing = False</code>、<code>total = 0.0</code></td><td>足す対象が無いので <code>NaN</code>。</td></tr></tbody></table><p>例題では両方とも <code>total</code> に <code>0.0</code> が入ります。<code>if has_crossing:</code> に <code>True</code> が入る1回目は <code>0.0</code>、<code>False</code> が入る2回目は <code>nan</code> を表示します。</p>",
  "keep_boundary_total(has_crossing, total) を書いてください。has_crossing が True のときは受け取った total をそのまま返し、False のときは np.nan を返します。keep_boundary_total(True, -2.0) は -2.0、keep_boundary_total(True, 0.0) は 0.0、keep_boundary_total(False, 0.0) は nan です。",
  "合計の数を条件に入れず、has_crossing の真偽値で決めてください。", {
    fixture: "import numpy as np",
    example: `for has_crossing, total in [(True, 0.0), (False, 0.0)]:
    if has_crossing:
        print(total)
    else:
        print(np.nan)`,
    starter: `def keep_boundary_total(has_crossing, total):
    # 境界の有無から、合計を返すか決める
    pass

print(keep_boundary_total(True, -2.0))
print(keep_boundary_total(True, 0.0))
print(keep_boundary_total(False, 0.0))`,
    solution: `def keep_boundary_total(has_crossing, total):
    if has_crossing:
        return total
    return np.nan

print(keep_boundary_total(True, -2.0))
print(keep_boundary_total(True, 0.0))
print(keep_boundary_total(False, 0.0))`,
    checks: `assert keep_boundary_total(True, -2.0) == -2.0
assert keep_boundary_total(True, 0.0) == 0.0, "打ち消し合って0になる場合は0です"
assert np.isnan(keep_boundary_total(False, 0.0)), "境界が無い場合はNaNです"
assert np.isnan(keep_boundary_total(True, np.nan)), "帯の欠測から来たNaNはそのまま返します"`
  });
