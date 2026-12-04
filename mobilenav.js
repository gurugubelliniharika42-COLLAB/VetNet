/* VetNet mobile navigation: bottom tab bar (phones only, laptop unchanged) */
(function () {
  "use strict";
  var css = "@media (max-width:860px){" +
    "#menuBtn,#nav{display:none!important}" +
    ".topbar{flex-wrap:nowrap!important;gap:8px!important}" +
    ".topbar .brand{margin-right:auto!important}" +
    "#cmBtn{padding:0!important;width:42px;height:42px;justify-content:center;font-size:0!important;gap:0}" +
    "#cmBtn span{font-size:19px}" +
    "#themeBtn{display:block!important;min-width:42px;height:42px;padding:0!important;font-size:20px;text-align:center}" +
    "#pwaInstall{display:none!important}" +
    "body{padding-bottom:calc(68px + env(safe-area-inset-bottom))}" +
    ".brk{bottom:calc(80px + env(safe-area-inset-bottom))!important}" +
    ".pwaToast{bottom:calc(84px + env(safe-area-inset-bottom))!important}" +
    "#mnBar{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;background:var(--card,#fff);border-top:1px solid var(--line,#ccc);padding:6px 6px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -6px 18px -10px rgba(0,0,0,.35)}" +
    "#mnBar button{flex:1;background:none;border:0;color:var(--muted,#667);font:600 11px/1.1 var(--f-ui,system-ui);display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;border-radius:12px;cursor:pointer;min-height:48px}" +
    "#mnBar svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}" +
    "#mnBar button.on{color:var(--accent,#2f6b3c);background:rgba(47,107,60,.12)}" +
    "#mnPop{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:901;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,#ccc);border-radius:18px;padding:8px;box-shadow:0 18px 40px -12px rgba(0,0,0,.5)}" +
    "#mnPop a{display:block;padding:14px 16px;border-radius:12px;color:inherit;text-decoration:none;font-weight:600}" +
    "#mnPop a:active,#mnPop a.on{background:rgba(47,107,60,.14)}" +
    "#mnMore{position:fixed;inset:0;z-index:902;background:var(--bg,#f4f4ee);color:var(--ink,#111);overflow:auto;padding:16px 16px calc(24px + env(safe-area-inset-bottom))}" +
    "#mnMore h3{margin:18px 4px 8px;font:700 12px/1 var(--f-ui,system-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#667)}" +
    "#mnMore .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}" +
    "#mnMore a{padding:14px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#ccc);color:inherit;text-decoration:none;font-weight:600}" +
    "#mnMore .x{position:sticky;top:0;float:right;width:42px;height:42px;border-radius:50%;border:1px solid var(--line,#ccc);background:var(--card,#fff);color:inherit;font-size:18px}" +
    "#mnMore h2{margin:6px 4px 0;font:400 1.6rem/1.2 var(--f-head,Georgia,serif)}" +
    "}@media (min-width:861px){#mnBar,#mnPop,#mnMore{display:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    subj: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/></svg>',
    prac: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
    rev: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>'
  };
  var TABS = [["home", "Home", "#home"], ["subj", "Subjects", "#subjects"], ["prac", "Practise", null], ["rev", "Revise", "#flash"], ["more", "More", null]];
  var PRAC = ["#quiz", "#mock", "#exam"];
  var GROUPS = [["Study", ["#subjects", "#notebook", "#diagrams", "#glossary", "#refs"]], ["Practise", ["#quiz", "#mock", "#exam", "#flash"]], ["You", ["#planner", "#space", "#intern", "#feedback"]]];
  var bar, pop, more;

  function label(h) { var a = document.querySelector('#nav a[href="' + h + '"]'); return a ? a.textContent.trim() : h.slice(1); }
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function closeMore() { if (more) { more.remove(); more = null; } document.documentElement.style.overflow = ""; }
  function active() {
    var h = location.hash.split("?")[0].split("/")[0] || "#home", k = "";
    if (h === "#home" || h === "") k = "home"; else if (h === "#subjects" || h.indexOf("#subject") === 0 || h.indexOf("#topic") === 0) k = "subj";
    else if (PRAC.indexOf(h) > -1) k = "prac"; else if (h === "#flash") k = "rev"; else k = "more";
    [].forEach.call(bar.children, function (b) { b.classList.toggle("on", b.getAttribute("data-k") === k); });
  }
  function openPop() {
    if (pop) return closePop(); closeMore();
    pop = document.createElement("div"); pop.id = "mnPop";
    pop.innerHTML = PRAC.map(function (h) { return '<a href="' + h + '">' + label(h) + "</a>"; }).join("");
    pop.addEventListener("click", function (e) { if (e.target.closest("a")) closePop(); });
    document.body.appendChild(pop);
  }
  function openMore() {
    closePop(); if (more) return closeMore();
    more = document.createElement("div"); more.id = "mnMore";
    var h = '<button class="x" type="button" aria-label="Close">✕</button><h2>Menu</h2>';
    GROUPS.forEach(function (g) { h += "<h3>" + g[0] + '</h3><div class="g">' + g[1].map(function (x) { return '<a href="' + x + '">' + label(x) + "</a>"; }).join("") + "</div>"; });
    var used = [].concat.apply([], GROUPS.map(function (g) { return g[1]; })).concat(["#home"]);
    var rest = [].filter.call(document.querySelectorAll("#nav a"), function (a) { return used.indexOf(a.getAttribute("href")) < 0; });
    if (rest.length) h += "<h3>Other</h3><div class=\"g\">" + rest.map(function (a) { return '<a href="' + a.getAttribute("href") + '">' + a.textContent.trim() + "</a>"; }).join("") + "</div>";
    more.innerHTML = h;
    more.addEventListener("click", function (e) { if (e.target.closest(".x") || e.target.closest("a")) closeMore(); });
    document.body.appendChild(more); document.documentElement.style.overflow = "hidden";
  }

  /* quick light/dark toggle on the top-bar ◐ button (works with the Comfort settings) */
  function wireTheme() {
    var b = document.getElementById("themeBtn"); if (!b) return;
    b.setAttribute("aria-label", "Switch dark / light"); b.title = "Dark / light";
    b.addEventListener("click", function (e) {
      e.stopImmediatePropagation();
      var C = window.VetNetComfort, root = document.documentElement; if (!C) return;
      var st = C.state(), dark = root.getAttribute("data-ct") === "dark";
      st.theme = dark ? "comfort" : "dark";
      try { localStorage.setItem("vetnet_comfort_v1", JSON.stringify(st)); } catch (x) {}
      root.classList.add("cm-fade"); setTimeout(function () { root.classList.remove("cm-fade"); }, 600);
      root.setAttribute("data-ct", st.theme);
      var m = document.querySelector("meta[name=theme-color]"); if (m) m.content = dark ? "#dde2d2" : "#14181a";
    }, true);
  }
  function build() {
    wireTheme();
    bar = document.createElement("nav"); bar.id = "mnBar"; bar.setAttribute("aria-label", "Main");
    TABS.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-k", t[0]); b.innerHTML = I[t[0]] + "<span>" + t[1] + "</span>";
      b.addEventListener("click", function () {
        if (t[0] === "prac") return openPop(); if (t[0] === "more") return openMore();
        closePop(); closeMore();
        if (location.hash === t[2]) window.scrollTo({ top: 0, behavior: "smooth" }); else location.hash = t[2];
      });
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
    window.addEventListener("hashchange", function () { closePop(); closeMore(); active(); });
    document.addEventListener("click", function (e) { if (pop && !e.target.closest("#mnPop,#mnBar")) closePop(); });
    active();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();