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

/* Demo op het einde: klassiek, gewijzigd en klassiek met herorthogonalisatie op dezelfde matrix, met de
   kolommen 1, x, x², … in 50 punten van [0, 1]. Echte dubbele precisie. Elk vakje toont |qᵢᵀqⱼ|. */
/* Inzoombare figuur bij A zonder volle rang: a₂ = 0.3 a₁. Exact is v₂ = 0, in dubbele precisie blijft
   er afrondingsfout over. Inzoomen op de top van a₂ toont het rooster van dubbele-precisiegetallen. */
const rankZoom = (fig) => {
  fig.innerHTML =
    '<p class="rz-cap" style="margin:0 0 8px;font-weight:600;min-height:3em"></p><div></div>';
  const cap = fig.children[0],
    out = fig.children[1];
  const W = 340,
    H = 240,
    S = 70,
    CX = 0.3,
    CY = 0.6;
  const a1 = [1, 2],
    a2 = [0.3, 0.6];
  const r11 = Math.hypot(...a1),
    q1 = a1.map((z) => z / r11),
    r12 = q1[0] * a2[0] + q1[1] * a2[1];
  const p = q1.map((z) => r12 * z),
    v = [a2[0] - p[0], a2[1] - p[1]],
    nv = Math.hypot(...v),
    q2 = v.map((z) => z / nv);
  out.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-width:460px" role="img" aria-label="Gram-Schmidt met a2 = 0.3 a1: afronding maakt v2 verschillend van nul"></svg>`;
  const svg = out.firstChild;
  const ulp = (x) => 2 ** (Math.floor(Math.log2(Math.abs(x))) - 52);
  const clip = (x1, y1, x2, y2) => {
    const lo = -400,
      hx = W + 400,
      hy = H + 400;
    let t0 = 0,
      t1 = 1;
    const dx = x2 - x1,
      dy = y2 - y1;
    for (const [pp, q] of [
      [-dx, x1 - lo],
      [dx, hx - x1],
      [-dy, y1 - lo],
      [dy, hy - y1],
    ]) {
      if (pp === 0) {
        if (q < 0) return null;
        continue;
      }
      const r = q / pp;
      if (pp < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
    }
    return t0 > t1
      ? null
      : [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy, t1 === 1];
  };
  const arrow = (x1, y1, x2, y2, col, w, dash, head = true) => {
    const cl = clip(x1, y1, x2, y2);
    if (!cl) return "";
    const [a, b, e, f, end] = cl,
      len = Math.hypot(e - a, f - b);
    if (len < 1) return "";
    const hd = head && end,
      g = Math.atan2(f - b, e - a),
      L = hd ? Math.min(11, len * 0.5) : 0,
      h = L * 0.45,
      bx = e - L * Math.cos(g),
      by = f - L * Math.sin(g);
    return (
      `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>` +
      (hd
        ? `<polygon points="${e.toFixed(1)},${f.toFixed(1)} ${(bx - h * Math.sin(g)).toFixed(1)},${(by + h * Math.cos(g)).toFixed(1)} ${(bx + h * Math.sin(g)).toFixed(1)},${(by - h * Math.cos(g)).toFixed(1)}" style="fill:${col}"/>`
        : "")
    );
  };
  const txt = (x, y, t, col, an = "start", ex = "") =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" style="fill:${col};font-size:14px;${ex}">${t}</text>`;
  const STEPS = [
    {
      z: 0,
      t: "a₂ = 0.3 a₁ heeft dezelfde richting als a₁. Dus v₂ = a₂ − r₁₂q₁ = 0.",
    },
    {
      z: 16,
      t: "De computer ziet alleen dubbele-precisie-roosterpunten.",
    },
    {
      z: 16,
      p: 1,
      t: "Na afronding landt r₁₂q₁ op een ander roosterpunt dan a₂.",
    },
    {
      z: 16,
      p: 1,
      v: 1,
      t: "Verschil v₂ ≠ 0, één roosterstap lang en wijst langs a₁.",
    },
    {
      z: 0,
      q: 1,
      t: "Normaliseren rekt die piepkleine v₂ op tot lengte 1. De berekende q₂ ligt op q₁, in plaats van loodrecht erop.",
    },
    {
      z: 0,
      q: 1,
      t: "Ligt aᵢ bijna in de ruimte van de vorige kolommen, dan bestaat vⱼ vooral uit afrondingsfouten. Normaliseren blaast dit op.",
    },
  ];
  const draw = (i) => {
    const st = STEPS[i],
      z = st.z;
    cap.textContent = st.t;
    const k = S * 10 ** z,
      X = (x) => W / 2 - 30 + (x - CX) * k,
      Y = (y) => H / 2 + 10 - (y - CY) * k;
    const ray = (u, col, w, dash, head) => {
      const tx = X(u[0]),
        ty = Y(u[1]),
        n = Math.hypot(...u),
        back = Math.min(n * k, 900);
      return arrow(
        tx - (back * u[0]) / n,
        ty + (back * u[1]) / n,
        tx,
        ty,
        col,
        w,
        dash,
        head,
      );
    };
    let s = "";
    const gx = ulp(CX) * k,
      gy = ulp(CY) * k;
    if (z) {
      for (let j = -60; j <= 60; j++) {
        const x = X(CX) + j * gx;
        if (x >= 0 && x <= W)
          s += `<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${H}" style="stroke:var(--line)"/>`;
      }
      for (let j = -60; j <= 60; j++) {
        const y = Y(CY) + j * gy;
        if (y >= 0 && y <= H)
          s += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}" style="stroke:var(--line)"/>`;
      }
    }
    {
      const d = [q1[0] * 700, -q1[1] * 700],
        cx0 = X(z ? CX : 0),
        cy0 = Y(z ? CY : 0),
        t0 = z ? -1 : -0.05;
      s += arrow(
        cx0 + t0 * d[0],
        cy0 + t0 * d[1],
        cx0 + d[0],
        cy0 + d[1],
        "color-mix(in srgb, var(--accent) 25%, transparent)",
        7,
        null,
        false,
      );
    }
    if (!z) {
      s += `<circle cx="${X(0)}" cy="${Y(0)}" r="3" style="fill:var(--muted)"/>`;
      s +=
        ray(a1, "color-mix(in srgb, var(--ink) 40%, transparent)", 2) +
        txt(
          X(a1[0]) + 8,
          Y(a1[1]) + 4,
          "a₁",
          "var(--muted)",
          "start",
          "font-style:italic",
        );
      if (st.q) {
        s +=
          ray([-q1[1], q1[0]], "var(--muted)", 2, "5 4") +
          txt(
            X(-q1[1]) + 6,
            Y(q1[0]) - 12,
            "verwacht q₂",
            "var(--muted)",
            "middle",
          );
        s +=
          ray(q1, "var(--accent)", 3.2) +
          ray([q2[0] * 1.3, q2[1] * 1.3], "var(--hot)", 2.6);
        s +=
          txt(
            X(q1[0]) - 10,
            Y(q1[1]) + 4,
            "q₁",
            "var(--accent)",
            "end",
            "font-style:italic",
          ) +
          txt(
            X(q2[0] * 1.3) + 10,
            Y(q2[1] * 1.3) + 4,
            "berekende q₂",
            "var(--hot)",
          );
      } else {
        s +=
          ray(a2, "var(--ink)", 2.6) +
          `<circle cx="${X(a2[0])}" cy="${Y(a2[1])}" r="7" style="fill:none;stroke:var(--hot);stroke-width:1.5"/>`;
        s += txt(
          X(a2[0]) + 12,
          Y(a2[1]) + 5,
          "top van a₂ = top van r₁₂q₁",
          "var(--ink)",
        );
      }
    } else {
      s += ray(a2, "var(--ink)", 2.6, null, false);
      s +=
        `<circle cx="${X(a2[0]).toFixed(1)}" cy="${Y(a2[1]).toFixed(1)}" r="5" style="fill:var(--ink)"/>` +
        txt(X(a2[0]) + 10, Y(a2[1]) - 6, "top van a₂", "var(--ink)");
      if (st.p)
        s +=
          `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="5" style="fill:var(--accent)"/>` +
          txt(X(p[0]) + 10, Y(p[1]) + 18, "top van r₁₂q₁", "var(--accent)");
      if (st.v)
        s +=
          arrow(X(p[0]), Y(p[1]), X(a2[0]), Y(a2[1]), "var(--hot)", 3.4) +
          txt(
            (X(p[0]) + X(a2[0])) / 2 - 12,
            (Y(p[1]) + Y(a2[1])) / 2 + 4,
            "v₂",
            "var(--hot)",
            "end",
            "font-style:italic;font-weight:600",
          );
      s += txt(
        W - 8,
        H - 10,
        "×10¹⁶ ingezoomd",
        "var(--muted)",
        "end",
        "font-size:12.5px",
      );
    }
    svg.innerHTML = s;
  };
  ui.stepper(fig, STEPS.length, draw, { fmt: (k) => k + 1 });
};

