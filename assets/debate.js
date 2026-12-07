/* debate.html ("Who wants what"): renders the three demands and the actor table. */
(function () {
  var VS = { further: "Goes further than they ask", matches: "What they ask", opposite: "The opposite of what they ask" };
  var DEM = {};
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function links(ss) { return ss.map(function (x) { return '<a href="' + x.url + '" target="_blank" rel="noopener">' + esc(x.label) + "</a>"; }).join("; "); }
  document.addEventListener("DOMContentLoaded", function () {
    DEMANDS.forEach(function (d) { DEM[d.id] = d.title; });
    var dm = document.getElementById("demands");
    if (dm) dm.innerHTML = DEMANDS.map(function (d, i) {
      return '<div class="demand"><span class="n">' + (i + 1) + "</span><h3>" + esc(d.title) + "</h3><p>" + esc(d.summary) + '</p><p class="who"><b>Who asks:</b> ' + esc(d.who) + "</p></div>";
    }).join("");
    var ac = document.getElementById("actors");
    if (ac) ac.innerHTML = ACTORS.map(function (a) {
      return '<div class="actor demand-' + a.demand + '">' +
        "<h3>" + esc(a.actor) + "</h3>" +
        '<p class="wants"><span class="lbl">What it wants</span>' + esc(a.wants) + " " + Badge.html(a.confidence) + "</p>" +
        '<p><span class="lbl">Close the BBC?</span>' + esc(a.abolish) + "</p>" +
        '<p><span class="lbl">Which demand</span>' + esc(DEM[a.demand]) + "</p>" +
        '<p><span class="lbl">Influence, Dec 2026</span>' + esc(a.leverage) + " " + Badge.html("judgement") + "</p>" +
        '<p class="vs"><span class="lbl">If the BBC were switched off</span>' + VS[a.vs_switch_off] + (a.vs_switch_off === "matches" ? ", abroad" : "") + " " + Badge.html("judgement") + "</p>" +
        '<p class="src">Sources: ' + links(a.sources) + "</p></div>";
    }).join("");
  });
})();
