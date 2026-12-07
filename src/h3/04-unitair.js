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

    add(root, tex`<div class="prose"><h2>Demo, welke \(p\)-norm haalt de parallellogramregel?</h2>
<p><b>De vraag.</b> Neem \(\mathbf x=(1,0)\) en een vector \(\mathbf y\) onder hoek \(\varphi\), met \(\|\mathbf y\|_p=1\). Dan is het rechterlid van de parallellogramregel altijd \(2(1+1)=4\). Voor welke \(p\) is het linkerlid \(\|\mathbf x+\mathbf y\|_p^2+\|\mathbf x-\mathbf y\|_p^2\) ook 4, voor elke hoek?</p>
<p><b>Wat je ziet.</b> Links het parallellogram met zijden \(\mathbf x\) en \(\mathbf y\) en de diagonalen \(\mathbf x+\mathbf y\) en \(\mathbf x-\mathbf y\), samen met de eenheidsbol van de \(p\)-norm. Rechts de verhouding linkerlid gedeeld door rechterlid, voor elke hoek. De groene stippellijn is \(p=2\). De stip hoort bij de gekozen hoek.</p>
<p><b>Probeer dit.</b> Begin bij \(p=1\) en schuif de hoek. Kies dan een andere \(p\) tot de curve vlak wordt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let p = 1, ph = 90;
      const unitY = (q, deg) => { const t = deg * Math.PI / 180, ny = pnorm2(Math.cos(t), Math.sin(t), q); return [Math.cos(t) / ny, Math.sin(t) / ny]; };
      const lhs = (q, y) => pnorm2(1 + y[0], y[1], q) ** 2 + pnorm2(1 - y[0], -y[1], q) ** 2;
      const phis = linspace(0, 180, 181), ratio = q => phis.map(d => [d, lhs(q, unitY(q, d)) / 4]);
      const draw = () => {
        const y = unitY(p, ph), r = ratio(p), dev = Math.max(...r.map(q => Math.abs(q[1] - 1))), ok = dev < 1e-9, pl = p === Infinity ? '∞' : p;
        const S = 52, cx = 110, cy = 120, X = u => cx + S * u, Y = v => cy - S * v;
        const path = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join(' ') + 'Z';
        const ar = (a, b, col, w = 2.2, dash = '') => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#h3pa)"/>`;
        const svg = `<svg viewBox="0 0 230 230" style="max-width:260px;width:100%;display:block;margin:0 auto" role="img" aria-label="parallellogram met x en y">
<defs><marker id="h3pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
<line x1="0" y1="${cy}" x2="230" y2="${cy}" stroke="var(--line)"/><line x1="${cx}" y1="0" x2="${cx}" y2="230" stroke="var(--line)"/>
<path d="${path(ballPath(p, 1))}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1" opacity=".5"/>
<path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${X(1 + y[0])} ${Y(y[1])}L${X(y[0])} ${Y(y[1])}Z" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>
${ar([0, 0], [1 + y[0], y[1]], 'var(--warm)', 2.4)}${ar(y, [1, 0], 'var(--hot)', 2.4)}${ar([0, 0], [1, 0], 'var(--ink)')}${ar([0, 0], y, 'var(--ink)')}
<text x="${X(0.5)}" y="${Y(0) + 15}" text-anchor="middle" style="fill:var(--ink);font-size:12px">x</text>
<text x="${X(y[0] / 2) - 10}" y="${Y(y[1] / 2)}" text-anchor="end" style="fill:var(--ink);font-size:12px">y</text></svg>`;
        const L = lhs(p, y);
        out.innerHTML = `<div class="split"><div>${svg}<p class="caption" style="text-align:center">oranje x + y, rood x − y</p></div><div>${ui.plot({ x: [0, 180], y: [0.4, 2.1], xticks: [0, 45, 90, 135, 180], xlabel: 'hoek φ (graden)', ylabel: 'links / rechts', height: 220, aria: 'verhouding van de twee leden per hoek',
          series: [{ pts: ratio(2), color: 'var(--ok)', dash: '5 4', width: 1.4, label: 'p = 2' }, { pts: r, color: 'var(--accent)', width: 2, label: `p = ${pl}` }, { pts: [[ph, L / 4]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met p = 2 is ‖x + y‖² + ‖x − y‖² = ${nl(L, 3)} = 4 voor elke hoek. Enkel de 2-norm komt van een scalair product.`
            : `Met p = ${pl} en φ = ${ph}° is ‖x + y‖² + ‖x − y‖² = ${nl(L, 3)}, niet 4. Over alle hoeken wijkt de verhouding tot ${nl(100 * dev, 0)}% af van 1.`, ok);
      };
      const selP = ui.select(c, 'p', [{ v: '1', t: '1' }, { v: '1.5', t: '1.5' }, { v: '2', t: '2' }, { v: '3', t: '3' }, { v: 'inf', t: '∞' }], v => { p = v === 'inf' ? Infinity : +v; draw(); }, '1');
      ui.slider(c, { label: 'hoek φ', min: 0, max: 180, step: 5, value: 90, fmt: v => v + '°' }, v => { ph = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(selP, '2'));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Enkel voor \(p=2\) is de verhouding overal 1. Bij \(\varphi=90^\circ\) is \(\mathbf y=(0,1)\). Voor \(p=1\) zijn beide diagonalen dan 2 lang, dus het linkerlid is \(4+4=8\), twee keer te veel. Voor \(p=\infty\) zijn beide diagonalen 1 lang, het linkerlid is 2, de helft. Hoe verder \(p\) van 2 ligt, hoe groter de afwijking. Volgens Stelling 3.3.5 komt een norm van een scalair product als en slechts als de parallellogramregel geldt. Van alle \(p\)-normen is de 2-norm dus de enige met een scalair product.</p></div>`);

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
