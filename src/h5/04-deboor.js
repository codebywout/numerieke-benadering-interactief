/* =====================================================================
   Hoofdstuk 5 · stap 4: Operaties in B-splinevoorstelling (§5.3.4)
   ===================================================================== */
/* een kubische spline als som van de stukken c_i N_i (gestreept), knooppunten 0, 1, …, 5 */
function lineaireCombinatie() {
  const T = Array.from({ length: 12 }, (_, i) => i - 3), c = [0.6, 1.1, 2.0, 0.7, 1.6, 2.3, 1.2, 0.8];
  const delen = c.map((v, j) => [0, 5, x => v * Nrec(T, j, 4, Math.min(x, 5 - 1e-9)), true]);
  delen.push([0, 5, x => splineVal(T, c, 3, x)]);
  return splineSchets(delen, [0, 1, 2, 3, 4, 5].map(x => [x, 0]), 'een spline als som van B-splines, elk met een eigen coëfficiënt', [], [0, 5, -0.05, 1.85])
    .replace('width="200"', 'width="420"')
    /* de schets is vergroot, dus stippen en lijnen dunner */
    .replace(/r="4"/g, 'r="2.4"').replace(/stroke-width:2\.4/g, 'stroke-width:1.5').replace(/stroke-width:1\.6/g, 'stroke-width:.9');
}

/* de voorbeelden van de Boor. meng[stap] = [ouder A, ouder B, nieuw punt];
   niveau = de ronde waarin een punt ontstaat */
const BOOR_VB = {
  lineair: {
    x: 1.5, X: x => 30 + x * 127, Y: y => 170 - (y - 1) * 60, knopen: [1, 2], as: [0, 1, 2, 3],
    P: [[1, 1], [2, 3], [1.5, 2]], niveau: [0, 0, 1], naam: ['1', '3', '2'], plek: [[-22, 5], [23, 5], [-18, -12]],
    spline: x => 1 + 2 * (x - 1), lijnen: [[0, 1, 0]], start: 2,
    meng: [[0, 1, 2]],
  },
  kwadratisch: {
    x: 2.5, X: x => 30 + x * 76, Y: y => 190 - (y - 0.6) * 46, knopen: [2, 3], as: [0, 1, 2, 3, 4, 5],
    P: [[1.5, 1], [2.5, 4], [3.5, 2], [2.25, 3.25], [2.75, 3.5], [2.5, 3.375]], niveau: [0, 0, 0, 1, 1, 2], naam: ['1', '4', '2', '3.25', '3.5', '3.375'],
    plek: [[-22, 5], [0, -17], [23, 5], [-34, -7], [34, -9], [30, 18]],
    spline: x => { const v = x - 2; return (1 - v) * (1 - v) / 2 * 1 + (0.5 + v - v * v) * 4 + v * v / 2 * 2; },
    lijnen: [[0, 1, 0], [1, 2, 0], [3, 4, 2]], start: 3,
    meng: [[0, 1, 3], [1, 2, 4], [3, 4, 5]],
  },
  kubisch: {
    x: 3.5, X: x => 20 + x * 57, Y: y => 250 - y * 32, h: 248, knopen: [3, 4], as: [0, 1, 2, 3, 4, 5, 6, 7],
    P: [[2, 1], [3, 7], [4, 1], [5, 7], [17 / 6, 6], [3.5, 4], [25 / 6, 2], [10 / 3, 4.5], [11 / 3, 3.5], [3.5, 4]],
    niveau: [0, 0, 0, 0, 1, 1, 1, 2, 2, 3],
    naam: ['1', '7', '1', '7', '6', '4', '2', '4.5', '3.5', '4'],
    plek: [[-20, 5], [0, -16], [0, 24], [22, 5], [-20, -4], [22, -4], [22, -2], [-25, 0], [25, 6], [20, -8]],
    spline: x => { const v = x - 3, w = 1 - v; return (w * w * w * 1 + (3 * v * v * v - 6 * v * v + 4) * 7 + (-3 * v * v * v + 3 * v * v + 3 * v + 1) * 1 + v * v * v * 7) / 6; },
    lijnen: [[0, 1, 0], [1, 2, 0], [2, 3, 0], [4, 5, 2], [5, 6, 3], [7, 8, 5]], start: 4,
    meng: [[0, 1, 4], [1, 2, 5], [2, 3, 6], [4, 5, 7], [5, 6, 8], [7, 8, 9]],
  },
};
/* onder de as: de B-splines N_i die bij de gegeven c_i horen, met hun waarde in x.
   vb.as zijn alle knooppunten 0, 1, …, 2k+1; dik is het stuk op het interval van de spline */
