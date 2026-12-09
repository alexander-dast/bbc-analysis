/* Encore: renders the music page and reacts to the BBC switch. */
(function () {
  var SRC = window.SRC || {}, E = window.ENSEMBLES || [], G = window.GONE || [];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function link(s) {
    var l = typeof s === "string" ? SRC[s] : s;
    return l ? '<a href="' + esc(l[1]) + '" rel="noopener">' + esc(l[0]) + "</a>" : "";
  }
  function links(arr) { return arr.map(link).join("; "); }
  function fmtN(n) { return n.toLocaleString("en-GB"); }

  /* ---------- ensembles ---------- */
  function ensembles() {
    $("ens-grid").innerHTML = E.map(function (e) {
      return '<article class="ens k-' + e.kind + '">' +
        '<header class="ens-h"><span class="ens-kind">' + (e.kind === "bbc" ? "BBC" : "Partner") + '</span>' +
        '<span class="ens-where">' + esc(e.city) + " · " + esc(e.nation) + '</span><h3>' + esc(e.name) + '</h3>' +
        '<span class="ens-since">Since ' + e.since + "</span></header>" +
        '<div class="ens-b">' +
        '<p class="ens-size">' + esc(e.size) + (e.plus ? '<span>' + esc(e.plus) + "</span>" : "") + "</p>" +
        '<p class="ens-does">' + esc(e.does) + "</p>" +
        '<p class="ens-without"><b>Without the BBC</b>' + esc(e.without) + "</p>" +
        '<p class="ens-src">Sources: ' + links(e.src) + "</p>" +
        "</div></article>";
    }).join("");
    $("gone-grid").innerHTML = G.map(function (g) {
      return '<div class="gone"><span class="gy">' + esc(g.y) + '</span><b>' + esc(g.name) + '</b><span>' + esc(g.city) + ". " + esc(g.note) + "</span></div>";
    }).join("") + '<p class="gone-src">Source: ' + links(["hansard80", "strike80"]) + "</p>";
  }

  /* ---------- money ---------- */
  function hbars(id, rows) {
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; }));
    $(id).innerHTML = rows.map(function (r) {
      var w = Math.max(1.5, r.v / max * 100);
      return '<div class="hb k-' + r.k + '"><div class="hb-l">' + esc(r.label) + '</div>' +
        '<div class="hb-t"><i style="width:' + w + '%"></i><span class="hb-v">' + esc(r.fmt) + '</span><span class="hb-off">£0 from the BBC</span></div></div>';
    }).join("");
  }
  function money() {
    var C = window.COMPARE;
    hbars("cmp-money", C.money);
    hbars("cmp-people", C.people);
    $("cmp-people").querySelector(".k-bbc .hb-off").textContent = "0 BBC jobs";
    var S = window.SPEND, max = 40;
    $("spend").innerHTML = S.map(function (s) {
      return '<div class="sp"><div class="sp-t"><i style="height:' + (s.m / max * 100) + '%"></i></div><b>£' + s.m + 'm</b><span>' + s.y + "</span></div>";
    }).join("") + '<div class="sp na"><div class="sp-t"><i></i></div><b>?</b><span>2025/26</span></div>';
    var per = (32 / 4152 * 180);
    $("money-callouts").innerHTML =
      '<div class="callout"><b class="on-only">£' + per.toFixed(2) + '</b><b class="off-only">£0</b><span>of a £180 licence fee goes on the orchestras and choirs, about 0.8% of what the BBC spends on public services.</span></div>' +
      '<div class="callout"><b>£630k</b><span>Birmingham City Council\'s yearly grant to the City of Birmingham Symphony Orchestra, cut to nothing by April 2025 after 104 years.</span></div>' +
      '<div class="callout"><b>£21.6m</b><span>Orchestra Tax Relief received by other UK orchestras in 2022/23. The BBC\'s own orchestras are paid for a different way.</span></div>';
    $("money-src").innerHTML = links(["nao2223", "nao2324", "nao2425", "nao2526", "abo", "bop", "cbso"]);
  }

  /* ---------- proms ---------- */
  function tiles(id, list) {
    $(id).innerHTML = list.map(function (t) {
      return '<div class="tile2"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + "</span>" + (t[2] ? '<em class="off-only">' + esc(t[2]) + "</em>" : "") + "</div>";
    }).join("");
  }
  function proms() {
    tiles("proms-tiles", [
      ["86", "concerts in 2026, over eight weeks", "No guaranteed season"],
      ["300,000", "tickets sold in 2026, in London and around the UK", "Only what the box office brings in"],
      ["72,000+", "£8 Promming tickets sold in 2026", "Cheap tickets need a subsidy"],
      ["10.2m", "people watched on BBC TV in 2026", "No guaranteed TV coverage"],
      ["8.3m", "streams on iPlayer and Sounds in 2026, the most yet", "No free streams"],
      ["20%", "of 2026 Royal Albert Hall audiences were under 20. 48% were new bookers.", ""]
    ]);
    $("proms-src").innerHTML = links(["proms26", "slipped", "proms25", "promsWiki"]);
  }

  /* ---------- radio ---------- */
  function radio() {
    var B = window.BREADTH;
    $("breadth").innerHTML = B.map(function (r) {
      var max = Math.max(r.a[1], r.b[1]);
      function row(x, cls) {
        return '<div class="br ' + cls + '"><span class="br-l">' + esc(x[0]) + '</span><div class="br-t"><i style="width:' + Math.max(1.5, x[1] / max * 100) + '%"></i><span>' + fmtN(x[1]) + "</span></div></div>";
      }
      return '<div class="br-g"><h4>' + esc(r.label) + "</h4>" + row(r.a, "bbc") + row(r.b, "com") + "</div>";
    }).join("");
    $("radio-facts").innerHTML = [
      ["440+", "live or specially recorded concerts on Radio 3 each year. It's the only UK station with live classical music every day."],
      ["25+", "new works commissioned by Radio 3 each year. It commissioned 238 between 2011 and 2019."],
      ["62%", "of winners and nominees at the Ivors Academy classical awards had had a BBC commission."],
      ["45%", "of Radio 1's daytime music must be by UK acts, and at least half its music must be new."]
    ].map(function (f) { return '<div class="fact"><b>' + f[0] + "</b><span>" + esc(f[1]) + "</span></div>"; }).join("");
    $("radio-src").innerHTML = links(["ukm", "bop"]);
  }

  /* ---------- introducing ---------- */
  function introducing() {
    tiles("intro-tiles", [
      ["190,000+", "artists have signed up, uploading more than 950,000 tracks", "No upload route to national radio"],
      ["25", "artists who started on BBC Introducing have had a number one album", ""],
      ["32 → 20", "local Introducing shows after the 2023 local radio cuts", "No local shows at all"]
    ]);
    var A = [["Florence and the Machine", "Played SXSW with BBC Introducing, 2008"], ["Ed Sheeran", "First Glastonbury on the Introducing stage, 2011"], ["Sam Fender", "BBC Introducing artist"], ["Raye", "BBC Introducing artist"]];
    $("alumni").innerHTML = '<span class="al-h">Started on BBC Introducing</span>' + A.map(function (a) { return '<span class="al"><b>' + esc(a[0]) + "</b>" + esc(a[1]) + "</span>"; }).join("");
    $("intro-src").innerHTML = links(["intro", "ukm", "introCut", "introCut32", "introLive"]);
  }

  /* ---------- local ---------- */
  function local() {
    $("local-callouts").innerHTML = [
      ["£3.9m", "was all UK councils gave the 48 orchestras in 2022/23, down 36% on 2019."],
      ["−15%", "change in salaried orchestral musicians between 2019 and 2022/23, down to 949. Freelance players went up 34.6%."],
      ["70%+", "of UK music workers are freelance."],
      ["28%", "of its public funding the Ulster Orchestra lost before it nearly closed in 2014."]
    ].map(function (c) { return '<div class="callout"><b>' + c[0] + "</b><span>" + esc(c[1]) + "</span></div>"; }).join("");
    $("local-src").innerHTML = links(["abo", "ukm", ["Wikipedia: Ulster Orchestra", "https://en.wikipedia.org/wiki/Ulster_Orchestra"]]);
  }

  /* ---------- timeline ---------- */
  function timeline() {
    $("timeline").innerHTML = (window.TIMELINE || []).map(function (t) {
      return '<div class="c"><div class="d">' + esc(t.d) + "</div><b>" + esc(t.t) + "</b><p>" + esc(t.p) + '</p><p class="tl-src">' + links(t.src) + "</p></div>";
    }).join("");
  }

  function state() {
    var on = BBC.isOn();
    var bbc = E.filter(function (e) { return e.kind === "bbc"; }).length;
    $("state-line").innerHTML = on
      ? "<b>Funding on.</b> " + bbc + " BBC orchestras and choirs, 400+ salaried musicians, £32m a year, the Proms and BBC Introducing."
      : "<b>Funding off.</b> " + bbc + " groups lose their paymaster, the Proms lose their backer, and 76% of the music the BBC plays has no other national radio outlet.";
  }

  document.addEventListener("DOMContentLoaded", function () {
    ensembles(); money(); proms(); radio(); introducing(); local(); timeline(); state();
    BBC.onChange(state);
  });
})();
