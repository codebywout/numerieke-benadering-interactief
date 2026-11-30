/* =====================================================================
   Hoofdstuk 8 · gemeenschappelijke hulpmiddelen (grafen)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace, rng } = NUM;

/* Jacobi: eigenwaarden (oplopend) én orthonormale eigenvectoren (kolommen van V) van een symmetrische matrix */
function jacobiEig(S) {
  const n = S.length, A = S.map(r => r.slice()), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-28) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-300) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
      for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
      for (let k = 0; k < n; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a - s * b; V[k][q] = s * a + c * b; }
    }
  }
  const idx = A.map((_, i) => i).sort((i, j) => A[i][i] - A[j][j]);
  return { w: idx.map(i => A[i][i]), V: V.map(r => idx.map(i => r[i])) };
}
/* f(A) voor symmetrische A via de eigenwaardenontbinding: X f(Λ) Xᵀ */
function funm(A, f) {
  const { w, V } = jacobiEig(A), n = A.length;
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => w.reduce((s, l, k) => s + V[i][k] * f(l) * V[j][k], 0)));
}
const adjFromEdges = (n, E) => { const A = Array.from({ length: n }, () => new Array(n).fill(0)); E.forEach(([i, j]) => { A[i][j] = 1; A[j][i] = 1; }); return A; };
const laplacian = A => A.map((r, i) => r.map((v, j) => (i === j ? r.reduce((s, x) => s + x, 0) : -v)));

/* graaf tekenen als SVG. pos in [0,1]², edges [[i,j]], opties: directed, r(i), fill(i), label(i), edgeStyle(i,j) */
function drawGraph(o) {
  const W = o.w || 320, H = o.h || 240, pad = 22, X = p => pad + p[0] * (W - 2 * pad), Y = p => pad + p[1] * (H - 2 * pad);
  const r = i => (o.r ? o.r(i) : 13);
  const mid = 'h8ah' + (drawGraph.n = (drawGraph.n || 0) + 1); // eigen id per tekening: een marker in een ingeklapt kader tekent niet
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W + 60}px;display:block;margin:0 auto" role="img" aria-label="${o.aria || 'graaf'}">`;
  if (o.directed) s += `<defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`;
  o.edges.forEach(([i, j]) => {
    const a = o.pos[i], b = o.pos[j]; let x1 = X(a), y1 = Y(a), x2 = X(b), y2 = Y(b);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, st = o.edgeStyle ? o.edgeStyle(i, j) : 'stroke:var(--muted);stroke-width:1.4';
    if (o.directed) {
      const twin = o.edges.some(([p, q]) => p === j && q === i), off = twin ? 5 : 0, nx = -dy / L * off, ny = dx / L * off;
      x1 += dx / L * r(i) + nx; y1 += dy / L * r(i) + ny; x2 -= dx / L * (r(j) + 2) - nx; y2 -= dy / L * (r(j) + 2) - ny;
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"${o.noArrow && o.noArrow(i, j) ? '' : ` marker-end="url(#${mid})"`}/>`;
    } else s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
  });
  o.pos.forEach((p, i) => {
    s += `<circle cx="${X(p).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="${r(i).toFixed(1)}" style="fill:${o.fill ? o.fill(i) : 'var(--accent)'};stroke:var(--ink);stroke-width:1"/>`
      + `<text x="${X(p).toFixed(1)}" y="${(Y(p) + 4).toFixed(1)}" text-anchor="middle" style="font-size:12px;font-weight:600;fill:${o.labelColor ? o.labelColor(i) : '#fff'}">${o.label ? o.label(i) : i + 1}</text>`;
  });
  return s + '</svg>';
}
/* staafjes per knoop */
function bars(vals, o = {}) {
  const n = vals.length, W = 320, H = o.h || 120, mb = 18, mx = o.max || Math.max(...vals, 1e-12), bw = (W - 10) / n;
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:380px;display:block;margin:0 auto" role="img" aria-label="${o.aria || 'staafdiagram'}">`;
  vals.forEach((v, i) => {
    const h = (H - mb - 14) * Math.max(v, 0) / mx, x = 5 + i * bw;
    s += `<rect x="${(x + 3).toFixed(1)}" y="${(H - mb - h).toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${h.toFixed(1)}" style="fill:${o.color ? o.color(i) : 'var(--accent)'}"/>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" style="font-size:11px;fill:var(--muted)">${i + 1}</text>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(H - mb - h - 3).toFixed(1)}" text-anchor="middle" style="font-size:9.5px;fill:var(--ink)">${o.fmt ? o.fmt(v) : nl(v, 2)}</text>`;
  });
  return s + '</svg>';
}
