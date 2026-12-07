const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, hasSideScroll, PAGES } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

for (const w of [320, 390]) for (const p of PAGES) for (const s of ["on", "off"]) {
  test(`${p} at ${w}px (${s}) has no sideways scroll`, async () => {
    const page = await openPage(browser, srv.base, p, { width: w, bbc: s });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.equal(await hasSideScroll(page), false, `scrollWidth ${sw}`);
    await page.close();
  });
}

test("section headings clear the sticky header after a jump link", async () => {
  const page = await openPage(browser, srv.base, "index.html#honest", { width: 390 });
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => ({
    h: document.querySelector("#honest h2").getBoundingClientRect().top,
    hdr: document.querySelector(".topbar").getBoundingClientRect().bottom,
  }));
  assert.ok(r.h >= r.hdr - 1, `heading top ${r.h} under header bottom ${r.hdr}`);
  await page.close();
});
