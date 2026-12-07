const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });
const open = (opts) => openPage(browser, srv.base, "index.html", opts);
const visibleText = (page, sel) => page.$eval(sel, (e) => e.innerText.replace(/\s+/g, " ").trim());

/* ---------- Task 3: hero and badges ---------- */
test("hero headline and state lines", async () => {
  const on = await open({ bbc: "on" });
  assert.equal(await visibleText(on, "h1"), "Fix the BBC. Don't switch off what you'd miss by breakfast.");
  const sOn = await visibleText(on, ".state-line");
  assert.match(sOn, /About 49p a day per household/);
  assert.match(sOn, /81% of adults/);
  await on.close();
  const off = await open({ bbc: "off" });
  assert.match(await visibleText(off, ".state-line"), /You keep 49p a day\. Here's what goes with it\./);
  await off.close();
});

test("jump nav has at most 8 links, each at least 44px tall", async () => {
  const page = await open({ width: 390 });
  const hs = await page.$$eval(".jump a", (as) => as.map((a) => a.getBoundingClientRect().height));
  assert.ok(hs.length > 0 && hs.length <= 8, `${hs.length} links`);
  for (const h of hs) assert.ok(h >= 44, `link ${h}px tall`);
  await page.close();
});

test("Badge.html renders labels and rejects unknown kinds", async () => {
  const page = await open({});
  const r = await page.evaluate(() => {
    const out = {};
    ["counted", "bbc", "advocacy", "industry", "judgement"].forEach((k) => {
      const d = document.createElement("div"); d.innerHTML = Badge.html(k); out[k] = d.textContent;
    });
    try { Badge.html("nope"); out.threw = false; } catch (e) { out.threw = true; }
    return out;
  });
  assert.deepEqual(r, { counted: "Independent", bbc: "BBC's own figure", advocacy: "Campaign group",
    industry: "Industry-funded", judgement: "Our judgement", threw: true });
  await page.close();
});

/* ---------- Task 4: What goes dark ---------- */
test("13 tiles, each with h3 title, badge, criticism and source link", async () => {
  const page = await open({});
  const tiles = await page.$$eval("#dark-grid .dtile", (ts) => ts.map((t) => ({
    h3: !!t.querySelector("summary h3"), badge: !!t.querySelector(".badge.conf"),
    crit: (t.querySelector(".criticism") || {}).textContent || "", src: t.querySelectorAll(".src a").length })));
  assert.equal(tiles.length, 13);
  for (const t of tiles) { assert.ok(t.h3 && t.badge && t.crit.length > 10 && t.src > 0, JSON.stringify(t)); }
  await page.close();
});

test("dark summary is computed from data", async () => {
  const page = await open({ bbc: "off" });
  const r = await page.evaluate(() => ({ n: DOMAINS.filter((d) => d.replacement === "none").length,
    t: document.getElementById("dark-summary").textContent.trim(),
    live: document.getElementById("dark-summary").getAttribute("aria-live") }));
  assert.equal(r.t, `${r.n} of 13 areas have no commercial replacement`);
  assert.equal(r.live, "polite");
  await page.close();
});

test("OFF shows off_line and a text replacement label; ON hides them", async () => {
  const page = await open({ bbc: "on" });
  const vis = () => page.$$eval("#dark-grid .dtile", (ts) => ts.map((t) => ({
    off: t.querySelector(".off-line").offsetParent !== null,
    label: t.querySelector(".repl").offsetParent !== null ? t.querySelector(".repl").textContent : null })));
  const before = await vis();
  assert.equal(before.length, 13);
  for (const t of before) assert.equal(t.off, false);
  await page.click(".hero [data-bbc-switch]");
  await page.waitForTimeout(800);
  for (const t of await vis()) { assert.equal(t.off, true); assert.match(t.label, /^(No replacement|Partial replacement|Replacement exists)/); }
  await page.close();
});

test("toggling three times leaves exactly 13 tiles", async () => {
  const page = await open({});
  for (let i = 0; i < 3; i++) await page.click(".hero [data-bbc-switch]");
  assert.equal(await page.$$eval("#dark-grid .dtile", (t) => t.length), 13);
  await page.close();
});

test("at 390px tiles are closed <details> that open with Enter", async () => {
  const page = await open({ width: 390 });
  assert.equal(await page.$$eval("#dark-grid details.dtile[open]", (t) => t.length), 0);
  await page.focus("#dark-grid details.dtile summary");
  await page.keyboard.press("Enter");
  assert.equal(await page.$eval("#dark-grid details.dtile", (d) => d.open), true);
  await page.close();
});
