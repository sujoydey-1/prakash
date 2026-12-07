import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_TEXT_EXT = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".json", ".html", ".xml", ".txt", ".svg"]);

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const FORBIDDEN_PATTERNS = [
  { label: "Akar Infomedia", regex: /\bakar(?:\s+infomedia(?:\s+pvt\.?\s*ltd\.?)?)?\b/i },
  { label: "IICA", regex: /\biica\b/i },
  { label: "Indian Institute of Corporate Affairs", regex: /indian\s+institute\s+of\s+corporate\s+affairs/i },
  { label: "Certified Independent Director", regex: /certified\s+independent\s+director/i },
  { label: "Aurone Ventures", regex: /\baurone(?:\s+ventures)?\b/i },
  { label: "Aasabie", regex: /\baasabi[ea]?\b/i },
];

const OUTDATED_STAT_PATTERNS = [
  { label: "900+ startups", regex: /\b900\+/i },
  { label: "over 900 startups", regex: /over\s+900\s+startups/i },
  { label: "20+ years corporate", regex: /\b20\+\s+years\s+(?:of\s+)?corporate/i },
  { label: "two decades corporate", regex: /two\s+decades\s+(?:of\s+)?corporate/i },
];

test("Active src/ and public/ contain zero references or filenames matching excluded organisations", () => {
  const files = [...walkFiles(path.join(ROOT, "src")), ...walkFiles(path.join(ROOT, "public"))];
  const violations = [];

  for (const file of files) {
    const rel = path.relative(ROOT, file);
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.regex.test(rel)) {
        violations.push(`${rel}: forbidden filename match (${pat.label})`);
      }
    }
    if (!SCAN_TEXT_EXT.has(path.extname(file).toLowerCase())) continue;
    const content = fs.readFileSync(file, "utf8");
    for (const pat of [...FORBIDDEN_PATTERNS, ...OUTDATED_STAT_PATTERNS]) {
      if (pat.regex.test(content)) {
        violations.push(`${rel}: matched "${pat.label}"`);
      }
    }
  }

  assert.deepEqual(violations, [], `Found forbidden content or filenames:\n${violations.join("\n")}`);
});

test("Generated production HTML preserves approved stats, institutions, and excludes prohibited organisations", () => {
  const appBuildDir = path.join(ROOT, ".next/server/app");
  assert.ok(fs.existsSync(appBuildDir), "Run npm run build before running content audit");

  const htmlFiles = walkFiles(appBuildDir).filter((f) => f.endsWith(".html"));
  assert.ok(htmlFiles.length >= 1, "Expected built static HTML pages");

  const violations = [];
  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file);
    const html = fs.readFileSync(file, "utf8");
    for (const pat of [...FORBIDDEN_PATTERNS, ...OUTDATED_STAT_PATTERNS]) {
      if (pat.regex.test(html)) {
        violations.push(`${rel}: matched "${pat.label}"`);
      }
    }
  }
  assert.deepEqual(violations, [], `Built HTML contains prohibited content:\n${violations.join("\n")}`);

  const indexHtml = fs.readFileSync(path.join(appBuildDir, "index.html"), "utf8");
  for (const required of [
    "1,000+",
    "25+",
    "10+",
    "Mount Carmel College",
    "Ramaiah Institute of Management",
    "CMS Business School",
    "Alliance University",
    "MBA ESG",
    "University of Kashmir",
  ]) {
    assert.ok(indexHtml.includes(required), `Built index.html must include "${required}"`);
  }
});
