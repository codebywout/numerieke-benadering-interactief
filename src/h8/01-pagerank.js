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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Dit hoofdstuk toont drie toepassingen van eigenwaarden op netwerken en grafen. De eerste is PageRank, het algoritme achter de eerste versie van de zoekmachine van Google. De kern ervan is de eigenvector bij de dominante eigenwaarde van een matrix. De tweede toepassing zoekt de meest centrale knoop van een netwerk. Dat lukt met een eigenwaardenontbinding. De derde verdeelt een graaf in twee delen. Daar speelt de eigenvector bij de tweede kleinste eigenwaarde de hoofdrol.</p>
<p>PageRank geeft elke webpagina een score. Een pagina krijgt een hoge score als belangrijke pagina's naar haar verwijzen. Elke score hangt zo af van andere scores. Alle scores samen vormen daardoor een eigenvector van een matrix die de links beschrijft. Na twee kleine aanpassingen aan die matrix bestaat die eigenvector altijd, en is hij uniek. Je vindt hem met de methode van de machten.</p>
<h2>Het web als matrix</h2>
<p>Typ je een zoekopdracht in, dan vindt een zoekmachine al snel duizenden pagina's die de juiste woorden bevatten. De echte vraag is in welke volgorde ze die toont. PageRank beantwoordt die vraag zonder naar de inhoud van de pagina's te kijken. Het gebruikt enkel de manier waarop ze naar elkaar verwijzen.</p>
<p>Crawlers brengen dat netwerk van links in kaart, en we schrijven het als een gerichte graaf. Elke pagina \(P_i\) is een knoop, en er loopt een pijl van \(i\) naar \(j\) als \(P_i\) een link naar \(P_j\) bevat. Bevat \(P_i\) in totaal \(N_i\) links, dan is de gewogen verbindingsmatrix</p>
$$A_{ij}=\begin{cases}1/N_i&\text{als }P_i\text{ naar }P_j\text{ linkt},\\0&\text{anders}.\end{cases}$$
<p>Je kan die matrix lezen als het gedrag van een surfer die lukraak op links klikt. Staat hij op \(P_i\), dan kiest hij elk van de \(N_i\) links met dezelfde kans, en rij \(i\) van \(A\) bevat dus precies de kansen om met één klik op elke andere pagina te belanden. Een matrix van zulke overgangskansen heet een <b>Markov</b>-matrix.</p>
<p>In Voorbeeld 8.1 bekijken we een klein web van zes pagina's.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${drawGraph({ pos: PR_GRAPHS.vb81.pos, edges: PR_GRAPHS.vb81.E, directed: true, w: 240, h: 190, r: () => 14, fill: (i) => (i === 1 ? "var(--hot)" : "var(--accent)"), aria: "webgraaf van Voorbeeld 8.1" })}${prLeg("var(--hot)", "geen uitgaande links")}</figure><div class="pr-txt pr-mid">
$$A=\begin{bmatrix}0&\frac12&\frac12&0&0&0\\0&0&0&0&0&0\\\frac13&\frac13&0&0&\frac13&0\\0&0&0&0&\frac12&\frac12\\0&0&0&\frac12&0&\frac12\\0&0&0&1&0&0\end{bmatrix} \tag{8.1}$$</div></div>
<p>Pagina 1 linkt naar de pagina's 2 en 3, dus rij 1 bevat twee keer \(\tfrac12\). Pagina 3 heeft drie links en verdeelt haar kans in drie gelijke delen. Rij 2 is helemaal nul, want pagina 2 bevat geen enkele link, zodat de surfer daar vastloopt. Zo'n pagina heet een <b>dangling node</b>, en we zullen er straks iets mee moeten doen.</p></div>`,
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
<p>Welke score \(r(P_i)\ge0\) moet elke pagina nu krijgen? Het idee is dat een link werkt als een stem. Een pagina is belangrijk als veel andere pagina's naar haar verwijzen, maar niet elke stem weegt even zwaar. Een link vanaf een pagina die zelf een hoge score heeft, telt meer. En omdat een pagina haar stem verdeelt over al haar links, is een link vanaf een pagina met weinig uitgaande links meer waard dan een link vanaf een pagina die naar honderd andere verwijst.</p>
<p>Schrijf \(B_i\) voor de verzameling pagina's die naar \(P_i\) verwijzen. Die drie principes samen geven</p>
$$r(P_i)\approx\sum_{j\in B_i}\frac{r(P_j)}{N_j},\qquad i=1,\dots,N. \tag{8.2}$$
<p>Elke pagina geeft haar score dus in gelijke delen door aan de pagina's waarnaar ze verwijst. Verzamel je de scores in de <b>PageRank-vector</b> \(\Pi=[r(P_1)\ \cdots\ r(P_N)]^T\), dan is het rechterlid van (8.2) precies component \(i\) van \(A^T\Pi\). Zo wordt (8.2)</p>
$$A^T\Pi\approx\Pi. \tag{8.3}$$
<p>Waarom staat hier \(\approx\) en geen gelijkheid? Elke score hangt af van de andere scores, dus (8.3) is een stelsel van \(N\) vergelijkingen waarin alle onbekenden met elkaar verweven zijn. Lees elke vergelijking van \(A^T\Pi=\Pi\) als een balans. Links staat wat pagina \(i\) via haar inkomende links ontvangt, rechts haar eigen score. Omdat we de scores ook willen normaliseren, zoeken we een oplossing van die balans met \(\Pi_1+\dots+\Pi_N=1\).</p>
<p>Voor een willekeurig web kan dat op drie manieren mislopen. Zo'n oplossing bestaat niet, ze bestaat maar geeft sommige pagina's onterecht score 0, of er zijn er oneindig veel. De drie kleine webben hieronder tonen elk één van die problemen.</p></div>`,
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
<p>Voorbeeld 8.1 heeft de eerste twee problemen tegelijk. Rij 2 is nul, en de pagina's 4, 5 en 6 vormen een gesloten groep, zodat de pagina's 1, 2 en 3 uiteindelijk score nul zouden krijgen. PageRank lost alle drie de problemen op met twee kleine aanpassingen van \(A\).</p>
<p>Concreet gebeurt alles in stappen. Robot crawlers brengen het netwerk in kaart en indexeren de gevonden pagina's. Op basis van de structuur van het netwerk berekent men regelmatig een score voor elke pagina. Typt een gebruiker zoektermen in, dan stelt de zoekmachine de pagina's voor waarin die termen staan, gesorteerd volgens hun score. De vergelijkingen (8.2) en (8.3) gebruiken \(\approx\) en geen \(=\), omdat de vergelijkingen met een gelijkheid mogelijk inconsistent zijn. Om dat te vermijden, en tegelijk een snel algoritme mogelijk te maken, past men \(A\) een klein beetje aan.</p>
<p>De eerste aanpassing gaat over de dangling nodes. Vervang elke nulrij door \(\tfrac1N\mathbf 1^T\), alsof een pagina zonder links virtuele links naar alle \(N\) pagina's bevat. De surfer die vastzit, springt naar een willekeurige pagina. De nieuwe matrix heet \(\tilde A\). Al haar elementen zijn \(\ge0\) en elke rijsom is 1, dus \(\tilde A\) is <b>rij-stochastisch</b>. Voor grote \(N\) verandert dat het rechterlid van (8.2) nauwelijks, door het gewicht \(1/N\).</p>
<p>De tweede aanpassing heet <b>teleportatie</b>. Kies een kleine \(\alpha\in(0,1)\) en vorm</p>
$$\hat A=(1-\alpha)\tilde A+\alpha\,\frac1N\mathbf 1\mathbf 1^T.$$
<p>Dat komt neer op virtuele links met een klein gewicht tussen elk paar pagina's. Bij elke klik volgt de surfer met kans \(1-\alpha\) een link, en springt hij met kans \(\alpha\) naar een willekeurige pagina. \(\hat A\) blijft rij-stochastisch, maar is nu ook <b>irreduceerbaar</b>. Dat betekent dat de bijhorende graaf <b>sterk geconnecteerd</b> is. Elke knoop kan elke andere bereiken als je de richting van de pijlen volgt. Equivalent is er geen permutatie die van \(\hat A\) een blok-driehoeksmatrix maakt met meer dan één diagonaalblok.</p>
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
        tex`<div class="prose"><p>Zo ziet dat eruit voor Voorbeeld 8.1. De eerste aanpassing geeft pagina 2 virtuele links naar alle zes pagina's, zodat rij 2 van \(\tilde A\) overal \(\tfrac16\) bevat.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${fig1}${prLegs(prLegL(DASH, "virtuele link"))}</figure><div class="pr-txt pr-mid">
$$\tilde A=\begin{bmatrix}0&\frac12&\frac12&0&0&0\\\frac16&\frac16&\frac16&\frac16&\frac16&\frac16\\\frac13&\frac13&0&0&\frac13&0\\0&0&0&0&\frac12&\frac12\\0&0&0&\frac12&0&\frac12\\0&0&0&1&0&0\end{bmatrix}$$</div></div>
<p>Neem nu \(\alpha=0.1\). Elk element van \(\tilde A\) wordt dan \(0.9\) keer zichzelf plus \(\tfrac{0.1}6=\tfrac1{60}\). Een \(\tfrac12\) wordt \(\tfrac{28}{60}\) en een nul wordt \(\tfrac1{60}\). In de graaf is nu elk paar pagina's verbonden, de oranje paren enkel via teleportatie.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${fig2}${prLegs(prLegL(DOT, "enkel via teleportatie"))}</figure><div class="pr-txt pr-mid">
$$\hat A=0.9\,\tilde A+\frac{0.1}{6}\mathbf 1\mathbf 1^T=\frac1{60}\begin{bmatrix}1&28&28&1&1&1\\10&10&10&10&10&10\\19&19&1&1&19&1\\1&1&1&1&28&28\\1&1&1&28&1&28\\1&1&1&55&1&1\end{bmatrix}$$</div></div>
<p>Alle elementen van \(\hat A\) zijn positief, dus elke pagina bereikt elke andere in één klik. Daarom is \(\hat A\) irreduceerbaar.</p></div>`,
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
<p>Op basis van die stelling vervangt PageRank (8.3) door het eigenwaardeprobleem</p>
$$\hat A^T\Pi=1\cdot\Pi. \tag{8.4}$$
<p>Waarom heeft (8.4) een oplossing? Elke rij van \(\hat A\) sommeert tot 1, dus \(\hat A\mathbf 1=\mathbf 1\) en is 1 een eigenwaarde van \(\hat A\). Een matrix en haar getransponeerde hebben altijd dezelfde eigenwaarden, dus is 1 ook een eigenwaarde van \(\hat A^T\). Volgens de stelling is ze enkelvoudig, zodat er precies één oplossing \(\Pi\ge0\) met som 1 is. Die bereken je met de methode van de machten.</p>
<p>De elementen van \(\Pi\) hebben allemaal hetzelfde teken. Daardoor kan je de pagina's ordenen. Het oplossen van (8.4) komt neer op het bepalen van de eigenvector bij de dominante eigenwaarde, en daarvoor gebruikt men varianten van de methode van de machten. In sommige teksten heet (8.4) "het grootste eigenwaardeprobleem ter wereld".</p>
<p><b>Opmerking 8.1.</b> Lees \(\hat A\) als de overgangsmatrix van een Markov-keten. Dan is \(\Pi\), genormaliseerd in de 1-norm, een stationaire verdeling. Dat is een kansverdeling over de knopen die niet verandert in de (discrete) tijd. Zet de surfer volgens \(\Pi\) op een pagina en laat hem één keer klikken. Dan is hij daarna nog altijd volgens \(\Pi\) verdeeld, want \(\Pi^T\hat A=\Pi^T\).</p>
<h3>Voorbeeld 8.2</h3>
<p>Voor Voorbeeld 8.1 met \(\alpha=0.1\) vind je de matrices \(\tilde A\) en \(\hat A\) van hierboven. De genormaliseerde dominante eigenvector, de PageRank-vector, is</p>
$$\Pi=(0.037,\ 0.054,\ 0.042,\ 0.375,\ 0.206,\ 0.286)^T.$$
<p>De cursus spreekt hier over de dominante eigenvector van \(\hat A\). Bedoeld is die van \(\hat A^T\), zoals in (8.4). De dominante eigenvector van \(\hat A\) zelf is immers \(\mathbf 1\).</p>
<h3>Van scores naar zoekresultaat</h3>
<p>De scores hangen niet af van de zoekopdracht, dus berekent men ze één keer vooraf. Zoek je in Voorbeeld 8.1 op twee termen, met term 1 op de pagina's 1, 4 en 6 en term 2 op de pagina's 1 en 3, dan zijn de pagina's 1, 3, 4 en 6 relevant. De zoekmachine toont ze volgens \(\Pi\), dus eerst pagina 4, dan 6, 3 en 1.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, hoeveel teleportatie?</h2>
<p><b>De vraag.</b> In Voorbeeld 8.1 vormen de pagina's 4, 5 en 6 bijna een gesloten groep. Er gaat maar één link naar binnen, en er komt geen enkele uit. Zonder teleportatie krijgt die groep dus alle score. Zoek de kleinste \(\alpha\) waarbij de groep samen hoogstens \(\tfrac23\) van de score krijgt.</p>
<p><b>Wat je ziet.</b> Links de graaf van Voorbeeld 8.1. De grootte van elke knoop volgt zijn score. Rechts de PageRank-vector \(\Pi\), berekend met de methode van de machten op \(\hat A^T\). De zin eronder geeft ook hoeveel stappen die methode nodig had voor 8 juiste cijfers.</p>
<p><b>Probeer dit.</b> Verhoog \(\alpha\) en kijk hoe de scores gelijker worden, en hoe het aantal stappen daalt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const G = PR_GRAPHS.vb81, N = G.n, nout = new Array(N).fill(0);
      G.E.forEach(([i]) => nout[i]++);
      const At = Array.from({ length: N }, () => new Array(N).fill(0));
      G.E.forEach(([i, j]) => (At[i][j] = 1 / nout[i]));
      for (let i = 0; i < N; i++) if (!nout[i]) At[i].fill(1 / N);
      const pagerank = (al) => {
        let p = new Array(N).fill(1 / N), it = 0;
        for (; it < 3000; it++) {
          const q = new Array(N).fill(al / N);
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) q[j] += (1 - al) * At[i][j] * p[i];
          const d = Math.max(...q.map((v, k) => Math.abs(v - p[k])));
          p = q;
          if (d < 1e-9) break;
        }
        return { p, it: it + 1 };
      };
      const groep = (al) => { const { p } = pagerank(al); return p[3] + p[4] + p[5]; };
      const draw = (al) => {
        const { p, it } = pagerank(al), g = p[3] + p[4] + p[5];
        const ok = g <= 2 / 3 && (al < 0.05 || groep(Math.round((al - 0.05) * 100) / 100) > 2 / 3);
        out.innerHTML =
          `<div class="split"><div>${drawGraph({ pos: G.pos, edges: G.E, directed: true, w: 240, h: 170, r: (i) => 9 + 30 * Math.sqrt(p[i]), fill: (i) => (i >= 3 ? "var(--warm)" : "var(--accent)"), aria: "webgraaf van Voorbeeld 8.1" })}</div>` +
          `<div>${bars(p, { max: 0.5, color: (i) => (i >= 3 ? "var(--warm)" : "var(--accent)"), aria: "PageRank-scores" })}</div></div>` +
          DEMO.note(
            ok
              ? `Gevonden. Met α = ${al.toFixed(2)} krijgt de groep 4, 5, 6 samen ${g.toFixed(3)}, net onder ⅔. De methode van de machten had ${it} stappen nodig.`
              : `Met α = ${al.toFixed(2)} krijgt de groep 4, 5, 6 samen ${g.toFixed(3)} van de score. De methode van de machten had ${it} stappen nodig.${g <= 2 / 3 ? " Dat is onder ⅔, maar het kan met minder teleportatie." : ""}`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "α", min: 0, max: 0.9, step: 0.05, value: 0.1, fmt: (v) => v.toFixed(2) }, draw);
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, 0.4));
      draw(0.1);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(\alpha=0.4\) krijgt de groep hoogstens \(\tfrac23\). Bij \(\alpha=0\) zit alle score in de gesloten groep, en krijgen de pagina's 1, 2 en 3 score 0. Teleportatie maakt \(\hat A\) irreduceerbaar en geeft elke pagina minstens \(\alpha/N\). Hoe groter \(\alpha\), hoe gelijker de scores, en hoe minder ze nog van de links afhangen. Bij \(\alpha=0.9\) zijn ze bijna allemaal \(\tfrac16\). Een grotere \(\alpha\) maakt de methode van de machten wel sneller. Bij \(\alpha=0.1\) zijn er ongeveer 40 stappen nodig, bij \(\alpha=0.9\) maar een handvol. Je kiest \(\alpha\) dus klein, maar niet nul.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom bestaat er na de twee aanpassingen altijd precies één PageRank-vector met som 1?",
      opts: ["Omdat Â symmetrisch is", "Omdat Â irreduceerbaar en rij-stochastisch is", "Omdat elke pagina minstens één link heeft"],
      correct: 1,
      why: "Volgens Stelling 8.1.1 is de dominante eigenwaarde van een irreduceerbare rij-stochastische matrix enkelvoudig en gelijk aan 1. De eigenvector van Âᵀ is dan op een factor na uniek, en kan met elementen ≥ 0 gekozen worden.",
    });
  },
});
