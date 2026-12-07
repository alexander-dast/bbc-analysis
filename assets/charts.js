/* Small chart helpers shared by local.html and the newer money.html sections.
   They reuse the .vbars / .hbars / .rbar styles in money.css. */
(function () {
  function tip(el, html) {
    el.addEventListener("mousemove", function (e) { Tip.show(html, e.clientX, e.clientY); });
    el.addEventListener("mouseleave", function () { Tip.hide(); });
    el.tabIndex = 0;
    el.addEventListener("focus", function () { var r = el.getBoundingClientRect(); Tip.show(html, r.left + r.width / 2, r.top); });
    el.addEventListener("blur", function () { Tip.hide(); });
  }
  // Vertical bars: rows = [{l, v, text, tip}]; max = top of scale.
  function vbars(id, rows, max) {
    var wrap = document.getElementById(id); if (!wrap) return; wrap.innerHTML = "";
    rows.forEach(function (d) {
      var c = document.createElement("div"); c.className = "vb";
      c.innerHTML = '<span class="vb-v">' + d.text + '</span><span class="vb-t"><i style="height:' + (d.v / max * 100) + '%"></i></span><span class="vb-l">' + d.l + "</span>";
      tip(c, d.tip); wrap.appendChild(c);
    });
  }
  // Horizontal bars: rows = [{l, v, text, tip, est}].
  function hbars(id, rows) {
    var wrap = document.getElementById(id); if (!wrap) return; wrap.innerHTML = "";
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; }));
    rows.forEach(function (d) {
      var r = document.createElement("div"); r.className = "hb" + (d.est ? " est" : "");
      r.innerHTML = '<span class="hb-l">' + d.l + '</span><span class="hb-t"><i style="width:' + (d.v / max * 100) + '%"></i></span><span class="hb-v">' + d.text + '</span>';
      tip(r, d.tip); wrap.appendChild(r);
    });
  }
  // One stacked bar: parts = [{l, v, col, dark}], unit label for the tooltip.
  function stack(barId, legId, parts, unit) {
    var bar = document.getElementById(barId), leg = document.getElementById(legId);
    if (!bar) return; bar.innerHTML = ""; if (leg) leg.innerHTML = "";
    var total = parts.reduce(function (a, p) { return a + p.v; }, 0);
    parts.forEach(function (p) {
      var pct = p.v / total * 100;
      var s = document.createElement("div"); s.className = "rseg";
      s.style.flex = "0 0 calc(" + pct + "% - 2px)"; s.style.background = p.col;
      if (p.dark) s.style.color = "#000";
      s.textContent = pct > 9 ? p.v + "" : "";
      tip(s, "<b>" + p.l + "</b>" + p.v + " " + unit + " (" + Math.round(pct) + "%)");
      bar.appendChild(s);
      if (leg) leg.innerHTML += '<span><i style="background:' + p.col + '"></i>' + p.l + " <b>" + p.v + "</b></span>";
    });
  }
  window.Charts = { tip: tip, vbars: vbars, hbars: hbars, stack: stack };
})();
