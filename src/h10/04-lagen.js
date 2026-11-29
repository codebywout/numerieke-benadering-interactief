/* =====================================================================
   Hoofdstuk 10 · stap 4: Lagen van neuronen en het netwerk van Figuur 10.3
   ===================================================================== */
lessons.push({
  id: 'h10-lagen', title: 'Lagen van neuronen',
  lead: 'Elke laag doet hetzelfde: een matrix-vectorproduct, een verschuiving en de activatiefunctie.',
  build(root) {
    add(root, tex`<div class="prose">
<p>In Figuur 10.3 is elk bolletje een <b>neuron</b> en elke kolom neuronen een <b>laag</b>. Elk neuron geeft één reëel getal door aan alle neuronen van de volgende laag. Daar maakt elk neuron zijn eigen gewogen som van die getallen, telt er zijn eigen bias bij op, en past de activatiefunctie toe.</p>
<p>Verzamel de uitvoer van de vorige laag in een vector \(x\). Dan is de uitvoer van de huidige laag</p>
$$\sigma(Wx+b), \tag{10.10}$$
<p>met \(W\) de <b>gewichten</b> en \(b\) de <b>bias</b>. Neuron \(i\) berekent dus \(\sigma\big(\sum_jw_{ij}x_j+b_i\big)\). (We schrijven \(\sigma\) zowel voor de scalaire functie als voor de versie die op elke component apart werkt.)</p></div>`);
    add(root, B('samenvatting', ': afmetingen van één laag', tex`<ul><li>\(W\) heeft evenveel <b>kolommen</b> als neuronen in de <em>vorige</em> laag.</li>
<li>\(W\) heeft evenveel <b>rijen</b> als neuronen in de <em>huidige</em> laag; \(b\) heeft evenveel componenten.</li>
<li>Een laag van \(n_{\text{in}}\) naar \(n_{\text{uit}}\) neuronen heeft dus \(n_{\text{uit}}\,n_{\text{in}}+n_{\text{uit}}\) parameters.</li></ul>`));
    add(root, B('voorbeeld', ': één laag uitrekenen', tex`<p><b>Gegeven.</b> \(x=[1\ \ 2]^T\), \(W=\begin{bmatrix}1&-1\\0.5&0.5\end{bmatrix}\), \(b=[0\ \ {-1}]^T\), sigmoïde \(\sigma\).</p>
<h4>1. Gewogen som plus bias</h4>
$$\begin{aligned}z=Wx+b&=\begin{bmatrix}1\cdot1-1\cdot2+0\\0.5\cdot1+0.5\cdot2-1\end{bmatrix}\\&=\begin{bmatrix}-1\\0.5\end{bmatrix}.\end{aligned}$$
<h4>2. Activatie, per component</h4>
$$\sigma(z)=\begin{bmatrix}\sigma(-1)\\\sigma(0.5)\end{bmatrix}\approx\begin{bmatrix}0.269\\0.622\end{bmatrix}.$$
<p>Die twee getallen zijn de invoer van de volgende laag.</p>`));
    add(root, B('voorbeeld', ': twee lagen zonder activatie', tex`<p><b>Gegeven.</b> Twee lagen zonder activatiefunctie: \(W^{[2]}(W^{[1]}x+b^{[1]})+b^{[2]}\).</p>
<h4>Uitwerking</h4>
$$\begin{aligned}&W^{[2]}(W^{[1]}x+b^{[1]})+b^{[2]}\\&\quad=\underbrace{(W^{[2]}W^{[1]})}_{W}\,x+\underbrace{(W^{[2]}b^{[1]}+b^{[2]})}_{b}.\end{aligned}$$
<p>Dat is opnieuw één affiene afbeelding \(Wx+b\). Hoeveel lineaire lagen je ook stapelt, het model wordt niet rijker.</p>
<p><b>Besluit.</b> De niet-lineaire activatiefunctie tussen de lagen is wat diepte zinvol maakt.</p>`));

    add(root, tex`<div class="prose"><h2>Het netwerk van Figuur 10.3</h2>
<p>Vier lagen, met \(2\to2\to3\to2\) neuronen. De invoerlaag heeft twee neuronen, omdat elk datapunt twee coördinaten heeft. De lagen nummeren we vanaf 1, zodat de eerste gewichten \(W^{[2]}\) heten.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data"><thead><tr><th>laag</th><th>neuronen</th><th>gewichten</th><th>bias</th><th>uitvoer</th></tr></thead><tbody>
<tr><td>1 (invoer)</td><td>2</td><td>–</td><td>–</td><td>\(x\in\mathbb{R}^2\)</td></tr>
<tr><td>2</td><td>2</td><td>\(W^{[2]}\in\mathbb{R}^{2\times2}\)</td><td>\(b^{[2]}\in\mathbb{R}^2\)</td><td>\(\sigma(W^{[2]}x+b^{[2]})\)</td></tr>
<tr><td>3</td><td>3</td><td>\(W^{[3]}\in\mathbb{R}^{3\times2}\)</td><td>\(b^{[3]}\in\mathbb{R}^3\)</td><td>\(\sigma(W^{[3]}a^{[2]}+b^{[3]})\)</td></tr>
<tr><td>4 (uitvoer)</td><td>2</td><td>\(W^{[4]}\in\mathbb{R}^{2\times3}\)</td><td>\(b^{[4]}\in\mathbb{R}^2\)</td><td>\(F(x)\in\mathbb{R}^2\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Laag per laag uitgeschreven:</p>
$$\begin{aligned}a^{[2]}&=\sigma(W^{[2]}x+b^{[2]}),\\a^{[3]}&=\sigma(W^{[3]}a^{[2]}+b^{[3]}),\\F(x)&=\sigma(W^{[4]}a^{[3]}+b^{[4]}).\end{aligned} \tag{10.11}$$
<p>In één formule, zoals in de cursus:</p>
$$\begin{aligned}F(x)=\sigma\Big(&W^{[4]}\,\sigma\big(W^{[3]}\,\sigma(W^{[2]}x+b^{[2]})\\&+b^{[3]}\big)+b^{[4]}\Big).\end{aligned}$$
<p>Lees dit van binnen naar buiten: dat is precies de volgorde waarin je het uitrekent (de <b>voorwaartse doorgang</b>).</p></div>`);
    add(root, B('voorbeeld', ': tel de parameters van het netwerk', tex`<p><b>Gegeven.</b> Architectuur \(2\to2\to3\to2\), met bias in elke laag na de invoer.</p>
<h4>Per laag: gewichten plus bias</h4>
$$\begin{aligned}&\underbrace{2\cdot2+2}_{\text{laag 2}}+\underbrace{3\cdot2+3}_{\text{laag 3}}+\underbrace{2\cdot3+2}_{\text{laag 4}}\\&\quad=6+9+8=23.\end{aligned}$$
<p><b>Besluit.</b> \(F\) hangt af van 23 parameters. Die vormen samen de vector \(c\in\mathbb{R}^{23}\) die we in de volgende stap optimaliseren.</p>`));

    // ---- demo: voorwaartse doorgang met vaste gewichten ----
    const d = ui.demo(root, 'Experiment', 'Voorwaartse doorgang door het 2 → 2 → 3 → 2 netwerk',
      'Gewichten van een netwerk dat al getraind is op de punten van Figuur 10.1. Kies een invoerpunt; je ziet de uitvoer van elke laag.');
    const Yt = NN_LAB.map(l => (l === 0 ? [1, 0] : [0, 1]));
    const snaps = NN.train([2, 2, 3, 2], 3, NN_X, Yt, 3000, 3000);
    const P = snaps[snaps.length - 1].p;
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let x1 = 0.2, x2 = 0.3;
    const vec = v => `[${v.map(q => nl(q, 3)).join(', ')}]`;
    const draw = () => {
      const a = NN.forward(P, [x1, x2]), F = a[3];
      out.innerHTML = `<div class="scroll-x"><table class="data"><thead><tr><th>laag</th><th>uitvoer a</th></tr></thead><tbody>
        <tr><td>1 (invoer)</td><td>${vec(a[0])}</td></tr><tr><td>2</td><td>${vec(a[1])}</td></tr><tr><td>3</td><td>${vec(a[2])}</td></tr><tr class="new"><td>4: F(x)</td><td>${vec(F)}</td></tr></tbody></table></div>
        <div class="readout"><span class="chip ${F[0] > F[1] ? 'good' : 'warn'}"><b>klasse</b>${F[0] > F[1] ? 'A (F₁ > F₂)' : 'B (F₂ > F₁)'}</span></div>`;
    };
    ui.slider(c, { label: 'x₁', min: 0, max: 1, step: 0.01, value: 0.2, fmt: v => v.toFixed(2) }, v => { x1 = v; draw(); });
    ui.slider(c, { label: 'x₂', min: 0, max: 1, step: 0.01, value: 0.3, fmt: v => v.toFixed(2) }, v => { x2 = v; draw(); });
    draw();
    ui.quiz(root, { q: 'Een laag gaat van 5 naar 3 neuronen. Welke afmetingen hebben \\(W\\) en \\(b\\)?',
      opts: ['\\(W\\in\\mathbb{R}^{5\\times3}\\), \\(b\\in\\mathbb{R}^5\\)', '\\(W\\in\\mathbb{R}^{3\\times5}\\), \\(b\\in\\mathbb{R}^3\\)', '\\(W\\in\\mathbb{R}^{3\\times5}\\), \\(b\\in\\mathbb{R}^5\\)'], correct: 1,
      why: '\\(Wx\\) moet een vector met 3 componenten geven uit een \\(x\\) met 5 componenten: 3 rijen, 5 kolommen. De bias hoort bij de huidige laag: 3 componenten. Samen \\(15+3=18\\) parameters.' });
  },
});
