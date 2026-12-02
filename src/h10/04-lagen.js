/* =====================================================================
   Hoofdstuk 10 · stap 4: Lagen van neuronen en het netwerk van Figuur 10.3
   (§10.2.2, §10.2.3)
   ===================================================================== */

lessons.push({
  id: "h10-lagen",
  title: "Lagen van neuronen",
  lead: "Wat doet één laag van een neuraal netwerk? Ze vermenigvuldigt met een matrix, telt er een vector bij op en past de activatiefunctie toe. Een netwerk zet zulke lagen achter elkaar.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In Figuur 10.3 hieronder is elk bolletje een <b>neuron</b> en elke kolom neuronen een <b>laag</b>. Elk neuron geeft één reëel getal af. Dat getal gaat naar elk neuron van de volgende laag. Daar maakt elk neuron zijn eigen gewogen som van de getallen die binnenkomen. Het telt er zijn eigen bias bij op. Op het resultaat past het de activatiefunctie toe, hier de sigmoïde. Zo gaat de invoer laag per laag door het netwerk, tot de laatste laag de uitvoer geeft.</p>
<figure class="fig-plot" style="text-align:center">${NN_diagram([2, 2, 3, 2])}<figcaption>Figuur 10.3. Een netwerk met 4 lagen. Laag 1 is de invoerlaag, laag 4 de uitvoerlaag.</figcaption></figure>

<h2>Eén laag in formules</h2>
<p>Verzamel de getallen die de vorige laag afgeeft in een vector \(x\). Dat is de invoer van de huidige laag. De uitvoer van de huidige laag is dan</p>
$$\sigma(Wx+b), \tag{10.10}$$
<p>met \(W\) een matrix en \(b\) een vector. De matrix \(W\) bevat de <b>gewichten</b> en de vector \(b\) de <b>bias</b>. Neuron \(i\) berekent dus</p>
$$\sigma\Big(\sum_jw_{ij}x_j+b_i\Big),$$
<p>waarbij de som loopt over alle elementen van \(x\). We schrijven \(\sigma\) zowel voor de functie van één getal als voor de versie die op elke component van een vector apart werkt. Dat is een licht misbruik van notatie, maar het leest veel makkelijker.</p>
<p>De afmetingen volgen uit de lagen. \(W\) heeft evenveel kolommen als er neuronen zijn in de vorige laag, want die leveren \(x\). \(W\) heeft evenveel rijen als er neuronen zijn in de huidige laag. Ook \(b\) heeft evenveel componenten als de huidige laag neuronen heeft. Een laag van \(n_{\text{in}}\) naar \(n_{\text{uit}}\) neuronen heeft dus \(n_{\text{uit}}n_{\text{in}}+n_{\text{uit}}\) parameters.</p>

<h2>Een laag uitrekenen</h2>
<p>Neem de invoer \(x\), de gewichten \(W\) en de bias \(b\) hieronder, met de sigmoïde als activatiefunctie.</p>
$$x=\begin{bmatrix}1\\2\end{bmatrix},\qquad W=\begin{bmatrix}1&-1\\0.5&0.5\end{bmatrix},\qquad b=\begin{bmatrix}0\\-1\end{bmatrix}$$
<p>Eerst bereken je de gewogen som plus de bias. Daarna pas je de sigmoïde toe op elke component.</p>
$$Wx+b=\begin{bmatrix}1-2+0\\0.5+1-1\end{bmatrix}=\begin{bmatrix}-1\\0.5\end{bmatrix},\qquad \sigma(Wx+b)\approx\begin{bmatrix}0.269\\0.622\end{bmatrix}$$
<p>Die twee getallen zijn de invoer van de volgende laag.</p>
<p>Zonder activatiefunctie zou een netwerk niets winnen bij meer lagen. Twee lagen geven dan</p>
$$\begin{aligned}&W^{[2]}(W^{[1]}x+b^{[1]})+b^{[2]}\\&\quad=(W^{[2]}W^{[1]})\,x+(W^{[2]}b^{[1]}+b^{[2]}).\end{aligned}$$
<p>Dat is opnieuw één laag van de vorm \(Wx+b\). De niet-lineaire activatiefunctie tussen de lagen maakt het netwerk rijker.</p>

<h2>Het netwerk van Figuur 10.3</h2>
<p>We gebruiken dit netwerk voor de punten van Figuur 10.1. De invoerlaag heeft twee neuronen, omdat elk punt twee coördinaten heeft. De lagen zijn genummerd vanaf 1. De eerste gewichten horen bij laag 2 en heten dus \(W^{[2]}\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">laag</th><th>neuronen</th><th>gewichten</th><th>bias</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1, invoer</td><td>2</td><td></td><td></td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>2</td><td>\(W^{[2]}\in\mathbb R^{2\times2}\)</td><td>\(b^{[2]}\in\mathbb R^2\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>3</td><td>\(W^{[3]}\in\mathbb R^{3\times2}\)</td><td>\(b^{[3]}\in\mathbb R^3\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">4, uitvoer</td><td>2</td><td>\(W^{[4]}\in\mathbb R^{2\times3}\)</td><td>\(b^{[4]}\in\mathbb R^2\)</td></tr></tbody></table></div>
<p>De uitvoer van laag 2 is \(\sigma(W^{[2]}x+b^{[2]})\in\mathbb R^2\). Die gaat naar de drie neuronen van laag 3. Laag 3 geeft dus \(\sigma\big(W^{[3]}\sigma(W^{[2]}x+b^{[2]})+b^{[3]}\big)\in\mathbb R^3\). De uitvoerlaag maakt daar twee getallen van. De uitvoer van het hele netwerk is</p>
$$F(x)=\sigma\Big(W^{[4]}\,\sigma\big(W^{[3]}\,\sigma(W^{[2]}x+b^{[2]})+b^{[3]}\big)+b^{[4]}\Big)\in\mathbb R^2. \tag{10.11}$$
<p>Lees die formule van binnen naar buiten. Dat is de volgorde waarin je ze uitrekent. Elke laag doet een matrix-vectorproduct, telt de bias op en past \(\sigma\) toe.</p>
<p>Hoeveel parameters heeft \(F\)? Tel per laag de gewichten en de bias.</p>
$$\underbrace{2\cdot2+2}_{\text{laag 2}}+\underbrace{3\cdot2+3}_{\text{laag 3}}+\underbrace{2\cdot3+2}_{\text{laag 4}}=6+9+8=23$$
<p>De functie \(F\) hangt dus af van 23 parameters. In de volgende les kiezen we die zo dat \(F\) de punten van Figuur 10.1 goed scheidt.</p>

<h2>De speler</h2>
<p>De speler rekent \(F(x)\) laag per laag uit voor het punt \(x=[0.3\ \ 0.4]^T\) van categorie A. De gewichten komen van een netwerk dat al getraind is op de punten van Figuur 10.1. In elk bolletje staat het getal dat het neuron afgeeft. Onder de figuur zie je de gewogen som plus bias \(z\) en de uitvoer \(\sigma(z)\) van de laag die aan de beurt is.</p></div>`,
    );
    /* speler: voorwaartse doorgang door het getrainde 2 → 2 → 3 → 2 netwerk */
    {
      const Yt = NN_LAB.map((l) => (l === 0 ? [1, 0] : [0, 1]));
      const P = NN.train([2, 2, 3, 2], 3, NN_X, Yt, 3000, 3000).at(-1).p;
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