function deboorBsplines(vb, meng) {
  const { X, x: xs, knopen } = vb, T = vb.as, orde = T.length / 2, as = vb.h || 218, basis = as + 96;
  const Yb = v => basis - v * 52;
  let g = '<line x1="20" y1="' + basis + '" x2="420" y2="' + basis + '" style="stroke:var(--line);stroke-width:2"/>', stippen = '', top = 0;
  for (let i = 0; i < orde; i++) {
    const kl = meng && i === meng[0] ? 'var(--warm)' : meng && i === meng[1] ? 'var(--ok)' : 'var(--muted)';
    const N = x => Nrec(T, i, orde, x);
    const pad = (a, b, dikte) => '<polyline points="' + linspace(a, b, 20 * Math.round(b - a) + 1).map(v => X(v) + ',' + Yb(N(Math.min(v, b - 1e-9)))).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:' + dikte + '"/>';
    const midden = i + orde / 2;
    g += pad(i, i + orde, 1.2) + pad(knopen[0], knopen[1], 3)
      + '<text x="' + X(midden) + '" y="' + (Yb(N(midden)) - 6) + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">N<tspan dy="4" font-size="10">' + i + '</tspan></text>';
    stippen += '<circle cx="' + X(xs) + '" cy="' + Yb(N(xs)) + '" r="3.5" style="fill:var(--hot)"/>';
    top = Math.max(top, N(xs));
  }
  return g + '<line x1="' + X(xs) + '" y1="' + basis + '" x2="' + X(xs) + '" y2="' + Yb(top) + '" style="stroke:var(--hot);stroke-width:1.5;stroke-dasharray:3 4"/>' + stippen;
}
/* de tekening in stap i: welke twee punten worden gemengd */
function deboorSchets(vb, stap) {
  const { X, Y, P, naam, plek, x: xs, knopen } = vb, as = vb.h || 218; // knopen: het interval van de spline; vb.as: de knooppunten op de as
  const A = 'var(--warm)', B = 'var(--ok)', N = 'var(--hot)';
  const meng = stap ? vb.meng[stap - 1] : null;
  const lijn = (p, q, stijl) => '<line x1="' + X(P[p][0]) + '" y1="' + Y(P[p][1]) + '" x2="' + X(P[q][0]) + '" y2="' + Y(P[q][1]) + '" style="' + stijl + '"/>';
  const dun = 'stroke:var(--muted);stroke-width:1.3;stroke-dasharray:5 4';
  const kromme = linspace(knopen[0], knopen[1], 41).map(v => X(v) + ',' + Y(vb.spline(v))).join(' ');
  const ronde = meng ? vb.niveau[meng[2]] : 0, te = i => !vb.niveau[i] || vb.niveau[i] >= ronde - 1;
  let g = '<line x1="20" y1="' + as + '" x2="420" y2="' + as + '" style="stroke:var(--line);stroke-width:2"/>'
    + vb.as.map(t => '<line x1="' + X(t) + '" y1="' + (as - 5) + '" x2="' + X(t) + '" y2="' + (as + 5) + '" style="stroke:var(--muted);stroke-width:2"/><text x="' + X(t) + '" y="' + (as + 19) + '" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + t + '</text>').join('')
    + '<line x1="' + X(xs) + '" y1="' + as + '" x2="' + X(xs) + '" y2="' + Y(vb.spline(xs)) + '" style="stroke:' + N + ';stroke-width:1.5;stroke-dasharray:3 4"/>'
    + '<text x="' + X(xs) + '" y="' + (as + 19) + '" text-anchor="middle" style="fill:' + N + ';font-size:13px;font-weight:700">x = ' + xs + '</text>'
    + vb.lijnen.map(([p, q, vanaf]) => (stap >= vanaf && te(p) && te(q) ? lijn(p, q, dun) : '')).join('')
    + '<polyline points="' + kromme + '" style="fill:none;stroke:var(--accent);stroke-width:3.5"/>';
  g += deboorBsplines(vb, meng);
  if (meng) {
    const [p, q] = meng;
    // het lijnstuk waarop gemengd wordt, met een gekleurde ring om zijn twee uiteinden
    g += lijn(p, q, 'stroke:var(--ink);stroke-width:2.5')
      + [[p, A], [q, B]].map(([i, kl]) => '<circle cx="' + X(P[i][0]) + '" cy="' + Y(P[i][1]) + '" r="10" style="fill:none;stroke:' + kl + ';stroke-width:3"/>').join('');
  }
  const zichtbaar = P.map((_, i) => i).slice(0, vb.start + stap).filter(te);
  zichtbaar.forEach(i => {
    const x = X(P[i][0]), y = Y(P[i][1]), nieuw = meng && i === meng[2], eind = i === P.length - 1 && stap === vb.meng.length;
    const kl = nieuw || eind ? N : 'var(--ink)';
    // het nieuwe punt schuift van ouder A naar zijn plaats
    const schuif = nieuw ? '<animateTransform attributeName="transform" type="translate" from="' + (X(P[meng[0]][0]) - x) + ' ' + (Y(P[meng[0]][1]) - y) + '" to="0 0" dur="0.9s" fill="freeze"/>' : '';
    g += '<g>' + schuif + '<circle cx="' + x + '" cy="' + y + '" r="' + (nieuw ? 7 : 5) + '" style="fill:' + kl + '"/>'
      + '<text x="' + (x + plek[i][0]) + '" y="' + (y + plek[i][1]) + '" text-anchor="middle" style="fill:' + kl + ';font-size:14px;font-weight:700">' + naam[i] + '</text></g>';
  });
  return '<svg viewBox="0 0 440 ' + (as + 106) + '" style="display:block;width:100%;height:auto;margin:6px 0" role="img" aria-label="Het schema van de Boor, stap ' + stap + '">' + g + '</svg>';
}
/* rechts naast de tekening: de tabel van de Boor, die per stap een vakje verder is ingevuld.
   Elk nieuw punt komt in de rij van zijn rechterouder, in de kolom van zijn ronde. */
function deboorTabel(vb, stap) {
  const rij = vb.P.map((_, i) => i);
  vb.meng.forEach(([, q, nieuw]) => { rij[nieuw] = rij[q]; });
  const m = stap ? vb.meng[stap - 1] : [], kleur = i => (i === m[0] ? 'var(--warm)' : i === m[1] ? 'var(--ok)' : i === m[2] ? 'var(--hot)' : '');
  const kolommen = Math.max(...vb.niveau) + 1;
  const vak = (inhoud, stijl) => '<span style="display:inline-block;box-sizing:border-box;width:52px;height:34px;line-height:30px;border:2px solid transparent;border-radius:8px;text-align:center;' + (stijl || '') + '">' + inhoud + '</span>';
  const lijn = (inhoud, extra) => '<div style="display:flex;justify-content:center;gap:4px;' + (extra || '') + '">' + inhoud + '</div>';
  let h = lijn(Array.from({ length: kolommen }, (_, r) => vak(vb.koppen ? vb.koppen[r] : 'c<sup>[' + r + ']</sup>', 'color:var(--muted);font-size:14px;white-space:nowrap')).join(''), 'border-bottom:1px solid var(--line);margin-bottom:6px');
  for (let y = 0; y < vb.start; y++) {
    h += lijn(Array.from({ length: kolommen }, (_, r) => {
      const i = vb.P.findIndex((_, i) => rij[i] === y && vb.niveau[i] === r);
      if (i < 0 || i >= vb.start + stap) return vak('');
      const kl = kleur(i);
      return vak(vb.naam[i], kl ? 'border-color:' + kl + ';color:' + kl : '');
    }).join(''), 'margin:2px 0');
  }
  return '<div style="flex:1 1 230px;font-weight:700;font-size:17px;font-variant-numeric:tabular-nums">' + h + '</div>';
}

/* links: waaruit een vakje van de tabel wordt berekend; rechts: de nieuwe waarde ligt altijd tussen de twee oude */
function convexFiguur() {
  const A = 'var(--warm)', B = 'var(--ok)', N = 'var(--hot)';
  const c = (i, r) => 'c<tspan dy="5" font-size="11">' + i + '</tspan><tspan dy="-12" font-size="11">[' + r + ']</tspan>';
  const vak = (x, y, i, r, kl) => '<rect x="' + x + '" y="' + y + '" width="80" height="36" rx="8" style="fill:none;stroke:' + kl + ';stroke-width:2"/>'
    + '<text x="' + (x + 40) + '" y="' + (y + 23) + '" text-anchor="middle" style="fill:' + kl + ';font-size:15px;font-weight:700">' + c(i, r) + '</text>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:14px;font-weight:700">' + t + '</text>';
  const pijl = (x1, y1, x2, y2, kl) => {
    const h = Math.atan2(y2 - y1, x2 - x1), punt = d => (x2 - 9 * Math.cos(h + d)) + ',' + (y2 - 9 * Math.sin(h + d));
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + kl + ';stroke-width:2.5"/><polygon points="' + x2 + ',' + y2 + ' ' + punt(0.45) + ' ' + punt(-0.45) + '" style="fill:' + kl + '"/>';
  };
  return '<svg viewBox="0 0 520 130" role="img" aria-label="een nieuwe waarde is een gewogen gemiddelde van de waarde links en linksboven, en ligt er dus tussen" style="display:block;width:100%;max-width:520px;height:auto;margin:10px 0 16px">'
    + vak(10, 10, 'i−1', 'r−1', A) + vak(10, 80, 'i', 'r−1', B) + vak(180, 80, 'i', 'r', N)
    + pijl(92, 34, 178, 86, A) + pijl(92, 100, 178, 100, B)
    + tekst(152, 52, '1 − α', A) + tekst(135, 118, 'α', B)
    + '<line x1="320" y1="70" x2="500" y2="70" style="stroke:var(--muted);stroke-width:4;stroke-linecap:round"/>'
    + '<circle cx="320" cy="70" r="7" style="fill:' + A + '"/><circle cx="500" cy="70" r="7" style="fill:' + B + '"/><circle cx="445" cy="70" r="8" style="fill:' + N + '"/>'
    + tekst(320, 100, c('i−1', 'r−1'), A) + tekst(500, 100, c('i', 'r−1'), B) + tekst(445, 46, c('i', 'r'), N) + '</svg>';
}

/* de afgeleide van het kwadratische voorbeeld, in dezelfde vorm als de tabel van de Boor */
const BOOR_AFG = {
  P: [0, 0, 0, 0, 0, 0], niveau: [0, 0, 0, 1, 1, 2], start: 3, meng: [[0, 1, 3], [1, 2, 4], [3, 4, 5]],
  naam: ['1', '4', '2', '3', '−2', '0.5'], koppen: ['c<sup>(0)</sup>', 'c<sup>(1)</sup>', 's′(2.5)'],
};
/* boven de spline s, onder haar afgeleide s′: de coëfficiënten van s′ zijn de hellingen van de stippellijnen */
function deboorAfgSchets(vb, stap) {
  const X = x => 30 + (x - 1) * 127, Y = y => 180 - (y - 0.6) * 42, Z = v => 262 - v * 19;
  const A = 'var(--warm)', B = 'var(--ok)', N = 'var(--hot)', ink = 'var(--ink)';
  const lijn = (x1, y1, x2, y2, stijl) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + stijl + '"/>';
  const tekst = (x, y, t, kl, maat) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:' + (maat || 14) + 'px;font-weight:700">' + t + '</text>';
  const ring = (x, y, kl) => '<circle cx="' + x + '" cy="' + y + '" r="10" style="fill:none;stroke:' + kl + ';stroke-width:3"/>';
  const punt = (x, y, t, dx, dy, nieuw, van) => '<g>' + (nieuw && van ? '<animateTransform attributeName="transform" type="translate" from="' + (van[0] - x) + ' ' + (van[1] - y) + '" to="0 0" dur="0.9s" fill="freeze"/>' : '')
    + '<circle cx="' + x + '" cy="' + y + '" r="' + (nieuw ? 7 : 5) + '" style="fill:' + (nieuw ? N : ink) + '"/>' + tekst(x + dx, y + dy, t, nieuw ? N : ink) + '</g>';
  const C = [[1.5, 1], [2.5, 4], [3.5, 2]].map(([x, y]) => [X(x), Y(y)]), D = [[X(2), Z(3)], [X(3), Z(-2)]], E = [X(2.5), Z(0.5)];
  const midden = i => [(C[i][0] + C[i + 1][0]) / 2, (C[i][1] + C[i + 1][1]) / 2];
  const dun = 'stroke:var(--muted);stroke-width:1.3;stroke-dasharray:5 4';
  let g = lijn(X(2.5), Y(3.375), X(2.5), 330, 'stroke:' + N + ';stroke-width:1.5;stroke-dasharray:3 4')
    + lijn(20, Z(0), 420, Z(0), 'stroke:var(--line);stroke-width:2') + lijn(20, 330, 420, 330, 'stroke:var(--line);stroke-width:2')
    + [1, 2, 3, 4].map(t => lijn(X(t), 325, X(t), 335, 'stroke:var(--muted);stroke-width:2') + tekst(X(t), 349, t, 'var(--muted)', 12)).join('')
    + tekst(X(2.5), 349, 'x = 2.5', N, 13) + tekst(12, 50, 's', 'var(--muted)') + tekst(12, Z(0) - 8, 's′', 'var(--muted)')
    + lijn(...C[0], ...C[1], dun) + lijn(...C[1], ...C[2], dun)
    + '<polyline points="' + linspace(0, 1, 41).map(v => X(2 + v) + ',' + Y((1 - v) * (1 - v) / 2 * 1 + (0.5 + v - v * v) * 4 + v * v / 2 * 2)).join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:3.5"/>';
  if (stap === 1 || stap === 2) {
    const i = stap - 1, m = midden(i);
    g += lijn(...C[i], ...C[i + 1], 'stroke:' + ink + ';stroke-width:2.5') + ring(...C[i], A) + ring(...C[i + 1], B)
      + tekst(m[0] + (i ? 40 : -40), m[1], 'helling ' + vb.naam[3 + i], N, 13);
  }
  if (stap >= 2) g += lijn(...D[0], ...D[1], 'stroke:var(--accent);stroke-width:3');
  if (stap === 3) g += lijn(X(2.1), Y(3.175), X(2.9), Y(3.575), 'stroke:' + N + ';stroke-width:2.5') + tekst(X(2.5) + 62, Y(3.375) - 14, 'helling 0.5', N, 13)
    + ring(...D[0], A) + ring(...D[1], B);
  g += punt(...C[0], '1', -22, 5) + punt(...C[1], '4', 0, -17) + punt(...C[2], '2', 23, 5);
  if (stap >= 1) g += punt(...D[0], '3', -22, 5, stap === 1, midden(0));
  if (stap >= 2) g += punt(...D[1], '−2', 25, 5, stap === 2, midden(1));
  if (stap === 3) g += punt(...E, '0.5', 20, -8, true, D[0]);
  return '<svg viewBox="0 0 440 356" style="display:block;width:100%;height:auto;margin:6px 0" role="img" aria-label="De afgeleide van de spline, stap ' + stap + '">' + g + '</svg>';
}

/* de figuur met de tabel ernaast; bij meer dan één stap loopt ze vanzelf rond zolang ze in beeld is */
function boorAnimatie(root, vb, schets) {
  const { c, out } = DEMO.fig(root);
  const teken = i => { out.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px"><div style="flex:2 1 320px">' + schets(vb, i) + '</div>' + deboorTabel(vb, i) + '</div>'; };
  if (vb.meng.length === 1) return teken(1);
  let i = 0, tel = 0, klok = null, zichtbaar = false;
  teken(0);
  new IntersectionObserver(es => {
    const was = zichtbaar; zichtbaar = es[es.length - 1].isIntersecting;
    if (zichtbaar === was) return;
    clearInterval(klok);
    if (!zichtbaar) return;
    if (i) { teken(i = 0); } // opnieuw in beeld: van voren
    tel = 0;
    klok = setInterval(() => {
      if (!c.isConnected) return clearInterval(klok);
      tel = (tel + 1) % (vb.meng.length + 2); // de laatste stap blijft één tel langer staan
      const nu = Math.min(tel, vb.meng.length);
      if (nu !== i) teken(i = nu);
    }, 2500);
  }).observe(out);
}

lessons.push({
  id: 'h5-deboor', title: 'Evalueren en afleiden met de Boor',
  lead: 'Hoe reken je met een spline in B-splinevorm? Het algoritme van de Boor evalueert hem door herhaald lineair te interpoleren tussen coëfficiënten. De afgeleide is opnieuw een spline, met coëfficiënten uit verschillen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Operaties op splinefuncties in B-splinevoorstelling</h2>
<p>Schrijf een spline \(s(x)\) als een lineaire combinatie van \(n+k\) B-splines.</p>
$$s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x). \tag{5.32}$$
<p>In die vorm kan je hem snel evalueren en afleiden.</p>${lineaireCombinatie()}
<h3>Het evalueren van een splinefunctie</h3>
<p>Het algoritme van Carl de Boor (1972) is zeer efficiënt en stabiel. Je hoeft de B-splines niet apart uit te rekenen. Het steunt op de recursie voor genormaliseerde B-splines.</p></div>`);
    add(root, B('stelling', ' 5.3.3: de Boor', tex`<p>Zij \(x\in[t_j,t_{j+1})\). Dan is \(s(x)=c_j^{[k]}\). Hier is \(c_i^{[0]}=c_i\), en \(c_i^{[r]}\) volgt uit</p>
$$\begin{aligned}c_i^{[r]}&=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]}\quad\text{met}\\\alpha_{i,r}&=\frac{x-t_i}{t_{i+k+1-r}-t_i}.\end{aligned} \tag{5.33}$$`));
    add(root, P(tex`<p>Vul (5.27) in in (5.32) en vervang in de tweede som \(i+1\) door \(i\).</p>
$$\begin{aligned}s(x)&=\sum_{i=-k}^{n-1}c_i\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x).\end{aligned}$$
<p>De randtermen \(N_{-k,k}\) en \(N_{n,k}\) vallen weg, want ze zijn nul op \([t_0,t_n)\). Met \(c_i^{[0]}=c_i\) is</p>
$$c_i^{[1]}=\alpha_{i,1}\,c_i^{[0]}+(1-\alpha_{i,1})\,c_{i-1}^{[0]}\quad\text{met}\quad\alpha_{i,1}=\frac{x-t_i}{t_{i+k}-t_i}. \tag{5.34}$$
<p>Op dezelfde manier ga je verder.</p>
$$s(x)=\sum_{i=-(k-r)}^{n-1}c_i^{[r]}N_{i,k+1-r}(x)=\dots=\sum_{i=0}^{n-1}c_i^{[k]}N_{i,1}(x),$$
<p>met \(c_i^{[r]}\) zoals in (5.33). Voor \(x\in[t_j,t_{j+1})\) zijn alle B-splines van orde 1 nul, behalve \(N_{j,1}(x)\), die er 1 is. Dus \(s(x)=c_j^{[k]}\).</p>`));
    add(root, tex`<div class="prose"><p>Je werkt in een tabel. Enkel de \(k+1\) coëfficiënten \(c_{j-k},\dots,c_j\) doen mee, want de andere B-splines zijn nul in \(x\).</p>
