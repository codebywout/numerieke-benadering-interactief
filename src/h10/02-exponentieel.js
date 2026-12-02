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
  lead: "Mag je een exponentieel model lineair maken met een logaritme? Dat kan, maar dan los je een ander probleem op. De oplossing is meestal niet de kleinste-kwadratenoplossing.",
  build(root) {
    const E = H10_EXP;
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een kleinste-kwadratenbenadering telt de afwijking van elk meetpunt even zwaar. Daarachter zit een veronderstelling over de meetfouten. Ze zijn ongeveer even groot en onafhankelijk van elkaar.</p>
<p>Neem je eerst de logaritme van de data, dan verander je die fouten. Stel dat een meting \(y\) een fout \(\delta\) heeft. Na de logaritme is de fout dan</p>
$$\ln(y+\delta)-\ln y\approx\frac{\delta}{y}.$$
<p>Dat volgt uit de afgeleide van \(\ln y\), die \(1/y\) is. De logaritme is steil bij kleine \(y\) en vlak bij grote \(y\). Dezelfde stap \(\delta\) op de \(y\)-as geeft dus een grote sprong in \(\ln y\) als \(y\) klein is, en een kleine sprong als \(y\) groot is.</p>
<p>Neem een fout \(\delta=0.1\). Op \(y=0.5\) wordt die na de logaritme ongeveer \(0.1/0.5=0.2\). Exact is het \(\ln0.6-\ln0.5\approx0.182\). Op \(y=4\) wordt dezelfde fout maar ongeveer \(0.1/4=0.025\). Exact is het \(\ln4.1-\ln4\approx0.0247\). In de oorspronkelijke data zijn beide fouten even groot. Na de logaritme is de eerste ongeveer acht keer groter.</p>
<p>Een kleinste-kwadratenfit op \(\ln y\) probeert vooral grote fouten weg te werken. Ze doet dus veel moeite om de punten met kleine \(y\) goed te benaderen, en let minder op de punten met grote \(y\). De rechte door de getransformeerde data is daardoor niet meer de beste benadering van de oorspronkelijke data.</p>

<h2>Opmerking 10.1, niet-lineaire transformaties</h2>
<p>Soms kan je een niet-lineair probleem met een gepaste transformatie toch lineair maken. Dat is vaak geen goed idee. Neem een benadering met één dalende exponentiële.</p>
$$y(t)=a\,e^{-\lambda t} \tag{10.4}$$
<p>Is \(\lambda\) onbekend, dan is dit model niet-lineair, want \(\lambda\) zit in de exponent. Het model is wel equivalent met de getransformeerde vorm</p>
$$\log y=\log a-\lambda t . \tag{10.5}$$
<p>Die vorm is lineair in \(\log a\) en \(\lambda\). Het is dus verleidelijk om de data te transformeren tot \((t_i,\log y_i)_{i=1}^N\) en een lineair kleinste-kwadratenprobleem op te lossen. Maar de kleinste-kwadratenbenadering veronderstelt iets over de meetfouten, en de niet-lineaire transformatie verandert de structuur van die fouten.</p>

<h2>Een rekenvoorbeeld</h2>
<p>Neem de drie meetpunten \((0,4)\), \((1,2)\) en \((2,\tfrac12)\), en het model \(y=a\,e^{-\lambda t}\).</p>
<p><b>Een eerste kandidaat.</b> De eerste twee punten liggen op \(4e^{-(\ln2)t}\). Met \(a=4\) en \(\lambda=\ln2\) voorspelt het model \((4,2,1)\). De kwadratensom is \(0^2+0^2+(\tfrac12-1)^2=\tfrac14\).</p>
<p><b>De log-fit.</b> Schrijf \(c=\log a\) en benader \(\log y_i\) met \(c-\lambda t_i\). De matrix van het overgedetermineerde stelsel heeft de rijen \([1\ \ t_i]\). Het normaalstelsel is dan</p>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}=\begin{bmatrix}\ln4+\ln2+\ln\frac12\\0+\ln2+2\ln\frac12\end{bmatrix}=\begin{bmatrix}2\ln2\\-\ln2\end{bmatrix}.$$
<p>Trek de eerste vergelijking af van de tweede. Dan is \(-2\lambda=-3\ln2\), dus \(\lambda=\tfrac32\ln2\approx1.040\). Daarna volgt \(c=\tfrac{13}{6}\ln2\) en \(a=2^{13/6}\approx4.49\). Het model voorspelt nu ongeveer \((4.49,\ 1.59,\ 0.56)\). De kwadratensom is ongeveer \(0.49^2+0.41^2+0.06^2\approx0.41\). Dat is slechter dan de eerste kandidaat.</p>
<p><b>De kleinste-kwadratenoplossing.</b> Minimaliseer je \(\sum_i(y_i-a\,e^{-\lambda t_i})^2\) rechtstreeks, met een methode uit hoofdstuk 11, dan vind je \(\lambda\approx0.831\) en \(a\approx4.05\). Het model voorspelt dan ongeveer \((4.05,\ 1.77,\ 0.77)\), met kwadratensom \(0.130\).</p>
<p>De log-fit minimaliseert dus iets anders, namelijk de fouten op \(\log y\). Het punt met de kleinste \(y\) trekt de log-fit naar zich toe. Daarom ligt \(0.56\) zo dicht bij \(0.5\), ten koste van de andere twee punten.</p>
<p>De figuur toont beide krommen. Rechts staat de kwadratensom als functie van \(\lambda\). Voor een vaste \(\lambda\) is het model lineair in \(a\), dus daar neem je telkens de beste \(a\). De log-fit ligt duidelijk niet in het minimum.</p>
<figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [0, 2.5],
        y: [0, 5],
        xlabel: "t",
        ylabel: "y",
        height: 220,
        series: [
          {
            pts: E.kromme(E.aLog, E.lLog),
            color: "var(--muted)",
            dash: "5 4",
            label: "log-fit",
          },
          {
            pts: E.kromme(E.aKK, E.lKK),
            color: "var(--warm)",
            label: "kleinste kwadraten",
          },
          {
            pts: E.t.map((s, i) => [s, E.y[i]]),
            noLine: true,
            marker: true,
            r: 5,
            label: "data",
          },
        ],
      })}</div><div>${ui.plot({
        x: [0.2, 2],
        y: [0, 1.6],
        xlabel: "λ",
        ylabel: "kwadratensom",
        height: 220,
        series: [
          { pts: E.curve, label: "met de beste a" },
          {
            pts: [[E.lLog, E.sse(E.aLog, E.lLog)]],
            noLine: true,
            marker: true,
            r: 5,
            color: "var(--muted)",
            label: "log-fit",
          },
          {
            pts: [[E.lKK, E.sse(E.aKK, E.lKK)]],
            noLine: true,
            marker: true,
            r: 5,
            color: "var(--warm)",
            label: "minimum",
          },
        ],
      })}</div></div><figcaption>Links de data met de log-fit en de kleinste-kwadratenoplossing. Rechts de kwadratensom, met het minimum bij \(\lambda\approx0.831\).</figcaption></figure>

<h2>Opmerking 10.2, principal component analysis</h2>
<p>Principal component analysis zit ergens tussen lineaire en niet-lineaire benaderingsmethodes in. Je zoekt eerst een lineaire beste benadering in een hoogdimensionale deelruimte. Daarna hou je enkel de termen met de grootste coëfficiënten. Strikt genomen is die selectiestap een niet-lineaire bewerking. Hoofdstuk 12 komt hierop terug.</p></div>`,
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
