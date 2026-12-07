/* Landing page (index.html): renders the data-driven sections and re-renders on the switch. */
(function () {
  var Home = window.Home = {
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); },
    srcLinks: function (sources) {
      return (sources || []).map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener">' + Home.esc(s.label) + "</a>"; }).join("; ");
    },
    render: function (on) {
      ["renderDay", "renderDark", "renderReforms", "renderPrecedents"].forEach(function (f) {
        if (Home[f]) Home[f](on);
      });
    }
  };
  document.addEventListener("DOMContentLoaded", function () {
    var legend = document.getElementById("badge-legend");
    if (legend) legend.innerHTML = "Every figure says where it comes from: " +
      Object.keys(Badge.LABELS).map(function (k) { return Badge.html(k); }).join(" ");
    Home.render(BBC.isOn());
    BBC.onChange(Home.render);
  });
})();

/* ---------- What goes dark ---------- */
(function () {
  var REPL = { none: "No replacement", partial: "Partial replacement", yes: "Replacement exists" };
  var built = false, timers = [];
  var narrow = window.matchMedia("(max-width:600px)");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  function build(grid) {
    var D = window.DOMAINS;
    grid.innerHTML = D.map(function (d) {
      return '<details class="dtile repl-' + d.replacement + '" id="dark-' + d.id + '" data-id="' + d.id + '">' +
        '<summary><h3>' + Home.esc(d.title) + '</h3><span class="fig">' + Home.esc(d.figure_on) + '</span><span class="repl-short">' + REPL[d.replacement] + '</span></summary>' +
        '<div class="body">' +
          '<p class="on-text">' + Home.esc(d.label_on) + " " + Badge.html(d.confidence) + "</p>" +
          '<p class="off-line"><b>Without it:</b> ' + Home.esc(d.off_line) + ' <span class="who">Who loses first: ' + Home.esc(d.who_loses_first) + "</span></p>" +
          '<p class="repl">' + REPL[d.replacement] + " " + Badge.html("judgement") + "</p>" +
          '<p class="criticism"><b>Fair criticism:</b> ' + Home.esc(d.criticism) + "</p>" +
          '<p class="src">Sources: ' + Home.srcLinks(d.sources) + ' · <a href="' + d.page + '" data-keep-state>Read more</a></p>' +
          Share.button("dark-" + d.id, d.title, "mini") +
        "</div></details>";
    }).join("");
    setOpen();
    narrow.addEventListener("change", setOpen);
    filterBar(grid, D);
    /* image cards for the tiles (assets/cards.js) */
    window.CardSpecs = window.CardSpecs || {};
    D.forEach(function (d) {
      window.CardSpecs["dark-" + d.id] = function (on) {
        var units = /^(\d+)x$/.exec(d.figure_on);
        return { kicker: "What goes dark without the BBC", title: d.title,
          viz: on && units ? { type: "units", n: +units[1], a: "BBC", b: "All others combined" } : null,
          figure: on ? d.figure_on : REPL[d.replacement],
          body: on ? d.label_on : "Without it: " + d.off_line + " Who loses first: " + d.who_loses_first + ".",
          criticism: d.criticism,
          source: (d.sources || []).slice(0, 2).map(function (s) { return s.label; }).join("; ") + (on ? "" : ". Replacement is our judgement") };
      };
    });
    built = true;
  }
  /* Filter the tiles by whether anything would replace them (?dark= in the URL) */
  function filterBar(grid, D) {
    var kinds = ["all", "none", "partial", "yes"];
    var count = function (k) { return k === "all" ? D.length : D.filter(function (d) { return d.replacement === k; }).length; };
    var bar = document.createElement("div");
    bar.className = "seg-ctl dark-filter"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Show areas");
    bar.innerHTML = kinds.filter(function (k) { return count(k); }).map(function (k) {
      return '<button type="button" data-repl="' + k + '" aria-pressed="false">' + (k === "all" ? "All" : REPL[k]) + " <b>" + count(k) + "</b></button>";
    }).join("");
    grid.parentNode.insertBefore(bar, grid);
    function pick(k) {
      if (kinds.indexOf(k) < 0) k = "all";
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-repl") === k)); });
      grid.querySelectorAll(".dtile").forEach(function (t) { t.hidden = k !== "all" && !t.classList.contains("repl-" + k); });
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-repl]"); if (!b) return;
      var k = b.getAttribute("data-repl"); BBC.setParam("dark", k, "all"); pick(k);
    });
    pick(BBC.param("dark") || "all");
  }
  function setOpen() {
    document.querySelectorAll("#dark-grid details.dtile").forEach(function (t) { t.open = !narrow.matches; });
  }
  Home.renderDark = function (on) {
    var grid = document.getElementById("dark-grid");
    if (!grid || !window.DOMAINS) return;
    if (!built) build(grid);
    var tiles = grid.querySelectorAll(".dtile");
    timers.forEach(clearTimeout); timers = [];
    tiles.forEach(function (t, i) {
      if (on || still.matches) t.classList.toggle("dark", !on);
      else timers.push(setTimeout(function () { t.classList.add("dark"); }, i * 40));
    });
    var n = DOMAINS.filter(function (d) { return d.replacement === "none"; }).length;
    var sum = document.getElementById("dark-summary");
    if (sum) sum.textContent = n + " of " + DOMAINS.length + " areas have no commercial replacement";
  };
})();

