/* =====================================================================
   Hoofdstuk 6 · stap 4: Benadering in twee dimensies (§6.3)
   ===================================================================== */
/* Figuur 6.2: rechthoekig rooster in het (x, y)-vlak, schuin bekeken (x naar voren, y naar rechts, z omhoog) */
function h6RoosterFiguur() {
  const X = (t, v) => 170 + v - 0.9 * t,
    Y = (t) => 110 + 0.7 * t,
    rij = [22, 44, 68, 92, 122, 146],
    kol = [35, 75, 115, 155, 210, 250];
  const lijn = (t1, v1, t2, v2, stijl) =>
    h6Lijn(X(t1, v1), Y(t1), X(t2, v2), Y(t2), stijl);
  const pijl = (x, y, dx, dy) => {
    const l = Math.hypot(dx, dy),
      ux = dx / l,
      uy = dy / l;
    return (
      '<polygon points="' +
      x +
      "," +
      y +
      " " +
      (x - 9 * ux - 4 * uy) +
      "," +
      (y - 9 * uy + 4 * ux) +
      " " +
      (x - 9 * ux + 4 * uy) +
      "," +
      (y - 9 * uy - 4 * ux) +
      '" style="fill:var(--muted)"/>'
    );
  };
  const as = "stroke:var(--muted);stroke-width:1.5";
  let h =
    lijn(0, 0, 175, 0, as) +
    lijn(0, 0, 0, 280, as) +
    h6Lijn(X(0, 0), Y(0), X(0, 0), 14, as) +
    pijl(X(175, 0), Y(175), -0.9, 0.7) +
    pijl(X(0, 280), Y(0), 1, 0) +
    pijl(X(0, 0), 14, 0, -1);
  rij.forEach(
    (t) => (h += lijn(t, 0, t, 265, "stroke:var(--line);stroke-width:1.5")),
  );
  kol.forEach(
    (v) => (h += lijn(0, v, 160, v, "stroke:var(--line);stroke-width:1.5")),
  );
  rij.forEach((t) =>
    kol.forEach((v) => (h += h6Stip(X(t, v), Y(t), 3.5, "var(--accent)"))),
  );
  [
    [0, "x₁"],
    [1, "x₂"],
    [4, 'x<tspan dy="4" style="font-size:9px">M−1</tspan>'],
    [5, 'x<tspan dy="4" style="font-size:9px">M</tspan>'],
  ].forEach(
    ([i, n]) =>
      (h += h6Tekst(X(rij[i], 0) - 9, Y(rij[i]) + 4, n, "currentColor", "end")),
  );
  [
    [0, "y₁"],
    [1, "y₂"],
    [4, 'y<tspan dy="4" style="font-size:9px">N−1</tspan>'],
    [5, 'y<tspan dy="4" style="font-size:9px">N</tspan>'],
  ].forEach(
    ([j, n]) => (h += h6Tekst(X(0, kol[j]), Y(0) - 9, n, "currentColor")),
  );
  h +=
    h6Tekst(X(175, 0) - 4, Y(175) + 16, "x", "var(--muted)") +
    h6Tekst(X(0, 280) + 12, Y(0) + 4, "y", "var(--muted)") +
    h6Tekst(X(0, 0) + 12, 22, "z", "var(--muted)");
  return h6Svg(
    252,
    "regelmatig rechthoekig puntenrooster in het (x, y)-vlak met M waarden x en N waarden y",
    h,
  );
}

/* draadoppervlak z = f(u, v) op [0, 1]², schuin bekeken; (x0, y0) is de voorste hoek */
function h6Draad(f, x0, y0, hoogte) {
  const g = linspace(0, 1, 25);
  const P = (u, v) => [x0 + u * 124 - v * 96, y0 - u * 36 - v * 48];
  const punt = (u, v) => {
    const [sx, sy] = P(u, v);
    return sx.toFixed(1) + "," + (sy - 34 - f(u, v) * hoogte).toFixed(1);
  };
  /* van achter naar voor tekenen, zodat het voorste deel het achterste bedekt */
  const vakken = [];
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 24; j++) vakken.push([i, j, 36 * g[i] + 48 * g[j]]);
  let h = "";
  vakken
    .sort((a, b) => b[2] - a[2])
    .forEach(([i, j]) => {
      h +=
        '<polygon points="' +
        [
          punt(g[i], g[j]),
          punt(g[i + 1], g[j]),
          punt(g[i + 1], g[j + 1]),
          punt(g[i], g[j + 1]),
        ].join(" ") +
        '" style="fill:var(--surface);stroke:var(--accent);stroke-width:0.6"/>';
    });
  const [vx, vy] = P(0, 0),
    [rx, ry] = P(1, 0),
    [lx, ly] = P(0, 1);
  return (
    h +
    h6Lijn(vx, vy + 6, rx, ry + 6, "stroke:var(--muted);stroke-width:1") +
    h6Lijn(vx, vy + 6, lx, ly + 6, "stroke:var(--muted);stroke-width:1") +
    h6Tekst((vx + rx) / 2 + 6, (vy + ry) / 2 + 22, "x", "var(--muted)") +
    h6Tekst((vx + lx) / 2 - 6, (vy + ly) / 2 + 22, "y", "var(--muted)")
  );
}

