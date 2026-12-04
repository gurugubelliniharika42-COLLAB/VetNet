/* VetNet: tidy top bar on laptops (grouped dropdowns, one row) + no duplicate buttons on Home */
(function () {
  "use strict";
  var css =
    /* Home: keep only the two main buttons, everything else lives in the menu */
    ".hero .cta a{display:none!important}" +
    ".hero .cta a.btn:not(.ghost),.hero .cta a[href='#quiz']{display:inline-flex!important}" +
    "#dnav{display:none}" +
    "@media (min-width:861px){" +
    "#nav,#menuBtn,#themeBtn{display:none!important}" +
    ".topbar{flex-wrap:nowrap!important;align-items:center;gap:10px!important}" +
    ".topbar .brand{order:0;margin-right:8px}" +
    "#dnav{order:1;display:flex!important;gap:4px;align-items:center}" +
    "#gsBtn{order:2;margin-left:auto!important}#dlBtn{order:3}#cmBtn{order:4}" +
    "#dnav>a,#dnav .dg>button{background:none;border:0;color:#e6f2ea;font:600 .95rem var(--f-ui,system-ui);padding:9px 13px;border-radius:10px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}" +
    "#dnav>a:hover,#dnav .dg>button:hover,#dnav .dg.open>button{background:rgba(255,255,255,.16);color:#fff}" +
    "#dnav>a.on,#dnav .dg.on>button{background:rgba(255,255,255,.22);color:#fff}" +
    "#dnav .dg{position:relative}" +
    "#dnav .dg>button:after{content:'';width:6px;height:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg);opacity:.8}" +
    "#dnav .dm{position:absolute;left:0;top:calc(100% + 8px);min-width:210px;background:var(--card,#fff);color:var(--ink,#111);border:1px solid var(--line,#ccc);border-radius:14px;padding:6px;box-shadow:0 18px 40px -12px rgba(0,0,0,.55);display:none;z-index:950}" +
    "#dnav .dg.open .dm{display:block}" +
    "#dnav .dm a{display:block;padding:10px 14px;border-radius:9px;color:inherit;text-decoration:none;font-weight:600;font-size:.93rem}" +
    "#dnav .dm a:hover,#dnav .dm a.on{background:rgba(68,105,58,.16)}" +
    "}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var SINGLE = ["#home", "#subjects"];
  var GROUPS = [
    ["Study", ["#notebook", "#diagrams", "#glossary", "#refs"]],
    ["Practise", ["#quiz", "#mock", "#exam", "#flash"]],
    ["You", ["#planner", "#space", "#intern", "#feedback"]]
  ];
  var nav;
  function label(h) { var a = document.querySelector('#nav a[href="' + h + '"]'); return a ? a.textContent.trim() : null; }
  function closeAll() { [].forEach.call(document.querySelectorAll("#dnav .dg.open"), function (g) { g.classList.remove("open"); }); }
  function mark() {
    var h = (location.hash.split("?")[0].split("/")[0]) || "#home";
    if (h === "#subject" || h === "#reader" || h === "#topic") h = "#subjects";
    [].forEach.call(nav.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === h); });
    [].forEach.call(nav.querySelectorAll(".dg"), function (g) { g.classList.toggle("on", !!g.querySelector("a.on")); });
  }
  function build() {
    var bar = document.querySelector(".topbar"), orig = document.getElementById("nav"); if (!bar || !orig || document.getElementById("dnav")) return;
    nav = document.createElement("nav"); nav.id = "dnav"; nav.setAttribute("aria-label", "Main menu");
    var used = SINGLE.slice();
    SINGLE.forEach(function (h) { var t = label(h); if (t) nav.insertAdjacentHTML("beforeend", '<a href="' + h + '">' + t + "</a>"); });
    GROUPS.forEach(function (g) {
      var items = g[1].filter(function (h) { return label(h); }); used = used.concat(g[1]);
      if (g[0] === "You") {
        var extra = [].map.call(orig.querySelectorAll("a"), function (a) { return a.getAttribute("href"); }).filter(function (h) { return used.indexOf(h) < 0; });
        items = items.concat(extra);
      }
      if (!items.length) return;
      var d = document.createElement("div"); d.className = "dg";
      d.innerHTML = '<button type="button" aria-haspopup="true" aria-expanded="false">' + g[0] + '</button><div class="dm">' + items.map(function (h) { return '<a href="' + h + '">' + label(h) + "</a>"; }).join("") + "</div>";
      nav.appendChild(d);
    });
    nav.addEventListener("click", function (e) {
      var b = e.target.closest(".dg>button");
      if (b) { var g = b.parentNode, was = g.classList.contains("open"); closeAll(); if (!was) g.classList.add("open"); b.setAttribute("aria-expanded", String(!was)); return; }
      if (e.target.closest("a")) closeAll();
    });
    document.addEventListener("click", function (e) { if (!e.target.closest("#dnav")) closeAll(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
    window.addEventListener("hashchange", function () { closeAll(); mark(); });
    bar.insertBefore(nav, orig); mark();
  }
  /* wait until other scripts have added their menu links (Mock Test, Diagrams, Feedback) */
  function go() { setTimeout(build, 600); }
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
})();