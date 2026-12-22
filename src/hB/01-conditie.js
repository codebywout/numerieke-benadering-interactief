/* =====================================================================
   Bijlage B · stap 1: Conditie (§B.1)
   ===================================================================== */
lessons.push({
  id: 'hB-conditie', title: 'Conditie van een probleem',
  lead: 'Hoe gevoelig is het antwoord voor een kleine fout in de gegevens? Dat is de conditie van het probleem. Het conditiegetal zegt hoeveel een relatieve fout op de invoer hoogstens versterkt wordt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het conditiegetal</h2>
<p>Conditie is een eigenschap van het probleem zelf, niet van het algoritme. Dat komt in de volgende les.</p>
<p>Schrijf het probleem als een afbeelding \(f\) van een gegeven \(x\in X\) naar een resultaat \(f(x)\in Y\). Een kleine storing \(\delta x\) op het gegeven verandert het resultaat met \(\delta f(x)=f(x+\delta x)-f(x)\). Het conditiegetal vergelijkt de relatieve fout op het resultaat met die op het gegeven, voor heel kleine storingen.</p></div>`);
    add(root, B('definitie', ': conditiegetal voor de relatieve fout', tex`<p>Het <b>conditiegetal voor de relatieve fout</b> is</p>
$$K=\lim_{\delta\to0^+}\ \sup_{\|\delta x\|\le\delta}\ \frac{\|\delta f(x)\|\,/\,\|f(x)\|}{\|\delta x\|\,/\,\|x\|}.$$
<p>Het probleem is <b>goed geconditioneerd</b> als \(K\) klein is, en <b>slecht geconditioneerd</b> als \(K\) groot is.</p>`));
    add(root, tex`<div class="prose"><p>De breuk is de versterking voor één storing \(\delta x\). Het supremum neemt de slechtste storing, en de limiet beperkt je tot heel kleine storingen.</p>
<ul><li>\(K\) hangt af van \(x\). Het probleem heet goed geconditioneerd op \(\Omega\subseteq X\) als dat zo is voor elke \(x\in\Omega\).</li>
<li>Vuistregel. Is \(K\approx10^k\), dan verlies je ongeveer \(k\) beduidende cijfers.</li></ul><h2>Een afleidbare functie</h2>
<p>Is \(f\) een afleidbare functie van \(\mathbb R^n\) naar \(\mathbb R^m\), dan is</p>
$$K=\frac{\|J_f(x)\|\,\|x\|}{\|f(x)\|},$$
<p>met \(J_f(x)\in\mathbb R^{m\times n}\) de Jacobiaan. Voor een kleine storing is immers \(\delta f(x)\approx J_f(x)\,\delta x\), zodat de breuk wordt</p>
$$\frac{\|J_f(x)\,\delta x\|}{\|\delta x\|}\cdot\frac{\|x\|}{\|f(x)\|}.$$
<p>Het supremum van de eerste factor is de geïnduceerde matrixnorm \(\|J_f(x)\|\). Voor een scalaire functie wordt dat</p>
$$K=\left|\frac{x\,f'(x)}{f(x)}\right|.$$
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Twee scalaire functies, \(f(x)=\sqrt x\) en \(g(x)=e^{1/x}\), voor \(x\gt0\).</p>
<h4>1. De vierkantswortel</h4>
$$f'(x)=\frac1{2\sqrt x}\quad\Rightarrow\quad K=\left|\frac{x}{2\sqrt x\,\sqrt x}\right|=\frac12$$
<h4>2. De exponentiële functie</h4>
$$g'(x)=-\frac{e^{1/x}}{x^2}\quad\Rightarrow\quad K=\left|x\cdot\frac{-1}{x^2}\right|=\frac1x$$
<p><b>Besluit.</b> \(\sqrt x\) is overal goed geconditioneerd. \(e^{1/x}\) is slecht geconditioneerd dicht bij nul.</p></div><div class="prose"><h2>Demo, het conditiegetal van een scalaire functie</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(x-1\) is \(K=|x/(x-1)|\), en dat is minstens 100 voor \(x\) tussen ongeveer \(0.99\) en \(1.01\). Dit is de aftrekking van bijna gelijke getallen. Ook \(\ln x\) bij \(x\approx1\) en \(\sin x\) bij \(x\approx\pi\) zijn slecht geconditioneerd, want het resultaat ligt dicht bij nul.</p><h2>Voorbeeld B.1, het product van een matrix met een vector</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> \(y=Ax\) met \(A\in\mathbb C^{m\times n}\). Het gegeven is \(x\), het resultaat \(y\), en we werken met de 2-norm.</p>
<h4>1. Het conditiegetal in \(x\)</h4>
<p>De storing op het resultaat is \(A\,\delta x\), en het supremum van \(\|A\,\delta x\|_2/\|\delta x\|_2\) is \(\|A\|_2\).</p>$$\begin{aligned}K&=\lim_{\delta\to0^+}\ \sup_{\|\delta x\|\le\delta}\ \frac{\|A(x+\delta x)-Ax\|_2}{\|\delta x\|_2}\,\frac{\|x\|_2}{\|Ax\|_2}\\&=\frac{\|A\|_2\,\|x\|_2}{\|Ax\|_2}.\end{aligned} \tag{B.1}$$
<h4>2. Een bovengrens voor elke \(x\)</h4>
<p>Heeft \(A\) volle kolomrang, dan is \(A^+A=I\), met \(A^+\) de pseudo-inverse (A.2). Dus is \(x=A^+(Ax)\). Vul dat in (B.1) in.</p>$$\begin{aligned}K&=\frac{\|A\|_2\,\|A^+(Ax)\|_2}{\|Ax\|_2}\\&\le\frac{\|A\|_2\,\|A^+\|_2\,\|Ax\|_2}{\|Ax\|_2}=\kappa(A)\end{aligned}$$
<p><b>Besluit.</b> Voor elke \(x\) is \(K\le\kappa(A)\), het <b>conditiegetal van de matrix</b>.</p>
$$\kappa(A):=\|A\|_2\,\|A^+\|_2=\frac{\sigma_1}{\sigma_n}$$
</div><div class="prose"><p>Hier is \(\|A\|_2=\sigma_1\) de grootste singuliere waarde, en \(\|A^+\|_2=1/\sigma_n\) met \(\sigma_n\) de kleinste. Voor een vierkante inverteerbare matrix is \(A^+=A^{-1}\), dus \(\kappa(A)=\|A\|_2\,\|A^{-1}\|_2\).</p>
<h3>Een getallenvoorbeeld</h3></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(A=\operatorname{diag}(4,\,0.02)\), dus \(\kappa(A)=4/0.02=200\).</p>
<h4>1. Neem \(x=e_1\)</h4>
$$Ax=\begin{bmatrix}4\\0\end{bmatrix},\qquad K=\frac{4\cdot1}{4}=1$$
<h4>2. Neem \(x=e_2\)</h4>
$$Ax=\begin{bmatrix}0\\0.02\end{bmatrix},\qquad K=\frac{4\cdot1}{0.02}=200$$
<p><b>Besluit.</b> Dezelfde matrix geeft een goed of een slecht geconditioneerd product, afhankelijk van \(x\). De grens \(\kappa(A)\) is het slechtste geval.</p></div><div class="prose"><h2>Voorbeeld B.2, een stelsel oplossen</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Het stelsel \(Ax=b\) met \(A\in\mathbb C^{m\times m}\). De gegevens zijn \(A\) en \(b\), het resultaat is \(x\). Uit de cursus Numerieke Wiskunde ken je</p>$$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)\,\frac{\|\delta A\|_2}{\|A\|_2}+\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}.$$
<p>We gaan het deel voor een storing op \(b\) na.</p>
<h4>1. De storing op \(x\)</h4>
<p>Uit \(A(x+\delta x)=b+\delta b\) volgt \(\delta x=A^{-1}\delta b\).</p>
$$\|\delta x\|_2\le\|A^{-1}\|_2\,\|\delta b\|_2$$
<h4>2. Een ondergrens voor \(x\)</h4>
$$b=Ax\ \Rightarrow\ \|b\|_2\le\|A\|_2\,\|x\|_2\ \Rightarrow\ \|x\|_2\ge\frac{\|b\|_2}{\|A\|_2}$$
<h4>3. Deel de twee</h4>$$\frac{\|\delta x\|_2}{\|x\|_2}\le\frac{\|A^{-1}\|_2\,\|\delta b\|_2}{\|b\|_2/\|A\|_2}=\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}$$
<p><b>Besluit.</b> \(\kappa(A)\) is een bovengrens voor het conditiegetal van het probleem, bij storingen op \(A\) en op \(b\). De eerste ongelijkheid geldt ook als beide tegelijk gestoord zijn.</p></div><div class="prose"><h2>Demo, hoe gevoelig is de oplossing van Ax = b?</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De grens wordt bijna gehaald als \(b\) langs \(\sigma_1u_1\) ligt, bij ongeveer \(29^\circ\). Dan is \(x\) klein, terwijl een storing langs \(u_2\) sterk wordt opgeblazen. Ligt \(b\) langs \(\sigma_2u_2\), bij ongeveer \(119^\circ\), dan is \(K(b)\approx1\).</p><h2>Waarom unitaire transformaties zo belangrijk zijn</h2>
<p>Altijd is \(\kappa(A)\ge1\), want \(1=\|A^+A\|_2\le\|A^+\|_2\,\|A\|_2=\kappa(A)\). Een unitaire matrix haalt die grens.</p>$$U^*U=I\quad\Rightarrow\quad\kappa(U)=1$$
<p>Ze bewaart immers de lengte van elke vector, dus \(\|U\|_2=\|U^*\|_2=1\). Een unitaire transformatie versterkt dus geen enkele fout. Daarom gebruiken numerieke algoritmen zo graag Givens-rotaties en Householder-spiegelingen (hoofdstuk 2).</p>
<p>Het omgekeerde zie je bij het normaalstelsel \(A^TA\,x=A^Tb\). De singuliere waarden van \(A^TA\) zijn \(\sigma_i^2\), dus \(\kappa(A^TA)=\kappa(A)^2\). Je verliest dan ongeveer twee keer zoveel cijfers als via een QR-factorisatie van \(A\).</p></div>`);
    ui.quiz(root, { q: 'A is 3×3 met singuliere waarden 10, 1 en 0.001. Hoeveel cijfers verlies je ongeveer bij het oplossen van Ax = b met een stabiel algoritme?',
      opts: ['ongeveer 4', 'ongeveer 1', 'ongeveer 3', 'geen, het algoritme is stabiel'], correct: 0,
      why: 'κ(A) = σ₁/σ₃ = 10/0.001 = 10⁴. In het slechtste geval verlies je dus ongeveer log₁₀ κ = 4 cijfers. Stabiliteit voorkomt enkel dat het algoritme er zelf nog fouten bij maakt.' });
  },
});
