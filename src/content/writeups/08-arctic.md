---
order: 8
slug: "arctic"
title: "arctic"
points: 277
difficulty: "medium"
solvedAt: "2026-07-25T16:54:00+09:00"
solvedDisplay: "2026.07.25 16:54 JST"
answerType: "flag"
answer: "Diver26{U51909DL2002PTC114202}"
publish: true
evidence: []
sources: []
---
### 課題

2025年、インドにて「Westarctica」の大使を名乗り、詐欺を働いていた人物が逮捕された。

以下のニュースに添付されている同国の偽造外交官ナンバープレートは、彼が経営に携わる特定の法人名義で登録されていた。  
この法人の21桁からなる企業識別番号（CIN）を答えよ。

<https://www.abc.net.au/news/2025-07-25/man-arrested-for-running-fake-embassy-in-india/105571606>

例えば、CINが `123456789ABCDEFG` であれば、Flagは `Diver26{123456789ABCDEFG}` となる。

> In 2025, a person posing as an ambassador for "Westarctica" was arrested in India for committing fraud.
>
> The fake diplomatic license plate of the micronation, shown in the photo attached to the news article below, was registered under a specific corporation that this individual was involved in managing.  
> Answer the 21-digit Corporate Identification Number (CIN) for this company.
>
> <https://www.abc.net.au/news/2025-07-25/man-arrested-for-running-fake-embassy-in-india/105571606>
>
> For example, if the CIN is `123456789ABCDEFG`, the flag should be `Diver26{123456789ABCDEFG}`.

### Flag

```text
Diver26{U51909DL2002PTC114202}
```

### 正解日時

2026年7月25日 16:54

### 解法

1. 問題文で指定されたABC Newsの記事を開き、掲載画像を確認した。

   ```text
   https://www.abc.net.au/news/2025-07-25/man-arrested-for-running-fake-embassy-in-india/105571606
   ```

2. Westarcticaの偽造外交官プレートが付けられた車両の画像を拡大すると、その下にインドの通常ナンバープレートが写っていた。

   ```text
   DL4CR8559
   ```

3. このナンバーを、インドの車両登録情報を照会できるVahan Detailsで検索した。

   ```text
   https://vahandetails.com/
   ```

4. 照会結果から、車両の登録名義が次の法人であることを確認した。

   ```text
   INDIRA BUSINESS (INDIA) PRIVATE LIMITED
   ```

5. ABC Newsの記事では、偽の大使館を運営していた人物が`Harshvardhan Jain`であることが記載されていた。車両照会で得た登録法人について、同人が経営に関与した法人として照合した。

6. 法人名をそのままGoogle検索し、インド企業情報サイトの会社ページへ到達した。確認に使用できるページは次のとおり。

   ```text
   https://www.zaubacorp.com/INDIRA-BUSINESS-INDIA-PRIVATE-LIMITED-U51909DL2002PTC114202
   ```

   ```text
   https://www.indiafilings.com/search/indira-business-india-private-limited-cin-U51909DL2002PTC114202
   ```

7. 会社情報から、対象法人の基本情報を確認した。

   - **法人名:** `INDIRA BUSINESS (INDIA) PRIVATE LIMITED`
   - **CIN:** `U51909DL2002PTC114202`
   - **設立日:** 2002年2月13日
   - **登録地:** Delhi
   - **登録住所:** `H-10 SHIVAJI PARK, PUNJABI BAGH, NEW DELHI, DELHI 110026`
   - **状態:** `Strike Off`

8. 問題で求められている21桁のCINは次の値だった。

   ```text
   U51909DL2002PTC114202
   ```

9. 指定形式に入れて提出した。

   ```text
   Diver26{U51909DL2002PTC114202}
   ```
