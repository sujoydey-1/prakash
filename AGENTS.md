# Project Engineering & Architecture Instructions

## Permanent Feature Protection: Signature Opening Animation

The SignatureIntro component is a permanent, client-approved branding feature. Future homepage, hero, layout and content redesigns must preserve this component and its global integration unless the client explicitly requests its removal.

### Architecture Overview
- **Component**: `src/components/intro/SignatureIntro.tsx`
- **Isolated Stylesheet**: `src/components/intro/signature-intro.css`
- **Central Configuration**: `src/config/intro.config.ts` (`INTRO_ENABLED = true`, `INTRO_REPLAY_ON_REFRESH = true`)
- **Persistent Root Integration**: Mounted directly in `src/app/layout.tsx` alongside the synchronous pre-paint `<script>` in `<body>` (`data-pn-intro="active"` -> `"revealing"`).

### Mandatory Preservation Rules
1. **Do NOT move `<SignatureIntro />` into `src/app/page.tsx` or `HeroSection.tsx`**. It must remain in the persistent root layout (`src/app/layout.tsx`) with zero dependency on hero imagery, hero layout, or page sections.
2. **Do NOT suppress full-page reloads or refreshes** via `localStorage` or `sessionStorage` when `INTRO_REPLAY_ON_REFRESH` is `true`. Full-page visits and refreshes replay the branded intro; internal SPA route transitions (`usePathname` changes under mounted `RootLayout`) and in-page section clicks never replay it.
3. **Preserve Approved Palette**: `#F5F1E8` (ivory canvas), `#050505` (capsule & obsidian surface), `#111111` (typography), `#BDB7AE` (muted text), `#8B5CF6` / `#A78BFA` (subtle violet capsule rim glow).
4. **Verify Before Merging Design Refinements**: Run `npm run typecheck && npm run lint && npm run build` and verify the intro regression checks (`npm run test:intro`) and content audit (`npm run test:content`).

## CLIENT CONTENT RESTRICTION

Akar Infomedia, IICA, Aurone Ventures and Aasabie are permanently excluded from the publicly accessible Prakash Nimbalkar portfolio website.

Future content updates, résumé imports, AI-generated content, website redesigns and component modifications must not restore these organisations or their associated details without explicit client approval.

### Enforced Public Content Rules
1. Do **not** restore `Akar Infomedia`, `Akar Infomedia Pvt Ltd`, `IICA`, `Indian Institute of Corporate Affairs`, `Certified Independent Director`, `Aurone Ventures`, `Aurone`, or `Aasabie` (or their logos, dates, credentials, or descriptions) in `src/`, `public/`, metadata, JSON-LD, or sitemap routes.
2. Maintain client-approved career statistics (`1,000+ Startups Mentored`, `25+ Years of Corporate Experience`, `10+ Years in the Startup Ecosystem`).
3. Preserve all six approved institutions in `src/data/university-affiliations.ts` (`Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir`) without adding unconfirmed MBA ESG campus locations.
4. Validate every change with `npm run test:content` before deployment.

## Permanent Feature Protection: Responsive Two-Column Hero Architecture

The desktop hero (`src/components/hero/HeroSection.tsx`) must always use a stable two-column CSS Grid layout (`minmax(0, ...)` tracks) with editorial text on the **left** and the authentic professional photograph (`data-hero-portrait`) on the **right**.

### Mandatory Hero Layout Rules
1. Both the left copy column (`data-hero-copy`) and the right portrait column (`data-hero-portrait`) must remain children of the same `[data-testid="hero-two-col-grid"]` container using `min-w-0` and `minmax(0, ...)` grid tracks.
2. The photograph must remain static using the approved authentic `3:4` editorial crop (`/images/prakash-hero-final.webp`), preserving Prakash Nimbalkar's natural appearance and meaningful background (`IT'S NEVER TOO LATE TO UPGRADE YOURSELF`), must never be replaced with an AI-generated portrait or animated 3D sequence, and must never fall below the hero copy on desktop or laptop viewports (`1024px+`) or tablet viewports (`768px+`).
3. Keep typography scale compact (`clamp(2rem,3.4vw,3.25rem)` headline, concise two-line description, ~`46px` primary CTA) and ensure the desktop navigation remains visible at `md:` (`768px+`).
4. The professional credibility strip (`#credibility` displaying `1,000+ Startups Mentored`, `25+ Years of Corporate Experience`, `10+ Years in the Startup Ecosystem`) must always appear after the complete two-column hero grid.
5. Future content updates and design refinements must preserve this architecture, the `SignatureIntro` opening animation, and all excluded-organisation rules unless explicitly requested otherwise, and verify layout stability with `npm run test:hero:browser`.


