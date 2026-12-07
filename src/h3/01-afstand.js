/* =====================================================================
   Hoofdstuk 3 · stap 1: Metrische ruimte en afstand (§3.1)
   ===================================================================== */
lessons.push({
  id: 'h3-afstand', title: 'Afstand en metrische ruimten',
  lead: 'Hoofdstuk 2 ging over lijsten getallen; nu gaat het over functies. Eerst moet je kunnen zeggen hoe ver twee functies uit elkaar liggen, en dat kan op veel manieren.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Drie begrippen bouwen op elkaar: een <b>afstand</b> zegt hoe ver twee dingen uit elkaar liggen, een <b>norm</b> is de afstand tot nul (een lengte), en een <b>scalair product</b> zegt of twee dingen loodrecht op elkaar staan. Dit hoofdstuk formuleert ze abstract, zodat de technieken van hoofdstuk 2 ook werken voor functies: een kromme is een "vector" met oneindig veel waarden. In elke stap leggen we meer structuur op, tot we bij unitaire ruimten komen, waar alles uit hoofdstuk 2 terugkeert.</p>
<h2>Het begrip afstand</h2>
<p>Op de reële rechte en in het vlak kennen we</p>
$$\rho(x,y)=|x-y|,$$
$$\rho(p_1,p_2)=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}.$$
<p>Om afstand ook voor functies te gebruiken, nemen we de essentiële eigenschappen als axioma's.</p></div>`);
    add(root, B('definitie', ': Definitie 3.1.1, afstand', tex`<p>Een <b>afstand</b> op een verzameling \(A\) kent aan elk paar \(x,y\in A\) een reëel getal \(\rho(x,y)\) toe met</p>
<ol><li>\(\rho(x,y)\ge0\);</li><li>\(\rho(x,y)=0\) als en slechts als \(x=y\);</li><li>\(\rho(x,y)=\rho(y,x)\) (symmetrie);</li><li>\(\rho(x,y)\le\rho(z,x)+\rho(z,y)\) (driehoeksongelijkheid).</li></ol>
<p>\((A,\rho)\) heet een <b>metrische ruimte</b>, \(\rho\) haar <b>metriek</b>. De afstand is altijd eindig: "oneindig" is geen reëel getal.</p>`));
    add(root, B('voorbeeld', ': (x − y)² is geen afstand', tex`<p><b>Gegeven.</b> \(\rho(x,y)=(x-y)^2\) op \(\mathbb R\).</p>
<h4>1. De eerste drie eisen</h4>
<p>\(\rho\ge0\), \(\rho=0\) precies als \(x=y\), en \(\rho\) is symmetrisch.</p>
<h4>2. De driehoeksongelijkheid</h4>
<p>Neem \(x=1\), \(y=0\), \(z=\tfrac12\): \(\rho(1,0)=1\) maar \(\rho(1,\tfrac12)+\rho(\tfrac12,0)=\tfrac14+\tfrac14=\tfrac12\). De vierde eis zou \(1\le\tfrac12\) vragen.</p>
<p><b>Besluit.</b> Kwadrateren breekt de driehoeksongelijkheid: een omweg langs het midden is "korter". Daarom neem je bij de kwadratische afstand straks de wortel.</p>`));

    add(root, tex`<div class="prose"><h2>Beste benadering</h2>
<p>Voor een deelverzameling \(D\) van \((A,\rho)\) definieer je de afstand van \(x\) tot \(D\) als</p>
$$\rho(x,D)=\inf\{\rho(x,y):y\in D\}.$$</div>`);
    add(root, B('definitie', ': Definitie 3.1.2, beste benadering', tex`<p>\(d\in D\) is een <b>beste benadering</b> van \(x\in A\) als geen enkel ander element van \(D\) dichter bij \(x\) ligt. Dan wordt het infimum bereikt:</p>
$$\rho(x,D)=\min\{\rho(x,y):y\in D\}=\rho(x,d).$$`));
    add(root, tex`<div class="prose"><p>Een beste benadering hoeft niet te bestaan, en ook niet uniek te zijn:</p>
<ul><li><b>Bestaat niet:</b> \(D=(0,1)\) en \(x=2\). Dan is \(\rho(x,D)=1\), maar geen enkele \(y\in(0,1)\) heeft \(|y-2|=1\): het open interval mist zijn rand.</li>
<li><b>Niet uniek:</b> alle punten van de eenheidscirkel liggen even ver van de oorsprong. Ze zijn allemaal "beste benaderingen" van \((0,0)\) in die cirkel.</li></ul>
<p>Wanneer bestaan en uniciteit wél gegarandeerd zijn, is de kernvraag van dit hoofdstuk.</p>
<h2>Voorbeelden van afstanden</h2>
<h3>Niet-klassieke afstanden</h3>
<ul><li><b>Chordale afstand</b>: de lengte van de koorde tussen twee complexe getallen op de bol van Riemann.</li>
<li><b>Triviale afstand</b>: \(\rho(x,y)=1\) als \(x\ne y\). Zo kan je elke verzameling metriseren; handig als (tegen)voorbeeld.</li>
<li><b>Silverman-afstand</b> tussen eindige verzamelingen: \(\rho(A,B)=\#\big((A\cup B)\setminus(A\cap B)\big)\), het aantal elementen in juist één van beide.</li>
<li><b>Hamming-afstand</b> tussen \(n\)-koppels: het aantal plaatsen waar ze verschillen, bv.
$$\rho\big((1,0,0,1,1,0,1),(0,1,0,1,0,1,1)\big)=4.$$</li>
<li><b>Frobenius-afstand</b> tussen matrices: \(\rho(A,B)=\big(\sum_{i,j}|A_{ij}-B_{ij}|^2\big)^{1/2}\).</li></ul>
<h3>Afstanden tussen continue functies</h3>
<p>Met een positieve, begrensde gewichtsfunctie \(w\) op \([a,b]\):</p>
<p><b>Kwadratische afstand</b> in \(C([a,b],w)\):</p>
$$\rho(f,g)=\Big(\int_a^bw(x)\,|f(x)-g(x)|^2\,\mathrm dx\Big)^{1/2}.$$
<p><b>\(L^p\)-afstand</b>, met \(1\le p\lt\infty\):</p>
$$\rho(f,g)=\Big(\int_a^bw(x)\,|f(x)-g(x)|^p\,\mathrm dx\Big)^{1/p}.$$
<p><b>Chebyshev- of maximumafstand</b> in \(C[a,b]\):</p>
$$\rho(f,g)=\max_{x\in[a,b]}|f(x)-g(x)|.$$
<p>In \(B[a,b]\), de begrensde functies, gebruik je \(\sup\) in plaats van \(\max\).</p></div>`);
    add(root, B('letop', ': L^p voor niet-continue functies', tex`<p>Neem je alle functies waarvoor \(\int_a^b|f|^p\) bestaat, dan is \(\big(\int_a^b|f-g|^p\big)^{1/p}\) <b>geen</b> afstand: twee functies die in één punt verschillen, krijgen afstand nul. De oplossing: identificeer functies die enkel op een verzameling met maat nul verschillen ("gelijk bijna overal", b.o.). De klassen die zo ontstaan vormen \(L^p[a,b]\), met de Lebesgue-integraal. Voor deze cursus volstaat: de integraal werkt ook voor functies met (veel) discontinuïteiten.</p>`));
    add(root, tex`<div class="prose"><h3>Afstanden tussen discrete functies</h3>
<p>Een functie op de punten \(x_1,\dots,x_n\) is bepaald door de waarden \(f_1,\dots,f_n\). Dan zijn</p>
$$\rho(f,g)=\Big(\sum_{i=1}^n|f_i-g_i|^p\Big)^{1/p}\ \ (1\le p\lt\infty),$$
$$\rho(f,g)=\max_i|f_i-g_i|$$
<p>afstanden, met \(p=1\), \(p=2\) en \(p\to\infty\) (discrete Chebyshev) als belangrijkste gevallen. Opgelet: op de continue functies over \([x_1,x_n]\) zijn het <em>geen</em> afstanden, want twee functies die in de roosterpunten samenvallen krijgen afstand nul. Voor oneindige rijen krijg je zo de ruimten \(l^p\) (met \(\sum|x_i|^p\lt\infty\)) en \(l^\infty\) (begrensde rijen, met \(\sup_i\)).</p></div>`);

    add(root, B('voorbeeld', ': kwadratische afstand tussen x en x²', tex`<p><b>Gegeven.</b> \([0,1]\), \(w\equiv1\), \(f(x)=x\), \(g(x)=x^2\).</p>
<h4>Uitwerking</h4>
$$\begin{aligned}\rho(f,g)^2&=\int_0^1(x-x^2)^2\,\mathrm dx=\int_0^1(x^2-2x^3+x^4)\,\mathrm dx\\&=\tfrac13-\tfrac12+\tfrac15=\tfrac1{30}.\end{aligned}$$
<p>Dus \(\rho(f,g)=1/\sqrt{30}\approx0.183\). Ter vergelijking: de maximumafstand is \(\max(x-x^2)=\tfrac14\), in \(x=\tfrac12\).</p>`));
    add(root, B('voorbeeld', ': discrete en continue afstand zijn andere getallen', tex`<p><b>Gegeven.</b> \(f(x)=x\), \(g=0\), rooster \(\{0,\tfrac12,1\}\).</p>
<h4>Uitwerking</h4>
<p>Discreet: \(\rho=\sqrt{0+\tfrac14+1}=\sqrt{5/4}\). Continu op \([0,1]\): \(\rho=\big(\int_0^1x^2\,\mathrm dx\big)^{1/2}=1/\sqrt3\).</p>
<p><b>Besluit.</b> Twee verschillende ruimten, twee verschillende getallen. Deel je de discrete som door het aantal punten (een "gemiddelde"), dan kom je dichter bij de integraal.</p>`));
    add(root, B('voorbeeld', ': beste constante voor x en x² in de maximumafstand', tex`<p><b>Gegeven.</b> \(f(x)=x\) of \(f(x)=x^2\) op \([0,1]\); kandidaten: constanten \(c\).</p>
<h4>1. Voor f(x) = x</h4>
<p>\(\max_{[0,1]}|x-c|\) is minstens de grootste eindpuntfout, \(\max(|c|,|1-c|)\). Voor \(c\in[0,1]\) is de fout precies \(\max(c,1-c)\), minimaal als \(c=1-c\): \(c=\tfrac12\), fout \(\tfrac12\). Buiten \([0,1]\) is één eindpuntfout groter dan 1.</p>
<h4>2. Voor f(x) = x²</h4>
<p>Ook hier is \(\max|x^2-c|=\max(c,1-c)\) voor \(c\in[0,1]\), dus \(c=\tfrac12\) met fout \(\tfrac12\). (In \(x=0\) en \(x=1\) is de fout \(\tfrac12\); daartussen kleiner.)</p>
<h4>3. Op het rooster {0, ½, 1}</h4>
<p>Voor \(f(x)=x\) zijn de fouten \(|c|\), \(|\tfrac12-c|\), \(|1-c|\); opnieuw \(c=\tfrac12\), met waarde \(\tfrac12\).</p>
<p><b>Besluit.</b> In de maximumafstand is de beste constante het midden tussen minimum en maximum. In de kwadratische afstand is het het gemiddelde: \(\tfrac12\) voor \(x\), maar \(\tfrac13\) voor \(x^2\) (zie het experiment).</p>`));

    add(root, tex`<div class="prose"><h2>Demo, de beste constante hangt af van de afstand</h2>
<p><b>De vraag.</b> Benader \(f(x)=x^2\) op \([0,1]\) door een constante \(c\). Zoek de \(c\) waarbij de kwadratische afstand \(\rho_2(f,c)\) zo klein mogelijk is. Is dat ook de beste constante voor de maximumafstand en voor de \(L^1\)-afstand?</p>
<p><b>Wat je ziet.</b> Links \(f\) (zwart) en de constante \(c\) (blauw). Rechts de drie afstanden als functie van \(c\): \(L^1\) (oranje), \(L^2\) (blauw) en de maximumafstand (rood). De stippen horen bij de gekozen \(c\), de kleine streepjes onderaan tonen waar elk minimum ligt.</p>
<p><b>Probeer dit.</b> Schuif \(c\) tot de blauwe stip in het dal van de blauwe curve ligt. Kies daarna een andere \(f\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fs = { x2: [x => x * x, 'x²'], x: [x => x, 'x'], sq: [x => Math.sqrt(x), '√x'], stap: [x => (x < 0.7 ? 0 : 1), 'stap'] };
      const norms = [[1, 'var(--warm)', 'L¹'], [2, 'var(--accent)', 'L²'], [Infinity, 'var(--hot)', 'maximum']];
      const cs = linspace(-0.1, 1.1, 97), xs = linspace(0, 1, 201);
      let fk = 'x2', cc = 0.6, cache = {};
      const info = k => {
        if (cache[k]) return cache[k];
        const f = fs[k][0], curves = norms.map(([p]) => cs.map(t => [t, distP(f, () => t, 0, 1, p)]));
        const refine = (p, lo, hi) => { for (let i = 0; i < 40; i++) { const m1 = lo + (hi - lo) * 0.382, m2 = lo + (hi - lo) * 0.618; if (distP(f, () => m1, 0, 1, p) < distP(f, () => m2, 0, 1, p)) hi = m2; else lo = m1; } return (lo + hi) / 2; };
        const best = norms.map(([p], i) => { const b0 = curves[i].reduce((a, b) => (b[1] < a[1] ? b : a)); return refine(p, b0[0] - 0.02, b0[0] + 0.02); });
        return (cache[k] = { f, curves, best });
      };
      const draw = () => {
        const { f, curves, best } = info(fk), ds = norms.map(([p]) => distP(f, () => cc, 0, 1, p)), ok = Math.abs(cc - best[1]) < 0.0051;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [-0.1, 1.1], xlabel: 'x', ylabel: 'f(x)', height: 220, aria: 'f en de constante c',
          series: [{ pts: xs.map(x => [x, f(x)]), color: 'var(--ink)', width: 2, label: 'f(x) = ' + fs[fk][1] }, { pts: [[0, cc], [1, cc]], color: ok ? 'var(--ok)' : 'var(--accent)', width: 2.2, label: `c = ${nl(cc, 2)}` }] })}</div><div>${ui.plot({ x: [-0.1, 1.1], y: [0, 1.2], xlabel: 'c', ylabel: 'ρ(f, c)', height: 220, aria: 'drie afstanden als functie van c',
          series: [...norms.map(([, col, lab], i) => ({ pts: curves[i], color: col, width: 2, label: lab })),
            ...norms.map(([, col], i) => ({ pts: [[best[i], 0], [best[i], 0.09]], color: col, width: 3 })),
            ...norms.map(([, col], i) => ({ pts: [[cc, ds[i]]], noLine: true, marker: true, r: 5.5, color: col }))] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Voor f = ${fs[fk][1]} is c = ${nl(best[1], 3)} de beste constante in L². In de maximumafstand is dat ${nl(best[2], 3)}, in L¹ ${nl(best[0], 3)}.`
            : `Bij c = ${nl(cc, 2)} is ρ₂(f, c) = ${nl(ds[1], 3)}. ${cc < best[1] ? 'Maak c groter.' : 'Maak c kleiner.'}`, ok);
      };
      const sl = ui.slider(c, { label: 'c', min: 0, max: 1, step: 0.01, value: 0.6, fmt: v => v.toFixed(2) }, v => { cc = v; draw(); });
      ui.select(c, 'f', Object.entries(fs).map(([v, [, t]]) => ({ v, t })), v => { fk = v; draw(); }, 'x2');
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, Math.round(info(fk).best[1] * 100) / 100));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(x^2\) is de beste constante in \(L^2\) het gemiddelde \(\int_0^1x^2\,\mathrm dx=\tfrac13\). In de maximumafstand is ze \(\tfrac12\), het midden tussen het minimum 0 en het maximum 1. In \(L^1\) is ze \(\tfrac14\), de mediaan van de functiewaarden. De helft van \([0,1]\) heeft immers \(x^2\lt\tfrac14\). Een andere afstand geeft dus een ander antwoord op dezelfde vraag. Bij de stapfunctie is het verschil het grootst. Daar is \(f=0\) op 70% van het interval, dus de \(L^1\)-beste constante is 0, terwijl het gemiddelde 0.3 is.</p></div>`);
    ui.quiz(root, { q: 'Welke van deze functies is een afstand op ℝ?',
      opts: ['ρ(x, y) = (x − y)²', 'ρ(x, y) = |x − y| / (1 + |x − y|)', 'ρ(x, y) = x − y'], correct: 1,
      why: 'De eerste schendt de driehoeksongelijkheid, de derde is niet positief en niet symmetrisch. De tweede voldoet aan alle vier de eisen (t/(1+t) is stijgend en subadditief), maar komt, zoals je in de volgende stap ziet, niet van een norm.' });
  },
  kern: [
    tex`Afstand (Definitie 3.1.1): \(\rho\ge0\), \(\rho(x,y)=0\iff x=y\), symmetrisch, driehoeksongelijkheid. \((A,\rho)\) is een metrische ruimte.`,
    tex`Afstand tot een verzameling: \(\rho(x,D)=\inf_{y\in D}\rho(x,y)\). Een beste benadering bereikt het infimum (Definitie 3.1.2); ze bestaat niet altijd en is niet altijd uniek.`,
    tex`Functieafstanden: gewogen \(L^p\), \(\big(\int w|f-g|^p\big)^{1/p}\), en de maximumafstand \(\max|f-g|\). In \(L^p\) identificeer je functies die bijna overal gelijk zijn.`,
    tex`Discreet: \(\big(\sum|f_i-g_i|^p\big)^{1/p}\) en \(\max_i|f_i-g_i|\); dat zijn geen afstanden op continue functies.`,
    tex`Andere afstand, ander antwoord: de beste constante is het gemiddelde (\(L^2\)), de mediaan (\(L^1\)) of het midden tussen min en max (maximumafstand).`,
  ],
  oefen: [
    { t: 'begrip', q: tex`<p>Toon aan dat de Hamming-afstand voldoet aan de driehoeksongelijkheid.</p>`,
      a: tex`<p>Als \(x_i\ne y_i\), dan is \(x_i\ne z_i\) of \(z_i\ne y_i\) (anders zou \(x_i=z_i=y_i\)). Elke plaats die meetelt in \(\rho(x,y)\) telt dus mee in minstens één van \(\rho(z,x)\), \(\rho(z,y)\). Optellen over alle plaatsen geeft \(\rho(x,y)\le\rho(z,x)+\rho(z,y)\).</p>` },
    { t: 'reken', q: tex`<p>Bereken de \(L^1\)-, \(L^2\)- en maximumafstand tussen \(f(x)=1\) en \(g(x)=x\) op \([0,1]\).</p>`,
      a: tex`<p>\(|f-g|=1-x\). \(L^1\): \(\int_0^1(1-x)\,\mathrm dx=\tfrac12\). \(L^2\): \(\big(\int_0^1(1-x)^2\,\mathrm dx\big)^{1/2}\) \(=1/\sqrt3\approx0.577\). Maximum: \(1\) (in \(x=0\)).</p>` },
    { t: 'reken', q: tex`<p>Zoek de beste constante voor \(f(x)=x^2\) op \([0,1]\) in de \(L^2\)-afstand.</p>`,
      a: tex`<p>Minimaliseer \(\phi(c)=\int_0^1(x^2-c)^2\,\mathrm dx\) \(=\tfrac15-\tfrac23c+c^2\). \(\phi'(c)=-\tfrac23+2c=0\) geeft \(c=\tfrac13=\int_0^1x^2\,\mathrm dx\): het gemiddelde.</p>` },
    { t: 'examen', q: tex`<p>Geef een voorbeeld van een metrische ruimte en een deelverzameling waarin (a) een beste benadering niet bestaat, en (b) een beste benadering niet uniek is. Welke eigenschap van \(D\) ontbreekt in (a)?</p>`,
      a: tex`<p>(a) \(\mathbb R\) met \(|x-y|\), \(D=(0,1)\), \(x=2\): \(\rho(x,D)=1\) wordt niet bereikt. \(D\) is niet gesloten; met \(D=[0,1]\) is \(d=1\) de beste benadering.</p>
<p>(b) \(\mathbb R^2\) met de Euclidische afstand, \(D\) de eenheidscirkel en \(x=(0,0)\): elk punt van \(D\) ligt op afstand 1. Of: \(\mathbb R\) met \(D=\{-1,1\}\) en \(x=0\).</p>` },
  ],
});
