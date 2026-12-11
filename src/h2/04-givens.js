/* =====================================================================
   Hoofdstuk 2 · stap 4: QR met Givens-rotaties (§2.3.3)
   ===================================================================== */
/* Eén Givens-rotatie als de wijzer van een klok: x is de wijzer, Gᵀ draait hem naar 3 uur (positieve x₁-as) */
const givensVlakFig = (fig) => {
  fig.innerHTML = `<div class="controls"><button type="button" class="gv-play">▶ draai naar 3 uur</button><button type="button" class="gv-reset">beginstand</button></div>
<svg viewBox="0 0 340 320" width="100%" style="display:block;max-height:380px;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="klok met wijzer x die in wijzerzin naar 3 uur draait"></svg>
<div class="gv-num" style="font-size:15px;font-variant-numeric:tabular-nums;text-align:center;margin-top:4px"></div>
<style>.gv-grid{display:grid;grid-template-columns:repeat(6,auto);justify-content:center;align-items:center;gap:6px 6px;margin:6px 0 8px}.gv-m{display:inline-grid;justify-self:stretch;grid-template-columns:repeat(var(--c,1),auto);gap:2px 10px;padding:3px 7px;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:5px;text-align:right}.gv-m[data-c="2"]{--c:2}.gv-m>span{text-align:right}.gv-l{font-weight:600;text-align:right}.gv-eq{margin:0 2px}</style>`;
  fig.querySelectorAll("button").forEach((b) => {
    b.style.cssText =
      "height:30px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px;margin-right:6px";
  });
  const svg = fig.querySelector("svg"),
    num = fig.querySelector(".gv-num");
  const S = 25,
    OX = 170,
    OY = 160,
    RMAX = 5;
  const X = (u) => OX + S * u,
    Y = (v) => OY - S * v;
  const START = [3, 4]; // lengte 5
  let x = START.slice(),
    t = 0,
    anim = null,
    drag = false;
  const f = (v, d) =>
    (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v)
      .toFixed(d)
      .replace("-", "−")
      .replace(".", ",");
  const arrow = (p, col, w) => {
    const px = X(p[0]),
      py = Y(p[1]),
      g = Math.atan2(py - OY, px - OX),
      L = 12,
      h = 5.5,
      len = Math.hypot(px - OX, py - OY);
    if (len < L + 2) return "";
    const bx = px - L * Math.cos(g),
      by = py - L * Math.sin(g);
    return `<line x1="${OX}" y1="${OY}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${col}"/>`;
  };
  const pt = (r, a) =>
    `${(OX + r * Math.cos(a)).toFixed(1)},${(OY - r * Math.sin(a)).toFixed(1)}`;
  const arc = (r, a, b) =>
    `M${pt(r, a)} A${r},${r} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 0 : 1} ${pt(r, b)}`;
  const lab = (r, a, txt, col, size = 15, extra = "") =>
    `<text x="${OX + r * Math.cos(a)}" y="${OY - r * Math.sin(a) + size / 3}" text-anchor="middle" style="fill:${col};font-size:${size}px;${extra}">${txt}</text>`;
  const draw = () => {
    const r = Math.hypot(...x),
      th = Math.atan2(x[1], x[0]),
      R0 = S * r,
      cur = th * (1 - t),
      done = t >= 1,
      moving = t > 0 && !done;
    let g = "";
    // wijzerplaat: straal = lengte van de wijzer
    g += `<circle cx="${OX}" cy="${OY}" r="${R0}" style="fill:color-mix(in srgb, var(--accent) 5%, transparent);stroke:var(--muted);stroke-width:1.4"/>`;
    for (let h = 0; h < 12; h++) {
      const a = (h * Math.PI) / 6,
        big = h % 3 === 0,
        l = big ? 9 : 5;
      g += `<line x1="${OX + R0 * Math.cos(a)}" y1="${OY - R0 * Math.sin(a)}" x2="${OX + (R0 - l) * Math.cos(a)}" y2="${OY - (R0 - l) * Math.sin(a)}" style="stroke:var(--muted);stroke-width:${big ? 2 : 1.2}"/>`;
    }
    [
      [0, "3 uur"],
      [1, "12"],
      [2, "9"],
      [3, "6"],
    ].forEach(([q, txt]) => {
      g += lab(
        R0 + (q === 0 ? 24 : 13),
        (q * Math.PI) / 2,
        txt,
        q === 0 ? "var(--ok)" : "var(--muted)",
        13,
        q === 0 ? "font-weight:600" : "",
      );
    });
    // x₁ en x₂ van de wijzer (enkel vóór het draaien)
    if (t === 0) {
      g += `<line x1="${X(x[0])}" y1="${Y(x[1])}" x2="${X(x[0])}" y2="${OY}" style="stroke:var(--accent);stroke-width:1.4;stroke-dasharray:4 3"/><line x1="${OX}" y1="${OY}" x2="${X(x[0])}" y2="${OY}" style="stroke:var(--accent);stroke-width:1.4;stroke-dasharray:4 3"/>`;
      if (Math.abs(x[0]) >= 1)
        g += `<text x="${X(x[0] / 2)}" y="${OY + (x[1] >= 0 ? 17 : -7)}" text-anchor="middle" style="fill:var(--accent);font-size:13px;font-style:italic">x₁</text>`;
      if (Math.abs(x[1]) >= 1)
        g += `<text x="${X(x[0]) + (x[0] >= 0 ? 6 : -6)}" y="${Y(x[1] / 2) + 4}" text-anchor="${x[0] >= 0 ? "start" : "end"}" style="fill:var(--accent);font-size:13px;font-style:italic">x₂</text>`;
    }
    // hoek θ tussen 3 uur en x
    if (Math.abs(th) > 0.02) {
      const rr = Math.min(30, R0 - 16);
      g +=
        `<path d="${arc(rr, 0, th)}" style="fill:none;stroke:var(--accent);stroke-width:1.8"/>` +
        lab(rr + 12, th / 2, "θ", "var(--accent)", 15, "font-style:italic");
    }
    // het spoor van de draaiing
    if (t > 0 && Math.abs(th - cur) > 0.03) {
      g += `<path d="${arc(R0, th, cur)}" style="fill:none;stroke:var(--warm);stroke-width:3"/>`;
      if (done)
        g += lab(R0 + 16, th / 2, "Gᵀ", "var(--warm)", 14, "font-weight:600");
    }
    // de wijzer x (vaag zodra hij gedraaid is) en de gedraaide wijzer
    g += `<g style="opacity:${t > 0 ? 0.35 : 1}">${arrow(x, "var(--accent)", 3)}</g>`;
    if (t > 0)
      g += arrow(
        [r * Math.cos(cur), r * Math.sin(cur)],
        done ? "var(--ok)" : "var(--warm)",
        3.5,
      );
    if (done)
      g += `<text x="${X(r) - 4}" y="${OY - 9}" text-anchor="end" style="fill:var(--ok);font-size:15px;font-weight:600">Gᵀx</text>`;
    g += `<circle cx="${OX}" cy="${OY}" r="4.5" style="fill:var(--ink)"/>`;
    // greep op de punt van x
    const nx = x[0] / r,
      ny = x[1] / r;
    g += `<text x="${X(x[0]) + 19 * nx}" y="${Y(x[1]) - 19 * ny + 6}" text-anchor="middle" style="fill:var(--accent);font-size:17px;font-weight:600;font-style:italic;pointer-events:none">x</text>`;
    g += `<circle cx="${X(x[0])}" cy="${Y(x[1])}" r="7" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5;cursor:grab" data-k="x"/><circle cx="${X(x[0])}" cy="${Y(x[1])}" r="22" style="fill:transparent;cursor:grab" data-k="x"/>`;
    svg.innerHTML = g;
    const c = x[0] / r,
      sn = x[1] / r,
      v = (q) => f(q, 2);
    const M = (rows, col, w) =>
      `<span class="gv-m" style="color:${col}">${rows.map((rw) => rw.map((z) => `<span style="min-width:${w}ch">${z}</span>`).join("")).join("")}</span>`.replace(
        'class="gv-m"',
        `class="gv-m" data-c="${rows[0].length}"`,
      );
    const eq = '<span class="gv-eq">=</span>';
    num.innerHTML = `<div class="gv-grid"><span class="gv-l"><i style="color:var(--warm)">Gᵀ</i><i style="color:var(--accent)">x</i></span>${eq}${M(
      [
        ["c", "s"],
        ["−s", "c"],
      ],
      "var(--warm)",
      5,
    )}${M([["x₁"], ["x₂"]], "var(--accent)", 5)}${eq}${M([["‖x‖₂"], ["0"]], "var(--ok)", 4)}
<span></span>${eq}${M(
      [
        [v(c), v(sn)],
        [v(-sn), v(c)],
      ],
      "var(--warm)",
      5,
    )}${M([[v(x[0])], [v(x[1])]], "var(--accent)", 5)}${eq}${M([[v(c * x[0] + sn * x[1])], [v(-sn * x[0] + c * x[1])]], "var(--ok)", 4)}</div>
<div style="color:var(--muted);font-size:13px;line-height:1.6"></div>`;
  };
  const stop = () => {
    if (anim) cancelAnimationFrame(anim);
    anim = null;
  };
  const play = () => {
    stop();
    const t0 = performance.now(),
      T = 700 + (1100 * Math.abs(Math.atan2(x[1], x[0]))) / Math.PI;
    const step = (now) => {
      const u = Math.min(1, (now - t0) / T);
      t = u < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * u) : 1;
      draw();
      anim = u < 1 ? requestAnimationFrame(step) : null;
    };
    t = 0;
    draw();
    anim = requestAnimationFrame(step);
  };
  // de wijzer heeft een vaste lengte 5; enkel de hoek verandert (hele graden, of een punt met gehele coördinaten als je er dichtbij bent)
  const NICE = [
    [5, 0],
    [4, 3],
    [3, 4],
    [0, 5],
    [-3, 4],
    [-4, 3],
    [-5, 0],
    [-4, -3],
    [-3, -4],
    [0, -5],
    [3, -4],
    [4, -3],
  ];
  const toWorld = (e) => {
    const p = svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    const a = Math.atan2(OY - q.y, q.x - OX);
    for (const v of NICE) {
      const d = Math.atan2(v[1], v[0]) - a;
      if (Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) < 0.035)
        return v.slice();
    }
    const deg = (Math.round((a * 180) / Math.PI) * Math.PI) / 180;
    return [RMAX * Math.cos(deg), RMAX * Math.sin(deg)];
  };
  svg.addEventListener("pointerdown", (e) => {
    stop();
    drag = true;
    t = 0;
    x = toWorld(e);
    draw();
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = toWorld(e);
    if (Math.abs(p[0] - x[0]) + Math.abs(p[1] - x[1]) > 1e-9) {
      x = p;
      draw();
    }
  });
  const end = () => {
    if (drag) {
      drag = false;
      setTimeout(play, 250);
    }
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  fig.querySelector(".gv-play").addEventListener("click", play);
  fig.querySelector(".gv-reset").addEventListener("click", () => {
    stop();
    x = START.slice();
    t = 0;
    draw();
  });
  draw();
  // de eerste keer in beeld draait de wijzer vanzelf
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          setTimeout(() => {
            if (t === 0 && !drag) play();
          }, 600);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(svg);
  }
};

