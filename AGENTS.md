# Project Engineering & Architecture Instructions

> **DESIGN FREEZE ACTIVE.**
>
> The Prakash Nimbalkar website has an approved visual identity and component architecture. Future modifications must be strictly limited to the user's explicit request. Do not independently modify typography, colours, photographs, spacing, responsive layouts, section structure, animations or component styling.
>
> Before completing any future task, inspect the Git diff and verify that unrelated website sections remain unchanged.
>
> Any substantial visual redesign requires explicit user approval.

See [`DESIGN_BASELINE.md`](./DESIGN_BASELINE.md) for locked desktop/tablet/mobile measurements, typography tokens, photograph ratios, logo bounds, and breakpoint specifications.

## Change-Control Policy
- **Text request**: modify only the requested copy and direct data references.
- **Photograph replacement**: replace only the target image asset and its config metadata.
- **Link update**: edit only [`src/data/site-config.ts`](src/data/site-config.ts) or the target entry.
- **Bug fix**: change only the code required to fix the confirmed issue.
- **Strict isolation**: do not perform unrequested visual improvements, refactoring, dependency major upgrades, or layout scaling overrides (`zoom`, DPR-locked sizing, disabled pinch-zoom) to work around an individual display's DPI/zoom.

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

Akar Infomedia, Aurone Ventures and Aasabie are permanently excluded from the publicly accessible Prakash Nimbalkar portfolio website.

Future content updates, résumé imports, AI-generated content, website redesigns and component modifications must not restore these three organisations or their associated details without explicit client approval.

### Enforced Public Content Rules
1. Do **not** restore `Akar Infomedia`, `Akar Infomedia Pvt Ltd`, `Aurone Ventures`, `Aurone`, or `Aasabie` (or their logos, dates, credentials, or descriptions) in `src/`, `public/`, metadata, JSON-LD, or sitemap routes.
2. **Approved Governance Credential**: `Indian Institute of Corporate Affairs` (`Certified Independent Director · Databank Member`, `July 2026 – Present`) is approved as a governance certification and Independent Directors Databank membership (displayed accurately without claiming an unconfirmed company board appointment or employment at IICA, and using `/logos/iica.webp`).
3. Maintain client-approved career statistics (`1,000+ Startups Mentored`, `25+ Years of Corporate Experience`, `10+ Years in the Startup Ecosystem`).
4. Preserve all six approved institutions in `src/data/university-affiliations.ts` (`Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir`) without adding unconfirmed MBA ESG campus locations.
5. Validate every change with `npm run test:content` before deployment.

## Permanent Feature Protection: Responsive Two-Column Hero Architecture

The hero (`src/components/hero/HeroSection.tsx`) must always use a stable two-column CSS Grid layout (`minmax(0, ...)` tracks) with editorial text on the **left** and the authentic professional photograph (`data-hero-portrait`) on the **right** across desktop, tablet, and mobile viewports (`320px+`). Responsive modifications must never unnecessarily change the approved desktop website.

### Mandatory Hero Layout Rules
1. Both the left copy structure (`data-hero-copy`, containing `[data-hero-intro]` and `[data-hero-follow]`) and the right portrait column (`data-hero-portrait`) must remain children of the same `[data-testid="hero-two-col-grid"]` container using `min-w-0` and `minmax(0, ...)` grid tracks.
2. The photograph must remain static using the approved authentic `4:5` editorial crop (`/images/hero/prakash-hero-executive.webp`), preserving Prakash Nimbalkar's natural appearance and authentic executive workspace setting, must never be replaced with an AI-generated portrait or animated 3D sequence, and must remain positioned to the right of the introductory hero copy across desktop (`1024px+`), tablet (`600px–1023px`), and standard mobile (`320px–599px`) viewports (never falling below the headline/intro text; only the secondary paragraph and CTA span full-width beneath the intro + portrait row below `560px`).
3. Keep typography scale refined and proportional (`clamp(48px, 3.95vw, 64px)` / `clamp(54px, 4.15vw, 68px)` three-line masked display H1 on desktop, proportional responsive scaling on mobile/tablet, concise description, `>= 44px` primary CTA) and ensure desktop navigation remains visible at `md:` (`768px+`).
4. The professional credibility strip (`#credibility` displaying `1,000+ Startups Mentored`, `25+ Years of Corporate Experience`, `10+ Years in the Startup Ecosystem`) must always appear after the complete two-column hero grid.
5. Future content updates and design refinements must preserve this architecture, the `SignatureIntro` opening animation, and all excluded-organisation rules unless explicitly requested otherwise, and verify layout stability with `npm run test:hero:browser`.

