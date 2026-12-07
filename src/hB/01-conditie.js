/* =====================================================================
   Bijlage B · stap 1: Conditie (§B.1)
   ===================================================================== */
lessons.push({
  id: 'hB-conditie', title: 'Conditie van een probleem',
  lead: 'Conditie gaat over het probleem, niet over het rekenrecept. Een slecht geconditioneerd probleem maakt van een kleine fout in de invoer een grote fout in het antwoord, en geen algoritme kan dat wegnemen. Het conditiegetal meet hoeveel.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Definitie</h2>
<p>Een numeriek probleem is een afbeelding \(f\) die een gegeven \(x\in X\) afbeeldt op een resultaat \(f(x)\in Y\). De <b>conditie</b> drukt uit hoe gevoelig het resultaat is voor perturbaties van het gegeven. Het <b>conditiegetal voor de relatieve fout</b> is</p>
$$K=\lim_{\delta\to0^+}\sup_{\|\delta x\|\le\delta}\frac{\|\delta f(x)\|/\|f(x)\|}{\|\delta x\|/\|x\|},$$
<p>met \(\delta f(x)=f(x+\delta x)-f(x)\) (gegevens en resultaat mogen in verschillende ruimten liggen, elk met hun norm). Is \(f:\mathbb R^n\to\mathbb R^m\) afleidbaar, dan</p>
$$K=\frac{\|J_f(x)\|\,\|x\|}{\|f(x)\|},$$
<p>met \(J_f\) de Jacobiaan. Het probleem is <b>goed</b> (<b>slecht</b>) <b>geconditioneerd</b> als \(K\) klein (groot) is. \(K\) hangt af van \(x\); goed geconditioneerd op \(\Omega\subseteq X\) betekent: voor elke \(x\in\Omega\).</p>
<p>Vuistregel: \(K=10^k\) betekent dat je ongeveer \(k\) beduidende cijfers verliest. \(K=1\) is perfect.</p></div>`);
    add(root, B('voorbeeld', ': scalaire functies, √x en e^{1/x}', tex`<p><b>Gegeven.</b> \(f(x)=\sqrt x\) voor \(x>0\), en \(g(x)=e^{1/x}\) bij \(x\to0^+\).</p>
<p>Voor een scalaire afleidbare functie is \(K=|xf'(x)/f(x)|\).</p>
<p>\(\sqrt x\): \(K=\bigl|x\cdot\tfrac12x^{-1/2}/\sqrt x\bigr|=\tfrac12\): overal goed geconditioneerd; een relatieve fout wordt gehalveerd.</p>
<p>\(e^{1/x}\): \(g'(x)=-x^{-2}e^{1/x}\), dus \(K=|x\cdot(-x^{-2})|=1/x\), onbegrensd voor \(x\to0^+\).</p>
<p><b>Besluit.</b> De conditie hangt van \(f\) én van \(x\) af.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, het conditiegetal van een scalaire functie</h2>
<p><b>De vraag.</b> Neem \(f(x)=x-1\). Zoek een \(x\) waarbij een relatieve fout op \(x\) minstens 100 keer versterkt wordt, dus \(K(x)\ge100\).</p>
<p><b>Wat je ziet.</b> De grafiek toont \(K(x)=|xf'(x)/f(x)|\) op een logaritmische as. De stippellijn is \(K=1\), de verticale lijn de gekozen \(x\).</p>
<p><b>Probeer dit.</b> Schuif \(x\) en kijk waar de curve omhoog schiet. Probeer daarna \(\ln x\) en \(\sin x\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const F = {
        sqrt: { t: '√x', a: 0.01, b: 4, K: x => 0.5 },
        exp1: { t: 'e^{1/x}', a: 0.01, b: 4, K: x => 1 / x },
        min1: { t: 'x − 1', a: 0.01, b: 4, K: x => Math.abs(x / (x - 1)) },
        log: { t: 'ln x', a: 0.05, b: 4, K: x => Math.abs(1 / Math.log(x)) },
        sin: { t: 'sin x', a: 0.01, b: 4, K: x => Math.abs(x * Math.cos(x) / Math.sin(x)) },
      };
      let fk = 'min1', x0 = 2;
      const draw = () => {
        const g = F[fk], N = 400, xs = Array.from({ length: N + 1 }, (_, i) => g.a + (g.b - g.a) * i / N), K = g.K(x0), ok = !(K < 100);
        const pts = xs.map(x => [x, Math.min(1e6, Math.max(1e-3, g.K(x)))]);
        out.innerHTML = ui.plot({ x: [g.a, g.b], y: [1e-3, 1e6], ylog: true, xlabel: 'x', ylabel: 'K(x)', height: 220, aria: 'conditiegetal als functie van x',
          series: [{ pts, color: 'var(--accent)', width: 2.2, label: `K(x) voor f(x) = ${g.t}` }, { pts: [[g.a, 1], [g.b, 1]], color: 'var(--muted)', dash: '4 3', label: 'K = 1' },
            { pts: [[x0, 1e-3], [x0, 1e6]], color: 'var(--muted)', dash: '2 4' }] })
          + DEMO.note(ok
            ? `Gevonden. In x = ${nl(x0, 2)} is K = ${Number.isFinite(K) ? fmt(K, 3) : '∞'} voor f(x) = ${g.t}. Een relatieve fout van 10⁻⁶ op x wordt ${Number.isFinite(K) ? 'ongeveer ' + ex(1e-6 * K) : 'oneindig groot'} op f(x).`
            : `In x = ${nl(x0, 2)} is K = ${fmt(K, 3)} voor f(x) = ${g.t}.${fk === 'sqrt' ? ' Voor √x is K overal ½.' : ''}`, ok);
      };
      ui.select(c, 'functie f', Object.entries(F).map(([v, g]) => ({ v, t: g.t })), v => { fk = v; draw(); }, fk);
      const sl = ui.slider(c, { label: 'x', min: 0.05, max: 4, step: 0.01, value: x0, fmt: v => nl(v, 2) }, v => { x0 = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 1.01));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(x-1\) is \(K=|x/(x-1)|\), en dat is minstens 100 voor \(x\) tussen ongeveer \(0.99\) en \(1.01\). In \(x=1\) is \(K\) zelfs oneindig. Dit is de aftrekking van bijna gelijke getallen. Het is een eigenschap van het probleem, niet van de computer. Ook \(\ln x\) bij \(x\approx1\) en \(\sin x\) bij \(x\approx\pi\) zijn slecht geconditioneerd, want het resultaat ligt dicht bij nul. Voor \(\sqrt x\) is \(K=\tfrac12\) overal, en voor \(e^{1/x}\) groeit \(K=1/x\) pas bij kleine \(x\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Voorbeeld B.1: matrix-vectorproduct</h2>
<p>Neem \(y=Ax\), \(A\in\mathbb C^{m\times n}\), met gegeven \(x\) en resultaat \(y\), in de 2-norm. Dan</p>
$$\begin{aligned}K&=\lim_{\delta\to0^+}\sup_{\|\delta x\|_2\le\delta}\frac{\|A(x+\delta x)-Ax\|_2}{\|\delta x\|_2}\cdot\frac{\|x\|_2}{\|Ax\|_2}\\&=\frac{\|A\|_2\,\|x\|_2}{\|Ax\|_2}.\end{aligned} \tag{B.1}$$
<p>Is \(A\) van volle kolomrang, dan is \(x=A^+Ax\) (met \(A^+\) de pseudo-inverse (A.2)), en</p>
$$K=\frac{\|A\|_2\,\|A^+(Ax)\|_2}{\|Ax\|_2}\le\|A\|_2\,\|A^+\|_2=\kappa(A),$$
<p>met het <b>conditiegetal van de matrix</b></p>
$$\kappa(A):=\|A\|_2\,\|A^+\|_2=\frac{\sigma_1}{\sigma_n}.$$
<p>Voor \(m=n\) is \(\kappa(A)=\|A\|_2\|A^{-1}\|_2\).</p></div>`);
    add(root, B('voorbeeld', ': conditiegetal van diag(4, 0.02) is 200', tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(4,\,0.02)\).</p>
<p>De singuliere waarden van een diagonaalmatrix zijn de absolute waarden van de diagonaalelementen: \(\kappa_2(A)=4/0.02=200\). Een relatieve storing van \(10^{-6}\) op \(b\) kan de oplossing van \(Ax=b\) relatief met ongeveer \(2\cdot10^{-4}\) verstoren.</p>
<p>Orthogonale en unitaire matrices hebben alle \(\sigma_i=1\), dus \(\kappa=1\).</p>
<p><b>Besluit.</b> Voor een diagonaalmatrix is \(\kappa_2=\max|d_i|/\min|d_i|\).</p>`));
    add(root, B('voorbeeld', ': dezelfde A, twee verschillende condities', tex`<p><b>Gegeven.</b> \(y=Ax\) met \(A=\operatorname{diag}(4,\,0.02)\).</p>
<p>Volgens (B.1) is \(K=\|A\|_2\|x\|_2/\|Ax\|_2\), met \(\|A\|_2=4\).</p>
<p>\(x=e_1\): \(Ax=(4,0)^T\), dus \(K=4\cdot1/4=1\).</p>
<p>\(x=e_2\): \(Ax=(0,\,0.02)^T\), dus \(K=4/0.02=200\).</p>
<p><b>Besluit.</b> \(\kappa(A)\) is een bovengrens; de echte conditie hangt af van de richting van \(x\).</p>`));
    add(root, tex`<div class="prose"><h2>Voorbeeld B.2: een stelsel oplossen</h2>
<p>Los \(Ax=b\) op, met \(A\in\mathbb C^{m\times m}\) en \(b\in\mathbb C^m\) als gegevens en \(x\) als resultaat. In Numerieke Wiskunde werd afgeleid dat</p>
$$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)\frac{\|\delta A\|_2}{\|A\|_2}+\kappa(A)\frac{\|\delta b\|_2}{\|b\|_2}.$$
<p>\(\kappa(A)\) is dus een bovengrens voor het conditiegetal bij perturbaties op \(A\) en op \(b\) afzonderlijk; de ongelijkheid dekt ook gecombineerde perturbaties. Altijd is \(\kappa(A)\ge1\), en</p>
$$U^*U=I\quad\Rightarrow\quad\kappa(U)=1.$$
<p>Dat is waarom numerieke algoritmen zo graag met unitaire transformaties werken: ze maken de conditie nooit slechter.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, hoe gevoelig is de oplossing van Ax = b?</h2>
<p><b>De vraag.</b> Neem \(A\) met \(\kappa(A)=100\). De bovengrens zegt dat een relatieve fout op \(b\) tot 100 keer versterkt kan worden. In welke richting moet \(b\) liggen opdat die grens bijna gehaald wordt?</p>
<p><b>Wat je ziet.</b> Links het vlak van \(b\). De oranje ellips is het beeld van de eenheidscirkel onder \(A\), met de assen \(\sigma_1u_1\) (blauw) en \(\sigma_2u_2\) (groen). De rode pijl is \(b\). Rechts de versterking \(K(b)=\|A^{-1}\|\,\|b\|/\|x\|\) als functie van de richting van \(b\), met de grens \(\kappa(A)\) gestippeld.</p>
<p><b>Probeer dit.</b> Draai \(b\) tot het rode punt rechts bijna de stippellijn raakt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let lk = 2, ang = 100;
      const draw = () => {
        const kap = 10 ** lk, A = condMat(kap, 0.5), Ai = inv2(A), r = rng(3), nAi = kap; /* ‖A⁻¹‖₂ = κ want ‖A‖₂ = 1 */
        const t = ang * Math.PI / 180, b = [Math.cos(t), Math.sin(t)], x = mv2(Ai, b), nx = Math.hypot(...x);
        let worst = 0;
        for (let k = 0; k < 400; k++) { const g = [gauss(r), gauss(r)], ng = Math.hypot(...g), db = g.map(v => 1e-6 * v / ng), dx = mv2(Ai, db); worst = Math.max(worst, Math.hypot(...dx) / nx / 1e-6); }
        const Kb = nAi / nx, ok = kap >= 10 && Kb >= 0.5 * kap;
        const curve = Array.from({ length: 181 }, (_, i) => { const tt = i * Math.PI / 180, xx = mv2(Ai, [Math.cos(tt), Math.sin(tt)]); return [i, nAi / Math.hypot(...xx)]; });
        const ell = Array.from({ length: 120 }, (_, k) => mv2(A, [Math.cos(2 * Math.PI * k / 120), Math.sin(2 * Math.PI * k / 120)]));
        out.innerHTML = `<div class="split"><div>${panel({ id: 'hBb', R: 1.3, label: 'b-vlak', polys: [{ pts: ell, c: 'var(--warm)' }], arrows: [{ v: b, c: 'var(--hot)' }, { v: [Math.cos(0.5), Math.sin(0.5)], c: 'var(--accent)' }, { v: [-Math.sin(0.5) / kap, Math.cos(0.5) / kap], c: 'var(--ok)' }] })}</div>`
          + `<div>${ui.plot({ x: [0, 180], y: [0.5, Math.max(10, 2 * kap)], ylog: true, xlabel: 'richting van b (°)', ylabel: 'K(b)', height: 210, aria: 'versterking per richting van b',
            series: [{ pts: curve, color: 'var(--accent)', width: 2, label: 'K(b)' }, { pts: [[0, kap], [180, kap]], color: 'var(--hot)', dash: '4 3', label: 'κ(A)' }, { pts: [[ang, Kb]], color: 'var(--hot)', marker: true, r: 5, noLine: true }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij ${ang}° ligt b bijna langs u₁. Dan is x klein, en een storing langs u₂ wordt versterkt met K(b) = ${nl(Kb, 1)}. Gemeten met 400 willekeurige storingen is de grootste versterking ${nl(worst, 1)}.`
            : `Bij ${ang}° is K(b) = ${nl(Kb, 2)}, terwijl κ(A) = ${nl(kap, 0)}.${Kb < 2 ? ' Hier is het probleem goed geconditioneerd, ook al is κ groot.' : ''}`, ok);
      };
      const slK = ui.slider(c, { label: 'log₁₀ κ', min: 0, max: 4, step: 0.25, value: lk, fmt: v => nl(v, 2) }, v => { lk = v; draw(); });
      const sl = ui.slider(c, { label: 'richting b (°)', min: 0, max: 180, step: 1, value: ang, fmt: v => v }, v => { ang = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSlider(slK, 2); DEMO.setSlider(sl, 29); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De grens wordt bijna gehaald als \(b\) langs \(\sigma_1u_1\) ligt, bij ongeveer \(29^\circ\). Dan is \(x\) klein, terwijl een storing \(\delta b\) langs \(u_2\) met \(\kappa\) wordt opgeblazen. Ligt \(b\) langs \(\sigma_2u_2\), bij ongeveer \(119^\circ\), dan is \(x\) groot en is \(K(b)\approx1\). Hetzelfde stelsel is dus goed of slecht geconditioneerd, afhankelijk van \(b\). Hoe groter \(\kappa\), hoe smaller de piek. \(\kappa(A)\) is een bovengrens over alle \(b\).</p></div>`);
    add(root, B('voorbeeld', ': normaalvergelijkingen kwadrateren κ', tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(4,\,0.02)\) met \(\kappa_2(A)=200\).</p>
<p>\(\kappa_2(A^TA)=\kappa(A)^2=200^2=4\cdot10^4\). In dubbele precisie (\(\epsilon_{\mathrm{mach}}\approx2\cdot10^{-16}\)) verlies je bij een achterwaarts stabiele oplosser ruwweg \(\log_{10}\kappa\) decimalen: ongeveer 2 via QR op \(A\), ongeveer 4.6 via \(A^TA\hat x=A^Tb\).</p>
<p><b>Besluit.</b> De wiskundige oplossing van de normaalvergelijkingen is dezelfde, het algoritme niet: daarom QR in plaats van \(A^*A\).</p>`));
    ui.quiz(root, { q: 'A is 3×3 met singuliere waarden 10, 1 en 0.001. Hoeveel cijfers verlies je ongeveer bij het oplossen van Ax = b met een stabiel algoritme?',
      opts: ['ongeveer 4', 'ongeveer 1', 'ongeveer 3', 'geen, het algoritme is stabiel'], correct: 0,
      why: 'κ(A) = σ₁/σ₃ = 10/0.001 = 10⁴: in het slechtste geval verlies je ongeveer log₁₀ κ = 4 cijfers. Stabiliteit voorkomt enkel dat het algoritme er zelf nog fouten bij maakt.' });
  },
  kern: [
    tex`\(K=\lim\sup\frac{\|\delta f\|/\|f\|}{\|\delta x\|/\|x\|}\); afleidbaar: \(K=\|J_f(x)\|\|x\|/\|f(x)\|\); scalair: \(|xf'(x)/f(x)|\).`,
    tex`\(y=Ax\): \(K=\|A\|_2\|x\|_2/\|Ax\|_2\) \(\le\kappa(A)=\sigma_1/\sigma_n\) (B.1).`,
    tex`\(Ax=b\): \(\frac{\|\delta x\|}{\|x\|}\le\kappa(A)\frac{\|\delta A\|}{\|A\|}\) \(+\kappa(A)\frac{\|\delta b\|}{\|b\|}\); \(\kappa(U)=1\); \(\kappa(A^TA)=\kappa(A)^2\).`,
    tex`Conditie is een eigenschap van het probleem (en van \(x\)), niet van het algoritme.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken het conditiegetal van \(f(x)=x^3\) en van \(f(x)=x-a\).</p>`,
      a: tex`<p>\(x^3\): \(K=|x\cdot3x^2/x^3|=3\), overal. \(x-a\): \(K=|x/(x-a)|\), groot als \(x\approx a\): aftrekken van bijna gelijke getallen is slecht geconditioneerd.</p>` },
    { t: 'reken', q: tex`<p>Bereken \(\kappa_2(A)\) voor \(A\) met rijen \((1,1)\) en \((1,1.0001)\) (gebruik \(\sigma_1\sigma_2=|\det A|\)).</p>`,
      a: tex`<p>\(\det A=10^{-4}\), \(\|A\|_F^2=\sigma_1^2+\sigma_2^2\approx4.0002\), dus \(\sigma_1\approx2\) en \(\sigma_2\approx10^{-4}/2\). \(\kappa\approx2/(5\cdot10^{-5})=4\cdot10^4\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is \(\kappa(A)\ge1\) voor elke matrix van volle rang?</p>`,
      a: tex`<p>\(\kappa=\sigma_1/\sigma_n\) en \(\sigma_1\ge\sigma_n>0\). Of: \(1=\|I\|_2=\|A^+A\|_2\) \(\le\|A^+\|_2\|A\|_2\).</p>` },
    { t: 'begrip', q: tex`<p>Leg uit waarom de conditie van \(y=Ax\) kan verschillen van \(\kappa(A)\).</p>`,
      a: tex`<p>\(K=\|A\|\|x\|/\|Ax\|\) hangt van \(x\) af. Ligt \(x\) langs \(v_1\), dan \(\|Ax\|=\sigma_1\|x\|\) en \(K=1\); langs \(v_n\) is \(K=\sigma_1/\sigma_n=\kappa\). \(\kappa(A)\) is het slechtste geval.</p>` },
    { t: 'examen', q: tex`<p>Leid (B.1) af en toon aan dat \(K\le\kappa(A)\) bij volle kolomrang.</p>`,
      a: tex`<p>\(A(x+\delta x)-Ax=A\delta x\), en \(\sup\|A\delta x\|/\|\delta x\|=\|A\|_2\); vermenigvuldig met \(\|x\|/\|Ax\|\). Met \(x=A^+(Ax)\): \(\|x\|\le\|A^+\|\|Ax\|\), dus \(K\le\|A\|\|A^+\|=\kappa(A)\).</p>` },
  ],
});
