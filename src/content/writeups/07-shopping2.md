---
order: 7
slug: "shopping2"
title: "shopping2"
points: 275
difficulty: "medium"
solvedAt: "2026-07-25T15:57:00+09:00"
solvedDisplay: "2026.07.25 15:57 JST"
answerType: "flag"
answer: "Diver26{plain-cherry-ca06.smpri194.workers.dev}"
publish: true
evidence: []
sources: []
---
### 課題

`shopping1`で特定した攻撃者は別のキャンペーンも並行運用しているらしい。並行キャンペーンサイトのFQDNを特定せよ。  
例えば、FQDNが `campaign.example.com` の場合、Flagは `Diver26{campaign.example.com}` となる。

> The attacker identified in `shopping1` appears to be running another campaign in parallel. Identify the FQDN of the parallel campaign site.  
> For example, if the FQDN is `campaign.example.com`, the flag should be `Diver26{campaign.example.com}`.

### Flag

```text
Diver26{plain-cherry-ca06.smpri194.workers.dev}
```

### 正解日時

2026年7月25日 15:57

### 解法

1. `shopping1`で特定したGitHubアカウント`smpri194-beep`を起点に、同じ運用者が使用している別のインフラを探した。

2. `shopping2`の並行キャンペーンを探すため、GitHubのプロフィール、Gist、リビジョン、コミット情報を追加で確認した。この過程で、メールアドレスとして次の値も見つかった。

   ```text
   smpri194@gmail.com
   ```

3. このメールアドレスをそのまま検索したが、有効な検索結果は得られなかった。そのため、アカウント名の一部である`smpri194`と、Web配信基盤で使われやすいドメインを組み合わせて検索した。

4. 検索結果から、次のCloudflare Workers上のサイトを発見した。

   ```text
   https://plain-cherry-ca06.smpri194.workers.dev/
   ```

5. FQDN内に`smpri194`が含まれていたため、`shopping1`で確認したGitHubアカウントと同一運営者が使用している可能性が高いと判断した。ただし、この時点では技術的な同一性を完全に裏付けたわけではなく、運営者名義の一致を根拠に候補として扱った。

6. FQDN部分を取り出すと、次の値になる。

   ```text
   plain-cherry-ca06.smpri194.workers.dev
   ```

7. 同一運営者の並行キャンペーンサイトだろうと考えてsubmitしたところ、正解となった。

   ```text
   Diver26{plain-cherry-ca06.smpri194.workers.dev}
   ```

#### 調査上の補足

Cloudflare Workersの既定ドメインは、一般に次のような構造になる。

```text
<Worker名>.<アカウント側サブドメイン>.workers.dev
```

発見したFQDNには`smpri194`が含まれており、`shopping1`で確認したGitHubアカウントとの関連を疑う手掛かりになった。
