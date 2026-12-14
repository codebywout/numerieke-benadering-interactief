/* =====================================================================
   Hoofdstuk 5 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

/* ---------- kleine figuren bij de vraag spline of veelterm van hoge graad ---------- */
/* interpolerende veelterm (Lagrange) en natuurlijke kubische spline door (xs, ys) */
function bvVeelterm(xs, ys) {
  return x => ys.reduce((s, y, i) => s + y * xs.reduce((l, xj, j) => (j === i ? l : l * (x - xj) / (xs[i] - xj)), 1), 0);
}
function bvSpline(xs, ys) {
  const n = xs.length - 1, h = xs.slice(1).map((x, i) => x - xs[i]);
  /* tweede afgeleiden M uit het tridiagonale stelsel, met M0 = Mn = 0 */
  const a = [], b = [], c = [], r = [];
  for (let i = 1; i < n; i++) { a.push(h[i - 1]); b.push(2 * (h[i - 1] + h[i])); c.push(h[i]); r.push(6 * ((ys[i + 1] - ys[i]) / h[i] - (ys[i] - ys[i - 1]) / h[i - 1])); }
  for (let i = 1; i < b.length; i++) { const m = a[i] / b[i - 1]; b[i] -= m * c[i - 1]; r[i] -= m * r[i - 1]; }
  const M = Array(n + 1).fill(0);
  for (let i = b.length - 1; i >= 0; i--) M[i + 1] = (r[i] - (i + 1 < b.length ? c[i] * M[i + 2] : 0)) / b[i];
  return x => {
    let i = 0; while (i < n - 1 && x > xs[i + 1]) i++;
    const t = xs[i + 1] - x, u = x - xs[i], hi = h[i];
    return (M[i] * t ** 3 + M[i + 1] * u ** 3) / (6 * hi) + (ys[i] / hi - M[i] * hi / 6) * t + (ys[i + 1] / hi - M[i + 1] * hi / 6) * u;
  };
}
const bvTekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
const bvPad = (g, l, r, X, Y, stijl) => '<polyline points="' + linspace(l, r, 200).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
const bvSvg = (h, aria, inhoud) => '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 14px">' + inhoud + '</svg>';

/* één punt verschuiven: de veelterm verandert overal, de spline vooral in de buurt */
function bvLokaalFiguur() {
  const xs = linspace(0, 8, 9), ys = xs.map(x => 0.9 + 0.35 * Math.sin(0.8 * x)), ys2 = ys.map((y, i) => (i === 2 ? y + 0.6 : y));
  const paneel = (x0, titel, maak) => {
    const X = x => x0 + 14 + x * 26, Y = v => 172 - v * 70, voor = maak(xs, ys), na = maak(xs, ys2);
    return bvTekst(x0 + 118, 16, titel, 'currentColor')
      + '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(8) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:1.5"/>'
      + bvPad(voor, 0, 8, X, Y, 'stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4')
      + bvPad(na, 0, 8, X, Y, 'stroke:var(--accent);stroke-width:2.8')
      + xs.map((x, i) => '<circle cx="' + X(x) + '" cy="' + Y(ys2[i]) + '" r="' + (i === 2 ? 5 : 3.5) + '" style="fill:' + (i === 2 ? 'var(--hot)' : 'var(--ink)') + '"/>').join('')
      + '<line x1="' + X(2) + '" y1="' + (Y(ys[2]) - 2) + '" x2="' + X(2) + '" y2="' + (Y(ys2[2]) + 7) + '" style="stroke:var(--hot);stroke-width:1.5;stroke-dasharray:2 3"/>';
  };
  return bvSvg(214, 'één datapunt gaat omhoog; de veelterm van graad 8 verandert op het hele interval, de kubische spline vooral in de buurt van dat punt',
    paneel(0, 'veelterm van graad 8', bvVeelterm) + paneel(244, 'kubische spline', bvSpline)
    + bvTekst(240, 208, 'grijs: vóór, blauw: na het verschuiven van het rode punt', 'var(--muted)'));
}

