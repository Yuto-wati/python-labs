const prerequisiteSyntax = {
  comment: ["コメント #", "行の中で # から右にある文は、人が読む説明です。Pythonは実行しません。", "# 水温を表示する"],
  call: ["呼び出し ()", "名前の後ろに丸括弧を付けると、その処理を実行します。括弧に渡す値を引数と呼びます。値を渡さなくても括弧は付けます。", "print(3)"],
  assign: ["代入 =", "右側を先に計算して、その結果を左側の名前で使えるようにします。左側が初めての名前なら、その場で使えるようになります。", "temperature = 18"],
  update: ["値を更新する += など", "左側の今の値に右側の値を使って計算し、左側を書き換えます。リストや配列では、同じ対象を参照する他の名前からも変更が見える場合があります。", "total += 2"],
  "named-expression": ["式の中で代入する :=", "右で計算した値を左の名前に入れると同時に、その値を式の結果として使います。", "if (count := len(values)) > 0:"],
  dot: ["ドット .", "左の対象が持つ名前を右に書きます。名前自体から値を読む場合はそのまま、対象を使った処理を呼ぶ場合は続けて括弧を書きます。", "values.append(20)"],
  int: ["整数", "小数点なしで書いた数です。負の値は先頭に - を置きます。0 も整数です。", "12"],
  float: ["小数を扱う数 float", "小数点や指数表記を使うと、小数を扱える値になります。計算ではごく小さな丸め誤差が出る場合があります。", "0.25  # 1e-3 は 0.001"],
  str: ["文字列と引用符", "文字を ' または \" で囲むと、文字列という値になります。左右で同じ種類の引用符を使います。", "'水温'"],
  bool: ["真偽値 True / False", "条件が成り立つなら True、成り立たないなら False です。先頭の英字は大文字で、引用符を付けると文字列になります。", "wet = True"],
  none: ["値がないことを表す None", "まだ値がない場合などに使う特別な値です。確かめるときは is None と書けます。", "result = None"],
  complex: ["複素数と j", "実部と虚部を持つ数です。Pythonは虚数単位を j で書くので、3+2j は実部3と虚部2を持ちます。", "3 + 2j"],
  bytes: ["バイト列 b'…'", "先頭に b を付けると、文字の並びを表す str ではなく、0〜255の数で表されるバイトの並びになります。生のファイルデータを扱うときに使います。", "b'AB'"],
  ellipsis: ["省略記号 ...", "Pythonに備わる Ellipsis という値です。NumPyの添字では、指定していない軸をまとめて全範囲として扱うために使えます。", "values[..., 0]"],
  list: ["リスト [ ]", "順番に値をしまう入れ物です。各値をカンマで区切ります。作った後に要素の追加や変更ができます。", "[10, 20, 30]"],
  tuple: ["タプルとカンマ", "順番に値をまとめた組です。組に入れる位置や個数は後で変更できません。1個の組は (10,) とカンマを残します。", "(2, 3)"],
  dict: ["辞書 {キー: 値}", "名前や番号などのキーを手がかりに値を取り出す入れ物です。コロンの左にキー、右に値を書きます。", '{"x": 12, "y": 3}'],
  set: ["集合 {値, …}", "同じ値は一つにまとまる入れ物です。値が含まれているかの判定や、共通する値を見つけるのに向いています。空集合は set() で作ります。", "{1, 2, 2}  # 1 と 2 が残る"],
  subscript: ["添字 [ ]", "値の後ろに角括弧を付け、位置やキーを渡して取り出します。リストの先頭は0で、辞書では登録したキーを使います。", 'values[0] / record["x"]'],
  slice: ["範囲を取る [開始:終了:間隔]", "開始を含み、終了の手前まで選びます。開始や終了を省くと端まで、間隔を省くと1つずつです。", "values[1:3]  # 添字1と2"],
  "multiple-axes": ["添字をカンマで並べる", "NumPyの配列では左から軸ごとの位置や範囲を書きます。2次元なら1つ目が行、2つ目が列です。: はその軸の全範囲を表します。辞書では、カンマで並べた値の組を一つのキーとして扱えます。", "values[:, 1]  # 各行の2列目"],
  "boolean-index": ["真偽値で要素を選ぶ", "添字に True と False の配列を置くと、True に対応する値を取り出せます。先に条件の配列と元のデータの形を確認します。", "values[values > 0]"],
  "unpack-target": ["複数の名前で受け取る", "右側に並んだ値を、左側の名前へ順番に入れます。普通は左右の個数を合わせます。", "x, y = (10, 20)"],
  "unpack-fields": ["* で並びを展開する", "リストなどから要素をばらして渡します。たとえば *pair を引数にすると、pair の各要素を一つずつ渡します。代入側では余った値をまとめて受け取れます。", "print(*[10, 20])"],
  "unpack-keywords": ["** で名前付きの値を展開する", "辞書のキーを名前、対応する値を引数にして渡します。辞書を組み立てる式の中では、別の辞書の項目を展開できます。", 'print(10, **{"end": ""})'],
  "keyword-argument": ["名前付き引数", "呼び出しの括弧の中で、設定の名前=値 と書きます。たとえば end は表示の最後に付ける文字を指定します。", 'print(5, end="!")'],
  "f-string": ["f文字列と { }", "引用符の直前に f を付け、波括弧の中に値や計算を書きます。{} の部分に計算結果が入った文字列ができます。コロンの後ろで桁数などを指定できます。", 'f"水温は {18.25:.1f} 度"'],
  "list-comprehension": ["リスト内包表記", "右側の for で値を一件ずつ取り、if があれば残すものを選び、左側の式の結果を並べます。", "[v * 2 for v in values if v > 0]"],
  "dict-comprehension": ["辞書内包表記", "for で受け取った値から、キーと値を作って辞書に追加します。同じキーが再び出ると最後の値が残ります。", "{v: v * 2 for v in values}"],
  "set-comprehension": ["集合内包表記", "for で取り出した値を使って式を計算し、その結果を重複のない集合に集めます。", "{v % 2 for v in values}"],
  "generator-expression": ["ジェネレーター式", "値を一度に全部用意せず、使う側が次の値を求めたときに一つずつ計算します。たとえば sum に渡すと順に消費されます。", "sum(v * 2 for v in values)"],
  if: ["条件分岐 if", "if の後は成り立つかを調べる条件です。行末に : を書き、条件が成り立つときだけ字下げした行を実行します。", "if temperature > 0:\n    print(temperature)"],
  elif: ["次の条件 elif", "手前の if や elif がすべて成り立たなかったときだけ、次の条件を調べます。", "elif temperature == 0:"],
  else: ["残りの場合 else", "if に対応する場合、手前の条件がすべて成り立たなかったときに実行します。try や for に対応する場合は、途中でエラーや break による終了がなかったときに使われます。", "else:\n    print(0)"],
  "conditional-expression": ["値を選ぶ A if 条件 else B", "真のときは A、偽のときは B の値になります。式なので結果を変数に代入できます。選ばれた側だけが評価されます。", 'label = "有効" if wet else "欠測"'],
  for: ["繰り返し for", "in の右にあるものから順番に値を取り、in の左の名前へ入れます。コロンの次の字下げした範囲が1件分です。", "for v in [10, 20]:\n    print(v)"],
  while: ["繰り返し while", "条件が成り立つ限り、字下げした処理を繰り返します。条件に関わる値を更新しないと反復が終わらないことがあります。", "while count < 3:\n    count += 1"],
  break: ["繰り返しを抜ける break", "この命令に達したら、今いる一番内側の繰り返しを終えます。続きは繰り返しの外から始まります。", "if count == 3:\n    break"],
  continue: ["次の周へ進む continue", "今の周の残りの行を飛ばして、次の値や次の条件の確認へ移ります。", "if not wet:\n    continue"],
  pass: ["何もしない pass", "文を置く必要がある場所で、何も処理せず先へ進みます。練習用コードでは、ここに自分で処理を足す目印にもなります。", "if False:\n    pass"],
  match: ["形や値で分ける match", "値を上から順に case の形と照らし合わせ、最初に一致したところを実行します。case _ なら残りを受けます。", 'match status:\n    case "ok":\n        print(status)'],
  indent: ["字下げと : ", "行頭の空白で、どの if・for・def などに属する処理かを示します。読みやすいように1段を半角空白4つにそろえます。", "if True:\n    print(1)"],
  def: ["関数を作る def", "def で処理に名前を付けます。字下げした中身は、関数を作った時点では動かず、名前に括弧を付けて呼んだときに動きます。", "def double(value):\n    return value * 2"],
  parameters: ["入力を受け取る名前", "def の括弧内に置く名前を仮引数と呼びます。呼ぶ側から値を渡すと、その関数の中では対応する仮引数の名前で使えます。", "def double(value):  # double(3) なら value は 3"],
  "default-parameter": ["入力を省略したときの値", "def の括弧内に 名前=値 と書くと、呼び出す側が省略したときにその値を使います。リストのように書き換え可能な初期値は、呼び出し間で共有される点に注意します。", "def double(value=1):"],
  "parameter-kinds": ["渡し方を決める / と *", "定義では / より前は位置で渡し、単独の * より後は名前を付けます。*args は余った位置引数を組に、**kwargs は余った名前付き引数を辞書にまとめます。", "def show(value, /, *, unit):"],
  return: ["値を返す return", "関数の実行を終わらせ、右に書いた値を呼んだ側に渡します。画面に出すには、受け取った値を別に print します。", "return total"],
  lambda: ["短い関数を作る lambda", "引数と式を一行で書き、式の値を返す関数を作ります。並べ替えに使う値を指定するなど、短い計算を引数として渡すときに使えます。", "lambda value: abs(value)"],
  annotation: ["型ヒント : と ->", "変数名や仮引数の後ろの : には入力の型の目安、関数定義の -> には戻る値の型の目安を書きます。型の検査や変換が自動で行われるわけではありません。", "def double(value: int) -> int:"],
  class: ["値の型を自分で定義する class", "一緒に扱うデータと、そのデータに対する処理をまとめます。クラス名を呼ぶと、その型に属する値を作れます。メソッドの self は呼び出しの対象です。", "class Reading:"],
  decorator: ["定義の上の @", "すぐ下の関数などが作られたとき、@ の後ろの処理を適用します。たとえば @property は呼び出しを属性の読み取りのように使える形にします。", "@property"],
  yield: ["値を一つ渡して待つ yield", "値を渡したところで実行を一時停止し、次の値を要求されたら続きから再開します。for で一つずつ取り出せます。", "yield value"],
  "yield-from": ["別の並びから順に渡す yield from", "右に指定したものから順に値を取得して、関数を使う側へそのまま渡します。", "yield from values"],
  async: ["非同期処理 async / await", "async def は待ち時間のある処理を組み立てるための関数です。await は結果を待ち、その間に他の仕事を進められるようにします。", "await fetch_result()"],
  import: ["道具を読み込む import", "他のファイルやライブラリに用意された道具を使えるようにします。import の後に読み込みたい名前を書きます。", "import math"],
  "from-import": ["名前を選んで読み込む from … import …", "from の右のモジュールから、import の後に指定した名前だけを直接使えるようにします。", "from pathlib import Path"],
  alias: ["as で別名を付ける", "長い名前を短く呼びたいときは、as の右にこのコードで使う名前を書きます。import numpy as np の後は np と書けます。", "import numpy as np"],
  "star-import": ["* で名前をまとめて読み込む", "モジュールが公開している複数の名前を現在の場所へ読み込みます。どこから名前が来たか分かりやすくするには必要な名前を個別に指定します。", "from math import *"],
  with: ["準備と後片付けをまとめる with", "with の行で対象を開くなどの準備をし、字下げ部分で使います。範囲から出るときに後片付けが呼ばれるので、ファイルを閉じる処理などを任せられます。", 'with open("reading.txt", "r") as file:'],
  "with-as": ["with の中で使う名前 as", "with が準備して渡した値を、as の右の名前で受け取ります。その値を中の字下げした処理で使います。", "with manager as value:"],
  try: ["失敗するかもしれない操作 try", "try の内側で例外が発生すると、そこでの残りの処理を飛ばし、対応する except を探します。", 'try:\n    number = int("x")'],
  except: ["例外を受け取る except", "try の中で起きた例外が指定した種類なら、字下げした対応処理を行います。as の右の名前には、具体的なエラー情報が入ります。", "except ValueError as error:"],
  finally: ["最後の片付け finally", "try が通常どおり終わった場合も、例外が起きた場合も実行されます。途中で return する場合にも、返る前に通ります。", "finally:\n    file.close()"],
  raise: ["例外を起こす raise", "その場所から普通の処理を続けられないときに例外を発生させます。例外の種類と、何が問題だったかを指定できます。", 'raise ValueError("幅が0です")'],
  assert: ["前提を確かめる assert", "右に書いた条件が偽なら AssertionError が発生します。練習では予想した値を確かめるために使います。", "assert total == 30"],
  del: ["削除する del", "変数名を指定すると名前との結び付きを外し、添字やキーを指定すると入れ物から該当の値を消します。", "del values[0]"],
  global: ["外の名前を変更する global", "関数の中で代入する先を、そのファイルの一番外側の変数にします。定義済みの値を読むだけなら通常は不要です。", "global total"],
  nonlocal: ["一つ外の関数の名前 nonlocal", "入れ子の関数の中で、外側の関数が持つ変数に代入します。", "nonlocal count"],
  add: ["足し算 +", "左右の数を足します。同じ種類の文字列やリストでは、右側を左の後ろにつなげられます。", "2 + 3"],
  subtract: ["引き算 -", "左側の値から右側の値を引きます。NumPyの配列なら対応する位置ごとに引く操作にも使えます。", "6 - 2"],
  multiply: ["掛け算 *", "数同士なら積を求めます。文字列やリストに整数を掛ける場合は、その並びを繰り返します。", "3 * 2"],
  divide: ["割り算 /", "左を右で割って商を求めます。通常のPythonの整数同士でも / の結果は小数を扱う float です。", "3 / 2  # 1.5"],
  "path-join": ["パスに名前を足す /", "左側が pathlib のパスなら、右側のフォルダやファイル名をつなげ、新しいパスを作ります。この行だけではフォルダやファイルは作成されません。", 'folder / "result.csv"'],
  "floor-divide": ["切り下げ除算 //", "割った結果を、それ以下で一番近い整数の位置に下げます。負の値の場合も小さい方向です。", "-5 // 2  # -3"],
  remainder: ["余り %", "割り算の余りを求めます。たとえば2で割った余りが0なら偶数です。", "7 % 2  # 1"],
  power: ["累乗 **", "左の数を右の数が表す指数で累乗します。2乗は左の値を自分自身に掛けることです。", "3 ** 2  # 9"],
  "matrix-product": ["行列の積 @", "数を行と列に並べた配列を行列として掛けます。左の最後の軸と右の対応する軸の長さを合わせます。", "matrix @ vector"],
  "bit-and": ["& で共通する位置を選ぶ", "真偽値の配列では、両方が True の場所だけが True です。二つの比較を続けるときは、それぞれを括弧で囲みます。整数ではビットごとのANDです。", "(values > 0) & (values < 10)"],
  "bit-or": ["| でどちらかに当てはまる位置を選ぶ", "真偽値の配列では片方でも True の位置が True です。整数ではビットごとのORです。", "(values < 0) | (values > 10)"],
  "bit-xor": ["^ で片方だけ成り立つ位置を選ぶ", "同じ位置で、左右の真偽値が違うとき True になります。整数はビット単位で計算します。", "first_mask ^ second_mask"],
  invert: ["~ で反転する", "NumPyの真偽値の配列では True と False を位置ごとに反転します。整数ではビットを反転します。", "~mask"],
  "left-shift": ["<< でビットを左にずらす", "整数を2進数として桁を左にずらします。正の整数で1桁なら2倍です。", "3 << 1  # 6"],
  "right-shift": [">> でビットを右にずらす", "整数を2進数として桁を右にずらします。正の整数で1桁なら、2で割った整数部分になります。", "6 >> 1  # 3"],
  positive: ["単項 +", "値の前に + を置く書き方です。普通の数値では符号も値も変えません。", "+2"],
  negative: ["符号を反転する -", "数の手前に書く - は符号を反転します。負の位置を添字に書くと、リストの後ろから数えます。", "values[-1]"],
  not: ["条件を反転する not", "成り立つ条件を False に、成り立たない条件を True にします。", "not wet"],
  and: ["両方の条件 and", "左の条件が成り立つ場合に右を調べます。条件式では、両方が真のときだけ全体が真になります。", "count > 0 and wet"],
  or: ["片方の条件 or", "左が偽の場合に右を調べます。条件式では、片方でも真なら全体が真になります。", "wet or missing"],
  equal: ["等しいか調べる ==", "左右の値が等しいか調べます。通常は True または False が返ります。配列同士なら位置ごとの配列が返ります。", "2 + 3 == 5"],
  "not-equal": ["違うか調べる !=", "左右の値が等しくないか調べます。たとえば割る値が0でないことを確認できます。", "width != 0"],
  less: ["より小さい <", "左側が右側より小さいときに成り立ちます。同じ値の場合は偽です。", "count < 10"],
  "less-equal": ["以下 <=", "左側が右側以下のときに成り立ちます。同じ値の場合も真です。", "count <= 10"],
  greater: ["より大きい >", "左側が右側より大きいときに成り立ちます。同じ値の場合は偽です。", "count > 0"],
  "greater-equal": ["以上 >=", "左側が右側以上のときに成り立ちます。同じ値の場合も真です。", "count >= 0"],
  in: ["含まれるか調べる in", "左に調べたい値、右に探す場所を書きます。辞書ではキー、リストでは要素の中を探します。", '3 in [1, 3, 5]'],
  "not-in": ["含まれないか調べる not in", "右側に左の値が見つからない場合に真になります。辞書ではキーの有無を調べます。", '"x" not in record'],
  is: ["同じ対象か調べる is", "左右の名前が、まったく同じ一つのオブジェクトを指すか調べます。値が入っていないか判定する is None でよく使います。", "result is None"],
  "is-not": ["同じ対象を指さない is not", "指定した値と同じ一つのオブジェクトを指していない場合に真です。値があるかの確認では is not None を使えます。", "result is not None"],
};

