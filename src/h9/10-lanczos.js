/* =====================================================================
   Hoofdstuk 9 · stap 10: Lanczos
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   10. Lanczos
   ================================================================= */
lessons.push({
  id: 'h9-lanczos', title: "Lanczos' algoritme voor Hermitiaanse matrices", lead: 'Als A = A*, wordt H_k tridiagonaal en volstaat een korte recursie.',
  build(root) {
    add(root, tex`<div class="prose"><ol><li>Voor \(k=m\) geeft (9.8) \(Q_m^*AQ_m=H_m\).</li><li>Het linkerlid is Hermitiaans: \((Q_m^*AQ_m)^*=Q_m^*A^*Q_m=Q_m^*AQ_m\). Dus ook \(H_m\).</li>
<li>Hessenberg (nullen onder de subdiagonaal) én Hermitiaans (dus ook nullen boven de superdiagonaal): <b>tridiagonaal</b>.</li><li>\(H_k\) is een diagonaal blok van \(H_m\), dus ook tridiagonaal.</li></ol>
<p>Gevolg: om \(Aq_j\) te orthogonaliseren ten opzichte van \(q_1,\dots,q_j\) volstaat het dat te doen ten opzichte van \(q_{j-1}\) en \(q_j\). Elke stap kost een vast aantal bewerkingen, onafhankelijk van \(j\).</p></div>`);
    const d = ui.demo(root, 'Structuur', 'H₁₀ voor een symmetrische en een niet-symmetrische matrix');
    const R = getRitz93(); const Hs = R.H.slice(0, 10).map(r => r.slice(0, 10));
    const r = rng(3), N = 40, An = Array.from({ length: N }, () => Array.from({ length: N }, () => r() - 0.5));
    const Hn = LA.arnoldi(x => LA.matvec(An, x), An.map(() => 1), 10).H.slice(0, 10);
    const cls = (i, j, v) => Math.abs(v) < 1e-10 ? 'zero' : (j > i + 1 ? 'chg' : '');
    add(d, `<div class="split"><div><p style="margin:0 0 6px"><b>Voorbeeld 9.3</b> (symmetrisch): tridiagonaal</p>${ui.matrix(Hs, { symbolic: true, cls })}</div><div><p style="margin:0 0 6px"><b>Willekeurige 40×40</b> (niet-symmetrisch): volle Hessenberg</p>${ui.matrix(Hn, { symbolic: true, cls })}</div></div>`);
    ui.info(d, '× = niet nul (|h| > 10⁻¹⁰). Blauw gemarkeerd: elementen boven de superdiagonaal, die Lanczos niet hoeft te berekenen.');
    const alg = ui.algo("Algoritme 7 · Lanczos (vereist: A Hermitiaans)", ['q₁ = b / ‖b‖₂', 'v₁ = A q₁', 'h₁₁ = q₁* v₁', 'v₁ = v₁ − h₁₁ q₁', 'h₂₁ = ‖v₁‖₂', 'q₂ = v₁ / h₂₁', 'for j = 2, 3, … do', '    vⱼ = A qⱼ', '    hⱼ₋₁,ⱼ = hⱼ,ⱼ₋₁            (symmetrie)', '    hⱼⱼ = qⱼ* vⱼ', '    vⱼ = vⱼ − hⱼ₋₁,ⱼ qⱼ₋₁ − hⱼⱼ qⱼ  (slechts 2 vectoren)', '    hⱼ₊₁,ⱼ = ‖vⱼ‖₂', '    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ', 'end for']);
    alg.highlight([9, 11]); root.appendChild(alg);
    add(root, tex`<div class="prose"><h2>De drietermsrecursie</h2>
<p>Schrijf de Arnoldi-regel \(Aq_j=h_{1j}q_1+\dots+h_{jj}q_j+h_{j+1,j}q_{j+1}\) op voor een tridiagonale \(H\). Alle \(h_{ij}\) met \(i\lt j-1\) zijn nul, dus er blijven maar drie termen over:</p>
$$h_{j+1,j}\,q_{j+1}=Aq_j-h_{j-1,j}\,q_{j-1}-h_{jj}\,q_j,$$ $$h_{j-1,j}=h_{j,j-1}.$$
<p>Dat is regel 11 van Algoritme 7. Wie enkel eigenwaarden wil, hoeft daardoor zelfs niet alle \(q_j\) te bewaren: de laatste twee volstaan. In het handvoorbeeld van de stap <a href="#h9-krylov">Krylov-ruimte en Arnoldi</a> zag je de symmetrie al: \(h_{12}=h_{21}=\sqrt5/2\), en \(h_{13}\) zou nul zijn.</p></div>`);
    add(root, B('voorbeeld', ': Lanczos met de hand op diag(1, 2, 3, 4)', tex`<p>Dezelfde matrix en startvector als in het handvoorbeeld bij <a href="#h9-krylov">Arnoldi</a>: \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\). Nu orthogonaliseer je in elke stap enkel tegen de <em>laatste twee</em> vectoren. We noteren \(\alpha_j=h_{jj}\) en \(\beta_j=h_{j+1,j}\), zodat \(T_k\) op de diagonaal de \(\alpha_j\) heeft en ernaast de \(\beta_j\).</p>
<h4>Stap 1</h4>
<p>\(q_1=\tfrac12[1\ 1\ 1\ 1]^T\) en \(Aq_1=\tfrac12[1\ 2\ 3\ 4]^T\), dus \(\alpha_1=q_1^TAq_1=\tfrac14(1+2+3+4)=2.5\).</p>
$$v=Aq_1-2.5\,q_1=\tfrac14[-3\ \ {-1}\ \ 1\ \ 3]^T,$$
<p>met \(\beta_1=\|v\|_2=\tfrac{\sqrt5}{2}\approx1.1180\) en \(q_2=\tfrac{1}{2\sqrt5}[-3\ \ {-1}\ \ 1\ \ 3]^T\).</p>
<h4>Stap 2: twee vectoren aftrekken</h4>
<p>\(Aq_2=\tfrac{1}{2\sqrt5}[-3\ \ {-2}\ \ 3\ \ 12]^T\) en \(\alpha_2=q_2^TAq_2=\tfrac{9+2+3+36}{20}=2.5\). Dan</p>
$$v=Aq_2-\beta_1q_1-\alpha_2q_2=\tfrac{1}{\sqrt5}[1\ \ {-1}\ \ {-1}\ \ 1]^T,$$
<p>dus \(\beta_2=\tfrac{2}{\sqrt5}\approx0.8944\) en \(q_3=\tfrac12[1\ \ {-1}\ \ {-1}\ \ 1]^T\).</p>
<h4>Stap 3: \(q_1\) is niet meer nodig</h4>
<p>\(Aq_3=\tfrac12[1\ \ {-2}\ \ {-3}\ \ 4]^T\), \(\alpha_3=\tfrac14(1+2+3+4)=2.5\). Arnoldi zou ook \(h_{13}=q_1^TAq_3\) berekenen, maar dat is \(\tfrac14(1-2-3+4)=0\): precies wat de symmetrie voorspelt. Dus</p>
$$v=Aq_3-\beta_2q_2-\alpha_3q_3=[-0.15\ \ 0.45\ \ {-0.45}\ \ 0.15]^T,$$
<p>met \(\beta_3=\sqrt{0.45}\approx0.6708\). In stap 4 wordt \(v=0\): bij \(m=4\) is de Krylov-ruimte dan heel \(\mathbb{R}^4\).</p>
<h4>Ritz-waarden</h4>
$$T_3=\begin{bmatrix}2.5&1.1180&0\\1.1180&2.5&0.8944\\0&0.8944&2.5\end{bmatrix}.$$
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>Ritz-waarden (eigenwaarden van T<sub>k</sub>)</th><th>fout op 4</th></tr></thead><tbody>
<tr><td>1</td><td>2.5</td><td>1.5</td></tr>
<tr><td>2</td><td>1.3820, 3.6180</td><td>0.38</td></tr>
<tr><td>3</td><td>1.0682, 2.5, 3.9318</td><td>0.068</td></tr>
<tr><td>4</td><td>1, 2, 3, 4</td><td>0</td></tr></tbody></table></div>
<p>Omdat alle \(\alpha_j=2.5\) zijn, kan je de Ritz-waarden van \(T_3\) zelfs exact uitrekenen: \(2.5\) en \(2.5\pm\sqrt{\beta_1^2+\beta_2^2}=2.5\pm\sqrt{2.05}\). Opnieuw convergeren de buitenste eigenwaarden 1 en 4 het snelst.</p>`));
    add(root, tex`<div class="prose"><h2>Arnoldi en Lanczos naast elkaar</h2></div>
<div class="scroll-x"><table class="data"><thead><tr><th></th><th>Arnoldi</th><th>Lanczos</th></tr></thead><tbody>
<tr><td>voor</td><td>elke \(A\)</td><td>\(A=A^*\)</td></tr>
<tr><td>\(H_k\)</td><td>Hessenberg</td><td>tridiagonaal \(T_k\)</td></tr>
<tr><td>orthogonaliseren tegen</td><td>\(q_1,\dots,q_j\)</td><td>\(q_{j-1},q_j\)</td></tr>
<tr><td>kost stap \(j\) (naast \(Aq_j\))</td><td>\(\mathcal{O}(jm)\)</td><td>\(\mathcal{O}(m)\)</td></tr>
<tr><td>geheugen (enkel eigenwaarden)</td><td>alle \(q_j\)</td><td>2 à 3 vectoren</td></tr>
<tr><td>in eindige precisie</td><td>stabiel</td><td>verlies van orthogonaliteit</td></tr></tbody></table></div>`);
    add(root, B('letop', ': de keerzijde in eindige precisie', tex`<p>Omdat Lanczos niet meer tegen alle vorige \(q\)'s orthogonaliseert, verliezen die in eindige precisie hun orthogonaliteit, vooral zodra een Ritz-waarde geconvergeerd is. Gevolg: <b>spookeigenwaarden</b>, kopieën van al gevonden eigenwaarden die opnieuw opduiken. In de praktijk gebruik je daarom (selectieve) herorthogonalisatie wanneer je de convergentie nauwkeurig wil volgen. De demo's op deze site herorthogonaliseren altijd.</p>`));
    ui.quiz(root, { q: 'Wat is de rekenkost van stap \\(j\\) bij Lanczos tegenover Arnoldi (naast het matrix-vectorproduct)?',
      opts: ['Beide \\(\\mathcal{O}(jm)\\).', 'Lanczos \\(\\mathcal{O}(m)\\), Arnoldi \\(\\mathcal{O}(jm)\\).', 'Lanczos \\(\\mathcal{O}(m^2)\\), Arnoldi \\(\\mathcal{O}(m)\\).'], correct: 1,
      why: 'Arnoldi orthogonaliseert tegen alle \\(j\\) vorige vectoren (\\(j\\) inwendige producten van lengte \\(m\\)); Lanczos enkel tegen de laatste twee.' });
  },
});
