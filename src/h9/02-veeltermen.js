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
<p>Voor een veelterm \(p(z)=\sum_{i=0}^n c_iz^i\) definiëren we</p>
$$p(A)=c_0I_m+c_1A+c_2A^2+\cdots+c_nA^n.$$
<p>De constante term wordt dus \(c_0I_m\), niet het getal \(c_0\): anders kan je hem niet bij een matrix optellen. Zo hoort bij \(p(z)=z^2-4z+3\) de matrix \(A^2-4A+3I\).</p>
<h3>Eerst één eigenvector</h3>
<p>Is \(Av=\lambda v\), dan is \(A^2v=A(\lambda v)=\lambda^2v\), en zo verder \(A^kv=\lambda^kv\). Tel je die termen op, dan volgt meteen</p>
$$p(A)\,v=p(\lambda)\,v .$$
<p>Daar is geen diagonaliseerbaarheid voor nodig: elke eigenvector van \(A\) is ook een eigenvector van \(p(A)\), met eigenwaarde \(p(\lambda)\). Twee veeltermen in dezelfde matrix commuteren bovendien altijd: \(p(A)q(A)=q(A)p(A)\).</p>
<h3>Alle eigenvectoren tegelijk</h3>
<p>Is \(A\) diagonaliseerbaar, \(A=XDX^{-1}\) (9.1), dan kan je dit voor alle eigenvectoren samen opschrijven. Uit (9.1) volgt \(A^2=XDX^{-1}XDX^{-1}=XD^2X^{-1}\), en zo verder \(A^k=XD^kX^{-1}\). Dus</p>
$$\begin{aligned}p(A)&=X\,p(D)\,X^{-1},\\ p(D)&=\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big).\end{aligned} \tag{9.3}$$</div>`);
    add(root, B('samenvatting', '', tex`<ul>
<li><b>Spectral mapping theorem:</b> \(p(A)\) heeft <em>dezelfde eigenvectoren</em> als \(A\), met eigenwaarden \(p(\lambda_1),\dots,p(\lambda_m)\). Dit geldt ook als \(A\) niet diagonaliseerbaar is, en voor algemenere functies (zoals de matrixexponentiële uit §8.2).</li>
<li><b>Cayley–Hamilton:</b> voor de karakteristieke veelterm \(p_A(z)=\det(zI-A)\) geldt \(p_A(A)=0\). Uit (9.3): \(p_A(\lambda_i)=0\) voor alle \(i\), dus \(p_A(D)=0\) en \(p_A(A)=X\,p_A(D)\,X^{-1}=0\).</li></ul>`));
    add(root, tex`<div class="prose"><h2>Waarom geldt (9.3)? De kern in één regel</h2>
<p>Het hele bewijs steunt op het feit dat \(X^{-1}X=I\) telkens wegvalt tussen twee factoren:</p>
$$\begin{aligned}A^3&=(XDX^{-1})(XDX^{-1})(XDX^{-1})\\&=XD\underbrace{X^{-1}X}_{I}D\underbrace{X^{-1}X}_{I}DX^{-1}\\&=XD^3X^{-1}.\end{aligned}$$
<p>Een macht van een diagonaalmatrix is makkelijk: je neemt gewoon elke diagonaalwaarde tot die macht, \(D^3=\operatorname{diag}(\lambda_1^3,\dots,\lambda_m^3)\). Tel je zulke termen op met coëfficiënten \(c_i\), dan krijg je op de diagonaal precies \(p(\lambda_i)\). Lees (9.3) daarna als een eigenwaardenontbinding: de kolommen van \(X\) blijven de eigenvectoren, enkel de getallen op de diagonaal veranderen.</p></div>`);
    add(root, B('voorbeeld', ': een veelterm van een 2×2 matrix', tex`<p>Neem \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\). De eigenwaarden zijn \(\lambda_1=3\) met \(x_1=[1\ \ 1]^T\) en \(\lambda_2=1\) met \(x_2=[1\ \ {-1}]^T\). Eerst \(A^2\):</p>
