/* =====================================================================
   Hoofdstuk 1 · gemeenschappelijke hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h1/ in volgorde aan
   elkaar binnen één functie. Leerstof volgens de cursustekst (hoofdstuk 1
   en het addendum); nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { rng, gauss, linspace, polyval, lsq, polyfit, lagrange, maxAbs } = NUM;
