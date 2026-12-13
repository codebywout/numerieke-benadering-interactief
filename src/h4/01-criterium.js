/* =====================================================================
   Hoofdstuk 4 · stap 1: Het kleinste-kwadratencriterium en de monomiale basis (§4.1.1–4.1.3)
   ===================================================================== */
// de hogere machten lijken op elkaar, orthogonale veeltermen niet
function basisVergelijkingFig() {
  const xs = linspace(0, 1, 401);
  const L = (n, t) => { let a = 1, b = t; for (let k = 2; k <= n; k++) [a, b] = [b, ((2 * k - 1) * t * b - (k - 1) * a) / k]; return b; };
  const paneel = (lo, hi, krommen, naam) => {
    const X = x => 10 + 260 * x, Y = y => 10 + 180 * (hi - y) / (hi - lo);
    return '<svg viewBox="0 0 280 200" style="flex:1 1 240px;max-width:330px" role="img" aria-label="' + naam + '">'
      + '<path d="M10 8V' + Y(lo) + 'M10 ' + Y(0) + 'H272" fill="none" stroke="var(--line)" stroke-width="1.5"/>'
      + krommen.map(([f, kleur]) => '<polyline fill="none" stroke="' + kleur + '" stroke-width="2.2" stroke-linejoin="round" points="' + xs.map(x => X(x) + ',' + Y(f(x))).join(' ') + '"/>').join('') + '</svg>';
  };
  // viridis, zonder de donkerste tinten
  const VIR = ['#6a63c9', '#5474d0', '#3f86cb', '#2f98c1', '#24aab2', '#27ba9d', '#40c983', '#69d466', '#98dc4c', '#c9e03c', '#f4e04a'];
  const kleur = k => VIR[k - 1];
  return '<div style="display:flex;flex-wrap:wrap;gap:12px 32px;justify-content:center;margin:12px 0">'
    + paneel(0, 1, Array.from({ length: 11 }, (_, i) => [x => x ** (i + 1), kleur(i + 1)]), 'x tot en met x tot de elfde')
    + paneel(-1.05, 1.05, [1, 3, 6, 9, 11].map(kleur).map((k, i) => [x => L(i + 1, 2 * x - 1), k]), 'orthogonale veeltermen van graad 1 tot en met 5')
    + '</div>';
}

// de beste constante voor x en x² op [0, 1], en de fout E(c) voor f = x
function besteConstanteFig() {
  const X = x => 30 + 140 * x, Y = y => 150 - 125 * y;
  const punten = (f, a, b) => linspace(a, b, 61).map(x => X(x) + ',' + Y(f(x))).join(' ');
  const t = (x, y, tekst, kleur) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + kleur + '" font-size="13" font-weight="600">' + tekst + '</text>';
  const paneel = (kop, inhoud) => '<svg viewBox="0 0 190 175" style="flex:1 1 170px;max-width:230px" role="img" aria-label="' + kop + '">'
    + '<path d="M30 20V150H175" fill="none" stroke="var(--line)"/>' + t(30, 166, '0', 'var(--muted)') + t(170, 166, '1', 'var(--muted)') + t(100, 14, kop, 'var(--ink)') + inhoud + '</svg>';
  const constante = (f, c, snij, naam) => {
    const vlak = (a, b, kleur) => '<polygon points="' + punten(f, a, b) + ' ' + X(b) + ',' + Y(c) + ' ' + X(a) + ',' + Y(c) + '" fill="' + kleur + '" opacity=".35"/>';
    return vlak(0, snij, 'var(--hot)') + vlak(snij, 1, 'var(--ok)')
      + '<polyline points="' + punten(f, 0, 1) + '" fill="none" stroke="var(--ink)" stroke-width="2.4"/>'
      + '<line x1="' + X(0) + '" x2="' + X(1) + '" y1="' + Y(c) + '" y2="' + Y(c) + '" stroke="var(--accent)" stroke-width="2.4"/>'
      + t(X(0.16), Y(c) - 7, naam, 'var(--accent)');
  };
  const E = c => 1 / 3 - c + c * c;
  return '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:10px 0">'
    + paneel('f = x', constante(x => x, 0.5, 0.5, 'c = ½'))
    + paneel('fout E(c)', '<polyline points="' + linspace(0, 1, 61).map(c => X(c) + ',' + Y(E(c) * 2.7)).join(' ') + '" fill="none" stroke="var(--warm)" stroke-width="2.4"/>'
      + '<line x1="' + X(0.5) + '" x2="' + X(0.5) + '" y1="' + Y(E(0.5) * 2.7) + '" y2="150" stroke="var(--accent)" stroke-dasharray="4 3"/>'
      + '<circle cx="' + X(0.5) + '" cy="' + Y(E(0.5) * 2.7) + '" r="4.5" fill="var(--accent)"/>' + t(X(0.5), Y(0.75), 'minimum bij ½', 'var(--accent)'))
    + paneel('f = x²', constante(x => x * x, 1 / 3, Math.sqrt(1 / 3), 'c = ⅓'))
    + '</div>';
}

