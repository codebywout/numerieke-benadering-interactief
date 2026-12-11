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
<p>De volledige QR-factorisatie (2.21) kan je schrijven als \(Q^*A=R\). Zoek dus een unitaire transformatie die onder de diagonaal van \(A\) nullen maakt. Je bouwt ze op als een product van eenvoudige unitaire transformaties. De eenvoudigste werkt op één vector in het vlak.</p>
<p>Neem \(x=[x_1\ x_2]^T\in\mathbb{R}^2\) met \(x_2\ne0\). Zoek een orthogonale matrix \(G\in\mathbb{R}^{2\times2}\) zodat \(G^Tx\) een nul heeft als tweede component. Je schrijft \(G^T\) en niet \(G\), zoals gebruikelijk in de literatuur. Een orthogonale transformatie bewaart de Euclidische norm, dus</p>
$$G^Tx=\begin{bmatrix}\pm\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}. \tag{2.25}$$
<p>Dat lukt met</p>
$$G=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\qquad c=\frac{x_1}{\sqrt{x_1^2+x_2^2}},\quad s=\frac{x_2}{\sqrt{x_1^2+x_2^2}}. \tag{2.26}$$
<p>Ga het na. Uit \(c^2+s^2=1\) volgt \(G^TG=I\), dus \(G\) is orthogonaal. En</p>
$$\begin{aligned}G^Tx&=\begin{bmatrix}c&s\\-s&c\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}cx_1+sx_2\\-sx_1+cx_2\end{bmatrix}\\&=\frac{1}{\sqrt{x_1^2+x_2^2}}\begin{bmatrix}x_1^2+x_2^2\\-x_2x_1+x_1x_2\end{bmatrix}=\begin{bmatrix}\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}.\end{aligned}$$
<p>Dat is (2.25) met het plusteken.</p>
<p><b>Meetkundig</b> is \(G\) een rotatie in het vlak. Noem \(\theta\) de hoek tussen de positieve \(x_1\)-as en \(x\). Dan is \(x=\|x\|_2\,[\cos\theta\ \sin\theta]^T\), dus \(c=\cos\theta\) en \(s=\sin\theta\). De matrix \(G\) draait over \(\theta\) tegen wijzerzin. De afbeelding \(G^T=G^{-1}\) draait \(x\) in wijzerzin tot hij op de positieve \(x_1\)-as ligt.</p>
<h2>Demo, de wijzer van een klok</h2>
<p>Zie \(x\) als de wijzer van een klok, met 3 uur op de positieve \(x_1\)-as. \(G^T\) draait de wijzer in wijzerzin naar 3 uur, over de hoek \(\theta\). Een wijzer wordt daarbij niet langer of korter. Daarom is \(G^Tx=(\|x\|_2,0)\).</p>
<p>Sleep de wijzer rond en laat los. Kijk hoe \(c\) en \(s\) uit \(x_1\), \(x_2\) en de lengte volgen. Staat de wijzer onder de as, dan is \(\theta\) negatief en draait hij terug.</p></div>`,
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
<p>Met \(x=[0\ 1]^T\) wordt (2.26)</p>
$$G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}. \tag{2.27}$$
<p>Deze orthogonale matrix heeft eigenwaarden \(\pm i=e^{\pm\frac\pi2i}\). De matrix \(G\) draait een vector over 90° tegen wijzerzin, \(G^T\) draait over 90° in wijzerzin. Er geldt \(G^Tx=[1\ 0]^T\).</p>
<p>Met één rotatie maak je ook al een QR-factorisatie van een \(2\times2\)-matrix. Neem \(A=\begin{bmatrix}3&1\\4&2\end{bmatrix}\). De eerste kolom heeft lengte 5, dus \(c=\tfrac35\) en \(s=\tfrac45\). Dan is \(G^T\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix}\) en \(G^T\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}11/5\\2/5\end{bmatrix}\). Dus \(R=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix}\) en \(Q=G=\tfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}\).</p>

<h2>Givens-rotaties in \(\mathbb{C}^m\)</h2>
<p>Je kan dit algebraïsch veralgemenen naar \(\mathbb{C}^m\) met \(m\ge2\). Een \(m\)-dimensionale <b>Givens-rotatie</b> is een unitaire matrix \(G_{i,j}\in\mathbb{C}^{m\times m}\). Ze is gelijk aan de eenheidsmatrix, behalve op de kruisingen van de rijen en kolommen \(i\) en \(j\). Daar is</p>
$$(G_{i,j})_{ii}=c,\qquad(G_{i,j})_{ij}=-\overline{s},\qquad(G_{i,j})_{ji}=s,\qquad(G_{i,j})_{jj}=\overline{c}, \tag{2.28}$$
<p>met</p>
$$|c|^2+|s|^2=1. \tag{2.29}$$
<p>Neem een vector</p>
$$x=[x_1\ \ldots\ x_{i-1}\ x_i\ x_{i+1}\ \ldots\ x_{j-1}\ x_j\ x_{j+1}\ \ldots\ x_m]^T\in\mathbb{C}^m.$$
<p>Je kan \(G_{i,j}\) zo bouwen dat de \(j\)-de component van \(G_{i,j}^*x\) nul is. Kies daarvoor</p>
$$c=\frac{x_i}{\sqrt{|x_i|^2+|x_j|^2}}\qquad\text{en}\qquad s=\frac{x_j}{\sqrt{|x_i|^2+|x_j|^2}}. \tag{2.30}$$
<p>Dat geeft</p>
$$\begin{aligned}G_{i,j}^*x=\bigl[&x_1\ \ldots\ x_{i-1}\ \sqrt{|x_i|^2+|x_j|^2}\ x_{i+1}\ \ldots\\&x_{j-1}\ 0\ x_{j+1}\ \ldots\ x_m\bigr]^T.\end{aligned} \tag{2.31}$$
<p>Vermenigvuldig je een vector \(y\) vooraan met \(G_{i,j}^*\), dan blijven alle componenten behalve \(i\) en \(j\) ongewijzigd. Voor die twee is</p>
$$(G_{i,j}^*y)_i=\overline{c}\,y_i+\overline{s}\,y_j\qquad\text{en}\qquad(G_{i,j}^*y)_j=-s\,y_i+c\,y_j.$$
<p>Bij een matrix \(A\) werkt dat per rij en per kolom.</p>
<ul><li>Vooraan vermenigvuldigen met \(G_{i,j}^*\) laat alle rijen behalve \(i\) en \(j\) ongewijzigd. Rij \(i\) van \(G_{i,j}^*A\) is \(\overline{c}\) keer rij \(i\) van \(A\) plus \(\overline{s}\) keer rij \(j\) van \(A\). Rij \(j\) van \(G_{i,j}^*A\) is \(-s\) keer rij \(i\) van \(A\) plus \(c\) keer rij \(j\) van \(A\).</li>
<li>Achteraan vermenigvuldigen met \(G_{i,j}\) laat alle kolommen behalve \(i\) en \(j\) ongewijzigd. Kolom \(i\) van \(AG_{i,j}\) is \(c\) keer kolom \(i\) van \(A\) plus \(s\) keer kolom \(j\) van \(A\). Kolom \(j\) van \(AG_{i,j}\) is \(-\overline{s}\) keer kolom \(i\) van \(A\) plus \(\overline{c}\) keer kolom \(j\) van \(A\).</li></ul>
<p>Met Givens-rotaties maak je dus op een gekozen plaats in een matrix een nul. Stel dat je het element op plaats \((j,k)\) nul wil maken. Kies een element in dezelfde kolom, bijvoorbeeld op plaats \((i,k)\), en bouw \(G_{i,j}\) met</p>
$$c=\frac{a_{ik}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}},\qquad s=\frac{a_{jk}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}}. \tag{2.32}$$
<p>Dan heeft \(G_{i,j}^*A\) een nul op plaats \((j,k)\).</p>

<h2>Van \(A\) naar \(R\)</h2>
<p>Door \(A\in\mathbb{C}^{m\times n}\) vooraan te vermenigvuldigen met Givens-rotaties, maak je er een bovendriehoeksmatrix \(R\) van. Voor een \(4\times3\)-matrix gaat dat zo. Een \(\times\) is een element dat niet nul hoeft te zijn.</p>
$$\begin{aligned}A=\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}&\xrightarrow{G_{3,4}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{2,3}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\xrightarrow{G_{1,2}^{(1)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&0&\times\end{bmatrix}\xrightarrow{G_{2,3}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(3)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}=:R\end{aligned}$$
<p>Je werkt kolom per kolom, telkens van onder naar boven. Zo blijven de nullen van vorige stappen staan. Een rotatie op twee rijen combineert in de vorige kolommen enkel nullen, en een combinatie van nullen blijft nul. Er geldt dus</p>
$$G_{3,4}^{(3)*}G_{2,3}^{(2)*}G_{3,4}^{(2)*}G_{1,2}^{(1)*}G_{2,3}^{(1)*}G_{3,4}^{(1)*}A=R.$$
<p>Omdat alle matrices \(G_{i,j}\) unitair zijn, volgt</p>
$$A=\bigl(G_{3,4}^{(1)}G_{2,3}^{(1)}G_{1,2}^{(1)}G_{3,4}^{(2)}G_{2,3}^{(2)}G_{3,4}^{(3)}\bigr)R:=QR.$$
<p>In pseudocode wordt dat Algoritme 3. Twee opmerkingen. Regels 6 tot 8 en regels 9 tot 11 kan je schrijven en implementeren als bewerkingen op rijen, respectievelijk kolommen. En Algoritme 3 berekent \(Q\) expliciet. Je kan \(Q\) ook in gefactoriseerde vorm bewaren, door enkel de opeenvolgende waarden van \(c\) en \(s\) op te slaan.</p></div>`,
    );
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
    root.appendChild(alg);

    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 2.7</h2>
