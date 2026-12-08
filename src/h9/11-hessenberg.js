/* =====================================================================
   Hoofdstuk 9 · stap 11: Gelijkvormige Hessenberg-matrix (§9.2, §9.2.1)
   ===================================================================== */

lessons.push({
  id: "h9-hessenberg",
  title: "Naar een gelijkvormige Hessenberg-matrix",
  lead: "Hoe bereken je alle eigenwaarden van een matrix? Het QR-algoritme brengt de matrix eerst in eindig veel stappen naar Hessenberg-vorm. Dat is zo dicht bij bovendriehoeks als je met gelijkvormigheidstransformaties zonder iteratie kan komen.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Om alle eigenwaarden te vinden, wil je de matrix gelijkvormig omvormen tot een driehoeksmatrix. Dat kan niet in eindig veel stappen. Je kan wel in eindig veel stappen een Hessenberg-matrix bereiken, met nullen onder de eerste subdiagonaal. Daarvoor gebruik je Householder-reflecties, links en rechts tegelijk. Het iteratieve deel van het algoritme werkt daarna enkel met die Hessenberg-matrix, en dat is veel goedkoper.</p>
<h2>Het impliciet verschoven QR-algoritme</h2>
<p>Het standaardalgoritme om alle eigenwaarden van een matrix te berekenen, is het <b>impliciet verschoven QR-algoritme</b>. Je kan het rechtstreeks toepassen op kleine en middelgrote matrices, met \(m\) van de orde \(10^3\). Bij grote matrices los je er het gereduceerde eigenwaardenprobleem mee op, bijvoorbeeld bij deelruimte-iteratie of bij Arnoldi, waar het de eigenwaarden van \(H_k\) zoekt.</p>
<p>Het algoritme heeft twee grote stappen. In de eerste stap transformeer je de matrix met Householder-reflecties naar een gelijkvormige Hessenberg-matrix. Die structuur ligt het dichtst bij een bovendriehoeksmatrix, waarop je de eigenwaarden gewoon op de diagonaal afleest. In de tweede stap vorm je de Hessenberg-matrix iteratief om tot een (blok-)bovendriehoeksmatrix. Dat dit iteratief moet, volgt uit Stelling 9.0.1.</p>
<h2>Nullen onder de subdiagonaal</h2>
<p>Om \(A\in\mathbb C^{m\times m}\) om te vormen naar een gelijkvormige Hessenberg-matrix moet je nullen maken onder de subdiagonaal.</p>
$$H=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1m}\\h_{21}&h_{22}&\cdots&h_{2m}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{m,m-1}&h_{mm}\end{bmatrix} \tag{9.13}$$
<p>Daarvoor kan je Givens-rotaties of Householder-reflecties gebruiken. We beperken ons tot Householder-reflecties, want die vragen minder rekenwerk.</p>
<p>Met de notatie van §2.3.4 bepaal je eerst een orthogonale matrix \(Q_{2,m}\) zodat \(Q_{2,m}^*A\) nullen heeft in de eerste kolom onder de subdiagonaal. De eigenwaarden mogen niet veranderen, dus vermenigvuldig je daarna rechts met \((Q_{2,m}^*)^{-1}=Q_{2,m}\). De matrices \(A\) en \(Q_{2,m}^*AQ_{2,m}\) zijn gelijkvormig, en dat kan je van \(A\) en \(Q_{2,m}^*A\) niet zeggen. Daarna maak je nullen in de tweede kolom, en zo verder tot je de vorm (9.13) bereikt. Bij een \(4\times4\) matrix verloopt dat zo, met \(\times\) voor een element dat niet nul is.</p>
$$A=\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{2,4}^*\,\cdot}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&\times&\times&\times\end{bmatrix}$$
$$\xrightarrow{\cdot\,Q_{2,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{3,4}^*\,\cdot}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&0&\times&\times\end{bmatrix}$$
$$\xrightarrow{\cdot\,Q_{3,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&0&\times&\times\end{bmatrix}$$
<p>Samengevat is</p>
$$\begin{aligned}Q_{3,4}^*Q_{2,4}^*AQ_{2,4}Q_{3,4}&=H,\\A=(Q_{2,4}Q_{3,4})H(Q_{2,4}Q_{3,4})^*&=QHQ^* .\end{aligned}$$
<p>De overgang van \(A\) naar \(H\) is een gelijkvormigheidstransformatie, en die bewaart de eigenwaarden.</p>
<h2>Waarom niet meteen bovendriehoeks?</h2>
<p>Omdat je tweezijdig vermenigvuldigt, kan je \(A\) niet rechtstreeks herleiden tot een bovendriehoeksmatrix. Met een vermenigvuldiging links kan je wel nullen maken direct onder de diagonaal. Maar de vermenigvuldiging rechts mengt dan ook de eerste kolom, en de nullen gaan weer verloren. Begin je bij de tweede rij, dan raakt \(Q_{2,m}\) de eerste kolom niet, en blijven de nullen staan.</p>
<h2>Algoritme 8</h2>
<p>Met formule (2.39) wordt de procedure Algoritme 8. Regels 6 tot 9 vermenigvuldigen links met \(Q_{j+1,m}^*\), en regels 10 tot 12 vermenigvuldigen rechts met \(Q_{j+1,m}\). Wil je \(Q\) expliciet, dan voer je ook regels 14 tot 20 uit. Die lijken op Algoritme 4.</p></div>`,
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
      tex`<div class="prose"><p>Algoritme 8 kost ongeveer \(\tfrac{10}3m^3\) bewerkingen als je enkel \(H\) wil, en ongeveer \(\tfrac{16}3m^3\) als je ook \(Q\) expliciet wil.</p>
<p><b>Opmerking 9.3.</b> Je kan \(H\) ook vinden met \(m\) iteraties van Arnoldi. Voor \(k=m\) breekt de recursie (9.8) immers af, en krijg je \(AQ_m=Q_mH_m\), of \(Q_m^*AQ_m=H_m\). Algoritme 8 is wel numeriek stabieler (Opmerking 9.3). De situatie is volledig analoog aan die bij de QR-factorisatie uit §2.3. Wil je een matrix volledig herleiden, dan ligt Algoritme 8 voor de hand. Wil of kan je maar een klein blok \(H_k\) en de eerste \(k\) kolommen van \(Q\) bepalen, met \(k\ll m\), dan ligt Arnoldi voor de hand.</p>
<h2>Een klein voorbeeld</h2>
<p>Bij een \(3\times3\) matrix is er maar één reflectie nodig. In de eerste kolom moet enkel het element 4 weg.</p>
$$A=\begin{bmatrix}1&2&3\\3&1&2\\4&2&1\end{bmatrix}$$
<p>Neem het stuk van de eerste kolom vanaf de subdiagonaal, \(x=[3\ \ 4]^T\), met \(\|x\|_2=5\). Dan is \(v=x+5e_1=[8\ \ 4]^T\), en de reflectie spiegelt \(x\) naar \([-5\ \ 0]^T\).</p>
$$P=I-2\frac{vv^T}{v^Tv}=\begin{bmatrix}-3/5&-4/5\\-4/5&3/5\end{bmatrix},\qquad Q_{2,3}=\begin{bmatrix}1&0\\0&P\end{bmatrix}$$
<p>Links vermenigvuldigen combineert rij 2 en rij 3, en maakt de nul op positie \((3,1)\). Rechts vermenigvuldigen combineert kolom 2 en kolom 3, en laat die nul staan.</p>
$$Q_{2,3}^TA=\begin{bmatrix}1&2&3\\-5&-2.2&-2\\0&0.4&-1\end{bmatrix}$$
$$H=Q_{2,3}^TAQ_{2,3}=\begin{bmatrix}1&-3.6&0.2\\-5&2.92&0.56\\0&0.56&-0.92\end{bmatrix}$$
<p>Het spoor blijft 3, en \(A\) en \(H\) hebben dezelfde eigenwaarden \(6.3275\), \(-2.5084\) en \(-0.8191\). Het subdiagonaalelement \(-5\) is \(-\operatorname{sign}(x_1)\|x\|_2\), zoals in regel 6.</p>
<h2>Voorbeeld 9.6</h2>
<p>We bekijken de matrix</p>
$$A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209042\\5.141004&1.662580&2.565090&3.838912\\-3.188632&0.355978&1.217444&-2.270835\\3.950505&-0.527946&4.301668&4.765161\end{bmatrix}. \tag{9.14}$$
<p>De eerste reflectie werkt op \(x=[5.141004\ \ {-3.188632}\ \ 3.950505]^T\), het stuk van de eerste kolom onder de diagonaal. Volgens regel 6 wordt dat stuk afgebeeld op \(-\operatorname{sign}(x_1)\|x\|_2e_1\). Omdat \(x_1=5.141004>0\), is \(\operatorname{sign}(x_1)=1\). De lengte van \(x\) is</p>
$$\|x\|_2=\sqrt{5.141004^2+(-3.188632)^2+3.950505^2}\approx7.225218745.$$
<p>Dus wordt \(x\) afgebeeld op \([-\|x\|_2\ \ 0\ \ 0]^T\), en \(h_{21}=-\|x\|_2\approx-7.225219\). De matrix hierboven vermeldt \(-7.225218\); met de hier afgedrukte invoerwaarden wijkt de laatste decimaal dus af. Het minteken zelf komt door de tekenkeuze in de Householder-reflectie.</p>
$$Q_{2,4}^*A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209043\\-7.225218&-0.737223&-3.639878&-6.339118\\0&0.974767&2.817396&0.353571\\0&-1.294586&2.319433&1.513695\end{bmatrix}$$
<p>Rechts vermenigvuldigen verandert enkel de kolommen 2 tot 4.</p>
$$Q_{2,4}^*AQ_{2,4}=\begin{bmatrix}3.354814&-1.560930&-1.267230&0.647301\\-7.225218&2.384225&-4.444744&-5.341942\\0&0.356470&2.976824&0.156050\\0&1.117119&1.697575&2.284137\end{bmatrix}$$
<p>De tweede reflectie maakt een nul in de tweede kolom.</p>
$$Q_{3,4}^*Q_{2,4}^*AQ_{2,4}=\begin{bmatrix}3.354814&-1.560930&-1.267229&0.647301\\-7.225218&2.384225&-4.444744&-5.341942\\0&-1.172615&-2.522176&-2.223475\\0&0&-2.319885&0.545703\end{bmatrix}$$
<p>Na de laatste vermenigvuldiging rechts heb je de Hessenberg-matrix \(H=Q_{3,4}^*Q_{2,4}^*AQ_{2,4}Q_{3,4}\).</p>
$$H=\begin{bmatrix}3.354814&-1.560930&-0.231434&1.404033\\-7.225218&2.384225&6.440310&2.610461\\0&-1.172615&2.884976&1.726883\\0&0&0.185358&2.375984\end{bmatrix}$$</div>`,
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
