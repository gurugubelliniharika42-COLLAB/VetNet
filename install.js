/* VetNet: "Install app" button next to Comfort (phones + laptops). Uses the browser's own install. */
(function () {
  "use strict";
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  if (standalone) return;
  var deferred = null, btn, sheet;
  var css = "#dlBtn{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:999px;border:1px solid var(--line,#ccc);background:var(--accent,#44693a);color:#fff;cursor:pointer;padding:0;flex:none}" +
    "#dlBtn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}" +
    "@media (min-width:861px){#dlBtn{width:auto;padding:0 16px;gap:8px;height:40px;font:700 14px var(--f-ui,system-ui)}}" +
    "#dlSheet{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.5);display:flex;align-items:flex-end}" +
    "#dlSheet .b{width:100%;background:var(--card,#fff);color:var(--ink,#111);border-radius:22px 22px 0 0;padding:22px 20px calc(24px + env(safe-area-inset-bottom));font-family:var(--f-ui,system-ui)}" +
    "#dlSheet img{width:64px;height:64px;border-radius:16px;border:1px solid var(--line,#ccc);display:block}" +
    "#dlSheet h3{margin:12px 0 4px;font:400 1.5rem/1.2 var(--f-head,Georgia,serif)}" +
    "#dlSheet p,#dlSheet li{color:var(--muted,#556);line-height:1.5;font-size:.95rem}" +
    "#dlSheet ol{padding-left:20px;margin:10px 0 16px}" +
    "#dlSheet button{width:100%;min-height:48px;border:0;border-radius:14px;background:var(--accent,#44693a);color:#fff;font:700 1rem var(--f-ui,system-ui);cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener("appinstalled", function () { if (btn) btn.remove(); close(); });

  function close() { if (sheet) { sheet.remove(); sheet = null; } }
  function guide() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    sheet = document.createElement("div"); sheet.id = "dlSheet";
    sheet.innerHTML = '<div class="b"><img src="icon-192.png" alt=""><h3>Install VetNet</h3><p>Add VetNet to your home screen. It opens like an app, even without internet.</p><ol>' +
      (ios ? "<li>Tap the <b>Share</b> button in Safari.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li>"
           : "<li>Open the browser menu (<b>⋮</b> on phones, the install icon in the address bar on a laptop).</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>.</li>") +
      '</ol><button type="button">Got it</button></div>';
    sheet.addEventListener("click", function (e) { if (e.target === sheet || e.target.tagName === "BUTTON") close(); });
    document.body.appendChild(sheet);
  }
  function click() {
    if (!deferred) return guide();
    deferred.prompt();
    deferred.userChoice.then(function (r) { deferred = null; if (r && r.outcome === "accepted" && btn) btn.remove(); });
  }
  function build() {
    var bar = document.querySelector(".topbar"); if (!bar || document.getElementById("dlBtn")) return;
    btn = document.createElement("button"); btn.id = "dlBtn"; btn.type = "button"; btn.setAttribute("aria-label", "Install VetNet app"); btn.title = "Install app";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14"/></svg><span class="dlTxt"></span>';
    if (window.matchMedia("(min-width:861px)").matches) btn.querySelector(".dlTxt").textContent = "Install app";
    btn.addEventListener("click", click);
    var cm = document.getElementById("cmBtn"); bar.insertBefore(btn, cm || document.getElementById("gsBtn") || null);
  }
  if (document.readyState === "complete") setTimeout(build, 300); else window.addEventListener("load", function () { setTimeout(build, 300); });
})();