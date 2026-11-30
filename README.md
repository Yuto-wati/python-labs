# Python Lab

Python未経験者が、KINACOの5種類の解析を白紙から書けるようになるためのブラウザ教材です。

## 起動

リポジトリのルートで `python -m http.server 8000 --directory dist` を実行し、ブラウザで `http://localhost:8000` を開きます。初回実行時はPython環境とライブラリの読み込みにネット接続が必要です。

サイドバーの「KINACO解析の学習ガイド」に学ぶ順番、5本との対応、総合課題の共通仕様があります。例題・補助つき・白紙・解答例のエディタは別々に保存します。「判定する」は模擬データで数値や保存形式を確認します。課題を手元のPythonまたはJupyterで試す場合は NumPy、Matplotlib、ImageIO、Pillow を用意します。

## 公開版

公開版は Cloudflare Pages（プロジェクト `python-lab`、https://python-lab-dms.pages.dev ）で配信します。`main` に push されると（PRのマージを含む）、`.github/workflows/deploy.yml` が教材のテスト（`tests/kinaco-lessons.mjs`、`tests/dictionary-lessons.mjs`、`tests/python-editor.mjs`、`tests/python-errors.mjs`、Pyodide での `tests/course-exercises.mjs ... all`）を実行し、すべて通ったときだけ `dist/` を公開します。テストが失敗した版は公開されず、前の公開版がそのまま残ります。main 宛てのPRも同じテストを実行します。PRの段階では公開しません。

- 更新の履歴と結果は、GitHub の **Actions** タブの「Deploy Python Lab to Cloudflare Pages」で確かめます。Cloudflare のダッシュボードの **Workers & Pages → python-lab → Deployments** にも、公開した版が並びます。
- 手動で公開し直すときは、Actions 画面の **Run workflow** から `main` を選んで実行します。
- 前の版に戻すときは、Cloudflare の **Deployments** で戻したい版の **Rollback** を使います。
- 公開には、GitHub の **Settings → Secrets and variables → Actions** に `CLOUDFLARE_API_TOKEN`（Cloudflare の API トークン。権限は **Account → Cloudflare Pages → Edit**）が必要です。
- 開ける人は Cloudflare Access（Zero Trust）で、許可したメールアドレスに限定します。許可する人を増やすときは、Zero Trust の **Access → Applications → Python Lab → Policies** にメールアドレスを足します。

## 教材の確認

[教材の設計ルールとこれまでの要件](LEARNING-GUIDE.md) を確認してください。新しいことは1レッスンで1つ扱い、既出の処理をまとめて使う課題には、先に学べる小レッスンを用意します。

`node tests/kinaco-lessons.mjs` で各演習の例題と、模範実装に対する判定ケースをローカルPythonで再実行できます。第1引数でテスト用Pythonの実行ファイルを指定できます。

`node tests/course-exercises.mjs /path/to/pyodide.mjs all` でアプリのPythonワーカーを使って全演習の解答を実行できます。ブラウザと同じ Pyodide 0.27.7 を使います。明記した出力や図の枚数、判定ケース、総合課題のZIPを確認します。

`node tests/dictionary-lessons.mjs` では、全項目の前提へのリンク、読み方の練習、見本と解答の途中の値を確認します。教材のコードを変更したときは `python tools/build-lesson-prerequisites.py`、`python tools/build-lesson-walkthroughs.py`、`node tools/build-lesson-values.mjs /path/to/pyodide.mjs` で画面が使うデータを更新します。

研究コードとのずれは、研究リポジトリを最新の `main` に更新し、Python Labのルートから `python tools/check-research-sync.py /path/to/river-plume-research --markdown` を実行すると確認できます。Python 3.12とNode.jsを使い、研究コードを実行せずに解析します。未収録の名前、古いNotebook・`plume`参照、ファイル別の使用回数が表示されます。解析Notebookのトップレベルの関数は、未収録・引数違い・削除・一致をセル番号付きで確認できます。出典を指定していない教材は、必要に応じて旧研究版を `--previous-research` で渡すと削除も比較できます。収録済みの項目の使用回数も見るには `--all-uses` を指定します。除外名は `tools/research-sync-exclusions.txt` で編集でき、`--exclude` で別のリストも渡せます。メソッドの集計は静的に呼び出し先をたどれる範囲です。plumeの内部名も未収録一覧に出すには `--include-private` を指定します。

`dist/kinaco-api.json` は、添付リファレンスの付録から公式API名とリンクを抽出した索引です。更新時は `node tools/build-api-index.mjs <リファレンス.md>` で再生成します。

日本語解説は `dist/kinaco-reference.html` にあります。資料の本文とコード例を更新するときは `node tools/build-kinaco-reference.mjs <リファレンス.md>` を実行します。
