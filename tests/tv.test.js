const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

/* Remote photos are not fetched in tests: they would make the suite depend on Wikimedia */
async function tvPage(hash, opts) {
  const page = await openPage(browser, srv.base, "tv.html" + (hash ? "#" + hash : ""), opts);
  return page;
}
async function noRemote(page) { await page.route(/upload\.wikimedia\.org/, (r) => r.abort()); }

test("every photo has a credit, a licence and a page on Commons", async () => {
  const page = await tvPage();
  const bad = await page.evaluate(() => Object.entries(window.ART).filter(([k, a]) =>
    !a.src || !a.author || !a.licence || !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(a.page) ||
    !/^(CC0|CC BY|Public domain|OGL|KOGL)/.test(a.licence) || (a.src.startsWith("http") && !a.src.startsWith("https://upload.wikimedia.org/"))).map(([k]) => k));
  assert.deepEqual(bad, []);
  const n = await page.evaluate(() => Object.keys(window.ART).length);
  assert.ok(n >= 150, "photos: " + n);
  assert.equal(await page.locator("#credits li").count(), n);
  await page.close();
});

test("tiles load photos lazily, and aliases share a photo", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await noRemote(page);
  await page.goto(srv.base + "/tv.html?bbc=on", { waitUntil: "load" });
  const waiting = await page.$$eval(".tile .art[data-bg]", (els) => els.filter((e) => !/url\(/.test(e.style.background)).length);
  assert.ok(waiting > 50, "far-off tiles wait: " + waiting);
  const sameAsGavin = await page.evaluate(() => window.ART_ALIAS["Gavin and Stacey"] === "Gavin & Stacey");
  assert.ok(sameAsGavin);
  await page.close();
});

test("a show's dialog has share buttons and a shared show link opens it", async () => {
  const ctx = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  await noRemote(page);
  await page.goto(srv.base + "/tv.html?bbc=off", { waitUntil: "load" });
  await page.locator("#y2025 .tile .poster").first().click();
  assert.ok(await page.locator("#detail").isVisible());
  await page.click('#d-share [data-d-act="link"]');
  const url = await page.evaluate(() => navigator.clipboard.readText());
  const title = (await page.locator("#d-title").textContent()).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  assert.ok(url.endsWith("tv.html?bbc=off#show-2025-" + title), url);
  assert.match(await page.locator("#d-share-msg").textContent(), /Link copied/);
  await ctx.close();

  const page2 = await tvPage("show-1996-only-fools-and-horses", { width: 390 });
  await page2.waitForSelector("#detail[open]");
  assert.equal(await page2.locator("#d-title").textContent(), "Only Fools and Horses");
  assert.match(await page2.locator("#d-credit").textContent(), /Wikimedia Commons/);
  await page2.close();
});

test("cards: a year, a show and the summary each have their own spec, following the switch", async () => {
  const page = await tvPage();
  const on = await page.evaluate(() => ({ y: window.CardSpecs.y2025(true), s: window.CardSpecs["show-2025-the-celebrity-traitors"](true), all: window.CardSpecs.summary(true) }));
  const off = await page.evaluate(() => ({ y: window.CardSpecs.y2025(false), s: window.CardSpecs["show-2025-the-celebrity-traitors"](false) }));
  assert.match(on.y.figure, /^\d+ of 10$/);
  assert.match(on.y.body, /involved the BBC/);
  assert.match(off.y.body, /untouched/);
  assert.equal(on.s.title, "The Celebrity Traitors");
  assert.match(off.s.body, /With BBC funding off/);
  assert.ok(on.s.image && /Wikimedia Commons/.test(on.s.image.credit), "show card carries its photo and credit");
  assert.match(on.all.figure, /^\d+ of \d+$/);
  await page.close();
});

test("the year rows and the summary get share buttons; the summary's image card opens", async () => {
  const page = await tvPage();
  await noRemote(page);
  assert.ok(await page.locator("#y2025 .row-head .share-btn").count() === 1);
  await page.click("#summary-share .share-btn");
  await page.click('.share-menu [data-act="card"]');
  await page.waitForSelector(".card-dlg[open]");
  assert.match(await page.locator("#card-dlg-h").textContent(), /yearly top-10/);
  await page.close();
});
