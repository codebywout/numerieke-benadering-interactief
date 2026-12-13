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
    x: 2.5, X: x => 30 + (x - 1) * 127, Y: y => 190 - (y - 0.6) * 46, knopen: [2, 3], as: [1, 2, 3, 4],
    P: [[1.5, 1], [2.5, 4], [3.5, 2], [2.25, 3.25], [2.75, 3.5], [2.5, 3.375]], niveau: [0, 0, 0, 1, 1, 2], naam: ['1', '4', '2', '3.25', '3.5', '3.375'],
    plek: [[-22, 5], [0, -17], [23, 5], [-34, -7], [34, -9], [30, 18]],
    spline: x => { const v = x - 2; return (1 - v) * (1 - v) / 2 * 1 + (0.5 + v - v * v) * 4 + v * v / 2 * 2; },
    lijnen: [[0, 1, 0], [1, 2, 0], [3, 4, 2]], start: 3,
    meng: [[0, 1, 3], [1, 2, 4], [3, 4, 5]],
  },
  kubisch: {
    x: 3.5, X: x => 20 + (x - 1) * 80, Y: y => 250 - y * 32, h: 248, knopen: [3, 4], as: [1, 2, 3, 4, 5, 6],
    P: [[2, 1], [3, 7], [4, 1], [5, 7], [17 / 6, 6], [3.5, 4], [25 / 6, 2], [10 / 3, 4.5], [11 / 3, 3.5], [3.5, 4]],
    niveau: [0, 0, 0, 0, 1, 1, 1, 2, 2, 3],
    naam: ['1', '7', '1', '7', '6', '4', '2', '4.5', '3.5', '4'],
    plek: [[-20, 5], [0, -16], [0, 24], [22, 5], [-20, -4], [22, -4], [22, -2], [-25, 0], [25, 6], [20, -8]],
    spline: x => { const v = x - 3, w = 1 - v; return (w * w * w * 1 + (3 * v * v * v - 6 * v * v + 4) * 7 + (-3 * v * v * v + 3 * v * v + 3 * v + 1) * 1 + v * v * v * 7) / 6; },
    lijnen: [[0, 1, 0], [1, 2, 0], [2, 3, 0], [4, 5, 2], [5, 6, 3], [7, 8, 5]], start: 4,
    meng: [[0, 1, 4], [1, 2, 5], [2, 3, 6], [4, 5, 7], [5, 6, 8], [7, 8, 9]],
  },
};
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
  return '<svg viewBox="0 0 440 ' + (as + 24) + '" style="display:block;width:100%;height:auto;margin:6px 0" role="img" aria-label="Het schema van de Boor, stap ' + stap + '">' + g + '</svg>';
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
  let h = lijn(Array.from({ length: kolommen }, (_, r) => vak('c<sup>[' + r + ']</sup>', 'color:var(--muted);font-size:14px')).join(''), 'border-bottom:1px solid var(--line);margin-bottom:6px');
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

/* boven de kwadratische spline op [2, 3] met haar raaklijn in 2.5, onder de afgeleide (van 3 naar −2) */
function afgeleideVoorbeeld() {
  const X = x => 60 + (x - 2) * 280, boven = y => 120 - (y - 2.5) * 90, onder = y => 210 - y * 22;
  const lijn = (pts, Y, stijl) => '<path d="' + pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('') + '" style="fill:none;' + stijl + '"/>';
  const punt = (x, y, kleur) => '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:' + kleur + '"/>';
  const tekst = (x, y, t) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:currentColor;font-size:13px">' + t + '</text>';
  const spline = linspace(2, 3, 41).map(x => { const u = x - 2; return [x, (1 - u) * (1 - u) / 2 * 1 + (0.5 + u - u * u) * 4 + u * u / 2 * 2]; });
  return '<svg viewBox="0 0 400 275" width="400" role="img" aria-label="de spline met haar raaklijn in 2.5 en daaronder de afgeleide" style="display:block;max-width:100%;height:auto;margin:10px 0 16px">'
    + '<path d="M' + X(2.5) + ',' + boven(3.375) + 'L' + X(2.5) + ',' + onder(0) + '" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4"/>'
    + lijn(spline, boven, 'stroke:var(--accent);stroke-width:3')
    + lijn([[2.2, 3.225], [2.8, 3.525]], boven, 'stroke:var(--hot);stroke-width:2')
    + lijn([[2, 0], [3, 0]], onder, 'stroke:var(--muted);stroke-width:1')
    + lijn([[2, 3], [3, -2]], onder, 'stroke:var(--ok);stroke-width:2.6')
    + punt(X(2.5), boven(3.375), 'var(--hot)') + tekst(X(2.5), boven(3.375) - 13, 'helling 0.5')
    + punt(X(2), onder(3), 'var(--warm)') + tekst(X(2) - 18, onder(3) + 5, '3')
    + punt(X(3), onder(-2), 'var(--warm)') + tekst(X(3) + 20, onder(-2) + 5, '−2')
    + punt(X(2.5), onder(0.5), 'var(--hot)') + tekst(X(2.5) + 20, onder(0.5) - 6, '0.5')
    + tekst(20, boven(3) + 5, 's') + tekst(20, onder(0) + 5, 's′') + '</svg>';
}

