---
order: 1
slug: "container"
title: "container"
points: 100
difficulty: "introduction"
solvedAt: "2026-07-25T12:38:00+09:00"
solvedDisplay: "2026.07.25 12:38 JST"
answerType: "flag"
answer: "Diver26{9974565}"
publish: true
evidence: []
sources: []
---
### 課題

この黄色いコンテナを最近まで運んでいた船のIMO番号を答えよ。  
例えば、IMO番号が1234567だった場合、Flagは `Diver26{1234567}` となる。

> Answer the IMO number of the ship that was transporting this yellow container until recently.  
> For example, if the IMO number were 1234567, the flag should be `Diver26{1234567}`.

### Flag

```text
Diver26{9974565}
```

### 正解日時

2026年7月25日 12:38

### 解法

1. 写真に写っているコンテナ番号を読み取った。会話では、次の2本の番号を手掛かりとして調査している。

   ```text
   MSMU1452969
   TWCU2161670
   ```

   `MSMU1452969`は画像が荒く、一部の数字を読み違えている可能性があった。一方、`TWCU2161670`も同じ港に写っていたため、両方を検索材料にした。

2. コンテナ番号の先頭4文字は、コンテナの所有者・運用者を示す所有者コードであり、それだけでは直前に積載していた船舶までは分からない。そこで、MSCの公式コンテナ追跡ページで番号を照会した。

   ```text
   https://www.msc.com/ja/track-a-shipment
   ```

3. 追跡結果から、次の船名・航海番号を確認した。

   ```text
   MSC BENIN IP622R
   ```

   このうち、`MSC BENIN`が船名、`IP622R`が航海番号と判断した。

4. 船名`MSC BENIN`を船舶データベースや検索エンジンで照合し、IMO番号が`9974565`であることを確認した。

5. IMO番号を指定形式に入れて提出した。

   ```text
   Diver26{9974565}
   ```
