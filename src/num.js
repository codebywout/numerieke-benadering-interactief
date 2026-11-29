/* =====================================================================
   Gedeelde rekenhulpen voor alle hoofdstukken (na linalg.js geladen).
   ===================================================================== */
const NUM = (() => {
  function rng(seed) { // mulberry32: reproduceerbare "willekeurige" getallen
    return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const gauss = r => { const u = r() || 1e-12, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => (n === 1 ? a : a + (b - a) * i / (n - 1)));
  // veelterm met coëfficiënten c[0] + c[1] x + ... (Horner)
  const polyval = (c, x) => { let s = 0; for (let k = c.length - 1; k >= 0; k--) s = s * x + c[k]; return s; };
  // gewogen kleinste kwadraten met willekeurige basisfuncties phi[k](x)
  function lsq(phi, xs, ys, w) {
    const sw = xs.map((_, i) => Math.sqrt(w ? w[i] : 1));
    const A = xs.map((x, i) => phi.map(f => sw[i] * f(x)));
    return LA.lstsq(A, ys.map((y, i) => sw[i] * y));
  }
  // KK-veelterm van graad n (monomiale coëfficiënten), stabiel via een geschaalde variabele
  function polyfit(xs, ys, n, w) {
    const a = Math.min(...xs), b = Math.max(...xs), m = (a + b) / 2, h = (b - a) / 2 || 1;
    const t = xs.map(x => (x - m) / h);
    const ct = lsq(Array.from({ length: n + 1 }, (_, k) => s => s ** k), t, ys, w);
    return x => polyval(ct, (x - m) / h);
  }
  // Lagrange-interpolant door (xs, ys)
  const lagrange = (xs, ys) => x => xs.reduce((s, xk, k) => {
    let l = 1; for (let j = 0; j < xs.length; j++) if (j !== k) l *= (x - xs[j]) / (xk - xs[j]);
    return s + l * ys[k];
  }, 0);
  const maxAbs = (f, a, b, n = 2001) => { let m = 0; for (let i = 0; i < n; i++) { const x = a + (b - a) * i / (n - 1); m = Math.max(m, Math.abs(f(x))); } return m; };
  return { rng, gauss, linspace, polyval, lsq, polyfit, lagrange, maxAbs };
})();