/* Figuur 6.6: vier bikubische B-splines op [0, 4]² als draadoppervlakken */
function h6BsplineFiguur() {
  const T = clamped(0, 4, [1, 2, 3], 3);
  let h = "";
  [
    [3, 3, "midden"],
    [1, 3, "dicht bij een rand"],
    [0, 2, "op een rand"],
    [0, 0, "in de hoek"],
  ].forEach(([i, j, naam], m) => {
    const x0 = 240 * (m % 2) + 108,
      top = 196 * Math.floor(m / 2);
    h +=
      h6Draad(
        (u, v) => Nall(T, 3, 4 * u)[i] * Nall(T, 3, 4 * v)[j],
        x0,
        top + 164,
        80,
      ) + h6Tekst(x0 + 14, top + 16, naam, "currentColor");
  });
  return h6Svg(
    392,
    "vier bikubische B-splines: in het midden, dicht bij een rand, op een rand en in de hoek",
    h,
  );
}

/* rechthoekig rooster van knooppunten: in elke deelrechthoek is s een veelterm */
function h6CelFiguur() {
  const X = [110, 170, 265, 315, 400],
    Y = [150, 100, 65, 14];
  let h =
    '<rect x="' +
    X[1] +
    '" y="' +
    Y[2] +
    '" width="' +
    (X[2] - X[1]) +
    '" height="' +
    (Y[1] - Y[2]) +
    '" style="fill:var(--warm)" fill-opacity="0.35"/>';
  X.forEach(
    (x, i) =>
      (h +=
        h6Lijn(x, Y[0], x, Y[3], "stroke:var(--accent);stroke-width:2") +
        h6Tekst(x, Y[0] + 18, "λ" + "₀₁₂₃₄"[i], "var(--muted)")),
  );
  Y.forEach(
    (y, j) =>
      (h +=
        h6Lijn(X[0], y, X[4], y, "stroke:var(--accent);stroke-width:2") +
        h6Tekst(X[0] - 14, y + 4, "μ" + "₀₁₂₃"[j], "var(--muted)")),
  );
  h += h6Tekst(
    (X[1] + X[2]) / 2,
    (Y[1] + Y[2]) / 2 + 4,
    "veelterm",
    "var(--warm)",
  );
  return h6Svg(
    175,
    "knooppuntenrooster met vier intervallen in x en drie in y; in elke deelrechthoek is de spline een veelterm",
    h,
  );
}

