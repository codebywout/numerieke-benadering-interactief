/* =====================================================================
   Hoofdstuk 3 · stap 2: Genormeerde ruimte en lengte (§3.2.1–3.2.3)
   ===================================================================== */
/* Drie paneeltjes: de afstand als lengte van het verschil, en wat er gebeurt bij verschuiven en verdubbelen. */
const normAfstandFig = () => {
  const T = (x, y, t, c, an = "middle", sz = 13, st = "") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ";font-size:" + sz + "px;font-weight:600;" + st + '">' + t + "</text>";
  const L = (a, b, c, w = 2, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  // vector van a naar b, met pijlpunt
  const pijl = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)) + "," + (b[1] - 9 * Math.sin(h + d)); return L(a, b, c) + '<polygon points="' + b.join(",") + " " + q(0.42) + " " + q(-0.42) + '" style="fill:' + c + '"/>'; };
  const stip = (a, c) => '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="4" style="fill:' + c + '"/>';
  const O = [24, 130], u = [60, 50], v = [130, 100];
  const paneel = (titel, onder, aria, g) => '<div style="flex:1 1 180px;min-width:0;max-width:260px;border:1px solid var(--line);border-radius:var(--radius);padding:8px;text-align:center"><div style="font-size:13px;font-weight:600">' + titel + '</div><svg viewBox="0 0 200 145" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:13px;color:var(--hot);font-weight:600">' + onder + "</div></div>";
  // 1: u, v en hun verschil
  const g1 = pijl(O, u, "var(--ink)") + pijl(O, v, "var(--accent)") + L(u, v, "var(--hot)", 3.5) + T(u[0] - 10, u[1], "u", "var(--ink)", "middle", 15, "font-style:italic") + T(v[0] + 11, v[1] + 4, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(108, 66, "u − v", "var(--hot)", "start");
  // 2: beide punten met dezelfde vector w verschoven
  const u2 = [u[0] + 55, u[1] - 25], v2 = [v[0] + 55, v[1] - 25];
  const g2 = L(u, v, "var(--hot)", 3.5) + L(u2, v2, "var(--hot)", 3.5) + pijl(u, u2, "var(--muted)") + pijl(v, v2, "var(--muted)") + stip(u, "var(--ink)") + stip(v, "var(--accent)") + stip(u2, "var(--ink)") + stip(v2, "var(--accent)")
    + T(u[0] - 11, u[1] + 4, "u", "var(--ink)", "middle", 15, "font-style:italic") + T(v[0] - 4, v[1] + 18, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(u2[0], u2[1] - 9, "u + w", "var(--ink)") + T(v2[0] - 9, v2[1] + 19, "v + w", "var(--accent)");
  // 3: beide vectoren dubbel zo lang (kleinere u en v, zodat 2u en 2v passen)
  const a = [46, 98], b = [80, 120], a2 = [2 * a[0] - O[0], 2 * a[1] - O[1]], b2 = [2 * b[0] - O[0], 2 * b[1] - O[1]];
  const g3 = pijl(O, a2, "var(--ink)") + pijl(O, b2, "var(--accent)") + L(a, b, "var(--hot)", 3.5) + L(a2, b2, "var(--hot)", 3.5) + stip(a, "var(--ink)") + stip(b, "var(--accent)")
    + T(a[0] - 11, a[1], "u", "var(--ink)", "middle", 15, "font-style:italic") + T(b[0] + 2, b[1] + 17, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(a2[0] - 16, a2[1] + 2, "2u", "var(--ink)") + T(b2[0] + 14, b2[1] + 4, "2v", "var(--accent)");
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:10px 0 14px">'
    + paneel("Lengte van het verschil", "ρ(u, v) = ‖u − v‖", "De afstand tussen u en v is de lengte van het verschil u min v", g1)
    + paneel("Verschuiven", "even lang", "u en v allebei over w verschoven: de afstand blijft gelijk", g2)
    + paneel("Verdubbelen", "dubbel zo lang", "u en v allebei met twee vermenigvuldigd: de afstand verdubbelt", g3) + "</div>";
};

/* Kleine figuur bij elk van de tien eisen van een vectorruimte (zelfde volgorde als de lijst). */
const vectorEisFig = (() => {
  const U = "var(--accent)", V = "var(--warm)", W = "var(--muted)", R = "var(--hot)", I = "var(--ink)";
  const T = (x, y, t, c = I, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:13px;font-weight:600">' + t + "</text>";
  const L = (a, b, c, w = 2.4, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  // pijl van a naar b; de lijn stopt in de pijlpunt
  const A = (a, b, c, dash = "") => {
    const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)).toFixed(1) + "," + (b[1] - 9 * Math.sin(h + d)).toFixed(1);
    return L(a, [b[0] - 6 * Math.cos(h), b[1] - 6 * Math.sin(h)], c, 2.4, dash) + '<polygon points="' + b.join(",") + " " + q(0.4) + " " + q(-0.4) + '" style="fill:' + c + '"/>';
  };
  const dot = (a) => '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="4" style="fill:var(--ink)"/>';
  // streepjes op een rechte, per eenheid
  const maat = (x0, y, n, e) => Array.from({ length: n + 1 }, (_, i) => L([x0 + i * e, y - 4], [x0 + i * e, y + 4], W, 1.2)).join("");
  const figs = [
    // 1
    ["u, v en hun som liggen alle drie in V", 190, 100, '<polygon points="8,92 150,92 184,8 42,8" style="fill:var(--accent);fill-opacity:.08;stroke:var(--muted);stroke-width:1"/>' + T(46, 23, "V", W)
      + A([32, 78], [102, 72], U) + A([102, 72], [150, 24], V) + A([32, 78], [150, 24], R) + T(70, 89, "u", U) + T(140, 58, "v", V) + T(80, 44, "u + v", R)],
    // 2: twee keer dezelfde drie pijlen, met een andere tussenstap
    ["links eerst v plus w, rechts eerst u plus v: hetzelfde eindpunt", 270, 112,
      [0, 140].map((dx, k) => { const O = [dx + 8, 78], P = [dx + 52, 84], Q = [dx + 96, 58], E = [dx + 114, 16];
        return A(O, P, U) + A(P, Q, V) + A(Q, E, W) + (k ? A(O, Q, I, "4 3") : A(P, E, I, "4 3")) + A(O, E, R) + T(dx + 28, 94, "u", U) + T(dx + 80, 84, "v", V) + T(dx + 117, 44, "w", W)
          + T(dx + 62, 108, k ? "(u + v) + w" : "u + (v + w)", I); }).join("") + T(132, 56, "=", I)],
    // 3
    ["de nulvector is een punt: erbij optellen verandert v niet", 230, 62, dot([16, 40]) + T(16, 58, "0") + T(36, 40, "+") + A([48, 48], [108, 18], V) + T(70, 24, "v", V) + T(128, 40, "=") + A([150, 48], [210, 18], V) + T(172, 24, "v", V)],
    // 4
    ["v heen en min v terug: je eindigt waar je begon", 190, 90, A([24, 66], [144, 18], V) + A([152, 30], [32, 78], U) + dot([24, 66]) + T(14, 62, "0") + T(72, 34, "v", V) + T(108, 68, "−v", U)],
    // 5
    ["parallellogram: eerst u dan v, of eerst v dan u, geeft dezelfde som", 190, 100, A([18, 78], [112, 78], U) + A([112, 78], [164, 20], V) + A([18, 78], [70, 20], V, "5 3") + A([70, 20], [164, 20], U, "5 3") + A([18, 78], [164, 20], R)
      + T(64, 94, "u", U) + T(148, 58, "v", V) + T(32, 46, "v", V) + T(114, 13, "u", U) + T(108, 63, "u + v", R)],
    // 6
    ["2 v ligt op dezelfde rechte als v en blijft in V", 190, 90, L([6, 84], [184, 6], W, 1.2, "4 4") + A([24, 76], [160, 16], R) + A([24, 76], [92, 46], V) + dot([24, 76]) + T(56, 48, "v", V) + T(136, 46, "2v", R)],
    // 7
    ["eerst maal 2, dan maal 3, is samen maal 6", 170, 100, [[1, V, "v"], [2, U, "2v"], [6, R, "3(2v) = 6v"]].map(([n, c, t], i) => { const y = 16 + 30 * i; return maat(10, y, n, 24) + A([10, y], [10 + 24 * n, y], c) + (i < 2 ? T(18 + 24 * n, y + 4, t, c, "start") : T(10 + 12 * n, y + 18, t, c)); }).join("")],
    // 8
    ["1 keer v is v zelf", 210, 62, A([14, 48], [84, 18], V) + T(36, 24, "1v", V) + T(104, 40, "=") + A([126, 48], [196, 18], V) + T(148, 24, "v", V)],
    // 9
    ["de hele driehoek van u, v en u plus v wordt dubbel zo groot", 260, 112, A([8, 88], [48, 88], U) + A([48, 88], [68, 58], V) + A([8, 88], [68, 58], R) + T(28, 104, "u", U) + T(68, 80, "v", V) + T(26, 66, "u+v", R)
      + T(90, 74, "×2 →", W) + A([118, 88], [198, 88], U) + A([198, 88], [238, 28], V) + A([118, 88], [238, 28], R) + T(158, 104, "2u", U) + T(236, 66, "2v", V) + T(160, 46, "2(u+v)", R)],
    // 10
    ["2 v en daarna 1 v is samen 3 v", 190, 86, maat(20, 30, 3, 46) + A([20, 30], [112, 30], U) + A([112, 30], [158, 30], V) + T(66, 18, "2v", U) + T(135, 18, "1v", V) + maat(20, 58, 3, 46) + A([20, 58], [158, 58], R) + T(89, 80, "(2 + 1)v = 3v", R)],
  ];
  return (i) => {
    const [aria, w, h, g] = figs[i];
    return '<svg viewBox="0 0 ' + w + " " + h + '" style="flex:none;box-sizing:content-box;width:' + w + "px;max-width:calc(100% - 16px);padding:6px 8px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)" + '" role="img" aria-label="' + aria + '">' + g + "</svg>";
  };
})();

/* (3.20): links de driehoek met zijden x, y en x − y, rechts de lengtes naast elkaar gelegd. */
const omgekeerdeDriehoekFig = () => {
  const T = (x, y, t, c, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:14px;font-weight:600">' + t + "</text>";
  const L = (x1, y1, x2, y2, c, w = 2.4) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ";stroke-width:" + w + '"/>';
  const pijl = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)) + "," + (b[1] - 9 * Math.sin(h + d)); return L(a[0], a[1], b[0], b[1], c) + '<polygon points="' + b.join(",") + " " + q(0.42) + " " + q(-0.42) + '" style="fill:' + c + '"/>'; };
  const O = [20, 120], x = [160, 40], y = [110, 118];
  const lx = Math.hypot(x[0] - O[0], x[1] - O[1]), ly = Math.hypot(y[0] - O[0], y[1] - O[1]), ld = Math.hypot(x[0] - y[0], x[1] - y[1]);
  let g = pijl(O, x, "var(--accent)") + pijl(O, y, "var(--warm)") + pijl(y, x, "var(--hot)") + T(78, 68, "x", "var(--accent)") + T(68, 137, "y", "var(--warm)") + T(150, 90, "x − y", "var(--hot)", "start");
  // de lengtes als balkjes vanaf dezelfde lijn
  const X0 = 230, balk = (y0, van, len, c) => L(X0 + van, y0, X0 + van + len, y0, c, 7);
  g += T(X0, 30, "‖x‖", "var(--accent)", "start") + balk(40, 0, lx, "var(--accent)") + T(X0, 68, "‖y‖", "var(--warm)", "start") + balk(78, 0, ly, "var(--warm)");
  g += balk(78, ly, lx - ly, "var(--muted)") + T(X0 + (ly + lx) / 2, 68, "verschil", "var(--muted)");
  g += T(X0, 108, "‖x − y‖", "var(--hot)", "start") + balk(118, ly, ld, "var(--hot)");
  [ly, lx].forEach((v) => { g += '<line x1="' + (X0 + v) + '" y1="32" x2="' + (X0 + v) + '" y2="126" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/>'; });
  return '<div style="max-width:440px;margin:8px auto 14px"><svg viewBox="0 0 440 145" width="100%" style="display:block" role="img" aria-label="Een driehoek met zijden x, y en x min y. Het verschil tussen de lengtes van x en y is korter dan de lengte van x min y">' + g + '</svg></div>';
};

