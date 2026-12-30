# Maxux Technology (`www.maxux-tech.com`) — Agent Handoff & Cloudflare Pages Package

> **Purpose**: Self-contained operational handoff for any AI agent taking over the **Maxux Technology Co., Ltd. (美克斯國際企業有限公司)** B2B OEM/ODM official website.

---

## 1. Live Production & Repository Coordinates
- **Production Domain**: `https://www.maxux-tech.com`
- **Cloudflare Pages Project**: `maxux-tech` (`https://maxux-tech.pages.dev`)
- **GitHub Repository**: `https://github.com/neilson197803-dev/maxux-tech-website` (branch: `main`)
- **Local Workspace Path**: `C:\Users\吳尚達\.gemini\antigravity\scratch\maxux-tech-website`
- **Analytics & Verification**:
  - Google Tag Manager: `GTM-KB39ZF25`
  - Google Search Console: `google00e1512739f77cfc.html` + meta tag `TVq4YIFwFF3zcu2FdgR6PIOJ2PYpvjRSz1nqN40O670`
  - IndexNow Key File: `maxuxindexnow2026.txt`

---

## 2. One-Command Deploy to Cloudflare Pages
Always run from the **project root** (so Wrangler detects and compiles `functions/_middleware.js`):

```powershell
Set-Location "C:\Users\吳尚達\.gemini\antigravity\scratch\maxux-tech-website"
$env:WRANGLER_SEND_METRICS = "false"
npx.cmd -y wrangler pages deploy . --project-name=maxux-tech --branch=main --commit-dirty=true
```

After deploying, verify HTTP 200 on:
- `https://www.maxux-tech.com/`
- `https://www.maxux-tech.com/?lang=en` (verifies 15-language SSR middleware)
- `https://www.maxux-tech.com/ai-workstation-psu-oem`
- `https://www.maxux-tech.com/pc-psu-oem-odm`
- `https://www.maxux-tech.com/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/.well-known/ai-plugin.json`

---

## 3. Architecture & File Inventory
| Path | Description |
| :--- | :--- |
| `index.html` | Main B2B OEM/ODM homepage (6-language client UI switcher + 15-language SSR head/hreflang/JSON-LD) |
| `product.html` | Product detail page (`?id=...`) driven by `js/app.js` |
| `ai-workstation-psu-oem.html` | Dedicated B2B SEO/GEO landing hub for AI Workstation ATX 3.1 / Dual 12V-2x6 OEM/ODM PSUs |
| `pc-psu-oem-odm.html` | Dedicated B2B SEO/GEO landing hub for PC & Industrial Switching PSU OEM/ODM manufacturing |
| `functions/_middleware.js` | Cloudflare Pages Function providing 15-language SSR `<title>`, `<meta description>`, `<meta keywords>`, `og:locale`, and `<html lang>` (`zh-Hant`, `zh-CN`, `en`, `ja`, `de`, `fr`, `es`, `it`, `ru`, `ko`, `vi`, `th`, `id`, `ms`, `tl`) |
| `css/styles.css` | Full responsive stylesheet |
| `js/app.js` | Product catalog data, multi-language translations, category filter, RFQ/inquiry UI |
| `assets/images/` | 21 high-res product & 80 PLUS efficiency chart images (`atx-*.jpg`, `adapter-*.jpg`, `charger-*.jpg`, `cat-*.jpg`, `hero-*.jpg`, `maxux_80plus_*.jpg`) |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `.well-known/ai-plugin.json` | Global SEO + AI GEO discovery endpoints |
| `google00e1512739f77cfc.html`, `maxuxindexnow2026.txt` | GSC & IndexNow verification files |

---

## 4. Non-Negotiable Guardrails
1. **DNS & Corporate Email Safety**:
   - Domain nameservers are hosted at 遠振資訊 (`ns95.g-dns.com` / `ns96.g-dns.com`).
   - `www` CNAME points to `maxux-tech.pages.dev`.
   - **NEVER modify or delete `mail.maxux-tech.com`, MX records (`43.254.17.11`), or SPF records (`ip4:210.201.79.7`).**
2. **Brand Positioning**:
   - Strictly **B2B OEM / ODM power electronics manufacturer** (`Maxux Technology Co., Ltd. / 美克斯國際企業有限公司`), separate from consumer brand `Kiss Quiet (www.kissquiet.com.tw)`.
   - Never add retail consumer shopping carts or Kiss Quiet consumer promos to `maxux-tech.com`.
3. **Encoding & Syntax**:
   - Always read/write HTML, JS, CSS, JSON in **UTF-8 without BOM**.
   - Run `node --check js/app.js` and `node --check functions/_middleware.js` before every deploy.
4. **Cloudflare Pages Upload Limit**:
   - Total site is ~13 MB with all individual files well under the 25 MiB Cloudflare Pages single-file limit. Exclude `.git/` and `.wrangler/` from manual zip uploads.
