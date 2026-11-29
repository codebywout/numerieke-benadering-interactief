/* =====================================================================
   Hoofdstuk 10 · stap 1: Lineair of niet-lineair? (§10.1, Voorbeeld 10.1)
   ===================================================================== */
lessons.push({
  id: 'h10-start', title: 'Lineair of niet-lineair in de parameters?',
  lead: 'Zodra een onbekende parameter in de vorm van de basisfunctie zit, is er geen lineair stelsel meer: je moet zoeken.',
  build(root) {
    add(root, B('intuitie', ': wat betekent "lineair" in deze cursus?', tex`<p>"Lineair" slaat op de <b>onbekenden</b>, niet op de vorm van de kromme. \(a\sin t+b\cos t\) is een kromme, maar lineair in \(a\) en \(b\): verdubbel je \(a\) en \(b\), dan verdubbelt de uitkomst.</p>
<p>\(a\sin(\omega t)\) is <em>niet</em> lineair in \(\omega\). De frequentie zit in de vorm zelf. Dan is er geen matrixstelsel meer: je moet zoeken, en er kunnen meerdere lokale minima zijn. Een neuraal netwerk is hetzelfde verschijnsel: de gewichten zitten achter een niet-lineaire knik.</p>`));
    add(root, tex`<div class="prose">
<p>In de hoofdstukken 2 tot 7 schreven we de benadering steeds als een lineaire combinatie van <em>volledig gekende</em> basisfuncties, \(y(t)=\sum_kc_k\phi_k(t)\). De kleinste-kwadratenoplossing volgt dan uit een lineair stelsel: het overgedetermineerde stelsel of het normaalstelsel. In dit hoofdstuk hangen de basisfuncties zelf ook af van parameters die we willen bepalen.</p>
<h2>Twee voorbeelden uit de cursus</h2>
<p><b>Voorbeeld 10.1 (periodiek signaal).</b> Meet een signaal \((t_i,y_i)_{i=1}^N\) en benader het met \(n+1\) golven:</p>
$$y_n(t)=\sum_{k=0}^{n}a_k\sin(\omega_kt+\varphi_k) \tag{10.1}$$
<ul><li>Liggen de frequenties \(\omega_k\) en fasen \(\varphi_k\) vast, dan zoek je enkel de \(a_k\): een <b>lineair</b> probleem, zoals in deel I.</li>
<li>Zijn ook \(\omega_k\) en/of \(\varphi_k\) onbekend, dan is het probleem <b>niet-lineair</b>: ze zitten binnen de sinus en zijn in elke term gekoppeld aan \(a_k\).</li></ul>
<p>De kleinste-kwadratenbenadering is dan</p>
$$\begin{aligned}&(a_k,\omega_k,\varphi_k)_{k=0}^n\\&\quad=\arg\min\sum_{i=1}^{N}|y_i-y_n(t_i)|^2\end{aligned} \tag{10.2}$$
<p>een niet-lineair optimalisatieprobleem.</p>
<p><b>Voorbeeld 10.2 (straling).</b> Een vat bevat stoffen met radioactief verval. De gemeten straling benader je met \(y_n(t)=\sum_ka_ke^{-\lambda_kt}\): \(a_k\) is de hoeveelheid van stof \(k\), \(\lambda_k\) hangt samen met haar halfwaardetijd. Ken je de stoffen, dan ken je de \(\lambda_k\) en is het probleem lineair. Moet je ook de \(\lambda_k\) bepalen, dan is het niet-lineair. Die variant werken we uit in de volgende stap.</p>
<h2>De algemene vorm</h2>
<p>Beide problemen hebben de vorm</p>
$$c=\arg\min_c F(c), \tag{10.6}$$
<p>met \(c\) alle onbekende parameters en \(F\) de kwadratensom van de residu's. Numerieke methodes daarvoor zijn het onderwerp van hoofdstuk 11.</p></div>`);

    add(root, tex`<div class="scroll-x"><table class="data"><thead><tr><th></th><th>lineair probleem</th><th>niet-lineair probleem</th></tr></thead><tbody>
<tr><td>model</td><td>\(\sum_kc_k\phi_k(t)\), \(\phi_k\) gekend</td><td>parameters in de basisfuncties</td></tr>
<tr><td>oplossen</td><td>één lineair stelsel (QR, normaalstelsel)</td><td>iteratief zoeken (hoofdstuk 11)</td></tr>
<tr><td>minima</td><td>één (globaal) minimum</td><td>mogelijk veel lokale minima</td></tr>
<tr><td>startwaarde</td><td>niet nodig</td><td>bepaalt welk minimum je vindt</td></tr></tbody></table></div>`);

    // ---- demo: residu als functie van omega ----
    const d = ui.demo(root, 'Experiment', 'Een sinus met onbekende frequentie',
      tex`Data: \(N=25\) punten met stap \(\Delta t=0.5\), gemeten van \(y(t)=1.5\sin(1.2\,t)\) plus ruis. Voor elke \(\omega\) is de beste \(a\) een lineair kleinste-kwadratenprobleem; de grafiek toont het residu dat dan overblijft.`);
    const r = rng(7), dt = 0.5, T = Array.from({ length: 25 }, (_, i) => i * dt), Yd = T.map(t => 1.5 * Math.sin(1.2 * t) + 0.15 * gauss(r));
    const fitA = w => { const s = T.map(t => Math.sin(w * t)); const ss = s.reduce((u, v) => u + v * v, 0); return ss < 1e-12 ? 0 : s.reduce((u, v, i) => u + v * Yd[i], 0) / ss; };
    const resid = w => { const a = fitA(w); return T.reduce((u, t, i) => u + (Yd[i] - a * Math.sin(w * t)) ** 2, 0); };
    const curve = []; for (let w = 0.02; w <= 14; w += 0.02) curve.push([w, resid(w)]);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let om = 3;
    const draw = () => {
      const a = fitA(om), R = resid(om), fine = []; for (let t = 0; t <= 12; t += 0.02) fine.push([t, a * Math.sin(om * t)]);
      out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 12], y: [-2.2, 2.2], xlabel: 't', ylabel: 'y', height: 230,
          series: [{ pts: fine, color: 'var(--warm)', label: `model a·sin(ωt), a = ${nl(a, 2)}` }, { pts: T.map((t, i) => [t, Yd[i]]), noLine: true, marker: true, label: 'meetpunten' }] })}</div>
        <div>${ui.plot({ x: [0, 14], y: [0, 35], xlabel: 'ω', ylabel: 'residu', height: 230,
          series: [{ pts: curve, color: 'var(--accent)', label: 'residu na beste a' }, { pts: [[om, R]], noLine: true, marker: true, r: 6, color: 'var(--warm)', label: 'huidige ω' }] })}</div></div>
        <div class="readout"><span class="chip"><b>ω</b>${nl(om, 2)}</span><span class="chip"><b>beste a</b>${nl(a, 3)}</span><span class="chip ${R < 1 ? 'good' : 'warn'}"><b>residu</b>${nl(R, 3)}</span></div>
        <p class="caption">Diepe minima bij \\(\\omega\\approx1.2\\), \\(4\\pi-1.2\\approx11.37\\) en \\(4\\pi+1.2\\approx13.77\\): op dit rooster (\\(2\\pi/\\Delta t=4\\pi\\)) zijn die sinussen niet te onderscheiden. Daartussen liggen nog veel ondiepe lokale minima.</p>`;
      ui.typeset(out);
    };
    ui.slider(c, { label: 'ω', min: 0.1, max: 14, step: 0.01, value: 3, fmt: v => v.toFixed(2) }, v => { om = v; draw(); });
    draw();

    add(root, B('voorbeeld', ': sinus met onbekende frequentie', tex`<p><b>Gegeven.</b> Model \(y(t)=a\sin(\omega t)\), meetpunten op een rooster \(t_i=i\,\Delta t\).</p>
