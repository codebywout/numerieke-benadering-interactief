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
<li><b>Cayley–Hamilton:</b> voor de karakteristieke veelterm \(p_A(z)=\det(zI-A)\) geldt \(p_A(A)=0\). Uit (9.3): \(p_A(\lambda_i)=0\) voor alle \(i\), dus \(p_A(D)=0\).</li></ul>`));
    add(root, '<p class="prose">Waarom is dit zo belangrijk? Elke methode in dit hoofdstuk past een functie toe op \\(A\\) (bijvoorbeeld \\(A^k\\), \\(A^{-1}\\) of \\((\\sigma I-A)^{-1}\\)) en buit uit welke eigenwaarde daardoor <em>dominant</em> wordt. Probeer het met de matrix van Voorbeeld 9.1.</p>');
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
    add(d2, tex`<p class="small">\(p_A(z)=z^3-${fmt(tr, 2, 'fix')}z^2+${fmt(c1, 2, 'fix')}z-${fmt(det, 2, 'fix')}\). Dan is \(A^3-${fmt(tr, 2, 'fix')}A^2+${fmt(c1, 2, 'fix')}A-${fmt(det, 2, 'fix')}I\) gelijk aan</p>`);
    add(d2, ui.matrix(R, { d: 2, mode: 'exp', label: 'p<sub>A</sub>(A) =' }));
    ui.info(d2, 'Op afrondingsfouten van orde 10⁻¹⁴ na is dit de nulmatrix.');
    ui.quiz(root, { q: 'Je wil de eigenvector bij \\(\\lambda_3\\approx 0.80\\) van Voorbeeld 9.1. Welke functie maakt die eigenwaarde dominant?',
      opts: ['\\(f(z)=z^k\\) met grote \\(k\\)', '\\(f(z)=1/(\\sigma-z)\\) met \\(\\sigma=0.75\\)', '\\(f(z)=z-0.75\\)'], correct: 1,
      why: 'Met \\(f(z)=1/(\\sigma-z)\\) wordt de eigenwaarde dichtst bij \\(\\sigma\\) de grootste in modulus. \\(z-\\sigma\\) doet het omgekeerde: die maakt \\(\\lambda_3\\) net het kleinst.' });
  },
});
