/* Viewing-share bar (competition.html#viewing). Moved from landscape.js in Dec 2026. */
(function () {
  if (!document.getElementById("bar-now")) return;
  // Ofcom Media Nations 2026, share of in-home viewing, 2025 (%)
  var SHARE = [
    { name: "BBC", v: 18, g: "bbc" },
    { name: "ITV", v: 11, g: "psb" },
    { name: "Channel 4", v: 4, g: "psb" },
    { name: "YouTube", v: 15, g: "global" },
    { name: "Netflix", v: 9, g: "global" },
    { name: "Disney+", v: 3, g: "global" },
    { name: "Amazon Prime Video", v: 3, g: "global" },
    { name: "Everything else", v: 37, g: "other" }
  ];
  var COL = { bbc: "var(--bbc)", psb: "var(--psb)", global: "var(--global)", other: "var(--other)" };
  var rest = 100 - 18;
  var OFF = SHARE.map(function (s) { return { name: s.name, g: s.g, v: s.g === "bbc" ? 0 : s.v * 100 / rest }; });

  function fmt(v) { return (Math.round(v * 10) / 10).toString().replace(/\.0$/, "") + "%"; }
  function draw(el, data, ghost) {
    el.innerHTML = "";
    data.forEach(function (s) {
      var d = document.createElement("div");
      d.className = "seg" + (s.g === "other" ? " other" : "");
      d.style.background = COL[s.g];
      d.style.flex = "0 0 calc(" + s.v + "% - 2px)";
      if (s.v === 0) { d.style.flex = "0 0 0"; d.style.padding = "0"; }
      d.textContent = s.v >= 6 ? s.name + " " + fmt(s.v) : "";
      if (s.g === "other") d.style.color = "#141414";
      if (ghost) { d.style.background = "#e6e6e6"; d.style.color = "#5a5a5a"; }
      d.addEventListener("mousemove", function (e) { Tip.show("<b>" + s.name + "</b>" + fmt(s.v) + " of viewing", e.clientX, e.clientY); });
      d.addEventListener("mouseleave", function () { Tip.hide(); });
      el.appendChild(d);
    });
  }
  function sum(data, g) { return data.filter(function (s) { return s.g === g || (g === "uk" && (s.g === "bbc" || s.g === "psb")); }).reduce(function (a, s) { return a + s.v; }, 0); }
  function render(on) {
    draw(document.getElementById("bar-now"), SHARE, false);
    draw(document.getElementById("bar-off"), OFF, on);
    var c = document.getElementById("callouts");
    c.innerHTML =
      '<div class="callout"><b>' + fmt(sum(SHARE, "uk")) + " → " + fmt(sum(OFF, "uk")) + '</b><span>UK public service broadcasters’ share of viewing</span></div>' +
      '<div class="callout"><b>' + fmt(sum(SHARE, "global")) + " → " + fmt(sum(OFF, "global")) + '</b><span>share for the four global platforms</span></div>' +
      '<div class="callout"><b>26% vs 25%</b><span>Viewers are now as likely to pick Netflix as the BBC when looking for something to watch</span></div>';
  }
  render(BBC.isOn());
  BBC.onChange(render);
})();