/* Runge: f(x) = 1/(1 + 25x²) in 11 equidistante punten */
function bvRungeFiguur() {
  const f = x => 1 / (1 + 25 * x * x), xs = linspace(-1, 1, 11), ys = xs.map(f);
  const X = x => 240 + x * 210, Y = v => 150 - Math.max(-0.45, Math.min(2.05, v)) * 62;
  return bvSvg(196, 'door 11 equidistante punten van de functie van Runge slingert de veelterm van graad 10 aan de randen; de kubische spline volgt de functie',
    '<line x1="' + X(-1) + '" y1="' + Y(0) + '" x2="' + X(1) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:1.5"/>'
    + bvPad(bvVeelterm(xs, ys), -1, 1, X, Y, 'stroke:var(--hot);stroke-width:2.5')
    + bvPad(f, -1, 1, X, Y, 'stroke:var(--muted);stroke-width:5;opacity:.45')
    + bvPad(bvSpline(xs, ys), -1, 1, X, Y, 'stroke:var(--accent);stroke-width:2.5;stroke-dasharray:7 4')
    + xs.map(x => '<circle cx="' + X(x) + '" cy="' + Y(f(x)) + '" r="3.5" style="fill:var(--ink)"/>').join('')
    + bvTekst(X(-0.82), Y(1.55), 'veelterm, graad 10', 'var(--hot)', 'start') + bvTekst(X(0.12), Y(1.02), 'f', 'var(--muted)', 'start') + bvTekst(X(0.3), Y(0.62), 'kubische spline', 'var(--accent)', 'start')
    + bvTekst(X(-1), 190, '−1', 'var(--muted)') + bvTekst(X(0), 190, '0', 'var(--muted)') + bvTekst(X(1), 190, '1', 'var(--muted)'));
}

const SUP_E = ['⁻⁴', '', '⁻²', '', '⁰', '', '²', '', '⁴'];
/* de grootste fout op [−1, 1] voor de functie van Runge, tegen het aantal punten */
function bvFoutFiguur() {
  const f = x => 1 / (1 + 25 * x * x), ns = [5, 9, 13, 17, 21, 25, 29, 33], fijn = linspace(-1, 1, 801);
  const fout = maak => ns.map(n => { const xs = linspace(-1, 1, n), g = maak(xs, xs.map(f)); return Math.log10(Math.max(...fijn.map(x => Math.abs(g(x) - f(x))))); });
  const ev = fout(bvVeelterm), es = fout(bvSpline);
  const X = n => 70 + (n - 5) * 11.5, Y = e => 16 + (4 - e) * 22;
  const lijn = (e, kl) => '<polyline points="' + ns.map((n, i) => X(n) + ',' + Y(e[i])).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>' + ns.map((n, i) => '<circle cx="' + X(n) + '" cy="' + Y(e[i]) + '" r="3.5" style="fill:' + kl + '"/>').join('');
  let h = '';
  for (let e = 4; e >= -4; e -= 2) h += '<line x1="' + X(5) + '" y1="' + Y(e) + '" x2="' + X(33) + '" y2="' + Y(e) + '" style="stroke:var(--line);stroke-width:1"/>' + bvTekst(X(5) - 10, Y(e) + 4, '10' + SUP_E[e + 4], 'var(--muted)', 'end');
  h += ns.map(n => bvTekst(X(n), Y(-4) + 20, n, 'var(--muted)')).join('') + bvTekst(X(19), Y(-4) + 38, 'aantal punten', 'var(--muted)');
  return bvSvg(236, 'de grootste fout van de interpolerende veelterm groeit met het aantal punten, die van de kubische spline daalt',
    h + lijn(ev, 'var(--hot)') + lijn(es, 'var(--accent)')
    + bvTekst(X(33) + 8, Y(ev[ev.length - 1]) + 4, 'veelterm', 'var(--hot)', 'start') + bvTekst(X(33) + 8, Y(es[es.length - 1]) + 4, 'spline', 'var(--accent)', 'start'));
}

