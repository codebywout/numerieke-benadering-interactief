/* =====================================================================
   Hoofdstuk 2 · stap 1: Orthogonale en scheve basissen (§2.1)
   ===================================================================== */
lessons.push({
  id: 'h2-basissen', title: 'Orthogonale en scheve basissen',
  lead: 'Waarom werk je liefst met loodrechte basisvectoren? Omdat inwendige producten, coëfficiënten en normen dan eenvoudig worden, en omdat kleine fouten niet uitvergroot worden. Een scheve basis kan een fout van 1% opblazen tot een veelvoud.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een vector is een lijst getallen, die je kan tekenen als een pijl. Een deelruimte beschrijf je met een paar basisvectoren. Elke vector van die deelruimte is dan een combinatie van de basisvectoren, met coëfficiënten.</p>
<p>Staan de basisvectoren loodrecht op elkaar, dan is alles eenvoudig. Je vindt elke coëfficiënt apart met één inwendig product. Wijzen twee basisvectoren bijna dezelfde kant op, dan wordt het gevaarlijk. De coëfficiënten worden groot en heffen elkaar bijna op. Een kleine fout op één ervan geeft dan een grote fout op het resultaat. Dit hoofdstuk leert hoe je van een scheve basis een loodrechte maakt, en hoe je daarmee de beste benadering van een vector berekent.</p>

<h2>Waarover gaat dit hoofdstuk?</h2>
<p>Dit hoofdstuk gaat over het benaderen van vectoren in deelruimten van \(\mathbb{C}^m\), de \(m\)-dimensionale vectorruimte over de complexe getallen. Deze les toont het belang van orthogonale basissen. De volgende les gaat over projectoren. Dat begrip staat centraal in de hele methode. Daarna komen algoritmes die een basis van een deelruimte vervangen door een orthonormale basis. De laatste les zoekt de beste benadering van een vector in een deelruimte.</p>
<p>In \(\mathbb{C}^m\) definieer je het inwendig product</p>
$$(x,y)=x^*y=\sum_{i=1}^{m}\overline{x}_iy_i,\qquad x,y\in\mathbb{C}^m.$$
<p>Hier is \(x^*\) de complex toegevoegde getransponeerde van \(x\). De bijbehorende norm is de 2-norm,</p>
$$\|x\|_2=\sqrt{(x,x)}=\sqrt{x^*x}=\sqrt{\sum_{i=1}^{m}|x_i|^2},\qquad x\in\mathbb{C}^m,$$
<p>waarbij \(|\cdot|\) de modulus is. Appendix A geeft een overzicht van termen, definities en eigenschappen van complexe vectoren en matrices.</p>
<p>Alles in dit hoofdstuk geldt ook in de Euclidische ruimte \(\mathbb{R}^m\). Een Euclidische ruimte is een eindigdimensionale vectorruimte over de reële getallen. De factorisaties en algoritmes zijn zo opgebouwd dat reële invoer reële uitvoer geeft, met enkel bewerkingen op reële getallen. In de tekeningen en de meetkundige uitleg werken we daarom altijd met reële matrices.</p>

<h2>Basis en grammatrix</h2>
<p>Neem een deelruimte \(\mathcal D\subseteq\mathbb{C}^m\). Vectoren \(a_1,\ldots,a_n\) met \(n\le m\) vormen een <b>basis</b> van \(\mathcal D\) als ze lineair onafhankelijk zijn en</p>
$$\langle a_1,\ldots,a_n\rangle:=\Bigl\{\sum_{i=1}^{n}c_ia_i\;\Big|\;c_i\in\mathbb{C},\ i=1,\ldots,n\Bigr\}=\mathcal D. \tag{2.1}$$
<p>Je noemt \(n\) de dimensie van \(\mathcal D\). Zet de basisvectoren in een matrix \(A=[a_1\ \cdots\ a_n]\in\mathbb{C}^{m\times n}\). Dan zegt (2.1) hetzelfde als \(R(A)=\mathcal D\). Hier is \(R(\cdot)\) het bereik of de kolomruimte.</p></div>`);
    add(root, B('definitie', ' 2.1.1: orthogonale en orthonormale basis', tex`<p>Een basis heet <b>orthogonaal</b>, respectievelijk <b>orthonormaal</b>, als de basisvectoren \(a_1,\ldots,a_n\) orthogonaal, respectievelijk orthonormaal zijn. Is een basis niet orthogonaal, dan heet ze een <b>scheve basis</b>.</p>`));
    add(root, tex`<div class="prose"><p>Een orthogonale basis heeft drie voordelen.</p>

<h2>Eerste voordeel, inwendig product en norm op de coëfficiënten</h2>
<p>Neem een basis \(a_1,\ldots,a_n\) van \(\mathcal D\) en twee vectoren \(v,w\in\mathcal D\), geschreven als</p>
$$v=Ac=\sum_{i=1}^{n}c_ia_i,\qquad w=Ad=\sum_{i=1}^{n}d_ia_i. \tag{2.2}$$
<p>Werk het inwendig product uit. Elke term \(\overline c_i\,a_i^*a_j\,d_j\) komt erin voor.</p>
$$(v,w)=v^*w=\Bigl(\sum_{i=1}^{n}\overline{c}_ia_i^*\Bigr)\Bigl(\sum_{j=1}^{n}d_ja_j\Bigr)=c^*Gd$$
<p>Hier is \(G\) de <b>grammatrix</b> van de basis.</p>
$$G=\begin{bmatrix}a_1^*a_1&\cdots&a_1^*a_n\\\vdots&\ddots&\vdots\\a_n^*a_1&\cdots&a_n^*a_n\end{bmatrix}=A^*A \tag{2.3}$$
<p>Is de basis orthogonaal, dan is \(G\) een diagonaalmatrix. Is ze orthonormaal, dan is \(G=I_n\). In dat laatste geval is</p>
$$v^*w=c^*d=\sum_{i=1}^{n}\overline{c}_id_i\qquad\text{en}\qquad\|v\|_2=\sqrt{v^*v}=\sqrt{c^*c}=\|c\|_2. \tag{2.4}$$
<p>Je kan inwendig product en norm dus berekenen op de vectoren van coëfficiënten.</p>

<h2>Tweede voordeel, coëfficiënten zonder stelsel</h2>
<p>Stel dat je de coëfficiënten \(c_i\) van \(v\) in (2.2) niet kent en wil berekenen. Vermenigvuldig de gelijkheid links met \(a_j^*\), voor een \(j\in\{1,\ldots,n\}\). Dat is het inwendig product van beide leden met \(a_j\).</p>
$$\sum_{i=1}^{n}(a_j^*a_i)\,c_i=a_j^*v$$
<p>Schrijf die gelijkheid voor \(j=1,\ldots,n\) onder elkaar. In matrixvorm wordt dat</p>
$$Gc=A^*v. \tag{2.5}$$
<p>Om de coëfficiënten te vinden, moet je dus een stelsel oplossen. Later blijkt dat het normaalstelsel te zijn. Bij een orthogonale basis is er een zeer eenvoudige uitdrukking. De \(j\)-de vergelijking wordt dan \((a_j^*a_j)\,c_j=a_j^*v\), dus</p>
$$c_j=\frac{a_j^*v}{a_j^*a_j}=\frac{a_j^*v}{\|a_j\|_2^2},\qquad j=1,\ldots,n.$$
<p>Is de basis ook orthonormaal, dan is gewoon \(c_j=a_j^*v\).</p>
<h2>Een klein voorbeeld, scheef tegenover orthonormaal</h2>
<p>Schrijf \(v=(3,1)\) als combinatie van de basis \(a_1=(1,0)\) en \(a_2=(1,1)\). Je zoekt dus \(c_1\) en \(c_2\) zodat</p>
$$v=c_1a_1+c_2a_2.$$
<figure class="h2-fig-scheef" style="max-width:360px;margin:8px 0"></figure>
<p><b>Stap 1.</b> De basis is scheef, want \(a_1^Ta_2=1\neq0\). Bereken de grammatrix en het rechterlid van (2.5).</p>
$$G=\begin{bmatrix}a_1^Ta_1&a_1^Ta_2\\a_2^Ta_1&a_2^Ta_2\end{bmatrix}=\begin{bmatrix}1&1\\1&2\end{bmatrix}$$
$$A^Tv=\begin{bmatrix}a_1^Tv\\a_2^Tv\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}$$
<p><b>Stap 2.</b> Los het stelsel \(Gc=A^Tv\) op.</p>
$$\begin{aligned}c_1+c_2&=3\\c_1+2c_2&=4\end{aligned}$$
<p>Trek de eerste vergelijking af van de tweede. Dan is \(c_2=1\) en dus \(c_1=2\).</p>
$$v=2a_1+a_2$$
<p>De figuur toont die som. Twee keer \(a_1\), en dan nog eens \(a_2\), brengt je bij \(v\).</p>
<p><b>Stap 3.</b> Probeer de snelle formule voor een orthogonale basis.</p>
$$\begin{aligned}c_1&=\frac{a_1^Tv}{\|a_1\|_2^2}=\frac31=3\\[4pt]c_2&=\frac{a_2^Tv}{\|a_2\|_2^2}=\frac42=2\end{aligned}$$
<p>Dat geeft \(3a_1+2a_2=(5,2)\). Dat is niet \(v\). De formule werkt dus niet, want ze geldt enkel voor een orthogonale basis.</p>
<p><b>Stap 4.</b> Neem nu de orthonormale basis \(q_1=(1,0)\) en \(q_2=(0,1)\) van hetzelfde vlak. Dan heb je geen stelsel nodig. Elke coëfficiënt is één inwendig product.</p>
$$\begin{aligned}c_1&=q_1^Tv=3\\c_2&=q_2^Tv=1\end{aligned}$$
<p>Dus is \(v=3q_1+q_2\).</p>
<p>Ook (2.4) klopt. De norm van de coëfficiënten is de norm van \(v\).</p>
$$c_1^2+c_2^2=3^2+1^2=10=\|v\|_2^2$$

<h2>Derde voordeel, numerieke stabiliteit</h2>
<p>Neem een basis \(a_1,\ldots,a_n\) en stel de volgende vraag. Gegeven de coëfficiënten \(c_i\), bereken \(v=\sum_{i=1}^{n}c_ia_i\). Dat is het matrix-vectorproduct \(Ac\). Het conditiegetal voor relatieve fouten van dat product is begrensd door het conditiegetal \(\kappa(A)=\|A\|_2\|A^+\|_2\). Zie Voorbeeld B.1 in Appendix B. Bij een scheve basis kan dat probleem zeer slecht geconditioneerd zijn, zoals Voorbeeld 2.1 toont. Dan verwacht je grote relatieve fouten, ook met een achterwaarts stabiel algoritme.</p>
<p>Ook het omgekeerde probleem, de coëfficiënten \(c\) bepalen voor een gegeven \(v\), is bij een scheve basis slecht geconditioneerd als \(\kappa(G)\) groot is. Bij een orthonormale basis is daarentegen \(\kappa(A)=1\) en \(\kappa(G)=1\).</p>

<h2>Voorbeeld 2.1, bijna evenwijdige basisvectoren</h2>
<p>Dit voorbeeld toont wat er misgaat als twee basisvectoren bijna dezelfde kant op wijzen. Neem het vlak \(\mathcal D=\{(v_1,v_2,v_3)\in\mathbb{R}^3\mid v_2=v_3\}\) met de basis</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\qquad a_2=\begin{bmatrix}1\\\eta\\\eta\end{bmatrix},\qquad\eta\gt0. \tag{2.6}$$
<p>Die basis is scheef, want \(a_1^Ta_2=1\). Hoe kleiner \(\eta\), hoe dichter \(a_2\) bij \(a_1\) ligt.</p>
<p><b>Stap 1.</b> Meet hoe scheef de basis is. De hoek tussen \(x\) en \(y\) is</p>
$$\theta=\arccos\frac{x^Ty}{\|x\|_2\|y\|_2}.$$
<p>Zet \(A=[a_1\ a_2]\) en \(G=A^TA\). De tabel geeft \(\theta\), \(\kappa(A)\) en \(\kappa(G)\). Dat is Tabel 2.1 van de cursus.</p></div>`);
    {
      const fig = root.querySelector('.h2-fig-scheef');
      const S = 80, X = x => 30 + x * S, Y = y => 150 - y * S;
      const arr = (x1, y1, x2, y2, col, w, dash) => {
        const ang = Math.atan2(Y(y2) - Y(y1), X(x2) - X(x1)), L = 10, h = 4.5, px = X(x2), py = Y(y2);
        const bx = px - L * Math.cos(ang), by = py - L * Math.sin(ang);
        return `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w}${dash ? ';stroke-dasharray:5 4' : ''}"/><polygon points="${px},${py} ${bx - h * Math.sin(ang)},${by + h * Math.cos(ang)} ${bx + h * Math.sin(ang)},${by - h * Math.cos(ang)}" style="fill:${col}"/>`;
      };
      const t = (x, y, s, col, anchor) => `<text x="${X(x)}" y="${Y(y)}" text-anchor="${anchor || 'middle'}" style="fill:${col};font-size:15px;font-style:italic">${s}</text>`;
      const MUT = 'var(--muted)';
      fig.innerHTML = `<svg viewBox="0 0 330 175" width="100%" role="img" aria-label="de vectoren a1, a2 en v, met v gelijk aan twee keer a1 plus a2">
<line x1="${X(-0.3)}" y1="${Y(0)}" x2="${X(3.7)}" y2="${Y(0)}" style="stroke:var(--line);stroke-width:1"/><line x1="${X(0)}" y1="${Y(-0.15)}" x2="${X(0)}" y2="${Y(1.6)}" style="stroke:var(--line);stroke-width:1"/>
${arr(1, 0, 2, 0, MUT, 1.6, true)}${arr(2, 0, 3, 1, MUT, 1.6, true)}
${arr(0, 0, 3, 1, 'var(--warm)', 2.4)}${arr(0, 0, 1, 0, 'var(--accent)', 2.6)}${arr(0, 0, 1, 1, 'var(--accent)', 2.6)}
${t(0.5, -0.25, 'a₁', 'var(--accent)')}${t(0.82, 1.08, 'a₂', 'var(--accent)', 'end')}${t(2.98, 1.12, 'v', 'var(--warm)', 'end')}${t(2, -0.25, '2a₁', MUT)}${t(2.62, 0.38, '+a₂', MUT, 'start')}
</svg>`;
    }
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Tabel 2.1, conditiegetallen bij basis 2.6" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">\(\eta\)</th><th scope="col">\(10^{-1}\)</th><th scope="col">\(10^{-2}\)</th><th scope="col">\(10^{-3}\)</th><th scope="col">\(10^{-4}\)</th><th scope="col">\(10^{-5}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(\theta\)</td><td>\(1.4049\cdot10^{-1}\)</td><td>\(1.4141\cdot10^{-2}\)</td><td>\(1.4142\cdot10^{-3}\)</td><td>\(1.4142\cdot10^{-4}\)</td><td>\(1.4142\cdot10^{-5}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\kappa(A)\)</td><td>\(1.4213\cdot10^{1}\)</td><td>\(1.4143\cdot10^{2}\)</td><td>\(1.4142\cdot10^{3}\)</td><td>\(1.4142\cdot10^{4}\)</td><td>\(1.4142\cdot10^{5}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\kappa(G)\)</td><td>\(2.0202\cdot10^{2}\)</td><td>\(2.0002\cdot10^{4}\)</td><td>\(2.0000\cdot10^{6}\)</td><td>\(2.0000\cdot10^{8}\)</td><td>\(2.0000\cdot10^{10}\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>De hoek wordt klein, ongeveer \(\sqrt2\,\eta\). De conditiegetallen worden groot.</p>
$$\kappa(A)\approx\frac{\sqrt2}{\eta},\qquad\kappa(G)\approx\frac{2}{\eta^2}=\kappa(A)^2$$
<p>Reken het na voor \(\eta=0.1\).</p>
$$G=\begin{bmatrix}1&1\\1&1.02\end{bmatrix},\qquad\lambda_1=2.01005,\quad\lambda_2=0.00995$$
<p>Dus is \(\kappa(G)=\lambda_1/\lambda_2\approx202\). De singuliere waarden van \(A\) zijn \(\sqrt{\lambda_1}\) en \(\sqrt{\lambda_2}\), dus \(\kappa(A)=\sqrt{202}\approx14.2\).</p>
<p><b>Stap 2.</b> Schrijf \(v=(1,1,1)\in\mathcal D\) in de basis. Uit \(c_1a_1+c_2a_2=v\) volgen twee vergelijkingen.</p>
$$\begin{aligned}c_1+c_2&=1\\c_2\,\eta&=1\end{aligned}$$
<p>De oplossing is</p>
$$v=\underbrace{\Bigl(1-\frac1\eta\Bigr)}_{c_1}a_1+\underbrace{\frac1\eta}_{c_2}a_2. \tag{2.7}$$
<p>Beide coëfficiënten zijn groot en hebben een verschillend teken. Voor \(\eta=0.1\) is \(v=-9a_1+10a_2\). De figuur toont het vlak \(\mathcal D\) op ware grootte. Je gaat eerst tien keer \(a_2\) ver naar rechts, en dan negen keer \(a_1\) bijna even ver terug.</p>
<figure class="h2-fig-vb21" style="max-width:560px;margin:8px 0"></figure>
<p>Voor \(\eta=10^{-4}\) is het nog erger, met \(c_1=-9999\) en \(c_2=10000\).</p>
<p><b>Stap 3.</b> Zet een kleine fout op \(c_1\), bij \(\eta=10^{-4}\). Een relatieve fout van \(0.01\) betekent een fout van \(-99.99\) op \(c_1\). De fout op \(v\) is dan \(-99.99\,a_1\). Deel door \(\|v\|_2=\sqrt3\).</p>
$$\frac{\|\Delta v\|_2}{\|v\|_2}=\frac{99.99}{\sqrt3}\approx57.7$$
<p>Een fout van \(1\%\) op een coëfficiënt wordt zo een fout van bijna \(6000\%\) op \(v\). De oorzaak is een <b>gevaarlijke aftrekking</b>, in het Engels <em>catastrophic cancellation</em>. Je trekt twee ongeveer even grote getallen af waar fouten op zitten. Dan blaas je de relatieve fout op het resultaat op.</p>
<p><b>Stap 4.</b> Neem nu de orthonormale basis van hetzelfde vlak.</p>
$$q_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\qquad q_2=\begin{bmatrix}0\\1/\sqrt2\\1/\sqrt2\end{bmatrix}$$
<p>Hier is \(\kappa([q_1\ q_2])=1\). Elke coëfficiënt is één inwendig product.</p>
$$d_1=q_1^Tv=1,\qquad d_2=q_2^Tv=\sqrt2$$
<p>De coëfficiënten zijn klein, en \(d_1^2+d_2^2=3=\|v\|_2^2\), zoals (2.4) zegt. Een relatieve fout van \(0.01\) op \(d_1\) geeft nu een relatieve fout van \(0.01/\sqrt3\approx0.006\) op \(v\). De fout wordt dus niet opgeblazen. In de demo zie je hoe de fout groeit als \(\eta\) kleiner wordt.</p></div>`);
    {
      const fig = root.querySelector('.h2-fig-vb21');
      const eta = 0.1, h = Math.SQRT2 * eta, S = 46, X = x => 22 + x * S, Y = y => 103 - y * S;
      const arr = (x1, y1, x2, y2, col, w, dash) => {
        const ang = Math.atan2(Y(y2) - Y(y1), X(x2) - X(x1)), L = 12, hw = 5.5, px = X(x2), py = Y(y2);
        const bx = px - L * Math.cos(ang), by = py - L * Math.sin(ang);
        return `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w}${dash ? ';stroke-dasharray:5 4' : ''}"/><polygon points="${px},${py} ${bx - hw * Math.sin(ang)},${by + hw * Math.cos(ang)} ${bx + hw * Math.sin(ang)},${by - hw * Math.cos(ang)}" style="fill:${col}"/>`;
      };
      const t = (x, y, str, col, anchor) => `<text x="${X(x)}" y="${Y(y)}" text-anchor="${anchor || 'middle'}" style="fill:${col};font-size:19px;font-style:italic">${str}</text>`;
      const MUT = 'var(--muted)';
      fig.innerHTML = `<svg viewBox="0 0 520 130" width="100%" role="img" aria-label="het vlak D met a1, a2 en v; v is min negen keer a1 plus tien keer a2">
<line x1="${X(-0.3)}" y1="${Y(0)}" x2="${X(10.7)}" y2="${Y(0)}" style="stroke:var(--line);stroke-width:1"/>
${arr(0, 0, 10, 10 * h, MUT, 2, true)}${arr(10, 10 * h, 1, 10 * h, MUT, 2, true)}
${arr(0, 0, 1, Math.SQRT2, 'var(--warm)', 3)}${arr(0, 0, 1, 0, 'var(--accent)', 3.2)}${arr(0, 0, 1, h, 'var(--accent)', 3.2)}
${t(0.5, -0.45, 'a₁', 'var(--accent)')}${t(1.15, 0.22, 'a₂', 'var(--accent)', 'start')}${t(1.12, 1.45, 'v', 'var(--warm)', 'start')}${t(7, 0.45, '10a₂', MUT)}${t(5.5, 1.72, '−9a₁', MUT)}
</svg>`;
    }

    // ---- demo: eta ----
    add(root, tex`<div class="prose"><h2>Demo, hoe scheef mag een basis zijn?</h2>
<p>Schrijf \(v=(1,1,1)\) in de basis (2.6) en in de orthonormale basis \(q_1,q_2\). Geef elke coëfficiënt een fout van hoogstens 1%. Waar kan \(v\) dan terechtkomen? Kies \(\eta\).</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      // coördinaten in het vlak D: e1 en (0,1,1)/√2, dus a1=(1,0), a2=(1,√2η), q1=(1,0), q2=(0,1), v=(1,√2)
      const R2 = Math.SQRT2, V = [1, R2], NV = Math.sqrt(3), ETAS = [[1, '1'], [0.5, '0.5'], [0.2, '0.2'], [0.1, '0.1'], [0.05, '0.05'], [0.02, '0.02'], [0.01, '0.01']];
      const CORN = [[0.01, 0.01], [0.01, -0.01], [-0.01, 0.01], [-0.01, -0.01]];
      const recon = (b1, b2, c1, c2, e) => [V[0] + e[0] * c1 * b1[0] + e[1] * c2 * b2[0], V[1] + e[0] * c1 * b1[1] + e[1] * c2 * b2[1]];
      const worst = (b1, b2, c1, c2) => Math.max(...CORN.map(e => Math.hypot(e[0] * c1 * b1[0] + e[1] * c2 * b2[0], e[0] * c1 * b1[1] + e[1] * c2 * b2[1]))) / NV;
      const pct = x => (100 * x >= 10 ? (100 * x).toFixed(0) : (100 * x).toFixed(1)).replace('.', ',') + '%';
      const cf = x => (Math.abs(x) >= 10 ? x.toFixed(0) : x.toFixed(2)).replace('-', '−').replace('.', ',');
      c.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:14px">η</span><div role="group" aria-label="parameter eta" style="display:flex;gap:3px;flex-wrap:wrap">${ETAS.map(([v, t]) => `<button type="button" data-e="${v}" style="min-width:34px;height:28px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:13px;cursor:pointer;padding:0 6px;font-variant-numeric:tabular-nums">${t.replace('.', ',')}</button>`).join('')}</div></div>`);
      const dot = col => `<svg width="12" height="12" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><circle cx="6" cy="6" r="5" style="fill:${col}"/></svg>`;
      const rowH = (l, cls) => `<div style="display:flex;justify-content:space-between;font-size:13px;padding-top:4px"><span style="color:var(--muted)">${l}</span><b class="${cls}" style="font-variant-numeric:tabular-nums"></b></div>`;
      const card = (col, t, k) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 12px"><div style="font-size:13px;color:var(--muted);margin-bottom:4px">${dot(col)}${t}</div>${rowH('coëfficiënten', k + '-c')}<div style="border-top:1px solid var(--line);margin-top:6px">${rowH('grootste fout op v', k + '-e')}</div></div>`;
      out.innerHTML = `<div class="s-plot"></div><div class="split" style="margin-top:10px">${card('var(--warm)', 'scheve basis a₁, a₂', 's')}${card('var(--accent)', 'orthonormale basis q₁, q₂', 'o')}</div>`;
      const plot = out.querySelector('.s-plot'), q = k => out.querySelector('.' + k), bs = [...c.querySelectorAll('[data-e]')];
      const draw = eta => {
        const a2 = [1, R2 * eta], c1 = 1 - 1 / eta, c2 = 1 / eta, q1 = [1, 0], q2 = [0, 1];
        
        // uiterste uitkomsten: de twee verste hoekpunten van het foutgebied (een smal parallellogram)
        const seg = (b1, b2, c1, c2) => { const P = CORN.map(e => recon(b1, b2, c1, c2, e)); let best = [P[0], P[1]], d = -1; P.forEach(p => P.forEach(q => { const h = Math.hypot(p[0] - q[0], p[1] - q[1]); if (h > d) { d = h; best = [p, q]; } })); return best; };
        plot.innerHTML = ui.plot({ x: [-1.5, 3.5], y: [0.9, 1.9], xticks: [-1, 0, 1, 2, 3], yticks: [], xlabel: '', ylabel: '', height: 170, aria: 'v en de plaatsen waar v kan terechtkomen bij 1% fout op de coëfficiënten', series: [
          { pts: seg([1, 0], a2, c1, c2), color: 'color-mix(in srgb, var(--warm) 45%, transparent)', width: 14 },
          { pts: seg(q1, q2, 1, R2), color: 'color-mix(in srgb, var(--accent) 55%, transparent)', width: 14 },
          { pts: [V], noLine: true, marker: true, r: 4, color: 'var(--ink)' }] });
        q('s-c').textContent = `c₁ = ${cf(c1)}, c₂ = ${cf(c2)}`; q('o-c').textContent = `d₁ = 1, d₂ = 1,41`;
        const es = worst([1, 0], a2, c1, c2), eo = worst(q1, q2, 1, R2);
        q('s-e').textContent = pct(es); q('o-e').textContent = pct(eo);
        bs.forEach(b => { const on = +b.dataset.e === eta; b.style.background = on ? 'var(--ink)' : 'var(--surface)'; b.style.color = on ? 'var(--surface)' : 'var(--ink)'; b.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
      };
      c.addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (b) draw(+b.dataset.e); });
      draw(0.5);
    }

    add(root, tex`<div class="prose"><h2>Voorbeeld 2.2, de Krylovbasis</h2>
<p>In hoofdstuk 9 komt het algoritme van Arnoldi. Het berekent iteratief extreme eigenwaarden van een grote matrix \(M\in\mathbb{R}^{m\times m}\). Het zoekt benaderingen van eigenvectoren in een <b>Krylovruimte</b></p>
$$\mathcal K_n(M,v_0)=\langle v_0,Mv_0,M^2v_0,\ldots,M^{n-1}v_0\rangle,$$
<p>met \(v_0\) een willekeurig gekozen startvector en \(n\ll m\). Een voor de hand liggende basis bestaat uit de genormaliseerde vectoren \(a_i=M^{i-1}v_0/\|M^{i-1}v_0\|_2\), \(i=1,\ldots,n\). Zet ze in een matrix.</p>
$$A_n=\Bigl[\tfrac{v_0}{\|v_0\|_2}\ \ \tfrac{Mv_0}{\|Mv_0\|_2}\ \ \cdots\ \ \tfrac{M^{n-1}v_0}{\|M^{n-1}v_0\|_2}\Bigr]$$
<p>Neem als numeriek experiment \(M=QDQ^T\), met \(Q\in\mathbb{R}^{102\times102}\) orthogonaal en \(D\) diagonaal met diagonaalelementen \(200,150,100,99,\ldots,2,1\). Kies \(v_0\) zo dat \(Q^Tv_0=[1\ \cdots\ 1]^T\). Je gaat eenvoudig na dat \(\kappa(M)=200\). Dat wijst op een goede conditie. De tabel geeft het conditiegetal van \(A_n\) voor verschillende \(n\).</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="conditiegetal van de Krylovbasis" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">\(n\)</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">9</th><th scope="col">10</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(\kappa(A_n)\)</td><td>\(1.877\cdot10^{2}\)</td><td>\(1.097\cdot10^{3}\)</td><td>\(9.838\cdot10^{3}\)</td><td>\(9.780\cdot10^{4}\)</td><td>\(9.923\cdot10^{5}\)</td><td>\(1.013\cdot10^{7}\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>De kolommen van \(A_n\) hebben lengte 1, maar ze zijn verre van orthogonaal. Elke vermenigvuldiging met \(M\) draait de vector verder naar de eigenvector bij de grootste eigenwaarde, dus de kolommen gaan steeds meer op elkaar lijken. Met elke extra kolom wordt \(\kappa(A_n)\) ongeveer tien keer groter. Om numerieke problemen te vermijden, bouwt het algoritme van Arnoldi daarom een orthogonale basis van \(\mathcal K_n(M,v_0)\).</p>
<p>De volgende lessen gaan over algoritmes die zo'n orthogonale basis bouwen. Eerst bekijken we projectoren. Dat is een klasse van matrices die een belangrijke rol speelt bij het opbouwen en begrijpen van die algoritmes.</p></div>`);
    ui.quiz(root, { q: 'De basis \\(a_1,a_2\\) is orthogonaal maar niet genormeerd, met \\(\\|a_1\\|_2=2\\). Wat is de coëfficiënt \\(c_1\\) van \\(v\\) in die basis?',
      opts: ['\\(a_1^*v\\)', '\\(a_1^*v/2\\)', '\\(a_1^*v/4\\)'], correct: 2,
      why: 'Bij een orthogonale basis is \\(c_j=a_j^*v/\\|a_j\\|_2^2\\). Met \\(\\|a_1\\|_2=2\\) deel je dus door 4. Enkel bij een orthonormale basis is \\(c_j=a_j^*v\\).' });
  },
});
