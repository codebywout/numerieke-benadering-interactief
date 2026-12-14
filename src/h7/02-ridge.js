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

/* een coëfficiënt, met lambda die verandert: links de kostfunctie, rechts het minimum c* = 3/(1 + λ) */
function eenCoefficientFiguur() {
  const lams = [0, 0, 0.25, 0.5, 1, 2, 2, 4, 8, 8, 4, 2, 1, 0.5, 0.25, 0], dur = '12s';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const anim = (attr, values) => '<animate attributeName="' + attr + '" values="' + values.join(';') + '" dur="' + dur + '" repeatCount="indefinite"/>';
  const X = c => 20 + c * 44, Y = v => 140 - v * 11, L = l => 290 + l * 21, C = c => 140 - c * 36;
  const as = (x1, x2) => '<line x1="' + x1 + '" y1="140" x2="' + x2 + '" y2="140" style="stroke:var(--line);stroke-width:2"/>';
  const lijn = (pts, kl, extra) => '<polyline points="' + pts + '" style="fill:none;stroke:' + kl + ';stroke-width:2.8">' + (extra || '') + '</polyline>';
  /* evenveel punten voor elke lambda, tot waar de parabool de hoogte 11 bereikt */
  const parabool = l => {
    const eind = Math.min(4.4, (6 + Math.sqrt(36 + 8 * (1 + l))) / (2 * (1 + l)));
    return linspace(0, eind, 80).map(c => X(c).toFixed(1) + ',' + Y((c - 3) ** 2 + l * c * c).toFixed(1)).join(' ');
  };
  const ster = l => 3 / (1 + l);
  let h = as(X(0), X(4.4)) + as(L(0), L(8));
  [0, 1, 2, 3, 4].forEach(c => (h += tekst(X(c), 158, c, 'var(--muted)')));
  [0, 2, 4, 6, 8].forEach(l => (h += tekst(L(l), 158, l, 'var(--muted)')));
  h += lijn(parabool(0), 'var(--line)') + lijn(parabool(0), 'var(--accent)', anim('points', lams.map(parabool)))
    + '<circle cx="' + X(3) + '" cy="' + Y(0) + '" r="6" style="fill:var(--accent)">' + anim('cx', lams.map(l => X(ster(l)).toFixed(1))) + anim('cy', lams.map(l => Y(9 * l / (1 + l)).toFixed(1))) + '</circle>'
    + lijn(linspace(0, 8, 100).map(l => L(l).toFixed(1) + ',' + C(ster(l)).toFixed(1)).join(' '), 'var(--warm)')
    + '<circle cx="' + L(0) + '" cy="' + C(3) + '" r="6" style="fill:var(--accent)">' + anim('cx', lams.map(L)) + anim('cy', lams.map(l => C(ster(l)).toFixed(1))) + '</circle>'
    + tekst(X(2.2), 176, 'c', 'var(--muted)') + tekst(L(4), 176, 'λ', 'var(--muted)');
  /* de huidige waarden bovenaan */
  [...new Set(lams)].forEach(l => {
    const zicht = lams.map(m => (m === l ? 1 : 0));
    h += '<g opacity="' + (l === 0 ? 1 : 0) + '"><animate attributeName="opacity" values="' + zicht.join(';') + '" dur="' + dur + '" calcMode="discrete" repeatCount="indefinite"/>'
      + tekst(240, 16, 'λ = ' + l + ',  c* = ' + +ster(l).toFixed(2), 'currentColor') + '</g>';
  });
  return '<svg viewBox="0 0 480 184" role="img" aria-label="animatie: als lambda groeit, wordt de parabool smaller en schuift het minimum van 3 naar 0" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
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

/* voorbeeld 2: het pad van c*(λ) in het (c₁, c₂)-vlak */
function padFiguur() {
  const X = a => 110 + a * 110, Y = b => 140 - b * 300;
  const c = l => { const det = (2 + l) ** 2 - 1; return [(4 * (2 + l) - 2) / det, 2 * l / det]; };
  const tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const lijn = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--line);stroke-width:2"/>';
  const stip = (l, kl) => '<circle cx="' + X(c(l)[0]) + '" cy="' + Y(c(l)[1]) + '" r="6" style="fill:' + kl + '"/>';
  /* λ van 0 tot heel groot */
  const pts = linspace(0, 0.995, 200).map(t => c(t / (1 - t))).map(([a, b]) => X(a).toFixed(1) + ',' + Y(b).toFixed(1)).join(' ');
  let h = lijn(X(0), Y(0), X(2.3), Y(0)) + lijn(X(0), Y(0), X(0), 14)
    + tekst(X(2.3) + 14, Y(0) + 4, 'c₁', 'var(--muted)') + tekst(X(0) - 14, 20, 'c₂', 'var(--muted)')
    + '<polyline points="' + pts + '" style="fill:none;stroke:var(--accent);stroke-width:3"/>'
    + stip(0, 'var(--muted)') + stip(1, 'var(--warm)')
    + '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="5" style="fill:var(--accent)"/>'
    + tekst(X(2), Y(0) + 22, 'λ = 0: (2, 0)', 'var(--muted)')
    + tekst(X(c(1)[0]) + 10, Y(c(1)[1]) - 10, 'λ = 1: (5/4, 1/4)', 'var(--warm)', 'start')
    + tekst(X(0), Y(0) + 22, 'λ → ∞', 'var(--accent)');
  return '<svg viewBox="0 0 480 172" role="img" aria-label="het pad van de oplossing: c1 krimpt van 2 naar 0, terwijl c2 eerst van 0 stijgt en daarna terugkeert" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + '</svg>';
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
<p>Regularisatie vertrekt van een eenvoudige vaststelling. Een model met meer vrijheidsgraden, zoals een veelterm van hogere graad, kan ook modellen met minder vrijheidsgraden voorstellen. Je zet gewoon de coëfficiënten van de hoogste termen op nul.</p>
${vrijheidsFiguur()}
<p>Dat lost het probleem van overfitting niet rechtstreeks op. Je moet nog altijd kiezen welke termen je meeneemt en welke niet. Maar het brengt je op een idee. Zoek een evenwicht tussen de beste benadering en een benadering met kleine coëfficiënten.</p>
<p>Om overfitting te vermijden, voeg je dus aan de kostfunctie een term toe die grote coëfficiënten bestraft. Schrijf opnieuw</p>
$$y_n(x)=\sum_{k=0}^nc_k\,\varphi_k(x), \tag{7.7}$$
<p>met \(\{\varphi_k\}\) de veeltermbasis en \(c=[c_0,\ldots,c_n]\) de vector van coëfficiënten. De geregulariseerde kostfunctie is</p>
$$\begin{aligned}E_{\text{reg}}(c)&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda F(c)\\&=\|D(Ac-f)\|^2+\lambda F(c).\end{aligned} \tag{7.8}$$
<p>Hier is \(A\) de matrix met \(a_{ik}=\varphi_k(x_i)\) en \(D=\operatorname{diag}(\sqrt{w_i})\), zoals in hoofdstuk 6. Het getal \(\lambda\) heet een hyperparameter of methodeparameter. Daarmee regel je de invloed van de regularisatie. Je kan nu drie dingen vaststellen.</p>
<ul><li>Je moet \(\lambda\) nog kiezen. Hoe groter \(\lambda\), hoe harder grote coëfficiënten bestraft worden. Bij \(\lambda=0\) speelt de regularisatie geen rol, en heb je de gewone beste benadering. Gaat \(\lambda\) naar oneindig, dan gaat de oplossing naar \(c\to0\). Elke positieve \(\lambda\) laat de coëfficiënten krimpen ten opzichte van de beste benadering zonder regularisatie. Een goede \(\lambda\) ligt daartussen. Je vindt ze door de generalisatiefout te vergelijken voor verschillende waarden van \(\lambda\).</li>
<li>Je moet \(F(c)\) nog kiezen. Kies je de 2-norm,
$$F(c)=\|c\|_2^2=\sum_{k=0}^nc_k^2, \tag{7.9}$$
dan krijg je een vereenvoudigde versie van Tikhonovregularisatie. In machine learning heet dat ridge regression. Kies je de 1-norm,
$$F(c)=\|c\|_1=\sum_{k=0}^n|c_k|, \tag{7.10}$$
dan krijg je LASSO-regularisatie.</li>
<li>In de vorige hoofdstukken zag je dat de beste benadering in een ruimte, bijvoorbeeld de veeltermen van graad \(n\), uniek is. Ze hangt niet af van de basis die je kiest. De basis heeft wel invloed op de numerieke eigenschappen, en dus op hoe nauwkeurig je de beste benadering vindt. De monomiale basis geeft bijvoorbeeld een grammatrix met een groot conditiegetal. Chebyshev-veeltermen geven meestal een kleiner conditiegetal. Met regularisatie hangt de benadering zelf wel af van de basis. De basis bepaalt de grootte van de coëfficiënten \(c\). Dezelfde veelterm heeft in verschillende basissen verschillende waarden voor \(F(c)\). De oplossing van het regularisatieprobleem kan dus afhangen van de gekozen basis.</li></ul>
<p>Hieronder zie je dat voor een veelterm van graad 9: zonder straf slingert ze, met een passende \(\lambda\) volgt ze de echte functie (gestippeld), en met een veel te grote \(\lambda\) wordt ze bijna nul.</p>
${lambdaFiguur()}
<p><b>Een voorbeeld met één coëfficiënt.</b> Stel dat je maar één getal \(c\) zoekt, en dat de data het liefst \(c=3\) hebben. De fout op de data is dan \((c-3)^2\). Regularisatie telt daar een straf bij die grote \(c\) duur maakt:</p>
$$E_{\text{reg}}(c)=\underbrace{(c-3)^2}_{\text{fout op de data}}+\underbrace{\lambda c^2}_{\text{straf}}.$$
<p>De twee termen trekken in een andere richting. De eerste wil \(c=3\), de tweede wil \(c=0\). Het minimum ligt ertussen. Je vindt het door de afgeleide nul te stellen:</p>
$$2(c-3)+2\lambda c=0\quad\Longrightarrow\quad(1+\lambda)\,c=3\quad\Longrightarrow\quad c^*=\frac{3}{1+\lambda}.$$
<p>De waarde van \(\lambda\) bepaalt dus wie het haalt.</p>
<ul><li>\(\lambda=0\): geen straf, \(c^*=3\). Dat is de gewone oplossing.</li>
<li>\(\lambda=2\): de straf weegt mee, \(c^*=1\).</li>
<li>\(\lambda\to\infty\): enkel de straf telt, \(c^*\to0\).</li></ul>
${eenCoefficientFiguur()}
<h2>Tikhonovregularisatie of \(L_2\)-regularisatie</h2>
<p>Je zoekt de beste benadering met begrensde coëfficiënten, waarbij je de grootte van de coëfficiënten meet in de 2-norm. De kostfunctie wordt</p>
$$E_{\text{reg}}(c)=\|D(Ac-f)\|^2+\lambda\|c\|^2, \tag{7.11}$$
<p>met \(\lambda\) een te kiezen hyperparameter en \(D\) de diagonaalmatrix met elementen \((\sqrt{w_i})_{i=1}^N\). Met \(W=D^2\) kan je (7.11) zo schrijven.</p>
$$\begin{aligned}E_{\text{reg}}(c)&=(Ac-f)^TW(Ac-f)+\lambda c^Tc\\&=c^T(A^TWA+\lambda I)c-f^TWAc-c^TA^TWf+f^TWf\\&=c^T(A^TWA+\lambda I)c-2f^TWAc+f^TWf.\end{aligned} \tag{7.12}$$
<p>In de laatste stap gebruik je dat \(f^TWAc=(f,Ac)=(Ac,f)=c^TA^TWf\) voor reële \(f\), \(A\) en \(c\). Het is één getal, dus gelijk aan zijn getransponeerde. Deze doelfunctie is minimaal in \(c=c^*\) als</p>
$$\nabla_cE_{\text{reg}}(c^*)=0. \tag{7.13}$$
<p>Pas de productregel toe. De vector \(c\) staat twee keer in \(c^T(A^TWA+\lambda I)c\). Elke keer geeft hij een bijdrage \(c^T(A^TWA+\lambda I)\), omdat de matrix symmetrisch is.</p>
$$\begin{aligned}\nabla_cE_{\text{reg}}(c)&=\nabla_c\bigl(c^T(A^TWA+\lambda I)c\bigr)-2f^TWA\\&=2c^T(A^TWA+\lambda I)-2f^TWA.\end{aligned}$$
<p>Stel dat gelijk aan nul en transponeer. Als optimaliteitsvoorwaarde krijg je een lineair stelsel voor de coëfficiënten \(c^*\). Vergelijk met (6.10).</p>
$$(A^TWA+\lambda I)\,c^*=A^TWf. \tag{7.14}$$
<p>Vergeleken met het normaalstelsel (6.10) van de discrete benadering is er maar één ding veranderd. Bij \(L_2\)-regularisatie komt er een extra term \(\lambda\) op de diagonaal. Dat heeft een belangrijk praktisch voordeel. De technieken om het normaalstelsel op te lossen, kan je ook hier gebruiken. Bovendien is \(A^TWA\) positief semidefiniet. Voor \(\lambda\gt0\) is \(A^TWA+\lambda I\) dus positief definiet. Het stelsel heeft altijd precies één oplossing, en dat is het minimum. De eigenwaarden schuiven ook op met \(\lambda\). Het conditiegetal daalt van \(\mu_{\max}/\mu_{\min}\) naar \((\mu_{\max}+\lambda)/(\mu_{\min}+\lambda)\).</p>
<p>Twee kleine voorbeelden, met \(W=I\). Neem eerst \(A=(1,1,1)^T\) en \(f=(1,2,3)^T\). Zonder regularisatie is \(3c^*=6\), dus \(c^*=2\), het gemiddelde. Met ridge is \((3+\lambda)c^*=6\), dus \(c^*=\tfrac{6}{3+\lambda}\). De coëfficiënt krimpt naar nul, maar wordt nooit nul.</p>
${constanteFiguur()}
<p>Neem dan \(A\) met rijen \((1,0)\), \((0,1)\), \((1,1)\) en \(f=(2,0,2)^T\). Dan heeft \(A^TA\) de rijen \((2,1)\) en \((1,2)\), en is \(A^Tf=(4,2)^T\). Bij \(\lambda=0\) is \(c^*=(2,0)^T\). Bij \(\lambda=1\) los je \(3c_1+c_2=4\) en \(c_1+3c_2=2\) op. Dat geeft \(c^*=(\tfrac54,\tfrac14)^T\). De coëfficiënt \(c_1\) krimpt, maar \(c_2\) gaat van \(0\) naar \(\tfrac14\). Dat komt door de koppeling in \(A^TA\). Ridge krimpt dus niet elke coëfficiënt apart zodra de kolommen niet orthogonaal zijn.</p>
${padFiguur()}
<h3>Opmerking 7.3, Tikhonovregularisatie</h3>
<p>Met de kostfunctie (7.11) bestraf je de grootte van de coëfficiënten, maar elke coëfficiënt krijgt hetzelfde gewicht. Wil je de coëfficiënten verschillend bestraffen, dan geef je de straf gewichten.</p>
$$E_{\text{reg,Tikh}}=\|D(Ac-f)\|^2+\|\Gamma c\|_2^2, \tag{7.15}$$
<p>met \(\Gamma\) een diagonaalmatrix met gewichten \((\Gamma_k)_{k=0}^n\). Op dezelfde manier als hierboven wordt het stelsel \((A^TWA+\Gamma^T\Gamma)c=A^TWf\). Een nadeel is dat je meer hyperparameters moet kiezen. In plaats van één getal \(\lambda\) kies je nu een hele diagonaalmatrix \(\Gamma\). Eigenlijk is deze algemene vorm de echte Tikhonovregularisatie. De versie met één \(\lambda\) heet strikt genomen ridge regression, maar de termen worden vaak door elkaar gebruikt.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, λ kiezen met de testfout</h2>
<p><b>De vraag.</b> Neem dezelfde data, \(\sin(2\pi x)\) in 11 punten met \(\sigma=0.1\), en een veelterm van graad 10. Zonder regularisatie interpoleer je de ruis. Welke \(\lambda\) geeft met ridge de kleinste testfout?</p>
<p><b>Wat je ziet.</b> Boven de trainingspunten, de benadering zonder regularisatie (grijs) en de ridge-benadering (blauw). Links onder de trainings- en testfout als functie van \(\log_{10}\lambda\). Rechts onder de grootte van de coëfficiënten, zonder regularisatie (grijs) en met ridge (blauw).</p>
<p><b>Probeer dit.</b> Schuif \(\lambda\) naar het minimum van de rode curve. Kies daarna de monomen als basis en zoek opnieuw. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const n = 10,
        D = sinData(0.1, 3),
        xx = linspace(0, 1, 301),
        grid = linspace(-12, 2, 57),
        cache = {};
      let lg = -6,
        basis = "leg";
      const curveOf = (b) => {
        if (cache[b]) return cache[b];
        const A = design(D.xs, n, b),
          curve = grid.map((g) => {
            const y = evalC(ridge(A, D.fs, 10 ** g), b);
            return [g, mse(y, D.xs, D.fs), mse(y, D.xt, D.ft)];
          });
        return (cache[b] = {
          A,
          curve,
          best: curve.reduce((p, q) => (q[2] < p[2] ? q : p)),
          c0: ridge(A, D.fs, 0),
        });
      };
      const draw = () => {
        const { A, curve, best, c0 } = curveOf(basis),
          cc = ridge(A, D.fs, 10 ** lg),
          y = evalC(cc, basis),
          y0 = evalC(c0, basis);
        const ev = mse(y, D.xt, D.ft),
          ok = ev <= 1.1 * best[2],
          cl = (v) => Math.min(Math.max(v, 1e-5), 3),
          cp = (v) => Math.max(-1.6, Math.min(1.6, v));
        out.innerHTML =
          ui.plot({
            x: [0, 1],
            y: [-1.6, 1.6],
            xlabel: "x",
            height: 200,
            aria: "data en ridge-benadering",
            series: [
              {
                pts: xx.map((x) => [x, truth(x)]),
                color: "var(--ink)",
                dash: "4 3",
                label: "sin(2πx)",
              },
              {
                pts: D.xs.map((x, i) => [x, D.fs[i]]),
                color: "var(--warm)",
                marker: true,
                r: 3.5,
                noLine: true,
                label: "training",
              },
              {
                pts: xx.map((x) => [x, cp(y0(x))]),
                color: "var(--muted)",
                width: 1.2,
                label: "λ = 0",
              },
              {
                pts: xx.map((x) => [x, cp(y(x))]),
                color: "var(--accent)",
                width: 2.5,
                label: "ridge",
              },
            ],
          }) +
          `<div class="split">` +
          ui.plot({
            x: [-12, 2],
            y: [1e-5, 3],
            ylog: true,
            xlabel: "log₁₀ λ",
            ylabel: "gem. kwadr. fout",
            height: 180,
            aria: "fouten als functie van lambda",
            series: [
              {
                pts: curve.map((e) => [e[0], cl(e[1])]),
                color: "var(--accent)",
                label: "training",
              },
              {
                pts: curve.map((e) => [e[0], cl(e[2])]),
                color: "var(--hot)",
                label: "test",
              },
              {
                pts: [
                  [lg, 1e-5],
                  [lg, 3],
                ],
                color: "var(--muted)",
                dash: "2 4",
              },
            ],
          }) +
          ui.plot({
            x: [0, n],
            y: [1e-4, 1e7],
            ylog: true,
            xlabel: "k",
            ylabel: "|cₖ|",
            height: 180,
            aria: "grootte van de coëfficiënten",
            series: [
              {
                pts: c0.map((v, k) => [k, Math.max(Math.abs(v), 1e-4)]),
                color: "var(--muted)",
                marker: true,
                r: 2.5,
                dash: "2 3",
                label: "λ = 0",
              },
              {
                pts: cc.map((v, k) => [k, Math.max(Math.abs(v), 1e-4)]),
                color: "var(--accent)",
                marker: true,
                r: 3,
                label: "ridge",
              },
            ],
          }) +
          `</div>` +
          DEMO.note(
            ok
              ? `Gevonden. In de ${basis === "leg" ? "Legendre-basis" : "monomiale basis"} geeft log₁₀ λ = ${nl(lg, 2).replace("-", "−")} de testfout ${fmt(ev, 2, "exp")}, tegen ${fmt(curve[0][2], 2, "exp")} zonder regularisatie.`
              : `Bij log₁₀ λ = ${nl(lg, 2).replace("-", "−")} is de testfout ${fmt(ev, 2, "exp")} en ‖c‖₂ = ${fmt(Math.hypot(...cc), 3)}.${lg > 0 ? " Alles krimpt naar nul, dat is underfitting." : ""}`,
            ok,
          );
      };
      const sl = ui.slider(
        c,
        {
          label: "log₁₀ λ",
          min: -12,
          max: 2,
          step: 0.25,
          value: -6,
          fmt: (v) => nl(v, 2),
        },
        (v) => {
          lg = v;
          draw();
        },
      );
      ui.select(
        c,
        "basis",
        [
          { v: "leg", t: "Legendre" },
          { v: "mono", t: "monomen" },
        ],
        (v) => {
          basis = v;
          draw();
        },
        "leg",
      );
      DEMO.answer(c, "toon het antwoord", () =>
        DEMO.setSlider(sl, curveOf(basis).best[0]),
      );
      draw();
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> In de Legendre-basis ligt het minimum rond \(\lambda=10^{-0.75}\approx0.18\). De testfout zakt dan van ongeveer \(0.9\) naar \(0.02\). Links gaat de testfout omhoog door overfitting, rechts door underfitting, want dan krimpt alles naar nul. In de monomiale basis ligt de testfout laag voor \(\lambda\) tussen ongeveer \(10^{-10}\) en \(10^{-4}\), heel andere waarden. Zonder regularisatie zijn de monomiale coëfficiënten enorm, en dezelfde straf \(\|c\|^2\) werkt er dus anders. Met regularisatie hangt het resultaat af van de basis.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat gebeurt er met het conditiegetal van het stelsel (7.14) als λ groter wordt?",
      opts: ["Het stijgt", "Het daalt", "Het blijft gelijk"],
      correct: 1,
      why: "De eigenwaarden van AᵀWA + λI zijn μᵢ + λ. Het quotiënt (μ_max + λ)/(μ_min + λ) daalt naar 1 als λ groeit. Regularisatie maakt het stelsel dus ook numeriek beter.",
    });
  },
});
