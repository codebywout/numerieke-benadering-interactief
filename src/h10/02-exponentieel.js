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
  /* beide fits voor de punten (0,4), (1,2), (2,q) */
  const logFit = (q) => {
    const L = [Math.log(4), Math.log(2), Math.log(q)], m = (L[2] - L[0]) / 2;
    return { l: -m, a: Math.exp((L[0] + L[1] + L[2]) / 3 - m) };
  };
  const kkFit = (q) => {
    const Y = [4, 2, q];
    let b = { F: Infinity };
    for (let l = 0; l <= 2.0001; l += 0.002) {
      const e = t.map((s) => Math.exp(-l * s));
      const a = e.reduce((u, v, i) => u + v * Y[i], 0) / e.reduce((u, v) => u + v * v, 0);
      const F = Y.reduce((u, v, i) => u + (v - a * e[i]) ** 2, 0);
      if (F < b.F) b = { l, a, F };
    }
    return b;
  };
  return { t, y, curve, lLog, aLog, lKK, aKK, sse, kromme, logFit, kkFit };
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
      })}</div></div><figcaption>De punten \((0,4)\), \((1,2)\) en \((2,1)\) liggen op \(4\,e^{-\ln(2)\,t}\). Na de logaritme liggen ze op een rechte.</figcaption></figure>
<p>Het lijkt dus slim om de punten \((t_i,\log y_i)\) te nemen en daar een rechte door te trekken met lineaire kleinste kwadraten. Dat noemen we hier de <b>log-fit</b>.</p>
<h2>Opmerking 10.1, waarom dat vaak geen goed idee is</h2>
<p>Zonder meetfouten vind je zo de juiste \(a\) en \(\lambda\). Maar metingen hebben fouten, en de logaritme vervormt die. Stel dat elke meting er hoogstens \(0.5\) naast zit.</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [-0.3, 2.3], y: [0, 5], xlabel: "t", ylabel: "y", height: 200, aria: "op y zijn de drie foutbalken even lang", series: staven((v) => v),
      })}</div><div>${ui.plot({
        x: [-0.3, 2.3], y: [-1, 2], xlabel: "t", ylabel: "ln y", height: 200, aria: "op ln y is de foutbalk bij de kleinste y veel langer", series: staven(Math.log),
      })}</div></div><figcaption>Rood: waar de meting kan liggen. Links zijn de drie balken even lang. Rechts is de balk bij de kleine \(y\) veel langer.</figcaption></figure>
