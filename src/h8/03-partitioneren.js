/* =====================================================================
   Hoofdstuk 8 · stap 3: Graafpartitionering (§8.3)
   ===================================================================== */
const G84 = {
  n: 10,
  E: [
    [0, 1],
    [0, 8],
    [0, 9],
    [1, 2],
    [1, 7],
    [1, 9],
    [2, 3],
    [2, 5],
    [3, 4],
    [3, 6],
    [4, 5],
    [6, 7],
    [7, 8],
    [8, 9],
  ],
  pos: [
    [0.05, 0.12],
    [0.36, 0.28],
    [0.64, 0.28],
    [0.8, 0.62],
    [1.0, 0.4],
    [0.92, 0.04],
    [0.64, 0.96],
    [0.36, 0.78],
    [0.08, 0.95],
    [0.0, 0.52],
  ],
};

/* ongerichte graaf, gekleurd volgens een partitie x (±1); doorgeknipte bogen rood gestreept */
const PA_CUT = "stroke:var(--hot);stroke-width:2.2;stroke-dasharray:4 3";
const paFig = (pos, E, x, o = {}) =>
  `<figure class="pr-fig">${drawGraph({
    pos,
    edges: E,
    w: o.w || 200,
    h: o.h || 130,
    r: () => 13,
    fill: (i) =>
      !x ? "var(--accent)" : x[i] > 0 ? "var(--accent)" : "var(--warm)",
    edgeStyle: (i, j) =>
      x && x[i] !== x[j] ? PA_CUT : "stroke:var(--muted);stroke-width:1.4",
    aria: "ongerichte graaf",
  })}${
    x
      ? `<figcaption class="pr-leg pr-legs"><b class="pr-li"><svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="5" style="fill:var(--accent)"/></svg>\\(K_1\\)</b><b class="pr-li"><svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="5" style="fill:var(--warm)"/></svg>\\(K_2\\)</b>${prLegL(PA_CUT, "doorgeknipt")}</figcaption>`
      : ""
  }</figure>`;
const paItem = (lbl, fig, body) =>
  `<div class="pr-case pr-plain pr-item">${fig}<div class="pr-txt pr-mid"><div class="pr-lbl">${lbl}</div>${body}</div></div>`;
const X84 = [1, 1, -1, -1, -1, -1, -1, 1, 1, 1];

