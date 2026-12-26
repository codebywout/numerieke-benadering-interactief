/* =====================================================================
   Hoofdstuk 10 · stap 4: Lagen van neuronen en het netwerk van Figuur 10.3
   (§10.2.2, §10.2.3)
   ===================================================================== */

/* bouwstenen voor de kleine figuren van deze les */
const H10_bol = (x, y, t, kleur = "var(--muted)") =>
  `<circle cx="${x}" cy="${y}" r="22" style="fill:var(--surface);stroke:${kleur};stroke-width:2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-family:var(--font-mono)">${t}</text>`;
const H10_lijn = (x1, y1, x2, y2, kleur = "var(--muted)") => {
  const d = Math.hypot(x2 - x1, y2 - y1), u = ((x2 - x1) / d) * 23, v = ((y2 - y1) / d) * 23;
  return `<line x1="${x1 + u}" y1="${y1 + v}" x2="${x2 - u}" y2="${y2 - v}" style="stroke:${kleur};stroke-width:2"/>`;
};
const H10_tekst = (x, y, t, kleur = "var(--muted)") =>
  `<text x="${x}" y="${y}" text-anchor="middle" style="fill:${kleur};font-size:13.5px;font-weight:600">${t}</text>`;
const H10_svg = (w, h, label, inhoud) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${w}px;height:auto;margin:10px auto">${inhoud}</svg>`;

/* één neuron: invoer 1 en 2, gewichten 0.5 en 0.5, bias −1 */
const H10_neuron = () => H10_svg(460, 190, "een neuron maakt van de invoer 1 en 2 het getal 0.62",
  H10_lijn(50, 50, 220, 95) + H10_lijn(50, 140, 220, 95) + H10_lijn(220, 95, 390, 95, "var(--accent)")
  + H10_tekst(135, 60, "× 0.5") + H10_tekst(135, 142, "× 0.5") + H10_tekst(220, 145, "bias = −1") + H10_tekst(305, 85, "σ", "var(--accent)")
  + H10_tekst(50, 182, "invoer") + H10_tekst(220, 182, "som + bias") + H10_tekst(390, 182, "uitvoer")
  + H10_bol(50, 50, "1") + H10_bol(50, 140, "2") + H10_bol(220, 95, "0.5") + H10_bol(390, 95, "0.62", "var(--accent)"));

/* een laag: twee neuronen met dezelfde invoer, elk met eigen gewichten */
const H10_laag = () => {
  const A = "var(--accent)", W = "var(--warm)";
  return H10_svg(420, 210, "twee neuronen krijgen dezelfde invoer maar hebben eigen gewichten",
    H10_lijn(50, 40, 280, 40, A) + H10_lijn(50, 150, 280, 40, A) + H10_lijn(50, 40, 280, 150, W) + H10_lijn(50, 150, 280, 150, W)
    + H10_tekst(165, 32, "1", A) + H10_tekst(226, 84, "−1", A) + H10_tekst(226, 115, "0.5", W) + H10_tekst(165, 169, "0.5", W)
    + H10_bol(50, 40, "1") + H10_bol(50, 150, "2") + H10_bol(280, 40, "0.27", A) + H10_bol(280, 150, "0.62", W)
    + H10_tekst(350, 45, "neuron 1", A) + H10_tekst(350, 155, "neuron 2", W)
    + H10_tekst(50, 202, "vorige laag") + H10_tekst(280, 202, "huidige laag"));
};