const prerequisiteLibraries = {
  numpy: "数値を並べた配列を作り、まとめて計算する道具です。配列にどの値が何個並ぶかと、各要素の型を確認します。",
  "numpy.ma": "欠測や無効な位置を別の印で管理できる NumPy の部分です。マスクの True が無効な位置です。",
  "numpy.lib": "NumPy のファイル形式や配列操作に関する補助機能を集めた部分です。",
  "numpy.testing": "NumPy の計算結果が予想した値と一致するか、許容誤差を含めて検査できます。",
  "numpy.polynomial": "係数から多項式を作り、評価・微分・近似を行う NumPy の部分です。",
  matplotlib: "グラフや色付きの図を作るライブラリです。図全体と、データを描く枠は別の値です。",
  "matplotlib.pyplot": "図を作る、現在の枠に図を描く、図を閉じるといった描画用の機能をまとめた部分です。見本では plt と略すことが多いです。",
  "matplotlib.colors": "数値を色の位置へ割り当てる規則や色そのものを扱います。",
  "matplotlib.ticker": "軸やカラーバーの、目盛りの位置と表示する文字のルールを扱います。",
  "matplotlib.backends.backend_agg": "紙や画面に出す図をピクセルへ変換できる描画方式です。GIFの1枚分の画像を取り出すときにも使えます。",
  "matplotlib.figure": "図全体を表す Figure を持つ部分です。",
  "matplotlib.cm": "値をカラーマップへ割り当てる機能を扱う部分です。",
  pathlib: "パス、つまりファイルやフォルダの場所を、検索や読み書きができる値として扱います。",
  "pathlib.types": "パスとして受け取れる値を、型ヒントで表すための機能を持つ部分です。使えるかは Python の版によります。",
  csv: "カンマなどで区切られた表を一行ずつ読み書きする標準の道具です。",
  json: "Pythonの辞書などを、ファイルや別のプログラムで受け渡しやすいJSONテキストへ変換し、逆の方向にも読み取れます。",
  contextlib: "with の前後で行う準備と片付けを組み合わせられる標準の道具です。",
  sys: "実行中のPython自身の版や、モジュールを探す場所などを扱います。",
  types: "Python に備わる値の種類と、属性をまとめる SimpleNamespace などを提供します。",
  io: "テキストやバイトを読み書きするための道具です。ディスクの代わりにメモリー上の入れ物を使うこともできます。",
  tempfile: "練習や途中計算に使う一時ファイル・フォルダを作ります。with を使うと片付けも任せられます。",
  datetime: "日付、時刻、時刻同士の間隔を表し、文字列と相互に変換します。",
  netCDF4: "海洋データなどに使われる NetCDF を開きます。ファイル内の変数名、軸、単位、値を分けて読み取れます。",
  pandas: "列に名前の付いた表を扱います。読み込み、時刻による集計、列の追加や結合などができます。",
  math: "平方根、三角関数など、単独の数値に使う数学の道具です。",
  sympy: "数式を文字を含む形で組み立て、微分・積分・代入などを行う道具です。",
  scipy: "数値積分や連立方程式など、科学計算の機能をまとめたライブラリです。",
  "scipy.integrate": "式や離散データを積分するための SciPy の機能です。",
  imageio: "画像を配列へ読み込み、配列から画像を保存する道具です。",
  "imageio.v2": "画像1枚や連続画像の読み書きに使う ImageIO の書き方です。GIFは画像を何枚か順番に渡して作れます。",
  PIL: "画像を開き、画素や大きさ、アニメーションの枚数などを確認する Pillow の読み込み名です。",
  kinaco: "KINACOの実験設定や解析入力を扱うモジュールです。アプリの見本は一部で練習用の簡単な定義を使用します。",
  inspect: "関数やクラスが受け取る引数の形など、Python の値そのものの情報を調べます。",
  importlib: "名前を文字列から受け取り、コードで指定したモジュールを読み込むための標準の道具です。",
  "importlib.metadata": "インストール済みパッケージのバージョンなどを調べます。",
  functools: "関数に設定を先に渡したり、処理を組み合わせたりするための補助機能です。",
  decimal: "十進小数を扱い、丸め方などを指定して計算するときに使います。",
  warnings: "問題を知らせながら通常は処理を続ける、警告を送ったり取り扱いを設定したりする道具です。",
  builtins: "print や len など、読み込みを書かなくても使えるPythonの基本機能をまとめた名前です。",
};

