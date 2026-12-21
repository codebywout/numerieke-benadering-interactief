/* =====================================================================
   Hoofdstuk 9 · stap 11: Gelijkvormige Hessenberg-matrix (§9.2, §9.2.1)
   ===================================================================== */

lessons.push({
  id: "h9-hessenberg",
  title: "Naar een gelijkvormige Hessenberg-matrix",
  lead: "Hoe bereken je alle eigenwaarden van een matrix? Het QR-algoritme brengt de matrix eerst in eindig veel stappen naar Hessenberg-vorm. Pas daarna begint het iteratieve deel.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het impliciet verschoven QR-algoritme</h2>
<p>Dit is het standaardalgoritme om alle eigenwaarden te berekenen. Het werkt rechtstreeks op matrices met \(m\) van de orde \(10^3\). Bij grotere matrices lost het het kleine probleem op, bijvoorbeeld voor \(H_k\) bij Arnoldi. Het heeft twee grote stappen.</p>
<ol>
<li><b>Naar Hessenberg-vorm.</b> Met Householder-reflecties, in eindig veel bewerkingen. Dat is deze les.</li>
<li><b>Naar (blok-)bovendriehoeksvorm.</b> Daar lees je de eigenwaarden af op de diagonaal. Dat moet iteratief, door Stelling 9.0.1.</li>
</ol>
<h2>Nullen onder de subdiagonaal</h2>
<p>We zoeken een matrix met dezelfde eigenwaarden als \(A\in\mathbb C^{m\times m}\) en met deze vorm.</p>
$$H=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1m}\\h_{21}&h_{22}&\cdots&h_{2m}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{m,m-1}&h_{mm}\end{bmatrix} \tag{9.13}$$
<p>Dat kan met Givens-rotaties of met Householder-reflecties. We nemen reflecties, want die vragen minder rekenwerk. Per kolom doe je twee dingen, met de notatie van §2.3.4.</p>
<ol>
<li><b>Vermenigvuldig links met \(Q_{2,m}^*\).</b> Dat maakt nullen in de eerste kolom, onder de subdiagonaal.</li>
<li><b>Vermenigvuldig rechts met \(Q_{2,m}\).</b> Zo blijven de eigenwaarden dezelfde, want \(Q_{2,m}^*AQ_{2,m}\) is gelijkvormig met \(A\). Kolom 1 verandert niet, dus de nullen blijven staan.</li>
</ol>
<p>Daarna volgt de tweede kolom, enzovoort. Voor \(m=4\) geeft dat</p>
$$\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{2,4}^*\,\cdot\,Q_{2,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{3,4}^*\,\cdot\,Q_{3,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&0&\times&\times\end{bmatrix}$$
<p>Samengevat is</p>
$$\begin{aligned}Q_{3,4}^*Q_{2,4}^*AQ_{2,4}Q_{3,4}&=H,\\A=(Q_{2,4}Q_{3,4})H(Q_{2,4}Q_{3,4})^*&=QHQ^* .\end{aligned}$$
<h2>Waarom niet meteen bovendriehoeks?</h2>
<p>Dan zou je links ook nullen moeten maken vlak onder de diagonaal, met een reflectie die rij 1 meeneemt. De vermenigvuldiging rechts mengt dan ook kolom 1, en de nullen gaan weer verloren.</p>
<h2>Algoritme 8</h2>
<p>Regels 6 tot 9 vermenigvuldigen links met \(Q_{j+1,m}^*\), regels 10 tot 12 rechts met \(Q_{j+1,m}\). Regels 14 tot 20 heb je enkel nodig als je \(Q\) expliciet wil.</p></div>`,
    );
    const algo = ui.algo(
      "Algoritme 8 · Gelijkvormige Hessenberg-matrix via Householder-transformaties",
      [
        "H = A",
        "for j = 1 to m − 2 do",
        "    x = H_{j+1:m, j}",
        "    vⱼ = x + sign(x₁) ‖x‖₂ e₁",
        "    vⱼ = vⱼ / ‖vⱼ‖₂",
        "    H_{j+1, j} = −sign(x₁) ‖x‖₂,  H_{j+2:m, j} = 0",
        "    for k = j + 1 to m do",
        "        H_{j+1:m, k} = H_{j+1:m, k} − 2 (vⱼ* H_{j+1:m, k}) vⱼ",
        "    end for",
        "    for k = 1 to m do",
        "        H_{k, j+1:m} = H_{k, j+1:m} − 2 (H_{k, j+1:m} vⱼ) vⱼ*",
        "    end for",
        "end for",
        "for i = 1 to m do",
        "    w = eᵢ",
        "    for k = m − 2 downto 1 do",
        "        w_{k+1:m} = w_{k+1:m} − 2 (vₖ* w_{k+1:m}) vₖ",
        "    end for",
        "    Q_{1:m, i} = w",
        "end for",
      ],
    );
    const demoA = [
      [1, 2, 3, 4],
      [3, 1, 2, 1],
      [4, 2, 1, 3],
      [2, 3, 1, 2],
    ];
    const steps = LA.hessenbergSteps(demoA);
    const player = add(root, '<figure class="fig-plot arn-play"></figure>');
    const grid = add(
      player,
      '<div class="split hessenberg-player-grid" style="align-items:stretch"></div>',
    );
    grid.appendChild(algo);
    const visual = add(
      grid,
      '<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:14px;overflow-x:auto"></div>',
    );
    const display = add(visual, '<div></div>');
    const mats = add(
      player,
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin-top:14px;padding:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);align-items:flex-start;overflow-x:auto"></div>',
    );
    ui.stepper(
      player,
      steps.length,
      (i) => {
        const s = steps[i];
        let note = "Start met \\(H=A\\) en \\(Q=I\\).";
        if (s.side === "L") {
          const vector = (values) =>
            values.map((v) => Number(v.toFixed(3))).join(",\\, ");
          const x = vector(s.x);
          const reflected = vector([
            s.alpha,
            ...new Array(s.x.length - 1).fill(0),
          ]);
          note = `Ronde ${s.j + 1}: \\(x=[${x}]^\\mathsf{T}\\) wordt met \\(Q_{${s.j + 2},${demoA.length}}^*\\) naar \\([${reflected}]^\\mathsf{T}\\) gespiegeld. Linksvermenigvuldiging maakt de nieuwe nullen.`;
        } else if (s.side === "R") {
          note = `Vermenigvuldig nu ook rechts met \\(Q_{${s.j + 2},${demoA.length}}\\). Zo blijft \\(H=Q^*AQ\\); Q bevat het product van de reflectoren tot nu toe.`;
        }
        const cls = (r, c) => {
          if (!s.side) return "";
          if (s.side === "L") {
            if (c === s.j && r === s.j + 1) return "chg";
            if (c === s.j && r > s.j + 1) return "newzero";
            return r >= s.j + 1 && c > s.j ? "chg" : "";
          }
          return c > s.j ? "chg" : "";
        };
        algo.highlight(
          s.side === "L"
            ? [2, 3, 4, 5, 6, 7, 8, 9]
            : s.side === "R"
              ? [2, 10, 11, 12]
              : 1,
        );
        if (window.MathJax && MathJax.typesetClear) {
          MathJax.typesetClear([display]);
        }
        display.innerHTML =
          `<p class="caption">${note}</p>` +
          ui.matrix(s.H, { d: 3, label: "H =", cls });
        ui.typeset(display);
        mats.innerHTML =
          ui.matrix(demoA, { d: 2, label: "A =" }) +
          ui.matrix(s.Q, { d: 3, label: "Q =" });
      },
      { label: "Stap", fmt: (i) => i + 1 },
    );
    add(
      root,
      tex`<div class="prose"><p><b>Rekenkost.</b> Ongeveer \(\tfrac{10}3m^3\) bewerkingen voor enkel \(H\), en ongeveer \(\tfrac{16}3m^3\) voor \(H\) en \(Q\).</p>
<p><b>Opmerking 9.3.</b> Ook \(m\) iteraties van Arnoldi geven een Hessenberg-matrix, want voor \(k=m\) wordt (9.8) \(Q_m^*AQ_m=H_m\). Algoritme 8 is numeriek stabieler. De keuze is dezelfde als bij de QR-factorisatie uit §2.3.</p>
<ul>
<li>Wil je de matrix volledig herleiden, gebruik dan Algoritme 8.</li>
<li>Wil of kan je enkel een klein blok \(H_k\) en de eerste \(k\) kolommen van \(Q\) bepalen, met \(k\ll m\), gebruik dan Arnoldi.</li>
</ul>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een \(3\times3\) matrix. Enkel het element 4 in de eerste kolom moet weg.</p>
$$A=\begin{bmatrix}1&2&3\\3&1&2\\4&2&1\end{bmatrix}$$
<h4>1. De reflectie</h4>
<p>Neem \(x=[3\ \ 4]^T\), met \(\|x\|_2=5\). Dan is \(v=x+5e_1=[8\ \ 4]^T\).</p>
$$P=I-2\frac{vv^T}{v^Tv}=\begin{bmatrix}-0.6&-0.8\\-0.8&0.6\end{bmatrix},\qquad Q_{2,3}=\begin{bmatrix}1&0\\0&P\end{bmatrix}$$
<h4>2. Links vermenigvuldigen</h4>
<p>Dat mengt rij 2 en 3, en maakt de nul.</p>
$$Q_{2,3}^TA=\begin{bmatrix}1&2&3\\-5&-2.2&-2\\0&0.4&-1\end{bmatrix}$$
<h4>3. Rechts vermenigvuldigen</h4>
<p>Dat mengt kolom 2 en 3. De nul blijft staan.</p>
$$H=Q_{2,3}^TAQ_{2,3}=\begin{bmatrix}1&-3.6&0.2\\-5&2.92&0.56\\0&0.56&-0.92\end{bmatrix}$$
<p><b>Besluit.</b> \(H\) is een Hessenberg-matrix met dezelfde eigenwaarden als \(A\), namelijk \(6.3275\), \(-2.5084\) en \(-0.8191\).</p>`),
    );
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.6</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een \(4\times4\) matrix, dus twee reflecties.</p>
$$A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209042\\5.141004&1.662580&2.565090&3.838912\\-3.188632&0.355978&1.217444&-2.270835\\3.950505&-0.527946&4.301668&4.765161\end{bmatrix} \tag{9.14}$$
<h4>1. Kolom 1, links met \(Q_{2,4}^*\)</h4>
$$Q_{2,4}^*A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209043\\-7.225218&-0.737223&-3.639878&-6.339118\\0&0.974767&2.817396&0.353571\\0&-1.294586&2.319433&1.513695\end{bmatrix}$$
<h4>2. Kolom 1, rechts met \(Q_{2,4}\)</h4>
<p>Enkel kolommen 2 tot 4 veranderen.</p>
$$Q_{2,4}^*AQ_{2,4}=\begin{bmatrix}3.354814&-1.560930&-1.267230&0.647301\\-7.225218&2.384225&-4.444744&-5.341942\\0&0.356470&2.976824&0.156050\\0&1.117119&1.697575&2.284137\end{bmatrix}$$
<h4>3. Kolom 2, links met \(Q_{3,4}^*\)</h4>
$$Q_{3,4}^*Q_{2,4}^*AQ_{2,4}=\begin{bmatrix}3.354814&-1.560930&-1.267229&0.647301\\-7.225218&2.384225&-4.444744&-5.341942\\0&-1.172615&-2.522176&-2.223475\\0&0&-2.319885&0.545703\end{bmatrix}$$
<h4>4. Kolom 2, rechts met \(Q_{3,4}\)</h4>
<p>Enkel kolommen 3 en 4 veranderen.</p>
<p><b>Besluit.</b> De gelijkvormige Hessenberg-matrix is \(H=Q_{3,4}^*Q_{2,4}^*AQ_{2,4}Q_{3,4}\).</p>
$$H=\begin{bmatrix}3.354814&-1.560930&-0.231434&1.404033\\-7.225218&2.384225&6.440310&2.610461\\0&-1.172615&2.884976&1.726883\\0&0&0.185358&2.375984\end{bmatrix}$$`),
    );
    ui.quiz(root, {
      q: "Waarom vermenigvuldig je na \\(Q_{2,m}^*A\\) ook rechts met \\(Q_{2,m}\\)?",
      opts: [
        "Om de nullen in de eerste kolom te behouden",
        "Om een gelijkvormigheidstransformatie te krijgen, zodat de eigenwaarden niet veranderen",
        "Om de rekenkost te halveren",
      ],
      correct: 1,
      why: "\\(Q^*A\\) heeft andere eigenwaarden dan \\(A\\), terwijl \\(Q^*AQ=Q^{-1}AQ\\) dezelfde eigenwaarden heeft.",
    });
  },
});
