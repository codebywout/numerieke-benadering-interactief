/* =====================================================================
   Hoofdstuk 5 · gemeenschappelijke hulpmiddelen (splines en B-splines)
   Interne indexering: knooppuntenrij T (0-gebaseerd), B-spline j hoort bij
   cursusindex i = j − k als de rij links met k extra knooppunten begint.
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace } = NUM;
const SUB = n => String(n).replace(/-/g, '₋').replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);

/* genormaliseerde B-spline N_{j,ord}(x) (orde = graad + 1) via Cox–de Boor, halfopen [t_j, t_{j+1}).
   Rechtereindpunt: wie x == laatste knooppunt evalueert, krijgt de limiet van links (zie Nall). */
function Nrec(T, j, ord, x) {
  if (ord === 1) return (T[j] <= x && x < T[j + 1]) ? 1 : 0;
  let s = 0;
  const d1 = T[j + ord - 1] - T[j], d2 = T[j + ord] - T[j + 1];
  if (d1 > 0) s += (x - T[j]) / d1 * Nrec(T, j, ord - 1, x);
  if (d2 > 0) s += (T[j + ord] - x) / d2 * Nrec(T, j + 1, ord - 1, x);
  return s;
}
/* alle B-splines van graad k over de rij T, in x ∈ [a, b] (a = T[k], b = T[T.length−1−k]) */
function Nall(T, k, x) {
  const m = T.length - k - 1, b = T[T.length - 1 - k];
  const xx = x >= b ? b - 1e-12 * Math.max(1, Math.abs(b)) : x;
  const out = [];
  for (let j = 0; j < m; j++) out.push(Nrec(T, j, k + 1, xx));
  return out;
}
/* uitgebreide rij: inwendige rij t_0..t_n met k equidistante extra knooppunten (stap h) links en rechts */
function extend(t, k, h) {
  const L = [], R = [];
  for (let i = k; i >= 1; i--) L.push(+(t[0] - i * h).toFixed(10));
  for (let i = 1; i <= k; i++) R.push(+(t[t.length - 1] + i * h).toFixed(10));
  return [...L, ...t, ...R];
}
/* de Boor: s(x) = Σ c_j N_{j,k+1}(x); geeft de waarde en de driehoekstabel terug */
function deBoor(T, c, k, x) {
  const b = T[T.length - 1 - k];
  let J = k; while (J < T.length - k - 2 && !(x < T[J + 1])) J++;
  if (x >= b) J = T.length - k - 2;
  const tab = [c.slice(J - k, J + 1)];
  for (let r = 1; r <= k; r++) {
    const prev = tab[r - 1], col = [];
    for (let q = r; q <= k; q++) {
      const i = J - k + q, al = (x - T[i]) / (T[i + k + 1 - r] - T[i]);
      col.push(al * prev[q - r + 1] + (1 - al) * prev[q - r]);
    }
    tab.push(col);
  }
  return { J, tab, val: tab[k][0] };
}
/* afgeleide-coëfficiënten (Stelling 5.3.4): spline van graad k−1 over dezelfde rij zonder de buitenste knooppunten */
function derivCoef(T, c, k) {
  const out = [];
  for (let j = 1; j < c.length; j++) out.push(k * (c[j] - c[j - 1]) / (T[j + k] - T[j]));
  return { T: T.slice(1, -1), c: out, k: k - 1 };
}
const splineVal = (T, c, k, x) => Nall(T, k, x).reduce((s, v, j) => s + c[j] * v, 0);
/* natuurlijke kubische interpolerende spline door (xs, ys) */
function naturalCubic(xs, ys) {
  const n = xs.length - 1, h = [], M = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) h.push(xs[i + 1] - xs[i]);
  if (n >= 2) {
    const a = [], bb = [], cc = [], d = [];
    for (let i = 1; i < n; i++) { a.push(h[i - 1]); bb.push(2 * (h[i - 1] + h[i])); cc.push(h[i]); d.push(6 * ((ys[i + 1] - ys[i]) / h[i] - (ys[i] - ys[i - 1]) / h[i - 1])); }
    for (let i = 1; i < bb.length; i++) { const w = a[i] / bb[i - 1]; bb[i] -= w * cc[i - 1]; d[i] -= w * d[i - 1]; }
    const sol = new Array(bb.length);
    for (let i = bb.length - 1; i >= 0; i--) sol[i] = (d[i] - (i + 1 < bb.length ? cc[i] * sol[i + 1] : 0)) / bb[i];
    for (let i = 1; i < n; i++) M[i] = sol[i - 1];
  }
  return x => {
    let i = 0; while (i < n - 1 && x > xs[i + 1]) i++;
    const A = xs[i + 1] - x, Bq = x - xs[i], hi = h[i];
    return M[i] * A * A * A / (6 * hi) + M[i + 1] * Bq * Bq * Bq / (6 * hi) + (ys[i] / hi - M[i] * hi / 6) * A + (ys[i + 1] / hi - M[i + 1] * hi / 6) * Bq;
  };
}
/* gedeelde differentie (enkelvoudige of samenvallende punten, f' en f'' via df) */
function divdiff(xs, f, df = []) {
  const n = xs.length, tab = [xs.map(f)];
  for (let r = 1; r < n; r++) {
    const prev = tab[r - 1], col = [];
    for (let i = 0; i + r < n; i++) {
      const dx = xs[i + r] - xs[i];
      if (dx !== 0) col.push((prev[i + 1] - prev[i]) / dx);
      else { let fact = 1; for (let q = 2; q <= r; q++) fact *= q; col.push(df[r - 1](xs[i]) / fact); }
    }
    tab.push(col);
  }
  return tab;
}
/* afgeknotte macht (x − t)₊ᵏ zoals in (5.6): 0 voor x ≤ t, (x − t)ᵏ voor x > t (ook bij k = 0) */
const tpow = (x, t, k) => (x > t ? Math.pow(x - t, k) : 0);
/* reeksen voor ui.plot met de grafiek van c·(x − t)₊ᵏ op [x0, x1]. Bij k = 0 is dat een sprong:
   twee stukken, een vol bolletje in (t, 0) en een open bolletje in (t, c). */
function tpSeries(t, k, x0, x1, o = {}) {
  const col = o.color || 'var(--accent)', c = o.c ?? 1, w = o.width || 2.2;
  if (k > 0) {
    const xs = linspace(x0, x1, 241); if (t > x0 && t < x1) xs.push(t);
    return [{ pts: xs.sort((a, b) => a - b).map(x => [x, c * tpow(x, t, k)]), color: col, width: w, dash: o.dash, label: o.label }];
  }
  return [{ pts: [[x0, 0], [t, 0]], color: col, width: w, label: o.label }, { pts: [[t, c], [x1, c]], color: col, width: w },
    { pts: [[t, 0]], color: col, marker: true, noLine: true, r: 4 }, { pts: [[t, c]], color: col, marker: true, open: true, noLine: true, r: 4 }];
}
const FACT = n => (n <= 1 ? 1 : n * FACT(n - 1));
