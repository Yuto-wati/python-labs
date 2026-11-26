const frPillowPngFixture = `from PIL import Image

with Image.new("RGBA", (3, 2), (20, 40, 60, 128)) as prepared:
    prepared.save("sample.png", format="PNG")
with Image.new("RGBA", (4, 1), (90, 30, 10, 64)) as prepared:
    prepared.save("practice.png", format="PNG")`;

function frPillowOpen(name, header) {
  return `from PIL import Image

` + header + `  # ` + name + `
    print(source.format, source.size)`;
}

function frPillowConvert(name, line) {
  return `from PIL import Image

with Image.open("` + name + `") as source:
    print(source.mode, source.getpixel((0, 0)))
    ` + line + `
print(frame.mode, frame.getpixel((0, 0)))`;
}

const frPillowGifFixture = `from PIL import Image, ImageSequence

def read_gif_details(path):
    with Image.open(path) as saved:
        colors = []
        delays = []
        for frame in ImageSequence.Iterator(saved):
            rgb = frame.convert("RGB")
            try:
                colors.append(rgb.getpixel((0, 0)))
            finally:
                rgb.close()
            delays.append(frame.info["duration"])
        return saved.n_frames, delays, colors, saved.info["loop"]`;

function frPillowSave(fps, appendLine) {
  return `from PIL import Image

fps = ` + fps + `
duration_ms = max(10, round(1000.0 / fps))
first = Image.new("RGB", (2, 2), "red")
second = Image.new("RGB", (2, 2), "green")
third = Image.new("RGB", (2, 2), "blue")
first.save(
    "profile.gif", format="GIF", save_all=True,
    ` + appendLine + `
    duration=duration_ms, loop=0, disposal=2,
)
count, delays, colors, loop = read_gif_details("profile.gif")
print("コマ数", count)
print("各コマのミリ秒", delays)
print("色の順", colors)
print("繰り返し設定", loop)`;
}

function frPillowClose(name, action) {
  return `from PIL import Image

with Image.open("` + name + `") as source:
    frame = source.convert("RGB")

try:
    print(frame.getpixel((0, 0)))
finally:
    ` + action + `

try:
    frame.getpixel((0, 0))
except ValueError:
    print("閉じた画像は読み取れません")`;
}

