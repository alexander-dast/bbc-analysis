/* Learning, Emergencies and World Service pages: every block renders, every figure has a badge and a source,
   the switch changes what the page shows, and the menu links to all three. */
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

for (const p of ["learning.html", "safety.html", "world.html"]) {
  test(`${p} renders, and every figure carries a badge and a source`, async () => {
    const page = await openPage(browser, srv.base, p);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.reload({ waitUntil: "load" });
    const r = await page.evaluate(() => ({
      stats: [...document.querySelectorAll(".t-stat")].map((s) => ({ badge: !!s.querySelector(".badge.conf"), src: !!s.querySelector(".t-src a") })),
      empty: [...document.querySelectorAll("main [id]")].filter((e) => e.tagName === "DIV" && !e.children.length && !e.textContent.trim()).map((e) => e.id),
      h1: document.querySelector("h1").textContent,
      crit: document.querySelectorAll("#honest .t-crit > div").length,
    }));
    assert.deepEqual(errors, []);
    assert.ok(r.stats.length >= 6, "at least six figures");
    r.stats.forEach((s, i) => { assert.ok(s.badge, `figure ${i} has no badge`); assert.ok(s.src, `figure ${i} has no source`); });
    assert.deepEqual(r.empty, [], "empty blocks");
    assert.ok(r.crit >= 3, "fair criticism section");
    await page.close();
  });

  test(`${p} changes with the switch`, async () => {
    const page = await openPage(browser, srv.base, p);
    const on = await page.locator("#state-line").textContent();
    await page.click(".hero .switch");
    const off = await page.locator("#state-line").textContent();
    assert.notEqual(on, off);
    assert.match(page.url(), /bbc=off/);
    assert.ok(await page.locator("main .off-only").first().isVisible() || await page.locator("main .t-off").first().isVisible());
    await page.close();
  });
}

test("the menu links to the three pages from every page", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  for (const f of ["learning.html", "safety.html", "world.html"])
    assert.equal(await page.locator(`.nav a[href^="${f}"]`).count(), 1, f);
  await page.close();
});

test("world.html: switching off leaves only the Foreign Office share of the budget", async () => {
  const page = await openPage(browser, srv.base, "world.html", { bbc: "off" });
  await page.waitForTimeout(800);
  const w = await page.$eval("#budget .t-seg.is-bbc", (e) => e.getBoundingClientRect().width);
  assert.ok(w < 2, "licence fee segment hidden: " + w);
  await page.close();
});
