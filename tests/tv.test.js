const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

async function tvPage(hash, opts) {
  const page = await openPage(browser, srv.base, "tv.html" + (hash ? "#" + hash : ""), opts);
  return page;
}

test("every tile is a title card: show colour, platform strip and the name, with no photos", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const remote = [];
  page.on("request", (r) => { if (!r.url().startsWith(srv.base)) remote.push(r.url()); });
  await page.goto(srv.base + "/tv.html?bbc=on", { waitUntil: "load" });
  const bad = await page.$$eval(".tile .poster", (ps) => ps.filter((p) => {
    const art = p.querySelector(".art"), acc = p.querySelector(".acc"), tt = p.querySelector(".tt");
    return !art || /url\(/.test(art.style.background) || !/linear-gradient/.test(art.style.background) || !acc || !acc.style.background || !tt || !tt.textContent.trim();
  }).length);
  assert.equal(bad, 0);
  assert.equal(await page.locator("#credits, #d-credit, #hero-credit").count(), 0);
  assert.equal(await page.evaluate(() => typeof window.ART), "undefined");
  assert.deepEqual(remote, []);
  /* the same show keeps its colour across years; streamers and channels get their own strip */
  const ado = await page.$$eval(".tile .poster", (ps) => [...new Set(ps.filter((p) => /^Adolescence/.test(p.querySelector(".tt").textContent)).map((p) => p.querySelector(".art").style.background))].length);
  assert.equal(ado, 1);
  const strips = await page.$$eval("#y2025 .tile .acc", (a) => new Set(a.map((x) => x.style.background)).size);
  assert.ok(strips >= 3, "strip colours in 2025: " + strips);
  await page.close();
});

test("long titles fit their card without breaking a word", async () => {
  const page = await openPage(browser, srv.base, "tv.html", { width: 390 });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.$$eval(".tile .tt", (ts) => ts.filter((t) => t.scrollWidth > t.clientWidth + 1).map((t) => t.textContent));
  assert.deepEqual(over, []);
  await page.close();
});

test("a show's dialog has share buttons and a shared show link opens it", async () => {
  const ctx = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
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
  assert.match(await page2.locator("#d-art .tt").textContent(), /Only Fools and Horses/);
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
  assert.ok(!on.s.image, "show cards carry no photo");
  assert.match(on.all.figure, /^\d+ of \d+$/);
  await page.close();
});

test("the year rows and the summary get share buttons; the summary's image card opens", async () => {
  const page = await tvPage();
  assert.ok(await page.locator("#y2025 .row-head .share-btn").count() === 1);
  await page.click("#summary-share .share-btn");
  await page.click('.share-menu [data-act="card"]');
  await page.waitForSelector(".card-dlg[open]");
  assert.match(await page.locator("#card-dlg-h").textContent(), /yearly top-10/);
  await page.close();
});
