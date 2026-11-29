/* =====================================================================
   Bijlage B · gemeenschappelijke hulpmiddelen (conditie en stabiliteit)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
const nl = (v, d = 3) => Number(v).toFixed(d);
const ex = (v, d = 1) => fmt(v, d, 'exp');
const { rng, gauss } = NUM;
/* 2×2: A = Rot(φ) diag(1, 1/κ) */
const condMat = (kap, phi) => { const c = Math.cos(phi), s = Math.sin(phi); return [[c, -s / kap], [s, c / kap]]; };
const mv2 = (A, x) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
const inv2 = A => { const d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; return [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]; };
/* SVG-paneel met een gecentreerd assenkruis */
function panel(o) {
  const S = 220, R = o.R, cx = o.c || [0, 0], X = x => S / 2 + (x - cx[0]) / R * (S / 2 - 8), Y = y => S / 2 - (y - cx[1]) / R * (S / 2 - 8);
  let s = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:260px;display:block;margin:0 auto" role="img" aria-label="${o.label}"><defs><clipPath id="${o.id}c"><rect width="${S}" height="${S}"/></clipPath><marker id="${o.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs><g clip-path="url(#${o.id}c)">`;
  s += `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`;
  (o.polys || []).forEach(p => { s += `<polygon points="${p.pts.map(q => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ')}" style="fill:${p.c};fill-opacity:0.15;stroke:${p.c};stroke-width:1.5"/>`; });
  (o.arrows || []).forEach(a => { s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a.v[0]).toFixed(1)}" y2="${Y(a.v[1]).toFixed(1)}" style="stroke:${a.c};stroke-width:2.2" marker-end="url(#${o.id})"/>`; });
  (o.dots || []).forEach(d => { s += `<circle cx="${X(d[0]).toFixed(1)}" cy="${Y(d[1]).toFixed(1)}" r="3" style="fill:${d[2]}"/>`; });
  return s + '</g></svg>';
}
