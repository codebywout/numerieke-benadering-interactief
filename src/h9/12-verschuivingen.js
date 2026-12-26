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

/* afsplitsen: een nulblok linksonder, daarna verder met S11 */
function afsplitsFiguur() {
  const s = 20, y = 32, pijl = (x, t) => cvLijn(x, 82, x + 58, 82, "stroke:var(--muted)") + `<polygon points="${x + 68},82 ${x + 57},77 ${x + 57},87" style="fill:var(--muted)"/>` + cvTekst(x + 34, 72, t, "var(--muted)");
  return cvSvg(160, "de laatste rij krijgt nullen, het hoekelement rechtsonder is een eigenwaarde en je gaat verder met het grote blok linksboven",
    hesRooster(10, y, 5, s, "A", () => ["var(--accent)"])
    + pijl(120, "itereer")
    + hesRooster(198, y, 5, s, "Q*AQ", (i, j) => (i === 4 ? (j === 4 ? ["var(--warm)"] : [null, "0", "var(--hot)"]) : j === 4 ? ["var(--muted)"] : ["var(--accent)"]))
    + pijl(308, "herhaal")
    + hesRooster(388, y, 4, s, "S₁₁", () => ["var(--accent)"])
    + cvTekst(288, 152, "eigenwaarde", "var(--warm)"));
}

/* de grootte van |λ| en van |λ − 1.9| voor de eigenwaarden 5, 2 en 1 */
function schuifFiguur() {
  let h = "";
  [["zonder verschuiving: |λ|", [[5, 5], [2, 2], [1, 1]]], ["met ρ = 1.9: |λ − 1.9|", [[5, 3.1], [1, 0.9], [2, 0.1]]]].forEach(([titel, d], p) => {
    const x = 30 + p * 240;
    h += cvTekst(x + 90, 18, titel, "var(--muted)") + cvLijn(x, 128, x + 180, 128);
    d.forEach(([l, v], i) => {
      const m = x + 34 + i * 56, kl = i === 2 ? "var(--hot)" : "var(--accent)";
      h += `<rect x="${m - 14}" y="${128 - v * 17}" width="28" height="${v * 17}" style="fill:${kl}"/>` + cvTekst(m, 121 - v * 17, v, kl) + cvTekst(m, 147, "λ = " + l, "var(--muted)");
    });
  });
  return cvSvg(156, "zonder verschuiving is de kleinste waarde de helft van de voorlaatste, met verschuiving 1.9 is ze negen keer kleiner", h);
}

