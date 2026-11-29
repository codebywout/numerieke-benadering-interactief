/* =====================================================================
   Hoofdstuk 11 · stap 3: Toegevoegde gradiënten (§11.3)
   ===================================================================== */
/* CG / steilste afdaling / Jacobi-PCG voor Ax = b met x⁽⁰⁾ = 0; matvec(v) = Av */
function cgRun(matvec, b, K, mode, diag) {
  const m = b.length; let x = new Array(m).fill(0), r = b.slice();
  let z = mode === 'pcg' ? r.map((v, i) => v / diag[i]) : r.slice(), p = z.slice(), rz = dotv(r, z);
  const xs = [x.slice()], rn = [Math.hypot(...r)];
  for (let k = 1; k <= K; k++) {
    const Ap = matvec(p), pAp = dotv(p, Ap); if (!(pAp > 0)) break;
    const a = rz / pAp; x = x.map((v, i) => v + a * p[i]); r = r.map((v, i) => v - a * Ap[i]);
    xs.push(x.slice()); rn.push(Math.hypot(...r));
    if (rn[k] < 1e-15 * rn[0]) break;
    z = mode === 'pcg' ? r.map((v, i) => v / diag[i]) : r.slice();
    const rzn = dotv(r, z);
    p = mode === 'sd' ? z.slice() : z.map((v, i) => v + (rzn / rz) * p[i]); rz = rzn;
  }
  return { xs, rn };
}

