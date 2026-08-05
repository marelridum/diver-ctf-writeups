---
order: 3
slug: "read-qr"
title: "read_qr"
points: 100
difficulty: "introduction"
solvedAt: "2026-07-25T12:59:00+09:00"
solvedDisplay: "2026.07.25 12:59 JST"
answerType: "flag"
answer: "Diver26{https://qr.intro26.workers.dev/q/y0u_r34d_7h3_qr_wi7h0u7_4cc3ss}"
publish: true
evidence: []
sources: []
---
### 課題

このQRコードには何というURLが記録されているのだろうか。  
例えば `https://x.com/DIVER_OSINT_CTF` というURLが記録されていた場合、Flagは `Diver26{https://x.com/DIVER_OSINT_CTF}` となる。

> What URL is stored in this QR code?  
> If it is `https://x.com/DIVER_OSINT_CTF`, the flag should be `Diver26{https://x.com/DIVER_OSINT_CTF}`.

### Flag

```text
Diver26{https://qr.intro26.workers.dev/q/y0u_r34d_7h3_qr_wi7h0u7_4cc3ss}
```

### 正解日時

2026年7月25日 12:59

### 解法

1. 問題画像のQRコードを、iPhoneのカメラで読み取った。

2. カメラに表示されたURLは開かず、そのまま文字列としてコピーした。したがって、リダイレクト先ではなく、QRコード内に直接記録されているURLを取得している。

3. 読み取れたURLは次のとおりだった。

   ```text
   https://qr.intro26.workers.dev/q/y0u_r34d_7h3_qr_wi7h0u7_4cc3ss
   ```

4. URL全体を指定形式に入れて提出した。

   ```text
   Diver26{https://qr.intro26.workers.dev/q/y0u_r34d_7h3_qr_wi7h0u7_4cc3ss}
   ```

#### 補足

リンク先へアクセスせず、iPhoneのカメラが認識したURLをコピーしただけなので、アクセスによる影響を避けながら格納文字列を確認できた。
