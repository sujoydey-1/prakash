import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("intro.config.ts enables permanent replay-on-refresh intro settings", () => {
  const cfg = fs.readFileSync(
    path.join(process.cwd(), "src/config/intro.config.ts"),
    "utf8"
  );
  assert.match(cfg, /export const INTRO_ENABLED\s*=\s*true;/);
  assert.match(cfg, /export const INTRO_REPLAY_ON_REFRESH\s*=\s*true;/);
});

test("SignatureIntro is mounted persistently in root layout and decoupled from HeroSection", () => {
  const layoutSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/layout.tsx"),
    "utf8"
  );
  const heroSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/hero/HeroSection.tsx"),
    "utf8"
  );
  const pageSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/page.tsx"),
    "utf8"
  );

  assert.match(
    layoutSrc,
    /from\s+"@\/components\/intro\/SignatureIntro"/,
    "RootLayout must import independent SignatureIntro"
  );
  assert.match(layoutSrc, /<SignatureIntro\s*\/>/, "RootLayout must mount <SignatureIntro />");
  assert.doesNotMatch(heroSrc, /SignatureIntro/, "HeroSection must stay decoupled");
  assert.doesNotMatch(pageSrc, /SignatureIntro/, "page.tsx must stay decoupled");
});
