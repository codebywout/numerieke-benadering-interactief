/* =====================================================================
   Hoofdstuk 10 · stap 2: Exponentiëlen en de log-truc (Opmerking 10.1, Opmerking 10.2)
   ===================================================================== */

/* data (0,4), (1,2), (2,1/2); voor elke lambda is de beste a een lineair KK-probleem */
const H10_EXP = (() => {
  const t = [0, 1, 2],
    y = [4, 2, 0.5];
  const aOf = (l) => {
    const e = t.map((s) => Math.exp(-l * s));
    return (
      e.reduce((u, v, i) => u + v * y[i], 0) / e.reduce((u, v) => u + v * v, 0)
    );
  };
  const sse = (a, l) =>
    t.reduce((u, s, i) => u + (y[i] - a * Math.exp(-l * s)) ** 2, 0);
  const curve = [];
  for (let l = 0.2; l <= 2.0001; l += 0.005) curve.push([l, sse(aOf(l), l)]);
  const lLog = 1.5 * Math.log(2),
    aLog = 4 * 2 ** (1 / 6),
    lKK = 0.8307,
    aKK = aOf(lKK);
  const kromme = (A, L) => {
    const p = [];
    for (let s = 0; s <= 2.5; s += 0.02) p.push([s, A * Math.exp(-L * s)]);
    return p;
  };
  return { t, y, curve, lLog, aLog, lKK, aKK, sse, kromme };
})();

