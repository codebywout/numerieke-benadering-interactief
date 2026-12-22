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
    add(root, tex`<div class="prose"><h2>Machtreeksontwikkeling</h2>
<p>We benaderen \(e^x\) op \([-1,1]\) telkens met een veelterm van graad 4. Enkel het criterium verandert. De eerste manier is de Maclaurinreeks afbreken na de vijfde term.</p>$$\begin{aligned}y_4(x)&=1+x+\frac12x^2+\frac1{3!}x^3+\frac1{4!}x^4\\&\simeq1+x+0.5\,x^2+0.16666666\,x^3+0.04166666\,x^4\end{aligned}$$
<p>In \(x=0.1\) is de fout kleiner dan \(10^{-7}\). In \(x=1\) is ze ongeveer \(10^{-2}\), voor sommige toepassingen veel te groot. Figuur 1.2 van de cursus toont de foutenkromme</p>$$r(x)=e^x-y_4(x).$$</div>`);
    errFig(root, rTaylor, 'fout van de Maclaurinveelterm van gekozen graad voor e^x');
    add(root, tex`<div class="prose"><p>Het verloop bij graad 4 is typisch voor elke afgebroken Taylorreeks.</p>
<ul><li><b>Zeer goed rond de oorsprong.</b> Daar zijn de functiewaarde en de eerste vier afgeleiden gelijk aan die van \(e^x\).</li>
<li><b>Slecht aan de rand.</b> De fout stijgt met \(|x|\), steeds sneller, en is het grootst in \(x=1\).</li></ul>
<p>Om de fout aan de rand klein te krijgen, heb je dus een hoge graad nodig. In het midden is de benadering dan veel nauwkeuriger dan gevraagd. Meestal wil je een fout die gelijkmatiger over het interval verspreid is.</p>
<p>Het opstellen vraagt vooral symbolisch rekenwerk. Bij een moeilijk voorschrift gebruik je best een formulemanipulator zoals Mathematica of Maple.</p>
<h2>Veelterminterpolatie</h2>
<p>Vertrek nu van de waarden \(f_1,\ldots,f_N\) in de abscissen \(x_1,\ldots,x_N\). De <b>interpolerende veelterm</b> \(y_{N-1}\) van graad \(N-1\) gaat door al die punten.</p>$$y_{N-1}(x_i)=f_i\qquad\text{voor }i=1,\ldots,N \tag{1.7}$$
<p>Die veelterm bestaat en is uniek. Je kan hem schrijven met gedeelde differenties, of met de formule van Lagrange.</p>$$y_{N-1}(x)=\sum_{k=1}^{N}\ell_k(x)\,f_k \tag{1.8}$$
<p>De <b>Lagrangeveelterm</b> \(\ell_k\) heeft graad \(N-1\), is \(1\) in \(x_k\) en \(0\) in de andere punten.</p>$$\ell_k(x)=\frac{(x-x_1)\cdots(x-x_{k-1})(x-x_{k+1})\cdots(x-x_N)}{(x_k-x_1)\cdots(x_k-x_{k-1})(x_k-x_{k+1})\cdots(x_k-x_N)} \tag{1.9}$$
<p>De teller is nul in alle punten behalve \(x_k\). De noemer is de teller ingevuld in \(x_k\), zodat \(\ell_k(x_k)=1\). Korter schrijf je</p>
$$\ell_k(x)=\frac{\pi(x)}{(x-x_k)\,\pi'(x_k)} \tag{1.10}$$
<p>met</p>
$$\pi(x)=(x-x_1)\cdots(x-x_{N-1})(x-x_N). \tag{1.11}$$
<p>Dat klopt, want \(\pi(x)/(x-x_k)\) is de teller van (1.9), en \(\pi'(x_k)=\prod_{j\ne k}(x_k-x_j)\) is de noemer.</p>
<p>Voor \(e^x\) nemen we vijf equidistante punten in \([-1,1]\) (Tabel 1.1 van de cursus).</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Tabel 1.1, interpolatiepunten voor e^x" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">\(i\)</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(x_i\)</td><td>−1</td><td>−0.5</td><td>0</td><td>0.5</td><td>1</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(f_i\)</td><td>0.36787944</td><td>0.60653066</td><td>1.00000000</td><td>1.64872127</td><td>2.71828183</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Dat geeft</p>$$y_4(x)=1+0.997854\,x+0.499645\,x^2+0.177347\,x^3+0.043436\,x^4.$$
<p>Figuur 1.3 van de cursus toont de foutenkromme. De grootste fout is nu van grootte-orde \(0.001\) in plaats van \(0.01\). Enkel vlak bij de oorsprong was de Maclaurinreeks beter.</p></div>`);
    errFig(root, rInterp, 'fout van de interpolerende veelterm van gekozen graad in equidistante punten voor e^x');
    add(root, tex`<div class="prose">
<p>Equidistante punten zijn niet de beste keuze. De demo hieronder toont dat al, en hoofdstuk 4 legt uit hoe je betere punten vindt. Om te interpoleren moet je de functie wel nauwkeurig kunnen uitrekenen in die punten. Hoe snel dat gaat, maakt weinig uit.</p></div>`);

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
<p>Een interpolant gebruikt maar vijf punten van de kromme. De volgende criteria gebruiken alle functiewaarden op het interval.</p>
<p>Bij het <b>minimaxcriterium</b> maak je de grootste afwijking zo klein mogelijk. Bepaal \(a_0,\ldots,a_4\) zodat</p>$$\max_{x\in[-1,1]}\bigl|e^x-(a_0+a_1x+a_2x^2+a_3x^3+a_4x^4)\bigr|\quad\text{minimaal is.} \tag{1.12}$$
<p>Dat is een vrij moeilijk minimalisatieprobleem in vijf veranderlijken.</p>
<p>Bij het <b>kleinste-kwadratencriterium</b> minimaliseer je een gewogen kwadratische fout.</p>$$\begin{aligned}\text{minimaliseer}\quad\int_{-1}^{1}w(x)\bigl(e^x-{}&(a_0+a_1x+a_2x^2\\&+a_3x^3+a_4x^4)\bigr)^2\,dx\end{aligned} \tag{1.13}$$
<p>De <b>gewichtsfunctie</b> \(w(x)\) is strikt positief. Waar ze groot is, sluit de benadering dichter aan bij de functie. Dit probleem is veel gemakkelijker op te lossen dan het minimaxprobleem. Met \(w(x)\equiv1\) vind je</p>$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x\\&+0.499352\,x^2+0.176139\,x^3+0.043597\,x^4.\end{aligned} \tag{1.14}$$
<p>Figuur 1.4 van de cursus toont de fout. Ze is nog altijd het grootst aan de randen van het interval.</p></div>`);
    errFig(root, rLsq(DENSE), 'fout van de kleinste-kwadratenbenadering met w = 1 van gekozen graad voor e^x');
    add(root, tex`<div class="prose"><p>Neem nu de <b>Chebyshev-gewichtsfunctie</b>, met een zeer groot gewicht aan de randen.</p>$$w(x)=\frac1{\sqrt{1-x^2}}. \tag{1.15}$$
