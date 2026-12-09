/* =====================================================================
   Hoofdstuk 1 · stap 3: Veeltermbenaderingen van e^x (§1.4.1)
   ===================================================================== */
/* foutfiguur bij Figuur 1.2 en 1.3: kies de graad, de fout r(x) = e^x − y_n(x) op [−1, 1] wordt geplot.
   Heel kleine fouten krijgen een schaalfactor op de y-as (zoals "× 10⁻³" in de cursus). */
const errFig = (root, rOf, aria) => {
  const fig = add(root, '<figure class="fig-plot" style="max-width:640px"><div class="controls"></div><div></div></figure>');
  const c = fig.children[0], out = fig.children[1], xs = linspace(-1, 1, 401), NMAX = 10;
  const supS = k => String(k).replace('-', '⁻').split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d] || d).join('');
  c.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;width:100%"><span class="sl-t">graad</span><div role="group" aria-label="graad van de benadering" style="display:flex;gap:4px;flex-wrap:wrap">${Array.from({ length: NMAX }, (_, k) => `<button type="button" data-g="${k + 1}" style="min-width:28px;height:30px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:14px;cursor:pointer;padding:0 5px">${k + 1}</button>`).join('')}</div><span class="b-max" style="margin-left:auto;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums"></span></div>`);
  const bs = [...c.querySelectorAll('[data-g]')], mx = c.querySelector('.b-max');
  const draw = n => {
    const r = rOf(n), ys = xs.map(r), M = Math.max(...ys.map(Math.abs)) || 1;
    const p = Math.floor(Math.log10(M)), sc = p <= -2 ? 10 ** -p : 1;
    const lo = Math.min(0, ...ys) * sc, hi = Math.max(0, ...ys) * sc, pd = 0.08 * (hi - lo || 1);
    out.innerHTML = ui.plot({ x: [-1, 1], y: [lo - pd, hi + pd], xlabel: 'x', ylabel: sc === 1 ? 'r(x)' : `r(x) × 10${supS(p)}`, height: 240, aria, series: [
      { pts: xs.map((x, i) => [x, ys[i] * sc]), color: 'var(--accent)', width: 2.2 }] });
    const [a, b] = M.toExponential(1).split('e');
    mx.textContent = `grootste |r(x)| ${M >= 0.01 ? M.toFixed(3) : `${a}·10${supS(+b)}`}`;
    bs.forEach((x, i) => { const on = i + 1 === n; x.style.background = on ? 'var(--accent)' : 'var(--surface)'; x.style.color = on ? '#fff' : 'var(--ink)'; x.style.borderColor = on ? 'var(--accent)' : 'var(--line)'; x.setAttribute('aria-pressed', String(on)); });
  };
  c.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) draw(+b.dataset.g); });
  draw(4);
};
/* Maclaurinveelterm en interpolerende veelterm in n+1 equidistante punten, telkens van graad n */
const fact = k => (k <= 1 ? 1 : k * fact(k - 1));
const rTaylor = n => x => Math.exp(x) - Array.from({ length: n + 1 }, (_, k) => x ** k / fact(k)).reduce((a, b) => a + b, 0);
const DENSE = linspace(-1, 1, 1001), GCHEB = Array.from({ length: 400 }, (_, j) => Math.cos((j + 0.5) * Math.PI / 400)); // Gauss-Chebyshev-punten = gewicht 1/sqrt(1-x^2)
const rLsq = pts => n => { const c = lsq(Array.from({ length: n + 1 }, (_, k) => x => x ** k), pts, pts.map(Math.exp)); return x => Math.exp(x) - polyval(c, x); };
const rInterp = n => { const xi = linspace(-1, 1, n + 1), p = lagrange(xi, xi.map(Math.exp)); return x => Math.exp(x) - p(x); };

