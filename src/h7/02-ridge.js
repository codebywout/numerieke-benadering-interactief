/* =====================================================================
   Hoofdstuk 7 · stap 2: Regularisatie en Tikhonov / ridge (§7.4–7.5)
   ===================================================================== */
/* een kubisch model kan ook een rechte of een parabool voorstellen: de hoogste coëfficiënten op nul */
function vrijheidsFiguur() {
  const tekst = (x, y, t, kl) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="middle" style="fill:' +
    kl +
    ';font-size:13px;font-weight:700">' +
    t +
    "</text>";
  let h = "";
  [0, 1, 2, 3].forEach(
    (i) => (h += tekst(89 + i * 46, 16, "c" + "₀₁₂₃"[i], "var(--muted)")),
  );
  [
    ["graad 1", 2, (x) => 0.2 + 0.6 * x],
    ["graad 2", 3, (x) => 0.15 + 1.9 * x - 1.6 * x * x],
    ["graad 3", 4, (x) => 0.5 + 4 * (x - 0.2) * (x - 0.55) * (x - 0.85)],
  ].forEach(([naam, vrij, g], r) => {
    const y = 28 + r * 52;
    h += tekst(32, y + 24, naam, "currentColor");
    for (let i = 0; i < 4; i++) {
      const aan = i < vrij;
      h +=
        '<rect x="' +
        (70 + i * 46) +
        '" y="' +
        y +
        '" width="38" height="38" rx="6" style="fill:' +
        (aan ? "var(--accent)" : "var(--line)") +
        '" fill-opacity="' +
        (aan ? 0.8 : 0.3) +
        '"/>';
      if (!aan) h += tekst(89 + i * 46, y + 24, "0", "var(--muted)");
    }
    h +=
      '<polyline points="' +
      linspace(0, 1, 61)
        .map(
          (x) =>
            (300 + x * 150).toFixed(1) +
            "," +
            (y + 36 - Math.max(0, Math.min(1, g(x))) * 34).toFixed(1),
        )
        .join(" ") +
      '" style="fill:none;stroke:var(--warm);stroke-width:2.5"/>';
  });
  return (
    '<svg viewBox="0 0 480 184" role="img" aria-label="een veelterm van graad drie heeft vier coëfficiënten; met de hoogste op nul krijg je een parabool of een rechte" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' +
    h +
    "</svg>"
  );
}

/* dezelfde veelterm van graad 9 voor drie waarden van lambda */
function lambdaFiguur() {
  const xx = linspace(0, 1, 201),
    fit = (D, l) => evalC(ridge(design(D.xs, 9, "mono"), D.fs, l), "mono");
  /* de ruisrealisatie (seed 1 tot 30) waarbij de veelterm zonder straf het verst wegloopt */
  let D = null,
    worst = -1;
  for (let sd = 1; sd <= 30; sd++) {
    const E = sinData(0.1, sd, 0),
      y = fit(E, 0),
      d = Math.max(...xx.map((x) => Math.abs(y(x) - truth(x))));
    if (d > worst && d < 1.2) {
      worst = d;
      D = E;
    }
  }
  const tekst = (x, y, t) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">' +
    t +
    "</text>";
  /* de goede lambda: die waarbij de veelterm het dichtst bij de echte functie ligt */
  const afstand = (l) => {
    const y = fit(D, l);
    return xx.reduce((s, x) => s + (y(x) - truth(x)) ** 2, 0);
  };
  const goed = Array.from({ length: 25 }, (_, i) =>
    Math.pow(10, -6 + i / 4),
  ).reduce((b, l) => (afstand(l) < afstand(b) ? l : b));
  let h = "";
  [
    ["λ = 0", 0],
    ["λ goed", goed],
    ["λ te groot", 30],
  ].forEach(([naam, lambda], p) => {
    const y = fit(D, lambda);
    const X = (x) => 10 + p * 162 + x * 136,
      Y = (v) => 80 - Math.max(-1.75, Math.min(1.75, v)) * 36;
    const lijn = (g, stijl) =>
      '<polyline points="' +
      xx.map((x) => X(x).toFixed(1) + "," + Y(g(x)).toFixed(1)).join(" ") +
      '" style="fill:none;' +
      stijl +
      '"/>';
    h +=
      tekst(X(0.5), 14, naam) +
      lijn(truth, "stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4") +
      lijn(y, "stroke:var(--accent);stroke-width:2.8") +
      D.xs
        .map(
          (x, i) =>
            '<circle cx="' +
            X(x) +
            '" cy="' +
            Y(D.fs[i]) +
            '" r="3.5" style="fill:var(--hot)"/>',
        )
        .join("");
  });
  return (
    '<svg viewBox="0 0 480 146" role="img" aria-label="veelterm van graad 9: zonder regularisatie slingert ze, met een goede lambda volgt ze de functie, met een te grote lambda wordt ze bijna nul" style="display:block;width:100%;max-width:640px;height:auto;margin:10px auto 16px">' +
    h +
    "</svg>"
  );
}