const bvAs = (X, Y, l, r) => '<line x1="' + X(l) + '" y1="' + Y(0) + '" x2="' + X(r) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:1.5"/>';
const bvStip = (x, y, kl, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3.5) + '" style="fill:' + kl + '"/>';
const bvBand = (x1, x2, y1, y2) => '<rect x="' + x1 + '" y="' + y1 + '" width="' + (x2 - x1) + '" height="' + (y2 - y1) + '" style="fill:var(--accent);opacity:.08"/>';

/* dimensie: 5 stukken met elk 3 coëfficiënten, in 4 inwendige knooppunten telkens 2 voorwaarden */
function bvDimensieFiguur() {
  const T = linspace(-2, 7, 10), c = [0.4, 0.5, 1.2, 0.5, 1.1, 0.6, 0.9];
  const s = x => c.reduce((t, w, j) => t + w * Nrec(T, j, 3, x), 0);
  const X = x => 40 + x * 80, Y = v => 110 - v * 60;
  let h = bvAs(X, Y, 0, 5);
  for (let i = 0; i < 5; i++) h += bvPad(s, i, i + 1 - 1e-9, X, Y, 'stroke:' + (i % 2 ? 'var(--warm)' : 'var(--accent)') + ';stroke-width:3') + bvTekst(X(i + 0.5), 18, '3', 'var(--ink)');
  for (let i = 0; i <= 5; i++) {
    h += bvStip(X(i), Y(0), 'var(--hot)') + bvTekst(X(i), Y(0) + 20, 't' + SUB(i), 'var(--muted)');
    if (i > 0 && i < 5) h += bvStip(X(i), Y(s(i)), 'var(--hot)', 4.5) + bvTekst(X(i), Y(0) + 40, '−2', 'var(--hot)');
  }
  return bvSvg(180, 'vijf kwadratische stukken met elk drie coëfficiënten; in elk van de vier inwendige knooppunten gaan er twee af, er blijven er zeven',
    h + bvTekst(240, 174, '5 · 3 − 4 · 2 = 7', 'currentColor'));
}

/* (x − 2)³₊ en zijn eerste drie afgeleiden: pas de derde springt */
function bvMachtFiguur() {
  const paneel = (i, titel, g, onder) => {
    const x0 = i * 120, X = x => x0 + 12 + x * 32, Y = v => 110 - v * 11;
    const stijl = 'stroke:' + (i === 3 ? 'var(--hot)' : 'var(--accent)') + ';stroke-width:3';
    let h = bvTekst(x0 + 60, 16, titel, 'currentColor') + bvAs(X, Y, 0, 3)
      + bvPad(g, 0, 2 - 1e-9, X, Y, stijl) + bvPad(g, 2, 3, X, Y, stijl) + bvTekst(X(2), Y(0) + 18, '2', 'var(--muted)');
    if (i === 3) h += '<line x1="' + X(2) + '" y1="' + Y(0) + '" x2="' + X(2) + '" y2="' + Y(6) + '" style="stroke:var(--hot);stroke-width:1.5;stroke-dasharray:3 3"/>' + bvStip(X(2), Y(6), 'var(--hot)', 4);
    return h + bvTekst(x0 + 60, 150, onder, i === 3 ? 'var(--hot)' : 'var(--muted)');
  };
  const d = x => Math.max(0, x - 2);
  return bvSvg(158, 'de afgeknotte macht en haar eerste en tweede afgeleide zijn continu in 2, de derde springt van 0 naar 6',
    paneel(0, 's', x => d(x) ** 3, 'continu') + paneel(1, 's′', x => 3 * d(x) ** 2, 'continu') + paneel(2, 's″', x => 6 * d(x), 'continu')
    + paneel(3, 's‴', x => (x < 2 ? 0 : 6), 'sprong: 0 → 6'));
}

