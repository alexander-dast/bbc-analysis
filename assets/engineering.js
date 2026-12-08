/* Signal: renders the engineering page. The switch is handled by CSS (.bbc-off). */
(function () {
  var SRC = window.ENG_SRC || {}, E = window.ENG || [];
  var ROLE = { bbc: "BBC", shared: "With partners", asked: "BBC asked" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(k) { var l = SRC[k]; return l ? '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>" : ""; }
  function links(arr) { return arr.map(link).join("; "); }
  function $(id) { return document.getElementById(id); }

  document.addEventListener("DOMContentLoaded", function () {
    $("eng-grid").innerHTML = E.map(function (e) {
      return '<article class="eng k-' + e.role + '" id="eng-' + e.id + '">' +
        '<header class="eng-h"><span class="eng-role">' + ROLE[e.role] + '</span><span class="eng-y">' + esc(e.y) + "</span>" +
        "<h3>" + esc(e.name) + "</h3></header>" +
        '<div class="eng-b"><p class="eng-fig">' + esc(e.fig) + "</p>" +
        '<p class="eng-does">' + esc(e.does) + "</p>" +
        '<p class="eng-credit"><b>Who else</b>' + esc(e.credit) + "</p>" +
        '<p class="eng-without off-only"><b>Instead</b>' + esc(e.without) + "</p>" +
        '<p class="eng-src">Sources: ' + links(e.src) + "</p></div></article>";
    }).join("");
    $("now-src").innerHTML = links(["rdwiki", "reorg", "emmy"]);
    $("wrong-src").innerHTML = links(["dmi"]);
  });
})();
