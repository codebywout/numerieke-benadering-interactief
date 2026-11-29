/* =====================================================================
   Hoofdstuk 9 · stap 12: Verschoven deelruimte-iteratie
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   12. Verschoven deelruimte-iteratie
   ================================================================= */
lessons.push({
  id: 'h9-verschuivingen', title: 'Verschuivingen en afsplitsen', lead: 'Een variant van deelruimte-iteratie die zelf niet gebruikt wordt, maar uitlegt waarom het QR-algoritme werkt.',
  build(root) {
    add(root, tex`<div class="prose"><p>Kies \(\ell\) verschuivingen \(\rho_1,\dots,\rho_\ell\) (\(\ell\) klein: 1, 2 of 4) en \(p(z)=\prod_{i=1}^\ell(z-\rho_i)\). Pas deelruimte-iteratie op twee punten aan: itereer op de <em>volledige</em> ruimte (\(n=m\)) en met \(p(A)\) in plaats van \(A\). Met \(Q_0=I_m\):</p>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k. \tag{9.15}$$
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=(p(A))^k\langle e_1,\dots,e_j\rangle,\quad j=1,\dots,m. \tag{9.16}$$
<p>Door het spectral mapping theorem heeft \(p(A)\) dezelfde eigenvectoren en eigenwaarden \(p(\lambda_i)\). Zijn de verschuivingen goede schattingen van \(\ell\) eigenwaarden, dan is \(|p|\) daar <em>klein</em>. Orden nu \(|p(\lambda_1)|\ge\dots\ge|p(\lambda_m)|\): de laatste \(\ell\) zijn de eigenwaarden dichtst bij de verschuivingen. Dan convergeert \(\langle q_1^{(k)},\dots,q_{m-\ell}^{(k)}\rangle\) naar \(\langle x_1,\dots,x_{m-\ell}\rangle\) met factor</p>
$$\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right|.$$</div>`);
    const d = ui.demo(root, 'Experiment', 'Kies de verschuivingen voor de eigenwaarden {1, 2, 3, 5}');
    ui.info(d, 'Oker: de eigenwaarde(n) die rechtsonder zullen afsplitsen. Hoe dichter de verschuivingen bij die eigenwaarden, hoe kleiner de convergentiefactor.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const lam = [1, 2, 3, 5]; let ell = 1, r1 = 2.2, r2 = 4.6;
    const draw = () => {
      const sh = ell === 1 ? [r1] : [r1, r2];
      const vals = lam.map(l => ({ l, p: Math.abs(sh.reduce((a, r) => a * (l - r), 1)) })).sort((a, b) => b.p - a.p);
      const fac = vals[4 - ell].p / vals[3 - ell].p, maxp = vals[0].p;
      const W = 640, Hh = 170; let svg = `<svg class="plot" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="|p(λ)| per eigenwaarde">`;
      vals.forEach((v, i) => {
        const x = 40 + i * 150, h = Math.max(2, 110 * v.p / maxp), split = i >= 4 - ell;
        svg += `<rect x="${x}" y="${125 - h}" width="110" height="${h}" rx="3" style="fill:${split ? 'var(--warm)' : 'var(--accent)'}"/>`;
        svg += `<text x="${x + 55}" y="143" text-anchor="middle" style="fill:var(--ink);font-weight:600">λ = ${v.l}</text><text x="${x + 55}" y="160" text-anchor="middle">|p| = ${v.p.toPrecision(3)}</text>`;
      });
      svg += '</svg>';
      out.innerHTML = ui.numberLine({ x: [0, 6], height: 74, ticks: [0, 1, 2, 3, 4, 5, 6], groups: [{ vals: lam, color: 'var(--accent)', r: 6, dy: 14, label: 'eigenwaarden' }, { vals: sh, color: 'var(--warm)', r: 5, dy: 30, label: 'verschuivingen ρ' }] })
        + svg + `<div class="readout"><span class="chip ${fac < 0.1 ? 'good' : fac > 0.7 ? 'hot' : 'warn'}"><b>convergentiefactor</b>${fac.toFixed(4)}</span><span class="chip"><b>wordt afgesplitst</b>${vals.slice(4 - ell).map(v => v.l).join(', ')}</span></div>`;
    };
    ui.select(c, 'ℓ', [{ v: 1, t: '1' }, { v: 2, t: '2' }], v => { ell = +v; s2.hidden = ell === 1; draw(); });
    ui.slider(c, { label: 'ρ₁', min: 0, max: 6, step: 0.01, value: r1, fmt: v => v.toFixed(2) }, v => { r1 = v; draw(); }).init();
    const s2 = ui.slider(c, { label: 'ρ₂', min: 0, max: 6, step: 0.01, value: r2, fmt: v => v.toFixed(2) }, v => { r2 = v; draw(); }); s2.init(); s2.hidden = true;
    add(root, B('intuitie', ': waarom deelruimte-iteratie op de volledige ruimte?', tex`<p>Met \(n=m\) lijkt dit nutteloos: \(\mathbb{C}^m\) convergeert naar zichzelf. Het punt is dat QR een <b>geneste</b> basis maakt: de eerste \(j\) kolommen van \(Q_k\) hangen enkel af van de eerste \(j\) kolommen van \(P_k\). Dus voor elke \(j\) doen de eerste \(j\) kolommen deelruimte-iteratie met dimensie \(j\). Je doet deelruimte-iteratie voor <em>alle</em> dimensies \(j=1,\dots,m\) tegelijk.</p>
<p>Zonder verschuivingen (\(p(z)=z\)) is dit precies het eenvoudige QR-algoritme uit de <a href="#h9-qr-opstap">opstap</a>: daar is \(A_k=\widehat Q_k^*A\widehat Q_k\), met \(\widehat Q_k\) de basis die deelruimte-iteratie na \(k\) stappen heeft. Daarom kromp \(|a_{32}|\) daar met de factor \(|\lambda_3/\lambda_2|\) van deelruimte-iteratie met \(j=2\).</p>`));
    add(root, B('voorbeeld', ': wat doet één goede verschuiving?', tex`<p>De matrix van Voorbeeld 9.6 heeft eigenwaarden \(5,3,2,1\). Neem \(\ell=1\) en \(\rho=1.9\), een redelijke schatting van \(\lambda=2\). Bereken \(|p(\lambda)|=|\lambda-1.9|\) en orden van groot naar klein:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>λ</th><th>5</th><th>3</th><th>1</th><th>2</th></tr></thead><tbody><tr><td>|p(λ)| = |λ − 1.9|</td><td>3.1</td><td>1.1</td><td>0.9</td><td>0.1</td></tr></tbody></table></div>
<p>\(\lambda=2\) komt achteraan. De ruimte van de eerste drie kolommen convergeert naar \(\langle x_5,x_3,x_1\rangle\) (de eigenvectoren bij 5, 3 en 1) met factor \(0.1/0.9\approx0.11\), en daarna splitst \(\lambda=2\) rechtsonder af. Zonder verschuiving zou de kleinste eigenwaarde \(1\) achteraan komen, met factor \(|1/2|=0.5\). Verbetert de schatting tot \(\rho=1.999\), dan wordt de factor \(0.001/0.999\approx0.001\). Hoe beter de schatting, hoe sneller: dat idee maakt het QR-algoritme straks kwadratisch convergent. Probeer het hierboven met eigenwaarden \(\{1,2,3,5\}\).</p>`));
    add(root, '<p class="prose">Eens convergentie bereikt is, kan je die eigenwaarden met volle precisie berekenen:</p>');
    add(root, B('stelling', '9.2.4', tex`<p>Zij \(A\in\mathbb{C}^{m\times m}\) met eigenvectoren \(x_1,\dots,x_m\) bij \(\lambda_1,\dots,\lambda_m\), \(\ell \lt m\), en \(Q\) unitair waarvan de eerste \(m-\ell\) kolommen een basis vormen van \(\langle x_1,\dots,x_{m-\ell}\rangle\). Dan is</p>$$Q^*AQ=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix},\quad S_{11}\in\mathbb{C}^{(m-\ell)\times(m-\ell)},\ S_{22}\in\mathbb{C}^{\ell\times\ell}. \tag{9.17}$$<p class="small muted">In de cursus is het bewijs een oefening; hieronder staat het uitgewerkt.</p>`, 'afsplitsen van ℓ eigenwaarden'));
    add(root, P(tex`<p>Schrijf \(Q=[\,Q_1\ \ Q_2\,]\) met \(Q_1\) de eerste \(m-\ell\) kolommen. Elke kolom van \(Q_1\) is een combinatie van \(x_1,\dots,x_{m-\ell}\), en \(A\) stuurt zo'n combinatie naar \(\sum c_i\lambda_ix_i\), opnieuw een combinatie van dezelfde eigenvectoren. De ruimte \(\mathcal{R}(Q_1)\) is dus \(A\)-invariant, en er bestaat een matrix \(S_{11}\) met \(AQ_1=Q_1S_{11}\). Dan:</p>
$$Q^*AQ=\begin{bmatrix}Q_1^*AQ_1&Q_1^*AQ_2\\Q_2^*AQ_1&Q_2^*AQ_2\end{bmatrix},\qquad Q_2^*AQ_1=Q_2^*Q_1S_{11}=0,$$
<p>want de kolommen van \(Q_2\) staan loodrecht op die van \(Q_1\) (\(Q\) is unitair). Het blok linksboven is \(Q_1^*Q_1S_{11}=S_{11}\).</p>`, 'Bewijs (uitgewerkt)'));
    add(root, B('intuitie', ': waarom die nul linksonder?', tex`<p>De eerste \(m-\ell\) kolommen van \(Q\) spannen een \(A\)-invariante ruimte op: \(A\) stuurt ze naar combinaties van <em>dezelfde</em> kolommen. In de basis \(Q\) hebben die kolommen van \(Q^*AQ\) dus enkel elementen in de eerste \(m-\ell\) rijen.</p>`));
    add(root, tex`<p class="prose">De eigenwaarden van \(A\) zijn die van \(S_{11}\) samen met die van \(S_{22}\). \(S_{22}\) is klein: rechtstreeks oplossen. Daarna herhaal je op \(S_{11}\). De volgende twee stappen beschrijven een proces dat hiermee wiskundig equivalent is, maar veel goedkoper, omdat het de Hessenberg-vorm uitbuit.</p>`);
    ui.quiz(root, { q: 'De verschuiving \\(\\rho=2.98\\) bij eigenwaarden \\(\\{1,2,3,5\\}\\) en \\(\\ell=1\\). Hoe groot is de convergentiefactor ongeveer?',
      opts: ['\\(0.02/0.98\\approx 0.02\\)', '\\(0.02/2\\approx 0.01\\)', '\\(2/3\\)'], correct: 0,
      why: '\\(|p(\\lambda)|=|\\lambda-2.98|\\): 1.98, 0.98, 0.02, 2.02. Kleinste 0.02 (bij 3), op één na kleinste 0.98 (bij 2). Factor \\(0.02/0.98\\approx0.02\\).' });
  },
});
