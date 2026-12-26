/* =====================================================================
   Bijlage A · stap 3: Inwendig product, orthogonaliteit, normen (§A.3)
   ===================================================================== */
lessons.push({
  id: 'hA-normen', title: 'Inwendig product, orthogonaliteit en normen',
  lead: 'Hoe meet je lengtes en hoeken met complexe getallen? En hoe groot is een matrix?',
  build(root) {
    /* D = ⟨(3,4)⟩ en het orthogonaal complement */
    const complement = () => {
      const X = x => 270 + 22 * x, Y = y => 96 - 22 * y;
      return fig(190, 'de rechte D en de rechte loodrecht erop', lijn(X(-2.9), Y(-3.87), X(2.9), Y(3.87), 'var(--accent)', 2.2) + lijn(X(4.6), Y(-3.45), X(-4.6), Y(3.45), 'var(--warm)', 2.2)
        + `<polyline points="${X(0.55)},${Y(0.73)} ${X(-0.18)},${Y(1.28)} ${X(-0.73)},${Y(0.55)}" style="fill:none;stroke:var(--ink);stroke-width:1.4"/>` + T(X(2.9) + 10, Y(3.87) + 12, 'D', 'var(--accent)', 'start', 16) + T(X(-4.6) - 8, Y(3.45) + 6, 'D⊥', 'var(--warm)', 'end', 16));
    };
    /* alle vectoren met norm 1 */
    const bollen = () => {
      const r = 50, vorm = [cx => `<polygon points="${cx - r},76 ${cx},${76 - r} ${cx + r},76 ${cx},${76 + r}" `, cx => `<circle cx="${cx}" cy="76" r="${r}" `, cx => `<rect x="${cx - r}" y="${76 - r}" width="${2 * r}" height="${2 * r}" `];
      return fig(164, 'de vectoren met norm 1: een ruit, een cirkel en een vierkant', ['‖x‖₁ = 1', '‖x‖₂ = 1', '‖x‖∞ = 1'].map((t, i) => { const cx = 90 + 180 * i; return lijn(cx - 70, 76, cx + 70, 76, 'var(--line)') + lijn(cx, 8, cx, 144, 'var(--line)') + vorm[i](cx) + 'style="fill:var(--accent);fill-opacity:.12;stroke:var(--accent);stroke-width:2.2"/>' + T(cx, 160, t, 'var(--ink)'); }).join(''));
    };
    /* A = [3 0; 4 5]: de cirkel wordt een ellips, de langste pijl heeft lengte σ₁ */
    const rek = () => {
      const w = Math.SQRT1_2, el = NUM.linspace(0, 2 * Math.PI, 91).map(t => `${(410 + 11.5 * 3 * Math.cos(t)).toFixed(1)},${(96 - 11.5 * (4 * Math.cos(t) + 5 * Math.sin(t))).toFixed(1)}`).join(' ');
      return fig(204, 'de vector van lengte 1 die het meest uitgerekt wordt, krijgt lengte 6.71', `<circle cx="130" cy="96" r="50" style="fill:var(--accent);fill-opacity:.1;stroke:var(--muted);stroke-width:1.5"/>` + pijl(130, 96, 130 + 50 * w, 96 - 50 * w, 'var(--accent)') + T(130, 196, 'lengte 1', 'var(--ink)')
        + pijl(236, 96, 304, 96, 'var(--muted)', 2.2) + T(270, 84, 'A', 'var(--muted)') + `<polygon points="${el}" style="fill:var(--accent);fill-opacity:.1;stroke:var(--muted);stroke-width:1.5"/>` + pijl(410, 96, 410 + 11.5 * 3 * w, 96 - 11.5 * 9 * w, 'var(--accent)') + T(410, 196, 'hoogstens lengte 6.71', 'var(--ink)'));
    };
    add(root, tex`<div class="prose"><h2>Inwendig product en lengte</h2>
<p>Neem \(x=(1,\mathrm i)^T\) en bereken de lengte. Met \(x^Tx\) loopt het mis:</p>
$$x^Tx=\begin{bmatrix}1&\mathrm i\end{bmatrix}\begin{bmatrix}1\\\mathrm i\end{bmatrix}=1+\mathrm i^2=0,\qquad x^*x=\begin{bmatrix}1&-\mathrm i\end{bmatrix}\begin{bmatrix}1\\\mathrm i\end{bmatrix}=1+1=2$$
<p>Een vector die niet nul is, mag geen lengte nul hebben. <b>Daarom gebruik je \(x^*\)</b>, met het complex toegevoegde. Het <b>inwendig product</b> van \(x,y\in\mathbb C^m\) is</p>
$$(x,y)=x^*y=\sum_{i=1}^m\bar x_iy_i,$$
<p>en de <b>Euclidische lengte</b> is</p>
$$\|x\|=\sqrt{x^*x}=\sqrt{\sum_{i=1}^m|x_i|^2}. \tag{A.3}$$
<p>Voor reële vectoren is dat gewoon \(x^Ty\).</p>
<h2>Orthogonaal en orthonormaal</h2>
<ul><li>Twee vectoren zijn <b>orthogonaal</b> als \(x^*y=0\).</li>
<li>\(x\) staat loodrecht op een verzameling \(\mathcal D\), of \(x\perp\mathcal D\), als \(x^*y=0\) voor elke \(y\in\mathcal D\). Twee verzamelingen zijn orthogonaal als elke vector van de ene loodrecht staat op elke vector van de andere.</li>
<li>Een verzameling \(\{x_1,\dots,x_n\}\) is orthogonaal als haar vectoren onderling loodrecht staan.</li>
<li>Ze is <b>orthonormaal</b> als elke vector ook lengte 1 heeft.</li></ul>
<p>Orthonormaal schrijf je kort met de Kronecker-delta:</p>
$$x_i^*x_j=\delta_{ij}=\begin{cases}0&\text{als }i\neq j\\1&\text{als }i=j\end{cases}$$
<h2>Unitaire matrices</h2>
<p>Een vierkante matrix \(U\) is <b>unitair</b> als haar kolommen orthonormaal zijn. Bijvoorbeeld</p>
$$U^*U=\frac1{\sqrt2}\begin{bmatrix}1&-\mathrm i\\1&\mathrm i\end{bmatrix}\frac1{\sqrt2}\begin{bmatrix}1&1\\\mathrm i&-\mathrm i\end{bmatrix}=\frac12\begin{bmatrix}2&0\\0&2\end{bmatrix}=I.$$
<p>Dan is \(U^{-1}=U^*\): <b>de inverse krijg je gratis</b>. Ook \(UU^*=I\), dus de rijen zijn ook orthonormaal.</p>
<p>Een reële unitaire matrix heet een <b>orthogonale matrix</b>: \(Q^TQ=I\). Let op de naam: ook haar kolommen zijn ortho<i>normaal</i>.</p>
<h2>Orthogonaal complement</h2>
<p>Neem de rechte \(\mathcal D\) door \((3,4)^T\). Alles wat er loodrecht op staat, is de rechte door \((-4,3)^T\):</p>${complement()}
<p>Het <b>orthogonaal complement</b> van een deelruimte \(\mathcal D\) van \(\mathbb C^m\) zijn alle vectoren die loodrecht staan op \(\mathcal D\):</p>
$$\mathcal D^\perp=\{x\in\mathbb C^m:x\perp\mathcal D\}=\{x\in\mathbb C^m:x^*y=0,\ \forall y\in\mathcal D\}$$
<p>Je vindt het met een volledige QR-factorisatie:</p>
$$\begin{bmatrix}3\\4\end{bmatrix}=\underbrace{\frac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}}_{Q=[q_1\ q_2]}\begin{bmatrix}5\\0\end{bmatrix}$$
<p>Hier is \(q_1\) de richting van \(\mathcal D\) en \(q_2\) die van \(\mathcal D^\perp\). In het algemeen, met \(\mathcal D=\langle a_1,\dots,a_n\rangle\) van dimensie \(n\lt m\) en \([a_1\ \cdots\ a_n]=QR\):</p>
$$\mathcal D^\perp=\langle q_{n+1},\dots,q_m\rangle$$
<h2>Vectornormen</h2>
<p>Hoe groot is \(x=(3,-4)^T\)? Dat hangt af van de norm:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>norm</th><th>formule</th><th>voor \((3,-4)^T\)</th></tr></thead><tbody>
<tr><td>1-norm</td><td>\(\|x\|_1=\sum_{i=1}^m|x_i|\)</td><td>\(3+4=7\)</td></tr>
<tr><td>2-norm</td><td>\(\|x\|_2=\sqrt{\sum_{i=1}^m|x_i|^2}=\sqrt{x^*x}\)</td><td>\(\sqrt{9+16}=5\)</td></tr>
<tr><td>∞-norm</td><td>\(\|x\|_\infty=\max_{1\le i\le m}|x_i|\)</td><td>\(\max(3,4)=4\)</td></tr></tbody></table></div>
<p>Teken alle vectoren met norm 1, dan zie je het verschil:</p>${bollen()}
<p>De 1-norm en de 2-norm zijn gevallen van de <b>\(p\)-norm</b>, met \(p\in[1,\infty)\):</p>
$$\|x\|_p=\Bigl(\sum_{i=1}^m|x_i|^p\Bigr)^{1/p}$$
<p>De 2-norm hoort bij het inwendig product, zie (A.3).</p>
<h2>Matrixnormen</h2>
<p>De norm van een matrix is de <b>grootste versterking</b>: hoeveel keer langer kan \(A\) een vector maken? Voor \(A=\begin{bmatrix}3&0\\4&5\end{bmatrix}\) (de ellips is verkleind getekend):</p>${rek()}
<p>Dus \(\|A\|_2\approx6.71\). In het algemeen geeft elke vectornorm zo een <b>geïnduceerde</b> matrixnorm:</p>
$$\|A\|_p=\max_{x\neq0}\frac{\|Ax\|_p}{\|x\|_p}$$
<p>De meest gebruikte is die met \(p=2\), de <b>spectrale norm</b>. Ze is gelijk aan de grootste singuliere waarde: \(\|A\|_2=\sigma_1\).</p>
<p>De <b>Frobeniusnorm</b> werkt anders. Zet alle elementen in één lange vector en neem daarvan de 2-norm:</p>
$$\|A\|_F=\sqrt{\sum_{i=1}^m\sum_{j=1}^n|a_{ij}|^2}$$
<p>Dat is geen geïnduceerde norm. Voor dezelfde matrix \(A\) krijg je:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>norm</th><th>hoe berekenen</th><th>waarde</th></tr></thead><tbody>
<tr><td>\(\|A\|_1\)</td><td>grootste kolomsom van \(|a_{ij}|\)</td><td>\(\max(7,5)=7\)</td></tr>
<tr><td>\(\|A\|_\infty\)</td><td>grootste rijsom van \(|a_{ij}|\)</td><td>\(\max(3,9)=9\)</td></tr>
<tr><td>\(\|A\|_2\)</td><td>grootste singuliere waarde</td><td>\(\sqrt{45}\approx6.71\)</td></tr>
<tr><td>\(\|A\|_F\)</td><td>alle elementen samen</td><td>\(\sqrt{9+0+16+25}\approx7.07\)</td></tr></tbody></table></div>
<h2>Unitaire matrices bewaren normen</h2>
<p>Een unitaire matrix draait of spiegelt, maar rekt niet uit. Voor elke unitaire \(U\) is</p>
$$\|Ux\|_2=\|x\|_2,\qquad\|UA\|_2=\|A\|_2,\qquad\|UA\|_F=\|A\|_F.$$
<p>Voor reële matrices geldt dat dus voor elke orthogonale matrix.</p>
${P(tex`<ol><li>\(\|Ux\|_2^2=(Ux)^*(Ux)=x^*U^*Ux=x^*x=\|x\|_2^2\).</li>
<li>Dus is \(\|UAx\|_2=\|Ax\|_2\) voor elke \(x\). De grootste versterking verandert niet.</li>
<li>Kolom \(j\) van \(UA\) is \(Ua_j\), even lang als \(a_j\). De som van alle kwadraten verandert dus niet.</li></ol>`, 'Waarom klopt dit?')}</div>`);
    ui.quiz(root, { q: 'Q is een reële orthogonale n×n-matrix. Wat is ‖Q‖_F?',
      opts: ['√n', '1', 'n', 'hangt van Q af'], correct: 0,
      why: 'Q heeft n kolommen van lengte 1. De som van alle kwadraten is dus n, en ‖Q‖_F = √n. De spectrale norm is wel 1, want Q rekt niets uit.' });
  },
});
