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
<tr><td><a href="#h9-afsplitsen">Impliciet verschoven QR</a></td><td>alle eigenwaarden</td><td>kwadratisch (Vb. 9.8)</td><td>Hessenberg + bulge chasing = impliciete deelruimte-iteratie met \(p(A)\)</td></tr>
</tbody></table></div>`);
    ui.quiz(root, { q: 'Je hebt een ijle \\(10^6\\times10^6\\) symmetrische matrix en wil de 10 grootste en 10 kleinste eigenwaarden. Welke aanpak?',
      opts: ['Hessenberg-reductie en het QR-algoritme.', "Lanczos, en de eigenwaarden van het kleine tridiagonale \\(H_k\\) met het QR-algoritme.", 'Inverse iteratie, twintig keer.'], correct: 1,
      why: 'Het QR-algoritme op de volledige matrix kost \\(\\mathcal{O}(m^3)\\approx10^{18}\\) en vernietigt de ijlheid. Lanczos gebruikt enkel matrix-vectorproducten, vindt extreme eigenwaarden aan beide kanten, en het kleine probleem \\(H_k\\) los je met §9.2 op.' });
    ui.quiz(root, { q: 'Welke uitspraak over het impliciet verschoven QR-algoritme is juist?',
      opts: ['Het berekent in elke stap expliciet \\(p(A^{(k-1)})\\).', 'Het voert impliciet deelruimte-iteratie uit met \\(p(A)\\) op de volledige ruimte, en buit de Hessenberg-vorm uit om elke stap \\(\\mathcal{O}(m^2)\\) te houden.', 'Het is een directe methode die na \\(m\\) stappen exact eindigt.'], correct: 1,
      why: 'Enkel \\(p(A)e_1\\) wordt berekend (\\(\\ell+1\\) elementen). Stelling 9.2.5 toont de equivalentie met deelruimte-iteratie. Het gedraagt zich in de praktijk als een \\(\\mathcal{O}(m^3)\\) methode, maar door Stelling 9.0.1 kan het geen echt directe methode zijn.' });
    add(root, '<p class="prose muted">Dit was het laatste stuk van hoofdstuk 9. De andere hoofdstukken worden later toegevoegd.</p>');
  },
});
