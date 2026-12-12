/* =====================================================================
   Hoofdstuk 3 · stap 3: Beste benadering in een deelruimte (§3.2.4)
   ===================================================================== */
/* Figuur bij de inleiding: rond f raken een cirkel, een ruit en een vierkant elk hun rechte (vast, zonder achtergrond). */
const rakendeBollenFig = (root) => {
  const X = (x) => 80 + 36 * x, Y = (y) => 132 - 36 * y;
  const a = (-20 * Math.PI) / 180;
  /* straal waarbij de bol raakt, richting van de rechte en het raakstuk [t0, t1] op die rechte */
  const t2 = Math.cos(a) + Math.sin(a);
  const stappen = [
    { p: 2, r: Math.cos(-a) + Math.sin(-a), hoek: -20, t: [t2, t2], tekst: "cirkel: één punt" },
    { p: 1, r: 2, hoek: -45, t: [-Math.SQRT2, Math.SQRT2], tekst: "ruit: een hele zijde" },
    { p: Infinity, r: 1, hoek: 0, t: [0, 2], tekst: "vierkant: een hele zijde" },
  ];
  const panelen = stappen.map((st) => {
    const h = (st.hoek * Math.PI) / 180, P = (t) => [X(t * Math.cos(h)), Y(t * Math.sin(h))];
    const bol = ballPath(st.p, st.r, 1, 1).map((q, k) => (k ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join(" ") + "Z";
    const L = (u, v, stijl) => '<line x1="' + u[0] + '" y1="' + u[1] + '" x2="' + v[0] + '" y2="' + v[1] + '" style="' + stijl + '"/>';
    const [u, v] = [P(st.t[0]), P(st.t[1])];
    let g = L(P(-1.9), P(st.hoek === -45 ? 2.2 : 3.4), "stroke:var(--ink);stroke-width:1.8");
    g += '<path d="' + bol + '" style="fill:var(--warm);fill-opacity:.16;stroke:var(--warm);stroke-width:2.2"/>';
    g += st.p === 2 ? '<circle cx="' + u[0] + '" cy="' + u[1] + '" r="6" style="fill:var(--ok)"/>' : L(u, v, "stroke:var(--ok);stroke-width:6;stroke-linecap:round");
    g += '<circle cx="' + X(1) + '" cy="' + Y(1) + '" r="4" style="fill:var(--hot)"/><text x="' + (X(1) + 7) + '" y="' + (Y(1) - 7) + '" style="fill:var(--hot);font-size:14px;font-weight:700">f</text>';
    return '<div style="flex:1 1 150px;max-width:220px;text-align:center"><svg viewBox="0 0 210 210" width="100%" style="display:block" role="img" aria-label="bol rond f die een rechte raakt, ' + st.tekst + '">' + g + '</svg><div style="font-size:14px;font-weight:600">' + st.tekst + "</div></div>";
  });
  add(root, '<figure style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 16px;margin:10px 0 18px;max-width:68ch">' + panelen.join("") + "</figure>");
};

/* De eenheidsbol in het vlak en in de ruimte (hier met de 2-norm), zonder achtergrond. */
const eenheidsbolFig = (root) => {
  const T = (x, y, t, c = "var(--ink)", st = "") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ";font-size:13px;font-weight:600;" + st + '">' + t + "</text>";
  const L = (x1, y1, x2, y2, c = "var(--muted)", w = 1.2, dash = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  const C = (x, y, r, st) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="' + st + '"/>';
  // vector van het middelpunt naar een punt op de rand
  const vec = (x1, y1, x2, y2) => { const h = Math.atan2(y2 - y1, x2 - x1), q = (d) => (x2 - 9 * Math.cos(h + d)).toFixed(1) + "," + (y2 - 9 * Math.sin(h + d)).toFixed(1); return L(x1, y1, x2, y2, "var(--hot)", 2.4) + '<polygon points="' + x2 + "," + y2 + " " + q(0.4) + " " + q(-0.4) + '" style="fill:var(--hot)"/>'; };
  const rand = "fill:var(--accent);fill-opacity:.1;stroke:var(--accent);stroke-width:2.6";
  const paneel = (titel, aria, g) => '<div style="flex:1 1 170px;max-width:240px;text-align:center"><svg viewBox="0 0 200 180" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:14px;font-weight:600">' + titel + "</div></div>";
  const R = 66, cx = 100, cy = 90;
  // vlak: de rand van de schijf
  const g1 = L(14, cy, 186, cy) + L(cx, 6, cx, 174) + C(cx, cy, R, rand) + vec(cx, cy, cx + R * 0.707, cy - R * 0.707) + C(cx, cy, 3.5, "fill:var(--ink)")
    + T(cx + 11, cy + 16, "0") + T(cx + 58, cy - 52, "y", "var(--hot)", "font-style:italic") + T(cx + R + 8, cy - 7, "1", "var(--muted)") + T(cx + 9, cy - R - 6, "1", "var(--muted)");
  // ruimte: een bol met evenaar, achterkant gestippeld
  const boog = (sweep, st) => '<path d="M ' + (cx - R) + " " + cy + " A " + R + " 20 0 0 " + sweep + " " + (cx + R) + " " + cy + '" style="fill:none;stroke:var(--accent);stroke-width:1.5;' + st + '"/>';
  const g2 = L(cx, cy, 186, cy) + L(cx, cy, cx, 6) + L(cx, cy, 30, 160) + C(cx, cy, R, rand) + boog(1, "stroke-dasharray:4 4;stroke-opacity:.7") + boog(0, "")
    + vec(cx, cy, cx + 40, cy - 46) + C(cx, cy, 3.5, "fill:var(--ink)") + T(cx - 9, cy - 6, "0") + T(cx + 50, cy - 50, "y", "var(--hot)", "font-style:italic");
  add(root, '<figure style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 28px;margin:10px 0 18px;max-width:68ch">'
    + paneel("in ℝ²: een cirkel", "de eenheidsbol in het vlak met een vector van lengte 1", g1)
    + paneel("in ℝ³: een boloppervlak", "de eenheidsbol in de ruimte met een vector van lengte 1", g2) + "</figure>");
};

/* Figuur 3.4: de eenheidsbollen voor p = 1, 2, 4 en oneindig in één tekening, met een legende ernaast. */
const vierBollenFig = (root) => {
  const R = 100, c = 125, X = (x) => c + R * x, Y = (y) => c - R * y;
  const bollen = [[Infinity, "var(--warm)", "p = ∞ (vierkant)"], [4, "var(--ok)", "p = 4"], [2, "var(--accent)", "p = 2 (cirkel)"], [1, "var(--hot)", "p = 1 (ruit)"]];
  const L = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--muted);stroke-width:1.1"/>';
  const T = (x, y, t, c2 = "var(--muted)", an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c2 + ';font-size:13px;font-weight:600">' + t + "</text>";
  let g = L(6, c, 244, c) + L(c, 6, c, 244) + T(X(1) + 8, c + 16, "1") + T(c - 9, Y(1) - 6, "1");
  bollen.forEach(([p, kleur], i) => {
    const d = ballPath(p, 1).map((q, k) => (k ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join(" ") + "Z";
    g += '<path d="' + d + '" style="fill:none;stroke:' + kleur + ';stroke-width:2.6;stroke-linejoin:round"/>';
    const y = 90 + 24 * i;
    g += L(262, y, 282, y).replace("var(--muted);stroke-width:1.1", kleur + ";stroke-width:4") + T(290, y + 4, bollen[i][2], kleur, "start");
  });
  add(root, '<figure style="margin:10px 0 18px;max-width:68ch"><svg viewBox="0 0 410 250" width="100%" style="display:block;max-width:460px;margin:0 auto" role="img" aria-label="de eenheidsbollen in het vlak voor p = 1, 2, 4 en oneindig: een ruit binnen een cirkel binnen een afgerond vierkant binnen een vierkant">' + g + "</svg></figure>");
};

/* Figuur 3.5, draaibaar: ruitvormig achtvlak (1-norm) in de bol (2-norm) in de kubus (∞-norm), met assen. */
const ruimteBollenTekening = (az, kantel) => {
  const R = 74, cx = 160, cy = 160, a = (az * Math.PI) / 180, e = (kantel * Math.PI) / 180;
  // draaien om de verticale as, dan orthogonaal projecteren; diepte > 0 ligt achteraan
  const pr = ([x, y, z]) => [cx + R * (x * Math.cos(a) - y * Math.sin(a)), cy - R * (z * Math.cos(e) + (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e))];
  const diepte = ([x, y, z]) => (x * Math.sin(a) + y * Math.cos(a)) * Math.cos(e) - z * Math.sin(e);
  const L = (p, q, c, w, dash = "") => { const [u, v] = [pr(p), pr(q)]; return '<line x1="' + u[0] + '" y1="' + u[1] + '" x2="' + v[0] + '" y2="' + v[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>'; };
  const T = (p, t, c, dy = 0) => { const [u, v] = pr(p); return '<text x="' + u + '" y="' + (v + dy) + '" text-anchor="middle" style="fill:' + c + ';font-size:14px;font-weight:700">' + t + "</text>"; };
  const tekens = [-1, 1];
  // kubus: een ribbe is zichtbaar als een van haar twee zijvlakken naar de kijker gericht is
  const hoeken = [];
  for (const x of tekens) for (const y of tekens) for (const z of tekens) hoeken.push([x, y, z]);
  const kubus = [];
  hoeken.forEach((p, i) => hoeken.slice(i + 1).forEach((q) => {
    if (p.filter((v, k) => v !== q[k]).length !== 1) return;
    const zichtbaar = [0, 1, 2].some((k) => p[k] === q[k] && diepte([0, 1, 2].map((j) => (j === k ? p[k] : 0))) < 0);
    kubus.push({ p, q, zichtbaar });
  }));
  // achtvlak: acht driehoeken; een ribbe is zichtbaar als een aangrenzende driehoek zichtbaar is
  const driehoeken = hoeken.map((n) => ({ n, punten: [[n[0], 0, 0], [0, n[1], 0], [0, 0, n[2]]], zichtbaar: diepte(n) < 0 }));
  const ribben = new Map();
  driehoeken.forEach((d) => d.punten.forEach((p, i) => {
    const q = d.punten[(i + 1) % 3], sleutel = [String(p), String(q)].sort().join("|");
    const r = ribben.get(sleutel) || { p, q, zichtbaar: false };
    r.zichtbaar = r.zichtbaar || d.zichtbaar;
    ribben.set(sleutel, r);
  }));
  let g = kubus.filter((r) => !r.zichtbaar).map((r) => L(r.p, r.q, "var(--warm)", 1.4, "4 4")).join("");
  [[[1.9, 0, 0], "x₁"], [[0, 1.8, 0], "x₂"], [[0, 0, 1.75], "x₃"]].forEach(([p, t]) => { g += L(p.map((v) => (v ? -1.3 : 0)), p, "var(--muted)", 1.3) + T(p.map((v) => v * 1.1), t, "var(--muted)", 4); });
  // de bol met haar evenaar
  g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" style="fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:2.2"/>';
  for (let i = 0; i < 72; i++) {
    const [t0, t1] = [(i * Math.PI) / 36, ((i + 1) * Math.PI) / 36], p = [Math.cos(t0), Math.sin(t0), 0], q = [Math.cos(t1), Math.sin(t1), 0];
    const ver = diepte(p) > 0;
    if (!ver || i % 3 < 2) g += L(p, q, "var(--accent)", ver ? 1.1 : 1.6);
  }
  g += [...ribben.values()].filter((r) => !r.zichtbaar).map((r) => L(r.p, r.q, "var(--hot)", 1.3, "3 3")).join("");
  g += driehoeken.filter((d) => d.zichtbaar).map((d) => '<polygon points="' + d.punten.map((p) => pr(p).join(",")).join(" ") + '" style="fill:var(--hot);fill-opacity:.2"/>').join("");
  g += [...ribben.values()].filter((r) => r.zichtbaar).map((r) => L(r.p, r.q, "var(--hot)", 2.2)).join("");
  g += kubus.filter((r) => r.zichtbaar).map((r) => L(r.p, r.q, "var(--warm)", 2.2)).join("");
  const sleutel = (y, c, t) => '<line x1="330" y1="' + y + '" x2="350" y2="' + y + '" style="stroke:' + c + ';stroke-width:4"/><text x="358" y="' + (y + 4) + '" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  return g + sleutel(134, "var(--hot)", "‖x‖₁ ≤ 1: achtvlak") + sleutel(160, "var(--accent)", "‖x‖₂ ≤ 1: bol") + sleutel(186, "var(--warm)", "‖x‖∞ ≤ 1: kubus");
};
const ruimteBollenFig = () => '<div data-bollen3d style="margin:10px 0 18px;text-align:center"><svg viewBox="0 0 480 320" width="100%" tabindex="0" style="display:block;max-width:500px;margin:0 auto;cursor:grab;touch-action:pan-y;user-select:none" role="img" aria-label="de eenheidsbollen in de ruimte: een achtvlak van driehoeken voor de 1-norm, binnen een ronde bol voor de 2-norm, binnen een kubus voor de oneindig-norm. Draai met de pijltjestoetsen.">'
  + ruimteBollenTekening(28, 20) + '</svg></div>';
/* slepen of pijltjestoetsen */
const ruimteBollenDraai = (el) => {
  const svg = el.querySelector("svg");
  let az = 28, kantel = 20, vorige = null;
  const draai = (da, dk) => { az += da; kantel = Math.min(60, Math.max(-60, kantel + dk)); svg.innerHTML = ruimteBollenTekening(az, kantel); };
  svg.addEventListener("pointerdown", (ev) => { ev.preventDefault(); svg.setPointerCapture(ev.pointerId); svg.style.cursor = "grabbing"; vorige = [ev.clientX, ev.clientY]; });
  svg.addEventListener("pointermove", (ev) => { if (!vorige) return; draai((ev.clientX - vorige[0]) * 0.6, (ev.clientY - vorige[1]) * 0.4); vorige = [ev.clientX, ev.clientY]; });
  ["pointerup", "pointercancel"].forEach((n) => svg.addEventListener(n, () => { vorige = null; svg.style.cursor = "grab"; }));
  svg.addEventListener("keydown", (ev) => {
    const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[ev.key];
    if (d) { ev.preventDefault(); draai(...d); }
  });
};

/* Figuur 3.6: rond f groeien een ruit, een cirkel en een vierkant tot ze dezelfde rechte Y raken. */
const opblazenFig = () => {
  const f = [160, 105], R = 76, h = (30 * Math.PI) / 180, s = Math.sin(h), c = Math.cos(h);
  // Y op 2-normafstand R onder f; n = normaal, u = richting (schermcoördinaten)
  const n = [s, c], u = [c, -s], q = [f[0] + R * n[0], f[1] + R * n[1]];
  const op = (t) => [q[0] + t * u[0], q[1] + t * u[1]];
  /* per norm: straal waarbij de bol Y raakt en de richting van f naar het raakpunt */
  const bollen = [
    { p: 1, r: R / c, naar: [0, 1], kleur: "var(--hot)", naam: "ruit (p = 1)" },
    { p: 2, r: R, naar: n, kleur: "var(--accent)", naam: "cirkel (p = 2)" },
    { p: Infinity, r: R / (s + c), naar: [1, 1], kleur: "var(--warm)", naam: "vierkant (p = ∞)" },
  ];
  const L = (a, b, k, w) => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + k + ";stroke-width:" + w + '"/>';
  const T = (x, y, t, k, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + k + ';font-size:14px;font-weight:700">' + t + "</text>";
  let g = L(op(-160), op(150), "var(--ink)", 2) + T(op(150)[0] + 10, op(150)[1], "Y", "var(--ink)");
  bollen.forEach((b) => {
    const d = ballPath(b.p, b.r).map((pt, k) => (k ? "L" : "M") + (f[0] + pt[0]).toFixed(1) + " " + (f[1] + pt[1]).toFixed(1)).join(" ") + "Z";
    g += '<path d="' + d + '" style="fill:none;stroke:' + b.kleur + ';stroke-width:2.4;stroke-linejoin:round"/>';
  });
  bollen.forEach((b, i) => {
    g += '<circle cx="' + (f[0] + b.r * b.naar[0]) + '" cy="' + (f[1] + b.r * b.naar[1]) + '" r="6" style="fill:' + b.kleur + '"/>';
    g += L([318, 130 + 25 * i], [338, 130 + 25 * i], b.kleur, 4) + T(346, 134 + 25 * i, b.naam, b.kleur, "start");
  });
  g += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="4.5" style="fill:var(--ink)"/>' + T(f[0] - 10, f[1] - 7, "f", "var(--ink)");
  return '<div style="margin:10px 0 18px"><svg viewBox="0 0 470 270" width="100%" style="display:block;max-width:500px;margin:0 auto" role="img" aria-label="rond f een ruit, een cirkel en een vierkant die elk de rechte Y raken, telkens in een ander punt">' + g + '</svg></div>';
};

/* Voorbeeld f = (1,1): links de ruit die met een zijde op Y ligt, rechts de afstand in functie van t. */
const ruitVoorbeeldFig = () => {
  const L = (a, b, c, w = 2, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  const T = (x, y, t, c, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  const C = (q, c, r = 5) => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r + '" style="fill:' + c + '"/>';
  // links: het vlak
  const P = (x, y) => [80 + 42 * x, 150 - 42 * y], f = P(1, 1);
  let g = L(P(-1.7, 0), P(3.3, 0), "var(--muted)", 1) + L(P(0, -1.6), P(0, 3.3), "var(--muted)", 1);
  g += '<polygon points="' + [P(3, 1), P(1, 3), P(-1, 1), P(1, -1)].join(" ") + '" style="fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:2.2"/>';
  g += L(P(-1.6, 1.6), P(1.6, -1.6), "var(--ink)", 1.8) + L(P(-1, 1), P(1, -1), "var(--ok)", 6) + T(P(1.6, -1.6)[0] + 10, P(1.6, -1.6)[1], "Y", "var(--ink)");
  // drie punten van Y: telkens een weg van lengte 2 langs de assen
  g += L(f, P(-1, 1), "var(--hot)", 1.6, "5 4") + L(f, P(0, 1), "var(--hot)", 1.6, "5 4") + L(P(0, 1), P(0, 0), "var(--hot)", 1.6, "5 4") + L(f, P(1, -1), "var(--hot)", 1.6, "5 4");
  [P(-1, 1), P(0, 0), P(1, -1)].forEach((q) => { g += C(q, "var(--ok)"); });
  g += C(f, "var(--hot)", 4.5) + T(f[0] + 9, f[1] - 8, "f", "var(--hot)");
  // rechts: d(t) = |1 − t| + |1 + t|
  const Q = (t, d) => [345 + 45 * t, 190 - 36 * d];
  g += L(Q(-2.2, 0), Q(2.3, 0), "var(--muted)", 1) + L(Q(0, 0), Q(0, 4.5), "var(--muted)", 1) + L(Q(-2.2, 2), Q(2.2, 2), "var(--muted)", 1, "3 4");
  g += L(Q(-2.2, 4.4), Q(-1, 2), "var(--accent)", 2.6) + L(Q(-1, 2), Q(1, 2), "var(--ok)", 6) + L(Q(1, 2), Q(2.2, 4.4), "var(--accent)", 2.6);
  [-1, 0, 1].forEach((t) => { g += L(Q(t, -0.08), Q(t, 0.08), "var(--muted)", 1.4) + T(Q(t, 0)[0], Q(t, 0)[1] + 17, t, "var(--muted)"); });
  g += T(Q(2.3, 0)[0] + 8, Q(2.3, 0)[1] + 4, "t", "var(--muted)") + T(Q(0, 2)[0] + 8, Q(0, 2)[1] - 8, "2", "var(--ok)", "start") + T(Q(0, 4.5)[0] + 8, Q(0, 4.5)[1] + 8, "afstand", "var(--muted)", "start");
  return '<div style="margin:10px 0 18px"><svg viewBox="0 0 460 225" width="100%" style="display:block;max-width:560px;margin:0 auto" role="img" aria-label="links de ruit rond f met een zijde op de rechte Y, rechts de afstand als functie van t: constant 2 tussen t gelijk aan min 1 en 1">' + g + '</svg></div>';
};

/* Figuur 3.7: vijf verzamelingen in het vlak. A en B zijn convex, C, D en E niet. */
const voorbeeldVerzamelingenFig = () => {
  const vol = "fill:var(--accent);fill-opacity:.22;stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round";
  const leeg = "fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round";
  const vorm = (d, st) => '<path d="' + d + '" style="' + st + '"/>';
  const L = (a, b, c) => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ';stroke-width:2.4"/>'
    + [a, b].map((q) => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" style="fill:' + c + '"/>').join("");
  const paneel = (naam, convex, aria, g) => '<div style="flex:1 1 96px;max-width:140px;text-align:center"><svg viewBox="0 0 120 120" width="100%" style="display:block" role="img" aria-label="verzameling ' + naam + ", " + aria + '">' + g
    + '</svg><div style="font-size:14px;font-weight:700"><i>' + naam + '</i></div></div>';
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 12px;margin:10px 0 16px">'
    + paneel("A", true, "een gearceerd ovaal", vorm("M 60 18 C 96 18 110 42 108 64 C 104 92 82 104 56 102 C 28 100 12 82 14 58 C 16 34 32 18 60 18 Z", vol) + L([34, 76], [88, 46], "var(--ok)"))
    + paneel("B", true, "een lijnstuk", vorm("M 18 94 L 102 26", leeg) + L([38, 78], [80, 44], "var(--ok)"))
    + paneel("C", false, "een gearceerde niervorm", vorm("M 30 18 C 80 8 112 24 104 44 C 96 62 66 44 62 62 C 58 80 106 76 104 96 C 98 114 44 112 26 92 C 8 68 8 26 30 18 Z", vol) + L([86, 34], [86, 96], "var(--hot)"))
    + paneel("D", false, "een gebroken lijn", vorm("M 22 22 L 40 98 L 100 82", leeg) + L([29, 52], [76, 88], "var(--hot)"))
    + paneel("E", false, "een cirkel zonder inwendige", '<circle cx="60" cy="60" r="44" style="' + leeg + '"/>' + L([28, 90], [96, 32], "var(--hot)"))
    + "</div>";
};

/* Eenheidsbollen voor p = 1 (nog convex) en p < 1 (niet convex), met het lijnstuk tussen (1,0) en (0,1). */
const nietConvexeBollenFig = () => {
  const c = 70, r = 55;
  const paneel = (q, label, convex) => {
    const d = "M" + ballPath(q, r, c, c).map((a) => a[0].toFixed(1) + " " + a[1].toFixed(1)).join("L") + "Z";
    const kleur = convex ? "var(--ok)" : "var(--hot)";
    const as = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--muted);stroke-width:1;opacity:.6"/>';
    const punt = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="4" style="fill:' + kleur + '"/>';
    return '<div style="flex:1 1 110px;max-width:170px;text-align:center"><svg viewBox="0 0 140 140" width="100%" style="display:block" role="img" aria-label="eenheidsbol voor p = ' + label + ", " + (convex ? "convex" : "niet convex") + '">'
      + as(4, c, 136, c) + as(c, 4, c, 136)
      + '<path d="' + d + '" style="fill:var(--accent);fill-opacity:.2;stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round"/>'
      + '<line x1="' + (c + r) + '" y1="' + c + '" x2="' + c + '" y2="' + (c - r) + '" style="stroke:' + kleur + ';stroke-width:2.6"/>'
      + punt(c + r, c) + punt(c, c - r)
      + '</svg><div style="font-size:14px;font-weight:700"><i>p</i> = ' + label + '</div></div>';
  };
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:10px 0 6px">'
    + paneel(1, "1", true) + paneel(2 / 3, "2/3", false) + paneel(0.5, "1/2", false) + "</div>";
};

/* Elke gesloten bol is convex: x₁, x₂ en het punt λx₁+(1−λ)x₂ liggen op afstand hoogstens r van a. */
const bolConvexFig = () => {
  const a = [130, 125], x1 = [62, 72], x2 = [204, 90], z = [(x1[0] + x2[0]) / 2, (x1[1] + x2[1]) / 2];
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const dot = (p, c) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" style="fill:' + c + '"/>';
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:14px;font-weight:700">' + t + "</text>";
  const straal = "stroke:var(--muted);stroke-width:1.8;stroke-dasharray:5 4";
  return '<svg viewBox="0 0 260 240" width="100%" style="display:block;max-width:300px;margin:10px auto" role="img" aria-label="een bol met middelpunt a en straal r, met het lijnstuk van x₁ naar x₂ erbinnen">'
    + '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="105" style="fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:2.2"/>'
    + L(a, x1, straal) + L(a, x2, straal) + L(a, z, "stroke:var(--hot);stroke-width:2") + L(a, [182.5, 215.9], straal)
    + L(x1, x2, "stroke:var(--ok);stroke-width:3") + dot(x1, "var(--ok)") + dot(x2, "var(--ok)") + dot(z, "var(--hot)") + dot(a, "var(--ink)")
    + T(56, 92, "x₁") + T(208, 110, "x₂") + T(133, 68, "λx₁+(1−λ)x₂", "var(--hot)") + T(118, 138, "a") + T(167, 172, "r", "var(--muted)")
    + "</svg>";
};

/* Koorde tussen twee punten van de eenheidsbol: bij de 2-norm binnenin, bij de 1- en ∞-norm op de rand. */
const koordeFig = () => {
  const c = 90, r = 62;
  const dot = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:var(--hot)"/>';
  const T = (x, y, t, anker = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:var(--ink);font-size:13px;font-weight:700">' + t + "</text>";
  const as = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--muted);stroke-width:1;opacity:.6"/>';
  const bol = "fill:var(--accent);fill-opacity:.16;stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round";
  // p1 en p2 zijn x₁ en x₂; hun midden krijgt een open punt
  const paneel = (titel, vorm, p1, p2) => {
    const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
    return '<div style="flex:1 1 140px;max-width:200px;text-align:center"><svg viewBox="0 0 180 180" width="100%" style="display:block" role="img" aria-label="eenheidsbol in de ' + titel + ' met de koorde van x₁ naar x₂">'
      + as(8, c, 172, c) + as(c, 8, c, 172) + vorm
      + '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" style="stroke:var(--hot);stroke-width:3"/>'
      + dot(p1[0], p1[1]) + dot(p2[0], p2[1])
      + '<circle cx="' + mx + '" cy="' + my + '" r="5" style="fill:var(--surface);stroke:var(--hot);stroke-width:2.5"/>'
      + T(p1[0] + 9, p1[1] + (p1[1] < c ? -6 : 17), "x₁", "start") + T(p2[0] + (p2[1] < c && p2[0] === c ? -9 : 9), p2[1] + (p2[1] < c ? -6 : 17), "x₂", p2[0] === c ? "end" : "start")
      + '</svg><div style="font-size:14px;font-weight:700">' + titel + "</div></div>";
  };
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:10px 0 16px">'
    + paneel("2-norm", '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" style="' + bol + '"/>', [c + r, c], [c, c - r])
    + paneel("1-norm", '<path d="M' + (c + r) + " " + c + "L" + c + " " + (c - r) + "L" + (c - r) + " " + c + "L" + c + " " + (c + r) + 'Z" style="' + bol + '"/>', [c + r, c], [c, c - r])
    + paneel("∞-norm", '<rect x="' + (c - r) + '" y="' + (c - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" style="' + bol + '"/>', [c + r, c + r], [c + r, c - r])
    + "</div>";
};

/* f = 1, g = x en hun midden: alle drie hebben ze als grootste waarde 1. */
const maxnormFig = () => {
  const X = (x) => 30 + 110 * x, Y = (y) => 130 - 95 * y;
  const L = (x1, y1, x2, y2, st) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + st + '"/>';
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  const as = "stroke:var(--muted);stroke-width:1.3";
  // y0 en y1 zijn de waarden in x = 0 en x = 1
  const paneel = (titel, y0, y1) => '<div style="flex:1 1 130px;max-width:180px;text-align:center"><svg viewBox="0 0 160 150" width="100%" style="display:block" role="img" aria-label="de grafiek van ' + titel + ', met grootste waarde 1">'
    + L(X(0), Y(0), X(1) + 10, Y(0), as) + L(X(0), Y(0), X(0), 14, as)
    + L(X(0), Y(1), X(1) + 10, Y(1), "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 4")
    + T(X(0) - 11, Y(1) + 5, "1") + T(X(0) - 11, Y(0) + 5, "0") + T(X(1), Y(0) + 16, "1")
    + L(X(0), Y(y0), X(1), Y(y1), "stroke:var(--accent);stroke-width:3.5")
    + '<circle cx="' + X(1) + '" cy="' + Y(1) + '" r="5.5" style="fill:var(--hot)"/>'
    + T(X(1) - 14, Y(1) - 11, "max 1", "var(--hot)")
    + '</svg><div style="font-size:14px;font-weight:700">' + titel + "</div></div>";
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:10px 0 16px">'
    + paneel("f(x) = 1", 1, 1) + paneel("g(x) = x", 0, 1) + paneel("midden: (1 + x)/2", 0.5, 1) + "</div>";
};

/* Twee punten op afstand d van f: waar ligt hun midden? */
const middenFig = () => {
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const dot = (p, c) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" style="fill:' + c + '"/>';
  const open = (p, c) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" style="fill:var(--surface);stroke:' + c + ';stroke-width:2.5"/>';
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  const bol = "fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round";
  const paneel = (titel, sub, kleur, g) => '<div style="flex:1 1 180px;max-width:230px;text-align:center"><svg viewBox="0 0 200 180" width="100%" style="display:block" role="img" aria-label="' + titel + ": " + sub + '">' + g + '</svg><div style="font-size:14px;font-weight:700">' + titel + '</div><div style="font-size:12.5px;font-weight:700;color:' + kleur + '">' + sub + "</div></div>";
  // 1-norm: f = (1,1), Y = {(t,−t)}
  const P = (x, y) => [15 + (x + 1.6) * 34, 175 - (y + 1.6) * 34];
  const f = P(1, 1), v1 = P(-0.6, 0.6), v2 = P(0.6, -0.6);
  const ruit = '<path d="M' + [P(3, 1), P(1, 3), P(-1, 1), P(1, -1)].map((q) => q.join(" ")).join("L") + 'Z" style="' + bol + '"/>'
    + L(P(-1.5, 1.5), P(1.5, -1.5), "stroke:var(--muted);stroke-width:1.5") + L(v1, v2, "stroke:var(--hot);stroke-width:3.5")
    + dot(v1, "var(--hot)") + dot(v2, "var(--hot)") + open(P(0, 0), "var(--hot)") + dot(f, "var(--ink)")
    + T(f[0] + 10, f[1] - 6, "f") + T(v1[0] - 12, v1[1] + 8, "v₁") + T(v2[0] - 12, v2[1] + 8, "v₂");
  // 2-norm: het midden van de koorde ligt binnen de bol
  const c = [100, 82], w1 = [52, 121], w2 = [148, 121], m = [100, 121];
  const cirkel = '<circle cx="100" cy="82" r="62" style="' + bol + '"/>'
    + L(c, m, "stroke:var(--muted);stroke-width:1.8;stroke-dasharray:5 4") + L(w1, w2, "stroke:var(--ok);stroke-width:3.5")
    + dot(w1, "var(--ok)") + dot(w2, "var(--ok)") + open(m, "var(--ok)") + dot(c, "var(--ink)")
    + T(110, 76, "f") + T(40, 134, "v₁") + T(160, 134, "v₂");
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 30px;margin:10px 0 16px">'
    + paneel("2-norm", "midden dichter dan d", "var(--ok)", cirkel)
    + paneel("1-norm", "midden op afstand d", "var(--hot)", ruit)
    + "</div>";
};

/* |x − ½| en veeltermen die er steeds dichter bij liggen (afgebroken Chebyshev-reeks). */
const weierstrassFig = () => {
  const veelterm = (n, x) => {
    const th = Math.acos(Math.max(-1, Math.min(1, 2 * x - 1)));
    let som = 2 / Math.PI;
    for (let k = 1; 2 * k <= n; k++) som += (4 / Math.PI) * (k % 2 ? 1 : -1) * Math.cos(2 * k * th) / (4 * k * k - 1);
    return som / 2;
  };
  const X = (x) => 40 + 320 * x, Y = (y) => 190 - 300 * y;
  const xs = Array.from({ length: 201 }, (_, i) => i / 200);
  const pad = (g) => "M" + xs.map((x) => X(x).toFixed(1) + " " + Y(g(x)).toFixed(1)).join("L");
  const lijnen = [[2, "var(--warm)"], [6, "var(--ok)"], [20, "var(--hot)"]];
  const kromme = (g, c, b) => '<path d="' + pad(g) + '" style="fill:none;stroke:' + c + ";stroke-width:" + b + '"/>';
  const as = (a, b, c, d) => '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" style="stroke:var(--muted);stroke-width:1.3"/>';
  const T = (x, y, t) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">' + t + "</text>";
  const legende = [["var(--accent)", "f(x) = |x − ½|"]].concat(lijnen.map(([n, c]) => {
    const fout = Math.max(...xs.map((x) => Math.abs(veelterm(n, x) - Math.abs(x - 0.5))));
    return [c, "graad " + n + ": fout " + fout.toFixed(3)];
  })).map(([c, t]) => '<div style="display:flex;align-items:center;gap:8px"><span style="width:18px;height:3px;background:' + c + '"></span>' + t + "</div>").join("");
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 20px;margin:10px 0 4px">'
    + '<svg viewBox="0 0 390 215" width="100%" style="display:block;max-width:390px" role="img" aria-label="de functie |x − ½| met veeltermen van graad 2, 6 en 20 die er steeds dichter bij liggen">'
    + as(40, 190, 372, 190) + as(40, 190, 40, 14) + T(40, 207, "0") + T(200, 207, "½") + T(360, 207, "1")
    + kromme((x) => Math.abs(x - 0.5), "var(--accent)", 6) + lijnen.map(([n, c]) => kromme((x) => veelterm(n, x), c, 2)).join("")
    + '</svg><div style="font-size:13px;font-weight:700">' + legende + "</div></div>";
};

/* f = 1 benaderen door cx in de maximumnorm: elke c tussen 0 en 2 geeft fout 1. */
const nietUniekMaxFig = () => {
  const X = (x) => 40 + 240 * x, Y = (y) => 190 - 80 * y;
  const L = (x1, y1, x2, y2, st) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + st + '"/>';
  const T = (x, y, t, c = "var(--ink)", anker = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  const as = "stroke:var(--muted);stroke-width:1.3";
  const lijnen = [[2, "c = 2"], [1.5, ""], [1, "c = 1"], [0.5, ""], [0, "c = 0"]]
    .map(([c, naam]) => L(X(0), Y(0), X(1), Y(c), "stroke:var(--ok);stroke-width:" + (naam ? 3 : 1.6)) + (naam ? T(X(1) + 10, Y(c) + (c ? 5 : -5), naam, "var(--ok)", "start") : "")).join("");
  return '<svg viewBox="0 0 360 212" width="100%" style="display:block;max-width:380px;margin:10px auto 16px" role="img" aria-label="de functie f = 1 en rechten cx met c tussen 0 en 2, alle met grootste fout 1">'
    + L(X(0), Y(0), X(1) + 8, Y(0), as) + L(X(0), Y(0), X(0), 14, as)
    + T(X(0) - 11, Y(1) + 5, "1") + T(X(0) - 11, Y(2) + 5, "2") + T(X(0) - 11, Y(0) + 5, "0") + T(X(1), Y(0) + 17, "1")
    + lijnen
    + L(X(0), Y(1), X(1), Y(1), "stroke:var(--accent);stroke-width:3.5") + T(X(0.22), Y(1) - 8, "f(x) = 1", "var(--accent)")
    + L(X(0), Y(0), X(0), Y(1), "stroke:var(--hot);stroke-width:4") + T(X(0) + 8, Y(0.78), "fout 1", "var(--hot)", "start")
    + "</svg>";
};

/* Bij het bewijs van Stelling 3.2.3: de rij w_k (bestaan) en het midden van twee beste benaderingen (uniciteit). */
const bewijsFig = (soort) => {
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const dot = (p, c) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" style="fill:' + c + '"/>';
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:14px;font-weight:700">' + t + "</text>";
  const D = (y) => L([20, y], [340, y], "stroke:var(--muted);stroke-width:2") + T(352, y + 5, "D");
  const stippel = "stroke:var(--muted);stroke-width:1.8;stroke-dasharray:5 4";
  const svg = (aria, g) => '<svg viewBox="0 0 370 176" width="100%" style="display:block;max-width:400px;margin:8px auto 14px" role="img" aria-label="' + aria + '">' + g + "</svg>";
  if (soort === "bestaan") {
    const v = [90, 30], z = [90, 130], w = [[300, 130], [220, 130], [155, 130]];
    return svg("punten w1, w2, w3 op D naderen het punt zeta, en de afstand tot v daalt naar d",
      D(130) + w.map((q) => L(v, q, stippel)).join("") + L(v, z, "stroke:var(--ok);stroke-width:3.5")
      + w.map((q, i) => dot(q, "var(--accent)") + T(q[0], 152, "w" + "₁₂₃"[i], "var(--accent)")).join("")
      + dot(z, "var(--ok)") + dot(v, "var(--hot)") + T(90, 18, "v", "var(--hot)") + T(78, 86, "d", "var(--ok)") + T(90, 152, "ζ", "var(--ok)")
      // pijl: de rij schuift op naar zeta
      + L([285, 165], [110, 165], "stroke:var(--accent);stroke-width:1.8") + '<path d="M110 165l10 -5v10z" style="fill:var(--accent)"/>');
  }
  const v = [180, 80], v1 = [120, 125], v2 = [240, 125], m = [180, 125];
  return svg("v1 en v2 op D liggen op afstand d van v, hun midden ligt dichter bij v",
    '<circle cx="180" cy="80" r="75" style="fill:var(--accent);fill-opacity:.12;stroke:var(--accent);stroke-width:2"/>'
    + D(125) + L(v, v1, stippel) + L(v, v2, stippel) + L(v, m, "stroke:var(--hot);stroke-width:3.5")
    + dot(v1, "var(--accent)") + dot(v2, "var(--accent)") + dot(m, "var(--hot)") + dot(v, "var(--ink)")
    + T(180, 68, "v") + T(108, 144, "v₁", "var(--accent)") + T(252, 144, "v₂", "var(--accent)") + T(142, 96, "d") + T(218, 96, "d")
    + T(196, 108, "&lt; d", "var(--hot)") + T(180, 146, "midden", "var(--hot)"));
};

lessons.push({
  id: 'h3-strikt', title: 'Eenheidsbollen en unieke beste benadering',
  lead: 'Wanneer is de beste benadering in een deelruimte uniek? Als de deelruimte eindigdimensionaal is en de eenheidsbol geen vlakke stukken heeft. Zo\'n norm heet strikt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je zoekt het punt van een rechte dat het dichtst bij een gegeven punt \(\mathbf f\) ligt. Blaas daarvoor een bol op rond \(\mathbf f\), tot hij de rechte net raakt. Het raakpunt is de beste benadering. Welke vorm die bol heeft, hangt af van de norm. In de 2-norm is het een gewone cirkel. In de 1-norm is het een ruit, in de \(\infty\)-norm een vierkant.</p>
<p>Een cirkel raakt een rechte altijd in precies één punt. Een vierkant kan een rechte langs een hele zijde raken. Dan zijn er oneindig veel beste benaderingen. Het verschil zit dus in de rechte stukken op de rand van de bol. Een bol zonder rechte stukken heet strikt convex. Met zo'n bol is de beste benadering altijd uniek.</p></div>`);
    rakendeBollenFig(root);
    add(root, tex`<div class="prose"><h2>De eenheidsbol</h2>
<p>We karakteriseren benaderingen van een vector in een deelruimte. Daarbij speelt de <b>eenheidsbol</b></p>
$$B(\mathbf 0,1)=\{\mathbf y:\|\mathbf y\|\le1\}$$
<p>een belangrijke rol. De rand van die bol bestaat uit de punten met \(\|\mathbf y\|=1\). We vertrekken van meetkundige beelden in \(\mathbb R^2\) en \(\mathbb R^3\).</p></div>`);
    eenheidsbolFig(root);
    add(root, tex`<div class="prose"><h2>Voorbeeld 3.1, bollen van verschillende normen</h2>
<p>Hoe de eenheidsbol eruitziet, hangt af van de norm. In het vlak bestaat haar rand uit alle punten \((x,y)\) met \(\|(x,y)\|_p=1\). Vier keuzes van \(p\) zie je hieronder.</p></div>`);
    vierBollenFig(root);
    add(root, tex`<div class="prose"><p>Voor \(p=1\) krijg je een ruit, voor \(p=2\) de gewone cirkel. Hoe groter \(p\), hoe voller de vorm, tot ze bij \(p=\infty\) een vierkant wordt. Alleen de ruit en het vierkant hebben <b>rechte zijden</b>. In de ruimte zie je hetzelfde: met de 2-norm is de bol echt rond, met de \(\infty\)-norm is het een kubus.</p>
${ruimteBollenFig()}
<h3>Waarom de vorm belangrijk is</h3>
<p>Stel dat je een punt \(\mathbf f\) wil benaderen door een punt van een rechte \(Y\) door de oorsprong. Blaas de bol met middelpunt \(\mathbf f\) op tot ze \(Y\) raakt. De straal is dan de kleinste afstand van \(\mathbf f\) tot \(Y\), en de raakpunten zijn de beste benaderingen. Zo'n beste benadering bestaat in elk van deze normen. Of ze uniek is, hangt af van de vorm:</p>
${opblazenFig()}
<ul><li>Een ronde bol (\(1\lt p\lt\infty\)) raakt een rechte in precies één punt. De beste benadering is uniek.</li>
<li>Een ruit of vierkant kan een hele zijde op de rechte leggen. Dan zijn er oneindig veel beste benaderingen.</li></ul>
<p><b>Voorbeeld.</b> Benader \(\mathbf f=(1,1)\) in de 1-norm op de rechte \(Y=\{(t,-t):t\in\mathbb R\}\). De afstand is</p>
$$\|(1,1)-(t,-t)\|_1=|1-t|+|1+t|.$$
<p>Voor \(-1\le t\le1\) is dat altijd 2, daarbuiten meer. Er zijn dus <b>oneindig veel beste benaderingen</b>: de zijde van de ruit die op \(Y\) ligt.</p>
${ruitVoorbeeldFig()}
<p>In meer dimensies geldt hetzelfde. Voor \(1\lt p\lt\infty\) is de beste benadering uniek, bij de 1-norm en de \(\infty\)-norm kunnen er oneindig veel zijn.</p></div>`);
    ruimteBollenDraai(root.querySelector('[data-bollen3d]'));
    add(root, tex`<div class="prose"><h2>Convexiteit</h2>
<p>Voorbeeld 3.1 toont dat de vorm van de eenheidsbol beslist of een beste benadering uniek is. Daarom definiëren we convexiteit in het algemeen.</p></div>`);
    add(root, B('definitie', ' 3.2.5: convexe en strikt convexe verzameling', tex`<p>Een deelverzameling \(C\) van een vectorruimte \(V\) is <b>convex</b> als voor alle \(\lambda\gt0\) en \(\mu\gt0\) met \(\lambda+\mu=1\) en voor alle \(\mathbf x_1,\mathbf x_2\in C\) alle punten \(\lambda\mathbf x_1+\mu\mathbf x_2\) tot \(C\) behoren. Behoren voor \(\mathbf x_1\ne\mathbf x_2\) al die punten tot het inwendige van \(C\), dan is \(C\) <b>strikt convex</b>.</p>`));    add(root, tex`<div class="prose"><p>Meetkundig betekent dit het volgende. Het open lijnstuk \(L(\mathbf x_1,\mathbf x_2)\) tussen twee punten van \(C\) ligt volledig in \(C\). Bij strikte convexiteit ligt het, voor twee verschillende punten, zelfs in het inwendige van \(C\). De verzamelingen \(A\) en \(B\) zijn convex, \(C\), \(D\) en \(E\) niet. Bij de gearceerde gebieden \(A\) en \(C\) horen de rand en het inwendige erbij. Bij \(E\) hoort het inwendige er niet bij.</p>
${voorbeeldVerzamelingenFig()}
<p>Twee eigenschappen volgen.</p>
<ul><li><b>In een genormeerde ruimte is elke gesloten bol convex.</b> Neem twee punten \(\mathbf x_1\) en \(\mathbf x_2\) van de bol met middelpunt \(\mathbf a\) en straal \(r\), dus \(\|\mathbf x_i-\mathbf a\|\le r\). Je moet aantonen dat \(\lambda\mathbf x_1+(1-\lambda)\mathbf x_2\) ook in de bol ligt. Schrijf \(\mathbf a=\lambda\mathbf a+(1-\lambda)\mathbf a\) en gebruik de driehoeksongelijkheid en de homogeniteit.
${bolConvexFig()}
$$\begin{aligned}\|\lambda\mathbf x_1+(1-\lambda)\mathbf x_2-\mathbf a\|&\le\lambda\|\mathbf x_1-\mathbf a\|+(1-\lambda)\|\mathbf x_2-\mathbf a\|\\&\le\lambda r+(1-\lambda)r=r.\end{aligned}$$</li>
<li><b>De eenheidsbol is dus ook convex.</b> Dat klopt met de figuren. Voor \(p\lt1\) zou je een niet-convexe bol krijgen. Met die waarden van \(p\) komt dus geen norm overeen.
${nietConvexeBollenFig()}</li></ul></div>`);
    add(root, B('definitie', ' 3.2.6: strikt genormeerde ruimte en strikte norm', tex`<p>Een genormeerde ruimte is <b>strikt genormeerd</b> als haar eenheidsbol strikt convex is. Men spreekt dan van een <b>strikte norm</b>.</p>`));
    add(root, tex`<div class="prose"><p>Neem twee verschillende punten \(\mathbf x_1\) en \(\mathbf x_2\) op het oppervlak van de eenheidsbol. Verbind ze met een lijnstuk, een koorde. Is de bol strikt convex, dan liggen alle punten tussen \(\mathbf x_1\) en \(\mathbf x_2\) binnen de bol, niet op de rand. Het boloppervlak bevat dus geen rechte lijnstukken. Wiskundig schrijf je dat zo.</p>
$$\begin{aligned}&\text{als }\mathbf x_1\ne\mathbf x_2\text{ en }\|\mathbf x_1\|=\|\mathbf x_2\|=1,\\&\text{dan is }\|\mathbf x_1+\mathbf x_2\|\lt2.\end{aligned} \tag{3.29}$$
<p>Het midden \(\tfrac12(\mathbf x_1+\mathbf x_2)\) van de koorde ligt dan strikt binnen de bol.</p>
<p>De 1-norm en de \(\infty\)-norm in \(\mathbb R^n\) zijn geen strikte normen. Voor de 1-norm neem je \(\mathbf x_1=(1,0)\) en \(\mathbf x_2=(0,1)\). Beide hebben norm 1, ze verschillen, en toch is \(\|\mathbf x_1+\mathbf x_2\|_1=2\).</p>
${koordeFig()}
<p><b>Ook de maximumnorm op \(C[0,1]\) is niet strikt.</b> Hier zijn de punten van de bol functies, en de norm van een functie is haar grootste absolute waarde. Neem \(f(x)=1\) en \(g(x)=x\). Beide hebben norm 1. Bij een strikte norm zou hun midden een norm kleiner dan 1 hebben. Maar het midden \(\tfrac12(f+g)=\tfrac12(1+x)\) bereikt in \(x=1\) ook de waarde 1.</p>
${maxnormFig()}
<p><b>Daardoor hoeft de beste benadering niet uniek te zijn.</b> Benader \(f(x)=1\) op \([0,1]\) door een rechte \(cx\) door de oorsprong. In \(x=0\) is de fout altijd 1, dus beter dan 1 kan niet. Voor \(0\le c\le2\) wordt de fout nergens groter. Elke zulke \(c\) geeft dus een beste benadering.</p>
${nietUniekMaxFig()}
<h2>Bestaan en uniciteit</h2>
<p>De volgende stelling toont waarom een strikte norm zo belangrijk is bij het benaderen in een deelruimte.</p></div>`);
    add(root, B('stelling', ' 3.2.3: beste benadering in een deelruimte', tex`<p>Zij \(D\) een eindigdimensionale deelruimte van een strikt genormeerde ruimte \(V\) en zij \(\mathbf v\in V\). Dan bestaat de beste benadering van \(\mathbf v\) in \(D\) en is ze uniek.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> <i>Bestaan:</i> neem benaderingen die steeds beter worden. In eindige dimensie kun je daaruit een convergente deelrij halen, en haar limiet is een beste benadering. <i>Uniciteit:</i> waren er twee beste benaderingen, dan was hun midden nog beter, omdat de bol geen rechte stukken heeft.</p>
<p>Noem \(d=\inf\{\|\mathbf v-\mathbf w\|:\mathbf w\in D\}\) de kleinst mogelijke afstand.</p>
<p><b>Bestaan.</b> We zoeken een \(\boldsymbol\zeta\in D\) met \(\|\mathbf v-\boldsymbol\zeta\|=d\).</p>
<ol><li><b>Kies een rij.</b> Omdat \(d\) het infimum is, bestaat er voor elke \(k\ge1\) een \(\mathbf w_k\in D\) met \(\|\mathbf v-\mathbf w_k\|\le d+\tfrac1k\).</li>
<li><b>De rij is begrensd.</b> Voor elke \(k\) is
$$\|\mathbf w_k\|\le\|\mathbf w_k-\mathbf v\|+\|\mathbf v\|\le d+1+\|\mathbf v\|.\tag{3.30}$$</li>
<li><b>De coördinaten zijn begrensd.</b> Neem een basis \(\{\mathbf a_1,\dots,\mathbf a_n\}\) van \(D\) en schrijf \(\mathbf w_k=\sum_{i=1}^nc_{ki}\mathbf a_i\). In eindige dimensie zijn alle normen equivalent. Uit (3.30) volgt daarom dat de vectoren \((c_{k1},\dots,c_{kn})\) begrensd zijn.</li>
<li><b>Neem een limiet.</b> Volgens Bolzano-Weierstrass is er een deelrij \(\mathbf w_{k_j}\) waarvan de coördinaten convergeren, zeg naar \((\hat c_1,\dots,\hat c_n)\). Stel \(\boldsymbol\zeta=\sum_{i=1}^n\hat c_i\mathbf a_i\). Dan ligt \(\boldsymbol\zeta\) in \(D\) en
$$\|\mathbf w_{k_j}-\boldsymbol\zeta\|\le\sum_{i=1}^n|c_{k_ji}-\hat c_i|\,\|\mathbf a_i\|\to0.$$</li>
<li><b>De limiet is optimaal.</b> De driehoeksongelijkheid geeft
$$\|\mathbf v-\boldsymbol\zeta\|\le\underbrace{\|\mathbf v-\mathbf w_{k_j}\|}_{\to d}+\underbrace{\|\mathbf w_{k_j}-\boldsymbol\zeta\|}_{\to0}.$$
Dus \(\|\mathbf v-\boldsymbol\zeta\|\le d\). Kleiner dan \(d\) kan niet, want \(\boldsymbol\zeta\in D\). Bijgevolg is \(\|\mathbf v-\boldsymbol\zeta\|=d\).</li></ol>
<p>Voor het bestaan is de strikte norm niet nodig.</p>
${bewijsFig("bestaan")}
<p><b>Uniciteit.</b> Stel uit het ongerijmde dat \(\mathbf v_1\ne\mathbf v_2\) allebei beste benaderingen zijn, dus \(\|\mathbf v-\mathbf v_1\|=\|\mathbf v-\mathbf v_2\|=d\).</p>
<ol><li>Dan is \(d\gt0\), want bij \(d=0\) zou \(\mathbf v_1=\mathbf v=\mathbf v_2\).</li>
<li>De vectoren \(\mathbf e_1=\tfrac1d(\mathbf v-\mathbf v_1)\) en \(\mathbf e_2=\tfrac1d(\mathbf v-\mathbf v_2)\) zijn verschillend en hebben norm 1.</li>
<li>De norm is strikt, dus volgens (3.29) is \(\|\mathbf e_1+\mathbf e_2\|\lt2\). Daarom is
$$\Bigl\|\mathbf v-\frac{\mathbf v_1+\mathbf v_2}2\Bigr\|=\frac d2\,\|\mathbf e_1+\mathbf e_2\|\lt d.$$</li></ol>
<p>Het midden \(\tfrac12(\mathbf v_1+\mathbf v_2)\) ligt in \(D\) en ligt dichter bij \(\mathbf v\) dan de kleinst mogelijke afstand \(d\). Dat is een tegenspraak. De beste benadering is dus uniek.</p>
${bewijsFig("uniek")}`));
    add(root, tex`<div class="prose"><p><b>Waar gebruikt het bewijs de strikte norm?</b> Bij het midden van twee beste benaderingen \(\mathbf v_1\) en \(\mathbf v_2\).</p>
<ul><li><b>Strikte norm (2-norm).</b> Het midden ligt dichter bij \(\mathbf f\) dan \(d\). Dat kan niet, want \(d\) is de kleinste afstand. Er kunnen dus geen twee beste benaderingen zijn.</li>
<li><b>Niet strikt (1-norm).</b> In het voorbeeld met \(\mathbf f=(1,1)\) ligt het midden weer op afstand \(d=2\). Niets spreekt elkaar tegen, en er zijn veel beste benaderingen.</li></ul>
${middenFig()}
<p><b>In oneindige dimensie kan het bestaan mislopen.</b> Neem voor \(D\) alle veeltermen en benader \(f(x)=|x-\tfrac12|\) op \([0,1]\) in de maximumnorm.</p>
<ul><li><b>De afstand is 0.</b> Volgens de stelling van Weierstrass (volgend hoofdstuk) kun je de grootste fout zo klein maken als je wilt, door de graad hoog genoeg te nemen.</li>
<li><b>Geen enkele veelterm haalt 0.</b> Fout 0 betekent dat de veelterm overal gelijk is aan \(f\). Een veelterm is overal afleidbaar, maar \(f\) heeft een knik in \(x=\tfrac12\).</li></ul>
<p>Het infimum \(d=0\) wordt dus niet bereikt: er is geen beste benadering.</p>
${weierstrassFig()}</div>`);
    ui.quiz(root, { q: 'In welke ruimte is de beste benadering in een eindigdimensionale deelruimte altijd uniek?',
      opts: [String.raw`\(\mathbb R^n\) met de \(\infty\)-norm`, String.raw`\(C[a,b]\) met de maximumnorm`, String.raw`\(\mathbb R^n\) met de \(p\)-norm, \(1\lt p\lt\infty\)`], correct: 2,
      why: String.raw`Voor \(1\lt p\lt\infty\) is de eenheidsbol strikt convex, dus Stelling 3.2.3 geeft bestaan en uniciteit. De \(\infty\)-norm en de maximumnorm zijn niet strikt. Daar bestaat de beste benadering wel, maar ze hoeft niet uniek te zijn.` });
  },
});
