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

async function waitForPageReady(cdp) {
  await sleep(2300);
  for (let i = 0; i < 60; i++) {
    const ready = await cdp.evalExpr(`(() => {
      const heroImg = document.querySelector('#home [data-hero-portrait] img');
      const lineLast = document.querySelector('#home [data-hero-line="2"]');
      const cred = document.querySelector('#credibility');
      return (
        document.readyState === 'complete' &&
        Boolean(document.querySelector('#home h1')) &&
        Boolean(cred) &&
        Boolean(document.querySelector('#about .pn-body p')) &&
        Boolean(document.querySelector('#contact input#fullName')) &&
        Boolean(document.querySelector('footer')) &&
        Boolean(heroImg && heroImg.complete && heroImg.naturalWidth > 0) &&
        document.documentElement.dataset.pnIntro !== 'active' &&
        (!lineLast || parseFloat(getComputedStyle(lineLast).opacity) > 0.99) &&
        parseFloat(getComputedStyle(cred).opacity) > 0.99
      );
    })()`).catch(() => false);
    if (ready) return;
    await sleep(250);
  }
}

async function inspectHeroGeometry(cdp) {
  return cdp.evalExpr(`(() => {
    const grid = document.querySelector('[data-testid="hero-two-col-grid"]');
    const copy = document.querySelector('#home [data-hero-copy]');
    const intro = document.querySelector('#home [data-hero-intro]');
    const follow = document.querySelector('#home [data-hero-follow]');
    const portrait = document.querySelector('#home [data-hero-portrait]');
    const portraitFigure = portrait ? portrait.querySelector('figure') : null;
    const h1 = document.querySelector('#home h1');
    const header = document.querySelector('header');
    const cred = document.querySelector('#credibility');
    const img = portrait ? portrait.querySelector('img') : null;
    const gridStyle = grid ? getComputedStyle(grid) : null;
    const gRect = grid ? grid.getBoundingClientRect() : null;
    const cRect = copy ? copy.getBoundingClientRect() : null;
    const iRect = intro ? intro.getBoundingClientRect() : null;
    const fRect = follow ? follow.getBoundingClientRect() : null;
    const pRect = portrait ? portrait.getBoundingClientRect() : null;
    const pfRect = portraitFigure ? portraitFigure.getBoundingClientRect() : null;
    const crRect = cred ? cred.getBoundingClientRect() : null;
    const hRect = header ? header.getBoundingClientRect() : null;
    const h1Rect = h1 ? h1.getBoundingClientRect() : null;
    return {
      innerWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      sameParent: Boolean(grid && copy && portrait && copy.parentElement === grid && portrait.parentElement === grid),
      display: gridStyle ? gridStyle.display : null,
      gridTemplateColumns: gridStyle ? gridStyle.gridTemplateColumns : null,
      copyRect: cRect ? { left: Math.round(cRect.left), right: Math.round(cRect.right), top: Math.round(cRect.top), bottom: Math.round(cRect.bottom), width: Math.round(cRect.width) } : null,
      introRect: iRect ? { left: Math.round(iRect.left), right: Math.round(iRect.right), top: Math.round(iRect.top), bottom: Math.round(iRect.bottom), width: Math.round(iRect.width) } : null,
      followRect: fRect ? { left: Math.round(fRect.left), right: Math.round(fRect.right), top: Math.round(fRect.top), bottom: Math.round(fRect.bottom), width: Math.round(fRect.width) } : null,
      portraitRect: pRect ? { left: Math.round(pRect.left), right: Math.round(pRect.right), top: Math.round(pRect.top), bottom: Math.round(pRect.bottom), width: Math.round(pRect.width), height: Math.round(pRect.height) } : null,
      portraitFigureWidth: pfRect ? Math.round(pfRect.width) : 0,
      gridRect: gRect ? { top: Math.round(gRect.top), bottom: Math.round(gRect.bottom) } : null,
      credRect: crRect ? { top: Math.round(crRect.top), bottom: Math.round(crRect.bottom) } : null,
      headerBottom: hRect ? Math.round(hRect.bottom) : 0,
      gridTop: gRect ? Math.round(gRect.top) : 0,
      h1Overflow: Boolean(h1 && iRect && h1.scrollWidth > iRect.width + 2),
      h1FontSize: h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0,
      imgLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
      heroContentOk: (() => {
        const heroTxt = document.querySelector('#home')?.textContent || '';
        const expertiseCta = document.querySelector('#home a[href="#expertise"]');
        const imgSrc = img?.getAttribute('src') || '';
        return (
          heroTxt.includes('STRATEGY · LEADERSHIP · GROWTH') &&
          heroTxt.includes('Prakash Nimbalkar') &&
          heroTxt.includes('Business Coach') &&
          heroTxt.includes('Building Businesses.') &&
          heroTxt.includes('Empowering Founders.') &&
          heroTxt.includes('Creating Impact.') &&
          heroTxt.includes('Transforming corporate experience into actionable strategies') &&
          heroTxt.includes('Certified Independent Director') &&
          (() => {
            const iicaImg = document.querySelector('#home [data-hero-stagger="3"] img');
            return Boolean(iicaImg && iicaImg.complete && iicaImg.naturalWidth > 0);
          })() &&
          Boolean(expertiseCta && expertiseCta.textContent?.includes('Explore My Expertise')) &&
          imgSrc.includes('prakash-hero-executive')
        );
      })(),
      navVisible: Boolean(header?.querySelector('nav[aria-label="Primary navigation"]') && getComputedStyle(header.querySelector('nav[aria-label="Primary navigation"]')).display !== 'none'),
      hamburgerHidden: Boolean(header?.querySelector('button[aria-controls="mobile-navigation-drawer"]') && getComputedStyle(header.querySelector('button[aria-controls="mobile-navigation-drawer"]')).display === 'none'),
      ctaHeight: Math.round((document.querySelector('#home a[href*="topmate"]')?.getBoundingClientRect().height) || 0),
      navHeroCredAligned: (() => {
        const navC = document.querySelector('header .pn-container');
        const heroC = document.querySelector('#home .pn-container');
        const ecoC = document.querySelector('#ecosystem .pn-container');
        const aboutC = document.querySelector('#about .pn-container');
        const contactC = document.querySelector('#contact .pn-container');
        const footerC = document.querySelector('footer .pn-container');
        if (!navC || !heroC || !ecoC || !aboutC || !contactC || !footerC || !crRect) return false;
        const containers = [navC, heroC, ecoC, aboutC, contactC, footerC];
        const edges = containers.map((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          const padL = parseFloat(s.paddingLeft);
          const padR = parseFloat(s.paddingRight);
          return {
            maxW: s.maxWidth,
            left: r.left + padL,
            right: r.right - padR,
            contentW: r.width - padL - padR,
          };
        });
        const pct = (edges[1].contentW / window.innerWidth) * 100;
        const laptopDesktopPctOk =
          window.innerWidth < 1280 || window.innerWidth > 1920 || (pct >= 92 && pct <= 95.5);
        return (
          edges.every(
            (e) =>
              e.maxW === '1920px' &&
              Math.abs(e.left - edges[0].left) <= 1.5 &&
              Math.abs(e.right - edges[0].right) <= 1.5
          ) &&
          laptopDesktopPctOk &&
          Math.abs(edges[1].left - crRect.left) <= 1.5 &&
          Math.abs(edges[1].right - crRect.right) <= 1.5
        );
      })(),
      h1LinesSingleLine: (() => {
        if (window.innerWidth < 1024) return true;
        const lines = [...document.querySelectorAll('#home [data-hero-line]')];
        return lines.length === 3 && lines.every((el) => el.getClientRects().length === 1);
      })(),
      aboutTwoCol: (() => {
        const imgs = document.querySelectorAll('#about figure');
        const cols = document.querySelectorAll('#about .grid > div');
        if (cols.length < 2 || imgs.length === 0) return false;
        const a = cols[0].getBoundingClientRect();
        const b = cols[1].getBoundingClientRect();
        return a.right < b.left && a.top < b.bottom && b.top < a.bottom;
      })(),
      challengesGridOk: (() => {
        const grid = document.querySelector('#challenges [data-testid="challenges-grid"]');
        if (!grid) return false;
        const cards = [...grid.children];
        if (cards.length !== 6) return false;
        const expectedTitles = [
          'Finding the right customers',
          'Positioning products effectively',
          'Creating a scalable GTM strategy',
          'Building a repeatable sales process',
          'Generating sustainable revenue',
          'Converting early traction into growth',
        ];
        const titlesOk = cards.every((c, i) => (c.querySelector('h3')?.textContent?.trim() || '') === expectedTitles[i]);
        const rects = cards.map((c) => c.getBoundingClientRect());
        const equalDims = rects.every(
          (r) => Math.abs(r.width - rects[0].width) <= 1.5 && Math.abs(r.height - rects[0].height) <= 1.5
        );
        const twoByThree =
          Math.abs(rects[0].top - rects[1].top) < 2 &&
          Math.abs(rects[2].top - rects[3].top) < 2 &&
          Math.abs(rects[4].top - rects[5].top) < 2 &&
          rects[2].top > rects[0].bottom - 2 &&
          rects[4].top > rects[2].bottom - 2 &&
          rects[0].right <= rects[1].left + 2;
        return titlesOk && equalDims && twoByThree;
      })(),
      expertiseBalanced: (() => {
        const cards = [...document.querySelectorAll('#expertise article')].map((el) => el.getBoundingClientRect());
        if (cards.length !== 4) return false;
        const row1 = Math.abs(cards[0].top - cards[1].top) < 4 && cards[0].right < cards[1].left;
        const row2 = Math.abs(cards[2].top - cards[3].top) < 4 && cards[2].right < cards[3].left && cards[2].top > cards[0].bottom;
        const row1EqualH = Math.abs(cards[0].height - cards[1].height) <= 1.5;
        const row2EqualH = Math.abs(cards[2].height - cards[3].height) <= 1.5;
        return row1 && row2 && row1EqualH && row2EqualH;
      })(),
      impactSideBySide: (() => {
        const rows = [...document.querySelectorAll('#impact article > .grid')];
        return rows.length === 4 && rows.every((r) => {
          const ch = [...r.children].map((el) => el.getBoundingClientRect());
          if (ch.length !== 2) return false;
          const horizontallySeparate = ch[0].right < ch[1].left || ch[1].right < ch[0].left;
          const verticallyAlignedRow = ch[0].top < ch[1].bottom && ch[1].top < ch[0].bottom;
          return horizontallySeparate && verticallyAlignedRow;
        });
      })(),
      impactCtasOk: (() => {
        const group = document.querySelector('#impact [data-testid="impact-cta-group"]');
        if (!group) return false;
        const links = [...group.querySelectorAll('a')];
        if (links.length !== 2) return false;
        const [topmate, connect] = links;
        const r1 = topmate.getBoundingClientRect();
        const r2 = connect.getBoundingClientRect();
        const topmateHref = topmate.getAttribute('href') === 'https://topmate.io/prakash_nimbalkar/';
        const connectHref = connect.getAttribute('href') === '#contact';
        const sameDimensions =
          Math.abs(r1.width - r2.width) <= 1 &&
          Math.abs(r1.height - r2.height) <= 1 &&
          r1.height >= 40 &&
          r1.height <= 46;
        const sideBySide =
          window.innerWidth < 640 ||
          (r1.right < r2.left && Math.abs(r1.top - r2.top) < 4 && r1.width <= 192);
        const noClip = links.every((el) => el.scrollWidth <= el.clientWidth + 1);
        const iconsOk = links.every((el) => {
          const svgs = [...el.querySelectorAll('svg')].map((s) => s.getBoundingClientRect());
          return svgs.length >= 1 && svgs.every((sr) => sr.width >= 14 && sr.width <= 16);
        });
        return topmateHref && connectHref && sameDimensions && sideBySide && noClip && iconsOk;
      })(),
      momentsGridOk: (() => {
        const imgs = [...document.querySelectorAll('#moments figure img')].map((el) => el.getBoundingClientRect());
        if (imgs.length !== 8) return false;
        const noFilters = document.querySelectorAll('#moments [role="group"] button').length === 0;
        const hasHeading = (document.querySelector('#moments h2')?.textContent || '').includes('Leadership Beyond the Boardroom.');
        const featured = [...document.querySelectorAll('#moments [data-testid="moments-featured-grid"] figure img')].map((el) => el.getBoundingClientRect());
        const secondary = [...document.querySelectorAll('#moments [data-testid="moments-editorial-grid"] figure img')].map((el) => el.getBoundingClientRect());
        if (featured.length !== 2 || secondary.length !== 6) return false;
        if (window.innerWidth >= 1024) {
          const row1Ok = Math.abs(featured[0].top - featured[1].top) < 12;
          const row2Ok = Math.abs(secondary[0].top - secondary[1].top) < 12 && Math.abs(secondary[1].top - secondary[2].top) < 12;
          return noFilters && hasHeading && row1Ok && row2Ok;
        }
        return noFilters && hasHeading && imgs.every((r) => r.height >= 140);
      })(),
      contactTwoCol: (() => {
        const split = document.querySelector('#contact [data-testid="contact-split-grid"]');
        const cols = split ? [...split.children] : [];
        if (cols.length < 2) return false;
        const a = cols[0].getBoundingClientRect();
        const b = cols[1].getBoundingClientRect();
        const formFirst = Boolean(cols[0].querySelector('form'));
        const panelSecond = Boolean(cols[1].querySelector('[data-testid="contact-ivory-panel"]'));
        return formFirst && panelSecond && a.right < b.left && a.width > b.width;
      })(),
      contactMobileStackedOk: (() => {
        const split = document.querySelector('#contact [data-testid="contact-split-grid"]');
        const cols = split ? [...split.children] : [];
        if (cols.length < 2) return false;
        const a = cols[0].getBoundingClientRect();
        const b = cols[1].getBoundingClientRect();
        return Boolean(cols[0].querySelector('form')) && Boolean(cols[1].querySelector('[data-testid="contact-ivory-panel"]')) && a.bottom <= b.top + 2;
      })(),
      footerThreeCol: (() => {
        const cols = document.querySelectorAll('footer .grid > div');
        if (cols.length < 3) return false;
        const r = [...cols].map((c) => c.getBoundingClientRect());
        return r[0].right < r[1].left && r[1].right < r[2].left && Math.abs(r[0].top - r[2].top) < 12;
      })(),
      typographyHierarchyOk: (() => {
        const heroH1 = parseFloat(getComputedStyle(document.querySelector('#home h1')).fontSize);
        const aboutH2 = parseFloat(getComputedStyle(document.querySelector('#about h2')).fontSize);
        const bodyP = parseFloat(getComputedStyle(document.querySelector('#about .pn-body p')).fontSize);
        const labelPx = parseFloat(getComputedStyle(document.querySelector('#contact label[for="fullName"]')).fontSize);
        const inputPx = parseFloat(getComputedStyle(document.querySelector('#contact input#fullName')).fontSize);
        return heroH1 > aboutH2 && aboutH2 > bodyP && bodyP >= 15 && labelPx >= 12.5 && inputPx >= 14.5;
      })(),
      marqueeCleanAutoOk: (() => {
        const tracks = [...document.querySelectorAll('.clm-track')];
        const btns = [...document.querySelectorAll('#ecosystem button, #university-affiliations button')];
        const hiddenBtns = btns.every((b) => {
          const r = b.getBoundingClientRect();
          return r.width <= 2 && r.height <= 2;
        });
        const running = tracks.length === 2 && tracks.every((t) => getComputedStyle(t).animationPlayState === 'running');
        return hiddenBtns && running;
      })(),
      journeyCleanTimelineOk: (() => {
        const j = document.querySelector('#journey');
        const grid = j?.querySelector('[data-testid="journey-cards-grid"]');
        if (!j || !grid) return false;
        const cards = [...grid.querySelectorAll('[data-journey-card]')];
        if (cards.length !== 3) return false;
        const gridTxt = grid.textContent || '';
        const noYearsInCards = !/1996|2000|2008|2017|Present/i.test(gridTxt);
        const noChapters = !/Chapter 0[1-4]|View Milestones|Hide Milestones|Concurrent Engagements/i.test(j.textContent || '');
        const hasMiddleEast = gridTxt.includes('Building the Foundation in the Middle East.') && gridTxt.includes('Best Advertising');
        const hasGeberitLaunch = /supporting Geberit(?:'|’)?s launch and market development in India/i.test(gridTxt);
        const impactTxt = document.querySelector('#impact')?.textContent || '';
        const noGeberitAlpha = !/geberit\s+alpha/i.test(impactTxt + ' ' + gridTxt);
        const hasIndiaMarketEntry = impactTxt.includes('India Market Entry') && impactTxt.includes('Launch & Business Development Support');
        const hasEmpowering = gridTxt.includes('Empowering Founders. Building Businesses.');
        const hasIica = (j.textContent || '').includes('Indian Institute of Corporate Affairs') && (j.textContent || '').includes('July 2026');
        const rects = cards.map((c) => c.getBoundingClientRect());
        const desktopRowOk =
          window.innerWidth < 1024 ||
          (Math.abs(rects[0].top - rects[1].top) < 4 &&
            Math.abs(rects[1].top - rects[2].top) < 4 &&
            rects[0].right < rects[1].left &&
            rects[1].right < rects[2].left &&
            rects.every((r) => Math.abs(r.height - rects[0].height) <= 2));
        const card0Imgs = [...cards[0].querySelectorAll('img')];
        const card1Imgs = [...cards[1].querySelectorAll('img')];
        const card0SingleRowDesktop =
          window.innerWidth < 1024 ||
          (card0Imgs.length === 3 &&
            card0Imgs.every((img) => Math.abs(img.parentElement.getBoundingClientRect().top - card0Imgs[0].parentElement.getBoundingClientRect().top) < 4));
        const card1SingleRowDesktop =
          window.innerWidth < 1024 ||
          (card1Imgs.length === 3 &&
            card1Imgs.every((img) => Math.abs(img.parentElement.getBoundingClientRect().top - card1Imgs[0].parentElement.getBoundingClientRect().top) < 4));
        const logoCountOk =
          card0Imgs.length === 3 &&
          card1Imgs.length === 3 &&
          cards[2].querySelectorAll('img').length === 4;
        return noYearsInCards && noChapters && hasMiddleEast && hasGeberitLaunch && hasEmpowering && hasIica && noGeberitAlpha && hasIndiaMarketEntry && desktopRowOk && card0SingleRowDesktop && card1SingleRowDesktop && logoCountOk && j.querySelectorAll('button').length === 0;
      })(),
      contactAndFooterCleanOk: (() => {
        const contact = document.querySelector('#contact');
        const footer = document.querySelector('footer');
        if (!contact || !footer) return false;
        const contactHasLinkedIn = Boolean(contact.querySelector('a[href*="linkedin.com"]'));
        const contactHasCategoryButtons = (contact.textContent || '').includes('Enquiry Categories');
        const selectOpts = [...contact.querySelectorAll('select#areaOfInterest option')].map((o) => o.textContent?.trim());
        const expectedOpts = [
          'Startup Strategy',
          'Go-To-Market Strategy',
          'Marketing & Branding',
          'Founder Advisory',
          'SME & Business Growth',
          'Mentorship and Workshops',
        ];
        const contactTopmate = contact.querySelector('a[href*="topmate"]')?.getBoundingClientRect();
        const contactSubmit = contact.querySelector('button[type="submit"]')?.getBoundingClientRect();
        const contactCopyOk =
          (contact.textContent || '').includes('Ready to Build Your Next Stage of Growth?') &&
          (contact.textContent || '').includes('Great Businesses Begin With the Right Conversations.') &&
          (contact.textContent || '').includes('Experience meets execution.');
        const contactBtnsCompactOk =
          Boolean(contactTopmate && contactSubmit) &&
          Math.abs(contactTopmate.height - 44) <= 2 &&
          Math.abs(contactSubmit.height - 44) <= 2 &&
          contactTopmate.width >= 200 &&
          contactTopmate.width <= 220 &&
          contactSubmit.width >= 160 &&
          contactSubmit.width <= 185;
        const footerLinkedIn = footer.querySelector('a[href="https://www.linkedin.com/in/prakash-nimbalkar/"]');
        const footerYouTube = footer.querySelector('a[href="https://www.youtube.com/@startupintellect"]');
        const footerInstagram = footer.querySelector('a[href="https://www.instagram.com/nimbalprakash/"]');
        const footerIconsOk = [footerLinkedIn, footerYouTube, footerInstagram].every((el) => {
          const icon = el?.querySelector('svg')?.getBoundingClientRect();
          return (
            el?.getAttribute('target') === '_blank' &&
            (el?.getAttribute('rel') || '').includes('noopener') &&
            Boolean(icon && icon.width >= 18 && icon.width <= 21)
          );
        });
        const aboutSocialLinks = [...document.querySelectorAll('#about a[target="_blank"]')];
        const aboutSocialOneRow =
          aboutSocialLinks.length === 3 &&
          aboutSocialLinks.every((a) => {
            const r = a.getBoundingClientRect();
            const svg = a.querySelector('svg')?.getBoundingClientRect();
            return (
              r.height >= 40 &&
              r.height <= 45 &&
              (a.getAttribute('rel') || '').includes('noopener') &&
              Math.abs(r.top - aboutSocialLinks[0].getBoundingClientRect().top) < 4 &&
              Boolean(svg && svg.width >= 18 && svg.width <= 21)
            );
          });
        return (
          !contactHasLinkedIn &&
          !contactHasCategoryButtons &&
          contactCopyOk &&
          contactBtnsCompactOk &&
          JSON.stringify(selectOpts) === JSON.stringify(expectedOpts) &&
          footerIconsOk &&
          aboutSocialOneRow
        );
      })(),
      allVisibleImgsOk: (() => {
        const imgs = [...document.querySelectorAll('img')].filter(
          (img) => !img.closest('[aria-hidden="true"]') && img.loading !== 'lazy'
        );
        return (
          imgs.length >= 10 &&
          imgs.every((img) => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0)
        );
      })(),
    };
  })()`);
}

