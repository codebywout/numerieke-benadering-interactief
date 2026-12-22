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

/* drie trainingspunten en een testpunt: per graad een paneel, met de fout in het testpunt */
function drieModellenFiguur() {
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  let h = '';
  [[() => 2 / 3, 'graad 0', 2 / 3], [x => 1 / 6 + x / 2, 'graad 1', 5 / 3], [x => 1.5 * x - 0.5 * x * x, 'graad 2', 0]]
    .forEach(([g, naam, eind], p) => {
      const X = x => 14 + p * 162 + x * 40, Y = v => 150 - v * 55;
      h += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(3) + '" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:2"/>'
        + '<line x1="' + X(3) + '" y1="' + Y(2) + '" x2="' + X(3) + '" y2="' + Y(eind) + '" style="stroke:var(--warm);stroke-width:3"/>'
        + '<polyline points="' + linspace(0, 3, 61).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:3"/>'
        + [[0, 0], [1, 1], [2, 1]].map(([x, y]) => '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5" style="fill:var(--hot)"/>').join('')
        + '<circle cx="' + X(3) + '" cy="' + Y(2) + '" r="5" style="fill:var(--surface);stroke:var(--hot);stroke-width:2.5"/>'
        + tekst(X(1.5), 18, naam, 'currentColor');
    });
  return '<svg viewBox="0 0 480 160" role="img" aria-label="drie modellen door drie trainingspunten met de fout in het testpunt: klein bij graad 1, groot bij graad 0 en 2" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

lessons.push({
  id: 'h7-overfitting', title: 'Overfitting en generalisatiefout',
  lead: 'Wanneer is een benadering te goed? Als ze de meetfouten mee nabouwt. Dat zie je niet aan de fout op de gebruikte data, wel aan de fout op nieuwe testdata.',
  build(root) {
    add(root, tex`<div class="prose">
<h2>Inleiding en motivatie</h2>
<p>Tot nu koos je telkens een deelruimte, en zocht je daarin het element dat het dichtst bij een functie \(f(x)\) of bij meetpunten \((x_i,f_i)_{i=1}^N\) ligt. Met een scalair product geeft het normaalstelsel de oplossing: de fout staat loodrecht op de deelruimte.</p>
<p>Voor meetpunten met gewichten \(w_i\), gekozen volgens de nauwkeurigheid van de metingen (hoofdstuk 6), is het scalair product</p>$$(f,g)=\sum_{i=1}^Nw_if_ig_i. \tag{7.1}$$
<p>Je zoekt dan een benadering</p>
$$y_n=\sum_{k=0}^nc_k\,\varphi_k(x), \tag{7.2}$$
<p>waarbij de coëfficiënten \(c=[c_0\ \ldots\ c_n]^T\) de kostfunctie</p>
$$E(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.3}$$
<p>minimaliseren. De beste coëfficiënten</p>
$$c^*=\arg\min_cE(c) \tag{7.4}$$
<p>volgen uit het normaalstelsel.</p>
<p>Eén vraag bleef open: <b>welke deelruimte neem je?</b> De graad van de veelterm of de ligging van de knopen lag altijd vast. Met <b>regularisatie</b> kan je die keuze omzeilen.</p><h2>Het probleem van overfitting</h2>
<p>Neem data \(f_i=f(x_i)+\eta_i\), met \(\eta_i\) een normaal verdeelde meetfout met gemiddelde \(0\) en standaardafwijking \(\sigma\). Je zoekt \(f\) terug met kleinste kwadraten. Om te zien wat er misloopt, nemen we een \(f\) die we kennen.</p><h3>Benadering van ruizige data door veeltermen</h3>
<ul><li><b>De functie:</b> \(f(x)=\sin(2\pi x)\) op \([0,1]\).</li>
<li><b>De data:</b> \(N=11\) metingen in \(x_i=i\Delta x\) met \(\Delta x=10^{-1}\) en ruis \(\sigma=10^{-1}\). (De cursus schrijft \(i=0,\ldots,N\), maar voor 11 punten loopt \(i\) van \(0\) tot \(10\).)</li>
<li><b>De benaderingen:</b> veeltermen van verschillende graad.</li></ul>
<p>In de figuur zijn de metingen rood, de veelterm blauw en de echte functie grijs gestippeld.</p></div>`);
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
    add(root, tex`<div class="prose">${figuur}
<ul><li><b>Te lage graad:</b> de veelterm past niet bij de data en niet bij de functie.</li>
<li><b>Stijgende graad:</b> hij sluit eerst steeds beter aan bij allebei.</li>
<li><b>Hoogste graad:</b> hij sluit heel sterk aan bij de metingen, maar minder bij de functie. Dat is <b>overfitting</b>.</li></ul>
<p>Zijn er evenveel coëfficiënten als datapunten, dan heb je een interpolerende veelterm. De graden \(3\) en \(6\) zien er allebei behoorlijk uit. Op zicht is het moeilijk te zeggen welke de beste is.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Drie metingen, \((0,\,0.1)\), \((1,\,1.0)\) en \((2,\,2.1)\), ongeveer op \(f(x)=x\). Vergelijk een rechte en een parabool, en voorspel daarna de waarde in \(x=3\). Daar is \(f(3)=3\).</p><div class="scroll-x"><table class="data" aria-label="rechte en parabool vergeleken"><thead><tr><th style="text-align:left">benadering</th><th>formule</th><th>trainingsfout</th><th>in \(x=3\)</th><th>te hoog</th></tr></thead><tbody>
<tr><td style="text-align:left;font-weight:700;color:var(--accent)">rechte</td><td>\(\tfrac1{15}+x\)</td><td>\(\tfrac1{150}\)</td><td>\(3.07\)</td><td><b>\(0.07\)</b></td></tr>
<tr><td style="text-align:left;font-weight:700;color:var(--warm)">parabool</td><td>\(0.1+0.8x+0.1x^2\)</td><td>\(0\)</td><td>\(3.4\)</td><td><b>\(0.4\)</b></td></tr></tbody></table></div>${rechteParabool()}
<p><b>Besluit.</b> De parabool past beter bij de metingen, maar voorspelt slechter. Ze heeft de meetfouten mee nagebouwd.</p></div><div class="prose"><h2>Detecteren van overfitting, de generalisatiefout</h2>
<p>Kijken met het blote oog lukt meestal niet.</p>
<ul><li>Je moet de functie kennen in veel meer punten dan die je gebruikte. Heb je die, dan neem je ze misschien beter mee in de benadering.</li>
<li>In hogere dimensies kan je niet tekenen.</li>
<li>Je kan het niet automatiseren.</li></ul>
<p>Neem bijvoorbeeld foto's. Een foto is een lange vector \(x\in\mathbb R^D\) van pixels. Je zoekt \(f:\mathbb R^D\to\mathbb R\), de kans dat er een kat op staat. De data zijn foto's \(x_i\) met \(f_i=1\) als een mens er een kat op zag, en anders \(f_i=0\). Zo'n functie kan je niet makkelijk evalueren of tekenen.</p>${katFiguur()}
<p>Je hebt dus een getal nodig dat zegt hoe goed de benadering <b>generaliseert</b>: hoe goed ze is in punten die je niet gebruikte. Daarvoor heb je twee datasets.</p>
<ul><li><b>Trainingsdata</b> \((x_i,f_i)_{i=1}^N\), waarmee je de benadering opstelt.</li>
<li><b>Testdata</b> \((\tilde x_i,\tilde f_i)_{i=1}^{\tilde N}\), die je enkel gebruikt om te controleren.</li></ul>
<p>De fout op de trainingsdata,</p>$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.5}$$
<p>heet de <b>trainingsfout</b>. De fout op de testdata,</p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2, \tag{7.6}$$
<p>heet de <b>generalisatiefout</b>. Wat gebeurt er als je de graad verhoogt?</p>
<ul><li><b>De trainingsfout daalt monotoon.</b> Een veelterm van graad \(n\) is ook een veelterm van graad \(n+1\), dus de beste van graad \(n+1\) is minstens even goed.</li>
<li><b>De generalisatiefout begint op een bepaald moment weer te stijgen.</b></li></ul>
<p>Neem dus de graad met de kleinste generalisatiefout. Voor het voorbeeld met de sinus gaan we tot graad \(n=10\), met \(\tilde N=11\) willekeurige testpunten in \([0,1]\) met dezelfde ruis. In Figuur 7.2 van de cursus stijgt de testfout weer vanaf graad \(n=6\).</p>${foutFiguur()}
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Training \((0,0)\), \((1,1)\), \((2,1)\) en test \((3,2)\), met alle gewichten 1. Welke graad kies je?</p><div class="scroll-x"><table class="data" aria-label="trainings- en testfout per graad"><thead><tr><th style="text-align:left;font-family:inherit">graad</th><th>model</th><th>\(E_{\text{training}}\)</th><th>\(E_{\text{test}}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">0</td><td>\(\tfrac23\)</td><td>\(\tfrac23\)</td><td>\(\tfrac{16}9\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(\tfrac16+\tfrac12x\)</td><td>\(\tfrac16\)</td><td>\(\tfrac19\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>\(\tfrac32x-\tfrac12x^2\)</td><td>\(0\)</td><td>\(4\)</td></tr></tbody></table></div>
${drieModellenFiguur()}
<p><b>Besluit.</b> Graad 1, want daar is de testfout het kleinst. De trainingsfout daalt wel verder, maar de parabool voorspelt in \(x=3\) de waarde \(0\) in plaats van \(2\).</p></div><div class="prose"><h3>Opmerking 7.1, bias-variance trade-off</h3>
<ul><li><b>Bias.</b> De trainingsfout is deterministisch: het verschil tussen benadering en meting in de meetpunten. Men noemt ze soms een vertekening (Engels bias).</li>
<li><b>Variance.</b> De generalisatiefout bereken je in willekeurig gekozen testpunten. Ze is dus een toevalsvariabele, een steekproef (Engels sample) uit de mogelijke generalisatiefouten. Bij overfitting schommelt die fout hevig van punt tot punt, en \(E_{\text{test}}\) meet dan ook die variantie.</li></ul>
<p>In machine learning heet de keuze van de graad daarom vaak de <b>bias-variance trade-off</b>.</p><h3>Opmerking 7.2, alternatieven voor validatie</h3>
<p>Testdata apart houden voelt als verspilling. Een alternatief is <b>leave-one-out-kruisvalidatie</b>. Je stelt meerdere benaderingen op en laat telkens één datapunt weg. Dan kijk je hoe goed ze het weggelaten punt voorspellen. De wiskundige uitwerking gaat te ver voor de cursus.</p></div>`);
    ui.quiz(root, { q: 'Je verhoogt de graad van een KK-veelterm van 4 naar 5 (zelfde data). Wat weet je zeker?',
      opts: ['De testfout daalt', 'De trainingsfout stijgt niet', 'Beide fouten dalen', 'De trainingsfout wordt nul'], correct: 1,
      why: 'De veeltermen van graad 4 zitten in die van graad 5, dus de beste benadering van graad 5 is minstens even goed op de trainingsdata. Over de testfout weet je niets zonder te meten.' });
  },
});
