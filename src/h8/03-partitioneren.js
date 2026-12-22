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
      tex`<div class="prose"><h2>De graaf-Laplaciaan</h2>
<p>Splits een graaf met een even aantal knopen in twee even grote delen, en knip daarbij zo weinig mogelijk bogen door. Dat kan met eigenwaarden, zoals bij veel problemen rond grafen en clusters.</p><p>Neem een enkelvoudige graaf \(G\) met een even aantal knopen \(N\). Zijn verbindingsmatrix is \(A\). De verzameling knopen noemen we \(K\) en de verzameling bogen \(B\).</p>
$$\begin{aligned}K&=\{1,\dots,N\}\\B&=\{(i,j)\in K\times K\mid i\lt j,\ i\text{ is verbonden met }j\}\end{aligned}$$
<p>De voorwaarde \(i\lt j\) vermijdt dubbels. De graad \(g(i)\) is het aantal bogen vanuit knoop \(i\). De <b>graaf-Laplaciaan</b> \(L\) is dan</p>$$L_{ij}=\begin{cases}-1&\text{als }(i,j)\in B\text{ of }(j,i)\in B,\\g(i)&\text{als }i=j,\\0&\text{anders.}\end{cases}$$
<p>Er geldt dus \(L=D-A\), met \(D=\operatorname{diag}(g(1),\dots,g(N))\).</p>
<h3>Voorbeeld 8.4</h3></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een graaf met tien knopen.</p><div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, null, { w: 240, h: 180 })}<div class="pr-txt pr-mid">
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
<p>Hoe kleiner \(\lambda_{N-1}\), hoe dichter de graaf bij twee losse stukken ligt, en hoe makkelijker je hem in twee deelt. Dat maken we nu precies.</p><h2>Een partitie als vector</h2>
<p>Verdeel de knopen in twee disjuncte delen \(K_1\) en \(K_2\), met \(K_1\cup K_2=K\). Schrijf dat als een vector \(x\) met één element per knoop.</p>$$x_i=\begin{cases}1,&i\in K_1,\\-1,&i\in K_2.\end{cases}$$
<p>De doorgeknipte bogen noemen we \(B_x\subseteq B\). Twee even grote delen betekent evenveel \(+1\) als \(-1\), dus \(\mathbf 1^Tx=0\).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> In Voorbeeld 8.4: \(K_1=\{1,2,3,4,5\}\) en \(K_2=\{6,7,8,9,10\}\). De rode bogen worden doorgeknipt.</p><div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, [1, 1, 1, 1, 1, -1, -1, -1, -1, -1], { w: 240, h: 180 })}<div class="pr-txt pr-mid">
$$\begin{aligned}x&=(1,1,1,1,1,-1,-1,-1,-1,-1)^T\\\mathbf 1^Tx&=5-5=0\\\#(B_x)&=7\end{aligned}$$</div></div>
<p><b>Besluit.</b> De partitie is gebalanceerd, maar knipt zeven bogen door. Dat kan beter.</p></div><div class="prose">
<h3>Doorgeknipte bogen tellen</h3>
<p>Schrijf \(x^TLx=x^TDx-x^TAx\) uit per boog.</p><p><b>Het stuk met \(D\).</b> Een boog \((i,j)\) verhoogt de graad van \(i\) en van \(j\) met 1. Elke boog levert dus \(x_i^2+x_j^2\).</p>$$x^TDx=\sum_{k=1}^Ng(k)\,x_k^2=\sum_{(i,j)\in B}\bigl(x_i^2+x_j^2\bigr)$$
<p><b>Het stuk met \(A\).</b> Een boog staat twee keer in \(A\), op \((i,j)\) en op \((j,i)\). Hij levert dus twee keer \(x_ix_j\).</p>$$x^TAx=\sum_{i=1}^N\sum_{j=1}^NA_{ij}x_ix_j=\sum_{(i,j)\in B}2x_ix_j$$
<p><b>Het verschil</b> is een kwadraat per boog.</p>
$$x^TLx=\sum_{(i,j)\in B}\bigl(x_i^2-2x_ix_j+x_j^2\bigr)=\sum_{(i,j)\in B}(x_i-x_j)^2$$
<p>Voor een partitievector zijn er maar twee gevallen.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">boog \((i,j)\)</th><th>\(x_i-x_j\)</th><th>\((x_i-x_j)^2\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">binnen \(K_1\) of binnen \(K_2\)</td><td>\(0\)</td><td>\(0\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">tussen \(K_1\) en \(K_2\)</td><td>\(\pm2\)</td><td>\(4\)</td></tr></tbody></table></div>
<p>Enkel de doorgeknipte bogen tellen dus mee, elk met 4, zodat \(\tfrac14x^TLx=\#(B_x)\). De cursus schrijft dezelfde berekening met \((x_i-x_j)^2=2(-x_ix_j+x_i^2)\), want \(x_i^2=x_j^2=1\), en komt zo tot hetzelfde resultaat.</p>
$$\begin{aligned}\tfrac14x^TLx&=\tfrac14\sum_{i=1}^N\sum_{j=1}^NL_{ij}x_ix_j=\tfrac12\sum_{(i,j)\in B}\bigl(-x_ix_j+x_i^2\bigr)\\&=\tfrac12\sum_{(i,j)\in B_x}\bigl(-x_ix_j+x_i^2\bigr)=\tfrac12\sum_{(i,j)\in B_x}2=\#(B_x).\end{aligned}$$
<p>Voor de partitie hierboven geeft dat \(\tfrac14x^TLx=7\), precies het aantal rode bogen.</p>
<p>De beste gebalanceerde partitie is dus de oplossing van</p>
$$\min_{x\in\{-1,1\}^N}\tfrac14x^TLx,\qquad\mathbf 1^Tx=0. \tag{8.7}$$
<p>Het moeilijke is de eis \(x\in\{-1,1\}^N\), die het probleem discreet maakt. Er zijn \(\tfrac12\binom N{N/2}\) manieren om \(N\) knopen in twee even grote groepen te verdelen, en dat aantal explodeert.</p>
<div class="scroll-x"><table class="data" style="width:auto;min-width:0"><thead><tr><th>aantal knopen \(N\)</th><th>aantal verdelingen \(\tfrac12\binom N{N/2}\)</th></tr></thead><tbody>
<tr><td>16</td><td>\(6.4\cdot10^3\)</td></tr>
<tr><td>32</td><td>\(3.0\cdot10^8\)</td></tr>
<tr><td>64</td><td>\(9.2\cdot10^{17}\)</td></tr>
<tr><td>128</td><td>\(1.2\cdot10^{37}\)</td></tr>
<tr><td>256</td><td>\(2.9\cdot10^{75}\)</td></tr>
<tr><td>512</td><td>\(2.4\cdot10^{152}\)</td></tr></tbody></table></div>
<p>Alles proberen gaat dus niet voor grote \(N\).</p>
<h2>De relaxatie</h2>
<p>Versoepel de eis dat elke \(x_i\) gelijk is aan \(1\) of \(-1\). De \(x_i\) mogen nu elk reëel getal zijn, maar de lengte van \(x\) ligt vast. Een vector met enkel \(\pm1\) heeft \(\|x\|_2^2=1+1+\dots+1=N\), dus eis dat. Zo krijg je de <b>relaxatie</b></p>$$\min_{x\in\mathbb R^N}\tfrac14x^TLx,\qquad\|x\|_2^2=N,\quad\mathbf 1^Tx=0. \tag{8.8}$$
<p>Elke partitievector is hier ook toegelaten, naast veel andere vectoren. Het minimum van (8.8) is dus nooit groter dan dat van (8.7).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het pad van vier knopen. Vergelijk de drie gebalanceerde partities met de relaxatie.</p><div class="pr-case pr-plain pr-big pr-onder"><figure class="pr-fig">${drawGraph({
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
      })}</figure><div class="pr-txt pr-mid">
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit"></th><th style="text-align:left;font-family:inherit">\(x\)</th><th>\(\tfrac14x^TLx\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">partitie</td><td style="text-align:left;font-family:inherit">\((1,\ 1,\ -1,\ -1)\)</td><td>\(1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">partitie</td><td style="text-align:left;font-family:inherit">\((1,\ -1,\ -1,\ 1)\)</td><td>\(2\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">partitie</td><td style="text-align:left;font-family:inherit">\((1,\ -1,\ 1,\ -1)\)</td><td>\(3\)</td></tr>
<tr class="new"><td style="text-align:left;font-family:inherit">relaxatie</td><td style="text-align:left;font-family:inherit">\((1.31,\ 0.54,\ {-}0.54,\ {-}1.31)\)</td><td>\(2-\sqrt2\approx0.586\)</td></tr></tbody></table></div></div></div>
<p><b>Besluit.</b> De relaxatie komt lager uit, maar haar vector is geen partitie. Toch wijst hij de beste al aan. Splits volgens het teken, en je krijgt \((1,1,-1,-1)\), met maar één doorgeknipte boog.</p></div><div class="prose">
<p>Hoe vind je die vector in het algemeen? Het is de eigenvector bij de tweede kleinste eigenwaarde van \(L\).</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        " 8.3.4",
        tex`<p>Veronderstel dat <span class="term" tabindex="0" role="button" aria-label="uitleg bij de strikte ongelijkheid">\(\lambda_{N-1}\lt\lambda_{N-2}\)<span class="tip" hidden>De strikte ongelijkheid zorgt ervoor dat er één unieke optimale eigenrichting bestaat. Bij gelijke eigenwaarden zijn er meerdere optimale richtingen, waardoor de Fiedler-vector en de daaruit afgeleide partitie niet noodzakelijk uniek zijn.</span></span>. Dan is het minimum van (8.8) gelijk aan \(\tfrac14N\lambda_{N-1}\), en het wordt bereikt door \(v_{N-1}\), de eigenvector van \(L\) bij de eigenwaarde \(\lambda_{N-1}\).</p>`,
      ),
    );
    add(
      root,
      P(tex`<p>Omdat \(L\) symmetrisch is, heeft ze een eigenwaardenontbinding \(L=V\operatorname{diag}(\lambda_1,\dots,\lambda_N)V^T\), met \(V=[v_1\ \cdots\ v_N]\) orthogonaal. Omdat \(\lambda_N=0\) en wegens Stelling 8.3.3 is <span class="term" tabindex="0" role="button" aria-label="uitleg: evenredig met 1">\(v_N\) evenredig met \(\mathbf 1\)<span class="tip" hidden>$$v_N\propto\mathbf 1$$</span></span>, zodat \(\mathbf 1^Tx=0\) hetzelfde zegt als \(v_N^Tx=0\).</p>
