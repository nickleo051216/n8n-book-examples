// 第一道關卡：篩出「候選留言」
const WINDOW_MS = 3 * 24 * 60 * 60 * 1000;   // 安全上限：只處理近3天
const myAccount = '你的帳號'.toLowerCase();    // ← 改成自己的Threads帳號，不含@

// 留言多的時候會分成好幾頁，全部合在一起看
const replies = $input.all().flatMap(i => i.json.data || []);
const out = [];

for (const r of replies) {
  const text = (r.text || '').trim();
  if (!text) continue;                                          // 跳過空白
  if ((r.username || '').toLowerCase() === myAccount) continue; // 跳過自己
  const ts = r.timestamp ? Date.parse(r.timestamp) : Date.now();
  if (Date.now() - ts > WINDOW_MS) continue;                    // 只留近3天
  out.push({ json: { replyId: r.id, text, username: r.username } });
}

return out;
