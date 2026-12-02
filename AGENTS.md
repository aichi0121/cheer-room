# 應援練習室專案規則

## 工作來源與範圍

- 先閱讀 `CONCERT_SETLIST_HANDOFF.md`，只依其中的演唱會歌單與完成狀態工作。
- 不得重新製作使用者已確認完成的歌曲，除非使用者明確要求修正。
- 一次只完成一首歌；不得在當前歌曲尚未驗收時擴張到其他歌曲。
- 演唱會歌單的全部歌曲必須保留在 `seed-data.js`。未完成歌曲使用 `dataStatus: "missing-source"` 顯示「待提供資料」按鈕；完成時替換同一筆資料，不可新增重複歌曲。
- 不得虛構歌詞、翻譯、空耳、羅馬拼音、應援或時間。

## 正式資料與暫存資料

- `seed-data.js` 是部署給新裝置使用的正式歌曲資料來源。
- `docs/seed-data.js` 是建置產物，不可單獨手動編輯；必須由 `node src/build.cjs` 從根目錄正式檔重新產生。
- `localStorage`、`backups/`、`data/`、LRC、使用者匯入 JSON、本機音檔及暫存檔都不是正式部署來源。
- 完成歌曲不得只存在瀏覽器、備份或草稿中。
- 本機 LRC／JSON 可能在完成後被使用者刪除，因此正式歌曲必須完整保存在 `seed-data.js`，部署不得依賴匯入原始檔。
- 不得將 `backups/`、`data/`、使用者原始 LRC／JSON、本機媒體、憑證或私人資料提交至 GitHub。

## 單曲完成標準

一首歌只有同時符合以下條件才能標示完成：

1. 原文、繁中空耳、繁中翻譯、羅馬拼音完整。
2. 應援原文與使用者提供的應援空耳完整保留。
3. 歌手、粉絲與合唱類型正確。
4. 教學版與原版使用獨立來源及時間軸。
5. 已實際驗證同步高亮、點擊跳轉、自動捲動、倒數及只看應援。
6. 已加入根目錄 `seed-data.js`，重新載入後仍存在。
7. 已完成下方 GitHub Pages 發布與公開網站驗證。

## 強制自動發布流程

每完成並驗收一首歌曲後，代理必須自行完成全部流程，不得要求使用者手動上傳：

1. 將完成歌曲合併進根目錄 `seed-data.js`，保留其他已完成歌曲。
2. 執行 `node src/build.cjs`，更新 GitHub Pages 使用的 `docs/`。
3. 驗證：
   - `node --check seed-data.js`
   - `node --check app.js`
   - `node --check docs/seed-data.js`
   - `node --check docs/app.js`
   - 根目錄及 `docs/seed-data.js` 都包含本次歌曲。
   - `git diff --check` 通過。
4. 執行 `git status --short`，確認沒有備份、未驗證草稿、LRC、匯入 JSON、本機媒體或秘密資料將被提交。
5. 只加入本次正式資料、程式、文件與 `docs/` 建置結果。
6. 建立清楚的 commit，例如 `完成 Sing It Loud 應援資料`。
7. 推送至 `origin/main`。若遠端领先，先 `git fetch origin` 並以非破壞方式 rebase；不得強制推送或覆蓋遠端內容。
8. 等待 GitHub Pages 完成部署。
9. 驗證公開網址 `https://aichi0121.github.io/cheer-room/`：
   - 首頁可開啟。
   - 公開 `seed-data.js` 包含本次歌曲。
   - 歌曲可選擇，影片與四層文字可載入。
   - 應援、時間軸與主要互動正常。
10. 部署或公開驗證失敗時，繼續修復並重新發布；不得只回報本機完成。

只有本機驗收與公開網站驗收都通過，才能回報該歌曲完成。

完成回報最後必須依 `CONCERT_SETLIST_HANDOFF.md` 的歌單順序找出下一首尚未完成的歌曲，使用以下形式詢問使用者，不得自行開始：

> 下一首是「歌曲名稱」。是否要接著處理？若要繼續，請提供目前仍缺少的 LRC／完整原文、應援文字與應援空耳、教學影片網址；已經存在的資料不要重複索取。

等待使用者確認或提供素材後，才開始下一首。不得跳去歌單外，也不得一次要求使用者提供所有剩餘歌曲。

## Git 安全規則

- Repository：`https://github.com/aichi0121/cheer-room`
- 發布分支：`main`
- GitHub Pages 來源：`main/docs`
- 不得使用 `git push --force`、`git reset --hard` 或破壞其他工作內容。
- 發現其他未提交變更時，先辨識來源並保留；只提交本次工作可安全歸屬的檔案。
- 若 GitHub 登入失效或遠端拒絕推送，才要求使用者重新登入；不要把可自行處理的 Git 操作交給使用者。
