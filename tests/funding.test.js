const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

test("funding.html has its sections in order, matching On this page", async () => {
  const page = await openPage(browser, srv.base, "funding.html");
  const ids = await page.$$eval("main > section[id]", (s) => s.map((e) => e.id));
  assert.deepEqual(ids, ["idea", "streamers", "tech", "newsfund", "mix", "catches", "honest"]);
  const jump = await page.$$eval(".jump a", (as) => as.map((a) => a.getAttribute("href").slice(1)));
  assert.deepEqual(jump, ids);
  await page.close();
});

test("news levy sums: 1% on big tech is about £472m, split half to local news", async () => {
  const page = await openPage(browser, srv.base, "funding.html", { bbc: "on" });
  const out = await page.textContent("#fs-out");
  assert.match(out, /£472m/);
  assert.match(out, /£236m for independent local news/);
  assert.match(out, /for BBC News/);
  await page.fill("#fs-stream", "5");
  await page.dispatchEvent("#fs-stream", "input");
  assert.match(await page.textContent("#fs-out"), /£200m/);
  await page.close();
});

test("switching off sends the whole fund to local news and changes the state line", async () => {
  const on = await openPage(browser, srv.base, "funding.html", { bbc: "on" });
  const lineOn = await on.textContent("#state-line");
  await on.close();
  const off = await openPage(browser, srv.base, "funding.html", { bbc: "off" });
  assert.notEqual(await off.textContent("#state-line"), lineOn);
  const out = await off.textContent("#fs-out");
  assert.match(out, /£472m for independent local news/);
  assert.doesNotMatch(out, /for BBC News/);
  assert.equal(await off.isDisabled("#fs-local"), true);
  assert.equal(await off.isVisible("#idea .verdict-box"), true);
  await off.close();
});

test("the money page and the new page link to each other", async () => {
  const page = await openPage(browser, srv.base, "money.html");
  assert.ok(await page.$('#hybrid a[href^="funding.html"]'));
  assert.ok(await page.$('#options a[href^="funding.html"][href$="#streamers"]'));
  await page.close();
  const f = await openPage(browser, srv.base, "funding.html");
  assert.ok(await f.$('#mix a[href^="money.html"][href$="#hybrid"]'));
  await f.close();
});
