/* =====================================================================
   Hoofdstuk 9 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: "h9-begrip",
  title: "Begrip toetsen",
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: "Methode van de machten en varianten" },
      { q: String.raw`Een reële matrix heeft eigenwaarden \(3\), \(-3\) en \(1\). Wat doet de methode van de machten met een willekeurige startvector?`,
        opts: [String.raw`Ze convergeert naar de eigenvector bij \(3\)`, String.raw`Ze convergeert naar de eigenvector bij \(-3\)`, String.raw`Ze convergeert niet, de richting springt heen en weer`, String.raw`Ze convergeert naar de eigenvector bij \(1\)`],
        correct: 2,
        why: String.raw`De methode vraagt \(|\lambda_1|\gt|\lambda_2|\). Hier is de verhouding \(|{-3}|/|3|=1\). In \(A^kx^{(0)}\) blijven de termen \(c_13^kx_1\) en \(c_2(-3)^kx_2\) even groot. Bij even \(k\) tel je ze op, bij oneven trek je ze af. De vector wisselt dus tussen twee richtingen.` },
      { q: String.raw`\(A\) heeft eigenwaarden \(1\), \(2\) en \(5\). Je gebruikt inverse iteratie met verschuiving \(\sigma=1.9\). Wat is de convergentiefactor?`,
        opts: [String.raw`\(\tfrac19\)`, String.raw`\(\tfrac{1}{31}\)`, String.raw`\(\tfrac25\)`, String.raw`\(0.95\)`],
        correct: 0,
        why: String.raw`De eigenwaarden van \((\sigma I-A)^{-1}\) zijn \(1/(\sigma-\lambda_i)\), hier \(1/0.9\), \(-1/0.1\) en \(-1/3.1\). De grootste in modulus hoort bij \(\lambda=2\), de tweede bij \(\lambda=1\). De factor is \(\dfrac{1/0.9}{1/0.1}=\dfrac{0.1}{0.9}=\dfrac19\). Hoe dichter \(\sigma\) bij 2 ligt, hoe kleiner die factor.` },
      { q: String.raw`Inverse iteratie met een vaste \(\sigma\) is per stap goedkoper dan Rayleigh-quotiënt-iteratie. Waarom?`,
        a: String.raw`Elke stap lost een stelsel \((\sigma I-A)p^{(k)}=x^{(k-1)}\) op. Bij een vaste \(\sigma\) is de matrix altijd dezelfde. Je berekent één keer een LU-factorisatie, en daarna kost elke stap maar twee driehoekige stelsels. Bij Rayleigh-quotiënt-iteratie verandert \(\sigma=r(x^{(k-1)})\) in elke stap. Dan moet je elke stap opnieuw factoriseren. Daar staat tegenover dat ze veel minder stappen nodig heeft.` },
      { h: "Krylov, Arnoldi en Lanczos" },
      { q: String.raw`Wat is de enige Ritz-waarde na één stap van Arnoldi met startvector \(b\)?`,
        opts: [String.raw`De grootste eigenwaarde van \(A\)`, String.raw`Het Rayleigh-quotiënt \(\dfrac{b^*Ab}{b^*b}\)`, String.raw`\(\|Ab\|_2\)`, String.raw`Het spoor van \(A\) gedeeld door \(m\)`],
        correct: 1,
        why: String.raw`Na één stap is \(q_1=b/\|b\|_2\) en \(H_1=q_1^*Aq_1\). Dat is het Rayleigh-quotiënt van \(b\). Voor \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\) is dat \(2.5\). Met meer stappen groeit de Krylov-ruimte en worden de Ritz-waarden beter.` },
      { q: String.raw`Arnoldi en de methode van de machten gebruiken allebei \(k\) matrix-vectorproducten. Waarom geeft Arnoldi een betere schatting?`,
        a: String.raw`De methode van de machten houdt enkel de laatste vector \(A^{k-1}b\) over. Arnoldi bewaart een orthonormale basis van de hele Krylov-ruimte \(\mathcal K_k(A,b)=\langle b,Ab,\dots,A^{k-1}b\rangle\). Die bevat de vector van de methode van de machten, maar ook alle combinaties. Elke vector van die ruimte is \(p(A)b\) voor een veelterm \(p\) van graad kleiner dan \(k\). Arnoldi kiest uit al die veeltermen, en de methode van de machten enkel \(z^{k-1}\).` },
      { q: String.raw`Waarom is \(H_k\) tridiagonaal als \(A\) Hermitiaans is?`,
        opts: [String.raw`Omdat Lanczos minder stappen doet`, String.raw`Omdat \(H_k=Q_k^*AQ_k\) dan Hermitiaans is, en een Hermitiaanse Hessenberg-matrix tridiagonaal is`, String.raw`Omdat de eigenwaarden reëel zijn`, String.raw`Omdat \(Q_k\) dan diagonaal is`],
        correct: 1,
        why: String.raw`Uit \(A=A^*\) volgt \(H_k^*=Q_k^*A^*Q_k=H_k\). Onder de subdiagonaal staan nullen, dus door de symmetrie ook boven de superdiagonaal. Daarom moet Lanczos elke nieuwe vector maar tegen de twee vorige vectoren orthogonaliseren.` },
      { h: "Het QR-algoritme" },
      { q: String.raw`Waarom breng je \(A\) eerst naar Hessenberg-vorm voor je het QR-algoritme start?`,
        opts: [String.raw`Omdat de eigenwaarden van een Hessenberg-matrix op de diagonaal staan`, String.raw`Omdat een QR-stap dan \(O(m^2)\) kost in plaats van \(O(m^3)\), en de vorm behouden blijft`, String.raw`Omdat je dan geen verschuivingen meer nodig hebt`, String.raw`Omdat een Hessenberg-matrix altijd symmetrisch is`],
        correct: 1,
        why: String.raw`De reductie kost één keer ongeveer \(\tfrac{10}3m^3\) bewerkingen. Daarna kost elke iteratie van Algoritme 9 maar ongeveer \(6(\ell+1)m^2\), omdat er onder de diagonaal maar één diagonaal te verwerken is. Een QR-stap houdt de Hessenberg-vorm bovendien in stand. Omdat meestal weinig iteraties per eigenwaarde nodig zijn, bepaalt de reductie de totale kost.` },
      { q: String.raw`Wat gebeurt er als je in een QR-stap met \(\ell=1\) precies een eigenwaarde \(\rho=\lambda\) als verschuiving kiest?`,
        a: String.raw`Dan is \(A-\rho I\) singulier. In exacte rekenkunde wordt het laatste subdiagonaalelement na één stap nul, en staat \(\lambda\) rechtsonder op de diagonaal. De eigenwaarde splitst meteen af, en je gaat verder met het kleinere blok linksboven. Daarom werken verschuivingen zo goed. Hoe dichter \(\rho\) bij een eigenwaarde ligt, hoe sneller het subdiagonaalelement naar nul gaat.` },
    ]);
  },
});
