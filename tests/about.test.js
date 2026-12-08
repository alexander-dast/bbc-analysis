const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, PAGES } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("about.html explains the labels and lists every glossary term", async () => {
  const page = await openPage(browser, srv.base, "about.html");
  const r = await page.evaluate(() => ({ labels: document.querySelectorAll("#labels .badge.conf").length,
    terms: document.querySelectorAll("#gloss-list dt").length, n: GLOSSARY.length }));
  assert.equal(r.labels, 5);
  assert.equal(r.terms, r.n);
  await page.close();
});

test("every page's footer links to the About page", async () => {
  for (const p of PAGES.filter((f) => f !== "about.html")) {
    const page = await openPage(browser, srv.base, p);
    assert.ok(await page.$('footer a[href^="about.html"]'), p);
    await page.close();
  }
});

test("the first use of a term is explained on tap, once per page", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  await page.waitForSelector("main button.gl", { timeout: 5000 });
  const ids = await page.$$eval("main button.gl", (bs) => bs.map((b) => b.getAttribute("data-gl")));
  assert.equal(new Set(ids).size, ids.length, "each term marked once");
  const b = page.locator("main button.gl").first();
  await b.scrollIntoViewIfNeeded();
  await b.click();
  assert.equal(await b.getAttribute("aria-expanded"), "true");
  assert.ok(await page.isVisible(".gl-pop"));
  assert.match(await page.textContent(".gl-pop"), /All terms/);
  await page.keyboard.press("Escape");
  assert.equal(await page.isVisible(".gl-pop"), false);
  await page.close();
});

test("glossary terms never land inside headings, links or buttons", async () => {
  for (const p of ["index.html", "money.html", "competition.html", "accountability.html"]) {
    const page = await openPage(browser, srv.base, p);
    await page.waitForTimeout(900);
    const bad = await page.$$eval("button.gl", (bs) => bs.filter((b) => b.parentElement.closest("h1,h2,h3,a,button,summary")).length);
    assert.equal(bad, 0, p);
    await page.close();
  }
});
