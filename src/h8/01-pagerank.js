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
/* Â uit de lijst van links (rij i = uitgaande links van pagina i) */
function googleMatrix(n, E, alpha) {
  const A = Array.from({ length: n }, () => new Array(n).fill(0));
  E.forEach(([i, j]) => {
    A[i][j] = 1;
  });
  return A.map((r) => {
    const s = r.reduce((a, b) => a + b, 0);
    return r.map((v) => (1 - alpha) * (s ? v / s : 1 / n) + alpha / n);
  });
}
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
const prStep = (Ah, p) =>
  p.map((_, j) => Ah.reduce((s, r, i) => s + r[j] * p[i], 0)); // Âᵀp

/* staven per pagina voor enkele iteraties Π_k (lichter = vroeger) */
function prConv(G, alpha, ks) {
  const Ah = googleMatrix(G.n, G.E, alpha);
  let p = new Array(G.n).fill(1 / G.n);
  const hist = [p];
  for (let i = 0; i < Math.max(...ks); i++) {
    p = prStep(Ah, p);
    hist.push(p);
  }
  const W = 640,
    H = 220,
    mb = 22,
    mt = 22,
    gw = (W - 20) / G.n,
    bw = Math.min(22, (gw - 14) / ks.length),
    mx = Math.max(...ks.map((k) => Math.max(...hist[k])));
  const op = ks.map((_, i) => (0.25 + (0.75 * i) / (ks.length - 1)).toFixed(2));
  let s = `<figure class="pr-conv"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="scores per pagina na enkele stappen">`;
  s += `<line x1="10" x2="${W - 10}" y1="${H - mb}" y2="${H - mb}" style="stroke:var(--line)"/>`;
  for (let j = 0; j < G.n; j++) {
    const x0 = 10 + j * gw + (gw - bw * ks.length) / 2;
    ks.forEach((k, i) => {
      const v = hist[k][j],
        h = ((H - mb - mt) * v) / mx,
        x = x0 + i * bw;
      s += `<rect x="${(x + 1).toFixed(1)}" y="${(H - mb - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" style="fill:var(--accent);opacity:${op[i]}"/>`;
    });
    const top = Math.max(...ks.map((k) => hist[k][j])),
      last = hist[ks[ks.length - 1]][j];
    s += `<text x="${(10 + j * gw + gw / 2).toFixed(1)}" y="${(H - mb - ((H - mb - mt) * top) / mx - 5).toFixed(1)}" text-anchor="middle" style="font-size:11.5px;font-weight:700;fill:var(--accent)">${last.toFixed(3)}</text>`;
    s += `<text x="${(10 + j * gw + gw / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" style="font-size:12px;font-weight:600;fill:var(--muted)">pagina ${j + 1}</text>`;
  }
  s +=
    '</svg><figcaption class="pr-leg pr-legs">' +
    ks
      .map(
        (k, i) =>
          `<b class="pr-li"><svg width="12" height="12" aria-hidden="true"><rect width="12" height="12" rx="2" style="fill:var(--accent);opacity:${op[i]}"/></svg>\\(\\Pi_{${k}}\\)</b>`,
      )
      .join("") +
    "</figcaption></figure>";
  return s;
}
/* fout ‖Πₖ − Π‖₁ op log-schaal, met |λ₂|ᵏ en (1 − α)ᵏ */
function prErr(G, alpha, l2) {
  const Ah = googleMatrix(G.n, G.E, alpha);
  let pi = new Array(G.n).fill(1 / G.n);
  for (let i = 0; i < 600; i++) pi = prStep(Ah, pi);
  let p = new Array(G.n).fill(1 / G.n);
  const err = [];
  for (let k = 0; k <= 40; k++) {
    err.push([
      k,
      Math.max(
        p.reduce((s, v, j) => s + Math.abs(v - pi[j]), 0),
        1e-16,
      ),
    ]);
    p = prStep(Ah, p);
  }
  const e0 = err[0][1];
  return ui.plot({
    x: [0, 40],
    y: [1e-10, 2],
    ylog: true,
    xlabel: "k",
    ylabel: "‖Πₖ − Π‖₁",
    height: 200,
    series: [
      {
        pts: err.map(([k]) => [k, e0 * (1 - alpha) ** k]),
        color: "var(--hot)",
        dash: "4 3",
        label: `(1 − α)ᵏ = 0.9ᵏ`,
      },
      {
        pts: err.map(([k]) => [k, e0 * l2 ** k]),
        color: "var(--ok)",
        dash: "6 4",
        label: `|λ₂|ᵏ = ${l2}ᵏ`,
      },
      {
        pts: err,
        color: "var(--accent)",
        marker: true,
        r: 2.5,
        label: "fout ‖Πₖ − Π‖₁",
      },
    ],
  });
}

