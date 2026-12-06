(function () {
  // Ofcom Media Nations 2026, share of in-home viewing, 2025 (%)
  var SHARE = [
    { name: "BBC", v: 18, g: "bbc" },
    { name: "ITV", v: 11, g: "psb" },
    { name: "Channel 4", v: 4, g: "psb" },
    { name: "YouTube", v: 15, g: "global" },
    { name: "Netflix", v: 9, g: "global" },
    { name: "Disney+", v: 3, g: "global" },
    { name: "Amazon Prime Video", v: 3, g: "global" },
    { name: "Everything else", v: 37, g: "other" }
  ];
  var COL = { bbc: "var(--bbc)", psb: "var(--psb)", global: "var(--global)", other: "var(--other)" };
  var rest = 100 - 18;
  var OFF = SHARE.map(function (s) { return { name: s.name, g: s.g, v: s.g === "bbc" ? 0 : s.v * 100 / rest }; });

  function fmt(v) { return (Math.round(v * 10) / 10).toString().replace(/\.0$/, "") + "%"; }
  function draw(el, data, ghost) {
    el.innerHTML = "";
    data.forEach(function (s) {
      var d = document.createElement("div");
      d.className = "seg" + (s.g === "other" ? " other" : "");
      d.style.background = COL[s.g];
      d.style.flex = "0 0 calc(" + s.v + "% - 2px)";
      if (s.v === 0) { d.style.flex = "0 0 0"; d.style.padding = "0"; }
      d.textContent = s.v >= 6 ? s.name + " " + fmt(s.v) : "";
      if (ghost) d.style.opacity = ".35";
      d.addEventListener("mousemove", function (e) { Tip.show("<b>" + s.name + "</b>" + fmt(s.v) + " of viewing", e.clientX, e.clientY); });
      d.addEventListener("mouseleave", function () { Tip.hide(); });
      el.appendChild(d);
    });
  }
  function sum(data, g) { return data.filter(function (s) { return s.g === g || (g === "uk" && (s.g === "bbc" || s.g === "psb")); }).reduce(function (a, s) { return a + s.v; }, 0); }
  function render(on) {
    draw(document.getElementById("bar-now"), SHARE, false);
    draw(document.getElementById("bar-off"), OFF, on);
    var c = document.getElementById("callouts");
    c.innerHTML =
      '<div class="callout"><b>' + fmt(sum(SHARE, "uk")) + " → " + fmt(sum(OFF, "uk")) + '</b><span>UK public service broadcasters’ share of viewing</span></div>' +
      '<div class="callout"><b>' + fmt(sum(SHARE, "global")) + " → " + fmt(sum(OFF, "global")) + '</b><span>share for the four global platforms</span></div>' +
      '<div class="callout"><b>26% vs 25%</b><span>Viewers are now as likely to pick Netflix as the BBC when looking for something to watch</span></div>';
  }
  render(BBC.isOn());
  BBC.onChange(render);
})();

