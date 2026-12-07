/* =====================================================================
   Hoofdstuk 3 · stap 2: Genormeerde ruimte en lengte (§3.2.1–3.2.3)
   ===================================================================== */
lessons.push({
  id: 'h3-norm', title: 'Norm en genormeerde ruimten',
  lead: 'Wat is een norm? Een lengte in een vectorruimte, vastgelegd door vier eisen. Elke norm geeft een afstand, maar niet elke afstand komt van een norm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een afstand kan je op elke verzameling definiëren. Een norm vraagt meer. Je moet kunnen optellen en vermenigvuldigen, dus je werkt in een vectorruimte. Een norm meet de lengte van één vector. De afstand tussen twee vectoren is dan de lengte van hun verschil, zoals in het vlak.</p>
<p>Niet elke afstand past in dat patroon. Een afstand die van een norm komt, verandert niet als je beide punten even ver verschuift. En ze wordt dubbel zo groot als je beide punten met 2 vermenigvuldigt. Afstanden zonder die twee eigenschappen komen niet van een norm.</p>
<h2>Vectorruimten</h2>
<p>In de rest van het hoofdstuk is de ruimte \(V\) een vectorruimte, ook lineaire ruimte genoemd. We herhalen de definitie over een veld \(F\). In deze cursus is altijd \(F=\mathbb C\) of \(F=\mathbb R\).</p></div>`);
    add(root, B('definitie', ' 3.2.3: vectorruimte', tex`<p>Een <b>vectorruimte</b> \(V\) over het veld \(F\) is een verzameling elementen (vectoren) met een optelling en een scalaire vermenigvuldiging met elementen uit \(F\), die voldoen aan</p>
<ol><li>\(\mathbf u+\mathbf v\in V\) voor alle \(\mathbf u,\mathbf v\in V\);</li>
<li>\(\mathbf u+(\mathbf v+\mathbf w)=(\mathbf u+\mathbf v)+\mathbf w\) voor alle \(\mathbf u,\mathbf v,\mathbf w\in V\);</li>
<li>er is een \(\mathbf 0\in V\) met \(\mathbf 0+\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\);</li>
<li>voor elke \(\mathbf v\in V\) is er een \(-\mathbf v\in V\) met \(\mathbf v+(-\mathbf v)=\mathbf 0\);</li>
<li>\(\mathbf u+\mathbf v=\mathbf v+\mathbf u\) voor alle \(\mathbf u,\mathbf v\in V\);</li>
<li>\(f\mathbf v\in V\) voor alle \(f\in F\) en \(\mathbf v\in V\);</li>
<li>\(f(g\mathbf v)=(fg)\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\);</li>
<li>\(1\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\), met \(1\) het eenheidselement van \(F\);</li>
<li>\(f(\mathbf u+\mathbf v)=f\mathbf u+f\mathbf v\) voor alle \(f\in F\) en \(\mathbf u,\mathbf v\in V\);</li>
<li>\((f+g)\mathbf v=f\mathbf v+g\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\).</li></ol>`));
    add(root, tex`<div class="prose"><p>In hoofdstuk 2 zag je al twee vectorruimten, \(\mathbb C^m\) over \(\mathbb C\) en \(\mathbb R^m\) over \(\mathbb R\). Ook \(C[a,b]\) is een vectorruimte. De som van twee continue functies is continu, en een veelvoud van een continue functie ook. De nulvector is de nulfunctie. Vanaf nu noteren we elementen van een vectorruimte als vectoren, zoals \(\mathbf x\). Wat \(\mathbf x\) concreet is, hangt af van de ruimte. In \(\mathbb R^n\) is het een klassieke vector, in een functieruimte een functie.</p>
<h2>Het begrip norm</h2></div>`);
    add(root, B('definitie', ' 3.2.4: norm en genormeerde ruimte', tex`<p>Een <b>norm</b> over de vectorruimte \(V\) is een functionaal van \(V\) naar \(\mathbb R\) waarvan de beelden \(\|\mathbf x\|\) voldoen aan</p>
$$\begin{aligned}&1.\ \ \|\mathbf x\|\ge0,\\&2.\ \ \|\mathbf x\|=0\ \text{als en slechts als}\ \mathbf x=\mathbf 0,\\&3.\ \ \|a\mathbf x\|=|a|\,\|\mathbf x\|,\\&4.\ \ \|\mathbf x+\mathbf y\|\le\|\mathbf x\|+\|\mathbf y\|.\end{aligned} \tag{3.19}$$
<p>Een vectorruimte met een norm heet een <b>genormeerde ruimte</b>.</p>`));
    add(root, tex`<div class="prose"><p>De eerste twee eisen zeggen dat de norm positief definiet is. De derde heet de <b>homogeniteit</b>, de vierde de <b>driehoeksongelijkheid</b>. Uit de driehoeksongelijkheid volgt</p>
$$\bigl|\|\mathbf x\|-\|\mathbf y\|\bigr|\le\|\mathbf x-\mathbf y\|. \tag{3.20}$$
<p>Ga dat zo na. Schrijf \(\mathbf x=(\mathbf x-\mathbf y)+\mathbf y\). De driehoeksongelijkheid geeft \(\|\mathbf x\|\le\|\mathbf x-\mathbf y\|+\|\mathbf y\|\), dus \(\|\mathbf x\|-\|\mathbf y\|\le\|\mathbf x-\mathbf y\|\). Wissel de rollen van \(\mathbf x\) en \(\mathbf y\) om. Dan krijg je \(\|\mathbf y\|-\|\mathbf x\|\le\|\mathbf y-\mathbf x\|=\|\mathbf x-\mathbf y\|\), want \(\|-\mathbf z\|=|-1|\,\|\mathbf z\|=\|\mathbf z\|\). Samen is dat (3.20).</p>

<h2>Verband met metrische ruimten</h2>
<p>De klassieke norm in het vlak geeft ook een afstand tussen punten. Dat geldt voor elke norm. Omgekeerd komt niet elke afstand van een norm.</p></div>`);
    add(root, B('stelling', ' 3.2.1', tex`<p>Als een vectorruimte genormeerd is, dan is ze ook metrisch. De functie</p>
$$\rho(\mathbf x,\mathbf y)=\|\mathbf x-\mathbf y\| \tag{3.21}$$
<p>voldoet aan de definitie van afstand.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Elke eis van een afstand volgt uit de overeenkomstige eis van een norm, toegepast op een verschil.</p>
<p>De eerste drie eisen zijn eenvoudig. \(\|\mathbf x-\mathbf y\|\ge0\), en \(\|\mathbf x-\mathbf y\|=0\) precies als \(\mathbf x-\mathbf y=\mathbf 0\). Symmetrie volgt uit \(\|\mathbf y-\mathbf x\|=|-1|\,\|\mathbf x-\mathbf y\|\). De driehoeksongelijkheid die je moet bewijzen is</p>
$$\|\mathbf x-\mathbf y\|\le\|\mathbf x-\mathbf z\|+\|\mathbf y-\mathbf z\|. \tag{3.22}$$
<p>Pas de driehoeksongelijkheid van de norm, \(\|\boldsymbol\alpha+\boldsymbol\beta\|\le\|\boldsymbol\alpha\|+\|\boldsymbol\beta\|\), toe met \(\boldsymbol\alpha=\mathbf x-\mathbf z\) en \(\boldsymbol\beta=\mathbf z-\mathbf y\). Dan is \(\boldsymbol\alpha+\boldsymbol\beta=\mathbf x-\mathbf y\), en \(\|\mathbf z-\mathbf y\|=\|\mathbf y-\mathbf z\|\).</p>`));
    add(root, tex`<div class="prose"><p>In een willekeurige metrische ruimte kan je niet altijd een norm vinden die via (3.21) bij de afstand past. De ruimte moet minstens een vectorruimte zijn, een metrische vectorruimte dus. En de afstand moet nog twee extra eigenschappen hebben.</p></div>`);
    add(root, B('stelling', ' 3.2.2', tex`<p>Een metrische vectorruimte kan genormeerd worden met een norm die voldoet aan (3.21), als en slechts als de afstand voldoet aan</p>
<ol><li>\(\rho(\mathbf x,\mathbf y)=\rho(\mathbf x+\mathbf z,\mathbf y+\mathbf z)\) voor alle \(\mathbf x,\mathbf y,\mathbf z\in V\);</li>
<li>\(\rho(a\mathbf x,a\mathbf y)=a\,\rho(\mathbf x,\mathbf y)\) voor alle \(a\in\mathbb R^+\) en alle \(\mathbf x,\mathbf y\in V\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Een afstand met de eerste eigenschap heet <b>translatie-invariant</b> of supermetrisch. Een afstand met de tweede heet <b>homogeen</b>. Figuur 3.3 van de cursus illustreert beide.</p></div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Als er een norm is, kan je die terugvinden als de afstand tot de nulvector.</p>
<p>De cursus laat de technische details weg. Het bewijs heeft twee stappen. Eerst toon je aan dat \(\|\mathbf x-\mathbf y\|\) altijd homogeen en supermetrisch is. Dat is direct, want \((\mathbf x+\mathbf z)-(\mathbf y+\mathbf z)=\mathbf x-\mathbf y\) en \(\|a\mathbf x-a\mathbf y\|=a\|\mathbf x-\mathbf y\|\) voor \(a\gt0\). Omgekeerd toon je aan dat \(\rho(\mathbf x,\mathbf 0)\) een norm is als \(\rho\) beide eigenschappen heeft.</p>`));
    add(root, tex`<div class="prose"><p>Uit deze stellingen, en uit het feit dat de verzameling een vectorruimte moet zijn, volgt dat deze afstanden niet van een norm komen.</p>
<ul><li>De chordale afstand.</li><li>De triviale afstand (3.6). Ze is niet homogeen, want \(\rho(2x,2y)=1\ne2\).</li><li>De Silverman-afstand (3.7). Verzamelingen vormen geen vectorruimte.</li>
<li>De afstand
$$\rho(x,y)=\frac{|x-y|}{1+|x-y|},\qquad x,y\in\mathbb R.$$
Ze is supermetrisch, want ze hangt enkel af van \(x-y\). Maar ze is niet homogeen, want ze blijft altijd onder 1.</li></ul>
<p>In een vectorruimte kan je veel normen en afstanden definiëren. Spreek je in een genormeerde ruimte over afstand, dan bedoel je altijd de afstand die via (3.21) bij de norm hoort. Die heet de <b>natuurlijke</b> of <b>geïnduceerde</b> afstand.</p>

<h2>Voorbeelden van genormeerde ruimten</h2>
<p><b>1. De \(n\)-koppels.</b> In de lineaire algebra toont men aan dat dit normen zijn op de reële of complexe \(n\)-koppels \(\mathbf x=(x_1,\dots,x_n)\).</p>
$$\begin{aligned}\|\mathbf x\|_\infty&=\max\{|x_1|,|x_2|,\dots,|x_n|\},\\\|\mathbf x\|_1&=|x_1|+|x_2|+\dots+|x_n|,\\\|\mathbf x\|_p&=\bigl(|x_1|^p+\dots+|x_n|^p\bigr)^{1/p},\ p\ge1.\end{aligned}$$
<p>Dat zijn de vergelijkingen (3.23), (3.24) en (3.25) van de cursus. De eerste heet de \(\infty\)-norm, de discrete maximumnorm of max-norm. De laatste heet de discrete \(p\)-norm. De 1-norm heet soms de Manhattan-norm.</p>
<p><b>2. De begrensde functies.</b> In \(B[a,b]\) is \(\sup_{x\in[a,b]}|f(x)|\) een norm. Het supremum bestaat, anders zou \(f\) niet begrensd zijn. De functionaal is dus gedefinieerd in elk punt \(f\) van \(B[a,b]\). De eerste drie eisen zijn eenvoudig na te gaan. De driehoeksongelijkheid bewijs je zo. Voor elke \(x\in[a,b]\) is</p>
$$|f(x)|\le\sup_{x\in[a,b]}|f(x)|\quad\text{en}\quad|g(x)|\le\sup_{x\in[a,b]}|g(x)|.$$
<p>Dus geldt</p>
$$\begin{aligned}|f(x)+g(x)|&\le|f(x)|+|g(x)|\\&\le\sup_{x\in[a,b]}|f(x)|+\sup_{x\in[a,b]}|g(x)|.\end{aligned}$$
<p>Het rechterlid is eindig. Omdat die bovengrens voor alle \(x\in[a,b]\) geldt, volgt</p>
$$\sup_{x\in[a,b]}|f(x)+g(x)|\le\sup_{x\in[a,b]}|f(x)|+\sup_{x\in[a,b]}|g(x)|.$$
<p><b>3. De continue maximumnorm.</b> In \(C[a,b]\) is</p>
$$\|f\|=\max_{x\in[a,b]}|f(x)| \tag{3.26}$$
<p>een norm, de continue maximumnorm of max-norm. Daarmee is ook bewezen dat (3.11) een afstand is in \(C[a,b]\). Dat hadden we in de vorige les nog niet bewezen.</p>
<p><b>4. De \(L^p\)-norm.</b> In \(C[a,b]\) is</p>
$$\|f\|_p=\Bigl(\int_a^bw(x)\,|f(x)|^p\,\mathrm dx\Bigr)^{1/p},\quad p\ge1,\ w(x)\gt0, \tag{3.27}$$
<p>een norm. De driehoeksongelijkheid is hier de <b>ongelijkheid van Minkowski</b>, die in de analyse bewezen wordt (bijvoorbeeld [NS82, p. 548]).</p>
$$\begin{aligned}\Bigl(\int_a^bw\,|f+g|^p\,\mathrm dx\Bigr)^{1/p}&\le\Bigl(\int_a^bw\,|f|^p\,\mathrm dx\Bigr)^{1/p}\\&\quad+\Bigl(\int_a^bw\,|g|^p\,\mathrm dx\Bigr)^{1/p}.\end{aligned}$$
<p>Voor \(p=2\) volgt in de les over unitaire ruimten een eenvoudig bewijs.</p>
<p><b>5. De ruimten \(L^p[a,b]\).</b> Voor \(1\le p\lt\infty\) is (3.27) met \(w(x)\equiv1\) een klassieke norm op \(L^p[a,b]\). Dat is de \(L^p\)-norm. Het geval \(p=2\) heet de kwadratische norm. Met een ander gewicht spreek je van een gewogen \(L^p\)-norm.</p>
<p><b>6. Begrensde rijen.</b> In \(l^\infty\), de rijen met \(\sup_i|x_i|\lt\infty\), is \(\sup_i|x_i|\) een norm.</p>
<p><b>7. Sommeerbare rijen.</b> In \(l^p\), de \(p\)-sommeerbare rijen, is</p>
$$\|x\|_p=\Bigl(\sum_{i=1}^\infty|x_i|^p\Bigr)^{1/p},\quad1\le p\lt\infty, \tag{3.28}$$
<p>een norm. Dat steunt op de discrete ongelijkheid van Minkowski.</p>
$$\Bigl(\sum_{i=1}^\infty|f_i+g_i|^p\Bigr)^{1/p}\le\Bigl(\sum_{i=1}^\infty|f_i|^p\Bigr)^{1/p}+\Bigl(\sum_{i=1}^\infty|g_i|^p\Bigr)^{1/p}.$$
<p><b>8. Eindigdimensionale deelruimten.</b> Ook alle eindigdimensionale deelruimten van deze ruimten zijn genormeerd. In de lineaire algebra toont men aan dat alle eindigdimensionale genormeerde ruimten in zekere zin gelijk zijn. Elke \(n\)-dimensionale vectorruimte over \(\mathbb R\) (\(\mathbb C\)) is isomorf met \(\mathbb R^n\) (\(\mathbb C^n\)). Ook de normen zijn er equivalent. Convergeert een rij volgens één norm, dan convergeert ze volgens elke andere norm. Dat heet de stelling van de <b>equivalentie van normen</b>.</p>
<p>In \(\mathbb R^2\) zie je dat concreet. Voor elke \(\mathbf x\) geldt</p>
$$\|\mathbf x\|_\infty\le\|\mathbf x\|_2\le\|\mathbf x\|_1\le2\|\mathbf x\|_\infty.$$
<p>Voor \((1,1)\) staat er \(1\le\sqrt2\le2\le2\). Voor \((1,0)\) zijn de drie normen gelijk. In \(\mathbb R^n\) wordt de laatste constante \(n\), want \(\|\mathbf x\|_1\le n\|\mathbf x\|_\infty\).</p>
<p>In oneindige dimensie geldt die equivalentie niet. Neem \(f_n(x)=x^n\) op \([0,1]\). Dan is \(\|f_n\|_\infty=1\) voor elke \(n\), maar</p>
$$\|f_n\|_2=\Bigl(\int_0^1x^{2n}\,\mathrm dx\Bigr)^{1/2}=\frac1{\sqrt{2n+1}}\to0.$$
<p>In de kwadratische norm gaat \(f_n\) naar de nulfunctie, in de maximumnorm niet. De demo laat dat zien.</p></div>`);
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
});
