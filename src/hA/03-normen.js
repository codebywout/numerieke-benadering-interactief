/* =====================================================================
   Bijlage A · stap 3: Inwendig product, orthogonaliteit, normen (§A.3)
   ===================================================================== */
const pnorm = (v, p) => (p === Infinity ? Math.max(...v.map(Math.abs)) : v.reduce((s, x) => s + Math.abs(x) ** p, 0) ** (1 / p));
const pball = (p, r = 1, N = 360) => Array.from({ length: N }, (_, k) => { const t = 2 * Math.PI * k / N, u = [Math.cos(t), Math.sin(t)], n = pnorm(u, p); return [r * u[0] / n, r * u[1] / n]; });

lessons.push({
  id: 'hA-normen', title: 'Inwendig product, orthogonaliteit en normen',
  lead: 'Hoe meet je lengtes en hoeken in ℂᵐ? Met het inwendig product, waarin een complex toegevoegde zit. Daarna komen orthogonale en unitaire matrices, vectornormen, matrixnormen, en waarom unitaire matrices normen bewaren.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In het vlak meet je de lengte van een vector met Pythagoras, en je ziet of twee vectoren loodrecht staan met het scalair product. Deze les doet hetzelfde in \(\mathbb C^m\). Daarvoor heb je een complex toegevoegde nodig. Zonder die toegevoegde zou de lengte van een vector negatief of zelfs complex kunnen zijn.</p>
<p>Daarna komen de normen. Een vectornorm meet de grootte van een vector. Er zijn er verschillende, zoals de som of het maximum van de absolute waarden. Een matrixnorm meet hoeveel een matrix een vector hoogstens kan uitrekken.</p>
<p>Unitaire matrices zijn de draaiingen en spiegelingen van \(\mathbb C^m\). Ze veranderen de lengte van een vector niet. Daarom gebruikt de cursus ze zo vaak, bijvoorbeeld bij Givens en Householder in hoofdstuk 2.</p>

<h2>Inwendig product</h2>
<p>Het <b>inwendig product</b> van twee vectoren \(x,y\in\mathbb C^m\) is het product van de complex toegevoegd getransponeerde van \(x\) met \(y\).</p>
$$(x,y)=x^*y=\sum_{i=1}^m\bar x_iy_i$$
<p>Bij reële vectoren wordt dat gewoon \((x,y)=x^Ty\). De <b>Euclidische lengte</b> van een vector \(x\in\mathbb C^m\) is</p>
$$\|x\|=\sqrt{x^*x}=\sqrt{\sum_{i=1}^m|x_i|^2}. \tag{A.3}$$
<p>Waarom de complex toegevoegde? Elke term \(\bar x_ix_i=|x_i|^2\) is reëel en positief. Zonder toegevoegde zou je \(x_i^2\) optellen. Voor \(x=(\mathrm i)\) geeft dat \(x^Tx=\mathrm i^2=-1\), en dat kan geen lengte in het kwadraat zijn.</p>
<p>Ook voor orthogonaliteit maakt het verschil. Neem \(x=(1,\mathrm i)^T\) en \(y=(1,-\mathrm i)^T\). Dan is \(x^*y=1\cdot1+\bar{\mathrm i}\cdot(-\mathrm i)=1+(-\mathrm i)(-\mathrm i)=1+\mathrm i^2=0\). Deze vectoren staan dus loodrecht op elkaar. Zonder toegevoegde zou je \(x^Ty=1+\mathrm i\cdot(-\mathrm i)=2\) vinden.</p>

<h2>Orthogonaliteit</h2>
<p>Twee vectoren \(x\) en \(y\) zijn <b>orthogonaal</b> als \((x,y)=x^*y=0\). Een vector \(x\) is orthogonaal tot een deelverzameling \(\mathcal D\subset\mathbb C^m\), genoteerd \(x\perp\mathcal D\), als \(x\) orthogonaal is tot elk element van \(\mathcal D\). Dat betekent \(x^*y=0\) voor alle \(y\in\mathcal D\).</p>
<p>Twee verzamelingen vectoren \(X=\{x_1,\dots,x_n\}\) en \(Y=\{y_1,\dots,y_m\}\) zijn orthogonaal als elke vector van \(X\) orthogonaal is tot elke vector van \(Y\).</p>
$$x_i^*y_j=0,\qquad\forall i\in\{1,\dots,n\},\ \forall j\in\{1,\dots,m\}$$
<p>Een verzameling vectoren \(X=\{x_1,\dots,x_n\}\) is zelf <b>orthogonaal</b> als elk element orthogonaal is op elk ander element, dus \(x_i^*x_j=0\) voor \(i\neq j\). Ze is <b>orthonormaal</b> als ze bovendien uit vectoren met lengte 1 bestaat. Met de Kronecker-delta schrijf je dat kort als \(x_i^*x_j=\delta_{ij}\), waarbij</p>
$$\delta_{ij}=\begin{cases}0&\text{als }i\neq j,\\1&\text{als }i=j.\end{cases}$$
<p>Een vierkante matrix \(U\in\mathbb C^{m\times m}\) is <b>unitair</b> als ze orthonormale kolommen heeft. Dan is \(U^*U=I\), of \(U^{-1}=U^*\). Automatisch geldt dan ook \(UU^*=I\), dus ook de rijen van \(U\) zijn orthonormaal. Een reële unitaire matrix \(Q\in\mathbb R^{m\times m}\), met \(Q^TQ=I\), heet een <b>orthogonale matrix</b>. Let op de naam. Een orthogonale matrix heeft ortho<i>normale</i> kolommen.</p>
<p>Een voorbeeld. Neem \(U=\tfrac1{\sqrt2}\) maal de matrix met rijen \((1,1)\) en \((\mathrm i,-\mathrm i)\). De kolommen zijn \(c_1=(1,\mathrm i)^T/\sqrt2\) en \(c_2=(1,-\mathrm i)^T/\sqrt2\). Hun lengte is 1, want \(\|c_j\|^2=\tfrac12(1+|\mathrm i|^2)=1\). En \(c_1^*c_2=\tfrac12(1+\mathrm i^2)=0\), zoals hierboven. Dus \(U^*U=I\), en \(U\) is unitair.</p>
<p>Gegeven een deelruimte \(\mathcal D\) van \(\mathbb C^m\), heet</p>
$$\mathcal D^\perp=\{x\in\mathbb C^m:x\perp\mathcal D\}=\{x\in\mathbb C^m:x^*y=0,\ \forall y\in\mathcal D\}$$
<p>het <b>orthogonaal complement</b> van \(\mathcal D\). Stel dat \(\mathcal D=\langle a_1,\dots,a_n\rangle\) een deelruimte van dimensie \(n\lt m\) is, en dat \(A=[a_1\ \cdots\ a_n]=QR\) een volledige QR-factorisatie is, met \(Q=[q_1\ \cdots\ q_m]\). Dan is</p>
$$\mathcal D^\perp=\langle q_{n+1},\dots,q_m\rangle.$$
<p>De eerste \(n\) kolommen van \(Q\) spannen namelijk \(\mathcal D\) op. De overige kolommen staan loodrecht op die eerste \(n\), en dus op heel \(\mathcal D\).</p>

<h2>Vectornormen</h2>
<p>Belangrijke vectornormen voor \(x\in\mathbb C^m\) zijn</p>
$$\|x\|_1=\sum_{i=1}^m|x_i|,\qquad\|x\|_2=\sqrt{\sum_{i=1}^m|x_i|^2}=\sqrt{x^*x},\qquad\|x\|_\infty=\max_{1\le i\le m}|x_i|.$$
<p>Meer algemeen is de vector-\(p\)-norm, voor \(p\in[1,\infty)\),</p>
$$\|x\|_p=\Bigl(\sum_{i=1}^m|x_i|^p\Bigr)^{1/p}.$$
<p>De 2-norm is de norm die bij het inwendig product hoort, zie (A.3). Een voorbeeld. Voor \(x=(2,-1,2)^T\) is \(\|x\|_1=2+1+2=5\), \(\|x\|_2=\sqrt{4+1+4}=3\) en \(\|x\|_\infty=2\).</p>

<h2>Matrixnormen</h2>
<p>Elke vector-\(p\)-norm bepaalt een matrix-\(p\)-norm via de formule</p>
$$\|A\|_p=\max_{x\neq0}\frac{\|Ax\|_p}{\|x\|_p}.$$
<p>Dat heet de <b>geïnduceerde</b> matrix-\(p\)-norm. Je kan ze zien als de grootste versterking die de afbeelding \(A\) geeft, gemeten in de vector-\(p\)-norm. De meest gebruikte is de geïnduceerde 2-norm, ook <b>spectrale norm</b> genoemd.</p>
$$\|A\|_2=\max_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}$$
<p>Er geldt \(\|A\|_2=\sigma_1\), met \(\sigma_1\) de grootste singuliere waarde van \(A\). Voor \(p=1\) en \(p=\infty\) bestaan eenvoudige formules. \(\|A\|_1\) is de grootste kolomsom van de absolute waarden, en \(\|A\|_\infty\) de grootste rijsom. De demo hieronder toont waarom.</p>
<p>De <b>Frobenius-norm</b> is</p>
$$\|A\|_F=\sqrt{\sum_{i=1}^m\sum_{j=1}^n|a_{ij}|^2}.$$
<p>Zet je alle elementen van de matrix in één lange vector, dan is de Frobenius-norm de 2-norm van die vector. De Frobenius-norm is <b>geen</b> geïnduceerde norm. Elke geïnduceerde norm geeft \(\|I\|=1\), want \(Ix=x\). Maar \(\|I_n\|_F=\sqrt n\).</p>
<p>Een voorbeeld. Neem \(A\) met rijen \((1,-2)\) en \((0,3)\). De kolomsommen van de absolute waarden zijn \(1\) en \(5\), dus \(\|A\|_1=5\). De rijsommen zijn \(3\) en \(3\), dus \(\|A\|_\infty=3\). En \(\|A\|_F=\sqrt{1+4+9}=\sqrt{14}\).</p>

<h2>Unitaire matrices bewaren normen</h2>
<p>Een unitaire transformatie bewaart de 2-norm en de Frobenius-norm. Voor matrices en vectoren met passende dimensies geldt</p>
$$U\in\mathbb C^{m\times m},\ U^*U=I\ \Rightarrow\ \|Ux\|_2=\|x\|_2,\quad\|UA\|_2=\|A\|_2,\quad\|UA\|_F=\|A\|_F.$$
<p>De eerste gelijkheid volgt direct uit (A.3). Er geldt \(\|Ux\|_2^2=(Ux)^*(Ux)=x^*U^*Ux=x^*x=\|x\|_2^2\). De tweede volgt daaruit, want \(\|UAx\|_2=\|Ax\|_2\) voor elke \(x\). De maximale versterking verandert dus niet. Voor de derde pas je de eerste toe op elke kolom van \(A\). De kolommen van \(UA\) zijn \(Ua_j\), en die hebben dezelfde lengte als \(a_j\).</p>
<p>Werk je enkel in \(\mathbb R^m\), dan wordt deze eigenschap eenvoudiger gezegd. Een orthogonale transformatie bewaart de 2-norm en de Frobenius-norm.</p>

<h2>Demo, eenheidsbol en geïnduceerde norm</h2>
<p><b>De vraag.</b> Neem \(A\) met rijen \((1,-2)\) en \((0,3)\). Voor welke \(p\) is de geïnduceerde norm \(\|A\|_p\) het grootst?</p>
<p><b>Wat je ziet.</b> De eenheidsbol \(\{x:\|x\|_p=1\}\) (blauw) en zijn beeld onder \(A\) (oranje). De gestippelde bol heeft straal \(\|A\|_p\). Het is de kleinste \(p\)-bol die het beeld omvat. De pijlen tonen een \(x\) waar de versterking maximaal is, en \(Ax\).</p>
<p><b>Probeer dit.</b> Loop alle waarden van \(p\) af en vergelijk de straal van de gestippelde bol. Probeer daarna de rotatie. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const mats = { vb: [[1, -2], [0, 3]], sym: [[2, 1], [1, 2]], rot: [[0.8, -0.6], [0.6, 0.8]], diag: [[2, 0], [0, 0.5]] };
      const PS = ['1', '1.5', '2', '4', 'inf'], pv = k => (k === 'inf' ? Infinity : +k), pl = k => (k === 'inf' ? '∞' : k);
      let mk = 'vb', pk = '2';
      const normP = (A, k) => { const p = pv(k); return Math.max(...pball(p, 1, 720).map(([x, y]) => pnorm([A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y], p))); };
      const draw = () => {
        const A = mats[mk], p = pv(pk), ball = pball(p, 1, 720);
        const img = ball.map(([x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y]);
        let best = 0, bi = 0; img.forEach((v, i) => { const n = pnorm(v, p); if (n > best) { best = n; bi = i; } });
        const R = Math.max(1.5, Math.ceil(1.1 * Math.max(...img.flat().map(Math.abs), best)));
        const all = PS.map(k => normP(A, k)), mx = Math.max(...all), ok = best >= mx - 1e-3 && all.some(v => v < mx - 1e-3);
        out.innerHTML = plane({ R, label: 'eenheidsbol en beeld', polys: [{ pts: ball, fill: 'var(--accent)', c: 'var(--accent)' }, { pts: img, fill: 'var(--warm)', c: 'var(--warm)' }, { pts: pball(p, best, 360), c: 'var(--muted)', w: 1.2, dash: '4 3' }],
          arrows: [{ v: ball[bi], c: 'var(--accent)', t: 'x' }, { v: img[bi], c: 'var(--hot)', t: 'Ax' }] })
          + `<p class="caption">${PS.map((k, i) => `‖A‖${k === 'inf' ? '∞' : k.replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q])} = ${nl(all[i], 2)}`).join(' · ')}</p>`
          + DEMO.note(ok
            ? `Gevonden. Voor deze matrix is ‖A‖ het grootst bij p = ${pl(pk)}, met ${nl(best, 3)}.`
            : `Bij p = ${pl(pk)} is ‖A‖ = ${nl(best, 3)}.${all.every(v => v > mx - 1e-3) ? ' Voor deze matrix is de norm voor elke p gelijk.' : ''}`, ok);
      };
      const sel = ui.select(c, 'matrix A', [{ v: 'vb', t: 'rijen (1,−2), (0,3)' }, { v: 'sym', t: 'symmetrisch' }, { v: 'rot', t: 'rotatie' }, { v: 'diag', t: 'diag(2, 0.5)' }], v => { mk = v; draw(); }, mk);
      const selP = ui.select(c, 'norm p', PS.map(k => ({ v: k, t: k === 'inf' ? 'p = ∞' : 'p = ' + k })), v => { pk = v; draw(); }, pk);
      DEMO.answer(c, 'toon het antwoord', () => { const A = mats[mk], all = PS.map(k => normP(A, k)); DEMO.setSelect(selP, PS[all.indexOf(Math.max(...all))]); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor deze \(A\) is \(\|A\|_1=5\) het grootst, de grootste kolomsom. Daarna volgen \(\|A\|_2=\sigma_1\approx3.65\) en \(\|A\|_\infty=3\), de grootste rijsom. De 1-bol is een ruit, de 2-bol een cirkel en de \(\infty\)-bol een vierkant. Bij \(p=1\) ligt het maximum altijd in een hoekpunt \(\pm e_j\). Daarom is \(\|A\|_1\) de grootste kolomsom. Bij \(p=\infty\) ligt het in een hoekpunt \((\pm1,\pm1)\), en dat geeft de grootste rijsom. Voor de rotatie is \(\|Q\|_2=1\), want het beeld van de cirkel is weer de cirkel. Met \(p=1\) of \(p=\infty\) is dezelfde rotatie wel een versterking.</p></div>`);
    ui.quiz(root, { q: 'Q is een reële orthogonale n×n-matrix. Wat is ‖Q‖_F?',
      opts: ['√n', '1', 'n', 'hangt van Q af'], correct: 0,
      why: 'Door de unitaire invariantie is ‖Q‖_F = ‖Q·I‖_F = ‖I‖_F = √n. Anders gezegd, Q heeft n kolommen van lengte 1. De spectrale norm is wel 1.' });
  },
});
