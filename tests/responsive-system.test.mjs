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
    this.failedRequests = [];
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res);
      this.ws.addEventListener("error", rej);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.method === "Runtime.exceptionThrown") {
        this.consoleErrors.push(msg.params?.exceptionDetails?.text || "Runtime exception");
      }
      if (msg.method === "Network.responseReceived") {
        const status = msg.params?.response?.status;
        const url = msg.params?.response?.url || "";
        if (
          typeof status === "number" &&
          status >= 400 &&
          url.startsWith(BASE_URL) &&
          !url.endsWith("/favicon.ico")
        ) {
          this.failedRequests.push(`${status} ${url}`);
        }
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
    if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails));
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

async function withChromePage(port, fn) {
  const userDataDir = `/tmp/responsive-sys-qa-${port}-${Date.now()}`;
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
    { stdio: "ignore" }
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
      } catch {}
      await sleep(150);
    }
    assert.ok(wsUrl, "Chrome DevTools WebSocket did not open");

    const cdp = new CDPClient(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");
    await fn(cdp);
    cdp.close();
  } finally {
    proc.kill("SIGKILL");
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

async function waitForSiteReady(cdp) {
  await sleep(2250);
  for (let i = 0; i < 45; i++) {
    const ok = await cdp.evalExpr(`(() => {
      const cred = document.querySelector('#credibility');
      const img = document.querySelector('#home [data-hero-portrait] img');
      return (
        document.readyState === 'complete' &&
        document.documentElement.dataset.pnIntro !== 'active' &&
        Boolean(img && img.complete && img.naturalWidth > 0) &&
        Boolean(cred && parseFloat(getComputedStyle(cred).opacity) > 0.99)
      );
    })()`).catch(() => false);
    if (ok) return;
    await sleep(200);
  }
}

const MATRIX_VIEWPORTS = [
  // Mobile portrait + landscape
  { name: "mobile-320", width: 320, height: 568, mobile: true, scale: 2 },
  { name: "mobile-360", width: 360, height: 800, mobile: true, scale: 2 },
  { name: "mobile-375", width: 375, height: 812, mobile: true, scale: 2 },
  { name: "mobile-390", width: 390, height: 844, mobile: true, scale: 2 },
  { name: "mobile-414", width: 414, height: 896, mobile: true, scale: 2 },
  { name: "mobile-430", width: 430, height: 932, mobile: true, scale: 2 },
  { name: "mobile-landscape-844x390", width: 844, height: 390, mobile: true, scale: 2 },
  // Tablet
  { name: "tablet-768", width: 768, height: 1024, mobile: false, scale: 2 },
  { name: "tablet-820", width: 820, height: 1180, mobile: false, scale: 2 },
  { name: "tablet-1024-landscape", width: 1024, height: 768, mobile: false, scale: 2 },
  { name: "tablet-1024-portrait", width: 1024, height: 1366, mobile: false, scale: 2 },
  // Laptop
  { name: "laptop-1280x720", width: 1280, height: 720, mobile: false, scale: 1 },
  { name: "laptop-1280x800", width: 1280, height: 800, mobile: false, scale: 2 },
  { name: "laptop-1366x768", width: 1366, height: 768, mobile: false, scale: 1 },
  { name: "laptop-1440x900", width: 1440, height: 900, mobile: false, scale: 2 },
  { name: "laptop-1536x864", width: 1536, height: 864, mobile: false, scale: 1.25 },
  { name: "laptop-1600x900", width: 1600, height: 900, mobile: false, scale: 1 },
  // Desktop & Ultrawide
  { name: "desktop-1920x1080", width: 1920, height: 1080, mobile: false, scale: 1 },
  { name: "desktop-2560x1440", width: 2560, height: 1440, mobile: false, scale: 1 },
  { name: "desktop-3840x2160", width: 3840, height: 2160, mobile: false, scale: 1 },
  // Zoom / accessibility reflow equivalents (on 1440px base: 200%->720, 150%->960, 110%->1309, 90%->1600, 80%->1800)
  { name: "zoom-200pct-reflow-640", width: 640, height: 720, mobile: false, scale: 2 },
  { name: "zoom-200pct-reflow-720", width: 720, height: 450, mobile: false, scale: 2 },
  { name: "zoom-110pct-1309", width: 1309, height: 818, mobile: false, scale: 1.1 },
  { name: "zoom-80pct-1800", width: 1800, height: 1125, mobile: false, scale: 0.8 },
];

test("Unified global layout system prevents overflow, clipping, and edge drift across all 24 viewport/zoom configurations", async () => {
  await withChromePage(9265, async (cdp) => {
    for (const vp of MATRIX_VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.scale,
        mobile: vp.mobile,
      });
      await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
      await waitForSiteReady(cdp);

      const check = await cdp.evalExpr(`(() => {
        const vw = window.innerWidth;
        const overflow = document.documentElement.scrollWidth > vw;

        const containerSelectors = [
          'header .pn-container',
          '#home .pn-container',
          '#ecosystem .pn-container',
          '#about .pn-container',
          '#challenges .pn-container',
          '#expertise .pn-container',
          '#impact .pn-container',
          '#journey .pn-container',
          '#university-affiliations .pn-container',
          '#moments .pn-container',
          '#contact .pn-container',
          'footer .pn-container'
        ];
        const boxes = containerSelectors.map((sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          const padL = parseFloat(s.paddingLeft);
          const padR = parseFloat(s.paddingRight);
          return {
            sel,
            maxW: s.maxWidth,
            left: r.left + padL,
            right: r.right - padR,
            contentW: r.width - padL - padR,
          };
        });
        const allPresent = boxes.every(Boolean);
        const aligned =
          allPresent &&
          boxes.every(
            (b) =>
              b.maxW === '1920px' &&
              Math.abs(b.left - boxes[0].left) <= 1.5 &&
              Math.abs(b.right - boxes[0].right) <= 1.5
          );
        const pct = boxes[1] ? (boxes[1].contentW / vw) * 100 : 0;
        const pctInRange = vw < 1280 || vw > 1920 || (pct >= 92 && pct <= 95.5);

        // Ensure primary interactive buttons/links/headings do not clip horizontally
        const interactive = [
          ...document.querySelectorAll('#home a, #about a, #contact button[type="submit"], #contact a[href*="topmate"], #impact a')
        ];
        const clippedBtns = interactive
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.textContent?.trim() || el.tagName);

        // Ensure hero portrait fits strictly right of copy column
        const intro = document.querySelector('#home [data-hero-intro]')?.getBoundingClientRect();
        const portrait = document.querySelector('#home [data-hero-portrait]')?.getBoundingClientRect();
        const portraitRight = Boolean(intro && portrait && intro.right < portrait.left);

        return {
          vw,
          overflow,
          aligned,
          pct: Number(pct.toFixed(1)),
          pctInRange,
          clippedBtns,
          portraitRight,
        };
      })()`);

      assert.equal(check.overflow, false, `${vp.name}: horizontal overflow detected`);
      assert.equal(check.aligned, true, `${vp.name}: sections do not share unified container alignment`);
      assert.equal(check.pctInRange, true, `${vp.name}: expected 92-95.5% content utilization, got ${check.pct}%`);
      assert.deepEqual(check.clippedBtns, [], `${vp.name}: clipped interactive controls`);
      assert.equal(check.portraitRight, true, `${vp.name}: hero portrait must remain to the right of intro copy`);
    }

    // Verify anchor navigation never leaves section heading occluded beneath sticky header
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    await waitForSiteReady(cdp);

    for (const id of ["about", "expertise", "impact", "journey", "contact"]) {
      await cdp.evalExpr(`document.querySelector('header nav a[href="#${id}"]')?.click()`);
      await sleep(750);
      const clearHeader = await cdp.evalExpr(`(() => {
        const hdr = document.querySelector('header')?.getBoundingClientRect();
        const heading = document.querySelector('#${id} h2')?.getBoundingClientRect();
        return Boolean(hdr && heading && heading.top >= hdr.bottom - 1);
      })()`);
      assert.equal(clearHeader, true, `#${id} heading must clear sticky header after anchor scroll`);
    }

    assert.deepEqual(cdp.consoleErrors, [], `Console errors: ${cdp.consoleErrors.join(", ")}`);
    assert.deepEqual(cdp.failedRequests, [], `Failed local network requests: ${cdp.failedRequests.join(", ")}`);
  });
});
