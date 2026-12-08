/* Fair Share (funding.html): state line and the "Build a news levy" sums.
   Inputs: Digital Services Tax £944m at 2% in 2025/26 (HMRC via CCIA), so about £47.2bn of in-scope UK revenue;
   all streaming subscriptions guessed at £4bn (about twice Netflix's £2.06bn, 2025 accounts);
   a local reporter at about £48,000 a year (the BBC's "at least £8m a year" for 165 local democracy reporters);
   about 25.1m homes paying a household levy (money.html #hybrid assumptions: 29.0m homes, 6% exempt, 92% paid);
   the Local News Fund at £6m a year (up to £12m over two years). */
(function () {
  var TECH_BASE = 944e6 / 0.02, STREAM_BASE = 4e9, REPORTER = 8e6 / 165, PAYERS = 29.0e6 * 0.94 * 0.92, LNF = 6e6;

  function stateLine(on) {
    document.getElementById("state-line").innerHTML = on
      ? "<b>BBC funding is on.</b> Levies on streamers and big tech would add to the BBC's money and to local news, not replace the core."
      : "<b>BBC funding is off.</b> Levies on streamers and big tech would be the only new public money for UK programmes and news, and they raise far less.";
  }
  function money(x) { return x >= 1e9 ? "£" + (x / 1e9).toFixed(2) + "bn" : "£" + Math.round(x / 1e6) + "m"; }
  function num(x) { var r = x >= 1000 ? 100 : 10; return (Math.round(x / r) * r).toLocaleString("en-GB"); }

  function draw() {
    var on = BBC.isOn();
    var t = +document.getElementById("fs-tech").value, s = +document.getElementById("fs-stream").value;
    var localEl = document.getElementById("fs-local");
    localEl.disabled = !on;
    var l = on ? +localEl.value : 100;
    document.getElementById("fs-tech-v").textContent = t + "%";
    document.getElementById("fs-stream-v").textContent = s + "%";
    document.getElementById("fs-local-v").textContent = l + "%";
    var fromTech = TECH_BASE * t / 100, fromStream = STREAM_BASE * s / 100, total = fromTech + fromStream;
    var local = total * l / 100, bbc = total - local;
    var out = document.getElementById("fs-out");
    if (total < 1e6) { out.innerHTML = '<p class="calc-out"><b>Nothing raised.</b> Move a levy slider above zero.</p>'; return; }
    var lines = [];
    lines.push("<li><b>" + money(local) + "</b> for independent local news: about <b>" + num(local / REPORTER) +
      "</b> local reporters, or " + num(local / LNF) + " times what the government's Local News Fund gives each year.</li>");
    if (on) lines.push("<li><b>" + money(bbc) + "</b> for BBC News: enough to take about <b>£" + (bbc / PAYERS).toFixed(2) +
      "</b> a year off a household levy.</li>");
    lines.push("<li>That is " + Math.round(total / 3879e6 * 100) + "% of what the licence fee raises.</li>");
    out.innerHTML =
      '<div class="fs-sum"><div><span>Big tech</span><b>' + money(fromTech) + "</b></div>" +
      "<div><span>Streamers</span><b>" + money(fromStream) + "</b></div>" +
      '<div class="t"><span>News fund</span><b>' + money(total) + "</b></div></div>" +
      '<ul class="fs-what">' + lines.join("") + "</ul>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    stateLine(BBC.isOn());
    ["fs-tech", "fs-stream", "fs-local"].forEach(function (id) { document.getElementById(id).addEventListener("input", draw); });
    draw();
    BBC.onChange(function (on) { stateLine(on); draw(); });
  });
})();
