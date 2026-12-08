const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright");
const { startServer } = require("./harness");

let srv, browser;
before(async () => { srv = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser.close(); await srv.close(); });

async function open(p, bbc) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${srv.base}/${p}?bbc=${bbc}`, { waitUntil: "load" });
  return { page, errors };
}

for (const s of ["on", "off"]) test(`engineering.html renders every card with sources (${s})`, async () => {
  const { page, errors } = await open("engineering.html", s);
  const r = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#eng-grid .eng")];
    return {
      n: cards.length,
      allSourced: cards.every((c) => c.querySelectorAll(".eng-src a").length > 0),
      insteadShown: cards.filter((c) => getComputedStyle(c.querySelector(".eng-without")).display !== "none").length,
      h1: document.querySelector("h1").textContent,
      menu: !!document.querySelector('.nav a[href^="engineering.html"][aria-current="page"]'),
    };
  });
  assert.equal(r.n, 11);
  assert.ok(r.allSourced, "a card has no source link");
  assert.equal(r.insteadShown, s === "off" ? 11 : 0);
  assert.match(r.h1, /engineers/);
  assert.ok(r.menu, "engineering page missing from the menu");
  assert.deepEqual(errors, []);
  await page.close();
});

test("money.html draws the BBC Studios and pay gap charts", async () => {
  const { page, errors } = await open("money.html", "on");
  const r = await page.evaluate(() => ({
    com: document.querySelectorAll("#commercial #com-bars .hb").length,
    split: document.querySelectorAll("#commercial #com-split .hb").length,
    gap: document.querySelectorAll("#staff #gap-bars .vb").length,
    uk: document.querySelectorAll("#staff #gap-uk .hb").length,
    jump: [...document.querySelectorAll(".jump a")].map((a) => a.getAttribute("href")),
  }));
  assert.deepEqual({ com: r.com, split: r.split, gap: r.gap, uk: r.uk }, { com: 3, split: 2, gap: 9, uk: 3 });
  for (const h of ["#commercial", "#staff"]) assert.ok(r.jump.includes(h), "jump bar lacks " + h);
  assert.deepEqual(errors, []);
  await page.close();
});
