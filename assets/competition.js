/* Fair Play: renders the market cards, crowding-out chart, local news chart and
   studies table, and reacts to the shared BBC switch. */
(function () {
  var M = window.MARKETS || [], SRC = window.COMP_SRC || {}, C = window.CROWD || [],
      L = window.LOCALSHARE || [], ST = window.STUDIES || [];
  var NS = "http://www.w3.org/2000/svg";
  /* image cards (assets/cards.js) */
  window.CardSpecs = window.CardSpecs || {};
  M.forEach(function (m) {
    window.CardSpecs["mk-" + m.id] = function (on) {
      return { kicker: "Does the BBC squeeze its rivals?", title: m.name, figure: m.stat.v,
        body: m.stat.l + (on ? "" : ". Without the BBC: " + m.without),
        criticism: "", source: [m.stat.s, m.withoutS].filter(function (k, i, a) { return SRC[k] && a.indexOf(k) === i; }).map(function (k) { return SRC[k][0]; }).join("; ") + ". Our reading: " + m.verdict };
    };
  });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function link(key, label) {
    var s = SRC[key]; if (!s) return "";
    return '<a href="' + esc(s[1]) + '" rel="noopener" title="' + esc(s[0]) + '">' + esc(label || s[0]) + "</a>";
  }
  function bullets(list) {
    return "<ul>" + list.map(function (b) { return "<li>" + esc(b[0]) + ' <span class="cite">' + link(b[1], "source") + "</span></li>"; }).join("") + "</ul>";
  }
  function stat(x) {
    return '<div class="mk-stat"><b>' + esc(x.v) + "</b><span>" + esc(x.l) + ' <span class="cite">' + link(x.s, "source") + "</span></span></div>";
  }

  /* lean: -2 (crowds in) … +2 (crowds out) → 0–100% along the dial */
  function dial(lean, verdict) {
    var pct = Math.round((lean + 2) / 4 * 100);
    return '<div class="dial" role="img" aria-label="Our reading: ' + esc(verdict) + '"><span class="dial-track"></span><span class="dial-dot" style="left:' + pct + '%"></span></div>';
  }

  function card(m) {
    var srcKeys = [];
    [m.stat.s, m.stat2.s, m.withoutS].concat(m.inn.map(function (b) { return b[1]; }), m.out.map(function (b) { return b[1]; }))
      .forEach(function (k) { if (srcKeys.indexOf(k) < 0) srcKeys.push(k); });
    return '<article class="mk" id="mk-' + m.id + '">' +
      '<header class="mk-h"><h3>' + esc(m.name) + '</h3><span class="mk-v">' + esc(m.verdict) + "</span></header>" +
      dial(m.lean, m.verdict) +
      '<div class="mk-b">' +
      '<div class="mk-stats">' + stat(m.stat) + stat(m.stat2) + "</div>" +
      '<div class="mk-on">' +
      '<div class="mk-in"><h4>Evidence it helps rivals</h4>' + bullets(m.inn) + "</div>" +
      '<div class="mk-out"><h4>Evidence it squeezes them</h4>' + bullets(m.out) + "</div>" +
      "</div>" +
      '<div class="mk-off"><h4>Without the BBC</h4><p>' + esc(m.without) + ' <span class="cite">' + link(m.withoutS, "source") + "</span></p></div>" +
      '<p class="mk-src">Sources: ' + srcKeys.map(function (k) { return link(k); }).join(" · ") + "</p>" + Share.button("mk-" + m.id, m.name, "mini") +
      "</div></article>";
  }

  function crowdChart() {
    var el = $("crowd-chart"); if (!el) return;
    var max = 25, rowH = 58, lw = 0, w = 560, h = C.length * rowH + 30;
    var x = function (v) { return lw + v / max * (w - lw - 10); };
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", C.map(function (c) { return c.k + ": " + c.lo + " to " + c.hi + "% (" + c.m + ")"; }).join("; "));
    var out = "";
    [0, 5, 10, 15, 20, 25].forEach(function (t) {
      out += '<line class="grid" x1="' + x(t) + '" x2="' + x(t) + '" y1="0" y2="' + (h - 22) + '"/>' +
        '<text x="' + x(t) + '" y="' + (h - 6) + '" text-anchor="middle">' + t + "%</text>";
    });
    C.forEach(function (c, i) {
      var y = i * rowH + 8;
      out += '<text class="lbl" x="0" y="' + (y + 12) + '">' + esc(c.k) + "</text>" +
        '<rect class="rng" x="' + x(c.lo) + '" y="' + (y + 20) + '" width="' + Math.max(4, x(c.hi) - x(c.lo)) + '" height="16"/>' +
        (c.hi > 15 ? '<text x="' + (x(c.lo) - 8) + '" y="' + (y + 33) + '" text-anchor="end">' : '<text x="' + (x(c.hi) + 8) + '" y="' + (y + 33) + '">') + esc(c.lo + "–" + c.hi + "% · " + c.m) + "</text>" +
        '<rect class="hit" x="0" y="' + y + '" width="' + w + '" height="' + rowH + '" data-i="' + i + '"/>';
    });
    svg.innerHTML = out;
    el.appendChild(svg);
    svg.addEventListener("mousemove", function (e) {
      var i = e.target.getAttribute && e.target.getAttribute("data-i");
      if (i == null) return Tip.hide();
      var c = C[+i];
      Tip.show("<b>" + esc(c.k) + "</b><br>" + esc(c.lo + "–" + c.hi + "% of commercial income, " + c.m) + "<br><span>From " + esc(c.note) + "</span>", e.clientX, e.clientY);
    });
    svg.addEventListener("mouseleave", function () { Tip.hide(); });
  }

  function localChart() {
    var el = $("local-chart"); if (!el) return;
    var w = 480, h = 230, top = 24, base = 190, bw = 92, gap = (w - L.length * bw) / (L.length + 1);
    var y = function (v) { return base - v / 50 * (base - top); };
    var out = "";
    [0, 25, 50].forEach(function (t) {
      out += '<line class="grid" x1="0" x2="' + w + '" y1="' + y(t) + '" y2="' + y(t) + '"/><text x="0" y="' + (y(t) - 4) + '">' + t + "%</text>";
    });
    L.forEach(function (d, i) {
      var x0 = gap + i * (bw + gap);
      out += '<rect class="bar-bbc" x="' + x0 + '" y="' + y(d.v) + '" width="' + bw + '" height="' + (base - y(d.v)) + '"/>' +
        '<text class="val" x="' + (x0 + bw / 2) + '" y="' + (y(d.v) - 8) + '" text-anchor="middle">' + d.v + "%</text>" +
        '<text class="yr" x="' + (x0 + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle">' + esc(d.y) + "</text>";
    });
    el.innerHTML = '<svg viewBox="0 0 ' + w + " " + (h + 6) + '" role="img" aria-label="BBC share of UK local news page views: ' +
      L.map(function (d) { return d.y + " " + d.v + "%"; }).join(", ") + '">' + out + "</svg>";
  }

  var LEAN = { "in": "Crowds in / no harm", mixed: "Mixed", out: "Crowds out" };
  function studies(f) {
    $("study-rows").innerHTML = ST.filter(function (s) { return f === "all" || s.lean === f; }).map(function (s) {
      var own = /BBC/.test(s.paid) ? " paid-bbc" : /DCMS|government/i.test(s.paid) ? " paid-gov" : "";
      return "<tr><td>" + s.y + "</td><td>" + link(s.s, s.who) + '</td><td><span class="paid' + own + '">' + esc(s.paid) + "</span></td><td>" + esc(s.find) +
        '</td><td><span class="lean lean-' + s.lean + '">' + LEAN[s.lean] + "</span></td></tr>";
    }).join("");
  }

  function stateLine(on) {
    $("state-line").innerHTML = on
      ? "<b>BBC funding is on.</b> It buys 36% of its TV hours from independent producers and sells no adverts. Ofcom can stop any new service that would hurt rivals too much."
      : "<b>BBC funding is off.</b> Commercial radio gains most, and rivals pick up some viewers and ad money. But the research says far less would be spent on new UK programmes, and the shared local reporters would go.";
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("mk-grid").innerHTML = M.map(card).join("");
    crowdChart();
    localChart();
    function pickStudies(f) {
      document.querySelectorAll("#study-filter button").forEach(function (o) { o.setAttribute("aria-pressed", String(o.getAttribute("data-f") === f)); });
      studies(f);
    }
    var f0 = BBC.param("studies");
    pickStudies(document.querySelector('#study-filter button[data-f="' + f0 + '"]') ? f0 : "all");
    document.querySelectorAll("#study-filter button").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        BBC.setParam("studies", f, "all");
        pickStudies(f);
      });
    });
    stateLine(BBC.isOn());
    BBC.onChange(stateLine);
  });
})();
