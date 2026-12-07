/* =====================================================================
   Hoofdstuk 5 · stap 5: Samenvallende knooppunten en periodieke splines (§5.4)
   ===================================================================== */
lessons.push({
  id: 'h5-uitbreidingen', title: 'Samenvallende knooppunten en periodieke splines',
  lead: 'Wat gebeurt er als knooppunten samenvallen of als een spline periodiek moet zijn? Samenvallende knooppunten verlagen de gladheid, tot een knik of een sprong. Periodieke knooppunten geven gesloten krommen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Tot nu toe lagen alle knooppunten apart. Je mag ze ook laten samenvallen. Dan verliest de spline daar gladheid. Een dubbel knooppunt in een kubische spline laat een sprong in de tweede afgeleide toe. Een viervoudig knooppunt laat zelfs een sprong in de functie toe. Zo modelleer je hoeken en breuken.</p>
<p>Om dat netjes te definiëren heb je gedeelde differenties nodig in gelijke punten. Daar neem je gewoon de limiet. Twee punten die naar elkaar schuiven, geven een afgeleide.</p>
<p>Periodieke splines dienen voor gesloten krommen. Het begin en het einde moeten dan naadloos aansluiten. Dat lukt door de extra knooppunten links een verschoven kopie te maken van die rechts.</p>
<h2>Splinefuncties met samenvallende knooppunten</h2>
<p>Splinefuncties kan je ook definiëren als meerdere knooppunten samenvallen. Daarvoor pas je eerst de definitie van gedeelde differenties (5.11) aan. Neem de \(x_i\) gerangschikt volgens toenemende grootte. De nieuwe definitie luidt als volgt.</p>
$$\begin{aligned}&f[x_i,x_{i+1},\ldots,x_j]=\\&\begin{cases}\dfrac{f[x_{i+1},\ldots,x_j]-f[x_i,\ldots,x_{j-1}]}{x_j-x_i}, & x_i\lt x_j,\\[1em]\dfrac{f^{(j-i)}(x_i)}{(j-i)!}, & x_i=\cdots=x_j.\end{cases}\end{aligned} \tag{5.38}$$
<p>Waarom die tweede regel? Schuif twee punten naar elkaar toe. Dan gaat \(f[x_i,x_{i+1}]\) naar \(f'(x_i)\). Zo gaat in het algemeen \(f[x_i,\ldots,x_j]\) naar \(f^{(j-i)}(x_i)/(j-i)!\). De nieuwe definitie is dus de natuurlijke limiet.</p>
<p>Als voorbeeld de tabel voor \(f[a,a,a,b,b]\). In de eerste drie rijen staan enkel gelijke punten. Daar gebruik je afgeleiden. In de andere vakjes gebruik je de gewone breuk.</p>
$$\begin{array}{llllll}a&f(a)\\a&f(a)&f'(a)\\a&f(a)&f'(a)&f''(a)/2\\b&f(b)&f[a,b]&f[a,a,b]&f[a,a,a,b]\\b&f(b)&f'(b)&f[a,b,b]&f[a,a,b,b]&f[a,a,a,b,b]\end{array}$$
<p>Twee eigenschappen uit §5.3.1 gelden nu ook in dit algemenere geval. De cursus geeft ze zonder bewijs. De eerste verklaart waarom de aangepaste definitie (5.38) de juiste keuze is. De tweede heb je nodig voor de gladheid van splines met samenvallende knooppunten.</p></div>`);
    add(root, B('eigenschap', ' 1: interpolatie-eigenschap', tex`<p>Zij \(a_k=f[x_i,x_{i+1},\ldots,x_{i+k}]\). Bekijk de veelterm</p>
$$\begin{aligned}p_{j-i}(x)&=a_0+a_1(x-x_i)+a_2(x-x_i)(x-x_{i+1})+\cdots\\&\qquad\cdots+a_{j-i}(x-x_i)(x-x_{i+1})\cdots(x-x_{j-1}).\end{aligned}$$
<p>Heeft het knooppunt \(x_s\) meervoudigheid \(l+1\), dus \(x_s=x_{s+1}=\cdots=x_{s+l}\), dan geldt</p>
$$p_{j-i}^{(r)}(x_s)=f^{(r)}(x_s)\quad\text{voor}\quad r=0,\ldots,l.$$`));
    add(root, B('eigenschap', ' 2: lineaire-samenstellingseigenschap', tex`<p>De gedeelde differentie \(f[x_i,\ldots,x_j]\) is een lineaire combinatie van de functiewaarden \(f(x_s)\) in de enkelvoudige knooppunten. In een \((l+1)\)-voudig knooppunt \(x_s\) doen ook de afgeleiden mee. Daar gaat het om \(f^{(r)}(x_s)\) met \(r=0,\ldots,l\).</p>`));
    add(root, tex`<div class="prose"><h2>Een klein voorbeeld van de interpolatie-eigenschap</h2>
<p>Neem \(f(x)=x^3\) in de punten \(0,0,1\). Het punt \(0\) is dubbel. De tabel geeft \(f[0]=0\) en \(f[0,0]=f'(0)=0\). Verder is \(f[0,1]=1\). Dan volgt</p>
$$f[0,0,1]=\frac{f[0,1]-f[0,0]}{1-0}=1.$$
<p>De Newton-veelterm is dus \(p(x)=0+0\cdot x+1\cdot x\cdot x=x^2\). Controleer. \(p(0)=0=f(0)\) en \(p(1)=1=f(1)\). Ook \(p'(0)=0=f'(0)\). Het dubbele punt laat de veelterm dus ook de afgeleide overnemen, zoals eigenschap 1 zegt.</p>
<h2>B-splines met samenvallende knooppunten</h2>
<p>Een B-spline definieer je zoals vroeger.</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\ldots,t_{i+k+1})(t-x)_+^k.$$
<p>Alleen gebruik je nu de veralgemeende definitie (5.38). Neem aan dat \(t_s\) een \((l+1)\)-voudig knooppunt is. Uit eigenschap 2 volgt dan dat \(M_{i,k+1}(x)\) een lineaire combinatie is van termen van de vorm \((t_s-x)_+^{k-r}\), met \(r=0,\ldots,l\). Dat zijn afgeknotte machten van lagere graad. Die zijn in \(t_s\) minder glad.</p>
<p>Een splinefunctie definieer je het makkelijkst als een lineaire combinatie van zulke B-splines. Uit de gladheid van de afgeknotte machten volgt de gladheid van de spline zelf.</p>
<ul><li>In een enkelvoudig knooppunt is de spline continu, en ook zijn afgeleiden tot en met orde \(k-1\).</li>
<li>In een \(l\)-voudig knooppunt met \(l\le k\) zijn de afgeleiden continu tot en met orde \(k-l\).</li>
<li>In een \((k+1)\)-voudig knooppunt is de spline mogelijk discontinu.</li>
<li>Heeft een knooppunt meervoudigheid \(k+2\) of meer, dan hoort er een B-spline bij die overal nul is. Dat geval sluiten we verder uit.</li></ul>
<p>Waarom \(k-l\)? Een \(l\)-voudig knooppunt geeft termen tot \((t_s-x)_+^{k-l+1}\). Die macht heeft continue afgeleiden tot en met orde \(k-l\). Bij \(l=k+1\) krijg je \((t_s-x)_+^0\). Dat is een sprongfunctie.</p>
<p>Figuur 5.6 van de cursus toont kwadratische B-splines \(N_{-2,3}(x)\) met knooppunten \(0,1,2,3\), telkens met een andere meervoudigheid. Figuur 5.7 doet hetzelfde voor kubische B-splines \(N_{-3,4}(x)\) met knooppunten \(0,1,2,3,4\). De demo hieronder toont zulke B-splines.</p>
<h2>Een dubbel knooppunt geeft een knik</h2>
<p>Neem \(k=2\) en de knooppunten \(0,1,1,2\). Het knooppunt \(1\) is dubbel. Bereken \(N_{0,3}\) met de recursie. Een term met noemer \(0\) laat je weg, want de bijbehorende B-spline is dan toch nul. Over \(0,1,1\) is \(N_{0,2}(x)=x\) op \([0,1)\). Over \(1,1,2\) is \(N_{1,2}(x)=2-x\) op \([1,2)\). Dan is</p>
$$N_{0,3}(x)=\frac{x-0}{1-0}N_{0,2}(x)+\frac{2-x}{2-1}N_{1,2}(x)=\begin{cases}x^2, & 0\le x\lt 1,\\(2-x)^2, & 1\le x\lt 2.\end{cases}$$
<p>In \(x=1\) is de waarde aan beide kanten \(1\). De afgeleide is links \(2\) en rechts \(-2\). De spline is daar dus enkel \(C^{k-2}=C^0\). Je ziet een knik.</p>
<h2>Een (k+1)-voudig knooppunt geeft een sprong</h2>
<p>Neem \(k=1\) en de knooppunten \(0,0,1\). De eerste term van de recursie valt weg, want \(N_{0,1}\) leeft op het lege interval \([0,0)\). Dus \(N_{0,2}(x)=1-x\) op \([0,1)\) en \(0\) links van \(0\). In \(x=0\) springt \(N_{0,2}\) van \(0\) naar \(1\). In een \((k+1)\)-voudig knooppunt mag de spline dus springen. Daarom neemt men in de praktijk vaak \((k+1)\)-voudige randknooppunten. Dan begint de spline aan de rand met een willekeurige waarde.</p>
<h2>Evalueren</h2>
<p>Je evalueert zulke splines met de methodes van vroeger. Hun afleiding blijft geldig met de veralgemeende gedeelde differenties. Voor een punt \(x\) zoek je eerst een knooppuntinterval met \(x\in[t_j,t_{j+1})\). Daarna pas je bijvoorbeeld het schema van de Boor toe. Figuur 5.8 van de cursus toont enkele kubische splines met samenvallende knooppunten, telkens met de knooppuntenrij \(t\) en de coëfficiënten \(c\). Zulke splines laten toe functies en krommen te modelleren met sprongen in de functiewaarde of in de afgeleiden.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, hoe meervoudigheid de gladheid verlaagt</h2>
<p><b>De vraag.</b> Neem de knooppunten \(0,1,2,3,4\), waarvan \(2\) met meervoudigheid \(m\). Hoe vaak moet je het knooppunt \(2\) herhalen opdat een kubische spline daar mag springen?</p>
<p><b>Wat je ziet.</b> Alle B-splines van graad \(k\) over die rij (dun) en een spline met afwisselende coëfficiënten (dik), zoals in Figuren 5.6 en 5.7. De zin eronder zegt hoe glad de spline in \(x=2\) is.</p>
<p><b>Probeer dit.</b> Verhoog \(m\) en kijk wat er in \(x=2\) gebeurt. Probeer ook \(k=1\) en \(k=2\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)', 'var(--ink)'];
    {
      const { c, out } = DEMO.fig(root);
      let k1 = 3, m1 = 1;
      const draw1 = () => {
        const T = [-3, -2, -1, 0, 1, ...Array(m1).fill(2), 3, 4, 5, 6, 7], nb = T.length - k1 - 1, xs = linspace(0, 3.999, 500);
        const ser = [];
        for (let j = 0; j < nb; j++) if (T[j + k1 + 1] > 0 && T[j] < 4) ser.push({ pts: xs.map(z => [z, Nrec(T, j, k1 + 1, z)]), color: cols[j % cols.length], width: 1.3 });
        const cf = Array.from({ length: nb }, (_, j) => (j % 2 ? 0.25 : 1));
        const sv = xs.map(z => [z, cf.reduce((s, cj, j) => s + cj * Nrec(T, j, k1 + 1, z), 0)]);
        ser.push({ pts: sv.filter(p => p[0] < 2), color: 'var(--ink)', width: 3, label: 'spline' }, { pts: sv.filter(p => p[0] >= 2), color: 'var(--ink)', width: 3 });
        ser.push({ pts: [0, 1, 2, 3, 4].map(z => [z, 0]), color: 'var(--ink)', marker: true, r: 3, noLine: true });
        const cont = k1 - m1, ok = m1 === k1 + 1;
        const word = cont < 0 ? 'mag discontinu zijn' : cont === 0 ? 'enkel continu, met een knik' : `C${'⁰¹²³'[cont]}, continu tot en met de ${cont}e afgeleide`;
        out.innerHTML = ui.plot({ x: [0, 4], y: [-0.03, 1.05], xlabel: 'x', height: 240, aria: 'B-splines met een meervoudig knooppunt', series: ser })
          + DEMO.note(ok
            ? `Gevonden. Met graad ${k1} en meervoudigheid ${m1} = k + 1 mag de spline in x = 2 springen.`
            : m1 > k1 + 1 ? `Met meervoudigheid ${m1} > k + 1 wordt een B-spline identiek nul. Dat is zinloos.`
            : `Graad ${k1}, meervoudigheid ${m1}. In x = 2 is de spline ${word}.`, ok);
      };
      const slk = ui.slider(c, { label: 'graad k', min: 1, max: 3, step: 1, value: 3, fmt: v => String(v) }, v => { k1 = v; draw1(); });
      const slm = ui.slider(c, { label: 'meervoud m', min: 1, max: 4, step: 1, value: 1, fmt: v => String(v) }, v => { m1 = v; draw1(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSlider(slk, 3); DEMO.setSlider(slm, 4); });
      draw1();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vier keer, dus \(k+1\). Met \(m=1\) is een kubische spline \(C^2\). Elke extra kopie van het knooppunt haalt er één orde gladheid af. Bij \(m=2\) is ze \(C^1\), bij \(m=3\) enkel continu, met een knik, en bij \(m=4\) mag ze springen. In het algemeen is een spline van graad \(k\) in een \(l\)-voudig knooppunt \(C^{k-l}\). Bij \(m=k+2\) zou een B-spline identiek nul worden. De rij loopt links en rechts verder, zodat je enkel het effect in \(x=2\) ziet.</p></div>`);
    add(root, tex`<div class="prose"><h2>Periodieke splinefuncties</h2>
<p>Periodieke splines gebruik je om gesloten krommen en gesloten oppervlakken te benaderen en te modelleren. In §5.2.1 (Definitie 5.2.3) zag je ze als splines op \([a,b]\) die aan de randen voldoen aan</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\ldots,k-1.$$
<p>Dat zijn \(k\) extra voorwaarden. Ze verlagen de dimensie van de splineruimte van graad \(k\) van \(n+k\) naar \(n\). Neem verder aan dat \(n\ge k\). Dan is elke B-spline in hoogstens één van beide randpunten verschillend van nul.</p>
<p>Twee kleine gevallen. Met \(n=6\) en \(k=3\) heeft de gewone ruimte dimensie \(9\). Periodiek komen er drie voorwaarden bij, voor \(s\), \(s'\) en \(s''\). Er blijft dimensie \(6\) over. Met \(n=4\) en \(k=2\) gaat de dimensie van \(6\) naar \(4\).</p>
<h3>Een basis</h3>
<p>Voor een basis neem je links en rechts van \([a,b]\) telkens \(k\) extra knooppunten. Die moeten voldoen aan</p>
$$\begin{aligned}&t_{-i}=t_{n-i}-(b-a)\quad\text{en}\quad t_{n+i}=t_i+(b-a),\\&i=1,\ldots,k.\end{aligned} \tag{5.39}$$
<p>De ligging van de extra knooppunten volgt dus uit de ligging van de inwendige knooppunten. Je mag ze niet vrij kiezen. Uit (5.39) volgt</p>
$$N_{-i,k+1}(x)=N_{n-i,k+1}(x+b-a),\qquad i=1,\ldots,k. \tag{5.40}$$
<p>Beide B-splines hebben precies dezelfde vorm. Ze zijn enkel verschoven over de lengte van het interval. Ze hebben dus dezelfde waarde en afgeleiden in \(a\) en in \(b\).</p>
$$N_{-i,k+1}^{(j)}(a)=N_{n-i,k+1}^{(j)}(b),\qquad i=1,\ldots,k,\quad j=0,\ldots,k-1.$$
<p>Een basis van \(n\) splinefuncties vind je nu als volgt.</p>
$$B_{i,k+1}(x)=\begin{cases}N_{i,k+1}(x),\\\quad i=0,\ldots,n-k-1,\\N_{i,k+1}(x)+N_{i-n,k+1}(x),\\\quad i=n-k,\ldots,n-1.\end{cases} \tag{5.41}$$
<p>De functies worden telkens beperkt tot het interval \([a,b]\). Elke \(B_{i,k+1}\) voldoet aan de periodiciteitsvoorwaarden. De eerste soort is nul in \(a\) en in \(b\), met al zijn afgeleiden tot orde \(k-1\). Bij de tweede soort is \(N_{i,k+1}\) nul in \(a\) en \(N_{i-n,k+1}\) nul in \(b\). Door (5.40) neemt de som dan in \(a\) en in \(b\) dezelfde waarden en afgeleiden aan. Samen vormen ze een basis van de ruimte. Figuur 5.9 van de cursus toont zo een basis voor kubische periodieke splines met de knooppunten \(0,1,2,3,4,5,6\).</p>
<p>Een spline \(s(x)\) is periodiek als je hem kan schrijven als</p>
$$s(x)=\sum_{i=0}^{n-1}c_iB_{i,k+1}(x). \tag{5.42}$$
<p>Je kan hem ook schrijven met de gewone B-splines.</p>
$$\begin{aligned}&s(x)=\sum_{i=-k}^{n-1}d_iN_{i,k+1}(x)\quad\text{met}\\&\begin{cases}d_i=c_i, & i=0,\ldots,n-k-1,\\d_i=d_{i-n}=c_i, & i=n-k,\ldots,n-1.\end{cases}\end{aligned} \tag{5.43}$$
<p>De eerste \(k\) coëfficiënten herhalen dus de laatste \(k\). Van de \(n+k\) coëfficiënten kan je er maar \(n\) vrij kiezen. Bij \(n=4\) en \(k=2\) is bijvoorbeeld \(d_{-2}=c_2\) en \(d_{-1}=c_3\). De vrije coëfficiënten zijn \(c_0,\ldots,c_3\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, een gesloten kromme met periodieke splines</h2>
<p><b>De vraag.</b> Twee kubische splines \(x(u)\) en \(y(u)\) op de knooppunten \(0,1,\dots,n\) tekenen een kromme, zoals in Figuur 5.9. De coëfficiënten \(c_0,\dots,c_{n-1}\) liggen rond een cirkel. Wat moet je met de eerste drie coëfficiënten \(d_{-3},d_{-2},d_{-1}\) doen opdat de kromme glad sluit?</p>
<p><b>Wat je ziet.</b> Links de coëfficiënten (grijs) en de kromme (blauw). De rode stip is het begin \(u=0\), de groene het einde \(u=n\). Rechts de basisfuncties. Kies je de eerste drie coëfficiënten vrij, dan nemen we ze gelijk aan \(c_0\).</p>
<p><b>Probeer dit.</b> Wissel tussen "vrij" en "herhaald" en kijk naar het begin en het einde van de kromme. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let n2 = 10, sh = 'ster', per = 'vrij';
      const shapes = { cirkel: () => 1, ster: j => (j % 2 ? 0.35 : 1), golf: j => 1 + 0.35 * Math.sin(3 * j) };
      const draw2 = () => {
        const k = 3, T = Array.from({ length: n2 + 2 * k + 1 }, (_, i) => i - k);
        const cx = [], cy = [];
        for (let j = 0; j < n2; j++) { const r = shapes[sh](j), a = 2 * Math.PI * j / n2; cx.push(r * Math.cos(a)); cy.push(r * Math.sin(a)); }
        const ok = per === 'ja';
        const dx = ok ? [...cx.slice(n2 - k), ...cx] : [cx[0], cx[0], cx[0], ...cx], dy = ok ? [...cy.slice(n2 - k), ...cy] : [cy[0], cy[0], cy[0], ...cy];
        const us = linspace(0, n2 - 1e-9, 400), pts = us.map(u => { const v = Nall(T, k, u); return [v.reduce((s, q, j) => s + dx[j] * q, 0), v.reduce((s, q, j) => s + dy[j] * q, 0)]; });
        const gap = Math.hypot(pts[0][0] - pts[399][0], pts[0][1] - pts[399][1]);
        const basis = [];
        for (let i = 0; i < n2 + (ok ? 0 : k); i++) basis.push({ pts: us.map(u => { const v = Nall(T, k, u); return [u, ok ? v[i + k] + (i >= n2 - k ? v[i + k - n2] : 0) : v[i]]; }), color: cols[i % cols.length], width: 1.5 });
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1.3, 1.3], y: [-1.3, 1.3], equal: true, width: 300, height: 300, aria: 'kromme met periodieke splines',
          series: [{ pts: [...cx.map((x, j) => [x, cy[j]]), [cx[0], cy[0]]], color: 'var(--muted)', dash: '4 3', marker: true, r: 3, width: 1.2, label: 'coëfficiënten' }, { pts, color: 'var(--accent)', width: 2.5, label: 'kromme' },
            { pts: [pts[0]], noLine: true, marker: true, r: 5.5, color: 'var(--hot)' }, { pts: [pts[399]], noLine: true, marker: true, r: 5.5, color: 'var(--ok)' }] })}</div><div>${ui.plot({ x: [0, n2], y: [0, 1.05], xlabel: 'u', height: 260, aria: 'basisfuncties', series: basis })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met d₋₃, d₋₂, d₋₁ gelijk aan c${SUB(n2 - 3)}, c${SUB(n2 - 2)}, c${SUB(n2 - 1)} sluit de kromme glad. Er zijn ${n2} vrije coëfficiënten in plaats van ${n2 + 3}.`
            : `Met vrije beginwaarden sluit de kromme niet. Begin en einde liggen ${nl(gap, 2)} uit elkaar, en de richtingen passen niet.`, ok);
      };
      ui.select(c, 'vorm', [{ v: 'cirkel', t: 'cirkel' }, { v: 'ster', t: 'ster' }, { v: 'golf', t: 'golvend' }], v => { sh = v; draw2(); }, 'ster');
      const selP = ui.select(c, 'eerste drie d', [{ v: 'vrij', t: 'vrij' }, { v: 'ja', t: 'herhaald' }], v => { per = v; draw2(); }, 'vrij');
      ui.slider(c, { label: 'n', min: 4, max: 12, step: 1, value: 10, fmt: v => String(v) }, v => { n2 = v; draw2(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(selP, 'ja'));
      draw2();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De eerste drie coëfficiënten moeten de laatste drie herhalen, \(d_{i-n}=c_i\) voor \(i=n-3,\dots,n-1\). Met de periodieke knooppunten (5.39) zijn de B-splines aan beide kanten verschoven kopieën. Dan zijn \(s\), \(s'\) en \(s''\) in \(u=0\) en \(u=n\) gelijk, en sluit de kromme zonder knik. Rechts zie je dan de periodieke basis (5.41). De laatste drie basisfuncties lopen over de rand heen en komen links terug. Die drie voorwaarden verlagen de dimensie van \(n+3\) naar \(n\).</p></div>`);
    ui.quiz(root, { q: 'Een kubische spline heeft in x = 2 een drievoudig knooppunt. Wat is daar zeker continu?',
      opts: ['s, s′ en s″', 's alleen', 'niets'], correct: 1, why: 'Bij een l-voudig knooppunt is s continu tot orde k − l = 3 − 3 = 0. Dat is enkel s zelf. Pas bij een viervoudig knooppunt, dus k + 1, mag s springen.' });
  },
});
