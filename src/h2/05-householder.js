/* =====================================================================
   Hoofdstuk 2 · stap 5: QR met Householder-transformaties (§2.3.4)
   ===================================================================== */
/* Een spiegel in ℝ³ die de eerste kolom op de x₁-as brengt. cols = de kolommen (één kolom x, of de kolommen van een matrix A).
   Vaste figuur die je kan draaien door te slepen; rechts staan de kolommen of matrices met de nullen in het groen. */
const spiegelAsFig = (fig, o) => {
  const cols = o.cols, k = cols.length, colors = o.colors, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const c0 = cols[0], n0 = Math.hypot(...c0), v = o.v || [c0[0] + (c0[0] >= 0 ? 1 : -1) * n0, c0[1], c0[2]], vv = dot(v, v), R = o.rows || 3;
  const rd = (z) => Math.round(z * 1e6) / 1e6;
  const imgs = cols.map((c) => c.map((z, i) => rd(z - (2 * dot(v, c) / vv) * v[i])));
  const txt = (z) => String(z).replace("-", "−").replace(".", ",");
  // matrix (of kolom) met kolomkleuren; in de beeldmatrix staan de nullen onder de eerste plaats van kolom 1 in het groen
  const mat = (M, nul, cs = colors) => `<span style="display:inline-grid;grid-template-columns:repeat(${M.length},auto);gap:2px 4px;padding:3px 8px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums;text-align:right">${Array.from({ length: R }, (_, r) => r).map((r) => M.map((c, j) => { const z = nul && j === 0 && r > 0; return `<span style="min-width:2.6ch;padding:1px 5px;border-radius:4px;color:${z ? "var(--ok)" : cs[j]};${z ? "font-weight:700;background:color-mix(in srgb, var(--ok) 16%, transparent)" : ""}">${txt(c[r])}</span>`; }).join("")).join("")}</span>`;
  const row = (lbl, m, c, extra) => `<div style="display:flex;align-items:center;gap:8px;margin:8px 0;font-size:16px"><span style="min-width:2.4em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span>${m}${extra ? `<span style="color:var(--muted);font-size:13px">${extra}</span>` : ""}</div>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 320px;max-width:460px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="${o.aria}"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div>${row(o.name, mat(cols, false), "var(--accent)", o.note || "")}${row("F" + o.name, mat(imgs, true), "var(--ok)", "")}${o.F ? row("F", mat(o.F, false, ["var(--ink)", "var(--ink)"]), "var(--ink)", "") : ""}</div></div>`;
  const svg = fig.querySelector("svg");
  const S = o.S || 38, EXT = o.ext || 3.6, OX = 200, OY = 170;
  let yaw = o.yaw ?? 0.6, pit = o.pit ?? 0.45, drag = null;
  // draaien: eerst om de verticale x₃-as (yaw), dan kantelen (pit)
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((c) => c / l); };
  const arrow = (p, colr, w, dash) => {
    const [px, py] = P(p), [ox, oy] = P([0, 0, 0]), g = Math.atan2(py - oy, px - ox), L = 12, h = 5.5, len = Math.hypot(px - ox, py - oy);
    if (len < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" style="stroke:${colr};stroke-width:${w};stroke-linecap:round;${dash ? "stroke-dasharray:7 5" : ""}"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${colr}"/>`;
  };
  const lbl = (p, t, colr) => { const q = P(p); return `<text x="${q[0] + 11}" y="${q[1] - 8}" style="fill:${colr};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const draw = () => {
    let g = "";
    // de spiegel: glas loodrecht op v
    const u = nrm(v), h = [0, 0, 1], b1 = nrm(h.map((c, i) => c - dot(h, u) * u[i])), b2 = cross(u, b1), L = o.glass || 2.7;
    const corner = (a, b) => b1.map((c, i) => L * (a * c + b * b2[i]));
    g += `<polygon points="${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pt(corner(a, b))).join(" ")}" style="fill:var(--accent);fill-opacity:.2;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    const T = P(corner(-1, 1));
    g += `<text x="${T[0]}" y="${T[1] - 8}" style="fill:var(--accent);font-size:13px;font-weight:600">spiegel</text>`;
    // de assen
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].slice(0, o.dim2 ? 2 : 3).forEach(([nm, e], i) => {
      const a = P(e.map((c) => -EXT * c)), b = P(e.map((c) => EXT * c)), tip = P(e.map((c) => (EXT + 0.4) * c)), cc = i === 0 ? "var(--ok)" : "var(--muted)";
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${cc};stroke-width:${i === 0 ? 2.2 : 1.6}"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:${cc};font-size:15px;font-weight:600;font-style:italic">${nm}</text>`;
      for (let t = 1; t <= Math.floor(EXT); t++) { const q = P(e.map((c) => t * c)); g += `<circle cx="${q[0]}" cy="${q[1]}" r="1.8" style="fill:${cc}"/>`; }
    });
    // elke kolom en haar spiegelbeeld, met de streep ertussen (loodrecht door de spiegel)
    cols.forEach((c, j) => {
      const m = imgs[j], X = P(c), I = P(m), M = P(c.map((z, i) => (z + m[i]) / 2));
      if (Math.hypot(...c.map((z, i) => z - m[i])) > 1e-6) g += `<line x1="${X[0]}" y1="${X[1]}" x2="${I[0]}" y2="${I[1]}" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/><circle cx="${M[0]}" cy="${M[1]}" r="3" style="fill:var(--ink)"/>`;
    });
    cols.forEach((c, j) => {
      const m = imgs[j], same = Math.hypot(...c.map((z, i) => z - m[i])) < 1e-6, X = P(c), I = P(m);
      g += arrow(c, colors[j], 3);
      if (!same) g += arrow(m, colors[j], 3, true);
      g += `<circle cx="${X[0]}" cy="${X[1]}" r="6" style="fill:var(--surface);stroke:${colors[j]};stroke-width:2.5"/>` + lbl(c, o.labels[j], colors[j]);
      if (!same) g += `<circle cx="${I[0]}" cy="${I[1]}" r="6" style="fill:${colors[j]}"/>` + lbl(m, "F" + o.labels[j], colors[j]);
    });
    (o.extras || []).forEach((e) => {
      if (e.line) { const a = P(e.p.map((z) => -z)), b = P(e.p); g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${e.col};stroke-width:2;stroke-dasharray:6 4"/>`; }
      else g += arrow(e.p, e.col, 3);
      const q = P(e.p); g += `<text x="${q[0] + 10}" y="${q[1] + 16}" style="fill:${e.col};font-size:13px;font-weight:600">${e.label}</text>`;
    });
    const O = P([0, 0, 0]);
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="4" style="fill:var(--ink)"/>`;
    svg.innerHTML = g;
  };
  svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag[0]) * 0.012;
    pit = Math.max(-1.3, Math.min(1.3, pit + (e.clientY - drag[1]) * 0.01));
    drag = [e.clientX, e.clientY];
    draw();
  });
  const end = () => { drag = null; svg.style.cursor = "grab"; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

/* De twee keuzes voor v in (2.38): Rx = −‖x‖e₁ met v = x + ‖x‖e₁, en Rx = +‖x‖e₁ met v = x − ‖x‖e₁.
   Elke v loopt van het beeld naar x, en de spiegel staat loodrecht op v, door het midden van x en het beeld. Vaste figuur, te draaien door te slepen. */
const spiegelKeuzeFig = (fig, o = {}) => {
  const x = o.x || [2, 1, 2], R = o.rows || 3;
  const K = o.K || [
    { img: [-3, 0, 0], v: [5, 1, 2], col: "var(--accent)", beeld: "Rx = −‖x‖₂e₁", vf: "v = x + ‖x‖₂e₁", lab: "v" },
    { img: [3, 0, 0], v: [-1, 1, 2], col: "var(--warm)", beeld: "Rx = +‖x‖₂e₁", vf: "v = x − ‖x‖₂e₁", lab: "v" },
  ];
  const txt = (z) => String(z).replace("-", "−");
  const colv = (c, colr) => `<span style="display:inline-grid;grid-template-columns:auto;gap:2px;padding:3px 8px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums;text-align:right">${c.map((z) => `<span style="min-width:2.6ch;padding:1px 4px;color:${colr}">${txt(z)}</span>`).join("")}</span>`;
  const eq = (l, c, colr, note) => `<div style="margin:3px 0;font-size:15px;font-variant-numeric:tabular-nums;color:${colr};white-space:nowrap"><b>${l}</b> = [${c.slice(0, R).map(txt).join(" ")}]ᵀ${note ? `, ${note}` : ""}</div>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 360px;max-width:480px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="${o.aria || "De twee keuzes voor v: de spiegel brengt x op +‖x‖e1 of op −‖x‖e1, en staat loodrecht op v = x min dat beeld. Sleep om te draaien."}"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div>${eq("x", x, "var(--ink)")}${K.map((k) => `<div style="margin-top:12px">${eq(k.beeld, k.img, k.col)}${eq(k.vf, k.v, k.col, k.note)}</div>`).join("")}</div></div>`;
  const svg = fig.querySelector("svg");
  const S = o.S || 38, EXT = o.ext || 3.6, OX = 200, OY = 170;
  let yaw = o.yaw ?? 0.6, pit = o.pit ?? 0.45, drag = null;
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((c) => c / l); };
  const arrow = (a, b, colr, w) => {
    const [ox, oy] = P(a), [px, py] = P(b), g = Math.atan2(py - oy, px - ox), L = 12, h = 5.5, len = Math.hypot(px - ox, py - oy);
    if (len < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" style="stroke:${colr};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${colr}"/>`;
  };
  const text = (p, t, colr, dx = 11, dy = -8) => { const q = P(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" style="fill:${colr};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const draw = () => {
    let g = "";
    // de twee spiegels (glas loodrecht op v)
    K.forEach((k) => {
      const u = nrm(k.v), h = [0, 0, 1], b1 = nrm(h.map((c, i) => c - dot(h, u) * u[i])), b2 = cross(u, b1), L = o.glass || 2.5;
      const corner = (a, b) => b1.map((c, i) => L * (a * c + b * b2[i]));
      g += `<polygon points="${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pt(corner(a, b))).join(" ")}" style="fill:${k.col};fill-opacity:.14;stroke:${k.col};stroke-width:1.8;stroke-linejoin:round"/>`;
    });
    // de assen
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].slice(0, o.dim2 ? 2 : 3).forEach(([nm, e], i) => {
      const a = P(e.map((c) => -EXT * c)), b = P(e.map((c) => EXT * c)), tip = P(e.map((c) => (EXT + 0.4) * c)), cc = i === 0 ? "var(--ok)" : "var(--muted)";
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${cc};stroke-width:${i === 0 ? 2.2 : 1.6}"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:${cc};font-size:15px;font-weight:600;font-style:italic">${nm}</text>`;
      for (let t = 1; t <= Math.floor(EXT); t++) { const q = P(e.map((c) => t * c)); g += `<circle cx="${q[0]}" cy="${q[1]}" r="1.8" style="fill:${cc}"/>`; }
    });
    // x en voor elke keuze: de pijl v van het beeld naar x, het midden en het beeld
    const O = P([0, 0, 0]);
    K.forEach((k) => {
      const M = P(x.map((c, i) => (c + k.img[i]) / 2)), I = P(k.img);
      g += arrow(k.img, x, k.col, 3);
      g += `<circle cx="${M[0]}" cy="${M[1]}" r="3.5" style="fill:var(--ink)"/>`;
      g += `<circle cx="${I[0]}" cy="${I[1]}" r="6" style="fill:${k.col}"/>` + text(k.img, k.rx || "Rx", k.col, 11, k.img[0] > 0 ? 20 : -9);
      g += text(x.map((c, i) => k.img[i] + 0.72 * (c - k.img[i])), k.lab, k.col, 8, 16);
    });
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="4" style="fill:var(--ink)"/>` + arrow([0, 0, 0], x, "var(--ink)", 2.5);
    const X = P(x);
    g += `<circle cx="${X[0]}" cy="${X[1]}" r="6" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/>` + text(x, "x", "var(--ink)", 11, -8);
    svg.innerHTML = g;
  };
  svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag[0]) * 0.012;
    pit = Math.max(-1.3, Math.min(1.3, pit + (e.clientY - drag[1]) * 0.01));
    drag = [e.clientX, e.clientY];
    draw();
  });
  const end = () => { drag = null; svg.style.cursor = "grab"; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

/* Speler naast Algoritme 4: Householder-QR van de matrix van Voorbeeld 2.7/2.9 regel per regel. Links licht de huidige regel op, rechts R, v en Q. */
const householderRun = (root, alg) => {
  const fig = add(root, '<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 18px;align-items:flex-start"></div></figure>');
  const row = fig.children[0];
  alg.classList.add("geel");
  alg.style.cssText = "flex:1 1 340px;max-width:600px;margin:0";
  row.appendChild(alg);
  const box = add(row, '<div style="flex:1 1 340px;min-width:0"></div>');
  const m = 4, n = 3;
  const sub = (p) => String(p).split("").map((d) => "₀₁₂₃₄₅₆₇₈₉"[d]).join("");
  const f = (v) => (Math.abs(v) < 5e-5 ? "0" : Number.isInteger(v) ? String(v) : v.toFixed(4)).replace("-", "−");
  const cp = (M) => M.map((r) => r.slice());
  const dot = (a, b) => a.reduce((s, z, i) => s + z * b[i], 0);
  let R = cp(A233);
  const Q = Array.from({ length: m }, () => Array(m).fill(null));
  const Vs = [];
  const S = [];
  const push = (o) => S.push({ R: cp(R), Q: cp(Q), ...o });
  push({ ln: 1, t: "R = A" });
  for (let j = 0; j < n; j++) {
    const J = j + 1;
    const x = R.slice(j).map((r) => r[j]), nx = Math.hypot(...x), sg = x[0] >= 0 ? 1 : -1;
    push({ ln: 2, j, t: `j = ${J}, kolom ${J}` });
    push({ ln: 3, j, hx: true, t: `x = [${x.map(f).join(", ")}]ᵀ, het stuk van kolom ${J} vanaf rij ${J}` });
    const v = x.slice(); v[0] += sg * nx;
    const full = Array(j).fill(0).concat(v);
    push({ ln: 4, j, hx: true, v: full, t: `v${sub(J)} = x ${sg > 0 ? "+" : "−"} ‖x‖₂ e₁ met ‖x‖₂ = ${f(nx)}` });
    const nv = Math.hypot(...v), vn = full.map((z) => z / nv);
    Vs.push(vn);
    push({ ln: 5, j, hx: true, v: vn, t: `v${sub(J)} gedeeld door ‖v${sub(J)}‖₂ = ${f(nv)}, dus lengte 1` });
    R[j][j] = -sg * nx; for (let r = j + 1; r < m; r++) R[r][j] = 0;
    push({ ln: 6, j, v: vn, newcol: j, t: `r${sub(J)}${sub(J)} = ${f(-sg * nx)}, de nullen onder de diagonaal in kolom ${J}` });
    for (let k = j + 1; k < n; k++) {
      const col = R.map((r) => r[k]), d = dot(vn, col);
      for (let r = j; r < m; r++) R[r][k] -= 2 * d * vn[r];
      push({ ln: 8, j, k, v: vn, t: `kolom ${k + 1} van R vanaf rij ${J}: aftrekken van 2·(v${sub(J)}*·kolom)·v${sub(J)} = 2·${f(d)}·v${sub(J)}` });
    }
  }
  for (let i = 0; i < m; i++) {
    const I = i + 1;
    let w = Array(m).fill(0); w[i] = 1;
    Q[0].forEach((_, c) => 0);
    const setcol = () => { for (let r = 0; r < m; r++) Q[r][i] = w[r]; };
    setcol();
    push({ ln: 11, i, qi: i, t: `i = ${I}, kolom ${I} van Q` });
    push({ ln: 12, i, qi: i, t: `w = e${sub(I)}` });
    for (let k = n - 1; k >= 0; k--) {
      const d = dot(Vs[k], w);
      w = w.map((z, r) => z - 2 * d * Vs[k][r]); setcol();
      push({ ln: 14, i, qi: i, v: Vs[k], t: `w = w − 2·(v${sub(k + 1)}*w)·v${sub(k + 1)}, met v${sub(k + 1)}*w = ${f(d)}` });
    }
    push({ ln: 16, i, qi: i, done: true, t: `w is kolom ${I} van Q` });
  }
  push({ ln: 17, fin: true, t: "klaar, R is bovendriehoeks en A = QR" });
  const tint = (col, p) => `background:color-mix(in srgb, ${col} ${p}%, transparent)`;
  const mat = (M, cell, nul) => `<div class="hr-m" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, p) => r.map((z, q) => `<span style="${cell(p, q)}"><span class="hr-g"><i aria-hidden="true">−0.0000</i><span>${z === null ? "" : f(z)}</span></span></span>`).join("")).join("")}</div>`;
  box.innerHTML = `<style>.hr-g{display:inline-grid;justify-items:end}.hr-g>*{grid-area:1/1}.hr-g>i{visibility:hidden;font-style:normal;font-weight:700}.hr-m{display:inline-grid;gap:2px;padding:3px 5px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums}.hr-m>span{padding:2px 5px;text-align:right;border-radius:4px;font-size:14px}.hr-l{font-size:15px;font-style:italic;font-weight:600;margin-right:6px}.hr-r{display:flex;align-items:center;margin:4px 0}</style>
<div class="hr-t" style="display:grid;font-size:14px;margin:0 0 8px;padding:6px 10px;border-radius:6px;background:color-mix(in srgb, #f5c400 18%, transparent);min-height:3.4em;align-items:center"></div>
<div style="display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center"><div class="hr-r"><span class="hr-l">R =</span><span class="hr-mr"></span></div>
<div class="hr-r"><span class="hr-l">v =</span><span class="hr-mv"></span></div></div>
<div class="hr-r"><span class="hr-l">Q =</span><span class="hr-mq"></span></div>`;
  const elR = box.querySelector(".hr-mr"), elV = box.querySelector(".hr-mv"), elQ = box.querySelector(".hr-mq"), elT = box.querySelector(".hr-t");
  elT.innerHTML = S.map((x) => `<span style="grid-area:1/1">${x.t}</span>`).join("");
  const draw = (idx) => {
    const s = S[idx];
    elR.innerHTML = mat(s.R, (p, q) => {
      let st = "";
      if (s.j !== undefined && s.ln !== 2 && !s.fin) {
        const inX = (s.hx || s.newcol !== undefined) && q === s.j && p >= s.j;
        const inK = s.k !== undefined && q === s.k && p >= s.j;
        if (inX) st += tint("var(--accent)", 18) + ";font-weight:700";
        if (inK) st += tint("var(--accent)", 18) + ";font-weight:700";
        if (s.newcol !== undefined && q === s.j && p > s.j) st += ";color:var(--ok);box-shadow:inset 0 0 0 2px var(--ok)";
      }
      if (s.ln === 2 && q === s.j) st += tint("var(--accent)", 10);
      if (p > q && s.ln >= 6 && s.ln < 11 && (q < (s.j ?? 0) || (q === s.j && s.ln >= 6))) st += ";color:var(--ok)";
      if (s.ln >= 11) st += (p > q ? ";color:var(--ok)" : "");
      return st;
    });
    const v = s.v || Array(m).fill(0);
    elV.innerHTML = mat(v.map((z) => [z]), (p) => (s.v ? (s.ln === 14 || p >= s.j ? tint("var(--warm)", 22) + ";font-weight:600" : "color:var(--muted)") : "visibility:hidden"));
    elQ.innerHTML = mat(s.Q, (p, q) => (s.qi === q ? tint("var(--warm)", 18) + ";font-weight:700" + (s.done ? ";box-shadow:inset 0 0 0 2px var(--ok)" : "") : ""));
    [...elT.children].forEach((e, q) => { e.style.visibility = q === idx ? "visible" : "hidden"; e.setAttribute("aria-hidden", q !== idx); });
    alg.highlight(s.ln === 2 ? [2] : s.ln === 8 ? [7, 8] : s.ln === 14 ? [13, 14] : s.ln);
  };
  ui.stepper(fig, S.length, draw, { fmt: (k) => k + 1, speed: 2200 });
};

lessons.push({
  id: 'h2-householder', title: 'QR met Householder-transformaties',
  lead: 'Kan het met minder stappen dan Givens? Ja. Een spiegeling maakt in één keer alle elementen onder de diagonaal van een kolom nul. Dat is goedkoper, en even stabiel. Daarom is Householder de standaard voor volle matrices.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Naast draaien kan je ook spiegelen. Een spiegel bewaart lengtes, net als een rotatie. Kies de spiegel zo dat een hele kolom terechtkomt op de eerste coördinaatas. Dan zijn alle elementen onder het eerste in één keer nul. Givens heeft daar een rotatie per element voor nodig.</p></div>`);
    spiegelAsFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      cols: [[2, 1, 2]], colors: ["var(--accent)"], labels: ["x"], name: "x",
      aria: "Een spiegel in de ruimte brengt de kolom x op de x1-as, zodat x2 en x3 nul worden. Sleep om te draaien.",
    });
    add(root, tex`<div class="prose"><p>Dezelfde spiegel werkt op elke kolom van een matrix \(A\). <br> \(A=\begin{bmatrix}2&1&0\\1&2&-2\\2&4&1\end{bmatrix}\) <br> De spiegel is die van \(a_1\), dus \(Fa_1\) komt op de eerste coördinaatas en de elementen onder het eerste worden nul. De andere kolommen worden mee gespiegeld. Kolom \(a_3\) ligt in de spiegel en blijft staan.</p></div>`);
    spiegelAsFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      cols: [[2, 1, 2], [1, 2, 4], [0, -2, 1]], colors: ["var(--accent)", "var(--warm)", "var(--hot)"], labels: ["a₁", "a₂", "a₃"], name: "A", S: 30, ext: 4.4, glass: 3.2,
      aria: "Dezelfde spiegel werkt op de drie kolommen van A. De eerste kolom komt op de x1-as, de derde ligt in de spiegel en blijft staan. Sleep om te draaien.",
    });
    add(root, tex`<div class="prose">
<p>De spiegel ligt halverwege tussen de kolom en haar beeld op de as. Er zijn twee mogelijke beelden, op de positieve of de negatieve as. Je kiest het beeld dat het verst van de kolom ligt. Zo vermijd je een gevaarlijke aftrekking.</p>

<h2>Spiegelen in plaats van draaien</h2>
<p>Men kan bewijzen dat in \(\mathbb{R}^n\) elke orthogonale transformatie een opeenvolging is van rotaties en spiegelingen. Ook met een spiegeling kan je een nul maken.</p>
<p><b>Voorbeeld 2.8.</b> Ook de orthogonale matrix</p>
$$F=\begin{bmatrix}0&1\\1&0\end{bmatrix}$$
<p>beeldt \(x=[0\ 1]^T\) af op \([1\ 0]^T\). Die matrix heeft eigenwaarde \(1\) met eigenvector \(v_1=[1\ 1]^T\), en eigenwaarde \(-1\) met eigenvector \(v_2=[1\ -1]^T\). De vector \(v_1\) is de as waarover je spiegelt. Vectoren langs die as blijven staan. De vector \(v_2\) bepaalt de richting van de spiegeling. Vectoren langs \(v_2\) keren om.</p></div>`);
    spiegelAsFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      cols: [[0, 1, 0]], colors: ["var(--accent)"], labels: ["x"], name: "x", v: [-1, 1, 0], rows: 2, dim2: true, S: 54, ext: 2.4, glass: 1.7, yaw: 0.45, pit: 0.7,
      F: [[0, 1], [1, 0]],
      extras: [{ p: [1.8, 1.8, 0], line: true, col: "var(--ok)", label: "v₁" }, { p: [1.3, -1.3, 0], col: "var(--warm)", label: "v₂" }],
      aria: "De spiegeling F in het x1x2-vlak: x = [0 1] wordt Fx = [1 0]. De spiegel bevat v1 en staat loodrecht op v2. Sleep om te draaien.",
    });
    add(root, tex`<div class="prose"><h2>De reflector</h2>
<p>Veralgemeen dit naar \(\mathbb{C}^m\). Neem een vector \(v\in\mathbb{C}^m\), met \(v\ne0\), en de projector op het orthogonaal complement van \(\langle v\rangle\). In \(\mathbb{R}^3\) is dat complement het vlak loodrecht op \(v\). Volgens (2.14) is die projector</p>
$$P_{\langle v\rangle^\perp}=I-\frac{vv^*}{v^*v}.$$
<p>De <b>reflector</b> \(R_{\langle v\rangle^\perp}\) spiegelt in dat vlak, zoals een spiegel met normaal \(v\). Vanaf \(x\) ga je naar de projectie \(P_{\langle v\rangle^\perp}x\) op het vlak, en dan nog eens even ver verder. Dat is \(R_{\langle v\rangle^\perp}x=x+2(P_{\langle v\rangle^\perp}x-x)=2P_{\langle v\rangle^\perp}x-x=2(I-\frac{vv^*}{v^*v})x-x\), dus</p>
$$R_{\langle v\rangle^\perp}=I-2\frac{vv^*}{v^*v}. \tag{2.36}$$
<figure style="max-width:400px;margin:8px 0"><svg viewBox="0 0 380 320" width="100%" role="img" aria-label="Een spiegel als vlak loodrecht op v: x ligt voor de spiegel, het spiegelbeeld Rx even ver erachter, en de projectie Px ligt midden tussen beide op de spiegel">
<defs><linearGradient id="spg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.34"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.12"/></linearGradient></defs>
<!-- achter de spiegel: het spiegelbeeld Rx (gezien door het glas) -->
<line x1="190" y1="170" x2="190" y2="268" style="stroke:var(--warm);stroke-width:3;stroke-dasharray:6 5"/>
<circle cx="190" cy="268" r="6" style="fill:var(--surface);stroke:var(--warm);stroke-width:2.5"/>
<text x="204" y="273" style="fill:var(--warm);font-size:16px;font-weight:600;font-style:italic">Rx</text>
<!-- de spiegel: dikte, glas, glans en rand -->
<polygon points="40,200 240,200 340,140 140,140" style="fill:var(--ink);opacity:.25" transform="translate(0,9)"/>
<polygon points="40,200 240,200 340,140 140,140" style="fill:url(#spg);stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round"/>
<polygon points="78,189 116,189 216,129 178,129" transform="translate(0,14)" style="fill:#fff;opacity:.16"/>
<polygon points="128,189 142,189 242,129 228,129" transform="translate(0,14)" style="fill:#fff;opacity:.12"/>
<text x="232" y="219" style="fill:var(--accent);font-size:13px;font-weight:600">spiegel = vlak ⟨v⟩⊥</text>
<!-- v staat loodrecht op de spiegel -->
<line x1="285" y1="168" x2="285" y2="96" style="stroke:var(--ok);stroke-width:3;stroke-linecap:round"/><polygon points="285,86 279.5,99 290.5,99" style="fill:var(--ok)"/>
<path d="M277,170 l0,-8 l8,0" style="fill:none;stroke:var(--ok);stroke-width:1.5"/>
<text x="296" y="100" style="fill:var(--ok);font-size:16px;font-weight:600;font-style:italic">v</text>
<!-- voor de spiegel: x en de projectie -->
<line x1="190" y1="62" x2="190" y2="170" style="stroke:var(--accent);stroke-width:3"/>
<circle cx="190" cy="62" r="6" style="fill:var(--accent)"/><circle cx="190" cy="170" r="5" style="fill:var(--ink)"/>
<text x="204" y="66" style="fill:var(--accent);font-size:16px;font-weight:600;font-style:italic">x</text>
<text x="202" y="156" style="fill:var(--ink);font-size:14px;font-style:italic">Px</text>
<!-- even ver aan beide kanten -->
<g style="stroke:var(--muted);stroke-width:1.3;fill:none"><path d="M160,66 v100 M155,66 h10 M155,166 h10"/><path d="M160,174 v94 M155,174 h10 M155,268 h10" style="stroke-dasharray:4 3"/></g>
<text x="146" y="122" text-anchor="end" style="fill:var(--muted);font-size:14px;font-style:italic">d</text>
<text x="146" y="226" text-anchor="end" style="fill:var(--muted);font-size:14px;font-style:italic">d</text>
</svg></figure>
<p>Het vlak werkt als een spiegel. Het spiegelbeeld \(Rx\) ligt even ver achter het vlak als \(x\) ervoor ligt, en \(Px\) ligt precies in het midden. Je gaat gemakkelijk na dat \(R_{\langle v\rangle^\perp}\) Hermitisch is, want \((vv^*)^*=vv^*\). Haar kwadraat is</p>
$$\Bigl(I-2\frac{vv^*}{v^*v}\Bigr)^2=I-4\frac{vv^*}{v^*v}+4\frac{v(v^*v)v^*}{(v^*v)^2}=I.$$
<p>Twee keer spiegelen brengt je dus terug. Dan is \(R^*R=R^2=I\), en dus is \(R\) unitair.</p>
</div>`);
    add(root, tex`<div class="prose"><h2>Een reflector die nullen maakt</h2>
<p>Bouw nu een reflector die nullen maakt in een vector, en later in een matrix. Anders dan bij Givens-rotaties kan je meerdere nullen tegelijk maken. Zoek voor een gegeven \(x\in\mathbb{C}^m\) een reflector die de laatste \(m-1\) componenten van \(x\) nul maakt.</p>
$$R_{\langle v\rangle^\perp}x=\pm\|x\|_2\,e_1 \tag{2.37}$$
<p>Hier is \(e_1=[1\ 0\ \cdots\ 0]^T\) de eerste eenheidsvector. Het beeld heeft lengte \(\|x\|_2\), want een spiegeling bewaart lengtes. De richting \(v\) van de spiegeling is die van \(x-R_{\langle v\rangle^\perp}x\). Dat geeft</p>
$$v=x\mp\|x\|_2\,e_1. \tag{2.38}$$
<p>Je kan nagaan dat (2.37) geldt voor beide keuzes van \(v\).</p></div>`);
    spiegelKeuzeFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'));
    add(root, tex`<div class="prose"><p>Leg tot slot het teken in (2.38) vast. Om numerieke redenen kies je het teken zo dat \(\|v\|_2\) zo groot mogelijk is. Zo vermijd je een gevaarlijke aftrekking. Definieer de tekenfunctie met \(\operatorname{sign}(x)=1\) voor \(x\ge0\) en \(\operatorname{sign}(x)=-1\) voor \(x\lt0\). Dan krijg je de unitaire transformatie</p>
$$F_m:=I_m-2\frac{vv^*}{v^*v}\qquad\text{met}\qquad v=x+\operatorname{sign}(x_1)\|x\|_2\,e_1. \tag{2.39}$$
<p>Die heet een <b>Householder-transformatie</b>. Merk op dat \(F_m=F_m^*\), zodat \(F_m^{-1}=F_m\). Dat klopt met de meetkunde. Spiegel je twee keer, dan ben je terug.</p></div>`);
    spiegelKeuzeFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      x: [3, 4, 0], rows: 2, dim2: true, S: 30, ext: 5.4, glass: 3.6,
      K: [
        { img: [-5, 0, 0], v: [8, 4, 0], col: "var(--accent)", beeld: "Fx = −‖x‖₂e₁", vf: "v = x + ‖x‖₂e₁", lab: "v", rx: "Fx" },
        { img: [5, 0, 0], v: [-2, 4, 0], col: "var(--warm)", beeld: "Fx = +‖x‖₂e₁", vf: "v = x − ‖x‖₂e₁", lab: "v", rx: "Fx" },
      ],
      aria: "x = [3 4] wordt gespiegeld naar [−5 0] met v = [8 4] en naar [5 0] met v = [−2 4]. De eerste v is veel langer. Sleep om te draaien.",
    });


    add(root, tex`<div class="prose"><h2>Van spiegeling naar QR</h2>
<p>Gebruik nu de reflectoren in een algoritme voor de QR-factorisatie. Vertrek van \(A\) en maak kolom per kolom nullen onder de diagonaal. Je past daarvoor links de transformaties \(Q_{1,m}^*,\ldots,Q_{n,m}^*\) toe, met \(Q_{1,m}^*=F_m\) en</p>
$$Q_{2,m}^*=\begin{bmatrix}1&0^T\\0&F_{m-1}\end{bmatrix},\qquad Q_{3,m}^*=\begin{bmatrix}I_2&0\\0&F_{m-2}\end{bmatrix},$$
<p>enzovoort tot</p>
$$Q_{n,m}^*=\begin{bmatrix}I_{n-1}&0\\0&F_{m-n+1}\end{bmatrix}.$$</div>`);
    {
      // speler: Q*ⱼ · (vorige stand) = (nieuwe stand), voor een 4×3-matrix. De gekleurde rijen worden gecombineerd, de rijen erboven blijven ongemoeid.
      const sub = (d) => String(d).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c]).join("");
      const tint = (col, p) => `background:color-mix(in srgb, ${col} ${p}%, transparent)`;
      const fig = add(root, '<figure class="fig-plot"></figure>');
      const out = add(fig, "<div></div>");
      const grid = (nc, cells, ghost) => `<div style="display:inline-grid;grid-template-columns:repeat(${nc},auto);gap:2px;padding:3px 6px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums;font-size:15px;${ghost ? "visibility:hidden" : ""}">${cells}</div>`;
      const cell = (t, st) => `<span style="width:2.6em;box-sizing:border-box;padding:2px 6px;text-align:right;border-radius:4px;${st}">${t}</span>`;
      // stand van de 4×3-matrix na i transformaties; band = eerste rij (0-gebaseerd) van de rijen die gecombineerd worden
      const pat = (i, band, nieuw) => {
        let c = "";
        for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) {
          const zero = k < i && r > k, nz = nieuw && k === i - 1 && r > k;
          let st = r >= band ? tint("var(--accent)", 16) : "color:var(--muted)";
          if (zero && !nz) st += ";color:var(--muted)";
          if (nz) st += ";color:var(--ok);font-weight:700;box-shadow:inset 0 0 0 2px var(--ok)";
          c += cell(zero ? "0" : "×", st);
        }
        return grid(3, c, false);
      };
      const qblok = (j) => {
        let c = "";
        for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
          const inI = r < j - 1 && k < j - 1, inF = r >= j - 1 && k >= j - 1;
          c += cell(inI ? (r === k ? "1" : "0") : inF ? "F" : "0", inF ? tint("var(--accent)", 16) + ";font-style:italic;font-weight:600" : "color:var(--muted)");
        }
        return grid(4, c, false);
      };
      ui.stepper(fig, 4, (i) => {
        const j = Math.max(i, 1), g = i === 0;
        const lab = (t, ghost) => `<div style="text-align:center;font-size:13px;color:var(--muted);margin-top:3px;width:0;min-width:100%;min-height:2.6em;overflow-wrap:anywhere;${ghost ? "visibility:hidden" : ""}">${t}</div>`;
        const op = (t) => `<span style="font-size:18px;${g ? "visibility:hidden" : ""}">${t}</span>`;
        const prevName = j === 1 ? "A" : j === 2 ? "Q₁,₄*A" : "Q₂,₄*Q₁,₄*A";
        const newName = i === 0 ? "A" : i === 1 ? "Q₁,₄*A" : i === 2 ? "Q₂,₄*Q₁,₄*A" : "Q₃,₄*Q₂,₄*Q₁,₄*A = R";
        out.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:10px 14px">
<div><div style="${g ? "visibility:hidden" : ""}">${qblok(j)}</div>${lab(`Q${sub(j)},₄*`, g)}</div>${op("·")}
<div><div style="${g ? "visibility:hidden" : ""}">${pat(j - 1, j - 1, false)}</div>${lab(prevName, g)}</div>${op("=")}
<div>${pat(i, g ? 4 : i - 1, true)}${lab(newName, false)}</div></div>`;
      }, { label: "Stap", fmt: (k) => k });
    }
    add(root, tex`<div class="prose"><p>Samengevat</p>
$$Q_{3,4}^*Q_{2,4}^*Q_{1,4}^*A=R\implies A=(Q_{1,4}Q_{2,4}Q_{3,4})R:=QR.$$

<h2>Voorbeeld 2.9</h2>
<p>Vertrek van dezelfde matrix \(A\) als bij Givens in Voorbeeld 2.7 en maak ze bovendriehoeks met Householder-transformaties. Bij elke stap zie je de matrix vóór de spiegeling, de vector \(v\) en de matrix erna. De gekleurde rijen worden gecombineerd, nieuwe nullen zijn groen.</p></div>`);
    {
      // Voorbeeld 2.9: Householder op dezelfde matrix als Voorbeeld 2.7. Elke stap: matrix vóór, de vector v, matrix ná. Gekleurde rijen worden gecombineerd, nieuwe nullen zijn groen.
      const m = 4, n = 3;
      const tint = (col, pc) => `background:color-mix(in srgb, ${col} ${pc}%, transparent)`;
      const f = (z) => (Math.abs(z) < 5e-5 ? "0" : Number.isInteger(z) ? String(z) : z.toFixed(4)).replace("-", "−");
      const cp = (M) => M.map((r) => r.slice());
      // de stappen berekenen
      const S = [{ R: cp(A233) }];
      {
        let R = cp(A233);
        for (let j = 0; j < n; j++) {
          const x = R.slice(j).map((r) => r[j]), nx = Math.hypot(...x), sg = x[0] >= 0 ? 1 : -1;
          const v = x.slice(); v[0] += sg * nx;
          const vv = v.reduce((a, c) => a + c * c, 0);
          const N = cp(R);
          for (let k = j; k < n; k++) {
            const d = v.reduce((a, c, q) => a + c * R[j + q][k], 0);
            for (let q = 0; q < v.length; q++) N[j + q][k] = R[j + q][k] - (2 * d / vv) * v[q];
          }
          for (let r = j + 1; r < m; r++) N[r][j] = 0;
          S.push({ R: N, v: Array(j).fill(0).concat(v), j });
          R = N;
        }
      }
      const fig = add(root, '<figure class="fig-plot"></figure>');
      const out = add(fig, "<div></div>");
      const grid = (nc, cells) => `<div style="display:inline-grid;grid-template-columns:repeat(${nc},auto);gap:2px;padding:3px 6px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums;font-size:14px">${cells}</div>`;
      const cell = (t, st) => `<span style="width:4.6em;box-sizing:border-box;padding:2px 6px;text-align:right;border-radius:4px;${st}">${t}</span>`;
      // matrix na i stappen; band = eerste rij die gecombineerd wordt (4 = geen band); nieuw = groene nullen van stap i
      const mat = (R, i, band, nieuw) => {
        let c = "";
        for (let r = 0; r < m; r++) for (let k = 0; k < n; k++) {
          const zero = k < i && r > k, nz = nieuw && k === i - 1 && r > k;
          let st = r >= band ? tint("var(--accent)", 16) : "color:var(--muted)";
          if (zero && !nz) st += ";color:var(--muted)";
          if (nz) st += ";color:var(--ok);font-weight:700;box-shadow:inset 0 0 0 2px var(--ok)";
          c += cell(f(R[r][k]), st);
        }
        return grid(n, c);
      };
      const vkol = (v, j) => grid(1, v.map((z, r) => cell(f(z), r >= j ? tint("var(--warm)", 20) + ";font-weight:600" : "color:var(--muted)")).join(""));
      const sub = (d) => String(d).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c]).join("");
      ui.stepper(fig, S.length, (i) => {
        const g = i === 0, j = Math.max(i, 1) - 1, s = S[i];
        const lab = (t, ghost) => `<div style="text-align:center;font-size:13px;color:var(--muted);margin-top:3px;width:0;min-width:100%;min-height:2.6em;overflow-wrap:anywhere;${ghost ? "visibility:hidden" : ""}">${t}</div>`;
        const vis = g ? "visibility:hidden" : "";
        const prev = S[Math.max(i - 1, 0)];
        const prevName = j === 0 ? "A" : j === 1 ? "Q₁,₄*A" : "Q₂,₄*Q₁,₄*A";
        const newName = i === 0 ? "A" : i === 1 ? "Q₁,₄*A" : i === 2 ? "Q₂,₄*Q₁,₄*A" : "Q₃,₄*Q₂,₄*Q₁,₄*A = R";
        out.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:10px 14px">
<div style="${vis}">${mat(prev.R, g ? 0 : j, j, false)}${lab(prevName, g)}</div>
<div style="${vis};text-align:center"><div style="margin-top:0">${vkol(g ? [0, 0, 0, 0] : s.v, j)}</div>${lab(`v${sub(j + 1)}`, g)}</div>
<span style="font-size:20px;align-self:center;${vis}">→</span>
<div>${mat(s.R, i, g ? 4 : i - 1, true)}${lab(newName, false)}</div></div>`;
      }, { label: "Stap", fmt: (k) => k });
    }
    add(root, tex`<div class="prose"><p>Vergelijk met de matrix \(R\) uit Voorbeeld 2.7 bij Givens. De eerste en de derde rij van \(R\) hebben een ander teken, en ook de overeenkomstige kolommen van \(Q\), die hier niet staat. Dat teken volgt uit de keuze in (2.39). Beide factorisaties zijn juist. De QR-factorisatie is maar uniek als je het teken van de diagonaal van \(R\) vastlegt.</p></div>`);



    add(root, tex`<div class="prose"><h2>Efficiënt rekenen, zonder \(F\) te vormen</h2>
<p>Je hoeft de matrix \(F_m\) nooit op te schrijven. Om \(F_mq\) te berekenen heb je enkel \(v\) en \(q\) nodig,</p>
$$F_mq=q-2\frac{(v^*q)}{v^*v}\,v. \tag{2.40}$$
<p>Je berekent het getal \(v^*q\), vermenigvuldigt \(v\) ermee en trekt het resultaat van \(q\) af. Dat kost \(O(m)\) bewerkingen. Het product met de volledige matrix \(F_m\) zou \(O(m^2)\) kosten.</p>
<p>Zo gebruik je (2.40) in het algoritme:</p>
<ul>
<li><b>Voor \(R\):</b> in stap \(j\) bereken je \(v_j\) uit de huidige kolom \(j\), vanaf rij \(j\). Daarna pas je (2.40) toe op de rest van elke volgende kolom \(k>j\), ook vanaf rij \(j\).</li>
<li><b>Voor \(Q\):</b> je bewaart enkel de vectoren \(v_1,\ldots,v_n\). Een product met \(Q\) bereken je door de spiegelingen één voor één toe te passen, te beginnen met de laatste,
$$Qw=Q_{1,m}\cdots Q_{n-1,m}Q_{n,m}w.$$
Elke \(Q_{k,m}\) laat de eerste \(k-1\) componenten van \(w\) staan en past \(F_{m-k+1}\) toe op de rest, met (2.40).</li>
<li><b>Voor \(Q\) expliciet:</b> bereken \(Qe_i\) voor \(i=1,\ldots,m\), met \(e_i\) de \(i\)-de eenheidsvector. Dat zijn de kolommen van \(Q\).</li>
</ul>
<p>Noteer \(A_{i:j,k}\) voor het stuk van kolom \(k\) van \(A\) van rij \(i\) tot rij \(j\), en \(w_{i:j}\) voor het stuk van \(w\) van component \(i\) tot component \(j\). In regel 5 normaliseer je \(v_j\), zodat \(v_j^*v_j=1\). Dan valt de noemer in (2.40) weg en is \(F_mq=q-2(v^*q)\,v\).</p>
<p>Zo kom je tot Algoritme 4. Regels 1 tot 10 berekenen \(R\) en regels 11 tot 17 berekenen \(Q\).</p></div>`);
    const alg = ui.algo('Algoritme 4 · QR met Householder-transformaties', ['R = A', 'for j = 1 to n do', '    x = R_{j:m, j}', '    vⱼ = x + sign(x₁) ‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    rⱼⱼ = −sign(x₁) ‖x‖₂,   R_{j+1:m, j} = 0', '    for k = j + 1 to n do', '        R_{j:m, k} = R_{j:m, k} − 2 (vⱼ* R_{j:m, k}) vⱼ', '    end for', 'end for', 'for i = 1 to m do', '    w = eᵢ', '    for k = n downto 1 do', '        w_{k:m} = w_{k:m} − 2 (vₖ* w_{k:m}) vₖ', '    end for', '    Q_{1:m, i} = w', 'end for']);
    householderRun(root, alg);
    add(root, tex`<div class="prose"><h2>Kosten</h2>
<p>We tellen elementaire bewerkingen (optellingen en vermenigvuldigingen) voor een volle \(m\times n\)-matrix \(A\) met \(m\ge n\). Alleen \(R\) berekenen, regels 1 tot 10 van Algoritme 4, kost</p>
$$2mn^2-\tfrac23n^3.$$
<p>Ook \(Q\) expliciet berekenen, regels 11 tot 17, kost er nog \(4m^2n-2mn^2\) bij. Samen zijn dat</p>
$$4m^2n-\tfrac23n^3. \tag{2.41}$$
<p>Givens heeft voor hetzelfde \(6m^2n-n^3\) bewerkingen nodig, zie (2.35). Householder is dus ongeveer anderhalf keer zo goedkoop. De reden is dat één spiegeling in één keer alle \(m-j\) nullen onder de diagonaal van kolom \(j\) maakt, terwijl Givens daarvoor \(m-j\) aparte rotaties nodig heeft.</p>
<p>Daarom kies je bij volle matrices zonder speciale structuur Algoritme 4.</p>
<p>(2.41) is een bovengrens. Het houdt geen rekening met de structuur van \(w=e_i\) in regel 12. Voor \(e_1\) zijn \(w_{2:m}\) en dus ook de spiegelingen met \(v_2,\ldots,v_n\) nutteloos, want \(w\) is nul vanaf component 2. In de lus van regels 13 tot 15 moet je dan enkel \(k=1\) uitvoeren. Algemeen volstaat \(k\le i\).</p>
<p>De tabel vergelijkt de drie methodes. Bij Gram-Schmidt is een volle \(Q\) niet zinvol. Je hebt dan enkel \(\hat Q\), met \(n\) kolommen, en die verliest bovendien orthogonaliteit.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="vergelijking van de QR-algoritmes" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">methode</th><th scope="col">enkel \(R\) (of \(\hat Q\))</th><th scope="col">met volle \(Q\)</th><th scope="col" style="text-align:left">orthogonaliteit van \(Q\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">Gram-Schmidt</td><td>\(2mn^2\)</td><td>niet zinvol</td><td style="text-align:left;font-family:inherit">gaat verloren</td></tr>
<tr><td style="text-align:left;font-family:inherit">Givens</td><td>\(3mn^2-n^3\)</td><td>\(6m^2n-n^3\)</td><td style="text-align:left;font-family:inherit">op machineprecisie</td></tr>
<tr><td style="text-align:left;font-family:inherit">Householder</td><td>\(2mn^2-\tfrac23n^3\)</td><td>\(4m^2n-\tfrac23n^3\)</td><td style="text-align:left;font-family:inherit">op machineprecisie</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><h2>Rijen of kolommen</h2>
<p><b>Opmerking 2.2.</b> Givens (Algoritme 3) en Householder (Algoritme 4) werken op de <em>rijen</em> van \(A\). Je vermenigvuldigt \(A\) links met unitaire matrices tot een driehoeksmatrix \(R\) overblijft. Zo bouw je \(Q^*\) op, met \(Q^*A=R\).</p>
<p>Gram-Schmidt (Algoritme 1 en 2) werkt op de <em>kolommen</em> van \(A\). Elke stap is een vermenigvuldiging rechts met een bovendriehoeksmatrix, tot \(\hat Q\) overblijft. Zo bouw je impliciet \(\hat R^{-1}\) op, met \(A\hat R^{-1}=\hat Q\).</p>
<p>Dat verklaart de numerieke problemen van Gram-Schmidt. Heeft \(A\) numeriek geen volle kolomrang, dan heeft \(\hat R\) zeer kleine diagonaalelementen. Vermenigvuldigen met \(\hat R^{-1}\) vergroot dan de fouten sterk.</p></div>`);
    ui.quiz(root, { q: 'Je wil de QR-factorisatie van een volle 1000 × 50-matrix, en je hebt enkel \\(R\\) nodig. Welke methode kies je?',
      opts: ['Klassiek Gram-Schmidt, want dat is het goedkoopst.', 'Householder, stabiel en goedkoper dan Givens.', 'Givens, want die maakt de meeste nullen per stap.'], correct: 1,
      why: 'Householder kost \\(2mn^2-\\tfrac23n^3\\) en is stabiel. Givens kost \\(3mn^2-n^3\\), want het maakt één nul per rotatie. Gram-Schmidt is niet stabiel.' });
  },
});