const duelDemo = (fig) => {
  fig.innerHTML = `<div class="controls"></div><div class="duel-plot" style="max-width:520px"></div>
    <div style="font-size:13px;color:var(--muted);margin:10px 0 4px"></div>
    <div style="display:flex;flex-wrap:wrap;gap:16px 24px"></div>
    <div style="display:flex;align-items:center;gap:8px;margin-top:12px;font-size:13px;color:var(--muted)"><span>loodrecht</span><span style="flex:0 1 220px;height:10px;border-radius:5px;background:linear-gradient(90deg,var(--surface-2),var(--hot))"></span><span>volledig scheef</span></div>`;
  const c = fig.children[0],
    plot = fig.children[1],
    row = fig.children[3],
    M = 50,
    MAX = 20;
  const A = Array.from({ length: MAX }, (_, k) =>
    Array.from({ length: M }, (_, i) => (i / (M - 1)) ** k),
  );
  const dot = (x, y) => x.reduce((t, z, i) => t + z * y[i], 0);
  const gs = (mgs, rondes) => {
    const Q = [];
    A.forEach((a) => {
      let v = a.slice();
      for (let r = 0; r < rondes; r++) {
        const w = v.slice();
        Q.forEach((q) => {
          const h = dot(q, mgs ? v : w);
          v = v.map((z, i) => z - h * q[i]);
        });
      }
      const nv = Math.sqrt(dot(v, v));
      Q.push(v.map((z) => z / nv));
    });
    // afwijking van 90° (in graden) tussen elk paar kolommen
    return Q.map((x) =>
      Q.map(
        (y) =>
          90 - (Math.acos(Math.min(1, Math.abs(dot(x, y)))) * 180) / Math.PI,
      ),
    );
  };
  const sup = (k) =>
    String(k)
      .replace("-", "⁻")
      .split("")
      .map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d] ?? d)
      .join("");
  const deg = (x) =>
    x < 1e-15
      ? "0°"
      : x >= 0.1
        ? x.toFixed(x >= 10 ? 0 : 1).replace(".", ",") + "°"
        : `10${sup(Math.round(Math.log10(x)))}°`;
  const P = [
    ["Klassiek", gs(false, 1)],
    ["Gewijzigd", gs(true, 1)],
    ["Klassiek, twee rondes", gs(false, 2)],
  ].map(([naam, G]) => {
    const el = add(
      row,
      `<div style="flex:1 1 150px;max-width:210px"><b>${naam}</b><svg viewBox="0 0 140 140" width="100%" style="display:block;margin:6px 0" role="img" aria-label="${naam}: afwijking van loodrecht tussen elk paar kolommen van Q"></svg><div style="font-size:14px"></div></div>`,
    );
    return { G, svg: el.children[1], out: el.children[2] };
  });
  const xs = Array.from({ length: M }, (_, i) => i / (M - 1));
  const draw = (n) => {
    plot.innerHTML = ui.plot({
      x: [0, 1],
      y: [0, 1],
      xlabel: "x",
      ylabel: "kolommen van A",
      height: 170,
      aria: "de kolommen 1, x, …, x^(n−1) van A",
      series: Array.from({ length: n }, (_, k) => ({
        pts: xs.map((x) => [x, x ** k]),
        color:
          k === n - 1
            ? "var(--hot)"
            : k >= n - 3 && n > 3
              ? "var(--warm)"
              : "color-mix(in srgb, var(--ink) 30%, transparent)",
        width: k === n - 1 ? 2.6 : 1.4,
      })),
    });
    P.forEach(({ G, svg, out }) => {
      const d = 140 / n;
      let s = "",
        worst = 0;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const g = G[i][j];
          if (i !== j) worst = Math.max(worst, g);
          // kleur op een logaritmische schaal: 10⁻¹² graden is nog grijs, 90 graden volledig rood
          const t =
            i === j
              ? 0
              : Math.max(
                  0,
                  Math.min(
                    1,
                    (Math.log10(Math.max(g, 1e-30)) + 12) /
                      (12 + Math.log10(90)),
                  ),
                );
          s += `<rect x="${(j * d + 0.6).toFixed(2)}" y="${(i * d + 0.6).toFixed(2)}" width="${(d - 1.2).toFixed(2)}" height="${(d - 1.2).toFixed(2)}" rx="1.5" style="fill:${i === j ? "var(--line)" : `color-mix(in srgb, var(--hot) ${Math.round(100 * t)}%, var(--surface-2))`}"/>`;
        }
      svg.innerHTML = s;
      const woord =
        worst < 1e-6
          ? ["recht", "--ok"]
          : worst < 1
            ? ["licht scheef", "--warm"]
            : ["scheef", "--hot"];
      out.innerHTML = `<b style="color:var(${woord[1]})">${woord[0]}</b><br><span style="color:var(--muted)">grootste afwijking ${deg(worst)}</span>`;
    });
  };
  ui.slider(
    c,
    { label: "aantal kolommen n", min: 2, max: MAX, step: 1, value: 4 },
    (v) => draw(+v),
  );

  draw(4);
};