/* n = 5, k = 2: zonder extra knooppunten 3 B-splines, met 7 */
function bvExtraFiguur() {
  const X = x => 40 + (x + 2) * 44.4;
  const rij = (y0, T, titel) => {
    const Y = v => y0 - v * 66;
    let h = bvBand(X(0), X(5), y0 - 62, y0) + bvAs(X, Y, -2, 7) + bvTekst(240, y0 - 70, titel, 'currentColor');
    for (let j = 0; j < T.length - 3; j++) {
      const extra = T[j] < 0 || T[j + 3] > 5;
      h += bvPad(x => Nrec(T, j, 3, x), T[j], T[j + 3] - 1e-9, X, Y, 'stroke:' + (extra ? 'var(--warm)' : 'var(--accent)') + ';stroke-width:2.2');
    }
    return h + T.map(t => bvStip(X(t), y0, t < 0 || t > 5 ? 'var(--warm)' : 'var(--hot)')).join('');
  };
  return bvSvg(212, 'met de knooppunten t0 tot t5 zijn er maar drie kwadratische B-splines; met twee extra knooppunten links en rechts zijn er zeven',
    rij(88, linspace(0, 5, 6), 'zonder extra knooppunten: n − k = 3') + rij(190, linspace(-2, 7, 10), 'met k extra links en rechts: n + k = 7')
    + bvTekst(X(0), 208, 'a', 'var(--muted)') + bvTekst(X(5), 208, 'b', 'var(--muted)'));
}

/* alle coëfficiënten 5: de som van de B-splines is overal 1, dus de spline is overal 5 */
function bvConstantFiguur() {
  const T = linspace(-3, 7, 11), X = x => 50 + x * 95, Y = v => 130 - v * 20;
  let h = bvAs(X, Y, 0, 4);
  for (let j = 0; j < 7; j++) h += bvPad(x => 5 * Nrec(T, j, 4, x), 0, 4 - 1e-9, X, Y, 'stroke:var(--muted);stroke-width:1.5');
  h += bvPad(x => 5 * Nall(T, 3, x).reduce((t, v) => t + v, 0), 0, 4, X, Y, 'stroke:var(--accent);stroke-width:4')
    + bvTekst(X(0) - 14, Y(5) + 4, '5', 'var(--accent)') + bvTekst(X(0), Y(0) + 18, 'a', 'var(--muted)') + bvTekst(X(4), Y(0) + 18, 'b', 'var(--muted)');
  return bvSvg(154, 'de kubische B-splines maal 5 tellen op [a, b] op tot de constante 5',
    h + bvTekst(240, Y(5) - 9, 'som = 5', 'var(--accent)') + bvTekst(240, 150, 'grijs: de termen 5 · N, blauw: hun som', 'var(--muted)'));
}

/* één coëfficiënt veranderen: de spline verandert enkel op k + 1 = 4 intervallen */
function bvSteunFiguur() {
  const T = linspace(-3, 11, 15), c = [0.6, 0.8, 0.5, 0.9, 0.6, 0.8, 0.5, 0.9, 0.7, 0.8, 0.6];
  const spline = d => x => d.reduce((t, w, j) => t + w * Nrec(T, j, 4, x), 0);
  const X = x => 30 + x * 52.5, Y = v => 130 - v * 70, j = 5; /* N_j leeft op [2, 6] */
  let h = bvBand(X(2), X(6), 26, Y(0)) + bvAs(X, Y, 0, 8)
    + bvPad(spline(c), 0, 8 - 1e-9, X, Y, 'stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4')
    + bvPad(spline(c.map((w, i) => (i === j ? w + 0.8 : w))), 0, 8 - 1e-9, X, Y, 'stroke:var(--accent);stroke-width:2.8')
    + bvPad(x => Nrec(T, j, 4, x), 2, 6, X, Y, 'stroke:var(--warm);stroke-width:1.8');
  for (let x = 0; x <= 8; x++) h += bvStip(X(x), Y(0), 'var(--hot)', 3);
  return bvSvg(172, 'na het veranderen van één coëfficiënt verschilt de kubische spline enkel op vier intervallen van de oude',
    h + bvTekst(X(4), 18, 'k + 1 = 4 intervallen', 'var(--accent)') + bvTekst(X(4), Y(0) - 8, 'N', 'var(--warm)')
    + bvTekst(240, 160, 'grijs: vóór, blauw: na het verhogen van één coëfficiënt', 'var(--muted)'));
}

