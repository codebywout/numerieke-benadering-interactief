/* =====================================================================
   Hoofdstuk 9 · stap 2: Veeltermen van matrices
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   2. Veeltermen van matrices
   ================================================================= */
lessons.push({
  id: 'h9-veeltermen', title: 'Veeltermen van matrices',
  lead: 'Het rekeninstrument dat het hele hoofdstuk draagt: wat doet p(A) met de eigenwaarden?',
  build(root) {
    add(root, tex`<div class="prose">
<p>Voor een veelterm \(p(z)=\sum_{i=0}^n c_iz^i\) definiëren we
$$p(A)=c_0I_m+c_1A+c_2A^2+\cdots+c_nA^n.$$
Uit (9.1) volgt \(A^2=XDX^{-1}XDX^{-1}=XD^2X^{-1}\), en zo verder \(A^k=XD^kX^{-1}\). Dus</p>
$$p(A)=X\,p(D)\,X^{-1},\qquad p(D)=\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big). \tag{9.3}$$</div>`);
    add(root, B('samenvatting', '', tex`<ul>
<li><b>Spectral mapping theorem:</b> \(p(A)\) heeft <em>dezelfde eigenvectoren</em> als \(A\), met eigenwaarden \(p(\lambda_1),\dots,p(\lambda_m)\). Dit geldt ook als \(A\) niet diagonaliseerbaar is, en voor algemenere functies (zoals de matrixexponentiële uit §8.2).</li>
<li><b>Cayley–Hamilton:</b> voor de karakteristieke veelterm \(p_A(z)=\det(zI-A)\) geldt \(p_A(A)=0\). Uit (9.3): \(p_A(\lambda_i)=0\) voor alle \(i\), dus \(p_A(D)=0\) en \(p_A(A)=X\,p_A(D)\,X^{-1}=0\).</li></ul>`));
    add(root, tex`<div class="prose"><h2>Waarom geldt (9.3)? De kern in één regel</h2>
<p>Het hele bewijs steunt op het feit dat \(X^{-1}X=I\) telkens wegvalt tussen twee factoren:</p>
$$A^3=(XDX^{-1})(XDX^{-1})(XDX^{-1})=XD\underbrace{X^{-1}X}_{I}D\underbrace{X^{-1}X}_{I}DX^{-1}=XD^3X^{-1}.$$
<p>Een macht van een diagonaalmatrix is makkelijk: je neemt gewoon elke diagonaalwaarde tot die macht, \(D^3=\operatorname{diag}(\lambda_1^3,\dots,\lambda_m^3)\). Tel je zulke termen op met coëfficiënten \(c_i\), dan krijg je op de diagonaal precies \(p(\lambda_i)\). Lees (9.3) daarna als een eigenwaardenontbinding: de kolommen van \(X\) blijven de eigenvectoren, enkel de getallen op de diagonaal veranderen.</p></div>`);
    add(root, B('voorbeeld', ': een veelterm van een 2×2 matrix', tex`<p>Neem \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\). De eigenwaarden zijn \(\lambda_1=3\) met \(x_1=[1\ \ 1]^T\) en \(\lambda_2=1\) met \(x_2=[1\ \ {-1}]^T\). Eerst \(A^2\):</p>
$$A^2=\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}2&1\\1&2\end{bmatrix}=\begin{bmatrix}5&4\\4&5\end{bmatrix}.$$
<h4>1. Spectral mapping met \(p(z)=z^2-z\)</h4>
$$p(A)=A^2-A=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}2&1\\1&2\end{bmatrix}=\begin{bmatrix}3&3\\3&3\end{bmatrix}.$$
<p>Controle: \(p(A)x_1=[6\ \ 6]^T=6\,x_1\) en \(p(A)x_2=[0\ \ 0]^T=0\cdot x_2\). De eigenvectoren zijn dezelfde, de eigenwaarden zijn \(p(3)=9-3=6\) en \(p(1)=1-1=0\), precies zoals (9.3) voorspelt.</p>
<h4>2. Cayley–Hamilton</h4>
<p>De karakteristieke veelterm is \(p_A(z)=\det(zI-A)=(z-2)^2-1\), dus \(p_A(z)=z^2-4z+3=(z-3)(z-1)\). Invullen:</p>
$$p_A(A)=A^2-4A+3I=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}8&4\\4&8\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}.$$
<h4>3. Inverse en verschuiving</h4>
<p>Ook \(A^{-1}\) en \((\sigma I-A)^{-1}\) houden dezelfde eigenvectoren. Met \(\sigma=0.9\): \((0.9I-A)^{-1}\) heeft eigenwaarden \(\frac{1}{0.9-3}=-0.476\) en \(\frac{1}{0.9-1}=-10\). De eigenwaarde \(1\), die het dichtst bij \(\sigma\) ligt, is nu veruit de grootste in modulus. Dat is het idee achter inverse iteratie met verschuiving.</p>`));
    add(root, tex`<div class="prose"><h2>Eén tabel voor het hele hoofdstuk</h2>
<p>Elke methode in dit hoofdstuk past een functie \(f\) toe op \(A\) en buit uit welke eigenwaarde daardoor <em>dominant</em> wordt, dus het grootst in modulus:</p></div>
<div class="scroll-x"><table class="data"><thead><tr><th>je rekent met</th><th>eigenwaarden worden</th><th>dominant wordt</th><th>gebruikt in</th></tr></thead><tbody>
<tr><td>\(A^k\)</td><td>\(\lambda_i^k\)</td><td>grootste \(|\lambda_i|\)</td><td>methode van de machten</td></tr>
<tr><td>\(A^{-1}\)</td><td>\(1/\lambda_i\)</td><td>kleinste \(|\lambda_i|\)</td><td>inverse iteratie</td></tr>
<tr><td>\((\sigma I-A)^{-1}\)</td><td>\(1/(\sigma-\lambda_i)\)</td><td>\(\lambda_i\) dichtst bij \(\sigma\)</td><td>inverse iteratie met verschuiving</td></tr>
<tr><td>\(p(A)=\prod_{i=1}^{\ell}(A-\rho_iI)\)</td><td>\(p(\lambda_i)\)</td><td>\(\lambda_i\) het verst van de \(\rho_i\); die dichtbij worden net het <em>kleinst</em></td><td>QR-algoritme (§9.2)</td></tr>
</tbody></table></div>
<p class="prose">Probeer het hieronder met de matrix van Voorbeeld 9.1.</p>`);
    const d = ui.demo(root, 'Spectral mapping', 'Welke eigenwaarde wordt dominant onder f?');
    ui.info(d, 'De balken tonen |f(λ)| voor de drie eigenwaarden van Voorbeeld 9.1. De methode van de machten op f(A) vindt de eigenvector bij de grootste balk (blauw). Hoe kleiner de verhouding tussen de tweede en de grootste balk, hoe sneller dat gaat.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let f = 'pow', k = 3, sig = 0.7;
    const F = { pow: z => z ** k, shift: z => z - sig, inv: z => 1 / z, sinv: z => 1 / (sig - z) };
    const names = { pow: () => `f(z) = z^${k}`, shift: () => `f(z) = z − σ`, inv: () => 'f(z) = 1/z', sinv: () => 'f(z) = 1/(σ − z)' };
    const draw = () => {
      const vals = L91.map(F[f]), mags = vals.map(Math.abs), imax = mags.indexOf(Math.max(...mags));
      const sorted = [...mags].sort((a, b) => b - a), ratio = sorted[1] / sorted[0];
      const W = 640, Hh = 150, bw = 120, maxm = Math.max(...mags);
      let svg = `<svg class="plot" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="staafdiagram |f(λ)|">`;
      L91.forEach((l, i) => {
        const x = 60 + i * 200, h = 100 * mags[i] / maxm;
        svg += `<rect x="${x}" y="${110 - h}" width="${bw}" height="${h}" rx="3" style="fill:${i === imax ? 'var(--accent)' : 'var(--line)'}"/>`;
        svg += `<text x="${x + bw / 2}" y="${128}" text-anchor="middle">λ${i + 1} = ${fmt(l, 3, 'fix')}</text>`;
        svg += `<text x="${x + bw / 2}" y="${104 - h}" text-anchor="middle" style="fill:var(--ink);font-weight:600">|f| = ${fmt(mags[i], 3)}</text>`;
      });
      svg += '</svg>';
      out.innerHTML = `${svg}<div class="readout"><span class="chip"><b>functie</b>${names[f]()}</span><span class="chip good"><b>dominant</b>λ${imax + 1}</span><span class="chip warn"><b>verhouding tweede/grootste</b>${fmt(ratio, 3, 'fix')}</span></div>`;
    };
    ui.select(c, 'f', [{ v: 'pow', t: 'z^k (machten)' }, { v: 'inv', t: '1/z (inverse iteratie)' }, { v: 'sinv', t: '1/(σ−z) (met verschuiving)' }, { v: 'shift', t: 'z − σ' }], v => { f = v; draw(); });
    ui.slider(c, { label: 'k', min: 1, max: 12, step: 1, value: 3 }, v => { k = v; draw(); });
    ui.slider(c, { label: 'σ', min: -2, max: 6, step: 0.05, value: 0.7, fmt: v => v.toFixed(2) }, v => { sig = v; draw(); });
    draw();
    // Cayley-Hamilton numeriek
    const d2 = ui.demo(root, 'Cayley–Hamilton', 'Controleer p_A(A) = 0 voor Voorbeeld 9.1');
    const A = A91, tr = A[0][0] + A[1][1] + A[2][2];
    const c1 = A[0][0] * A[1][1] - A[0][1] * A[1][0] + A[0][0] * A[2][2] - A[0][2] * A[2][0] + A[1][1] * A[2][2] - A[1][2] * A[2][1];
    const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    const A2 = LA.matmul(A, A), A3 = LA.matmul(A2, A), I = LA.eye(3);
    const R = A3.map((r, i) => r.map((v, j) => v - tr * A2[i][j] + c1 * A[i][j] - det * I[i][j]));
    // p_A(z) = z³ − tr·z² + c1·z − det; tekens netjes zetten (c1 en det kunnen negatief zijn)
    const term = (c, s) => `${c < 0 ? '-' : '+'}${fmt(Math.abs(c), 2, 'fix')}${s}`;
    const pz = `z^3${term(-tr, 'z^2')}${term(c1, 'z')}${term(-det, '')}`, pA = `A^3${term(-tr, 'A^2')}${term(c1, 'A')}${term(-det, 'I')}`;
    add(d2, tex`<p class="small">Met spoor \(${fmt(tr, 2, 'fix')}\), som van de \(2\times2\) hoofdminoren \(${fmt(c1, 2, 'fix')}\) en determinant \(${fmt(det, 2, 'fix')}\) is \(p_A(z)=${pz}\). Dan is \(${pA}\) gelijk aan</p>`);
    add(d2, ui.matrix(R, { d: 2, mode: 'exp', label: 'p<sub>A</sub>(A) =' }));
    ui.info(d2, 'Op afrondingsfouten van orde 10⁻¹⁴ na is dit de nulmatrix.');
    ui.quiz(root, { q: 'Je wil de eigenvector bij \\(\\lambda_3\\approx 0.80\\) van Voorbeeld 9.1. Welke functie maakt die eigenwaarde dominant?',
      opts: ['\\(f(z)=z^k\\) met grote \\(k\\)', '\\(f(z)=1/(\\sigma-z)\\) met \\(\\sigma=0.75\\)', '\\(f(z)=z-0.75\\)'], correct: 1,
      why: 'Met \\(f(z)=1/(\\sigma-z)\\) wordt de eigenwaarde dichtst bij \\(\\sigma\\) de grootste in modulus. \\(z-\\sigma\\) doet het omgekeerde: die maakt \\(\\lambda_3\\) net het kleinst.' });
  },
});
