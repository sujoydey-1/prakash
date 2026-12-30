# SEO, AEO, GEO & AI Search Optimization Report — Prakash Nimbalkar

**Website:** `https://prakashnimbalkar.com/`  
**Repository:** `https://github.com/sujoydey-1/prakash` (`main`)  
**Pull Request:** `https://github.com/sujoydey-1/prakash/pull/7` (`6228c66`)  
**Report Date:** 2026-12-30

---

## 1. Design Freeze & Scope Compliance

All visual UI, typography, colours, photographs, logos, `SignatureIntro` opening animation, marquee/scroll/hover/background choreography, responsive grids, navigation, footer, and contact form interactions were preserved untouched. Visual desktop (`1440×900`) and mobile (`390×844`) baseline comparisons confirmed zero visual regressions.

---

## 2. Implemented Changes

- **Structured Data (`JSON-LD` `@graph`)**:
  - [src/app/layout.tsx](file:///Users/sujoy/Desktop/prakash%20/src/app/layout.tsx): Retained `#person` (`https://prakashnimbalkar.com/#person`) and `#website` (`https://prakashnimbalkar.com/#website`); enriched `#person` with `workLocation` (`Bengaluru, India`) and added all 6 approved academic institutions (`Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir`) to `affiliation` alongside the 10 ecosystem organisations.
  - [src/app/page.tsx](file:///Users/sujoy/Desktop/prakash%20/src/app/page.tsx): Upgraded homepage structured data to a `@graph` pairing `#profilepage` (`ProfilePage` + `WebPage`, `dateModified: "2026-12-30"`, `SpeakableSpecification`) with `#advisory-services` (`ProfessionalService` + `OfferCatalog`) mapped directly from `EXPERTISE_AREAS` (`Startup Strategy`, `Go-To-Market, Marketing & Branding`, `Founder Advisory`, `SMEs & Growing Businesses`).
- **AI Discovery & Crawl Endpoints**:
  - [src/app/robots.ts](file:///Users/sujoy/Desktop/prakash%20/src/app/robots.ts): Explicitly allows search and AI retrieval crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Claude-User`, `GPTBot`, `Applebot`, and `*`), disallows `/api/`, blocks Vercel preview deployments (`VERCEL_ENV === "preview"` -> `Disallow: /`), and advertises `https://prakashnimbalkar.com/sitemap.xml`.
  - [src/lib/sitemap-entries.ts](file:///Users/sujoy/Desktop/prakash%20/src/lib/sitemap-entries.ts) & [src/app/sitemap.ts](file:///Users/sujoy/Desktop/prakash%20/src/app/sitemap.ts): Single-source canonical route generator with static honest timestamps (`2026-12-30` for `/`, `2026-12-03` for `/privacy`, conditional `/insights` & published articles). Zero dynamic `new Date()` spoofing.
  - [src/app/sitemap.txt/route.ts](file:///Users/sujoy/Desktop/prakash%20/src/app/sitemap.txt/route.ts): Static plain-text URL index (`HTTP 200`, `text/plain; charset=utf-8`).
  - [src/app/llms.txt/route.ts](file:///Users/sujoy/Desktop/prakash%20/src/app/llms.txt/route.ts): Static curated Markdown profile guide (`HTTP 200`, `text/plain; charset=utf-8`) grounded exclusively in approved website data (`HERO_CONTENT`, `ABOUT_CONTENT`, `EXPERTISE_AREAS`, `LEADERSHIP_CONTRIBUTIONS`, `JOURNEY_ENTRIES`, `PROFESSIONAL_CREDENTIALS`, `UNIVERSITY_AFFILIATIONS`).
- **HTTP Security Hardening**:
  - [next.config.ts](file:///Users/sujoy/Desktop/prakash%20/next.config.ts): Disabled `X-Powered-By` (`poweredByHeader: false`) and added `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` across all routes.
- **Documentation & Tests**:
  - [docs/AEO_CONTENT_RECOMMENDATIONS.md](file:///Users/sujoy/Desktop/prakash%20/docs/AEO_CONTENT_RECOMMENDATIONS.md): Client-reviewable recommendations for Vercel apex primary-host alignment, optional visible FAQ Q&A, Search Console, and Bing/IndexNow without altering live DOM copy.
  - [docs/SEARCH_CONSOLE_SETUP.md](file:///Users/sujoy/Desktop/prakash%20/docs/SEARCH_CONSOLE_SETUP.md): Added `/robots.txt`, `/sitemap.txt`, and `/llms.txt` verification checks.
  - [tests/seo-audit.test.mjs](file:///Users/sujoy/Desktop/prakash%20/tests/seo-audit.test.mjs): Expanded to validate built `robots.txt.body`, `sitemap.xml.body`, `sitemap.txt.body`, `llms.txt.body`, `SpeakableSpecification`, `ProfessionalService`, university `affiliation`, and zero excluded terms.
  - [tests/contact-form.test.mjs](file:///Users/sujoy/Desktop/prakash%20/tests/contact-form.test.mjs) & [tests/responsive-system.test.mjs](file:///Users/sujoy/Desktop/prakash%20/tests/responsive-system.test.mjs): Hardened `/tmp` Chrome profile cleanup retries and excluded expected `/favicon.ico` `404` (removed intentionally in `e0d41ba`).

---

## 3. Verification Results (Clean `main` Build)

### Build & Automated Test Suites
| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | Pass (0 errors) |
| ESLint | `npm run lint` | Pass (0 errors / warnings) |
| Production Build | `npm run build` | Pass (`11/11` routes) |
| Intro Config | `npm run test:intro` | Pass (2/2) |
| Content Governance | `npm run test:content` | Pass (2/2) |
| Technical SEO / AEO / GEO | `npm run test:seo` | Pass (4/4) |
| Contact Form | `npm run test:contact` | Pass (2/2) |
| Responsive System (24 configs) | `npm run test:responsive` | Pass (1/1) |
| Intro Browser Replay | `TEST_BASE_URL=http://127.0.0.1:3000 npm run test:intro:browser` | Pass (3/3) |
| Hero Two-Column Browser (31 viewports) | `npm run test:hero:browser` | Pass (2/2) |

### Lighthouse Benchmark (`http://localhost:3000/`)
| Category / Metric | Before (`e0d41ba`) | After (`6228c66`) | Notes |
| --- | --- | --- | --- |
| Performance | `99` | `100` | Improved TBT (`30ms` -> `10ms`), Speed Index (`3.3s` -> `1.4s`), CLS (`0.022` -> `0.002`) |
| Accessibility | `100` | `97` | Snapshot coincided with `SignatureIntro` 1.2s opening overlay (`intro-welcome` / `"Skip opening introduction"`) |
| Best Practices | `96` | `96` | Expected `/favicon.ico` `404` per commit `e0d41ba` |
| SEO | `100` | `100` | Canonical, title, meta description, crawlability all pass |
| FCP / LCP | `1.1 s` / `1.1 s` | `1.1 s` / `1.1 s` | Stable fast first paint & hero portrait render |

### Security Audit (`npm audit --omit=dev`)
- Remaining advisories (`4 total`: `1 moderate`, `3 high`): `next`/`postcss` (fixed only in `next@16.5.3`), `sharp` dev/optional image dependency (fixed only in `sharp@0.35.6`), and `zod` (fixed only in `zod@4.6.7`).
- No semver-major breaking upgrades or `--force` overrides were applied, preserving Next 15 stability. `src/app/api/contact/route.ts` enforces strict payload bounds (`fullName` <= 120, `email` <= 160, `message` <= 3000), honeypot trapping, and rate limiting.

---

## 4. Deployment & External Dashboard Action Items

1. **GitHub & Vercel Projects**:
   - PR #7 passed all checks on `7e7afc1` (`Vercel – prakash`, `Vercel – prakashportfolio`, `Vercel Preview Comments`) and merged to `main` (`6228c66`).
   - Subsequent `main` deployment (`58036eb`) completed with `state: "success"` across both `Vercel – prakashportfolio` (`J8PNf46f2PLLnsjop7FtR8nou2xV`) and `Vercel – prakash` (`HdowXkXt47BxUZsd2sd6HEZCpNon`).
   - Live production checks against `https://www.prakashnimbalkar.com/` returned `HTTP/2 200` with the new security headers across `/`, `/privacy`, `/robots.txt`, `/sitemap.xml`, `/sitemap.txt`, and `/llms.txt`.
2. **Domain Canonical Consolidation (External Vercel Settings)**:
   - Live `https://prakashnimbalkar.com/` currently issues `HTTP/2 308` -> `https://www.prakashnimbalkar.com/`. Once `prakashnimbalkar.com` is set as primary domain in Vercel Dashboard (**Settings -> Domains**, redirecting `www` -> apex), live serving host and canonical tags match `https://prakashnimbalkar.com/` directly.
3. **Search Console & Directory Submissions (External Account Access)**:
   - Complete Google Search Console DNS TXT verification in Hostinger, submit `https://prakashnimbalkar.com/sitemap.xml`, verify `/sitemap.txt` and `/llms.txt` in Bing Webmaster Tools, and align reciprocal `https://prakashnimbalkar.com/` URLs on LinkedIn, Topmate, YouTube, and Instagram.
