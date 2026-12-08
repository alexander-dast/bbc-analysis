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
      a.href = u.pathname.split("/").pop() + u.search + u.hash;
    });
  }
  window.BBC = {
    /* Small helpers so a filter or selection can live in the URL and be shared */
    param: function (name) { return new URLSearchParams(location.search).get(name); },
    setParam: function (name, value, dflt) {
      var u = new URL(location.href);
      if (value == null || value === dflt) u.searchParams.delete(name); else u.searchParams.set(name, value);
      history.replaceState(null, "", u.pathname.split("/").pop() + u.search + u.hash);
    },
    isOn: function () { return state; },
    set: function (v) {
      state = !!v;
      try { localStorage.setItem(KEY, state ? "on" : "off"); } catch (e) {}
      var u = new URL(location.href); u.searchParams.set("bbc", state ? "on" : "off");
      history.replaceState(null, "", u.pathname.split("/").pop() + u.search + u.hash);
      apply(); listeners.forEach(function (f) { f(state); });
    },
    onChange: function (f) { listeners.push(f); }
  };
  document.addEventListener("DOMContentLoaded", function () {
    apply();
    Menu.init();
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

  /* ---------- Grouped menu: four items, three of them open a short list ---------- */
  var Menu = {
    init: function () {
      var nav = document.querySelector(".topbar .nav");
      if (!nav) return;
      var btns = nav.querySelectorAll(".nav-btn");
      function close(except) {
        btns.forEach(function (b) {
          if (b === except) return;
          b.setAttribute("aria-expanded", "false");
          document.getElementById(b.getAttribute("aria-controls")).hidden = true;
        });
      }
      btns.forEach(function (b) {
        var panel = document.getElementById(b.getAttribute("aria-controls"));
        b.addEventListener("click", function () {
          var open = b.getAttribute("aria-expanded") !== "true";
          close(b);
          b.setAttribute("aria-expanded", String(open));
          panel.hidden = !open;
          if (open) { var first = panel.querySelector("a"); if (first && b.dataset.kb) first.focus(); }
          delete b.dataset.kb;
        });
        b.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") b.dataset.kb = "1";
          if (e.key === "ArrowDown") { e.preventDefault(); if (panel.hidden) { b.dataset.kb = "1"; b.click(); } else panel.querySelector("a").focus(); }
        });
        panel.addEventListener("keydown", function (e) {
          var links = Array.prototype.slice.call(panel.querySelectorAll("a")), i = links.indexOf(document.activeElement);
          if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
          if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
        });
      });
      document.addEventListener("click", function (e) { if (!nav.contains(e.target)) close(); });
      document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        var open = nav.querySelector('.nav-btn[aria-expanded="true"]');
        if (open) { close(); open.focus(); }
      });
      nav.addEventListener("focusout", function (e) { if (e.relatedTarget && !nav.contains(e.relatedTarget)) close(); });
    }
  };

  /* ---------- Share: every section (and some single items) gets its own link ---------- */
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector(".share-toast");
    if (!t) { t = document.createElement("div"); t.className = "share-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : fail(); } catch (e) { fail(e); }
      ta.remove();
    });
  }
  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 1 1 4.2 4.2l-2 2a1 1 0 1 1-1.4-1.4l2-2a1 1 0 1 0-1.4-1.4l-3.5 3.5a1 1 0 0 1-1.4 0zM13.4 10.6a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 1 1-4.2-4.2l2-2a1 1 0 0 1 1.4 1.4l-2 2a1 1 0 1 0 1.4 1.4l3.5-3.5a1 1 0 0 1 1.4 0z"/></svg>';
  window.Share = {
    /* A link to this page, in the current switch state and filters, opening at #id */
    url: function (id) {
      var u = new URL(location.href);
      u.searchParams.set("bbc", state ? "on" : "off");
      u.hash = id ? "#" + id : "";
      return u.href;
    },
    button: function (id, title, cls) {
      var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
      return '<button type="button" class="share-btn' + (cls ? " " + cls : "") + '" data-share="' + e(id) + '" data-share-title="' + e(title) +
        '" aria-haspopup="menu" aria-expanded="false" aria-label="Share: ' + e(title) + '">' + ICON + '<span class="share-txt">Share</span></button>';
    },
    go: function (id, title) {
      var url = Share.url(id), full = title + " | Switch Off (independent explainer)";
      var touch = window.matchMedia && window.matchMedia("(pointer:coarse)").matches;
      if (navigator.share && touch) {
        navigator.share({ title: full, url: url }).catch(function () {});
        return;
      }
      copyText(url).then(function () { toast("Link copied" + (state ? "" : " (opens with BBC funding off)")); },
        function () { window.prompt("Copy this link", url); });
    },
    /* Add a share button beside every section heading that has an id, including rows added later */
    decorate: function (root) {
      (root || document).querySelectorAll("main section[id] > .wrap > h2:first-of-type, main section.row[id] .row-head > h2").forEach(function (h) {
        if (h.dataset.shareable) return;
        h.dataset.shareable = "1";
        var sec = h.closest("section[id]");
        var title = h.textContent.trim();
        h.insertAdjacentHTML("afterend", Share.button(sec.id, title));
        var head = document.createElement("div"); head.className = "sec-head";
        h.parentNode.insertBefore(head, h); head.appendChild(h); head.appendChild(head.nextSibling);
      });
    },
    /* Content drawn by script can arrive after the browser tried to jump to #id: jump again, open it, and mark it */
    reveal: function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      var t = document.getElementById(id);
      if (!t) return;
      if (t.tagName === "DETAILS") t.open = true;
      t.scrollIntoView({ block: "start", behavior: "instant" });
      t.classList.add("share-target");
      setTimeout(function () { t.classList.remove("share-target"); }, 2600);
    }
  };
  /* The share button opens a small menu: share or copy the link, or make an image card for Instagram and the like */
  var menu = null, menuFor = null;
  function closeMenu(focusBack) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (menuFor) { menuFor.setAttribute("aria-expanded", "false"); if (focusBack) menuFor.focus(); }
  }
  function openMenu(b) {
    if (!menu) {
      menu = document.createElement("div"); menu.className = "share-menu"; menu.hidden = true;
      menu.setAttribute("role", "menu");
      var touch = window.matchMedia && window.matchMedia("(pointer:coarse)").matches && navigator.share;
      menu.innerHTML = '<button type="button" role="menuitem" data-act="link">' + (touch ? "Share link" : "Copy link") + '</button>' +
        '<button type="button" role="menuitem" data-act="card">Image card <small>for Instagram, stories and posts</small></button>';
      document.body.appendChild(menu);
      menu.addEventListener("click", function (e) {
        var it = e.target.closest("[data-act]"); if (!it) return;
        var b = menuFor, id = b.getAttribute("data-share"), title = b.getAttribute("data-share-title");
        closeMenu(false);
        if (it.getAttribute("data-act") === "link") Share.go(id, title);
        else Share.card(id, title, b);
      });
      menu.addEventListener("keydown", function (e) {
        var items = Array.prototype.slice.call(menu.querySelectorAll("button")), i = items.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
        if (e.key === "Escape" || e.key === "Tab") closeMenu(e.key === "Escape");
      });
    }
    if (menuFor && menuFor !== b) menuFor.setAttribute("aria-expanded", "false");
    menuFor = b; b.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    var r = b.getBoundingClientRect(), w = menu.offsetWidth;
    menu.style.left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8)) + window.scrollX + "px";
    menu.style.top = r.bottom + 6 + window.scrollY + "px";
    menu.querySelector("button").focus();
  }
  /* Image cards are drawn by assets/cards.js, loaded the first time someone asks for one */
  Share.card = function (id, title, from) {
    if (window.Cards) return window.Cards.open(id, title, from);
    var sc = document.createElement("script");
    var me = document.querySelector('script[src$="common.js"]');
    sc.src = me ? me.getAttribute("src").replace(/common\.js$/, "cards.js") : "assets/cards.js";
    sc.onload = function () { window.Cards.open(id, title, from); };
    document.head.appendChild(sc);
  };
  /* "Share this page" at the foot of each page: the whole page, in the current switch state */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-share-page]");
    if (!b) return;
    var h1 = document.querySelector("main h1");
    Share.go("", h1 ? h1.textContent.trim() : document.title);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-share]");
    if (!b) { if (menu && !menu.contains(e.target)) closeMenu(false); return; }
    e.preventDefault(); e.stopPropagation();
    if (menuFor === b && menu && !menu.hidden) closeMenu(false); else openMenu(b);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(true); });
  window.addEventListener("resize", function () { closeMenu(false); });
  document.addEventListener("DOMContentLoaded", function () {
    Share.decorate();
    var main = document.querySelector("main");
    if (main && window.MutationObserver) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return; pending = true;
        requestAnimationFrame(function () { pending = false; Share.decorate(main); });
      }).observe(main, { childList: true, subtree: true });
    }
  });
  window.addEventListener("load", function () { setTimeout(Share.reveal, 60); });

  /* ---------- Share the page's main point: a Share button under each page heading. Its image card
     uses the heading and the line that matches the switch (or the intro). ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var h1 = document.querySelector("main h1");
    var box = h1 && h1.closest(".hero, .page-head");
    if (!box) return;
    if (!box.id) box.id = "top";
    var t = function (el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; };
    var at = box.querySelector(".hero-row, .jump");
    var row = document.createElement("div"); row.className = "page-share";
    row.innerHTML = Share.button(box.id, t(h1));
    if (at) at.parentNode.insertBefore(row, at); else box.querySelector(".wrap").appendChild(row);
    window.CardSpecs = window.CardSpecs || {};
    if (!window.CardSpecs[box.id]) window.CardSpecs[box.id] = function (on) {
      var line = box.querySelector(on ? ".state-line .on-only" : ".state-line .off-only");
      var lede = box.querySelector(".lede, .ph-sub");
      var tag = document.querySelector(".brand .tag");
      return { kicker: t(tag) || document.title, title: t(h1), figure: "",
        body: (t(line) || t(lede)).replace(/BBC's own figure|Independent|Our judgement/g, "").trim(),
        criticism: "", source: "" };
    };
  });

  /* ---------- Wayfinding: the "On this page" links stay in the header once the page's own list
     scrolls away, with the section you are reading marked; a back-to-top button; reading time ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var top = document.querySelector(".topbar");
    var jump = document.querySelector("main nav.jump");
    var bar = null, links = [], targets = [];
    if (top && jump) {
      bar = document.createElement("nav");
      bar.className = "onpage"; bar.setAttribute("aria-label", "On this page (shortcut)");
      var w = document.createElement("div"); w.className = "wrap";
      w.innerHTML = '<span class="op-label">On this page</span>';
      jump.querySelectorAll("a[href^='#']").forEach(function (a) {
        var c = document.createElement("a"); c.href = a.getAttribute("href"); c.textContent = a.textContent;
        w.appendChild(c); links.push(c);
      });
      bar.appendChild(w); top.appendChild(bar);
    }
    function headH() {
      var h = top ? top.getBoundingClientRect().height : 0;
      if (bar) h += 41; /* the bar hangs below the header once you scroll, so leave room for it */
      document.documentElement.style.setProperty("--head-h", Math.round(h + 12) + "px");
    }
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "to-top"; btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z"/></svg><span class="tt-txt">Top</span>';
    btn.addEventListener("click", function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      var h1 = document.querySelector("main h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    });
    document.body.appendChild(btn);

    var ticking = false;
    function update() {
      ticking = false;
      var hb = top ? top.getBoundingClientRect().bottom : 0;
      btn.classList.toggle("show", window.scrollY > window.innerHeight * 2);
      if (!bar) return;
      var show = jump.getBoundingClientRect().bottom < hb;
      bar.classList.toggle("show", show);
      if (!show) return;
      hb += bar.offsetHeight;
      if (!targets.length || targets.some(function (t) { return !t.el || !t.el.isConnected; })) {
        targets = links.map(function (a) { return { a: a, el: document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))) }; });
      }
      var cur = null;
      targets.forEach(function (t) { if (t.el && t.el.offsetParent !== null && t.el.getBoundingClientRect().top <= hb + 40) cur = t; });
      links.forEach(function (a) { if (!cur || a !== cur.a) a.removeAttribute("aria-current"); });
      if (cur && !cur.a.hasAttribute("aria-current")) {
        cur.a.setAttribute("aria-current", "location");
        var wr = bar.firstChild, l = cur.a.offsetLeft, r = l + cur.a.offsetWidth;
        if (l < wr.scrollLeft || r > wr.scrollLeft + wr.clientWidth) wr.scrollLeft = Math.max(0, l - 24);
      }
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", function () { headH(); update(); });
    headH(); update();

    /* Reading time, under the page heading. Browse pages (TV top 10s) opt out with data-readtime="off". */
    window.addEventListener("load", function () {
      var h1 = document.querySelector("main h1"), main = document.querySelector("main");
      if (!h1 || !main || document.body.getAttribute("data-readtime") === "off" || document.querySelector(".read-time")) return;
      var words = (main.innerText || "").split(/\s+/).filter(Boolean).length;
      var mins = Math.max(1, Math.round(words / 230));
      var p = document.createElement("p"); p.className = "read-time";
      p.textContent = "About " + mins + " minute" + (mins === 1 ? "" : "s") + " to read";
      var sub = h1.parentNode.querySelector(".ph-sub");
      (sub || h1).insertAdjacentElement("afterend", p);
    });
  });

  /* ---------- Glossary: the first use of a term on each page gets a dotted underline; a tap explains it.
     Terms live in data/glossary.js, loaded only after the page has drawn. ---------- */
  var Gloss = {
    SKIP: "h1,h2,h3,h4,a,button,label,summary,nav,script,style,svg,.src,.src-list,.note,.badge,.big,.fig,.lbl,.kicker,.eyebrow,.yr,.ch,.tile,.poster,.gl,.tip,dialog,.share-menu,#gloss-list",
    pop: null, open: null,
    load: function () {
      if (/about\.html$/.test(location.pathname) || !document.querySelector("main")) return;
      if (window.GLOSSARY) return Gloss.mark();
      var sc = document.createElement("script"), me = document.querySelector('script[src$="common.js"]');
      sc.src = me ? me.getAttribute("src").replace(/assets\/common\.js$/, "data/glossary.js") : "data/glossary.js";
      sc.onload = Gloss.mark;
      document.head.appendChild(sc);
    },
    mark: function () {
      var main = document.querySelector("main"), done = {};
      var list = window.GLOSSARY || [];
      var alts = [];
      list.forEach(function (g) { g.match.forEach(function (m) { alts.push({ m: m, g: g }); }); });
      alts.sort(function (a, b) { return b.m.length - a.m.length; });
      var re = new RegExp("(^|[^A-Za-z])(" + alts.map(function (a) { return a.m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")(?![A-Za-z])", "g");
      var byText = {}; alts.forEach(function (a) { byText[a.m] = a.g; });
      var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          var el = n.parentElement;
          if (!el || el.closest(Gloss.SKIP) || el.closest("[hidden]")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        var cur = n;
        while (cur) {
          var t = cur.nodeValue, m, hit = null;
          re.lastIndex = 0;
          while ((m = re.exec(t))) {
            var g = byText[m[2]];
            if (!done[g.id]) { hit = { i: m.index + m[1].length, s: m[2], g: g }; break; }
          }
          if (!hit) break;
          done[hit.g.id] = true;
          var word = cur.splitText(hit.i), after = word.splitText(hit.s.length);
          var b = document.createElement("button");
          b.type = "button"; b.className = "gl"; b.textContent = hit.s;
          b.setAttribute("data-gl", hit.g.id); b.setAttribute("aria-expanded", "false");
          b.setAttribute("aria-label", hit.s + ": what does this mean?");
          word.parentNode.replaceChild(b, word);
          cur = after;
        }
      });
    },
    show: function (b) {
      var g = (window.GLOSSARY || []).filter(function (x) { return x.id === b.getAttribute("data-gl"); })[0];
      if (!g) return;
      if (!Gloss.pop) {
        Gloss.pop = document.createElement("div"); Gloss.pop.className = "gl-pop"; Gloss.pop.id = "gl-pop";
        Gloss.pop.setAttribute("role", "status"); document.body.appendChild(Gloss.pop);
      }
      if (Gloss.open) Gloss.open.setAttribute("aria-expanded", "false");
      var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
      Gloss.pop.innerHTML = "<b>" + e(g.term) + "</b> " + e(g.text) + ' <a href="about.html#g-' + g.id + '" data-keep-state>All terms</a>';
      Gloss.pop.hidden = false;
      b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-controls", "gl-pop"); Gloss.open = b;
      var r = b.getBoundingClientRect(), w = Math.min(340, window.innerWidth - 16);
      Gloss.pop.style.width = w + "px";
      Gloss.pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + window.scrollX + "px";
      Gloss.pop.style.top = r.bottom + 8 + window.scrollY + "px";
    },
    hide: function (focusBack) {
      if (!Gloss.pop || Gloss.pop.hidden) return;
      Gloss.pop.hidden = true;
      if (Gloss.open) { Gloss.open.setAttribute("aria-expanded", "false"); if (focusBack) Gloss.open.focus(); }
      Gloss.open = null;
    }
  };
  window.Gloss = Gloss;
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button.gl");
    if (b) { e.preventDefault(); if (Gloss.open === b) Gloss.hide(false); else Gloss.show(b); return; }
    if (Gloss.pop && !Gloss.pop.contains(e.target)) Gloss.hide(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") Gloss.hide(true); });
  window.addEventListener("resize", function () { Gloss.hide(false); });
  window.addEventListener("load", function () { setTimeout(Gloss.load, 400); });

  /* Tables that scroll sideways on phones need to be reachable by keyboard */
  function scrollables() {
    document.querySelectorAll("main table.t").forEach(function (t) {
      var over = t.scrollWidth > t.clientWidth + 1;
      if (over && !t.hasAttribute("tabindex")) {
        t.tabIndex = 0; t.setAttribute("data-scroll-focus", "");
        if (!t.getAttribute("aria-label") && !t.querySelector("caption")) t.setAttribute("aria-label", "Table, scrolls sideways");
      } else if (!over && t.hasAttribute("data-scroll-focus")) { t.removeAttribute("tabindex"); t.removeAttribute("data-scroll-focus"); }
    });
  }
  window.addEventListener("load", scrollables);
  window.addEventListener("resize", scrollables);

  /* ---------- Reading progress, and big numbers that count up when they come into view ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div"); bar.className = "read-progress"; bar.setAttribute("aria-hidden", "true");
    var top = document.querySelector(".topbar");
    if (top) top.appendChild(bar);
    var ticking = false;
    function prog() {
      ticking = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true });
    prog();

    if (!window.IntersectionObserver || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var RE = /^([^\d]*?)(\d{1,3}(?:,\d{3})*|\d+)(\.\d+)?([^\d]*)$/;
    function count(el) {
      var final = el.textContent, m = RE.exec(final.trim());
      if (!m || el.dataset.counted) return;
      el.dataset.counted = "1";
      var whole = +m[2].replace(/,/g, ""), dec = m[3] ? m[3].length - 1 : 0, target = whole + (m[3] ? +m[3] : 0);
      if (target < 2 || /^\d{4}$/.test(m[2]) && !m[1] && !m[4]) return; /* skip years and tiny numbers */
      var t0 = null, dur = 900;
      el.setAttribute("aria-label", final);
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = target * e;
        var s = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-GB");
        el.textContent = k < 1 ? m[1] + s + m[4] : final;
        if (k < 1) requestAnimationFrame(step); else el.removeAttribute("aria-label");
      }
      requestAnimationFrame(step);
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); count(e.target); } });
    }, { threshold: 0.6 });
    function watch() {
      document.querySelectorAll("main .big, main .callout > b, main .nc-s > b, main .mk-stat > b, main .fig, main .stat b").forEach(function (el) {
        if (el.dataset.watched || el.children.length) return;
        el.dataset.watched = "1"; io.observe(el);
      });
    }
    watch();
    setTimeout(watch, 500);
  });
})();
