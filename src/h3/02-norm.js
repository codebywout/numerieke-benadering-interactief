/* =====================================================================
   Hoofdstuk 3 · stap 2: Genormeerde ruimte en lengte (§3.2.1–3.2.2)
   ===================================================================== */
lessons.push({
  id: 'h3-norm', title: 'Norm en genormeerde ruimten',
  lead: 'Een norm is een lengte in een vectorruimte. Elke norm geeft een afstand, maar niet elke afstand komt van een norm.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Vanaf nu is de ruimte \(V\) een <b>vectorruimte</b> over \(F=\mathbb R\) of \(\mathbb C\): je kan vectoren optellen en met scalairen vermenigvuldigen, met de gewone rekenregels (associatief en commutatief optellen, een nulvector, tegengestelden, en distributiviteit, Definitie 3.2.3). Elementen noteren we als vectoren \(\mathbf x\), maar in een functieruimte is \(\mathbf x\) een functie.</p></div>`);
    add(root, B('definitie', ': Definitie 3.2.4, norm', tex`<p>Een <b>norm</b> op \(V\) is een functionaal \(V\to\mathbb R\) met</p>
<ol><li>\(\|\mathbf x\|\ge0\);</li><li>\(\|\mathbf x\|=0\) als en slechts als \(\mathbf x=\mathbf 0\);</li><li>\(\|a\mathbf x\|=|a|\,\|\mathbf x\|\) (homogeniteit);</li><li>\(\|\mathbf x+\mathbf y\|\le\|\mathbf x\|+\|\mathbf y\|\) (driehoeksongelijkheid).</li></ol>
<p>Een vectorruimte met een norm heet een <b>genormeerde ruimte</b>. Uit de driehoeksongelijkheid volgt ook \(\big|\|\mathbf x\|-\|\mathbf y\|\big|\le\|\mathbf x-\mathbf y\|\).</p>`));

    add(root, tex`<div class="prose"><h2>Van norm naar afstand, en terug</h2>
<p><b>Stelling 3.2.1.</b> Elke genormeerde ruimte is metrisch, met de <b>natuurlijke</b> (geïnduceerde) afstand</p>
$$\rho(\mathbf x,\mathbf y)=\|\mathbf x-\mathbf y\|.$$</div>`);
    add(root, P(tex`<p>De eerste drie eisen volgen direct. Voor de driehoeksongelijkheid \(\|\mathbf x-\mathbf y\|\le\|\mathbf x-\mathbf z\|+\|\mathbf y-\mathbf z\|\): pas de driehoeksongelijkheid van de norm toe op \(\boldsymbol\alpha=\mathbf x-\mathbf z\) en \(\boldsymbol\beta=\mathbf z-\mathbf y\), en gebruik \(\|\mathbf z-\mathbf y\|=\|\mathbf y-\mathbf z\|\).</p>`));
    add(root, tex`<div class="prose"><p><b>Stelling 3.2.2.</b> Een metrische vectorruimte kan genormeerd worden met \(\rho(\mathbf x,\mathbf y)=\|\mathbf x-\mathbf y\|\) als en slechts als</p>
<ol><li>\(\rho(\mathbf x,\mathbf y)=\rho(\mathbf x+\mathbf z,\mathbf y+\mathbf z)\) (<b>translatie-invariant</b>, of supermetrisch);</li>
<li>\(\rho(a\mathbf x,a\mathbf y)=a\,\rho(\mathbf x,\mathbf y)\) voor \(a\gt0\) (<b>homogeen</b>).</li></ol>
<p>De norm is dan \(\|\mathbf x\|=\rho(\mathbf x,\mathbf 0)\). (Het technische bewijs laten we weg.) Daarom komen deze afstanden <em>niet</em> van een norm:</p>
<ul><li>de chordale afstand (niet translatie-invariant), de triviale afstand (niet homogeen) en de Silverman-afstand (verzamelingen vormen geen vectorruimte);</li>
<li>\(\rho(x,y)=\dfrac{|x-y|}{1+|x-y|}\) op \(\mathbb R\): translatie-invariant, maar niet homogeen (ze blijft altijd onder 1).</li></ul>
<p>Spreek je in een genormeerde ruimte over afstand, dan bedoel je altijd de natuurlijke afstand.</p>
<h2>Voorbeelden van genormeerde ruimten</h2>
<p><b>In \(\mathbb R^n\) en \(\mathbb C^n\)</b>:</p>
$$\|\mathbf x\|_\infty=\max_i|x_i|,\qquad\|\mathbf x\|_1=\sum_i|x_i|,$$
$$\|\mathbf x\|_p=\Big(\sum_i|x_i|^p\Big)^{1/p}\ \ (p\ge1).$$
<p>De \(\infty\)-norm heet ook max-norm, de 1-norm de Manhattan-norm.</p>
<p><b>In \(B[a,b]\)</b> (begrensde functies) is \(\sup_{[a,b]}|f|\) een norm; <b>in \(C[a,b]\)</b> wordt dat \(\max_{[a,b]}|f|\), de continue maximumnorm. Daarmee is ook bewezen dat de maximumafstand een afstand is.</p>
<p><b>In \(C[a,b]\)</b> is ook</p>
$$\|f\|_p=\Big(\int_a^bw(x)\,|f(x)|^p\,\mathrm dx\Big)^{1/p},\qquad p\ge1,\ w\gt0,$$
<p>een norm. De driehoeksongelijkheid is de <b>ongelijkheid van Minkowski</b>. Met \(w\equiv1\) in \(L^p[a,b]\) heet dit de \(L^p\)-norm (\(p=2\): kwadratische norm); met een ander gewicht een gewogen \(L^p\)-norm.</p>
<p><b>Rijen.</b> In \(l^\infty\) is \(\sup_i|x_i|\) een norm, in \(l^p\) is \(\big(\sum_i|x_i|^p\big)^{1/p}\) dat (discrete Minkowski).</p>
<p><b>Eindige dimensie.</b> Elke \(n\)-dimensionale ruimte over \(\mathbb R\) (\(\mathbb C\)) is isomorf met \(\mathbb R^n\) (\(\mathbb C^n\)), en alle normen zijn er <b>equivalent</b>: convergentie in de ene norm geeft convergentie in elke andere.</p></div>`);
    add(root, P(tex`<p><b>Driehoeksongelijkheid voor \(\sup|f|\) in \(B[a,b]\).</b> Voor elke \(x\) is \(|f(x)+g(x)|\le|f(x)|+|g(x)|\) \(\le\sup|f|+\sup|g|\). Het rechterlid is een eindige bovengrens die voor alle \(x\) geldt, dus ook \(\sup|f+g|\le\sup|f|+\sup|g|\).</p>`));
    add(root, B('voorbeeld', ': equivalentie van normen op ℝ²', tex`<p><b>Gegeven.</b> \(\mathbf x=(x_1,x_2)\), de 1-, 2- en \(\infty\)-norm.</p>
<h4>Uitwerking</h4>
$$\|\mathbf x\|_\infty\le\|\mathbf x\|_2\le\|\mathbf x\|_1\le2\|\mathbf x\|_\infty .$$
<p>Voor \((1,1)\): \(1\le\sqrt2\le2\le2\). Voor \((1,0)\) zijn de drie normen gelijk. De constanten zijn dus scherp.</p>
<p><b>Besluit.</b> In eindige dimensie zijn normen equivalent, maar de constanten hangen van de dimensie af: in \(\mathbb R^n\) is \(\|\mathbf x\|_1\le n\|\mathbf x\|_\infty\).</p>`));
    add(root, B('voorbeeld', ': xⁿ op [0, 1], twee normen, twee limieten', tex`<p><b>Gegeven.</b> \(f_n(x)=x^n\) op \([0,1]\).</p>
<h4>Uitwerking</h4>
<p>\(\|f_n\|_\infty=1\) voor elke \(n\), maar</p>
$$\|f_n\|_2=\Big(\int_0^1x^{2n}\,\mathrm dx\Big)^{1/2}=\frac1{\sqrt{2n+1}}\to0 .$$
<p><b>Besluit.</b> In \(C[0,1]\) volgt uit convergentie in de kwadratische norm géén convergentie in de maximumnorm. Oneindigdimensionale ruimten zijn dus anders: daar zijn normen niet equivalent.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, dezelfde functie, drie lengtes</h2>
<p><b>De vraag.</b> Neem de rij \(f_n(x)=x^n\) op \([0,1]\). Vanaf welke \(n\) is \(f_n\) in de kwadratische norm dichter dan \(0.1\) bij de nulfunctie, dus \(\|f_n\|_2\lt0.1\)? Hoe ver ligt \(f_n\) dan van nul in de maximumnorm?</p>
<p><b>Wat je ziet.</b> Links de grafiek van \(x^n\). Rechts de drie normen \(\|x^n\|_1=1/(n+1)\) (oranje), \(\|x^n\|_2=1/\sqrt{2n+1}\) (blauw) en \(\|x^n\|_\infty=1\) (rood), voor \(n\) van 1 tot 60. De stippen horen bij de gekozen \(n\), de stippellijn staat op \(0.1\).</p>
<p><b>Probeer dit.</b> Verhoog \(n\) en kijk hoe de piek bij \(x=1\) smaller wordt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const xs = linspace(0, 1, 301), ns = Array.from({ length: 60 }, (_, k) => k + 1);
      const draw = n => {
        const n2 = 1 / Math.sqrt(2 * n + 1), n1 = 1 / (n + 1), ok = n2 < 0.1 && 1 / Math.sqrt(2 * n - 1) >= 0.1;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [0, 1.05], xlabel: 'x', ylabel: 'xⁿ', height: 210, aria: 'grafiek van x tot de n',
          series: [{ pts: xs.map(x => [x, Math.pow(x, n)]), color: 'var(--accent)', width: 2, label: `n = ${n}` }] })}</div><div>${ui.plot({ x: [1, 60], y: [0, 1.05], xticks: [1, 10, 20, 30, 40, 50, 60], xlabel: 'n', ylabel: 'norm', height: 210, aria: 'drie normen per n',
          series: [{ pts: ns.map(k => [k, 1]), color: 'var(--hot)', width: 2, label: '‖·‖∞' }, { pts: ns.map(k => [k, 1 / Math.sqrt(2 * k + 1)]), color: 'var(--accent)', width: 2, label: '‖·‖₂' }, { pts: ns.map(k => [k, 1 / (k + 1)]), color: 'var(--warm)', width: 2, label: '‖·‖₁' },
            { pts: [[1, 0.1], [60, 0.1]], color: 'var(--muted)', dash: '4 3', width: 1.2 },
            { pts: [[n, 1]], noLine: true, marker: true, r: 5.5, color: 'var(--hot)' }, { pts: [[n, n2]], noLine: true, marker: true, r: 5.5, color: ok ? 'var(--ok)' : 'var(--accent)' }, { pts: [[n, n1]], noLine: true, marker: true, r: 5.5, color: 'var(--warm)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij n = ${n} is ‖xⁿ‖₂ = 1/√${2 * n + 1} = ${nl(n2, 4)} < 0.1. In de maximumnorm is de afstand tot nul nog altijd 1.`
            : `Bij n = ${n} is ‖xⁿ‖₂ = ${nl(n2, 4)} en ‖xⁿ‖₁ = ${nl(n1, 4)}, maar ‖xⁿ‖∞ = 1. ${n2 < 0.1 ? 'De grens ligt al bij een kleinere n.' : 'Verhoog n.'}`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 1, max: 60, step: 1, value: 4, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 50));
      draw(4);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(n=50\), want \(1/\sqrt{2n+1}\lt0.1\) vraagt \(2n+1\gt100\). Toch blijft \(\|x^n\|_\infty=1\) voor elke \(n\). De piek bij \(x=1\) wordt smaller, maar niet lager. De kwadratische norm meet de oppervlakte onder \(|f|^2\), en die krimpt. De maximumnorm kijkt enkel naar de hoogste waarde. Welke norm je kiest, bepaalt dus wat "dichtbij" betekent. In \(C[0,1]\) volgt uit convergentie in de kwadratische norm geen convergentie in de maximumnorm. In eindige dimensie kan dat niet, want daar zijn alle normen equivalent.</p></div>`);
    ui.quiz(root, { q: 'Waarom komt ρ(x, y) = |x − y| / (1 + |x − y|) niet van een norm?',
      opts: ['Ze is niet translatie-invariant', 'Ze is niet homogeen: ρ(2x, 2y) ≠ 2ρ(x, y)', 'Ze voldoet niet aan de driehoeksongelijkheid'], correct: 1,
      why: 'Ze hangt enkel af van x − y, dus translatie-invariant is ze wel. Maar ze blijft altijd onder 1, dus ρ(ax, ay) = aρ(x, y) kan niet voor grote a. Volgens Stelling 3.2.2 komt ze dan niet van een norm.' });
  },
  kern: [
    tex`Norm (Definitie 3.2.4): positief, nul enkel voor \(\mathbf 0\), homogeen \(\|a\mathbf x\|=|a|\|\mathbf x\|\), driehoeksongelijkheid.`,
    tex`Elke norm geeft een afstand \(\|\mathbf x-\mathbf y\|\) (Stelling 3.2.1). Een afstand komt van een norm als en slechts als ze translatie-invariant en homogeen is (Stelling 3.2.2).`,
    tex`Voorbeelden: \(\|\cdot\|_1,\|\cdot\|_2,\|\cdot\|_p,\|\cdot\|_\infty\) in \(\mathbb R^n\); max-norm in \(C[a,b]\); gewogen \(L^p\)-norm (Minkowski); \(l^p\) en \(l^\infty\) voor rijen.`,
    tex`In eindige dimensie zijn alle normen equivalent; in functieruimten niet: \(\|x^n\|_2\to0\) terwijl \(\|x^n\|_\infty=1\).`,
  ],
  oefen: [
    { t: 'begrip', q: tex`<p>Toon aan dat \(\big|\|\mathbf x\|-\|\mathbf y\|\big|\le\|\mathbf x-\mathbf y\|\).</p>`,
      a: tex`<p>\(\|\mathbf x\|=\|(\mathbf x-\mathbf y)+\mathbf y\|\) \(\le\|\mathbf x-\mathbf y\|+\|\mathbf y\|\), dus \(\|\mathbf x\|-\|\mathbf y\|\le\|\mathbf x-\mathbf y\|\). Verwissel \(\mathbf x\) en \(\mathbf y\) (en gebruik \(\|\mathbf y-\mathbf x\|=\|\mathbf x-\mathbf y\|\)) voor de andere ongelijkheid.</p>` },
    { t: 'reken', q: tex`<p>Bereken \(\|\mathbf x\|_1\), \(\|\mathbf x\|_2\), \(\|\mathbf x\|_4\) en \(\|\mathbf x\|_\infty\) voor \(\mathbf x=(3,-4,0,1)\).</p>`,
      a: tex`<p>\(\|\mathbf x\|_1=8\), \(\|\mathbf x\|_2=\sqrt{26}\approx5.099\), \(\|\mathbf x\|_4=(81+256+1)^{1/4}\) \(=338^{1/4}\approx4.288\), \(\|\mathbf x\|_\infty=4\). De \(p\)-norm daalt naar de max-norm als \(p\) groeit.</p>` },
    { t: 'reken', q: tex`<p>Bewijs dat in \(\mathbb R^n\) geldt: \(\|\mathbf x\|_\infty\le\|\mathbf x\|_2\le\sqrt n\,\|\mathbf x\|_\infty\). Wanneer gelden de gelijkheden?</p>`,
      a: tex`<p>\(\max_i|x_i|^2\le\sum_i|x_i|^2\) \(\le n\max_i|x_i|^2\); neem wortels. Links gelijkheid als hoogstens één component niet nul is, rechts als alle \(|x_i|\) gelijk zijn.</p>` },
    { t: 'examen', q: tex`<p>Laat zien dat \(\|f\|=|f(0)|+\max_{[0,1]}|f'|\) een norm is op \(C^1[0,1]\). Is \(\max_{[0,1]}|f'|\) alleen ook een norm?</p>`,
      a: tex`<p>Positief en homogeen is duidelijk; de driehoeksongelijkheid volgt uit die van \(|\cdot|\) en de max-norm. Als \(\|f\|=0\), dan \(f'\equiv0\) en \(f(0)=0\), dus \(f\equiv0\).</p>
<p>\(\max|f'|\) alleen is geen norm: voor \(f\equiv1\) is het nul terwijl \(f\ne0\). Het is een seminorm.</p>` },
  ],
});
