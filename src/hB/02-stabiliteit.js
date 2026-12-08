/* =====================================================================
   Bijlage B · stap 2: Stabiliteit (§B.2)
   ===================================================================== */
const f32 = Math.fround, U32 = 2 ** -24;
/* achterwaartse substitutie; rnd = afronding na elke bewerking */
function backsub(R, b, rnd = v => v) {
  const m = b.length, x = new Array(m).fill(0);
  for (let i = m - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < m; j++) s = rnd(s - rnd(R[i][j] * x[j]));
    x[i] = rnd(s / R[i][i]);
  }
  return x;
}
const nrm = v => Math.hypot(...v);
const matvec = (R, x) => R.map(r => r.reduce((s, v, j) => s + v * x[j], 0));
/* gewijzigde Gram–Schmidt: kolommen van M → Q (kolomlijst) en R */
function mgs(M) {
  const m = M.length, C = M[0].map((_, j) => M.map(r => r[j])), Q = [], R = Array.from({ length: m }, () => new Array(m).fill(0));
  for (let j = 0; j < m; j++) {
    let v = C[j].slice();
    for (let i = 0; i < j; i++) { const h = Q[i].reduce((s, q, k) => s + q * v[k], 0); R[i][j] = h; v = v.map((t, k) => t - h * Q[i][k]); }
    const n = nrm(v); R[j][j] = n; Q.push(v.map(t => t / n));
  }
  return { Q, R };
}
/* A = U Σ Vᵀ met singuliere waarden 1 … 10^−s (dus ‖A‖₂ = 1, κ = 10^s), en R uit de QR van A (zelfde κ) */
function testMat(m, s, r) {
  const G = () => Array.from({ length: m }, () => Array.from({ length: m }, () => gauss(r)));
  const U = mgs(G()).Q, V = mgs(G()).Q, sig = Array.from({ length: m }, (_, i) => 10 ** (-s * i / Math.max(1, m - 1)));
  const A = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => sig.reduce((t, sg, k) => t + U[k][i] * sg * V[k][j], 0)));
  return { A: A.map(row => row.map(f32)), R: mgs(A).R.map(row => row.map(f32)) };
}
/* Gauss-eliminatie met rijpivotering; rnd = afronding na elke bewerking */
function gepp(A0, b0, rnd = v => v) {
  const m = b0.length, A = A0.map(r => r.slice()), b = b0.slice();
  for (let k = 0; k < m; k++) {
    let p = k; for (let i = k + 1; i < m; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    [A[k], A[p]] = [A[p], A[k]]; [b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < m; i++) { const l = rnd(A[i][k] / A[k][k]); for (let j = k; j < m; j++) A[i][j] = rnd(A[i][j] - rnd(l * A[k][j])); b[i] = rnd(b[i] - rnd(l * b[k])); }
  }
  return backsub(A, b, rnd);
}

lessons.push({
  id: 'hB-stabiliteit', title: 'Stabiliteit van een algoritme',
  lead: 'Wanneer is een algoritme goed? Een achterwaarts stabiel algoritme geeft het exacte antwoord voor gegevens die vlak naast de jouwe liggen. De fout op het antwoord is dan ongeveer het conditiegetal maal de machineprecisie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een computer rekent met een beperkt aantal cijfers. Na elke bewerking wordt het resultaat afgerond. Een algoritme berekent daardoor niet precies \(f(x)\), maar iets dat er dicht bij ligt. Stabiliteit gaat over de vraag of die afrondingsfouten onschuldig blijven.</p>
<p>De eerste wens is dat het antwoord bijna exact is. Dat heet voorwaartse stabiliteit. Die wens is vaak te streng. Bij een slecht geconditioneerd probleem lukt dat geen enkel algoritme. Daarom stelt men een bescheidener eis. Het berekende antwoord moet het <b>exacte</b> antwoord zijn voor gegevens die heel licht gewijzigd zijn. Dat heet achterwaartse stabiliteit.</p>
<p>Achterwaartse stabiliteit en conditie samen vertellen dan hoe goed het antwoord is. Het algoritme maakt een fout van de orde van de machineprecisie op de gegevens. Het probleem versterkt die fout met het conditiegetal. Kort gezegd is de voorwaartse fout ongeveer de conditie maal de achterwaartse fout.</p>

<h2>Voorwaartse stabiliteit</h2>
<p>We bekijken opnieuw een probleem dat een gegeven \(x\in X\) afbeeldt op een resultaat \(f(x)\in Y\). Om \(f(x)\) te berekenen gebruiken we een algoritme met invoer \(x\). Door de fouten die het algoritme maakt, modelleren we het als een andere functie \(\tilde f\). Die beeldt \(x\) af op de uitvoer \(\tilde f(x)\).</p>
<p>We rekenen in eindige precisie, met een bewegende-kommavoorstelling. Die heeft een machineprecisie \(\epsilon_{\mathrm{mach}}\) en een verzameling voorstelbare reële getallen \(\mathcal O_{\mathrm{real}}\). In dubbele precisie is \(\epsilon_{\mathrm{mach}}\approx2.2\cdot10^{-16}\). Elke elementaire bewerking geeft dan het exacte resultaat maal \((1+\epsilon)\), met \(|\epsilon|\le\epsilon_{\mathrm{mach}}\).</p>
<p>De nauwkeurigheid van het algoritme meet je met de relatieve fout op het resultaat. Die heet de <b>voorwaartse fout</b>.</p></div>`);
    add(root, B('definitie', 'B.2.1', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>(voorwaarts) stabiel</b> als voor alle \(x\in X\) geldt dat</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.2}$$
<p>In het boek van Trefethen en Bau heet dit nauwkeurigheid.</p>`, 'voorwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>Een kleine relatieve fout op het resultaat is wat je eigenlijk wil. Toch voldoen maar weinig algoritmen aan (B.2). De definitie houdt namelijk geen rekening met hoe moeilijk het probleem is. De conditie meet die moeilijkheid. Vaak gedragen afrondingsfouten in de eerste stappen van een algoritme zich als fouten op de gegevens. Is het probleem slecht geconditioneerd, dan worden die fouten versterkt. Een kleine fout op het berekende resultaat kan je dan moeilijk verwachten.</p>

<h2>Achterwaartse stabiliteit</h2>
<p>Je kan de fout ook wegen ten opzichte van de conditie van het probleem. Dat doe je met de <b>achterwaartse fout</b>, die je al kent uit de cursus Numerieke Wiskunde. Je vraagt dan niet hoe ver het antwoord van het juiste antwoord ligt. Je vraagt voor welke invoer het berekende antwoord exact juist is, en hoe ver die invoer van de echte invoer ligt.</p></div>`);
    add(root, B('definitie', 'B.2.2', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>achterwaarts stabiel</b> als er voor elke \(x\in X\) een element \(\tilde x\in X\) bestaat zodat</p>
$$\tilde f(x)=f(\tilde x)\quad\text{en}\quad\frac{\|\tilde x-x\|}{\|\tilde x\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.3}$$
<p>Het verschil \(\tilde x-x\) heet de <b>achterwaartse fout</b>.</p>`, 'achterwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>Eis (B.3) zegt dat het berekende resultaat voor invoer \(x\) het exacte resultaat is voor een gewijzigde invoer \(\tilde x\). De relatieve afwijking van die invoer is van de grootteorde van de machineprecisie.</p>
<p>Wat betekent dat voor de voorwaartse fout? Omdat \(\tilde f(x)=f(\tilde x)\), is de voorwaartse fout \(f(\tilde x)-f(x)\). Dat is het effect op het resultaat van een kleine storing \(\tilde x-x\) op het gegeven. Het conditiegetal \(K(x)\) zegt precies hoeveel zo'n relatieve storing hoogstens versterkt wordt. Dus</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=\frac{\|f(\tilde x)-f(x)\|}{\|f(x)\|}\lesssim K(x)\,\frac{\|\tilde x-x\|}{\|x\|},$$
<p>en daaruit volgt</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O\bigl(K(x)\,\epsilon_{\mathrm{mach}}\bigr).$$
<p>De notatie \(K(x)\) benadrukt dat het conditiegetal van \(x\) afhangt. Definitie B.2.2 laat dus een grotere voorwaartse fout toe als de conditie van het probleem slechter is, en een kleinere als ze beter is. Dat is eerlijk. Meer dan dit kan geen enkel algoritme garanderen.</p>
<p>Tot slot nog een opmerking. Voor een gegeven \(x\) bestaat er niet altijd een \(\tilde x\) met \(\tilde f(x)=f(\tilde x)\). En als er een bestaat, is die niet altijd uniek.</p>

<h2>Twee achterwaarts stabiele algoritmen</h2>
<p>We geven nu twee voorbeelden van achterwaarts stabiele algoritmen, met een bewijs. We nemen aan dat elke elementaire bewerking met getallen uit \(\mathcal O_{\mathrm{real}}\) eerst exact gebeurt. Daarna wordt het resultaat afgerond naar het dichtstbijzijnde getal in \(\mathcal O_{\mathrm{real}}\). We nemen ook aan dat de invoer exact voorgesteld is op de machine.</p>
<p>In beide bewijzen komt dezelfde truc terug. Elke bewerking geeft een factor \((1+\epsilon)\) met \(|\epsilon|\le\epsilon_{\mathrm{mach}}\). Je schuift die factoren door naar de gegevens. Producten van zulke factoren vereenvoudig je door termen van hogere orde, zoals \(\epsilon_1\epsilon_2\), te verwaarlozen. Zo wordt \((1+\epsilon_1)(1+\epsilon_2)\approx1+\epsilon_1+\epsilon_2\). Een factor in de noemer breng je naar de teller met \(1/(1-\epsilon)=1+\epsilon+O(\epsilon^2)\).</p>

<h2>Voorbeeld B.3, het inwendig product</h2>
<p>Het algoritme dat het inwendig product van twee vectoren \(x,y\in\mathbb R^m\) term per term van links naar rechts uitrekent, is achterwaarts stabiel. Noem \(z=x^Ty\). Elke vermenigvuldiging \(x_iy_i\) geeft een fout \(\eta_i\). Elke optelling geeft een fout \(\epsilon_j\). Wat berekend wordt, is</p>
$$\begin{aligned}\tilde z=\Bigl[\cdots\bigl[&(x_1y_1)(1+\eta_1)+(x_2y_2)(1+\eta_2)\bigr](1+\epsilon_2)\\&+\dots+(x_my_m)(1+\eta_m)\Bigr](1+\epsilon_m),\end{aligned}$$
<p>waarbij de relatieve fouten van de elementaire bewerkingen voldoen aan</p>
$$|\eta_i|\le\epsilon_{\mathrm{mach}},\ i=1,\dots,m,\qquad|\epsilon_j|\le\epsilon_{\mathrm{mach}},\ j=2,\dots,m.$$
<p>Kijk eerst naar \(m=3\). Dan is \(\tilde z=\bigl[(x_1y_1(1+\eta_1)+x_2y_2(1+\eta_2))(1+\epsilon_2)+x_3y_3(1+\eta_3)\bigr](1+\epsilon_3)\). De term \(x_1y_1\) zit in de binnenste haakjes. Hij krijgt dus de factoren \((1+\eta_1)\), \((1+\epsilon_2)\) en \((1+\epsilon_3)\). De term \(x_3y_3\) krijgt enkel \((1+\eta_3)\) en \((1+\epsilon_3)\). Zo krijgt elke term de fout van zijn eigen vermenigvuldiging, plus de fouten van alle optellingen die na hem komen.</p>
<p>Werk je de producten uit en verwaarloos je de termen van hogere orde in \(\epsilon_j\) en \(\eta_i\), dan krijg je in het algemeen</p>
$$\begin{aligned}\tilde z&=x_1y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\\&\quad+x_2y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m)\\&\quad+\dots+x_my_m(1+\eta_m+\epsilon_m).\end{aligned}$$
<p>Dit kan je lezen als het <b>exacte</b> inwendig product van de vector \(x\) met een vector \(\tilde y\). Daarbij is \(\tilde y_1=y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\), \(\tilde y_2=y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m)\), enzovoort. Elke \(\tilde y_i\) verschilt relatief hoogstens \(m\,\epsilon_{\mathrm{mach}}\) van \(y_i\). Voor een vaste \(m\) is dat \(O(\epsilon_{\mathrm{mach}})\). Het algoritme is dus achterwaarts stabiel.</p>

<h2>Voorbeeld B.4, achterwaartse substitutie</h2>
<p>Een algoritme op basis van achterwaartse substitutie voor het driehoekige stelsel \(Rx=b\) is achterwaarts stabiel. Voluit is het stelsel</p>
$$\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1m}\\&r_{22}&\cdots&r_{2m}\\&&\ddots&\vdots\\&&&r_{mm}\end{bmatrix}\begin{bmatrix}x_1\\x_2\\\vdots\\x_m\end{bmatrix}=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}.$$
<p>Hier vormen \(R\in\mathbb R^{m\times m}\) en \(b\in\mathbb R^m\) het gegeven, en \(x\) is het resultaat. We tonen dat de fouten van het algoritme naar \(R\) geschoven kunnen worden.</p>
<p><b>Stap 1.</b> In de eerste stap bereken je \(x_m=b_m/r_{mm}\). Dat is één deling, dus</p>
$$\tilde x_m=\frac{b_m}{r_{mm}}(1+\eta_1),$$
<p>met \(|\eta_1|\le\epsilon_{\mathrm{mach}}\). Je weet dat \(1+\eta_1=\dfrac1{1-\eta_1}+O(\eta_1^2)\). Vul dat in en verwaarloos de termen van hogere orde. Dan wordt \(\tilde x_m=b_m/\bigl(r_{mm}(1-\eta_1)\bigr)\), of</p>
$$\tilde r_{mm}\tilde x_m=b_m, \tag{B.4}$$
<p>met \(\tilde r_{mm}=r_{mm}(1-\eta_1)\). Dus</p>
$$\frac{|\tilde r_{mm}-r_{mm}|}{|r_{mm}|}=|\eta_1|\le\epsilon_{\mathrm{mach}}.$$
<p>De berekende \(\tilde x_m\) is dus de exacte oplossing van een vergelijking met een licht gewijzigd diagonaalelement.</p>
<p><b>Stap 2.</b> In de tweede stap bereken je \(x_{m-1}=(b_{m-1}-r_{m-1,m}\tilde x_m)/r_{m-1,m-1}\). Dat zijn drie bewerkingen. De vermenigvuldiging geeft een fout \(\eta_2\), de aftrekking een fout \(\epsilon_1\) en de deling een fout \(\eta_3\).</p>
$$\tilde x_{m-1}=\frac{\bigl(b_{m-1}-r_{m-1,m}\tilde x_m(1+\eta_2)\bigr)(1+\epsilon_1)}{r_{m-1,m-1}}(1+\eta_3)$$
<p>Hier is \(|\eta_2|\le\epsilon_{\mathrm{mach}}\), \(|\eta_3|\le\epsilon_{\mathrm{mach}}\) en \(|\epsilon_1|\le\epsilon_{\mathrm{mach}}\). Gebruik weer dezelfde truc, nu voor de twee factoren die niet bij \(r_{m-1,m}\) horen. Schrijf \(1+\epsilon_1=\dfrac1{1-\epsilon_1}+O(\epsilon_1^2)\) en \(1+\eta_3=\dfrac1{1-\eta_3}+O(\eta_3^2)\). Beide factoren gaan zo naar de noemer. Verwaarloos je opnieuw de termen van hogere orde, dan krijg je</p>
$$\tilde x_{m-1}=\frac{b_{m-1}-r_{m-1,m}(1+\eta_2)\,\tilde x_m}{r_{m-1,m-1}(1-\epsilon_1-\eta_3)}.$$
<p>Vermenigvuldig met de noemer en breng de term met \(\tilde x_m\) naar links. Dan staat er</p>
$$\tilde r_{m-1,m-1}\tilde x_{m-1}+\tilde r_{m-1,m}\tilde x_m=b_{m-1}, \tag{B.5}$$
<p>met \(\tilde r_{m-1,m-1}=r_{m-1,m-1}(1-\epsilon_1-\eta_3)\) en \(\tilde r_{m-1,m}=r_{m-1,m}(1+\eta_2)\). Het diagonaalelement draagt dus twee fouten, het andere element één.</p>
$$\frac{|\tilde r_{m-1,m-1}-r_{m-1,m-1}|}{|r_{m-1,m-1}|}\le2\epsilon_{\mathrm{mach}},\qquad\frac{|\tilde r_{m-1,m}-r_{m-1,m}|}{|r_{m-1,m}|}\le\epsilon_{\mathrm{mach}}$$
<p><b>De volgende stappen.</b> Dit proces kan je verderzetten. In rij \(i\) trek je de termen \(r_{i,i+1}\tilde x_{i+1},\dots,r_{im}\tilde x_m\) één voor één af van \(b_i\), en daarna deel je door \(r_{ii}\). Elke aftrekking en de deling schuif je naar het diagonaalelement. Dat geeft \(m-i\) aftrekkingen plus één deling, dus \(m-i+1\) fouten op \(r_{ii}\). Het element \(r_{ij}\) krijgt de fout van zijn eigen vermenigvuldiging, plus de fouten van de aftrekkingen die vóór hem kwamen. Dat zijn er samen \(j-i\).</p>
<p>Met uitdrukkingen zoals (B.4) en (B.5) vind je zo dat de berekende oplossing \(\tilde x=[\tilde x_1\ \cdots\ \tilde x_m]^T\) voldoet aan</p>
$$(R+\delta R)\,\tilde x=b,$$
<p>met elementsgewijs</p>
$$\begin{bmatrix}|\delta r_{11}|&|\delta r_{12}|&\cdots&|\delta r_{1m}|\\&|\delta r_{22}|&\cdots&|\delta r_{2m}|\\&&\ddots&\vdots\\&&&|\delta r_{mm}|\end{bmatrix}\overset{\text{ew}}{\le}C\,\epsilon_{\mathrm{mach}},$$
<p>met</p>
$$C=\begin{bmatrix}m&1&2&\cdots&m-1\\&m-1&1&\cdots&m-2\\&&\ddots&&\vdots\\&&&2&1\\&&&&1\end{bmatrix}.$$
<p>Het teken \(\overset{\text{ew}}{\le}\) betekent een ongelijkheid element per element. Zoals in (B.4) en (B.5) gaat het om relatieve fouten, dus elk element van \(C\) moet je nog vermenigvuldigen met het overeenkomstige \(|r_{ij}|\). Op de diagonaal staat \(m-i+1\), en boven de diagonaal \(j-i\). Voor \(m=3\) heeft \(C\) de rijen \((3,1,2)\), \((\cdot,2,1)\) en \((\cdot,\cdot,1)\). De berekende \(\tilde x\) kan je dus zien als de exacte oplossing voor de invoer \((R+\delta R,\ b)\). Het algoritme is achterwaarts stabiel.</p>
<p><b>Opmerking B.1.</b> Het algoritme voor het inwendig product en dat voor een driehoekig stelsel zijn ook achterwaarts stabiel als je met complexe getallen rekent. De analyse is dan wel ingewikkelder. Bewerkingen met complexe getallen worden namelijk omgezet in bewerkingen met reële getallen.</p>

