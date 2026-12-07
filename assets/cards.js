/* Image cards for Instagram, stories and other apps that share pictures rather than links.
   Drawn in the browser on a <canvas> in three sizes and four colour themes. Every card is
   marked "Not an official BBC website" and carries its source and the site's address.
   Loaded on demand by Share.card() in common.js.

   A card is built from a spec:
     { kicker, title, figure, body, criticism, source, viz }
   viz (optional) draws a picture of the number:
     { type: "ring", value: 77 }                                    a share of 100
     { type: "units", n: 4, a: "BBC", b: "Everyone else combined" }  n times as much
     { type: "bars", items: [{ label, value, hl }], unit: "%" }     compare a few values
     { type: "stack", items: [{ label, value, color }], total }     split of a total
     { type: "map", nation, pins: [{ x, y, kind, dim }], bars }     UK map (needs window.UKMAP)
     { type: "facts", items: [[label, value], ...] }                a short fact table
   image (optional): { src, credit } an openly licensed photo (CORS-enabled, e.g. upload.wikimedia.org,
   or a local file). It is drawn as a banner under the masthead with its credit; if it can't be
   loaded the card is drawn without it.
   Pages can register specs in window.CardSpecs[id] = function (on) { return spec; }.
   Otherwise the spec is read from the page, and a figure like "77%" or "4x" gets a ring or blocks. */
