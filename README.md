# Pixmage（像素法師）

**中文** | [English](README.en.md)

> **粉絲自製、非官方、非營利。** Pixmage 與 Anthropic 沒有任何關係，也沒有得到 Anthropic 的認可或贊助。Clawd 是 Anthropic 的角色，這裡只是出於喜愛做的同人作品。如果權利人希望下架，請開 issue 通知，我們會立即移除。

![Clawd 打倒怪物](docs/battle_zh.gif)

在 Claude Code 輸入框上方的像素小世界。Claude 每呼叫一次工具，就有一隻怪物出現：呼叫成功，小法師 Clawd 就用對應的魔法打倒牠；權限被拒絕時，Clawd 會升起蜂巢結界。打倒怪物可以得到經驗值、升級，同一台電腦上的所有對話共用一份存檔。黑貓負責陪 Clawd：平常在旁邊睡覺，Claude 叫出子代理時醒來陪著工作，子代理完成時撲上去。

## 安裝

需要 Claude 桌面 App 的 Code 分頁。畫面是為桌面 App 設計的。

音效和背景音樂只在 **Mac** 上有聲音：Claude Code 在 Windows 和 Linux 上沒有播放器，畫面和其他功能照常。

```bash
git clone https://github.com/Nao9494/pixmage ~/.claude/skills/pixmage
```

或在 Claude Code 裡用外掛市集安裝（Claude Code 2.1.275 以上）：

```
/plugin install pixmage --marketplace Nao9494/pixmage
```

開一個新對話，打 `/pixmage`。

**放在哪裡，決定哪些對話看得到：**

| 使用範圍 | 安裝位置 |
|---|---|
| 所有對話（推薦） | `~/.claude/skills/pixmage` |
| 單一專案 | `那個專案/.claude/skills/pixmage`，只有在那個資料夾開的對話才會載入 |

- 不要放進 `~/.claude/dev-mods/`。那是開發者模式給單一對話用的暫存資料夾，別的對話看不到，之後也可能被清掉。
- 用官方帳號或第三方 gateway（例如 LiteLLM）登入，位置都一樣。
- 如果公司有設定 `CLAUDE_CONFIG_DIR`，`~/.claude` 要換成那個路徑。

## 怎麼玩

### 怪物圖鑑

Claude 用什麼工具，就出現什麼怪物。Clawd 會用不同的魔法對付牠們：

![四種怪物](docs/monsters.png)

| 怪物 | Claude 在做什麼 | Clawd 的魔法 | 經驗值 |
|---|---|---|---|
| 史萊姆（綠、藍、青、粉紅四種） | 跑指令，或其他工具 | 火球 | 1 |
| 蝙蝠 | 讀檔案、搜尋程式碼 | 閃電 | 1 |
| 香菇 | 修改、寫入檔案 | 冰霜 | 1 |
| 幽靈 | 上網查資料、用外部工具（MCP） | 聖光 | 2 |

- **工具失敗**：怪物會逃走，沒有經驗值。
- **權限被拒絕**：Clawd 升起蜂巢結界。
- **升級**：第 N 級要 N × 5 點經驗值才能升下一級。升級時有音效和特效。
- **子代理**：不會出怪物。黑貓會醒來陪 Claude 工作，子代理完成時撲上去，成功一次加 5 點經驗值。
- **存檔**：同一台電腦上的所有對話共用一份存檔。
- **城堡會長大**：等級到 5、10、20、35、50 時，帳篷會一路變成小屋、瞭望塔、城堡、大城堡，最後是金色宮殿。換樣子時會放一場大煙火。

### Clawd 的樣子和動作

- **帽子**跟著模型換：Haiku 是布帽，Sonnet 是藍帽，Opus 是紫帽，Fable 是王冠。
- **魔杖**跟著思考強度換：從低到最大共五種，最大是會發光的傳說法杖。
- **開新對話**：Clawd 伸個懶腰。
- **你送出訊息**：Clawd 打開卷軸讀你的訊息。
- **等你按允許**：Clawd 頭上冒出「！」，提醒你有事要決定。
- **壓縮對話時**：Clawd 把東西打包進箱子。
- **閒著的時候**：Clawd 會輪流看書、用魔杖逗貓、喝茶、讓貓蹭蹭、練習魔法、跟小精靈玩，最後跟貓一起睡午覺。
- **點畫面上的東西**：點 Clawd、黑貓或城堡，各有小反應。

### 下方訊息欄

在設定頁的「下排顯示」切換：
- **待辦事項**（預設）：顯示 Claude 正在做的那一項，例如「正在寫測試（1/3）」。
- **書記官**：每回合結束時，用 Haiku 濃縮一句目前進度。這會用到一點點額度。
- **關**：拿掉訊息欄，畫面變矮。提示訊息改從右下角跳出。

