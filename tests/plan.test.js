const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, hasSideScroll } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("plan.html has its sections in order, matching On this page", async () => {
  const page = await openPage(browser, srv.base, "plan.html");
  const ids = await page.$$eval("main > section[id]", (s) => s.map((e) => e.id));
  assert.deepEqual(ids, ["plan", "levy", "streamers", "pass", "fund", "costed", "versus", "against", "honest"]);
  const jump = await page.$$eval(".jump a", (as) => as.map((a) => a.getAttribute("href").slice(1)));
  assert.deepEqual(jump, ids);
  await page.close();
});

test("each part of the plan shows the case against it", async () => {
  const page = await openPage(browser, srv.base, "plan.html");
  assert.equal(await page.$$eval("#plan .pl-parts .c", (c) => c.length), 4);
  assert.equal(await page.$$eval("#plan .pl-parts .c .pl-but", (c) => c.length), 4);
  for (const id of ["levy", "streamers", "pass", "fund"]) {
    assert.match(await page.textContent(`#${id}`), /The case against/, `#${id}`);
  }
  await page.close();
});

test("pass sums: 2% levy, half to the BBC, gives about £164 and about £345m for independent journalism", async () => {
  const page = await openPage(browser, srv.base, "plan.html");
  let out = await page.textContent("#pl-out");
  assert.match(out, /£590m/);
  assert.match(out, /about £164 a year/);
  assert.match(out, /£16 less than today's £180/);
  assert.match(out, /about £345m/);
  await page.check("#pl-half");
  out = await page.textContent("#pl-out");
  assert.match(out, /about £179 a year/);
  assert.match(out, /pay about £90/);
  await page.fill("#pl-rate", "0");
  await page.dispatchEvent("#pl-rate", "input");
  assert.match(await page.textContent("#pl-out"), /more than today's £180/);
  await page.close();
});

test("switching off removes the pass and sends the whole levy to independent journalism", async () => {
  const page = await openPage(browser, srv.base, "plan.html", { bbc: "off" });
  const out = await page.textContent("#pl-out");
  assert.doesNotMatch(out, /BBC pass costs/);
  assert.match(out, /about £640m/);
  assert.equal(await page.isDisabled("#pl-share"), true);
  assert.equal(await page.isVisible("#plan .verdict-box"), true);
  await page.close();
});

test("plan.html fits a phone screen", async () => {
  const page = await openPage(browser, srv.base, "plan.html", { width: 320 });
  assert.equal(await hasSideScroll(page), false);
  await page.close();
});

test("The money and Other ways to pay link to the plan", async () => {
  const m = await openPage(browser, srv.base, "money.html");
  assert.ok(await m.$('#hybrid a[href^="plan.html"]'));
  await m.close();
  const f = await openPage(browser, srv.base, "funding.html");
  assert.ok(await f.$('#mix a[href^="plan.html"]'));
  await f.close();
});

test("the comparison uses the published White Paper, not press reports", async () => {
  const page = await openPage(browser, srv.base, "plan.html");
  const t = await page.textContent("#versus");
  assert.match(t, /£150/);
  assert.match(t, /£100 basic tier/);
  assert.doesNotMatch(t, /council tax/i);
  assert.ok(await page.$('#versus a[href*="BBC_Charter_Review_White_Paper"]'));
  await page.close();
});
