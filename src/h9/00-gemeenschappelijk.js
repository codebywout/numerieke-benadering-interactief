/* =====================================================================
   Hoofdstuk 9 · gemeenschappelijke data en hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   Leerstof volgens de cursustekst; nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;

/* ---------- voorbeelden uit de cursus ---------- */
const A91 = [[1, .5, 2], [2, 0, 3], [-1, 2, 4]];
const L91 = [5.060943046, -0.862636908, 0.801693862];
const D93 = []; for (let i = 0; i <= 200; i++) D93.push(i * 0.01); D93.push(2.5, 3);
const diagOp = d => x => x.map((v, i) => d[i] * v);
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
