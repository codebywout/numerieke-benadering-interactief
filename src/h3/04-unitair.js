/* =====================================================================
   Hoofdstuk 3 · stap 4: Unitaire ruimte en orthogonaliteit (§3.3)
   ===================================================================== */
lessons.push({
  id: 'h3-unitair', title: 'Scalair product en orthogonaliteit',
  lead: 'Een scalair product geeft een norm, en daarmee een afstand. Alleen normen die aan de parallellogramregel voldoen komen zo tot stand, en die zijn automatisch strikt.',
  build(root) {
    add(root, tex`<div class="prose"><p>Een <b>unitaire ruimte</b> (prehilbertruimte) is een vectorruimte met een scalair product. Daarmee kan je over hoeken en loodrechte stand spreken, zoals in \(\mathbb C^m\).</p></div>`);
    add(root, B('definitie', ': Definitie 3.3.7 en 3.3.8, scalair product', tex`<p>Een vectorruimte \(V\) over \(\mathbb C\) is <b>unitair</b> als elk paar \(\mathbf x,\mathbf y\) een complex getal \((\mathbf x,\mathbf y)\) krijgt met</p>
$$\begin{aligned}&(\mathbf x,a\mathbf y)=a(\mathbf x,\mathbf y),\quad a\in\mathbb C,\\&(\mathbf x+\mathbf y,\mathbf z)=(\mathbf x,\mathbf z)+(\mathbf y,\mathbf z),\\&(\mathbf x,\mathbf y)=\overline{(\mathbf y,\mathbf x)},\\&(\mathbf x,\mathbf x)\gt0\ \text{als}\ \mathbf x\ne\mathbf 0.\end{aligned}$$
<p>Uit de derde eis is \((\mathbf x,\mathbf x)\) reëel, en uit de eerste en derde \((a\mathbf x,\mathbf y)=\bar a(\mathbf x,\mathbf y)\): lineair in het tweede argument, toegevoegd lineair in het eerste. Over \(\mathbb R\) vallen de strepen weg en is het scalair product symmetrisch.</p>`));
    add(root, tex`<div class="prose"><p>In elke unitaire ruimte geldt de <b>ongelijkheid van Cauchy-Schwarz</b>:</p>
$$|(\mathbf x,\mathbf y)|\le\sqrt{(\mathbf x,\mathbf x)}\,\sqrt{(\mathbf y,\mathbf y)} .$$
<h2>Van scalair product naar norm</h2>
<p><b>Stelling 3.3.4.</b> Elke unitaire ruimte is genormeerd, met de <b>natuurlijke norm</b></p>
$$\|\mathbf x\|=\sqrt{(\mathbf x,\mathbf x)} .$$</div>`);
    add(root, P(tex`<p>Enkel de driehoeksongelijkheid vraagt werk. Voor \(\mathbf x+\mathbf y\ne\mathbf 0\), met Cauchy-Schwarz:</p>
$$\begin{aligned}\|\mathbf x+\mathbf y\|^2&=(\mathbf x,\mathbf x+\mathbf y)+(\mathbf y,\mathbf x+\mathbf y)\\&\le\|\mathbf x\|\,\|\mathbf x+\mathbf y\|+\|\mathbf y\|\,\|\mathbf x+\mathbf y\| .\end{aligned}$$
<p>Deel door \(\|\mathbf x+\mathbf y\|\gt0\). (Strikt genomen gebruik je \(\mathrm{Re}\) van de termen, die ook door Cauchy-Schwarz begrensd zijn.)</p>`));
    add(root, tex`<div class="prose"><p><b>Stelling 3.3.5.</b> Een genormeerde ruimte is unitair, met een scalair product dat de norm geeft, als en slechts als de <b>parallellogramregel</b> geldt:</p>
$$\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2=2\big(\|\mathbf x\|^2+\|\mathbf y\|^2\big).$$
<p>In het vlak: de som van de kwadraten van de diagonalen van een parallellogram is de som van de kwadraten van de vier zijden.</p></div>`);
    add(root, P(tex`<p><b>Nodig.</b> Werk uit; de kruistermen heffen elkaar op:</p>
$$\begin{aligned}&(\mathbf x+\mathbf y,\mathbf x+\mathbf y)+(\mathbf x-\mathbf y,\mathbf x-\mathbf y)\\&\quad=2(\mathbf x,\mathbf x)+2(\mathbf y,\mathbf y).\end{aligned}$$
<p><b>Voldoende</b> (reëel geval). Toon aan dat de <b>polarisatieformule</b> \((\mathbf x,\mathbf y)=\tfrac14\big(\|\mathbf x+\mathbf y\|^2-\|\mathbf x-\mathbf y\|^2\big)\) een scalair product is met natuurlijke norm \(\|\cdot\|\). Dat bewijs is technisch en laten we weg.</p>`));

    const d = ui.demo(root, 'Experiment', 'Welke p-norm haalt de parallellogramregel?',
      tex`Neem \(\mathbf x=(1,0)\) en een eenheidsvector \(\mathbf y\) onder hoek \(\varphi\), beide genormaliseerd in de \(p\)-norm. We tekenen de verhouding linkerlid/rechterlid van de parallellogramregel als functie van \(\varphi\).`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let p = 1;
    const draw = () => {
      const phis = linspace(0, 180, 181), ratio = q => phis.map(ph => {
        const t = ph * Math.PI / 180, ny = pnorm2(Math.cos(t), Math.sin(t), q), y = [Math.cos(t) / ny, Math.sin(t) / ny];
        const L = pnorm2(1 + y[0], y[1], q) ** 2 + pnorm2(1 - y[0], -y[1], q) ** 2; return [ph, L / 4];
      });
      const r = ratio(p), mn = Math.min(...r.map(q => q[1])), mx = Math.max(...r.map(q => q[1]));
      out.innerHTML = ui.plot({ x: [0, 180], y: [0.4, 2.1], xlabel: 'hoek φ (graden)', ylabel: 'links / rechts', height: 230,
        series: [{ pts: ratio(2), color: 'var(--ok)', dash: '5 4', label: 'p = 2' }, { pts: r, color: 'var(--accent)', label: `p = ${p === Infinity ? '∞' : p}` }] })
        + `<div class="readout"><span class="chip"><b>min</b>${nl(mn, 3)}</span><span class="chip"><b>max</b>${nl(mx, 3)}</span><span class="chip ${mx - mn < 1e-9 ? 'good' : 'warn'}"><b>parallellogramregel</b>${mx - mn < 1e-9 ? 'geldt overal' : 'faalt'}</span></div>`;
    };
    ui.select(c, 'norm', [{ v: '1', t: 'p = 1' }, { v: '1.5', t: 'p = 1.5' }, { v: '2', t: 'p = 2' }, { v: '3', t: 'p = 3' }, { v: 'inf', t: 'p = ∞' }], v => { p = v === 'inf' ? Infinity : +v; draw(); }, '1');
    draw();
    ui.info(d, 'Het rechterlid is 2(1 + 1) = 4. Enkel voor p = 2 is de verhouding overal 1. Bij φ = 90° is y = (0, 1): voor p = 1 is de verhouding dan 2, voor p = ∞ is ze 1/2. Hoe verder p van 2, hoe groter de afwijking.');

    add(root, tex`<div class="prose"><p><b>Stelling 3.3.6.</b> De eenheidsbol van een unitaire ruimte is strikt convex.</p></div>`);
    add(root, P(tex`<p>Neem \(\mathbf x\ne\mathbf y\) met \(\|\mathbf x\|=\|\mathbf y\|=1\). De parallellogramregel geeft</p>
$$\|\mathbf x+\mathbf y\|^2=4-\|\mathbf x-\mathbf y\|^2\lt4,$$
<p>dus \(\|\mathbf x+\mathbf y\|\lt2\).</p>`));
    add(root, B('samenvatting', ': de keten van ruimten', tex`<p>unitair \(\subset\) genormeerd \(\subset\) metrisch. Een scalair product geeft een norm \(\sqrt{(\mathbf x,\mathbf x)}\), een norm geeft een afstand \(\|\mathbf x-\mathbf y\|\). In een unitaire ruimte is de natuurlijke norm strikt, dus (Stelling 3.2.3) bestaat de beste benadering in een eindigdimensionale deelruimte en is ze uniek. Cauchy-Schwarz schrijf je nu als \(|(\mathbf x,\mathbf y)|\le\|\mathbf x\|\,\|\mathbf y\|\).</p>`));

    add(root, tex`<div class="prose"><h2>Voorbeelden</h2>
<p><b>Eindige dimensie.</b> Kies een basis \(\mathbf e_1,\dots,\mathbf e_n\) en noteer \(g_{ij}=(\mathbf e_i,\mathbf e_j)\). Dan is</p>
$$(\mathbf x,\mathbf y)=\sum_{i,j}g_{ij}\,\bar x_iy_j=X^*GY,$$
<p>met \(X,Y\) de coördinaatvectoren. \(G\) heet de <b>fundamentele metrische matrix</b>; ze is Hermitisch positief definiet (zie de volgende stap). Voor een orthonormale basis is \(G=I\): het klassieke scalair product, met als natuurlijke norm de 2-norm.</p>
<p><b>Geen scalair product:</b> de \(p\)-normen met \(p\ne2\) in \(\mathbb R^n\) en \(l^p\), de maximumnorm in \(C[a,b]\), en de \(L^p\)-normen met \(p\ne2\). Ze schenden de parallellogramregel.</p>
<p><b>Wel:</b> \(l^2\) met \((\mathbf x,\mathbf y)=\sum_i\bar x_iy_i\), en \(C([a,b],w)\) en \(L^2[a,b]\) met</p>
$$(f,g)=\int_a^bw(x)\,\overline{f(x)}\,g(x)\,\mathrm dx .$$
<p>In reële ruimten valt de streep weg.</p></div>`);
    add(root, B('voorbeeld', ': de parallellogramregel faalt in l∞ en voor de 1-norm', tex`<p><b>Gegeven.</b> \(\mathbf x=(1,1,0,\dots)\), \(\mathbf y=(1,-1,0,\dots)\).</p>
<h4>1. In \(l^\infty\)</h4>
<p>\(\|\mathbf x\|_\infty=\|\mathbf y\|_\infty=1\), \(\|\mathbf x+\mathbf y\|_\infty=\|(2,0,\dots)\|_\infty=2\), \(\|\mathbf x-\mathbf y\|_\infty=2\). Links \(4+4=8\), rechts \(2(1+1)=4\).</p>
<h4>2. In de 1-norm</h4>
<p>\(\|\mathbf x\pm\mathbf y\|_1=2\), links \(8\). \(\|\mathbf x\|_1=\|\mathbf y\|_1=2\), rechts \(2(4+4)=16\).</p>
<p><b>Besluit.</b> \(8\ne4\) en \(8\ne16\): geen van beide normen komt van een scalair product.</p>`));
    add(root, B('voorbeeld', ': maximumnorm, f = 1 en g(x) = x', tex`<p><b>Gegeven.</b> \(f=1\), \(g(x)=x\) op \([0,1]\), de maximumnorm.</p>
<h4>Uitwerking</h4>
<p>\(\max|f+g|=2\), \(\max|f-g|=1\): links \(4+1=5\). \(\max|f|=\max|g|=1\): rechts \(2(1+1)=4\).</p>
<p><b>Besluit.</b> \(5\ne4\): de maximumnorm komt niet van een scalair product.</p>`));
    add(root, B('voorbeeld', ': grammatrix van {1, x} op [0, 1]', tex`<p><b>Gegeven.</b> \(\mathcal P_1[0,1]\), basis \(\mathbf e_1=1\), \(\mathbf e_2=x\), scalair product \(\int_0^1fg\,\mathrm dx\).</p>
<h4>1. De matrix</h4>
$$G=\begin{bmatrix}(1,1)&(1,x)\\(x,1)&(x,x)\end{bmatrix}=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}.$$
<h4>2. Een norm uitrekenen met G</h4>
<p>Voor \(a+bx\), met \(X=(a,b)^T\): \(\|a+bx\|^2=X^TGX\) \(=a^2+ab+\tfrac13b^2\).</p>
<p><b>Controle</b> voor \(1+x\): \(\int_0^1(1+x)^2\,\mathrm dx=\tfrac73\) en \(1+1+\tfrac13=\tfrac73\). ✓</p>
<p><b>Besluit.</b> \(G\) is symmetrisch positief definiet (\(\det G=\tfrac1{12}\gt0\)), maar geen eenheidsmatrix: de basis is scheef.</p>`));

    add(root, tex`<div class="prose"><h2>Orthogonaliteit</h2>
<p><b>Definitie 3.3.9.</b> \(\mathbf x\perp\mathbf y\) als \((\mathbf x,\mathbf y)=0\). \(\mathbf x\perp D\) als \(\mathbf x\) loodrecht staat op alle elementen van \(D\).</p>
<p><b>Stelling 3.3.7 (Pythagoras).</b> Als \(\mathbf x\perp\mathbf y\), dan \(\|\mathbf x+\mathbf y\|^2=\|\mathbf x\|^2+\|\mathbf y\|^2\). Werk \((\mathbf x+\mathbf y,\mathbf x+\mathbf y)\) uit; de kruistermen zijn nul.</p></div>`);
    add(root, B('voorbeeld', ': Pythagoras voor 1 en x op [−1, 1]', tex`<p><b>Gegeven.</b> \(L^2[-1,1]\), \(w\equiv1\), \(f=1\), \(g(x)=x\).</p>
<h4>Uitwerking</h4>
<p>\((1,x)=\int_{-1}^1x\,\mathrm dx=0\), dus \(1\perp x\). Dan</p>
$$\|1+x\|^2=\int_{-1}^1(1+2x+x^2)\,\mathrm dx=\tfrac83,$$
$$\|1\|^2+\|x\|^2=2+\tfrac23=\tfrac83 .$$
<p><b>Besluit.</b> Op \([-1,1]\) staan 1 en \(x\) loodrecht; op \([0,1]\) niet (daar is \((1,x)=\tfrac12\)). Orthogonaliteit hangt af van het interval en het gewicht.</p>`));
    ui.quiz(root, { q: 'Welke norm komt van een scalair product?',
      opts: ['De maximumnorm op C[0, 1]', '‖f‖ = (∫₀¹ eˣ f(x)² dx)^½', '‖x‖₄ op ℝ³'], correct: 1,
      why: 'Het tweede is de natuurlijke norm van het gewogen scalair product (f, g) = ∫ eˣ f g dx, met een positief gewicht. De andere twee schenden de parallellogramregel.' });
  },
  kern: [
    tex`Scalair product: lineair in het tweede argument, \((\mathbf x,\mathbf y)=\overline{(\mathbf y,\mathbf x)}\), positief definiet. Cauchy-Schwarz: \(|(\mathbf x,\mathbf y)|\le\|\mathbf x\|\|\mathbf y\|\).`,
    tex`Natuurlijke norm \(\sqrt{(\mathbf x,\mathbf x)}\) (Stelling 3.3.4). Een norm komt van een scalair product als en slechts als de parallellogramregel \(\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2\) \(=2(\|\mathbf x\|^2+\|\mathbf y\|^2)\) geldt (Stelling 3.3.5).`,
    tex`De natuurlijke norm is strikt (Stelling 3.3.6): in een unitaire ruimte bestaat de beste benadering in een eindigdimensionale deelruimte en is ze uniek.`,
    tex`Voorbeelden: \(X^*GY\) met \(G\) hermitisch positief definiet; \(l^2\); \(\int_a^bw\,\bar fg\). Geen scalair product: \(p\ne2\), maximumnorm.`,
    tex`Orthogonaal: \((\mathbf x,\mathbf y)=0\). Pythagoras geldt in elke unitaire ruimte.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \((f,g)\), \(\|f\|\) en \(\|g\|\) voor \(f(x)=1\), \(g(x)=x\) in \(L^2[0,1]\), en controleer Cauchy-Schwarz. Wat is de "hoek" tussen \(f\) en \(g\)?</p>`,
      a: tex`<p>\((f,g)=\tfrac12\), \(\|f\|=1\), \(\|g\|=1/\sqrt3\). Cauchy-Schwarz: \(\tfrac12\le1/\sqrt3\approx0.577\). ✓ \(\cos\theta=\dfrac{1/2}{1/\sqrt3}=\tfrac{\sqrt3}2\), dus \(\theta=30^\circ\).</p>` },
    { t: 'begrip', q: tex`<p>Toon aan dat \((\mathbf x,\mathbf y)=\mathbf x^TG\mathbf y\) met \(G=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) een scalair product is op \(\mathbb R^2\). Is \(\mathbf x^TH\mathbf y\) met \(H=\begin{bmatrix}1&2\\2&1\end{bmatrix}\) er ook een?</p>`,
      a: tex`<p>\(G\) is symmetrisch, dus het product is symmetrisch en bilineair. \(\mathbf x^TG\mathbf x=2x_1^2+2x_1x_2+2x_2^2\) \(=x_1^2+x_2^2+(x_1+x_2)^2\gt0\) voor \(\mathbf x\ne\mathbf 0\). Bij \(H\) is \(\mathbf x=(1,-1)\) een tegenvoorbeeld: \(\mathbf x^TH\mathbf x=1-4+1=-2\lt0\). Niet positief definiet, dus geen scalair product.</p>` },
    { t: 'reken', q: tex`<p>Ga na dat de parallellogramregel faalt voor de maximumnorm met \(f(x)=x\) en \(g(x)=1-x\) op \([0,1]\).</p>`,
      a: tex`<p>\(f+g=1\), \(f-g=2x-1\): \(\max|f+g|=1\), \(\max|f-g|=1\), links \(2\). \(\max|f|=\max|g|=1\), rechts \(4\). \(2\ne4\).</p>` },
    { t: 'examen', q: tex`<p>Bewijs: een unitaire ruimte is strikt genormeerd. Leg uit waarom dit, samen met Stelling 3.2.3, het kleinste-kwadratenprobleem uit hoofdstuk 2 een unieke oplossing \(\hat{\mathbf y}\) geeft.</p>`,
      a: tex`<p>Voor \(\mathbf x\ne\mathbf y\) op de eenheidsbol geeft de parallellogramregel \(\|\mathbf x+\mathbf y\|^2=4-\|\mathbf x-\mathbf y\|^2\lt4\).</p>
<p>\(\mathbb C^m\) met het klassieke scalair product is unitair, \(R(A)\) is een eindigdimensionale deelruimte, dus de beste benadering \(\hat{\mathbf y}\) van \(\mathbf b\) in \(R(A)\) bestaat en is uniek. (De coëfficiënten \(\hat{\mathbf x}\) zijn enkel uniek als \(A\) volle kolomrang heeft.)</p>` },
  ],
});
