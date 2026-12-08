const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, hasSideScroll } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("money: the mixed-model sums start near today's £3.88bn and react to the sliders", async () => {
  const page = await openPage(browser, srv.base, "money.html#hybrid");
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  const first = await page.textContent("#hy-out");
  assert.match(first, /Levy£3\.\d\dbn/);
  assert.match(first, /levy would need to be about £155 a year/);
  await page.fill("#hy-levy", "180");
  await page.dispatchEvent("#hy-levy", "input");
  const t = await page.textContent("#hy-out");
  assert.match(t, /more than today/);
  assert.match(t, /Enough for a £390m independent fund/);
  await page.fill("#hy-levy", "100");
  await page.dispatchEvent("#hy-levy", "input");
  assert.match(await page.textContent("#hy-out"), /less than today/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("landing options link to the mixed model", async () => {
  const page = await openPage(browser, srv.base, "index.html");
  assert.ok(await page.$('#future a[href^="money.html"][href$="#hybrid"]'));
  await page.close();
});

for (const w of [320, 390]) test(`money #hybrid fits at ${w}px in both states`, async () => {
  for (const bbc of ["on", "off"]) {
    const page = await openPage(browser, srv.base, "money.html#hybrid", { width: w, bbc });
    assert.equal(await hasSideScroll(page), false);
    await page.close();
  }
});