<p>Dat geeft</p>$$\begin{aligned}y_4(x)={}&1.000048+0.997308\,x\\&+0.499197\,x^2+0.177347\,x^3+0.043794\,x^4.\end{aligned} \tag{1.16}$$
<p>De coëfficiënten verschillen maar weinig van die in (1.14). Toch is de grootste fout ongeveer \(0.00059\) in plaats van \(0.0012\), en is de fout zeer gelijkmatig verspreid (Figuur 1.5 van de cursus).</p></div>`);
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
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Benader \(e^x\) op \([0,1]\) door één constante \(a\).</p>
<h4>1. Minimax</h4>
<p>Neem het midden van het bereik \([1,e]\).</p>
$$a_\infty=\tfrac{1+e}2\approx1.859$$
<h4>2. Kleinste kwadraten met \(w\equiv1\)</h4>
<p>Leid \(\int_0^1(e^x-a)^2\,dx\) af naar \(a\) en stel gelijk aan nul. Je vindt het gemiddelde.</p>
$$a_2=\int_0^1e^x\,dx=e-1\approx1.718$$
<h4>3. Vergelijk de grootste fout</h4>
$$|e-a_\infty|\approx0.859,\qquad|e-a_2|=1$$
<p><b>Besluit.</b> Elk criterium is optimaal voor zijn eigen maat. Minimax heeft de kleinste grootste fout, kleinste kwadraten de kleinste kwadratische fout.</p></div>`);
    ui.quiz(root, { q: 'Waarom is een afgebroken Taylorreeks meestal geen goede benadering op een heel interval?',
      opts: ['Omdat ze niet door de functiewaarden gaat.', 'Omdat de fout geconcentreerd is aan de randen. Om die klein te krijgen heb je een hoge graad nodig, terwijl het midden al veel te nauwkeurig is.', 'Omdat de coëfficiënten moeilijk te berekenen zijn.'], correct: 1,
      why: 'Taylor is perfect rond het ontwikkelpunt, want alle afgeleiden tot graad \\(n\\) kloppen daar. Aan de rand is de fout het grootst. Een criterium dat het hele interval gebruikt, spreidt de fout gelijkmatiger.' });
  },
});
