/* =====================================================================
   Bijlage A · stap 4: Eigenwaarden en eigenvectoren (§A.4)
   ===================================================================== */
lessons.push({
  id: 'hA-eigen', title: 'Eigenwaarden en eigenvectoren',
  lead: 'Welke richtingen draait A niet, maar rekt A enkel uit? Dat zijn de eigenvectoren. Met genoeg eigenvectoren wordt A diagonaal in een andere basis. Hermitiaanse matrices hebben reële eigenwaarden en orthogonale eigenvectoren.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Eigenwaarden en eigenvectoren</h2>
<p>Zij \(A\in\mathbb C^{m\times m}\) een vierkante matrix. Een vector \(x\in\mathbb C^m\), \(x\neq0\), waarvoor</p>
$$Ax=\lambda x,\qquad\lambda\in\mathbb C,$$
<p>heet een <b>eigenvector</b> van \(A\). Het getal \(\lambda\) is de bijhorende <b>eigenwaarde</b>.</p>
<p>Schrijf \(Ax=\lambda x\) als \((A-\lambda I)x=0\). Dat stelsel heeft enkel een oplossing \(x\neq0\) als \(\det(\lambda I-A)=0\). De eigenwaarden zijn dus de nulpunten van de <b>karakteristieke veelterm</b> van graad \(m\)</p>$$F(z)=\det(zI-A).$$
<ul><li>Er zijn altijd \(m\) nulpunten, geteld met hun meervoudigheid.</li>
<li>Bij elke eigenwaarde hoort minstens één eigenvector, en hoogstens evenveel onafhankelijke als haar meervoudigheid.</li>
<li>Een eigenvector ligt vast op een constante na. Ook \(cx\) is een eigenvector, voor elke \(c\neq0\).</li></ul>
<h2>Een voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b></p>
$$A=\begin{bmatrix}0&-2\\1&3\end{bmatrix}$$
<h4>1. De eigenwaarden</h4>
$$\begin{aligned}\det(\lambda I-A)&=\lambda(\lambda-3)+2\\&=(\lambda-1)(\lambda-2)\end{aligned}$$
<p>Dus \(\lambda_1=1\) en \(\lambda_2=2\).</p>
<h4>2. De eigenvector bij \(\lambda_1=1\)</h4>
$$(A-I)x=\begin{bmatrix}-1&-2\\1&2\end{bmatrix}x=0\ \Rightarrow\ x_1+2x_2=0\ \Rightarrow\ x=\begin{bmatrix}2\\-1\end{bmatrix}$$
<h4>3. De eigenvector bij \(\lambda_2=2\)</h4>
$$(A-2I)x=\begin{bmatrix}-2&-2\\1&1\end{bmatrix}x=0\ \Rightarrow\ x_1+x_2=0\ \Rightarrow\ x=\begin{bmatrix}1\\-1\end{bmatrix}$$
<p><b>Besluit.</b> Ter controle is de som van de eigenwaarden \(3\), het spoor van \(A\), en het product \(2\), de determinant.</p></div><div class="prose"><h2>Gelijkvormigheid en diagonalisatie</h2>
<p>Zij \(T\) een niet-singuliere \(m\times m\)-matrix. De matrices \(A\) en \(C=TAT^{-1}\) heten <b>gelijkvormig</b>, of ook equivalent. Gelijkvormige matrices hebben dezelfde eigenwaarden. Uit \(Ax=\lambda x\) volgt namelijk \(C(Tx)=TAT^{-1}Tx=\lambda\,Tx\), dus \(Tx\) is een eigenvector van \(C\) bij dezelfde \(\lambda\).</p><p>Heeft \(A\) \(m\) lineair onafhankelijke eigenvectoren, dan heet ze <b>niet-defectief</b> of <b>diagonaliseerbaar</b>. Zet die eigenvectoren in de kolommen van \(X=[x_1\ \cdots\ x_m]\). Kolom \(i\) van \(AX\) is \(Ax_i=\lambda_ix_i\), dus</p>$$AX=X\begin{bmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&\lambda_m\end{bmatrix}=X\operatorname{diag}(\lambda_1,\lambda_2,\dots,\lambda_m):=XD, \tag{A.4}$$
<p>of</p>
$$A=XDX^{-1}.$$
<p>Dat heet een <b>eigenwaardenontbinding</b> van \(A\). In het voorbeeld is \(X=\begin{bmatrix}2&1\\-1&-1\end{bmatrix}\) en \(D=\operatorname{diag}(1,2)\).</p>
<p>Is de matrix <b>defectief</b>, dan vul je de eigenvectoren aan met veralgemeende eigenvectoren, ook hoofdvectoren genoemd. \(D\) heeft dan een Jordan-canonieke vorm. Het eenvoudigste voorbeeld is \(\begin{bmatrix}0&1\\0&0\end{bmatrix}\). Die heeft een dubbele eigenwaarde \(0\), maar enkel de eigenvector \((1,0)^T\).</p><h2>Hermitiaanse en positief definiete matrices</h2>
<p>Is \(A\in\mathbb C^{m\times m}\) Hermitiaans, dan zijn alle eigenwaarden reëel. Een Hermitiaanse matrix die voldoet aan</p>
$$x^*Ax>0,\qquad\forall x\neq0,$$
<p>heet <b>Hermitiaans positief definiet</b>, genoteerd \(A>0\). Dat is zo als en alleen als alle eigenwaarden strikt positief zijn. Met \(\ge\) in plaats van \(>\) heet ze <b>positief semi-definiet</b>, genoteerd \(A\ge0\), en zijn de eigenwaarden positief of nul. Een reële matrix heet dan <b>symmetrisch positief definiet</b>, vaak kortweg positief definiet.</p><p>Een Hermitiaanse matrix is diagonaliseerbaar met een unitaire transformatie. Je kan de matrix \(X\) in de ontbinding (A.4) dus unitair kiezen. Eigenvectoren bij verschillende eigenwaarden staan dan loodrecht op elkaar.</p></div>`);
    add(root, P(tex`<p><b>De eigenwaarden zijn reëel.</b> Uit \(Ax=\lambda x\) volgt \(x^*Ax=\lambda\,x^*x\). Het getal \(x^*Ax\) is reëel, want het is gelijk aan zijn complex toegevoegde. Er geldt namelijk \(\overline{x^*Ax}=(x^*Ax)^*=x^*A^*x=x^*Ax\). Ook \(x^*x=\|x\|^2>0\) is reëel. Dus \(\lambda=x^*Ax/x^*x\) is reëel.</p>
<p><b>Eigenvectoren bij verschillende eigenwaarden zijn orthogonaal.</b> Zij \(Ax=\lambda x\) en \(Ay=\mu y\), met \(\lambda\neq\mu\). Beide zijn reëel. Dan is \(y^*Ax=\lambda\,y^*x\). Maar ook \(y^*Ax=(A^*y)^*x=(Ay)^*x=\mu\,y^*x\). Trek beide af. Dat geeft \((\lambda-\mu)\,y^*x=0\), en omdat \(\lambda\neq\mu\) is \(y^*x=0\).</p>
<p><b>Positief definiet en eigenwaarden.</b> Is \(A>0\) en \(Ax=\lambda x\), dan is \(\lambda=x^*Ax/x^*x>0\). Omgekeerd schrijf je \(x\) in een orthonormale basis van eigenvectoren, \(x=\sum_ic_ix_i\). Dan is \(x^*Ax=\sum_i\lambda_i|c_i|^2\), en dat is positief als alle \(\lambda_i>0\) en \(x\neq0\).</p>`, 'Bewijs van de eigenschappen'));
    add(root, tex`<div class="prose"></div><div class="voorbeeld vb"><p><b>Gegeven.</b> Een reële symmetrische matrix.</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$$
<h4>1. De eigenwaarden</h4>
$$(\lambda-2)^2-1=(\lambda-1)(\lambda-3)=0$$
<h4>2. De eigenvectoren</h4>
$$x_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}\ (\lambda=1),\qquad x_2=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}\ (\lambda=3)$$
<p>Ze zijn orthonormaal.</p>
<h4>3. Controleer met de definitie</h4>
$$x^TAx=x_1^2+x_2^2+(x_1+x_2)^2>0\quad\text{voor }x\neq0$$
<p><b>Besluit.</b> Beide eigenwaarden zijn positief, dus \(A\) is symmetrisch positief definiet.</p></div><div class="prose"><p>De singuliere-waardenontbinding wordt uitvoerig behandeld in §12.1.</p>

<h2>Demo, richtingen die A niet draait</h2>
<p><b>De vraag.</b> Neem \(A=\begin{bmatrix}0&-2\\1&3\end{bmatrix}\) uit het voorbeeld. Bij welke hoek van \(x\) ligt \(Ax\) op dezelfde rechte als \(x\)?</p><p><b>Wat je ziet.</b> De eenheidscirkel (grijs) en haar beeld onder \(A\), een ellips (oranje). De blauwe pijl is \(x\), de rode pijl \(Ax\). De gestippelde rechten zijn de eigenrichtingen.</p>
<p><b>Probeer dit.</b> Draai \(x\) tot de rode pijl dezelfde of de tegengestelde richting heeft. Verander daarna de matrix, bijvoorbeeld naar een rotatie met \(a_{11}=a_{22}=0\), \(a_{12}=-1\), \(a_{21}=1\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const a = [0, -2, 1, 3];
      let th = 30;
      const angOf = v => Math.round(((Math.atan2(v[1], v[0]) * 180 / Math.PI) % 180 + 180) % 180);
      const draw = () => {
        const [p, q, r, s] = a, E = eig22(p, q, r, s), t = th * Math.PI / 180, x = [Math.cos(t), Math.sin(t)], Ax = [p * x[0] + q * x[1], r * x[0] + s * x[1]];
        const cross = x[0] * Ax[1] - x[1] * Ax[0], par = !E.complex && Math.abs(cross) < 0.03 * Math.max(1, Math.hypot(...Ax)), ratio = Ax[0] * x[0] + Ax[1] * x[1];
        const circ = Array.from({ length: 120 }, (_, k) => [Math.cos(2 * Math.PI * k / 120), Math.sin(2 * Math.PI * k / 120)]);
        const ell = circ.map(([u, v]) => [p * u + q * v, r * u + s * v]);
        const lines = E.complex ? [] : E.vs.map((v, i) => ({ p: [0, 0], d: v, c: i ? 'var(--ok)' : 'var(--accent)', w: 1.6, o: 0.8, dash: '5 4' }));
        const R = Math.max(2, Math.ceil(1.1 * Math.max(...ell.flat().map(Math.abs))));
        const angs = E.complex ? [] : [...new Set(E.vs.map(angOf))], other = angs.filter(g => Math.abs(g - th) > 2);
        out.innerHTML = plane({ R, label: 'x en Ax', lines, polys: [{ pts: circ, c: 'var(--muted)', w: 1 }, { pts: ell, c: 'var(--warm)', w: 1.2, fill: 'var(--warm)', fo: 0.06 }],
          arrows: [{ v: x, c: 'var(--accent)', t: 'x' }, { v: Ax, c: 'var(--hot)', w: 2.8, t: 'Ax' }] })
          + DEMO.note(par
            ? `Gevonden. Bij ${th}° is Ax = λx met λ ≈ ${nl(ratio, 2)}.${other.length ? ` De andere eigenrichting ligt bij ${other[0]}°.` : ''}`
            : E.complex
              ? `De eigenwaarden zijn ${nl(E.re, 2)} ± ${nl(E.im, 2)}i. Geen enkele reële x blijft op zijn rechte.`
              : `Bij ${th}° draait A de vector x weg van zijn rechte. De eigenwaarden zijn ${nl(E.ls[0], 2)} en ${nl(E.ls[1], 2)}.`, par);
      };
      const sl = ui.slider(c, { label: 'hoek van x (°)', min: 0, max: 180, step: 1, value: th, fmt: v => v }, v => { th = v; draw(); });
      matSliders(c, a, draw, { min: -3, max: 3, step: 0.5 });
      DEMO.answer(c, 'toon het antwoord', () => { const E = eig22(...a); if (!E.complex) DEMO.setSlider(sl, angOf(E.vs[0])); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Er zijn twee eigenrichtingen, \((2,-1)\) bij ongeveer \(153^\circ\) met \(\lambda=1\) en \((1,-1)\) bij \(135^\circ\) met \(\lambda=2\). Is \(A\) symmetrisch, dan staan ze loodrecht op elkaar. Bij de rotatie draait elke \(x\) mee, en zijn de eigenwaarden \(\pm\mathrm i\).</p></div>`);
    ui.quiz(root, { q: 'Een reële symmetrische 3×3-matrix heeft eigenwaarden 4, 1 en 0. Welke uitspraak is juist?',
      opts: ['A is positief semi-definiet en singulier', 'A is positief definiet', 'A kan defectief zijn', 'De eigenvectoren hoeven niet orthogonaal te zijn'], correct: 0,
      why: 'Symmetrisch met eigenwaarden groter dan of gelijk aan 0 betekent semi-definiet. De eigenwaarde 0 maakt A singulier. Een symmetrische matrix is altijd diagonaliseerbaar met een orthonormale eigenbasis.' });
  },
});
