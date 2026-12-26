/* =====================================================================
   Hoofdstuk 11 · stap 2: Methode van de steilste afdaling (§11.2)
   ===================================================================== */

lessons.push({
  id: "h11-steilste",
  title: "Steilste afdaling en lijnzoeken",
  lead: "Zo zoek je stap voor stap een minimum: kies een richting omlaag, en beslis dan hoe ver je gaat. Steilste afdaling neemt telkens de steilste richting. Een lijnzoekmethode kiest de afstand.",
  build(root) {
    const F = (a) => (3 - 6 * a) ** 2, Fkromme = linspace(0, 1.08, 109).map((a) => [a, F(a)]);
    add(
      root,
      tex`<div class="prose"><h2>Het recept</h2>
<p>Je staat in \(x^{(k-1)}\) en wil lager. Elke stap gaat zo:</p>
<ol><li><b>Kies een richting</b> \(p^{(k)}\) waarin \(f\) daalt. Dat is een <b>daalrichting</b>, met negatieve helling: \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\).</li>
<li><b>Kies een stapgrootte</b> \(\alpha^{(k)}\gt0\) die \(f\) voldoende verlaagt.</li>
<li><b>Zet de stap:</b> \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\).</li>
<li><b>Herhaal</b> tot de gradiënt klein genoeg is.</li></ol>
<p>Zo'n methode heet een <b>afdalingsmethode</b>. De <b>steilste afdaling</b> kiest in punt 1 de richting met de kleinste helling, zie Eigenschap 11.1:</p>$$p^{(k)}=-\nabla f(x^{(k-1)})$$
<h2>Hoe ver ga je?</h2>
<p>Langs de gekozen richting is \(f\) een functie van enkel \(\alpha\):</p>
$$F(\alpha)=f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p><b>Voorbeeld.</b> Neem \(f(t)=t^2\) en start in \(t=3\). De richting is \(p=-f'(3)=-6\), dus \(F(\alpha)=(3-6\alpha)^2\).</p><figure class="fig-plot">${ui.plot({
        x: [0, 1.1], y: [0, 11], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: "stapgrootte α", ylabel: "F(α)", height: 220, aria: "F(α) met een te kleine, een goede en een te grote stap",
        series: [
          { pts: Fkromme, color: "var(--accent)", width: 2.4 },
          { pts: [[1 / 12, F(1 / 12)]], color: "var(--warm)", marker: true, r: 6, noLine: true, label: "te klein: nog ver van de bodem" },
          { pts: [[0.5, 0]], color: "var(--ok)", marker: true, r: 6, noLine: true, label: "goed" },
          { pts: [[1, 9]], color: "var(--hot)", marker: true, r: 6, noLine: true, label: "te groot: even hoog als de start" },
        ],
      })}</figure>
<p>In een daalrichting begint \(F\) altijd met dalen, want \(F'(0)=\nabla f(x^{(k-1)})^Tp^{(k)}\lt0\). Een <b>voldoende kleine</b> stap verlaagt \(f\) dus zeker. Een grote stap kan over het dal springen.</p>
<p>Een methode die een goede \(\alpha\) zoekt, heet een <b>lijnzoekmethode</b>. Er zijn twee soorten.</p>
<h2>Soort 1: exact lijnzoeken</h2>
<p>Neem de <b>beste</b> \(\alpha\), het laagste punt van \(F\):</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p>In het voorbeeld is dat \(\alpha=\tfrac12\). Meestal is dit duur: je lost in elke stap een apart optimalisatieprobleem op, met veel functie-evaluaties. En zelfs dan convergeert de methode niet altijd snel, zoals je verderop ziet.</p>
<h2>Soort 2: backtracking met Armijo</h2>
<p>In de praktijk neem je meestal een stap die <b>goed genoeg</b> is. Start met \(\alpha=1\). Is de daling te klein, maak \(\alpha\) dan kleiner met een vaste factor \(q\lt1\), en probeer opnieuw.</p>
<p>Wanneer is de daling groot genoeg? De raaklijn in \(\alpha=0\) belooft een bepaalde daling. Je eist minstens een deel \(\gamma\) daarvan, met \(\gamma\in(0,1)\):</p><figure class="fig-plot">${ui.plot({
        x: [0, 1.1], y: [-5, 11], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: "stapgrootte α", ylabel: "F(α)", height: 270, aria: "de Armijo-voorwaarde met γ = 1/3: α = 1 wordt verworpen, α = 1/2 aanvaard",
        series: [
          { pts: [[0, 9], [0.385, 9 - 36 * 0.385]], color: "var(--muted)", width: 1.4, dash: "4 3", label: "raaklijn: beloofde daling" },
          { pts: [[0, 9], [1.1, 9 - 12 * 1.1]], color: "var(--warm)", width: 2, label: "grens, met γ = 1/3" },
          { pts: Fkromme, color: "var(--accent)", width: 2.4, label: "F(α)" },
          { pts: [[0, -4.4], [2 / 3, -4.4]], color: "var(--ok)", width: 7, label: "aanvaard" },
          { pts: [[1, 9]], color: "var(--hot)", marker: true, r: 6, noLine: true },
          { pts: [[0.5, 0]], color: "var(--ok)", marker: true, r: 6, noLine: true },
        ],
      })}</figure>
<p>Een stap is goed als \(F(\alpha)\) <b>onder de oranje grens</b> ligt. Hier is de grens \(9-\tfrac13\cdot36\alpha=9-12\alpha\). Met \(q=\tfrac12\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">poging</th><th>\(F(\alpha)\)</th><th>grens</th><th>goed?</th></tr></thead><tbody>
<tr><td style="text-align:left">\(\alpha=1\)</td><td>\(9\)</td><td>\(-3\)</td><td style="color:var(--hot)">nee, halveer</td></tr>
<tr><td style="text-align:left">\(\alpha=\tfrac12\)</td><td>\(0\)</td><td>\(3\)</td><td style="color:var(--ok)">ja, stop</td></tr></tbody></table></div>
<p>In het algemeen is dat de <b>Armijo-voorwaarde</b>:</p>$$\underbrace{f\big(x^{(k-1)}+\alpha p^{(k)}\big)}_{F(\alpha)}\le \underbrace{f\big(x^{(k-1)}\big)+\nabla f(x^{(k-1)})^T\alpha\gamma p^{(k)}}_{\text{grens}} \tag{11.2}$$
<p>Ze geldt voor alle \(\alpha\) tussen \(0\) en het snijpunt \(\alpha^*\) (hier \(\tfrac23\)). Dat is Figuur 11.1 van de cursus. Ze heeft twee voordelen:</p>
<ul><li><b>\(f\) daalt in elke stap</b>, want de grens ligt onder de startwaarde.</li>
<li><b>De stappen worden niet nodeloos klein</b>, want je stopt zodra de voorwaarde geldt. Met veel te kleine stappen kan de methode stilvallen vóór een minimum.</li></ul></div>`,
    );
    {
      const GS = [0.1, 0.2, 1 / 3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9],
        GT = ["0.1", "0.2", "1/3", "0.4", "0.5", "0.6", "0.7", "0.75", "0.8", "0.9"];
      const box = add(add(root, P(tex`<p>De grens \(\alpha^*\) kan je hier uitrekenen. Vul \(F(\alpha)=9-36\alpha+36\alpha^2\) in in (11.2):</p>$$9-36\alpha+36\alpha^2\le9-36\gamma\alpha\iff\alpha\le1-\gamma .$$<p>Dus \(\alpha^*=1-\gamma\). Hoe groter \(\gamma\), hoe strenger de eis. Zoek de grootste \(\gamma\) waarbij \(\alpha=\tfrac12\) nog aanvaard wordt.</p>`, "Zelf γ kiezen")).lastElementChild, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const F = (a) => (3 - 6 * a) ** 2,
        fr = (a) => (a >= 1 ? "1" : "1/" + Math.round(1 / a));
      const draw = (i) => {
        const g = GS[i],
          astar = 1 - g,
          bound = (a) => 9 - 36 * g * a,
          trials = [];
        for (let a = 1; a > 1e-3; a /= 2) {
          trials.push(a);
          if (F(a) <= bound(a) + 1e-12) break;
        }
        const acc = trials[trials.length - 1];
        const series = [
          { pts: linspace(0, 1.1, 111).map((a) => [a, F(a)]), color: "var(--accent)", width: 2.4, label: "F(α) = (3 − 6α)²" },
          { pts: [[0, 9], [0.45, 9 - 36 * 0.45]], color: "var(--muted)", width: 1.4, dash: "4 3", label: "raaklijn 9 − 36α" },
          { pts: [[0, 9], [1.1, bound(1.1)]], color: "var(--warm)", width: 2, label: "Armijo-grens 9 − 36γα" },
          { pts: [[0, -5.6], [astar, -5.6]], color: "var(--ok)", width: 7, label: "aanvaard, α ≤ α*" },
        ];
        trials.forEach((a) => {
          const ok = F(a) <= bound(a) + 1e-12;
          series.push({ pts: [[a, bound(a)], [a, F(a)]], color: ok ? "var(--ok)" : "var(--hot)", width: 2.6, marker: true, r: 4.5 });
        });
        const rows = trials.map((a, j) => {
          const ok = F(a) <= bound(a) + 1e-12;
          return [fr(a), nl(3 - 6 * a, 2), nl(F(a), 2), nl(bound(a), 2), ok ? '<span style="color:var(--ok);font-weight:600">ja</span>' : '<span style="color:var(--hot);font-weight:600">nee</span>'];
        });
        const hit = Math.abs(g - 0.5) < 1e-9;
        const note = hit
          ? "Gevonden. Bij γ = 1/2 is α* = 1 − γ = 1/2. De tweede poging α = 1/2 ligt precies op de grens en wordt nog aanvaard. Ze landt in t = 0, het minimum. Voor elke grotere γ wordt α = 1/2 verworpen."
          : `De grens ligt bij α* = 1 − γ = ${nl(astar, 3)}. Backtracking aanvaardt α = ${fr(acc)} na ${trials.length} ${trials.length === 1 ? "poging" : "pogingen"}. De nieuwe waarde is t = 3 − 6α = ${nl(3 - 6 * acc, 2)}. ${acc < 0.5 ? "α = 1/2 is hier al verworpen. Maak γ kleiner." : "α = 1/2 wordt nog aanvaard. Probeer een grotere γ."}`;
        out.innerHTML =
          ui.plot({ x: [0, 1.1], y: [-7, 12], xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [-6, -3, 0, 3, 6, 9, 12], xlabel: "stapgrootte α", ylabel: "F(α)", width: 460, height: 300, aria: "F en de Armijo-grens met de pogingen van backtracking", series }) +
          stepTable(["α", "t", "F(α)", "grens", "aanvaard"], rows, rows.length - 1, "pogingen van backtracking") +
          noteP(note, hit);
      };
      const sl = ui.slider(c, { label: "γ", min: 0, max: GS.length - 1, step: 1, value: 2, fmt: (v) => GT[v] }, draw);
      answerBtn(c, "toon het antwoord", () => setSlider(sl, 4));
      draw(2);
    }
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld met exact lijnzoeken</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\), met start \(z=(10,1)^T\) en Hessiaan \(H=\begin{bmatrix}2&0\\0&20\end{bmatrix}\).</p>
<h4>1. De richting</h4>
<p>De gradiënt is \(g=Hz=(20,20)^T\). Je stapt dus in de richting \(-g\).</p>
<h4>2. De stapgrootte</h4>
<p>In het laagste punt langs de rechte is de helling in de richting \(g\) nul. De gradiënt is er \(H(z-\alpha g)=g-\alpha Hg\), dus</p>
$$g^T(g-\alpha Hg)=0\quad\Longrightarrow\quad\alpha=\frac{g^Tg}{g^THg}=\frac{20^2+20^2}{2\cdot20^2+20\cdot20^2}=\frac{800}{8800}=\frac1{11}$$
<h4>3. De stap</h4>
$$z^{(1)}=\begin{bmatrix}10\\1\end{bmatrix}-\frac1{11}\begin{bmatrix}20\\20\end{bmatrix}=\begin{bmatrix}90/11\\-9/11\end{bmatrix}=\frac9{11}\begin{bmatrix}10\\-1\end{bmatrix}$$
<h4>4. Herhaal</h4>
<p>Je staat in hetzelfde soort punt, enkel gespiegeld en \(\tfrac9{11}\) keer zo ver. Elke volgende stap doet dus hetzelfde: \(x\) krijgt een factor \(\tfrac9{11}\), \(y\) een factor \(-\tfrac9{11}\).</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [-0.8, 10.8], y: [-1.9, 1.9], W: 520, H: 200, levels: [1.01, 5.01, 12.01, 25.01, 49.3, 73.6, 110.01],
        paths: [{ pts: sdExact([2, 20], [10, 1], 12), color: "var(--accent)", width: 2 }],
        points: [{ at: [10, 1], color: "var(--warm)" }, { at: [0, 0], color: "var(--ok)", r: 4 }], xl: "x", yl: "y",
        aria: "het pad van steilste afdaling zigzagt naar het minimum",
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">stap \(k\)</th><th>\(x^{(k)}\)</th><th>\(y^{(k)}\)</th><th>\(f\)</th></tr></thead><tbody>
<tr><td style="text-align:left">0</td><td>\(10\)</td><td>\(1\)</td><td>\(110\)</td></tr>
<tr><td style="text-align:left">1</td><td>\(8.18\)</td><td>\(-0.82\)</td><td>\(73.6\)</td></tr>
<tr><td style="text-align:left">2</td><td>\(6.69\)</td><td>\(0.67\)</td><td>\(49.3\)</td></tr>
<tr><td style="text-align:left">3</td><td>\(5.48\)</td><td>\(-0.55\)</td><td>\(33.0\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> Het pad zigzagt. Per stap houdt \(f\) nog \(\left(\tfrac9{11}\right)^2\approx67\%\) van haar waarde over. Om \(f\) een miljoen keer kleiner te maken, heb je 35 stappen nodig.</p></div><div class="prose"><h2>Waarom zigzagt het?</h2>
<p>Je stopt pas als je langs de rechte niet meer daalt. Daar is</p>
$$\nabla f(x^{(k)})^Tp^{(k)}=0 .$$
<p>De nieuwe gradiënt staat dus <b>loodrecht</b> op de vorige richting. Elke stap maakt een hoek van \(90^\circ\) met de vorige. In een smal dal steek je zo telkens het dal over, in plaats van erlangs te lopen.</p>
<ul><li>Hoe langgerekter de ellipsen, hoe erger het wordt.</li>
<li>Start je op een as van de ellipsen, bijvoorbeeld in \((10,0)\), dan wijst \(-\nabla f\) recht naar het minimum. Dan is één stap genoeg.</li></ul>
<p>De volgende les kiest betere richtingen.</p></div>`,
    );
    {
      const box = add(add(root, P(tex`<p>Start in \((10,y_0)\). Rechts zie je hoeveel \(f\) per stap daalt. Zoek een startpunt waarbij de methode in één stap klaar is.</p>`, "Zelf een startpunt kiezen")).lastElementChild, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const fv = (z) => z[0] * z[0] + 10 * z[1] * z[1];
      const corner = (a, b, cc) => {
        const ux = b[0] - a[0], uy = b[1] - a[1], vx = cc[0] - b[0], vy = cc[1] - b[1], lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
        if (lu < 1e-6 || lv < 1e-6) return null;
        const s = 0.3 * Math.min(lu, lv, 1.2), u = [ux / lu, uy / lu], v = [vx / lv, vy / lv];
        return { pts: [[b[0] - s * u[0], b[1] - s * u[1]], [b[0] - s * u[0] + s * v[0], b[1] - s * u[1] + s * v[1]], [b[0] + s * v[0], b[1] + s * v[1]]], color: "var(--ok)", width: 1.8, marker: false };
      };
      const draw = (y0) => {
        const pts = sdExact([2, 20], [10, y0], 60), f0 = fv(pts[0]);
        const rel = pts.map((z) => fv(z) / f0);
        let need = rel.findIndex((r) => r <= 1e-6);
        const paths = [{ pts: pts.slice(0, 9), color: "var(--accent)", width: 2 }];
        for (let k = 1; k < Math.min(6, pts.length - 1); k++) {
          const cn = corner(pts[k - 1], pts[k], pts[k + 1]);
          if (cn) paths.push(cn);
        }
        const one = need === 1 || Math.abs(y0) < 1e-12;
        if (one) need = 1;
        const note = one
          ? "Gevonden. Vanuit (10, 0) wijst −∇f = (−20, 0) recht naar het minimum. De exacte lijnzoek landt in één stap in de oorsprong."
          : `Vanuit (10, ${nl(y0, 2)}) heb je ${need < 0 ? "meer dan 60" : need} stappen nodig om f een miljoen keer kleiner te maken. Elke stap staat loodrecht op de vorige, dus het pad zigzagt.`;
        out.innerHTML =
          `<div class="split"><div>${contourSVG({
            f: (x, y) => x * x + 10 * y * y,
            x: [-1, 11],
            yc: 0,
            levels: [1, 5, 12, 25, 45, 75, 110, 150],
            paths,
            points: [{ at: pts[0], color: "var(--warm)" }, { at: [0, 0], color: "var(--ok)", r: 3 }],
            xl: "x",
            yl: "y",
            aria: "pad van steilste afdaling",
          })}</div><div>${ui.plot({
            x: [0, 40],
            y: [1e-8, 1],
            ylog: true,
            xticks: [0, 10, 20, 30, 40],
            xlabel: "stap k",
            ylabel: "f(x⁽ᵏ⁾) / f(x⁽⁰⁾)",
            width: 400,
            height: 250,
            aria: "relatieve functiewaarde per stap",
            series: [
              { pts: rel.map((r, k) => [k, Math.max(r, 1e-9)]), color: "var(--accent)", width: 2, marker: true, r: 2.5, label: "steilste afdaling" },
              { pts: [[0, 1e-6], [40, 1e-6]], color: "var(--muted)", dash: "4 3", width: 1.2, label: "10⁻⁶" },
            ],
          })}</div></div>` + noteP(note, one);
      };
      const sl = ui.slider(c, { label: "y₀", min: -3, max: 3, step: 0.25, value: 1, fmt: (v) => nl(v, 2) }, draw);
      answerBtn(c, "toon het antwoord", () => setSlider(sl, 0));
      draw(1);
    }
    ui.quiz(root, {
      q: "Backtracking met \\(q=\\tfrac12\\) start met \\(\\alpha=1\\). Wanneer stopt het halveren?",
      opts: ["Zodra \\(f(x+\\alpha p)\\lt f(x)\\).", "Zodra de Armijo-voorwaarde (11.2) geldt.", "Zodra \\(\\alpha\\) het minimum langs de rechte bereikt."],
      correct: 1,
      why: "Backtracking stopt bij de eerste \\(\\alpha\\) waarvoor \\(f(x+\\alpha p)\\le f(x)+\\nabla f(x)^T\\alpha\\gamma p\\). Een gewone daling volstaat niet, en het minimum langs de rechte zoek je enkel bij een exacte lijnzoek.",
    });
  },
});