/* Kleine draaifiguur: vectoren draaien samen over een hoek (wijzerzin als ang > 0), met spoor en vage beginstand */
const givensDraaiFig = (fig, o) => {
  const { vecs, S, box, knoppen } = o; // box = [xmin, xmax, ymin, ymax] in wereldcoördinaten
  const W = (box[1] - box[0]) * S, H = (box[3] - box[2]) * S;
  const X = (u) => (u - box[0]) * S, Y = (v) => (box[3] - v) * S;
  fig.innerHTML = `<div class="controls">${knoppen.map((k, i) => `<button type="button" data-i="${i}">▶ ${k.label}</button>`).join("")}</div>
<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-width:${Math.round(W * 1.15)}px;max-height:300px;margin:0 auto;overflow:hidden" role="img" aria-label="${o.aria}"></svg>`;
  fig.querySelectorAll("button").forEach((b) => { b.style.cssText = "height:30px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px;margin-right:6px"; });
  const svg = fig.querySelector("svg");
  const rot = (p, a) => [Math.cos(a) * p[0] + Math.sin(a) * p[1], -Math.sin(a) * p[0] + Math.cos(a) * p[1]]; // over a in wijzerzin
  const arrow = (p, col, w) => {
    const px = X(p[0]), py = Y(p[1]), ox = X(0), oy = Y(0), g = Math.atan2(py - oy, px - ox), L = 11, h = 5;
    if (Math.hypot(px - ox, py - oy) < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${col}"/>`;
  };
  const arcPath = (p, a) => { // spoor van p bij draaien over a (wijzerzin)
    const r = Math.hypot(...p) * S, a0 = Math.atan2(p[1], p[0]), a1 = a0 - a, pt = (t) => `${(X(0) + r * Math.cos(t)).toFixed(1)},${(Y(0) - r * Math.sin(t)).toFixed(1)}`;
    return `M${pt(a0)} A${r},${r} 0 ${Math.abs(a) > Math.PI ? 1 : 0} ${a > 0 ? 1 : 0} ${pt(a1)}`;
  };
  const txt = (p, s, col, dx = 0, dy = 0, anchor = "middle") => `<text x="${X(p[0]) + dx}" y="${Y(p[1]) + dy}" text-anchor="${anchor}" style="fill:${col};font-size:15px;font-weight:600">${s}</text>`;
  let cur = null, t = 0, anim = null;
  const draw = () => {
    let g = "";
    g += `<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" style="stroke:var(--line);stroke-width:1.2"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" style="stroke:var(--line);stroke-width:1.2"/>`;
    if (o.extra) g += o.extra({ X, Y, S });
    const k = cur === null ? null : knoppen[cur], a = k ? k.ang * t : 0, done = k && t >= 1;
    vecs.forEach((v) => {
      if (k && Math.abs(a) > 0.01) g += `<path d="${arcPath(v.p, a)}" style="fill:none;stroke:var(--warm);stroke-width:2.2"/>`;
      g += `<g style="opacity:${k ? 0.35 : 1}">${arrow(v.p, v.col, 3)}</g>` + txt(v.p, v.name, v.col, ...v.lab);
      if (k) { const q = rot(v.p, a); g += arrow(q, done ? "var(--ok)" : "var(--warm)", 3.2); if (done) g += txt(q, k.res(v), "var(--ok)", ...(k.lab ? k.lab(v) : v.labNa)); }
    });
    svg.innerHTML = g;
    fig.querySelectorAll("button").forEach((b, i) => { b.style.background = i === cur ? "var(--ink)" : "var(--surface)"; b.style.color = i === cur ? "var(--surface)" : "var(--ink)"; });
  };
  const play = (i) => {
    if (anim) cancelAnimationFrame(anim);
    cur = i; const t0 = performance.now(), T = 600 + 900 * Math.abs(knoppen[i].ang) / Math.PI;
    const step = (now) => { const u = Math.min(1, (now - t0) / T); t = u < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * u) : 1; draw(); anim = u < 1 ? requestAnimationFrame(step) : null; };
    t = 0; anim = requestAnimationFrame(step);
  };
  fig.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) play(+b.dataset.i); });
  draw();
  if (window.IntersectionObserver) { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(() => { if (cur === null) play(0); }, 600); } }, { threshold: 0.6 }); io.observe(svg); }
};

