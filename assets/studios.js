/* Knock-On: renders the studios, ownership and hubs sections, and reacts to the BBC switch. */
(function () {
  var S = window.STUDIOS || [], O = window.OWNERS || {}, H = window.HUBS || [];
  var DEP = {
    core: { on: "Built on the BBC", off: "Lost its break" },
    big: { on: "BBC a major client", off: "Smaller" },
    small: { on: "Started elsewhere", off: "Mostly unaffected" }
  };
  var filt = { dep: "all", owner: "all" };
  /* image cards (assets/cards.js) */
  window.CardSpecs = window.CardSpecs || {};
  S.forEach(function (s) {
    window.CardSpecs["st-" + s.id] = function (on) {
      var o = O[s.ownerGroup] || {};
      var facts = [["Big break", s.brk], ["Owned by", s.owner + (o.where ? " (" + o.where + ")" : "")]];
      if (s.founded) facts.unshift(["Founded", String(s.founded) + (s.city ? ", " + s.city : "")]);
      return { kicker: "Studios that grew from the BBC", title: s.name, figure: "",
        viz: { type: "facts", items: facts },
        body: on ? s.who : "Without the BBC: " + s.without,
        criticism: "", source: (s.src || []).slice(0, 2).map(function (l) { return l[0]; }).join("; ") + ". Dependence label is our judgement" };
    };
  });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }

  function card(s) {
    var o = O[s.ownerGroup] || {};
    var shows = s.shows.slice().sort(function (a, b) { return a.y - b.y; }).map(function (x) {
      return '<li class="' + (x.bbc ? "bbc" : "") + '"><span class="y">' + x.y + '</span><span><span class="t">' + esc(x.t) + '</span><span class="ch">' + esc(x.ch) + "</span></span></li>";
    }).join("");
    var src = s.src.map(function (l) { return '<a href="' + esc(l[1]) + '" rel="noopener">' + esc(l[0]) + "</a>"; }).join(" · ");
    return '<article class="st dep-' + s.dep + '" id="st-' + s.id + '" data-id="' + s.id + '">' +
      '<header class="st-h"><span class="st-dep" data-dep-label="' + s.dep + '"></span><h3>' + esc(s.name) + '</h3>' +
      '<span class="st-meta">' + (s.founded ? "Founded " + s.founded + " · " : "") + esc(s.city) + "</span></header>" +
      '<div class="st-b">' +
      '<p class="st-brk"><b>Big break</b>' + esc(s.brk) + "</p>" +
      '<p class="st-who">' + esc(s.who) + "</p>" +
      '<ul class="st-shows" aria-label="Selected shows">' + shows + "</ul>" +
      '<p class="st-own"><b>Owned by</b><span class="who">' + esc(s.owner) + '</span><span class="flag' + (o.foreign ? " foreign" : "") + '">' + esc(o.where || "") + '</span><span class="note2">' + esc(s.ownerNote) + "</span></p>" +
      '<p class="st-without"><b>Without the BBC</b>' + esc(s.without) + "</p>" +
      '<button type="button" class="st-more" aria-expanded="false">Show its history</button>' +
      '<p class="st-src">Sources: ' + src + "</p>" + Share.button("st-" + s.id, s.name, "mini") +
      "</div></article>";
  }

  function render() {
    var list = S.filter(function (s) {
      return (filt.dep === "all" || s.dep === filt.dep) && (filt.owner === "all" || s.ownerGroup === filt.owner);
    });
    $("st-grid").innerHTML = list.length ? list.map(card).join("") : '<p class="note">No companies match these filters.</p>';
    labels();
  }

  function labels() {
    var on = BBC.isOn();
    document.querySelectorAll("[data-dep-label]").forEach(function (el) {
      el.textContent = DEP[el.getAttribute("data-dep-label")][on ? "on" : "off"];
    });
    var shows = 0, bbcShows = 0, core = 0;
    S.forEach(function (s) { shows += s.shows.length; s.shows.forEach(function (x) { if (x.bbc) bbcShows++; }); if (s.dep === "core") core++; });
    var foreign = S.filter(function (s) { return (O[s.ownerGroup] || {}).foreign; }).length;
    $("state-line").innerHTML = on
      ? "<b>Funding on.</b> " + bbcShows + " of the " + shows + " shows listed for these " + S.length + " companies were BBC commissions. " + foreign + " of the companies are now foreign-owned."
      : "<b>Funding off.</b> " + bbcShows + " shows lose their commissioner, and " + core + " companies lose the break they were built on. The rest shrink or carry on.";
  }

  function owners() {
    var order = ["bbcs", "itv", "indie", "employee", "banijay", "sony", "comcast", "wbd", "canal", "wildbrain"];
    var shade = { banijay: "#000", sony: "#262626", comcast: "#3d3d3d", wbd: "#545454", canal: "#6b6b6b", wildbrain: "#828282" };
    var counts = {};
    S.forEach(function (s) { counts[s.ownerGroup] = (counts[s.ownerGroup] || 0) + 1; });
    var segs = "", leg = "";
    order.forEach(function (k) {
      var n = counts[k]; if (!n) return;
      var o = O[k], cls = k === "bbcs" ? "bbcs" : (o.foreign ? "" : "uk");
      var names = S.filter(function (s) { return s.ownerGroup === k; }).map(function (s) { return s.name; }).join(", ");
      var bg = o.foreign ? ' style="flex:' + n + ' 1 0;background:' + shade[k] + '"' : ' style="flex:' + n + ' 1 0"';
      segs += '<div class="seg ' + cls + '"' + bg + ' data-tip="' + esc("<b>" + o.label + "</b> (" + o.where + ")<br>" + names) + '">' + n + "</div>";
      var sw = o.foreign ? "background:" + shade[k] : (k === "bbcs" ? "background:var(--red-hot)" : "background:#fff;box-shadow:inset 0 0 0 2px #000");
      leg += '<span><i style="' + sw + '"></i>' + esc(o.label) + " (" + esc(o.where) + ")</span>";
    });
    var chart = $("own-chart");
    chart.innerHTML = segs; $("own-legend").innerHTML = leg;
    var foreign = S.filter(function (s) { return (O[s.ownerGroup] || {}).foreign; }).length;
    chart.setAttribute("aria-label", "Ownership of the " + S.length + " companies: " + foreign + " foreign-owned.");
    chart.querySelectorAll(".seg").forEach(function (el) {
      el.addEventListener("mousemove", function (e) { Tip.show(el.getAttribute("data-tip"), e.pageX, e.clientY); });
      el.addEventListener("mouseleave", function () { Tip.hide(); });
    });
    var core = S.filter(function (s) { return s.dep === "core"; });
    var coreForeign = core.filter(function (s) { return (O[s.ownerGroup] || {}).foreign; }).length;
    $("own-callouts").innerHTML =
      '<div class="callout"><b>' + foreign + " of " + S.length + "</b><span>companies on this page are now owned from abroad, mostly by French, American and Japanese groups.</span></div>" +
      '<div class="callout"><b>' + coreForeign + " of " + core.length + "</b><span>companies built on the BBC are foreign-owned. The rest belong to ITV.</span></div>" +
      '<div class="callout"><b>2</b><span>are owned by BBC Studios, the BBC\'s commercial arm, so their profits come back to the BBC.</span></div>';
  }

  function hubs() {
    $("hub-grid").innerHTML = H.map(function (h) {
      var src = h.src.map(function (l) { return '<a href="' + esc(l[1]) + '" rel="noopener">' + esc(l[0]) + "</a>"; }).join(" · ");
      return '<article class="hub">' + (h.since ? '<span class="since">BBC since ' + esc(h.since) + "</span>" : '<span class="since">All PSBs</span>') +
        "<h3>" + esc(h.name) + '</h3><div class="big">' + esc(h.big) + '</div><p class="bw">' + esc(h.bigWhat) + '</p><p class="dt">' + esc(h.detail) +
        '</p><p class="off"><b>Without the BBC:</b> ' + esc(h.off) + '</p><p class="src">Source: ' + src + "</p></article>";
    }).join("");
  }

  function controls() {
    var sel = $("owner-filter");
    Object.keys(O).forEach(function (k) {
      if (!S.some(function (s) { return s.ownerGroup === k; })) return;
      var op = document.createElement("option"); op.value = k; op.textContent = O[k].label; sel.appendChild(op);
    });
    sel.addEventListener("change", function () { filt.owner = sel.value; BBC.setParam("owner", filt.owner, "all"); render(); });
    /* filters can arrive in a shared link */
    var d0 = BBC.param("dep"), o0 = BBC.param("owner");
    if (d0 && document.querySelector('#dep-filter button[data-dep="' + d0 + '"]')) filt.dep = d0;
    if (o0 && sel.querySelector('option[value="' + o0 + '"]')) { filt.owner = o0; sel.value = o0; }
    document.querySelectorAll("#dep-filter button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-dep") === filt.dep)); });
    document.querySelectorAll("#dep-filter button").forEach(function (b) {
      b.addEventListener("click", function () {
        filt.dep = b.getAttribute("data-dep");
        BBC.setParam("dep", filt.dep, "all");
        document.querySelectorAll("#dep-filter button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render();
      });
    });
    $("st-grid").addEventListener("click", function (e) {
      var b = e.target.closest(".st-more"); if (!b) return;
      var c = b.closest(".st"), open = c.classList.toggle("open");
      b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Hide its history" : "Show its history";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    controls(); render(); owners(); hubs();
    BBC.onChange(function () {
      document.querySelectorAll(".st.open").forEach(function (c) { c.classList.remove("open"); });
      document.querySelectorAll(".st-more").forEach(function (b) { b.setAttribute("aria-expanded", "false"); b.textContent = "Show its history"; });
      labels();
    });
  });
})();
