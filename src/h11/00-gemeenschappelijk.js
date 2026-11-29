/* =====================================================================
   Hoofdstuk 11 · gemeenschappelijke hulpmiddelen (optimalisatie)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const { linspace, rng, gauss } = NUM;
const SUB = n => String(n).replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q]);
const dotv = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

/* hoogtelijnen (marching squares) + paden, pijlen en punten als SVG */
function contourSVG(o) {
  const W = o.W || 320, H = o.H || 240, ml = 30, mb = 22, mt = 6, mr = 6, [x0, x1] = o.x;
  const R = (x1 - x0) * (H - mt - mb) / (W - ml - mr), [y0, y1] = o.y || [o.yc - R / 2, o.yc + R / 2]; // o.yc: gelijke schaal in x en y
  const X = x => ml + (x - x0) / (x1 - x0) * (W - ml - mr), Y = y => mt + (y1 - y) / (y1 - y0) * (H - mt - mb);
  const nx = o.grid || 90, ny = Math.round(nx * (H - mt - mb) / (W - ml - mr)), F = [];
  for (let j = 0; j <= ny; j++) { const r = []; for (let i = 0; i <= nx; i++) r.push(o.f(x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny)); F.push(r); }
  const px = i => x0 + (x1 - x0) * i / nx, py = j => y0 + (y1 - y0) * j / ny;
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W + 80}px;display:block;margin:0 auto" role="img" aria-label="${o.aria || 'hoogtelijnen'}">`;
  s += `<defs><marker id="h11ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`;
  s += `<rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}" style="fill:none;stroke:var(--line)"/>`;
  (o.levels || []).forEach(L => {
    let d = '';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v = [F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]], c = [[px(i), py(j)], [px(i + 1), py(j)], [px(i + 1), py(j + 1)], [px(i), py(j + 1)]], pts = [];
      for (let e = 0; e < 4; e++) { const a = v[e], b = v[(e + 1) % 4]; if ((a - L) * (b - L) < 0) { const t = (L - a) / (b - a), A = c[e], Bq = c[(e + 1) % 4]; pts.push([A[0] + t * (Bq[0] - A[0]), A[1] + t * (Bq[1] - A[1])]); } }
      for (let k = 0; k + 1 < pts.length; k += 2) d += `M${X(pts[k][0]).toFixed(1)},${Y(pts[k][1]).toFixed(1)}L${X(pts[k + 1][0]).toFixed(1)},${Y(pts[k + 1][1]).toFixed(1)}`;
    }
    s += `<path d="${d}" style="fill:none;stroke:var(--muted);stroke-width:0.8;opacity:0.7"/>`;
  });
  const clip = p => [Math.max(x0, Math.min(x1, p[0])), Math.max(y0, Math.min(y1, p[1]))];
  (o.paths || []).forEach(pa => { const q = pa.pts.map(clip); s += `<polyline points="${q.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" style="fill:none;stroke:${pa.color};stroke-width:${pa.width || 1.8}${pa.dash ? `;stroke-dasharray:${pa.dash}` : ''}"/>`
    + (pa.marker !== false ? q.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="2.4" style="fill:${pa.color}"/>`).join('') : ''); });
  (o.arrows || []).forEach(a => { s += `<line x1="${X(a.from[0]).toFixed(1)}" y1="${Y(a.from[1]).toFixed(1)}" x2="${X(a.to[0]).toFixed(1)}" y2="${Y(a.to[1]).toFixed(1)}" style="stroke:${a.color};stroke-width:2.2" marker-end="url(#h11ah)"/>`; });
  (o.points || []).forEach(p => { s += `<circle cx="${X(p.at[0]).toFixed(1)}" cy="${Y(p.at[1]).toFixed(1)}" r="${p.r || 4}" style="fill:${p.color};stroke:var(--ink);stroke-width:0.8"/>`; });
  const tk = (a, b) => { const st = Math.pow(10, Math.floor(Math.log10((b - a) / 3))), m = (b - a) / st > 8 ? (b - a) / st > 16 ? 5 : 2 : 1, r = []; for (let v = Math.ceil(a / (st * m)) * st * m; v <= b + 1e-9; v += st * m) r.push(+v.toFixed(6)); return r; };
  tk(x0, x1).forEach(v => { s += `<text x="${X(v).toFixed(1)}" y="${H - 7}" text-anchor="middle" style="font-size:10px;fill:var(--muted)">${v}</text>`; });
  tk(y0, y1).forEach(v => { s += `<text x="${ml - 4}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end" style="font-size:10px;fill:var(--muted)">${v}</text>`; });
  if (o.xl) s += `<text x="${W - mr - 2}" y="${H - mb - 4}" text-anchor="end" style="font-size:11px;fill:var(--ink)">${o.xl}</text>`;
  if (o.yl) s += `<text x="${ml + 4}" y="${mt + 12}" style="font-size:11px;fill:var(--ink)">${o.yl}</text>`;
  return s + '</svg>';
}
/* niveaus: f_min + (f_max−f_min)·t² voor gelijkmatig ogende hoogtelijnen */
const levelsFor = (fmin, fmax, n = 12) => Array.from({ length: n }, (_, k) => fmin + (fmax - fmin) * ((k + 1) / n) ** 2);

/* backtracking met Armijo (11.2) */
function armijo(f, x, g, p, gamma = 1e-4, q = 0.5, a0 = 1) {
  const fx = f(x), slope = dotv(g, p); let a = a0, tries = [];
  for (let k = 0; k < 60; k++) { const xn = x.map((v, i) => v + a * p[i]), fn = f(xn); tries.push([a, fn]); if (fn <= fx + gamma * a * slope) return { a, xn, tries }; a *= q; }
  return { a, xn: x.map((v, i) => v + a * p[i]), tries };
}
