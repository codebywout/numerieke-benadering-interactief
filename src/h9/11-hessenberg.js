/* =====================================================================
   Hoofdstuk 9 · stap 11: Gelijkvormige Hessenberg-matrix (§9.2, §9.2.1)
   ===================================================================== */

/* rooster van m × m vakjes; vak(i, j) geeft [kleur of null, tekst, tekstkleur] */
function hesRooster(x, y, m, s, titel, vak) {
  let g = cvTekst(x + (m * s) / 2, y - 12, titel, "var(--muted)");
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
      const [kl, t, tk] = vak(i, j);
      g += `<rect x="${x + j * s}" y="${y + i * s}" width="${s}" height="${s}" style="fill:${kl || "none"};fill-opacity:0.5;stroke:var(--line);stroke-width:1.5"/>`;
      if (t) g += cvTekst(x + (j + 0.5) * s, y + (i + 0.5) * s + 5, t, tk || "var(--muted)");
    }
  }
  return g;
}

/* de twee grote stappen van het QR-algoritme */
function hesOverzichtFiguur() {
  const s = 17, y = 30;
  const vorm = (d) => (i, j) => (i > j + d ? [null, "0"] : ["var(--accent)"]);
  const pijl = (x, t, kl) => cvLijn(x, 72, x + 72, 72, `stroke:${kl}`) + `<polygon points="${x + 82},72 ${x + 71},67 ${x + 71},77" style="fill:${kl}"/>` + cvTekst(x + 40, 62, t, kl);
  return cvSvg(124, "eerst van een volle matrix naar Hessenberg-vorm in eindig veel stappen, daarna iteratief naar bovendriehoeksvorm",
    hesRooster(10, y, 5, s, "A", vorm(9)) + hesRooster(197, y, 5, s, "Hessenberg", vorm(1)) + hesRooster(385, y, 5, s, "driehoek", vorm(0))
    + pijl(105, "1. eindig", "var(--accent)") + pijl(293, "2. iteratief", "var(--warm)"));
}

/* welke rijen en kolommen mengt de eerste reflectie? */
function hesMengFiguur() {
  const s = 26, y = 34;
  return cvSvg(150, "de reflectie links mengt rijen 2 tot 4, de reflectie rechts mengt kolommen 2 tot 4 en laat kolom 1 met de nullen ongemoeid",
    hesRooster(76, y, 4, s, "links: rijen 2 tot 4", (i, j) => (i === 0 ? [null] : j === 0 && i > 1 ? ["var(--accent)", "0", "var(--hot)"] : ["var(--accent)"]))
    + hesRooster(300, y, 4, s, "rechts: kolommen 2 tot 4", (i, j) => (j === 0 ? [null, i > 1 ? "0" : "", "var(--hot)"] : ["var(--warm)"])));
}

