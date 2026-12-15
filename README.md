# Python Lab

Python未経験者が、KINACOの5種類の解析を白紙から書けるようになるためのブラウザ教材です。

## 起動

リポジトリのルートで `python -m http.server 8000 --directory dist` を実行し、ブラウザで `http://localhost:8000` を開きます。初回実行時はPython環境とライブラリの読み込みにネット接続が必要です。

サイドバーの「KINACO解析の学習ガイド」に学ぶ順番、5本との対応、総合課題の共通仕様があります。例題・補助つき・白紙・解答例のエディタは別々に保存します。「判定する」は模擬データで数値や保存形式を確認します。課題を手元のPythonまたはJupyterで試す場合は NumPy、Matplotlib、ImageIO、Pillow を用意します。

## 公開版とテスト

公開版は GitHub Pages で配信します。`.github/workflows/pages.yml`（「Test and deploy Python Lab」）が、次のように動きます。

| きっかけ | 動き |
| --- | --- |
| main 宛てのPR | 教材のテストだけを実行する（公開しない） |
| main への push（PRのマージを含む）、Actions 画面の **Run workflow** | 教材のテストを実行し、すべて通ったときだけ `dist/` を GitHub Pages に公開する |

テストは `tests/kinaco-lessons.mjs`、`tests/dictionary-lessons.mjs`、`tests/python-editor.mjs`、Pyodide での `tests/python-errors.mjs` と `tests/course-exercises.mjs ... all` です。テストが失敗した版は公開されず、前の公開版がそのまま残ります。 Pyodide の部品は、テストの前に `tools/prefetch-pyodide-packages.mjs` が CDN の一時的な失敗をやり直しながら取得し、GitHub Actions のキャッシュに保存して次の実行で使い回します。

- 更新の履歴と結果は、GitHub の **Actions** タブの「Test and deploy Python Lab」で確かめます。
- 手動で公開し直すときは、同じ画面の **Run workflow** から `main` を選んで実行します。
- 初めて使うときは、リポジトリの **Settings → Pages** で **Source** を **GitHub Actions** にします。
- GitHub Pages のサイトとこのリポジトリは、誰でも開けます。

## 教材の確認

[教材の設計ルールとこれまでの要件](LEARNING-GUIDE.md) を確認してください。新しいことは1レッスンで1つ扱い、既出の処理をまとめて使う課題には、先に学べる小レッスンを用意します。

`node tests/kinaco-lessons.mjs` で各演習の例題と、模範実装に対する判定ケースをローカルPythonで再実行できます。第1引数でテスト用Pythonの実行ファイルを指定できます。

`node tests/course-exercises.mjs /path/to/pyodide.mjs all` でアプリのPythonワーカーを使って全演習の解答を実行できます。ブラウザと同じ Pyodide 0.27.7 を使います。明記した出力や図の枚数、判定ケース、総合課題のZIPを確認します。

`node tests/dictionary-lessons.mjs` では、全項目の前提へのリンク、読み方の練習、見本と解答の途中の値を確認します。教材のコードを変更したときは `python tools/build-lesson-prerequisites.py`、`python tools/build-lesson-walkthroughs.py`、`node tools/build-lesson-values.mjs /path/to/pyodide.mjs` で画面が使うデータを更新します。

研究コードとのずれは、研究リポジトリを最新の `main` に更新し、Python Labのルートから `python tools/check-research-sync.py /path/to/river-plume-research --markdown` を実行すると確認できます。Python 3.12とNode.jsを使い、研究コードを実行せずに解析します。解析ディレクトリ直下のNotebook、`src/plume/*.py`、`tools/**/*.py`、`config/*.py` と、実験設定 `experiment-settings/Fr_2/` を読みます。解析ディレクトリは現行版の `analysis/` と移動前の `experiments/Fr/analysis/` に対応しています。未収録の名前、古いNotebook・`plume`参照、ファイル別の使用回数が表示されます。解析Notebookのトップレベルの関数は、未収録・引数違い・削除・一致をセル番号付きで確認できます。出典を指定していない教材は、必要に応じて旧研究版を `--previous-research` で渡すと削除も比較できます。収録済みの項目の使用回数も見るには `--all-uses` を指定します。除外名は `tools/research-sync-exclusions.txt` で編集でき、`--exclude` で別のリストも渡せます。メソッドの集計は静的に呼び出し先をたどれる範囲です。plumeの内部名も未収録一覧に出すには `--include-private` を指定します。

辞書からコード欄へ移す機能も、同じ `dist/plume-source/*.json` の原文を使います。研究コードの辞書に収録する原文は、`python tools/build-plume-source.py /path/to/river-plume-research <コミット>` で更新します。研究リポジトリの最新 `main` を取得し、上の同期ツールの関数・メソッドの差分を見て日本語の解説と行番号を `tools/plume-source-notes.json` で更新してから再生成してください。生成対象は `analysis/src/plume/*.py` です。移動前のコミットを指定して再生成する場合は、そのコミットの `experiments/Fr/analysis/src/plume/*.py` を読みます。Notebookからは参照先とセル番号を取得します。原文の照合には `python tests/plume-source.py /path/to/river-plume-research --require-notes` を実行してください。

`dist/kinaco-api.json` は、添付リファレンスの付録から公式API名とリンクを抽出した索引です。更新時は `node tools/build-api-index.mjs <リファレンス.md>` で再生成します。

日本語解説は `dist/kinaco-reference.html` にあります。資料の本文とコード例を更新するときは `node tools/build-kinaco-reference.mjs <リファレンス.md>` を実行します。

## 作業メモ（Obsidian）

`notes/` は作業を始めるときに読む短いメモです。Obsidian で `notes` フォルダーを保管庫として開くと、リンクでたどれます。入口は [作業メモの索引](notes/索引.md) です。
