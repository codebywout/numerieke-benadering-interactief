/* =====================================================================
   Hoofdstuk 8 · stap 1: PageRank (§8.1)
   ===================================================================== */
const PR_GRAPHS = {
  vb81: {
    t: "Voorbeeld 8.1 (6 pagina's)",
    n: 6,
    E: [
      [0, 1],
      [0, 2],
      [2, 0],
      [2, 1],
      [2, 4],
      [3, 4],
      [3, 5],
      [4, 3],
      [4, 5],
      [5, 3],
    ],
    pos: [
      [0.05, 0.25],
      [0.4, 0.02],
      [0.18, 0.95],
      [0.95, 0.55],
      [0.6, 0.98],
      [0.8, 0.05],
    ],
  },
  drie: {
    t: "Drie pagina's",
    n: 3,
    E: [
      [0, 1],
      [1, 0],
      [1, 2],
      [2, 0],
    ],
    pos: [
      [0.1, 0.5],
      [0.9, 0.15],
      [0.9, 0.85],
    ],
  },
  dangl: {
    t: "Drie pagina's, 3 dangling",
    n: 3,
    E: [
      [0, 1],
      [1, 0],
      [1, 2],
    ],
    pos: [
      [0.1, 0.5],
      [0.9, 0.15],
      [0.9, 0.85],
    ],
  },
  ster: {
    t: "Ster (alles wijst naar 1)",
    n: 5,
    E: [
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
      [0, 1],
    ],
    pos: [
      [0.5, 0.5],
      [0.1, 0.1],
      [0.9, 0.1],
      [0.9, 0.9],
      [0.1, 0.9],
    ],
  },
};
/* kleine legende onder een graaf: gekleurd bolletje + betekenis */
const prLeg = (c, t) =>
  `<figcaption class="pr-leg"><span style="background:${c}"></span>${t}</figcaption>`;
const prLegL = (st, t) =>
  `<b class="pr-li"><svg width="22" height="6" aria-hidden="true"><line x1="1" y1="3" x2="21" y2="3" style="${st}"/></svg>${t}</b>`;
const prLegs = (...xs) =>
  `<figcaption class="pr-leg pr-legs">${xs.join("")}</figcaption>`;
const PR_DASH = "stroke:var(--hot);stroke-width:1.4;stroke-dasharray:4 3";
const PR_DOT =
  "stroke:var(--warm);stroke-width:1.1;stroke-dasharray:1.5 3;opacity:.8";
const prFigX = (pos, E, virt, tele, fill, leg = "") => {
  const isT = (i, j) => tele.some(([a, b]) => a === i && b === j),
    isV = (i, j) => virt.some(([a, b]) => a === i && b === j);
  return `<figure class="pr-fig">${drawGraph({
    pos,
    edges: [...tele, ...E, ...virt],
    directed: true,
    w: 200,
    h: 130,
    r: () => 14,
    fill,
    noArrow: isT,
    edgeStyle: (i, j) =>
      isT(i, j)
        ? PR_DOT
        : isV(i, j)
          ? PR_DASH
          : "stroke:var(--muted);stroke-width:1.4",
    aria: "webgraaf",
  })}${leg}</figure>`;
};