/* evaluatie: enkel een blok van 4 × 4 coëfficiënten doet mee; 4 tabellen in y geven a_i, 1 tabel in x geeft s */
function h6EvalFiguur() {
  const cel = (x, y, kl, op) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="18" height="18" rx="3" style="fill:' +
    kl +
    '" fill-opacity="' +
    op +
    '"/>';
  const pijl = (x1, y1, x2, y2) => {
    const dx = x2 > x1 ? 1 : 0,
      dy = 1 - dx;
    return (
      h6Lijn(x1, y1, x2, y2, "stroke:var(--muted);stroke-width:1.5") +
      '<polygon points="' +
      x2 +
      "," +
      y2 +
      " " +
      (x2 - 6 * dx - 4 * dy) +
      "," +
      (y2 - 6 * dy - 4 * dx) +
      " " +
      (x2 - 6 * dx + 4 * dy) +
      "," +
      (y2 - 6 * dy + 4 * dx) +
      '" style="fill:var(--muted)"/>'
    );
  };
  let h = "";
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 7; j++) {
      const mee = i >= 2 && i <= 5 && j >= 1 && j <= 4;
      h += cel(
        60 + i * 22,
        8 + j * 22,
        mee ? "var(--accent)" : "var(--line)",
        mee ? 0.8 : 0.35,
      );
    }
  for (let i = 2; i <= 5; i++) {
    h +=
      pijl(69 + i * 22, 118, 69 + i * 22, 184) +
      cel(60 + i * 22, 188, "var(--warm)", 0.9);
  }
  h +=
    h6Tekst(52, 74, "cᵢ,ⱼ", "var(--accent)", "end") +
    h6Tekst(52, 201, "aᵢ", "var(--warm)", "end") +
    h6Tekst(222, 170, "4 tabellen in y", "var(--muted)", "start") +
    pijl(196, 197, 340, 197) +
    h6Tekst(268, 189, "1 tabel in x", "var(--muted)") +
    cel(346, 188, "var(--hot)", 0.95) +
    h6Tekst(372, 201, "s(x, y)", "var(--hot)", "start");
  return h6Svg(
    214,
    "van de coëfficiënten doet een blok van vier bij vier mee; vier evaluaties in y geven a_i, een evaluatie in x geeft s",
    h,
  );
}

/* Figuur 6.3: de discrete orthogonale veeltermen phi_{k,5}(x, y) = p_k(x) p_5(y) als draadoppervlakken */
function h6PhiFiguur() {
  const pts = linspace(-1, 1, 21),
    F = forsythe(
      pts,
      pts.map(() => 1),
      5,
    );
  /* p_k in een willekeurig punt via de drietermsrecursie, geschaald tot maximum 1 */
  const p = (k, x) => {
    let vorige = 0,
      v = 1;
    for (let i = 1; i <= k; i++)
      [vorige, v] = [
        v,
        (x - F.alpha[i]) * v - (i >= 2 ? F.beta[i] * vorige : 0),
      ];
    return v / Math.max(...F.P[k].map(Math.abs));
  };
  let h = "";
  for (let k = 0; k <= 5; k++)
    h += h6Draad(
      (u, v) => p(k, 2 * u - 1) * p(5, 2 * v - 1),
      240 * (k % 2) + 108,
      190 * Math.floor(k / 2) + 164,
      34,
    );
  return h6Svg(
    576,
    "zes discrete orthogonale veeltermen in twee veranderlijken, met steeds meer golven in de x-richting",
    h,
  );
}

/* twee rechten door telkens twee punten: in het midden het gemiddelde (coëfficiënt van p₀), de helling is de coëfficiënt van p₁ */
function h6TweeFits(panelen) {
  let h = "";
  panelen.forEach(([titel, as, f0, f1, gem, helling], i) => {
    const X = (t) => 50 + i * 240 + t * 130,
      Y = (v) => 128 - v * 24,
      m = (f0 + f1) / 2;
    h +=
      h6Tekst(X(0.5), 14, titel, "currentColor") +
      h6Lijn(
        X(-0.15),
        Y(0),
        X(1.15),
        Y(0),
        "stroke:var(--line);stroke-width:2",
      ) +
      h6Tekst(X(0), Y(0) + 18, "0", "var(--muted)") +
      h6Tekst(X(1), Y(0) + 18, "1", "var(--muted)") +
      h6Tekst(X(1.15) + 10, Y(0) + 5, as, "var(--muted)") +
      h6Lijn(X(0), Y(f0), X(1), Y(f1), "stroke:var(--accent);stroke-width:3") +
      h6Stip(X(0), Y(f0), 5, "var(--hot)") +
      h6Stip(X(1), Y(f1), 5, "var(--hot)") +
      h6Stip(X(0.5), Y(m), 5, "var(--warm)") +
      h6Tekst(X(0) - 10, Y(f0) + 4, f0, "var(--hot)", "end") +
      h6Tekst(X(1) + 10, Y(f1) + 4, f1, "var(--hot)", "start") +
      h6Tekst(X(0.5), Y(m) - 14, gem, "var(--warm)", "middle") +
      h6Tekst(X(0.5) + 6, Y(m) + 30, helling, "var(--accent)", "middle");
  });
  return h6Svg(
    150,
    "twee rechten door telkens twee waarden, met het gemiddelde in het midden en de helling",
    h,
  );
}

