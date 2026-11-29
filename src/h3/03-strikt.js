/* =====================================================================
   Hoofdstuk 3 · stap 3: Beste benadering in een genormeerde deelruimte (§3.2.3)
   ===================================================================== */
lessons.push({
  id: 'h3-strikt', title: 'Eenheidsbollen en unieke beste benadering',
  lead: 'De vorm van de eenheidsbol beslist of een beste benadering uniek is. Een bol zonder vlakke stukken (strikt convex) geeft altijd precies één antwoord.',
  build(root) {
    add(root, tex`<div class="prose">
<p>De <b>eenheidsbol</b> \(B(\mathbf 0,1)=\{\mathbf y:\|\mathbf y\|=1\}\) speelt een sleutelrol. In \(\mathbb R^2\) en \(\mathbb R^3\) kan je hem tekenen.</p>
<p><b>Voorbeeld 3.1.</b> Een punt \(\mathbf f\) benaderen door een punt \(\mathbf y\) op een rechte \(Y\) door de oorsprong: laat een "cirkel" (de bol van de gekozen norm) rond \(\mathbf f\) groeien tot hij \(Y\) raakt. Het raakpunt heeft de kleinste afstand tot \(\mathbf f\). In de 2-norm bestaat het raakpunt altijd en is het uniek. In de 1- en \(\infty\)-norm bestaat het ook, maar kan een hele zijde van het vierkant op \(Y\) vallen: dan zijn er oneindig veel beste benaderingen.</p></div>`);

    const d = ui.demo(root, 'Figuur 3.4 en 3.6, interactief', 'Een bol rond f laten groeien tot hij de rechte raakt',
      tex`Kies de norm en de richting van de rechte \(Y\). De bol \(\{\mathbf y:\|\mathbf y-\mathbf f\|_p=r\}\) groeit tot hij \(Y\) raakt; groen is de verzameling beste benaderingen. Voor \(p\lt1\) is de "bol" niet convex: dan is \(\|\cdot\|_p\) geen norm.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let p = 1, ang = -45;
    const F = [1, 1];
    const draw = () => {
      const t0 = ang * Math.PI / 180, u = [Math.cos(t0), Math.sin(t0)];
      const phi = t => pnorm2(F[0] - t * u[0], F[1] - t * u[1], p);
      let best = Infinity; const ts = linspace(-4, 4, 8001), vals = ts.map(phi);
      vals.forEach(v => { if (v < best) best = v; });
      const on = ts.filter((t, i) => vals[i] <= best * (1 + 1e-7) + 1e-12);
      const tlo = on[0], thi = on[on.length - 1], uniq = thi - tlo < 2e-3;
      const S = 46, cx = 160, cy = 165, X = x => cx + S * x, Y = y => cy - S * y;
      const path = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join(' ') + 'Z';
      const L = 3.2;
      let svg = `<svg viewBox="0 0 320 320" style="max-width:320px;width:100%">
<line x1="${X(-L)}" y1="${Y(0)}" x2="${X(L)}" y2="${Y(0)}" stroke="var(--line)"/><line x1="${X(0)}" y1="${Y(-3.2)}" x2="${X(0)}" y2="${Y(3.3)}" stroke="var(--line)"/>
<path d="${path(ballPath(p, 1))}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1" opacity=".55"/>
<line x1="${X(-L * u[0])}" y1="${Y(-L * u[1])}" x2="${X(L * u[0])}" y2="${Y(L * u[1])}" stroke="var(--ink)" stroke-width="1.6"/>
<text x="${X(2.2 * u[0]) + 6}" y="${Y(2.2 * u[1]) - 6}" style="fill:var(--ink);font-weight:600">Y</text>
<path d="${path(ballPath(p, best, F[0], F[1]))}" fill="none" stroke="var(--warm)" stroke-width="2"/>`;
      svg += uniq ? `<circle cx="${X(tlo * u[0])}" cy="${Y(tlo * u[1])}" r="5" fill="var(--ok)"/>`
        : `<line x1="${X(tlo * u[0])}" y1="${Y(tlo * u[1])}" x2="${X(thi * u[0])}" y2="${Y(thi * u[1])}" stroke="var(--ok)" stroke-width="5" stroke-linecap="round"/>`;
      svg += `<circle cx="${X(F[0])}" cy="${Y(F[1])}" r="4" fill="var(--hot)"/><text x="${X(F[0]) + 7}" y="${Y(F[1]) - 7}" style="fill:var(--hot);font-weight:600">f</text></svg>`;
      const pl = p === Infinity ? '∞' : p;
      out.innerHTML = `<div class="split"><div>${svg}</div><div><div class="readout" style="flex-direction:column;align-items:flex-start">
<span class="chip"><b>norm</b>p = ${pl}${p < 1 ? ' (geen norm!)' : ''}</span>
<span class="chip"><b>afstand ρ(f, Y)</b>${nl(best, 4)}</span>
<span class="chip ${uniq ? 'good' : 'warn'}"><b>beste benadering</b>${uniq ? `uniek: t = ${nl(tlo, 3)}` : `niet uniek: t ∈ [${nl(tlo, 3)}, ${nl(thi, 3)}]`}</span></div>
<p class="caption">Lichtblauw: de eenheidsbol {‖y‖<sub>p</sub> = 1}. Oranje: de kleinste bol rond f die Y raakt. De parameter t meet langs een eenheidsvector van Y.</p></div></div>`;
    };
    ui.select(c, 'norm', [{ v: '0.5', t: 'p = 0.5 (geen norm)' }, { v: '1', t: 'p = 1' }, { v: '1.5', t: 'p = 1.5' }, { v: '2', t: 'p = 2' }, { v: '4', t: 'p = 4' }, { v: 'inf', t: 'p = ∞' }], v => { p = v === 'inf' ? Infinity : +v; draw(); }, '1');
    ui.slider(c, { label: 'richting Y', min: -90, max: 90, step: 1, value: -45, fmt: v => v + '°' }, v => { ang = v; draw(); });
    draw();
    ui.info(d, 'Probeer p = 1 met richting −45°: een hele zijde van de ruit valt op Y. Bij p = ∞ gebeurt hetzelfde met richting 0° of 90°. Voor 1 < p < ∞ is de bol rond en is het raakpunt altijd uniek.');

    add(root, B('voorbeeld', ': oneindig veel beste benaderingen in de 1-norm', tex`<p><b>Gegeven.</b> \(\mathbf f=(1,1)\) in \(\mathbb R^2\) met \(\|\cdot\|_1\), en \(Y=\{t(1,-1):t\in\mathbb R\}\).</p>
<h4>Uitwerking</h4>
$$\|(1,1)-t(1,-1)\|_1=|1-t|+|1+t| .$$
<p>Voor \(t\in[-1,1]\) is dat \((1-t)+(1+t)=2\). Voor \(|t|\gt1\) is het \(2|t|\gt2\), bv. \(4\) bij \(t=2\).</p>
<p><b>Besluit.</b> Elk punt \(t(1,-1)\) met \(t\in[-1,1]\) is een beste benadering, allemaal op afstand 2. Dat is precies de groene lijn in het experiment.</p>`));

    add(root, tex`<div class="prose"><h2>Convexiteit</h2></div>`);
    add(root, B('definitie', ': Definitie 3.2.5, (strikt) convex', tex`<p>\(C\subset V\) is <b>convex</b> als voor alle \(\mathbf x_1,\mathbf x_2\in C\) en \(\lambda,\mu\gt0\) met \(\lambda+\mu=1\) ook \(\lambda\mathbf x_1+\mu\mathbf x_2\in C\). Liggen al die punten in het <em>inwendige</em> van \(C\), dan is \(C\) <b>strikt convex</b>.</p>
<p>Meetkundig: het open lijnstuk tussen twee punten van \(C\) ligt in \(C\) (of in het inwendige, bij strikte convexiteit).</p>`));
    add(root, tex`<div class="prose"><p><b>Elke gesloten bol is convex.</b> Neem \(\mathbf x_1,\mathbf x_2\) met \(\|\mathbf x_i-\mathbf a\|\le r\). Dan</p>
$$\begin{aligned}\|\lambda\mathbf x_1+(1-\lambda)\mathbf x_2-\mathbf a\|&\le\lambda\|\mathbf x_1-\mathbf a\|+(1-\lambda)\|\mathbf x_2-\mathbf a\|\\&\le r .\end{aligned}$$
<p>In het bijzonder is de eenheidsbol van elke norm convex. Voor \(p\lt1\) is de "bol" niet convex (zie het experiment): daarom is \(\|\cdot\|_p\) dan geen norm (de driehoeksongelijkheid faalt).</p></div>`);
    add(root, B('definitie', ': Definitie 3.2.6, strikte norm', tex`<p>Een genormeerde ruimte is <b>strikt genormeerd</b> als haar eenheidsbol strikt convex is: het boloppervlak bevat geen rechte stukken. Equivalent:</p>
$$\mathbf x_1\ne\mathbf x_2,\ \|\mathbf x_1\|=\|\mathbf x_2\|=1\ \Longrightarrow\ \|\mathbf x_1+\mathbf x_2\|\lt2 .$$
<p>De 1- en \(\infty\)-norm in \(\mathbb R^n\) zijn niet strikt, en ook de maximumnorm in \(C[a,b]\) niet.</p>`));
    add(root, B('voorbeeld', ': de maximumnorm in C[0, 1] is niet strikt', tex`<p><b>Gegeven.</b> \(f(x)=1\) en \(g(x)=x\) op \([0,1]\).</p>
<h4>Uitwerking</h4>
<p>\(\|f\|_\infty=\|g\|_\infty=1\) en \(f\ne g\), maar \(\|f+g\|_\infty=\max(1+x)=2\). De strikte ongelijkheid faalt.</p>
<p><b>Besluit.</b> Op de eenheidsbol van \(C[0,1]\) liggen rechte stukken: alle \(\lambda f+(1-\lambda)g\) hebben norm 1. Dat is de reden waarom minimax-benaderingen extra theorie vragen (hoofdstuk 4).</p>`));

    add(root, tex`<div class="prose"><h2>Bestaan en uniciteit</h2>
<p><b>Stelling 3.2.3.</b> Zij \(D\) een <b>eindigdimensionale</b> deelruimte van een <b>strikt</b> genormeerde ruimte \(V\), en \(\mathbf v\in V\). Dan bestaat de beste benadering van \(\mathbf v\) in \(D\) en is ze uniek.</p></div>`);
    add(root, P(tex`<p><b>Bestaan.</b> Noem \(d=\inf_{\mathbf w\in D}\|\mathbf v-\mathbf w\|\) en neem een rij \(\mathbf w_k\in D\) met \(\|\mathbf v-\mathbf w_k\|\) dalend naar \(d\). Die rij is begrensd:</p>
$$\|\mathbf w_k\|\le\|\mathbf w_k-\mathbf v\|+\|\mathbf v\|\le\|\mathbf w_1-\mathbf v\|+\|\mathbf v\| .$$
<p>Schrijf \(\mathbf w_k=\sum_ic_{ki}\mathbf a_i\) in een basis van \(D\). Dan zijn ook de coëfficiëntvectoren begrensd (hier gebruik je eindige dimensie), dus heeft de rij een convergente deelrij (Bolzano-Weierstrass) met limiet \((\hat c_1,\dots,\hat c_n)\). Met \(\boldsymbol\zeta=\sum_i\hat c_i\mathbf a_i\in D\):</p>
$$\|\mathbf v-\boldsymbol\zeta\|\le\underbrace{\|\mathbf v-\mathbf w_k\|}_{\to d}+\underbrace{\|\mathbf w_k-\boldsymbol\zeta\|}_{\to0},$$
<p>dus \(\|\mathbf v-\boldsymbol\zeta\|=d\): \(\boldsymbol\zeta\) is een beste benadering.</p>
<p><b>Uniciteit</b> (uit het ongerijmde). Stel \(\mathbf v_1\ne\mathbf v_2\) beide op afstand \(d\gt0\). Dan liggen \(\mathbf e_i=(\mathbf v-\mathbf v_i)/d\) op de eenheidsbol, en door strikte convexiteit</p>
$$\Big\|\mathbf v-\tfrac{\mathbf v_1+\mathbf v_2}2\Big\|=d\,\Big\|\tfrac12\mathbf e_1+\tfrac12\mathbf e_2\Big\|\lt d .$$
<p>Maar \(\tfrac12(\mathbf v_1+\mathbf v_2)\in D\): een betere benadering, tegenspraak.</p>`));
    add(root, B('intuitie', ': waarom strikt convex uniciteit geeft', tex`<p>Twee beste benaderingen liggen allebei op de rand van de kleinste bol rond \(\mathbf v\) die \(D\) raakt. Hun midden ligt in \(D\) (een deelruimte is convex). Heeft de bol geen vlakke stukken, dan ligt dat midden strikt binnen de bol, dus dichter bij \(\mathbf v\). Bij de 1-norm in het experiment ligt het midden van de groene lijn wél op de rand: geen tegenspraak, dus geen uniciteit.</p>`));
    ui.quiz(root, { q: 'In welke ruimte is de beste benadering in een eindigdimensionale deelruimte altijd uniek?',
      opts: ['ℝⁿ met de ∞-norm', 'C[a, b] met de maximumnorm', 'ℝⁿ met de p-norm, 1 < p < ∞'], correct: 2,
      why: 'Voor 1 < p < ∞ is de eenheidsbol strikt convex, dus Stelling 3.2.3 geeft bestaan en uniciteit. De ∞-norm en de maximumnorm zijn niet strikt; daar bestaat de beste benadering wel, maar ze hoeft niet uniek te zijn.' });
  },
  kern: [
    tex`Benaderen in een norm: laat de bol rond \(\mathbf f\) groeien tot hij \(D\) raakt. De vorm van de eenheidsbol bepaalt het raakpunt (Voorbeeld 3.1).`,
    tex`Elke gesloten bol in een genormeerde ruimte is convex. Strikt genormeerd: \(\|\mathbf x_1\|=\|\mathbf x_2\|=1\), \(\mathbf x_1\ne\mathbf x_2\Rightarrow\|\mathbf x_1+\mathbf x_2\|\lt2\) (geen rechte stukken op de bol).`,
    tex`\(\|\cdot\|_1\), \(\|\cdot\|_\infty\) en de maximumnorm in \(C[a,b]\) zijn niet strikt; \(\|\cdot\|_p\) met \(1\lt p\lt\infty\) wel.`,
    tex`Stelling 3.2.3: eindigdimensionale \(D\) geeft bestaan (compactheid); strikte norm geeft uniciteit (het midden van twee oplossingen is beter).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Zoek alle beste benaderingen van \(\mathbf f=(2,0)\) op de rechte \(Y=\{t(1,1)\}\) in de \(\infty\)-norm.</p>`,
      a: tex`<p>\(\|(2-t,-t)\|_\infty=\max(|2-t|,|t|)\), minimaal als \(|2-t|=|t|\), dus \(t=1\), met waarde 1. Uniek: in deze richting raakt een hoek van het vierkant de rechte, geen zijde.</p>` },
    { t: 'reken', q: tex`<p>Ga met de definitie na dat \(\|\cdot\|_1\) op \(\mathbb R^2\) niet strikt is.</p>`,
      a: tex`<p>Neem \(\mathbf x_1=(1,0)\), \(\mathbf x_2=(0,1)\): beide hebben norm 1, ze verschillen, en \(\|\mathbf x_1+\mathbf x_2\|_1=2\), niet \(\lt2\). Het lijnstuk ertussen ligt op de rand van de ruit.</p>` },
    { t: 'begrip', q: tex`<p>Waar gebruikt het bestaansbewijs van Stelling 3.2.3 dat \(D\) eindigdimensionaal is? Geef een situatie waarin de beste benadering niet bestaat als \(D\) oneindigdimensionaal is.</p>`,
      a: tex`<p>In de stap "begrensde coëfficiëntvectoren hebben een convergente deelrij": dat is Bolzano-Weierstrass in \(\mathbb R^n\). Voorbeeld: in \(C[0,1]\) met de max-norm is de deelruimte van alle veeltermen dicht (Weierstrass), dus de afstand van \(f(x)=|x-\tfrac12|\) tot die deelruimte is 0, maar \(f\) is zelf geen veelterm: het infimum wordt niet bereikt.</p>` },
    { t: 'examen', q: tex`<p>Formuleer en bewijs de uniciteit in Stelling 3.2.3. Waarom volstaat convexiteit (zonder "strikt") niet?</p>`,
      a: tex`<p>Zie het bewijs hierboven: twee verschillende beste benaderingen \(\mathbf v_1,\mathbf v_2\) op afstand \(d\) geven via strikte convexiteit \(\|\mathbf v-\tfrac12(\mathbf v_1+\mathbf v_2)\|\lt d\), terwijl het midden in \(D\) ligt.</p>
<p>Met enkel convexiteit krijg je \(\le d\): het midden is dan ook een beste benadering, maar er volgt geen tegenspraak. Het 1-norm-voorbeeld met \(\mathbf f=(1,1)\) toont dat er dan echt oneindig veel kunnen zijn.</p>` },
  ],
});