lessons.push({
  id: 'h5-deboor', title: 'Evalueren en afleiden met de Boor',
  lead: 'Hoe reken je met een spline in B-splinevorm? Het algoritme van de Boor evalueert hem door herhaald lineair te interpoleren tussen coëfficiënten. De afgeleide is opnieuw een spline, met coëfficiënten uit verschillen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Operaties op splinefuncties in B-splinevoorstelling</h2>
<p>Je kan een spline \(s(x)\) schrijven als een lineaire combinatie van \(n+k\) B-splines.</p>
$$s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x). \tag{5.32}$$
<p>Die voorstelling leent zich goed tot een snelle evaluatie en differentiatie van de spline.</p>
${lineaireCombinatie()}
<h3>Het evalueren van een splinefunctie</h3>
<p>Carl de Boor stelde in 1972 een zeer efficiënt en stabiel algoritme voor om \(s(x)\) te evalueren zonder eerst de B-splines apart uit te rekenen. Het algoritme steunt op de recursie voor genormaliseerde B-splines.</p></div>`);
    add(root, B('stelling', ' 5.3.3: de Boor', tex`<p>Zij \(x\in[t_j,t_{j+1})\). Dan is \(s(x)=c_j^{[k]}\). Hier is \(c_i^{[0]}=c_i\), en \(c_i^{[r]}\) volgt uit</p>
$$\begin{aligned}c_i^{[r]}&=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]}\quad\text{met}\\\alpha_{i,r}&=\frac{x-t_i}{t_{i+k+1-r}-t_i}.\end{aligned} \tag{5.33}$$`));
    add(root, P(tex`<p>Vul (5.27) in in (5.32) en vervang in de tweede som \(i+1\) door \(i\).</p>
$$\begin{aligned}s(x)&=\sum_{i=-k}^{n-1}c_i\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x).\end{aligned}$$
<p>De randtermen \(N_{-k,k}\) en \(N_{n,k}\) vallen weg, want ze zijn nul op \([t_0,t_n)\). Met \(c_i^{[0]}=c_i\) is</p>
$$c_i^{[1]}=\alpha_{i,1}\,c_i^{[0]}+(1-\alpha_{i,1})\,c_{i-1}^{[0]}\quad\text{met}\quad\alpha_{i,1}=\frac{x-t_i}{t_{i+k}-t_i}. \tag{5.34}$$
<p>Op dezelfde manier ga je verder.</p>
$$s(x)=\sum_{i=-(k-r)}^{n-1}c_i^{[r]}N_{i,k+1-r}(x)=\dots=\sum_{i=0}^{n-1}c_i^{[k]}N_{i,1}(x),$$
<p>met \(c_i^{[r]}\) zoals in (5.33). Voor \(x\in[t_j,t_{j+1})\) zijn alle B-splines van orde 1 nul, behalve \(N_{j,1}(x)\), die er 1 is. Dus \(s(x)=c_j^{[k]}\).</p>`));
    add(root, tex`<div class="prose"><p>Je ordent de berekeningen in een tabel. Enkel de \(k+1\) coëfficiënten \(c_{j-k},\dots,c_j\) van de B-splines die in \(x\) niet nul zijn, doen mee.</p>
$$\begin{array}{llllll}c_{j-k}^{[0]}=c_{j-k}\\c_{j-k+1}^{[0]}=c_{j-k+1}&c_{j-k+1}^{[1]}\\c_{j-k+2}^{[0]}=c_{j-k+2}&c_{j-k+2}^{[1]}&c_{j-k+2}^{[2]}\\\ \vdots&\ \vdots&\ \vdots&\ddots\\c_{j-1}^{[0]}=c_{j-1}&c_{j-1}^{[1]}&\cdots&\cdots&c_{j-1}^{[k-1]}\\c_j^{[0]}=c_j&c_j^{[1]}&\cdots&\cdots&c_j^{[k-1]}&c_j^{[k]}=s(x)\end{array}$$
<p>Wil je \(s(x)\) evalueren in het punt \(b\), dan voer je het algoritme uit met \(j=n-1\).</p>
<p>In de tabel is \(0\le\alpha_{i,r}\le1\), want \(t_i\le t_j\le x\lt t_{j+1}\le t_{i+k+1-r}\) voor de betrokken indices. Elke nieuwe waarde is dus een convexe combinatie van de twee waarden links en linksboven. Daarom is het algoritme zo stabiel.</p>
${convexFiguur()}
<p>Hieronder enkele voorbeelden.</p>
</div>`);
    for (const vb of [BOOR_VB.lineair, BOOR_VB.kwadratisch, BOOR_VB.kubisch]) {
      const { c, out } = DEMO.fig(root);
      const teken = i => { out.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px"><div style="flex:2 1 320px">' + deboorSchets(vb, i) + '</div>' + deboorTabel(vb, i) + '</div>'; };
      // bij meer dan één stap loopt de figuur vanzelf rond, zolang ze in beeld is
      if (vb.meng.length === 1) teken(1); else {
        let i = 0, tel = 0, klok = null, zichtbaar = false;
        teken(0);
        const loop = () => {
          clearInterval(klok);
          if (!zichtbaar) return;
          klok = setInterval(() => {
            if (!c.isConnected) return clearInterval(klok);
            tel = (tel + 1) % (vb.meng.length + 2); // de laatste stap blijft één tel langer staan
            const nu = Math.min(tel, vb.meng.length);
            if (nu !== i) teken(i = nu);
          }, 2500);
        };
        new IntersectionObserver(es => {
          const was = zichtbaar; zichtbaar = es[es.length - 1].isIntersecting;
          if (zichtbaar && !was) { tel = 0; if (i) teken(i = 0); } // opnieuw in beeld: van voren
          if (zichtbaar !== was) loop();
        }).observe(out);
      }
    }
    add(root, tex`<div class="prose">
