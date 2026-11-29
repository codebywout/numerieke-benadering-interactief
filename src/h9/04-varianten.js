/* =====================================================================
   Hoofdstuk 9 · stap 4: Varianten
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   4. Varianten
   ================================================================= */
lessons.push({
  id: 'h9-varianten', title: 'Inverse iteratie en Rayleigh-quotiënt-iteratie', lead: 'Door A te vervangen door een functie van A kies je welke eigenwaarde je vindt, en hoe snel.',
  build(root) {
    add(root, tex`<div class="prose"><ul>
<li><b>Inverse iteratie.</b> Vervang \(A\) door \(A^{-1}\). De eigenwaarden worden \(1/\lambda_i\), dus je vindt de eigenvector bij de eigenwaarde met <em>kleinste</em> modulus. Je inverteert niet, maar lost het stelsel \(Ap^{(k)}=x^{(k-1)}\) op.</li>
<li><b>Inverse iteratie met verschuiving.</b> Vervang \(A\) door \((\sigma I-A)^{-1}\), \(\sigma\in\mathbb{C}\). De eigenwaarde dichtst bij \(\sigma\) wordt dominant.</li>
<li><b>Rayleigh-quotiënt-iteratie.</b> Pas \(\sigma\) in elke stap aan: \(\sigma=r(x^{(k-1)})\). Als de methode convergeert, is de asymptotische convergentiesnelheid onder milde voorwaarden <b>kubisch</b>.</li></ul></div>`);
    const d = ui.demo(root, 'Vergelijking', 'Vier varianten op Voorbeeld 9.1');
    ui.info(d, 'Factor van inverse iteratie met verschuiving: |σ − dichtste λ| / |σ − tweede dichtste λ|. Schuif σ dicht bij een eigenwaarde en de factor zakt naar nul. Rayleigh-quotiënt-iteratie past σ zelf aan en heeft maar enkele stappen nodig.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let sig = 0.5;
    const run = (kind) => {
      let x = [1, 1, 1].map(v => v / Math.sqrt(3)); const errs = [], ests = [];
      let s = sig;
      for (let k = 1; k <= 25; k++) {
        let p;
        if (kind === 'pow') p = LA.matvec(A91, x);
        else if (kind === 'inv') p = LA.solve(A91, x);
        else {
          if (kind === 'rqi' && k > 1) s = rayleigh(A91, x);
          const M = A91.map((r, i) => r.map((v, j) => (i === j ? s : 0) - v));
          p = LA.solve(M, x);
        }
        const n = LA.norm(p); if (!Number.isFinite(n) || n === 0) break;
        x = p.map(v => v / n); ests.push(rayleigh(A91, x));
      }
      const fin = ests[ests.length - 1], target = L91.reduce((a, b) => Math.abs(b - fin) < Math.abs(a - fin) ? b : a);
      ests.forEach((e, i) => errs.push([i + 1, Math.max(Math.abs(e - target), 1e-17)]));
      return { errs, target };
    };
    const draw = () => {
      const R = { pow: run('pow'), inv: run('inv'), sh: run('sh'), rqi: run('rqi') };
      const srt = L91.map(l => Math.abs(sig - l)).sort((a, b) => a - b);
      out.innerHTML = ui.plot({ x: [1, 25], y: [1e-17, 10], ylog: true, xlabel: 'iteratie k', ylabel: 'fout op eigenwaarde', height: 260,
        series: [{ pts: R.pow.errs, color: 'var(--muted)', marker: true, r: 2.5, label: `machten → ${fmt(R.pow.target, 3, 'fix')}` },
          { pts: R.inv.errs, color: 'var(--ok)', marker: true, r: 2.5, label: `inverse → ${fmt(R.inv.target, 3, 'fix')}` },
          { pts: R.sh.errs, color: 'var(--accent)', marker: true, r: 2.5, label: `verschoven (σ = ${sig.toFixed(2)}) → ${fmt(R.sh.target, 3, 'fix')}` },
          { pts: R.rqi.errs, color: 'var(--warm)', marker: true, r: 3, width: 2.5, label: `Rayleigh-quotiënt → ${fmt(R.rqi.target, 3, 'fix')}` }] })
        + `<div class="readout"><span class="chip"><b>factor machten</b>${(Math.abs(L91[1]) / L91[0]).toFixed(3)}</span><span class="chip"><b>factor inverse</b>${(Math.abs(L91[2]) / Math.abs(L91[1])).toFixed(3)}</span><span class="chip warn"><b>factor verschoven</b>${(srt[0] / srt[1]).toFixed(3)}</span></div>`;
    };
    ui.slider(c, { label: 'σ', min: -2, max: 6, step: 0.05, value: 0.5, fmt: v => v.toFixed(2) }, v => { sig = v; draw(); }).init();
    ui.quiz(root, { q: 'Waarom is Rayleigh-quotiënt-iteratie zo veel sneller dan inverse iteratie met vaste verschuiving?',
      opts: ['Omdat ze geen stelsel moet oplossen.', 'Omdat de verschuiving in elke stap een betere schatting van de eigenwaarde wordt, waardoor de convergentiefactor zelf naar nul gaat.', 'Omdat ze met \\(A^{-1}\\) werkt in plaats van met \\(A\\).'], correct: 1,
      why: 'Bij vaste \\(\\sigma\\) is de factor \\(|\\sigma-\\lambda|/|\\sigma-\\lambda\\prime|\\) constant: lineaire convergentie. Bij RQI nadert \\(\\sigma\\) de eigenwaarde, de factor krimpt elke stap, en dat geeft (asymptotisch) kubische convergentie.' });
  },
});
