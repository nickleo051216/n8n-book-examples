# 第1章｜第一個工作流

| 檔案 | 說明 |
| --- | --- |
| `ch01-first-workflow.json` | 按一下，查台北現在的氣溫和濕度 |

匯入後直接按畫布下方的Execute就會跑，不用設定憑證。

想查別的地方，把「取得台北天氣」節點網址裡的latitude（緯度）和longitude（經度）換掉。

照著書自己做的話，HTTP Request節點的網址從這裡複製：

```
https://api.open-meteo.com/v1/forecast?latitude=25.03&longitude=121.56&current=temperature_2m,relative_humidity_2m&timezone=Asia/Taipei
```
