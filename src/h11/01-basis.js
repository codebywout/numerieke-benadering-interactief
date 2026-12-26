/* =====================================================================
   Hoofdstuk 11 · stap 1: Inleidende begrippen (§11.1)
   ===================================================================== */

lessons.push({
  id: "h11-basis",
  title: "Gradiënt, Hessiaan en minima",
  lead: "Je zoekt het laagste punt van een landschap. De gradiënt zegt waar het het steilst omhoog gaat, dus de andere kant op daal je het snelst. De Hessiaan zegt of je echt in een dal staat.",
  build(root) {
    const doorsnede = (a, b, titel, onder, kleur) => `<div style="text-align:center;font-size:13.5px;line-height:1.45"><b style="color:${kleur}">${titel}</b>${ui.plot({
      x: [-2, 2], y: [-5, 5], xticks: [-2, 0, 2], xlabel: "α", width: 230, height: 190, aria: titel + ": doorsnede langs x en langs y",
      series: [
        { pts: linspace(-2, 2, 61).map((t) => [t, a * t * t]).filter((q) => Math.abs(q[1]) <= 5), color: "var(--accent)" },
        { pts: linspace(-2, 2, 161).map((t) => [t, b * t * t]).filter((q) => Math.abs(q[1]) <= 5), color: "var(--warm)" },
        { pts: [[0, 0]], color: "var(--ink)", marker: true, r: 4, noLine: true },
      ],
    })}<span style="color:var(--muted)">${onder}</span></div>`;
    add(
      root,
      tex`<div class="prose"><h2>Het probleem</h2>
<p>Dit hoofdstuk zoekt het minimum van een functie van veel veranderlijken, zonder beperkingen op \(x\):</p>$$\min_{x\in\mathbb R^n}f(x)$$
<p>We veronderstellen dat alle afgeleiden van \(f\) tot orde twee bestaan en continu zijn. Bij één veranderlijke ken je het recept al. Bij meer veranderlijken is het hetzelfde, met een vector en een matrix:</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left"></th><th>één veranderlijke</th><th>\(n\) veranderlijken</th></tr></thead><tbody>
<tr><td style="text-align:left">helling</td><td>\(f'(x)\)</td><td>gradiënt \(\nabla f(x)\), een vector</td></tr>
<tr><td style="text-align:left">kromming</td><td>\(f''(x)\)</td><td>Hessiaan \(\nabla^2f(x)\), een matrix</td></tr>
<tr><td style="text-align:left">minimum als</td><td>\(f'=0\) en \(f''\gt0\)</td><td>\(\nabla f=0\) en \(\nabla^2f\) positief definiet</td></tr></tbody></table></div>
<p>De methodes in dit hoofdstuk zijn van <b>eerste orde</b>: ze gebruiken enkel \(f\) en \(\nabla f\). De Hessiaan dient om te begrijpen wat er gebeurt.</p>
<h2>De gradiënt</h2>
<p>De <b>gradiënt</b> is de vector met alle partiële afgeleiden:</p>
$$\nabla f(x):=\left[\frac{\partial f(x)}{\partial x_1}\ \cdots\ \frac{\partial f(x)}{\partial x_n}\right]^T$$
<p><b>Voorbeeld.</b> We werken de hele les met \(f(x,y)=x^2+10y^2\), in het punt \((10,1)\):</p>
$$\nabla f=\begin{bmatrix}2x\\20y\end{bmatrix},\qquad\nabla f(10,1)=\begin{bmatrix}20\\20\end{bmatrix}$$
<h2>De helling in een richting</h2>
<p>Hoe snel stijgt \(f\) als je in een richting \(s\) stapt? Neem \(s\) met lengte 1, dus \(\|s\|_2^2=s^Ts=1\). Na een afstand \(\alpha\) sta je in \(x(\alpha):=x^*+\alpha s\), op hoogte \(F(\alpha):=f(x(\alpha))\). Dat is een functie van één veranderlijke. Leid ze af met de kettingregel:</p>
$$\frac{\mathrm dF(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^n\frac{\partial f(x)}{\partial x_i}\,\frac{\mathrm dx_i(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^ns_i\frac{\partial f(x)}{\partial x_i}=\nabla f(x)^Ts \tag{11.1}$$
<p>Dit is de <b>richtingsafgeleide</b>, of <b>helling</b> in de richting \(s\): gewoon het scalair product van de gradiënt met \(s\). In \((10,1)\):</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [5.5, 14.5], yc: 1, W: 400, H: 270, levels: [60, 85, 110, 140, 175],
        arrows: [[1, 1, "var(--warm)"], [1, -1, "var(--ok)"], [-1, -1, "var(--accent)"]].map(([a, b, color]) => ({ from: [10, 1], to: [10 + (2.6 * a) / Math.SQRT2, 1 + (2.6 * b) / Math.SQRT2], color })),
        points: [{ at: [10, 1], color: "var(--ink)" }], xl: "x", yl: "y",
        aria: "drie richtingen in (10, 1): langs de gradiënt, langs de hoogtelijn en tegen de gradiënt in",
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">richting</th><th>\(s\)</th><th>helling \(\nabla f^Ts\)</th></tr></thead><tbody>
<tr><td style="text-align:left;color:var(--warm)">\(+\nabla f\)</td><td>\((1,1)/\sqrt2\)</td><td>\(28.28\), steilst omhoog</td></tr>
<tr><td style="text-align:left;color:var(--ok)">langs de hoogtelijn</td><td>\((1,-1)/\sqrt2\)</td><td>\(0\), even hoog</td></tr>
<tr><td style="text-align:left;color:var(--accent)">\(-\nabla f\)</td><td>\((-1,-1)/\sqrt2\)</td><td>\(-28.28\), steilst omlaag</td></tr></tbody></table></div>
<p>Dat geldt altijd:</p></div>`
        + B("eigenschap", "11.1", tex`<p>In een punt \(x\) met \(\nabla f(x)\ne0\):</p><ul>
<li>De helling is het grootst in de richting \(+\nabla f(x)\), en het kleinst in de richting \(-\nabla f(x)\).</li>
<li>Is de hoek tussen \(s\) en \(\nabla f(x)\) kleiner dan \(\tfrac\pi2\), dan is de helling positief. Is hij groter, dan is ze negatief.</li>
<li>De gradiënt staat loodrecht op de niveauverzameling door \(x\).</li></ul>`, "")
        + P(tex`<p>Noem \(\theta\) de hoek tussen \(s\) en \(\nabla f(x)\). Omdat \(\|s\|_2=1\), is</p>$$\nabla f(x)^Ts=\|\nabla f(x)\|_2\cos\theta .$$
<ul><li>\(\cos\theta\) is het grootst (\(1\)) bij \(\theta=0\), en het kleinst (\(-1\)) bij \(\theta=\pi\).</li>
<li>\(\cos\theta\) is positief voor \(\theta\lt\tfrac\pi2\), en negatief voor \(\theta\gt\tfrac\pi2\).</li>
<li>Wandel je binnen de niveauverzameling, dan verandert \(f\) niet. De helling is er nul, dus \(\cos\theta=0\) en \(\theta=\tfrac\pi2\).</li></ul>`, "Waarom klopt dit?")
        + tex`<div class="prose"><p>De <b>niveauverzameling</b> bij niveau \(c\) is \(\{y\in\mathbb R^n:f(y)=c\}\), alle punten op dezelfde hoogte. Voor \(n=2\) zijn dat de hoogtelijnen op de kaart.</p>
<p><b>Let op:</b> de steilste richting omlaag wijst meestal <b>niet</b> naar het minimum. Hier ligt het in de oorsprong (groen), maar \(-\nabla f\) wijst ernaast:</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [-12, 12], y: [-5, 5], W: 420, H: 200, levels: [10.01, 30.01, 60.01, 110.01, 160.01],
        arrows: [{ from: [10, 1], to: [10 - 3.5 / Math.SQRT2, 1 - 3.5 / Math.SQRT2], color: "var(--accent)" }],
        points: [{ at: [10, 1], color: "var(--ink)" }, { at: [0, 0], color: "var(--ok)", r: 4 }], xl: "x", yl: "y",
        aria: "de richting −∇f in (10, 1) wijst niet naar het minimum in de oorsprong",
      })}</figure></div>`,
    );
    {
      const P0 = [10, 1],
        g = [20, 20],
        ng = Math.hypot(...g),
        tan = [-1 / Math.SQRT2, 1 / Math.SQRT2],
        L = 2.6;
      const box = add(add(root, P(tex`<p>Draai de richting \(s\). Links zie je haar op de kaart, rechts de helling in die richting. Zoek waar \(f\) het snelst daalt.</p>`, "Zelf een richting kiezen")).lastElementChild, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const curve = linspace(0, 360, 181).map((d) => [d, 20 * Math.cos((d * Math.PI) / 180) + 20 * Math.sin((d * Math.PI) / 180)]);
      const draw = (d) => {
        const t = (d * Math.PI) / 180,
          s = [Math.cos(t), Math.sin(t)],
          h = g[0] * s[0] + g[1] * s[1],
          hr = Math.abs(h) < 1e-9 ? 0 : h,
          ang = Math.round((Math.acos(Math.max(-1, Math.min(1, h / ng))) * 180) / Math.PI);
        const col = hr > 0 ? "var(--warm)" : hr < 0 ? "var(--accent)" : "var(--ok)";
        const note =
          d === 225
            ? "Gevonden. Dit is de richting van −∇f. De helling is −28.28 = −‖∇f‖₂, de kleinste van alle richtingen. Hier daalt f het snelst."
            : d === 45
              ? "Dit is de richting van ∇f zelf. De helling is +28.28 = ‖∇f‖₂, de grootste. Hier stijgt f het snelst. Draai de andere kant op."
              : hr === 0
                ? "De helling is nul. De richting s ligt op de stippellijn, dus ze raakt aan de hoogtelijn. De gradiënt staat er loodrecht op."
                : `De hoek tussen s en ∇f is ${ang}°. Die is ${ang < 90 ? "kleiner" : "groter"} dan 90°, dus de helling ${nl(hr, 2)} is ${hr > 0 ? "positief en f stijgt" : "negatief en f daalt"}. ${hr < 0 ? "Het kan nog steiler." : ""}`;
        out.innerHTML =
          `<div class="split"><div>${contourSVG({
            f: (x, y) => x * x + 10 * y * y,
            x: [5.5, 14.5],
            yc: 1,
            levels: [60, 85, 110, 140, 175],
            paths: [{ pts: [[P0[0] - 4 * tan[0], P0[1] - 4 * tan[1]], [P0[0] + 4 * tan[0], P0[1] + 4 * tan[1]]], color: "var(--muted)", width: 1.4, dash: "4 3", marker: false }],
            arrows: [
              { from: P0, to: [P0[0] + (L * g[0]) / ng, P0[1] + (L * g[1]) / ng], color: "var(--muted)" },
              { from: P0, to: [P0[0] + L * s[0], P0[1] + L * s[1]], color: col },
            ],
            points: [{ at: P0, color: "var(--warm)" }],
            xl: "x",
            yl: "y",
            aria: "richting s en gradiënt in het punt (10, 1)",
          })}</div><div>${ui.plot({
            x: [0, 360],
            y: [-32, 32],
            xticks: [0, 45, 135, 225, 315, 360],
            xlabel: "φ in graden",
            ylabel: "helling ∇fᵀs",
            width: 400,
            height: 250,
            series: [
              { pts: curve, color: "var(--muted)", width: 1.8, label: "helling voor elke φ" },
              { pts: [[d, hr]], color: col, marker: true, r: 6, noLine: true, label: "jouw richting" },
            ],
          })}</div></div>` + noteP(note, d === 225);
      };
      const sl = ui.slider(c, { label: "hoek φ", min: 0, max: 355, step: 5, value: 0, fmt: (v) => v + "°" }, draw);
      answerBtn(c, "toon −∇f", () => setSlider(sl, 225));
      draw(0);
    }
    add(
      root,
      tex`<div class="prose"><h2>De Hessiaan en de kromming</h2>
<p>De <b>Hessiaan</b> is de matrix met alle tweede afgeleiden:</p>
$$\nabla^2f(x):=\left[\frac{\partial^2f(x)}{\partial x_i\,\partial x_j}\right]_{i,j=1}^n\in\mathbb R^{n\times n}$$
<p>Ze is symmetrisch, want de volgorde van afleiden speelt geen rol. Leid je (11.1) nog eens af, dan krijg je de <b>kromming</b> in de richting \(s\):</p>
$$\frac{\mathrm d^2F(\alpha)}{\mathrm d\alpha^2}=\sum_{i=1}^n\sum_{j=1}^ns_is_j\frac{\partial^2f(x)}{\partial x_j\,\partial x_i}=s^T\nabla^2f(x)\,s$$
<p>Is ze positief, dan buigt \(f\) in die richting omhoog. Is ze negatief, dan buigt \(f\) omlaag.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\). Zoek de kromming langs de \(x\)-as en langs de \(y\)-as.</p>
<h4>1. De Hessiaan</h4>
$$\nabla^2f=\begin{bmatrix}2&0\\0&20\end{bmatrix}$$
<h4>2. De kromming in elke richting</h4>
$$\begin{aligned}s=\begin{bmatrix}1\\0\end{bmatrix}:\quad&s^T\nabla^2f\,s=2\\s=\begin{bmatrix}0\\1\end{bmatrix}:\quad&s^T\nabla^2f\,s=20\end{aligned}$$<figure class="fig-plot">${ui.plot({
        x: [-2, 2], y: [0, 10], xlabel: "α", ylabel: "F(α)", height: 200, aria: "doorsnede door de oorsprong langs x en langs y",
        series: [
          { pts: linspace(-2, 2, 81).map((t) => [t, t * t]), color: "var(--accent)", label: "langs x, kromming 2" },
          { pts: linspace(-1, 1, 81).map((t) => [t, 10 * t * t]), color: "var(--warm)", label: "langs y, kromming 20" },
        ],
      })}</figure>
<p><b>Besluit.</b> De kom is langs \(y\) tien keer sterker gebogen dan langs \(x\). Daarom zijn de hoogtelijnen langgerekte ellipsen.</p></div><div class="prose">
<h2>Wanneer is een punt een minimum?</h2>
<p><b>Stelling 11.1.1 (nodige voorwaarde voor een minimum).</b> Heeft \(f\) een lokaal minimum in \(x^*\), dan is \(\nabla f(x^*)=0\).</p>
<p>Want is \(\nabla f(x^*)\ne0\), dan verlaagt een klein stapje in de richting \(-\nabla f(x^*)\) de functie. Dan was \(x^*\) geen minimum.</p>
<p>Omgekeerd volstaat gradiënt nul <b>niet</b>. In deze drie punten is de gradiënt nul, met in het blauw de doorsnede langs \(x\) en in het oranje die langs \(y\):</p><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">${doorsnede(1, 10, "minimum", "x² + 10y²<br>krommingen 2 en 20", "var(--ok)")}${doorsnede(-1, -10, "maximum", "−x² − 10y²<br>krommingen −2 en −20", "var(--hot)")}${doorsnede(1, -1, "zadelpunt", "x² − y²<br>krommingen 2 en −2", "var(--hot)")}</div></figure>
<p>Enkel als \(f\) in <b>elke</b> richting omhoog buigt, is het zeker een minimum. Dat is precies wat positief definiet betekent: \(s^T\nabla^2f(x^*)\,s\gt0\) voor alle \(s\ne0\).</p>
<p><b>Stelling 11.1.2 (voldoende voorwaarde voor een lokaal minimum).</b> Is \(\nabla f(x^*)=0\) en is de Hessiaan \(\nabla^2f(x^*)\) positief definiet, dan bereikt \(f\) een geïsoleerd lokaal minimum in \(x^*\).</p></div>`,
    );
    add(
      root,
      P(
        tex`<p>Uit \(\nabla f(x^*)=0\) volgt met (11.1) dat de helling in \(x^*\) nul is in elke richting \(s\). Omdat \(\nabla^2f(x^*)\) positief definiet is, geldt \(s^T\nabla^2f(x^*)\,s\gt0\) voor alle \(s\ne0\). In elke richting is de kromming dus strikt positief.</p>`,
      ),
    );
    add(root, tex`<div class="prose"><p>Een symmetrische matrix is precies dan positief definiet als al haar eigenwaarden positief zijn. Bij \(x^2+10y^2\) zijn die \(2\) en \(20\), dus de oorsprong is een minimum. Bij \(x^2-y^2\) zijn ze \(2\) en \(-2\), dus daar niet.</p></div>`);
    {
      const box = add(add(root, P(tex`<p>Draai de richting door de oorsprong. Onder elke kaart zie je de doorsnede van \(f\) in die richting. Zoek waar \(x^2-y^2\) omlaag buigt.</p>`, "Zelf een doorsnede draaien")).lastElementChild, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const F1 = (x, y) => x * x + 10 * y * y,
        F2 = (x, y) => x * x - y * y;
      const panel = (f, lev, kr, name, cs, sn) => {
        const col = kr > 1e-9 ? "var(--accent)" : kr < -1e-9 ? "var(--hot)" : "var(--ok)";
        const sl = linspace(-2, 2, 81).map((a) => [a, f(a * cs, a * sn)]);
        return `<div><div style="font:600 13px var(--font-body);color:var(--muted);text-align:center">${name}</div>${contourSVG({
          f,
          x: [-2.2, 2.2],
          yc: 0,
          W: 260,
          H: 200,
          levels: lev,
          paths: [{ pts: [[-2.2 * cs, -2.2 * sn], [2.2 * cs, 2.2 * sn]], color: col, width: 2.2, marker: false }],
          points: [{ at: [0, 0], color: "var(--warm)" }],
          xl: "x",
          yl: "y",
          aria: "hoogtelijnen van " + name,
        })}${ui.plot({
          x: [-2, 2],
          y: [-4.5, 8],
          xticks: [-2, -1, 0, 1, 2],
          xlabel: "α",
          ylabel: "F(α)",
          width: 360,
          height: 200,
          aria: "doorsnede van " + name,
          series: [{ pts: sl, color: col, width: 2.4 }, { pts: [[0, 0]], color: "var(--warm)", marker: true, r: 5, noLine: true }],
        })}<p style="text-align:center;margin:0;font:600 14px var(--font-mono);color:${col}">kromming ${nl(kr, 2)}</p></div>`;
      };
      const draw = (d) => {
        const t = (d * Math.PI) / 180,
          cs = Math.cos(t),
          sn = Math.sin(t),
          k1 = 2 * cs * cs + 20 * sn * sn,
          k2 = 2 * cs * cs - 2 * sn * sn,
          k2r = Math.abs(k2) < 1e-9 ? 0 : k2;
        const note =
          k2r < 0
            ? `Gevonden. Langs deze richting buigt x² − y² omlaag, met kromming ${nl(k2r, 2)}. Vanuit de oorsprong daalt f dan aan beide kanten. De oorsprong is een zadelpunt, geen minimum. De kom heeft in dezelfde richting kromming ${nl(k1, 2)} en blijft omhoog buigen.`
            : k2r === 0
              ? "Bij 45° is de doorsnede van x² − y² helemaal vlak, met kromming 0. Draai nog wat verder."
              : `Beide doorsneden buigen omhoog. De krommingen zijn ${nl(k1, 2)} en ${nl(k2r, 2)}. In deze richting lijkt de oorsprong voor beide functies een minimum. Draai verder.`;
        out.innerHTML = `<div class="split">${panel(F1, [0.5, 2, 5, 10, 20, 35], k1, "x² + 10y²", cs, sn)}${panel(F2, [-3, -1.5, -0.5, 0.5, 1.5, 3], k2, "x² − y²", cs, sn)}</div>` + noteP(note, k2r < 0);
      };
      const sl = ui.slider(c, { label: "richting θ", min: 0, max: 180, step: 5, value: 0, fmt: (v) => v + "°" }, draw);
      answerBtn(c, "toon een richting omlaag", () => setSlider(sl, 90));
      draw(0);
    }
    add(
      root,
      tex`<div class="prose"><h2>De Jacobiaan</h2>
<p>Die heb je pas nodig bij Gauss-Newton (les 5). Heeft een functie \(K:\mathbb R^n\to\mathbb R^m\) meerdere uitvoeren \(k_1,\dots,k_m\), dan zet je hun gradiënten als rijen onder elkaar:</p>$$J_K(x):=\left[\frac{\partial k_i(x)}{\partial x_j}\right]_{i,j=1}^{m,n}=\begin{bmatrix}\nabla k_1(x)^T\\\vdots\\\nabla k_m(x)^T\end{bmatrix}\in\mathbb R^{m\times n}$$
<p><b>Voorbeeld.</b> Met \(k_1=x_1^2x_2\) en \(k_2=x_1+x_2\) is</p>
$$\nabla k_1=\begin{bmatrix}2x_1x_2\\x_1^2\end{bmatrix},\quad\nabla k_2=\begin{bmatrix}1\\1\end{bmatrix}\quad\Longrightarrow\quad J_K=\begin{bmatrix}2x_1x_2&x_1^2\\1&1\end{bmatrix}$$</div>`,
    );
    ui.quiz(root, {
      q: "In een punt is \\(\\nabla f=(3,4)\\). Wat is de grootste helling die je met een eenheidsrichting \\(s\\) kan halen?",
      opts: ["\\(7\\)", "\\(5\\)", "\\(25\\)", "\\(1\\)"],
      correct: 1,
      why: "De helling \\(\\nabla f^Ts=\\|\\nabla f\\|_2\\cos\\theta\\) is het grootst voor \\(\\theta=0\\), dus voor \\(s=\\nabla f/\\|\\nabla f\\|_2\\). Ze is dan \\(\\|\\nabla f\\|_2=\\sqrt{9+16}=5\\).",
    });
  },
});