// het gewicht w(x) = x trekt de beste constante voor x van 1/2 naar 2/3
function gewichtFig() {
  const X = x => 30 + 260 * x, Y = y => 180 - 160 * y;
  const lijn = (y, kleur, extra = '') => '<line x1="' + X(0) + '" x2="' + X(1) + '" y1="' + Y(y) + '" y2="' + Y(y) + '" stroke="' + kleur + '" stroke-width="2.4" ' + extra + '/>';
  const t = (x, y, tekst, kleur) => '<text x="' + x + '" y="' + y + '" fill="' + kleur + '" font-size="14" font-weight="600">' + tekst + '</text>';
  // de balkjes tonen het gewicht: hoe hoger, hoe zwaarder de fout daar telt
  const balken = Array.from({ length: 13 }, (_, i) => { const x = (i + 0.5) / 13; return '<rect x="' + (X(x) - 7) + '" y="' + (218 - 24 * x) + '" width="14" height="' + 24 * x + '" fill="var(--warm)" opacity=".6"/>'; }).join('');
  return '<svg viewBox="0 0 360 228" style="display:block;width:100%;max-width:430px;margin:10px auto" role="img" aria-label="beste constante voor x: een half zonder gewicht, twee derde met gewicht x">'
    + '<path d="M30 12V180H295" fill="none" stroke="var(--line)"/>'
    + '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(1) + '" y2="' + Y(1) + '" stroke="var(--ink)" stroke-width="2.4"/>'
    + lijn(0.5, 'var(--muted)', 'stroke-dasharray="6 5"') + lijn(2 / 3, 'var(--accent)')
    + t(298, Y(2 / 3) + 5, 'c = ⅔', 'var(--accent)') + t(298, Y(0.5) + 5, 'c = ½', 'var(--muted)')
    + balken + t(298, 214, 'w(x) = x', 'var(--warm)') + '</svg>';
}

