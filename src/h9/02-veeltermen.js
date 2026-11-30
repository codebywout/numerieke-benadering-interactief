/* =====================================================================
   Hoofdstuk 9 · stap 2: Veeltermen van matrices (inleiding van hoofdstuk 9)
   ===================================================================== */

lessons.push({
  id: "h9-veeltermen",
  title: "Veeltermen van matrices",
  lead: "Wat gebeurt er met de eigenwaarden als je een veelterm toepast op een matrix? Ze ondergaan dezelfde veelterm, en de eigenvectoren blijven dezelfde. Dat idee keert in elk algoritme van dit hoofdstuk terug.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Een veelterm van een matrix</h2>
<p>Bij de analyse van de algoritmes gebruiken we vaak functies van matrices, en meer bepaald veeltermen. Voor een veelterm \(p(z)=\sum_{i=0}^n c_iz^i\) en een matrix \(A\in\mathbb C^{m\times m}\) definiëren we</p>
$$p(A)=c_0I_m+c_1A+c_2A^2+\cdots+c_nA^n.$$
<p>De constante term wordt dus \(c_0I_m\), want een getal kan je niet bij een matrix optellen. Bij \(p(z)=z^2-4z+3\) hoort zo de matrix \(A^2-4A+3I\).</p>
<h2>De eigenwaarden van \(p(A)\)</h2>
<p>Gebruik de eigenwaardenontbinding (9.1). In een macht van \(A\) valt telkens \(X^{-1}X=I\) weg tussen twee factoren.</p>
$$A^2=XD\underbrace{X^{-1}X}_{I}DX^{-1}=XD^2X^{-1}$$
<p>Zo is ook \(A^k=XD^kX^{-1}\). Een macht van een diagonaalmatrix neem je element per element, dus \(D^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_m^k)\). Tel je de termen op met de coëfficiënten \(c_i\), dan krijg je</p>
$$p(A)=X\,p(D)\,X^{-1},\qquad p(D)=\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big). \tag{9.3}$$
<p>De eigenwaarden van \(p(A)\) zijn dus \(p(\lambda_1),\dots,p(\lambda_m)\), en de eigenvectoren zijn dezelfde als die van \(A\). Dat resultaat heet het <b>spectral mapping theorem</b>. Het geldt ook als \(A\) niet diagonaliseerbaar is, en voor algemenere functies zoals de matrixexponentiële uit §8.2.</p>
<h2>De stelling van Cayley-Hamilton</h2>
<p>Neem voor \(p\) de karakteristieke veelterm \(p_A(z)=\det(zI-A)\). Elke eigenwaarde is een nulpunt, dus \(p_A(\lambda_i)=0\) voor alle \(i\). Volgens (9.3) is dan \(p_A(D)=0\), en dus</p>
$$p_A(A)=0.$$
<p>Dat resultaat heet de <b>stelling van Cayley-Hamilton</b>.</p>
<h2>Een voorbeeld</h2>
<p>Neem een kleine symmetrische matrix. Haar eigenwaarden zijn \(\lambda_1=3\) met eigenvector \(x_1=[1\ \ 1]^T\) en \(\lambda_2=1\) met eigenvector \(x_2=[1\ \ {-1}]^T\).</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad A^2=\begin{bmatrix}5&4\\4&5\end{bmatrix}$$
<p>Voor \(p(z)=z^2-z\) is</p>
$$p(A)=A^2-A=\begin{bmatrix}3&3\\3&3\end{bmatrix}.$$
<p>Nu is \(p(A)x_1=[6\ \ 6]^T=6\,x_1\) en \(p(A)x_2=0\,x_2\). De eigenvectoren blijven dezelfde, en de eigenwaarden zijn \(p(3)=6\) en \(p(1)=0\), zoals (9.3) voorspelt.</p>
<p>De karakteristieke veelterm is \(p_A(z)=(z-2)^2-1=z^2-4z+3\). Vul je \(A\) in, dan vind je inderdaad de nulmatrix.</p>
$$p_A(A)=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}8&4\\4&8\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$$
<h2>Een veelterm als filter</h2>
<p>In de rest van het hoofdstuk pas je \(p(A)\) meestal toe op een vector. Schrijf die vector als combinatie van eigenvectoren, \(b=\sum_{i=1}^m c_ix_i\). Elke \(x_i\) wordt met \(p(\lambda_i)\) vermenigvuldigd, dus</p>
$$p(A)\,b=\sum_{i=1}^m c_i\,p(\lambda_i)\,x_i .$$
<p>De component langs \(x_i\) blijft dus groot als \(|p(\lambda_i)|\) groot is, en verdwijnt als \(p(\lambda_i)=0\). In het voorbeeld is \(b=[1\ \ 0]^T=\tfrac12x_1+\tfrac12x_2\). Met \(p(z)=z-1\) verdwijnt de component bij \(\lambda_2=1\) in één keer.</p>
$$(A-I)\,b=\tfrac12(3-1)\,x_1+\tfrac12(1-1)\,x_2=x_1$$
<p>Met \(p(z)=z^3\) krimpt die component enkel. Na drie stappen is de verhouding tot de component langs \(x_1\) gezakt van \(1\) naar \((\lambda_2/\lambda_1)^3=\tfrac1{27}\). Dat is precies wat de methode van de machten doet.</p></div>`,
    );
    ui.quiz(root, {
      q: "\\(A\\) heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\), en \\(b=x_1+x_2+x_3\\). Welke vector is \\((A-I)(A-2I)\\,b\\)?",
      opts: ["\\(12\\,x_3\\)", "\\(0\\)", "\\(4x_1+2x_2+12x_3\\)"],
      correct: 0,
      why: "De component langs \\(x_i\\) wordt vermenigvuldigd met \\(p(\\lambda_i)=(\\lambda_i-1)(\\lambda_i-2)\\). Dat is \\(0\\) voor \\(\\lambda=1\\) en \\(\\lambda=2\\), en \\(4\\cdot3=12\\) voor \\(\\lambda=5\\).",
    });
  },
});
