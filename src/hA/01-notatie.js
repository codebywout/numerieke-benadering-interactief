/* =====================================================================
   Bijlage A · stap 1: Elementaire definities en notaties (§A.1)
   ===================================================================== */
lessons.push({
  id: 'hA-notatie', title: 'Notaties en complexe matrices',
  lead: 'Welke notaties gebruikt de cursus? De meeste ken je al voor reële matrices. Nieuw is dat alles ook moet werken met complexe getallen.',
  build(root) {
    /* a = 3 + 4i en zijn spiegelbeeld */
    const vlak = () => {
      const X = x => 170 + 34 * x, Y = y => 128 - 26 * y;
      return fig(256, 'het getal 3+4i en zijn complex toegevoegde 3−4i, gespiegeld om de reële as', lijn(130, 128, 400, 128, 'var(--line)', 1.6) + lijn(170, 12, 170, 244, 'var(--line)', 1.6) + T(404, 133, 'reëel', 'var(--muted)', 'start', 13) + T(162, 24, 'imaginair', 'var(--muted)', 'end', 13)
        + lijn(X(3), Y(4), X(3), Y(-4), 'var(--muted)', 1.4, '4 4') + pijl(170, 128, X(3), Y(4), 'var(--accent)') + pijl(170, 128, X(3), Y(-4), 'var(--warm)')
        + `<path d="M202,128A32,32 0 0 0 192.2,105" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>` + T(214, 117, 'θ', 'var(--ink)')
        + T(X(3) + 10, Y(4) + 6, 'a = 3 + 4i', 'var(--accent)', 'start') + T(X(3) + 10, Y(-4) + 4, 'ā = 3 − 4i', 'var(--warm)', 'start') + T(208, 68, '|a| = 5', 'var(--accent)', 'end'));
    };
    /* Ax = 2a₁ + 1a₂ als kop-staart */
    const som = () => {
      const X = x => 200 + 38 * x, Y = y => 172 - 36 * y;
      return fig(190, 'twee keer kolom a1 plus één keer kolom a2 geeft b', lijn(X(-1.4), Y(0), X(5), Y(0), 'var(--line)') + lijn(X(0), Y(-0.4), X(0), Y(4.4), 'var(--line)')
        + pijl(X(0), Y(0), X(4), Y(2), 'var(--accent)') + pijl(X(4), Y(2), X(3), Y(4), 'var(--warm)') + pijl(X(0), Y(0), X(3), Y(4), 'var(--hot)', 3.4)
        + T(X(2) + 14, Y(1) + 16, '2a₁', 'var(--accent)', 'start') + T(X(3.5) + 12, Y(3) + 4, '1a₂', 'var(--warm)', 'start') + T(X(1.5) - 12, Y(2) - 4, 'b = Ax', 'var(--hot)', 'end'));
    };
    add(root, tex`<div class="prose"><h2>Complexe getallen</h2>
<p>Neem \(a=3+4\mathrm i\). Je tekent het als een punt in het vlak:</p>${vlak()}
<ul><li>Het <b>complex toegevoegde</b> getal \(\bar a=3-4\mathrm i\) is het spiegelbeeld: het teken van het imaginaire deel draait om.</li>
<li>De <b>modulus</b> \(|a|=\sqrt{3^2+4^2}=5\) is de afstand tot nul.</li>
<li>Het <b>argument</b> \(\theta\approx0.93\) is de hoek met de reële as.</li></ul>
<p>In het algemeen, met \(a=x+\mathrm iy\) en \(x,y\in\mathbb R\):</p>
$$\bar a=x-\mathrm iy,\qquad|a|=\sqrt{x^2+y^2}$$
<p>Is \(a\neq0\), dan kan je het op één manier in <b>polaire vorm</b> schrijven:</p>
$$a=|a|e^{\mathrm i\theta}=|a|(\cos\theta+\mathrm i\sin\theta),\qquad\theta\in(-\pi,\pi]$$
<p>Handig om te onthouden: \(\bar a\,a=|a|^2\). Hier is \((3-4\mathrm i)(3+4\mathrm i)=9+16=25\).</p>
<h2>Vectoren en matrices</h2>
<p>Een vector \(x\in\mathbb C^n\) is een kolom van \(n\) complexe getallen. Een matrix \(A\in\mathbb C^{m\times n}\) heeft \(m\) rijen en \(n\) kolommen:</p>
$$x=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix},\qquad A=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}=\begin{bmatrix}a_1&a_2&\cdots&a_n\end{bmatrix}$$
<p>Met twee indices is \(a_{ij}\) één getal: rij \(i\), kolom \(j\). Met één index is \(a_j\in\mathbb C^m\) een hele kolom.</p>
<h2>Twee manieren om \(Ax\) te lezen</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een matrix en een vector.</p>
$$A=\begin{bmatrix}2&-1\\1&2\end{bmatrix},\qquad x=\begin{bmatrix}2\\1\end{bmatrix}$$
<h4>1. Per rij: elk getal apart</h4>
$$Ax=\begin{bmatrix}2\cdot2+(-1)\cdot1\\1\cdot2+2\cdot1\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}$$
<h4>2. Per kolom: neem 2 keer \(a_1\) en 1 keer \(a_2\)</h4>
$$Ax=2\begin{bmatrix}2\\1\end{bmatrix}+1\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}$$${som()}
<p><b>Besluit.</b> \(Ax\) is een combinatie van de kolommen van \(A\). De getallen in \(x\) zeggen hoeveel je van elke kolom neemt.</p></div><div class="prose">
<p>In het algemeen, <b>per rij</b>. De matrix werkt in op de vector, en is zo een lineaire afbeelding van \(\mathbb C^n\) naar \(\mathbb C^m\):</p>
$$b_i=\sum_{j=1}^na_{ij}x_j,\qquad i=1,\dots,m$$
<p><b>Per kolom.</b> De vector werkt in op de matrix:</p>
$$b=Ax=\begin{bmatrix}a_1&a_2&\cdots&a_n\end{bmatrix}\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix}=\sum_{j=1}^nx_ja_j \tag{A.1}$$
<h2>Het product van twee matrices</h2>
<p>Een product \(C=AB\) is hetzelfde, maar dan voor elke kolom van \(B\) apart:</p>
$$\begin{bmatrix}2&-1\\1&2\end{bmatrix}\begin{bmatrix}2&0\\1&1\end{bmatrix}=\begin{bmatrix}3&-1\\4&2\end{bmatrix}$$
<p>Kolom 1 van \(C\) is \(2a_1+1a_2\), zoals hierboven. Kolom 2 is \(0a_1+1a_2\). In het algemeen, met \(A\in\mathbb C^{m\times l}\) en \(B\in\mathbb C^{l\times n}\):</p>
$$c_{ij}=\sum_{k=1}^la_{ik}b_{kj}$$
<h2>Transponeren</h2>
<p>Bij de <b>getransponeerde</b> \(A^T\) worden rijen kolommen. Bij de <b>complex toegevoegd getransponeerde</b> \(A^*\) neem je daarna ook van elk getal het complex toegevoegde:</p>
$$A=\begin{bmatrix}1&2+\mathrm i\\3&4\mathrm i\end{bmatrix},\quad A^T=\begin{bmatrix}1&3\\2+\mathrm i&4\mathrm i\end{bmatrix},\quad A^*=\begin{bmatrix}1&3\\2-\mathrm i&-4\mathrm i\end{bmatrix}$$
<p>Een kolomvector wordt een rijvector: \(x^T=[x_1\ \cdots\ x_n]\) en \(x^*=[\bar x_1\ \cdots\ \bar x_n]\). Is \(A\) van grootte \(m\times n\), dan zijn \(A^T\) en \(A^*\) van grootte \(n\times m\).</p>
<p><b>Bij een product draait de volgorde om:</b></p>
$$\begin{aligned}(Ax)^*&=x^*A^*,&(AB)^*&=B^*A^*\\(Ax)^T&=x^TA^T,&(AB)^T&=B^TA^T\end{aligned}$$
<h2>Hermitiaans en symmetrisch</h2>
<p>Een <b>vierkante</b> matrix heeft evenveel rijen als kolommen, dus \(m=n\). Zo'n matrix heet</p>
<ul><li><b>symmetrisch</b> als \(A=A^T\),</li>
<li><b>Hermitiaans</b> als \(A=A^*\).</li></ul>
<p>Bijvoorbeeld</p>
$$H=\begin{bmatrix}2&1-\mathrm i\\1+\mathrm i&3\end{bmatrix},\qquad H^T=\begin{bmatrix}2&1+\mathrm i\\1-\mathrm i&3\end{bmatrix},\qquad H^*=\begin{bmatrix}2&1-\mathrm i\\1+\mathrm i&3\end{bmatrix}$$
<p>\(H\) is Hermitiaans, maar niet symmetrisch. Bij een <b>reële</b> matrix is \(A^*=A^T\), dus daar is er geen verschil.</p></div>`);
    ui.quiz(root, { q: 'Welke uitspraak is juist voor A ∈ ℂ³ˣ² en x ∈ ℂ²?',
      opts: ['Ax is een lineaire combinatie van de 2 kolommen van A', 'Ax is een lineaire combinatie van de 3 rijen van A', 'x*A* is een kolomvector', '(Ax)* = A*x*'], correct: 0,
      why: 'Volgens (A.1) is Ax = x₁a₁ + x₂a₂. Verder is x*A* = (Ax)* een rijvector, en de volgorde draait om bij transponeren.' });
  },
});
