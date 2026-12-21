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
      tex`<div class="prose"><h2>De Krylov-ruimte</h2>
<p>De methode van de machten berekent vanaf \(b\), op schaalfactoren na, de vectoren \(b,Ab,A^2b,\dots\) en gebruikt enkel de laatste. Arnoldi zoekt in de \(k\)-de iteratie benaderende eigenvectoren in de ruimte die ze allemaal opspannen.</p>
$$\mathcal K_k(A,b)=\langle b,Ab,A^2b,\dots,A^{k-1}b\rangle \tag{9.7}$$
<p>Dat heeft een dubbel voordeel. Meer iteraties maken een benadering nauwkeuriger, en ze geven ook benaderingen van meer eigenwaarden, namelijk \(k\) in de \(k\)-de stap.</p></div>`,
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
<p>De vectoren \(b,Ab,\dots,A^{k-1}b\) zijn een slechte basis. Ze draaien allemaal naar \(x_1\) en worden dus bijna evenwijdig, zoals in Voorbeeld 2.2. We zoeken daarom een geneste orthonormale basis \(q_1,\dots,q_k\).</p>
<p>Omdat \(k\ll m\) en we de basis stap voor stap willen uitbreiden, ligt Gram-Schmidt voor de hand. In stap \(j\) doe je het volgende.</p>
<ol>
<li>Bereken de kandidaat \(v_j=Aq_j\).</li>
<li>Trek de componenten volgens \(q_1,\dots,q_j\) af.</li>
<li>Normaliseer wat overblijft tot \(q_{j+1}\).</li>
</ol>
<p>Kies een voorbeeld en volg Algoritme 6 regel per regel.</p></div>`,
    );
    /* speler: Algoritme 6 regel per regel op een 3×3-matrix A en startvector b, met een 3D-tekening */
    arnKeuze(root, [
      { t: "diagonaal", A: [[1, 0, 0], [0, 2, 0], [0, 0, 3]], b: [1, 1, 1], n: tex`Volg de oranje kandidaat \(v\). Na het aftrekken staat ze loodrecht op de blauwe basisvectoren.` },
      { t: "algemeen", A: [[1, 2, 0], [0, 2, 1], [1, 0, 3]], b: [1, 0, 1], n: tex`Deze matrix is niet symmetrisch, dus is \(h_{12}\neq h_{21}\). Ook \(H\) is niet symmetrisch.` },
      { t: "symmetrisch", A: [[2, 1, 0], [1, 2, 1], [0, 1, 2]], b: [1, 2, 0], n: tex`Omdat \(A\) symmetrisch is, is ook \(H\) symmetrisch.` },
      { t: "stopt", A: [[1, 0, 0], [0, 2, 0], [0, 0, 3]], b: [1, 1, 0], n: tex`Met deze startvector blijft alles in het vlak van \(e_1\) en \(e_2\). In stap 2 blijft er niets over, dus \(h_{32}=0\) en de iteratie stopt.` },
    ]);
    add(
      root,
      tex`<div class="prose"><p><b>Waarom \(Aq_j\) en niet \(A^jb\)?</b> Voor grote \(j\) is \(A^jb\) bijna \(x_1\), en die ligt al bijna in \(\langle q_1,\dots,q_j\rangle\). In regel 6 krijg je dan gevaarlijke aftrekkingen. Voor de rest is het enige grote verschil met Algoritme 1 dat de vectoren niet op voorhand vastliggen.</p>
<p><b>Opmerking 9.1.</b> We veronderstellen dat \(h_{j+1,j}\) uit regel 8 verschillend is van nul. Het andere geval komt aan bod bij het afbreken van de iteratie (§9.1.3.3).</p>
<p><b>Opmerking 9.2.</b> In een praktisch algoritme gebeurt na regels 4 tot 7 nog een herorthogonalisatie, voor de numerieke stabiliteit (zie het einde van §2.3.2).</p>
<h2>De recursiebetrekking</h2>
<p>Schrijf regels 3 tot 9 op voor \(j=1\) en \(j=2\).</p>
$$\begin{aligned}Aq_1&=q_1h_{11}+q_2h_{21}\\Aq_2&=q_1h_{12}+q_2h_{22}+q_3h_{32}\end{aligned}$$
<p>Ga verder tot \(j=k\). Zet de basisvectoren in \(Q_k=[q_1\ \cdots\ q_k]\in\mathbb C^{m\times k}\) en de getallen \(h_{ij}\) in \(H_k\in\mathbb C^{k\times k}\).</p>
$$H_k=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1k}\\h_{21}&h_{22}&\cdots&h_{2k}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{k,k-1}&h_{kk}\end{bmatrix}$$
<p>Met \(e_k=[0\ \cdots\ 0\ 1]^T\in\mathbb C^k\) worden alle vergelijkingen samen</p>
$$AQ_k=Q_kH_k+q_{k+1}e_k^T\,h_{k+1,k}. \tag{9.8}$$
<p>Dat is de <b>recursiebetrekking</b> van de Arnoldi-iteratie. Een matrix met de structuur van \(H_k\), met nullen onder de eerste subdiagonaal, heet een <b>Hessenberg-matrix</b>. Die nullen staan er omdat \(Aq_j\) enkel componenten heeft volgens \(q_1,\dots,q_{j+1}\).</p></div>`,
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
