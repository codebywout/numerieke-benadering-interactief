/* =====================================================================
   Hoofdstuk 6 · stap 3: Discrete benadering met splinefuncties (§6.2)
   ===================================================================== */
/* probleemstelling: meetpunten (x_r, f_r) en een functie y die er goed bij aansluit */
function h6ProbleemFiguur() {
  const xs = linspace(0.2, 4.8, 14),
    g = (x) => 1.1 + 0.55 * Math.sin(1.5 * x) + 0.08 * x,
    fs = xs.map((x, i) => g(x) + 0.14 * Math.sin(11 * i + 2));
  const X = (x) => 40 + x * 80,
    Y = (v) => 150 - v * 66;
  return h6Svg(
    130,
    "veertien meetpunten en een kromme y die er vlot tussen door loopt",
    h6Kromme(g, 0.2, 4.8, X, Y, "stroke:var(--accent);stroke-width:3") +
      xs.map((x, i) => h6Stip(X(x), Y(fs[i]), 4.5, "var(--hot)")).join(""),
  );
}

/* bewegende figuur: het gewicht van één meetpunt groeit, en de kleinste-kwadratenspline komt ernaartoe */
function h6GewichtAnimatie() {
  const k = 3,
    T = clamped(0, 5, [1.25, 2.5, 3.75], k),
    xs = linspace(0.1, 4.9, 16),
    zwaar = 7;
  const fs = xs.map(
    (x, i) =>
      1.1 +
      0.4 * Math.sin(1.4 * x) +
      0.1 * Math.sin(9 * i + 1) +
      (i === zwaar ? 0.85 : 0),
  );
  const X = (x) => 40 + x * 80,
    Y = (v) => 160 - v * 62,
    xx = linspace(0, 5, 121);
  /* van gewicht 1 naar 30 en terug, met even stilstaan aan beide kanten */
  const t = [0, 0, 0.2, 0.4, 0.6, 0.8, 1, 1, 1, 0.8, 0.6, 0.4, 0.2, 0];
  const fits = t.map(
    (a) =>
      splineFit(
        xs,
        fs,
        xs.map((_, i) => (i === zwaar ? Math.pow(30, a) : 1)),
        T,
        k,
      ).y,
  );
  const anim = (attr, values) =>
    '<animate attributeName="' +
    attr +
    '" values="' +
    values.join(";") +
    '" dur="7s" repeatCount="indefinite"/>';
  const lijnen = fits.map((y) =>
    xx.map((x) => X(x).toFixed(1) + "," + Y(y(x)).toFixed(1)).join(" "),
  );
  const stil = xx
    .map((x) => X(x).toFixed(1) + "," + Y(fits[0](x)).toFixed(1))
    .join(" ");
  let h =
    '<polyline points="' +
    stil +
    '" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>' +
    '<polyline points="' +
    stil +
    '" style="fill:none;stroke:var(--accent);stroke-width:3">' +
    anim("points", lijnen) +
    "</polyline>" +
    xs
      .map((x, i) =>
        i === zwaar ? "" : h6Stip(X(x), Y(fs[i]), 4, "var(--hot)"),
      )
      .join("") +
    '<circle cx="' +
    X(xs[zwaar]) +
    '" cy="' +
    Y(fs[zwaar]) +
    '" r="4" style="fill:var(--warm)">' +
    anim(
      "r",
      t.map((a) => 4 + 7 * a),
    ) +
    "</circle>";
  return h6Svg(
    148,
    "animatie: als het gewicht van een meetpunt groeit, wordt de kubische spline naar dat punt getrokken",
    h,
  );
}

