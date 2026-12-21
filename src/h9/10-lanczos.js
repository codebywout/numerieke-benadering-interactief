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
<p>Neem \(A=A^*\). Voor \(k=m\) wordt de recursiebetrekking (9.8) \(AQ_m=Q_mH_m\), dus</p>
$$H_m=Q_m^*AQ_m .$$
<ol>
<li>Het rechterlid is Hermitiaans, want \((Q_m^*AQ_m)^*=Q_m^*A^*Q_m=Q_m^*AQ_m\). Dus is \(H_m\) Hermitiaans.</li>
<li>\(H_m\) is ook een Hessenberg-matrix, met nullen onder de subdiagonaal. Door de symmetrie staan er dan ook nullen boven de superdiagonaal.</li>
<li>\(H_k\), met \(k\lt m\), is een diagonaal blok van \(H_m\), en dus ook tridiagonaal.</li>
</ol>
$$H_k=\begin{bmatrix}\times&\times&0&0\\\times&\times&\times&0\\0&\times&\times&\times\\0&0&\times&\times\end{bmatrix}\qquad(k=4)$$
<h2>Drie termen in plaats van \(j+1\)</h2>
<p>In kolom \(j\) blijven enkel \(h_{j-1,j}\), \(h_{jj}\) en \(h_{j+1,j}\) over. Je moet \(Aq_j\) dus enkel nog orthogonaliseren ten opzichte van \(q_{j-1}\) en \(q_j\).</p>
$$h_{j+1,j}\,q_{j+1}=Aq_j-h_{j-1,j}\,q_{j-1}-h_{jj}\,q_j$$
<p>Naast het matrix-vectorproduct kost elke stap zo een vast aantal bewerkingen, hoe groot \(j\) ook wordt.</p>
<h2>Algoritme 7</h2>
<p>Algoritme 6 vereenvoudigt tot het algoritme van <b>Lanczos</b>. Let op regel 9. Daar kopieer je \(h_{j,j-1}\), waar Arnoldi een inproduct uitrekent.</p></div>`,
    );
    arnKeuze(
      root,
      [
        { t: "tridiagonaal", A: [[2, 1, 0], [1, 3, 1], [0, 1, 4]], b: [1, 1, 1], n: tex`Volg Algoritme 7 regel per regel.` },
        { t: "diagonaal", A: [[1, 0, 0], [0, 2, 0], [0, 0, 3]], b: [1, 1, 1], n: tex`Dezelfde matrix als bij Arnoldi. Je krijgt precies dezelfde \(H\) en \(Q\).` },
        { t: "vol", A: [[4, 1, 2], [1, 3, 0], [2, 0, 1]], b: [1, 0, 1], n: tex`\(A\) is symmetrisch zonder veel nullen. Ook hier is \(H\) symmetrisch, met \(h_{12}=h_{21}\).` },
      ],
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