(function () {
  var SIZES = {
    square: { w: 1080, h: 1080, label: "Square post", note: "1080 × 1080" },
    portrait: { w: 1080, h: 1350, label: "Portrait post", note: "1080 × 1350" },
    story: { w: 1080, h: 1920, label: "Story", note: "1080 × 1920" }
  };
  var THEMES = {
    auto: { label: "Match switch" },
    red: { label: "Red", bg: "#c41e1e", bg2: "#7f0c0c", ink: "#ffffff", soft: "#ffe1df", accent: "#ffffff", accentInk: "#bb1919", track: "rgba(255,255,255,.22)", rule: "#000000", texture: "stripes", bbcPin: "#ffffff", palette: ["#ffffff", "#ffb8b3", "#000000", "#6b6b6b"] },
    black: { label: "Black", bg: "#1c1c1c", bg2: "#050505", ink: "#ffffff", soft: "#c9c9c9", accent: "#e3201b", accentInk: "#ffffff", track: "rgba(255,255,255,.14)", rule: "#e3201b", texture: "static", bbcPin: "#e3201b", palette: ["#e3201b", "#ff9a95", "#ffffff", "#777777"] },
    white: { label: "White", bg: "#ffffff", bg2: "#f1f1f1", ink: "#141414", soft: "#3a3a3a", accent: "#bb1919", accentInk: "#ffffff", track: "rgba(0,0,0,.1)", rule: "#bb1919", texture: "grid", bbcPin: "#bb1919", palette: ["#bb1919", "#e88b87", "#141414", "#a0a0a0"] }
  };
  var FONT = '"Helvetica Neue", Helvetica, Arial, system-ui, sans-serif';
  var size = "portrait", theme = "auto", spec = null, dlg = null, opener = null, blobUrl = null;

  /* ---------- reading a spec from the page ---------- */
  function txt(el) { return el ? (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function clip(s, max) {
    s = (s || "").trim();
    if (s.length <= max) return s;
    var cut = s.slice(0, max), dot = cut.lastIndexOf(". ");
    return dot > max * 0.5 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, "") + "…";
  }
  function pageName() {
    var cur = document.querySelector(".nav a[aria-current] b, .nav a[aria-current] .long");
    return (cur ? txt(cur) : txt(document.querySelector(".brand .tag"))) || "Switch Off";
  }
  function siteAddress() {
    if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.)/.test(location.hostname)) return "";
    return (location.host + location.pathname.replace(/index\.html$/, "")).replace(/\/$/, "");
  }
  function sourcesIn(el) {
    if (!el) return "";
    var seen = [];
    Array.prototype.forEach.call(el.querySelectorAll(".src a, .src-list a, .note a, .st-src a, .mk-src a"), function (a) {
      var t = txt(a); if (t && t !== "Read more" && seen.indexOf(t) < 0 && seen.length < 2) seen.push(t);
    });
    return seen.join("; ");
  }
  function autoViz(s) {
    if (s.viz || !s.figure) return s;
    var m = /^(\d+(?:\.\d+)?)%$/.exec(s.figure.trim());
    if (m && +m[1] <= 100) s.viz = { type: "ring", value: +m[1] };
    var u = /^(\d+)\s?x$/i.exec(s.figure.trim());
    if (u && +u[1] <= 12) s.viz = { type: "units", n: +u[1] };
    return s;
  }
  function readSpec(id, title) {
    var on = window.BBC.isOn();
    if (window.CardSpecs && window.CardSpecs[id]) {
      var c = window.CardSpecs[id](on);
      if (c) return autoViz(c);
    }
    var el = document.getElementById(id), s = { kicker: pageName(), title: title, figure: "", body: "", criticism: "", source: "" };
    if (!el) return s;
    if (el.tagName === "SECTION") {
      s.title = txt(el.querySelector("h2")) || title;
      s.body = txt(el.querySelector(".sub, .sec-head + p, .row-head + p"));
    } else {
      s.title = txt(el.querySelector("h3")) || title;
      var fig = el.querySelector(".fig, .big");
      if (fig) s.figure = txt(fig);
      var ps = el.querySelectorAll("p");
      for (var i = 0; i < ps.length; i++) {
        var t = txt(ps[i]);
        if (t && !/^Sources?:/.test(t)) { s.body = t; break; }
      }
      var cr = el.querySelector(".criticism"); if (cr) s.criticism = txt(cr).replace(/^Fair criticism:\s*/, "");
    }
    s.source = sourcesIn(el);
    return autoViz(s);
  }

  /* ---------- text helpers ---------- */
  function setFont(ctx, weight, px) { ctx.font = weight + " " + px + "px " + FONT; }
  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = "";
    words.forEach(function (w) {
      var t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }
  function block(ctx, text, px, weight, maxW, lh, maxLines) {
    setFont(ctx, weight, px);
    var lines = text ? wrap(ctx, text, maxW) : [];
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last && ctx.measureText(last + "…").width > maxW) last = last.replace(/\s*\S+$/, "");
      lines[maxLines - 1] = last + "…";
    }
    var wide = lines.some(function (l) { return ctx.measureText(l).width > maxW + 1; });
    return { lines: lines, px: px, weight: weight, lh: Math.round(px * lh), h: lines.length * Math.round(px * lh), wide: wide };
  }
  function drawBlock(ctx, b, x, y, color) {
    setFont(ctx, b.weight, b.px); ctx.fillStyle = color; ctx.textBaseline = "top"; ctx.textAlign = "left";
    b.lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * b.lh); });
    return y + b.h;
  }

  /* ---------- background, masthead and footer ---------- */
  function rand(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function background(ctx, W, H, T, glyph) {
    var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, T.bg); g.addColorStop(1, T.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save();
    if (T.texture === "stripes") {
      ctx.globalAlpha = 0.06; ctx.strokeStyle = "#fff"; ctx.lineWidth = 26;
      for (var i = -H; i < W + H; i += 72) { ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H * 0.6, 0); ctx.stroke(); }
    } else if (T.texture === "static") {
      var r = rand(42);
      for (var k = 0; k < 9000; k++) { ctx.fillStyle = "rgba(255,255,255," + (r() * 0.07).toFixed(3) + ")"; ctx.fillRect(r() * W, r() * H, 3, 3); }
      ctx.globalAlpha = 0.045; ctx.fillStyle = "#fff";
      for (var y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
    } else if (T.texture === "grid") {
      ctx.strokeStyle = "#e9e9e9"; ctx.lineWidth = 2;
      for (var x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y2 = 0; y2 < H; y2 += 60) { ctx.beginPath(); ctx.moveTo(0, y2); ctx.lineTo(W, y2); ctx.stroke(); }
    }
    ctx.restore();
    if (glyph) {
      ctx.save(); ctx.globalAlpha = T.texture === "grid" ? 0.05 : 0.08; ctx.fillStyle = T.ink;
      setFont(ctx, 900, Math.round(W * 0.6)); ctx.textBaseline = "alphabetic"; ctx.textAlign = "right";
      ctx.fillText(glyph, W + 30, H - 140);
      ctx.restore();
    }
  }
  function switchIcon(ctx, x, y, on) {
    var w = 74, h = 40, r = h / 2;
    ctx.fillStyle = on ? "#e3201b" : "#4a4a4a";
    ctx.beginPath(); ctx.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); ctx.lineTo(x + w - r, y); ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(on ? x + w - r : x + r, y + r, r - 5, 0, Math.PI * 2); ctx.fill();
  }
  function masthead(ctx, W, top, on) {
    var M = 72;
    ctx.fillStyle = "#000"; ctx.fillRect(0, top, W, 116);
    setFont(ctx, 900, 38);
    var tw = ctx.measureText("SWITCH OFF").width + 28;
    ctx.fillStyle = on ? "#bb1919" : "#fff"; ctx.fillRect(M, top + 32, tw, 54);
    ctx.fillStyle = on ? "#fff" : "#000"; ctx.textBaseline = "middle"; ctx.fillText("SWITCH OFF", M + 14, top + 61);
    setFont(ctx, 700, 26); ctx.fillStyle = "#fff"; ctx.fillText("the BBC, explained", M + tw + 18, top + 60);
    setFont(ctx, 900, 22);
    var label = "BBC FUNDING " + (on ? "ON" : "OFF"), lw = ctx.measureText(label).width;
    ctx.fillStyle = "#fff"; ctx.fillText(label, W - M - lw, top + 60);
    switchIcon(ctx, W - M - lw - 92, top + 40, on);
    ctx.textBaseline = "top";
    return top + 116;
  }
  function footer(ctx, W, bottom, on) {
    var M = 72, h = 128, y = bottom - h;
    ctx.fillStyle = "#000"; ctx.fillRect(0, y, W, h);
    ctx.fillStyle = on ? "#bb1919" : "#555"; ctx.fillRect(0, y, W, 6);
    setFont(ctx, 900, 24);
    var t = "Not an official BBC website", tw = ctx.measureText(t).width;
    ctx.fillStyle = on ? "#bb1919" : "#555"; ctx.fillRect(M, y + 30, tw + 24, 40);
    ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.fillText(t, M + 12, y + 51);
    setFont(ctx, 400, 22); ctx.fillStyle = "#cfcfcf";
    var addr = siteAddress();
    ctx.fillText(addr ? "Independent explainer · " + addr : "Independent explainer · every figure is sourced on the site", M, y + 96);
    ctx.textBaseline = "top";
    return y;
  }

  /* ---------- pictures of the numbers ---------- */
  function vizRing(ctx, v, x, y, w, h, T) {
    var R = Math.min(w, h) / 2, cx = x + R, cy = y + h / 2, lw = Math.max(24, R * 0.2);
    if (w > h * 1.6) cx = x + R; else cx = x + w / 2;
    ctx.lineWidth = lw;
    ctx.strokeStyle = T.track; ctx.beginPath(); ctx.arc(cx, cy, R - lw / 2, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = T.accent; ctx.beginPath(); ctx.arc(cx, cy, R - lw / 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v.value / 100); ctx.stroke();
    var label = (Math.round(v.value * 10) / 10) + "%", px = Math.round(R * 0.6);
    setFont(ctx, 800, px);
    while (ctx.measureText(label).width > (R - lw) * 1.7 && px > 20) { px -= 4; setFont(ctx, 800, px); }
    ctx.fillStyle = T.ink; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, cx, cy + px * 0.04);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    if (v.caption && w > h * 1.6) {
      /* what the number means, beside the ring */
      var gx = x + R * 2 + 48, gw = w - R * 2 - 48, cpx = 40, cb;
      do { cb = block(ctx, v.caption, cpx, 700, gw, 1.25); cpx -= 2; } while (cb.h > h && cpx > 18);
      drawBlock(ctx, cb, gx, cy - cb.h / 2, T.ink);
    }
  }
  function vizUnits(ctx, v, x, y, w, h, T) {
    var n = v.n, gap = 16, cell = Math.max(40, Math.min((w - 60) / (n + 1) - gap, h - 60, 170));
    var by = y + (h - cell - 46) / 2;
    ctx.fillStyle = T.accent;
    for (var i = 0; i < n; i++) ctx.fillRect(x + i * (cell + gap), by, cell, cell);
    var ox = x + n * (cell + gap) + 44;
    ctx.fillStyle = T.track; ctx.fillRect(ox, by, cell, cell);
    ctx.strokeStyle = T.ink; ctx.lineWidth = 4; ctx.strokeRect(ox + 2, by + 2, cell - 4, cell - 4);
    setFont(ctx, 800, 26); ctx.fillStyle = T.ink;
    ctx.fillText(v.a || "BBC", x, by + cell + 16);
    var bl = v.b || "Everyone else", bw = ctx.measureText(bl).width;
    ctx.fillText(bl, Math.min(ox, x + w - bw), by + cell + 16);
    setFont(ctx, 900, Math.round(cell * 0.55)); ctx.fillStyle = T.accentInk; ctx.textBaseline = "middle";
    ctx.fillText(n + "×", x + 14, by + cell / 2 + 2); ctx.textBaseline = "top";
  }
  function vizBars(ctx, v, x, y, w, h, T) {
    var items = v.items, max = v.max || Math.max.apply(null, items.map(function (d) { return d.value; })) * 1.15;
    var row = Math.min(118, h / items.length), bh = Math.round(row * 0.42), valW = 150;
    var oy = y + (h - items.length * row) / 2;
    items.forEach(function (d, i) {
      var ry = oy + i * row;
      setFont(ctx, 700, Math.round(Math.min(28, row * 0.24))); ctx.fillStyle = T.ink; ctx.fillText(d.label, x, ry);
      var track = w - valW, bw = track * d.value / max, by = ry + row * 0.34;
      ctx.fillStyle = T.track; ctx.fillRect(x, by, track, bh);
      ctx.fillStyle = d.hl ? T.accent : T.ink; ctx.globalAlpha = d.hl ? 1 : 0.5; ctx.fillRect(x, by, bw, bh); ctx.globalAlpha = 1;
      setFont(ctx, 800, Math.round(bh * 0.85)); ctx.fillStyle = T.ink;
      ctx.fillText((v.prefix || "") + d.value + (v.unit || ""), x + bw + 14, by + bh * 0.08);
    });
  }
  function vizStack(ctx, v, x, y, w, h, T) {
    var tot = v.items.reduce(function (a, d) { return a + d.value; }, 0), cx = x;
    var rows = v.items.length, legendH = rows * 44 + 20, bh = Math.max(60, Math.min(130, h - legendH - 54));
    setFont(ctx, 800, 30); ctx.fillStyle = T.ink; ctx.fillText(v.total || "", x, y);
    var by = y + 50;
    var col = function (i) { return v.items[i].color || T.palette[i % T.palette.length]; };
    var inkOn = function (hex) { var n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) > 150 ? "#000" : "#fff"; };
    v.items.forEach(function (d, i) {
      var sw = w * d.value / tot;
      ctx.fillStyle = col(i); ctx.fillRect(cx, by, sw - 5, bh);
      if (sw > 120 && d.short) { setFont(ctx, 800, 30); ctx.fillStyle = inkOn(col(i)); ctx.textBaseline = "middle"; ctx.fillText(d.short, cx + 14, by + bh / 2); ctx.textBaseline = "top"; }
      cx += sw;
    });
    var ly = by + bh + 24;
    v.items.forEach(function (d, i) {
      var lx = x, yy = ly + i * 44;
      ctx.fillStyle = col(i); ctx.fillRect(lx, yy + 2, 26, 26);
      ctx.strokeStyle = T.ink; ctx.lineWidth = 2; ctx.globalAlpha = 0.5; ctx.strokeRect(lx, yy + 2, 26, 26); ctx.globalAlpha = 1;
      setFont(ctx, 400, 24); ctx.fillStyle = T.ink; ctx.fillText(d.label, lx + 38, yy + 3);
    });
  }
  var mapBox = null;
  function ukBounds() {
    if (mapBox) return mapBox;
    var xs = [], ys = [];
    ["england", "wales", "scotland", "ni"].forEach(function (k) {
      (window.UKMAP[k] || "").replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, function (_, a, b) { xs.push(+a); ys.push(+b); return ""; });
    });
    var mn = function (a) { return a.reduce(function (m, v) { return v < m ? v : m; }, Infinity); };
    var mx = function (a) { return a.reduce(function (m, v) { return v > m ? v : m; }, -Infinity); };
    mapBox = { x0: mn(xs), x1: mx(xs), y0: mn(ys), y1: mx(ys) };
    return mapBox;
  }
  function vizMap(ctx, v, x, y, w, h, T) {
    var mapW = v.bars ? w * 0.42 : w, b = ukBounds();
    var s = Math.min(mapW / (b.x1 - b.x0), (h - 40) / (b.y1 - b.y0));
    var ox = x + (mapW - (b.x1 - b.x0) * s) / 2, oy = y + (h - 40 - (b.y1 - b.y0) * s) / 2;
    var pick = v.nation && v.nation !== "uk";
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-b.x0, -b.y0);
    ["england", "wales", "scotland", "ni"].forEach(function (k) {
      var p = new Path2D(window.UKMAP[k]), hl = pick && k === v.nation;
      ctx.fillStyle = hl ? T.accent : T.ink; ctx.globalAlpha = hl ? 1 : (pick ? 0.14 : 0.22);
      ctx.fill(p);
    });
    ctx.restore(); ctx.globalAlpha = 1;
    (v.pins || []).forEach(function (p) {
      var px = ox + (p.x - b.x0) * s, py = oy + (p.y - b.y0) * s, r = p.dim ? 6 : 10;
      ctx.globalAlpha = p.dim ? 0.3 : 1;
      if (p.kind === "bbc") { ctx.fillStyle = T.bbcPin; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 3; ctx.stroke(); }
      else { ctx.fillStyle = "#000"; ctx.fillRect(px - r, py - r, r * 2, r * 2); ctx.strokeStyle = T.texture === "grid" ? "#fff" : "#bbb"; ctx.lineWidth = 2; ctx.strokeRect(px - r, py - r, r * 2, r * 2); }
      ctx.globalAlpha = 1;
    });
    if (v.pins && v.pins.length) {
      var ky = y + h - 28;
      setFont(ctx, 700, 22);
      ctx.fillStyle = T.bbcPin; ctx.beginPath(); ctx.arc(x + 11, ky + 11, 10, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = T.ink; ctx.fillText("BBC base", x + 30, ky);
      ctx.fillStyle = "#000"; ctx.fillRect(x + 150, ky + 1, 20, 20);
      ctx.fillStyle = T.ink; ctx.fillText("International studio", x + 180, ky);
    }
    if (v.bars) vizBars(ctx, v.bars, x + mapW + 36, y, w - mapW - 36, h - 40, T);
  }
  function vizFacts(ctx, v, x, y, w, h, T) {
    var row = Math.min(130, h / v.items.length);
    v.items.forEach(function (it, i) {
      var ry = y + i * row;
      ctx.fillStyle = T.rule; ctx.fillRect(x, ry, w, 4);
      setFont(ctx, 900, 22); ctx.fillStyle = T.soft; ctx.fillText(String(it[0]).toUpperCase(), x, ry + 16);
      drawBlock(ctx, block(ctx, String(it[1]), Math.round(Math.min(40, row * 0.3)), 800, w, 1.1, 2), x, ry + 48, T.ink);
    });
  }
  var VIZ = { ring: vizRing, units: vizUnits, bars: vizBars, stack: vizStack, map: vizMap, facts: vizFacts };
  function vizHeight(v, sz, avail) {
    if (!v || !VIZ[v.type]) return 0;
    if (v.type === "map" && !(window.UKMAP && window.Path2D)) return 0;
    var share = { ring: 0.4, units: 0.3, bars: 0.34, stack: 0.4, map: 0.54, facts: 0.5 }[v.type];
    if (v.type === "bars") share = Math.min(0.48, 0.08 + v.items.length * 0.09);
    if (v.type === "facts") share = Math.min(0.55, v.items.length * 0.15);
    if (v.type === "ring" && sz.h <= 1080) share = 0.34;
    return Math.round(avail * share);
  }

  /* ---------- photos ---------- */
  var imgCache = {};
  function loadImage(src) {
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise(function (ok) {
      var im = new Image();
      if (/^https?:/.test(src) && src.indexOf(location.origin) !== 0) im.crossOrigin = "anonymous";
      im.onload = function () { ok(im); }; im.onerror = function () { ok(null); };
      im.src = src;
    });
    return imgCache[src];
  }
  function photo(ctx, im, x, y, w, h, credit, T) {
    var r = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / r, sh = h / r;
    var sx = (im.naturalWidth - sw) / 2, sy = (im.naturalHeight - sh) / 3;
    ctx.drawImage(im, sx, sy, sw, sh, x, y, w, h);
    var g = ctx.createLinearGradient(0, y + h * 0.55, 0, y + h);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.65)");
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = T.rule === "#000000" ? "#000" : T.rule; ctx.fillRect(x, y + h - 6, w, 6);
    if (credit) {
      setFont(ctx, 400, 18); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.textBaseline = "bottom"; ctx.textAlign = "right";
      var c = credit; while (ctx.measureText(c).width > w - 40 && c.length > 10) c = c.slice(0, -2);
      ctx.fillText(c === credit ? credit : c + "…", x + w - 20, y + h - 16);
      ctx.textAlign = "left"; ctx.textBaseline = "top";
    }
  }

  /* ---------- the card ---------- */
  function draw(canvas, s, sz, on, themeKey, im) {
    var W = sz.w, H = sz.h, M = 72, inner = W - M * 2;
    var T = THEMES[themeKey && themeKey !== "auto" ? themeKey : (on ? "red" : "black")];
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    /* stories: keep text clear of the app's own top and bottom bars */
    var story = H > 1800, safeTop = story ? 150 : 0, safeBottom = story ? 190 : 0;
    var hasViz = !!(s.viz && vizHeight(s.viz, sz, 1000));
    var body = s.body;
    if (hasViz && s.viz.type === "ring" && body) { s.viz.caption = clip(body, 170); body = ""; }
    background(ctx, W, H, T, !hasViz && /^[£\d]/.test(s.figure || "") && (s.figure || "").length <= 4 ? s.figure : "");
    if (story) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, safeTop); ctx.fillRect(0, H - safeBottom, W, safeBottom); }
    var top = masthead(ctx, W, safeTop, on) + (story ? 70 : 50);
    if (im) {
      var ph = Math.round((H - safeTop - safeBottom) * (story ? 0.3 : H > 1100 ? 0.3 : 0.26));
      if (hasViz) ph = Math.round(ph * 0.75);
      photo(ctx, im, 0, top - (story ? 70 : 50), W, ph, s.image && s.image.credit, T);
      top += ph - (story ? 30 : 20);
    }
    var bottomY = footer(ctx, W, H - safeBottom, on) - (story ? 56 : 38);
    var avail = bottomY - top;
    var vh0 = hasViz ? vizHeight(s.viz, sz, avail) : 0, vh = vh0;
    var srcLine = s.source ? "Source: " + s.source : "";
    var showFig = !!s.figure && (!hasViz || s.viz.type === "facts" || s.viz.type === "stack");
    var L, f;
    for (var k = 0; k < 40; k++) {
      f = (story ? 1.12 : 1) * Math.pow(0.95, k);
      var bodyLines = k > 20 ? 3 : k > 12 ? 4 : 0;
      L = {
        kick: block(ctx, (s.kicker || "").toUpperCase(), Math.round(24 * Math.max(f, 0.8)), 900, inner - 24, 1.2, 1),
        fig: block(ctx, showFig ? s.figure : "", Math.round((s.figure && s.figure.length > 7 ? 104 : hasViz ? 120 : 170) * f), 800, inner, 1.0),
        title: block(ctx, s.title, Math.round((hasViz ? 66 : 82) * f), 800, inner, 1.06, 4),
        body: block(ctx, body, Math.round(34 * f), 400, inner, 1.36, bodyLines),
        crit: block(ctx, s.criticism ? "Fair criticism: " + s.criticism : "", Math.round(27 * f), 400, inner - 30, 1.36, k > 16 ? 3 : 0),
        src: block(ctx, srcLine, Math.round(21 * Math.max(f, 0.85)), 400, inner, 1.3, 2)
      };
      L.gap = Math.round(28 * f);
      L.total = L.kick.h + 34 + (L.fig.h ? L.fig.h + L.gap : 0) + L.title.h + (vh ? vh + L.gap * 2 : 0) +
        (L.body.h ? L.gap + L.body.h : 0) + (L.crit.h ? L.gap + L.crit.h : 0) + (L.src.h ? L.gap * 1.4 + L.src.h : 0);
      if (L.total <= avail && !L.fig.wide && !L.title.wide) break;
      if (vh && k >= 10) vh = Math.round(vh0 * Math.pow(0.95, k - 9));
    }
    var y = top + Math.max(0, Math.round((avail - L.total) * (story ? 0.42 : 0.32)));
    ctx.fillStyle = T.rule; ctx.fillRect(M, y + 2, 10, L.kick.px + 4);
    drawBlock(ctx, L.kick, M + 24, y + 4, T.ink); y += L.kick.h + 34;
    if (L.fig.h) y = drawBlock(ctx, L.fig, M, y, T.ink) + L.gap;
    y = drawBlock(ctx, L.title, M, y, T.ink);
    if (vh) {
      y += L.gap;
      ctx.save(); VIZ[s.viz.type](ctx, s.viz, M, y, inner, vh, T); ctx.restore();
      y += vh + L.gap;
    }
    if (L.body.h) y = drawBlock(ctx, L.body, M, y + L.gap, T.soft);
    if (L.crit.h) {
      y += L.gap;
      ctx.fillStyle = T.rule; ctx.fillRect(M, y, 8, L.crit.h);
      y = drawBlock(ctx, L.crit, M + 30, y, T.ink);
    }
    if (L.src.h) {
      y += L.gap * 1.4;
      ctx.fillStyle = T.soft; ctx.globalAlpha = 0.5; ctx.fillRect(M, y - 16, 120, 3); ctx.globalAlpha = 1;
      drawBlock(ctx, L.src, M, y, T.soft);
    }
  }

  /* ---------- dialog ---------- */
  function seg(group, items, label) {
    return '<div class="cd-seg seg-ctl" role="group" aria-label="' + label + '">' +
      Object.keys(items).map(function (k) { return '<button type="button" data-' + group + '="' + k + '" aria-pressed="false">' + items[k].label + (items[k].note ? "<small>" + items[k].note + "</small>" : "") + "</button>"; }).join("") + "</div>";
  }
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "card-dlg";
    dlg.setAttribute("aria-labelledby", "card-dlg-h");
    dlg.innerHTML =
      '<button type="button" class="close" data-close aria-label="Close">×</button>' +
      '<h2 id="card-dlg-h">Image card</h2>' +
      '<p class="cd-sub">For Instagram, stories and other apps that share pictures. "Match switch" is red when BBC funding is on and black when it is off.</p>' +
      '<div class="cd-opts"><div><span class="cd-l">Size</span>' + seg("size", SIZES, "Size") + "</div>" +
      '<div><span class="cd-l">Colour</span>' + seg("theme", THEMES, "Colour") + "</div></div>" +
      '<div class="cd-preview"><canvas aria-hidden="true"></canvas><img alt=""></div>' +
      '<div class="cd-actions">' +
      '<button type="button" class="cd-btn primary" data-act="share" hidden>Share image</button>' +
      '<a class="cd-btn primary" data-act="download" download="switch-off-card.png" href="#">Download image</a>' +
      '<button type="button" class="cd-btn" data-act="caption">Copy caption with link</button>' +
      "</div>" +
      '<p class="cd-note">Instagram doesn\'t make links in posts clickable, so the caption includes the link to paste in your bio or a story link sticker.</p>';
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) return dlg.close();
      var sb = e.target.closest("[data-size]");
      if (sb) { size = sb.getAttribute("data-size"); render(); return; }
      var tb = e.target.closest("[data-theme]");
      if (tb) { theme = tb.getAttribute("data-theme"); render(); return; }
      var a = e.target.closest("[data-act]"); if (!a) return;
      var act = a.getAttribute("data-act");
      if (act === "caption") { e.preventDefault(); copyCaption(); }
      if (act === "share") { e.preventDefault(); shareImage(); }
    });
    dlg.addEventListener("close", function () { if (opener) opener.focus(); });
  }
  function fileName() {
    return ("switch-off-" + (spec.title || "card")).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) + "-" + size + ".png";
  }
  function caption() {
    return spec.title + (spec.body ? "\n\n" + clip(spec.body, 220) : "") + "\n\n" + Share.url(spec.id) + "\n\nAn independent explainer. Not an official BBC website.";
  }
  function status(msg) {
    var t = dlg.querySelector(".share-toast");
    if (!t) { t = document.createElement("div"); t.className = "share-toast"; t.setAttribute("role", "status"); dlg.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  function copyCaption() {
    var t = caption();
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { status("Caption copied"); }, function () { window.prompt("Copy this caption", t); });
    else window.prompt("Copy this caption", t);
  }
  var lastBlob = null;
  function shareImage() {
    if (!lastBlob) return;
    var file = new File([lastBlob], fileName(), { type: "image/png" });
    navigator.share({ files: [file], title: spec.title, text: caption() }).catch(function () {});
  }
  var current = { id: "", title: "" };
  function render() {
    var canvas = dlg.querySelector("canvas"), img = dlg.querySelector("img"), on = window.BBC.isOn();
    spec = readSpec(current.id, current.title); spec.id = current.id;
    dlg.querySelectorAll("[data-size]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-size") === size)); });
    dlg.querySelectorAll("[data-theme]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-theme") === theme)); });
    var drawn = spec;
    var finish = function (im) {
      if (drawn !== spec) return;
      draw(canvas, spec, SIZES[size], on, theme, im);
      try { canvas.toBlob(done, "image/png"); } catch (e) { draw(canvas, spec, SIZES[size], on, theme, null); canvas.toBlob(done, "image/png"); }
    };
    if (spec.image && spec.image.src) loadImage(spec.image.src).then(finish); else finish(null);
    img.alt = "Image card: " + spec.title + (spec.figure ? ", " + spec.figure : "") + ". BBC funding " + (on ? "on" : "off") + ".";
    img.className = "cd-" + size;
    function done(blob) {
      if (!blob) return;
      lastBlob = blob;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      blobUrl = URL.createObjectURL(blob);
      img.src = blobUrl;
      var dl = dlg.querySelector('[data-act="download"]');
      dl.href = blobUrl; dl.setAttribute("download", fileName());
      var canFile = false;
      try { canFile = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], "x.png", { type: "image/png" })] })); } catch (e) {}
      dlg.querySelector('[data-act="share"]').hidden = !canFile;
    }
  }

  window.Cards = {
    SIZES: SIZES, THEMES: THEMES,
    spec: readSpec,
    draw: draw,
    open: function (id, title, from) {
      if (!dlg) build();
      opener = from || null;
      current = { id: id, title: title };
      render();
      dlg.querySelector("#card-dlg-h").textContent = "Image card: " + spec.title;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      dlg.querySelector('[data-size][aria-pressed="true"]').focus();
    }
  };
  if (window.BBC) window.BBC.onChange(function () { if (dlg && dlg.open) render(); });
})();