## Approved Design System & Client-Delivery Rules

1. **Desktop Side-by-Side Architecture (`md:` 768px+ through `1920px+`)**:
   - **Hero (`#home`)**: Balanced two-column editorial grid (`~57%` copy left, `/images/hero/prakash-hero-executive.webp` `4:5` unboxed portrait with subtle edge vignette right inside `[data-testid="hero-two-col-grid"]`) with synchronized post-intro entrance choreography (masked 3-line H1 `"Building Businesses. / Empowering Founders. / Creating Impact."`, `clip-path` + subtle scale-settle portrait reveal, pointer-only magnetic CTA hover, animated underline sweep, and one-time `#credibility` stat count-up); integrated credibility strip (`1,000+`, `25+`, `10+`) directly below. Tablet (`560px–1023px`) keeps full left copy beside right portrait (`245–320px`); mobile (`< 560px`) keeps single-line eyebrow + name + designation + 3-line `H1` on the left beside `/images/hero/prakash-hero-executive.webp` (`~138–160px` width) on the right with tightened `20px`/`10px` entrance travel, supporting description + `Certified Independent Director · IICA` + CTAs spanning cleanly below, and `#credibility` rendering as a compact 3-column strip at `360px+`.
   - **About (`#about`)**: Left portrait (`~42%`) beside right biography & Journey CTA (`~58%`) from `md:` upward.
   - **Founder Challenges (`#challenges`)**: Left vertically centered heading + right uniform `2×3` grid in logical growth sequence (`01` Finding the right customers -> `02` Positioning products effectively -> `03` Creating a scalable GTM strategy -> `04` Building a repeatable sales process -> `05` Generating sustainable revenue -> `06` Converting early traction into growth).
   - **Core Expertise (`#expertise`)**: Balanced `2 × 2` desktop grid (`md:grid-cols-2`) featuring **four** categories (`01 Startup Strategy`, `02 Go-To-Market, Marketing & Branding`, `03 Founder Advisory`, `04 SMEs & Growing Businesses`) with single-expansion row drawers (`RowExpansionDrawer` below Row 1 and Row 2 on `md+`, directly below selected card on mobile) preventing adjacent card stretching. Approved terminology must be preserved: `Competition Analysis`, `Customer Acquisition Strategy`, `Channel Development`, and `Business Diversification Strategy` (`SMEs & Growing Businesses`). `Enquire` on the merged `Go-To-Market, Marketing & Branding` card maps to Contact dropdown option `"Go-To-Market Strategy"`, preserving all six original Contact dropdown options (`Startup Strategy`, `Go-To-Market Strategy`, `Marketing & Branding`, `Founder Advisory`, `SME & Business Growth`, `Mentorship and Workshops`).
   - **Leadership in Action (`#impact`)**: Four alternating side-by-side rows (`md:grid-cols-12`) pairing compact Geberit India (`Corporate Marketing & Business Development`, `"Supporting Geberit's Entry into the Indian Market."`, `350+` dealers, and `India Market Entry` / `Launch & Business Development Support` — do **not** restore `Geberit Alpha` or claim independent launch ownership) / Ador brand panels and Liftoff/PW photos with concise descriptions and metric cards, plus compact equal-dimension consultation buttons (`Book via Topmate` & `Connect With Me`) at section bottom.
   - **Professional Journey (`#journey`)**: Modern, compact **three-card** desktop editorial grid (`minmax(0, 1fr)` × 3 on `lg+`, `md:grid-cols-2` with Card 3 full-width on `md`, stacked cleanly on mobile — never restore the old vertical timeline, timeline dots, spine, date column, visible year badges `1996–2000`/`2008–2017`/`2017–Present`, chapter numbering, Chapter 04, or View Milestones buttons). Cards use **logo-only** presentation (`100–120×52–60px` tiles without duplicate company text beside logos): Card 1 (`THE FOUNDATION`, `Building the Foundation in the Middle East.`, `Best Advertising` experience working on advertising initiatives for `Bombay Dyeing`, `Allen Solly`, and `Peter England` logos without implying direct employment at those brands); Card 2 (`CORPORATE LEADERSHIP`, `Corporate Leadership & Business Growth.`, supporting `Geberit's launch and market development in India` + `Geberit` & `Ador Fontech` logos); Card 3 (`ENTREPRENEURSHIP & ADVISORY`, `Empowering Founders. Building Businesses.`, `Wadhwani Foundation`, `NASSCOM`, `MeitY`, `Steinbeis` 2×2 logo grid). Preserve the separate `IICA` Certified Independent Director credential (`July 2026 – Present`) below the 3-card grid.
   - **Moments & Milestones (`#moments`)**: Filterless editorial showcase featuring `"Leadership Beyond the Boardroom."`, two featured `16:10` cards (`Founder Engagement & Mentoring` + `Entrepreneurship Education`), two balanced 3-column desktop rows (`lg:grid-cols-3`, `2`-column tablet) displaying 8 curated, zero-duplicate photographs without category labels or filter buttons, and keyboard/Escape-dismissible uncropped lightbox modal.
   - **Contact (`#contact`)**: Editorial split-screen from `md:` upward (`scroll-mt-[84px]`): Left (`~57%`) features `WORK WITH ME`, `"Ready to Build Your Next Stage of Growth?"`, concise description, integrated unboxed 5-field + 6-option direct enquiry form (`46px` `#151517` inputs, `#2A2A2E` borders, Privacy Policy link, ivory capsule `Send Message` `~174×44px`), and Right (`~43%`) features the contrasting `#F2EEE6` ivory consultation panel (`LET'S TALK GROWTH`, `"Great Businesses Begin With the Right Conversations."`, `"Let's turn your ambition into action."`, `"Experience meets execution."`, compact `1,000+`/`25+`/`10+` credibility highlights, obsidian capsule `Book a Strategy Call` `~212×44px`, and `mailto:prakashnimbal@gmail.com`) — zero Enquiry Categories buttons and zero social media buttons inside Contact.
   - **Footer**: Three desktop columns from `md:` upward (wordmark/bio `5 cols`, Navigation `3 cols`, Connect `4 cols` including Topmate, `LinkedIn Profile` with crisp `19px` SVG icon, and email), clean wordmark-only branding without boxed PN monogram.