<p>Substitueer \(x=Vy\). Een orthogonale transformatie bewaart de 2-norm, en \(v_N^Tx=v_N^TVy=y_N\). Zo wordt (8.8)</p>
$$\min_{y\in\mathbb R^N}\tfrac14\sum_{i=1}^N\lambda_iy_i^2,\qquad\|y\|_2^2=N,\quad y_N=0.$$
<p>Het minimum bereik je door al het gewicht aan \(y_{N-1}\) te geven, want \(\lambda_{N-1}\) is de kleinste toegelaten eigenwaarde. Dus is \(y=[0\ \cdots\ 0\ \sqrt N\ 0]^T\), het minimum is \(\tfrac14\lambda_{N-1}N\), en \(x=\sqrt N\,v_{N-1}\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Het algoritme</h2>
<p>Voor Voorbeeld 8.4 is de oplossing van (8.8) gelijk aan</p>
$$\begin{aligned}x=\sqrt{10}\,v_9\approx(&1.13,\ 0.63,\ {-}0.65,\ {-}0.92,\ {-}1.48,\\&{-}1.38,\ {-}0.20,\ 0.61,\ 1.13,\ 1.13)^T,\end{aligned}$$
<p>met minimum \(\tfrac{10}4\lambda_9\approx1.128\). Dat is geen partitie, want de elementen zijn geen \(\pm1\). Daarom kijken we enkel naar het teken. Het algoritme heeft twee stappen.</p><ol><li>Bereken de eigenvector \(v_{N-1}\) bij de <b>tweede-kleinste</b> eigenwaarde van \(L\).</li>
<li>Partitioneer de graaf volgens het <b>teken</b> van de elementen van \(v_{N-1}\).</li></ol>
<p>Voor de typisch grote, ijle en symmetrische matrix \(L\) is het algoritme van Lanczos uit §9.1.3.5 aangewezen.</p>
<p><b>Opmerking 8.2.</b> Het minimum van (8.8) is hoogstens dat van (8.7). Bij een gebalanceerde partitie moet je dus minstens \(\tfrac N4\lambda_{N-1}\) bogen doorknippen. De eigenwaarde \(\lambda_{N-1}\) heet de <b>algebraïsche connectiviteit</b> van \(G\), en \(v_{N-1}\) de <b>Fiedler-vector</b>.</p></div><div class="voorbeeld vb"><p><b>Gegeven.</b> Voorbeeld 8.4, met kleinste eigenwaarden \(\lambda_{10}=0\), \(\lambda_9=0.45112801\) en \(\lambda_8=1.22935459\). Zoek de beste partitie.</p>
<h4>1. De tekens van de Fiedler-vector \(v_9\)</h4><div class="pr-case pr-plain pr-big">${paFig(G84.pos, G84.E, X84, { w: 240, h: 180 })}<div class="pr-txt pr-mid">
$$v_9=\begin{bmatrix}0.35792561\\0.19777282\\-0.20707804\\-0.28943830\\-0.46846236\\-0.43614992\\-0.06220078\\0.19309724\\0.35660813\\0.35792561\end{bmatrix}$$</div></div>
<p>Zo krijg je \(K_1=\{1,2,8,9,10\}\) en \(K_2=\{3,4,5,6,7\}\). Enkel de bogen \(2-3\) en \(7-8\) worden doorgeknipt.</p>
<h4>2. Kan het beter?</h4>
<p>De ondergrens is \(\tfrac{10}4\lambda_9=1.12782004\). Het aantal bogen is een geheel getal, dus je moet er minstens twee doorknippen.</p>
<p><b>Besluit.</b> De partitie haalt de ondergrens en is dus optimaal.</p></div><div class="prose">
<h3>Twee kleine voorbeelden</h3><p>Hieronder, telkens met de Fiedler-vector en de snede die hij oplevert.</p>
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
<p>Het teken van de Fiedler-vector knipt telkens precies één boog door, en dat is het minimum. Bij de twee driehoeken hebben de brugknopen 3 en 4 de kleinste componenten, omdat ze tussen de groepen liggen.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een geconnecteerde graaf met N = 12 heeft λ<sub>N−1</sub> = 0.9. Wat weet je over elke gebalanceerde snede?",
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