/* het netwerk van Figuur 10.3, met in elk neuron een kaart van zijn uitvoer over het vierkant */
const H10_kaarten = (p) => {
  const Z = 92, G = 23, h = Z / G, maten = [2, 2, 3, 2];
  const X = (l) => 4 + l * 164, Y = (l, i) => 158 + (i - (maten[l] - 1) / 2) * 108 - Z / 2;
  const uit = Array.from({ length: G }, (_, r) => Array.from({ length: G }, (_, k) => NN.forward(p, [(k + 0.5) / G, 1 - (r + 0.5) / G])));
  let s = "";
  for (let l = 1; l < 4; l++) for (let i = 0; i < maten[l]; i++) for (let j = 0; j < maten[l - 1]; j++)
    s += `<line x1="${X(l - 1) + Z}" y1="${Y(l - 1, j) + Z / 2}" x2="${X(l)}" y2="${Y(l, i) + Z / 2}" style="stroke:var(--muted);stroke-width:1.2"/>`;
  for (let l = 0; l < 4; l++) {
    for (let i = 0; i < maten[l]; i++) {
      const x0 = X(l), y0 = Y(l, i);
      s += `<rect x="${x0}" y="${y0}" width="${Z}" height="${Z}" style="fill:var(--surface)"/>`;
      for (let r = 0; r < G; r++)
        for (let k = 0; k < G; ) { /* buurvakjes met dezelfde tint samen tekenen */
          const v = Math.round(uit[r][k][l][i] * 12);
          let e = k + 1;
          while (e < G && Math.round(uit[r][e][l][i] * 12) === v) e++;
          if (v) s += `<rect x="${x0 + k * h}" y="${y0 + r * h}" width="${(e - k) * h}" height="${h}" shape-rendering="crispEdges" style="fill:var(--accent);fill-opacity:${((v / 12) * 0.85).toFixed(2)}"/>`;
          k = e;
        }
      s += `<rect x="${x0}" y="${y0}" width="${Z}" height="${Z}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>`;
      if (l === 3)
        NN_X.forEach(([a, b], n) => {
          const cx = x0 + a * Z, cy = y0 + (1 - b) * Z;
          s += NN_LAB[n] === 0
            ? `<circle cx="${cx}" cy="${cy}" r="3.6" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>`
            : `<path d="M${cx - 3.2},${cy - 3.2}l6.4,6.4m-6.4,0l6.4,-6.4" style="stroke:var(--warm);stroke-width:1.8"/>`;
        });
      s += `<circle cx="${x0 + 0.3 * Z}" cy="${y0 + 0.6 * Z}" r="4" style="fill:var(--hot);stroke:var(--surface);stroke-width:1.2"/>`;
    }
    s += H10_tekst(X(l) + Z / 2, 340, "laag " + (l + 1));
  }
  return H10_svg(592, 348, "het netwerk van Figuur 10.3 met in elk neuron een kaart van zijn uitvoer: rechte grenzen in laag 2, kromme in laag 3 en 4", s);
};

