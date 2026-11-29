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

    const d = ui.demo(root, 'Experiment', 'Dezelfde functie, drie lengtes',
      tex`De rij \(f_n(x)=x^n\) op \([0,1]\). De \(L^1\)- en \(L^2\)-norm gaan naar nul, de maximumnorm blijft 1: de piek bij \(x=1\) wordt smaller, maar niet lager.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let n = 4;
    const draw = () => {
      const xs = linspace(0, 1, 301), ns = Array.from({ length: 40 }, (_, k) => k + 1);
      out.innerHTML = '<div class="split"><div>' + ui.plot({ x: [0, 1], y: [0, 1.05], xlabel: 'x', ylabel: 'xⁿ', height: 210,
        series: [{ pts: xs.map(x => [x, Math.pow(x, n)]), color: 'var(--accent)', label: `n = ${n}` }] })
        + '</div><div>' + ui.plot({ x: [1, 40], y: [0, 1.05], xlabel: 'n', ylabel: 'norm', height: 210,
        series: [{ pts: ns.map(k => [k, 1]), color: 'var(--hot)', label: '‖·‖∞' }, { pts: ns.map(k => [k, 1 / Math.sqrt(2 * k + 1)]), color: 'var(--accent)', label: '‖·‖₂' }, { pts: ns.map(k => [k, 1 / (k + 1)]), color: 'var(--warm)', label: '‖·‖₁' }, { pts: [[n, 0], [n, 1.05]], color: 'var(--muted)', dash: '3 4' }] }) + '</div></div>'
        + `<div class="readout"><span class="chip"><b>‖xⁿ‖∞</b>1</span><span class="chip"><b>‖xⁿ‖₂ = 1/√(2n+1)</b>${nl(1 / Math.sqrt(2 * n + 1), 4)}</span><span class="chip"><b>‖xⁿ‖₁ = 1/(n+1)</b>${nl(1 / (n + 1), 4)}</span></div>`;
    };
    ui.slider(c, { label: 'n', min: 1, max: 40, step: 1, value: 4 }, v => { n = v; draw(); });
    draw();
    ui.info(d, 'Welke norm je kiest, bepaalt wat "dichtbij" betekent. In de kwadratische norm is xⁿ voor grote n bijna nul; in de maximumnorm blijft het op afstand 1 van nul.');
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
