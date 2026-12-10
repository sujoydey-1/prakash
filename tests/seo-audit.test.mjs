import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APP_BUILD_DIR = path.join(ROOT, ".next/server/app");

test("Built homepage HTML enforces technical SEO metadata, canonical URL, and heading hierarchy", () => {
  const indexPath = path.join(APP_BUILD_DIR, "index.html");
  assert.ok(fs.existsSync(indexPath), "Run npm run build before running SEO audit");
  const html = fs.readFileSync(indexPath, "utf8");

  assert.match(
    html,
    /<title>Prakash Nimbalkar \| Business Coach &amp; Startup Mentor<\/title>/,
    "Homepage title must match approved SEO title"
  );
  assert.match(
    html,
    /<meta name="description" content="Prakash Nimbalkar, business coach, startup mentor, strategic advisor and Certified Independent Director, with 25\+ years of corporate experience\."/,
    "Homepage meta description must match concise approved summary"
  );
  assert.equal(
    /<meta name="keywords"/i.test(html),
    false,
    "Do not emit legacy meta keywords tag for Google SEO"
  );
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/prakashnimbalkar\.com\/?"/,
    "Homepage canonical link must point to https://prakashnimbalkar.com"
  );
  assert.match(html, /property="og:locale" content="en_IN"/);
  assert.match(
    html,
    /property="og:title" content="Prakash Nimbalkar \| Business Coach &amp; Startup Mentor"/
  );
  assert.match(
    html,
    /property="og:description" content="Helping founders build revenue, strengthen growth strategies and scale sustainably\."/
  );
  assert.match(
    html,
    /property="og:image" content="https:\/\/prakashnimbalkar\.com\/images\/og-prakash-nimbalkar\.png"/
  );
  assert.match(html, /name="twitter:card" content="summary_large_image"/);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  assert.equal(h1Count, 1, "Homepage must expose exactly one H1 heading in SSR HTML");
  assert.ok(html.includes("Building Businesses."), "Hero H1 copy must be server-rendered");
  assert.ok(html.includes("Prakash Nimbalkar"), "Authoritative brand name must be server-rendered");

  const insightsPath = path.join(APP_BUILD_DIR, "insights.html");
  if (fs.existsSync(insightsPath)) {
    const insightsHtml = fs.readFileSync(insightsPath, "utf8");
    if (insightsHtml.includes("Editorial Publications Coming Soon")) {
      assert.match(
        insightsHtml,
        /<meta name="robots" content="noindex, follow"/,
        "Empty Insights placeholder page must stay noindex until real articles exist"
      );
    }
  }
});

test("Built homepage JSON-LD implements valid Person, WebSite, and ProfilePage entities", () => {
  const html = fs.readFileSync(path.join(APP_BUILD_DIR, "index.html"), "utf8");
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(matches.length >= 2, "Expected global @graph schema and homepage ProfilePage schema");

  const parsedBlocks = matches.map((m) => JSON.parse(m[1]));
  const nodes = parsedBlocks.flatMap((block) => (Array.isArray(block["@graph"]) ? block["@graph"] : [block]));

  const person = nodes.find((n) => n["@id"] === "https://prakashnimbalkar.com/#person");
  assert.ok(person, "Person schema node missing");
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Prakash Nimbalkar");
  assert.equal(person.image?.url, "https://prakashnimbalkar.com/images/hero/prakash-hero-executive.webp");
  assert.deepEqual(person.knowsAbout, [
    "Startup Strategy",
    "Founder Advisory",
    "Business Coaching",
    "Go-To-Market Strategy",
    "Customer Acquisition Strategy",
    "Marketing Strategy",
    "Brand Development",
    "Channel Development",
    "Sales Strategy",
    "Business Diversification",
    "Entrepreneurship Education",
    "Corporate Leadership",
  ]);
  assert.deepEqual(person.sameAs, [
    "https://www.linkedin.com/in/prakash-nimbalkar/",
    "https://topmate.io/prakash_nimbalkar/",
    "https://www.youtube.com/@startupintellect",
    "https://www.instagram.com/nimbalprakash/",
  ]);

  const website = nodes.find((n) => n["@id"] === "https://prakashnimbalkar.com/#website");
  assert.ok(website, "WebSite schema node missing");
  assert.equal(website["@type"], "WebSite");
  assert.equal(website.publisher?.["@id"], "https://prakashnimbalkar.com/#person");

  const profilePage = nodes.find((n) => n["@id"] === "https://prakashnimbalkar.com/#profilepage");
  assert.ok(profilePage, "ProfilePage schema node missing on homepage");
  assert.deepEqual(profilePage["@type"], ["ProfilePage", "WebPage"]);
  assert.equal(profilePage.mainEntity?.["@id"], "https://prakashnimbalkar.com/#person");

  const privacyPath = path.join(APP_BUILD_DIR, "privacy.html");
  assert.ok(fs.existsSync(privacyPath), "Built privacy.html missing");
  const privacyHtml = fs.readFileSync(privacyPath, "utf8");
  const privacySchemas = [...privacyHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1])
  );
  const privacyNodes = privacySchemas.flatMap((block) => (Array.isArray(block["@graph"]) ? block["@graph"] : [block]));
  const privacyCrumb = privacyNodes.find((n) => n["@type"] === "BreadcrumbList");
  assert.ok(privacyCrumb, "Privacy page must emit BreadcrumbList structured data");
  assert.equal(privacyCrumb.itemListElement?.length, 2);
});

test("Production robots.ts and sitemap.ts emit clean crawl rules without dynamic lastmod spoofing", () => {
  const robotsSrc = fs.readFileSync(path.join(ROOT, "src/app/robots.ts"), "utf8");
  const sitemapSrc = fs.readFileSync(path.join(ROOT, "src/app/sitemap.ts"), "utf8");

  assert.match(robotsSrc, /sitemap:\s*`\$\{baseUrl\}\/sitemap\.xml`/);
  assert.match(robotsSrc, /VERCEL_ENV === "preview"/);
  assert.equal(/\bnew Date\(\)/.test(sitemapSrc), false, "sitemap.ts must not fabricate dynamic new Date() timestamps");
});
