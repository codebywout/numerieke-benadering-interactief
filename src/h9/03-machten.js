/* =====================================================================
   Hoofdstuk 9 · stap 3: Methode van de machten
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   3. Methode van de machten
   ================================================================= */
lessons.push({
  id: 'h9-machten', title: 'Methode van de machten', lead: 'Vermenigvuldig herhaaldelijk met A en normaliseer: de richting draait naar de dominante eigenvector.',
  build(root) {
    add(root, tex`<div class="prose"><p>Gegeven \(A\), een startvector \(x^{(0)}\) en een norm:</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{\|p^{(k)}\|},\qquad k=1,2,3,\dots \tag{9.4}$$
<p>De normalisatie dient enkel om overflow te vermijden; de <em>richting</em> van \(x^{(k)}\) is wat telt. Als \(|\lambda_1| \gt |\lambda_2|\) (strikt) convergeert \(x^{(k)}\) onder milde voorwaarden naar de eigenvector \(x_1\).</p></div>`);
    // 2D-demo
    const d = ui.demo(root, 'Meetkunde', 'De iteratie in het vlak');
    const c = add(d, '<div class="controls"></div>'), pane = add(d, '<div class="split"></div>');
    const presets = {
      fast: { l: [5, 1], a: [30, 110], t: 'goed gescheiden: λ = 5 en 1' },
      slow: { l: [1, 0.9], a: [30, 110], t: 'slecht gescheiden: λ = 1 en 0.9' },
      none: { l: [1, -1], a: [30, 110], t: 'geen dominante: λ = 1 en −1' },
    };
    let pre = 'fast', its = [];
    const build2 = () => {
      const p = presets[pre], rad = a => a * Math.PI / 180;
      const V = [[Math.cos(rad(p.a[0])), Math.cos(rad(p.a[1]))], [Math.sin(rad(p.a[0])), Math.sin(rad(p.a[1]))]];
      const det = V[0][0] * V[1][1] - V[0][1] * V[1][0], Vi = [[V[1][1] / det, -V[0][1] / det], [-V[1][0] / det, V[0][0] / det]];
      const A = LA.matmul(LA.matmul(V, [[p.l[0], 0], [0, p.l[1]]]), Vi);
      let x = [Math.cos(rad(175)), Math.sin(rad(175))]; its = [x];
      for (let k = 0; k < 30; k++) { x = LA.matvec(A, x); x = LA.scale(x, 1 / LA.norm(x)); its.push(x); }
      return { A, V, p };
    };
    let cur = build2();
    const S = 300, R0 = 120, cx = S / 2, cy = S / 2;
    const drawK = k => {
      const { V, p, A } = cur;
      let s = `<svg class="plot" viewBox="0 0 ${S} ${S}" style="max-width:340px" role="img" aria-label="iteratie op de eenheidscirkel"><circle cx="${cx}" cy="${cy}" r="${R0}" style="fill:none;stroke:var(--line)"/>`;
      [[0, 'var(--accent)', 'x₁'], [1, 'var(--muted)', 'x₂']].forEach(([j, colr, lab]) => {
        const ex = V[0][j], ey = V[1][j];
        s += `<line x1="${cx - 145 * ex}" y1="${cy + 145 * ey}" x2="${cx + 145 * ex}" y2="${cy - 145 * ey}" style="stroke:${colr};stroke-dasharray:5 4;stroke-width:1.5"/>`;
        s += `<text x="${cx + 135 * ex + 6}" y="${cy - 135 * ey - 6}" style="fill:${colr};font-weight:600">${lab}</text>`;
      });
      for (let i = 0; i <= k; i++) {
        const [px, py] = its[i];
        s += `<circle cx="${cx + R0 * px}" cy="${cy - R0 * py}" r="${i === k ? 6 : 3.5}" style="fill:${i === k ? 'var(--warm)' : 'var(--accent)'};opacity:${i === k ? 1 : 0.25 + 0.6 * i / Math.max(k, 1)}"/>`;
      }
      const [qx, qy] = its[k];
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + R0 * qx}" y2="${cy - R0 * qy}" style="stroke:var(--warm);stroke-width:2.5"/></svg>`;
      const v1 = [V[0][0], V[1][0]], cosang = Math.abs(LA.dot(its[k], v1)), ang = Math.acos(Math.min(1, cosang)) * 180 / Math.PI;
      const r = Math.abs(p.l[1] / p.l[0]);
      pane.innerHTML = `<div>${s}</div><div>${ui.matrix(A, { d: 3, label: 'A =' })}
        <div class="readout" style="margin-top:10px"><span class="chip"><b>k</b>${k}</span><span class="chip ${ang < 0.5 ? 'good' : ''}"><b>hoek met x₁</b>${ang.toFixed(3)}°</span><span class="chip warn"><b>|λ₂/λ₁|</b>${r.toFixed(2)}</span></div>
        <p class="caption">${r < 1 ? `De fout krimpt per stap ongeveer met factor ${r.toFixed(2)}.` : 'Geen strikt dominante eigenwaarde: de iteratie springt heen en weer en convergeert niet.'}</p></div>`;
    };
    const st = ui.stepper(d, 31, drawK, { label: 'k', speed: 600 });
    d.insertBefore(c, d.firstChild);
    ui.select(c, 'Matrix', Object.entries(presets).map(([v, o]) => ({ v, t: o.t })), v => { pre = v; cur = build2(); st.show(0); });

    add(root, tex`<div class="prose"><h2>Waarom werkt dit?</h2><ol>
<li>De eigenvectoren vormen een basis: \(x^{(0)}=\sum_{i=1}^m c_ix_i\) met \(c_1\neq 0\).</li>
<li>Normaliseren verandert enkel de lengte, dus op een constante na berekenen we \(A^kx^{(0)}=\sum_i c_i\lambda_i^kx_i\).</li>
<li>Deel door \(c_1\lambda_1^k\): $$\frac{1}{c_1\lambda_1^k}A^kx^{(0)}=x_1+\sum_{i=2}^m\frac{c_i}{c_1}\Big(\frac{\lambda_i}{\lambda_1}\Big)^k x_i.$$</li>
<li>Omdat \(|\lambda_i/\lambda_1| \lt 1\) voor \(i\ge2\), gaan al die termen naar nul.</li></ol></div>`);
    add(root, B('samenvatting', '', tex`<ul><li>Convergentie is <b>lineair</b>, met convergentiefactor \(|\lambda_2|/|\lambda_1|\) (generiek geval).</li>
<li><b>Eigenwaarde schatten</b> met het Rayleigh-quotiënt \(r(x)=\dfrac{x^*Ax}{x^*x}\), toegepast op \(x^{(k)}\).</li>
<li>De voorwaarde \(c_1\neq 0\) is voor een willekeurige startvector voldaan met waarschijnlijkheid 1. (Dat betekent niet dat er geen uitzonderingen bestaan.) Is toch \(c_1=0\), dan ontstaat vaak een component volgens \(x_1\) door afrondingsfouten.</li></ul>`));

    // Voorbeeld 9.1
    add(root, tex`<h2>Voorbeeld 9.1</h2><p class="prose">\(A=\begin{bmatrix}1&0.5&2\\2&0&3\\-1&2&4\end{bmatrix}\), \(x^{(0)}=[1\ 1\ 1]^T\). We normaliseren zodat de eerste component 1 is. De cursus schat de eigenwaarde met de schaalfactor \((Ax^{(k)})_1\); ernaast staat het Rayleigh-quotiënt.</p>`);
    const d2 = ui.demo(root, 'Voorbeeld 9.1', 'Iteraties van de methode van de machten');
    const rows = []; let x = [1, 1, 1];
    for (let k = 0; k <= 20; k++) {
      const p = LA.matvec(A91, x);
      rows.push({ k, x: x.slice(), est: p[0], ray: rayleigh(A91, x) });
      x = p.map(v => v / p[0]);
    }
    const tbl = add(d2, '<div class="scroll-x"></div>'), plot = add(d2, '<div></div>');
    ui.stepper(d2, 21, k => {
      tbl.innerHTML = `<table class="data"><thead><tr><th>k</th><th>x₁</th><th>x₂</th><th>x₃</th><th>(Ax)₁</th><th>r(x)</th><th>|(Ax)₁ − λ₁|</th></tr></thead><tbody>${rows.slice(Math.max(0, k - 7), k + 1).map(r => `<tr class="${r.k === k ? 'new' : ''}"><td>${r.k}</td><td>${r.x[0].toFixed(1)}</td><td>${r.x[1].toFixed(9)}</td><td>${r.x[2].toFixed(9)}</td><td>${r.est.toFixed(9)}</td><td>${r.ray.toFixed(9)}</td><td>${Math.abs(r.est - L91[0]).toExponential(2)}</td></tr>`).join('')}</tbody></table>`;
      const e = rows.slice(0, k + 1).map(r => [r.k, Math.max(Math.abs(r.est - L91[0]), 1e-16)]);
      const er = rows.slice(0, k + 1).map(r => [r.k, Math.max(Math.abs(r.ray - L91[0]), 1e-16)]);
      const ref = [[0, 1.44], [20, 1.44 * 0.17 ** 20]];
      plot.innerHTML = ui.plot({ x: [0, 20], y: [1e-16, 10], ylog: true, xlabel: 'iteratie k', ylabel: 'fout op λ₁', height: 240,
        series: [{ pts: ref, color: 'var(--muted)', dash: '5 4', width: 1.5, label: 'helling 0.17ᵏ' }, { pts: e, marker: true, label: 'schaalfactor (Ax)₁' }, { pts: er, color: 'var(--warm)', marker: true, label: 'Rayleigh-quotiënt' }] });
    }, { label: 'k', start: 6, speed: 500 });
    ui.info(d2, tex`\(\lambda_1=5.060943046\), \(\lambda_2=-0.862636908\), \(\lambda_3=0.801693862\). De factor is \(|\lambda_2/\lambda_1|\approx0.17\): per stap ongeveer \(\log_{10}(1/0.17)\approx0.77\) correcte decimalen erbij. Rond \(10^{-15}\) stopt de daling: machineprecisie.`);
    ui.quiz(root, { q: 'Een matrix heeft eigenwaarden 10, −9.5 en 1. Hoe snel convergeert de methode van de machten?',
      opts: ['Snel, want 10 is veel groter dan 1.', 'Traag, met factor 0.95 per stap.', 'Niet, want er is een negatieve eigenwaarde.'], correct: 1,
      why: 'Enkel de verhouding van de twee grootste in modulus telt: \\(|-9.5|/|10|=0.95\\). Je wint dan maar ongeveer 0.02 decimalen per stap.' });
  },
});