lessons.push({
  id: "h10-lagen",
  title: "Lagen van neuronen",
  lead: "Een neuron maakt van enkele getallen één nieuw getal. Zet je neuronen naast elkaar, dan heb je een laag. Zet je lagen achter elkaar, dan heb je een netwerk.",
  build(root) {
    /* zelfde punten, eenmaal met één laag (rechte grens) en eenmaal met het netwerk van Figuur 10.3 */
    const Yt = NN_LAB.map((l) => (l === 0 ? [1, 0] : [0, 1]));
    const recht = NN.train([2, 2], 3, NN_X, Yt, 3000, 3000).at(-1).p;
    const getraind = NN.train([2, 2, 3, 2], 3, NN_X, Yt, 3000, 3000).at(-1).p;
    const juist = (p, n) => { const F = NN.out(p, NN_X[n]); return (F[0] > F[1] ? 0 : 1) === NN_LAB[n]; };
    const gebied = (p) => NN_region(p, NN_X.map((x, n) => [x[0], x[1], NN_LAB[n], juist(p, n)]));
    add(
      root,
      tex`<div class="prose"><h2>Eén neuron</h2>
<p>In de vorige les had de schakelaar één invoer: \(\sigma(ax+b)\), met \(\sigma\) de sigmoïde. Een <b>neuron</b> doet hetzelfde met meerdere getallen. Het doet drie dingen:</p>
<ol><li>Vermenigvuldig elke invoer met een <b>gewicht</b> en tel op.</li><li>Tel de <b>bias</b> erbij.</li><li>Pas \(\sigma\) toe.</li></ol><figure class="fig-plot">${H10_neuron()}<figcaption>\(0.5\cdot1+0.5\cdot2-1=0.5\), en \(\sigma(0.5)\approx0.62\).</figcaption></figure>
<h2>Een laag is een matrix</h2>
<p>In een <b>laag</b> krijgt elk neuron dezelfde invoer, maar elk heeft zijn eigen gewichten en bias.</p></div><div class="voorbeeld vb"><p><b>Gegeven.</b> De invoer is \(x=\begin{bmatrix}1\\2\end{bmatrix}\). Neuron 1 heeft gewichten \(1\) en \(-1\), en bias \(0\). Neuron 2 is het neuron van hierboven.</p>
<h4>1. Reken elk neuron apart uit</h4><figure class="fig-plot">${H10_laag()}</figure>
$$\begin{aligned}\text{neuron 1:}\quad&\sigma(1\cdot1-1\cdot2+0)=\sigma(-1)\approx0.27\\\text{neuron 2:}\quad&\sigma(0.5\cdot1+0.5\cdot2-1)=\sigma(0.5)\approx0.62\end{aligned}$$
<h4>2. Schrijf het als matrix</h4>
<p>Zet de gewichten van neuron 1 in rij 1, en die van neuron 2 in rij 2. De biases vormen een vector.</p>
$$W=\begin{bmatrix}1&-1\\0.5&0.5\end{bmatrix},\qquad b=\begin{bmatrix}0\\-1\end{bmatrix}$$
<h4>3. Reken alles in één keer uit</h4>
$$\sigma(Wx+b)=\sigma\left(\begin{bmatrix}-1\\0.5\end{bmatrix}\right)\approx\begin{bmatrix}0.27\\0.62\end{bmatrix}$$
<p><b>Besluit.</b> Eén laag is: vermenigvuldig met \(W\), tel \(b\) op, en pas \(\sigma\) toe op elke component.</p></div><div class="prose">
<p>In het algemeen is de uitvoer van een laag</p>$$\sigma(Wx+b), \tag{10.10}$$
<p>met \(x\) de uitvoer van de vorige laag. Component \(i\) is de uitvoer van neuron \(i\):</p>
$$\sigma\Big(\sum_jw_{ij}x_j+b_i\Big).$$
<p>De afmetingen volgen uit het aantal neuronen:</p>
<ul>
<li><b>Rijen van \(W\)</b>: één per neuron in de huidige laag. Ook \(b\) heeft zoveel componenten.</li>
<li><b>Kolommen van \(W\)</b>: één per neuron in de vorige laag.</li>
</ul>
<h2>Het netwerk van Figuur 10.3</h2>
<p>In een netwerk is de uitvoer van elke laag de invoer van de volgende.</p><figure class="fig-plot">${NN_diagram([2, 2, 3, 2])}<figcaption>Figuur 10.3. Een netwerk met 4 lagen. Elk bolletje is een neuron, elke kolom een laag.</figcaption></figure>
<ul>
<li><b>Laag 1, de invoerlaag</b>, rekent niets uit. Ze geeft de twee coördinaten van een punt door.</li>
<li><b>Laag 4, de uitvoerlaag</b>, geeft twee getallen: één voor categorie A en één voor B. Het grootste wint.</li>
</ul>
<p>Laag 1 heeft dus geen gewichten. Daarom heet de eerste matrix \(W^{[2]}\): het getal tussen haakjes is de laag waar ze bij hoort.</p><div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">laag</th><th>uitvoer</th><th>\(W\)</th><th>\(b\)</th><th>parameters</th></tr></thead><tbody>
<tr><td style="text-align:left">2</td><td>\(a^{[2]}=\sigma(W^{[2]}x+b^{[2]})\)</td><td>\(2\times2\)</td><td>\(2\)</td><td>\(4+2=6\)</td></tr>
<tr><td style="text-align:left">3</td><td>\(a^{[3]}=\sigma(W^{[3]}a^{[2]}+b^{[3]})\)</td><td>\(3\times2\)</td><td>\(3\)</td><td>\(6+3=9\)</td></tr>
<tr><td style="text-align:left">4</td><td>\(F(x)=\sigma(W^{[4]}a^{[3]}+b^{[4]})\)</td><td>\(2\times3\)</td><td>\(2\)</td><td>\(6+2=8\)</td></tr></tbody></table></div>
<p>Vul je die drie regels in elkaar in, dan krijg je het hele netwerk in één formule:</p>$$F(x)=\sigma\Big(W^{[4]}\,\sigma\big(W^{[3]}\,\sigma(W^{[2]}x+b^{[2]})+b^{[3]}\big)+b^{[4]}\Big)\in\mathbb R^2. \tag{10.11}$$
<p>Lees ze van binnen naar buiten: eerst laag 2, dan 3, dan 4. \(F\) heeft \(6+9+8=23\) parameters. Hoe je die kiest, zie je in de volgende les.</p>
<h2>Waarom \(\sigma\) nodig is</h2>
<p>Zonder \(\sigma\) smelten twee lagen samen tot één. Neem eerst \(2x+1\), en daarna \(3\) keer dat, min \(4\):</p>
$$3(2x+1)-4=6x-1$$
<p>Met matrices gaat het net zo: \(W^{[3]}(W^{[2]}x+b^{[2]})+b^{[3]}\) is opnieuw van de vorm \(Wx+b\). Hoeveel lagen je ook neemt, de grens tussen A en B blijft een rechte. Met \(\sigma\) tussen de lagen kan ze krom worden.</p><figure class="fig-plot"><div class="split"><div>${gebied(recht)}</div><div>${gebied(getraind)}</div></div></figure>
<h2>Wat elk neuron ziet</h2>
<p>De invoer van het netwerk is <b>één punt</b> van het vlak, dus twee getallen \(x_1\) en \(x_2\). Neem het punt \((0.3,\,0.4)\), een cirkel. Het getrainde netwerk van Figuur 10.3 geeft dan:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>laag 1 (invoer)</th><th>laag 2</th><th>laag 3</th><th>laag 4 (uitvoer)</th></tr></thead><tbody>
<tr>${NN.forward(getraind, [0.3, 0.4]).map((a) => `<td>${a.map((v) => v.toFixed(2)).join("<br>")}</td>`).join("")}</tr></tbody></table></div>
<p>Doe dat nu voor <b>elk</b> punt van het vlak, en kleur dat punt in elk neuron volgens de uitvoer: donker bij \(0\), blauw bij \(1\). Zo krijgt elk neuron een kaartje. De rode stip is telkens het punt \((0.3,\,0.4)\).</p><figure class="fig-plot">${H10_kaarten(getraind)}</figure>
<ul>
<li><b>Laag 1</b> rekent niets uit. Het bovenste neuron geeft \(x_1\) door, dus het kaartje wordt blauwer naar rechts. Het onderste geeft \(x_2\) door, dus blauwer naar boven.</li>
<li><b>Laag 2</b>: elk neuron is één schakelaar. Ze slaat om langs een <b>rechte</b>.</li>
<li><b>Laag 3</b> combineert die twee schakelaars. Zo ontstaan <b>kromme</b> grenzen.</li>
<li><b>Laag 4</b> combineert opnieuw. Het bovenste neuron is blauw bij de cirkels (A), het onderste bij de kruisjes (B).</li>
</ul></div>`,
    );
    ui.quiz(root, {
      q: "Een laag gaat van 5 naar 3 neuronen. Welke afmetingen hebben \\(W\\) en \\(b\\)?",
      opts: [
        "\\(W\\in\\mathbb{R}^{5\\times3}\\) en \\(b\\in\\mathbb{R}^5\\)",
        "\\(W\\in\\mathbb{R}^{3\\times5}\\) en \\(b\\in\\mathbb{R}^3\\)",
        "\\(W\\in\\mathbb{R}^{3\\times5}\\) en \\(b\\in\\mathbb{R}^5\\)",
      ],
      correct: 1,
      why: "\\(Wx\\) moet een vector met 3 componenten geven uit een \\(x\\) met 5 componenten. Dus heeft \\(W\\) 3 rijen en 5 kolommen. De bias hoort bij de huidige laag en heeft 3 componenten. Samen zijn dat \\(15+3=18\\) parameters.",
    });
  },
});
