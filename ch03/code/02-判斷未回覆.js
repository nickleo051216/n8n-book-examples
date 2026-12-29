// 第二道關卡：這則留言我回過了沒？
const myAccount = '你的帳號'.toLowerCase();    // ← 改成自己的Threads帳號，不含@
const MAX_PER_RUN = 30;                       // 安全上限：一次最多回30則

const candidates = $('過濾新留言').all();
const children = $input.all();                // 每則候選留言的子留言，順序跟上面一樣
const out = [];

for (let i = 0; i < candidates.length; i++) {
  const childData = children[i]?.json?.data;
  if (!Array.isArray(childData)) continue;    // 子留言沒查成功就先不回，下次再看

  const already = childData.some(
    r => (r.username || '').toLowerCase() === myAccount
  );
  if (already) continue;                      // 已回過 → 跳過

  out.push({ json: candidates[i].json, pairedItem: { item: i } });
  if (out.length >= MAX_PER_RUN) break;       // 剩下的留到下一次排程
}

return out;
