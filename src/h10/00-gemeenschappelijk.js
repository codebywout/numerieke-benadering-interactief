/* =====================================================================
   Hoofdstuk 10 · gemeenschappelijke data en hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h10/ in volgorde aan
   elkaar binnen één functie. Leerstof volgens de cursustekst (hoofdstuk 10
   en het addendum); nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];

function rng(seed) { // mulberry32: reproduceerbare "willekeurige" getallen
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function gauss(r) { const u = r() || 1e-12, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const sigm = z => 1 / (1 + Math.exp(-z));
const nl = (v, d = 3) => Number(v).toFixed(d);

/* ---------- de tien punten van Figuur 10.1 (categorie A: eerste vijf) ---------- */
const NN_X = [[0.1, 0.1], [0.3, 0.4], [0.1, 0.5], [0.6, 0.9], [0.4, 0.2], [0.6, 0.3], [0.5, 0.6], [0.9, 0.2], [0.4, 0.4], [0.7, 0.6]];
const NN_LAB = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]; // 0 = A (cirkel), 1 = B (kruisje)
const NN_EXTRA = [0.3, 0.7];                     // extra punt van categorie B (Figuur 10.5)

/* ---------- klein neuraal netwerk met sigmoïde, volle batch ---------- */
const NN = {
  init(sizes, seed) {
    const r = rng(seed), W = [], b = [];
    for (let l = 1; l < sizes.length; l++) {
      W.push(Array.from({ length: sizes[l] }, () => Array.from({ length: sizes[l - 1] }, () => 0.5 * gauss(r))));
      b.push(Array.from({ length: sizes[l] }, () => 0.5 * gauss(r)));
    }
    return { W, b };
  },
  forward(p, x) {
    const a = [x];
    for (let l = 0; l < p.W.length; l++) a.push(p.W[l].map((row, i) => sigm(row.reduce((s, w, j) => s + w * a[l][j], p.b[l][i]))));
    return a;
  },
  out(p, x) { const a = NN.forward(p, x); return a[a.length - 1]; },
  // kost (10.13)/(10.14) en gradiënt via backpropagation
  costGrad(p, X, Y, lam = 0) {
    const gW = p.W.map(M => M.map(r => r.map(() => 0))), gb = p.b.map(v => v.map(() => 0)), L = p.W.length;
    let C = 0;
    X.forEach((x, n) => {
      const a = NN.forward(p, x);
      let d = a[L].map((v, i) => { C += 0.5 * (v - Y[n][i]) ** 2; return (v - Y[n][i]) * v * (1 - v); });
      for (let l = L - 1; l >= 0; l--) {
        d.forEach((di, i) => { gb[l][i] += di; a[l].forEach((aj, j) => { gW[l][i][j] += di * aj; }); });
        if (l > 0) d = a[l].map((aj, j) => aj * (1 - aj) * d.reduce((s, di, i) => s + di * p.W[l][i][j], 0));
      }
    });
    const N = X.length;
    // strafterm (λ/2N)·Σ‖W‖² op de gewichten (niet op de biases), zie (10.16)
    const pen = p.W.reduce((s, M) => s + M.reduce((u, r) => u + r.reduce((w, q) => w + q * q, 0), 0), 0);
    return { C: C / N + lam / (2 * N) * pen, gW: gW.map((M, l) => M.map((r, i) => r.map((v, j) => (v + lam * p.W[l][i][j]) / N))), gb: gb.map(v => v.map(x => x / N)) };
  },
  // Adam: een gradiëntmethode met aangepaste stapgrootte per parameter (zie hoofdstuk 11)
  train(sizes, seed, X, Y, iters, every, lr = 0.05, lam = 0) {
    const p = NN.init(sizes, seed), m = new Map(), v = new Map(), snaps = [];
    const b1 = 0.9, b2 = 0.999; let t = 0;
    const step = (arr, g, key) => {
      for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) { step(arr[i], g[i], key + '.' + i); continue; }
        const k = key + '.' + i, mm = b1 * (m.get(k) || 0) + (1 - b1) * g[i], vv = b2 * (v.get(k) || 0) + (1 - b2) * g[i] ** 2;
        m.set(k, mm); v.set(k, vv);
        arr[i] -= lr * (mm / (1 - b1 ** t)) / (Math.sqrt(vv / (1 - b2 ** t)) + 1e-8);
      }
    };
    const copy = q => JSON.parse(JSON.stringify(q));
    for (let it = 0; it <= iters; it++) {
      const g = NN.costGrad(p, X, Y, lam);
      if (it % every === 0) snaps.push({ it, C: g.C, p: copy(p) });
      if (it === iters) break;
      t++; step(p.W, g.gW, 'W'); step(p.b, g.gb, 'b');
    }
    return snaps;
  },
};