$$A^2=\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}2&1\\1&2\end{bmatrix}=\begin{bmatrix}5&4\\4&5\end{bmatrix}.$$
<h4>1. Spectral mapping met \(p(z)=z^2-z\)</h4>
$$\begin{aligned}p(A)=A^2-A&=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}2&1\\1&2\end{bmatrix}\\&=\begin{bmatrix}3&3\\3&3\end{bmatrix}.\end{aligned}$$
<p>Controle: \(p(A)x_1=[6\ \ 6]^T=6\,x_1\) en \(p(A)x_2=[0\ \ 0]^T=0\cdot x_2\). De eigenvectoren zijn dezelfde, de eigenwaarden zijn \(p(3)=9-3=6\) en \(p(1)=1-1=0\), precies zoals (9.3) voorspelt.</p>
<h4>2. Cayley–Hamilton</h4>
<p>De karakteristieke veelterm is \(p_A(z)=\det(zI-A)=(z-2)^2-1\), dus \(p_A(z)=z^2-4z+3=(z-3)(z-1)\). Invullen:</p>
$$\begin{aligned}p_A(A)&=A^2-4A+3I\\&=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}8&4\\4&8\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}\\&=\begin{bmatrix}0&0\\0&0\end{bmatrix}.\end{aligned}$$
<h4>3. Inverse en verschuiving</h4>
<p>Ook \(A^{-1}\) en \((\sigma I-A)^{-1}\) houden dezelfde eigenvectoren. Met \(\sigma=0.9\): \((0.9I-A)^{-1}\) heeft eigenwaarden \(\frac{1}{0.9-3}=-0.476\) en \(\frac{1}{0.9-1}=-10\). De eigenwaarde \(1\), die het dichtst bij \(\sigma\) ligt, is nu veruit de grootste in modulus. Dat is het idee achter inverse iteratie met verschuiving.</p>`));
    add(root, tex`<div class="prose"><h2>Wat doet \(p(A)\) met een willekeurige vector?</h2>
<p>Dit is de vorm waarin je \(p(A)\) in de rest van het hoofdstuk tegenkomt. Schrijf een startvector als combinatie van eigenvectoren, \(b=\sum_{i=1}^m c_ix_i\). Omdat \(p(A)\) lineair is en elke \(x_i\) enkel schaalt:</p>
$$p(A)\,b=\sum_{i=1}^m c_i\,p(\lambda_i)\,x_i .$$
<p>Een veelterm werkt dus als een <b>filter</b> op de componenten van \(b\): de component langs \(x_i\) wordt vermenigvuldigd met \(p(\lambda_i)\). Waar \(|p(\lambda_i)|\) groot is, blijft de component over; waar \(p(\lambda_i)=0\), verdwijnt hij volledig.</p>
<ul><li><b>Methode van de machten:</b> vaste filter \(p(z)=z^k\). Na normalisatie overleeft de component met de grootste \(|\lambda_i|\).</li>
<li><b>Krylov / Arnoldi:</b> de Krylov-ruimte bevat precies alle gefilterde versies van \(b\) met een veelterm van graad hoogstens \(k-1\): $$\begin{aligned}\mathcal{K}_k(A,b)&=\big\langle b,Ab,\dots,A^{k-1}b\big\rangle\\&=\big\{\,p(A)b\ :\ \deg p\le k-1\,\big\}.\end{aligned}$$ Arnoldi kiest uit al die filters de beste, in plaats van enkel \(z^{k-1}\).</li>
<li><b>QR-algoritme:</b> filter \(p(z)=\prod_i(z-\rho_i)\) met verschuivingen \(\rho_i\). Die maakt de componenten bij eigenwaarden dicht bij de \(\rho_i\) bijna nul.</li></ul></div>`);
    add(root, B('voorbeeld', ': een veelterm als filter', tex`<p>Neem opnieuw \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), met \(x_1=[1\ \ 1]^T\) (\(\lambda_1=3\)) en \(x_2=[1\ \ {-1}]^T\) (\(\lambda_2=1\)), en de startvector \(b=e_1=[1\ \ 0]^T\).</p>
