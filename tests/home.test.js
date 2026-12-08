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
  r.live = r.live || "none";
  assert.equal(r.t, `${r.n} of 13 areas have no commercial replacement`);
  assert.equal(r.live, "none");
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

/* ---------- Task 5: A day with the BBC, What people miss ---------- */
test("day is an <ol> of 10 items with time, service and badge", async () => {
  const page = await open({});
  const items = await page.$$eval("#day ol.day > li", (ls) => ls.map((l) => ({
    time: (l.querySelector(".time") || {}).textContent, svc: (l.querySelector("h3") || {}).textContent,
    badge: !!l.querySelector(".badge.conf") })));
  assert.equal(items.length, 10);
  for (const i of items) assert.ok(i.time && i.svc && i.badge, JSON.stringify(i));
  await page.close();
});

test("day tally is computed and announced", async () => {
  const page = await open({ bbc: "off" });
  const r = await page.evaluate(() => ({ n: TOUCHPOINTS.filter((t) => t.replacement !== "yes").length,
    el: document.getElementById("day-tally") }));
  const t = await page.$eval("#day-tally", (e) => ({ text: e.textContent.trim(), live: e.getAttribute("aria-live"), shown: e.offsetParent !== null }));
  assert.equal(t.text, `${r.n} of 10 moments have no free, ad-free replacement`);
  assert.equal(t.live, null);
  assert.ok(t.shown);
  await page.close();
});

test("OFF day items show a text replacement label, never colour alone", async () => {
  const page = await open({ bbc: "off" });
  const labels = await page.$$eval("#day ol.day > li .repl", (ls) => ls.map((l) => l.offsetParent !== null ? l.textContent : ""));
  assert.equal(labels.length, 10);
  for (const l of labels) assert.match(l, /^(No replacement|Partial replacement|Replacement exists)/);
  await page.close();
});

test("day footer reads 'Cost of today: about 49p'", async () => {
  const page = await open({});
  assert.match(await visibleText(page, "#day .day-cost"), /^Cost of today: about 49p/);
  await page.close();
});

test("#miss names the study as BBC-commissioned", async () => {
  const page = await open({});
  assert.match(await visibleText(page, "#miss"), /BBC-commissioned study/);
  await page.close();
});

/* ---------- Task 6: What needs fixing ---------- */
test("#honest is identical ON and OFF", async () => {
  const page = await open({ bbc: "on" });
  const a = await page.$eval("#honest", (e) => e.innerText);
  await page.click(".hero [data-bbc-switch]");
  await page.waitForTimeout(100);
  const b = await page.$eval("#honest", (e) => e.innerText);
  assert.equal(a, b);
  assert.match(a, /These problems exist either way\./);
  await page.close();
});

test("reform table has 8 rows, each with proposer and kind label", async () => {
  const page = await open({});
  const rows = await page.$$eval("#reforms .reform", (rs) => rs.map((r) => ({
    by: (r.querySelector(".by") || {}).textContent || "", kind: !!r.querySelector(".badge.conf") })));
  assert.equal(rows.length, 8);
  for (const r of rows) assert.ok(r.by.length > 3 && r.kind, JSON.stringify(r));
  await page.close();
});