lessons.push({
  id: "h8-pagerank",
  title: "PageRank",
  lead: "Hoe bepaalt een zoekmachine welke pagina's belangrijk zijn?",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het web als matrix</h2>
<p>Een zoekmachine vindt al snel duizenden pagina's met de juiste woorden. In welke volgorde toont ze die? PageRank kijkt daarvoor niet naar de inhoud, enkel naar hoe de pagina's naar elkaar verwijzen.</p>
<p>Crawlers brengen het web in kaart als een <b>gerichte graaf</b>. Elke pagina \(P_i\) is een knoop, en er loopt een pijl van \(i\) naar \(j\) als \(P_i\) naar \(P_j\) linkt. Heeft \(P_i\) in totaal \(N_i\) links, dan is de gewogen verbindingsmatrix</p>$$A_{ij}=\begin{cases}1/N_i&\text{als }P_i\text{ naar }P_j\text{ linkt},\\0&\text{anders}.\end{cases}$$
<p>Denk aan een surfer die lukraak op links klikt. Staat hij op \(P_i\), dan kiest hij elk van de \(N_i\) links met dezelfde kans. Rij \(i\) van \(A\) bevat die kansen. Een matrix van zulke overgangskansen heet een <b>Markov</b>-matrix.</p>
<h3>Voorbeeld 8.1</h3></div><div class="voorbeeld vb"><p><b>Gegeven.</b> Een klein web van zes pagina's.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${drawGraph({ pos: PR_GRAPHS.vb81.pos, edges: PR_GRAPHS.vb81.E, directed: true, w: 240, h: 190, r: () => 14, fill: (i) => (i === 1 ? "var(--hot)" : "var(--accent)"), aria: "webgraaf van Voorbeeld 8.1" })}${prLeg("var(--hot)", "geen uitgaande links")}</figure><div class="pr-txt pr-mid">
$$A=\begin{bmatrix}0&\frac12&\frac12&0&0&0\\0&0&0&0&0&0\\\frac13&\frac13&0&0&\frac13&0\\0&0&0&0&\frac12&\frac12\\0&0&0&\frac12&0&\frac12\\0&0&0&1&0&0\end{bmatrix} \tag{8.1}$$</div></div>
<ul><li><b>Rij 1:</b> pagina 1 linkt naar 2 en 3, dus twee keer \(\tfrac12\).</li>
<li><b>Rij 3:</b> pagina 3 heeft drie links, dus drie keer \(\tfrac13\).</li>
<li><b>Rij 2 is nul:</b> pagina 2 heeft geen links, en de surfer loopt er vast. Zo'n pagina heet een <b>dangling node</b>.</li></ul></div>`,
    );
    {
      const mk = (lbl, pos, E, M, fill, leg = "") =>
        `<div class="pr-case pr-plain pr-item"><figure class="pr-fig">${drawGraph({ pos, edges: E, directed: true, w: 200, h: 130, r: () => 14, fill: fill || (() => "var(--accent)"), aria: "webgraaf" })}${leg}</figure><div class="pr-txt pr-mid"><div class="pr-lbl">${lbl}</div>$$A=${M}$$</div></div>`;
      add(
        root,
        '<div class="prose"><p>Hieronder staan nog enkele voorbeelden, telkens met een klein web en zijn Markov-matrix.</p>' +
          [
            mk(
              "a. Drie pagina's",
              [
                [0.1, 0.5],
                [0.9, 0.12],
                [0.9, 0.88],
              ],
              [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 0],
              ],
              tex`\begin{bmatrix}0&1&0\\\frac12&0&\frac12\\1&0&0\end{bmatrix}`,
            ),
            mk(
              "b. Een kring",
              [
                [0.1, 0.12],
                [0.9, 0.12],
                [0.9, 0.88],
                [0.1, 0.88],
              ],
              [
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 0],
              ],
              tex`\begin{bmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\\1&0&0&0\end{bmatrix}`,
            ),
            mk(
              "c. Een ster",
              [
                [0.85, 0.5],
                [0.1, 0.02],
                [0.1, 0.5],
                [0.1, 0.98],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 0],
                [2, 0],
                [3, 0],
              ],
              tex`\begin{bmatrix}0&\frac13&\frac13&\frac13\\1&0&0&0\\1&0&0&0\\1&0&0&0\end{bmatrix}`,
            ),
            mk(
              "d. Met een pagina zonder links",
              [
                [0.1, 0.5],
                [0.9, 0.12],
                [0.9, 0.88],
              ],
              [
                [0, 1],
                [0, 2],
                [1, 2],
              ],
              tex`\begin{bmatrix}0&\frac12&\frac12\\0&0&1\\0&0&0\end{bmatrix}`,
              (i) => (i === 2 ? "var(--hot)" : "var(--accent)"),
              prLeg("var(--hot)", "geen uitgaande links"),
            ),
          ].join("") +
          "</div>",
      );
    }

    add(
      root,
      tex`<div class="prose"><h2>De scores</h2>
<p>Welke score \(r(P_i)\ge0\) krijgt elke pagina? Een link werkt als een stem.</p>
<ul><li>Een pagina is belangrijk als veel andere pagina's naar haar verwijzen.</li>
<li>Een link vanaf een pagina met een hoge score telt meer.</li>
<li>Een pagina verdeelt haar stem over al haar links. Met weinig links is elke link dus meer waard.</li></ul>
<p>Schrijf \(B_i\) voor de pagina's die naar \(P_i\) verwijzen. Dan is</p>$$r(P_i)\approx\sum_{j\in B_i}\frac{r(P_j)}{N_j},\qquad i=1,\dots,N. \tag{8.2}$$
<p>Elke pagina geeft haar score dus in gelijke delen door. Zet de scores in de <b>PageRank-vector</b> \(\Pi=[r(P_1)\ \cdots\ r(P_N)]^T\). Het rechterlid van (8.2) is component \(i\) van \(A^T\Pi\), dus</p>$$A^T\Pi\approx\Pi. \tag{8.3}$$
<p>Lees elke vergelijking van \(A^T\Pi=\Pi\) als een balans: links wat pagina \(i\) ontvangt, rechts haar eigen score. We zoeken een oplossing met \(\Pi_1+\dots+\Pi_N=1\).</p>
<p><b>Waarom \(\approx\) en geen gelijkheid?</b> Met een gelijkheid kan het mislopen: er is geen oplossing, sommige pagina's krijgen onterecht score 0, of er zijn oneindig veel oplossingen. De drie kleine webben tonen elk één probleem.</p></div>`,
    );
    const prFig = (pos, E, fill, leg = "") =>
      `<figure class="pr-fig">${drawGraph({ pos, edges: E, directed: true, w: 200, h: 130, r: () => 14, fill, aria: "webgraaf" })}${leg}</figure>`;
    add(
      root,
      tex`<div class="pr-cases">
<div class="pr-case">${prFig(
        [
          [0.1, 0.5],
          [0.9, 0.5],
        ],
        [[0, 1]],
        (i) => (i === 1 ? "var(--hot)" : "var(--accent)"),
        prLeg("var(--hot)", "geen uitgaande links"),
      )}<div class="pr-txt">
<h3>1. Een pagina zonder links geeft geen oplossing</h3>
$$\begin{aligned}A^T\Pi=\Pi&\iff\begin{bmatrix}0&1\\0&0\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\begin{bmatrix}0&0\\1&0\end{bmatrix}\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\begin{bmatrix}0\\\Pi_1\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\Pi_1=\Pi_2=0.\end{aligned}$$
</div><div class="pr-verdict"><span class="pr-vico" aria-hidden="true">!</span><div><div class="pr-vt">Enkel de nulvector.</div><p>Een oplossing met \(\Pi_1+\Pi_2=1\) bestaat niet, want pagina 2 geeft de score die ze ontvangt aan niemand door.</p></div></div></div>
<div class="pr-case">${prFig(
        [
          [0.08, 0.5],
          [0.55, 0.12],
          [0.92, 0.88],
        ],
        [
          [0, 1],
          [1, 2],
          [2, 1],
        ],
        (i) => (i === 0 ? "var(--muted)" : "var(--accent)"),
        prLeg("var(--muted)", "score 0"),
      )}<div class="pr-txt">
<h3>2. Een gesloten groep geeft pagina 1 score 0</h3>
$$\begin{aligned}A^T\Pi=\Pi&\iff\begin{bmatrix}0&1&0\\0&0&1\\0&1&0\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\iff\begin{bmatrix}0&0&0\\1&0&1\\0&1&0\end{bmatrix}\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\iff\begin{bmatrix}0\\\Pi_1+\Pi_3\\\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\iff\Pi=(0,c,c).\end{aligned}$$
</div><div class="pr-verdict"><span class="pr-vico" aria-hidden="true">!</span><div><div class="pr-vt">Uniek, maar onbruikbaar.</div><p>Met som 1 is \(\Pi=(0,\tfrac12,\tfrac12)\), dus pagina 1 krijgt score 0. De pagina's 2 en 3 vormen een <b>gesloten groep</b>. Wie erin zit, raakt er niet meer uit.</p></div></div></div>
<div class="pr-case">${prFig(
        [
          [0.1, 0.12],
          [0.1, 0.88],
          [0.9, 0.12],
          [0.9, 0.88],
        ],
        [
          [0, 1],
          [1, 0],
          [2, 3],
          [3, 2],
        ],
        (i) => (i < 2 ? "var(--accent)" : "var(--warm)"),
        prLeg("var(--warm)", "tweede groep"),
      )}<div class="pr-txt">
<h3>3. Twee losse groepen geven oneindig veel oplossingen</h3>
$$\begin{aligned}A^T\Pi=\Pi&\iff\begin{bmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}\\&\iff\begin{bmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{bmatrix}\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}\\&\iff\begin{bmatrix}\Pi_2\\\Pi_1\\\Pi_4\\\Pi_3\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}\\&\iff\Pi=(a,a,b,b).\end{aligned}$$
</div><div class="pr-verdict"><span class="pr-vico" aria-hidden="true">!</span><div><div class="pr-vt">Oneindig veel oplossingen.</div><p>Ook met som 1 voldoen zowel \((\tfrac14,\tfrac14,\tfrac14,\tfrac14)\) als \((\tfrac12,\tfrac12,0,0)\) en \((0,0,\tfrac12,\tfrac12)\). Niets legt vast welk paar belangrijker is, want de eigenwaarde 1 is dubbel.</p></div></div></div>
</div>`,
    );
    add(
      root,
      tex`<div class="prose">
<h2>Twee aanpassingen</h2>
<p>Voorbeeld 8.1 heeft de eerste twee problemen tegelijk: rij 2 is nul, en de pagina's 4, 5 en 6 vormen een gesloten groep. PageRank lost alle drie de problemen op met twee kleine aanpassingen van \(A\). Dat maakt ook een snel algoritme mogelijk.</p><p><b>1. Virtuele links voor dangling nodes.</b> Vervang elke nulrij door \(\tfrac1N\mathbf 1^T\). De surfer die vastzit, springt dan naar een willekeurige pagina. De nieuwe matrix \(\tilde A\) is <b>rij-stochastisch</b>: alle elementen zijn \(\ge0\) en elke rijsom is 1. Voor grote \(N\) verandert (8.2) nauwelijks, door het gewicht \(1/N\).</p><p><b>2. Teleportatie.</b> Kies een kleine \(\alpha\in(0,1)\) en vorm</p>$$\hat A=(1-\alpha)\tilde A+\alpha\,\frac1N\mathbf 1\mathbf 1^T.$$
<p>Bij elke klik volgt de surfer met kans \(1-\alpha\) een link, en springt hij met kans \(\alpha\) naar een willekeurige pagina. \(\hat A\) blijft rij-stochastisch, en is nu ook <b>irreduceerbaar</b>: de graaf is <b>sterk geconnecteerd</b>, dus elke knoop bereikt elke andere langs de pijlen. Equivalent is er geen permutatie die van \(\hat A\) een blok-driehoeksmatrix maakt met meer dan één diagonaalblok.</p>
</div>`,
    );
    {
      const G = PR_GRAPHS.vb81,
        P = G.pos;
      const virt = [0, 2, 3, 4, 5].map((j) => [1, j]);
      const tele = [];
      for (let i = 0; i < 6; i++)
        for (let j = i + 1; j < 6; j++)
          if (
            ![...G.E, ...virt].some(
              ([a, b]) => (a === i && b === j) || (a === j && b === i),
            )
          )
            tele.push([i, j]);
      const DASH = "stroke:var(--hot);stroke-width:1.4;stroke-dasharray:4 3";
      const DOT =
        "stroke:var(--warm);stroke-width:1.1;stroke-dasharray:1.5 3;opacity:.8";
      const fig1 = drawGraph({
        pos: P,
        edges: [...G.E, ...virt],
        directed: true,
        w: 240,
        h: 190,
        r: () => 14,
        edgeStyle: (i, j) =>
          i === 1 ? DASH : "stroke:var(--muted);stroke-width:1.4",
        fill: (i) => (i === 1 ? "var(--hot)" : "var(--accent)"),
        aria: "webgraaf met virtuele links vanuit pagina 2",
      });
      const fig2 = drawGraph({
        pos: P,
        edges: [...tele, ...G.E, ...virt],
        directed: true,
        w: 240,
        h: 190,
        r: () => 14,
        noArrow: (i, j) => tele.some(([a, b]) => a === i && b === j),
        edgeStyle: (i, j) =>
          tele.some(([a, b]) => a === i && b === j)
            ? DOT
            : "stroke:var(--muted);stroke-width:1.4",
        aria: "webgraaf met teleportatie",
      });
      add(
        root,
        tex`<div class="voorbeeld vb"><p><b>Gegeven.</b> Het web van Voorbeeld 8.1, met \(\alpha=0.1\). Bereken \(\tilde A\) en \(\hat A\).</p>
<h4>1. Virtuele links voor pagina 2</h4>
<p>De eerste aanpassing geeft pagina 2 virtuele links naar alle zes pagina's, zodat rij 2 van \(\tilde A\) overal \(\tfrac16\) bevat.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${fig1}${prLegs(prLegL(DASH, "virtuele link"))}</figure><div class="pr-txt pr-mid">
$$\tilde A=\begin{bmatrix}0&\frac12&\frac12&0&0&0\\\frac16&\frac16&\frac16&\frac16&\frac16&\frac16\\\frac13&\frac13&0&0&\frac13&0\\0&0&0&0&\frac12&\frac12\\0&0&0&\frac12&0&\frac12\\0&0&0&1&0&0\end{bmatrix}$$</div></div>
<h4>2. Teleportatie</h4>
<p>Elk element van \(\tilde A\) wordt \(0.9\) keer zichzelf plus \(\tfrac{0.1}6=\tfrac1{60}\). Een \(\tfrac12\) wordt \(\tfrac{28}{60}\), een nul wordt \(\tfrac1{60}\). De oranje paren zijn enkel via teleportatie verbonden.</p><div class="pr-case pr-plain pr-big"><figure class="pr-fig">${fig2}${prLegs(prLegL(DOT, "enkel via teleportatie"))}</figure><div class="pr-txt pr-mid">
$$\begin{aligned}\hat A&=0.9\,\tilde A+\frac{0.1}{6}\mathbf 1\mathbf 1^T\\&=\frac1{60}\begin{bmatrix}1&28&28&1&1&1\\10&10&10&10&10&10\\19&19&1&1&19&1\\1&1&1&1&28&28\\1&1&1&28&1&28\\1&1&1&55&1&1\end{bmatrix}\end{aligned}$$</div></div>
<p><b>Besluit.</b> Alle elementen van \(\hat A\) zijn positief, dus elke pagina bereikt elke andere in één klik. Daarom is \(\hat A\) irreduceerbaar.</p></div>`,
      );
    }
    add(
      root,
      tex`<div class="prose">
<h3>De drie webben opnieuw</h3>
<p>Neem nu de drie webben van hierboven, met de aanpassingen. Met \(\Pi_1+\dots+\Pi_N=1\) is \(\hat A^T\Pi=(1-\alpha)\tilde A^T\Pi+\frac\alpha N\mathbf 1\).</p></div>`,
    );
    add(
      root,
      tex`<div class="pr-cases">
<div class="pr-case">${prFigX(
        [
          [0.1, 0.5],
          [0.9, 0.5],
        ],
        [[0, 1]],
        [[1, 0]],
        [],
        (i) => "var(--accent)",
        prLegs(prLegL(PR_DASH, "virtuele link")),
      )}<div class="pr-txt">
<h3>1. Een pagina zonder links</h3>
$$\begin{aligned}\tilde A^T\Pi=\Pi&\iff\begin{bmatrix}0&1\\\frac12&\frac12\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\begin{bmatrix}0&\frac12\\1&\frac12\end{bmatrix}\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\begin{bmatrix}\frac12\Pi_2\\\Pi_1+\frac12\Pi_2\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\end{bmatrix}\\&\iff\Pi_2=2\Pi_1.\end{aligned}$$
</div><div class="pr-verdict pr-ok"><span class="pr-vico" aria-hidden="true">&#10003;</span><div><div class="pr-vt">Uniek.</div><p>Met som 1 is \(\Pi=(\tfrac13,\tfrac23)\). De eerste aanpassing volstaat hier al, want pagina 2 geeft haar score nu door.</p></div></div></div>
<div class="pr-case">${prFigX(
        [
          [0.08, 0.5],
          [0.55, 0.12],
          [0.92, 0.88],
        ],
        [
          [0, 1],
          [1, 2],
          [2, 1],
        ],
        [],
        [[0, 2]],
        (i) => "var(--accent)",
        prLegs(prLegL(PR_DOT, "enkel via teleportatie")),
      )}<div class="pr-txt">
<h3>2. Een gesloten groep</h3>
$$\begin{aligned}\hat A^T\Pi=\Pi&\iff(1-\alpha)\begin{bmatrix}0&1&0\\0&0&1\\0&1&0\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}+\frac\alpha3\mathbf 1=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\iff(1-\alpha)\begin{bmatrix}0\\\Pi_1+\Pi_3\\\Pi_2\end{bmatrix}+\frac\alpha3\mathbf 1=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\implies\Pi_1=\frac\alpha3.\end{aligned}$$
</div><div class="pr-verdict pr-ok"><span class="pr-vico" aria-hidden="true">&#10003;</span><div><div class="pr-vt">Pagina 1 krijgt een positieve score.</div><p>Enkel teleportatie brengt de surfer naar pagina 1, dus \(\Pi_1=\alpha/3\). Met \(\alpha=0.1\) is \(\Pi\approx(0.033,\ 0.491,\ 0.475)\).</p></div></div></div>
<div class="pr-case">${prFigX(
        [
          [0.1, 0.12],
          [0.1, 0.88],
          [0.9, 0.12],
          [0.9, 0.88],
        ],
        [
          [0, 1],
          [1, 0],
          [2, 3],
          [3, 2],
        ],
        [],
        [
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
        ],
        (i) => "var(--accent)",
        prLegs(prLegL(PR_DOT, "enkel via teleportatie")),
      )}<div class="pr-txt">
<h3>3. Twee losse groepen</h3>
$$\begin{aligned}\hat A^T\Pi=\Pi&\iff(1-\alpha)\begin{bmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{bmatrix}^T\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}+\frac\alpha4\mathbf 1=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}\\&\iff(1-\alpha)\begin{bmatrix}\Pi_2\\\Pi_1\\\Pi_4\\\Pi_3\end{bmatrix}+\frac\alpha4\mathbf 1=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\\\Pi_4\end{bmatrix}\\&\iff\Pi=(\tfrac14,\tfrac14,\tfrac14,\tfrac14).\end{aligned}$$
</div><div class="pr-verdict pr-ok"><span class="pr-vico" aria-hidden="true">&#10003;</span><div><div class="pr-vt">Uniek.</div><p>Uit de eerste twee rijen volgt \(\Pi_1-\Pi_2=-(1-\alpha)(\Pi_1-\Pi_2)\), dus \(\Pi_1=\Pi_2\), en dan \(\alpha\Pi_1=\tfrac\alpha4\). Zo ook voor \(\Pi_3\) en \(\Pi_4\), zodat elke groep de helft krijgt.</p></div></div></div>
</div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>Dat dit altijd lukt, zegt de volgende stelling.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        " 8.1.1",
        tex`<p>Als \(\hat A\) een irreduceerbare rij-stochastische matrix is, dan is de dominante eigenwaarde enkelvoudig en gelijk aan 1. De bijhorende eigenvector van \(\hat A^T\) kan zo gekozen worden dat alle elementen \(\ge0\) zijn.</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>De scores berekenen</h2>
<p>Daarom vervangt PageRank (8.3) door het eigenwaardeprobleem</p>
$$\hat A^T\Pi=1\cdot\Pi. \tag{8.4}$$
<p><b>Er is precies één oplossing.</b> Elke rij van \(\hat A\) sommeert tot 1, dus \(\hat A\mathbf 1=\mathbf 1\) en 1 is een eigenwaarde van \(\hat A\). Een matrix en haar getransponeerde hebben dezelfde eigenwaarden, dus ook van \(\hat A^T\). Volgens de stelling is ze enkelvoudig, met één oplossing \(\Pi\ge0\) met som 1. Alle elementen hebben hetzelfde teken, dus je kan de pagina's ordenen.</p><p><b>1 is ook de dominante eigenwaarde</b>, de grootste in absolute waarde.</p><div class="pr-case pr-plain pr-big"><figure class="pr-fig"><svg viewBox="0 0 250 176" style="width:100%;display:block" role="img" aria-label="eigenwaarden in de eenheidscirkel, enkel 1 ligt op de rand"><line x1="20" y1="90" x2="230" y2="90" style="stroke:var(--line);stroke-width:1.2"/><line x1="115" y1="6" x2="115" y2="174" style="stroke:var(--line);stroke-width:1.2"/><circle cx="115" cy="90" r="75" style="fill:none;stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3"/><circle cx="160.8" cy="90" r="3" style="fill:var(--accent)"/><circle cx="108.3" cy="90" r="3" style="fill:var(--accent)"/><circle cx="87.3" cy="90" r="3" style="fill:var(--accent)"/><circle cx="81.3" cy="90" r="3" style="fill:var(--accent)"/><circle cx="190" cy="90" r="5" style="fill:var(--hot)"/><text x="160.8" y="80" text-anchor="middle" style="font-size:12px;fill:var(--accent)">0.61</text><text x="81.3" y="80" text-anchor="middle" style="font-size:12px;fill:var(--accent)">−0.45</text><text x="199" y="82" text-anchor="start" style="font-size:12px;fill:var(--hot)">λ = 1</text><text x="172" y="28" text-anchor="start" style="font-size:12px;fill:var(--muted)">|λ| = 1</text></svg></figure><div class="pr-txt pr-mid">
<p>Elk element van \(\hat Ax\) is een gewogen gemiddelde van de elementen van \(x\), want elke rij bevat getallen \(\ge0\) met som 1. Een gemiddelde is nooit groter dan het grootste element, dus \(\|\hat Ax\|_\infty\le\|x\|_\infty\).</p><p>Is \(\hat Ax=\lambda x\) met \(x\ne0\), dan volgt \(|\lambda|\,\|x\|_\infty\le\|x\|_\infty\), en dus \(|\lambda|\le1\). Omdat \(\hat A^T\) dezelfde eigenwaarden heeft, is 1 ook daar de dominante eigenwaarde.</p></div></div>
<p>Dat komt goed uit, want de <b>methode van de machten</b> vindt net die eigenvector. Ze vermenigvuldigt een startvector telkens opnieuw met \(\hat A^T\). De bijdrage van een eigenwaarde met \(|\lambda|<1\) krimpt per stap met een factor \(|\lambda|\), en enkel het deel langs \(\Pi\) blijft over. In de praktijk gebruikt men varianten van die methode. (8.4) heet soms "het grootste eigenwaardeprobleem ter wereld", met één onbekende per webpagina.</p><p><b>Opmerking 8.1.</b> Zie \(\hat A\) als de overgangsmatrix van een Markov-keten. Dan is \(\Pi\), genormaliseerd in de 1-norm, een <b>stationaire verdeling</b>: een kansverdeling over de knopen die niet verandert in de (discrete) tijd. Zet de surfer volgens \(\Pi\) op een pagina en laat hem één keer klikken. Hij is daarna nog altijd volgens \(\Pi\) verdeeld, want \(\Pi^T\hat A=\Pi^T\).</p><h3>Voorbeeld 8.2</h3>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(\hat A\) van Voorbeeld 8.1 met \(\alpha=0.1\). Een gebruiker zoekt op twee termen. Term 1 staat op de pagina's 1, 4 en 6, term 2 op de pagina's 1 en 3.</p>
<h4>1. De PageRank-vector</h4>
<p>De genormaliseerde dominante eigenvector van \(\hat A^T\) is</p>$$\Pi=(0.037,\ 0.054,\ 0.042,\ 0.375,\ 0.206,\ 0.286)^T.$$
<p>(De cursus schrijft hier \(\hat A\), maar bedoelt \(\hat A^T\) zoals in (8.4). De dominante eigenvector van \(\hat A\) zelf is \(\mathbf 1\).)</p>
<h4>2. Het zoekresultaat</h4>
<p>Relevant zijn de pagina's 1, 3, 4 en 6. Sorteer ze volgens \(\Pi\).</p>
<p><b>Besluit.</b> De zoekmachine toont eerst pagina 4, dan 6, 3 en 1. De scores hangen niet af van de zoekopdracht, dus berekent men ze één keer vooraf.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom bestaat er na de twee aanpassingen altijd precies één PageRank-vector met som 1?",
      opts: ["Omdat Â symmetrisch is", "Omdat Â irreduceerbaar en rij-stochastisch is", "Omdat elke pagina minstens één link heeft"],
      correct: 1,
      why: "Volgens Stelling 8.1.1 is de dominante eigenwaarde van een irreduceerbare rij-stochastische matrix enkelvoudig en gelijk aan 1. De eigenvector van Âᵀ is dan op een factor na uniek, en kan met elementen ≥ 0 gekozen worden.",
    });
  },
});
