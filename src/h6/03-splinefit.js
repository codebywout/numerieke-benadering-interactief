/* =====================================================================
   Hoofdstuk 6 · stap 3: Discrete benadering met splinefuncties (§6.2)
   ===================================================================== */
lessons.push({
  id: 'h6-splinefit', title: 'Splines door meetpunten',
  lead: 'Hoe benader je meetpunten met een spline? Met vaste knooppunten krijg je een klein normaalstelsel met bandstructuur, dat je stabiel oplost met Givens-rotaties. De moeilijke keuze is waar je de knooppunten legt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Voor moeilijke data is één veelterm niet soepel genoeg. Dan neem je een spline. Je kiest de graad en de knooppunten zelf. Daarna zoek je de B-splinecoëfficiënten met kleinste kwadraten, net als bij veeltermen.</p>
<p>Elke B-spline is maar op een klein stukje verschillend van nul. Daardoor is het normaalstelsel een bandmatrix. Ook de rechthoekige matrix van het overgedetermineerde stelsel bevat bijna enkel nullen. Dat maakt het rekenen goedkoop. Het echte werk zit in een goede keuze van de knooppunten.</p>
<h2>Probleemstelling</h2>
<p>Gegeven zijn meetpunten \((x_r,f_r)\), \(r=1,2,\ldots,N\). Je zoekt een functie \(y(x)\) waarvan de grafiek goed aansluit bij die gegevens. Ligt de vorm van \(y\) niet vast door de toepassing, dan kies je meestal een veelterm of een spline. Voor moeilijke problemen heb je splines nodig. Dan moet je de volgende dingen bepalen.</p>
<ul><li>De graad van de spline.</li>
<li>Het aantal en de ligging van de knooppunten.</li>
<li>De coëfficiënten in de gekozen voorstelling, bijvoorbeeld van de B-splines of van de afgeknotte machten.</li></ul>
<p>De graad is meestal geen probleem. In de praktijk werk je bijna altijd met kubische splines. Enkel als je ook hogere afgeleiden nodig hebt, neem je een hogere graad, bijvoorbeeld 5.</p>
<h2>Het kleinste-kwadratencriterium en het normaalstelsel</h2>
<p>Neem voor de eenvoud aan dat de knooppunten \(t_j\) gegeven zijn. Je zoekt dan \(s(x)\) zodat</p>
$$\sum_{r=1}^Nw_r\bigl(f_r-s(x_r)\bigr)^2 \tag{6.21}$$
<p>minimaal is. De gebruiker geeft de gewichten \(w_r\) op. Zo kan hij aangeven dat sommige meetpunten nauwkeuriger zijn dan andere. In de B-splinevoorstelling \(s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x)\) wordt dat het normaalstelsel \(Gc=b\). Het heeft dimensie \(n+k\), met</p>
$$\begin{aligned}&g_{i,j}=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)N_{j,k+1}(x_r)\quad\text{en}\\& b_i=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)f_r.\end{aligned} \tag{6.22}$$
<p>De vector \(c=(c_{-k},c_{-k+1},\ldots,c_{n-1})^T\) bevat de gezochte coëfficiënten. Het aantal meetpunten \(N\) maakt de sommen langer, maar het stelsel niet groter. Kubische splines met \(n=5\) geven bijvoorbeeld altijd een \(8\times8\)-stelsel, of je nu 30 of 3000 meetpunten hebt.</p>
<p>De matrix \(G\) is symmetrisch en positief, maar niet altijd definiet. Men toont aan dat \(G\) regulier is, en dus SPD, als een geordende deelverzameling van de meetpunten voldoet aan de voorwaarden van Schoenberg–Whitney.</p>
$$\exists\,\{u_{-k},u_{-k+1},\ldots,u_{n-1}\}\subset\{x_1,x_2,\ldots,x_N\},\quad u_j\lt u_{j+1} \tag{6.23}$$
<p>zodat</p>
$$t_j\lt u_j\lt t_{j+k+1},\qquad j=-k,-k+1,\ldots,n-1. \tag{6.24}$$
<p>In het basisgebied van elke B-spline moet dus minstens één meetpunt liggen. Bovendien moet je aan elke B-spline een eigen punt kunnen toewijzen, in stijgende volgorde. Waarom is dat nodig? Ligt er geen meetpunt in de drager van \(N_{j,k+1}\), dan is die B-spline nul in alle \(x_r\). De coëfficiënt \(c_j\) mag dan alles zijn zonder dat (6.21) verandert. Dan is \(G\) singulier.</p>
<p>Een voorbeeld. Neem \(k=1\), de knooppunten \(t_0=0\), \(t_1=1\), \(t_2=2\) met extra knooppunten \(t_{-1}\) en \(t_3\), en de meetpunten \(0.3\), \(0.8\), \(1.5\). De B-splines \(j=-1,0,1\) hebben dragers \((t_{-1},t_1)\), \((t_0,t_2)\) en \((t_1,t_3)\). Kies \(u_{-1}=0.3\), \(u_0=0.8\) en \(u_1=1.5\). Ze stijgen en liggen elk in hun drager. De voorwaarden zijn voldaan. Zonder het punt \(1.5\) zou \(N_{1,2}\) geen enkel meetpunt zien.</p>
<p>De normaalmatrix heeft ook een bandstructuur. Twee B-splines \(N_{i,k+1}\) en \(N_{j,k+1}\) met \(|i-j|\gt k\) hebben dragers die niet overlappen. Hun product is dus overal nul, en elke term van \(g_{i,j}\) ook.</p>
$$g_{i,j}=0\quad\text{als}\quad|i-j|\gt k. \tag{6.25}$$
<p>Je lost het stelsel efficiënt op met de methode van Cholesky voor symmetrische bandmatrices.</p>
<h2>Een overgedetermineerd stelsel</h2>
<p>Je kan het normaalstelsel ook zo schrijven.</p>
$$A^TWAc=A^TWf\quad\text{met}\quad W=D^2=\operatorname{diag}(w_1,\ldots,w_N). \tag{6.26}$$
<p>Hier is \(A\) een rechthoekige \(N\times(n+k)\)-matrix met \(A_{r,i}=N_{i,k+1}(x_r)\), en \(f=(f_1,\ldots,f_N)^T\). Dit is het normaalstelsel van het overgedetermineerde stelsel \(DAc=Df\), of uitgeschreven</p>
$$\sqrt{w_r}\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x_r)=\sqrt{w_r}\,f_r,\qquad r=1,2,\ldots,N. \tag{6.27}$$
<p>In hoofdstuk 3 zag je al dat de oplossing van (6.26) gelijk is aan de kleinste-kwadratenoplossing van (6.27). Een numeriek stabiele manier om dit op te lossen, zonder de normaalmatrix op te bouwen, is de QR-factorisatie van \(DA\). Dat kan met Givens-rotaties of met Householder-transformaties. Ook hier kan je de structuur van de matrix uitbuiten. Uit de eigenschappen van B-splines volgt het volgende.</p>
<ol><li>Rij \(r\) van \(DA\) bevat maar \(k+1\) elementen verschillend van nul. Valt \(x_r\) samen met een knooppunt, dan zijn het er maar \(k\). Die elementen staan in opeenvolgende kolommen.</li>
<li>Zijn de \(x_r\) stijgend gerangschikt, dan ligt het eerste niet-nul element van rij \(r\) nooit links van het eerste niet-nul element van rij \(r-1\).</li></ol>
<h2>Voorbeeld 6.1</h2>
<p>Bekijk een probleem met 12 meetpunten. Men koos 7 knooppunten \(t_0,\ldots,t_6\), dus \(n=6\), en benadert met kubische splines. Er zijn dus \(n+k=9\) onbekenden \(c_{-3},\ldots,c_5\). De cursus toont in een figuur waar de \(x_r\) en de \(t_j\) liggen. De structuur van \(DA\) ziet er dan zo uit.</p>
$$\begin{bmatrix}\bullet&\bullet&\bullet&&&&&&\\\bullet&\bullet&\bullet&\bullet&&&&&\\&\bullet&\bullet&\bullet&&&&&\\&\bullet&\bullet&\bullet&\bullet&&&&\\&\bullet&\bullet&\bullet&\bullet&&&&\\&&\bullet&\bullet&\bullet&\bullet&&&\\&&\bullet&\bullet&\bullet&\bullet&&&\\&&&\bullet&\bullet&\bullet&&&\\&&&&\bullet&\bullet&\bullet&\bullet&\\&&&&\bullet&\bullet&\bullet&\bullet&\\&&&&&\bullet&\bullet&\bullet&\bullet\\&&&&&\bullet&\bullet&\bullet&\bullet\end{bmatrix}$$
<p>De kolommen horen bij \(c_{-3},\ldots,c_5\). Ga na dat dit klopt. Ligt \(x_r\) strikt binnen \((t_j,t_{j+1})\), dan zijn \(N_{j-3,4},\ldots,N_{j,4}\) er niet nul. Dat geeft vier opeenvolgende bolletjes. Valt \(x_r\) op een knooppunt \(t_j\), dan is ook \(N_{j,4}\) er nul. Zijn drager begint immers pas in \(t_j\). Dan zijn er maar drie bolletjes, in de kolommen van \(c_{j-3},\ldots,c_{j-1}\). Lees je de figuur zo, dan ligt \(x_1\) op \(t_0\), \(x_3\) op \(t_1\) en \(x_8\) op \(t_3\). Verder ligt \(x_2\) in \((t_0,t_1)\), liggen \(x_4\) en \(x_5\) in \((t_1,t_2)\) en \(x_6\) en \(x_7\) in \((t_2,t_3)\). Binnen \((t_3,t_4)\) ligt geen enkel punt. Tot slot liggen \(x_9\) en \(x_{10}\) in \((t_4,t_5)\) en \(x_{11}\) en \(x_{12}\) in \((t_5,t_6)\). Je ziet ook eigenschap 2. Het eerste bolletje schuift van rij tot rij nooit naar links.</p>
<p>Die structuur maakt Givens-rotaties bijzonder aantrekkelijk. Met Givens elimineer je de elementen onder de hoofddiagonaal van \(DA\) één voor één. Een rotatie combineert twee rijen waarvan de bolletjes in bijna dezelfde kolommen staan. Buiten de band ontstaan dus geen nieuwe elementen. Zo buit je de spaarsheid volledig uit. Na de QR-factorisatie heb je een \(N\times(n+k)\)-matrix</p>
$$R=\begin{bmatrix}\bar R\\0\end{bmatrix},$$
<p>met \(\bar R\) een \((n+k)\times(n+k)\)-bovendriehoeksmatrix met bovenbandbreedte \(k+1\). Op elke rij staan hoogstens \(k+1\) elementen verschillend van nul. Uit het stelsel</p>
$$Rc=Q^TDf, \tag{6.28}$$
<p>met een driehoeksmatrix, vind je dan makkelijk de kleinste-kwadratenoplossing \(c\). Je gebruikt enkel de eerste \(n+k\) vergelijkingen, en lost ze op met achterwaartse substitutie.</p>
<h2>Opmerkingen</h2>
<ul><li>Je moet zelf het aantal knooppunten en hun ligging kiezen. Dat is niet altijd eenvoudig. Leg je te weinig knooppunten in een deelgebied, dan sluit de benadering daar onvoldoende aan bij de meetgegevens. Leg je er te veel, dan volgt de benadering te veel de fouten op de gegevens. Figuur 6.1 van de cursus toont hoe belangrijk de ligging is. De demo onderaan deze les laat je dat zelf proberen. Een dertigtal meetpunten wordt er benaderd met een kubische spline met 4 inwendige knooppunten (\(n=5\)). De randknooppunten zijn telkens viervoudig, dus \(t_{-3}=t_{-2}=t_{-1}=t_0\) en \(t_n=t_{n+1}=t_{n+2}=t_{n+3}\). Bovenaan liggen de inwendige knooppunten equidistant, onderaan niet. De demo hieronder laat je dat zelf proberen.</li>
<li>Dat je de knooppunten zelf kiest, kan ook een voordeel zijn. Laat je \(l\) knooppunten samenvallen in een punt, dan heeft \(s\) daar een discontinuïteit in de afgeleide van orde \(k+1-l\). Dat is handig als de te benaderen functie zo een discontinuïteit heeft.</li>
<li>Normaal heb je veel minder knooppunten nodig dan er meetpunten zijn. Dat is interessant voor de rekentijd en voor gegevensreductie.</li>
<li>Sommige kleinste-kwadratenprogramma's proberen ook de ligging van de knooppunten automatisch te bepalen. Je neemt dan een vast aantal knooppunten. In (6.21) zijn dan naast de coëfficiënten ook de inwendige knooppunten \(t_j\) onbekenden. Zulke programma's vragen veel rekentijd, en succes is niet gegarandeerd. Het probleem is nu immers niet-lineair. De te minimaliseren functie heeft veel lokale extrema en zadelpunten. Je hebt dus goede startwaarden nodig voor \(t_1,t_2,\ldots,t_{n-1}\). Bovendien zijn er beperkingen, want er moet altijd \(t_0\le t_1\le t_2\le\cdots\le t_n\) gelden. Meer daarover vind je in [Die95, Ch. 4].</li></ul></div>`);
    add(root, tex`<div class="prose"><h2>Demo, knooppunten tellen en plaatsen</h2>
