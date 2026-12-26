/* =====================================================================
   Hoofdstuk 11 · stap 3: Toegevoegde gradiënten, principe en algoritme (§11.3.1, §11.3.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg",
  title: "Toegevoegde gradiënten",
  lead: "Steilste afdaling zigzagt. Neem in elke nieuwe richting een stukje van de vorige richting mee, en het zigzaggen stopt. Dat kost bijna geen extra werk.",
  build(root) {
    /* doorlopend voorbeeld: A = diag(1, 10), b = (10, 10), x* = (10, 1) */
    const kom = (x, y) => 0.5 * ((x - 10) ** 2 + 10 * (y - 1) ** 2),
      niveaus = [1.51, 6.01, 14.01, 24.66, 36.83, 55.01],
      SD = sdExact([1, 10], [-10, -1], 35).map((q) => [q[0] + 10, q[1] + 1]),
      X1 = [20 / 11, 20 / 11],
      CG = [[0, 0], X1, [10, 1]],
      eind = [{ at: [0, 0], color: "var(--warm)" }, { at: [10, 1], color: "var(--ok)" }];
    /* rekenvoorbeeld, op ware grootte: 1 = eerste stap met r(1), 2 = r(1) + β p(0) = p(1) */
    const vbFig = (nr) => {
      const W = 460, H = 262, s = (W - 36) / 19, yc = -1.7, hoog = (H - 28) / s,
        T = (x, y, t, kl, an = "middle") => `<text x="${(30 + (x + 1) * s).toFixed(1)}" y="${(6 + (yc + hoog / 2 - y) * s).toFixed(1)}" text-anchor="${an}" style="font-size:13px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        R1 = [10, X1[1] - 90 / 11], P1 = [X1[0] + 1800 / 121, X1[1] - 180 / 121];
      const labels = T(0, -0.95, "start", "var(--ink)") + T(1.8, 2.4, "x⁽¹⁾", "var(--ink)") + T(10, 1.6, "minimum x*", "var(--ok)")
        + (nr === 1 ? T(6.9, -2.6, "residu r⁽¹⁾", "var(--hot)", "start") : T(5.2, -3.1, "r⁽¹⁾", "var(--hot)", "end") + T(13.9, -3.6, "β⁽¹⁾p⁽⁰⁾", "var(--warm)", "start") + T(14.9, 1.1, "p⁽¹⁾", "var(--accent)"));
      return contourSVG({
        f: kom, x: [-1, 18], yc, W, H, grid: 170, levels: [...niveaus, 110.01, 220.01],
        paths: [{ pts: [[0, 0], X1], color: "var(--warm)", width: 2.6 }],
        arrows: [{ from: X1, to: R1, color: "var(--hot)" }, ...(nr === 1 ? [] : [{ from: R1, to: P1, color: "var(--warm)" }, { from: X1, to: P1, color: "var(--accent)" }])],
        points: [{ at: [0, 0], color: "var(--ink)" }, { at: X1, color: "var(--ink)" }, { at: [10, 1], color: "var(--ok)" }], xl: "x₁", yl: "x₂",
        aria: nr === 1 ? "eerste stap van (0,0) naar x(1), daar wijst het residu schuin over het dal" : "r(1) plus β p(0) geeft p(1), dat recht door het minimum gaat",
      }).replace("</svg>", labels + "</svg>");
    };
    /* zelfde start, zelfde dal: boven de weg van steilste afdaling, daaronder die van de toegevoegde gradiënten */
    const wedloop = (wie) => {
      const sd = wie === "sd", kl = sd ? "var(--hot)" : "var(--accent)", W = 560, H = 184, s = (W - 36) / 12.6, top = 0.9 + (H - 28) / s / 2,
        T = (x, y, t, k, an = "middle") => `<text x="${(30 + (x + 1) * s).toFixed(1)}" y="${(6 + (top - y) * s).toFixed(1)}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${k};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
      const labels = T(0, -0.55, "start", "var(--ink)") + T(10, 1.35, "minimum", "var(--ok)")
        + (sd ? T(0.75, 1.25, "stap 1", kl, "end") + T(2.75, 1.25, "2", kl, "start") + T(3.75, 1.15, "3", kl, "end") + T(5.2, 1.3, "4", kl, "start") : T(0.75, 1.25, "stap 1", kl, "end") + T(5.7, 1.65, "stap 2", kl));
      return `<div style="margin:0 0 16px"><div style="text-align:center;font-size:15px;margin-bottom:4px"><b style="color:${kl}">${sd ? "Steilste afdaling" : "Toegevoegde gradiënten"}</b>: ${sd ? "35 stappen tot op 0.01, telkens het dal over" : "2 stappen, recht langs het dal"}</div>${contourSVG({
        f: kom, x: [-1, 11.6], yc: 0.9, W, H, grid: 150, levels: niveaus,
        paths: [{ pts: sd ? SD : CG, color: kl, width: 2.4 }], points: eind, xl: "x₁", yl: "x₂",
        aria: sd ? "steilste afdaling zigzagt vanuit (0,0) naar (10,1)" : "toegevoegde gradiënten gaan in twee stappen van (0,0) naar (10,1)",
      }).replace("</svg>", labels + "</svg>")}</div>`;
    };
    /* het laagste punt langs p, op de kaart (hoogtelijnen van u² + 2v², exacte stap) en in doorsnede */
    const laagste = () => {
      const T = (x, y, t, kl, an = "start") => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:13px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        stip = (x, y, kl, r = 6.5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${kl};stroke:var(--surface);stroke-width:1.5"/>`,
        pijl = (x1, y1, x2, y2, kl, id) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${kl};stroke-width:2.8" marker-end="url(#${id})"/>`,
        doos = (titel, id, binnen, onder) => `<div style="text-align:center;font-size:14.5px"><b>${titel}</b><svg viewBox="0 0 300 215" style="width:100%;max-width:380px;display:block;margin:6px auto;border:1px solid var(--line);border-radius:10px" role="img" aria-label="${titel}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>${binnen}</svg>${onder}</div>`;
      const kaart = [1211, 3500, 6800, 11400].map((f, k) => `<ellipse cx="110" cy="105" rx="${(1.35 * Math.sqrt(f)).toFixed(1)}" ry="${(1.35 * Math.sqrt(f / 2)).toFixed(1)}" style="fill:none;stroke:${k ? "var(--muted)" : "var(--ok)"};stroke-width:${k ? 0.9 : 2.2};opacity:${k ? 0.6 : 1}"/>`).join("")
        + '<line x1="151" y1="121.3" x2="101" y2="183.8" style="stroke:var(--accent);stroke-width:1.6;stroke-dasharray:5 4"/><polyline points="158.4,111.9 167.8,119.4 160.3,128.8" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>'
        + pijl(218, 37.5, 154.6, 116.7, "var(--accent)", "h11la") + pijl(151, 121.3, 197, 158, "var(--warm)", "h11la") + pijl(151, 121.3, 112, 90.2, "var(--hot)", "h11la")
        + stip(218, 37.5, "var(--ink)") + stip(151, 121.3, "var(--ok)") + stip(110, 105, "var(--muted)", 3.5)
        + T(227, 34, "start", "var(--ink)") + T(196, 86, "stap αp", "var(--accent)") + T(204, 166, "∇f", "var(--warm)") + T(117, 158, "landing", "var(--ok)", "end") + T(98, 123, "minimum", "var(--muted)", "middle") + T(106, 92, "r⁽ᵏ⁾", "var(--hot)", "end");
      const lijn = (a, b) => linspace(a, b, 41).map((x) => `${x.toFixed(1)},${(155 - 0.0105 * (x - 150) ** 2).toFixed(1)}`).join(" ");
      const snede = `<polyline points="${lijn(40, 150)}" style="fill:none;stroke:var(--accent);stroke-width:2.8"/><polyline points="${lijn(150, 245)}" style="fill:none;stroke:var(--accent);stroke-width:1.8;stroke-dasharray:5 4"/><line x1="95" x2="205" y1="155" y2="155" style="stroke:var(--ok);stroke-width:2.2"/>`
        + stip(40, 28, "var(--ink)") + stip(150, 155, "var(--ok)") + T(50, 26, "start", "var(--ink)") + T(93, 92, "daalt", "var(--accent)") + T(207, 92, "stijgt weer", "var(--muted)", "end") + T(150, 178, "landing: helling nul", "var(--ok)", "middle") + T(290, 206, "verder langs p →", "var(--muted)", "end");
      return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px 16px">${doos("Van opzij, langs p", "h11lb", snede, "de helling langs p is nul")}${doos("Van bovenaf", "h11la", kaart, "∇f en het nieuwe residu r⁽ᵏ⁾ = −∇f<br>staan loodrecht op p")}</div>`;
    };
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>Bij steilste afdaling staat elke nieuwe richting loodrecht op de vorige. Daardoor steek je telkens het dal over. De <b>toegevoegde gradiënten</b> buigen de richting bij, zodat je erlangs loopt:</p>
$$\text{nieuwe richting}=\underbrace{-\nabla f(x^{(k)})}_{\text{steilste afdaling}}+\underbrace{\beta^{(k)}\,p^{(k-1)}}_{\text{stukje vorige richting}}$$<figure class="fig-plot">${wedloop("sd")}${wedloop("cg")}</figure>
<p>De eerste stap is dezelfde. Vanaf de tweede stap maakt \(\beta\) het verschil. Dit voorbeeld wordt verderop nagerekend.</p>
<h2>Het algoritme</h2>
<p>De rest blijft zoals bij steilste afdaling met exact lijnzoeken. Enkel lijn 5 en 6 zijn nieuw:</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 10 · toegevoegde gradiënten (basis), vereist x⁽⁰⁾", [
        "p⁽⁰⁾ = −∇f(x⁽⁰⁾)",
        "for k = 1, 2, … do",
        "    α⁽ᵏ⁾ = argmin_α f(x⁽ᵏ⁻¹⁾ + α p⁽ᵏ⁻¹⁾)",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = ‖∇f(x⁽ᵏ⁾)‖² / ‖∇f(x⁽ᵏ⁻¹⁾)‖²",
        "    p⁽ᵏ⁾ = −∇f(x⁽ᵏ⁾) + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><p>Met \(\beta^{(k)}=0\) krijg je gewoon steilste afdaling terug.</p>
<h2>Een stelsel oplossen is een minimum zoeken</h2>
<p>De methode dient vooral voor grote stelsels</p>$$Ax=b, \tag{11.3}$$
<p>met \(A\in\mathbb R^{m\times m}\) symmetrisch positief definiet, genoteerd \(A\gt0\). Bekijk daarvoor de functie</p>$$f(x):=\tfrac12x^TAx-x^Tb. \tag{11.4}$$
<p>Haar gradiënt en Hessiaan zijn</p>$$\nabla f(x)=Ax-b,\qquad \nabla^2f(x)=A .$$
<p>De gradiënt is nul precies als \(Ax=b\). Omdat \(A\gt0\), is dat punt een minimum (Stelling 11.1.2). <b>Het minimum van \(f\) is dus de oplossing \(x^*\) van het stelsel.</b></p>
<h2>Het algoritme voor stelsels</h2>
<p>Het <b>residu</b> \(r^{(k)}=b-Ax^{(k)}\) vertelt je twee dingen:</p>
<ul><li><b>Hoeveel er nog scheelt.</b> Is \(r^{(k)}=0\), dan is het stelsel opgelost.</li>
<li><b>Waar het het steilst omlaag gaat.</b> Want \(\nabla f(x)=Ax-b\), dus \(r^{(k)}=-\nabla f(x^{(k)})\).</li></ul>
<p>Vervang dus in Algoritme 10 overal \(-\nabla f\) door \(r\). Dan kan je elke lijn uitrekenen.</p>
<p><b>De stapgrootte (lijn 3).</b> Loop vanuit \(x\) langs \(p\) tot het laagste punt. Daar is de helling langs \(p\) nul: \(p^T\nabla f=0\). De gradiënt staat er dus loodrecht op \(p\):</p><figure class="fig-plot">${laagste()}</figure>
<p>Schrijf dat uit, met \(x\), \(p\) en \(r\) uit stap \(k-1\):</p>
$$\begin{aligned}0&=p^T\,\nabla f(x+\alpha p)&&\text{helling nul in de landing}\\&=p^T\big(A(x+\alpha p)-b\big)&&\text{want }\nabla f(x)=Ax-b\\&=p^T(-r+\alpha Ap)&&\text{want }Ax-b=-r\end{aligned}$$
<p>Los op naar \(\alpha\):</p>
$$\alpha^{(k)}=\frac{p^{(k-1)T}r^{(k-1)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.5}$$
<p><b>De stap (lijn 4).</b> Pas \(x\) aan, en ook \(r\). Het product \(Ap^{(k-1)}\) heb je al:</p>
$$x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k-1)},\qquad r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}$$
<p><b>De factor (lijn 5).</b> Vervang \(\nabla f\) door \(-r\):</p>
$$\beta^{(k)}=\frac{r^{(k)T}r^{(k)}}{r^{(k-1)T}r^{(k-1)}} .$$
<p>Met start \(x^{(0)}=0\) is \(r^{(0)}=b\), en krijg je Algoritme 11:</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 11 · toegevoegde gradiënten voor stelsels (basis)", [
        "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
        "for k = 1, 2, … do",
        "    α⁽ᵏ⁾ = p⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
        "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het stelsel \(Ax=b\) van de eerste figuur, met</p>
