/* Held to Account (accountability.html): state line and the studies filter. */
(function () {
  function stateLine(on) {
    document.getElementById("state-line").innerHTML = on
      ? "<b>BBC funding is on.</b> The UK's biggest news source answers to Ofcom's impartiality rules, after its own complaints process."
      : "<b>BBC funding is off.</b> Many of its viewers and readers would probably drift to newspapers and social media, which have no impartiality rule. ITV, Sky and GB News would still have one.";
  }
  function pick(f) {
    document.querySelectorAll("#study-filter button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === f));
    });
    document.querySelectorAll("#study-rows tr").forEach(function (r) {
      r.hidden = !(f === "all" || r.getAttribute("data-f") === f);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    var f0 = BBC.param("studies");
    pick(document.querySelector('#study-filter button[data-f="' + f0 + '"]') ? f0 : "all");
    document.querySelectorAll("#study-filter button").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        BBC.setParam("studies", f, "all");
        pick(f);
      });
    });
    stateLine(BBC.isOn());
    BBC.onChange(stateLine);
  });
})();