/* voorbeeld 1: de constante c* = 6/(3 + λ) door de metingen 1, 2, 3 zakt naar nul */
function constanteFiguur() {
  const Y = v => 150 - v * 42;
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const lijn = (y, stijl) => '<line x1="60" y1="' + y + '" x2="330" y2="' + y + '" style="' + stijl + '"/>';
  let h = lijn(Y(0), 'stroke:var(--line);stroke-width:2');
  [[2, 'var(--muted)', 'λ = 0:  c* = 2'], [1.5, 'var(--accent)', 'λ = 1:  c* = 1.5'], [1, 'var(--warm)', 'λ = 3:  c* = 1']]
    .forEach(([c, kl, t]) => (h += lijn(Y(c), 'stroke:' + kl + ';stroke-width:2.8') + tekst(342, Y(c) + 4, t, kl)));
  [1, 2, 3].forEach((f, i) => (h += '<circle cx="' + (110 + i * 85) + '" cy="' + Y(f) + '" r="6" style="fill:var(--hot)"/>' + tekst(120 + i * 85, Y(f) - 6, f, 'var(--hot)')));
  h += tekst(38, Y(0) + 4, '0', 'var(--muted)');
  return '<svg viewBox="0 0 480 164" role="img" aria-label="de constante benadering van drie metingen zakt van 2 naar 1.5 en 1 als lambda groeit" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

/* voorbeeld 2: c₁ en c₂ in functie van λ */
function padFiguur() {
  const X = l => 50 + l * 50, Y = v => 170 - v * 72;
  const c = l => { const det = (2 + l) ** 2 - 1; return [(4 * (2 + l) - 2) / det, 2 * l / det]; };
  const tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const lijn = (x1, y1, x2, y2, extra) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--line);stroke-width:2' + (extra || '') + '"/>';
  const kromme = (k, kl) => '<polyline points="' + linspace(0, 8, 160).map(l => X(l).toFixed(1) + ',' + Y(c(l)[k]).toFixed(1)).join(' ') + '" style="fill:none;stroke:' + kl + ';stroke-width:3"/>';
  const stip = (l, k, kl) => '<circle cx="' + X(l) + '" cy="' + Y(c(l)[k]) + '" r="5" style="fill:' + kl + '"/>';
  let h = lijn(X(0), Y(0), X(8), Y(0)) + lijn(X(0), Y(0), X(0), Y(2.15))
    + lijn(X(1), Y(0), X(1), Y(c(1)[0]), ';stroke-dasharray:4 4');
  [0, 1, 2, 4, 6, 8].forEach(l => (h += tekst(X(l), Y(0) + 20, l, 'var(--muted)')));
  [0, 1, 2].forEach(v => (h += tekst(X(0) - 12, Y(v) + 4, v, 'var(--muted)')));
  h += tekst(X(8) + 18, Y(0) + 4, 'λ', 'var(--muted)')
    + kromme(0, 'var(--accent)') + kromme(1, 'var(--warm)')
    + stip(0, 0, 'var(--accent)') + stip(1, 0, 'var(--accent)') + stip(0, 1, 'var(--warm)') + stip(1, 1, 'var(--warm)')
    + tekst(X(0) + 12, Y(2) + 2, '2', 'var(--accent)', 'start')
    + tekst(X(1) + 8, Y(c(1)[0]) - 7, '5/4', 'var(--accent)', 'start')
    + tekst(X(1) + 6, Y(c(1)[1]) - 9, '1/4', 'var(--warm)', 'start')
    + tekst(X(8) + 10, Y(c(8)[0]) + 2, 'c₁', 'var(--accent)', 'start')
    + tekst(X(8) + 10, Y(c(8)[1]) + 2, 'c₂', 'var(--warm)', 'start');
  return '<svg viewBox="0 0 480 196" role="img" aria-label="c1 en c2 in functie van lambda: c1 daalt van 2 naar nul, terwijl c2 eerst van 0 stijgt en daarna terug daalt" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
}

