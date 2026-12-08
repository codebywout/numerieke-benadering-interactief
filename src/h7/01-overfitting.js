/* =====================================================================
   Hoofdstuk 7 · stap 1: Overfitting en generalisatiefout (§7.1–7.3)
   ===================================================================== */
lessons.push({
  id: 'h7-overfitting', title: 'Overfitting en generalisatiefout',
  lead: 'Wanneer is een benadering te goed? Als ze de meetfouten mee nabouwt. Dat zie je niet aan de fout op de gebruikte data, wel aan de fout op nieuwe testdata.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Tot nu toe koos je zelf de deelruimte, bijvoorbeeld veeltermen van graad \(n\). Maar welke graad is goed? Een hogere graad volgt de meetpunten altijd beter. Toch is dat niet altijd beter. De meetpunten bevatten ruis. Een veelterm van hoge graad bouwt die ruis mee na. Tussen de meetpunten slingert hij dan weg van de echte functie. Dat heet overfitting.</p>
<p>Hoe merk je dat zonder de echte functie te kennen? Je houdt een deel van de data apart als testdata. De fout op die testdata zegt hoe goed de benadering op nieuwe punten werkt. Die fout daalt eerst en stijgt weer bij overfitting.</p>
<h2>Inleiding en motivatie</h2>
<p>In de vorige hoofdstukken zag je benaderingstheorie in eindige dimensie, bij het benaderen van vectoren, en in oneindige dimensie, bij het benaderen van functies. Bij functiebenadering vertrok je ofwel van een gegeven functie \(f(x)\), dat is continue benadering. Of je vertrok van meetpunten \((x_i,f_i)_{i=1}^N\), dat is discrete benadering. Waarmee je benadert, bleef wat vaag. Je koos veeltermen of splines, maar de graad, of de plaats van de knopen, lag vast.</p>
<p>Die problemen formuleerde je heel algemeen. De datavector of de functie is een punt in een vectorruimte met een afstand, een norm of liefst een scalair product. Je kiest zelf een deelruimte waarin je een benadering zoekt. Dan zoek je het element van die deelruimte dat het dichtst ligt bij de functie of de data. Dat is een beste-benaderingsprobleem.</p>
<p>Met een scalair product vind je die beste benadering met het normaalstelsel. Dat drukt uit dat de fout orthogonaal staat op de deelruimte. Bij discrete data, die je ziet als functie-evaluaties, hoort bij de meetpunten \((x_i,f_i)_{i=1}^N\) een discrete gewichtsfunctie \(w_i\), \(i=1,\ldots,N\), en het discrete scalair product</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i. \tag{7.1}$$
<p>Je zoekt dan een benadering</p>
$$y_n=\sum_{k=0}^nc_k\,\varphi_k(x), \tag{7.2}$$
<p>waarbij je de coëfficiënten \(c=[c_0\ \ldots\ c_n]^T\) zo kiest dat ze</p>
$$E(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.3}$$
<p>minimaliseren. \(E(c)\) heet de kostfunctie. De coëfficiënten</p>
$$c^*=\arg\min_cE(c) \tag{7.4}$$
<p>bepalen de beste benadering, en je vindt ze met het normaalstelsel. In hoofdstuk 6 zag je ook hoe je de gewichten kiest volgens de nauwkeurigheid van de metingen.</p>
<p>Bij het benaderen van data moet je nog een stap verder gaan. Eigenlijk moet je ook de deelruimte kiezen waarin je de beste benadering zoekt. Dit hoofdstuk bekijkt één manier om die vraag te omzeilen, namelijk regularisatie. Eerst zie je hoe overfitting ontstaat en hoe het zich toont (§7.2). Dan zie je hoe je overfitting opspoort (§7.3). Daarna probeer je overfitting te vermijden, en regularisatie blijkt een oplossing (§7.4). Dat leidt tot twee soorten regularisatie. Tikhonovregularisatie (§7.5) vraagt weinig aanpassing aan het normaalstelsel. LASSO-regularisatie (§7.6) vraagt fundamenteel andere algoritmes.</p>
<h2>Het probleem van overfitting</h2>
<p>Bekijk hoe overfitting ontstaat in een geval waar je de onderliggende functie kent. Je wil een onbekende functie \(y=f(x)\) benaderen op basis van data \((x_i,f_i)_{i=1}^N\) en gewichten \(w_i\), met het kleinste-kwadratencriterium. Neem aan dat \(f_i=f(x_i)+\eta_i\). Hier is \(\eta_i\) een normaal verdeelde meetfout met gemiddelde \(0\) en standaardafwijking \(\sigma\).</p>
<h3>Benadering van ruizige data door veeltermen</h3>
<p>De te benaderen functie is \(y=f(x)=\sin(2\pi x)\) op \([0,1]\). Je doet alsof je \(f\) niet kent. Je hebt \(N=11\) metingen in de punten \(x_i=i\Delta x\) met \(\Delta x=10^{-1}\). De cursus schrijft \(i=0,\ldots,N\), maar dat zijn 12 punten. Voor 11 punten loopt \(i\) van \(0\) tot \(10\). De ruis is \(\sigma=10^{-1}\). Je benadert de data met kleinste kwadraten, met veeltermen van graad \(1\), \(3\), \(6\) en \(9\). De figuur toont het resultaat, zoals Figuur 7.1 van de cursus.</p></div>`);
    {
      const xx = linspace(0, 1, 301), fit = (D, n) => evalC(ridge(design(D.xs, n, 'leg'), D.fs, 0), 'leg');
      /* de ruisrealisatie (seed 1 tot 30) waarbij graad 9 het verst van sin(2πx) wegloopt: zo zie je overfitting duidelijk */
      let D = null, worst = -1;
      for (let sd = 1; sd <= 30; sd++) { const E = sinData(0.1, sd, 0), y = fit(E, 9), d = Math.max(...xx.map(x => Math.abs(y(x) - truth(x)))); if (d > worst && d < 1.2) { worst = d; D = E; } }
      const cell = n => {
        const y = fit(D, n);
        return `<div style="min-width:0"><p style="margin:2px 0 0;text-align:center;font-weight:600">graad ${n}, ${n === 1 ? 'onderfitting' : n === 9 ? 'overfitting' : n === 3 ? 'goed' : 'nog goed'}</p>${ui.plot({
          x: [0, 1], y: [-2, 2], width: 340, height: 170, xticks: [0, 0.25, 0.5, 0.75, 1], aria: `kleinste-kwadratenveelterm van graad ${n}`,
          series: [{ pts: xx.map(x => [x, truth(x)]), color: 'var(--ok)', width: 1.6, dash: '5 4' }, { pts: xx.map(x => [x, y(x)]), color: 'var(--hot)', width: 2.2 },
            { pts: D.xs.map((x, i) => [x, D.fs[i]]), color: 'var(--accent)', marker: true, noLine: true, r: 3.8 }] })}</div>`;
      };
      add(root, tex`<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:4px 16px">${[1, 3, 6, 9].map(cell).join('')}</div><figcaption>Kleinste-kwadratenveeltermen (rood) door 11 ruizige metingen (blauw) van \(\sin(2\pi x)\) (groen gestippeld), met \(\sigma=0.1\). Van onderfitting bij graad 1 naar overfitting bij graad 9, waar de veelterm tussen de punten van de echte functie wegloopt.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose"><p>Je stelt het volgende vast.</p>
<ul><li>Bij een te lage graad is de veelterm geen goede benadering van de data. Hij benadert ook de onderliggende functie niet goed.</li>
<li>Bij stijgende graad sluit de veelterm eerst steeds beter aan bij de metingen en bij de onderliggende functie.</li>
<li>Bij de hoogste graad sluit de veelterm heel sterk aan bij de metingen, maar minder bij de onderliggende functie. Dat is overfitting.</li></ul>
<p>Verhoog je de graad nog, dan wordt het aantal coëfficiënten gelijk aan het aantal datapunten. Vanaf dan stel je in feite een interpolerende veelterm op. De conclusie is dat veeltermen van hoge graad beschrijven de onderliggende functie slecht. Dat effect heet overfitting. De meetdata worden heel goed benaderd, maar het model is geen goede benadering van de onderliggende functie. De benaderingen van graad \(3\) en \(6\) zien er allebei behoorlijk uit. Op zicht is het dus moeilijk te zeggen welke de beste is.</p>
<p>Een klein voorbeeld met de hand. Neem \((0,\,0.1)\), \((1,\,1.0)\) en \((2,\,2.1)\), die ongeveer op \(f(x)=x\) liggen. De kleinste-kwadratenrechte is \(y_1=\tfrac1{15}+x\), met een kleine trainingsfout \(\tfrac1{150}\). De parabool \(y_2=0.1+0.8x+0.1x^2\) gaat door alle drie de punten. Haar fout is nul. In het nieuwe punt \(x=3\) geeft de rechte \(\tfrac{46}{15}\approx3.07\), dicht bij \(3\). De parabool geeft \(3.4\). De parabool past beter bij de data, maar voorspelt slechter.</p>
<h2>Detecteren van overfitting, de generalisatiefout</h2>
<p>In het voorbeeld zag je de overfitting met het blote oog. In het algemeen lukt dat niet, om drie voor de hand liggende redenen.</p>
<ul><li>Je moet de onderliggende functie kunnen evalueren in veel meer punten dan die je gebruikte voor de benadering. Dat kan zeker niet altijd. En kan het wel, dan neem je die extra data misschien beter mee in de benadering.</li>
<li>Je moet de benadering kunnen tekenen. In hogere dimensies kan dat niet.</li>
<li>Zo een visuele controle kan je niet aan de computer overlaten. Je kan ze dus niet automatiseren.</li></ul>
<p>Een voorbeeld maakt dat duidelijk. Neem als data een aantal foto's, elk voorgesteld als een rij pixels. Een foto is dus een lange vector \(x\in\mathbb R^D\), met \(D\) de dimensie. Je zoekt een functie \(\mathbb R^D\to\mathbb R\), \(x\mapsto y=f(x)\). Die beeldt elke foto af op een getal tussen \(0\) en \(1\), de kans dat er een kat op de foto staat. Als data heb je foto's \(x_i\) met \(f_i=1\) als een mens er een kat op zag, en \(f_i=0\) anders. Zo een functie kan je niet makkelijk evalueren en ook niet tekenen.</p>
<p>Om te automatiseren zonder te kijken, heb je een criterium nodig dat je kan berekenen. Het moet meten hoe groot de fout op de onderliggende functie is. Daarvoor heb je onvermijdelijk extra functie-evaluaties nodig. Het is net de fout in die extra punten die je wil kennen. Benadert een functie de data goed in punten die je niet gebruikte, dan zeg je dat de benadering goed veralgemeent of generaliseert. Je meet dat opnieuw met een kleinste-kwadratencriterium, maar nu met data die je niet gebruikte voor de benadering.</p>
<p>Je stelde de benadering op met datapunten \((x_i,f_i)_{i=1}^N\). Zoals in machine learning noem je die voortaan de trainingsdata. Om te zien of de benadering goed generaliseert, neem je een tweede dataset \((\tilde x_i,\tilde f_i)_{i=1}^{\tilde N}\), de testdata. De fout die je met kleinste kwadraten minimaliseert,</p>
$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.5}$$
<p>heet de trainingsfout. De fout op de testdata,</p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2, \tag{7.6}$$
<p>heet de generalisatiefout. Vanaf wanneer is er sprake van overfitting? Dit weet je al.</p>
<ul><li>Verhoog je de graad, dan daalt de trainingsfout monotoon. Dat volgt uit de eigenschappen van beste benaderingen in groeiende deelruimtes. Een veelterm van graad \(n\) is ook een veelterm van graad \(n+1\). De beste benadering van graad \(n+1\) is dus minstens even goed.</li>
<li>Verhoog je de graad, dan verwacht je dat de generalisatiefout op een bepaald moment weer begint te stijgen.</li></ul>
<p>Het lijkt dan redelijk om de benadering te nemen met de kleinste generalisatiefout. Bekijk dat voor het voorbeeld van hierboven. Je berekent de beste veeltermbenadering tot en met graad \(n=10\). Als testdata neem je \(\tilde N=11\) willekeurige punten in \([0,1]\), met ruis zoals bij de trainingsdata. Figuur 7.2 van de cursus toont dat de testfout vanaf graad \(n=6\) weer stijgt, terwijl de trainingsfout monotoon blijft dalen. De demo onderaan deze les tekent die twee foutcurves voor dezelfde data.</p>
<p>Opnieuw een klein voorbeeld. Neem als training \((0,0)\), \((1,1)\), \((2,1)\) en als test \((3,2)\), met alle gewichten 1.</p>
<div class="scroll-x"><table class="data" aria-label="trainings- en testfout per graad"><thead><tr><th style="text-align:left;font-family:inherit">graad</th><th>model</th><th>\(E_{\text{training}}\)</th><th>\(E_{\text{test}}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">0</td><td>\(\tfrac23\)</td><td>\(\tfrac23\)</td><td>\(\tfrac{16}9\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(\tfrac16+\tfrac12x\)</td><td>\(\tfrac16\)</td><td>\(\tfrac19\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>\(\tfrac32x-\tfrac12x^2\)</td><td>\(0\)</td><td>\(4\)</td></tr></tbody></table></div>
<p>De trainingsfout daalt monotoon. De testfout is het kleinst bij graad 1. De parabool interpoleert en voorspelt in \(x=3\) de waarde \(0\) in plaats van \(2\).</p>
<h3>Opmerking 7.1, bias-variance trade-off</h3>
<p>De kleinste-kwadratenfout bij training is een deterministische grootheid. Het gaat om het verschil tussen de benadering en de meting in de meetpunten. Daarom noemt men de trainingsfout soms een vertekening (Engels bias). De generalisatiefout bereken je met testdata in willekeurig gekozen extra meetpunten. Ze is dus een toevalsvariabele, een steekproef (Engels sample) uit een verdeling van mogelijke generalisatiefouten. Bij overfitting kan je hevige schommelingen verwachten in de generalisatiefout als functie van het meetpunt. De grootheid \(E_{\text{test}}\) meet dan ook de variantie van die generalisatiefouten. Daarom noemt men de keuze van de graad in machine learning vaak de bias-variance trade-off.</p>
<h3>Opmerking 7.2, alternatieven voor validatie</h3>
<p>Veel testdata maken voelt wat als verspilling. Hetzelfde geldt als je niet alle beschikbare data voor training gebruikt. Er is dan ook veel onderzoek gedaan naar andere manieren, en dat loopt nog. Eén manier is leave-one-out-kruisvalidatie. Je stelt meerdere benaderingen op, en laat telkens één datapunt weg. Dan kijk je hoe goed die benaderingen het weggelaten punt voorspellen. Dit principe wiskundig in detail uitwerken gaat te ver voor de cursus.</p>
<p>Met de drie trainingspunten van hierboven gaat dat zo. Een constante zonder \((0,0)\) is \(1\), fout \(1\). Zonder \((1,1)\) is ze \(\tfrac12\), fout \(\tfrac12\). Zonder \((2,1)\) is ze \(\tfrac12\), fout \(\tfrac12\). De som van de kwadraten is \(\tfrac32\). Een rechte geeft fouten \(1\), \(\tfrac12\) en \(1\), samen \(\tfrac94\). Leave-one-out verkiest hier dus de constante. Het testpunt \((3,2)\) verkoos de rechte. Met zo weinig punten hangt het oordeel sterk af van welke punten je test.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, trainings- en testfout bij stijgende graad</h2>
<p><b>De vraag.</b> Neem de data van de cursus, \(\sin(2\pi x)\) in 11 equidistante punten met ruis \(\sigma=0.1\). Welke graad heeft de kleinste testfout? En wijst leave-one-out, dat geen extra data gebruikt, dezelfde graad aan?</p>
<p><b>Wat je ziet.</b> Boven de trainingspunten (oranje), 100 nieuwe testpunten (grijs) en de kleinste-kwadratenveelterm \(y_n\). Onder de gemiddelde kwadratische fout per graad, op de training (blauw), op de test (rood) en met leave-one-out (groen, gestreept). De stippellijn is \(\sigma^2\).</p>
<p><b>Probeer dit.</b> Schuif de graad naar het minimum van de rode curve. Verander daarna de ruisrealisatie en kijk of de beste graad verspringt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const sig = 0.1, xx = linspace(0, 1, 301), cache = {};
      let n = 1, seed = 3;
      const errors = s => {
        if (cache[s]) return cache[s];
        const D = sinData(sig, s), err = [], loo = [];
        for (let m = 0; m <= 10; m++) {
          const y = evalC(ridge(design(D.xs, m, 'leg'), D.fs, 0), 'leg');
          err.push([mse(y, D.xs, D.fs), mse(y, D.xt, D.ft)]);
          if (m <= 9) {
            let q = 0;
            for (let j = 0; j < 11; j++) {
              const xs = D.xs.filter((_, i) => i !== j), fs = D.fs.filter((_, i) => i !== j);
              q += (D.fs[j] - evalC(ridge(design(xs, m, 'leg'), fs, 0), 'leg')(D.xs[j])) ** 2;
            }
            loo.push(q / 11);
          }
        }
        const best = err.reduce((b, e, k) => (e[1] < err[b][1] ? k : b), 0), bestL = loo.reduce((b, e, k) => (e < loo[b] ? k : b), 0);
        return (cache[s] = { D, err, loo, best, bestL });
      };
      const draw = () => {
        const { D, err, loo, best, bestL } = errors(seed), ok = n === best, cl = v => Math.min(Math.max(v, 2e-4), 50);
        const y = evalC(ridge(design(D.xs, n, 'leg'), D.fs, 0), 'leg');
        out.innerHTML = ui.plot({ x: [0, 1], y: [-1.6, 1.6], xlabel: 'x', height: 210, aria: 'data en benadering',
          series: [{ pts: xx.map(x => [x, truth(x)]), color: 'var(--ink)', dash: '4 3', label: 'sin(2πx)' },
            { pts: D.xt.map((x, i) => [x, D.ft[i]]), color: 'var(--muted)', marker: true, r: 1.6, noLine: true, label: 'testpunten' },
            { pts: D.xs.map((x, i) => [x, D.fs[i]]), color: 'var(--warm)', marker: true, r: 3.5, noLine: true, label: 'trainingspunten' },
            { pts: xx.map(x => [x, Math.max(-1.6, Math.min(1.6, y(x)))]), color: 'var(--accent)', width: 2.5, label: `y${SUB(n)}` }] })
          + ui.plot({ x: [0, 10], y: [2e-4, 50], ylog: true, xlabel: 'graad n', ylabel: 'gem. kwadr. fout', height: 190, aria: 'fouten per graad',
            series: [{ pts: err.map((e, k) => [k, cl(e[0])]), color: 'var(--accent)', marker: true, r: 3, label: 'training' },
              { pts: err.map((e, k) => [k, cl(e[1])]), color: 'var(--hot)', marker: true, r: 3, label: 'test' },
              { pts: loo.map((e, k) => [k, cl(e)]), color: 'var(--ok)', dash: '4 3', marker: true, r: 2.5, label: 'leave-one-out' },
              { pts: [[0, sig * sig], [10, sig * sig]], color: 'var(--muted)', dash: '2 4', label: 'σ²' },
              { pts: [[n, 2e-4], [n, 50]], color: 'var(--muted)', dash: '2 4' }] })
          + DEMO.note(ok
            ? `Gevonden. Graad ${n} heeft de kleinste testfout, ${fmt(err[n][1], 2, 'exp')}. Leave-one-out kiest graad ${bestL}${bestL === best ? ', dezelfde' : ''}.`
            : `Graad ${n} heeft trainingsfout ${fmt(err[n][0], 2, 'exp')} en testfout ${fmt(err[n][1], 2, 'exp')}.${n === 10 ? ' Je interpoleert de 11 punten.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'graad n', min: 0, max: 10, step: 1, value: 1 }, v => { n = v; draw(); });
      ui.slider(c, { label: 'ruisrealisatie', min: 1, max: 20, step: 1, value: 3 }, v => { seed = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, errors(seed).best));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De trainingsfout daalt altijd en wordt nul bij graad 10, want dan interpoleer je. De testfout daalt sterk tot graad 3 en blijft dan een tijd vlak, net boven \(\sigma^2\). Lager kan ze niet, want ook de echte functie maakt die fout op ruizige testpunten. Bij graad 9 en 10 stijgt ze weer. Dat is overfitting. Welke graad precies de kleinste testfout heeft, hangt af van de ruis. Meestal is het graad 5 of 6. Leave-one-out kiest meestal graad 3. Dat is voorzichtiger, maar de testfout is daar bijna even klein. En leave-one-out waarschuwt heel duidelijk voor de hoge graden.</p></div>`);
    ui.quiz(root, { q: 'Je verhoogt de graad van een KK-veelterm van 4 naar 5 (zelfde data). Wat weet je zeker?',
      opts: ['De testfout daalt', 'De trainingsfout stijgt niet', 'Beide fouten dalen', 'De trainingsfout wordt nul'], correct: 1,
      why: 'De veeltermen van graad 4 zitten in die van graad 5, dus de beste benadering van graad 5 is minstens even goed op de trainingsdata. Over de testfout weet je niets zonder te meten.' });
  },
});
