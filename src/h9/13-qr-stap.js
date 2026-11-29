/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén QR-stap: bulge chasing
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   13. Eén QR-stap: bulge chasing
   ================================================================= */
lessons.push({
  id: 'h9-qr-stap', title: 'Eén stap van het impliciet verschoven QR-algoritme', lead: 'Maak een uitstulping, en jaag ze langs de diagonaal naar buiten.',
  build(root) {
    add(root, tex`<div class="prose"><p>De cursus geeft meteen de <em>impliciete</em> stap. Die is veel makkelijker te begrijpen als je eerst de <em>expliciete</em> versie kent, die wiskundig hetzelfde resultaat geeft.</p>
<h2>Eerst: de expliciet verschoven QR-stap \((\ell=1)\)</h2>
<p>Gegeven \(A^{(k-1)}\) en een verschuiving \(\rho\):</p>
$$A^{(k-1)}-\rho I=QR,\qquad A^{(k)}=RQ+\rho I .$$
<ul><li><b>Gelijkvormig:</b> \(R=Q^*(A^{(k-1)}-\rho I)\), dus \(RQ+\rho I=Q^*A^{(k-1)}Q-\rho Q^*Q+\rho I\), en dat is \(Q^*A^{(k-1)}Q\).</li>
<li><b>Eerste kolom van \(Q\):</b> uit \((A^{(k-1)}-\rho I)e_1=QRe_1=r_{11}\,q_1\) volgt dat \(q_1\) evenredig is met \(p(A^{(k-1)})e_1\), met \(p(z)=z-\rho\).</li>
<li><b>Hessenberg blijft Hessenberg:</b> kolom \(j\) van \(Q\) is een combinatie van de eerste \(j\) kolommen van de Hessenberg-matrix \(A^{(k-1)}-\rho I\), dus \(Q\) is Hessenberg. En bovendriehoeks maal Hessenberg \((RQ)\) is weer Hessenberg.</li></ul></div>`);
    add(root, B('voorbeeld', ': één QR-stap op een 2×2 matrix, met en zonder verschuiving', tex`<p>\(A=\begin{bmatrix}3&1\\1&1\end{bmatrix}\), met eigenwaarden \(2\pm\sqrt2\approx3.4142\) en \(0.5858\).</p>
<h4>Zonder verschuiving</h4>
<p>Kolom 1 heeft lengte \(\sqrt{3^2+1^2}=\sqrt{10}\). Gram-Schmidt geeft</p>
$$Q=\frac{1}{\sqrt{10}}\begin{bmatrix}3&-1\\1&3\end{bmatrix},\qquad R=Q^TA=\begin{bmatrix}\sqrt{10}&4/\sqrt{10}\\0&\sqrt{10}/5\end{bmatrix},$$
$$A_1=RQ=\begin{bmatrix}17/5&1/5\\1/5&3/5\end{bmatrix}.$$
<p>Het subdiagonaalelement daalt van \(1\) naar \(1/5=0.2\), ongeveer de factor \(\lambda_2/\lambda_1=0.17\).</p>
<h4>Met verschuiving \(\rho=1/2\)</h4>
<p>Nu factoriseer je \(A-\tfrac12I=\begin{bmatrix}2.5&1\\1&0.5\end{bmatrix}=QR\) en bereken je \(RQ+\tfrac12I\):</p>
$$A_1=\begin{bmatrix}99/29&1/29\\1/29&17/29\end{bmatrix}\approx\begin{bmatrix}3.4138&0.0345\\0.0345&0.5862\end{bmatrix}.$$
<p>Het subdiagonaalelement daalt van \(1\) naar \(1/29\approx0.034\): zes keer beter dan zonder verschuiving, omdat \(\rho=0.5\) dicht bij \(0.5858\) ligt. De diagonaal zit al dicht bij de eigenwaarden. (Afhankelijk van de tekenconventie van de QR-factorisatie kan het teken van de buitendiagonaal verschillen.)</p>`));
    add(root, B('stelling', ': de stelling van de impliciete Q (informeel)', tex`<p>Als \(Q^*AQ=H\) een Hessenberg-matrix is met alle subdiagonaalelementen verschillend van nul, dan liggen \(Q\) en \(H\) (op tekens van de kolommen na) volledig vast door de <b>eerste kolom</b> van \(Q\).</p>`, 'niet letterlijk in de cursus, maar het verklaart waarom de cursus zo werkt'));
    add(root, tex`<div class="prose"><p><b>Waarom?</b> Lees \(AQ=QH\) kolom per kolom: \(Aq_j=h_{1j}q_1+\dots+h_{j+1,j}q_{j+1}\). Dat is precies de Arnoldi-recursie (9.8), en Arnoldi met startvector \(q_1\) bepaalt alle volgende \(q_j\) en \(h_{ij}\) eenduidig.</p>
<p><b>Gevolg.</b> Om de QR-stap uit te voeren, volstaat het een orthogonale \(Q\) te vinden met (1) de juiste eerste kolom, evenredig met \(p(A^{(k-1)})e_1\), en (2) een Hessenberg-matrix \(Q^*A^{(k-1)}Q\) als resultaat. <em>Hoe</em> je die \(Q\) bouwt, maakt niet uit. Dat is precies wat de impliciete stap doet, zonder ooit \(\rho I\) af te trekken of (bij complexe verschuivingen) complex te rekenen.</p>
<h2>De impliciete stap</h2></div>`);
    add(root, tex`<div class="prose"><p>Gegeven: Hessenberg-matrix \(A^{(k-1)}\). Gevraagd: een gelijkvormige Hessenberg-matrix \(A^{(k)}\).</p><ol>
<li><b>Verschuivingen</b> \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\) en \(p^{(k)}(z)=\prod(z-\rho_i^{(k)})\).</li>
<li><b>De vector</b> \(x=\gamma\,p^{(k)}(A^{(k-1)})e_1\) met \(\|x\|_2=1\). Goedkoop: door de Hessenberg-structuur zijn enkel de eerste \(\ell+1\) elementen niet nul \((\tilde x)\).</li>
<li><b>Eerste Householder</b> \(Q_{1,\ell+1}\) met \(Q_{1,\ell+1}^*\tilde x=e_1\), ingebed in \(Q_1\). Bereken \(Q_1^*A^{(k-1)}Q_1\): dat verstoort de Hessenberg-vorm met een <b>uitstulping (bulge)</b>.</li>
<li><b>Bulge chasing:</b> \(Q_2=Q_{2,\ell+2}Q_{3,\ell+3}\cdots Q_{m-1,m}\) (tweede index hoogstens \(m\)) herstelt kolom per kolom de Hessenberg-vorm. Elke reflectie duwt de bulge één plaats verder. \(Q_2\) raakt de eerste rij niet: \(Q_2e_1=e_1\).</li></ol></div>`);
    const d = ui.demo(root, 'Voorbeeld 9.7', 'Bulge chasing');
    ui.info(d, 'Rood: de bulge (niet-nul elementen onder de subdiagonaal). Blauw: elementen die in deze stap veranderd zijn. De eerste kolom van Q<sup>(1)</sup> is ±x. De tekens kunnen verschillen van de cursus door een andere tekenconventie bij de reflecties; de matrices zijn dezelfde op tekens van rijen en kolommen na.');
    const c = add(d, '<div class="controls"></div>'), view = add(d, '<div></div>'), holder = add(d, '<div></div>');
    let res, st;
    const setup = (which) => {
      const M = which === '99' ? A99 : H96, ell = which === '2' || which === '99' ? 2 : 1;
      res = LA.implicitQRStep(M, 0, M.length - 1, ell);
      if (st) st.remove();
      st = ui.stepper(holder, res.frames.length, i => {
        const f = res.frames[i], prev = res.frames[Math.max(0, i - 1)].H;
        const cls = (r, cc, v) => {
          if (r > cc + 1 && Math.abs(v) > 1e-12) return 'bulge';
          if (i > 0 && Math.abs(v - prev[r][cc]) > 1e-10) return 'chg';
          return '';
        };
        const shifts = res.shift.shifts.map(z => fmtC(z, 6)).join(' en ');
        let note;
        if (i === 0) note = `Start: Hessenberg-matrix A<sup>(0)</sup>. Verschuiving(en) uit het ${res.shift.ell}×${res.shift.ell} blok rechtsonder: ${shifts}. x = p(A)e₁ genormaliseerd heeft ${res.shift.ell + 1} niet-nul elementen.`;
        else if (i === 1) note = `Na Q₁*A Q₁: de Hessenberg-vorm is verstoord. Rood = bulge (niet-nul onder de subdiagonaal).`;
        else if (i < res.frames.length - 1) note = `Na ${f.note}: kolom ${f.col + 1} is hersteld, maar de bulge is één plaats naar rechtsonder geschoven.`;
        else note = 'De bulge is onderaan uit de matrix geduwd: A<sup>(1)</sup> is weer Hessenberg en gelijkvormig met A<sup>(0)</sup>.';
        view.innerHTML = `<p style="margin-top:0"><b>${note}</b></p>${ui.matrix(f.H, { d: 6, cls })}
          ${i === 0 ? `<div style="margin-top:8px">${ui.matrix(res.x.map(v => [v]), { d: 6, label: 'x =' })}</div>` : ''}
          ${i === res.frames.length - 1 ? `<div style="margin-top:8px">${ui.matrix(res.Qb, { d: 6, label: 'Q<sup>(1)</sup> =' })}</div>` : ''}`;
      }, { speed: 1300 });
    };
    ui.select(c, 'Geval', [{ v: '1', t: 'Voorbeeld 9.7: H uit 9.6, ℓ = 1' }, { v: '2', t: 'H uit 9.6, ℓ = 2' }, { v: '99', t: 'Voorbeeld 9.9 (5×5), ℓ = 2' }], v => setup(v));
    setup('1');
    add(root, B('voorbeeld', ': een impliciete stap met de hand (3×3, ℓ = 1)', tex`<p>Neem de symmetrische tridiagonale (dus Hessenberg-)matrix en de verschuiving \(\rho=a_{33}=2\):</p>
$$A=\begin{bmatrix}4&1&0\\1&3&1\\0&1&2\end{bmatrix}.$$
<h4>1. De eerste kolom</h4>
<p>\(x=(A-\rho I)e_1\) is de eerste kolom van \(A-2I\), dus \(x=[2\ \ 1\ \ 0]^T\). Enkel de eerste twee componenten zijn niet nul, dus de eerste reflectie werkt op rijen en kolommen 1–2.</p>
<h4>2. Eerste reflectie en de uitstulping</h4>
<p>Householder op \([2\ \ 1]^T\) (norm \(\sqrt5\)) geeft \(P_1=-\tfrac{1}{\sqrt5}\begin{bmatrix}2&1\\1&-2\end{bmatrix}\). Met \(Q_1=\operatorname{diag}(P_1,1)\):</p>
$$Q_1^*AQ_1=\begin{bmatrix}4.6&-0.2&-0.4472\\-0.2&2.4&0.8944\\-0.4472&0.8944&2\end{bmatrix}.$$
<p>Het element \((3,1)=-1/\sqrt5\approx-0.4472\) is de <b>uitstulping</b>: de matrix is geen Hessenberg-matrix meer.</p>
<h4>3. De uitstulping wegjagen</h4>
<p>Een tweede reflectie op rijen en kolommen 2–3 maakt \((3,1)\) nul. Ze gebruikt \([-0.2\ \ {-0.4472}]^T\), met norm \(\sqrt{6}/5\approx0.4899\):</p>
$$A^{(1)}=\begin{bmatrix}4.6&0.4899&0\\0.4899&2.7333&0.7454\\0&0.7454&1.6667\end{bmatrix}.$$
<p>Bij een \(3\times3\) matrix verdwijnt de uitstulping na één extra reflectie onderaan de matrix. Bij grotere \(m\) schuift ze telkens één plaats op.</p>
<h4>4. Controle met de expliciete stap</h4>
<p>Reken je \(A-2I=QR\) en \(RQ+2I\) uit, dan krijg je exact dezelfde matrix (op tekens na), zoals de stelling van de impliciete \(Q\) voorspelt: beide \(Q\)'s hebben eerste kolom \(\pm\tfrac{1}{\sqrt5}[2\ \ 1\ \ 0]^T\). Het spoor blijft \(9\).</p>
<h4>5. Verder itereren</h4>
<p>Neem telkens \(\rho=a_{33}\). Dan krijg je:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>stap</th><th>|a₃₂|</th><th>a₃₃</th></tr></thead><tbody>
<tr><td>0</td><td>1</td><td>2</td></tr>
<tr><td>1</td><td>7.5·10⁻¹</td><td>1.6666666667</td></tr>
<tr><td>2</td><td>2.7·10⁻¹</td><td>1.3116076971</td></tr>
<tr><td>3</td><td>7.2·10⁻³</td><td>1.2679789831</td></tr>
<tr><td>4</td><td>1.2·10⁻⁷</td><td>1.2679491924</td></tr>
<tr><td>5</td><td>6·10⁻²²</td><td>1.2679491924</td></tr></tbody></table></div>
<p>Zodra de verschuiving goed is, wordt \(|a_{32}|\) per stap ruwweg tot de derde macht verheven (symmetrisch: kubisch). De afgesplitste eigenwaarde is \(3-\sqrt3\approx1.2679491924\).</p>`));
    add(root, B('samenvatting', ': één stap in drie eigenschappen', tex`$$\begin{aligned}A^{(k)}&=Q^{(k)*}A^{(k-1)}Q^{(k)},\\ Q^{(k)}&=Q_1Q_2\end{aligned} \tag{9.18}$$<ul>
<li>\(A^{(k)}\) is gelijkvormig met \(A^{(k-1)}\): dezelfde eigenwaarden.</li><li>\(A^{(k)}\) is opnieuw Hessenberg.</li>
<li>De eerste kolom van \(Q^{(k)}\) is \(Q_1(Q_2e_1)=Q_1e_1=x\), dus (op een schaalfactor na) \(p^{(k)}(A^{(k-1)})e_1\).</li></ul>
<p>\(p^{(k)}(A^{(k-1)})\) zelf wordt nooit berekend, enkel de eerste kolom ervan. Daarom heet het algoritme <em>impliciet</em> verschoven.</p>`));
    add(root, B('voorbeeld', ': Voorbeeld 9.7 uitgelegd', tex`<p>Start met \(A^{(0)}=H\) uit Voorbeeld 9.6, \(\ell=1\) en \(\rho=h_{44}=2.375984\) (het element rechtsonder).</p>
<h4>1. De eerste kolom</h4>
<p>Omdat \(H\) Hessenberg is, heeft \((H-\rho I)e_1\) maar twee niet-nul elementen: de eerste kolom van \(H\) met \(\rho\) afgetrokken van het diagonaalelement.</p>
$$(H-\rho I)e_1=\begin{bmatrix}h_{11}-\rho\\h_{21}\\0\\0\end{bmatrix}=\begin{bmatrix}0.978830\\-7.225218\\0\\0\end{bmatrix},$$
$$x=\frac{(H-\rho I)e_1}{\|(H-\rho I)e_1\|_2}=\begin{bmatrix}0.134248\\-0.990948\\0\\0\end{bmatrix}.$$
<h4>2. Eerste reflectie en de bulge</h4>
<p>\(Q_1\) werkt enkel op rij en kolom 1 en 2, en heeft \(x\) als eerste kolom. In \(Q_1^TA^{(0)}Q_1\) verschijnt op positie \((3,1)\) een element met grootte \(1.162\): de bulge (het teken hangt af van de tekenconventie). De rechtse vermenigvuldiging mengt kolom 1 en 2, en kolom 2 had wél een element in rij 3.</p>
<h4>3. Jagen</h4>
<p>\(Q_{2,3}\) maakt \((3,1)\) nul, maar de rechtse vermenigvuldiging vult \((4,2)\) met een element van grootte \(0.112\): de bulge is één plaats opgeschoven. \(Q_{3,4}\) maakt \((4,2)\) nul, en nu valt de bulge onderaan uit de matrix. Resultaat:</p>
$$A^{(1)}=\begin{bmatrix}3.570562&1.856928&3.475144&9.117955\\1.922590&2.660293&-2.508172&-0.519385\\0&-0.112785&2.430241&0.143359\\0&0&0.318757&2.338905\end{bmatrix}.$$
<h4>Controle met de expliciete stap</h4>
<p>Bereken je \(H-\rho I=QR\) en \(RQ+\rho I\) rechtstreeks, dan vind je dezelfde matrix, op het teken van enkele buitendiagonaalelementen na (andere tekenkeuze voor de kolommen van \(Q\)). Dat is de stelling van de impliciete \(Q\) aan het werk.</p>
<h4>Rekenkost</h4>
<p>Elke reflectie werkt op \(\ell+1\) rijen en kolommen, dus \(\mathcal{O}(\ell m)\) werk, en er zijn ongeveer \(m\) reflecties: \(\sim6(\ell+1)m^2\) per iteratie, tegenover \(\mathcal{O}(m^3)\) voor een volle QR-factorisatie.</p>`));
    ui.quiz(root, { q: 'Hoeveel elementen van \\(x=p(A)e_1\\) zijn niet nul als \\(A\\) Hessenberg is en \\(\\ell=2\\)?',
      opts: ['2', '3', 'alle \\(m\\)'], correct: 1,
      why: 'Elke vermenigvuldiging met een Hessenberg-matrix schuift de niet-nul elementen één plaats naar beneden: \\(e_1\\to\\) 2 elementen \\(\\to\\) 3 elementen. In het algemeen \\(\\ell+1\\).' });
  },
});
