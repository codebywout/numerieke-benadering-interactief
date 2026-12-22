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
    add(root, tex`<div class="prose"><h2>Het kleinste-kwadratencriterium</h2>
<p>Je wil een functie vervangen door een andere functie die er goed op lijkt en waarmee je makkelijker rekent. In dit hoofdstuk is dat een <b>veelterm</b>, want die is eenvoudig te evalueren, af te leiden en te integreren. Meestal wil je zelfs de beste veelterm van een gegeven graad.</p><p>"Beste" heeft pas zin met een criterium. Dat meet de afwijking tussen de functie \(f(x)\) en een benadering \(y(x)\). Een goed criterium voldoet aan vier voorwaarden.</p>
<ul><li><b>Het heeft een praktische betekenis</b>, uit fysische overwegingen of uit een intuïtief idee van een goede benadering.</li>
<li><b>Het ordent de kandidaten.</b> Van twee benaderingen \(y_1(x)\) en \(y_2(x)\) uit de verzameling \(Y\) kan je zeggen welke beter is. Dat lukt bijvoorbeeld met een afstand in een metrische ruimte.</li>
<li><b>Het is niet te streng.</b> Eisen dat de fout in elk punt kleiner is dan bij alle andere benaderingen, lukt in de praktijk nooit.</li>
<li><b>De beste benadering is te vinden</b> met een algoritme, in een eindig aantal stappen of iteratief.</li></ul><p>Wij gebruiken het <b>kleinste-kwadratencriterium</b>. Het steunt op de gewogen kwadratische afstand uit hoofdstuk 3. De afwijking is de integraal</p>$$\int_a^bw(x)\,|f(x)-y(x)|^2\,\mathrm dx. \tag{4.1}$$
<p>Het voldoet aan de vier voorwaarden.</p>
<ul><li>De fout telt mee in het hele interval, of in alle gegeven punten.</li>
<li>De integraal is een reëel getal, dus de kleinste integraal wint.</li>
<li>Onder zeer brede voorwaarden op \(w(x)\), \(f(x)\) en \(Y\) bestaat er één oplossing, omdat de afstand (4.1) van een scalair product komt.</li>
<li>Het is zeer eenvoudig toe te passen.</li></ul></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Welke constante \(c\) benadert \(f(x)=x\) op \([0,1]\) het best, met \(w\equiv1\)?</p>
<h4>1. Met de afgeleide</h4>
$$E(c)=\int_0^1(x-c)^2\,\mathrm dx=\tfrac13-c+c^2$$
<p>\(E'(c)=0\) geeft \(c=\tfrac12\), met fout \(\tfrac1{12}\).</p>
<h4>2. Met een projectie op de functie \(1\)</h4>
$$c=\frac{(1,f)}{(1,1)}=\int_0^1f(x)\,\mathrm dx=\tfrac12$$
${besteConstanteFig()}
<p><b>Besluit.</b> De beste constante is het <b>gemiddelde</b> van \(f\): \(\tfrac12\) voor \(x\) en \(\tfrac13\) voor \(x^2\).</p></div><div class="prose">
<h2>Een unitaire ruimte</h2>
<p>We benaderen functies uit \(C[a,b]\), de continue functies, of uit de ruimere \(L^2[a,b]\), waarvoor \(\int_a^b|f(x)|^2\,\mathrm dx\) eindig is. Het interval mag eindig, halfoneindig of oneindig zijn. We beperken ons tot reële functies. Daar is</p>$$(f,g)=\int_a^bw(x)\,f(x)\,g(x)\,\mathrm dx \tag{4.2}$$
<p>een scalair product, met \(w(x)\) een positieve en integreerbare gewichtsfunctie:</p>$$w(x)\gt0\ \text{voor}\ x\in[a,b]\quad\text{en}\quad\int_a^bw(x)\,\mathrm dx\lt\infty. \tag{4.3}$$
<p>Is het interval halfoneindig of oneindig, dan eisen we ook dat alle integralen</p>
$$m_k=\int_a^bw(x)\,x^k\,\mathrm dx,\qquad k=0,1,2,\dots \tag{4.4}$$
<p>bestaan. Ze heten de <b>momenten</b> van de gewichtsfunctie. Een veelterm moet immers een eindige norm hebben, en \(\|x^k\|^2=m_{2k}\). Op een oneindig interval moet \(w(x)\) dus snel genoeg naar nul gaan.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \([0,\infty)\) met \(w(x)=e^{-x}\). Bestaan alle momenten?</p>
$$m_k=\int_0^\infty x^k e^{-x}\,\mathrm dx=k!$$
<p>Dat volgt uit partiële integratie. Dus \(m_0=1\), \(m_1=1\), \(m_2=2\), \(m_3=6\).</p>
<p><b>Besluit.</b> Ja, elk moment is eindig. Met \(w(x)\equiv1\) lukt het niet, want \(\int_0^\infty1\,\mathrm dx\) is oneindig.</p></div><div class="prose"><p>De afstand (4.1) is het kwadraat van de natuurlijke afstand bij (4.2). <b>Het centrale probleem van dit hoofdstuk:</b> zoek een veelterm van graad \(n\) die (4.1) minimaal maakt. Zo'n veelterm schrijf je als</p>$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x),$$
<p>met \(\{\varphi_0(x),\varphi_1(x),\dots,\varphi_n(x)\}\) een basis van \(\mathcal P_n[a,b]\).</p>
<p>Het gewicht bepaalt waar de fout zwaar doorweegt.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Opnieuw de beste constante voor \(f(x)=x\) op \([0,1]\), maar nu met \(w(x)=x\).</p>
$$c=\frac{(1,x)}{(1,1)}=\frac{\int_0^1x\cdot x\,\mathrm dx}{\int_0^1x\,\mathrm dx}=\frac{1/3}{1/2}=\frac23$$
${gewichtFig()}
<p><b>Besluit.</b> Het gewicht benadrukt de rechterkant, en trekt de constante van \(\tfrac12\) naar \(\tfrac23\).</p></div><div class="prose">
<h2>De klassieke monomiale basis</h2>
<p>De meest voor de hand liggende basis is</p>$$\varphi_k(x)=x^k\qquad\text{voor}\ k=0,\dots,n. \tag{4.5}$$
<p>De theorie van hoofdstuk 3 geldt zonder meer: de coëfficiënten zijn de oplossing van het normaalstelsel (3.47). Toch vermijd je deze basis beter, zoals Voorbeeld 3.3 al toonde. Op \([0,1]\) lijken \(x^{10}\) en \(x^{11}\) bijna op elkaar, en dan is het stelsel slecht geconditioneerd.</p>
${basisVergelijkingFig()}
<h2>Voorbeeld 4.1, de Hilbert-matrix</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Benader \(f(x)\) door een veelterm van graad \(n\) op \([0,1]\), met \(w(x)\equiv1\) en de basis \(1,x,\dots,x^n\).</p>
<h4>1. De grammatrix</h4>$$(\varphi_k,\varphi_j)=\int_0^1x^{j+k}\,\mathrm dx=\frac1{j+k+1}.$$
<p>De matrix van het normaalstelsel, de grammatrix, wordt dan</p>
$$G=\begin{bmatrix}1&1/2&1/3&\cdots&1/(n+1)\\1/2&1/3&1/4&\cdots&1/(n+2)\\\vdots&\vdots&\vdots&\ddots&\vdots\\1/(n+1)&1/(n+2)&1/(n+3)&\cdots&1/(2n+1)\end{bmatrix}. \tag{4.6}$$
<p>Dit is een <b>Hilbert-matrix</b> van orde \(n+1\).</p>
<h4>2. De inverse voor \(n=4\)</h4>$$\small\begin{bmatrix}1&1/2&1/3&1/4&1/5\\1/2&1/3&1/4&1/5&1/6\\1/3&1/4&1/5&1/6&1/7\\1/4&1/5&1/6&1/7&1/8\\1/5&1/6&1/7&1/8&1/9\end{bmatrix}^{-1}=\begin{bmatrix}25&-300&1050&-1400&630\\-300&4800&-18900&26880&-12600\\1050&-18900&79380&-117600&56700\\-1400&26880&-117600&179200&-88200\\630&-12600&56700&-88200&44100\end{bmatrix}.$$
<p>De inverse bevat zeer grote waarden, wisselend van teken. Afrondingsfouten in het rechterlid planten zich dus zeer sterk voort.</p>
<h4>3. Het conditiegetal</h4>
<p>Voor \(n=4\) is \(\kappa(G)\approx4.8\cdot10^5\), voor \(n=10\) al \(\kappa(G)\approx5\cdot10^{14}\).</p>
<p><b>Besluit.</b> Hilbert-matrices zijn uiterst slecht geconditioneerd. Bij \(n=10\) kan je bijna alle 16 decimale cijfers van dubbele precisie verliezen.</p></div><div class="prose">
<p>De cursus geeft hier \(47661\) en \(10^{13}\). Nagerekend in de 2-norm is het eerste getal \(476607\). De waarde \(10^{13}\) hoort bij een matrix van orde 10, dus bij \(n=9\).</p></div>`);
    ui.quiz(root, { q: 'Waarom mag je bij de monomiale basis de coëfficiënten niet berekenen als aₖ = (xᵏ, f)/(xᵏ, xᵏ)?',
      opts: ['Omdat de integralen niet bestaan', 'Omdat de monomen niet orthogonaal zijn, zodat het normaalstelsel niet diagonaal is', 'Omdat de monomen niet lineair onafhankelijk zijn'], correct: 1,
      why: 'De delingsformule volgt uit een diagonaal normaalstelsel, en dat heb je enkel bij een orthogonale basis. De monomen zijn wel onafhankelijk (G is inverteerbaar), maar (xʲ, xᵏ) ≠ 0.' });
  },
});
