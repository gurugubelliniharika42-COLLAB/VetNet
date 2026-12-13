/* VetNet: short "what's new" notice. No reload, no button to update: the site already loads the newest files by itself.
   HOW TO USE: every time you push something new, add ONE line at the TOP of UPDATES (new id, short text). Nothing else to change.
   People who already use VetNet see the notice once. First-time visitors do not. */
(function () {
  "use strict";
  var UPDATES = [
    { id: 2, text: "Flashcards in all 18 subjects now have a short explanation." },
    { id: 1, text: "Flashcards now explain each answer. Weak and duplicate cards removed." }
    /* next time, add above:  { id: 2, text: "Your short message here." }, */
  ];
  var KEY = "vetnet_seen_update";
  var latest = UPDATES[0];
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return "x"; } }
  function set(v) { try { localStorage.setItem(KEY, String(v)); } catch (e) {} }
  function returning() {
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf("vetnet_") === 0 && k !== KEY) return true; } } catch (e) {}
    return false;
  }
  var css = "#vnNew{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9600;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:#17261c;color:#fff;border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 40px -10px rgba(0,0,0,.55);font-family:var(--f-ui,system-ui);animation:vnNewIn .35s ease}" +
    "#vnNew .t{flex:1;font-size:.9rem;line-height:1.4}#vnNew b{display:block;font-size:.95rem}" +
    "#vnNew button{min-height:38px;padding:0 16px;border-radius:12px;border:0;background:#7cc58a;color:#0c1a10;font:700 .88rem var(--f-ui,system-ui);cursor:pointer}" +
    "@keyframes vnNewIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@media (min-width:861px){#vnNew{left:auto;right:20px;bottom:20px;width:380px}}@media (prefers-reduced-motion:reduce){#vnNew{animation:none}}";
  function show() {
    if (document.querySelector(".heyOv.on")) return setTimeout(show, 3000);
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("div"); box.id = "vnNew"; box.setAttribute("role", "status");
    box.innerHTML = '<div class="t"><b>VetNet is updated</b><span></span></div><button type="button">OK</button>';
    box.querySelector("span").textContent = latest.text;
    function done() { set(latest.id); box.remove(); }
    box.querySelector("button").addEventListener("click", done);
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) done(); }, 10000);
  }
  function run() {
    if (!latest) return;
    var seen = get();
    if (seen === null) { if (!returning()) { set(latest.id); return; } }
    else if (+seen >= latest.id) return;
    setTimeout(show, 2500);
  }
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
  /* keep files fresh in the background when the app is reopened (no popup) */
  if ("serviceWorker" in navigator) document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {});
  });
})();