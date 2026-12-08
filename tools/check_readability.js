#!/usr/bin/env node
/* Lists long sentences (over 30 words) and long paragraphs (over 80 words) on every page, as the
   reader sees them. A list to review, not a rule: some long sentences are fine.
     node tools/check_readability.js [page.html ...] [--all]   (--all prints every sentence found) */
const { chromium } = require("playwright");
const { startServer, PAGES } = require("../tests/harness");
const SENT = 30, PARA = 80;

(async () => {
  const args = process.argv.slice(2), all = args.includes("--all");
  const pages = args.filter((a) => a.endsWith(".html"));
  const srv = await startServer(), browser = await chromium.launch();
  const rows = [];
  for (const p of pages.length ? pages : PAGES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${srv.base}/${p}`, { waitUntil: "load" });
    await page.waitForTimeout(600);
    const r = await page.evaluate(([SENT, PARA]) => {
      const out = { sents: [], paras: [] };
      document.querySelectorAll("main p, main li, main dd").forEach((el) => {
        if (el.closest(".src, .src-list, .note, nav, .tip, [hidden]") || el.querySelector("p, li")) return;
        const t = el.innerText.replace(/\s+/g, " ").trim();
        const w = t.split(" ").length;
        if (w > PARA) out.paras.push([w, t.slice(0, 90)]);
        (t.match(/[^.!?]+[.!?]+["')]?/g) || [t]).forEach((s) => {
          const n = s.trim().split(" ").length;
          if (n > SENT) out.sents.push([n, s.trim()]);
        });
      });
      return out;
    }, [SENT, PARA]);
    rows.push([p, r]);
    await page.close();
  }
  await browser.close(); await srv.close();
  let ts = 0, tp = 0;
  for (const [p, r] of rows) {
    ts += r.sents.length; tp += r.paras.length;
    console.log(`${p}: ${r.sents.length} long sentences, ${r.paras.length} long paragraphs`);
    const show = all ? r.sents : r.sents.sort((a, b) => b[0] - a[0]).slice(0, 3);
    show.forEach(([n, s]) => console.log(`   ${n} words: ${s.length > 160 ? s.slice(0, 157) + "..." : s}`));
  }
  console.log(`\nTotal: ${ts} sentences over ${SENT} words, ${tp} paragraphs over ${PARA} words`);
})();