/* Speler bij de herorthogonalisatie: j = 2 in het vlak, met q₁ = (1, 0) en a₂ = (5, 1).
   Elk inwendig product krijgt 10% rekenfout; de tweede ronde maakt die fout op een veel kleiner getal. */
const reorthRun = (root) => {
  const fig = add(
    root,
    '<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 16px;align-items:flex-start"></div></figure>',
  );
  const row = fig.children[0];
  const alg = ui.algo("Stapsgewijze herorthogonalisatie", [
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
  ]);
  alg.classList.add("geel");
  alg.style.cssText = "flex:1 1 230px;max-width:290px;margin:0";
  row.appendChild(alg);
  const box = add(
    row,
    '<div style="flex:1 1 300px;min-width:0;max-width:440px"><svg viewBox="0 0 420 180" width="100%" style="display:block" role="img" aria-label="a2 wordt twee keer loodrecht gemaakt op q1, met telkens tien procent rekenfout"></svg><p aria-live="polite" style="margin:8px 0 0;min-height:4.6em"></p></div>',
  );
  const svg = box.children[0],
    msg = box.children[1];
  /* r = wat al is afgetrokken (null: nog niets), s = de correctie die nu berekend is, n = naam van de rest */
  const S = [
    {
      ln: 1,
      r: null,
      n: "v₂ = a₂",
      t: "We maken \\(a_2\\) loodrecht op \\(q_1\\). Om het goed te zien, zit er op elk inwendig product <b>10% rekenfout</b>.",
    },
    {
      ln: 3,
      r: null,
      pr: 4.5,
      n: "v₂ = a₂",
      t: "<b>Ronde 1.</b> Exact is \\(r_{12}=5\\). Met 10% fout krijgen we \\(r_{12}=4{,}5\\).",
    },
    {
      ln: 4,
      r: 4.5,
      n: "v₂",
      t: "We trekken dus te weinig af. Er blijft \\(0{,}5\\) langs \\(q_1\\) over, en \\(v_2\\) staat scheef.",
    },
    { ln: 6, r: 4.5, n: "w₂", t: "Onthoud die scheve rest als \\(w_2\\)." },
    {
      ln: 8,
      r: 4.5,
      s: 0.45,
      n: "w₂",
      t: "<b>Ronde 2.</b> Exact is \\(s_{12}=0{,}5\\). Met weer 10% fout krijgen we \\(s_{12}=0{,}45\\).",
    },
    {
      ln: 9,
      r: 4.95,
      n: "v₂",
      t: "Nu blijft maar \\(0{,}05\\) over. De fout is nog altijd 10%, maar wel <b>10% van iets kleins</b>.",
    },
    {
      ln: 10,
      r: 4.95,
      n: "v₂",
      t: "Tel de correctie op, \\(r_{12}=4{,}5+0{,}45=4{,}95\\). Dat ligt veel dichter bij de exacte 5.",
    },
  ];
  const X = (x) => 22 + 72 * x,
    Y = (y) => 135 - 72 * y;
  const line = (x1, y1, x2, y2, css) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${css}"/>`;
  const arr = (x1, y1, x2, y2, col, w) => {
    const g = Math.atan2(y2 - y1, x2 - x1),
      L = 11,
      h = 5,
      bx = x2 - L * Math.cos(g),
      by = y2 - L * Math.sin(g);
    return (
      line(
        x1,
        y1,
        bx,
        by,
        `stroke:${col};stroke-width:${w};stroke-linecap:round`,
      ) +
      `<polygon points="${x2},${y2} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${col}"/>`
    );
  };
  const txt = (
    x,
    y,
    t,
    col,
    an = "middle",
    css = "font-size:15px;font-style:italic",
  ) =>
    `<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${col};${css}">${t}</text>`;
  const draw = (k) => {
    const o = S[k],
      AC = "var(--accent)",
      H = "var(--hot)",
      W = "var(--warm)",
      y0 = Y(0);
    let s = line(
      X(0),
      y0,
      415,
      y0,
      "stroke:color-mix(in srgb, var(--accent) 35%, transparent);stroke-width:1.5",
    );
    if (o.r !== null || o.pr) {
      s += line(
        X(5),
        y0,
        X(5),
        Y(1),
        "stroke:var(--muted);stroke-width:1.6;stroke-dasharray:5 4",
      );
      s += txt(
        X(5) + 5,
        y0 + 22,
        "5",
        "var(--muted)",
        "start",
        "font-size:14px",
      );
    }
    const p = o.pr || o.r;
    if (p)
      s +=
        line(
          X(0),
          y0,
          X(p),
          y0,
          `stroke:${H};stroke-width:3;stroke-dasharray:6 4`,
        ) +
        `<circle cx="${X(p)}" cy="${y0}" r="4" style="fill:${H}"/>` +
        txt(X(2.8), y0 + 24, `r₁₂ q₁`, H);
    s += arr(X(0), y0, X(1), y0, AC, 3) + txt(X(0.5), y0 + 24, "q₁", AC);
    if (o.r === null)
      s +=
        arr(X(0), y0, X(5), Y(1), W, 3) + txt(X(2.5) - 10, Y(0.5) - 14, o.n, W);
    else {
      s +=
        arr(
          X(0),
          y0,
          X(5),
          Y(1),
          "color-mix(in srgb, var(--ink) 30%, transparent)",
          1.8,
        ) + txt(X(2.5) - 10, Y(0.5) - 14, "a₂", "var(--muted)");
      s +=
        arr(X(o.r), y0, X(5), Y(1), W, 3.4) +
        txt(X((o.r + 5) / 2) - 12, Y(0.5) - 4, o.n, W, "end");
      if (o.s)
        s +=
          line(
            X(o.r),
            y0,
            X(o.r + o.s),
            y0,
            "stroke:var(--ok);stroke-width:5",
          ) + txt(X(4.55), y0 + 24, "s₁₂ q₁", "var(--ok)");
      const hoek = (Math.atan2(1, 5 - o.r) * 180) / Math.PI;
      s += txt(
        10,
        24,
        `hoek met q₁ = ${Math.round(hoek)}°`,
        hoek > 85 ? "var(--ok)" : H,
        "start",
        "font-size:17px;font-weight:600",
      );
    }
    svg.innerHTML = s;
    msg.innerHTML = o.t;
    ui.typeset(msg);
    alg.highlight(o.ln);
  };
  ui.stepper(fig, S.length, draw, { fmt: (k) => k + 1, speed: 2600 });
};

