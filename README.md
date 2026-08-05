# DIVER OSINT CTF 2026 Write-ups

DIVER OSINT CTF 2026のWrite-upを、縦型タイムラインで閲覧できるAstroサイトです。

## 収録内容

- 11課題の問題文、Flag、正解日時、解法
- 表示中の課題に連動する固定ヘッダーとタイムライン
- PC・スマートフォン対応レイアウト
- GitHub Pagesへの自動デプロイ設定

## ローカルで確認する

Node.js 22以降を推奨します。

```bash
npm install
npm run dev
```

ターミナルに表示されたローカルURLをブラウザで開きます。

公開用の静的ファイルを生成して確認する場合は、次を実行します。

```bash
npm run build
npm run preview
```

## GitHubへ登録する

GitHubでREADMEなしの空リポジトリを作成し、このREADMEがあるフォルダで次を実行します。

```bash
git init
git branch -M main
git add .
git commit -m "Initial DIVER CTF writeups site"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

`USERNAME`と`REPOSITORY`は、作成したリポジトリのURLに置き換えてください。

## GitHub Pagesで公開する

1. GitHubのリポジトリで `Settings` を開く
2. `Pages` を開く
3. `Build and deployment` の `Source` を `GitHub Actions` にする
4. `Actions` タブで `Deploy Astro to GitHub Pages` の完了を待つ

`main`ブランチへpushすると、`.github/workflows/deploy.yml`がサイトを自動でビルドして公開します。

## 文章を修正する

課題ごとの本文は `src/content/writeups/` のMarkdownに分かれています。該当ファイルを編集すると、表示にも反映されます。

## 公開前の確認

```bash
npm run check:public
npm run build
```

`link`課題に伏せるべき人物情報が混入していないかを含め、[PUBLICATION_CHECKLIST.md](PUBLICATION_CHECKLIST.md)も確認してください。

## 静的モック

`static-preview/index.html` は、Astroを起動せずUIを確認するための単体HTMLです。公開時はAstro版が使用されます。