lessons.push({
  id: "h9-hessenberg",
  title: "Naar een gelijkvormige Hessenberg-matrix",
  lead: "Hoe bereken je alle eigenwaarden van een matrix? Het QR-algoritme brengt de matrix eerst in eindig veel stappen naar Hessenberg-vorm. Pas daarna begint het iteratieve deel.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het impliciet verschoven QR-algoritme</h2>
<p>Dit is het standaardalgoritme om <b>alle</b> eigenwaarden te berekenen. Het heeft twee grote stappen.</p>
${hesOverzichtFiguur()}
<ol>
<li><b>Naar Hessenberg-vorm.</b> Met Householder-reflecties, in eindig veel bewerkingen. Dat is deze les.</li>
<li><b>Naar (blok-)bovendriehoeksvorm.</b> Daar lees je de eigenwaarden af op de diagonaal. Dat moet iteratief, door Stelling 9.0.1. Dat komt in de volgende lessen.</li>
</ol>
<p>Het werkt rechtstreeks op matrices met \(m\) van de orde \(10^3\). Bij grotere matrices lost het het kleine probleem op, bijvoorbeeld voor \(H_k\) bij Arnoldi.</p>
<h2>Nullen maken zonder de eigenwaarden te veranderen</h2>
<p>We zoeken een matrix met dezelfde eigenwaarden als \(A\in\mathbb C^{m\times m}\), en met nullen onder de subdiagonaal.</p>
$$H=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1m}\\h_{21}&h_{22}&\cdots&h_{2m}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{m,m-1}&h_{mm}\end{bmatrix} \tag{9.13}$$
<p>Je werkt kolom per kolom. Voor de eerste kolom doe je twee dingen, met de notatie van §2.3.4.</p>
<ol>
<li><b>Vermenigvuldig links met \(Q_{2,m}^*\).</b> Die reflectie mengt enkel rijen \(2\) tot \(m\). Ze maakt nullen in kolom 1, onder de subdiagonaal.</li>
<li><b>Vermenigvuldig rechts met \(Q_{2,m}\).</b> Dat is nodig voor de eigenwaarden: \(Q_{2,m}^*AQ_{2,m}\) is gelijkvormig met \(A\), maar \(Q_{2,m}^*A\) niet.</li>
</ol>
<p>Maakt die tweede stap de nullen niet weer kapot? Nee, want rechts vermenigvuldigen mengt enkel kolommen \(2\) tot \(m\). Kolom 1, met de nieuwe nullen, verandert niet.</p>
${hesMengFiguur()}
<p>Givens-rotaties kunnen ook, maar Householder-reflecties vragen minder rekenwerk.</p>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een \(3\times3\) matrix. Enkel de \(4\) linksonder moet weg.</p>
$$A=\begin{bmatrix}1&2&3\\3&1&2\\4&2&1\end{bmatrix}$$
<h4>1. De reflectie</h4>
<p>Neem het stuk van kolom 1 onder de diagonaal, \(x=[3\ \ 4]^T\). Een reflectie behoudt de lengte \(\|x\|_2=5\), dus ze kan \(x\) op \([-5\ \ 0]^T\) leggen. Daarvoor dient \(v=x+5e_1=[8\ \ 4]^T\).</p>
$$P=I-2\frac{vv^T}{v^Tv}=\begin{bmatrix}-0.6&-0.8\\-0.8&0.6\end{bmatrix},\qquad Q_{2,3}=\begin{bmatrix}1&0\\0&P\end{bmatrix}$$
<h4>2. Links vermenigvuldigen</h4>
<p>Dat mengt rij 2 en 3, en maakt de nul. Rij 1 blijft dezelfde.</p>
$$Q_{2,3}^TA=\begin{bmatrix}1&2&3\\-5&-2.2&-2\\0&0.4&-1\end{bmatrix}$$
<h4>3. Rechts vermenigvuldigen</h4>
<p>Dat mengt kolom 2 en 3. Kolom 1 blijft dezelfde, dus de nul blijft staan.</p>
$$H=Q_{2,3}^TAQ_{2,3}=\begin{bmatrix}1&-3.6&0.2\\-5&2.92&0.56\\0&0.56&-0.92\end{bmatrix}$$
<p><b>Besluit.</b> \(H\) is een Hessenberg-matrix met dezelfde eigenwaarden als \(A\), namelijk \(6.3275\), \(-2.5084\) en \(-0.8191\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Waarom niet meteen bovendriehoeks?</h2>
<p>Dan moet ook de \(3\) uit het voorbeeld weg, vlak onder de diagonaal. Daarvoor heb je een reflectie \(P\) nodig die ook rij 1 meeneemt. Links lukt dat:</p>
$$P^TA=\begin{bmatrix}-5.10&-2.55&-2.55\\0&-1.24&-0.73\\0&-0.98&-2.64\end{bmatrix}$$
<p>Maar rechts mengt \(P\) dan ook kolom 1, en de nullen zijn weer weg:</p>
$$P^TAP=\begin{bmatrix}4.50&2.17&3.75\\1.30&-0.60&0.12\\2.65&0.32&-0.90\end{bmatrix}$$
<p>Laat je de reflectie pas bij rij en kolom 2 beginnen, dan blijven de nullen wel staan. De prijs is dat het element op de subdiagonaal overblijft. Dat is precies Hessenberg-vorm.</p>
<h2>Grotere matrices</h2>
<p>Na kolom 1 volgt kolom 2, met een reflectie op rijen en kolommen \(3\) tot \(m\), enzovoort. Je hebt \(m-2\) reflecties nodig. Voor \(m=4\) zijn dat er twee.</p>
$$\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\\\times&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{2,4}^*\,\cdot\,Q_{2,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&\times&\times&\times\end{bmatrix}\xrightarrow{Q_{3,4}^*\,\cdot\,Q_{3,4}}\begin{bmatrix}\times&\times&\times&\times\\\times&\times&\times&\times\\0&\times&\times&\times\\0&0&\times&\times\end{bmatrix}$$
<p>Noem \(Q=Q_{2,4}Q_{3,4}\) het product van de reflecties. Samengevat is</p>
$$\begin{aligned}Q_{3,4}^*Q_{2,4}^*AQ_{2,4}Q_{3,4}&=H,\\A=(Q_{2,4}Q_{3,4})H(Q_{2,4}Q_{3,4})^*&=QHQ^* .\end{aligned}$$
<h2>Algoritme 8</h2>
<div class="scroll-x"><table class="overview" aria-label="Wat de regels van Algoritme 8 doen"><thead><tr><th>regels</th><th>wat ze doen</th></tr></thead><tbody>
<tr><td>3 tot 5</td><td>de reflectievector \(v_j\) bepalen</td></tr>
<tr><td>6 tot 9</td><td>links vermenigvuldigen met \(Q_{j+1,m}^*\)</td></tr>
<tr><td>10 tot 12</td><td>rechts vermenigvuldigen met \(Q_{j+1,m}\)</td></tr>
<tr><td>14 tot 20</td><td>\(Q\) expliciet opbouwen, enkel als je die wil</td></tr></tbody></table></div></div>`,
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
      '<div style="padding:14px;overflow-x:auto"></div>',
    );
    const display = add(visual, '<div></div>');
    const mats = add(
      player,
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin-top:14px;padding:12px;align-items:flex-start;overflow-x:auto"></div>',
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
<h2>Algoritme 8 of Arnoldi?</h2>
<p><b>Opmerking 9.3.</b> Ook \(m\) iteraties van Arnoldi geven een Hessenberg-matrix, want voor \(k=m\) wordt (9.8) \(Q_m^*AQ_m=H_m\). Wanneer kies je wat?</p>
<ul>
<li><b>De volledige matrix herleiden:</b> Algoritme 8, want dat is numeriek stabieler.</li>
<li><b>Enkel een klein blok \(H_k\)</b> en de eerste \(k\) kolommen van \(Q\), met \(k\ll m\): Arnoldi.</li>
</ul>
<p>Bij de QR-factorisatie uit §2.3 was de keuze dezelfde: Householder of Givens voor de volledige factorisatie, Gram-Schmidt voor enkele vectoren.</p>
<h2>Voorbeeld 9.6</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een \(4\times4\) matrix, dus twee reflecties.</p>
$$A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209042\\5.141004&1.662580&2.565090&3.838912\\-3.188632&0.355978&1.217444&-2.270835\\3.950505&-0.527946&4.301668&4.765161\end{bmatrix} \tag{9.14}$$
<h4>1. Kolom 1, links met \(Q_{2,4}^*\)</h4>
<p>Hier is \(x=[5.141\ \ {-3.189}\ \ 3.951]^T\), met lengte \(7.225\). Die lengte komt met een minteken op de subdiagonaal. Rij 1 blijft dezelfde.</p>
$$Q_{2,4}^*A=\begin{bmatrix}3.354814&0.197482&-1.720636&1.209043\\-7.225218&-0.737223&-3.639878&-6.339118\\0&0.974767&2.817396&0.353571\\0&-1.294586&2.319433&1.513695\end{bmatrix}$$
<h4>2. Kolom 1, rechts met \(Q_{2,4}\)</h4>
<p>Enkel kolommen 2 tot 4 veranderen.</p>
$$Q_{2,4}^*AQ_{2,4}=\begin{bmatrix}3.354814&-1.560930&-1.267230&0.647301\\-7.225218&2.384225&-4.444744&-5.341942\\0&0.356470&2.976824&0.156050\\0&1.117119&1.697575&2.284137\end{bmatrix}$$
<h4>3. Kolom 2, links met \(Q_{3,4}^*\)</h4>
<p>Nu is \(x=[0.356\ \ 1.117]^T\), met lengte \(1.173\). Rijen 1 en 2 blijven dezelfde.</p>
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
