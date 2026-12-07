/* =====================================================================
   Hoofdstuk 5 · stap 1: Splinefuncties, dimensie en de afgeknotte-machtsbasis (§5.1–5.2)
   ===================================================================== */
lessons.push({
  id: 'h5-splines', title: 'Splinefuncties',
  lead: 'Eén veelterm van hoge graad gaat slingeren. Een spline knipt het interval in stukken, legt op elk stuk een veelterm van lage graad en plakt die zo glad aan elkaar als je wil.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Soms heeft een functie een heel verschillend karakter in verschillende delen van het interval: hier sterk variërend of oscillerend, daar vlak. Of ze bestaat uit gladde stukken die aan elkaar gekoppeld zijn, continu maar met sprongen in een afgeleide. Veeltermen of goniometrische functies zijn dan slecht geschikt: je hebt een hoge graad of veel hoogfrequente termen nodig, dat kost rekentijd en vergroot afrondingsfouten, en interpolerende veeltermen van hoge graad slingeren tussen de meetwaarden.</p>
<p>De oplossing: splits het interval in <b>deelintervallen</b>, neem op elk een veelterm van lage graad, en koppel de stukken met de gepaste gladheid. Voor een benadering zonder zichtbare knikken moeten de afgeleiden tot en met orde 2 continu zijn: het oog ziet sprongen in de kromming. Heeft de functie een echte knik, dan eis je daar enkel continuïteit. Zo'n aaneenkoppeling heet een <b>splinefunctie</b>, naar de buigzame tekenlat ("spline") waarmee tekenaars vroeger vloeiende krommen door punten trokken.</p></div>`);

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

    add(root, tex`<div class="prose"><h2>Definitie</h2></div>`);
    add(root, B('definitie', ' 5.2.1: splinefunctie', tex`<p>Gegeven een strikt stijgende rij knooppunten \(a=t_0\lt t_1\lt\dots\lt t_{n-1}\lt t_n=b\). Een <b>splinefunctie van graad \(k\gt0\)</b> (of <b>orde \(k+1\)</b>) met deze knooppunten is een functie \(s\) op \([a,b]\) met</p>
<ol><li>in elk interval \([t_{i-1},t_i]\) is \(s\) een veelterm van graad \(\le k\);</li>
<li>\(s\) en zijn afgeleiden tot en met orde \(k-1\) zijn continu op \([a,b]\).</li></ol>`));
    add(root, B('opmerking', ': speciale gevallen', tex`<ul><li><b>Graad 0</b>: laat voorwaarde 2 vallen en gebruik halfopen intervallen \([t_{i-1},t_i)\); dat geeft een <b>trapfunctie</b> (\(s(b)\) apart te definiëren).</li>
<li><b>Graad 1</b>: een continue gebroken lijn met breekpunten in \(t_1,\dots,t_{n-1}\).</li>
<li><b>Graad 2</b> (kwadratisch): parabolen, met gelijke afgeleiden in de naden.</li>
<li><b>Graad 3</b> (kubisch): ook de krommingen sluiten aan; het minimum voor visueel vloeiende krommen.</li>
<li>Elke veelterm van graad \(k\) is ook een spline. Springt \(s^{(k)}\) in \(t_i\), dan heet \(t_i\) een <b>actief</b> knooppunt; een veelterm is een spline zonder actieve knooppunten.</li>
<li>Later laten we <b>samenvallende</b> knooppunten toe: in een \((l+1)\)-voudig knooppunt eist men enkel continuïteit tot orde \(k-l-1\).</li></ul>`));
    add(root, B('voorbeeld', ': lineaire spline door vier punten', tex`<p><b>Gegeven.</b> Knooppunten \(0,1,2,3\); gegevens \((0,1)\), \((1,0)\), \((2,2)\), \((3,1)\).</p>
<h4>Uitwerking</h4>
<p>Op elk deelinterval is \(s\) de rechte door de twee eindpunten:</p>
$$s(x)=\begin{cases}1-x,&0\le x\le1,\\2x-2,&1\le x\le2,\\4-x,&2\le x\le3.\end{cases}$$
<p>In \(x=1\): beide stukken geven \(0\); hellingen \(-1\) en \(2\). In \(x=2\): beide geven \(2\); hellingen \(2\) en \(-1\).</p>
<p><b>Besluit.</b> Continu, maar niet \(C^1\). Vier gegevens bepalen de spline uniek, en de dimensie is \(n+k=3+1=4\) (zie verder). (De cursus schrijft \(5-x\) op het laatste stuk; dat gaat niet door \((2,2)\).)</p>`));
    add(root, B('voorbeeld', ': kwadratische koppeling en een knik', tex`<p><b>Gegeven.</b> Twee situaties op \([0,2]\) met knooppunt \(1\).</p>
<h4>1. Kwadratisch</h4>
<p>Met \(p_1\) op \([0,1]\) en \(p_2\) op \([1,2]\) kwadratisch leggen \(p_1(1)=p_2(1)\) en \(p_1'(1)=p_2'(1)\) de naad vast. Bijvoorbeeld \(p_1=x^2\): dan \(p_2(1)=1\), \(p_2'(1)=2\), dus \(p_2=1+2(x-1)+c(x-1)^2\) met \(c\) vrij. Voor \(c=1\) is het \(x^2\) (geen actief knooppunt), voor \(c\ne1\) springt \(s''\) van \(2\) naar \(2c\).</p>
<h4>2. Een knik</h4>
<p>\(s(x)=|x-1|\) is een lineaire spline, maar \(s'(1^-)=-1\ne1=s'(1^+)\): geen kwadratische spline.</p>`));
    add(root, tex`<div class="prose"><p>Aan de randen kan je nog voorwaarden opleggen. Twee klassen verdienen een naam:</p></div>`);
    add(root, B('definitie', ' 5.2.2: natuurlijke spline', tex`<p>Een spline van oneven graad \(k=2m+1\) (\(m\ge1\)) met \(s^{(j)}(a)=s^{(j)}(b)=0\) voor \(j=m+1,\dots,2m\). Voor kubische splines (\(m=1\)): \(s''(a)=s''(b)=0\).</p>`));
    add(root, B('definitie', ' 5.2.3: periodieke spline', tex`<p>Een spline met \(s^{(j)}(a)=s^{(j)}(b)\) voor \(j=0,\dots,k-1\). Handig voor gesloten krommen.</p>`));

    add(root, tex`<div class="prose"><h2>Hoeveel vrijheid heeft een spline?</h2>
<p>Stel de spline voor als een aparte veelterm per interval, \(p_i(x)=a_{i0}+a_{i1}x+\dots+a_{ik}x^k\). Er zijn \(n\) intervallen, dus \(n(k+1)\) coëfficiënten. In elk van de \(n-1\) inwendige knooppunten leg je \(k\) voorwaarden op (gelijke waarde en afgeleiden tot orde \(k-1\)). Er blijven</p>
$$n(k+1)-(n-1)k=n+k$$
<p>vrijheidsgraden over.</p></div>`);
    add(root, B('stelling', ' 5.2.1', tex`<p>De splinefuncties van graad \(k\) met knooppunten \(t_0,\dots,t_n\) vormen een vectorruimte van dimensie \(n+k\).</p>`));
    add(root, B('voorbeeld', ': dimensies tellen', tex`<p><b>Gegeven.</b> Enkele combinaties van \(n\) (intervallen) en \(k\) (graad).</p>
<h4>Uitwerking</h4>
<div class="scroll-x"><table class="data"><tr><th>n</th><th>k</th><th>coëfficiënten</th><th>voorwaarden</th><th>dimensie n + k</th></tr>
<tr><td>3</td><td>1</td><td>6</td><td>2</td><td>4</td></tr><tr><td>4</td><td>2</td><td>12</td><td>6</td><td>6</td></tr>
<tr><td>4</td><td>3</td><td>16</td><td>9</td><td>7</td></tr><tr><td>5</td><td>3</td><td>20</td><td>12</td><td>8</td></tr><tr><td>1</td><td>k</td><td>k + 1</td><td>0</td><td>k + 1</td></tr></table></div>
<p><b>Besluit.</b> Met \(n=4\), \(k=3\) heb je 7 vrijheidsgraden; natuurlijke randvoorwaarden nemen er nog 2 weg, zodat 5 interpolatiepunten (\(t_0,\dots,t_4\)) de natuurlijke kubische spline vastleggen. Eén globale veelterm (\(n=1\)) heeft dimensie \(k+1\).</p>`));

    add(root, tex`<div class="prose"><h2>Een eerste basis: afgeknotte machten</h2>
<p>Begin in het eerste interval met \(s(x)=a_0+a_1x+\dots+a_kx^k\), \(x\in[t_0,t_1)\). Om naar \([t_0,t_2)\) uit te breiden, tel je een correctieterm \(q_k\) op die</p>
<ul><li>nul is op \([t_0,t_1)\),</li><li>een veelterm van graad \(k\) is op \([t_1,t_2)\),</li><li>voldoet aan \(q_k^{(j)}(t_1)=0\) voor \(j=0,\dots,k-1\) (anders zijn de afgeleiden niet continu).</li></ul>
<p>Een veelterm van graad \(k\) met een \(k\)-voudig nulpunt in \(t_1\) is een veelvoud van \((x-t_1)^k\). Dus \(q_k=c_1(x-t_1)_+^k\), met de <b>afgeknotte machtsfunctie</b></p>
$$(x-t)_+^k=\begin{cases}0,&x\le t,\\(x-t)^k,&x\gt t.\end{cases}$$
<p>Zo verder, interval na interval, krijg je</p>
$$s(x)=\sum_{i=0}^ka_ix^i+\sum_{i=1}^{n-1}c_i(x-t_i)_+^k. \tag{5.7}$$
<p>Dat zijn precies \(n+k\) coëfficiënten, dus</p>
$$1,\ x,\ \dots,\ x^k,\ (x-t_1)_+^k,\ \dots,\ (x-t_{n-1})_+^k \tag{5.8}$$
<p>is een basis van de splineruimte; net zo is \(1,x,\dots,x^k,(t_1-x)_+^k,\dots,(t_{n-1}-x)_+^k\) (5.9) een basis.</p></div>`);
    add(root, B('letop', ': numeriek een slechte basis', tex`<p>Net als de monomen zijn deze functies verre van orthogonaal: \((x-t_i)_+^k\) en \((x-t_{i+1})_+^k\) lijken rechts van \(t_{i+1}\) sterk op elkaar, en elke functie leeft op het hele stuk rechts van haar knooppunt. Dat geeft slecht geconditioneerde stelsels; (5.6) wordt in de praktijk weinig gebruikt. De B-splines van de volgende lessen lossen dat op.</p>`));
    add(root, B('voorbeeld', ': de coëfficiënt is de knik', tex`<p><b>Gegeven.</b> Knooppunten \(0,1,2\), \(k=1\); eis \(s(0)=0\), \(s(1)=1\), \(s(2)=0\).</p>
<h4>1. Ansatz</h4>
<p>\(s(x)=a_0+a_1x+c_1(x-1)_+\).</p>
<h4>2. Voorwaarden</h4>
<p>\(s(0)=a_0=0\); \(s(1)=a_1=1\); \(s(2)=2+c_1=0\), dus \(c_1=-2\).</p>
<h4>3. Resultaat</h4>
<p>\(s(x)=x\) op \([0,1]\) en \(2-x\) op \([1,2]\). De helling springt van \(+1\) naar \(-1\): precies \(c_1=-2\).</p>
<p><b>Besluit.</b> In (5.7) is \(c_i\) de sprong van \(s^{(k)}\) in \(t_i\), gedeeld door \(k!\). Voor \(k=2\) is \(s=a_0+a_1x+a_2x^2+c_1(x-1)_+^2\) automatisch \(C^1\) en springt enkel \(s''\), met \(2c_1\).</p>`));

    ui.quiz(root, { q: 'Hoeveel vrijheidsgraden heeft een natuurlijke kubische spline met knooppunten 0, 1, …, 6?',
      opts: ['7', '9', '10'], correct: 0, why: 'n = 6 intervallen, k = 3: dimensie n + k = 9; natuurlijk legt s″(a) = s″(b) = 0 op, dus 9 − 2 = 7. Dat zijn precies de 7 interpolatievoorwaarden in de knooppunten.' });
  },
  kern: [
    tex`Spline van graad \(k\): op elk \([t_{i-1},t_i]\) een veelterm van graad \(\le k\), globaal \(C^{k-1}\). Graad 1: gebroken lijn; graad 3: visueel glad.`,
    tex`Natuurlijk (\(k=2m+1\)): \(s^{(j)}(a)=s^{(j)}(b)=0\) voor \(j=m+1..2m\); periodiek: \(s^{(j)}(a)=s^{(j)}(b)\) voor \(j=0..k-1\).`,
    tex`Dimensie \(n+k\) (Stelling 5.2.1): \(n(k+1)\) coëfficiënten min \((n-1)k\) voorwaarden.`,
    tex`Afgeknotte-machtsbasis \(1,\dots,x^k,(x-t_i)_+^k\): correct, maar slecht geconditioneerd; \(c_i\) is de sprong in \(s^{(k)}/k!\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Wat is de dimensie van de ruimte van kwadratische splines op \([0,1]\) met knooppunten \(0,\tfrac14,\tfrac12,\tfrac34,1\)? En van de periodieke?</p>`,
      a: tex`<p>\(n=4\), \(k=2\): \(n+k=6\). Periodiek: \(k=2\) extra voorwaarden (\(s\) en \(s'\)), dus \(4=n\).</p>` },
    { t: 'reken', q: tex`<p>Schrijf de lineaire spline door \((0,1),(1,0),(2,2),(3,1)\) in de vorm (5.7).</p>`,
      a: tex`<p>\(s=a_0+a_1x\) \(+\,c_1(x-1)_++c_2(x-2)_+\). Eerste stuk \(1-x\): \(a_0=1\), \(a_1=-1\). De helling springt in \(1\) van \(-1\) naar \(2\): \(c_1=3\); in \(2\) van \(2\) naar \(-1\): \(c_2=-3\). Controle in \(x=3\): \(1-3+3\cdot2-3\cdot1=1\). ✓</p>` },
    { t: 'begrip', q: tex`<p>Waarom eist men bij kubische splines continuïteit tot en met de tweede afgeleide en niet verder?</p>`,
      a: tex`<p>Met \(C^2\) sluiten waarde, helling en kromming aan, en dat is wat het oog waarneemt. Eis je ook \(C^3\) bij graad 3, dan zijn de stukken dezelfde veelterm: de spline wordt één kubische veelterm.</p>` },
    { t: 'examen', q: tex`<p>Leid de dimensie van de splineruimte af en construeer een basis met afgeknotte machten. Waarom gebruikt men die basis in de praktijk niet?</p>`,
      a: tex`<p>\(n(k+1)\) coëfficiënten, \((n-1)k\) gladheidsvoorwaarden: \(n+k\). Uitbreiden over een knooppunt \(t_i\) vraagt een term die links nul is, rechts graad \(k\) heeft en in \(t_i\) een \(k\)-voudig nulpunt: \(c_i(x-t_i)_+^k\). Samen met \(1,\dots,x^k\) geeft dat \(n+k\) onafhankelijke functies. Ze zijn sterk gecorreleerd (globale drager naar rechts), wat slecht geconditioneerde stelsels geeft.</p>` },
  ],
});