<p>Meet je telkens \(0.5\) te weinig, dan wordt de fout op \(\ln y\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>echte \(y\)</th><th>gemeten</th><th>fout op \(y\)</th><th>fout op \(\ln y\)</th></tr></thead><tbody>
<tr><td>\(4\)</td><td>\(3.5\)</td><td>\(-0.5\)</td><td>\(-0.13\)</td></tr>
<tr><td>\(2\)</td><td>\(1.5\)</td><td>\(-0.5\)</td><td>\(-0.29\)</td></tr>
<tr><td>\(1\)</td><td>\(0.5\)</td><td>\(-0.5\)</td><td>\(-0.69\)</td></tr></tbody></table></div>
<p>In het algemeen geldt voor een kleine fout \(\delta\), omdat de afgeleide van \(\ln y\) gelijk is aan \(1/y\):</p>
$$\ln(y+\delta)-\ln y\approx\frac\delta y.$$
<p>Hoe kleiner \(y\), hoe groter de fout wordt. Gewone kleinste kwadraten veronderstelt net dat alle fouten ongeveer even groot zijn. De log-fit doet dus te veel moeite voor de punten met kleine \(y\).</p>
<h2>Een rekenvoorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(y=a\,e^{-\lambda t}\) en de punten \((0,4)\), \((1,2)\) en \((2,\tfrac12)\). Het zijn de punten van hierboven, maar de laatste meting is \(0.5\) te laag. Zonder die fout was \(a=4\) en \(\lambda=\ln2\approx0.693\).</p>
<h4>1. De log-fit</h4>
<p>Noem \(c=\ln a\). Je wil \(c-\lambda t_i\approx\ln y_i\) in elk punt. De eerste kolom hoort bij \(c\), de tweede (met de \(t_i\)) bij \(-\lambda\).</p>$$\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}\approx\begin{bmatrix}\ln4\\\ln2\\\ln\tfrac12\end{bmatrix}=\begin{bmatrix}2\ln2\\\ln2\\-\ln2\end{bmatrix}$$
<p>Vermenigvuldig links met \(A^T\). Dat geeft het normaalstelsel:</p>$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}=\begin{bmatrix}2\ln2\\-\ln2\end{bmatrix}$$
<p>Trek de eerste vergelijking van de tweede af: \(-2\lambda=-3\ln2\), dus \(\lambda=\tfrac32\ln2\approx1.040\). Invullen in de eerste geeft \(c=\tfrac{13}6\ln2\approx1.502\), dus \(a=e^c\approx4.49\).</p>
<h4>2. De kleinste-kwadratenoplossing</h4>
<p>Minimaliseer nu rechtstreeks \(\sum_i(y_i-a\,e^{-\lambda t_i})^2\). Dat is niet-lineair, dus het vraagt een iteratieve methode uit hoofdstuk 11. Je vindt \(\lambda\approx0.831\) en \(a\approx4.05\).</p>
<h4>3. Vergelijk</h4><figure class="fig-plot">${ui.plot({
        x: [0, 2.5], y: [0, 5], xlabel: "t", ylabel: "y", height: 230, aria: "de log-fit gaat bijna door het laatste punt maar mist de eerste twee",
        series: [
          { pts: E.kromme(E.aLog, E.lLog), color: "var(--muted)", dash: "5 4", label: "log-fit" },
          { pts: E.kromme(E.aKK, E.lKK), color: "var(--warm)", label: "kleinste kwadraten" },
          { pts: E.t.map((s, i) => [s, E.y[i]]), noLine: true, marker: true, r: 5, label: "data" },
        ],
      })}<figcaption>De log-fit gaat bijna door het laatste punt, en mist daardoor de twee andere.</figcaption></figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">methode</th><th>\(y\) bij \(t=0,1,2\)</th><th>som \(y\)</th><th>som \(\ln y\)</th></tr></thead><tbody>
<tr><td style="text-align:left">data</td><td>\(4,\ 2,\ 0.5\)</td><td></td><td></td></tr>
<tr><td style="text-align:left">log-fit</td><td>\(4.49,\ 1.59,\ 0.56\)</td><td>\(0.414\)</td><td>\(\mathbf{0.080}\)</td></tr>
<tr><td style="text-align:left">kleinste kwadraten</td><td>\(4.05,\ 1.77,\ 0.77\)</td><td>\(\mathbf{0.130}\)</td><td>\(0.201\)</td></tr></tbody></table></div>
<p>De laatste kolommen geven de kwadratensom van de fouten op \(y\) en op \(\ln y\). Elke methode wint op haar eigen maatstaf. Maar je wou \(y\) benaderen, niet \(\ln y\).</p>
<p><b>Besluit.</b> De log-fit is niet de kleinste-kwadratenoplossing van de oorspronkelijke data. Hier ligt haar \(\lambda=1.040\) ook verder van de echte \(0.693\) dan \(0.831\).</p></div><div class="prose">
<h2>Wanneer is de log-fit wel nuttig?</h2>
<ul>
<li><b>Als startwaarde.</b> Een iteratieve methode heeft een goede start nodig (vorige les). De log-fit geeft er snel een.</li>
<li><b>Als de fouten evenredig zijn met \(y\),</b> bijvoorbeeld telkens \(5\%\). Dan is \(\delta/y\) overal ongeveer even groot, en past de log-fit net wel.</li>
</ul>
<p>Alle \(y_i\) moeten dan wel positief zijn, anders bestaat de logaritme niet.</p></div>`,
    );
    add(
      root,
      P(tex`<p>De log-fit minimaliseert ongeveer \(\sum_i\big(\tfrac{y_i-y(t_i)}{y_i}\big)^2\). De deling door \(y_i\) kan je ongedaan maken met gewichten \(w_i=y_i^2\), zoals bij gewogen kleinste kwadraten:</p>