/* bewegende figuur: in de drager van N_j ligt geen meetpunt, dus c_j mag alles zijn (k = 1) */
function h6LegeDragerAnimatie() {
  const X = (x) => 40 + x * 66,
    Y = (v) => 140 - v * 70;
  const c = [0.7, 1.15, 0.85, 0, 0.95, 0.65, 1.05];
  const pad = (cj) =>
    c.map((v, i) => X(i) + "," + Y(i === 3 ? cj : v)).join(" ");
  const s = (x) => {
    const i = Math.min(5, Math.floor(x));
    return c[i] + (c[i + 1] - c[i]) * (x - i);
  };
  const xs = [0.15, 0.55, 0.95, 1.35, 1.75, 4.25, 4.65, 5.05, 5.45, 5.85];
  const waarden = [1, 1.6, 1, 0.2, 1].map(pad).join(";");
  return h6Svg(
    186,
    "animatie: geen meetpunt ligt in de drager van N j, dus de coefficient c j kan veranderen zonder dat de fout in de meetpunten verandert",
    '<rect x="' +
      X(2) +
      '" y="10" width="' +
      (X(4) - X(2)) +
      '" height="166" style="fill:var(--warm);opacity:.08"/>' +
      '<polyline points="' +
      X(2) +
      ",176 " +
      X(3) +
      ",140 " +
      X(4) +
      ',176" style="fill:none;stroke:var(--warm);stroke-width:2"/>' +
      h6Tekst(X(3), 176, "Nⱼ", "var(--warm)") +
      '<polyline points="' +
      pad(1) +
      '" style="fill:none;stroke:var(--accent);stroke-width:3">' +
      '<animate attributeName="points" values="' +
      waarden +
      '" dur="6s" repeatCount="indefinite"/></polyline>' +
      xs
        .map((x, i) =>
          h6Stip(X(x), Y(s(x) + 0.09 * Math.sin(5 * i + 1)), 4.5, "var(--hot)"),
        )
        .join(""),
  );
}

/* bandstructuur: de dragers van N_i en N_{i+4} (kubisch) overlappen niet, dus hun product is overal nul */
function h6BandFiguur() {
  const T = linspace(0, 11, 12),
    X = (x) => 160 + x * 28.5,
    Y = (v) => 100 - v * 110;
  const kromme = (j, stijl) =>
    h6Kromme((x) => Nrec(T, j, 4, x), j, j + 4, X, Y, stijl);
  let h = h6Lijn(X(0), Y(0), X(11), Y(0), "stroke:var(--line);stroke-width:2");
  [0, 2, 3, 4, 6, 7].forEach(
    (j) => (h += kromme(j, "stroke:var(--line);stroke-width:1.5")),
  );
  [
    [1, "var(--accent)", "Nᵢ"],
    [5, "var(--warm)", "Nᵢ₊₄"],
  ].forEach(([j, kl, naam]) => {
    h +=
      kromme(j, "stroke:" + kl + ";stroke-width:3") +
      h6Tekst(X(j + 2), Y(2 / 3) - 8, naam, kl) +
      h6Lijn(
        X(j) + 2,
        112,
        X(j + 4) - 2,
        112,
        "stroke:" + kl + ";stroke-width:5",
      ) +
      h6Tekst(X(j + 2), 132, "drager", kl);
  });
  /* links: de normaalmatrix 8×8 (dezelfde acht B-splines); ingekleurd is de band |i − j| ≤ 3 */
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const band = Math.abs(r - c) <= 3,
        gekozen = (r === 1 && c === 5) || (r === 5 && c === 1);
      h +=
        '<rect x="' +
        (2 + c * 17) +
        '" y="' +
        (2 + r * 17) +
        '" width="15" height="15" rx="3" style="fill:' +
        (band ? "var(--accent)" : "var(--line)") +
        ";fill-opacity:" +
        (band ? 0.75 : 0.25) +
        (gekozen ? ";stroke:var(--warm);stroke-width:2.5" : "") +
        '"/>';
      if (gekozen)
        h += h6Tekst(2 + c * 17 + 7.5, 2 + r * 17 + 12, "0", "var(--warm)");
    }
  return h6Svg(
    138,
    "links de normaalmatrix met bandstructuur, rechts twee kubische B-splines met indices die 4 verschillen en dragers die niet overlappen",
    h,
  );
}

/* overgedetermineerd: 14 vergelijkingen (de meetpunten) voor n + k = 2 + 3 = 5 onbekenden (de B-splines) */
function h6StrijdigFiguur() {
  const k = 3,
    T = clamped(0, 5, [2.5], k),
    xs = linspace(0.15, 4.85, 14),
    fs = xs.map(
      (x, i) => 1.1 + 0.45 * Math.sin(1.5 * x) + 0.25 * Math.sin(11 * i + 2),
    ),
    y = splineFit(
      xs,
      fs,
      xs.map(() => 1),
      T,
      k,
    ).y;
  const X = (x) => 40 + x * 80,
    Y = (v) => 165 - v * 70;
  let h = "";
  h += h6Kromme(y, 0, 5, X, Y, "stroke:var(--accent);stroke-width:3");
  xs.forEach((x, i) => {
    h +=
      h6Lijn(
        X(x),
        Y(fs[i]),
        X(x),
        Y(y(x)),
        "stroke:var(--warm);stroke-width:2.5",
      ) + h6Stip(X(x), Y(fs[i]), 4.5, "var(--hot)");
  });
  [0, 1, 2, 3, 4].forEach((m) => {
    h +=
      h6Kromme(
        (x) => Nrec(T, m, k + 1, Math.min(x, 4.9999)),
        0,
        5,
        X,
        (v) => 192 - v * 46,
        "stroke:var(--accent);stroke-width:2",
      ) +
      h6Tekst(
        X((T[m + 1] + T[m + 2] + T[m + 3]) / 3),
        210,
        ["c₋₃", "c₋₂", "c₋₁", "c₀", "c₁"][m],
        "var(--accent)",
      );
  });
  return h6Svg(
    218,
    "veertien meetpunten geven veertien vergelijkingen; twee deelintervallen en graad drie geven vijf B-splines en dus vijf onbekende coëfficiënten",
    h,
  );
}

