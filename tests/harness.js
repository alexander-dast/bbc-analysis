/* Shared test helpers: a tiny static server for the repo root and Playwright page helpers. */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json",
  ".csv": "text/csv", ".txt": "text/plain" };

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(ROOT, path.normalize(p));
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("not found"); }
      res.writeHead(200, { "Content-Type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ base: "http://127.0.0.1:" + server.address().port, close: () => new Promise((r) => server.close(r)) });
    });
  });
}

async function openPage(browser, base, p, { width = 1280, bbc = "on" } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const [file, hash] = p.split("#");
  await page.goto(`${base}/${file}?bbc=${bbc}${hash ? "#" + hash : ""}`, { waitUntil: "load" });
  return page;
}

function hasSideScroll(page) {
  return page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
}

const PAGES = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).sort();

module.exports = { startServer, openPage, hasSideScroll, PAGES, ROOT };