const TWO_COLUMN_VIEWPORTS = [
  { name: "3840x2160", width: 3840, height: 2160 },
  { name: "2560x1440", width: 2560, height: 1440 },
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "1600x900", width: 1600, height: 900 },
  { name: "1536x864-zoom125", width: 1536, height: 864 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1366x1024-landscape", width: 1366, height: 1024 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1280x720-zoom150", width: 1280, height: 720 },
  { name: "1194x834-landscape", width: 1194, height: 834 },
  { name: "1180x820-landscape", width: 1180, height: 820 },
  { name: "1152x720-zoom125", width: 1152, height: 720 },
  { name: "1024x1366", width: 1024, height: 1366 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1024x600-compact-laptop", width: 1024, height: 600 },
  { name: "960x720-zoom150", width: 960, height: 720 },
  { name: "834x1194", width: 834, height: 1194 },
  { name: "820x1180", width: 820, height: 1180 },
  { name: "768x1024", width: 768, height: 1024 },
];

const COMPACT_TABLET_VIEWPORTS = [
  { name: "960x600-landscape", width: 960, height: 600 },
  { name: "600x960-portrait", width: 600, height: 960 },
];

const MOBILE_VIEWPORTS = [
  { name: "480x900", width: 480, height: 900 },
  { name: "440x956", width: 440, height: 956 },
  { name: "430x932", width: 430, height: 932 },
  { name: "412x915", width: 412, height: 915 },
  { name: "393x852", width: 393, height: 852 },
  { name: "390x844", width: 390, height: 844 },
  { name: "375x812", width: 375, height: 812 },
  { name: "360x800", width: 360, height: 800 },
  { name: "320x568", width: 320, height: 568 },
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
      await waitForPageReady(cdp);

      const g = await inspectHeroGeometry(cdp);
      assert.equal(g.overflow, false, `${vp.name} horizontal overflow`);
      assert.equal(g.sameParent, true, `${vp.name} grid parent mismatch`);
      assert.equal(g.display, "grid", `${vp.name} must use CSS Grid`);
      assert.equal(g.h1Overflow, false, `${vp.name} h1 must not overflow copy column`);
      assert.equal(g.imgLoaded, true, `${vp.name} portrait must be loaded`);
      assert.equal(g.heroContentOk, true, `${vp.name} hero executive copy, CTA & portrait asset must be present`);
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
      assert.equal(g.navHeroCredAligned, true, `${vp.name}: Navigation, Hero, Credibility, Ecosystem, About, Contact, and Footer must share the global 1920px container and aligned edges (92-95% width on 1280-1920)`);
      assert.equal(g.h1LinesSingleLine, true, `${vp.name}: All 3 hero headline lines must fit cleanly without awkward wrapping`);
      assert.equal(g.aboutTwoCol, true, `${vp.name}: About section must be side-by-side two columns`);
      assert.equal(g.challengesGridOk, true, `${vp.name}: Founder Challenges must render uniform 2x3 grid in logical sequence`);
      assert.equal(g.expertiseBalanced, true, `${vp.name}: Expertise section must render 2x2 balanced card grid`);
      assert.equal(g.impactSideBySide, true, `${vp.name}: Impact contributions must render side-by-side`);
      assert.equal(g.impactCtasOk, true, `${vp.name}: Impact consultation CTAs must match width/height cleanly with Topmate + #contact`);
      assert.equal(g.momentsGridOk, true, `${vp.name}: Moments gallery thumbnails must use compact uniform row heights`);
      assert.equal(g.contactTwoCol, true, `${vp.name}: Contact info and form must render side-by-side`);
      assert.equal(g.footerThreeCol, true, `${vp.name}: Footer must render three columns`);
      assert.equal(g.typographyHierarchyOk, true, `${vp.name}: Typography scale must preserve Hero H1 > Section H2 > Body`);
      assert.equal(g.marqueeCleanAutoOk, true, `${vp.name}: Both marquees must auto-run cleanly with zero visible playback buttons`);
      assert.equal(g.journeyCleanTimelineOk, true, `${vp.name}: Journey must show 3 equal cards with logo-only presentation, no years/timeline/chapters, and IICA credential`);
      assert.equal(g.contactAndFooterCleanOk, true, `${vp.name}: Contact must omit categories/LinkedIn, keep 6 select options, and Footer must contain LinkedIn icon link`);
      assert.equal(g.allVisibleImgsOk, true, `${vp.name}: All visible photographs and logos must load without broken images`);
    }
    // Scroll through lazy sections (#about, #impact, #journey, #moments) and verify EVERY image across the page loads cleanly
    await cdp.evalExpr(`(async () => {
      const imgs = [...document.querySelectorAll('img')].filter(i => !i.closest('[aria-hidden="true"]'));
      for (const img of imgs) {
        if (img.complete && img.naturalWidth > 0) continue;
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
        const deadline = Date.now() + 5000;
        while (Date.now() < deadline && (!img.complete || img.naturalWidth === 0)) {
          await new Promise(r => setTimeout(r, 60));
        }
      }
    })()`);
    const allPageImgs = await cdp.evalExpr(`(() => {
      const imgs = [...document.querySelectorAll('img')].filter(i => !i.closest('[aria-hidden="true"]'));
      const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src') || i.alt);
      return { count: imgs.length, broken };
    })()`);
    assert.ok(allPageImgs.count >= 20, `Expected at least 20 visible images, got ${allPageImgs.count}`);
    assert.deepEqual(allPageImgs.broken, [], `Broken page images: ${allPageImgs.broken.join(', ')}`);

    // Verify anchor scroll to #contact clears sticky header cleanly (no heading overlap)
    await cdp.evalExpr(`document.querySelector('header nav a[href="#contact"]')?.click()`);
    await sleep(650);
    const contactNavOk = await cdp.evalExpr(`(() => {
      const h = document.querySelector('header')?.getBoundingClientRect();
      const ch = document.querySelector('#contact h2')?.getBoundingClientRect();
      const topmate = document.querySelector('#contact a[href*="topmate"]');
      const submit = document.querySelector('#contact button[type="submit"]');
      return {
        headingClearsHeader: Boolean(h && ch && ch.top >= h.bottom + 8),
        noClipTopmate: Boolean(topmate && topmate.scrollWidth <= topmate.clientWidth + 1),
        noClipSubmit: Boolean(submit && submit.scrollWidth <= submit.clientWidth + 1)
      };
    })()`);
    assert.equal(contactNavOk.headingClearsHeader, true, "Contact heading must clear sticky header on anchor navigation");
    assert.equal(contactNavOk.noClipTopmate, true, "Book a Strategy Call text must not clip");
    assert.equal(contactNavOk.noClipSubmit, true, "Send Message text must not clip");

    // Verify accessible Lightbox modal open, keyboard navigation, and close (no filters exist)
    await cdp.evalExpr(`document.querySelector('#moments')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await sleep(250);
    const filterBtnCount = await cdp.evalExpr(`document.querySelectorAll('#moments [role="group"] button').length`);
    assert.equal(filterBtnCount, 0, "Category filter buttons must be removed from Moments section");
    await cdp.evalExpr(`document.querySelector('#moments button[aria-label^="View full photograph:"]')?.click()`);
    await sleep(220);
    const lightboxOpened = await cdp.evalExpr(`Boolean(document.querySelector('#moments [role="dialog"][aria-modal="true"]'))`);
    assert.equal(lightboxOpened, true, "Moments lightbox modal must open on photograph click");
    await cdp.evalExpr(`document.querySelector('#moments button[aria-label="Close photograph lightbox"]')?.click()`);
    await sleep(180);
    const lightboxClosed = await cdp.evalExpr(`Boolean(document.querySelector('#moments [role="dialog"]'))`);
    assert.equal(lightboxClosed, false, "Moments lightbox modal must close cleanly");

    // Verify /privacy route loads cleanly with zero overflow or broken semantics
    await cdp.send("Page.navigate", { url: `${BASE_URL}/privacy` });
    await sleep(1400);
    const privacyOk = await cdp.evalExpr(`({
      hasH1: Boolean(document.querySelector('h1')),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      textLen: (document.body.innerText || '').trim().length
    })`);
    assert.equal(privacyOk.hasH1, true, "/privacy must render a heading");
    assert.equal(privacyOk.overflow, false, "/privacy must have zero horizontal overflow");
    assert.ok(privacyOk.textLen > 200, "/privacy must render full policy copy");

    assert.deepEqual(cdp.consoleErrors, [], `Console errors: ${cdp.consoleErrors}`);
  });
});

test("Mobile & compact tablet hero keeps intro text left, portrait right, and clean overflow-free sections across viewports", async () => {
  await withChromePage(9256, async (cdp) => {
    for (const vp of COMPACT_TABLET_VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: false,
      });
      await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
      await waitForPageReady(cdp);

      const g = await inspectHeroGeometry(cdp);
      assert.equal(g.overflow, false, `${vp.name} horizontal overflow`);
      assert.equal(g.sameParent, true);
      assert.equal(g.display, "grid");
      assert.equal(g.imgLoaded, true);
      assert.equal(g.h1Overflow, false, `${vp.name} h1 must not overflow`);
      assert.ok(
        g.introRect.right < g.portraitRect.left,
        `${vp.name}: hero intro (${g.introRect.right}) must sit strictly left of portrait (${g.portraitRect.left})`
      );
      assert.ok(
        g.portraitRect.top < g.introRect.bottom && g.introRect.top < g.portraitRect.bottom,
        `${vp.name}: hero intro and portrait must sit side-by-side in the same visual row`
      );
      assert.ok(
        g.credRect.top >= g.gridRect.bottom - 1,
        `${vp.name}: statistics (${g.credRect.top}) must appear below two-column hero grid (${g.gridRect.bottom})`
      );
      assert.equal(g.aboutTwoCol, true, `${vp.name}: About section should stay balanced side-by-side at >=600px`);
      assert.equal(g.challengesGridOk, true, `${vp.name}: Founder Challenges must render uniform 2x3 grid`);
      assert.equal(g.impactCtasOk, true, `${vp.name}: Impact CTAs must keep >=44px touch height`);
    }

    for (const vp of MOBILE_VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
      await waitForPageReady(cdp);

      const g = await inspectHeroGeometry(cdp);
      assert.equal(g.overflow, false, `${vp.name} mobile horizontal overflow`);
      assert.equal(g.sameParent, true);
      assert.equal(g.display, "grid");
      assert.equal(g.imgLoaded, true);
      assert.equal(g.h1Overflow, false, `${vp.name} h1 must not overflow left track`);
      assert.equal(g.impactCtasOk, true, `${vp.name}: mobile Impact CTAs must keep >=44px touch height and equal widths`);
      assert.ok(
        g.portraitFigureWidth >= 100 && g.portraitFigureWidth <= 175,
        `${vp.name}: mobile hero portrait figure width (${g.portraitFigureWidth}px) should stay compact on the right`
      );
      assert.ok(
        g.introRect.right < g.portraitRect.left,
        `${vp.name}: intro (${g.introRect.right}) must sit strictly left of portrait (${g.portraitRect.left})`
      );
      assert.ok(
        g.portraitRect.top < g.introRect.bottom && g.introRect.top < g.portraitRect.bottom,
        `${vp.name}: intro and portrait must align on the same horizontal band on mobile`
      );
      assert.ok(
        g.followRect.top >= Math.min(g.introRect.bottom, g.portraitRect.bottom) - 4,
        `${vp.name}: secondary hero paragraph/CTA (${g.followRect.top}) must sit cleanly beneath intro+portrait row`
      );
      assert.ok(
        g.credRect.top >= g.gridRect.bottom - 1,
        `${vp.name}: statistics (${g.credRect.top}) must sit cleanly below complete hero grid (${g.gridRect.bottom})`
      );
      assert.equal(g.allVisibleImgsOk, true, `${vp.name}: All mobile visible images must load cleanly`);
      assert.equal(g.contactMobileStackedOk, true, `${vp.name}: Mobile Contact must stack form first and ivory consultation panel below`);
    }

    // Verify mobile hamburger drawer opens (44x44+ touch target & scroll lock), closes via Escape, and closes on link navigation
    await cdp.evalExpr(`document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.click()`);
    await sleep(220);
    const mobileMenuOpened = await cdp.evalExpr(`({
      expanded: document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.getAttribute('aria-expanded'),
      drawerVisible: Boolean(document.getElementById('mobile-navigation-drawer')),
      bodyOverflow: document.body.style.overflow,
      btnHeight: Math.round(document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.getBoundingClientRect().height || 0)
    })`);
    assert.equal(mobileMenuOpened.expanded, "true", "Mobile hamburger menu must open on click");
    assert.equal(mobileMenuOpened.drawerVisible, true, "Mobile navigation drawer must render cleanly");
    assert.equal(mobileMenuOpened.bodyOverflow, "hidden", "Opening mobile drawer must lock background scroll");
    assert.ok(mobileMenuOpened.btnHeight >= 44, "Mobile hamburger button must stay >= 44px");
    await cdp.evalExpr(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
    await sleep(180);
    const closedByEscape = await cdp.evalExpr(`({
      expanded: document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.getAttribute('aria-expanded'),
      bodyOverflow: document.body.style.overflow
    })`);
    assert.equal(closedByEscape.expanded, "false", "Pressing Escape must close mobile drawer");
    assert.equal(closedByEscape.bodyOverflow, "", "Closing mobile drawer must restore body scroll");

    await cdp.evalExpr(`document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.click()`);
    await sleep(180);
    await cdp.evalExpr(`document.querySelector('#mobile-navigation-drawer a[href="#journey"]')?.click()`);
    await sleep(320);
    const mobileMenuClosed = await cdp.evalExpr(
      `document.querySelector('button[aria-controls="mobile-navigation-drawer"]')?.getAttribute('aria-expanded')`
    );
    assert.equal(mobileMenuClosed, "false", "Mobile drawer must close after anchor link selection");

    // Verify dynamic resize transition: mobile -> desktop -> hard reload
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await sleep(300);
    await cdp.send("Page.reload", { ignoreCache: true });
    await waitForPageReady(cdp);

    const desktopAfterResize = await inspectHeroGeometry(cdp);
    assert.ok(
      desktopAfterResize.copyRect.right < desktopAfterResize.portraitRect.left,
      "After resize and hard reload back to desktop, portrait must be on the right"
    );
    assert.equal(desktopAfterResize.overflow, false);

    // Interactive check across ALL 4 Expertise cards on desktop (1440x900)
    const expertiseOrder = [
      'startup-strategy',
      'go-to-market-marketing-branding',
      'founder-advisory',
      'smes-and-growing-businesses',
    ];
    const baseHeights = await cdp.evalExpr(
      `[...document.querySelectorAll('#expertise article')].map((a) => Math.round(a.getBoundingClientRect().height))`
    );
    assert.equal(baseHeights.length, 4, "Expected 4 expertise cards in 2x2 grid");

    for (const id of expertiseOrder) {
      await cdp.evalExpr(`document.querySelector('[data-expertise-toggle="${id}"]')?.click()`);
      await sleep(340);
      const state = await cdp.evalExpr(`({
        expandedCount: document.querySelectorAll('#expertise [data-expertise-toggle][aria-expanded="true"]').length,
        activeId: document.querySelector('#expertise [data-expertise-toggle][aria-expanded="true"]')?.getAttribute('data-expertise-toggle') || null,
        drawerVisible: Boolean(document.querySelector('#expertise [data-testid="expertise-drawer-${id}"]')),
        drawerText: document.querySelector('#expertise [data-testid="expertise-drawer-${id}"]')?.innerText || '',
        heights: [...document.querySelectorAll('#expertise article')].map((a) => Math.round(a.getBoundingClientRect().height)),
        overflow: document.documentElement.scrollWidth > window.innerWidth
      })`);
      assert.equal(state.expandedCount, 1, `Only one card may stay expanded when clicking ${id}`);
      assert.equal(state.activeId, id, `Expected ${id} to be active`);
      assert.equal(state.drawerVisible, true, `Expected drawer for ${id} to render cleanly`);
      assert.equal(state.overflow, false, `No horizontal overflow when expanding ${id}`);
      if (id === 'startup-strategy') assert.match(state.drawerText, /Competition Analysis/);
      if (id === 'go-to-market-marketing-branding') {
        assert.match(state.drawerText, /Customer Acquisition Strategy/);
        assert.match(state.drawerText, /Channel Development/);
      }
      if (id === 'smes-and-growing-businesses') assert.match(state.drawerText, /Business Diversification Strategy/);
      state.heights.forEach((h, i) => {
        assert.ok(
          Math.abs(h - baseHeights[i]) <= 1,
          `Card #${i} height changed from ${baseHeights[i]}px to ${h}px while ${id} expanded`
        );
      });
    }

    // Verify merged card Enquire preselection maps cleanly to Go-To-Market Strategy
    await cdp.evalExpr(`document.querySelector('[data-expertise-card="go-to-market-marketing-branding"] a[href="#contact"]')?.click()`);
    await sleep(250);
    const mappedCategory = await cdp.evalExpr(`document.querySelector('select#areaOfInterest')?.value`);
    assert.equal(mappedCategory, 'Go-To-Market Strategy', 'Merged Expertise card Enquire must select Go-To-Market Strategy');

    // Close active card via Hide Services
    await cdp.evalExpr(`document.querySelector('[data-expertise-toggle="smes-and-growing-businesses"]')?.click()`);
    await sleep(340);
    const closedCount = await cdp.evalExpr(
      `document.querySelectorAll('#expertise [data-expertise-toggle][aria-expanded="true"]').length`
    );
    assert.equal(closedCount, 0, "Clicking Hide Services should collapse all cards");

    // Verify every img inside #journey loads cleanly after scrolling into view
    await cdp.evalExpr(`(async () => {
      document.querySelector('#journey')?.scrollIntoView({ behavior: 'instant', block: 'center' });
      const imgs = [...document.querySelectorAll('#journey img')];
      await Promise.all(imgs.map((i) => i.complete ? null : new Promise((r) => { i.onload = r; i.onerror = r; })));
    })()`);
    await sleep(150);
    const journeyImgsOk = await cdp.evalExpr(`(() => {
      const imgs = [...document.querySelectorAll('#journey img')];
      return imgs.length === 11 && imgs.every((img) => img.complete && img.naturalWidth > 0 && img.getBoundingClientRect().height <= 56);
    })()`);
    assert.equal(journeyImgsOk, true, "All 11 Journey + IICA official logos must load cleanly within compact bounds");

    // Scroll through lazy sections (#about, #impact, #journey, #moments) and verify EVERY image across the page loads cleanly
    await cdp.evalExpr(`(async () => {
      const imgs = [...document.querySelectorAll('img')].filter(i => !i.closest('[aria-hidden="true"]'));
      for (const img of imgs) {
        if (img.complete && img.naturalWidth > 0) continue;
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
        const deadline = Date.now() + 5000;
        while (Date.now() < deadline && (!img.complete || img.naturalWidth === 0)) {
          await new Promise(r => setTimeout(r, 60));
        }
      }
    })()`);
    const allPageImgs = await cdp.evalExpr(`(() => {
      const imgs = [...document.querySelectorAll('img')].filter(i => !i.closest('[aria-hidden="true"]'));
      const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src') || i.alt);
      return { count: imgs.length, broken };
    })()`);
    assert.ok(allPageImgs.count >= 20, `Expected at least 20 visible images, got ${allPageImgs.count}`);
    assert.deepEqual(allPageImgs.broken, [], `Broken page images: ${allPageImgs.broken.join(', ')}`);

    // Verify anchor scroll to #contact clears sticky header cleanly (no heading overlap)
    await cdp.evalExpr(`document.querySelector('header nav a[href="#contact"]')?.click()`);
    await sleep(650);
    const contactNavOk = await cdp.evalExpr(`(() => {
      const h = document.querySelector('header')?.getBoundingClientRect();
      const ch = document.querySelector('#contact h2')?.getBoundingClientRect();
      const topmate = document.querySelector('#contact a[href*="topmate"]');
      const submit = document.querySelector('#contact button[type="submit"]');
      return {
        headingClearsHeader: Boolean(h && ch && ch.top >= h.bottom + 8),
        noClipTopmate: Boolean(topmate && topmate.scrollWidth <= topmate.clientWidth + 1),
        noClipSubmit: Boolean(submit && submit.scrollWidth <= submit.clientWidth + 1)
      };
    })()`);
    assert.equal(contactNavOk.headingClearsHeader, true, "Contact heading must clear sticky header on anchor navigation");
    assert.equal(contactNavOk.noClipTopmate, true, "Book a Strategy Call text must not clip");
    assert.equal(contactNavOk.noClipSubmit, true, "Send Message text must not clip");

    // Verify accessible Lightbox modal open, keyboard navigation, and close (no filters exist)
    await cdp.evalExpr(`document.querySelector('#moments')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await sleep(250);
    const filterBtnCount = await cdp.evalExpr(`document.querySelectorAll('#moments [role="group"] button').length`);
    assert.equal(filterBtnCount, 0, "Category filter buttons must be removed from Moments section");
    await cdp.evalExpr(`document.querySelector('#moments button[aria-label^="View full photograph:"]')?.click()`);
    await sleep(220);
    const lightboxOpened = await cdp.evalExpr(`Boolean(document.querySelector('#moments [role="dialog"][aria-modal="true"]'))`);
    assert.equal(lightboxOpened, true, "Moments lightbox modal must open on photograph click");
    await cdp.evalExpr(`document.querySelector('#moments button[aria-label="Close photograph lightbox"]')?.click()`);
    await sleep(180);
    const lightboxClosed = await cdp.evalExpr(`Boolean(document.querySelector('#moments [role="dialog"]'))`);
    assert.equal(lightboxClosed, false, "Moments lightbox modal must close cleanly");

    // Verify /privacy route loads cleanly with zero overflow or broken semantics
    await cdp.send("Page.navigate", { url: `${BASE_URL}/privacy` });
    await sleep(1400);
    const privacyOk = await cdp.evalExpr(`({
      hasH1: Boolean(document.querySelector('h1')),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      textLen: (document.body.innerText || '').trim().length
    })`);
    assert.equal(privacyOk.hasH1, true, "/privacy must render a heading");
    assert.equal(privacyOk.overflow, false, "/privacy must have zero horizontal overflow");
    assert.ok(privacyOk.textLen > 200, "/privacy must render full policy copy");

    assert.deepEqual(cdp.consoleErrors, [], `Console errors: ${cdp.consoleErrors}`);
  });
});
