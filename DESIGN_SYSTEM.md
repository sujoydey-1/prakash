# Design System — Prakash Nimbalkar Official Website

This document defines the centralized, reusable visual and layout design system enforced across `prakashnimbalkar.com`. All sections and routes share one source of truth in [`src/app/globals.css`](src/app/globals.css) and [`src/components/layout/PageContainer.tsx`](src/components/layout/PageContainer.tsx).

---

## 1. CSS Design Tokens (`:root` in `src/app/globals.css`)

### Brand & Surface Palette
- `--bg-primary`: `#050505` (Obsidian canvas)
- `--bg-secondary`: `#0F0F10` (Graphite surface; `#0B0B0D` marquee band)
- `--bg-surface`: `#151517` (Elevated dark card / form input surface)
- `--bg-light`: `#F2EEE6` (Warm editorial ivory canvas; `#FAF8F4` card fill on light sections)
- `--text-primary`: `#F5F1E8` (Ivory text on dark surfaces)
- `--text-secondary`: `#BDB7AE` (Muted secondary text on dark surfaces)
- `--text-on-light`: `#111111` (Primary dark ink on `#F2EEE6` / `#FAF8F4`)
- `--border-subtle`: `#2A2A2E` (Hairline borders on dark surfaces)
- `--violet-primary`: `#8B5CF6` (Executive violet accent)
- `--violet-secondary`: `#A78BFA` (Soft violet highlight)
- `--chrome-accent`: `#D9D6CF` (Secondary light chrome text)

### Unified Layout & Spacing Tokens
- `--container-max-width`: `1920px` (Reasonable editorial cap for ultrawide monitors `2560px` / `3840px`)
- `--container-pad-x`: `clamp(0.9375rem, 3vw, 3.5rem)` (`15px` mobile floor scaling fluidly to `56px` on `1920px`, yielding ~94.0%–94.2% horizontal viewport utilization across `1280px–1920px` laptops and desktops)
- `--section-space-y`: `clamp(3.25rem, 4.4vw, 4.75rem)` (`52px`–`76px` balanced section vertical rhythm)
- `--section-space-compact-y`: `clamp(2.25rem, 3.1vw, 3.25rem)` (`36px`–`52px` compact marquee section rhythm)
- `--layout-gap-md`: `clamp(1.5rem, 3vw, 3.5rem)` (`24px`–`56px` shared multi-column layout gap)
- `--scroll-header-offset`: `84px` (Sticky header anchor offset protecting `#about`, `#expertise`, `#impact`, `#journey`, `#moments`, `#contact` headings)

---

## 2. Layout Primitives

### `.pn-container` & `<PageContainer />`
- Every page band (`Navbar`, `#home`, `#ecosystem`, `#about`, `#challenges`, `#expertise`, `#impact`, `#journey`, `#university-affiliations`, `#moments`, `#contact`, `Footer`, `/privacy`) wraps its content inside `.pn-container` (or `<PageContainer />` from [`src/components/layout/PageContainer.tsx`](src/components/layout/PageContainer.tsx)).
- Guarantees flush left and right content edges (`<= 1.5px` tolerance) across every section and eliminates mismatched container steps.
- Marquee carousels (`EcosystemSection`, `UniversityAffiliationsSection`) render section headers inside `.pn-container` and intentionally span full-bleed `w-full` viewport width for their infinite scroll tracks (`overflow-x: clip` prevents document overflow).

---

## 3. Fluid Typography System (`Cormorant Garamond` & `Inter`)

All website typography outside `#pn-signature-intro` inherits semantic `@layer components` utility classes using CSS `clamp()`:

| Class / Scope | Mobile (`320px`) | Tablet (`768px`) | Laptop (`1280px–1536px`) | Desktop (`1920px+`) |
|---|---:|---:|---:|---:|
| Hero `<h1>` (`HeroSection`) | `17.5px–24px` | `34px–45px` | `54.8px–62px` | `72.8px–78px` |
| `.pn-section-title` (`<h2>`) | `26px` | `30.9px` | `37.8px–41.2px` | `44px` |
| `.pn-subsection-title` (`<h3>`) | `22px` | `25.1px` | `29.2px–31px` | `31px` |
| `.pn-card-title` | `19px` | `21px` | `23.3px–24.4px` | `25px` |
| `.pn-person-name` | `24px` | `26px` | `29.3px–31px` | `32px` |
| `.pn-body` | `15px` | `15.9px` | `17.2px–17.5px` | `17.5px` |
| `.pn-body-sm` | `14.5px` | `15.2px` | `15.9px–16px` | `16px` |
| `.pn-eyebrow` | `10.5px` | `11px` | `11.5px–11.7px` | `12px` |
| `.pn-footer-text` | `13px` | `13.1px` | `13.7px–14px` | `14.5px` |

- **Strict Heading Hierarchy**: `Hero H1 > Section H2 > Card H3 > Body copy`.
- **Exception Preserved**: `#pn-signature-intro` (`src/components/intro/signature-intro.css`) remains completely isolated from page scale rules.
