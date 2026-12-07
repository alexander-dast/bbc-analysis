/* On Location: UK map of BBC bases and international studios, plus two bar charts.
   Needs data/ukmap.js (window.UKMAP), data/locations.js (window.LOCATIONS, LOC_FIGURES) and common.js. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var K = Math.cos(54.5 * Math.PI / 180);
  function proj(lon, lat) { return [(lon + 11) * K * 100, (61 - lat) * 100]; } /* must match tools/make_ukmap.py */
  var L = window.LOCATIONS, F = window.LOC_FIGURES;
  var byId = {}; L.forEach(function (d) { byId[d.id] = d; });
  var kindFilter = "all", selected = null;

  /* Map frames, in lon/lat */
  var MAIN = { lon0: -9.9, lon1: 2.0, lat0: 49.85, lat1: 60.95, W: 700 };
  var INSET = { lon0: -1.06, lon1: -0.04, lat0: 51.33, lat1: 51.75, W: 680 };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function frame(f) {
    var a = proj(f.lon0, f.lat1), b = proj(f.lon1, f.lat0);
    var s = f.W / (b[0] - a[0]);
    f.H = Math.round((b[1] - a[1]) * s);
    f.s = s; f.x0 = a[0]; f.y0 = a[1];
    f.px = function (lon, lat) { var p = proj(lon, lat); return [(p[0] - f.x0) * s, (p[1] - f.y0) * s]; };
    f.inside = function (d) { return d.lon >= f.lon0 && d.lon <= f.lon1 && d.lat >= f.lat0 && d.lat <= f.lat1; };
    return f;
  }

  function drawLand(svg, f) {
    svg.setAttribute("viewBox", "0 0 " + f.W + " " + f.H);
    var g = el("g", { transform: "scale(" + f.s + ") translate(" + (-f.x0) + "," + (-f.y0) + ")" }, svg);
    ["ireland", "ni", "england", "wales", "scotland", "iom"].forEach(function (k) {
      if (!window.UKMAP[k]) return;
      el("path", { d: window.UKMAP[k], "class": "land" + (k === "ireland" ? " ie" : ""), "vector-effect": "non-scaling-stroke" }, g);
    });
  }

  /* Push overlapping markers apart a little, keeping each near its true spot */
  function spread(pts, minD) {
    for (var it = 0; it < 60; it++) {
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
        var a = pts[i], b = pts[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
        if (d < minD) { var m = (minD - d) / 2; dx /= d; dy /= d; a.x -= dx * m; a.y -= dy * m; b.x += dx * m; b.y += dy * m; }
      }
    }
  }

  var pinEls = [];
  function drawPins(svg, f, sites, r, labels) {
    var pts = sites.map(function (d) { var p = f.px(d.lon, d.lat); return { d: d, x: p[0], y: p[1] }; });
    spread(pts, r * 2 + 3);
    var gl = el("g", {}, svg);
    pts.forEach(function (p) {
      var d = p.d;
      var g = el("g", { "class": "pin " + d.kind + (d.status === "closed" ? " closed" : ""), tabindex: "0", role: "button",
        "aria-label": d.name + ", " + d.place + (d.kind === "bbc" ? " (BBC)" : " (international)"), "data-id": d.id,
        transform: "translate(" + p.x.toFixed(1) + "," + p.y.toFixed(1) + ")" }, gl);
      el("circle", { "class": "hit", r: r * 1.9 }, g);
      if (d.kind === "intl") el("rect", { "class": "m", x: -r, y: -r, width: r * 2, height: r * 2 }, g);
      else el("circle", { "class": "m", r: r }, g);
      g.addEventListener("click", function () { select(d.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(d.id); } });
      g.addEventListener("mousemove", function (e) { Tip.show("<b>" + esc(d.name) + "</b><br>" + esc(d.place), e.pageX, e.clientY); });
      g.addEventListener("mouseleave", function () { Tip.hide(); });
      pinEls.push(g);
    });
    var gt = el("g", { "class": "labels" }, svg);
    (labels || []).forEach(function (lb) {
      var p = f.px(lb.lon, lb.lat);
      var t = el("text", { x: p[0] + (lb.dx || 0), y: p[1] + (lb.dy || 0), "text-anchor": lb.a || "start", "class": "lbl" }, gt);
      t.textContent = lb.t;
      t.style.cssText = "font-size:" + (lb.size || 14) + "px;font-weight:" + (lb.w || 700) + ";fill:" + (lb.c || "#141414") + ";paint-order:stroke;stroke:#eef3f6;stroke-width:4px;stroke-linejoin:round;pointer-events:none";
    });
  }

  function buildMaps() {
    var main = frame(MAIN), inset = frame(INSET);
    var svgM = document.getElementById("uk-map"), svgI = document.getElementById("se-map");
    drawLand(svgM, main); drawLand(svgI, inset);

    /* inset box on the main map */
    var a = main.px(INSET.lon0, INSET.lat1), b = main.px(INSET.lon1, INSET.lat0);
    var box = el("rect", { "class": "inset-box", x: a[0], y: a[1], width: b[0] - a[0], height: b[1] - a[1] }, svgM);
    var cl = el("g", { "class": "cluster", transform: "translate(" + (b[0] + 22) + "," + (a[1] - 18) + ")" }, svgM);
    el("circle", { r: 18 }, cl);
    var ct = el("text", { y: 5 }, cl); ct.id = "cluster-n";

    drawPins(svgM, main, L.filter(function (d) { return !d.se; }), 10, [
      { t: "Salford", lon: -2.2975, lat: 53.4725, dx: 16, dy: 5 },
      { t: "Cardiff", lon: -3.15, lat: 51.47, dx: -14, dy: 24, a: "end" },
      { t: "Bristol", lon: -2.6105, lat: 51.4655, dx: 14, dy: 22 },
      { t: "Birmingham", lon: -1.881, lat: 52.4755, dx: 16, dy: 5 },
      { t: "Glasgow area", lon: -4.2945, lat: 55.8585, dx: 2, dy: 32, a: "middle" },
      { t: "Belfast", lon: -5.9, lat: 54.6, dx: -26, dy: 34, a: "middle" },
      { t: "Ardross", lon: -4.336, lat: 57.733, dx: 16, dy: 5 },
      { t: "London & South East", lon: -0.55, lat: 51.33, dx: 0, dy: 30, a: "middle", size: 13 }
    ]);
    drawPins(svgI, inset, L.filter(function (d) { return d.se; }), 11, [
      { t: "Central London", lon: -0.128, lat: 51.507, dx: 0, dy: 4, a: "middle", size: 13, w: 400, c: "#6e6e6e" },
      { t: "Borehamwood", lon: -0.265, lat: 51.655, dx: 0, dy: -30, a: "middle" },
      { t: "Leavesden", lon: -0.418, lat: 51.692, dx: 18, dy: -10 },
      { t: "Pinewood", lon: -0.5345, lat: 51.5495, dx: 18, dy: 5 },
      { t: "Shepperton", lon: -0.463, lat: 51.407, dx: 18, dy: 5 },
      { t: "Longcross", lon: -0.594, lat: 51.383, dx: -18, dy: 5, a: "end" },
      { t: "Bray", lon: -0.674, lat: 51.495, dx: -18, dy: 5, a: "end" },
      { t: "Shinfield", lon: -0.955, lat: 51.414, dx: 18, dy: 5 },
      { t: "Television Centre", lon: -0.2265, lat: 51.51, dx: 0, dy: 30, a: "middle" }
    ]);
    /* central London marker */
    var c = inset.px(-0.128, 51.507);
    el("circle", { cx: c[0], cy: c[1] - 18, r: 4, fill: "#6e6e6e" }, svgI);
  }

  function filterPins() {
    pinEls.forEach(function (g) {
      var d = byId[g.getAttribute("data-id")];
      g.classList.toggle("dim", kindFilter !== "all" && d.kind !== kindFilter);
      g.classList.toggle("sel", d.id === selected);
    });
    var n = L.filter(function (d) { return d.se && (kindFilter === "all" || d.kind === kindFilter); }).length;
    document.getElementById("cluster-n").textContent = n;
    document.querySelectorAll(".loc-list button").forEach(function (b) {
      b.setAttribute("aria-current", String(b.getAttribute("data-id") === selected));
    });
  }

  function offLine(d) {
    if (d.status === "closed") return "Already gone: the BBC ended this production in 2026.";
    if (d.kind === "bbc") return "This work is paid for by BBC commissions. Some shows might move to other broadcasters or streamers, but nobody else is obliged to make programmes here.";
    return "Not directly affected. These studios run on US film and streaming budgets, UK tax reliefs and UK crews.";
  }

  function renderPanel() {
    var p = document.getElementById("loc-panel");
    var d = byId[selected];
    if (!d) {
      p.className = "loc-panel";
      p.innerHTML = '<div class="empty">Select a marker on either map, or a name in the lists below, to see what is made there and who owns it.</div>';
      return;
    }
    p.className = "loc-panel " + d.kind;
    var tag = d.kind === "bbc" ? (d.status === "closed" ? "BBC · closed" : "BBC") : "International";
    p.innerHTML =
      '<div class="ph"><span class="tag">' + tag + '</span><h3>' + esc(d.name) + '</h3><div class="pl">' + esc(d.place) + " · " + esc(d.region) + "</div></div>" +
      '<div class="pb">' +
      (d.owner ? '<p><b class="l">Owner</b>' + esc(d.owner) + "</p>" : "") +
      '<p><b class="l">Made here</b>' + esc(d.what) + "</p>" +
      "<p>" + esc(d.since) + ". " + esc(d.fact) + "</p>" +
      '<p class="off-line off-only"><b>With BBC funding off: </b>' + esc(offLine(d)) + "</p>" +
      '<p class="src">' + d.src.map(function (s) { return '<a href="' + esc(s[1]) + '">' + esc(s[0]) + "</a>"; }).join(" · ") + "</p>" +
      "</div>";
  }

  function select(id) { selected = id; filterPins(); renderPanel(); }

  function buildLists() {
    ["bbc", "intl"].forEach(function (k) {
      var ul = document.getElementById("list-" + k);
      L.filter(function (d) { return d.kind === k; }).forEach(function (d) {
        var li = document.createElement("li");
        li.innerHTML = '<button type="button" class="' + d.kind + (d.status === "closed" ? " closed" : "") + '" data-id="' + d.id + '"><i></i><b>' + esc(d.name) + "</b><small>" + esc(d.place) + "</small></button>";
        li.firstChild.addEventListener("click", function () {
          select(d.id);
          if (window.innerWidth < 860) document.getElementById("loc-panel").scrollIntoView({ behavior: "smooth", block: "center" });
        });
        ul.appendChild(li);
      });
    });
  }

  function buildFilter() {
    var btns = document.querySelectorAll("#kind-filter button");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        kindFilter = b.getAttribute("data-kind");
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        filterPins();
      });
    });
  }

  function buildNations() {
    var box = document.getElementById("nat-chart"), tb = document.querySelector("#nat-table tbody");
    var max = 12;
    F.nations.forEach(function (n) {
      var row = document.createElement("div"); row.className = "nat-row";
      row.innerHTML = '<div class="n">' + n.n + '</div><div class="nat-bars">' +
        '<div class="nat-bar b"><span class="f" style="width:' + (n.bbc / max * 100) + '%"></span><span class="v">' + n.bbc.toFixed(1) + "% BBC</span></div>" +
        '<div class="nat-bar a"><span class="f" style="width:' + (n.all / max * 100) + '%"></span><span class="v">' + n.all.toFixed(1) + "% all PSBs</span></div></div>";
      box.appendChild(row);
      var tr = document.createElement("tr"); tr.innerHTML = "<td>" + n.n + "</td><td>" + n.bbc + "%</td><td>" + n.all + "%</td>"; tb.appendChild(tr);
    });
  }

  function buildStages() {
    var box = document.getElementById("stage-chart"), tb = document.querySelector("#stage-table tbody");
    var max = 50;
    F.stages.forEach(function (s) {
      var has = F.bbcRegions.indexOf(s.r) >= 0;
      var row = document.createElement("div"); row.className = "st-row" + (s.r === "South East" || s.r === "London" ? " se" : "");
      row.innerHTML = '<div class="r"><i class="' + (has ? "" : "no") + '" title="' + (has ? "Major BBC base" : "") + '"></i>' + s.r + '</div><div class="track"><span class="f" style="width:' + (s.v / max * 100) + '%"></span><span class="v">' + s.v.toFixed(1) + "%</span></div>";
      box.appendChild(row);
      var tr = document.createElement("tr"); tr.innerHTML = "<td>" + s.r + "</td><td>" + s.v + "%</td>"; tb.appendChild(tr);
    });
  }

  function stateLine() {
    var bbc = L.filter(function (d) { return d.kind === "bbc" && d.status !== "closed"; });
    var intl = L.filter(function (d) { return d.kind === "intl"; });
    var bbcOut = bbc.filter(function (d) { return !d.se; }).length;
    var intlSE = intl.filter(function (d) { return d.se; }).length;
    var outside = intl.filter(function (d) { return !d.se; }).map(function (d) { return d.place; });
    outside = outside.filter(function (p, i) { return outside.indexOf(p) === i; });
    var s = document.getElementById("state-line");
    if (BBC.isOn()) s.innerHTML = "<b>" + bbc.length + " working BBC sites</b>, " + bbcOut + " of them outside London and the South East. <b>" + intl.length + " international studios</b>, " + intlSE + " of them around London.";
    else s.innerHTML = "<b>" + intl.length + " international studios left.</b> " + intlSE + " sit around London. Outside the South East, only " + outside.join(", ").replace(/, ([^,]*)$/, " and $1") + ".";
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildMaps(); buildLists(); buildFilter(); buildNations(); buildStages();
    filterPins(); renderPanel(); stateLine();
    BBC.onChange(function () { stateLine(); renderPanel(); });
  });
})();
