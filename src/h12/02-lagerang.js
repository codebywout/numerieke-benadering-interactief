/* =====================================================================
   Hoofdstuk 12 · stap 2: Lage-rangbenaderingen (§12.2)
   ===================================================================== */
/* QR met kolomverwisselingen: Frobeniusfout van de rang-k benadering na elke stap
   (de norm van de restkolommen die nog niet gekozen zijn) */
function qrErrorCurve(A, K) {
  const m = A.length, n = A[0].length, C = Array.from({ length: n }, (_, j) => A.map(r => r[j])), err = [];
  for (let j = 0; j < K; j++) {
    let best = j, bn = -1;
    for (let l = j; l < n; l++) { const v = dotv(C[l], C[l]); if (v > bn) { bn = v; best = l; } }
    [C[j], C[best]] = [C[best], C[j]];
    const r = Math.sqrt(bn), q = C[j].map(v => (r > 0 ? v / r : 0));
    let f = 0;
    for (let l = j + 1; l < n; l++) { const h = dotv(q, C[l]); for (let i = 0; i < m; i++) C[l][i] -= h * q[i]; f += dotv(C[l], C[l]); }
    err.push(Math.sqrt(f));
  }
  return err;
}
/* het eigen beeld van 96×96 met zijn SVD; les 4 gebruikt het ook */
let H12IMG = null;
function h12Image() {
  if (!H12IMG) { const A = makeImage(96); H12IMG = { A, S: svdJacobi(A), nA: fro(A) }; }
  return H12IMG;
}