/* Drie vectorruimten naast elkaar: telkens u, v en hun som. */
const drieRuimtenFig = () => {
  const T = (x, y, t, c, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:13px;font-weight:600">' + t + "</text>";
  const L = (a, b, c, w = 2.4, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  const A = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)).toFixed(1) + "," + (b[1] - 9 * Math.sin(h + d)).toFixed(1); return L(a, [b[0] - 6 * Math.cos(h), b[1] - 6 * Math.sin(h)], c) + '<polygon points="' + b.join(",") + " " + q(0.4) + " " + q(-0.4) + '" style="fill:' + c + '"/>'; };
  const paneel = (titel, onder, aria, g) => '<div style="flex:1 1 180px;min-width:0;max-width:260px;border:1px solid var(--line);border-radius:var(--radius);padding:8px;text-align:center"><div style="font-size:14px;font-weight:600">' + titel + '</div><svg viewBox="0 0 200 140" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:12px;color:var(--muted)">' + onder + "</div></div>";
  const U = "var(--accent)", V = "var(--warm)", R = "var(--hot)", M = "var(--muted)";
  // vlak: kop-staart
  const vlak = (O, a, b) => A(O, a, U) + A(a, b, V) + A(O, b, R);
  const g1 = L([20, 120], [190, 120], M, 1.2) + L([20, 120], [20, 8], M, 1.2) + vlak([20, 120], [105, 100], [160, 30]) + T(72, 124 - 22, "u", U) + T(148, 76, "v", V) + T(70, 62, "u + v", R);
  // complex vlak: elke component is een complex getal
  const g2 = L([10, 90], [192, 90], M, 1.2) + L([80, 8], [80, 134], M, 1.2) + T(190, 105, "Re", M, "end") + T(86, 17, "Im", M, "start") + vlak([80, 90], [160, 68], [128, 24]) + T(132, 90 - 6, "u", U) + T(156, 46, "v", V) + T(92, 50, "u + v", R);
  // functies: de som tel je punt per punt op
  const f = (x) => 0.35 + 0.2 * Math.sin(6 * x), h = (x) => 0.2 + 0.45 * x * x;
  const X = (x) => 20 + 165 * x, Y = (y) => 120 - 90 * y;
  const kromme = (fn, c) => '<polyline points="' + Array.from({ length: 61 }, (_, i) => X(i / 60).toFixed(1) + "," + Y(fn(i / 60)).toFixed(1)).join(" ") + '" style="fill:none;stroke:' + c + ';stroke-width:2.4"/>';
  const x0 = 0.7;
  const g3 = L([20, 120], [190, 120], M, 1.2) + L([20, 120], [20, 8], M, 1.2) + L([X(x0), 120], [X(x0), Y(f(x0) + h(x0))], M, 1.2, "4 3") + kromme(f, U) + kromme(h, V) + kromme((x) => f(x) + h(x), R)
    + [[f, U], [h, V], [(x) => f(x) + h(x), R]].map(([fn, c]) => '<circle cx="' + X(x0) + '" cy="' + Y(fn(x0)) + '" r="3.5" style="fill:' + c + '"/>').join("")
    + T(45, Y(f(0.15)) - 7, "f", U) + T(178, Y(h(1)) + 17, "g", V) + T(70, Y(f(0.3) + h(0.3)) - 8, "f + g", R) + T(20, 135, "a", M) + T(185, 135, "b", M);
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:10px 0 14px">'
    + paneel("ℝⁿ","","Twee reële vectoren en hun som", g1)
    + paneel("ℂⁿ","", "Een component van u, v en hun som in het complexe vlak", g2)
    + paneel("C[a, b]","","Twee continue functies f en g en hun som", g3) + "</div>";
};

