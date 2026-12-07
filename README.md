# Prakash Nimbalkar — Executive Personal Brand & Advisory Website

Flagship personal brand, startup mentoring, business coaching, and strategic advisory website for **Prakash Nimbalkar** (Bengaluru, India).

## Tech Stack
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` editorial serif + `Inter` UI sans)
- **Motion**: GSAP + ScrollTrigger, Lenis smooth scroll, Motion (`motion/react`)
- **3D Scene**: Three.js + React Three Fiber (`HeroStage3D` dynamically imported with DPR cap, IntersectionObserver pause, and static fallback)
- **Validation & Icons**: Zod + Lucide React

## Architecture & Content Editing
All factual content, links, and section visibility flags live cleanly under `src/data/` so updates never require touching UI components:
- `src/data/site-config.ts` — Name, SEO keywords, external links (Topmate, LinkedIn, Email), navigation, analytics flag
- `src/data/profile.ts` — Hero content, portrait paths (with optional `modelUrl` GLB/GLTF slot), Scrollytelling chapters, About copy & credentials
- `src/data/expertise.ts` — Six interactive advisory & coaching areas
- `src/data/journey.ts` — Four career chapters with concurrent engagements clearly labeled
- `src/data/impact.ts` — Four published case studies + reserved unpublished `Investor's Dilemma` draft
- `src/data/associations.ts` — Categorized corporate, academic, and startup ecosystem affiliations
- `src/data/moments.ts` — Authentic supplied photographs (no stock photography)
- `src/data/testimonials.ts` — Hidden until approved recommendations are added (`approved: true`)
- `src/data/articles.ts` — Hidden until approved articles are added (`approved: true`)

See [`VERIFICATION_CHECKLIST.md`](./VERIFICATION_CHECKLIST.md) for items requiring cross-check against `Profile (1).pdf` and `Prakash - Aug 2026.pdf` prior to production launch.

## Signature Opening Animation (Permanent Client Feature)
> **Architecture Protection**: `SignatureIntro` is a permanent, client-approved branding feature. Future homepage, hero, layout, and content redesigns must preserve this component and its global root integration unless explicitly approved for removal.

- **Component & Styles**: `src/components/intro/SignatureIntro.tsx` and `src/components/intro/signature-intro.css`
- **Root Mount**: Rendered globally inside `src/app/layout.tsx` alongside the synchronous pre-paint inline script (`data-pn-intro`), keeping it completely independent of `HeroSection.tsx` and section content.
- **Configuration (`src/config/intro.config.ts`)**:
  - `INTRO_ENABLED` (`true`) — global feature toggle
  - `INTRO_REPLAY_ON_REFRESH` (`true`) — replays on every full-page load or browser refresh (while remaining suppressed across internal Next.js App Router navigation and section links)
  - Supports `prefers-reduced-motion: reduce`, `Escape` / **Skip Intro**, and a strict fallback timeout ceiling.

## Environment Variables
Copy `.env.example` to `.env.local` and configure as needed:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (e.g. `https://prakashnimbalkar.com`)
- `RESEND_API_KEY` — Resend API key for `/api/contact` email delivery (without this, the API returns a transparent `503` instructing visitors to email `prakashnimbal@gmail.com` directly)
- `CONTACT_FROM_EMAIL` — Verified sender address for Resend
- `CONTACT_TO_EMAIL` — Recipient inbox (defaults to `prakashnimbal@gmail.com`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Optional GA4 ID (enabled only when supplied)

## Local Development & Verification
```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel
1. Push repository to GitHub/GitLab/Bitbucket.
2. Import project in Vercel (framework auto-detected as Next.js, region `bom1` Mumbai configured in `vercel.json`).
3. Configure environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) in Vercel Project Settings.
4. Deploy and verify `sitemap.xml`, `robots.txt`, Open Graph preview, and `/api/contact` submission.