$$\begin{array}{llllll}c_{j-k}^{[0]}=c_{j-k}\\c_{j-k+1}^{[0]}=c_{j-k+1}&c_{j-k+1}^{[1]}\\c_{j-k+2}^{[0]}=c_{j-k+2}&c_{j-k+2}^{[1]}&c_{j-k+2}^{[2]}\\\ \vdots&\ \vdots&\ \vdots&\ddots\\c_{j-1}^{[0]}=c_{j-1}&c_{j-1}^{[1]}&\cdots&\cdots&c_{j-1}^{[k-1]}\\c_j^{[0]}=c_j&c_j^{[1]}&\cdots&\cdots&c_j^{[k-1]}&c_j^{[k]}=s(x)\end{array}$$
<p>In het punt \(b\) neem je \(j=n-1\).</p>
<p><b>Waarom is dit zo stabiel?</b> Voor de betrokken indices is \(t_i\le t_j\le x\lt t_{j+1}\le t_{i+k+1-r}\), dus \(0\le\alpha_{i,r}\le1\). Elke nieuwe waarde is een convexe combinatie van de waarden links en linksboven, en ligt er dus tussenin.</p>${convexFiguur()}
<p>Hieronder drie voorbeelden, van graad 1 tot 3. Telkens zijn de knooppunten \(t_i=i\), en dat zijn de getallen op de horizontale as. Onder de as staan de B-splines \(N_{i,k+1}\), elk bij zijn coëfficiënt \(c_i\). De eerste is \(c_0\).</p>
</div>`);
    for (const vb of [BOOR_VB.lineair, BOOR_VB.kwadratisch, BOOR_VB.kubisch]) boorAnimatie(root, vb, deboorSchets);
    add(root, tex`<div class="prose">
