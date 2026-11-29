/* =====================================================================
   Hoofdstuk 7 · gemeenschappelijke hulpmiddelen (regularisatie)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace, rng, gauss } = NUM;
const SUB = n => String(n).replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q]);

/* basisfuncties op [0,1]: monomen x^k of Legendre-veeltermen P_k(2x − 1) */
function basisRow(x, n, basis) {
  const r = [];
  if (basis === 'mono') { let p = 1; for (let k = 0; k <= n; k++) { r.push(p); p *= x; } return r; }
  const t = 2 * x - 1; let p0 = 1, p1 = t; r.push(1); if (n >= 1) r.push(t);
  for (let k = 1; k < n; k++) { const p2 = ((2 * k + 1) * t * p1 - k * p0) / (k + 1); r.push(p2); p0 = p1; p1 = p2; }
  return r;
}
const design = (xs, n, basis) => xs.map(x => basisRow(x, n, basis));
const evalC = (c, basis) => x => basisRow(x, c.length - 1, basis).reduce((s, v, k) => s + v * c[k], 0);

/* ridge / Tikhonov: min ||Ac − f||² + λ||Γc||², stabiel als uitgebreid KK-probleem [A; √λ Γ] c ≈ [f; 0] */
function ridge(A, f, lam, gam) {
  const n = A[0].length, s = Math.sqrt(Math.max(lam, 0));
  const Ab = A.concat(Array.from({ length: n }, (_, k) => Array.from({ length: n }, (_, j) => (j === k ? s * (gam ? gam[k] : 1) : 0))));
  return LA.lstsq(Ab, f.concat(new Array(n).fill(0)));
}
/* soft-thresholding */
const soft = (v, t) => Math.sign(v) * Math.max(Math.abs(v) - t, 0);
/* LASSO: min ||Ac − f||² + λ||c||₁ met coördinaatafdaling (warm start c0) */
function lasso(A, f, lam, c0, sweeps = 4000) {
  const N = A.length, n = A[0].length, c = c0 ? c0.slice() : new Array(n).fill(0);
  const nrm = Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[j] * r[j], 0));
  const r = f.map((v, i) => v - A[i].reduce((s, a, j) => s + a * c[j], 0));
  for (let it = 0; it < sweeps; it++) {
    let delta = 0;
    for (let j = 0; j < n; j++) {
      let rho = 0; for (let i = 0; i < N; i++) rho += A[i][j] * (r[i] + A[i][j] * c[j]);
      const cj = soft(rho, lam / 2) / nrm[j], dc = cj - c[j];
      if (dc !== 0) { for (let i = 0; i < N; i++) r[i] -= A[i][j] * dc; c[j] = cj; delta = Math.max(delta, Math.abs(dc)); }
    }
    if (delta < 1e-12) break;
  }
  return c;
}
const mse = (y, xs, fs) => xs.reduce((s, x, i) => s + (fs[i] - y(x)) ** 2, 0) / xs.length;

/* de dataset van het hoofdstuk: sin(2πx) op [0,1], N = 11 equidistante trainingspunten, ruis σ */
const truth = x => Math.sin(2 * Math.PI * x);
function sinData(sigma, seed, nTest = 100) {
  const r = rng(seed), xs = linspace(0, 1, 11), fs = xs.map(x => truth(x) + sigma * gauss(r));
  const xt = Array.from({ length: nTest }, () => r()), ft = xt.map(x => truth(x) + sigma * gauss(r));
  return { xs, fs, xt, ft };
}
const pal = k => `hsl(${(k * 37) % 360} 62% 48%)`;
