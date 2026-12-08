#!/usr/bin/env node
/* Accessibility check: runs axe-core over every page, with BBC funding on and off, at desktop and
   phone widths, and lists what it finds. Not part of `node --test`, because it needs axe-core:
     npm install --no-save axe-core   (or set AXE_PATH to an axe.min.js)
     node tools/check_a11y.js [page.html ...]
   Exits with 1 if anything serious or critical is found. */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { startServer, PAGES } = require("../tests/harness");

let axePath = process.env.AXE_PATH;
if (!axePath) { try { axePath = require.resolve("axe-core/axe.min.js"); } catch (e) { console.error("axe-core not found. Run: npm install --no-save axe-core, or set AXE_PATH"); process.exit(2); } }
const AXE = fs.readFileSync(axePath, "utf8");

(async () => {
  const pages = process.argv.slice(2).length ? process.argv.slice(2) : PAGES;
  const srv = await startServer(), browser = await chromium.launch();
  const seen = new Map();
  let bad = 0;
  for (const p of pages) for (const bbc of ["on", "off"]) for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${srv.base}/${p}?bbc=${bbc}`, { waitUntil: "load" });
    await page.waitForTimeout(800);
    await page.addScriptTag({ content: AXE });
    const res = await page.evaluate(async () => (await axe.run(document, { resultTypes: ["violations"] })).violations
      .map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) , n: v.nodes.length })));
    for (const v of res) {
      const key = p + "|" + v.id;
      if (seen.has(key)) continue;
      seen.set(key, true);
      if (v.impact === "serious" || v.impact === "critical") bad++;
      console.log(`${p} [${bbc}, ${width}px] ${v.impact}: ${v.id} (${v.n}) ${v.help}\n    ${v.nodes.join("\n    ")}`);
    }
    await page.close();
  }
  await browser.close(); await srv.close();
  console.log(bad ? `\n${bad} serious or critical issue types` : "\nNo serious or critical issues");
  process.exit(bad ? 1 : 0);
})();
