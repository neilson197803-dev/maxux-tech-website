# SEO & GEO 零版面更動鐵律（No Layout Change）

1. 執行 Kiss Quiet 官網（`kissquiet-website` / `kissquiet-web`）任何 SEO 或 GEO 優化時，**嚴禁更改網站版面、CSS、HTML `<body>` 視覺元素或既有頁面跳轉邏輯**。
2. 官網檔案異動僅限純機器可讀與搜尋引擎層：
   - `<head>` 內的 `hreflang`、`canonical`、`meta`、`Schema.org JSON-LD`（`Organization`、`Product`、`AggregateOffer`、`FAQPage`、`ItemList`、`BreadcrumbList`）
   - `llms.txt`、`llms-full.txt`、`robots.txt`、`sitemap.xml`
3. 每次更新後必須執行全站 JSON-LD 語法驗證（0 錯誤）與 7 語系文字／Banner 語系一致性檢查。
