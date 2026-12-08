/* =====================================================================
   Bijlage B · stap 1: Conditie (§B.1)
   ===================================================================== */
lessons.push({
  id: 'hB-conditie', title: 'Conditie van een probleem',
  lead: 'Hoe gevoelig is het antwoord voor een kleine fout in de gegevens? Dat is de conditie van het probleem. Het conditiegetal zegt hoeveel een relatieve fout op de invoer hoogstens versterkt wordt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Gegevens zijn nooit exact. Ze komen uit metingen, of ze worden afgerond als je ze in de computer stopt. De vraag is dan hoeveel het antwoord verandert als de gegevens een klein beetje veranderen.</p>
<p>Bij sommige problemen verandert het antwoord ongeveer even veel als de gegevens. Die noemen we goed geconditioneerd. Bij andere problemen wordt een kleine fout op de gegevens een grote fout op het antwoord. Die noemen we slecht geconditioneerd. Het <b>conditiegetal</b> is de factor waarmee een relatieve fout hoogstens versterkt wordt.</p>
<p>Conditie is een eigenschap van het probleem zelf. Ze hangt niet af van het algoritme waarmee je rekent. Geen enkel algoritme kan een slecht geconditioneerd probleem nauwkeurig oplossen als de gegevens al een fout bevatten. Over het algoritme gaat de volgende les, over stabiliteit.</p>

<h2>Het conditiegetal</h2>
<p>We vertrekken van een numeriek probleem dat je kan schrijven als een afbeelding \(f\). Die beeldt een gegeven \(x\in X\) af op een resultaat \(f(x)\in Y\). De gegevens en het resultaat mogen tot verschillende ruimten behoren. Elke ruimte heeft dan haar eigen norm.</p>
<p>Verander het gegeven een klein beetje, van \(x\) naar \(x+\delta x\). Het resultaat verandert dan met \(\delta f(x)=f(x+\delta x)-f(x)\). De relatieve fout op het gegeven is \(\|\delta x\|/\|x\|\), die op het resultaat \(\|\delta f(x)\|/\|f(x)\|\). Het conditiegetal is de grootste verhouding van die twee, voor heel kleine storingen.</p></div>`);
    add(root, B('definitie', ': conditiegetal voor de relatieve fout', tex`<p>Het <b>conditiegetal voor de relatieve fout</b> is</p>
$$K=\lim_{\delta\to0^+}\ \sup_{\|\delta x\|\le\delta}\ \frac{\|\delta f(x)\|\,/\,\|f(x)\|}{\|\delta x\|\,/\,\|x\|}.$$
<p>Het probleem is <b>goed geconditioneerd</b> als \(K\) klein is, en <b>slecht geconditioneerd</b> als \(K\) groot is.</p>`));
    add(root, tex`<div class="prose"><p>Lees de formule van binnen naar buiten. De breuk is de versterking van de relatieve fout voor één storing \(\delta x\). Het supremum neemt de slechtste storing met lengte hoogstens \(\delta\). De limiet laat die lengte naar nul gaan. Zo meet \(K\) enkel het lineaire effect van een kleine fout.</p>
<p>Het conditiegetal hangt af van het gegeven \(x\). Hetzelfde probleem kan voor de ene \(x\) goed en voor de andere \(x\) slecht geconditioneerd zijn. Het probleem heet goed geconditioneerd op een deelverzameling \(\Omega\subseteq X\) als het goed geconditioneerd is voor elke \(x\in\Omega\).</p>
<p>Een handige vuistregel. Is \(K\approx10^k\), dan verlies je ongeveer \(k\) beduidende cijfers. Bij \(K=1\) verlies je er geen.</p>

<h2>Een afleidbare functie</h2>
<p>Is \(f\) een afleidbare functie van \(\mathbb R^n\) naar \(\mathbb R^m\), dan is</p>
$$K=\frac{\|J_f(x)\|\,\|x\|}{\|f(x)\|},$$
<p>met \(J_f(x)\in\mathbb R^{m\times n}\) de Jacobiaan van \(f\). Je ziet dat zo in. Voor een kleine storing is \(\delta f(x)\approx J_f(x)\,\delta x\), en die benadering wordt exact in de limiet. De breuk in de definitie wordt dan</p>
$$\frac{\|J_f(x)\,\delta x\|}{\|\delta x\|}\cdot\frac{\|x\|}{\|f(x)\|}.$$
<p>Het supremum over alle richtingen van \(\delta x\) van de eerste factor is per definitie de geïnduceerde matrixnorm \(\|J_f(x)\|\). De tweede factor hangt niet van \(\delta x\) af.</p>
<p>Voor een scalaire functie is de Jacobiaan gewoon \(f'(x)\). Dan is</p>
$$K=\left|\frac{x\,f'(x)}{f(x)}\right|.$$
<p>Twee voorbeelden. Voor \(f(x)=\sqrt x\) is \(f'(x)=\tfrac12x^{-1/2}\), dus \(K=\bigl|x\cdot\tfrac12x^{-1/2}/\sqrt x\bigr|=\tfrac12\). De vierkantswortel is dus overal goed geconditioneerd. Ze halveert zelfs een relatieve fout. Voor \(g(x)=e^{1/x}\) is \(g'(x)=-x^{-2}e^{1/x}\), dus \(K=|x\cdot(-x^{-2})|=1/x\). Dat groeit onbegrensd als \(x\) naar \(0\) gaat. Dichtbij nul is dat probleem dus slecht geconditioneerd.</p>

<h2>Demo, het conditiegetal van een scalaire functie</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(x-1\) is \(K=|x/(x-1)|\), en dat is minstens 100 voor \(x\) tussen ongeveer \(0.99\) en \(1.01\). In \(x=1\) is \(K\) zelfs oneindig. Dit is de aftrekking van bijna gelijke getallen. Het is een eigenschap van het probleem, niet van de computer. Ook \(\ln x\) bij \(x\approx1\) en \(\sin x\) bij \(x\approx\pi\) zijn slecht geconditioneerd, want het resultaat ligt dicht bij nul. Voor \(\sqrt x\) is \(K=\tfrac12\) overal, en voor \(e^{1/x}\) groeit \(K=1/x\) pas bij kleine \(x\).</p>

<h2>Voorbeeld B.1, het product van een matrix met een vector</h2>
<p>Neem \(y=Ax\) met \(A\in\mathbb C^{m\times n}\). Het gegeven is \(x\), het resultaat is \(y\), en we werken met de 2-norm in \(\mathbb C^n\) en \(\mathbb C^m\). De storing op het resultaat is \(A(x+\delta x)-Ax=A\,\delta x\). Het supremum van \(\|A\,\delta x\|_2/\|\delta x\|_2\) is \(\|A\|_2\). Dat geeft</p>
$$\begin{aligned}K&=\lim_{\delta\to0^+}\ \sup_{\|\delta x\|\le\delta}\ \frac{\|A(x+\delta x)-Ax\|_2}{\|\delta x\|_2}\,\frac{\|x\|_2}{\|Ax\|_2}\\&=\frac{\|A\|_2\,\|x\|_2}{\|Ax\|_2}.\end{aligned} \tag{B.1}$$
<p>Ook hier hangt \(K\) af van het gegeven \(x\). Je kan wel een bovengrens vinden die voor elke \(x\) geldt. Stel dat \(A\) volle kolomrang heeft. Dan is \(A^+A=I\), met \(A^+\) de pseudo-inverse (A.2). Dus \(x=A^+(Ax)\), en daaruit volgt \(\|x\|_2\le\|A^+\|_2\,\|Ax\|_2\). Vul dat in (B.1) in.</p>
$$\begin{aligned}K&=\frac{\|A\|_2\,\|A^+(Ax)\|_2}{\|Ax\|_2}\\&\le\frac{\|A\|_2\,\|A^+\|_2\,\|Ax\|_2}{\|Ax\|_2}=\kappa(A)\end{aligned}$$
<p>Het getal</p>
$$\kappa(A):=\|A\|_2\,\|A^+\|_2=\frac{\sigma_1}{\sigma_n}$$
<p>heet het <b>conditiegetal van de matrix</b> \(A\). De laatste gelijkheid volgt uit de singuliere waarden. Er geldt \(\|A\|_2=\sigma_1\), de grootste singuliere waarde, en \(\|A^+\|_2=1/\sigma_n\), met \(\sigma_n\) de kleinste. Voor een vierkante, inverteerbare matrix (\(m=n\)) is \(A^+=A^{-1}\), dus \(\kappa(A)=\|A\|_2\,\|A^{-1}\|_2\).</p>
<p>Een klein voorbeeld maakt het verschil tussen \(K\) en \(\kappa(A)\) duidelijk. Neem \(A=\operatorname{diag}(4,\,0.02)\). De singuliere waarden zijn \(4\) en \(0.02\), dus \(\kappa(A)=4/0.02=200\). Neem eerst \(x=e_1\). Dan is \(Ax=(4,0)^T\) en geeft (B.1) \(K=4\cdot1/4=1\). Neem dan \(x=e_2\). Nu is \(Ax=(0,\,0.02)^T\) en is \(K=4\cdot1/0.02=200\). Dezelfde matrix geeft dus een goed of een slecht geconditioneerd product, afhankelijk van \(x\). De grens \(\kappa(A)\) is het slechtste geval.</p>

<h2>Voorbeeld B.2, een stelsel oplossen</h2>
<p>Los nu het stelsel \(Ax=b\) op, met \(A\in\mathbb C^{m\times m}\) en \(b\in\mathbb C^m\). De gegevens zijn \(A\) en \(b\), het resultaat is \(x\). In de cursus Numerieke Wiskunde werd afgeleid dat</p>
$$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)\,\frac{\|\delta A\|_2}{\|A\|_2}+\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}.$$
<p>Het deel voor een storing op \(b\) alleen kan je snel nagaan. Uit \(A(x+\delta x)=b+\delta b\) en \(Ax=b\) volgt \(A\,\delta x=\delta b\), dus \(\delta x=A^{-1}\delta b\) en \(\|\delta x\|_2\le\|A^{-1}\|_2\,\|\delta b\|_2\). Uit \(b=Ax\) volgt \(\|b\|_2\le\|A\|_2\,\|x\|_2\). Deel de eerste ongelijkheid door \(\|x\|_2\) en gebruik de tweede.</p>
$$\frac{\|\delta x\|_2}{\|x\|_2}\le\frac{\|A^{-1}\|_2\,\|\delta b\|_2}{\|b\|_2/\|A\|_2}=\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}$$
<p>Het conditiegetal van de matrix is dus een bovengrens voor het conditiegetal van het probleem, bij storingen op \(A\) en op \(b\) afzonderlijk. De ongelijkheid houdt ook rekening met storingen op beide tegelijk.</p>

<h2>Demo, hoe gevoelig is de oplossing van Ax = b?</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De grens wordt bijna gehaald als \(b\) langs \(\sigma_1u_1\) ligt, bij ongeveer \(29^\circ\). Dan is \(x\) klein, terwijl een storing \(\delta b\) langs \(u_2\) met \(\kappa\) wordt opgeblazen. Ligt \(b\) langs \(\sigma_2u_2\), bij ongeveer \(119^\circ\), dan is \(x\) groot en is \(K(b)\approx1\). Hetzelfde stelsel is dus goed of slecht geconditioneerd, afhankelijk van \(b\). Hoe groter \(\kappa\), hoe smaller de piek. \(\kappa(A)\) is een bovengrens over alle \(b\).</p>

<h2>Waarom unitaire transformaties zo belangrijk zijn</h2>
<p>Het conditiegetal van een matrix is altijd groter dan of gelijk aan 1. Bij volle kolomrang is \(A^+A=I\), dus \(1=\|I\|_2=\|A^+A\|_2\le\|A^+\|_2\,\|A\|_2=\kappa(A)\). Voor een unitaire matrix wordt die grens gehaald.</p>
$$U^*U=I\quad\Rightarrow\quad\kappa(U)=1$$
<p>Een unitaire matrix bewaart immers de lengte van elke vector, dus \(\|U\|_2=1\). Haar inverse \(U^*\) is ook unitair, dus ook \(\|U^*\|_2=1\). Een unitaire transformatie versterkt dus geen enkele fout. Daarom werken numerieke algoritmen zo graag met unitaire transformaties, zoals Givens-rotaties en Householder-spiegelingen in hoofdstuk 2.</p>
<p>Het omgekeerde zie je bij het normaalstelsel \(A^TA\,x=A^Tb\) van een kleinste-kwadratenprobleem. De singuliere waarden van \(A^TA\) zijn de kwadraten \(\sigma_i^2\), dus \(\kappa(A^TA)=\kappa(A)^2\). Met \(\kappa(A)=200\) wordt dat \(4\cdot10^4\). Via het normaalstelsel verlies je dus ongeveer twee keer zoveel cijfers als via een QR-factorisatie van \(A\) zelf.</p></div>`);
    ui.quiz(root, { q: 'A is 3×3 met singuliere waarden 10, 1 en 0.001. Hoeveel cijfers verlies je ongeveer bij het oplossen van Ax = b met een stabiel algoritme?',
      opts: ['ongeveer 4', 'ongeveer 1', 'ongeveer 3', 'geen, het algoritme is stabiel'], correct: 0,
      why: 'κ(A) = σ₁/σ₃ = 10/0.001 = 10⁴. In het slechtste geval verlies je dus ongeveer log₁₀ κ = 4 cijfers. Stabiliteit voorkomt enkel dat het algoritme er zelf nog fouten bij maakt.' });
  },
});
