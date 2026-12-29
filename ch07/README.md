# 第7章｜美髮沙龍AI客服

| 檔案 | 工作流名稱 | 說明 |
| --- | --- | --- |
| `ch07-tool1-query_info.json` | query_info | 查價目與活動 |
| `ch07-tool2-check_availability.json` | check_availability | 查空檔 |
| `ch07-tool3-booking_management.json` | booking_management | 建立、查詢、取消預約 |
| `ch07-tool4-flex_generator.json` | flex_generator | 發送卡片 |
| `ch07-main.json` | 美髮沙龍AI客服 | 主流程 |
| `ch07-schedule-push.json` | 排程推播｜回訪與生日提醒 | 每天16:30 |
| `ch07-sheet-template.xlsx` | | 試算表範本，三個工作表 |

## 設定順序

1. 安裝社群節點Line Messaging（作者Aotokitsuruya），步驟見7-3節。
2. 建好試算表，並在Google行事曆新增「沙龍預約」日曆。
3. **先匯入四個工具**，選好憑證、換好試算表、行事曆選「沙龍預約」，然後**四條都發布**。
4. 再匯入主流程。下面六個節點的Workflow選**By ID**，貼上對應的工作流ID：

| 主流程的節點 | 要貼哪一條的ID |
| --- | --- |
| 工具：查詢資訊 | query_info |
| 工具：查詢空檔 | check_availability |
| 工具：預約管理、建立預約 | booking_management |
| 工具：發送卡片、發送成功卡 | flex_generator |

> **工作流ID在哪裡？** 打開那條工作流，看網址：`/workflow/`後面那一段就是。
>
> **不要改成From list用選的。** 用選的，n8n會把下面已經填好的欄位全部清空。

5. 發布主流程，把LINE Trigger的Production URL貼到LINE Developers Console。
6. 匯入並發布排程推播。

## 試算表範本

打開[試算表範本](https://docs.google.com/spreadsheets/d/1mRnP617zklHr3Yf3S61LDg7udbQen7AabUhJUZ-JU9Y/edit)，點「檔案」→「建立副本」，就會存進自己的雲端硬碟。

連結打不開的話，改用資料夾裡的`ch07-sheet-template.xlsx`：上傳到Google雲端硬碟，用Google試算表開啟，再點「檔案」→「儲存為Google試算表」。

欄位名稱不要改，一改流程就找不到資料。

## 換成自己的試算表

**做法一（最快）**：匯入之前，用記事本打開JSON檔，把「請換成美髮沙龍資料的試算表ID」全部取代成自己的試算表ID，存檔後再匯入。所有節點一次換好。

試算表ID是網址中間那一段：`https://docs.google.com/spreadsheets/d/`**這一段**`/edit`

**做法二**：匯入之後，一個一個節點貼上試算表網址。

> 貼完網址後，請看一下Sheet欄位。n8n有時候會把它清空，照下表填回去就好。

| 節點 | Sheet欄位要填 |
| --- | --- |
| 讀取服務設定（工具1、工具4、排程推播） | 服務設定 |
| 讀取活動（工具1） | 活動優惠 |
| 其他讀寫客戶的節點（工具3、排程推播） | 客戶資料 |

## 正式使用前要知道

這是教學版。書上7-7節提過，下面兩件事還沒處理：

- 客人過了一段時間才按時段，那個時段可能已經被約走，建立預約前最好再查一次。
- 客人連按兩次按鈕，會建立兩筆一樣的預約。

排程推播的文案在「找出今天該提醒的人」節點裡，上線前改成自己店裡的說法。push訊息會算進LINE官方帳號每個月的免費則數。
