/* =====================================================================
   Bijlage B · gemeenschappelijke hulpmiddelen (conditie en stabiliteit)
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof;
const lessons = [];
/* kleine SVG-bouwstenen: tekst met een randje, lijn, stip en het kader zelf */
const T = (x, y, t, kl, an = 'middle', fs = 14) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:${fs}px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
const lijn = (x1, y1, x2, y2, kl, w = 1.4, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${kl};stroke-width:${w}${dash ? ';stroke-dasharray:' + dash : ''}"/>`;
const stip = (x, y, kl, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${kl}"/>`;
const fig = (h, label, inh, mb = 560) => `<figure class="fig-plot"><svg viewBox="0 0 540 ${h}" style="width:100%;max-width:${mb}px;display:block;margin:0 auto" role="img" aria-label="${label}">${inh}</svg></figure>`;
