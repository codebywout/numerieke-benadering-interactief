/* =====================================================================
   Hoofdstuk 11 · stap 2: Methode van de steilste afdaling (§11.2)
   ===================================================================== */

lessons.push({
  id: "h11-steilste",
  title: "Steilste afdaling en lijnzoeken",
  lead: "Hoe zoek je stap voor stap een minimum? Je kiest een richting waarin de functie daalt, en daarna hoe ver je in die richting gaat. Steilste afdaling neemt de steilste richting bergaf. Een lijnzoekmethode kiest de stapgrootte.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een optimalisatie-algoritme bouwt een rij punten op: \\(x^{(0)},x^{(1)},x^{(2)},\\ldots\\). Het doel is dat de functiewaarden \\(f(x^{(k)})\\) steeds kleiner worden en dat de punten naar een minimum bewegen.</p>
<p>Elke stap bestaat uit twee aparte beslissingen. <b>Richting:</b> welke kant moeten we uit? <b>Stapgrootte:</b> hoever gaan we in die richting? Die twee vragen niet door elkaar halen is de sleutel tot deze les.</p>
<div class="callout"><b>Beeld om te onthouden</b><p>De zoekrichting bepaalt de rechte waarlangs je beweegt. De stapgrootte bepaalt waar op die rechte je stopt. Een goede richting met een slechte stapgrootte kan nog altijd een slechte stap opleveren.</p></div>
<p>Bij de methode van de <b>steilste afdaling</b> kiezen we als zoekrichting de negatieve gradiënt, \\(-\\nabla f\\). Dat is lokaal de richting waarin de functie het snelst daalt. Daarna gebruikt een lijnzoekmethode een geschikte stapgrootte.</p>

<h2>Afdalingsmethodes</h2>
<p>Een iteratieve methode verbetert een iteratiepunt \(x^{(k-1)}\) doorgaans met twee bewerkingen.</p>
<ol><li>Bereken een <b>zoekrichting</b> \(p^{(k)}\) waarvoor \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\).</li>
<li>Zoek een <b>stapgrootte</b> \(\alpha^{(k)}\gt0\) zodat \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\) een voldoende lagere functiewaarde geeft dan \(x^{(k-1)}\).</li></ol>
<p>De voorwaarde \\(p^{(k)T}\\nabla f(x^{(k-1)})<0\\) zegt dat de richtingsafgeleide negatief is: als je een klein stukje in richting \\(p^{(k)}\\) beweegt, daalt \\(f\\). Zo'n richting heet een <b>daalrichting</b>. Een lijnzoekmethode kiest vervolgens een positieve stapgrootte \\(\\alpha^{(k)}\\).</p>
<p>Bij steilste afdaling nemen we \\(p^{(k)}=-\\nabla f(x^{(k-1)})\\). De update wordt dan:</p>
$$\\boxed{x^{(k)}=x^{(k-1)}-\\alpha^{(k)}\\nabla f(x^{(k-1)})}$$
<p>Dit is de kernformule: trek een veelvoud van de gradiënt af. De gradiënt bepaalt de richting; \\(\\alpha^{(k)}\\) bepaalt de afstand.</p>
<p>Een daalrichting garandeert nog niet dat \(f(x^{(k-1)}+p^{(k)})\lt f(x^{(k-1)})\). De richting is gebaseerd op lokale informatie in \(x^{(k-1)}\) en op een lineaire benadering. Wel is \(f(x^{(k-1)}+\alpha p^{(k)})\lt f(x^{(k-1)})\) voor voldoende kleine \(\alpha\gt0\). Een methode om een geschikte \(\alpha\) te vinden heet een <b>lijnzoekmethode</b>. We bespreken er twee.</p>

<h2>Exact lijnzoeken</h2>
<p>Bij een <b>exacte lijnzoekmethode</b> neem je de beste \(\alpha\) langs de lijn als stapgrootte.</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p>Dat geeft niet altijd een snelle convergentie. Bovendien moet je in elke stap een optimalisatieprobleem in één veranderlijke oplossen. Voor de meeste doelfuncties gaat dat zelf iteratief, met veel functie-evaluaties.</p>

