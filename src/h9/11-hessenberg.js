/* =====================================================================
   Hoofdstuk 9 · stap 11: Hessenberg-reductie
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   11. Hessenberg-reductie
   ================================================================= */
lessons.push({
  id: 'h9-hessenberg', title: 'Naar een gelijkvormige Hessenberg-matrix', lead: 'Stap 1 van het QR-algoritme: in eindig veel Householder-stappen zo dicht mogelijk bij bovendriehoeks.',
  build(root) {
    add(root, tex`<div class="prose"><p>Het standaardalgoritme voor <em>alle</em> eigenwaarden is het <b>impliciet verschoven QR-algoritme</b> (gebaseerd op [Wat11, Wat08]). Het is rechtstreeks bruikbaar voor \(m=\mathcal{O}(10^3)\), en bij grote matrices voor het gereduceerde probleem (de eigenwaarden van \(H_k\) bij Arnoldi). Het plan:</p>
<ol><li><b>Direct:</b> transformeer \(A\) met Householder-reflecties naar een gelijkvormige Hessenberg-matrix (deze stap).</li><li><b>Iteratief:</b> vorm die stap voor stap om tot (blok-)bovendriehoeks (volgende stappen). Dat dit iteratief moet, volgt uit Stelling 9.0.1.</li></ol>
<h2>Tweezijdig vermenigvuldigen</h2><p>\(Q_{i,j}\) is de identiteit, behalve in rijen/kolommen \(i\) tot \(j\), waar een Householder-reflectie staat (notatie van §2.3.4). Bepaal \(Q_{2,m}\) zodat \(Q_{2,m}^*A\) nullen heeft in kolom 1 onder de subdiagonaal. Maar \(A\) en \(Q_{2,m}^*A\) zijn niet gelijkvormig; daarom vermenigvuldigen we ook rechts met \(Q_{2,m}\). Omdat \(Q_{2,m}\) kolom 1 niet aanraakt, blijven de nullen bewaard. Herhaal voor kolom 2, 3, …</p></div>`);
    const d = ui.demo(root, 'Voorbeeld 9.6', 'Householder-reductie, stap voor stap');
    const c = add(d, '<div class="controls"></div>');
    const alg = ui.algo('Algoritme 8 · gelijkvormige Hessenberg-matrix (regels 1–13)', ['H = A', 'for j = 1 to m − 2 do', '    x = H(j+1:m, j)', '    vⱼ = x + sign(x₁)‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    H(j+1,j) = −sign(x₁)‖x‖₂,  H(j+2:m, j) = 0', '    for k = j+1 to m do', '        H(j+1:m,k) = H(j+1:m,k) − 2 (vⱼ* H(j+1:m,k)) vⱼ', '    end for', '    for k = 1 to m do', '        H(k,j+1:m) = H(k,j+1:m) − 2 (H(k,j+1:m) vⱼ) vⱼ*', '    end for', 'end for']);
    const grid = add(d, '<div class="split"></div>'), left = add(grid, '<div></div>'); grid.appendChild(alg);
    let mode = 'ex', steps = LA.hessenbergSteps(A96), sym = false;
    const draw = i => {
      const s = steps[i], prev = steps[Math.max(0, i - 1)];
      const m = s.H.length;
      const cls = (r, cc, v) => {
        if (i > 0 && s.side === 'L' && cc === s.j && r > s.j + 1) return 'newzero';
        if (i > 0 && Math.abs(v - prev.H[r][cc]) > 1e-12) return 'chg';
        return '';
      };
      let lab = 'A'; for (let k = 1; k <= i; k++) { const t = steps[k]; lab = t.side === 'L' ? `Q*<sub>${t.j + 2},${m}</sub>${lab}` : `${lab}Q<sub>${t.j + 2},${m}</sub>`; }
      left.innerHTML = `${ui.matrix(s.H, { d: 6, cls, symbolic: sym })}<p class="small" style="margin-bottom:0"><span class="mono">${lab}</span>${i === steps.length - 1 ? ' = H' : ''}</p>
        <p class="caption">${i === 0 ? 'Startmatrix.' : s.side === 'L' ? `Links vermenigvuldigen: enkel rijen ${s.j + 2} tot ${m} veranderen (blauw), nullen in kolom ${s.j + 1} (groen).` : `Rechts vermenigvuldigen: enkel kolommen ${s.j + 2} tot ${m} veranderen, dus de nullen in kolom ${s.j + 1} blijven staan.`}</p>`;
      alg.highlight(i === 0 ? 1 : s.side === 'L' ? [3, 4, 5, 6, 7, 8, 9] : [10, 11, 12]);
    };
    const holder = add(d, '<div></div>');
    let st = ui.stepper(holder, steps.length, draw, { speed: 1300 });
    ui.select(c, 'Matrix', [{ v: 'ex', t: 'Voorbeeld 9.6 (4×4)' }, { v: 'r6', t: 'willekeurige 6×6 (symbolisch)' }], v => {
      mode = v; sym = v === 'r6';
      if (v === 'ex') steps = LA.hessenbergSteps(A96);
      else { const r = rng(11); steps = LA.hessenbergSteps(Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => r() * 2 - 1))); }
      st.remove(); st = ui.stepper(holder, steps.length, draw, { speed: 1100 });
    });
    ui.info(d, 'De getallen van Voorbeeld 9.6 komen exact overeen met de cursus (op de zesde decimaal na).');
    add(root, B('intuitie', ': waarom niet meteen bovendriehoeks?', tex`<p>Met \(Q_{1,m}^*\) zou je in kolom 1 <em>alles</em> onder de diagonaal nul kunnen maken. Maar de rechtse vermenigvuldiging met \(Q_{1,m}\) mengt dan kolom 1 met de rest, en de nullen gaan weer verloren. Door de subdiagonaal te sparen raakt de rechtse vermenigvuldiging kolom 1 niet aan. Hessenberg is het beste wat je met eindig veel tweezijdige transformaties haalt.</p>`));
    add(root, tex`<div class="prose"><p><b>Rekenkost</b> van Algoritme 8: \(\sim\frac{10}{3}m^3\) als enkel \(H\) nodig is, \(\sim\frac{16}{3}m^3\) als ook \(Q\) expliciet moet (regels 14–20).</p></div>`);
    add(root, B('opmerking', '9.3', tex`<p>\(H\) kan ook bekomen worden met \(m\) iteraties van Arnoldi: \(Q_m^*AQ_m=H_m\). Algoritme 8 is wel numeriek stabieler. De situatie is analoog aan die bij QR-factorisatie: alles nodig → Householder (of Givens); slechts een klein deel nodig \((k\ll m)\) → Gram-Schmidt, hier dus Arnoldi.</p>`));
    add(root, B('samenvatting', ': herhaling Householder-reflectie (§2.3.4)', tex`<p>Voor een vector \(x\in\mathbb{R}^n\) is</p>
$$v=x+\operatorname{sign}(x_1)\|x\|_2\,e_1,$$
<p>en</p>
$$P=I-2\frac{vv^T}{v^Tv}$$
<p>geeft</p>
$$Px=-\operatorname{sign}(x_1)\|x\|_2\,e_1 .$$
<p>\(P\) is symmetrisch en orthogonaal \((P=P^T=P^{-1})\): een spiegeling. Het teken \(\operatorname{sign}(x_1)\) vermijdt een gevaarlijke aftrekking bij \(v_1\). Je vormt \(P\) nooit expliciet: \(Py=y-2\frac{v^Ty}{v^Tv}v\) kost maar \(\mathcal{O}(n)\) per vector. Algoritme 8 normaliseert \(v\) eerst, zodat de formule \(y-2(v^*y)v\) wordt (regels 8 en 11).</p>`));
    add(root, B('voorbeeld', ': Hessenberg-reductie van een 3×3 matrix met de hand', tex`$$A=\begin{bmatrix}1&2&3\\3&1&2\\4&2&1\end{bmatrix}.$$
<p>Bij \(m=3\) is er maar één reflectie nodig: in kolom 1 moet enkel \(a_{31}=4\) weg.</p>
<h4>Stap 1: de reflectie</h4>
<p>Neem het stuk van kolom 1 vanaf de subdiagonaal: \(x=[3\ \ 4]^T\), met \(\|x\|_2=5\). Dan</p>
$$v=x+5e_1=\begin{bmatrix}8\\4\end{bmatrix},\qquad P=I-\frac{2}{80}\begin{bmatrix}64&32\\32&16\end{bmatrix}=\begin{bmatrix}-3/5&-4/5\\-4/5&3/5\end{bmatrix},$$
<p>en inderdaad is \(Px=[-5\ \ 0]^T\). De volledige transformatie is \(Q_{2,3}=\begin{bmatrix}1&0\\0&P\end{bmatrix}\).</p>
<h4>Stap 2: links vermenigvuldigen (combineert rij 2 en 3)</h4>
<p>Nieuwe rij 2 \(=-\tfrac35\,[3\ 1\ 2]-\tfrac45\,[4\ 2\ 1]\), nieuwe rij 3 \(=-\tfrac45\,[3\ 1\ 2]+\tfrac35\,[4\ 2\ 1]\):</p>
$$Q_{2,3}^TA=\begin{bmatrix}1&2&3\\-5&-11/5&-2\\0&2/5&-1\end{bmatrix}.$$
<p>De nul op positie \((3,1)\) is gemaakt.</p>
<h4>Stap 3: rechts vermenigvuldigen (combineert kolom 2 en 3)</h4>
$$H=Q_{2,3}^TAQ_{2,3}=\begin{bmatrix}1&-18/5&1/5\\-5&73/25&14/25\\0&14/25&-23/25\end{bmatrix}=\begin{bmatrix}1&-3.6&0.2\\-5&2.92&0.56\\0&0.56&-0.92\end{bmatrix}.$$
<p>De nul op \((3,1)\) blijft staan, want kolom 1 werd niet aangeraakt.</p>
<h4>Controle</h4>
<p>Het spoor blijft gelijk: \(1+2.92-0.92=3=1+1+1\). De eigenwaarden van \(A\) en \(H\) zijn beide \(6.3275,\ -2.5084,\ -0.8191\). Merk ook op dat het subdiagonaalelement \(-5\) gewoon \(-\operatorname{sign}(x_1)\|x\|_2\) is: de lengte van het stuk kolom dat je wegspiegelt. Zo kan je in Voorbeeld 9.6 het element \(-7.225218\) narekenen: het is \(-\|[5.141004\ \ {-3.188632}\ \ 3.950505]\|_2\).</p>`));
    add(root, B('opmerking', ': symmetrische matrices', tex`<p>Is \(A=A^*\), dan is ook \(H=Q^*AQ\) Hermitiaans. Een Hermitiaanse Hessenberg-matrix is <b>tridiagonaal</b> (net zoals bij Lanczos). Alle latere stappen van het QR-algoritme worden dan nog goedkoper.</p>`));
    ui.quiz(root, { q: 'Waarom moet je na \\(Q_{2,m}^*A\\) ook rechts vermenigvuldigen met \\(Q_{2,m}\\)?',
      opts: ['Om de nullen in kolom 1 te behouden.', 'Om een gelijkvormigheidstransformatie te krijgen, zodat de eigenwaarden niet veranderen.', 'Om de rekenkost te halveren.'], correct: 1,
      why: '\\(Q^*A\\) heeft andere eigenwaarden dan \\(A\\); \\(Q^*AQ=Q^{-1}AQ\\) heeft dezelfde. Dat de nullen bewaard blijven is een gelukkig gevolg van de keuze om bij rij 2 te beginnen.' });
  },
});
