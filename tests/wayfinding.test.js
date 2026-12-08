const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, PAGES } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("every page has one page heading that says what the page is about", async () => {
  for (const p of PAGES) {
    const page = await openPage(browser, srv.base, p);
    await page.waitForTimeout(200);
    const h1s = await page.$$eval("h1", (hs) => hs.map((h) => h.textContent.trim()));
    assert.equal(h1s.length, 1, `${p} has ${h1s.length} h1s`);
    assert.ok(h1s[0].length > 10, `${p} h1 "${h1s[0]}"`);
    await page.close();
  }
});

test("Journalism and TV top 10s headings name the page, not the featured item", async () => {
  for (const [p, h] of [["news.html", "What has BBC journalism uncovered, and where has it failed?"], ["tv.html", "What has the UK watched since 1981?"]]) {
    const page = await openPage(browser, srv.base, p);
    assert.equal((await page.textContent("h1")).trim(), h);
    assert.ok((await page.textContent("#hero-title")).trim().length > 0, `${p} still shows a featured item`);
    await page.close();
  }
});

test("every topic page ends with Where next links and a way back to the landing page", async () => {
  for (const p of PAGES.filter((f) => f !== "index.html")) {
    const page = await openPage(browser, srv.base, p);
    const r = await page.evaluate(() => {
      const w = document.querySelector(".where-next");
      return w && { n: w.querySelectorAll(".wn-grid a").length, home: !!w.querySelector('a.wn-home[href^="index.html"]'),
        self: [...w.querySelectorAll("a")].some((a) => a.getAttribute("href").split("?")[0] === location.pathname.split("/").pop()),
        keep: [...w.querySelectorAll("a")].every((a) => /bbc=on/.test(a.getAttribute("href"))) };
    });
    assert.ok(r, `${p} has no Where next block`);
    assert.ok(r.n >= 2, `${p} has ${r.n} onward links`);
    assert.ok(r.home, `${p} has no link back to the landing page`);
    assert.ok(!r.self, `${p} links to itself`);
    assert.ok(r.keep, `${p} Where next links don't keep the switch state`);
    await page.close();
  }
});

test("pages with an On this page list keep it on screen and mark the current section", async () => {
  for (const w of [1280, 390]) {
    const page = await openPage(browser, srv.base, "money.html", { width: w });
    assert.equal(await page.isVisible(".onpage"), false, "bar hidden at the top");
    await page.evaluate(() => document.getElementById("payers").scrollIntoView({ block: "start" }));
    /* the page scrolls smoothly, so wait for it to arrive */
    await page.waitForFunction(() => Math.abs(document.getElementById("payers").getBoundingClientRect().top - parseFloat(getComputedStyle(document.getElementById("payers")).scrollMarginTop)) < 2, null, { timeout: 5000 });
    await page.waitForTimeout(150);
    assert.equal(await page.isVisible(".onpage"), true, `bar shown after scrolling at ${w}px`);
    assert.equal(await page.getAttribute('.onpage a[aria-current="location"]', "href"), "#payers");
    const r = await page.evaluate(() => ({ h: document.querySelector("#payers h2").getBoundingClientRect().top, bar: document.querySelector(".onpage").getBoundingClientRect().bottom }));
    assert.ok(r.h >= r.bar - 1, `heading ${r.h} hidden under bar ${r.bar} at ${w}px`);
    await page.close();
  }
});

test("TV decade links open the decade even when a filter hides it", async () => {
  const page = await openPage(browser, srv.base, "tv.html");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.click('#decades button:has-text("2020s")');
  assert.equal(await page.$("#y1999"), null);
  await page.click('.page-head .jump a[href="#y1999"]');
  await page.waitForTimeout(300);
  const top = await page.evaluate(() => document.getElementById("y1999").getBoundingClientRect().top);
  assert.ok(top >= 0 && top < 300, `1990s row at ${top}`);
  await page.close();
});

test("back to top appears after scrolling and returns to the top", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  assert.equal(await page.evaluate(() => document.querySelector(".to-top").classList.contains("show")), false);
  await page.evaluate(() => window.scrollTo(0, 5000));
  await page.waitForTimeout(250);
  await page.click(".to-top");
  await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 3000 });
  await page.close();
});

test("article pages show a reading time; the TV browser does not", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  assert.match(await page.textContent(".read-time"), /^About \d+ minutes? to read$/);
  await page.close();
  const tv = await openPage(browser, srv.base, "tv.html");
  assert.equal(await tv.$(".read-time"), null);
  await tv.close();
});

test("on phones the TV page opens at the latest decade, and a year link still opens everything", async () => {
  const page = await openPage(browser, srv.base, "tv.html", { width: 390 });
  assert.equal(await page.$("#y1999"), null, "older years start hidden on phones");
  assert.equal(await page.getAttribute('#decades button[aria-pressed="true"]', "aria-pressed"), "true");
  assert.match(await page.textContent('#decades button[aria-pressed="true"]'), /2020s/);
  await page.close();
  const linked = await openPage(browser, srv.base, "tv.html#y1990", { width: 390 });
  assert.ok(await linked.$("#y1990"), "a shared year link shows all years");
  await linked.close();
});

test("on phones each studio shows its big break, with its history one tap away", async () => {
  const page = await openPage(browser, srv.base, "studios.html", { width: 390 });
  const card = page.locator(".st").first();
  assert.equal(await card.locator(".st-shows").isVisible(), false);
  assert.ok(await card.locator(".st-brk").isVisible());
  await card.locator(".st-more").click();
  assert.ok(await card.locator(".st-shows").isVisible());
  await page.close();
});

test("tile buttons on the TV and Journalism pages are named by their text, not a mismatched label", async () => {
  for (const p of ["tv.html", "news.html"]) {
    const page = await openPage(browser, srv.base, p);
    assert.equal(await page.$$eval("button.poster[aria-label]", (b) => b.length), 0, p);
    assert.ok(await page.$$eval("button.poster .sr", (b) => b.length) > 0, p);
    await page.close();
  }
});