/* Eén Givens-rotatie op een matrix: klik het element (j,k) dat nul moet worden, kies rij i */
const givensNulFig = (fig) => {
  const A = [[1, -2, 3], [1, -3, 5], [2, 3, 1], [-3, 4, 2]], m = A.length, n = A[0].length;
  let j = 3, k = 0, i = 2;
  fig.classList.add("gn-hint");
  fig.innerHTML = `<div class="controls gn-ctl" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"></div><div class="gn-out"></div>
<style>.gn-wrap{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 14px;margin:8px 0}.gn-m{display:inline-grid;gap:2px;padding:4px 6px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums}.gn-m>span{min-width:4.6ch;padding:3px 6px;text-align:right;border-radius:5px;font-size:15px}.gn-m button{all:unset;cursor:pointer;min-width:4.6ch;padding:3px 6px;text-align:right;border-radius:5px;font-size:15px}.gn-m button:focus-visible{outline:2px solid var(--accent)}.gn-m button:hover{box-shadow:inset 0 0 0 2px var(--hot)!important}.gn-hint .gn-m button{animation:gn-puls 1.6s ease-in-out infinite}@keyframes gn-puls{0%,100%{outline:2px solid transparent;outline-offset:-2px}50%{outline:2px solid color-mix(in srgb, var(--hot) 55%, transparent);outline-offset:-2px}}@media (prefers-reduced-motion:reduce){.gn-hint .gn-m button{animation:none;outline:1px dashed var(--hot)}}.gn-rcs{white-space:normal!important;margin-bottom:6px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px 18px}.gn-rcs>span{white-space:nowrap}.gn-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.2;font-size:13px}.gn-fr>span:first-child{border-bottom:1px solid currentColor;padding:0 2px}.gn-eq{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 8px;white-space:normal!important}.gn-grp{display:inline-flex;align-items:flex-start;gap:6px}.gn-grp>span:first-child:not(.gn-blk){margin-top:18px}.gn-blk{display:inline-flex;flex-direction:column;align-items:center}.gn-lab{font-size:12px;color:var(--muted);line-height:1.3;margin-top:2px}.gn-s>span{font-size:14px!important;min-width:4ch!important;padding:2px 5px!important}.gn-cap{font-size:13px;color:var(--muted);text-align:center;margin-top:4px}.gn-arr{flex:none}.gn-cs{display:inline-grid;grid-template-columns:auto auto;gap:0 4px}.gn-g{display:inline-grid;justify-items:end}.gn-g>*{grid-area:1/1}.gn-g>i{visibility:hidden;font-style:normal;font-weight:700}.gn-pijl::after{content:"→"}.gn-info{text-align:center;font-size:14px;line-height:1.9;font-variant-numeric:tabular-nums}.gn-info>div{white-space:nowrap}@media (max-width:600px){.gn-wrap{flex-direction:column}.gn-pijl::after{content:"↓"}}</style>`;
  const ctl = fig.querySelector(".gn-ctl"), out = fig.querySelector(".gn-out");
  const f = (v) => (Math.abs(v) < 5e-5 ? "0" : Number.isInteger(v) ? String(v) : v.toFixed(4)).replace("-", "−");
  // onzichtbare plaatshouder met het breedst mogelijke getal (vet), zodat een cel nooit van breedte verandert
  const gh = (v) => `<span class="gn-g"><i aria-hidden="true">−0.0000</i><span>${v}</span></span>`;
  const tint = (col, p) => `background:color-mix(in srgb, ${col} ${p}%, transparent)`;
  const draw = () => {
    const a = A[i][k], b = A[j][k], r = Math.hypot(a, b), c = a / r, s = b / r;
    const B = A.map((row) => row.slice());
    for (let q = 0; q < n; q++) { B[i][q] = c * A[i][q] + s * A[j][q]; B[j][q] = -s * A[i][q] + c * A[j][q]; }
    const sq = (v, col) => `<span style="color:${col}">${v < 0 ? `(${f(v)})` : f(v)}</span>²`;
    const blk = (M, st) => `<span class="gn-m gn-s" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((row, p) => row.map((z, q) => `<span style="${st(p, q)}">${f(z)}</span>`).join("")).join("")}</span>`;
    const cell = (M, p, q, klik) => {
      let st = p === i ? tint("var(--accent)", 16) : p === j ? tint("var(--warm)", 18) : "color:var(--muted)";
      if (p === j && q === k) st += klik ? ";box-shadow:inset 0 0 0 2px var(--hot)" : ";box-shadow:inset 0 0 0 2px var(--ok);color:var(--ok);font-weight:700";
      if (p === i && q === k) st += ";font-weight:700";
      return klik ? `<button type="button" data-p="${p}" data-q="${q}" style="${st}" aria-label="maak element (${p + 1},${q + 1}) nul">${gh(f(M[p][q]))}</button>` : `<span style="${st}">${gh(f(M[p][q]))}</span>`;
    };
    const mat = (M, klik) => `<div class="gn-m" style="grid-template-columns:repeat(${n},auto)">${M.map((row, p) => row.map((_, q) => cell(M, p, q, klik)).join("")).join("")}</div>`;
    out.innerHTML = `<div class="gn-wrap"><div>${mat(A, true)}<div class="gn-cap">A</div></div>
<div class="gn-arr" style="text-align:center;font-size:15px;color:var(--warm);font-weight:600">G<sub>${i + 1},${j + 1}</sub>* <span class="gn-pijl"></span><div style="font-size:12px;font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums;line-height:1.5"><span class="gn-cs"><span>c =</span>${gh(f(c))}<span>s =</span>${gh(f(s))}</span></div></div>
<div>${mat(B, false)}<div class="gn-cap">G<sub>${i + 1},${j + 1}</sub>*A</div></div></div>
`;
    ctl.innerHTML = `<span style="font-size:14px">samen met rij i =</span>` + A.map((_, p) => p === j ? "" : `<button type="button" data-i="${p}" style="min-width:36px;height:30px;border-radius:7px;border:1px solid ${p === i ? "var(--ink)" : "var(--line)"};background:${p === i ? "var(--ink)" : "var(--surface)"};color:${p === i ? "var(--surface)" : "var(--ink)"};font:inherit;font-size:13px;cursor:pointer" aria-pressed="${p === i}">${p + 1}</button>`).join("");
  };
  fig.addEventListener("click", (e) => {
    const c = e.target.closest("button[data-p]"), b = e.target.closest("button[data-i]");
    if (c) { fig.classList.remove("gn-hint"); j = +c.dataset.p; k = +c.dataset.q; if (i === j) i = j > 0 ? j - 1 : 1; if (A[i][k] === 0 && A[j][k] === 0) return; draw(); }
    if (b) { i = +b.dataset.i; draw(); }
  });
  draw();
};

/* Wanneer zijn |λ| en arg λ echt een schaalfactor en een draaihoek? Zes 2×2-matrices naast elkaar:
   links wat A met x doet, rechts de draaihoek en de rekfactor voor elke richting van x. */
