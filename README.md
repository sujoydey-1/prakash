# Prakash Nimbalkar — Executive Personal Brand & Advisory Website

Flagship personal brand, business coaching, startup mentoring, and strategic advisory website for **Prakash Nimbalkar** (Bengaluru, India) at `https://prakashnimbalkar.com`.

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript, React 19)
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` editorial serif + `Inter` UI sans) with the Black & Ivory semantic typography and layout system (`src/app/globals.css`)
- **Validation & Icons**: Zod (`/api/contact`) + Lucide React + custom SVG social marks (`src/components/social/SocialProfileLinks.tsx`)

## Architecture & Content Editing
Factual copy, links, and section visibility live cleanly under `src/data/` and `src/config/`:
- `src/data/site-config.ts` — Identity metadata, canonical origin, concise 12-item entity `knowsAbout` topics, navigation, and verified external profiles (Topmate, LinkedIn, YouTube, Instagram, Email)
- `docs/SEO_KEYWORD_STRATEGY.md` — Internal 180-keyword research & content planning database across 12 categories (`001–180`) + 12 future article outlines (kept outside `public/`)
- `src/data/profile.ts` — Executive two-column Hero copy, `/images/hero/prakash-hero-executive.webp` (`4:5`, `768×960`), About Me portrait (`/images/about/prakash-about-library.webp`, `4:5`), approved metrics (`1,000+` Startups Mentored, `25+` Years of Corporate Experience, `10+` Years in the Startup Ecosystem), and Founder Challenges (6 cards)
- `src/data/expertise.ts` — Four interactive advisory & coaching categories (`Startup Strategy`, `Go-To-Market, Marketing & Branding`, `Founder Advisory`, `SMEs & Growing Businesses`) in a `2 × 2` desktop grid with single-expansion row drawers and Contact dropdown preselection (`Go-To-Market, Marketing & Branding` mapped cleanly to `"Go-To-Market Strategy"`)
- `src/data/impact.ts` — Four Leadership in Action highlights (`Geberit India` supporting Geberit's launch in India, 350+ dealers, and India Market Entry; `Ador Fontech`; `Liftoff Program`; `PW Institute of Innovation`) plus reserved unpublished `Investor's Dilemma` draft (`published: false`)
- `src/data/journey.ts` — Three-card logo-only executive Professional Journey (`Building the Foundation in the Middle East.` featuring Best Advertising with official Bombay Dyeing, Allen Solly, and Peter England logos; `Corporate Leadership & Business Growth.` including support for Geberit's India launch; `Empowering Founders. Building Businesses.`) with zero visible year badges, timeline spine, chapters, or milestone buttons, plus the separate `Indian Institute of Corporate Affairs (IICA)` `Certified Independent Director · Databank Member` credential (`July 2026 – Present`)
- `src/data/university-affiliations.ts` — Six verified institutions (`Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir`)
- `src/data/logos.ts` — Official organisation and university logo registry (`public/logos/`)
- `src/data/moments.ts` — Eight curated client-supplied editorial showcase photographs (`public/images/gallery/`) in a filterless featured 2 + 3×2 desktop layout with accessible lightbox
- `src/data/testimonials.ts` — Hidden until approved recommendations are supplied (`approved: true`)
- `src/data/articles.ts` — Hidden until approved articles are supplied (`approved: true`)

See [`AGENTS.md`](./AGENTS.md) for permanent client architecture protection, typography/photo rules, Contact section restrictions, and permanent organisation exclusions (`Akar Infomedia`, `Aurone Ventures`, `Aasabie`).

## Permanent Architecture Protections
- **Signature Opening Animation**: `SignatureIntro` (`src/components/intro/SignatureIntro.tsx`, `src/components/intro/signature-intro.css`, `src/config/intro.config.ts`) is mounted persistently in `src/app/layout.tsx` (`INTRO_ENABLED = true`, `INTRO_REPLAY_ON_REFRESH = true`), supports `prefers-reduced-motion`, `Escape` / **Skip Intro**, and replay-on-refresh without replaying during internal navigation.
- **Two-Column Editorial Hero & Responsive Container (`1600px`)**: `src/components/hero/HeroSection.tsx` maintains editorial copy left (`60:40` mobile, `55:45` tablet, `58:42` laptop, `55:45` desktop) and framed `/images/hero/prakash-hero-executive.webp` (`4:5`) executive portrait right across mobile (`320px+`), compact tablet (`560px+`), tablet (`768px+`), and desktop (`1024px+`), inside `.pn-container` (`max-width: 1600px`, single-layer horizontal padding `15px`→`72px` in `src/app/globals.css`), with `#credibility` full-width below (`3` columns on `360px+`), coordinated post-intro choreography, 9 SVG silk-wave light paths, and desktop-only background pointer parallax.
- **Full-Width Single-Line Marquees**: `CinematicLogoMarquee` auto-starts RTL continuous motion, pauses seamlessly on fine-pointer hover (`@media (hover: hover) and (pointer: fine)` CSS `animation-play-state: paused`), shows zero visible Pause/Resume buttons, and preserves `sr-only` keyboard controls + `prefers-reduced-motion`.
- **Social Media Integration**: Verified LinkedIn, YouTube, and Instagram links appear in **About Me** (`CONNECT & EXPLORE`) and **Footer** (`Connect`), keeping `#contact` restricted to Topmate consultation, email, and the 6-option direct inquiry form.

## Environment Variables
Copy `.env.example` to `.env.local` and configure as needed:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (`https://prakashnimbalkar.com`)
- `RESEND_API_KEY` — Resend API key for `/api/contact` email delivery (when unset, `/api/contact` returns HTTP `503` directing visitors to email `prakashnimbal@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified sender address for Resend (defaults to `website@prakashnimbalkar.com`)
- `CONTACT_TO_EMAIL` — Recipient inbox (defaults to `prakashnimbal@gmail.com`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Optional GA4 ID (disabled unless set)

## Local Development & Regression Checks
```bash
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run test:intro
npm run test:content
npm run test:seo
npm run start -- --port 3000
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:intro:browser
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:hero:browser
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:contact
```

## Deploying to Vercel, Custom Domain & Google Search Console
1. Push branches to GitHub (excluding `.env*`, `/pic /`, `/reference /`, `/archive-animation-backup/`).
2. In Vercel Project Domains, set `prakashnimbalkar.com` as **Primary** and configure `www.prakashnimbalkar.com` → `https://prakashnimbalkar.com/` (`308 Permanent`) to match `<link rel="canonical">` and `sitemap.xml`.
3. Configure `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (and optional `NEXT_PUBLIC_GA_MEASUREMENT_ID`) in Vercel Project Settings (`VERCEL_ENV=preview` keeps previews `noindex` automatically).
4. After deploying to `main`, verify domain property in Google Search Console via Hostinger DNS `TXT` record, submit `https://prakashnimbalkar.com/sitemap.xml`, inspect live homepage indexing, and verify `/api/contact`.
