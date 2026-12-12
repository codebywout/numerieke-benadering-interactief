/* =====================================================================
   Hoofdstuk 2 · stap 6: Beste benadering, kleinste kwadraten (§2.4)
   ===================================================================== */
/* Beste benadering in ℝ³: b boven het vlak D, ŷ het voetpunt van de loodlijn, y een ander punt van D.
   Vaste figuur die je kan draaien door te slepen. D = het x₁x₂-vlak. */
const kkBenaderingFig = (fig) => {
  const b = [1, 2, 3], yh = [1, 2, 0], y0 = [0, 0, 0];
  const f = (v) => "[" + v.join(" ").replace(/-/g, "−") + "]ᵀ";
  const col = { b: "var(--accent)", yh: "var(--ok)", r: "var(--hot)", y: "var(--muted)" };
  const row = (lbl, c, txt, note) => `<div style="display:flex;align-items:baseline;gap:8px;margin:7px 0;font-size:15px"><span style="min-width:3.2em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span><span style="font-variant-numeric:tabular-nums">${txt}</span>${note ? `<span style="color:var(--muted);font-size:13px">${note}</span>` : ""}</div>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 320px;max-width:460px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="Het punt b boven het vlak D, zijn orthogonale projectie ŷ op D, het verschil b − ŷ loodrecht op D en een ander punt y van D"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div>${row("b", col.b, f(b))}${row("ŷ", col.yh, f(yh), "beste benadering")}${row("b − ŷ", col.r, f([0, 0, 3]), "loodrecht op D")}${row("y", col.y, f(y0), "een ander punt van D")}</div></div>`;
  const svg = fig.querySelector("svg");
  const S = 40, OX = 190, OY = 210, EXT = 3.4;
  let yaw = 0.9, pit = 0.6, drag = null;
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const ln = (p, q, st) => { const A = P(p), B = P(q); return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="${st}"/>`; };
  const dotp = (p, c, fill) => { const q = P(p); return `<circle cx="${q[0]}" cy="${q[1]}" r="6" style="${fill ? `fill:${c}` : `fill:var(--surface);stroke:${c};stroke-width:2.5`}"/>`; };
  const lbl = (p, t, c, dx = 11, dy = -8) => { const q = P(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" style="fill:${c};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const draw = () => {
    let g = "";
    // het vlak D
    const L = 3.2;
    g += `<polygon points="${[[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]].map(pt).join(" ")}" style="fill:var(--accent);fill-opacity:.15;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    g += `<text x="${P([-L, L, 0])[0] + 4}" y="${P([-L, L, 0])[1] - 6}" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">D</text>`;
    // assen
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e]) => {
      const a = P(e.map((c) => -EXT * c)), z = P(e.map((c) => EXT * c)), tip = P(e.map((c) => (EXT + 0.4) * c));
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" style="stroke:var(--muted);stroke-width:1.4"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:var(--muted);font-size:15px;font-weight:600;font-style:italic">${nm}</text>`;
    });
    // Pythagoras: b–y, y–ŷ en b–ŷ
    g += ln(b, y0, `stroke:${col.y};stroke-width:1.6;stroke-dasharray:6 4`);
    g += ln(y0, yh, `stroke:${col.y};stroke-width:1.6;stroke-dasharray:6 4`);
    g += ln(b, yh, `stroke:${col.r};stroke-width:3`);
    // rechte hoek in ŷ
    const d1 = [0, 0, 0.45], d2 = [-1 / Math.sqrt(5) * 0.45, -2 / Math.sqrt(5) * 0.45, 0];
    g += `<polygon points="${[yh, yh.map((z, i) => z + d1[i]), yh.map((z, i) => z + d1[i] + d2[i]), yh.map((z, i) => z + d2[i])].map(pt).join(" ")}" style="fill:none;stroke:${col.r};stroke-width:1.4"/>`;
    g += dotp(y0, col.y, false) + lbl(y0, "y", col.y, -16, -8);
    g += dotp(yh, col.yh, true) + lbl(yh, "ŷ", col.yh, 10, 18);
    g += dotp(b, col.b, false) + lbl(b, "b", col.b);
    const O = P([0, 0, 0]);
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="3" style="fill:var(--ink)"/>`;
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

/* Klein voorbeeld bij het normaalstelsel: A = [1 0; 1 1; 0 1], b = [1 2 3]ᵀ. Vaste figuur die je kan draaien door te slepen; rechts staan de stappen. */
const kkVoorbeeldFig = (fig) => {
  const a1 = [1, 1, 0], a2 = [0, 1, 1], b = [1, 2, 3], yh = [1 / 3, 8 / 3, 7 / 3], r = [2 / 3, -2 / 3, 2 / 3];
  const col = { b: "var(--accent)", yh: "var(--ok)", r: "var(--hot)", a: "var(--warm)" };
  const mat = (M, c = "var(--ink)") => `<span style="display:inline-grid;grid-template-columns:repeat(${M[0].length},auto);gap:1px 8px;padding:2px 7px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:5px;font-variant-numeric:tabular-nums;text-align:right;color:${c}">${M.map((r) => r.map((z) => `<span>${z}</span>`).join("")).join("")}</span>`;
  const step = (n, lbl, body, c = "var(--ink)") => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:15px"><span style="flex:none;width:1.5em;height:1.5em;border-radius:50%;background:color-mix(in srgb, ${c} 18%, transparent);color:${c};font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">${n}</span><span style="min-width:3.4em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span>${body}</div>`;
  const v = (a) => `<span style="font-variant-numeric:tabular-nums">[${a.join(" ")}]ᵀ</span>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 300px;max-width:380px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="Het punt b, het vlak D opgespannen door de kolommen van A, de beste benadering ŷ en het residu loodrecht op D"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div style="flex:0 1 270px">
${step(1, "AᵀA", mat([[2, 1], [1, 2]]))}
${step(1, "Aᵀb", v([3, 5]))}
${step(2, "x̂", `<span>⅓</span>${v([1, 7])}`, col.a)}
${step(3, "ŷ = Ax̂", `<span>⅓</span>${v([1, 8, 7])}`, col.yh)}
${step(4, "b − ŷ", `<span>⅓</span>${v([2, "−2", 2])}`, col.r)}
</div></div>`;
  const svg = fig.querySelector("svg");
  const S = 40, OX = 170, OY = 215, EXT = 3.6;
  let yaw = -0.05, pit = 0.3, drag = null;
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const add = (...vs) => vs.reduce((x, y) => x.map((z, i) => z + y[i]));
  const sc = (k, a) => a.map((z) => k * z);
  const ln = (p, q, st) => { const A = P(p), B = P(q); return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="${st}"/>`; };
  const dotp = (p, c, fill) => { const q = P(p); return `<circle cx="${q[0]}" cy="${q[1]}" r="6" style="${fill ? `fill:${c}` : `fill:var(--surface);stroke:${c};stroke-width:2.5`}"/>`; };
  const lbl = (p, t, c, dx = 11, dy = -8) => { const q = P(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" style="fill:${c};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const arrow = (from, to, c, w) => {
    const [fx, fy] = P(from), [px, py] = P(to), g = Math.atan2(py - fy, px - fx), L = 11, h = 5;
    if (Math.hypot(px - fx, py - fy) < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${fx}" y1="${fy}" x2="${bx}" y2="${by}" style="stroke:${c};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${c}"/>`;
  };
  const draw = () => {
    let g = "";
    const Z = [0, 0, 0], corner = (s, t) => add(sc(s, a1), sc(t, a2));
    g += `<polygon points="${[[-0.7, -0.7], [1.5, -0.7], [1.5, 3.1], [-0.7, 3.1]].map(([s, t]) => pt(corner(s, t))).join(" ")}" style="fill:var(--accent);fill-opacity:.17;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    const T = P(corner(-0.7, 3.1)); g += `<text x="${T[0] - 4}" y="${T[1] - 8}" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">D</text>`;
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e]) => {
      const a = P(sc(-EXT, e)), z = P(sc(EXT, e)), tip = P(sc(EXT + 0.4, e));
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" style="stroke:var(--muted);stroke-width:1.3"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:var(--muted);font-size:14px;font-weight:600;font-style:italic">${nm}</text>`;
    });
    // ŷ = ⅓a₁ + 7/3·a₂
    g += ln(Z, sc(1 / 3, a1), "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3") + ln(sc(1 / 3, a1), yh, "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3");
    g += arrow(Z, a1, col.a, 2.4) + arrow(Z, a2, col.a, 2.4) + lbl(a1, "a₁", col.a, 8, 14) + lbl(a2, "a₂", col.a, 8, -6);
    g += arrow(Z, yh, col.yh, 3) + ln(yh, b, `stroke:${col.r};stroke-width:3`);
    // rechte hoek tussen residu en D
    const ru = sc(0.4 / Math.hypot(...r), r), av = sc(-0.4 / Math.hypot(...a2), a2);
    g += `<polyline points="${[add(yh, ru), add(yh, ru, av), add(yh, av)].map(pt).join(" ")}" style="fill:none;stroke:${col.r};stroke-width:1.4"/>`;
    const O = P(Z); g += `<circle cx="${O[0]}" cy="${O[1]}" r="3.5" style="fill:var(--ink)"/>`;
    g += dotp(yh, col.yh, true) + lbl(yh, "ŷ", col.yh, 10, 16) + dotp(b, col.b, false) + lbl(b, "b", col.b);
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

/* Orthogonale basis: a₁ = [2 0 0]ᵀ, a₂ = [0 1 0]ᵀ, b = [3 2 2]ᵀ. Elke coëfficiënt los van de andere. Vaste figuur die je kan draaien door te slepen. */
const kkOrthoFig = (fig) => {
  const a1 = [2, 0, 0], a2 = [0, 1, 0], b = [3, 2, 2], yh = [3, 2, 0], r = [0, 0, 2], p1 = [3, 0, 0], p2 = [0, 2, 0];
  const col = { b: "var(--accent)", yh: "var(--ok)", r: "var(--hot)", a: "var(--warm)" };
  const mat = (M, c = "var(--ink)") => `<span style="display:inline-grid;grid-template-columns:repeat(${M[0].length},auto);gap:1px 8px;padding:2px 7px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:5px;font-variant-numeric:tabular-nums;text-align:right;color:${c}">${M.map((r) => r.map((z) => `<span>${z}</span>`).join("")).join("")}</span>`;
  const step = (n, lbl, body, c = "var(--ink)") => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:15px"><span style="flex:none;width:1.5em;height:1.5em;border-radius:50%;${n === "" ? "visibility:hidden;" : ""}background:color-mix(in srgb, ${c} 18%, transparent);color:${c};font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">${n}</span><span style="min-width:3.4em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span>${body}</div>`;
  const v = (a) => `<span style="font-variant-numeric:tabular-nums">[${a.join(" ")}]ᵀ</span>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 300px;max-width:380px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="Het punt b, het vlak D opgespannen door de kolommen van A, de beste benadering ŷ en het residu loodrecht op D"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div style="flex:0 1 270px">
${step("", "a₁", v([2, 0, 0]), col.a)}
${step("", "a₂", v([0, 1, 0]), col.a)}
${step("", "b", v([3, 2, 2]), col.b)}
${step(1, "x̂₁", "<span>a₁ᵀb / a₁ᵀa₁ = 6/4 = 3/2</span>", col.a)}
${step(2, "x̂₂", "<span>a₂ᵀb / a₂ᵀa₂ = 2/1 = 2</span>", col.a)}
${step(3, "ŷ", "<span>x̂₁a₁ + x̂₂a₂ = " + v([3, 2, 0]) + "</span>", col.yh)}
</div></div>`;
  const svg = fig.querySelector("svg");
  const S = 44, OX = 235, OY = 150, EXT = 3.2;
  let yaw = 0.95, pit = 0.5, drag = null;
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const add = (...vs) => vs.reduce((x, y) => x.map((z, i) => z + y[i]));
  const sc = (k, a) => a.map((z) => k * z);
  const ln = (p, q, st) => { const A = P(p), B = P(q); return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="${st}"/>`; };
  const dotp = (p, c, fill) => { const q = P(p); return `<circle cx="${q[0]}" cy="${q[1]}" r="6" style="${fill ? `fill:${c}` : `fill:var(--surface);stroke:${c};stroke-width:2.5`}"/>`; };
  const lbl = (p, t, c, dx = 11, dy = -8) => { const q = P(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" style="fill:${c};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const arrow = (from, to, c, w) => {
    const [fx, fy] = P(from), [px, py] = P(to), g = Math.atan2(py - fy, px - fx), L = 11, h = 5;
    if (Math.hypot(px - fx, py - fy) < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${fx}" y1="${fy}" x2="${bx}" y2="${by}" style="stroke:${c};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${c}"/>`;
  };
  const draw = () => {
    let g = "";
    const Z = [0, 0, 0], corner = (s, t) => add(sc(s, a1), sc(t, a2));
    g += `<polygon points="${[[-0.5, -0.8], [2.2, -0.8], [2.2, 3.2], [-0.5, 3.2]].map(([s, t]) => pt(corner(s, t))).join(" ")}" style="fill:var(--accent);fill-opacity:.17;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    const T = P(corner(-0.5, 3.2)); g += `<text x="${T[0] - 4}" y="${T[1] - 8}" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">D</text>`;
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e]) => {
      const a = P(sc(-EXT, e)), z = P(sc(EXT, e)), tip = P(sc(EXT + 0.4, e));
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" style="stroke:var(--muted);stroke-width:1.3"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:var(--muted);font-size:14px;font-weight:600;font-style:italic">${nm}</text>`;
    });
    // ŷ = ŷ₁ + ŷ₂: de twee componenten langs a₁ en a₂
    g += ln(p1, yh, "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3") + ln(p2, yh, "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3");
    g += arrow(Z, p1, col.yh, 3) + arrow(Z, p2, col.yh, 3) + lbl(p1, "x̂₁a₁", col.yh, 8, 18) + lbl(p2, "x̂₂a₂", col.yh, -6, -10);
    
    g += arrow(Z, yh, col.yh, 3.4) + ln(yh, b, `stroke:${col.r};stroke-width:3`);
    // rechte hoek tussen residu en D
    const ru = sc(0.4 / Math.hypot(...r), r), av = sc(-0.4 / Math.hypot(...a1), a1);
    g += `<polyline points="${[add(yh, ru), add(yh, ru, av), add(yh, av)].map(pt).join(" ")}" style="fill:none;stroke:${col.r};stroke-width:1.4"/>`;
    const O = P(Z); g += `<circle cx="${O[0]}" cy="${O[1]}" r="3.5" style="fill:var(--ink)"/>`;
    g += dotp(yh, col.yh, true) + lbl(yh, "ŷ", col.yh, 10, 18) + dotp(b, col.b, false) + lbl(b, "b", col.b);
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

/* Voorbeeld 2.11, i = 2: in het vlak <a₁,a₂> = <q₁,q₂> bereik je P b met de scheve en met de orthogonale basis. Beide panelen hebben dezelfde schaal.
   Horizontaal: de richting van a₁ = q₁. Verticaal: de richting van q₂. Coördinaten in die orthonormale frame: a₁ = (1,0), a₂ = (1, 0.1414), P b = (1, 2.1213). */
const kkUitbreidFig = (root) => {
  const fig = add(root, '<figure class="fig-plot"></figure>');
  const out = add(fig, "<div></div>");
  const S = 34, X = (x) => 40 + S * (x + 15), W = 660, H = 340, h2 = 3 * Math.SQRT1_2, a2y = 0.1 * Math.SQRT2;
  const fmt = (z) => String(z).replace("-", "−").replace(".", ",");
  const arrow = (x1, y1, x2, y2, col, w) => {
    const g = Math.atan2(y2 - y1, x2 - x1), L = 10, hh = 5, bx = x2 - L * Math.cos(g), by = y2 - L * Math.sin(g);
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" style="stroke:' + col + ';stroke-width:' + w + ';stroke-linecap:round"/><polygon points="' + x2 + "," + y2 + " " + (bx - hh * Math.sin(g)) + "," + (by + hh * Math.cos(g)) + " " + (bx + hh * Math.sin(g)) + "," + (by - hh * Math.cos(g)) + '" style="fill:' + col + '"/>';
  };
  const txt = (x, y, t, col, an, sz = 14) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (an || "start") + '" style="fill:' + col + ";font-size:" + sz + 'px;font-weight:700">' + t + "</text>";
  const panel = (base, title, col, name, steps, i) => {
    const Y = (y) => base - S * y;
    let g = txt(8, base - 100, title, "var(--ink)", "start", 15);
    g += '<line x1="12" y1="' + Y(0) + '" x2="' + (W - 8) + '" y2="' + Y(0) + '" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4"/>';
    g += '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="3.5" style="fill:var(--ink)"/>';
    // het doel P b
    g += '<circle cx="' + X(1) + '" cy="' + Y(h2) + '" r="6.5" style="fill:var(--ok)"/>' + txt(X(1) + 11, Y(h2) + 5, "P b", "var(--ok)", "start", 15);
    if (i === 0) {
      // de twee basisvectoren in de oorsprong
      g += arrow(X(0), Y(0), X(steps.v1[0]), Y(steps.v1[1]), col, 3) + arrow(X(0), Y(0), X(steps.v2[0]), Y(steps.v2[1]), col, 3);
      g += txt(X(steps.v1[0]) + 4, Y(steps.v1[1]) + 18, name + "₁", col) + txt(X(steps.v2[0]) + 8, Y(steps.v2[1]) - 6, name + "₂", col);
    } else {
      const t1 = [steps.c1 * steps.v1[0], steps.c1 * steps.v1[1]], t2 = [t1[0] + steps.c2 * steps.v2[0], t1[1] + steps.c2 * steps.v2[1]];
      g += arrow(X(0), Y(0), X(t1[0]), Y(t1[1]), col, 3.2);
      g += txt((X(0) + X(t1[0])) / 2, Y(0) + 20, fmt(steps.c1) + name + "₁", col, "middle");
      if (i === 2) {
        g += arrow(X(t1[0]), Y(t1[1]), X(t2[0]), Y(t2[1]), col, 3.2);
        g += txt((X(t1[0]) + X(t2[0])) / 2 + 6, (Y(t1[1]) + Y(t2[1])) / 2 - 8, fmt(steps.c2) + name + "₂", col, "middle");
      }
    }
    return g;
  };
  const skew = { c1: -14, c2: 15, v1: [1, 0], v2: [1, a2y] }, orth = { c1: 1, c2: +(3 * Math.SQRT1_2).toFixed(2), v1: [1, 0], v2: [0, 1] };
  const cap = [
    ["de twee basisvectoren", "de twee basisvectoren"],
    ["eerste term: −14a₁", "eerste term: 1q₁"],
    ["P b = −14a₁ + 15a₂", "P b = 1q₁ + 2,12q₂"],
  ];
  ui.stepper(fig, 3, (i) => {
    out.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="display:block" role="img" aria-label="P b in het vlak, met de scheve basis (boven) en de orthogonale basis (onder), zelfde schaal">' + panel(125, "scheve basis a₁, a₂", "var(--warm)", "a", skew, i) + '<line x1="8" y1="' + (H / 2 + 4) + '" x2="' + (W - 8) + '" y2="' + (H / 2 + 4) + '" style="stroke:var(--line)"/>' + panel(300, "orthogonale basis q₁, q₂", "var(--accent)", "q", orth, i) + "</svg>" +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-around;gap:4px 16px;font-size:14px"><span style="color:var(--warm);font-weight:600">scheef: ' + cap[i][0] + '</span><span style="color:var(--accent);font-weight:600">orthogonaal: ' + cap[i][1] + "</span></div>";
  }, { label: "Stap", fmt: (k) => k + 1 });
};

/* Klein voorbeeld bij QR: de rechte a + b·t door (0,1), (1,2), (2,2). Rechte y = 7/6 + t/2, residuen verticaal. */
const kkRechteFig = (root) => {
  const fig = add(root, '<figure style="margin:10px 0;max-width:68ch;display:flex;justify-content:center"></figure>');
  const pts = [[0, 1], [1, 2], [2, 2]], a = 7 / 6, bb = 1 / 2;
  const S = 84, X = (t) => 44 + S * t, Y = (y) => 225 - S * y, W = 300, H = 250;
  let g = '<line x1="' + X(-0.2) + '" y1="' + Y(0) + '" x2="' + X(2.7) + '" y2="' + Y(0) + '" style="stroke:var(--muted);stroke-width:1.3"/><line x1="' + X(0) + '" y1="' + Y(-0.1) + '" x2="' + X(0) + '" y2="' + Y(2.5) + '" style="stroke:var(--muted);stroke-width:1.3"/>';
  g += '<text x="' + (X(2.7) - 2) + '" y="' + (Y(0) + 16) + '" text-anchor="end" style="fill:var(--muted);font-size:14px;font-style:italic">t</text><text x="' + (X(0) + 8) + '" y="' + (Y(2.5) + 4) + '" style="fill:var(--muted);font-size:14px;font-style:italic">y</text>';
  for (let t = 1; t <= 2; t++) g += '<text x="' + X(t) + '" y="' + (Y(0) + 15) + '" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + t + "</text>";
  [1, 2].forEach((v) => { g += '<text x="' + (X(0) - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" style="fill:var(--muted);font-size:12px">' + v + "</text>"; });
  g += '<line x1="' + X(-0.2) + '" y1="' + Y(a - 0.2 * bb) + '" x2="' + X(2.6) + '" y2="' + Y(a + 2.6 * bb) + '" style="stroke:var(--accent);stroke-width:2.6"/>';
  g += '<text x="' + (X(2.6) - 4) + '" y="' + (Y(a + 2.6 * bb) - 8) + '" text-anchor="end" style="fill:var(--accent);font-size:14px;font-weight:700">y = 7/6 + t/2</text>';
  pts.forEach(([t, y]) => { const f = a + bb * t; g += '<line x1="' + X(t) + '" y1="' + Y(y) + '" x2="' + X(t) + '" y2="' + Y(f) + '" style="stroke:var(--hot);stroke-width:2.4"/><circle cx="' + X(t) + '" cy="' + Y(f) + '" r="3.5" style="fill:var(--accent)"/><circle cx="' + X(t) + '" cy="' + Y(y) + '" r="6" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.4"/>'; });
  fig.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" style="display:block;width:340px;max-width:100%" role="img" aria-label="De punten (0,1), (1,2), (2,2) en de kleinste-kwadratenrechte y = 7/6 + t/2 met de verticale residuen">' + g + "</svg>";
};

/* Conditie en de hoek θ: D = <[1 1 0]ᵀ>. Voor b = [1 0 0]ᵀ is θ = 45°; voor b' = [0 0 1]ᵀ loodrecht op D is θ = 90° en ŷ = 0. Vaste figuur die je kan draaien door te slepen. */
const kkHoekFig = (fig) => {
  const col = { b: "var(--accent)", c: "var(--warm)", yh: "var(--ok)", r: "var(--hot)" };
  const row = (lbl, c, txt, note) => '<div style="display:flex;align-items:baseline;gap:8px;margin:7px 0;font-size:15px"><span style="min-width:2.4em;text-align:right;font-style:italic;font-weight:600;color:' + c + '">' + lbl + '</span><span style="font-variant-numeric:tabular-nums">' + txt + "</span>" + (note ? '<span style="color:var(--muted);font-size:13px">' + note + "</span>" : "") + "</div>";
  fig.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px"><div style="flex:1 1 320px;max-width:440px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="De lijn D, de vector b met hoek 45 graden met D en de vector b accent loodrecht op D"></svg><div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div><div>' +
    row("b", col.b, "[1 0 0]ᵀ", "θ = 45°") + row("ŷ", col.yh, "½[1 1 0]ᵀ", "cos θ = 1/√2, K = √2") +
    row("b′", col.c, "[0 0 1]ᵀ", "loodrecht op D") + row("ŷ′", col.yh, "0", "θ = 90°, cos θ = 0") + "</div></div>";
  const svg = fig.querySelector("svg");
  const S = 100, OX = 190, OY = 185, EXT = 1.8, d = [1, 1, 0];
  let yaw = 0.3, pit = 0.7, drag = null;
  const P = (p) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy; return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)]; };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const ln = (a, b, st) => { const A = P(a), B = P(b); return '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" style="' + st + '"/>'; };
  const arrow = (to, c, w) => { const [px, py] = P(to), [ox, oy] = P([0, 0, 0]), g = Math.atan2(py - oy, px - ox), L = 11, h = 5, bx = px - L * Math.cos(g), by = py - L * Math.sin(g); return '<line x1="' + ox + '" y1="' + oy + '" x2="' + bx + '" y2="' + by + '" style="stroke:' + c + ";stroke-width:" + w + ';stroke-linecap:round"/><polygon points="' + px + "," + py + " " + (bx - h * Math.sin(g)) + "," + (by + h * Math.cos(g)) + " " + (bx + h * Math.sin(g)) + "," + (by - h * Math.cos(g)) + '" style="fill:' + c + '"/>'; };
  const lbl = (p, t, c, dx = 10, dy = -8) => { const q = P(p); return '<text x="' + (q[0] + dx) + '" y="' + (q[1] + dy) + '" style="fill:' + c + ';font-size:15px;font-weight:600;font-style:italic">' + t + "</text>"; };
  const draw = () => {
    let g = "";
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e]) => {
      const a = P(e.map((z) => -EXT * z)), b = P(e.map((z) => EXT * z)), t = P(e.map((z) => (EXT + 0.35) * z));
      g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:var(--muted);stroke-width:1.2;opacity:.7"/><text x="' + t[0] + '" y="' + (t[1] + 5) + '" text-anchor="middle" style="fill:var(--muted);font-size:14px;font-weight:600;font-style:italic">' + nm + "</text>";
    });
    // de deelruimte D
    g += ln(d.map((z) => -1.6 * z), d.map((z) => 1.6 * z), "stroke:var(--accent);stroke-width:3.4;stroke-linecap:round") + lbl(d.map((z) => 1.6 * z), "D", "var(--accent)", 8, -4);
    // b, ŷ, residu en de hoek θ
    const yh = [0.5, 0.5, 0], b = [1, 0, 0], c = [0, 0, 1];
    g += ln(yh, b, "stroke:" + col.r + ";stroke-width:2;stroke-dasharray:5 4");
    const arc = []; for (let k = 0; k <= 12; k++) { const a = (Math.PI / 4) * (k / 12); arc.push(pt([0.55 * Math.cos(a), 0.55 * Math.sin(a), 0])); }
    g += '<polyline points="' + arc.join(" ") + '" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>' + lbl([0.62 * Math.cos(Math.PI / 8), 0.62 * Math.sin(Math.PI / 8), 0], "θ", "var(--ink)", 4, 14);
    g += arrow(b, col.b, 3) + lbl(b, "b", col.b);
    const q = P(yh); g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5.5" style="fill:' + col.yh + '"/>' + lbl(yh, "ŷ", col.yh, 8, 18);
    // b' loodrecht op D, met rechte hoek
    const dn = d.map((z) => z / Math.SQRT2), u = dn.map((z) => 0.3 * z);
    g += arrow(c, col.c, 3) + lbl(c, "b′", col.c);
    g += '<polyline points="' + [u, [u[0], u[1], 0.3], [0, 0, 0.3]].map(pt).join(" ") + '" style="fill:none;stroke:' + col.c + ';stroke-width:1.4"/>';
    const O = P([0, 0, 0]); g += '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="3.5" style="fill:var(--ink)"/>';
    svg.innerHTML = g;
  };
  svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => { if (!drag) return; yaw -= (e.clientX - drag[0]) * 0.012; pit = Math.max(-1.3, Math.min(1.3, pit + (e.clientY - drag[1]) * 0.01)); drag = [e.clientX, e.clientY]; draw(); });
  const end = () => { drag = null; svg.style.cursor = "grab"; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

lessons.push({
  id: 'h2-kk', title: 'Beste benadering en kleinste kwadraten',
  lead: 'Wat is de beste benadering van een vector in een deelruimte? De orthogonale projectie. Je vindt ze met het normaalstelsel, maar beter met een QR-factorisatie, want het normaalstelsel kwadrateert het conditiegetal.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je hebt een vector \(b\) en een deelruimte \(\mathcal D\). Welk punt van \(\mathcal D\) ligt het dichtst bij \(b\)? Laat een loodlijn vallen van \(b\) op \(\mathcal D\). Het voetpunt is de beste benadering. Het verschil tussen \(b\) en dat voetpunt staat loodrecht op \(\mathcal D\).</p>
<p>Uit die loodrechte stand volgt een stelsel, het normaalstelsel. Je kan het rechtstreeks oplossen, maar dan verlies je nauwkeurigheid. Het is beter om eerst een orthonormale basis van \(\mathcal D\) te maken met een QR-factorisatie. Dan blijft er enkel een driehoeksstelsel over.</p>

<h2>Het kleinste-kwadratenprobleem</h2>
<p>Bekijk een deelruimte \(\mathcal D\) in \(\mathbb{C}^m\), opgespannen door \(a_1,\ldots,a_n\).</p>
$$\mathcal D=\langle a_1,\ldots,a_n\rangle$$
<p>We veronderstellen \(m\gt n\) en stellen de vraag. Zoek de beste benadering van een vector \(b\in\mathbb{C}^m\) in \(\mathcal D\), volgens de 2-norm. Neem \(A=[a_1\ \ldots\ a_n]\). Omdat \(R(A)=\mathcal D\), kan je het probleem ook zo stellen. Bepaal \(\hat x\in\mathbb{C}^n\) zodat het minimum</p>
$$\min_{x\in\mathbb{C}^n}\|Ax-b\|_2 \tag{2.42}$$
<p>bereikt wordt voor \(x=\hat x\). De vector \(\hat y=A\hat x\) is dan een beste benadering van \(b\). Het zoeken naar \(\hat x\) heet het <b>kleinste-kwadratenprobleem</b>. Je komt het tegen bij het vereffenen van meetgegevens en bij wiskundige modellering.</p></div>`);
    kkBenaderingFig(add(root, '<figure class="fig-plot"></figure>'));
    add(root, tex`<div class="prose"><h2>Voorbeeld 2.10, meetgegevens vereffenen</h2>
<p>Stel dat je meetwaarden \((x_i,y_i)\) hebt, \(i=1,2,\ldots,m\). Je wil de functie erachter vinden of benaderen als een lineaire combinatie van gegeven basisfuncties \(g_1,\ldots,g_n\). Je zoekt dus coëfficiënten \(c_1,\ldots,c_n\) zodat</p>
$$f(x)\approx V(x):=c_1g_1(x)+c_2g_2(x)+\cdots+c_ng_n(x). \tag{2.43}$$
<p>Voor \(m\gt n\) is de interpolatie-eis \(V(x_i)=y_i\), \(i=1,\ldots,m\), te streng. Je zwakt ze af tot \(V(x_i)\approx y_i\). In matrixvorm is dat</p>
$$\underbrace{\begin{bmatrix}g_1(x_1)&g_2(x_1)&\cdots&g_n(x_1)\\g_1(x_2)&g_2(x_2)&\cdots&g_n(x_2)\\\vdots&\vdots&&\vdots\\g_1(x_m)&g_2(x_m)&\cdots&g_n(x_m)\end{bmatrix}}_{A\in\mathbb{R}^{m\times n}}\underbrace{\begin{bmatrix}c_1\\c_2\\\vdots\\c_n\end{bmatrix}}_{x}\approx\underbrace{\begin{bmatrix}y_1\\y_2\\\vdots\\y_m\end{bmatrix}}_{b}.$$
<p>Je kan het overgedetermineerde stelsel \(Ax=b\) benaderend oplossen door de \(x\in\mathbb{R}^n\) te zoeken die de doelfunctie in (2.42) minimaal maakt. Dat heeft een meetkundige betekenis, want</p>
$$\begin{aligned}\|Ax-b\|_2^2&=\sum_{i=1}^{m}\bigl(y_i-(c_1g_1(x_i)+\cdots+c_ng_n(x_i))\bigr)^2\\&=\sum_{i=1}^{m}\bigl(y_i-V(x_i)\bigr)^2.\end{aligned}$$
<p>Je minimaliseert dus de som van de kwadraten van de afwijkingen tussen de meetwaarden \(y_i\) en wat het model \(V\) voorspelt. Vandaar de naam kleinste kwadraten. De cursus laat de som hier lopen tot \(n\), maar er zijn \(m\) meetpunten, dus de som loopt tot \(m\).</p>

<h2>Karakterisering door het normaalstelsel</h2></div>`);
    add(root, B('stelling', ' 2.4.1', tex`<p>De vector \(\hat y\) is een beste benadering van \(b\) in de deelruimte \(\mathcal D\) als \(b-\hat y\) loodrecht staat op \(\mathcal D\).</p>`));
    add(root, P(tex`
<figure style="margin:10px auto;max-width:340px"><svg viewBox="0 0 340 190" width="100%" role="img" aria-label="Rechthoekige driehoek met b boven het vlak D, ŷ en y in D. De loodlijn van b naar ŷ is korter dan het lijnstuk van b naar y." style="display:block">
<line x1="14" y1="150" x2="318" y2="150" style="stroke:var(--accent);stroke-width:2.5"/><text x="322" y="154" text-anchor="end" dy="-8" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">D</text>
<line x1="70" y1="150" x2="230" y2="40" style="stroke:var(--muted);stroke-width:2"/>
<line x1="230" y1="40" x2="230" y2="150" style="stroke:var(--hot);stroke-width:3"/>
<line x1="70" y1="150" x2="230" y2="150" style="stroke:var(--muted);stroke-width:2.5"/>
<polyline points="212,150 212,132 230,132" style="fill:none;stroke:var(--hot);stroke-width:1.4"/>
<circle cx="230" cy="40" r="6" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5"/><text x="240" y="38" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">b</text>
<circle cx="230" cy="150" r="6" style="fill:var(--ok)"/><text x="236" y="172" style="fill:var(--ok);font-size:15px;font-weight:600;font-style:italic">ŷ</text>
<circle cx="70" cy="150" r="6" style="fill:var(--surface);stroke:var(--muted);stroke-width:2.5"/><text x="64" y="172" style="fill:var(--muted);font-size:15px;font-weight:600;font-style:italic">y</text>
<text x="238" y="100" style="fill:var(--hot);font-size:13px;font-weight:600">‖b − ŷ‖</text>
<text x="150" y="168" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:600">‖y − ŷ‖</text>
<text x="132" y="86" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:600" transform="rotate(-34 132 86)">‖b − y‖</text>
</svg></figure>
<p>Neem een willekeurige \(y\in\mathcal D\). Omdat \(y-\hat y\) in \(\mathcal D\) ligt, staat het loodrecht op \(b-\hat y\). Volgens de stelling van Pythagoras is</p>
$$\|b-y\|_2^2=\|b-\hat y\|_2^2+\|y-\hat y\|_2^2\ge\|b-\hat y\|_2^2. \tag{2.44}$$
<p>Dus \(y\) benadert \(b\) niet beter dan \(\hat y\).</p>`));
    add(root, B('stelling', ' 2.4.2: orthogonale projectiestelling', tex`<p>De beste benadering van \(b\) in de deelruimte \(\mathcal D\) bestaat en is uniek. Ze is</p>
$$\hat y=P_{\mathcal D}b, \tag{2.45}$$
<p>met \(P_{\mathcal D}\) de orthogonale projector op \(\mathcal D\).</p>`));
    add(root, P(tex`<p>Zoals in les 2 kan je \(b\) ontbinden als</p>
$$b=\underbrace{P_{\mathcal D}b}_{\in R(P_{\mathcal D})}+\underbrace{(I-P_{\mathcal D})b}_{\in N(P_{\mathcal D})}.$$
<figure style="margin:10px auto;max-width:340px"><svg viewBox="0 0 340 190" width="100%" role="img" aria-label="De vector b is de som van zijn projectie op D en een vector loodrecht op D" style="display:block">
<line x1="14" y1="150" x2="318" y2="150" style="stroke:var(--accent);stroke-width:2.5"/><text x="322" y="142" text-anchor="end" style="fill:var(--accent);font-size:14px;font-weight:600;font-style:italic">D</text>
<line x1="230" y1="40" x2="230" y2="150" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4"/>
<line x1="70" y1="40" x2="230" y2="40" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4"/>
<line x1="70" y1="150" x2="219.0" y2="150.0" style="stroke:var(--ok);stroke-width:3;stroke-linecap:round"/><polygon points="230,150 219.0,155.0 219.0,145.0" style="fill:var(--ok)"/><line x1="70" y1="150" x2="70.0" y2="51.0" style="stroke:var(--hot);stroke-width:3;stroke-linecap:round"/><polygon points="70,40 75.0,51.0 65.0,51.0" style="fill:var(--hot)"/><line x1="70" y1="150" x2="220.9" y2="46.2" style="stroke:var(--accent);stroke-width:3;stroke-linecap:round"/><polygon points="230,40 223.8,50.4 218.1,42.1" style="fill:var(--accent)"/>
<polyline points="88,150 88,132 70,132" style="fill:none;stroke:var(--hot);stroke-width:1.4"/>
<circle cx="70" cy="150" r="3.5" style="fill:var(--ink)"/>
<text x="238" y="38"  style="fill:var(--accent);font-size:14px;font-weight:600;font-style:italic">b</text><text x="236" y="172"  style="fill:var(--ok);font-size:14px;font-weight:600;font-style:italic">ŷ = P<tspan baseline-shift="sub" font-size="10">D</tspan>b</text><text x="14" y="92"  style="fill:var(--hot);font-size:14px;font-weight:600;font-style:italic">b − ŷ</text><text x="14" y="112"  style="fill:var(--hot);font-size:14px;font-weight:600;font-style:italic">∈ D<tspan baseline-shift="super" font-size="10">⊥</tspan></text>
</svg></figure>
<p>Daaruit volgt \(b-\hat y=b-P_{\mathcal D}b\in N(P_{\mathcal D})=R(P_{\mathcal D^\perp})\). Dat stuk staat loodrecht op \(\mathcal D\). Volgens Stelling 2.4.1 is \(\hat y\) dus een beste benadering. De uniciteit volgt uit (2.44). Is \(y\ne\hat y\), dan is \(\|y-\hat y\|_2\gt0\) en dus is \(y\) strikt slechter.</p>`));
    add(root, tex`<div class="prose"><p>In wat volgt bepalen we \(\hat x\). Die vector is de oplossing van een stelsel met als matrix de grammatrix \(G=A^*A\) van de basis \(a_1,\ldots,a_n\).</p></div>`);
    add(root, B('stelling', ' 2.4.3: normaalstelsel', tex`<p>De vector \(\hat x\) is een oplossing van (2.42) als en slechts als \(x=\hat x\) voldoet aan het <b>normaalstelsel</b></p>
$$A^*A\,x=A^*b. \tag{2.46}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> "Het residu staat loodrecht op \(\mathcal D\)" is hetzelfde als "het residu staat loodrecht op elke basisvector \(a_i\)". Die \(n\) voorwaarden onder elkaar vormen het normaalstelsel.</p>
<figure style="margin:10px auto;max-width:360px"><svg viewBox="0 76 360 160" width="100%" role="img" aria-label="Het residu b − Ax̂ staat loodrecht op de basisvectoren a₁ en a₂ van het vlak D" style="display:block">
<polygon points="24.5,213.8 184.1,213.8 249.2,133.1 89.6,133.1" style="fill:var(--accent);fill-opacity:.15;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>
<text x="93.6" y="127.1"  style="fill:var(--accent);font-size:14px;font-weight:600;font-style:italic">D</text>
<line x1="56.0" y1="206.0" x2="106.4" y2="206.0" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/><line x1="106.4" y1="206.0" x2="127.4" y2="180.0" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/>
<line x1="56.0" y1="206.0" x2="129.0" y2="206.0" style="stroke:var(--warm);stroke-width:2.6;stroke-linecap:round"/><polygon points="140,206 129.0,211.0 129.0,201.0" style="fill:var(--warm)"/><line x1="56.0" y1="206.0" x2="91.1" y2="162.5" style="stroke:var(--warm);stroke-width:2.6;stroke-linecap:round"/><polygon points="98,153.9 95.0,165.6 87.2,159.3" style="fill:var(--warm)"/><line x1="56.0" y1="206.0" x2="117.1" y2="183.8" style="stroke:var(--ok);stroke-width:3;stroke-linecap:round"/><polygon points="127.4,180 118.8,188.5 115.4,179.1" style="fill:var(--ok)"/>
<line x1="127.4" y1="180.0" x2="127.4" y2="107.0" style="stroke:var(--hot);stroke-width:3;stroke-linecap:round"/><polygon points="127.4,96 132.4,107.0 122.4,107.0" style="fill:var(--hot)"/><polyline points="127.4,167.4 140.0,167.4 140.0,180.0" style="fill:none;stroke:var(--hot);stroke-width:1.4"/><polyline points="127.4,167.4 133.7,159.5 133.7,172.1" style="fill:none;stroke:var(--hot);stroke-width:1.4"/>
<circle cx="56.0" cy="206.0" r="3.5" style="fill:var(--ink)"/>
<circle cx="127.4" cy="96.0" r="6" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5"/>
<text x="137.4" y="100"  style="fill:var(--accent);font-size:14px;font-weight:600;font-style:italic">b</text><text x="134" y="226"  style="fill:var(--warm);font-size:14px;font-weight:600;font-style:italic">a₁</text><text x="106" y="155.9"  style="fill:var(--warm);font-size:14px;font-weight:600;font-style:italic">a₂</text><text x="137.4" y="200"  style="fill:var(--ok);font-size:14px;font-weight:600;font-style:italic">ŷ = Ax̂</text><text x="137.4" y="142"  style="fill:var(--hot);font-size:14px;font-weight:600;font-style:italic">b − Ax̂</text>
</svg></figure>
<p><b>De voorwaarde is nodig.</b> Stel dat \(A\hat x=\hat y\), met \(\hat y\) zoals in (2.45). Je weet dat \((b-A\hat x)\perp\mathcal D=\langle a_1,\ldots,a_n\rangle\). Daaruit volgt</p>
$$(a_i,\,b-A\hat x)=0\iff a_i^*(b-A\hat x)=0,\qquad i=1,\ldots,n.$$
<p>In matrixvorm zegt dat precies dat \(\hat x\) voldoet aan (2.46).</p>
<p><b>De voorwaarde is voldoende.</b> Je kan (2.46) schrijven als \(A^*(A\hat x-b)=0\). Dan staat \(A\hat x-b\) loodrecht op \(\mathcal D\). Uit de vorige twee stellingen volgt dat \(A\hat x=\hat y\).</p>`));
    add(root, tex`<div class="prose"><p>Vormen \(a_1,\ldots,a_n\) een basis van \(\mathcal D\), of, wat hetzelfde is, heeft \(A\) volle kolomrang, dan is \(A^*A\) inverteerbaar. Dan kan je de oplossing van (2.46) expliciet schrijven als</p>
$$\hat x=(A^*A)^{-1}A^*b=A^+b, \tag{2.47}$$
<p>en dus</p>
$$\hat y=A\hat x=A(A^*A)^{-1}A^*b.$$
<p>Dat klopt met (2.45) en (2.13). Heeft \(A\) geen volle rang, dan heeft (2.46) oneindig veel oplossingen. Daar komen we op terug bij de singuliere-waardenontbinding verderop.</p>
<p><b>Een klein voorbeeld.</b> Neem \(A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}\) en \(b=[1\ 2\ 3]^T\). De kolommen \(a_1\) en \(a_2\) van \(A\) spannen een vlak \(\mathcal D\) op. De figuur toont \(b\), de beste benadering \(\hat y\) in dat vlak en het residu, dat loodrecht op het vlak staat.</p></div>`);
    kkVoorbeeldFig(add(root, '<figure class="fig-plot"></figure>'));
    add(root, tex`<div class="prose">

<h2>Met een orthogonale basis</h2>
<p>Zijn de vectoren \(a_1,\ldots,a_n\) orthogonaal, dan is het normaalstelsel diagonaal. Dan is</p>
$$\hat x_j=\frac{a_j^*b}{a_j^*a_j},\qquad j=1,\ldots,n,$$
<p>en</p>
$$\hat y=\sum_{j=1}^{n}\frac{a_j^*b}{a_j^*a_j}\,a_j. \tag{2.48}$$
</div>`);
    kkOrthoFig(add(root, '<figure class="fig-plot"></figure>'));
    add(root, tex`<div class="prose">
<p>Die formules zag je al in les 1. Daar lag \(v\) in \(\mathcal D\), en gaven ze een exacte ontbinding van \(v\). Nu eis je niet dat \(b\) in \(\mathcal D\) ligt. Dezelfde formules, toegepast op \(b\), geven dan de beste benadering van \(b\) in de 2-norm.</p>
<p>Orthogonale basissen hebben nog een belangrijk voordeel. Breid je de ruimte uit met een extra basisvector, dan moet je in (2.48) enkel een term toevoegen. De andere coëfficiënten blijven dezelfde. Bij een scheve basis is dat niet zo, zoals het volgende voorbeeld toont.</p>

<h2>Voorbeeld 2.11, de ruimte uitbreiden</h2>
<p>Neem opnieuw Voorbeeld 2.1 met \(\eta=0.1\), en breid de twee basissen uit tot</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad a_2=\begin{bmatrix}1\\0.1\\0.1\end{bmatrix},\quad a_3=\begin{bmatrix}1\\0.1\\0.3\end{bmatrix}$$
<p>en</p>
$$q_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad q_2=\begin{bmatrix}0\\1/\sqrt2\\1/\sqrt2\end{bmatrix},\quad q_3=\begin{bmatrix}0\\1/\sqrt2\\-1/\sqrt2\end{bmatrix}.$$
<p>Merk op dat \(\langle a_1\rangle=\langle q_1\rangle\), \(\langle a_1,a_2\rangle=\langle q_1,q_2\rangle\) en \(\langle a_1,a_2,a_3\rangle=\langle q_1,q_2,q_3\rangle\). De basis \(q_1,q_2,q_3\) is een orthonormale basis van \(\mathbb{C}^3\). De basis \(a_1,a_2,a_3\) is scheef. Bereken de beste benadering van \(b=[1\ 1\ 2]^T\) in de ruimte \(\langle a_1,\ldots,a_i\rangle\), en schrijf ze in beide bases.</p>
$$\begin{aligned}P_{\langle a_1,\ldots,a_i\rangle}b&=c_1^{(i)}a_1+\cdots+c_i^{(i)}a_i\\&=d_1^{(i)}q_1+\cdots+d_i^{(i)}q_i,\qquad i\in\{1,2,3\}\end{aligned}$$
<p>De tabel geeft de resultaten. Dat is Tabel 2.2 van de cursus.</p></div>`);
    kkUitbreidFig(root);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Tabel 2.2, ontbindingen in scheve en orthogonale basis" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left"></th><th scope="col">\(P_{\langle a_1,\ldots,a_i\rangle}b\)</th><th scope="col">scheve basis</th><th scope="col">orthogonale basis</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(i=1\)</td><td>\((1,\,0,\,0)\)</td><td>\(c_1=1\)</td><td>\(d_1=1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(i=2\)</td><td>\((1,\,1.5,\,1.5)\)</td><td>\(c_1=-14,\ c_2=15\)</td><td>\(d_1=1,\ d_2=3/\sqrt2\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(i=3\)</td><td>\((1,\,1,\,2)\)</td><td>\(c_1=-9,\ c_2=5,\ c_3=5\)</td><td>\(d_1=1,\ d_2=3/\sqrt2,\ d_3=-1/\sqrt2\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>In de orthogonale basis komt er bij elke stap gewoon een coëfficiënt bij. De vorige blijven staan. In de scheve basis veranderen alle coëfficiënten bij elke uitbreiding, en ze worden groot met verschillende tekens.</p>

<h2>Oplossen via orthogonale transformaties</h2>
<p>Het normaalstelsel rechtstreeks oplossen vermijd je best, omdat \(\kappa(A^*A)=\kappa(A)^2\). Zie ook Tabel 2.1. Verderop kom je daarop terug. Eerst zie je andere methodes, met een unitaire transformatie.</p>
<p>Vertrek van de volledige QR-factorisatie \(A=QR\), met \(Q\in\mathbb{C}^{m\times m}\) unitair en \(R\in\mathbb{C}^{m\times n}\) een pseudo-driehoeksmatrix,</p>
$$R=\begin{bmatrix}\hat R\\0\end{bmatrix},$$
<p>met \(\hat R\) een \(n\times n\)-bovendriehoeksmatrix. Merk op dat \(\hat R\) inverteerbaar is als en slechts als \(A\) volle kolomrang heeft. Omdat een unitaire transformatie de 2-norm bewaart, is</p>
$$\begin{aligned}\|b-Ax\|_2&=\|b-QRx\|_2\\&=\|Q^*(b-QRx)\|_2=\|Q^*b-Rx\|_2.\end{aligned} \tag{2.49}$$
<p>Schrijf</p>
$$Q^*b=\begin{bmatrix}b_1\\b_2\end{bmatrix},$$
<p>met \(b_1\in\mathbb{C}^n\) en \(b_2\in\mathbb{C}^{m-n}\). Dan is</p>
$$\begin{aligned}\min_{x\in\mathbb{C}^n}\|b-Ax\|_2&=\min_{x\in\mathbb{C}^n}\left\|\begin{bmatrix}b_1\\b_2\end{bmatrix}-\begin{bmatrix}\hat R\\0\end{bmatrix}x\right\|_2\\&=\min_{x\in\mathbb{C}^n}\left\|\begin{bmatrix}b_1-\hat Rx\\b_2\end{bmatrix}\right\|_2.\end{aligned} \tag{2.50}$$
<p>Met de keuze van \(x\) kan je enkel de eerste \(n\) elementen van de laatste vector beïnvloeden. De laatste \(m-n\) liggen vast. Je vindt de kleinste-kwadratenoplossing \(\hat x\) dus door het driehoeksstelsel</p>
$$\hat Rx=b_1 \tag{2.51}$$
<p>op te lossen. Bovenop de QR-factorisatie van \(A\) kost dat \(\sim mn+O(n^2)\) elementaire bewerkingen. Het product \(Q^*b\) kost \(mn\), de terugsubstitutie \(O(n^2)\).</p>
<p><b>Opmerking 2.3.</b> In de afleiding, en vooral in (2.49), heb je de volledige QR-factorisatie gebruikt. Om \(b_1\) te berekenen, heb je wel enkel de eerste \(n\) kolommen van \(Q\) nodig. In een implementatie mag je dus een onvolledige QR-factorisatie \(A=\hat Q\hat R\) gebruiken.</p>
<p>Uit (2.50) volgt ook de kleinste fout, \(\min_x\|b-Ax\|_2=\|b_2\|_2\). In de toepassing van Voorbeeld 2.10 is \(\|b_2\|_2\) een maat voor de kwaliteit van de kleinste-kwadratenbenadering.</p>
<p><b>Opmerking 2.4.</b> Je kan de oplossing via QR en (2.51) ook zo lezen.</p>
<ol><li>Vervang de basis \(a_1,\ldots,a_n\) door een orthonormale basis \(q_1,\ldots,q_n\). Volgens (2.48) is de beste benadering van \(b\) dan \(\sum_{i=1}^{n}(q_i^*b)\,q_i\). Die coëfficiënten zijn coördinaten. Samen vormen ze de vector \(b_1\).</li>
<li>Reken die coördinaten terug om naar de basis \(a_1,\ldots,a_n\), door het stelsel (2.51) op te lossen.</li></ol>
<p><b>Een klein voorbeeld.</b> Zoek de rechte \(y=a+bt\) die het best past bij de punten \((0,1)\), \((1,2)\) en \((2,2)\). Dat geeft</p>
$$A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\qquad x=\begin{bmatrix}a\\b\end{bmatrix},\qquad b=\begin{bmatrix}1\\2\\2\end{bmatrix}.$$
<ol>
<li><b>Orthonormale basis.</b> Gram-Schmidt op de kolommen geeft <br> \(q_1=\tfrac1{\sqrt3}\begin{bmatrix}1\\1\\1\end{bmatrix}\) en \(q_2=\tfrac1{\sqrt2}\begin{bmatrix}-1\\0\\1\end{bmatrix}\), met \(\hat R=\begin{bmatrix}\sqrt3&\sqrt3\\0&\sqrt2\end{bmatrix}\).</li>
<li><b>Coördinaten van de benadering.</b> De coëfficiënten bij \(q_1\) en \(q_2\) zijn
$$b_1=\hat Q^Tb=\begin{bmatrix}q_1^T\\q_2^T\end{bmatrix}b=\begin{bmatrix}\tfrac1{\sqrt3}&\tfrac1{\sqrt3}&\tfrac1{\sqrt3}\\-\tfrac1{\sqrt2}&0&\tfrac1{\sqrt2}\end{bmatrix}\begin{bmatrix}1\\2\\2\end{bmatrix}=\begin{bmatrix}5/\sqrt3\\1/\sqrt2\end{bmatrix}.$$</li>
<li><b>Terug naar de basis \(a_1,a_2\).</b> Los \(\hat Rx=b_1\) op met terugsubstitutie <br> \(\begin{bmatrix}\sqrt3&\sqrt3\\0&\sqrt2\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}5/\sqrt3\\1/\sqrt2\end{bmatrix}\). <br> Dit geeft \(b=\tfrac12\) en \(a=\tfrac76\). De rechte is dus \(y=\tfrac76+\tfrac12t\).</li>
</ol></div>`);
    kkRechteFig(root);
    add(root, tex`<div class="prose">

<h2>Via de singuliere-waardenontbinding</h2>
<p>De QR-factorisatie bepaalt een orthogonale basis van de kolomruimte van \(A\). Is \(A\) zeer slecht geconditioneerd, dan kan het om stabiliteitsredenen beter zijn om de singuliere-waardenontbinding te gebruiken. Die geeft een orthogonale basis van zowel de kolomruimte als de rijruimte. Je betaalt daarvoor met veel meer rekenwerk. Vertrek van \(A=U\Sigma V^*\), met \(U\in\mathbb{C}^{m\times m}\) en \(V\in\mathbb{C}^{n\times n}\) unitair. Dan is</p>
$$\|Ax-b\|_2=\|(U\Sigma V^*)x-b\|_2=\|\Sigma V^*x-U^*b\|_2=\|\Sigma y-\hat b\|_2,$$
<p>met \(y=V^*x\) en \(\hat b=U^*b:=[\hat b_1\ \cdots\ \hat b_m]^T\). Heeft \(A\) volle kolomrang, dan is de kleinste-kwadratenoplossing</p>
$$\hat y_i=\frac{\hat b_i}{\sigma_i},\qquad i=1,\ldots,n.$$
<p>Daarna is \(\hat x=V\hat y\).</p>
<p><b>Opmerking 2.5.</b> Heeft \(A\) rang \(r\lt n\), dan zijn de laatste \(n-r\) singuliere waarden nul.</p>
$$\|\Sigma y-\hat b\|_2=\left\|\begin{bmatrix}\sigma_1&&&&\\&\ddots&&&\\&&\sigma_r&&\\&&&0&\\&&&&\ddots\end{bmatrix}\begin{bmatrix}y_1\\\vdots\\y_n\end{bmatrix}-\begin{bmatrix}\hat b_1\\\vdots\\\hat b_m\end{bmatrix}\right\|_2$$
<p>Nu zijn er oneindig veel oplossingen die \(\|Ax-b\|_2=\|\Sigma y-\hat b\|_2\) minimaal maken, namelijk</p>
$$y_1=\frac{\hat b_1}{\sigma_1},\ \ldots,\ y_r=\frac{\hat b_r}{\sigma_r},\qquad y_{r+1}\in\mathbb{C},\ \ldots,\ y_n\in\mathbb{C}.$$
<p>De oplossing met \(y_{r+1}=\cdots=y_n=0\) heeft de kleinste 2-norm. In de praktijk verschijnen door afrondingsfouten meestal toch kleine singuliere waarden die niet nul zijn. Interpreteer je die niet expliciet als verstoorde nullen, dan krijg je numerieke problemen, want \(1/\sigma_i\) is dan voor \(i\gt r\) zeer groot. Een drempelwaarde kiezen is niet evident. Ken je in een toepassing de rang van \(A\) vooraf, dan weet je wel welke singuliere waarden je als nul moet beschouwen.</p>

<h2>Conditie van het benaderingsprobleem</h2>
<p>Stel dat \(A\) of \(b\) een kleine relatieve fout bevat. Hoe groot wordt dan de relatieve fout op de beste benadering \(\hat y\in\mathcal D\) en op de kleinste-kwadratenoplossing \(\hat x\), gemeten in de 2-norm? Het antwoord hangt af van twee getallen,</p>
$$\theta=\arccos\Bigl(\frac{\|\hat y\|_2}{\|b\|_2}\Bigr),\qquad\eta=\frac{\|A\|_2\|\hat x\|_2}{\|A\hat x\|_2}.$$
<ul>
<li>\(\theta\) is de hoek tussen \(b\) en de deelruimte \(\mathcal D\), want \(\cos\theta=\|\hat y\|_2/\|b\|_2\). In \(\mathbb{R}^n\) is het de hoek tussen \(b\) en zijn projectie \(\hat y\). Is \(\theta\) klein, dan ligt \(b\) bijna in \(\mathcal D\). Is \(\theta\) bijna \(90^\circ\), dan staat \(b\) bijna loodrecht op \(\mathcal D\) en is \(\hat y\) klein tegenover \(b\).</li>
<li>\(\eta\in[1,\kappa(A)]\) vergelijkt hoe sterk \(A\) de vector \(\hat x\) uitrekt met de maximale uitrekking \(\|A\|_2=\max_x\|Ax\|_2/\|x\|_2\). Hoe groter \(\eta\), hoe kleiner \(\|A\hat x\|_2/\|\hat x\|_2\) is tegenover dat maximum.</li>
</ul>
<p>We noteren conditiegetallen met de letter \(K\). Het subscript is de invoer die je verstoort, het superscript de uitvoer die je bekijkt. Zo is \(K_b^{\hat x}\) de gevoeligheid van \(\hat x\) voor fouten op \(b\).</p>
<p><b>Verstoring op \(b\).</b> Volgens (2.45) is \(\hat y=P_{\mathcal D}b\), en volgens (2.47) is \(\hat x=A^+b\). Beide zijn een matrix-vectorproduct in \(b\). Uitdrukking (B.1) voor het conditiegetal van zo'n product geeft eerst</p>
$$K_b^{\hat y}=\|P_{\mathcal D}\|_2\frac{\|b\|_2}{\|P_{\mathcal D}b\|_2}=\frac{\|b\|_2}{\|\hat y\|_2}=\frac1{\cos\theta},$$
<p>want een orthogonale projector heeft \(\|P_{\mathcal D}\|_2=1\). Op dezelfde manier vind je voor \(\hat x\)</p>
$$K_b^{\hat x}=\|A^+\|_2\frac{\|b\|_2}{\|\hat x\|_2}=\kappa(A)\frac{\|b\|_2}{\|A\|_2\|\hat x\|_2}=\frac{\kappa(A)}{\eta\cos\theta}.$$
<p><b>Verstoring op \(A\).</b> Dat is moeilijker, omdat \(\hat y\) en \(\hat x\) niet lineair van \(A\) afhangen. Hoofdstuk 18 van [TB97] leidt af dat</p>
$$K_A^{\hat y}\le\frac{\kappa(A)}{\cos\theta},\qquad K_A^{\hat x}\le\kappa(A)+\frac{\kappa(A)^2\tan\theta}{\eta}. \tag{2.52}$$
<p><b>Wat je eruit leest.</b></p>
<ul>
<li>Net als bij lineaire stelsels, waar \(m=n\), speelt \(\kappa(A)\) een grote rol. Een slecht geconditioneerde \(A\) versterkt fouten.</li>
<li>Voor \(\theta\to90^\circ\) gaat \(\cos\theta\to0\). Dan is \(\hat y=P_{\mathcal D}b\) bijna de nulvector, en een kleine absolute fout is groot tegenover \(\hat y\). Relatieve fouten op \(b\) en op \(A\) worden sterk opgeblazen. Dat zie je aan de factoren \(1/\cos\theta\) en \(\tan\theta\).</li>
<li>Is \(\theta\) klein, dan is \(\tan\theta\) klein en blijft \(K_A^{\hat x}\) van de orde \(\kappa(A)\). Zodra \(\theta\) niet klein is, komt \(\kappa(A)^2\) in het spel. Een grote \(\eta\) werkt dat deels tegen.</li>
</ul></div>`);
    kkHoekFig(add(root, '<figure class="fig-plot"></figure>'));
    add(root, tex`<div class="prose">

<h2>Stabiliteit, QR tegenover het normaalstelsel</h2>
<p>De algoritmes via QR en via de singuliere-waardenontbinding zijn achterwaarts stabiel, op voorwaarde dat je de factorisaties met een achterwaarts stabiel algoritme berekent. Dan geven de conditiegetallen hierboven, vermenigvuldigd met de machineprecisie \(\epsilon_{\text{mach}}\), een zeer goede indicatie van de fout die je mag verwachten op \(\hat x\) en \(\hat y\).</p>
<p>Vergelijk met een algoritme dat het normaalstelsel gebruikt. Je vormt eerst \(A^*A\) en lost dan (2.46) op. Neem voor die laatste stap een achterwaarts stabiel algoritme, bijvoorbeeld met de Cholesky-factorisatie. Dan is de berekende oplossing \(\tilde x\) de exacte oplossing van een verstoord probleem</p>
$$(A^*A+\delta A)\,\tilde x=A^*b+\delta b,$$
<p>met \(\|\delta A\|_2/\|A^*A\|_2=O(\epsilon_{\text{mach}})\) en \(\|\delta b\|_2/\|A^*b\|_2=O(\epsilon_{\text{mach}})\). Je verwacht dan een fout van grootte-orde</p>
$$\frac{\|\tilde x-\hat x\|_2}{\|\hat x\|_2}=O\bigl(\kappa(A^*A)\,\epsilon_{\text{mach}}\bigr), \tag{2.53}$$
<p>met \(\kappa(A^*A)=\kappa(A)^2\). Bovendien zitten er al fouten op de matrix van het stelsel, door het uitrekenen van \(A^*A\) in de eerste stap.</p>
<p>Vergelijk (2.53) met de conditiegetallen. Een algoritme met het normaalstelsel is niet achterwaarts stabiel. Enkel in speciale gevallen gaat het goed, als \(\kappa(A)\) klein is of als \(\tan\theta/\eta\) groot genoeg is. Bij het vereffenen van meetgegevens uit Voorbeeld 2.10 betekent een goede fit dat \(\theta\) klein is. Dan is de term met \(\kappa(A)^2\) in (2.52) meestal niet dominant, en verliest het normaalstelsel echt nauwkeurigheid tegenover QR. Een voorbeeld in getallen. Met \(\kappa(A)\approx10^8\) en \(\epsilon_{\text{mach}}\approx10^{-16}\) is de fout via QR typisch \(10^{-8}\), maar via het normaalstelsel typisch \(1\). Dan is er geen enkel juist cijfer meer over.</p></div>`);




    ui.quiz(root, { q: 'Je lost een kleinste-kwadratenprobleem op met \\(\\kappa(A)=10^6\\) en een goede fit (\\(\\theta\\approx0\\)). Hoeveel juiste cijfers mag je ongeveer verwachten via het normaalstelsel?',
      opts: ['Ongeveer 10', 'Ongeveer 4', 'Ongeveer 16'], correct: 1,
      why: 'Het normaalstelsel heeft \\(\\kappa(A^TA)=\\kappa(A)^2=10^{12}\\), dus de fout is van de orde \\(10^{12}\\cdot10^{-16}=10^{-4}\\). Dat zijn ongeveer vier juiste cijfers. Via QR is het \\(10^6\\cdot10^{-16}=10^{-10}\\), dus ongeveer tien.' });
  },
});