<h4>1. Ontbinden in eigenvectoren</h4>
$$\begin{aligned}b=\begin{bmatrix}1\\0\end{bmatrix}&=\tfrac12\begin{bmatrix}1\\1\end{bmatrix}+\tfrac12\begin{bmatrix}1\\-1\end{bmatrix}\\&=\tfrac12x_1+\tfrac12x_2 .\end{aligned}$$
<h4>2. Filter \(p(z)=z^3\) (drie stappen van de machten)</h4>
$$A^3b=\tfrac12\cdot27\,x_1+\tfrac12\cdot1\,x_2=\begin{bmatrix}14\\13\end{bmatrix}.$$
<p>Controle via de matrix: \(A^3=AA^2=\begin{bmatrix}14&13\\13&14\end{bmatrix}\), en de eerste kolom is inderdaad \([14\ \ 13]^T\). De verhouding van de componenten langs \(x_2\) en \(x_1\) is gezakt van \(1\) naar \(1/27=(\lambda_2/\lambda_1)^3\): de vector draait naar \(x_1\), maar nooit helemaal.</p>
<h4>3. Filter \(p(z)=z-1\): één factor met een nulpunt in \(\lambda_2\)</h4>
$$\begin{aligned}(A-I)\,b&=\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}\\&=\begin{bmatrix}1\\1\end{bmatrix}=x_1 .\end{aligned}$$
<p>Volgens de formule: \(\tfrac12(3-1)\,x_1+\tfrac12(1-1)\,x_2=x_1\). Eén factor met nulpunt in \(\lambda_2=1\) haalt de \(x_2\)-component <em>in één stap</em> volledig weg, waar \(z^k\) hem enkel geleidelijk kleiner maakt.</p>
<h4>4. Filter \(p(z)=z-3\)</h4>
$$\begin{aligned}(A-3I)\,b&=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}\\&=\begin{bmatrix}-1\\1\end{bmatrix}=-x_2 .\end{aligned}$$
<p>Nu verdwijnt net de component bij \(\lambda_1=3\). Precies dit doen de verschuivingen in het QR-algoritme: een verschuiving \(\rho\approx\lambda_i\) maakt de component bij \(\lambda_i\) bijna nul, en daardoor convergeert die eigenwaarde snel.</p>`));
    add(root, tex`<div class="prose"><h2>Wat als \(A\) niet diagonaliseerbaar is?</h2>
<p>Dan bestaat (9.3) niet, want er is geen inverteerbare \(X\) met eigenvectoren. De eigenwaarden van \(p(A)\) zijn nog steeds \(p(\lambda_1),\dots,p(\lambda_m)\) (via de Schur- of Jordan-vorm), maar \(p(A)\) is dan niet meer gewoon "diagonaal in de eigenbasis". Het kleinste voorbeeld maakt het verschil duidelijk.</p></div>`);
    add(root, B('voorbeeld', ': een Jordan-blok', tex`<p>Neem \(J=\begin{bmatrix}2&1\\0&2\end{bmatrix}\). De enige eigenwaarde is \(\lambda=2\) (dubbel), en er is maar één eigenvector \(e_1\).</p>
