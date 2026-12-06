import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("scripts/playwright-out");
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function inspect(label, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  const metrics = await page.evaluate(() => {
    const main = document.querySelector("main");
    const root = document.querySelector("body > div");
    const h1 = document.querySelector("h1");
    const pills = [...document.querySelectorAll("a.rounded-full, button.rounded-full, [data-pill], [class*='pill']")];
    const allButtons = [...document.querySelectorAll("a, button")].filter(
      (el) => /rounded-full|pill|chat/i.test(el.className) || /deploy|doc|chat|about|work|contact/i.test(el.textContent || "")
    );

    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName,
        text: (el.textContent || "").trim().slice(0, 80),
        className: el.className?.toString?.().slice(0, 160) || "",
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
        padding: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
        margin: `${cs.marginTop} ${cs.marginRight} ${cs.marginBottom} ${cs.marginLeft}`,
        gap: cs.gap,
      };
    };

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const overflowX = document.documentElement.scrollWidth > vw + 1;
    const overflowY = document.documentElement.scrollHeight > vh + 1;

    return {
      title: document.title,
      viewport: { w: vw, h: vh },
      scroll: {
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
        overflowX,
        overflowY,
      },
      root: box(root),
      main: box(main),
      h1: box(h1),
      roundedPills: pills.map(box),
      candidatePills: allButtons.map(box),
      bodyTextSample: document.body.innerText.slice(0, 500),
    };
  });

  // Click each rounded-full CTA and verify navigation / response
  const clickResults = [];
  const pillLocators = page.locator("a.rounded-full");
  const count = await pillLocators.count();
  for (let i = 0; i < count; i++) {
    const pill = pillLocators.nth(i);
    const text = ((await pill.textContent()) || "").trim();
    const href = await pill.getAttribute("href");
    const box = await pill.boundingBox();
    const visible = await pill.isVisible();
    const enabled = await pill.isEnabled();

    // Soft click without leaving page permanently for external links
    let clickOk = false;
    let error = null;
    try {
      const [popup] = await Promise.all([
        page.waitForEvent("popup", { timeout: 2500 }).catch(() => null),
        pill.click({ modifiers: [], timeout: 3000 }),
      ]);
      if (popup) {
        await popup.waitForLoadState("domcontentloaded").catch(() => {});
        clickOk = true;
        await popup.close().catch(() => {});
      } else {
        // same-tab nav
        clickOk = true;
        await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
      }
    } catch (e) {
      error = String(e.message || e);
    }

    clickResults.push({ text, href, visible, enabled, box, clickOk, error });
  }

  await page.screenshot({
    path: path.join(OUT, `${label}.png`),
    fullPage: true,
  });

  await context.close();
  return { label, viewport, metrics, clickResults };
}

const desktop = await inspect("desktop", { width: 1440, height: 900 });
const mobile = await inspect("mobile", { width: 390, height: 844 });

console.log(JSON.stringify({ desktop, mobile }, null, 2));
await browser.close();