/* kwadratische spline met een dubbel knooppunt in 1: continu, met een knik */
function bvKnikFiguur() {
  const T = [-2, -1, 0, 1, 1, 2, 3, 4], c = [0.5, 0.2, 1.3, 0.4, 0.8];
  const s = x => c.reduce((t, w, j) => t + w * Nrec(T, j, 3, x), 0);
  const X = x => 80 + x * 160, Y = v => 130 - v * 80;
  return bvSvg(170, 'een kwadratische spline met een dubbel knooppunt in 1 is daar continu maar heeft een knik',
    bvAs(X, Y, 0, 2) + bvPad(s, 0, 1 - 1e-9, X, Y, 'stroke:var(--accent);stroke-width:3.5') + bvPad(s, 1, 2 - 1e-9, X, Y, 'stroke:var(--accent);stroke-width:3.5')
    + bvStip(X(1), Y(s(1)), 'var(--hot)', 5) + bvTekst(X(1), Y(s(1)) - 12, 'knik', 'var(--hot)')
    + bvStip(X(1), Y(0) + 7, 'var(--hot)') + bvStip(X(1), Y(0) + 16, 'var(--hot)')
    + bvTekst(X(0), Y(0) + 20, '0', 'var(--muted)') + bvTekst(X(1) + 14, Y(0) + 20, '1', 'var(--muted)') + bvTekst(X(2), Y(0) + 20, '2', 'var(--muted)'));
}