lessons.push({
  id: "h10-exponentieel",
  title: "Exponentiële modellen en de log-truc",
  lead: "Met een logaritme wordt een exponentieel model lineair. Dat rekent makkelijk, maar je lost dan een ander probleem op. De oplossing is meestal niet de kleinste-kwadratenoplossing.",
  build(root) {
    const E = H10_EXP;
    const staven = (f) =>
      [4, 2, 1].map((v, i) => ({ pts: [[i, f(v - 0.5)], [i, f(v + 0.5)]], color: "var(--hot)", width: 4 }))
        .concat([{ pts: [4, 2, 1].map((v, i) => [i, f(v)]), noLine: true, marker: true, r: 5 }]);
    add(
      root,
      tex`<div class="prose"><h2>De log-truc</h2>
<p>Neem een model met één dalende exponentiële, met \(a\) en \(\lambda\) onbekend.</p>$$y(t)=a\,e^{-\lambda t} \tag{10.4}$$
<p>\(\lambda\) staat in de exponent, dus dit is niet-lineair. Neem nu links en rechts de logaritme:</p>$$\log y=\log a-\lambda t . \tag{10.5}$$
<p>Dat is een rechte in \(t\), met startwaarde \(\log a\) en helling \(-\lambda\). Het model is nu lineair in de onbekenden \(\log a\) en \(\lambda\).</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [0, 2.5], y: [0, 5], xlabel: "t", ylabel: "y", height: 200, aria: "de punten 4, 2 en 1 liggen op een dalende exponentiële",
        series: [
          { pts: E.kromme(4, Math.log(2)), color: "var(--accent)" },
          { pts: [[0, 4], [1, 2], [2, 1]], noLine: true, marker: true, r: 5 },
        ],
      })}</div><div>${ui.plot({
        x: [0, 2.5], y: [-1, 2], xlabel: "t", ylabel: "ln y", height: 200, aria: "na de logaritme liggen dezelfde punten op een rechte",
        series: [
          { pts: [[0, Math.log(4)], [2.5, -0.5 * Math.log(2)]], color: "var(--accent)" },
          { pts: [[0, Math.log(4)], [1, Math.log(2)], [2, 0]], noLine: true, marker: true, r: 5 },
        ],
      })}</div></div></figure>
<p>Het lijkt dus slim om de punten \((t_i,\log y_i)\) te nemen en daar een rechte door te trekken met lineaire kleinste kwadraten. Dat noemen we hier de <b>log-fit</b>.</p>
<h2>Opmerking 10.1, waarom dat vaak geen goed idee is</h2>
<p>De logaritme vervormt de meetfouten. Stel dat elke meting er hoogstens \(0.5\) naast zit:</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [-0.3, 2.3], y: [0, 5], xlabel: "t", ylabel: "y", height: 200, aria: "op y zijn de drie foutbalken even lang", series: staven((v) => v),
      })}</div><div>${ui.plot({
        x: [-0.3, 2.3], y: [-1, 2], xlabel: "t", ylabel: "ln y", height: 200, aria: "op ln y is de foutbalk bij de kleinste y veel langer", series: staven(Math.log),
      })}</div></div><figcaption>Rood: waar de meting kan liggen. Links op \(y\), rechts op \(\ln y\).</figcaption></figure>
<p>Op \(y\) zijn de balken even lang, op \(\ln y\) niet meer. Meet je \(0.5\) te weinig, dan is de fout op \(\ln y\) maar \(-0.13\) bij \(y=4\), en \(-0.69\) bij \(y=1\). Voor een kleine fout \(\delta\) geldt:</p>
$$\ln(y+\delta)-\ln y\approx\frac\delta y$$
<p>Kleine \(y\) geeft dus een grote fout. Maar kleinste kwadraten veronderstelt dat alle fouten ongeveer even groot zijn. Daardoor <b>let de log-fit te veel op de punten met kleine \(y\)</b>.</p>
<h2>Een rekenvoorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(y=a\,e^{-\lambda t}\) en de punten \((0,4)\), \((1,2)\) en \((2,\tfrac12)\). De laatste meting is fout: ze had \(1\) moeten zijn. Dan was \(a=4\) en \(\lambda=\ln2\approx0.693\).</p>
<h4>1. Neem de logaritme van elke \(y_i\)</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>\(t_i\)</th><th>\(y_i\)</th><th>\(\ln y_i\)</th></tr></thead><tbody>
<tr><td>\(0\)</td><td>\(4\)</td><td>\(1.386\)</td></tr>
<tr><td>\(1\)</td><td>\(2\)</td><td>\(0.693\)</td></tr>
<tr><td>\(2\)</td><td>\(0.5\)</td><td>\(-0.693\)</td></tr></tbody></table></div>
<h4>2. Trek een rechte door de punten \((t_i,\ln y_i)\)</h4>
<p>De rechte is \(\ln y=c+mt\), met \(c=\ln a\) en \(m=-\lambda\). In matrixvorm:</p>$$\underbrace{\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}}_{A}\begin{bmatrix}c\\m\end{bmatrix}\approx\begin{bmatrix}1.386\\0.693\\-0.693\end{bmatrix}$$
<p>Links vermenigvuldigen met \(A^T\) geeft het normaalstelsel:</p>$$\begin{aligned}3c+3m&=1.386\\3c+5m&=-0.693\end{aligned}$$
<p>Trek de eerste vergelijking van de tweede af: \(2m=-2.079\), dus \(m=-1.040\). Uit de eerste volgt dan \(c=1.502\).</p>
<h4>3. Keer terug naar \(a\) en \(\lambda\)</h4>
$$\lambda=-m=1.040,\qquad a=e^c=e^{1.502}\approx4.49$$
<h4>4. Vergelijk met de echte kleinste kwadraten</h4>
<p>Die minimaliseert \(\sum_i(y_i-a\,e^{-\lambda t_i})^2\) rechtstreeks, met een iteratieve methode uit hoofdstuk 11.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">methode</th><th>\(\lambda\)</th><th>\(a\)</th><th>kwadratensom op \(y\)</th></tr></thead><tbody>
<tr><td style="text-align:left">log-fit</td><td>\(1.040\)</td><td>\(4.49\)</td><td>\(0.414\)</td></tr>
<tr><td style="text-align:left">kleinste kwadraten</td><td>\(0.831\)</td><td>\(4.05\)</td><td>\(\mathbf{0.130}\)</td></tr></tbody></table></div><figure class="fig-plot">${ui.plot({
        x: [0, 2.5], y: [0, 5], xlabel: "t", ylabel: "y", height: 230, aria: "de log-fit gaat bijna door het laatste punt maar mist de eerste twee",
        series: [
          { pts: E.kromme(E.aLog, E.lLog), color: "var(--muted)", dash: "5 4", label: "log-fit" },
          { pts: E.kromme(E.aKK, E.lKK), color: "var(--warm)", label: "kleinste kwadraten" },
          { pts: E.t.map((s, i) => [s, E.y[i]]), noLine: true, marker: true, r: 5, label: "data" },
        ],
      })}<figcaption>De log-fit gaat bijna door het laatste punt, en mist daardoor de twee andere.</figcaption></figure>
<p><b>Besluit.</b> De log-fit volgt vooral het kleinste punt, net het punt met de fout. Haar kwadratensom is ruim drie keer zo groot, en haar \(\lambda\) ligt verder van de echte \(0.693\).</p></div><div class="prose">
<h2>Wanneer is de log-fit wel nuttig?</h2>
<p>In twee gevallen, als alle \(y_i\) positief zijn (anders bestaat \(\ln y_i\) niet).</p>
<p><b>1. Als startwaarde.</b> De echte kleinste kwadraten zoek je met een iteratieve methode, en die moet ergens beginnen. In het voorbeeld start je dan bij \(\lambda=1.040\) en \(a=4.49\). Dat ligt al dicht bij de oplossing \(0.831\) en \(4.05\).</p>
<p><b>2. Als de fout een vast percentage van \(y\) is.</b> Meet je bijvoorbeeld telkens \(5\%\) te veel, dan is</p>
$$\ln(1.05\,y)-\ln y=\ln1.05\approx0.049 .$$
<p>De \(y\) valt weg. Op \(\ln y\) zijn alle fouten dan even groot, en dat is precies wat kleinste kwadraten veronderstelt.</p></div>`,
    );
    add(
      root,
      P(tex`<p>Op \(\ln y\) wordt een fout ongeveer gedeeld door \(y_i\). Vermenigvuldig ze dus opnieuw met \(y_i\), dan krijg je ongeveer de fout op \(y\) terug. In het kwadraat wordt dat een gewicht \(y_i^2\):</p>
$$\min_{c,m}\ \sum_i y_i^2\,\big(\ln y_i-(c+m\,t_i)\big)^2$$
<p>Dat zijn gewogen kleinste kwadraten, nog altijd een lineair probleem. In het voorbeeld zijn de gewichten \(16\), \(4\) en \(0.25\). Het foute kleine punt telt dus bijna niet meer mee.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">methode</th><th>\(\lambda\)</th><th>\(a\)</th><th>kwadratensom op \(y\)</th></tr></thead><tbody>
<tr><td style="text-align:left">log-fit</td><td>\(1.040\)</td><td>\(4.49\)</td><td>\(0.414\)</td></tr>
<tr><td style="text-align:left">log-fit met gewichten</td><td>\(0.770\)</td><td>\(4.03\)</td><td>\(0.152\)</td></tr>
<tr><td style="text-align:left">kleinste kwadraten</td><td>\(0.831\)</td><td>\(4.05\)</td><td>\(0.130\)</td></tr></tbody></table></div>
<p>Zonder iteratieve methode kom je zo al dicht bij het minimum.</p>`, "Verdieping: de log-fit verbeteren met gewichten"),
    );
    add(
      root,
      tex`<div class="prose"><h2>Opmerking 10.2, principal component analysis</h2>
<p>Principal component analysis (PCA) zit tussen lineair en niet-lineair in. Ze werkt in twee stappen.</p>
<ol>
<li><b>Lineair.</b> Zoek de beste benadering in een deelruimte met veel dimensies.</li>
<li><b>Niet-lineair.</b> Hou enkel de termen met de grootste coëfficiënten.</li>
</ol>
<p>Stap 2 is niet lineair, omdat de data zelf bepalen welke termen blijven. Meer hierover in hoofdstuk 12.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom geeft de log-fit van \\(y=a\\,e^{-\\lambda t}\\) in het algemeen niet de kleinste-kwadratenoplossing?",
      opts: [
        "Omdat de logaritme van een negatief getal niet bestaat.",
        "Omdat je dan de fouten op \\(\\log y\\) minimaliseert, waardoor kleine \\(y\\)-waarden zwaarder wegen.",
        "Omdat het normaalstelsel van de log-fit singulier is.",
      ],
      correct: 1,
      why: "Een fout \\(\\Delta y\\) wordt na de logaritme ongeveer \\(\\Delta y/y\\). De log-fit minimaliseert dus relatieve fouten, de echte kleinste kwadraten absolute fouten.",
    });
  },
});
