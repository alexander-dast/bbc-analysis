/* Extra money.html sections: income sources, licence payers, funding options.
   Figures are sourced in the page notes beside each chart. */
(function () {
  // NAO overview (Dec 2026) pp.21-26. Sums to £6,415m before £453m intra-group eliminations.
  Charts.hbars("source-bars", [
    { l: "Licence fee", v: 3879, text: "£3,879m", tip: "<b>Licence fee</b>£3,879m in 2025/26, up from £3,843m" },
    { l: "Commercial (mostly BBC Studios)", v: 2155, text: "£2,155m", tip: "<b>Commercial income</b>£2,155m, the same as 2024/25. BBC Studios sales were £2,128m" },
    { l: "Other public service income", v: 381, text: "£381m", tip: "<b>Other public service income</b>£381m, including the Foreign Office's £137m World Service grant" }
  ]);
  // Licences in force, millions (NAO, Dec 2026, p.25)
  var LIC = [["2021/22", 24.81], ["2022/23", 24.37], ["2023/24", 24.1], ["2024/25", 23.79], ["2025/26", 23.25]];
  Charts.vbars("licence-bars", LIC.map(function (d) {
    return { l: d[0], v: d[1], text: d[1].toFixed(2) + "m", tip: "<b>" + d[0] + "</b>" + d[1].toFixed(2) + "m licences in force" };
  }), 26);
  // Colour licence fee in cash (GOV.UK, NAO, Wikipedia fee history)
  var FEE = [["2010", 145.5], ["2017", 147], ["2019", 154.5], ["2021", 159], ["2024", 169.5], ["2025", 174.5], ["2026", 180]];
  Charts.vbars("fee-bars", FEE.map(function (d) {
    return { l: d[0], v: d[1], text: "£" + (d[1] % 1 ? d[1].toFixed(2) : d[1]), tip: "<b>From April " + d[0] + "</b>£" + d[1].toFixed(2) + " a year" };
  }), 200);
  // Household charge and per-person income. Europe: British Academy Table 1 (2025, converted to £).
  Charts.hbars("hh-bars", [
    { l: "Switzerland (levy)", v: 312, text: "£312", tip: "<b>Switzerland, SRG SSR</b>Household levy, about £312 a year" },
    { l: "Germany (levy)", v: 191, text: "£191", tip: "<b>Germany, ARD and ZDF</b>Household levy, €18.36 a month, about £191 a year" },
    { l: "UK (licence fee)", v: 180, text: "£180", tip: "<b>UK</b>£180 licence fee from April 2026, only for homes that watch live TV or use iPlayer" },
    { l: "Austria (levy)", v: 159, text: "£159", tip: "<b>Austria, ORF</b>Household levy, about £159 a year" }
  ]);
  Charts.hbars("pc-bars", [
    { l: "Switzerland", v: 156, text: "£156", tip: "<b>Switzerland</b>About £1.4bn, £156 per person" },
    { l: "Germany", v: 112, text: "£112", tip: "<b>Germany</b>About £9.4bn, £112 per person" },
    { l: "Austria", v: 110, text: "£110", tip: "<b>Austria</b>About £1.0bn, £110 per person" },
    { l: "UK", v: 56, text: "£56", est: true, tip: "<b>UK</b>£3,879m licence fee income ÷ 69.48m people. Our arithmetic" }
  ]);
})();