<h4>1. Vaste \(\omega\): lineair in \(a\)</h4>
<p>Met \(s_i=\sin(\omega t_i)\) is \(\sum_i(y_i-as_i)^2\) een parabool in \(a\). Afleiden en nul stellen:</p>
$$a(\omega)=\frac{\sum_is_iy_i}{\sum_is_i^2}.$$
<h4>2. Onbekende \(\omega\): niet-convex</h4>
<p>Vul \(a(\omega)\) in; het residu hangt dan enkel van \(\omega\) af. Op het rooster geldt</p>
$$\begin{aligned}\sin\big((\omega+\tfrac{2\pi}{\Delta t})\,t_i\big)&=\sin(\omega t_i+2\pi i)\\&=\sin(\omega t_i),\end{aligned}$$
<p>dus \(\omega\) en \(\omega+2\pi/\Delta t\) geven exact dezelfde waarden in de meetpunten. Ook \(2\pi/\Delta t-\omega\) past even goed, want \(\sin(-x)=-\sin x\) en het teken gaat in \(a\).</p>
<h4>3. Concreet</h4>
<p>Met \(\Delta t=1\) en \(t_i=1,2\): \(\sin(0.5)=0.479\) en \(\sin(1)=0.841\). Met \(\omega=0.5+2\pi=6.783\): \(\sin(6.783)=0.479\) en \(\sin(13.566)=0.841\). Dezelfde getallen, dus hetzelfde residu.</p>
<p><b>Besluit.</b> Een onbekende frequentie maakt het kleinste-kwadratenprobleem niet-lineair en <b>multimodaal</b> (veel lokale minima). Welk minimum een iteratieve methode vindt, hangt af van de startwaarde.</p>`));
    ui.quiz(root, { q: 'Welk model is lineair in zijn onbekende parameters?',
      opts: ['\\(y=a\\sin(\\omega t)\\) met onbekende \\(a\\) en \\(\\omega\\)', '\\(y=a+bt+c\\,e^{-2t}\\) met onbekende \\(a,b,c\\)', '\\(y=a\\,e^{-\\lambda t}\\) met onbekende \\(a\\) en \\(\\lambda\\)'], correct: 1,
      why: 'In \\(a+bt+c\\,e^{-2t}\\) zijn de basisfuncties \\(1\\), \\(t\\) en \\(e^{-2t}\\) volledig gekend; de onbekenden staan er lineair voor. De kromme is wel niet-lineair in \\(t\\), maar dat speelt geen rol.' });
  },
});
