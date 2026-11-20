const beginnerTransformGuides = Object.create(null);

function describeTransform(name, purpose, inputs, result, pitfalls, source, expected) {
  beginnerTransformGuides["numpy." + name] = {
    purpose, inputs, result, pitfalls, example: "import numpy as np\n" + source, expected
  };
}

describeTransform("fft.fft",
  "等間隔に取った数値を、周波数ごとの係数へ変換します。周期を持つ信号では、対応する周波数の係数が大きくなります。",
  [["a", "変換する数値列。実数または複素数です。"], ["n / axis", "変換に使う点数と時間を並べた軸です。n が入力より短い場合は切り詰め、長い場合は末尾を0で埋めます。"], ["norm / out", "係数の正規化と、対応版で結果を書き込む配列です。"]],
  "変換した軸の長さが n の複素数配列です。正の周波数と負の周波数を含みます。",
  ["添字を周波数に直すときは fftfreq を使います。", "絶対値は周期の強さを比べる目安ですが、元の振幅へ戻すには点数や正規化も考えます。"],
  "signal = [1, 0, -1, 0]\nprint(np.abs(np.fft.fft(signal)).tolist())", "[0.0, 2.0, 0.0, 2.0]。一定のレベルを表す先頭の係数は0です。");

describeTransform("fft.ifft",
  "fft で得た周波数の係数から、時間など元の軸に沿った値へ戻します。",
  [["a", "fft が返す順番で並べた周波数の係数です。"], ["n / axis", "復元する長さと対象の軸です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "時間など元の軸に沿う複素数配列です。",
  ["fftshift で順番を変えた係数は、ifftshift で戻してから使います。", "元の入力が実数でも丸めによる微小な虚部が出ることがあります。"],
  "signal = np.array([2., 5., 2., 5.])\nrestored = np.fft.ifft(np.fft.fft(signal))\nprint(np.allclose(signal, restored), restored.real.tolist())", "True [2.0, 5.0, 2.0, 5.0]");

describeTransform("fft.irfft",
  "実数の信号を rfft で変換した結果から、実数の信号を復元します。",
  [["a", "rfft が返した0以上の周波数に対応する係数です。"], ["n", "復元する信号の長さです。元が奇数なら必ず元の長さを指定します。"], ["axis / norm / out", "復元する軸、正規化、対応版で結果を書き込む配列です。"]],
  "時間などが並ぶ元の軸へ復元した実数配列です。",
  ["n を省くと結果の長さは既定で 2 * (係数の個数 - 1) です。", "rfft との往復では正規化の指定を合わせます。"],
  "a = np.array([1., 2., 3., 4., 5.])\nb = np.fft.rfft(a)\nprint(b.size, np.fft.irfft(b).size, np.allclose(a, np.fft.irfft(b, n=a.size)))", "3 4 True。元は5点なので n=5 が必要です。");

describeTransform("fft.fftfreq",
  "fft の各係数が何の周波数に対応するか、同じ順番で数値にします。",
  [["n", "変換した信号の点数です。"], ["d", "点間隔です。秒で指定すると周波数はヘルツです。"], ["device", "対応版の機器指定です。指定できる値は 'cpu' です。"]],
  "fft の係数と同じ長さの周波数の配列です。0、正の周波数、負の周波数の順に並びます。",
  ["元の点間隔を省略すると、単位は添字1個あたりになります。", "正負が混ざるので、小さい順に並べて表示するなら係数にも同じ fftshift を使います。"],
  "print(np.fft.fftfreq(4, d=0.5).tolist())", "[0.0, 0.5, -1.0, -0.5]。点間隔が0.5秒の例です。");

describeTransform("fft.rfftfreq",
  "rfft が返す係数の添字を周波数に置き換えます。ピークの添字から周期を求められます。",
  [["n", "変換前の元の信号の点数です。"], ["d", "サンプリング間隔。秒なら出力の単位はヘルツです。"], ["device", "対応版で指定する場合は 'cpu' です。"]],
  "0から並ぶ、長さ n // 2 + 1 の周波数配列です。",
  ["変換後の係数の個数を n に渡すと間隔や配列の長さが合いません。", "周期は周波数の逆数です。周波数0は一定成分なので、周期として逆数を求めません。"],
  "freq = np.fft.rfftfreq(8, d=0.5)\nprint(freq.tolist(), 1 / freq[1])", "[0.0, 0.25, 0.5, 0.75, 1.0] 4.0。0.25ヘルツの周期は4秒です。");

describeTransform("fft.fftshift",
  "FFTの周波数0が中央になるように、配列の端と中央を入れ替えます。正負の周波数を図に並べるときに使います。",
  [["x", "周波数または同じ順番で並ぶ係数の配列です。"], ["axes", "並び替える軸です。省略するとすべての軸を変えます。"]],
  "形が同じで、周波数由来の順序を中央基準に変えた配列です。",
  ["横軸の周波数と縦軸の係数を同じように移します。", "要素数が奇数なら、元に戻す操作には ifftshift を使います。"],
  "freq = np.fft.fftfreq(4)\nprint(freq.tolist(), np.fft.fftshift(freq).tolist())", "[0.0, 0.25, -0.5, -0.25] と [-0.5, -0.25, 0.0, 0.25]");

describeTransform("fft.ifftshift",
  "fftshift で周波数0を中央へ移した配列を、FFTが返す元の並びへ戻します。",
  [["x", "中央へ移した周波数や係数の配列。"], ["axes", "元に戻す軸。fftshift を使った軸と同じ指定にします。"]],
  "周波数0が先頭になる元の順序の配列です。データの形や各値を変更しません。",
  ["偶数長では fftshift と同じ移動になりますが、奇数長では1要素分異なります。", "時間の値を復元する ifft とは違い、ここで行うのは要素の並べ替えです。"],
  "a = np.arange(5)\ncentered = np.fft.fftshift(a)\nprint(centered.tolist(), np.fft.ifftshift(centered).tolist())", "[3, 4, 0, 1, 2] と [0, 1, 2, 3, 4]");

describeTransform("fft.fft2",
  "高さ・幅などの2軸にわたって周期性を調べます。画像なら横方向と縦方向の周波数を同時に求めます。",
  [["a", "画像などの2次元以上の配列です。"], ["s / axes", "各軸の変換後の長さと対象軸です。既定は最後の2軸です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "縦・横の周波数を並べた複素数配列です。[0, 0] は両方向とも変化のない成分です。",
  ["カラー画像の最後の軸が色なら axes=(0, 1) のように高さと幅を選びます。", "値がすべて1の画像なら、点数に対応する一定成分以外は0になります。"],
  "image = np.ones((2, 3))\nspectrum = np.fft.fft2(image)\nprint(spectrum.shape, np.abs(spectrum).tolist())", "(2, 3) [[6.0, 0.0, 0.0], [0.0, 0.0, 0.0]]");

describeTransform("fft.ifft2",
  "fft2 で得た2軸の周波数の係数から、画像など元の座標を持つ配列へ戻します。",
  [["a", "2次元の周波数の係数を含む配列です。"], ["s / axes", "復元する軸の長さと番号です。既定の対象は最後の2軸です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "指定した軸が元の座標へ戻った複素数配列です。",
  ["変換に使った軸と正規化を復元でも指定します。", "画素をすぐに整数にすると丸め誤差で値がずれることがあります。期待値に近いことを確認してから丸めます。"],
  "image = np.arange(6).reshape(2, 3)\nrestored = np.fft.ifft2(np.fft.fft2(image))\nprint(restored.shape, np.allclose(image, restored))", "(2, 3) True");

describeTransform("fft.fftn",
  "配列の複数の軸を選び、周期の成分へ変換します。例えば立体格子の各空間方向を周波数へ置き換えます。",
  [["a", "時間や空間の値が並んだ配列です。"], ["s / axes", "変換後の長さの並びと、変換する軸の番号の並びです。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "選択した軸を変換した複素数配列です。選ばない軸には元の意味が残ります。",
  ["時刻ごとの画像を空間方向だけ変換するなら axes=(1, 2) などを明示します。", "s を指定する場合は axes も同じ本数で指定すると、長さと軸の対応が明確です。"],
  "data = np.ones((2, 3, 4))\ncoeff = np.fft.fftn(data, axes=(1, 2))\nprint(coeff.shape, coeff[:, 0, 0].real.tolist())", "(2, 3, 4) [12.0, 12.0]。axis=0 の2件は独立して変換します。");

describeTransform("fft.ifftn",
  "fftn の係数を複数の軸について元の座標へ戻します。",
  [["a", "複数軸の FFT で得た係数です。"], ["s / axes", "復元する長さと対象の軸です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "空間や時間の値を持つ複素数配列です。",
  ["元の shape と、どの軸を変換したかを記録します。", "数値がほぼ同じか比較するときは、浮動小数点の丸め誤差を考えて np.allclose を使います。"],
  "a = np.arange(24).reshape(2, 3, 4)\naxes = (0, 2)\nb = np.fft.ifftn(np.fft.fftn(a, axes=axes), axes=axes)\nprint(b.shape, np.allclose(a, b))", "(2, 3, 4) True");

describeTransform("fft.rfft2",
  "実数の画像などを2方向の周波数の係数へ変換します。最後に変換する軸では、負の周波数の重複を省きます。",
  [["a", "実数の格子や画像です。"], ["s / axes", "変換する長さと対象軸。既定は最後の2軸です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "複素数配列です。最後に指定した軸の長さが n // 2 + 1 になります。",
  ["2つの軸がどちらも半分になるわけではありません。", "復元には irfft2 を使い、元の長さが奇数なら shape を s で指定します。"],
  "a = np.ones((3, 8))\nprint(np.fft.rfft2(a).shape)", "(3, 5)。横方向の周波数軸が短くなります。");

describeTransform("fft.irfft2",
  "rfft2 の係数から、元の実数の画像や格子を復元します。",
  [["a", "rfft2 が返した複素数配列です。"], ["s / axes", "元へ戻す形と軸番号です。"], ["norm / out", "正規化と対応版で結果を書き込む配列です。"]],
  "元の2つの座標を持つ実数配列です。",
  ["最後の変換軸が奇数長なら s を指定します。", "元の配列へ重ねる際は復元後の shape を確認します。"],
  "a = np.arange(15).reshape(3, 5)\nb = np.fft.irfft2(np.fft.rfft2(a), s=a.shape, axes=(0, 1))\nprint(b.shape, np.allclose(a, b))", "(3, 5) True");

describeTransform("fft.rfftn",
  "実数を対象に、複数軸の FFT を計算します。最後に変換する軸の重複した周波数を省いて、係数の点数を抑えます。",
  [["a", "空間や時刻などの軸を持つ実数配列です。"], ["s / axes", "各軸の変換に使う長さと、順番に並べた軸番号です。"], ["norm / out", "正規化と対応版での書き込み先です。"]],
  "最後に指定した変換軸だけが n // 2 + 1 の長さになる複素数配列です。",
  ["最後というのは配列の最後の軸ではなく、axes に並べた最後の軸です。", "後で復元できるように、元の長さと指定した軸の順番を記録します。"],
  "a = np.ones((2, 3, 6))\nprint(np.fft.rfftn(a, axes=(0, 1, 2)).shape, np.fft.rfftn(a, axes=(0, 2, 1)).shape)", "(2, 3, 4) (2, 2, 6)。最後に指定する軸で形が変わります。");

describeTransform("fft.irfftn",
  "実数の多次元データに使った rfftn を逆向きに計算します。周波数の係数を元の測定値の形に戻せます。",
  [["a", "rfftn が返した係数です。"], ["s", "復元する各軸の長さです。元が奇数のときは特に重要です。"], ["axes / norm / out", "復元する軸、係数の正規化、対応版での書き込み先です。"]],
  "指定した軸を元に戻した実数配列です。",
  ["s には選んだ軸の長さだけを axes の順番で渡します。", "周波数を中央へ移動してから処理していた場合、元の順序へ戻してから復元します。"],
  "a = np.arange(30).reshape(2, 3, 5)\nb = np.fft.rfftn(a, axes=(0, 2))\nc = np.fft.irfftn(b, s=(2, 5), axes=(0, 2))\nprint(b.shape, c.shape, np.allclose(a, c))", "(2, 3, 3) (2, 3, 5) True");

describeTransform("fft.hfft",
  "複素共役の対称性を持つ信号を短い形で受け取り、実数の周波数係数を求めます。離れ方が逆の値どうしで、虚部の符号が逆になるのが共役対称です。",
  [["a", "共役対称な信号の、添字0から片側分の値です。"], ["n", "復元される長さです。省略すると 2 * (a の長さ - 1) です。"], ["axis / norm / out", "対象軸、正規化、対応版での書き込み先です。"]],
  "n 個の実数の周波数係数です。",
  ["実数の入力から複素数の周波数を得る rfft とは出力の型が違います。", "元の全長が奇数なら n を明示して解釈を合わせます。"],
  "full = [1, 2+3j, 4, 2-3j]\nshort = np.fft.hfft(full[:3], n=4)\nprint(short.tolist(), np.allclose(short, np.fft.fft(full)))", "[9.0, 3.0, 1.0, -9.0] True");

describeTransform("fft.ihfft",
  "実数の周波数係数から、共役対称な信号の片側を計算します。hfft と組み合わせて使えます。",
  [["a", "実数で並んでいる周波数係数です。"], ["n / axis", "計算する全長と対象の軸です。"], ["norm / out", "正規化と対応版での書き込み先です。"]],
  "対象軸の長さが n // 2 + 1 の複素数配列です。",
  ["出力は対称な信号の片側です。全長の配列が必要な場合は残りの要素と対応づけます。", "hfft で元の係数へ戻す場合、奇数の n は再び指定します。"],
  "a = np.array([2., 5., 1., -1., 3.])\nb = np.fft.ihfft(a)\nprint(b.size, np.allclose(a, np.fft.hfft(b, n=a.size)))", "3 True。5個の実数係数を3個の複素数で表せます。");

function describeGenerator(name, purpose, inputs, result, pitfalls, source, expected) {
  describeTransform("random.Generator." + name, purpose, inputs, result, pitfalls,
    "rng = np.random.default_rng(12)\n" + source, expected);
}

describeGenerator("uniform",
  "下限から上限まで、同じ長さの区間が同じ確率になるように実数を選びます。ある範囲内の測定時刻の仮データを作れます。",
  [["low / high", "選ぶ範囲の下限と上限。通常は low 以上、high 未満です。"], ["size", "作る値の個数、または (行数, 列数) のような形です。"]],
  "指定した形の実数配列です。両端がスカラーで size を省略すると実数1個です。",
  ["整数の候補を等確率で選ぶ用途には integers を使います。", "浮動小数点の丸めによって上限の値が出る場合があるため、境界の厳密な処理は設計に含めます。"],
  "a = rng.uniform(15, 20, size=(2, 3))\nprint(a.shape, bool(((15 <= a) & (a <= 20)).all()))", "(2, 3) True");

describeGenerator("binomial",
  "成功率が同じ独立な試行を n 回行ったときの成功回数を作ります。例えば10回の計測のうち成功する回数を模擬できます。",
  [["n", "1組の中の試行回数。0以上の整数で指定します。"], ["p", "1回が成功する確率。0〜1です。"], ["size", "成功回数のサンプルを何組作るか、または出力の形です。"]],
  "0〜n の整数の成功回数です。",
  ["p=0.2 は20%です。20を渡すと範囲外です。", "n=1 なら値は0か1になり、1回だけの成否の模擬になります。"],
  "always = rng.binomial(10, 1, size=3)\nsome = rng.binomial(10, 0.2, size=4)\nprint(always.tolist(), bool(((some >= 0) & (some <= 10)).all()))", "[10, 10, 10] True。成功率1なら毎回10回成功です。");

describeGenerator("poisson",
  "一定区間に、平均して指定した回数だけ発生する事象の件数を作ります。例えば1分間に到着する件数などのモデルに使えます。",
  [["lam", "1区間あたりの平均件数。0以上の数です。"], ["size", "いくつの区間の件数を作るか、または出力の形です。"]],
  "0以上の整数です。指定した lam を上限にはしません。",
  ["観測区間を1分から10分に変える場合、平均件数の単位も合わせます。", "発生の仕組みが時間ごとに違うときは、1つの lam で全区間を表す前に前提を確認します。"],
  "none = rng.poisson(lam=0, size=3)\ncounts = rng.poisson(lam=2.5, size=1000)\nprint(none.tolist(), counts.shape, bool((counts >= 0).all()))", "[0, 0, 0] (1000,) True。平均0ならすべて0件です。");

describeGenerator("exponential",
  "一定の頻度で起きる事象について、次の発生までの待ち時間などを作ります。",
  [["scale", "待ち時間の平均に当たる値です。1分に2回の頻度なら、分を単位にした scale は0.5です。"], ["size", "待ち時間の個数または出力の形です。"]],
  "0以上の実数の待ち時間です。",
  ["頻度そのものは scale ではありません。頻度が正なら、その逆数を使います。", "大きな値もあり得るため、scale を待ち時間の上限として扱いません。"],
  "wait = rng.exponential(scale=0.5, size=4000)\nprint(wait.shape, bool((wait >= 0).all()), 0.45 < wait.mean() < 0.55)", "(4000,) True True。多くのサンプルを取ると平均は0.5に近づきます。");

describeGenerator("permutation",
  "要素の順番をランダムに並べ替えたものを返します。表の並びを保持しながら、検証などに使う行の順番を決められます。",
  [["x", "配列、または0から並べる整数の件数。"], ["axis", "並べ替える軸です。既定は先頭です。"]],
  "並べ替えた新しい配列です。入力配列の順序は変わりません。",
  ["行を単位として並べ替えるなら axis=0 です。行の中の順序は保持されます。", "別々の測定配列について対応する時刻を保つなら、同じ順番の添字を両方に適用します。"],
  "rows = np.array([[0, 10], [1, 20], [2, 30]])\norder = rng.permutation(len(rows))\nprint(sorted(order.tolist()), rows[:, 0].tolist(), bool((rows[order, 1] == 10 * (rows[order, 0] + 1)).all()))", "[0, 1, 2] [0, 1, 2] True。並べ替えても行内の組を保ちます。");

describeGenerator("shuffle",
  "配列などの現在の並びをその場で混ぜます。別の配列を作らず並びを更新したいときに使います。",
  [["x", "順番を変更する配列や可変の並びです。"], ["axis", "配列で、個々の項目を入れ替える軸です。"]],
  "入力を変更します。戻り値は None です。",
  ["original = a と代入するだけでは同じ配列に別の名前が付くので、元の順番を保存するなら a.copy() を使います。", "result = rng.shuffle(a) と書いても result に混ぜた配列は入りません。"],
  "a = np.arange(5)\noriginal = a.copy()\nresult = rng.shuffle(a)\nprint(result, sorted(a.tolist()) == original.tolist(), bool(np.array_equal(a, original)))", "None True False。この例では元の5値の順番だけが変わります。");

describeGenerator("permuted",
  "配列を指定した方向に沿って混ぜます。2次元なら、各行をそれぞれ独立した順番で並べ替える設定ができます。",
  [["x", "並べ替える配列です。"], ["axis", "各断面で独立に混ぜる軸です。None なら全体を平らにした並びから混ぜます。"], ["out", "結果を書き込む先。省略すると新しい配列です。"]],
  "元と同じ形で、指定した方向の順番を混ぜた配列です。",
  ["permutation で軸を指定した場合は行や列をひとかたまりとして動かします。permuted は各断面を独立に混ぜます。", "out に元の配列を渡すと値が更新されます。"],
  "a = np.array([[1, 2, 3], [10, 20, 30]])\nb = rng.permuted(a, axis=1)\nprint(b.shape, [sorted(row.tolist()) for row in b])", "(2, 3) [[1, 2, 3], [10, 20, 30]]。値は別の行へ移りません。");

describeGenerator("multinomial",
  "決まった回数の試行を、複数の分類の件数に振り分けます。各回がどの分類になるかを指定した確率で選びます。",
  [["n", "1組あたりの試行の総数。"], ["pvals", "分類ごとの確率。例えば [0.2, 0.3, 0.5] です。"], ["size", "試行の組の数、または出力の先頭側の形です。"]],
  "分類ごとの件数を、結果配列の最後の軸に並べます。1組の件数の合計は n です。",
  ["確率を合計1にそろえると分類の意味が伝わりやすくなります。", "各分類を別々に二項分布から作ると、合わせた件数が元の n を超えることがあります。"],
  "a = rng.multinomial(10, [0.2, 0.3, 0.5], size=4)\nprint(a.shape, a.sum(axis=1).tolist())", "(4, 3) [10, 10, 10, 10]。各組が10件を3分類に分けます。");

describeGenerator("standard_normal",
  "中心が0、ばらつきの大きさを表す標準偏差が1の正規分布から実数を作ります。正負に揺れる測定誤差を模擬できます。",
  [["size", "値の個数、または出力の形です。"], ["dtype / out", "結果の浮動小数点型と、その結果を格納する配列です。"]],
  "指定した型の実数の乱数です。",
  ["出力を0〜1の範囲へ制限する機能ではありません。", "平均や標準偏差を指定して作るには normal(loc=..., scale=...) を使うか、結果に倍率とシフトを適用します。"],
  "a = rng.standard_normal(size=(2, 4), dtype=np.float32)\nprint(a.shape, a.dtype, bool(np.isfinite(a).all()))", "(2, 4) float32 True");

describeGenerator("triangular",
  "下限と上限があり、ある値に近いほど出やすい乱数を作ります。通常の所要時間と、短い場合・長い場合のおおよその範囲が分かるときに使えます。",
  [["left / right", "値が取り得る左端と右端です。"], ["mode", "確率密度が最も高い位置です。left 以上 right 以下に置きます。"], ["size", "必要な値の個数、または配列の形です。"]],
  "left〜right の範囲を取る実数です。",
  ["mode は最頻値で、平均とは限りません。", "両端は left < right とします。同じ値だけが必要なら np.full などで作れます。"],
  "durations = rng.triangular(10, 15, 30, size=100)\nprint(durations.shape, bool(((10 <= durations) & (durations <= 30)).all()))", "(100,) True");
