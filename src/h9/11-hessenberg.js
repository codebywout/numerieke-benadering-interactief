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
    add(root, B('opmerking', '9.3', tex`<p>\(H\) kan ook bekomen worden met \(m\) iteraties van Arnoldi: \(Q_m^*AQ_m=H_m\). Algoritme 8 is wel numeriek stabieler. De situatie is analoog aan die bij QR-factorisatie: alles nodig → Householder (of Givens); slechts een klein deel nodig (\(k\ll m\)) → Gram-Schmidt, hier dus Arnoldi.</p>`));
    ui.quiz(root, { q: 'Waarom moet je na \\(Q_{2,m}^*A\\) ook rechts vermenigvuldigen met \\(Q_{2,m}\\)?',
      opts: ['Om de nullen in kolom 1 te behouden.', 'Om een gelijkvormigheidstransformatie te krijgen, zodat de eigenwaarden niet veranderen.', 'Om de rekenkost te halveren.'], correct: 1,
      why: '\\(Q^*A\\) heeft andere eigenwaarden dan \\(A\\); \\(Q^*AQ=Q^{-1}AQ\\) heeft dezelfde. Dat de nullen bewaard blijven is een gelukkig gevolg van de keuze om bij rij 2 te beginnen.' });
  },
});
