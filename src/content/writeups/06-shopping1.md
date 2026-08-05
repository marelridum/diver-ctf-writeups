---
order: 6
slug: "shopping1"
title: "shopping1"
points: 100
difficulty: "easy"
solvedAt: "2026-07-25T14:57:00+09:00"
solvedDisplay: "2026.07.25 14:57 JST"
answerType: "flag"
answer: "Diver26{smpri194-beep}"
publish: true
evidence: []
sources: []
---
### 課題

あるECサイトを利用したユーザーから、「このサイトで登録したクレジットカードの情報が漏洩しているようだ」という通報が複数件届いた。  
調査したところ、このサイトのページの一部が改竄されているようだ。

配信元として悪用されているライブラリのソースコードを公開しているGitHubアカウント名を特定せよ。  
例えば、アカウント名が `example` であった場合、Flagは `Diver26{example}` となる。

対象サイト：<https://shop.attic-findings.com/>

> We have received multiple reports from users of an e-commerce site, claiming that the credit card information they registered on the site appears to have been leaked.  
> Upon investigation, it turned out that part of the site's pages had been tampered with.
>
> Identify the name of the GitHub account publishing the source code of the library being abused as the distribution source.  
> For example, if the account name is `example`, the flag should be `Diver26{example}`.
>
> Target site: <https://shop.attic-findings.com/>

### Flag

```text
Diver26{smpri194-beep}
```

### 正解日時

2026年7月25日 14:57

### 解法

1. 対象サイトをブラウザで確認し、ページのソースコードや開発者ツールから、サイト本来のものではない外部JavaScript・ライブラリの読込み先を調べた。

   ```text
   https://shop.attic-findings.com/
   ```

2. 読み込まれていた外部ライブラリの**配信ドメイン**へアクセスしたところ、そのページ内にGitHubへのリンクが掲載されていた。

3. そのGitHubリンクをたどると、GitHub Gist上のコードに行き着いた。Gistの通常画面だけでなく、リビジョン履歴も確認した。調査対象となったGistは次のものだった。

   ```text
   https://gist.github.com/smpri194-beep/d3caac338832b3933e04e7dee256e7b9/revisions
   ```

4. URLおよびGistの所有者表示から、コードを公開しているGitHubアカウント名が`smpri194-beep`であることを確認した。

5. 指定形式に入れて提出した。

   ```text
   Diver26{smpri194-beep}
   ```

#### 調査上の補足

- Gitがインストールされておらず、PowerShell、`winget`、管理者権限も利用できなかったため、ローカルへcloneせずブラウザ上のGistリビジョン画面を使った。