const prerequisiteMethods = {
  append: "リストの末尾に引数を1件加えます。リストそのものが変わり、戻り値は None です。",
  append_data: "GIFなどの書き込み先へ画像を1枚追加します。高さ・幅・色成分がそろった配列を、表示したい順に渡します。",
  items: "辞書のキーと値を組にして取り出せる形で返します。for key, value in record.items() と書くと1組ずつ分けて受け取れます。",
  keys: "辞書にあるキーを順に取り出せる形で返します。値を得るにはそのキーを record[key] のように使います。",
  values: "辞書にある値を、登録順に取り出せる形で返します。キーと一緒に使う場合は items() で受け取ります。",
  get: "辞書にキーがあればその値を返します。キーがない場合、第2引数に指定した値が返り、省略すると None です。",
  tolist: "NumPyの値を通常のPythonのリストや数に変えます。2次元の配列なら行ごとに内側のリストを作ります。",
  mean: "値を合計し、個数で割った平均を求めます。axis を渡せる場合は、指定した軸に沿って値をまとめます。",
  min: "対象からいちばん小さい値を取得します。空の入力や欠測値は計算前に確認します。",
  max: "対象からいちばん大きい値を取得します。配列では axis でどの軸に沿って集約するか指定できることがあります。",
  sum: "対象の値を足します。2次元配列の axis=0 では、各列の値を上から下へ足し、列ごとの合計を返します。",
  all: "すべての値が真として扱われるとき True を返します。真偽値の配列では、条件を満たす位置だけが True かを見ます。",
  any: "一つでも真として扱われる値があれば True を返します。たとえば条件を満たす観測が一件でもあるか調べられます。",
  var: "平均からのずれの二乗を使って、値がどれくらい散らばっているかを数値で返します。axis で集約する方向を指定できます。",
  std: "分散の平方根を求めます。結果が元の観測値と同じ単位なので、ばらつきを元の値と比較できます。",
  prod: "値をすべて掛けた積を求めます。軸の長さを掛けて配列の要素数を得るときなどに使います。",
  copy: "同じ中身を持つ別の入れ物を作ります。リストの中に別のリストがある場合や、配列にPythonオブジェクトを入れている場合は、中のオブジェクトまで複製するわけではありません。",
  astype: "配列に入っている値を指定した型へ変換して返します。整数型を指定すると、小数部分を失う場合があります。",
  reshape: "要素の数を変えずに軸ごとの長さを指定し直します。元の要素数と、新しい形の各長さを掛けた数をそろえます。",
  ravel: "配列の形を1次元にして返します。元の値を共有する場合があるので、別の入れ物として変更するなら copy() の要否を確認します。",
  argsort: "小さい値から読めるように、値そのものではなく位置の一覧を返します。同じ順に別の配列も並べ替えるときに使えます。",
  transpose: "配列の軸の順番を変えます。2次元で引数を省くと、行と列を入れ替えます。",
  filled: "欠測の印が付いた箇所を指定された値で埋め、普通のNumPy配列を返します。np.nan を入れる場合は、その型がNaNを保持できる必要があります。",
  split: "文字列を区切り文字で分けて、部分文字列のリストを返します。区切り文字を省くと、連続した空白もまとめて区切りとして扱います。",
  splitlines: "改行で文字列を分けて各行のリストを返します。通常は各要素の末尾に改行を残しません。",
  join: "ドットの左に置いた文字列を区切りにして、右の括弧に渡した文字列の並びをつなぎます。",
  strip: "文字列の両端の空白や改行を除いた文字列を返します。引数を渡すと、両端から取り除ける文字の種類を指定できます。",
  upper: "英字などを大文字に変えた文字列を返します。変換した文字列を使うには、戻り値を変数に入れます。",
  lower: "英字などを小文字に変えた文字列を返します。異なる大文字・小文字をそろえて比較するときに使えます。",
  isdigit: "空でなく、すべての文字が数字として扱われる場合に True です。負号や小数点が入った文字列は False です。",
  isascii: "すべてがASCIIの範囲内か調べ、True または False を返します。ASCIIは英数字や基本的な記号などの範囲です。",
  partition: "文字列で最初に見つかった区切りを基準に、前の部分・区切り・後ろの部分の3個を返します。配列の partition は指定した順位の前後に値を分ける別の操作です。",
  replace: "文字列では指定した部分を置き換えた新しい文字列を返します。日時などの値では、年・月・日などの名前を指定してその部分を替えます。",
  removesuffix: "文字列の末尾が指定した文字列と一致する場合に、その末尾を除いた文字列を返します。",
  startswith: "指定した文字列で始まるか調べます。たとえばファイル名の一定の接頭辞を確認できます。",
  zfill: "全体が指定した文字数になるまで、先頭側を 0 で埋めた文字列を返します。",
  decode: "バイト列を、指定した文字の対応規則で読み、文字列に戻します。日本語のUTF-8ファイルなら encoding に utf-8 を使います。",
  stat: "パスが指すファイルなどのサイズや更新時刻を持つ情報を返します。st_size はバイト数です。",
  is_file: "パスが通常ファイルを指している場合に True を返します。フォルダを指している場合は False です。",
  is_dir: "パスがフォルダを指している場合に True を返します。ファイルの場合は False です。",
  iterdir: "パスが指すフォルダの直下にある項目を、一つずつパスとして取り出せます。順序が必要なら sorted などで並べます。",
  glob: "ワイルドカードで条件を指定し、合う場所を探します。例えば '*.bin' は拡張子が .bin の名前を探します。",
  resolve: "相対パスや途中の .. を整理し、基準フォルダからの絶対パスを返します。",
  mkdir: "指定した場所にフォルダを作ります。parents=True は親フォルダも作る指定、exist_ok=True は同じフォルダがすでにあっても続ける指定です。",
  open: "ファイルを開き、読み書き用の値を受け取ります。r で読み、w で新しく書き込みます。with を使うと閉じる手順も管理できます。",
  read_text: "ファイル全体を文字列として読みます。日本語を含むファイルでは、必要に応じて encoding='utf-8' を指定します。",
  write_text: "指定した文字列をファイルに書き、書いた文字数を返します。同じファイルがある場合は内容を置き換えます。",
  read: "読み取り位置からデータを取り出します。テキストを開いていれば文字列、バイナリで開いていればバイト列です。呼ぶと読み取り位置が進みます。",
  write: "文字列やバイト列を、開いた先の現在位置へ書き込みます。渡せる値は開いたモードで変わります。",
  tofile: "配列の値をファイルに順番に書き出します。バイナリの場合は、読み直す人が型と形を別に把握しておく必要があります。",
  plot: "x と y の同じ位置どうしを点にして、線やマーカーで描きます。描く先はドットの左の Axes です。",
  scatter: "x と y の同じ位置どうしを組にして、点を散布図として描きます。s は大きさ、c は色や色を決める値です。",
  contourf: "座標に対応する値を区間に分け、同じ区間の部分を同じ色で塗ります。levels に色を分ける境界を指定できます。",
  imshow: "2次元以上の配列を画像として表示します。2次元の数値なら色に対応させ、複数の色成分がある配列なら画像の色として読み取ります。",
  hist: "数値を幅のある区間へ分け、各区間の件数を棒で描きます。bins で区間の数または境界を指定できます。",
  legend: "図に描いた線などの名前を凡例に表示します。描く側で label を付けてから呼ぶと、自動で拾えます。",
  subplots: "行と列を指定して描画枠を作ります。呼ぶ対象が既存の Figure なら Axes だけ、plt なら Figure と Axes の組を返します。",
  set: "図の枠なら、xlabel、ylabel、title などを名前付き引数として指定し、複数の見た目をまとめて変更できます。",
  set_title: "渡した文字列を、図の枠のタイトルとして設定します。",
  savefig: "図全体をファイルへ保存します。通常はファイル名の拡張子から形式を選びます。dpi で画像の細かさを指定できます。",
  draw: "現在の図を、描画方式に従って画像として計算します。画素を取り出す前に実行します。",
  buffer_rgba: "描画した画像から、赤・緑・青・透明度の画素が入った値を取得します。先に draw() が必要です。",
  to_rgba: "数値を指定された色の規則で、赤・緑・青・透明度の4成分へ変換します。",
  get_clim: "どの値からどの値までを色の範囲に割り当てるか、下限と上限を2個の組で返します。",
  get_text: "図の文字を管理する値から、表示内容の文字列を取得します。",
  get_texts: "凡例などから、表示している文字の部品をリストで取得します。各部品を get_text() で文字列にできます。",
  set_text: "画面に出す文字と対応する値を更新します。すでに作ったラベルを差し替えるときに使えます。",
  get_position: "図の部品から、その部品が配置されている位置を取得します。対象によって座標の組や長方形を返します。",
  get_xdata: "線に設定された横軸のデータを取得します。",
  get_ydata: "線に設定された縦軸のデータを取得します。",
  get_height: "棒グラフなどの長方形の高さを取得します。縦向きの棒なら表示された数値の大きさに対応します。",
  get_visible: "図の部品が表示される設定かどうかを True または False で返します。",
  date: "時刻も含む datetime から、年・月・日だけを使った date を取り出します。",
  total_seconds: "時刻差に含まれる日数も合わせて、間隔全体を秒で返します。",
  groupby: "指定した列などの値を基準に、表の行をグループに分けます。続けて各グループの件数や平均を求められます。",
  set_index: "表でどの列を行の目印として扱うか設定し、通常は新しい表を返します。",
  size: "pandasでグループにまとめた直後なら、各グループに何行あるかを返します。NumPyの size 属性は配列全体の要素数を表します。",
  resample: "時刻の並びを、指定した時間幅で区切り直します。日ごとの平均などの操作を後ろにつなげます。",
  drop: "指定した行や列を表から除きます。columns= で列、index= で行の目印を指定できます。",
  assign: "指定した名前で列を追加または置き換えた新しい表を返します。",
  merge: "名前や時刻などの対応するキーを使い、別々の表の列を一つの表にまとめます。on は対応付ける列名です。",
  to_csv: "表をCSV形式へ変換します。書き込み先を渡すとファイルになり、index=False で行番号などの追加列を省けます。",
  subs: "数式の中の指定した記号を別の値や式に置き換えます。式が評価されても、元の式はそのまま使えます。",
  Run: "KINACOの実験を開く手順です。練習では実験フォルダを渡し、格子の幅や水域などの情報を持つ値を受け取ります。",
  convert: "多項式を別の基底や区間で表した新しい式へ変換します。係数が変わっても、同じ x で得られる値を保てます。",
  cutdeg: "多項式で指定した次数より高い側の係数を落とした、新しい式を返します。",
  degree: "係数が最高何次まで並んでいるかを整数で返します。0次から数えるので、係数が3個あれば通常は2です。",
  deriv: "式を微分して、変化の速さを表す新しい式を返します。複数回微分したい場合は m で回数を渡します。",
  integ: "微分すると元の式に戻る式を作ります。m は積分の回数で、積分後の値をどこで合わせるかも設定できます。",
  linspace: "多項式の例では、等間隔の横軸と、その横軸で式を計算した縦軸を組で返します。",
  roots: "その式へ代入すると結果が0になる値の並びを返します。値に小さな丸め誤差が出る場合があります。",
  trim: "多項式の高い次数の端から、小さい係数を指定された許容値に従って取り除きます。",
  truncate: "多項式の係数を低い次数から指定個数だけ残します。",
  round: "指定した桁まで数を丸めます。NumPyの配列に使うと、位置ごとの丸め結果を配列で返します。",
  dot: "同じ位置の値を掛けて足し合わせます。2次元なら左右の行列の対応する行と列に対して繰り返します。",
};

