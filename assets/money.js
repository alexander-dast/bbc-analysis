/* Where the licence fee goes. All £m figures are 2025/26 public service spending,
   from the BBC Annual Report 2025/26 as summarised by the NAO (Dec 2026, p.24). */
(function () {
  var SRC = {
    ar: "https://assets.publishing.service.gov.uk/media/6a55f7fca4890e65cce64ea2/BBC_Annual_Report___Accounts_25_26_accessible__3_.pdf",
    nao: "https://www.nao.org.uk/wp-content/uploads/2026/12/dcms-bbc-2025-26.pdf"
  };
  // Licence-fee-funded public service spending, £m. Excludes the £137m Foreign Office
  // grant to the World Service and the £226m spent earning non-licence-fee income.
  var LINES = [
    { k: "tv", name: "TV and iPlayer programmes", m: 1829, g: "content",
      what: "Making and buying programmes for BBC One, Two, Three, Four, CBBC, CBeebies, the News Channel and iPlayer.",
      off: "The BBC stops commissioning programmes made for UK audiences. Netflix and the other streamers keep commissioning, but for the whole world." },
    { k: "radio", name: "Radio and BBC Sounds", m: 553, g: "content",
      what: "Network stations from Radio 1 to Radio 4 and 6 Music, plus local radio in England and stations in the nations.",
      off: "Commercial radio carries on. Ad-free speech, classical and specialist music stations have no obvious buyer." },
    { k: "online", name: "Online: News, Sport, Weather, Bitesize", m: 168, g: "content",
      what: "The BBC website and apps, where spending rose 4% in the year.",
      off: "The UK loses its free, ad-free national news site. Bitesize, which children use for revision, would need another funder." },
    { k: "ws", name: "World Service (licence fee share)", m: 178, g: "outside",
      what: "The licence fee's share of the World Service. The Foreign Office adds a further £137m grant.",
      off: "Only the £137m Foreign Office grant remains. That is less than half of today's budget." },
    { k: "other", name: "Other, including S4C", m: 125, g: "outside",
      what: "Mostly the Welsh-language channel S4C, which has had all its public funding from the licence fee since April 2022.",
      off: "S4C has no other public funder, so the government would have to pay for it directly." },
    { k: "delivery", name: "Getting it to you", m: 608, g: "delivery",
      what: "Content delivery: transmitters, satellite and the systems behind iPlayer and Sounds.",
      off: "Transmission and streaming contracts end with the services." },
    { k: "support", name: "Audience support", m: 257, g: "delivery",
      what: "The BBC's own category for costs that support audiences across its services. It doesn't break it down further.",
      off: "Goes when the services go." },
    { k: "overheads", name: "Corporate overheads", m: 244, g: "running",
      what: "Running the organisation, such as finance, HR, legal and property.",
      off: "Saved, though winding down and pension costs would drag on for years." },
    { k: "collection", name: "Collecting the fee", m: 190, g: "running",
      what: "TV Licensing: payment handling and enforcement. Up from £165.6m the year before.",
      off: "Saved in full. A levy or tax in its place would cost something to collect too." }
  ];
  var GENRES = [
    { name: "Drama and film", m: 448 },
    { name: "Factual and learning", m: 295 },
    { name: "Entertainment and comedy", m: 268 },
    { name: "News and current affairs", m: 263 },
    { name: "Sport", m: 99 },
    { name: "Children's, arts and music (other)", m: 66 },
    { name: "Other TV spend, not split by genre", m: 390 }
  ];
  var GROUPS = [
    { k: "content", name: "Programmes and content", col: "var(--red)" },
    { k: "outside", name: "World Service and S4C", col: "var(--red-deep)" },
    { k: "delivery", name: "Delivery and audience support", col: "#141414" },
    { k: "running", name: "Overheads and collection", col: "#6a6a6a" }
  ];
  var TOTAL = LINES.reduce(function (a, l) { return a + l.m; }, 0); // 4,152
  var FEE = 180;
  function pounds(m) { return m * FEE / TOTAL; }
  function gbp(v) { return "£" + v.toFixed(2); }
  /* The receipt can be read per year, month, week or day (?per= in the URL) */
  var UNITS = { year: { div: 1, l: "a year" }, month: { div: 12, l: "a month" }, week: { div: 365 / 7, l: "a week" }, day: { div: 365, l: "a day" } };
  var unit = UNITS[BBC.param("per")] ? BBC.param("per") : "year";
  function per(v) { var x = v / UNITS[unit].div; return x < 1 ? (Math.round(x * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "p" : "£" + x.toFixed(2); }
  function gm(m) { return m >= 1000 ? "£" + (m / 1000).toFixed(2) + "bn" : "£" + m + "m"; }
  function tip(el, html) {
    el.addEventListener("mousemove", function (e) { Tip.show(html, e.clientX, e.clientY); });
    el.addEventListener("mouseleave", function () { Tip.hide(); });
  }

  // Stacked "receipt" bar of £180, by group.
  function receipt() {
    var bar = document.getElementById("receipt-bar"), leg = document.getElementById("receipt-legend");
    bar.innerHTML = ""; leg.innerHTML = "";
    GROUPS.forEach(function (g) {
      var m = LINES.filter(function (l) { return l.g === g.k; }).reduce(function (a, l) { return a + l.m; }, 0);
      var v = pounds(m), pct = m / TOTAL * 100;
      var s = document.createElement("div");
      s.className = "rseg"; s.style.flex = "0 0 calc(" + pct + "% - 2px)"; s.style.background = g.col;
      s.textContent = pct > 9 ? per(v) : "";
      tip(s, "<b>" + g.name + "</b>" + per(v) + " " + UNITS[unit].l + " (" + Math.round(pct) + "%), " + gm(m) + " in total");
      bar.appendChild(s);
      var l = document.createElement("span");
      l.innerHTML = '<i style="background:' + g.col + '"></i>' + g.name + " <b>" + per(v) + "</b>";
      leg.appendChild(l);
    });
  }

  // One row per line, bar length scaled to the largest line.
  function lines() {
    var wrap = document.getElementById("lf-lines"); wrap.innerHTML = "";
    var max = Math.max.apply(null, LINES.map(function (l) { return l.m; }));
    var gcol = {}; GROUPS.forEach(function (g) { gcol[g.k] = g.col; });
    LINES.forEach(function (l) {
      var v = pounds(l.m);
      var r = document.createElement("div"); r.className = "lf-row"; r.setAttribute("role", "listitem");
      r.innerHTML =
        '<div class="lf-who"><b>' + l.name + '</b><span class="on-only">' + l.what + '</span><span class="off-only">' + l.off + '</span></div>' +
        '<div class="lf-bar"><div class="lf-fill" style="width:' + (l.m / max * 100) + '%;background:' + gcol[l.g] + '"></div></div>' +
        '<div class="lf-val"><b>' + per(v) + '</b><span>' + (unit === "year" ? gbp(v / 12) + " a month" : gbp(v) + " a year") + ' · ' + gm(l.m) + '</span></div>';
      tip(r.querySelector(".lf-bar"), "<b>" + l.name + "</b>" + gm(l.m) + " in 2025/26, " + (l.m / TOTAL * 100).toFixed(1) + "% of licence-fee-funded spending");
      wrap.appendChild(r);
    });
  }

  function genres() {
    var wrap = document.getElementById("genre-bars"); wrap.innerHTML = "";
    var max = Math.max.apply(null, GENRES.map(function (g) { return g.m; }));
    var tv = LINES[0].m;
    GENRES.forEach(function (g) {
      var r = document.createElement("div"); r.className = "hb";
      r.innerHTML = '<span class="hb-l">' + g.name + '</span><span class="hb-t"><i style="width:' + (g.m / max * 100) + '%"></i></span><span class="hb-v">' + gbp(pounds(g.m)) + '</span>';
      tip(r, "<b>" + g.name + "</b>" + gm(g.m) + ", " + Math.round(g.m / tv * 100) + "% of TV programme spend");
      wrap.appendChild(r);
    });
  }

  // BBC's own "per month" breakdowns from earlier years. Categories as the BBC published them.
  var THEN = [
    { y: "2013/14", per: 12.13, src: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/342261/bbc_annualreport_201314_overview_bbcataglance.pdf",
      parts: [["Television", 8.00], ["Radio", 2.30], ["Online", 0.61], ["Other services and production", 0.73], ["Collection and pension deficit", 0.49]] },
    { y: "2020/21", per: 13.13, src: "https://tvlicensing.co.uk/check-if-you-need-one/topics/what-does-your-licence-fee-pay-for-top13",
      parts: [["Television", 6.42], ["Radio", 2.29], ["Online", 1.32], ["Other services and production", 1.10], ["Collection and pension deficit", 0.72], ["World Service", 1.28]] }
  ];
  var THEN_COL = { "Television": "var(--red)", "Radio": "var(--red-deep)", "Online": "#e88b87", "World Service": "#141414", "Other services and production": "#8a8a8a", "Collection and pension deficit": "#c9c9c9" };
  function then() {
    var wrap = document.getElementById("then-bars"); wrap.innerHTML = "";
    THEN.forEach(function (t) {
      var row = document.createElement("div"); row.className = "then-row";
      row.innerHTML = '<div class="then-l"><b>' + t.y + '</b><span>£' + t.per.toFixed(2) + ' a month</span></div><div class="then-bar"></div>';
      var bar = row.querySelector(".then-bar");
      t.parts.forEach(function (p) {
        var pct = p[1] / t.per * 100;
        var s = document.createElement("div"); s.className = "rseg"; s.style.flex = "0 0 calc(" + pct + "% - 2px)"; s.style.background = THEN_COL[p[0]];
        if (p[0] === "Collection and pension deficit") s.style.color = "#000";
        s.textContent = pct > 11 ? p[0] + " " + Math.round(pct) + "%" : "";
        tip(s, "<b>" + p[0] + " (" + t.y + ")</b>£" + p[1].toFixed(2) + " a month, " + Math.round(pct) + "%");
        bar.appendChild(s);
      });
      wrap.appendChild(row);
    });
    var leg = document.getElementById("then-legend"); leg.innerHTML = "";
    Object.keys(THEN_COL).forEach(function (k) { leg.innerHTML += '<span><i style="background:' + THEN_COL[k] + '"></i>' + k + "</span>"; });
  }

  // Licence fee income, cash, £m (NAO, Dec 2026, p.25)
  var INCOME = [["2021/22", 3800], ["2022/23", 3741], ["2023/24", 3660], ["2024/25", 3843], ["2025/26", 3879]];
  function income() {
    var wrap = document.getElementById("income-bars"); wrap.innerHTML = "";
    INCOME.forEach(function (d) {
      var c = document.createElement("div"); c.className = "vb";
      c.innerHTML = '<span class="vb-v">£' + (d[1] / 1000).toFixed(2) + 'bn</span><span class="vb-t"><i style="height:' + (d[1] / 4000 * 100) + '%"></i></span><span class="vb-l">' + d[0] + "</span>";
      tip(c, "<b>" + d[0] + "</b>£" + d[1].toLocaleString("en-GB") + "m licence fee income (cash)");
      wrap.appendChild(c);
    });
  }

  function unitControl() {
    var box = document.querySelector("#receipt .receipt"); if (!box) return;
    var top = box.querySelector(".rtop");
    var ctl = document.createElement("div");
    ctl.className = "seg-ctl unit-ctl"; ctl.setAttribute("role", "group"); ctl.setAttribute("aria-label", "Show amounts per");
    ctl.innerHTML = Object.keys(UNITS).map(function (k) { return '<button type="button" data-per="' + k + '" aria-pressed="' + (k === unit) + '">Per ' + k + "</button>"; }).join("");
    box.insertBefore(ctl, top);
    var label = document.createElement("b"); label.className = "unit-total"; top.insertBefore(label, top.firstChild);
    function sync() {
      label.textContent = "One licence: " + per(FEE) + " " + UNITS[unit].l;
      top.childNodes.forEach(function (n) { if (n.nodeType === 3) n.textContent = " "; });
      ctl.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-per") === unit)); });
    }
    ctl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-per]"); if (!b) return;
      unit = b.getAttribute("data-per"); BBC.setParam("per", unit, "year");
      sync(); receipt(); lines();
    });
    sync();
  }

  receipt(); lines(); genres(); then(); income(); unitControl();

  /* image card for the receipt (assets/cards.js) */
  window.CardSpecs = window.CardSpecs || {};
  window.CardSpecs.receipt = function (on) {
    var items = GROUPS.map(function (g) {
      var m = LINES.filter(function (l) { return l.g === g.k; }).reduce(function (a, l) { return a + l.m; }, 0);
      return { label: g.name + " " + gbp(pounds(m)), value: m, short: gbp(pounds(m)) };
    });
    return { kicker: "The money", title: on ? "Where your £180 goes" : "With funding off, none of this is raised",
      viz: { type: "stack", total: "One £180 licence, 2025/26", items: items },
      body: on ? "Most of it goes on programmes. Getting them to you, running the place and collecting the fee take most of the rest."
               : "Some lines are savings. Others, such as S4C and the World Service, would need a new funder.",
      source: "BBC Annual Report 2025/26; NAO, DCMS and the BBC 2025-26 overview" };
  };
})();
