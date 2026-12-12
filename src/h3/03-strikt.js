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
  return '<div style="margin:10px 0 18px"><svg viewBox="0 0 460 225" width="100%" style="display:block;max-width:560px;margin:0 auto" role="img" aria-label="links de ruit rond f met een zijde op de rechte Y, rechts de afstand als functie van t: constant 2 tussen t gelijk aan min 1 en 1">' + g + '</svg><div style="text-align:center;font-size:13px;color:var(--muted)">Elk punt van het groene stuk ligt op afstand 2 van f.</div></div>';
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
$$B(\mathbf 0,1)=\{\mathbf y:\|\mathbf y\|=1\}$$
<p>een belangrijke rol. We vertrekken van meetkundige beelden in \(\mathbb R^2\) en \(\mathbb R^3\).</p></div>`);
    eenheidsbolFig(root);
    add(root, tex`<div class="prose"><h2>Voorbeeld 3.1, bollen van verschillende normen</h2>
<p>Hoe de eenheidsbol eruitziet, hangt af van de norm. In het vlak bestaat ze uit alle punten \((x,y)\) met \(\|(x,y)\|_p=1\). Vier keuzes van \(p\) zie je hieronder.</p></div>`);
    vierBollenFig(root);
    add(root, tex`<div class="prose"><p>Voor \(p=1\) krijg je een ruit, voor \(p=2\) de gewone cirkel. Hoe groter \(p\), hoe voller de vorm, tot ze bij \(p=\infty\) een vierkant wordt. Alleen de ruit en het vierkant hebben <b>rechte zijden</b>. In de ruimte zie je hetzelfde: met de 2-norm is de bol echt rond, met de \(\infty\)-norm is het een kubus.</p>
${ruimteBollenFig()}
<h3>Waarom de vorm belangrijk is</h3>
<p>Stel dat je een punt \(\mathbf f\) wil benaderen door een punt van een rechte \(Y\) door de oorsprong. Blaas de bol met middelpunt \(\mathbf f\) op tot ze \(Y\) raakt. De straal is dan de kleinste afstand van \(\mathbf f\) tot \(Y\), en de raakpunten zijn de beste benaderingen. Zo'n beste benadering bestaat in elk van deze normen. Of ze uniek is, hangt af van de vorm:</p>
${opblazenFig()}
<ul><li>Een ronde bol (\(1\lt p\lt\infty\)) raakt een rechte in precies één punt. De beste benadering is uniek.</li>
<li>Een ruit of vierkant kan een hele zijde op de rechte leggen. Dan zijn er oneindig veel beste benaderingen.</li></ul>
<p><b>Voorbeeld.</b> Benader \(\mathbf f=(1,1)\) in de 1-norm door een punt van de rechte \(Y\), de rechte door de oorsprong in de richting \((1,-1)\). Elk punt van \(Y\) heeft de vorm \(t(1,-1)=(t,-t)\). Zijn afstand tot \(\mathbf f\) is</p>
$$\|(1,1)-(t,-t)\|_1=|1-t|+|1+t|.$$
<p>Welke \(t\) maakt dit zo klein mogelijk?</p>
<ul><li><b>Tussen \(-1\) en \(1\)</b> zijn \(1-t\) en \(1+t\) allebei niet negatief. De afstand is \((1-t)+(1+t)=2\). De \(t\) valt weg.</li>
<li><b>Daarbuiten</b> is de afstand \(2|t|\), en dat is groter dan 2.</li></ul>
<p>De kleinste afstand is dus 2, en die wordt niet in één punt bereikt maar in alle punten \((t,-t)\) met \(-1\le t\le1\). Er zijn <b>oneindig veel beste benaderingen</b>. Meetkundig is dat de zijde van de ruit die op \(Y\) ligt.</p>
${ruitVoorbeeldFig()}
<p>In ruimten met meer dimensies is het beeld meestal hetzelfde. Een norm gedraagt zich als een \(p\)-norm met \(1\lt p\lt\infty\), met hoogstens één beste benadering, of als de 1- of \(\infty\)-norm, met mogelijk oneindig veel.</p></div>`);
    ruimteBollenDraai(root.querySelector('[data-bollen3d]'));
    add(root, tex`<div class="prose"><h2>Demo, wanneer is de beste benadering niet uniek?</h2>
