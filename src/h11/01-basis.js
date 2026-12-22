/* =====================================================================
   Hoofdstuk 11 · stap 1: Inleidende begrippen (§11.1)
   ===================================================================== */

lessons.push({
  id: "h11-basis",
  title: "Gradiënt, Hessiaan en minima",
  lead: "In welke richting daalt een functie van veel veranderlijken het snelst, en wanneer sta je in een minimum? De gradiënt geeft de steilste richting. De Hessiaan zegt of een punt met gradiënt nul echt een minimum is.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het probleem</h2>
<p>Dit hoofdstuk gaat over algoritmes voor</p>$$\min_{x\in\mathbb R^n}f(x),$$
<p>zonder beperkingen op \(x\). We veronderstellen dat alle afgeleiden van \(f:\mathbb R^n\to\mathbb R\) tot orde twee bestaan en continu zijn.</p>
<p>Denk aan \(f\) als de hoogte van een landschap. Je zoekt het laagste punt, maar voelt enkel de helling onder je voeten.</p>
<ul><li>De <b>gradiënt</b> zegt waar het het steilst omlaag gaat.</li>
<li>De <b>Hessiaan</b> zegt of je echt in een dal staat.</li></ul>
<p>We bespreken <b>eerste-orde algoritmes</b>. Die gebruiken enkel functiewaarden en gradiënten. De Hessiaan dient alleen om minima te begrijpen.</p>
<h2>Gradiënt en Jacobiaan</h2>
<p>De <b>gradiënt</b> van \(f\) in \(x=[x_1\ \cdots\ x_n]^T\) is de kolom van alle partiële afgeleiden.</p>
$$\nabla f(x):=\left[\frac{\partial f(x)}{\partial x_1}\ \cdots\ \frac{\partial f(x)}{\partial x_n}\right]^T$$
<p>Voor \(n=1\) is dat gewoon de eerste afgeleide. Voor \(f(x,y)=x^2+10y^2\) is \(\nabla f=(2x,\,20y)^T\).</p>
<p>Een functie \(K:\mathbb R^n\to\mathbb R^m\) heeft \(m\) componenten \(k_1,\dots,k_m\). Haar <b>Jacobiaan</b> is de \(m\times n\)-matrix met als rij \(i\) de getransponeerde gradiënt van \(k_i\).</p>$$J_K(x):=\left[\frac{\partial k_i(x)}{\partial x_j}\right]_{i,j=1}^{m,n}=\begin{bmatrix}\nabla k_1(x)^T\\ \vdots\\ \nabla k_m(x)^T\end{bmatrix}\in\mathbb R^{m\times n}$$
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(k_1=x_1^2x_2\) en \(k_2=x_1+x_2\).</p>
<h4>1. De gradiënten</h4>
$$\nabla k_1=\begin{bmatrix}2x_1x_2\\x_1^2\end{bmatrix},\qquad\nabla k_2=\begin{bmatrix}1\\1\end{bmatrix}$$
<h4>2. Zet ze als rijen onder elkaar</h4>
$$J_K(x)=\begin{bmatrix}2x_1x_2&x_1^2\\1&1\end{bmatrix}$$
</div><div class="prose"><p>De Jacobiaan komt terug bij Gauss-Newton in les 5.</p>
<h2>De richtingsafgeleide</h2>
<p>Een richting is een eenheidsvector \(s\), met de Euclidische lengte.</p>$$\|s\|_2^2=s^Ts=\sum_{i=1}^ns_i^2=1$$
<p>Vertrek in \(x^*\) en ga over een afstand \(\alpha\) in de richting \(s\).</p>$$x(\alpha):=x^*+\alpha s$$
<p>Langs die rechte is \(F(\alpha):=f(x(\alpha))\) een functie van één veranderlijke. Omdat \(x_i(\alpha)=x_i^*+\alpha s_i\), is \(\mathrm dx_i/\mathrm d\alpha=s_i\). De kettingregel geeft</p>$$\frac{\mathrm dF(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^n\frac{\partial f(x)}{\partial x_i}\frac{\mathrm dx_i(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^ns_i\frac{\partial f(x)}{\partial x_i}=s^T\nabla f(x)=\nabla f(x)^Ts \tag{11.1}$$
<p>Dit getal heet de <b>richtingsafgeleide</b> of de <b>helling</b> in de richting \(s\). Het zegt hoe snel \(f\) stijgt als je in de richting \(s\) wandelt.</p>
<p><b>Eigenschap 11.1.</b> Neem een punt \(x\) met \(\nabla f(x)\ne0\).</p>
<ul><li>De helling is het meest positief in de richting \(+\nabla f(x)\) en het meest negatief in de richting \(-\nabla f(x)\).</li>
<li>Is de hoek tussen \(s\) en \(\nabla f(x)\) kleiner dan \(\pi/2\), dan is de helling positief. Is hij groter dan \(\pi/2\), dan is ze negatief.</li>
<li>De gradiënt \(\nabla f(x)\) staat loodrecht op de niveauverzameling door \(x\).</li></ul><p>De <b>niveauverzameling</b> bij niveau \(c\) is \(\{y\in\mathbb R^n : f(y)=c\}\). Voor \(n=2\) zijn dat de hoogtelijnen op een kaart.</p>
<p><b>Waarom klopt dit?</b> Noem \(\theta\) de hoek tussen \(s\) en \(\nabla f(x)\).</p>$$\nabla f(x)^Ts=\|\nabla f(x)\|_2\,\|s\|_2\cos\theta=\|\nabla f(x)\|_2\cos\theta$$
<p>Enkel \(\cos\theta\) hangt van de richting af. Die is maximaal \(1\) bij \(\theta=0\) en minimaal \(-1\) bij \(\theta=\pi\). De grootste helling is dus \(\|\nabla f(x)\|_2\) en de kleinste \(-\|\nabla f(x)\|_2\).</p>
<p>Neem nu een kromme \(y(t)\) in de niveauverzameling, met \(y(0)=x\). Daar is \(f(y(t))\) constant, dus de afgeleide \(\nabla f(x)^Ty'(0)\) is nul. De gradiënt staat dus loodrecht op elke raakrichting \(y'(0)\).</p>
<h2>Demo, de steilste richting bergaf</h2>
<p><b>De vraag.</b> Je staat in het punt \((10,1)\) op het landschap \(f(x,y)=x^2+10y^2\). Zoek de richting \(s\) waarin \(f\) het snelst daalt.</p>
<p><b>Wat je ziet.</b> Links de hoogtelijnen van \(f\) rond \((10,1)\). De grijze pijl is \(\nabla f(10,1)=(20,20)\). De gekleurde pijl is de richting \(s=(\cos\varphi,\sin\varphi)\) die jij kiest. De grijze stippellijn raakt aan de hoogtelijn door het punt. Rechts staat de helling \(\nabla f^Ts\) voor elke hoek \(\varphi\). De stip hoort bij jouw keuze.</p>
<p><b>Probeer dit.</b> Draai \(\varphi\) tot de stip op het laagste punt van de curve ligt. Kijk daarna waar de helling nul is. Lukt het niet, druk dan op "toon −∇f".</p></div>`,
    );
    {
      const P0 = [10, 1],
        g = [20, 20],
        ng = Math.hypot(...g),
        tan = [-1 / Math.SQRT2, 1 / Math.SQRT2],
        L = 2.6;
      const box = add(root, '<figure class="fig-plot"></figure>');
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
      tex`<div class="prose"><p><b>Wat je leert.</b> De helling is het grootst in de richting \(\nabla f\) (\(45^\circ\)) en het kleinst in de richting \(-\nabla f\) (\(225^\circ\)). Haar grootte is daar \(\|\nabla f\|_2=20\sqrt2\approx28.28\). Bij \(135^\circ\) en \(315^\circ\) loop je langs de hoogtelijn en is ze nul.</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y,
        x: [-12, 12],
        yc: 0,
        levels: [10, 30, 60, 110, 160],
        arrows: [{ from: [10, 1], to: [10 - 3.5 / Math.SQRT2, 1 - 3.5 / Math.SQRT2], color: "var(--hot)" }],
        points: [{ at: [10, 1], color: "var(--warm)" }, { at: [0, 0], color: "var(--ok)", r: 3 }],
        xl: "x",
        yl: "y",
        aria: "hoogtelijnen van x² + 10y² met de richting −∇f in (10, 1)",
      })}<figcaption>Hoogtelijnen van \(x^2+10y^2\) met \(-\nabla f\) in \((10,1)\) als rode pijl. Het minimum ligt in de oorsprong (groen).</figcaption></figure>
<p>De steilste richting bergaf wijst niet naar het minimum in de oorsprong. Dat wordt belangrijk in de volgende les.</p>
<h2>De Hessiaan en de kromming</h2>
<p>De <b>Hessiaan</b> van \(f\) verzamelt alle tweede afgeleiden in een \(n\times n\)-matrix.</p>
$$\nabla^2f(x):=\left[\frac{\partial^2f(x)}{\partial x_i\,\partial x_j}\right]_{i,j=1}^n\in\mathbb R^{n\times n}$$
<p>Die matrix is symmetrisch, want de volgorde van afleiden speelt geen rol bij continue tweede afgeleiden.</p>
<p>Leid (11.1) nog een keer af. De kettingregel geeft voor elke term opnieuw een som over \(j\), met factor \(s_j\).</p>$$\frac{\mathrm d^2F(\alpha)}{\mathrm d\alpha^2}=\frac{\mathrm d}{\mathrm d\alpha}\left[\sum_{i=1}^ns_i\frac{\partial f(x)}{\partial x_i}\right]=\sum_{i=1}^n\sum_{j=1}^ns_is_j\frac{\partial^2f(x)}{\partial x_j\,\partial x_i}=s^T\nabla^2f(x)\,s$$
<p>Dat getal is de <b>kromming</b> in \(x\) in de richting \(s\). Is ze positief, dan buigt de doorsnede langs \(s\) omhoog, zoals een kom. Is ze negatief, dan buigt ze omlaag.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\) en \(s=(\cos\theta,\sin\theta)^T\).</p>
<h4>1. De Hessiaan</h4>
$$\nabla^2f=\begin{bmatrix}2&0\\0&20\end{bmatrix}$$
<h4>2. De kromming</h4>
$$s^T\nabla^2f\,s=2\cos^2\theta+20\sin^2\theta$$
<div class="scroll-x"><table class="data"><thead><tr><th>richting</th><th>langs \(x\)</th><th>\((1,1)/\sqrt2\)</th><th>langs \(y\)</th></tr></thead><tbody>
<tr><td>kromming</td><td>2</td><td>11</td><td>20</td></tr></tbody></table></div>
<p><b>Besluit.</b> De kom is tien keer sterker gebogen langs \(y\) dan langs \(x\). Daarom zijn de hoogtelijnen langgerekte ellipsen.</p></div><div class="prose"><h2>Wanneer is een punt een minimum?</h2>
<p>Bij één veranderlijke ken je dit al. In een minimum is de afgeleide nul. Is ook de tweede afgeleide positief, dan heb je zeker een minimum. Voor meer veranderlijken geldt hetzelfde.</p><p><b>Stelling 11.1.1 (nodige voorwaarde voor een minimum).</b> Heeft \(f\) een lokaal minimum in \(x^*\), dan is \(\nabla f(x^*)=0\).</p>
<p>Waarom? Stel dat \(\nabla f(x^*)\ne0\). Dan is de helling in de richting \(-\nabla f(x^*)\) negatief. Een klein stapje in die richting verlaagt \(f\), dus \(x^*\) is geen minimum.</p><p><b>Stelling 11.1.2 (voldoende voorwaarde voor een lokaal minimum).</b> Is \(\nabla f(x^*)=0\) en is de Hessiaan \(\nabla^2f(x^*)\) positief definiet, dan bereikt \(f\) een geïsoleerd lokaal minimum in \(x^*\).</p></div>`,
    );
    add(
      root,
      P(
        tex`<p>Uit \(\nabla f(x^*)=0\) volgt met (11.1) dat de richtingsafgeleide in \(x^*\) nul is in elke richting \(s\). De voorwaarde \(\nabla^2f(x^*)\gt0\) betekent dat \(s^T\nabla^2f(x^*)\,s\gt0\) voor alle \(s\ne0\). In elke richting is de kromming dus strikt positief.</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Bij \(x^2+10y^2\) is de gradiënt enkel nul in de oorsprong, en is de Hessiaan positief definiet. De oorsprong is dus een minimum, zelfs het globale.</p>
<p>Een punt met gradiënt nul is in het algemeen enkel een kandidaat. De demo toont waarom je ook de Hessiaan nodig hebt.</p>
<h2>Demo, minimum of zadelpunt</h2>
<p><b>De vraag.</b> Twee functies hebben allebei gradiënt nul in de oorsprong, namelijk \(x^2+10y^2\) en \(x^2-y^2\). Zoek een richting waarin de oorsprong géén minimum is.</p>
<p><b>Wat je ziet.</b> Links de kom \(x^2+10y^2\), rechts \(x^2-y^2\). In elke figuur loopt een rechte door de oorsprong in de richting \(s=(\cos\theta,\sin\theta)\). Onder elke figuur staat de doorsnede \(F(\alpha)=f(\alpha s)\) langs die rechte. Het getal is de kromming \(s^T\nabla^2f\,s\) in die richting.</p>
<p><b>Probeer dit.</b> Draai \(\theta\) van \(0^\circ\) naar \(90^\circ\). Kijk telkens of de doorsneden omhoog of omlaag buigen. Lukt het niet, druk dan op "toon een richting omlaag".</p></div>`,
    );
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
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
      tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(x^2-y^2\) is de kromming \(2\) langs de \(x\)-as en \(-2\) langs de \(y\)-as. De Hessiaan is niet positief definiet, en de oorsprong is een <b>zadelpunt</b>. Bij de kom is de kromming in elke richting minstens \(2\). Daar garandeert Stelling 11.1.2 een minimum.</p></div>`,
    );
    ui.quiz(root, {
      q: "In een punt is \\(\\nabla f=(3,4)\\). Wat is de grootste helling die je met een eenheidsrichting \\(s\\) kan halen?",
      opts: ["\\(7\\)", "\\(5\\)", "\\(25\\)", "\\(1\\)"],
      correct: 1,
      why: "De helling \\(\\nabla f^Ts=\\|\\nabla f\\|_2\\cos\\theta\\) is het grootst voor \\(\\theta=0\\), dus voor \\(s=\\nabla f/\\|\\nabla f\\|_2\\). Ze is dan \\(\\|\\nabla f\\|_2=\\sqrt{9+16}=5\\).",
    });
  },
});