$$A=\begin{bmatrix}1&0\\0&10\end{bmatrix},\qquad b=\begin{bmatrix}10\\10\end{bmatrix},\qquad\text{oplossing }x^*=\begin{bmatrix}10\\1\end{bmatrix}.$$
<h4>1. Eerste stap: gewoon steilste afdaling</h4>
<p>Start in \(x^{(0)}=0\). De eerste richting is het residu: \(p^{(0)}=r^{(0)}=b\).</p>
<p><b>Hoe ver?</b> Met \(Ap^{(0)}=(10,100)^T\) is</p>
$$\alpha^{(1)}=\frac{p^{(0)T}r^{(0)}}{p^{(0)T}Ap^{(0)}}=\frac{100+100}{100+1000}=\frac2{11}$$
<p><b>Waar kom je uit?</b></p>
$$x^{(1)}=0+\frac2{11}\begin{bmatrix}10\\10\end{bmatrix}=\frac{20}{11}\begin{bmatrix}1\\1\end{bmatrix}\approx\begin{bmatrix}1.82\\1.82\end{bmatrix}$$
<p><b>Wat is het nieuwe residu?</b></p>
$$r^{(1)}=\begin{bmatrix}10\\10\end{bmatrix}-\frac2{11}\begin{bmatrix}10\\100\end{bmatrix}=\frac{90}{11}\begin{bmatrix}1\\-1\end{bmatrix}\approx\begin{bmatrix}8.18\\-8.18\end{bmatrix}$$
<figure class="fig-plot">${vbFig(1)}</figure>
<p>Het residu wijst schuin over het dal, naast het minimum. Steilste afdaling zou die pijl volgen.</p>
<h4>2. Nieuwe richting: buig het residu bij</h4>
<p><b>Hoeveel van de vorige richting neem je mee?</b></p>
$$\beta^{(1)}=\frac{r^{(1)T}r^{(1)}}{r^{(0)T}r^{(0)}}=\frac{2\cdot(90/11)^2}{200}=\frac{81}{121}\approx0.67$$
<p><b>Tel dat stuk erbij:</b></p>
$$p^{(1)}=r^{(1)}+\beta^{(1)}p^{(0)}\approx\begin{bmatrix}8.18\\-8.18\end{bmatrix}+\begin{bmatrix}6.69\\6.69\end{bmatrix}\approx\begin{bmatrix}14.88\\-1.49\end{bmatrix}$$
<figure class="fig-plot">${vbFig(2)}</figure>
<p>De blauwe pijl gaat recht door het minimum. Exact is \(p^{(1)}=\frac{180}{121}(10,-1)^T\), en ook \(x^*-x^{(1)}=\frac{9}{11}(10,-1)^T\) is een veelvoud van \((10,-1)^T\).</p>
<h4>3. Tweede stap: tot in het minimum</h4>
<p>De pijl schiet voorbij het minimum. De stapgrootte zegt waar je moet stoppen:</p>
$$\alpha^{(2)}=\frac{p^{(1)T}r^{(1)}}{p^{(1)T}Ap^{(1)}}=\frac{11}{20}=0.55$$
<p>Je stopt dus op 55% van de blauwe pijl:</p>
$$x^{(2)}=x^{(1)}+0.55\,p^{(1)}\approx\begin{bmatrix}1.82\\1.82\end{bmatrix}+\begin{bmatrix}8.18\\-0.82\end{bmatrix}=\begin{bmatrix}10\\1\end{bmatrix}=x^*$$
<p>Daar is \(r^{(2)}=b-Ax^{(2)}=0\), dus je bent klaar.</p>
<h4>4. Vergelijk met steilste afdaling</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">na stap</th><th>steilste afdaling</th><th>toegevoegde gradiënten</th></tr></thead><tbody>
<tr><td style="text-align:left">1</td><td>\((1.82,\ 1.82)\)</td><td>\((1.82,\ 1.82)\)</td></tr>
<tr><td style="text-align:left">2</td><td>\((3.31,\ 0.33)\)</td><td style="color:var(--ok)">\((10,\ 1)\), klaar</td></tr>
<tr><td style="text-align:left">10</td><td>\((8.66,\ 0.87)\)</td><td>–</td></tr>
<tr><td style="text-align:left">35</td><td>minder dan 0.01 van \(x^*\)</td><td>–</td></tr></tbody></table></div>
<p><b>Besluit.</b> De eerste stap is dezelfde. Door \(\beta\) wijst de tweede richting recht naar het minimum, en ben je na twee stappen klaar. Steilste afdaling heeft er 35 nodig om tot op 0.01 te komen.</p></div><div class="prose"><h2>Waarom werkt het?</h2>
<p>Rek de \(x_2\)-as uit met een factor \(\sqrt{10}\), dan worden de ellipsen cirkels:</p></div><figure class="fig-plot"><div class="split">${[
        ["gewoon", kom, 1.6, 1],
        ["uitgerekt", (x, y) => kom(x, y / Math.sqrt(10)), 3.2, Math.sqrt(10)],
      ].map(([naam, f, yc, q]) => `<div><div style="text-align:center;font-size:13.5px;font-weight:600;color:var(--muted)">${naam}</div>${contourSVG({
        f, x: [-1.5, 12.5], yc, W: 300, H: 250, levels: niveaus,
        arrows: [
          { from: [0, 0], to: [X1[0], X1[1] * q], color: "var(--warm)" },
          { from: [X1[0], X1[1] * q], to: [10, q], color: "var(--accent)" },
        ],
        points: [{ at: [10, q], color: "var(--ok)" }], aria: "de twee stappen, " + naam,
      })}</div>`).join("")}</div>${legende(["var(--warm)", "stap 1, langs p⁽⁰⁾"], ["var(--accent)", "stap 2, langs p⁽¹⁾"])}</figure><div class="prose">
