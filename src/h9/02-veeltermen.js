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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een veelterm van een matrix, zoals \(A^2-4A+3I\), heeft dezelfde eigenvectoren als \(A\). De eigenwaarden ondergaan gewoon dezelfde veelterm. Pas je \(p(A)\) toe op een vector, dan wordt elke eigenvector in die vector met \(p(\lambda_i)\) vermenigvuldigd. Met een goede keuze van \(p\) versterk je dus sommige eigenvectoren en doe je andere verdwijnen. Alle algoritmes van dit hoofdstuk steunen op dat idee.</p>
<h2>Een veelterm van een matrix</h2>
<p>Bij de analyse van de algoritmes gebruiken we vaak functies van matrices, en meer bepaald veeltermen. Voor een veelterm \(p(z)=\sum_{i=0}^n c_iz^i\) en een matrix \(A\in\mathbb C^{m\times m}\) definiëren we</p>
$$p(A)=c_0I_m+c_1A+c_2A^2+\cdots+c_nA^n.$$
<p>De constante term wordt dus \(c_0I_m\), want een getal kan je niet bij een matrix optellen. Bij \(p(z)=z^2-4z+3\) hoort zo de matrix \(A^2-4A+3I\).</p>
<h2>De eigenwaarden van \(p(A)\)</h2>
<p>Gebruik de eigenwaardenontbinding (9.1). In een macht van \(A\) valt telkens \(X^{-1}X=I\) weg tussen twee factoren.</p>
$$A^2=XD\underbrace{X^{-1}X}_{I}DX^{-1}=XD^2X^{-1}$$
<p>Zo is ook \(A^k=XD^kX^{-1}\) voor elke macht \(k\). Ook de constante term past in die vorm, want \(I=XX^{-1}=XD^0X^{-1}\). Vul je dat in in \(p(A)\), dan staat \(X\) links en \(X^{-1}\) rechts in elke term. Je kan ze dus buiten haakjes brengen.</p>
$$\begin{aligned}p(A)&=c_0I+c_1A+c_2A^2+\dots+c_nA^n\\&=c_0XX^{-1}+c_1XDX^{-1}\\&\quad+c_2XD^2X^{-1}+\dots+c_nXD^nX^{-1}\\&=X\big(c_0I+c_1D+c_2D^2+\dots+c_nD^n\big)X^{-1}\end{aligned}$$
<p>Een macht van een diagonaalmatrix neem je element per element, dus \(D^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_m^k)\). Tussen de haakjes tel je dus diagonaalmatrices op. Het resultaat is opnieuw diagonaal, en op plaats \(i\) staat</p>
$$c_0+c_1\lambda_i+c_2\lambda_i^2+\dots+c_n\lambda_i^n=p(\lambda_i).$$
<p>Voor een \(2\times2\) matrix ziet dat er zo uit.</p>
$$\begin{aligned}&c_0\begin{bmatrix}1&0\\0&1\end{bmatrix}+c_1\begin{bmatrix}\lambda_1&0\\0&\lambda_2\end{bmatrix}+c_2\begin{bmatrix}\lambda_1^2&0\\0&\lambda_2^2\end{bmatrix}\\&=\begin{bmatrix}c_0+c_1\lambda_1+c_2\lambda_1^2&0\\0&c_0+c_1\lambda_2+c_2\lambda_2^2\end{bmatrix}\\&=\begin{bmatrix}p(\lambda_1)&0\\0&p(\lambda_2)\end{bmatrix}\end{aligned}$$
<p>Zo krijg je</p>
$$\begin{aligned}p(A)&=X\,p(D)\,X^{-1},\\p(D)&=\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big).\end{aligned} \tag{9.3}$$
<p>Dat is opnieuw een eigenwaardenontbinding. Vermenigvuldig (9.3) rechts met \(X\), dan krijg je \(p(A)X=X\,p(D)\). Kolom \(i\) van het linkerlid is \(p(A)x_i\). Kolom \(i\) van het rechterlid is \(x_i\) maal het diagonaalelement \(p(\lambda_i)\). Dus is</p>
$$p(A)\,x_i=p(\lambda_i)\,x_i,\qquad i=1,\dots,m.$$
<p>Elke eigenvector \(x_i\) van \(A\) is dus ook een eigenvector van \(p(A)\), met eigenwaarde \(p(\lambda_i)\). De eigenwaarden van \(p(A)\) zijn \(p(\lambda_1),\dots,p(\lambda_m)\). Dat resultaat heet het <b>spectral mapping theorem</b>. Het geldt ook als \(A\) niet diagonaliseerbaar is, en voor algemenere functies zoals de matrixexponentiële uit §8.2.</p>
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
<h2>Wat doet \(p(A)\) met een vector?</h2>
<p>In de rest van het hoofdstuk pas je \(p(A)\) meestal toe op een vector \(b\). Denk aan \(b\) als een mengsel van eigenvectoren. Elke eigenvector \(x_i\) zit erin met een eigen hoeveelheid \(c_i\).</p>
$$b=c_1x_1+c_2x_2+\dots+c_mx_m$$
<p>Volgens (9.3) vermenigvuldigt \(p(A)\) elke eigenvector \(x_i\) met het getal \(p(\lambda_i)\). De richtingen blijven dus dezelfde, maar elke hoeveelheid \(c_i\) krijgt een eigen factor.</p>
$$p(A)\,b=c_1\,p(\lambda_1)\,x_1+c_2\,p(\lambda_2)\,x_2+\dots+c_m\,p(\lambda_m)\,x_m$$
<p>Met de keuze van \(p\) bepaal je dus welke eigenvectoren in het mengsel sterker worden en welke zwakker. Is \(|p(\lambda_i)|\) groot, dan wordt \(x_i\) sterker. Is \(p(\lambda_i)=0\), dan verdwijnt \(x_i\) helemaal uit het mengsel. Daarom noemt men \(p\) soms een <b>filter</b>, zoals een filter die bepaalde tonen uit muziek haalt en andere laat doorklinken.</p>
<p>In het voorbeeld is \(b=[1\ \ 0]^T=\tfrac12x_1+\tfrac12x_2\), dus beide eigenvectoren zitten er even sterk in. De tabel toont wat twee veeltermen met dat mengsel doen.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">veelterm</th><th>factor op \(x_1\), \(p(3)\)</th><th>factor op \(x_2\), \(p(1)\)</th><th>resultaat \(p(A)b\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(p(z)=z-1\)</td><td>\(2\)</td><td>\(0\)</td><td>\(x_1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(p(z)=z^3\)</td><td>\(27\)</td><td>\(1\)</td><td>\(\tfrac{27}2x_1+\tfrac12x_2\)</td></tr></tbody></table></div>
<p>Met \(p(z)=z-1\) verdwijnt \(x_2\) in één keer, want die veelterm is nul in \(\lambda_2=1\). Met \(p(z)=z^3\) blijft \(x_2\) erin, maar wordt \(x_1\) 27 keer sterker. De verhouding tussen beide is gezakt van \(1\) naar \(\tfrac1{27}=(\lambda_2/\lambda_1)^3\). Dat is precies wat de methode van de machten doet.</p>
<p>Waarom kiest de methode van de machten dan niet gewoon \(p(z)=z-1\)? Die veelterm haalt \(x_2\) enkel weg omdat je weet dat \(\lambda_2=1\). Bij een echte matrix ken je de eigenwaarden niet. Met \(m\) eigenwaarden zou je bovendien alle \(m-1\) andere moeten kennen om \(x_1\) alleen over te houden.</p>
$$p(z)=(z-\lambda_2)(z-\lambda_3)\cdots(z-\lambda_m)$$
<p>De methode van de machten kiest daarom \(p(z)=z^k\). Die veelterm heeft geen kennis van de eigenwaarden nodig. Hij versterkt vanzelf de eigenvector met de grootste \(|\lambda|\), maar wel geleidelijk, met factor \(|\lambda_2/\lambda_1|\) per stap. De latere algoritmes gebruiken wel nulpunten, maar dan op schattingen van de eigenwaarden. Hoe beter de schatting, hoe sterker de bijhorende eigenvector wegvalt.</p></div>`,
    );
    ui.quiz(root, {
      q: "\\(A\\) heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\), en \\(b=x_1+x_2+x_3\\). Welke vector is \\((A-I)(A-2I)\\,b\\)?",
      opts: ["\\(12\\,x_3\\)", "\\(0\\)", "\\(4x_1+2x_2+12x_3\\)"],
      correct: 0,
      why: "De component langs \\(x_i\\) wordt vermenigvuldigd met \\(p(\\lambda_i)=(\\lambda_i-1)(\\lambda_i-2)\\). Dat is \\(0\\) voor \\(\\lambda=1\\) en \\(\\lambda=2\\), en \\(4\\cdot3=12\\) voor \\(\\lambda=5\\).",
    });
  },
});