lessons.push({
  id: "h9-verschuivingen",
  title: "Verschuivingen en afsplitsen",
  lead: "Hoe vind je alle eigenwaarden van een matrix? Je splitst telkens rechtsonder een klein blok af en gaat verder met wat overblijft. Verschuivingen zorgen dat dat snel gaat.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het plan</h2>
<p>Je zoekt een unitaire \(Q\) zodat \(Q^*AQ\) linksonder nullen heeft. Dan kan je rechtsonder een klein blok <b>afsplitsen</b>. Daar lees je een of enkele eigenwaarden af, en met de rest doe je hetzelfde opnieuw.</p>
${afsplitsFiguur()}
<p>Er zijn dus twee vragen.</p>
<ol>
<li><b>Hoe vind je zo'n \(Q\)?</b> Met deelruimte-iteratie.</li>
<li><b>Hoe gaat dat snel?</b> Met verschuivingen.</li>
</ol>
<h2>Deelruimte-iteratie met een veelterm</h2>
<p>Kies \(\ell\) <b>verschuivingen</b> \(\rho_1,\dots,\rho_\ell\in\mathbb C\), met \(\ell\) klein, bijvoorbeeld 1, 2 of 4. Ze bepalen de veelterm</p>
$$p(z)=\prod_{i=1}^{\ell}(z-\rho_i).$$
<p>We passen deelruimte-iteratie op twee punten aan.</p>
<ul>
<li>We itereren op de volledige ruimte, dus \(n=m\) en \(Q_0=I_m\).</li>
<li>We itereren niet met \(A\), maar met \(p(A)=(A-\rho_1I)\cdots(A-\rho_\ell I)\).</li>
</ul>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.15}$$
<p>De QR-factorisatie bouwt een geneste basis op, dus voor elke \(j\) is</p>
$$\begin{aligned}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle&=\langle p(A)^ke_1,\dots,p(A)^ke_j\rangle\\&=p(A)^k\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m, \end{aligned}\tag{9.16}$$
<p>met \(e_i\) de \(i\)-de eenheidsvector. In woorden: de eerste \(j\) kolommen doen op zichzelf al deelruimte-iteratie met \(j\) vectoren. Dat geldt voor alle \(j\) tegelijk.</p>
<p>In de praktijk voer je deze variant niet uit. Ze verklaart wel waarom het QR-algoritme werkt.</p>
<h2>Waarom de verschuivingen helpen</h2>
<p>Volgens (9.3) heeft \(p(A)\) dezelfde eigenvectoren als \(A\), met eigenwaarden \(p(\lambda_i)\). Niet \(|\lambda_i|\) telt dus, maar \(|p(\lambda_i)|\). Nummer de eigenwaarden daarom zo dat</p>
$$|p(\lambda_1)|\ge|p(\lambda_2)|\ge\dots\ge|p(\lambda_m)| .$$
<p>Kies de verschuivingen als goede schattingen van precies \(\ell\) eigenwaarden. Daar is \(|p|\) klein, en in de andere niet. Die \(\ell\) eigenwaarden staan dus achteraan. De iteratie (9.15) geeft</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_{m-\ell}^{(k)}\rangle=\langle x_1,\dots,x_{m-\ell}\rangle ,$$
<p>met convergentiefactor</p>
$$\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right| .$$
<p>Voor de eigenwaarden \(1\), \(2\) en \(5\), met \(\ell=1\), is dat het laatste staafje gedeeld door het voorlaatste.</p>
${schuifFiguur()}
<p>Zonder verschuiving is de factor \(1/2\), en met \(\rho=1.9\) nog maar \(0.1/0.9\approx0.11\). Een verschuiving doet dus twee dingen: ze <b>kiest</b> welke eigenwaarde afsplitst, en ze maakt de convergentie <b>sneller</b> naarmate ze beter is.</p>
<h2>Een blok afsplitsen</h2>
<p>Na convergentie spannen de eerste \(m-\ell\) kolommen van \(Q_k\) een ruimte van eigenvectoren op. Volgens de volgende stelling krijg je dan precies de nullen uit het plan.</p></div>`,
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
      P(tex`<p>De cursus laat dit bewijs als oefening. Noem \(\mathcal D=\langle x_1,\dots,x_{m-\ell}\rangle=\langle q_1,\dots,q_{m-\ell}\rangle\).</p>
<ol>
<li>Het element op rij \(i\) en kolom \(j\) van \(Q^*AQ\) is \(q_i^*Aq_j\).</li>
<li>Neem \(j\le m-\ell\), een van de eerste kolommen. Dan ligt \(q_j\) in \(\mathcal D\). \(A\) rekt elke eigenvector enkel uit, dus ook \(Aq_j\) ligt in \(\mathcal D\).</li>
<li>Neem \(i\gt m-\ell\), een van de laatste \(\ell\) rijen. Dan staat \(q_i\) loodrecht op \(q_1,\dots,q_{m-\ell}\), en dus op heel \(\mathcal D\).</li>
</ol>
<p>Samen is \(q_i^*Aq_j=0\). Dat is het nulblok linksonder.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p><b>Wat heb je eraan?</b> De eigenwaarden van \(A\) zijn die van \(S_{11}\) samen met die van \(S_{22}\).</p>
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
<p>De eigenwaarde \(2\) heeft de kleinste waarde. Ze komt achteraan en splitst dus af, met convergentiefactor \(0.1/0.9\approx0.11\).</p>
<h4>2. Itereer met (9.15)</h4>
<p>\(Q_k^*AQ_k\) blijft hier een Hessenberg-matrix. Op de laatste rij moet dus maar één element naar nul, \(s_{32}\). De tabel toont \(|s_{32}|\) voor drie verschuivingen.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\rho_1=0\)</th><th>\(\rho_1=1.9\)</th><th>\(\rho_1=1.99\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(8.0\cdot10^{-1}\)</td><td>\(7.0\cdot10^{-2}\)</td><td>\(7.1\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>\(1.5\cdot10^{-1}\)</td><td>\(8.8\cdot10^{-4}\)</td><td>\(6.6\cdot10^{-7}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>\(3.2\cdot10^{-2}\)</td><td>\(1.1\cdot10^{-5}\)</td><td>\(6.7\cdot10^{-11}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">factor per stap</td><td>\(1/2\)</td><td>\(0.11\)</td><td>\(0.01\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">splitst af</td><td>\(\lambda=1\)</td><td>\(\lambda=2\)</td><td>\(\lambda=2\)</td></tr>
</tbody></table></div>
<p>Met \(\rho_1=0\) splitst een andere eigenwaarde af, want dan is \(|p(1)|=1\) de kleinste.</p>
<h4>3. Splits af</h4>
<p>Na drie stappen met \(\rho_1=1.9\) is</p>
$$Q_3^*AQ_3\approx\left[\begin{array}{cc|c}4.976&-1.232&0.243\\-0.077&1.025&0.781\\\hline0&0.00088&1.999\end{array}\right].$$
<p>Behandel \(0.00088\) als nul. Dan is \(S_{22}=[1.999]\) een benadering van \(2\).</p>
<h4>4. Ga verder met \(S_{11}\)</h4>
<p>Het \(2\times2\) blok linksboven heeft eigenwaarden \(5.000\) en \(1.001\). Dat zijn de twee andere eigenwaarden van \(A\), op een kleine fout na.</p>
<p><b>Besluit.</b> Na drie stappen heb je alle eigenwaarden benaderd. Met een betere verschuiving, zoals \(1.99\), is de fout nog veel kleiner.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat volgt</h2>
<p>Elke stap van (9.15) vraagt het volledige product \(p(A)Q_{k-1}\) en een QR-factorisatie. Dat is te duur. De volgende lessen beschrijven een proces dat wiskundig hetzelfde doet met veel minder rekenwerk. Daarom bracht je de matrix in de vorige les in Hessenberg-vorm: die vorm blijft over de iteraties behouden, en maakt elke stap goedkoop.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een matrix heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\). Welke verschuiving geeft de snelste convergentie naar het afsplitsen van \\(\\lambda=2\\)?",
      opts: ["\\(\\rho=0\\)", "\\(\\rho=1.99\\)", "\\(\\rho=5\\)"],
      correct: 1,
      why: "Met \\(\\rho=1.99\\) is \\(|p(2)|=0.01\\) heel klein tegenover \\(|p(1)|=0.99\\) en \\(|p(5)|=3.01\\). De factor is dan ongeveer \\(0.01\\).",
    });
  },
});
