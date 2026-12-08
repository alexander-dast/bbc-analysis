/* Charts for nations.html, appeals.html and history.html. Every figure is sourced on the page beside its chart. */
(function () {
  // nations.html: public money for minority-language broadcasting, £m a year (latest year for each).
  Charts.hbars("lang-bars", [
    { l: "S4C, from the licence fee (2026/27)", v: 100, text: "£100m", tip: "<b>S4C</b>About £100m in 2026/27, all from the licence fee (GOV.UK, Feb 2026)" },
    { l: "MG Alba, from the Scottish Government", v: 15, text: "£15m", tip: "<b>MG Alba</b>Raised from £13.1m to £15m (Scottish Government, Dec 2026)" },
    { l: "BBC share of BBC ALBA", v: 10, text: "£10m", tip: "<b>BBC ALBA</b>About £10m, up from about £4m at launch (BBC Scotland, Dec 2026)" },
    { l: "BBC Radio nan Gàidheal", v: 3.7, text: "£3.7m", tip: "<b>Radio nan Gàidheal</b>About £3.7m for 90+ hours a week (Irish News, Oct 2026)" }
  ]);

  // appeals.html: Children in Need, money pledged on the night, £m. Final totals are higher.
  Charts.vbars("cin-bars", [
    { l: "2018", v: 50.6, text: "£50.6m", tip: "<b>2018</b>£50.6m, the highest night total in this period" },
    { l: "2019", v: 48, text: "£48m", tip: "<b>2019</b>Nearly £48m" },
    { l: "2020", v: 37.0, text: "£37.0m", tip: "<b>2020</b>£37.0m on the night. The final total, after later giving, was £57m" },
    { l: "2021", v: 39, text: "£39m", tip: "<b>2021</b>About £39m on the night, £51m final" },
    { l: "2022", v: 35.3, text: "£35.3m", tip: "<b>2022</b>£35.3m" },
    { l: "2023", v: 33.5, text: "£33.5m", tip: "<b>2023</b>£33.5m, the lowest in this period" },
    { l: "2024", v: 39.2, text: "£39.2m", tip: "<b>2024</b>£39.2m" },
    { l: "2025", v: 45.5, text: "£45.5m", tip: "<b>2025</b>£45.5m, up 16% on 2024" }
  ], 60);
  document.querySelectorAll("#cin-bars .vb").forEach(function (b) { b.classList.add("cin"); });

  // history.html: colour TV licence in cash terms (not adjusted for inflation).
  Charts.vbars("fee-hist-bars", [
    { l: "1968", v: 10, text: "£10", tip: "<b>January 1968</b>£10 for colour (£5 black and white plus a £5 colour supplement)" },
    { l: "1981", v: 46, text: "£46", tip: "<b>December 1981</b>£46" },
    { l: "1991", v: 77, text: "£77", tip: "<b>April 1991</b>£77" },
    { l: "2000", v: 104, text: "£104", tip: "<b>April 2000</b>£104" },
    { l: "2010", v: 145.5, text: "£145.50", tip: "<b>April 2010</b>£145.50, then frozen until 2017" },
    { l: "2021", v: 159, text: "£159", tip: "<b>2021</b>£159, frozen until April 2024" },
    { l: "2026", v: 180, text: "£180", tip: "<b>April 2026</b>£180" }
  ], 200);
})();
