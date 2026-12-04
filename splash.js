/* VetNet: animated opening screen (logo + tagline). Shows once each time the app / site is opened. */
(function () {
  "use strict";
  try { if (sessionStorage.getItem("vn_splash")) return; sessionStorage.setItem("vn_splash", "1"); } catch (e) {}
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var css =
    "#vnSplash{position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(14px,3vh,26px);transition:opacity .55s ease,transform .55s ease;font-family:'DM Sans','Segoe UI',system-ui,sans-serif}" +
    "#vnSplash.out{opacity:0;transform:scale(1.03);pointer-events:none}" +
    "#vnSplash .stage{flex:none;position:relative;height:auto;width:min(74vw,46vh,380px);aspect-ratio:1}" +
    "#vnSplash svg{position:absolute;inset:-5%;width:110%;height:110%;transform:rotate(-90deg)}" +
    "#vnSplash svg circle{fill:none;stroke:#6abf1a;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}" +
    "#vnSplash svg circle.b{stroke:#0b5d1e;stroke-width:.9;opacity:.35}" +
    "#vnSplash img{position:relative;width:100%;height:100%;object-fit:contain;display:block;opacity:0;transform:scale(.8);filter:blur(8px)}" +
    "#vnSplash .t{margin:0;color:#1f4d3a;font-weight:600;letter-spacing:.14em;text-transform:uppercase;font-size:clamp(11px,3vw,14px);opacity:0;transform:translateY(10px);text-align:center;padding:0 20px}" +
    "#vnSplash .bar{width:min(46vw,180px);height:3px;border-radius:3px;background:#e3eddc;overflow:hidden;opacity:0}" +
    "#vnSplash .bar i{display:block;height:100%;width:40%;border-radius:3px;background:linear-gradient(90deg,#0b5d1e,#6abf1a)}" +
    "#vnSplash.go svg circle{animation:vnDraw 1.25s cubic-bezier(.65,0,.25,1) .05s forwards}" +
    "#vnSplash.go svg circle.b{animation-delay:.2s}" +
    "#vnSplash.go img{animation:vnLogo 1s cubic-bezier(.2,.8,.2,1) .35s forwards}" +
    "#vnSplash.go .t{animation:vnUp .7s ease .95s forwards}" +
    "#vnSplash.go .bar{animation:vnFade .4s ease 1.2s forwards}" +
    "#vnSplash.go .bar i{animation:vnBar 1.1s ease-in-out 1.2s infinite alternate}" +
    "@keyframes vnDraw{to{stroke-dashoffset:0}}" +
    "@keyframes vnLogo{60%{filter:blur(0)}to{opacity:1;transform:scale(1);filter:blur(0)}}" +
    "@keyframes vnUp{to{opacity:1;transform:none}}" +
    "@keyframes vnFade{to{opacity:1}}" +
    "@keyframes vnBar{from{transform:translateX(0)}to{transform:translateX(150%)}}" +
    "@media (prefers-reduced-motion:reduce){#vnSplash *{animation:none!important}#vnSplash img,#vnSplash .t,#vnSplash .bar{opacity:1!important;transform:none!important;filter:none!important}#vnSplash svg{display:none}}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var el = document.createElement("div"); el.id = "vnSplash"; el.setAttribute("role", "presentation");
  el.innerHTML = '<div class="stage"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="b" cx="50" cy="50" r="49" pathLength="1"/><circle cx="50" cy="50" r="49" pathLength="1"/></svg><img src="logo.png" alt="VetNet" decoding="async"></div>' +
    '<p class="t">Veterinary Science, Made Easier</p><div class="bar"><i></i></div>';
  (document.body || document.documentElement).appendChild(el);
  document.documentElement.style.overflow = "hidden";

  var done = false;
  function close() {
    if (done) return; done = true;
    el.classList.add("out");
    setTimeout(function () { el.remove(); document.documentElement.style.overflow = ""; }, 600);
  }
  function start() { el.classList.add("go"); setTimeout(close, reduce ? 900 : 3000); }
  var img = el.querySelector("img"), began = false;
  function begin() { if (began) return; began = true; start(); }
  if (img.complete && img.naturalWidth) begin();
  else { img.addEventListener("load", begin); img.addEventListener("error", begin); setTimeout(begin, 1500); }
  el.addEventListener("click", close);
  setTimeout(close, 6000);
})();