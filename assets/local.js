/* Close to Home (local.html). Every figure is sourced in the page beside its chart. */
(function () {
  // Cairncross Review via Press Gazette: weekly local paper copies, millions.
  Charts.vbars("copies-bars", [
    { l: "2007", v: 63.4, text: "63.4m", tip: "<b>2007</b>63.4m local newspaper copies sold a week" },
    { l: "2017", v: 31.4, text: "31.4m", tip: "<b>2017</b>31.4m copies a week, down 50%" }
  ], 70);
  // Cairncross Review (Mediatique): frontline journalists, all UK news media.
  Charts.vbars("journo-bars", [
    { l: "2007", v: 23000, text: "23,000", tip: "<b>2007</b>About 23,000 frontline journalists" },
    { l: "2019", v: 17000, text: "17,000", tip: "<b>2019</b>About 17,000, down about 26%" }
  ], 25000);
  // Public money for local news, £m a year.
  Charts.hbars("public-bars", [
    { l: "Statutory public notices (2020)", v: 40, text: "£40m", tip: "<b>Public notices</b>£10m from planning notices and £30m from other statutory public notices, as of 2020" },
    { l: "BBC council reporters", v: 8, text: "£8m", est: true, tip: "<b>Local Democracy Reporting Service</b>The BBC's minimum pledge at launch. Current cost not published. Estimate" },
    { l: "Local News Fund (from 2026)", v: 6, text: "£6m", est: true, tip: "<b>Local News Fund</b>Up to £12m over two years, shown per year. Our arithmetic" }
  ]);
  // BBC share of UK local news page views (Ofcom, Ipsos iris).
  Charts.vbars("share-bars", [
    { l: "2022", v: 26, text: "26%", tip: "<b>2022</b>BBC 26% of local news page views" },
    { l: "2023", v: 32, text: "32%", tip: "<b>2023</b>BBC 32%" },
    { l: "H1 2024", v: 37, text: "37%", tip: "<b>First half of 2024</b>BBC 37%" }
  ], 50);
  // Who employs the 165 local democracy reporters, 2025-2027 contracts.
  Charts.stack("ldrs-bar", "ldrs-legend", [
    { l: "Reach", v: 83, col: "var(--red)" },
    { l: "Newsquest", v: 36, col: "var(--red-deep)" },
    { l: "National World", v: 24, col: "#e88b87", dark: true },
    { l: "Iliffe Media", v: 7, col: "#8a8a8a" },
    { l: "Others, incl. 7 independents", v: 15, col: "#c9c9c9", dark: true }
  ], "reporters");
})();
