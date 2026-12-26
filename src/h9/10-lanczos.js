/* =====================================================================
   Hoofdstuk 9 · stap 10: Lanczos' algoritme (§9.1.3.5)
   ===================================================================== */

/* Hessenberg en Hermitiaans geeft samen tridiagonaal */
function tridiagFiguur() {
  const s = 19;
  const rooster = (x, titel, gespiegeld) => {
    let g = cvTekst(x + 2.5 * s, 16, titel, "var(--muted)");
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        const boven = j > i + 1, nul = i > j + 1 || (boven && gespiegeld);
        g += `<rect x="${x + j * s}" y="${28 + i * s}" width="${s}" height="${s}" style="fill:${nul ? "none" : "var(--accent)"};fill-opacity:0.5;stroke:var(--line);stroke-width:1.5"/>`;
        if (nul) g += cvTekst(x + (j + 0.5) * s, 28 + (i + 0.5) * s + 5, "0", boven ? "var(--warm)" : "var(--muted)");
      }
    }
    return g;
  };
  return cvSvg(134, "een Hessenberg-matrix heeft nullen linksonder, door de symmetrie komen er dezelfde nullen rechtsboven",
    rooster(80, "Hessenberg", false) + rooster(305, "ook Hermitiaans", true)
    + cvLijn(192, 76, 276, 76, "stroke:var(--warm)") + `<polygon points="286,76 275,71 275,81" style="fill:var(--warm)"/>`
    + cvTekst(238, 66, "spiegelen", "var(--warm)"));
}

/* welke stukken trek je in stap j = 6 van A q_j af? */
function aftrekFiguur() {
  let h = "";
  [["Arnoldi", 0, 30], ["Lanczos", 4, 78]].forEach(([naam, van, y]) => {
    h += cvTekst(14, y + 5, naam, "var(--muted)", "start");
    for (let i = 0; i < 6; i++) {
      const x = 90 + i * 44, aan = i >= van, kl = aan ? "var(--accent)" : "var(--line)";
      h += `<rect x="${x}" y="${y - 15}" width="36" height="30" rx="5" style="fill:${aan ? kl : "none"};fill-opacity:0.3;stroke:${kl};stroke-width:1.5"/>`
        + cvTekst(x + 18, y + 5, "q" + "₁₂₃₄₅₆"[i], aan ? "var(--accent)" : "var(--muted)");
    }
    h += cvTekst(364, y + 5, `${6 - van} aftrekken`, "var(--warm)", "start");
  });
  return cvSvg(104, "in stap 6 trekt Arnoldi zes stukken af en Lanczos enkel die langs q5 en q6", h);
}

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
<li><b>\(H_m\) is Hessenberg.</b> Dat is bij Arnoldi altijd zo: er staan nullen onder de subdiagonaal.</li>
<li><b>\(H_m\) is Hermitiaans</b>, want \(H_m^*=Q_m^*A^*Q_m=Q_m^*AQ_m=H_m\).</li>
<li><b>Samen geeft dat tridiagonaal.</b> De nullen linksonder worden gespiegeld naar rechtsboven.</li>
</ol>
${tridiagFiguur()}
<p>\(H_k\), met \(k\lt m\), is het blok linksboven in \(H_m\), en dus ook tridiagonaal.</p>
<h2>Enkel de laatste twee vectoren tellen</h2>
<p>Arnoldi trekt van \(Aq_j\) de stukken langs alle vorige vectoren af, met \(h_{ij}=q_i^*Aq_j\). Nu zijn \(h_{1j},\dots,h_{j-2,j}\) nul. \(Aq_j\) staat dus al loodrecht op \(q_1,\dots,q_{j-2}\), en daar valt niets af te trekken. Voor \(j=6\) ziet dat er zo uit.</p>
${aftrekFiguur()}
<p>Hoe groot \(j\) ook is, je trekt maar twee stukken af:</p>
$$h_{j+1,j}\,q_{j+1}=Aq_j-h_{j-1,j}\,q_{j-1}-h_{jj}\,q_j$$
<p>Door de symmetrie is \(h_{j-1,j}=h_{j,j-1}\). Dat getal ken je al uit de vorige stap: het is de lengte waardoor je deelde om \(q_j\) te krijgen. Enkel \(h_{jj}\) vraagt nog een inproduct.</p>
<h2>Een voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). Na twee stappen heb je \(h_{32}=0.894\) en</p>
$$q_1=\tfrac12\begin{bmatrix}1\\1\\1\\1\end{bmatrix},\quad q_2=\tfrac1{\sqrt{20}}\begin{bmatrix}-3\\-1\\1\\3\end{bmatrix},\quad q_3=\tfrac12\begin{bmatrix}1\\-1\\-1\\1\end{bmatrix}.$$
<h4>1. Vermenigvuldig met \(A\)</h4>
$$Aq_3=\tfrac12[1\ \ {-2}\ \ {-3}\ \ 4]^T$$
<h4>2. Sla \(q_1\) over</h4>
<p>Arnoldi berekent hier \(h_{13}\). Lanczos weet dat dat nul is. Ter controle:</p>
$$q_1^TAq_3=\tfrac14(1-2-3+4)=0$$
<h4>3. Kopieer \(h_{23}\) en bereken \(h_{33}\)</h4>
$$h_{23}=h_{32}=0.894,\qquad h_{33}=q_3^TAq_3=\tfrac14(1+2+3+4)=2.5$$
<h4>4. Trek twee stukken af</h4>
$$Aq_3-0.894\,q_2-2.5\,q_3=[-0.15\ \ 0.45\ \ {-0.45}\ \ 0.15]^T$$
<p>De lengte is \(h_{43}=0.671\). Deel erdoor en je hebt \(q_4\).</p>
<h4>5. Bekijk \(H_3\)</h4>
$$H_3=\begin{bmatrix}2.5&1.118&0\\1.118&2.5&0.894\\0&0.894&2.5\end{bmatrix}$$
<p><b>Besluit.</b> \(H_3\) is tridiagonaal, en deze stap vroeg één inproduct \(q_i^TAq_3\) in plaats van drie.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat win je?</h2>
<div class="scroll-x"><table class="overview" aria-label="Arnoldi en Lanczos vergeleken in stap j"><thead><tr><th>in stap \(j\)</th><th>Arnoldi</th><th>Lanczos</th></tr></thead><tbody>
<tr><td>producten met \(A\)</td><td>1</td><td>1</td></tr>
<tr><td>stukken aftrekken</td><td>\(j\)</td><td>2</td></tr>
<tr><td>werk naast \(Aq_j\)</td><td>\(\mathcal O(jm)\)</td><td>\(\mathcal O(m)\)</td></tr>
<tr><td>vectoren nodig</td><td>\(q_1,\dots,q_j\)</td><td>\(q_{j-1},q_j\)</td></tr></tbody></table></div>
<p>In stap 100 trekt Arnoldi dus 100 stukken af, en Lanczos nog altijd 2. Wil je ook eigenvectoren \(Q_ky\) benaderen, dan heb je wel alle \(q_i\) nodig.</p>
<h2>Algoritme 7</h2>
<p>Algoritme 6 vereenvoudigt zo tot het algoritme van <b>Lanczos</b>. Let op regel 9. Daar kopieer je \(h_{j,j-1}\), waar Arnoldi een inproduct uitrekent.</p></div>`,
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
