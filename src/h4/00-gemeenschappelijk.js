/* =====================================================================
   Hoofdstuk 4 · gemeenschappelijke hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h4/ in volgorde aan
   elkaar binnen één functie. Nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace } = NUM;

/* Kwadratuur voor (f,g) = ∫ w f g op een interval, in de knooppunten x = cos θ (θ = middelpunten).
   Gewone gewichten: regel van Fejér (exact voor veeltermen van graad < N).
   Chebyshev-gewicht 1/√(1−x²): na x = cos θ gewoon de middelpuntregel in θ. */
const WEIGHTS = {
  leg: { t: 'w(x) = 1 op [−1, 1] (Legendre)', s: 'Legendre: 1 op [−1, 1]', a: -1, b: 1, w: () => 1 },
  cheb: { t: 'w(x) = 1/√(1 − x²) op [−1, 1] (Chebyshev)', s: 'Chebyshev: 1/√(1 − x²)', a: -1, b: 1, cheb: true },
  rechts: { t: 'w(x) = (1 + x)² op [−1, 1]', s: '(1 + x)² op [−1, 1]', a: -1, b: 1, w: x => (1 + x) * (1 + x) },
  nul1: { t: 'w(x) = 1 op [0, 1]', s: '1 op [0, 1]', a: 0, b: 1, w: () => 1 },
};
function makeQuad(key, N = 600) {
  const W = WEIGHTS[key], xs = [], ws = [], h = (W.b - W.a) / 2, m = (W.a + W.b) / 2;
  for (let i = 0; i < N; i++) {
    const th = Math.PI * (i + 0.5) / N, x = m + h * Math.cos(th);
    let fe = 1;
    if (!W.cheb) for (let j = 1; j <= N / 2; j++) fe -= 2 * Math.cos(2 * j * th) / (4 * j * j - 1);
    xs.push(x); ws.push(W.cheb ? Math.PI / N : (2 / N) * fe * h * W.w(x));
  }
  return { xs, ws, a: W.a, b: W.b, key };
}
const qdot = (q, u, v) => { let s = 0; for (let i = 0; i < q.xs.length; i++) s += q.ws[i] * u[i] * v[i]; return s; };

/* Stieltjes-procedure: monische orthogonale veeltermen, met α_k, β_k zoals in (4.11):
   φ_k = (x − α_k) φ_{k−1} − β_k φ_{k−2}. Geeft ook de normen ‖φ_k‖². */
function stieltjes(q, n) {
  const m = q.xs.length; let pm = new Array(m).fill(0), p = new Array(m).fill(1);
  const alpha = [null], beta = [null], nrm = [qdot(q, p, p)], vals = [p.slice()];
  for (let k = 1; k <= n; k++) {
    const xp = p.map((v, i) => q.xs[i] * v);
    const a = qdot(q, xp, p) / nrm[k - 1], b = k >= 2 ? nrm[k - 1] / nrm[k - 2] : 0;
    const pn = p.map((v, i) => (q.xs[i] - a) * v - b * pm[i]);
    alpha.push(a); beta.push(b); pm = p; p = pn; vals.push(p.slice()); nrm.push(qdot(q, p, p));
  }
  return { alpha, beta, nrm, vals };
}
/* evaluatie van φ_0..φ_n in x via de recursie */
function evalOrtho(st, n, x) {
  const out = [1]; let pm = 0, p = 1;
  for (let k = 1; k <= n; k++) { const pn = (x - st.alpha[k]) * p - st.beta[k] * pm; pm = p; p = pn; out.push(p); }
  return out;
}
/* kleinste-kwadratenbenadering van graad n: coëfficiënten a_k en een evaluator */
function lsOrtho(f, q, n, st = stieltjes(q, n)) {
  const fv = q.xs.map(f), a = [];
  for (let k = 0; k <= n; k++) a.push(qdot(q, fv, st.vals[k]) / st.nrm[k]);
  return { a, st, y: x => evalOrtho(st, n, x).reduce((s, v, k) => s + a[k] * v, 0) };
}
/* Lagrange-interpolatie (barycentrisch) in gegeven knooppunten */
function interp(nodes, f) {
  const fv = nodes.map(f), w = nodes.map((xi, i) => 1 / nodes.reduce((s, xj, j) => j === i ? s : s * (xi - xj), 1));
  return x => { let num = 0, den = 0; for (let i = 0; i < nodes.length; i++) { const d = x - nodes[i]; if (d === 0) return fv[i]; const t = w[i] / d; num += t * fv[i]; den += t; } return num / den; };
}
/* nulpunten van Legendre (via eigenwaarden van de Jacobi-matrix, symmetrisch gemaakt) */
function legendreZeros(n) {
  if (n === 1) return [0];
  const J = LA.zeros(n, n);
  for (let k = 1; k < n; k++) { const b = k / Math.sqrt(4 * k * k - 1); J[k][k - 1] = J[k - 1][k] = b; }
  return LA.eigSym(J).slice().sort((u, v) => u - v);
}
const chebZeros = n => Array.from({ length: n }, (_, j) => Math.cos((2 * j + 1) * Math.PI / (2 * n))).sort((u, v) => u - v);
const maxErr = (f, g, a = -1, b = 1, N = 2001) => { let m = 0; for (let i = 0; i < N; i++) { const x = a + (b - a) * i / (N - 1); m = Math.max(m, Math.abs(f(x) - g(x))); } return m; };
