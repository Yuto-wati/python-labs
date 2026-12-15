/* research-history: vertical_diffusive_flux_reformed-Copy1.ipynb */
const frAnalysisCorePractices = {
  "PIL.Image": {
    kind: "module",
    purpose: "Pillowで画像を開く・作る・保存するときの入口です。Pillowを使うコードでは、読み込むパッケージの名前は PIL です。",
    inputs: [["from PIL import Image", "PIL の中の Image モジュールを、今のプログラムから Image と書いて使えるようにします。"]],
    result: "用意した画像を開く処理が Image.open です。最初にモジュールを読み込み、ドットの右に選びたい機能を書きます。",
    goal: "PillowからImageモジュールを読み込む",
    task: "最初の行を書き、用意したコードから Image.new を使えるようにしてください。横4、縦2画素と表示されます。",
    hint: "ライブラリの名前には PIL、PILから使いたい機能の集まりの名前には Image を書きます。",
    example: "from PIL import Image\nwith Image.new('RGB', (3, 2), 'red') as sample:\n    print(sample.size)",
    starter: "...  # Pillowから Image を読み込む\nwith Image.new('RGB', (4, 2), 'blue') as sample:\n    print(sample.size)",
    solution: "from PIL import Image\nwith Image.new('RGB', (4, 2), 'blue') as sample:\n    print(sample.size)",
    output: "(3, 2)",
    expected: "(4, 2)"
  },
  "PIL.Image.Image": {
    kind: "class",
    purpose: "Pillowで開いたり作ったりした画像が属する型です。画像の大きさや色の設定を読み、画像を変換して保存する操作を使えます。",
    inputs: [["Image.Image", "ドットの左はモジュール、右はその中にあるクラスです。画像を作るときは用意された Image.new(...) などの関数を使います。"]],
    result: "Image.new(...) の戻り値は Image.Image で表す型の画像です。この型を isinstance の2番目に渡すと、値がその型かを確認できます。",
    goal: "画像そのものと、画像の型を区別する",
    task: "sample がPillowの画像の型かを isinstance で確かめてください。結果は True です。",
    hint: "isinstance の最初の引数には調べる値を、2番目にはクラス Image.Image を渡します。",
    example: "from PIL import Image\nwith Image.new('RGB', (3, 2), 'red') as sample:\n    print(isinstance(sample, Image.Image))",
    starter: "from PIL import Image\nwith Image.new('L', (4, 2), 128) as sample:\n    is_image = ...\n    print(is_image)",
    solution: "from PIL import Image\nwith Image.new('L', (4, 2), 128) as sample:\n    is_image = isinstance(sample, Image.Image)\n    print(is_image)",
    output: "True",
    expected: "True"
  },
  "imageio.v2.mimsave": {
    kind: "function",
    purpose: "画像を並べたリストから、複数のコマを持つファイルを作ります。mimsave は mimwrite の別名です。",
    intro: "研究では2026年12月10日に削除された旧版の鉛直拡散フラックス用ノートは、描画した画像を get_writer と append_data で1コマずつGIFへ渡します。画像が少なく、すでに frames というリストにそろっているときは、この練習の mimsave で一括保存できます。",
    inputs: [
      ["uri", "保存先のパスです。ここでは名前が 'profile.gif' なのでGIFを作ります。"],
      ["ims", "コマにする画像の並びです。たとえば frames が画像3枚のリストなら、左から順に3コマになります。"],
      ["fps と loop", "このアプリのGIF用の処理では fps=10 で1コマが100ミリ秒、loop=0 で繰り返し回数を限定しません。このブラウザでは duration=100 でも同じ表示時間です。"]
    ],
    result: "例題では2枚の画像を渡すのでGIFに2コマ保存されます。保存した画像を再び開くと、コマ数2、1コマ100ミリ秒、繰り返し設定0が確認できます。",
    goal: "画像3枚を順番どおり1本のGIFにまとめる",
    task: "frames に入っている3枚を profile.gif に保存してください。fps は5、loop は0です。確認するとコマ数3、1コマ200ミリ秒になります。",
    hint: "mimsave の括弧の先頭に保存先、次に frames を書きます。その後ろに fps=5 と loop=0 を名前付きで指定します。",
    fixture: "import numpy as np\nfrom PIL import Image\ndef show_gif_details(path):\n    with Image.open(path) as gif:\n        print(gif.n_frames, gif.info['duration'], gif.info['loop'])",
    example: "import imageio.v2 as imageio\nframes = [np.full((2, 2, 3), value, dtype='uint8') for value in (25, 90)]\nimageio.mimsave('profile.gif', frames, fps=10, loop=0)\nshow_gif_details('profile.gif')",
    starter: "import imageio.v2 as imageio\nframes = [np.full((2, 2, 3), value, dtype='uint8') for value in (25, 90, 120)]\n...\nshow_gif_details('profile.gif')",
    solution: "import imageio.v2 as imageio\nframes = [np.full((2, 2, 3), value, dtype='uint8') for value in (25, 90, 120)]\nimageio.mimsave('profile.gif', frames, fps=5, loop=0)\nshow_gif_details('profile.gif')",
    output: "2 100 0",
    expected: "3 200 0"
  },
  "numpy.abs": {
    kind: "function",
    purpose: "数の符号を外して、大きさを求めます。塩分から基準を引いた結果に使うと、基準より小さい場合も大きい場合も、差を正の大きさで比べられます。",
    inputs: [["x", "絶対値を知りたい数や配列です。この例で np.abs に渡す値は、塩分から32を引いた [-3., 0., 4.] です。"]],
    result: "−3.0、0.0、4.0の絶対値は3.0、0.0、4.0です。np.abs は np.absolute の別名で、要素ごとに新しい値を返します。",
    goal: "塩分と基準値の差を、符号なしで表す",
    task: "difference に入った差の絶対値を np.abs で求め、distance に代入してください。29.5、32、33を基準32と比べます。",
    hint: "difference には [-2.5, 0.0, 1.0] が入っています。np.abs の括弧内に difference を一つ渡します。",
    example: "import numpy as np\nsalinity = np.array([29., 32., 36.])\ndifference = salinity - 32.0\ndistance = np.abs(difference)\nprint(distance.tolist())",
    starter: "import numpy as np\nsalinity = np.array([29.5, 32., 33.])\ndifference = salinity - 32.0\ndistance = ...\nprint(distance.tolist())",
    solution: "import numpy as np\nsalinity = np.array([29.5, 32., 33.])\ndifference = salinity - 32.0\ndistance = np.abs(difference)\nprint(distance.tolist())",
    output: "[3.0, 0.0, 4.0]",
    expected: "[2.5, 0.0, 1.0]"
  },
  "numpy.typing.NDArray": {
    kind: "attribute",
    purpose: "関数が受け取る値や返す値はNumPy配列で、要素はどの種類かを、型の注釈として書けます。",
    intro: "型の注釈は、関数の入力欄の名前の後ろに : を書いて添える情報です。この例では NDArray[np.float64] で、要素が64ビットの小数の配列だと伝えます。",
    inputs: [["角括弧内", "要素の型を一つ書きます。np.float64 は64ビットの小数です。元の解析では塩分を np.float64、水域の印を np.bool_ として表しています。"]],
    result: "関数を呼び出すと、定義で return に書いた処理が実行されます。注釈の有無で計算結果は変わらず、入力が違う種類や形だった場合の自動検査も行いません。",
    goal: "水域の真偽値配列という想定を、NDArrayで記録する",
    task: "引数 wet に、要素が np.bool_ のNumPy配列を受け取ると示す注釈を付けてください。用意された検査行で注釈が指定どおりか確かめます。",
    hint: "関数の最初の行で wet の次にコロンを書き、NDArray の角括弧内には np.bool_ を指定します。",
    example: "import numpy as np\nfrom numpy.typing import NDArray\n\ndef surface(values: NDArray[np.float64]):\n    return values[0]\n\nprint(surface(np.array([31.0, 32.0])))\nprint(surface.__annotations__['values'] == NDArray[np.float64])",
    starter: "import numpy as np\nfrom numpy.typing import NDArray\n\ndef surface(wet):\n    return wet[0]\n\nprint(surface(np.array([True, False])))\nprint(surface.__annotations__.get('wet') == NDArray[np.bool_])",
    solution: "import numpy as np\nfrom numpy.typing import NDArray\n\ndef surface(wet: NDArray[np.bool_]):\n    return wet[0]\n\nprint(surface(np.array([True, False])))\nprint(surface.__annotations__.get('wet') == NDArray[np.bool_])",
    output: "31.0\nTrue",
    expected: "True\nTrue"
  },
  "os.stat_result.st_size": {
    kind: "attribute",
    purpose: "普通のファイルに保存されているデータの長さをバイト数で読み取ります。格子データを開く前に、想定した長さと一致するかを確認できます。",
    inputs: [["info", "path.stat() で取得したファイルの情報です。path には、確認するファイルを指す Path を入れます。"]],
    result: "見本の b'1234' には4個のバイトがあり、info.st_size は整数の4です。st_size の直後に丸括弧を書くと、得られた数を呼ぼうとしてエラーになります。",
    goal: "バイナリのファイルの長さを読み、期待するバイト数と照合する",
    task: "配列を読む前の確認として、info の st_size を length に入れてください。用意したファイルは12バイトです。",
    hint: "info は、ファイルを指す path から stat() で取得した情報です。length に入れるのは info が持つ st_size です。",
    example: "from pathlib import Path\npath = Path('sample.bin')\npath.write_bytes(b'1234')\ninfo = path.stat()\nlength = info.st_size\nprint(length)",
    starter: "from pathlib import Path\npath = Path('sample.bin')\npath.write_bytes(b'123456789012')\ninfo = path.stat()\nlength = ...\nprint(length)",
    solution: "from pathlib import Path\npath = Path('sample.bin')\npath.write_bytes(b'123456789012')\ninfo = path.stat()\nlength = info.st_size\nprint(length)",
    output: "4",
    expected: "12"
  }
};