2. **Section-Specific Image & Logo Bounds (Desktop)**:
   - Hero portrait: `420–480px` tall; About portrait: `320–400px` tall; Leadership photos: `230–300px` tall; Corporate brand panels (Geberit/Ador Fontech): `180–240px` tall; Gallery thumbnails: `180–240px` tall (`4:3` / `object-[50%_30%]` face-safe framing); Marquee logos: `100–180px` wide; Timeline logos: `40–80px` wide.
3. **Permanent Semantic Typography & Container System (`src/app/globals.css`)** (never shrink `#pn-signature-intro` opening typography):
   - Use `.pn-container` (`max-w-[1600px]`, responsive horizontal margins: `15px` `<375px`, `18px` `375px+`, `28px` `600px+`, `36px` `900px+`, `44px` `1024px+`, `56px` `1280px+`, `72px` `1680px+`), `.pn-section` (`56–64px` vertical padding), `.pn-section-compact` (`40–48px` padding), and sticky header `~64–68px` (`md:flex` full links).
   - **Permanent Homepage Width & Hero Alignment Rule**: The desktop website is an approved visual baseline and must remain unchanged. Mobile, tablet, and compact laptop layouts must be optimised independently using responsive CSS with controlled horizontal margins, `>= 44px` interactive touch targets (`Navbar` drawer scroll-lock + Escape/outside-click close, Hero, Expertise, Moments filters & Lightbox, IICA link), and the hero portrait preserved on the right beside the introductory copy across desktop, tablet, and standard mobile screens (`test:hero:browser` across 31 viewports). Future content updates must not restore excessive empty side spaces, oversized typography, or incorrect hero positioning.
   - Semantic type classes: `.pn-hero-title` (`clamp(30px, 3.6vw, 54px)`), `.pn-section-title` (`clamp(26px, 2.7vw, 40px)`), `.pn-subsection-title` (`clamp(22px, 1.85vw, 28px)`), `.pn-card-title` (`clamp(19px, 1.55vw, 24px)`), `.pn-person-name` (`clamp(24px, 2vw, 31px)`), `.pn-body` (`clamp(15px, 1.1vw, 16.5px)`, `leading 1.62`), `.pn-stat-value` (`clamp(32px, 2.75vw, 42px)`), `.pn-nav-link` (`13px`), `.pn-eyebrow` (`11px`), `.pn-btn-label` (`12px`), `.pn-form-label` (`13px`), `.pn-form-input` (`15px`), `.pn-footer-text` (`13.5px`).
   - Strictly preserve hierarchy: `Hero H1 > Section H2 > Card H3 > Body copy`.
