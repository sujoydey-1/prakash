# Content & Asset Verification Checklist — Prakash Nimbalkar

> **Audit Status (December 6 Client Update):**
> All source files (`src/`), public assets (`public/`), Open Graph preview (`public/images/og-prakash-nimbalkar.png`), JSON-LD metadata, and career timeline have been audited and brought into full compliance with official client corrections. Private source photographs and original project archives remain backed up outside `src/` and `public/`.

## 1. Client-Approved Metrics & Credentials
- [x] **Startups Mentored Count**: Unified to **`1,000+ Startups Mentored`** across Hero, Open Graph image, SEO metadata, About narrative, Footer, and Ecosystem Journey (while retaining scoped `600+ startups across 11 cohorts` specifically on `Liftoff Program` in `src/data/impact.ts`).
- [x] **Years of Experience**: Explicitly preserved as **`25+ Years of Corporate Experience`** and **`10+ Years in the Startup Ecosystem`**.
- [x] **Excluded Organisations Audit**: Client-requested organisation removals and associated credential/logo/OG assets are completely absent from `src/` and `public/`. Automated guard enforced via `npm run test:content`.
- [ ] **Geberit India Dealers**: Confirm `350+ dealers across India` and `Geberit Alpha` launch copy sign-off if further updates are requested.
- [ ] **Ador Fontech Channel Sales**: Confirm `20% (2013)` -> `45% (2015)` and `500+` participants remain approved as drafted.

## 2. University & Institute Affiliations (`src/data/university-affiliations.ts`)
- [x] `Mount Carmel College` (`Bengaluru, Karnataka`)
- [x] `Ramaiah Institute of Management` (`Bengaluru, Karnataka`)
- [x] `CMS Business School` (`Bengaluru, Karnataka`)
- [x] `Alliance University` (`Bengaluru, Karnataka`)
- [x] `MBA ESG` (campus location omitted unless client supplies verified campus)
- [x] `University of Kashmir` (`Srinagar, Jammu and Kashmir`)

## 3. Approved Corporate, Ecosystem & Institutional Organisations (`src/data/logos.ts`)
- `Best Advertising`, `Geberit India`, `Ador Fontech`
- `PW Institute of Innovation`, `Physics Wallah`, `AIC-IIIT Kottayam`
- `Wadhwani Foundation`, `NASSCOM`, `MeitY`, `C-CAMP`, `UnLtd India`, `Steinbeis Global Technology Accelerator`, `TiE Bangalore`, `iTNT Hub`

## 4. Infrastructure, Visuals & Deferred Sections
- [x] **Signature Opening Animation**: Permanently mounted in `src/app/layout.tsx` (`src/components/intro/SignatureIntro.tsx`), independent of Hero, with `INTRO_ENABLED = true` and `INTRO_REPLAY_ON_REFRESH = true` (`npm run test:intro` & `npm run test:intro:browser`).
- [x] **Editorial Hero**: Static asymmetrical executive layout with `public/images/prakash-advisor-upgrade.webp` and `public/images/og-prakash-nimbalkar.png` aligned to `1,000+` / `25+` / `10+`.
- [ ] **Investor's Dilemma Draft**: Remains unpublished (`published: false` in `src/data/impact.ts`) pending client approval.
- [ ] **Testimonials & Insights**: Remain hidden (`[]` in `src/data/testimonials.ts` and `src/data/articles.ts`) until approved submissions are supplied.
- [ ] **Contact Delivery & Analytics**: Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` in production environment settings.
