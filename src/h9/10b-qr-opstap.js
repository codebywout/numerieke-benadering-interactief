/* =====================================================================
   Hoofdstuk 9 · stap 10b: Opstap naar §9.2, het eenvoudige QR-algoritme
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   (De naam 10b zorgt dat deze stap tussen Lanczos en Hessenberg komt.)
   ===================================================================== */

/* =================================================================
   10b. Het eenvoudige QR-algoritme
   ================================================================= */
lessons.push({
  id: 'h9-qr-opstap', title: 'Opstap: het eenvoudige QR-algoritme', lead: 'Alle eigenwaarden van een kleinere matrix: eerst de eenvoudigste versie, dan begrijp je waarom elke verbetering nodig is.',
  build(root) {
    add(root, tex`<div class="prose"><p>In §9.1 wilden we een paar eigenwaarden van een zeer grote matrix. In §9.2 willen we <b>alle</b> eigenwaarden van een kleine tot middelgrote matrix (\(m\) tot ongeveer \(10^3\)). Het standaardalgoritme heet het <b>impliciet verschoven QR-algoritme</b>. Het zit achter <code>eig</code> in MATLAB, en het lost ook de kleine eigenwaardenproblemen uit §9.1 op (de eigenwaarden van \(Q_k^*AQ_k\) of \(H_k\)).</p>
<p>De cursus beschrijft meteen de geoptimaliseerde versie. Het is veel duidelijker om eerst de eenvoudigste versie te zien. Die staat in de cursus enkel in een voorbeeldkader.</p></div>`);
    root.appendChild(ui.algo('Het eenvoudige (onverschoven) QR-algoritme', ['A₀ = A', 'for k = 0, 1, 2, … do', '    Aₖ = Qₖ Rₖ           (QR-factorisatie)', '    Aₖ₊₁ = Rₖ Qₖ         (vermenigvuldig in omgekeerde volgorde)', 'end for']));
    add(root, tex`<div class="prose"><p><b>Waarom blijven de eigenwaarden gelijk?</b> Uit \(A_k=Q_kR_k\) volgt \(R_k=Q_k^*A_k\), dus</p>
$$A_{k+1}=R_kQ_k=Q_k^*A_kQ_k .$$
<p>\(A_{k+1}\) is gelijkvormig met \(A_k\), en dus met \(A\). Je "draait" de matrix telkens met een orthogonale matrix. Het verrassende is dat de matrix daarbij naar bovendriehoeksvorm gaat, met de eigenwaarden op de diagonaal, <em>gesorteerd van groot naar klein in modulus</em>. Waarom dat zo is, blijkt in de stap <a href="#h9-verschuivingen">Verschuivingen en afsplitsen</a>: het is deelruimte-iteratie in vermomming.</p></div>`);

    const T0 = [[2, 1, 0], [1, 3, 1], [0, 1, 4]];
    const L = [3 + Math.sqrt(3), 3, 3 - Math.sqrt(3)];
    const K = 14;
    const runQR = shift => {
      const fr = [LA.clone(T0)]; let A = LA.clone(T0), done = false;
      for (let k = 1; k <= K; k++) {
        if (!done) {
          const rho = shift ? A[2][2] : 0;
          const { Q, R } = LA.qr(A.map((r, i) => r.map((v, j) => v - (i === j ? rho : 0))));
          A = LA.matmul(R, Q).map((r, i) => r.map((v, j) => v + (i === j ? rho : 0)));
          if (shift && Math.abs(A[2][1]) < 1e-15) done = true; // afgesplitst: verder itereren heeft geen zin
        }
        fr.push(LA.clone(A));
      }
      return fr;
    };
    const runs = { plain: runQR(false), shift: runQR(true) };
    const d = ui.demo(root, 'Experiment', 'Het QR-algoritme op een symmetrische 3×3 matrix');
    add(d, tex`<p class="small">\(T=\begin{bmatrix}2&1&0\\1&3&1\\0&1&4\end{bmatrix}\) met eigenwaarden \(3+\sqrt3\approx4.7321\), \(3\) en \(3-\sqrt3\approx1.2679\). Kies zonder of met verschuiving \(\rho=a_{33}\) (dat laatste leggen we later uit).</p>`);
    const c = add(d, '<div class="controls"></div>'), view = add(d, '<div class="split"></div>'), pl = add(d, '<div></div>'), holder = add(d, '<div></div>');
    let mode = 'plain';
    const draw = k => {
      const fr = runs[mode], A = fr[k].map(r => r.map(v => (Math.abs(v) < 1e-12 ? 0 : v))); // afrondingsruis als 0 tonen
      const cls = (i, j) => (i === j + 1 ? 'chg' : '');
      view.innerHTML = `<div>${ui.matrix(A, { d: 4, mode: 'auto', label: `A<sub>${k}</sub> =`, cls })}</div>
        <div class="readout" style="align-content:start"><span class="chip"><b>|a₂₁|</b>${Math.abs(A[1][0]).toExponential(2)}</span><span class="chip"><b>|a₃₂|</b>${Math.abs(A[2][1]).toExponential(2)}</span>
        <span class="chip warn"><b>diagonaal</b>${A.map((r, i) => r[i].toFixed(4)).join(' · ')}</span></div>`;
      const s21 = fr.slice(0, k + 1).map((M, i) => [i, Math.max(Math.abs(M[1][0]), 1e-17)]), s32 = fr.slice(0, k + 1).map((M, i) => [i, Math.max(Math.abs(M[2][1]), 1e-17)]);
      const ref = mode === 'plain' ? [{ pts: [[0, 1], [K, (L[2] / L[1]) ** K]], color: 'var(--muted)', dash: '5 4', width: 1.4, label: 'helling 0.42ᵏ' }] : [];
      pl.innerHTML = ui.plot({ x: [0, K], y: [1e-16, 10], ylog: true, xlabel: 'iteratie k', ylabel: 'subdiagonaal', height: 230,
        series: [...ref, { pts: s21, marker: true, label: '|a₂₁|' }, { pts: s32, color: 'var(--warm)', marker: true, label: '|a₃₂|' }] });
    };
    let st = ui.stepper(holder, K + 1, draw, { label: 'k', start: 4, speed: 800 });
    ui.select(c, 'Variant', [{ v: 'plain', t: 'zonder verschuiving' }, { v: 'shift', t: 'met verschuiving ρ = a₃₃' }], v => { mode = v; st.remove(); st = ui.stepper(holder, K + 1, draw, { label: 'k', start: 4, speed: 800 }); });
    ui.info(d, tex`Zonder verschuiving krimpt \(|a_{32}|\) per stap met ongeveer \(|\lambda_3/\lambda_2|=1.268/3=0.42\) en \(|a_{21}|\) met \(|\lambda_2/\lambda_1|=3/4.732=0.63\): precies de factoren van deelruimte-iteratie. Met verschuiving is \(|a_{32}|\) na 4 stappen al \(10^{-7}\) en daarna op machineprecisie.`);

    add(root, B('voorbeeld', ': wat je in de demo ziet, als tabel', tex`<p>Zonder verschuiving (absolute waarden, want het teken hangt af van de tekenconventie van de QR-factorisatie):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>|a₂₁|</th><th>|a₃₂|</th><th>a₁₁</th><th>a₂₂</th><th>a₃₃</th></tr></thead><tbody>
<tr><td>1</td><td>1.0954</td><td>1.3416</td><td>3.0000</td><td>3.0000</td><td>3.0000</td></tr>
<tr><td>2</td><td>0.9558</td><td>0.9738</td><td>3.7059</td><td>3.5214</td><td>1.7727</td></tr>
<tr><td>4</td><td>0.6422</td><td>0.1638</td><td>4.4487</td><td>3.2690</td><td>1.2823</td></tr>
<tr><td>6</td><td>0.2979</td><td>0.0274</td><td>4.6792</td><td>3.0524</td><td>1.2684</td></tr>
<tr><td>8</td><td>0.1229</td><td>0.0048</td><td>4.7233</td><td>3.0087</td><td>1.2680</td></tr>
<tr><td>10</td><td>0.0496</td><td>0.0009</td><td>4.7306</td><td>3.0014</td><td>1.2679</td></tr></tbody></table></div>
<p>De diagonaal nadert \(4.7321,\ 3,\ 1.2679\): de eigenwaarden, van groot naar klein. De subdiagonaal gaat naar nul, maar traag en lineair. Met verschuiving \(\rho=a_{33}\) (expliciet: \(T-\rho I=QR\), \(T\leftarrow RQ+\rho I\)):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>verschuiving ρ</th><th>|a₃₂| na de stap</th><th>a₃₃ na de stap</th></tr></thead><tbody>
<tr><td>1</td><td>4.000000</td><td>7.5·10⁻¹</td><td>4.333333</td></tr><tr><td>2</td><td>4.333333</td><td>2.7·10⁻¹</td><td>4.688392</td></tr>
<tr><td>3</td><td>4.688392</td><td>7.2·10⁻³</td><td>4.732021</td></tr><tr><td>4</td><td>4.732021</td><td>1.2·10⁻⁷</td><td>4.732051</td></tr></tbody></table></div>
<p>Na 4 stappen staat \(3+\sqrt3=4.7321\) rechtsonder, tot op 6 cijfers. Let op: met deze verschuiving wordt de eigenwaarde afgesplitst die het dichtst bij de verschuiving ligt, en niet de kleinste zoals zonder verschuiving.</p>`));

    add(root, tex`<h2>Drie problemen, en waar ze opgelost worden</h2><p class="prose">Het eenvoudige algoritme werkt, maar is niet bruikbaar zoals het is. Elk volgend onderdeel van §9.2 lost één probleem op:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>probleem</th><th>oplossing</th><th>stap</th></tr></thead><tbody>
<tr><td>elke stap kost een volle QR-factorisatie: \(\mathcal{O}(m^3)\)</td><td>eerst één keer naar Hessenberg-vorm; daarna kost een stap \(\mathcal{O}(m^2)\)</td><td><a href="#h9-hessenberg">Hessenberg</a></td></tr>
<tr><td>lineaire convergentie, traag als \(|\lambda_{i+1}/\lambda_i|\approx1\)</td><td>verschuivingen: kwadratische convergentie</td><td><a href="#h9-verschuivingen">Verschuivingen</a>, <a href="#h9-qr-stap">QR-stap</a></td></tr>
<tr><td>de matrix blijft even groot</td><td>afsplitsen (deflatie) en verder op kleinere blokken</td><td><a href="#h9-afsplitsen">Afsplitsen</a></td></tr>
<tr><td>complexe eigenwaarden van een reële matrix</td><td>twee verschuivingen tegelijk \((\ell=2)\), toch reëel rekenen</td><td><a href="#h9-afsplitsen">Afsplitsen</a></td></tr></tbody></table></div>`);
    add(root, B('letop', ': zonder verschuiving kan het ook helemaal mislukken', tex`<p>Neem \(A=\begin{bmatrix}0&1\\1&0\end{bmatrix}\), met eigenwaarden \(1\) en \(-1\) (gelijke modulus). \(A\) is zelf orthogonaal, dus \(Q_0=A\) en \(R_0=I\), en dan \(A_1=R_0Q_0=A\). Het algoritme staat stil. Met een verschuiving \(\rho=0.5\) hebben \(1-0.5\) en \(-1-0.5\) wel verschillende moduli, en is het probleem weg.</p>`));
    ui.quiz(root, { q: 'Waarom heeft \\(A_{k+1}=R_kQ_k\\) dezelfde eigenwaarden als \\(A_k=Q_kR_k\\)?',
      opts: ['Omdat \\(R_k\\) en \\(Q_k\\) commuteren.', 'Omdat \\(R_kQ_k=Q_k^*A_kQ_k\\), een gelijkvormigheidstransformatie met een orthogonale matrix.', 'Omdat \\(R_k\\) bovendriehoeks is, met de eigenwaarden op de diagonaal.'], correct: 1,
      why: 'Uit \\(A_k=Q_kR_k\\) volgt \\(R_k=Q_k^*A_k\\). Invullen geeft \\(A_{k+1}=Q_k^*A_kQ_k\\). De diagonaal van \\(R_k\\) bevat in het algemeen niet de eigenwaarden van \\(A_k\\).' });
  },
});
