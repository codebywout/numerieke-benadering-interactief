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
<p>Voor een veelterm \(p(z)=\sum_{i=0}^n c_iz^i\) en een matrix \(A\in\mathbb C^{m\times m}\) definiëren we</p>
$$p(A)=c_0I_m+c_1A+c_2A^2+\cdots+c_nA^n.$$
<p>Let op de constante term. Die wordt \(c_0I_m\), want een getal kan je niet bij een matrix optellen.</p>
<h2>De eigenwaarden van \(p(A)\)</h2>
<p>Vul de eigenwaardenontbinding \(A=XDX^{-1}\) uit (9.1) in. In een macht van \(A\) valt \(X^{-1}X=I\) telkens weg.</p>
$$A^2=XD\underbrace{X^{-1}X}_{I}DX^{-1}=XD^2X^{-1},\qquad A^k=XD^kX^{-1}$$
<p>Elke term van \(p(A)\) heeft dus \(X\) links en \(X^{-1}\) rechts. Breng die buiten haakjes.</p>
$$\begin{aligned}p(A)&=X\big(c_0I+c_1D+\dots+c_nD^n\big)X^{-1}\\&=X\,p(D)\,X^{-1},\\p(D)&=\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big).\end{aligned} \tag{9.3}$$
<p>Dat is opnieuw een eigenwaardenontbinding, met dezelfde \(X\). Voor elke eigenvector van \(A\) geldt dus</p>
$$p(A)\,x_i=p(\lambda_i)\,x_i,\qquad i=1,\dots,m.$$
<p>De eigenvectoren blijven dezelfde, en de eigenwaarden worden \(p(\lambda_1),\dots,p(\lambda_m)\). Dat is het <b>spectral mapping theorem</b>. Het geldt ook als \(A\) niet diagonaliseerbaar is, en voor algemenere functies zoals de matrixexponentiële uit §8.2.</p>
<h2>De stelling van Cayley-Hamilton</h2>
<p>Neem voor \(p\) de karakteristieke veelterm \(p_A(z)=\det(zI-A)\). Elke eigenwaarde is een nulpunt, dus \(p_A(D)=0\). Met (9.3) volgt de <b>stelling van Cayley-Hamilton</b>.</p>
$$p_A(A)=0$$
<h2>Een voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(p(z)=z^2-z\) en een matrix met \(\lambda_1=3\), \(x_1=[1\ \ 1]^T\) en \(\lambda_2=1\), \(x_2=[1\ \ {-1}]^T\).</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$$
<h4>1. Bereken \(p(A)\)</h4>
$$p(A)=A^2-A=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}2&1\\1&2\end{bmatrix}=\begin{bmatrix}3&3\\3&3\end{bmatrix}$$
<h4>2. Pas toe op de eigenvectoren</h4>
$$p(A)x_1=\begin{bmatrix}6\\6\end{bmatrix}=6\,x_1,\qquad p(A)x_2=\begin{bmatrix}0\\0\end{bmatrix}=0\,x_2$$
<h4>3. Vergelijk met (9.3)</h4>
$$p(3)=9-3=6,\qquad p(1)=1-1=0$$
<h4>4. Controleer Cayley-Hamilton</h4>
<p>De karakteristieke veelterm is \(p_A(z)=z^2-4z+3\).</p>
$$A^2-4A+3I=\begin{bmatrix}5&4\\4&5\end{bmatrix}-\begin{bmatrix}8&4\\4&8\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}=0$$
<p><b>Besluit.</b> \(p(A)\) heeft dezelfde eigenvectoren als \(A\), met eigenwaarden \(p(3)=6\) en \(p(1)=0\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat doet \(p(A)\) met een vector?</h2>
<p>De algoritmes passen \(p(A)\) toe op een vector \(b\). Schrijf \(b\) als combinatie van eigenvectoren.</p>
$$\begin{aligned}b&=c_1x_1+\dots+c_mx_m\\p(A)\,b&=c_1\,p(\lambda_1)\,x_1+\dots+c_m\,p(\lambda_m)\,x_m\end{aligned}$$
<p>Elke component krijgt haar eigen factor \(p(\lambda_i)\). Met de keuze van \(p\) bepaal je dus welke eigenvectoren sterker worden en welke verdwijnen.</p>
<p>Neem de matrix uit het voorbeeld en \(b=[1\ \ 0]^T=\tfrac12x_1+\tfrac12x_2\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">veelterm</th><th>factor op \(x_1\)</th><th>factor op \(x_2\)</th><th>\(p(A)b\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(p(z)=z-1\)</td><td>\(p(3)=2\)</td><td>\(p(1)=0\)</td><td>\(x_1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(p(z)=z^3\)</td><td>\(p(3)=27\)</td><td>\(p(1)=1\)</td><td>\(\tfrac{27}2x_1+\tfrac12x_2\)</td></tr></tbody></table></div>
<ul>
<li>\(p(z)=z-1\) haalt \(x_2\) in één keer weg. Daarvoor moet je \(\lambda_2=1\) wel kennen. De latere algoritmes gebruiken daarom schattingen van de eigenwaarden.</li>
<li>\(p(z)=z^3\) vraagt geen voorkennis, maar maakt \(x_2\) enkel relatief kleiner. Dat doet de methode van de machten, met \(p(z)=z^k\).</li>
</ul></div>`,
    );
    ui.quiz(root, {
      q: "\\(A\\) heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\), en \\(b=x_1+x_2+x_3\\). Welke vector is \\((A-I)(A-2I)\\,b\\)?",
      opts: ["\\(12\\,x_3\\)", "\\(0\\)", "\\(4x_1+2x_2+12x_3\\)"],
      correct: 0,
      why: "De component langs \\(x_i\\) wordt vermenigvuldigd met \\(p(\\lambda_i)=(\\lambda_i-1)(\\lambda_i-2)\\). Dat is \\(0\\) voor \\(\\lambda=1\\) en \\(\\lambda=2\\), en \\(4\\cdot3=12\\) voor \\(\\lambda=5\\).",
    });
  },
});
