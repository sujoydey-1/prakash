# Keyword Mapping & Intent Architecture — Prakash Nimbalkar

**Source Keyword Database:** [`docs/SEO_KEYWORD_STRATEGY.md`](./SEO_KEYWORD_STRATEGY.md) (`180` core keywords `#001–#180` across 12 categories + `7` supplementary advertising brand keywords `S1–S7`)  
**Policy:** Internal SEO governance reference only — do **not** dump keyword tables into visible HTML, alt attributes, or JSON-LD.

---

## 1. Search Intent Breakdown

| Intent Class | Keyword Scope | Primary Landing / Action Target |
| --- | --- | --- |
| **Navigational** | `#001–#015`, `#150`, `#162–#164`, `#177–#180`, `S1–S5` | `/` (`#home`, `#about`, `#journey`, `#impact`, `#person` JSON-LD) |
| **Transactional** | `#014`, `#030`, `#041`, `#171`, `#176` | Topmate CTA (`https://topmate.io/prakash_nimbalkar/`), `#contact` 6-option form |
| **Commercial** | `#016–#029`, `#031–#043`, `#046–#050`, `#054–#059`, `#061–#066`, `#073–#083`, `#087–#095`, `#097–#101`, `#106–#135`, `#151–#165` | `#expertise` (4 categories + expandable drawers), `#challenges`, `#impact` |
| **Informational** | `#044`, `#051–#053`, `#060`, `#067–#072`, `#084–#086`, `#096`, `#102–#105`, `#110`, `#118–#119`, `#132`, `#143`, `#166–#175` | `#challenges`, `#moments`, and future human-authored `/insights/[slug]` articles |
| **Professional / Governance** | `#009–#010`, `#136–#150` | `#home` IICA badge, `#about` bio, `#journey` IICA governance card, `#person` `hasCredential` |

---

## 2. Section-to-Keyword Alignment Summary

| Website Section | Mapped Categories in `SEO_KEYWORD_STRATEGY.md` | Anchored Signals Present in DOM / Schema |
| --- | --- | --- |
| **Hero (`#home`) & Metadata** | Cat 01 (`001–015`), Cat 02 (`019–028`), Cat 10 (`136–140`) | `Prakash Nimbalkar`, `Business Coach · Startup Mentor · Strategic Advisor`, `Building Businesses. Empowering Founders. Creating Impact.`, `Certified Independent Director · IICA`, `1,000+` / `25+` / `10+` |
| **Ecosystem Recognition (`#ecosystem`)** | Cat 12 (`169`, `173–175`, `177–180`) | `NASSCOM Startups`, `MeitY`, `Wadhwani Foundation`, `C-CAMP`, `PW Institute of Innovation`, `UnLtd India`, `AIC-IIIT Kottayam`, `Steinbeis`, `TiE Bangalore`, `iTNT Hub` |
| **About (`#about`)** | Cat 01, Cat 03, Cat 10, Cat 11 (`153–157`) | `25+ years corporate experience`, `1,000+ startups`, `Independent Directors Databank`, `Indian Institute of Corporate Affairs`, LinkedIn / YouTube / Instagram links |
| **Founder Challenges (`#challenges`)** | Cat 04, Cat 05, Cat 07 (`067`, `094–096`, `103`) | `Finding the right customers`, `Positioning products effectively`, `Scalable GTM strategy`, `Repeatable sales process`, `Sustainable revenue`, `Early traction into growth` |
| **Areas of Expertise (`#expertise`)** | Cat 03, Cat 04, Cat 05, Cat 06, Cat 09 (`046–135`) | `Startup Strategy`, `Go-To-Market, Marketing & Branding`, `Founder Advisory`, `SMEs & Growing Businesses`, `Competition Analysis`, `Customer Acquisition Strategy`, `Channel Development`, `Business Diversification Strategy` |
| **Leadership in Action (`#impact`)** | Cat 08 (`106–120`), Cat 11 (`161–163`), Cat 12 (`172`, `177`) | `Geberit India` (`India Market Entry`, `350+ dealers`), `Ador Fontech`, `Liftoff Program`, `PW Institute of Innovation` |
| **Professional Journey (`#journey`) & IICA** | Cat 10 (`136–150`), Cat 11 (`160–165`), Supplementary (`S1–S7`) | `Best Advertising` (Middle East; Bombay Dyeing, Allen Solly, Peter England), `Geberit`, `Ador Fontech`, `Wadhwani`, `NASSCOM`, `MeitY`, `Steinbeis`, `IICA` (`July 2026 – Present`) |
| **University Affiliations (`#university-affiliations`)** | Cat 12 (`166–170`) | `Mount Carmel College`, `Ramaiah Institute of Management`, `CMS Business School`, `Alliance University`, `MBA ESG`, `University of Kashmir` |
| **Moments (`#moments`)** | Cat 02 (`025`), Cat 12 (`171–176`) | `Founder Engagement & Mentoring`, `Entrepreneurship Education`, `Workshops & Masterclasses`, `Speaking & Knowledge Sharing`, `Industry & Ecosystem Engagement`, `Innovation & Entrepreneurial Development`, `Leadership & Keynote Dialogues`, `Strategic Advisory` |

---

## 3. Research Benchmarks (Non-Claimed Broad Terms)

Keywords `#016` (*Best startup mentor in India*), `#017` (*Best startup mentor in Bangalore*), `#022`, `#033`, and `#144–#147` are tracked strictly as long-term topical authority benchmarks in [`docs/SEO_KEYWORD_STRATEGY.md`](./SEO_KEYWORD_STRATEGY.md). Never add superlative assertions (`best`, `#1`) or unverified director titles to site HTML or schema.