const frPillowPractices = {
  "PIL.Image.open": {
    kind: "function",
    goal: "PNGを開き、画像の形式と横・縦の画素数を確認する。",
    purpose: "名前で指定した画像ファイルを開いて、形式や大きさを調べたり画素を読んだりできる値を返します。",
    intro: "Pillowは画像を読み書きする道具です。読み込む名前は PIL で、from PIL import Image と書きます。演習には横3・縦2画素の sample.png と、横4・縦1画素の practice.png を用意しています。",
    inputs: [
      ["fp", "開くファイル名や Path を渡します。Image.open('sample.png') の括弧内は、用意した画像を指す文字列です。"],
      ["mode", "省略すれば 'r' となり、読み取り用に開きます。"],
      ["formats", "省略するとPillowが対応する形式から判別します。['PNG'] と指定するとPNGとして開けるかだけを試します。"]
    ],
    result: "見本の Image.open('sample.png') が返した画像が、with の as の後ろにある source に入ります。source.format は 'PNG'、source.size は (横の画素数, 縦の画素数) の順で (3, 2) です。必要な画素の読み取りは with の内側で行い、その範囲を出るとファイルを閉じます。",
    task: "練習用コードの with に Image.open を書き、ファイル 'practice.png' を開いてください。source が PNG と (4, 1) を持つことを確かめます。",
    hint: "with の右に Image.open('practice.png') を置きます。後ろに用意された as source で、開いた画像を source として受け取ります。",
    fixture: frPillowPngFixture,
    example: frPillowOpen("横3・縦2の画像を開く", "with Image.open('sample.png') as source:"),
    starter: frPillowOpen("ここに画像を開く式を書く", "with ... as source:"),
    solution: frPillowOpen("横4・縦1の画像を開く", "with Image.open('practice.png') as source:"),
    output: "PNG (3, 2)",
    expected: "PNG (4, 1)"
  },
  "PIL.Image.Image.convert": {
    kind: "method",
    goal: "画像の色の持ち方をRGBにそろえ、変換後の画像を受け取る。",
    purpose: "1画素を何個の数で表すかを指定し、その形に変換した別の画像を返します。",
    intro: "RGBは赤・緑・青の3成分です。RGBAは最後に透明度を表すAも持ち、4個の数になります。ここではPNGのRGBAを、GIFに渡す前に同じRGBへそろえます。",
    inputs: [
      ["source", "ドットの左に、Image.open で開いたPNGを入れます。見本では1画素の色が (20, 40, 60, 128) のRGBA画像です。"],
      ["mode", "作りたい画像の色の種類です。'RGB' なら赤・緑・青の3成分にします。"]
    ],
    result: "source.convert('RGB') は (20, 40, 60, 128) の4番目の成分128を外し、残る3成分を持つ別の画像を作って frame に返します。frame の画素は、source を開いた with を出た後でも (20, 40, 60) と読めます。",
    task: "用意された 'practice.png' を開いた場所で source.convert('RGB') を実行し、frame に入れてください。元の画素 (90, 30, 10, 64) から、変換後の画素 (90, 30, 10) を読みます。",
    hint: "埋める行は frame = source.convert('RGB') です。次の print は with を出た位置にあり、変換後の画素を表示します。",
    fixture: frPillowPngFixture,
    example: frPillowConvert("sample.png", "frame = source.convert('RGB')"),
    starter: frPillowConvert("practice.png", "frame = ...  # RGB画像を作る式を書く"),
    solution: frPillowConvert("practice.png", "frame = source.convert('RGB')"),
    output: "RGBA (20, 40, 60, 128)\nRGB (20, 40, 60)",
    expected: "RGBA (90, 30, 10, 64)\nRGB (90, 30, 10)"
  },
  "PIL.Image.Image.save": {
    kind: "method",
    goal: "最初の画像に続くコマを順番どおりに付け、GIFとして保存する。",
    purpose: "画像を指定したファイルへ書き出します。GIFでは最初のコマに後ろの画像を付けて動きにできます。",
    intro: "コマは動画の中の1枚の画像です。1秒間に5枚の5 fpsなら、1コマは1000 ÷ 5 = 200ミリ秒です。例では赤の後に青を付けます。練習では赤の後に緑、青を付け、4 fpsの250ミリ秒で保存します。",
    inputs: [
      ["first とファイル名", "first は最初の赤い画像で、ドットの左に書きます。括弧の最初に書く 'profile.gif' は保存先の名前です。"],
      ["format='GIF'", "指定された名前のファイルに、GIF形式で画像を書き込みます。"],
      ["save_all=True", "最初のコマと、追加で指定したコマを一緒に保存します。"],
      ["append_images", "2コマ目以降の画像です。例の [third] は青だけ、練習の [second, third] は緑、青の順です。解析ノートブックでは必要になった順に画像を返すジェネレーターを渡しています。"],
      ["duration", "1コマの表示時間をミリ秒で渡します。練習での duration_ms は max(10, round(1000.0 / 4)) なので250です。GIFの記録は10ミリ秒刻みで、250はそのまま保存できます。"],
      ["loop=0", "GIFを繰り返して表示する設定です。0は回数を限定せずに繰り返します。"],
      ["disposal=2", "1コマの表示後に、そのコマの領域を背景に戻してから次のコマに進む指定です。"]
    ],
    result: "保存すると profile.gif ができます。用意された read_gif_details で開き直し、赤、緑、青の3コマが順どおりに並び、各コマが250ミリ秒、繰り返し設定が0であることを出力欄で確かめます。",
    task: "赤い first の後ろに緑の second、青の third が続くように、append_images に [second, third] を指定してください。用意された4 fpsの設定で保存し、3コマと [250, 250, 250] ミリ秒を確認します。",
    hint: "最初の first は first.save(...) の呼び出しで既に使っています。append_images に並べるのは2番目以降の2枚です。",
    fixture: frPillowGifFixture,
    example: frPillowSave(5, "append_images=[third],"),
    starter: frPillowSave(4, "append_images=...,  # 赤の後ろに付ける画像のリストを書く"),
    solution: frPillowSave(4, "append_images=[second, third],"),
    output: "コマ数 2\n各コマのミリ秒 [200, 200]\n色の順 [(255, 0, 0), (0, 0, 255)]\n繰り返し設定 0",
    expected: "コマ数 3\n各コマのミリ秒 [250, 250, 250]\n色の順 [(255, 0, 0), (0, 128, 0), (0, 0, 255)]\n繰り返し設定 0"
  },
  "PIL.Image.Image.close": {
    kind: "method",
    goal: "変換した画像を使い終えたときに閉じ、画素が読めなくなることを確認する。",
    purpose: "画像が持つ画素データを解放し、その画像の読み取りを終わりにします。",
    intro: "PNGを開いた with が終わっても、source.convert('RGB') が作った別の画像 frame は残ります。解析ノートブックではコマをGIFの保存へ渡し、使い終えたコマは finally の中で閉じます。",
    inputs: [
      ["frame", "ドットの左は、もう使う予定のない画像です。例ではPNGをRGBへ変えた別の画像を置きます。"],
      ["()", "close の呼び出しに渡す引数はありません。frame.close() と空の括弧を付けると処理が動きます。"]
    ],
    result: "見本では frame の画素 (20, 40, 60) を一度だけ読み、finally の中で閉じます。後から同じ画素を再び読もうとすると ValueError になるので、確認用の except が「閉じた画像は読み取れません」と表示します。",
    task: "練習用コードの finally の内側に frame.close() を書いてください。一度目には (90, 30, 10) が表示され、閉じた後には「閉じた画像は読み取れません」と表示されます。",
    hint: "閉じる相手は変換後の frame です。finally の次の行は、用意された字下げの位置のままにします。",
    fixture: frPillowPngFixture,
    example: frPillowClose("sample.png", "frame.close()"),
    starter: frPillowClose("practice.png", "...  # 変換済み画像を閉じる"),
    solution: frPillowClose("practice.png", "frame.close()"),
    output: "(20, 40, 60)\n閉じた画像は読み取れません",
    expected: "(90, 30, 10)\n閉じた画像は読み取れません"
  }
};
