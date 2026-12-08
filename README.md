# Prakash Nimbalkar — Executive Personal Brand & Advisory Website

Flagship personal brand, business coaching, startup mentoring, and strategic advisory website for **Prakash Nimbalkar** (Bengaluru, India) at `https://prakashnimbalkar.com`.

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript, React 19)
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` editorial serif + `Inter` UI sans) with the Black & Ivory semantic typography and layout system (`src/app/globals.css`)
- **Validation & Icons**: Zod (`/api/contact`) + Lucide React + custom SVG social marks (`src/components/social/SocialProfileLinks.tsx`)

## Architecture & Content Editing
Factual copy, links, and section visibility live cleanly under `src/data/` and `src/config/`:
- `src/data/site-config.ts` — Identity metadata, SEO keywords, navigation, and verified external profiles (Topmate, LinkedIn, YouTube, Instagram, Email)
- `src/data/profile.ts` — Static two-column Hero copy, `/images/prakash-hero-final.webp` (`3:4`), approved metrics (`1,000+` Startups Mentored, `25+` Years of Corporate Experience, `10+` Years in the Startup Ecosystem), Founder Challenges (6 cards), and About Me copy
- `src/data/expertise.ts` — Four interactive advisory & coaching categories (`Startup Strategy`, `Go-To-Market, Marketing & Branding`, `Founder Advisory`, `SMEs & Growing Businesses`) in a `2 × 2` desktop grid with single-expansion row drawers and Contact dropdown preselection (`Go-To-Market, Marketing & Branding` mapped cleanly to `"Go-To-Market Strategy"`)
- `src/data/impact.ts` — Four Leadership in Action highlights (`Geberit India` supporting Geberit's India launch, 350+ dealers, and Geberit Alpha launch; `Ador Fontech`; `Liftoff Program`; `PW Institute of Innovation`) plus reserved unpublished `Investor's Dilemma` draft (`published: false`)
- `src/data/journey.ts` — Three-card logo-only executive Professional Journey (`Building the Foundation in the Middle East.`, `Corporate Leadership & Business Growth.` including support for Geberit's India launch, `Empowering Founders. Building Businesses.`) with zero visible year badges, timeline spine, chapters, or milestone buttons, plus the separate `Indian Institute of Corporate Affairs (IICA)` `Certified Independent Director · Databank Member` credential (`July 2026 – Present`)
- `src/data/university-affiliations.ts` — Six verified institutions (`Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir`)
- `src/data/logos.ts` — Official organisation and university logo registry (`public/logos/`)
- `src/data/moments.ts` — Four authentic client-supplied gallery photographs (`public/images/`) with category filters and accessible lightbox
- `src/data/testimonials.ts` — Hidden until approved recommendations are supplied (`approved: true`)
- `src/data/articles.ts` — Hidden until approved articles are supplied (`approved: true`)

See [`AGENTS.md`](./AGENTS.md) for permanent client architecture protection, typography/photo rules, Contact section restrictions, and permanent organisation exclusions (`Akar Infomedia`, `Aurone Ventures`, `Aasabie`).

## Permanent Architecture Protections
- **Signature Opening Animation**: `SignatureIntro` (`src/components/intro/SignatureIntro.tsx`, `src/components/intro/signature-intro.css`, `src/config/intro.config.ts`) is mounted persistently in `src/app/layout.tsx` (`INTRO_ENABLED = true`, `INTRO_REPLAY_ON_REFRESH = true`), supports `prefers-reduced-motion`, `Escape` / **Skip Intro**, and replay-on-refresh without replaying during internal navigation.
- **Static Two-Column Hero**: `src/components/hero/HeroSection.tsx` maintains editorial copy left (`minmax(0, 1.38fr)`) and `/images/prakash-hero-final.webp` right (`minmax(0, 1fr)`) on tablet and desktop (`md:` 768px+), with the `#credibility` strip full-width below.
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
npm run start -- --port 3000
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:intro:browser
TEST_BASE_URL=http://127.0.0.1:3000 npm run test:hero:browser
```

## Deploying to Vercel & Hostinger DNS
1. Push repository to GitHub (excluding `.env*`, `/pic /`, `/reference /`, `/archive-animation-backup/`).
2. Import project in Vercel (Next.js framework auto-detected; `vercel.json` pins region `bom1` Mumbai and security headers).
3. Configure `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (and optional `NEXT_PUBLIC_GA_MEASUREMENT_ID`) in Vercel Project Settings.
4. Deploy and verify `prakashnimbalkar.com`, `sitemap.xml`, `robots.txt`, Open Graph preview, and live `/api/contact` delivery.
