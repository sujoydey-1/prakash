import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawn } from "node:child_process";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3114";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res);
      this.ws.addEventListener("error", rej);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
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
  const userDataDir = `/tmp/cdp-intro-test-${port}-${Date.now()}`;
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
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
        const list = await res.json();
        const page = list.find((item) => item.type === "page");
        if (page?.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {}
      await sleep(150);
    }
    assert.ok(wsUrl, "Expected headless Chrome CDP page target");
    const cdp = new CDPClient(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await fn(cdp);
    cdp.close();
  } finally {
    chrome.kill("SIGKILL");
    await sleep(150);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore transient Chromium child-process lock during /tmp cleanup
    }
  }
}

test("SignatureIntro plays on fresh visit, completes cleanly, and unmounts from DOM", async () => {
  await withChromePage(9251, async (cdp) => {
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });

    let sawIntroLoading = false;
    let sawWelcome = false;
    let unmountedCleanly = false;

    const start = Date.now();
    while (Date.now() - start < 4500) {
      const state = await cdp.evalExpr(`({
        hasIntro: !!document.querySelector('[data-testid="signature-intro"]'),
        stage: document.querySelector('[data-testid="signature-intro"]')?.getAttribute('data-intro-stage') || null,
        welcomeText: document.querySelector('[data-testid="intro-welcome"]')?.textContent || null,
        text: document.querySelector('[data-testid="signature-intro"]')?.innerText || "",
        overflow: document.documentElement ? getComputedStyle(document.documentElement).overflow : null,
        heroH1Opacity: document.querySelector('#home h1') ? getComputedStyle(document.querySelector('#home h1')).opacity : "0"
      })`);
      if (state.hasIntro && state.stage === "loading") {
        sawIntroLoading = true;
        assert.match(state.text, /Prakash Nimbalkar\./);
      }
      if (state.hasIntro && state.stage === "expanding" && state.welcomeText === "WELCOME") {
        sawWelcome = true;
      }
      if (sawIntroLoading && !state.hasIntro && state.heroH1Opacity === "1") {
        assert.notEqual(state.overflow, "hidden");
        unmountedCleanly = true;
        break;
      }
      await sleep(60);
    }

    assert.equal(sawIntroLoading, true, "Intro should mount on fresh visit");
    assert.equal(sawWelcome, true, "Intro should display WELCOME during expansion");
    assert.equal(unmountedCleanly, true, "Intro should unmount and restore scrolling/hero");
  });
});

test("SignatureIntro replays on full refresh despite stale storage, and never replays during internal SPA navigation", async () => {
  await withChromePage(9252, async (cdp) => {
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    await sleep(2700);

    await cdp.evalExpr(`
      sessionStorage.setItem("pn_signature_intro_seen_v1", "1");
      localStorage.setItem("pn_signature_intro_seen_v1", "1");
    `);
    await cdp.send("Page.reload", { ignoreCache: true });

    let replayedOnRefresh = false;
    for (let i = 0; i < 30; i++) {
      const stage = await cdp.evalExpr(
        `document.querySelector('[data-testid="signature-intro"]')?.getAttribute('data-intro-stage') || null`
      );
      if (stage === "loading" || stage === "expanding") {
        replayedOnRefresh = true;
        break;
      }
      await sleep(70);
    }
    assert.equal(replayedOnRefresh, true, "Intro must replay on full-page reload despite stale storage");

    const unmountStart = Date.now();
    while (Date.now() - unmountStart < 4500) {
      const stillMounted = await cdp.evalExpr(`!!document.querySelector('[data-testid="signature-intro"]')`);
      if (!stillMounted) break;
      await sleep(75);
    }
    const stillThereBeforeNav = await cdp.evalExpr(`!!document.querySelector('[data-testid="signature-intro"]')`);
    assert.equal(stillThereBeforeNav, false, "Replay intro should unmount before internal SPA nav");

    await cdp.evalExpr(`document.querySelector('footer a[href="/privacy"]')?.click()`);
    const navStart = Date.now();
    while (Date.now() - navStart < 3000) {
      const p = await cdp.evalExpr(`window.location.pathname`);
      if (p === "/privacy") break;
      await sleep(50);
    }
    await sleep(150);
    await cdp.evalExpr(`document.querySelector('header a[href="/"]')?.click()`);
    const backStart = Date.now();
    while (Date.now() - backStart < 3000) {
      const p = await cdp.evalExpr(`window.location.pathname`);
      if (p === "/") break;
      await sleep(50);
    }
    await sleep(250);

    const replayedOnInternalNav = await cdp.evalExpr(
      `!!document.querySelector('[data-testid="signature-intro"]')`
    );
    assert.equal(replayedOnInternalNav, false, "Intro must NOT replay during internal SPA navigation");
  });
});

test("SignatureIntro respects Skip Intro control and prefers-reduced-motion", async () => {
  await withChromePage(9253, async (cdp) => {
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    let skipped = false;
    for (let i = 0; i < 20; i++) {
      const clicked = await cdp.evalExpr(`(() => {
        const btn = document.querySelector('[aria-label="Skip opening introduction"]');
        if (!btn) return false;
        btn.click();
        return true;
      })()`);
      if (clicked) {
        await sleep(100);
        const stillPresent = await cdp.evalExpr(`!!document.querySelector('[data-testid="signature-intro"]')`);
        assert.equal(stillPresent, false, "Skip Intro should immediately remove overlay");
        skipped = true;
        break;
      }
      await sleep(60);
    }
    assert.equal(skipped, true, "Skip Intro button should be reachable during intro");

    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.send("Page.reload", { ignoreCache: true });
    await sleep(350);
    const presentUnderReducedMotion = await cdp.evalExpr(
      `!!document.querySelector('[data-testid="signature-intro"]')`
    );
    assert.equal(presentUnderReducedMotion, false, "Reduced motion must not show blocking intro overlay");
  });
});
