/* =====================================================================
   Hoofdstuk 4 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h4-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'De monomiale basis' },
      { q: String.raw`Op \([0,1]\) met gewicht \(w(x)=1\) is \((x^i,x^j)=\frac1{i+j+1}\). Wat is ongeveer de cosinus van de hoek tussen \(x^8\) en \(x^9\)?`,
        opts: [String.raw`\(0\)`, String.raw`\(0.5\)`, String.raw`\(0.9\)`, String.raw`\(0.998\)`],
        correct: 3,
        why: String.raw`De cosinus is \(\dfrac{(x^8,x^9)}{\|x^8\|\,\|x^9\|}\). Dat is \(\dfrac{1/18}{\sqrt{1/17}\sqrt{1/19}}=\dfrac{\sqrt{323}}{18}\approx0.998\). De twee basisfuncties zijn dus bijna evenwijdig. Daarom is de grammatrix, de Hilbert-matrix, zo slecht geconditioneerd. Een kleine fout op de gegevens verandert de coëfficiënten enorm.` },
      { h: 'Orthogonale veeltermen' },
      { q: String.raw`Waarom heeft de recursie voor orthogonale veeltermen maar drie termen? Waarom vallen \(\varphi_{k-2},\varphi_{k-3},\dots\) weg?`,
        a: String.raw`Schrijf \(x\varphi_k\) als combinatie van \(\varphi_0,\dots,\varphi_{k+1}\). De coëfficiënt bij \(\varphi_j\) bevat \((x\varphi_k,\varphi_j)\). Bij een scalair product met een gewicht mag je de \(x\) verschuiven, dus \((x\varphi_k,\varphi_j)=(\varphi_k,x\varphi_j)\). Nu is \(x\varphi_j\) een veelterm van graad \(j+1\). Als \(j+1\lt k\), staat \(\varphi_k\) loodrecht op elke veelterm van die graad, en is het product nul. Enkel \(j=k+1\), \(j=k\) en \(j=k-1\) blijven over.` },
      { q: String.raw`Bij een gewicht \(w(x)\gt0\) op \([0,1]\) hoort een rij orthogonale veeltermen. Kan \(\varphi_5\) een nulpunt hebben in \(x=1.2\)?`,
        opts: [String.raw`Ja, nulpunten kunnen overal liggen`, String.raw`Nee, \(\varphi_5\) heeft 5 verschillende reële nulpunten, allemaal in \((0,1)\)`, String.raw`Enkel als \(w\) niet symmetrisch is`, String.raw`Nee, want \(\varphi_5\) heeft geen reële nulpunten`],
        correct: 1,
        why: String.raw`Een orthogonale veelterm van graad \(k\) heeft \(k\) enkelvoudige reële nulpunten, allemaal binnen het interval. Ze zijn ook de eigenwaarden van een tridiagonale matrix met de recursiecoëfficiënten. Daardoor zijn ze geschikte punten om in te interpoleren.` },
      { h: 'De fout van de beste benadering' },
      { q: String.raw`Waarom interpoleer je in de nulpunten van \(\varphi_{n+1}\) als je een goedkope vervanger zoekt voor de kleinste-kwadratenbenadering van graad \(n\)?`,
        a: String.raw`De beste benadering is een afgebroken reeks in orthogonale veeltermen. De fout is wat je weglaat, en meestal domineert de eerste weggelaten term \(a_{n+1}\varphi_{n+1}\), zoals in (4.24). De fout is dus ongeveer nul waar \(\varphi_{n+1}\) nul is. Volgens Stelling 4.3.6 valt de benadering bovendien in minstens \(n+1\) punten samen met \(f\). Interpoleer je precies in de \(n+1\) nulpunten van \(\varphi_{n+1}\), dan krijg je bijna dezelfde veelterm. Je hoeft geen integralen uit te rekenen.` },
      { q: String.raw`Welke rechte is de minimaxbenadering van \(f(x)=x^2\) op \([0,1]\)?`,
        opts: [String.raw`\(y=x\)`, String.raw`\(y=x-\tfrac16\)`, String.raw`\(y=x-\tfrac18\)`, String.raw`\(y=x-\tfrac14\)`],
        correct: 2,
        why: String.raw`De fout \(x^2-x+\tfrac18\) is \(\tfrac18\) in \(x=0\), \(-\tfrac18\) in \(x=\tfrac12\) en \(\tfrac18\) in \(x=1\). Ze bereikt haar maximum dus \(n+2=3\) keer met wisselend teken. Volgens de equioscillatiestelling 4.4.8 is dit de minimaxbenadering. De rechte \(x-\tfrac16\) is de kleinste-kwadratenbenadering met \(w=1\). Haar grootste fout is \(\tfrac16\) in de randen.` },
      { q: String.raw`De Chebyshev-kleinste-kwadratenbenadering is bijna de minimaxbenadering. Waarom gebruik je in de praktijk zelden een echt minimaxalgoritme?`,
        opts: [String.raw`Omdat de minimaxbenadering niet bestaat voor continue functies`, String.raw`Omdat de fout van de Chebyshev-benadering lijkt op \(T_{n+1}\), die zijn maximum \(n+2\) keer afwisselend bereikt`, String.raw`Omdat de Chebyshev-benadering exact is in de randen`, String.raw`Omdat Chebyshev-veeltermen geen drietermsrecursie hebben`],
        correct: 1,
        why: String.raw`De fout lijkt op de eerste weggelaten term \(a_{n+1}T_{n+1}\). Op \([-1,1]\) is \(T_{n+1}(x)=\cos((n+1)\arccos x)\). Die schommelt tussen \(-1\) en \(1\) en bereikt die waarden \(n+2\) keer met wisselend teken. Dat is bijna de voorwaarde van de equioscillatiestelling. De winst van een echt minimaxalgoritme is dus klein, en de Chebyshev-benadering is veel eenvoudiger te berekenen.` },
    ]);
  },
});
