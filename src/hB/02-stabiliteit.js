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
    add(root, tex`<div class="prose"><h2>Voorwaartse stabiliteit</h2>
<p>Een algoritme rekent met afrondingsfouten. In plaats van \(f(x)\) berekent het daardoor een iets andere functie \(\tilde f(x)\).</p>
<p>We rekenen in een bewegende-kommavoorstelling met machineprecisie \(\epsilon_{\mathrm{mach}}\) en voorstelbare reële getallen \(\mathcal O_{\mathrm{real}}\). In dubbele precisie is \(\epsilon_{\mathrm{mach}}\approx2.2\cdot10^{-16}\). Elke elementaire bewerking geeft het exacte resultaat maal \((1+\epsilon)\), met \(|\epsilon|\le\epsilon_{\mathrm{mach}}\).</p>
<p>De relatieve fout op het resultaat heet de <b>voorwaartse fout</b>.</p></div>`);
    add(root, B('definitie', 'B.2.1', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>(voorwaarts) stabiel</b> als voor alle \(x\in X\) geldt dat</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.2}$$
<p>In het boek van Trefethen en Bau heet dit nauwkeurigheid.</p>`, 'voorwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>Dat is wat je eigenlijk wil. Toch voldoen maar weinig algoritmen aan (B.2). Is het probleem slecht geconditioneerd, dan worden de afrondingsfouten uit de eerste stappen versterkt, welk algoritme je ook gebruikt.</p>
<h2>Achterwaartse stabiliteit</h2>
<p>Daarom stel je een bescheidener eis. Je vraagt niet hoe ver het antwoord van het juiste antwoord ligt, maar voor welke invoer het berekende antwoord <b>exact</b> juist is.</p></div>`);
    add(root, B('definitie', 'B.2.2', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>achterwaarts stabiel</b> als er voor elke \(x\in X\) een element \(\tilde x\in X\) bestaat zodat</p>
$$\tilde f(x)=f(\tilde x)\quad\text{en}\quad\frac{\|\tilde x-x\|}{\|\tilde x\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.3}$$
<p>Het verschil \(\tilde x-x\) heet de <b>achterwaartse fout</b>.</p>`, 'achterwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>Het berekende resultaat is dus het exacte resultaat voor een heel licht gewijzigde invoer.</p>
<figure class="fig-plot"><svg class="plot" viewBox="0 0 420 170" style="max-width:480px;margin:0 auto" role="img" aria-label="links de invoer x en de gewijzigde invoer x-tilde, rechts het exacte resultaat f(x) en het berekende resultaat; de voorwaartse fout is groter dan de achterwaartse fout"><g style="font-size:14px"><ellipse cx="85" cy="85" rx="65" ry="72" style="fill:none;stroke:var(--line);stroke-width:1.6"/><ellipse cx="335" cy="85" rx="65" ry="72" style="fill:none;stroke:var(--line);stroke-width:1.6"/><text x="85" y="34" text-anchor="middle" style="fill:var(--muted)">invoer</text><text x="335" y="34" text-anchor="middle" style="fill:var(--muted)">resultaat</text><line x1="103" y1="66" x2="305" y2="53" style="stroke:var(--accent);stroke-width:2"/><line x1="103" y1="90" x2="305" y2="127" style="stroke:var(--accent);stroke-width:2"/><line x1="103" y1="68" x2="305" y2="125" style="stroke:var(--warm);stroke-width:2;stroke-dasharray:6 4"/><line x1="98" y1="66" x2="98" y2="90" style="stroke:var(--hot);stroke-width:3"/><line x1="310" y1="53" x2="310" y2="127" style="stroke:var(--hot);stroke-width:3"/><circle cx="98" cy="66" r="4.5" style="fill:var(--ink)"/><circle cx="98" cy="90" r="4.5" style="fill:var(--ink)"/><circle cx="310" cy="53" r="4.5" style="fill:var(--ink)"/><circle cx="310" cy="127" r="4.5" style="fill:var(--ink)"/><text x="88" y="70" text-anchor="end">x</text><text x="88" y="95" text-anchor="end">x̃</text><text x="322" y="58">f(x)</text><text x="322" y="124">f(x̃) = f̃(x)</text><text x="204" y="50" text-anchor="middle" style="fill:var(--accent);font-weight:600">exact, f</text><text x="222" y="90" style="fill:var(--warm);font-weight:600">algoritme, f̃</text></g></svg><figcaption>Links rood de achterwaartse fout, rechts rood de voorwaartse fout. De conditie zegt hoeveel groter die rechts kan zijn.</figcaption></figure>
<p>Omdat \(\tilde f(x)=f(\tilde x)\), is de voorwaartse fout het effect van een kleine storing \(\tilde x-x\) op het gegeven. Het conditiegetal zegt hoeveel die hoogstens versterkt wordt.</p>$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=\frac{\|f(\tilde x)-f(x)\|}{\|f(x)\|}\lesssim K(x)\,\frac{\|\tilde x-x\|}{\|x\|},$$
<p>en daaruit volgt</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O\bigl(K(x)\,\epsilon_{\mathrm{mach}}\bigr).$$
<p>Kort gezegd is de voorwaartse fout ongeveer de conditie maal de achterwaartse fout. Een slechter geconditioneerd probleem mag dus een grotere fout geven. Meer kan geen enkel algoritme garanderen.</p>
<p>Voor een gegeven \(x\) bestaat er niet altijd een \(\tilde x\) met \(\tilde f(x)=f(\tilde x)\), en ze is niet altijd uniek.</p><h2>Twee achterwaarts stabiele algoritmen</h2>
<p>We nemen aan dat elke elementaire bewerking eerst exact gebeurt en dan afgerond wordt naar het dichtstbijzijnde getal in \(\mathcal O_{\mathrm{real}}\), en dat de invoer exact voorgesteld is.</p>
<p>Beide bewijzen gebruiken dezelfde truc. Schuif de factoren \((1+\epsilon)\) door naar de gegevens, en verwaarloos termen van hogere orde.</p>
$$(1+\epsilon_1)(1+\epsilon_2)\approx1+\epsilon_1+\epsilon_2,\qquad1+\epsilon\approx\frac1{1-\epsilon}$$<h2>Voorbeeld B.3, het inwendig product</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> \(z=x^Ty\) met \(x,y\in\mathbb R^m\), term per term van links naar rechts berekend.</p>
<h4>1. Wat wordt er berekend?</h4>
<p>Vermenigvuldiging \(i\) geeft een fout \(\eta_i\), optelling \(j\) een fout \(\epsilon_j\).</p>$$\begin{aligned}\tilde z=\Bigl[\cdots\bigl[&(x_1y_1)(1+\eta_1)+(x_2y_2)(1+\eta_2)\bigr](1+\epsilon_2)\\&+\dots+(x_my_m)(1+\eta_m)\Bigr](1+\epsilon_m),\end{aligned}$$
<p>met</p>$$|\eta_i|\le\epsilon_{\mathrm{mach}},\ i=1,\dots,m,\qquad|\epsilon_j|\le\epsilon_{\mathrm{mach}},\ j=2,\dots,m.$$
<h4>2. Werk de haakjes uit</h4>
<p>Elke term krijgt de fout van zijn eigen vermenigvuldiging en van elke optelling vanaf dat punt. Zonder termen van hogere orde is dat</p>$$\begin{aligned}\tilde z&=x_1y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\\&\quad+x_2y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m)\\&\quad+\dots+x_my_m(1+\eta_m+\epsilon_m).\end{aligned}$$
<h4>3. Schuif de fouten naar \(y\)</h4>
<p>Dit is het <b>exacte</b> inwendig product van \(x\) met een vector \(\tilde y\).</p>
$$\begin{aligned}\tilde y_1&=y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\\\tilde y_2&=y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m),\ \dots\end{aligned}$$
<p><b>Besluit.</b> Elke \(\tilde y_i\) wijkt relatief hoogstens \(m\,\epsilon_{\mathrm{mach}}=O(\epsilon_{\mathrm{mach}})\) af van \(y_i\). Het algoritme is dus achterwaarts stabiel.</p></div><div class="prose"><h2>Voorbeeld B.4, achterwaartse substitutie</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Het driehoekige stelsel \(Rx=b\), opgelost met achterwaartse substitutie. We schuiven alle fouten naar \(R\).</p>$$\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1m}\\&r_{22}&\cdots&r_{2m}\\&&\ddots&\vdots\\&&&r_{mm}\end{bmatrix}\begin{bmatrix}x_1\\x_2\\\vdots\\x_m\end{bmatrix}=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}.$$
<h4>1. De laatste onbekende</h4>
<p>\(x_m=b_m/r_{mm}\) is één deling, met \(|\eta_1|\le\epsilon_{\mathrm{mach}}\).</p>$$\tilde x_m=\frac{b_m}{r_{mm}}(1+\eta_1),$$
<p>Breng de factor naar de noemer. Dan is</p>$$\tilde r_{mm}\tilde x_m=b_m, \tag{B.4}$$
<p>met \(\tilde r_{mm}=r_{mm}(1-\eta_1)\). Dus</p>
$$\frac{|\tilde r_{mm}-r_{mm}|}{|r_{mm}|}=|\eta_1|\le\epsilon_{\mathrm{mach}}.$$
<h4>2. De voorlaatste onbekende</h4>
<p>Hier zijn er drie bewerkingen. De vermenigvuldiging geeft \(\eta_2\), de aftrekking \(\epsilon_1\) en de deling \(\eta_3\).</p>$$\tilde x_{m-1}=\frac{\bigl(b_{m-1}-r_{m-1,m}\tilde x_m(1+\eta_2)\bigr)(1+\epsilon_1)}{r_{m-1,m-1}}(1+\eta_3)$$
<p>Breng \((1+\epsilon_1)\) en \((1+\eta_3)\) naar de noemer.</p>$$\tilde x_{m-1}=\frac{b_{m-1}-r_{m-1,m}(1+\eta_2)\,\tilde x_m}{r_{m-1,m-1}(1-\epsilon_1-\eta_3)}.$$
<p>Vermenigvuldig met de noemer.</p>$$\tilde r_{m-1,m-1}\tilde x_{m-1}+\tilde r_{m-1,m}\tilde x_m=b_{m-1}, \tag{B.5}$$
<p>met \(\tilde r_{m-1,m-1}=r_{m-1,m-1}(1-\epsilon_1-\eta_3)\) en \(\tilde r_{m-1,m}=r_{m-1,m}(1+\eta_2)\). </p>$$\frac{|\tilde r_{m-1,m-1}-r_{m-1,m-1}|}{|r_{m-1,m-1}|}\le2\epsilon_{\mathrm{mach}},\qquad\frac{|\tilde r_{m-1,m}-r_{m-1,m}|}{|r_{m-1,m}|}\le\epsilon_{\mathrm{mach}}$$
<h4>3. De andere rijen</h4>
<p>In rij \(i\) zijn er \(m-i\) aftrekkingen en één deling, dus \(m-i+1\) fouten op \(r_{ii}\). Het element \(r_{ij}\) krijgt \(j-i\) fouten, die van zijn vermenigvuldiging en van de aftrekkingen ervoor. Samen is</p>$$(R+\delta R)\,\tilde x=b,$$
<p>met elementsgewijs</p>
$$\begin{bmatrix}|\delta r_{11}|&|\delta r_{12}|&\cdots&|\delta r_{1m}|\\&|\delta r_{22}|&\cdots&|\delta r_{2m}|\\&&\ddots&\vdots\\&&&|\delta r_{mm}|\end{bmatrix}\overset{\text{ew}}{\le}C\,\epsilon_{\mathrm{mach}},$$
<p>met</p>
$$C=\begin{bmatrix}m&1&2&\cdots&m-1\\&m-1&1&\cdots&m-2\\&&\ddots&&\vdots\\&&&2&1\\&&&&1\end{bmatrix}.$$
<p>Het teken \(\overset{\text{ew}}{\le}\) betekent een ongelijkheid element per element. Het gaat om relatieve fouten, dus elk element van \(C\) moet je nog vermenigvuldigen met \(|r_{ij}|\).</p>
<p><b>Besluit.</b> De berekende \(\tilde x\) is de exacte oplossing voor de invoer \((R+\delta R,\ b)\). Het algoritme is achterwaarts stabiel.</p></div><div class="prose"><p><b>Opmerking B.1.</b> Het algoritme voor het inwendig product en dat voor een driehoekig stelsel zijn ook achterwaarts stabiel met complexe getallen. De analyse is dan ingewikkelder, want complexe bewerkingen worden omgezet in reële.</p><h2>Demo, achterwaarts stabiel, maar niet voorwaarts</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(\kappa\) tot ongeveer \(10^{5.5}\) houd je nog drie cijfers. De achterwaartse fout (blauw) blijft op hoogte \(\epsilon\), wat \(\kappa\) ook is. De voorwaartse fout (rood) volgt \(\kappa\cdot\epsilon\). Bij achterwaartse substitutie blijft ook die klein, want voor driehoeksmatrices is \(\kappa\cdot\epsilon\) vaak een ruime bovengrens.</p>
<h2>Conditie en stabiliteit samen</h2>
<p>Conditie hoort bij het probleem, stabiliteit bij het algoritme. Je hebt beide nodig om te weten hoe goed een antwoord is.</p>
<h3>Een goed probleem met een slechte formule</h3></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(\delta)=(1-\cos\delta)/\delta^2\), voor kleine \(\delta\).</p>
<h4>1. Het probleem is goed geconditioneerd</h4>
<p>Omdat \(1-\cos\delta=2\sin^2(\delta/2)\), is \(f\) een gladde functie die naar \(\tfrac12\) gaat.</p>$$f(\delta)=\frac12\left(\frac{\sin(\delta/2)}{\delta/2}\right)^2.$$
<h4>2. De eerste formule bij \(\delta=10^{-8}\)</h4>
<p>\(1-\cos\delta\approx\delta^2/2=5\cdot10^{-17}\) is kleiner dan \(\epsilon_{\mathrm{mach}}/4\approx5.6\cdot10^{-17}\), de halve afstand tussen \(1\) en het getal net eronder. Dus wordt \(\cos\delta\) afgerond naar \(1\), en geeft de formule \(0\) in plaats van \(\tfrac12\).</p>
<p><b>Besluit.</b> De aftrekking \(1-\cos\delta\) is een slecht geconditioneerde tussenstap. De formule met de sinus vermijdt die en is stabiel.</p></div><div class="prose"><h2>Demo, twee formules voor dezelfde functie</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De fout van de eerste formule groeit als \(\epsilon/\delta^2\), dus je verliest ongeveer \(2|\log_{10}\delta|\) cijfers. De herschreven formule is voor elke \(\delta\) juist tot op machineprecisie.</p>
<h3>Een slecht probleem met een stabiel algoritme</h3></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een kleinste-kwadratenprobleem met \(\kappa_2(A)=10^{10}\), opgelost met een Householder-QR. Dat algoritme is achterwaarts stabiel.</p>
<h4>1. Schat de voorwaartse fout</h4>
$$\kappa\,\epsilon_{\mathrm{mach}}\approx10^{10}\cdot10^{-16}=10^{-6}$$
<h4>2. Wat mag je verwachten?</h4>
<p>Ongeveer zes juiste cijfers, niet zestien. Het residu kan klein zijn terwijl de fout op de oplossing groot is.</p>
<p><b>Besluit.</b> Een stabieler algoritme helpt niet meer. Wil je meer cijfers, dan moet je \(\kappa\) verkleinen, bijvoorbeeld met een betere basis, schaling of orthogonalisatie.</p></div>`);
    ui.quiz(root, { q: 'Een achterwaarts stabiel algoritme in dubbele precisie lost een probleem met κ = 10⁶ op. Hoeveel juiste beduidende cijfers mag je ongeveer verwachten?',
      opts: ['ongeveer 10', 'ongeveer 16', 'ongeveer 6', 'geen'], correct: 0,
      why: 'De voorwaartse fout is ongeveer κ · ε ≈ 10⁶ · 10⁻¹⁶ = 10⁻¹⁰. Dat zijn ongeveer tien juiste cijfers.' });
  },
});
