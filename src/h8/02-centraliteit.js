/* =====================================================================
   Hoofdstuk 8 · stap 2: Meest centrale knoop (§8.2)
   ===================================================================== */
const G83 = {
  n: 8,
  E: [
    [0, 1],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
    [2, 4],
    [4, 5],
    [4, 6],
    [4, 7],
  ],
  pos: [
    [0.02, 0.5],
    [0.28, 0.05],
    [0.5, 0.5],
    [0.28, 0.95],
    [0.72, 0.5],
    [0.98, 0.08],
    [1.0, 0.5],
    [0.98, 0.92],
  ],
};

/* ongerichte graaf; knopen met de grootste waarde in v zijn rood, de grootte volgt v */
const ceFig = (pos, E, v, leg, o = {}) => {
  const mx = v ? Math.max(...v) : 0;
  const top = (i) => v && v[i] > mx - 1e-9;
  return `<figure class="pr-fig">${drawGraph({
    pos,
    edges: E,
    w: o.w || 200,
    h: o.h || 130,
    r: (i) => (v ? 10 + (6 * v[i]) / mx : 14),
    fill: (i) => (top(i) ? "var(--hot)" : "var(--accent)"),
    aria: "ongerichte graaf",
  })}${leg ? prLeg("var(--hot)", leg) : ""}</figure>`;
};
const ceItem = (lbl, fig, body) =>
  `<div class="pr-case pr-plain pr-item">${fig}<div class="pr-txt pr-mid"><div class="pr-lbl">${lbl}</div>${body}</div></div>`;