<p>Bekijk de reële matrix</p>
$$A=\begin{bmatrix}1&-2&3\\1&-3&5\\2&3&1\\-3&4&2\end{bmatrix}. \tag{2.33}$$
<p>Alle bewerkingen gebeuren nu met reële getallen, en de unitaire transformaties worden orthogonale transformaties. Je maakt de nullen één voor één. Na de zes rotaties vind je (2.34) van de cursus,</p>
$$R=\begin{bmatrix}3.8730&-2.8402&1.0328\\0&5.4711&-1.2916\\0&0&6.0220\\0&0&0\end{bmatrix}.$$
<p>De tussenstappen zie je in de demo hieronder.</p></div>`,
    );

    add(
      root,
      tex`<div class="prose"><h2>Demo, Voorbeeld 2.7 stap voor stap</h2>
<p><b>De vraag.</b> Algoritme 3 maakt de matrix (2.33) bovendriehoeks met zes rotaties. Voorspel bij elke stap welke twee rijen veranderen en welk element nul wordt. Waarom gaan de nullen van eerdere stappen niet verloren?</p>
<p><b>Wat je ziet.</b> Boven de huidige matrix. De twee rijen die veranderen zijn gekleurd, de nieuwe nul is groen. Daaronder de lijst van alle rotaties met hun \(c\) en \(s\). De huidige stap is omkaderd, latere stappen zijn vervaagd. In Algoritme 3 hierboven lichten de regels op die bij de stap horen.</p>
<p><b>Probeer dit.</b> Bekijk de vervaagde volgende stap en voorspel het resultaat. Druk dan op "Volgende".</p></div>`,
    );
    {
      const snaps = givensSnapshots(A233);
      const fig = add(root, '<figure class="fig-plot"></figure>'),
        out = add(fig, "<div></div>");
      const rows = snaps.slice(1).map((s, k) => {
        const prev = snaps[k].R,
          [i, j] = s.zero,
          a = prev[i - 1][j],
          b = prev[i][j],
          h = Math.hypot(a, b);
        return [
          `${k + 1}`,
          `${i}, ${i + 1}`,
          `(${i + 1}, ${j + 1})`,
          nl(a / h, 4),
          nl(b / h, 4),
        ];
      });
      ui.stepper(
        fig,
        snaps.length,
        (i) => {
          const s = snaps[i],
            end = i === snaps.length - 1;
          out.innerHTML =
            ui.matrix(s.R, {
              d: 4,
              label: i ? "R =" : "A =",
              cls: (r, k) =>
                s.zero && r === s.zero[0] && k === s.zero[1]
                  ? "newzero"
                  : s.rows && s.rows.includes(r)
                    ? "chg"
                    : "",
            }) +
            DEMO.steps(
              ["stap", "rijen", "nul in", "c", "s"],
              rows,
              i - 1,
              "rotaties van Algoritme 3",
            ) +
            DEMO.note(
              i === 0
                ? "Start met R = A. De eerste rotatie werkt op de onderste twee rijen van kolom 1."
                : end
                  ? "Klaar. R is bovendriehoeks, met diagonaal 3.8730, 5.4711 en 6.0220. Merk op dat r₁₁ = √15, de lengte van de eerste kolom van A."
                  : `Rotatie ${i} combineert rijen ${s.rows[0] + 1} en ${s.rows[1] + 1} en maakt element (${s.zero[0] + 1}, ${s.zero[1] + 1}) nul. In de kolommen links ervan staan op die rijen al nullen, dus die blijven nul.`,
              end,
            );
          alg.highlight(i === 0 ? 1 : [4, 5, 7]);
        },
        { label: "Rotatie" },
      );
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Elke rotatie verandert precies twee naburige rijen. Ze maakt het onderste element van het paar nul in de huidige kolom. Omdat je per kolom van onder naar boven werkt, zijn die twee rijen in alle vorige kolommen al nul. Een combinatie van nullen blijft nul. Elke rotatie bewaart ook de lengte van elke kolom. Daarom is \(r_{11}=\sqrt{1+1+4+9}=\sqrt{15}\approx3.8730\). Dat is een handige controle als je met de hand rekent.</p></div>`,
    );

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