lessons.push({
  id: 'h4-criterium', title: 'Kleinste kwadraten met veeltermen',
  lead: 'Welke veelterm benadert een functie het best? Die met de kleinste gewogen kwadratische fout over het interval. In de gewone basis 1, x, x², … is het normaalstelsel daarvoor wel heel slecht geconditioneerd.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je wil een ingewikkelde functie vervangen door een veelterm. Een veelterm is eenvoudig te evalueren, af te leiden en te integreren. Maar welke veelterm is de beste? Daarvoor heb je een maat voor de fout nodig. In dit hoofdstuk is dat de kwadratische fout, opgeteld over het hele interval. Dat is de afstand uit hoofdstuk 3, en die komt van een scalair product. Alles van projecteren werkt dus meteen.</p>
<p>Blijft de vraag in welke basis je de veelterm schrijft. De gewone machten \(1,x,x^2,\dots\) lijken de natuurlijke keuze. Toch zijn ze een slechte keuze. Op \([0,1]\) lijken \(x^{10}\) en \(x^{11}\) bijna op elkaar. Het normaalstelsel wordt dan zo slecht geconditioneerd dat je bijna alle cijfers verliest.</p>
${basisVergelijkingFig()}
<h2>Het kleinste-kwadratencriterium</h2>
<p>Een functie benaderen betekent een andere functie zoeken die beter geschikt is voor verdere bewerkingen en die goed genoeg met de gegeven functie overeenstemt. In dit hoofdstuk moet die benadering een veelterm zijn, omdat veeltermen eenvoudig te evalueren en te bewerken zijn. Meestal wil je zelfs de beste benadering uit een gegeven verzameling.</p>
<p>"Goed genoeg" en "beste" hebben pas zin als je een criterium opgeeft. Dat criterium meet de afwijking tussen de te benaderen functie \(f(x)\) en een mogelijke benadering \(y(x)\). Het moet op vier manieren realistisch zijn.</p>
<ul><li><b>Het heeft een praktische betekenis.</b> Soms volgt de eis uit fysische overwegingen. Meestal volgt ze uit een intuïtief idee van wat een goede benadering is.</li>
<li><b>Het ordent de kandidaten.</b> Voor twee benaderingen \(y_1(x)\) en \(y_2(x)\) uit de verzameling \(Y\) van alle mogelijke benaderingen moet je kunnen zeggen welke beter is. Dat lukt bijvoorbeeld als het criterium van een afstand in een metrische ruimte komt.</li>
<li><b>Het is niet te streng.</b> Er moet een redelijke kans zijn dat je eraan kan voldoen. Eisen dat een benadering in elk punt van het interval een kleinere fout heeft dan alle andere benaderingen, is te streng. In de praktijk lukt dat nooit.</li>
<li><b>De beste benadering is ook te vinden.</b> Er moet een algoritme zijn dat ze berekent. Soms lukt dat in een eindig aantal stappen, soms enkel met een iteratief algoritme.</li></ul>
<p>In dit hoofdstuk gebruiken we het <b>kleinste-kwadratencriterium</b>. Het steunt op de gewogen kwadratische afstand in een unitaire ruimte van continue functies. Als afwijking tussen \(f(x)\) en \(y(x)\) neem je de integraal</p>
$$\int_a^bw(x)\,|f(x)-y(x)|^2\,\mathrm dx. \tag{4.1}$$
<p>Dit criterium voldoet aan de vier voorwaarden.</p>
<ul><li>De praktische betekenis is dat de fout in het hele interval, of in alle gegeven punten, meetelt.</li>
<li>De integraal is een reëel getal. Van twee benaderingen is de beste dus die met de kleinste integraal.</li>
<li>Onder zeer brede voorwaarden op \(w(x)\), \(f(x)\) en \(Y\) bestaat er een oplossing, en die is uniek. Dat komt doordat de afstand (4.1) van een scalair product komt.</li>
<li>Het criterium is zeer eenvoudig toe te passen.</li></ul>
<p>Een eerste voorbeeld. Zoek de constante \(c\) die \(f(x)=x\) op \([0,1]\) het best benadert, met \(w\equiv1\). De fout is</p>
$$E(c)=\int_0^1(x-c)^2\,\mathrm dx=\tfrac13-c+c^2.$$
<p>\(E'(c)=0\) geeft \(c=\tfrac12\), met fout \(\tfrac1{12}\). Zonder afleiden kan ook: projecteer \(f\) op de functie \(1\).</p>
$$c=\frac{(1,f)}{(1,1)}=\int_0^1f(x)\,\mathrm dx.$$
<p>De beste constante is dus het <b>gemiddelde</b> van \(f\): \(\tfrac12\) voor \(x\) en \(\tfrac13\) voor \(x^2\).</p>
${besteConstanteFig()}

<h2>Een unitaire ruimte</h2>
<p>Meestal benaderen we functies uit \(C[a,b]\), de continue functies, of uit de ruimere \(L^2[a,b]\), de functies waarvoor \(\int_a^b|f(x)|^2\,\mathrm dx\) bestaat en eindig is. Het interval \([a,b]\) mag eindig, halfoneindig of oneindig zijn. We beperken ons tot reële functieruimten. Daarin is</p>
$$(f,g)=\int_a^bw(x)\,f(x)\,g(x)\,\mathrm dx \tag{4.2}$$
<p>een scalair product. Hier is \(w(x)\) een gegeven, positieve en integreerbare gewichtsfunctie.</p>
$$w(x)\gt0\ \text{voor}\ x\in[a,b]\quad\text{en}\quad\int_a^bw(x)\,\mathrm dx\lt\infty. \tag{4.3}$$
<p>Is het interval halfoneindig of oneindig, dan eisen we ook dat alle integralen</p>
$$m_k=\int_a^bw(x)\,x^k\,\mathrm dx,\qquad k=0,1,2,\dots \tag{4.4}$$
<p>bestaan. Ze heten de <b>momenten</b> van de gewichtsfunctie.</p>
<p><b>Waarom?</b> Om een veelterm te kunnen gebruiken, moet zijn norm eindig zijn. Voor \(x^k\) is \(\|x^k\|^2=m_{2k}\). Op een oneindig interval groeit \(x^k\) onbeperkt, dus moet \(w(x)\) snel genoeg naar nul gaan.</p>
<p><b>Voorbeeld.</b> Neem \([0,\infty)\) met \(w(x)=e^{-x}\). De exponentiële daalt sneller dan elke macht groeit, en partiële integratie geeft</p>
$$m_k=\int_0^\infty x^k e^{-x}\,\mathrm dx=k!\,.$$
<p>Dus \(m_0=1\), \(m_1=1\), \(m_2=2\), \(m_3=6\): elk moment is eindig. Met \(w(x)\equiv1\) lukt dat niet, want al \(\int_0^\infty1\,\mathrm dx\) is oneindig.</p>
<p>De afstand (4.1) is de natuurlijke afstand, in het kwadraat, bij het scalair product (4.2). Het centrale probleem van dit hoofdstuk is dus het volgende. Zoek een veelterm van graad \(n\) die de afstand (4.1) minimaal maakt. Zo'n veelterm schrijf je als</p>
$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x),$$
<p>met \(\{\varphi_0(x),\varphi_1(x),\dots,\varphi_n(x)\}\) een basis van \(\mathcal P_n[a,b]\).</p>
<p>Het gewicht bepaalt waar de fout zwaar doorweegt. Neem opnieuw \(f(x)=x\) op \([0,1]\), maar nu met \(w(x)=x\). Dan is de beste constante</p>
$$c=\frac{(1,x)}{(1,1)}=\frac{\int_0^1x\cdot x\,\mathrm dx}{\int_0^1x\,\mathrm dx}=\frac{1/3}{1/2}=\frac23.$$
<p>Het gewicht legt meer nadruk op de rechterkant van het interval, en trekt de constante van \(\tfrac12\) naar \(\tfrac23\).</p>
${gewichtFig()}

<h2>De klassieke monomiale basis</h2>
<p>De meest voor de hand liggende basis is de klassieke monomiale basis,</p>
$$\varphi_k(x)=x^k\qquad\text{voor}\ k=0,\dots,n. \tag{4.5}$$
<p>Deze functies zijn lineair onafhankelijk en spannen een eindigdimensionale ruimte op. We werken in een unitaire ruimte, dus de theorie van hoofdstuk 3 geldt zonder meer. De coëfficiënten van de benadering in de basis (4.5) zijn de oplossing van het normaalstelsel (3.47). Voorbeeld 3.3 toonde al dat je de monomiale basis best vermijdt. Hier volgt een tweede illustratie, op een ander interval.</p>
<h2>Voorbeeld 4.1, de Hilbert-matrix</h2>
<p>Benader een functie \(f(x)\) door een veelterm van graad \(n\) op \([0,1]\), met \(w(x)\equiv1\). Dan is</p>
$$(\varphi_k,\varphi_j)=\int_0^1x^{j+k}\,\mathrm dx=\frac1{j+k+1}.$$
<p>De coëfficiëntenmatrix van het normaalstelsel, de grammatrix, is dan</p>
$$G=\begin{bmatrix}1&1/2&1/3&\cdots&1/(n+1)\\1/2&1/3&1/4&\cdots&1/(n+2)\\\vdots&\vdots&\vdots&\ddots&\vdots\\1/(n+1)&1/(n+2)&1/(n+3)&\cdots&1/(2n+1)\end{bmatrix}. \tag{4.6}$$
<p>Dat is een <b>Hilbert-matrix</b> van orde \(n+1\). Hilbert-matrices zijn uiterst slecht geconditioneerd. Voor \(n=4\) is de inverse</p>
$$G^{-1}=\small\begin{bmatrix}25&-300&1050&-1400&630\\-300&4800&-18900&26880&-12600\\1050&-18900&79380&-117600&56700\\-1400&26880&-117600&179200&-88200\\630&-12600&56700&-88200&44100\end{bmatrix}.$$
<p>Die inverse bevat zeer grote getallen, met wisselend teken. Afrondingsfouten in het rechterlid van het normaalstelsel planten zich dus zeer sterk voort. Een fout \(\varepsilon\) in de eerste component van het rechterlid verschuift de coëfficiënt van \(x^3\) bijvoorbeeld met \(-1400\,\varepsilon\).</p>
<p>De cursus geeft \(\kappa(G)=47661\) voor \(n=4\). Reken je het na, dan vind je \(\kappa_2(G)\approx4.766\cdot10^5\). Er valt in de cursus dus een cijfer weg. Voor \(n=10\) vermeldt de cursus \(\kappa(G)=10^{13}\). Voor de Hilbert-matrix van orde 11 is \(\kappa_2(G)\approx5.2\cdot10^{14}\), en \(10^{13}\) hoort bij orde 10. De boodschap blijft dezelfde. Bij het oplossen van het stelsel kan je 13 of meer van de ongeveer 16 decimale cijfers verliezen.</p>
<p>Al bij graad 1 zie je het effect. Dan is \(G=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}\) en \(G^{-1}=\begin{bmatrix}4&-6\\-6&12\end{bmatrix}\). Een fout \(10^{-4}\) in de eerste component van het rechterlid geeft fouten \(4\cdot10^{-4}\) en \(-6\cdot10^{-4}\) in de coëfficiënten. Bij hogere graad worden die factoren enorm.</p>
<p>Let ook op met de formule \(a_k=(\varphi_k,f)/(\varphi_k,\varphi_k)\). Ze geldt enkel als de basis orthogonaal is. Neem \(f(x)=1+x\) op \([0,1]\) in de basis \(\{1,x\}\). Het normaalstelsel geeft correct \(a_0=a_1=1\). Blind delen geeft \(a_0=\tfrac{3/2}1=\tfrac32\) en \(a_1=\tfrac{5/6}{1/3}=\tfrac52\), en dat is fout, want \((1,x)=\tfrac12\ne0\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, hoeveel cijfers verlies je met de monomiale basis?</h2>
<p><b>De vraag.</b> Benader \(f(x)=1+x+\dots+x^n\) op \([0,1]\) in de monomiale basis, zoals in Voorbeeld 4.1. De grammatrix is de Hilbert-matrix. Het rechterlid \(d_j=(x^j,f)\) is exact bekend, en de exacte oplossing is \(a=(1,\dots,1)\). Vanaf welke graad is geen enkel cijfer van de berekende coëfficiënten nog juist, met een fout van minstens 1?</p>
<p><b>Wat je ziet.</b> Voor elke graad het conditiegetal \(\kappa_2(G)\) (rood), de grootste fout op de coëfficiënten (blauw) en de voorspelling \(\kappa_2(G)\cdot\epsilon\) (grijze streepjes), op een logaritmische schaal. De stippen horen bij de gekozen graad. De stippellijn staat op 1.</p>
<p><b>Probeer dit.</b> Verhoog de graad en volg de blauwe stip. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const rows = [];
      for (let n = 1; n <= 14; n++) {
        const N = n + 1, G = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => 1 / (i + j + 1)));
        const dd = G.map(r => r.reduce((s, v) => s + v, 0)), a = LA.solve(G, dd);
        const ev = LA.eigSym(G), kap = ev[N - 1] / ev[0];
        rows.push({ n, kap: n <= 11 ? kap : NaN, err: Math.max(Math.max(...a.map(v => Math.abs(v - 1))), 1e-17) });
      }
      const draw = n => {
        const r = rows[n - 1], ok = r.err >= 1 && rows[n - 2].err < 1, dig = Math.max(0, Math.floor(-Math.log10(r.err)));
        out.innerHTML = ui.plot({ x: [1, 14], y: [1e-17, 1e18], ylog: true, xticks: [1, 2, 4, 6, 8, 10, 12, 14], xlabel: 'graad n', ylabel: '', height: 240, aria: 'conditiegetal en fout per graad',
          series: [{ pts: rows.filter(q => q.kap === q.kap).map(q => [q.n, q.kap]), color: 'var(--hot)', marker: true, r: 2.5, label: 'κ₂(G)' },
            { pts: rows.map(q => [q.n, q.err]), color: 'var(--accent)', marker: true, r: 2.5, label: 'max |aₖ − 1|' },
            { pts: rows.filter(q => q.kap === q.kap).map(q => [q.n, q.kap * 1.1e-16]), color: 'var(--muted)', dash: '4 4', width: 1.4, label: 'κ₂(G)·ε' },
            { pts: [[1, 1], [14, 1]], color: 'var(--muted)', dash: '2 3', width: 1 },
            { pts: [[n, r.err]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })
          + DEMO.note(ok
            ? `Gevonden. Bij graad ${n} is de fout op de coëfficiënten ${fmt(r.err, 1, 'exp')}. Geen enkel cijfer is nog juist. κ₂(G) is hier groter dan 1/ε ≈ 10¹⁶.`
            : r.err >= 1 ? `Bij graad ${n} is er al geen juist cijfer meer. De grens ligt lager.`
            : `Bij graad ${n} is κ₂(G) ≈ ${fmt(r.kap, 1, 'exp')} en is de fout ${fmt(r.err, 1, 'exp')}. Je houdt ongeveer ${dig} juiste cijfers over.`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 1, max: 14, step: 1, value: 4, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 12));
      draw(4);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf graad 12. De fout groeit mee met \(\kappa_2(G)\cdot\epsilon\), met \(\epsilon\approx1.1\cdot10^{-16}\). Per graad wordt \(\kappa_2(G)\) ongeveer dertig keer groter, dus verlies je anderhalf cijfer extra. Bij graad 11 is \(\kappa_2(G)\) al bijna \(10^{16}\). Daarna kan de computer zelfs het conditiegetal niet meer uitrekenen. Het probleem zit niet in \(f\), want \(f\) is een eenvoudige veelterm. Het zit in de basis. Met een orthogonale basis is \(G\) diagonaal, en dan is er geen stelsel meer op te lossen.</p></div>`);
    ui.quiz(root, { q: 'Waarom mag je bij de monomiale basis de coëfficiënten niet berekenen als aₖ = (xᵏ, f)/(xᵏ, xᵏ)?',
      opts: ['Omdat de integralen niet bestaan', 'Omdat de monomen niet orthogonaal zijn, zodat het normaalstelsel niet diagonaal is', 'Omdat de monomen niet lineair onafhankelijk zijn'], correct: 1,
      why: 'De delingsformule volgt uit een diagonaal normaalstelsel, en dat heb je enkel bij een orthogonale basis. De monomen zijn wel onafhankelijk (G is inverteerbaar), maar (xʲ, xᵏ) ≠ 0.' });
  },
});
