/* VetNet Diagrams: skeleton views plus a diagram for every subject. Add-on file, does not change script.js. */
(function () {
  "use strict";
/* ---- tiny drawing helpers: every bone is a list of primitives ---- */
function P(d, tr) { return { t: "p", d: d, tr: tr }; }                 /* closed filled shape */
function L(d, w) { return { t: "l", d: d, w: w || 5 }; }               /* thick rounded line */
function C(x, y, r) { return { t: "c", x: x, y: y, r: r }; }           /* circle */
function E(x, y, rx, ry, rot) { return { t: "e", x: x, y: y, rx: rx, ry: ry, rot: rot || 0 }; }
function poly(pts) { return "M" + pts.map(function (p) { return p[0] + "," + p[1]; }).join("L") + "Z"; }
function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); return "M" + (x + r) + "," + y + "h" + (w - 2 * r) + "a" + r + "," + r + " 0 0 1 " + r + "," + r + "v" + (h - 2 * r) + "a" + r + "," + r + " 0 0 1 -" + r + "," + r + "h-" + (w - 2 * r) + "a" + r + "," + r + " 0 0 1 -" + r + ",-" + r + "v-" + (h - 2 * r) + "a" + r + "," + r + " 0 0 1 " + r + ",-" + r + "z"; }
/* a long bone: slim shaft with a waist, optional end knobs */
function shaft(x1, y1, x2, y2, w1, w2, wm) {
  var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len, ny = dx / len, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  function q(x, y, w, s) { return [x + nx * w / 2 * s, y + ny * w / 2 * s]; }
  return poly([q(x1, y1, w1, 1), q(mx, my, wm, 1), q(x2, y2, w2, 1), q(x2, y2, w2, -1), q(mx, my, wm, -1), q(x1, y1, w1, -1)]);
}
function bez(p0, p1, p2, t) { var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t; return [a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1]]; }
function bezAng(p0, p1, p2, t) { var dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]); return Math.atan2(dy, dx) * 180 / Math.PI; }

  var NS = "http://www.w3.org/2000/svg";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function f1(n) { return Math.round(n * 10) / 10; }

  /* ================= WHOLE DOG (lateral view, facing left) ================= */
  function whole() {
    var i, x, y, h, B = [];
    var ribs = [], sternum, thor = [], lumb = [], tail = [], cerv = [];
    /* ribs: 13 pairs, 9 sternal, 4 asternal */
    for (i = 0; i < 13; i++) {
      var x0 = 290 + i * 17.5, y0 = 156 + i * 0.7, x1 = i < 9 ? 300 + i * 11 : 392 + (i - 9) * 26, y1 = i < 9 ? 280 : 262 - (i - 9) * 6;
      ribs.push(L("M" + f1(x0) + "," + f1(y0) + "Q" + f1(x0 - 22) + ",236 " + f1(x1) + "," + f1(y1), 4));
    }
    sternum = [L("M296,284L408,286", 8)];
    for (i = 0; i < 8; i++) sternum.push(C(300 + i * 14.5, 285 + i * 0.2, 5));
    for (i = 0; i < 13; i++) {
      x = 282 + i * 17.5; y = 138 + i * 0.8; h = i < 2 ? 34 : (i < 11 ? 40 - Math.abs(i - 5) * 2 : 18);
      var lean = i < 10 ? 7 : 0;
      thor.push(C(x, y + 10, 7.5));
      thor.push(P(poly([[x - 3, y + 6], [x + lean - 2, y - h], [x + lean + 3, y - h], [x + 4, y + 6]])));
    }
    for (i = 0; i < 7; i++) {
      x = 508 + i * 14; y = 150 - i * 0.8;
      lumb.push(P(rr(x - 8, y - 4, 16, 17, 4)));
      lumb.push(P(poly([[x - 3, y - 2], [x + 1, y - 20], [x + 6, y - 20], [x + 5, y - 2]])));
      lumb.push(L("M" + x + "," + (y + 6) + "L" + (x + 2) + "," + (y + 30), 4));   /* transverse process */
    }
    for (i = 0; i < 21; i++) { var tp = bez([664, 154], [748, 148], [812, 238], i / 20); tail.push(C(tp[0], tp[1], Math.max(2.2, 6.4 - i * 0.2))); }
    for (i = 0; i < 7; i++) { var cp = bez([232, 186], [246, 148], [276, 140], i / 6); cerv.push(C(cp[0], cp[1], 9 - (i === 0 ? 0 : 0.3 * i) + (i === 0 ? 1 : 0))); if (i > 0 && i < 6) cerv.push(P(poly([[cp[0] - 2, cp[1] - 3], [cp[0] + 1, cp[1] - 17], [cp[0] + 5, cp[1] - 17], [cp[0] + 5, cp[1] - 3]]))); }
    var CAR = [E(326, 436, 15, 9), E(346, 428, 9, 11), C(342, 446, 7), C(314, 450, 7)];
    var MC = [], PH = [], k;
    for (k = 0; k < 4; k++) { MC.push(L("M" + (312 + k * 9) + ",452L" + (310 + k * 10) + ",494", 5.5)); PH.push(L("M" + (310 + k * 10) + ",497L" + (308 + k * 10) + ",518", 5)); }
    var MT = [], HP = [];
    for (k = 0; k < 4; k++) { MT.push(L("M" + (634 + k * 8) + ",446L" + (630 + k * 9) + ",492", 5.5)); HP.push(L("M" + (630 + k * 9) + ",495L" + (627 + k * 9) + ",518", 5)); }

    B = [
      { id: "rib", name: "Ribs", prims: ribs, a: [450, 214], l: [490, 450, "m"], f: "13 pairs. The first 9 are sternal (true) ribs. The next 4 are asternal: they join the costal arch or float free. The last pair is floating." },
      { id: "sternum", name: "Sternum", prims: sternum, a: [330, 285], l: [400, 500, "m"], f: "8 sternebrae in a row. The first is the manubrium, the last carries the xiphoid cartilage." },
      { id: "thoracic", name: "Thoracic vertebrae", prims: thor, a: [380, 112], l: [380, 58, "m"], f: "13 in the dog (T1 to T13). Spinous processes are tall and lean back, until T11, the anticlinal vertebra, which stands straight." },
      { id: "lumbar", name: "Lumbar vertebrae", prims: lumb, a: [550, 142], l: [548, 58, "m"], f: "7 lumbar vertebrae with long transverse processes that point forward and down. Common site for disc disease." },
      { id: "sacrum", name: "Sacrum", prims: [P(poly([[598, 132], [664, 150], [664, 166], [604, 160]]))], a: [632, 150], l: [660, 82, "m"], f: "3 fused sacral vertebrae. The first two articulate with the wing of the ilium." },
      { id: "tail", name: "Caudal (tail) vertebrae", prims: tail, a: bez([664, 154], [748, 148], [812, 238], 0.7), l: [888, 262, "e"], f: "20 to 23 caudal vertebrae, decreasing in size to the tip." },
      { id: "cervical", name: "Cervical vertebrae", prims: cerv, a: [250, 158], l: [200, 58, "m"], f: "7 cervical vertebrae (C1 atlas, C2 axis). Like most mammals, the dog has 7, whatever its neck length." },
      { id: "ilium", name: "Ilium", prims: [P(poly([[582, 126], [636, 112], [650, 136], [630, 200], [606, 198]]))], a: [616, 152], l: [888, 92, "e"], f: "The wing of the ilium joins the sacrum. Its cranial point is the tuber coxae (point of the hip)." },
      { id: "ischium", name: "Ischium", prims: [P(poly([[622, 196], [646, 186], [668, 214], [660, 230], [636, 222]])), C(628, 218, 14)], a: [656, 214], l: [888, 134, "e"], f: "Forms the caudal part of the pelvic floor. The tuber ischiadicum is the pin bone you can feel under the tail base." },
      { id: "pubis", name: "Pubis", prims: [P(poly([[606, 204], [626, 206], [616, 244], [596, 238]]))], a: [610, 228], l: [510, 470, "m"], f: "Forms the cranial part of the pelvic floor. Ilium, ischium and pubis meet at the acetabulum." },
      { id: "femur", name: "Femur", prims: [P(shaft(630, 236, 590, 338, 20, 24, 14)), C(632, 232, 12)], a: [610, 288], l: [888, 300, "e"], f: "The longest, strongest bone of the dog. The head sits in the acetabulum, the greater trochanter is the lateral bump." },
      { id: "patella", name: "Patella", prims: [E(574, 336, 7, 10)], a: [574, 336], l: [510, 400, "m"], f: "The largest sesamoid bone, held inside the quadriceps tendon. It glides in the trochlea of the femur." },
      { id: "tibia", name: "Tibia", prims: [P(shaft(592, 346, 642, 428, 18, 16, 11))], a: [616, 388], l: [888, 340, "e"], f: "The main weight-bearing bone of the leg. The tibial tuberosity at the top is where the patellar ligament attaches." },
      { id: "fibula", name: "Fibula", prims: [L("M606,352L650,424", 3.5)], a: [628, 388], l: [888, 376, "e"], f: "A thin, non-weight-bearing bone beside the tibia. It ends as the lateral malleolus." },
      { id: "tarsus", name: "Tarsal bones", prims: [P(poly([[640, 414], [658, 398], [668, 412], [660, 444], [640, 444]])), E(638, 442, 10, 8), C(652, 456, 6), C(640, 460, 5)], a: [652, 432], l: [888, 420, "e"], f: "7 tarsal bones: talus, calcaneus, central and tarsals 1 to 4. The calcaneus forms the point of the hock." },
      { id: "metatarsals", name: "Metatarsals", prims: MT, a: [645, 470], l: [888, 468, "e"], f: "Metatarsals II to V carry the weight. Metatarsal I is usually absent, and a hind dewclaw is rare." },
      { id: "hphal", name: "Hind phalanges", prims: HP, a: [645, 507], l: [888, 514, "e"], f: "The hind foot usually has 4 digits. Each has three phalanges, the last one is inside the claw." },
      { id: "scapula", name: "Scapula", prims: [P(poly([[270, 118], [320, 126], [270, 228], [240, 226]])), L("M296,124L254,226", 3)], a: [284, 170], l: [20, 266, "s"], f: "Flat blade with a spine along its lateral face. The dog has no functional clavicle, so the forelimb is attached to the trunk only by muscle." },
      { id: "humerus", name: "Humerus", prims: [P(shaft(252, 232, 316, 318, 18, 16, 12)), C(254, 232, 12)], a: [286, 276], l: [20, 306, "s"], f: "The arm bone. Its head joins the scapula at the shoulder joint, its distal end forms the elbow with the radius and ulna." },
      { id: "ulna", name: "Ulna", prims: [P(poly([[298, 296], [320, 296], [326, 330], [310, 330]])), P(shaft(316, 326, 324, 428, 9, 7, 7))], a: [318, 380], l: [20, 400, "s"], f: "Its proximal end, the olecranon, is the point of the elbow. It is the lateral, caudal bone of the forearm." },
      { id: "radius", name: "Radius", prims: [P(shaft(308, 328, 316, 428, 11, 13, 9))], a: [312, 372], l: [20, 356, "s"], f: "The main weight-bearing bone of the forearm. It lies cranial and medial to the ulna." },
      { id: "carpus", name: "Carpal bones", prims: CAR, a: [326, 436], l: [20, 446, "s"], f: "7 carpal bones: radial, ulnar and accessory in the proximal row, and carpals 1 to 4 in the distal row. The accessory carpal is the pad behind the wrist." },
      { id: "metacarpals", name: "Metacarpals", prims: MC, a: [320, 474], l: [20, 490, "s"], f: "5 metacarpals. Metacarpal I is short and carries the dewclaw. Metacarpals II to V support the weight." },
      { id: "fphal", name: "Fore phalanges", prims: PH, a: [318, 508], l: [20, 530, "s"], f: "Digit I (dewclaw) has 2 phalanges, digits II to V have 3. The last phalanx is inside the claw." },
      { id: "skull", name: "Skull", prims: [P("M64,166Q66,150 100,146L146,140Q160,112 196,114Q230,120 228,156Q226,190 200,198L150,196L96,190Q64,184 64,166Z"), L("M150,176Q184,168 208,176", 5), C(168, 158, 9)], a: [120, 156], l: [20, 112, "s"], f: "Shape varies a lot between breeds. Dolichocephalic (Greyhound), mesaticephalic (Labrador) and brachycephalic (Pug) skulls differ in length." },
      { id: "mandible", name: "Mandible", prims: [P(poly([[78, 188], [150, 200], [204, 202], [200, 216], [112, 212], [72, 196]]))], a: [130, 207], l: [20, 230, "s"], f: "Dog mandibles are two halves joined at the mandibular symphysis. The teeth: 42 in an adult dog." }
    ];
    return { id: "whole", title: "Whole dog skeleton", vb: [900, 560], ground: 520, bones: B, pins: [
      { x: 306, y: 304, n: "Olecranon", h: "The point of the elbow. Feel it behind the elbow joint. Good for finding the ulna." },
      { x: 342, y: 436, n: "Accessory carpal", h: "A pad-shaped bone on the back of the carpus. Easy to feel at the back of the wrist." },
      { x: 590, y: 122, n: "Tuber coxae", h: "Point of the hip. The cranial point of the wing of the ilium, easy to feel on the flank." },
      { x: 664, y: 214, n: "Tuber ischiadicum", h: "Pin bone. Feel it either side of the anus, under the tail base." },
      { x: 640, y: 232, n: "Greater trochanter", h: "Lateral bump at the top of the femur. Feel it just below and in front of the hip." },
      { x: 584, y: 350, n: "Tibial tuberosity", h: "Bump at the front of the tibia, just below the patella. A landmark for stifle surgery." },
      { x: 664, y: 402, n: "Calcaneal tuber", h: "Point of the hock. It is where the Achilles (common calcanean) tendon attaches." }
    ] };
  }

  /* ================= FORELIMB (lateral, detailed) ================= */
  function fore() {
    var MC = [], P1 = [], P2 = [], P3 = [], k, xs = [208, 232, 256, 280];
    for (k = 0; k < 4; k++) {
      var fx = (k - 1.5) * 4;
      MC.push(L("M" + xs[k] + ",540L" + (xs[k] + fx) + ",606", 11));
      P1.push(L("M" + (xs[k] + fx) + ",612L" + (xs[k] + fx * 1.6) + ",642", 10));
      P2.push(L("M" + (xs[k] + fx * 1.6) + ",647L" + (xs[k] + fx * 2) + ",668", 9));
      P3.push(P(poly([[xs[k] + fx * 2 - 5, 672], [xs[k] + fx * 2 + 5, 672], [xs[k] + fx * 2 + 3, 696], [xs[k] + fx * 2 - 2, 696]])));
    }
    return { id: "fore", title: "Forelimb", vb: [520, 700], ground: 698, bones: [
      { id: "scapula", name: "Scapula", prims: [P(poly([[96, 18], [214, 30], [150, 196], [88, 190]])), L("M146,22L122,190", 4), C(128, 198, 14)], a: [170, 100], l: [20, 60, "s"], f: "Flat blade with a spine. The supraspinous and infraspinous fossae lie on each side of the spine. The glenoid cavity forms the shoulder joint." },
      { id: "humerus", name: "Humerus", prims: [C(132, 212, 18), E(112, 206, 11, 9), P(shaft(134, 212, 222, 352, 28, 22, 17)), C(224, 358, 17)], a: [176, 284], l: [20, 260, "s"], f: "The head is round and sits in the glenoid. The greater tubercle at the front is the attachment for the supraspinatus." },
      { id: "ulna", name: "Ulna", prims: [P(poly([[232, 330], [264, 322], [272, 346], [242, 376]])), P(shaft(246, 366, 254, 484, 15, 10, 11))], a: [256, 432], l: [500, 400, "e"], f: "The olecranon is the point of the elbow, where the triceps attaches. The ulna is slim and the radius carries most of the weight." },
      { id: "radius", name: "Radius", prims: [P(shaft(212, 372, 236, 486, 20, 16, 14))], a: [224, 430], l: [20, 400, "s"], f: "The main weight-bearing bone of the forearm. It rotates around the ulna only a little in the dog, so the paw can twist but not turn like a hand." },
      { id: "radcarp", name: "Radial carpal", prims: [E(226, 504, 17, 12)], a: [226, 504], l: [20, 470, "s"], f: "The largest carpal. It is a fused bone (radial + intermediate + central) in the dog." },
      { id: "ulncarp", name: "Ulnar carpal", prims: [E(250, 500, 12, 10)], a: [250, 500], l: [500, 460, "e"], f: "Lies lateral to the radial carpal, below the ulna." },
      { id: "acccarp", name: "Accessory carpal", prims: [E(278, 486, 9, 14, 12)], a: [278, 486], l: [500, 510, "e"], f: "Projects caudally. It is the pad you can feel on the back of the wrist." },
      { id: "dcarp", name: "Carpals 1 to 4", prims: [C(206, 526, 7), C(228, 528, 8), C(250, 526, 8), C(270, 522, 7)], a: [228, 528], l: [20, 530, "s"], f: "The distal row has four bones (C1 to C4), one above each metacarpal." },
      { id: "mc", name: "Metacarpals", prims: MC, a: [244, 574], l: [500, 580, "e"], f: "Metacarpals II to V carry the weight and are about equal in length. Metacarpal I is short, and makes the dewclaw." },
      { id: "p1", name: "Proximal phalanges (P1)", prims: P1, a: [244, 628], l: [20, 610, "s"], f: "First phalanx of each digit. Together with P2 it forms the part of the toe with the pad under it." },
      { id: "p2", name: "Middle phalanges (P2)", prims: P2, a: [244, 658], l: [500, 640, "e"], f: "Second phalanx. Digit I (dewclaw) has only two phalanges, so it has no middle phalanx." },
      { id: "p3", name: "Distal phalanges (P3)", prims: P3, a: [244, 686], l: [20, 670, "s"], f: "The claw grows from the P3, which has the ungual crest. Cutting a claw too deep can hurt the bone." }
    ], pins: [
      { x: 118, y: 192, n: "Acromion / spine end", h: "The end of the scapular spine, a landmark at the front of the shoulder." },
      { x: 108, y: 200, n: "Greater tubercle", h: "The bump at the front of the shoulder joint, in front of the humeral head." },
      { x: 256, y: 336, n: "Olecranon", h: "The point of the elbow. Feel it behind the elbow joint." },
      { x: 284, y: 472, n: "Accessory carpal", h: "The pad on the back of the wrist. It is easy to feel." }
    ] };
  }

  /* ================= HINDLIMB (lateral, detailed) ================= */
  function hind() {
    var MT = [], P1 = [], P2 = [], P3 = [], k, xs = [200, 224, 248, 272];
    for (k = 0; k < 4; k++) {
      var fx = (k - 1.5) * 4;
      MT.push(L("M" + xs[k] + ",584L" + (xs[k] + fx) + ",628", 11));
      P1.push(L("M" + (xs[k] + fx) + ",634L" + (xs[k] + fx * 1.6) + ",654", 10));
      P2.push(L("M" + (xs[k] + fx * 1.6) + ",659L" + (xs[k] + fx * 2) + ",674", 9));
      P3.push(P(poly([[xs[k] + fx * 2 - 5, 678], [xs[k] + fx * 2 + 5, 678], [xs[k] + fx * 2 + 3, 696], [xs[k] + fx * 2 - 2, 696]])));
    }
    return { id: "hind", title: "Hindlimb", vb: [520, 700], ground: 698, bones: [
      { id: "ilium", name: "Ilium", prims: [P(poly([[150, 18], [254, 30], [246, 124], [228, 172], [196, 172], [164, 146]]))], a: [200, 80], l: [20, 60, "s"], f: "The wing of the ilium has the tuber coxae at its front and the tuber sacrale behind. It joins the sacrum." },
      { id: "ischium", name: "Ischium", prims: [P(poly([[232, 156], [264, 196], [270, 230], [248, 232], [212, 192]]))], a: [250, 206], l: [500, 200, "e"], f: "The caudal part of the pelvic floor. The tuber ischiadicum is the point you feel beside the anus." },
      { id: "pubis", name: "Pubis", prims: [P(poly([[168, 172], [208, 196], [196, 236], [160, 214]])), C(212, 176, 17)], a: [184, 210], l: [20, 230, "s"], f: "The cranial part of the pelvic floor. Ilium, ischium and pubis meet at the acetabulum." },
      { id: "femur", name: "Femur", prims: [C(214, 180, 16), E(190, 186, 11, 14), P(shaft(212, 186, 160, 346, 26, 22, 18)), C(158, 354, 19)], a: [186, 266], l: [500, 280, "e"], f: "The longest bone of the dog. The head fits into the acetabulum, and the greater trochanter is a lateral bump." },
      { id: "patella", name: "Patella", prims: [E(130, 354, 10, 14)], a: [130, 354], l: [20, 340, "s"], f: "The largest sesamoid bone, in the quadriceps tendon. Medial patellar luxation is common in small breeds." },
      { id: "tibia", name: "Tibia", prims: [P(poly([[146, 372], [186, 366], [190, 392], [152, 396]])), P(shaft(168, 380, 232, 524, 24, 18, 15))], a: [200, 456], l: [20, 440, "s"], f: "The main weight-bearing bone. The tibial tuberosity at its top is where the patellar ligament attaches." },
      { id: "fibula", name: "Fibula", prims: [L("M186,384L242,518", 5)], a: [214, 450], l: [500, 400, "e"], f: "A thin, non-weight-bearing bone beside the tibia. Its distal end forms the lateral malleolus." },
      { id: "calc", name: "Calcaneus", prims: [P(poly([[224, 496], [260, 462], [276, 484], [252, 548], [228, 540]]))], a: [252, 500], l: [500, 500, "e"], f: "The point of the hock is the calcaneal tuber, where the Achilles (common calcanean) tendon attaches." },
      { id: "talus", name: "Talus", prims: [E(222, 528, 17, 13)], a: [222, 528], l: [20, 520, "s"], f: "Sits between the tibia and calcaneus. Its trochlea fits the tibia and makes the hock hinge." },
      { id: "tars", name: "Other tarsals", prims: [E(238, 558, 11, 8), C(210, 570, 7), C(228, 574, 7), C(246, 574, 7), C(264, 568, 7)], a: [238, 566], l: [500, 560, "e"], f: "The central tarsal and tarsals 1 to 4 complete the 7 tarsal bones." },
      { id: "mt", name: "Metatarsals", prims: MT, a: [236, 606], l: [20, 600, "s"], f: "Metatarsals II to V are long and slim. Metatarsal I is usually missing, a hind dewclaw is rare." },
      { id: "phal", name: "Phalanges", prims: P1.concat(P2, P3), a: [236, 660], l: [500, 650, "e"], f: "4 digits, each with 3 phalanges. The last phalanx sits inside the claw." }
    ], pins: [
      { x: 156, y: 24, n: "Tuber coxae", h: "Point of the hip. Easy to feel at the front of the flank." },
      { x: 264, y: 214, n: "Tuber ischiadicum", h: "Pin bone. Feel it either side of the anus." },
      { x: 184, y: 184, n: "Greater trochanter", h: "Bump at the top of the femur, just below the hip." },
      { x: 146, y: 384, n: "Tibial tuberosity", h: "Bump at the front of the tibia, just under the patella." },
      { x: 268, y: 474, n: "Calcaneal tuber", h: "Point of the hock, where the Achilles tendon attaches." }
    ] };
  }

  /* ================= MORE DIAGRAMS (one or more per subject) ================= */
  /* Process diagram: nodes are [name, fact, clue]. layout "snake" (rows, zig-zag) or "cycle". */
  /* The process diagrams (boxes and arrows) now live in diagrams-data.js */

  /* Drawn diagrams (parts you tap) */
  function stomach() {
    return { id: "stomach", subj: "anat", title: "Ruminant stomach (left side)", vb: [900, 560], ground: 520, bones: [
      { id: "rumen", name: "Rumen", prims: [E(470, 270, 215, 150), E(420, 330, 120, 110)], a: [540, 230], l: [600, 70, "m"], f: "The largest compartment, about 80 percent of the stomach capacity. Home to bacteria, protozoa and fungi that ferment fibre to volatile fatty acids. It is divided into sacs by pillars." },
      { id: "reticulum", name: "Reticulum", prims: [C(228, 250, 54)], a: [228, 250], l: [100, 150, "s"], f: "Honeycomb lining. Lies against the diaphragm. Heavy objects such as nails settle here, causing traumatic reticuloperitonitis (hardware disease)." },
      { id: "omasum", name: "Omasum", prims: [C(300, 400, 48)], a: [300, 400], l: [120, 470, "s"], f: "Has many leaf-like laminae (manyplies). It absorbs water and volatile fatty acids from the digesta." },
      { id: "abomasum", name: "Abomasum", prims: [L("M336,418Q420,500 548,452", 44), C(552, 450, 18)], a: [450, 460], l: [450, 535, "m"], f: "The true (glandular) stomach. It secretes hydrochloric acid and pepsin. Displacement of the abomasum is a common problem in dairy cows." },
      { id: "oesoph", name: "Oesophagus", prims: [L("M150,60Q205,95 262,212", 14)], a: [190, 92], l: [20, 60, "s"], f: "Enters at the cardia, near the junction of the rumen and reticulum. In suckling calves the oesophageal (reticular) groove closes and sends milk straight to the abomasum." },
      { id: "duod", name: "Duodenum", prims: [L("M556,440Q640,430 700,470", 12)], a: [640, 442], l: [800, 470, "m"], f: "The first part of the small intestine. Bile and pancreatic juice enter here." }
    ], pins: [] };
  }
  function bacteria() {
    var rib = [], i, pil = [];
    var rp = [[270,230],[300,200],[350,192],[420,188],[500,192],[560,202],[620,222],[640,300],[620,340],[560,352],[480,356],[400,354],[330,346],[270,322],[258,272]]; rp.forEach(function (q) { rib.push(C(q[0], q[1] + 30, 5)); });
    for (i = 0; i < 6; i++) pil.push(L("M200," + (205 + i * 22) + "L" + (150 - (i % 2) * 14) + "," + (195 + i * 24), 3));
    return { id: "bacteria", subj: "micro", title: "Bacterial cell (rod-shaped)", vb: [900, 480], ground: 470, bones: [
      { id: "flag", name: "Flagellum", prims: [L("M700,280Q760,230 800,290T890,280", 5)], a: [770, 255], l: [700, 70, "m"], f: "A whip-like protein filament (flagellin) for movement. It forms the H antigen." },
      { id: "pili", name: "Pili (fimbriae)", prims: pil, a: [165, 235], l: [60, 70, "s"], f: "Short hairs that help the bacterium stick to host cells. The sex pilus is used in conjugation." },
      { id: "capsule", name: "Capsule", prims: [P(rr(188, 150, 520, 260, 130))], a: [200, 280], l: [430, 440, "m"], f: "A slimy outer layer, usually of polysaccharide. It protects against phagocytosis and is a virulence factor." },
      { id: "wall", name: "Cell wall", prims: [P(rr(206, 168, 484, 224, 112))], a: [215, 300], l: [110, 440, "m"], f: "Made of peptidoglycan. It is thick in Gram-positive bacteria and thin, with an outer membrane, in Gram-negative bacteria. Penicillins block its synthesis." },
      { id: "memb", name: "Cell membrane", prims: [P(rr(224, 184, 448, 192, 96))], a: [235, 290], l: [270, 440, "m"], f: "A phospholipid bilayer. It controls what enters and leaves. In bacteria it also carries the respiratory enzymes, since there are no mitochondria." },
      { id: "cyto", name: "Cytoplasm", prims: [P(rr(236, 194, 424, 172, 86))], a: [620, 280], l: [800, 440, "m"], f: "Contains ribosomes, the nucleoid and storage granules. There is no nuclear membrane or other membrane-bound organelle." },
      { id: "nucleoid", name: "Nucleoid", prims: [P("M380,250Q420,200 480,230Q540,250 560,290Q520,340 450,320Q390,320 380,250Z")], a: [470, 275], l: [480, 90, "m"], f: "The region with the single circular chromosome. Bacteria are prokaryotes: there is no nuclear membrane." },
      { id: "ribo", name: "Ribosomes (70S)", prims: rib.map(function (c) { return C(c.x, c.y - 30, 5); }), a: [320, 190], l: [320, 90, "m"], f: "Bacterial ribosomes are 70S (30S + 50S subunits). Many antibiotics, such as tetracyclines and aminoglycosides, target them." },
      { id: "plasmid", name: "Plasmid", prims: [C(590, 300, 22)], a: [590, 300], l: [620, 90, "m"], f: "A small circular piece of extra DNA. It often carries antibiotic-resistance genes and can pass to other bacteria by conjugation." }
    ], pins: [] };
  }
  var EXTRA = [stomach, bacteria];

  /* Egg: a drawn diagram */
  function eggView() {
    return { id: "egg", subj: "lpt", title: "Structure of the hen's egg", vb: [900, 560], ground: -50, bones: [
      { id: "shell", name: "Shell", prims: [E(450, 275, 152, 212)], a: [326, 156], l: [30, 70, "s"], f: "About 95 percent calcium carbonate with thousands of tiny pores for gas exchange. The cuticle on the outside blocks microbes." },
      { id: "membr", name: "Shell membranes", prims: [E(450, 275, 142, 202)], a: [338, 168], l: [30, 140, "s"], f: "Two membranes, inner and outer, lie under the shell. They separate at the blunt end to form the air cell." },
      { id: "thin", name: "Thin (outer) albumen", prims: [E(450, 278, 134, 194)], a: [332, 232], l: [30, 215, "s"], f: "The watery white that spreads out when the egg is broken. It increases as the egg ages." },
      { id: "air", name: "Air cell", prims: [E(450, 96, 52, 15)], a: [492, 92], l: [870, 50, "e"], f: "Forms at the blunt end after laying as the egg cools. It enlarges with age, so a big air cell means an older egg." },
      { id: "thick", name: "Thick albumen", prims: [E(450, 288, 104, 160)], a: [370, 340], l: [30, 330, "s"], f: "The firm, gel-like white that stands up around the yolk. It decreases as the egg ages." },
      { id: "chal", name: "Chalazae", prims: [L("M372,292L318,300", 6), L("M528,284L584,276", 6)], a: [332, 298], l: [30, 410, "s"], f: "Twisted white cords that hold the yolk in the centre of the egg." },
      { id: "vit", name: "Vitelline membrane", prims: [C(450, 290, 78)], a: [524, 238], l: [870, 150, "e"], f: "A thin membrane that surrounds the yolk." },
      { id: "yolk", name: "Yolk", prims: [C(450, 290, 71)], a: [490, 340], l: [870, 290, "e"], f: "Rich in fat, protein, vitamins and minerals. It feeds the developing embryo." },
      { id: "disc", name: "Germinal disc", prims: [C(450, 232, 13)], a: [458, 230], l: [870, 210, "e"], f: "A small spot on the yolk. In a fertilised egg this is where the embryo starts to develop (blastoderm)." }
    ], pins: [] };
  }
  EXTRA.push(eggView);

  /* ---- more drawn diagrams ---- */
  function heartView() {
    return { id: "heartsec", subj: "phys", title: "Heart in section (four chambers)", vb: [900, 560], ground: -50, bones: [
      { id: "aorta", name: "Aorta", prims: [L("M572,232Q556,96 640,66Q722,50 740,170", 26)], a: [650, 64], l: [700, 28, "m"], f: "Leaves the left ventricle through the aortic valve and carries oxygenated blood to the body. It first arches, so the body gets blood from the aortic arch." },
      { id: "pulm", name: "Pulmonary trunk", prims: [L("M362,232Q380,110 450,58", 24)], a: [392, 120], l: [450, 28, "m"], f: "Leaves the right ventricle and carries deoxygenated blood to the lungs. It divides into the right and left pulmonary arteries." },
      { id: "cvc", name: "Cranial vena cava", prims: [L("M272,110L262,22", 26)], a: [266, 50], l: [30, 40, "s"], f: "Returns blood from the head, neck and forelimbs to the right atrium. The caudal vena cava brings blood from the rest of the body." },
      { id: "pv", name: "Pulmonary veins", prims: [L("M672,140L770,100", 20)], a: [730, 114], l: [870, 86, "e"], f: "Carry oxygenated blood from the lungs to the left atrium." },
      { id: "ra", name: "Right atrium", prims: [E(310, 172, 100, 72)], a: [300, 160], l: [30, 150, "s"], f: "Receives blood from the venae cavae. The SA node (pacemaker) is in its wall." },
      { id: "la", name: "Left atrium", prims: [E(590, 172, 100, 72)], a: [600, 160], l: [870, 200, "e"], f: "Receives oxygenated blood from the pulmonary veins." },
      { id: "rv", name: "Right ventricle", prims: [P("M212,236Q214,420 432,480L432,240Z")], a: [320, 360], l: [30, 330, "s"], f: "Pumps blood to the lungs. Its wall is thinner than the left because the pulmonary circuit has low pressure." },
      { id: "lv", name: "Left ventricle", prims: [P("M450,240L450,480Q604,482 672,362Q704,262 692,236Z")], a: [580, 370], l: [870, 380, "e"], f: "Has the thickest wall, as it pumps blood to the whole body at high pressure." },
      { id: "sept", name: "Interventricular septum", prims: [L("M441,238L441,484", 13)], a: [441, 420], l: [450, 535, "m"], f: "Muscular wall between the two ventricles. A ventricular septal defect is a common congenital heart defect." },
      { id: "tri", name: "Tricuspid valve", prims: [L("M262,238L424,238", 8)], a: [340, 238], l: [30, 245, "s"], f: "The right AV valve, with three cusps. The chordae tendineae stop the cusps from inverting." },
      { id: "mit", name: "Mitral valve", prims: [L("M468,238L650,238", 8)], a: [560, 238], l: [870, 290, "e"], f: "The left AV valve, with two cusps. Degeneration of this valve is a common cause of heart failure in older small dogs." }
    ], pins: [] };
  }
  function nephronView() {
    return { id: "nephron", subj: "phys", title: "The nephron", vb: [900, 560], ground: -50, bones: [
      { id: "cd", name: "Collecting duct", prims: [L("M690,90L690,500", 24)], a: [690, 420], l: [860, 440, "e"], f: "Receives urine from many nephrons and runs through the medulla. ADH makes it permeable to water." },
      { id: "capsule", name: "Bowman's capsule", prims: [C(180, 170, 64)], a: [124, 205], l: [30, 255, "s"], f: "A cup around the glomerulus that collects the filtrate." },
      { id: "glom", name: "Glomerulus", prims: [C(180, 170, 38)], a: [180, 170], l: [30, 300, "s"], f: "A tuft of capillaries where blood is filtered. Together with the capsule it forms the renal corpuscle." },
      { id: "aff", name: "Afferent arteriole", prims: [L("M70,60Q110,100 140,125", 10)], a: [100, 90], l: [30, 20, "s"], f: "Brings blood into the glomerulus. It is wider than the efferent arteriole, which keeps the filtration pressure high." },
      { id: "pct", name: "Proximal convoluted tubule", prims: [L("M232,205Q262,150 290,205T346,200T380,258", 16)], a: [290, 205], l: [200, 520, "m"], f: "Reabsorbs about two thirds of the filtrate, including all the glucose and amino acids under normal conditions." },
      { id: "loop", name: "Loop of Henle", prims: [L("M388,258L388,440Q432,500 476,440L476,258", 16)], a: [432, 482], l: [440, 535, "m"], f: "A hairpin that dips into the medulla. It builds the concentration gradient for concentrating urine in the countercurrent system." },
      { id: "dct", name: "Distal convoluted tubule", prims: [L("M476,258Q516,170 556,240T660,168", 14)], a: [556, 240], l: [570, 60, "m"], f: "Fine control of sodium, potassium and calcium. Aldosterone and parathyroid hormone act here." }
    ], pins: [] };
  }
  function cowTractView() {
    var m = function (x) { return 900 - x; };
    return { id: "cowtract", subj: "gyn", title: "Female reproductive tract of the cow (dorsal view)", vb: [900, 560], ground: -50, bones: [
      { id: "ovary", name: "Ovaries", prims: [E(270, 120, 30, 22, -20), E(m(270), 120, 30, 22, 20)], a: [270, 120], l: [60, 60, "s"], f: "Produce eggs, oestrogen and progesterone. The follicles and the corpus luteum are felt on the ovary by rectal palpation." },
      { id: "ovid", name: "Oviducts (uterine tubes)", prims: [L("M376,112Q330,70 292,98", 7), L("M" + m(376) + ",112Q" + m(330) + ",70 " + m(292) + ",98", 7)], a: [334, 84], l: [330, 30, "m"], f: "Catch the ovulated egg. Fertilisation takes place in the ampulla. The early embryo reaches the uterus after a few days." },
      { id: "horn", name: "Uterine horns", prims: [L("M440,290Q380,236 352,182Q336,136 380,112", 26), L("M460,290Q" + m(380) + ",236 " + m(352) + ",182Q" + m(336) + ",136 " + m(380) + ",112", 26)], a: [352, 182], l: [60, 190, "s"], f: "The cow's uterus is bicornuate, and the calf usually develops in one horn. The lining has caruncles that join the cotyledons to form placentomes." },
      { id: "body", name: "Uterine body", prims: [L("M450,332L450,284", 38)], a: [450, 306], l: [800, 190, "e"], f: "Short in the cow. It is the place where frozen semen is often deposited in artificial insemination." },
      { id: "cervix", name: "Cervix", prims: [L("M450,402L450,330", 36), E(450, 352, 24, 5), E(450, 372, 24, 5), E(450, 392, 24, 5)], a: [470, 372], l: [800, 340, "e"], f: "A thick-walled muscular canal with 3 to 4 annular rings. It is closed except in heat and at calving, and it protects the uterus from infection." },
      { id: "vagina", name: "Vagina", prims: [L("M450,500L450,400", 40)], a: [470, 450], l: [800, 450, "e"], f: "Receives the penis in natural mating. The urethra opens on its floor, at the junction with the vestibule." },
      { id: "vulva", name: "Vulva", prims: [E(450, 512, 22, 12)], a: [450, 512], l: [300, 520, "m"], f: "The external opening of the genital tract. Swelling and clear mucus are signs of heat in the cow." }
    ], pins: [] };
  }
  function skullView() {
    return { id: "skull", subj: "anat", title: "Dog skull and dentition (lateral view)", vb: [900, 560], ground: -50, bones: [
      { id: "cranium", name: "Cranium (braincase)", prims: [P("M420,140Q520,84 652,116Q726,144 720,248Q684,290 580,296L430,272Z")], a: [585, 178], l: [590, 54, "m"], f: "Formed by frontal, parietal, temporal and occipital bones. Protects the brain and houses the middle and inner ear." },
      { id: "nasal", name: "Nasal bone", prims: [P(poly([[156, 208], [392, 166], [420, 194], [170, 232]]))], a: [286, 196], l: [280, 74, "m"], f: "Forms the roof of the nasal cavity. Long in dolichocephalic breeds (Greyhound) and short in brachycephalic breeds (Pug)." },
      { id: "incisive", name: "Incisive bone", prims: [P(poly([[128, 224], [202, 224], [210, 268], [136, 266]]))], a: [168, 246], l: [30, 170, "s"], f: "Premaxilla bone at the tip of the upper jaw bearing the three upper incisor teeth (I1 to I3) on each side." },
      { id: "maxilla", name: "Maxilla", prims: [P(poly([[204, 222], [430, 204], [462, 286], [212, 276]]))], a: [330, 246], l: [30, 235, "s"], f: "Forms the upper jaw and most of the hard palate. Carries the upper canine, four premolars and two molars." },
      { id: "orbit", name: "Orbit & zygomatic arch", prims: [C(436, 208, 42), L("M468,246Q572,262 664,234", 16)], a: [555, 250], l: [870, 130, "e"], f: "The lateral orbital margin is incomplete in the dog (closed by the orbital ligament). The zygomatic arch protects the eye and attaches the masseter." },
      { id: "bulla", name: "Tympanic bulla", prims: [E(666, 276, 30, 22)], a: [666, 276], l: [870, 220, "e"], f: "Smooth rounded ventral part of the temporal bone housing the middle ear cavity. Evaluated on radiographs for otitis media." },
      { id: "occip", name: "Occipital condyle", prims: [E(724, 240, 14, 22)], a: [724, 240], l: [870, 285, "e"], f: "Paired condyles beside the foramen magnum that articulate with the atlas (C1) to form the 'yes' joint." },
      { id: "mandible", name: "Mandible", prims: [P("M148,318L474,334L546,246L596,262L558,366L460,378L142,350Z")], a: [370, 356], l: [370, 480, "m"], f: "Two halves joined cranially at the mandibular symphysis. Supports the lower teeth (I3, C1, P4, M3; 42 teeth total in adult dog)." },
      { id: "canine", name: "Canine teeth", prims: [P(poly([[192, 270], [210, 270], [202, 314]])), P(poly([[190, 326], [206, 326], [198, 284]]))], a: [200, 294], l: [30, 320, "s"], f: "Long curved grasping teeth with deep roots. Upper and lower canines interlock cleanly in a normal scissor bite." },
      { id: "carnassial", name: "Carnassial teeth (P4/M1)", prims: [P(poly([[352, 274], [402, 274], [388, 308], [362, 306]])), P(poly([[372, 330], [422, 330], [408, 304], [382, 304]]))], a: [386, 296], l: [640, 465, "m"], f: "The largest shearing cheek teeth in carnivores: upper fourth premolar (PM4) and lower first molar (M1)." }
    ], pins: [
      { x: 702, y: 126, n: "External occipital protuberance", h: "Bony crest at the top back of the skull where the nuchal ligament and neck muscles attach." },
      { x: 562, y: 248, n: "Zygomatic arch", h: "Cheekbone ridge felt clearly below the eye; landmark for ophthalmic nerve blocks." },
      { x: 556, y: 362, n: "Angular process", h: "Caudoventral hook of the mandible felt just below the ear." }
    ] };
  }
  function eyeView() {
    return { id: "eye", subj: "surg", title: "Canine eye (sagittal section)", vb: [900, 560], ground: -50, bones: [
      { id: "sclera", name: "Sclera", prims: [C(465, 280, 178)], a: [490, 108], l: [520, 42, "m"], f: "Tough white fibrous outer tunic giving the eye its shape and attaching the extraocular muscles." },
      { id: "choroid", name: "Choroid & tapetum", prims: [C(465, 280, 162)], a: [575, 162], l: [870, 105, "e"], f: "Vascular pigmented middle layer. Its dorsal reflective tapetum lucidum boosts night vision and produces eye-shine." },
      { id: "retina", name: "Retina", prims: [C(465, 280, 148)], a: [590, 222], l: [870, 185, "e"], f: "Inner neural tunic containing rod and cone photoreceptors that convert light into nerve impulses." },
      { id: "vitreous", name: "Vitreous chamber", prims: [C(465, 280, 136)], a: [495, 290], l: [520, 515, "m"], f: "Posterior cavity filled with clear gel-like vitreous humour pressing the retina smoothly against the choroid." },
      { id: "optic", name: "Optic disc & nerve", prims: [L("M630,304L772,332", 26), C(608, 298, 13)], a: [690, 316], l: [870, 345, "e"], f: "Exit point of retinal ganglion axons forming cranial nerve II (optic nerve). Inspected directly by ophthalmoscopy." },
      { id: "cornea", name: "Cornea", prims: [P("M324,186Q244,280 324,374Q306,280 324,186Z")], a: [284, 280], l: [30, 250, "s"], f: "Transparent, avascular cranial continuation of the sclera providing most of the eye's refractive power. Fluorescein dye detects corneal ulcers." },
      { id: "antcham", name: "Anterior chamber", prims: [P("M324,194Q268,280 324,366L348,354L348,206Z")], a: [314, 232], l: [30, 120, "s"], f: "Space between cornea and iris filled with clear aqueous humour. Impaired drainage at the iridocorneal angle causes glaucoma." },
      { id: "iris", name: "Iris and pupil", prims: [L("M348,190L348,242", 14), L("M348,318L348,370", 14)], a: [348, 212], l: [30, 185, "s"], f: "Pigmented muscular diaphragm controlling pupil size (miosis via parasympathetic CN III; mydriasis via sympathetic nerves)." },
      { id: "ciliary", name: "Ciliary body", prims: [P(poly([[348, 178], [382, 198], [372, 224], [344, 202]])), P(poly([[348, 382], [382, 362], [372, 336], [344, 358]]))], a: [368, 362], l: [30, 410, "s"], f: "Produces aqueous humour and anchors the lens suspensory ligaments (zonules) for accommodation." },
      { id: "lens", name: "Lens", prims: [E(392, 280, 28, 56)], a: [392, 280], l: [30, 325, "s"], f: "Transparent biconvex crystalline structure behind the iris. Opacification produces cataracts; nuclear sclerosis is a normal ageing change." }
    ], pins: [] };
  }
  function equineFootView() {
    return { id: "equinefoot", subj: "surg", title: "Equine digit and hoof (sagittal section)", vb: [900, 560], ground: 514, bones: [
      { id: "wall", name: "Hoof wall", prims: [P(poly([[280, 250], [312, 250], [244, 496], [210, 496]]))], a: [262, 366], l: [30, 355, "s"], f: "Thick keratinised epidermal shell growing downward from the coronary band (~8-10 mm/month). Bears weight without nerve endings." },
      { id: "coronary", name: "Coronary band", prims: [E(298, 246, 22, 14, -20)], a: [298, 246], l: [30, 240, "s"], f: "Vascular papillae at the proximal border of the hoof wall (coronet) generating the tubular horn of the wall." },
      { id: "laminae", name: "Laminar corium", prims: [L("M318,266L254,480", 9)], a: [286, 376], l: [30, 430, "s"], f: "Interlocking sensitive and insensitive laminae suspending P3 inside the hoof capsule. Inflammation here is laminitis (founder)." },
      { id: "sole", name: "Sole", prims: [P(poly([[244, 480], [456, 474], [456, 496], [240, 496]]))], a: [340, 488], l: [290, 540, "m"], f: "Concave keratinised floor protecting the solar corium under the coffin bone." },
      { id: "frog", name: "Frog", prims: [P(poly([[442, 464], [590, 424], [610, 466], [442, 496]]))], a: [524, 462], l: [580, 540, "m"], f: "Elastic wedge-shaped horn at the palmar/plantar foot that absorbs shock and pumps venous blood upward on weight-bearing." },
      { id: "cushion", name: "Digital cushion", prims: [P("M436,374Q536,364 590,418L442,456Z")], a: [506, 412], l: [870, 425, "e"], f: "Fibrofatty shock-absorbing pad above the frog and behind the deep digital flexor tendon." },
      { id: "p1", name: "Proximal phalanx (P1)", prims: [P(shaft(440, 74, 398, 224, 44, 38, 30))], a: [418, 150], l: [280, 62, "m"], f: "Long pastern bone running from the fetlock joint down to the pastern joint." },
      { id: "p2", name: "Middle phalanx (P2)", prims: [P(shaft(392, 238, 366, 336, 38, 36, 30))], a: [380, 286], l: [870, 175, "e"], f: "Short pastern bone articulating proximally with P1 (pastern joint) and distally with P3 and the navicular bone (coffin joint)." },
      { id: "p3", name: "Distal phalanx (P3)", prims: [P(poly([[350, 344], [412, 348], [418, 452], [274, 464]]))], a: [358, 408], l: [30, 150, "s"], f: "Coffin bone (pedal bone): spongy wedge suspended inside the hoof capsule by the laminae. Rotates or sinks in severe laminitis." },
      { id: "navic", name: "Navicular bone", prims: [E(424, 348, 20, 11, -30)], a: [424, 348], l: [870, 260, "e"], f: "Distal sesamoid bone behind the coffin joint acting as a pulley for the deep digital flexor tendon. Site of navicular syndrome." },
      { id: "ddft", name: "Deep digital flexor", prims: [L("M484,78L442,350L404,442", 13)], a: [460, 250], l: [870, 100, "e"], f: "Deep digital flexor tendon (DDFT) running down over the navicular bursa and inserting onto the flexor surface of P3." }
    ], pins: [] };
  }
  function synapseView() {
    return { id: "synapse", subj: "phys", title: "Chemical synapse (neuromuscular / neural)", vb: [900, 560], ground: -50, bones: [
      { id: "myelin", name: "Myelin sheath", prims: [P(rr(394, 32, 112, 90, 16))], a: [450, 76], l: [30, 75, "s"], f: "Insulating lipid layer (Schwann cells in PNS, oligodendrocytes in CNS) speeding action potential conduction via nodes of Ranvier." },
      { id: "terminal", name: "Axon terminal", prims: [P("M404,116L496,116Q586,216 566,276Q450,300 334,276Q314,216 404,116Z")], a: [370, 210], l: [30, 175, "s"], f: "Expanded presynaptic end of the motor/presynaptic axon that stores and releases neurotransmitter upon depolarisation." },
      { id: "mito", name: "Mitochondria", prims: [E(404, 186, 28, 16, -20), E(498, 184, 28, 16, 22)], a: [498, 184], l: [870, 130, "e"], f: "Supply ATP required for neurotransmitter synthesis, vesicle loading, and ion-pump recovery." },
      { id: "cachan", name: "Ca2+ channels", prims: [P(rr(334, 218, 22, 14, 4)), P(rr(544, 218, 22, 14, 4))], a: [555, 225], l: [870, 220, "e"], f: "Voltage-gated Ca2+ channels open when an action potential arrives; Ca2+ influx triggers synaptic vesicle exocytosis." },
      { id: "vesicles", name: "Synaptic vesicles", prims: [C(422, 240, 16), C(466, 246, 16), C(446, 212, 15)], a: [446, 212], l: [30, 265, "s"], f: "Membrane sacs packed with neurotransmitter (e.g. acetylcholine at the neuromuscular junction). Botulinum toxin blocks their release." },
      { id: "cleft", name: "Synaptic cleft", prims: [P(rr(300, 294, 300, 38, 8))], a: [450, 313], l: [870, 315, "e"], f: "Narrow extracellular gap (~20-50 nm) across which neurotransmitter diffuses by Brownian motion." },
      { id: "postmemb", name: "Motor end-plate", prims: [P("M240,348L660,348L660,468L240,468Z")], a: [290, 412], l: [30, 420, "s"], f: "Postsynaptic muscle sarcolemma (or neuron dendrite) where excitatory or inhibitory potentials are generated." },
      { id: "receptors", name: "Ligand-gated receptors", prims: [P(rr(376, 336, 28, 30, 6)), P(rr(436, 336, 28, 30, 6)), P(rr(496, 336, 28, 30, 6))], a: [450, 350], l: [450, 520, "m"], f: "Nicotinic ACh receptors open Na+/K+ channels upon binding two acetylcholine molecules, producing an end-plate potential." },
      { id: "ache", name: "AChE enzyme", prims: [C(352, 314, 9), C(546, 314, 9)], a: [546, 314], l: [870, 410, "e"], f: "Acetylcholinesterase anchored in the cleft rapidly breaks down ACh to stop contraction. Organophosphates inhibit AChE." }
    ], pins: [] };
  }
  function sarcomereView() {
    return { id: "sarcomere", subj: "phys", title: "Skeletal muscle sarcomere (contractile unit)", vb: [900, 560], ground: -50, bones: [
      { id: "aband", name: "A-band (dark)", prims: [P(rr(290, 120, 320, 310, 6))], a: [350, 140], l: [450, 44, "m"], f: "Length of the thick myosin filaments (plus overlapping actin). Remains constant in width during muscle contraction." },
      { id: "iband", name: "I-band (light)", prims: [P(rr(140, 120, 150, 310, 6)), P(rr(610, 120, 150, 310, 6))], a: [215, 140], l: [215, 58, "m"], f: "Region containing only thin actin filaments without myosin overlap. Shortens as Z-discs pull closer during contraction." },
      { id: "hzone", name: "H-zone", prims: [P(rr(394, 154, 112, 242, 4))], a: [425, 170], l: [685, 58, "m"], f: "Central zone of the A-band where only thick myosin exists at rest. Narrows or disappears during full contraction." },
      { id: "zdisc", name: "Z-discs (Z-lines)", prims: [L("M140,104L140,446", 14), L("M760,104L760,446", 14)], a: [140, 280], l: [30, 275, "s"], f: "Dense structural boundaries anchoring actin and titin. One sarcomere spans strictly from one Z-disc to the next." },
      { id: "mline", name: "M-line", prims: [L("M450,118L450,432", 10)], a: [450, 412], l: [450, 520, "m"], f: "Central structural protein bridge holding the thick myosin filaments aligned down the middle of the sarcomere." },
      { id: "titin", name: "Titin filament", prims: [L("M146,204Q216,184 290,204", 5), L("M146,346Q216,326 290,346", 5), L("M610,204Q684,184 754,204", 5), L("M610,346Q684,326 754,346", 5)], a: [220, 336], l: [30, 360, "s"], f: "Giant elastic spring protein linking myosin to the Z-disc, centering thick filaments and providing passive elasticity." },
      { id: "actin", name: "Actin (thin)", prims: [L("M146,162L394,162", 7), L("M146,244L394,244", 7), L("M146,312L394,312", 7), L("M146,392L394,392", 7), L("M506,162L754,162", 7), L("M506,244L754,244", 7), L("M506,312L754,312", 7), L("M506,392L754,392", 7)], a: [260, 162], l: [30, 155, "s"], f: "Helical thin filaments carrying tropomyosin and troponin. Ca2+ binding troponin-C exposes myosin binding sites." },
      { id: "myosin", name: "Myosin (thick)", prims: [L("M290,204L610,204", 16), L("M290,278L610,278", 16), L("M290,346L610,346", 16)], a: [560, 278], l: [870, 275, "e"], f: "Bundled thick filaments whose ATPase heads pull actin inward during the sliding-filament cross-bridge cycle." },
      { id: "xbridge", name: "Myosin cross-bridges", prims: [C(322, 186, 6), C(356, 186, 6), C(322, 224, 6), C(544, 186, 6), C(578, 186, 6), C(544, 326, 6)], a: [578, 186], l: [870, 175, "e"], f: "Globular myosin heads binding actin using ATP hydrolysis. Without ATP after death, cross-bridges stay locked (rigor mortis)." }
    ], pins: [] };
  }
  function alveolusView() {
    return { id: "alveolus", subj: "phys", title: "Pulmonary alveolus and gas exchange", vb: [900, 560], ground: -50, bones: [
      { id: "bronch", name: "Terminal bronchiole", prims: [P(poly([[180, 120], [280, 186], [250, 232], [148, 166]]))], a: [210, 172], l: [30, 110, "s"], f: "Conducting airway delivering inspired air into the respiratory bronchioles and alveolar sacs." },
      { id: "alvsac", name: "Alveolar lumen", prims: [C(388, 250, 134)], a: [388, 230], l: [400, 48, "m"], f: "Thin-walled air space providing huge surface area (~100x body surface) for O2 and CO2 diffusion." },
      { id: "surf", name: "Surfactant film", prims: [C(388, 250, 118)], a: [304, 172], l: [30, 195, "s"], f: "Dipalmitoylphosphatidylcholine (DPPC) lipid layer reducing alveolar surface tension to prevent collapse (atelectasis)." },
      { id: "type1", name: "Type I pneumocyte", prims: [P("M264,296Q304,376 410,382L410,368Q314,362 276,290Z")], a: [326, 356], l: [30, 380, "s"], f: "Extremely thin squamous epithelial cell covering ~95% of alveolar area to keep the diffusion distance minimal." },
      { id: "type2", name: "Type II pneumocyte", prims: [C(474, 162, 20)], a: [474, 162], l: [580, 52, "m"], f: "Cuboidal septal cell secreting pulmonary surfactant and acting as the stem cell that repairs damaged Type I cells." },
      { id: "macro", name: "Alveolar macrophage", prims: [E(348, 266, 22, 17, 15)], a: [348, 266], l: [30, 290, "s"], f: "Mobile phagocyte patrolling the alveolar surface to engulf inhaled dust, bacteria, and cellular debris." },
      { id: "cap", name: "Pulmonary capillary", prims: [P("M558,64Q642,248 564,492L616,492Q698,248 614,64Z")], a: [626, 210], l: [870, 155, "e"], f: "Dense capillary network wrapping the alveolus; brings deoxygenated blood from the right ventricle for gas exchange." },
      { id: "rbc", name: "Red blood cells", prims: [E(598, 154, 15, 9, -20), E(622, 250, 15, 9, 10), E(610, 348, 15, 9, 25)], a: [622, 250], l: [870, 265, "e"], f: "Erythrocytes take up O2 onto haemoglobin and offload CO2 across the alveolar-capillary barrier in <0.75 seconds." },
      { id: "respmem", name: "Respiratory membrane", prims: [L("M520,204Q542,250 520,296", 10)], a: [528, 250], l: [870, 375, "e"], f: "Ultra-thin (~0.5 um) gas-exchange barrier: surfactant + Type I epithelium + fused basement membrane + capillary endothelium." }
    ], pins: [] };
  }
  function cellView() {
    return { id: "cell", subj: "bioc", title: "Eukaryotic animal cell (ultrastructure)", vb: [900, 560], ground: -50, bones: [
      { id: "pm", name: "Plasma membrane", prims: [E(450, 280, 258, 198)], a: [236, 172], l: [30, 95, "s"], f: "Fluid-mosaic phospholipid bilayer with embedded channels, receptors, and cholesterol controlling selective transport." },
      { id: "cyto", name: "Cytoplasm (cytosol)", prims: [E(450, 280, 244, 184)], a: [624, 384], l: [870, 445, "e"], f: "Aqueous intracellular gel suspending organelles; site of glycolysis, pentose phosphate pathway, and fatty acid synthesis." },
      { id: "nuc", name: "Nucleus", prims: [C(410, 266, 76)], a: [368, 204], l: [30, 185, "s"], f: "Double-membrane organelle containing linear chromatin (DNA + histones). Site of DNA replication and mRNA transcription." },
      { id: "nucleolus", name: "Nucleolus", prims: [C(422, 272, 22)], a: [422, 272], l: [360, 42, "m"], f: "Dense non-membranous region inside the nucleus where ribosomal RNA (rRNA) is transcribed and ribosome subunits assemble." },
      { id: "rer", name: "Rough ER", prims: [P("M296,240Q260,294 316,356L336,342Q290,292 318,252Z"), P("M264,230Q226,294 286,368L304,356Q252,294 284,242Z")], a: [274, 300], l: [30, 285, "s"], f: "Rough endoplasmic reticulum: ribosome-studded cisternae synthesising secreted, membrane, and lysosomal proteins." },
      { id: "ser", name: "Smooth ER", prims: [P("M344,366Q378,396 424,378L416,360Q378,374 358,350Z")], a: [384, 380], l: [320, 520, "m"], f: "Smooth endoplasmic reticulum: synthesises lipids and steroid hormones, stores Ca2+ in muscle, and detoxifies drugs in hepatocytes." },
      { id: "golgi", name: "Golgi apparatus", prims: [P(rr(490, 324, 96, 14, 7)), P(rr(500, 344, 84, 14, 7)), P(rr(512, 364, 68, 13, 6))], a: [544, 350], l: [870, 355, "e"], f: "Stacked cisternae modifying, glycosylating, sorting, and packaging proteins into secretory or lysosomal vesicles." },
      { id: "mito", name: "Mitochondrion", prims: [E(584, 214, 46, 22, -25), E(490, 146, 40, 18, 12)], a: [584, 214], l: [870, 140, "e"], f: "Powerhouse of the cell: double-membrane organelle carrying the TCA cycle, beta-oxidation, and oxidative phosphorylation (ATP)." },
      { id: "lyso", name: "Lysosome", prims: [C(596, 302, 22)], a: [596, 302], l: [870, 260, "e"], f: "Acidic vesicle loaded with hydrolytic enzymes (proteases, lipases, nucleases) for intracellular digestion and autophagy." },
      { id: "centro", name: "Centrosome", prims: [P(rr(506, 232, 26, 12, 3)), P(rr(514, 218, 12, 26, 3))], a: [518, 232], l: [580, 42, "m"], f: "Microtubule-organising centre containing paired centrioles that organise the mitotic spindle poles during cell division." }
    ], pins: [] };
  }
  function virusView() {
    var spikes = [];
    for (var i = 0; i < 12; i++) {
      var th = (2 * Math.PI * i) / 12;
      var x1 = 450 + 148 * Math.cos(th), y1 = 280 + 148 * Math.sin(th);
      var x2 = 450 + 188 * Math.cos(th), y2 = 280 + 188 * Math.sin(th);
      spikes.push(L("M" + f1(x1) + "," + f1(y1) + "L" + f1(x2) + "," + f1(y2), 7), C(x2, y2, 10));
    }
    return { id: "virus", subj: "micro", title: "Enveloped virus structure (virion)", vb: [900, 560], ground: -50, bones: [
      { id: "spikes", name: "Glycoprotein spikes", prims: spikes, a: [638, 280], l: [870, 200, "e"], f: "Viral attachment peplomers (e.g. rabies G protein, influenza HA/NA) that bind host receptors and elicit neutralising antibodies." },
      { id: "env", name: "Lipid envelope", prims: [C(450, 280, 148)], a: [338, 184], l: [30, 130, "s"], f: "Host-derived phospholipid bilayer acquired by budding. Sensitive to detergents, alcohol, ether, drying, and heat." },
      { id: "matrix", name: "Matrix protein (M)", prims: [C(450, 280, 122)], a: [344, 240], l: [30, 230, "s"], f: "Structural shell lining the inside of the viral envelope that bridges envelope spikes to the inner nucleocapsid." },
      { id: "capsid", name: "Nucleocapsid", prims: [P(poly([[386, 204], [514, 204], [556, 280], [514, 356], [386, 356], [344, 280]]))], a: [364, 326], l: [30, 350, "s"], f: "Repeating protein capsomers protecting the viral genome; arranged with icosahedral or helical symmetry." },
      { id: "genome", name: "Viral genome", prims: [L("M398,274Q424,234 450,274T502,274", 9), L("M402,298Q428,258 454,298T502,298", 9)], a: [450, 274], l: [450, 48, "m"], f: "Either RNA or DNA (never both in a virion), single- or double-stranded, encoding structural proteins and replication enzymes." },
      { id: "poly", name: "Viral polymerase", prims: [C(474, 322, 16), C(416, 248, 14)], a: [474, 322], l: [870, 340, "e"], f: "Polymerase packaged inside negative-sense RNA viruses (like rabies) or retroviruses (reverse transcriptase) to start host replication." }
    ], pins: [] };
  }
  function antibodyView() {
    return { id: "antibody", subj: "micro", title: "Immunoglobulin G (IgG antibody) structure", vb: [900, 560], ground: -50, bones: [
      { id: "heavy", name: "Heavy (H) chains", prims: [L("M426,488L426,282L292,148", 24), L("M474,488L474,282L608,148", 24)], a: [426, 404], l: [30, 420, "s"], f: "Two identical heavy polypeptide chains (~50 kDa each) defining the Ig class (gamma for IgG, mu for IgM, alpha for IgA)." },
      { id: "light", name: "Light (L) chains", prims: [L("M346,274L244,174", 20), L("M554,274L656,174", 20)], a: [294, 224], l: [30, 240, "s"], f: "Two shorter chains (kappa or lambda, ~25 kDa) covalently linked to the heavy-chain arms; both chains help bind antigen." },
      { id: "ss", name: "Disulphide bonds", prims: [L("M426,306L474,306", 7), L("M426,336L474,336", 7), L("M312,216L342,248", 6), L("M588,216L558,248", 6)], a: [450, 306], l: [870, 310, "e"], f: "Covalent -S-S- bridges holding the two heavy chains and heavy-light pairs together in a stable Y-shape." },
      { id: "hinge", name: "Hinge region", prims: [E(450, 286, 42, 16)], a: [450, 286], l: [30, 320, "s"], f: "Flexible proline-rich segment letting the two Fab arms swing independently to bind variably spaced epitopes." },
      { id: "fc", name: "Constant (Fc) region", prims: [P(rr(406, 356, 88, 138, 10))], a: [450, 430], l: [870, 430, "e"], f: "Crystallisable tail mediating effector functions: complement activation, phagocyte opsonisation (Fc receptors), and colostral transfer." },
      { id: "var", name: "Variable (VH / VL)", prims: [C(292, 148, 18), C(244, 174, 16), C(608, 148, 18), C(656, 174, 16)], a: [608, 148], l: [870, 120, "e"], f: "Hypervariable N-terminal domains unique to each B-cell clone that create specificity for a single epitope." },
      { id: "paratope", name: "Antigen-binding (Fab)", prims: [P(poly([[212, 148], [268, 92], [316, 122], [254, 184]])), P(poly([[688, 148], [632, 92], [584, 122], [646, 184]]))], a: [262, 122], l: [30, 100, "s"], f: "Each IgG monomer has two identical antigen-binding pockets (paratopes) formed jointly by VH and VL." }
    ], pins: [] };
  }
  function fasciolaView() {
    return { id: "fasciola", subj: "para", title: "Adult Fasciola hepatica (liver fluke)", vb: [900, 560], ground: -50, bones: [
      { id: "teg", name: "Tegument & spines", prims: [P("M450,58L486,104Q566,118 574,230Q572,410 450,504Q328,410 326,230Q334,118 414,104Z")], a: [564, 210], l: [870, 140, "e"], f: "Leaf-shaped dorsoventrally flattened trematode (~2-3 cm) with cephalic cone and backwards-pointing tegument spines." },
      { id: "vit", name: "Vitelline glands", prims: [L("M348,184Q340,330 426,464", 14), L("M552,184Q560,330 474,464", 14)], a: [348, 330], l: [30, 320, "s"], f: "Extensive lateral yolk glands producing shell material and nutrients for the operculated eggs." },
      { id: "caeca", name: "Intestinal caeca", prims: [L("M442,102L404,160L388,410", 8), L("M458,102L496,160L512,410", 8)], a: [396, 260], l: [30, 235, "s"], f: "Blind-ending highly branched gut digesting host blood and bile-duct epithelium (no anus)." },
      { id: "oral", name: "Oral sucker & pharynx", prims: [C(450, 74, 15), E(450, 96, 10, 8)], a: [450, 74], l: [450, 32, "m"], f: "Anterior muscular attachment ring around the mouth at the tip of the cephalic cone." },
      { id: "ventral", name: "Ventral sucker", prims: [C(450, 134, 19)], a: [450, 134], l: [30, 130, "s"], f: "Strong cup-like holdfast sucker (acetabulum) behind the cephalic cone anchoring the fluke inside host bile ducts." },
      { id: "cirrus", name: "Genital pore & cirrus", prims: [E(450, 108, 12, 7)], a: [450, 108], l: [870, 75, "e"], f: "Located just anterior to the ventral sucker; Fasciola is hermaphroditic." },
      { id: "uterus", name: "Coiled uterus", prims: [P("M420,162Q480,176 426,204Q482,226 436,246L460,246Q498,218 440,192Q488,168 450,154Z")], a: [452, 200], l: [870, 240, "e"], f: "Coiled tube behind the ventral sucker packed with golden-brown operculated eggs." },
      { id: "ovary", name: "Branched ovary", prims: [L("M486,258L524,248M504,254L514,282", 8)], a: [514, 266], l: [870, 325, "e"], f: "Single dendritic (branched) ovary lying anterior to the testes on one side." },
      { id: "testes", name: "Branched testes", prims: [P("M404,286Q450,270 496,304Q494,352 450,356Q406,352 404,286Z"), P("M406,368Q450,356 494,388Q492,438 450,444Q408,438 406,368Z")], a: [450, 404], l: [30, 430, "s"], f: "Tandem anterior and posterior dendritic testes occupying the central middle third of the fluke body." }
    ], pins: [] };
  }
  function tickView() {
    var legs = [
      L("M374,174L282,118L228,74", 10), L("M362,228L252,208L190,174", 10),
      L("M362,292L252,306L186,352", 10), L("M376,352L276,408L216,472", 10),
      L("M526,174L618,118L672,74", 10), L("M538,228L648,208L710,174", 10),
      L("M538,292L648,306L714,352", 10), L("M524,352L624,408L684,472", 10)
    ];
    return { id: "tick", subj: "para", title: "Hard tick (Ixodid) morphology (dorsal view)", vb: [900, 560], ground: -50, bones: [
      { id: "body", name: "Alloscutum", prims: [E(450, 304, 118, 162)], a: [450, 380], l: [30, 430, "s"], f: "Elastic leathery posterior body in female hard ticks that expands massively during blood engorgement." },
      { id: "scutum", name: "Scutum (shield)", prims: [P("M376,162Q450,144 524,162Q538,248 450,276Q362,248 376,162Z")], a: [450, 212], l: [870, 210, "e"], f: "Hard chitinous dorsal shield. Covers only the anterior third in females (allowing expansion) and the entire dorsum in males." },
      { id: "eyes", name: "Scutal eyes", prims: [C(374, 200, 8), C(526, 200, 8)], a: [526, 200], l: [870, 125, "e"], f: "Present on the lateral edges of the scutum in Rhipicephalus, Hyalomma, and Amblyomma; absent in Ixodes and Haemaphysalis." },
      { id: "festoons", name: "Festoons", prims: [C(392, 452, 10), C(416, 462, 10), C(450, 466, 10), C(484, 462, 10), C(508, 452, 10)], a: [450, 466], l: [450, 526, "m"], f: "Uniform rectangular notches along the posterior body edge seen in Rhipicephalus, Dermacentor, and Amblyomma (absent in Boophilus/Ixodes)." },
      { id: "basis", name: "Basis capituli", prims: [P(poly([[406, 118], [494, 118], [486, 152], [414, 152]]))], a: [414, 134], l: [30, 120, "s"], f: "Hexagonal, rectangular, or triangular base of the mouthparts; its dorsal shape helps identify hard tick genera." },
      { id: "palps", name: "Palps (pedipalps)", prims: [L("M414,118L398,66", 12), L("M486,118L502,66", 12)], a: [400, 76], l: [30, 56, "s"], f: "Four-segmented sensory feelers flanking the piercing mouthparts (long in Hyalomma/Ixodes, short in Rhipicephalus)." },
      { id: "hypo", name: "Hypostome & chelicerae", prims: [P(rr(440, 56, 20, 64, 8))], a: [450, 70], l: [635, 42, "m"], f: "Cutting chelicerae pierce skin while the barbed hypostome anchors the tick tightly and feeds blood (transmitting Babesia, Theileria, Anaplasma)." },
      { id: "legs", name: "4 pairs of legs", prims: legs, a: [648, 306], l: [870, 345, "e"], f: "Adults and nymphs possess 4 pairs of 6-segmented legs; newly hatched larvae (seed ticks) have only 3 pairs." }
    ], pins: [] };
  }
  function spermView() {
    return { id: "sperm", subj: "gyn", title: "Bull spermatozoon (structure)", vb: [900, 560], ground: -50, bones: [
      { id: "head", name: "Head & nucleus", prims: [E(198, 280, 92, 54)], a: [198, 280], l: [200, 105, "m"], f: "Paddle-shaped head packed with tightly condensed protamine-bound haploid paternal DNA (X or Y chromosome)." },
      { id: "acrosome", name: "Acrosomal cap", prims: [P("M106,280Q110,224 202,226L202,334Q110,336 106,280Z")], a: [132, 260], l: [30, 185, "s"], f: "Golgi-derived enzyme cap holding hyaluronidase and acrosin released during the acrosome reaction to penetrate the oocyte zona pellucida." },
      { id: "postac", name: "Post-acrosomal cap", prims: [P("M202,226Q268,232 288,280Q268,328 202,334Z")], a: [244, 306], l: [30, 390, "s"], f: "Plasma membrane region at the back of the head that fuses directly with the oocyte membrane at fertilisation." },
      { id: "neck", name: "Neck (centriole)", prims: [P(rr(288, 264, 24, 32, 6))], a: [300, 268], l: [300, 440, "m"], f: "Flexible connecting piece anchoring the head to the flagellum and contributing the proximal centriole for first zygotic cleavage." },
      { id: "midpiece", name: "Midpiece", prims: [P(rr(312, 262, 166, 36, 10))], a: [396, 280], l: [410, 105, "m"], f: "Helical mitochondrial sheath generating ATP via oxidative phosphorylation and glycolysis to power flagellar motility." },
      { id: "annulus", name: "Annulus", prims: [L("M478,256L478,304", 10)], a: [478, 260], l: [520, 435, "m"], f: "Jensen's ring: dense fibrous ring separating the midpiece from the principal piece and holding mitochondria in place." },
      { id: "principal", name: "Principal piece", prims: [L("M482,280L726,280", 13)], a: [610, 280], l: [635, 105, "m"], f: "Longest segment of the flagellum surrounded by a fibrous sheath around the 9+2 microtubule axoneme." },
      { id: "endpiece", name: "End piece", prims: [L("M726,280L838,280", 6)], a: [792, 280], l: [870, 370, "e"], f: "Terminal naked axoneme (9 outer doublets + 2 central singlet microtubules driven by dynein ATPase) producing whip-like propulsion." }
    ], pins: [] };
  }
  function udderView() {
    return { id: "udder", subj: "lpm", title: "Bovine udder quarter and teat (sagittal view)", vb: [900, 560], ground: -50, bones: [
      { id: "quarter", name: "Mammary quarter", prims: [P("M240,80L660,80Q676,304 510,360L480,366L420,366L390,360Q224,304 240,80Z")], a: [630, 180], l: [870, 130, "e"], f: "Cow udder has four anatomically separate quarters, each draining independently; rear quarters normally yield ~60% of milk." },
      { id: "lig", name: "Suspensory ligaments", prims: [L("M246,84Q250,248 334,322", 10), L("M654,84Q650,248 566,322", 10)], a: [256, 200], l: [30, 145, "s"], f: "Elastic median ligament (forming the intermammary groove) and fibrous lateral ligaments support the heavy udder." },
      { id: "alveoli", name: "Secretory alveoli", prims: [C(350, 148, 22), C(400, 134, 22), C(450, 148, 22), C(500, 134, 22), C(550, 148, 22)], a: [400, 134], l: [450, 42, "m"], f: "Grapelike clusters of lactocytes synthesising milk, wrapped by basket-like myoepithelial cells that contract under oxytocin." },
      { id: "ducts", name: "Lactiferous ducts", prims: [L("M350,170L424,254", 8), L("M450,170L450,254", 8), L("M550,170L476,254", 8)], a: [386, 212], l: [30, 225, "s"], f: "Branching collecting channels carrying milk down from the secretory lobules into the gland cistern." },
      { id: "gcistern", name: "Gland cistern", prims: [P("M386,254L514,254Q510,336 474,352L426,352Q390,336 386,254Z")], a: [420, 304], l: [30, 305, "s"], f: "Lactiferous sinus holding ~200-400 mL of milk above the teat; site where intramammary infusions distribute during mastitis treatment." },
      { id: "annular", name: "Annular fold", prims: [L("M416,354L436,354", 8), L("M464,354L484,354", 8)], a: [484, 354], l: [870, 265, "e"], f: "Circular mucosal ridge marking the junction between the gland cistern above and the teat cistern below." },
      { id: "tcistern", name: "Teat cistern", prims: [P(rr(424, 360, 52, 102, 12))], a: [450, 412], l: [30, 415, "s"], f: "Tubular cavity inside the teat holding milk ready for milking or suckling." },
      { id: "rosette", name: "Furstenberg's rosette", prims: [E(450, 464, 24, 9)], a: [450, 464], l: [870, 375, "e"], f: "Radiating folds of mucosa at the upper end of the streak canal rich in leukocytes acting as an innate immune barrier against mastitis." },
      { id: "canal", name: "Teat canal & sphincter", prims: [L("M450,472L450,516", 11)], a: [450, 496], l: [870, 470, "e"], f: "Streak canal (~8-12 mm long) lined with keratin and closed by smooth muscle sphincter between milkings to block bacteria." }
    ], pins: [] };
  }
  EXTRA.push(heartView, nephronView, cowTractView, skullView, eyeView, equineFootView, synapseView, sarcomereView, alveolusView, cellView, virusView, antibodyView, fasciolaView, tickView, spermView, udderView);

  /* ================= ENGINE ================= */
  var VIEWS = {}, VORDER = ["whole", "fore", "hind"], root, st = { v: "whole", mode: "learn", pins: true, sel: null, test: null };
  function views() {
    if (!VIEWS.whole) {
      VIEWS.whole = whole(); VIEWS.fore = fore(); VIEWS.hind = hind(); ["whole", "fore", "hind"].forEach(function (k) { VIEWS[k].subj = "anat"; });
      EXTRA.forEach(function (fn) { var v = fn(); VIEWS[v.id] = v; VORDER.push(v.id); });
    }
    return VIEWS;
  }
  function narrow() { return window.innerWidth < 700; }
  function V(id) { return views()[id]; }
  function prim(p, pass) {
    if (p.t === "l") return '<path class="' + pass + ' ln" d="' + p.d + '" ' + 'style="stroke-width:' + (pass === "o" ? p.w + 3.4 : p.w) + 'px"' + "/>";
    if (p.t === "c") return '<circle class="' + pass + '" cx="' + f1(p.x) + '" cy="' + f1(p.y) + '" r="' + f1(p.r) + '"/>';
    if (p.t === "e") return '<ellipse class="' + pass + '" cx="' + p.x + '" cy="' + p.y + '" rx="' + p.rx + '" ry="' + p.ry + '"' + (p.rot ? ' transform="rotate(' + p.rot + " " + p.x + " " + p.y + ')"' : "") + "/>";
    return '<path class="' + pass + '" d="' + p.d + '"/>';
  }
  function svg(v) {
    var o = "", labels = "", pins = "";
    v.bones.forEach(function (b) {
      o += '<g class="skB" data-b="' + b.id + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' + b.prims.map(function (p) { return prim(p, "o"); }).join("") + b.prims.map(function (p) { return prim(p, "f"); }).join("") + "</g>";
      if (st.mode === "learn" && b.l) {
        var an = b.l[2] === "s" ? "start" : (b.l[2] === "e" ? "end" : "middle"), lx = b.l[0], ly = b.l[1];
        var tx = b.a[0], ty = b.a[1], ex = lx + (an === "start" ? 0 : (an === "end" ? 0 : 0));
        labels += '<g class="skLb" data-b="' + b.id + '"><path class="skLd" d="M' + f1(an === "start" ? lx + b.name.length * 6.6 + 4 : (an === "end" ? lx - b.name.length * 6.6 - 4 : lx)) + "," + (an === "middle" ? (ly < 200 ? ly + 6 : ly - 14) : ly - 4) + "L" + f1(tx) + "," + f1(ty) + '"/><circle class="skLp" cx="' + f1(tx) + '" cy="' + f1(ty) + '" r="2.6"/><text x="' + lx + '" y="' + ly + '" text-anchor="' + an + '">' + esc(b.name) + "</text></g>";
      }
    });
    if (st.pins && st.mode !== "test") v.pins.forEach(function (p, i) { pins += '<g class="skPin" data-p="' + i + '" tabindex="0" role="button" aria-label="Landmark: ' + esc(p.n) + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="8"/><path d="M' + (p.x - 3.5) + "," + p.y + "h7M" + p.x + "," + (p.y - 3.5) + 'v7"/></g>'; });
    return '<svg class="skSvg" viewBox="0 0 ' + v.vb[0] + " " + v.vb[1] + '" role="img" aria-label="' + esc(v.title) + '">' + (v.ground > 0 ? '<line class="skGr" x1="10" x2="' + (v.vb[0] - 10) + '" y1="' + (v.ground + 4) + '" y2="' + (v.ground + 4) + '"/>' : "") + o + labels + pins + "</svg>";
  }
  function card() {
    var v = V(st.v);
    if (st.mode === "test") return testCard(v);
    if (st.sel && st.sel.p != null) { var p = v.pins[st.sel.p]; return '<div class="skInfo"><span class="skTag">Palpable landmark</span><h3>' + esc(p.n) + "</h3><p>" + esc(p.h) + "</p></div>"; }
    if (st.sel && st.sel.b) { var b = bone(v, st.sel.b); return '<div class="skInfo"><span class="skTag">' + esc(v.title) + "</span><h3>" + esc(b.name) + "</h3><p>" + esc(b.f) + "</p></div>"; }
    return '<div class="skInfo"><p class="meta">Tap any part to read about it.' + (v.pins.length && st.pins ? " The ringed + marks are landmarks you can feel on a live dog." : "") + (v.note ? " " + esc(v.note) : "") + "</p></div>";
  }
  function bone(v, id) { for (var i = 0; i < v.bones.length; i++) if (v.bones[i].id === id) return v.bones[i]; }

  /* ----- test mode ----- */
  function startTest() {
    var v = V(st.v), n = Math.min(10, v.bones.length);
    st.test = { ids: shuf(v.bones.map(function (b) { return b.id; })).slice(0, n), i: 0, score: 0, miss: [], done: false, lock: null };
  }
  function testCard(v) {
    var t = st.test; if (!t) { startTest(); t = st.test; }
    if (t.done) {
      return '<div class="skInfo"><span class="skTag">Test finished</span><h3>' + t.score + " / " + t.ids.length + "</h3>" + (t.miss.length ? "<p>Revise: " + t.miss.map(function (id) { return "<b>" + esc(bone(v, id).name) + "</b>"; }).join(", ") + ".</p>" : "<p>All correct. Nice.</p>") + '<div class="row"><button class="btn" type="button" data-act="again">Try again</button><button class="btn ghost" type="button" data-act="learn">Back to learning</button></div></div>';
    }
    var b = bone(v, t.ids[t.i]);
    return '<div class="skInfo"><span class="skTag">Question ' + (t.i + 1) + " of " + t.ids.length + " &middot; score " + t.score + "</span><h3>Tap the " + esc(b.name) + "</h3>" +
      (t.lock ? "<p>" + (t.lock.ok ? "Correct." : "Not quite. That was the " + esc(bone(v, t.lock.pick).name) + ". The " + esc(b.name) + " is highlighted.") + " " + esc(b.f) + '</p><div class="row"><button class="btn" type="button" data-act="next">' + (t.i + 1 < t.ids.length ? "Next" : "See result") + "</button></div>" : '<p class="meta">Labels are hidden. Tap the part in the picture.</p>') + "</div>";
  }

  /* ----- render ----- */
  function draw() {
    var v = V(st.v);
    var groups = {}, gl = [];
    VORDER.forEach(function (id) { var s = VIEWS[id].subj; if (!groups[s]) { groups[s] = []; gl.push(s); } groups[s].push(id); });
    if (typeof ORDER !== "undefined" && typeof SUBJECTS !== "undefined") gl.sort(function (a, b) { var ia = -1, ib = -1; SUBJECTS.forEach(function (x, i) { if (x.id === a) ia = i; if (x.id === b) ib = i; }); return ia - ib; });
    var tabs = '<select class="skSel" data-sel aria-label="Choose a diagram">' + gl.map(function (s) { return '<optgroup label="' + esc(typeof SUBJ !== "undefined" && SUBJ[s] ? SUBJ[s].name : s) + '">' + groups[s].map(function (id) { return '<option value="' + id + '"' + (id === st.v ? " selected" : "") + ">" + esc(VIEWS[id].title) + "</option>"; }).join("") + "</optgroup>"; }).join("") + "</select>";
    var modes = [["learn", "Labels on"], ["clean", "Labels off"], ["test", "Test me"]].map(function (m) { return '<button type="button" class="skMode' + (m[0] === st.mode ? " on" : "") + '" data-m="' + m[0] + '">' + m[1] + "</button>"; }).join("");
    root.innerHTML = '<div class="skBar"><div class="skTabs" role="tablist">' + tabs + '</div><div class="skTabs">' + modes + '</div>' + (v.pins.length ? '<label class="skChk"><input type="checkbox" data-pins ' + (st.pins ? "checked" : "") + "> Show palpable landmarks</label>" : "") + "</div>" +
      '<div class="card skFig v-' + v.id + '" id="skFig">' + svg(v) + "</div>" + '<div class="card" id="skCard" aria-live="polite">' + card() + "</div>" +
      '<p class="meta">These are simplified teaching diagrams, not exact drawings. Compare with your textbook, atlas and class notes.</p>';
    paint();
  }
  function paint() {
    var fig = root.querySelector("#skFig"); if (!fig) return;
    var t = st.test, v = V(st.v);
    [].forEach.call(fig.querySelectorAll(".skB"), function (g) {
      var id = g.getAttribute("data-b"), c = "skB";
      if (st.mode === "test" && t && t.lock) { if (id === t.ids[t.i]) c += " good"; else if (id === t.lock.pick) c += " bad"; }
      else if (st.mode !== "test" && st.sel && st.sel.b === id) c += " sel";
      g.setAttribute("class", c);
    });
    [].forEach.call(fig.querySelectorAll(".skLb"), function (g) { g.setAttribute("class", "skLb" + (st.sel && st.sel.b === g.getAttribute("data-b") ? " sel" : "")); });
    var cd = root.querySelector("#skCard"); if (cd) cd.innerHTML = card();
  }
  function onClick(e) {
    var a = e.target.closest("[data-act],[data-v],[data-m],.skB,.skPin,.skLb"); if (!a) return;
    if (a.dataset.v) { st.v = a.dataset.v; st.sel = null; st.test = null; history.replaceState(null, "", "#diagrams/" + st.v); return draw(); }
    if (a.dataset.m) { st.mode = a.dataset.m; st.sel = null; st.test = null; return draw(); }
    if (a.dataset.act) {
      var t = st.test;
      if (a.dataset.act === "again") { startTest(); return paint(); }
      if (a.dataset.act === "learn") { st.mode = "learn"; st.test = null; return draw(); }
      if (a.dataset.act === "next") { if (t.i + 1 >= t.ids.length) t.done = true; else { t.i++; } t.lock = null; return paint(); }
    }
    var gb = a.classList.contains("skLb") ? a.getAttribute("data-b") : (a.classList.contains("skB") ? a.getAttribute("data-b") : null);
    if (st.mode === "test") {
      var t2 = st.test; if (!t2 || t2.done || t2.lock || !a.classList.contains("skB")) return;
      var want = t2.ids[t2.i], ok = gb === want; t2.lock = { ok: ok, pick: gb }; if (ok) t2.score++; else if (t2.miss.indexOf(want) < 0) t2.miss.push(want);
      return paint();
    }
    if (a.classList.contains("skPin")) st.sel = { p: +a.getAttribute("data-p") }; else if (gb) st.sel = { b: gb };
    paint();
  }
  function onKey(e) { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".skB,.skPin")) { e.preventDefault(); onClick({ target: e.target }); } }
  function mount() {
    var main = document.getElementById("main"); if (!main || document.getElementById("page-diagrams")) return;
    var sec = document.createElement("section"); sec.className = "page"; sec.id = "page-diagrams";
    sec.innerHTML = '<h1>Diagrams</h1><p class="meta">Pick a subject diagram. Tap any part to read about it, then test yourself.</p><div id="skBody"></div>';
    main.appendChild(sec); root = sec.querySelector("#skBody");
    var nav = document.getElementById("nav");
    if (nav && !nav.querySelector('a[href="#diagrams"]')) { var a = document.createElement("a"); a.href = "#diagrams"; a.textContent = "Diagrams"; var m = nav.querySelector('a[href="#mock"]') || nav.querySelector('a[href="#quiz"]'); if (m && m.nextSibling) nav.insertBefore(a, m.nextSibling); else nav.appendChild(a); }
    var cta = document.querySelector("#page-home .cta");
    if (cta && !cta.querySelector('a[href="#diagrams"]')) { var b = document.createElement("a"); b.className = "btn ghost"; b.href = "#diagrams"; b.textContent = "Skeleton diagrams"; cta.appendChild(b); }
    var wasN = narrow(), rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (narrow() !== wasN) { wasN = narrow(); if (sec.classList.contains("active")) draw(); } }, 200); });
    root.addEventListener("click", onClick); root.addEventListener("keydown", onKey);
    root.addEventListener("change", function (e) { if (e.target.hasAttribute("data-sel")) { st.v = e.target.value; st.sel = null; st.test = null; try { history.replaceState(null, "", "#diagrams/" + st.v); } catch (x) {} return draw(); } if (e.target.hasAttribute("data-pins")) { st.pins = e.target.checked; draw(); } });
    if (typeof routes === "object") routes.diagrams = function (arg) { views(); if (arg && VORDER.indexOf(arg) > -1 && arg !== st.v) { st.v = arg; st.sel = null; st.test = null; } draw(); };
    if (location.hash.indexOf("#diagrams") === 0 && typeof route === "function") route();
  }
  window.VetNetDiagrams = { list: function () { var all = views(); return VORDER.map(function (id) { var v = all[id]; return { id: id, subj: v.subj, title: v.title, text: v.bones.map(function (b) { return b.name + ". " + (b.f || ""); }).join(" ") }; }); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();