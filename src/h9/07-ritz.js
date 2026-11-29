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
    add(root, tex`<h2>Voorbeeld 9.3</h2><div class="prose">$$A=\operatorname{diag}(0,\,0.01,\,0.02,\dots,1.99,\,2,\,2.5,\,3)\in\mathbb{R}^{203\times203}$$<p>met \(b\) de vector met alle elementen 1. Een dichte cluster in \([0,2]\) en twee geïsoleerde eigenwaarden.</p></div>`);
    const d = ui.demo(root, 'Voorbeeld 9.3', 'Ritz-waarden bij stijgende k');
    const R = getRitz93();
    const book = [null, [null, null, 1.0172414], [null, 0.4630208, 1.6737321], [0.2879595, 1.2830703, 2.2281918], [0.8569504, 1.6886660, 2.8191520], [1.2853930, 1.8716956, 2.9569284], [1.6377214, 2.1094416, 2.9863859], [1.8084728, 2.3914197, 2.9974232], [1.8782509, 2.4814854, 2.9997497], [1.9163200, 2.4971726, 2.9999807], [1.9397762, 2.4995774, 2.9999986]];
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