/* ---------- licence fee + licences line charts ---------- */
(function () {
  var FEE = [[2010,145.5],[2011,145.5],[2012,145.5],[2013,145.5],[2014,145.5],[2015,145.5],[2016,145.5],[2017,147],[2018,150.5],[2019,154.5],[2020,157.5],[2021,159],[2022,159],[2023,159],[2024,169.5],[2025,174.5],[2026,180]];
  var LIC = [[2014,25.48],[2015,25.56],[2018,26.2],[2020,25.9],[2024,23.9],[2025,23.8],[2026,23.3]];
  var NS = "http://www.w3.org/2000/svg";
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function line(id, data, yMin, yMax, fmt, ticks, notes) {
    var W = 520, H = 230, m = { l: 40, r: 56, t: 14, b: 26 };
    var x0 = data[0][0], x1 = data[data.length - 1][0];
    var X = function (v) { return m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r); };
    var Y = function (v) { return m.t + (1 - (v - yMin) / (yMax - yMin)) * (H - m.t - m.b); };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": document.getElementById(id).previousElementSibling.previousElementSibling.textContent });
    ticks.forEach(function (t) { el("line", { x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t), class: "grid" }, svg); var tx = el("text", { x: m.l - 6, y: Y(t) + 4, "text-anchor": "end" }, svg); tx.textContent = fmt(t); });
    [x0, Math.round((x0 + x1) / 2), x1].forEach(function (yr) { var tx = el("text", { x: X(yr), y: H - 6, "text-anchor": "middle" }, svg); tx.textContent = yr; });
    var d = data.map(function (p, i) { return (i ? "L" : "M") + X(p[0]) + " " + Y(p[1]); }).join("");
    el("path", { d: d, fill: "none", stroke: "#bb1919", "stroke-width": 2, "stroke-linejoin": "round" }, svg);
    var last = data[data.length - 1];
    el("circle", { cx: X(last[0]), cy: Y(last[1]), r: 4, fill: "#bb1919", stroke: "#fff", "stroke-width": 2 }, svg);
    var lt = el("text", { x: X(last[0]) + 8, y: Y(last[1]) + 4, class: "lbl" }, svg); lt.textContent = fmt(last[1]);
    (notes || []).forEach(function (n) { var t = el("text", { x: X(n[0]), y: Y(n[1]) - 10, "text-anchor": "middle" }, svg); t.textContent = n[2]; });
    var step = (W - m.l - m.r) / (x1 - x0);
    data.forEach(function (p) {
      var r = el("rect", { x: X(p[0]) - step / 2, y: m.t, width: Math.max(step, 14), height: H - m.t - m.b, class: "hit" }, svg);
      r.addEventListener("mousemove", function (e) { Tip.show("<b>" + p[0] + "</b>" + fmt(p[1]), e.clientX, e.clientY); });
      r.addEventListener("mouseleave", function () { Tip.hide(); });
    });
    document.getElementById(id).appendChild(svg);
  }
  line("ch-fee", FEE, 140, 185, function (v) { return "£" + (v % 1 ? v.toFixed(2) : v); }, [140, 160, 180], [[2013, 145.5, "Frozen 2010–16"], [2022.5, 159, "Frozen"]]);
  line("ch-lic", LIC, 22, 27, function (v) { return v.toFixed(1).replace(/\.0$/, "") + "m"; }, [22, 24, 26], [[2018, 26.2, "Peak"]]);
})();

/* ---------- presenter pay bars ---------- */
(function () {
  var PAY = [
    { who: "Carolyn McCall", role: "ITV chief executive, 2024", k: 4100, kind: "itv" },
    { who: "Ant & Dec", role: "ITV hosts, press reports, not confirmed by ITV", k: 3300, kind: "unver" },
    { who: "Gary Lineker", role: "BBC, Match of the Day, 2024/25", k: 1350, kind: "bbc" },
    { who: "Scott Mills", role: "BBC Radio 2, 2025/26", k: 745, kind: "bbc" },
    { who: "Greg James", role: "BBC Radio 1, 2025/26", k: 440, kind: "bbc" },
    { who: "Laura Kuenssberg", role: "BBC political editor, 2025/26", k: 405, kind: "bbc" }
  ];
  var max = 4100, box = document.getElementById("pay-bars");
  var COL = { bbc: "var(--red)", itv: "#1c1c1c", unver: "#7a7a7a" };
  PAY.forEach(function (p) {
    var v = p.k >= 1000 ? "£" + (p.k / 1000).toFixed(2).replace(/0$/, "") + "m" : "£" + p.k + "k";
    var row = document.createElement("div");
    row.className = "p" + (p.kind === "unver" ? " unver" : "");
    row.innerHTML = '<div class="who"><b>' + p.who + "</b><span>" + p.role + '</span></div><div class="bar2"><div class="fill" style="width:' + (p.k / max * 80) + "%;background:" + COL[p.kind] + '"></div><span class="val">' + v + (p.kind === "unver" ? " (unverified)" : "") + "</span></div>";
    box.appendChild(row);
  });
})();
