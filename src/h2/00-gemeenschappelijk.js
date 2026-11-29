/* =====================================================================
   Hoofdstuk 2 · gemeenschappelijke hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h2/ in volgorde aan
   elkaar binnen één functie. Nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { rng, gauss, linspace, polyval } = NUM;
const { dot, norm, T, matmul, col } = LA;

/* conditiegetal in de 2-norm via de eigenwaarden van A^T A */
const cond2 = A => { const ev = LA.eigSym(matmul(T(A), A)); return Math.sqrt(ev[ev.length - 1] / Math.max(ev[0], 1e-300)); };
const condSym = G => { const ev = LA.eigSym(G); return ev[ev.length - 1] / Math.max(ev[0], 1e-300); };

/* Gram-Schmidt-varianten: geven Q (m x n) terug; reorth = herorthogonalisatie (stapsgewijs) */
function gramSchmidt(A, variant) {
  const m = A.length, n = A[0].length, Q = [];
  for (let j = 0; j < n; j++) {
    const a = col(A, j); let v = a.slice();
    const passes = variant === 'cgs2' ? 2 : 1;
    for (let p = 0; p < passes; p++) {
      const base = v.slice();
      for (let i = 0; i < Q.length; i++) {
        const r = dot(Q[i], variant === 'mgs' ? v : (p === 0 ? a : base));
        for (let k = 0; k < m; k++) v[k] -= r * Q[i][k];
      }
    }
    const nv = norm(v); Q.push(v.map(x => x / nv));
  }
  return Q; // lijst van kolommen
}
/* ||I - Q^T Q||_F voor een lijst kolommen */
const orthLoss = Q => { let s = 0; for (let i = 0; i < Q.length; i++) for (let j = 0; j < Q.length; j++) { const d = dot(Q[i], Q[j]) - (i === j ? 1 : 0); s += d * d; } return Math.sqrt(s); };

/* Matrix (2.33) uit Voorbeeld 2.7 en 2.9 */
const A233 = [[1, -2, 3], [1, -3, 5], [2, 3, 1], [-3, 4, 2]];

/* Givens-QR (Algoritme 3, reëel), met een momentopname na elke rotatie */
function givensSnapshots(A0) {
  const R = A0.map(r => r.slice()), m = R.length, n = R[0].length, snaps = [{ R: R.map(r => r.slice()), txt: 'start: R = A' }];
  for (let j = 0; j < n; j++) for (let i = m - 1; i >= j + 1; i--) {
    const a = R[i - 1][j], b = R[i][j], h = Math.hypot(a, b);
    if (h === 0) continue;
    const c = a / h, s = b / h;
    for (let k = 0; k < n; k++) { const x = R[i - 1][k], y = R[i][k]; R[i - 1][k] = c * x + s * y; R[i][k] = -s * x + c * y; }
    R[i][j] = 0;
    snaps.push({ R: R.map(r => r.slice()), txt: `G<sub>${i},${i + 1}</sub><sup>T</sup> maakt element (${i + 1},${j + 1}) nul: c = ${nl(c, 4)}, s = ${nl(s, 4)}`, rows: [i - 1, i], zero: [i, j] });
  }
  return snaps;
}
/* Householder-QR (Algoritme 4, reëel), momentopname na elke reflectie */
function householderSnapshots(A0) {
  const R = A0.map(r => r.slice()), m = R.length, n = R[0].length, snaps = [{ R: R.map(r => r.slice()), txt: 'start: R = A' }];
  for (let j = 0; j < n && j < m - 1; j++) {
    const x = R.slice(j).map(r => r[j]), nx = norm(x), sg = x[0] >= 0 ? 1 : -1;
    const v = x.slice(); v[0] += sg * nx; const nv = norm(v);
    if (nv === 0) continue;
    for (let i = 0; i < v.length; i++) v[i] /= nv;
    for (let k = j; k < n; k++) { let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * R[j + i][k]; for (let i = 0; i < v.length; i++) R[j + i][k] -= 2 * s * v[i]; }
    for (let i = j + 1; i < m; i++) R[i][j] = 0;
    snaps.push({ R: R.map(r => r.slice()), txt: `Q<sub>${j + 1},${m}</sub><sup>T</sup>: v = [${v.map(q => nl(q * nv, 4)).join(', ')}]<sup>T</sup>, r<sub>${j + 1}${j + 1}</sub> = ${nl(-sg * nx, 4)}`, col: j });
  }
  return snaps;
}
