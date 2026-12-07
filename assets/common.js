/* Shared BBC funding switch. State lives in localStorage and the ?bbc= URL param,
   so it carries between pages and can be shared as a link. */
(function () {
  var KEY = "bbcFunding";
  function read() {
    var p = new URLSearchParams(location.search).get("bbc");
    if (p === "on" || p === "off") return p === "on";
    try { return localStorage.getItem(KEY) !== "off"; } catch (e) { return true; }
  }
  var state = read();
  var listeners = [];
  function apply() {
    document.documentElement.classList.toggle("bbc-off", !state);
    document.querySelectorAll("[data-bbc-switch]").forEach(function (b) {
      b.setAttribute("aria-checked", String(state));
      var l = b.querySelector(".switch-state");
      if (l) l.textContent = state ? "ON" : "OFF";
    });
    document.querySelectorAll("a[data-keep-state]").forEach(function (a) {
      var u = new URL(a.getAttribute("href"), location.href);
      u.searchParams.set("bbc", state ? "on" : "off");
      a.href = u.pathname.split("/").pop() + u.search;
    });
  }
  window.BBC = {
    isOn: function () { return state; },
    set: function (v) {
      state = !!v;
      try { localStorage.setItem(KEY, state ? "on" : "off"); } catch (e) {}
      var u = new URL(location.href); u.searchParams.set("bbc", state ? "on" : "off");
      history.replaceState(null, "", u.pathname.split("/").pop() + u.search);
      apply(); listeners.forEach(function (f) { f(state); });
    },
    onChange: function (f) { listeners.push(f); }
  };
  document.addEventListener("DOMContentLoaded", function () {
    apply();
    /* on narrow screens the menu scrolls sideways: bring the current page into view */
    var cur = document.querySelector(".nav a[aria-current]");
    if (cur && cur.parentNode.scrollWidth > cur.parentNode.clientWidth) cur.parentNode.scrollLeft = cur.offsetLeft - 24;
    document.querySelectorAll("[data-bbc-switch]").forEach(function (b) {
      b.addEventListener("click", function () { BBC.set(!state); });
    });
  });
  /* One shared tooltip */
  window.Tip = {
    el: null,
    show: function (html, x, y) {
      if (!this.el) { this.el = document.createElement("div"); this.el.className = "tip"; this.el.setAttribute("role", "tooltip"); document.body.appendChild(this.el); }
      this.el.innerHTML = html; this.el.style.display = "block";
      var w = this.el.offsetWidth, h = this.el.offsetHeight;
      var left = Math.min(Math.max(8, x + 14), window.innerWidth - w - 8);
      var top = y - h - 12 < 8 ? y + 16 : y - h - 12;
      this.el.style.left = left + "px"; this.el.style.top = top + window.scrollY + "px";
    },
    hide: function () { if (this.el) this.el.style.display = "none"; }
  };
})();