<h2>Demo, achterwaarts stabiel, maar niet voorwaarts</h2>
<p><b>De vraag.</b> Gauss-eliminatie met rijpivotering is achterwaarts stabiel. Je lost in <b>enkele</b> precisie, met \(\epsilon\approx6\cdot10^{-8}\), stelsels van orde 12 op. Tot welke \(\kappa\) houd je nog minstens drie juiste cijfers, dus een voorwaartse fout onder \(10^{-3}\)?</p>
<p><b>Wat je ziet.</b> 40 stelsels met \(\kappa\) gespreid tussen 1 en \(10^s\). Per stelsel de achterwaartse fout \(\|b-A\tilde x\|/(\|A\|\|\tilde x\|)\) (blauw) en de voorwaartse fout \(\|\tilde x-x\|/\|x\|\) (rood), tegenover \(\log_{10}\kappa\). De referentie \(x\) is berekend in dubbele precisie.</p>
<p><b>Probeer dit.</b> Verhoog \(s\) tot de grootste voorwaartse fout boven \(10^{-3}\) komt. Kies daarna achterwaartse substitutie op de driehoeksmatrix \(R\) uit de QR van dezelfde matrices. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const m = 12, cache = {};
      let smax = 2, alg = 'lu';
      const run = (sm, al) => {
        const key = al + sm; if (cache[key]) return cache[key];
        const r = rng(11), fw = [], bw = [];
        for (let t = 0; t < 40; t++) {
          const s = sm * (t + 0.5) / 40, T = testMat(m, s, r), M = al === 'lu' ? T.A : T.R, solve = al === 'lu' ? gepp : backsub;
          const b = Array.from({ length: m }, () => f32(gauss(r)));
          const x = solve(M, b), xt = solve(M, b, f32), res = matvec(M, xt).map((v, i) => b[i] - v);
          fw.push([s, Math.max(1e-12, nrm(xt.map((v, i) => v - x[i])) / nrm(x))]);
          bw.push([s, Math.max(1e-12, nrm(res) / nrm(xt))]);
        }
        return (cache[key] = { fw, bw, mf: Math.max(...fw.map(p => p[1])), mb: Math.max(...bw.map(p => p[1])) });
      };
      const draw = () => {
        const { fw, bw, mf, mb } = run(smax, alg), kx = Math.max(smax, 1) + 0.5;
        const ok = alg === 'lu' && mf >= 1e-3 && (smax === 0 || run(smax - 0.5, 'lu').mf < 1e-3);
        out.innerHTML = ui.plot({ x: [0, kx], y: [1e-12, 10], ylog: true, xlabel: 'log₁₀ κ', ylabel: 'relatieve fout', height: 240, aria: 'voorwaartse en achterwaartse fout',
          series: [{ pts: fw, color: 'var(--hot)', marker: true, r: 3, noLine: true, label: 'voorwaartse fout' },
            { pts: bw, color: 'var(--accent)', marker: true, r: 3, noLine: true, label: 'achterwaartse fout' },
            { pts: [[0, U32], [kx, Math.min(10, U32 * 10 ** kx)]], color: 'var(--hot)', dash: '4 3', label: 'κ · ε' },
            { pts: [[0, U32], [kx, U32]], color: 'var(--accent)', dash: '4 3', label: 'ε' },
            { pts: [[0, 1e-3], [kx, 1e-3]], color: 'var(--muted)', dash: '2 4', label: '10⁻³' }] })
          + DEMO.note(ok
            ? `Gevonden. Met log₁₀ κ tot ${nl(smax, 1)} wordt de voorwaartse fout ${ex(mf)}. De achterwaartse fout blijft ${ex(mb)}, op het niveau van ε.`
            : `Met log₁₀ κ tot ${nl(smax, 1)} is de grootste voorwaartse fout ${ex(mf)} en de grootste achterwaartse fout ${ex(mb)}.${alg === 'bs' ? ' Bij achterwaartse substitutie blijft de voorwaartse fout klein.' : mf >= 1e-3 ? ' De grens ligt al lager.' : ''}`, ok);
      };
      const sel = ui.select(c, 'algoritme', [{ v: 'lu', t: 'Gauss (A)' }, { v: 'bs', t: 'substitutie (R)' }], v => { alg = v; draw(); }, alg);
      const sl = ui.slider(c, { label: 'κ tot 10^s, s =', min: 0, max: 6.5, step: 0.5, value: smax, fmt: v => nl(v, 1) }, v => { smax = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(sel, 'lu'); for (let s = 0; s <= 6.5; s += 0.5) if (run(s, 'lu').mf >= 1e-3) return DEMO.setSlider(sl, s); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(\kappa\) tot ongeveer \(10^{5.5}\) houd je nog drie cijfers. Bij \(\kappa\approx10^6\) stijgt de voorwaartse fout boven \(10^{-3}\). De blauwe punten blijven op hoogte \(\epsilon\), wat \(\kappa\) ook is. Dat is achterwaartse stabiliteit. De rode punten volgen de schuine lijn \(\kappa\cdot\epsilon\), want voorwaartse fout is ongeveer conditie maal achterwaartse fout. Het algoritme doet niets fout. Achterwaartse substitutie is ook achterwaarts stabiel (Voorbeeld B.4), maar hier blijft zelfs de voorwaartse fout klein. De fout \(\delta R\) is elementsgewijs klein, en voor driehoeksmatrices is de bijhorende conditie vaak veel kleiner dan \(\kappa\). \(\kappa\cdot\epsilon\) is een bovengrens, geen voorspelling.</p>

<h2>Conditie en stabiliteit samen</h2>
<p>Conditie hoort bij het probleem, stabiliteit bij het algoritme. Je hebt beide nodig om te weten hoe goed een antwoord is. Twee voorbeelden tonen hoe ze samenspelen.</p>
<p>Het eerste voorbeeld is een goed probleem met een slechte formule. Neem \(f(\delta)=(1-\cos\delta)/\delta^2\). Omdat \(1-\cos\delta=2\sin^2(\delta/2)\), is ook</p>
$$f(\delta)=\frac12\left(\frac{\sin(\delta/2)}{\delta/2}\right)^2.$$
<p>Dat is een gladde functie die naar \(\tfrac12\) gaat als \(\delta\) naar \(0\) gaat. Het probleem is dus goed geconditioneerd. Toch geeft de eerste formule voor \(\delta=10^{-8}\) het resultaat \(0\). Dan is \(1-\cos\delta\approx\delta^2/2=5\cdot10^{-17}\), en dat is kleiner dan \(\epsilon_{\mathrm{mach}}/2\). Dus \(\cos(10^{-8})\) wordt afgerond naar \(1\). De aftrekking \(1-\cos\delta\) is een slecht geconditioneerde tussenstap, en die vernietigt alle juiste cijfers. De herschreven formule vermijdt die aftrekking en is stabiel.</p>

<h2>Demo, twee formules voor dezelfde functie</h2>
<p><b>De vraag.</b> De formules \((1-\cos\delta)/\delta^2\) en \(2\sin^2(\delta/2)/\delta^2\) zijn wiskundig gelijk, en de limiet in 0 is \(\tfrac12\). Wat is de grootste \(\delta\) waarbij de eerste formule in dubbele precisie exact 0 geeft?</p>
<p><b>Wat je ziet.</b> De relatieve fout van de eerste formule (rood) als functie van \(\delta\), echt uitgerekend in je browser. De grijze stippellijn is \(\epsilon/\delta^2\). De groene lijn is de stabiele formule, die op machineprecisie juist blijft.</p>
<p><b>Probeer dit.</b> Verklein \(\delta\) en kijk hoeveel cijfers van de eerste formule nog kloppen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const naive = t => (1 - Math.cos(t)) / (t * t), stab = t => 2 * Math.sin(t / 2) ** 2 / (t * t);
      const pts = Array.from({ length: 241 }, (_, i) => -10 + i * 10 / 240).map(e => { const t = 10 ** e, ref = stab(t); return [e, Math.min(10, Math.max(1e-17, Math.abs(naive(t) - ref) / ref))]; });
      const draw = le => {
        const t = 10 ** le, ref = stab(t), nv = naive(t), ok = nv === 0 && naive(10 ** (le + 0.5)) !== 0;
        out.innerHTML = ui.plot({ x: [-10, 0], y: [1e-17, 10], ylog: true, xlabel: 'log₁₀ δ', ylabel: 'relatieve fout', height: 220, aria: 'relatieve fout van beide formules',
          series: [{ pts, color: 'var(--hot)', width: 1.6, label: '(1 − cos δ)/δ²' }, { pts: pts.map(p => [p[0], Math.min(10, 1.1e-16 / 10 ** (2 * p[0]))]), color: 'var(--muted)', dash: '4 3', label: 'ε/δ²' }, { pts: [[-10, 1.1e-16], [0, 1.1e-16]], color: 'var(--ok)', width: 2, label: 'stabiele formule' }, { pts: [[le, 1e-17], [le, 10]], color: 'var(--muted)', width: 1 }] })
          + DEMO.note(ok
            ? `Gevonden. Bij δ = ${ex(t)} wordt cos δ afgerond naar 1, en de eerste formule geeft 0. De stabiele formule geeft ${ref.toPrecision(10)}.`
            : `Bij δ = ${ex(t)} geeft de eerste formule ${nv.toPrecision(10)} en de stabiele ${ref.toPrecision(10)}.${nv === 0 ? ' Dat is 0, maar het kan bij een grotere δ ook al.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'log₁₀ δ', min: -10, max: 0, step: 0.5, value: -2, fmt: v => nl(v, 1) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, -8));
      draw(-2);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(\delta=10^{-8}\) is \(1-\cos\delta\approx5\cdot10^{-17}\), kleiner dan \(\epsilon_{\mathrm{mach}}/2\). Dus \(\cos\delta\) wordt afgerond naar 1 en de formule geeft 0. Al eerder verliest ze ongeveer \(2|\log_{10}\delta|\) cijfers. De fout groeit als \(\epsilon/\delta^2\), omdat \(1-\cos\delta\) een verschil van bijna gelijke getallen is. Het probleem zelf is goed geconditioneerd. Enkel de tussenstap is slecht. De herschreven formule vermijdt die aftrekking en is voor elke \(\delta\) juist tot op machineprecisie.</p>
<p>Het tweede voorbeeld is omgekeerd, een slecht probleem met een stabiel algoritme. Neem een kleinste-kwadratenprobleem met \(\kappa_2(A)=10^{10}\), opgelost met een Householder-QR. Dat algoritme is achterwaarts stabiel. De voorwaartse fout is dan van de orde \(\kappa\,\epsilon_{\mathrm{mach}}\approx10^{10}\cdot10^{-16}=10^{-6}\). Verwacht dus ongeveer zes juiste cijfers, niet zestien. Een klein residu bewijst ook niet dat je oplossing goed is. Het residu kan klein zijn terwijl de fout op de oplossing groot is.</p>
<p>Wil je meer cijfers, dan moet je het probleem zelf beter maken en zo \(\kappa\) verkleinen. Denk aan een betere basis, aan schaling of aan orthogonalisatie. Een stabieler algoritme helpt dan niet meer, want het algoritme is al zo goed als het kan.</p></div>`);
    ui.quiz(root, { q: 'Een achterwaarts stabiel algoritme in dubbele precisie lost een probleem met κ = 10⁶ op. Hoeveel juiste beduidende cijfers mag je ongeveer verwachten?',
      opts: ['ongeveer 10', 'ongeveer 16', 'ongeveer 6', 'geen'], correct: 0,
      why: 'De voorwaartse fout is ongeveer κ · ε ≈ 10⁶ · 10⁻¹⁶ = 10⁻¹⁰. Dat zijn ongeveer tien juiste cijfers.' });
  },
});