lessons.push({
  id: 'h1-ex', title: 'Vier veeltermbenaderingen van e^x',
  lead: 'Maakt het uit hoe je een veelterm van graad 4 voor \\(e^x\\) kiest? Ja. Taylor, interpolatie, minimax en kleinste kwadraten geven elk een ander foutenverloop. Het criterium maakt het verschil.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De vorige les ging over de vraag wat je benadert, waarom en waarmee. Deze les toont waarom ook de laatste twee vragen ertoe doen, het criterium en het algoritme. We houden alles vast behalve het criterium. We benaderen \(e^x\) op het interval \([-1,1]\) telkens met een veelterm van graad 4.</p>
<p>Je ziet vier manieren. Ze geven vier verschillende veeltermen met een heel ander foutenverloop. Een afgebroken Taylorreeks is uitstekend in het midden en slecht aan de rand. Interpolatie gebruikt maar vijf punten. Minimax en kleinste kwadraten gebruiken het hele interval. Wat je hier ziet, geldt ook in het algemeen en komt later in de cursus terug.</p>

<h2>Machtreeksontwikkeling</h2>
<p>Om \(e^x\) op \([-1,1]\) te berekenen, kan je de Maclaurinreeks opstellen en afbreken. Breek ze af na de vijfde term. Dan krijg je een veelterm van graad 4.</p>
$$\begin{aligned}y_4(x)&=1+x+\frac12x^2+\frac1{3!}x^3+\frac1{4!}x^4\\&\simeq1+x+0.5\,x^2+0.16666666\,x^3+0.04166666\,x^4\end{aligned}$$
<p>Vlak bij de oorsprong voldoet die benadering wellicht. In \(x=0.1\) is de fout kleiner dan \(10^{-7}\). In \(x=1\) is ze ongeveer \(10^{-2}\), en dat is voor sommige toepassingen veel te groot. Figuur 1.2 van de cursus toont de foutenkromme</p>
$$r(x)=e^x-y_4(x).$$</div>`);
    errFig(root, rTaylor, 'fout van de Maclaurinveelterm van gekozen graad voor e^x');
    add(root, tex`<div class="prose"><p>Bij graad 4 merk je vier dingen op.</p>
<ul><li>De fout is nul in de oorsprong en stijgt monotoon in absolute waarde als \(|x|\) stijgt.</li>
<li>Rond de oorsprong verandert de fout weinig. Dat komt doordat de eerste tot de vierde afgeleide van de benadering gelijk zijn aan die van de functie.</li>
<li>De fout stijgt sneller naarmate je verder van de oorsprong gaat.</li>
<li>De grootste fout zit aan de intervalgrens \(x=1\).</li></ul>
<p>Dat verloop is typisch voor elke afgebroken Maclaurin- of Taylorreeks. In het punt waarrond je ontwikkelt, is de benadering gelijk aan de functie, en ook de eerste afgeleiden zijn gelijk. Daar is de benadering dus zeer goed. Aan de grenzen is ze het slechtst. Het nadeel is dat je vaak een hoge graad moet nemen om de fout aan de uiteinden binnen redelijke grenzen te houden. In het midden is de benadering dan veel nauwkeuriger dan gevraagd. Meestal wil je een fout die gelijkmatiger over het hele interval verspreid is.</p>
<p>Je kan de grootte van die randfout ook vooraf schatten met de restterm van Lagrange. Voor graad 4 is \(r(x)=\dfrac{e^{\xi}}{5!}x^5\) voor een \(\xi\) tussen \(0\) en \(x\). Op \([-1,1]\) is \(e^{\xi}\le e\), dus \(|r(x)|\le e/120\approx0.023\). De echte fout in \(x=1\) is \(e-\tfrac{65}{24}\approx0.0099\), van dezelfde grootte-orde.</p>
<p>Een Taylorbenadering opstellen vraagt vooral symbolisch rekenwerk. Heeft de functie een moeilijk voorschrift, dan gebruik je daarvoor best een formulemanipulator zoals Mathematica of Maple.</p>

<h2>Veelterminterpolatie</h2>
<p>Je kan ook vertrekken van een tabel met de waarden van \(e^x\) in een aantal abscissen \(x_1,\ldots,x_N\). Noem de functiewaarden \(f_1,\ldots,f_N\). De <b>interpolerende veelterm</b> van graad \(N-1\) is de veelterm \(y_{N-1}(x)\) die in elk punt \(x_i\) de waarde \(f_i\) aanneemt.</p>
$$y_{N-1}(x_i)=f_i\qquad\text{voor }i=1,\ldots,N \tag{1.7}$$
<p>Men bewijst dat die veelterm bestaat en uniek is. Je kan hem op verschillende manieren schrijven, bijvoorbeeld met gedeelde differenties of met de veeltermen van Lagrange. De interpolatieformule van Lagrange geeft een expliciete uitdrukking.</p>
$$y_{N-1}(x)=\sum_{k=1}^{N}\ell_k(x)\,f_k \tag{1.8}$$
<p>De basisfuncties \(\ell_k(x)\) zijn de <b>Lagrangeveeltermen</b> voor de gegeven abscissen. De veelterm \(\ell_k\) heeft graad \(N-1\), is \(1\) in \(x_k\) en \(0\) in de andere punten. Je vindt hem zo.</p>
$$\ell_k(x)=\frac{(x-x_1)\cdots(x-x_{k-1})(x-x_{k+1})\cdots(x-x_N)}{(x_k-x_1)\cdots(x_k-x_{k-1})(x_k-x_{k+1})\cdots(x_k-x_N)} \tag{1.9}$$
<p>De teller is nul in alle punten behalve \(x_k\). De noemer is de teller ingevuld in \(x_k\), zodat \(\ell_k(x_k)=1\). Korter schrijf je</p>
$$\ell_k(x)=\frac{\pi(x)}{(x-x_k)\,\pi'(x_k)} \tag{1.10}$$
<p>met</p>
$$\pi(x)=(x-x_1)\cdots(x-x_{N-1})(x-x_N). \tag{1.11}$$
<p>Waarom klopt (1.10)? Deel \(\pi(x)\) door \((x-x_k)\), dan hou je de teller van (1.9) over. Leid \(\pi\) af met de productregel en vul \(x_k\) in. Elke term die de factor \((x-x_k)\) nog bevat, valt weg. Wat overblijft, is \(\pi'(x_k)=\prod_{j\ne k}(x_k-x_j)\), de noemer van (1.9).</p>
<p>Om aan te sluiten bij het vorige voorbeeld neem je vijf equidistante punten in \([-1,1]\).</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Tabel 1.1, interpolatiepunten voor e^x" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">\(i\)</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(x_i\)</td><td>−1</td><td>−0.5</td><td>0</td><td>0.5</td><td>1</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(f_i\)</td><td>0.36787944</td><td>0.60653066</td><td>1.00000000</td><td>1.64872127</td><td>2.71828183</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Dat is Tabel 1.1 van de cursus. Je krijgt de vierdegraadsbenadering</p>
$$y_4(x)=1+0.997854\,x+0.499645\,x^2+0.177347\,x^3+0.043436\,x^4.$$
<p>Figuur 1.3 van de cursus toont de foutenkromme. Vergelijk ze met die van de Maclaurinreeks. De interpolerende veelterm van dezelfde graad doet het al veel beter, behalve vlak bij de oorsprong. De grootste fout is nu van grootte-orde \(0.001\) in plaats van \(0.01\).</p></div>`);
    errFig(root, rInterp, 'fout van de interpolerende veelterm van gekozen graad in equidistante punten voor e^x');
    add(root, tex`<div class="prose">
<p>Wellicht kan het nog beter met andere interpolatiepunten. Er is geen enkele reden om te denken dat equidistante punten optimaal zijn, en dat zijn ze ook niet. Hoe je de punten dan wel kiest, is voorlopig nog niet duidelijk. De demo hieronder geeft al een idee, en hoofdstuk 4 legt het uit.</p>
<p>Om interpolatie te gebruiken, moet je de functie wel nauwkeurig kunnen uitrekenen in de gekozen punten. Hoe snel dat gaat, maakt niet zoveel uit. Voor \(e^x\) kan je de reeksontwikkeling gebruiken, afgebroken na voldoende veel termen.</p></div>`);

    // ---- demo: Runge ----
    add(root, tex`<div class="prose"><h2>Demo, interpoleren met meer punten</h2>
<p>Interpoleer \(f(x)=1/(1+25x^2)\) op \([-1,1]\) in \(N\) punten, equidistant of in de Chebyshevpunten \(x_k=\cos\frac{(2k-1)\pi}{2N}\). Bij welke punten zakt de grootste fout onder \(0.1\)?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const runge = x => 1 / (1 + 25 * x * x), fineR = linspace(-1, 1, 401), NMIN = 2, NMAX = 21;
      const nodes = (N, ch) => ch ? Array.from({ length: N }, (_, k) => Math.cos((2 * k + 1) * Math.PI / (2 * N))) : linspace(-1, 1, N);
      const interp = (N, ch) => { const xs = nodes(N, ch); return lagrange(xs, xs.map(runge)); };
      const err = (N, ch) => maxAbs(x => runge(x) - interp(N, ch)(x), -1, 1, 801);
      const clip = v => Math.max(-1.5, Math.min(2.5, v));
      const fe = v => v >= 10 ? v.toFixed(0) : v >= 0.01 ? v.toFixed(v >= 1 ? 1 : 3) : v.toPrecision(2);
      const sw = (col, dash) => `<svg width="22" height="8" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:${col};stroke-width:2.6${dash ? ';stroke-dasharray:5 3' : ''}"/></svg>`;
      const card = (cls, col, dash, t) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 12px"><div style="font-size:13px;color:var(--muted);margin-bottom:6px">${sw(col, dash)}${t}</div><div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:6px;font-size:13px"><span style="color:var(--muted)">grootste fout</span><b class="${cls}" style="font-variant-numeric:tabular-nums"></b></div></div>`;
      c.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="sl-t">N</span><div role="group" aria-label="aantal interpolatiepunten" style="display:flex;gap:3px;flex-wrap:wrap">${Array.from({ length: NMAX - NMIN + 1 }, (_, k) => `<button type="button" data-n="${k + NMIN}" style="min-width:28px;height:28px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:13px;cursor:pointer;padding:0 4px;font-variant-numeric:tabular-nums">${k + NMIN}</button>`).join('')}</div></div>`);
      out.innerHTML = `<div class="r-plot"></div><div class="split" style="margin-top:10px">${card('r-e', 'var(--warm)', true, 'equidistante punten')}${card('r-c', 'var(--accent)', false, 'Chebyshevpunten')}</div>`;
      const plot = out.querySelector('.r-plot'), oE = out.querySelector('.r-e'), oC = out.querySelector('.r-c'), bs = [...c.querySelectorAll('[data-n]')];
      const draw = N => {
        const pe = interp(N, false), pc = interp(N, true), ee = err(N, false), ec = err(N, true);
        plot.innerHTML = ui.plot({ x: [-1, 1], y: [-1, 2], xlabel: 'x', ylabel: 'y', height: 260, aria: 'Runge-functie en twee interpolanten', series: [
          { pts: fineR.map(x => [x, runge(x)]), color: 'color-mix(in srgb, var(--ink) 22%, var(--surface))', width: 6 },
          { pts: fineR.map(x => [x, clip(pc(x))]), color: 'var(--accent)', width: 2 },
          { pts: fineR.map(x => [x, clip(pe(x))]), color: 'var(--warm)', dash: '6 4', width: 2.2 },
          { pts: nodes(N, false).map(x => [x, -0.82]), noLine: true, marker: true, r: 3, color: 'var(--warm)' },
          { pts: nodes(N, true).map(x => [x, -0.66]), noLine: true, marker: true, r: 3, color: 'var(--accent)' }] });
        oE.textContent = fe(ee); oE.style.color = ee < 0.1 ? 'var(--ok)' : 'var(--warm)';
        oC.textContent = fe(ec); oC.style.color = ec < 0.1 ? 'var(--ok)' : 'var(--accent)';
        bs.forEach(b => { const on = +b.dataset.n === N; b.style.background = on ? 'var(--ink)' : 'var(--surface)'; b.style.color = on ? 'var(--surface)' : 'var(--ink)'; b.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
      };
      c.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) draw(+b.dataset.n); });
      draw(7);
    }


    add(root, tex`<div class="prose"><h2>Andere benaderingscriteria</h2>
<p>Er bestaan vermoedelijk betere benaderingen dan de interpolant. Als je van de hele kromme van \(e^x\) op \([-1,1]\) maar vijf punten gebruikt, laat je veel informatie liggen. Je wil een methode die alle functiewaarden op het hele interval in rekening brengt.</p>
<p>Het meest voor de hand liggende criterium is dit. Zoek onder alle veeltermen van graad 4 de veelterm die het minst afwijkt van \(e^x\). Meer precies zoek je de veelterm waarvoor de grootste afwijking \(e^x-y_4(x)\) zo klein mogelijk is. Bepaal dus \(a_0,a_1,a_2,a_3,a_4\) zodat</p>
$$\max_{x\in[-1,1]}\bigl|e^x-(a_0+a_1x+a_2x^2+a_3x^3+a_4x^4)\bigr|\quad\text{minimaal is.} \tag{1.12}$$
<p>Dat heet het <b>minimaxcriterium</b>. Het leidt tot een vrij moeilijk minimalisatieprobleem, hier in de vijfdimensionale ruimte van de \((a_0,a_1,a_2,a_3,a_4)\).</p>
<p>Een ander criterium gebruikt ook alle functiewaarden op het hele interval.</p>
$$\begin{aligned}\text{minimaliseer}\quad\int_{-1}^{1}w(x)\bigl(e^x-{}&(a_0+a_1x+a_2x^2\\&+a_3x^3+a_4x^4)\bigr)^2\,dx\end{aligned} \tag{1.13}$$
<p>Hier is \(w(x)\) een strikt positieve functie. Daarmee geef je sommige punten of stukken van het interval meer of minder gewicht. Waar \(w(x)\) groot is, sluit de benadering dichter aan bij de functie. Je noemt \(w(x)\) de <b>gewichtsfunctie</b>, en het criterium heet het <b>kleinste-kwadratencriterium</b>. Ook dat geeft een minimalisatieprobleem. Je zal verder zien dat het veel gemakkelijker op te lossen is dan het minimaxprobleem.</p>
<p>De cursus geeft alvast de oplossing. Met \(w(x)\equiv1\) vind je</p>
$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x\\&+0.499352\,x^2+0.176139\,x^3+0.043597\,x^4.\end{aligned} \tag{1.14}$$
<p>Figuur 1.4 van de cursus toont de fout. Ze is nog altijd het grootst aan de randen van het interval.</p></div>`);
    errFig(root, rLsq(DENSE), 'fout van de kleinste-kwadratenbenadering met w = 1 van gekozen graad voor e^x');
    add(root, tex`<div class="prose"><p>Ter vergelijking neem je ook de gewichtsfunctie</p>
$$w(x)=\frac1{\sqrt{1-x^2}}. \tag{1.15}$$
<p>Die geeft een zeer groot gewicht aan de randen van het interval. Ze heet de <b>Chebyshev-gewichtsfunctie</b>. De benadering wordt dan</p>
$$\begin{aligned}y_4(x)={}&1.000048+0.997308\,x\\&+0.499197\,x^2+0.177347\,x^3+0.043794\,x^4.\end{aligned} \tag{1.16}$$
<p>De coëfficiënten van (1.16) verschillen maar weinig van die van (1.14). Toch is de nauwkeurigheid veel beter. De grootste fout is ongeveer \(0.00059\) in plaats van \(0.0012\). Figuur 1.5 van de cursus toont dat de fout zeer gelijkmatig over het interval verspreid is.</p></div>`);
    errFig(root, rLsq(GCHEB), 'fout van de kleinste-kwadratenbenadering met Chebyshevgewicht van gekozen graad voor e^x');

    // ---- demo: de vier methodes ----
    add(root, tex`<div class="prose"><h2>Demo, vier criteria naast elkaar</h2>
<p>Taylor, interpolatie in equidistante punten, kleinste kwadraten met \(w\equiv1\) en kleinste kwadraten met het Chebyshevgewicht (1.15) geven elk een veelterm van graad \(n\) voor \(e^x\) op \([-1,1]\). Vanaf welke graad zijn alle vier de fouten kleiner dan \(10^{-3}\)?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fine = linspace(-1, 1, 401), NMAX = 8;
      const R = [rTaylor, rInterp, rLsq(DENSE), rLsq(GCHEB)];
      const NAMES = ['Taylor', 'interpolatie', 'KK, w = 1', 'KK, Chebyshev'], COLS = ['var(--hot)', 'var(--warm)', 'var(--accent)', 'var(--ok)'];
      const supS = k => String(k).replace('-', '⁻').split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d] || d).join('');
      const fe = v => { const [a, b] = v.toExponential(1).split('e'); return v >= 0.01 ? v.toFixed(3) : `${a}·10${supS(+b)}`; };
      const sw = col => `<svg width="18" height="8" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><line x1="1" y1="4" x2="17" y2="4" style="stroke:${col};stroke-width:2.8"/></svg>`;
      c.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="sl-t">graad</span><div role="group" aria-label="graad" style="display:flex;gap:4px;flex-wrap:wrap">${Array.from({ length: NMAX }, (_, k) => `<button type="button" data-g="${k + 1}" style="min-width:30px;height:30px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:14px;cursor:pointer;padding:0 6px">${k + 1}</button>`).join('')}</div></div>`);
      out.innerHTML = `<div class="v-plot"></div><div style="font-size:12.5px;color:var(--muted);margin-top:10px">grootste fout op [−1, 1]</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:4px">${NAMES.map((t, i) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:8px 10px"><div style="font-size:12.5px;color:var(--muted);margin-bottom:4px;white-space:nowrap">${sw(COLS[i])}${t}</div><b class="v-e" style="font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap"></b></div>`).join('')}</div>`;
      const plot = out.querySelector('.v-plot'), eo = [...out.querySelectorAll('.v-e')], bs = [...c.querySelectorAll('[data-g]')];
      const draw = n => {
        const rs = R.map(r => r(n)), errs = rs.map(r => maxAbs(r, -1, 1, 1001));
        const E = Math.max(...errs.slice(1)) * 1.3, p = Math.floor(Math.log10(E)), sc = p <= -2 ? 10 ** -p : 1;
        plot.innerHTML = ui.plot({ x: [-1, 1], y: [-E * sc, E * sc], xlabel: 'x', ylabel: sc === 1 ? 'fout' : `fout × 10${supS(p)}`, height: 250, aria: 'fout van vier benaderingen', series:
          rs.map((r, i) => ({ pts: fine.map(x => [x, Math.max(-3 * E, Math.min(3 * E, r(x))) * sc]), color: COLS[i], width: 2 })) });
        errs.forEach((v, i) => { eo[i].textContent = (v < 1e-3 ? '✓ ' : '') + fe(v); eo[i].style.color = v < 1e-3 ? 'var(--ink)' : 'var(--muted)'; });
        bs.forEach((b, i) => { const on = i + 1 === n; b.style.background = on ? 'var(--ink)' : 'var(--surface)'; b.style.color = on ? 'var(--surface)' : 'var(--ink)'; b.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
      };
      c.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) draw(+b.dataset.g); });
      draw(4);
    }


    add(root, tex`<div class="prose"><h2>Elk criterium meet iets anders</h2>