/* het resultaat van het voorbeeld: het vlak z = 1 + 2x + y gaat door de vier meetwaarden */
function h6VlakFiguur() {
  const x0 = 226,
    y0 = 222,
    hoogte = 22;
  let stelen = "",
    h = "";
  [
    [0, 0, 1],
    [1, 0, 3],
    [0, 1, 2],
    [1, 1, 4],
  ].forEach(([u, v, z]) => {
    const x = x0 + u * 124 - v * 96,
      grond = y0 - u * 36 - v * 48 - 34,
      y = grond - z * hoogte;
    stelen += h6Lijn(
      x,
      grond + 40,
      x,
      y,
      "stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4",
    );
    h +=
      h6Stip(x, y, 5.5, "var(--hot)") +
      h6Tekst(x + (u > v ? 14 : -14), y - 6, z, "var(--hot)");
  });
  return h6Svg(
    236,
    "het vlak z = 1 + 2x + y gaat door de vier waarden 1, 3, 2 en 4 op de hoeken van het vierkant",
    stelen + h6Draad((u, v) => 1 + 2 * u + v, x0, y0, hoogte) + h,
  );
}

lessons.push({
  id: "h6-tweedim",
  title: "Oppervlakken benaderen",
  lead: "Hoe benader je een oppervlak door meetwaarden op een rooster? Met een rechthoekig rooster en een separabel gewicht is het een herhaalde eendimensionale benadering. Je fit eerst langs de rijen en dan langs de kolommen.",
  build(root) {
    add(
      root,
      tex`<div class="prose">
<h2>Het benaderingsprobleem</h2>
<p>We beperken ons tot het tweedimensionale probleem, dus tot het benaderen van oppervlakken. We bekijken bovendien enkel het eenvoudigste geval. De functiewaarden zijn gegeven op een regelmatig rechthoekig rooster. Dat rooster bestaat uit punten \((x_i,y_j)\) met \(i=1,\ldots,M\) en \(j=1,\ldots,N\). Ze liggen op de snijpunten van rechten evenwijdig met de assen.</p>
${h6RoosterFiguur()}
<p>In de roosterpunten zijn functiewaarden \(f_{i,j}\) of \(f(x_i,y_j)\) gegeven. Je zoekt een veeltermbenadering in \(x\) en \(y\),</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^nc_{k,l}\,x^ky^l, \tag{6.29}$$
<p>volgens het discrete kleinste-kwadratencriterium. Je maakt dus</p>
$$\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\bigl(f_{i,j}-z(x_i,y_j)\bigr)^2 \tag{6.30}$$
<p>minimaal. Neem voor de eenvoud aan dat je de gewichten kan schrijven als \(w_{i,j}=w_i^{(1)}w_j^{(2)}\). Zo een gewichtsfunctie heet separabel. Bij continue benadering in meer dimensies zou een separabele gewichtsfunctie de vorm \(w(x,y)=w^{(1)}(x)\,w^{(2)}(y)\) hebben.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose">
<p>Dit probleem verschilt in wezen niet van het eendimensionale. Stel dat basisveeltermen \(\varphi_{k,l}(x,y)\), met \(k=0,\ldots,m\) en \(l=0,\ldots,n\), de ruimte van veeltermen van graad \(m\) in \(x\) en \(n\) in \(y\) opspannen. Je kan bijvoorbeeld \(\varphi_{k,l}(x,y)=x^ky^l\) nemen. Zet de coëfficiënten in één vector met \((n+1)(m+1)\) componenten.</p>
$$c=(c_{0,0},\ldots,c_{0,n},c_{1,0},\ldots,c_{1,n},\ldots,c_{m,0},\ldots,c_{m,n}).$$
<p>Het normaalstelsel \(Gc=b\) heeft dan \((n+1)(m+1)\) vergelijkingen en onbekenden, met</p>
$$\begin{aligned}G_{u(n+1)+v+1,\,k(n+1)+l+1}&=(\varphi_{k,l},\varphi_{u,v})\\&=\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j),\end{aligned} \tag{6.31}$$
$$b_{u(n+1)+v+1}=(f,\varphi_{u,v})=\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,f_{i,j}\,\varphi_{u,v}(x_i,y_j). \tag{6.32}$$
<p>De index \(k(n+1)+l+1\) is gewoon de plaats van \(c_{k,l}\) in de vector \(c\). Met de klassieke basis \(x^ky^l\) is dit normaalstelsel opnieuw bijzonder slecht geconditioneerd. Daarom wil je veeltermen die orthogonaal zijn voor de som over alle punten. Dan is de matrix van het normaalstelsel bovendien diagonaal.</p>
<h2>Gebruik van orthogonale veeltermen in twee veranderlijken</h2>
<p>De gezochte orthogonale veeltermen moeten voldoen aan</p>
$$\begin{aligned}&\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j)=0,\\&\quad\text{tenzij}\ k=u\ \text{en}\ l=v.\end{aligned} \tag{6.33}$$
<p>Het product van orthogonale veeltermen in elk van de twee veranderlijken is zo een veelterm. Neem namelijk</p>
$$\varphi_{k,l}(x,y)=p_k(x)\,q_l(y), \tag{6.34}$$
<p>van graad \(k\) in \(x\) en graad \(l\) in \(y\), waarbij de factoren voldoen aan</p>
$$\begin{aligned}&\sum_{i=1}^Mw_i^{(1)}p_k(x_i)p_u(x_i)=0\ \ \text{als}\ k\ne u\quad\text{en}\\&\sum_{j=1}^Nw_j^{(2)}q_l(y_j)q_v(y_j)=0\ \ \text{als}\ l\ne v.\end{aligned}$$
<p>Omdat het gewicht separabel is, valt de dubbele som uiteen in een product.</p>
$$\begin{aligned}&\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j)\\&\quad=\Bigl(\sum_{i=1}^Mw_i^{(1)}p_k(x_i)p_u(x_i)\Bigr)\cdot\Bigl(\sum_{j=1}^Nw_j^{(2)}q_l(y_j)q_v(y_j)\Bigr).\end{aligned}$$
<p>Dat werkt omdat het rooster rechthoekig is. De som loopt over alle paren \((i,j)\), dus \(i\) en \(j\) lopen onafhankelijk. Is \(k\ne u\), dan is de eerste factor nul. Is \(l\ne v\), dan is de tweede factor nul. Het product is dus nul, tenzij \(k=u\) en \(l=v\).</p>
<p>Hieronder staan de veeltermen \(\varphi_{k,5}(x,y)\) voor \(k=0,1,\ldots,5\), van linksboven tot rechtsonder, op het vierkant \([-1,1]^2\).</p>
${h6PhiFiguur()}</div>`,
    );
    add(
      root,
      tex`<div class="prose">
<p>Door die bijzondere vorm is benaderen op een rechthoekig rooster veel eenvoudiger dan op een willekeurig stel punten. Je schrijft de benadering als</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^na_{k,l}\,p_k(x)\,q_l(y). \tag{6.35}$$
<p>Het normaalstelsel is diagonaal. Elke coëfficiënt is dus \((f,\varphi_{k,l})/(\varphi_{k,l},\varphi_{k,l})\). Uitgeschreven is dat</p>
$$\begin{aligned}a_{k,l}&=\frac{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}p_k(x_i)^2q_l(y_j)^2}\\&=\frac{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\|p_k\|^2\,\|q_l\|^2}.\end{aligned} \tag{6.36}$$
<p>De noemer splitst weer in een product, net zoals hierboven. De veeltermen \(p_k(x)\) en \(q_l(y)\) vind je met de methode van Forsythe.</p>
<h2>Herhaalde eendimensionale benadering</h2>
<p>Met (6.36) bereken je \((m+1)(n+1)\) dubbele sommen van \(MN\) getallen. Die kost kan sterk omlaag. Haal de som over \(i\) naar binnen. Dan kan je (6.36) schrijven als</p>
$$a_{k,l}=\sum_{j=1}^Nw_j^{(2)}\left(\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}\right)\frac{q_l(y_j)}{\|q_l\|^2} \tag{6.37}$$
$$=\frac{\sum_{j=1}^Nw_j^{(2)}b_{k,j}\,q_l(y_j)}{\|q_l\|^2}\quad\text{met}\quad b_{k,j}=\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}. \tag{6.38}$$
<p>De berekening wordt zo een proces in twee stappen. Eerst bereken je voor elke \(j\) de benadering voor de \(M\) punten \((x_1,y_j),(x_2,y_j),\ldots,(x_M,y_j)\). Je bepaalt dus de kleinste-kwadratenbenadering van een doorsnede van het oppervlak met een vlak loodrecht op de \(y\)-as. Dat geeft \(N\) benaderingen van de vorm</p>
$$g_j(x)=\sum_{k=0}^mb_{k,j}\,p_k(x)\quad\text{met}\quad b_{k,j}=\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k(x)\|^2}.$$
<p>Daarna zet je de \(N\) coëfficiënten \(b_{k,1},b_{k,2},\ldots,b_{k,N}\) op een rij. Zo heb je \(m+1\) rijen. Je mag ze zien als rijen functiewaarden in de punten \(y_1,y_2,\ldots,y_N\). Elke rij benader je met een veelterm \(h_k(y)\) van graad \(n\).</p>
$$h_k(y)=\sum_{l=0}^na_{k,l}\,q_l(y)\quad\text{met}\quad a_{k,l}=\frac{\sum_{j=1}^Nw_j^{(2)}b_{k,j}\,q_l(y_j)}{\|q_l\|^2}.$$
<p>Die werkwijze is een herhaalde eendimensionale benadering.</p>
<ul><li>Eerst bereken je \(N\) kleinste-kwadratenbenaderingen van graad \(m\) voor discrete functies van lengte \(M\), langs lijnen evenwijdig met de \(x\)-as.</li>
<li>Daarna bereken je \(m+1\) kleinste-kwadratenbenaderingen van graad \(n\) voor discrete functies van lengte \(N\), langs lijnen evenwijdig met de \(y\)-as.</li></ul>
<p>Je hoeft dus geen volledig nieuw programma te schrijven als je het algoritme van Forsythe al hebt. Je past het twee keer na elkaar toe, eerst voor alle \(b_{k,j}\) en dan voor de \(a_{k,l}\). Figuur 6.4 van de cursus toont de gegevensstructuren. De tabel \(f_{i,j}\) is \(M\times N\). De tabel \(b_{k,j}\) is \((m+1)\times N\). De tabel \(a_{k,l}\) is \((m+1)\times(n+1)\). Je spaart nog meer werk door de discrete orthogonale veeltermen maar één keer te berekenen. In elke rij en in elke kolom liggen immers dezelfde punten.</p>
<p><b>Een klein voorbeeld.</b> Neem \(x_i,y_j\in\{0,1\}\), alle gewichten 1, \(m=n=1\) en deze waarden.</p>
$$\begin{array}{c|cc}f_{i,j}&y=0&y=1\\\hline x=0&1&2\\x=1&3&4\end{array}$$
<p>Forsythe geeft \(p_0=1\) en \(p_1=x-\tfrac12\), met \(\|p_0\|^2=2\) en \(\|p_1\|^2=\tfrac12\). In \(y\) liggen dezelfde punten, dus \(q_0=1\) en \(q_1=y-\tfrac12\).</p>
<p><b>Stap 1, langs \(x\).</b> Benader elke kolom van de tabel door \(b_0p_0+b_1p_1\). Een rechte door twee punten geeft het gemiddelde en de helling.</p>
<ul><li>\(y=0\), waarden \((1,3)\): \(b_{0,0}=2\) en \(b_{1,0}=2\).</li>
<li>\(y=1\), waarden \((2,4)\): \(b_{0,1}=3\) en \(b_{1,1}=2\).</li></ul>
${h6TweeFits([
  ["y = 0", "x", 1, 3, "b₀,₀ = 2", "helling b₁,₀ = 2"],
  ["y = 1", "x", 2, 4, "b₀,₁ = 3", "helling b₁,₁ = 2"],
])}
<p><b>Stap 2, langs \(y\).</b> Benader nu elke rij \(b_{k,j}\) op dezelfde manier.</p>
<ul><li>\(k=0\), waarden \((2,3)\): \(a_{0,0}=\tfrac52\) en \(a_{0,1}=1\).</li>
<li>\(k=1\), waarden \((2,2)\): \(a_{1,0}=2\) en \(a_{1,1}=0\).</li></ul>
${h6TweeFits([
  ["k = 0", "y", 2, 3, "a₀,₀ = 5/2", "helling a₀,₁ = 1"],
  ["k = 1", "y", 2, 2, "a₁,₀ = 2", "helling a₁,₁ = 0"],
])}
<p><b>Resultaat.</b></p>
$$z(x,y)=\tfrac52+2\bigl(x-\tfrac12\bigr)+\bigl(y-\tfrac12\bigr)=1+2x+y.$$
${h6VlakFiguur()}
<p>Die \(z\) gaat door alle vier de waarden. Rechtstreeks met (6.36) vind je dezelfde coëfficiënten.</p>
<h3>Evalueren met Smith</h3>
<p>Ook het evalueren van (6.35) kan efficiënt met herhaalde eendimensionale evaluatie. De cursus vraagt om zelf na te gaan hoe dat gaat met het rekenschema van Smith (4.29). Schrijf (6.35) als</p>
$$z(x,y)=\sum_{k=0}^mh_k(y)\,p_k(x)\quad\text{met}\quad h_k(y)=\sum_{l=0}^na_{k,l}\,q_l(y).$$
<p>Voor een gegeven punt \((x,y)\) ga je dan zo te werk.</p>
<ol><li>Voor elke \(k=0,\ldots,m\) bereken je het getal \(h_k(y)\) met Smith in de veranderlijke \(y\). Je gebruikt de coëfficiënten \(a_{k,0},\ldots,a_{k,n}\) en de recursieparameters van de \(q_l\). Dat zijn \(m+1\) eendimensionale evaluaties.</li>
<li>Daarna bereken je \(z(x,y)\) met Smith in de veranderlijke \(x\). De coëfficiënten zijn nu de getallen \(h_0(y),\ldots,h_m(y)\), en je gebruikt de recursieparameters van de \(p_k\).</li></ol>
<p>Je hebt dus \(m+2\) keer het eendimensionale schema nodig, en nooit de monomiale vorm van \(z\). Ook de uitbreiding naar meer dimensies ligt voor de hand. Figuur 6.5 van de cursus geeft een voorbeeld. Links staan de invoergegevens, \(41\times41\) datapunten. In het midden staat een benaderend oppervlak van graad 7 in \(x\) en \(y\), dus \(8\times8\) coëfficiënten. Rechts staat het residu van de benadering.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Discrete splinebenadering in twee ruimtelijke dimensies</h2>
<h3>Splinefuncties in meerdere veranderlijken</h3>
<p>Wat je over splines in één veranderlijke leerde, kan je makkelijk uitbreiden naar splines in meerdere veranderlijken. We beperken ons tot bivariate splines op een regelmatig rechthoekig rooster van knooppunten. Die heten tensorproduct-splines.</p>
<p>Je verdeelt het gebied dus met rechte lijnen in deelrechthoeken. Op elk daarvan is de spline een veelterm, en aan de randen sluiten die veeltermen glad op elkaar aan.</p>
${h6CelFiguur()}</div>`,
    );
    add(
      root,
      B(
        "definitie",
        " 6.3.1: tensorproduct-splinefunctie",
        tex`<p>Beschouw het rechthoekig gebied \(R=[a,b]\times[c,d]\) en twee strikt stijgende rijen</p>
$$\begin{aligned}&a=\lambda_0\lt\lambda_1\lt\cdots\lt\lambda_g=b\quad\text{en}\\& c=\mu_0\lt\mu_1\lt\cdots\lt\mu_h=d.\end{aligned}$$
<p>De functie \(s(x,y)\) op \(R\) heet een tensorproduct-splinefunctie van graad \(k\gt0\) in \(x\) en graad \(l\gt0\) in \(y\), met knooppunten \(\{\lambda_i\}_{i=0}^g\) in de \(x\)-richting en \(\{\mu_j\}_{j=0}^h\) in de \(y\)-richting, als aan twee voorwaarden voldaan is.</p>
<ol><li>In elke deelrechthoek \([\lambda_i,\lambda_{i+1}]\times[\mu_j,\mu_{j+1}]\) is \(s(x,y)\) een veelterm van graad \(k\) in \(x\) en graad \(l\) in \(y\).</li>
<li>Alle partiële afgeleiden \(\dfrac{\partial^{i+j}s(x,y)}{\partial x^i\,\partial y^j}\) met \(0\le i\lt k\) en \(0\le j\lt l\) zijn continu in \(R\).</li></ol>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Deze definitie gaat uit van knooppunten die niet samenvallen. De uitbreiding naar samenvallende knooppunten ligt voor de hand. In de meeste toepassingen in meer dimensies neemt men graad \(k=l=3\). In twee dimensies spreekt men dan van bikubische splines.</p>
<h3>De dimensie</h3>
<p>De dimensie van de splineruimte is \((g+k)\cdot(h+l)\). In één veranderlijke heeft de ruimte van graad \(k\) met \(g\) intervallen dimensie \(g+k\), en in \(y\) is dat \(h+l\). Elk product van een basisfunctie in \(x\) en een in \(y\) is een basisfunctie in twee veranderlijken.</p>
<ul><li>Bikubisch, \(g=h=4\): \(7\cdot7=49\).</li>
<li>Bilineair, \(g=h=3\): \(4\cdot4=16\).</li>
<li>Bikubisch, \(g=h=3\): \(6\cdot6=36\). Losse veeltermen op de 9 cellen zouden \(9\cdot16=144\) coëfficiënten vragen. De gladheidsvoorwaarden laten er maar 36 vrij.</li></ul>
<h3>Een B-splinebasis</h3>
<p>Voor een B-splinebasis voeg je \(2k\) knooppunten toe in de \(x\)-richting,</p>
$$\begin{aligned}&\lambda_{-k}\le\lambda_{-k+1}\le\cdots\le\lambda_{-1}\le\lambda_0=a\quad\text{en}\\& b=\lambda_g\le\lambda_{g+1}\le\cdots\le\lambda_{g+k},\end{aligned}$$
<p>en \(2l\) knooppunten in de \(y\)-richting,</p>
$$\begin{aligned}&\mu_{-l}\le\mu_{-l+1}\le\cdots\le\mu_{-1}\le\mu_0=c\quad\text{en}\\& d=\mu_h\le\mu_{h+1}\le\cdots\le\mu_{h+l}.\end{aligned}$$
<p>Elke spline \(s(x,y)\) is dan een lineaire combinatie van de producten van de eendimensionale B-splines \(N_{i,k+1}^\lambda(x)\) en \(N_{j,l+1}^\mu(y)\). De bovenindices \(\lambda\) en \(\mu\) zeggen welke knooppuntenrij je gebruikt.</p>
$$s(x,y)=\sum_{i=-k}^{g-1}\sum_{j=-l}^{h-1}c_{i,j}\,N_{i,k+1}^\lambda(x)\,N_{j,l+1}^\mu(y). \tag{6.39}$$
<p>Elke basisfunctie is een heuveltje. Hieronder staan er vier voor \(k=l=3\) op \([0,4]^2\), met inwendige knooppunten \(1,2,3\) en viervoudige randknooppunten. In het midden beslaat een heuveltje \(4\times4\) cellen. Aan de rand is het smaller en hoger.</p>
${h6BsplineFiguur()}</div>`,
    );
    add(
      root,
      tex`<div class="prose">
<h3>Herhaalde eendimensionale evaluatie</h3>
<p>Ook evalueren en differentiëren doe je met herhaalde eendimensionale bewerkingen. Je wil \(s(x,y)\) in een punt \((x,y)\in[\lambda_r,\lambda_{r+1})\times[\mu_s,\mu_{s+1})\). Daar zijn enkel \(N_{r-k,k+1}^\lambda,\ldots,N_{r,k+1}^\lambda\) en \(N_{s-l,l+1}^\mu,\ldots,N_{s,l+1}^\mu\) niet nul. Van alle \(c_{i,j}\) doet dus maar een blok van \((k+1)\times(l+1)\) mee, bikubisch 16. Je schrijft (6.39) als</p>
$$s(x,y)=\sum_{i=r-k}^ra_i\,N_{i,k+1}^\lambda(x), \tag{6.40}$$
<p>met</p>
$$a_i=\sum_{j=s-l}^sc_{i,j}\,N_{j,l+1}^\mu(y),\qquad i=r-k,\ldots,r. \tag{6.41}$$
${h6EvalFiguur()}
<ol><li>Bereken elke \(a_i\) met een tabel van de Boor in \(y\). Dat zijn \(k+1\) tabellen, bikubisch 4.</li>
<li>Bereken \(s(x,y)\) uit de \(a_i\) met nog één tabel in \(x\).</li></ol>
<p>Op dezelfde manier kan je ook benaderen met splines in twee veranderlijken als herhaalde eendimensionale benadering.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom splitst de grammatrix van pₖ(x)q_l(y) in een product van twee eendimensionale sommen?",
      opts: [
        "Omdat het rooster rechthoekig is en het gewicht separabel",
        "Omdat de veeltermen monisch zijn",
        "Dat geldt voor elk stel punten",
      ],
      correct: 0,
      why: "Op een rechthoekig rooster loopt de dubbele som over alle (i, j) onafhankelijk, en met wᵢⱼ = wᵢ⁽¹⁾wⱼ⁽²⁾ valt ze uiteen in een som over i maal een som over j. Op verspreide punten lukt dat niet.",
    });
  },
});