<h2>Backtracking en de Armijo-voorwaarde</h2>
<p>Neem een daalrichting \(p^{(k)}\), dus \(\nabla f(x^{(k-1)})^Tp^{(k)}\lt0\). Een stap \(\alpha\) is goed genoeg als ze voldoet aan de <b>Armijo-voorwaarde</b>:</p>
$$f\big(x^{(k-1)}+\alpha p^{(k)}\big)\le f\big(x^{(k-1)}\big)+\gamma\alpha\,\nabla f(x^{(k-1)})^Tp^{(k)},\qquad \gamma\in(0,1). \tag{11.2}$$
<p>De rechterkant is lager dan \(f(x^{(k-1)})\), dus een aanvaarde stap verlaagt de functiewaarde. Backtracking probeert \(\alpha=1\); zolang (11.2) faalt, vervangt het \(\alpha\) door \(q\alpha\), met \(q\in(0,1)\). De eerste stap die slaagt, wordt gebruikt.</p>
<p><b>Concreet voorbeeld.</b> Neem \\(f(t)=t^2\\), start \\(t=3\\) en kies steilste afdaling \\(p=-f'(3)=-6\\). Na een stap \\(\\alpha\\) zitten we op \\(t_{\\mathrm{nieuw}}=3-6\\alpha\\), dus</p>
$$F(\\alpha)=f(3-6\\alpha)=(3-6\\alpha)^2.$$
<p>Het exacte minimum langs deze lijn ligt bij \\(F'(\\alpha)=0\\), dus bij \\(\\alpha=\\tfrac12\\). Armijo vraagt met \\(\\gamma=\\tfrac13\\) minder: \\(F(\\alpha)\\le9-12\\alpha\\). De grens ligt bij \\(\\alpha=\\tfrac23\\). Een stap hoeft dus niet het exacte lijnminimum te bereiken; ze moet voldoende dalen. Bekijk hoe backtracking met \\(q=\\tfrac12\\) dat controleert.</p>
<figure class="fig-plot" data-armijo-demo>
  <div data-armijo-chart></div>
  <div data-armijo-status aria-live="polite"></div>
  <div data-armijo-controls></div>
  <figcaption>De verticale markering vergelijkt \(F(\alpha)\) met de Armijo-grens bij elke poging. Gebruik de knoppen om de halveringen te volgen.</figcaption>
</figure>
<p>Een grotere \(\gamma\) maakt de voorwaarde strenger. Omdat een daalrichting voor voldoende kleine \(\alpha\) aan de voorwaarde voldoet, stopt backtracking uiteindelijk.</p>

<h2>Steilste afdaling met exacte lijnzoek</h2>
<p>Nu combineren we de twee beslissingen in één volledig tweedimensionaal voorbeeld. Neem \(f(x,y)=x^2+10y^2\) en start in \(z=(10,1)\). De gradiënt is \(g=\nabla f(z)=(2x,20y)=(20,20)\). Steilste afdaling gebruikt de richting \(-g\).</p>
<p>Een exacte lijnzoek kiest de stap \(\alpha\) die \(f\) het kleinst maakt langs \(z-\alpha g\). Schrijf \(z=(x,y)^T\). De matrix \(H=\operatorname{diag}(2,20)\) komt rechtstreeks uit de formule voor \(f\):</p>
$$f(z)=x^2+10y^2=\tfrac12z^T
\begin{pmatrix}2&0\\0&20\end{pmatrix}z.$$
<p>Omdat \(H\) symmetrisch is, geldt \(\nabla(\tfrac12z^THz)=Hz\), dus \(g=Hz\). Langs de zoeklijn bekijken we de functie \(F(\alpha)=f(z-\alpha g)\). Vul de kwadratische vorm van \(f\) in en werk het product uit:</p>
$$\begin{aligned}
F(\alpha)&=\tfrac12(z-\alpha g)^TH(z-\alpha g)\\
&=\tfrac12z^THz-\alpha g^THz+\tfrac12\alpha^2g^THg.
\end{aligned}$$
<p>De twee kruistermen zijn gelijk omdat \(H\) symmetrisch is. Differentieer nu naar \(\alpha\). Omdat \(Hz=g\), wordt \(g^THz=g^Tg\):</p>
$$F'(\alpha)=-g^THz+\alpha g^THg=-g^Tg+\alpha g^THg.$$
<p>Bij het minimum geldt \(F'(\alpha)=0\). Omdat \(H\) positief definiet is, is \(g^THg>0\) (zolang \(g\ne0\)); we mogen dus door die factor delen:</p>
$$\begin{aligned}
0=F'(\alpha)&=-g^Tg+\alpha g^THg\\
\alpha g^THg&=g^Tg\\
\alpha&=\frac{g^Tg}{g^THg}.
\end{aligned}$$
<p>In het startpunt is \(g^Tg=20^2+20^2=800\) en \(g^THg=2\cdot20^2+20\cdot20^2=8800\). Dus \(\alpha=\tfrac1{11}\), en het eerste nieuwe punt is</p>
$$(10,1)-\tfrac1{11}(20,20)=\left(\tfrac{90}{11},-\tfrac9{11}\right).$$
<p>Daar geldt nog steeds \(|x|=10|y|\). Dan zijn de twee componenten van \(g=(2x,20y)\) even groot, waardoor de formule opnieuw \(\alpha=\tfrac1{11}\) geeft. De update vermenigvuldigt \(x\) met \(\tfrac9{11}\) en \(y\) met \(-\tfrac9{11}\); de verhouding blijft dus behouden. Na \(k\) stappen is</p>
$$\big(x^{(k)},y^{(k)}\big)=\left(10\left(\tfrac9{11}\right)^k,\;(-1)^k\left(\tfrac9{11}\right)^k\right).$$
<p>Het teken van \(y\) wisselt elke stap, dus het pad zigzagt. De afstand tot \((0,0)\) krimpt per stap met factor \(\tfrac9{11}\), en \(f\) met factor \(\tfrac{81}{121}\). Exact lijnzoeken vindt het beste punt op de huidige lijn, maar niet noodzakelijk de snelste route naar het minimum. De speler toont dit pad.</p></div>`,
    );
    {
      const demo = root.querySelector("[data-armijo-demo]"),
        chart = demo.querySelector("[data-armijo-chart]"),
        status = demo.querySelector("[data-armijo-status]"),
        controls = demo.querySelector("[data-armijo-controls]"),
        trials = [1, 0.5],
        labels = ["1", "1/2"],
        value = (a) => (3 - 6 * a) ** 2,
        bound = (a) => 9 - 12 * a;
      const show = (i) => {
        const a = trials[i],
          fValue = value(a),
          armijoBound = bound(a),
          accepted = fValue <= armijoBound;
        const series = [
          {
            pts: linspace(0, 1.05, 106).map((x) => [x, value(x)]),
            color: "var(--accent)",
            width: 2.2,
            label: "F(α) = (3 − 6α)²",
          },
          {
            pts: [
              [0, 9],
              [1.05, bound(1.05)],
            ],
            color: "var(--muted)",
            width: 1.6,
            label: "Armijo-grens",
          },
          {
            pts: [
              [2 / 3, -4],
              [2 / 3, 1],
            ],
            color: "var(--ok)",
            dash: "3 3",
            width: 1.5,
            label: "grens α = 2/3",
          },
        ];
        const rows = [];
        for (let j = 0; j <= i; j++) {
          const previousAlpha = trials[j],
            previousValue = value(previousAlpha),
            previousBound = bound(previousAlpha),
            previousAccepted = previousValue <= previousBound;
          series.push({
            pts: [
              [previousAlpha, previousBound],
              [previousAlpha, previousValue],
            ],
            color: previousAccepted ? "var(--ok)" : "var(--hot)",
            width: 2.5,
            marker: true,
            r: 5,
          });
          rows.push(
            `<tr${j === i ? ' class="new"' : ""}><td>${j + 1}</td><td>${labels[j]}</td><td>${previousValue}</td><td>${previousBound}</td><td>${previousAccepted ? '<span class="ok">aanvaard</span>' : '<span style="color:var(--hot)">verworpen</span>'}</td></tr>`,
          );
        }
        chart.innerHTML = ui.plot({
          x: [0, 1.05],
          y: [-4, 10],
          xticks: [0, 0.5, 1],
          yticks: [-3, 0, 3, 6, 9],
          xlabel: "stapgrootte α",
          ylabel: "F(α)",
          aria: "Grafiek van F en de Armijo-grens met de geteste stapgroottes",
          height: 270,
          series,
        });
        status.innerHTML = `<p style="font-size:14px;margin:0 0 8px"><b>Vergelijk:</b> het exacte lijnminimum ligt bij \\(\\alpha=1/2\\). Armijo eist niet dat je dat punt bereikt; ze eist alleen voldoende daling.</p><table class="data" aria-label="Uitkomsten van de backtrackingpogingen"><thead><tr><th scope="col">poging</th><th scope="col">α</th><th scope="col">F(α)</th><th scope="col">grens</th><th scope="col">uitkomst</th></tr></thead><tbody>${rows.join("")}</tbody></table><p style="margin:8px 0 0;font-size:14px"><b style="color:var(--${accepted ? "ok" : "hot"})">${accepted ? "Aanvaard" : "Verworpen"}:</b> ${accepted ? `${fValue} ≤ ${armijoBound}; deze stap voldoet en backtracking stopt.` : `${fValue} > ${armijoBound}; de stap voldoet niet. Halveer α met q = 1/2.`}</p>`;
      };
      ui.stepper(controls, trials.length, show, {
        label: "poging",
        fmt: (i) => i + 1,
        speed: 1300,
      });
    }
    /* speler: exacte steilste afdaling op x² + 10y² vanuit (10, 1) */
    {
      const K = 10,
        pts = sdExact([2, 20], [10, 1], K),
        fv = (z) => z[0] * z[0] + 10 * z[1] * z[1],
        fcurve = pts.map((z, i) => [i, fv(z)]);
      const box = add(root, '<figure class="fig-plot"></figure>');
      const out = add(box, "<div></div>");
      const host = add(box, "<div></div>");
      add(
        box,
        tex`<figcaption>Steilste afdaling met exacte lijnzoek op \(x^2+10y^2\). Links het pad: de rode pijl is de volgende stap, het groene hoekje de rechte hoek met de vorige. Rechts daalt \(f\) elke stap met de factor \(\tfrac{81}{121}\).</figcaption>`,
      );
      const show = (k) => {
        const z = pts[k],
          g = [2 * z[0], 20 * z[1]],
          gg = g[0] * g[0] + g[1] * g[1],
          ghg = 2 * g[0] * g[0] + 20 * g[1] * g[1],
          alpha = gg / ghg,
          aTxt =
            Math.abs(alpha - 1 / 11) < 1e-8 ? "\\tfrac{1}{11}" : nl(alpha, 3);
        const paths = [
          { pts: pts.slice(0, k + 1), color: "var(--accent)", width: 2 },
        ];
        const arrows = [];
        if (k < K)
          arrows.push({ from: z, to: pts[k + 1], color: "var(--hot)" });
        if (k > 0 && k < K) {
          const a = pts[k - 1],
            b = z,
            c = pts[k + 1],
            ux = b[0] - a[0],
            uy = b[1] - a[1],
            vx = c[0] - b[0],
            vy = c[1] - b[1],
            lu = Math.hypot(ux, uy),
            lv = Math.hypot(vx, vy),
            s = 0.28 * Math.min(lu, lv),
            u = [ux / lu, uy / lu],
            v = [vx / lv, vy / lv];
          paths.push({
            pts: [
              [b[0] - s * u[0], b[1] - s * u[1]],
              [b[0] - s * u[0] + s * v[0], b[1] - s * u[1] + s * v[1]],
              [b[0] + s * v[0], b[1] + s * v[1]],
            ],
            color: "var(--ok)",
            width: 2.2,
            marker: false,
          });
        }
        const factor = k > 0 ? fv(z) / fv(pts[k - 1]) : null;
        const extra =
          k === 0
            ? `De eerste stap heeft \\(\\alpha=${aTxt}\\). De rode pijl loopt langs \\(-\\nabla f\\).`
            : k < K
              ? `De vorige stap vermenigvuldigde \\(f\\) met ${nl(factor, 3)}. Het groene hoekje is de rechte hoek tussen die stap en de volgende. Opnieuw is \\(\\alpha=${aTxt}\\).`
              : `Na ${K} stappen is \\(f\\) nog ${nl((100 * fv(z)) / fv(pts[0]), 1)}\\% van de startwaarde ${nl(fv(pts[0]), 0)}. Het minimum in \\((0,0)\\) is nog niet bereikt.`;
        const gNorm2 = gg;
        const hProduct = ghg;
        const currentValue = fv(z);
        const nextPoint = k < K ? pts[k + 1] : null;
        const nextValue = nextPoint ? fv(nextPoint) : null;
        const calcPanel = `<div class="data-panel" style="margin:10px 0;padding:12px;border:1px solid var(--line);border-radius:10px">
          <b>Berekening in iteratie ${k}</b>
          <div style="font-size:14px;margin-top:6px">Huidig punt: <b>(${nl(z[0], 3)}, ${nl(z[1], 3)})</b></div>
          <div style="font-size:14px">Gradiënt: <b>(${nl(g[0], 3)}, ${nl(g[1], 3)})</b></div>
          <div style="font-size:14px">Zoekrichting (−g): <b>(${nl(-g[0], 3)}, ${nl(-g[1], 3)})</b></div>
          <div style="font-size:14px">Stapgrootte: <b>α = ${aTxt}</b></div>
          <div style="font-size:14px">Exacte lijnzoek: <b>α = (gᵀg)/(gᵀHg) = ${nl(gNorm2, 3)}/${nl(hProduct, 3)} = ${aTxt}</b></div>
          <div style="font-size:14px">Functiewaarde: <b>${nl(currentValue, 4)}</b>${nextValue !== null ? ` → <b>${nl(nextValue, 4)}</b>` : ""}</div>
        </div>`;
        out.innerHTML =
          calcPanel +
          `<div class="split"><div>${contourSVG({
            f: (x, y) => x * x + 10 * y * y,
            x: [-1, 11],
            yc: 0,
            levels: [1, 5, 12, 25, 45, 73.6, 110],
            paths,
            arrows,
            points: [
              { at: z, color: "var(--warm)" },
              { at: [0, 0], color: "var(--ok)", r: 3 },
            ],
            xl: "x",
            yl: "y",
            aria: "pad van steilste afdaling",
          })}</div><div>${ui.plot({
            x: [0, K],
            y: [0, 125],
            xticks: [0, 2, 4, 6, 8, 10],
            xlabel: "aantal stappen k",
            ylabel: "f",
            height: 230,
            aria: "functiewaarde per stap",
            series: [
              {
                pts: fcurve,
                color: "var(--muted)",
                width: 1.8,
                label: "f na k stappen",
              },
              {
                pts: [[k, fv(z)]],
                color: "var(--warm)",
                marker: true,
                r: 6,
                noLine: true,
                label: "huidige stap",
              },
            ],
          })}</div></div>` +
          tex`<p style="margin:6px 0 0;font-size:14px">Na ${k} ${k === 1 ? "stap" : "stappen"} is het punt \((${nl(z[0], 3)},\ ${nl(z[1], 3)})\) en is \(f=${nl(fv(z), 2)}\). ${extra}</p>`;
        ui.typeset(out);
      };
      ui.stepper(host, K + 1, show, { label: "stap", speed: 1000 });
    }
    add(
      root,
      tex`<div class="prose"><p><b>Waarom staan opeenvolgende stappen loodrecht?</b> Na een exacte lijnzoek is de richtingsafgeleide in het nieuwe punt, langs de vorige zoekrichting, nul. De nieuwe gradiënt staat dus loodrecht op de vorige zoekrichting. Omdat de volgende zoekrichting de negatieve nieuwe gradiënt is, staan twee opeenvolgende zoekrichtingen loodrecht op elkaar.</p>
<p>De hoogtelijnen van \(x^2+10y^2\) zijn lange, smalle ellipsen. Het dal loopt langs de \(x\)-as. Loodrechte stappen steken dat dal telkens over, in plaats van erlangs te lopen. Dat zigzaggen is wat de cursus bedoelt als ze zegt dat een exacte lijnzoek niet altijd snel convergeert. In de volgende les los je het op door de zoekrichting een beetje aan te passen.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Stappenplan om te onthouden</h2>
<ol>
<li>Bereken de gradiënt in het huidige punt: \\(g=\\nabla f(x)\\).</li>
<li>Kies een daalrichting. Bij steilste afdaling: \\(p=-g\\).</li>
<li>Bepaal de stapgrootte: exact lijnzoeken of backtracking met Armijo.</li>
<li>Werk het punt bij: \\(x_{\\mathrm{nieuw}}=x+\\alpha p\\).</li>
<li>Herhaal tot de gradiënt klein genoeg is of een ander stopcriterium geldt.</li>
</ol>
<p><b>Verschil:</b> exact lijnzoeken zoekt het laagste punt op de gekozen rechte. Backtracking zoekt de eerste geteste stap die voldoende daling garandeert.</p></div>`,
    );

    ui.quiz(root, {
      q: "Backtracking met \\(q=\\tfrac12\\) start met \\(\\alpha=1\\). Wanneer stopt het halveren?",
      opts: [
        "Zodra \\(f(x+\\alpha p)\\lt f(x)\\).",
        "Zodra de Armijo-voorwaarde (11.2) geldt.",
        "Zodra \\(\\alpha\\) het minimum langs de lijn bereikt.",
      ],
      correct: 1,
      why: "Backtracking stopt bij de eerste \\(\\alpha\\) waarvoor \\(f(x+\\alpha p)\\le f(x)+\\nabla f(x)^T\\alpha\\gamma p\\). Een gewone daling volstaat niet, en het minimum langs de lijn zoek je alleen bij een exacte lijnzoek.",
    });
  },
});