const eigSchaalFig = (root) => {
  const PRE = [
    { k: "rot", t: "rotatie 90°", A: [[0, -1], [1, 0]] },
    { k: "drs", t: "draaien en rekken", A: [[1, -0.5], [0.5, 1]] },
    { k: "sch", t: "complex, andere vorm", A: [[0.5, -1.5], [0.5, 0.5]] },
    { k: "ree", t: "reëel", A: [[1.25, 0.75], [0.75, 1.25]] },
    { k: "neg", t: "negatief", A: [[-1.2, 0], [0, 0.6]] },
    { k: "shf", t: "schuifmatrix", A: [[1, 1], [0, 1]] },
  ];
  const f = (v, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace("-", "−").replace(".", ",");
  const g0 = (v) => f(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? 1 : 2);
  const deg = (r) => (r * 180) / Math.PI;
  const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; };
  const mul = (A, x) => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
  const eig = (A) => {
    const t = A[0][0] + A[1][1], d = A[0][0] * A[1][1] - A[0][1] * A[1][0], D = t * t / 4 - d;
    if (D < -1e-12) return { c: true, re: t / 2, im: Math.sqrt(-D) };
    const s = Math.sqrt(Math.max(0, D)), ls = [t / 2 + s, t / 2 - s];
    const vec = (l) => { const a = A[0][0] - l, b = A[0][1], c = A[1][0], e = A[1][1] - l; const v = Math.hypot(a, b) > Math.hypot(c, e) ? [-b, a] : [-e, c]; const n = Math.hypot(...v); return n < 1e-12 ? null : [v[0] / n, v[1] / n]; };
    return { c: false, ls, vs: ls.map(vec), dub: Math.abs(s) < 1e-9 };
  };

  const BTN = "height:28px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:13px;cursor:pointer;padding:0 10px";
  const stat = (t, cls) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:8px 12px"><div style="font-size:12px;color:var(--muted)">${t}</div><b class="${cls}" style="font-size:17px;font-variant-numeric:tabular-nums"></b></div>`;
  root.insertAdjacentHTML("beforeend", `<figure class="fig-plot es-fig" style="margin-left:0">
<div class="controls"><div role="group" aria-label="kies de matrix A" style="display:flex;gap:4px;flex-wrap:wrap">${PRE.map((p, i) => `<button type="button" data-i="${i}" style="${BTN}">${p.t}</button>`).join("")}</div></div>
<div class="es-top"></div>
<div class="es-grid"><svg class="es-svg" viewBox="0 0 300 300" width="100%" style="touch-action:none;user-select:none" role="img" aria-label="sleepbare x, Ax en het beeld van de eenheidscirkel"></svg><div class="es-plots"></div></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px">${stat("deze x: hoek, factor", "es-k1")}${stat("gemiddeld over 60 stappen", "es-k2")}${stat("uit λ: arg λ, |λ|", "es-k3")}${stat("schaal en hoek exact?", "es-k4")}</div>
<style>.es-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:6px 14px;align-items:start}.es-svg{display:block;max-width:330px;margin:0 auto}.es-plots .plot-box{margin:0}.es-cap{font-size:13px;font-weight:600;margin:2px 0 -4px 58px}
.es-top{display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;margin:4px 0;font-variant-numeric:tabular-nums}.es-m{display:inline-grid;grid-template-columns:auto auto;gap:1px 10px;padding:2px 7px;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:5px;text-align:right;vertical-align:middle}
@media (max-width:640px){.es-grid{grid-template-columns:1fr}.es-svg{max-width:280px}}</style></figure>`);
  const fig = root.lastElementChild, ctl = fig.querySelector(".controls"), top = fig.querySelector(".es-top"),
    svg = fig.querySelector(".es-svg"), plots = fig.querySelector(".es-plots"), q = (k) => fig.querySelector("." + k);
  let pi = 0, th = 30, drag = false;

  const draw = () => {
    const P = PRE[pi], A = P.A, E = eig(A);
    const exact = Math.abs(A[0][0] - A[1][1]) < 1e-12 && Math.abs(A[0][1] + A[1][0]) < 1e-12;
    const dir = Math.sign(A[1][0] - A[0][1]) || 1; // draaizin bij complexe eigenwaarden
    const lamAbs = E.c ? Math.hypot(E.re, E.im) : Math.max(...E.ls.map(Math.abs));
    const lamArg = E.c ? deg(Math.atan2(E.im, E.re)) : (E.ls[0] >= Math.abs(E.ls[1]) ? 0 : 180);
    // hoek en factor voor elke richting
    const N = 360, ang = [], fac = [];
    for (let k = 0; k <= N; k++) {
      const t = (2 * Math.PI * k) / N, x = [Math.cos(t), Math.sin(t)], y = mul(A, x);
      ang.push([k, deg(wrap(Math.atan2(y[1], y[0]) - t))]); fac.push([k, Math.hypot(...y)]);
    }
    const t = (th * Math.PI) / 180, x = [Math.cos(t), Math.sin(t)], Ax = mul(A, x);
    const phi = deg(wrap(Math.atan2(Ax[1], Ax[0]) - t)), rho = Math.hypot(...Ax);
    const aMin = Math.min(...ang.map((p) => p[1])), aMax = Math.max(...ang.map((p) => p[1]));
    const fMin = Math.min(...fac.map((p) => p[1])), fMax = Math.max(...fac.map((p) => p[1]));
    // lange termijn: 60 stappen vanaf deze x
    let z = x.slice(), tot = 0, lg = 0; const orbit = [z];
    for (let k = 0; k < 60; k++) { const w = mul(A, z), n = Math.hypot(...w); tot += Math.abs(wrap(Math.atan2(w[1], w[0]) - Math.atan2(z[1], z[0]))); lg += Math.log(n); z = [w[0] / n, w[1] / n]; if (k < 6) orbit.push(z); }
    const avgA = tot / 60 * 180 / Math.PI, avgF = Math.exp(lg / 60);

    // bovenaan: A en de eigenwaarden
    const M = `<span class="es-m">${A.flat().map((v) => `<span>${g0(v)}</span>`).join("")}</span>`;
    const lamTxt = E.c
      ? `λ = ${f(E.re)} ± ${f(E.im)}i &nbsp; |λ| = ${f(lamAbs)} &nbsp; arg λ = ±${f(deg(Math.atan2(E.im, E.re)), 1)}°`
      : E.dub ? `λ = ${g0(E.ls[0])} (dubbel)` : `λ₁ = ${g0(E.ls[0])}, &nbsp; λ₂ = ${g0(E.ls[1])}`;
    top.innerHTML = `<span><b><i>A</i> =</b> ${M}</span><span>${lamTxt}</span>`;

    // links: het vlak
    const R = 1.18 * Math.max(1.25, fMax), S = 150 / R, X = (u) => 150 + S * u, Y = (v) => 150 - S * v;
    const arrow = (p, col, w) => {
      const px = X(p[0]), py = Y(p[1]), gg = Math.atan2(py - 150, px - 150), L = 10, h = 4.6;
      if (Math.hypot(px - 150, py - 150) < L + 2) return "";
      const bx = px - L * Math.cos(gg), by = py - L * Math.sin(gg);
      return `<line x1="150" y1="150" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(gg)},${by + h * Math.cos(gg)} ${bx + h * Math.sin(gg)},${by - h * Math.cos(gg)}" style="fill:${col}"/>`;
    };
    const ring = (fn) => Array.from({ length: 121 }, (_, k) => { const a = (2 * Math.PI * k) / 120, p = fn([Math.cos(a), Math.sin(a)]); return `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`; }).join(" ");
    let g = `<line x1="0" y1="150" x2="300" y2="150" style="stroke:var(--line)"/><line x1="150" y1="0" x2="150" y2="300" style="stroke:var(--line)"/>`;
    if (!E.c) E.vs.forEach((v, i) => { if (v) g += `<line x1="${X(-2 * R * v[0])}" y1="${Y(-2 * R * v[1])}" x2="${X(2 * R * v[0])}" y2="${Y(2 * R * v[1])}" style="stroke:${i ? "var(--ok)" : "var(--accent)"};stroke-width:1.4;stroke-dasharray:5 4;opacity:.75"/>`; });
    g += `<polygon points="${ring((p) => mul(A, p))}" style="fill:color-mix(in srgb, var(--warm) 9%, transparent);stroke:var(--warm);stroke-width:1.3"/>`;
    g += `<polygon points="${ring((p) => p)}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4"/>`;
    // richting van x, Ax, A²x, … als stippen op de eenheidscirkel
    orbit.forEach((p, k) => { if (k) g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${4.4 - 0.4 * k}" style="fill:var(--hot);opacity:${1 - 0.13 * k}"/>`; });
    // boog van x naar Ax
    if (Math.abs(phi) > 1) {
      const r = 0.42 * Math.min(1, rho) * S, a0 = t, a1 = t + (phi * Math.PI) / 180, pt = (a) => `${(150 + r * Math.cos(a)).toFixed(1)},${(150 - r * Math.sin(a)).toFixed(1)}`;
      g += `<path d="M${pt(a0)} A${r},${r} 0 ${Math.abs(phi) > 180 ? 1 : 0} ${phi > 0 ? 0 : 1} ${pt(a1)}" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>`;
    }
    g += arrow(x, "var(--accent)", 2.8) + arrow(Ax, "var(--warm)", 3.2) + `<circle cx="150" cy="150" r="3.5" style="fill:var(--ink)"/>`;
    const lab = (p, s, col) => { const n = Math.hypot(...p) || 1; return `<text x="${X(p[0]) + 14 * p[0] / n}" y="${Y(p[1]) - 14 * p[1] / n + 5}" text-anchor="middle" style="fill:${col};font-size:15px;font-weight:600;font-style:italic">${s}</text>`; };
    g += lab(x, "x", "var(--accent)") + lab(Ax, "Ax", "var(--warm)");
    g += `<circle cx="${X(x[0])}" cy="${Y(x[1])}" r="7" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5;cursor:grab" data-k="x"/><circle cx="${X(x[0])}" cy="${Y(x[1])}" r="22" style="fill:transparent;cursor:grab" data-k="x"/>`;
    svg.innerHTML = g;

    // rechts: draaihoek en rekfactor voor elke richting
    const split = (pts) => { const segs = [[pts[0]]]; for (let k = 1; k < pts.length; k++) { if (Math.abs(pts[k][1] - pts[k - 1][1]) > 180) segs.push([]); segs[segs.length - 1].push(pts[k]); } return segs; };
    const ref = (y, col) => ({ pts: [[0, y], [360, y]], color: col, dash: "6 4", width: 1.6 });
    const angSer = split(ang).map((s) => ({ pts: s, color: "var(--accent)", width: 2.2 }));
    const facSer = [{ pts: fac, color: "var(--warm)", width: 2.2 }];
    if (E.c) { angSer.unshift(ref(dir * lamArg, "var(--ok)")); facSer.unshift(ref(lamAbs, "var(--ok)")); }
    const eigPts = [];
    if (!E.c) E.vs.forEach((v, i) => { if (!v) return; [0, 180].forEach((o) => { const a = ((deg(Math.atan2(v[1], v[0])) + o) % 360 + 360) % 360; eigPts.push([a, i]); }); });
    eigPts.forEach(([a, i]) => {
      const l = E.ls[i];
      angSer.push({ pts: [[a, l < 0 ? 180 : 0]], color: i ? "var(--ok)" : "var(--accent)", marker: true, noLine: true, open: true, r: 5 });
      facSer.push({ pts: [[a, Math.abs(l)]], color: i ? "var(--ok)" : "var(--accent)", marker: true, noLine: true, open: true, r: 5 });
    });
    angSer.push({ pts: [[th, phi]], color: "var(--ink)", marker: true, noLine: true, r: 5 });
    facSer.push({ pts: [[th, rho]], color: "var(--ink)", marker: true, noLine: true, r: 5 });
    const fTop = Math.max(1.5, Math.ceil(fMax * 1.15 * 2) / 2);
    plots.innerHTML =
      `<div class="es-cap" style="color:var(--accent)">draaihoek van x naar Ax (°)</div>` +
      ui.plot({ width: 380, height: 150, x: [0, 360], y: [-200, 200], xticks: [0, 90, 180, 270, 360], yticks: [-180, -90, 0, 90, 180], series: angSer, aria: "draaihoek van x naar Ax voor elke richting van x" }) +
      `<div class="es-cap" style="color:var(--warm)">rekfactor ‖Ax‖ / ‖x‖</div>` +
      ui.plot({ width: 380, height: 150, x: [0, 360], y: [0, fTop], xticks: [0, 90, 180, 270, 360], xlabel: "richting van x (°)", series: facSer, aria: "rekfactor voor elke richting van x" });

    // kaartjes
    const same = (a, b, tol) => Math.abs(a - b) < tol;
    const put = (k, txt, ok) => { const e = q(k); e.innerHTML = txt; e.style.color = ok === true ? "var(--ok)" : ok === false ? "var(--hot)" : ""; };
    put("es-k1", `${f(Math.abs(phi), 1)}°, ${f(rho)}`, same(Math.abs(phi), lamArg, 0.6) && same(rho, lamAbs, 0.006) ? true : undefined);
    put("es-k2", `${f(avgA, 1)}°, ${f(avgF)}`, same(avgA, lamArg, 1.5) && same(avgF, lamAbs, 0.02) ? true : undefined);
    put("es-k3", E.c ? `${f(lamArg, 1)}°, ${f(lamAbs)}` : "geen hoek, λ reëel");
    put("es-k4", exact && E.c ? "ja, voor elke x" : E.c ? "nee, enkel gemiddeld" : P.k === "shf" ? "nee, A schuift" : "nee, geen draaiing", exact && E.c);
    ctl.querySelectorAll("button[data-i]").forEach((b, i) => { const on = i === pi; b.style.background = on ? "var(--ink)" : "var(--surface)"; b.style.color = on ? "var(--surface)" : "var(--ink)"; b.style.borderColor = on ? "var(--ink)" : "var(--line)"; b.setAttribute("aria-pressed", String(on)); });
  };
  ctl.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { pi = +b.dataset.i; draw(); } });
  const toAng = (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(svg.getScreenCTM().inverse()); return Math.round(((Math.atan2(150 - r.y, r.x - 150) * 180) / Math.PI + 360) % 360); };
  svg.addEventListener("pointerdown", (e) => { if (!(e.target.dataset && e.target.dataset.k)) return; drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => { if (!drag) return; th = toAng(e); draw(); });
  const end = () => { drag = false; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

/* Speler naast Algoritme 3: Givens-QR van (2.33) lijn per lijn. Links licht de huidige regel op (geel), rechts R en Q. */
const givensRun = (root) => {
  const fig = add(root, '<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 18px;align-items:flex-start"></div></figure>');
  const row = fig.children[0];
  const alg = ui.algo("Algoritme 3 · QR met Givens-rotaties", [
    "Q = I,  R = A",
    "for j = 1 to n do",
    "    for i = m downto j + 1 do",
    "        h = √(|rᵢ₋₁,ⱼ|² + |rᵢⱼ|²);  c = rᵢ₋₁,ⱼ / h,  s = rᵢⱼ / h",
    "        rᵢⱼ = 0,  rᵢ₋₁,ⱼ = h",
    "        for k = j + 1 to n do",
    "            [rᵢ₋₁,ₖ; rᵢₖ] = [c̄  s̄; −s  c] · [rᵢ₋₁,ₖ; rᵢₖ]",
    "        end for",
    "        for k = 1 to m do",
    "            [qₖ,ᵢ₋₁  qₖᵢ] = [qₖ,ᵢ₋₁  qₖᵢ] · [c  −s̄; s  c̄]",
    "        end for",
    "    end for",
    "end for",
  ]);
  alg.classList.add("geel");
  alg.style.cssText = "flex:1 1 340px;max-width:600px;margin:0";
  row.appendChild(alg);
  const box = add(row, '<div class="gr-box" style="flex:1 1 100%;min-width:0"></div>');
  const A = [[1, -2, 3], [1, -3, 5], [2, 3, 1], [-3, 4, 2]], m = 4, n = 3;
  const sub = (p) => String(p).split("").map((d) => "₀₁₂₃₄₅₆₇₈₉"[d]).join("");
  const f = (v) => (Math.abs(v) < 5e-5 ? "0" : Number.isInteger(v) ? String(v) : v.toFixed(4)).replace("-", "−");
  const cp = (M) => M.map((r) => r.slice());
  /* het spoor */
  const S = [];
  let R = cp(A), Q = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  const zeros = [];
  const push = (o) => S.push({ R: cp(R), Q: cp(Q), zeros: zeros.slice(), ...o });
  push({ ln: 1, t: "Q = I, R = A" });
  for (let j = 0; j < n; j++) {
    push({ ln: 2, j, t: `j = ${j + 1}, kolom ${j + 1}` });
    for (let i = m - 1; i >= j + 1; i--) {
      const I = i + 1, J = j + 1;
      push({ ln: 3, j, rows: [i - 1, i], t: `i = ${I}, rijen ${I - 1} en ${I}` });
      const a = R[i - 1][j], b = R[i][j], h = Math.hypot(a, b), c = a / h, s = b / h;
      push({ ln: 4, j, rows: [i - 1, i], pair: [i, j], t: `h = √(${a < 0 ? `(${f(a)})` : f(a)}² + ${b < 0 ? `(${f(b)})` : f(b)}²) = ${f(h)},  c = ${f(c)},  s = ${f(s)}` });
      R[i][j] = 0; R[i - 1][j] = h; zeros.push(`${i},${j}`);
      push({ ln: 5, j, rows: [i - 1, i], pair: [i, j], nz: [i, j], t: `r${sub(I)}${sub(J)} = 0,  r${sub(I - 1)}${sub(J)} = ${f(h)}` });
      for (let k = j + 1; k < n; k++) { const x = R[i - 1][k], y = R[i][k]; R[i - 1][k] = c * x + s * y; R[i][k] = -s * x + c * y; }
      push({ ln: 7, j, rows: [i - 1, i], rest: true, nz: [i, j], t: j + 1 < n ? `rijen ${I - 1} en ${I} in kolommen ${j + 2}${j + 2 < n ? ` tot ${n}` : ""} gedraaid` : "geen kolommen meer rechts" });
      for (let k = 0; k < m; k++) { const x = Q[k][i - 1], y = Q[k][i]; Q[k][i - 1] = c * x + s * y; Q[k][i] = -s * x + c * y; }
      push({ ln: 10, j, qcols: [i - 1, i], t: `kolommen ${I - 1} en ${I} van Q gedraaid` });
    }
  }
  push({ ln: 13, done: true, t: "klaar, R is bovendriehoeks en A = QR" });
  const tint = (col, p) => `background:color-mix(in srgb, ${col} ${p}%, transparent)`;
  const mat = (M, cell) => `<div class="gr-m" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, p) => r.map((z, q) => `<span style="${cell(p, q)}"><span class="gr-g"><i aria-hidden="true">−0.0000</i><span>${f(z)}</span></span></span>`).join("")).join("")}</div>`;
  box.innerHTML = `<style>.gr-g{display:inline-grid;justify-items:end}.gr-g>*{grid-area:1/1}.gr-g>i{visibility:hidden;font-style:normal;font-weight:700}.gr-m{display:inline-grid;gap:2px;padding:3px 5px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums}.gr-m>span{padding:2px 5px;text-align:right;border-radius:4px;font-size:14px}.gr-l{font-size:15px;font-style:italic;font-weight:600;margin-right:6px}.gr-r{display:flex;align-items:center;margin:4px 0}</style>
<div class="gr-t" style="font-size:14px;font-variant-numeric:tabular-nums;margin:0 0 8px;padding:6px 10px;border-radius:6px;background:color-mix(in srgb, #f5c400 18%, transparent)"></div>
<div style="display:flex;flex-wrap:wrap;gap:8px 28px;align-items:center"><div class="gr-r"><span class="gr-l">R =</span><span class="gr-mr"></span></div>
<div class="gr-r"><span class="gr-l">Q =</span><span class="gr-mq"></span></div></div>`;
  const elR = box.querySelector(".gr-mr"), elQ = box.querySelector(".gr-mq"), elT = box.querySelector(".gr-t");
  // alle regels liggen op elkaar (enkel de huidige is zichtbaar), zodat de hoogte van het vak nooit verspringt
  elT.style.display = "grid";
  elT.innerHTML = S.map((x) => `<span style="grid-area:1/1">${x.t}</span>`).join("");
  const draw = (k) => {
    const s = S[k];
    elR.innerHTML = mat(s.R, (p, q) => {
      let st = "";
      if (s.rows && s.ln !== 10) st += p === s.rows[0] ? tint("var(--accent)", 16) : p === s.rows[1] ? tint("var(--warm)", 18) : "color:var(--muted)";
      if (s.zeros.includes(`${p},${q}`)) st += ";color:var(--ok)";
      if (s.pair && q === s.pair[1] && (p === s.pair[0] || p === s.pair[0] - 1)) st += ";font-weight:700;box-shadow:inset 0 0 0 2px var(--ink)";
      if (s.nz && p === s.nz[0] && q === s.nz[1]) st += ";font-weight:700;box-shadow:inset 0 0 0 2px var(--ok)";
      if (s.rest && s.rows.includes(p) && q > s.j) st += ";font-weight:700";
      if (s.done && p > q) st += ";font-weight:700";
      return st;
    });
    elQ.innerHTML = mat(s.Q, (p, q) => (s.qcols ? (q === s.qcols[0] ? tint("var(--accent)", 16) + ";font-weight:700" : q === s.qcols[1] ? tint("var(--warm)", 18) + ";font-weight:700" : "color:var(--muted)") : ""));
    [...elT.children].forEach((e, q) => { e.style.visibility = q === k ? "visible" : "hidden"; e.setAttribute("aria-hidden", q !== k); });
    alg.highlight(s.ln === 7 ? [6, 7] : s.ln === 10 ? [9, 10] : s.ln);
  };
  ui.stepper(fig, S.length, draw, { fmt: (k) => k + 1, speed: 2200 });
};

/* Visuele uitleg van Givens-rotaties in C^m: kleine matrices in HTML (m = 5, i = 2, j = 4) */
const gvPanels = (() => {
  const I = 1, J = 3; // 0-gebaseerd: rij/kolom 2 en 4
  const BL = "color-mix(in srgb, var(--accent) 16%, transparent)", OR = "color-mix(in srgb, var(--warm) 20%, transparent)";
  const bg = (p) => (p === I ? BL : p === J ? OR : "");
  const css = `<style>.gp{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 12px;margin:10px 0 14px;font-variant-numeric:tabular-nums}.gp-m{display:inline-grid;gap:2px;padding:3px 5px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px}.gp-m>span{min-width:2.2em;padding:2px 4px;text-align:center;border-radius:4px;font-size:15px;line-height:1.5}.gp-a{color:var(--warm);font-weight:600;font-size:15px;text-align:center;line-height:1.2}.gp-lab{display:inline-grid;gap:2px;font-size:13px;line-height:1.5}.gp-lab>span{padding:2px 6px;border-radius:4px;white-space:nowrap}.gp-c{display:flex;flex-direction:column;align-items:center;gap:4px}.gp-t{font-size:12px;color:var(--muted)}.gp-ix{display:inline-grid;gap:2px;font-size:12px;color:var(--muted);text-align:center}.gp-ix>span{min-width:1em;padding:2px 0;line-height:1.5;font-size:13px}</style>`;
  const mat = (M, st) => `<span class="gp-m" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, p) => r.map((z, q) => `<span style="${st(p, q, z)}">${z}</span>`).join("")).join("")}</span>`;
  const arrow = (t) => `<span class="gp-a">${t}<br>→</span>`;
  const G = "G<sub>2,4</sub>", Gs = "G<sub>2,4</sub><sup>*</sup>";
  const X = (m, n) => Array.from({ length: m }, () => Array(n).fill("×"));
  return {
    matrix: () => {
      const M = [0, 1, 2, 3, 4].map((p) => [0, 1, 2, 3, 4].map((q) => (p === I && q === I ? "c" : p === I && q === J ? "−s̄" : p === J && q === I ? "s" : p === J && q === J ? "c̄" : p === q ? "1" : "0")));
      const rowix = `<span class="gp-ix">${[0, 1, 2, 3, 4].map((p) => `<span style="${p === I || p === J ? "color:var(--ink);font-weight:600" : ""}">${p === I ? "i" : p === J ? "j" : "&nbsp;"}</span>`).join("")}</span>`;
      return css + `<div class="gp"><span class="gp-a" style="color:var(--ink)">${G} =</span>${rowix}${mat(M, (p, q, z) => (bg(p) && (q === I || q === J) ? `background:${bg(p)};font-weight:700` : z === "0" ? "color:var(--muted);opacity:.6" : ""))}</div>`;
    },
    vector: () => {
      const x = [["x₁"], ["x₂"], ["x₃"], ["x₄"], ["x₅"]], y = [["x₁"], ["√(|x₂|²+|x₄|²)"], ["x₃"], ["0"], ["x₅"]];
      return `<div class="gp"><span class="gp-c">${mat(x, (p) => (bg(p) ? `background:${bg(p)};font-weight:700` : ""))}<span class="gp-t">x</span></span>${arrow(Gs)}<span class="gp-c">${mat(y, (p) => (p === J ? `background:${OR};color:var(--ok);font-weight:700;box-shadow:inset 0 0 0 2px var(--ok)` : p === I ? `background:${BL};font-weight:700` : "color:var(--muted)"))}<span class="gp-t">${Gs}x &nbsp;(2.31)</span></span></div>`;
    },
    rows: () => {
      const st = (p) => (bg(p) ? `background:${bg(p)};font-weight:700` : "color:var(--muted)");
      return `<div class="gp"><span class="gp-c">${mat(X(5, 3), (p) => (bg(p) ? `background:${bg(p)}` : ""))}<span class="gp-t">A</span></span>${arrow(Gs)}<span class="gp-c">${mat(X(5, 3), st)}<span class="gp-t">${Gs}A</span></span><span class="gp-lab"><span style="background:${BL}">rij i = c̄ · rij i + s̄ · rij j</span><span style="background:${OR}">rij j = −s · rij i + c · rij j</span></span></div>`;
    },
    cols: () => {
      const st = (p, q) => (bg(q) ? `background:${bg(q)};font-weight:700` : "color:var(--muted)");
      return `<div class="gp"><span class="gp-c">${mat(X(3, 5), (p, q) => (bg(q) ? `background:${bg(q)}` : ""))}<span class="gp-t">A</span></span>${arrow("· " + G)}<span class="gp-c">${mat(X(3, 5), st)}<span class="gp-t">A${G}</span></span><span class="gp-lab"><span style="background:${BL}">kolom i = c · kol i + s · kol j</span><span style="background:${OR}">kolom j = −s̄ · kol i + c̄ · kol j</span></span></div>`;
    },
    zero: () => {
      const A = X(5, 3), B = X(5, 3);
      A[I][0] = "a<sub>ik</sub>"; A[J][0] = "a<sub>jk</sub>"; B[J][0] = "0"; B[I][0] = "r";
      const st = (after) => (p, q) => {
        if (q === 0 && p === J) return after ? `background:${OR};color:var(--ok);font-weight:700;box-shadow:inset 0 0 0 2px var(--ok)` : `background:${OR};font-weight:700;box-shadow:inset 0 0 0 2px var(--hot)`;
        if (q === 0 && p === I) return `background:${BL};font-weight:700`;
        return bg(p) ? `background:${bg(p)}` : after ? "color:var(--muted)" : "";
      };
      return `<div class="gp"><span class="gp-c">${mat(A, st(false))}<span class="gp-t">A, met k = 1</span></span>${arrow(Gs)}<span class="gp-c">${mat(B, st(true))}<span class="gp-t">${Gs}A</span></span></div>`;
    },
  };
})();

lessons.push({
  id: "h2-givens",
  title: "QR met Givens-rotaties",
  lead: "Kan je de QR-factorisatie stabiel berekenen? Ja, door \\(A\\) links te vermenigvuldigen met kleine rotaties. Elke rotatie maakt één element onder de diagonaal nul. Omdat rotaties unitair zijn, worden fouten niet uitvergroot.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Gram-Schmidt bouwt \(Q\) kolom per kolom op en verliest daarbij soms orthogonaliteit. Givens werkt omgekeerd. Je laat \(A\) staan en draait haar rijen tot er onder de diagonaal enkel nullen staan. Wat overblijft, is \(R\). Het product van alle draaiingen is \(Q\).</p>
<p>Eén draaiing werkt op twee rijen tegelijk. Je kiest de hoek zo dat het onderste van twee getallen nul wordt. Een draaiing verandert geen lengtes en vergroot dus geen fouten. Daarom is de methode stabiel.</p>

<h2>Eén rotatie in het vlak</h2>
<p>Uit (2.21) volgt \(Q^*A=R\). We zoeken dus unitaire transformaties die de elementen onder de diagonaal van \(A\) nul maken. We beginnen met een rotatie in het tweedimensionale vlak.</p>
<p>Neem \(x=[x_1\ x_2]^T\in\mathbb{R}^2\) met \(x_2\ne0\). We zoeken een orthogonale matrix \(G\in\mathbb{R}^{2\times2}\) zodat de tweede component van \(G^Tx\) nul wordt. Omdat een orthogonale transformatie de Euclidische norm behoudt, moet gelden:</p>
$$G^Tx=\begin{bmatrix}\pm\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}. \tag{2.25}$$
<p>We kiezen de rotatiematrix</p>
$$G=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\qquad c=\frac{x_1}{\sqrt{x_1^2+x_2^2}},\quad s=\frac{x_2}{\sqrt{x_1^2+x_2^2}}. \tag{2.26}$$
<p>Aangezien \(c^2+s^2=1\), is \(G\) orthogonaal, want \(G^TG=I\). Vervolgens berekenen we:</p>
$$\begin{aligned}G^Tx&=\begin{bmatrix}cx_1+sx_2\\-sx_1+cx_2\end{bmatrix}=\frac{1}{\sqrt{x_1^2+x_2^2}}\begin{bmatrix}x_1^2+x_2^2\\-x_2x_1+x_1x_2\end{bmatrix}\\&=\begin{bmatrix}\sqrt{x_1^2+x_2^2}\\0\end{bmatrix},\end{aligned}$$
<p>dus (2.25) met het plusteken.</p>

<h2>Demo, de wijzer van een klok</h2>
<p>Zie \(x\) als de wijzer van een klok, met 3 uur op de positieve \(x_1\)-as. \(G^T\) draait de wijzer naar 3 uur. De lengte blijft gelijk. Sleep de wijzer en laat los.</p></div>`,
    );
    givensVlakFig(
      add(
        root,
        `<figure class="fig-plot gv-fig" style="max-width:420px;margin-left:0"></figure>`,
      ),
    );

    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 2.6, een rotatie over 90°</h2>
<p>Neem \(x=[0\ 1]^T\), de wijzer op 12 uur. Dan is \(\|x\|_2=1\), \(c=0\) en \(s=1\), en (2.26) wordt</p>
$$G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}. \tag{2.27}$$
<p>\(G^T\) draait een kwartslag in wijzerzin, van 12 uur naar 3 uur, dus \(G^Tx=[1\ 0]^T\). \(G\) draait een kwartslag de andere kant op.</p></div>`,
    );
    givensDraaiFig(
      add(root, `<figure class="fig-plot" style="max-width:420px;margin-left:0"></figure>`),
      {
        aria: "x = [0 1] draait over 90 graden naar [1 0] of naar [-1 0]",
        S: 100,
        box: [-1.45, 1.45, -0.35, 1.35],
        vecs: [{ p: [0, 1], name: "x", col: "var(--accent)", lab: [-10, 14, "end"] }],
        extra: ({ X, Y, S }) => `<circle cx="${X(0)}" cy="${Y(0)}" r="${S}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4"/>`,
        knoppen: [
          { label: "Gᵀx, in wijzerzin", ang: Math.PI / 2, res: () => "Gᵀx", lab: () => [-6, -10, "end"] },
          { label: "Gx, tegen wijzerzin", ang: -Math.PI / 2, res: () => "Gx", lab: () => [6, -10, "start"] },
        ],
      },
    );
    add(
      root,
      tex`<div class="prose"><h2>Een QR-factorisatie met één rotatie</h2>
<p>Bij een \(2\times2\)-matrix volstaat één rotatie. Neem</p>
$$A=\begin{bmatrix}3&1\\4&2\end{bmatrix}.$$
<p>Kies \(G\) met de eerste kolom \(a_1=[3\ 4]^T\). Die heeft lengte 5, dus \(c=\tfrac35\) en \(s=\tfrac45\). Draai nu beide kolommen met dezelfde \(G^T\). De eerste komt op de \(x_1\)-as en de tweede draait even ver mee.</p></div>`,
    );
    givensDraaiFig(
      add(root, `<figure class="fig-plot" style="max-width:420px;margin-left:0"></figure>`),
      {
        aria: "de kolommen a1 = [3 4] en a2 = [1 2] draaien samen naar r1 = [5 0] en r2 = [11/5 2/5]",
        S: 45,
        box: [-0.6, 5.8, -0.9, 4.6],
        vecs: [
          { p: [3, 4], name: "a₁", col: "var(--accent)", lab: [10, 4, "start"] },
          { p: [1, 2], name: "a₂", col: "var(--accent)", lab: [-8, 4, "end"] },
        ],
        extra: ({ X, Y }) => {
          let g = "";
          for (let k = 1; k <= 5; k++) g += `<line x1="${X(k)}" y1="${Y(-0.6)}" x2="${X(k)}" y2="${Y(4.5)}" style="stroke:var(--line);stroke-width:1;opacity:.6"/><text x="${X(k)}" y="${Y(0) + 15}" text-anchor="middle" style="fill:var(--muted);font-size:11px">${k}</text>`;
          for (let k = 1; k <= 4; k++) g += `<line x1="${X(-0.5)}" y1="${Y(k)}" x2="${X(5.7)}" y2="${Y(k)}" style="stroke:var(--line);stroke-width:1;opacity:.6"/>`;
          return g;
        },
        knoppen: [
          {
            label: "Gᵀ op beide kolommen",
            ang: Math.atan2(4, 3),
            res: (v) => (v.name === "a₁" ? "r₁" : "r₂"),
            lab: (v) => (v.name === "a₁" ? [-16, -8, "end"] : [4, -12, "start"]),
          },
        ],
      },
    );
    add(
      root,
      tex`<div class="prose"><p>In matrixvorm</p>
$$G^TA=\frac15\begin{bmatrix}3&4\\-4&3\end{bmatrix}\begin{bmatrix}3&1\\4&2\end{bmatrix}=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix}=R.$$
<p>De kolommen van \(R\) zijn de gedraaide kolommen \(r_1\) en \(r_2\). Dus \(A=GR\), met \(Q=G=\tfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}\).</p>

<h2>Givens-rotaties in \(\mathbb{C}^m\)</h2>
<p>Je draait in het vlak van twee componenten \(i\ne j\). De rest blijft staan. Hieronder is \(m=5\), \(i=2\) en \(j=4\).</p>
<p><b>De matrix.</b> De eenheidsmatrix, met \(c\) en \(s\) op de kruisingen van \(i\) en \(j\).</p>
${gvPanels.matrix()}
$$(G_{i,j})_{ii}=c,\quad(G_{i,j})_{ij}=-\overline{s},\quad(G_{i,j})_{ji}=s,\quad(G_{i,j})_{jj}=\overline{c},\tag{2.28}$$
$$|c|^2+|s|^2=1.\tag{2.29}$$
<p><b>Een nul in een vector.</b></p>
${gvPanels.vector()}
$$c=\frac{x_i}{\sqrt{|x_i|^2+|x_j|^2}},\qquad s=\frac{x_j}{\sqrt{|x_i|^2+|x_j|^2}}.\tag{2.30}$$
<p>Dat is (2.26) op het paar \((x_i,x_j)\). Bij \(x_i=x_j=0\) neem je \(c=1\) en \(s=0\).</p>
<p><b>Vooraan vermenigvuldigen verandert enkel de rijen \(i\) en \(j\).</b></p>
${gvPanels.rows()}
<p><b>Achteraan vermenigvuldigen verandert enkel de kolommen \(i\) en \(j\).</b></p>
${gvPanels.cols()}
<p><b>Een nul op plaats \((j,k)\).</b> Neem \(c\) en \(s\) uit kolom \(k\).</p>
${gvPanels.zero()}
$$c=\frac{a_{ik}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}},\qquad s=\frac{a_{jk}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}}.\tag{2.32}$$

<h2>Demo, een nul op een gekozen plaats</h2>
<p>Klik in de matrix van Voorbeeld 2.7 het element aan dat nul moet worden, en kies de tweede rij \(i\).</p></div>`,
    );
    givensNulFig(add(root, `<figure class="fig-plot" style="margin-left:0"></figure>`));
    add(
      root,
      tex`<div class="prose">
<h2>Van \(A\) naar \(R\)</h2>
<p>Door \(A\in\mathbb{C}^{m\times n}\) vooraan te vermenigvuldigen met Givens-rotaties, maak je er een bovendriehoeksmatrix \(R\) van. Voor een \(4\times3\)-matrix gaat dat zo. Een \(\times\) is een element dat niet nul hoeft te zijn.</p>
$$\begin{aligned}A=\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}&\xrightarrow{G_{3,4}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{2,3}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\xrightarrow{G_{1,2}^{(1)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&0&\times\end{bmatrix}\xrightarrow{G_{2,3}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(3)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}=:R\end{aligned}$$
<p>Je werkt kolom per kolom, telkens van onder naar boven. Zo blijven de nullen van vorige stappen staan. Een rotatie op twee rijen combineert in de vorige kolommen enkel nullen, en een combinatie van nullen blijft nul. Er geldt dus</p>
$$G_{3,4}^{(3)*}G_{2,3}^{(2)*}G_{3,4}^{(2)*}G_{1,2}^{(1)*}G_{2,3}^{(1)*}G_{3,4}^{(1)*}A=R.$$
<p>Omdat alle matrices \(G_{i,j}\) unitair zijn, volgt</p>
$$A=\bigl(G_{3,4}^{(1)}G_{2,3}^{(1)}G_{1,2}^{(1)}G_{3,4}^{(2)}G_{2,3}^{(2)}G_{3,4}^{(3)}\bigr)R:=QR.$$
<p>In pseudocode wordt dat Algoritme 3. Twee opmerkingen. Regels 6 tot 8 en regels 9 tot 11 kan je schrijven en implementeren als bewerkingen op rijen, respectievelijk kolommen. En Algoritme 3 berekent \(Q\) expliciet. Je kan \(Q\) ook in gefactoriseerde vorm bewaren, door enkel de opeenvolgende waarden van \(c\) en \(s\) op te slaan.</p></div>`,
    );

    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 2.7, stap voor stap</h2></div>`,
    );
    givensRun(root);

    add(
      root,
      tex`<div class="prose"><h2>Kenmerken</h2>
<ul><li>Algoritme 3 berekent vanzelf een volledige QR-factorisatie. De matrix \(Q\) wordt opgebouwd als product van vierkante unitaire matrices.</li>
<li>Zonder regels 9 tot 11, als je enkel \(R\) wil, vraagt Algoritme 3 \(\sim(3mn^2-n^3)\) elementaire bewerkingen. Met regels 9 tot 11 zijn het er
$$\sim(6m^2n-n^3). \tag{2.35}$$
Daarbij tellen we enkel de termen met de hoogste totale graad in \(m\) en \(n\). We veronderstellen ook dat een vierkantswortel een aantal bewerkingen kost dat begrensd is door een constante. Om dit na te rekenen zijn deze reeksen nuttig.
$$\begin{aligned}1+2+\cdots+n&=\frac{n(n+1)}2\sim\tfrac12n^2,\\1^2+2^2+\cdots+n^2&=\frac{n(n+1)(2n+1)}6\sim\tfrac13n^3\end{aligned}$$</li>
<li>Net als bij een achterwaarts stabiel algoritme horen de berekende \(Q\) en \(R\) bij een factorisatie van een matrix die maar een relatieve fout van de orde van de machineprecisie van \(A\) verschilt. Bovendien is \(Q^*Q\approx I\), met een fout van de orde van de machineprecisie. De sleutel tot die stabiliteit is dat het algoritme enkel uit unitaire transformaties bestaat, met \(\kappa(G_{i,j})=1\).</li>
<li>Algoritme 3 werkt ook als \(A\) niet van volle rang is, of als \(A\) zeer kleine singuliere waarden heeft. In dat laatste geval zeg je dat \(A\) numeriek van lage rang is.</li></ul>
<p>Waar komt \(3mn^2-n^3\) vandaan? In kolom \(j\) zijn er \(m-j\) rotaties. Elke rotatie past een \(2\times2\)-matrix toe op twee rijen van lengte ongeveer \(n-j\). Dat kost ongeveer \(6(n-j)\) bewerkingen. Samen is dat \(\sum_j6(m-j)(n-j)\). Werk het product uit en gebruik de twee reeksen. Je krijgt \(6mn\cdot n-6(m+n)\tfrac{n^2}2+6\tfrac{n^3}3=3mn^2-n^3\).</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom werkt Algoritme 3 per kolom van onder naar boven?",
      opts: [
        "Omdat dat minder rotaties vraagt.",
        "Zodat een nieuwe rotatie in de vorige kolommen enkel nullen combineert, en eerder gemaakte nullen dus blijven staan.",
        "Omdat \\(c\\) en \\(s\\) anders niet gedefinieerd zijn.",
      ],
      correct: 1,
      why: "Een rotatie op rijen \\(i-1\\) en \\(i\\) mengt die twee rijen. In de kolommen links van de huidige staan op beide rijen al nullen. Een combinatie van nullen blijft nul.",
    });
  },
});
