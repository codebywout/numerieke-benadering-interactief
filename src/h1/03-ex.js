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
<p><b>De vraag.</b> Interpoleer \(f(x)=1/(1+25x^2)\) op \([-1,1]\) in \(N\) punten. Lukt het om de grootste fout onder \(0.1\) te krijgen met equidistante knooppunten? En met de Chebyshevknooppunten \(x_k=\cos\frac{(2k-1)\pi}{2N}\), hoeveel punten heb je dan nodig?</p>
<p><b>Wat je ziet.</b> Links de functie (zwart) en de twee interpolanten, met equidistante punten (oranje) en met Chebyshevpunten (blauw). Rechts de grootste fout voor elke \(N\) van 2 tot 21, op een logaritmische schaal. De stippen horen bij de gekozen \(N\). De stippellijn staat op \(0.1\).</p>
<p><b>Probeer dit.</b> Verhoog \(N\) stap voor stap en volg de twee stippen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const runge = x => 1 / (1 + 25 * x * x), fineR = linspace(-1, 1, 401);
      const nodes = (N, ch) => ch ? Array.from({ length: N }, (_, k) => Math.cos((2 * k + 1) * Math.PI / (2 * N))) : linspace(-1, 1, N);
      const interp = (N, ch) => { const xs = nodes(N, ch); return lagrange(xs, xs.map(runge)); };
      const err = (N, ch) => maxAbs(x => runge(x) - interp(N, ch)(x), -1, 1, 801);
      const EE = [], EC = [];
      for (let N = 2; N <= 21; N++) { EE.push([N, err(N, false)]); EC.push([N, err(N, true)]); }
      const clip = v => Math.max(-1.5, Math.min(2.5, v));
      const draw = N => {
        const pe = interp(N, false), pc = interp(N, true), ee = EE[N - 2][1], ec = EC[N - 2][1], ok = ec < 0.1;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1, 1], y: [-1, 2], xlabel: 'x', ylabel: 'y', height: 240, aria: 'Runge-functie en twee interpolanten', series: [
          { pts: fineR.map(x => [x, runge(x)]), color: 'var(--ink)', label: 'f' },
          { pts: fineR.map(x => [x, clip(pe(x))]), color: 'var(--warm)', width: 2, label: 'equidistant' },
          { pts: fineR.map(x => [x, clip(pc(x))]), color: 'var(--accent)', width: 2, label: 'Chebyshev' },
          { pts: nodes(N, false).map(x => [x, -0.85]), noLine: true, marker: true, r: 3, color: 'var(--warm)' },
          { pts: nodes(N, true).map(x => [x, -0.7]), noLine: true, marker: true, r: 3, color: 'var(--accent)' }] })}</div><div>${ui.plot({ x: [2, 21], y: [1e-2, 100], ylog: true, xticks: [2, 5, 8, 11, 14, 17, 21], xlabel: 'N', ylabel: 'grootste fout', height: 240, aria: 'grootste fout per N', series: [
          { pts: EE, color: 'var(--warm)', marker: true, r: 2.5, label: 'equidistant' },
          { pts: EC, color: 'var(--accent)', marker: true, r: 2.5, label: 'Chebyshev' },
          { pts: [[2, 0.1], [21, 0.1]], color: 'var(--muted)', dash: '4 3', width: 1.2, label: '0.1' },
          { pts: [[N, ee]], noLine: true, marker: true, r: 6, color: 'var(--warm)' },
          { pts: [[N, ec]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met ${N} Chebyshevpunten is de grootste fout ${nl(ec, 3)}, onder 0.1. Met ${N} equidistante punten is ze ${nl(ee, 2)}. Equidistant haalt 0.1 nooit, de beste is N = 8 met 0.25.`
            : `Met N = ${N} is de grootste fout ${nl(ee, 3)} bij equidistante punten en ${nl(ec, 3)} bij Chebyshevpunten. Geen van beide zit onder 0.1.`, ok);
      };
      const sl = ui.slider(c, { label: 'N', min: 2, max: 21, step: 1, value: 7, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 13));
      draw(7);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met equidistante punten lukt het niet. De fout is het kleinst bij \(N=8\), ongeveer \(0.25\). Daarna wordt ze groter. Bij \(N=21\) is ze bijna \(60\). De interpolant schommelt steeds wilder aan de randen. Dat is het verschijnsel van Runge. Met Chebyshevpunten daalt de fout wel, ook al schommelt ze licht tussen even en oneven \(N\). Vanaf \(N=13\) zit ze onder \(0.1\). Die punten liggen dichter bij elkaar aan de randen, precies waar de equidistante interpolant ontspoort. Meer gegevens helpen dus enkel als je ze op de goede plaats neemt. Hoofdstuk 4 legt uit waarom.</p></div>`);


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
<p>Figuur 1.4 van de cursus toont de fout. Ze is nog altijd het grootst aan de randen van het interval. Ter vergelijking neem je ook de gewichtsfunctie</p>
$$w(x)=\frac1{\sqrt{1-x^2}}. \tag{1.15}$$
<p>Die geeft een zeer groot gewicht aan de randen van het interval. Ze heet de <b>Chebyshev-gewichtsfunctie</b>. De benadering wordt dan</p>
$$\begin{aligned}y_4(x)={}&1.000048+0.997308\,x\\&+0.499197\,x^2+0.177347\,x^3+0.043794\,x^4.\end{aligned} \tag{1.16}$$
<p>De coëfficiënten van (1.16) verschillen maar weinig van die van (1.14). Toch is de nauwkeurigheid veel beter. De grootste fout is ongeveer \(0.00059\) in plaats van \(0.0012\). Figuur 1.5 van de cursus toont dat de fout zeer gelijkmatig over het interval verspreid is.</p>
<p>Twee kleine fouten in de cursus. Ze verwijst hier naar "figuur 4.2", "figuur 4.3" en "(4.26)". Bedoeld zijn Figuur 1.4, Figuur 1.5 en (1.14). En als je (1.16) herberekent, vind je als constante term \(1.000045\) in plaats van \(1.000048\). De grootste fouten kloppen wel.</p></div>`);

    // ---- demo: de vier methodes ----
    add(root, tex`<div class="prose"><h2>Demo, vier criteria naast elkaar</h2>
<p><b>De vraag.</b> Taylor, interpolatie in equidistante punten, kleinste kwadraten met \(w\equiv1\) en kleinste kwadraten met het Chebyshevgewicht (1.15) geven elk een veelterm van graad \(n\) voor \(e^x\) op \([-1,1]\). Vanaf welke graad is de grootste fout van alle vier kleiner dan \(10^{-3}\)?</p>
<p><b>Wat je ziet.</b> Links de fout \(e^x-y_n(x)\) van de vier veeltermen, zoals in Figuren 1.2 tot 1.5. Rechts de grootste fout op \([-1,1]\) voor elke graad, op een logaritmische schaal. De stippen horen bij de gekozen graad. De stippellijn staat op \(10^{-3}\).</p>
<p><b>Probeer dit.</b> Begin bij graad 4, het voorbeeld uit de tekst. Kijk links waar elke fout groot is. Verhoog dan de graad tot alle stippen onder de stippellijn liggen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fact = k => (k < 2 ? 1 : k * fact(k - 1));
      const fine = linspace(-1, 1, 401), dense = linspace(-1, 1, 1001);
      const M = 400, cheb = Array.from({ length: M }, (_, j) => Math.cos((j + 0.5) * Math.PI / M));
      const methods = n => {
        const mon = Array.from({ length: n + 1 }, (_, k) => x => x ** k);
        const taylor = x => polyval(Array.from({ length: n + 1 }, (_, k) => 1 / fact(k)), x);
        const xi = linspace(-1, 1, n + 1), interp = lagrange(xi, xi.map(Math.exp));
        const cl = lsq(mon, dense, dense.map(Math.exp)), cc = lsq(mon, cheb, cheb.map(Math.exp)); // Gauss-Chebyshev-punten = gewicht 1/sqrt(1-x^2)
        return [taylor, interp, x => polyval(cl, x), x => polyval(cc, x)];
      };
      const NAMES = ['Taylor', 'interpolatie', 'KK, w = 1', 'KK, Chebyshevgewicht'], COLS = ['var(--hot)', 'var(--warm)', 'var(--accent)', 'var(--ok)'];
      const ERR = [[], [], [], []];
      for (let n = 1; n <= 8; n++) methods(n).forEach((g, i) => ERR[i].push([n, maxAbs(x => Math.exp(x) - g(x), -1, 1, 1001)]));
      const draw = n => {
        const gs = methods(n), errs = ERR.map(e => e[n - 1][1]);
        const E = Math.max(...errs.slice(1)) * 1.3, worst = Math.max(...errs), ok = worst < 1e-3;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1, 1], y: [-E, E], xlabel: 'x', ylabel: 'fout', height: 240, aria: 'fout van vier benaderingen', series:
          gs.map((g, i) => ({ pts: fine.map(x => [x, Math.max(-3 * E, Math.min(3 * E, Math.exp(x) - g(x)))]), color: COLS[i], width: 2, label: NAMES[i] })) })}</div><div>${ui.plot({ x: [1, 8], y: [1e-9, 1], ylog: true, xticks: [1, 2, 3, 4, 5, 6, 7, 8], xlabel: 'graad n', ylabel: 'grootste fout', height: 240, aria: 'grootste fout per graad', series: [
          ...ERR.map((e, i) => ({ pts: e, color: COLS[i], width: 1.6, marker: true, r: 2 })),
          { pts: [[1, 1e-3], [8, 1e-3]], color: 'var(--muted)', dash: '4 3', width: 1.2, label: '10⁻³' },
          ...errs.map((v, i) => ({ pts: [[n, v]], noLine: true, marker: true, r: 5.5, color: COLS[i] }))] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij graad ${n} zijn alle vier de fouten kleiner dan 10⁻³. Taylor blijft de slechtste met ${errs[0].toExponential(1)}, het Chebyshevgewicht de beste met ${errs[3].toExponential(1)}.`
            : `Bij graad ${n} is de grootste fout ${errs[0].toExponential(1)} voor Taylor, ${errs[1].toExponential(1)} voor interpolatie, ${errs[2].toExponential(1)} voor KK en ${errs[3].toExponential(1)} met het Chebyshevgewicht. ${errs.filter(v => v >= 1e-3).length === 1 ? 'Enkel Taylor zit nog boven 10⁻³.' : 'Nog niet alle vier onder 10⁻³.'}`, ok);
      };
      const sl = ui.slider(c, { label: 'graad n', min: 1, max: 8, step: 1, value: 4, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 6));
      draw(4);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf graad 6. De drie criteria die het hele interval gebruiken zitten al bij graad 5 onder \(10^{-3}\), maar Taylor heeft een graad meer nodig. Links zie je waarom. Taylor is uitstekend rond \(x=0\) en slecht aan de rand, want alle afgeleiden kloppen enkel in het ontwikkelpunt. Interpolatie en kleinste kwadraten met \(w\equiv1\) spreiden de fout, maar ze is nog het grootst aan de randen. Het Chebyshevgewicht laat de randen zwaar doorwegen. Daardoor zijn de toppen van de fout bijna even hoog. Zo'n gelijkmatig verdeelde fout is typisch voor de minimaxbenadering (1.12). De kleinste-kwadratenbenaderingen zijn hier berekend op een fijn rooster. Voor het Chebyshevgewicht zijn dat de punten \(\cos((j+\tfrac12)\pi/M)\), wat precies overeenkomt met de integraal met gewicht \(1/\sqrt{1-x^2}\).</p></div>`);


    add(root, tex`<div class="prose"><h2>Elk criterium meet iets anders</h2>
<p>Een klein voorbeeld maakt duidelijk dat elk criterium optimaal is voor zijn eigen maat. Benader \(e^x\) op \([0,1]\) door één constante \(a\).</p>
<p>Bij <b>minimax</b> neem je het midden van het bereik \([1,e]\). Dan is \(a_\infty=\tfrac{1+e}2\approx1.859\) en is de grootste fout \(\tfrac{e-1}2\approx0.859\).</p>
<p>Bij <b>kleinste kwadraten</b> met \(w\equiv1\) leid je \(\int_0^1(e^x-a)^2\,dx\) af naar \(a\) en stel je dat gelijk aan nul. Je vindt het gemiddelde \(a_2=\int_0^1e^x\,dx=e-1\approx1.718\). De grootste fout is dan \(|e-a_2|=1\), groter dan \(0.859\). De kwadratische fout is wel de kleinste.</p></div>`);
    ui.quiz(root, { q: 'Waarom is een afgebroken Taylorreeks meestal geen goede benadering op een heel interval?',
      opts: ['Omdat ze niet door de functiewaarden gaat.', 'Omdat de fout geconcentreerd is aan de randen. Om die klein te krijgen heb je een hoge graad nodig, terwijl het midden al veel te nauwkeurig is.', 'Omdat de coëfficiënten moeilijk te berekenen zijn.'], correct: 1,
      why: 'Taylor is perfect rond het ontwikkelpunt, want alle afgeleiden tot graad \\(n\\) kloppen daar. Aan de rand is de fout het grootst. Een criterium dat het hele interval gebruikt, spreidt de fout gelijkmatiger.' });
  },
});
