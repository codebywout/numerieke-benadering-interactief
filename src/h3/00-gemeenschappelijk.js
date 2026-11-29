/* =====================================================================
   Hoofdstuk 3 · gemeenschappelijke hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h3/ in volgorde aan
   elkaar binnen één functie. Nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace } = NUM;

/* samengestelde Simpson op [a,b] met n (even) deelintervallen */
function simpson(f, a, b, n = 2000) {
  const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return s * h / 3;
}
/* afstanden tussen functies op [a,b]: p = 1, 2 of Infinity */
function distP(f, g, a, b, p) {
  if (p === Infinity) { let m = 0; for (let i = 0; i <= 4000; i++) { const x = a + (b - a) * i / 4000; m = Math.max(m, Math.abs(f(x) - g(x))); } return m; }
  return Math.pow(simpson(x => Math.pow(Math.abs(f(x) - g(x)), p), a, b), 1 / p);
}
/* genormaliseerde Legendre-veeltermen P_k (orthonormaal op [-1,1]) */
function legendreOrtho(k, x) {
  let p0 = 1, p1 = x;
  if (k === 0) return Math.sqrt(0.5);
  for (let j = 1; j < k; j++) { const p2 = ((2 * j + 1) * x * p1 - j * p0) / (j + 1); p0 = p1; p1 = p2; }
  return Math.sqrt((2 * k + 1) / 2) * p1;
}
/* p-norm in R^2 (p mag < 1 zijn voor de demo; dan geen norm) */
const pnorm2 = (x, y, p) => p === Infinity ? Math.max(Math.abs(x), Math.abs(y)) : Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p), 1 / p);
/* rand van de 'eenheidsbol' {||x||_p = r} rond (cx,cy), als lijst punten */
function ballPath(p, r = 1, cx = 0, cy = 0, N = 240) {
  const pts = [];
  for (let i = 0; i <= N; i++) { const t = 2 * Math.PI * i / N, c = Math.cos(t), s = Math.sin(t), n = pnorm2(c, s, p); pts.push([cx + r * c / n, cy + r * s / n]); }
  return pts;
}
