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
<p>Een optimalisatie-algoritme maakt een rij punten \(x^{(0)},x^{(1)},x^{(2)},\ldots\). De functiewaarden \(f(x^{(k)})\) moeten steeds kleiner worden, zodat de punten naar een minimum bewegen.</p>
<p>Elke stap bestaat uit twee aparte beslissingen. Eerst de <b>richting</b>. Welke kant ga je op? Dan de <b>stapgrootte</b>. Hoe ver ga je in die richting? De richting legt de rechte vast waarlangs je beweegt. De stapgrootte legt vast waar op die rechte je stopt. Een goede richting met een slechte stapgrootte geeft nog altijd een slechte stap.</p>
<p>De methode van de <b>steilste afdaling</b> kiest als richting \(-\nabla f\). Uit les 1 weet je dat de functie in die richting het snelst daalt. Een <b>lijnzoekmethode</b> kiest daarna de stapgrootte.</p>

<h2>Afdalingsmethodes</h2>
<p>Een iteratieve methode verbetert een iteratiepunt \(x^{(k-1)}\) doorgaans met twee bewerkingen.</p>
<ol><li>Bereken een <b>zoekrichting</b> \(p^{(k)}\) waarvoor \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\).</li>
<li>Zoek een <b>stapgrootte</b> \(\alpha^{(k)}\gt0\) zodat \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\) een voldoende lagere functiewaarde geeft dan \(x^{(k-1)}\).</li></ol>
<p>De voorwaarde in stap 1 zegt dat de helling (11.1) in de richting \(p^{(k)}\) negatief is. Zo'n richting heet een <b>daalrichting</b>. Omdat elke stap de functiewaarde verlaagt, krijg je een monotoon dalende rij functiewaarden. Een methode van deze vorm heet een <b>afdalingsmethode</b>.</p>
<p>Het algoritme van de steilste afdaling kiest</p>
$$p^{(k)}=-\nabla f(x^{(k-1)}),\qquad\text{dus}\qquad x^{(k)}=x^{(k-1)}-\alpha^{(k)}\nabla f(x^{(k-1)}).$$
<p>In die richting is de richtingsafgeleide het kleinst, zie Eigenschap 11.1. Het is ook zeker een daalrichting, want \(p^{(k)T}\nabla f=-\|\nabla f\|_2^2\lt0\) zolang de gradiënt niet nul is.</p>
<p>Een daalrichting garandeert nog niet dat \(f(x^{(k-1)}+p^{(k)})\lt f(x^{(k-1)})\). De richting steunt op lokale informatie in \(x^{(k-1)}\), namelijk op een lineaire benadering van \(f\). Ver weg kan \(f\) heel anders zijn. Wel is</p>
$$f\big(x^{(k-1)}+\alpha p^{(k)}\big)\lt f\big(x^{(k-1)}\big)\quad\text{voor voldoende kleine }\alpha\gt0.$$
<p>Waarom? Noem \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\). Volgens (11.1) is \(F'(0)=\nabla f(x^{(k-1)})^Tp^{(k)}\lt0\). Een functie met negatieve afgeleide in \(0\) daalt net rechts van \(0\). Een methode om een geschikte \(\alpha\) te vinden heet een <b>lijnzoekmethode</b>. De cursus vermeldt twee klassen.</p>

<h2>Exact lijnzoeken</h2>
<p>Bij een <b>exacte lijnzoekmethode</b> neem je de beste \(\alpha\) langs de rechte als stapgrootte.</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p>Dat lijkt de beste keuze, maar het geeft niet altijd een snelle convergentie. Verderop in deze les zie je waarom. Bovendien moet je in elke stap een optimalisatieprobleem in één veranderlijke oplossen. Voor de meeste doelfuncties gaat dat zelf iteratief, met veel functie-evaluaties.</p>

<h2>Backtracking en de Armijo-voorwaarde</h2>
<p>In de praktijk gebruikt men meestal <b>backtracking</b>. Je vertrekt van de stapgrootte \(\alpha=1\). Is die niet goed genoeg, dan maak je ze kleiner met een vaste factor, \(\alpha\leftarrow q\alpha\) met \(q\lt1\). Dat herhaal je tot \(f(x^{(k-1)}+\alpha p^{(k)})\) voldoende gedaald is. Een veelgebruikte eis is de <b>Armijo-voorwaarde</b>.</p>
$$f\big(x^{(k-1)}+\alpha p^{(k)}\big)\le f\big(x^{(k-1)}\big)+\nabla f(x^{(k-1)})^T\alpha\gamma p^{(k)} \tag{11.2}$$
<p>Hier is \(\gamma\in(0,1)\) een parameter van het algoritme. Zodra (11.2) geldt, stel je \(\alpha^{(k)}=\alpha\).</p>
<p>Zo lees je (11.2). De raaklijn aan \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\) in \(\alpha=0\) is</p>
$$f\big(x^{(k-1)}\big)+\nabla f(x^{(k-1)})^T\alpha p^{(k)}.$$
<p>Ze vertrekt in \(F(0)\) met helling \(F'(0)\lt0\). Het rechterlid van (11.2) is dezelfde rechte, maar met een helling die \(\gamma\) keer zo steil is. Die rechte daalt dus trager dan de raaklijn. Vlak bij \(\alpha=0\) ligt \(F\) onder die rechte, want daar volgt \(F\) de steilere raaklijn. Verder weg buigt \(F\) meestal omhoog en snijdt ze de rechte in een punt \(\alpha^*\). Voor \(\alpha\in(0,\alpha^*)\) is aan de Armijo-voorwaarde voldaan. Dat is Figuur 11.1 van de cursus, met \(\gamma=\tfrac13\).</p>
<p>De Armijo-voorwaarde heeft twee voordelen. Ze garandeert monotoniciteit, \(f(x^{(k)})\lt f(x^{(k-1)})\), want het rechterlid van (11.2) ligt onder \(f(x^{(k-1)})\). En omdat backtracking stopt zodra de voorwaarde geldt, vermijd je veel te kleine stappen. Die zijn gevaarlijk, want dan kan de methode stilvallen voor ze een minimum bereikt. Voor meer details verwijst de cursus naar het boek van Nocedal en Wright [NW06].</p>

<h2>Demo, Armijo op een parabool</h2>
<p><b>De vraag.</b> Neem \(f(t)=t^2\) met start \(t=3\). Steilste afdaling kiest \(p=-f'(3)=-6\), dus \(F(\alpha)=(3-6\alpha)^2\). Backtracking probeert \(\alpha=1,\tfrac12,\tfrac14,\dots\) Zoek de grootste \(\gamma\) waarbij backtracking de stap \(\alpha=\tfrac12\) nog aanvaardt.</p>
<p><b>Wat je ziet.</b> De blauwe curve is \(F(\alpha)\). De grijze stippellijn is de raaklijn \(9-36\alpha\). De oranje rechte is het rechterlid van (11.2), \(9-36\gamma\alpha\). Waar de blauwe curve onder de oranje rechte ligt, is aan (11.2) voldaan. Dat stuk is groen gemarkeerd op de as. De verticale streepjes zijn de pogingen van backtracking, rood als ze verworpen worden en groen als ze aanvaard worden. De tabel geeft de getallen.</p>
<p><b>Probeer dit.</b> Maak \(\gamma\) groter en kijk hoe de oranje rechte steiler wordt en het groene stuk krimpt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const GS = [0.1, 0.2, 1 / 3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9],
        GT = ["0.1", "0.2", "1/3", "0.4", "0.5", "0.6", "0.7", "0.75", "0.8", "0.9"];
      const box = add(root, '<figure class="fig-plot"></figure>');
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
      tex`<div class="prose"><p><b>Wat je leert.</b> Hier kan je de grens exact uitrekenen. Werk \(F(\alpha)=9-36\alpha+36\alpha^2\) uit en vul in in (11.2).</p>
$$9-36\alpha+36\alpha^2\le9-36\gamma\alpha\iff36\alpha^2\le36(1-\gamma)\alpha\iff\alpha\le1-\gamma.$$
<p>Dus \(\alpha^*=1-\gamma\). Met \(\gamma=\tfrac13\), zoals in Figuur 11.1, is \(\alpha^*=\tfrac23\). De stap \(\alpha=1\) wordt nooit aanvaard, want ze springt naar \(t=-3\) en daar is \(f\) even groot als in \(t=3\). De stap \(\alpha=\tfrac12\) wordt aanvaard zolang \(\gamma\le\tfrac12\). Een grotere \(\gamma\) maakt de eis strenger en de aanvaarde stap kleiner. Let ook op het volgende. Armijo vraagt niet dat je het exacte minimum langs de rechte haalt. Ze vraagt enkel voldoende daling. Dat \(\alpha=\tfrac12\) hier precies in het minimum \(t=0\) landt, is toeval.</p>

<h2>Steilste afdaling met exacte lijnzoek</h2>
<p>Nu combineren we de twee beslissingen in een voorbeeld met twee veranderlijken. Neem opnieuw \(f(x,y)=x^2+10y^2\) en start in \(z=(10,1)\). De gradiënt is \(g=\nabla f(z)=(2x,20y)=(20,20)\). Steilste afdaling gebruikt de richting \(-g\).</p>
<p>Schrijf \(f\) als kwadratische vorm met \(z=(x,y)^T\) en \(H=\operatorname{diag}(2,20)\), de Hessiaan.</p>
$$f(z)=x^2+10y^2=\tfrac12z^THz,\qquad H=\begin{bmatrix}2&0\\0&20\end{bmatrix}.$$
<p>Omdat \(H\) symmetrisch is, geldt \(\nabla(\tfrac12z^THz)=Hz\), dus \(g=Hz\). Langs de zoekrechte bekijk je \(F(\alpha)=f(z-\alpha g)\). Werk het product uit.</p>
$$\begin{aligned}F(\alpha)&=\tfrac12(z-\alpha g)^TH(z-\alpha g)\\&=\tfrac12z^THz-\alpha g^THz+\tfrac12\alpha^2g^THg.\end{aligned}$$
<p>De twee kruistermen \(-\tfrac12\alpha g^THz\) en \(-\tfrac12\alpha z^THg\) zijn gelijk omdat \(H\) symmetrisch is. Samen geven ze \(-\alpha g^THz\). Leid nu af naar \(\alpha\) en gebruik \(Hz=g\), zodat \(g^THz=g^Tg\).</p>
$$F'(\alpha)=-g^Tg+\alpha\,g^THg.$$
<p>In het minimum langs de rechte is \(F'(\alpha)=0\). Omdat \(H\) positief definiet is, is \(g^THg\gt0\) zolang \(g\ne0\). Je mag er dus door delen.</p>
$$\alpha=\frac{g^Tg}{g^THg}.$$
<p>In het startpunt is \(g^Tg=20^2+20^2=800\) en \(g^THg=2\cdot20^2+20\cdot20^2=8800\). Dus \(\alpha=\tfrac1{11}\), en</p>
$$z^{(1)}=(10,1)-\tfrac1{11}(20,20)=\left(\tfrac{90}{11},-\tfrac9{11}\right).$$
<p>Daar is de gradiënt \((\tfrac{180}{11},-\tfrac{180}{11})\). Haar twee componenten zijn weer even groot. De formule geeft dus opnieuw \(\alpha=\tfrac1{11}\). Elke stap vermenigvuldigt \(x\) met \(\tfrac9{11}\) en \(y\) met \(-\tfrac9{11}\).</p>
<table class="data" aria-label="eerste iteraties van steilste afdaling" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">stap \(k\)</th><th scope="col">\(x^{(k)}\)</th><th scope="col">\(y^{(k)}\)</th><th scope="col">\(f\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">0</td><td>10</td><td>1</td><td>110</td></tr>
<tr><td style="text-align:left;font-family:inherit">1</td><td>90/11</td><td>−9/11</td><td>73.6</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>810/121</td><td>81/121</td><td>49.3</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>7290/1331</td><td>−729/1331</td><td>33.0</td></tr></tbody></table>
<p>Na \(k\) stappen is</p>
$$\big(x^{(k)},y^{(k)}\big)=\left(10\left(\tfrac9{11}\right)^k,\;(-1)^k\left(\tfrac9{11}\right)^k\right).$$
<p>Het teken van \(y\) wisselt elke stap, dus het pad zigzagt. De afstand tot het minimum krimpt per stap met de factor \(\tfrac9{11}\approx0.82\), en \(f\) met \(\tfrac{81}{121}\approx0.67\). Dat is traag. Exact lijnzoeken vindt telkens het beste punt op de huidige rechte, maar niet de snelste weg naar het minimum.</p>
<p><b>Waarom staan opeenvolgende stappen loodrecht?</b> Bij een exacte lijnzoek is \(F'(\alpha^{(k)})=0\) in het nieuwe punt. Volgens (11.1) is \(F'(\alpha^{(k)})=\nabla f(x^{(k)})^Tp^{(k)}\). De nieuwe gradiënt staat dus loodrecht op de vorige zoekrichting. De volgende zoekrichting is \(-\nabla f(x^{(k)})\). Twee opeenvolgende zoekrichtingen staan dus loodrecht op elkaar. In een smal dal steek je zo telkens het dal over in plaats van erlangs te lopen.</p>

<h2>Demo, wanneer zigzagt steilste afdaling?</h2>
<p><b>De vraag.</b> Start steilste afdaling met exacte lijnzoek in \((10,y_0)\) op \(x^2+10y^2\). Zoek een startpunt waarbij de methode in één stap in het minimum zit.</p>
<p><b>Wat je ziet.</b> Links het pad van de eerste stappen over de hoogtelijnen. De groene hoekjes tonen dat elke stap loodrecht staat op de vorige. Rechts de functiewaarde na elke stap, gedeeld door de startwaarde, op een logaritmische schaal. De stippellijn staat bij \(10^{-6}\). De zin eronder telt hoeveel stappen je nodig hebt om \(f\) een miljoen keer kleiner te maken.</p>
<p><b>Probeer dit.</b> Begin bij \(y_0=1\), het voorbeeld hierboven. Verander \(y_0\) en kijk hoe het pad en het aantal stappen veranderen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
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
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Enkel vanuit \((10,0)\) is de methode in één stap klaar. Daar ligt het startpunt op een as van de ellipsen, en wijst \(-\nabla f\) recht naar het midden. Vanuit elk ander startpunt zigzagt het pad. Vanuit \((10,\pm1)\) heb je 35 stappen nodig, want \(\left(\tfrac{81}{121}\right)^{35}\approx10^{-6}\). Van alle startpunten in de demo is dat het traagste. Daar is \(|x|=10|y|\), zodat de twee componenten van de gradiënt even groot zijn. Dat zigzaggen bedoelt de cursus als ze zegt dat een exacte lijnzoek niet altijd snel convergeert. Hoe langer de ellipsen, hoe erger het wordt. In de volgende les los je het op door de zoekrichting een beetje aan te passen.</p>

<h2>Stappenplan</h2>
<ol>
<li>Bereken de gradiënt in het huidige punt, \(g=\nabla f(x^{(k-1)})\).</li>
<li>Kies een daalrichting. Bij steilste afdaling is dat \(p^{(k)}=-g\).</li>
<li>Bepaal de stapgrootte \(\alpha^{(k)}\), met een exacte lijnzoek of met backtracking en de Armijo-voorwaarde.</li>
<li>Werk het punt bij, \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\).</li>
<li>Herhaal tot de gradiënt klein genoeg is of een ander stopcriterium geldt.</li>
</ol>
<p>Het verschil tussen de twee lijnzoekmethodes in één zin. Exact lijnzoeken zoekt het laagste punt op de gekozen rechte. Backtracking aanvaardt de eerste geteste stap die voldoende daling geeft.</p></div>`,
    );
    ui.quiz(root, {
      q: "Backtracking met \\(q=\\tfrac12\\) start met \\(\\alpha=1\\). Wanneer stopt het halveren?",
      opts: ["Zodra \\(f(x+\\alpha p)\\lt f(x)\\).", "Zodra de Armijo-voorwaarde (11.2) geldt.", "Zodra \\(\\alpha\\) het minimum langs de rechte bereikt."],
      correct: 1,
      why: "Backtracking stopt bij de eerste \\(\\alpha\\) waarvoor \\(f(x+\\alpha p)\\le f(x)+\\nabla f(x)^T\\alpha\\gamma p\\). Een gewone daling volstaat niet, en het minimum langs de rechte zoek je enkel bij een exacte lijnzoek.",
    });
  },
});
