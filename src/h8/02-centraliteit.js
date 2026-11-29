/* =====================================================================
   Hoofdstuk 8 · stap 2: Meest centrale knoop (§8.2)
   ===================================================================== */
const G83 = { n: 8, E: [[0, 1], [0, 3], [1, 2], [1, 3], [2, 3], [2, 4], [4, 5], [4, 6], [4, 7]],
  pos: [[0.02, 0.5], [0.28, 0.05], [0.5, 0.5], [0.28, 0.95], [0.72, 0.5], [0.98, 0.08], [1.0, 0.5], [0.98, 0.92]] };

lessons.push({
  id: 'h8-centraliteit', title: 'Meest centrale knoop',
  lead: 'Het aantal buren zegt iets over hoe centraal een knoop is, maar niet alles. Tel je ook langere rondjes door het netwerk, met een kleiner gewicht, dan kom je bij de matrixexponentiële.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Lussen tellen</h2>
<p>We bekijken een <b>enkelvoudige graaf</b>: ongericht, hoogstens één boog tussen twee knopen, geen boog van een knoop naar zichzelf. De binaire verbindingsmatrix \(A\) (\(A_{ij}=1\) als \(i\) en \(j\) verbonden zijn) is dan symmetrisch met nullen op de diagonaal.</p>
<p>Een eerste maat is het aantal bogen vanuit knoop \(i\), de <b>graad</b>. Omdat \(A\) binair en symmetrisch is,</p>
$$\sum_{j=1}^NA_{ij}=\sum_{j=1}^NA_{ij}^2=\sum_{j=1}^NA_{ij}A_{ji}=(AA)_{ii}. \tag{8.5}$$
<p>De graad is dus ook het aantal <b>lussen van lengte 2</b> vanuit \(i\): naar een buur en terug. Een lus van lengte \(n\) is een rij knopen \((i,k_1,\dots,k_{n-1},i)\) waarin opeenvolgende knopen verbonden zijn.</p></div>`);
    add(root, B('stelling', ' 8.2.2', tex`<p>Het aantal lussen van lengte \(n\) dat start in knoop \(i\) is het diagonaalelement \((A^n)_{ii}\).</p>`));
    add(root, P(tex`<p>Met inductie: \((A^n)_{ij}\) telt de wandelingen van lengte \(n\) van \(i\) naar \(j\). Voor \(n=1\) is dat de definitie van \(A\). Een wandeling van lengte \(n+1\) van \(i\) naar \(j\) is een wandeling van lengte \(n\) naar een knoop \(k\), gevolgd door een boog \(k\to j\): het aantal is \(\sum_k(A^n)_{ik}A_{kj}=(A^{n+1})_{ij}\). Een lus is een wandeling met \(j=i\).</p>`));
    add(root, tex`<div class="prose"><h2>Centraliteit met de matrixexponentiële</h2>
<p>De graad zegt niet alles: een knoop met buren die zelf veel verbindingen hebben, ligt centraler dan een knoop met even veel buren die nergens anders mee verbonden zijn. Neem daarom ook langere lussen mee, met een kleiner gewicht naarmate ze langer zijn, bijvoorbeeld \(1/n!\):</p>
$$\frac1{2!}(A^2)_{ii}+\frac1{3!}(A^3)_{ii}+\dots+\frac1{n!}(A^n)_{ii}+\cdots$$
<p>De diagonaal van \(A\) is nul en enkel de onderlinge vergelijking telt, dus mogen we evengoed \(I+A\) toevoegen:</p>
$$\Bigl(I+\frac A{1!}+\frac{A^2}{2!}+\dots+\frac{A^n}{n!}+\cdots\Bigr)_{ii}=\bigl(e^A\bigr)_{ii}.$$</div>`);
    add(root, B('definitie', ' 8.2.1: centraliteit', tex`<p>De mate van centraliteit van knoop \(i\) is \((e^A)_{ii}\). De <b>meest centrale knoop</b> is die met de grootste centraliteit.</p>`));
    add(root, tex`<div class="prose"><h3>Berekenen</h3>
<p>Is \(A=X\Lambda X^{-1}\) een eigenwaardenontbinding, dan is \(A^n=X\Lambda^nX^{-1}\) en dus</p>
$$e^A=X\,\operatorname{diag}\bigl(e^{\lambda_1},\dots,e^{\lambda_N}\bigr)\,X^{-1}.$$
<p>\(A\) is symmetrisch, dus \(X\) kan orthogonaal gekozen worden en is</p>
$$(e^A)_{ii}=\sum_{k=1}^Ne^{\lambda_k}\,x_{ik}^2.$$
<p>De kern is dus een volledige eigenwaardenontbinding, bijvoorbeeld met het impliciet verschoven QR-algoritme van §9.2. De formule toont ook welke eigenvector de doorslag geeft: \(e^{\lambda_1}\) is de grootste term, dus knopen met een grote component in de dominante eigenvector \(x_1\) zijn centraal.</p></div>`);
    add(root, B('voorbeeld', ': twee knopen, exact', tex`<p><b>Gegeven.</b> Eén boog: \(A\) met rijen \((0,1)\) en \((1,0)\).</p>
<p>\(A^2=I\), dus \(A^{2k}=I\) en \(A^{2k+1}=A\). Splits de reeks in even en oneven termen:</p>
$$\begin{aligned}e^A&=\Bigl(1+\tfrac1{2!}+\tfrac1{4!}+\cdots\Bigr)I+\Bigl(1+\tfrac1{3!}+\cdots\Bigr)A\\&=\cosh(1)\,I+\sinh(1)\,A.\end{aligned}$$
<p><b>Besluit.</b> \(\operatorname{diag}(e^A)=(\cosh1,\cosh1)\) \(\approx(1.543,1.543)\): beide knopen even centraal, zoals verwacht.</p>`));
    add(root, B('voorbeeld', ': pad van drie knopen', tex`<p><b>Gegeven.</b> Pad \(1-2-3\): \(A\) met rijen \((0,1,0)\), \((1,0,1)\), \((0,1,0)\).</p>
<h4>1. Graad</h4>
<p>\(\operatorname{diag}(A^2)=(1,2,1)\): de graden.</p>
<h4>2. Eigenwaardenontbinding</h4>
<p>Eigenwaarden \(\sqrt2,0,-\sqrt2\) met genormeerde eigenvectoren \(\tfrac12(1,\sqrt2,1)\), \(\tfrac1{\sqrt2}(1,0,-1)\), \(\tfrac12(1,-\sqrt2,1)\).</p>
<h4>3. Diagonaal van e^A</h4>
<p>Knoop 2: \(\tfrac12e^{\sqrt2}+0+\tfrac12e^{-\sqrt2}\) \(=\cosh\sqrt2\approx2.178\).</p>
<p>Knoop 1 (en 3): \(\tfrac14e^{\sqrt2}+\tfrac12+\tfrac14e^{-\sqrt2}\) \(=\tfrac12(1+\cosh\sqrt2)\approx1.589\).</p>
<p><b>Besluit.</b> Het midden is het centraalst, zowel volgens de graad als volgens \(e^A\).</p>`));
    add(root, B('voorbeeld', ': ster met drie bladeren', tex`<p><b>Gegeven.</b> Centrum 1 verbonden met 2, 3, 4. \(\operatorname{diag}(A^2)=(3,1,1,1)\).</p>
<p>Eigenwaarden \(\pm\sqrt3\) (eigenvectoren \(\tfrac1{\sqrt6}(\pm\sqrt3,1,1,1)\)) en tweemaal 0 (vectoren met eerste component 0). Dus \((e^A)_{11}=\tfrac12e^{\sqrt3}+\tfrac12e^{-\sqrt3}\) \(=\cosh\sqrt3\approx2.915\) en \((e^A)_{22}=\tfrac16(e^{\sqrt3}+e^{-\sqrt3})+\tfrac23\) \(=\tfrac13\cosh\sqrt3+\tfrac23\approx1.638\).</p>
<p><b>Besluit.</b> Elke lus van een blad moet via het centrum; graad en \(e^A\) kiezen hier allebei het centrum.</p>`));
    add(root, B('voorbeeld', ' 8.3: graad en e^A zijn het oneens', tex`<p><b>Gegeven.</b> De graaf in de demo hieronder, met verbindingsmatrix</p>
$$A=\begin{bmatrix}0&1&0&1&0&0&0&0\\1&0&1&1&0&0&0&0\\0&1&0&1&1&0&0&0\\1&1&1&0&0&0&0&0\\0&0&1&0&0&1&1&1\\0&0&0&0&1&0&0&0\\0&0&0&0&1&0&0&0\\0&0&0&0&1&0&0&0\end{bmatrix}. \tag{8.6}$$
<h4>1. Graad</h4>
<p>\(\operatorname{diag}(A^2)=(2,3,3,3,4,1,1,1)\): knoop 5 heeft de meeste buren.</p>
<h4>2. e^A</h4>
$$\begin{aligned}\operatorname{diag}(e^A)=(&3.0279,\ 4.3403,\ 3.9914,\ 4.3403,\\&3.9126,\ 1.6945,\ 1.6945,\ 1.6945).\end{aligned}$$
<p><b>Besluit.</b> Knopen 2 en 4 zijn het centraalst, hoewel ze minder buren hebben dan knoop 5. Ze zitten in het dichte blok \(\{1,2,3,4\}\) vol driehoeken; de buren van knoop 5 zijn bladeren. De langere lussen geven de doorslag.</p>`));

    const d = ui.demo(root, 'Centraliteit', 'Van graad naar e^A, lus per lus',
      tex`De graaf van Voorbeeld 8.3. De score is de afgebroken reeks \(\bigl(\sum_{m=0}^{n}A^m/m!\bigr)_{ii}\): met \(n=2\) tel je enkel buren (\(1+\tfrac12\) graad), met grote \(n\) krijg je \((e^A)_{ii}\). De meest centrale knoop is rood.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let nt = 2, beta = 1;
    const A0 = adjFromEdges(G83.n, G83.E);
    const draw = () => {
      const A = A0.map(r => r.map(v => beta * v)), N = A.length;
      let Pm = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => +(i === j))), S = Pm.map(r => r.slice()), f = 1;
      for (let m = 1; m <= nt; m++) { Pm = LA.matmul(Pm, A); f *= m; S = S.map((r, i) => r.map((v, j) => v + Pm[i][j] / f)); }
      const sc = S.map((r, i) => r[i]), ex = funm(A, Math.exp).map((r, i) => r[i]), mx = Math.max(...sc);
      const top = sc.map((v, i) => i).filter(i => sc[i] > mx - 1e-9);
      out.innerHTML = `<div class="split"><div>${drawGraph({ pos: G83.pos, edges: G83.E, r: i => 9 + 9 * sc[i] / mx, fill: i => (top.includes(i) ? 'var(--hot)' : 'var(--accent)'), aria: 'graaf van Voorbeeld 8.3' })}</div>`
        + `<div>${bars(sc, { max: Math.max(...ex, ...sc), color: i => (top.includes(i) ? 'var(--hot)' : 'var(--accent)'), aria: 'centraliteit' })}<p class="caption">score per knoop (n = ${nt})</p></div></div>`
        + `<div class="readout"><span class="chip"><b>meest centraal</b>knoop ${top.map(i => i + 1).join(' en ')}</span><span class="chip"><b>diag e^(βA)</b>${ex.map(v => nl(v, 3)).join(', ')}</span></div>`;
    };
    ui.slider(c, { label: 'lussen tot lengte n', min: 2, max: 14, step: 1, value: 2 }, v => { nt = v; draw(); });
    ui.slider(c, { label: 'gewicht β', min: 0.1, max: 2, step: 0.05, value: 1, fmt: v => nl(v, 2) }, v => { beta = v; draw(); });
    draw();
    ui.info(d, 'Bij n = 2 wint knoop 5 (graad 4). Vanaf n = 3 tellen de driehoeken in {1, 2, 3, 4} mee, en knopen 2 en 4 nemen het over. De tweede schuif vervangt A door βA (dus e^{βA}): een kleine β weegt lange lussen minder, en onder β ≈ 0.67 wint knoop 5 weer (zet n hoog). De definitie van centraliteit hangt dus af van een keuze.');
    ui.quiz(root, { q: 'Wat telt (A³)ᵢᵢ in een enkelvoudige graaf?',
      opts: ['Het aantal buren van i', 'Twee keer het aantal driehoeken door i', 'Het aantal knopen op afstand 3'], correct: 1,
      why: 'Een lus van lengte 3 vanuit i is i → j → k → i: een driehoek. Elke driehoek kan je in twee richtingen doorlopen, dus (A³)ᵢᵢ = 2 × het aantal driehoeken door i.' });
  },
  kern: [
    tex`Graad \(=\sum_jA_{ij}=(A^2)_{ii}\) (8.5); \((A^n)_{ii}\) = aantal lussen van lengte \(n\) (Stelling 8.2.2).`,
    tex`Centraliteit \((e^A)_{ii}\): alle lussen, lengte \(n\) gewogen met \(1/n!\) (Definitie 8.2.1).`,
    tex`\(e^A=X\operatorname{diag}(e^{\lambda_k})X^{T}\); voor symmetrische \(A\): \((e^A)_{ii}=\sum_ke^{\lambda_k}x_{ik}^2\).`,
    tex`Meest centraal hoeft niet de knoop met de meeste buren te zijn (Voorbeeld 8.3).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Pad \(1-2-3-4\). Bereken \(\operatorname{diag}(A^2)\) en \(\operatorname{diag}(A^3)\). Argumenteer zonder \(e^A\) uit te rekenen waarom de middelste knopen centraler zijn.</p>`,
      a: tex`<p>\(\operatorname{diag}(A^2)=(1,2,2,1)\); \(\operatorname{diag}(A^3)=0\) (geen driehoeken; een pad is bipartiet, dus alle oneven lussen zijn 0). \(\operatorname{diag}(A^4)=(2,5,5,2)\): vanuit 2 kan je 1-2-1-2, 2-3-2-3, 1-2-3-2 enzovoort. Elke even macht geeft de middelste knopen meer lussen, dus ook de gewogen som.</p>` },
    { t: 'reken', q: tex`<p>Driehoek (drie knopen, alle drie verbonden). Bereken \(\operatorname{diag}(e^A)\). Tip: \(A=\mathbf 1\mathbf 1^T-I\).</p>`,
      a: tex`<p>Eigenwaarden 2 (eigenvector \(\mathbf 1/\sqrt3\)) en \(-1\) (tweemaal). \((e^A)_{ii}=\tfrac13e^2+\tfrac23e^{-1}\) \(\approx2.463+0.245=2.708\) voor elke knoop.</p>` },
    { t: 'begrip', q: tex`<p>Waarom mag je \(I+A\) toevoegen aan de reeks zonder de ranking te veranderen?</p>`,
      a: tex`<p>\(I\) telt 1 bij elk diagonaalelement op, en \(A\) heeft een nuldiagonaal. Beide verschuiven alle knopen evenveel, dus de volgorde blijft. Met \(I+A\) erbij is de som precies \(e^A\), waarvoor er goede algoritmen zijn.</p>` },
    { t: 'examen', q: tex`<p>Definieer de centraliteit van een knoop met de matrixexponentiële, motiveer de definitie, en leg uit hoe je ze berekent.</p>`,
      a: tex`<p>\((A^n)_{ii}\) telt lussen van lengte \(n\) vanuit \(i\) (Stelling 8.2.2). De graad is \((A^2)_{ii}\), maar langere lussen zeggen ook iets over hoe ingebed een knoop is; ze krijgen een kleiner gewicht \(1/n!\). Met \(I+A\) erbij (verandert de ranking niet) is dat \((e^A)_{ii}\). Berekenen: eigenwaardenontbinding \(A=X\Lambda X^T\) (symmetrisch, QR-algoritme), dan \((e^A)_{ii}=\sum_ke^{\lambda_k}x_{ik}^2\). Vergelijk de diagonaalelementen.</p>` },
  ],
});
