/* The same fact should read the same on every page. Each rule finds a figure in the rendered text of
   every page; all the values it finds must match. Add a rule when a figure starts appearing in two places. */
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer, openPage, PAGES } = require("./harness");

let srv, browser;
const texts = {};
before(async () => {
  srv = await startServer(); browser = await chromium.launch();
  for (const p of PAGES) {
    const page = await openPage(browser, srv.base, p);
    await page.waitForTimeout(300);
    texts[p] = (await page.evaluate(() => document.querySelector("main").innerText)).replace(/\s+/g, " ");
    await page.close();
  }
});
after(async () => { await browser.close(); await srv.close(); });

const RULES = [
  { name: "local democracy reporters", re: /\b(\d{2,3}) (?:local democracy |council )?reporters\b/g, want: "165" },
  { name: "cost per day", re: /\b(\d{2})p a day\b/g, want: "49" },
  { name: "World Service languages", re: /World Service[^.]{0,80}?(?<!more than )\b(\d{2}) languages/g, want: null },
  { name: "World Service budget", re: /World Service[^.]{0,60}?budget[^.]{0,30}?£(\d{3})m/g, want: "358" },
  { name: "Foreign Office grant", re: /£(\d{3})m (?:from the )?Foreign Office/g, want: "137" },
  { name: "licence fee per year", re: /licence fee (?:is|of|costs) £(\d{3})/g, want: "180" },
];

for (const r of RULES) {
  test(`one value for ${r.name} across the site`, () => {
    const found = [];
    for (const [p, t] of Object.entries(texts)) for (const m of t.matchAll(r.re)) found.push([p, m[1]]);
    if (r.want === null) assert.deepEqual(found, [], `use "more than 40 languages", found ${JSON.stringify(found)}`);
    else for (const [p, v] of found) assert.equal(v, r.want, `${p} says ${v}`);
  });
}
