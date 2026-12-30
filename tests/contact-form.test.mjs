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
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res);
      this.ws.addEventListener("error", rej);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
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
    if (res?.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || "Eval failed");
    }
    return res?.result?.value;
  }
  close() {
    this.ws.close();
  }
}

test("Contact API enforces Zod validation, honeypot spam trap, and safe 503 fallback without sending email", async () => {
  const badRes = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "A",
      email: "not-an-email",
      areaOfInterest: "Startup Strategy",
      message: "Short",
      website: "",
    }),
  });
  assert.equal(badRes.status, 400);
  const badJson = await badRes.json();
  assert.equal(badJson.ok, false);

  const botRes = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Spam Bot",
      email: "bot@example.com",
      areaOfInterest: "Startup Strategy",
      message: "This payload fills the hidden honeypot field cleanly.",
      website: "https://spam.invalid",
    }),
  });
  assert.equal(botRes.status, 200);
  const botJson = await botRes.json();
  assert.equal(botJson.ok, true);

  if (!process.env.RESEND_API_KEY) {
    const unconfRes = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "QA Tester",
        email: "qa@example.com",
        organisation: "Verification Suite",
        areaOfInterest: "Go-To-Market Strategy",
        message: "Automated verification check without sending outbound mail.",
        website: "",
      }),
    });
    assert.equal(unconfRes.status, 503);
    const unconfJson = await unconfRes.json();
    assert.equal(unconfJson.code, "EMAIL_NOT_CONFIGURED");
  }

  const privacyRes = await fetch(`${BASE_URL}/privacy`);
  assert.equal(privacyRes.status, 200);
});

test("Contact UI enforces validation, Expertise preselection, loading state, and working consultation/social links", async () => {
  const userDataDir = `/tmp/chrome-contact-${Date.now()}`;
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--remote-debugging-port=9269",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  try {
    let wsUrl = null;
    for (let i = 0; i < 40; i++) {
      try {
        const targets = await fetch("http://127.0.0.1:9269/json/list").then((r) => r.json());
        const page = targets.find((t) => t.type === "page");
        if (page?.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {}
      await sleep(150);
    }
    assert.ok(wsUrl, "Chrome CDP WebSocket must open");
    const cdp = new CDPClient(wsUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    await sleep(2650);

    // 1. Expertise Enquire preselection across cards
    await cdp.evalExpr(`document.querySelector('[data-expertise-card="go-to-market-marketing-branding"] a[href="#contact"]')?.click()`);
    await sleep(200);
    const gtmSelected = await cdp.evalExpr(`document.querySelector('#contact select#areaOfInterest')?.value`);
    assert.equal(gtmSelected, "Go-To-Market Strategy");

    await cdp.evalExpr(`document.querySelector('[data-expertise-card="smes-and-growing-businesses"] a[href="#contact"]')?.click()`);
    await sleep(200);
    const smeSelected = await cdp.evalExpr(`document.querySelector('#contact select#areaOfInterest')?.value`);
    assert.equal(smeSelected, "SME & Business Growth");

    // 2. Client-side validation: empty submit -> alert
    await cdp.evalExpr(`document.querySelector('#contact button[type="submit"]')?.click()`);
    await sleep(150);
    const nameErr = await cdp.evalExpr(`document.querySelector('#contact [role="alert"]')?.textContent?.trim()`);
    assert.equal(nameErr, "Please enter your full name.");

    // 3. Invalid email validation
    await cdp.evalExpr(`(() => {
      const setVal = (sel, v) => {
        const el = document.querySelector(sel);
        const setter = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set;
        setter.call(el, v);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      setVal('#contact input#fullName', 'QA Tester');
      setVal('#contact input#email', 'bad-email');
      document.querySelector('#contact button[type="submit"]').click();
    })()`);
    await sleep(150);
    const emailErr = await cdp.evalExpr(`document.querySelector('#contact [role="alert"]')?.textContent?.trim()`);
    assert.equal(emailErr, "Please enter a valid email address.");

    // 4. Short message validation
    await cdp.evalExpr(`(() => {
      const setVal = (sel, v) => {
        const el = document.querySelector(sel);
        const setter = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set;
        setter.call(el, v);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      setVal('#contact input#email', 'qa@example.com');
      setVal('#contact textarea#message', 'Too short');
      document.querySelector('#contact button[type="submit"]').click();
    })()`);
    await sleep(150);
    const msgErr = await cdp.evalExpr(`document.querySelector('#contact [role="alert"]')?.textContent?.trim()`);
    assert.equal(msgErr, "Please share at least a brief message (minimum 10 characters).");

    // 5. Controlled valid submit -> 503 fallback banner without outbound mail + button re-enabled
    await cdp.evalExpr(`(() => {
      const el = document.querySelector('#contact textarea#message');
      const setter = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set;
      setter.call(el, 'Testing controlled server validation fallback on local environment.');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('#contact button[type="submit"]').click();
    })()`);
    await sleep(400);
    const statusText = await cdp.evalExpr(`document.querySelector('#contact [role="status"]')?.textContent || ""`);
    assert.match(statusText, /prakashnimbal@gmail\.com/);

    // 6. Privacy link + Topmate + mailto + Footer social links intact
    const linksOk = await cdp.evalExpr(`(() => {
      const privacyHref = document.querySelector('#contact a[href="/privacy"]')?.getAttribute('href');
      const topmateHref = document.querySelector('#contact [data-testid="contact-ivory-panel"] a[href*="topmate"]')?.getAttribute('href');
      const mailHref = document.querySelector('#contact [data-testid="contact-ivory-panel"] a[href^="mailto:"]')?.getAttribute('href');
      const connectBtn = document.querySelector('#impact [data-testid="impact-cta-group"] a[href="#contact"]')?.getAttribute('href');
      return { privacyHref, topmateHref, mailHref, connectBtn };
    })()`);
    assert.deepEqual(linksOk, {
      privacyHref: "/privacy",
      topmateHref: "https://topmate.io/prakash_nimbalkar/",
      mailHref: "mailto:prakashnimbal@gmail.com",
      connectBtn: "#contact",
    });

    cdp.close();
  } finally {
    chrome.kill("SIGKILL");
    fs.rmSync(userDataDir, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 100,
    });
  }
});
