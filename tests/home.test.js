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