lessons.push({
  id: 'h12-lagerang', title: 'Lage-rangbenaderingen',
  lead: 'Hoe beschrijf je een grote matrix met veel minder getallen? Schrijf ze als een som van lagen en laat de kleine lagen weg.',
  build(root) {
    const D = h12Image();
    const T = (x, y, t, kl, an = 'middle', fs = 14) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:${fs}px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;

    /* het beeld met 1, 5 en 20 lagen naast het origineel */
    const beelden = () => {
      const tegel = (M, titel, onder) => `<div style="text-align:center;font-size:14px;line-height:1.45">${imgTag(M, titel, 170)}<b style="display:block;margin-top:6px">${titel}</b>${onder}</div>`;
      return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:14px 12px">${[1, 5, 20].map(k => tegel(clamp255(lowRank(D.S, k)), k === 1 ? '1 laag' : k + ' lagen', `${193 * k} getallen`)).join('')}${tegel(D.A, 'origineel', '9216 getallen')}</div>`;
    };

    /* B = X Y*: een groot vierkant als product van een smalle en een platte rechthoek */
    const blokken = () => {
      const blok = (x, y, b, h, kl) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="3" style="fill:${kl};fill-opacity:.18;stroke:${kl};stroke-width:2"/>`;
      return `<svg viewBox="0 0 540 176" style="width:100%;max-width:560px;display:block;margin:0 auto" role="img" aria-label="een matrix van 512 bij 512 als product van 512 bij 20 en 20 bij 512">`
        + blok(60, 8, 120, 120, 'var(--muted)') + T(120, 74, 'B', 'var(--ink)', 'middle', 18) + T(218, 74, '=', 'var(--ink)', 'middle', 22)
        + blok(256, 8, 14, 120, 'var(--accent)') + T(284, 74, 'X', 'var(--accent)', 'start', 18) + blok(340, 8, 120, 14, 'var(--accent)') + T(400, 44, 'Y*', 'var(--accent)', 'middle', 18)
        + T(120, 150, '512 × 512', 'var(--muted)') + T(120, 170, '262144 getallen', 'var(--muted)') + T(263, 150, '512 × 20', 'var(--accent)') + T(400, 150, '20 × 512', 'var(--accent)') + T(331, 170, 'samen 20480 getallen', 'var(--accent)') + '</svg>';
    };

    /* lengtes van de restkolommen in het QR-voorbeeld */
    const resten = () => {
      const groep = (x, titel, st) => T(x + 75, 16, titel, 'var(--ink)') + st.map(([naam, v, tekst], i) => {
        const kl = i === st.reduce((b, s, j) => (s[1] > st[b][1] ? j : b), 0) ? 'var(--warm)' : 'var(--muted)', cx = x + 25 + 50 * i, h = 20 * v;
        return v ? `<rect x="${cx - 15}" y="${150 - h}" width="30" height="${h}" rx="3" style="fill:${kl}"/>` + T(cx, 142 - h, tekst, kl) + T(cx, 170, naam, 'var(--ink)') : T(cx, 144, 'klaar', 'var(--muted)', 'middle', 12.5) + T(cx, 170, naam, 'var(--muted)');
      }).join('') + `<line x1="${x}" x2="${x + 150}" y1="150" y2="150" style="stroke:var(--line);stroke-width:1.4"/>`;
      return `<svg viewBox="0 0 540 180" style="width:100%;max-width:580px;display:block;margin:0 auto" role="img" aria-label="lengtes van de restkolommen: 5, 2.24 en 3.20, daarna 1 en 2, daarna 1">`
        + groep(5, 'start', [['a₁', 5, '5'], ['a₂', Math.sqrt(5), '2.24'], ['a₃', Math.sqrt(10.25), '3.20']]) + groep(195, 'na stap 1', [['a₁', 0], ['a₂', 1, '1'], ['a₃', 2, '2']]) + groep(385, 'na stap 2', [['a₁', 0], ['a₂', 1, '1'], ['a₃', 0]]) + '</svg>';
    };

    /* relatieve Frobeniusfout van QR en SVD op het eigen beeld, logaritmische schaal */
    const fouten = () => {
      const K = 40, X = k => 60 + (k - 1) / (K - 1) * 380, Y = e => 190 - (Math.log10(e) + 2) * 105, s = D.S.s, staart = k => Math.sqrt(s.slice(k).reduce((t, v) => t + v * v, 0)) / D.nA;
      const ks = linspace(1, K, K), qr = qrErrorCurve(D.A, K).map(v => v / D.nA), svd = ks.map(k => staart(k));
      const pad = (e, kl) => `<polyline points="${e.map((v, i) => `${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" style="fill:none;stroke:${kl};stroke-width:2.4"/>`;
      return `<svg viewBox="0 0 540 232" style="width:100%;max-width:580px;display:block;margin:0 auto" role="img" aria-label="relatieve fout tegen de rang: de SVD ligt overal onder QR">`
        + [[0.1, '10%'], [0.01, '1%']].map(([e, t]) => `<line x1="60" x2="440" y1="${Y(e)}" y2="${Y(e)}" style="stroke:var(--line);stroke-width:1.2"/>` + T(52, Y(e) + 5, t, 'var(--muted)', 'end', 13)).join('')
        + [1, 20, 40].map(k => T(X(k), 208, k, 'var(--muted)', 'middle', 13)).join('') + T(250, 228, 'rang k', 'var(--muted)', 'middle', 13) + T(60, 16, 'relatieve fout', 'var(--muted)', 'middle', 13)
        + pad(qr, 'var(--warm)') + pad(svd, 'var(--accent)') + T(450, Y(qr[K - 1]) + 1, 'QR', 'var(--warm)', 'start') + T(450, Y(svd[K - 1]) + 9, 'SVD', 'var(--accent)', 'start') + '</svg>';
    };

    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>In de vorige les schreef je een matrix als een som van lagen, één per singuliere waarde. Bijvoorbeeld met \(\sigma_1=7\) en \(\sigma_2=1\):</p>
$$\begin{bmatrix}4&3\\3&4\end{bmatrix}=\underbrace{\begin{bmatrix}3.5&3.5\\3.5&3.5\end{bmatrix}}_{\text{laag 1, }\sigma_1=7}+\underbrace{\begin{bmatrix}0.5&-0.5\\-0.5&0.5\end{bmatrix}}_{\text{laag 2, }\sigma_2=1}$$
<p><b>Laat de kleine laag weg.</b> Je houdt laag 1 over, en elk getal is maar 0.5 fout.</p>
<p>Bij een grote matrix win je zo veel plaats. Dit beeld is een matrix van \(96\times96\) grijswaarden:</p><figure class="fig-plot">${beelden()}</figure>
<p>Met 20 van de 96 lagen herken je alles al.</p>
<h2>Wat is lage rang?</h2>
<p>De <b>rang</b> telt hoeveel lagen je minstens nodig hebt. Eén laag is een kolom maal een rij, dus elke kolom is een veelvoud van dezelfde vector:</p>
$$\begin{bmatrix}1&2\\2&4\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}$$
<p>Een matrix \(B\) van \(m\times n\) met rang hoogstens \(k\) schrijf je als een smalle matrix maal een platte:</p>
$$B=XY^*,\qquad X\in\mathbb C^{m\times k},\ Y\in\mathbb C^{n\times k}$$
<p>Je bewaart dan \(k(m+n)\) getallen in plaats van \(mn\). Met \(m=n=512\) en \(k=20\):</p><figure class="fig-plot">${blokken()}</figure>
<p>Je gebruikt dit bij beelden, datacompressie, aanbevelingssystemen en partiële differentiaalvergelijkingen.</p>
<h2>Het probleem</h2>
<p>Gegeven is een matrix \(A\) van rang \(r\). Zoek een matrix van rang hoogstens \(k\), met \(k\lt r\), die <b>zo dicht mogelijk bij \(A\)</b> ligt. Je zoekt dus in</p>
$$\mathcal M_k(m,n):=\{B\in\mathbb C^{m\times n}:\operatorname{rang}(B)\le k\}.$$
<p><b>Hoe meet je "dicht"?</b> Met een norm van de fout \(E=A-B\):</p>
<ul><li>De <b>Frobeniusnorm</b> telt alle fouten samen: \(\|E\|_F=\sqrt{\sum_{i,j}|e_{ij}|^2}\).</li>
<li>De <b>2-norm</b> is de grootste rekfactor van \(E\), dus haar grootste singuliere waarde.</li></ul>
<p><b>Waarom geen kleinste kwadraten?</b> Daar projecteer je loodrecht op een deelruimte. Maar \(\mathcal M_k\) is geen deelruimte. Twee matrices van rang 1 kunnen samen rang 2 geven:</p>
$$\underbrace{\begin{bmatrix}1&0\\0&0\end{bmatrix}}_{\text{rang 1}}+\underbrace{\begin{bmatrix}0&0\\0&1\end{bmatrix}}_{\text{rang 1}}=\underbrace{\begin{bmatrix}1&0\\0&1\end{bmatrix}}_{\text{rang 2}}$$
<p>Er zijn twee andere methodes: QR (goedkoop) en de SVD (de beste).</p>
<h2>Methode 1: QR met kolomverwisselingen</h2>
<p>Gebruik de belangrijkste kolommen eerst:</p>
<ol><li>Neem de <b>langste kolom</b> en zet ze vooraan. Deel door haar lengte, dat is \(q_1\).</li>
<li>Trek van de andere kolommen hun stuk langs \(q_1\) af. Wat overblijft, zijn de <b>restkolommen</b>.</li>
<li>Herhaal met de langste restkolom. Stop na \(k\) stappen.</li></ol></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Drie kolommen \(a_1\), \(a_2\) en \(a_3\). Zoek een benadering van rang 2.</p>
$$A=\begin{bmatrix}3&2&1.5\\4&1&2\\0&0&2\end{bmatrix}$$
<p>De langste restkolom is telkens oranje:</p><figure class="fig-plot">${resten()}</figure>
<h4>1. Kies \(a_1\)</h4>
<p>De lengtes zijn \(5\), \(2.24\) en \(3.20\). Dus \(r_{11}=5\) en \(q_1=(0.6,\ 0.8,\ 0)^T\). Trek van de andere kolommen hun stuk langs \(q_1\) af, met \(q_1^Ta_2=2\) en \(q_1^Ta_3=2.5\):</p>
$$\begin{bmatrix}2\\1\\0\end{bmatrix}-2\begin{bmatrix}0.6\\0.8\\0\end{bmatrix}=\begin{bmatrix}0.8\\-0.6\\0\end{bmatrix},\qquad\begin{bmatrix}1.5\\2\\2\end{bmatrix}-2.5\begin{bmatrix}0.6\\0.8\\0\end{bmatrix}=\begin{bmatrix}0\\0\\2\end{bmatrix}$$
<h4>2. Kies \(a_3\)</h4>
<p>De resten hebben lengte \(1\) en \(2\). De rest van \(a_3\) is het langst, dus <b>wissel kolom 2 en 3</b>. Dan is \(r_{22}=2\) en \(q_2=(0,\ 0,\ 1)^T\). De rest van \(a_2\) staat al loodrecht op \(q_2\) en verandert niet.</p>
<h4>3. Stop en vermenigvuldig</h4>
<p>Met de kolommen in de volgorde \(a_1,a_3,a_2\) is</p>
$$\underbrace{\begin{bmatrix}0.6&0\\0.8&0\\0&1\end{bmatrix}}_{Q_2}\underbrace{\begin{bmatrix}5&2.5&2\\0&2&0\end{bmatrix}}_{R_2}=\begin{bmatrix}3&1.5&1.2\\4&2&1.6\\0&2&0\end{bmatrix}$$
<p>Wissel de laatste twee kolommen terug:</p>
$$A_2^{\mathrm{qr}}=\begin{bmatrix}3&1.2&1.5\\4&1.6&2\\0&0&2\end{bmatrix}$$
<p><b>Besluit.</b> \(a_1\) en \(a_3\) kloppen exact. Enkel \(a_2\) is fout, en de fout is precies de rest die je weglaat, met lengte 1.</p></div><div class="prose">
<p>In het algemeen, als je alle stappen uitvoert:</p>
$$AP=QR,\qquad\text{of}\qquad A=QRP^T \tag{12.4}$$
<p>Hier is \(P\) de permutatiematrix die de kolommen verwisselt. Je hoeft ze niet te bewaren: noteer enkel de volgorde. De getallen op de diagonaal van \(R\) worden steeds kleiner:</p>
$$\begin{aligned}&|r_{11}|\ge|r_{22}|\ge\dots\ge|r_{nn}|\\&|r_{ii}|\ge|r_{ij}|,\quad i\le j\end{aligned} \tag{12.5}$$
${P(tex`<p>In stap 1 is \(|r_{11}|\) de lengte van de langste kolom. Een orthogonale transformatie verandert geen lengtes. Dus geen enkele kolom van \(R\) is langer dan \(|r_{11}|\), en geen enkel element \(r_{1j}\) is groter.</p>
<p>In stap 2 doe je hetzelfde met de deelmatrix zonder de eerste rij en kolom. Haar kolommen zijn stukken van de vorige kolommen, dus \(|r_{11}|\ge|r_{22}|\). Zo ga je door.</p>`, 'Waarom klopt dit?')}
<p>De eerste rijen van \(R\) wegen dus het meest door. Voor rang \(k\) hou je de eerste \(k\) kolommen van \(Q\) en de eerste \(k\) rijen van \(R\):</p>
$$A_k^{\mathrm{qr}}=Q_kR_kP^T$$
<h2>Methode 2: de SVD</h2>
<p>De lagen van de SVD staan al van groot naar klein. <b>Hou de eerste \(k\) lagen</b>, zoals bij het idee:</p>
$$A_k^{\mathrm{swo}}=U\begin{bmatrix}\sigma_1&&&\\&\ddots&&\\&&\sigma_k&\\&&&0\end{bmatrix}V^*=\sum_{i=1}^k\sigma_iu_iv_i^* \tag{12.6}$$
<p>De fout is de som van de weggelaten lagen. Haar singuliere waarden zijn dus \(\sigma_{k+1},\dots,\sigma_r\), en je kent de fout zonder ze apart te berekenen:</p>
$$\begin{aligned}\|A_k^{\mathrm{swo}}-A\|_2&=\sigma_{k+1}\\\|A_k^{\mathrm{swo}}-A\|_F&=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}\end{aligned} \tag{12.7}$$
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een matrix met singuliere waarden 5, 3 en 1. Hoe groot is de fout met rang 1 en met rang 2?</p>
<div class="scroll-x"><table class="data"><thead><tr><th>rang</th><th>weggelaten</th><th>2-norm</th><th>Frobeniusnorm</th></tr></thead><tbody>
<tr><td>1</td><td>\(3\) en \(1\)</td><td>\(3\)</td><td>\(\sqrt{3^2+1^2}\approx3.16\)</td></tr>
<tr><td>2</td><td>\(1\)</td><td>\(1\)</td><td>\(1\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> De 2-norm kijkt enkel naar de grootste weggelaten laag, de Frobeniusnorm telt ze allemaal.</p></div><div class="prose">
<h3>Beter kan niet</h3>
<p>Geen enkele andere matrix van rang hoogstens \(k\) ligt dichter bij \(A\), in geen van beide normen:</p></div>`);
    add(root, B('stelling', ' 12.2.1 (Eckart–Young–Mirsky)', tex`<p>Voor elke \(k\lt r\) geldt</p>
$$\begin{aligned}\|A-A_k^{\mathrm{swo}}\|_2&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_2,\\\|A-A_k^{\mathrm{swo}}\|_F&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_F.\end{aligned}$$`));
    add(root, P(tex`<p>Neem een willekeurige \(B\) van rang hoogstens \(k\). Je toont dat haar fout minstens zo groot is als die in (12.7).</p>
<p><b>Deel 1: de 2-norm.</b> Het plan: zoek een vector \(w\) die \(B\) naar nul stuurt, maar die \(A\) nog sterk uitrekt.</p>
<ol><li><b>Zo'n \(w\) bestaat.</b> Schrijf \(B=XY^*\). De nulruimte \(\mathcal N(Y^*)\) heeft dimensie minstens \(n-k\). De ruimte \(\langle v_1,\dots,v_{k+1}\rangle\) heeft dimensie \(k+1\). Samen is dat meer dan \(n\), dus ze hebben een vector \(w\) met \(\|w\|_2=1\) gemeen.</li>
<li><b>\(B\) doet niets met \(w\).</b> Want \(Y^*w=0\), dus \((B-A)w=-Aw\).</li>
<li><b>\(A\) rekt \(w\) minstens \(\sigma_{k+1}\) uit.</b> Schrijf \(w=\sum_{i=1}^{k+1}c_iv_i\), met \(\sum|c_i|^2=1\). Dan is</li></ol>
$$\begin{aligned}\|B-A\|_2&\ge\|(B-A)w\|_2=\|Aw\|_2\\&=\Bigl\|\sum_{i=1}^{k+1}c_i\sigma_iu_i\Bigr\|_2=\sqrt{\sum_{i=1}^{k+1}|c_i|^2\sigma_i^2}\\&\ge\sigma_{k+1}\sqrt{\sum_{i=1}^{k+1}|c_i|^2}=\sigma_{k+1}.\end{aligned}$$
<p>De tweede regel gebruikt dat de \(u_i\) orthonormaal zijn, de derde dat \(\sigma_i\ge\sigma_{k+1}\). Volgens (12.7) haalt \(A_k^{\mathrm{swo}}\) precies \(\sigma_{k+1}\).</p>
<p><b>Deel 2: de Frobeniusnorm.</b> Het plan: vergelijk elke singuliere waarde van de fout \(B-A\) apart. Schrijf \(\sigma_i(\cdot)\) voor de \(i\)-de singuliere waarde, en \((\cdot)_\ell^{\mathrm{swo}}\) voor de afgeknotte SVD van rang \(\ell\). Voor \(i\ge2\) is</p>
$$\begin{aligned}\sigma_i(B-A)&=\bigl\|(A-B)-(A-B)_{i-1}^{\mathrm{swo}}\bigr\|_2\\&=\bigl\|A-\underbrace{\bigl(B+(A-B)_{i-1}^{\mathrm{swo}}\bigr)}_{\text{rang}\le k+i-1}\bigr\|_2\\&\ge\sigma_{k+i}(A).\end{aligned}$$
<ul><li>Regel 1 is (12.7), toegepast op \(A-B\) met rang \(i-1\).</li>
<li>Regel 2 zet de haakjes anders. De rang tussen de haakjes is hoogstens \(k\) plus \(i-1\).</li>
<li>Regel 3 is deel 1, met rang \(k+i-1\) in plaats van \(k\).</li></ul>
<p>Voor \(i=1\) is het deel 1 zelf. Kwadrateer nu en tel op, met \(p=\min(m,n)\). Laat eerst de laatste \(k\) termen weg, want die zijn niet negatief:</p>
$$\begin{aligned}\|B-A\|_F^2&=\sum_{i=1}^p\sigma_i(B-A)^2\ge\sum_{i=1}^{p-k}\sigma_i(B-A)^2\\&\ge\sum_{i=1}^{p-k}\sigma_{k+i}(A)^2=\|A_k^{\mathrm{swo}}-A\|_F^2\end{aligned}$$`));
    add(root, tex`<div class="prose"><h2>QR of SVD?</h2>
<p>Uit de stelling volgt voor elke \(k\), in beide normen:</p>
$$\|A_k^{\mathrm{swo}}-A\|\le\|A_k^{\mathrm{qr}}-A\|$$
<p>Voor de \(3\times3\)-matrix uit het QR-voorbeeld, in de Frobeniusnorm:</p>
<div class="scroll-x"><table class="data"><thead><tr><th></th><th>QR</th><th>SVD</th></tr></thead><tbody>
<tr><td>fout met rang 1</td><td>\(\sqrt{1^2+2^2}\approx2.24\)</td><td>\(2.03\)</td></tr>
<tr><td>fout met rang 2</td><td>\(1\)</td><td>\(0.92\)</td></tr></tbody></table></div>
<p><b>QR is hier bijna even goed en kost veel minder rekenwerk.</b> De SVD is de beste, maar duurder.</p>
<h2>Hoe kies je de rang?</h2>
<p>Beslis welke fout \(\varepsilon\) je toelaat, en gebruik (12.7). In de 2-norm neem je de kleinste \(k\) met \(\sigma_{k+1}\le\varepsilon\).</p>
<p>Bijvoorbeeld met singuliere waarden 5, 3 en 1. Mag de fout hoogstens \(2\) zijn, dan volstaat rang 2, want \(\sigma_3=1\le2\). Rang 1 volstaat niet, want \(\sigma_2=3\gt2\).</p>
<h2>Voorbeeld 12.1, een beeld samendrukken</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een zwart-witbeeld van \(512\times512\) pixels, de 'Fishing boat'. Het is een matrix \(A\) met getallen van 0 (zwart) tot 255 (wit).</p>
<h4>1. Kan je het beeld samendrukken?</h4>
<p>Ja, want de \(|r_{ii}|\) van QR en de \(\sigma_i\) van de SVD dalen snel. De meeste lagen dragen dus weinig bij.</p>
<h4>2. Vergelijk de fouten</h4>
<p>Rond elke benadering af op gehele getallen tussen 0 en 255 (de tilde) en deel de fout door de norm van \(A\):</p>
$$\frac{\|\tilde A_k^{\mathrm{qr}}-A\|}{\|A\|},\qquad\frac{\|\tilde A_k^{\mathrm{swo}}-A\|}{\|A\|} \tag{12.8}$$
<p>In beide normen is de fout van de SVD kleiner. Bij het zeilbootje van \(96\times96\) uit het begin zie je hetzelfde (Frobeniusnorm, zonder afronden):</p><figure class="fig-plot">${fouten()}</figure>
<h4>3. Tel de getallen voor \(k=20\)</h4>
<p>Je bewaart 20 kolommen \(u_i\), 20 getallen \(\sigma_i\) en 20 kolommen \(v_i\):</p>
$$512\cdot20+20+20\cdot512=20500\quad\text{in plaats van}\quad512\cdot512=262144$$
<p><b>Besluit.</b> Je bewaart minder dan 8% van de getallen.</p></div>`);
    ui.quiz(root, { q: 'Een matrix heeft singuliere waarden 6, 2, 2 en 1. Wat is ‖A − A₂‖_F voor de beste benadering van rang 2?',
      opts: ['√5', '2', '3', '√45'], correct: 0,
      why: 'Volgens (12.7) is ‖A − A₂‖_F = √(σ₃² + σ₄²) = √(4 + 1) = √5. In de 2-norm is de fout σ₃ = 2.' });
  },
});