const prerequisiteAttributes = {
  shape: "配列の軸ごとの長さです。(2, 3) は2行3列を表します。括弧で呼び出さず、ドットの後に名前を書いて読みます。",
  size: "NumPy配列に入っている要素の総数です。2行3列の例なら6です。",
  ndim: "配列がいくつの軸を持つかを表す整数です。表のような2次元の配列なら2です。",
  dtype: "配列の各要素をどんな型やバイト順で保存するかという情報です。",
  T: "配列の軸を逆の順番に見た値です。2次元配列では行と列が入れ替わります。",
  flags: "配列データが書き換え可能か、並びが連続かなどを持つ情報です。",
  owndata: "その配列自身がデータを所有しているかどうかを表します。",
  writeable: "配列データを書き換えられる状態なら True です。",
  base: "配列が別の値のデータを参照しているとき、その参照元を表します。",
  device: "配列を置く計算装置を示します。通常のNumPy配列ではCPUです。",
  flat: "配列の要素を軸にかかわらず、順番に一つずつ取り出せる値です。",
  real: "複素数の実数の部分です。3+2j なら3に当たります。",
  imag: "複素数の j に掛かる虚数の部分です。3+2j なら2に当たります。",
  itemsize: "要素1個のデータが占めるバイト数です。4が返れば、1要素が4バイトです。",
  nbytes: "配列に入る要素のデータ量を合計したバイト数です。",
  strides: "各軸で位置を一つ進むときに、格納場所を何バイト動かすかを表します。",
  __name__: "関数、クラス、モジュールなどが持つ、その名前を表す文字列です。",
  name: "対象の名前です。パスなら最後のファイル名・フォルダ名、型なら表示用の名前などを返します。",
  filename: "対象と関連するファイル名です。エラーの例では、開こうとしたファイルを調べる手掛かりになります。",
  args: "例外などに渡して作った値を、順番を保ったタプルで取得できます。",
  st_size: "stat() で得た情報に含まれる、ファイルのバイト数です。",
  files: "NumPyの .npz を開いた例では、保存されている配列名の一覧です。",
  closed: "開いたファイルやメモリ上の読み書き先が閉じていれば True です。",
  suffix: "パスのファイル名の末尾にある拡張子です。.bin なら先頭にドットを含みます。",
  stem: "パスの最後の名前から、最後の拡張子を除いた部分です。",
  parent: "一つ上のフォルダを表すパスを取得します。",
  drive: "パスのドライブ部分を表します。形式によっては空の文字列です。",
  levels: "等値線や塗り分けで使った値の境界です。",
  canvas: "図を画面や画像へ描画する仕組みを担当する部品です。画素を読む場合は先に描画します。",
  xy: "図で部品を置く位置などの、横軸と縦軸を組にした座標です。",
  patches: "棒や囲いなど、図の中で図形として描かれる部品を扱います。",
  domain: "多項式で扱う、元の x の範囲の両端です。",
  window: "多項式を内部の尺度で計算するときに使う区間の両端です。",
  symbol: "多項式を文字として表示するときの変数名です。",
  month: "日時から月を取り出します。1月なら1、12月なら12です。",
  units: "観測変数がどんな単位で格納されているかを表す属性です。時刻のデータでは基準日が含まれることもあります。",
  dimensions: "NetCDFで、時刻や緯度などの次元の名前を調べたり、その長さを取得したりする入口です。",
  delimiter: "CSVの列と列を区切る文字です。カンマやタブなどが使われます。",
  quotechar: "CSVで区切りを含む文字列などを囲むための引用符です。",
  delta_x: "KINACOの練習データで、x方向の格子ごとの幅です。位置を求めるときは、幅を順に足して境界を作ります。",
  delta_y: "KINACOの練習データで、y方向の格子ごとの幅です。",
  delta_z: "KINACOの練習データで、鉛直方向の格子ごとの幅です。深さの正負の向きは計算前に確認します。",
  str: "NumPyのdtypeでは、型をバイト順や要素の大きさも含む短い文字列で表します。",
  code: "SystemExit などの例外で、終了理由として渡された値を読み取ります。",
  major: "バージョンの最初の番号です。Python 3.12 の例なら3です。",
  minor: "バージョンの2番目の番号です。Python 3.12 の例なら12です。",
  build: "ライブラリをどのようにビルドしたかなどの付加的な情報です。",
  lineno: "エラーが起きたデータやコード内の行の番号です。",
  colno: "エラーが起きた行の、先頭からの位置を表す列番号です。",
  score: "練習用データの1列です。見本で定義した名前付きフィールドをドットで選んでいます。",
  depth: "練習データの深さを表す属性です。符号と単位は入力や見本の定義に合わせます。",
  origin: "練習データで位置を数え始める基準点や、図のデータをどちらの側に置くかを表します。",
};

