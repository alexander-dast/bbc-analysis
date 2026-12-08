/* Shared by radio.html, online.html and sport.html: sizes the bars and keeps the
   switch status line up to date. Content is in the HTML. */
(function () {
  function sizeBars() {
    document.querySelectorAll(".bars").forEach(function (box) {
      var rows = box.querySelectorAll(".br"), max = parseFloat(box.dataset.max) || 0;
      rows.forEach(function (r) { max = Math.max(max, parseFloat(r.dataset.v)); });
      rows.forEach(function (r) {
        r.querySelector(".t i").style.width = (100 * parseFloat(r.dataset.v) / max).toFixed(1) + "%";
      });
    });
  }
  function status() {
    var el = document.getElementById("state-line");
    if (el) el.innerHTML = el.dataset[BBC.isOn() ? "on" : "off"] || "";
  }
  document.addEventListener("DOMContentLoaded", function () {
    sizeBars();
    status();
    BBC.onChange(status);
  });
})();
