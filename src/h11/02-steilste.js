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
<p>Je staat in een punt en wil lager uitkomen. Eerst kies je een richting die bergaf gaat. Daarna beslis je hoe ver je in die richting loopt. Een te kleine stap brengt je amper verder. Een te grote stap kan je voorbij het dal brengen, zodat je weer hoger uitkomt. Herhaal je die twee keuzes, dan krijg je een rij punten met steeds lagere functiewaarden.</p>
<p>De meest voor de hand liggende richting is die waarin het het steilst bergaf gaat, \(-\nabla f\). Zo krijg je de methode van de <b>steilste afdaling</b>. Voor de stapgrootte zijn er twee aanpakken. Ofwel zoek je de beste stap langs de lijn. Ofwel probeer je een grote stap en maak je hem kleiner tot hij goed genoeg is.</p>

<h2>Afdalingsmethodes</h2>
<p>Een iteratieve methode verbetert een iteratiepunt \(x^{(k-1)}\) doorgaans met twee bewerkingen.</p>
<ol><li>Bereken een <b>zoekrichting</b> \(p^{(k)}\) waarvoor \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\).</li>
<li>Zoek een <b>stapgrootte</b> \(\alpha^{(k)}\gt0\) zodat \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\) een voldoende lagere functiewaarde geeft dan \(x^{(k-1)}\).</li></ol>
<p>De eerste voorwaarde zegt dat de helling (11.1) in de richting \(p^{(k)}\) negatief is. Zo'n richting heet een <b>daalrichting</b>. Omdat elke stap daalt, krijg je een monotoon dalende rij functiewaarden. Zo'n methode heet een <b>afdalingsmethode</b>. Kies je \(p^{(k)}=-\nabla f(x^{(k-1)})\), de richting met de kleinste richtingsafgeleide uit Eigenschap 11.1, dan heb je de methode van de <b>steilste afdaling</b>.</p>
<p>Een daalrichting garandeert nog niet dat \(f(x^{(k-1)}+p^{(k)})\lt f(x^{(k-1)})\). De richting is gebaseerd op lokale informatie in \(x^{(k-1)}\) en op een lineaire benadering. Wel is \(f(x^{(k-1)}+\alpha p^{(k)})\lt f(x^{(k-1)})\) voor voldoende kleine \(\alpha\gt0\). Een methode om een geschikte \(\alpha\) te vinden heet een <b>lijnzoekmethode</b>. We bespreken er twee.</p>

<h2>Exact lijnzoeken</h2>
<p>Bij een <b>exacte lijnzoekmethode</b> neem je de beste \(\alpha\) langs de lijn als stapgrootte.</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p>Dat geeft niet altijd een snelle convergentie. Bovendien moet je in elke stap een optimalisatieprobleem in één veranderlijke oplossen. Voor de meeste doelfuncties gaat dat zelf iteratief, met veel functie-evaluaties.</p>

