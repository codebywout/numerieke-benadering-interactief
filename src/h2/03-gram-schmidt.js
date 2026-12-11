/* =====================================================================
   Hoofdstuk 2 · stap 3: QR-factorisatie en Gram-Schmidt (§2.3.1–2.3.2)
   ===================================================================== */
/* Figuur bij de geneste basis: a_k is een trap van r_1k q_1, r_2k q_2, ... en ligt in <q_1,...,q_k> */
const nestFig = (fig) => {
  fig.innerHTML = '<div class="controls"></div><div class="nest-svg"></div>';
  const out = fig.children[1];
  const S = 70; // schuine projectie: q₁ naar rechts, q₂ schuin naar achter, q₃ omhoog
  const P = ([x, y, z]) => [52 + S * (x + 0.55 * y), 186 - S * (0.38 * y + z)];
  const R = [
    [2.4, 0, 0],
    [1.5, 1.7, 0],
    [1.4, 1.1, 1.5],
  ];
  const COL = ["var(--accent)", "var(--warm)", "var(--ok)"];
  const sub = "₁₂₃";
  const f = (a) => a.map((z) => z.toFixed(1)).join(",");
  const arrow = (a, b, col, w, dash) => {
    const [x1, y1] = P(a),
      [x2, y2] = P(b),
      g = Math.atan2(y2 - y1, x2 - x1),
      L = 9 + w,
      h = 3.5 + w * 0.6;
    const ex = x2 - L * Math.cos(g),
      ey = y2 - L * Math.sin(g);
    return (
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>` +
      `<polygon points="${f([x2, y2])} ${f([ex - h * Math.sin(g), ey + h * Math.cos(g)])} ${f([ex + h * Math.sin(g), ey - h * Math.cos(g)])}" style="fill:${col}"/>`
    );
  };
  const txt = (p, t, col, dx = 0, dy = 0, an = "middle", it) => {
    const [x, y] = P(p);
    return `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}" style="fill:${col};font-size:14px${it ? ";font-style:italic" : ""}">${t}</text>`;
  };
  const draw = (k) => {
    let s = "";
    const T = "color-mix(in srgb, var(--accent) 14%, transparent)";
    // de deelruimte <q_1,...,q_k>
    if (k === 1)
      s += (() => {
        const [x1, y1] = P([-0.4, 0, 0]),
          [x2, y2] = P([2.8, 0, 0]);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${T};stroke-width:14;stroke-linecap:round"/>`;
      })();
    if (k >= 2)
      s += `<polygon points="${[
        [-0.4, -0.4, 0],
        [2.8, -0.4, 0],
        [2.8, 2.1, 0],
        [-0.4, 2.1, 0],
      ]
        .map((q) => f(P(q)))
        .join(
          " ",
        )}" style="fill:${k === 2 ? T : "var(--surface-2)"};stroke:var(--line);stroke-width:1"/>`;
    // assen en de vectoren q_i (lengte 1)
    const ax = [
      [2.8, 0, 0],
      [0, 2.2, 0],
      [0, 0, 2.0],
    ];
    ax.forEach((e, i) => {
      const [x1, y1] = P([0, 0, 0]),
        [x2, y2] = P(e);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--line);stroke-width:1;${i >= k ? "stroke-dasharray:3 4" : ""}"/>`;
    });
    ax.forEach((e, i) => {
      const u = e.map((z) => z && 1);
      s += arrow([0, 0, 0], u, "var(--muted)", 1.6);
      s += txt(
        u,
        "q" + sub[i],
        "var(--muted)",
        [-4, -12, -12][i],
        [-9, -8, 4][i],
        "middle",
        true,
      );
    });
    // de trap r_1k q_1 + r_2k q_2 + ...
    const a = R[k - 1];
    let cur = [0, 0, 0];
    for (let i = 0; i < k; i++) {
      if (k === 1) break; // bij a₁ toont een maatlijn r₁₁ (zie onder)
      const nxt = cur.slice();
      nxt[i] = a[i];
      s += arrow(cur, nxt, COL[i], 2.4, "6 4");
      const mid = cur.map((z, j) => (z + nxt[j]) / 2);
      s += txt(
        mid,
        "r" + sub[i] + sub[k - 1],
        COL[i],
        [0, 8, 8][i],
        [19, 12, 5][i],
        i ? "start" : "middle",
        true,
      );
      cur = nxt;
    }
    // a_k zelf
    s += arrow([0, 0, 0], a, "var(--ink)", 3);
    s += txt(a, "a" + sub[k - 1], "var(--ink)", 8, -6, "start", true);
    if (k === 1) {
      // r₁₁ is de lengte van a₁, q₁ heeft lengte 1: maatlijn onder de as, q₁ bovenop a₁
      const [x1, y1] = P([0, 0, 0]),
        [x2] = P(a),
        y = y1 + 16;
      s +=
        `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:${COL[0]};stroke-width:1.5"/>` +
        [x1, x2]
          .map(
            (x) =>
              `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}" style="stroke:${COL[0]};stroke-width:1.5"/>`,
          )
          .join("") +
        `<text x="${(x1 + x2) / 2}" y="${y + 21}" text-anchor="middle" style="fill:${COL[0]};font-size:14px;font-style:italic">r₁₁</text>`;
      s +=
        arrow([0, 0, 0], [1, 0, 0], "var(--surface)", 4.5) +
        arrow([0, 0, 0], [1, 0, 0], "var(--muted)", 1.8);
    }
    const lab = ["⟨q₁⟩", "⟨q₁, q₂⟩", "⟨q₁, q₂, q₃⟩"][k - 1];
    s += `<text x="12" y="18" style="fill:var(--muted);font-size:13px">a${sub[k - 1]} ligt in ${lab}</text>`;
    out.innerHTML = `<svg viewBox="0 0 340 ${k === 1 ? 228 : 208}" width="100%" role="img" aria-label="a${sub[k - 1]} is de som van ${k} stukken langs q₁ tot q${sub[k - 1]}">${s}</svg>`;
  };
  ui.select(
    fig.children[0],
    "kolom",
    [
      { v: 1, t: "a₁" },
      { v: 2, t: "a₂" },
      { v: 3, t: "a₃" },
    ],
    (v) => draw(+v),
    2,
  );
  draw(2);
};