<p><b>De vraag.</b> Dertig meetpunten met ruis komen van een functie met een steile overgang bij \(x=0.35\). Je fit een kubische spline met \(m\) inwendige knooppunten. Hoeveel knooppunten heb je minstens nodig, en waar zet je ze, zodat de spline overal binnen \(0.07\) van de echte functie blijft?</p>
<p><b>Wat je ziet.</b> Links de meetpunten, de echte functie (gestreept), de knooppunten (grijze lijnen) en de kleinste-kwadratenspline. Rechts het patroon van de niet-nul elementen van \(A^T\). Elke rij is een B-spline, elke kolom een meetpunt.</p>
<p><b>Probeer dit.</b> Verhoog \(m\) met equidistante knooppunten tot de fout onder \(0.07\) zakt. Kies dan "verdicht" en probeer het met minder. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fn = x => Math.tanh(10 * (x - 0.35)) + 0.6 * x, N = 30, k = 3;
      const xs = linspace(0, 1, N).map((x, i) => i === 0 || i === N - 1 ? x : x + 0.012 * Math.sin(7 * i)), fdat = noisyData(fn, xs, 0.06, 11);
      let m = 2, plaats = 'equi';
      const knots = () => {
        if (plaats === 'equi') return linspace(0, 1, m + 2).slice(1, -1);
        const G = 400, dens = linspace(0, 1, G).map(x => 1 + 10 * Math.exp(-(((x - 0.35) / 0.09) ** 2))), cum = [0];
        for (let i = 1; i < G; i++) cum.push(cum[i - 1] + (dens[i] + dens[i - 1]) / 2);
        const tot = cum[G - 1], res = [];
        for (let q = 1; q <= m; q++) { const tgt = tot * q / (m + 1); let i = 1; while (cum[i] < tgt) i++; res.push((i - 1 + (tgt - cum[i - 1]) / (cum[i] - cum[i - 1])) / (G - 1)); }
        return res;
      };
      /* Schoenberg–Whitney: elke B-spline krijgt, in volgorde, een eigen meetpunt binnen zijn drager */
      const sw = T => { const nc = T.length - k - 1; let r = -1; for (let j = 0; j < nc; j++) { let q = r + 1; while (q < N && !(T[j] < xs[q] && xs[q] < T[j + k + 1])) q++; if (q >= N) return false; r = q; } return true; };
      const draw = () => {
        const inner = knots(), T = clamped(0, 1, inner, k), okSW = sw(T), xx = linspace(0, 1, 301);
        const { y, A } = splineFit(xs, fdat, xs.map(() => 1), T, k), nc = A[0].length;
        const err = okSW ? Math.max(...xx.map(x => Math.abs(y(x) - fn(x)))) : Infinity, ok = err < 0.07 && m <= 4;
        const S = 6, W = N * S + 2, H = nc * S + 2;
        let sp = `<svg class="plot" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.6}px" role="img" aria-label="patroon van niet-nul elementen">`;
        A.forEach((row, r) => row.forEach((v, j) => { if (Math.abs(v) > 1e-14) sp += `<rect x="${1 + r * S}" y="${1 + j * S}" width="${S - 1}" height="${S - 1}" style="fill:var(--accent)"/>`; }));
        sp += `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" style="fill:none;stroke:var(--line)"/></svg>`;
        const cl = v => Math.max(-1.3, Math.min(1.9, v));
        out.innerHTML = '<div class="split">' + ui.plot({ x: [0, 1], y: [-1.3, 1.9], xlabel: 'x', height: 250, aria: 'meetpunten en kleinste-kwadratenspline',
          series: [...inner.map(t => ({ pts: [[t, -1.3], [t, 1.9]], color: 'var(--line)', dash: '3 3' })),
            { pts: xs.map((x, i) => [x, fdat[i]]), color: 'var(--muted)', marker: true, r: 2.6, noLine: true, label: 'meetpunten' },
            { pts: xx.map(x => [x, fn(x)]), color: 'var(--ink)', dash: '4 3', label: 'zonder ruis' },
            ...(okSW ? [{ pts: xx.map(x => [x, cl(y(x))]), color: 'var(--accent)', width: 2.5, label: 'kubische spline' }] : [])] })
          + `<div><p class="caption">Aᵀ, ${A.flat().filter(v => Math.abs(v) > 1e-14).length} niet-nullen van ${N * nc}</p>${sp}</div></div>`
          + DEMO.note(!okSW
            ? `Met ${m} verdichte knooppunten krijgt niet elke B-spline een eigen meetpunt. De voorwaarde van Schoenberg–Whitney faalt en G is singulier.`
            : ok
              ? `Gevonden. Met ${m} verdichte knooppunten blijft de spline binnen ${nl(err, 3)} van de functie. Equidistant heb je er 8 nodig.`
              : `Met ${m} ${plaats === 'equi' ? 'equidistante' : 'verdichte'} knooppunten wijkt de spline hoogstens ${nl(err, 3)} af, met ${nc} onbekenden.${err < 0.07 ? ' Dat is genoeg. Lukt het met minder knooppunten?' : err > 1 ? ' De spline schiet uit, want sommige B-splines zien maar weinig meetpunten.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'knooppunten m', min: 0, max: 22, step: 1, value: 2 }, v => { m = v; draw(); });
      const sel = ui.select(c, 'plaatsing', [{ v: 'equi', t: 'equidistant' }, { v: 'dicht', t: 'verdicht' }], v => { plaats = v; draw(); }, 'equi');
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(sel, 'dicht'); DEMO.setSlider(sl, 4); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Equidistant heb je 8 knooppunten nodig. Verdicht rond de overgang lukt het al met 4, dus met 8 in plaats van 12 onbekenden. Waar de functie snel verandert, heb je knooppunten nodig. Met veel equidistante knooppunten, vanaf ongeveer 17, gaat de spline de ruis volgen en stijgt de fout weer. Met veel verdichte knooppunten zien sommige B-splines bijna geen meetpunten meer. Dan wordt het stelsel slecht geconditioneerd, en vanaf 14 faalt Schoenberg–Whitney. Het patroon rechts toont de bandstructuur. Elke kolom heeft hoogstens \(k+1=4\) niet-nullen, en het blok schuift naar onder als \(x\) stijgt.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel niet-nul diagonalen heeft de normaalmatrix G voor een kubische KK-spline?',
      opts: ['3', '4', '7'], correct: 2, why: 'g_{i,j} = 0 als |i − j| > k = 3, dus de hoofddiagonaal en 3 diagonalen aan elke kant: 7.' });
  },
});
