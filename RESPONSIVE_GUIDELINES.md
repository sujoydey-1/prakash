# Responsive Engineering Guidelines — Prakash Nimbalkar Official Website

These guidelines govern all layout, CSS, media, and responsive edits on `prakashnimbalkar.com`.

---

## 1. Core Architectural Rules
1. **Single Container Source**: Never introduce custom `max-w-*` wrappers on section bands or navigation bars. Use `.pn-container` (or `<PageContainer />`) directly so Header, Hero, Credibility, Sections, and Footer stay aligned on exact left/right rails.
2. **Fluid Padding & Scaling over Fixed Pixel Locks**:
   - Use `clamp()` for container padding (`--container-pad-x`), section vertical padding (`--section-space-y`), multi-column grid gaps, and headline scales.
   - Avoid fixed `max-w-[px]` caps on inner grid images/descriptions that starve wider `1440px–1920px` tracks unless enforcing an intentional editorial reading measure (`max-w-[min(100%,48rem)]` / `max-w-[min(100%,52rem)]`).
3. **Device-Agnostic Breakpoints**:
   - Never branch logic based on device names, user-agent strings, or `window.devicePixelRatio` / CSS `zoom`.
   - Use CSS viewport breakpoints (`min-[360px]`, `min-[560px]`, `md:` `768px`, `lg:` `1024px`, `xl:` `1280px`) and viewport-height bounds (`100svh` in Hero) so `125%` / `150%` Windows scaling and high-DPI Retina laptops adapt naturally.
4. **Overflow & Grid Safety**:
   - Every Grid and Flex child (`min-w-0`) must allow text wrapping inside `minmax(0, ...)` tracks.
   - Use `overflow-x: clip` (rather than `hidden`) on `html` / `body` and full-bleed marquee sections so `sticky` positioning and `scrollIntoView` continue functioning smoothly.

---

## 2. Section-Specific Layout Standards
- **Navigation (`Navbar.tsx`)**: Full link bar at `md:` (`768px+`) aligned inside `.pn-container`; accessible `< 768px` mobile drawer with body scroll lock, Escape handling, outside-click dismissal, and `>= 44×44px` touch target.
- **Hero (`HeroSection.tsx`)**:
  - Permanent two-column `[data-testid="hero-two-col-grid"]` with editorial copy left and static `/images/hero/prakash-hero-executive.webp` (`4:5`) portrait right across all widths `320px–3840px`.
  - `60:40` mobile (`< 560px`), `55:45` tablet (`560px–1023px`), `58:42` laptop & desktop (`1024px+`), height-guarded (`calc((100svh - 216px) * 0.8)`) so the full Hero + `#credibility` row remain visible above the fold even on `1280×720` and `1366×768` screens.
  - All 3 display headline lines remain on single lines on `>= 1024px` without wrapping.
- **About (`AboutSection.tsx`)**: Adaptive portrait track (`minmax(0, clamp(230px, 31vw, 440px))` beside `minmax(0, 1fr)`) so portrait height harmonizes with biography height without leaving dead vertical space below the caption.
- **Founder Challenges (`ChallengesSection.tsx`)**: `#F2EEE6` light canvas, uniform `min-[360px]:grid-cols-2 min-[360px]:auto-rows-fr` grid with preserved enlarged challenge box headings.
- **Expertise (`ExpertiseSection.tsx`)**: Balanced `2 × 2` desktop/tablet card grid (`RowExpansionDrawer` below each row so siblings never stretch vertically).
- **Selected Impact (`ImpactSection.tsx`)**: Alternating desktop rows (`md:grid-cols-12`) with centered logo-only `Geberit India` & `Ador Fontech` brand cards, single combined `Liftoff Program` card, `Ador Fontech` numberless metric boxes, and equal-width bottom consultation CTAs.
- **Professional Journey (`JourneySection.tsx`)**: 3 equal-height editorial cards (`lg:grid-cols-[repeat(3,minmax(0,1fr))]`), logo-only organisation tiles (`max-h-[40px]`), plus separate IICA governance card below.
- **Moments (`MomentsSection.tsx`)**: Filterless 2 featured (`16:10`) + 6 gallery (`4:3`) grid with face-safe `object-position` and keyboard-accessible lightbox.
- **Contact & Footer (`ContactSection.tsx`, `Footer.tsx`)**: `58:42` desktop split inside `.pn-container`, `#F2EEE6` ivory panel opposite integrated enquiry form, 3-column desktop Footer aligned cleanly with Hero and Navbar rails.

---

## 3. Protected Constraints & Verification Commands
Before any deployment, preserve animations (`SignatureIntro`, Hero choreography timings, `prefers-reduced-motion`) and pass all checks against a fresh production build (`npm run build && npm run start -- --port 3000`):
1. `npm run typecheck && npm run lint && npm run build`
2. `npm run test:intro && npm run test:content && npm run test:seo`
3. `npm run test:responsive` (24 viewports + zoom levels `320px–3840px` + anchor scroll header clearance)
4. `npm run test:hero:browser` (31 viewports across desktop, laptop, tablet, mobile, interactive Expertise/Lightbox/Privacy checks)
5. `TEST_BASE_URL=http://127.0.0.1:3000 npm run test:intro:browser`
6. `TEST_BASE_URL=http://127.0.0.1:3000 npm run test:contact`