/* Demo: gevaarlijke aftrekking in Gram-Schmidt. In 2D met d beduidende cijfers (elke bewerking afgerond).
   Sleep a₁ en a₂; de figuur toont r₁₂q₁, de rest v₂, de exacte q₂ (grijs) en de berekende q₂. */
const fpDemo = (fig) => {
  fig.innerHTML = '<div class="controls"></div><div></div>';
  const c = fig.children[0],
    out = fig.children[1];
  const W = 340,
    H = 270,
    S = 56,
    X0 = 78,
    Y0 = 228,
    X = (x) => X0 + x * S,
    Y = (y) => Y0 - y * S;
  const XR = [-(X0 - 12) / S, (W - X0 - 12) / S],
    YR = [-(H - Y0 - 12) / S, (Y0 - 12) / S];
  let A = { a1: [3, 0.9], a2: [1.2, 2.2] },
    D = 3,
    drag = null;
  const fl = (x) => (x === 0 || !isFinite(x) ? x : +x.toPrecision(D));
  const cgs = (a1, a2) => {
    // klassiek Gram-Schmidt, elke bewerking afgerond op D cijfers
    const r11 = fl(Math.sqrt(fl(fl(a1[0] * a1[0]) + fl(a1[1] * a1[1])))),
      q1 = [fl(a1[0] / r11), fl(a1[1] / r11)];
    const r12 = fl(fl(q1[0] * a2[0]) + fl(q1[1] * a2[1]));
    const v = [fl(a2[0] - fl(r12 * q1[0])), fl(a2[1] - fl(r12 * q1[1]))];
    const r22 = fl(Math.sqrt(fl(fl(v[0] * v[0]) + fl(v[1] * v[1]))));
    return {
      q1,
      r12,
      v,
      q2: r22 > 0 ? [fl(v[0] / r22), fl(v[1] / r22)] : null,
    };
  };
  const ln = (p, q, col, w, dash) =>
    `<line x1="${X(p[0]).toFixed(1)}" y1="${Y(p[1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
  const arr = (p, q, col, w = 2.6, dash) => {
    const x1 = X(p[0]),
      y1 = Y(p[1]),
      x2 = X(q[0]),
      y2 = Y(q[1]),
      len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 3) return "";
    const g = Math.atan2(y2 - y1, x2 - x1),
      L = Math.min(10, len * 0.6),
      h = L * 0.45,
      bx = x2 - L * Math.cos(g),
      by = y2 - L * Math.sin(g);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx - h * Math.sin(g)).toFixed(1)},${(by + h * Math.cos(g)).toFixed(1)} ${(bx + h * Math.sin(g)).toFixed(1)},${(by - h * Math.cos(g)).toFixed(1)}" style="fill:${col}"/>`;
  };
  const lab = (p, t, col, dx = 0, dy = 0, an = "middle") =>
    `<text x="${(X(p[0]) + dx).toFixed(1)}" y="${(Y(p[1]) + dy).toFixed(1)}" text-anchor="${an}" style="fill:${col};font-size:15px;font-style:italic;pointer-events:none">${t}</text>`;
  out.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-width:440px;touch-action:none;user-select:none" role="img" aria-label="Gram-Schmidt met weinig cijfers: sleep a1 en a2 en bekijk of de berekende q2 loodrecht op q1 staat"></svg>`;
  const svg = out.firstChild;
  const draw = () => {
    const { a1, a2 } = A,
      R = cgs(a1, a2);
    const n1 = Math.hypot(...a1),
      e1 = [a1[0] / n1, a1[1] / n1],
      p = a1[0] * a2[0] + a1[1] * a2[1],
      proj = [(p / n1) * e1[0], (p / n1) * e1[1]];
    const ve = [a2[0] - proj[0], a2[1] - proj[1]],
      nv = Math.hypot(...ve),
      e2 = nv > 0 ? [ve[0] / nv, ve[1] / nv] : null;
    let s = "";
    for (let gx = Math.ceil(XR[0]); gx <= XR[1]; gx++)
      s += ln([gx, YR[0]], [gx, YR[1]], gx ? "var(--line)" : "var(--muted)", 1);
    for (let gy = Math.ceil(YR[0]); gy <= YR[1]; gy++)
      s += ln([XR[0], gy], [XR[1], gy], gy ? "var(--line)" : "var(--muted)", 1);
    s += `<circle cx="${X(0)}" cy="${Y(0)}" r="${S}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4"/>`;
    // de lijn door a₁, r₁₂q₁ en de rest v₂ (exact getekend)
    s += ln(
      [-e1[0] * 9, -e1[1] * 9],
      [e1[0] * 9, e1[1] * 9],
      "color-mix(in srgb, var(--accent) 30%, transparent)",
      1.2,
    );
    s += ln(proj, a2, "var(--muted)", 1.3, "4 4");
    s +=
      arr([0, 0], proj, "var(--accent)", 2, "6 4") +
      lab(proj, "r₁₂q₁", "var(--accent)", 0, 19);
    s += arr(proj, a2, "var(--warm)", 2.6);
    // exacte q₂ (grijs) en berekende q₂
    if (e2) s += arr([0, 0], e2, "var(--muted)", 2, "3 3");
    let ang = null;
    if (R.q2) {
      ang =
        (Math.acos(
          Math.max(
            -1,
            Math.min(
              1,
              (R.q1[0] * R.q2[0] + R.q1[1] * R.q2[1]) /
                (Math.hypot(...R.q1) * Math.hypot(...R.q2)),
            ),
          ),
        ) *
          180) /
        Math.PI;
    }
    const good = ang !== null && Math.abs(ang - 90) < 0.95,
      col = good ? "var(--ok)" : "var(--hot)";
    s +=
      arr([0, 0], R.q1, "var(--accent)", 3) +
      lab(R.q1, "q₁", "var(--accent)", 6, 18, "start");
    if (R.q2)
      s += arr([0, 0], R.q2, col, 3) + lab(R.q2, "q₂", col, -10, -6, "end");
    // a₁ en a₂, sleepbaar
    for (const k of ["a1", "a2"]) {
      const q = A[k],
        n = Math.hypot(...q) || 1;
      s += arr([0, 0], q, "var(--ink)", 2.6);
      s += `<circle data-k="${k}" cx="${X(q[0])}" cy="${Y(q[1])}" r="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.2;cursor:grab"/><circle data-k="${k}" cx="${X(q[0])}" cy="${Y(q[1])}" r="22" style="fill:transparent;cursor:grab"/>`;
      s += lab(
        q,
        k === "a1" ? "a₁" : "a₂",
        "var(--ink)",
        (20 * q[0]) / n,
        (-20 * q[1]) / n + 5,
      );
    }
    const mid = [(proj[0] + a2[0]) / 2, (proj[1] + a2[1]) / 2];
    if (nv * S > 18) s += lab(mid, "v₂", "var(--warm)", 10, 4, "start");
    const t =
      ang === null
        ? "v₂ = 0, geen q₂"
        : `hoek q₁, q₂ = ${ang.toFixed(1).replace(".", ",")}°`;
    s += `<text x="${W - 10}" y="22" text-anchor="end" style="fill:${col};font-size:15px;font-weight:600">${t}</text>`;
    const th =
      (Math.acos(Math.max(-1, Math.min(1, p / (n1 * Math.hypot(...a2))))) *
        180) /
      Math.PI;
    s += `<text x="${W - 10}" y="42" text-anchor="end" style="fill:var(--muted);font-size:14px">hoek a₁, a₂ = ${th.toFixed(th < 10 ? 1 : 0).replace(".", ",")}°</text>`;
    svg.innerHTML = s;
  };
  const toW = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const r = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [
      Math.max(XR[0] + 0.2, Math.min(XR[1] - 0.2, (r.x - X0) / S)),
      Math.max(YR[0] + 0.2, Math.min(YR[1] - 0.2, (Y0 - r.y) / S)),
    ];
  };
  svg.addEventListener("pointerdown", (e) => {
    const k = e.target.dataset && e.target.dataset.k;
    if (!k) return;
    drag = k;
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    let p = toW(e),
      n = Math.hypot(...p);
    if (n < 0.5) p = [(0.5 * p[0]) / (n || 1), (0.5 * p[1]) / (n || 1)];
    A[drag] = p;
    draw();
  });
  const end = () => {
    drag = null;
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  ui.select(
    c,
    "beduidende cijfers",
    [
      { v: 2, t: "2" },
      { v: 3, t: "3" },
      { v: 4, t: "4" },
      { v: 16, t: "16" },
    ],
    (v) => {
      D = +v;
      draw();
    },
    3,
  );
  draw();
};

