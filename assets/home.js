/* Landing page (index.html): renders the data-driven sections and re-renders on the switch. */
(function () {
  var Home = window.Home = {
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); },
    srcLinks: function (sources) {
      return (sources || []).map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener">' + Home.esc(s.label) + "</a>"; }).join("; ");
    },
    render: function (on) {
      ["renderDay", "renderDark", "renderReforms", "renderPrecedents"].forEach(function (f) {
        if (Home[f]) Home[f](on);
      });
    }
  };
  document.addEventListener("DOMContentLoaded", function () {
    var legend = document.getElementById("badge-legend");
    if (legend) legend.innerHTML = "Every figure says where it comes from: " +
      Object.keys(Badge.LABELS).map(function (k) { return Badge.html(k); }).join(" ");
    Home.render(BBC.isOn());
    BBC.onChange(Home.render);
  });
})();
