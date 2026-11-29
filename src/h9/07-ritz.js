/* =====================================================================
   Hoofdstuk 9 · stap 7: Ritz-waarden
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   7. Ritz-waarden
   ================================================================= */
lessons.push({
  id: 'h9-ritz', title: 'Eigenwaarden benaderen: Ritz-waarden', lead: 'De k×k matrix H_k is een miniatuur van A: haar eigenwaarden benaderen eigenwaarden van A.',
  build(root) {
    add(root, tex`<div class="prose"><p>In stap \(k\) zoeken we een benadering \((\lambda,q)\) met \(q=Q_ky\in\mathcal{K}_k\). Ideaal zou het residu \(r(\lambda,y)=(A-\lambda I)Q_ky\) nul zijn, maar dat is te streng: dan moet \(Aq\in\mathcal{K}_k\). We eisen daarom dat het residu <em>geen component binnen de Krylov-ruimte</em> heeft: \(P_{\langle q_1,\dots,q_k\rangle}\,r=0\). Met \(P=Q_kQ_k^*\) (zie (2.15)):</p>
$$\begin{aligned}&Q_kQ_k^*(A-\lambda I)Q_ky=0\\ \iff\ &Q_k\big(Q_k^*AQ_ky-\lambda y\big)=0\\ \iff\ &\big(Q_k^*AQ_k\big)\,y=\lambda y.\end{aligned}$$
<p>Vermenigvuldig (9.8) links met \(Q_k^*\). Omdat \(Q_k^*Q_k=I\) en \(Q_k^*q_{k+1}=0\) valt de laatste term weg:</p>
$$Q_k^*AQ_k=H_k.$$</div>`);
    add(root, B('samenvatting', '', tex`<p>In stap \(k\) van Algoritme 6 vind je eigenwaardenbenaderingen voor \(A\in\mathbb{C}^{m\times m}\) als de eigenwaarden van de kleine matrix \(H_k\in\mathbb{C}^{k\times k}\), waarvan je de elementen al hebt uit Gram-Schmidt. Die eigenwaarden heten <b>Ritz-waarden</b>. Bovendien is \(H_k\) het linkerbovenblok van \(H_{k+1}\): per iteratie komt er een rij en een kolom bij.</p>`));
    add(root, B('intuitie', ': het is drie keer hetzelfde idee', tex`<p>De voorwaarde "residu loodrecht op de zoekruimte" ken je al. Bij het Rayleigh-quotiënt is \(r(x)\) precies het getal \(\theta\) waarvoor \(Ax-\theta x\perp x\). Bij deelruimte-iteratie haalde je de eigenwaarden uit \(Q_k^*AQ_k\). Arnoldi doet hetzelfde met de Krylov-ruimte als zoekruimte, en krijgt de kleine matrix \(Q_k^*AQ_k=H_k\) gratis. De vectoren \(Q_ky\), met \(y\) een eigenvector van \(H_k\), heten <b>Ritz-vectoren</b>: dat zijn de bijhorende benaderingen van eigenvectoren.</p>`));
    add(root, tex`<div class="prose"><h2>Een goedkope convergentietest</h2>
<p>Hoe weet je of een Ritz-waarde al goed is, zonder de echte eigenwaarden te kennen? Neem \(H_ky=\theta y\) met \(\|y\|_2=1\) en \(x=Q_ky\). Met (9.8):</p>
$$Ax-\theta x=AQ_ky-\theta Q_ky=Q_kH_ky+h_{k+1,k}\,q_{k+1}e_k^Ty-\theta Q_ky=h_{k+1,k}\,y_k\,q_{k+1},$$
<p>want \(Q_kH_ky=\theta Q_ky\) valt weg tegen de laatste term. Omdat \(\|q_{k+1}\|_2=1\):</p>
$$\|Ax-\theta x\|_2=|h_{k+1,k}|\cdot|y_k|,$$
<p>met \(y_k\) het <em>laatste</em> element van \(y\). Zo ken je het residu van elk Ritz-paar zonder één extra matrix-vectorproduct met de grote matrix \(A\). (Dit staat niet letterlijk in de cursus, maar volgt rechtstreeks uit (9.8).)</p></div>`);
    add(root, B('voorbeeld', ': Ritz-waarden van diag(1, 2, 3, 4) met de hand', tex`<p>We gaan verder met het handvoorbeeld uit de vorige stap: \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\).</p>
<h4>\(k=1\)</h4><p>\(H_1=[2.5]\). De enige Ritz-waarde is \(2.5\): het gemiddelde van het spectrum, want het is het Rayleigh-quotiënt van \(b\).</p>
<h4>\(k=2\)</h4>
<p>\(H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix}\). Een matrix van de vorm \(\begin{bmatrix}a&c\\c&a\end{bmatrix}\) heeft eigenwaarden \(a\pm c\) met eigenvectoren \(\tfrac{1}{\sqrt2}[1\ \ \pm1]^T\), dus</p>
$$\theta=2.5\pm\tfrac{\sqrt5}{2}\approx1.382\ \text{ en }\ 3.618.$$
<p><b>Residu:</b> voor beide is \(|y_2|=1/\sqrt2\), dus \(\|Ax-\theta x\|_2=h_{32}\,|y_2|\) \(=\tfrac{2}{\sqrt5}\cdot\tfrac{1}{\sqrt2}\approx0.632\). Rechtstreeks nagerekend geeft dat inderdaad \(0.632\).</p>
<h4>Verder (numeriek)</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>Ritz-waarden</th><th>h₍ₖ₊₁,ₖ₎</th></tr></thead><tbody>
<tr><td>1</td><td>2.5</td><td>1.1180</td></tr><tr><td>2</td><td>1.382, 3.618</td><td>0.8944</td></tr>
<tr><td>3</td><td>1.068, 2.5, 3.932</td><td>0.6708</td></tr><tr><td>4</td><td>1, 2, 3, 4 (exact)</td><td>0</td></tr></tbody></table></div>
<p>Bij \(k=4\) is \(\mathcal{K}_4=\mathbb{R}^4\) en zijn de Ritz-waarden exact. Kijk hoe de <b>buitenste</b> Ritz-waarden het snelst naar de buitenste eigenwaarden \(1\) en \(4\) gaan. Bij een symmetrische matrix liggen de Ritz-waarden altijd binnen \([\lambda_{\min},\lambda_{\max}]\) en naderen ze de uiterste eigenwaarden van binnenuit.</p>`));
    add(root, tex`<h2>Voorbeeld 9.3</h2><div class="prose">$$A=\operatorname{diag}(0,\,0.01,\,0.02,\dots,1.99,\,2,\,2.5,\,3)\in\mathbb{R}^{203\times203}$$<p>met \(b\) de vector met alle elementen 1. Een dichte cluster in \([0,2]\) en twee geïsoleerde eigenwaarden.</p></div>`);
    const d = ui.demo(root, 'Voorbeeld 9.3', 'Ritz-waarden bij stijgende k');
    const R = getRitz93();
    const book =[null, [null, null, 1.0172414], [null, 0.4630208, 1.6737321], [0.2879595, 1.2830703, 2.2281918], [0.8569504, 1.6886660, 2.8191520], [1.2853930, 1.8716956, 2.9569284], [1.6377214, 2.1094416, 2.9863859], [1.8084728, 2.3914197, 2.9974232], [1.8782509, 2.4814854, 2.9997497], [1.9163200, 2.4971726, 2.9999807], [1.9397762, 2.4995774, 2.9999986]];
    const nl = add(d, '<div></div>'), tb = add(d, '<div class="scroll-x"></div>');
    ui.stepper(d, R.K, i => {
      const k = i + 1, rz = R.sets[k];
      nl.innerHTML = ui.numberLine({ x: [-0.05, 3.1], height: 92, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3],
        groups: [{ vals: D93, color: 'var(--muted)', shape: 'tick', label: 'eigenwaarden van A (203)' }, { vals: rz, color: 'var(--warm)', r: 5, label: `Ritz-waarden in stap k = ${k}` }] });
      const top3 = rz.slice(-3).reverse();
      let rows = '';
      for (let j = Math.max(1, k - 9); j <= Math.min(k, R.K); j++) {
        const t = R.sets[j].slice(-3); while (t.length < 3) t.unshift(null);
        const bk = book[j];
        rows += `<tr class="${j === k ? 'new' : ''}"><td>${j}</td>${t.map(v => `<td>${v == null ? '' : v.toFixed(7)}</td>`).join('')}<td class="muted">${bk ? (Math.abs(t[2] - bk[2]) < 5e-7 ? '<span class="ok">✓ zoals in de cursus</span>' : 'cursus: ' + bk[2]) : ''}</td></tr>`;
      }
      tb.innerHTML = `<table class="data"><thead><tr><th>k</th><th>3e grootste</th><th>2e grootste</th><th>grootste</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <div class="readout" style="margin-top:8px"><span class="chip"><b>fout op 3</b>${Math.abs(top3[0] - 3).toExponential(1)}</span>${top3[1] !== undefined ? `<span class="chip"><b>fout op 2.5</b>${Math.abs(top3[1] - 2.5).toExponential(1)}</span>` : ''}<span class="chip warn"><b>grootte eigenwaardenprobleem</b>${k}×${k} i.p.v. 203×203</span></div>`;
    }, { label: 'k', fmt: i => i + 1, start: 9, speed: 700 });
    add(root, '<p class="prose">Wat zie je? De grootste Ritz-waarde nadert snel 3, de tweede 2.5, en de rest verspreidt zich over de cluster. Waarom precies deze eigenwaarden eerst? Dat is de volgende stap.</p>');
    ui.quiz(root, { q: 'Waarom hoef je \\(Q_k^*AQ_k\\) bij Arnoldi niet uit te rekenen?',
      opts: ['Omdat die matrix gelijk is aan \\(H_k\\), en Gram-Schmidt de elementen van \\(H_k\\) al heeft berekend.', 'Omdat \\(Q_k\\) unitair is, dus \\(Q_k^*AQ_k=A\\).', 'Omdat we enkel de grootste eigenwaarde nodig hebben.'], correct: 0,
      why: 'Volgt uit (9.8) na vermenigvuldiging met \\(Q_k^*\\). \\(Q_k\\) is \\(m\\times k\\) met orthonormale kolommen, niet vierkant, dus \\(Q_k^*AQ_k\\) is een kleine \\(k\\times k\\) matrix en zeker niet \\(A\\).' });
  },
});
