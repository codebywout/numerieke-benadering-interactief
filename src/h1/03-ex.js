/* =====================================================================
   Hoofdstuk 1 · stap 3: Veeltermbenaderingen van e^x (§1.4.1)
   ===================================================================== */
lessons.push({
  id: 'h1-ex', title: 'Vier veeltermbenaderingen van e^x',
  lead: 'Taylor, interpolatie, minimax en kleinste kwadraten: zelfde graad, heel ander foutenverloop. Het criterium maakt het verschil.',
  build(root) {
    add(root, tex`<div class="prose">
<p>We benaderen \(e^x\) op \([-1,1]\) met een veelterm van graad 4. Wat we hier zien, geldt veel algemener.</p>
<h2>1. De Maclaurinreeks afbreken</h2>
<p>Breek de reeks af na vijf termen:</p>
$$\begin{aligned}y_4(x)&=1+x+\tfrac12x^2+\tfrac1{3!}x^3+\tfrac1{4!}x^4\\&\approx1+x+0.5\,x^2+0.1666667\,x^3+0.0416667\,x^4.\end{aligned}$$
<p>In \(x=0.1\) is de fout kleiner dan \(10^{-7}\), maar in \(x=1\) ongeveer \(10^{-2}\). De foutenkromme \(r(x)=e^x-y_4(x)\) (Figuur 1.2):</p>
<ul><li>is nul in de oorsprong en stijgt in absolute waarde met \(|x|\);</li>
<li>is daar heel vlak, omdat de eerste vier afgeleiden van \(y_4\) en \(e^x\) samenvallen;</li>
<li>is maximaal aan de rand \(x=1\).</li></ul>
<p>Dat is typisch voor elke afgebroken Taylorreeks: uitstekend rond het ontwikkelpunt, slecht aan de randen. Om de randfout klein te krijgen moet je een hoge graad nemen, en dan is de benadering in het midden veel nauwkeuriger dan nodig. Meestal wil je liever een fout die <b>gelijkmatig</b> verspreid is.</p></div>`);
    add(root, B('voorbeeld', ': de restterm van Lagrange, graad 4 en graad 2', tex`<p><b>Gegeven.</b> \(f(x)=e^x\) op \([-1,1]\).</p>
<h4>1. Graad 4</h4>
<p>De restterm is \(r(x)=\dfrac{e^{\xi}}{5!}x^5\) voor een \(\xi\) tussen \(0\) en \(x\). Op \([-1,1]\) is \(e^{\xi}\le e\), dus</p>
$$|r(x)|\le\frac{e}{120}\approx0.0227.$$
<p>De werkelijke fout in \(x=1\) is \(e-\tfrac{65}{24}\approx0.00995\): dezelfde grootte-orde.</p>
<h4>2. Graad 2</h4>
<p>\(y_2=1+x+\tfrac12x^2\), restterm \(\dfrac{e^{\xi}}{6}x^3\), dus \(|r(x)|\le e/6\approx0.453\). In \(x=1\): \(|e-2.5|\approx0.218\), binnen de grens.</p>
<p><b>Besluit.</b> Lagere graad geeft een grotere randfout. De grens is een bovengrens: hij overschat de echte fout ongeveer met een factor 2.</p>`));
    add(root, B('voorbeeld', ': graad 6 in x = 1', tex`<p><b>Gegeven.</b> De Maclaurinveelterm van graad 6, geëvalueerd in \(x=1\).</p>
<h4>Uitwerking</h4>
$$y_6(1)=\sum_{k=0}^{6}\frac1{k!}=\frac{1957}{720}\approx2.7180556,$$
<p>dus \(|e-y_6(1)|\approx2.26\cdot10^{-4}\). Voor graad 4 was dat \(9.95\cdot10^{-3}\).</p>
<p><b>Besluit.</b> Twee graden meer maakt de fout ongeveer 44 keer kleiner, maar ze blijft het grootst aan de rand.</p>`));

    add(root, tex`<div class="prose"><h2>2. Interpoleren</h2>
<p>Kies punten \(x_1,\dots,x_N\) met functiewaarden \(f_1,\dots,f_N\). De <b>interpolerende veelterm</b> van graad \(N-1\) gaat door alle punten:</p>
$$y_{N-1}(x_i)=f_i,\qquad i=1,\dots,N. \tag{1.7}$$
<p>Hij bestaat en is uniek. In de vorm van Lagrange:</p>
$$y_{N-1}(x)=\sum_{k=1}^{N}\ell_k(x)\,f_k, \tag{1.8}$$
<p>met \(\ell_k\) de veelterm van graad \(N-1\) die \(1\) is in \(x_k\) en \(0\) in de andere punten:</p>
$$\ell_k(x)=\prod_{j\ne k}\frac{x-x_j}{x_k-x_j}. \tag{1.9}$$
<p>Compacter: met \(\pi(x)=(x-x_1)\cdots(x-x_N)\) (1.11) is \(\ell_k(x)=\dfrac{\pi(x)}{(x-x_k)\,\pi'(x_k)}\) (1.10).</p>
<p>Met vijf equidistante punten \(-1,-\tfrac12,0,\tfrac12,1\) (Tabel 1.1) vind je</p>
$$\begin{aligned}y_4(x)={}&1+0.997854\,x+0.499645\,x^2\\&+0.177347\,x^3+0.043436\,x^4.\end{aligned}$$
<p>De maximale fout is nu ongeveer \(0.001\) in plaats van \(0.01\) (Figuur 1.3). Equidistante punten zijn trouwens niet de beste keuze (hoofdstuk 4). Je moet de functie wel nauwkeurig kunnen uitrekenen in de gekozen punten; hoe snel dat gaat, maakt minder uit.</p></div>`);
    add(root, B('voorbeeld', ': de fout van lineaire interpolatie', tex`<p><b>Gegeven.</b> \(f(x)=e^x\) op \([0,1]\), interpolatie in \(x_0=0\) en \(x_1=1\).</p>
<h4>1. Interpolant</h4>
<p>\(y_1(x)=1+(e-1)x\).</p>
<h4>2. Foutformule</h4>
$$\begin{aligned}f(x)-y_1(x)&=\frac{f''(\xi)}{2}\,x(x-1)\\&=\frac{e^{\xi}}{2}\,x(x-1),\qquad\xi\in(0,1).\end{aligned}$$
<p>Op \([0,1]\) is \(|x(x-1)|\le\tfrac14\) (in \(x=\tfrac12\)) en \(e^{\xi}\le e\), dus \(|f-y_1|\le e/8\approx0.340\).</p>
<h4>3. Controle in het midden</h4>
<p>\(y_1(\tfrac12)=(1+e)/2\approx1.859\) en \(e^{1/2}\approx1.649\): fout \(\approx0.210\).</p>
<p><b>Besluit.</b> De fout is nul in de knooppunten en het grootst ertussen. De a-priorigrens is hier een factor \(1.6\) te pessimistisch.</p>`));
    add(root, B('voorbeeld', ': de functie van Runge', tex`<p><b>Gegeven.</b> \(f(x)=\dfrac1{1+25x^2}\) op \([-1,1]\), knooppunten \(-1,0,1\).</p>
<h4>1. Interpolant</h4>
<p>\(f(\pm1)=\tfrac1{26}\), \(f(0)=1\). Omdat \(f\) even is, is \(y_2=a+bx^2\). Uit \(y_2(0)=1\) volgt \(a=1\), uit \(y_2(1)=\tfrac1{26}\) volgt \(b=-\tfrac{25}{26}\).</p>
<h4>2. Fout in \(x=\tfrac12\)</h4>
<p>\(f(\tfrac12)=\tfrac4{29}\approx0.138\), maar \(y_2(\tfrac12)=1-\tfrac{25}{104}=\tfrac{79}{104}\approx0.760\). De fout \(0.622\) is vier keer groter dan de functiewaarde.</p>
<p><b>Besluit.</b> Meer equidistante knooppunten maakt het hier niet beter maar erger: de interpolant gaat wild schommelen aan de randen (het verschijnsel van Runge, zie de demo hieronder en hoofdstuk 4).</p>`));

    // ---- demo: Runge ----
    const dr = ui.demo(root, 'Experiment', 'Interpoleren met meer punten: beter of slechter?',
      tex`Interpolatie van \(f(x)=1/(1+25x^2)\) met \(N\) equidistante knooppunten of met Chebyshevknooppunten \(x_k=\cos\frac{(2k-1)\pi}{2N}\).`);
    const cr = add(dr, '<div class="controls"></div>'), outr = add(dr, '<div></div>');
    let N = 7, kind = 'eq';
    const runge = x => 1 / (1 + 25 * x * x), fineR = linspace(-1, 1, 401);
    const drawR = () => {
      const xs = kind === 'eq' ? linspace(-1, 1, N) : Array.from({ length: N }, (_, k) => Math.cos((2 * k + 1) * Math.PI / (2 * N)));
      const p = lagrange(xs, xs.map(runge)), e = maxAbs(x => runge(x) - p(x), -1, 1, 801);
      outr.innerHTML = ui.plot({ x: [-1, 1], y: [-1, 2], xlabel: 'x', ylabel: 'y', height: 240, series: [
        { pts: fineR.map(x => [x, runge(x)]), color: 'var(--ink)', label: 'f' },
        { pts: fineR.map(x => [x, Math.max(-5, Math.min(5, p(x)))]), color: 'var(--warm)', label: `interpolant, graad ${N - 1}` },
        { pts: xs.map(x => [x, runge(x)]), noLine: true, marker: true, color: 'var(--warm)', label: 'knooppunten' }] })
        + `<div class="readout"><span class="chip"><b>N</b>${N}</span><span class="chip ${e < 0.2 ? 'good' : 'warn'}"><b>max fout</b>${e.toExponential(2)}</span></div>`;
    };
    ui.select(cr, 'knooppunten', [{ v: 'eq', t: 'equidistant' }, { v: 'ch', t: 'Chebyshev' }], v => { kind = v; drawR(); });
    ui.slider(cr, { label: 'N', min: 2, max: 21, step: 1, value: 7, fmt: v => String(v) }, v => { N = v; drawR(); });
    drawR();

    add(root, tex`<div class="prose"><h2>3. Criteria die het hele interval gebruiken</h2>
<p>Met vijf punten laat je de rest van de kromme ongebruikt. Het meest voor de hand liggend: kies de veelterm waarvan de <b>grootste</b> afwijking zo klein mogelijk is,</p>
$$\min_{a_0,\dots,a_4}\ \max_{x\in[-1,1]}\big|e^x-(a_0+a_1x+\dots+a_4x^4)\big|. \tag{1.12}$$
<p>Dat is het <b>minimaxcriterium</b>. Het geeft een vrij moeilijk minimalisatieprobleem in \(\mathbb{R}^5\). Veel eenvoudiger is het <b>kleinste-kwadratencriterium</b>:</p>
$$\min\int_{-1}^{1}w(x)\big(e^x-(a_0+\dots+a_4x^4)\big)^2\,dx, \tag{1.13}$$
<p>met \(w(x)\gt0\) een <b>gewichtsfunctie</b>: waar \(w\) groot is, sluit de benadering dichter aan. Met \(w\equiv1\):</p>
$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x\\&+0.499352\,x^2+0.176139\,x^3\\&+0.043597\,x^4.\end{aligned} \tag{1.14}$$
<p>De fout is nog steeds het grootst aan de randen (Figuur 1.4). Met de <b>Chebyshev-gewichtsfunctie</b>, die de randen zwaar laat doorwegen,</p>
$$w(x)=\frac1{\sqrt{1-x^2}}, \tag{1.15}$$
<p>vind je</p>
$$\begin{aligned}y_4(x)={}&1.000045+0.997308\,x\\&+0.499197\,x^2+0.177347\,x^3\\&+0.043794\,x^4.\end{aligned} \tag{1.16}$$
<p>De coëfficiënten verschillen weinig, maar de maximale fout daalt van \(0.0012\) naar \(0.00059\), en de fout is nu zeer gelijkmatig verspreid (Figuur 1.5).</p></div>`);
    add(root, B('letop', '', tex`<p>De cursus verwijst hier naar "figuur 4.2", "figuur 4.3" en "(4.26)": dat zijn Figuur 1.4, Figuur 1.5 en (1.14). De constante term van (1.16) is volgens onze herberekening \(1.000045\) (de cursus geeft \(1.000048\)); de maximale fouten kloppen wel.</p>`));

    // ---- demo: de vier methodes ----
    const d = ui.demo(root, 'Figuren 1.2 tot 1.5, interactief', 'De fout e^x − y(x) voor vier criteria',
      'Alle vier veeltermen hebben dezelfde graad. Kijk waar de fout groot is en hoe gelijkmatig ze verdeeld is.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let n = 4, logScale = false;
    const fact = k => (k < 2 ? 1 : k * fact(k - 1));
    const fine = linspace(-1, 1, 401), dense = linspace(-1, 1, 1001);
    const M = 400, cheb = Array.from({ length: M }, (_, j) => Math.cos((j + 0.5) * Math.PI / M));
    const draw = () => {
      const mon = Array.from({ length: n + 1 }, (_, k) => x => x ** k);
      const taylor = x => polyval(Array.from({ length: n + 1 }, (_, k) => 1 / fact(k)), x);
      const xi = linspace(-1, 1, n + 1), interp = lagrange(xi, xi.map(Math.exp));
      const cl = lsq(mon, dense, dense.map(Math.exp)), ls = x => polyval(cl, x);
      const cc = lsq(mon, cheb, cheb.map(Math.exp)), ch = x => polyval(cc, x); // Gauss-Chebyshev-punten = gewicht 1/sqrt(1-x^2)
      const M4 = [['Taylor', taylor, 'var(--hot)'], ['interpolatie', interp, 'var(--warm)'], ['KK, w = 1', ls, 'var(--accent)'], ['KK, Chebyshevgewicht', ch, 'var(--good, #2a8a4a)']];
      const errs = M4.map(([, g]) => maxAbs(x => Math.exp(x) - g(x), -1, 1, 1001));
      const E = Math.max(...errs.slice(1)) * 1.3;
      out.innerHTML = ui.plot({ x: [-1, 1], y: logScale ? [1e-12, 1] : [-E, E], ylog: logScale, xlabel: 'x', ylabel: logScale ? '|fout|' : 'fout', height: 260,
        series: M4.map(([t, g, col]) => ({ pts: fine.map(x => [x, logScale ? Math.max(1e-13, Math.abs(Math.exp(x) - g(x))) : Math.max(-3 * E, Math.min(3 * E, Math.exp(x) - g(x)))]), color: col, label: t })) })
        + `<div class="readout">${M4.map(([t], i) => `<span class="chip"><b>${t}</b>${errs[i].toExponential(2)}</span>`).join('')}</div>
        <p class="caption">Maximale fout op [−1, 1] voor graad ${n}. ${logScale ? '' : 'De Taylorfout valt bij lage graad soms buiten beeld: ze is aan de rand veel groter dan de andere.'}</p>`;
    };
    ui.slider(c, { label: 'graad', min: 1, max: 8, step: 1, value: 4, fmt: v => String(v) }, v => { n = v; draw(); });
    const tog = el('<label><input type="checkbox"> logaritmische schaal</label>');
    $('input', tog).addEventListener('change', e => { logScale = e.target.checked; draw(); });
    c.appendChild(tog);
    draw();
    ui.info(d, 'De kleinste-kwadratenbenaderingen zijn berekend op een fijn rooster; voor het Chebyshevgewicht op de punten cos((j+½)π/M), wat precies overeenkomt met de integraal met gewicht 1/√(1−x²). Taylor is uitstekend in 0 en slecht aan de rand; het Chebyshevgewicht spreidt de fout het meest gelijkmatig, dicht bij de minimaxbenadering.');

    add(root, B('voorbeeld', ': de beste constante voor e^x op [0, 1]', tex`<p><b>Gegeven.</b> \(f(x)=e^x\) op \([0,1]\), benaderd door een constante \(a\).</p>
<h4>1. Minimax</h4>
<p>De grootste fout \(\max|e^x-a|\) is minimaal als \(a\) het midden is van het bereik \([1,e]\):</p>
$$a_\infty=\frac{1+e}2\approx1.859,$$
<p>met maximale fout</p>
$$\max|e^x-a_\infty|=\frac{e-1}2\approx0.859.$$
<h4>2. Kleinste kwadraten (\(w\equiv1\))</h4>
<p>Afleiden van \(\int_0^1(e^x-a)^2dx\) naar \(a\) en nul stellen geeft het gemiddelde:</p>
$$a_2=\int_0^1e^x\,dx=e-1\approx1.718.$$
<p>Dan is \(|1-a_2|\approx0.282\) maar \(|e-a_2|=1\), dus \(\max|e^x-a_2|=1\gt0.859\).</p>
<p><b>Besluit.</b> Elk criterium is optimaal voor zijn eigen maat. De KK-constante heeft de kleinste kwadratische fout, de minimaxconstante de kleinste maximale fout.</p>`));
    ui.quiz(root, { q: 'Waarom is een afgebroken Taylorreeks meestal geen goede benadering op een heel interval?',
      opts: ['Omdat ze niet door de functiewaarden gaat.', 'Omdat de fout geconcentreerd is aan de randen: om die klein te krijgen heb je een hoge graad nodig, terwijl het midden al veel te nauwkeurig is.', 'Omdat de coëfficiënten moeilijk te berekenen zijn.'], correct: 1,
      why: 'Taylor is perfect rond het ontwikkelpunt (alle afgeleiden tot graad n kloppen) en het slechtst aan de rand. Een criterium dat het hele interval gebruikt, spreidt de fout gelijkmatiger.' });
  },
  kern: [
    tex`<b>Taylor:</b> zeer nauwkeurig rond het ontwikkelpunt, fout het grootst aan de rand. Restterm \(\frac{f^{(n+1)}(\xi)}{(n+1)!}x^{n+1}\); voor \(e^x\), graad 4 op \([-1,1]\): \(|r|\le e/120\approx0.023\).`,
    tex`<b>Interpolatie</b> (1.7)–(1.11): de unieke veelterm van graad \(N-1\) door \(N\) punten, bv. in de vorm van Lagrange. Fout nul in de knooppunten. Equidistante punten zijn niet optimaal (Runge).`,
    tex`<b>Minimax</b> (1.12): minimaliseer de grootste fout. Moeilijk op te lossen.`,
    tex`<b>Kleinste kwadraten</b> (1.13): minimaliseer \(\int w\,(f-y)^2\). Veel eenvoudiger. Het Chebyshevgewicht (1.15) spreidt de fout gelijkmatig en komt dicht bij minimax.`,
    tex`Voor \(e^x\), graad 4: maximale fout Taylor \(\approx10^{-2}\), interpolatie \(\approx1.1\cdot10^{-3}\), KK \(\approx1.2\cdot10^{-3}\), KK met Chebyshevgewicht \(\approx5.9\cdot10^{-4}\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Hoe hoog moet de graad \(n\) van de Maclaurinveelterm van \(e^x\) minstens zijn om op \([-1,1]\) een fout kleiner dan \(10^{-6}\) te garanderen?</p>`,
      a: tex`<p>Restgrens \(\dfrac{e}{(n+1)!}\lt10^{-6}\), dus \((n+1)!\gt2.72\cdot10^6\). \(9!=362\,880\) is te klein, \(10!=3\,628\,800\) volstaat: \(n+1=10\), dus \(n=9\).</p>` },
    { t: 'reken', q: tex`<p>Stel de Lagrangeveeltermen op voor de knooppunten \(0,1,2\) en interpoleer \(f=(1,3,2)\). Bereken \(y_2(1.5)\).</p>`,
      a: tex`<p>\(\ell_0=\dfrac{(x-1)(x-2)}{2}\), \(\ell_1=-x(x-2)\), \(\ell_2=\dfrac{x(x-1)}2\).</p>
<p>In \(x=1.5\): \(\ell_0=-0.125\), \(\ell_1=0.75\), \(\ell_2=0.375\). Dus \(y_2(1.5)=-0.125+2.25+0.75\) \(=2.875\).</p>
<p>Controle: \(\ell_0+\ell_1+\ell_2=1\), zoals altijd (interpolatie van de constante 1).</p>` },
    { t: 'reken', q: tex`<p>Bereken de beste constante voor \(f(x)=x^2\) op \([0,1]\) volgens minimax en volgens kleinste kwadraten (\(w\equiv1\)), en de maximale fout van elk.</p>`,
      a: tex`<p>Minimax: midden van het bereik \([0,1]\): \(a_\infty=\tfrac12\), maximale fout \(\tfrac12\).</p>
<p>KK: \(a_2=\int_0^1x^2dx=\tfrac13\), maximale fout \(\max(\tfrac13,\tfrac23)=\tfrac23\gt\tfrac12\).</p>` },
    { t: 'examen', q: tex`<p>Vergelijk Taylor, interpolatie, minimax en kleinste kwadraten: welke informatie over \(f\) heeft elke methode nodig, en hoe ziet de foutenkromme eruit?</p>`,
      a: tex`<ul><li>Taylor: afgeleiden in één punt. Fout nul en vlak in dat punt, het grootst aan de rand.</li>
<li>Interpolatie: functiewaarden in \(N\) punten. Fout nul in die punten, ertussen bogen; bij equidistante punten grote schommelingen aan de rand.</li>
<li>Minimax: de hele functie op het interval. De fout is gelijkmatig: ze haalt haar maximum meerdere keren met wisselend teken. Moeilijk te berekenen.</li>
<li>Kleinste kwadraten: de hele functie (integralen). Kleine gemiddelde fout; met een geschikt gewicht (Chebyshev) bijna even gelijkmatig als minimax, en veel eenvoudiger te berekenen (een lineair stelsel).</li></ul>` },
  ],
});
