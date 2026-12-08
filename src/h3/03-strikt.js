/* =====================================================================
   Hoofdstuk 3 · stap 3: Beste benadering in een deelruimte (§3.2.4)
   ===================================================================== */
lessons.push({
  id: 'h3-strikt', title: 'Eenheidsbollen en unieke beste benadering',
  lead: 'Wanneer is de beste benadering in een deelruimte uniek? Als de deelruimte eindigdimensionaal is en de eenheidsbol geen vlakke stukken heeft. Zo\'n norm heet strikt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je zoekt het punt van een rechte dat het dichtst bij een gegeven punt \(\mathbf f\) ligt. Blaas daarvoor een bol op rond \(\mathbf f\), tot hij de rechte net raakt. Het raakpunt is de beste benadering. Welke vorm die bol heeft, hangt af van de norm. In de 2-norm is het een gewone cirkel. In de 1-norm is het een ruit, in de \(\infty\)-norm een vierkant.</p>
<p>Een cirkel raakt een rechte altijd in precies één punt. Een vierkant kan een rechte langs een hele zijde raken. Dan zijn er oneindig veel beste benaderingen. Het verschil zit dus in de rechte stukken op de rand van de bol. Een bol zonder rechte stukken heet strikt convex. Met zo'n bol is de beste benadering altijd uniek.</p>
<h2>De eenheidsbol</h2>
<p>We karakteriseren benaderingen van een vector in een deelruimte. Daarbij speelt de <b>eenheidsbol</b></p>
$$B(\mathbf 0,1)=\{\mathbf y:\|\mathbf y\|=1\}$$
<p>een belangrijke rol. We vertrekken van meetkundige beelden in \(\mathbb R^2\) en \(\mathbb R^3\).</p>
<h2>Voorbeeld 3.1, bollen van verschillende normen</h2>
<p>De figuur toont de eenheidscirkels in het vlak voor de 1-norm, de 2-norm, de 4-norm en de \(\infty\)-norm, zoals Figuur 3.4 van de cursus. Elke kromme bevat de punten \((x,y)\) met \(\|(x,y)\|_p=1\).</p></div>`);
    {
      const ang = linspace(0, 2 * Math.PI, 361), ring = p => ang.map(a => {
        const c = Math.cos(a), s = Math.sin(a), r = p === Infinity ? Math.max(Math.abs(c), Math.abs(s)) : Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
        return [c / r, s / r];
      });
      add(root, tex`<figure class="fig-plot"><div style="max-width:420px;margin:0 auto">${ui.plot({ x: [-1.25, 1.25], y: [-1.25, 1.25], width: 420, height: 420, equal: true, xticks: [-1, -0.5, 0, 0.5, 1], yticks: [-1, -0.5, 0, 0.5, 1], aria: 'eenheidscirkels voor de 1-, 2-, 4- en oneindig-norm',
        series: [{ pts: ring(1), color: 'var(--hot)', width: 2.2, label: 'p = 1' }, { pts: ring(2), color: 'var(--accent)', width: 2.2, label: 'p = 2' },
          { pts: ring(4), color: 'var(--ok)', width: 2.2, label: 'p = 4' }, { pts: ring(Infinity), color: 'var(--warm)', width: 2.2, label: 'p = ∞' }] })}</div><figcaption>Eenheidscirkels \(\{(x,y):\|(x,y)\|_p=1\}\). Hoe groter \(p\), hoe meer de cirkel naar het vierkant van de \(\infty\)-norm opschuift. De ruit (\(p=1\)) en het vierkant (\(p=\infty\)) hebben rechte zijden, de andere krommen niet.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose"><p>Figuur 3.5 van de cursus toont eenheidsbollen in de ruimte, onder meer \(\{\mathbf x:\|\mathbf x\|_2\le1\}\) en \(\{\mathbf x:\|\mathbf x\|_\infty\le1\}\), een gewone bol en een kubus. De demo hieronder tekent de cirkels ook, voor elke \(p\).</p>
<p>Benader een punt \(\mathbf f\) van het vlak door een punt \(\mathbf y\) van een rechte \(Y\) door de oorsprong. Zoek daarvoor de "cirkel" met middelpunt \(\mathbf f\) en een straal \(r\) die de rechte \(Y\) net raakt. Het raakpunt is het punt \(\mathbf y\) met de kleinste natuurlijke afstand tot \(\mathbf f\). Uit Figuur 3.6 van de cursus volgt dat de beste benadering volgens de 2-norm altijd bestaat en uniek is. Volgens de 1- en de \(\infty\)-norm bestaat ze ook altijd, maar ze is niet altijd uniek. Voor een welbepaalde rechte zijn er in de 1-norm oneindig veel beste benaderingen.</p>
<p>Reken dat na met \(\mathbf f=(1,1)\) en \(Y=\{t(1,-1):t\in\mathbb R\}\). In de 1-norm is</p>
$$\|(1,1)-t(1,-1)\|_1=|1-t|+|1+t|.$$
<p>Voor \(t\in[-1,1]\) is dat \((1-t)+(1+t)=2\). Voor \(|t|\gt1\) is het \(2|t|\gt2\). Elk punt \(t(1,-1)\) met \(t\in[-1,1]\) is dus een beste benadering, allemaal op afstand 2. Een zijde van de ruit valt hier samen met \(Y\).</p>
<p>Ook in hoogdimensionale ruimten gedragen normen zich typisch zoals de \(p\)-norm met \(1\lt p\lt\infty\), met hoogstens één beste benadering. Of ze gedragen zich zoals de 1- of de \(\infty\)-norm, met mogelijk oneindig veel beste benaderingen.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, wanneer is de beste benadering niet uniek?</h2>
<p><b>De vraag.</b> Benader \(\mathbf f=(1,1)\) door een punt van een rechte \(Y\) door de oorsprong, zoals in Figuren 3.4 en 3.6. Zoek een norm en een richting van \(Y\) waarbij er oneindig veel beste benaderingen zijn.</p>
<p><b>Wat je ziet.</b> De lichtblauwe vorm is de eenheidsbol \(\{\mathbf y:\|\mathbf y\|_p=1\}\). De oranje bol rond \(\mathbf f\) is de kleinste die \(Y\) raakt. Het raakpunt is groen. Is het een heel lijnstuk, dan zijn al die punten beste benaderingen. Voor \(p\lt1\) is de "bol" niet convex, dan is \(\|\cdot\|_p\) geen norm.</p>
<p><b>Probeer dit.</b> Draai \(Y\) bij \(p=2\). Kies dan \(p=1\) of \(p=\infty\) en draai opnieuw. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let p = 2, ang = -20;
      const F = [1, 1];
      const draw = () => {
        const t0 = ang * Math.PI / 180, u = [Math.cos(t0), Math.sin(t0)];
        const phi = t => pnorm2(F[0] - t * u[0], F[1] - t * u[1], p);
        let best = Infinity; const ts = linspace(-4, 4, 8001), vals = ts.map(phi);
        vals.forEach(v => { if (v < best) best = v; });
        const on = ts.filter((t, i) => vals[i] <= best * (1 + 1e-7) + 1e-12);
        const tlo = on[0], thi = on[on.length - 1], uniq = thi - tlo < 2e-3, ok = !uniq && p >= 1;
        const S = 46, cx = 160, cy = 165, X = x => cx + S * x, Y = y => cy - S * y;
        const path = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join(' ') + 'Z';
        const L = 3.2;
        let svg = `<svg viewBox="0 0 320 320" style="max-width:320px;width:100%;display:block;margin:0 auto" role="img" aria-label="bol rond f die de rechte Y raakt">
<line x1="${X(-L)}" y1="${Y(0)}" x2="${X(L)}" y2="${Y(0)}" stroke="var(--line)"/><line x1="${X(0)}" y1="${Y(-3.2)}" x2="${X(0)}" y2="${Y(3.3)}" stroke="var(--line)"/>
<path d="${path(ballPath(p, 1))}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1" opacity=".55"/>
<line x1="${X(-L * u[0])}" y1="${Y(-L * u[1])}" x2="${X(L * u[0])}" y2="${Y(L * u[1])}" stroke="var(--ink)" stroke-width="1.6"/>
<text x="${X(2.2 * u[0]) + 6}" y="${Y(2.2 * u[1]) - 6}" style="fill:var(--ink);font-weight:600">Y</text>
<path d="${path(ballPath(p, best, F[0], F[1]))}" fill="none" stroke="var(--warm)" stroke-width="2"/>`;
        svg += uniq ? `<circle cx="${X(tlo * u[0])}" cy="${Y(tlo * u[1])}" r="5" fill="var(--ok)"/>`
          : `<line x1="${X(tlo * u[0])}" y1="${Y(tlo * u[1])}" x2="${X(thi * u[0])}" y2="${Y(thi * u[1])}" stroke="var(--ok)" stroke-width="5" stroke-linecap="round"/>`;
        svg += `<circle cx="${X(F[0])}" cy="${Y(F[1])}" r="4" fill="var(--hot)"/><text x="${X(F[0]) + 7}" y="${Y(F[1]) - 7}" style="fill:var(--hot);font-weight:600">f</text></svg>`;
        const pl = p === Infinity ? '∞' : p;
        out.innerHTML = svg + DEMO.note(ok
          ? `Gevonden. Met p = ${pl} en richting ${ang}° raakt een hele zijde van de bol de rechte Y. Elk punt van het groene lijnstuk ligt op afstand ${nl(best, 3)} van f.`
          : !uniq ? `Met p = ${pl} zijn er meerdere raakpunten, maar p < 1 geeft geen norm. Kies p ≥ 1.`
          : `Met p = ${pl} en richting ${ang}° is er één beste benadering, op afstand ${nl(best, 3)} van f.${p > 1 && p < Infinity ? ' Deze bol heeft geen rechte stukken, dus dat blijft zo voor elke richting.' : ''}`, ok);
      };
      const selP = ui.select(c, 'p', [{ v: '0.5', t: '0.5' }, { v: '1', t: '1' }, { v: '1.5', t: '1.5' }, { v: '2', t: '2' }, { v: '4', t: '4' }, { v: 'inf', t: '∞' }], v => { p = v === 'inf' ? Infinity : +v; draw(); }, '2');
      const sl = ui.slider(c, { label: 'richting Y', min: -90, max: 90, step: 1, value: -20, fmt: v => v + '°' }, v => { ang = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(selP, '1'); DEMO.setSlider(sl, -45); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(p=1\) en richting \(-45^\circ\) valt een hele zijde van de ruit op \(Y\). Elk punt \(t(1,-1)\) met \(t\in[-1,1]\) is dan een beste benadering, zoals in Voorbeeld 3.1 hierboven. Bij \(p=\infty\) gebeurt hetzelfde met richting \(0^\circ\) of \(90^\circ\), want dan is een zijde van het vierkant evenwijdig met \(Y\). Voor \(1\lt p\lt\infty\) lukt het nooit. Die bollen hebben geen rechte stukken, ze zijn strikt convex. Dat is precies de eigenschap die de rest van deze les uitwerkt.</p></div>`);
    add(root, tex`<div class="prose"><h2>Convexiteit</h2>
<p>Voorbeeld 3.1 toont dat de vorm van de eenheidsbol beslist of een beste benadering uniek is. Daarom definiëren we convexiteit in het algemeen.</p></div>`);
    add(root, B('definitie', ' 3.2.5: convexe en strikt convexe verzameling', tex`<p>Een deelverzameling \(C\) van een vectorruimte \(V\) is <b>convex</b> als voor alle \(\lambda\gt0\) en \(\mu\gt0\) met \(\lambda+\mu=1\) en voor alle \(\mathbf x_1,\mathbf x_2\in C\) alle punten \(\lambda\mathbf x_1+\mu\mathbf x_2\) tot \(C\) behoren. Behoren al die punten tot het inwendige van \(C\), dan is \(C\) <b>strikt convex</b>.</p>`));
    add(root, tex`<div class="prose"><p>Meetkundig betekent dit het volgende. Het open lijnstuk \(L(\mathbf x_1,\mathbf x_2)\) tussen twee punten van \(C\) ligt volledig in \(C\). Bij strikte convexiteit ligt het zelfs in het inwendige van \(C\). Figuur 3.7 van de cursus geeft voorbeelden in \(\mathbb R^2\). De verzamelingen \(A\) en \(B\) zijn convex, \(C\), \(D\) en \(E\) niet. Bij de gearceerde gebieden \(A\) en \(C\) horen de rand en het inwendige erbij. Bij \(E\) hoort het inwendige er niet bij.</p>
<p>Twee eigenschappen volgen.</p>
<ul><li><b>In een genormeerde ruimte is elke gesloten bol convex.</b> Neem twee punten \(\mathbf x_1\) en \(\mathbf x_2\) van de bol met middelpunt \(\mathbf a\) en straal \(r\), dus \(\|\mathbf x_i-\mathbf a\|\le r\). Je moet aantonen dat \(\lambda\mathbf x_1+(1-\lambda)\mathbf x_2\) ook in de bol ligt. Schrijf \(\mathbf a=\lambda\mathbf a+(1-\lambda)\mathbf a\) en gebruik de driehoeksongelijkheid en de homogeniteit.
$$\begin{aligned}\|\lambda\mathbf x_1+(1-\lambda)\mathbf x_2-\mathbf a\|&\le\lambda\|\mathbf x_1-\mathbf a\|+(1-\lambda)\|\mathbf x_2-\mathbf a\|\\&\le\lambda r+(1-\lambda)r=r.\end{aligned}$$</li>
<li><b>De eenheidsbol is dus ook convex.</b> Dat klopt met de figuren. Voor \(p\lt1\) zou je een niet-convexe bol krijgen. Met die waarden van \(p\) komt dus geen norm overeen. Dat zie je in de demo als je \(p\) onder 1 zet.</li></ul></div>`);
    add(root, B('definitie', ' 3.2.6: strikt genormeerde ruimte en strikte norm', tex`<p>Een genormeerde ruimte is <b>strikt genormeerd</b> als haar eenheidsbol strikt convex is. Men spreekt dan van een <b>strikte norm</b>.</p>`));
    add(root, tex`<div class="prose"><p>Neem twee punten \(\mathbf x_1\) en \(\mathbf x_2\) op het oppervlak van de eenheidsbol. Dan is \(L(\mathbf x_1,\mathbf x_2)\) een koorde van de bol, zonder de eindpunten. Is de bol strikt convex, dan ligt geen enkel punt van die koorde op het boloppervlak. Het boloppervlak bevat dus geen rechte lijnstukken. Wiskundig schrijf je dat zo.</p>
$$\begin{aligned}&\text{als }\mathbf x_1\ne\mathbf x_2\text{ en }\|\mathbf x_1\|=\|\mathbf x_2\|=1,\\&\text{dan is }\|\mathbf x_1+\mathbf x_2\|\lt2.\end{aligned} \tag{3.29}$$
<p>Het midden \(\tfrac12(\mathbf x_1+\mathbf x_2)\) van de koorde ligt dan strikt binnen de bol.</p>
<p>De 1-norm en de \(\infty\)-norm in \(\mathbb R^n\) zijn geen strikte normen. Voor de 1-norm neem je \(\mathbf x_1=(1,0)\) en \(\mathbf x_2=(0,1)\). Beide hebben norm 1, ze verschillen, en toch is \(\|\mathbf x_1+\mathbf x_2\|_1=2\).</p>
<p>De cursus vraagt je na te gaan dat de eenheidsbol in \(C[a,b]\), met de maximumnorm, niet strikt convex is. Neem op \([0,1]\) de functies \(f(x)=1\) en \(g(x)=x\). Dan is \(\|f\|_\infty=\|g\|_\infty=1\) en \(f\ne g\). Maar \(\|f+g\|_\infty=\max_{[0,1]}(1+x)=2\), dus (3.29) faalt. Alle functies \(\lambda f+(1-\lambda)g\) hebben norm 1. Ze liggen op een recht stuk van de eenheidsbol.</p>
<h2>Bestaan en uniciteit</h2>
<p>De volgende stelling toont waarom een strikte norm zo belangrijk is bij het benaderen in een deelruimte.</p></div>`);
    add(root, B('stelling', ' 3.2.3: beste benadering in een deelruimte', tex`<p>Zij \(D\) een eindigdimensionale deelruimte van een strikt genormeerde ruimte \(V\) en zij \(\mathbf v\in V\). Dan bestaat de beste benadering van \(\mathbf v\) in \(D\) en is ze uniek.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Voor het bestaan neem je steeds betere benaderingen. In eindige dimensie hebben die een limiet, en die limiet is de beste benadering. Voor de uniciteit neem je twee beste benaderingen. Hun midden ligt ook in \(D\). Omdat de bol geen rechte stukken heeft, ligt dat midden dichter bij \(\mathbf v\). Dat kan niet.</p>
<p><b>Bestaan.</b> Noem \(d=\inf\{\|\mathbf v-\mathbf w\|:\mathbf w\in D\}\). We tonen aan dat dit infimum een minimum is. Volgens de definitie van een infimum bestaat er een rij \(\{\mathbf w_k\}_{k\ge1}\) in \(D\) zodat \(\{\|\mathbf v-\mathbf w_k\|\}_{k\ge1}\) dalend is en naar \(d\) convergeert. De rij \(\{\mathbf w_k\}\) is bovendien uniform begrensd, want voor alle \(k\ge1\) is</p>
$$\begin{aligned}\|\mathbf w_k\|&=\|(\mathbf w_k-\mathbf v)+\mathbf v\|\le\|\mathbf w_k-\mathbf v\|+\|\mathbf v\|\\&\le\|\mathbf w_1-\mathbf v\|+\|\mathbf v\|.\end{aligned} \tag{3.30}$$
<p>Zij \(n\) de dimensie van \(D\) en \(\{\mathbf a_1,\dots,\mathbf a_n\}\) een basis van \(D\). Ontbind</p>
$$\mathbf w_k=\sum_{i=1}^nc_{ki}\mathbf a_i.$$
<p>Uit (3.30) volgt dat de rij \(\{(c_{k1},\dots,c_{kn})\}_{k\ge1}\) begrensd is. Hier gebruik je dat alle normen in eindige dimensie equivalent zijn. Volgens de stelling van Weierstrass-Bolzano heeft die rij een convergente deelrij. Noem de limiet \((\hat c_1,\dots,\hat c_n)\). Zonder verlies van algemeenheid neem je aan dat de hele rij naar die limiet convergeert. Definieer</p>
$$\boldsymbol\zeta=\sum_{i=1}^n\hat c_i\mathbf a_i\in D.$$
<p>Dan geldt voor alle \(k\ge1\)</p>
$$\|\mathbf v-\boldsymbol\zeta\|\le\underbrace{\|\mathbf v-\mathbf w_k\|}_{\to d}+\underbrace{\|\mathbf w_k-\boldsymbol\zeta\|}_{\to0}.$$
<p>De laatste term gaat naar nul, want \(\|\mathbf w_k-\boldsymbol\zeta\|\le\sum_i|c_{ki}-\hat c_i|\,\|\mathbf a_i\|\). Dus \(\|\mathbf v-\boldsymbol\zeta\|\le d\). Omdat \(d\) het infimum is, is \(\|\mathbf v-\boldsymbol\zeta\|=d\). De vector \(\boldsymbol\zeta\) is een beste benadering.</p>
<p><b>Uniciteit.</b> Het bewijs is uit het ongerijmde. Stel dat er twee verschillende beste benaderingen \(\mathbf v_1\) en \(\mathbf v_2\) zijn, met</p>
$$\|\mathbf v-\mathbf v_1\|=\|\mathbf v-\mathbf v_2\|=d.$$
<p>Dan is \(d\gt0\), anders zou \(\mathbf v_1=\mathbf v=\mathbf v_2\). De vectoren \(\mathbf e_i=\frac1d(\mathbf v-\mathbf v_i)\), \(i=1,2\), liggen op de eenheidsbol en ze verschillen. Omdat de eenheidsbol strikt convex is, geeft (3.29)</p>
$$\Bigl\|\mathbf v-\frac{\mathbf v_1+\mathbf v_2}2\Bigr\|=\Bigl\|d\Bigl(\tfrac12\mathbf e_1+\tfrac12\mathbf e_2\Bigr)\Bigr\|\lt d.$$
<p>Dus \(\tfrac12(\mathbf v_1+\mathbf v_2)\in D\) is een betere benadering dan \(\mathbf v_1\). Dat is in tegenspraak met de veronderstelling.</p>`));
    add(root, tex`<div class="prose"><p>Kijk terug naar het 1-norm-voorbeeld met \(\mathbf f=(1,1)\). Daar ligt het midden van twee beste benaderingen ook op afstand 2, dus op de rand van de bol. Er volgt geen tegenspraak, en de beste benadering is niet uniek. Met een convexe maar niet strikt convexe bol krijg je dus enkel \(\le d\).</p>
<p>Ook de eindige dimensie is nodig. In \(C[0,1]\) met de maximumnorm liggen de veeltermen willekeurig dicht bij elke continue functie. Dat is de stelling van Weierstrass uit het volgende hoofdstuk. De afstand van \(f(x)=|x-\tfrac12|\) tot de deelruimte van alle veeltermen is dus 0. Maar \(f\) is zelf geen veelterm, dus het infimum wordt niet bereikt.</p></div>`);
    ui.quiz(root, { q: 'In welke ruimte is de beste benadering in een eindigdimensionale deelruimte altijd uniek?',
      opts: ['ℝⁿ met de ∞-norm', 'C[a, b] met de maximumnorm', 'ℝⁿ met de p-norm, 1 < p < ∞'], correct: 2,
      why: 'Voor 1 < p < ∞ is de eenheidsbol strikt convex, dus Stelling 3.2.3 geeft bestaan en uniciteit. De ∞-norm en de maximumnorm zijn niet strikt. Daar bestaat de beste benadering wel, maar ze hoeft niet uniek te zijn.' });
  },
});