lessons.push({
  id: 'h11-cg', title: 'Toegevoegde gradiënten',
  lead: 'Eén kleine aanpassing aan steilste afdaling: neem een stukje van de vorige richting mee. Voor een kwadratische kom (of een SPD-stelsel) geeft dat de beste benadering in een Krylov-ruimte, en convergentie in hoogstens m stappen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Principe</h2>
<p>Het algoritme van de <b>toegevoegde gradiënten</b> (conjugate gradients, CG) is steilste afdaling met exacte lijnzoek, met één aanpassing: de nieuwe zoekrichting is een combinatie van \(-\nabla f(x^{(k)})\) en de vorige richting \(p^{(k-1)}\). Die vorige richting staat door de exacte lijnzoek loodrecht op \(\nabla f(x^{(k)})\). De factor \(\beta^{(k)}\) is zo gekozen dat de convergentie veel sneller wordt, en dat voor een uiterst eenvoudig algoritme.</p></div>`);
    root.appendChild(ui.algo('Algoritme 10 · toegevoegde gradiënten (basis)', ['vereist: x⁽⁰⁾', 'p⁽⁰⁾ = −∇f(x⁽⁰⁾)', 'for k = 1, 2, … do', '    α⁽ᵏ⁾ = argmin_α f(x⁽ᵏ⁻¹⁾ + α p⁽ᵏ⁻¹⁾)', '    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', '    β⁽ᵏ⁾ = ‖∇f(x⁽ᵏ⁾)‖² / ‖∇f(x⁽ᵏ⁻¹⁾)‖²', '    p⁽ᵏ⁾ = −∇f(x⁽ᵏ⁾) + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', 'end for']));
    add(root, tex`<div class="prose"><h2>Toepassing op stelsels</h2>
<p>CG wordt vooral gebruikt voor</p>
$$Ax=b, \tag{11.3}$$
<p>met \(A\in\mathbb R^{m\times m}\) zeer groot en <b>symmetrisch positief definiet</b> (\(A>0\)). Dan is de oplossing \(x^*\) het minimum van</p>
$$f(x):=\tfrac12x^TAx-x^Tb, \tag{11.4}$$
<p>want \(\nabla f(x)=Ax-b\) en \(\nabla^2f(x)=A>0\) (Stelling 11.1.2). Met het <b>residu</b> \(r^{(k)}=b-Ax^{(k)}=-\nabla f(x^{(k)})\) worden de stappen van Algoritme 10:</p>
<ul><li><b>Lijnzoek.</b> Het minimum op de lijn is waar de richtingsafgeleide nul is: \(p^{(k-1)T}\bigl(A(x^{(k-1)}+\alpha^{(k)}p^{(k-1)})\) \(-b\bigr)=0\), dus
$$\alpha^{(k)}=\frac{p^{(k-1)T}r^{(k-1)}}{p^{(k-1)T}Ap^{(k-1)}}. \tag{11.5}$$</li>
<li><b>Bijwerken.</b> \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k-1)}\) en \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\): het product \(Ap^{(k-1)}\) dient twee keer.</li>
<li><b>β.</b> \(\beta^{(k)}=\dfrac{r^{(k)T}r^{(k)}}{r^{(k-1)T}r^{(k-1)}}\).</li></ul></div>`);
    root.appendChild(ui.algo('Algoritme 11 · toegevoegde gradiënten voor stelsels (basis)', ['p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0', 'for k = 1, 2, … do', '    α⁽ᵏ⁾ = p⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾ / p⁽ᵏ⁻¹⁾ᵀ A p⁽ᵏ⁻¹⁾', '    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', '    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾', '    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾', '    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', 'end for']));
    add(root, B('voorbeeld', ': CG op diag(2,1)', tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(2,1)\), \(b=(2,1)^T\), \(x^{(0)}=0\). Oplossing \(x^*=(1,1)^T\).</p>
<h4>1. Eerste stap</h4>
<p>\(r^{(0)}=p^{(0)}=(2,1)\), \(r^Tr=5\), \(p^TAp=8+1=9\), \(\alpha=\tfrac59\). \(x^{(1)}=(\tfrac{10}9,\tfrac59)\), \(r^{(1)}=b-Ax^{(1)}=(-\tfrac29,\tfrac49)\).</p>
<h4>2. Nieuwe richting</h4>
<p>\(\beta=\dfrac{20/81}{5}=\tfrac4{81}\), \(p^{(1)}=r^{(1)}+\beta p^{(0)}\) \(=(-\tfrac{18}{81}+\tfrac8{81},\ \tfrac{36}{81}+\tfrac4{81})\) \(=(-\tfrac{10}{81},\tfrac{40}{81})\).</p>
<h4>3. Tweede stap</h4>
<p>\(p^TAp=\tfrac{200+1600}{6561}=\tfrac{1800}{6561}\), \(\alpha=\dfrac{20/81}{1800/6561}=\tfrac9{10}\). \(x^{(2)}=(\tfrac{10}9-\tfrac19,\ \tfrac59+\tfrac49)=(1,1)\). ✓</p>
<h4>4. Controle</h4>
<p>\(r^{(0)T}r^{(1)}=-\tfrac49+\tfrac49=0\) en \(p^{(0)T}Ap^{(1)}=2\cdot2\cdot(-\tfrac{10}{81})\) \(+1\cdot1\cdot\tfrac{40}{81}=0\): residuen orthogonaal, richtingen \(A\)-toegevoegd. \(x^{(1)}\in\langle b\rangle=\mathcal K_1\), \(x^{(2)}\in\mathcal K_2=\mathbb R^2\).</p>
<p><b>Besluit.</b> In exacte rekenkunde stopt CG na hoogstens \(m\) stappen.</p>`));
    add(root, B('voorbeeld', ': steilste afdaling op hetzelfde stelsel', tex`<p>Steilste afdaling neemt \(p^{(k)}=r^{(k)}\). De eerste stap is dezelfde. De tweede: \(p=r^{(1)}=(-\tfrac29,\tfrac49)\), \(\alpha=\dfrac{20/81}{(8+16)/81}=\tfrac56\),</p>
$$x^{(2)}=\Bigl(\tfrac{10}9-\tfrac{10}{54},\ \tfrac59+\tfrac{20}{54}\Bigr)=\Bigl(\tfrac{25}{27},\tfrac{25}{27}\Bigr).$$
<p><b>Besluit.</b> Nog niet \((1,1)\). Zonder geheugen voor de vorige richting blijft steilste afdaling zigzaggen.</p>`));

    add(root, tex`<div class="prose"><h2>Eigenschappen</h2></div>`);
    add(root, B('stelling', ' (eigenschap 11.2)', tex`<p>Is \(r^{(k-1)}\ne0\), dan</p>
$$\begin{aligned}\mathcal K_k(A,b)&=\langle b,Ab,\dots,A^{k-1}b\rangle\\&=\langle x^{(1)},\dots,x^{(k)}\rangle\\&=\langle p^{(0)},\dots,p^{(k-1)}\rangle\\&=\langle r^{(0)},\dots,r^{(k-1)}\rangle.\end{aligned} \tag{11.6}$$
<p>Dit volgt direct uit de stappen: elke nieuwe \(x\), \(r\) en \(p\) is een combinatie van de vorige en één extra product met \(A\).</p>`));
    add(root, B('stelling', ' (eigenschap 11.3)', tex`<p>Is \(r^{(k-1)}\ne0\), dan zijn de residuen orthogonaal en de zoekrichtingen \(A\)-toegevoegd:</p>
$$r^{(k)T}r^{(j)}=0,\qquad j=0,\dots,k-1, \tag{11.7}$$
$$p^{(k)T}Ap^{(j)}=0,\qquad j=0,\dots,k-1. \tag{11.8}$$`));
    add(root, P(tex`<p>Inductie op \(k\); voor \(k=1\) reken je het na. Stel (11.7)–(11.8) gelden voor kleinere indices.</p>
<p><b>(11.7).</b> Vermenigvuldig lijn 5 met \(r^{(j)}\):</p>
$$r^{(k)T}r^{(j)}=r^{(k-1)T}r^{(j)}-\alpha^{(k)}r^{(j)T}Ap^{(k-1)}. \tag{11.9}$$
<ul><li>\(j\lt k-1\): \(r^{(j)}\in\mathcal K_{j+1}=\langle p^{(0)},\dots,p^{(j)}\rangle\), en beide termen zijn nul door de inductiehypothese.</li>
<li>\(j=k-1\): het rechterlid is nul als
$$\alpha^{(k)}=\frac{r^{(k-1)T}r^{(k-1)}}{r^{(k-1)T}Ap^{(k-1)}}. \tag{11.10}$$
Uit \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\) en \(p^{(k-2)}\in\langle r^{(0)},\dots,r^{(k-2)}\rangle\) volgt
$$r^{(k-1)T}r^{(k-1)}=r^{(k-1)T}p^{(k-1)}, \tag{11.11}$$
en op dezelfde manier (met (11.8)) \(r^{(k-1)T}Ap^{(k-1)}=p^{(k-1)T}Ap^{(k-1)}\). Dus (11.10) is precies \(\alpha^{(k)}\) van lijn 3.</li></ul>
<p><b>(11.8).</b> Vermenigvuldig lijn 7 met \(Ap^{(j)}\):</p>
$$p^{(k)T}Ap^{(j)}=r^{(k)T}Ap^{(j)}+\beta^{(k)}p^{(j)T}Ap^{(k-1)}. \tag{11.12}$$
<ul><li>\(j\lt k-1\): \(Ap^{(j)}\in\mathcal K_{j+2}=\langle r^{(0)},\dots,r^{(j+1)}\rangle\), dus de eerste term is nul door (11.7), de tweede door de inductiehypothese.</li>
<li>\(j=k-1\): het rechterlid is nul als
$$\beta^{(k)}=-\frac{p^{(k-1)T}Ar^{(k)}}{p^{(k-1)T}Ap^{(k-1)}}. \tag{11.13}$$
Uit lijn 5 en (11.7): \(r^{(k)T}r^{(k)}=-\alpha^{(k)}r^{(k)T}Ap^{(k-1)}\). En \(r^{(k-1)T}r^{(k-1)}\) \(=r^{(k-1)T}(r^{(k)}+\alpha^{(k)}Ap^{(k-1)})\) \(=\alpha^{(k)}p^{(k-1)T}Ap^{(k-1)}\). Delen geeft dat (11.13) gelijk is aan \(\beta^{(k)}\) van lijn 6.</li></ul>`));
    add(root, B('opmerking', ' 11.1', tex`<p>De naam komt van (11.8): de zoekrichtingen zijn <b>\(A\)-toegevoegd</b> (\(A\)-orthogonaal). Met (11.11) in lijn 3 en een stopcriterium krijg je de standaardvorm. Er zijn enkel <b>matrix-vectorproducten</b> met \(A\) nodig, één per iteratie: ideaal voor grote, ijle \(A\).</p>`));
    root.appendChild(ui.algo('Algoritme 12 · toegevoegde gradiënten (standaardvorm)', ['vereist: A > 0, b, k_max, ε > 0', 'p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0', 'for k = 1, 2, …, k_max do', '    α⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾ / p⁽ᵏ⁻¹⁾ᵀ A p⁽ᵏ⁻¹⁾', '    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', '    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾', '    if ‖r⁽ᵏ⁾‖₂ < ε then return x⁽ᵏ⁾', '    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾', '    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', 'end for']));

    const d1 = ui.demo(root, 'CG in 2D', 'Twee stappen tot het minimum',
      tex`\(f=\tfrac12x^TAx-b^Tx\) met \(A\) = rotatie van \(\operatorname{diag}(1,\kappa)\) en minimum \(x^*=(1,1)\). Rood: steilste afdaling (exacte lijnzoek); blauw: CG. Beide starten in hetzelfde punt.`);
    const c1 = add(d1, '<div class="controls"></div>'), o1 = add(d1, '<div></div>');
    let kap = 8, rot = 30, st = 200;
    const draw1 = () => {
      const t = rot * Math.PI / 180, cs = Math.cos(t), sn = Math.sin(t);
      const A = [[cs * cs + kap * sn * sn, (1 - kap) * cs * sn], [(1 - kap) * cs * sn, sn * sn + kap * cs * cs]], xs = [1, 1];
      const b = [A[0][0] + A[0][1], A[1][0] + A[1][1]], mv = v => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
      const a0 = st * Math.PI / 180, x0 = [1 + 2.2 * Math.cos(a0), 1 + 2.2 * Math.sin(a0)];
      const shift = v => [v[0] + x0[0], v[1] + x0[1]], bb = b.map((v, i) => v - mv(x0)[i]);
      const sd = cgRun(mv, bb, 12, 'sd').xs.map(shift), cg = cgRun(mv, bb, 2, 'cg').xs.map(shift);
      const f = (x, y) => 0.5 * ((x - 1) * (A[0][0] * (x - 1) + A[0][1] * (y - 1)) + (y - 1) * (A[1][0] * (x - 1) + A[1][1] * (y - 1)));
      const pA = (u, v) => u[0] * mv(v)[0] + u[1] * mv(v)[1], d0 = [cg[1][0] - cg[0][0], cg[1][1] - cg[0][1]], d1v = [cg[2][0] - cg[1][0], cg[2][1] - cg[1][1]];
      o1.innerHTML = contourSVG({ f, x: [-1.8, 3.8], yc: 1, levels: levelsFor(0, 2 * kap + 2, 12), aria: 'paden van CG en steilste afdaling',
        paths: [{ pts: sd, color: 'var(--hot)' }, { pts: cg, color: 'var(--accent)', width: 2.4 }], points: [{ at: x0, color: 'var(--warm)' }, { at: xs, color: 'var(--ok)', r: 3 }] })
        + `<div class="readout"><span class="chip good"><b>CG na 2 stappen</b>(${nl(cg[2][0], 6)}, ${nl(cg[2][1], 6)})</span><span class="chip"><b>steilste afd. na 12</b>(${nl(sd[sd.length - 1][0], 4)}, ${nl(sd[sd.length - 1][1], 4)})</span><span class="chip"><b>p⁽⁰⁾ᵀAp⁽¹⁾</b>${fmt(pA(d0, d1v), 1, 'exp')}</span></div>`;
    };
    ui.slider(c1, { label: 'conditie κ', min: 1, max: 30, step: 1, value: 8 }, v => { kap = v; draw1(); });
    ui.slider(c1, { label: 'draaiing', min: 0, max: 175, step: 5, value: 30, fmt: v => v + '°' }, v => { rot = v; draw1(); });
    ui.slider(c1, { label: 'startpunt', min: 0, max: 355, step: 5, value: 200, fmt: v => v + '°' }, v => { st = v; draw1(); });
    draw1();
    ui.info(d1, 'De eerste CG-stap is dezelfde als die van steilste afdaling. De tweede richting is niet loodrecht op de eerste maar A-toegevoegd (p⁽⁰⁾ᵀAp⁽¹⁾ = 0, zie de chip): ze wijst recht naar het middelpunt van de ellips. Startpunten op een as van de ellips geven bij beide methoden één stap.');

    add(root, tex`<div class="prose"><h2>Convergentie</h2>
<p>Met de fout \(e^{(k)}=x^{(k)}-x^*\) en de \(A\)-norm \(\|x\|_A=\sqrt{x^TAx}\):</p></div>`);
    add(root, B('stelling', ' 11.3.3: monotone fout', tex`<p>Is \(r^{(k-1)}\ne0\), dan</p>
$$e^{(k)T}Ae^{(k)}=\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*): \tag{11.14}$$
<p>\(x^{(k)}\) is het element van de Krylov-ruimte met de kleinste fout in de \(A\)-norm. Dus</p>
$$\|e^{(k)}\|_A\le\|e^{(k-1)}\|_A, \tag{11.15}$$
<p>en \(e^{(n)}=0\) voor een \(n\le m\).</p>`));
    add(root, P(tex`<p>Door (11.6) is \(x^{(k)}\in\mathcal K_k\). Schrijf elke \(x\in\mathcal K_k\) als \(x^{(k)}+\Delta x\) met \(\Delta x\in\mathcal K_k\); dan is \(x-x^*=\Delta x+e^{(k)}\) en</p>
$$\begin{aligned}&\min_{\Delta x\in\mathcal K_k}(\Delta x+e^{(k)})^TA(\Delta x+e^{(k)})\\&=\min_{\Delta x\in\mathcal K_k}\bigl(e^{(k)T}Ae^{(k)}+2e^{(k)T}A\Delta x\\&\qquad\qquad+\Delta x^TA\Delta x\bigr).\end{aligned} \tag{11.16}$$
<p>Nu is \(Ae^{(k)}=-r^{(k)}\), en door (11.7) staat dat loodrecht op \(\langle r^{(0)},\dots,r^{(k-1)}\rangle=\mathcal K_k\). De middelste term is dus nul, de laatste \(\ge0\): het minimum ligt in \(\Delta x=0\). Monotonie volgt uit \(\mathcal K_{k-1}\subseteq\mathcal K_k\). Is na \(m-1\) stappen \(r^{(m-1)}\ne0\), dan spannen de \(m\) orthogonale residuen heel \(\mathbb R^m\) op, dus \(\mathcal K_m=\mathbb R^m\) en \(e^{(m)}=0\).</p>`));
    add(root, tex`<div class="prose"><p>CG is dus een <b>Krylov-methode</b>, net als Arnoldi (§9.1.3): Arnoldi zoekt eigenvectoren in de Krylov-ruimte met een residu loodrecht op die ruimte, CG zoekt de oplossing van het stelsel met minimale fout in de \(A\)-norm. En zoals bij Stelling 9.1.3 is er een verband met veeltermbenadering.</p></div>`);
    add(root, B('stelling', ' 11.3.4: veeltermbenadering', tex`<p>Is \(r^{(k-1)}\ne0\), dan</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\|p(A)e^{(0)}\|_A^2, \tag{11.17}$$
<p>met \(N_k\) de veeltermen van graad \(\le k\) met \(p(0)=1\).</p>`));
    add(root, P(tex`<p>Met \(x^{(0)}=0\) is \(e^{(0)}=-x^*\) en \(b=Ax^*=-Ae^{(0)}\). Elke \(x\in\mathcal K_k\) is \(c_1b+\dots+c_kA^{k-1}b\) \(=-c_1Ae^{(0)}-\dots-c_kA^ke^{(0)}\), dus</p>
$$x-x^*=(I-c_1A-\dots-c_kA^k)e^{(0)}=\hat p(A)e^{(0)}$$
<p>met \(\hat p\in N_k\), en omgekeerd. Neem het minimum en gebruik (11.14).</p>`));
    add(root, tex`<div class="prose"><p>Met de eigenwaardenontbinding \(A=X\Lambda X^{-1}\) wordt dat</p>
$$\begin{aligned}&\|e^{(k)}\|_A^2\\&=\min_{p\in N_k}\bigl\|X\operatorname{diag}\bigl(p(\lambda_1),\dots,p(\lambda_m)\bigr)X^{-1}e^{(0)}\bigr\|_A^2.\end{aligned} \tag{11.18}$$
<p>De fout na \(k\) stappen hangt af van hoe goed een veelterm van graad \(k\) met \(p(0)=1\) klein kan zijn op <b>het hele spectrum</b>. Gevolgen:</p>
<ul><li>heeft \(A\) maar \(k\) verschillende eigenwaarden, dan is CG exact na \(k\) stappen (neem \(p\) met nulpunten in die eigenwaarden);</li>
<li>eigenwaarden in een paar <b>clusters</b> geven snelle convergentie;</li>
<li>de klassieke grens (Chebyshev-veeltermen op \([\lambda_{\min},\lambda_{\max}]\)) is \(\|e^{(k)}\|_A\le2\Bigl(\dfrac{\sqrt\kappa-1}{\sqrt\kappa+1}\Bigr)^k\|e^{(0)}\|_A\): met \(\sqrt\kappa\) in plaats van \(\kappa\) bij steilste afdaling.</li></ul>
<h3>Voorbeeld 11.1 en voorconditionering</h3>
<p>Neem \(m=1000\) en</p>
$$b_i=1,\qquad A_{ij}=\begin{cases}\dfrac{m-|i-j|}4,&i\ne j,\\[0.3em]m+2i,&i=j.\end{cases} \tag{11.19}$$
<p>Steilste afdaling (Algoritme 12 met \(p^{(k)}=r^{(k)}\) in lijn 9, lijn 10 in de cursus) convergeert zeer traag; CG zeer snel (zie de demo). Merk op dat de \(A\)-norm van de fout monotoon daalt, maar niet als stopcriterium kan dienen: ze hangt af van \(x^*\).</p>
<p>Voor elke inverteerbare \(D\) is het stelsel</p>
$$(D^{-1}AD^{-T})\,y=D^{-1}b,\qquad x=D^{-T}y,$$
<p>equivalent met (11.3), en \(D^{-1}AD^{-T}>0\). Zijn producten met \(D^{-1}\) en \(D^{-T}\) goedkoop, dan kan je CG daarop toepassen. Zijn de eigenwaarden van \(D^{-1}AD^{-T}\) beter geclusterd, dan convergeert het sneller. \(D\) heet een <b>preconditioner</b>. In <b>Voorbeeld 11.2</b> is de diagonaal van \(A\) groot tegenover de rest, dus liggen de meeste eigenwaarden dicht bij de diagonaalelementen. Met \(D_{ii}=\sqrt{A_{ii}}\) wordt de diagonaal 1, en verwacht je een grote cluster rond 1.</p></div>`);
    add(root, B('voorbeeld', ': diagonale preconditioner', tex`<p><b>Gegeven.</b> \(A\) met rijen \((4,1)\) en \((1,1)\); \(D=\operatorname{diag}(\sqrt{A_{ii}})=\operatorname{diag}(2,1)\).</p>
<p>\(\hat A=D^{-1}AD^{-T}\) heeft rijen \((1,\tfrac12)\) en \((\tfrac12,1)\).</p>
<p>Eigenwaarden van \(A\): \(\tfrac{5\pm\sqrt{13}}2\approx4.30,\ 0.70\), dus \(\kappa(A)\approx6.17\). Eigenwaarden van \(\hat A\): \(\tfrac32\) en \(\tfrac12\), \(\kappa(\hat A)=3\).</p>
<p><b>Besluit.</b> Een goedkope diagonale schaling halveert hier het conditiegetal.</p>`));

    const d = ui.demo(root, 'Voorbeeld 11.1', 'Steilste afdaling, CG en voorconditionering',
      tex`De relatieve residunorm \(\|r^{(k)}\|/\|b\|\) en de \(A\)-norm van de fout, per iteratie. PCG is CG op \(D^{-1}AD^{-T}\) met \(D=\operatorname{diag}(\sqrt{A_{ii}})\). Kies ook een matrix met geclusterde of gespreide eigenwaarden.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let mk = 'vb', m = 200; const cache = {};
    const getA = () => {
      const key = mk + m; if (cache[key]) return cache[key];
      let mv, diag, xs, info = '';
      if (mk === 'vb') {
        const A = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? m + 2 * (i + 1) : (m - Math.abs(i - j)) / 4)));
        mv = v => A.map(r => dotv(r, v)); diag = A.map((r, i) => r[i]);
        xs = LA.solve(A, new Array(m).fill(1));
      } else {
        const r = rng(5), lam = Array.from({ length: m }, (_, i) => (mk === 'clus' ? [1, 10, 100][i % 3] * (1 + 0.02 * (r() - 0.5)) : 1 + 99 * i / (m - 1)));
        mv = v => v.map((x, i) => lam[i] * x); diag = lam.slice(); xs = lam.map(l => 1 / l);
        info = mk === 'clus' ? 'drie clusters rond 1, 10, 100' : '100 gelijk verspreide eigenwaarden';
      }
      return (cache[key] = { mv, diag, xs, info });
    };
    const draw = () => {
      const { mv, diag, xs, info } = getA(), b = new Array(m).fill(1), K = 150;
      const runs = { sd: cgRun(mv, b, K, 'sd'), cg: cgRun(mv, b, K, 'cg'), pcg: cgRun(mv, b, K, 'pcg', diag) };
      const nb = Math.sqrt(m), eA = x => { const e = x.map((v, i) => v - xs[i]); return Math.sqrt(Math.max(dotv(e, mv(e)), 0)); }, e0 = eA(new Array(m).fill(0));
      const ser = (k, col, lab) => ({ pts: runs[k].rn.map((v, i) => [i, Math.max(v / nb, 1e-16)]), color: col, width: 1.8, label: lab });
      const ser2 = (k, col, lab) => ({ pts: runs[k].xs.map((x, i) => [i, Math.max(eA(x) / e0, 1e-16)]), color: col, width: 1.8, label: lab });
      const it = k => runs[k].rn.findIndex(v => v / nb < 1e-8);
      out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, K], y: [1e-16, 10], ylog: true, xlabel: 'k', ylabel: '‖rₖ‖ / ‖b‖', height: 200, series: [ser('sd', 'var(--hot)', 'steilste afd.'), ser('cg', 'var(--accent)', 'CG'), ser('pcg', 'var(--ok)', 'PCG')] })}</div>`
        + `<div>${ui.plot({ x: [0, K], y: [1e-16, 10], ylog: true, xlabel: 'k', ylabel: '‖eₖ‖_A / ‖e₀‖_A', height: 200, series: [ser2('sd', 'var(--hot)', 'steilste afd.'), ser2('cg', 'var(--accent)', 'CG'), ser2('pcg', 'var(--ok)', 'PCG')] })}</div></div>`
        + `<div class="readout"><span class="chip"><b>iteraties tot 10⁻⁸</b>SD ${it('sd') < 0 ? '> ' + K : it('sd')}, CG ${it('cg') < 0 ? '> ' + K : it('cg')}, PCG ${it('pcg') < 0 ? '> ' + K : it('pcg')}</span>${info ? `<span class="chip"><b>spectrum</b>${info}</span>` : ''}</div>`;
    };
    ui.select(c, 'matrix', [{ v: 'vb', t: 'Voorbeeld 11.1' }, { v: 'clus', t: 'diagonaal, 3 clusters' }, { v: 'unif', t: 'diagonaal, gespreid [1, 100]' }], v => { mk = v; draw(); }, 'vb');
    ui.select(c, 'grootte m', [{ v: '100', t: '100' }, { v: '200', t: '200' }, { v: '400', t: '400' }], v => { m = +v; draw(); }, '200');
    draw();
    ui.info(d, 'Bij Voorbeeld 11.1 haalt CG 10⁻⁸ in enkele tientallen stappen, steilste afdaling niet in 150. De diagonale preconditioner versnelt nog eens. Links zie je dat het CG-residu niet monotoon hoeft te dalen; rechts daalt de A-norm van de fout wel altijd (11.15). Bij drie clusters convergeert CG in een handvol stappen (één nulpunt van p per cluster), bij een gespreid spectrum duurt het langer. Bij de diagonale matrices is de diagonale preconditioner exact: PCG is klaar in één stap.');
    ui.quiz(root, { q: 'Een SPD-matrix van 10⁶ × 10⁶ heeft maar 5 verschillende eigenwaarden. Na hoeveel CG-stappen is de oplossing (in exacte rekenkunde) exact?',
      opts: ['10⁶', '5', '1', '25'], correct: 1,
      why: 'Neem p(λ) = ∏(1 − λ/λᵢ) over de 5 eigenwaarden: graad 5, p(0) = 1 en p(λᵢ) = 0. Volgens (11.18) is de fout dan nul na 5 stappen.' });
  },
  kern: [
    tex`CG: \(p^{(k)}=r^{(k)}+\beta^{(k)}p^{(k-1)}\) met \(\beta=\|r^{(k)}\|^2/\|r^{(k-1)}\|^2\), \(\alpha=\|r^{(k-1)}\|^2/p^TAp\); één product met \(A\) per stap.`,
    tex`Residuen orthogonaal (11.7), richtingen \(A\)-toegevoegd (11.8); alles spant \(\mathcal K_k(A,b)\) op (11.6).`,
    tex`\(x^{(k)}\) minimaliseert \(\|x-x^*\|_A\) over \(\mathcal K_k\) (11.14): monotone fout, exact na \(\le m\) stappen.`,
    tex`\(\|e^{(k)}\|_A=\min_{p(0)=1}\|p(A)e^{(0)}\|_A\): geclusterde eigenwaarden \(\Rightarrow\) snel. Preconditioner \(D\): CG op \(D^{-1}AD^{-T}\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Voer CG volledig uit op \(A=\operatorname{diag}(3,1)\), \(b=(3,1)^T\), \(x^{(0)}=0\).</p>`,
      a: tex`<p>\(r^{(0)}=p^{(0)}=(3,1)\), \(r^Tr=10\), \(p^TAp=28\), \(\alpha=\tfrac5{14}\). \(x^{(1)}=(\tfrac{15}{14},\tfrac5{14})\), \(r^{(1)}=(3-\tfrac{45}{14},\ 1-\tfrac5{14})\) \(=(-\tfrac3{14},\tfrac9{14})\), \(\|r^{(1)}\|^2=\tfrac{90}{196}\). \(\beta=\tfrac{9}{196}\), \(p^{(1)}=(-\tfrac{42}{196}+\tfrac{27}{196},\ \tfrac{126}{196}+\tfrac9{196})\) \(=(-\tfrac{15}{196},\tfrac{135}{196})\). \(p^TAp=\tfrac{675+18225}{196^2}=\tfrac{18900}{196^2}\), \(\alpha=\tfrac{90\cdot196}{18900}=\tfrac{14}{15}\). \(x^{(2)}=(\tfrac{15}{14}-\tfrac1{14},\ \tfrac5{14}+\tfrac9{14})=(1,1)\). ✓</p>` },
    { t: 'reken', q: tex`<p>Controleer in de vorige oefening \(r^{(0)T}r^{(1)}=0\) en \(p^{(0)T}Ap^{(1)}=0\).</p>`,
      a: tex`<p>\(3\cdot(-\tfrac3{14})+\tfrac9{14}=0\). \(Ap^{(1)}=(-\tfrac{45}{196},\tfrac{135}{196})\), en \(3\cdot(-\tfrac{45}{196})+1\cdot\tfrac{135}{196}=0\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is \(\|e^{(k)}\|_A\) geen bruikbaar stopcriterium, en wat gebruik je wel?</p>`,
      a: tex`<p>Je hebt \(x^*\) nodig om \(e^{(k)}\) te berekenen. Het residu \(r^{(k)}=b-Ax^{(k)}=-Ae^{(k)}\) is wel beschikbaar (het wordt toch bijgewerkt); stop als \(\|r^{(k)}\|_2\lt\epsilon\).</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat CG in de Krylov-ruimte de fout in de \(A\)-norm minimaliseert, en leid daaruit het verband met veeltermbenadering af. Wat zegt dat over de convergentiesnelheid?</p>`,
      a: tex`<p>Zie het bewijs van Stelling 11.3.3: \(x=x^{(k)}+\Delta x\), \(Ae^{(k)}=-r^{(k)}\perp\mathcal K_k\), dus de kruisterm valt weg. Dan \(x-x^*=\hat p(A)e^{(0)}\) met \(\hat p(0)=1\) (Stelling 11.3.4). Met \(A=X\Lambda X^{-1}\): de fout is klein als een veelterm van graad \(k\) met \(p(0)=1\) klein is op alle eigenwaarden. Weinig verschillende eigenwaarden of goede clusters: snel; een groot \(\kappa\): traag (grens met \((\sqrt\kappa-1)/(\sqrt\kappa+1)\)). Preconditioneren clustert het spectrum.</p>` },
  ],
});