<p>De oranje bol rond \(\mathbf f\) is zo ver opgeblazen dat ze de rechte \(Y\) net raakt. Sleep om \(Y\) te draaien, en probeer elke norm. Wanneer raakt de bol in een heel lijnstuk?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let p = 2, ang = -20;
      const F = [1, 1], S = 46, cx = 160, cy = 165, X = (x) => cx + S * x, Y = (y) => cy - S * y;
      out.innerHTML = `<svg viewBox="0 0 320 320" style="max-width:380px;width:100%;display:block;margin:0 auto;touch-action:none;cursor:grab;user-select:none" role="img" aria-label="een bol rond f die de rechte Y raakt; sleep om Y te draaien"></svg>
<div style="text-align:center;margin:6px 0"><span data-uitslag style="display:inline-block;padding:5px 14px;border-radius:999px;border:2px solid var(--line);font-weight:700"></span></div>`;
      const svg = out.querySelector('svg'), uitslag = out.querySelector('[data-uitslag]');
      const draw = () => {
        const t0 = (ang * Math.PI) / 180, u = [Math.cos(t0), Math.sin(t0)];
        const ts = linspace(-4, 4, 8001), vals = ts.map((t) => pnorm2(F[0] - t * u[0], F[1] - t * u[1], p));
        const best = Math.min(...vals), on = ts.filter((t, i) => vals[i] <= best * (1 + 1e-7) + 1e-12);
        /* enkel de ruit en het vierkant hebben rechte zijden; de andere bollen raken in één punt */
        const tlo = on[0], thi = on[on.length - 1], veel = (p === 1 || p === Infinity) && thi - tlo > 2e-3, tm = (tlo + thi) / 2;
        const P = (t) => [X(t * u[0]), Y(t * u[1])];
        const bol = ballPath(p, best, F[0], F[1]).map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join(' ') + 'Z';
        svg.innerHTML = `<line x1="${X(-3.3)}" y1="${Y(0)}" x2="${X(3.3)}" y2="${Y(0)}" stroke="var(--line)"/><line x1="${X(0)}" y1="${Y(-3.3)}" x2="${X(0)}" y2="${Y(3.4)}" stroke="var(--line)"/>
<path d="${bol}" style="fill:var(--warm);fill-opacity:.16;stroke:var(--warm);stroke-width:2.4"/>
<line x1="${P(-3.2)[0]}" y1="${P(-3.2)[1]}" x2="${P(3.2)[0]}" y2="${P(3.2)[1]}" stroke="var(--ink)" stroke-width="2"/>
<text x="${P(2.5)[0] + 8}" y="${P(2.5)[1] - 8}" style="fill:var(--ink);font-weight:700">Y</text>
`
          + (veel ? `<line x1="${P(tlo)[0]}" y1="${P(tlo)[1]}" x2="${P(thi)[0]}" y2="${P(thi)[1]}" stroke="var(--ok)" stroke-width="7" stroke-linecap="round"/>`
            : `<circle cx="${P(tm)[0]}" cy="${P(tm)[1]}" r="6.5" style="fill:var(--ok)"/>`)
          + `<circle cx="${X(F[0])}" cy="${Y(F[1])}" r="4.5" style="fill:var(--hot)"/><text x="${X(F[0]) + 8}" y="${Y(F[1]) - 8}" style="fill:var(--hot);font-weight:700">f</text>`;
        uitslag.textContent = veel ? 'oneindig veel beste benaderingen' : 'één beste benadering';
        uitslag.style.borderColor = veel ? 'var(--ok)' : 'var(--line)';
        uitslag.style.color = veel ? 'var(--ok)' : 'var(--ink)';
      };
      ui.select(c, 'norm', [{ v: '1', t: 'ruit (p = 1)' }, { v: '2', t: 'cirkel (p = 2)' }, { v: '4', t: 'p = 4' }, { v: 'inf', t: 'vierkant (p = ∞)' }], (v) => { p = v === 'inf' ? Infinity : +v; draw(); }, '2');
      const sl = ui.slider(c, { label: 'richting Y', min: -90, max: 90, step: 1, value: ang, fmt: (v) => v + '°' }, (v) => { ang = v; draw(); });
      /* slepen: Y wijst naar de muis; dicht bij −45°, 0°, 45° en ±90° klikt ze vast */
      const sleep = (ev) => {
        const k = svg.getBoundingClientRect(), x = ((ev.clientX - k.left) / k.width) * 320 - cx, y = cy - ((ev.clientY - k.top) / k.height) * 320;
        let a = (Math.atan2(y, x) * 180) / Math.PI;
        if (a > 90) a -= 180; else if (a < -90) a += 180;
        const vast = [-90, -45, 0, 45, 90].find((v) => Math.abs(a - v) <= 3);
        DEMO.setSlider(sl, vast === undefined ? Math.round(a) : vast);
      };
      svg.addEventListener('pointerdown', (ev) => { ev.preventDefault(); svg.setPointerCapture(ev.pointerId); sleep(ev); });
      svg.addEventListener('pointermove', (ev) => { if (svg.hasPointerCapture(ev.pointerId)) sleep(ev); });
      draw();
    }
    add(root, tex`<div class="prose"><p>Alleen een bol met rechte zijden kan een rechte in een heel lijnstuk raken. Bij de ruit gebeurt dat voor \(-45^\circ\), bij het vierkant voor \(0^\circ\) en \(90^\circ\). Ronde bollen (\(1\lt p\lt\infty\)) zijn strikt convex: daar is de beste benadering altijd uniek.</p></div>`);
    add(root, tex`<div class="prose"><h2>Convexiteit</h2>
<p>Voorbeeld 3.1 toont dat de vorm van de eenheidsbol beslist of een beste benadering uniek is. Daarom definiëren we convexiteit in het algemeen.</p></div>`);
    add(root, B('definitie', ' 3.2.5: convexe en strikt convexe verzameling', tex`<p>Een deelverzameling \(C\) van een vectorruimte \(V\) is <b>convex</b> als voor alle \(\lambda\gt0\) en \(\mu\gt0\) met \(\lambda+\mu=1\) en voor alle \(\mathbf x_1,\mathbf x_2\in C\) alle punten \(\lambda\mathbf x_1+\mu\mathbf x_2\) tot \(C\) behoren. Behoren al die punten tot het inwendige van \(C\), dan is \(C\) <b>strikt convex</b>.</p>`));
    add(root, tex`<div class="prose"><p>Meetkundig betekent dit het volgende. Het open lijnstuk \(L(\mathbf x_1,\mathbf x_2)\) tussen twee punten van \(C\) ligt volledig in \(C\). Bij strikte convexiteit ligt het zelfs in het inwendige van \(C\). Figuur 3.7 van de cursus geeft voorbeelden in \(\mathbb R^2\). De verzamelingen \(A\) en \(B\) zijn convex, \(C\), \(D\) en \(E\) niet. Bij de gearceerde gebieden \(A\) en \(C\) horen de rand en het inwendige erbij. Bij \(E\) hoort het inwendige er niet bij.</p>
<p>Twee eigenschappen volgen.</p>
<ul><li><b>In een genormeerde ruimte is elke gesloten bol convex.</b> Neem twee punten \(\mathbf x_1\) en \(\mathbf x_2\) van de bol met middelpunt \(\mathbf a\) en straal \(r\), dus \(\|\mathbf x_i-\mathbf a\|\le r\). Je moet aantonen dat \(\lambda\mathbf x_1+(1-\lambda)\mathbf x_2\) ook in de bol ligt. Schrijf \(\mathbf a=\lambda\mathbf a+(1-\lambda)\mathbf a\) en gebruik de driehoeksongelijkheid en de homogeniteit.
$$\begin{aligned}\|\lambda\mathbf x_1+(1-\lambda)\mathbf x_2-\mathbf a\|&\le\lambda\|\mathbf x_1-\mathbf a\|+(1-\lambda)\|\mathbf x_2-\mathbf a\|\\&\le\lambda r+(1-\lambda)r=r.\end{aligned}$$</li>
<li><b>De eenheidsbol is dus ook convex.</b> Dat klopt met de figuren. Voor \(p\lt1\) zou je een niet-convexe bol krijgen. Met die waarden van \(p\) komt dus geen norm overeen.</li></ul></div>`);
    add(root, B('definitie', ' 3.2.6: strikt genormeerde ruimte en strikte norm', tex`<p>Een genormeerde ruimte is <b>strikt genormeerd</b> als haar eenheidsbol strikt convex is. Men spreekt dan van een <b>strikte norm</b>.</p>`));
    add(root, tex`<div class="prose"><p>Neem twee punten \(\mathbf x_1\) en \(\mathbf x_2\) op het oppervlak van de eenheidsbol. Dan is \(L(\mathbf x_1,\mathbf x_2)\) een koorde van de bol, zonder de eindpunten. Is de bol strikt convex, dan ligt geen enkel punt van die koorde op het boloppervlak. Het boloppervlak bevat dus geen rechte lijnstukken. Wiskundig schrijf je dat zo.</p>
$$\begin{aligned}&\text{als }\mathbf x_1\ne\mathbf x_2\text{ en }\|\mathbf x_1\|=\|\mathbf x_2\|=1,\\&\text{dan is }\|\mathbf x_1+\mathbf x_2\|\lt2.\end{aligned} \tag{3.29}$$
<p>Het midden \(\tfrac12(\mathbf x_1+\mathbf x_2)\) van de koorde ligt dan strikt binnen de bol.</p>
<p>De 1-norm en de \(\infty\)-norm in \(\mathbb R^n\) zijn geen strikte normen. Voor de 1-norm neem je \(\mathbf x_1=(1,0)\) en \(\mathbf x_2=(0,1)\). Beide hebben norm 1, ze verschillen, en toch is \(\|\mathbf x_1+\mathbf x_2\|_1=2\).</p>
<p>De cursus vraagt je na te gaan dat de eenheidsbol in \(C[a,b]\), met de maximumnorm, niet strikt convex is. Neem op \([0,1]\) de functies \(f(x)=1\) en \(g(x)=x\). Dan is \(\|f\|_\infty=\|g\|_\infty=1\) en \(f\ne g\). Maar \(\|f+g\|_\infty=\max_{[0,1]}(1+x)=2\), dus (3.29) faalt. Alle functies \(\lambda f+(1-\lambda)g\) hebben norm 1. Ze liggen op een recht stuk van de eenheidsbol.</p>
<h2>Bestaan en uniciteit</h2>
<p>De volgende stelling toont waarom een strikte norm zo belangrijk is bij het benaderen in een deelruimte.</p></div>`);
    add(root, B('stelling', ' 3.2.3: beste benadering in een deelruimte', tex`<p>Zij \(D\) een eindigdimensionale deelruimte van een strikt genormeerde ruimte \(V\) en zij \(\mathbf v\in V\). Dan bestaat de beste benadering van \(\mathbf v\) in \(D\) en is ze uniek.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Voor het bestaan neem je steeds betere benaderingen. In eindige dimensie hebben die een limiet, en die limiet is de beste benadering. Voor de uniciteit neem je twee beste benaderingen. Hun midden ligt ook in \(D\). Omdat de bol geen rechte stukken heeft, ligt dat midden dichter bij \(\mathbf v\). Dat kan niet.</p>
<p><b>Bestaan.</b> Noem \(d=\inf\{\|\mathbf v-\mathbf w\|:\mathbf w\in D\}\). We tonen aan dat dit infimum een minimum is. Volgens de definitie van een infimum bestaat er een rij \(\{\mathbf w_k\}_{k\ge1}\) in \(D\) zodat \(\{\|\mathbf v-\mathbf w_k\|\}_{k\ge1}\) dalend is en naar \(d\) convergeert. De rij \(\{\mathbf w_k\}\) is bovendien uniform begrensd, want voor alle \(k\ge1\) is</p>
$$\begin{aligned}\|\mathbf w_k\|&=\|(\mathbf w_k-\mathbf v)+\mathbf v\|\le\|\mathbf w_k-\mathbf v\|+\|\mathbf v\|\\&\le\|\mathbf w_1-\mathbf v\|+\|\mathbf v\|.\end{aligned} \tag{3.30}$$
<p>Zij \(n\) de dimensie van \(D\) en \(\{\mathbf a_1,\dots,\mathbf a_n\}\) een basis van \(D\). Ontbind</p>
$$\mathbf w_k=\sum_{i=1}^nc_{ki}\mathbf a_i.$$
<p>Uit (3.30) volgt dat de rij \(\{(c_{k1},\dots,c_{kn})\}_{k\ge1}\) begrensd is. Hier gebruik je dat alle normen in eindige dimensie equivalent zijn. Volgens de stelling van Weierstrass-Bolzano heeft die rij een convergente deelrij. Noem de limiet \((\hat c_1,\dots,\hat c_n)\). Zonder verlies van algemeenheid neem je aan dat de hele rij naar die limiet convergeert. Definieer</p>
$$\boldsymbol\zeta=\sum_{i=1}^n\hat c_i\mathbf a_i\in D.$$
<p>Dan geldt voor alle \(k\ge1\)</p>
$$\|\mathbf v-\boldsymbol\zeta\|\le\underbrace{\|\mathbf v-\mathbf w_k\|}_{\to d}+\underbrace{\|\mathbf w_k-\boldsymbol\zeta\|}_{\to0}.$$
<p>De laatste term gaat naar nul, want \(\|\mathbf w_k-\boldsymbol\zeta\|\le\sum_i|c_{ki}-\hat c_i|\,\|\mathbf a_i\|\). Dus \(\|\mathbf v-\boldsymbol\zeta\|\le d\). Omdat \(d\) het infimum is, is \(\|\mathbf v-\boldsymbol\zeta\|=d\). De vector \(\boldsymbol\zeta\) is een beste benadering.</p>
<p><b>Uniciteit.</b> Het bewijs is uit het ongerijmde. Stel dat er twee verschillende beste benaderingen \(\mathbf v_1\) en \(\mathbf v_2\) zijn, met</p>
$$\|\mathbf v-\mathbf v_1\|=\|\mathbf v-\mathbf v_2\|=d.$$
<p>Dan is \(d\gt0\), anders zou \(\mathbf v_1=\mathbf v=\mathbf v_2\). De vectoren \(\mathbf e_i=\frac1d(\mathbf v-\mathbf v_i)\), \(i=1,2\), liggen op de eenheidsbol en ze verschillen. Omdat de eenheidsbol strikt convex is, geeft (3.29)</p>
$$\Bigl\|\mathbf v-\frac{\mathbf v_1+\mathbf v_2}2\Bigr\|=\Bigl\|d\Bigl(\tfrac12\mathbf e_1+\tfrac12\mathbf e_2\Bigr)\Bigr\|\lt d.$$
<p>Dus \(\tfrac12(\mathbf v_1+\mathbf v_2)\in D\) is een betere benadering dan \(\mathbf v_1\). Dat is in tegenspraak met de veronderstelling.</p>`));
    add(root, tex`<div class="prose"><p>Kijk terug naar het 1-norm-voorbeeld met \(\mathbf f=(1,1)\). Daar ligt het midden van twee beste benaderingen ook op afstand 2, dus op de rand van de bol. Er volgt geen tegenspraak, en de beste benadering is niet uniek. Met een convexe maar niet strikt convexe bol krijg je dus enkel \(\le d\).</p>
<p>Ook de eindige dimensie is nodig. In \(C[0,1]\) met de maximumnorm liggen de veeltermen willekeurig dicht bij elke continue functie. Dat is de stelling van Weierstrass uit het volgende hoofdstuk. De afstand van \(f(x)=|x-\tfrac12|\) tot de deelruimte van alle veeltermen is dus 0. Maar \(f\) is zelf geen veelterm, dus het infimum wordt niet bereikt.</p></div>`);
    ui.quiz(root, { q: 'In welke ruimte is de beste benadering in een eindigdimensionale deelruimte altijd uniek?',
      opts: ['ℝⁿ met de ∞-norm', 'C[a, b] met de maximumnorm', 'ℝⁿ met de p-norm, 1 < p < ∞'], correct: 2,
      why: 'Voor 1 < p < ∞ is de eenheidsbol strikt convex, dus Stelling 3.2.3 geeft bestaan en uniciteit. De ∞-norm en de maximumnorm zijn niet strikt. Daar bestaat de beste benadering wel, maar ze hoeft niet uniek te zijn.' });
  },
});