lessons.push({
  id: "h7-ridge",
  title: "Regularisatie en ridge regression",
  lead: "Hoe vermijd je overfitting zonder de graad te kiezen? Je neemt een rijk model en straft grote coëfficiënten. Met de kwadratische straf komt er enkel λ bij op de diagonaal van het normaalstelsel.",
  build(root) {
    add(
      root,
      tex`<div class="prose">
<h2>Overfitting vermijden, het principe van regularisatie</h2>
<p>Een model met meer vrijheidsgraden kan ook de eenvoudigere modellen voorstellen. Zet bij een veelterm gewoon de coëfficiënten van de hoogste termen op nul.</p>${vrijheidsFiguur()}
<p>Maar dan moet je nog kiezen welke termen je meeneemt. <b>Het idee van regularisatie:</b> neem een rijk model, en voeg aan de kostfunctie een term toe die grote coëfficiënten bestraft. Schrijf opnieuw</p>$$y_n(x)=\sum_{k=0}^nc_k\,\varphi_k(x), \tag{7.7}$$
<p>met basis \(\{\varphi_k\}\) en \(c=[c_0,\ldots,c_n]\) de vector van coëfficiënten. De geregulariseerde kostfunctie is</p>
$$\begin{aligned}E_{\text{reg}}(c)&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda F(c)\\&=\|D(Ac-f)\|^2+\lambda F(c).\end{aligned} \tag{7.8}$$
<p>Hier is \(a_{ik}=\varphi_k(x_i)\) en \(D=\operatorname{diag}(\sqrt{w_i})\), zoals in hoofdstuk 6. Er blijven twee keuzes, en één waarschuwing.</p>
<ul><li><b>De hyperparameter \(\lambda\)</b> regelt hoe hard je straft.
<ul><li>\(\lambda=0\): de gewone beste benadering.</li>
<li>\(\lambda\to\infty\): de oplossing gaat naar \(c\to0\).</li>
<li>Daartussen krimpt \(\|c\|\). Je vindt een goede \(\lambda\) door de generalisatiefout te vergelijken.</li></ul></li>
<li><b>De straf \(F(c)\).</b> Met de 2-norm,$$F(c)=\|c\|_2^2=\sum_{k=0}^nc_k^2, \tag{7.9}$$
krijg je <b>ridge regression</b>, een eenvoudige vorm van Tikhonovregularisatie. Met de 1-norm,$$F(c)=\|c\|_1=\sum_{k=0}^n|c_k|, \tag{7.10}$$
krijg je <b>LASSO</b> (<i>least absolute shrinkage and selection operator</i>).</li>
<li><b>De basis telt nu mee.</b> Zonder straf hangt de beste benadering niet af van de basis, enkel haar numerieke nauwkeurigheid. Zo geven monomen een groot conditiegetal en Chebyshev-veeltermen meestal een kleiner. Met straf hangt ook de benadering zelf af van de basis, want dezelfde veelterm heeft in een andere basis een andere \(F(c)\).</li></ul><p>Hieronder een veelterm van graad 9. Zonder straf slingert ze, met een passende \(\lambda\) volgt ze de echte functie (gestippeld), en met een veel te grote \(\lambda\) wordt ze bijna nul.</p>${lambdaFiguur()}
<h2>Tikhonovregularisatie of \(L_2\)-regularisatie</h2>
<p>Meet de grootte van de coëfficiënten in de 2-norm. De kostfunctie wordt</p>$$E_{\text{reg}}(c)=\|D(Ac-f)\|^2+\lambda\|c\|^2, \tag{7.11}$$
<p>Met \(W=D^2\) is dat</p>$$\begin{aligned}E_{\text{reg}}(c)&=(Ac-f)^TW(Ac-f)+\lambda c^Tc\\&=c^T(A^TWA+\lambda I)c-f^TWAc-c^TA^TWf+f^TWf\\&=c^T(A^TWA+\lambda I)c-2f^TWAc+f^TWf.\end{aligned} \tag{7.12}$$
<p>In de laatste stap is \(f^TWAc=c^TA^TWf\), want dat is één getal en dus gelijk aan zijn getransponeerde. In het minimum \(c=c^*\) is</p>$$\nabla_cE_{\text{reg}}(c^*)=0. \tag{7.13}$$
<p>De vector \(c\) staat twee keer in \(c^T(A^TWA+\lambda I)c\). Omdat de matrix symmetrisch is, geeft de productregel twee keer dezelfde bijdrage.</p>$$\begin{aligned}\nabla_cE_{\text{reg}}(c)&=\nabla_c\bigl(c^T(A^TWA+\lambda I)c\bigr)-2f^TWA\\&=2c^T(A^TWA+\lambda I)-2f^TWA.\end{aligned}$$
<p>Stel dat gelijk aan nul en transponeer. Je krijgt een lineair stelsel:</p>$$(A^TWA+\lambda I)\,c^*=A^TWf. \tag{7.14}$$
<p>Dat is het normaalstelsel (6.10), met enkel \(\lambda\) extra op de diagonaal. Dat heeft drie voordelen.</p>
<ul><li>Je lost het op met de technieken die je al kent.</li>
<li>\(A^TWA\) is positief semidefiniet, dus voor \(\lambda\gt0\) is \(A^TWA+\lambda I\) positief definiet. Er is altijd precies één oplossing, en dat is het minimum.</li>
<li>Alle eigenwaarden schuiven op met \(\lambda\). Het conditiegetal daalt van \(\mu_{\max}/\mu_{\min}\) naar \((\mu_{\max}+\lambda)/(\mu_{\min}+\lambda)\).</li></ul></div><div class="voorbeeld vb"><p><b>Gegeven.</b> Benader de metingen \(1,2,3\) door één constante \(c\), met \(W=I\).</p>
<h4>1. De matrices</h4>
$$A=\begin{bmatrix}1\\1\\1\end{bmatrix},\quad f=\begin{bmatrix}1\\2\\3\end{bmatrix}\quad\Rightarrow\quad A^TA=3,\quad A^Tf=6$$
<h4>2. Het stelsel (7.14)</h4>$$(3+\lambda)\,c^*=6\quad\Longrightarrow\quad c^*=\frac{6}{3+\lambda}.$$
${constanteFiguur()}
<p><b>Besluit.</b> Zonder straf is \(c^*=2\), het gemiddelde. Hoe groter \(\lambda\), hoe dichter \(c^*\) bij nul, maar exact nul wordt het nooit.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Twee coëfficiënten, met kolommen die niet orthogonaal zijn, en \(W=I\).</p>
$$A=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix},\qquad f=\begin{bmatrix}2\\0\\2\end{bmatrix}$$
<h4>1. Het stelsel (7.14)</h4>$$\begin{bmatrix}2+\lambda&1\\1&2+\lambda\end{bmatrix}c^*=\begin{bmatrix}4\\2\end{bmatrix}.$$
<h4>2. Vergelijk zonder en met straf</h4>
$$\lambda=0:\ c^*=\begin{bmatrix}2\\0\end{bmatrix},\qquad\lambda=1:\ c^*=\begin{bmatrix}5/4\\1/4\end{bmatrix}$$
<p>\(c_1\) krimpt, maar \(c_2\) wordt groter. De enen buiten de diagonaal koppelen de twee vergelijkingen.</p>${padFiguur()}
<p><b>Besluit.</b> Ridge verkleint de vector \(c^*\) als geheel, niet noodzakelijk elke coëfficiënt apart.</p></div><div class="prose">
<h3>Opmerking 7.3, Tikhonovregularisatie</h3>
<p>In (7.11) krijgt elke coëfficiënt hetzelfde gewicht. Wil je ze verschillend bestraffen, neem dan</p>$$E_{\text{reg,Tikh}}=\|D(Ac-f)\|^2+\|\Gamma c\|_2^2, \tag{7.15}$$
<p>met \(\Gamma\) een diagonaalmatrix met gewichten \((\Gamma_k)_{k=0}^n\). Het stelsel wordt \((A^TWA+\Gamma^T\Gamma)c=A^TWf\). Het nadeel is dat je een hele diagonaalmatrix moet kiezen in plaats van één getal. Strikt genomen is dit Tikhonovregularisatie, en heet de versie met één \(\lambda\) ridge regression. De termen worden vaak door elkaar gebruikt.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat gebeurt er met het conditiegetal van het stelsel (7.14) als λ groter wordt?",
      opts: ["Het stijgt", "Het daalt", "Het blijft gelijk"],
      correct: 1,
      why: "De eigenwaarden van AᵀWA + λI zijn μᵢ + λ. Het quotiënt (μ_max + λ)/(μ_min + λ) daalt naar 1 als λ groeit. Regularisatie maakt het stelsel dus ook numeriek beter.",
    });
  },
});
