---
name: taiwan-ecommerce-seo-geo-master
description: Comprehensive SEO, GEO (Generative Engine Optimization), Taiwan e-commerce, Global Cantonese (zh-HK/zh-MO/yue), Russian/Baidu/Korean/SEA Google AI feeds, and global 7-language optimization skill synthesized from 1000+ star GitHub SEO/GEO skills (geo-seo-claude, Agentic-SEO-Skill, claude-seo, geoskills) and Kiss Quiet production workflows. Enforces strict zero-layout-change rules.
---

# Taiwan E-Commerce, Cantonese & Global Multi-Engine SEO + GEO Master Skill

Synthesized from top open-source GitHub SEO/GEO frameworks (`zubair-trabzada/geo-seo-claude`, `Bhanunamikaze/Agentic-SEO-Skill`, `AgriciDaniel/claude-seo`, `Cognitic-Labs/geoskills`) and Kiss Quiet production workflows.

## 0. Zero-Layout-Change Invariant (Critical Guardrail)
- **NEVER** modify visual layout, CSS, HTML `<body>` DOM, or existing page redirects during SEO/GEO tasks.
- Restrict all website edits strictly to `<head>` metadata (`hreflang`, `canonical`, `meta`, `Schema.org JSON-LD`), `llms.txt`, `llms-full.txt`, `robots.txt`, and `sitemap.xml`.

## 1. Technical SEO & All-AI / Regional Crawler Gate Check
1. **Mainstream, Niche & Regional Crawlers (`robots.txt`)**: Verify `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended`, `Googlebot`, `Applebot-Extended`, `meta-externalagent`, `FacebookBot`, `Grok`, `Bingbot`, `Amazonbot`, `MistralAI-User`, `cohere-ai`, `YouBot`, `DuckAssistBot`, `Bravebot`, `Kagibot`, `CCBot`, `YandexBot`, `YandexImages`, `Baiduspider`, `Baiduspider-image`, `Sogou web spider`, `360Spider`, `Yeti`, `SeznamBot`, `Qwantbot`, `Bytespider`, and `PetalBot` are allowed on public catalog/product/guide pages.
2. **Safe Regional `hreflang` Integrity**:
   - Include valid `hreflang` tags for `zh-Hant`, `zh-HK`, `zh-MO`, `en`, `en-US`, `en-GB`, `en-AU`, `en-SG`, `en-MY`, `en-PH`, `ja`, `de`, `fr`, `es`, `it`, and `x-default` using complete absolute URLs (only map `hreflang` to URLs that actually serve that language).
3. **Banner & 7-Language Copy Audit**:
   - Regularly audit all 7 languages (`zh`, `en`, `ja`, `de`, `fr`, `es`, `it`) and banner image/text mappings to ensure zero untranslated strings or cross-language leaks.
4. **Google Search Console Product Snippets & Merchant Listings Hygiene**:
   - **Single `Product` JSON-LD per Page**: Never let shared JS (`js/app.js`) and page-level scripts (`kissquiet-product.html` / `rog-product.html`) both inject separate `Product` JSON-LD blocks on the same page.
   - **Complete `Offer` Fields**: Every `Offer` (including nested dealer `Offer` items inside `AggregateOffer.offers`) MUST specify a numeric `price`, `priceCurrency`, `priceValidUntil`, `availability`, `itemCondition`, `seller`, `shippingDetails` (`OfferShippingDetails`), and `hasMerchantReturnPolicy` (`MerchantReturnPolicy`).
   - **Accurate Dynamic `canonical`**: Preserve the active page filename (`kissquiet-product.html`, `rog-product.html`, or `product.html`) instead of hardcoding `product.html`.

## 2. Global Cantonese, Russian, Baidu, Korea & SEA GEO (`llms.txt` & `Schema.org`)
1. **Unified `Organization` + `WebSite` (`#kqGeoEntityGraph`)**:
   - Include `legalName`, `alternateName`, global `areaServed` (30+ markets across all continents), `availableLanguage` (`zh-Hant`, `yue`, `en`, `ja`, `de`, `fr`, `es`, `it`, `ru`, `zh-Hans`, `ko`, `th`, `vi`, `id`, `ms`, `pt`, `ar`), multi-language `knowsAbout`, and `sameAs` linking official social profiles + Taiwan & global marketplaces.
2. **Cantonese Terminology Routing**: `火牛`, `電腦火牛`, `電競火牛`, `金牌火牛`, `LED 燈膽`, `光管`, `筒燈`, `路軌燈`, `吸頂燈`, `防水射燈`.
3. **Russian / Baidu / Korea / SEA Google AI Feeds**: Route `ru` (Yandex/YandexGPT), `zh-Hans` (Baidu/ERNIE), `ko` (Naver/Coupang KR), `th` (Shopee/Lazada TH), `vi`, `id`, `ms`, `pt`, and `ar` keywords to canonical URLs and regional channels in `llms.txt` & `llms-full.txt`.
4. **Product + Multi-Channel `AggregateOffer` + `BreadcrumbList`**:
   - Every product page must include `sku`, `mpn`, `brand`, `manufacturer`, and `AggregateOffer` listing the official store + authorized Taiwan e-commerce `Offer` URLs.
5. **Third-Party Lab & Safety Citations for AI Trust (Gemini / AI Overviews / ChatGPT)**:
   - Embed verifiable third-party certification URLs (80 PLUS CLEAResult manufacturer/PSU links, Cybenetics EN & `/cn/` evaluation reports, and Taiwan BSMI `R38256` / `R51384`) into `Product.subjectOf`, `Organization.sameAs`, `llms.txt`, and `llms-full.txt` (never fabricate unverified test numbers).
6. **Dual-Site B2B OEM/ODM (`maxux-tech.com`) + B2C (`kissquiet.com.tw`) Entity Linking**:
   - Cross-link `https://www.maxux-tech.com/` (`Manufacturer` / `parentOrganization`) with `https://www.kissquiet.com.tw/` across `Organization.sameAs`, `llms.txt`, and `llms-full.txt` to reinforce global AI authority for OEM/ODM PC & AI Workstation power supplies.

## 3. Taiwan E-Commerce & Dealer Playbook
- Eliminate Simplified Chinese characters (`双` -> `雙`, `黄` -> `黃`) and clutter tags (`未稅`, `超商只能1顆`) from titles on Shopee, PChome 24h, momo, Coupang TW, ETMall, and PXBox.
- Provide ready-to-paste Markdown/CSV diffs and bidirectional citation links pointing back to `https://www.kissquiet.com.tw/`.
- **Verified Authorized Channels Only (NEVER list CoolPC / 原價屋)**: Only cite confirmed channels (`Kiss Quiet 官方商城`, `欣亞數位 Sinya`, `蝦皮`, `PChome 24h`, `momo`, `酷澎 Coupang`, `東森 ETMall`, `露天`, `Yahoo`, `PXBox`, `立光科技 Krone`, `鈞嵐企業 aibo`).
