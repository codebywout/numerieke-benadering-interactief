/* =====================================================================
   Hoofdstuk 8 · stap 3: Graafpartitionering (§8.3)
   ===================================================================== */
const G84 = { n: 10, E: [[0, 1], [0, 8], [0, 9], [1, 2], [1, 7], [1, 9], [2, 3], [2, 5], [3, 4], [3, 6], [4, 5], [6, 7], [7, 8], [8, 9]],
  pos: [[0.05, 0.12], [0.36, 0.28], [0.64, 0.28], [0.8, 0.62], [1.0, 0.4], [0.92, 0.04], [0.64, 0.96], [0.36, 0.78], [0.08, 0.95], [0.0, 0.52]] };
function twoCommunities(m, pin, pout, seed) {
  const r = rng(seed), E = [], pos = [];
  for (let i = 0; i < 2 * m; i++) { const side = i < m ? 0 : 1, th = 2 * Math.PI * (i % m) / m; pos.push([0.21 + 0.58 * side + 0.2 * Math.cos(th), 0.5 + 0.47 * Math.sin(th)]); }
  for (let i = 0; i < 2 * m; i++) for (let j = i + 1; j < 2 * m; j++) if (r() < ((i < m) === (j < m) ? pin : pout)) E.push([i, j]);
  return { n: 2 * m, E, pos };
}
const cutSize = (E, x) => E.filter(([i, j]) => x[i] !== x[j]).length;
/* beste gebalanceerde snede door alle ½·C(N, N/2) partities te overlopen (knoop 0 zit steeds in K1) */
function bruteCut(n, E) {
  let best = Infinity, bx = null; const x = new Array(n).fill(-1); x[0] = 1;
  const rec = (start, left) => {
    if (left === 0) { const c = cutSize(E, x); if (c < best) { best = c; bx = x.slice(); } return; }
    for (let i = start; i <= n - left; i++) { x[i] = 1; rec(i + 1, left - 1); x[i] = -1; }
  };
  rec(1, n / 2 - 1);
  return { best, bx };
}