/* de rechthoekige matrix DA (N = 10, n + k = 7, k = 3): per rij 4 opeenvolgende niet-nullen, als een trap */
const H6_START = [0, 0, 0, 1, 1, 2, 2, 3, 3, 3];
const h6Cel = (x, y, kl, op, extra) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="22" height="16" rx="3" style="fill:' +
  kl +
  '" fill-opacity="' +
  op +
  '">' +
  (extra || "") +
  "</rect>";
const h6Anim = (attr, values, dur) =>
  '<animate attributeName="' +
  attr +
  '" values="' +
  values.join(";") +
  '" dur="' +
  dur +
  's" calcMode="discrete" repeatCount="indefinite"/>';
/* plot naast de matrix: per beeld de vetgedrukte B-splines (zelfde nummers als de kolommen) en het meetpunt van de rij (−1: geen) */
function h6RijPlot(actief, punt, dur) {
  const x = [0.2, 0.5, 0.8, 1, 1.5, 2.3, 2.7, 3.2, 3.5, 3.8],
    T = linspace(-3, 7, 11),
    PX = (t) => 200 + (t + 1) * 45.5,
    PY = (v) => 150 - v * 150;
  let h = h6Lijn(
    PX(0),
    PY(0),
    PX(4),
    PY(0),
    "stroke:var(--line);stroke-width:2",
  );
  for (let t = 0; t <= 4; t++)
    h +=
      h6Lijn(
        PX(t),
        PY(0) - 4,
        PX(t),
        PY(0) + 4,
        "stroke:var(--muted);stroke-width:2",
      ) + h6Tekst(PX(t), PY(0) + 20, "t" + "₀₁₂₃₄"[t], "var(--muted)");
  for (let c = 0; c < 7; c++) {
    const g = (t) => Nrec(T, c, 4, t),
      l = Math.max(-1, c - 3),
      r = Math.min(5, c + 1);
    h +=
      h6Tekst(4 + c * 24 + 11, 14, c + 1, "var(--muted)") +
      h6Tekst(PX(c - 1), PY(2 / 3) - 8, c + 1, "var(--muted)") +
      h6Kromme(g, l, r, PX, PY, "stroke:var(--line);stroke-width:1.5") +
      '<g opacity="0">' +
      h6Anim(
        "opacity",
        actief.map((a) => (a[c] ? 1 : 0)),
        dur,
      ) +
      h6Kromme(g, l, r, PX, PY, "stroke:var(--accent);stroke-width:3") +
      "</g>";
  }
  x.forEach((t) => {
    h += h6Stip(PX(t), PY(0), 3, "var(--muted)");
  });
  h +=
    '<circle r="6" cy="' +
    PY(0) +
    '" style="fill:var(--warm)">' +
    h6Anim(
      "cx",
      punt.map((i) => PX(x[Math.max(0, i)])),
      dur,
    ) +
    h6Anim(
      "opacity",
      punt.map((i) => (i < 0 ? 0 : 1)),
      dur,
    ) +
    "</circle>";
  return h;
}

function h6TrapAnimatie() {
  const X = (c) => 4 + c * 24,
    Y = (r) => 22 + r * 18;
  const nz = H6_START.map((s, r) =>
    Array.from({ length: 7 }, (_, c) => c >= s && c < s + (r === 3 ? 3 : 4)),
  );
  let h = "";
  nz.forEach((rij, r) =>
    rij.forEach((v, c) => {
      h += h6Cel(
        X(c),
        Y(r),
        v ? "var(--accent)" : "var(--line)",
        v ? 0.75 : 0.25,
      );
    }),
  );
  h +=
    '<rect x="' +
    (X(0) - 3) +
    '" y="' +
    (Y(0) - 1) +
    '" width="172" height="18" rx="4" style="fill:none;stroke:var(--warm);stroke-width:2.5">' +
    h6Anim(
      "y",
      H6_START.map((_, r) => Y(r) - 1),
      12,
    ) +
    "</rect>";
  h += h6RijPlot(
    nz,
    H6_START.map((_, r) => r),
    12,
  );
  return h6Svg(
    204,
    "animatie: links wordt de matrix rij per rij aangeduid, rechts staat het bijbehorende meetpunt met de B-splines die daar niet nul zijn",
    h,
  );
}