lessons.push({
  id: "h8-centraliteit",
  title: "Meest centrale knoop",
  lead: "Welke knoop is de spil van een netwerk? Het aantal buren is een eerste maat. Tel je ook de langere lussen mee, met een kleiner gewicht, dan kom je uit bij de matrixexponentiële.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Welke knoop is de spil van een netwerk? Een eerste idee is de knoop met de meeste buren. Maar een knoop met goed verbonden buren is belangrijker dan een knoop met geïsoleerde buren. Daarom tel je alle wandelingen die in een knoop vertrekken en er terugkomen, ook de lange. Lange wandelingen krijgen een klein gewicht. Die gewogen som is een diagonaalelement van de matrixexponentiële \(e^A\). Je berekent ze met een eigenwaardenontbinding van \(A\).</p>
<p>Deze sectie volgt Sectie 2.1 van [EH10]. Het netwerk bestaat uit \(N\) knopen, en een directe verbinding tussen twee knopen heet een boog.</p>
<h2>Het netwerk als matrix</h2>
<p>We bekijken een <b>enkelvoudige graaf</b> met \(N\) knopen. Zo'n graaf is ongericht, heeft hoogstens één boog tussen twee knopen en geen boog van een knoop naar zichzelf. We schrijven hem als een binaire verbindingsmatrix \(A\), met \(A_{ij}=1\) als de knopen \(i\) en \(j\) door een boog verbonden zijn en \(A_{ij}=0\) anders. Omdat de graaf ongericht is, is \(A\) symmetrisch, en omdat er geen boog van een knoop naar zichzelf loopt, staan er nullen op de diagonaal.</p>
<p>In Voorbeeld 8.3 bekijken we een netwerk van acht knopen.</p>
<div class="pr-case pr-plain pr-big">${ceFig(G83.pos, G83.E, null, "", { w: 240, h: 170 })}<div class="pr-txt pr-mid">
$$A=\begin{bmatrix}0&1&0&1&0&0&0&0\\1&0&1&1&0&0&0&0\\0&1&0&1&1&0&0&0\\1&1&1&0&0&0&0&0\\0&0&1&0&0&1&1&1\\0&0&0&0&1&0&0&0\\0&0&0&0&1&0&0&0\\0&0&0&0&1&0&0&0\end{bmatrix} \tag{8.6}$$</div></div>
<p>Rij \(i\) bevat een 1 voor elke buur van knoop \(i\). Knoop 5 heeft dus vier buren, en de knopen 6, 7 en 8 hangen enkel aan knoop 5.</p>
<h2>Lussen tellen</h2>
<p>Een eerste maat voor hoe centraal knoop \(i\) is, is het aantal bogen dat vanuit die knoop vertrekt. Omdat \(A\) binair en symmetrisch is, kan je dat aantal herschrijven als</p>
$$\sum_{j=1}^NA_{ij}=\sum_{j=1}^NA_{ij}^2=\sum_{j=1}^NA_{ij}A_{ji}=(AA)_{ii}. \tag{8.5}$$
<p>Je kan dat aantal ook lezen als het aantal <b>lussen van lengte 2</b> die in knoop \(i\) starten, bijvoorbeeld van \(i\) naar een buur \(j\) en terug. Een lus van lengte \(n\) is een rij knopen \((i,k_1,\dots,k_{n-1},i)\) waarin opeenvolgende knopen door een boog verbonden zijn.</p>
<p>Pas dat toe op knoop 5 van Voorbeeld 8.3. In rij 5 van \(A\) staat een 1 in de kolommen 3, 6, 7 en 8, dus enkel die termen van (8.5) tellen mee. Elke term is een lus van knoop 5 naar een buur en terug.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${drawGraph({ pos: G83.pos, edges: G83.E, w: 240, h: 170, r: () => 14, fill: (i) => (i === 4 ? "var(--hot)" : "var(--accent)"), edgeStyle: (i, j) => (i === 4 || j === 4 ? "stroke:var(--hot);stroke-width:2.6" : "stroke:var(--muted);stroke-width:1.4"), aria: "lussen van lengte 2 vanuit knoop 5" })}</figure><div class="pr-txt pr-mid">
$$\begin{aligned}(A^2)_{55}&=\sum_{j=1}^8A_{5j}A_{j5}\\&=A_{53}A_{35}+A_{56}A_{65}+A_{57}A_{75}+A_{58}A_{85}\\&=1+1+1+1=4\end{aligned}$$
<p>De vier lussen zijn \((5,3,5)\), \((5,6,5)\), \((5,7,5)\) en \((5,8,5)\).</p></div></div>
<p>Zo vind je voor alle knopen samen \(\operatorname{diag}(A^2)=(2,3,3,3,4,1,1,1)\), precies het aantal buren van elke knoop. Uitdrukking (8.5) laat zich zo veralgemenen.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        " 8.2.2",
        tex`<p>Het aantal lussen van lengte \(n\) dat start in knoop \(i\), is het diagonaalelement \((A^n)_{ii}\), met \(A^n=A\,A\cdots A\) (\(n\) keer).</p>`,
      ),
    );
    add(
      root,
      P(
        tex`<p><b>Idee van het bewijs.</b> Schrijf het matrixproduct uit. Elke term is een rij bogen achter elkaar.</p>
$$(A^n)_{ii}=\sum_{k_1=1}^N\cdots\sum_{k_{n-1}=1}^NA_{ik_1}A_{k_1k_2}\cdots A_{k_{n-1}i}.$$
<p>Een term is 1 als alle opeenvolgende knopen \(i,k_1,\ldots,k_{n-1},i\) door een boog verbonden zijn, en anders 0. De som telt dus precies de lussen van lengte \(n\) die in \(i\) starten. Voor \(n=2\) is dat (8.5).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Centraliteit</h2>
<p>Het aantal buren zegt niet alles. Een knoop die verbonden is met knopen die zelf veel bogen hebben, ligt centraler dan een knoop waarvan de buren nauwelijks verbindingen hebben. Daarom nemen we ook de lussen van lengte 3, 4, … mee. Hoe langer een lus, hoe kleiner het gewicht dat ze krijgt. Met de gewichten \(1/2!\), \(1/3!\), … en Stelling 8.2.2 wordt dat</p>
$$\frac1{2!}(A^2)_{ii}+\frac1{3!}(A^3)_{ii}+\dots+\frac1{n!}(A^n)_{ii}+\cdots$$
<p>De diagonaal van \(A\) bevat enkel nullen, en enkel de vergelijking tussen de knopen telt. We mogen dus evengoed \(I+A\) toevoegen, en dan staat er een diagonaalelement van de <b>matrixexponentiële</b> \(e^A\).</p>
$$\Bigl(I+\frac A{1!}+\frac{A^2}{2!}+\dots+\frac{A^n}{n!}+\cdots\Bigr)_{ii}=\bigl(e^A\bigr)_{ii}$$</div>`,
    );
    add(
      root,
      B(
        "definitie",
        " 8.2.1: centraliteit",
        tex`<p>De mate van centraliteit van knoop \(i\) is \((e^A)_{ii}\), voor \(i=1,\dots,N\). De <b>meest centrale knoop</b> is de knoop met de grootste centraliteit.</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>De centraliteit berekenen</h2>
<p>Je vindt de meest centrale knoop door \(e^A\) te berekenen en de diagonaalelementen te vergelijken. Daarvoor gebruik je een eigenwaardenontbinding. Als \(A=X\operatorname{diag}(\lambda_1,\dots,\lambda_N)X^{-1}\), dan is</p>
$$e^A=X\operatorname{diag}\bigl(e^{\lambda_1},\dots,e^{\lambda_N}\bigr)X^{-1}.$$
<p>Waarom? In elke macht vallen de factoren \(X^{-1}X\) in het midden weg, dus \(A^n=X\Lambda^nX^{-1}\) met \(\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_N)\). Tel je de reeks term per term op, dan staat in het midden \(\sum_n\Lambda^n/n!\). Dat is een diagonaalmatrix met de getallen \(e^{\lambda_j}\). Omdat \(A\) hier symmetrisch is, kan je \(X\) bovendien orthogonaal kiezen, zodat \(X^{-1}=X^T\). Dan is \((e^A)_{ii}=\sum_jX_{ij}^2e^{\lambda_j}\).</p>
<p>De kern van zo'n algoritme is dus een volledige eigenwaardenontbinding van \(A\), bijvoorbeeld met het impliciet verschoven QR-algoritme uit §9.2.</p>
<p>Voor Voorbeeld 8.3 vergelijken we de lussen van lengte 2, de lussen van lengte 3 en de centraliteit. De grootte van een knoop volgt telkens de waarde.</p>
${ceItem(
  "Lussen van lengte 2",
  ceFig(G83.pos, G83.E, [2, 3, 3, 3, 4, 1, 1, 1], "meeste buren"),
  tex`$$\operatorname{diag}(A^2)=(2,3,3,3,4,1,1,1)$$`,
)}
${ceItem(
  "Lussen van lengte 3",
  ceFig(
    G83.pos,
    G83.E,
    [2, 4, 2, 4, 0.0001, 0.0001, 0.0001, 0.0001],
    "meeste driehoeken",
  ),
  tex`$$\operatorname{diag}(A^3)=(2,4,2,4,0,0,0,0)$$`,
)}
${ceItem(
  "Centraliteit",
  ceFig(
    G83.pos,
    G83.E,
    [3.0279, 4.3403, 3.9914, 4.3403, 3.9126, 1.6945, 1.6945, 1.6945],
    "meest centraal",
  ),
  tex`$$\begin{aligned}\operatorname{diag}(e^A)=(&3.0279,\ 4.3403,\ 3.9914,\ 4.3403,\\&3.9126,\ 1.6945,\ 1.6945,\ 1.6945)\end{aligned}$$`,
)}
<p>De diagonaal van \(A^2\) geeft inderdaad het aantal buren, en daar wint knoop 5. Toch zijn volgens Definitie 8.2.1 de knopen 2 en 4 het meest centraal. Zij zitten in het dichte blok \(\{1,2,3,4\}\) en liggen elk op twee driehoeken, terwijl de buren van knoop 5 enkel aan knoop 5 hangen. De lussen met lengte groter dan 2 geven de doorslag.</p>
<p>Hieronder staan nog enkele kleine voorbeelden, telkens met het aantal buren en de centraliteit.</p>
${ceItem(
  "a. Een pad van drie knopen",
  ceFig(
    [
      [0.1, 0.5],
      [0.5, 0.5],
      [0.9, 0.5],
    ],
    [
      [0, 1],
      [1, 2],
    ],
    [1.5891, 2.1782, 1.5891],
    "meest centraal",
  ),
  tex`$$\begin{aligned}\operatorname{diag}(A^2)&=(1,2,1)\\\operatorname{diag}(e^A)&\approx(1.589,\ 2.178,\ 1.589)\end{aligned}$$`,
)}
${ceItem(
  "b. Een ster",
  ceFig(
    [
      [0.5, 0.5],
      [0.1, 0.12],
      [0.9, 0.12],
      [0.5, 0.98],
    ],
    [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    [2.9146, 1.6382, 1.6382, 1.6382],
    "meest centraal",
  ),
  tex`$$\begin{aligned}\operatorname{diag}(A^2)&=(3,1,1,1)\\\operatorname{diag}(e^A)&\approx(2.915,\ 1.638,\ 1.638,\ 1.638)\end{aligned}$$`,
)}
${ceItem(
  "c. Een driehoek",
  ceFig(
    [
      [0.5, 0.08],
      [0.15, 0.92],
      [0.85, 0.92],
    ],
    [
      [0, 1],
      [1, 2],
      [0, 2],
    ],
    null,
    "",
  ),
  tex`$$\begin{aligned}\operatorname{diag}(A^2)&=(2,2,2)\\\operatorname{diag}(e^A)&\approx(2.708,\ 2.708,\ 2.708)\end{aligned}$$`,
)}
<p>In het pad en de ster wint het midden, zowel volgens het aantal buren als volgens de centraliteit. In de driehoek is elke knoop even centraal.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat telt (A³)ᵢᵢ in een enkelvoudige graaf?",
      opts: [
        "Het aantal buren van i",
        "Twee keer het aantal driehoeken door i",
        "Het aantal knopen op afstand 3",
      ],
      correct: 1,
      why: "Een lus van lengte 3 vanuit i is i → j → k → i, een driehoek. Elke driehoek kan je in twee richtingen doorlopen, dus (A³)ᵢᵢ is twee keer het aantal driehoeken door i.",
    });
  },
});