lessons.push({
  id: "h8-partitioneren",
  title: "Graafpartitionering",
  lead: "Hoe knip je een netwerk in twee even grote delen, met zo weinig mogelijk doorgeknipte bogen? Alles proberen is onbetaalbaar. Laat je de eis los dat elke knoop netjes aan één kant zit, dan wordt het een eigenwaardeprobleem.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je wil een graaf in twee even grote stukken knippen, en daarbij zo weinig mogelijk bogen doorknippen. Alle verdelingen proberen is onbegonnen werk. Schrijf een verdeling daarom als een vector met \(+1\) en \(-1\). Het aantal doorgeknipte bogen is dan een kwadratische vorm met de graaf-Laplaciaan \(L\). Laat je toe dat de vector reële getallen bevat, dan wordt de beste vector een eigenvector van \(L\). Het is de eigenvector bij de tweede kleinste eigenwaarde. Het teken van zijn elementen zegt in welk stuk elke knoop komt.</p>
<p>De aanpak volgt het artikel [PSL90]. De theoretische basis gaat terug op [Fie73].</p>
<h2>De graaf-Laplaciaan</h2>
<p>Voor heel wat problemen rond het partitioneren van grafen en het clusteren van data bestaan algoritmen die op eigenwaarden steunen. We bekijken een eenvoudig geval. Een graaf met een even aantal knopen moet in twee even grote delen gesplitst worden, en daarbij moeten zo weinig mogelijk bogen doorgeknipt worden.</p>
<p>We vertrekken van een enkelvoudige graaf \(G\) met \(N\) knopen, \(N\) even, en binaire verbindingsmatrix \(A\). De verzameling knopen noemen we \(K\) en de verzameling bogen \(B\).</p>
$$\begin{aligned}K&=\{1,\dots,N\}\\B&=\{(i,j)\in K\times K\mid i\lt j,\ i\text{ is verbonden met }j\}\end{aligned}$$
<p>De voorwaarde \(i\lt j\) vermijdt dubbels, want de graaf is ongericht. Noem \(g(i)\) de graad van knoop \(i\), het aantal bogen vanuit die knoop. De <b>graaf-Laplaciaan</b> \(L\) is dan</p>
$$L_{ij}=\begin{cases}-1&\text{als }(i,j)\in B\text{ of }(j,i)\in B,\\g(i)&\text{als }i=j,\\0&\text{anders.}\end{cases}$$
<p>Er geldt dus \(L=D-A\), met \(D=\operatorname{diag}(g(1),\dots,g(N))\). In Voorbeeld 8.4 bekijken we een graaf met tien knopen.</p>
<div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, null, { w: 240, h: 180 })}<div class="pr-txt pr-mid">
$$L=\begin{bmatrix}3&-1&0&0&0&0&0&0&-1&-1\\-1&4&-1&0&0&0&0&-1&0&-1\\0&-1&3&-1&0&-1&0&0&0&0\\0&0&-1&3&-1&0&-1&0&0&0\\0&0&0&-1&2&-1&0&0&0&0\\0&0&-1&0&-1&2&0&0&0&0\\0&0&0&-1&0&0&2&-1&0&0\\0&-1&0&0&0&0&-1&3&-1&0\\-1&0&0&0&0&0&0&-1&3&-1\\-1&-1&0&0&0&0&0&0&-1&3\end{bmatrix}$$</div></div>
<p>Op de diagonaal staat het aantal buren van elke knoop, en naast de diagonaal een \(-1\) voor elke boog. Elke rij sommeert daarom tot 0.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        " 8.3.3",
        tex`<p>Zij \(L\) de graaf-Laplaciaan van een enkelvoudige graaf \(G\). Dan geldt het volgende.</p>
<ol><li>\(L\) is symmetrisch positief semidefiniet.</li>
<li>\(L\) heeft steeds een eigenwaarde nul, met eigenvector \(\mathbf 1=[1\ \cdots\ 1]^T\).</li>
<li>Het aantal verbonden componenten van \(G\) is gelijk aan de multipliciteit van de eigenwaarde nul van \(L\).</li></ol>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Vanaf nu veronderstellen we dat de graaf geconnecteerd is, dus niet uit twee losse stukken bestaat. De eigenwaarden van \(L\) voldoen dan aan</p>
$$0=\lambda_N\lt\lambda_{N-1}\le\lambda_{N-2}\le\dots\le\lambda_1.$$
<p>De derde eigenschap suggereert al dat \(\lambda_{N-1}\) iets zegt over de connectiviteit van de graaf. Hoe kleiner \(\lambda_{N-1}\), hoe dichter de graaf bij twee losse stukken ligt en hoe gemakkelijker hij in twee te delen is. Dat maken we nu precies.</p>
<h2>Een partitie als vector</h2>
<p>We willen de knopen opdelen in twee disjuncte delen \(K_1\) en \(K_2\), met \(K_1\cup K_2=K\). Zo'n partitie schrijven we als een vector \(x\) met één element per knoop. Dat element is \(+1\) als de knoop in \(K_1\) zit en \(-1\) als hij in \(K_2\) zit.</p>
$$x_i=\begin{cases}1,&i\in K_1,\\-1,&i\in K_2.\end{cases}$$
<p>Neem in Voorbeeld 8.4 bijvoorbeeld de knopen 1 tot en met 5 als \(K_1\) en de knopen 6 tot en met 10 als \(K_2\). De bogen die van \(K_1\) naar \(K_2\) lopen, worden doorgeknipt. Die bogen noemen we \(B_x\subseteq B\).</p>
<div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, [1, 1, 1, 1, 1, -1, -1, -1, -1, -1], { w: 240, h: 180 })}<div class="pr-txt pr-mid">
$$\begin{aligned}x&=(1,1,1,1,1,-1,-1,-1,-1,-1)^T\\\mathbf 1^Tx&=5-5=0\\\#(B_x)&=7\end{aligned}$$</div></div>
<p>Twee even grote delen betekent evenveel elementen \(+1\) als \(-1\), dus \(\mathbf 1^Tx=0\). Deze partitie is gebalanceerd, maar knipt zeven bogen door. Dat kan beter.</p>
<p>Om het aantal doorgeknipte bogen te tellen, gebruiken we \(L=D-A\). Dan is \(x^TLx=x^TDx-x^TAx\), en beide stukken kan je per boog uitschrijven.</p>
<p>Het eerste stuk komt van de diagonaal. Een boog \((i,j)\) verhoogt de graad van zijn twee eindpunten \(i\) en \(j\) elk met 1. Tel je \(g(k)x_k^2\) op over alle knopen, dan levert elke boog dus \(x_i^2+x_j^2\).</p>
$$x^TDx=\sum_{k=1}^Ng(k)\,x_k^2=\sum_{(i,j)\in B}\bigl(x_i^2+x_j^2\bigr)$$
<p>Het tweede stuk komt van \(A\). Een boog \((i,j)\) staat twee keer in \(A\), op plaats \((i,j)\) en op plaats \((j,i)\). Hij levert dus twee keer \(x_ix_j\).</p>
$$x^TAx=\sum_{i=1}^N\sum_{j=1}^NA_{ij}x_ix_j=\sum_{(i,j)\in B}2x_ix_j$$
<p>Trek je beide stukken van elkaar af, dan levert elke boog een kwadraat.</p>
$$x^TLx=\sum_{(i,j)\in B}\bigl(x_i^2-2x_ix_j+x_j^2\bigr)=\sum_{(i,j)\in B}(x_i-x_j)^2$$
<p>Voor een partitievector is dat kwadraat heel eenvoudig.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">boog \((i,j)\)</th><th>\(x_i-x_j\)</th><th>\((x_i-x_j)^2\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">binnen \(K_1\) of binnen \(K_2\)</td><td>\(0\)</td><td>\(0\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">tussen \(K_1\) en \(K_2\)</td><td>\(\pm2\)</td><td>\(4\)</td></tr></tbody></table></div>
<p>Enkel de doorgeknipte bogen tellen dus mee, elk met 4, zodat \(\tfrac14x^TLx=\#(B_x)\). De cursus schrijft dezelfde berekening met \((x_i-x_j)^2=2(-x_ix_j+x_i^2)\), want \(x_i^2=x_j^2=1\), en komt zo tot hetzelfde resultaat.</p>
$$\begin{aligned}\tfrac14x^TLx&=\tfrac14\sum_{i=1}^N\sum_{j=1}^NL_{ij}x_ix_j=\tfrac12\sum_{(i,j)\in B}\bigl(-x_ix_j+x_i^2\bigr)\\&=\tfrac12\sum_{(i,j)\in B_x}\bigl(-x_ix_j+x_i^2\bigr)=\tfrac12\sum_{(i,j)\in B_x}2=\#(B_x).\end{aligned}$$
<p>Voor de partitie hierboven geeft dat \(\tfrac14x^TLx=7\), precies het aantal rode bogen.</p>
<p>De beste gebalanceerde partitie is dus de oplossing van</p>
$$\min_{x\in\{-1,1\}^N}\tfrac14x^TLx,\qquad\mathbf 1^Tx=0. \tag{8.7}$$
<p>Het moeilijke is de eis \(x\in\{-1,1\}^N\), die het probleem discreet maakt. Er zijn \(\tfrac12\binom N{N/2}\) manieren om \(N\) knopen in twee even grote groepen te verdelen, en dat aantal explodeert.</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(N\)</th><th>16</th><th>32</th><th>64</th><th>128</th><th>256</th><th>512</th></tr></thead><tbody>
<tr><td>\(\tfrac12\binom N{N/2}\)</td><td>\(6.4\cdot10^3\)</td><td>\(3.0\cdot10^8\)</td><td>\(9.2\cdot10^{17}\)</td><td>\(1.2\cdot10^{37}\)</td><td>\(2.9\cdot10^{75}\)</td><td>\(2.4\cdot10^{152}\)</td></tr></tbody></table></div>
<p>Alles proberen gaat dus niet voor grote \(N\).</p>
<h2>De relaxatie</h2>
<p>Het probleem (8.7) is moeilijk omdat elke \(x_i\) enkel \(1\) of \(-1\) mag zijn. Daarom versoepelen we die eis. De \(x_i\) mogen nu elk reëel getal zijn, maar de lengte van \(x\) ligt vast. Een vector met enkel \(\pm1\) heeft \(\|x\|_2^2=1+1+\dots+1=N\), dus eisen we \(\|x\|_2^2=N\). Zo krijg je de <b>relaxatie</b></p>
$$\min_{x\in\mathbb R^N}\tfrac14x^TLx,\qquad\|x\|_2^2=N,\quad\mathbf 1^Tx=0. \tag{8.8}$$
<p>Elke partitievector voldoet ook aan de voorwaarden van (8.8). Maar (8.8) laat meer vectoren toe, zoals \((1.3,\ 0.5,\ {-}0.5,\ {-}1.3)\). Het minimum van (8.8) is dus nooit groter dan het minimum van (8.7).</p>
<p>Een klein voorbeeld maakt dat concreet. Het pad van vier knopen heeft drie gebalanceerde partities. Ze knippen 1, 2 of 3 bogen door. De relaxatie vindt een vector die nog lager uitkomt.</p>
<div class="pr-case pr-plain pr-big"><figure class="pr-fig">${drawGraph({
        pos: [
          [0.05, 0.5],
          [0.35, 0.5],
          [0.65, 0.5],
          [0.95, 0.5],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
        ],
        w: 220,
        h: 90,
        r: (i) => 8 + 6 * [1.307, 0.541, 0.541, 1.307][i],
        fill: (i) => (i < 2 ? "var(--accent)" : "var(--warm)"),
        aria: "pad van vier knopen",
      })}<figcaption class="pr-leg">grootte volgt \(|x_i|\) van de relaxatie</figcaption></figure><div class="pr-txt pr-mid">
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(x\)</th><th>\(\tfrac14x^TLx\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\((1,1,-1,-1)\)</td><td>\(1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\((1,-1,-1,1)\)</td><td>\(2\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\((1,-1,1,-1)\)</td><td>\(3\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">relaxatie \(\approx(1.31,\ 0.54,\ {-}0.54,\ {-}1.31)\)</td><td>\(2-\sqrt2\approx0.586\)</td></tr></tbody></table></div></div></div>
<p>Die vector is geen partitie, want zijn elementen zijn geen \(\pm1\). Toch wijst hij de beste partitie al aan. De twee linkse knopen zijn positief en de twee rechtse negatief. Splits je volgens het teken, dan krijg je \((1,1,-1,-1)\), de partitie met maar één doorgeknipte boog.</p>
<p>Hoe vind je die vector in het algemeen? Schrijf \(x\) als combinatie van de eigenvectoren van \(L\), dus \(x=c_1v_1+\dots+c_Nv_N\). Omdat de \(v_i\) orthonormaal zijn, is</p>
$$\tfrac14x^TLx=\tfrac14\left(\lambda_1c_1^2+\dots+\lambda_Nc_N^2\right),\qquad\|x\|_2^2=c_1^2+\dots+c_N^2=N.$$
<p>Je verdeelt dus een totaal gewicht \(N\) over de eigenvectoren, en elke eenheid gewicht op \(v_i\) kost \(\tfrac14\lambda_i\). De goedkoopste is \(v_N\), want \(\lambda_N=0\). Maar \(v_N\) is evenredig met \(\mathbf 1\) en is dus verboden door \(\mathbf 1^Tx=0\). De goedkoopste eigenvector die overblijft, is \(v_{N-1}\). Dat zegt de volgende stelling.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        " 8.3.4",
        tex`<p>Veronderstel dat \(\lambda_{N-1}\lt\lambda_{N-2}\). Dan is het minimum van (8.8) gelijk aan \(\tfrac14N\lambda_{N-1}\), en het wordt bereikt door \(v_{N-1}\), de eigenvector van \(L\) bij de eigenwaarde \(\lambda_{N-1}\).</p>`,
      ),
    );
    add(
      root,
      P(tex`<p><b>Idee van het bewijs.</b> Schrijf \(x\) in de orthonormale basis van eigenvectoren. De doelfunctie wordt dan een gewogen som van kwadraten, met de eigenwaarden als gewichten. De beperking \(\mathbf 1^Tx=0\) verbiedt de goedkoopste eigenvector \(v_N\). Leg dus al het gewicht op de volgende, \(v_{N-1}\).</p>