/* Givens-rotaties maken kolom per kolom de elementen onder de diagonaal nul; de bandvorm blijft */
function h6GivensAnimatie() {
  const X = (c) => 4 + c * 24,
    Y = (r) => 22 + r * 18;
  const nz = H6_START.map((s, r) =>
    Array.from({ length: 7 }, (_, c) => c >= s && c < s + (r === 3 ? 3 : 4)),
  );
  const beelden = [{ nz: nz.map((a) => a.slice()), rijen: [] }];
  for (let j = 0; j < 7; j++) {
    for (let r = j + 1; r < 10; r++) {
      if (!nz[r][j]) continue;
      const unie = nz[j].map((v, c) => v || nz[r][c]);
      nz[j] = unie.slice();
      nz[r] = unie.slice();
      nz[r][j] = false;
      beelden.push({ nz: nz.map((a) => a.slice()), rijen: [j, r] });
    }
  }
  for (let i = 0; i < 6; i++)
    beelden.push({ nz: beelden[beelden.length - 1].nz, rijen: [] });
  const dur = (beelden.length * 0.8).toFixed(1);
  let h = "";
  for (let r = 0; r < 10; r++)
    for (let c = 0; c < 7; c++) {
      h += h6Cel(X(c), Y(r), "var(--line)", 0.25);
      h += h6Cel(
        X(c),
        Y(r),
        "var(--accent)",
        beelden[0].nz[r][c] ? 0.75 : 0,
        h6Anim(
          "fill-opacity",
          beelden.map((b) => (b.nz[r][c] ? 0.75 : 0)),
          dur,
        ),
      );
      h += h6Cel(
        X(c),
        Y(r),
        "var(--warm)",
        0,
        h6Anim(
          "fill-opacity",
          beelden.map((b) => (b.rijen.includes(r) && b.nz[r][c] ? 0.9 : 0)),
          dur,
        ),
      );
    }
  /* rechts: de B-spline van de kolom die leeggemaakt wordt, en het meetpunt van de rij waarin een element verdwijnt */
  h += h6RijPlot(
    beelden.map((b) => Array.from({ length: 7 }, (_, c) => c === b.rijen[0])),
    beelden.map((b) => (b.rijen.length ? b.rijen[1] : -1)),
    dur,
  );
  return h6Svg(
    204,
    "animatie: Givens-rotaties maken de elementen onder de diagonaal een voor een nul, tot een bovendriehoeksmatrix R met bandvorm overblijft",
    h,
  );
}

/* voorbeeld 6.1: ligging van de 12 meetpunten t.o.v. de knooppunten, en de structuur van DA */
function h6VoorbeeldFiguur() {
  const plaats = [0, 0.5, 1, 1.33, 1.67, 2.33, 2.67, 3, 4.33, 4.67, 5.33, 5.67],
    X = (t) => 30 + t * 70,
    onder = (i) => "₀₁₂₃₄₅₆₇₈₉"[i],
    getal = (i) =>
      String(i)
        .split("")
        .map((c) => onder(+c))
        .join("");
  let h = h6Lijn(X(0), 28, X(6), 28, "stroke:var(--line);stroke-width:2");
  for (let i = 0; i <= 6; i++)
    h +=
      h6Lijn(X(i), 20, X(i), 36, "stroke:var(--muted);stroke-width:2") +
      h6Tekst(X(i), 52, "t" + onder(i), "var(--muted)");
  plaats.forEach((t, r) => {
    const kl = Number.isInteger(t) ? "var(--warm)" : "var(--accent)";
    h += h6Stip(X(t), 28, 5, kl) + h6Tekst(X(t), 13, r + 1, kl);
  });
  ["−3", "−2", "−1", "0", "1", "2", "3", "4", "5"].forEach((c, j) => {
    h += h6Tekst(151 + j * 22, 82, c, "var(--muted)");
  });
  h += h6Tekst(116, 82, "c:", "var(--muted)");
  plaats.forEach((t, r) => {
    const knoop = Number.isInteger(t),
      eerste = Math.floor(t);
    h += h6Tekst(116, 101 + r * 17, "x" + getal(r + 1), "var(--muted)");
    for (let j = 0; j < 9; j++) {
      const vol = j >= eerste && j < eerste + (knoop ? 3 : 4);
      h +=
        '<rect x="' +
        (141 + j * 22) +
        '" y="' +
        (89 + r * 17) +
        '" width="20" height="15" rx="3" style="fill:' +
        (vol ? (knoop ? "var(--warm)" : "var(--accent)") : "var(--line)") +
        '" fill-opacity="' +
        (vol ? 0.85 : 0.25) +
        '"/>';
    }
  });
  return h6Svg(
    296,
    "de twaalf meetpunten ten opzichte van de knooppunten, en daaronder de trapvormige structuur van de matrix DA",
    h,
  );
}

