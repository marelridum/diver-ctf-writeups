---
order: 9
slug: "buyout"
title: "buyout"
points: 320
difficulty: "medium"
solvedAt: "2026-07-26T00:09:00+09:00"
solvedDisplay: "2026.07.26 00:09 JST"
answerType: "flag"
answer: "Diver26{Gianpiero's Bed and Breakfast}"
publish: true
evidence: []
sources: []
---
### 課題

2024年4月、ザンビアにて大規模な詐欺拠点が摘発された。  
高級住宅地に立地するこの拠点は、2026年現在ではホテルとして営業しているようだ。

このホテルの屋号を答えよ。  
例えば、屋号が `Diver Premiere Hotel` であったとき、Flagは `Diver26{Diver Premiere Hotel}` となる。

> In April 2024, a large-scale fraud operation was raided in Zambia. Located in an upscale residential area, this former base appears to be operating as a hotel as of 2026.
>
> Answer the name of this hotel.  
> For example, if the name of the hotel is `Diver Premiere Hotel`, the flag should be `Diver26{Diver Premiere Hotel}`.

### Flag

```text
Diver26{Gianpiero's Bed and Breakfast}
```

### 正解日時

2026年7月26日 0:09

### 解法

1. 2024年4月のザンビアにおける詐欺拠点摘発を扱った報道を調べ、対象組織として次の法人名を確認した。

   ```text
   Golden Top Support Services Limited
   ```

   この会社名はインドの`arctic`課題ではなく、ザンビアの`buyout`課題に関連する情報だった。

2. 報道には、拠点がルサカの`Kasangula Road`沿いにあることが書かれていた。地区名は資料によって`Kalundu`または`Roma`と表記されていたため、Google Mapsでその道路周辺を確認した。

3. Google Maps上で`Kasangula Road`沿いにホテルとして表示される施設が2件見つかったため、両方を候補として順にsubmitした。しかし、どちらも不正解だった。

4. 地図上のホテル名だけを追う方法では特定できなかったため、報道に掲載されていた**拠点となった宿の外観写真**を使って画像検索した。

5. 画像検索結果には、同じ建物を掲載した予約ページが含まれていた。その予約ページから、現在の宿泊施設名が次の屋号であることを確認した。

   ```text
   Gianpiero's Bed and Breakfast
   ```

6. 指定形式に入れて提出した。

   ```text
   Diver26{Gianpiero's Bed and Breakfast}
   ```
