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
  lead: 'Stabiliteit gaat over het rekenrecept. Een achterwaarts stabiel algoritme geeft het exacte antwoord op een probleem dat vlak naast het jouwe ligt; de fout op het antwoord is dan ongeveer conditie maal machineprecisie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Voorwaartse stabiliteit</h2>
<p>Om \(f(x)\) te berekenen gebruiken we een algoritme. Door afrondingsfouten berekent het eigenlijk een andere functie \(\tilde f\). We rekenen in eindige precisie, met machineprecisie \(\epsilon_{\mathrm{mach}}\) en verzameling voorstelbare getallen \(\mathcal O_{\mathrm{real}}\). De relatieve fout op het resultaat heet de <b>voorwaartse fout</b>.</p></div>`);
    add(root, B('definitie', ' B.2.1 (voorwaartse stabiliteit)', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is (voorwaarts) stabiel als voor alle \(x\in X\)</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.2}$$
<p>(In het boek van Trefethen en Bau heet dit "nauwkeurig".)</p>`));
    add(root, tex`<div class="prose"><p>Weinig algoritmen voldoen aan (B.2), omdat het de moeilijkheid van het probleem negeert. Afrondingsfouten in de eerste stappen gedragen zich vaak als fouten op de gegevens; is het probleem slecht geconditioneerd, dan kan je geen kleine fout op het resultaat verwachten. Daarom kijken we naar de <b>achterwaartse fout</b>.</p></div>`);
    add(root, B('definitie', ' B.2.2 (achterwaartse stabiliteit)', tex`<p>Algoritme \(\tilde f\) voor \(f\) is achterwaarts stabiel als er voor elke \(x\in X\) een \(\tilde x\in X\) bestaat met</p>
$$\tilde f(x)=f(\tilde x)\quad\text{en}\quad\frac{\|\tilde x-x\|}{\|x\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.3}$$
<p>\(\tilde x-x\) heet de achterwaartse fout.</p>`));
    add(root, tex`<div class="prose"><p>(B.3) zegt: het berekende resultaat is het <b>exacte</b> resultaat voor een invoer die relatief slechts \(O(\epsilon_{\mathrm{mach}})\) verschilt. Dan volgt voor de voorwaartse fout</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O\bigl(K(x)\,\epsilon_{\mathrm{mach}}\bigr),$$
<p>met \(K(x)\) het conditiegetal. Definitie B.2.2 is dus toleranter voor voorwaartse fouten naarmate het probleem slechter geconditioneerd is. Kort: <b>voorwaartse fout ≈ conditie × achterwaartse fout</b>. Een \(\tilde x\) met \(\tilde f(x)=f(\tilde x)\) bestaat niet altijd, en is niet altijd uniek.</p></div>`);
    add(root, B('voorbeeld', ': machineprecisie', tex`<p><b>Gegeven.</b> Dubbele precisie volgens IEEE 754.</p>
<p>\(\epsilon_{\mathrm{mach}}\approx2.2\cdot10^{-16}\) (de afstand van 1 tot het volgende getal); elke elementaire bewerking maakt een relatieve afrondingsfout van hoogstens de helft daarvan. \((1+\varepsilon)-1\) wordt 0 voor \(\varepsilon\lt\epsilon_{\mathrm{mach}}/2\).</p>
<p><b>Besluit.</b> In de voorbeelden B.3 en B.4 hieronder is de invoer exact voorstelbaar; fouten op de gegevens zelf vallen onder conditie.</p>`));

    add(root, tex`<div class="prose"><h2>Twee achterwaarts stabiele algoritmen</h2>
<p>We veronderstellen dat elke elementaire bewerking met getallen uit \(\mathcal O_{\mathrm{real}}\) exact gebeurt en dan wordt afgerond naar het dichtstbijzijnde voorstelbare getal, en dat de invoer exact voorgesteld is.</p>
<h3>Voorbeeld B.3: het inwendig product</h3>
<p>Het algoritme dat \(z=x^Ty\), \(x,y\in\mathbb R^m\), term per term van links naar rechts optelt, is achterwaarts stabiel. Het berekent</p>
$$\begin{aligned}\tilde z=\Bigl[\cdots\bigl[&(x_1y_1)(1+\eta_1)+(x_2y_2)(1+\eta_2)\bigr](1+\epsilon_2)\\&+\dots+(x_my_m)(1+\eta_m)\Bigr](1+\epsilon_m),\end{aligned}$$
<p>met \(|\eta_i|\le\epsilon_{\mathrm{mach}}\) (vermenigvuldigingen) en \(|\epsilon_j|\le\epsilon_{\mathrm{mach}}\) (optellingen). Uitwerken en hogere-orde termen verwaarlozen geeft</p>
$$\begin{aligned}\tilde z&=x_1y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\\&\quad+x_2y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m)\\&\quad+\dots+x_my_m(1+\eta_m+\epsilon_m).\end{aligned}$$
<p>Dat is het <b>exacte</b> inwendig product van \(x\) met \(\tilde y\), waarbij \(\tilde y_1=y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\), enzovoort: elke \(\tilde y_i\) verschilt relatief hoogstens \(m\epsilon_{\mathrm{mach}}\) van \(y_i\).</p>
<h3>Voorbeeld B.4: achterwaartse substitutie</h3>
<p>Los \(Rx=b\) op, met \(R\in\mathbb R^{m\times m}\) bovendriehoeks; \(R\) en \(b\) zijn het gegeven. De eerste stap geeft \(\tilde x_m=\frac{b_m}{r_{mm}}(1+\eta_1)\), \(|\eta_1|\le\epsilon_{\mathrm{mach}}\). Met \(1+\eta_1=1/(1-\eta_1)+O(\eta_1^2)\):</p>
$$\tilde r_{mm}\tilde x_m=b_m, \tag{B.4}$$
<p>met \(\tilde r_{mm}=r_{mm}(1-\eta_1)\), dus \(|\tilde r_{mm}-r_{mm}|/|r_{mm}|\le\epsilon_{\mathrm{mach}}\). De tweede stap berekent</p>
$$\tilde x_{m-1}=\frac{\bigl(b_{m-1}-r_{m-1,m}\tilde x_m(1+\eta_2)\bigr)(1+\epsilon_1)}{r_{m-1,m-1}}(1+\eta_3),$$
<p>met \(|\eta_2|,|\eta_3|,|\epsilon_1|\le\epsilon_{\mathrm{mach}}\). Dezelfde truc voor \(1+\epsilon_1\) en \(1+\eta_3\) geeft \(\tilde r_{m-1,m-1}\tilde x_{m-1}+\tilde r_{m-1,m}\tilde x_m=b_{m-1}\), met \(\tilde r_{m-1,m-1}=r_{m-1,m-1}(1-\epsilon_1-\eta_3)\) en \(\tilde r_{m-1,m}=r_{m-1,m}(1+\eta_2)\):</p>
$$\begin{aligned}&\frac{|\tilde r_{m-1,m-1}-r_{m-1,m-1}|}{|r_{m-1,m-1}|}\le2\epsilon_{\mathrm{mach}},\\&\frac{|\tilde r_{m-1,m}-r_{m-1,m}|}{|r_{m-1,m}|}\le\epsilon_{\mathrm{mach}}.\end{aligned} \tag{B.5}$$
<p>Zo verder: de berekende \(\tilde x\) voldoet exact aan \((R+\delta R)\tilde x=b\), met elementsgewijs \(|\delta r_{ij}|\le c_{ij}\,\epsilon_{\mathrm{mach}}\,|r_{ij}|\), waarbij \(c_{ij}=m-j+1\) op en boven de diagonaal: in rij \(i\) de getallen \(m-i+1,\ m-i,\dots,1\). Bijvoorbeeld voor \(m=3\): \(c\) heeft rijen \((3,2,1)\), \((\cdot,2,1)\), \((\cdot,\cdot,1)\). \(\tilde x\) is dus de exacte oplossing voor de invoer \((R+\delta R,\ b)\).</p>
<p><b>Opmerking B.1.</b> Beide algoritmen zijn ook achterwaarts stabiel met complexe getallen; de analyse is dan ingewikkelder, omdat complexe bewerkingen uit reële bestaan.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, achterwaarts stabiel, maar niet voorwaarts</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(\kappa\) tot ongeveer \(10^{5.5}\) houd je nog drie cijfers. Bij \(\kappa\approx10^6\) stijgt de voorwaartse fout boven \(10^{-3}\). De blauwe punten blijven op hoogte \(\epsilon\), wat \(\kappa\) ook is. Dat is achterwaartse stabiliteit. De rode punten volgen de schuine lijn \(\kappa\cdot\epsilon\), want voorwaartse fout is ongeveer conditie maal achterwaartse fout. Het algoritme doet niets fout. Achterwaartse substitutie is ook achterwaarts stabiel (Voorbeeld B.4), maar hier blijft zelfs de voorwaartse fout klein. De fout \(\delta R\) is elementsgewijs klein, en voor driehoeksmatrices is de bijhorende conditie vaak veel kleiner dan \(\kappa\). \(\kappa\cdot\epsilon\) is een bovengrens, geen voorspelling.</p></div>`);
    add(root, tex`<div class="prose"><h2>Conditie en stabiliteit samen</h2></div>`);
    add(root, B('voorbeeld', ': goed probleem, instabiele formule', tex`<p><b>Gegeven.</b> \(f(\delta)=(1-\cos\delta)/\delta^2\).</p>
<p>De limiet in \(\delta=0\) is \(\tfrac12\); omdat \(1-\cos\delta=2\sin^2(\delta/2)\) is \(f(\delta)=\tfrac12\bigl(\sin(\delta/2)/(\delta/2)\bigr)^2\), een gladde, goed geconditioneerde functie.</p>
<p>Voor \(\delta=10^{-8}\) is \(1-\cos\delta\approx\delta^2/2=5\cdot10^{-17}\), kleiner dan \(\epsilon_{\mathrm{mach}}/2\): \(\cos(10^{-8})\) wordt afgerond naar 1, en de formule geeft 0 in plaats van \(\approx\tfrac12\).</p>
<p><b>Besluit.</b> Het probleem is goed geconditioneerd; de aftrekking \(1-\cos\delta\) (een slecht geconditioneerde tussenstap) vernietigt alle juiste cijfers. De herschreven formule is stabiel.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, twee formules voor dezelfde functie</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(\delta=10^{-8}\) is \(1-\cos\delta\approx5\cdot10^{-17}\), kleiner dan \(\epsilon_{\mathrm{mach}}/2\). Dus \(\cos\delta\) wordt afgerond naar 1 en de formule geeft 0. Al eerder verliest ze ongeveer \(2|\log_{10}\delta|\) cijfers. De fout groeit als \(\epsilon/\delta^2\), omdat \(1-\cos\delta\) een verschil van bijna gelijke getallen is. Het probleem zelf is goed geconditioneerd. Enkel de tussenstap is slecht. De herschreven formule vermijdt die aftrekking en is voor elke \(\delta\) juist tot op machineprecisie.</p></div>`);
    add(root, B('voorbeeld', ': slecht probleem, stabiel algoritme', tex`<p><b>Gegeven.</b> Een kleinste-kwadratenprobleem met \(\kappa_2(A)=10^{10}\), opgelost met Householder-QR.</p>
<p>QR is achterwaarts stabiel, maar de voorwaartse fout is van de orde \(\kappa\,\epsilon_{\mathrm{mach}}\approx10^{10}\cdot10^{-16}=10^{-6}\). Een klein residu bewijst dan niet dat \(\hat x\) zes juiste cijfers heeft: het residu kan klein zijn terwijl \(\hat x-x\) dat niet is.</p>
<p><b>Besluit.</b> Stabiliteit neemt de slechte conditie van het probleem niet weg.</p>`));
    add(root, B('voorbeeld', ': verwachte voorwaartse fout', tex`<p><b>Gegeven.</b> Een achterwaarts stabiel algoritme, \(\kappa=10^{10}\), \(\epsilon_{\mathrm{mach}}\sim10^{-16}\).</p>
<p>Verwacht een relatieve fout van ongeveer \(10^{-6}\) op de uitkomst, niet \(10^{-16}\). Wil je meer cijfers, dan moet je het probleem herformuleren (betere basis, schaling, orthogonalisatie) en zo \(\kappa\) verkleinen; enkel in hogere precisie rekenen pakt de oorzaak niet aan.</p>
<p><b>Besluit.</b> Voorwaartse fout ≈ conditie × achterwaartse fout.</p>`));
    ui.quiz(root, { q: 'Een achterwaarts stabiel algoritme in dubbele precisie lost een probleem met κ = 10⁶ op. Hoeveel juiste beduidende cijfers mag je ongeveer verwachten?',
      opts: ['ongeveer 10', 'ongeveer 16', 'ongeveer 6', 'geen'], correct: 0,
      why: 'Voorwaartse fout ≈ κ · ε ≈ 10⁶ · 10⁻¹⁶ = 10⁻¹⁰: ongeveer tien juiste cijfers.' });
  },
  kern: [
    tex`Voorwaarts stabiel (B.2): relatieve fout op \(f\) is \(O(\epsilon_{\mathrm{mach}})\); zelden haalbaar.`,
    tex`Achterwaarts stabiel (B.3): \(\tilde f(x)=f(\tilde x)\) met \(\|\tilde x-x\|/\|x\|=O(\epsilon_{\mathrm{mach}})\); dan voorwaartse fout \(=O(K\epsilon_{\mathrm{mach}})\).`,
    tex`Inwendig product en achterwaartse substitutie zijn achterwaarts stabiel: \((R+\delta R)\tilde x=b\), \(|\delta r_{ij}|\le(m-j+1)\epsilon|r_{ij}|\).`,
    tex`Conditie = probleem, stabiliteit = algoritme; aftrekking van bijna gelijke getallen in een tussenstap maakt een algoritme instabiel.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Je rekent in dubbele precisie met een achterwaarts stabiel algoritme en \(\kappa=10^{12}\). Welke relatieve fout verwacht je? En in enkele precisie (\(\epsilon\approx6\cdot10^{-8}\))?</p>`,
      a: tex`<p>Dubbel: \(\approx10^{12}\cdot10^{-16}=10^{-4}\), vier cijfers. Enkel: \(10^{12}\cdot6\cdot10^{-8}\gg1\): geen enkel juist cijfer.</p>` },
    { t: 'reken', q: tex`<p>Herschrijf \(\sqrt{x+1}-\sqrt x\) voor grote \(x\) tot een stabiele formule.</p>`,
      a: tex`<p>Vermenigvuldig met de toegevoegde: \(\sqrt{x+1}-\sqrt x=\dfrac1{\sqrt{x+1}+\sqrt x}\). Geen aftrekking van bijna gelijke getallen meer.</p>` },
    { t: 'begrip', q: tex`<p>Waarom eist men meestal achterwaartse in plaats van voorwaartse stabiliteit?</p>`,
      a: tex`<p>Bij een slecht geconditioneerd probleem gedragen de afrondingsfouten in de eerste stappen zich als fouten op de invoer; die worden met \(K\) versterkt. Een kleine voorwaartse fout is dan onhaalbaar voor elk algoritme. Achterwaartse stabiliteit vraagt het beste wat mogelijk is: een fout van de orde \(K\epsilon\).</p>` },
    { t: 'begrip', q: tex`<p>Interpreteer het resultaat van Voorbeeld B.3 als achterwaartse fout. Op welke invoer leg je de fout, en hoe groot is ze?</p>`,
      a: tex`<p>Het berekende \(\tilde z\) is exact \(x^T\tilde y\), met \(|\tilde y_i-y_i|\le(m-i+2)\epsilon|y_i|\) (en \(m\epsilon\) voor \(i=1\)). De fout zit volledig op \(y\), relatief \(O(m\epsilon_{\mathrm{mach}})\); \(x\) blijft ongewijzigd.</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat de eerste twee stappen van achterwaartse substitutie achterwaarts stabiel zijn, en leid (B.4) en (B.5) af.</p>`,
      a: tex`<p>Zie Voorbeeld B.4: \(\tilde x_m=\frac{b_m}{r_{mm}}(1+\eta_1)\) en \(1+\eta_1\approx1/(1-\eta_1)\) geven \(r_{mm}(1-\eta_1)\tilde x_m=b_m\). In stap twee brengen \((1+\epsilon_1)(1+\eta_3)\approx1/(1-\epsilon_1-\eta_3)\) de fouten naar \(r_{m-1,m-1}\) (relatief \(\le2\epsilon\)), en \(1+\eta_2\) naar \(r_{m-1,m}\) (relatief \(\le\epsilon\)).</p>` },
  ],
});
