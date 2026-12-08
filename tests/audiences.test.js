const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

for (const p of ["radio.html", "online.html", "sport.html"]) {
  test(`${p} sizes any bars, follows the switch and has a fair criticism in every pair`, async () => {
    const page = await openPage(browser, srv.base, p, { bbc: "on" });
    const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    const widths = await page.$$eval(".bars .br .t i", (is) => is.map((i) => i.style.width));
    if (p !== "sport.html") assert.ok(widths.length > 0, "no bars");
    for (const w of widths) assert.match(w, /^\d+(\.\d)?%$/);
    const on = await page.textContent("#state-line");
    assert.match(on, /Funding on/);
    assert.ok(!(await page.locator(".off-only").first().isVisible()));
    await page.click(".hero [data-bbc-switch]");
    assert.match(await page.textContent("#state-line"), /Funding off/);
    assert.ok(await page.locator("main .off-only").first().isVisible());
    const pairs = await page.$$eval(".pair", (ps) => ps.map((x) => !!x.querySelector(".but") && !!x.querySelector(".gives")));
    assert.ok(pairs.length > 0 && pairs.every(Boolean));
    assert.ok(await page.locator("#fair .fair-grid > div").count() >= 3);
    assert.deepEqual(errs, []);
    await page.close();
  });
}
