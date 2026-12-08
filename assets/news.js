(function () {
  var DATA = (window.STORIES || []).slice().sort(function (a, b) { return b.year - a.year; });
  var CAT = { investigation: "Investigation", world: "World Service & global", local: "Local news", verify: "Verification", service: "Public service", failure: "Failures" };
  var ROLE = {
    led:     { label: "BBC-led", off: "Gone, with no BBC to pay for it" },
    shared:  { label: "Shared with others", off: "Others might still have run it" },
    failure: { label: "BBC failure", off: "Gone too, with its correction" }
  };
  var state = { cat: "all", q: "", mode: "grey" };
  var current = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* Generated art: red for BBC-led, dark red for shared, black and white stripes for failures. */
  function art(r) {
    var h = hash(r.title), ang = (h >>> 3) % 360, x = 15 + (h >>> 5) % 70, y = 10 + (h >>> 7) % 50, size = 30 + (h >>> 11) % 30, k = (h >>> 13) % 4;
    if (r.role === "failure") {
      return "repeating-linear-gradient(" + (120 + k * 15) + "deg, rgba(255,255,255,.09) 0 3px, transparent 3px 16px)," +
        "radial-gradient(circle at " + x + "% " + y + "%, rgba(255,255,255,.18), transparent " + size + "%), linear-gradient(" + ang + "deg, #000, #222)";
    }
    var c1, c2, c3;
    if (r.role === "led") { c1 = ["#5a0000", "#7a0606", "#4a0303", "#6b0000"][k]; c2 = ["#c4161c", "#e3201b", "#b3130f", "#d81e1e"][k]; c3 = "rgba(255,90,80,.55)"; }
    else { c1 = "#2a0b0b"; c2 = ["#9b1c1c", "#a83232", "#8a1414", "#b02a2a"][k]; c3 = "rgba(255,160,150,.4)"; }
    var lines = (h >>> 17) % 2 ? "repeating-linear-gradient(0deg, rgba(0,0,0,.16) 0 2px, transparent 2px 12px)," : "";
    return lines + "radial-gradient(circle at " + x + "% " + y + "%, " + c3 + ", transparent " + size + "%), linear-gradient(" + ang + "deg, " + c1 + ", " + c2 + ")";
  }
  function srcLinks(r) {
    return r.src.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>"; }).join(" · ");
  }

  /* ---------- hero ---------- */
  function setHero(r) {
    current = r;
    var hero = document.getElementById("hero");
    hero.classList.toggle("is-bbc", true);
    document.getElementById("hero-bg").style.background = art(r);
    document.getElementById("hero-eyebrow").textContent = r.year + " · " + r.prog;
    document.getElementById("hero-title").textContent = r.title;
    document.getElementById("hero-pills").innerHTML =
      '<span class="pill">' + esc(CAT[r.cat]) + "</span>" + '<span class="pill">' + esc(ROLE[r.role].label) + "</span>";
    document.getElementById("hero-note").textContent = r.what;
    document.getElementById("hero-gone").textContent = ROLE[r.role].off;
  }

  /* ---------- summary ---------- */
  function renderSummary() {
    var led = DATA.filter(function (r) { return r.role === "led"; }).length;
    var shared = DATA.filter(function (r) { return r.role === "shared"; }).length;
    var fail = DATA.length - led - shared;
    document.getElementById("sum-num").innerHTML = BBC.isOn()
      ? led + ' <small>of ' + DATA.length + ' stories were broken<br>or driven by the BBC.<br>' + shared + ' shared, ' + fail + ' failures.</small>'
      : (led + shared) + ' <small>of ' + DATA.length + ' stories gone<br>or left to others.<br>The ' + fail + ' failures go too.</small>';
  }

  /* ---------- filters ---------- */
  function renderCats() {
    var box = document.getElementById("cats");
    box.innerHTML = "";
    ["all"].concat(Object.keys(CAT)).forEach(function (c) {
      var n = c === "all" ? DATA.length : DATA.filter(function (r) { return r.cat === c; }).length;
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip";
      b.textContent = (c === "all" ? "All stories" : CAT[c]) + " (" + n + ")";
      b.setAttribute("aria-pressed", String(state.cat === c));
      b.addEventListener("click", function () { state.cat = c; renderCats(); renderRows(); });
      box.appendChild(b); box.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- rows, one per decade ---------- */
  function renderRows() {
    var rows = document.getElementById("rows");
    rows.innerHTML = "";
    var q = state.q.trim().toLowerCase(), shown = 0;
    var decades = [];
    DATA.forEach(function (r) { var d = Math.floor(r.year / 10) * 10; if (decades.indexOf(d) < 0) decades.push(d); });
    decades.forEach(function (d) {
      var items = DATA.filter(function (r) {
        if (Math.floor(r.year / 10) * 10 !== d) return false;
        if (state.cat !== "all" && r.cat !== state.cat) return false;
        return !q || (r.title + " " + r.prog + " " + r.what + " " + r.impact + " " + r.year).toLowerCase().indexOf(q) > -1;
      });
      if (!items.length) return;
      shown++;
      var fails = items.filter(function (r) { return r.role === "failure"; }).length;
      var sec = document.createElement("section");
      sec.className = "row"; sec.id = "d" + d;
      sec.setAttribute("aria-labelledby", "h" + d);
      sec.innerHTML = '<div class="row-head"><h2 id="h' + d + '">The ' + d + "s</h2><span class=\"count\">" +
        "<b>" + items.length + "</b> " + (items.length === 1 ? "story" : "stories") + (fails ? ", " + fails + " of them failures" : "") + "</span></div><div class=\"scroller\"></div>";
      var sc = sec.querySelector(".scroller");
      items.forEach(function (r) {
        var t = document.createElement("div");
        t.className = "tile inv " + r.role;
        t.innerHTML =
          '<button class="poster" type="button"><span class="sr">' + esc(r.year + ", " + r.title + ", " + r.prog + ", " + ROLE[r.role].label) + '</span><span class="pv" aria-hidden="true">' +
          '<span class="art" style="background:' + art(r) + '"></span><span class="shade"></span>' +
          '<span class="yr">' + r.year + "</span>" +
          '<span class="ch">' + esc(r.prog.toUpperCase()) + "</span>" +
          (r.role === "failure" ? '<span class="flag">FAILURE</span>' : "") +
          '<span class="t">' + esc(r.title) + "</span>" +
          '<span class="m"><span>' + esc(CAT[r.cat]) + "</span></span>" +
          '<span class="gone"><b>' + (r.role === "shared" ? "Shared" : r.role === "failure" ? "Failure" : "BBC") + "</b>" + esc(ROLE[r.role].off) + "</span>" +
          "</span></button>";
        t.querySelector(".poster").addEventListener("click", function () { open(r); });
        sc.appendChild(t);
      });
      rows.appendChild(sec);
    });
    document.getElementById("empty").hidden = shown > 0;
  }

  /* ---------- detail ---------- */
  var dlg = document.getElementById("detail");
  function open(r) {
    setHero(r);
    document.getElementById("d-art").style.background = art(r);
    document.getElementById("d-title").textContent = r.title;
    document.getElementById("d-meta").innerHTML = (r.role === "failure" ? '<span class="tag-fail">FAILURE</span>' : "") +
      esc(r.year + " · " + r.prog + " · " + CAT[r.cat] + " · " + ROLE[r.role].label);
    document.getElementById("d-what").textContent = r.what;
    document.getElementById("d-impact").innerHTML = "<b>What happened next</b>" + esc(r.impact);
    document.getElementById("d-without").innerHTML = "<b>Without the BBC (our judgement)</b>" + esc(r.without);
    document.getElementById("d-src").innerHTML = "Sources: " + srcLinks(r);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  document.getElementById("d-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById("hero-more").addEventListener("click", function () { if (current) open(current); });

  /* ---------- wiring ---------- */
  document.getElementById("search").addEventListener("input", function (e) { state.q = e.target.value; renderRows(); });
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.mode = b.dataset.mode;
      document.documentElement.classList.toggle("hide-mode", state.mode === "hide");
      document.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    });
  });
  BBC.onChange(renderSummary);

  setHero(DATA.filter(function (r) { return r.title.indexOf("Al Fayed") === 0; })[0] || DATA[0]);
  renderSummary();
  renderCats();
  renderRows();
})();