/* Speler naast Algoritme 1: klassiek Gram-Schmidt lijn per lijn uitgevoerd op drie vectoren in 3D.
   Links licht de huidige regel op, rechts toont een draaibare 3D-figuur de toestand. */
const gsRun = (root) => {
  const fig = add(
    root,
    '<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 16px;align-items:flex-start"></div></figure>',
  );
  const row = fig.children[0];
  const alg = ui.algo("Algoritme 1 · Klassiek Gram-Schmidt", [
    "for j = 1 to n do",
    "    vⱼ = aⱼ",
    "    for i = 1 to j − 1 do",
    "        rᵢⱼ = qᵢ* aⱼ",
    "        vⱼ = vⱼ − rᵢⱼ qᵢ",
    "    end for",
    "    rⱼⱼ = ‖vⱼ‖₂",
    "    qⱼ = vⱼ / rⱼⱼ",
    "end for",
  ]);
  alg.classList.add("geel");
  alg.style.cssText = "flex:1 1 250px;max-width:330px;margin:0";
  row.appendChild(alg);
  const box = add(
    row,
    '<div style="flex:1 1 280px;min-width:0;max-width:420px"></div>',
  );
  const A = [
    [2.2, 0.4, 0],
    [1.2, 1.9, 0.2],
    [0.7, 0.9, 1.7],
  ];
  const sub = "₁₂₃",
    dt = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2],
    sc = (c, x) => x.map((z) => c * z),
    mn = (x, y) => x.map((z, k) => z - y[k]);
  const f2 = (x) => x.toFixed(2).replace("-", "−");
  /* het spoor: per uitgevoerde regel de toestand */
  const S = [],
    Q = [];
  for (let j = 0; j < 3; j++) {
    const J = sub[j];
    S.push({ ln: 1, j, q: Q.slice(), t: `j = ${j + 1}` });
    let v = A[j].slice();
    S.push({ ln: 2, j, q: Q.slice(), v, t: `v${J} = a${J}` });
    if (j === 0)
      S.push({
        ln: 3,
        j,
        q: Q.slice(),
        v,
        t: "geen i, er valt niets af te trekken",
      });
    for (let i = 0; i < j; i++) {
      const I = sub[i];
      S.push({ ln: 3, j, q: Q.slice(), v, t: `i = ${i + 1}` });
      const r = dt(Q[i], A[j]);
      S.push({
        ln: 4,
        j,
        q: Q.slice(),
        v,
        pr: { i, r },
        t: `r${I}${J} = q${I}ᵀa${J} = ${f2(r)}`,
      });
      const nv = mn(v, sc(r, Q[i]));
      S.push({
        ln: 5,
        j,
        q: Q.slice(),
        v: nv,
        old: v,
        pr: { i, r },
        t: `v${J} = v${J} − ${f2(r)} q${I}`,
      });
      v = nv;
    }
    if (j > 0)
      S.push({
        ln: 6,
        j,
        q: Q.slice(),
        v,
        t: `v${J} staat loodrecht op ${j === 1 ? "q₁" : "q₁ en q₂"}`,
      });
    const r = Math.hypot(...v);
    S.push({ ln: 7, j, q: Q.slice(), v, t: `r${J}${J} = ‖v${J}‖₂ = ${f2(r)}` });
    Q.push(sc(1 / r, v));
    S.push({
      ln: 8,
      j,
      q: Q.slice(),
      v,
      t: `q${J} = v${J} / ${f2(r)}, lengte 1`,
    });
  }
  S.push({
    ln: 9,
    j: 2,
    q: Q.slice(),
    t: "klaar, q₁, q₂, q₃ zijn orthonormaal",
  });
  /* draaibare 3D-figuur */
  box.innerHTML =
    '<svg viewBox="0 0 320 260" width="100%" style="display:block;touch-action:none;cursor:grab;user-select:none" role="img" aria-label="toestand van Gram-Schmidt in 3D"></svg>';
  const svg = box.firstChild;
  let az = -0.95,
    el = 0.4,
    drag = null,
    cur = 0;
  const P = (u) => {
    const x = u[0] * Math.cos(az) - u[1] * Math.sin(az),
      y = u[0] * Math.sin(az) + u[1] * Math.cos(az);
    return [62 + 72 * x, 175 - 72 * (u[2] * Math.cos(el) - y * Math.sin(el))];
  };
  const arr = (a, b, col, w = 2.6, dash) => {
    const [x1, y1] = P(a),
      [x2, y2] = P(b),
      len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 3) return "";
    const g = Math.atan2(y2 - y1, x2 - x1),
      L = Math.min(10, len * 0.6),
      h = L * 0.45,
      bx = x2 - L * Math.cos(g),
      by = y2 - L * Math.sin(g);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx - h * Math.sin(g)).toFixed(1)},${(by + h * Math.cos(g)).toFixed(1)} ${(bx + h * Math.sin(g)).toFixed(1)},${(by - h * Math.cos(g)).toFixed(1)}" style="fill:${col}"/>`;
  };
  const ln = (a, b, col, w, dash) => {
    const [x1, y1] = P(a),
      [x2, y2] = P(b);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
  };
  const lab = (p, t, col, dx = 6, dy = -6) => {
    const [x, y] = P(p);
    return `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" style="fill:${col};font-size:14px;font-style:italic;pointer-events:none">${t}</text>`;
  };
  /* label naast een vector: t ∈ [0,1] langs de vector, side = +1 of −1 loodrecht erop (op het scherm) */
  const side = (p, t, txt, col, sd) => {
    const [x0, y0] = P([0, 0, 0]),
      [x1, y1] = P(p),
      L = Math.hypot(x1 - x0, y1 - y0) || 1,
      nx = -(y1 - y0) / L,
      ny = (x1 - x0) / L;
    const x = x0 + t * (x1 - x0) + sd * 15 * nx,
      y = y0 + t * (y1 - y0) + sd * 15 * ny + 5;
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" style="fill:${col};font-size:14px;font-style:italic;pointer-events:none">${txt}</text>`;
  };
  const draw = () => {
    const s0 = S[cur];
    let s = "";
    // assen
    [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ].forEach((e) => {
      s += ln(sc(-0.3, e), sc(2.4, e), "var(--line)", 1);
    });
    // vlak van de q's die al klaar zijn (twee q's)
    if (s0.q.length >= 2) {
      const [u, w] = s0.q,
        c = (a, b) => u.map((z, k) => a * z + b * w[k]);
      s += `<polygon points="${[
        c(-0.4, -0.4),
        c(2.4, -0.4),
        c(2.4, 2.2),
        c(-0.4, 2.2),
      ]
        .map((p) =>
          P(p)
            .map((z) => z.toFixed(1))
            .join(","),
        )
        .join(
          " ",
        )}" style="fill:color-mix(in srgb, var(--accent) 10%, transparent);stroke:var(--line)"/>`;
    }
    // alle a's: vervaagd behalve de huidige
    const same = s0.v && Math.hypot(...mn(s0.v, A[s0.j])) < 1e-9 && s0.ln !== 8;
    A.forEach((a, k) => {
      const on = k === s0.j && s0.ln !== 9;
      s +=
        arr(
          [0, 0, 0],
          a,
          on ? "var(--ink)" : "color-mix(in srgb, var(--ink) 22%, transparent)",
          on ? 2.6 : 1.6,
        ) + (on && !same ? lab(a, "a" + sub[k], "var(--ink)") : "");
    });
    // de q's die al berekend zijn
    s0.q.forEach((q, k) => {
      const now = s0.ln === 8 && k === s0.j;
      s +=
        arr([0, 0, 0], q, "var(--accent)", now ? 3.6 : 3) +
        side(q, 0.75, "q" + sub[k], "var(--accent)", 1);
    });
    // projectie r_ij q_i en de rest v_j
    if (s0.pr) {
      const p = sc(s0.pr.r, s0.q[s0.pr.i]);
      s +=
        ln(A[s0.j], p, "var(--muted)", 1.2, "2 4") +
        arr([0, 0, 0], p, "var(--hot)", 2.4, "6 4") +
        side(
          p,
          1.45,
          `r${sub[s0.pr.i]}${sub[s0.j]}q${sub[s0.pr.i]}`,
          "var(--hot)",
          -1,
        );
      if (s0.old) s += ln(s0.old, s0.v, "var(--hot)", 1.3, "3 4");
    }
    if (s0.v && s0.ln !== 8)
      s +=
        arr([0, 0, 0], s0.v, "var(--warm)", 3) +
        (same
          ? lab(s0.v, `v${sub[s0.j]} = a${sub[s0.j]}`, "var(--warm)", 8, 4)
          : side(s0.v, 0.6, "v" + sub[s0.j], "var(--warm)", 1));
    s += `<text x="10" y="22" style="fill:var(--ink);font-size:15px;font-weight:600">${s0.t}</text>`;
    svg.innerHTML = s;
    alg.highlight(s0.ln);
  };
  svg.addEventListener("pointerdown", (e) => {
    drag = [e.clientX, e.clientY];
    svg.setPointerCapture(e.pointerId);
    svg.style.cursor = "grabbing";
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    az -= (e.clientX - drag[0]) * 0.01;
    el = Math.max(-0.1, Math.min(1.3, el + (e.clientY - drag[1]) * 0.01));
    drag = [e.clientX, e.clientY];
    draw();
  });
  const end = () => {
    drag = null;
    svg.style.cursor = "grab";
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  ui.stepper(
    fig,
    S.length,
    (k) => {
      cur = k;
      draw();
    },
    { fmt: (k) => k + 1 },
  );
};

