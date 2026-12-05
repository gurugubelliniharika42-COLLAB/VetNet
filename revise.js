/* VetNet revise (add-on): spaced-repetition flashcards + weak-questions tracker.
   Needs script.js globals: TOPICS, T, F, drawCard, buildDeck, mcqPool, startQuiz, shuffle. Saved only on this device. */
(function () {
  "use strict";
  var KS = "vetnet_srs", KW = "vetnet_weak", DAY = 864e5, NEWMAX = 20;
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var srs = load(KS), weak = load(KW), smart = false;
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cid(c) { return c.t + "::" + c.f; }
  function today() { return new Date().toDateString(); }
  function newLeft() { var m = srs._new; return (m && m[0] === today()) ? Math.max(0, NEWMAX - m[1]) : NEWMAX; }
  function bumpNew() { var m = srs._new; srs._new = (m && m[0] === today()) ? [m[0], m[1] + 1] : [today(), 1]; }

  var css = ".rvBar{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin:.8rem 0}" +
    ".rvBar button{flex:1 1 9rem;max-width:14rem;display:flex;flex-direction:column;align-items:center;gap:.1rem;padding:.55rem .7rem}" +
    ".rvBar small{font-size:.72rem;opacity:.75;font-weight:400}" +
    ".rvAgain{border-color:var(--bad,#b3402f)!important}.rvGot{border-color:var(--good,#3b7a4a)!important;background:var(--good,#3b7a4a)!important;color:#fff!important}" +
    ".rvTabs{display:flex;gap:4px;padding:4px;margin:.6rem 0;background:var(--mint,#e8efe3);border-radius:12px}" +
    ".rvTabs button{flex:1;border:0;background:none;color:inherit;font:600 .95rem/1.2 inherit;padding:.65rem .5rem;border-radius:9px;cursor:pointer}" +
    ".rvTabs button.on{background:var(--card,#fff);box-shadow:0 1px 4px rgba(0,0,0,.18)}" +
    ".rvNum{font-size:1.7rem;font-weight:700;line-height:1}.rvRow{display:flex;gap:1.2rem;margin:.3rem 0 .7rem}" +
    ".rvRow span{display:block;font-size:.78rem;opacity:.75}.rvList{margin:.2rem 0 .7rem;padding-left:1.1rem}.rvList li{margin:.15rem 0}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- spaced repetition ---------- */
  function fmt(d) { return d < 1 ? "10 min" : d === 1 ? "1 day" : d + " days"; }
  function nextIv(r, g) {
    var iv = r ? r[0] : 0;
    if (g === "again") return 0;
    if (g === "good") return iv < 1 ? 1 : iv < 3 ? 3 : Math.round(iv * 2);
    return iv < 1 ? 4 : Math.round(iv * 3);
  }
  function counts(sid) {
    var now = Date.now(), due = 0, fresh = 0;
    TOPICS.forEach(function (t) {
      if (!t.f || (sid && sid !== t.s)) return;
      t.f.forEach(function (c) { var r = srs[t.t + "::" + c[0]]; if (!r) fresh++; else if (r[1] <= now) due++; });
    });
    return { due: due, fresh: Math.min(fresh, newLeft()) };
  }
  function buildSmart() {
    var sid = $("#flSubj").value, now = Date.now(), due = [], fresh = [];
    TOPICS.forEach(function (t) {
      if (!t.f || (sid && sid !== t.s)) return;
      t.f.forEach(function (c) { var o = { f: c[0], b: c[1], t: t.t }, r = srs[cid(o)]; if (!r) fresh.push(o); else if (r[1] <= now) due.push(o); });
    });
    due.sort(function (a, b) { return srs[cid(a)][1] - srs[cid(b)][1]; });
    fresh = shuffle(fresh).slice(0, newLeft());
    F.deck = due.concat(fresh); F.i = 0; F.back = false; smart = true; drawCard();
  }
  function ensureBar() {
    var bar = $("#rvBar"); if (bar) return bar;
    bar = document.createElement("div"); bar.id = "rvBar"; bar.className = "rvBar"; bar.hidden = true;
    bar.innerHTML = '<button class="btn ghost rvAgain" data-g="again">✗ Still learning<small></small></button><button class="btn rvGot" data-g="good">✓ I knew it<small></small></button>';
    $("#flCard").insertAdjacentElement("afterend", bar);
    bar.addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (b) rate(b.dataset.g); });
    return bar;
  }
  function rate(g) {
    var c = F.deck[F.i]; if (!c) return;
    var id = cid(c), r = srs[id], now = Date.now(), iv = nextIv(r, g), n = r ? r[2] : 0;
    if (!r) bumpNew();
    srs[id] = [iv, now + (iv < 1 ? 10 * 60000 : iv * DAY), g === "again" ? 0 : n + 1];
    store(KS, srs);
    if (smart) { F.deck.splice(F.i, 1); if (g === "again") F.deck.push(c); if (F.i >= F.deck.length) F.i = 0; }
    else if (F.deck.length) F.i = (F.i + 1) % F.deck.length;
    F.back = false; drawCard(); refreshHome();
  }
  var od = window.drawCard;
  window.drawCard = function () {
    od();
    var bar = ensureBar(), c = F.deck[F.i], el = $("#flCard");
    if (smart && !F.deck.length) { el.textContent = "All done for now. Come back later for the next cards."; el.classList.remove("back"); $("#flCount").textContent = ""; bar.hidden = true; }
    else {
      bar.hidden = !(c && F.back);
      if (c) { var r = srs[cid(c)], s = bar.querySelectorAll("small"); s[0].textContent = "see again in 10 min"; s[1].textContent = "see again in " + fmt(nextIv(r, "good")); }
      if (smart && c) $("#flCount").textContent = F.deck.length + " left · " + c.t;
    }
    var sb = $("#flSmart"); if (sb) { var k = counts($("#flSubj").value); sb.textContent = "Revise today (" + (k.due + k.fresh) + ")"; sb.classList.toggle("on", smart); var bb = $("#flBrowse"); if (bb) bb.classList.toggle("on", !smart); }
    ["#flPrev", "#flNext", "#flShuffle"].forEach(function (q) { var x = $(q); if (x) x.style.display = smart ? "none" : ""; });
  };
  var ob = window.buildDeck;
  window.buildDeck = function (s) { smart = false; ob(s); };

  function init() {
    var sh = $("#flShuffle"); if (!sh || $("#flSmart")) return;
    var tabs = document.createElement("div"); tabs.className = "rvTabs"; tabs.id = "flMode";
    tabs.innerHTML = '<button type="button" id="flBrowse" class="on">All cards</button><button type="button" id="flSmart">Revise today</button>';
    var row = $("#flSubj").parentNode; row.insertAdjacentElement("beforebegin", tabs);
    $("#flBrowse").addEventListener("click", function () { buildDeck(false); });
    $("#flSmart").addEventListener("click", buildSmart);
    ensureBar();
  }

  /* ---------- weak questions ---------- */
  function weakKeys() { return Object.keys(weak); }
  function track(key, ok) {
    var w = weak[key];
    if (ok) { if (w) { w[1]++; if (w[1] >= 2) delete weak[key]; } else return; }
    else { weak[key] = [(w ? w[0] : 0) + 1, 0]; }
    store(KW, weak); refreshHome();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest(".opt"); if (!o) return;
    setTimeout(function () {
      var ok = o.classList.contains("right"), bad = o.classList.contains("wrong"); if (!ok && !bad) return;
      var key = null;
      try {
        if (o.closest("#qzPlay")) { var a = $("#qzFb a[href^='#reader/']"), h2 = $("#qzPlay h2"); if (a && h2) key = a.getAttribute("href").slice(8) + "|" + h2.textContent; }
        else if (o.closest(".mcq")) { var q = o.closest(".mcq"); key = curId + "|" + T[curId].q[+q.dataset.i][0]; }
      } catch (err) {}
      if (key) track(key, ok);
    }, 0);
  });
  function practiceWeak() {
    var list = mcqPool("").filter(function (p) { return weak[p.t + "|" + p.q]; });
    if (!list.length) return;
    list = shuffle(list).slice(0, 20);
    location.hash = "#quiz";
    setTimeout(function () { startQuiz("", list, list.length); }, 120);
  }

  /* ---------- home cards ---------- */
  function ensureCards() {
    var grid = $(".dash"); if (!grid || $("#rvDue")) return;
    var a = document.createElement("article"); a.className = "card"; a.id = "rvDue";
    var b = document.createElement("article"); b.className = "card"; b.id = "rvWeak";
    grid.insertBefore(b, grid.firstChild); grid.insertBefore(a, grid.firstChild);
    a.addEventListener("click", function (e) {
      if (!e.target.closest("[data-rv]")) return; e.preventDefault();
      location.hash = "#flash";
      setTimeout(function () { var s = $("#flSubj"); if (s) s.value = ""; buildSmart(); }, 150);
    });
    b.addEventListener("click", function (e) { if (e.target.closest("[data-rv]")) { e.preventDefault(); practiceWeak(); } });
  }
  function refreshHome() {
    ensureCards();
    var a = $("#rvDue"), b = $("#rvWeak"); if (!a) return;
    var k = counts("");
    a.innerHTML = "<h2>Revise today</h2>" + '<div class="rvRow"><div><span class="rvNum">' + k.due + "</span><span>due to review</span></div><div><span class=\"rvNum\">" + k.fresh + "</span><span>new cards</span></div></div>" +
      '<a class="btn small" href="#flash" data-rv="1">' + (k.due + k.fresh ? "Start revising" : "All caught up") + "</a>";
    var by = {}, n = 0;
    weakKeys().forEach(function (key) { var t = key.split("|")[0]; if (T[t]) { by[t] = (by[t] || 0) + 1; n++; } });
    var top = Object.keys(by).sort(function (x, y) { return by[y] - by[x]; }).slice(0, 4);
    b.innerHTML = "<h2>Your weak spots</h2>" + (n ?
      '<ul class="rvList">' + top.map(function (t) { return '<li><a href="#reader/' + t + '">' + esc(T[t].t) + '</a> <span class="meta">' + by[t] + " missed</span></li>"; }).join("") + "</ul>" +
      '<a class="btn small" href="#quiz" data-rv="1">Practise ' + Math.min(n, 20) + " weak questions</a>" :
      '<p class="empty">Nothing yet. Questions you get wrong in quizzes and topics will show up here until you answer them right twice.</p>');
  }
  function boot() { init(); refreshHome(); }
  window.addEventListener("hashchange", function () { setTimeout(boot, 60); });
  boot();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
})();