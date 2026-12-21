/* =====================================================================
   Hoofdstuk 9 · stap 12: Preliminaire resultaten (§9.2.2, §9.2.2.1)
   ===================================================================== */

/* figuur: |p(z)| = |z − 1.9| met de waarden in de eigenwaarden 1, 2 en 5 */
function figVerschuiving() {
  return ui.plot({
    x: [0, 5.5],
    y: [0, 3.8],
    width: 560,
    height: 230,
    xlabel: "z",
    ylabel: "|p(z)|",
    aria: "de factor |z − 1.9| is klein in de eigenwaarde 2, groter in 1 en het grootst in 5",
    series: [
      { pts: [[0, 1.9], [1.9, 0], [5.5, 3.6]], color: "var(--accent)", label: "|z − 1.9|" },
      { pts: [[1, 0.9], [5, 3.1]], noLine: true, marker: true, r: 5, color: "var(--accent)", label: "eigenwaarden 1 en 5" },
      { pts: [[2, 0.1]], noLine: true, marker: true, r: 5, color: "var(--hot)", label: "eigenwaarde 2, bijna nul" },
    ],
  });
}

lessons.push({
  id: "h9-verschuivingen",
  title: "Verschuivingen en afsplitsen",
  lead: "Hoe vind je alle eigenwaarden van een matrix? Je splitst telkens rechtsonder een klein blok af en gaat verder met wat overblijft. Verschuivingen zorgen dat dat snel gaat.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Deelruimte-iteratie met een veelterm</h2>
<p>Deze variant van deelruimte-iteratie voer je in de praktijk niet uit. Ze verklaart wel waarom het QR-algoritme werkt. Kies \(\ell\) <b>verschuivingen</b> \(\rho_1,\dots,\rho_\ell\in\mathbb C\), met \(\ell\) klein, bijvoorbeeld 1, 2 of 4. Ze bepalen de veelterm</p>
$$p(z)=\prod_{i=1}^{\ell}(z-\rho_i).$$
<p>We passen deelruimte-iteratie op twee punten aan.</p>
<ul>
<li>We itereren op de volledige ruimte, dus \(n=m\) en \(Q_0=I_m\).</li>
<li>We itereren niet met \(A\), maar met \(p(A)=(A-\rho_1I)\cdots(A-\rho_\ell I)\).</li>
</ul>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.15}$$
<p>De QR-factorisatie bouwt een geneste basis op, dus voor elke \(j\) is</p>
$$\begin{aligned}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle&=\langle p(A)^ke_1,\dots,p(A)^ke_j\rangle\\&=p(A)^k\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m, \end{aligned}\tag{9.16}$$
<p>met \(e_i\) de \(i\)-de eenheidsvector.</p>
<h2>Waarom de verschuivingen helpen</h2>
<p>Volgens (9.3) heeft \(p(A)\) dezelfde eigenvectoren als \(A\), met eigenwaarden \(p(\lambda_i)\). Kies de verschuivingen als goede schattingen van precies \(\ell\) eigenwaarden. Dan is \(|p|\) klein in die \(\ell\) eigenwaarden, en niet in de andere. Nummer de eigenwaarden nu zo dat</p>
$$|p(\lambda_1)|\ge|p(\lambda_2)|\ge\dots\ge|p(\lambda_m)| .$$
<p>De \(\ell\) eigenwaarden dichtst bij de verschuivingen staan dan achteraan. De iteratie (9.15) geeft</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_{m-\ell}^{(k)}\rangle=\langle x_1,\dots,x_{m-\ell}\rangle ,$$
<p>met convergentiefactor</p>
$$\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right| .$$
<p>Hoe beter de verschuivingen, hoe kleiner de teller en hoe sneller de convergentie.</p>
<h2>Een blok afsplitsen</h2>
<p>Na convergentie kan je de \(\ell\) eigenwaarden \(\lambda_{m-\ell+1},\dots,\lambda_m\) met volle precisie berekenen. Het bewijs is een oefening.</p></div>`,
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
      tex`<div class="prose"><p><b>Waarom staan daar nullen?</b> De eerste \(m-\ell\) kolommen van \(Q\) spannen een ruimte van eigenvectoren op. \(A\) beeldt die ruimte op zichzelf af. Voor \(j\le m-\ell\) heeft \(Aq_j\) dus geen component volgens de laatste \(\ell\) kolommen, en zijn de laatste \(\ell\) elementen van kolom \(j\) nul.</p>
<p><b>Wat heb je eraan?</b> De eigenwaarden van \(A\) zijn die van \(S_{11}\) samen met die van \(S_{22}\).</p>
<ol>
<li>\(S_{22}\) is heel klein, dus zijn eigenwaarden bereken je rechtstreeks.</li>
<li>Herhaal alles met \(S_{11}\), die \(\ell\) rijen en kolommen kleiner is dan \(A\).</li>
</ol>
<h2>Een voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een Hessenberg-matrix met eigenwaarden \(1\), \(2\) en \(5\), en één verschuiving \(\rho_1=1.9\). Dus is \(\ell=1\) en \(p(z)=z-1.9\).</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix}$$
<h4>1. De factor bij elke eigenwaarde</h4>
$$|p(5)|=3.1,\qquad|p(1)|=0.9,\qquad|p(2)|=0.1$$
<figure class="fig-plot">${figVerschuiving()}</figure>
<p>De eigenwaarde \(2\) komt achteraan en splitst dus af. De convergentiefactor is \(0.1/0.9\approx0.11\).</p>
<h4>2. Itereer met (9.15)</h4>
<p>\(Q_k^*AQ_k\) blijft hier een Hessenberg-matrix. Linksonder moet dus maar één element naar nul, \(s_{32}\). De tabel toont \(|s_{32}|\) voor drie verschuivingen, met onderaan de factor per stap.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\rho_1=0\)</th><th>\(\rho_1=1.9\)</th><th>\(\rho_1=1.99\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(8.0\cdot10^{-1}\)</td><td>\(7.0\cdot10^{-2}\)</td><td>\(7.1\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>\(1.5\cdot10^{-1}\)</td><td>\(8.8\cdot10^{-4}\)</td><td>\(6.6\cdot10^{-7}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>\(3.2\cdot10^{-2}\)</td><td>\(1.1\cdot10^{-5}\)</td><td>\(6.7\cdot10^{-11}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">factor</td><td>\(1/2\)</td><td>\(0.11\)</td><td>\(0.01\)</td></tr>
</tbody></table></div>
<h4>3. Splits af</h4>
<p>Na drie stappen met \(\rho_1=1.9\) is</p>
$$Q_3^*AQ_3\approx\left[\begin{array}{cc|c}4.976&-1.232&0.243\\-0.077&1.025&0.781\\\hline0&0.00088&1.999\end{array}\right].$$
<p><b>Besluit.</b> Behandel \(0.00088\) als nul. Dan is \(S_{22}=[1.999]\) een benadering van \(2\), en ga je verder met het \(2\times2\) blok linksboven. Een betere verschuiving geeft veel snellere convergentie.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat volgt</h2>
<p>Elke stap van (9.15) vraagt het volledige product \(p(A)Q_{k-1}\), en dat is te duur. De volgende lessen beschrijven een proces dat wiskundig hetzelfde doet met veel minder rekenwerk. Het buit uit dat de matrix vooraf in Hessenberg-vorm staat, en dat die vorm over de iteraties behouden blijft.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een matrix heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\). Welke verschuiving geeft de snelste convergentie naar het afsplitsen van \\(\\lambda=2\\)?",
      opts: ["\\(\\rho=0\\)", "\\(\\rho=1.99\\)", "\\(\\rho=5\\)"],
      correct: 1,
      why: "Met \\(\\rho=1.99\\) is \\(|p(2)|=0.01\\) heel klein tegenover \\(|p(1)|=0.99\\) en \\(|p(5)|=3.01\\). De factor is dan ongeveer \\(0.01\\).",
    });
  },
});
