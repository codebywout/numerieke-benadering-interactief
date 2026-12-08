/* =====================================================================
   Hoofdstuk 6 · gemeenschappelijke hulpmiddelen (discrete benadering)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace, rng, gauss } = NUM;

/* Methode van Forsythe: monische discreet orthogonale veeltermen p_0..p_n in de punten xs (gewichten w).
   Bewaart enkel de waarden p_k(x_i) en de recursiecoëfficiënten (zoals Forsythe voorstelde). */
function forsythe(xs, w, n) {
  const N = xs.length, P = [xs.map(() => 1)], alpha = [null], beta = [null, 0], nrm = [];
  const dot = (u, v) => { let s = 0; for (let i = 0; i < N; i++) s += w[i] * u[i] * v[i]; return s; };
  nrm.push(dot(P[0], P[0]));
  for (let k = 1; k <= n; k++) {
    const pk1 = P[k - 1], pk2 = k >= 2 ? P[k - 2] : null;
    const a = xs.reduce((s, x, i) => s + w[i] * x * pk1[i] * pk1[i], 0) / nrm[k - 1];
    const b = k >= 2 ? xs.reduce((s, x, i) => s + w[i] * x * pk1[i] * pk2[i], 0) / nrm[k - 2] : 0;
    alpha.push(a); if (k >= 2) beta.push(b);
    P.push(xs.map((x, i) => (x - a) * pk1[i] - (k >= 2 ? b * pk2[i] : 0)));
    nrm.push(dot(P[k], P[k]));
  }
  return { P, alpha, beta, nrm, dot };
}
/* coëfficiënten a_k: klassiek (6.13) of via het residu (betere variant) */
function forsytheFit(xs, f, w, n, viaResidu = true) {
  const F = forsythe(xs, w, n), a = [], r = f.slice();
  for (let k = 0; k <= n; k++) {
    const ak = F.dot(F.P[k], viaResidu ? r : f) / F.nrm[k];
    a.push(ak);
    for (let i = 0; i < xs.length; i++) r[i] -= ak * F.P[k][i];
  }
  const y = x => { let pm = 0, p = 1, s = a[0]; for (let k = 1; k <= n; k++) { const pn = (x - F.alpha[k]) * p - (k >= 2 ? F.beta[k] * pm : 0); pm = p; p = pn; s += a[k] * p; } return s; };
  return { a, F, r, y };
}
const cond2 = G => { const ev = LA.eigSym(G); return ev[ev.length - 1] / Math.max(ev[0], 1e-300); };

/* B-splines (zelfde als hoofdstuk 5) */
function Nrec(T, j, ord, x) {
  if (ord === 1) return (T[j] <= x && x < T[j + 1]) ? 1 : 0;
  let s = 0;
  const d1 = T[j + ord - 1] - T[j], d2 = T[j + ord] - T[j + 1];
  if (d1 > 0) s += (x - T[j]) / d1 * Nrec(T, j, ord - 1, x);
  if (d2 > 0) s += (T[j + ord] - x) / d2 * Nrec(T, j + 1, ord - 1, x);
  return s;
}
function Nall(T, k, x) {
  const m = T.length - k - 1, b = T[T.length - 1 - k];
  const xx = x >= b ? b - 1e-12 * Math.max(1, Math.abs(b)) : x;
  const out = [];
  for (let j = 0; j < m; j++) out.push(Nrec(T, j, k + 1, xx));
  return out;
}
/* geklemde rij: randknooppunten (k+1)-voudig, inwendige knooppunten t */
const clamped = (a, b, inner, k) => [...Array(k + 1).fill(a), ...inner, ...Array(k + 1).fill(b)];
/* kleinste-kwadratenspline (via QR op de rechthoekige matrix) */
function splineFit(xs, f, w, T, k) {
  const sw = w.map(Math.sqrt), A = xs.map((x, r) => Nall(T, k, x).map(v => v * sw[r]));
  const c = LA.lstsq(A, f.map((v, r) => v * sw[r]));
  return { c, A, y: x => Nall(T, k, x).reduce((s, v, j) => s + c[j] * v, 0) };
}
/* meetdata: reproduceerbare ruis */
function noisyData(fn, xs, sigma, seed = 7) {
  const r = rng(seed);
  return xs.map(x => fn(x) + sigma * gauss(r));
}
/* warmtekaart van Z (Z[j][i] = waarde in (x_i, y_j), j = 0 onderaan). Positief blauw, negatief rood,
   geschaald op het grootste |Z|. lines: optionele roosterlijnen [{x:[…]}, {y:[…]}] in celcoördinaten. */
function heatSvg(Z, o = {}) {
  const ny = Z.length, nx = Z[0].length;
  let m = 0; Z.forEach(r => r.forEach(v => { m = Math.max(m, Math.abs(v)); })); m = m || 1;
  let s = `<svg viewBox="0 0 ${nx} ${ny}" preserveAspectRatio="none" style="width:100%;aspect-ratio:${nx}/${ny};display:block;border-radius:6px;border:1px solid var(--line)" role="img" aria-label="${o.aria || 'warmtekaart'}">`;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = Z[j][i] / m, pct = Math.round(Math.min(1, Math.abs(v)) * 100);
    s += `<rect x="${i}" y="${ny - 1 - j}" width="1.04" height="1.04" style="fill:color-mix(in srgb, ${v >= 0 ? 'var(--accent)' : 'var(--hot)'} ${pct}%, var(--surface))"/>`;
  }
  (o.lines || []).forEach(L => { if (L.x !== undefined) s += `<line x1="${L.x}" x2="${L.x}" y1="0" y2="${ny}" style="stroke:var(--muted);stroke-width:0.12;stroke-dasharray:0.5 0.5"/>`; else s += `<line y1="${ny - L.y}" y2="${ny - L.y}" x1="0" x2="${nx}" style="stroke:var(--muted);stroke-width:0.12;stroke-dasharray:0.5 0.5"/>`; });
  return s + '</svg>';
}
