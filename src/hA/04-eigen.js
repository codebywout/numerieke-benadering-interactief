/* =====================================================================
   Bijlage A · stap 4: Eigenwaarden en eigenvectoren (§A.4)
   ===================================================================== */
lessons.push({
  id: 'hA-eigen', title: 'Eigenwaarden en eigenvectoren',
  lead: 'Een matrix draait de meeste vectoren. Eigenvectoren worden enkel langer of korter. Heb je er genoeg, dan wordt de matrix diagonaal.',
  build(root) {
    /* A = [2 1; 1 2]: (1,0) draait, (1,1) niet */
    const draai = () => {
      const u = 44, p = (cx, x, y) => [cx + u * x, 158 - u * y], ax = cx => lijn(cx - 14, 158, cx + 160, 158, 'var(--line)') + lijn(cx, 172, cx, 14, 'var(--line)');
      const [a, b] = [60, 340];
      return fig(204, 'een gewone vector draait, een eigenvector blijft op zijn rechte', ax(a) + pijl(a, 158, ...p(a, 2, 1), 'var(--warm)') + pijl(a, 158, ...p(a, 1, 0), 'var(--accent)', 3.4) + T(a + 40, 178, 'x', 'var(--accent)', 'middle', 16) + T(p(a, 2, 1)[0] + 6, p(a, 2, 1)[1] - 4, 'Ax', 'var(--warm)', 'start', 16) + T(a + 72, 200, 'gewone vector: draait', 'var(--ink)')
        + ax(b) + pijl(b, 158, ...p(b, 3, 3), 'var(--warm)') + pijl(b, 158, ...p(b, 1, 1), 'var(--accent)', 4) + T(b + 42, 142, 'x', 'var(--accent)', 'start', 16) + T(p(b, 3, 3)[0] + 6, 36, 'Ax = 3x', 'var(--warm)', 'start', 16) + T(b + 72, 200, 'eigenvector: enkel langer', 'var(--ink)'));
    };
    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>Neem \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) en probeer twee vectoren:</p>
$$\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}2\\1\end{bmatrix},\qquad\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}3\\3\end{bmatrix}=3\begin{bmatrix}1\\1\end{bmatrix}$$
${draai()}
<p>De tweede vector blijft op zijn rechte. Hij is een <b>eigenvector</b>, met <b>eigenwaarde</b> 3.</p>
<p>In het algemeen, voor een vierkante \(A\in\mathbb C^{m\times m}\):</p>
$$Ax=\lambda x,\qquad x\neq0,\ \lambda\in\mathbb C$$
<h2>Hoe vind je ze?</h2>
<p>Schrijf \(Ax=\lambda x\) als \((A-\lambda I)x=0\). Dat heeft enkel een oplossing \(x\neq0\) als \(A-\lambda I\) singulier is. De eigenwaarden zijn dus de nulpunten van</p>
$$F(z)=\det(zI-A).$$
<p>Dat is een veelterm van graad \(m\), de <b>karakteristieke veelterm</b>.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Dezelfde matrix \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\).</p>
<h4>1. Zoek de eigenwaarden</h4>
$$\det\begin{bmatrix}z-2&-1\\-1&z-2\end{bmatrix}=(z-2)^2-1=(z-3)(z-1)$$
<p>Dus \(\lambda_1=3\) en \(\lambda_2=1\).</p>
<h4>2. Zoek de eigenvector bij \(\lambda_1=3\)</h4>
$$(A-3I)x=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=0\ \Rightarrow\ x_1=x_2,\ \text{bv. }\begin{bmatrix}1\\1\end{bmatrix}$$
<h4>3. Zoek de eigenvector bij \(\lambda_2=1\)</h4>
$$(A-I)x=\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=0\ \Rightarrow\ x_1=-x_2,\ \text{bv. }\begin{bmatrix}1\\-1\end{bmatrix}$$
<p><b>Besluit.</b> \(A\) rekt de richting \((1,1)^T\) drie keer uit, en laat \((1,-1)^T\) gelijk.</p></div><div class="prose">
<p>Goed om te weten:</p>
<ul><li>Er zijn altijd \(m\) eigenwaarden, als je meervoudige nulpunten meetelt.</li>
<li>Bij elke eigenwaarde hoort minstens één eigenvector. Bij een meervoudige eigenwaarde kunnen het er meer zijn, maar hoogstens zoveel als de meervoudigheid.</li>
<li>Een eigenvector ligt vast op een constante na: ook \((2,2)^T\) is een eigenvector bij 3.</li></ul>
<h2>De eigenwaardenontbinding</h2>
<p>Zet de eigenvectoren naast elkaar in een matrix \(X\), en de eigenwaarden op de diagonaal van \(D\):</p>
$$\underbrace{\begin{bmatrix}2&1\\1&2\end{bmatrix}}_{A}\underbrace{\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{X}=\begin{bmatrix}3&1\\3&-1\end{bmatrix}=\underbrace{\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{X}\underbrace{\begin{bmatrix}3&0\\0&1\end{bmatrix}}_{D}$$
<p>Dat is \(Ax=\lambda x\) voor alle eigenvectoren tegelijk. In het algemeen, met \(m\) lineair onafhankelijke eigenvectoren \(X=[x_1\ \cdots\ x_m]\):</p>
$$AX=X\begin{bmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&\lambda_m\end{bmatrix}=X\operatorname{diag}(\lambda_1,\dots,\lambda_m):=XD \tag{A.4}$$
<p>\(X\) is dan inverteerbaar, dus</p>
$$A=XDX^{-1}.$$
<p>Dat heet een <b>eigenwaardenontbinding</b>. Kan het, dan heet \(A\) <b>diagonaliseerbaar</b> of <b>niet-defectief</b>.</p>
<h3>Als er te weinig eigenvectoren zijn</h3>
<p>De matrix \(\begin{bmatrix}0&1\\0&0\end{bmatrix}\) heeft een dubbele eigenwaarde 0, maar enkel de eigenvector \((1,0)^T\). Zo'n matrix heet <b>defectief</b>.</p>
<p>Er bestaat dan een gelijkaardige ontbinding. Je vult \(X\) aan met <b>veralgemeende eigenvectoren</b> (of hoofdvectoren), en \(D\) krijgt een <b>Jordan-canonieke vorm</b>.</p>
<h2>Gelijkvormige matrices</h2>
<p>Is \(T\) niet-singulier, dan heten \(A\) en \(C=TAT^{-1}\) <b>gelijkvormig</b> (of equivalent). Ze stellen dezelfde lineaire afbeelding voor in een andere basis, en <b>hebben dezelfde eigenwaarden</b>:</p>
$$C(Tx)=TAT^{-1}Tx=TAx=\lambda\,(Tx)$$
<h2>Hermitiaanse matrices</h2>
<p>De matrix \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) is symmetrisch, en haar eigenvectoren staan loodrecht op elkaar: \(1\cdot1+1\cdot(-1)=0\). Dat is geen toeval. Voor elke Hermitiaanse matrix geldt:</p>
<ul><li>Alle eigenwaarden zijn <b>reëel</b>.</li>
<li>Eigenvectoren bij verschillende eigenwaarden staan <b>loodrecht</b> op elkaar.</li>
<li>Ze is altijd diagonaliseerbaar, met een <b>unitaire</b> \(X\) in (A.4).</li></ul>
<h3>Positief definiet</h3>
<p>Voor dezelfde matrix is</p>
$$x^TAx=\begin{bmatrix}x_1&x_2\end{bmatrix}\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=x_1^2+x_2^2+(x_1+x_2)^2.$$
<p>Dat is altijd positief, behalve voor \(x=0\). Een Hermitiaanse matrix heet</p>
<div class="scroll-x"><table class="overview"><thead><tr><th>naam</th><th>definitie, voor elke \(x\neq0\)</th><th>eigenwaarden</th></tr></thead><tbody>
<tr><td>Hermitiaans positief definiet, \(A>0\)</td><td>\(x^*Ax>0\)</td><td>allemaal \(>0\)</td></tr>
<tr><td>Hermitiaans positief semi-definiet, \(A\ge0\)</td><td>\(x^*Ax\ge0\)</td><td>allemaal \(\ge0\)</td></tr></tbody></table></div>
<p>De definitie en de voorwaarde op de eigenwaarden zeggen hetzelfde. Een reële matrix van de eerste soort heet <b>symmetrisch positief definiet</b>, vaak kortweg positief definiet.</p>
${P(tex`<p><b>De eigenwaarden zijn reëel.</b> Uit \(Ax=\lambda x\) volgt \(x^*Ax=\lambda\,x^*x\). Het getal \(x^*Ax\) is gelijk aan zijn complex toegevoegde, want \((x^*Ax)^*=x^*A^*x=x^*Ax\). Het is dus reëel. Ook \(x^*x=\|x\|^2>0\) is reëel, dus \(\lambda\) ook.</p>
<p><b>Eigenvectoren staan loodrecht.</b> Neem \(Ax=\lambda x\) en \(Ay=\mu y\), met \(\lambda\neq\mu\). Bereken \(y^*Ax\) op twee manieren:</p>
$$y^*(Ax)=\lambda\,y^*x,\qquad(Ay)^*x=\mu\,y^*x$$
<p>Beide zijn gelijk, want \(A^*=A\). Dus \((\lambda-\mu)\,y^*x=0\), en omdat \(\lambda\neq\mu\) is \(y^*x=0\).</p>
<p><b>Positief definiet en eigenwaarden.</b> Is \(A>0\) en \(Ax=\lambda x\), dan is \(\lambda=\dfrac{x^*Ax}{x^*x}>0\). Omgekeerd schrijf je \(x=\sum_ic_ix_i\) in een orthonormale basis van eigenvectoren. Dan is \(x^*Ax=\sum_i\lambda_i|c_i|^2\), en dat is positief als alle \(\lambda_i>0\).</p>`, 'Bewijs van deze eigenschappen')}
<p>De singuliere-waardenontbinding komt uitvoerig aan bod in §12.1.</p></div>`);
    ui.quiz(root, { q: 'Een reële symmetrische 3×3-matrix heeft eigenwaarden 4, 1 en 0. Welke uitspraak is juist?',
      opts: ['A is positief semi-definiet en singulier', 'A is positief definiet', 'A kan defectief zijn', 'De eigenvectoren hoeven niet orthogonaal te zijn'], correct: 0,
      why: 'Symmetrisch met eigenwaarden groter dan of gelijk aan 0 betekent semi-definiet. De eigenwaarde 0 maakt A singulier. Een symmetrische matrix is altijd diagonaliseerbaar met een orthonormale eigenbasis.' });
  },
});