const prerequisiteApi = {
  "builtins.print": "括弧に入れた値を、エディタの出力欄に表示します。文字を表示するときは引用符で囲みます。計算式を渡すと、先に計算してから結果を表示します。たとえば print(2 + 3) では 5 が表示されます。",
  "builtins.dict.pop": "指定したキーの値を返し、辞書からその項目を削除します。キーがない場合に使う値を第2引数に指定できます。",
  "builtins.list.pop": "指定した位置の値を取り出してリストから削除します。位置を省くと最後の要素を取り出します。",
  "builtins.list.remove": "指定した値に初めて一致する要素をリストから削除します。見つからなければ ValueError です。",
  "builtins.float.fromhex": "16進表記の文字列を、小数を扱える float に変換します。float.fromhex('0x1.8p+1') の結果は 3.0 です。",
  "builtins.int.from_bytes": "1バイトずつ並んだデータをまとめて整数として読みます。byteorder はどちらの端に大きな桁を置いたか、signed は負の値を扱うかを指定します。",
  "types.SimpleNamespace": "値に名前を付けてまとめます。SimpleNamespace(depth=20) と作ると、返った値の .depth で20を読めます。",
  "io.StringIO": "ディスクを使わず、メモリーに文字列を保持する読み書き先を作ります。文字列を渡すと、その内容を読み取るところから始められます。",
  "io.BytesIO": "メモリーの中でバイト列をファイルのように読み書きします。画像やバイナリの見本で、ファイルを残さず試せます。",
  "io.BytesIO.seek": "次に読み書きする位置を指定します。seek(0) なら先頭へ移動します。",
  "io.BytesIO.getvalue": "メモリー上に書き込んだバイト列全体を返します。読み取り位置は動きません。",
  "io.StringIO.getvalue": "メモリー上にある文字列全体を返します。続けて書き込む場合も、今の書き込み位置は変わりません。",
  "io.StringIO.readline": "現在の位置から改行または末尾までの1行を取り出します。次に呼ぶと続きの行へ進みます。",
  "io.StringIO.closed": "読み書き先が閉じているとき True です。閉じた後は通常の読み書きを行えません。",
  "io.IOBase.write": prerequisiteMethods.write,
  "io.IOBase.read": prerequisiteMethods.read,
  "csv.DictWriter.writerow": "一行分の辞書を書き込みます。作成時の fieldnames とキーを対応させ、列の順序を保ちます。",
  "csv.DictWriter.writerows": "一行分の辞書を並べた値を渡し、まとめて順番に書き込みます。見出しの行は writeheader() で別に書きます。",
  "csv.csvwriter.writerow": "フィールドを順番に並べた値から、CSVの1行を書き込みます。",
  "csv.csvwriter.writerows": "フィールドの並びを複数渡し、それぞれをCSVの1行として順に書き込みます。",
  "math.sqrt": "0以上の数の平方根を一つ返します。たとえば 9 の平方根は 3.0 です。",
  "math.pi": "円周率の近似値です。丸い図の角度をラジアンで扱うときは180度が math.pi に当たります。",
  "math.e": "自然対数の底である e の近似値です。math.exp(1) と対応します。",
  "math.exp": "自然対数の底 e を、入力した数だけ累乗した結果を返します。math.exp(0) は 1.0 です。",
  "math.log": "指定した値の対数を返します。第2引数を省くと底 e、base に相当する値を渡すとその底を使います。",
  "importlib.metadata.version": "パッケージ名を文字列で指定し、現在インストールされている配布物のバージョンを文字列で取得します。",
  "importlib.import_module": "モジュール名を文字列で受け取り、そのモジュールを読み込んで返します。使うモジュール名が実行中に決まるときに使えます。",
  "inspect.signature": "関数などを渡し、引数の名前、順序、省略したときの値を調べます。普通の関数を呼んだ結果とは別の情報です。",
  "inspect.isclass": "渡した値自体がクラスかどうかを True または False で返します。クラス名で作った個々の値は通常 False です。",
  "sys.version": "実行中のPythonのバージョンとビルド情報を含む文字列です。番号だけが必要なら sys.version_info が使えます。",
  "sys.version_info.major": "実行中のPythonのメジャーバージョンです。Python 3.12 なら 3 です。",
  "sys.implementation.name": "動いているPythonの実装名を示します。CPythonであれば cpython です。",
  "sys.stdout.write": "通常の画面出力先に文字列を書きます。print と違い、自動では改行しないので必要なら文字列に改行を入れます。",
  "kinaco.Run": prerequisiteMethods.Run,
  "kinaco.__file__": "読み込まれたモジュールのソースファイルなどがある場所を示します。練習で用意した定義を参照しているか確認できます。",
  "PIL.Image": "画像ファイルを開くなどの機能を持つ Pillow のモジュールです。そこから Image.open を利用できます。",
  "PIL.Image.open": "画像ファイルの名前やバイトの読み取り先を渡し、画像として読み取れる値を返します。with を使うと必要な後片付けを管理できます。",
  "PIL.Image.Image.n_frames": "GIFなどを構成する画像の枚数です。画像1枚だけなら通常は1です。",
  "PIL.Image.Image.info": "ファイルから取得した補足情報の辞書です。GIFの例で duration は、その画像を表示する時間をミリ秒で表す値です。",
  "imageio.Writer.append_data": prerequisiteMethods.append_data,
  "imageio.Reader.get_data": "番号を指定して、その位置にある画像を配列として読み込みます。先頭の画像は通常0です。",
  "pandas.DataFrame": "同じ件数の列をまとめた表を作ります。列名をキー、列の値の並びを値にした辞書を渡せます。",
  "pandas.read_fwf": "固定した幅で列を区切るテキストを表へ読み込みます。widths などで各列をどの範囲から読むか指定します。",
  "pandas.to_datetime": "日付や時刻を書いた文字列を、計算や並べ替えに使える日時の値へ変換します。",
  "sympy.symbols": "x など、あとから値を入れられる数式用の記号を作ります。名前を空白で分けて複数の記号も作れます。",
  "sympy.diff": "数式と、どの変数について微分するかを渡して、新しい数式を得ます。",
  "sympy.integrate": "式を積分します。記号だけで区間を指定しない場合は積分した式、(記号, 下限, 上限) を渡した場合はその区間の値を求めます。",
  "sympy.sin": "角度の正弦を表す数式を作ります。角度には数値だけでなく、x のような数式の記号も渡せます。",
  "sympy.pi": "円周率を丸める前の数学定数として式に入れます。計算を記号のまま扱うことができます。",
  "scipy.integrate.quad": "1変数の関数、下限、上限を渡し、数値積分の近似値と誤差の見積もりを2個の組で返します。",
  "datetime.datetime": "年・月・日と時刻を一つにまとめた値を作ります。時刻を省くとその日の0時になります。",
  "datetime.datetime.fromisoformat": "標準的な書式の日付・時刻の文字列から datetime を作ります。例は 2025-01-02T03:04:05 です。",
  "datetime.timedelta": "日数や秒数から時刻同士の間隔を作ります。日時に足すと、その分だけあとの日時が返ります。",
  "datetime.timezone": "UTCから固定時間だけずれた時刻の基準を表します。例えば UTC+9 のずれを指定できます。",
  "datetime.timezone.utc": "協定世界時、つまりUTCを表す値です。日時へ設定すると、時刻をどの基準で表したか明示できます。",
  "functools.partial": "関数と先に決めておく引数を渡し、残りの引数だけ受け取って実行できる値を作ります。",
  "netCDF4.Dataset": "NetCDFファイルを開き、変数・軸・単位などを扱う値を作ります。r なら読み取り、w なら新しく書き込みます。",
  "netCDF4.Dataset.createDimension": "時刻や位置などの軸を、名前と長さを指定して作り、変数を保存できるようにします。",
  "netCDF4.Dataset.createVariable": "変数の名前、要素の型、利用する軸の名前を指定し、値を書き込める変数を作ります。",
  "netCDF4.Dataset.dimensions": "NetCDF内の軸を名前で引ける対応表です。軸には名前と長さがあります。",
  "netCDF4.Dataset.variables": "NetCDF内の変数を名前で引ける対応表です。変数を選んだあと、添字やスライスで値を読み取ります。",
  "tempfile.TemporaryDirectory": "作業用の一時フォルダを作ります。with で囲むと、中で使ったファイルも含めて終了時に片付けられます。",
  "decimal.Decimal": "十進小数を扱う値を作ります。Decimal('0.1') のように文字列を渡すと、入力時の二進浮動小数点の丸めを避けられます。",
  "warnings.warn": "指定した文字列と警告の種類から、注意を知らせます。通常は処理を続けますが、設定によっては例外と同じ扱いにできます。",
  "pathlib.Path.is_absolute": "作業フォルダなどの基準がなくても場所を指定できる、絶対パスかどうかを True または False で返します。",
  "pathlib.Path.with_suffix": "最後の拡張子を指定した文字列へ替えたパスを作ります。実際のファイル名は変更しません。",
  "pathlib.Path.info.is_dir": prerequisiteMethods.is_dir,
  "pathlib.Path.info.is_file": prerequisiteMethods.is_file,
  "pathlib.Path.info.exists": "パスが指す項目が存在するかを調べます。Path.info は一度得た情報を再利用する場合があり、最新の状態を調べるなら Path.exists() を使います。",
  "pathlib.Path.info.is_symlink": "対象のパスがシンボリックリンクかを調べます。リンク先そのものの種類とは区別します。",
  "numpy.abs": "負の符号を取り除いた値を求めます。配列には要素ごとに計算し、たとえば [-2, 1] なら [2, 1] になります。",
  "numpy.polynomial.Polynomial": "小さい次数から係数を並べて式を作ります。Polynomial([2, 3]) は定数2と傾き3の直線です。",
  "matplotlib.pyplot.cm": prerequisiteLibraries["matplotlib.cm"],
  "matplotlib.axes.Axes.scatter": prerequisiteMethods.scatter,
  "matplotlib.axes.Axes.clabel": "描画した等値線に、その線が表す値の文字を添えます。第1引数は contour で作った等値線です。",
  "matplotlib.axes.Axes.transAxes": "描画枠の左下を (0, 0)、右上を (1, 1) として位置を指定する座標変換です。画面内に固定した位置へ文字を置くときに使います。",
  "matplotlib.axes.Axes.twinx": "横軸を共有し、別の縦軸を持つ描画枠を重ねます。単位が違う二つの時系列などを、同じ時間の位置に描けます。",
  "matplotlib.axes.Axes.set_aspect": "縦横のデータ1単位の長さの比を設定します。'equal' にすると、両軸で1単位が同じ長さになります。",
  "matplotlib.axes.Axes.lines": "描画枠に追加した線の部品を順に参照できます。線には表示用のラベルや元データがあります。",
  "matplotlib.axes.Axes.get_xgridlines": "横軸の目盛りに対応するグリッド線の部品を一覧で返します。",
  "matplotlib.axes.Axes.get_title": "図の枠に設定されたタイトルを文字列で読み取ります。",
  "matplotlib.axes.Axes.get_ylabel": "図の枠に設定された縦軸ラベルを文字列で読み取ります。",
  "matplotlib.axes.Axes.get_facecolor": "図の枠の背景色を、赤・緑・青・透明度の4成分で返します。",
  "matplotlib.axes.Axes.xaxis": "描画枠の横軸を設定する部品です。目盛りの場所と、そこに表示する文字を別々に決められます。",
  "matplotlib.axes.Axes.get_xticks": "横軸の主要な目盛りがある位置を数値で取得します。",
  "matplotlib.axes.Axes.get_xticklabels": "横軸の目盛りを表示する文字の部品を一覧で返します。文字列には各部品の get_text() を使います。",
  "matplotlib.axes.Axes.set_xscale": "横軸の尺度を設定します。'linear' は等間隔の差、'log' は一定の倍率を等間隔に表示します。",
  "matplotlib.axis.XAxis.set_major_locator": "横軸の主要な目盛りを置く位置の規則を指定します。固定の位置は FixedLocator に数値を渡して作れます。",
  "matplotlib.axis.XAxis.set_major_formatter": "横軸の主要な目盛りをどんな文字で表示するか指定します。目盛りの位置はこの操作では変わりません。",
  "matplotlib.colorbar.Colorbar.ax": "色の凡例を描いている、独立した図の枠を取得します。",
  "matplotlib.colorbar.Colorbar.get_ticks": "カラーバーの目盛り位置を、データに対応する数値として読み取ります。",
  "matplotlib.colorbar.Colorbar.update_ticks": "カラーバーの目盛り位置と文字の規則を表示へ反映します。更新前の設定があるときに使います。",
  "matplotlib.figure.Figure": "グラフを置く紙全体に当たる値を作ります。実際に折れ線などを描くには、その中に描画枠を用意します。",
  "matplotlib.figure.Figure.autofmt_xdate": "横軸の日付ラベルが重なりにくいよう、向きや位置を図全体に合わせます。",
  "matplotlib.figure.Figure.canvas": prerequisiteAttributes.canvas,
  "matplotlib.figure.Figure.number": "pyplotで管理されている図の番号です。どの図を開いたり閉じたりするか区別するために使われます。",
  "matplotlib.figure.Figure.add_subplot": "既存の図へ、行・列・何番目かで位置を決めた描画枠を追加して返します。",
  "matplotlib.figure.Figure.get_size_inches": "図全体の横幅と高さをインチ単位で読み取ります。ピクセル数には dpi も関係します。",
  "matplotlib.figure.Figure.axes": "図に含まれる描画枠をリストとして参照できます。",
  "matplotlib.figure.Figure.subplotpars": "描画枠の周りの余白や枠同士の間隔に関する設定を読み取ります。",
  "matplotlib.figure.Figure.subplotpars.left": "図の横幅を1としたときに、描画枠を始める左位置です。",
  "matplotlib.backends.backend_agg.FigureCanvasAgg": "Figure を受け取り、描画内容をピクセルへ変換できるキャンバスを作ります。",
  "matplotlib.backends.backend_agg.FigureCanvasAgg.get_width_height": "描画画像の幅と高さを、ピクセル数の組で返します。",
};