/* Speler naast Algoritme 1: klassiek Gram-Schmidt lijn per lijn uitgevoerd op drie vectoren in 3D.
   Links licht de huidige regel op, rechts toont een draaibare 3D-figuur de toestand. */
const gsRun = (root, mgs, unitair) => {
  const fig = add(
    root,
    '<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 16px;align-items:flex-start"></div></figure>',
  );
  const row = fig.children[0];
  const alg = ui.algo(
    unitair
      ? "Algoritme 5 · Klassiek Gram-Schmidt in een unitaire ruimte V"
      : mgs
      ? "Algoritme 2 · Gewijzigd Gram-Schmidt"
      : "Algoritme 1 · Klassiek Gram-Schmidt",
    [
      "for j = 1 to n do",
      "    vⱼ = aⱼ",
      "    for i = 1 to j − 1 do",
      unitair ? "        rᵢⱼ = (qᵢ, aⱼ)" : mgs ? "        rᵢⱼ = qᵢ* vⱼ" : "        rᵢⱼ = qᵢ* aⱼ",
      "        vⱼ = vⱼ − rᵢⱼ qᵢ",
      "    end for",
      unitair ? "    rⱼⱼ = ‖vⱼ‖" : "    rⱼⱼ = ‖vⱼ‖₂",
      "    qⱼ = vⱼ / rⱼⱼ",
      "end for",
    ],
  );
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
      const from = mgs ? v : A[j],
        r = dt(Q[i], from);
      S.push({
        ln: 4,
        j,
        q: Q.slice(),
        v,
        pr: { i, r, from },
        t: unitair ? `r${I}${J} = (q${I}, a${J}) = ${f2(r)}` : `r${I}${J} = q${I}ᵀ${mgs ? "v" : "a"}${J} = ${f2(r)}`,
      });
      const nv = mn(v, sc(r, Q[i]));
      S.push({
        ln: 5,
        j,
        q: Q.slice(),
        v: nv,
        old: v,
        pr: { i, r, from },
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
    S.push({ ln: 7, j, q: Q.slice(), v, t: `r${J}${J} = ‖v${J}‖${unitair ? "" : "₂"} = ${f2(r)}` });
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
        ln(s0.pr.from, p, "var(--muted)", 1.2, "2 4") +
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

DEMO.gsRun = gsRun; // ook gebruikt in h3 (Algoritme 5)

lessons.push({
  id: "h2-gram-schmidt",
  title: "QR-factorisatie en Gram-Schmidt",
  lead: "Hoe maak je van een scheve basis een orthonormale? Met Gram-Schmidt trek je van elke nieuwe kolom de stukken langs de vorige richtingen af. Dat geeft een QR-factorisatie. In eindige precisie verliest de klassieke versie wel orthogonaliteit.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Wat voeg jij nog toe?</h2>
<p>Stel, \(a_1\) wijst naar het oosten en \(a_2\) naar het noordoosten. Dan is \(a_2\) voor een deel oud nieuws, want naar het oosten kon je al. Alleen het stuk naar het noorden is nieuw. Gram-Schmidt stelt elke vector dezelfde vraag, <b>wat voeg jij nog toe?</b> Het oude stuk gaat eraf. Wat overblijft, staat loodrecht op alles wat je al had.</p>
$$a_2=\underbrace{r_{12}\,q_1}_{\text{oud nieuws}}+\underbrace{r_{22}\,q_2}_{\text{nieuw}}$$
<p>De richtingen komen in \(Q\), de hoeveelheden in \(R\). Meer is \(A=QR\) niet.</p>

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
<p><b>Uniek op een teken na.</b> Ook \(-q_j\) heeft lengte 1 en staat loodrecht op de vorige vectoren. In \(\mathbb{C}^m\) geldt dat zelfs voor elke \(e^{i\phi}q_j\). De normalisatie is dus uniek op een complex getal met modulus 1 na. Met de keuze \(r_{jj}=\|v_j\|_2\gt0\) leg je die vrijheid vast, want de diagonaalelementen van \(\hat R\) worden reëel en positief. Dan zijn \(\hat Q\) en \(\hat R\) uniek.</p>
<p><b>Klein voorbeeld.</b> Neem \(a_1=(3,4)\) en \(a_2=(2,1)\).</p>
$$r_{11}=\|a_1\|_2=5,\qquad q_1=\tfrac15(3,4).$$
$$r_{12}=q_1^Ta_2=\tfrac{6+4}5=2,\qquad v_2=a_2-2q_1=\tfrac15(4,-3).$$
$$r_{22}=\|v_2\|_2=1,\qquad q_2=\tfrac15(4,-3),\qquad \hat R=\begin{bmatrix}5&2\\0&1\end{bmatrix}.$$
<figure style="max-width:230px;margin:8px 0"><svg viewBox="0 0 200 228" width="100%" role="img" aria-label="a1 = (3,4), a2 = (2,1); a2 is 2q1 plus v2, en v2 staat loodrecht op q1"><line x1="16.0" y1="217.0" x2="180.0" y2="-1.8" style="stroke:color-mix(in srgb, var(--accent) 30%, transparent);stroke-width:1.2"/><line x1="40.0" y1="185.0" x2="154.0" y2="33.0" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><polygon points="160.0,25.0 157.6,35.7 150.4,30.3" style="fill:var(--ink)"/><line x1="40.0" y1="185.0" x2="111.1" y2="149.5" style="stroke:var(--ink);stroke-width:2.6;stroke-linecap:round"/><polygon points="120.0,145.0 113.1,153.5 109.0,145.4" style="fill:var(--ink)"/><line x1="40.0" y1="185.0" x2="82.0" y2="129.0" style="stroke:var(--hot);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:6 4"/><polygon points="88.0,121.0 85.6,131.7 78.4,126.3" style="fill:var(--hot)"/><line x1="88.0" y1="121.0" x2="112.0" y2="139.0" style="stroke:var(--warm);stroke-width:2.8;stroke-linecap:round"/><polygon points="120.0,145.0 109.3,142.6 114.7,135.4" style="fill:var(--warm)"/><line x1="40.0" y1="185.0" x2="58.0" y2="161.0" style="stroke:var(--accent);stroke-width:3;stroke-linecap:round"/><polygon points="64.0,153.0 61.6,163.7 54.4,158.3" style="fill:var(--accent)"/><line x1="40.0" y1="185.0" x2="64.0" y2="203.0" style="stroke:var(--accent);stroke-width:3;stroke-linecap:round"/><polygon points="72.0,209.0 61.3,206.6 66.7,199.4" style="fill:var(--accent)"/><polyline points="83.2,127.4 89.6,132.2 94.4,125.8" style="fill:none;stroke:var(--muted);stroke-width:1.2"/><text x="166" y="24" text-anchor="start" style="fill:var(--ink);font-size:14px;font-style:italic">a₁</text><text x="128" y="152" text-anchor="start" style="fill:var(--ink);font-size:14px;font-style:italic">a₂</text><text x="48" y="148" text-anchor="end" style="fill:var(--accent);font-size:14px;font-style:italic">q₁</text><text x="82" y="104" text-anchor="end" style="fill:var(--hot);font-size:14px;font-style:italic">2q₁</text><text x="110" y="114" text-anchor="start" style="fill:var(--warm);font-size:14px;font-style:italic">v₂</text><text x="84" y="214" text-anchor="start" style="fill:var(--accent);font-size:14px;font-style:italic">q₂</text></svg></figure>

<h2>Gram-Schmidt is niet numeriek stabiel</h2>
<p>Het algoritme van Gram-Schmidt is niet numeriek stabiel. Op papier geeft het perfect loodrechte vectoren, op een computer niet. In numerieke experimenten zie je twee dingen.</p>
<ul><li><b>Het product blijft goed.</b> De berekende \(\hat Q\) en \(\hat R\) vormen een factorisatie van een matrix die maar op machineprecisie na van \(A\) verschilt.</li>
<li><b>De loodrechte stand gaat verloren.</b> Bij groeiende \(n\) gaat de orthogonaliteit snel verloren. Hoe meer kolommen, hoe schever de kolommen van \(\hat Q\) op elkaar komen te staan.</li></ul>
<p>Een klein verschil tussen \(\hat Q\hat R\) en \(A\) volstaat hier dus niet. Je wil ook dat \(\hat Q\) orthogonaal is. Daarom past deze analyse niet helemaal in het schema van Appendix B.</p>
<p><b>Waar loopt het mis?</b> Grotendeels bij de opbouw van \(v_j\) in (2.22). Het probleem is groot als \(\|v_j\|_2\) klein is tegenover \(\|a_j\|_2\). Dat gebeurt als \(a_j\) bijna in de ruimte van \(a_1,\ldots,a_{j-1}\) ligt. Dan trek je twee bijna gelijke vectoren van elkaar af, een gevaarlijke aftrekking. De afrondingsfout wordt niet mee kleiner. Op een kleine \(v_j\) weegt ze dus zwaar door, en \(q_j\) wijst de verkeerde kant op.</p>
<figure style="display:flex;flex-wrap:wrap;gap:12px 28px;max-width:520px;margin:8px 0"><svg viewBox="0 0 220 198" style="flex:1 1 200px;max-width:240px;align-self:flex-end" role="img" aria-label="a_j ver van de ruimte: v_j is groot en de afrondingsfout verandert zijn richting weinig"><line x1="0" y1="170" x2="220" y2="170" style="stroke:color-mix(in srgb, var(--accent) 45%, transparent);stroke-width:1.5"/><text x="4.0" y="190.0" text-anchor="start" style="fill:var(--accent);font-size:13px">ruimte van q₁, …, q<tspan baseline-shift="sub" font-size="10">j−1</tspan></text><circle cx="63.3" cy="77.3" r="12" style="fill:color-mix(in srgb, var(--hot) 16%, transparent);stroke:var(--hot);stroke-width:1;stroke-dasharray:2 2"/><line x1="14.0" y1="170.0" x2="58.6" y2="86.1" style="stroke:var(--ink);stroke-width:2.4;stroke-linecap:round"/><polygon points="63.3,77.3 62.6,88.2 54.6,84.0" style="fill:var(--ink)"/><line x1="63.3" y1="170.0" x2="63.3" y2="87.3" style="stroke:var(--muted);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:4 3"/><polygon points="63.3,77.3 67.8,87.3 58.8,87.3" style="fill:var(--muted)"/><line x1="63.3" y1="170.0" x2="54.1" y2="93.2" style="stroke:var(--hot);stroke-width:2.8;stroke-linecap:round"/><polygon points="52.9,83.3 58.6,92.7 49.6,93.8" style="fill:var(--hot)"/><text x="79.3" y="81.3" text-anchor="start" style="fill:var(--ink);font-size:15px;font-style:italic">a<tspan baseline-shift="sub" font-size="11">j</tspan></text><text x="71.3" y="143.6" text-anchor="start" style="fill:var(--hot);font-size:15px;font-style:italic">v<tspan baseline-shift="sub" font-size="11">j</tspan></text><text x="4.0" y="20.0" text-anchor="start" style="fill:var(--ink);font-size:14px">a<tspan baseline-shift="sub" font-size="11">j</tspan> ver van de ruimte</text><text x="4.0" y="40.0" text-anchor="start" style="fill:var(--muted);font-size:14px">richting van v<tspan baseline-shift="sub" font-size="11">j</tspan> 7° fout</text></svg><svg viewBox="0 0 220 128" style="flex:1 1 200px;max-width:240px;align-self:flex-end" role="img" aria-label="a_j bijna in de ruimte: v_j is klein en dezelfde afrondingsfout verdraait zijn richting sterk"><line x1="0" y1="100" x2="220" y2="100" style="stroke:color-mix(in srgb, var(--accent) 45%, transparent);stroke-width:1.5"/><text x="4.0" y="120.0" text-anchor="start" style="fill:var(--accent);font-size:13px">ruimte van q₁, …, q<tspan baseline-shift="sub" font-size="10">j−1</tspan></text><circle cx="202.6" cy="76.8" r="12" style="fill:color-mix(in srgb, var(--hot) 16%, transparent);stroke:var(--hot);stroke-width:1;stroke-dasharray:2 2"/><line x1="14.0" y1="100.0" x2="192.7" y2="78.1" style="stroke:var(--ink);stroke-width:2.4;stroke-linecap:round"/><polygon points="202.6,76.8 193.2,82.5 192.1,73.6" style="fill:var(--ink)"/><line x1="202.6" y1="100.0" x2="202.6" y2="86.8" style="stroke:var(--muted);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:4 3"/><polygon points="202.6,76.8 207.1,86.8 198.1,86.8" style="fill:var(--muted)"/><line x1="202.6" y1="100.0" x2="197.4" y2="91.4" style="stroke:var(--hot);stroke-width:2.8;stroke-linecap:round"/><polygon points="192.2,82.8 201.2,89.1 193.5,93.7" style="fill:var(--hot)"/><text x="198.6" y="58.8" text-anchor="end" style="fill:var(--ink);font-size:15px;font-style:italic">a<tspan baseline-shift="sub" font-size="11">j</tspan></text><text x="186.6" y="94.0" text-anchor="end" style="fill:var(--hot);font-size:15px;font-style:italic">v<tspan baseline-shift="sub" font-size="11">j</tspan></text><text x="4.0" y="20.0" text-anchor="start" style="fill:var(--ink);font-size:14px">a<tspan baseline-shift="sub" font-size="11">j</tspan> bijna in de ruimte</text><text x="4.0" y="40.0" text-anchor="start" style="fill:var(--hot);font-size:14px">richting van v<tspan baseline-shift="sub" font-size="11">j</tspan> 31° fout</text></svg></figure>
<p>Hoe sterker de basis afwijkt van een orthogonale basis, hoe sneller de berekende \(\hat Q\) haar orthogonaliteit verliest. In het uiterste geval heeft \(A\) geen volle rang. Dan is in theorie \(v_j=0\), en blijft op de computer enkel afrondingsfout over.</p>
<p><b>Voorbeeld.</b> Neem \(a_1=(1,2)\) en \(a_2=(0.3,0.6)=0.3\,a_1\). Volg stap voor stap wat de computer van \(v_2\) maakt.</p>
<figure class="fig-plot gs-rank" style="max-width:490px;margin-left:0"></figure>

<h2>Gewijzigd Gram-Schmidt</h2>
<p>Bij het <b>gewijzigde Gram-Schmidt-algoritme</b> is het verlies aan orthogonaliteit er nog steeds, maar minder uitgesproken. Het verschilt enkel in regel 4. Het neemt het inwendig product met de huidige rest \(v_j\), en niet met de oorspronkelijke kolom \(a_j\). Volg het hieronder op dezelfde drie vectoren. De stippellijn vertrekt nu van de rest \(v_j\), niet van \(a_j\).</p></div>`,
    );
    rankZoom(root.querySelector(".gs-rank"));
    gsRun(root, true);
    add(
      root,
      tex`<div class="prose"><p><b>Waarom is dat beter?</b> De twee regels in de binnenste lus berekenen samen \((I-P_{\langle q_i\rangle})v_j\). Bekijk de \(k\)-de kolom \(a_k\). Het klassieke algoritme trekt alle stukken in één keer af van \(a_k\).</p>
$$v=(I-P_{\langle q_1,\ldots,q_{k-1}\rangle})\,a_k \tag{2.23}$$
<p>Het gewijzigde algoritme trekt ze één voor één af, telkens van wat al overblijft.</p>
$$v=(I-P_{\langle q_{k-1}\rangle})\cdots(I-P_{\langle q_2\rangle})(I-P_{\langle q_1\rangle})\,a_k \tag{2.24}$$
<p>Wiskundig is dat hetzelfde. Werk het product in (2.24) uit. Elke kruisterm bevat een \(q_i^*q_j=0\) en valt weg, zodat \(I-\sum_iq_iq_i^*\) overblijft. Het grote verschil zit in de berekening van \(r_{ij}\). Klassiek rekent \(q_i^*a_j\) rechtstreeks uit. Gewijzigd rekent met een vector \(v_j\) waaruit de stukken langs \(q_1,\ldots,q_{i-1}\) al weg zijn. In theorie maakt dat geen verschil. In eindige precisie heeft het een gunstig effect op de voortplanting van fouten. Een aanwijzing daarvoor is dat \(\|v_j\|_2\le\|a_j\|_2\). Zo ruimt elke projectie ook de afrondingsfout op die eerder in de richting van een vorige \(q_i\) sloop.</p>

<h2>Herorthogonalisatie</h2>
<p>Staat \(v_j\) na Gram-Schmidt nog een beetje scheef? <b>Doe het dan gewoon nog eens.</b> De tweede ronde veegt weg wat de eerste liet liggen. Dat maakt Gram-Schmidt in de praktijk veel stabieler. Er zijn twee varianten. De eerste wordt het meest gebruikt.</p>
<h3>De stapsgewijze variant</h3>
<p>Maak elke kolom meteen twee keer loodrecht, voor je aan de volgende begint. Dit vervangt regels 2 tot 6 van Algoritme 1. De correcties \(s_{ij}\) tel je op bij \(r_{ij}\), zodat \(\hat Q\hat R\) blijft kloppen. Volg het hieronder voor \(j=2\).</p></div>`,
    );
    reorthRun(root);
    add(
      root,
      tex`<div class="prose"><h3>De simultane variant</h3>
<p>Werk eerst de hele matrix af, en doe daarna alles opnieuw op het resultaat \(\hat Q_1\).</p>
$$A\approx\hat Q_1\hat R_1,\qquad \hat Q_1\approx\hat Q_2\hat R_2\quad\Rightarrow\quad A\approx\underbrace{\hat Q_2}_{\hat Q}\,\underbrace{\hat R_2\hat R_1}_{\hat R}$$
<p>Bij Algoritme 2 is één extra ronde meestal genoeg. Bij Algoritme 1 zijn er soms meer nodig.</p>

<h2>Kosten en gebruik</h2>
<ul><li>Algoritme 1 en 2 vragen elk \(\sim2mn^2\) elementaire bewerkingen. Daarmee bedoelen we optellingen, aftrekkingen, vermenigvuldigingen en delingen met complexe getallen. Werk je enkel met data uit \(\mathbb{R}^m\), dan gaat het om bewerkingen met reële getallen.</li>
<li>Met herorthogonalisatie zijn beide algoritmes bijzonder geschikt voor grote problemen met \(m\gg n\), waar je enkel een onvolledige QR-factorisatie nodig hebt, dus een orthogonalisatie van de kolommen van \(A\). Voor vaste \(n\) groeit het aantal bewerkingen lineair met \(m\). Bij de algoritmes van de volgende twee lessen is dat niet zo.</li>
<li>De kolommen van \(A\) hoeven niet vooraf gekend te zijn. Je kan de orthonormale basis "on the fly" uitbreiden. Dat is belangrijk bij Krylovmethodes, zoals het algoritme van Arnoldi in hoofdstuk 9.</li>
<li>In principe kan je met Algoritme 1 en 2 ook een volledige QR-factorisatie berekenen. Breid \(A\) dan eerst uit tot een vierkante, inverteerbare \(m\times m\)-matrix, en beperk achteraf de \(R\)-factor tot de eerste \(n\) kolommen. Er bestaan wel betere, stabiele methodes met orthogonale transformaties. Die komen in de volgende twee lessen.</li></ul></div>`,
    );

    add(
      root,
      tex`<div class="prose"><h2>Demo, wie houdt het recht?</h2>
<p>De kolommen \(1,x,\ldots,x^{n-1}\) lijken steeds meer op elkaar (bovenste plot). Verhoog \(n\). Welke versie van Gram-Schmidt houdt \(\hat Q\) loodrecht?</p>
<figure class="fig-plot gs-duel" style="max-width:700px;margin-left:0"></figure></div>`,
    );
    duelDemo(root.querySelector(".gs-duel"));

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
