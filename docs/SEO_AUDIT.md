# Technical & Personal Brand SEO Audit — Prakash Nimbalkar

**Website:** `https://prakashnimbalkar.com/`  
**Repository:** `https://github.com/sujoydey-1/prakash`  
**Audit Date:** 2026-12-10  
**Primary Entity:** `https://prakashnimbalkar.com/#person`

---

## 1. Initial Audit Findings & Resolutions

| Audit Area | Initial Finding | Resolution / Current State |
| --- | --- | --- |
| **Title & Description** | Needs clear executive positioning without keyword stuffing or false superlatives | Preserved approved `<title>`: `Prakash Nimbalkar | Business Coach & Startup Mentor` and concise 140-char description incorporating Certified Independent Director and 25+ years corporate experience (`AGENTS.md` protected baseline) |
| **Legacy Meta Keywords** | Risk of spammy `<meta name="keywords">` injection | Verified **zero** `<meta name="keywords">` tag emitted across routes (`tests/seo-audit.test.mjs`) |
| **Structured Data Graph** | Ensure single unified Person entity & inner page breadcrumbs | `@graph` on `/` (`#person`, `#website`, `#profilepage`) with verified `sameAs`, `hasCredential` (IICA), `knowsAbout` (12), and `affiliation` (10); added `BreadcrumbList` JSON-LD on `/privacy`, `/insights`, and `/insights/[slug]` plus `@id` Person author linkage on `Article` |
| **Crawl Hygiene & Sitemaps** | Dynamic `new Date()` in sitemap or empty `/insights` indexing | Static `SITE_CONFIG.lastUpdated` (`2026-12-10`) in `src/app/sitemap.ts`; `/insights` locked to `noindex, follow` until `PUBLISHED_ARTICLES` has client-approved posts; `robots.ts` blocks Vercel preview environments (`VERCEL_ENV === "preview"`) and disallows `/api/` |
| **Hero Portrait & SSR Parity** | Hero photography and editorial copy must render accessibly on SSR before intro JS completes | Primary hero image (`/images/hero/prakash-hero-executive.webp`, `2880×3600`, `4:5`) preloaded with `priority` (`fetchPriority="high"`), full SSR H1 (`Building Businesses. Empowering Founders. Creating Impact.`), H2/H3 hierarchy, and accessible `aria-label` stats (`1,000+`, `25+`, `10+`) |
| **Image SEO & Alt Hygiene** | Descriptive non-stuffed alt text & WebP/AVIF assets | All 35 active image/logo assets audited; descriptive `alt` text on photos (`alt=""` strictly reserved for duplicated `aria-hidden="true"` marquee slides); zero broken images |
| **Apex vs WWW Domain Redirect** | `https://prakashnimbalkar.com/` currently issues `HTTP/2 308` to `https://www.prakashnimbalkar.com/`, conflicting with non-`www` canonicals | **External Hosting Setting (Action Required in Vercel Dashboard):** Set `prakashnimbalkar.com` as primary domain and redirect `www.prakashnimbalkar.com` -> `prakashnimbalkar.com` without changing Hostinger nameservers |

---

## 2. Compliance & Content Integrity Guardrails

- **No Superlatives or Guarantees:** No `"#1"`, `"best mentor"`, or ranking guarantees appear anywhere in visible copy, metadata, or JSON-LD.
- **Verified Governance Attribution:** IICA credential reads strictly `Certified Independent Director · IICA` / `Independent Directors Databank Member` (`July 2026 – Present`) without implying an unverified board appointment.
- **Verified Early-Career Attribution:** Card 1 (`Best Advertising` in the Middle East) attributes `Bombay Dyeing`, `Allen Solly`, and `Peter England` strictly as advertising initiatives (never direct employment).
- **Verified Corporate Contribution:** `Geberit India` reflects support for Geberit's India market entry and launch with zero legacy product-specific launch claims.
- **Excluded Entities:** Legacy excluded organisation names remain absent across `src/`, `public/`, metadata, sitemaps, and `docs/`.