lessons.push({
  id: "h8-pagerank",
  title: "PageRank",
  lead: 'Welke webpagina is belangrijk? Schrijf het web als een matrix van kansen, maak die een beetje "zachter", en de scores zijn de eigenvector bij eigenwaarde 1. De methode van de machten berekent hem.',
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het web als matrix</h2>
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
<p>De eerste aanpassing gaat over de dangling nodes. Vervang elke nulrij door \(\tfrac1N\mathbf 1^T\), alsof een pagina zonder links virtuele links naar alle \(N\) pagina's bevat. De surfer die vastzit, springt naar een willekeurige pagina. De nieuwe matrix heet \(\tilde A\). Al haar elementen zijn \(\ge0\) en elke rijsom is 1, dus \(\tilde A\) is <b>rij-stochastisch</b>.</p>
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
<h3>Waarom bestaat er een oplossing?</h3>
<p>Elke rij van \(\hat A\) sommeert tot 1, dus \(\hat A\mathbf 1=\mathbf 1\). Dus is \(1\) een eigenwaarde van \(\hat A\). Maar (8.4) gaat over \(\hat A^T\). De brug is dat een matrix en haar getransponeerde dezelfde karakteristieke veelterm hebben, omdat de determinant niet verandert bij transponeren.</p>
$$\det(\hat A^T-\lambda I)=\det\big((\hat A-\lambda I)^T\big)=\det(\hat A-\lambda I).$$
<p>Dus is \(1\) ook een eigenwaarde van \(\hat A^T\), met dezelfde multipliciteit, en volgens de stelling is ze enkelvoudig en dominant. De oplossing van (8.4) is daarom uniek op een schaalfactor na, en je kiest ze met \(\Pi\ge0\) en som 1.</p>
<h3>Waarom \(\hat A^T\) en niet \(\hat A\)?</h3>
<p>De eigenwaarden zijn gelijk, de eigen<i>vectoren</i> niet. Neem één link \(1\to2\), met \(N=2\) en \(\alpha=\tfrac12\). Rij 2 wordt eerst \((\tfrac12,\tfrac12)\), en na teleportatie heeft \(\hat A\) de rijen \((\tfrac14,\tfrac34)\) en \((\tfrac12,\tfrac12)\). Beide eigenvectoren bij \(\lambda=1\) zijn eenvoudig na te gaan.</p>
<div class="pr-case pr-plain pr-big">${prFigX(
        [
          [0.1, 0.5],
          [0.9, 0.5],
        ],
        [[0, 1]],
        [[1, 0]],
        [],
        () => "var(--accent)",
        prLegs(prLegL(PR_DASH, "virtuele link")),
      )}<div class="pr-txt pr-mid">
$$\begin{aligned}\hat A\,\mathbf 1&=\begin{bmatrix}\frac14&\frac34\\\frac12&\frac12\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}1\\1\end{bmatrix}\\\hat A^T\Pi&=\begin{bmatrix}\frac14&\frac12\\\frac34&\frac12\end{bmatrix}\begin{bmatrix}\frac25\\\frac35\end{bmatrix}=\begin{bmatrix}\frac25\\\frac35\end{bmatrix}\end{aligned}$$</div></div>
<p>De vector \(\mathbf 1\) van \(\hat A\) vind je bij elk web terug en zegt dus niets. De vector van \(\hat A^T\) bevat de scores, en pagina 2 krijgt de enige echte link en ook de hoogste score.</p>
<h3>De methode van de machten</h3>
<p>Omdat \(1\) de dominante eigenwaarde is, vind je \(\Pi\) met de <b>methode van de machten</b> uit §9.1.1. Start met de uniforme verdeling en vermenigvuldig telkens met \(\hat A^T\).</p>
$$\Pi_0=\tfrac1N\mathbf 1,\qquad\Pi_{k+1}=\hat A^T\Pi_k.$$
<p>Normaliseren is niet nodig, want \(\hat A^T\) behoudt de som, zodat elke \(\Pi_k\) een kansverdeling blijft. Voor Voorbeeld 8.1 met \(\alpha=0.1\) zie je de scores na enkele stappen al op hun plaats vallen.</p>
${prConv(PR_GRAPHS.vb81, 0.1, [0, 1, 3, 40])}
<p>De pagina's 4, 5 en 6 groeien, want wie in die groep belandt, raakt er enkel uit door te teleporteren. De pagina's 1, 2 en 3 krimpen tot een kleine rest.</p>
<h3>Zonder de volle matrix</h3>
<p>Met miljarden pagina's noemt men (8.4) wel "het grootste eigenwaardeprobleem ter wereld". De volle matrix \(\hat A\) vorm je dan nooit, want die heeft geen enkele nul. Splits \(\tilde A\) in de echte links en de nulrijen, en noem \(\mathbf d\) de vector met een 1 op elke pagina zonder links. Omdat \(\mathbf 1^T\Pi_k=1\), is</p>
$$\Pi_{k+1}=\underbrace{(1-\alpha)A^T\Pi_k}_{\text{echte links}}+\underbrace{\frac{1-\alpha}N(\mathbf d^T\Pi_k)\,\mathbf 1}_{\text{dangling nodes}}+\underbrace{\frac\alpha N\mathbf 1}_{\text{teleportatie}}.$$
<p>Enkel de eerste term is een matrix-vectorproduct, met de ijle linkmatrix \(A\). De andere twee tellen bij elke pagina hetzelfde getal op. Voor de eerste stap van Voorbeeld 8.1 bevat \(A^T\Pi_0=\tfrac16A^T\mathbf 1\) de kolomsommen van \(A\), en is \(\mathbf d^T\Pi_0=\Pi_{0,2}=\tfrac16\).</p>
$$\begin{aligned}\Pi_1&=\frac{0.9}6\begin{bmatrix}\tfrac13\\\tfrac56\\\tfrac12\\\tfrac32\\\tfrac56\\1\end{bmatrix}+\frac{0.9}6\cdot\frac16\,\mathbf 1+\frac{0.1}6\,\mathbf 1\\&=\begin{bmatrix}0.050\\0.125\\0.075\\0.225\\0.125\\0.150\end{bmatrix}+0.042\,\mathbf 1=\begin{bmatrix}0.092\\0.167\\0.117\\0.267\\0.167\\0.192\end{bmatrix}.\end{aligned}$$
<p>Een stap kost dus ongeveer evenveel als het aantal links, hoe groot het web ook is.</p>
<h3>Hoe snel?</h3>
<p>De fout krimpt per stap met de factor \(|\lambda_2|/|\lambda_1|=|\lambda_2|\), en men kan aantonen dat \(|\lambda_2|\le1-\alpha\). In Voorbeeld 8.1 is \(|\lambda_2|\approx0.61\), ruim onder de grens \(0.9\).</p>
${prErr(PR_GRAPHS.vb81, 0.1, 0.61)}
<p>Een grotere \(\alpha\) convergeert sneller, maar maakt de scores ook gelijker. De tabel hieronder toont dat voor Voorbeeld 8.1, met een fout van \(10^{-8}\) als stopcriterium.</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(\alpha\)</th><th>\(|\lambda_2|\)</th><th>stappen</th><th>\(\Pi_4\) (hoogste)</th><th>\(\Pi_1\) (laagste)</th></tr></thead><tbody>
<tr><td>0.05</td><td>0.64</td><td>42</td><td>0.406</td><td>0.020</td></tr>
<tr><td>0.15</td><td>0.58</td><td>33</td><td>0.349</td><td>0.052</td></tr>
<tr><td>0.5</td><td>0.34</td><td>16</td><td>0.239</td><td>0.116</td></tr>
<tr><td>0.85</td><td>0.10</td><td>7</td><td>0.184</td><td>0.154</td></tr>
</tbody></table></div>
<p>De volgorde blijft hier telkens 4, 6, 5, 2, 3, 1, maar het verschil tussen de pagina's smelt weg. In het uiterste geval \(\alpha=1\) is \(\Pi=\mathbf 1/N\) en speelt de linkstructuur geen rol meer. Google gebruikte oorspronkelijk \(\alpha=0.15\).</p>
<h3>Van scores naar zoekresultaat</h3>
<p>De scores hangen niet af van de zoekopdracht, dus berekent men ze één keer vooraf. Zoek je in Voorbeeld 8.1 op twee termen, met term 1 op de pagina's 1, 4 en 6 en term 2 op de pagina's 1 en 3, dan zijn de pagina's 1, 3, 4 en 6 relevant. De zoekmachine toont ze volgens \(\Pi\), dus eerst pagina 4, dan 6, 3 en 1.</p></div>`,
    );
    add(
      root,
      B(
        "opmerking",
        " 8.1",
        tex`<p>Zie \(\hat A\) als transitiematrix van een Markovketen. Dan is \(\Pi\), genormaliseerd met de 1-norm, een <b>stationaire verdeling</b>, een kansverdeling over de knopen die niet verandert in de (discrete) tijd. \(\Pi_i\) is de fractie van de tijd die een eindeloos surfende gebruiker op pagina \(i\) doorbrengt.</p>`,
      ),
    );
    add(
      root,
      B(
        "letop",
        ": eigenvector van Âᵀ",
        tex`<p>De cursus spreekt bij Voorbeeld 8.2 over "de dominante eigenvector van \(\hat A\)". Bedoeld is die van \(\hat A^T\), zoals in (8.4), want de dominante eigenvector van \(\hat A\) zelf is \(\mathbf 1\).</p>`,
      ),
    );
    const d = ui.demo(
      root,
      "PageRank",
      "De methode van de machten op Âᵀ",
      tex`Start met \(\Pi_0=\mathbf 1/N\) en herhaal \(\Pi_{k+1}=\hat A^T\Pi_k\). De oppervlakte van elke knoop is evenredig met zijn score. Met \(\alpha=0\) zie je waarom teleportatie nodig is.`,
    );
    const c = add(d, '<div class="controls"></div>'),
      out = add(d, "<div></div>");
    let g = "vb81",
      alpha = 0.1,
      k = 3;
    const draw = () => {
      const G = PR_GRAPHS[g],
        Ah = googleMatrix(G.n, G.E, alpha);
      let p = new Array(G.n).fill(1 / G.n);
      const hist = [p];
      for (let i = 0; i < 400; i++) {
        p = prStep(Ah, p);
        hist.push(p);
      }
      const pi = hist[400],
        pk = hist[Math.min(k, 400)];
      const err = hist.slice(0, 41).map((q, i) => [
        i,
        Math.max(
          q.reduce((s, v, j) => s + Math.abs(v - pi[j]), 0),
          1e-16,
        ),
      ]);
      const order = pi.map((v, i) => i).sort((a, b) => pi[b] - pi[a]);
      out.innerHTML =
        `<div class="split"><div>${drawGraph({ pos: G.pos, edges: G.E, directed: true, r: (i) => 9 + 40 * Math.sqrt(pk[i]), aria: "webgraaf" })}<p class="caption">knoopgrootte ∝ √Π${SUBk(k)}</p></div>` +
        `<div>${bars(pk, { max: Math.max(...pi, ...pk), aria: "scores" })}<p class="caption">Π${SUBk(k)} per pagina</p></div></div>` +
        ui.plot({
          x: [0, 40],
          y: [1e-16, 2],
          ylog: true,
          xlabel: "k",
          ylabel: "‖Πₖ − Π‖₁",
          height: 170,
          series: [
            {
              pts: err,
              color: "var(--accent)",
              marker: true,
              r: 2,
              label: "fout",
            },
            {
              pts: err.map(([i]) => [i, Math.max((1 - alpha) ** i, 1e-16)]),
              color: "var(--hot)",
              dash: "4 3",
              label: "(1 − α)ᵏ",
            },
            {
              pts: [
                [k, 1e-16],
                [k, 2],
              ],
              color: "var(--muted)",
              dash: "2 4",
            },
          ],
        }) +
        `<div class="readout"><span class="chip"><b>ranking</b>${order.map((i) => i + 1).join(" › ")}</span><span class="chip"><b>Π</b>(${pi.map((v) => nl(v, 3)).join(", ")})</span></div>`;
    };
    const SUBk = (n) => String(n).replace(/\d/g, (q) => "₀₁₂₃₄₅₆₇₈₉"[q]);
    ui.select(
      c,
      "graaf",
      Object.keys(PR_GRAPHS).map((v) => ({ v, t: PR_GRAPHS[v].t })),
      (v) => {
        g = v;
        draw();
      },
      "vb81",
    );
    ui.slider(
      c,
      {
        label: "teleportatie α",
        min: 0,
        max: 0.6,
        step: 0.01,
        value: 0.1,
        fmt: (v) => nl(v, 2),
      },
      (v) => {
        alpha = v;
        draw();
      },
    );
    ui.slider(
      c,
      { label: "iteratie k", min: 0, max: 40, step: 1, value: 3 },
      (v) => {
        k = v;
        draw();
      },
    );
    draw();
    ui.info(
      d,
      "Bij Voorbeeld 8.1 en α = 0.1 krijg je de scores uit de tekst hierboven. Met α = 0 krijgen de pagina's 1, 2 en 3 score 0, want wie in {4, 5, 6} belandt, komt er nooit meer uit. De rode lijn (1 − α)ᵏ is een bovengrens voor de convergentiesnelheid; de echte |λ₂| kan kleiner zijn. Bij de ster met α = 0 springt de surfer eeuwig heen en weer en daalt de fout niet (periodieke keten, |λ₂| = 1).",
    );
    ui.quiz(root, {
      q: "Waarom zoekt PageRank een eigenvector van Âᵀ en niet van Â?",
      opts: [
        "Omdat Â niet vierkant is",
        "Omdat de rechter-eigenvector van Â bij 1 altijd 𝟙 is",
        "Omdat Âᵀ symmetrisch is",
      ],
      correct: 1,
      why: "Â is rij-stochastisch, dus Â𝟙 = 𝟙 voor elk web, en die vector bevat geen informatie. Volgens (8.2) is Πᵀ ≈ ΠᵀA. De score komt binnen langs de kolommen, dus is Π een linker-eigenvector van Â.",
    });
  },
  oefen: [
    {
      t: "reken",
      q: tex`<div class="pr-case pr-plain">${prFigX(
        [
          [0.1, 0.5],
          [0.9, 0.12],
          [0.9, 0.88],
        ],
        [
          [0, 1],
          [1, 0],
          [1, 2],
        ],
        [],
        [],
        (i) => (i === 2 ? "var(--hot)" : "var(--accent)"),
        prLeg("var(--hot)", "geen uitgaande links"),
      )}<div class="pr-txt pr-mid"><p>Bouw voor dit web \(A\), \(\tilde A\) en \(\hat A\) met \(\alpha=\tfrac15\). Los daarna \(\hat A^T\Pi=\Pi\) op met \(\Pi_1+\Pi_2+\Pi_3=1\).</p></div></div>`,
      a: tex`<p>Pagina 1 linkt naar 2, pagina 2 naar 1 en 3, pagina 3 nergens naar. Rij 3 van \(\tilde A\) wordt \(\tfrac13\mathbf 1^T\), en \(\hat A=\tfrac45\tilde A+\tfrac1{15}\mathbf 1\mathbf 1^T\).</p>
$$A=\begin{bmatrix}0&1&0\\\frac12&0&\frac12\\0&0&0\end{bmatrix},\quad\tilde A=\begin{bmatrix}0&1&0\\\frac12&0&\frac12\\\frac13&\frac13&\frac13\end{bmatrix}$$
$$\hat A=\frac1{15}\begin{bmatrix}1&13&1\\7&1&7\\5&5&5\end{bmatrix}.$$
$$\begin{aligned}\hat A^T\Pi=\Pi&\iff\frac1{15}\begin{bmatrix}1&7&5\\13&1&5\\1&7&5\end{bmatrix}\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}=\begin{bmatrix}\Pi_1\\\Pi_2\\\Pi_3\end{bmatrix}\\&\implies\Pi_1=\Pi_3\ \text{ en }\ 13\Pi_1+\Pi_2+5\Pi_3=15\Pi_2\\&\iff\Pi_2=\tfrac97\Pi_1.\end{aligned}$$
<p>Met som 1 is \(\tfrac{23}7\Pi_1=1\), dus \(\Pi=(\tfrac7{23},\tfrac9{23},\tfrac7{23})\) \(\approx(0.304,\ 0.391,\ 0.304)\). Pagina 2 krijgt twee binnenkomende links en wint.</p>`,
    },
    {
      t: "reken",
      q: tex`<p>Neem het 2×2-web uit "Waarom \(\hat A^T\) en niet \(\hat A\)?", met rijen \((\tfrac14,\tfrac34)\) en \((\tfrac12,\tfrac12)\). Doe twee stappen van de methode van de machten vanaf \(\Pi_0=(\tfrac12,\tfrac12)\). Met welke factor krimpt de fout?</p>`,
      a: tex`$$\begin{aligned}\Pi_1&=\begin{bmatrix}\frac14&\frac12\\\frac34&\frac12\end{bmatrix}\begin{bmatrix}\frac12\\\frac12\end{bmatrix}=\begin{bmatrix}\frac38\\\frac58\end{bmatrix},\\\Pi_2&=\begin{bmatrix}\frac14&\frac12\\\frac34&\frac12\end{bmatrix}\begin{bmatrix}\frac38\\\frac58\end{bmatrix}=\begin{bmatrix}\frac{13}{32}\\\frac{19}{32}\end{bmatrix}.\end{aligned}$$
<p>Vergelijk de eerste component met \(\Pi_1^\ast=\tfrac25\). De fouten zijn \(\tfrac1{10}\), \(-\tfrac1{40}\) en \(\tfrac1{160}\). Elke stap vermenigvuldigt de fout met \(-\tfrac14\), precies de tweede eigenwaarde \(\lambda_2\). Dat is ruim onder de grens \(1-\alpha=\tfrac12\).</p>`,
    },
    {
      t: "begrip",
      q: tex`<p>Wat loopt er mis als je (8.3) met \(A\) zelf, zonder aanpassingen, oplost voor Voorbeeld 8.1? En wat lost elke aanpassing op?</p>`,
      a: tex`<ul><li>Rij 2 is nul, dus \(A\) is niet stochastisch en er hoeft geen eigenwaarde 1 te zijn. Dat lost \(\tilde A\) op, want elke rijsom wordt 1.</li><li>Ook \(\tilde A\) is nog reduceerbaar, want \(\{4,5,6\}\) is een gesloten groep, zodat de pagina's 1, 2 en 3 score 0 krijgen. Dat lost \(\hat A\) op, want alle elementen zijn positief, dus \(\hat A\) is irreduceerbaar en de positieve oplossing is uniek.</li></ul>`,
    },
    {
      t: "begrip",
      q: tex`<p>Wat gebeurt er met de scores en met de convergentie als \(\alpha\to1\)? En als \(\alpha\to0\)?</p>`,
      a: tex`<ul><li>Bij \(\alpha=1\) is \(\hat A=\tfrac1N\mathbf 1\mathbf 1^T\), dus \(\Pi=\mathbf 1/N\) voor elk web. De links tellen niet meer mee, en de methode van de machten convergeert in één stap (\(\lambda_2=0\)).</li><li>Als \(\alpha\to0\), volgen de scores enkel de links, maar de grens \(|\lambda_2|\le1-\alpha\) nadert 1 en de convergentie wordt traag. In Voorbeeld 8.1 zakken de scores van de pagina's 1, 2 en 3 dan naar 0.</li></ul>`,
    },
    {
      t: "examen",
      q: tex`<p>Beschrijf het PageRank-algoritme. Bespreek de matrix, de twee aanpassingen en hun reden, het eigenwaardeprobleem en hoe je het oplost.</p>`,
      a: tex`<ol><li><b>Matrix.</b> \(A_{ij}=1/N_i\) bij een link \(i\to j\). De principes (8.2) geven \(A^T\Pi\approx\Pi\).</li><li><b>Dangling nodes.</b> Vervang nulrijen door \(\tfrac1N\mathbf 1^T\). Dan is \(\tilde A\) rij-stochastisch.</li><li><b>Teleportatie.</b> \(\hat A=(1-\alpha)\tilde A+\tfrac\alpha N\mathbf 1\mathbf 1^T\) is irreduceerbaar.</li><li><b>Eigenwaardeprobleem.</b> Volgens Stelling 8.1.1 is 1 dominant en enkelvoudig, met een eigenvector \(\ge0\) van \(\hat A^T\). Los \(\hat A^T\Pi=\Pi\) (8.4) op.</li><li><b>Oplossen.</b> Gebruik de methode van de machten zonder \(\hat A\) te vormen, met \(\Pi_{k+1}=(1-\alpha)A^T\Pi_k\) \(+\tfrac{1-\alpha}N(\mathbf d^T\Pi_k)\mathbf 1+\tfrac\alpha N\mathbf 1\). Ze convergeert met factor \(|\lambda_2|\le1-\alpha\).</li></ol>`,
    },
  ],
});
