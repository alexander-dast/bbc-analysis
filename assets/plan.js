/* Our plan (plan.html): state line and the "Set the price" sums.
   Inputs: the big platforms' UK ad revenue at about £29.5bn in 2025 (Press Gazette: Google £21.5bn, Meta £6.5bn;
   our guess of £1.5bn for TikTok, Snap, X and others); the BBC needs £3,879m (licence fee income 2025/26, NAO);
   about 23.4m homes buy a pass; about 95.4% of the full price is collected (today's £3,879m over 23.3m licences
   at £174.50) and a subscription costs 2% more to run; about 4m homes qualify for half price (our guess);
   about £50m from the streamer levy after credits (mid-point of £20m to £80m); the Local News Fund at £6m a year. */
(function () {
  var BASE = 29.5e9, TARGET = 3879e6, HOMES = 23.4e6, COLLECT = 0.954 * 0.98, HALF = 4e6, STREAM = 50e6, LNF = 6e6;

  function stateLine(on) {
    document.getElementById("state-line").innerHTML = on
      ? "<b>BBC funding is on.</b> The platforms pay a share, households pay a little less, and independent journalism gets a fund of its own."
      : "<b>BBC funding is off.</b> Only the levies are left. They could pay for a lot of local and investigative reporting, but not for the BBC.";
  }
  function money(x) { return x >= 1e9 ? "£" + (x / 1e9).toFixed(2) + "bn" : "£" + Math.round(x / 1e6) + "m"; }

  function draw() {
    var on = BBC.isOn();
    var rate = +document.getElementById("pl-rate").value;
    var shareEl = document.getElementById("pl-share"), halfEl = document.getElementById("pl-half");
    shareEl.disabled = !on; halfEl.disabled = !on;
    var share = on ? +shareEl.value : 0;
    document.getElementById("pl-rate-v").textContent = rate + "%";
    document.getElementById("pl-share-v").textContent = share + "%";
    var levy = BASE * rate / 100, toBBC = levy * share / 100, indep = levy - toBBC + STREAM;
    var lines = [];
    var sum = '<div class="fs-sum"><div><span>Information levy</span><b>' + money(levy) + "</b></div>";
    if (on) {
      var payers = HOMES - (halfEl.checked ? HALF / 2 : 0);
      var price = (TARGET - toBBC) / (payers * COLLECT);
      sum += '<div><span>To the BBC</span><b>' + money(toBBC) + "</b></div>" +
        '<div class="t"><span>BBC pass</span><b>£' + Math.round(price) + "</b></div></div>";
      var diff = Math.round(180 - price);
      lines.push("<li>A BBC pass costs about <b>£" + Math.round(price) + " a year</b>, or £" + (price / 12).toFixed(2) +
        " a month. " + (diff > 0 ? "That's £" + diff + " less than today's £180." : diff < 0 ? "That's £" + (-diff) + " more than today's £180." : "That's the same as today.") +
        (halfEl.checked ? " Homes on Universal Credit or Pension Credit pay about £" + Math.round(price / 2) + "." : "") + "</li>");
    } else {
      sum += '<div><span>To the BBC</span><b>£0</b></div><div class="t"><span>BBC pass</span><b>None</b></div></div>';
    }
    lines.push("<li>Independent journalism gets about <b>" + money(indep) + "</b> a year, with the streamer levy. That's about " +
      Math.round(indep / LNF) + " times what the government's Local News Fund gives each year.</li>");
    document.getElementById("pl-out").innerHTML = sum + '<ul class="fs-what">' + lines.join("") + "</ul>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    stateLine(BBC.isOn());
    ["pl-rate", "pl-share", "pl-half"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", draw);
      document.getElementById(id).addEventListener("change", draw);
    });
    draw();
    BBC.onChange(function (on) { stateLine(on); draw(); });
  });
})();
