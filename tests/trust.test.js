const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("trust.html has its sections in order", async () => {
  const page = await openPage(browser, srv.base, "trust.html");
  const ids = await page.$$eval("main > section[id]", (s) => s.map((e) => e.id));
  assert.deepEqual(ids, ["gap", "why", "works", "balance", "depth", "letters", "funds", "fixes", "honest"]);
  const jump = await page.$$eval(".jump a", (as) => as.map((a) => a.getAttribute("href").slice(1)));
  assert.deepEqual(jump, ids, "On this page links match the sections");
  await page.close();
});

test("every evidence card has a source link, a badge and a filter tag", async () => {
  const page = await openPage(browser, srv.base, "trust.html");
  const cards = await page.$$eval("#ev-cards .ev", (cs) => cs.map((c) => ({
    f: c.getAttribute("data-f"), link: !!c.querySelector("a[href^='https://']"), badge: !!c.querySelector(".badge.conf") })));
  assert.ok(cards.length >= 5);
  const tags = await page.$$eval("#ev-filter button", (bs) => bs.map((b) => b.getAttribute("data-f")));
  for (const c of cards) {
    assert.ok(c.link && c.badge, "card without a source or badge");
    assert.ok(tags.includes(c.f), `no filter button for ${c.f}`);
  }
  await page.close();
});

test("evidence filter hides other cards and keeps the choice in the URL", async () => {
  const page = await openPage(browser, srv.base, "trust.html");
  await page.click('#ev-filter button[data-f="works"]');
  const vis = await page.$$eval("#ev-cards .ev", (cs) => cs.filter((c) => !c.hidden).map((c) => c.getAttribute("data-f")));
  assert.ok(vis.length > 0 && vis.every((f) => f === "works"));
  assert.match(page.url(), /evidence=works/);
  await page.close();
});

test("each of the five fixes opens to show its catch", async () => {
  const page = await openPage(browser, srv.base, "trust.html", { width: 390 });
  const n = await page.$$eval(".fixes details", (d) => d.length);
  assert.equal(n, 5);
  await page.click(".fixes details:first-child summary");
  assert.match(await page.textContent(".fixes details:first-child .fx"), /The catch/);
  await page.close();
});

test("switching off shows the 'without the BBC' box and changes the state line", async () => {
  const on = await openPage(browser, srv.base, "trust.html", { bbc: "on" });
  assert.equal(await on.isVisible("#gap .verdict-box"), false);
  const lineOn = await on.textContent("#state-line");
  await on.close();
  const off = await openPage(browser, srv.base, "trust.html", { bbc: "off" });
  assert.equal(await off.isVisible("#gap .verdict-box"), true);
  assert.notEqual(await off.textContent("#state-line"), lineOn);
  await off.close();
});
