/* =====================================================================
   Hoofdstuk 9 · stap 15: Overzicht
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   15. Overzicht
   ================================================================= */
lessons.push({
  id: 'h9-overzicht', title: 'Overzicht van het hoofdstuk', lead: 'Alle methodes naast elkaar.',
  build(root) {
    add(root, tex`<div class="scroll-x"><table class="overview"><thead><tr><th>Methode</th><th>Vindt</th><th>Convergentie</th><th>Kernidee</th></tr></thead><tbody>
<tr><td><a href="#h9-machten">Machten</a></td><td>dominante eigenvector \(x_1\)</td><td>lineair, \(|\lambda_2|/|\lambda_1|\)</td><td>herhaald \(A\) toepassen en normaliseren</td></tr>
<tr><td><a href="#h9-varianten">Inverse iteratie (+ verschuiving)</a></td><td>kleinste in modulus / dichtst bij \(\sigma\)</td><td>lineair</td><td>machten op \(A^{-1}\) of \((\sigma I-A)^{-1}\)</td></tr>
<tr><td><a href="#h9-varianten">Rayleigh-quotiënt-iteratie</a></td><td>één eigenpaar</td><td>kubisch (asymptotisch)</td><td>\(\sigma=r(x^{(k-1)})\) in elke stap</td></tr>
<tr><td><a href="#h9-deelruimte">Deelruimte-iteratie</a></td><td>\(\langle x_1,\dots,x_n\rangle\)</td><td>lineair, \(|\lambda_{n+1}|/|\lambda_n|\)</td><td>\(n\) vectoren + QR; eigenwaarden van \(Q_k^*AQ_k\)</td></tr>
<tr><td><a href="#h9-ritz">Arnoldi</a></td><td>extreme eigenwaarden (Ritz-waarden)</td><td>kwalitatief lineair</td><td>Krylov-ruimte, Gram-Schmidt, \(Q_k^*AQ_k=H_k\)</td></tr>
<tr><td><a href="#h9-lanczos">Lanczos</a></td><td>idem, \(A\) Hermitiaans</td><td>idem</td><td>\(H_k\) tridiagonaal: korte recursie</td></tr>
<tr><td><a href="#h9-qr-opstap">Eenvoudig QR</a></td><td>alle eigenwaarden (op de diagonaal)</td><td>lineair, \(|\lambda_{j+1}|/|\lambda_j|\) per subdiagonaalelement</td><td>\(A_k=Q_kR_k\), \(A_{k+1}=R_kQ_k\)</td></tr>
<tr><td><a href="#h9-afsplitsen">Impliciet verschoven QR</a></td><td>alle eigenwaarden</td><td>kwadratisch (Vb. 9.8)</td><td>Hessenberg + bulge chasing = impliciete deelruimte-iteratie met \(p(A)\)</td></tr>
</tbody></table></div>`);
    add(root, tex`<div class="prose"><h2>De rode draad</h2>
<p>Alle algoritmes zijn varianten van één idee: <b>vermenigvuldig herhaaldelijk met (een functie van) \(A\) en houd een orthonormale basis bij</b>. In §9.1 volgen ze bovendien hetzelfde recept: (1) bouw met matrix-vectorproducten een zoekruimte, (2) kies er een orthonormale basis \(Q\) voor, (3) projecteer: los het kleine probleem \(Q^*AQ\,y=\theta y\) op, met het residu loodrecht op de zoekruimte.</p></div>
<div class="scroll-x"><table class="data"><thead><tr><th>algoritme</th><th>is eigenlijk…</th><th>met als extra</th></tr></thead><tbody>
<tr><td>machten</td><td>deelruimte-iteratie met \(n=1\)</td><td>normaliseren</td></tr>
<tr><td>deelruimte-iteratie</td><td>machten op \(n\) vectoren</td><td>orthogonaliseren met QR</td></tr>
<tr><td>Arnoldi</td><td>de beste veelterm in \(A\) in plaats van enkel \(A^k\)</td><td>Gram-Schmidt op \(Aq_j\)</td></tr>
<tr><td>eenvoudig QR</td><td>deelruimte-iteratie met \(n=m\), alle geneste deelruimten</td><td>\(A_{k+1}=R_kQ_k\) houdt de basis impliciet bij</td></tr>
<tr><td>verschoven QR</td><td>deelruimte-iteratie met \(p(A)\)</td><td>verschuivingen, Hessenberg, afsplitsen</td></tr></tbody></table></div>
<p class="prose">De verschuivingen in §9.2 spelen dezelfde rol als in inverse iteratie met verschuiving: ze maken de gezochte eigenwaarde "speciaal" voor een getransformeerde matrix. En zoals Rayleigh-quotiënt-iteratie de verschuiving telkens bijwerkt en daardoor zeer snel convergeert, werkt het QR-algoritme \(\rho=a_{mm}\) elke stap bij en convergeert het kwadratisch.</p>
<h2>Zelftest met de hand</h2><p class="prose">Probeer eerst zelf; het antwoord zit telkens achter de knop.</p>`);
    const vraag = (q, a) => { add(root, tex`<div class="prose"><p>${q}</p></div>`); add(root, P(a, 'Antwoord')); };
    vraag(tex`<b>1.</b> \(A=\begin{bmatrix}5&2\\2&2\end{bmatrix}\), \(x^{(0)}=[1\ 0]^T\). Voer twee stappen van de methode van de machten uit, waarbij je normaliseert zodat de eerste component 1 is. Wat is de convergentiefactor?`,
      tex`<p>\(p^{(1)}=[5\ 2]^T\), \(x^{(1)}=[1\ 0.4]^T\); \(p^{(2)}=[5.8\ 2.8]^T\), \(x^{(2)}=[1\ 0.4828]^T\), schatting \(\lambda\approx5.8\). Exact: \(\lambda_1=6\) met \(x_1\propto[1\ 0.5]^T\) en \(\lambda_2=1\), dus factor \(1/6\).</p>`);
    vraag(tex`<b>2.</b> \(A=\begin{bmatrix}2&1&0\\1&3&1\\0&1&4\end{bmatrix}\) heeft eigenwaarden \(3\pm\sqrt3\) en \(3\). Hoe vind je \(\lambda=3\), en wat is de convergentiefactor als je \(\sigma=3.1\) kiest?`,
      tex`<p>Met inverse iteratie met verschuiving: de methode van de machten vindt enkel \(3+\sqrt3\), gewone inverse iteratie enkel \(3-\sqrt3\). Afstanden tot \(\sigma=3.1\): \(0.1\), \(1.632\) en \(1.832\). Factor \(0.1/1.632\approx0.061\).</p>`);
    vraag(tex`<b>3.</b> Arnoldi op een symmetrische matrix met eigenwaarden \(-5\), \(0.1,0.2,\dots,10\) (honderd eigenwaarden) en \(12\). Welke eigenwaarden verwacht je eerst? En welke vindt de methode van de machten?`,
      tex`<p>Arnoldi: eerst \(-5\) en \(12\), extreem en goed gescheiden van de cluster \([0.1,10]\). De randen \(0.1\) en \(10\) later, de binnenste eigenwaarden pas na veel stappen. De methode van de machten vindt enkel \(12\), met factor \(10/12\approx0.83\).</p>`);
    vraag(tex`<b>4.</b> Herleid \(A=\begin{bmatrix}1&1&1\\6&2&0\\8&0&2\end{bmatrix}\) met één Householder-reflectie tot Hessenberg-vorm. Wat valt op, en wat zijn de eigenwaarden?`,
      tex`<p>\(x=[6\ 8]^T\), \(\|x\|=10\), \(v=[16\ 8]^T\): dezelfde \(P=\begin{bmatrix}-3/5&-4/5\\-4/5&3/5\end{bmatrix}\) als in het voorbeeld bij <a href="#h9-hessenberg">Hessenberg</a>. Je vindt \(H=\begin{bmatrix}1&-7/5&-1/5\\-10&2&0\\0&0&2\end{bmatrix}\). Ook \(h_{32}=0\): de matrix splitst meteen af (Opmerking 9.4). Eigenwaarden: \(2\) en die van \(\begin{bmatrix}1&-7/5\\-10&2\end{bmatrix}\), dus \(\frac{3\pm\sqrt{57}}{2}\approx5.275\) en \(-2.275\).</p>`);
    vraag(tex`<b>5.</b> Een \(2\times2\) blok \(\begin{bmatrix}3&1\\\varepsilon&1\end{bmatrix}\) met \(\varepsilon=10^{-2}\) ondergaat één QR-stap met \(\rho=1\). Hoe groot is het subdiagonaalelement daarna ongeveer? En na nog een stap?`,
      tex`<p>\(|\varepsilon'|\approx\varepsilon^2|b|/(a-d)^2=10^{-4}/4=2.5\cdot10^{-5}\). Na nog een stap ongeveer \((2.5\cdot10^{-5})^2/4\approx1.6\cdot10^{-10}\).</p>`);
    vraag(tex`<b>6.</b> Het \(2\times2\) blok rechtsonder van een reële Hessenberg-matrix is \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\). Welke veelterm \(p\) gebruik je bij \(\ell=2\)? Waarom lukt het niet met \(\ell=1\) en een reële verschuiving?`,
      tex`<p>Spoor \(s=0\), determinant \(t=1\), dus \(p(z)=z^2+1=(z-i)(z+i)\). Een reële \(\rho\) ligt even ver van \(i\) als van \(-i\), dus \(|p(\lambda_m)/p(\lambda_{m-1})|=1\): geen convergentie.</p>`);
    ui.quiz(root, { q: 'Je hebt een ijle \\(10^6\\times10^6\\) symmetrische matrix en wil de 10 grootste en 10 kleinste eigenwaarden. Welke aanpak?',
      opts: ['Hessenberg-reductie en het QR-algoritme.', "Lanczos, en de eigenwaarden van het kleine tridiagonale \\(H_k\\) met het QR-algoritme.", 'Inverse iteratie, twintig keer.'], correct: 1,
      why: 'Het QR-algoritme op de volledige matrix kost \\(\\mathcal{O}(m^3)\\approx10^{18}\\) en vernietigt de ijlheid. Lanczos gebruikt enkel matrix-vectorproducten, vindt extreme eigenwaarden aan beide kanten, en het kleine probleem \\(H_k\\) los je met §9.2 op.' });
    ui.quiz(root, { q: 'Welke uitspraak over het impliciet verschoven QR-algoritme is juist?',
      opts: ['Het berekent in elke stap expliciet \\(p(A^{(k-1)})\\).', 'Het voert impliciet deelruimte-iteratie uit met \\(p(A)\\) op de volledige ruimte, en buit de Hessenberg-vorm uit om elke stap \\(\\mathcal{O}(m^2)\\) te houden.', 'Het is een directe methode die na \\(m\\) stappen exact eindigt.'], correct: 1,
      why: 'Enkel \\(p(A)e_1\\) wordt berekend (\\(\\ell+1\\) elementen). Stelling 9.2.5 toont de equivalentie met deelruimte-iteratie. Het gedraagt zich in de praktijk als een \\(\\mathcal{O}(m^3)\\) methode, maar door Stelling 9.0.1 kan het geen echt directe methode zijn.' });
    add(root, '<p class="prose muted">Dit was het laatste stuk van hoofdstuk 9. De andere hoofdstukken worden later toegevoegd.</p>');
  },
});