<h3>Het differentiëren van een splinefunctie</h3>
<p>Met (5.31) vind je ook de afgeleiden van een spline.</p></div>`);
    add(root, B('stelling', ' 5.3.4', tex`<p>De afgeleide van orde \(r\) van een spline \(s(x)\) is</p>
$$s^{(r)}(x)=\sum_{i=-(k-r)}^{n-1}c_i^{(r)}N_{i,k+1-r}(x), \tag{5.35}$$
<p>met \(c_i^{(0)}=c_i\) en</p>
$$c_i^{(r)}=(k+1-r)\,\frac{c_i^{(r-1)}-c_{i-1}^{(r-1)}}{t_{i+k+1-r}-t_i}. \tag{5.36}$$
<p>Voor \(r=k\) geeft (5.35) de rechterafgeleide.</p>`));
    add(root, P(tex`<p>We bewijzen het geval \(r=1\). Hogere afgeleiden volgen met inductie.</p>
$$\begin{aligned}s'(x)&=\sum_{i=-k}^{n-1}c_i^{(0)}N_{i,k+1}'(x)\\&=\sum_{i=-k}^{n-1}c_i^{(0)}\,k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{(1)}N_{i,k}(x),\end{aligned}$$
<p>waarbij je in de tweede som \(i+1\) door \(i\) vervangt. De coëfficiënt is</p>
$$c_i^{(1)}=k\,\frac{c_i^{(0)}-c_{i-1}^{(0)}}{t_{i+k}-t_i}. \tag{5.37}$$`));
    add(root, tex`<div class="prose"><p>De \(r\)-de afgeleide van een spline van graad \(k\) is dus een spline van graad \(k-r\). In een punt \(x\in[t_j,t_{j+1})\) gaat dat in twee stappen.</p>
