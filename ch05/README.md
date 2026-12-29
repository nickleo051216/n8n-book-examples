# 第5章｜照片辨識接單

| 檔案 | 說明 |
| --- | --- |
| `ch05-line-oa.json` | 本章動手做的版本，25個節點 |
| `ref-payment.json` | 參考：付款截圖辨識 |
| `ref-daily-stats.json` | 參考：每日營收統計 |
| `ref-error-handler.json` | 參考：錯誤通知 |
| `ch05-ref-sheet-template.xlsx` | 參考流程用的兩個工作表 |

## ch05-line-oa.json

用第4章那份試算表就好，不用建新的。第4章的流程要先Unpublish，再發布這一條。

## 換成自己的試算表

**做法一（最快）**：匯入之前，用記事本打開JSON檔，把「請換成你的試算表ID」全部取代成自己的試算表ID，存檔後再匯入。所有節點一次換好。

試算表ID是網址中間那一段：`https://docs.google.com/spreadsheets/d/`**這一段**`/edit`

**做法二**：匯入之後，一個一個節點貼上試算表網址。

> 貼完網址後，請看一下Sheet欄位。n8n有時候會把它清空，照下表填回去就好。

| 節點 | Sheet欄位要填 |
| --- | --- |
| 讀取系統設定 | 系統設定 |
| 讀取商品清單 | 開賣商品 |
| 寫入購物車、讀取購物車、寫入購物車（照片） | 購物車 |

## 三個參考流程

書上沒有逐步教學，看過知道做法，需要時再改。

統計和錯誤通知要多兩個工作表。打開[參考流程的範本](https://docs.google.com/spreadsheets/d/1Pr4trlefi5YQ-fN3hnfhAINE2HGnVdLBMZQEhCkkjYM/edit)，把「每日統計」和「錯誤紀錄」照樣加到第4章那份試算表裡。

**ref-payment.json**
- 「通知設定」填兩個LINE userId：自己的，和負責對帳的人的。
- 預覽模式預設是開的，通知只會傳給自己。確認沒問題，再把`預覽模式`改成false。
- 它會把每張圖都當成付款截圖，所以不能和照片接單接在同一個官方帳號上。

**ref-daily-stats.json**
- 每天凌晨兩點算前一天的資料，寫進「每日統計」。
- 營收只加總有「小計」的列。用文字下單的品項沒有小計，會算進「未填小計筆數」，提醒你數字還不完整。

**ref-error-handler.json**
- 「通知設定」填自己的LINE userId，然後發布。
- 到每一條要保護的流程，Settings裡的Error Workflow選它，每條都要設一次。
