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
    add(root, B('stelling', '9.2.5', tex`<p>Zij Hessenberg-matrices \(A^{(k)},A^{(k-1)}\) en unitaire \(Q^{(k)}\) die voldoen aan (9.18), met eerste kolom van \(Q^{(k)}\) gelijk aan \(p^{(k)}(A^{(k-1)})e_1\), en alle subdiagonaalelementen van \(A^{(k)}\) verschillend van nul. Dan</p>$$\begin{aligned}&\langle q_1^{(k)},\dots,q_j^{(k)}\rangle\\&=p^{(k)}(A^{(k-1)})\langle e_1,\dots,e_j\rangle\end{aligned}$$<p>voor alle \(j\).</p>`, 'relatie met deelruimte-iteratie'));
    add(root, P(tex`<p><b>(1)</b> \(A^{(k-1)}Q^{(k)}=Q^{(k)}A^{(k)}\) met \(A^{(k)}\) Hessenberg (niet-nul subdiagonaal) is een volledige Arnoldi-recursie voor \(A^{(k-1)}\) met startvector \(q_1^{(k)}\). Dus \(\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\mathcal{K}_j(A^{(k-1)},q_1^{(k)})\).</p>
<p><b>(2)</b> Omdat \(A^{(k-1)}\) commuteert met \(p^{(k)}(A^{(k-1)})\): \(\mathcal{K}_j(A^{(k-1)},p^{(k)}(A^{(k-1)})e_1)=p^{(k)}(A^{(k-1)})\,\mathcal{K}_j(A^{(k-1)},e_1)\).</p>
<p><b>(3)</b> Voor een Hessenberg-matrix met niet-nul subdiagonaal schuift elke vermenigvuldiging één plaats naar beneden: \(\mathcal{K}_j(A^{(k-1)},e_1)=\langle e_1,\dots,e_j\rangle\).</p>`));
    add(root, tex`<div class="prose"><p>Na \(k\) stappen is \(A^{(k)}=\widehat Q^{(k)*}A^{(0)}\widehat Q^{(k)}\) met \(\widehat Q^{(k)}=Q^{(1)}\cdots Q^{(k)}\), en herhaald toepassen van de stelling geeft</p>
$$\begin{aligned}&\langle\hat q_1^{(k)},\dots,\hat q_j^{(k)}\rangle\\&\quad=p^{(k)}(A^{(0)})\cdots p^{(1)}(A^{(0)})\,\langle e_1,\dots,e_j\rangle.\end{aligned}$$
<p>Vergelijk met (9.16): het QR-algoritme voert <b>impliciet deelruimte-iteratie uit op heel \(\mathbb{C}^m\)</b>, met verschuivingen die per stap mogen veranderen. Zijn de verschuivingen goed, dan wordt \(A^{(k)}\) snel blok-bovendriehoeks (Stelling 9.2.4) en splitst rechtsonder een blok af.</p>
<p><b>Keuze van de verschuivingen:</b> de eigenwaarden van het \(\ell\times\ell\) blok rechtsonder. Bijna geconvergeerd betekent bijna blokdriehoeks, dus dat blok bevat goede schattingen, die elke stap beter worden. Ook zonder goede beginschattingen leidt deze keuze voor \(\ell=1\) of \(2\) bijna altijd tot afsplitsen.</p></div>`);
    add(root, tex`<div class="prose"><h2>Waarom gaat precies \(a_{m,m-1}\) naar nul?</h2>
<p>Neem \(j=m-\ell\): de ruimte van de eerste \(m-\ell\) kolommen convergeert naar een invariante deelruimte. Volgens Stelling 9.2.4 wordt het blok linksonder van \(A^{(k)}\) dan nul. Omdat de matrix Hessenberg is, staat er in dat blok maar één element dat niet al nul is: \(a_{m-\ell+1,m-\ell}\). Voor \(\ell=1\) is dat \(a_{m,m-1}\), het element dat je in de demo hieronder ziet dalen.</p>
<h2>Waarom is de convergentie kwadratisch?</h2>
<p>De factor per stap is \(|p(\lambda_m)/p(\lambda_{m-1})|\), en dat is \(|\lambda_m-\rho|/|\lambda_{m-1}-\rho|\). Met \(\rho=a_{mm}\) wordt de schatting elke stap beter, dus ook de factor wordt elke stap kleiner. Concreet voor een \(2\times2\) blok:</p>
$$\begin{bmatrix}a&b\\\varepsilon&d\end{bmatrix},\quad\rho=d\quad\Longrightarrow$$ $$|\varepsilon_{\text{nieuw}}|\approx\frac{|b|}{(a-d)^2}\,\varepsilon^2 .$$
<p>De fout wordt dus <b>gekwadrateerd</b>: het aantal juiste cijfers verdubbelt per stap. Numerieke controle met \(a=3\), \(b=1\), \(d=1\): \(\varepsilon=10^{-1}\) geeft \(2.49\cdot10^{-3}\) en \(\varepsilon=10^{-2}\) geeft \(2.50\cdot10^{-5}\), precies \(\varepsilon^2/4\). Voor een symmetrische matrix is de convergentie zelfs kubisch (buiten de leerstof).</p>
<p><b>Waarom vergelijken met \(\varepsilon\|A\|_F\)?</b> Een element zo klein als de afrondingsfout op de matrix verandert de eigenwaarden niet merkbaar, dus mag je het nul maken.</p></div>`);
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
    add(root, B('samenvatting', ': de truc van ℓ = 2', tex`<p>Neem als verschuivingen de twee eigenwaarden \(\rho_1,\rho_2\) van het \(2\times2\) blok rechtsonder. Zijn ze complex, dan zijn ze elkaars toegevoegde, en dan heeft</p>
$$\begin{aligned}p(z)&=(z-\rho_1)(z-\rho_2)\\&=z^2-sz+t,\end{aligned}$$
<p>met \(s=\rho_1+\rho_2\) (het spoor van het blok) en \(t=\rho_1\rho_2\) (de determinant van het blok), <b>reële</b> coëfficiënten. Dan is ook \(x=p(A)e_1\) reëel en hoef je nooit complex te rekenen. Voor een Hessenberg-matrix heeft \(x\) maar drie niet-nul componenten:</p>
$$\begin{aligned}x_1&=h_{11}^2+h_{12}h_{21}-sh_{11}+t,\\x_2&=h_{21}(h_{11}+h_{22}-s),\\x_3&=h_{21}h_{32}.\end{aligned}$$`));
    add(root, B('voorbeeld', ': ℓ = 1 faalt, ℓ = 2 werkt', tex`$$H=\begin{bmatrix}2&1&1\\1&1&-2\\0&1&1\end{bmatrix},\qquad\lambda\in\{2.5747,\ \ 0.7126\pm1.3500\,i\}.$$
<h4>De eerste kolom voor \(\ell=2\) met de hand</h4>
<p>Het blok rechtsonder is \(\begin{bmatrix}1&-2\\1&1\end{bmatrix}\), met \(s=1+1=2\) en \(t=1\cdot1-(-2)\cdot1=3\) (eigenwaarden \(1\pm\sqrt2\,i\), complex). Invullen:</p>
$$\begin{aligned}x_1&=2^2+1\cdot1-2\cdot2+3=4,\\x_2&=1\cdot(2+1-2)=1,\\x_3&=1\cdot1=1,\end{aligned}$$
<p>dus \(x=[4\ \ 1\ \ 1]^T\), volledig reëel. Controle: \(He_1=[2\ 1\ 0]^T\), \(H^2e_1=H[2\ 1\ 0]^T=[5\ 3\ 1]^T\), en \(H^2e_1-2He_1+3e_1=[4\ 1\ 1]^T\). ✓</p>
<h4>Vergelijking van de subdiagonaal na elke stap</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>ℓ = 1: |a₂₁|</th><th>ℓ = 1: |a₃₂|</th><th>ℓ = 2: |a₂₁|</th><th>ℓ = 2: |a₃₂|</th></tr></thead><tbody>
<tr><td>1</td><td>0.866</td><td>1.414</td><td>1.7·10⁻¹</td><td>1.414</td></tr>
<tr><td>2</td><td>0.678</td><td>0.748</td><td>5.1·10⁻³</td><td>0.808</td></tr>
<tr><td>3</td><td>0.268</td><td>2.272</td><td>1.7·10⁻⁶</td><td>1.017</td></tr>
<tr><td>4</td><td>0.329</td><td>0.831</td><td>2.1·10⁻¹³</td><td>1.344</td></tr></tbody></table></div>
<p>Met \(\ell=1\) blijft alles schommelen: een reële verschuiving ligt even ver van \(0.7126+1.35i\) als van \(0.7126-1.35i\), dus de factor \(|p(\lambda_m)/p(\lambda_{m-1})|\) is 1. Met \(\ell=2\) gaat \(a_{21}\) kwadratisch naar nul. (Bij \(m=3\) en \(\ell=2\) is \(a_{m-\ell+1,m-\ell}=a_{21}\) het element dat naar nul moet.) Dan splitst het \(2\times2\) blok rechtsonder af, met eigenwaarden \(0.7126\pm1.3500\,i\), en blijft \(2.5747\) linksboven over.</p>`));
    add(root, B('voorbeeld', ': Voorbeeld 9.8, de volledige afsplitsing', tex`<p>Vervolg van Voorbeeld 9.7 (\(\ell=1\), \(\rho=a_{44}\)). Het element \((4,3)\) verloopt als</p>
$$\begin{gathered}3.19\cdot10^{-1},\quad 2.73\cdot10^{-1},\quad -8.9\cdot10^{-3},\\ 3.6\cdot10^{-5},\quad -6.5\cdot10^{-10},\quad \approx10^{-17\ldots-19}.\end{gathered}$$
<p>Kijk naar de exponenten vanaf de derde stap: \(-2,\ -5,\ -10,\ -19\). Ze verdubbelen ongeveer: kwadratische convergentie. (Het laatste getal is afrondingsruis; de cursus vindt \(1.9\cdot10^{-19}\), de demo iets anders. Beide zijn verwaarloosbaar.)</p>
<ol><li>Na 6 stappen: \(a_{44}=2.0000\) splitst af. Ga verder met het \(3\times3\) blok linksboven.</li>
<li>Na 4 stappen op dat blok: \(3.0000\) splitst af. Ga verder met het \(2\times2\) blok.</li>
<li>Na 1 stap op het \(2\times2\) blok is de subdiagonaal \(\approx10^{-15}\): de laatste twee eigenwaarden \(5\) en \(1\) staan op de diagonaal.</li></ol>
<p>Spectrum \(\{1,2,3,5\}\), in totaal \(6+4+1=11\) goedkope QR-stappen.</p>`));
    add(root, tex`<div class="prose"><h2>Het volledige algoritme in één overzicht</h2>
<p>Alle stukken van §9.2 samen. Zo ziet het algoritme eruit dat achter MATLAB's <span class="mono">eig</span> zit (voor een reële matrix, met \(\ell=2\)):</p></div>`);
    root.appendChild(ui.algo('Impliciet verschoven QR-algoritme met afsplitsen (schets)', [
      'H = Q₀* A Q₀                         (Householder, Algoritme 8: ~10/3 m³)',
      'n = m                                (actieve blokgrootte)',
      'while n > 2 do',
      '    kies ρ, ρ̄ = eigenwaarden van H(n−1:n, n−1:n)',
      '    x = (H² − sH + tI) e₁   met s = ρ+ρ̄, t = ρρ̄   (3 niet-nullen)',
      '    reflecteer met x, jaag de uitstulping weg      (O(n²))',
      '    if |h(n,n−1)| klein then n = n − 1             (1×1 blok af)',
      '    elseif |h(n−1,n−2)| klein then n = n − 2       (2×2 blok af)',
      'end while',
      'lees de eigenwaarden af uit de 1×1 en 2×2 diagonaalblokken',
    ]));
    add(root, B('opmerking', ': wanneer is een subdiagonaalelement "klein"?', tex`<p>In de praktijk zet je \(h_{j+1,j}\) op nul zodra</p>
$$|h_{j+1,j}|\le\varepsilon_{\text{mach}}\,\big(|h_{jj}|+|h_{j+1,j+1}|\big).$$
<p>Die fout is van dezelfde grootte als de afrondingsfouten die je toch al maakt, dus je verandert de eigenwaarden niet meer dan de rest van de berekening. Dit criterium staat niet letterlijk in de cursus, maar het is de gebruikelijke keuze. Ook een subdiagonaalelement <em>middenin</em> mag klein worden: dan valt de matrix in twee onafhankelijke Hessenberg-blokken uiteen, die je elk apart verder behandelt.</p>`));
    add(root, B('samenvatting', ': rekenkost van alle eigenwaarden', tex`<ul><li>Hessenberg-reductie: \(\sim\frac{10}{3}m^3\), één keer.</li>
<li>Eén impliciete QR-stap op een Hessenberg-matrix: \(\mathcal{O}(m^2)\) (bij een tridiagonale matrix zelfs \(\mathcal{O}(m)\)).</li>
<li>Door de kwadratische (of kubische) convergentie volstaan gemiddeld maar enkele stappen per eigenwaarde, dus \(\mathcal{O}(m)\) stappen in totaal.</li></ul>
<p>Samen is dat \(\mathcal{O}(m^3)\): even duur als een paar QR-factorisaties van \(A\). Zonder Hessenberg-vorm zou elke stap al \(\mathcal{O}(m^3)\) kosten.</p>`));
    add(root, tex`<h2>Slotbeschouwingen</h2><div class="prose"><ul>
<li><b>Rekenkost:</b> één iteratie kost \(\sim6(\ell+1)m^2\) bewerkingen, tegenover \(\sim\frac{10}{3}m^3\) voor de Hessenberg-reductie. Er zijn weinig iteraties per eigenwaarde nodig en de blokken worden kleiner. In de praktijk gedraagt het algoritme zich als een <b>directe methode met kost \(\mathcal{O}(m^3)\)</b>, hoewel het een iteratieve component heeft.</li>
<li><b>Eigenvectoren:</b> eens (blok-)bovendriehoeks, vind je de eigenvectoren efficiënt (de eigenvectormatrix is dan ook bovendriehoeks), en pas je alle orthogonale transformaties in omgekeerde volgorde toe. Dan volstaat het niet Algoritme 9 enkel op een deelmatrix uit te voeren: de transformatie moet op de volledige matrix gebeuren, inclusief de niet-diagonale blokken.</li></ul></div>`);
    ui.quiz(root, { q: 'In Voorbeeld 9.8 gaat het subdiagonaalelement van \\(3.6\\cdot10^{-5}\\) naar \\(6.5\\cdot10^{-10}\\) naar \\(1.9\\cdot10^{-19}\\). Welke convergentie is dat?',
      opts: ['Lineair', 'Kwadratisch', 'Kubisch'], correct: 1,
      why: 'De exponent verdubbelt ongeveer per stap: \\(\\varepsilon_{k+1}\\approx C\\varepsilon_k^2\\). (Voor symmetrische matrices is de convergentie met deze verschuiving zelfs kubisch, maar dat is buiten de leerstof.)' });
  },
});
