/* =====================================================================
   Hoofdstuk 11 · stap 2: Methode van de steilste afdaling (§11.2)
   ===================================================================== */

lessons.push({
  id: "h11-steilste",
  title: "Steilste afdaling en lijnzoeken",
  lead: "Zo zoek je stap voor stap een minimum: kies een richting omlaag, en beslis dan hoe ver je gaat. Steilste afdaling neemt telkens de steilste richting. Een lijnzoekmethode kiest de afstand.",
  build(root) {
    const F = (a) => (3 - 6 * a) ** 2;
    /* het recept in drie kaartjes: hoogtelijnen van u² + 2v² (in pixels, minimum in (85, 92)), start (80, 50), exacte stap langs −∇f */
    const kaart = (nr, titel, tekening, uitleg) => {
      const pijl = (a, b, kl, w = 2.8) => `<line x1="${85 + a[0]}" y1="${92 - a[1]}" x2="${85 + b[0]}" y2="${92 - b[1]}" style="stroke:${kl};stroke-width:${w}" marker-end="url(#h11r${nr})"/>`,
        lijn = (a, b, kl) => `<line x1="${85 + a[0]}" y1="${92 - a[1]}" x2="${85 + b[0]}" y2="${92 - b[1]}" style="stroke:${kl};stroke-width:1.6;stroke-dasharray:5 4"/>`,
        stip = (a, kl) => `<circle cx="${85 + a[0]}" cy="${92 - a[1]}" r="5.5" style="fill:${kl};stroke:var(--surface);stroke-width:1.5"/>`;
      return `<div style="text-align:center"><div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:6px"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--surface);font-weight:700;font-size:14px;line-height:24px">${nr}</span><b>${titel}</b></div>
<svg viewBox="0 0 220 185" style="width:100%;max-width:300px;display:block;margin:0 auto;border:1px solid var(--line);border-radius:10px" role="img" aria-label="${titel}"><defs><marker id="h11r${nr}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>${[1211, 3500, 6800, 11400, 17500].map((f) => `<ellipse cx="85" cy="92" rx="${Math.sqrt(f).toFixed(1)}" ry="${Math.sqrt(f / 2).toFixed(1)}" style="fill:none;stroke:var(--muted);stroke-width:0.9;opacity:0.65"/>`).join("")}${tekening(pijl, lijn, stip)}</svg>
<div style="font-size:14.5px;line-height:1.55;margin-top:8px">${uitleg}</div></div>`;
    };
    /* f(t) = t² vanuit t = 3 met richting −6: waar land je na een stap α? */
    const sprong = (a, titel, kleur, uitleg) => {
      const X = (t) => 105 + t * 26, Y = (y) => 142 - y * 10.5, t1 = 3 - 6 * a;
      return `<div style="text-align:center;font-size:14.5px;line-height:1.5"><b style="color:${kleur}">${titel}</b>
<svg viewBox="0 0 210 180" style="width:100%;max-width:300px;display:block;margin:4px auto 6px;border:1px solid var(--line);border-radius:10px" role="img" aria-label="${titel}: van t = 3 naar t = ${t1}"><defs><marker id="h11s${a === 1 ? 3 : a === 0.5 ? 2 : 1}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>
<polyline points="${linspace(-3.5, 3.5, 71).map((t) => `${X(t).toFixed(1)},${Y(t * t).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--accent);stroke-width:2.2"/>
<line x1="8" x2="202" y1="142" y2="142" style="stroke:var(--muted);stroke-width:1"/>
${[3, t1].map((t) => `<line x1="${X(t)}" x2="${X(t)}" y1="${Y(t * t)}" y2="156" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3"/>`).join("")}
<line x1="${X(3)}" x2="${X(t1)}" y1="156" y2="156" style="stroke:${kleur};stroke-width:3" marker-end="url(#h11s${a === 1 ? 3 : a === 0.5 ? 2 : 1})"/>
<circle cx="${X(3)}" cy="${Y(9)}" r="5.5" style="fill:var(--ink);stroke:var(--surface);stroke-width:1.5"/><circle cx="${X(t1)}" cy="${Y(t1 * t1)}" r="6.5" style="fill:${kleur};stroke:var(--surface);stroke-width:1.5"/>
<text x="${X(3) + 1}" y="175" text-anchor="middle" style="font-size:12px;fill:var(--muted)">3</text>${a < 0.2 ? "" : `<text x="${X(t1)}" y="175" text-anchor="middle" style="font-size:12px;fill:var(--muted)">${t1 < 0 ? "−3" : t1}</text>`}</svg>${uitleg}</div>`;
    };
    /* dezelfde drie stappen op de grafiek van F(α), met de namen erbij */
    const hoogte = () => {
      const X = (a) => 52 + a * 420, Y = (y) => 190 - y * 16;
      const punt = (a, kl, naam, dx, dy, anker) => `<circle cx="${X(a)}" cy="${Y(F(a))}" r="6.5" style="fill:${kl};stroke:var(--surface);stroke-width:1.5"/><text x="${X(a) + dx}" y="${Y(F(a)) + dy}" text-anchor="${anker}" style="font-size:13.5px;font-weight:600;fill:${kl}">${naam}</text>`;
      return `<svg viewBox="0 0 560 232" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="F(α) = (3 − 6α)² met de start, een te kleine, een goede en een te grote stap">
<line x1="52" x2="540" y1="190" y2="190" style="stroke:var(--muted)"/><line x1="52" x2="52" y1="14" y2="190" style="stroke:var(--muted)"/><line x1="52" x2="${X(1)}" y1="${Y(9)}" y2="${Y(9)}" style="stroke:var(--muted);stroke-dasharray:4 4"/>
<polyline points="${linspace(0, 1.04, 105).map((a) => `${X(a).toFixed(1)},${Y(F(a)).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--accent);stroke-width:2.4"/>
${[[1 / 12, "1/12"], [0.5, "1/2"], [1, "1"]].map(([a, l]) => `<text x="${X(a)}" y="207" text-anchor="middle" style="font-size:12px;fill:var(--muted)">${l}</text>`).join("")}<text x="${X(0.5)}" y="227" text-anchor="middle" style="font-size:13px;fill:var(--muted)">stapgrootte α</text>
<text x="42" y="${Y(9) + 4}" text-anchor="end" style="font-size:12px;fill:var(--muted)">9</text><text x="42" y="194" text-anchor="end" style="font-size:12px;fill:var(--muted)">0</text><text x="60" y="20" style="font-size:13px;fill:var(--muted)">hoogte F(α)</text>
${punt(0, "var(--ink)", "start", 12, -8, "start")}${punt(1 / 12, "var(--warm)", "te klein", 13, 2, "start")}${punt(0.5, "var(--ok)", "goed", 0, -14, "middle")}${punt(1, "var(--hot)", "te groot", -14, -8, "end")}</svg>`;
    };
    /* exact lijnzoeken op dezelfde kaart: de rechte raakt in het beste punt een hoogtelijn */
    const raakt = () => `<svg viewBox="0 0 420 185" style="width:100%;max-width:520px;display:block;margin:0 auto;border:1px solid var(--line);border-radius:10px" role="img" aria-label="de zoekrechte raakt in het beste punt een hoogtelijn"><g transform="translate(20 0)">${[1211, 3500, 6800, 11400, 17500].map((f, i) => `<ellipse cx="85" cy="92" rx="${Math.sqrt(f).toFixed(1)}" ry="${Math.sqrt(f / 2).toFixed(1)}" style="fill:none;stroke:${i ? "var(--muted)" : "var(--ok)"};stroke-width:${i ? 0.9 : 2.2};opacity:${i ? 0.65 : 1}"/>`).join("")}
<line x1="165" y1="42" x2="58" y2="175.8" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>
<circle cx="165" cy="42" r="5.5" style="fill:var(--ink);stroke:var(--surface);stroke-width:1.5"/><circle cx="115.3" cy="104.1" r="6.5" style="fill:var(--ok);stroke:var(--surface);stroke-width:1.5"/>
<text x="232" y="46" style="font-size:13.5px;font-weight:600;fill:var(--ink)">start</text><line x1="174" x2="227" y1="42" y2="42" style="stroke:var(--muted);stroke-width:0.8"/>
<text x="232" y="101" style="font-size:13.5px;font-weight:600;fill:var(--ok)">hier stop je: de rechte</text><text x="232" y="118" style="font-size:13.5px;font-weight:600;fill:var(--ok)">raakt een hoogtelijn</text><line x1="125" x2="227" y1="104" y2="104" style="stroke:var(--muted);stroke-width:0.8"/>
<text x="232" y="164" style="font-size:13.5px;font-weight:600;fill:var(--muted)">verder ga je weer omhoog</text><line x1="72" x2="227" y1="160" y2="160" style="stroke:var(--muted);stroke-width:0.8"/></g></svg>`;
    /* Armijo in drie kaartjes, met γ = 1/3 op F(α) = (3 − 6α)²: raaklijn 9 − 36α, grens 9 − 12α */
    const armijo = (nr, titel, uitleg) => {
      const X = (v) => 24 + v * 165, Y = (v) => 14 + (10.5 - v) * 11.4,
        L = (x1, y1, x2, y2, st) => `<line x1="${X(x1).toFixed(1)}" y1="${Y(y1).toFixed(1)}" x2="${X(x2).toFixed(1)}" y2="${Y(y2).toFixed(1)}" style="${st}"/>`,
        T = (x, y, t, kl, an = "middle", w = 700) => `<text x="${X(x).toFixed(1)}" y="${Y(y).toFixed(1)}" text-anchor="${an}" style="font-size:12.5px;font-weight:${w};fill:${kl}">${t}</text>`,
        stip = (x, y, kl, r = 6) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${r}" style="fill:${kl};stroke:var(--surface);stroke-width:1.5"/>`;
      return `<div style="text-align:center"><div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:6px"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--surface);font-weight:700;font-size:14px;line-height:24px">${nr}</span><b>${titel}</b></div>
<svg viewBox="0 0 215 210" style="width:100%;max-width:300px;display:block;margin:0 auto;border:1px solid var(--line);border-radius:10px" role="img" aria-label="${titel}">
${L(0, 0, 1.12, 0, "stroke:var(--muted);stroke-width:1")}${nr === 3 ? "" : T(0, -6.2, "0", "var(--muted)", "middle", 400) + T(1, -6.2, "1", "var(--muted)", "middle", 400)}
<polyline points="${linspace(0, 1.04, 105).map((v) => `${X(v).toFixed(1)},${Y(F(v)).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--accent);stroke-width:2.2"/>
${nr < 3 ? L(0, 9, 14 / 36, -5, `stroke:var(--muted);stroke-width:${nr === 1 ? 2.4 : 1.6};stroke-dasharray:5 4`) : ""}${nr > 1 ? L(0, 9, 1.12, -4.44, "stroke:var(--warm);stroke-width:2.4") : ""}
${nr === 1 ? T(0.43, -3.6, "raaklijn", "var(--muted)", "start") + T(0.82, 6, "F(α)", "var(--accent)", "end") : ""}${nr === 2 ? T(0.4, 5.6, "grens", "var(--warm)", "start") : ""}
${nr === 3 ? L(1, 9, 1, -3, "stroke:var(--hot);stroke-width:1.8;stroke-dasharray:2 3") + L(0.5, 0, 0.5, 3, "stroke:var(--ok);stroke-width:1.8;stroke-dasharray:2 3") + stip(1, 9, "var(--hot)") + stip(0.5, 0, "var(--ok)") + T(0.93, 8.7, "te hoog", "var(--hot)", "end") + T(0.5, -1.9, "goed", "var(--ok)") + T(1, -6.2, "α = 1", "var(--hot)") + T(0.5, -6.2, "α = ½", "var(--ok)") : ""}
${stip(0, 9, "var(--ink)", 5)}</svg>
<div style="font-size:14.5px;line-height:1.55;margin-top:8px">${uitleg}</div></div>`;
    };
    /* eerste stap op x² + 10y² vanuit (10, 1), ingezoomd, met namen; zelfde schaal als contourSVG (x 6 tot 11, W 460, H 250) */
    const eersteStap = () => {
      const u = 424 / 5, X = (x) => 30 + (x - 6) * u, Y = (y) => 6 + 111 - (y - 0.05) * u,
        T = (x, y, t, kl, an = "start") => `<text x="${X(x).toFixed(1)}" y="${Y(y).toFixed(1)}" text-anchor="${an}" style="font-size:13px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        A = [90 / 11, -9 / 11], h = 0.19, hoek = [[A[0] + h, A[1] + h], [A[0], A[1] + 2 * h], [A[0] - h, A[1] + h]];
      return contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [6, 11], yc: 0.05, W: 460, H: 250, grid: 120, levels: [49.31, 60.01, 73.64, 90.01, 110.01, 135.01],
        paths: [{ pts: [A, [810 / 121, 81 / 121]], color: "var(--muted)", width: 2, dash: "5 4", marker: false }],
        arrows: [{ from: [10, 1], to: A, color: "var(--accent)" }],
        points: [{ at: [10, 1], color: "var(--ink)", r: 5 }, { at: A, color: "var(--ok)", r: 5.5 }], xl: "x", yl: "y", aria: "de eerste stap van (10, 1) naar (8.18, −0.82), waar de rechte een hoogtelijn raakt",
      }).replace("</svg>", `<polyline points="${hoek.map((q) => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>` + T(9.88, 1.1, "start (10, 1)", "var(--ink)", "end") + T(9.32, 0.1, "stap 1", "var(--accent)") + T(8.32, -0.93, "(8.18, −0.82)", "var(--ok)") + T(7.3, -0.12, "stap 2", "var(--muted)", "end") + "</svg>");
    };
    /* x² + κy² vanuit de slechtste start (evenredig met (κ, 1)); f krimpt per stap met ((κ − 1)/(κ + 1))², stappen tot 10⁻⁶: 1, 10 en 35 */
    const dal = (kap, titel, kleur, stappen) => {
      const st = kap === 1 ? [2.6, 1.1] : [3, 3 / kap], f0 = st[0] ** 2 + kap * st[1] ** 2;
      return `<div style="text-align:center;font-size:14.5px;line-height:1.5"><b>${titel}</b>${contourSVG({
        f: (x, y) => x * x + kap * y * y, x: [-1.2, 3.6], yc: 0, W: 220, H: 180, levels: [0.12, 0.3, 0.55, 0.8, 1].map((t) => t * f0 + 0.003),
        paths: [{ pts: sdExact([2, 2 * kap], st, 14), color: kleur, width: 2 }],
        points: [{ at: st, color: "var(--ink)" }, { at: [0, 0], color: "var(--ok)", r: 4 }], aria: titel + ": " + stappen,
      })}<span style="color:${kleur};font-weight:600">${stappen}</span></div>`;
    };
    const R0 = [80, 50], R1 = [30.3, -12.1];
    add(
      root,
      tex`<div class="prose"><h2>Het recept</h2>
<p>Je staat in \(x^{(k-1)}\) en wil lager. Een <b>afdalingsmethode</b> herhaalt drie stappen, tot de gradiënt klein genoeg is:</p></div><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px 14px">${kaart(1, "Kies een richting", (pijl, lijn, stip) => '<polygon points="465,282 -135,-198 -455,202 145,682" style="fill:var(--ok);opacity:0.16"/>' + pijl(R0, [50, 12.5], "var(--accent)") + pijl(R0, [101, 76.3], "var(--warm)") + stip(R0, "var(--ink)") + '<text x="192" y="28" style="font-size:14px;font-weight:700;fill:var(--warm)">∇f</text><text x="122" y="70" style="font-size:14px;font-weight:700;fill:var(--accent)">p</text>', tex`\(p^{(k)}\) is een <b>daalrichting</b>:<br>ze wijst naar de groene kant`)}${kaart(2, "Kies hoe ver", (pijl, lijn, stip) => lijn(R0, [-27, -83.8], "var(--accent)") + stip(R0, "var(--ink)") + stip([68.8, 36], "var(--warm)") + stip(R1, "var(--ok)") + stip([-19.4, -74.2], "var(--hot)"), tex`stapgrootte \(\alpha^{(k)}\gt0\):<br><span style="color:var(--warm)">te klein</span>, <span style="color:var(--ok)">goed</span>, <span style="color:var(--hot)">te groot</span>`)}${kaart(3, "Zet de stap", (pijl, lijn, stip) => pijl(R0, [32.8, -9], "var(--accent)") + pijl(R1, [8.5, 5.3], "var(--muted)", 2) + stip(R0, "var(--ink)") + stip(R1, "var(--ok)"), tex`\(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\)<br>en begin opnieuw bij 1`)}</div></figure><div class="prose">
<p><b>Welke richtingen dalen?</b> De gradiënt \(\nabla f\) (oranje) wijst het steilst <b>omhoog</b>. Een daalrichting \(p\) wijst er dus van weg, met een hoek van meer dan \(90^\circ\). Dan is hun product, één getal, negatief:</p>
$$\underbrace{p^{(k)T}\,\nabla f(x^{(k-1)})}_{\text{helling in de richting }p}\lt0$$
<p><b>Welke kies je?</b> De <b>steilste afdaling</b> gaat recht tegen de gradiënt in (blauw). Daar daalt \(f\) het snelst (Eigenschap 11.1):</p>$$p^{(k)}=-\nabla f(x^{(k-1)})$$
<h2>Hoe ver ga je?</h2>
<p>Neem \(f(t)=t^2\) en sta in \(t=3\). De richting is \(p=-f'(3)=-6\). Je landt dus in \(t=3-6\alpha\):</p></div><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px 14px">${sprong(1 / 12, "te klein", "var(--warm)", tex`\(\alpha=\tfrac1{12}\), land in \(2.5\)<br>nog ver van de bodem`)}${sprong(0.5, "goed", "var(--ok)", tex`\(\alpha=\tfrac12\), land in \(0\)<br>op de bodem`)}${sprong(1, "te groot", "var(--hot)", tex`\(\alpha=1\), land in \(-3\)<br>over het dal, even hoog`)}</div></figure><div class="prose">
<p>Zet nu voor <b>elke</b> \(\alpha\) uit hoe hoog je landt. Dat is de functie \(F(\alpha)=(3-6\alpha)^2\):</p><figure class="fig-plot">${hoogte()}</figure>
<p>Zo'n functie van enkel \(\alpha\) heb je altijd, ook met veel veranderlijken:</p>
$$F(\alpha)=f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<ul><li><b>Een voldoende kleine stap verlaagt \(f\) altijd.</b> In een daalrichting begint \(F\) met dalen, want \(F'(0)=\nabla f(x^{(k-1)})^Tp^{(k)}\lt0\).</li>
<li><b>Een grote stap kan over het dal springen.</b></li></ul>
<p>Een <b>lijnzoekmethode</b> zoekt een goede \(\alpha\). Er zijn twee soorten.</p>
<h2>Soort 1: exact lijnzoeken</h2>
<p>Ga langs de rechte tot het <b>laagste punt</b>:</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$<figure class="fig-plot">${raakt()}</figure>
<p>Op de bodem van \(F\) is de helling nul. Je zoekt dus \(F'(\alpha)=0\). In het voorbeeld:</p>
$$F(\alpha)=(3-6\alpha)^2\;\Rightarrow\;F'(\alpha)=-12(3-6\alpha)=0\;\Rightarrow\;\alpha=\tfrac12$$
<ul><li><b>Voordeel:</b> je haalt het meeste uit elke richting.</li>
<li><b>Nadeel 1:</b> het is meestal duur. In elke stap los je een apart optimalisatieprobleem op, met veel functie-evaluaties.</li>
<li><b>Nadeel 2:</b> de beste stap nu is niet altijd de beste weg. De methode kan toch traag zijn, zoals het voorbeeld verderop toont.</li></ul>
<h2>Soort 2: backtracking met Armijo</h2>
<p>De beste stap zoeken is duur. Doe het daarom simpeler: <b>probeer een grote stap, en halveer hem zolang \(f\) niet genoeg daalt.</b></p>
<p><b>Wat is "genoeg"?</b> Enkel "lager dan de start" is te zwak. Met \(\alpha=0.99\) land je in het voorbeeld op \(8.64\), amper onder de starthoogte \(9\), na een enorme sprong. Daarom geldt: <b>hoe groter je stap, hoe lager je moet landen.</b> Je tekent dus een dalende grens:</p></div><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px 14px">${armijo(1, "Raaklijn", tex`helling in de start:<br>\(F'(0)=-36\)`)}${armijo(2, "Minder steil", tex`neem een deel, hier \(\tfrac13\):<br>helling \(-12\)`)}${armijo(3, "Probeer", tex`land je onder de grens,<br>dan stop je`)}</div></figure><div class="prose">
<p>In getallen, met grens \(9-12\alpha\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">probeer</th><th>je landt op \(F(\alpha)\)</th><th>grens</th><th>besluit</th></tr></thead><tbody>
<tr><td style="text-align:left">\(\alpha=1\)</td><td>\(9\)</td><td>\(9-12=-3\)</td><td style="color:var(--hot)">te hoog, halveer</td></tr>
<tr><td style="text-align:left">\(\alpha=\tfrac12\)</td><td>\(0\)</td><td>\(9-6=3\)</td><td style="color:var(--ok)">eronder, stop</td></tr></tbody></table></div>
<p>Het deel \(\tfrac13\) heet \(\gamma\). Je kiest het zelf tussen \(0\) en \(1\). In symbolen is "onder de grens" de <b>Armijo-voorwaarde</b>:</p>$$\underbrace{f\big(x^{(k-1)}+\alpha p^{(k)}\big)}_{\text{waar je landt}}\le \underbrace{f\big(x^{(k-1)}\big)}_{\text{start: }9}+\underbrace{\gamma}_{1/3}\,\alpha\,\underbrace{\nabla f(x^{(k-1)})^Tp^{(k)}}_{\text{helling: }-36} \tag{11.2}$$
<p>Zo daalt \(f\) in elke stap, en wordt je stap niet kleiner dan nodig.</p>
<p style="color:var(--muted);font-size:14.5px">Details: in plaats van te halveren mag je een andere vaste factor \(q\lt1\) nemen. De voorwaarde geldt tot het snijpunt \(\alpha^*\) van \(F\) met de grens, hier \(\tfrac23\) (Figuur 11.1 van de cursus). Veel te kleine stappen vermijd je, omdat je dan kan stilvallen vóór een minimum.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld met exact lijnzoeken</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\), met start \((10,1)\). Het minimum ligt in \((0,0)\).</p>
<h4>1. Kies de richting</h4>
<p>Ga recht tegen de gradiënt in:</p>
$$\nabla f=\begin{bmatrix}2x\\20y\end{bmatrix}=\begin{bmatrix}20\\20\end{bmatrix}\quad\Rightarrow\quad p^{(1)}=\begin{bmatrix}-20\\-20\end{bmatrix}$$
<h4>2. Kies hoe ver</h4>
<p>Na een stap \(\alpha\) sta je in \((10-20\alpha,\ 1-20\alpha)\). Vul dat in in \(f\), en zoek waar de helling nul is:</p>
$$F(\alpha)=(10-20\alpha)^2+10(1-20\alpha)^2$$
$$F'(\alpha)=-800+8800\,\alpha=0\quad\Rightarrow\quad\alpha^{(1)}=\frac1{11}$$
<h4>3. Zet de stap</h4>
$$x^{(1)}=\begin{bmatrix}10\\1\end{bmatrix}+\frac1{11}\begin{bmatrix}-20\\-20\end{bmatrix}=\frac9{11}\begin{bmatrix}10\\-1\end{bmatrix}\approx\begin{bmatrix}8.18\\-0.82\end{bmatrix}$$
<p>Je stopt waar de rechte een hoogtelijn raakt. De volgende stap staat loodrecht op de vorige:</p><figure class="fig-plot">${eersteStap()}</figure>
<h4>4. Herhaal</h4>
<p>Vergelijk \(\tfrac9{11}(10,-1)\) met de start \((10,1)\). Het is hetzelfde punt, maar <b>gespiegeld</b> en \(\tfrac9{11}\) keer zo ver. Elke volgende stap doet dus weer hetzelfde:</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [-0.8, 10.8], yc: 0, W: 560, H: 200, grid: 140, levels: [1.01, 5.01, 12.01, 25.01, 49.31, 73.64, 110.01],
        paths: [{ pts: sdExact([2, 20], [10, 1], 14), color: "var(--accent)", width: 2 }],
        points: [{ at: [10, 1], color: "var(--ink)" }, { at: [0, 0], color: "var(--ok)", r: 5 }], xl: "x", yl: "y",
        aria: "het pad van steilste afdaling zigzagt naar het minimum",
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">stap</th><th>punt</th><th>\(f\)</th><th>\(f\) t.o.v. vorige</th></tr></thead><tbody>
<tr><td style="text-align:left">0</td><td>\((10,\ 1)\)</td><td>\(110\)</td><td></td></tr>
<tr><td style="text-align:left">1</td><td>\((8.18,\ {-}0.82)\)</td><td>\(73.6\)</td><td>67%</td></tr>
<tr><td style="text-align:left">2</td><td>\((6.69,\ 0.67)\)</td><td>\(49.3\)</td><td>67%</td></tr>
<tr><td style="text-align:left">3</td><td>\((5.48,\ {-}0.55)\)</td><td>\(33.0\)</td><td>67%</td></tr></tbody></table></div>
<p><b>Besluit.</b> Het pad zigzagt. Per stap blijft \(\left(\tfrac9{11}\right)^2\approx67\%\) van \(f\) over. Om \(f\) een miljoen keer kleiner te maken, heb je 35 stappen nodig, ook al is elke stap de beste langs zijn rechte.</p></div><div class="prose"><p><b>Sneller rekenen.</b> Voor een kwadratische \(f\) met Hessiaan \(H\) en gradiënt \(g\) is de beste stap van steilste afdaling altijd</p>$$\alpha=\frac{g^Tg}{g^THg}.$$<p>Hier geeft dat \(\dfrac{20^2+20^2}{2\cdot20^2+20\cdot20^2}=\dfrac{800}{8800}=\dfrac1{11}\), hetzelfde als in stap 2.</p>
<h2>Waarom zigzagt het?</h2>
<p><b>Elke bocht is \(90^\circ\).</b> Je stopt in het laagste punt langs de rechte. Daar is de helling in de richting \(p^{(k)}\) nul:</p>
$$\nabla f(x^{(k)})^Tp^{(k)}=0$$
<p>De nieuwe gradiënt staat dus <b>loodrecht</b> op de vorige richting, en de volgende stap ook.</p>
<p><b>Hoe smaller het dal, hoe meer bochten.</b> In een rond dal wijst \(-\nabla f\) recht naar het minimum. In een smal dal wijst hij vooral naar de overkant:</p></div><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px 14px">${dal(1, "rond: x² + y²", "var(--ok)", "1 stap")}${dal(3, "ovaal: x² + 3y²", "var(--warm)", "10 stappen")}${dal(10, "smal: x² + 10y²", "var(--hot)", "35 stappen")}</div></figure><div class="prose">
<p>Dat is het aantal stappen om \(f\) een miljoen keer kleiner te maken, telkens vanuit de slechtste start.</p>
<p><b>Geluk hebben kan ook.</b> Start je op een as van de ellipsen, bijvoorbeeld in \((10,0)\), dan wijst \(-\nabla f\) wel recht naar het minimum. Eén stap is dan genoeg.</p>
<p>De volgende les kiest betere richtingen, zodat je niet meer zigzagt.</p></div>`,
    );
    ui.quiz(root, {
      q: "Backtracking met \\(q=\\tfrac12\\) start met \\(\\alpha=1\\). Wanneer stopt het halveren?",
      opts: ["Zodra \\(f(x+\\alpha p)\\lt f(x)\\).", "Zodra de Armijo-voorwaarde (11.2) geldt.", "Zodra \\(\\alpha\\) het minimum langs de rechte bereikt."],
      correct: 1,
      why: "Backtracking stopt bij de eerste \\(\\alpha\\) waarvoor \\(f(x+\\alpha p)\\le f(x)+\\nabla f(x)^T\\alpha\\gamma p\\). Een gewone daling volstaat niet, en het minimum langs de rechte zoek je enkel bij een exacte lijnzoek.",
    });
  },
});