const prerequisiteApiAliases = {
  "sys.path.append": "builtins.list.append", "sys.path.remove": "builtins.list.remove",
  "sys.path.pop": "builtins.list.pop", "sys.modules.pop": "builtins.dict.pop",
  "sys.version.split": "builtins.str.split", "io.StringIO.__name__": "__name__",
  "contextlib.nullcontext.read": "io.IOBase.read",
  "numpy.ma.MaskedArray.mask.tolist": "numpy.ndarray.tolist",
  "numpy.ndarray.T.shape": "numpy.ndarray.shape",
  "numpy.ndarray.dtype.name": "numpy.dtype.name", "numpy.ndarray.dtype.itemsize": "numpy.dtype.itemsize",
  "matplotlib.axes.Axes.shape": "numpy.ndarray.shape",
  "matplotlib.colorbar.Colorbar.ax.get_ylabel": "matplotlib.axes.Axes.get_ylabel",
  "matplotlib.figure.Figure.canvas.draw": "matplotlib.backends.backend_agg.FigureCanvasAgg.draw",
  "matplotlib.figure.Figure.canvas.buffer_rgba": "matplotlib.backends.backend_agg.FigureCanvasAgg.buffer_rgba",
  "matplotlib.axes.Axes.xaxis.set_major_locator": "matplotlib.axis.XAxis.set_major_locator",
  "matplotlib.axes.Axes.xaxis.set_major_formatter": "matplotlib.axis.XAxis.set_major_formatter",
  "matplotlib.pyplot.cm.ScalarMappable": "matplotlib.cm.ScalarMappable",
};