$$\min_{c,\lambda}\ \sum_i y_i^2\,\big(\ln y_i-(c-\lambda t_i)\big)^2$$
<p>Dit blijft een lineair probleem. Voor het voorbeeld vind je \(\lambda\approx0.770\) en \(a\approx4.03\), met kwadratensom \(0.152\) op \(y\). Dat is bijna zo goed als het minimum \(0.130\), en veel beter dan de \(0.414\) van de gewone log-fit.</p>`, "Verdieping: de log-fit verbeteren met gewichten"),
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, één klein punt verschuiven</h2>
<p><b>De vraag.</b> Hoeveel invloed heeft een fout op het kleinste punt op elke methode?</p>
<p><b>Wat je ziet.</b> Boven de data met beide krommen. Onder de gevonden \(\lambda\) van elke methode, voor elke waarde van het laatste punt \(y_3\). De bolletjes horen bij de \(y_3\) die je nu kiest.</p>
<p><b>Probeer dit.</b> Zet \(y_3\) op \(1\): dan liggen de punten precies op de exponentiële. Schuif daarna naar \(0.05\).</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const qs = Array.from({ length: 59 }, (_, i) => 0.05 + i * 0.025);
      const lijnLog = qs.map((q) => [q, E.logFit(q).l]), lijnKK = qs.map((q) => [q, E.kkFit(q).l]);
      const draw = (q) => {
        const L = E.logFit(q), K = E.kkFit(q);
        out.innerHTML =
          ui.plot({
            x: [0, 2.5], y: [0, 7], xlabel: "t", ylabel: "y", height: 220, aria: "data met de log-fit en de kleinste-kwadratenfit",
            series: [
              { pts: E.kromme(L.a, L.l), color: "var(--muted)", dash: "5 4", label: "log-fit" },
              { pts: E.kromme(K.a, K.l), color: "var(--warm)", label: "kleinste kwadraten" },
              { pts: [[0, 4], [1, 2], [2, q]], noLine: true, marker: true, r: 5, label: "data" },
            ],
          }) +
          ui.plot({
            x: [0, 1.5], y: [0, 2.5], xlabel: "y₃", ylabel: "gevonden λ", height: 190, aria: "de gevonden lambda van beide methodes als functie van het laatste punt",
            series: [
              { pts: lijnLog, color: "var(--muted)", dash: "5 4", label: "log-fit" },
              { pts: lijnKK, color: "var(--warm)", label: "kleinste kwadraten" },
              { pts: [[q, L.l]], color: "var(--muted)", marker: true, r: 5, noLine: true },
              { pts: [[q, K.l]], color: "var(--warm)", marker: true, r: 5, noLine: true },
            ],
          }) +
          DEMO.note(
            Math.abs(q - 1) < 0.01
              ? "y₃ = 1.00: geen fout. Beide methodes vinden λ = 0.69 en a = 4.00."
              : `y₃ = ${q.toFixed(2)}: de log-fit vindt λ = ${L.l.toFixed(2)} en a = ${L.a.toFixed(2)}, kleinste kwadraten λ = ${K.l.toFixed(2)} en a = ${K.a.toFixed(2)}.`,
            Math.abs(q - 1) < 0.01,
          );
      };
      ui.slider(c, { label: "laatste punt y₃", min: 0.05, max: 1.5, step: 0.05, value: 0.5, fmt: (v) => v.toFixed(2) }, draw);
      draw(0.5);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Van \(y_3=1\) naar \(0.05\) gaat de \(\lambda\) van kleinste kwadraten van \(0.69\) naar \(0.95\). Die van de log-fit springt van \(0.69\) naar \(2.19\), want \(\ln y_3\) daalt steeds sneller als \(y_3\) naar nul gaat.</p>
<h2>Opmerking 10.2, principal component analysis</h2>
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