<h2>Backtracking en de Armijo-voorwaarde</h2>
<p>In de praktijk past men meestal <b>backtracking</b> toe. Je begint met de stapgrootte \(\alpha=1\). Is die niet goed, dan maak je ze kleiner met een vaste factor, \(\alpha\leftarrow q\alpha\) met \(q\lt1\). Dat herhaal je tot \(f(x^{(k-1)}+\alpha p^{(k)})\) voldoende gedaald is. Een veelgebruikte eis is de <b>Armijo-voorwaarde</b></p>
$$f\big(x^{(k-1)}+\alpha p^{(k)}\big)\le f\big(x^{(k-1)}\big)+\nabla f(x^{(k-1)})^T\alpha\gamma p^{(k)}, \tag{11.2}$$
<p>met \(\gamma\in(0,1)\) een parameter van het algoritme. Zodra (11.2) geldt, neem je \(\alpha^{(k)}=\alpha\).</p>
<p>De Armijo-voorwaarde is makkelijk te tekenen. Kijk weer naar \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\). De raaklijn aan \(F\) in \(\alpha=0\) is \(f(x^{(k-1)})+\nabla f(x^{(k-1)})^T\alpha p^{(k)}\). Het rechterlid van (11.2) is dezelfde rechte, maar met de helling vermenigvuldigd met \(\gamma\). Die rechte daalt dus minder steil. Armijo eist dat \(F(\alpha)\) onder die rechte ligt. In woorden moet de echte daling minstens een fractie \(\gamma\) zijn van de daling die de raaklijn belooft.</p>
<p>Neem als voorbeeld \(f(t)=t^2\) met start \(t=3\). De zoekrichting is \(p=-f'(3)=-6\), dus \(F(\alpha)=(3-6\alpha)^2\) en \(F'(0)=-36\). Met \(\gamma=\tfrac13\) is de Armijo-rechte \(9-12\alpha\). Ze snijdt \(F\) waar \((3-6\alpha)^2=9-12\alpha\), dus \(36\alpha^2=24\alpha\) en \(\alpha^*=\tfrac23\).</p>
<figure class="fig-plot">${ui.plot({
        x: [0, 1.05],
        y: [-1, 10],
        xlabel: "α",
        ylabel: "F(α)",
        height: 230,
        series: [
          {
            pts: linspace(0, 1.05, 106).map((a) => [a, (3 - 6 * a) ** 2]),
            color: "var(--accent)",
            width: 2.2,
            label: "F(α) = (3 − 6α)²",
          },
          {
            pts: [
              [0, 9],
              [0.3, 9 - 36 * 0.3],
            ],
            color: "var(--muted)",
            dash: "3 3",
            label: "raaklijn in α = 0",
          },
          {
            pts: [
              [0, 9],
              [1.05, 9 - 12 * 1.05],
            ],
            color: "var(--hot)",
            width: 1.6,
            label: "Armijo-rechte met γ = 1/3",
          },
          {
            pts: [
              [0, 0],
              [2 / 3, 0],
            ],
            color: "var(--ok)",
            width: 5,
            label: "aanvaarde α",
          },
          {
            pts: [[1, 9]],
            color: "var(--warm)",
            marker: true,
            r: 5,
            noLine: true,
            label: "α = 1 verworpen",
          },
          {
            pts: [[0.5, 0]],
            color: "var(--ok)",
            marker: true,
            r: 5,
            noLine: true,
          },
        ],
      })}<figcaption>Zoals Figuur 11.1. Voor \(\alpha\in(0,\tfrac23)\) ligt \(F\) onder de Armijo-rechte. Backtracking met \(q=\tfrac12\) verwerpt \(\alpha=1\) en aanvaardt \(\alpha=\tfrac12\).</figcaption></figure>
<p>Backtracking probeert eerst \(\alpha=1\). Dan kom je in \(t=-3\) terecht, met \(F(1)=9\). Dat ligt boven de rechte, want \(9\gt9-12=-3\). Met \(q=\tfrac12\) probeer je daarna \(\alpha=\tfrac12\). Dan kom je in \(t=0\) met \(F=0\le9-6=3\). Die stap wordt aanvaard, en hij komt hier toevallig precies in het minimum terecht.</p>
<p>De waarde van \(\gamma\) bepaalt hoe streng de eis is. Met \(\gamma=\tfrac1{10}\) is de rechte \(9-3.6\alpha\). Bij \(\alpha=\tfrac12\) mag \(F\) dan tot \(7.2\) gaan. Met \(\gamma=\tfrac12\) is de rechte \(9-18\alpha\), en bij \(\alpha=\tfrac12\) mag \(F\) maar \(0\) zijn. Ook dan wordt \(\alpha=\tfrac12\) nog net aanvaard. Bij een andere \(f\) kan een grotere \(\gamma\) wel extra halveringen vragen.</p>
<p>De Armijo-voorwaarde garandeert dat \(f(x^{(k)})\lt f(x^{(k-1)})\). Omdat backtracking stopt zodra aan de voorwaarde voldaan is, vermijd je ook veel te kleine stappen. Die zouden het risico inhouden dat de methode stilvalt voor ze het minimum bereikt.</p>

