const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

const PAGES = {
  "nations.html": { bars: "#lang-bars .hb", n: 4 },
  "appeals.html": { bars: "#cin-bars .vb", n: 8 },
  "history.html": { bars: "#fee-hist-bars .vb", n: 7 },
};

for (const [p, c] of Object.entries(PAGES)) {
  test(`${p} draws its chart, sources its sections and changes with the switch`, async () => {
    for (const s of ["on", "off"]) {
      const page = await openPage(browser, srv.base, p, { bbc: s });
      assert.equal(await page.$$eval(c.bars, (x) => x.length), c.n, `${p} ${s} bars`);
      // Every content section except the sources list links to at least one source.
      const unsourced = await page.$$eval("main section[id]:not(#sources)", (ss) => ss.filter((x) => !x.querySelector("a[href^='http'], a[href$='.html'], a[href*='.html#']")).map((x) => x.id));
      assert.deepEqual(unsourced, [], `${p} sections without a source`);
      const shown = await page.$eval(".state-line", (el) => [...el.children].filter((c) => getComputedStyle(c).display !== "none").map((c) => c.className));
      assert.deepEqual(shown, [s === "on" ? "on-only" : "off-only"], `${p} ${s} state line`);
      assert.equal(await page.$$eval("[aria-live]", (x) => x.length), 1, `${p} one live region`);
      await page.close();
    }
  });
}

test("nations.html gives S4C's settled figures, not an unverified one", async () => {
  const page = await openPage(browser, srv.base, "nations.html");
  const t = await page.evaluate(() => document.body.innerText);
  assert.match(t, /£88\.85m/);
  assert.match(t, /about £100m in 2026\/27/);
  await page.close();
});