<h4>1. Machten</h4>
$$J^2=\begin{bmatrix}4&4\\0&4\end{bmatrix},\qquad J^3=\begin{bmatrix}8&12\\0&8\end{bmatrix},$$
<p>en in het algemeen</p>
$$J^k=\begin{bmatrix}2^k&k\,2^{k-1}\\0&2^k\end{bmatrix}.$$
<p>Rechtsboven staat telkens de afgeleide van \(z^k\) in \(z=2\): \(\tfrac{d}{dz}z^k=k\,z^{k-1}\).</p>
<h4>2. Een algemene veelterm</h4>
<p>Tel de termen op met coëfficiënten \(c_k\):</p>
$$p(J)=\begin{bmatrix}p(2)&p'(2)\\0&p(2)\end{bmatrix}.$$
<p>De eigenwaarde van \(p(J)\) is \(p(2)\), zoals spectral mapping zegt. Maar er staat ook \(p'(2)\) in, en dat kan (9.3) nooit geven. Voor \(p(z)=z^2-z\): \(p(2)=2\) en \(p'(2)=2\cdot2-1=3\), dus \(p(J)=\begin{bmatrix}2&3\\0&2\end{bmatrix}\). Narekenen: \(J^2-J=\begin{bmatrix}4-2&4-1\\0&4-2\end{bmatrix}\).</p>
<h4>3. Cayley–Hamilton</h4>
<p>\(p_J(z)=(z-2)^2\) heeft \(p_J(2)=0\) én \(p_J'(2)=0\) (dubbel nulpunt). Dus \(p_J(J)=0\):</p>
$$\begin{aligned}J^2-4J+4I&=\begin{bmatrix}4&4\\0&4\end{bmatrix}-\begin{bmatrix}8&4\\0&8\end{bmatrix}\\&\quad+\begin{bmatrix}4&0\\0&4\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}.\end{aligned}$$
<p>De eenvoudigere veelterm \(z-2\) volstaat <em>niet</em>: \(J-2I=\begin{bmatrix}0&1\\0&0\end{bmatrix}\neq0\). Bij de diagonaliseerbare matrix \(2I\), met dezelfde dubbele eigenwaarde, is \(z-2\) wel genoeg.</p>`));
    add(root, B('letop', '', tex`<p>Het argument "\(p_A(\lambda_i)=0\) voor alle \(i\), dus \(p_A(D)=0\), dus \(p_A(A)=0\)" werkt enkel als \(A\) diagonaliseerbaar is. Cayley–Hamilton zelf geldt voor <em>elke</em> vierkante matrix; het algemene bewijs gebruikt bijvoorbeeld de Schur-ontbinding \(A=QTQ^*\) en toont \(p_A(T)=0\) voor de bovendriehoeksmatrix \(T\). Het Jordan-blok hierboven laat zien waarom een meervoudige eigenwaarde ook een meervoudig nulpunt nodig heeft.</p>`));
    add(root, tex`<div class="prose"><h2>Twee gevolgen van Cayley–Hamilton</h2>
<p><b>1. \(A^{-1}\) is een veelterm in \(A\).</b> Schrijf \(p_A(z)=z^m+a_{m-1}z^{m-1}+\cdots+a_1z+a_0\), met \(a_0=(-1)^m\det A\). Uit \(p_A(A)=0\) volgt \(A\,(A^{m-1}+\cdots+a_1I)=-a_0I\), dus als \(\det A\neq0\):</p>
$$\begin{aligned}A^{-1}=-\frac{1}{a_0}\big(&A^{m-1}+a_{m-1}A^{m-2}\\&+\cdots+a_1I\big).\end{aligned}$$
<p>Voor \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) met \(A^2-4A+3I=0\) geeft dat \(A(A-4I)=-3I\), dus</p>
$$A^{-1}=\tfrac13(4I-A)=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}.$$
<p>Controle, eerste kolom van \(AA^{-1}\): \(\tfrac13\big(2\cdot2+1\cdot(-1)\big)=1\) en \(\tfrac13\big(1\cdot2+2\cdot(-1)\big)=0\). In het bijzonder ligt \(A^{-1}b\) in de Krylov-ruimte \(\mathcal{K}_m(A,b)\). Daarop steunen Krylov-methoden voor stelsels \(Ax=b\), zoals GMRES.</p>
<p><b>2. Een Krylov-ruimte groeit hoogstens tot dimensie \(m\).</b> \(A^mb\) is een combinatie van \(b,Ab,\dots,A^{m-1}b\), want \(p_A(A)b=0\). Daarom eindigt Arnoldi op zijn laatst na \(m\) stappen, en vroeger als \(b\) slechts componenten langs enkele eigenvectoren heeft (zie de les over afbreken).</p></div>`);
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
    ui.quiz(root, { q: '\\(A\\) heeft eigenwaarden \\(1,2,5\\) en \\(b=x_1+x_2+x_3\\). Welke vector is \\((A-I)(A-2I)\\,b\\)?',
      opts: ['\\(12\\,x_3\\)', '\\(0\\)', '\\(4x_1+2x_2+12x_3\\)'], correct: 0,
      why: 'De component langs \\(x_i\\) wordt vermenigvuldigd met \\(p(\\lambda_i)=(\\lambda_i-1)(\\lambda_i-2)\\): dat is \\(0\\) voor \\(\\lambda=1\\) en \\(\\lambda=2\\), en \\(4\\cdot3=12\\) voor \\(\\lambda=5\\). Twee goed gekozen factoren filteren dus twee componenten weg.' });
  },
});
