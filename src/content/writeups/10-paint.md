---
order: 10
slug: "paint"
title: "paint"
points: 400
difficulty: "easy"
solvedAt: "2026-07-26T00:29:00+09:00"
solvedDisplay: "2026.07.26 00:29 JST"
answerType: "flag"
answer: "Diver26{James Kamande_The Maiden}"
publish: true
evidence: []
sources: []
---
### 課題

対象サイト：<https://artexpress.co.ke/product/the-lady-at-the-hotel/>

このサイトで「The lady at the hotel」と称されている絵画は、反転された同じ構図のものが別の題名で紹介されていることが確認されている。

この絵画の**作者（英語表記）**と、**反転された画像で紹介されている題名（英語表記）**をアンダーバー（`_`）で区切って答えよ。

例えば、Leonardo da Vinciの「Adoration of the Magi」が答えであるとき、Flagは `Diver26{Leonardo da Vinci_Adoration of the Magi}` となる。

> It has been confirmed that the painting referred to as "The lady at the hotel" on this site is also presented under a different title with the same composition but in a reversed orientation.
>
> Answer the artist's name in English and the title used for the reversed image in English, separated by an underscore (`_`).
>
> For example, if the answer were "Adoration of the Magi" by Leonardo da Vinci, the flag should be `Diver26{Leonardo da Vinci_Adoration of the Magi}`.

### Flag

```text
Diver26{James Kamande_The Maiden}
```

### 正解日時

2026年7月26日 0:29

### 解法

1. ArtExpressの商品ページに掲載された「The lady at the hotel」の絵をスクリーンショットにした。

   ```text
   https://artexpress.co.ke/product/the-lady-at-the-hotel/
   ```

2. そのスクリーンショットを使って画像検索したところ、同じ絵を撮影したInstagram投稿が検索結果に現れた。

3. そのInstagram投稿では、絵が飾られているギャラリーのアカウントがタグ付けされていた。タグからギャラリーのInstagramアカウントへ移動した。

4. ギャラリーの過去投稿画像を順に確認していると、元の商品画像と同じ構図を**左右反転した絵**を紹介している投稿が見つかった。

5. その投稿から、作者名と反転画像で使用されている題名を確認した。

   - **作者:** `James Kamande`
   - **反転画像での題名:** `The Maiden`

6. 問題文の指定どおり、作者名と題名をアンダーバーで連結した。

   ```text
   James Kamande_The Maiden
   ```

7. 指定形式に入れて提出した。

   ```text
   Diver26{James Kamande_The Maiden}
   ```
