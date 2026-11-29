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
    ui.quiz(root, { q: 'Wat is de rekenkost van stap \\(j\\) bij Lanczos tegenover Arnoldi (naast het matrix-vectorproduct)?',
      opts: ['Beide \\(\\mathcal{O}(jm)\\).', 'Lanczos \\(\\mathcal{O}(m)\\), Arnoldi \\(\\mathcal{O}(jm)\\).', 'Lanczos \\(\\mathcal{O}(m^2)\\), Arnoldi \\(\\mathcal{O}(m)\\).'], correct: 1,
      why: 'Arnoldi orthogonaliseert tegen alle \\(j\\) vorige vectoren (\\(j\\) inwendige producten van lengte \\(m\\)); Lanczos enkel tegen de laatste twee.' });
  },
});