/* ---------- beslissingsgebied: gekleurd waar het netwerk A kiest (p = null: enkel de punten) ---------- */
const NN_region = (p, pts, S = 300, G = 40) => {
  let s = `<svg class="plot" viewBox="0 0 ${S} ${S}" style="max-width:340px;margin:0 auto" role="img" aria-label="beslissingsgebied">`;
  const h = S / G;
  for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) {
    if (!p) break;
    const x = (i + 0.5) / G, y = (j + 0.5) / G, F = NN.out(p, [x, y]);
    if (F[0] > F[1]) s += `<rect x="${(i * h).toFixed(1)}" y="${(S - (j + 1) * h).toFixed(1)}" width="${(h + 0.4).toFixed(1)}" height="${(h + 0.4).toFixed(1)}" style="fill:var(--accent-soft)"/>`;
  }
  s += `<rect x="0" y="0" width="${S}" height="${S}" style="fill:none;stroke:var(--line)"/>`;
  pts.forEach(([x, y, lab, ok]) => {
    const X = x * S, Y = S - y * S;
    if (lab === 0) s += `<circle cx="${X}" cy="${Y}" r="7" style="fill:none;stroke:${ok ? 'var(--accent)' : 'var(--hot)'};stroke-width:2.5"/>`;
    else s += `<path d="M${X - 6},${Y - 6}L${X + 6},${Y + 6}M${X - 6},${Y + 6}L${X + 6},${Y - 6}" style="stroke:${ok ? 'var(--warm)' : 'var(--hot)'};stroke-width:2.5"/>`;
  });
  return s + '</svg>';
};

/* ---------- netwerkdiagram zoals Figuur 10.3; lagen tot en met 'active' tonen hun waarden ---------- */
const NN_diagram = (sizes, vals = null, active = -1) => {
  const W = 360, H = 230, L = sizes.length, r = 19;
  const X = (l) => 30 + (l * (W - 60)) / (L - 1);
  const Y = (l, i) => 100 + (i - (sizes[l] - 1) / 2) * 58;
  let s = `<svg class="plot" viewBox="0 0 ${W} ${H}" style="max-width:420px;margin:0 auto" role="img" aria-label="neuraal netwerk met ${sizes.join(", ")} neuronen per laag">`;
  for (let l = 1; l < L; l++)
    for (let i = 0; i < sizes[l]; i++)
      for (let j = 0; j < sizes[l - 1]; j++)
        s += `<line x1="${X(l - 1)}" y1="${Y(l - 1, j)}" x2="${X(l)}" y2="${Y(l, i)}" style="stroke:${l === active ? "var(--accent)" : "var(--line)"};stroke-width:${l === active ? 1.6 : 1}"/>`;
  for (let l = 0; l < L; l++) {
    for (let i = 0; i < sizes[l]; i++) {
      const on = vals && l <= active;
      s += `<circle cx="${X(l)}" cy="${Y(l, i)}" r="${r}" style="fill:${on ? "var(--accent-soft)" : "var(--surface)"};stroke:${l === active ? "var(--accent)" : "var(--muted)"};stroke-width:${l === active ? 2.2 : 1.2}"/>`;
      if (on) s += `<text x="${X(l)}" y="${Y(l, i) + 4}" text-anchor="middle" style="font-size:11.5px;fill:var(--ink);font-family:var(--font-mono)">${vals[l][i].toFixed(2)}</text>`;
    }
    s += `<text x="${X(l)}" y="${H - 8}" text-anchor="middle" style="font-size:12px;fill:var(--muted)">laag ${l + 1}</text>`;
  }
  return s + "</svg>";
};
