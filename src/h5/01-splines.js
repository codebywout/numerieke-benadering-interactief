/* =====================================================================
   Hoofdstuk 5 · stap 1: Inleiding en basisbegrippen (§5.1, §5.2)
   ===================================================================== */
lessons.push({
  id: 'h5-splines', title: 'Splinefuncties',
  lead: 'Wat doe je als één veelterm gaat slingeren? Knip het interval in stukken, neem op elk stuk een veelterm van lage graad en plak die glad aan elkaar. Dat is een spline, en de splines van graad k vormen een ruimte van dimensie n + k.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een veelterm van hoge graad is overal tegelijk. Verander je de functie op één plek, dan verandert de hele veelterm. En door veel punten gaat zo'n veelterm vaak wild slingeren. Een spline werkt lokaal. Je verdeelt het interval in stukken en neemt op elk stuk een veelterm van lage graad, bijvoorbeeld van graad 3. Waar twee stukken samenkomen, eis je dat de functie en enkele afgeleiden doorlopen. Zo krijg je een gladde kromme die zich toch aan elk stuk van de functie kan aanpassen.</p>
<p>Hoeveel vrijheid blijft er over? Elk stuk heeft \(k+1\) coëfficiënten, en elke naad kost \(k\) voorwaarden. Er blijven \(n+k\) vrije getallen over. Een eerste basis met precies zoveel functies krijg je met afgeknotte machten. Die basis is wel numeriek slecht, net zoals de monomen. In de volgende lessen komen de B-splines in de plaats.</p>
<h2>Inleiding</h2>
<p>Soms heeft een continue of discrete functie die je wil benaderen een heel verschillend karakter in verschillende delen van het interval. Op sommige plaatsen is ze sterk veranderlijk of oscillerend, elders eerder vlak en zacht verlopend. Of ze bestaat uit gladde stukken die aan elkaar gekoppeld zijn. Dan is de functie wel continu, maar kunnen haar afgeleiden sterke discontinuïteiten vertonen.</p>
<p>Veeltermen of goniometrische functies zijn dan geen goede benaderingsfuncties (Figuur 5.1 van de cursus toont zulke functies). Voor een goede nauwkeurigheid zou je een zeer hoge graad nodig hebben, of zeer veel goniometrische functies, ook hoogfrequente. Dat kost veel rekentijd en geeft een sterke voortplanting van afrondingsfouten. Bovendien schommelen veeltermen van hoge graad die discrete functies interpoleren of benaderen vaak sterk tussen de meetwaarden. Ook dat is een reden om naar andere benaderingsfuncties te zoeken.</p>
<p>Daarom splits je het benaderingsinterval in deelintervallen. Op elk deelinterval zoek je een veeltermbenadering van lagere graad. En je koppelt de benaderingen op de gepaste manier aan elkaar, met de gepaste graad van continuïteit. Wil je bijvoorbeeld een benadering zonder zichtbare knikken, dan moeten de afgeleiden tot en met orde twee continu zijn in de grenspunten. Het oog ziet immers discontinuïteiten in de kromming, dus in de tweede afgeleide. Heeft de functie ergens een duidelijke knik, dan eis je in dat punt enkel continuïteit, zodat ook de benadering daar een knik heeft.</p>
<p>Zo'n aaneenkoppeling van veeltermen heet een <b>splinefunctie</b>. Het Engelse "spline" betekent lat, strooklat of elastische tekenlat. Tekenaars gebruikten zo'n lat vroeger om vloeiende lijnen door een stel punten te tekenen. De demo vergelijkt een veelterm en een spline door dezelfde punten.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, één veelterm of een spline door dezelfde punten?</h2>
<p><b>De vraag.</b> Interpoleer \(m\) equidistante meetpunten van \(f(x)=1/(1+25x^2)\) op \([-1,1]\). Hoeveel punten heeft een natuurlijke kubische spline nodig om overal binnen \(0.01\) van \(f\) te blijven? Hoe groot is de fout van de interpolerende veelterm van graad \(m-1\) dan?</p>
<p><b>Wat je ziet.</b> Links \(f\) (zwart), de veelterm (rood), de lineaire spline (oranje) en de kubische spline (blauw), door dezelfde punten. Rechts de grootste fout van elk voor elke \(m\), op een logaritmische schaal. De stippen horen bij de gekozen \(m\), de stippellijn staat op \(0.01\).</p>
<p><b>Probeer dit.</b> Verhoog \(m\) en volg de blauwe en de rode stip. Lukt het niet, druk dan op "toon het antwoord". Kies daarna een andere \(f\).</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const F0 = { runge: ['1/(1 + 25x²)', x => 1 / (1 + 25 * x * x)], knik: ['|x| + 0.3x', x => Math.abs(x) + 0.3 * x], stap: ['tanh(12x)', x => Math.tanh(12 * x)] };
      let f0 = 'runge', m0 = 7;
      const xx = linspace(-1, 1, 401), cache = {};
      const fits = (k, m) => {
        const f = F0[k][1], xs = linspace(-1, 1, m), ys = xs.map(f);
        const lin = x => { let i = 0; while (i < m - 2 && x > xs[i + 1]) i++; const u = (x - xs[i]) / (xs[i + 1] - xs[i]); return ys[i] * (1 - u) + ys[i + 1] * u; };
        return { xs, ys, p: NUM.lagrange(xs, ys), lin, cs: naturalCubic(xs, ys) };
      };
      const errs = k => {
        if (cache[k]) return cache[k];
        const f = F0[k][1], e = g => Math.max(...xx.map(x => Math.abs(f(x) - g(x)))), r = { p: [], lin: [], cs: [] };
        for (let m = 4; m <= 25; m++) { const F = fits(k, m); r.p.push([m, e(F.p)]); r.lin.push([m, e(F.lin)]); r.cs.push([m, e(F.cs)]); }
        return (cache[k] = r);
      };
      const draw0 = () => {
        const f = F0[f0][1], F = fits(f0, m0), E = errs(f0), at = s => E[s][m0 - 4][1];
        const need = E.cs.findIndex(q => q[1] < 0.01), ok = need >= 0 && m0 === E.cs[need][0];
        const lo = Math.min(...xx.map(f)), hi = Math.max(...xx.map(f)), pad = 0.35 * (hi - lo), clip = v => Math.max(lo - pad, Math.min(hi + pad, v));
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1, 1], y: [lo - pad, hi + pad], xlabel: 'x', height: 230, aria: 'functie, veelterm en twee splines',
          series: [{ pts: xx.map(x => [x, f(x)]), color: 'var(--ink)', width: 2, label: 'f' }, { pts: xx.map(x => [x, clip(F.p(x))]), color: 'var(--hot)', width: 1.6, label: 'veelterm' },
            { pts: xx.map(x => [x, F.lin(x)]), color: 'var(--warm)', width: 1.5, label: 'lineair' }, { pts: xx.map(x => [x, F.cs(x)]), color: 'var(--accent)', width: 2, label: 'kubisch' },
            { pts: F.xs.map((x, i) => [x, F.ys[i]]), color: 'var(--ink)', marker: true, r: 3, noLine: true }] })}</div><div>${ui.plot({ x: [4, 25], y: [1e-4, 300], ylog: true, xticks: [4, 7, 10, 13, 16, 19, 22, 25], xlabel: 'aantal punten m', ylabel: 'grootste fout', height: 230, aria: 'grootste fout per m',
          series: [{ pts: E.p, color: 'var(--hot)', width: 1.6, label: 'veelterm' }, { pts: E.lin, color: 'var(--warm)', width: 1.6, label: 'lineair' }, { pts: E.cs, color: 'var(--accent)', width: 2, label: 'kubisch' },
            { pts: [[4, 0.01], [25, 0.01]], color: 'var(--muted)', dash: '3 3', width: 1 },
            { pts: [[m0, at('p')]], noLine: true, marker: true, r: 5.5, color: 'var(--hot)' }, { pts: [[m0, at('cs')]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met ${m0} punten blijft de kubische spline binnen ${fmt(at('cs'), 1, 'exp')} van f. De veelterm van graad ${m0 - 1} heeft een fout van ${fmt(at('p'), 1, 'exp')}.`
            : `Met ${m0} punten is de grootste fout ${fmt(at('p'), 1, 'exp')} voor de veelterm, ${fmt(at('lin'), 1, 'exp')} voor de lineaire en ${fmt(at('cs'), 1, 'exp')} voor de kubische spline.${need < 0 ? ' Voor deze f haalt de kubische spline 0.01 niet met 25 punten.' : ''}`, ok);
      };
      ui.select(c, 'f', Object.keys(F0).map(k => ({ v: k, t: F0[k][0] })), v => { f0 = v; draw0(); }, 'runge');
      const sl = ui.slider(c, { label: 'punten m', min: 4, max: 25, step: 1, value: 7, fmt: v => String(v) }, v => { m0 = v; draw0(); });
      DEMO.answer(c, 'toon het antwoord', () => { const E = errs(f0), i = E.cs.findIndex(q => q[1] < 0.01); DEMO.setSlider(sl, i < 0 ? 25 : E.cs[i][0]); });
      draw0();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor de functie van Runge volstaan 13 punten. De veelterm van graad 12 door dezelfde punten heeft dan een fout van bijna 4. Hoe meer punten, hoe erger de veelterm slingert aan de randen, terwijl beide splines convergeren. Weg van de randen daalt de fout van de lineaire spline als \(h^2\), die van de kubische als \(h^4\). Bij een even aantal punten valt er geen meetpunt op de top in \(x=0\), daarom springen de curves wat op en neer. Bij de knik en de steile overgang blijft de fout van een spline beperkt tot de buurt van het probleem. Elders volgt ze \(f\) gewoon. Zo werkt een spline lokaal.</p></div>`);
    add(root, tex`<div class="prose"><h2>Definitie van splinefunctie</h2>
<p>In de literatuur bestaan verschillende gelijkwaardige definities van splinefuncties. We vertrekken van de zogenaamde beschrijvende definitie.</p></div>`);
    add(root, B('definitie', ' 5.2.1: splinefunctie', tex`<p>Zij een strikt stijgende rij reële getallen gegeven, met</p>
$$a=t_0\lt t_1\lt t_2\lt\dots\lt t_{n-1}\lt t_n=b.$$
<p>Een <b>splinefunctie</b> \(s(x)\) van graad \(k\gt0\) (of orde \(k+1\)) met knooppunten \(t_0,t_1,\dots,t_n\) is een functie op \([a,b]\) met de volgende eigenschappen.</p>
<ol><li>In elk interval \([t_{i-1},t_i]\) is \(s(x)\) een veelterm van graad \(k\) of lager.</li>
<li>De functie \(s(x)\) en haar afgeleiden tot en met orde \(k-1\) zijn continu in \([a,b]\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Enkele opmerkingen.</p>
<ul><li>Je kan ook splinefuncties van graad nul definiëren. Dan laat je de tweede voorwaarde vallen. In de eerste voorwaarde vervang je het gesloten interval \([t_{i-1},t_i]\) door het halfopen interval \([t_{i-1},t_i)\). De waarde \(s(b)\) is dan onbepaald, of moet je apart definiëren. Een spline van graad nul is dus een trapfunctie.</li>
<li>Een spline van graad één is een continue gebroken lijn, met breekpunten in de knooppunten \(t_1,\dots,t_{n-1}\).</li>
<li>Een spline van graad twee heet een kwadratische spline. Ze bestaat uit parabolen, aan elkaar gekoppeld in de knooppunten \(t_1,\dots,t_{n-1}\), zodat de afgeleiden van twee naburige parabolen daar gelijk zijn.</li>
<li>Voor visueel vloeiende krommen moeten ook de krommingen van twee naburige veeltermen gelijk zijn in hun gemeenschappelijk knooppunt. Daarvoor heb je splines van graad drie of hoger nodig. Splines van graad drie heten kubische splines.</li>
<li>Elke veelterm van graad \(k\) op \([a,b]\) is ook een spline van graad \(k\). In het algemeen wordt een spline van graad \(k\) wel door een andere veelterm gegeven in elk deelinterval. Heeft \(s^{(k)}(x)\) een discontinuïteit in het inwendig knooppunt \(t_i\), dan heet \(t_i\) een <b>actief knooppunt</b>. Een veelterm is een spline zonder actieve knooppunten.</li>
<li>De definitie vraagt een strikt stijgende rij knooppunten. Later zwakken we dat af en laten we samenvallende knooppunten toe, met \(t_{i-1}\lt t_i=\dots=t_{i+l}\lt t_{i+l+1}\) voor \(l\le k\). In zo'n \((l+1)\)-voudig knooppunt eist men enkel continue afgeleiden tot en met orde \(k-l-1\). Door knooppunten te laten samenvallen krijg je splines die minder glad zijn.</li></ul>
<p>Een voorbeeld van graad 1. Neem de knooppunten \(0,1,2,3\) en de punten \((0,1)\), \((1,0)\), \((2,2)\) en \((3,1)\). Op elk deelinterval is \(s\) de rechte door de twee eindpunten.</p>
$$s(x)=\begin{cases}1-x,&0\le x\le1,\\2x-2,&1\le x\le2,\\4-x,&2\le x\le3.\end{cases}$$
<p>In \(x=1\) geven beide stukken 0, maar de hellingen zijn \(-1\) en \(2\). De spline is continu, maar niet continu afleidbaar. Op het laatste stuk staat in de cursus \(5-x\). Dat gaat niet door \((2,2)\), dus het moet \(4-x\) zijn.</p>
<p>Een voorbeeld van graad 2. Neem op \([0,2]\) het knooppunt 1 en \(p_1(x)=x^2\) op \([0,1]\). Dan moet \(p_2(1)=1\) en \(p_2'(1)=2\), dus \(p_2(x)=1+2(x-1)+c(x-1)^2\) met \(c\) vrij. Voor \(c=1\) is \(p_2=x^2\), en het knooppunt is niet actief. Voor \(c\ne1\) springt \(s''\) in \(x=1\) van 2 naar \(2c\).</p>
<p>Aan de randen kan je nog voorwaarden opleggen. Twee bijzondere klassen verdienen een naam.</p></div>`);
    add(root, B('definitie', ' 5.2.2: natuurlijke splinefunctie', tex`<p>Een <b>natuurlijke splinefunctie</b> is een spline van oneven graad \(k=2m+1\), met \(m\ge1\), waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)=0\quad\text{voor}\quad j=m+1,\dots,2m. \tag{5.1}$$`));
    add(root, B('definitie', ' 5.2.3: periodieke splinefunctie', tex`<p>Een <b>periodieke splinefunctie</b> is een spline waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\dots,k-1. \tag{5.2}$$`));
    add(root, tex`<div class="prose"><p>Voor een kubische natuurlijke spline is \(m=1\), dus \(s''(a)=s''(b)=0\). Periodieke splines gebruikt men bijvoorbeeld om gesloten krommen te modelleren.</p>
<h2>Over het voorstellen van splinefuncties</h2>
<p>Je kan een spline op verschillende manieren voorstellen. De meest voor de hand liggende is een veelterm per interval,</p>
$$p_i(x)=a_{i0}+a_{i1}x+\dots+a_{ik}x^k. \tag{5.3}$$
<p>Hoeveel coëfficiënten kan je vrij kiezen, en hoeveel liggen vast door de definitie? De knooppunten verdelen \([a,b]\) in \(n\) deelintervallen. Er zijn dus \(n(k+1)\) coëfficiënten. In elk van de \(n-1\) inwendige knooppunten leg je \(k\) voorwaarden op, gelijke waarden en gelijke afgeleiden tot orde \(k-1\). Er blijven</p>
$$n(k+1)-(n-1)k=n+k$$
<p>vrijheidsgraden over.</p></div>`);
    add(root, B('stelling', ' 5.2.1', tex`<p>De vectorruimte van de splinefuncties van graad \(k\) met knooppunten \(t_0,t_1,\dots,t_n\) heeft dimensie \(n+k\).</p>`));
    add(root, tex`<div class="prose"><p>Een paar gevallen. Met \(n=3\) en \(k=1\) is de dimensie 4. Dat klopt met het voorbeeld hierboven, waar vier punten de lineaire spline vastlegden. Met \(n=4\) en \(k=3\) is de dimensie 7. Met \(n=1\) heb je één veelterm, en de dimensie is \(k+1\). Een natuurlijke kubische spline met \(n=4\) heeft twee voorwaarden extra, dus nog 5 vrijheidsgraden. Dat zijn precies de 5 interpolatievoorwaarden in \(t_0,\dots,t_4\).</p>
<h2>Een basis met afgeknotte machten</h2>
<p>Om een basis voor de splineruimte te vinden, start je met de klassieke veeltermvoorstelling in het eerste interval.</p>
$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k,\qquad x\in[t_0,t_1). \tag{5.4}$$
<p>Daarna zoek je een voorschrift voor \(s(x)\) dat geldt op de eerste twee intervallen samen. Je schrijft \(s(x)\) als de veelterm uit (5.4) plus een nog te bepalen correctieterm.</p>
$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k+q_k(x),\qquad x\in[t_0,t_2). \tag{5.5}$$
<p>De functie \(q_k(x)\) moet aan een reeks voorwaarden voldoen. Ze is identiek nul in \([t_0,t_1)\). Ze is een veelterm van graad \(k\) in \([t_1,t_2)\). En opdat de afgeleiden van \(s(x)\) tot en met orde \(k-1\) continu zouden zijn, moet</p>
$$q_k^{(j)}(t_1)=0\quad\text{voor}\quad j=0,\dots,k-1.$$
<p>Die voorwaarden leggen \(q_k\) volledig vast. Op \([t_1,t_2)\) is \(q_k\) een veelterm van graad \(k\) met een \(k\)-voudig nulpunt in \(t_1\), dus een veelvoud van \((x-t_1)^k\). Dus is \(q_k\) evenredig met een <b>afgeknotte machtsfunctie</b>,</p>
$$\begin{aligned}&q_k(x)=c_1(x-t_1)_+^k\quad\text{met}\\&(x-t_1)_+^k=\begin{cases}0&\text{als }x\le t_1,\\(x-t_1)^k&\text{als }x\gt t_1.\end{cases}\end{aligned} \tag{5.6}$$
<p>De constante \(c_1\) is een vrije parameter. Figuur 5.2 van de cursus toont afgeknotte machtsfuncties van graad \(k=0,1,2,3\). Herhaal de redenering voor drie intervallen, dan vier, enzovoort. Uiteindelijk krijg je een zeer compacte voorstelling.</p>
$$s(x)=\sum_{i=0}^ka_ix^i+\sum_{i=1}^{n-1}c_i(x-t_i)_+^k. \tag{5.7}$$
<p>Formule (5.7) bevat maar \(n+k\) coëfficiënten, en dat is het kleinst mogelijke aantal. Het stel lineair onafhankelijke functies</p>
$$1,\ x,\ x^2,\ \dots,\ x^k,\ (x-t_1)_+^k,\ \dots,\ (x-t_{n-1})_+^k \tag{5.8}$$
<p>is dus een basis van de splineruimte. Met een gelijkaardige redenering toon je aan dat ook</p>
$$1,\ x,\ x^2,\ \dots,\ x^k,\ (t_1-x)_+^k,\ \dots,\ (t_{n-1}-x)_+^k \tag{5.9}$$
<p>een basis is.</p>
<p>De coëfficiënt \(c_i\) heeft een eenvoudige betekenis. Hij is de sprong van \(s^{(k)}\) in \(t_i\), gedeeld door \(k!\). Neem bijvoorbeeld de knooppunten \(0,1,2\) met \(k=1\), en eis \(s(0)=0\), \(s(1)=1\) en \(s(2)=0\). Met \(s(x)=a_0+a_1x+c_1(x-1)_+\) volgt \(a_0=0\), \(a_1=1\) en \(2+c_1=0\). Dus \(c_1=-2\), en dat is precies de sprong van de helling van \(+1\) naar \(-1\).</p>
<p>Met de ervaring uit hoofdstuk 4 vermoed je dat de basissen (5.8) en (5.9) verre van orthogonaal zijn. Dat klopt. Rechts van \(t_{i+1}\) lijken \((x-t_i)_+^k\) en \((x-t_{i+1})_+^k\) sterk op elkaar, en elke functie leeft op het hele stuk rechts van haar knooppunt. Bij berekeningen geeft dat numerieke instabiliteit. De voorstelling (5.7) wordt in de praktijk dan ook weinig gebruikt.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel vrijheidsgraden heeft een natuurlijke kubische spline met knooppunten 0, 1, …, 6?',
      opts: ['7', '9', '10'], correct: 0, why: 'Met n = 6 intervallen en k = 3 is de dimensie n + k = 9. Natuurlijk legt s″(a) = s″(b) = 0 op, dus blijven er 9 − 2 = 7. Dat zijn precies de 7 interpolatievoorwaarden in de knooppunten.' });
  },
});