test("rows proposed by this site say 'This site's proposal'", async () => {
  const page = await open({});
  const r = await page.evaluate(() => ({ n: REFORMS.filter((x) => x.proposer_kind === "this_site").length,
    shown: [...document.querySelectorAll("#reforms .reform")].filter((e) => /This site's proposal/.test(e.textContent)).length }));
  assert.ok(r.n > 0);
  assert.equal(r.shown, r.n);
  await page.close();
});

test("scandals are inside a closed <details>", async () => {
  const page = await open({});
  const d = await page.$eval("#honest details.scandals", (e) => ({ open: e.open, items: e.querySelectorAll("ol.tl li").length }));
  assert.deepEqual(d, { open: false, items: 8 });
  await page.close();
});

/* ---------- Task 9: context, precedents, futures, explore ---------- */
test("#context has 4 cards and a 'Checked' date", async () => {
  const page = await open({});
  const r = await page.$eval("#context", (s) => ({ n: s.querySelectorAll(".ctx .c").length, t: s.innerText }));
  assert.equal(r.n, 4);
  assert.match(r.t, /Checked 7 December 2026/);
  await page.close();
});

test("5 precedent cards, each badged; OFF shows a UK equivalent on each", async () => {
  const page = await open({ bbc: "on" });
  const get = () => page.$$eval("#precedents .prec", (ps) => ps.map((p) => ({ badge: !!p.querySelector(".badge.conf"),
    uk: p.querySelector(".uk-eq").offsetParent !== null })));
  const on = await get();
  assert.equal(on.length, 5);
  assert.ok(on.every((p) => p.badge && !p.uk));
  await page.click(".hero [data-bbc-switch]");
  assert.ok((await get()).every((p) => p.uk));
  await page.close();
});

test("at 390px the Europe table rows stack with no sideways scroll", async () => {
  const page = await openPage(browser, srv.base, "index.html#paying", { width: 390 });
  const r = await page.$eval("#paying table.t", (t) => ({ sw: t.scrollWidth, cw: t.clientWidth,
    display: getComputedStyle(t.querySelector("tbody tr")).display }));
  assert.equal(r.display, "block");
  assert.ok(r.sw <= r.cw + 1, JSON.stringify(r));
  await page.close();
});

test("scenario D is visible only when OFF", async () => {
  const page = await open({ bbc: "on" });
  await page.click("#tab-future");
  const vis = () => page.$eval("#future .scen .s.d", (e) => e.offsetParent !== null);
  assert.equal(await vis(), false);
  await page.click(".hero [data-bbc-switch]");
  assert.equal(await vis(), true);
  assert.equal(await page.$$eval("#future .opts .o .takes", (t) => t.length), 5);
  await page.close();
});

test("explore hub links to every other page in the menu and keeps ?bbc state", async () => {
  const page = await open({ bbc: "off" });
  const hrefs = await page.$$eval("#explore a.x", (as) => as.map((a) => a.getAttribute("href")));
  const pages = [...require("fs").readFileSync(require("path").join(__dirname, "../tools/make_nav.py"), "utf8")
    .matchAll(/\("([a-z0-9-]+\.html)", "/g)].map((m) => m[1]).filter((f) => f !== "index.html");
  assert.deepEqual(hrefs.map((h) => h.split("?")[0]).sort(), pages.sort());
  for (const h of hrefs) assert.match(h, /\?bbc=off$/);
  await page.close();
});

test("section order", async () => {
  const page = await open({});
  const ids = await page.$$eval("main > section[id]", (s) => s.map((e) => e.id));
  assert.deepEqual(ids, ["day", "dark", "miss", "honest", "debate", "context", "next", "explore"]);
  await page.close();
});


/* ---------- Final review fixes ---------- */
function contrastIn(page, sel) {
  return page.$$eval(sel, (els) => els.map((el) => {
    const rgb = (c) => c.match(/[\d.]+/g).slice(0, 4).map(Number);
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    let bg = null, e = el;
    while (e) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0) { bg = c; break; } e = e.parentElement; }
    const fg = rgb(getComputedStyle(el).color);
    const [a, b] = [lum(fg), lum(bg || [255, 255, 255])].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
  }));
}

test("scenario D text is readable when OFF", async () => {
  const page = await openPage(browser, srv.base, "index.html#future", { bbc: "off" });
  for (const c of await contrastIn(page, "#future .scen .s.d p, #future .scen .s.d a")) assert.ok(c >= 4.5, `contrast ${c.toFixed(2)}`);
  await page.close();
});

test("OFF source text in grey tiles and day rows meets AA", async () => {
  const page = await open({ bbc: "off" });
  await page.waitForTimeout(800);
  const cs = await contrastIn(page, "#dark-grid .dtile.repl-partial .src, #dark-grid .dtile.repl-partial .src a, ol.day .moment.repl-partial .src, ol.day .moment.repl-partial .src a, ol.day .moment.repl-partial .on-text");
  assert.ok(cs.length > 0);
  for (const c of cs) assert.ok(c >= 4.5, `contrast ${c.toFixed(2)}`);
  await page.close();
});

test("at 390px OFF, closed tiles show the replacement label in the summary", async () => {
  const page = await open({ width: 390, bbc: "off" });
  const ls = await page.$$eval("#dark-grid details.dtile summary .repl-short", (s) => s.map((e) => e.offsetParent !== null ? e.textContent.trim() : ""));
  assert.equal(ls.length, 13);
  for (const l of ls) assert.match(l, /^(No replacement|Partial replacement|Replacement exists)$/);
  await page.close();
});

test("only the hero state line is a live region", async () => {
  const page = await open({});
  assert.deepEqual(await page.$$eval("[aria-live]", (e) => e.map((x) => x.className)), ["state-line"]);
  await page.close();
});

test("headline figures in #honest and #context carry badges", async () => {
  const page = await open({});
  const r = await page.evaluate(() => [...document.querySelectorAll("#honest .honest .item, #context .ctx .c")].map((e) => !!e.querySelector(".badge.conf")));
  assert.equal(r.length, 8);
  assert.ok(r.every(Boolean));
  await page.close();
});

test("every day moment and every #miss block has a fair criticism", async () => {
  const page = await open({});
  const r = await page.$$eval("ol.day .moment, #miss .m", (e) => e.map((x) => ((x.querySelector(".criticism") || {}).textContent || "").length));
  assert.equal(r.length, 13);
  for (const n of r) assert.ok(n > 20);
  await page.close();
});

/* ---------- Shorter landing page (Dec 2026) ---------- */
test("hero is short and the In short strip links into the page", async () => {
  const page = await open({});
  const words = (await visibleText(page, ".hero .lede")).split(" ").length;
  assert.ok(words <= 45, `hero lede is ${words} words`);
  const hrefs = await page.$$eval(".in-short a", (as) => as.map((a) => a.getAttribute("href")));
  assert.deepEqual(hrefs, ["#dark", "#honest", "#next"]);
  for (const h of hrefs) assert.ok(await page.$(h), `${h} exists`);
  await page.close();
});

test("What happens next has three tabs, one panel showing at a time, with arrow keys", async () => {
  const page = await open({});
  const shown = () => page.$$eval("#next .tab-panel", (ps) => ps.filter((p) => !p.hidden).map((p) => p.id));
  assert.deepEqual(await shown(), ["precedents"]);
  await page.focus("#tab-precedents");
  await page.keyboard.press("ArrowRight");
  assert.deepEqual(await shown(), ["paying"]);
  assert.equal(await page.evaluate(() => document.activeElement.id), "tab-paying");
  await page.click("#tab-future");
  assert.deepEqual(await shown(), ["future"]);
  assert.match(page.url(), /tab=future/);
  await page.close();
});

test("old links to #future and a ?tab= link open the right tab", async () => {
  for (const [path, want] of [["index.html#future", "future"], ["index.html#prec-cards", "precedents"]]) {
    const page = await openPage(browser, srv.base, path);
    assert.deepEqual(await page.$$eval("#next .tab-panel", (ps) => ps.filter((p) => !p.hidden).map((p) => p.id)), [want]);
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto(srv.base + "/index.html?tab=paying");
  assert.equal(await page.getAttribute("#tab-paying", "aria-selected"), "true");
  await page.close();
});

test("the landing page offers the strongest pages part way down, and every page at the end", async () => {
  const page = await open({ bbc: "off" });
  const hrefs = await page.$$eval("#dark nav.topics a:not(.tp-all)", (as) => as.map((a) => a.getAttribute("href")));
  const explore = await page.$$eval("#explore a.x", (as) => as.map((a) => a.getAttribute("href").split("?")[0]));
  assert.ok(hrefs.length >= 4 && hrefs.length <= 8, `${hrefs.length} starter links`);
  for (const h of hrefs) { assert.match(h, /\?bbc=off$/); assert.ok(explore.includes(h.split("?")[0]), h); }
  assert.equal(await page.$$eval("#explore .x-h", (h) => h.length), await page.$$eval(".topbar .nav-group", (g) => g.length));
  await page.close();
});
