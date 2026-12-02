# 參考站公開結構研究（2026-11-26）

以下是以 HTTP 讀取公開頁面後確認的結構，不表示取得內容轉載授權。

- Young K：首頁載入 `songs.js`、`lyrics.js?v=9`，使用 YouTube IFrame API 與 localStorage。首頁解構歌曲陣列為 `id, title, video, base, summary, cues`，並以 `id.webp` 指向原圖；`lyrics.js` 有四首內建 LRC、按歌曲 ID 對應的 Map，以及每首歌應援詞的正規表示式。其他歌曲由瀏覽器查詢 LRCLIB 的同步歌詞，並支援使用者 LRC 覆寫及依歌曲／影片保存偏移。來源授權和取得資料的適用條件未確認，沒有複製其歌詞或圖片。不同網站不得直接套用此結構。
- 都敬秀：`cheer.html` 包含多個 `youtube-nocookie.com/embed/` 影片嵌入以及 `style.css`，HTML 使用 `verse`、`chant`、`highlight-pink` 等類別。具體各影片與歌詞對應及使用權仍需人工查核。
- NMIXX：首頁連結獨立 `songs/*.html` 歌曲頁，載入 manifest、PWA 腳本、圖示與 CSS；歌詞頁使用 `y`、`b`、`u` 等 CSS 類別。`pwa.js` 向 Service Worker 發送狀態訊息並顯示準備進度、重試及更新；Service Worker 內列出資產 URL 與 SHA-256，註解描述驗證所有資產並以完成標記確認準備狀態，包含獨立歌曲頁和多種圖示。

補充確認：都敬秀頁面在同一 HTML 中包含多首歌的 HTML 區塊及對應影片嵌入；Young K 頁面有 LRC、本機音檔與偏移控制。上述為公開程式碼觀察，未驗證每首歌內容的完整性、時間精度或轉載權利；沒有推定任何站點授權第三方批量複製。

## 已確認、推測與未取得

- [都敬秀練習頁](https://twdohit.vercel.app/cheer.html)：HTML 中有歌曲切換按鈕及內嵌 JavaScript 物件，歌曲物件含 `title`、`artist`、`video` 和 HTML 歌詞；影片為 YouTube nocookie 嵌入，`chant` 樣式標記應援。頁面有中文空耳，但不是可直接共用的逐句時間格式。Mars 的公開影片連結可被嵌入，來源站及影片標題顯示為台灣應援團隊的教學，並非據此認定為官方影片。
- [Young K 練習室](https://youngkchant.pages.dev/)：`songs.js` 提供 17 筆陣列；首頁以數字 ID 對應 `<id>.webp` 圖，`lyrics.js` 有內建 LRC、正規表示式標記、外部同步歌詞查詢以及 LRC 匯入。其 `base` 被用來組成 YouTube 起始位置；不同影片和本機音檔不能因此假設同時間軸。外部歌詞服務的授權與可用性未確認。
- [NMIXX 應援小抄](https://nmixx-cheering-guide.vercel.app/)：首頁每首歌連結 `songs/*.html`，`span.t` 是歌名、`span.al` 是專輯；歌曲頁為文字及 CSS 標示，首頁及歌曲頁載入 manifest、圖示與 PWA 程式。Service Worker 預先列出資產並記錄雜湊，完成狀態由程式訊息回報。
- 推測：網站更新、影片嵌入權限、跨來源讀取政策或其 HTML／JavaScript 格式可能改變，現有目錄解析器因此可能失效；它不是這些網站提供的穩定 API。
- 未取得：三站內容的再散布授權、各首歌詞與中文空耳的完整性驗證、各影片逐句應援時間、iPhone 實機離線測試。沒有將這些缺失套用為其他藝人的資料。網址匯入只提取名稱、分類與影片／來源連結；內容需由使用者合法提供或自行編輯。

以上不代表內容可自由複製；本專案目前僅使用自創範例。各站資料格式、匯入介面與權利狀態尚未完整確認，不應把以上觀察當作已完成的匯入支援。

## Mars 來源核對（2026-11-26）

- 參考站 JavaScript 的 Mars 對應影片為 [Vr4ZzauoTbM](https://www.youtube.com/watch?v=Vr4ZzauoTbM)，YouTube 標題與發布者均顯示為 Doh it ! 台灣應援團隊的應援教學，非藝人官方教學。首頁初始 iframe 的影片 ID 與 Mars 區塊不同，不能直接當作 Mars 教學。
- [Mars 官方 MV](https://www.youtube.com/watch?v=BzJdUkpKVA4) 發布者為 Company Soosoo；YouTube 影片描述標示專輯 Blossom。兩個來源以獨立版本保存，不推定其時間軸相同。
- 使用者的 localhost 預覽瀏覽器已透過管理介面新增藝人、專輯與兩個影片版本；歌詞、空耳、翻譯和時間軸均未取得授權且尚待補充。這些設定屬於該瀏覽器本機資料，並非所有瀏覽器共用。

## 歌詞服務研究（2026-11-26）

- [LRCLIB API 文件](https://lrclib.net/docs) 說明 API 支援 CORS、免金鑰、需客戶端標識與速率限制；`/api/v2/search` 是不包含歌詞的目錄搜尋，瀏覽器已實測 Mars。結果可能重複或長度錯誤，須人工核對。
- [LRCLIB 原始碼 MIT 授權](https://github.com/tranxuanthang/lrclib/blob/main/LICENSE) 僅涵蓋軟體，無法據此推斷其歌詞資料取得展示、保存及再散布授權。尚未找到涵蓋所有歌詞的明確授權，因此未啟用自動取得詞文。
- [Musixmatch 官方 API 文件](https://github.com/musixmatch/musixmatch-sdk) 要求依 API 使用條款，具體產品與費用、權限待與服務商確認；無金鑰及確定授權前未串接。使用者提供的內容可自行匯入，並記錄其來源與權利說明；該記錄不是法律驗證。
