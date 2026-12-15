# 手機小工具提示詞

小工具的畫面**直接載入 Pixmage 自己畫的圖**（[docs/widget/](widget/)，由 `tools/widget-art.mts` 用遊戲本身的繪圖程式產生），手機上的 Claude 只負責選圖和排版，不用自己畫角色。

![所有圖片](widget/preview.png)

上排在施法（1 小時內有進度），中排在休息（1 到 8 小時），下排在睡覺（超過 8 小時）。左邊六張是城堡的六個階段，最右邊是小尺寸用的。

## 步驟

1. 在電腦的 Claude Code 打 `/pixmage phone on`，拿到存檔網址（`https://gist.githubusercontent.com/…/raw/pixmage.json`）。
2. 在**手機的 Claude App** 開一個**一般對話**（不是 Claude Code），貼上下面整段，並把 `<存檔網址>` 換成你的網址。
3. 做好之後，到手機主畫面長按 → 加入小工具 → 選 Claude。

iPhone 需要 iOS 26.4 以上和最新版 Claude App，Android 也要更新到最新版。

---

```
幫我做一個主畫面小工具，顯示我在電腦上玩的像素遊戲 Pixmage 的進度。畫面全部用我準備好的圖片，請不要自己畫角色或另外設計插圖。

【資料】每 30 分鐘 GET 一次這個公開 JSON（不需要金鑰；回應的 Content-Type 是 text/plain，請用 JSON.parse(await r.text()) 解析）：
<存檔網址>

範例：{"v":1,"level":12,"xp":7,"need":60,"kills":300,"stage":2,"stageName":"watchtower","at":"2026-12-15T07:00:00.000Z"}
- level：等級。xp／need：這一級目前的經驗值和升級需要的量。
- kills：總共打倒幾隻怪物。
- stage：城堡階段，0 到 5 的整數。
- at：電腦上最後一次有進度的時間（ISO 格式）。

【圖片】都在 raw.githubusercontent.com，網址格式：
https://raw.githubusercontent.com/Nao9494/pixmage/main/docs/widget/{mood}_{stage}.png（中、大尺寸用，792×288）
https://raw.githubusercontent.com/Nao9494/pixmage/main/docs/widget/{mood}_small.png（小尺寸用，486×288）

mood 由 at 距離現在多久決定（每次畫面更新時用 ctx.now 重算）：
- 1 小時內：cast（白天，在施法）
- 1 到 8 小時：rest（黃昏，在休息）
- 超過 8 小時，或從來沒讀到資料：sleep（夜晚，在睡覺）
stage 直接用 JSON 的 stage（限制在 0 到 5）。圖片一律用 mode: "fit"，不要裁切，不要加濾鏡、遮罩或圓角以外的效果。

【版面】背景色 #38264a（和圖片底部的地面同色），文字用白色，數字用等寬字。
- 小：上面是 {mood}_small.png，填滿寬度；下面一行「Lv 12」，再下面一條經驗條（xp/need）。
- 中：上面是 {mood}_{stage}.png，填滿寬度；下面一行左邊「Lv 12」、中間經驗條、右邊「⚔ 300」（kills）。
- 大：同中，下面再加兩行小字：「升級還差 53 XP」（need − xp）和「上次冒險：3 小時前」（at 的相對時間）。
經驗條的顏色：已填的部分 #ffc83d，底色 #5a4a6e，高度 6pt，圓角。

【讀不到資料時】保留上一次的數字和圖片，不要顯示錯誤訊息。第一次就讀不到的話，顯示 sleep_small.png／sleep_0.png，文字寫「打 /pixmage phone on 開始同步」。
```
