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
    const fout = (p) => NN_X.filter((_, n) => !juist(p, n)).length;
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
<p>Met matrices gaat het net zo: \(W^{[3]}(W^{[2]}x+b^{[2]})+b^{[3]}\) is opnieuw van de vorm \(Wx+b\). Hoeveel lagen je ook neemt, de grens tussen A en B blijft een rechte. Met \(\sigma\) tussen de lagen kan ze krom worden.</p><figure class="fig-plot"><div class="split"><div>${gebied(recht)}</div><div>${gebied(getraind)}</div></div><figcaption>Links zonder \(\sigma\) tussen de lagen: een rechte grens, met ${fout(recht)} punten fout (rood). Rechts het netwerk van Figuur 10.3: een kromme grens, alles juist.</figcaption></figure>
<h2>Een punt door het netwerk</h2>
<p>Hier reken je \(F(x)\) laag per laag uit voor \(x=\begin{bmatrix}0.3\\0.4\end{bmatrix}\), een punt van categorie A. De gewichten zijn al getraind. In elk bolletje staat de uitvoer van dat neuron.</p></div>`,
    );
    /* speler: voorwaartse doorgang door het getrainde 2 → 2 → 3 → 2 netwerk */
    {
      const P = getraind;
      const x = [0.3, 0.4],
        a = NN.forward(P, x);
      const z = P.W.map((M, l) =>
        M.map((row, i) => row.reduce((s, w, j) => s + w * a[l][j], P.b[l][i])),
      );
      const box = add(root, '<figure class="fig-plot"></figure>');
      const pic = add(box, '<div style="text-align:center"></div>');
      const txt = add(
        box,
        '<div style="margin-top:10px;font-size:14px"></div>',
      );
      const host = add(box, "<div></div>");
      const v = (q) => `[${q.map((t) => t.toFixed(3)).join(", ")}]`;
      const show = (k) => {
        pic.innerHTML = NN_diagram([2, 2, 3, 2], a, k);
        if (k === 0)
          txt.innerHTML = `<p style="margin:0">Laag 1 geeft de invoer door, x = ${v(a[0])}.</p>`;
        else {
          const W = P.W[k - 1],
            b = P.b[k - 1];
          txt.innerHTML =
            `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;overflow-x:auto">` +
            ui.matrix(W, { d: 2, label: `W<sup>[${k + 1}]</sup> =` }) +
            ui.matrix(
              b.map((t) => [t]),
              { d: 2, label: `b<sup>[${k + 1}]</sup> =` },
            ) +
            `</div><p style="margin:8px 0 0">Laag ${k + 1} berekent z = W<sup>[${k + 1}]</sup>a + b<sup>[${k + 1}]</sup> = ${v(z[k - 1])} en geeft σ(z) = ${v(a[k])} door.` +
            (k === 3
              ? ` Dat is F(x). De eerste component is de grootste, dus het netwerk kiest categorie A, zoals het hoort.`
              : "") +
            `</p>`;
        }
        ui.typeset(txt);
      };
      ui.stepper(host, 4, show, {
        label: "laag",
        fmt: (i) => i + 1,
        speed: 1600,
      });
    }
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
