const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("accountability.html has its sections in order", async () => {
  const page = await openPage(browser, srv.base, "accountability.html");
  const ids = await page.$$eval("main > section[id]", (s) => s.map((e) => e.id));
  assert.deepEqual(ids, ["complaints", "rulings", "failures", "studies", "public", "honest"]);
  await page.close();
});

test("every study row has a source link and a source-type badge", async () => {
  const page = await openPage(browser, srv.base, "accountability.html");
  const rows = await page.$$eval("#study-rows tr", (rs) => rs.map((r) => ({
    f: r.getAttribute("data-f"), link: !!r.querySelector("a[href^='https://']"),
    badge: (r.querySelector(".badge.conf") || {}).className || "" })));
  assert.ok(rows.length >= 6);
  for (const r of rows) {
    assert.ok(r.link, "row without a source");
    assert.ok(r.badge.includes("conf-" + r.f), `filter tag ${r.f} doesn't match badge ${r.badge}`);
  }
  await page.close();
});

test("studies filter hides other rows and keeps the choice in the URL", async () => {
  const page = await openPage(browser, srv.base, "accountability.html");
  await page.click('#study-filter button[data-f="advocacy"]');
  const vis = await page.$$eval("#study-rows tr", (rs) => rs.filter((r) => !r.hidden).map((r) => r.getAttribute("data-f")));
  assert.ok(vis.length > 0 && vis.every((f) => f === "advocacy"));
  assert.match(page.url(), /studies=advocacy/);
  await page.close();
});

test("switching off shows the 'without the BBC' box and changes the state line", async () => {
  const on = await openPage(browser, srv.base, "accountability.html", { bbc: "on" });
  assert.equal(await on.isVisible("#complaints .verdict-box"), false);
  const lineOn = await on.textContent("#state-line");
  await on.close();
  const off = await openPage(browser, srv.base, "accountability.html", { bbc: "off" });
  assert.equal(await off.isVisible("#complaints .verdict-box"), true);
  assert.notEqual(await off.textContent("#state-line"), lineOn);
  await off.close();
});