/* Figuurtjes bij de twee voorwaarden van Stelling 3.2.2: verschuiven (0) en schalen (1). */
const normVoorwaardeFig = (i) => {
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:13px;font-weight:600">' + t + "</text>";
  const L = (a, b, c, w = 2.4, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  const A = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)).toFixed(1) + "," + (b[1] - 9 * Math.sin(h + d)).toFixed(1); return L(a, [b[0] - 6 * Math.cos(h), b[1] - 6 * Math.sin(h)], c, 1.8) + '<polygon points="' + b.join(",") + " " + q(0.4) + " " + q(-0.4) + '" style="fill:' + c + '"/>'; };
  const dot = (a, c = "var(--ink)") => '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="4.5" style="fill:' + c + '"/>';
  const U = "var(--accent)", V = "var(--warm)", R = "var(--hot)", M = "var(--muted)";
  let g, w, h, aria;
  if (i === 0) {
    const x = [24, 62], y = [96, 96], x2 = [134, 30], y2 = [206, 64];
    g = A(x, x2, M) + A(y, y2, M) + L(x, y, R, 3.5) + L(x2, y2, R, 3.5) + dot(x, U) + dot(y, V) + dot(x2, U) + dot(y2, V)
      + T(12, 66, "x", U) + T(98, 114, "y", V) + T(134, 18, "x + z", U) + T(228, 68, "y + z", V) + T(76, 36, "+z", M) + T(162, 94, "+z", M);
    w = 260; h = 120; aria = "x en y allebei over z verschoven: de afstand blijft even groot";
  } else {
    const O = [14, 106], x = [64, 62], y = [94, 92];
    const X2 = [2 * x[0] - O[0], 2 * x[1] - O[1]], Y2 = [2 * y[0] - O[0], 2 * y[1] - O[1]];
    g = A(O, X2, U) + A(O, Y2, V) + L(x, y, R, 3.5) + L(X2, Y2, R, 3.5) + dot(x, U) + dot(y, V) + dot(O)
      + T(12, 122, "0") + T(x[0] - 14, x[1], "x", U) + T(y[0] + 2, y[1] + 19, "y", V) + T(X2[0] - 20, X2[1] + 6, "2x", U) + T(Y2[0] + 14, Y2[1] + 4, "2y", V) + T(200, 40, "a = 2:", M) + T(208, 57, "dubbel zo lang", R);
    w = 260; h = 130; aria = "x en y allebei met twee vermenigvuldigd: de afstand wordt dubbel zo groot";
  }
  return '<svg viewBox="0 0 ' + w + " " + h + '" style="display:block;width:' + w + 'px;max-width:calc(100% - 16px);box-sizing:content-box;margin:6px 0 10px;padding:6px 8px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)" role="img" aria-label="' + aria + '">' + g + "</svg>";
};