const prerequisiteSpecial = {
  __name__: "Pythonが現在のファイルに用意する名前です。直接起動したファイルでは通常 '__main__' になります。",
  __file__: "実行中のソースファイルのパスを参照する名前です。対話環境など、ファイルのない場所では用意されないことがあります。",
  NotImplemented: "ある型の組み合わせでは演算を担当できないことをPythonに伝える特別な値です。",
  TYPE_CHECKING: "型検査ツール向けの処理と実行時の処理を分けるときに使う目印です。",
};

const prerequisiteLocal = {
  list_files: "変数の名前から、対象の出力ファイルを探します。時刻をキー、見つかったファイルのパスを値にした辞書を返すので、時刻からファイルを選べます。",
  map_file: "ファイルの要素数とバイト数を確認し、指定した形・データ型の配列として読み取ります。shape の順は教材の格子配置に合わせます。",
  read_view: "ファイルから指定した変数を読み、表層または断面に必要な範囲だけを配列にします。view で取得する面を選びます。",
  metric_vector: "指定した方向に並ぶ格子幅を取得し、必要な長さにそろえます。axis は対象の方向を選ぶために使います。",
  "geometry()": "練習の格子から、幅・中心座標・水域の印をそろえた情報を返します。後で断面を取り出すときや絵を描くときに使います。",
  "geometry(case, shape, run_factory, includes_metric)": "実験フォルダと配列の形をもとに、格子間隔や位置を計算します。run_factory には実験の設定を読む処理を指定します。",
  "geometry(u1, v1, u2, v2)": "二組の成分から、座標やベクトルの量を計算する練習用の関数です。呼び出す例の二組を、定義の引数へ順番に対応させます。",
  wet_for_view: "表層か断面かを選び、水として扱う位置だけが True の配列を返します。",
  view_coordinates: "変数と見る面を指定し、図を描くための横軸と縦軸の座標を返します。",
  mask_values: "値の配列と水域の印をもとに、有効な数だけ残します。陸や無効な値は欠測として扱います。",
  selected_stamps: "存在する出力時刻のうち、指定された開始・終了・間隔で処理する時刻を選び、並びとして返します。",
  prepare_output: "変数や面ごとに結果を分けられるよう、図や表などを保存するフォルダを作ります。返ったパスを後続の保存操作で使います。",
  color_settings: "変数名を受け取り、図の色をいくつに区切るかと、値をどのように色へ割り当てるかを組で返します。",
  draw_frame: "一時刻の値と座標で図を作り、設定に従って画像やGIFのフレームを書き出します。",
  writer_for: "連続画像を追加できる書き込み先を用意します。出力しない設定も、with で同じように扱える形にそろえます。",
  summary_row: "1時刻の結果をCSVの1行分の辞書にします。時刻、有限な値の個数、平均・最小・最大などを格納します。",
  finish_summary: "集めた集計行と時刻を受け取り、集計CSV、時刻の配列、時系列図として保存します。",
  process_variable: "指定した変数と表層・断面の組について、時刻順に読み込み、欠測処理、描画、集計、保存をつなげます。",
  process_mouth_velocity: "指定した河口断面で、格子の面積を考慮した流速と流量を時刻ごとに計算して保存します。",
  calculate_richardson: "同じ格子の浮力振動数の二乗とシアの二乗から Ri を求めます。分母が小さすぎる場所や欠測は無効にします。",
  process_richardson: "浮力とシアのデータを時刻で照合し、同じ格子上で Ri を計算して各変数の結果を保存します。",
  process_salinity_gradient: "時刻ごとに塩分断面を読み、鉛直方向で隣り合う値の差を鉛直距離で割り、勾配を求めて保存します。",
  axis_geometry: "格子の幅を順に足し、セルの境界と中心の座標を計算します。鉛直方向では指定された向きを揃えます。",
  salinity_gradient: "塩分、鉛直座標、水域の印から、隣り合う水中セル間の勾配を計算して返します。",
  mouth_mask: "河口の位置の指定から、V の評価面で水として扱える場所を True にした配列を作ります。",
  mouth_summary: "断面の流速と格子の幅から面積を求め、流速や流量の集計結果を返します。",
  paired_stamps: "二種類のファイルを照合し、両方に対応がある時刻を選びます。",
  richardson: "分母のシアに渡した下限を適用し、有効な位置で浮力をシアで割った配列を返します。",
  ri_diagnostics: "Ri とシアの配列から、除外した件数や基準値より小さい割合などの確認用の値をまとめます。",
  draw_field: "与えた座標と値を使って、色付きの図を作ります。色の範囲や目盛りを描画設定に合わせます。",
  color_scale: "色の尺度と上下限を受け取り、値を図の色へ対応付ける設定を作ります。",
  save_frame: "描いた図を保存し、GIFへの書き込み先が用意されている場合は画像を1枚追加します。",
  write_metadata: "解析の条件を後から確認できるよう、指定した設定をファイルへ書きます。",
  write_rows: "集めた行を、指定したパスに表として書き出します。",
  write_timeseries: "集計の各行から指定の値を取り出して時系列の図を描き、指定したパスへ保存します。",
  "summarize(values)": "有効な値を選び、件数や平均などをまとめて返します。値が空の場合はその状態も扱います。",
  mean_ignore_missing: "欠測を集計対象から除き、指定した軸に沿って有効な値の平均を求めます。",
  is_prime: "整数 n が素数かどうかを調べ、真偽値を返します。2未満や約数が見つかった場合は偽です。",
  kelvin: "摂氏の値 c に、指定した差 offset を足して温度を変換します。",
  factors: "整数 n を割り切れる数を調べ、約数として集めます。",
  heat_flux: "気温・海面水温・風速を使い、例題の式に従って顕熱フラックスを計算します。",
  exact: "指定した時刻 t で、解析式から求まる値を返します。数値近似で得た値との比較に使います。",
};

