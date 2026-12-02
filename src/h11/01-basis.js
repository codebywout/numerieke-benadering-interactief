/* =====================================================================
   Hoofdstuk 11 · stap 1: Inleidende begrippen (§11.1)
   ===================================================================== */

lessons.push({
  id: "h11-basis",
  title: "Gradiënt, Hessiaan en minima",
  lead: "Hoe weet je in welke richting een functie van veel veranderlijken het snelst daalt, en wanneer je in een minimum staat? De gradiënt geeft de richting. De Hessiaan zegt of het punt echt een minimum is.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In hoofdstuk 10 werd het trainen van een netwerk een minimalisatieprobleem. Dit hoofdstuk gaat over algoritmes die zulke problemen oplossen. We zoeken</p>
$$\min_{x\in\mathbb R^n}f(x),$$
<p>zonder beperkingen op \(x\). We veronderstellen dat alle afgeleiden van \(f:\mathbb R^n\to\mathbb R\) tot orde twee bestaan en continu zijn.</p>
<p>Stel dat je in de mist op een heuvelachtig landschap staat. Je ziet alleen de grond rond je voeten. Je kan wel voelen in welke richting het het steilst bergaf gaat. Dat is wat de gradiënt geeft. Je kan ook voelen of de grond rondom je in elke richting omhoog buigt. Dan sta je in een putje. Dat is wat de Hessiaan zegt.</p>
<p>De algoritmes van dit hoofdstuk zijn <b>eerste-orde algoritmes</b>. Ze gebruiken enkel functiewaarden en de gradiënt. De Hessiaan dient alleen om te begrijpen wanneer een punt een minimum is.</p>

<h2>Gradiënt en Jacobiaan</h2>
<p>De <b>gradiënt</b> van \(f\) in \(x=[x_1\ \cdots\ x_n]^T\) is de kolom van partiële afgeleiden.</p>
$$\nabla f(x):=\left[\frac{\partial f(x)}{\partial x_1}\ \cdots\ \frac{\partial f(x)}{\partial x_n}\right]^T$$
<p>Voor \(n=1\) is dat gewoon de eerste afgeleide. Heb je een functie \(K\) van \(\mathbb R^n\) naar \(\mathbb R^m\) met componenten \(k_1,\dots,k_m\), dan is de <b>Jacobiaan</b> de \(m\times n\)-matrix met als rijen de getransponeerde gradiënten van die componenten.</p>
$$J_K(x):=\left[\frac{\partial k_i(x)}{\partial x_j}\right]_{i,j=1}^{m,n}=\begin{bmatrix}\nabla k_1(x)^T\\ \vdots\\ \nabla k_m(x)^T\end{bmatrix}\in\mathbb R^{m\times n}$$
<p>De Jacobiaan komt terug bij de methode van Gauss-Newton.</p>

<h2>Richtingsafgeleide</h2>
<p>Een richting geef je aan met een eenheidsvector \(s\). Lengtes meten we in dit hoofdstuk altijd met de Euclidische norm, dus \(\|s\|_2^2=s^Ts=\sum_is_i^2=1\). Vertrek je in \(x^*\) en beweeg je over een afstand \(\alpha\) in de richting \(s\), dan beschrijft</p>
$$x(\alpha):=x^*+\alpha s$$
<p>een rechte in \(\mathbb R^n\). Langs die rechte is \(F(\alpha):=f(x(\alpha))\) een functie van één veranderlijke. De kettingregel geeft haar afgeleide.</p>
$$\frac{\mathrm dF(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^n\frac{\partial f(x)}{\partial x_i}\frac{\mathrm dx_i(\alpha)}{\mathrm d\alpha}=\sum_{i=1}^ns_i\frac{\partial f(x)}{\partial x_i}=\nabla f(x)^Ts \tag{11.1}$$
<p>Dit heet de <b>richtingsafgeleide</b> of de <b>helling</b> in de richting \(s\).</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.1",
        tex`<p>Van alle richtingen in een punt \(x\) is de helling het grootst in de richting van de gradiënt. Ze is het meest positief in de richting \(+\nabla f(x)\) en het meest negatief in de richting \(-\nabla f(x)\). Is \(\nabla f(x)\ne0\), dan geldt bovendien het volgende.</p>
<ul><li>Is de hoek tussen \(s\) en \(\nabla f(x)\) kleiner dan \(\pi/2\), dan is de helling in de richting \(s\) positief. Is die hoek groter dan \(\pi/2\), dan is ze negatief.</li>
<li>De gradiënt \(\nabla f(x)\) staat loodrecht op de niveauverzameling \(\{y\in\mathbb R^n : f(y)=f(x)\}\) door \(x\). Voor \(n=2\) is dat de hoogtelijn door \(x\).</li></ul>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Je ziet dat zo in. Noem \(\theta\) de hoek tussen \(s\) en \(\nabla f(x)\). Omdat \(\|s\|_2=1\), is de helling (11.1) gelijk aan \(\|\nabla f(x)\|_2\cos\theta\). Die is het grootst bij \(\theta=0\) en het kleinst bij \(\theta=\pi\). Ze is positief als \(\theta\lt\pi/2\) en negatief als \(\theta\gt\pi/2\). Een richting die raakt aan de hoogtelijn houdt \(f\) in eerste orde constant. Daar is de helling dus nul, en dan is \(\theta=\pi/2\).</p>
<p>De speler maakt dat zichtbaar voor \(f(x,y)=x^2+10y^2\) in het punt \((10,1)\), het voorbeeld hieronder. Daar is \(\nabla f=(20,20)\) en \(\|\nabla f\|_2=20\sqrt2\approx28.3\). Elke stap draait de richting \(s\) over \(15^\circ\) verder rond het punt. In de eerste figuur zie je de richting \(s\) als gekleurde pijl, de gradiënt als grijze pijl en de raaklijn aan de hoogtelijn als stippellijn. De pijl is oranje als \(f\) stijgt, blauw als \(f\) daalt en groen als de helling nul is. De tweede figuur toont de helling als functie van \(\theta\). Dat is een cosinus met amplitude \(\|\nabla f\|_2\).</p></div>`,
    );
    /* speler: helling ‖∇f‖ cos θ voor een draaiende richting s in (10, 1) bij x² + 10y² */
    {
      const P0 = [10, 1],
        g = [20, 20],
        ng = Math.hypot(...g),
        u = [g[0] / ng, g[1] / ng],
        n = 24;
      const rot = (t) => [
        u[0] * Math.cos(t) - u[1] * Math.sin(t),
        u[0] * Math.sin(t) + u[1] * Math.cos(t),
      ];
      const L = 2.6;
      const box = add(root, '<figure class="fig-plot"></figure>');
      const out = add(box, "<div></div>");
      const host = add(box, "<div></div>");
      add(
        box,
        tex`<figcaption>De helling in de richting \(s\) is \(\nabla f^Ts=\|\nabla f\|_2\cos\theta\). Ze is maximaal langs \(\nabla f\), nul langs de hoogtelijn en minimaal langs \(-\nabla f\).</figcaption>`,
      );
      const curve = linspace(0, 360, 181).map((d) => [
        d,
        ng * Math.cos((d * Math.PI) / 180),
      ]);
      const show = (k) => {
        const d = k * 15,
          t = (d * Math.PI) / 180,
          s = rot(t),
          h = ng * Math.cos(t),
          hr = Math.abs(h) < 1e-9 ? 0 : h;
        const col =
          hr > 0 ? "var(--warm)" : hr < 0 ? "var(--accent)" : "var(--ok)";
        const tan = [-u[1], u[0]];
        const word =
          hr > 0
            ? "positief, dus \\(f\\) stijgt in die richting"
            : hr < 0
              ? "negatief, dus \\(f\\) daalt in die richting"
              : "nul, want \\(s\\) raakt aan de hoogtelijn";
        out.innerHTML =
          `<div class="split"><div>${contourSVG({
            f: (x, y) => x * x + 10 * y * y,
            x: [5.5, 14.5],
            yc: 1,
            levels: [60, 85, 110, 140, 175],
            paths: [
              {
                pts: [
                  [P0[0] - 4 * tan[0], P0[1] - 4 * tan[1]],
                  [P0[0] + 4 * tan[0], P0[1] + 4 * tan[1]],
                ],
                color: "var(--muted)",
                width: 1.4,
                dash: "4 3",
                marker: false,
              },
            ],
            arrows: [
              {
                from: P0,
                to: [P0[0] + L * u[0], P0[1] + L * u[1]],
                color: "var(--muted)",
              },
              {
                from: P0,
                to: [P0[0] + L * s[0], P0[1] + L * s[1]],
                color: col,
              },
            ],
            points: [{ at: P0, color: "var(--warm)" }],
            xl: "x",
            yl: "y",
            aria: "richting s en gradiënt in het punt (10, 1)",
          })}</div><div>${ui.plot({
            x: [0, 360],
            y: [-32, 32],
            xticks: [0, 90, 180, 270, 360],
            xlabel: "θ in graden",
            ylabel: "helling",
            height: 230,
            series: [
              {
                pts: curve,
                color: "var(--muted)",
                width: 1.8,
                label: "‖∇f‖ cos θ",
              },
              {
                pts: [[d, h]],
                color: col,
                marker: true,
                r: 6,
                noLine: true,
                label: "huidige richting s",
              },
            ],
          })}</div></div>` +
          tex`<p style="margin:6px 0 0;font-size:14px">Bij \(\theta=${d}^\circ\) is \(s=(${nl(s[0], 3)},\ ${nl(s[1], 3)})\) en is de helling \(28.28\cdot\cos${d}^\circ=${nl(hr, 2)}\). Ze is ${word}.</p>`;
        ui.typeset(out);
      };
      ui.stepper(host, n + 1, show, {
        label: "θ",
        fmt: (k) => k * 15 + "°",
        speed: 900,
      });
    }
    add(
      root,
      tex`<div class="prose">
<h2>Een klein voorbeeld</h2>
<p>Neem \(f(x,y)=x^2+10y^2\) in het punt \((10,1)\). De gradiënt is</p>
$$\nabla f=\begin{bmatrix}2x\\20y\end{bmatrix}=\begin{bmatrix}20\\20\end{bmatrix}.$$
<p>In de richting \(s=\nabla f/\|\nabla f\|_2=(1,1)/\sqrt2\) is de helling \(s^T\nabla f=40/\sqrt2=20\sqrt2\approx28.3\). Dat is de steilste stijging. In de richting \(-s\) is de helling \(-20\sqrt2\), de steilste daling. In de richting \(s=(1,0)\) is de helling maar \(20\).</p>
<figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y,
        x: [-12, 12],
        yc: 0,
        levels: [10, 30, 60, 110, 160],
        arrows: [
          {
            from: [10, 1],
            to: [10 - 3.5 / Math.SQRT2, 1 - 3.5 / Math.SQRT2],
            color: "var(--hot)",
          },
        ],
        points: [
          { at: [10, 1], color: "var(--warm)" },
          { at: [0, 0], color: "var(--ok)", r: 3 },
        ],
        xl: "x",
        yl: "y",
        aria: "hoogtelijnen van x² + 10y² met de richting −∇f in (10, 1)",
      })}<figcaption>Hoogtelijnen van \(x^2+10y^2\). De rode pijl is \(-\nabla f\) in \((10,1)\). Ze staat loodrecht op de hoogtelijn \(f=110\) door dat punt, maar wijst niet naar het minimum in de oorsprong.</figcaption></figure>
<p>De figuur toont iets dat later belangrijk wordt. De steilste richting bergaf wijst niet naar het minimum. Ze staat loodrecht op de hoogtelijn, en bij een langgerekte kom is dat een heel andere richting.</p>

<h2>Hessiaan en kromming</h2>
<p>De <b>Hessiaan</b> van \(f\) verzamelt alle tweede afgeleiden.</p>
$$\nabla^2f(x):=\left[\frac{\partial^2f(x)}{\partial x_i\,\partial x_j}\right]_{i,j=1}^n\in\mathbb R^{n\times n}$$
<p>Die matrix is symmetrisch, want de volgorde van afleiden speelt geen rol. Leid je \(F(\alpha)\) nog eens af, dan krijg je</p>
$$\frac{\mathrm d^2F(\alpha)}{\mathrm d\alpha^2}=\frac{\mathrm d}{\mathrm d\alpha}\left[\sum_{i=1}^ns_i\frac{\partial f(x)}{\partial x_i}\right]=\sum_{i=1}^n\sum_{j=1}^ns_i\frac{\partial^2f(x)}{\partial x_j\partial x_i}s_j=s^T\nabla^2f(x)\,s .$$
<p>Dat getal is de <b>kromming</b> in het punt \(x\) in de richting \(s\). Voor \(f(x,y)=x^2+10y^2\) is \(\nabla^2f=\operatorname{diag}(2,20)\). Langs de \(x\)-as is de kromming dus \(2\), langs de \(y\)-as \(20\). In de richting \((1,1)/\sqrt2\) is ze \(\tfrac12(2+20)=11\).</p>

<h2>Wanneer is een punt een minimum?</h2>
<p>Bij een functie van één veranderlijke weet je dat de afgeleide nul is in een minimum. Omgekeerd volstaat een afgeleide nul niet. Je weet dan enkel dat de raaklijn horizontaal is, en het punt kan ook een maximum of een buigpunt zijn. Is de tweede afgeleide bovendien positief, dan heb je wel zeker een minimum. Voor meer veranderlijken zeggen de volgende stellingen hetzelfde.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.1.1",
        tex`<p>Heeft \(f\) een lokaal minimum in \(x^*\), dan is \(\nabla f(x^*)=0\).</p>`,
        "nodige voorwaarde voor een minimum",
      ),
    );
    add(
      root,
      B(
        "stelling",
        "11.1.2",
        tex`<p>Is \(\nabla f(x^*)=0\) en is de Hessiaan \(\nabla^2f(x^*)\) positief definiet, dan bereikt \(f\) een geïsoleerd lokaal minimum in \(x^*\).</p>`,
        "voldoende voorwaarde voor een lokaal minimum",
      ),
    );
    add(
      root,
      P(
        tex`<p>Uit \(\nabla f(x^*)=0\) volgt dat de richtingsafgeleide in \(x^*\) in elke richting \(s\) nul is. Positief definiet betekent dat \(s^T\nabla^2f(x^*)s\gt0\) voor alle \(s\ne0\). In elke richting is de kromming dus strikt positief.</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Bij \(x^2+10y^2\) is de gradiënt enkel nul in de oorsprong, en de Hessiaan \(\operatorname{diag}(2,20)\) is positief definiet. De oorsprong is dus een minimum.</p>
<p>Stelling 11.1.1 is wel enkel nodig, niet voldoende. Neem \(f(x,y)=x^2-y^2\). De gradiënt \((2x,-2y)\) is nul in de oorsprong. De Hessiaan is \(\operatorname{diag}(2,-2)\). Langs de \(x\)-as is de kromming \(2\), dus daar buigt \(f\) omhoog. Langs de \(y\)-as is ze \(-2\), dus daar buigt \(f\) omlaag. De oorsprong is een zadelpunt en geen minimum.</p></div>`,
    );
    ui.quiz(root, {
      q: "In een punt is \\(\\nabla f=(3,4)\\). Wat is de grootste helling die je met een eenheidsrichting \\(s\\) kan halen?",
      opts: ["\\(7\\)", "\\(5\\)", "\\(25\\)", "\\(1\\)"],
      correct: 1,
      why: "De helling \\(\\nabla f^Ts=\\|\\nabla f\\|_2\\cos\\theta\\) is het grootst voor \\(\\theta=0\\), dus voor \\(s=\\nabla f/\\|\\nabla f\\|_2\\). Ze is dan \\(\\|\\nabla f\\|_2=\\sqrt{9+16}=5\\).",
    });
  },
});
