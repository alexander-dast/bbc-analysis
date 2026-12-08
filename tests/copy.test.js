const { test, before, after } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { startServer, openPage } = require("./harness");

const ROOT = path.join(__dirname, "..");
const BANNED = [/treasure/i, /world-class/i, /iconic/i, /£80m/, /one million (micro|devices)/i,
  /changed behaviour/i, /Sara Cox/, /Shipping Forecast/i, /subtitles 100%/i];

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

for (const p of ["index.html", "debate.html", "learning.html", "safety.html", "world.html"]) {
  test(`${p} copy avoids banned claims`, { skip: !fs.existsSync(path.join(ROOT, p)) }, async () => {
    for (const s of ["on", "off"]) {
      const page = await openPage(browser, srv.base, p, { bbc: s });
      const text = await page.evaluate(() => document.body.innerText);
      for (const re of BANNED) assert.ok(!re.test(text), `${p} (${s}) contains ${re}`);
      await page.close();
    }
  });
}

test("claims-check covers every flagged claim", () => {
  const f = path.join(ROOT, "docs/research/claims-check.md");
  assert.ok(fs.existsSync(f), "claims-check.md missing");
  const md = fs.readFileSync(f, "utf8");
  for (const k of ["Burnham", "Nandy", "White Paper", "Brittin", "S4C", "Newsround", "under-16",
    "BBC Commercial", "Swiss", "Jenrick", "Trump", "Black Sky", "archive"])
    assert.ok(md.toLowerCase().includes(k.toLowerCase()), `no row for ${k}`);
  const rows = md.split("\n").filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).slice(1);
  assert.ok(rows.length >= 13);
  for (const r of rows) {
    const v = r.split("|")[2].trim().toLowerCase();
    assert.match(v, /^(confirmed|reported|changed|drop)\b/, `bad verdict: ${r}`);
  }
});