4. **Logo Marquee Interaction, Palette & Content Preservation**:
   - Preserve the `#050505` / `#0F0F10` / `#151517` / `#F2EEE6` / `#F5F1E8` / `#BDB7AE` / `#8B5CF6` / `#A78BFA` palette, `SignatureIntro` (`INTRO_ENABLED = true`, `INTRO_REPLAY_ON_REFRESH = true`), single-line RTL marquees with automatic start, seamless `@media (hover: hover) and (pointer: fine)` CSS `animation-play-state: paused` on hover, zero visible Pause/Resume buttons (`sr-only` focus control + `prefers-reduced-motion` fallback), approved statistics (`1,000+`, `25+`, `10+`), approved `IICA` Certified Independent Director credential (`July 2026 – Present`, `/logos/iica.webp`), and permanent exclusion of `Akar Infomedia`, `Aurone Ventures`, and `Aasabie`.
   - Never apply `zoom`, viewport-wide transform scaling, or disable user zoom accessibility. Verify TypeScript, lint, production build, `test:intro`, `test:content`, `test:seo`, `test:intro:browser`, and `test:hero:browser` after any layout, content, or SEO modification.

## Permanent SEO & Brand Entity Protection

Future updates to `src/` or deployment configuration must preserve all verified personal-brand SEO foundations:
1. **Canonical Domain & Metadata (`src/app/layout.tsx`, `src/data/site-config.ts`)**: Keep canonical `https://prakashnimbalkar.com/`, title `"Prakash Nimbalkar | Business Coach & Startup Mentor"`, concise approved meta description (`140` chars including Certified Independent Director), `en_IN` Open Graph locale with `/images/og-prakash-nimbalkar.png`, `summary_large_image` Twitter card, and ZERO `<meta name="keywords">` tag. Ensure Vercel preview deployments remain `noindex` (`VERCEL_ENV === "preview"`).
2. **Search Engine Crawlability & Sitemaps (`src/app/robots.ts`, `src/app/sitemap.ts`)**: Keep production `robots.txt` open to all search crawlers (`/api/` disallowed) referencing `https://prakashnimbalkar.com/sitemap.xml`, keep `sitemap.xml` limited to genuine canonical indexable pages (`/` and `/privacy`, plus published articles) with static honest `lastModified` dates (never `new Date()`), and keep `/insights` `noindex` while empty.
3. **Structured Data (`JSON-LD`) & Keyword Database (`docs/SEO_KEYWORD_STRATEGY.md`)**: Maintain `#person` (`https://prakashnimbalkar.com/#person` with `/images/hero/prakash-hero-executive.webp`, verified `sameAs`, 12 approved `knowsAbout` areas, Bengaluru address, IICA certification accurately stated), `#website` (`src/app/layout.tsx`), and homepage `#profilepage` (`ProfilePage` + `WebPage` in `src/app/page.tsx`) matching visible website copy without fabricated reviews, claims, or excluded organisations. Maintain `docs/SEO_KEYWORD_STRATEGY.md` as an internal-only 180-keyword planning doc (never dumped into visible HTML or metadata).
4. **Content & Visual Rendering Parity**: Preserve complete server-rendered text, single `H1 -> H2 -> H3` heading structure, descriptive image `alt` text (`alt=""` reserved strictly for duplicated `aria-hidden="true"` marquee slides), verified social/Topmate URLs, and full SSR access independent of `SignatureIntro` completion.


