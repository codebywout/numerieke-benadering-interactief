/* =====================================================================
   Hoofdstuk 12 · gemeenschappelijke hulpmiddelen (ijle representaties)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace, rng, gauss } = NUM;
const dotv = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const fro = M => Math.sqrt(M.reduce((s, r) => s + r.reduce((q, v) => q + v * v, 0), 0));

/* één-zijdige Jacobi (Hestenes): dunne SVD A = U diag(s) Vᵀ, s aflopend */
function svdJacobi(A) {
  const m = A.length, n = A[0].length, W = A.map(r => r.slice()), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (let sweep = 0; sweep < 40; sweep++) {
    let rot = 0;
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
      let a = 0, b = 0, c = 0;
      for (let i = 0; i < m; i++) { const x = W[i][p], y = W[i][q]; a += x * x; b += y * y; c += x * y; }
      if (Math.abs(c) <= 1e-15 * Math.sqrt(a * b) || c === 0) continue;
      rot++;
      const z = (b - a) / (2 * c), t = Math.sign(z || 1) / (Math.abs(z) + Math.sqrt(1 + z * z)), cs = 1 / Math.sqrt(1 + t * t), sn = cs * t;
      for (let i = 0; i < m; i++) { const x = W[i][p], y = W[i][q]; W[i][p] = cs * x - sn * y; W[i][q] = sn * x + cs * y; }
      for (let i = 0; i < n; i++) { const x = V[i][p], y = V[i][q]; V[i][p] = cs * x - sn * y; V[i][q] = sn * x + cs * y; }
    }
    if (!rot) break;
  }
  const s = Array.from({ length: n }, (_, j) => Math.sqrt(W.reduce((q, r) => q + r[j] * r[j], 0)));
  const idx = s.map((_, j) => j).sort((i, j) => s[j] - s[i]);
  return { s: idx.map(j => s[j]), U: W.map(r => idx.map(j => (s[j] > 1e-300 ? r[j] / s[j] : 0))), V: V.map(r => idx.map(j => r[j])) };
}
/* rang-k reconstructie uit de SVD */
const lowRank = (S, k) => S.U.map(u => S.V.map(v => { let t = 0; for (let i = 0; i < k; i++) t += u[i] * S.s[i] * v[i]; return t; }));
/* QR met kolomverwisselingen (gewijzigde Gram-Schmidt): A P = Q R, eerste k stappen */
function qrPivot(A, k) {
  const m = A.length, n = A[0].length, C = Array.from({ length: n }, (_, j) => A.map(r => r[j])), perm = [...Array(n).keys()], Q = [], R = Array.from({ length: k }, () => new Array(n).fill(0));
  for (let j = 0; j < k; j++) {
    let best = j, bn = -1;
    for (let l = j; l < n; l++) { const v = dotv(C[l], C[l]); if (v > bn) { bn = v; best = l; } }
    [C[j], C[best]] = [C[best], C[j]]; [perm[j], perm[best]] = [perm[best], perm[j]];
    for (let i = 0; i < j; i++) [R[i][j], R[i][best]] = [R[i][best], R[i][j]];
    const r = Math.sqrt(bn); R[j][j] = r; const q = C[j].map(v => (r > 0 ? v / r : 0)); Q.push(q);
    for (let l = j + 1; l < n; l++) { const h = dotv(q, C[l]); R[j][l] = h; C[l] = C[l].map((v, i) => v - h * q[i]); }
  }
  return { Q, R, perm };
}
/* Q_k R_k Pᵀ terug naar m×n */
function qrApprox(F, k, m, n) {
  const M = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let jj = 0; jj < n; jj++) { const col = F.perm[jj]; for (let i = 0; i < m; i++) { let t = 0; for (let l = 0; l < k; l++) t += F.Q[l][i] * F.R[l][jj]; M[i][col] = t; } }
  return M;
}
/* 2-norm via de methode van de machten op MᵀM */
function norm2(M, it = 40) {
  const n = M[0].length; let x = Array.from({ length: n }, (_, i) => 1 + 0.01 * i), s = 0;
  for (let k = 0; k < it; k++) { const y = M.map(r => dotv(r, x)), z = x.map((_, j) => M.reduce((q, r, i) => q + r[j] * y[i], 0)); const nz = Math.hypot(...z); if (!nz) return 0; x = z.map(v => v / nz); s = Math.sqrt(nz); }
  return s;
}

/* synthetisch grijswaardenbeeld (0..255), N×N: lucht, zon, heuvels, een bootje en wat textuur */
function makeImage(N = 96) {
  const r = rng(12), img = [];
  for (let i = 0; i < N; i++) {
    const row = [];
    for (let j = 0; j < N; j++) {
      const y = i / N, x = j / N; let v = 200 - 90 * y;
      const hill = 0.62 + 0.06 * Math.sin(7 * x) + 0.03 * Math.sin(23 * x + 1);
      if (Math.hypot(x - 0.75, y - 0.22) < 0.09) v = 250;
      if (y > hill) v = 70 + 40 * Math.sin(40 * x) * Math.sin(30 * y);
      if (y > 0.8) v = 110 + 25 * Math.sin(60 * x + 8 * y);
      if (y > 0.7 && y < 0.79 && x > 0.2 + (0.79 - y) * 0.6 && x < 0.5 - (0.79 - y) * 0.6) v = 30;
      if (x > 0.345 && x < 0.355 && y > 0.45 && y < 0.71) v = 25;
      if (y > 0.48 && y < 0.69 && x > 0.36 && x < 0.36 + (y - 0.48) * 0.9) v = 235;
      row.push(Math.max(0, Math.min(255, v + 6 * gauss(r))));
    }
    img.push(row);
  }
  return img;
}
/* matrix (0..255) → <img> via canvas */
function imgTag(M, label = 'beeld', size = 160) {
  const m = M.length, n = M[0].length, cv = document.createElement('canvas'); cv.width = n; cv.height = m;
  const ctx = cv.getContext('2d'); if (!ctx) return '';
  const id = ctx.createImageData(n, m);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = Math.max(0, Math.min(255, Math.round(M[i][j]))), p = 4 * (i * n + j); id.data[p] = id.data[p + 1] = id.data[p + 2] = v; id.data[p + 3] = 255; }
  ctx.putImageData(id, 0, 0);
  return `<img src="${cv.toDataURL()}" alt="${label}" style="width:100%;max-width:${size}px;image-rendering:pixelated;display:block;margin:0 auto;border-radius:6px">`;
}
const clamp255 = M => M.map(r => r.map(v => Math.max(0, Math.min(255, Math.round(v)))));
/* demo meteen opengeklapt tonen (zoals de inleidende demo's van les 1 en 2) */
function openDemo(body) {
  const s = body.closest('.demo');
  s.classList.remove('folded');
  s.querySelector('.demo-head').setAttribute('aria-expanded', 'true');
  s.querySelector('.fold-txt').textContent = 'Inklappen';
}
/* cyclische Jacobi voor een symmetrische matrix: eigenwaarden, aflopend gesorteerd */
function jacobiEig(S) {
  const n = S.length, A = S.map(r => r.slice());
  for (let sweep = 0; sweep < 60; sweep++) {
    let rot = 0;
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
      const apq = A[p][q];
      if (apq === 0 || Math.abs(apq) <= 1e-300) continue;
      rot++;
      const th = (A[q][q] - A[p][p]) / (2 * apq), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const x = A[k][p], y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = A[p][k], y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
      A[p][q] = A[q][p] = 0;
    }
    if (!rot) break;
  }
  return A.map((r, i) => r[i]).sort((a, b) => b - a);
}
