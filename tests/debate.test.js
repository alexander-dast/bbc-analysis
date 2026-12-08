const { test, before, after } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { startServer, openPage, PAGES, ROOT } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

// The menu order comes from tools/make_nav.py, so adding a page there doesn't need a test edit
const MENU = [...fs.readFileSync(path.join(ROOT, "tools/make_nav.py"), "utf8")
  .matchAll(/\("([a-z0-9-]+\.html)", "/g)].map((m) => m[1]);
const GROUPS = [...fs.readFileSync(path.join(ROOT, "tools/make_nav.py"), "utf8").matchAll(/^\s+\("[a-z]+", "/gm)].length;

test("every page has the same grouped menu (home + groups) with one aria-current", async () => {
  assert.ok(PAGES.includes("debate.html") || fs.existsSync(path.join(ROOT, "debate.html")), "debate.html missing");
  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"));
  for (const p of pages) {
    const page = await openPage(browser, srv.base, p);
    const r = await page.$$eval(".topbar .nav a", (as) => ({ hrefs: as.map((a) => a.getAttribute("href").split("?")[0]),
      first: as[0].querySelector(".long").textContent.trim(), cur: as.filter((a) => a.getAttribute("aria-current") === "page").map((a) => a.getAttribute("href").split("?")[0]) }));
    assert.deepEqual(r.hrefs, MENU, p);
    assert.equal(r.first, "What we'd lose", p);
    assert.deepEqual(r.cur, MENU.includes(p) ? [p] : [], p);
    assert.equal(await page.$$eval(".topbar .nav > a, .topbar .nav > .nav-group", (x) => x.length), GROUPS + 1, p);
    await page.close();
  }
});

test("debate.html lists 3 demands and 11 actors, each badged", async () => {
  const page = await openPage(browser, srv.base, "debate.html");
  assert.equal(await page.$$eval("#demands .demand", (d) => d.length), 3);
  const actors = await page.$$eval("#actors .actor", (as) => as.map((a) => !!a.querySelector(".badge.conf")));
  assert.equal(actors.length, 11);
  assert.ok(actors.every(Boolean));
  await page.close();
});

test("OFF adds the switched-off column with text labels", async () => {
  const page = await openPage(browser, srv.base, "debate.html", { bbc: "on" });
  const vis = () => page.$$eval("#actors .actor .vs", (vs) => vs.map((v) => v.offsetParent !== null ? v.textContent.replace(v.querySelector(".lbl").textContent, "").trim() : null));
  assert.ok((await vis()).every((v) => v === null));
  await page.click(".topbar [data-bbc-switch]");
  const off = await vis();
  assert.equal(off.length, 11);
  for (const v of off) assert.match(v, /^(Goes further than they ask|What they ask|The opposite of what they ask)/);
  await page.close();
});

test("debate.html carries the openDemocracy and 38 Degrees caveats", async () => {
  const page = await openPage(browser, srv.base, "debate.html");
  const t = await page.evaluate(() => document.body.innerText);
  assert.match(t, /none of that money has been tied specifically to anti-BBC work/i);
  assert.match(t, /sponsored by 38 Degrees/i);
  await page.close();
});

test("index #debate links to debate.html with data-keep-state", async () => {
  const page = await openPage(browser, srv.base, "index.html", { bbc: "off" });
  const r = await page.$eval("#debate", (s) => ({ demands: s.querySelectorAll(".demand").length,
    link: [...s.querySelectorAll("a")].find((a) => a.getAttribute("href").startsWith("debate.html")) ?.href || "" }));
  assert.equal(r.demands, 3);
  assert.match(r.link, /debate\.html\?bbc=off/);
  await page.close();
});