<p>Een klein voorbeeld maakt duidelijk dat elk criterium optimaal is voor zijn eigen maat. Benader \(e^x\) op \([0,1]\) door één constante \(a\).</p>
<p>Bij <b>minimax</b> neem je het midden van het bereik \([1,e]\). Dan is \(a_\infty=\tfrac{1+e}2\approx1.859\) en is de grootste fout \(\tfrac{e-1}2\approx0.859\).</p>
<p>Bij <b>kleinste kwadraten</b> met \(w\equiv1\) leid je \(\int_0^1(e^x-a)^2\,dx\) af naar \(a\) en stel je dat gelijk aan nul. Je vindt het gemiddelde \(a_2=\int_0^1e^x\,dx=e-1\approx1.718\). De grootste fout is dan \(|e-a_2|=1\), groter dan \(0.859\). De kwadratische fout is wel de kleinste.</p></div>`);
    ui.quiz(root, { q: 'Waarom is een afgebroken Taylorreeks meestal geen goede benadering op een heel interval?',
      opts: ['Omdat ze niet door de functiewaarden gaat.', 'Omdat de fout geconcentreerd is aan de randen. Om die klein te krijgen heb je een hoge graad nodig, terwijl het midden al veel te nauwkeurig is.', 'Omdat de coëfficiënten moeilijk te berekenen zijn.'], correct: 1,
      why: 'Taylor is perfect rond het ontwikkelpunt, want alle afgeleiden tot graad \\(n\\) kloppen daar. Aan de rand is de fout het grootst. Een criterium dat het hele interval gebruikt, spreidt de fout gelijkmatiger.' });
  },
});