/* Figuren bij de voorbeelden van genormeerde ruimten. */
const normVb = (() => {
  const U = "var(--accent)", V = "var(--warm)", R = "var(--hot)", M = "var(--muted)", I = "var(--ink)";
  const T = (x, y, t, c = I, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:13px;font-weight:600">' + t + "</text>";
  const L = (x1, y1, x2, y2, c, w = 2.4, dash = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  const C = (x, y, c, r = 4) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + c + '"/>';
  const FX = (x) => 24 + 260 * x, FY = (y) => 112 - 90 * y;
  const assen = (a = "a", b = "b") => L(FX(0), FY(0), FX(1.02), FY(0), M, 1.2) + L(FX(0), FY(0), FX(0), FY(1.1), M, 1.2) + T(FX(0), 128, a, M) + T(FX(1), 128, b, M);
  const pts = (f, van = 0, tot = 1) => Array.from({ length: 81 }, (_, i) => { const x = van + ((tot - van) * i) / 80; return FX(x).toFixed(1) + "," + FY(f(x)).toFixed(1); });
  const curve = (f, c, van, tot) => '<polyline points="' + pts(f, van, tot).join(" ") + '" style="fill:none;stroke:' + c + ';stroke-width:2.4"/>';
  const vlak = (f, van = 0, tot = 1) => '<polygon points="' + FX(van) + "," + FY(0) + " " + pts(f, van, tot).join(" ") + " " + FX(tot) + "," + FY(0) + '" style="fill:' + U + ';fill-opacity:.22"/>';
  const staven = (d, hoog) => d.map((v, i) => { const x = FX(0.07 + 0.1 * i), c = i === hoog ? R : U; return L(x, FY(0), x, FY(v), c, 4) + C(x, FY(v), c, 4.5) + T(x, 128, i + 1, M); }).join("") + T(FX(0.93), 106, "…", M);
  const f = (x) => 0.45 + 0.3 * Math.sin(7 * x) + 0.15 * x;
  const figs = {
    // 1: dezelfde vector (4, 3) drie keer, telkens met wat de norm meet in het dik
    koppels: () => {
      const e = 30, by = 122;
      const paneel = (x0, c, titel, uitkomst, dik) => {
        const P = (i, j) => [x0 + e * i, by - e * j];
        let g = "";
        for (let i = 0; i <= 4; i++) g += L(...P(i, 0), ...P(i, 3), M, 0.6, "2 3");
        for (let j = 0; j <= 3; j++) g += L(...P(0, j), ...P(4, j), M, 0.6, "2 3");
        g += L(...P(0, 0), ...P(4, 3), I, 1.8) + dik(P, c) + C(...P(0, 0), I) + C(...P(4, 3), I);
        g += T(x0 + 60, 16, titel, c) + T(x0 + 60, by + 22, "4", I) + T(x0 + 4 * e + 10, by - 40, "3", I) + T(x0 + 60, by + 44, uitkomst, c);
        return g;
      };
      const g = paneel(12, U, "maximumnorm", "‖x‖∞ = max(4, 3) = 4", (P, c) => L(...P(0, 0), ...P(4, 0), c, 6))
        + paneel(182, R, "2-norm", "‖x‖₂ = √(16 + 9) = 5", (P, c) => L(...P(0, 0), ...P(4, 3), c, 5))
        + paneel(352, V, "1-norm", "‖x‖₁ = 4 + 3 = 7", (P, c) => [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 2, 1], [2, 1, 3, 1], [3, 1, 3, 2], [3, 2, 4, 2], [4, 2, 4, 3]].map(([i, j, k, l]) => L(...P(i, j), ...P(k, l), c, 5)).join(""));
      return ["De vector (4, 3) drie keer: de maximumnorm neemt de langste zijde, 4; de 2-norm de rechte lijn, 5; de 1-norm de weg langs het rooster, 7", 500, 174, g];
    },
    // 2: begrensde functie met een sprong: het supremum wordt niet bereikt
    sup: () => ["begrensde functie met haar supremum", 300, 135, assen() + L(FX(0), FY(0.9), FX(1), FY(0.9), R, 1.6, "5 4") + curve((x) => 0.2 + 1.17 * x, U, 0, 0.6) + curve((x) => 0.55 - 0.3 * x, U, 0.6, 1)
      + '<circle cx="' + FX(0.6) + '" cy="' + FY(0.9) + '" r="4.5" style="fill:var(--surface);stroke:' + U + ';stroke-width:2"/>' + C(FX(0.6), FY(0.37), U, 4.5) + T(FX(0.98), FY(0.9) - 6, "sup |f|", R, "end")],
    // 3: continue functie: het maximum wordt bereikt
    max: () => { const x = 0.25; return ["continue functie met het maximum van |f|", 300, 135, assen() + curve(f, U) + L(FX(x), FY(0), FX(x), FY(f(x)), R, 3.5) + C(FX(x), FY(f(x)), R) + T(FX(x) + 8, FY(f(x)) - 4, "‖f‖ = max |f|", R, "start")]; },
    // 4: oppervlakte onder w |f|^p
    lp: () => ["de oppervlakte onder w keer |f| tot de macht p", 300, 135, assen() + vlak((x) => f(x) ** 2) + curve((x) => f(x) ** 2, U) + T(FX(0.27), FY(0.06), "oppervlakte", U) + T(FX(0.25), FY(f(0.25) ** 2) - 7, "w |f|ᵖ", U)],
    // 5: ook niet-continue functies
    lpAB: () => { const h = (x) => (x < 0.45 ? 0.3 + 0.5 * x : 0.85 - 0.6 * (x - 0.45)); return ["een functie met een sprong en de oppervlakte eronder", 300, 135, assen() + vlak(h, 0, 0.449) + vlak(h, 0.45, 1) + curve(h, U, 0, 0.449) + curve(h, U, 0.45, 1) + T(FX(0.5), FY(1.02), "een sprong mag", M)]; },
    // 6: begrensde rij
    linf: () => ["een begrensde rij met haar supremum", 300, 135, L(FX(0), FY(0), FX(1.02), FY(0), M, 1.2) + L(FX(0), FY(0.9), FX(1), FY(0.9), R, 1.6, "5 4") + staven([0.4, 0.7, 0.3, 0.9, 0.55, 0.8, 0.45, 0.65], 3) + T(FX(0.98), FY(0.9) - 6, "sup |xᵢ|", R, "end")],
    // 7: sommeerbare rij
    lpRij: () => ["een rij waarvan de termen snel klein worden", 300, 135, L(FX(0), FY(0), FX(1.02), FY(0), M, 1.2) + staven([0.95, 0.6, 0.4, 0.27, 0.18, 0.12, 0.08, 0.05], -1) + T(FX(0.65), FY(0.7), "de som van |xᵢ|ᵖ is eindig", U)],
    // 8: eenheidsbollen in het vlak
    bollen: () => ["de eenheidsbollen van de drie normen zijn in elkaar genest", 300, 170, L(30, 85, 180, 85, M, 1.2) + L(105, 10, 105, 160, M, 1.2)
      + '<rect x="45" y="25" width="120" height="120" style="fill:none;stroke:' + U + ';stroke-width:2.4"/><circle cx="105" cy="85" r="60" style="fill:none;stroke:' + R + ';stroke-width:2.4"/><polygon points="105,25 165,85 105,145 45,85" style="fill:none;stroke:' + V + ';stroke-width:2.4"/>'
      + T(195, 55, "‖x‖∞ = 1", U, "start") + T(195, 85, "‖x‖₂ = 1", R, "start") + T(195, 115, "‖x‖₁ = 1", V, "start")],
    // x^n: oppervlakte krimpt, maximum blijft 1
    machten: () => ["x tot de eerste, vierde en twintigste macht", 300, 135, assen("0", "1") + [[1, U], [4, V], [20, R]].map(([n, c]) => curve((x) => x ** n, c)).join("") + C(FX(1), FY(1), I) + T(FX(0.45), FY(0.62), "n = 1", U) + T(FX(0.72), FY(0.45), "n = 4", V) + T(FX(0.74), FY(0.05), "n = 20", R) + T(FX(0.98), FY(1.12), "max = 1", I, "end")],
  };
  return (naam) => {
    const [aria, w, h, g] = figs[naam]();
    return '<svg viewBox="0 0 ' + w + " " + h + '" style="display:block;width:' + w + 'px;max-width:calc(100% - 18px);box-sizing:content-box;margin:8px auto 18px;padding:6px 8px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)" role="img" aria-label="' + aria + '">' + g + "</svg>";
  };
})();

lessons.push({
  id: 'h3-norm', title: 'Norm en genormeerde ruimten',
  lead: 'Wat is een norm? Een lengte in een vectorruimte, vastgelegd door vier eisen. Elke norm geeft een afstand, maar niet elke afstand komt van een norm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een afstand kan je op elke verzameling definiëren, ook als je met de elementen niet kan rekenen. Een <b>norm</b> vraagt meer: je moet de elementen kunnen optellen en met een getal kunnen vermenigvuldigen. Je werkt dus in een vectorruimte.</p>
<p>Een norm \(\|\mathbf v\|\) is de <b>lengte</b> van één vector. Daaruit volgt meteen een afstand. De afstand tussen \(\mathbf u\) en \(\mathbf v\) is de lengte van hun verschil, zoals in het vlak:</p>
$$\rho(\mathbf u,\mathbf v)=\|\mathbf u-\mathbf v\|.$$
<p>Omgekeerd komt niet elke afstand van een norm. Een afstand die dat wel doet, heeft altijd deze twee eigenschappen:</p>
<ul><li><b>Verschuiven verandert niets:</b> \(\rho(\mathbf u+\mathbf w,\mathbf v+\mathbf w)=\rho(\mathbf u,\mathbf v)\).</li>
<li><b>Verdubbelen verdubbelt de afstand:</b> \(\rho(2\mathbf u,2\mathbf v)=2\,\rho(\mathbf u,\mathbf v)\).</li></ul>
${normAfstandFig()}
<p>Ontbreekt een van de twee, dan zit er geen norm achter de afstand. Neem de triviale afstand uit de vorige les. Die meet niet hoe ver twee punten uit elkaar liggen. Ze zegt alleen of ze verschillen: \(\rho(x,y)=0\) als \(x=y\), en \(\rho(x,y)=1\) als \(x\ne y\). Voor de getallen 1 en 3 is de gewone afstand \(|3-1|=2\), maar de triviale afstand is 1, want de getallen zijn verschillend. Verdubbel je ze, dan krijg je 2 en 6. Die zijn nog altijd verschillend, dus de triviale afstand blijft 1. Bij een afstand uit een norm zou ze verdubbeld zijn tot 2. De triviale afstand komt dus niet van een norm.</p>
<h2>Vectorruimten</h2>
<p>In de rest van het hoofdstuk is de ruimte \(V\) een vectorruimte, ook lineaire ruimte genoemd. We herhalen de definitie over een veld \(F\). In deze cursus is altijd \(F=\mathbb C\) of \(F=\mathbb R\).</p></div>`);
    add(root, B('definitie', ' 3.2.3: vectorruimte', tex`<p>Een <b>vectorruimte</b> \(V\) over het veld \(F\) is een verzameling elementen (vectoren) met een optelling en een scalaire vermenigvuldiging met elementen uit \(F\), die voldoen aan</p>
<ol><li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(\mathbf u+\mathbf v\in V\) voor alle \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(0)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(\mathbf u+(\mathbf v+\mathbf w)=(\mathbf u+\mathbf v)+\mathbf w\) voor alle \(\mathbf u,\mathbf v,\mathbf w\in V\);</span>${vectorEisFig(1)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>er is een \(\mathbf 0\in V\) met \(\mathbf 0+\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\);</span>${vectorEisFig(2)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>voor elke \(\mathbf v\in V\) is er een \(-\mathbf v\in V\) met \(\mathbf v+(-\mathbf v)=\mathbf 0\);</span>${vectorEisFig(3)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(\mathbf u+\mathbf v=\mathbf v+\mathbf u\) voor alle \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(4)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(f\mathbf v\in V\) voor alle \(f\in F\) en \(\mathbf v\in V\);</span>${vectorEisFig(5)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(f(g\mathbf v)=(fg)\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\);</span>${vectorEisFig(6)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(1\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\), met \(1\) het eenheidselement van \(F\);</span>${vectorEisFig(7)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\(f(\mathbf u+\mathbf v)=f\mathbf u+f\mathbf v\) voor alle \(f\in F\) en \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(8)}</div></li>
<li><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:4px 0 10px"><span>\((f+g)\mathbf v=f\mathbf v+g\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\).</span>${vectorEisFig(9)}</div></li></ol>`));
    add(root, tex`<div class="prose"><p>In hoofdstuk 2 zag je al twee vectorruimten, \(\mathbb C^m\) over \(\mathbb C\) en \(\mathbb R^m\) over \(\mathbb R\). Ook \(C[a,b]\) is een vectorruimte. De som van twee continue functies is continu, en een veelvoud van een continue functie ook. De nulvector is de nulfunctie. Vanaf nu noteren we elementen van een vectorruimte als vectoren, zoals \(\mathbf x\). Wat \(\mathbf x\) concreet is, hangt af van de ruimte. In \(\mathbb R^n\) is het een klassieke vector, in een functieruimte een functie.</p>
${drieRuimtenFig()}
<h2>Het begrip norm</h2></div>`);
    add(root, B('definitie', ' 3.2.4: norm en genormeerde ruimte', tex`<p>Een <b>norm</b> over de vectorruimte \(V\) is een functionaal van \(V\) naar \(\mathbb R\) waarvan de beelden \(\|\mathbf x\|\) voldoen aan</p>
$$\begin{aligned}&1.\ \ \|\mathbf x\|\ge0,\\&2.\ \ \|\mathbf x\|=0\ \text{als en slechts als}\ \mathbf x=\mathbf 0,\\&3.\ \ \|a\mathbf x\|=|a|\,\|\mathbf x\|,\\&4.\ \ \|\mathbf x+\mathbf y\|\le\|\mathbf x\|+\|\mathbf y\|.\end{aligned} \tag{3.19}$$
<p>Een vectorruimte met een norm heet een <b>genormeerde ruimte</b>.</p>`));
    add(root, tex`<div class="prose"><p>De eisen hebben elk een naam. De eerste twee samen zeggen dat de norm <b>positief definiet</b> is: een lengte is nooit negatief, en alleen de nulvector heeft lengte nul. De derde is de <b>homogeniteit</b>: maak je een vector \(a\) keer zo groot, dan wordt zijn lengte \(|a|\) keer zo groot. De vierde is de <b>driehoeksongelijkheid</b>: een zijde van een driehoek is nooit langer dan de andere twee samen.</p>
${omgekeerdeDriehoekFig()}

<h2>Verband met metrische ruimten</h2>
<p>De klassieke norm in het vlak geeft ook een afstand tussen punten. Dat geldt voor elke norm. Omgekeerd komt niet elke afstand van een norm.</p></div>`);
    add(root, B('stelling', ' 3.2.1', tex`<p>Als een vectorruimte genormeerd is, dan is ze ook metrisch. De functie</p>
$$\rho(\mathbf x,\mathbf y)=\|\mathbf x-\mathbf y\| \tag{3.21}$$
<p>voldoet aan de definitie van afstand.</p>`));
    add(root, P(tex`
<ol><li><b>Niet negatief.</b> Een norm is nooit negatief, dus \(\|\mathbf x-\mathbf y\|\ge0\).</li>
<li><b>Nul enkel bij gelijke punten.</b> \(\|\mathbf x-\mathbf y\|=0\) precies als \(\mathbf x-\mathbf y=\mathbf 0\), dus als \(\mathbf x=\mathbf y\).</li>
<li><b>Symmetrie.</b> \(\mathbf y-\mathbf x\) is het tegengestelde van \(\mathbf x-\mathbf y\). Met de homogeniteit is \(\|\mathbf y-\mathbf x\|=|-1|\,\|\mathbf x-\mathbf y\|=\|\mathbf x-\mathbf y\|\).</li>
<li><b>Driehoeksongelijkheid.</b> Voor elk derde punt \(\mathbf z\) moet gelden
$$\|\mathbf x-\mathbf y\|\le\|\mathbf x-\mathbf z\|+\|\mathbf z-\mathbf y\|. \tag{3.22}$$
Splits daarvoor de weg van \(\mathbf y\) naar \(\mathbf x\) op via \(\mathbf z\):
$$\mathbf x-\mathbf y=(\mathbf x-\mathbf z)+(\mathbf z-\mathbf y).$$
De driehoeksongelijkheid van de norm, toegepast op die twee termen, geeft meteen (3.22).</li></ol>`));
    add(root, tex`<div class="prose"><p>In een willekeurige metrische ruimte kan je niet altijd een norm vinden die via (3.21) bij de afstand past. De ruimte moet minstens een vectorruimte zijn, een metrische vectorruimte dus. En de afstand moet nog twee extra eigenschappen hebben.</p></div>`);
    add(root, B('stelling', ' 3.2.2', tex`<p>Een metrische vectorruimte kan genormeerd worden met een norm die voldoet aan (3.21), als en slechts als de afstand voldoet aan</p>
<ol><li>\(\rho(\mathbf x,\mathbf y)=\rho(\mathbf x+\mathbf z,\mathbf y+\mathbf z)\) voor alle \(\mathbf x,\mathbf y,\mathbf z\in V\);${normVoorwaardeFig(0)}</li>
<li>\(\rho(a\mathbf x,a\mathbf y)=a\,\rho(\mathbf x,\mathbf y)\) voor alle \(a\in\mathbb R^+\) en alle \(\mathbf x,\mathbf y\in V\).${normVoorwaardeFig(1)}</li></ol>`));
    add(root, tex`<div class="prose"><p>Een afstand met de eerste eigenschap heet <b>translatie-invariant</b> of supermetrisch. Een afstand met de tweede heet <b>homogeen</b>.</p></div>`);
    add(root, tex`<div class="prose"><p>Met Stelling 3.2.2 kan je nu nagaan of een afstand van een norm komt. Daarvoor moet er aan drie dingen voldaan zijn: je kan met de elementen rekenen (een vectorruimte), verschuiven verandert de afstand niet, en schalen schaalt de afstand mee. Faalt er één, dan is er geen norm. Bij de volgende vier afstanden gaat het mis.</p>
<ul><li><b>De chordale afstand.</b> Een koorde is nooit langer dan de middellijn van de bol. De afstand kan dus niet onbeperkt groeien. Bij een norm kan dat wel: maak \(x\) en \(y\) honderd keer groter, en hun afstand wordt ook honderd keer groter. De chordale afstand is dus niet homogeen.</li>
<li><b>De triviale afstand</b> (3.6). Die is 1 voor elke twee verschillende punten. Neem \(x=1\) en \(y=3\): \(\rho(1,3)=1\). Verdubbeld is dat \(\rho(2,6)=1\), terwijl homogeniteit \(2\) vraagt. Ze is niet homogeen.</li>
<li><b>De Silverman-afstand</b> (3.7). Hier zijn de punten verzamelingen. Je kan twee verzamelingen niet optellen of met een getal vermenigvuldigen zoals vectoren. Er is dus geen vectorruimte, en zonder vectorruimte kan er geen norm zijn.</li>
<li><b>De afstand</b>
$$\rho(x,y)=\frac{|x-y|}{1+|x-y|},\qquad x,y\in\mathbb R.$$
Verschuiven mag hier wel: alleen het verschil \(x-y\) telt, en dat verandert niet als je bij beide hetzelfde optelt. Ze is dus supermetrisch. Schalen gaat mis. Zo is \(\rho(0,1)=\tfrac12\), maar \(\rho(0,2)=\tfrac23\) en niet \(2\cdot\tfrac12=1\). De breuk blijft altijd onder 1, dus ze is niet homogeen.</li></ul>
<p>In een vectorruimte kan je veel normen en afstanden definiëren. Spreek je in een genormeerde ruimte over afstand, dan bedoel je altijd de afstand die via (3.21) bij de norm hoort. Die heet de <b>natuurlijke</b> of <b>geïnduceerde</b> afstand.</p>

<h2>Voorbeelden van genormeerde ruimten</h2>
<p>Hieronder staan de normen die je het vaakst tegenkomt. Eerst voor gewone vectoren, dan voor functies, dan voor rijen.</p>
<h3>1. Koppels van \(n\) getallen</h3>
<p>Neem \(\mathbf x=(x_1,\dots,x_n)\) in \(\mathbb R^n\) of \(\mathbb C^n\). De lineaire algebra toont aan dat de volgende drie uitdrukkingen normen zijn.</p>
<ul><li>De <b>maximumnorm</b> (of \(\infty\)-norm) kijkt enkel naar de grootste component:</p>
$$\|\mathbf x\|_\infty=\max\{|x_1|,|x_2|,\dots,|x_n|\}. \tag{3.23}$$</li>
<li>De <b>1-norm</b> telt alle componenten op. Ze heet ook de Manhattan-norm, omdat je zo de afstand meet in een stad met een rechthoekig stratenplan:</p>
$$\|\mathbf x\|_1=|x_1|+|x_2|+\dots+|x_n|. \tag{3.24}$$</li>
<li>De <b>\(p\)-norm</b>, met \(p\ge1\), bevat de vorige. Voor \(p=1\) krijg je de 1-norm, voor \(p=2\) de gewone lengte en voor \(p\to\infty\) de maximumnorm:</p>
$$\|\mathbf x\|_p=\bigl(|x_1|^p+\dots+|x_n|^p\bigr)^{1/p}. \tag{3.25}$$</li></ul>
${normVb("koppels")}
<h3>2. Begrensde functies</h3>
<p>In \(B[a,b]\) is de norm van \(f\) het supremum \(\sup_{x\in[a,b]}|f(x)|\): de kleinste bovengrens van \(|f|\). Omdat \(f\) begrensd is, is dat een eindig getal. Een maximum hoeft er niet te zijn, zoals in de figuur, waar \(f\) de bovengrens net niet bereikt.</p>
<p>De eerste drie eisen volgen direct. Voor de driehoeksongelijkheid neem je een willekeurige \(x\in[a,b]\):</p>
$$|f(x)+g(x)|\le|f(x)|+|g(x)|\le\sup|f|+\sup|g|.$$
<p>Het rechterlid hangt niet van \(x\) af. Het is dus een bovengrens van \(|f+g|\) op heel \([a,b]\). Het supremum is de kleinste bovengrens, dus</p>
$$\sup|f+g|\le\sup|f|+\sup|g|.$$
${normVb("sup")}
<h3>3. Continue functies met de maximumnorm</h3>
<p>Een continue functie op \([a,b]\) bereikt haar bovengrens altijd. In \(C[a,b]\) mag je daarom maximum schrijven in plaats van supremum:</p>
$$\|f\|=\max_{x\in[a,b]}|f(x)|. \tag{3.26}$$
<p>Daarmee is meteen bewezen dat (3.11) een afstand is, wat in de vorige les nog openstond.</p>
${normVb("max")}
<h3>4. De \(L^p\)-norm van continue functies</h3>
<p>Hier telt niet alleen de grootste waarde, maar de functie over het hele interval. Je neemt de oppervlakte onder \(w\,|f|^p\) en daarvan de \(p\)-de machtswortel, met \(p\ge1\) en een gewicht \(w(x)\gt0\):</p>
$$\|f\|_p=\Bigl(\int_a^bw(x)\,|f(x)|^p\,\mathrm dx\Bigr)^{1/p}. \tag{3.27}$$
<p>Het moeilijke deel is de driehoeksongelijkheid \(\|f+g\|_p\le\|f\|_p+\|g\|_p\). Die heet de <b>ongelijkheid van Minkowski</b> en wordt in de analyse bewezen. Voor \(p=2\) volgt in de les over unitaire ruimten een eenvoudig bewijs.</p>
${normVb("lp")}
<h3>5. De ruimten \(L^p[a,b]\)</h3>
<p>Dezelfde formule werkt ook voor functies die niet continu zijn, bijvoorbeeld met een sprong. Daarbij hoort wel een afspraak. Stel dat \(f=0\) overal, en \(g=0\) overal behalve \(g(\tfrac12)=1\). Eén punt heeft geen oppervlakte, dus \(\|f-g\|_p=0\), hoewel \(f\ne g\). Bij een norm mag alleen de nulvector lengte nul hebben. Daarom tellen \(f\) en \(g\) als <b>dezelfde</b> functie. Algemeen geldt dat voor twee functies die alleen verschillen op een verzameling met maat nul: ze zijn “bijna overal” gelijk. Met \(w\equiv1\) en \(1\le p\lt\infty\) heet (3.27) de \(L^p\)-norm. Voor \(p=2\) spreek je van de kwadratische norm, met een ander gewicht van een gewogen \(L^p\)-norm.</p>
${normVb("lpAB")}
<h3>6. Begrensde rijen</h3>
<p>De ruimte \(l^\infty\) bevat alle rijen waarvan de termen niet onbeperkt groeien. De norm is de kleinste bovengrens van die termen:</p>
$$\|x\|_\infty=\sup_i|x_i|.$$
${normVb("linf")}
<h3>7. Sommeerbare rijen</h3>
<p>De ruimte \(l^p\) bevat de rijen waarvoor \(\sum|x_i|^p\) eindig is. De termen moeten dus snel genoeg naar nul gaan. De norm is</p>
$$\|x\|_p=\Bigl(\sum_{i=1}^\infty|x_i|^p\Bigr)^{1/p},\quad1\le p\lt\infty. \tag{3.28}$$
<p>De driehoeksongelijkheid is hier de discrete ongelijkheid van Minkowski.</p>
${normVb("lpRij")}
<h3>8. Eindige dimensie: alle normen zijn gelijkwaardig</h3>
<p>Neem nu een deelruimte met een eindige dimensie \(n\), bijvoorbeeld de veeltermen van graad hoogstens 2. Elke norm van hierboven is daar ook een norm.</p>
<p>Verschillende normen geven dezelfde vector een verschillende lengte. In eindige dimensie kunnen die lengtes toch nooit onbeperkt uit elkaar lopen: de ene is altijd hoogstens een vast aantal keer de andere. Dat aantal hangt niet af van de vector. Zulke normen heten <b>equivalent</b>, en de stelling van de <b>equivalentie van normen</b> zegt dat in eindige dimensie alle normen equivalent zijn.</p>
<p>In \(\mathbb R^2\) zie je dat zo:</p>
$$\|\mathbf x\|_\infty\le\|\mathbf x\|_2\le\|\mathbf x\|_1\le2\,\|\mathbf x\|_\infty.$$
<p>Lees dit van links naar rechts. De maximumnorm is de kleinste van de drie, de 1-norm de grootste. Maar de 1-norm is nooit meer dan twee keer de maximumnorm. Voor \(\mathbf x=(1,1)\) staat er \(1\le\sqrt2\le2\le2\). In \(\mathbb R^n\) wordt de factor 2 een factor \(n\).</p>
<p>Het gevolg: wordt een vector klein in de ene norm, dan wordt hij ook klein in de andere. Een rij die convergeert in de ene norm, convergeert dus in elke norm.</p>
<p>De figuur toont voor elke norm alle punten met lengte 1. De ruit ligt binnen de cirkel en de cirkel binnen het vierkant. Geen van de drie kan dus willekeurig ver van de andere afwijken.</p>
${normVb("bollen")}
<p><b>In oneindige dimensie geldt dit niet.</b> Neem de functies \(f_n(x)=x^n\) op \([0,1]\) en laat \(n\) groeien.</p>
<ul><li>De <b>hoogste waarde</b> blijft 1, want \(f_n(1)=1\). Dus \(\|f_n\|_\infty=1\).</li>
<li>De <b>oppervlakte</b> onder de grafiek wordt steeds kleiner. In de kwadratische norm is \(\|f_n\|_2=1/\sqrt{2n+1}\), en dat gaat naar 0.</li></ul>
<p>In de kwadratische norm gaat de rij dus naar de nulfunctie, in de maximumnorm niet. Geen enkele vaste factor kan die twee normen aan elkaar koppelen. De demo laat dit zien.</p>
${normVb("machten")}</div>`);
    add(root, tex`<div class="prose"><h2>Demo, wanneer ligt \(x^n\) dicht bij nul?</h2>
<p>Verhoog \(n\). De piek van \(x^n\) bij \(x=1\) wordt smaller, maar niet lager. Vanaf welke \(n\) is de norm kleiner dan \(0.1\)? Is dat voor \(\|\cdot\|_1\), \(\|\cdot\|_2\) en \(\|\cdot\|_\infty\) dezelfde \(n\)? Het kaartje van een norm wordt groen zodra ze onder \(0.1\) zit, en de knop eronder springt naar de eerste \(n\) waarvoor dat zo is.</p></div>`);
    {
      const { box, c, out } = DEMO.fig(root);
      const xs = linspace(0, 1, 301), arcering = linspace(0.005, 0.995, 80), ns = Array.from({ length: 60 }, (_, k) => k + 1);
      /* per norm: kleur, naam, waarde in functie van n, formule en de eerste n onder 0.1 */
      const normen = [['var(--warm)', '‖·‖₁', n => 1 / (n + 1), 'oppervlakte onder |xⁿ|', 10],
        ['var(--accent)', '‖·‖₂', n => 1 / Math.sqrt(2 * n + 1), 'wortel van de oppervlakte onder x²ⁿ', 50],
        ['var(--hot)', '‖·‖∞', () => 1, 'hoogste waarde', null]];
      box.insertAdjacentHTML('beforeend', '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">' + normen.map(([col, lab, , uitleg]) =>
        `<div data-kaart style="flex:1 1 170px;min-width:0;border:2px solid var(--line);border-top:5px solid ${col};border-radius:var(--radius);padding:8px 10px;font-size:14px"><b style="color:${col}">${lab}</b><div style="color:var(--muted);font-size:12px">${uitleg}</div><div data-waarde style="font-size:20px;font-weight:700;font-variant-numeric:tabular-nums"></div><div style="height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin:4px 0"><div data-balk style="height:100%;background:${col}"></div></div><div data-status style="color:var(--muted);margin-bottom:6px"></div><button type="button" class="pbtn" style="padding:3px 9px"></button></div>`).join('') + '</div>');
      const kaarten = [...box.lastElementChild.children];
      const draw = n => {
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [0, 1.1], xlabel: 'x', ylabel: 'xⁿ', height: 240, aria: 'grafiek van x tot de n met de oppervlakte eronder',
          series: [...arcering.map(x => ({ pts: [[x, 0], [x, Math.pow(x, n)]], color: 'color-mix(in srgb, var(--accent) 30%, transparent)', width: 2.5 })),
            { pts: xs.map(x => [x, Math.pow(x, n)]), color: 'var(--accent)', width: 2.4, label: `n = ${n}` },
            { pts: [[1, 1]], noLine: true, marker: true, r: 6, color: 'var(--hot)', label: 'maximum = 1' }] })}</div><div>${ui.plot({ x: [1, 60], y: [0, 1.1], xticks: [1, 10, 20, 30, 40, 50, 60], xlabel: 'n', ylabel: 'norm', height: 240, aria: 'drie normen in functie van n',
          series: [{ pts: [[1, 0.1], [60, 0.1]], color: 'var(--muted)', dash: '4 3', width: 1.4, label: 'grens 0.1' }, { pts: [[n, 0], [n, 1.1]], color: 'var(--muted)', dash: '5 4', width: 1.2 },
            ...normen.map(([col, lab, f]) => ({ pts: ns.map(k => [k, f(k)]), color: col, width: 2.2, label: lab })),
            ...normen.map(([col, , f]) => ({ pts: [[n, f(n)]], noLine: true, marker: true, r: 5, color: col }))] })}</div></div>`;
        kaarten.forEach((k, i) => {
          const [col, , f, , eerste] = normen[i], v = f(n), ok = v < 0.1;
          k.style.borderColor = ok ? 'var(--ok)' : 'var(--line)';
          k.style.borderTopColor = col;
          k.querySelector('[data-waarde]').textContent = nl(v, 4);
          k.querySelector('[data-balk]').style.width = 100 * v + '%';
          k.querySelector('[data-status]').textContent = ok ? '✓ kleiner dan 0.1' : 'nog niet kleiner dan 0.1';
          const knop = k.querySelector('button');
          knop.textContent = eerste ? 'eerste n: ' + eerste : 'bij geen enkele n';
          knop.disabled = !eerste;
        });
      };
      const sl = ui.slider(c, { label: 'n', min: 1, max: 60, step: 1, value: 4, fmt: v => String(v) }, draw);
      kaarten.forEach((k, i) => k.querySelector('button').addEventListener('click', () => DEMO.setSlider(sl, normen[i][4])));
      draw(4);
    }
    add(root, tex`<div class="prose"><p>In de kwadratische norm gaat \(x^n\) naar nul, in de maximumnorm niet: die blijft \(1\). In \(C[0,1]\) volgt uit convergentie in de ene norm dus geen convergentie in de andere. In eindige dimensie kan dat niet, want daar zijn alle normen equivalent.</p></div>`);
    ui.quiz(root, { q: 'Waarom komt ρ(x, y) = |x − y| / (1 + |x − y|) niet van een norm?',
      opts: ['Ze is niet translatie-invariant', 'Ze is niet homogeen: ρ(2x, 2y) ≠ 2ρ(x, y)', 'Ze voldoet niet aan de driehoeksongelijkheid'], correct: 1,
      why: 'Ze hangt enkel af van x − y, dus translatie-invariant is ze wel. Maar ze blijft altijd onder 1, dus ρ(ax, ay) = aρ(x, y) kan niet voor grote a. Volgens Stelling 3.2.2 komt ze dan niet van een norm.' });
  },
});