### 畫面大小

覺得畫面太大，有兩種縮小的方法（照著圖上紅框按）：

![兩種縮小的方法](docs/sizes_zh.png)

- **① 拿掉訊息欄**：設定頁的「下排顯示」選「關」。Clawd 和怪物都還在，只是少了中間那條字。
- **② 縮到最小**：按右上角的「－」，只剩一條狀態列。按狀態列最右邊的「＋」，就還原成原本的樣子。
  - 縮到最小時，怪物和魔法的音效會關掉，只留背景音樂和番茄鐘的鈴聲。
  - 要調設定，先按「＋」還原。

### 最下面的狀態列

- 等級和經驗值。
- 5 小時和 7 天的用量，以及重置時間。點重置時間可以換顯示格式。
- CTX：這個對話塞滿了幾成。
- 黑貓旁邊的數字：正在跑的子代理數量。
- 沙漏：點一下開始 25 分鐘的專注倒數，再點一下停止。時間到會響。

透過 LiteLLM 使用的人，5H 和 7D 會換成本月預算（MON）和今天的花費（TODAY）。點 MON 可以換成百分比、已花/上限或剩餘金額；點 TODAY 可以換成今日花費、每天可花或重置日。

![LiteLLM 模式的狀態列](docs/statusbar_litellm.png)

### 設定頁（右上角齒輪）

![設定頁](docs/settings_zh.png)

- 音樂和音效的音量，旁邊的喇叭鍵可以靜音。
- 選歌：左邊的鍵切換單曲循環或隨機播放，點歌名換下一首。
- 下方訊息欄的模式（或關掉）、5H 和 7D 的時間格式（LiteLLM 模式下是 MON 和 TODAY 的顯示方式）。
- 自動壓縮門檻：設定頁的「自動壓縮」拉條，從「自動」到 100 萬，每格 10 萬，放開就幫你執行 `/autocompact`。想要其他數字（例如 `555555`），用下面的 `/pixmage window`。跟 App 右上角「背景資訊」的「自動壓縮門檻」是同一個設定。
- CTX 跟 App 的「已使用」算法一樣；點一下 CTX 會改顯示壓縮門檻（例如 `40萬`）。
- 語言：中文、English、日本語。
- 顯示效果：省電、標準、流暢。

### 指令

- `/pixmage`、`/pixmage off`：打開或關掉畫面。
- `/pixmage sound on|off`：音效開關。
- `/pixmage clock 24|12|left`：5H 重置時間的格式。
- `/pixmage window 555555`、`/pixmage window auto`：設定自動壓縮門檻（等於 `/autocompact`）。
- `/pixmage castle 50`：先看看某個等級的城堡長什麼樣子（只在這個對話，不會改存檔）。`/pixmage castle` 換回來。
- `/pixmage phone on|off`：手機同步，見下一節。

## 手機小工具

Claude App 可以做 iPhone／Android 主畫面小工具。Pixmage 可以把存檔同步上去，讓手機上的 Clawd 跟電腦一起升級。

1. 電腦要先裝好 [GitHub CLI](https://cli.github.com/) 並登入：`gh auth login`。
2. 在 Claude Code 打 `/pixmage phone on`。Pixmage 會建一個**私密 Gist**，回覆一個網址。
3. 在手機的 Claude App 用 [docs/phone-widget-prompt.md](docs/phone-widget-prompt.md) 的提示詞做小工具，把網址貼進去。

- Gist 只放等級、經驗值、擊敗數、城堡階段和最後更新時間，沒有檔名、對話內容或專案名稱。
- 私密 Gist 不會出現在搜尋裡，但拿到網址的人都看得到。
- 存檔有變化才上傳，最多一分鐘一次。手機小工具大約每 30 分鐘更新一次，實際時間由手機決定。
- 上傳用的是 `gh` 本身的登入，Pixmage 不會碰到 token。

## 自己的音樂

把 MP3 放進 `music/` 資料夾就會播。想要短一點的歌名，可以寫在 `music/titles.json`。

## 授權與來源

- **程式碼**：MIT（`LICENSE`）。
- **字型**：Fusion Pixel Font，SIL OFL 1.1（`fonts/`）。
- **音效**：自行合成，加上 Juhani Junkala 的 CC0 音效（`sounds/CREDITS.txt`）。
- **音樂**：Holizna 的 6 首曲子，CC0（`music/CREDITS.txt`）。
- **Clawd**：Anthropic 的角色，見最上方的聲明。
