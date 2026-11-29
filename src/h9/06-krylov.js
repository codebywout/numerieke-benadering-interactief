/* =====================================================================
   Hoofdstuk 9 · stap 6: Krylov-ruimte en Arnoldi
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   6. Krylov-ruimte en Arnoldi
   ================================================================= */
lessons.push({
  id: 'h9-krylov', title: 'Krylov-ruimte en het algoritme van Arnoldi', lead: 'Gooi de tussenresultaten van de methode van de machten niet weg: zoek in de hele ruimte die ze opspannen.',
  build(root) {
    add(root, tex`<div class="prose"><p>De methode van de machten berekent (op schaalfactoren na) \(b, Ab, A^2b,\dots\), maar gebruikt enkel de laatste vector. Arnoldi zoekt in stap \(k\) in de hele ruimte</p>
$$\mathcal{K}_k(A,b)=\langle b, Ab, A^2b,\dots,A^{k-1}b\rangle. \tag{9.7}$$
<p>Dubbel voordeel: in stap \(k\) krijg je \(k\) benaderingen van eigenwaarden. Meer iteraties maken een benadering niet alleen nauwkeuriger, maar leveren ook benaderingen van <em>meer</em> eigenwaarden: je tast het spectrum af.</p></div>`);
    add(root, B('definitie', '9.1.1', tex`<p>De deelruimte (9.7) van \(\mathbb{C}^m\) heet de <b>Krylov-ruimte</b> van dimensie \(k\), gegenereerd door matrix \(A\) en startvector \(b\).</p>`, 'Krylov-ruimte'));
    add(root, '<h2>De natuurlijke basis is slecht</h2><p class="prose">De vectoren \\(b, Ab, \\dots\\) worden volgens de methode van de machten steeds betere benaderingen van \\(x_1\\), en dus steeds meer parallel. Zelfs na normalisatie is zo\'n basis verre van orthogonaal (zie Voorbeeld 2.2). Hieronder: de cosinus van de hoek tussen opeenvolgende vectoren, voor de matrix van Voorbeeld 9.3.</p>');
    const d0 = ui.demo(root, 'Bijna parallel', 'cos ∠(Aʲb, Aʲ⁻¹b) voor Voorbeeld 9.3');
    { let v = new Array(D93.length).fill(1); const pts = [];
      for (let j = 1; j <= 30; j++) { const w = diagOp(D93)(v); pts.push([j, LA.dot(w, v) / LA.norm(w) / LA.norm(v)]); v = LA.scale(w, 1 / LA.norm(w)); }
      add(d0, ui.plot({ x: [1, 30], y: [0.7, 1.0], xlabel: 'j', ylabel: 'cosinus', height: 200, series: [{ pts, marker: true, r: 2.5 }] }));
      ui.info(d0, `Na ${pts.findIndex(p => p[1] > 0.999) + 1} stappen is de cosinus al groter dan 0.999: de nieuwe vector voegt numeriek bijna geen nieuwe richting toe.`); }
    add(root, tex`<h2>Oplossing: een orthonormale basis, stap voor stap</h2><p class="prose">Omdat \(m\) groot is, \(k\ll m\) en we de basis bij stijgende \(k\) willen uitbreiden, ligt Gram-Schmidt voor de hand. Dat geeft Algoritme 6. Volg het hieronder regel per regel op de matrix van Voorbeeld 9.6 met \(b=[1\ 1\ 1\ 1]^T\).</p>`);
    const d = ui.demo(root, 'Algoritme 6', 'Arnoldi, regel per regel');
    const algo = ui.algo('Algoritme 6 · Arnoldi: orthonormale basis van Krylov-ruimte', ['q₁ = b / ‖b‖₂', 'for j = 1, 2, 3, … do', '    vⱼ = A qⱼ', '    for i = 1 to j do', '        hᵢⱼ = qᵢ* vⱼ', '        vⱼ = vⱼ − hᵢⱼ qᵢ', '    end for', '    hⱼ₊₁,ⱼ = ‖vⱼ‖₂', '    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ', 'end for']);
    // trace opbouwen
    const K = 3, b = [1, 1, 1, 1], trace = []; const Hm = LA.zeros(K + 1, K); const Qc = [];
    Qc.push(b.map(v => v / LA.norm(b)));
    trace.push({ line: 1, note: 'q₁ is b genormaliseerd.', H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: null, hl: null });
    for (let j = 0; j < K; j++) {
      let v = LA.matvec(A96, Qc[j]);
      trace.push({ line: 3, note: `v${j + 1} = A q${j + 1}: de nieuwe kandidaat-richting.`, H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: v.slice(), hl: null });
      for (let i = 0; i <= j; i++) {
        const h = LA.dot(Qc[i], v); Hm[i][j] = h;
        trace.push({ line: 5, note: `h${i + 1}${j + 1} = q${i + 1}ᵀ v${j + 1}: de component van v${j + 1} volgens q${i + 1}.`, H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: v.slice(), hl: [i, j] });
        v = LA.axpy(-h, Qc[i], v);
        trace.push({ line: 6, note: `Trek die component af: v${j + 1} staat nu loodrecht op q${i + 1}.`, H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: v.slice(), hl: null });
      }
      const h = LA.norm(v); Hm[j + 1][j] = h;
      trace.push({ line: 8, note: `h${j + 2}${j + 1} = ‖v${j + 1}‖₂: wat overblijft na het orthogonaliseren.`, H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: v.slice(), hl: [j + 1, j] });
      Qc.push(v.map(t => t / h));
      trace.push({ line: 9, note: `Normaliseer: q${j + 2} breidt de basis uit tot 𝒦${j + 2}.`, H: LA.clone(Hm), Q: Qc.map(q => q.slice()), v: null, hl: null });
    }
    const grid = add(d, '<div class="split"></div>');
    grid.appendChild(algo);
    const right = add(grid, '<div></div>');
    ui.stepper(d, trace.length, i => {
      const t = trace[i]; algo.highlight(t.line);
      const QM = LA.T(t.Q);
      right.innerHTML = `<p style="margin-top:0"><b>${t.note}</b></p>
        ${ui.matrix(t.H, { d: 4, label: 'H =', cls: (r, c2) => t.hl && r === t.hl[0] && c2 === t.hl[1] ? 'chg' : (r > c2 + 1 ? 'zero dim' : '') })}
        <div style="margin-top:8px">${ui.matrix(QM, { d: 4, label: 'Q =' })}</div>
        ${t.v ? `<div style="margin-top:8px">${ui.matrix(t.v.map(x2 => [x2]), { d: 4, label: 'v =' })}</div>` : ''}`;
    }, { speed: 1100 });
    // controle van (9.8)
    const Qk = LA.T(Qc.slice(0, K)), Hk = Hm.slice(0, K), Res = LA.sub(LA.matmul(A96, Qk), LA.matmul(Qk, Hk));
    for (let i = 0; i < 4; i++) Res[i][K - 1] -= Qc[K][i] * Hm[K][K - 1];
    ui.info(d, `Controle van de recursiebetrekking (9.8) na k = 3: ‖AQ₃ − Q₃H₃ − q₄e₃ᵀh₄₃‖ = ${LA.fro(Res).toExponential(1)}. De grijze nullen onder de subdiagonaal ontstaan vanzelf: H is een Hessenberg-matrix.`);
    add(root, B('intuitie', ': waarom Aqⱼ en niet Aʲb?', tex`<p>Beide breiden \(\langle q_1,\dots,q_j\rangle\) uit tot dezelfde ruimte. Maar voor grote \(j\) is \(A^jb\) bijna \(x_1\), en \(x_1\) wordt al goed benaderd in \(\langle q_1,\dots,q_j\rangle\). Die component aftrekken (regel 6) is dan een <em>gevaarlijke aftrekking</em> van bijna gelijke vectoren. Met \(Aq_j\) vermijd je dat. Het enige grote verschil met klassieke Gram-Schmidt (Algoritme 1): de te orthogonaliseren vectoren liggen niet op voorhand vast.</p>`));
    add(root, B('opmerking', '9.1', tex`<p>We veronderstellen dat \(h_{j+1,j}\) (regel 8) telkens verschillend is van nul. Het geval \(h_{j+1,j}=0\) komt aan bod in de stap <a href="#h9-afbreken">Afbreken van de iteratie</a>.</p>`));
    add(root, B('opmerking', '9.2', tex`<p>In een praktisch algoritme gebeurt er omwille van numerieke stabiliteit na regels 4–7 een <em>herorthogonalisatie</em> (zie einde §2.3.2). De demo's op deze site doen dat ook.</p>`));
    add(root, tex`<h2>De recursiebetrekking</h2><div class="prose"><p>Herschrijf regels 3–9 als uitdrukking voor \(Aq_j\): voor \(j=1\) is \(Aq_1=q_1h_{11}+q_2h_{21}\), voor \(j=2\) is \(Aq_2=q_1h_{12}+q_2h_{22}+q_3h_{32}\), en zo verder. Verzameld in matrices:</p>
$$AQ_k=Q_kH_k+q_{k+1}e_k^T\,h_{k+1,k} \tag{9.8}$$
<p>met \(Q_k=[q_1\cdots q_k]\in\mathbb{C}^{m\times k}\), \(e_k=[0\cdots0\ 1]^T\) en \(H_k\in\mathbb{C}^{k\times k}\) een <b>Hessenberg-matrix</b> (nullen onder de eerste subdiagonaal). Kolom \(j\) van (9.8) is precies de uitdrukking voor \(Aq_j\); de laatste term is het stuk van de laatste kolom dat buiten \(\mathcal{K}_k\) valt.</p></div>`);
    add(root, tex`<p class="prose">In code is het handig om de \((k+1)\times k\) matrix \(\underline H_k\) op te slaan: \(H_k\) met de rij \([0\ \cdots\ 0\ \ h_{k+1,k}]\) eronder. Dan schrijf je (9.8) compact als \(AQ_k=Q_{k+1}\underline H_k\).</p>`);
    add(root, B('voorbeeld', ': Arnoldi met de hand op diag(1, 2, 3, 4)', tex`<p>\(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\). De eigenwaarden zijn \(1,2,3,4\). We volgen Algoritme 6 regel per regel.</p>
<h4>Stap \(j=1\)</h4>
$$\begin{aligned}
&\text{regel 1:} & q_1&=b/\|b\|_2=\tfrac12[1\ 1\ 1\ 1]^T\\
&\text{regel 3:} & v_1&=Aq_1=\tfrac12[1\ 2\ 3\ 4]^T\\
&\text{regel 5:} & h_{11}&=q_1^Tv_1=\tfrac14(1+2+3+4)=2.5\\
&\text{regel 6:} & v_1&\leftarrow v_1-2.5\,q_1=\tfrac14[-3\ {-1}\ 1\ 3]^T\\
&\text{regel 8:} & h_{21}&=\|v_1\|_2=\tfrac14\sqrt{9+1+1+9}=\tfrac{\sqrt5}{2}\approx1.1180\\
&\text{regel 9:} & q_2&=v_1/h_{21}=\tfrac{1}{\sqrt{20}}[-3\ {-1}\ 1\ 3]^T
\end{aligned}$$
<p>Bij regel 3 vermenigvuldigt de diagonaalmatrix gewoon elke component apart. Bij regel 6 trek je \(2.5\cdot\tfrac12=1.25\) af van elke component van \(\tfrac12[1\ 2\ 3\ 4]^T\).</p>
<h4>Stap \(j=2\)</h4>
$$\begin{aligned}
&\text{regel 3:} & v_2&=Aq_2=\tfrac{1}{\sqrt{20}}[-3\ {-2}\ 3\ 12]^T\\
&\text{regel 5, }i=1: & h_{12}&=q_1^Tv_2=\tfrac{1}{2\sqrt{20}}(-3-2+3+12)=\tfrac{\sqrt5}{2}\\
&\text{regel 5, }i=2: & h_{22}&=q_2^Tv_2=\tfrac{1}{20}(9+2+3+36)=2.5
\end{aligned}$$
<p>Merk op: \(h_{12}=h_{21}\), een gevolg van de symmetrie van \(A\). Regel 6 haalt beide componenten weg. Zet alles op noemer \(\sqrt{20}\) (gebruik \(\tfrac{\sqrt5}{2}\cdot\tfrac12=\tfrac{2.5}{\sqrt{20}}\)):</p>
$$\begin{aligned}v_2&=\tfrac{1}{\sqrt{20}}\Big([-3\ {-2}\ 3\ 12]-2.5\,[1\ 1\ 1\ 1]-2.5\,[-3\ {-1}\ 1\ 3]\Big)^T\\&=\tfrac{1}{\sqrt{20}}[2\ \ {-2}\ \ {-2}\ \ 2]^T.\end{aligned}$$
$$\begin{aligned}
&\text{regel 8:} & h_{32}&=\|v_2\|_2=\tfrac{4}{\sqrt{20}}=\tfrac{2}{\sqrt5}\approx0.8944\\
&\text{regel 9:} & q_3&=\tfrac12[1\ {-1}\ {-1}\ 1]^T
\end{aligned}$$
<h4>Resultaat na twee stappen</h4>
$$\underline H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\\0&2/\sqrt5\end{bmatrix},\qquad H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix}.$$
<p>Controle van (9.8), kolom 1:</p>
$$\begin{aligned}h_{11}q_1+h_{21}q_2&=2.5\cdot\tfrac12[1\ 1\ 1\ 1]^T+\tfrac{\sqrt5}{2}\cdot\tfrac{1}{\sqrt{20}}[-3\ {-1}\ 1\ 3]^T\\&=\tfrac54[1\ 1\ 1\ 1]^T+\tfrac14[-3\ {-1}\ 1\ 3]^T=\tfrac12[1\ 2\ 3\ 4]^T=Aq_1.\end{aligned}$$
<p>Klopt. In de volgende stap halen we eigenwaarden uit \(H_2\).</p>`));
    ui.quiz(root, { q: 'Waarom staan er nullen onder de subdiagonaal van \\(H_k\\)?',
      opts: ['Omdat \\(A\\) zelf Hessenberg is.', 'Omdat \\(Aq_j\\) in \\(\\mathcal{K}_{j+1}=\\langle q_1,\\dots,q_{j+1}\\rangle\\) ligt, en dus geen component heeft volgens \\(q_{j+2},q_{j+3},\\dots\\)', 'Omdat we ze expliciet op nul zetten.'], correct: 1,
      why: 'Als \\(q_j\\in\\mathcal{K}_j\\), dan \\(Aq_j\\in\\mathcal{K}_{j+1}\\). In de kolom van \\(Aq_j\\) kunnen dus enkel \\(h_{1j},\\dots,h_{j+1,j}\\) verschillend van nul zijn.' });
  },
});
