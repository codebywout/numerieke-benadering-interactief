/* =====================================================================
   Bijlage A · stap 2: Bereik, nulruimte, rang, inverse (§A.2)
   ===================================================================== */
lessons.push({
  id: 'hA-ruimtes', title: 'Bereik, nulruimte, rang en inverse',
  lead: 'Welke vectoren kan A maken, en welke stuurt A naar nul? En wanneer kan je A ongedaan maken?',
  build(root) {
    /* A = [1 2; 2 4]: nulruimte bij de invoer, bereik bij de uitvoer */
    const ruimtes = () => {
      const u = 24, paneel = (cx, titel, d, kl, naam, tx, ty, an) => T(cx, 16, titel, 'var(--ink)') + lijn(cx - 100, 112, cx + 100, 112, 'var(--line)') + lijn(cx, 28, cx, 196, 'var(--line)')
        + lijn(cx - d[0] * u, 112 + d[1] * u, cx + d[0] * u, 112 - d[1] * u, kl, 3) + T(cx + tx, ty, naam, kl, an);
      return fig(204, 'links de nulruimte, de rechte door (2,−1); rechts het bereik, de rechte door (1,2)', paneel(130, 'invoer x', [4, -2], 'var(--hot)', 'nulruimte', -98, 50, 'start') + paneel(410, 'uitvoer Ax', [1.65, 3.3], 'var(--accent)', 'bereik', 48, 48, 'start')
        + pijl(236, 112, 304, 112, 'var(--muted)', 2.2) + T(270, 100, 'A', 'var(--muted)'));
    };
    add(root, tex`<div class="prose"><h2>Bereik en nulruimte</h2>
<p>Neem een matrix waarvan kolom 2 het dubbele is van kolom 1:</p>
$$Ax=\begin{bmatrix}1&2\\2&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=(x_1+2x_2)\begin{bmatrix}1\\2\end{bmatrix}$$
<p>Wat je ook invult, je krijgt altijd een veelvoud van \((1,2)^T\). En als \(x_1+2x_2=0\), krijg je nul, bijvoorbeeld voor \(x=(2,-1)^T\):</p>${ruimtes()}
<ul><li>Het <b>bereik</b> (of de <b>kolomruimte</b>) zijn alle vectoren die \(A\) kan maken.</li>
<li>De <b>nulruimte</b> zijn alle vectoren die \(A\) naar nul stuurt.</li></ul>
<p>In het algemeen, voor \(A\in\mathbb C^{m\times n}\):</p>
$$\begin{aligned}\mathcal R(A)&=\{y\in\mathbb C^m:\exists x\in\mathbb C^n,\ y=Ax\}\\\mathcal N(A)&=\{x\in\mathbb C^n:Ax=0\}\end{aligned}$$
<p>Het bereik bestaat uit alle combinaties van de kolommen. Dat schrijf je als \(\mathcal R(A)=\langle a_1,\dots,a_n\rangle\), met</p>
$$\langle a_1,\dots,a_n\rangle=\Bigl\{y\in\mathbb C^m:\exists(c_1,\dots,c_n)\in\mathbb C^n,\ y=\sum_{i=1}^nc_ia_i\Bigr\}.$$
<h2>De rang</h2>
<p>De <b>rang</b> is de dimensie van het bereik: hoeveel kolommen echt iets nieuws toevoegen. In het voorbeeld is de rang 1.</p>
<p>Meestal is in de cursus \(m\ge n\). Dan heet \(A\) <b>van volle rang</b> als de rang \(n\) is. De kolommen zijn dan lineair onafhankelijk.</p>
<p>De rang plus de dimensie van de nulruimte is altijd het aantal kolommen \(n\). Hier is dat \(1+1=2\).</p>
<h2>De inverse</h2>
<p>De <b>eenheidsmatrix</b> verandert niets: \(Ix=x\). Je schrijft ze als \(I_m\), of kort \(I\):</p>
$$I=\begin{bmatrix}1&0&\cdots&0\\0&1&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&1\end{bmatrix}\in\mathbb C^{m\times m}$$
<p>De <b>inverse</b> \(A^{-1}\) maakt \(A\) ongedaan:</p>
$$AA^{-1}=A^{-1}A=I,\qquad\text{bv. }\begin{bmatrix}2&1\\1&1\end{bmatrix}\begin{bmatrix}1&-1\\-1&2\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}$$
<p>Dat kan enkel bij een <b>niet-singuliere</b> matrix: vierkant en van volle rang. De matrix \(\begin{bmatrix}1&2\\2&4\end{bmatrix}\) heeft geen inverse. Ze stuurt \((2,-1)^T\) en \((0,0)^T\) allebei naar nul, dus je kan niet terug.</p>
<p>Voor \(A\in\mathbb C^{m\times m}\) zeggen deze zes uitspraken <b>hetzelfde</b>:</p>
<ol><li>\(A\) heeft een inverse \(A^{-1}\).</li>
<li>\(\operatorname{rang}(A)=m\).</li>
<li>\(\mathcal R(A)=\mathbb C^m\): \(A\) kan elke vector maken.</li>
<li>\(\mathcal N(A)=\{0\}\): enkel de nulvector gaat naar nul.</li>
<li>Het getal 0 is geen eigenwaarde van \(A\).</li>
<li>Het getal 0 is geen singuliere waarde van \(A\).</li></ol>
<p>Bij een product draait de volgorde om, voor inverteerbare \(A\) en \(B\) van dezelfde grootte:</p>
$$(AB)^{-1}=B^{-1}A^{-1}$$
<p>Soms zie je korte notaties: \(A^{-*}=(A^{-1})^*=(A^*)^{-1}\) en \(A^{-T}=(A^{-1})^T=(A^T)^{-1}\).</p>
<h2>De pseudo-inverse</h2>
<p>Heeft \(A\) meer rijen dan kolommen, dan bestaat er geen inverse. Is de kolomrang vol, dan is er wel een vervanger, de <b>pseudo-inverse</b>:</p>
$$A^+=(A^*A)^{-1}A^*\in\mathbb C^{n\times m} \tag{A.2}$$</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een matrix met twee onafhankelijke kolommen.</p>
$$A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}$$
<h4>1. Bereken \(A^TA\) en haar inverse</h4>
$$A^TA=\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix}\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}=\begin{bmatrix}2&1\\1&2\end{bmatrix},\quad(A^TA)^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}$$
<h4>2. Vermenigvuldig met \(A^T\)</h4>
$$A^+=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}\begin{bmatrix}1&1&0\\0&1&1\end{bmatrix}=\frac13\begin{bmatrix}2&1&-1\\-1&1&2\end{bmatrix}$$
<h4>3. Controleer beide producten</h4>
$$A^+A=\begin{bmatrix}1&0\\0&1\end{bmatrix},\qquad AA^+=\frac13\begin{bmatrix}2&1&-1\\1&2&1\\-1&1&2\end{bmatrix}$$
<p><b>Besluit.</b> Links vermenigvuldigen geeft \(I\), rechts niet.</p></div><div class="prose">
<p>Dat is altijd zo. \(A^+\) is een <b>linkerinverse</b>:</p>
$$A^+A=(A^*A)^{-1}A^*A=I_n$$
<p>Maar voor \(m>n\) is \(AA^+\neq I_m\). De rang van \(AA^+\) is hoogstens \(n\), dus kleiner dan \(m\).</p></div>`);
    ui.quiz(root, { q: 'A ∈ ℝ⁵ˣ³ heeft rang 3. Welke uitspraak is fout?',
      opts: ['AA⁺ = I₅', 'A⁺A = I₃', '𝒩(A) = {0}', 'AᵀA is inverteerbaar'], correct: 0,
      why: 'Bij volle kolomrang is A⁺ een linkerinverse, dus A⁺A = I₃, en 𝒩(A) = {0}. Maar AA⁺ heeft rang 3, en I₅ heeft rang 5. Ze kunnen dus niet gelijk zijn.' });
  },
});
