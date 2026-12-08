/* =====================================================================
   Hoofdstuk 9 · stap 6: Krylov-ruimte en Arnoldi (§9.1.3, §9.1.3.1)
   ===================================================================== */

lessons.push({
  id: "h9-krylov",
  title: "Krylov-ruimte en het algoritme van Arnoldi",
  lead: "Waarom enkel de laatste vector van de methode van de machten gebruiken? Arnoldi zoekt in de hele ruimte die alle tussenresultaten opspannen, en bouwt daarvoor een orthonormale basis op.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De methode van de machten gooit alle tussenresultaten \(b,Ab,A^2b,\ldots\) weg en houdt enkel de laatste vector. Arnoldi bewaart ze allemaal. Ze spannen samen de Krylov-ruimte op. Die vectoren wijzen bijna allemaal dezelfde kant uit, dus als basis zijn ze numeriek slecht. Arnoldi bouwt daarom stap voor stap een orthonormale basis van dezelfde ruimte op, met Gram-Schmidt. De coëfficiënten die daarbij vrijkomen, vormen een kleine Hessenberg-matrix \(H_k\).</p>
<h2>De Krylov-ruimte</h2>
<p>Start je de methode van de machten met \(x^{(0)}=b\), dan berekent ze op schaalfactoren na de vectoren \(b,Ab,A^2b,\dots\) Enkel de laatste vector wordt gebruikt om de dominante eigenwaarde te schatten. De methode van Arnoldi zoekt in de \(k\)-de iteratie benaderende eigenvectoren in de hele ruimte</p>
$$\mathcal K_k(A,b)=\langle b,Ab,A^2b,\dots,A^{k-1}b\rangle . \tag{9.7}$$
<p>Zo gebruik je de beschikbare informatie beter. In de \(k\)-de stap vind je bovendien \(k\) benaderingen van eigenwaarden. Meer iteraties maken een benadering dus niet alleen nauwkeuriger, ze geven ook benaderingen van meer eigenwaarden. Zo tast je het spectrum af.</p></div>`,
    );
    add(
      root,
      B(
        "definitie",
        "9.1.1",
        tex`<p>De deelruimte (9.7) van \(\mathbb C^m\) heet de <b>Krylov-ruimte</b> van dimensie \(k\), gegenereerd door de matrix \(A\) en de startvector \(b\).</p>`,
        "Krylov-ruimte",
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Een orthonormale basis</h2>
<p>Om in de Krylov-ruimte robuust naar eigenvectoren te zoeken, heb je een goede basis nodig. De vectoren \(b,Ab,\dots,A^{k-1}b\) zijn daar verre van geschikt. Volgens de methode van de machten is \(\lim_{k\to\infty}\langle A^kb\rangle=\langle x_1\rangle\). Opeenvolgende vectoren zijn dus allemaal benaderingen van de dominante eigenvector, en die benadering wordt beter naarmate \(k\) groeit. In Voorbeeld 2.2 zag je al dat zo'n basis verre van orthogonaal is, ook als je elke vector normaliseert.</p>
<p>De oplossing is een geneste orthonormale basis \(q_1,\dots,q_k\) van \(\mathcal K_k(A,b)\). De matrix is groot, we zoeken maar enkele eigenwaarden zodat \(k\ll m\), en we willen de basis bij stijgende \(k\) gaandeweg uitbreiden. Een algoritme op basis van Gram-Schmidt ligt dan voor de hand. Dat is Algoritme 6.</p></div>`,
    );
    /* speler: Algoritme 6 regel per regel op een 3×3-matrix A en startvector b, met een 3D-tekening */
    arnPlayer(
      root,
      [
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 3],
      ],
      [1, 1, 1],
    );
    add(
      root,
      tex`<div class="prose"><p>Meetkundig gaat het zo. De eerste basisvector \(q_1\) is evenredig met \(b\). Daarna bereken je \(v_1=Aq_1\). Zoals bij Gram-Schmidt verwijder je de component volgens \(q_1\), en wat overblijft normaliseer je tot \(q_2\). In de \(j\)-de stap bereken je \(Aq_j\) en verwijder je de componenten volgens \(q_1,\dots,q_j\). Wat overblijft, staat loodrecht op die vectoren en wordt genormaliseerd tot \(q_{j+1}\).</p>
<p>Numeriek is \(v_j=Aq_j\) een veel betere kandidaat om de basis uit te breiden dan \(A^jb\). Voor grote \(j\) benadert \(A^jb\) de eigenvector \(x_1\) goed, en die ligt op zijn beurt al bijna in \(\langle q_1,\dots,q_j\rangle\). Bij het aftrekken zouden dan gevaarlijke aftrekkingen optreden. Het enige grote verschil met Algoritme 1 is dat de te orthogonaliseren vectoren niet op voorhand vastliggen. Kijk wel goed naar regels 4 tot 7. In regel 5 bereken je \(h_{ij}=q_i^*v_j\) met de vector \(v_j\) die al aangepast is door de vorige aftrekkingen in regel 6. Dat is de werkwijze van gewijzigd Gram-Schmidt (Algoritme 2), de stabielere variant uit hoofdstuk 2. Klassiek Gram-Schmidt zou alle \(h_{ij}\) uitrekenen met de oorspronkelijke vector \(Aq_j\).</p>
<p><b>Opmerking 9.1.</b> We veronderstellen hier dat \(h_{j+1,j}\) uit regel 8 telkens verschillend is van nul. Het geval \(h_{j+1,j}=0\) komt aan bod bij het afbreken van de iteratie (§9.1.3.3).</p>
<p><b>Opmerking 9.2.</b> In een praktisch algoritme gebeurt na regels 4 tot 7 nog een herorthogonalisatie, omwille van de numerieke stabiliteit (zie het einde van §2.3.2).</p>
<h2>De recursiebetrekking</h2>
<p>Voor \(j=1\) geeft het algoritme \(Aq_1-h_{11}q_1=h_{21}q_2\), en voor \(j=2\) geeft het \(Aq_2-h_{12}q_1-h_{22}q_2=h_{32}q_3\). Anders geschreven is</p>
$$\begin{aligned}Aq_1&=q_1h_{11}+q_2h_{21},\\Aq_2&=q_1h_{12}+q_2h_{22}+q_3h_{32}.\end{aligned}$$
<p>Zo ga je verder tot \(j=k\). Verzamel de basisvectoren in \(Q_k=[q_1\ \cdots\ q_k]\in\mathbb C^{m\times k}\) en de getallen \(h_{ij}\) in de matrix \(H_k\in\mathbb C^{k\times k}\).</p>
$$H_k=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1k}\\h_{21}&h_{22}&\cdots&h_{2k}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{k,k-1}&h_{kk}\end{bmatrix}$$
<p>Met \(e_k=[0\ \cdots\ 0\ 1]^T\in\mathbb C^k\) wordt dat in matrixnotatie</p>
$$AQ_k=Q_kH_k+q_{k+1}e_k^T\,h_{k+1,k}. \tag{9.8}$$
<p>Vergelijking (9.8) heet de <b>recursiebetrekking</b> van de Arnoldi-iteratie. Een matrix met de structuur van \(H_k\), met nullen onder de eerste subdiagonaal, heet een <b>Hessenberg-matrix</b>. Die nullen ontstaan omdat \(Aq_j\) in \(\mathcal K_{j+1}\) ligt, en dus enkel componenten heeft volgens \(q_1,\dots,q_{j+1}\).</p>
<h2>Meer voorbeelden</h2>
<p>Dezelfde speler, maar met andere matrices en startvectoren. Let telkens op de vorm van \(H\).</p>
<p><b>Een niet-symmetrische matrix.</b> Nu is \(h_{12}\) niet gelijk aan \(h_{21}\). Ook \(H\) is dus niet symmetrisch.</p></div>`,
    );
    arnPlayer(
      root,
      [
        [1, 2, 0],
        [0, 2, 1],
        [1, 0, 3],
      ],
      [1, 0, 1],
    );
    add(
      root,
      tex`<div class="prose"><p><b>Een symmetrische matrix die niet diagonaal is.</b> Omdat \(A\) symmetrisch is, is ook \(H\) symmetrisch. Zou je nog een stap verder gaan, dan is \(h_{13}=0\). Zo wordt \(H\) tridiagonaal.</p></div>`,
    );
    arnPlayer(
      root,
      [
        [2, 1, 0],
        [1, 2, 1],
        [0, 1, 2],
      ],
      [1, 2, 0],
    );
    add(
      root,
      tex`<div class="prose"><p><b>Een startvector die de iteratie laat afbreken.</b> Met \(A=\operatorname{diag}(1,2,3)\) en \(b=[1\ 1\ 0]^T\) blijft alles in het vlak van \(e_1\) en \(e_2\). In de tweede stap blijft er na het aftrekken niets over, dus \(h_{32}=0\). De Krylov-ruimte \(\mathcal K_2\) is dan invariant onder \(A\).</p></div>`,
    );
    arnPlayer(
      root,
      [
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 3],
      ],
      [1, 1, 0],
    );
    ui.quiz(root, {
      q: "Waarom staan er nullen onder de subdiagonaal van \\(H_k\\)?",
      opts: [
        "Omdat \\(A\\) zelf een Hessenberg-matrix is",
        "Omdat \\(Aq_j\\) in \\(\\langle q_1,\\dots,q_{j+1}\\rangle\\) ligt en dus geen component heeft volgens \\(q_{j+2},q_{j+3},\\dots\\)",
        "Omdat we ze expliciet op nul zetten",
      ],
      correct: 1,
      why: "Als \\(q_j\\in\\mathcal K_j\\), dan is \\(Aq_j\\in\\mathcal K_{j+1}\\). In kolom \\(j\\) kunnen dus enkel \\(h_{1j},\\dots,h_{j+1,j}\\) verschillend van nul zijn.",
    });
  },
});
