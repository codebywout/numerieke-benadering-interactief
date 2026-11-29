/* =====================================================================
   Hoofdstuk 9 · stap 14: Afsplitsen: het volledige algoritme
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   14. Afsplitsen: het volledige algoritme
   ================================================================= */
lessons.push({
  id: 'h9-afsplitsen', title: 'Afsplitsen van eigenwaarden', lead: 'Waarom het werkt, en het volledige algoritme aan het werk.',
  build(root) {
    add(root, B('stelling', '9.2.5', tex`<p>Zij Hessenberg-matrices \(A^{(k)},A^{(k-1)}\) en unitaire \(Q^{(k)}\) die voldoen aan (9.18), met eerste kolom van \(Q^{(k)}\) gelijk aan \(p^{(k)}(A^{(k-1)})e_1\), en alle subdiagonaalelementen van \(A^{(k)}\) verschillend van nul. Dan</p>$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=p^{(k)}(A^{(k-1)})\langle e_1,\dots,e_j\rangle,\qquad\forall j.$$`, 'relatie met deelruimte-iteratie'));
    add(root, P(tex`<p><b>(1)</b> \(A^{(k-1)}Q^{(k)}=Q^{(k)}A^{(k)}\) met \(A^{(k)}\) Hessenberg (niet-nul subdiagonaal) is een volledige Arnoldi-recursie voor \(A^{(k-1)}\) met startvector \(q_1^{(k)}\). Dus \(\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\mathcal{K}_j(A^{(k-1)},q_1^{(k)})\).</p>
<p><b>(2)</b> Omdat \(A^{(k-1)}\) commuteert met \(p^{(k)}(A^{(k-1)})\): \(\mathcal{K}_j(A^{(k-1)},p^{(k)}(A^{(k-1)})e_1)=p^{(k)}(A^{(k-1)})\,\mathcal{K}_j(A^{(k-1)},e_1)\).</p>
<p><b>(3)</b> Voor een Hessenberg-matrix met niet-nul subdiagonaal schuift elke vermenigvuldiging één plaats naar beneden: \(\mathcal{K}_j(A^{(k-1)},e_1)=\langle e_1,\dots,e_j\rangle\).</p>`));
    add(root, tex`<div class="prose"><p>Na \(k\) stappen is \(A^{(k)}=\widehat Q^{(k)*}A^{(0)}\widehat Q^{(k)}\) met \(\widehat Q^{(k)}=Q^{(1)}\cdots Q^{(k)}\), en herhaald toepassen van de stelling geeft</p>
$$\langle\hat q_1^{(k)},\dots,\hat q_j^{(k)}\rangle=p^{(k)}(A^{(0)})\cdots p^{(2)}(A^{(0)})\,p^{(1)}(A^{(0)})\langle e_1,\dots,e_j\rangle.$$
<p>Vergelijk met (9.16): het QR-algoritme voert <b>impliciet deelruimte-iteratie uit op heel \(\mathbb{C}^m\)</b>, met verschuivingen die per stap mogen veranderen. Zijn de verschuivingen goed, dan wordt \(A^{(k)}\) snel blok-bovendriehoeks (Stelling 9.2.4) en splitst rechtsonder een blok af.</p>
<p><b>Keuze van de verschuivingen:</b> de eigenwaarden van het \(\ell\times\ell\) blok rechtsonder. Bijna geconvergeerd betekent bijna blokdriehoeks, dus dat blok bevat goede schattingen, die elke stap beter worden. Ook zonder goede beginschattingen leidt deze keuze voor \(\ell=1\) of \(2\) bijna altijd tot afsplitsen.</p></div>`);
    const alg = ui.algo('Algoritme 9 · afsplitsen van eigenwaarden', ['input Hessenberg-matrix A⁽⁰⁾, ℓ < m, tolerantie ε > 0', 'for k = 1, 2, … do', '    bepaal A⁽ᵏ⁾ = [aᵢⱼ] uit A⁽ᵏ⁻¹⁾ via één QR-stap', '    if |a₂₁| < ε‖A‖F ∨ |a₃₂| < ε‖A‖F ∨ … ∨ |aₘ,ₘ₋₁| < ε‖A‖F then', '        break', '    end if', 'end for']);
    root.appendChild(alg); alg.highlight(4);
    add(root, tex`<p class="prose">Regel 4 test <em>alle</em> subdiagonaalelementen, omdat het afgesplitste blok in de praktijk ook kleiner of groter dan \(\ell\times\ell\) kan zijn. Na het afsplitsen: blokken van grootte \(\le\ell\) rechtstreeks oplossen, grotere blokken recursief opnieuw met Algoritme 9.</p>`);
    const d = ui.demo(root, 'Voorbeelden 9.8 en 9.9', 'Het volledige algoritme');
    const c = add(d, '<div class="controls"></div>'), view = add(d, '<div></div>'), plot = add(d, '<div></div>'), holder = add(d, '<div></div>');
    let st, ex = '98', eps = 1e-14;
    const setup = () => {
      const M = ex === '98' ? H96 : A99, ell = ex === '98' ? 1 : 2;
      const run = LA.qrAlgorithm(M, ell, { eps });
      const frames = [{ type: 'start', H: LA.clone(M), block: [0, M.length - 1] }, ...run.log];
      if (st) st.remove();
      st = ui.stepper(holder, frames.length, i => {
        const f = frames[i];
        // gevonden eigenwaarden tot nu toe
        const found = [];
        frames.slice(0, i + 1).forEach(g => {
          if (g.type !== 'direct') return;
          const [lo, hi] = g.block, H = g.H;
          if (lo === hi) found.push({ re: H[lo][lo], im: 0 }); else LA.eig2(H[lo][lo], H[lo][hi], H[hi][lo], H[hi][hi]).forEach(z => found.push(z));
        });
        const doneRows = new Set(); frames.slice(0, i + 1).forEach(g => { if (g.type === 'direct') for (let r = g.block[0]; r <= g.block[1]; r++) doneRows.add(r); });
        const [lo, hi] = f.block;
        const cls = (r, cc, v) => {
          if (doneRows.has(r) && doneRows.has(cc) && r >= cc - 1 && Math.abs(r - cc) <= 1 && (r === cc || g2(r, cc))) return 'done';
          if (r === cc + 1 && Math.abs(v) > 0 && Math.abs(v) < 1e-6) return 'tiny';
          if (r >= lo && r <= hi && cc >= lo && cc <= hi) return v === 0 ? 'zero blk' : 'blk';
          return v === 0 ? 'zero' : 'dim';
        };
        const g2 = (r, cc) => frames.slice(0, i + 1).some(g => g.type === 'direct' && r >= g.block[0] && r <= g.block[1] && cc >= g.block[0] && cc <= g.block[1]);
        let note;
        if (f.type === 'start') note = `Start met de Hessenberg-matrix, ℓ = ${ex === '98' ? 1 : 2}. Omkaderd: het actieve blok.`;
        else if (f.type === 'iter') note = `Iteratie ${f.it} op het blok rijen/kolommen ${lo + 1}–${hi + 1}.`;
        else if (f.type === 'split') note = `Afsplitsen: |a${f.at + 1},${f.at}| = ${Math.abs(f.value).toExponential(2)} < ε‖A‖F. Het probleem valt uiteen in twee blokken.`;
        else note = `Blok ${lo + 1}–${hi + 1} is klein genoeg: eigenwaarde(n) rechtstreeks berekend.`;
        view.innerHTML = `<p style="margin-top:0"><b>${note}</b></p>${ui.matrix(f.H, { d: 4, mode: 'auto', cls })}
          <div class="readout" style="margin-top:10px"><span class="chip warn"><b>gevonden eigenwaarden</b>${found.length ? found.map(z => fmtC(z, 4)).join(' · ') : '–'}</span></div>`;
        // grafiek: |laatste subdiagonaal van actief blok| per iteratie
        const its = frames.slice(1, i + 1).filter(g => g.type === 'iter');
        const series = []; const byBlock = {};
        its.forEach(g => { const key = g.block.join('-'); (byBlock[key] = byBlock[key] || []).push([g.it, Math.max(...g.sub.slice(-1).map(Math.abs), 1e-30)]); });
        const cols = ['var(--accent)', 'var(--warm)', 'var(--ok)', 'var(--hot)'];
        Object.entries(byBlock).forEach(([kk, pts], j) => series.push({ pts, marker: true, color: cols[j % 4], label: `blok ${kk.split('-').map(v => +v + 1).join('–')}: laatste subdiagonaalelement` }));
        plot.innerHTML = its.length ? ui.plot({ x: [0, Math.max(6, run.log.filter(g => g.type === 'iter').length)], y: [1e-32, 100], ylog: true, xlabel: 'iteratie', ylabel: '|a(m,m−1)|', height: 230, series }) : '';
      }, { speed: 900 });
    };
    ui.select(c, 'Voorbeeld', [{ v: '98', t: 'Voorbeeld 9.8: matrix 9.14, ℓ = 1' }, { v: '99', t: 'Voorbeeld 9.9: 5×5, ℓ = 2' }], v => { ex = v; setup(); });
    ui.select(c, 'ε', [{ v: 1e-14, t: '10⁻¹⁴' }, { v: 1e-10, t: '10⁻¹⁰' }, { v: 1e-6, t: '10⁻⁶' }], v => { eps = +v; setup(); }, 1e-14);
    setup();
    ui.info(d, 'Voorbeeld 9.8: het element (4,3) doorloopt 3.19e−1, 2.73e−1, −8.94e−3, 3.56e−5, −6.50e−10, 1.95e−19, exact zoals in de cursus. Het aantal nullen verdubbelt per stap: kwadratische convergentie. Eindresultaat {1, 2, 3, 5}. Voorbeeld 9.9 geeft {4, −1 ± i, 2 ± 3i}; hoeveel iteraties er nodig zijn hangt van ε af.');
    add(root, tex`<h2>Waarom niet altijd ℓ = 1?</h2><div class="prose"><ul>
<li>Een reële niet-symmetrische matrix kan <b>complex toegevoegde paren</b> eigenwaarden hebben.</li>
<li>Met \(\ell=1\) is de verschuiving een reëel getal, dat een complexe eigenwaarde nooit goed benadert: zo'n eigenwaarde splitst niet snel af.</li>
<li>Een complexe verschuiving lost dat op, maar dan moet alles in complexe aritmetiek, en je buit de symmetrie van het spectrum rond de reële as niet uit.</li>
<li><b>Beter:</b> \(\ell=2\). Je splitst een \(2\times2\) blok af, met ofwel twee reële eigenwaarden, ofwel een complex toegevoegd paar.</li></ul>
<p>In Voorbeeld 9.9 splitst de eerste keer toch maar <em>één</em> eigenwaarde (4) af, ondanks \(\ell=2\). De twee verschuivingen zijn eigenwaarden van een reëel \(2\times2\) blok: beide reëel of een complex paar. \(A\) heeft maar één reële eigenwaarde, dus twee reële verschuivingen kunnen nooit twee eigenwaarden tegelijk goed benaderen.</p></div>`);
    add(root, B('opmerking', '9.4', tex`<p>Stelling 9.2.5 vereist dat alle subdiagonaalelementen van \(A^{(k)}\) niet nul zijn. Is dat niet zo, dan is \(A^{(k)}\) al blokdriehoeks en splits je meteen op.</p>`));
    add(root, tex`<h2>Slotbeschouwingen</h2><div class="prose"><ul>
<li><b>Rekenkost:</b> één iteratie kost \(\sim6(\ell+1)m^2\) bewerkingen, tegenover \(\sim\frac{10}{3}m^3\) voor de Hessenberg-reductie. Er zijn weinig iteraties per eigenwaarde nodig en de blokken worden kleiner. In de praktijk gedraagt het algoritme zich als een <b>directe methode met kost \(\mathcal{O}(m^3)\)</b>, hoewel het een iteratieve component heeft.</li>
<li><b>Eigenvectoren:</b> eens (blok-)bovendriehoeks, vind je de eigenvectoren efficiënt (de eigenvectormatrix is dan ook bovendriehoeks), en pas je alle orthogonale transformaties in omgekeerde volgorde toe. Dan volstaat het niet Algoritme 9 enkel op een deelmatrix uit te voeren: de transformatie moet op de volledige matrix gebeuren, inclusief de niet-diagonale blokken.</li></ul></div>`);
    ui.quiz(root, { q: 'In Voorbeeld 9.8 gaat het subdiagonaalelement van \\(3.6\\cdot10^{-5}\\) naar \\(6.5\\cdot10^{-10}\\) naar \\(1.9\\cdot10^{-19}\\). Welke convergentie is dat?',
      opts: ['Lineair', 'Kwadratisch', 'Kubisch'], correct: 1,
      why: 'De exponent verdubbelt ongeveer per stap: \\(\\varepsilon_{k+1}\\approx C\\varepsilon_k^2\\). (Voor symmetrische matrices is de convergentie met deze verschuiving zelfs kubisch, maar dat is buiten de leerstof.)' });
  },
});
