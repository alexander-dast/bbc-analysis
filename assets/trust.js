/* Common Ground (trust.html): state line and the evidence filter. */
(function () {
  function stateLine(on) {
    document.getElementById("state-line").innerHTML = on
      ? "<b>BBC funding is on.</b> The UK still has one news source used by voters of every party, even if they trust it very differently."
      : "<b>BBC funding is off.</b> That shared source goes. More people would likely get news only from outlets that match their politics.";
  }
  function pick(f) {
    document.querySelectorAll("#ev-filter button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === f));
    });
    document.querySelectorAll("#ev-cards .ev").forEach(function (c) {
      c.hidden = !(f === "all" || c.getAttribute("data-f") === f);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    var f0 = BBC.param("evidence");
    pick(document.querySelector('#ev-filter button[data-f="' + f0 + '"]') ? f0 : "all");
    document.querySelectorAll("#ev-filter button").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        BBC.setParam("evidence", f, "all");
        pick(f);
      });
    });
    stateLine(BBC.isOn());
    BBC.onChange(stateLine);
  });
})();
