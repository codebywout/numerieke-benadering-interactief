/* =====================================================================
   Hoofdstuk 9 · stap 12: Preliminaire resultaten (§9.2.2, §9.2.2.1)
   ===================================================================== */

lessons.push({
  id: "h9-verschuivingen",
  title: "Verschuivingen en afsplitsen",
  lead: "Waarom werkt het QR-algoritme? Een variant van deelruimte-iteratie met verschuivingen legt het uit. Die variant gebruik je zelf niet, maar het QR-algoritme doet impliciet hetzelfde.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Deelruimte-iteratie met een veelterm</h2>
<p>Vanaf een Hessenberg-matrix bepaal je de eigenwaarden stap voor stap. Om te begrijpen waarom dat werkt, bekijken we eerst een variant van deelruimte-iteratie.</p>
<p>Neem \(\ell\) <b>verschuivingen</b> \(\rho_1,\dots,\rho_\ell\in\mathbb C\), met \(\ell\) een klein natuurlijk getal zoals 1, 2 of 4. Daarmee definiëren we de veelterm</p>
$$p(z)=\prod_{i=1}^{\ell}(z-\rho_i).$$
<p>We passen deelruimte-iteratie op twee punten aan. We itereren op de volledige ruimte, dus \(n=m\). En we itereren niet met \(A\), maar met</p>
$$p(A)=(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I).$$
<p>Vanaf \(Q_0=I_m\) bereken je zo de matrices \(Q_k=[q_1^{(k)}\ \cdots\ q_m^{(k)}]\) met de iteratie</p>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.15}$$
<p>Omdat een QR-factorisatie een geneste basis opbouwt, geldt voor elke \(j\)</p>
$$\begin{aligned}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle&=\langle p(A)^ke_1,\dots,p(A)^ke_j\rangle\\&=p(A)^k\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m, \end{aligned}\tag{9.16}$$
<p>met \(e_i\) de \(i\)-de eenheidsvector, de \(i\)-de kolom van \(Q_0\).</p>
<h2>De rol van de verschuivingen</h2>
<p>Met de eigenwaardenontbinding (9.1) is</p>
$$p(A)=X\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big)X^{-1}.$$
<p>Volgens het spectral mapping theorem blijven de eigenvectoren dezelfde, en wordt \(p\) op elke eigenwaarde apart toegepast. Stel nu dat de \(\ell\) verschuivingen goede schattingen zijn van precies \(\ell\) eigenwaarden van \(A\). Dan is \(|p(z)|\) klein in die eigenwaarden, maar niet in de andere. Orden de eigenwaarden nu zo dat</p>
$$|p(\lambda_1)|\ge|p(\lambda_2)|\ge\dots\ge|p(\lambda_m)| .$$
<p>Dan zijn \(\lambda_{m-\ell+1},\dots,\lambda_m\) de \(\ell\) eigenwaarden die het dichtst bij de verschuivingen liggen, en \(\lambda_1,\dots,\lambda_{m-\ell}\) de andere. Met de iteratie (9.15) geldt</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_{m-\ell}^{(k)}\rangle=\langle x_1,\dots,x_{m-\ell}\rangle ,$$
<p>met convergentiefactor</p>
$$\rho=\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right| .$$
<p>Hoe beter de verschuivingen de eigenwaarden benaderen, hoe kleiner \(\rho\) en hoe sneller de convergentie.</p>
<h2>Een voorbeeld</h2>
<p>Neem een matrix met eigenwaarden \(1\), \(2\) en \(5\), en één verschuiving \(\rho=1.9\). Dan is \(p(z)=z-1.9\), met \(|p(5)|=3.1\), \(|p(1)|=0.9\) en \(|p(2)|=0.1\). De eigenwaarde 2 ligt het dichtst bij de verschuiving en komt achteraan in de ordening. De ruimte van de eerste twee kolommen convergeert naar \(\langle x_5,x_1\rangle\), met factor \(0.1/0.9\approx0.11\). Met \(\rho=1.99\) zou die factor \(0.01/0.99\approx0.01\) zijn.</p>
<h2>Een blok afsplitsen</h2>
<p>Is er convergentie, dan kan je de \(\ell\) eigenwaarden \(\lambda_{m-\ell+1},\dots,\lambda_m\) met volle precisie berekenen. Dat volgt uit de volgende stelling. Het bewijs is een oefening.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.2.4",
        tex`<p>Neem een matrix \(A\in\mathbb C^{m\times m}\) met eigenvectoren \(x_1,\dots,x_m\) bij de eigenwaarden \(\lambda_1,\dots,\lambda_m\), en \(\ell\in\mathbb N\) met \(\ell\lt m\). Zij \(Q\in\mathbb C^{m\times m}\) een unitaire matrix waarvan de eerste \(m-\ell\) kolommen een basis vormen van \(\langle x_1,\dots,x_{m-\ell}\rangle\). Dan is</p>
$$Q^*AQ=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix}, \tag{9.17}$$
<p>met \(S_{11}\in\mathbb C^{(m-\ell)\times(m-\ell)}\), \(S_{12}\in\mathbb C^{(m-\ell)\times\ell}\) en \(S_{22}\in\mathbb C^{\ell\times\ell}\).</p>`,
        "afsplitsen van ℓ eigenwaarden",
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Uit (9.17) volgt dat de eigenwaarden van \(A\) die van \(S_{11}\) zijn, samen met die van \(S_{22}\). Omdat \(\ell\) heel klein is, bereken je de eigenwaarden van \(S_{22}\) rechtstreeks. Daarna zou je de hele procedure kunnen herhalen met \(S_{11}\), die \(\ell\) rijen en kolommen kleiner is dan \(A\), en weer een blok van \(\ell\) eigenwaarden afsplitsen, enzovoort.</p>
<p>De volgende lessen beschrijven een proces dat hiermee wiskundig equivalent is, maar veel minder rekenwerk vraagt. Het buit uit dat de matrix vooraf in Hessenberg-vorm gebracht is, en dat die vorm over de iteraties behouden blijft.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een matrix heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\). Welke verschuiving geeft de snelste convergentie naar het afsplitsen van \\(\\lambda=2\\)?",
      opts: ["\\(\\rho=0\\)", "\\(\\rho=1.99\\)", "\\(\\rho=5\\)"],
      correct: 1,
      why: "Met \\(\\rho=1.99\\) is \\(|p(2)|=0.01\\) heel klein tegenover \\(|p(1)|=0.99\\) en \\(|p(5)|=3.01\\). De factor is dan ongeveer \\(0.01\\).",
    });
  },
});
