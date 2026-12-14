/* =====================================================================
   Hoofdstuk 5 · stap 5: Samenvallende knooppunten en periodieke splines (§5.4)
   ===================================================================== */
/* f[a,a,a,b,b] in beeld: de veelterm p neemt in a drie gegevens van f over en in b twee */
function hermiteFiguur() {
  const f = x => 1.5 + Math.sin(2.3 * x), d1 = x => 2.3 * Math.cos(2.3 * x), d2 = x => -5.29 * Math.sin(2.3 * x);
  const a = 0.7, b = 2.6, z = [a, a, a, b, b];
  /* de tabel van gedeelde differenties, met afgeleiden waar de punten samenvallen */
  const t = z.map(x => [f(x)]);
  for (let k = 1; k < 5; k++) for (let i = k; i < 5; i++) t[i][k] = z[i] === z[i - k] ? (k === 1 ? d1(z[i]) : d2(z[i]) / 2) : (t[i][k - 1] - t[i - 1][k - 1]) / (z[i] - z[i - k]);
  const p = x => { let s = 0, w = 1; for (let k = 0; k < 5; k++) { s += t[k][k] * w; w *= x - z[k]; } return s; };
  const X = x => 20 + x * 148, Y = y => 205 - y * 66, as = 222;
  const kromme = (g, stijl) => '<polyline points="' + linspace(0.1, 3.1, 160).filter(x => g(x) > -0.1 && g(x) < 2.95).map(x => X(x) + ',' + Y(g(x))).join(' ') + '" style="fill:none;' + stijl + '"/>';
  const tekst = (x, y, txt, kl, maat) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:' + (maat || 13) + 'px;font-weight:700">' + txt + '</text>';
  let h = '<line x1="20" y1="' + as + '" x2="480" y2="' + as + '" style="stroke:var(--line);stroke-width:2"/>'
    + kromme(f, 'stroke:var(--accent);stroke-width:3.5') + kromme(p, 'stroke:var(--ok);stroke-width:2.8;stroke-dasharray:8 5')
    + tekst(490, Y(f(3.1)) + 5, 'f', 'var(--accent)', 15) + tekst(450, 16, 'p', 'var(--ok)', 15);
  [[a, 'a', 3, 'waarde, helling, kromming'], [b, 'b', 2, 'waarde, helling']].forEach(([x, naam, n, wat]) => {
    h += '<line x1="' + X(x) + '" y1="' + as + '" x2="' + X(x) + '" y2="' + Y(f(x)) + '" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4"/>'
      + '<circle cx="' + X(x) + '" cy="' + Y(f(x)) + '" r="6.5" style="fill:var(--hot)"/>'
      + tekst(X(x), as + 18, naam + ' (' + n + '×)', 'var(--hot)', 14) + tekst(X(x), as + 36, 'zelfde ' + wat, 'var(--muted)');
  });
  return '<svg viewBox="0 0 500 266" role="img" aria-label="de veelterm p raakt f in a met waarde, helling en kromming, en in b met waarde en helling" style="display:block;width:100%;max-width:560px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

/* Figuren 5.6 en 5.7: de eerste B-spline van graad k over de knooppunten 0, 1, … met de gegeven meervoudigheden */
function meervoudReeks(k, mults, kolommen) {
  const B = 116, Hg = 138, n = k + 1;
  const h = mults.map((mult, i) => {
    const x0 = (i % kolommen) * B, y0 = Math.floor(i / kolommen) * Hg;
    const T = mult.flatMap((m, t) => Array(m).fill(t)).slice(0, k + 2);
    const X = x => x0 + 10 + x * 96 / n, Y = v => y0 + 100 - v * 72;
    /* stukken tussen de knooppunten apart, zodat een sprong een sprong blijft */
    const grenzen = [...new Set([0, ...T, n])].sort((a, b) => a - b);
    const delen = grenzen.slice(1).map((r, q) => linspace(grenzen[q], r - 1e-9, 30).map(x => X(x) + ',' + Y(Nrec(T, 0, k + 1, x))).join(' '));
    const sprong = T.filter(t => t === T[1]).length === k + 1 && T[0] < T[1] ? '<line x1="' + X(T[1]) + '" y1="' + Y(0) + '" x2="' + X(T[1]) + '" y2="' + Y(1) + '" style="stroke:var(--accent);stroke-width:1.2;stroke-dasharray:3 3"/>' : '';
    return '<text x="' + (x0 + 58) + '" y="' + (y0 + 16) + '" text-anchor="middle" style="fill:currentColor;font-size:12px;font-weight:700">' + mult.join('-') + '</text>'
      + '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(n) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:1.5"/>' + sprong
      + delen.map(d => '<polyline points="' + d + '" style="fill:none;stroke:var(--accent);stroke-width:2.2"/>').join('')
      + T.map((t, q) => '<circle cx="' + X(t) + '" cy="' + (Y(0) + 7 + 7 * T.slice(0, q).filter(u => u === t).length) + '" r="2.8" style="fill:var(--hot)"/>').join('');
  }).join('');
  return '<svg viewBox="0 0 ' + kolommen * B + ' ' + Math.ceil(mults.length / kolommen) * Hg + '" role="img" aria-label="B-splines van graad ' + k + ' met samenvallende knooppunten" style="display:block;width:100%;max-width:' + kolommen * 140 + 'px;height:auto;margin:10px auto 18px">' + h + '</svg>';
}
const reeks = t => t.split(' ').map(m => m.split('').map(Number));

/* eigenschap 1 voor f = x³ in de punten 0, 0, 1: p = x² raakt f in het dubbele punt en snijdt f in het enkele */
function interpolatieFiguur() {
  const X = x => 130 + x * 230, Y = y => 190 - y * 130;
  const kromme = (g, stijl) => '<polyline points="' + linspace(-0.45, 1.12, 90).map(x => X(x) + ',' + Y(g(x))).join(' ') + '" style="fill:none;' + stijl + '"/>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:14px;font-weight:700">' + t + '</text>';
  const stip = x => '<circle cx="' + X(x) + '" cy="' + Y(x * x * x) + '" r="6" style="fill:var(--hot)"/>';
  return '<svg viewBox="0 0 480 270" role="img" aria-label="f en p raken elkaar in het dubbele punt 0 en snijden elkaar in het enkele punt 1" style="display:block;width:100%;max-width:480px;height:auto;margin:10px auto">'
    + '<line x1="20" y1="' + Y(0) + '" x2="440" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:2"/>'
    + kromme(x => x * x * x, 'stroke:var(--accent);stroke-width:3.5') + kromme(x => x * x, 'stroke:var(--ok);stroke-width:3;stroke-dasharray:8 5')
    + stip(0) + stip(1)
    + tekst(X(1.12) + 22, Y(1.4) + 8, 'f', 'var(--accent)') + tekst(X(1.12) + 22, Y(1.25) + 16, 'p', 'var(--ok)')
    + tekst(X(0), Y(0) + 26, 'dubbel punt 0', 'var(--hot)') + tekst(X(0), Y(0) + 45, 'zelfde waarde en helling', 'var(--muted)')
    + tekst(X(1) - 62, Y(1) - 30, 'enkel punt 1', 'var(--hot)') + tekst(X(1) - 62, Y(1) - 11, 'zelfde waarde', 'var(--muted)') + '</svg>';
}

/* het voorbeeld f = x³ in 0, 0, 1: de tabel, en de diagonaal levert de termen van p */
function voorbeeldTabel() {
  const X = k => 46 + k * 90, Y = r => 34 + r * 54, B = 66, H = 34, N = 'var(--hot)';
  const vak = (r, k, t, kl, dik) => '<rect x="' + X(k) + '" y="' + Y(r) + '" width="' + B + '" height="' + H + '" rx="8" style="fill:none;stroke:' + kl + ';stroke-width:' + (dik ? 3.5 : 1.5) + '"/>'
    + '<text x="' + (X(k) + B / 2) + '" y="' + (Y(r) + 22) + '" text-anchor="middle" style="fill:' + (dik ? N : 'currentColor') + ';font-size:15px;font-weight:700">' + t + '</text>';
  const tekst = (x, y, t, kl, maat) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:' + (maat || 14) + 'px;font-weight:700">' + t + '</text>';
  let h = tekst(20, 18, 'x', 'var(--muted)', 13) + ['f', '1e', '2e'].map((t, k) => tekst(X(k) + B / 2, 18, t, 'var(--muted)', 13)).join('');
  [['0'], ['0', '0'], ['1', '1', '1']].forEach((rij, r) => {
    h += tekst(20, Y(r) + 22, ['0', '0', '1'][r], 'var(--muted)', 15);
    rij.forEach((t, k) => { h += vak(r, k, t, r === k ? N : 'var(--muted)', r === k); });
  });
  /* van de diagonaal naar de termen */
  ['0', '+ 0 · x', '+ 1 · x · x'].forEach((t, r) => {
    h += '<line x1="' + (X(r) + B + 6) + '" y1="' + (Y(r) + H / 2) + '" x2="342" y2="' + (Y(r) + H / 2) + '" style="stroke:' + N + ';stroke-width:1.5;stroke-dasharray:4 4"/>'
      + tekst(400, Y(r) + 22, t, N, 15);
  });
  h += tekst(400, 18, 'termen van p', 'var(--muted)', 13) + tekst(240, 212, 'p(x) = x²', 'var(--ok)', 17);
  return '<svg viewBox="0 0 460 222" role="img" aria-label="de tabel voor 0, 0, 1; de diagonaal geeft de coëfficiënten van p" style="display:block;width:100%;max-width:460px;height:auto;margin:10px 0 16px">' + h + '</svg>';
}

/* eigenschap 1 in beeld: hoe meer kopieën van een knooppunt, hoe meer p daar van f overneemt */
function meervoudFiguur() {
  const paneel = (x0, titel, onder, g) => {
    const X = u => x0 + 75 + u * 60, Y = v => 80 - v * 36;
    const kromme = (h, stijl) => '<polyline points="' + linspace(-1.1, 1.1, 40).map(u => X(u) + ',' + Y(h(u))).join(' ') + '" style="fill:none;' + stijl + '"/>';
    const tekst = (y, t, kl) => '<text x="' + (x0 + 75) + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
    const f = u => 0.5 * u - 0.35 * u * u + 0.2 * u * u * u;
    return tekst(16, titel, 'var(--hot)') + kromme(f, 'stroke:var(--accent);stroke-width:3.5') + kromme(g, 'stroke:var(--ok);stroke-width:2.5;stroke-dasharray:7 5')
      + '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="6" style="fill:var(--hot)"/>' + tekst(158, onder, 'var(--muted)');
  };
  return '<svg viewBox="0 0 480 168" role="img" aria-label="bij een enkel punt snijdt p de functie, bij een dubbel punt raakt p ze, bij een drievoudig punt volgt p ook de kromming" style="display:block;width:100%;max-width:560px;height:auto;margin:12px auto 4px">'
    + paneel(5, 'enkel', 'zelfde waarde', u => -0.55 * u)
    + paneel(165, 'dubbel', '+ zelfde helling', u => 0.5 * u)
    + paneel(325, 'drievoudig', '+ zelfde kromming', u => 0.5 * u - 0.35 * u * u) + '</svg>';
}

/* kwadratische spline (k = 2) met een knooppunt in 1 van meervoud 1 tot 4 */
function gladheidFiguur() {
  const paneel = (l, x0, y0, titel, onder) => {
    const T = [-2, -1, 0, ...Array(l).fill(1), 2, 3, 4], nb = T.length - 3;
    const X = x => x0 + 15 + x * 105, Y = v => y0 + 128 - v * 68;
    const xs = linspace(0, 1.999, 121).concat([1 - 1e-9, 1]).sort((a, b) => a - b);
    const N = Array.from({ length: nb }, (_, j) => xs.map(x => Nrec(T, j, 3, x)));
    const som = xs.map((_, i) => N.reduce((t, v, j) => t + (j % 2 ? 0.3 : 1.3) * v[i], 0));
    const lijn = (v, stijl) => (l >= 3 ? [p => p < 1, p => p >= 1] : [() => true])
      .map(deel => '<polyline points="' + xs.map((x, i) => (deel(x) ? X(x) + ',' + Y(v[i]) : '')).join(' ') + '" style="fill:none;' + stijl + '"/>').join('');
    const tekst = (y, t, kl) => '<text x="' + X(1) + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
    let h = tekst(y0 + 18, titel, 'var(--hot)')
      + '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(2) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:2"/>'
      + N.map(v => lijn(v, 'stroke:var(--muted);stroke-width:1;opacity:.6')).join('')
      + (l < 4 ? lijn(som, 'stroke:var(--accent);stroke-width:3.5') : '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(2) + '" y2="' + Y(0) + '" style="stroke:var(--hot);stroke-width:3.5"/>');
    for (let q = 0; q < l; q++) h += '<circle cx="' + X(1) + '" cy="' + (Y(0) + 9 + q * 9) + '" r="3.8" style="fill:var(--hot)"/>';
    return h + tekst(y0 + 180, onder, 'var(--muted)');
  };
  return '<svg viewBox="0 0 480 376" role="img" aria-label="bij meervoud 1 is de spline glad, bij 2 heeft ze een knik, bij 3 een sprong, bij 4 is een B-spline overal nul" style="display:block;width:100%;max-width:560px;height:auto;margin:12px auto">'
    + paneel(1, 0, 0, 'enkelvoudig', 'glad') + paneel(2, 240, 0, 'dubbel (= k)', 'continu, met een knik')
    + paneel(3, 0, 190, 'drievoudig (= k + 1)', 'een sprong') + paneel(4, 240, 190, 'viervoudig (= k + 2)', 'een B-spline is overal 0') + '</svg>';
}

/* k = 2, knooppunten 0, 1, 1, 2: links de twee B-splines van graad 1, rechts N_{0,3} met haar knik */
function knikFiguur() {
  const paneel = (x0, titel, inhoud) => {
    const X = x => x0 + 20 + x * 100, Y = v => 150 - v * 105;
    const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
    const pad = (pts, stijl) => '<polyline points="' + pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') + '" style="fill:none;' + stijl + '"/>';
    return tekst(X(1), 14, titel, 'currentColor') + pad([[0, 0], [2, 0]], 'stroke:var(--line);stroke-width:2')
      + [0, 1, 2].map(t => tekst(X(t), 188, t, 'var(--muted)')).join('')
      + [[0, 0], [1, 0], [1, 1], [2, 0]].map(([t, q]) => '<circle cx="' + X(t) + '" cy="' + (158 + q * 9) + '" r="3.5" style="fill:var(--hot)"/>').join('')
      + inhoud(X, Y, pad, tekst);
  };
  const links = paneel(0, 'graad 1', (X, Y, pad, tekst) => pad([[0, 0], [1, 1]], 'stroke:var(--warm);stroke-width:3') + pad([[1, 1], [2, 0]], 'stroke:var(--ok);stroke-width:3')
    + tekst(X(0.35), Y(0.65), 'x', 'var(--warm)') + tekst(X(1.7), Y(0.65), '2 − x', 'var(--ok)'));
  const rechts = paneel(240, 'graad 2', (X, Y, pad, tekst) => pad(linspace(0, 2, 81).map(x => [x, x < 1 ? x * x : (2 - x) * (2 - x)]), 'stroke:var(--accent);stroke-width:3.5')
    + pad([[0.75, 0.5], [1.07, 1.14]], 'stroke:var(--hot);stroke-width:1.8') + pad([[0.93, 1.14], [1.25, 0.5]], 'stroke:var(--hot);stroke-width:1.8')
    + tekst(X(0.55), Y(0.95), 'helling 2', 'var(--hot)') + tekst(X(1.48), Y(0.95), 'helling −2', 'var(--hot)'));
  return '<svg viewBox="0 0 480 194" role="img" aria-label="de twee B-splines van graad 1 en de B-spline van graad 2 met een knik in 1" style="display:block;width:100%;max-width:560px;height:auto;margin:10px auto 18px">' + links + rechts + '</svg>';
}

/* k = 1, knooppunten 0, 0, 1: N_{0,2} springt in 0 van 0 naar 1 */
function sprongFiguur() {
  const X = x => 190 + x * 170, Y = v => 125 - v * 95;
  const lijn = (a, b, stijl) => '<line x1="' + X(a[0]) + '" y1="' + Y(a[1]) + '" x2="' + X(b[0]) + '" y2="' + Y(b[1]) + '" style="' + stijl + '"/>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const kromme = 'stroke:var(--accent);stroke-width:3.5';
  return '<svg viewBox="0 0 480 166" role="img" aria-label="N0,2 springt in 0 van 0 naar 1 en daalt dan tot 0 in 1" style="display:block;width:100%;max-width:560px;height:auto;margin:10px auto">'
    + lijn([-0.9, 0], [1.5, 0], 'stroke:var(--line);stroke-width:2') + lijn([0, 0], [0, 1], 'stroke:var(--hot);stroke-width:1.5;stroke-dasharray:4 4')
    + lijn([-0.9, 0], [0, 0], kromme) + lijn([0, 1], [1, 0], kromme) + lijn([1, 0], [1.5, 0], kromme)
    + '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="5" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5"/><circle cx="' + X(0) + '" cy="' + Y(1) + '" r="5.5" style="fill:var(--accent)"/>'
    + tekst(X(0) - 34, Y(0.5), 'sprong', 'var(--hot)') + tekst(X(0.55) + 22, Y(0.55), '1 − x', 'var(--accent)')
    + tekst(X(0), 160, '0', 'var(--muted)') + tekst(X(1), 160, '1', 'var(--muted)')
    + [[0, 0], [0, 1], [1, 0]].map(([t, q]) => '<circle cx="' + X(t) + '" cy="' + (133 + q * 9) + '" r="3.5" style="fill:var(--hot)"/>').join('') + '</svg>';
}

/* Figuur 5.8: kubische splines met samenvallende knooppunten, met de knooppunten t en coëfficiënten c van de cursus */
function figuur58(t, c) {
  const X = x => 50 + x * 115, Y = v => 190 - v * 68, uniek = [...new Set(t)];
  const lijn = (x1, y1, x2, y2, stijl) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + stijl + '"/>';
  const tekst = (x, y, txt, anker, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + txt + '</text>';
  const s = x => c.reduce((som, ci, i) => som + ci * Nrec(t, i, 4, x), 0);
  let h = [0, 1, 2].map(v => lijn(X(0), Y(v), X(4), Y(v), 'stroke:var(--line);stroke-width:1') + tekst(X(0) - 12, Y(v) + 4, v, 'end', 'var(--muted)')).join('')
    + uniek.map(u => tekst(X(u), 236, u, 'middle', 'var(--muted)')).join('');
  /* elk knooppuntinterval apart, zodat een sprong een sprong blijft */
  uniek.slice(1).forEach((r, i) => {
    h += '<polyline points="' + linspace(uniek[i], r - 1e-9, 60).map(x => X(x) + ',' + Y(s(x))).join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:3"/>';
  });
  t.forEach((u, q) => { h += '<circle cx="' + X(u) + '" cy="' + (Y(0) + 8 + 7 * t.slice(0, q).filter(v => v === u).length) + '" r="2.8" style="fill:var(--hot)"/>'; });
  h += tekst(X(2), 14, 't = [ ' + t.join(', ') + ' ]', 'middle', 'currentColor') + tekst(X(2), 34, 'c = [ ' + c.join(', ') + ' ]', 'middle', 'currentColor');
  return '<svg viewBox="0 0 530 242" role="img" aria-label="een kubische spline met samenvallende knooppunten" style="display:block;width:100%;max-width:560px;height:auto;margin:10px auto 18px">' + h + '</svg>';
}

/* ---------- kleine figuren bij de periodieke splines ---------- */
const pTekst = (x, y, t, kl, maat, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:' + (maat || 13) + 'px;font-weight:700">' + t + '</text>';
const pPad = (pts, X, Y, stijl) => '<polyline points="' + pts.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
const pSvg = (w, h, aria, inhoud) => '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:' + Math.min(w + 40, 560) + 'px;height:auto;margin:10px auto 16px">' + inhoud + '</svg>';
const pBand = (X, a, b, y0, y1) => '<rect x="' + X(a) + '" y="' + y0 + '" width="' + (X(b) - X(a)) + '" height="' + (y1 - y0) + '" style="fill:var(--accent);opacity:.07"/>';

/* een periodieke kubische spline op [a, b] = [0, 4], met links en rechts haar kopieën */
function periodiekFiguur() {
  const T = Array.from({ length: 11 }, (_, i) => i - 3), c = [1.15, 0.35, 0.95, 0.55], d = [c[1], c[2], c[3], ...c];
  const s = x => { const z = ((x % 4) + 4) % 4; return d.reduce((t, w, j) => t + w * Nrec(T, j, 4, z), 0); };
  const X = x => 40 + (x + 2) * 50, Y = v => 122 - v * 95;
  const stuk = (l, r, stijl) => pPad(linspace(l, r - 1e-9, 80).map(x => [x, s(x)]), X, Y, stijl);
  const rand = x => '<line x1="' + X(x) + '" y1="' + Y(0) + '" x2="' + X(x) + '" y2="22" style="stroke:var(--hot);stroke-width:1.2;stroke-dasharray:3 4"/>';
  return pSvg(480, 172, 'een periodieke spline op [a, b] en haar kopieën links en rechts sluiten glad aan',
    pBand(X, 0, 4, 22, Y(0)) + pPad([[-2, 0], [6, 0]], X, Y, 'stroke:var(--line);stroke-width:2') + rand(0) + rand(4)
    + stuk(-2, 0, 'stroke:var(--accent);stroke-width:2.5;opacity:.35;stroke-dasharray:6 5') + stuk(4, 6, 'stroke:var(--accent);stroke-width:2.5;opacity:.35;stroke-dasharray:6 5')
    + stuk(0, 4, 'stroke:var(--accent);stroke-width:3.5')
    + '<circle cx="' + X(0) + '" cy="' + Y(s(0)) + '" r="5" style="fill:var(--hot)"/><circle cx="' + X(4) + '" cy="' + Y(s(0)) + '" r="5" style="fill:var(--hot)"/>'
    + pTekst(X(0), 142, 'a', 'var(--hot)', 14) + pTekst(X(4), 142, 'b', 'var(--hot)', 14) + pTekst(X(2), 16, 's op [a, b]', 'var(--accent)')
    + pTekst(X(-1), 142, 'kopie', 'var(--muted)') + pTekst(X(5), 142, 'kopie', 'var(--muted)')
    + pTekst(240, 166, 'in a en b: zelfde waarde, helling en kromming', 'var(--muted)'));
}

/* (5.39) voor k = 2, n = 4: de extra knooppunten zijn kopieën van inwendige, verschoven over b − a */
function extraKnopenFiguur() {
  const t = [0, 1, 1.5, 3, 4], X = x => 30 + (x + 2.8) * 48, as = 112;
  const knoop = (x, kl, lab) => '<circle cx="' + X(x) + '" cy="' + as + '" r="5" style="fill:' + kl + '"/>' + pTekst(X(x), as + 22, lab, kl);
  const boog = (x1, x2, top, lab) => '<path d="M' + X(x1) + ',' + (as - 8) + ' Q' + X((x1 + x2) / 2) + ',' + (2 * top - as + 8) + ' ' + X(x2) + ',' + (as - 8) + '" style="fill:none;stroke:var(--warm);stroke-width:1.6;stroke-dasharray:5 4"/>'
    + '<circle cx="' + X(x2) + '" cy="' + (as - 8) + '" r="2.5" style="fill:var(--warm)"/>' + lab;
  return pSvg(480, 160, 'de extra knooppunten links en rechts zijn de inwendige knooppunten verschoven over b min a',
    pBand(X, 0, 4, 40, as) + '<line x1="' + X(-2.8) + '" y1="' + as + '" x2="' + X(6) + '" y2="' + as + '" style="stroke:var(--line);stroke-width:2"/>'
    + boog(3, -1, 42, pTekst(X(1), 30, 't₋₁ = t₃ − (b − a)', 'var(--warm)')) + boog(1, 5, 78, pTekst(X(3.15), 72, 't₅ = t₁ + (b − a)', 'var(--warm)', 13, 'start'))
    + t.map((x, i) => knoop(x, 'var(--hot)', 't' + SUB(i))).join('')
    + knoop(-2.5, 'var(--warm)', 't₋₂') + knoop(-1, 'var(--warm)', 't₋₁') + knoop(5, 'var(--warm)', 't₅') + knoop(5.5, 'var(--warm)', 't₆')
    + pTekst(X(0), as + 42, 'a', 'var(--muted)') + pTekst(X(4), as + 42, 'b', 'var(--muted)'));
}

/* (5.40) voor k = 2, n = 4: N_{−1,3} is N_{3,3} verschoven over b − a; binnen [a, b] vormen ze samen B_{3,3} */
function verschovenFiguur() {
  const T = [-2.5, -1, 0, 1, 1.5, 3, 4, 5, 5.5], X = x => 40 + (x + 1.3) * 60, Y = v => 128 - v * 130;
  const N = (j, l, r, stijl) => pPad(linspace(l, r, 60).map(x => [x, Nrec(T, j, 3, x)]), X, Y, stijl);
  const vol = kl => 'stroke:' + kl + ';stroke-width:3.5', vaag = kl => 'stroke:' + kl + ';stroke-width:2;opacity:.4;stroke-dasharray:6 5';
  const top = j => { let m = [0, 0]; linspace(T[j], T[j + 3], 120).forEach(x => { const v = Nrec(T, j, 3, x); if (v > m[1]) m = [x, v]; }); return m; };
  const p1 = top(1), p5 = top(5);
  return pSvg(480, 180, 'N min 1,3 en N 3,3 hebben dezelfde vorm, verschoven over b min a; binnen [a, b] vormen hun stukken samen B 3,3',
    pBand(X, 0, 4, 20, Y(0)) + pPad([[-1.3, 0], [5.7, 0]], X, Y, 'stroke:var(--line);stroke-width:2')
    + N(1, -1, 0, vaag('var(--warm)')) + N(1, 0, 1.5, vol('var(--warm)')) + N(5, 3, 4, vol('var(--ok)')) + N(5, 4, 5.5, vaag('var(--ok)'))
    + '<line x1="' + X(p1[0] + 0.25) + '" y1="' + (Y(p1[1]) - 10) + '" x2="' + X(p5[0] - 0.25) + '" y2="' + (Y(p5[1]) - 10) + '" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:3 4"/>'
    + pTekst(X((p1[0] + p5[0]) / 2), Y(p1[1]) - 16, '+ (b − a)', 'var(--muted)')
    + pTekst(X(p1[0]), Y(p1[1]) - 10, 'N₋₁,₃', 'var(--warm)', 14) + pTekst(X(p5[0]), Y(p5[1]) - 10, 'N₃,₃', 'var(--ok)', 14)
    + pTekst(X(0), Y(0) + 18, 'a', 'var(--muted)') + pTekst(X(4), Y(0) + 18, 'b', 'var(--muted)')
    + pTekst(240, 172, 'binnen [a, b]: B₃,₃ = N₃,₃ + N₋₁,₃', 'currentColor'));
}

/* Figuur 5.9: de periodieke basis voor k = 3 met de knooppunten 0, 1, …, 6 */
function figuur59() {
  const n = 6, k = 3, T = Array.from({ length: n + 2 * k + 1 }, (_, i) => i - k), X = x => 30 + x * 70, Y = v => 132 - v * 150;
  const KL = ['var(--accent)', 'var(--ink)', 'var(--muted)', 'var(--warm)', 'var(--hot)', 'var(--ok)'];
  const xs = linspace(0, n - 1e-9, 241), V = xs.map(x => Nall(T, k, x));
  const Bi = (i, m) => V[m][i + k] + (i >= n - k ? V[m][i + k - n] : 0);
  const piek = [[2], [3], [4], [5], [0.1, 5.9], [1]];
  return pSvg(480, 176, 'de zes periodieke kubische basisfuncties op de knooppunten 0 tot 6; de laatste drie lopen over de rand en komen links terug',
    pPad([[0, 0], [n, 0]], X, Y, 'stroke:var(--line);stroke-width:2')
    + KL.map((kl, i) => pPad(xs.map((x, m) => [x, Bi(i, m)]), X, Y, 'stroke:' + kl + ';stroke-width:' + (i >= n - k ? 3 : 2))).join('')
    + piek.map((xx, i) => xx.map(x => pTekst(X(x), Y(2 / 3) - 8, 'B' + SUB(i), KL[i])).join('')).join('')
    + Array.from({ length: n + 1 }, (_, u) => pTekst(X(u), 152, u, 'var(--muted)')).join('')
    + pTekst(240, 172, 'B₃, B₄ en B₅ lopen over de rand en komen links terug', 'var(--muted)'));
}

/* (5.43) voor n = 4, k = 2: d₋₂ en d₋₁ herhalen c₂ en c₃ */
function herhaalFiguur() {
  const X = i => 40 + i * 70, Y = 62, B = 56, H = 34;
  const KL = ['var(--muted)', 'var(--muted)', 'var(--warm)', 'var(--ok)'], ci = [2, 3, 0, 1, 2, 3];
  let h = '';
  ci.forEach((c, i) => {
    h += '<rect x="' + X(i) + '" y="' + Y + '" width="' + B + '" height="' + H + '" rx="8" style="fill:none;stroke:' + KL[c] + ';stroke-width:' + (c >= 2 ? 2.5 : 1.5) + '"/>'
      + pTekst(X(i) + B / 2, Y + 22, 'd' + SUB(i - 2), 'currentColor', 14) + pTekst(X(i) + B / 2, Y + H + 22, '= c' + SUB(c), KL[c], 14);
  });
  [[4, 0, 'var(--warm)', 18], [5, 1, 'var(--ok)', 30]].forEach(([van, naar, kl, top]) => {
    h += '<path d="M' + (X(van) + B / 2) + ',' + (Y - 4) + ' Q' + ((X(van) + X(naar)) / 2 + B / 2) + ',' + (2 * top - Y + 4) + ' ' + (X(naar) + B / 2) + ',' + (Y - 4) + '" style="fill:none;stroke:' + kl + ';stroke-width:1.6;stroke-dasharray:5 4"/>'
      + '<circle cx="' + (X(naar) + B / 2) + '" cy="' + (Y - 4) + '" r="2.5" style="fill:' + kl + '"/>';
  });
  return pSvg(480, 160, 'de zes coëfficiënten d min 2 tot d 3; d min 2 en d min 1 herhalen c 2 en c 3, dus maar vier zijn vrij',
    h + pTekst(240, 152, '6 coëfficiënten, maar 4 vrij: c₀, c₁, c₂, c₃', 'var(--muted)'));
}

lessons.push({
  id: 'h5-uitbreidingen', title: 'Samenvallende knooppunten en periodieke splines',
  lead: 'Wat gebeurt er als knooppunten samenvallen of als een spline periodiek moet zijn? Samenvallende knooppunten verlagen de gladheid, tot een knik of een sprong. Periodieke knooppunten geven gesloten krommen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Splinefuncties met samenvallende knooppunten</h2>
<p>Splinefuncties kan je ook definiëren als meerdere knooppunten samenvallen. Daarvoor pas je eerst de definitie van gedeelde differenties (5.11) aan. Neem de \(x_i\) gerangschikt volgens toenemende grootte. De nieuwe definitie luidt als volgt.</p>
<p>Is \(x_i\lt x_j\), dan blijft het de gewone breuk.</p>
$$f[x_i,\ldots,x_j]=\frac{f[x_{i+1},\ldots,x_j]-f[x_i,\ldots,x_{j-1}]}{x_j-x_i}. \tag{5.38}$$
<p>Is \(x_i=\cdots=x_j\), dan gebruik je een afgeleide.</p>
$$f[x_i,\ldots,x_j]=\frac{f^{(j-i)}(x_i)}{(j-i)!}.$$
<p>Waarom die afgeleide? Schuif twee punten naar elkaar toe. Dan gaat \(f[x_i,x_{i+1}]\) naar \(f'(x_i)\). Zo gaat in het algemeen \(f[x_i,\ldots,x_j]\) naar \(f^{(j-i)}(x_i)/(j-i)!\). De nieuwe definitie is dus de natuurlijke limiet.</p>
<p>Als voorbeeld \(f[a,a,a,b,b]\). Het punt \(a\) telt drie keer en \(b\) twee keer. De bijhorende veelterm \(p\) neemt dus in \(a\) ook \(f'\) en \(f''\) over, en in \(b\) ook \(f'\).</p>
${hermiteFiguur()}
<p>Twee eigenschappen uit §5.3.1 gelden nu ook in dit algemenere geval. De cursus geeft ze zonder bewijs. De eerste verklaart waarom de aangepaste definitie (5.38) de juiste keuze is. De tweede heb je nodig voor de gladheid van splines met samenvallende knooppunten.</p></div>`);
    add(root, B('eigenschap', ' 1: interpolatie-eigenschap', tex`<p>Zij \(a_k=f[x_i,x_{i+1},\ldots,x_{i+k}]\). Bekijk de veelterm</p>
$$\begin{aligned}p_{j-i}(x)&=a_0+a_1(x-x_i)+a_2(x-x_i)(x-x_{i+1})+\cdots\\&\qquad\cdots+a_{j-i}(x-x_i)(x-x_{i+1})\cdots(x-x_{j-1}).\end{aligned}$$
<p>Heeft het knooppunt \(x_s\) meervoudigheid \(l+1\), dus \(x_s=x_{s+1}=\cdots=x_{s+l}\), dan geldt</p>
$$p_{j-i}^{(r)}(x_s)=f^{(r)}(x_s)\quad\text{voor}\quad r=0,\ldots,l.$$
${meervoudFiguur()}`));
    add(root, B('eigenschap', ' 2: lineaire-samenstellingseigenschap', tex`<p>De gedeelde differentie \(f[x_i,\ldots,x_j]\) is een lineaire combinatie van de functiewaarden \(f(x_s)\) in de enkelvoudige knooppunten. In een \((l+1)\)-voudig knooppunt \(x_s\) doen ook de afgeleiden mee. Daar gaat het om \(f^{(r)}(x_s)\) met \(r=0,\ldots,l\).</p>
<p>Een voorbeeld met de punten \(0,0,1\). Het punt \(0\) is dubbel, het punt \(1\) enkelvoudig. Met (5.38) vind je</p>
$$f[0,0]=f'(0),\qquad f[0,1]=\frac{f(1)-f(0)}{1-0}=f(1)-f(0),$$
$$f[0,0,1]=\frac{f[0,1]-f[0,0]}{1-0}=f(1)-f(0)-f'(0).$$
<p>Dat is een lineaire combinatie van \(f(1)\) in het enkelvoudige punt, en van \(f(0)\) en \(f'(0)\) in het dubbele punt.</p>`));
    add(root, tex`<div class="prose"><h2>Een klein voorbeeld van de interpolatie-eigenschap</h2>
<p>Neem \(f(x)=x^3\) in de punten \(0,0,1\). Het punt \(0\) is dubbel. De tabel geeft \(f[0]=0\) en \(f[0,0]=f'(0)=0\). Verder is \(f[0,1]=1\). Dan volgt</p>
$$f[0,0,1]=\frac{f[0,1]-f[0,0]}{1-0}=1.$$
${voorbeeldTabel()}
<p>De Newton-veelterm is dus \(p(x)=0+0\cdot x+1\cdot x\cdot x=x^2\). Controleer. \(p(0)=0=f(0)\) en \(p(1)=1=f(1)\). Ook \(p'(0)=0=f'(0)\). Het dubbele punt laat de veelterm dus ook de afgeleide overnemen, zoals eigenschap 1 zegt.</p>
${interpolatieFiguur()}
<h2>B-splines met samenvallende knooppunten</h2>
<p>Een B-spline definieer je zoals vroeger.</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\ldots,t_{i+k+1})(t-x)_+^k.$$
<p>Alleen gebruik je nu de veralgemeende definitie (5.38). Neem aan dat \(t_s\) een \((l+1)\)-voudig knooppunt is. Uit eigenschap 2 volgt dan dat \(M_{i,k+1}(x)\) een lineaire combinatie is van termen van de vorm \((t_s-x)_+^{k-r}\), met \(r=0,\ldots,l\). Dat zijn afgeknotte machten van lagere graad. Die zijn in \(t_s\) minder glad.</p>
<p>Een splinefunctie definieer je het makkelijkst als een lineaire combinatie van zulke B-splines. Uit de gladheid van de afgeknotte machten volgt de gladheid van de spline zelf.</p>
<ul><li>In een enkelvoudig knooppunt is de spline continu, en ook zijn afgeleiden tot en met orde \(k-1\).</li>
<li>In een \(l\)-voudig knooppunt met \(l\le k\) zijn de afgeleiden continu tot en met orde \(k-l\).</li>
<li>In een \((k+1)\)-voudig knooppunt is de spline mogelijk discontinu.</li>
<li>Heeft een knooppunt meervoudigheid \(k+2\) of meer, dan hoort er een B-spline bij die overal nul is. Dat geval sluiten we verder uit.</li></ul>
<p>Hieronder de vier gevallen voor \(k=2\). De stippen tellen de meervoudigheid.</p>
${gladheidFiguur()}
<p>Waarom \(k-l\)? Een \(l\)-voudig knooppunt geeft termen tot \((t_s-x)_+^{k-l+1}\). Die macht heeft continue afgeleiden tot en met orde \(k-l\). Bij \(l=k+1\) krijg je \((t_s-x)_+^0\). Dat is een sprongfunctie.</p>
<p>Figuur 5.6 van de cursus toont kwadratische B-splines \(N_{-2,3}(x)\) met knooppunten \(0,1,2,3\), telkens met een andere meervoudigheid. Figuur 5.7 doet hetzelfde voor kubische B-splines \(N_{-3,4}(x)\) met knooppunten \(0,1,2,3,4\). De demo hieronder toont zulke B-splines.</p>
<p><b>Figuur 5.6</b> (\(k=2\)). Boven elke grafiek staat de meervoudigheid van de knooppunten \(0,1,2,3\).</p>
${meervoudReeks(2, reeks('1111 2111 1211 1121 2211 3111 1311'), 4)}
<p><b>Figuur 5.7</b> (\(k=3\)), knooppunten \(0,1,2,3,4\).</p>
${meervoudReeks(3, reeks('11111 21111 12111 11211 11121 22111 21211 12211 31111 13111 11311 32111 23111 41111 14111'), 5)}
<h2>Een dubbel knooppunt geeft een knik</h2>
<p>Neem \(k=2\) en de knooppunten \(0,1,1,2\).</p>
<p><b>1. Graad 1.</b></p>
$$N_{0,2}(x)=x\ \text{ op }[0,1),\qquad N_{1,2}(x)=2-x\ \text{ op }[1,2).$$
<p><b>2. Recursie</b> (5.27).</p>
$$N_{0,3}(x)=x\,N_{0,2}(x)+(2-x)\,N_{1,2}(x)=\begin{cases}x^2, & 0\le x\lt1,\\(2-x)^2, & 1\le x\lt2.\end{cases}$$
<p><b>3. In \(x=1\).</b> De waarde is links en rechts \(1\). De helling is links \(2\) en rechts \(-2\). Dus enkel \(C^0\), een knik.</p>
${knikFiguur()}
<h2>Een (k+1)-voudig knooppunt geeft een sprong</h2>
<p>Neem \(k=1\) en de knooppunten \(0,0,1\).</p>
<p><b>1. Recursie</b> (5.27). De eerste term leeft op het lege interval \([0,0)\) en valt weg.</p>
$$N_{0,2}(x)=(1-x)\,N_{1,1}(x)=1-x\ \text{ op }[0,1).$$
<p><b>2. In \(x=0\).</b> Links is \(N_{0,2}=0\), rechts \(1\). Een sprong.</p>
${sprongFiguur()}
<p>In de praktijk neemt men de randknooppunten vaak \((k+1)\)-voudig. Dan mag de spline aan de rand elke waarde aannemen.</p>
<h2>Evalueren</h2>
<p>Je evalueert zulke splines met de methodes van vroeger. Hun afleiding blijft geldig met de veralgemeende gedeelde differenties. Voor een punt \(x\) zoek je eerst een knooppuntinterval met \(x\in[t_j,t_{j+1})\). Daarna pas je bijvoorbeeld het schema van de Boor toe. Figuur 5.8 van de cursus toont enkele kubische splines met samenvallende knooppunten, telkens met de knooppuntenrij \(t\) en de coëfficiënten \(c\). Zulke splines laten toe functies en krommen te modelleren met sprongen in de functiewaarde of in de afgeleiden.</p>
${figuur58([0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 4, 4, 4, 4], [1, 1, 3, 0, 2.2, 2.2, 0, 2.75, 0, 0, 0])}
<p>Hierboven zijn \(1\) en \(2\) drievoudig: twee knikken. Hieronder is \(2\) viervoudig: een sprong.</p>
${figuur58([0, 0, 0, 0, 1, 2, 2, 2, 2, 3, 4, 4, 4, 4], [1, 0, 3, 0, 1, 0, 1, 1, 0, 2])}</div>`);
    add(root, tex`<div class="prose"><h2>Demo, hoe meervoudigheid de gladheid verlaagt</h2>
<p>De knooppunten (stippen) schuiven één voor één naar \(x=2\). Elke extra kopie kost de kubische spline (dik) één orde gladheid. De dunne lijnen zijn de B-splines.</p></div>`);
    const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)', 'var(--ink)'];
    {
      const { c, out } = DEMO.fig(root);
      // t loopt van 0 tot 3: in elke stap schuift één knooppunt naar 2
      const draw1 = t => {
        const schuif = (van, i) => { const q = Math.max(0, Math.min(1, t - i)); return q >= 1 ? 2 : van + (2 - van) * q; };
        const inw = [schuif(0.7, 2), schuif(1.35, 0), 2, schuif(3, 1)].sort((p, q) => p - q);
        const T = [-3, -2, -1, 0, ...inw, 4, 5, 6, 7], k = 3, nb = T.length - k - 1;
        const xs = [...linspace(0, 3.999, 300), 2 - 1e-9, 2].sort((p, q) => p - q);
        const ser = [];
        // bij een sprong tekenen we links en rechts van 2 apart
        const lijn = (pts, color, width) => (t >= 3 ? [pts.filter(p => p[0] < 2), pts.filter(p => p[0] >= 2)] : [pts])
          .forEach(deel => ser.push({ pts: deel, color, width }));
        const N = Array.from({ length: nb }, (_, j) => xs.map(z => Nrec(T, j, k + 1, z)));
        N.forEach((v, j) => lijn(xs.map((z, i) => [z, v[i]]), cols[j % cols.length], 1.3));
        lijn(xs.map((z, i) => [z, N.reduce((som, v, j) => som + (j % 2 ? 0.25 : 1) * v[i], 0)]), 'var(--ink)', 3.2);
        // samenvallende knooppunten stapelen we, zodat je de meervoudigheid ziet
        const stip = [0, ...inw, 4].map((z, i, all) => [z, 0.05 * all.slice(0, i).filter(p => Math.abs(p - z) < 0.04).length]);
        ser.push({ pts: stip, color: 'var(--hot)', marker: true, r: 4, noLine: true });
        const m = inw.filter(p => p === 2).length;
        const word = ['C²: vloeiend', 'C¹: enkel de eerste afgeleide blijft continu', 'C⁰: een knik', 'discontinu: een sprong'][m - 1];
        out.innerHTML = ui.plot({ x: [0, 4], y: [-0.03, 1.05], xlabel: 'x', height: 250, aria: 'knooppunten die samenvallen in x = 2', series: ser })
          + '<div style="text-align:center;font-weight:600;margin:0 0 4px">meervoud ' + m + ' in x = 2 → ' + word + '</div>';
      };
      const sl = ui.slider(c, { label: 'verloop', min: 0, max: 3, step: 0.01, value: 0, fmt: () => '' }, draw1);
      const inp = sl.querySelector('input');
      const knop = el('<button class="pbtn" type="button">Pauze</button>');
      c.appendChild(knop);
      let speelt = !matchMedia('(prefers-reduced-motion: reduce)').matches, zichtbaar = false, klok = 0, vorige = 0;
      const SCHUIF = 2.5, STIL = 1.5, CYCLUS = 3 * (STIL + SCHUIF) + 2.5;
      const naarT = u => { const i = Math.floor(u / (STIL + SCHUIF)); return i >= 3 ? 3 : i + Math.max(0, u - i * (STIL + SCHUIF) - STIL) / SCHUIF; };
      const vanT = v => (v >= 3 ? 3 * (STIL + SCHUIF) : Math.floor(v) * (STIL + SCHUIF) + (v % 1 ? STIL + (v % 1) * SCHUIF : 0));
      const zet = v => { speelt = v; knop.textContent = v ? 'Pauze' : 'Afspelen'; if (v) klok = vanT(+inp.value); };
      knop.onclick = () => zet(!speelt);
      inp.addEventListener('input', () => zet(false));
      const tik = nu => {
        if (!c.isConnected) return;
        const dt = Math.min(0.1, (nu - vorige) / 1000);
        if (dt >= 0.03) {
          vorige = nu;
          if (speelt && zichtbaar) {
            klok = (klok + dt) % CYCLUS;
            const t = Math.round(naarT(klok) * 100) / 100;
            if (t !== +inp.value) { inp.value = t; draw1(t); }
          }
        }
        requestAnimationFrame(tik);
      };
      new IntersectionObserver(es => { zichtbaar = es[es.length - 1].isIntersecting; }).observe(out);
      zet(speelt);
      draw1(0);
      requestAnimationFrame(tik);
    }
    add(root, tex`<div class="prose"><h2>Periodieke splinefuncties</h2>
<p>Periodieke splines gebruik je om gesloten krommen en gesloten oppervlakken te benaderen en te modelleren. In §5.2.1 (Definitie 5.2.3) zag je ze als splines op \([a,b]\) die aan de randen voldoen aan</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\ldots,k-1.$$
${periodiekFiguur()}
<p>Dat zijn \(k\) extra voorwaarden. Ze verlagen de dimensie van de splineruimte van graad \(k\) van \(n+k\) naar \(n\). Neem verder aan dat \(n\ge k\). Dan is elke B-spline in hoogstens één van beide randpunten verschillend van nul.</p>
<p>Twee kleine gevallen. Met \(n=6\) en \(k=3\) heeft de gewone ruimte dimensie \(9\). Periodiek komen er drie voorwaarden bij, voor \(s\), \(s'\) en \(s''\). Er blijft dimensie \(6\) over. Met \(n=4\) en \(k=2\) gaat de dimensie van \(6\) naar \(4\).</p>
<h3>Een basis</h3>
<p>Voor een basis neem je links en rechts van \([a,b]\) telkens \(k\) extra knooppunten. Die moeten voldoen aan</p>
$$\begin{aligned}&t_{-i}=t_{n-i}-(b-a)\quad\text{en}\quad t_{n+i}=t_i+(b-a),\\&i=1,\ldots,k.\end{aligned} \tag{5.39}$$
<p>De ligging van de extra knooppunten volgt dus uit de ligging van de inwendige knooppunten. Je mag ze niet vrij kiezen. Hieronder voor \(k=2\) en \(n=4\).</p>
${extraKnopenFiguur()}
<p>Uit (5.39) volgt</p>
$$N_{-i,k+1}(x)=N_{n-i,k+1}(x+b-a),\qquad i=1,\ldots,k. \tag{5.40}$$
<p>Beide B-splines hebben precies dezelfde vorm. Ze zijn enkel verschoven over de lengte van het interval. Ze hebben dus dezelfde waarde en afgeleiden in \(a\) en in \(b\).</p>
$$N_{-i,k+1}^{(j)}(a)=N_{n-i,k+1}^{(j)}(b),\qquad i=1,\ldots,k,\quad j=0,\ldots,k-1.$$
${verschovenFiguur()}
<p>Een basis van \(n\) splinefuncties vind je nu als volgt.</p>
$$B_{i,k+1}(x)=\begin{cases}N_{i,k+1}(x),\\\quad i=0,\ldots,n-k-1,\\N_{i,k+1}(x)+N_{i-n,k+1}(x),\\\quad i=n-k,\ldots,n-1.\end{cases} \tag{5.41}$$
<p>De functies worden telkens beperkt tot het interval \([a,b]\). Elke \(B_{i,k+1}\) voldoet aan de periodiciteitsvoorwaarden. De eerste soort is nul in \(a\) en in \(b\), met al zijn afgeleiden tot orde \(k-1\). Bij de tweede soort is \(N_{i,k+1}\) nul in \(a\) en \(N_{i-n,k+1}\) nul in \(b\). Door (5.40) neemt de som dan in \(a\) en in \(b\) dezelfde waarden en afgeleiden aan. Samen vormen ze een basis van de ruimte. Figuur 5.9 van de cursus toont zo een basis voor kubische periodieke splines met de knooppunten \(0,1,2,3,4,5,6\).</p>
${figuur59()}
<p>Een spline \(s(x)\) is periodiek als je hem kan schrijven als</p>
$$s(x)=\sum_{i=0}^{n-1}c_iB_{i,k+1}(x). \tag{5.42}$$
<p>Je kan hem ook schrijven met de gewone B-splines.</p>
$$\begin{aligned}&s(x)=\sum_{i=-k}^{n-1}d_iN_{i,k+1}(x)\quad\text{met}\\&\begin{cases}d_i=c_i, & i=0,\ldots,n-k-1,\\d_i=d_{i-n}=c_i, & i=n-k,\ldots,n-1.\end{cases}\end{aligned} \tag{5.43}$$
<p>De eerste \(k\) coëfficiënten herhalen dus de laatste \(k\). Van de \(n+k\) coëfficiënten kan je er maar \(n\) vrij kiezen. Bij \(n=4\) en \(k=2\) is bijvoorbeeld \(d_{-2}=c_2\) en \(d_{-1}=c_3\). De vrije coëfficiënten zijn \(c_0,\ldots,c_3\).</p>
${herhaalFiguur()}</div>`);
    add(root, tex`<div class="prose"><h2>Demo, rond over een gesloten kromme</h2>
<p>Een kromme in het vlak doorloop je met een parameter \(u\), zoals de tijd. Op tijdstip \(u\) sta je in het punt \((x(u),y(u))\). Hier is \(x(u)\) de \(x\)-coördinaat en \(y(u)\) de \(y\)-coördinaat van dat punt. Je beschrijft de kromme dus met twee gewone functies van \(u\), één per coördinaat.</p>
<p>Neem voor \(x(u)\) en \(y(u)\) kubische periodieke splines met \(n=8\) en de knooppunten \(0,1,\dots,8\). Beide gebruiken dezelfde basis, elk met eigen coëfficiënten.</p>
$$x(u)=\sum_{i=0}^{7}a_i\,B_{i,4}(u),\qquad y(u)=\sum_{i=0}^{7}b_i\,B_{i,4}(u),\qquad 0\le u\le 8.$$
<p>Zet je die coëfficiënten samen in punten \(c_i=(a_i,b_i)\), dan wordt dat</p>
$$s(u)=\begin{bmatrix}x(u)\\y(u)\end{bmatrix}=\sum_{i=0}^{7}c_i\,B_{i,4}(u).$$
<p>Omdat \(x(u)\) en \(y(u)\) periodiek zijn, kom je bij \(u=8\) terug in hetzelfde punt als bij \(u=0\), en de kromme is gesloten.</p>
<p>Het punt \(s(u)\) is een gewogen gemiddelde van de \(c_i\), met als gewichten de waarden \(B_{i,4}(u)\) van de periodieke basis (5.41).</p>
<p><b>Links</b> loopt \(s(u)\) over de kromme. De coëfficiënten die meetellen zijn gekleurd, en hoe groter de stip, hoe groter het gewicht. <b>Rechts</b> staat de basis met een lijn op de huidige \(u\). Waar die lijn de basisfuncties snijdt, lees je de gewichten af. In elke \(u\) zijn er vier niet nul. Daarom tellen telkens vier opeenvolgende coëfficiënten mee.</p>
<p><b>Let op het begin.</b> Net na \(u=0\) tellen \(c_5\), \(c_6\), \(c_7\) en \(c_0\) mee. \(B_{5,4}\), \(B_{6,4}\) en \(B_{7,4}\) lopen immers over de rand bij \(u=8\) en komen links terug. Zo sluit de kromme bij \(u=8\) zonder sprong of knik aan op het begin.</p></div>`);
    {
      const { out } = DEMO.fig(root);
      const k = 3, n = 8, T = Array.from({ length: n + 2 * k + 1 }, (_, i) => i - k);
      const KL = ['var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--accent)'];
      const cp = Array.from({ length: n }, (_, j) => { const r = j % 2 ? 0.55 : 1, a = Math.PI / 2 - 2 * Math.PI * j / n; return [r * Math.cos(a), r * Math.sin(a)]; });
      // periodieke basis (5.41): B_i = N_i, en voor de laatste k komt N_{i−n} erbij
      const B = u => { const v = Nall(T, k, u); return cp.map((_, i) => v[i + k] + (i >= n - k ? v[i + k - n] : 0)); };
      const P = w => [0, 1].map(q => w.reduce((s, b, i) => s + b * cp[i][q], 0));
      const us = linspace(0, n, 401), W = us.map(B), kromme = W.map(P);
      const LX = p => 150 + p[0] * 118, LY = p => 152 - p[1] * 118;
      const RX = u => 340 + u * 40, RY = v => 262 - v * 200;
      const pad = (pts, X, Y) => pts.map((p, i) => (i ? 'L' : 'M') + X(p).toFixed(1) + ',' + Y(p).toFixed(1)).join('');
      const vast = '<path d="' + pad(cp.concat([cp[0]]), LX, LY) + '" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>'
        + '<path d="' + pad(kromme, LX, LY) + 'Z" style="fill:none;stroke:var(--ink);stroke-width:2.5;opacity:.75"/>'
        + cp.map((p, i) => '<text x="' + (150 + p[0] * 146).toFixed(1) + '" y="' + (156 - p[1] * 140).toFixed(1) + '" text-anchor="middle" style="fill:' + KL[i % 4] + ';font-size:13px;font-weight:700">c' + SUB(i) + '</text>').join('')
        + '<line x1="' + RX(0) + '" x2="' + RX(n) + '" y1="' + RY(0) + '" y2="' + RY(0) + '" style="stroke:currentColor;stroke-width:1"/>'
        + Array.from({ length: n + 1 }, (_, u) => '<text x="' + RX(u) + '" y="' + (RY(0) + 18) + '" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + u + '</text>').join('')
        + '<text x="' + RX(n / 2) + '" y="' + (RY(0) + 36) + '" text-anchor="middle" style="fill:currentColor;font-size:13px">u</text>';
      const draw = u => {
        const w = B(u), s = P(w), act = w.map((b, i) => [b, i]).filter(q => q[0] > 1e-9);
        let h = '<svg viewBox="0 0 680 310" width="680" role="img" aria-label="een punt loopt rond over een gesloten periodieke spline" style="display:block;max-width:100%;height:auto;margin:6px auto">' + vast;
        h += W[0].map((_, i) => '<path d="' + pad(us.map((z, m) => [z, W[m][i]]), p => RX(p[0]), p => RY(p[1])) + '" style="fill:none;stroke:' + KL[i % 4] + ';stroke-width:' + (w[i] > 1e-9 ? 2.6 : 1) + ';opacity:' + (w[i] > 1e-9 ? 1 : 0.3) + '"/>').join('');
        h += '<line x1="' + RX(u) + '" x2="' + RX(u) + '" y1="' + RY(0) + '" y2="' + RY(1) + '" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 4"/>';
        h += act.map(([b, i]) => '<circle cx="' + RX(u).toFixed(1) + '" cy="' + RY(b).toFixed(1) + '" r="4" style="fill:' + KL[i % 4] + '"/>').join('');
        h += act.map(([b, i]) => '<line x1="' + LX(s).toFixed(1) + '" y1="' + LY(s).toFixed(1) + '" x2="' + LX(cp[i]).toFixed(1) + '" y2="' + LY(cp[i]).toFixed(1) + '" style="stroke:' + KL[i % 4] + ';stroke-width:1.5;opacity:' + (0.25 + 0.75 * b).toFixed(2) + '"/>').join('');
        h += cp.map((p, i) => '<circle cx="' + LX(p).toFixed(1) + '" cy="' + LY(p).toFixed(1) + '" r="' + (3 + 12 * w[i]).toFixed(1) + '" style="fill:' + (w[i] > 1e-9 ? KL[i % 4] : 'var(--muted)') + ';stroke:var(--surface);stroke-width:1.2"/>').join('');
        h += '<circle cx="' + LX(s).toFixed(1) + '" cy="' + LY(s).toFixed(1) + '" r="6" style="fill:var(--ink);stroke:var(--surface);stroke-width:2"/></svg>';
        h += DEMO.note('u = ' + nl(u, 2) + ':  s(u) = ' + act.sort((p, q) => ((p[1] - u + n + 4) % n) - ((q[1] - u + n + 4) % n)).map(([b, i]) => nl(b, 2) + '·c' + SUB(i)).join(' + '));
        out.innerHTML = h;
      };
      // het punt loopt vanzelf rond: na u = n begint het zonder sprong opnieuw bij u = 0
      const DUUR = 16;
      let klok = 0, vorige = null, zichtbaar = false;
      const tik = nu => {
        if (!zichtbaar || !out.isConnected) return;
        if (vorige !== null) klok = (klok + Math.min(0.1, (nu - vorige) / 1000)) % DUUR;
        vorige = nu;
        draw(n * klok / DUUR);
        requestAnimationFrame(tik);
      };
      draw(0.4);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver(es => {
        const was = zichtbaar; zichtbaar = es[es.length - 1].isIntersecting;
        if (zichtbaar && !was) { vorige = null; requestAnimationFrame(tik); }
      }).observe(out);
    }
    add(root, tex`<div class="prose"><p>Het punt gaat over \(u=n\) heen zonder sprong of knik. Dat komt doordat de eerste drie coëfficiënten de laatste drie herhalen, zoals in (5.43). Dan zijn \(s\), \(s'\) en \(s''\) in \(u=0\) en \(u=n\) gelijk. Van de \(n+3\) coëfficiënten kies je er dus maar \(n\) vrij.</p></div>`);
    ui.quiz(root, { q: 'Een kubische spline heeft in x = 2 een drievoudig knooppunt. Wat is daar zeker continu?',
      opts: ['s, s′ en s″', 's alleen', 'niets'], correct: 1, why: 'Bij een l-voudig knooppunt is s continu tot orde k − l = 3 − 3 = 0. Dat is enkel s zelf. Pas bij een viervoudig knooppunt, dus k + 1, mag s springen.' });
  },
});
