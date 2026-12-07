/* Image cards for Instagram, stories and other apps that share pictures rather than links.
   Drawn in the browser on a <canvas>, in three sizes, in the site's red and black, and always
   marked "Not an official BBC website" with the source and the site's address.
   Loaded on demand by Share.card() in common.js.

   What goes on a card:
   - window.CardSpecs[id]() if a page registers one (the landing page does for "What goes dark" tiles);
   - otherwise it is read from the page: a section's heading and intro, or an item's heading, big figure and first paragraph. */
(function () {
  var SIZES = {
    square: { w: 1080, h: 1080, label: "Square post", note: "1080 × 1080" },
    portrait: { w: 1080, h: 1350, label: "Portrait post", note: "1080 × 1350" },
    story: { w: 1080, h: 1920, label: "Story", note: "1080 × 1920" }
  };
  var FONT = '"Helvetica Neue", Helvetica, Arial, system-ui, sans-serif';
  var size = "portrait", spec = null, dlg = null, opener = null, blobUrl = null;

  function txt(el) { return el ? (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function clip(s, max) {
    s = (s || "").trim();
    if (s.length <= max) return s;
    var cut = s.slice(0, max), dot = cut.lastIndexOf(". ");
    return dot > max * 0.5 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, "") + "…";
  }
  function pageName() {
    var tag = document.querySelector(".brand .tag");
    var cur = document.querySelector(".nav a[aria-current] b, .nav a[aria-current] .long");
    return (cur ? txt(cur) : txt(tag)) || "Switch Off";
  }
  function siteAddress() {
    if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.)/.test(location.hostname)) return "";
    var path = location.pathname.replace(/index\.html$/, "");
    return (location.host + path).replace(/\/$/, "");
  }
  function sourcesIn(el) {
    if (!el) return "";
    var links = el.querySelectorAll(".src a, .src-list a, .note a, .st-src a, .mk-src a, p.src a");
    var seen = [];
    Array.prototype.forEach.call(links, function (a) {
      var t = txt(a); if (t && t !== "Read more" && seen.indexOf(t) < 0 && seen.length < 2) seen.push(t);
    });
    return seen.join("; ");
  }

  function readSpec(id, title) {
    if (window.CardSpecs && window.CardSpecs[id]) return window.CardSpecs[id](window.BBC.isOn());
    var el = document.getElementById(id), s = { kicker: pageName(), title: title, figure: "", body: "", criticism: "", source: "" };
    if (!el) return s;
    if (el.tagName === "SECTION") {
      var h = el.querySelector("h2"); s.title = txt(h) || title;
      var sub = el.querySelector(".sub, .sec-head + p, .row-head + p");
      s.body = txt(sub);
      var big = el.querySelector(".nc-s b, .callout b, .big");
      if (!s.body && big) s.body = txt(big.parentNode);
    } else {
      var h3 = el.querySelector("h3"); s.title = txt(h3) || title;
      var fig = el.querySelector(".fig, .big, .mk-v");
      if (fig) s.figure = txt(fig);
      var ps = el.querySelectorAll("p");
      for (var i = 0; i < ps.length; i++) {
        var t = txt(ps[i]);
        if (t && !/^Sources?:/.test(t) && !ps[i].closest(".share-btn")) { s.body = t; break; }
      }
      var cr = el.querySelector(".criticism"); if (cr) s.criticism = txt(cr).replace(/^Fair criticism:\s*/, "");
    }
    s.source = sourcesIn(el);
    return s;
  }

  /* ---------- drawing ---------- */
  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = "";
    words.forEach(function (w) {
      var t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }
  function block(ctx, text, px, weight, maxW, lh) {
    ctx.font = weight + " " + px + "px " + FONT;
    var lines = text ? wrap(ctx, text, maxW) : [];
    var wide = lines.some(function (l) { return ctx.measureText(l).width > maxW; });
    return { lines: lines, px: px, weight: weight, lh: Math.round(px * lh), h: lines.length * Math.round(px * lh), wide: wide };
  }
  function drawBlock(ctx, b, x, y, color) {
    ctx.font = b.weight + " " + b.px + "px " + FONT; ctx.fillStyle = color; ctx.textBaseline = "top";
    b.lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * b.lh); });
    return y + b.h;
  }
  function pill(ctx, text, x, y, px, bg, fg, padX, padY) {
    ctx.font = "900 " + px + "px " + FONT;
    var w = ctx.measureText(text).width + padX * 2, h = px + padY * 2;
    ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fg; ctx.textBaseline = "top"; ctx.fillText(text, x + padX, y + padY + px * 0.06);
    return w;
  }

  function draw(canvas, s, sz, on) {
    var W = sz.w, H = sz.h, M = 84, inner = W - M * 2;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    var bg = on ? "#bb1919" : "#141414", ink = "#ffffff", soft = on ? "#ffe3e1" : "#cfcfcf";
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    /* masthead */
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, 132);
    var pw = pill(ctx, "SWITCH OFF", M, 40, 40, on ? "#bb1919" : "#ffffff", on ? "#ffffff" : "#000000", 16, 12);
    ctx.font = "700 28px " + FONT; ctx.fillStyle = "#fff"; ctx.textBaseline = "top";
    ctx.fillText("the BBC, explained", M + pw + 20, 52);
    var st = "BBC FUNDING " + (on ? "ON" : "OFF");
    ctx.font = "900 24px " + FONT;
    var sw = ctx.measureText(st).width;
    ctx.fillStyle = on ? "#e3201b" : "#4a4a4a"; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(W - M - sw - 40, 44, sw + 40, 46, 23); else ctx.rect(W - M - sw - 40, 44, sw + 40, 46);
    ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillText(st, W - M - sw - 20, 56);

    /* footer: always says it is unofficial, with source and address */
    var foot = 150, addr = siteAddress();
    ctx.fillStyle = "#000"; ctx.fillRect(0, H - foot, W, foot);
    pill(ctx, "Not an official BBC website", M, H - foot + 30, 26, on ? "#bb1919" : "#555555", "#fff", 10, 6);
    ctx.font = "400 24px " + FONT; ctx.fillStyle = "#cfcfcf";
    ctx.fillText(clip("Independent explainer. " + (addr ? addr : "Every figure is sourced on the page."), 70), M, H - foot + 88);

    /* content: shrink until it fits between masthead and footer */
    var top = 132 + 64, bottom = H - foot - 56, avail = bottom - top;
    var srcLine = s.source ? "Source: " + s.source : "";
    var scale = H >= 1900 ? 1.25 : H >= 1300 ? 1.08 : 1, layout;
    for (var k = 0; k < 30; k++) {
      var f = scale * Math.pow(0.94, k);
      layout = {
        kick: block(ctx, (s.kicker || "").toUpperCase(), Math.round(26 * f), 900, inner, 1.2),
        fig: block(ctx, s.figure, Math.round((s.figure && s.figure.length > 7 ? 96 : 150) * f), 800, inner, 1.05),
        title: block(ctx, s.title, Math.round(76 * f), 800, inner, 1.08),
        body: block(ctx, s.body, Math.round(38 * f), 400, inner, 1.35),
        crit: block(ctx, s.criticism ? "Fair criticism: " + s.criticism : "", Math.round(30 * f), 400, inner - 28, 1.35),
        src: block(ctx, srcLine, Math.round(24 * f), 400, inner, 1.3)
      };
      var L = layout, gap = Math.round(30 * f);
      L.total = L.kick.h + 28 + (L.fig.h ? L.fig.h + gap * 0.6 : 0) + L.title.h + (L.body.h ? gap + L.body.h : 0) + (L.crit.h ? gap + L.crit.h : 0) + (L.src.h ? gap + L.src.h : 0);
      L.gap = gap;
      if (L.total <= avail && !L.fig.wide && !L.title.wide) break;
    }
    var L2 = layout, y = top + Math.max(0, Math.round((avail - L2.total) * 0.35));
    /* page name in a black box */
    ctx.font = "900 " + L2.kick.px + "px " + FONT;
    var kw = ctx.measureText(L2.kick.lines[0] || "").width;
    ctx.fillStyle = "#000"; ctx.fillRect(M, y - 10, kw + 28, L2.kick.px + 20);
    drawBlock(ctx, L2.kick, M + 14, y, "#fff"); y += L2.kick.h + 28;
    if (L2.fig.h) { y = drawBlock(ctx, L2.fig, M, y, ink) + L2.gap * 0.6; }
    y = drawBlock(ctx, L2.title, M, y, ink);
    if (L2.body.h) y = drawBlock(ctx, L2.body, M, y + L2.gap, soft);
    if (L2.crit.h) {
      y += L2.gap;
      ctx.fillStyle = on ? "#000" : "#777"; ctx.fillRect(M, y, 8, L2.crit.h);
      y = drawBlock(ctx, L2.crit, M + 28, y, ink);
    }
    if (L2.src.h) drawBlock(ctx, L2.src, M, y + L2.gap, soft);
  }

  /* ---------- dialog ---------- */
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "card-dlg";
    dlg.setAttribute("aria-labelledby", "card-dlg-h");
    dlg.innerHTML =
      '<button type="button" class="close" data-close aria-label="Close">×</button>' +
      '<h2 id="card-dlg-h">Image card</h2>' +
      '<p class="cd-sub">For Instagram, stories and other apps that share pictures. It follows the BBC switch, so turn it off first for a "funding off" card.</p>' +
      '<div class="cd-sizes seg-ctl" role="group" aria-label="Size">' +
      Object.keys(SIZES).map(function (k) { return '<button type="button" data-size="' + k + '" aria-pressed="false">' + SIZES[k].label + "<small>" + SIZES[k].note + "</small></button>"; }).join("") +
      "</div>" +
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
  function copyCaption() {
    var t = caption(), done = function () { status("Caption copied"); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, function () { window.prompt("Copy this caption", t); });
    else window.prompt("Copy this caption", t);
  }
  function status(msg) {
    var t = document.querySelector(".share-toast");
    if (!t) { t = document.createElement("div"); t.className = "share-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    if (dlg.open && t.parentNode !== dlg) dlg.appendChild(t);
    t.textContent = msg; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  var lastBlob = null;
  function shareImage() {
    if (!lastBlob) return;
    var file = new File([lastBlob], fileName(), { type: "image/png" });
    navigator.share({ files: [file], title: spec.title, text: caption() }).catch(function () {});
  }
  function render() {
    var canvas = dlg.querySelector("canvas"), img = dlg.querySelector("img"), on = window.BBC.isOn();
    dlg.querySelectorAll("[data-size]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-size") === size)); });
    draw(canvas, spec, SIZES[size], on);
    img.alt = "Image card: " + spec.title + (spec.figure ? ", " + spec.figure : "") + ". BBC funding " + (on ? "on" : "off") + ".";
    img.className = "cd-" + size;
    canvas.toBlob(function (blob) {
      lastBlob = blob;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      blobUrl = URL.createObjectURL(blob);
      img.src = blobUrl;
      var dl = dlg.querySelector('[data-act="download"]');
      dl.href = blobUrl; dl.setAttribute("download", fileName());
      var canFile = false;
      try { canFile = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], "x.png", { type: "image/png" })] })); } catch (e) {}
      dlg.querySelector('[data-act="share"]').hidden = !canFile;
    }, "image/png");
  }

  window.Cards = {
    SIZES: SIZES,
    spec: readSpec,
    draw: draw,
    open: function (id, title, from) {
      if (!dlg) build();
      opener = from || null;
      spec = readSpec(id, title); spec.id = id;
      dlg.querySelector("#card-dlg-h").textContent = "Image card: " + spec.title;
      render();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      dlg.querySelector('[aria-pressed="true"]').focus();
    }
  };
  if (window.BBC) window.BBC.onChange(function () { if (dlg && dlg.open) render(); });
})();
