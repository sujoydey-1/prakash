# Content & Asset Verification Checklist — Prakash Nimbalkar

> **End-of-Day Audit Status:**
> Source files (`src/`), public assets (`public/`), Open Graph preview (`public/images/og-prakash-nimbalkar.png`), JSON-LD structured data, sitemap/robots routes, and regression suites are aligned with client-approved requirements. Original raw source photographs, documents, and superseded logo backups reside safely outside `src/` and `public/` under `.gitignore`-excluded folders.

## 1. Client-Approved Metrics & Credentials
- [x] **Startups Mentored Count**: Unified to **`1,000+ Startups Mentored`** across Hero, Open Graph image, SEO metadata, and About narrative (while retaining scoped `600+ startups across 11 cohorts` specifically on `Liftoff Program` in `src/data/impact.ts`).
- [x] **Years of Experience**: Explicitly preserved as **`25+ Years of Corporate Experience`** and **`10+ Years in the Startup Ecosystem`**.
- [x] **Governance Credential (`IICA`)**: `Indian Institute of Corporate Affairs` — `Certified Independent Director · Databank Member` (`July 2026 – Present`) rendered separately below the 3-entry timeline using `public/logos/iica.webp`.
- [x] **Excluded Organisations Audit**: `Akar Infomedia`, `Aurone Ventures`, and `Aasabie` are absent across `src/`, `public/`, and generated `.next/server/app` HTML, guarded by `npm run test:content`.

## 2. Social Profiles & Contact Surface
- [x] **LinkedIn**: `https://www.linkedin.com/in/prakash-nimbalkar/` (rendered in `#about` and Footer `Connect`).
- [x] **YouTube**: `https://www.youtube.com/@startupintellect` (rendered in `#about` and Footer `Connect`).
- [x] **Instagram**: `https://www.instagram.com/nimbalprakash/` (rendered in `#about` and Footer `Connect`).
- [x] **Contact Section Discipline**: Left-side Enquiry Categories and LinkedIn buttons removed; 6 original `Area of Interest` select options preserved cleanly.

## 3. University & Institute Affiliations (`src/data/university-affiliations.ts`)
- [x] `Mount Carmel College` (`Bengaluru, Karnataka`)
- [x] `Ramaiah Institute of Management` (`Bengaluru, Karnataka`)
- [x] `CMS Business School` (`Bengaluru, Karnataka`)
- [x] `Alliance University` (`Bengaluru, Karnataka`)
- [x] `MBA ESG` (unconfirmed campus location omitted)
- [x] `University of Kashmir` (`Srinagar, Jammu and Kashmir`)

## 4. Infrastructure, Visuals & Production Activation Items
- [x] **Signature Opening Animation**: Permanently mounted in `src/app/layout.tsx` (`src/components/intro/SignatureIntro.tsx`), independent of Hero (`npm run test:intro` & `npm run test:intro:browser`).
- [x] **Editorial Hero**: Static two-column CSS grid using `public/images/prakash-hero-final.webp` (`3:4`) and `public/images/og-prakash-nimbalkar.png` (`npm run test:hero:browser`).
- [ ] **Contact Delivery & Analytics (Production Env)**: Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel before public launch, and test a live production inquiry.
- [ ] **Deferred Drafts**: `Investor's Dilemma` (`published: false` in `src/data/impact.ts`), Testimonials (`src/data/testimonials.ts`), and Insights (`src/data/articles.ts`) remain hidden until client content approval.
