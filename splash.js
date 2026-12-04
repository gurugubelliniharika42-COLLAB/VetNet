/* VetNet: animated opening screen. The logo builds itself piece by piece, then the tagline settles in. */
(function () {
  "use strict";
  try { if (sessionStorage.getItem("vn_splash")) return; sessionStorage.setItem("vn_splash", "1"); } catch (e) {}
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cone = !!(window.CSS && CSS.registerProperty);
  if (cone) { try { CSS.registerProperty({ name: "--vnA", syntax: "<angle>", inherits: false, initialValue: "0deg" }); } catch (e) { cone = false; } }

  var DISC = "radial-gradient(circle closest-side,#000 89%,transparent 89.4%)";
  var RING = "radial-gradient(circle closest-side,transparent 89%,#000 89.4%)";
  var css =
    "#vnSplash{position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(16px,3.2vh,28px);transition:opacity .6s ease;font-family:'DM Sans','Segoe UI',system-ui,sans-serif}" +
    "#vnSplash.out{opacity:0;pointer-events:none}" +
    "#vnSplash .stage{flex:none;position:relative;width:min(78vw,48vh,400px);aspect-ratio:1;border-radius:50%}" +
    "#vnSplash .stage>*{position:absolute;inset:0}" +
    "#vnSplash img{display:block;width:100%;height:100%;object-fit:contain}" +
    "#vnSplash .rimw{opacity:0}" +
    "#vnSplash .rim{-webkit-mask-image:" + RING + ";mask-image:" + RING + "}" +
    "#vnSplash .core{-webkit-mask-image:" + DISC + ";mask-image:" + DISC + "}" +
    "#vnSplash .core>div{position:absolute;inset:0;opacity:0}" +
    "#vnSplash .a{clip-path:inset(0 0 49.5% 0);transform:scale(.86);transform-origin:50% 40%}" +
    "#vnSplash .b{clip-path:inset(50.5% 50% 37.5% 50%)}" +
    "#vnSplash .c{clip-path:inset(62.5% 100% 19.7% 0)}" +
    "#vnSplash .d{clip-path:inset(80.3% 50% 0 50%)}" +
    "#vnSplash .shine{pointer-events:none;border-radius:50%;opacity:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.85) 50%,transparent 62%) -120% 0/260% 100% no-repeat;-webkit-mask-image:radial-gradient(circle closest-side,#000 98%,transparent 99%);mask-image:radial-gradient(circle closest-side,#000 98%,transparent 99%)}" +
    "#vnSplash .t{margin:0;color:#1f4d3a;font-weight:600;letter-spacing:.16em;text-transform:uppercase;font-size:clamp(11px,3vw,14px);opacity:0;transform:translateY(8px);text-align:center;padding:0 20px}" +
    /* the sequence */
    "#vnSplash.go .rimw{animation:vnFade .5s ease .1s forwards" + (cone ? ",vnSweep 1.25s cubic-bezier(.55,0,.2,1) .1s both" : "") + "}" +
    (cone ? "#vnSplash .rimw{-webkit-mask-image:conic-gradient(#000 var(--vnA),transparent calc(var(--vnA) + 1deg));mask-image:conic-gradient(#000 var(--vnA),transparent calc(var(--vnA) + 1deg))}" : "") +
    "#vnSplash.go .a{animation:vnPop .8s cubic-bezier(.2,.8,.2,1) .55s forwards}" +
    "#vnSplash.go .b{animation:vnBook .75s cubic-bezier(.3,.7,.2,1) .95s forwards}" +
    "#vnSplash.go .c{animation:vnWord .85s cubic-bezier(.4,.1,.2,1) 1.2s forwards}" +
    "#vnSplash.go .d{animation:vnTag .8s cubic-bezier(.3,.7,.2,1) 1.75s forwards}" +
    "#vnSplash.go .shine{animation:vnShine 1.1s ease-in-out 2.45s forwards}" +
    "#vnSplash.go .t{animation:vnUp .7s ease 2.1s forwards}" +
    "@property --vnA{syntax:'<angle>';inherits:false;initial-value:0deg}" +
    "@keyframes vnSweep{from{--vnA:0deg}to{--vnA:361deg}}" +
    "@keyframes vnFade{to{opacity:1}}" +
    "@keyframes vnPop{to{opacity:1;transform:none}}" +
    "@keyframes vnBook{0%{opacity:1;clip-path:inset(50.5% 50% 37.5% 50%)}100%{opacity:1;clip-path:inset(50.5% 0 37.5% 0)}}" +
    "@keyframes vnWord{0%{opacity:1;clip-path:inset(62.5% 100% 19.7% 0)}100%{opacity:1;clip-path:inset(62.5% 0 19.7% 0)}}" +
    "@keyframes vnTag{0%{opacity:1;clip-path:inset(80.3% 50% 0 50%)}100%{opacity:1;clip-path:inset(80.3% 0 0 0)}}" +
    "@keyframes vnShine{0%{opacity:1;background-position:-120% 0}100%{opacity:1;background-position:220% 0}}" +
    "@keyframes vnUp{to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){#vnSplash *{animation:none!important}#vnSplash .rimw,#vnSplash .core>div,#vnSplash .t{opacity:1!important;transform:none!important}#vnSplash .a,#vnSplash .b,#vnSplash .c,#vnSplash .d{clip-path:none!important}#vnSplash .rimw{-webkit-mask-image:none!important;mask-image:none!important}}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var IMG = '<img src="logo.png" alt="" decoding="async">';
  var el = document.createElement("div"); el.id = "vnSplash"; el.setAttribute("role", "img"); el.setAttribute("aria-label", "VetNet");
  el.innerHTML = '<div class="stage"><div class="rimw"><div class="rim">' + IMG + '</div></div>' +
    '<div class="core"><div class="a">' + IMG + '</div><div class="b">' + IMG + '</div><div class="c">' + IMG + '</div><div class="d">' + IMG + '</div></div>' +
    '<div class="shine"></div></div><p class="t">Veterinary Science, Made Easier</p>';
  (document.body || document.documentElement).appendChild(el);
  document.documentElement.style.overflow = "hidden";

  var done = false;
  function close() {
    if (done) return; done = true;
    el.classList.add("out");
    setTimeout(function () { el.remove(); document.documentElement.style.overflow = ""; }, 650);
  }
  var began = false;
  function begin() { if (began) return; began = true; el.classList.add("go"); setTimeout(close, reduce ? 1000 : 4500); }
  var first = el.querySelector("img");
  if (first.complete && first.naturalWidth) begin();
  else { first.addEventListener("load", begin); first.addEventListener("error", begin); setTimeout(begin, 1500); }
  el.addEventListener("click", close);
  setTimeout(close, 7000);
})();