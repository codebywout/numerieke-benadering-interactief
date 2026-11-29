/* =====================================================================
   Hoofdstuk 9 · stap 5: Deelruimte-iteratie
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   5. Deelruimte-iteratie
   ================================================================= */
lessons.push({
  id: 'h9-deelruimte', title: 'Deelruimte-iteratie', lead: 'Itereer op n vectoren tegelijk en herstel na elke stap de orthogonaliteit.',
  build(root) {
    add(root, tex`<div class="prose"><p>In plaats van één vector itereren we op \(n\) orthonormale vectoren (typisch \(n\ll m\)). Met \(Q_k=[q_1^{(k)}\cdots q_n^{(k)}]\) en een onvolledige QR-factorisatie:</p>
$$P_k=A\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.5}$$</div>`);
    add(root, B('intuitie', ': waarom QR in plaats van normaliseren?', tex`<p>Vermenigvuldig je elke vector apart met \(A\), dan draaien ze <em>allemaal</em> richting \(x_1\) en worden ze bijna parallel. De QR-stap herstelt naast de lengte ook de orthogonaliteit, en dwingt zo de tweede vector om iets anders te zoeken dan \(x_1\).</p>`));
    add(root, tex`<div class="prose"><p>De QR-stap is dus de veralgemening van "deel door de norm". Naast elkaar:</p></div>
<div class="scroll-x"><table class="data"><thead><tr><th></th><th>methode van de machten</th><th>deelruimte-iteratie</th></tr></thead><tbody>
<tr><td>object</td><td>vector \(x^{(k)}\)</td><td>matrix \(Q_k\) met \(n\) orthonormale kolommen</td></tr>
<tr><td>stap 1</td><td>\(p^{(k)}=Ax^{(k-1)}\)</td><td>\(P_k=AQ_{k-1}\)</td></tr>
<tr><td>stap 2</td><td>normaliseren</td><td>normaliseren én orthogonaliseren: \(Q_kR_k=P_k\)</td></tr>
<tr><td>limiet</td><td>\(\langle x_1\rangle\)</td><td>\(\langle x_1,\dots,x_n\rangle\)</td></tr>
<tr><td>factor</td><td>\(|\lambda_2|/|\lambda_1|\)</td><td>\(|\lambda_{n+1}|/|\lambda_n|\)</td></tr>
<tr><td>eigenwaarde</td><td>Rayleigh-quotiënt \(x^*Ax\) \((1\times1)\)</td><td>eigenwaarden van \(Q_k^*AQ_k\) \((n\times n)\)</td></tr></tbody></table></div>
<p class="prose"><b>Kost per iteratie:</b> \(n\) matrix-vectorproducten (\(\sim2m^2n\) bewerkingen bij een volle matrix, veel minder bij een ijle) plus een QR-factorisatie van een \(m\times n\) matrix \((\sim2mn^2)\).</p>`);
    add(root, tex`<div class="prose"><p>Als \(|\lambda_n| \gt |\lambda_{n+1}|\), dan geldt voor bijna alle startvectoren</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle x_1,\dots,x_n\rangle, \tag{9.6}$$
<p>met convergentiefactor \(|\lambda_{n+1}|/|\lambda_n|\).</p></div>`);
    add(root, P(tex`<p>Orthogonaliseren verandert de opgespannen ruimte niet, dus \(\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle A^kq_1^{(0)},\dots,A^kq_n^{(0)}\rangle\). Voor \(q=\sum c_ix_i\):</p>
$$\frac{1}{c_n\lambda_n^k}A^kq=\sum_{i=1}^{n-1}\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i+x_n+\sum_{i=n+1}^m\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i.$$
<p>De componenten volgens \(x_1,\dots,x_n\) groeien of blijven even groot; die volgens \(x_{n+1},\dots,x_m\) sterven uit. Omdat de dimensie \(n\) blijft, moet (9.6) gelden, met de traagste uitstervende term \(|\lambda_{n+1}/\lambda_n|^k\).</p>`, 'Waarom? (technische verduidelijking)'));
    add(root, '<h2>Voorbeeld 9.2</h2>');
    const d = ui.demo(root, 'Voorbeeld 9.2', 'Deelruimte-iteratie met n = 2');
    add(d, tex`<p class="small">Eigenwaarden \(5,\ 1,\ 0.1\) met eigenvectoren \(x_1=[0.2357\ \ 0.2357\ \ {-0.9428}]^T\), \(x_2=[0.4472\ \ 0\ \ {-0.8944}]^T\), \(x_3=[0.3369\ \ 0.1684\ \ {-0.9264}]^T\). Start: \(Q_0=[e_1\ e_2]\).</p>`);
    const x1 = [0.2357, 0.2357, -0.9428], x2 = [0.4472, 0, -0.8944];
    const U = LA.qr(LA.T([x1, x2])).Q, u1 = LA.scale(x1, 1 / LA.norm(x1));
    const Qs = [[[1, 0], [0, 1], [0, 0]]];
    for (let k = 1; k <= 14; k++) Qs.push(LA.qr(LA.matmul(A92, Qs[k - 1])).Q);
    const dist1 = Q => { const q = LA.col(Q, 0); return LA.norm(LA.axpy(-LA.dot(u1, q), u1, q)); };
    const dist2 = Q => { const UtQ = LA.matmul(LA.T(U), Q), R = LA.sub(Q, LA.matmul(U, UtQ)); return LA.fro(R); };
    const view = add(d, '<div class="split"></div>'), pl = add(d, '<div></div>');
    ui.info(d, tex`Eerste kolom: methode van de machten, factor \(|\lambda_2/\lambda_1|=0.2\). Ruimte van twee kolommen: factor \(|\lambda_3/\lambda_2|=0.1\). De tweede kolom wordt <em>niet</em> \(x_2\), maar (op het teken na) \(-3x_1+\sqrt{10}\,x_2=[0.7071\ \ {-0.7071}\ \ 0]^T\): de vector in \(\langle x_1,x_2\rangle\) die loodrecht staat op \(x_1\). Enkel de ruimte convergeert.`);
    add(root, B('voorbeeld', ': de eerste iteratie van Voorbeeld 9.2 met de hand', tex`<p>Met \(Q_0=[e_1\ e_2]\) is \(P_1=AQ_0\) gewoon de eerste twee kolommen van \(A\):</p>
$$P_1=\begin{bmatrix}-22.2&-19.2\\-19.6&-14.6\\83.8&67.8\end{bmatrix}.$$
<h4>Kolom 1: normaliseren</h4>
<p>\(r_{11}=\|P_1(:,1)\|_2\) \(=\sqrt{22.2^2+19.6^2+83.8^2}=88.879\), dus</p>
$$q_1^{(1)}=P_1(:,1)/88.879=[-0.2498\ \ {-0.2205}\ \ 0.9429]^T.$$
<p> Dat is al bijna \(-x_1=[-0.2357\ \ {-0.2357}\ \ 0.9428]^T\): kolom 1 doet gewoon de methode van de machten.</p>
<h4>Kolom 2: component langs \(q_1\) weghalen, dan normaliseren</h4>
<p>\(r_{12}=q_1^{(1)T}P_1(:,2)=71.941\). Wat overblijft, \(P_1(:,2)-71.941\,q_1^{(1)}\), heeft lengte \(r_{22}=1.765\). Delen geeft \(q_2^{(1)}\):</p>
$$Q_1=\begin{bmatrix}-0.2498&-0.6973\\-0.2205&0.7166\\0.9429&-0.0171\end{bmatrix},\qquad R_1=\begin{bmatrix}88.879&71.941\\0&1.765\end{bmatrix}.$$
<p>Merk op hoe klein \(r_{22}\) is ten opzichte van \(r_{12}\): de tweede kolom van \(P_1\) wees al bijna in dezelfde richting als de eerste. Zonder orthogonaliseren zouden beide vectoren na een paar stappen numeriek niet meer van elkaar te onderscheiden zijn.</p>
<h4>Eigenwaarden uit de kleine matrix</h4>
<p>De eigenwaarden van de \(2\times2\) matrix \(Q_k^TAQ_k\) benaderen \(\lambda_1=5\) en \(\lambda_2=1\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>benadering λ₁</th><th>benadering λ₂</th></tr></thead><tbody>
<tr><td>1</td><td>5.06727</td><td>1.03380</td></tr><tr><td>2</td><td>5.00127</td><td>1.00328</td></tr>
<tr><td>3</td><td>5.00003</td><td>1.00033</td></tr><tr><td>4</td><td>5.00000</td><td>1.00003</td></tr></tbody></table></div>
<p>De fout op \(\lambda_2\) wordt elke stap ongeveer 10 keer kleiner: de factor \(|\lambda_3/\lambda_2|=0.1\). Het teken van een kolom van \(Q\) is willekeurig (de demo kan andere tekens tonen dan de cursus); de opgespannen ruimte is dezelfde.</p>`));
    ui.stepper(d, 15, k => {
      const Q = Qs[k], S = LA.matmul(LA.T(Q), LA.matmul(A92, Q)), ev = LA.eig2(S[0][0], S[0][1], S[1][0], S[1][1]);
      view.innerHTML = `<div>${ui.matrix(Q, { d: 4, label: `Q<sub>${k}</sub> =` })}</div><div class="readout" style="align-content:start">
        <span class="chip"><b>afstand ⟨q₁⟩ tot ⟨x₁⟩</b>${dist1(Q).toExponential(2)}</span>
        <span class="chip"><b>afstand ⟨q₁,q₂⟩ tot ⟨x₁,x₂⟩</b>${dist2(Q).toExponential(2)}</span>
        <span class="chip warn"><b>eig(QᵀAQ)</b>${ev.map(e => fmtC(e, 4)).join(', ')}</span></div>`;
      pl.innerHTML = ui.plot({ x: [0, 14], y: [1e-16, 2], ylog: true, xlabel: 'iteratie k', ylabel: 'afstand', height: 220,
        series: [{ pts: Qs.slice(0, k + 1).map((Q2, i) => [i, Math.max(dist1(Q2), 1e-17)]), marker: true, label: 'eerste kolom (factor 0.2)' },
          { pts: Qs.slice(0, k + 1).map((Q2, i) => [i, Math.max(dist2(Q2), 1e-17)]), color: 'var(--warm)', marker: true, label: 'deelruimte (factor 0.1)' }] });
    }, { label: 'k', start: 4 });
    add(root, tex`<h2>Twee belangrijke opmerkingen</h2><div class="prose"><ul>
<li><b>Geneste convergentie.</b> De eerste kolom van \(Q_k\) is precies de methode van de machten; de eerste twee kolommen zijn deelruimte-iteratie met twee vectoren, enzovoort. Een QR-factorisatie bouwt namelijk een geneste basis op (zie (2.17)). Zijn de \(n+1\) grootste eigenwaarden verschillend in modulus, dan geldt ook \(\lim\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\langle x_1,\dots,x_j\rangle\) voor \(j=1,\dots,n-1\).</li>
<li><b>Eigenwaarden uit de deelruimte.</b> De \(n\) dominante eigenwaarden worden benaderd door de eigenwaarden van de kleine matrix \(Q_k^*AQ_k\in\mathbb{C}^{n\times n}\). Als \(\mathcal{R}(Q)=\langle x_1,\dots,x_n\rangle\), dan \(x_i=Qy_i\), en uit \(AQy_i=\lambda_iQy_i\) volgt na vermenigvuldiging met \(Q^*\) (en \(Q^*Q=I_n\)): \(Q^*AQ\,y_i=\lambda_iy_i\). De eigenvectoren volgen uit \(x_i=Qy_i\). Voor dat kleine probleem gebruik je het algoritme van §9.2.</li>
<li>Ook van inverse iteratie (eventueel met verschuiving) bestaan deelruimte-varianten.</li></ul></div>`);
    add(root, B('voorbeeld', ': waarom n > 1 zelfs helpt als je enkel λ₁ zoekt', tex`<p>Stel dat \(A\) eigenwaarden \(10,\ 9,\ 1,\ 0.5\) heeft.</p><ul>
<li><b>Methode van de machten:</b> factor \(9/10=0.9\). Voor 6 extra juiste cijfers heb je ongeveer \(6/(-\log_{10}0.9)\approx131\) iteraties nodig.</li>
<li><b>Deelruimte-iteratie met \(n=2\):</b> de ruimte \(\langle x_1,x_2\rangle\) convergeert met factor \(1/9\approx0.11\), dus na ongeveer \(6/0.95\approx7\) iteraties. Daarna haal je \(\lambda_1\) én \(\lambda_2\) uit de \(2\times2\) matrix \(Q_k^*AQ_k\).</li></ul>
<p><b>Moraal:</b> kies \(n\) zo dat er een duidelijke kloof zit tussen \(|\lambda_n|\) en \(|\lambda_{n+1}|\). Twee iteraties met \(n=2\) kosten wel dubbel zoveel matrix-vectorproducten als twee iteraties met \(n=1\), maar \(2\cdot7=14\) is nog altijd veel minder dan \(131\).</p>`));
    ui.quiz(root, { q: 'In Voorbeeld 9.2 convergeert de tweede kolom van \\(Q_k\\) niet naar \\(\\pm x_2\\). Is dat een fout?',
      opts: ['Ja, er is een afrondingsfout.', 'Nee: de kolommen blijven orthonormaal, en \\(x_1\\not\\perp x_2\\). Enkel de opgespannen ruimte convergeert.', 'Ja, want \\(n\\) moet gelijk zijn aan \\(m\\).'], correct: 1,
      why: 'De QR-stap houdt \\(q_2\\perp q_1\\). Omdat \\(q_1\\to\\pm x_1\\) en \\(x_2\\) niet loodrecht op \\(x_1\\) staat, kan \\(q_2\\) nooit \\(x_2\\) zijn. Wil je \\(x_2\\) zelf, dan los je \\(Q^*AQ\\,y=\\lambda y\\) op en neem je \\(x_2=Qy\\).' });
  },
});