<p>Omdat \(L\) symmetrisch is, heeft ze een eigenwaardenontbinding \(L=V\operatorname{diag}(\lambda_1,\dots,\lambda_N)V^T\), met \(V=[v_1\ \cdots\ v_N]\) orthogonaal. Omdat \(\lambda_N=0\) en wegens Stelling 8.3.3 is \(v_N\) evenredig met \(\mathbf 1\), zodat \(\mathbf 1^Tx=0\) hetzelfde zegt als \(v_N^Tx=0\).</p>
<p>Substitueer \(x=Vy\). Een orthogonale transformatie bewaart de 2-norm, en \(v_N^Tx=v_N^TVy=y_N\). Zo wordt (8.8)</p>
$$\min_{y\in\mathbb R^N}\tfrac14\sum_{i=1}^N\lambda_iy_i^2,\qquad\|y\|_2^2=N,\quad y_N=0.$$
<p>Het minimum bereik je door al het gewicht aan \(y_{N-1}\) te geven, want \(\lambda_{N-1}\) is de kleinste toegelaten eigenwaarde. Dus is \(y=[0\ \cdots\ 0\ \sqrt N\ 0]^T\), het minimum is \(\tfrac14\lambda_{N-1}N\), en \(x=\sqrt N\,v_{N-1}\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Het algoritme</h2>
<p>Voor Voorbeeld 8.4 is de oplossing van (8.8) gelijk aan</p>
$$\begin{aligned}x=\sqrt{10}\,v_9\approx(&1.13,\ 0.63,\ {-}0.66,\ {-}0.92,\ {-}1.48,\\&{-}1.38,\ {-}0.20,\ 0.61,\ 1.13,\ 1.13)^T,\end{aligned}$$
<p>met minimum \(\tfrac{10}4\lambda_9\approx1.128\). Die vector ligt op de bol en voldoet aan \(\mathbf 1^Tx=0\), maar zijn elementen zijn geen \(\pm1\). Het minimum is ook geen geheel getal, en dus geen echt aantal bogen.</p>
<p>Door de relaxatie gaat het binaire karakter van \(x\) verloren, want de elementen van \(v_{N-1}\) zijn in het algemeen niet even groot. Daarom maken we de partitie op basis van het teken van die elementen. Het algoritme heeft twee stappen.</p>
<ol><li>Bereken de eigenvector \(v_{N-1}\) bij de <b>tweede-kleinste</b> eigenwaarde van \(L\).</li>
<li>Partitioneer de graaf volgens het <b>teken</b> van de elementen van \(v_{N-1}\).</li></ol>
<p>Voor de typisch grote, ijle en symmetrische matrix \(L\) is het algoritme van Lanczos uit §9.1.3.5 aangewezen.</p>
<p><b>Opmerking 8.2.</b> Omdat (8.8) minder beperkingen heeft dan (8.7), is het minimum van (8.8) kleiner dan of gelijk aan dat van (8.7). Het minimale aantal bogen dat je bij een gebalanceerde partitie moet doorknippen, is dus minstens \(\tfrac N4\lambda_{N-1}\). De eigenwaarde \(\lambda_{N-1}\) heet de <b>algebraïsche connectiviteit</b> van \(G\), en \(v_{N-1}\) de <b>Fiedler-vector</b>.</p>
<p>Voor Voorbeeld 8.4 zijn de drie kleinste eigenwaarden van \(L\) gelijk aan \(\lambda_{10}=0\), \(\lambda_9=0.45112801\) en \(\lambda_8=1.22935459\). De tekens van de Fiedler-vector \(v_9\) verdelen de knopen in twee groepen van vijf.</p>
<div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, X84, { w: 240, h: 180 })}<div class="pr-txt pr-mid">
$$v_9=\begin{bmatrix}0.35792561\\0.19777282\\-0.20707804\\-0.28943830\\-0.46846236\\-0.43614992\\-0.06220078\\0.19309724\\0.35660813\\0.35792561\end{bmatrix}$$</div></div>
<p>Zo krijg je \(K_1=\{1,2,8,9,10\}\) en \(K_2=\{3,4,5,6,7\}\), en enkel de bogen \(2-3\) en \(7-8\) worden doorgeknipt. De ondergrens is \(\tfrac{10}4\lambda_9=1.12782004\), en omdat het aantal bogen een geheel getal is, moet je minstens twee bogen doorknippen. De berekende partitie haalt die ondergrens en is dus optimaal.</p>
<p>Hieronder staan nog enkele kleine voorbeelden, telkens met de Fiedler-vector en de snede die hij oplevert.</p>
${paItem(
  "a. Een pad van vier knopen",
  paFig(
    [
      [0.05, 0.5],
      [0.35, 0.5],
      [0.65, 0.5],
      [0.95, 0.5],
    ],
    [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    [1, 1, -1, -1],
  ),
  tex`$$\begin{aligned}\lambda_3&=2-\sqrt2\approx0.586\\v_3&\approx(0.653,\ 0.271,\ -0.271,\ -0.653)\\\#(B_x)&=1\ge\lceil\tfrac44\lambda_3\rceil=1\end{aligned}$$`,
)}
${paItem(
  "b. Twee driehoeken met een brug",
  paFig(
    [
      [0.05, 0.12],
      [0.05, 0.88],
      [0.35, 0.5],
      [0.65, 0.5],
      [0.95, 0.12],
      [0.95, 0.88],
    ],
    [
      [0, 1],
      [1, 2],
      [0, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [3, 5],
    ],
    [1, 1, 1, -1, -1, -1],
  ),
  tex`$$\begin{aligned}\lambda_5&\approx0.438\\v_5&\approx(0.465,\ 0.465,\ 0.261,\ -0.261,\ -0.465,\ -0.465)\\\#(B_x)&=1\ge\lceil\tfrac64\lambda_5\rceil=1\end{aligned}$$`,
)}
<p>In beide gevallen knipt het teken van de Fiedler-vector precies één boog door, en dat is het minimum. Bij de twee driehoeken hebben de brugknopen 3 en 4 de kleinste componenten, omdat ze tussen de twee groepen in liggen.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, knippen volgens de Fiedler-vector</h2>
<p><b>De vraag.</b> Sorteer de knopen van de graaf hierboven volgens hun waarde in de eigenvector bij \(\lambda_{N-1}\). Zet de \(k\) kleinste in \(K_1\) en de rest in \(K_2\). Welke \(k\) geeft twee even grote delen met zo weinig mogelijk doorgeknipte bogen?</p>
<p><b>Wat je ziet.</b> Links de graaf. Blauw is \(K_1\), oranje is \(K_2\), en de doorgeknipte bogen zijn rood gestreept. Rechts de waarden \(x_i\) van de eigenvector, gesorteerd van klein naar groot. De zin eronder telt de doorgeknipte bogen.</p>
<p><b>Probeer dit.</b> Schuif \(k\) en tel telkens de rode bogen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const L = laplacian(adjFromEdges(G84.n, G84.E)), { V } = jacobiEig(L), n = G84.n;
      const f = V.map((r) => r[1]), s0 = f[0] < 0 ? 1 : -1, fx = f.map((v) => s0 * v);
      const order = fx.map((_, i) => i).sort((a, b) => fx[a] - fx[b]);
      const cutOf = (k) => { const S = new Set(order.slice(0, k)); return G84.E.filter(([i, j]) => S.has(i) !== S.has(j)).length; };
      let best = 99;
      for (let m = 0; m < 1 << n; m++) {
        let cnt = 0;
        for (let i = 0; i < n; i++) cnt += (m >> i) & 1;
        if (cnt === n / 2) best = Math.min(best, G84.E.filter(([i, j]) => ((m >> i) & 1) !== ((m >> j) & 1)).length);
      }
      const draw = (k) => {
        const S = new Set(order.slice(0, k)), x = Array.from({ length: n }, (_, i) => (S.has(i) ? 1 : -1)), cut = cutOf(k), ok = k === n / 2;
        const W = 300, H = 150, bw = (W - 20) / n, mx = Math.max(...fx.map(Math.abs));
        let sv = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="gesorteerde waarden van de eigenvector"><line x1="10" x2="${W - 10}" y1="${H / 2}" y2="${H / 2}" style="stroke:var(--muted)"/>`;
        order.forEach((i, r) => {
          const v = fx[i], h = ((H / 2 - 18) * Math.abs(v)) / mx, xx = 10 + r * bw;
          sv += `<rect x="${(xx + 3).toFixed(1)}" y="${(v > 0 ? H / 2 - h : H / 2).toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${h.toFixed(1)}" style="fill:${S.has(i) ? "var(--accent)" : "var(--warm)"}"/>` +
            `<text x="${(xx + bw / 2).toFixed(1)}" y="${(v > 0 ? H / 2 + 13 : H / 2 - 5).toFixed(1)}" text-anchor="middle" style="font-size:11px;fill:var(--ink)">${i + 1}</text>`;
        });
        sv += `<line x1="${(10 + k * bw).toFixed(1)}" x2="${(10 + k * bw).toFixed(1)}" y1="6" y2="${H - 6}" style="stroke:var(--hot);stroke-width:1.5;stroke-dasharray:4 3"/></svg>`;
        out.innerHTML =
          `<div class="split"><div>${paFig(G84.pos, G84.E, x, { w: 240, h: 170 }).replace(/\\\(K_(\d)\\\)/g, (_, d) => 'K' + '₀₁₂'[d])}</div><div>${sv}</div></div>` +
          DEMO.note(
            ok
              ? `Gevonden. Met k = 5 zijn beide delen even groot, en worden maar ${cut} bogen doorgeknipt. Geen enkele verdeling in 5 + 5 doet beter, want het minimum is ${best}.`
              : `Met k = ${k} krijgt K₁ ${k} knopen en K₂ ${n - k}. Er worden ${cut} bogen doorgeknipt.${cut <= best ? " Weinig bogen, maar de delen zijn niet even groot." : ""}`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "k knopen in K₁", min: 1, max: n - 1, step: 1, value: 2 }, draw);
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, n / 2));
      draw(2);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Met \(k=5\) knip je maar 2 bogen door. Met een computer kan je alle \(\tbinom{10}{5}/2=126\) verdelingen in twee groepen van 5 nagaan, en 2 is ook het minimum. De relaxatie geeft hier dus de beste verdeling, zonder al die gevallen te proberen. Knopen met een waarde dicht bij nul, zoals knoop 7, liggen op de grens tussen de twee groepen. Voor een grote graaf is nagaan van alle verdelingen onmogelijk, en is de eigenvector de praktische weg.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een geconnecteerde graaf met N = 12 heeft λ_{N−1} = 0.9. Wat weet je over elke gebalanceerde snede?",
      opts: [
        "Ze breekt minstens 3 bogen",
        "Ze breekt hoogstens 3 bogen",
        "Ze breekt precies 3 bogen",
      ],
      correct: 0,
      why: "N λ_{N−1}/4 = 12 · 0.9/4 = 2.7 is een ondergrens voor (8.7), naar boven afgerond 3. Het is geen bovengrens, want de spectrale snede kan meer bogen breken.",
    });
  },
});