<h2>Steilste afdaling met exacte lijnzoek</h2>
<p>Neem opnieuw \(f(x,y)=x^2+10y^2\) en start in \((10,1)\). Schrijf \(z=(x,y)\). Dan is \(f=\tfrac12z^THz\) met \(H=\operatorname{diag}(2,20)\), en is de gradiënt \(g=Hz\). Langs \(z-\alpha g\) minimaliseer je \(\tfrac12(z-\alpha g)^TH(z-\alpha g)\). Stel de afgeleide naar \(\alpha\) gelijk aan nul. Dan vind je de exacte stap</p>
$$\alpha=\frac{g^Tg}{g^THg}.$$
<p>In \((10,1)\) is \(g=(20,20)\), dus \(g^Tg=800\) en \(g^THg=2\cdot400+20\cdot400=8800\). De stap is \(\alpha=\tfrac1{11}\), en het nieuwe punt is</p>
$$(10,1)-\tfrac1{11}(20,20)=\left(\tfrac{90}{11},-\tfrac9{11}\right).$$
<p>Daar is \(g=(\tfrac{180}{11},-\tfrac{180}{11})\). Die vector heeft dezelfde vorm als de vorige, op het teken van de tweede component na. Je vindt opnieuw \(\alpha=\tfrac1{11}\), en het volgende punt is \((\tfrac{810}{121},\tfrac{81}{121})\). Zo gaat het verder. Na \(k\) stappen is</p>
$$\big(x^{(k)},y^{(k)}\big)=\left(10\cdot\left(\tfrac9{11}\right)^k,\ (-1)^k\left(\tfrac9{11}\right)^k\right).$$
<p>Elke stap brengt het punt dus maar een factor \(\tfrac9{11}\approx0.82\) dichter bij het minimum. De functiewaarde zakt per stap met de factor \((\tfrac9{11})^2\approx0.67\). De speler toont waarom het zo traag gaat.</p></div>`,
    );
    /* speler: exacte steilste afdaling op x² + 10y² vanuit (10, 1) */
    {
      const K = 10,
        pts = sdExact([2, 20], [10, 1], K),
        fv = (z) => z[0] * z[0] + 10 * z[1] * z[1];
      const box = add(root, '<figure class="fig-plot"></figure>');
      const out = add(box, "<div></div>");
      const host = add(box, "<div></div>");
      add(
        box,
        tex`<figcaption>Steilste afdaling met exacte lijnzoek op \(x^2+10y^2\). Elke nieuwe richting staat loodrecht op de vorige.</figcaption>`,
      );
      const show = (k) => {
        const z = pts[k];
        const arrows = [];
        if (k < K)
          arrows.push({ from: z, to: pts[k + 1], color: "var(--hot)" });
        out.innerHTML =
          contourSVG({
            f: (x, y) => x * x + 10 * y * y,
            x: [-1, 11],
            yc: 0,
            levels: [1, 5, 12, 25, 45, 73.6, 110],
            paths: [
              { pts: pts.slice(0, k + 1), color: "var(--accent)", width: 2 },
            ],
            arrows,
            points: [
              { at: z, color: "var(--warm)" },
              { at: [0, 0], color: "var(--ok)", r: 3 },
            ],
            xl: "x",
            yl: "y",
            aria: "pad van steilste afdaling",
          }) +
          `<p style="margin:6px 0 0;font-size:14px">Na ${k} ${k === 1 ? "stap" : "stappen"} is het punt (${nl(z[0], 3)}, ${nl(z[1], 3)}) en is f = ${nl(fv(z), 3)}.${k < K ? " De rode pijl is de volgende stap." : ""}</p>`;
      };
      ui.stepper(host, K + 1, show, { label: "stap", speed: 1000 });
    }
    add(
      root,
      tex`<div class="prose"><p>Na een exacte lijnzoek is de richtingsafgeleide langs de vorige zoekrichting nul. Anders kon je langs die lijn nog verder dalen. De nieuwe gradiënt staat dus loodrecht op de vorige zoekrichting. Bij steilste afdaling is de nieuwe zoekrichting die gradiënt. Twee opeenvolgende stappen staan dus loodrecht op elkaar. In een smal dal geeft dat een zigzag. Elke stap kruist het dal in plaats van erlangs te lopen.</p>
<p>Dat is wat de cursus bedoelt met de opmerking dat een exacte lijnzoek niet altijd een snelle convergentie geeft. In de volgende les los je dat op met een kleine aanpassing van de zoekrichting.</p></div>`,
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
