(function () {
  var DATA = window.TOP10 || [];
  var NOTABLE = window.NOTABLE || [];
  var ART = window.ART || {};
  var SCREENS = window.SCREENS || {};
  var IPLAYER = window.IPLAYER || {};
  var notableByYear = {};
  NOTABLE.forEach(function (n) { n.genre = "Landmark"; n.notable = true; (notableByYear[n.year] = notableByYear[n.year] || []).push(n); });
  var INV = {
    bbc:      { label: "BBC commission", on: "Made or commissioned for the BBC", off: "Gone: no BBC to commission it", strip: "b" },
    acquired: { label: "Bought by the BBC", on: "Bought in and shown on BBC One", off: "Off BBC One: another channel might buy it", strip: "b" },
    shared:   { label: "Shared broadcast", on: "Shown on the BBC and other channels at once", off: "Still on other channels, with a smaller audience", strip: "s" },
    origin:   { label: "Started at the BBC", on: "Developed and launched on BBC Two before moving channel", off: "May never have been made", strip: "s" },
    none:     { label: "No BBC involvement", on: "", off: "", strip: "" }
  };
  var CH = { "BBC 1": "BBC ONE", "ITV1": "ITV", "Channel 4": "CHANNEL 4", "BBC 1 + ITV1": "BBC + ITV", "Various Channels": "MULTI" };

  var years = [];
  var byYear = {};
  DATA.forEach(function (r) { (byYear[r.year] = byYear[r.year] || []).push(r); });
  years = Object.keys(byYear).map(Number).sort(function (a, b) { return b - a; });

  var state = { decade: "all", q: "", mode: "grey", rank: "screens" };

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* Generated poster art in red, black and grey: red for BBC shows, pink-red for shared or BBC-born, greys for the rest. */
  function artKey(r) { return r.title.indexOf("Film:") === 0 ? "" : r.title.replace(/\s*\(.*\)$/, "").split(":")[0].trim(); }
  function photo(r) { return ART[artKey(r)] || null; }
  /* An openly licensed photo where Wikimedia Commons has one, over the generated pattern. */
  function art(r) {
    var p = photo(r), g = pattern(r);
    return p ? "linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.15)),url('" + p.src.replace(/'/g, "%27") + "') center/cover no-repeat," + g : g;
  }
  function credit(p) {
    if (!p) return "";
    return 'Image: <a href="' + esc(p.page) + '" target="_blank" rel="noopener">' + esc(p.author) + "</a>, " +
      (p.licence_url ? '<a href="' + esc(p.licence_url) + '" target="_blank" rel="noopener">' + esc(p.licence) + "</a>" : esc(p.licence)) +
      ", via Wikimedia Commons. It may show a cast member, set or location rather than official artwork.";
  }
  function pattern(r) {
    var base = r.title.replace(/\s*\(.*\)$/, "").replace(/^Film: /, "");
    var h = hash(base), ang = (h >>> 3) % 360, x = 15 + (h >>> 5) % 70, y = 10 + (h >>> 7) % 50, size = 30 + (h >>> 11) % 30;
    var inv = r.involvement, k = (h >>> 13) % 4;
    var c1, c2, c3;
    if (inv === "bbc" || inv === "acquired") { c1 = ["#5a0000", "#7a0606", "#4a0303", "#6b0000"][k]; c2 = ["#c4161c", "#e3201b", "#b3130f", "#d81e1e"][k]; c3 = "rgba(255,90,80,.55)"; }
    else if (inv === "shared" || inv === "origin") { c1 = "#2a0b0b"; c2 = ["#9b1c1c", "#a83232", "#8a1414", "#b02a2a"][k]; c3 = "rgba(255,160,150,.4)"; }
    else { c1 = ["#0d0d0d", "#141414", "#1a1a1a", "#101010"][k]; c2 = ["#3d3d3d", "#4a4a4a", "#333", "#555"][k]; c3 = "rgba(255,255,255,.16)"; }
    var stripes = (h >>> 17) % 2 ? "repeating-linear-gradient(" + ((ang + 90) % 360) + "deg, rgba(0,0,0,.18) 0 2px, transparent 2px 14px)," : "";
    return stripes + "radial-gradient(circle at " + x + "% " + y + "%, " + c3 + ", transparent " + size + "%)," +
      "linear-gradient(" + ang + "deg, " + c1 + ", " + c2 + ")";
  }
  function aud(r) {
    if (r.m) return r.m.toFixed(1) + "m";
    if (r.four_m) return r.four_m.toFixed(1) + "m";
    if (r.tv_m) return r.tv_m.toFixed(1) + "m";
    return "";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function involved(r) { return r.involvement !== "none"; }
  function rankLabel(r, list) { return list.filter(function (x) { return x.rank === r.rank; }).length > 1 ? r.rank + "=" : String(r.rank); }

  /* ---------- hero ---------- */
  function setHero(r) {
    var hero = document.getElementById("hero");
    hero.classList.toggle("is-bbc", involved(r));
    document.getElementById("hero-bg").style.background = art(r);
    document.getElementById("hero-eyebrow").textContent = r.iplayer ? "No. " + r.rank + " on iPlayer in " + r.year : (r.m ? "No. " + r.rank + " across all screens in " : "No. " + r.rank + " in ") + r.year;
    document.getElementById("hero-title").textContent = r.title;
    document.getElementById("hero-pills").innerHTML =
      '<span class="pill">' + esc(CH[r.channel] || r.channel) + "</span>" +
      '<span class="pill">' + esc(r.genre) + "</span>" +
      (aud(r) ? '<span class="pill">' + aud(r) + " viewers</span>" : "") +
      (involved(r) ? '<span class="pill">' + INV[r.involvement].label + "</span>" : "");
    document.getElementById("hero-note").textContent = r.note || "";
    document.getElementById("hero-gone").textContent = involved(r) ? INV[r.involvement].off : "";
    document.getElementById("hero-credit").innerHTML = credit(photo(r));
  }

  /* ---------- summary + strip ---------- */
  function renderSummary() {
    var n = DATA.filter(involved).length;
    var core = DATA.filter(function (r) { return r.involvement === "bbc" || r.involvement === "acquired"; }).length;
    document.getElementById("sum-num").innerHTML = BBC.isOn()
      ? n + ' <small>of ' + DATA.length + ' top-10 places<br>had BBC involvement</small>'
      : n + ' <small>of ' + DATA.length + ' top-10 places<br>go dark or change</small>';
    var strip = document.getElementById("strip");
    if (strip.childElementCount) return;
    years.slice().reverse().forEach(function (y) {
      var list = byYear[y];
      var col = document.createElement("div");
      col.className = "col"; col.tabIndex = 0;
      var cnt = { b: 0, s: 0 };
      list.forEach(function (r) { var k = INV[r.involvement].strip; if (k) cnt[k]++; });
      for (var i = 0; i < 10; i++) {
        var u = document.createElement("div");
        u.className = "u" + (i < cnt.b ? " b" : i < cnt.b + cnt.s ? " s" : "");
        col.appendChild(u);
      }
      var tip = "<b>" + y + "</b>" + cnt.b + " made, commissioned or bought by the BBC" + (cnt.s ? "<br>" + cnt.s + " shared or started at the BBC" : "") + "<br>No. 1: " + esc(list[0].title);
      col.addEventListener("mousemove", function (e) { Tip.show(tip, e.clientX, e.clientY); });
      col.addEventListener("mouseleave", function () { Tip.hide(); });
      col.addEventListener("click", function () { jump(y); });
      col.addEventListener("keydown", function (e) { if (e.key === "Enter") jump(y); });
      col.setAttribute("aria-label", y + ": " + cnt.b + " BBC, " + cnt.s + " shared");
      strip.appendChild(col);
    });
  }
  function jump(y) {
    if (state.decade !== "all" && Math.floor(y / 10) * 10 !== Number(state.decade)) { state.decade = "all"; renderDecades(); renderRows(); }
    var el = document.getElementById("y" + y);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------- filters ---------- */
  function renderDecades() {
    var ds = ["all", 2020, 2010, 2000, 1990, 1980];
    var box = document.getElementById("decades");
    box.innerHTML = "";
    ds.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip";
      b.textContent = d === "all" ? "All years" : d + "s";
      b.setAttribute("aria-pressed", String(String(state.decade) === String(d)));
      b.addEventListener("click", function () { state.decade = d; renderDecades(); renderRows(); });
      box.appendChild(b); box.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- rows ---------- */
  function renderRows() {
    var rows = document.getElementById("rows");
    rows.innerHTML = "";
    var q = state.q.trim().toLowerCase();
    var shown = 0;
    years.forEach(function (y) {
      if (state.decade !== "all" && Math.floor(y / 10) * 10 !== Number(state.decade)) return;
      var scr = state.rank === "screens" && SCREENS[y];
      var list = scr ? SCREENS[y].rows : byYear[y];
      var items = q ? list.filter(function (r) { return (r.title + " " + r.genre + " " + r.channel + " " + r.note).toLowerCase().indexOf(q) > -1; }) : list;
      var nMatch = (notableByYear[y] || []).some(function (n) { return q && (n.title + " " + n.channel + " " + n.note).toLowerCase().indexOf(q) > -1; });
      if (!items.length && !nMatch) return;
      shown++;
      var inv = list.filter(involved).length;
      var sec = document.createElement("section");
      sec.className = "row"; sec.id = "y" + y;
      sec.setAttribute("aria-labelledby", "h" + y);
      sec.innerHTML = '<div class="row-head"><h2 id="h' + y + '">' + (scr ? "Top 10 across all screens in " : "Top 10 broadcasts in ") + y + '</h2><span class="count" data-inv="' + inv + '" data-total="' + list.length + '"></span></div>' +
        (scr ? '<p class="measure">' + esc(SCREENS[y].measure) + '. Source: <a href="' + esc(SCREENS[y].source) + '" target="_blank" rel="noopener">' + esc(SCREENS[y].source_name) + "</a>.</p>"
             : (state.rank === "screens" ? '<p class="measure">Ranked by single broadcasts: the audience for one airing on TV sets, live or on catch-up. ' + (y >= 2018 ? "Whole-platform rankings start in 2022; until then, the iPlayer shelf below shows what people streamed." : "No streaming or all-screens data exists for this year.") + "</p>" : "")) +
        '<div class="scroller"></div>';
      var sc = sec.querySelector(".scroller");
      items.forEach(function (r) {
        var t = document.createElement("div");
        t.className = "tile" + (involved(r) ? " inv " + r.involvement : "");
        t.innerHTML =
          '<span class="rank" aria-hidden="true">' + rankLabel(r, list).replace("=", "") + "</span>" +
          '<button class="poster" type="button" aria-label="' + esc("No. " + rankLabel(r, list) + ", " + r.title + ", " + (CH[r.channel] || r.channel) + (involved(r) ? ", " + INV[r.involvement].label : "")) + '">' +
          '<span class="art" style="background:' + art(r) + '"></span><span class="shade"></span>' +
          '<span class="ch">' + esc(CH[r.channel] || r.channel) + "</span>" +
          '<span class="t">' + esc(r.title) + "</span>" +
          '<span class="m"><span>' + esc(r.genre) + "</span><span>" + aud(r) + "</span></span>" +
          (involved(r) ? '<span class="gone"><b>' + (r.involvement === "shared" ? "Shared" : "BBC") + "</b>" + esc(INV[r.involvement].off) + "</span>" : "") +
          "</button>";
        t.querySelector(".poster").addEventListener("click", function () { open(r, list); });
        sc.appendChild(t);
      });
      var ip = IPLAYER[y];
      if (ip && !q) {
        var ib = document.createElement("div");
        ib.className = "notable iplayer";
        ib.innerHTML = '<h3 class="nh">Most streamed on BBC iPlayer in ' + y + ' <span>(streams of all episodes, BBC shows only. <a href="' + esc(ip.source) + '" target="_blank" rel="noopener">' + esc(ip.source_name) + '</a>)</span></h3><div class="scroller"></div>';
        var is = ib.querySelector(".scroller");
        ip.rows.forEach(function (n) {
          var r2 = { year: y, title: n.title, channel: "BBC iPlayer", involvement: "bbc", genre: "iPlayer", note: n.note, streams_m: n.streams_m, iplayer: true, rank: n.rank };
          var t = document.createElement("div");
          t.className = "tile inv bbc notable";
          t.innerHTML = '<span class="rank" aria-hidden="true">' + n.rank + "</span>" +
            '<button class="poster" type="button" aria-label="' + esc("No. " + n.rank + " on iPlayer in " + y + ", " + n.title + ", " + n.streams_m + " million streams") + '">' +
            '<span class="art" style="background:' + art(r2) + '"></span><span class="shade"></span>' +
            '<span class="ch">IPLAYER</span><span class="t">' + esc(n.title) + "</span>" +
            '<span class="m"><span>Streams</span><span>' + n.streams_m.toFixed(1) + "m</span></span>" +
            '<span class="gone"><b>BBC</b>' + esc(INV.bbc.off) + "</span></button>";
          t.querySelector(".poster").addEventListener("click", function () { open(r2, null); });
          is.appendChild(t);
        });
        sec.appendChild(ib);
      }
      var extra = (notableByYear[y] || []).filter(function (n) { return !q || (n.title + " " + n.channel + " " + n.note).toLowerCase().indexOf(q) > -1; });
      if (extra.length) {
        var nb = document.createElement("div");
        nb.className = "notable";
        nb.innerHTML = '<h3 class="nh">Landmark shows of ' + y + ' <span>(picked by this site, not ranked; mostly outside the top 10)</span></h3><div class="scroller"></div>';
        var ns = nb.querySelector(".scroller");
        extra.forEach(function (n) {
          var t = document.createElement("div");
          var isB = n.involvement === "bbc";
          t.className = "tile notable" + (isB ? " inv bbc" : " other");
          t.innerHTML = '<button class="poster" type="button" aria-label="' + esc(n.title + ", " + n.channel + (isB ? ", BBC programme" : ", no BBC involvement")) + '">' +
            '<span class="art" style="background:' + art(n) + '"></span><span class="shade"></span>' +
            '<span class="ch">' + esc(n.channel.toUpperCase()) + "</span>" +
            '<span class="t">' + esc(n.title) + "</span>" +
            '<span class="m"><span>' + (isB ? "BBC" : "Not BBC") + "</span></span>" +
            (isB ? '<span class="gone"><b>BBC</b>' + esc(INV.bbc.off) + "</span>" : "") + "</button>";
          t.querySelector(".poster").addEventListener("click", function () { open(n, null); });
          ns.appendChild(t);
        });
        sec.appendChild(nb);
      }
      rows.appendChild(sec);
    });
    document.getElementById("empty").hidden = shown > 0;
    renderCounts();
  }
  function renderCounts() {
    var on = BBC.isOn();
    document.querySelectorAll(".row-head .count").forEach(function (c) {
      var inv = +c.dataset.inv, tot = +c.dataset.total;
      c.innerHTML = on ? "<b>" + inv + "</b> of " + tot + " involved the BBC" : "<b>" + (tot - inv) + "</b> of " + tot + " left untouched";
    });
  }

  /* ---------- detail ---------- */
  var dlg = document.getElementById("detail");
  function open(r, list) {
    setHero(r);
    document.getElementById("d-art").style.background = art(r);
    document.getElementById("d-title").textContent = r.title;
    document.getElementById("d-meta").textContent = r.iplayer
      ? "No. " + r.rank + " on BBC iPlayer in " + r.year + " · " + r.streams_m.toFixed(1) + " million streams across all episodes"
      : r.m ? "No. " + r.rank + " across all screens in " + r.year + " · " + r.channel + " · " + r.genre + " · " + r.m.toFixed(1) + "m viewers for its best episode"
      : r.notable
      ? r.year + " · " + r.channel + " · landmark show, picked by this site"
      : "No. " + rankLabel(r, list) + " in " + r.year + " · " + (CH[r.channel] || r.channel) + " · " + r.genre +
        (r.tv_m ? " · " + r.tv_m.toFixed(2) + "m on TV sets" : "") + (r.four_m ? " · " + r.four_m.toFixed(2) + "m on all screens" : "");
    document.getElementById("d-credit").innerHTML = credit(photo(r));
    var i = INV[r.involvement];
    document.getElementById("d-inv").innerHTML = involved(r)
      ? "<b>" + i.label + "</b>" + esc(i.on) + ".<br><span style='color:#fca5a5'>With BBC funding off: " + esc(i.off.toLowerCase()) + ".</span>"
      : "<b style='color:#aeb2bb'>No BBC involvement</b>This programme would still have been made and shown.";
    document.getElementById("d-note").textContent = r.note || "";
    if (r.iplayer) document.getElementById("d-inv").innerHTML = "<b>BBC programme on iPlayer</b>Streams count each time an episode is played, so they are not the same as viewers.<br><span style='color:#fca5a5'>With BBC funding off: " + esc(INV.bbc.off.toLowerCase()) + ".</span>";
    else if (r.notable && r.involvement === "none") document.getElementById("d-inv").innerHTML = "<b style='color:#aeb2bb'>No BBC involvement</b>A landmark of UK viewing from another broadcaster or streamer. It would still have been made.";
    else if (r.notable) document.getElementById("d-inv").innerHTML = "<b>BBC programme</b>Made or commissioned for the BBC. Most of these never reached Barb's yearly top 10, which ranks single broadcasts by audience.<br><span style='color:#fca5a5'>With BBC funding off: " + esc(INV.bbc.off.toLowerCase()) + ".</span>";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  document.getElementById("d-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- wiring ---------- */
  document.getElementById("search").addEventListener("input", function (e) { state.q = e.target.value; renderRows(); });
  document.querySelectorAll("[data-rank]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.rank = b.dataset.rank;
      document.querySelectorAll("[data-rank]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      renderRows();
    });
  });
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.mode = b.dataset.mode;
      document.documentElement.classList.toggle("hide-mode", state.mode === "hide");
      document.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    });
  });
  BBC.onChange(function () { renderSummary(); renderCounts(); });

  /* full image credits, for the licences' attribution terms */
  var cl = document.getElementById("credits");
  if (cl) {
    var keys = Object.keys(ART).sort();
    cl.innerHTML = keys.length ? keys.map(function (k) { return "<li><b>" + esc(k) + ":</b> " + credit(ART[k]).replace(/ It may show.*$/, "") + "</li>"; }).join("") : "<li>No photos yet.</li>";
  }

  setHero(SCREENS[years[0]] ? SCREENS[years[0]].rows[0] : byYear[years[0]][0]);
  renderSummary();
  renderDecades();
  renderRows();
})();
