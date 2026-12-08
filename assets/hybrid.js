/* money.html #hybrid: sums for a household levy plus an optional paid extra.
   Inputs: 29.0m UK homes (ONS 2025); 92% of liable homes pay (about Germany's 2025 arrears rate);
   extra at £4.99 a month less 20% running costs (Barwise 2024); £3,879m licence fee income 2025/26 (NAO). */
(function () {
  var HOMES = 29.0e6, PAID = 0.92, EXTRA = 4.99 * 12 * 0.8, TODAY = 3879e6, FUND_B = 390e6;
  var levy = document.getElementById("hy-levy"), ex = document.getElementById("hy-exempt"),
      subs = document.getElementById("hy-subs"), out = document.getElementById("hy-out");
  if (!levy || !out) return;

  function bn(x) { return "£" + (x / 1e9).toFixed(2) + "bn"; }
  function m(x) { return "£" + Math.round(x / 1e6) + "m"; }
  function money(x) { return Math.abs(x) >= 1e9 ? bn(Math.abs(x)) : m(Math.abs(x)); }

  // Levy that would exactly match today's income with no extras, for the current exemption share.
  function breakEven(exPct) { return TODAY / (HOMES * (1 - exPct / 100) * PAID); }

  function draw() {
    var L = +levy.value, E = +ex.value, S = +subs.value;
    document.getElementById("hy-levy-v").textContent = "£" + L;
    document.getElementById("hy-exempt-v").textContent = E + "%";
    document.getElementById("hy-subs-v").textContent = S + "m";
    var payers = HOMES * (1 - E / 100) * PAID;
    var fromLevy = payers * L, fromExtra = S * 1e6 * EXTRA, total = fromLevy + fromExtra, gap = total - TODAY;
    var verdict;
    if (Math.abs(gap) < 25e6) verdict = "<b>About the same as today.</b> Nothing left over for an independent fund.";
    else if (gap > 0) verdict = "<b>" + money(gap) + " more than today.</b> " + (gap >= FUND_B
      ? "Enough for a £390m independent fund for local journalism and creative media without cutting the core."
      : "Not quite enough for a £390m independent fund for local journalism and creative media, but part of the way.");
    else verdict = "<b>" + money(gap) + " less than today.</b> The BBC would have to cut services to live on it.";
    out.innerHTML =
      '<div class="hy-sum"><div><span>Levy</span><b>' + bn(fromLevy) + "</b></div>" +
      "<div><span>Monthly extra</span><b>" + m(fromExtra) + "</b></div>" +
      '<div class="t"><span>Total</span><b>' + bn(total) + "</b></div></div>" +
      '<p class="calc-out">' + verdict + "<span>£" + (L / 12).toFixed(2) +
      " a month per paying home. To match today's money alone, the levy would need to be about £" +
      Math.round(breakEven(E)) + " a year.</span></p>";
  }
  [levy, ex, subs].forEach(function (el) { el.addEventListener("input", draw); });
  draw();
})();
