# AEO, GEO & Off-Page Search Recommendations — Prakash Nimbalkar

> [!IMPORTANT]
> The permanent website design freeze remains active. The recommendations below do **not** alter the approved visual design, animations, or homepage copy; any future visible FAQ or article additions require explicit client review before publication.

---

## 1. Vercel Primary Domain Consolidation (High Priority External Fix)

- **Observed Live Behavior (`2026-12-30`)**:
  - `https://prakashnimbalkar.com/` responds with `HTTP/2 308` -> `location: https://www.prakashnimbalkar.com/`
  - `https://www.prakashnimbalkar.com/` serves `HTTP/2 200`
- **Action Required in Vercel Dashboard (Settings -> Domains)**:
  1. Set `prakashnimbalkar.com` as the primary production domain serving `HTTP 200`.
  2. Configure `www.prakashnimbalkar.com` to issue `308 Permanent Redirect` -> `https://prakashnimbalkar.com/`.
  3. Re-submit `https://prakashnimbalkar.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools once the apex canonical serves `HTTP 200` directly.

---

## 2. Optional Visible AEO FAQ Draft (For Future Client Approval)

Do not add hidden FAQ DOM text or `FAQPage` JSON-LD without matching visible content. If approved in a future content iteration, concise Q&A items grounded strictly in verified career facts could cover:

1. **Who is Prakash Nimbalkar?**  
   Prakash Nimbalkar is a Business Coach, Startup Mentor, Strategic Advisor, and Certified Independent Director (Indian Institute of Corporate Affairs · Databank Member), based in Bengaluru, India, with 25+ years of corporate leadership experience and 10+ years mentoring 1,000+ startups.
2. **What startup and SME advisory areas does Prakash Nimbalkar focus on?**  
   Startup Strategy, Go-To-Market, Marketing & Branding, Founder Advisory, and SMEs & Growing Businesses — covering customer discovery, pricing, repeatable sales systems, channel development, and business diversification.
3. **Which ecosystem organisations and academic institutions is he associated with?**  
   Ecosystem engagement spans Wadhwani Foundation (600+ startups across 11 cohorts), NASSCOM, MeitY, C-CAMP, PW Institute of Innovation, UnLtd India, AIC-IIIT Kottayam, Steinbeis, TiE Bangalore, and iTNT Hub, alongside guest sessions across 6 academic institutions (Mount Carmel College, Ramaiah Institute of Management, CMS Business School, Alliance University, MBA ESG, and University of Kashmir).
4. **How can founders or corporate teams schedule a consultation?**  
   Bookings are available directly via Topmate (`https://topmate.io/prakash_nimbalkar/`), the website inquiry form (`/#contact`), or `prakashnimbal@gmail.com`.

---

## 3. Search Engine & AI Discovery Verification Checklist

- [ ] **Vercel Apex Primary Host**: Flip primary domain from `www.prakashnimbalkar.com` to `prakashnimbalkar.com`.
- [ ] **Google Search Console**: Verify Domain property (`prakashnimbalkar.com`) via Hostinger DNS `TXT` record; submit `https://prakashnimbalkar.com/sitemap.xml`.
- [ ] **Bing Webmaster Tools & IndexNow**: Import from Google Search Console or verify DNS; submit `https://prakashnimbalkar.com/sitemap.xml` and `https://prakashnimbalkar.com/sitemap.txt`.
- [ ] **Owned Profile Canonical Backlinks**: Add `https://prakashnimbalkar.com/` consistently on LinkedIn, Topmate, YouTube (`@startupintellect`), and Instagram (`@nimbalprakash`).
