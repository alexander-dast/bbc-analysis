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
    const btn = page.locator('.nav-btn[aria-controls="nav-get"]');
    await btn.click();
    assert.equal(await btn.getAttribute("aria-expanded"), "true");
    assert.ok(await page.locator("#nav-get a[href^='tv.html']").isVisible(), "panel visible at " + width);
    await page.keyboard.press("Escape");
    assert.equal(await btn.getAttribute("aria-expanded"), "false");
    await btn.click();
    await page.mouse.click(5, 800);
    assert.ok(await page.locator("#nav-get").isHidden());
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
  /* A card with a photo redraws once the photo loads, so wait for each size rather than reading the canvas straight away. */
  for (const [k, wh] of [["square", "1080x1080"], ["portrait", "1080x1350"], ["story", "1080x1920"]]) {
    await page.click(`.card-dlg [data-size="${k}"]`);
    await page.waitForFunction((wh) => { const c = document.querySelector(".card-dlg canvas"); return c.width + "x" + c.height === wh; }, wh, { timeout: 5000 });
  }
  await page.waitForFunction(() => { const a = document.querySelector('.card-dlg [data-act="download"]'); return /^blob:/.test(a.href) && /-story\.png$/.test(a.getAttribute("download") || ""); });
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

test("image cards: colour themes, and data pictures for the receipt and the map", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  await page.click("#receipt .sec-head .share-btn");
  await page.click('.share-menu [data-act="card"]');
  await page.waitForSelector(".card-dlg[open]");
  assert.equal(await page.evaluate(() => Cards.spec("receipt", "x").viz.type), "stack");
  for (const t of ["white", "black", "red", "auto"]) {
    await page.click(`.card-dlg [data-theme="${t}"]`);
    assert.equal(await page.$eval(`.card-dlg [data-theme="${t}"]`, (b) => b.getAttribute("aria-pressed")), "true");
  }
  /* white theme: top-left of the content area is white, not red */
  await page.click('.card-dlg [data-theme="white"]');
  const px = await page.$eval(".card-dlg canvas", (c) => Array.from(c.getContext("2d").getImageData(30, 400, 1, 1).data));
  assert.ok(px[0] > 220 && px[1] > 220 && px[2] > 220, "white background: " + px);
  await page.close();
  const loc = await browser.newPage();
  await loc.goto(srv.base + "/locations.html?bbc=on&nation=wales", { waitUntil: "load" });
  const s = await loc.evaluate(() => { window.Share.card("map", "x"); return new Promise((r) => setTimeout(() => r(Cards.spec("map", "x")), 300)); });
  assert.equal(s.viz.type, "map");
  assert.equal(s.viz.nation, "wales");
  assert.ok(s.viz.pins.length > 10);
  await loc.close();
});

test("money: the receipt switches between per year, month, week and day", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  assert.match(await page.locator(".unit-total").textContent(), /£180\.00 a year/);
  await page.click('.unit-ctl [data-per="day"]');
  assert.match(await page.locator(".unit-total").textContent(), /49\.3p a day/);
  assert.match(page.url(), /per=day/);
  await page.close();
});

test("landing: What goes dark can be filtered by replacement", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  const total = await page.$$eval("#dark-grid .dtile", (t) => t.length);
  await page.click('.dark-filter [data-repl="none"]');
  const shown = await page.$$eval("#dark-grid .dtile", (t) => t.filter((x) => !x.hidden).length);
  assert.ok(shown > 0 && shown < total);
  assert.ok(await page.$$eval("#dark-grid .dtile:not([hidden])", (t) => t.every((x) => x.classList.contains("repl-none"))));
  assert.match(page.url(), /dark=none/);
  await page.close();
});

test("image cards draw spec.image as a photo banner when a page provides one", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  await page.evaluate(() => { window.CardSpecs = window.CardSpecs || {}; window.CardSpecs.day = () => ({ kicker: "Test", title: "Photo card", body: "", source: "", image: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGOQizqBFTEMLQkAGBlQATpZBa0AAAAASUVORK5CYII=", credit: "Photo credit" } }); });
  await page.click("#day .sec-head .share-btn");
  await page.click('.share-menu [data-act="card"]');
  await page.waitForSelector(".card-dlg[open]");
  await page.waitForFunction(() => /^blob:/.test(document.querySelector('.card-dlg [data-act="download"]').href));
  /* the banner under the masthead is the photo, so it isn't the flat red of the background */
  const px = await page.$eval(".card-dlg canvas", (c) => Array.from(c.getContext("2d").getImageData(540, 200, 1, 1).data));
  assert.ok(!(px[0] > 150 && px[1] < 60 && px[2] < 60), "photo drawn: " + px);
  await page.close();
});
