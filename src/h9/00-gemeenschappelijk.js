/* =====================================================================
   Hoofdstuk 9 · gemeenschappelijke data en hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   Leerstof volgens de cursustekst; nummering identiek aan de cursus.
   Alle demo's rekenen live met linalg.js.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;

/* ---------- voorbeelden uit de cursus ---------- */
const A91 = [[1, .5, 2], [2, 0, 3], [-1, 2, 4]];
const L91 = [5.060943046, -0.862636908, 0.801693862];
const A92 = [[-22.2, -19.2, -11.6], [-19.6, -14.6, -9.8], [83.8, 67.8, 42.9]];
const A96 = [[3.354814, 0.197482, -1.720636, 1.209042], [5.141004, 1.662580, 2.565090, 3.838912],
  [-3.188632, 0.355978, 1.217444, -2.270835], [3.950505, -0.527946, 4.301668, 4.765161]];
const A99 = [[-5.4499, 1.0553, -1.1841, -0.30171, 2.7492], [-41.239, 8.9965, -16.655, 1.1153, 11.521],
  [0, 0.79402, -1.0598, 2.6791, 4.3793], [0, 0, -1.4016, -1.6771, -10.108], [0, 0, 0, 0.71803, 5.1902]];
const D93 = []; for (let i = 0; i <= 200; i++) D93.push(i * 0.01); D93.push(2.5, 3);
const diagOp = d => x => x.map((v, i) => d[i] * v);
const H96 = (() => { const s = LA.hessenbergSteps(A96); return s[s.length - 1].H; })();

function rng(seed) { // mulberry32: reproduceerbare "willekeurige" getallen
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const rayleigh = (A, x) => LA.dot(x, LA.matvec(A, x)) / LA.dot(x, x);

/* Ritz-waarden voor Voorbeeld 9.3 (berekend bij eerste gebruik) */
let ritz93 = null;
function getRitz93() {
  if (ritz93) return ritz93;
  const K = 40, b = new Array(D93.length).fill(1);
  const { H } = LA.arnoldi(diagOp(D93), b, K);
  const alpha = [], beta = [];
  for (let j = 0; j < K; j++) { alpha.push(H[j][j]); beta.push(H[j + 1][j]); }
  const sets = [null];
  for (let k = 1; k <= K; k++) {
    const T = LA.zeros(k, k);
    for (let i = 0; i < k; i++) { T[i][i] = alpha[i]; if (i < k - 1) { T[i][i + 1] = beta[i]; T[i + 1][i] = beta[i]; } }
    sets.push(LA.eigSym(T));
  }
  ritz93 = { alpha, beta, sets, K, H };
  return ritz93;
}

const lessons = [];