<p><b>Stap 1.</b> Bereken de nieuwe coëfficiënten met (5.36). Je start met de coëfficiënten van de B-splines die in \(x\) niet nul zijn. De laatste kolom geeft de coëfficiënten van de afgeleide.</p>$$\begin{array}{llllll}c_{j-k}^{(0)}=c_{j-k}\\c_{j-k+1}^{(0)}=c_{j-k+1}&c_{j-k+1}^{(1)}\\c_{j-k+2}^{(0)}=c_{j-k+2}&c_{j-k+2}^{(1)}\\\ \vdots&\ \vdots&\ddots\\c_j^{(0)}=c_j&c_j^{(1)}&\cdots&c_{j-k+r}^{(r)}&\cdots&c_j^{(r)}\end{array}$$
<p><b>Stap 2.</b> Pas op die laatste kolom het schema van de Boor toe, nu voor graad \(k-r\).</p>
<p>Wil je de linkerafgeleide in het eindpunt \(b\), neem dan \(j=n-1\).</p>
</div>`);
    boorAnimatie(root, BOOR_AFG, deboorAfgSchets);
    add(root, tex`<div class="prose"><h2>Demo, de Boor stap voor stap</h2></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const t = [0, 0.1, 0.3, 0.5, 0.8, 1], k = 3, T = extend(t, k, 0.1);
      let x = 0, stap = 1;
      const cc = [0.2, 1.0, -0.4, 0.8, 1.4, 0.3, -0.6, 0.5];
      const COL = ['var(--warm)', 'var(--ok)', 'var(--ink)', 'var(--hot)'];
      const X = z => 20 + (z + 0.15) * 500, Y = v => 300 - (v + 0.75) * 120;
      const lijn = (pts, stijl) => '<path d="' + pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('') + '" style="fill:none;' + stijl + '"/>';
      const stip = (p, r, kleur) => '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + r + '" style="fill:' + kleur + '"/>';
      /* het de Boor-punt met index i na r stappen ligt boven (r·x + t_{i+1} + … + t_{i+k−r}) / k */
      const abscis = (i, r) => { let v = r * x; for (let q = 1; q <= k - r; q++) v += T[i + q]; return v / k; };
      const spline = linspace(0, 1, 301).map(z => [z, splineVal(T, cc, k, z)]);
      const draw = () => {
        const db = deBoor(T, cc, k, x), J = db.J, start = cc.map((v, j) => [abscis(j, 0), v]);
        let h = '<svg viewBox="0 0 660 320" width="660" role="img" aria-label="de stappen van de Boor op de spline" style="display:block;max-width:100%;height:auto;margin:6px auto">'
          + lijn([[x, -0.72], [x, db.val]], 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4')
          + lijn(start, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4;opacity:.6') + start.map(p => stip(p, 3, 'var(--muted)')).join('')
          + lijn(spline, 'stroke:var(--accent);stroke-width:3.5');
        for (let r = 0; r <= stap; r++) {
          const pts = db.tab[r].map((v, n) => [abscis(J - k + r + n, r), v]), nu = r === stap;
          h += '<g style="opacity:' + (nu ? 1 : 0.4) + '">' + lijn(pts, 'stroke:' + COL[r] + ';stroke-width:' + (nu ? 2.5 : 1.5)) + pts.map(p => stip(p, nu ? 7 : 4, COL[r])).join('') + '</g>';
        }
        h += '<text x="16" y="24" style="fill:var(--muted);font-size:15px;font-weight:700">stap ' + stap + '</text>';
        h += '<text x="' + X(x) + '" y="316" text-anchor="middle" style="fill:currentColor;font-size:14px">x</text></svg>';
        out.innerHTML = h;
      };
      // zonder bediening: x loopt van links naar rechts, daarna hetzelfde met een stap meer (1, 2, 3 en opnieuw)
      const DUUR = 5, RUST = 1; // seconden per doorgang, en even stilstaan rechts
      let klok = 0, vorige = null, zichtbaar = false;
      const tik = nu => {
        if (!zichtbaar || !c.isConnected) return;
        if (vorige !== null) klok = (klok + Math.min(0.1, (nu - vorige) / 1000)) % (k * (DUUR + RUST));
        vorige = nu;
        stap = 1 + Math.floor(klok / (DUUR + RUST));
        x = Math.min(1, (klok % (DUUR + RUST)) / DUUR);
        draw();
        requestAnimationFrame(tik);
      };
      draw();
      new IntersectionObserver(es => {
        const was = zichtbaar; zichtbaar = es[es.length - 1].isIntersecting;
        if (zichtbaar && !was) { klok = 0; vorige = null; requestAnimationFrame(tik); }
      }).observe(out);
    }
    ui.quiz(root, { q: 'Hoeveel coëfficiënten heb je nodig om een kubische spline in één punt te evalueren met de Boor?',
      opts: ['3', '4', 'alle n + 3'], correct: 1, why: 'In een punt zijn hoogstens k + 1 = 4 B-splines niet nul, dus enkel c_{j−3}, …, c_j doen mee.' });
  },
});