/* dezelfde 30 meetpunten met 4 inwendige knooppunten: gelijk verdeeld of dichter bij de piek */
function h6KnoopFiguur() {
  const xs = linspace(0, 5, 30),
    fs = xs.map(
      (x, i) => 1 / (1 + ((x - 1.6) / 0.3) ** 2) + 0.03 * Math.sin(11 * i + 2),
    );
  const Y = (v) => 100 - v * 85;
  let h = "";
  [
    [8, [1, 2, 3, 4]],
    [248, [1.15, 1.6, 2.05, 3.2]],
  ].forEach(([x0, knopen]) => {
    const X = (x) => x0 + x * 44.8,
      y = splineFit(
        xs,
        fs,
        xs.map(() => 1),
        clamped(0, 5, knopen, 3),
        3,
      ).y;
    h += h6Kromme(y, 0, 5, X, Y, "stroke:var(--accent);stroke-width:2.5");
    xs.forEach((x, i) => (h += h6Stip(X(x), Y(fs[i]), 3, "var(--hot)")));
    knopen.forEach(
      (t) =>
        (h += h6Lijn(
          X(t),
          117,
          X(t),
          129,
          "stroke:var(--warm);stroke-width:3",
        )),
    );
  });
  return h6Svg(
    134,
    "links gelijk verdeelde knooppunten volgen de piek slecht, rechts knooppunten rond de piek volgen ze goed",
    h,
  );
}

/* kubische spline op [0, 2] met l samenvallende knooppunten in 1: de afgeleide van orde 4 − l is daar discontinu */
function h6MultipliciteitFiguur() {
  let h = "";
  [
    [1, [0.15, 0.9, 1, 0.25, 0.55]],
    [3, [0.1, 0.2, 0.35, 1, 0.45, 0.3, 0.35]],
    [4, [0.15, 0.4, 0.85, 0.95, 0.35, 0.2, 0.3, 0.6]],
  ].forEach(([l, c], p) => {
    const T = [0, 0, 0, 0, ...Array(l).fill(1), 2, 2, 2, 2],
      X = (x) => 16 + p * 164 + x * 60,
      Y = (v) => 90 - v * 75,
      s = (x) => c.reduce((som, ci, i) => som + ci * Nrec(T, i, 4, x), 0);
    h +=
      h6Kromme(s, 0, 0.99999, X, Y, "stroke:var(--accent);stroke-width:3") +
      h6Kromme(s, 1, 1.99999, X, Y, "stroke:var(--accent);stroke-width:3") +
      h6Lijn(X(0), 96, X(2), 96, "stroke:var(--line);stroke-width:2");
    for (let m = 0; m < l; m++)
      h += h6Lijn(
        X(1) + (m - (l - 1) / 2) * 6,
        90,
        X(1) + (m - (l - 1) / 2) * 6,
        102,
        "stroke:var(--warm);stroke-width:3",
      );
    h += h6Tekst(X(1), 120, "l = " + l, "var(--muted)");
  });
  return h6Svg(
    126,
    "drie kubische splines met 1, 3 en 4 samenvallende knooppunten: vloeiend, met een knik en met een sprong",
    h,
  );
}

