/* =====================================================================
   Hoofdstuk 9 · stap 10: Lanczos' algoritme (§9.1.3.5)
   ===================================================================== */

lessons.push({
  id: "h9-lanczos",
  title: "Lanczos' algoritme voor Hermitiaanse matrices",
  lead: "Wat verandert er als \\(A\\) Hermitiaans is? Dan is \\(H_k\\) tridiagonaal, en moet je elke nieuwe vector maar tegen twee vorige vectoren orthogonaliseren.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>\(H_k\) wordt tridiagonaal</h2>
<p>Is de matrix \(A\) Hermitiaans, dus \(A=A^*\), dan zijn de matrices \(H_k\) uit Arnoldi ook Hermitiaans en tridiagonaal. Voor \(k=m\) herleidt de recursiebetrekking (9.8) zich tot \(AQ_m=Q_mH_m\), met \(Q_m\in\mathbb C^{m\times m}\). Daaruit volgt</p>
$$Q_m^*AQ_m=H_m .$$
<p>Het linkerlid is Hermitiaans, want \((Q_m^*AQ_m)^*=Q_m^*A^*Q_m=Q_m^*AQ_m\). Dus is ook \(H_m\) Hermitiaans. Een Hessenberg-matrix heeft nullen onder de subdiagonaal. Is ze ook Hermitiaans, dan staan er ook nullen boven de superdiagonaal, en is ze tridiagonaal. De matrix \(H_k\), met \(k\lt m\), is een diagonaal blok van \(H_m\), en dus ook tridiagonaal.</p>
<h2>Algoritme 7</h2>
<p>Daarmee vereenvoudigt Algoritme 6 tot Algoritme 7. We spreken nu van het algoritme van <b>Lanczos</b>.</p></div>`,
    );
    arnPlayer(
      root,
      [
        [2, 1, 0],
        [1, 3, 1],
        [0, 1, 4],
      ],
      [1, 1, 1],
      "lanczos",
    );
    add(
      root,
      tex`<div class="prose"><p>Je kan de vereenvoudiging ook zo lezen. Om \(Aq_j\) te orthogonaliseren ten opzichte van \(q_1,\dots,q_j\), volstaat het om die vector te orthogonaliseren ten opzichte van \(q_{j-1}\) en \(q_j\). Alle andere componenten zijn al nul. Regel 11 is dus een recursie met drie termen.</p>
$$h_{j+1,j}\,q_{j+1}=Aq_j-h_{j-1,j}\,q_{j-1}-h_{jj}\,q_j$$
<p>Elke stap kost daardoor naast het matrix-vectorproduct een vast aantal bewerkingen, hoe groot \(j\) ook wordt.</p>
<h2>Een voorbeeld</h2>
<p>Neem opnieuw \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). We vergelijken de derde stap van Lanczos met die van Arnoldi.</p>
<p><b>De eerste twee stappen.</b> Die zijn dezelfde als bij Arnoldi, want voor \(j=1\) en \(j=2\) zijn er nog maar weinig vectoren om af te trekken. Uit de les over Arnoldi weet je al</p>
$$\begin{aligned}q_1&=\tfrac12[1\ \ 1\ \ 1\ \ 1]^T,\\q_2&=\tfrac1{\sqrt{20}}[-3\ \ {-1}\ \ 1\ \ 3]^T,\\q_3&=\tfrac12[1\ \ {-1}\ \ {-1}\ \ 1]^T,\end{aligned}$$
$$h_{11}=h_{22}=2.5,\qquad h_{21}=\tfrac{\sqrt5}2\approx1.118,\qquad h_{32}=\tfrac2{\sqrt5}\approx0.894 .$$
<p><b>Stap 3, vermenigvuldigen.</b> Bereken \(Aq_3\).</p>
$$Aq_3=\tfrac12[1\ \ {-2}\ \ {-3}\ \ 4]^T$$
<p><b>Stap 3 bij Arnoldi.</b> Arnoldi berekent drie inproducten, met \(q_1\), \(q_2\) en \(q_3\), en trekt drie componenten af.</p>
$$h_{13}=q_1^TAq_3=\tfrac14(1-2-3+4)=0$$
$$h_{23}=0.894,\qquad h_{33}=2.5$$
<p>Het eerste inproduct is nul. Dat is geen toeval, want \(A\) is symmetrisch, dus \(H\) is tridiagonaal. Arnoldi rekent het toch uit.</p>
<p><b>Stap 3 bij Lanczos.</b> Lanczos slaat \(h_{13}\) over. Ook \(h_{23}\) moet niet berekend worden, want door de symmetrie is \(h_{23}=h_{32}=0.894\), en dat getal ken je al. Er blijft één inproduct over.</p>
$$h_{33}=q_3^TAq_3=\tfrac14(1+2+3+4)=2.5$$
<p>Trek dan enkel de componenten volgens \(q_2\) en \(q_3\) af. Wat overblijft, heeft lengte \(h_{43}\).</p>
$$Aq_3-h_{23}\,q_2-h_{33}\,q_3=0.15\,[-1\ \ 3\ \ {-3}\ \ 1]^T$$
$$h_{43}=0.15\sqrt{20}=\sqrt{0.45}\approx0.671$$
<p>Dat is hetzelfde resultaat als bij Arnoldi, maar met één inproduct in plaats van drie, en twee aftrekkingen in plaats van drie. Bij een grote \(j\) wordt dat verschil groot. Arnoldi heeft dan \(j\) inproducten nodig, Lanczos er altijd maar één.</p>
<p><b>Resultaat.</b> Na drie stappen is</p>
$$H_3=\begin{bmatrix}2.5&1.118&0\\1.118&2.5&0.894\\0&0.894&2.5\end{bmatrix}.$$
<p>Op de diagonaal staat telkens \(2.5\). Trek je \(2.5\,I\) af, dan blijft een matrix over met eigenwaarden \(0\) en \(\pm\sqrt{1.118^2+0.894^2}=\pm\sqrt{2.05}\approx\pm1.432\). De Ritz-waarden zijn dus</p>
$$2.5-1.432=1.068,\qquad 2.5,\qquad 2.5+1.432=3.932 .$$
<p>Dat zijn dezelfde waarden als bij Arnoldi, want Lanczos is gewoon Arnoldi zonder de inproducten waarvan je al weet dat ze nul zijn.</p>
<h2>Meer voorbeelden</h2>
<p>Dezelfde speler met andere symmetrische matrices. Let op regel 9. Daar kopieert Lanczos \(h_{12}\) uit \(h_{21}\), waar Arnoldi een inproduct zou uitrekenen.</p>
<p><b>Dezelfde matrix als bij Arnoldi.</b> Met \(A=\operatorname{diag}(1,2,3)\) en \(b=[1\ 1\ 1]^T\) krijg je precies dezelfde \(H\) en \(Q\) als in de eerste speler bij Arnoldi.</p></div>`,
    );
    arnPlayer(
      root,
      [
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 3],
      ],
      [1, 1, 1],
      "lanczos",
    );
    add(
      root,
      tex`<div class="prose"><p><b>Een volle symmetrische matrix.</b> Ook zonder nullen in \(A\) is \(H\) symmetrisch, met \(h_{12}=h_{21}\).</p></div>`,
    );
    arnPlayer(
      root,
      [
        [4, 1, 2],
        [1, 3, 0],
        [2, 0, 1],
      ],
      [1, 0, 1],
      "lanczos",
    );
    ui.quiz(root, {
      q: "Wat kost stap \\(j\\) bij Lanczos tegenover Arnoldi, naast het matrix-vectorproduct?",
      opts: [
        "Beide \\(\\mathcal O(jm)\\)",
        "Lanczos \\(\\mathcal O(m)\\) en Arnoldi \\(\\mathcal O(jm)\\)",
        "Lanczos \\(\\mathcal O(m^2)\\) en Arnoldi \\(\\mathcal O(m)\\)",
      ],
      correct: 1,
      why: "Arnoldi orthogonaliseert tegen alle \\(j\\) vorige vectoren, Lanczos enkel tegen de laatste twee.",
    });
  },
});
