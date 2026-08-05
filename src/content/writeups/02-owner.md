---
order: 2
slug: "owner"
title: "owner"
points: 100
difficulty: "introduction"
solvedAt: "2026-07-25T12:43:00+09:00"
solvedDisplay: "2026.07.25 12:43 JST"
answerType: "flag"
answer: "Diver26{Australia}"
publish: true
evidence: []
sources: []
---
### 課題

この車両を保有している国家を英語で答えよ。  
例えば日本の場合、Flagは `Diver26{Japan}` となる。

> Answer the country which owns this vehicle in English.  
> For example, if it is Japan, the flag should be `Diver26{Japan}`.

### Flag

```text
Diver26{Australia}
```

### 正解日時

2026年7月25日 12:43

### 解法

1. 車両のナンバープレートに、日本の外交団用ナンバーで使用される「外」の文字があることを確認した。

2. 外交団用ナンバーでは、数字部分の一部が国・機関を識別するコードとして用いられる。画像から読み取れる国コードは`04`だった。

3. 国別コードの対応表で`04`を確認すると、オーストラリアに割り当てられていた。

4. 国名を英語で指定形式に入れて提出した。

   ```text
   Diver26{Australia}
   ```