lessons.push({
  id: "h6-splinefit",
  title: "Splines door meetpunten",
  lead: "Hoe benader je meetpunten met een spline? Met vaste knooppunten krijg je een klein normaalstelsel met bandstructuur, dat je stabiel oplost met Givens-rotaties. De moeilijke keuze is waar je de knooppunten legt.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Probleemstelling</h2>
<p>Gegeven zijn meetpunten \((x_r,f_r)\), \(r=1,2,\ldots,N\). Je zoekt een functie \(y(x)\) waarvan de grafiek goed aansluit bij die gegevens.</p>
${h6ProbleemFiguur()}
<p>Ligt de vorm van \(y\) niet vast door de toepassing, dan kies je meestal een veelterm of een spline. Voor moeilijke problemen heb je splines nodig. Dan moet je de volgende dingen bepalen.</p>
<ul><li>De graad van de spline.</li>
<li>Het aantal en de ligging van de knooppunten.</li>
<li>De coëfficiënten in de gekozen voorstelling, bijvoorbeeld van de B-splines of van de afgeknotte machten.</li></ul>
<p>De graad is meestal geen probleem. In de praktijk werk je bijna altijd met kubische splines. Enkel als je ook hogere afgeleiden nodig hebt, neem je een hogere graad, bijvoorbeeld 5.</p>
<h2>Het kleinste-kwadratencriterium en het normaalstelsel</h2>
<p>Neem voor de eenvoud aan dat de knooppunten \(t_j\) gegeven zijn. Je zoekt dan \(s(x)\) zodat</p>
$$\sum_{r=1}^Nw_r\bigl(f_r-s(x_r)\bigr)^2 \tag{6.21}$$
<p>minimaal is. De gebruiker geeft de gewichten \(w_r\) op. Zo kan hij aangeven dat sommige meetpunten nauwkeuriger zijn dan andere.</p>
${h6GewichtAnimatie()}
<p>In de B-splinevoorstelling \(s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x)\) wordt dat het normaalstelsel \(Gc=b\). Het heeft dimensie \(n+k\), met</p>
$$\begin{aligned}&g_{i,j}=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)N_{j,k+1}(x_r)\quad\text{en}\\& b_i=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)f_r.\end{aligned} \tag{6.22}$$
<p>De vector \(c=(c_{-k},c_{-k+1},\ldots,c_{n-1})^T\) bevat de gezochte coëfficiënten. Het aantal meetpunten \(N\) maakt de sommen langer, maar het stelsel niet groter. Kubische splines met \(n=5\) geven bijvoorbeeld altijd een \(8\times8\)-stelsel, of je nu 30 of 3000 meetpunten hebt.</p>
<p>De normaalmatrix heeft een bandstructuur. Twee B-splines \(N_{i,k+1}\) en \(N_{j,k+1}\) met \(|i-j|\gt k\) hebben dragers die niet overlappen. Hun product is dus overal nul, en elke term van \(g_{i,j}\) ook.</p>
${h6BandFiguur()}
$$g_{i,j}=0\quad\text{als}\quad|i-j|\gt k. \tag{6.25}$$
<p>Je lost het stelsel efficiënt op met de methode van Cholesky voor symmetrische bandmatrices.</p>
<p>De matrix \(G\) is symmetrisch en positief: \(u^TGu=\sum_rw_r\,s_u(x_r)^2\ge0\), met \(s_u\) de spline met coëfficiënten \(u\). Ze is niet altijd definiet, want \(s_u\) kan nul zijn in alle meetpunten zonder dat \(u=0\).</p>
<p>Men toont aan dat \(G\) regulier is, en dus symmetrisch positief definiet (SPD), als een geordende deelverzameling van de meetpunten voldoet aan de voorwaarden van Schoenberg–Whitney.</p>
$$\exists\,\{u_{-k},u_{-k+1},\ldots,u_{n-1}\}\subset\{x_1,x_2,\ldots,x_N\},\quad u_j\lt u_{j+1} \tag{6.23}$$
<p>zodat</p>
$$t_j\lt u_j\lt t_{j+k+1},\qquad j=-k,-k+1,\ldots,n-1. \tag{6.24}$$
<p>In het basisgebied van elke B-spline moet dus minstens één meetpunt liggen. Bovendien moet je aan elke B-spline een eigen punt kunnen toewijzen, in stijgende volgorde. Waarom is dat nodig? Ligt er geen meetpunt in de drager van \(N_{j,k+1}\), dan is die B-spline nul in alle \(x_r\). De coëfficiënt \(c_j\) mag dan alles zijn zonder dat (6.21) verandert. Dan is \(G\) singulier.</p>
${h6LegeDragerAnimatie()}
<h2>Een overgedetermineerd stelsel</h2>
<p>Stel dat de spline door alle meetpunten moet gaan: \(s(x_r)=f_r\) voor \(r=1,\ldots,N\). Dat zijn \(N\) vergelijkingen voor maar \(n+k\) onbekenden \(c_i\). Meestal is \(N\) veel groter dan \(n+k\), en dan bestaat er geen exacte oplossing. Het stelsel is overgedetermineerd.</p>
${h6StrijdigFiguur()}
<p>Vermenigvuldig elke vergelijking met \(\sqrt{w_r}\). Dan krijg je</p>
$$\sqrt{w_r}\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x_r)=\sqrt{w_r}\,f_r,\qquad r=1,2,\ldots,N. \tag{6.27}$$
<p>In matrixvorm is dat \(DAc=Df\). Hierin is \(A\) de \(N\times(n+k)\)-matrix met \(A_{r,i}=N_{i,k+1}(x_r)\), \(D=\operatorname{diag}(\sqrt{w_1},\ldots,\sqrt{w_N})\) en \(f=(f_1,\ldots,f_N)^T\). Het normaalstelsel van dit stelsel is</p>
$$A^TWAc=A^TWf\quad\text{met}\quad W=D^2=\operatorname{diag}(w_1,\ldots,w_N). \tag{6.26}$$
<p>Dat is precies \(Gc=b\). In hoofdstuk 3 zag je al dat de oplossing ervan de kleinste-kwadratenoplossing van (6.27) is.</p>
<p>Je hoeft \(G\) dus niet op te bouwen. Numeriek stabieler is een QR-factorisatie van \(DA\) zelf, met Givens-rotaties of Householder-transformaties. Daarbij maak je gebruik van de structuur van \(DA\).</p>
<ol><li><b>Weinig niet-nullen per rij.</b> Rij \(r\) heeft hoogstens \(k+1\) elementen verschillend van nul, in opeenvolgende kolommen. Het element in kolom \(i\) is \(\sqrt{w_r}\,N_{i,k+1}(x_r)\), en in een punt zijn maar \(k+1\) opeenvolgende B-splines niet nul. Valt \(x_r\) samen met een knooppunt, dan zijn het er maar \(k\).</li>
<li><b>Trapvorm.</b> Rangschik je de \(x_r\) stijgend, dan begint een rij nooit links van de rij erboven.</li></ol>
<p>Hieronder zie je \(DA\) voor \(k=3\), met 10 meetpunten en 7 onbekenden. Een rij hoort bij een meetpunt, een kolom bij een B-spline, en de blauwe vakjes zijn niet nul. Het kader loopt de rijen af: het blok blauwe vakjes is 4 breed, of 3 als het meetpunt op een knooppunt ligt, en het schuift nooit terug naar links. Rechts zie je tegelijk het meetpunt van die rij (oranje) en de B-splines die daar niet nul zijn (blauw), met dezelfde nummers als de kolommen.</p>
${h6TrapAnimatie()}
<p>De tweede animatie toont de QR-factorisatie met Givens-rotaties. Elke stap combineert twee rijen (oranje) zo dat één element onder de diagonaal nul wordt. Kolom per kolom ontstaat zo een bovendriehoeksmatrix, en door de trapvorm blijft ze een band. Rechts zie je de B-spline van de kolom die aan de beurt is (blauw) en het meetpunt van de rij waarin het element verdwijnt (oranje). Enkel rijen met een meetpunt in de drager van die B-spline moeten behandeld worden.</p>
${h6GivensAnimatie()}
<h2>Voorbeeld 6.1</h2>
<p>Je hebt 12 meetpunten en benadert met een kubische spline op de knooppunten \(t_0,\ldots,t_6\). Dan is \(n=6\) en zijn er \(n+k=9\) onbekenden \(c_{-3},\ldots,c_5\). Dus heeft \(DA\) 12 rijen en 9 kolommen. De figuur toont boven waar de meetpunten liggen, en onder welke elementen van \(DA\) niet nul zijn.</p>
${h6VoorbeeldFiguur()}
<p>Waar de vakjes in rij \(r\) staan, hangt enkel af van de plaats van \(x_r\).</p>
<ul><li><b>Tussen twee knooppunten</b>, \(t_i\lt x_r\lt t_{i+1}\): de B-splines van \(c_{i-3},\ldots,c_i\) zijn niet nul. Dat zijn vier vakjes (blauw).</li>
<li><b>Op een knooppunt</b>, \(x_r=t_i\): de B-spline van \(c_i\) begint daar pas en is dus nog nul. Er blijven drie vakjes over (oranje). Dat gebeurt bij \(x_1\), \(x_3\) en \(x_8\).</li></ul>
<p>Van rij tot rij schuift het blok nooit naar links (de trapvorm). In \([t_3,t_4]\) ligt geen meetpunt binnenin. Daarom springt het blok tussen rij 8 en rij 9.</p>
<h3>Oplossen met Givens-rotaties</h3>
<ol><li>Elke rotatie combineert twee rijen en maakt één element onder de hoofddiagonaal van \(DA\) nul. De twee rijen hebben hun vakjes in bijna dezelfde kolommen, dus buiten de band komt er niets bij.</li>
<li>Als alle elementen onder de diagonaal nul zijn, heb je de \(N\times(n+k)\)-matrix
$$R=\begin{bmatrix}\bar R\\0\end{bmatrix}.$$
Hierin is \(\bar R\) een \((n+k)\times(n+k)\)-bovendriehoeksmatrix met bovenbandbreedte \(k+1\): op elke rij staan hoogstens \(k+1\) elementen verschillend van nul. Hier is \(\bar R\) een \(9\times9\)-matrix met hoogstens 4 elementen per rij.</li>
<li>Alle rotaties samen vormen een orthogonale matrix \(Q^T\), met \(Q^TDA=R\). Vermenigvuldig beide leden van \(DAc=Df\) met \(Q^T\), dus pas dezelfde rotaties ook toe op het rechterlid. Een orthogonale matrix verandert de lengte van een vector niet, dus \(\|Df-DAc\|=\|Q^TDf-Rc\|\): de kleinste-kwadratenoplossing blijft dezelfde. Je lost dus op
$$Rc=Q^TDf. \tag{6.28}$$</li>
<li>Los de eerste \(n+k\) vergelijkingen op met achterwaartse substitutie. Dat geeft de kleinste-kwadratenoplossing \(c\).</li></ol>
<h2>Opmerkingen</h2>
<h3>De knooppunten kiezen</h3>
<p>Het aantal knooppunten en hun ligging kies je zelf, en dat is niet altijd eenvoudig.</p>
<ul><li><b>Te weinig</b> knooppunten in een deelgebied: de spline sluit daar niet goed aan bij de meetgegevens.</li>
<li><b>Te veel</b> knooppunten: de spline volgt ook de meetfouten.</li></ul>
<p>Ook de ligging is belangrijk. Hieronder staan twee kubische splines door dezelfde 30 meetpunten, telkens met 4 inwendige knooppunten (\(n=5\), de streepjes onderaan). Links liggen die op gelijke afstand, rechts dichter bij elkaar waar de gegevens snel veranderen. Figuur 6.1 van de cursus toont hetzelfde.</p>
${h6KnoopFiguur()}
<p>De randknooppunten zijn viervoudig: \(t_{-3}=t_{-2}=t_{-1}=t_0\) en \(t_n=t_{n+1}=t_{n+2}=t_{n+3}\).</p>
<h3>Voordelen</h3>
<ul><li>Je kan knooppunten bewust laten samenvallen. Vallen er \(l\) samen in een punt, dan is de afgeleide van orde \(k+1-l\) daar discontinu. Dat is handig als de te benaderen functie zelf zo een discontinuïteit heeft. Hieronder zie je dat voor \(k=3\), met \(l\) samenvallende knooppunten in het midden. Bij \(l=1\) springt enkel de derde afgeleide, en dat zie je niet. Bij \(l=3\) springt de eerste afgeleide (een knik), bij \(l=4\) de spline zelf.${h6MultipliciteitFiguur()}</li>
<li>Je hebt meestal veel minder knooppunten dan meetpunten. Dat spaart rekentijd en geheugen (gegevensreductie).</li></ul>
<h3>De knooppunten automatisch bepalen</h3>
<p>Sommige programma's kiezen ook de ligging van een vast aantal knooppunten. In (6.21) zijn dan naast de coëfficiënten ook de inwendige knooppunten \(t_1,\ldots,t_{n-1}\) onbekend. Dat is moeilijk:</p>
<ul><li>Het probleem is niet-lineair, met veel lokale extrema en zadelpunten.</li>
<li>Je hebt goede startwaarden nodig.</li>
<li>Er is een beperking: steeds moet \(t_0\le t_1\le\cdots\le t_n\) gelden.</li></ul>
<p>Zulke programma's vragen veel rekentijd en slagen niet altijd.</p></div>`,
    );
    ui.quiz(root, {
      q: "Hoeveel niet-nul diagonalen heeft de normaalmatrix G voor een kubische KK-spline?",
      opts: ["3", "4", "7"],
      correct: 2,
      why: "g_{i,j} = 0 als |i − j| > k = 3, dus de hoofddiagonaal en 3 diagonalen aan elke kant: 7.",
    });
  },
});