<p>Rechts staan de twee richtingen <b>loodrecht</b> op elkaar. De eerste stap stopt waar hij een cirkel raakt, en loodrecht op een raaklijn ligt het middelpunt. De tweede stap komt dus recht in het minimum uit.</p>
<p>In de gewone coördinaten betekent dat \(p^{(1)T}Ap^{(0)}=0\). Zulke richtingen heten <b>\(A\)-toegevoegd</b>. Daar komt de naam vandaan. Nagerekend:</p>
$$p^{(1)T}Ap^{(0)}=\frac{180}{121}\begin{bmatrix}10&-1\end{bmatrix}\begin{bmatrix}10\\100\end{bmatrix}=\frac{180}{121}(100-100)=0$$
<p>Opmerking 11.1 in de cursus noemt de residu's \(A\)-toegevoegd, maar (11.8) hieronder gaat over de zoekrichtingen.</p>
<h2>De eigenschappen</h2>
<p>Ook bij meer stappen blijft dit gelden. De residu's staan onderling loodrecht, en de richtingen zijn onderling \(A\)-toegevoegd. Een nieuwe stap maakt een vorige dus nooit ongedaan. De cursus begint met de ruimte waarin alles gebeurt:</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.2",
        tex`<p>Is de iteratie van Algoritme 11 na \(k-1\) stappen niet volledig geconvergeerd, dus \(r^{(k-1)}\ne0\), dan is</p>
$$\begin{aligned}\mathcal K_k(A,b)&=\langle b,Ab,\dots,A^{k-1}b\rangle\\&=\langle x^{(1)},x^{(2)},\dots,x^{(k)}\rangle\\&=\langle p^{(0)},p^{(1)},\dots,p^{(k-1)}\rangle\\&=\langle r^{(0)},r^{(1)},\dots,r^{(k-1)}\rangle .\end{aligned} \tag{11.6}$$`,
      ),
    );
    add(
      root,
      P(tex`<p>In het begin is \(r^{(0)}=p^{(0)}=b\) en \(x^{(1)}=\alpha^{(1)}b\). Elke stap voegt hoogstens één factor \(A\) toe, in \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\). Met inductie liggen \(x^{(k)}\), \(r^{(k-1)}\) en \(p^{(k-1)}\) dus in \(\langle b,Ab,\dots,A^{k-1}b\rangle\).</p>
<p>Zolang \(r^{(k-1)}\ne0\), spannen ze die hele ruimte op. Dat volgt uit Eigenschap 11.3, want orthogonale vectoren die niet nul zijn, zijn lineair onafhankelijk.</p>`, "Waarom klopt dit?"),
    );
    add(
      root,
      tex`<div class="prose"><p>In woorden: na \(k\) stappen heb je gezocht in de Krylov-ruimte \(\mathcal K_k(A,b)\) uit hoofdstuk 9. De \(x\)'en, de \(p\)'s en de \(r\)'en spannen allemaal diezelfde ruimte op.</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoen de residu's en de zoekrichtingen van Algoritme 11 aan</p>
$$r^{(k)T}r^{(j)}=0,\qquad j=0,\dots,k-1, \tag{11.7}$$
$$p^{(k)T}Ap^{(j)}=0,\qquad j=0,\dots,k-1. \tag{11.8}$$`,
      ),
    );
    add(
      root,
      P(tex`<p>Het bewijs gaat met inductie op \(k\). Neem eerst \(k=1\). Er is \(r^{(1)}=b-\alpha^{(1)}Ab\) met \(\alpha^{(1)}=b^Tb/b^TAb\). Dan is</p>
$$r^{(1)T}r^{(0)}=b^Tb-\alpha^{(1)}b^TAb=b^Tb-b^Tb=0.$$
<p>Verder is \(p^{(1)}=r^{(1)}+\beta^{(1)}b\). Uit \(r^{(1)}=b-\alpha^{(1)}Ab\) volgt \(Ab=(b-r^{(1)})/\alpha^{(1)}\). Dus</p>
$$p^{(1)T}Ap^{(0)}=\frac{(r^{(1)}+\beta^{(1)}b)^T(b-r^{(1)})}{\alpha^{(1)}}=\frac{-r^{(1)T}r^{(1)}+\beta^{(1)}b^Tb}{\alpha^{(1)}}=0,$$
<p>want \(r^{(1)T}b=0\) en \(\beta^{(1)}=r^{(1)T}r^{(1)}/b^Tb\). Neem nu aan dat (11.7) en (11.8) gelden voor alle kleinere waarden van \(k\).</p>
<p><b>Relatie (11.7).</b> Neem het inwendig product van lijn 5 met \(r^{(j)}\).</p>
$$r^{(k)T}r^{(j)}=r^{(k-1)T}r^{(j)}-\alpha^{(k)}r^{(j)T}Ap^{(k-1)} \tag{11.9}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(r^{(j)}\in\mathcal K_{j+1}(A,b)=\langle p^{(0)},\dots,p^{(j)}\rangle\). Door de inductiehypothese zijn dan beide termen in het rechterlid nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.9) nul op voorwaarde dat</p>
$$\alpha^{(k)}=\frac{r^{(k-1)T}r^{(k-1)}}{r^{(k-1)T}Ap^{(k-1)}} . \tag{11.10}$$
<p>Dat is inderdaad zo. Er is \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\), en \(p^{(k-2)}\in\mathcal K_{k-1}(A,b)=\langle r^{(0)},\dots,r^{(k-2)}\rangle\). Uit de inductiehypothese volgt dan</p>
$$r^{(k-1)T}r^{(k-1)}=r^{(k-1)T}p^{(k-1)} . \tag{11.11}$$
<p>Op dezelfde manier is \(r^{(k-1)T}Ap^{(k-1)}=p^{(k-1)T}Ap^{(k-1)}\). Vul weer \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\) in. De extra term \(\beta^{(k-1)}p^{(k-2)T}Ap^{(k-1)}\) is nul door (11.8) uit de inductiehypothese. Dus (11.10) stemt overeen met de definitie van \(\alpha^{(k)}\) op lijn 3.</p>
<p><b>Relatie (11.8).</b> Neem het inwendig product van lijn 7 met \(Ap^{(j)}\).</p>
$$p^{(k)T}Ap^{(j)}=r^{(k)T}Ap^{(j)}+\beta^{(k)}p^{(j)T}Ap^{(k-1)} \tag{11.12}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(Ap^{(j)}\in\mathcal K_{j+2}(A,b)=\langle r^{(0)},\dots,r^{(j+1)}\rangle\). Door (11.7) en de inductiehypothese is het rechterlid dan nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.12) nul op voorwaarde dat</p>
$$\beta^{(k)}=-\frac{p^{(k-1)T}Ar^{(k)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.13}$$
<p>Ook dat klopt. Uit \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\) en (11.7) volgt \(r^{(k)T}r^{(k)}=-\alpha^{(k)}r^{(k)T}Ap^{(k-1)}\). Bovendien is</p>
$$\begin{aligned}r^{(k-1)T}r^{(k-1)}&=r^{(k-1)T}\big(r^{(k)}+\alpha^{(k)}Ap^{(k-1)}\big)\\&=\alpha^{(k)}r^{(k-1)T}Ap^{(k-1)}\\&=\alpha^{(k)}p^{(k-1)T}Ap^{(k-1)} .\end{aligned}$$
<p>Deel je beide uitdrukkingen door elkaar, dan zie je dat \(\beta^{(k)}\) op lijn 6 gelijk is aan (11.13).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>In het voorbeeld klopt (11.7) ook: \(r^{(1)T}r^{(0)}=\tfrac{90}{11}(10-10)=0\).</p>
<h2>De standaardvorm</h2>
<p>In de praktijk gebruik je Algoritme 12. Er zijn twee verschillen met Algoritme 11:</p>
<ul><li><b>Lijn 3:</b> de teller van \(\alpha^{(k)}\) is \(r^{(k-1)T}r^{(k-1)}\). Door (11.11) in het bewijs is dat hetzelfde getal, en je hebt het toch al nodig voor \(\beta\).</li>
<li><b>Lijn 6 tot 8:</b> je stopt zodra het residu klein genoeg is.</li></ul></div>`,
    );
    root.appendChild(
      ui.algo(
        "Algoritme 12 · toegevoegde gradiënten voor stelsels (standaardvorm), vereist A > 0, b, k_max en ε > 0",
        [
          "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
          "for k = 1, 2, …, k_max do",
          "    α⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
          "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
          "    if ‖r⁽ᵏ⁾‖₂ < ε then",
          "        return x⁽ᵏ⁾",
          "    end if",
          "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
          "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "end for",
        ],
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Per stap heb je maar <b>één product van \(A\) met een vector</b> nodig. Je hoeft \(A\) niet te ontbinden. Daarom is de methode zo geschikt voor grote matrices met veel nullen.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat is het enige verschil tussen Algoritme 12 en steilste afdaling met exacte lijnzoek op (11.4)?",
      opts: [
        "De stapgrootte \\(\\alpha^{(k)}\\).",
        "De zoekrichting, want steilste afdaling neemt \\(p^{(k)}=r^{(k)}\\).",
        "Het stopcriterium.",
      ],
      correct: 1,
      why: "Vervang je lijn 10 door \\(p^{(k)}=r^{(k)}\\), dan krijg je steilste afdaling. De nieuwe richting is dan gewoon \\(-\\nabla f(x^{(k)})=r^{(k)}\\), zonder het stukje \\(\\beta^{(k)}p^{(k-1)}\\) van de vorige richting.",
    });
  },
});