lessons.push({
  id: 'h8-partitioneren', title: 'Graafpartitionering',
  lead: 'Knip een netwerk in twee even grote delen en breek zo weinig mogelijk bogen. Exact is dat onbetaalbaar; laat je de ±1-eis los, dan wordt het een eigenwaardeprobleem, en de tekens van de Fiedler-vector geven de snede.',
  build(root) {
    add(root, tex`<div class="prose"><h2>De graaf-Laplaciaan</h2>
<p>We vertrekken van een enkelvoudige graaf \(G\) met \(N\) knopen (\(N\) even) en verbindingsmatrix \(A\). De knopen en bogen zijn</p>
$$K=\{1,\dots,N\},$$
$$B=\{(i,j)\in K\times K:i\lt j,\ i\text{ verbonden met }j\}.$$
<p>(\(i\lt j\) vermijdt dubbels, want de graaf is ongericht.) Met \(g(i)\) de graad van knoop \(i\) is de <b>graaf-Laplaciaan</b></p>
$$L_{ij}=\begin{cases}-1&\text{als }(i,j)\in B\text{ of }(j,i)\in B,\\g(i)&\text{als }i=j,\\0&\text{anders,}\end{cases}$$
<p>dus \(L=D-A\) met \(D=\operatorname{diag}(g(1),\dots,g(N))\).</p></div>`);
    add(root, B('stelling', ' 8.3.3', tex`<p>Zij \(L\) de graaf-Laplaciaan van een enkelvoudige graaf \(G\). Dan</p>
<ol><li>is \(L\) symmetrisch positief semidefiniet;</li>
<li>heeft \(L\) steeds eigenwaarde 0, met eigenvector \(\mathbf 1=[1\ \cdots\ 1]^T\);</li>
<li>is het aantal verbonden componenten van \(G\) gelijk aan de multipliciteit van de eigenwaarde 0.</li></ol>`));
    add(root, P(tex`<p>De sleutel is de identiteit</p>
$$x^TLx=\sum_{(i,j)\in B}(x_i-x_j)^2.$$
<p>Elke boog \((i,j)\) draagt \(x_i^2+x_j^2\) bij via de diagonaal en \(-2x_ix_j\) via de twee elementen \(-1\): samen \((x_i-x_j)^2\).</p>
<ol><li>Symmetrie is duidelijk, en een som van kwadraten is \(\ge0\).</li>
<li>Elke rijsom is \(g(i)-g(i)=0\), dus \(L\mathbf 1=0\).</li>
<li>\(Lx=0\) \(\Leftrightarrow\) \(x^TLx=0\) (want \(L\) is positief semidefiniet) \(\Leftrightarrow\) \(x_i=x_j\) voor elke boog \(\Leftrightarrow\) \(x\) is constant op elke component. Die vectoren vormen een ruimte met dimensie gelijk aan het aantal componenten.</li></ol>`));
    add(root, tex`<div class="prose"><p>Voor een geconnecteerde graaf is dus</p>
$$0=\lambda_N\lt\lambda_{N-1}\le\lambda_{N-2}\le\dots\le\lambda_1.$$
<p>Punt 3 suggereert dat een kleine \(\lambda_{N-1}\) betekent dat de graaf "bijna" uit twee componenten bestaat, en dus gemakkelijk in twee te delen is. Dat formaliseren we nu.</p></div>`);
    add(root, B('voorbeeld', ': pad van twee', tex`<p><b>Gegeven.</b> Twee knopen met één boog.</p>
<p>\(L=D-A\) heeft rijen \((1,-1)\) en \((-1,1)\). Karakteristieke veelterm \((1-\lambda)^2-1=\lambda(\lambda-2)\): eigenwaarden 0 en 2, met eigenvectoren \(\mathbf 1\) en \((1,-1)^T\).</p>
<p><b>Besluit.</b> Eén component, dus 0 is enkelvoudig: de drie punten van de stelling op de kleinste geconnecteerde graaf.</p>`));

    add(root, tex`<div class="prose"><h2>Bogen tellen met \(x^TLx\)</h2>
<p>Een partitie \(K=K_1\cup K_2\) (disjunct) stel je voor met</p>
$$x_i=\begin{cases}1,&i\in K_1,\\-1,&i\in K_2.\end{cases}$$
<p>Even grote delen, \(\#(K_1)=\#(K_2)\), betekent \(\mathbf 1^Tx=0\). Met \(B_x\subseteq B\) de bogen tussen \(K_1\) en \(K_2\):</p>
$$\begin{aligned}\tfrac14x^TLx&=\tfrac14\sum_{(i,j)\in B}(x_i-x_j)^2\\&=\tfrac14\sum_{(i,j)\in B_x}2^2=\#(B_x),\end{aligned}$$
<p>want \(x_i-x_j=0\) binnen een deel en \(\pm2\) over de snede. Het gezochte probleem is dus</p>
$$\min_{x\in\{-1,1\}^N}\tfrac14x^TLx,\qquad\mathbf 1^Tx=0. \tag{8.7}$$
<p>De binaire eis maakt dit discreet. Er zijn \(\tfrac12\binom N{N/2}\) gebalanceerde partities:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(N\)</th><th>16</th><th>32</th><th>64</th><th>128</th><th>256</th><th>512</th></tr></thead><tbody>
<tr><td>\(\tfrac12\binom N{N/2}\)</td><td>\(6.4\cdot10^3\)</td><td>\(3.0\cdot10^8\)</td><td>\(9.2\cdot10^{17}\)</td><td>\(1.2\cdot10^{37}\)</td><td>\(2.9\cdot10^{75}\)</td><td>\(2.4\cdot10^{152}\)</td></tr></tbody></table></div>
<p>Alles proberen gaat dus niet voor grote \(N\).</p></div>`);
    add(root, B('voorbeeld', ': de snede tellen', tex`<p><b>Gegeven.</b> Pad \(1-2-3-4\), \(K_1=\{1,2\}\), \(K_2=\{3,4\}\), dus \(x=(1,1,-1,-1)^T\).</p>
<p>\(L\) is tridiagonaal met diagonaal \((1,2,2,1)\) en \(-1\) ernaast. Met de identiteit: \(x^TLx=(1-1)^2+(1-(-1))^2\) \(+((-1)-(-1))^2=4\), dus \(\tfrac14x^TLx=1\).</p>
<p><b>Besluit.</b> Precies één doorgeknipte boog, \(2-3\).</p>`));

    add(root, tex`<div class="prose"><h2>Relaxatie: een eigenwaardeprobleem</h2>
<p>Laat toe dat de \(x_i\) reëel zijn, en vervang \(x\in\{-1,1\}^N\) door \(\|x\|_2^2=N\) (wat elke \(\pm1\)-vector ook haalt):</p>
$$\min_{x\in\mathbb R^N}\tfrac14x^TLx,\qquad\|x\|_2^2=N,\quad\mathbf 1^Tx=0. \tag{8.8}$$</div>`);
    add(root, B('stelling', ' 8.3.4', tex`<p>Veronderstel \(\lambda_{N-1}\lt\lambda_{N-2}\). Dan is het minimum van (8.8) gelijk aan \(\tfrac14N\lambda_{N-1}\), bereikt in \(x=\sqrt N\,v_{N-1}\), met \(v_{N-1}\) de (genormeerde) eigenvector van \(L\) bij \(\lambda_{N-1}\).</p>`));
    add(root, P(tex`<p>\(L\) is symmetrisch: \(L=V\operatorname{diag}(\lambda_1,\dots,\lambda_N)V^T\) met \(V=[v_1\ \cdots\ v_N]\) orthogonaal en \(v_N=\mathbf 1/\sqrt N\). Dus \(\mathbf 1^Tx=0\) \(\Leftrightarrow\) \(v_N^Tx=0\).</p>
<p>Substitueer \(x=Vy\). Orthogonale \(V\) bewaart de 2-norm, en \(v_N^Tx=y_N\). Het probleem wordt</p>
$$\min_y\tfrac14\sum_{i=1}^N\lambda_iy_i^2,\qquad\|y\|_2^2=N,\quad y_N=0.$$
<p>Je verdeelt een totaal "gewicht" \(N\) over \(y_1^2,\dots,y_{N-1}^2\), en elke eenheid kost \(\tfrac14\lambda_i\). Het goedkoopst is alles op de kleinste toegelaten eigenwaarde \(\lambda_{N-1}\): \(y=(0,\dots,0,\sqrt N,0)\), minimum \(\tfrac14N\lambda_{N-1}\), en \(x=Vy=\sqrt N\,v_{N-1}\). Omdat \(\lambda_{N-1}\lt\lambda_{N-2}\) is die keuze uniek (op het teken na).</p>`));
    add(root, tex`<div class="prose"><p>De relaxatie verliest het binaire karakter: de elementen van \(v_{N-1}\) zijn niet allemaal even groot. Daarom het algoritme:</p>
<ol><li>bereken de eigenvector \(v_{N-1}\) bij de <b>tweede-kleinste</b> eigenwaarde van \(L\);</li>
<li>partitioneer volgens het <b>teken</b> van de elementen van \(v_{N-1}\).</li></ol>
<p>Voor grote, ijle, symmetrische \(L\) is het algoritme van Lanczos (§9.1.3.5) aangewezen.</p></div>`);
    add(root, B('opmerking', ' 8.2', tex`<p>De relaxatie heeft minder beperkingen, dus het minimum van (8.8) is \(\le\) dat van (8.7). Het minimaal aantal te doorbreken bogen bij een gebalanceerde partitie is dus minstens \(\tfrac N4\lambda_{N-1}\), en omdat het een geheel getal is, minstens \(\lceil\tfrac N4\lambda_{N-1}\rceil\).</p>
<p>\(\lambda_{N-1}\) heet de <b>algebraïsche connectiviteit</b> van \(G\), en \(v_{N-1}\) de <b>Fiedler-vector</b>.</p>`));
    add(root, B('voorbeeld', ': pad van vier', tex`<p><b>Gegeven.</b> Pad \(1-2-3-4\).</p>
<p>De eigenwaarden van \(L\) zijn \(0,\ 2-\sqrt2,\ 2,\ 2+\sqrt2\). De Fiedler-vector is \(v_3\approx(0.653,\ 0.271,\) \(-0.271,\ -0.653)\): van de vorm \((a,b,-b,-a)\).</p>
<p>Tekens: \(K_1=\{1,2\}\), \(K_2=\{3,4\}\): de middelste boog, \(\#(B_x)=1\). Ondergrens \(\tfrac44\lambda_3=2-\sqrt2\approx0.586\), naar boven afgerond 1.</p>
<p><b>Besluit.</b> De spectrale snede is optimaal: ze haalt de ondergrens.</p>`));
    add(root, B('voorbeeld', ': twee driehoeken met een brug', tex`<p><b>Gegeven.</b> Driehoeken \(\{1,2,3\}\) en \(\{4,5,6\}\), brug \(3-4\).</p>
<p>\(\lambda_6=0\), \(\lambda_5\approx0.438\). De Fiedler-vector \(\approx(0.465,\ 0.465,\ 0.261,\) \(-0.261,\ -0.465,\ -0.465)\) wisselt van teken over de brug.</p>
<p>Snede \(\{(3,4)\}\): \(\#(B_x)=1\). Ondergrens \(\tfrac64\cdot0.438\approx0.66\), afgerond 1.</p>
<p><b>Besluit.</b> De brugknopen 3 en 4 hebben de kleinste componenten: ze zitten "tussen" de twee groepen in.</p>`));
    add(root, B('voorbeeld', ' 8.4: tien knopen', tex`<p><b>Gegeven.</b> De graaf in de demo hieronder (kies "Voorbeeld 8.4"), met bogen \(1-2\), \(1-9\), \(1-10\), \(2-3\), \(2-8\), \(2-10\), \(3-4\), \(3-6\), \(4-5\), \(4-7\), \(5-6\), \(7-8\), \(8-9\), \(9-10\).</p>
<h4>1. Eigenwaarden</h4>
<p>\(\lambda_{10}=0\), \(\lambda_9=0.45112801\), \(\lambda_8=1.22935459\).</p>
<h4>2. Fiedler-vector</h4>
$$\begin{aligned}v_9\approx(&0.358,\ 0.198,\ -0.207,\ -0.289,\ -0.468,\\&-0.436,\ -0.062,\ 0.193,\ 0.357,\ 0.358).\end{aligned}$$
<h4>3. Partitie</h4>
<p>Positief: \(K_1=\{1,2,8,9,10\}\); negatief: \(K_2=\{3,4,5,6,7\}\). Doorgeknipt: \(2-3\) en \(7-8\), dus 2 bogen.</p>
<h4>4. Ondergrens</h4>
<p>\(\tfrac{10}4\cdot0.45112801=1.12782004\), naar boven afgerond 2.</p>
<p><b>Besluit.</b> De spectrale snede haalt de ondergrens en is dus optimaal. Knoop 7 (\(-0.062\)) ligt bijna op de grens: zijn twee buren, 4 en 8, liggen elk in een ander deel.</p>`));
    add(root, B('voorbeeld', ': volledige graaf versus pad', tex`<p>Voor de volledige graaf \(K_n\) is \(L=nI-\mathbf 1\mathbf 1^T\), met \(\lambda_{n-1}=n\): je moet \((n/2)^2\) bogen breken, en de ondergrens \(\tfrac n4\cdot n=(n/2)^2\) is exact. Voor het pad \(P_n\) is \(\lambda_{n-1}=2-2\cos(\pi/n)\approx\pi^2/n^2\): klein, en één boog volstaat.</p>
<p><b>Besluit.</b> Kleine algebraïsche connectiviteit: gemakkelijk in twee te knippen.</p>`));

    const d = ui.demo(root, 'Fiedler', 'Spectraal knippen versus alles proberen',
      tex`Een willekeurige graaf met twee gemeenschappen van 8 knopen (links en rechts getekend): bogen binnen een gemeenschap met kans \(p_{\text{in}}\), ertussen met kans \(p_{\text{uit}}\). De kleur is het teken van de Fiedler-vector. Voor \(N=16\) kan de computer nog alle \(6435\) gebalanceerde partities proberen.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let mode = 'rand', pin = 0.55, pout = 0.08, seed = 24;
    const draw = () => {
      const G = mode === 'vb84' ? G84 : twoCommunities(8, pin, pout, seed), n = G.n;
      const L = laplacian(adjFromEdges(n, G.E)), { w, V } = jacobiEig(L);
      const comps = w.filter(v => Math.abs(v) < 1e-9).length;
      let f = V.map(r => r[1]); if (f[0] < 0) f = f.map(v => -v);
      const xs = f.map(v => (v >= 0 ? 1 : -1)), nPos = xs.filter(v => v > 0).length;
      const med = f.slice().sort((a, b) => a - b)[n / 2], xm = f.map(v => (v >= med ? 1 : -1));
      const bf = bruteCut(n, G.E), lb = Math.ceil(n / 4 * w[1] - 1e-9);
      const cutE = (i, j) => xs[i] !== xs[j];
      out.innerHTML = `<div class="split"><div>${drawGraph({ pos: G.pos, edges: G.E, w: 320, h: 230, fill: i => (xs[i] > 0 ? 'var(--accent)' : 'var(--warm)'), r: () => 11, edgeStyle: (i, j) => (cutE(i, j) ? 'stroke:var(--hot);stroke-width:2.2;stroke-dasharray:4 3' : 'stroke:var(--muted);stroke-width:1.3'), aria: 'graaf met spectrale partitie' })}<p class="caption">rood gestreept: doorgeknipte bogen</p></div>`
        + `<div>${ui.plot({ x: [1, n], y: [-0.7, 0.7], xlabel: 'knoop', ylabel: 'Fiedler-vector', height: 190,
          series: [{ pts: f.map((v, i) => [i + 1, v]), color: 'var(--accent)', marker: true, r: 3.2, noLine: true, label: 'Fiedler-vector' }, { pts: [[1, 0], [n, 0]], color: 'var(--muted)', dash: '2 4' }] })}</div></div>`
        + `<div class="readout"><span class="chip ${comps > 1 ? 'warn' : ''}"><b>tweede-kleinste λ</b>${comps > 1 ? `0 (${comps} componenten)` : nl(w[1], 4)}</span><span class="chip"><b>ondergrens ⌈N λ/4⌉</b>${lb}</span>`
        + `<span class="chip ${cutSize(G.E, xs) === bf.best && nPos === n / 2 ? 'good' : 'warn'}"><b>teken</b>${cutSize(G.E, xs)} bogen (${nPos}+${n - nPos})</span><span class="chip"><b>mediaan</b>${cutSize(G.E, xm)} bogen (${n / 2}+${n / 2})</span><span class="chip good"><b>optimum (alles proberen)</b>${bf.best}</span></div>`;
    };
    const ctl = [];
    ui.select(c, 'graaf', [{ v: 'rand', t: 'twee gemeenschappen (N = 16)' }, { v: 'vb84', t: 'Voorbeeld 8.4 (N = 10)' }], v => { mode = v; ctl.forEach(e => { e.style.opacity = v === 'vb84' ? 0.4 : 1; }); draw(); }, 'rand');
    ctl.push(ui.slider(c, { label: 'p_in', min: 0.1, max: 1, step: 0.05, value: 0.55, fmt: v => nl(v, 2) }, v => { pin = v; draw(); }));
    ctl.push(ui.slider(c, { label: 'p_uit', min: 0, max: 0.5, step: 0.02, value: 0.08, fmt: v => nl(v, 2) }, v => { pout = v; draw(); }));
    ctl.push(ui.slider(c, { label: 'toeval', min: 1, max: 30, step: 1, value: 24 }, v => { seed = v; draw(); }));
    draw();
    ui.info(d, 'Zolang p_uit klein is, vindt de Fiedler-vector de twee gemeenschappen en is de snede (bijna altijd) optimaal. Verhoog p_uit tot rond p_in: de structuur verdwijnt, de tekens geven soms een ongelijke verdeling, en de mediaan-snede (de N/2 grootste componenten in K₁) is dan een eerlijker vergelijking. Met p_uit = 0 valt de graaf in twee componenten en is λ_{N−1} = 0 (Stelling 8.3.3, punt 3).');
    ui.quiz(root, { q: 'Een geconnecteerde graaf met N = 12 heeft λ_{N−1} = 0.9. Wat weet je over elke gebalanceerde snede?',
      opts: ['Ze breekt minstens 3 bogen', 'Ze breekt hoogstens 3 bogen', 'Ze breekt precies 3 bogen'], correct: 0,
      why: 'N λ_{N−1}/4 = 12 · 0.9/4 = 2.7 is een ondergrens voor (8.7), afgerond naar boven 3. Het is geen bovengrens: de spectrale snede kan meer bogen breken.' });
  },
  kern: [
    tex`\(L=D-A\), \(x^TLx=\sum_{(i,j)\in B}(x_i-x_j)^2\ge0\); \(L\mathbf 1=0\); multipliciteit van 0 = aantal componenten.`,
    tex`Voor \(x\in\{\pm1\}^N\) is \(\tfrac14x^TLx\) het aantal doorgeknipte bogen; (8.7) is combinatorisch (\(\tfrac12\binom N{N/2}\) partities).`,
    tex`Relaxatie (8.8): minimum \(\tfrac N4\lambda_{N-1}\) in \(\sqrt N\,v_{N-1}\) (Stelling 8.3.4).`,
    tex`Algoritme: Fiedler-vector \(v_{N-1}\) (Lanczos), knippen volgens het teken; \(\lceil\tfrac N4\lambda_{N-1}\rceil\) is een ondergrens.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de eigenwaarden van \(L\) voor de cyclus van vier knopen \(1-2-3-4-1\), en de ondergrens voor een gebalanceerde snede. Welke snede haalt ze?</p>`,
      a: tex`<p>\(L=2I-A\); de eigenwaarden van \(A\) zijn \(2,0,0,-2\), dus die van \(L\) zijn \(0,2,2,4\). Ondergrens \(\tfrac44\cdot2=2\). Knippen in \(\{1,2\},\{3,4\}\) breekt \(2-3\) en \(4-1\): 2 bogen, optimaal. (Hier is \(\lambda_{N-1}=\lambda_{N-2}\): de Fiedler-vector is niet uniek.)</p>` },
    { t: 'reken', q: tex`<p>Controleer met \(x^TLx=\sum_{B}(x_i-x_j)^2\) dat in Voorbeeld 8.4 de partitie volgens het teken 2 bogen breekt.</p>`,
      a: tex`<p>\(K_1=\{1,2,8,9,10\}\). Bogen met één eindpunt in \(K_1\): \(2-3\) en \(7-8\). Dus \(x^TLx=2\cdot4=8\) en \(\tfrac14x^TLx=2\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is \(v_{N-1}\) en niet \(v_N\) de interessante eigenvector?</p>`,
      a: tex`<p>\(v_N=\mathbf 1/\sqrt N\) hoort bij eigenwaarde 0 en zet alle knopen aan dezelfde kant: geen snede. De balanseis \(\mathbf 1^Tx=0\) sluit hem uit, en dan is \(v_{N-1}\) de beste overblijvende richting.</p>` },
    { t: 'examen', q: tex`<p>Formuleer het gebalanceerde partitioneringsprobleem als optimalisatieprobleem, leid de spectrale relaxatie af en bewijs Stelling 8.3.4.</p>`,
      a: tex`<p>\(x_i=\pm1\), \(\mathbf 1^Tx=0\), en \(\tfrac14x^TLx=\#(B_x)\): (8.7). Relaxatie: \(x\in\mathbb R^N\), \(\|x\|^2=N\): (8.8). Bewijs: \(L=V\Lambda V^T\), \(v_N=\mathbf 1/\sqrt N\), \(x=Vy\) geeft \(\min\tfrac14\sum\lambda_iy_i^2\) met \(\|y\|^2=N\), \(y_N=0\); alle gewicht op \(y_{N-1}\): minimum \(\tfrac N4\lambda_{N-1}\), \(x=\sqrt Nv_{N-1}\). Knip volgens het teken. Het relaxatieminimum is een ondergrens voor het aantal te breken bogen.</p>` },
  ],
});