const prerequisiteModes = ["例題", "練習用コード", "解答例"];
let prerequisiteRequest;
let prerequisiteRender = 0;
const prerequisiteOrigins = new WeakMap();

function lessonPrerequisiteRows(data, lesson) {
  const root = lesson.apiLesson?.name?.split(".")[0] ?? lesson.name?.split(".")[0];
  const inspection = root && (data.inspection[root] ?? data.inspection.builtins);
  return data.lessons[lesson.id] ?? inspection ?? [];
}

function prerequisiteIdentity(key) {
  if (!key.startsWith("api:")) return key;
  const name = key.slice(4);
  return "api:" + (prerequisiteApiAliases[name] ?? name);
}

function buildPrerequisiteOrigins(data, course) {
  const study = new Map();
  const processing = new Map();
  const register = (origins, lesson) => {
    const referenced = lessonPrerequisiteRows(data, lesson).map(([term]) => prerequisiteIdentity(data.terms[term]));
    if (lesson.name) referenced.push(prerequisiteIdentity("api:" + lesson.name));
    for (const key of referenced) {
      if (!origins.has(key)) origins.set(key, lesson.id);
    }
  };
  for (const lesson of course.study) {
    register(study, lesson);
    if (!lesson.name) register(processing, lesson);
  }
  for (const lesson of course.processing) register(processing, lesson);
  return {study, processing};
}

function prerequisiteExplanation(key, index) {
  const separator = key.indexOf(":");
  const kind = key.slice(0, separator);
  const name = key.slice(separator + 1);
  if (kind === "syntax") return prerequisiteSyntax[name];
  if (kind === "library") {
    const base = name.startsWith("numpy.polynomial.") ? "多項式を、" + name.split(".").at(-1) + " 系列の式の部品で表します。係数は低い次数から並べます。" : "";
    const meaning = prerequisiteLibraries[name] || base;
    return meaning ? [name, meaning] : undefined;
  }
  if (kind === "local") {
    const [functionName, inputs] = name.split("(");
    const argumentsList = inputs.slice(0, -1);
    return [name, (prerequisiteLocal[name] ?? prerequisiteLocal[functionName] ??
      (functionName + " はこの教材の準備コードや例題で定義された関数です。")) +
      (argumentsList ? "括弧の位置に " + argumentsList + " を渡し、関数の中ではその名前で使います。" : "引数を渡さずに名前と括弧を書いて呼びます。") +
      " return で値を返す関数なら、その値を呼び出し側で受け取れます。"];
  }
  const shortMeaning = {method: prerequisiteMethods, attribute: prerequisiteAttributes, special: prerequisiteSpecial}[kind]?.[name];
  if (shortMeaning) return [kind === "method" ? name + "()" : name, shortMeaning];
  if (kind !== "api") return;
  const canonical = prerequisiteApiAliases[name] ?? name;
  const member = canonical.split(".").at(-1);
  const alternate = canonical.replace(/^matplotlib\.(axes\.Axes|figure\.Figure)\./, matched => "matplotlib.pyplot." + matched.split(".").at(-2) + ".");
  const guide = getBeginnerGuide(canonical) ?? getBeginnerGuide(alternate);
  const notes = index?.notes?.[canonical] ?? index?.notes?.[alternate];
  const local = japaneseLessonNotes[canonical] ?? japaneseLessonNotes[alternate];
  const raw = index?.localized?.[canonical] ?? index?.localized?.[alternate] ??
    dictionarySupplement[canonical]?.[1]?.split("\n\n")[0] ?? notes?.[1];
  const manual = prerequisiteApi[name] ?? prerequisiteApi[canonical];
  const shared = [prerequisiteAttributes[member], prerequisiteMethods[member], prerequisiteSpecial[member]].find(Boolean);
  const description = manual || local?.purpose || guide?.purpose || beginnerJapanese(raw, canonical) || shared;
  if (!description) return;
  const detail = !manual && guide?.result && guide.result !== description ? description + " " + guide.result : description;
  return [name.replace(/^builtins\./, ""), detail];
}

function renderPrerequisiteList(target, rows) {
  const list = dictionaryElement("dl", undefined, "prerequisite-list");
  for (const {key, spot, explanation} of rows) {
    const [label, meaning, sample] = explanation;
    const term = dictionaryElement("dt");
    term.append(dictionaryElement("code", label),
      dictionaryElement("span", prerequisiteModes[Math.floor(spot / 10_000)] + " " + spot % 10_000 + "行目", "prerequisite-location"));
    const detail = dictionaryElement("dd");
    detail.append(dictionaryElement("p", meaning));
    if (sample) detail.append(dictionaryCode(sample));
    if (key.startsWith("local:")) detail.className = "prerequisite-local";
    list.append(term, detail);
  }
  target.append(list);
}

function renderLessonPrerequisites(panel, lesson, course, index) {
  const request = ++prerequisiteRender;
  panel.hidden = false;
  panel.replaceChildren(dictionaryElement("p", "見本で初めて出てくる項目を読み込み中…"));
  prerequisiteRequest ??= loadDictionaryJson("lesson-prerequisites.json?v=1").catch(error => {
    prerequisiteRequest = undefined;
    throw error;
  });
  prerequisiteRequest.then(data => {
    if (request !== prerequisiteRender) return;
    if (!prerequisiteOrigins.has(course)) prerequisiteOrigins.set(course, buildPrerequisiteOrigins(data, course));
    const origins = prerequisiteOrigins.get(course)[lesson.processing ? "processing" : "study"];
    const current = [];
    const previous = [];
    for (const [term, spot] of lessonPrerequisiteRows(data, lesson)) {
      const key = data.terms[term];
      const explanation = prerequisiteExplanation(key, index);
      if (!explanation) continue;
      const first = origins.get(prerequisiteIdentity(key));
      (!first || first === lesson.id || key.startsWith("local:") ? current : previous).push({key, spot, explanation});
    }
    panel.replaceChildren();
    panel.hidden = !current.length && !previous.length;
    if (current.length) {
      const details = dictionaryDetails("このレッスンで初めて使うもの（" + current.length + "件）");
      details.open = true;
      renderPrerequisiteList(details, current);
      panel.append(details);
    }
    if (previous.length) {
      const details = dictionaryDetails("前のレッスンで出てきたもの（" + previous.length + "件）");
      renderPrerequisiteList(details, previous);
      panel.append(details);
    }
  }).catch(() => {
    if (request !== prerequisiteRender) return;
    panel.replaceChildren(dictionaryElement("p", "初出項目を取得できませんでした。この下のコード解説と練習問題は使えます。"));
  });
}
