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
    add(root, tex`<div class="prose"><h2>Waarom werkt dit? Spectral mapping</h2>
<p>Het is telkens gewoon de methode van de machten, maar op een andere matrix met <em>dezelfde eigenvectoren</em> (zie de stap <a href="#h9-veeltermen">Veeltermen van matrices</a>). Daardoor geldt alles wat je over de methode van de machten weet, met de nieuwe eigenwaarden:</p></div>
<div class="scroll-x"><table class="data"><thead><tr><th>variant</th><th>iteratiematrix</th><th>vindt</th><th>convergentiefactor</th></tr></thead><tbody>
<tr><td>methode van de machten</td><td>\(A\)</td><td>grootste \(|\lambda|\)</td><td>\(|\lambda_2|/|\lambda_1|\)</td></tr>
<tr><td>inverse iteratie</td><td>\(A^{-1}\)</td><td>kleinste \(|\lambda|\)</td><td>\(|\lambda_m|/|\lambda_{m-1}|\)</td></tr>
<tr><td>inverse iteratie met verschuiving</td><td>\((\sigma I-A)^{-1}\)</td><td>\(\lambda\) dichtst bij \(\sigma\)</td><td>\(\dfrac{|\sigma-\lambda_{\text{dichtst}}|}{|\sigma-\lambda_{\text{tweede dichtst}}|}\)</td></tr>
<tr><td>Rayleigh-quotiënt-iteratie</td><td>\((\sigma_kI-A)^{-1}\), \(\sigma_k=r(x^{(k-1)})\)</td><td>hangt af van de start</td><td>kubisch (asymptotisch)</td></tr></tbody></table></div>
<p class="prose">Waarom is de factor bij inverse iteratie met verschuiving zo? De eigenwaarden van \((\sigma I-A)^{-1}\) zijn \(1/(\sigma-\lambda_i)\). De grootste in modulus hoort bij de kleinste \(|\sigma-\lambda_i|\), de tweede grootste bij de tweede kleinste. Hun verhouding is \(\frac{1/|\sigma-\lambda_{\text{tweede}}|}{1/|\sigma-\lambda_{\text{dichtst}}|}\), en dat is de factor in de tabel.</p>`);
    add(root, B('opmerking', ': nooit een inverse berekenen', tex`<p>Je berekent \((\sigma I-A)^{-1}\) nooit expliciet. In elke stap los je het stelsel \((\sigma I-A)\,p^{(k)}=x^{(k-1)}\) op. Bij een vaste \(\sigma\) maak je één keer een LU-factorisatie (\(\sim\frac23m^3\)) en kost elke stap daarna maar twee driehoeksstelsels (\(\sim2m^2\)). Bij Rayleigh-quotiënt-iteratie verandert \(\sigma\) elke stap, dus moet je elke stap opnieuw factoriseren. Dat is duurder per stap, maar er zijn veel minder stappen nodig.</p>`));
    add(root, B('voorbeeld', ': inverse iteratie met verschuiving met de hand', tex`<p>Weer \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) (eigenwaarden 3 en 1), \(x^{(0)}=[1\ \ 0]^T\). We zoeken de <em>kleinste</em> eigenwaarde, en kiezen \(\sigma=0.9\) als ruwe schatting.</p>
<p><b>Verwachting.</b> Afstanden tot \(\sigma\): \(|0.9-1|=0.1\) en \(|0.9-3|=2.1\). Factor voor de vector \(0.1/2.1\approx0.048\); omdat \(A\) symmetrisch is, wordt de fout op het Rayleigh-quotiënt per stap ongeveer \(0.048^2\approx0.0023\) keer kleiner.</p>
<h4>Stap 1: los \((\sigma I-A)p^{(1)}=x^{(0)}\) op</h4>
$$\begin{bmatrix}-1.1&-1\\-1&-1.1\end{bmatrix}p^{(1)}=\begin{bmatrix}1\\0\end{bmatrix}.$$
<p>De determinant is \(1.21-1=0.21\), dus met de formule voor de inverse van een \(2\times2\) matrix:</p>
$$p^{(1)}=\frac{1}{0.21}\begin{bmatrix}-1.1&1\\1&-1.1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}-5.2381\\4.7619\end{bmatrix},$$
$$x^{(1)}=\frac{p^{(1)}}{\|p^{(1)}\|_2}=\begin{bmatrix}-0.7399\\0.6727\end{bmatrix}.$$
<p>Na één stap wijst \(x^{(1)}\) al bijna in de richting \([-1\ \ 1]^T\), de eigenvector bij \(\lambda=1\). Rayleigh-quotiënt: \(r(x^{(1)})=1.004525\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>x⁽ᵏ⁾</th><th>r(x⁽ᵏ⁾)</th><th>fout |r − 1|</th></tr></thead><tbody>
<tr><td>1</td><td>[−0.739940, 0.672673]</td><td>1.0045248869</td><td>4.5·10⁻³</td></tr>
<tr><td>2</td><td>[0.708708, −0.705502]</td><td>1.0000102837</td><td>1.0·10⁻⁵</td></tr>
<tr><td>3</td><td>[−0.707183, 0.707030]</td><td>1.0000000233</td><td>2.3·10⁻⁸</td></tr>
<tr><td>4</td><td>[0.707110, −0.707103]</td><td>1.0000000001</td><td>5.3·10⁻¹¹</td></tr></tbody></table></div>
<p>De fout wordt per stap ongeveer \(440\) keer kleiner (\(1/0.0023\)). Het teken van \(x^{(k)}\) wisselt elke stap, want \(\frac{1}{\sigma-\lambda}=\frac{1}{0.9-1}=-10\) is negatief: de richting convergeert, de vector klapt om.</p>
<h4>Ter vergelijking: Rayleigh-quotiënt-iteratie</h4>
<p>Start met \(x^{(0)}\propto[1\ \ 0.2]^T\), dus \(\sigma_1=r(x^{(0)})=2.3846\). Nu wordt \(\sigma\) elke stap vervangen door het nieuwe Rayleigh-quotiënt:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>σₖ</th><th>fout |r − 3| na stap k</th></tr></thead><tbody>
<tr><td>1</td><td>2.384615</td><td>1.6·10⁻¹</td></tr><tr><td>2</td><td>2.838588</td><td>1.4·10⁻³</td></tr>
<tr><td>3</td><td>2.998648</td><td>6.2·10⁻¹⁰</td></tr><tr><td>4</td><td>3.000000</td><td>machineprecisie</td></tr></tbody></table></div>
<p>Het aantal juiste cijfers verdrievoudigt ongeveer per stap (\(10^{-3}\to10^{-10}\)): kubische convergentie. Merk ook op dat de methode hier \(\lambda=3\) vindt, de eigenwaarde waar de start het dichtst bij lag.</p>`));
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
