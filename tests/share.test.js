const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, PAGES } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("menu groups open on click, close on Escape and outside click", async () => {
  for (const width of [1280, 390]) {
    const page = await openPage(browser, srv.base, "money.html", { width });
    const btn = page.locator('.nav-btn[aria-controls="nav-culture"]');
    await btn.click();
    assert.equal(await btn.getAttribute("aria-expanded"), "true");
    assert.ok(await page.locator("#nav-culture a[href^='tv.html']").isVisible(), "panel visible at " + width);
    await page.keyboard.press("Escape");
    assert.equal(await btn.getAttribute("aria-expanded"), "false");
    await btn.click();
    await page.mouse.click(5, 800);
    assert.ok(await page.locator("#nav-culture").isHidden());
    await page.close();
  }
});

test("every page's sections get a share button; tapping one copies a link with the state and #id", async () => {
  for (const p of PAGES) {
    const page = await openPage(browser, srv.base, p);
    const n = await page.$$eval("main section[id] > .wrap", (ws) => ws.filter((w) => w.querySelector(":scope > h2, :scope > .sec-head")).length);
    const b = await page.$$eval("main section[id] > .wrap > .sec-head .share-btn", (x) => x.length);
    assert.equal(b, n, p);
    await page.close();
  }
  const ctx = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  await page.goto(srv.base + "/money.html?bbc=off", { waitUntil: "load" });
  await page.click('#receipt .share-btn');
  await page.click('.share-menu [data-act="link"]');
  const url = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(url, /money\.html\?bbc=off#receipt$/);
  assert.ok(await page.locator(".share-toast.show").isVisible());
  await ctx.close();
});

test("a shared link to a tile opens it and scrolls to it", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  const id = await page.$eval("#dark-grid details:nth-child(7)", (t) => t.id);
  await page.close();
  const page2 = await browser.newPage({ viewport: { width: 390, height: 800 } });
  await page2.goto(srv.base + "/index.html?bbc=on#" + id, { waitUntil: "load" });
  await page2.waitForTimeout(400);
  const st = await page2.evaluate((id) => { const t = document.getElementById(id); return { open: t.open, top: t.getBoundingClientRect().top }; }, id);
  assert.ok(st.open, "tile opened");
  assert.ok(st.top >= 0 && st.top < 300, "tile scrolled into view: " + st.top);
  await page2.close();
});

test("locations: picking a nation dims other sites, shows a card and goes in the URL", async () => {
  const page = await openPage(browser, srv.base, "locations.html");
  await page.click('#nation-filter button[data-nation="scotland"]');
  assert.ok(await page.locator("#nation-card").isVisible());
  assert.match(await page.locator("#nation-card h3").textContent(), /Scotland/);
  assert.match(page.url(), /nation=scotland/);
  const dimmed = await page.$$eval("#uk-map .pin", (ps) => ps.filter((p) => p.classList.contains("dim")).length);
  assert.ok(dimmed > 0);
  const page2 = await browser.newPage();
  await page2.goto(srv.base + "/locations.html?bbc=on&nation=wales&site=roath", { waitUntil: "load" });
  assert.match(await page2.locator("#nation-card h3").textContent(), /Wales/);
  assert.match(await page2.locator("#loc-panel h3").textContent(), /Roath Lock/);
  await page.close(); await page2.close();
});

test("cost-per-hour slider updates and handles zero", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  assert.match(await page.locator("#calc-out").textContent(), /12p an hour/);
  await page.locator("#calc-hours").fill("0");
  assert.match(await page.locator("#calc-out").textContent(), /nothing you use/);
  await page.close();
});

test("image cards: the share menu makes a card in three sizes that follows the switch", async () => {
  const page = await openPage(browser, srv.base, "index.html", { bbc: "off", width: 390 });
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  await page.click("#dark-grid details:nth-child(1) summary");
  await page.click("#dark-grid details:nth-child(1) .share-btn");
  await page.click('.share-menu [data-act="card"]');
  await page.waitForSelector(".card-dlg[open]");
  const sizes = {};
  for (const k of ["square", "portrait", "story"]) {
    await page.click(`.card-dlg [data-size="${k}"]`);
    sizes[k] = await page.$eval(".card-dlg canvas", (c) => c.width + "x" + c.height);
  }
  assert.deepEqual(sizes, { square: "1080x1080", portrait: "1080x1350", story: "1080x1920" });
  await page.waitForFunction(() => /^blob:/.test(document.querySelector('.card-dlg [data-act="download"]').href));
  assert.match(await page.$eval(".card-dlg img", (i) => i.alt), /BBC funding off/);
  assert.match(await page.$eval('.card-dlg [data-act="download"]', (a) => a.getAttribute("download")), /^switch-off-.*-story\.png$/);
  /* the footer band is drawn: bottom-left pixel is black */
  const px = await page.$eval(".card-dlg canvas", (c) => Array.from(c.getContext("2d").getImageData(10, c.height - 10, 1, 1).data));
  assert.deepEqual(px.slice(0, 3), [0, 0, 0]);
  await page.keyboard.press("Escape");
  assert.equal(await page.$eval(".card-dlg", (d) => d.open), false);
  assert.deepEqual(errs, []);
  await page.close();
});

test("image cards work for a section on every page", async () => {
  for (const p of PAGES) {
    const page = await openPage(browser, srv.base, p);
    const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    const btn = page.locator("main .sec-head .share-btn").first();
    if (!(await btn.count())) { await page.close(); continue; }
    await btn.click();
    await page.click('.share-menu [data-act="card"]');
    await page.waitForSelector(".card-dlg[open]");
    assert.ok((await page.$eval(".card-dlg img", (i) => i.alt)).length > 20, p);
    assert.deepEqual(errs, [], p);
    await page.close();
  }
});
