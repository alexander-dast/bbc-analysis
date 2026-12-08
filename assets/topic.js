/* Shared renderer for the Learning, Emergencies and World Service pages.
   Each page's data file sets window.TOPIC = { src: {key: [label, url]}, state: {on, off}, blocks: {elementId: block} }.
   Block types: stats, bars, stack, status, timeline, crit. Every figure carries a badge and its sources. */
(function () {
  var T = window.TOPIC || {}, SRC = T.src || {};

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(k) {
    var l = SRC[k];
    if (!l) throw new Error("Unknown source: " + k);
    return '<a href="' + esc(l[1]) + '" rel="noopener">' + esc(l[0]) + "</a>";
  }
  function srcs(list) { return list && list.length ? '<p class="t-src">Sources: ' + list.map(link).join("; ") + "</p>" : ""; }
  function badge(k) { return k ? window.Badge.html(k) : ""; }

  var R = {
    /* Big numbers. {fig, label, badge, src, off (line shown when funding is off), figOff} */
    stats: function (b) {
      return '<div class="t-stats">' + b.items.map(function (s) {
        var fig = s.figOff != null
          ? '<b class="fig on-only">' + esc(s.fig) + '</b><b class="fig off-only">' + esc(s.figOff) + "</b>"
          : '<b class="fig">' + esc(s.fig) + "</b>";
        return '<div class="t-stat">' + fig + '<p class="t-lab">' + esc(s.label) + " " + badge(s.badge) + "</p>" +
          (s.off ? '<p class="t-off off-only"><b>Switched off:</b> ' + esc(s.off) + "</p>" : "") + srcs(s.src) + "</div>";
      }).join("") + "</div>";
    },
    /* Horizontal bars. rows: {label, v, fmt, bbc (bar empties when off), vOff, fmtOff} */
    bars: function (b) {
      var max = b.max || Math.max.apply(null, b.rows.map(function (r) { return r.v; }));
      return (b.title ? '<h3 class="t-h">' + esc(b.title) + " " + badge(b.badge) + "</h3>" : "") +
        (b.cap ? '<p class="t-cap">' + esc(b.cap) + "</p>" : "") +
        '<div class="t-bars">' + b.rows.map(function (r) {
          var off = r.bbc ? (r.vOff || 0) : r.v;
          return '<div class="t-bar' + (r.bbc ? " is-bbc" : "") + '" style="--w:' + (r.v / max * 100).toFixed(1) + "%;--w-off:" + (off / max * 100).toFixed(1) + '%">' +
            '<span class="t-bl">' + esc(r.label) + "</span>" +
            '<span class="t-bt"><i></i></span>' +
            '<span class="t-bv"><span class="on-only">' + esc(r.fmt) + "</span><span class=\"off-only\">" + esc(r.bbc ? (r.fmtOff || "0") : r.fmt) + "</span></span></div>";
        }).join("") + "</div>" + (b.note ? '<p class="t-cap">' + esc(b.note) + "</p>" : "") + srcs(b.src);
    },
    /* One stacked bar, e.g. a budget split. parts: {label, v, fmt, bbc (removed when off)} */
    stack: function (b) {
            return (b.title ? '<h3 class="t-h">' + esc(b.title) + " " + badge(b.badge) + "</h3>" : "") +
        '<div class="t-stack">' + b.parts.map(function (p) {
          return '<span class="t-seg' + (p.bbc ? " is-bbc" : "") + '" style="flex-grow:' + p.v + '"><b>' + esc(p.fmt) + "</b> " + esc(p.label) + "</span>";
        }).join("") + '<span class="t-seg t-gap" style="--g:' + b.parts.filter(function (p) { return p.bbc; }).reduce(function (a, p) { return a + p.v; }, 0) + '" aria-hidden="true"></span></div>' +
        '<p class="t-cap"><span class="on-only">' + esc(b.on) + '</span><span class="off-only">' + esc(b.off) + "</span></p>" + srcs(b.src);
    },
    /* Who does what, now and with funding off. items: {name, on, off, s (yes|some|no), sOff} */
    status: function (b) {
      return (b.title ? '<h3 class="t-h">' + esc(b.title) + " " + badge(b.badge) + "</h3>" : "") +
        '<ul class="t-status">' + b.items.map(function (i) {
          var sOff = i.sOff || i.s;
          return '<li><span class="t-dot s-' + i.s + ' on-only" aria-hidden="true"></span><span class="t-dot s-' + sOff + ' off-only" aria-hidden="true"></span>' +
            "<b>" + esc(i.name) + "</b>" +
            '<span class="on-only">' + esc(i.on) + '</span><span class="off-only">' + esc(i.off || i.on) + "</span>" +
            (i.src ? '<small class="t-src">' + i.src.map(link).join("; ") + "</small>" : "") + "</li>";
        }).join("") + "</ul>" + (b.note ? '<p class="t-cap">' + esc(b.note) + "</p>" : "");
    },
    /* Dated events. items: {y, t, d, src, bad (a cut or failure)} */
    timeline: function (b) {
      return '<ol class="t-tl">' + b.items.map(function (i) {
        return '<li class="' + (i.bad ? "is-bad" : "") + '"><span class="t-y">' + esc(i.y) + "</span><b>" + esc(i.t) + "</b><p>" + esc(i.d) + "</p>" + srcs(i.src) + "</li>";
      }).join("") + "</ol>";
    },
    /* Fair criticisms, the same in both switch states. items: {h, p, src} */
    crit: function (b) {
      return '<div class="t-crit">' + b.items.map(function (i) {
        return "<div><b>" + esc(i.h) + "</b><p>" + esc(i.p) + "</p>" + srcs(i.src) + "</div>";
      }).join("") + "</div>";
    }
  };

  function render() {
    Object.keys(T.blocks || {}).forEach(function (id) {
      var el = document.getElementById(id), b = T.blocks[id];
      if (!el) throw new Error("No element for block " + id);
      el.innerHTML = R[b.type](b);
    });
    var line = document.getElementById("state-line");
    function state(on) { if (line && T.state) line.textContent = on ? T.state.on : T.state.off; }
    state(window.BBC.isOn());
    window.BBC.onChange(state);
  }
  window.Topic = { render: render, esc: esc, link: link };
  render();
})();