lessons.push({
  id: "h2-gram-schmidt",
  title: "QR-factorisatie en Gram-Schmidt",
  lead: "Hoe maak je van een scheve basis een orthonormale? Met Gram-Schmidt trek je van elke nieuwe kolom de stukken langs de vorige richtingen af. Dat geeft een QR-factorisatie. In eindige precisie verliest de klassieke versie wel orthogonaliteit.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je hebt een paar basisvectoren die scheef op elkaar staan. Je wil loodrechte vectoren die dezelfde ruimte opspannen. Neem de eerste vector en maak hem lengte 1. Neem de tweede vector en trek het stuk af dat langs de eerste richting ligt. Wat overblijft, staat loodrecht op de eerste. Maak het lengte 1. Zo ga je verder met elke volgende vector.</p>
<p>De getallen die je onderweg aftrekt, vormen een bovendriehoeksmatrix \(R\). De loodrechte vectoren vormen een matrix \(Q\). Samen is \(A=QR\). Dat heet de QR-factorisatie. Ze is een van de belangrijkste ontbindingen van de numerieke lineaire algebra.</p>

<h2>Orthogonalisatieprocedures</h2>
<p>De eerste les toonde waarom een orthogonale basis belangrijk is. Deze les en de volgende twee leggen uit hoe je een orthonormale basis opstelt. Eerst zie je het verband tussen een geneste orthogonale basis en de QR-factorisatie. Daarna komen drie algoritmes, Gram-Schmidt, Givens-rotaties en Householder-transformaties.</p>

<h2>Relatie met de QR-factorisatie</h2>
<p>Vertrek van een basis \(a_1,\ldots,a_n\) van een \(n\)-dimensionale deelruimte van \(\mathbb{C}^m\), en zet die in de \(m\times n\)-matrix \(A=[a_1\ a_2\ \ldots\ a_n]\). Je wil die basis vervangen door een orthonormale basis \(q_1,\ldots,q_n\). Bovendien moet de basis <b>genest</b> zijn, in deze betekenis.</p>
$$\begin{aligned}\langle a_1\rangle&=\langle q_1\rangle\\\langle a_1,a_2\rangle&=\langle q_1,q_2\rangle\\\langle a_1,a_2,a_3\rangle&=\langle q_1,q_2,q_3\rangle\\&\;\;\vdots\\\langle a_1,a_2,\ldots,a_n\rangle&=\langle q_1,q_2,\ldots,q_n\rangle\end{aligned} \tag{2.17}$$
<p>Daaruit volgt dat \(a_1\) in de ruimte ligt die \(q_1\) opspant, dat \(a_2\) in de ruimte ligt die \(q_1\) en \(q_2\) opspannen, enzovoort.</p>
$$\begin{aligned}a_1&=r_{11}q_1\\a_2&=r_{12}q_1+r_{22}q_2\\a_3&=r_{13}q_1+r_{23}q_2+r_{33}q_3\\&\;\;\vdots\\a_n&=r_{1n}q_1+r_{2n}q_2+\cdots+r_{nn}q_n\end{aligned}$$
<figure class="fig-plot qr-nest" style="max-width:420px;margin-left:0"></figure>
<p>In matrixvorm wordt dat</p>
$$A=[q_1\ q_2\ \ldots\ q_n]\begin{bmatrix}r_{11}&r_{12}&r_{13}&\cdots&r_{1n}\\0&r_{22}&r_{23}&\cdots&r_{2n}\\0&0&r_{33}&\cdots&r_{3n}\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&r_{nn}\end{bmatrix}:=\hat Q\hat R, \tag{2.18}$$
<p>met \(\hat Q\in\mathbb{C}^{m\times n}\) en \(\hat R\in\mathbb{C}^{n\times n}\). Die ontbinding heet de <b>onvolledige QR-factorisatie</b> van \(A\). Er geldt</p>
$$\hat Q^*\hat Q=I_n. \tag{2.19}$$
<p>Voor \(m\ne n\) is \(\hat Q\) geen unitaire matrix, want ze is niet vierkant. Ze heeft wel orthonormale kolommen. Verderop in deze les zie je constructief dat de onvolledige QR-factorisatie uniek is als je het argument van de diagonaalelementen van \(\hat R\) vastlegt. Bij een reële matrix met reële factoren leg je het teken vast.</p>
<p><b>Opmerking 2.1.</b> Omdat \(a_1,\ldots,a_n\) een basis is, heeft \(A\) volle kolomrang. Vertrek je van een matrix \(A\) die geen volle kolomrang heeft, dan kan je niet aan (2.17) voldoen. Een factorisatie van de vorm (2.18) en (2.19) bestaat dan nog wel. De rang van \(\hat R\) is dan gelijk aan de rang van \(A\).</p>

<h2>De volledige QR-factorisatie</h2>
<p>Breid \(\hat Q\) uit met \(m-n\) kolommen \(q_{n+1},q_{n+2},\ldots,q_m\) die orthonormaal zijn op de kolommen van \(\hat Q\). Dan krijg je een unitaire matrix</p>
$$Q=[q_1\ \ldots\ q_n\ q_{n+1}\ \ldots\ q_m]=[\hat Q\ \ q_{n+1}\ \ldots\ q_m].$$
<p>Breid tegelijk \(\hat R\) uit met \(m-n\) nulrijen.</p>
$$R=\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1n}\\0&r_{22}&\cdots&r_{2n}\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&r_{nn}\\0&0&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&0\end{bmatrix}=\begin{bmatrix}\hat R\\0\end{bmatrix} \tag{2.20}$$
<p>Zo krijg je een <b>volledige QR-factorisatie</b> van \(A\),</p>
$$A=QR, \tag{2.21}$$
<p>met \(Q\) een unitaire \(m\times m\)-matrix en \(R\) een \(m\times n\)-bovendriehoeksmatrix. De extra kolommen van \(Q\) worden vermenigvuldigd met de nulrijen van \(R\), dus ze veranderen het product niet.</p>
<p>Vertrek je van een reële matrix \(A\), dan kan je \(Q\) en \(R\) reëel kiezen. De algoritmes in deze en de volgende lessen geven dan een factorisatie in reële matrices. De matrix \(Q\) voldoet dan aan \(Q^TQ=I\). Ze is een orthogonale matrix.</p>

<h2>Gram-Schmidt orthogonalisatie</h2>
<p>Algoritme 1 bepaalt \(\hat Q\) en \(\hat R\) kolom per kolom. Volg het hieronder lijn per lijn op drie vectoren in de ruimte. Sleep de figuur om te draaien.</p></div>`,
    );
    nestFig(root.querySelector(".qr-nest"));
    gsRun(root);
    add(
      root,
      tex`<div class="prose"><h3>Meetkundige betekenis</h3>
<p>Noem \(Q_{j-1}=[q_1,\ldots,q_{j-1}]\). De binnenste lus trekt van \(a_j\) het stuk langs elke vorige \(q_i\) af. Samen is dat de orthogonale projectie van \(a_j\) op \(\langle q_1,\ldots,q_{j-1}\rangle\).</p>
$$\begin{aligned}v_j&=a_j-r_{1j}q_1-r_{2j}q_2-\cdots-r_{j-1,j}q_{j-1}\\&=a_j-q_1(q_1^*a_j)-q_2(q_2^*a_j)-\cdots-q_{j-1}(q_{j-1}^*a_j)\\&=a_j-Q_{j-1}Q_{j-1}^*a_j\\&=a_j-P_{\langle q_1,\ldots,q_{j-1}\rangle}a_j.\end{aligned} \tag{2.22}$$
<p>De laatste stap volgt uit (2.15). Wat overblijft, staat dus loodrecht op \(q_1,\ldots,q_{j-1}\). Het is de projectie van \(a_j\) op het orthogonaal complement van \(\langle q_1,\ldots,q_{j-1}\rangle\). Je moet \(v_j\) enkel nog normaliseren tot \(q_j\).</p>
<p><b>Uniek op een teken na.</b> Ook \(-q_j\) heeft lengte 1 en staat loodrecht op de vorige vectoren. In \(\mathbb{C}^m\) geldt dat zelfs voor elke \(e^{i\phi}q_j\). Met de keuze \(r_{jj}=\|v_j\|_2\gt0\) leg je die vrijheid vast. Dan zijn \(\hat Q\) en \(\hat R\) uniek.</p>
<p><b>Klein voorbeeld.</b> Neem \(a_1=(3,4)\) en \(a_2=(2,1)\).</p>
$$r_{11}=\|a_1\|_2=5,\qquad q_1=\tfrac15(3,4).$$
$$r_{12}=q_1^Ta_2=\tfrac{6+4}5=2,\qquad v_2=a_2-2q_1=\tfrac15(4,-3).$$
$$r_{22}=\|v_2\|_2=1,\qquad q_2=\tfrac15(4,-3),\qquad \hat R=\begin{bmatrix}5&2\\0&1\end{bmatrix}.$$
<figure style="max-width:230px;margin:8px 0"><svg viewBox="0 0 200 228" width="100%" role="img" aria-label="a1 = (3,4), a2 = (2,1); a2 is 2q1 plus v2, en v2 staat loodrecht op q1"><line x1="16.0" y1="217.0" x2="180.0" y2="-1.8" style="stroke:color-mix(in srgb, var(--accent) 30%, transparent);stroke-width:1.2"/><line x1="40.0" y1="185.0" x2="154.0" y2="33.0" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><polygon points="160.0,25.0 157.6,35.7 150.4,30.3" style="fill:var(--ink)"/><line x1="40.0" y1="185.0" x2="111.1" y2="149.5" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><polygon points="120.0,145.0 113.1,153.5 109.0,145.4" style="fill:var(--ink)"/><line x1="40.0" y1="185.0" x2="82.0" y2="129.0" style="stroke:var(--hot);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:6 4"/><polygon points="88.0,121.0 85.6,131.7 78.4,126.3" style="fill:var(--hot)"/><line x1="88.0" y1="121.0" x2="112.0" y2="139.0" style="stroke:var(--warm);stroke-width:2.8;stroke-linecap:round"/><polygon points="120.0,145.0 109.3,142.6 114.7,135.4" style="fill:var(--warm)"/><line x1="40.0" y1="185.0" x2="58.0" y2="161.0" style="stroke:var(--accent);stroke-width:3;stroke-linecap:round"/><polygon points="64.0,153.0 61.6,163.7 54.4,158.3" style="fill:var(--accent)"/><line x1="40.0" y1="185.0" x2="64.0" y2="203.0" style="stroke:var(--accent);stroke-width:3;stroke-linecap:round"/><polygon points="72.0,209.0 61.3,206.6 66.7,199.4" style="fill:var(--accent)"/><polyline points="83.2,127.4 89.6,132.2 94.4,125.8" style="fill:none;stroke:var(--muted);stroke-width:1.2"/><text x="166" y="24" text-anchor="start" style="fill:var(--ink);font-size:14px;font-style:italic">a₁</text><text x="128" y="152" text-anchor="start" style="fill:var(--ink);font-size:14px;font-style:italic">a₂</text><text x="48" y="148" text-anchor="end" style="fill:var(--accent);font-size:14px;font-style:italic">q₁</text><text x="82" y="104" text-anchor="end" style="fill:var(--hot);font-size:14px;font-style:italic">2q₁</text><text x="110" y="114" text-anchor="start" style="fill:var(--warm);font-size:14px;font-style:italic">v₂</text><text x="84" y="214" text-anchor="start" style="fill:var(--accent);font-size:14px;font-style:italic">q₂</text></svg></figure>

<h2>Gram-Schmidt is niet numeriek stabiel</h2>
<p>Het algoritme van Gram-Schmidt is niet numeriek stabiel. Voor de stabiliteitsanalyse past de QR-factorisatie niet helemaal in het schema van Appendix B. Het resultaat bestaat namelijk niet enkel uit de factoren \(\hat Q\) en \(\hat R\). Er is ook een eis dat \(\hat Q\) orthogonaal is. In numerieke experimenten komen de berekende \(\hat Q\) en \(\hat R\) wel overeen met een factorisatie van een matrix die maar op machineprecisie na verschilt van \(A\). Maar bij groeiende \(n\) gaat de orthogonaliteit van de kolommen van \(\hat Q\) snel verloren.</p>
<p>Dat komt grotendeels door de opbouw van \(v_j\) in (2.22). Het probleem is groter als \(\|v_j\|_2\) klein is tegenover \(\|a_j\|_2\). Dan treden onvermijdelijk gevaarlijke aftrekkingen op. Een kleine \(\|v_j\|_2\) betekent dat \(a_j\) bijna in de ruimte van \(a_1,\ldots,a_{j-1}\) ligt. Hoe sterker de basis afwijkt van een orthogonale basis, hoe sneller de berekende \(\hat Q\) in eindige precisie haar orthogonaliteit verliest. Het extreme geval is een matrix \(A\) zonder volle rang. Dan is in theorie \(v_j=0\) voor een \(j\in\{1,\ldots,n\}\).</p>
<h3>Demo, wanneer staat \(q_2\) niet meer loodrecht?</h3>
<p>De computer rekent hier met weinig beduidende cijfers. Sleep \(a_2\) naar \(a_1\) toe. Wanneer staat de berekende \(q_2\) niet meer loodrecht op \(q_1\)?</p>
<figure class="fig-plot gs-fp" style="max-width:470px;margin-left:0"></figure>

<h2>Gewijzigd Gram-Schmidt</h2>
<p>Bij het <b>gewijzigde Gram-Schmidt-algoritme</b> is het verlies aan orthogonaliteit er nog, maar minder uitgesproken. Enkel regel 4 verschilt van het klassieke algoritme. Je neemt het inwendig product met de huidige rest \(v_j\), en niet met de oorspronkelijke kolom \(a_j\).</p></div>`,
    );
    const alg2 = ui.algo("Algoritme 2 · Gewijzigd Gram-Schmidt", [
      "for j = 1 to n do",
      "    vⱼ = aⱼ",
      "    for i = 1 to j − 1 do",
      "        rᵢⱼ = qᵢ* vⱼ",
      "        vⱼ = vⱼ − rᵢⱼ qᵢ",
      "    end for",
      "    rⱼⱼ = ‖vⱼ‖₂",
      "    qⱼ = vⱼ / rⱼⱼ",
      "end for",
    ]);
    alg2.highlight(4);
    root.appendChild(alg2);
    fpDemo(root.querySelector(".gs-fp"));
    add(
      root,
      tex`<div class="prose"><p>Wat is het principe erachter? De twee stappen in de binnenste lus berekenen samen \((I-P_{\langle q_i\rangle})v_j\). Bekijk nu de \(k\)-de kolom \(a_k\) van \(A\). Het klassieke algoritme verwijdert de stukken langs \(q_1,\ldots,q_{k-1}\) in één keer. Het berekent</p>
$$v=(I-P_{\langle q_1,\ldots,q_{k-1}\rangle})\,a_k, \tag{2.23}$$
<p>en normaliseert \(v\) daarna tot \(q_k\). Het gewijzigde algoritme verwijdert eerst het stuk langs \(q_1\), dan het stuk langs \(q_2\), enzovoort.</p>
$$v=(I-P_{\langle q_{k-1}\rangle})\cdots(I-P_{\langle q_2\rangle})(I-P_{\langle q_1\rangle})\,a_k \tag{2.24}$$
<p>Je gaat gemakkelijk na dat (2.23) en (2.24) wiskundig hetzelfde zijn. Werk het product in (2.24) uit. Je krijgt \(I\), dan \(-q_iq_i^*\) voor elke \(i\), en kruistermen met \(q_iq_i^*q_jq_j^*\). Omdat \(q_i^*q_j=0\) voor \(i\ne j\), vallen alle kruistermen weg. Wat overblijft, is \(I-\sum_iq_iq_i^*=I-P_{\langle q_1,\ldots,q_{k-1}\rangle}\) volgens (2.15).</p>
<p>Het grote verschil zit in de berekening van \(r_{ij}\). Het klassieke algoritme rekent het inwendig product van \(q_i\) en \(a_j\) rechtstreeks uit. Het gewijzigde algoritme rekent het inwendig product van \(q_i\) met een vector \(v_j\). Die vector heb je uit \(a_j\) gekregen door de stukken langs \(q_1,\ldots,q_{i-1}\) al te verwijderen. In theorie maakt dat geen verschil. In eindige precisie heeft het een gunstig effect op de voortplanting van fouten. Een aanwijzing daarvoor is dat \(\|v_j\|_2\le\|a_j\|_2\). Elke volgende projectie ruimt ook de afrondingsfout op die in de vorige stap in de richting van een eerdere \(q_i\) geslopen is.</p>
<p>Een klein voorbeeld toont het verschil. Neem de matrix van Läuchli met \(\varepsilon=10^{-8}\), zodat \(1+\varepsilon^2\) in dubbele precisie gelijk is aan \(1\).</p>
$$A=\begin{bmatrix}1&1&1\\\varepsilon&0&0\\0&\varepsilon&0\\0&0&\varepsilon\end{bmatrix}$$
<p>Beide varianten geven \(q_1=(1,\varepsilon,0,0)\) en \(q_2=\tfrac1{\sqrt2}(0,-1,1,0)\). Bij de derde kolom berekent het klassieke algoritme \(r_{23}=q_2^Ta_3=0\), want \(a_3\) heeft geen tweede of derde component. Het vindt dan \(q_3=\tfrac1{\sqrt2}(0,-1,0,1)\). Maar \(q_2^Tq_3=\tfrac12\). Die twee vectoren maken een hoek van 60° in plaats van 90°. Het gewijzigde algoritme rekent \(r_{23}\) met de rest \(v=a_3-q_1=(0,-\varepsilon,0,\varepsilon)\). Dan is \(r_{23}=\varepsilon/\sqrt2\ne0\), en je vindt \(q_3=\tfrac1{\sqrt6}(0,-1,-1,2)\). Nu is \(q_2^Tq_3=0\), en \(q_1^Tq_3\) is van de orde \(\varepsilon\). Het addendum gebruikt hier een \(3\times3\)-variant. Daar geven alle varianten exact dezelfde orthogonale \(Q\), dus zie je het effect niet.</p>

<h2>Herorthogonalisatie</h2>
<p>In de praktijk kan je de stabiliteit van Gram-Schmidt sterk verbeteren met een <b>herorthogonalisatie</b>. Er zijn twee varianten. De eerste wordt het meest gebruikt.</p>
<p><b>De stapsgewijze variant.</b> Bij Algoritme 1 vervang je regels 2 tot 6 door het volgende. Je orthogonaliseert de rest een tweede keer tegen dezelfde vectoren, en telt de correcties \(s_{ij}\) op bij \(r_{ij}\).</p></div>`,
    );
    root.appendChild(
      ui.algo("Stapsgewijze herorthogonalisatie (vervangt regels 2 tot 6)", [
        "vⱼ = aⱼ",
        "for i = 1 to j − 1 do",
        "    rᵢⱼ = qᵢ* aⱼ",
        "    vⱼ = vⱼ − rᵢⱼ qᵢ",
        "end for",
        "wⱼ = vⱼ",
        "for i = 1 to j − 1 do",
        "    sᵢⱼ = qᵢ* wⱼ",
        "    vⱼ = vⱼ − sᵢⱼ qᵢ",
        "    rᵢⱼ = rᵢⱼ + sᵢⱼ",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><p><b>De simultane variant.</b> Bereken eerst de onvolledige QR-factorisatie, met factoren \(\hat Q_1\) en \(\hat R_1\). Pas het algoritme dan opnieuw toe op de eerste factor. Dat geeft \(\hat Q_1\approx\hat Q_2\hat R_2\). Neem dan \(\hat Q=\hat Q_2\) en \(\hat R=\hat R_2\hat R_1\). Bij Algoritme 2 is dat meestal genoeg om orthogonale kolommen te krijgen. Bij Algoritme 1 moet je die procedure soms meermaals herhalen.</p>

<h2>Kosten en gebruik</h2>
<ul><li>Algoritme 1 en 2 vragen elk \(\sim2mn^2\) elementaire bewerkingen. Daarmee bedoelen we optellingen, aftrekkingen, vermenigvuldigingen en delingen met complexe getallen. Werk je enkel met data uit \(\mathbb{R}^m\), dan gaat het om bewerkingen met reële getallen.</li>
<li>Met herorthogonalisatie zijn beide algoritmes bijzonder geschikt voor grote problemen met \(m\gg n\), waar je enkel een onvolledige QR-factorisatie nodig hebt, dus een orthogonalisatie van de kolommen van \(A\). Voor vaste \(n\) groeit het aantal bewerkingen lineair met \(m\). Bij de algoritmes van de volgende twee lessen is dat niet zo.</li>
<li>De kolommen van \(A\) hoeven niet vooraf gekend te zijn. Je kan de orthonormale basis "on the fly" uitbreiden. Dat is belangrijk bij Krylovmethodes, zoals het algoritme van Arnoldi in hoofdstuk 9.</li>
<li>In principe kan je met Algoritme 1 en 2 ook een volledige QR-factorisatie berekenen. Breid \(A\) dan eerst uit tot een vierkante, inverteerbare \(m\times m\)-matrix, en beperk achteraf de \(R\)-factor tot de eerste \(n\) kolommen. Er bestaan wel betere, stabiele methodes met orthogonale transformaties. Die komen in de volgende twee lessen.</li></ul></div>`,
    );

    ui.quiz(root, {
      q: "Welk verschil is er tussen Algoritme 1 en Algoritme 2?",
      opts: [
        "Algoritme 2 normaliseert niet.",
        "Algoritme 2 berekent \\(r_{ij}\\) met de huidige rest \\(v_j\\) in plaats van met \\(a_j\\).",
        "Algoritme 2 werkt van de laatste kolom naar de eerste.",
      ],
      correct: 1,
      why: "Enkel regel 4 verschilt. Wiskundig geven beide hetzelfde resultaat, maar met \\(r_{ij}=q_i^*v_j\\) planten afrondingsfouten zich minder voort.",
    });
  },
});
