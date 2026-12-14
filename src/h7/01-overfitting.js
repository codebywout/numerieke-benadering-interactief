/* =====================================================================
   Hoofdstuk 7 · stap 1: Overfitting en generalisatiefout (§7.1–7.3)
   ===================================================================== */
/* het voorbeeld met de hand: de parabool past beter bij de metingen, de rechte voorspelt beter in x = 3 */
function rechteParabool() {
  /* links de krommen door de metingen, rechts de drie waarden in x = 3 sterk vergroot */
  const X = x => 34 + x * 80, Y = v => 196 - v * 50;
  const tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const lijn = (x1, y1, x2, y2, stijl) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + stijl + '"/>';
  const stip = (x, y, r, kl) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + kl + '"/>';
  const kromme = (g, kl) => '<polyline points="' + linspace(0, 3, 61).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>';
  let h = lijn(X(0), Y(0), X(3), Y(0), 'stroke:var(--line);stroke-width:2');
  [0, 1, 2, 3].forEach(x => (h += tekst(X(x), Y(0) + 18, x, 'var(--muted)')));
  h += kromme(x => 1 / 15 + x, 'var(--accent)') + kromme(x => 0.1 + 0.8 * x + 0.1 * x * x, 'var(--warm)')
    + [[0, 0.1], [1, 1], [2, 2.1]].map(([x, y]) => stip(X(x), Y(y), 5, 'var(--hot)')).join('');
  /* het uitvergrote deel: een verticale schaal van 2.9 tot 3.45 */
  const Z = v => 196 - (v - 2.9) * 300;
  h += '<circle cx="' + X(3) + '" cy="' + Y(3.2) + '" r="20" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 4"/>'
    + lijn(X(3) + 14, Y(3.2) - 14, 326, 24, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4')
    + lijn(X(3) + 14, Y(3.2) + 14, 326, 196, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4')
    + '<rect x="326" y="24" width="150" height="172" rx="8" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>'    + [[3, 'var(--muted)', 'echt: 3'], [46 / 15, 'var(--accent)', 'rechte: 3.07'], [3.4, 'var(--warm)', 'parabool: 3.4']]
      .map(([v, kl, t]) => stip(348, Z(v), 6, kl) + tekst(362, Z(v) + (v === 3 ? 10 : v < 3.2 ? 0 : 5), t, kl, 'start')).join('');
  return '<svg viewBox="0 0 480 220" role="img" aria-label="links de rechte en de parabool door drie metingen, rechts vergroot hun waarde in x = 3: de rechte ligt dicht bij de echte waarde, de parabool ver erboven" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

/* een foto als rij pixels: de functie f beeldt de lange vector x af op de kans dat er een kat op staat */
function katFiguur() {
  const beeld = ['#......#', '##....##', '########', '#.####.#', '########', '###..###', '.######.', '..####..'];
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const cel = (x, y, b, vol) => '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + b + '" rx="2" style="fill:' + (vol ? 'var(--accent)' : 'var(--line)') + '" fill-opacity="' + (vol ? 0.9 : 0.35) + '"/>';
  const pijl = (x1, x2) => '<line x1="' + x1 + '" y1="70" x2="' + x2 + '" y2="70" style="stroke:var(--muted);stroke-width:1.8"/><polygon points="' + x2 + ',70 ' + (x2 - 8) + ',65 ' + (x2 - 8) + ',75" style="fill:var(--muted)"/>';
  let h = '';
  beeld.forEach((rij, r) => [...rij].forEach((p, c) => (h += cel(14 + c * 13, 18 + r * 13, 12, p === '#'))));
  /* dezelfde pixels onder elkaar als vector: de eerste en de laatste zijn getekend */
  [...beeld[0].slice(0, 4)].forEach((p, i) => (h += cel(178, 14 + i * 15, 13, p === '#')));
  [...beeld[7].slice(2, 6)].forEach((p, i) => (h += cel(178, 90 + i * 15, 13, p === '#')));
  h += tekst(184.5, 86, '⋮', 'var(--muted)')
    + pijl(128, 166) + pijl(204, 262)
    + '<rect x="270" y="46" width="62" height="48" rx="10" style="fill:none;stroke:var(--warm);stroke-width:2.5"/>' + tekst(301, 76, 'f', 'var(--warm)')
    + pijl(342, 396)
    + tekst(436, 68, '0.97', 'var(--ok)') + tekst(436, 86, 'kans op kat', 'var(--muted)')
    + tekst(65, 144, 'foto', 'var(--muted)') + tekst(184.5, 166, 'x ∈ ℝᴰ', 'var(--muted)');
  return '<svg viewBox="0 0 480 174" role="img" aria-label="een foto van een kat wordt als rij pixels x aan de functie f gegeven, die de kans geeft dat er een kat op staat" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

/* trainings- en testfout per graad (gemiddelde kwadratische fout, logschaal), 11 trainings- en 11 testpunten */
function foutFiguur() {
  const fouten = seed => {
    const D = sinData(0.1, seed, 11);
    return Array.from({ length: 11 }, (_, n) => { const y = evalC(ridge(design(D.xs, n, 'leg'), D.fs, 0), 'leg'); return [mse(y, D.xs, D.fs), mse(y, D.xt, D.ft)]; });
  };
  /* de eerste ruisrealisatie waarin de testfout het kleinst is bij graad 4 of 5 en vanaf graad 6 blijft stijgen, zoals Figuur 7.2 */
  let err = null;
  for (let s = 1; s <= 500 && !err; s++) {
    const e = fouten(s), t = e.map(v => v[1]), best = t.indexOf(Math.min(...t));
    if ((best === 4 || best === 5) && [6, 7, 8, 9, 10].every(n => t[n] > t[n - 1])) err = e;
  }
  err = err || fouten(3);
  const X = n => 62 + n * 37, Y = v => 30 + (1 - Math.log10(Math.min(10, Math.max(1e-4, v)))) * 32;
  const tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  let h = '';
  [10, 1, 0.1, 0.01, 0.001, 0.0001].forEach(v => (h += '<line x1="' + X(0) + '" y1="' + Y(v) + '" x2="' + X(10) + '" y2="' + Y(v) + '" style="stroke:var(--line);stroke-width:1"/>' + tekst(X(0) - 10, Y(v) + 4, v === 0.0001 ? '≤0.0001' : v, 'var(--muted)', 'end')));
  for (let n = 0; n <= 10; n++) h += tekst(X(n), Y(0.0001) + 20, n, 'var(--muted)');
  [[0, 'var(--accent)', 'trainingsfout', 200], [1, 'var(--hot)', 'testfout', 340]].forEach(([i, kl, naam, x]) => {
    h += '<polyline points="' + err.map((e, n) => X(n) + ',' + Y(e[i]).toFixed(1)).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>'
      + err.map((e, n) => '<circle cx="' + X(n) + '" cy="' + Y(e[i]).toFixed(1) + '" r="4" style="fill:' + kl + '"/>').join('')
      + tekst(x, 18, naam, kl);
  });
  h += tekst(X(5), Y(0.0001) + 40, 'graad n', 'var(--muted)');
  return '<svg viewBox="0 0 480 ' + (Y(0.0001) + 48) + '" role="img" aria-label="de trainingsfout daalt steeds, de testfout daalt eerst en stijgt weer bij hoge graad" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

/* drie trainingspunten en een testpunt: graad 0, 1 en 2 */
function drieModellenFiguur() {
  const X = x => 40 + x * 110, Y = v => 200 - v * 80;
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const lijn = (g, kl) => '<polyline points="' + linspace(0, 3, 61).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>';
  let h = '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(3) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:2"/>';
  [0, 1, 2, 3].forEach(x => (h += tekst(X(x) - 4, Y(0) + 18, x, 'var(--muted)')));
  [[() => 2 / 3, 'var(--muted)', 'graad 0', 2 / 3], [x => 1 / 6 + x / 2, 'var(--accent)', 'graad 1', 5 / 3], [x => 1.5 * x - 0.5 * x * x, 'var(--warm)', 'graad 2', 0]]
    .forEach(([g, kl, naam, eind]) => (h += lijn(g, kl) + '<circle cx="' + X(3) + '" cy="' + Y(eind) + '" r="4" style="fill:' + kl + '"/>' + tekst(X(3) + 14, Y(eind) + 4, naam, kl)));
  h += [[0, 0], [1, 1], [2, 1]].map(([x, y]) => '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5.5" style="fill:var(--hot)"/>').join('')
    + '<circle cx="' + X(3) + '" cy="' + Y(2) + '" r="6" style="fill:none;stroke:var(--hot);stroke-width:2.5"/>'
    + tekst(X(3) + 14, Y(2) + 2, 'testpunt', 'var(--hot)');
  return '<svg viewBox="0 0 480 224" role="img" aria-label="drie modellen door drie trainingspunten: in het testpunt ligt de rechte het dichtst, de parabool het verst" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

lessons.push({
  id: 'h7-overfitting', title: 'Overfitting en generalisatiefout',
  lead: 'Wanneer is een benadering te goed? Als ze de meetfouten mee nabouwt. Dat zie je niet aan de fout op de gebruikte data, wel aan de fout op nieuwe testdata.',
  build(root) {
    add(root, tex`<div class="prose">
<h2>Inleiding en motivatie</h2>
<p>In de vorige hoofdstukken benaderde je vectoren (eindige dimensie) en functies (oneindige dimensie). Bij functies vertrok je van een gegeven functie \(f(x)\) (continue benadering) of van meetpunten \((x_i,f_i)_{i=1}^N\) (discrete benadering).</p>
<p>Telkens was het een beste-benaderingsprobleem. Je kiest een deelruimte en zoekt daarin het element dat het dichtst bij de functie of de data ligt. Met een scalair product vind je het met het normaalstelsel, dat uitdrukt dat de fout orthogonaal staat op de deelruimte.</p>
<p>Voor meetpunten met gewichten \(w_i\) is het discrete scalair product</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i. \tag{7.1}$$
<p>Je zoekt dan een benadering</p>
$$y_n=\sum_{k=0}^nc_k\,\varphi_k(x), \tag{7.2}$$
<p>waarbij de coëfficiënten \(c=[c_0\ \ldots\ c_n]^T\) de kostfunctie</p>
$$E(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.3}$$
<p>minimaliseren. De beste coëfficiënten</p>
$$c^*=\arg\min_cE(c) \tag{7.4}$$
<p>volgen uit het normaalstelsel. De gewichten kies je volgens de nauwkeurigheid van de metingen (hoofdstuk 6).</p>
<p>Eén vraag bleef open: <b>welke deelruimte neem je?</b> Je koos veeltermen of splines, maar de graad of de ligging van de knopen lag vast. Dit hoofdstuk bekijkt een manier om die keuze te omzeilen: <b>regularisatie</b>.</p><h2>Het probleem van overfitting</h2>
<p>Bekijk hoe overfitting ontstaat in een geval waar je de onderliggende functie kent. Je wil een onbekende functie \(y=f(x)\) benaderen op basis van data \((x_i,f_i)_{i=1}^N\) en gewichten \(w_i\), met het kleinste-kwadratencriterium. Neem aan dat \(f_i=f(x_i)+\eta_i\). Hier is \(\eta_i\) een normaal verdeelde meetfout met gemiddelde \(0\) en standaardafwijking \(\sigma\).</p>
<h3>Benadering van ruizige data door veeltermen</h3>
<p>De te benaderen functie is \(y=f(x)=\sin(2\pi x)\) op \([0,1]\). Je doet alsof je \(f\) niet kent. Je hebt \(N=11\) metingen in de punten \(x_i=i\Delta x\) met \(\Delta x=10^{-1}\). De cursus schrijft \(i=0,\ldots,N\), maar dat zijn 12 punten. Voor 11 punten loopt \(i\) van \(0\) tot \(10\). De ruis is \(\sigma=10^{-1}\). Je benadert de data met kleinste kwadraten, met veeltermen van verschillende graad.</p></div>`);
    let figuur = '';
    {
      const xx = linspace(0, 1, 301), fit = (D, n) => evalC(ridge(design(D.xs, n, 'leg'), D.fs, 0), 'leg');
      /* de ruisrealisatie (seed 1 tot 30) waarbij graad 9 het verst van sin(2πx) wegloopt: zo zie je overfitting duidelijk */
      let D = null, worst = -1;
      for (let sd = 1; sd <= 30; sd++) { const E = sinData(0.1, sd, 0), y = fit(E, 9), d = Math.max(...xx.map(x => Math.abs(y(x) - truth(x)))); if (d > worst && d < 1.2) { worst = d; D = E; } }
      /* vier panelen, twee per rij: van te stijf tot te soepel */
      let h = '';
      [[1, 'onderfitting'], [3, 'goed'], [6, 'nog goed'], [9, 'overfitting']].forEach(([n, naam], p) => {
        const y = fit(D, n), X = x => 16 + (p % 2) * 240 + x * 208, Y = v => 66 + Math.floor(p / 2) * 168 - Math.max(-1.75, Math.min(1.75, v)) * 34;
        const lijn = (g, stijl) => '<polyline points="' + xx.map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
        h += lijn(truth, 'stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4') + lijn(y, 'stroke:var(--accent);stroke-width:2.8')
          + D.xs.map((x, i) => '<circle cx="' + X(x) + '" cy="' + Y(D.fs[i]) + '" r="3.8" style="fill:var(--hot)"/>').join('')
          + '<text x="' + X(0.5) + '" y="' + (146 + Math.floor(p / 2) * 168) + '" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">graad ' + n + ': ' + naam + '</text>';
      });
      figuur = ('<svg viewBox="0 0 480 320" role="img" aria-label="vier veeltermen door dezelfde metingen: graad 1 is te stijf, graad 3 en 6 passen goed, graad 9 slingert" style="display:block;width:100%;max-width:640px;height:auto;margin:10px auto 16px">' + h + '</svg>');
    }
    add(root, tex`<div class="prose"><p>Je stelt het volgende vast.</p>
<ul><li>Bij een te lage graad is de veelterm geen goede benadering van de data. Hij benadert ook de onderliggende functie niet goed.</li>
<li>Bij stijgende graad sluit de veelterm eerst steeds beter aan bij de metingen en bij de onderliggende functie.</li>
<li>Bij de hoogste graad sluit de veelterm heel sterk aan bij de metingen, maar minder bij de onderliggende functie. Dat is overfitting.</li></ul>
<p>Verhoog je de graad nog, dan wordt het aantal coëfficiënten gelijk aan het aantal datapunten. Vanaf dan stel je in feite een interpolerende veelterm op. De conclusie is dat veeltermen van hoge graad de onderliggende functie slecht beschrijven. Dat effect heet overfitting. De meetdata worden heel goed benaderd, maar het model is geen goede benadering van de onderliggende functie. De benaderingen van graad \(3\) en \(6\) zien er allebei behoorlijk uit. Op zicht is het dus moeilijk te zeggen welke de beste is.</p>
<p>In de figuur zijn de metingen rood, de veelterm blauw en de echte functie grijs gestippeld.</p>
${figuur}
<p><b>Een klein voorbeeld met de hand.</b> De drie metingen \((0,\,0.1)\), \((1,\,1.0)\) en \((2,\,2.1)\) liggen ongeveer op de echte functie \(f(x)=x\). Vergelijk twee benaderingen. Daarna voorspel je met elk de waarde in een nieuw punt \(x=3\), waar \(f(3)=3\).</p>
<div class="scroll-x"><table class="data" aria-label="rechte en parabool vergeleken"><thead><tr><th style="text-align:left">benadering</th><th>formule</th><th>trainingsfout</th><th>in \(x=3\)</th><th>te hoog</th></tr></thead><tbody>
<tr><td style="text-align:left;font-weight:700;color:var(--accent)">rechte</td><td>\(\tfrac1{15}+x\)</td><td>\(\tfrac1{150}\)</td><td>\(3.07\)</td><td><b>\(0.07\)</b></td></tr>
<tr><td style="text-align:left;font-weight:700;color:var(--warm)">parabool</td><td>\(0.1+0.8x+0.1x^2\)</td><td>\(0\)</td><td>\(3.4\)</td><td><b>\(0.4\)</b></td></tr></tbody></table></div>${rechteParabool()}
<p>De parabool gaat door alle drie de punten en past dus beter bij de metingen. Toch voorspelt ze slechter: ze heeft de meetfouten mee nagebouwd.</p>
<h2>Detecteren van overfitting, de generalisatiefout</h2>
<p>In het voorbeeld zag je de overfitting met het blote oog. In het algemeen lukt dat niet, om drie voor de hand liggende redenen.</p>
<ul><li>Je moet de onderliggende functie kunnen evalueren in veel meer punten dan die je gebruikte voor de benadering. Dat kan zeker niet altijd. En kan het wel, dan neem je die extra data misschien beter mee in de benadering.</li>
<li>Je moet de benadering kunnen tekenen. In hogere dimensies kan dat niet.</li>
<li>Zo een visuele controle kan je niet aan de computer overlaten. Je kan ze dus niet automatiseren.</li></ul>
<p>Een voorbeeld maakt dat duidelijk. Neem als data een aantal foto's, elk voorgesteld als een rij pixels. Een foto is dus een lange vector \(x\in\mathbb R^D\), met \(D\) de dimensie. Je zoekt een functie \(\mathbb R^D\to\mathbb R\), \(x\mapsto y=f(x)\). Die beeldt elke foto af op een getal tussen \(0\) en \(1\), de kans dat er een kat op de foto staat. Als data heb je foto's \(x_i\) met \(f_i=1\) als een mens er een kat op zag, en \(f_i=0\) anders. Zo een functie kan je niet makkelijk evalueren en ook niet tekenen.</p>
${katFiguur()}
<p>Om te automatiseren zonder te kijken, heb je een criterium nodig dat je kan berekenen. Het moet meten hoe groot de fout op de onderliggende functie is. Daarvoor heb je onvermijdelijk extra functie-evaluaties nodig. Het is net de fout in die extra punten die je wil kennen. Benadert een functie de data goed in punten die je niet gebruikte, dan zeg je dat de benadering goed veralgemeent of generaliseert. Je meet dat opnieuw met een kleinste-kwadratencriterium, maar nu met data die je niet gebruikte voor de benadering.</p>
<p>Je stelde de benadering op met datapunten \((x_i,f_i)_{i=1}^N\). Zoals in machine learning noem je die voortaan de trainingsdata. Om te zien of de benadering goed generaliseert, neem je een tweede dataset \((\tilde x_i,\tilde f_i)_{i=1}^{\tilde N}\), de testdata. De fout die je met kleinste kwadraten minimaliseert,</p>
$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.5}$$
<p>heet de trainingsfout. De fout op de testdata,</p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2, \tag{7.6}$$
<p>heet de generalisatiefout. Vanaf wanneer is er sprake van overfitting? Dit weet je al.</p>
<ul><li>Verhoog je de graad, dan daalt de trainingsfout monotoon. Dat volgt uit de eigenschappen van beste benaderingen in groeiende deelruimtes. Een veelterm van graad \(n\) is ook een veelterm van graad \(n+1\). De beste benadering van graad \(n+1\) is dus minstens even goed.</li>
<li>Verhoog je de graad, dan verwacht je dat de generalisatiefout op een bepaald moment weer begint te stijgen.</li></ul>
<p>Het lijkt dan redelijk om de benadering te nemen met de kleinste generalisatiefout. Bekijk dat voor het voorbeeld van hierboven. Je berekent de beste veeltermbenadering tot en met graad \(n=10\). Als testdata neem je \(\tilde N=11\) willekeurige punten in \([0,1]\), met ruis zoals bij de trainingsdata. Figuur 7.2 van de cursus toont dat de testfout vanaf graad \(n=6\) weer stijgt, terwijl de trainingsfout monotoon blijft dalen.</p>
${foutFiguur()}
<p>Opnieuw een klein voorbeeld. Neem als training \((0,0)\), \((1,1)\), \((2,1)\) en als test \((3,2)\), met alle gewichten 1.</p>
<div class="scroll-x"><table class="data" aria-label="trainings- en testfout per graad"><thead><tr><th style="text-align:left;font-family:inherit">graad</th><th>model</th><th>\(E_{\text{training}}\)</th><th>\(E_{\text{test}}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">0</td><td>\(\tfrac23\)</td><td>\(\tfrac23\)</td><td>\(\tfrac{16}9\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(\tfrac16+\tfrac12x\)</td><td>\(\tfrac16\)</td><td>\(\tfrac19\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>\(\tfrac32x-\tfrac12x^2\)</td><td>\(0\)</td><td>\(4\)</td></tr></tbody></table></div>
${drieModellenFiguur()}
<p>De trainingsfout daalt monotoon. De testfout is het kleinst bij graad 1. De parabool interpoleert en voorspelt in \(x=3\) de waarde \(0\) in plaats van \(2\).</p>
<h3>Opmerking 7.1, bias-variance trade-off</h3>
<p>De kleinste-kwadratenfout bij training is een deterministische grootheid. Het gaat om het verschil tussen de benadering en de meting in de meetpunten. Daarom noemt men de trainingsfout soms een vertekening (Engels bias). De generalisatiefout bereken je met testdata in willekeurig gekozen extra meetpunten. Ze is dus een toevalsvariabele, een steekproef (Engels sample) uit een verdeling van mogelijke generalisatiefouten. Bij overfitting kan je hevige schommelingen verwachten in de generalisatiefout als functie van het meetpunt. De grootheid \(E_{\text{test}}\) meet dan ook de variantie van die generalisatiefouten. Daarom noemt men de keuze van de graad in machine learning vaak de bias-variance trade-off.</p>
<h3>Opmerking 7.2, alternatieven voor validatie</h3>
<p>Veel testdata maken voelt wat als verspilling. Hetzelfde geldt als je niet alle beschikbare data voor training gebruikt. Er is dan ook veel onderzoek gedaan naar andere manieren, en dat loopt nog. Eén manier is leave-one-out-kruisvalidatie. Je stelt meerdere benaderingen op, en laat telkens één datapunt weg. Dan kijk je hoe goed die benaderingen het weggelaten punt voorspellen. Dit principe wiskundig in detail uitwerken gaat te ver voor de cursus.</p>
<p>Met de drie trainingspunten van hierboven gaat dat zo. Een constante zonder \((0,0)\) is \(1\), fout \(1\). Zonder \((1,1)\) is ze \(\tfrac12\), fout \(\tfrac12\). Zonder \((2,1)\) is ze \(\tfrac12\), fout \(\tfrac12\). De som van de kwadraten is \(\tfrac32\). Een rechte geeft fouten \(1\), \(\tfrac12\) en \(1\), samen \(\tfrac94\). Leave-one-out verkiest hier dus de constante. Het testpunt \((3,2)\) verkoos de rechte. Met zo weinig punten hangt het oordeel sterk af van welke punten je test.</p></div>`);
    ui.quiz(root, { q: 'Je verhoogt de graad van een KK-veelterm van 4 naar 5 (zelfde data). Wat weet je zeker?',
      opts: ['De testfout daalt', 'De trainingsfout stijgt niet', 'Beide fouten dalen', 'De trainingsfout wordt nul'], correct: 1,
      why: 'De veeltermen van graad 4 zitten in die van graad 5, dus de beste benadering van graad 5 is minstens even goed op de trainingsdata. Over de testfout weet je niets zonder te meten.' });
  },
});