<h3>Het differentiëren van een splinefunctie</h3>
<p>Met de afgeleide van een genormaliseerde B-spline (5.31) vind je ook een formule voor de afgeleiden van een spline in B-splinevoorstelling.</p></div>`);
    add(root, B('stelling', ' 5.3.4', tex`<p>De afgeleide van orde \(r\) van een spline \(s(x)\) is</p>
$$s^{(r)}(x)=\sum_{i=-(k-r)}^{n-1}c_i^{(r)}N_{i,k+1-r}(x), \tag{5.35}$$
<p>met \(c_i^{(0)}=c_i\) en</p>
$$c_i^{(r)}=(k+1-r)\,\frac{c_i^{(r-1)}-c_{i-1}^{(r-1)}}{t_{i+k+1-r}-t_i}. \tag{5.36}$$
<p>Voor \(r=k\) geeft (5.35) de rechterafgeleide.</p>`));
    add(root, P(tex`<p>We bewijzen het geval \(r=1\). Hogere afgeleiden volgen met inductie.</p>
$$\begin{aligned}s'(x)&=\sum_{i=-k}^{n-1}c_i^{(0)}N_{i,k+1}'(x)\\&=\sum_{i=-k}^{n-1}c_i^{(0)}\,k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{(1)}N_{i,k}(x),\end{aligned}$$
<p>waarbij je in de tweede som \(i+1\) door \(i\) vervangt. De coëfficiënt is</p>
$$c_i^{(1)}=k\,\frac{c_i^{(0)}-c_{i-1}^{(0)}}{t_{i+k}-t_i}. \tag{5.37}$$`));
    add(root, tex`<div class="prose"><p>De \(r\)-de afgeleide van een spline van graad \(k\) is dus een spline van graad \(k-r\). Haar coëfficiënten volgen recursief uit (5.36). Wil je de afgeleide in een punt \(x\in[t_j,t_{j+1})\), dan zet je de coëfficiënten van de B-splines die in \(x\) niet nul zijn onder elkaar in een kolom. De berekeningen vormen dan een trapeziumvormige tabel. De laatste kolom geeft de coëfficiënten van de afgeleide.</p>
$$\begin{array}{llllll}c_{j-k}^{(0)}=c_{j-k}\\c_{j-k+1}^{(0)}=c_{j-k+1}&c_{j-k+1}^{(1)}\\c_{j-k+2}^{(0)}=c_{j-k+2}&c_{j-k+2}^{(1)}\\\ \vdots&\ \vdots&\ddots\\c_j^{(0)}=c_j&c_j^{(1)}&\cdots&c_{j-k+r}^{(r)}&\cdots&c_j^{(r)}\end{array}$$
<p>Om de afgeleide te evalueren, vertrek je van de laatste kolom van die tabel en pas je er het schema van de Boor op toe, nu voor graad \(k-r\).</p>
<p><b>Voorbeeld.</b> Neem \(k=2\), \(t_i=i\), \(c_0,c_1,c_2=1,4,2\) en bereken \(s'(2.5)\).</p>
$$\begin{array}{c|cc|c}i&c_i^{(0)}&c_i^{(1)}&\text{de Boor}\\\hline 0&1\\1&4&3\\2&2&-2&0.5=s'(2.5)\end{array}$$
<p><b>1. Verschillen</b> (5.36). Hier is \(c_i^{(1)}=2\,\dfrac{c_i-c_{i-1}}{t_{i+2}-t_i}=c_i-c_{i-1}\).</p>
$$c_1^{(1)}=4-1=3,\qquad c_2^{(1)}=2-4=-2.$$
<p><b>2. De Boor</b> voor graad 1, met \(\alpha=\dfrac{2.5-2}{3-2}=0.5\).</p>
$$s'(2.5)=0.5\cdot3+0.5\cdot(-2)=0.5.$$
${afgeleideVoorbeeld()}
</div>`);
    add(root, tex`<div class="prose"><h2>Demo, de Boor stap voor stap</h2>
<p>Elke stap legt nieuwe punten op de lijnstukken tussen de vorige, telkens één punt minder. Terwijl \(x\) van links naar rechts loopt, volgt het punt van stap 3 de spline.</p></div>`);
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
