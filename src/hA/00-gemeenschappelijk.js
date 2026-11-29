/* =====================================================================
   Bijlage A · gemeenschappelijke hulpmiddelen (vectoren en matrices)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const EPS = 1e-9;
/* 2×2: eigenwaarden (eventueel complex) en reële eigenvectoren */
function eig22(a, b, c, d) {
  const t = a + d, det = a * d - b * c, disc = t * t / 4 - det;
  if (disc < -1e-12) return { complex: true, re: t / 2, im: Math.sqrt(-disc), det, t, disc };
  const s = Math.sqrt(Math.max(disc, 0)), ls = [t / 2 + s, t / 2 - s];
  const vec = l => { let v = Math.abs(b) > EPS ? [b, l - a] : Math.abs(c) > EPS ? [l - d, c] : (Math.abs(l - a) < Math.abs(l - d) ? [1, 0] : [0, 1]); const n = Math.hypot(...v); return v.map(x => x / n); };
  return { complex: false, ls, vs: ls.map(vec), det, t, disc };
}
/* singuliere waarden van een 2×2-matrix */
function sv22(a, b, c, d) {
  const p = a * a + c * c, q = a * b + c * d, r = b * b + d * d, m = (p + r) / 2, h = Math.hypot((p - r) / 2, q);
  return [Math.sqrt(m + h), Math.sqrt(Math.max(m - h, 0))];
}
/* SVG-vlak [-R,R]² met rooster, pijlen, lijnen, punten en veelhoeken */
function plane(o) {
  const S = 260, R = o.R || 3, X = x => S / 2 + x / R * (S / 2 - 6), Y = y => S / 2 - y / R * (S / 2 - 6), id = o.id || 'hAa';
  let s = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:300px;display:block;margin:0 auto" role="img" aria-label="${o.label || 'vlak'}"><defs><clipPath id="${id}c"><rect width="${S}" height="${S}"/></clipPath><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs><g clip-path="url(#${id}c)">`;
  for (let g = -Math.floor(R); g <= R; g++) s += `<line x1="${X(g)}" x2="${X(g)}" y1="0" y2="${S}" style="stroke:var(--line);stroke-opacity:0.5"/><line y1="${Y(g)}" y2="${Y(g)}" x1="0" x2="${S}" style="stroke:var(--line);stroke-opacity:0.5"/>`;
  s += `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--muted);stroke-opacity:0.6"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--muted);stroke-opacity:0.6"/>`;
  (o.polys || []).forEach(p => { s += `<polygon points="${p.pts.map(q => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ')}" style="fill:${p.fill || 'none'};fill-opacity:${p.fo ?? 0.12};stroke:${p.c || 'var(--accent)'};stroke-width:${p.w || 1.5}${p.dash ? `;stroke-dasharray:${p.dash}` : ''}"/>`; });
  (o.lines || []).forEach(l => { const L = 4 * R; s += `<line x1="${X(l.p[0] - L * l.d[0]).toFixed(1)}" y1="${Y(l.p[1] - L * l.d[1]).toFixed(1)}" x2="${X(l.p[0] + L * l.d[0]).toFixed(1)}" y2="${Y(l.p[1] + L * l.d[1]).toFixed(1)}" style="stroke:${l.c};stroke-width:${l.w || 2};stroke-opacity:${l.o ?? 0.5}${l.dash ? `;stroke-dasharray:${l.dash}` : ''}"/>`; });
  (o.dots || []).forEach(p => { s += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${p[3] || 2.2}" style="fill:${p[2] || 'var(--warm)'}"/>`; });
  (o.arrows || []).forEach(a => {
    const f = a.from || [0, 0], k = a.mid ? 0.5 : 1, tx = Math.max(4, Math.min(S - 28, X(f[0] + k * a.v[0]) + (a.mid ? 7 : 5))), ty = Math.max(12, Math.min(S - 4, Y(f[1] + k * a.v[1]) - 4));
    s += `<line x1="${X(f[0]).toFixed(1)}" y1="${Y(f[1]).toFixed(1)}" x2="${X(f[0] + a.v[0]).toFixed(1)}" y2="${Y(f[1] + a.v[1]).toFixed(1)}" style="stroke:${a.c};stroke-width:${a.w || 2.4}${a.dash ? `;stroke-dasharray:${a.dash}` : ''}" marker-end="url(#${id})"/>`;
    if (a.t) s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" style="font-size:12px;fill:${a.c}">${a.t}</text>`;
  });
  return s + '</g></svg>';
}
/* vier schuifregelaars voor een 2×2-matrix */
function matSliders(c, a, cb, o = {}) {
  ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'].forEach((l, i) => ui.slider(c, { label: l, min: o.min ?? -2, max: o.max ?? 2, step: o.step ?? 0.25, value: a[i], fmt: v => nl(v, 2) }, v => { a[i] = v; cb(); }));
}
const pn = (v, d = 2) => (v < 0 ? `(${nl(v, d)})` : nl(v, d));
const vstr = (v, d = 2) => `(${v.map(x => nl(x, d)).join(', ')})`;
