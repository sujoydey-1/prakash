import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawn } from "node:child_process";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res);
      this.ws.addEventListener("error", rej);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.method === "Runtime.exceptionThrown") {
        this.consoleErrors.push(
          msg.params?.exceptionDetails?.text || "Runtime exception"
        );
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evalExpr(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

async function withChromePage(port, fn) {
  const userDataDir = `/tmp/hero-layout-qa-${port}-${Date.now()}`;
  const proc = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  try {
    let wsUrl = null;
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        const pages = await res.json();
        const page = pages.find((p) => p.type === "page");
        if (page?.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {
        // Wait for DevTools socket readiness
      }
      await sleep(150);
    }
    if (!wsUrl) throw new Error("Chrome DevTools WebSocket did not open");

    const cdp = new CDPClient(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await fn(cdp);
    cdp.close();
  } finally {
    proc.kill("SIGKILL");
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

async function inspectHeroGeometry(cdp) {
  return cdp.evalExpr(`(() => {
    const grid = document.querySelector('[data-testid="hero-two-col-grid"]');
    const copy = document.querySelector('#home [data-hero-copy]');
    const portrait = document.querySelector('#home [data-hero-portrait]');
    const h1 = document.querySelector('#home h1');
    const header = document.querySelector('header');
    const cred = document.querySelector('#credibility');
    const img = portrait ? portrait.querySelector('img') : null;
    const gridStyle = grid ? getComputedStyle(grid) : null;
    const gRect = grid ? grid.getBoundingClientRect() : null;
    const cRect = copy ? copy.getBoundingClientRect() : null;
    const pRect = portrait ? portrait.getBoundingClientRect() : null;
    const crRect = cred ? cred.getBoundingClientRect() : null;
    const hRect = header ? header.getBoundingClientRect() : null;
    return {
      innerWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      sameParent: Boolean(grid && copy && portrait && copy.parentElement === grid && portrait.parentElement === grid),
      display: gridStyle ? gridStyle.display : null,
      gridTemplateColumns: gridStyle ? gridStyle.gridTemplateColumns : null,
      copyRect: cRect ? { left: Math.round(cRect.left), right: Math.round(cRect.right), top: Math.round(cRect.top), bottom: Math.round(cRect.bottom), width: Math.round(cRect.width) } : null,
      portraitRect: pRect ? { left: Math.round(pRect.left), right: Math.round(pRect.right), top: Math.round(pRect.top), bottom: Math.round(pRect.bottom), width: Math.round(pRect.width) } : null,
      credRect: crRect ? { top: Math.round(crRect.top), bottom: Math.round(crRect.bottom) } : null,
      headerBottom: hRect ? Math.round(hRect.bottom) : 0,
      gridTop: gRect ? Math.round(gRect.top) : 0,
      h1Overflow: h1 && copy ? h1.scrollWidth > copy.clientWidth + 2 : false,
      imgLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
      navVisible: Boolean(header?.querySelector('nav[aria-label="Primary navigation"]') && getComputedStyle(header.querySelector('nav[aria-label="Primary navigation"]')).display !== 'none'),
      hamburgerHidden: Boolean(header?.querySelector('button[aria-controls="mobile-navigation-drawer"]') && getComputedStyle(header.querySelector('button[aria-controls="mobile-navigation-drawer"]')).display === 'none'),
      ctaHeight: Math.round((document.querySelector('#home a[href*="topmate"]')?.getBoundingClientRect().height) || 0),
    };
  })()`);
}

const TWO_COLUMN_VIEWPORTS = [
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "960x720-zoom150", width: 960, height: 720 },
  { name: "768x1024", width: 768, height: 1024 },
];

const MOBILE_VIEWPORTS = [
  { name: "390x844", width: 390, height: 844 },
  { name: "360x800", width: 360, height: 800 },
];

test("Desktop & tablet hero permanently keeps copy left and photograph right side-by-side inside one grid", async () => {
  await withChromePage(9255, async (cdp) => {
    for (const vp of TWO_COLUMN_VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: false,
      });
      await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
      await sleep(2650);

      const g = await inspectHeroGeometry(cdp);
      assert.equal(g.overflow, false, `${vp.name} horizontal overflow`);
      assert.equal(g.sameParent, true, `${vp.name} grid parent mismatch`);
      assert.equal(g.display, "grid", `${vp.name} must use CSS Grid`);
      assert.equal(g.h1Overflow, false, `${vp.name} h1 must not overflow copy column`);
      assert.equal(g.imgLoaded, true, `${vp.name} portrait must be loaded`);
      assert.equal(g.navVisible, true, `${vp.name} full nav must remain visible on >=768px`);
      assert.equal(g.hamburgerHidden, true, `${vp.name} hamburger must stay hidden on >=768px`);
      assert.ok(g.ctaHeight >= 42 && g.ctaHeight <= 52, `${vp.name} CTA height ${g.ctaHeight}px should stay compact (~46px)`);
      assert.ok(
        g.copyRect.right < g.portraitRect.left,
        `${vp.name}: copy (${g.copyRect.right}) must sit strictly left of portrait (${g.portraitRect.left})`
      );
      assert.ok(
        g.portraitRect.top < g.copyRect.bottom && g.copyRect.top < g.portraitRect.bottom,
        `${vp.name}: copy and portrait must occupy the same vertical row`
      );
      assert.ok(
        g.credRect.top >= Math.max(g.copyRect.bottom, g.portraitRect.bottom) - 1,
        `${vp.name}: credibility strip must appear below complete two-column hero`
      );
      assert.ok(
        g.gridTop >= g.headerBottom - 1,
        `${vp.name}: hero content (${g.gridTop}) must start cleanly below header (${g.headerBottom})`
      );
    }
    assert.deepEqual(cdp.consoleErrors, [], `Console errors: ${cdp.consoleErrors}`);
  });
});

test("Mobile hero stacks text first, photograph second, and statistics below across viewports and resizes", async () => {
  await withChromePage(9256, async (cdp) => {
    for (const vp of MOBILE_VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
      await sleep(2650);

      const g = await inspectHeroGeometry(cdp);
      assert.equal(g.overflow, false, `${vp.name} mobile horizontal overflow`);
      assert.equal(g.sameParent, true);
      assert.equal(g.imgLoaded, true);
      assert.ok(
        g.portraitRect.top >= g.copyRect.bottom - 1,
        `${vp.name}: portrait (${g.portraitRect.top}) must stack cleanly below text (${g.copyRect.bottom})`
      );
      assert.ok(
        g.credRect.top >= g.portraitRect.bottom - 1,
        `${vp.name}: statistics (${g.credRect.top}) must stack cleanly below portrait (${g.portraitRect.bottom})`
      );
    }

    // Verify dynamic resize transition: mobile -> desktop -> hard reload
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await sleep(300);
    await cdp.send("Page.reload", { ignoreCache: true });
    await sleep(2650);

    const desktopAfterResize = await inspectHeroGeometry(cdp);
    assert.ok(
      desktopAfterResize.copyRect.right < desktopAfterResize.portraitRect.left,
      "After resize and hard reload back to desktop, portrait must be on the right"
    );
    assert.equal(desktopAfterResize.overflow, false);
    assert.deepEqual(cdp.consoleErrors, [], `Console errors: ${cdp.consoleErrors}`);
  });
});