/* ---------- A day with the BBC ---------- */
(function () {
  var REPL = { none: "No replacement", partial: "Partial replacement", yes: "Replacement exists" };
  var built = false;
  Home.renderDay = function (on) {
    var ol = document.querySelector("#day ol.day");
    if (!ol || !window.TOUCHPOINTS) return;
    if (!built) {
      ol.innerHTML = TOUCHPOINTS.map(function (t) {
        return '<li class="moment repl-' + t.replacement + '">' +
          '<span class="time">' + Home.esc(t.time) + "</span>" +
          '<div class="m-body"><h3>' + Home.esc(t.service) + "</h3>" +
          '<p class="on-text">' + Home.esc(t.on_text) + "</p>" +
          '<p class="fig-line">' + Home.esc(t.figure) + " " + Badge.html(t.confidence) + "</p>" +
          '<p class="repl">' + REPL[t.replacement] + "</p>" +
          '<p class="off-text">' + Home.esc(t.off_text) + " " + Badge.html("judgement") + "</p>" +
          '<p class="criticism"><b>Fair criticism:</b> ' + Home.esc(t.criticism) + "</p>" +
          '<p class="src">Source: ' + Home.srcLinks(t.sources) + "</p></div></li>";
      }).join("");
      built = true;
    }
    var n = TOUCHPOINTS.filter(function (t) { return t.replacement !== "yes"; }).length;
    var tally = document.getElementById("day-tally");
    if (tally) tally.textContent = n + " of " + TOUCHPOINTS.length + " moments have no free, ad-free replacement";
  };
})();

/* ---------- What needs fixing (identical in both switch states) ---------- */
(function () {
  var KIND = { independent: ["counted", "Independent"], bbc: ["bbc", "The BBC"], advocacy: ["advocacy", "Campaign group"], this_site: ["judgement", "This site"] };
  var done = false;
  Home.renderReforms = function () {
    var box = document.getElementById("reforms");
    if (done || !box || !window.REFORMS) return;
    box.innerHTML = REFORMS.map(function (r) {
      return '<div class="reform" role="row">' +
        '<div class="cell prob" role="cell"><span class="lbl">Problem</span><b>' + Home.esc(r.problem) + "</b></div>" +
        '<div class="cell fig" role="cell"><span class="lbl">The figure</span>' + Home.esc(r.figure) + " " + Badge.html(r.confidence) + "</div>" +
        '<div class="cell fix" role="cell"><span class="lbl">Proposed fix</span>' + Home.esc(r.fix) +
          '<span class="by">Proposed by: ' + Home.esc(r.proposed_by) + ' <span class="badge conf conf-' + KIND[r.proposer_kind][0] + '">' + KIND[r.proposer_kind][1] + "</span></span>" +
          '<span class="src">Source: ' + Home.srcLinks(r.sources) + "</span></div></div>";
    }).join("");
    done = true;
  };
})();

/* ---------- Who wants what (summary of debate.html) ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("debate-demands");
  if (!box || !window.DEMANDS) return;
  box.innerHTML = DEMANDS.map(function (d, i) {
    return '<div class="demand"><span class="n">' + (i + 1) + "</span><h3>" + Home.esc(d.title) + "</h3><p>" + Home.esc(d.summary) + '</p><p class="who"><b>Who asks:</b> ' + Home.esc(d.who) + "</p></div>";
  }).join("");
});

/* ---------- What other countries learned ---------- */
(function () {
  var built = false;
  Home.renderPrecedents = function () {
    var box = document.getElementById("prec-cards");
    if (built || !box || !window.PRECEDENTS) return;
    box.innerHTML = PRECEDENTS.map(function (p) {
      return '<article class="prec"><h3>' + Home.esc(p.country) + ' <span class="yrs">' + Home.esc(p.years) + "</span></h3>" +
        '<p class="bc">' + Home.esc(p.broadcaster) + "</p>" +
        '<p><span class="lbl">Presented as</span>' + Home.esc(p.framed_as) + "</p>" +
        '<p><span class="lbl">What happened</span>' + Home.esc(p.what_happened) + " " + Badge.html(p.confidence) + "</p>" +
        '<p><span class="lbl">Reversed?</span>' + Home.esc(p.reversed_note) + "</p>" +
        '<p class="lesson"><span class="lbl">Lesson</span>' + Home.esc(p.lesson) + " " + Badge.html("judgement") + "</p>" +
        '<p class="uk-eq"><span class="lbl">UK equivalent</span>' + Home.esc(p.uk_equivalent) + "</p>" +
        '<p class="src">Sources: ' + Home.srcLinks(p.sources) + "</p></article>";
    }).join("");
    built = true;
  };
})();

/* "What does it cost you per hour?" slider in #miss */
document.addEventListener("DOMContentLoaded", function () {
  var r = document.getElementById("calc-hours");
  if (!r) return;
  var v = document.getElementById("calc-hours-v"), out = document.getElementById("calc-out");
  var FEE = 180;
  var h0 = parseInt(BBC.param("hours"), 10);
  if (h0 >= 0 && h0 <= 80) r.value = h0;
  function show() {
    var h = +r.value;
    v.textContent = h + (h === 1 ? " hour" : " hours");
    if (h === 0) {
      out.innerHTML = "<b>£180 a year for nothing you use.</b> If you watch live TV on other channels you still need a licence. This is one of the main arguments for changing how the BBC is funded.";
      return;
    }
    var p = FEE / 52 / h * 100;
    var txt = p >= 100 ? "£" + (p / 100).toFixed(2) : Math.round(p) + "p";
    var cmp = p < 8 ? "less than the average adult's 10p" : p <= 12 ? "about the same as the average adult's 10p" : "more than the average adult's 10p";
    out.innerHTML = "<b>About " + txt + " an hour</b>, " + cmp + ". " +
      (BBC.isOn() ? "" : "<span>With BBC funding off you'd keep the £180, and lose those " + h + " hours of programmes, radio and news.</span>");
  }
  r.addEventListener("input", show);
  r.addEventListener("change", function () { BBC.setParam("hours", r.value, "30"); });
  BBC.onChange(show);
  show();
});
