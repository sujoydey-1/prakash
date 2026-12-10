# Final SEO Verification Report — Prakash Nimbalkar Website

**Website:** `https://prakashnimbalkar.com/`  
**Verification Date:** 2026-12-10  
**Scope:** Local Production Build (`http://127.0.0.1:3000/`) & Live Production Deployment (`https://prakashnimbalkar.com/`)

---

## 1. Metadata & Crawlability Verification

| Element | Expected Standard | Verification Result |
| --- | --- | --- |
| `<title>` | `Prakash Nimbalkar | Business Coach & Startup Mentor` | Verified in SSR HTML (`tests/seo-audit.test.mjs`) & live production |
| `<meta name="description">` | Concise 140-char personal-brand summary incl. Certified Independent Director | Verified cleanly with zero keyword stuffing |
| `<meta name="keywords">` | None emitted | Verified absent (`false`) |
| `<link rel="canonical">` | `https://prakashnimbalkar.com/` | Verified self-referencing apex canonical |
| Open Graph & Twitter | `en_IN`, `summary_large_image`, `/images/og-prakash-nimbalkar.png` (`1200×630`) | Verified (`HTTP 200` public OG card) |
| `/robots.txt` | Allows `/` & disallows `/api/`, references `/sitemap.xml`; preview deploys `Disallow: /` | Verified in `src/app/robots.ts` & live HTTP `200` |
| `/sitemap.xml` | Static honest `lastModified` (`2026-12-10`), excludes `/insights` while empty & excludes preview/localhost URLs | Verified in `src/app/sitemap.ts` & live HTTP `200` |
| `/insights` | `noindex, follow` while `PUBLISHED_ARTICLES = []` | Verified in `src/app/insights/page.tsx` & `tests/seo-audit.test.mjs` |

---

## 2. Structured Data Inventory (`application/ld+json`)

- **Global `@graph` (`src/app/layout.tsx`)**:
  - `Person` (`https://prakashnimbalkar.com/#person`): `Prakash Nimbalkar`, Bengaluru `PostalAddress`, `/images/hero/prakash-hero-executive.webp` (`2880×3600`), 4 verified `sameAs` profiles (LinkedIn, Topmate, YouTube, Instagram), `EducationalOccupationalCredential` (`Certified Independent Director` / `Independent Directors Databank Member` via IICA), 12 `knowsAbout` areas, and 10 verified ecosystem `affiliation` nodes.
  - `WebSite` (`https://prakashnimbalkar.com/#website`): Linked `publisher` -> `#person`, `inLanguage: en-IN`.
- **Homepage (`src/app/page.tsx`)**:
  - `["ProfilePage", "WebPage"]` (`https://prakashnimbalkar.com/#profilepage`) referencing `#person` & `#website` and matching `primaryImageOfPage`.
- **Inner Routes**:
  - `/privacy` (`src/app/privacy/page.tsx`): `BreadcrumbList` (`Home` -> `Privacy Policy`), asserted automatically by `tests/seo-audit.test.mjs`.
  - `/insights` & `/insights/[slug]`: `BreadcrumbList` + `Article` (`datePublished`, `dateModified`, `author`/`publisher` linked to `#person`).

---

## 3. Laboratory Web Vitals & Regression Results

*(Note: Measurements below represent local headless Chrome CDP laboratory telemetry against `http://127.0.0.1:3000/`, not Search Console CrUX real-user field data. Lighthouse CLI was not installed in the local environment, so raw Chromium `PerformanceObserver` Web Vitals are reported without fabricated Lighthouse category scores.)*

- **Measured Lab Telemetry (`1440×900`, `http://127.0.0.1:3000/`)**:
  - **First Contentful Paint (FCP):** `104 ms`
  - **Largest Contentful Paint (LCP):** `164 ms` (target `<= 2,500 ms`)
  - **Cumulative Layout Shift (CLS):** `0.0186` (target `<= 0.1`)
  - **Time to First Byte (TTFB):** `15 ms`, **DOM Interactive:** `43 ms`, **Load Complete:** `156 ms`
- **Build & Static Checks:** `npm run typecheck`, `npm run lint`, `npm run build` (`/` `26.7 kB`, `137 kB` First Load JS), `test:intro`, `test:content`, `test:seo` all pass with zero warnings/errors.

---

## 4. Pending External Actions

1. **Vercel Primary Domain Consolidation:** Update `prakashnimbalkar.com` to primary domain in Vercel Project Settings so apex responds with `HTTP 200` directly instead of `308 -> www.prakashnimbalkar.com`.
2. **Google Search Console Verification:** Complete Hostinger DNS TXT verification and submit `sitemap.xml` per [`SEARCH_CONSOLE_SETUP.md`](./SEARCH_CONSOLE_SETUP.md).
3. **Owned Profile Backlinks:** Add `https://prakashnimbalkar.com/` to LinkedIn, Topmate, YouTube `@startupintellect`, and Instagram profiles.
4. **Google Indexing & Rankings Outcome:** Initial crawl/indexing and organic movement depend on post-verification Googlebot evaluation and ongoing content authority; rankings (including competitive terms such as *"Prakash"*) are never guaranteed.
