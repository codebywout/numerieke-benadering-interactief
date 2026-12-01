/* =====================================================================
   Hoofdstuk 9 · stap 7: Benaderen van eigenwaarden (§9.1.3.2)
   ===================================================================== */

lessons.push({
  id: "h9-ritz",
  title: "Eigenwaarden benaderen: Ritz-waarden",
  lead: "Hoe haal je eigenwaarden uit de Krylov-ruimte? Je lost een klein eigenwaardenprobleem op met de matrix \\(H_k\\), die Arnoldi al gratis oplevert.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het residu loodrecht op de Krylov-ruimte</h2>
<p>In de \(k\)-de iteratie zoeken we een benadering \((\lambda,q)\) van een eigenpaar, met \(q\in\mathcal K_k(A,b)\). Let op, deze \(q\) is de benaderende eigenvector en dus geen kolom \(q_j\) van \(Q_k\). Omdat de kolommen \(q_1,\dots,q_k\) een orthonormale basis van \(\mathcal K_k(A,b)\) zijn, is \(q\) een combinatie van die kolommen.</p>
$$q=y_1q_1+\dots+y_kq_k=Q_ky,\qquad y\in\mathbb C^k$$
<p>We willen dat het <b>residu</b> bijna nul is.</p>
$$r(\lambda,y)=(A-\lambda I)Q_ky\approx0$$
<p>Gelijkheid eisen is veel te streng. Als \(r=0\), dan is \(Aq=\lambda q\), en dan ligt \(Aq\) in \(\mathcal K_k(A,b)\). Dat is meestal niet zo. De vector \(q\) is een combinatie van \(b,Ab,\dots,A^{k-1}b\), dus \(Aq\) is een combinatie van \(Ab,A^2b,\dots,A^kb\). Door de term met \(A^kb\) steekt \(Aq\) uit \(\mathcal K_k\) in de richting van \(q_{k+1}\). Volgens (9.8) is dat uitstekende stuk precies \(h_{k+1,k}\,y_k\,q_{k+1}\).</p>
<p>Het residu bestaat dus uit een stuk in \(\mathcal K_k\) en een stuk loodrecht erop. Het tweede stuk kunnen we met \(\lambda\) en \(y\) niet wegwerken. Het eerste stuk wel. Daarom eisen we dat de orthogonale projectie van het residu op de Krylov-ruimte nul is, dus \(P_{\langle q_1,\dots,q_k\rangle}\,r(\lambda,y)=0\). Anders gezegd, het residu staat loodrecht op \(\mathcal K_k\). Dat zijn precies \(k\) voorwaarden, evenveel als er vrijheden in \(y\) en \(\lambda\) zijn als je \(y\) normeert. Volgens (2.15) is die projectie \(Q_kQ_k^*\), en zo krijg je</p>
$$\begin{aligned}Q_kQ_k^*(A-\lambda I)Q_ky&=0\\ \iff\ Q_k\big(Q_k^*AQ_ky-\lambda y\big)&=0\\ \iff\ \big(Q_k^*AQ_k\big)\,y&=\lambda y.\end{aligned}$$
<p>We moeten dus het eigenwaardenprobleem van de \(k\times k\) matrix \(Q_k^*AQ_k\) oplossen. Een groot voordeel van Arnoldi is dat je die matrix niet meer moet uitrekenen. Vermenigvuldig (9.8) links met \(Q_k^*\). Omdat \(Q_k^*Q_k=I\) en \(Q_k^*q_{k+1}=0\), valt de laatste term weg, en blijft er</p>
$$Q_k^*AQ_k=H_k .$$
<h2>Ritz-waarden</h2>
<p>In de \(k\)-de stap van Algoritme 6 vind je dus benaderingen van eigenwaarden van \(A\in\mathbb C^{m\times m}\) door alle eigenwaarden van \(H_k\in\mathbb C^{k\times k}\) te berekenen, bijvoorbeeld met het algoritme van §9.2. De elementen van \(H_k\) komen uit het Gram-Schmidt-proces. Deze eigenwaarden heten <b>Ritz-waarden</b>. Merk op dat \(H_k\) voor alle \(1\le k\le m-1\) een deelmatrix is van \(H_{k+1}\). Elke iteratie voegt er een rij en een kolom aan toe.</p>
<h2>Een klein voorbeeld</h2>
<p>We gaan verder met \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). Na één stap is \(H_1=[2.5]\), dus de enige Ritz-waarde is \(2.5\). Na twee stappen heeft \(H_2\) de vorm \(\begin{bmatrix}a&c\\c&a\end{bmatrix}\), met eigenwaarden \(a\pm c\).</p>
$$H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix},\qquad\theta=2.5\pm\tfrac{\sqrt5}2\approx1.382\ \text{ en }\ 3.618$$
<p>De tabel toont alle stappen. De buitenste Ritz-waarden naderen het snelst de buitenste eigenwaarden \(1\) en \(4\). Bij \(k=4\) is \(\mathcal K_4=\mathbb R^4\), en dan zijn de Ritz-waarden exact.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>Ritz-waarden</th><th>\(h_{k+1,k}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>2.5</td><td>1.1180</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>1.382, 3.618</td><td>0.8944</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>1.068, 2.5, 3.932</td><td>0.6708</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>1, 2, 3, 4</td><td>0</td></tr></tbody></table></div>
<h2>Voorbeeld 9.3</h2>
<p>Neem de diagonaalmatrix hieronder, en voor \(b\) de vector met alle elementen gelijk aan 1. Het spectrum bestaat uit een dichte groep eigenwaarden in \([0,2]\) en twee losse eigenwaarden \(2.5\) en \(3\).</p>
$$A=\operatorname{diag}(0,\,0.01,\,0.02,\dots,1.99,\,2,\,2.5,\,3)\in\mathbb R^{203\times203}$$
<p>De tabel geeft de drie grootste Ritz-waarden, vanaf \(k=3\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\lambda_{k-2}^{(k)}\)</th><th>\(\lambda_{k-1}^{(k)}\)</th><th>\(\lambda_k^{(k)}\)</th></tr></thead><tbody>
${[
  [1, "", "", "1.0172414"],
  [2, "", "0.4630208", "1.6737321"],
  [3, "0.2879595", "1.2830703", "2.2281918"],
  [4, "0.8569504", "1.6886660", "2.8191520"],
  [5, "1.2853930", "1.8716956", "2.9569284"],
  [6, "1.6377214", "2.1094416", "2.9863859"],
  [7, "1.8084728", "2.3914197", "2.9974232"],
  [8, "1.8782509", "2.4814854", "2.9997497"],
  [9, "1.9163200", "2.4971726", "2.9999807"],
  [10, "1.9397762", "2.4995774", "2.9999986"],
]
  .map(
    (r) =>
      `<tr><td style="text-align:left;font-family:inherit">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`,
  )
  .join("")}
</tbody></table></div>
<p>De grootste Ritz-waarde nadert snel \(3\), de tweede nadert \(2.5\), en de derde schuift naar de rand van de groep bij \(2\). In de tiende stap los je een eigenwaardenprobleem van \(10\times10\) op, terwijl het oorspronkelijke probleem dimensie 203 heeft.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom hoef je \\(Q_k^*AQ_k\\) bij Arnoldi niet uit te rekenen?",
      opts: [
        "Omdat die matrix gelijk is aan \\(H_k\\), waarvan Gram-Schmidt de elementen al berekend heeft",
        "Omdat \\(Q_k\\) unitair is, zodat \\(Q_k^*AQ_k=A\\)",
        "Omdat we enkel de grootste eigenwaarde nodig hebben",
      ],
      correct: 0,
      why: "Dat volgt uit (9.8) na vermenigvuldiging met \\(Q_k^*\\). De matrix \\(Q_k\\) is \\(m\\times k\\), dus \\(Q_k^*AQ_k\\) is een kleine \\(k\\times k\\) matrix.",
    });
  },
});
