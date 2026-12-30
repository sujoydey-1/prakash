# Google Search Console Setup & Verification Guide — prakashnimbalkar.com

**Target Domain:** `https://prakashnimbalkar.com/`  
**DNS Provider:** Hostinger  
**Hosting Platform:** Vercel (`sujoydey-1/prakash`)

> [!IMPORTANT]
> Account ownership verification in Google Search Console, Hostinger DNS record creation, and Vercel domain primary-host toggles require authenticated user access and cannot be executed from the local repository.

---

## Step 1: Align Apex & WWW Redirects First (Vercel Dashboard)

Before requesting Google indexing, eliminate the `https://prakashnimbalkar.com/` -> `https://www.prakashnimbalkar.com/` `308` redirect conflict so Googlebot crawls the canonical non-`www` URL directly:

1. Open your Vercel project dashboard -> **Settings -> Domains**.
2. Locate both `prakashnimbalkar.com` and `www.prakashnimbalkar.com`.
3. Set **`prakashnimbalkar.com`** as the primary production domain serving HTTP `200`, and configure `www.prakashnimbalkar.com` to **308 Permanent Redirect** to `https://prakashnimbalkar.com/`.
4. Keep existing Hostinger DNS records untouched unless Vercel explicitly requests re-validation.

---

## Step 2: Add Domain Property in Google Search Console

1. Sign in at `https://search.google.com/search-console`.
2. Click **Add Property** -> choose **Domain** (left card — covers both `prakashnimbalkar.com` and `www`, plus HTTPS).
3. Enter `prakashnimbalkar.com` (without `https://`) and click **Continue**.
4. Copy the provided Google verification **TXT record** (`google-site-verification=...`).

---

## Step 3: Add TXT Verification Record in Hostinger DNS

1. Log in to Hostinger **hPanel -> Domains -> prakashnimbalkar.com -> DNS / Nameservers**.
2. Add a new DNS record:
   - **Type:** `TXT`
   - **Name / Host:** `@`
   - **TXT Value:** `<paste exact google-site-verification token from Step 2>`
   - **TTL:** Default (`14400` or `3600`)
3. Save the record and wait 5–15 minutes for DNS propagation (`dig TXT prakashnimbalkar.com`).
4. Return to Google Search Console and click **Verify**. *(Do not add any placeholder verification token to codebase before Google supplies it.)*

---

## Step 4: Sitemap Submission & Initial URL Inspection

1. Open **Indexing -> Sitemaps**.
2. Submit: `sitemap.xml` (full URL: `https://prakashnimbalkar.com/sitemap.xml`).
3. Confirm status shows **Success** with `2` discovered URLs (`/`, `/privacy`) initially, and verify plain-text & AI discovery routes respond `HTTP 200`:
   - `https://prakashnimbalkar.com/robots.txt`
   - `https://prakashnimbalkar.com/sitemap.txt`
   - `https://prakashnimbalkar.com/llms.txt`
4. Use the top **Inspect any URL** bar for:
   - `https://prakashnimbalkar.com/` -> run **Test Live URL** -> click **Request Indexing**.
   - `https://prakashnimbalkar.com/privacy` -> **Request Indexing**.

---

## Step 5: Reports & Weekly SEO Monitoring Checklist

Once verified and gathering Search Console data:

- [ ] **Page Indexing (`Indexing -> Pages`)**: Confirm `https://prakashnimbalkar.com/` is *Indexed*, `www` is properly consolidated via redirect, `/insights` stays intentionally excluded (`noindex`) until articles are approved, and zero accidental `noindex` tags affect `/`.
- [ ] **Enhancements / Structured Data**: Check Rich Results recognition for `@graph` (`Person`, `WebSite`, `ProfilePage`) and `/privacy` `BreadcrumbList`.
- [ ] **Search Performance (`Performance -> Search results`)**: Track queries (`Prakash Nimbalkar`, `Prakash Nimbalkar startup mentor`, `business coach`, `Independent Director`), impressions, clicks, average CTR, and page usability.
- [ ] **Experience (`Core Web Vitals` & `HTTPS`)**: Compare Search Console real-user CrUX field data (once sufficient traffic accrues) against lab benchmarks (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).
- [ ] **Security & Manual Actions**: Confirm zero manual actions and zero security warnings weekly.
