/* =====================================================================
   Hoofdstuk 9 · stap 8: Convergentie
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   8. Convergentie
   ================================================================= */
lessons.push({
  id: 'h9-convergentie', title: 'Waarom extreme eigenwaarden eerst?', lead: 'Twee stellingen verklaren het gedrag van Arnoldi: invariantie voor verschuivingen en een verband met veeltermbenadering.',
  build(root) {
    add(root, tex`<div class="prose"><ul>
<li><b>Kwalitatief lineair.</b> Uiteindelijk neemt de fout van een Ritz-waarde per iteratie ongeveer met een constante factor af. Strikt genomen is dat geen lineaire convergentie: dat is een asymptotisch begrip, terwijl na \(m-1\) stappen de Krylov-ruimte gelijk wordt aan \(\mathbb{C}^m\) (of aan een \(A\)-invariante deelruimte) en de Ritz-waarden exact zijn. Voor grote matrices bereik je echter voor enkele Ritz-waarden convergentie tot op machineprecisie na \(k\ll m\) stappen.</li>
<li><b>Extreme eigenwaarden eerst:</b> goed gescheiden eigenwaarden aan de <em>rand</em> van het spectrum. Let op: aan de rand is niet hetzelfde als grootste in modulus.</li></ul></div>`);
    add(root, B('stelling', '9.1.2', tex`<p>Als Arnoldi op \((A,b)\) in iteratie \(k\) Ritz-waarden \(\{r_1^{(k)},\dots,r_k^{(k)}\}\) geeft, dan geeft Arnoldi op \((A-\sigma I,b)\), \(\sigma\in\mathbb{C}\), de verschoven Ritz-waarden \(\{r_1^{(k)}-\sigma,\dots,r_k^{(k)}-\sigma\}\).</p>`, 'invariantie voor verschuivingen'));
    add(root, P(tex`<p>Trek \(\sigma Q_k\) af van beide kanten van (9.8): \((A-\sigma I)Q_k=Q_k(H_k-\sigma I)+q_{k+1}e_k^Th_{k+1,k}\). Dat is een Arnoldi-recursie voor \((A-\sigma I,b)\) met Hessenberg-matrix \(H_k-\sigma I\). Geometrisch: \(\mathcal{K}_k(A-\sigma I,b)=\mathcal{K}_k(A,b)\) voor alle \(k\). Arnoldi ziet enkel de ruimte, niet waar de oorsprong ligt.</p>`));
    add(root, tex`<h2>Voorbeeld 9.4</h2><p class="prose">Een reële symmetrische matrix met eigenwaarden in \([\lambda_{\min},\lambda_{\max}]\), \(0 \lt \lambda_{\min} \lt \lambda_{\max}\). Arnoldi veralgemeent de methode van de machten, dus \(\lambda_{\max}\) wordt snel gevonden. Maar \(A-\sigma I\) met \(\sigma=\lambda_{\max}\) heeft als grootste eigenwaarde in modulus \(\lambda_{\min}-\sigma\), dus volgens dezelfde redenering (en Stelling 9.1.2) wordt ook \(\lambda_{\min}\) snel gevonden. Arnoldi maakt geen onderscheid tussen beide uiteinden; de methode van de machten wel.</p>`);
    const d = ui.demo(root, 'Voorbeeld 9.4', 'Beide uiteinden tegelijk');
    { const m = 300, dd = Array.from({ length: m }, (_, i) => 1 + 9 * i / (m - 1)), r = rng(7), b = dd.map(() => r() - 0.5);
      const { H } = LA.arnoldi(diagOp(dd), b, 40);
      const emax = [], emin = [], epow = []; let x = LA.scale(b, 1 / LA.norm(b));
      for (let k = 1; k <= 40; k++) {
        const T = LA.zeros(k, k); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) T[i][j] = (H[i][j] + H[j][i]) / 2;
        const ev = LA.eigSym(T); emax.push([k, Math.max(10 - ev[k - 1], 1e-16)]); emin.push([k, Math.max(ev[0] - 1, 1e-16)]);
        x = diagOp(dd)(x); x = LA.scale(x, 1 / LA.norm(x)); epow.push([k, Math.max(10 - LA.dot(x, diagOp(dd)(x)), 1e-16)]);
      }
      add(d, ui.plot({ x: [1, 40], y: [1e-15, 10], ylog: true, xlabel: 'aantal matrix-vectorproducten k', ylabel: 'fout', height: 250,
        series: [{ pts: emax, marker: true, r: 2.5, label: 'Arnoldi: grootste Ritz-waarde → λmax = 10' }, { pts: emin, color: 'var(--warm)', marker: true, r: 2.5, label: 'Arnoldi: kleinste Ritz-waarde → λmin = 1' }, { pts: epow, color: 'var(--muted)', dash: '5 4', label: 'machten → λmax' }] }));
      ui.info(d, 'A = diag(300 eigenwaarden gelijk verdeeld in [1, 10]), willekeurige startvector. Arnoldi vindt beide uiteinden even snel; de methode van de machten vindt enkel λmax en veel trager.'); }
    add(root, B('stelling', '9.1.3', tex`<p>Veronderstel dat Arnoldi niet afbreekt. Dan is de karakteristieke veelterm van \(H_k\) de unieke minimizer van</p>$$\min_{p\in\mathcal{M}_k}\|p(A)b\|_2, \tag{9.10}$$<p>met \(\mathcal{M}_k\) de monische veeltermen van graad \(k\) (coëfficiënt van \(z^k\) gelijk aan 1).</p>`, 'relatie met veeltermbenadering'));
    add(root, P(tex`<p><b>Stap 1: kleinste kwadraten.</b> (Voor \(k=m\) is \(AQ_m=Q_mH_m\) met \(Q_m\) unitair; neem \(k \lt m\).) Voor \(p\in\mathcal{M}_k\) is \(p(A)b=A^kb+c_{k-1}A^{k-1}b+\dots+c_0b=A^kb-Q_ky\), met \(y\) uniek bepaald door \(p\), want \(\mathcal{R}(Q_k)=\langle b,\dots,A^{k-1}b\rangle\). Dus (9.10) is \(\min_y\|A^kb-Q_ky\|_2\), met unieke oplossing omdat \(Q_k\) volle kolomrang heeft.</p>
<p><b>Stap 2.</b> Zij \(\hat p\) de karakteristieke veelterm van \(H_k\) en \(\hat p(A)b=A^kb-Q_k\hat y\). Cayley–Hamilton: \(\hat p(H_k)=0\). Daaruit volgt</p>$$Q_k^*Q_m\,\hat p(H_m)\,Q_m^*b=0, \tag{9.11}$$
<p>want \(Q_m^*b\) is een veelvoud van \(e_1\), \(Q_k^*Q_m=[I_k\ 0]\) neemt de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_m)\), en door de Hessenberg-structuur zijn die gelijk aan die van \(\hat p(H_k)=0\). Met \(Q_m\hat p(H_m)Q_m^*=\hat p(A)\) wordt dit \(Q_k^*(A^kb-Q_k\hat y)=0\).</p>
<p><b>Stap 3.</b> Het residu staat loodrecht op \(\mathcal{R}(Q_k)\), dus volgens Stelling 2.4.1 is \(\hat y\) de kleinste-kwadratenoplossing.</p>`));
    add(root, tex`<div class="prose"><p>Met (9.3) wordt (9.10)</p>$$\min_{p\in\mathcal{M}_k}\Big\|X\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big)X^{-1}b\Big\|_2. \tag{9.12}$$
<p>De Ritz-waarden zijn dus de nulpunten van de monische veelterm die \(|p(\lambda_i)|\) zo klein mogelijk maakt over <em>alle</em> eigenwaarden: ze moeten het spectrum zo goed mogelijk afdekken.</p></div>`);
    add(root, B('intuitie', ': waarom de rand eerst?', tex`<p>Een geïsoleerde eigenwaarde aan de rand kan je enkel klein maken door er een nulpunt <em>vlak bij</em> te leggen; daarbuiten groeit een monische veelterm snel. Voor een dichte cluster volstaat het nulpunten verspreid over de cluster te leggen (zoals Chebyshev-punten).</p>`));
    add(root, tex`<div class="prose"><p><b>Hoe lees je (9.12) concreet?</b> Schrijf \(b=\sum_ic_ix_i\). Dan is \(p(A)b=\sum_ic_i\,p(\lambda_i)\,x_i\). Voor een symmetrische \(A\) zijn de \(x_i\) orthonormaal, en dan wordt de te minimaliseren grootheid</p>
$$\|p(A)b\|_2^2=\sum_{i=1}^m|c_i|^2\,|p(\lambda_i)|^2 .$$
<p>Arnoldi heeft dus een "budget" van \(k\) nulpunten (de Ritz-waarden) en verdeelt die zo dat \(|p|\) op <em>alle</em> eigenwaarden tegelijk zo klein mogelijk is, gewogen met \(|c_i|^2\).</p></div>`);
    add(root, B('voorbeeld', ': het veeltermbeeld in het handvoorbeeld', tex`<p>Voor \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\) en \(k=2\) vonden we \(H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix}\). De karakteristieke veelterm is</p>
$$p(z)=(z-2.5)^2-\tfrac54=z^2-5z+5,$$
<p>met als nulpunten \(2.5\pm\tfrac{\sqrt5}{2}\): de Ritz-waarden.</p>
<p>Omdat \(A\) diagonaal is en \(b\) uit enen bestaat, is \(p(A)b=[p(1)\ \ p(2)\ \ p(3)\ \ p(4)]^T\), dus \(p(A)b=[1\ \ {-1}\ \ {-1}\ \ 1]^T\), met \(\|p(A)b\|_2=2\).</p>
<p><b>Is dit echt het minimum?</b> Elke andere monische veelterm van graad 2 is \(p(z)+\alpha z+\beta\). Het minimum van \(\|p(A)b+\alpha Ab+\beta b\|_2\) wordt bereikt als \(p(A)b\) loodrecht staat op \(b\) en op \(Ab\) (kleinste kwadraten). Controle:</p>
$$\begin{aligned}b^Tp(A)b&=1-1-1+1=0,\\(Ab)^Tp(A)b&=1\cdot1+2\cdot(-1)+3\cdot(-1)+4\cdot1=0.\ \checkmark\end{aligned}$$
<p>Ter vergelijking: met de nulpunten op twee eigenwaarden, bijvoorbeeld \(p(z)=(z-1)(z-4)\), krijg je \(p(A)b=[0\ \ {-2}\ \ {-2}\ \ 0]^T\) met norm \(2\sqrt2\approx2.83\), groter dan 2. Twee nulpunten kunnen vier eigenwaarden niet raken, en dan is het beter ze <em>tussen</em> de eigenwaarden te leggen.</p>
<p>Bovendien is \(p(A)b\) evenredig met \(q_3=\tfrac12[1\ {-1}\ {-1}\ 1]^T\). Dat is geen toeval: \(q_{k+1}\) is altijd evenredig met \(p_k(A)b\), met \(p_k\) de karakteristieke veelterm van \(H_k\).</p>`));
    add(root, '<h2>Voorbeeld 9.5 en Figuur 9.1</h2>');
    const d2 = ui.demo(root, 'Figuur 9.1, interactief', 'De karakteristieke veelterm van H_k');
    ui.info(d2, 'Oker: de Ritz-waarden. Bij k = 10 en bereik ±10 krijg je Figuur 9.1 uit de cursus: één nulpunt bij 2.5, één bij 3, en acht verspreid over [0, 2] zodat |p| daar uniform klein is. Zet het bereik op ±0.1 om dat te zien.');
    const R = getRitz93(), c = add(d2, '<div class="controls"></div>'), out = add(d2, '<div></div>');
    let k = 10, yr = 10;
    const draw = () => {
      const a = R.alpha.slice(0, k), bb = R.beta.slice(0, k - 1), pts = [];
      for (let i = 0; i <= 500; i++) { const z = 3.1 * i / 500; pts.push([z, Math.max(-yr * 1.2, Math.min(yr * 1.2, LA.charPolyTri(a, bb, z)))]); }
      const rz = R.sets[k];
      const normP = roots => { let s = 0; D93.forEach(lam => { let p = 1; roots.forEach(r2 => { p *= lam - r2; }); s += p * p; }); return Math.sqrt(s); };
      const equi = Array.from({ length: k }, (_, i) => 3 * (i + 0.5) / k);
      out.innerHTML = ui.plot({ x: [0, 3.1], y: [-yr, yr], xlabel: 'z', ylabel: `p${k}(z)`, height: 260,
        series: [{ pts, width: 2.2 }, { pts: rz.map(r2 => [r2, 0]), noLine: true, marker: true, color: 'var(--warm)', r: 4.5 }] })
        + `<div class="readout"><span class="chip good"><b>‖p(A)b‖₂, p = kar. veelterm van H${k}</b>${normP(rz).toExponential(3)}</span><span class="chip"><b>ter vergelijking: gelijk verspreide nulpunten</b>${normP(equi).toExponential(3)}</span></div>`;
    };
    ui.slider(c, { label: 'k', min: 2, max: 20, step: 1, value: 10 }, v => { k = v; draw(); });
    ui.select(c, 'bereik y', [{ v: 10, t: '±10' }, { v: 0.1, t: '±0.1' }, { v: 0.001, t: '±0.001' }], v => { yr = +v; draw(); });
    draw();
    add(root, tex`<p class="prose">Na \(k=10\) stappen in Voorbeeld 9.3 liggen de Ritz-waarden op 0.027, 0.161, 0.389, 0.690, 1.035, 1.388, 1.709, 1.940 (gespreid over de cluster, dichter bij de randen, zoals Chebyshev-punten uit hoofdstuk 4), \(2.4996\) en \(3.0000\).</p>`);
    add(root, B('samenvatting', ': wat bepaalt hoe snel een Ritz-waarde convergeert?', tex`<ol>
<li><b>Ligging:</b> aan de rand van het spectrum (in \(\mathbb{C}\): aan de rand van de "wolk" eigenwaarden), niet in het midden.</li>
<li><b>Scheiding:</b> een grote afstand tot de dichtstbijzijnde andere eigenwaarde, relatief ten opzichte van de breedte van het spectrum. Een eigenwaarde in een dichte cluster convergeert pas als \(k\) in de buurt komt van het aantal eigenwaarden in die cluster.</li>
<li><b>Startvector:</b> is de component \(c_i\) van \(b\) langs \(x_i\) klein, dan duurt het langer; is ze nul, dan vindt Arnoldi \(\lambda_i\) in exacte rekenkunde nooit (zie de volgende stap). Kies \(b\) daarom willekeurig.</li>
<li><b>Niet-symmetrische matrices:</b> hetzelfde intuïtieve beeld, maar Ritz-waarden kunnen complex zijn en hoeven niet netjes van één kant te naderen.</li></ol>`));
    ui.quiz(root, { q: 'Een symmetrische matrix heeft eigenwaarden \\(-8\\), een cluster in \\([0,1]\\), en \\(5\\). Welke vindt Arnoldi het eerst?',
      opts: ['Enkel \\(-8\\), want die is het grootst in modulus.', '\\(-8\\) en \\(5\\): beide liggen geïsoleerd aan de rand van het spectrum.', 'De eigenwaarden in de cluster, want daar liggen er het meest.'], correct: 1,
      why: 'Arnoldi zoekt extreme, goed gescheiden eigenwaarden aan de rand van het spectrum. Door Stelling 9.1.2 maakt het teken of de modulus niet uit, enkel de ligging ten opzichte van de rest.' });
  },
});
