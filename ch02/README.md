# 第2章｜Threads自動發文

| 檔案 | 說明 |
| --- | --- |
| `ch02-threads-content.json` | 子流程「Threads-核心產文邏輯」：給主題，回傳貼文 |
| `ch02-threads-auto-post.json` | 主流程「Threads-每日自動發文」：排程產文、LINE審核、發布 |
| `ch02-token-refresh.json` | 每30天自動換新Token |
| `ch02-sheet-template.xlsx` | 試算表範本：系統設定、草稿 |

## 設定順序

1. 準備試算表。「系統設定」那一列填上60天Token和自己的LINE userId。
   LINE userId在LINE Developers Console的Basic settings最下面，叫Your user ID，U開頭。
2. 先匯入`ch02-threads-content.json`，「呼叫AI產文」選自己的OpenAI憑證，然後**發布**。
3. 再匯入`ch02-threads-auto-post.json`。「呼叫核心產文邏輯」節點的Workflow選**By ID**，貼上第2步那條工作流的ID。
4. 主流程的Google Sheets節點選自己的Google憑證；三個呼叫LINE的節點選Header Auth憑證，建法跟書上第4章4-2節一樣。
5. 發布主流程，把Webhook節點的Production URL貼到LINE Developers Console。
6. 手動測試時，點「Execute」右邊的小箭頭，選**From Schedule Trigger**。直接按Execute，跑的是Webhook那條，會一直等。

> **工作流ID在哪裡？** 打開那條工作流，看網址：`/workflow/`後面那一段就是。
>
> **不要改成From list用選的。** 用選的，n8n會把下面已經填好的欄位全部清空。

## 試算表範本

打開[試算表範本](https://docs.google.com/spreadsheets/d/14k9asH8Q6B2j8Ovs7d8YCWp0O6lg0RG4cqWvRorxJsw/edit)，點「檔案」→「建立副本」，就會存進自己的雲端硬碟。

連結打不開的話，改用資料夾裡的`ch02-sheet-template.xlsx`：上傳到Google雲端硬碟，用Google試算表開啟，再點「檔案」→「儲存為Google試算表」。

欄位名稱不要改，一改流程就找不到資料。

## 換成自己的試算表

**做法一（最快）**：匯入之前，用記事本打開JSON檔，把「請換成系統設定那份試算表的ID」全部取代成自己的試算表ID，存檔後再匯入。所有節點一次換好。

試算表ID是網址中間那一段：`https://docs.google.com/spreadsheets/d/`**這一段**`/edit`

**做法二**：匯入之後，一個一個節點貼上試算表網址。

> 貼完網址後，請看一下Sheet欄位。n8n有時候會把它清空，照下表填回去就好。

| 節點 | Sheet欄位要填 |
| --- | --- |
| 讀Threads Token、讀收件人、寫回系統設定 | 系統設定 |
| 讀最新草稿、存成草稿、標記已發布 | 草稿 |

## 要複製的網址

把短期Token換成60天長效Token（中文的地方換成自己的）：

```
https://graph.threads.net/access_token?grant_type=th_exchange_token&client_secret=你的App Secret&access_token=你的短期Token
```

查自己的Threads使用者ID：

```
https://graph.threads.net/v1.0/me?fields=id,username&access_token=你的Token
```

這兩串網址裡有金鑰，會留在瀏覽器的瀏覽紀錄裡。請用無痕視窗開，也不要截圖或傳給別人。

## 它怎麼判斷要不要發

- 只聽「系統設定」裡那個LINE userId的話，別人傳「發布」不會有反應。
- 只看最後一筆草稿，而且狀態要是「待審核」。連按兩次也只會發一次。
- 回覆「重新生成」或「修改：語氣輕鬆一點」，會產生新的草稿再傳一次給你看。

## 換主題

改「決定今天的主題」節點裡的清單，每天輪流用一個。
