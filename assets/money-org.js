/* money.html: the BBC Studios and staff sections (Dec 2026). Uses Charts from charts.js.
   Sources are linked under each section in money.html. */
(function () {
  function draw() {
    if (!window.Charts) return;
    Charts.hbars("com-bars", [
      { l: "Licence fee", v: 3879, text: "£3,879m", tip: "<b>Licence fee income</b>£3,879m in 2025/26 (NAO)" },
      { l: "Back from BBC Studios", v: 377, text: "£377m", tip: "<b>Returned to the BBC</b>£377m in 2025/26: £197m in dividends, £154m put into programmes, and other payments" },
      { l: "of which dividends", v: 197, text: "£197m", tip: "<b>Dividends</b>£197m, up from £161m" }
    ]);
    Charts.hbars("com-split", [
      { l: "Making and selling shows", v: 1450, text: "£1,450m", tip: "<b>Content Studio</b>Sales £1.45bn, profit (EBITDA) £165m, up 42%, mostly from Bluey products" },
      { l: "Channels and streaming", v: 788, text: "£788m", tip: "<b>Media and Streaming</b>UKTV, BritBox, BBC Select and BBC.com abroad. Sales £788m, profit (EBITDA) £104m" }
    ]);
    // Median gender pay gap on 31 March each year, GOV.UK gender pay gap service.
    var gap = [[2017, 9.3], [2018, 7.6], [2019, 6.7], [2020, 6.2], [2021, 5.2], [2022, 5.9], [2023, 7.3], [2024, 7.9], [2025, 7.6]];
    Charts.vbars("gap-bars", gap.map(function (d) {
      return { l: "'" + String(d[0]).slice(2), v: d[1], text: d[1].toFixed(1), tip: "<b>31 March " + d[0] + "</b>Women's median hourly pay " + d[1] + "% below men's" };
    }), 14);
    Charts.hbars("gap-uk", [
      { l: "BBC", v: 7.6, text: "7.6%", tip: "<b>BBC</b>Median gap, 31 March 2025" },
      { l: "UK, all employees", v: 13.0, text: "13.0%", tip: "<b>UK, all employees</b>Median gap, April 2025 (ONS). 12.3% in April 2026, provisional" },
      { l: "UK, full-time only", v: 7.2, text: "7.2%", tip: "<b>UK, full-time employees</b>Median gap, April 2025 (ONS)" }
    ]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
})();
