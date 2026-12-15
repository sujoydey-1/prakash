# Approved Design Baseline — Prakash Nimbalkar Official Website

**Domain:** `https://prakashnimbalkar.com`  
**Status:** Design Freeze Active (Authoritative Visual & Architectural Reference)

---

## 1. Colour Palette (`src/app/globals.css`)
- **Obsidian Primary:** `#050505`
- **Graphite Secondary:** `#0F0F10` (`#0B0B0D` marquee band)
- **Card / Form Surface:** `#151517`
- **Ivory Primary Text:** `#F5F1E8` (`#F2EEE6` light section canvas)
- **Muted Secondary Text:** `#BDB7AE` (`#D9D6CF` chrome accent)
- **Dark Typography on Light:** `#111111`
- **Subtle Borders:** `#2A2A2E`
- **Violet Accents:** `#8B5CF6` / `#A78BFA` (`#5B21B6` on light ivory backgrounds)

---

## 2. Locked Typography System (`src/app/globals.css`)
- **Fonts:** `Cormorant Garamond` (`--font-serif`, `.font-editorial`) & `Inter` (`--font-sans`), loaded via `next/font/google` in `src/app/layout.tsx`.
- **Measured Desktop Reference (`1440×900`):**
  - `.pn-hero-title`: `clamp(30px, 3.6vw, 54px)` (`51.8px` rendered)
  - `.pn-section-title`: `clamp(26px, 2.7vw, 40px)` (`38.9px` rendered)
  - `.pn-subsection-title`: `clamp(22px, 1.85vw, 28px)` (`26.6px` rendered)
  - `.pn-card-title`: `clamp(19px, 1.55vw, 24px)` (`22.3px` rendered; Journey cards `24–26px`)
  - `.pn-person-name`: `clamp(24px, 2vw, 31px)` (`28.8px` rendered)
  - `.pn-body`: `clamp(15px, 1.1vw, 16.5px)` (`15.8px`, line-height `1.62`)
  - `.pn-body-sm`: `0.9375rem` (`15px`, line-height `1.6`)
  - `.pn-nav-link`: `0.8125rem` (`13px`)
  - `.pn-eyebrow`: `0.6875rem` (`11px`)
  - `.pn-btn-label`: `0.75rem` (`12px`)
  - `.pn-form-label`: `0.8125rem` (`12.5px` / `13px`) & `.pn-form-input`: `0.9375rem` (`15px`)
  - `.pn-footer-text`: `0.84375rem` (`13.5px`)
- *Exclusion:* `#pn-signature-intro` background marquee text (`clamp(2.2rem, 5.4vw, 4.75rem)`) and transitional `WELCOME` text remain intentionally oversized.

---

## 3. Container, Breakpoints & Responsive Grid Architecture
- **Container (`.pn-container` / `<PageContainer />`):** Unified across all sections, `Navbar`, and `Footer`: `max-width: var(--container-max-width)` (`1920px`), `padding-inline: var(--container-pad-x)` (`clamp(0.9375rem, 3vw, 3.5rem)` — `15px` small mobile scaling fluidly to `56px` at `1920px`, delivering `94.0%–94.2%` width utilization across `1280px–1920px` laptops & desktops while capping ultrawide displays `2560px–3840px` cleanly at `1920px`).
- **Sticky Header:** `~66px` tall desktop (`md:` `768px+` shows full horizontal nav links + `Work With Me` CTA; `< 768px` uses compact mobile trigger drawer).
- **Breakpoints Verified Across Operating Systems (`macOS` / `Windows` / `Tablet` / `Mobile`):**
  - `>= 1024px` (`lg:`): Desktop / laptop (`3840×2160`, `2560×1440`, `1920×1080`, `1600×900`, `1536×864`, `1440×900`, `1366×1024`, `1366×768`, `1280×800`, `1280×720`, `1194×834`, `1180×820`, `1152×720`, `1024×1366`, `1024×768`, `1024×600`). Uses CSS viewport width — never physical DPI or `zoom` hacks.
  - `768px–1023px` (`md:`): Tablet (`768×1024`, `820×1180`, `834×1194`, `960×720` scaled). Keeps Hero 2-col, About 2-col, Challenges 2×3, Expertise 2×2, Impact alternating rows, Journey 2+1 balanced grid, Contact 2-col, Footer 3-col.
  - `560px–767px`: Compact Tablet (`600×960`, `960×600`). Keeps Hero 2-col (full copy left + `235px` portrait right), About 2-col, Challenges 2×3, Moments 2-col, Footer 2-col Navigation + Connect, compact mobile drawer trigger (`>= 44×44px` with scroll lock, Escape, outside-click & `100dvh` overflow scroll).
  - `< 560px`: Mobile (`320×568` through `480×900`). Hero keeps two-column Intro (left) + cropped portrait (`<= 168px`, right) with secondary paragraph & CTA spanning cleanly below; Credibility strip renders 3 compact columns (`360px+`); Founder Challenges renders 2×3 (`360px+`, single column `< 360px`); interactive controls maintain `>= 44px` touch height; zero horizontal overflow (`scrollWidth <= innerWidth`).

