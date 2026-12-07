const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

async function openWatching(p, opts) {
  const page = await browser.newPage({ viewport: { width: (opts && opts.width) || 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${srv.base}/${p}?bbc=${(opts && opts.bbc) || "on"}`, { waitUntil: "load" });
  return { page, errors };
}

test("money.html draws two fee lines and the pay bars", async () => {
  const { page, errors } = await openWatching("money.html");
  const r = await page.evaluate(() => ({ fee: !!document.querySelector("#fee #ch-fee svg"), lic: !!document.querySelector("#fee #ch-lic svg"),
    pay: document.querySelectorAll("#pay #pay-bars > *").length }));
  assert.deepEqual({ fee: r.fee, lic: r.lic }, { fee: true, lic: true });
  assert.ok(r.pay > 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test("competition.html draws both viewing bars and callouts", async () => {
  const { page, errors } = await openWatching("competition.html");
  const r = await page.evaluate(() => ({ now: document.querySelectorAll("#viewing #bar-now .seg").length,
    off: document.querySelectorAll("#viewing #bar-off .seg").length, c: document.querySelectorAll("#viewing #callouts .callout").length }));
  assert.ok(r.now > 0 && r.off > 0 && r.c === 3, JSON.stringify(r));
  assert.deepEqual(errors, []);
  await page.close();
});

for (const s of ["on", "off"]) test(`index.html has no page errors (${s})`, async () => {
  const { page, errors } = await openWatching("index.html", { bbc: s });
  await page.click(".hero [data-bbc-switch]");
  assert.deepEqual(errors, []);
  await page.close();
});

test("index.html no longer contains #fee, #pay or #viewing", async () => {
  const { page } = await openWatching("index.html");
  assert.deepEqual(await page.evaluate(() => ["fee", "pay", "viewing", "spend", "journalism"].filter((id) => document.getElementById(id))), []);
  await page.close();
});