lessons.push({
  id: 'h5-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Splinefuncties' },
      { q: String.raw`Waarom benader je een functie door veel punten liever met een spline dan met één veelterm van hoge graad?`,
        a: String.raw`<p><b>Globaal tegenover lokaal.</b> Een veelterm van hoge graad is overal tegelijk. Verschuif je één datapunt, dan verandert de veelterm op het hele interval. Een spline bestaat uit stukken van lage graad, glad aan elkaar geplakt. Verschuif je een punt, dan verandert hij vooral in de buurt van dat punt.</p>` + bvLokaalFiguur() + String.raw`
<p><b>Slingeren aan de randen.</b> Door veel equidistante punten gaat de interpolerende veelterm slingeren aan de randen. Dat is het fenomeen van Runge, hier voor \(f(x)=1/(1+25x^2)\) met 11 punten. De kubische spline door dezelfde punten volgt \(f\) netjes.</p>` + bvRungeFiguur() + String.raw`
<p><b>Meer punten.</b> Neem je meer punten, dan wordt de spline steeds beter. De fout van de interpolerende veelterm groeit juist. De figuur toont de grootste fout op \([-1,1]\), op een logaritmische schaal.</p>` + bvFoutFiguur() },
      { q: String.raw`Wat is de dimensie van de ruimte van kwadratische splines met knooppunten \(t_0,t_1,\dots,t_5\)?`,
        opts: [String.raw`5`, String.raw`6`, String.raw`7`, String.raw`15`],
        correct: 2,
        why: String.raw`Er zijn \(n=5\) deelintervallen en de graad is \(k=2\). Volgens Stelling 5.2.1 is de dimensie \(n+k=7\). Reken het na. Je hebt \(5\cdot3=15\) coëfficiënten, en in elk van de 4 inwendige knooppunten leggen \(k=2\) voorwaarden er 8 vast. Er blijven \(15-8=7\) vrijheidsgraden.` + bvDimensieFiguur() },
      { q: String.raw`Welke afgeleide van de afgeknotte macht \((x-2)_+^3\) is niet continu in \(x=2\)?`,
        opts: [String.raw`De eerste`, String.raw`De tweede`, String.raw`De derde`, String.raw`Geen enkele, ze is oneindig glad`],
        correct: 2,
        why: String.raw`Links van 2 is de functie nul, rechts is ze \((x-2)^3\). In \(x=2\) zijn de functie, de eerste en de tweede afgeleide van beide kanten nul. De derde afgeleide is links 0 en rechts 6. Daar springt ze. Zo heeft een afgeknotte macht van graad \(k\) precies de gladheid van een spline van graad \(k\) in een knooppunt.` + bvMachtFiguur() },
      { h: 'B-splines' },
      { q: String.raw`Met de knooppunten \(t_0,\dots,t_n\) zelf maak je maar \(n-k\) B-splines van graad \(k\). Hoe kom je aan een volledige basis?`,
        a: String.raw`De splineruimte heeft dimensie \(n+k\). Je komt dus \(2k\) B-splines tekort. Een B-spline van graad \(k\) heeft \(k+2\) opeenvolgende knooppunten nodig. Voeg daarom links \(k\) en rechts \(k\) extra knooppunten toe, buiten \([a,b]\) of samenvallend met de rand. Dan maak je precies \(n+k\) B-splines die op \([a,b]\) een basis vormen.` + bvExtraFiguur() },
      { q: String.raw`Je zet alle coëfficiënten van een spline in B-splinevoorstelling gelijk aan 5. Welke functie krijg je op \([a,b]\)?`,
        opts: [String.raw`De constante functie 5`, String.raw`Een bultje met top 5`, String.raw`Een functie die tussen 0 en 5 schommelt`, String.raw`Dat hangt af van de graad`],
        correct: 0,
        why: String.raw`De genormaliseerde B-splines vormen een partitie van de eenheid. Op \([a,b]\) is \(\sum_iN_{i,k+1}(x)=1\). Dus \(\sum_i5\,N_{i,k+1}(x)=5\), voor elke graad en elke rij knooppunten.` + bvConstantFiguur() },
      { q: String.raw`Waarom is het handig dat een B-spline maar op \(k+1\) deelintervallen verschilt van nul?`,
        a: String.raw`In een punt zijn dan maar \(k+1\) B-splines niet nul. Om de spline te evalueren heb je dus maar \(k+1\) coëfficiënten nodig, zoals in het algoritme van de Boor. Verander je één coëfficiënt, dan verandert de spline enkel op die \(k+1\) intervallen. En bij een kleinste-kwadratenfit (hoofdstuk 6) staan alle niet-nullen van de normaalmatrix in een smalle band rond de diagonaal.` + bvSteunFiguur() },
      { h: 'Samenvallende knooppunten' },
      { q: String.raw`Een kwadratische spline heeft een dubbel knooppunt in \(x=1\). Wat is daar zeker waar?`,
        opts: [String.raw`De spline en zijn eerste afgeleide zijn continu`, String.raw`De spline is continu, maar mag er een knik hebben`, String.raw`De spline mag er een sprong maken`, String.raw`De spline is daar een veelterm van graad 2 op heel \([a,b]\)`],
        correct: 1,
        why: String.raw`In een \((l+1)\)-voudig knooppunt eist men continue afgeleiden tot en met orde \(k-l-1\). Hier is \(k=2\) en \(l=1\), dus enkel orde 0. De spline zelf is continu, de afgeleide mag springen. Een drievoudig knooppunt, dus \(k+1\)-voudig, laat zelfs een sprong toe.` + bvKnikFiguur() },
    ]);
  },
});