---

## 4. Section Layout & Component Locks
1. **`SignatureIntro` (`src/components/intro/SignatureIntro.tsx`, `src/config/intro.config.ts`)**: Persistent root mount (`INTRO_ENABLED = true`, `INTRO_REPLAY_ON_REFRESH = true`), ivory background, `STRATEGY · EXECUTION · GROWTH` marquee, `00% -> 100%` capsule expansion, `WELCOME` reveal, `Skip Intro` / `Escape`, `prefers-reduced-motion`.
2. **Hero (`#home`)**: Static post-entrance `[data-testid="hero-two-col-grid"]` (`60:40` mobile -> `55:45` tablet -> `58:42` laptop `lg:` -> `55:45` desktop `xl:`) over `#080809` ambient dark canvas with subtle curved violet arc & 9 flowing SVG silk-wave curves (`sm+`), introductory copy left (`"STRATEGY · LEADERSHIP · GROWTH"`, `20–22px`/`26px`/`28px`/`32px` serif name, `12px`/`13px`/`14px`/`15px` designation, `17.5–24px` mobile / `40–45px` tablet / `52–58px` laptop / `62–70px` desktop 3-line masked serif H1 `"Building Businesses. / Empowering Founders. / Creating Impact."`, `max-w-[580px]` `15–18px` description accented by thin `#8B5CF6` left vertical line, official `/logos/iica.webp` emblem (`30px` mobile / `36–38px` desktop height) + `12px` gap + `Independent Director` (`16px` mobile / `18–19px` desktop `#F5F1E8`), `13–14px` CTA labels), framed executive office portrait `/images/hero/prakash-hero-executive.webp` (`768×960`, `4:5`, `136–160px` mobile, `248–325px` tablet, `395px` laptop, `460–495px` desktop) with softly rounded `12px` corners, thin illuminated `#A78BFA/25` top/right rim highlights, ambient reflection beneath & restrained `#25163D`/`#8B5CF6` spotlight aligned right, single coordinated post-intro choreography (`0.00s` -> `~1.98s` completely preserved), desktop-only damped `<= 6px` pointer parallax on background lighting (portrait & text stationary), passive background-light scroll parallax, pointer-only magnetic CTA + underline sweep, and `#credibility` strip (`26–28px`/`34px`/`40px`/`44px`) with top violet highlight directly below.
3. **Ecosystem (`#ecosystem`) & University Affiliations (`#university-affiliations`)**: Full-width single-line RTL `CinematicLogoMarquee`, auto-start, CSS `@media (hover: hover) and (pointer: fine)` hover-to-pause & resume-on-leave, zero visible playback buttons (`sr-only` focus button only), 6 institutions preserved without unconfirmed MBA ESG campus location.
4. **About (`#about`)**: Left portrait (`/images/about/prakash-about-library.webp`, `4:5`, `375px` desktop height) beside biography, `CONNECT & EXPLORE` single-row social buttons (LinkedIn, YouTube, Instagram — `42px` height), signature, and `#journey` CTA (`44px` height).
5. **Founder Challenges (`#challenges`)**: `#F2EEE6` warm beige canvas matching `#about` with `#111111` / `#27272A` dark typography and `#5B21B6` / `#8B5CF6` violet accents, vertically balanced left heading beside uniform `#FAF8F4` `2 × 3` grid (`min-[360px]:grid-cols-2 min-[360px]:auto-rows-fr`, `#111111/14` visible borders) with 1.5x enlarged box titles (`21.5–30px`) in logical growth sequence `01–06`.
6. **Areas of Expertise (`#expertise`)**: Balanced `2 × 2` desktop grid (`01 Startup Strategy`, `02 Go-To-Market, Marketing & Branding`, `03 Founder Advisory`, `04 SMEs & Growing Businesses`), collapsed initially, single-expansion `RowExpansionDrawer` beneath Row 1 / Row 2 (`md+`) or selected card (`< 768px`), mapping merged Category `02` -> Contact `"Go-To-Market Strategy"`.
7. **Leadership in Action (`#impact`)**: 4 alternating rows (`Geberit India` supporting Geberit's launch in India + `350+` dealers + `India Market Entry` / `Launch & Business Development Support`, zero `Geberit Alpha` references; `Ador Fontech`; `Liftoff Program` `/images/impact/founder-engagement-session.webp` with combined single achievement card `600+` / `Startups Mentored` / `Across 11 Cohorts at Wadhwani Foundation`; `PW Institute of Innovation` `/images/impact/keynote-leadership-session.webp`), with clean logo-only centered `1.5×` Geberit/Ador visual cards (no internal labels/dividers), plus compact bottom CTA bar (`Book via Topmate` & `Connect With Me`, both `184×42px` desktop / `44px` mobile height).
8. **Professional Journey (`#journey`)**: Compact 3-card row on `lg+` (`0` timeline spine, `0` visible year badges, `0` chapters, `0` milestone buttons), logo-only tiles (`148×54–58px`, max logo height `38px`): Card 1 (`Best Advertising` Middle East experience + `Bombay Dyeing`, `Allen Solly`, `Peter England` logos in single horizontal desktop row), Card 2 (`Geberit`, `Ador Fontech`, `iSteel Forever` in single horizontal desktop row), Card 3 (`Wadhwani Foundation`, `NASSCOM`, `MeitY`, `Steinbeis`), plus separate **IICA** (`Certified Independent Director · Databank Member`, `July 2026 – Present`) card below.
9. **Moments (`#moments`)**: Filterless editorial photography showcase (`"Leadership Beyond the Boardroom."`), Row 1 featuring 2 large `16:10` cards (`Founder Engagement & Mentoring` & `Entrepreneurship Education`) followed by 2 balanced `3`-column desktop rows (`6` `4:3` cards, `min-[520px]:grid-cols-2` tablet, stacked featured on mobile), zero filter buttons, zero card category labels, clean typography directly beneath thumbnails, and accessible Escape/keyboard lightbox.
10. **Contact (`#contact`)**: Editorial split-screen (`scroll-mt-[84px]`, stacked form-first on `< 768px`, `57%` / `43%` split on `md:`+): left `WORK WITH ME`, `"Ready to Build Your Next Stage of Growth?"`, unboxed integrated 5-field + 6-option direct enquiry form (`46px` `#151517` fields, capsule `Send Message` `174×44px`); right contrasting `#F2EEE6` ivory consultation panel (`LET'S TALK GROWTH`, `"Great Businesses Begin With the Right Conversations."`, `"Let's turn your ambition into action."`, `"Experience meets execution."`, compact credibility rows, obsidian capsule `Book a Strategy Call` `212×44px`, `prakashnimbal@gmail.com`), zero Enquiry Categories and zero social buttons.
11. **Footer**: 3-column desktop grid (wordmark/bio `5 cols`, Navigation `3 cols`, Connect `4 cols`: Topmate, LinkedIn Profile, YouTube Channel, Instagram, email), zero boxed `PN` monogram.

---

## 5. Active Photographs & Logos (`public/`)
- **`public/images/`**: Active web assets organized cleanly (`hero/prakash-hero-executive.webp` `768×960`, `about/prakash-about-library.webp`, `impact/founder-engagement-session.webp`, `impact/keynote-leadership-session.webp`, 8 curated `gallery/*.webp`, and `og-prakash-nimbalkar.png` `1200×630`). Raw originals and unused size derivatives remain safely outside `public/` in `.gitignore`d storage.
- **`public/logos/`** (24 active assets): Official brand logos for Bombay Dyeing, Allen Solly, Peter England, Geberit India, Ador Fontech, iSteel Forever, Wadhwani Foundation, NASSCOM, MeitY, Steinbeis, C-CAMP, Physics Wallah, PW Institute of Innovation, AIC-IIIT Kottayam, TiE Bangalore, iTNT Hub, UnLtd India, Mount Carmel College, Ramaiah Institute of Management, CMS Business School, Alliance University, MBA ESG, University of Kashmir, and IICA. *(Best Advertising official Middle East logo remains unconfirmed/pending client supply).*
- **Permanently Excluded from Public Website:** `Akar Infomedia`, `Aurone Ventures`, `Aasabie`.
