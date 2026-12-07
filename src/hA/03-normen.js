/* =====================================================================
   Bijlage A · stap 3: Inwendig product, orthogonaliteit, normen (§A.3)
   ===================================================================== */
const pnorm = (v, p) => (p === Infinity ? Math.max(...v.map(Math.abs)) : v.reduce((s, x) => s + Math.abs(x) ** p, 0) ** (1 / p));
const pball = (p, r = 1, N = 360) => Array.from({ length: N }, (_, k) => { const t = 2 * Math.PI * k / N, u = [Math.cos(t), Math.sin(t)], n = pnorm(u, p); return [r * u[0] / n, r * u[1] / n]; });

lessons.push({
  id: 'hA-normen', title: 'Inwendig product, orthogonaliteit en normen',
  lead: 'Over ℂ hoort er een complex toegevoegde in het inwendig product; anders klopt orthogonaliteit niet. Daarna de vectornormen, de geïnduceerde matrixnormen en de Frobenius-norm, en waarom unitaire matrices normen bewaren.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Inwendig product</h2>
<p>Het <b>inwendig product</b> van \(x,y\in\mathbb C^m\) is</p>
$$(x,y)=x^*y=\sum_{i=1}^m\bar x_iy_i,$$
<p>voor reële vectoren gewoon \(x^Ty\). De <b>Euclidische lengte</b> is</p>
$$\|x\|=\sqrt{x^*x}=\sqrt{\sum_{i=1}^m|x_i|^2}. \tag{A.3}$$
<p>Zonder conjugatie zou \(x^Tx\) negatief of complex kunnen zijn (neem \(x=(\mathrm i)\): \(x^Tx=-1\)).</p></div>`);
    add(root, B('voorbeeld', ': complex inwendig product, conjugatie is verplicht', tex`<p><b>Gegeven.</b> \(x=(1,\mathrm i)^T\) en \(y=(1,-\mathrm i)^T\).</p>
<p>\(x^*y=\bar1\cdot1+\bar{\mathrm i}\cdot(-\mathrm i)\) \(=1+(-\mathrm i)(-\mathrm i)=1+\mathrm i^2=0\): orthogonaal.</p>
<p>Zonder conjugatie: \(x^Ty=1+\mathrm i(-\mathrm i)=1+1=2\).</p>
<p><b>Besluit.</b> Over \(\mathbb C\) is \((x,y)=x^*y\), niet \(x^Ty\).</p>`));
    add(root, tex`<div class="prose"><h2>Orthogonaliteit</h2>
<ul><li>\(x\) en \(y\) zijn <b>orthogonaal</b> als \(x^*y=0\); \(x\perp\mathcal D\) als \(x^*y=0\) voor elke \(y\in\mathcal D\).</li>
<li>Twee verzamelingen \(\{x_i\}\) en \(\{y_j\}\) zijn orthogonaal als \(x_i^*y_j=0\) voor alle \(i,j\).</li>
<li>Een verzameling \(\{x_1,\dots,x_n\}\) is <b>orthogonaal</b> als \(x_i^*x_j=0\) voor \(i\neq j\), en <b>orthonormaal</b> als bovendien elke \(\|x_i\|=1\): \(x_i^*x_j=\delta_{ij}\) (Kronecker-delta: 1 als \(i=j\), anders 0).</li>
<li>Een vierkante \(U\in\mathbb C^{m\times m}\) is <b>unitair</b> als ze orthonormale kolommen heeft: \(U^*U=I\), dus \(U^{-1}=U^*\). Dan ook \(UU^*=I\): ook de rijen zijn orthonormaal. Een reële unitaire matrix \(Q\) (\(Q^TQ=I\)) heet <b>orthogonaal</b>, hoewel haar kolommen ortho<i>normaal</i> zijn.</li>
<li>Het <b>orthogonaal complement</b> van een deelruimte \(\mathcal D\) is \(\mathcal D^\perp=\{x:x^*y=0\ \forall y\in\mathcal D\}\). Is \(\mathcal D=\langle a_1,\dots,a_n\rangle\), \(n\lt m\), en \(A=[a_1\ \cdots\ a_n]=QR\) een volledige QR-factorisatie met \(Q=[q_1\ \cdots\ q_m]\), dan is \(\mathcal D^\perp=\langle q_{n+1},\dots,q_m\rangle\).</li></ul></div>`);
    add(root, B('voorbeeld', ': unitair, alleen met conjugatie', tex`<p><b>Gegeven.</b> \(U=\tfrac1{\sqrt2}\) maal rijen \((1,1)\) en \((\mathrm i,-\mathrm i)\), met kolommen \(c_1=(1,\mathrm i)^T/\sqrt2\) en \(c_2=(1,-\mathrm i)^T/\sqrt2\).</p>
<p>\(\|c_j\|^2=\tfrac12(1+|\mathrm i|^2)=1\), en \(c_1^*c_2=\tfrac12(1+(-\mathrm i)(-\mathrm i))\) \(=\tfrac12(1+\mathrm i^2)=0\). Dus \(U^*U=I\).</p>
<p>Zonder conjugatie: \(c_1^Tc_2=\tfrac12(1+\mathrm i(-\mathrm i))=1\), en lijken de kolommen ten onrechte niet orthogonaal.</p>
<p><b>Besluit.</b> Unitair betekent \(U^*U=I\), niet \(U^TU=I\).</p>`));
    add(root, tex`<div class="prose"><h2>Vectornormen</h2>
$$\|x\|_1=\sum_{i=1}^m|x_i|,\qquad\|x\|_2=\sqrt{x^*x},\qquad\|x\|_\infty=\max_i|x_i|,$$
<p>en algemeen voor \(p\in[1,\infty)\): \(\|x\|_p=\bigl(\sum_i|x_i|^p\bigr)^{1/p}\). De 2-norm is de norm van het inwendig product (A.3).</p>
<h2>Matrixnormen</h2>
<p>Elke vector-\(p\)-norm induceert een matrixnorm, de maximale versterking:</p>
$$\|A\|_p=\max_{x\neq0}\frac{\|Ax\|_p}{\|x\|_p}.$$
<p>De belangrijkste is de <b>spectrale norm</b> \(\|A\|_2=\sigma_1\), de grootste singuliere waarde. Verder is \(\|A\|_1\) de grootste kolomsom en \(\|A\|_\infty\) de grootste rijsom van de moduli. De <b>Frobenius-norm</b></p>
$$\|A\|_F=\sqrt{\sum_{i=1}^m\sum_{j=1}^n|a_{ij}|^2}$$
<p>is de 2-norm van alle elementen in één vector gezet; ze is <b>niet</b> geïnduceerd (een geïnduceerde norm geeft \(\|I\|=1\)).</p>
<p><b>Unitaire invariantie.</b> Voor \(U^*U=I\) en passende dimensies:</p>
$$\|Ux\|_2=\|x\|_2,\qquad\|UA\|_2=\|A\|_2,\qquad\|UA\|_F=\|A\|_F.$$
<p>In \(\mathbb R^m\): een orthogonale transformatie bewaart de 2-norm en de Frobenius-norm.</p></div>`);
    add(root, B('voorbeeld', ': drie normen van één vector', tex`<p><b>Gegeven.</b> \(x=(2,-1,2)^T\).</p>
<p>\(\|x\|_1=5\), \(\|x\|_2=\sqrt{4+1+4}=3\), \(\|x\|_\infty=2\). In \(\mathbb R^n\) zijn alle normen equivalent, met constanten die van \(n\) afhangen:</p>
$$\|x\|_\infty\le\|x\|_2\le\|x\|_1\le\sqrt n\,\|x\|_2\le n\|x\|_\infty.$$
<p>Controle met \(n=3\): \(2\le3\le5\le3\sqrt3\approx5.20\le6\).</p>
<p><b>Besluit.</b> De gekozen norm verandert de getallen, niet welke rijen convergeren (in eindige dimensie).</p>`));
    add(root, B('voorbeeld', ': geïnduceerde 1-norm en Frobenius', tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,-2)\) en \((0,3)\), en \(I_2\).</p>
<p>\(\|A\|_1\) is de grootste kolomsom van de moduli: \(\max(1+0,\ 2+3)=5\). \(\|A\|_\infty\) is de grootste rijsom: \(\max(3,3)=3\). \(\|A\|_F=\sqrt{1+4+9}=\sqrt{14}\).</p>
<p>\(\|I_2\|_F=\sqrt2\), terwijl elke geïnduceerde norm van \(I_2\) gelijk is aan 1.</p>
<p><b>Besluit.</b> Frobenius is geen geïnduceerde norm; \(\|I_n\|_F=\sqrt n\).</p>`));

    add(root, tex`<div class="prose"><h2>Demo, eenheidsbol en geïnduceerde norm</h2>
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
      why: '‖Q‖_F = ‖Q·I‖_F = ‖I‖_F = √n door unitaire invariantie; anders gezegd: n kolommen van lengte 1. De spectrale norm is wel 1.' });
  },
  kern: [
    tex`\((x,y)=x^*y\) (met conjugatie!), \(\|x\|_2=\sqrt{x^*x}\) (A.3); orthonormaal: \(x_i^*x_j=\delta_{ij}\).`,
    tex`Unitair: \(U^*U=UU^*=I\); reëel: orthogonaal. \(\mathcal D^\perp\) = laatste kolommen van \(Q\) in een volledige QR.`,
    tex`\(\|A\|_p=\max\|Ax\|_p/\|x\|_p\); \(\|A\|_1\) = max kolomsom, \(\|A\|_\infty\) = max rijsom, \(\|A\|_2=\sigma_1\); \(\|A\|_F\) is niet geïnduceerd.`,
    tex`Unitaire transformaties bewaren \(\|\cdot\|_2\) en \(\|\cdot\|_F\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \(\|x\|_1\), \(\|x\|_2\) en \(\|x\|_\infty\) voor \(x=(3,-4,0,12)^T\).</p>`,
      a: tex`<p>\(\|x\|_1=19\), \(\|x\|_2=\sqrt{9+16+144}=13\), \(\|x\|_\infty=12\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \((x,y)\) en \((y,x)\) voor \(x=(1+\mathrm i,2)^T\) en \(y=(\mathrm i,1)^T\).</p>`,
      a: tex`<p>\((x,y)=\overline{(1+\mathrm i)}\,\mathrm i+2\cdot1\) \(=(1-\mathrm i)\mathrm i+2=3+\mathrm i\). \((y,x)=\overline{(x,y)}=3-\mathrm i\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \(\|A\|_1\), \(\|A\|_\infty\) en \(\|A\|_F\) voor \(A\) met rijen \((2,-1)\) en \((1,3)\).</p>`,
      a: tex`<p>Kolomsommen 3 en 4: \(\|A\|_1=4\). Rijsommen 3 en 4: \(\|A\|_\infty=4\). \(\|A\|_F=\sqrt{4+1+1+9}=\sqrt{15}\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is de Frobenius-norm geen geïnduceerde norm?</p>`,
      a: tex`<p>Voor elke geïnduceerde norm geldt \(\|I\|=\max\|x\|/\|x\|=1\). Maar \(\|I_n\|_F=\sqrt n\neq1\) voor \(n\ge2\).</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat \(\|Ux\|_2=\|x\|_2\) en \(\|UA\|_2=\|A\|_2\) als \(U^*U=I\).</p>`,
      a: tex`<p>\(\|Ux\|_2^2=(Ux)^*(Ux)=x^*U^*Ux\) \(=x^*x=\|x\|_2^2\). Dan \(\|UA\|_2=\max_{x\neq0}\|UAx\|_2/\|x\|_2\) \(=\max_{x\neq0}\|Ax\|_2/\|x\|_2=\|A\|_2\).</p>` },
  ],
});
