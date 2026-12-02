/* =====================================================================
   linalg.js — kleine lineaire-algebrabibliotheek voor de demo's.
   Matrices zijn arrays van rijen (number[][]), vectoren number[].
   Alles reëel; complexe eigenwaarden enkel via 2x2-formule.
   ===================================================================== */
const LA = (() => {
  const zeros = (m, n) => Array.from({ length: m }, () => new Array(n).fill(0));
  const eye = n => { const I = zeros(n, n); for (let i = 0; i < n; i++) I[i][i] = 1; return I; };
  const clone = A => A.map(r => r.slice());
  const dot = (x, y) => { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * y[i]; return s; };
  const norm = x => Math.sqrt(dot(x, x));
  const scale = (x, a) => x.map(v => v * a);
  const axpy = (a, x, y) => y.map((v, i) => v + a * x[i]); // y + a x
  const matvec = (A, x) => A.map(r => dot(r, x));
  const matmul = (A, B) => {
    const m = A.length, n = B[0].length, p = B.length, C = zeros(m, n);
    for (let i = 0; i < m; i++) for (let k = 0; k < p; k++) {
      const a = A[i][k]; if (a === 0) continue;
      for (let j = 0; j < n; j++) C[i][j] += a * B[k][j];
    }
    return C;
  };
  const T = A => A[0].map((_, j) => A.map(r => r[j]));
  const col = (A, j) => A.map(r => r[j]);
  const fro = A => Math.sqrt(A.reduce((s, r) => s + dot(r, r), 0));
  const sub = (A, B) => A.map((r, i) => r.map((v, j) => v - B[i][j]));

  /* Gauss-eliminatie met partiële pivotering: los A x = b op */
  function solve(A, b) {
    const n = A.length, M = A.map((r, i) => [...r, b[i]]);
    for (let k = 0; k < n; k++) {
      let p = k;
      for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
      [M[k], M[p]] = [M[p], M[k]];
      const piv = M[k][k] === 0 ? 1e-300 : M[k][k];
      for (let i = k + 1; i < n; i++) {
        const f = M[i][k] / piv;
        for (let j = k; j <= n; j++) M[i][j] -= f * M[k][j];
      }
    }
    const x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      let s = M[i][n];
      for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j];
      x[i] = s / (M[i][i] === 0 ? 1e-300 : M[i][i]);
    }
    return x;
  }

  /* (Gewijzigde) Gram-Schmidt: onvolledige QR van P (m x n), R met positieve diagonaal */
  function qr(P) {
    const m = P.length, n = P[0].length;
    const Q = zeros(m, n), R = zeros(n, n);
    const V = T(P); // kolommen
    for (let j = 0; j < n; j++) {
      let v = V[j].slice();
      for (let i = 0; i < j; i++) {
        const qi = col(Q, i); const r = dot(qi, v); R[i][j] += r; v = axpy(-r, qi, v);
      }
      for (let i = 0; i < j; i++) { // herorthogonalisatie
        const qi = col(Q, i); const r = dot(qi, v); R[i][j] += r; v = axpy(-r, qi, v);
      }
      const nv = norm(v); R[j][j] = nv;
      for (let i = 0; i < m; i++) Q[i][j] = v[i] / nv;
    }
    return { Q, R };
  }

  /* Eigenwaarden van een reële 2x2-matrix [[a,b],[c,d]] → [{re,im},{re,im}] */
  function eig2(a, b, c, d) {
    const tr = a + d, det = a * d - b * c, disc = tr * tr / 4 - det;
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      // stabiele vorm
      const l1 = tr / 2 + (tr >= 0 ? s : -s);
      const l2 = l1 !== 0 ? det / l1 : tr / 2 - (tr >= 0 ? s : -s);
      return [{ re: l1, im: 0 }, { re: l2, im: 0 }];
    }
    const s = Math.sqrt(-disc);
    return [{ re: tr / 2, im: s }, { re: tr / 2, im: -s }];
  }

  /* Jacobi-methode: alle eigenwaarden van een reële symmetrische matrix (oplopend) */
  function eigSym(S) {
    const A = clone(S), n = A.length;
    for (let sweep = 0; sweep < 100; sweep++) {
      let off = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
      if (off < 1e-30) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) {
          const akp = A[k][p], akq = A[k][q];
          A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k], aqk = A[q][k];
          A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk;
        }
      }
    }
    return A.map((r, i) => r[i]).sort((a, b) => a - b);
  }

  /* Householder-vector volgens Algoritme 8 (lijnen 4-5): v = x + sign(x1)||x|| e1, genormaliseerd */
  function house(x) {
    const nx = norm(x); const s = x[0] >= 0 ? 1 : -1;
    const v = x.slice(); v[0] += s * nx;
    const nv = norm(v);
    return { v: nv === 0 ? v : v.map(t => t / nv), alpha: -s * nx };
  }
  /* Pas (I - 2 v v^T) toe op rijen r0..r0+len-1 (links) van kolommen c0..c1 */
  function houseLeft(A, v, r0, c0, c1) {
    for (let k = c0; k <= c1; k++) {
      let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * A[r0 + i][k];
      for (let i = 0; i < v.length; i++) A[r0 + i][k] -= 2 * s * v[i];
    }
  }
  /* Pas (I - 2 v v^T) toe rechts op kolommen c0..c0+len-1 van rijen r0..r1 */
  function houseRight(A, v, c0, r0, r1) {
    for (let k = r0; k <= r1; k++) {
      let s = 0; for (let i = 0; i < v.length; i++) s += A[k][c0 + i] * v[i];
      for (let i = 0; i < v.length; i++) A[k][c0 + i] -= 2 * s * v[i];
    }
  }

  /* Algoritme 8: reductie tot Hessenberg-vorm. Geeft de tussenstappen terug
     (na links en na rechts vermenigvuldigen) voor de stapsgewijze demo. */
  function hessenbergSteps(A0) {
    const m = A0.length, H = clone(A0), Q = eye(m);
    const steps = [{ H: clone(H), Q: clone(Q), label: 'A', touched: null }];
    for (let j = 0; j < m - 2; j++) {
      const x = []; for (let i = j + 1; i < m; i++) x.push(H[i][j]);
      const { v, alpha } = house(x);
      houseLeft(H, v, j + 1, j + 1, m - 1);
      H[j + 1][j] = alpha;
      for (let i = j + 2; i < m; i++) H[i][j] = 0; // exacte nullen (lijn 6)
      steps.push({ H: clone(H), Q: clone(Q), side: 'L', j, x, v, alpha, label: `Q_{${j + 2},${m}}^*`, rows: [j + 1, m - 1] });
      houseRight(H, v, j + 1, 0, m - 1);
      houseRight(Q, v, j + 1, 0, m - 1);
      steps.push({ H: clone(H), Q: clone(Q), side: 'R', j, x, v, alpha, label: `Q_{${j + 2},${m}}`, cols: [j + 1, m - 1] });
    }
    return steps;
  }

  /* p(A) e1 voor verschuivingsveelterm met reële coëfficiënten.
     ell=1: p(z) = z - mu.  ell=2: p(z) = z^2 - s z + t. Werkt op blok lo..hi. */
  function firstColP(H, lo, hi, shift) {
    const n = hi - lo + 1, e1 = new Array(n).fill(0); e1[0] = 1;
    const B = []; for (let i = lo; i <= hi; i++) B.push(H[i].slice(lo, hi + 1));
    if (shift.ell === 1) {
      const y = matvec(B, e1); y[0] -= shift.mu; return y;
    }
    const y1 = matvec(B, e1), y2 = matvec(B, y1);
    return y2.map((v, i) => v - shift.s * y1[i] + shift.t * e1[i]);
  }

  /* Verschuivingen kiezen uit het ell x ell blok rechtsonder (zoals in de cursus) */
  function chooseShift(H, lo, hi, ell) {
    if (ell === 1 || hi - lo + 1 < 2) return { ell: 1, mu: H[hi][hi], shifts: [{ re: H[hi][hi], im: 0 }] };
    const a = H[hi - 1][hi - 1], b = H[hi - 1][hi], c = H[hi][hi - 1], d = H[hi][hi];
    return { ell: 2, s: a + d, t: a * d - b * c, shifts: eig2(a, b, c, d) };
  }

  /* Eén stap van het impliciet verschoven QR-algoritme (§9.2.2.2) op het blok lo..hi.
     Geeft alle tussenstanden terug (bulge chasing) en de totale Q van het blok. */
  function implicitQRStep(H0, lo, hi, ell) {
    const H = clone(H0), m = H.length, n = hi - lo + 1;
    const shift = chooseShift(H, lo, hi, Math.min(ell, n - 1));
    const L = shift.ell;
    const x = firstColP(H, lo, hi, shift);
    const xt = x.slice(0, L + 1), gamma = norm(x);
    const Qb = eye(n); // totale transformatie van het blok
    const frames = [{ H: clone(H), note: 'start', shift, x: x.map(v => v / gamma), Q: clone(Qb) }];
    const applyHouse = (v, r) => { // r: eerste index (absoluut) waarop de reflector werkt
      houseLeft(H, v, r, lo, hi);          // enkel binnen het blok (zoals de cursus: deelmatrix)
      houseRight(H, v, r, lo, hi);
      houseRight(Qb, v, r - lo, 0, n - 1);
    };
    // Stap 1: Q1 zodat Q1^* x~ = (veelvoud van) e1
    let { v } = house(xt);
    applyHouse(v, lo);
    frames.push({ H: clone(H), note: 'Q1', range: [lo, lo + L], Q: clone(Qb) });
    // Stap 2: bulge wegwerken, kolom per kolom
    for (let k = lo; k <= hi - 2; k++) {
      const r1 = Math.min(k + L + 1, hi);
      const xx = []; for (let i = k + 1; i <= r1; i++) xx.push(H[i][k]);
      if (xx.length < 2) break;
      ({ v } = house(xx));
      applyHouse(v, k + 1);
      for (let i = k + 2; i <= r1; i++) H[i][k] = 0;
      frames.push({ H: clone(H), note: `Q_{${k - lo + 2},${r1 - lo + 1}}`, range: [k + 1, r1], col: k, Q: clone(Qb) });
    }
    return { H, Qb, frames, shift, x: x.map(v2 => v2 / gamma) };
  }

  /* Algoritme 9 met recursief afsplitsen. Werkt op een kopie; geeft een log terug
     met per iteratie de matrix, het actieve blok en de subdiagonaal. */
  function qrAlgorithm(A0, ell, opts = {}) {
    const eps = opts.eps ?? 1e-14, maxIt = opts.maxIt ?? 200;
    let H = clone(A0); const m = H.length;
    const stack = [[0, m - 1]], eigs = [], log = [];
    let it = 0;
    while (stack.length && it < maxIt) {
      const [lo, hi] = stack[stack.length - 1];
      const n = hi - lo + 1;
      if (n <= Math.max(ell, 1) || n <= 2 && ell >= 2 || n === 1) {
        stack.pop();
        if (n === 1) eigs.push({ re: H[lo][lo], im: 0, block: [lo, hi] });
        else if (n === 2) eig2(H[lo][lo], H[lo][hi], H[hi][lo], H[hi][hi]).forEach(e => eigs.push({ ...e, block: [lo, hi] }));
        else { // n <= ell met ell > 2: niet gebruikt in de demo's
          const r = qrAlgorithm(H.slice(lo, hi + 1).map(r2 => r2.slice(lo, hi + 1)), 2, opts);
          r.eigs.forEach(e => eigs.push({ ...e, block: [lo, hi] }));
        }
        log.push({ type: 'direct', block: [lo, hi], H: clone(H) });
        continue;
      }
      const step = implicitQRStep(H, lo, hi, ell);
      H = step.H; it++;
      // Afsplitsen (lijn 4): eender welk subdiagonaalelement klein?
      let nf = 0; for (let i = lo; i <= hi; i++) for (let j = lo; j <= hi; j++) nf += H[i][j] * H[i][j];
      nf = Math.sqrt(nf);
      const sub = []; for (let i = lo + 1; i <= hi; i++) sub.push(H[i][i - 1]);
      log.push({ type: 'iter', it, block: [lo, hi], H: clone(H), sub, shift: step.shift });
      let split = -1;
      for (let i = hi; i > lo; i--) if (Math.abs(H[i][i - 1]) < eps * nf) { split = i; break; }
      if (split > 0) {
        log.push({ type: 'split', at: split, block: [lo, hi], value: H[split][split - 1], H: clone(H) });
        H[split][split - 1] = 0;
        stack.pop(); stack.push([lo, split - 1]); stack.push([split, hi]);
      }
    }
    return { H, eigs, log };
  }

  /* Arnoldi (Algoritme 6) met herorthogonalisatie. Geeft Q (kolommen als arrays) en H. */
  function arnoldi(Aop, b, k) {
    const m = b.length, Qc = [], H = zeros(k + 1, k);
    const nb = norm(b); Qc.push(b.map(v => v / nb));
    let breakdown = -1;
    for (let j = 0; j < k; j++) {
      let v = Aop(Qc[j]);
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i <= j; i++) {
        const h = dot(Qc[i], v); H[i][j] += h; v = axpy(-h, Qc[i], v);
      }
      const h = norm(v); H[j + 1][j] = h;
      if (h < 1e-12) { breakdown = j + 1; break; }
      Qc.push(v.map(t => t / h));
    }
    return { Qc, H, breakdown };
  }

  /* Karakteristieke veelterm van symmetrische tridiagonale matrix (driedelige recursie) */
  function charPolyTri(alpha, beta, z) {
    let p0 = 1, p1 = z - alpha[0];
    for (let i = 1; i < alpha.length; i++) { const p2 = (z - alpha[i]) * p1 - beta[i - 1] * beta[i - 1] * p0; p0 = p1; p1 = p2; }
    return alpha.length ? p1 : 1;
  }

  /* Kleinste kwadraten min ||A x - b||_2 via QR (Gram-Schmidt met herorthogonalisatie) */
  function lstsq(A, b) {
    const { Q, R } = qr(A), n = R.length, y = T(Q).map(q => dot(q, b)), x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { let s = y[i]; for (let j = i + 1; j < n; j++) s -= R[i][j] * x[j]; x[i] = s / (R[i][i] || 1e-300); }
    return x;
  }

  return { zeros, eye, clone, dot, norm, scale, axpy, matvec, matmul, T, col, fro, sub, solve, qr, lstsq, eig2, eigSym,
    house, houseLeft, houseRight, hessenbergSteps, implicitQRStep, qrAlgorithm, arnoldi, charPolyTri, chooseShift };
})();
if (typeof module !== 'undefined') module.exports = LA;
