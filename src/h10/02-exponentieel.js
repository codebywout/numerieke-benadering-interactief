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
      tex`<div class="prose"><h2>Opmerking 10.1, niet-lineaire transformaties</h2>
<p>Soms kan je een niet-lineair probleem met een transformatie toch lineair maken. Neem een benadering met één dalende exponentiële.</p>$$y(t)=a\,e^{-\lambda t} \tag{10.4}$$
<p>Met onbekende \(\lambda\) is dit model niet-lineair. De logaritme maakt het lineair in \(\log a\) en \(\lambda\).</p>$$\log y=\log a-\lambda t . \tag{10.5}$$
<p>Het is dus verleidelijk om een lineair kleinste-kwadratenprobleem op te lossen met de data \((t_i,\log y_i)\). Dat is vaak geen goed idee, want de transformatie verandert de meetfouten. Een fout \(\delta\) op \(y\) wordt</p>
$$\ln(y+\delta)-\ln y\approx\frac\delta y.$$
<p>Kleinste kwadraten veronderstelt dat alle fouten ongeveer even groot zijn. Na de logaritme is dat niet meer zo. Een fout \(\delta=0.1\) wordt \(0.18\) bij \(y=0.5\), maar slechts \(0.025\) bij \(y=4\). De log-fit let dus vooral op de punten met kleine \(y\).</p>
<h2>Een rekenvoorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(y=a\,e^{-\lambda t}\) en de punten \((0,4)\), \((1,2)\) en \((2,\tfrac12)\).</p>
<h4>1. De log-fit</h4>
<p>Met \(c=\ln a\) wil je \(c-\lambda t_i\approx\ln y_i\).</p>$$\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}\approx\begin{bmatrix}2\ln2\\\ln2\\-\ln2\end{bmatrix}$$
<p>Het normaalstelsel is</p>$$\begin{aligned}\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}&=\begin{bmatrix}2\ln2+\ln2-\ln2\\0+\ln2-2\ln2\end{bmatrix}\\&=\begin{bmatrix}2\ln2\\-\ln2\end{bmatrix}\end{aligned}$$
<p>Trek de vergelijkingen van elkaar af. Je vindt \(\lambda=\tfrac32\ln2\approx1.040\) en \(c=\tfrac{13}6\ln2\), dus \(a\approx4.49\).</p>
<h4>2. De kleinste-kwadratenoplossing</h4>
<p>Minimaliseer \(\sum_i(y_i-a\,e^{-\lambda t_i})^2\) rechtstreeks, met een methode uit hoofdstuk 11. Je vindt \(\lambda\approx0.831\) en \(a\approx4.05\).</p>
<h4>3. Vergelijk de kwadratensommen</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">methode</th><th>voorspelling</th><th>som op \(y\)</th><th>som op \(\ln y\)</th></tr></thead><tbody>
<tr><td style="text-align:left">log-fit</td><td>\((4.49,\ 1.59,\ 0.56)\)</td><td>\(0.414\)</td><td>\(0.080\)</td></tr>
<tr><td style="text-align:left">kleinste kwadraten</td><td>\((4.05,\ 1.77,\ 0.77)\)</td><td>\(0.130\)</td><td>\(0.201\)</td></tr></tbody></table></div>
<p>De log-fit benadert het kleine punt \(y=0.5\) goed, en mist daardoor de twee grote punten.</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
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
      })}</div></div><figcaption>Links de data met beide oplossingen. Rechts de kwadratensom op \(y\) als functie van \(\lambda\), telkens met de beste \(a\).</figcaption></figure>
<p><b>Besluit.</b> Elke methode wint op haar eigen maatstaf. De log-fit is dus niet de beste benadering van de oorspronkelijke data.</p></div><div class="prose"><h2>Opmerking 10.2, principal component analysis</h2>
<p>Principal component analysis zit tussen lineair en niet-lineair in. Eerst zoek je een lineaire beste benadering in een deelruimte met veel dimensies. Daarna hou je enkel de grootste coëfficiënten. Welke dat zijn, hangt af van de data, dus die selectie is strikt genomen niet lineair. Zie hoofdstuk 12.</p></div>`,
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
