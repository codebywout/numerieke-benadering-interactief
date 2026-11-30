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
    const alg = ui.algo(
      "Algoritme 7 · Lanczos, orthonormale basis van Krylov-ruimte (A Hermitiaans)",
      [
        "q₁ = b / ‖b‖₂",
        "v₁ = A q₁",
        "h₁₁ = q₁* v₁",
        "v₁ = v₁ − h₁₁ q₁",
        "h₂₁ = ‖v₁‖₂",
        "q₂ = v₁ / h₂₁",
        "for j = 2, 3, … do",
        "    vⱼ = A qⱼ",
        "    hⱼ₋₁,ⱼ = hⱼ,ⱼ₋₁",
        "    hⱼⱼ = qⱼ* vⱼ",
        "    vⱼ = vⱼ − hⱼ₋₁,ⱼ qⱼ₋₁ − hⱼⱼ qⱼ",
        "    hⱼ₊₁,ⱼ = ‖vⱼ‖₂",
        "    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ",
        "end for",
      ],
    );
    root.appendChild(alg);
    add(
      root,
      tex`<div class="prose"><p>Je kan de vereenvoudiging ook zo lezen. Om \(Aq_j\) te orthogonaliseren ten opzichte van \(q_1,\dots,q_j\), volstaat het om die vector te orthogonaliseren ten opzichte van \(q_{j-1}\) en \(q_j\). Alle andere componenten zijn al nul. Regel 11 is dus een recursie met drie termen.</p>
$$h_{j+1,j}\,q_{j+1}=Aq_j-h_{j-1,j}\,q_{j-1}-h_{jj}\,q_j$$
<p>Elke stap kost daardoor naast het matrix-vectorproduct een vast aantal bewerkingen, hoe groot \(j\) ook wordt.</p>
<h2>Een voorbeeld</h2>
<p>Neem opnieuw \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). De eerste twee stappen zijn dezelfde als bij Arnoldi. Ze geven \(h_{11}=h_{22}=2.5\), \(h_{21}=\tfrac{\sqrt5}2\) en \(h_{32}=\tfrac2{\sqrt5}\), met \(q_3=\tfrac12[1\ {-1}\ {-1}\ 1]^T\).</p>
<p>In de derde stap is \(Aq_3=\tfrac12[1\ {-2}\ {-3}\ 4]^T\) en \(h_{33}=2.5\). Arnoldi zou ook \(h_{13}=q_1^TAq_3\) berekenen, maar dat is \(\tfrac14(1-2-3+4)=0\), precies zoals de symmetrie voorspelt. Lanczos trekt enkel \(q_2\) en \(q_3\) af, en vindt \(h_{43}=\sqrt{0.45}\approx0.671\). Na drie stappen is</p>
$$H_3=\begin{bmatrix}2.5&1.1180&0\\1.1180&2.5&0.8944\\0&0.8944&2.5\end{bmatrix}.$$
<p>De Ritz-waarden zijn \(2.5\) en \(2.5\pm\sqrt{h_{21}^2+h_{32}^2}=2.5\pm\sqrt{2.05}\), dus \(1.068\), \(2.5\) en \(3.932\). Dat zijn dezelfde waarden als bij Arnoldi, met minder rekenwerk.</p></div>`,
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
