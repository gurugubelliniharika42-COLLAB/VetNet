/* VetNet MCQ fixes (add-on). Loads after script.js. Two jobs:
   1) Question stems that are an unfinished sentence ("The patella is a") get a blank "____" so they read as a fill-in.
   2) FIXES: corrections to single questions. Add more lines here as you find mistakes. */
(function () {
  "use strict";
  // topic id # question number (1 = first MCQ in the topic) -> { q: new question, k: new correct option text, e: new explanation }
  var FIXES = {
    "anat27#2": { q: "Most fetal blood bypasses the lungs through the", k: "Ductus arteriosus", e: "The ductus arteriosus shunts blood from the pulmonary trunk to the aorta, away from the unexpanded lungs." }
  };
  function run() {
    if (typeof TOPICS === "undefined") return;
    var fixed = 0, blanks = 0, byId = {};
    TOPICS.forEach(function (t) { byId[t.id] = t; });
    Object.keys(FIXES).forEach(function (key) {
      var p = key.split("#"), t = byId[p[0]], m = t && t.q && t.q[+p[1] - 1], f = FIXES[key];
      if (!m) return;
      if (f.q) m[0] = f.q;
      if (f.k) { var i = m[1].indexOf(f.k); if (i < 0) { m[1][m[2]] = f.k; } else { m[2] = i; } }
      if (f.e) m[3] = f.e;
      fixed++;
    });
    TOPICS.forEach(function (t) {
      (t.q || []).forEach(function (m) {
        var s = String(m[0] || "").replace(/\s+$/, "");
        if (s && !/[?.:!…_]$/.test(s) && !/\.\.\.$/.test(s)) { m[0] = s + " ____"; blanks++; }
      });
    });
    window.VETNET_MCQ_FIX = { fixed: fixed, blanks: blanks };
  }
  run();
})();