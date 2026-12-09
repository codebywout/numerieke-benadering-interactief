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
<p>Schrijf \(v=(3,1)\) in de scheve basis \(a_1=(1,0)\), \(a_2=(1,1)\).</p>
<figure class="h2-fig-scheef" style="max-width:360px;margin:8px 0"></figure>
<p>Het stelsel (2.5) \(Gc=A^Tv\) is hier</p>
$$\begin{bmatrix}1&1\\1&2\end{bmatrix}\begin{bmatrix}c_1\\c_2\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}$$
<p>met als oplossing \(c_1=2\) en \(c_2=1\). Dus \(v=2a_1+a_2\), zoals de figuur toont.</p>
<p>De snelle formule \(c_j=a_j^Tv/\|a_j\|_2^2\) geeft hier \(3\) en \(2\). Maar \(3a_1+2a_2=(5,2)\), en dat is niet \(v\). De formule werkt enkel bij een orthogonale basis.</p>
<p>Met de orthonormale basis \(q_1=(1,0)\), \(q_2=(0,1)\) is elke coëfficiënt één inwendig product, \(q_1^Tv=3\) en \(q_2^Tv=1\). Zoals (2.4) zegt, is \(3^2+1^2=10=\|v\|_2^2\).</p>

<h2>Derde voordeel, numerieke stabiliteit</h2>
<p>Neem een basis \(a_1,\ldots,a_n\) en stel de volgende vraag. Gegeven de coëfficiënten \(c_i\), bereken \(v=\sum_{i=1}^{n}c_ia_i\). Dat is het matrix-vectorproduct \(Ac\). Het conditiegetal voor relatieve fouten van dat product is begrensd door het conditiegetal \(\kappa(A)=\|A\|_2\|A^+\|_2\). Zie Voorbeeld B.1 in Appendix B. Bij een scheve basis kan dat probleem zeer slecht geconditioneerd zijn, zoals Voorbeeld 2.1 toont. Dan verwacht je grote relatieve fouten, ook met een achterwaarts stabiel algoritme.</p>
<p>Ook het omgekeerde probleem, de coëfficiënten \(c\) bepalen voor een gegeven \(v\), is bij een scheve basis slecht geconditioneerd als \(\kappa(G)\) groot is. Bij een orthonormale basis is daarentegen \(\kappa(A)=1\) en \(\kappa(G)=1\).</p>

<h2>Voorbeeld 2.1, bijna evenwijdige basisvectoren</h2>
<p>Neem het vlak \(\mathcal D=\{(v_1,v_2,v_3)\in\mathbb{R}^3\mid v_2=v_3\}\) met de basis</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\qquad a_2=\begin{bmatrix}1\\\eta\\\eta\end{bmatrix},\qquad\eta\gt0. \tag{2.6}$$
<p>Voor kleine \(\eta\) wijzen \(a_1\) en \(a_2\) bijna dezelfde kant op. Tabel 2.1 toont de hoek \(\theta\) ertussen en de conditiegetallen van \(A=[a_1\ a_2]\) en \(G=A^TA\).</p></div>`);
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
    add(root, tex`<div class="prose"><p>Dus \(\kappa(A)\approx\sqrt2/\eta\) en \(\kappa(G)\approx2/\eta^2=\kappa(A)^2\). Schrijf nu \(v=(1,1,1)\) in deze basis.</p>
$$v=\underbrace{\Bigl(1-\frac1\eta\Bigr)}_{c_1}a_1+\underbrace{\frac1\eta}_{c_2}a_2 \tag{2.7}$$
<p>Voor \(\eta=0.1\) is dat \(v=-9a_1+10a_2\). Je gaat ver naar rechts en dan bijna even ver terug.</p>
<figure class="h2-fig-vb21" style="max-width:560px;margin:8px 0"></figure>
<p>Voor \(\eta=10^{-4}\) is \(c_1=-9999\) en \(c_2=10000\). Een fout van 1% op \(c_1\) is dan \(99.99\), en die komt volledig in \(v\) terecht.</p>
$$\frac{\|\Delta v\|_2}{\|v\|_2}=\frac{99.99}{\sqrt3}\approx57.7$$
<p>Dat is een <b>gevaarlijke aftrekking</b>, in het Engels <em>catastrophic cancellation</em>. Twee grote, bijna gelijke getallen heffen elkaar op, en hun fouten blijven over.</p>
<p>De orthonormale basis \(q_1=(1,0,0)\), \(q_2=(0,1,1)/\sqrt2\) heeft dat probleem niet. Hier is \(v=q_1+\sqrt2\,q_2\), en dezelfde fout van 1% geeft maar \(0.01/\sqrt3\approx0.006\) op \(v\).</p></div>`);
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

    // ---- demo: sleep de basis ----
    add(root, tex`<div class="prose"><h2>Demo, hoe scheef mag een basis zijn?</h2>
<p>Sleep de punten van \(a_1\), \(a_2\) en \(v\). Geef elke coëfficiënt een fout van hoogstens \(x\%\). Het rode gebied toont waar \(v\) dan kan belanden. Wat gebeurt er als \(a_1\) en \(a_2\) bijna evenwijdig worden? De knop slechtste \(v\) zet \(v\) in de richting waar de fout het grootst is.</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let W = 310; const H = 300, S = 60, OY = H / 2, X = x => W / 2 + x * S, Y = y => OY - y * S;
      const XMAX = () => W / 2 / S, YMAX = H / 2 / S;
      const START = { a1: [1, 0], a2: [0.6, 1], v: [2, 1.5] };
      let P = JSON.parse(JSON.stringify(START)), drag = null, F = 0.05;
      const COL = { a1: 'var(--accent)', a2: 'var(--accent)', v: 'var(--warm)' }, NAME = { a1: 'a₁', a2: 'a₂', v: 'v' };
      const MUT = 'var(--muted)';
      const line = (p, q, col, w, dash) => `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" style="stroke:${col};stroke-width:${w}${dash ? ';stroke-dasharray:5 4' : ''}"/>`;
      const arrow = (q, col) => {
        const ang = Math.atan2(Y(q[1]) - Y(0), X(q[0]) - X(0)), L = 12, h = 5.5, px = X(q[0]), py = Y(q[1]), len = Math.hypot(px - X(0), py - Y(0));
        if (len < L + 2) return '';
        const bx = px - L * Math.cos(ang), by = py - L * Math.sin(ang);
        return `<line x1="${X(0)}" y1="${Y(0)}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:3"/><polygon points="${px},${py} ${bx - h * Math.sin(ang)},${by + h * Math.cos(ang)} ${bx + h * Math.sin(ang)},${by - h * Math.cos(ang)}" style="fill:${col}"/>`;
      };
      const stat = (t, cls) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:8px 12px"><div style="font-size:12px;color:var(--muted)">${t}</div><b class="${cls}" style="font-size:17px;font-variant-numeric:tabular-nums"></b></div>`;
      const XS = [1, 2, 5, 10, 20];
      c.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:14px">fout x</span><div role="group" aria-label="fout op de coëfficiënten" style="display:flex;gap:3px;flex-wrap:wrap">${XS.map(x => `<button type="button" data-x="${x}" style="min-width:40px;height:28px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:13px;cursor:pointer;padding:0 6px;font-variant-numeric:tabular-nums">${x}%</button>`).join('')}</div></div>`);
      c.insertAdjacentHTML('beforeend', `<button type="button" class="d-reset" style="height:28px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px">beginstand</button><button type="button" class="d-worst" style="height:28px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px;margin-left:6px">slechtste v</button>`);
      out.innerHTML = `<svg class="d-svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-height:360px;touch-action:none;user-select:none;overflow:hidden" role="img" aria-label="sleepbare vectoren a1, a2 en v met het gebied waar v kan belanden bij een fout op de coëfficiënten"></svg>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:10px">${stat('hoek tussen a₁ en a₂', 'd-th')}${stat('c₁ en c₂', 'd-c')}${stat('grootste fout op deze v', 'd-e')}${stat('grootste fout, slechtste v', 'd-w')}</div>`;
      const svg = out.querySelector('.d-svg'), q = k => out.querySelector('.' + k);
      // het vlak vult de beschikbare breedte: hoogte hooguit 360 px, de breedte groeit mee
      const fit = () => { const cw = out.clientWidth || 310, nw = Math.max(310, Math.round(cw * H / Math.min(360, cw * H / 310))); if (nw !== W) { W = nw; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); draw(); const u = svg.closest('.demo-body, figure'); if (u) u.style.minHeight = ''; } };
      if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(out);
      const num = x => !isFinite(x) ? '—' : (Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(Math.abs(x) >= 10 ? 1 : 2)).replace('-', '−').replace('.', ',');
      // slechtste v: over alle richtingen van c de grootste verhouding max(|c1 a1 ± c2 a2|) / |c1 a1 + c2 a2|
      const worstDir = (a1, a2) => {
        let best = { r: -1, d: [1, 0] };
        for (let k = 0; k < 720; k++) {
          const f = k * Math.PI / 720, x1 = Math.cos(f), x2 = Math.sin(f);
          const w = [x1 * a1[0] + x2 * a2[0], x1 * a1[1] + x2 * a2[1]], d = [x1 * a1[0] - x2 * a2[0], x1 * a1[1] - x2 * a2[1]], nw = Math.hypot(...w);
          if (nw < 1e-12) return { r: Infinity, d: [1, 0] };
          const r = Math.max(nw, Math.hypot(...d)) / nw;
          if (r > best.r) best = { r, d: [w[0] / nw, w[1] / nw] };
        }
        return best;
      };
      const pct = x => (100 * x >= 10 ? (100 * x).toFixed(0) : (100 * x).toFixed(1)).replace('.', ',') + '%';
      const draw = () => {
        const { a1, a2, v } = P, det = a1[0] * a2[1] - a1[1] * a2[0];
        const ok = Math.abs(det) > 1e-6, c1 = ok ? (v[0] * a2[1] - v[1] * a2[0]) / det : NaN, c2 = ok ? (a1[0] * v[1] - a1[1] * v[0]) / det : NaN;
        const n1 = Math.hypot(...a1), n2 = Math.hypot(...a2), th = Math.acos(Math.max(-1, Math.min(1, (a1[0] * a2[0] + a1[1] * a2[1]) / (n1 * n2)))) * 180 / Math.PI;
        let s = '', top = '';
        for (let gx = -Math.floor(XMAX()); gx <= Math.floor(XMAX()); gx++) s += line([gx, -YMAX - 0.2], [gx, YMAX + 0.2], gx === 0 ? 'var(--muted)' : 'var(--line)', 1);
        for (let gy = -Math.floor(YMAX); gy <= Math.floor(YMAX); gy++) s += line([-XMAX() - 0.5, gy], [XMAX() + 0.5, gy], gy === 0 ? 'var(--muted)' : 'var(--line)', 1);
        if (ok) {
          const u1 = [c1 * a1[0], c1 * a1[1]], corner = (s1, s2) => [v[0] + F * (s1 * u1[0] + s2 * c2 * a2[0]), v[1] + F * (s1 * u1[1] + s2 * c2 * a2[1])];
          const poly = [corner(1, 1), corner(1, -1), corner(-1, -1), corner(-1, 1)];
          s += line([0, 0], u1, MUT, 1.6, true) + line(u1, v, MUT, 1.6, true);
          top = `<polygon points="${poly.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" style="fill:color-mix(in srgb, var(--hot) 28%, transparent);stroke:var(--hot);stroke-width:2.2;stroke-linejoin:round;pointer-events:none"/>`;
        }
        ['v', 'a1', 'a2'].forEach(k => { s += arrow(P[k], COL[k]); });
        ['v', 'a1', 'a2'].forEach(k => {
          const p = P[k];
          s += `<circle data-k="${k}" cx="${X(p[0])}" cy="${Y(p[1])}" r="9" style="fill:var(--surface);stroke:${COL[k]};stroke-width:2.5;cursor:grab"/><circle data-k="${k}" cx="${X(p[0])}" cy="${Y(p[1])}" r="22" style="fill:transparent;cursor:grab"/>`;
          const nn = Math.hypot(...p) || 1, lx = X(p[0]) + 22 * p[0] / nn, ly = Y(p[1]) - 22 * p[1] / nn + 5;
          s += `<text x="${lx}" y="${ly}" text-anchor="middle" style="fill:${COL[k]};font-size:16px;font-style:italic;pointer-events:none">${NAME[k]}</text>`;
        });
        svg.innerHTML = s + top;
        const worst = ok ? Math.max(...[[1, 1], [1, -1]].map(([s1, s2]) => Math.hypot(s1 * c1 * a1[0] + s2 * c2 * a2[0], s1 * c1 * a1[1] + s2 * c2 * a2[1]))) * F / Math.hypot(...v) : NaN;
        c.querySelectorAll('[data-x]').forEach(b => { const on = +b.dataset.x === Math.round(F * 100); b.style.background = on ? 'var(--ink)' : 'var(--surface)'; b.style.color = on ? 'var(--surface)' : 'var(--ink)'; b.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
        q('d-th').textContent = th.toFixed(0) + '°'; q('d-c').textContent = `${num(c1)} en ${num(c2)}`;
        const W = worstDir(a1, a2);
        q('d-w').textContent = isFinite(W.r) ? pct(W.r * F) : '—';
        q('d-e').textContent = isFinite(worst) ? (100 * worst >= 10 ? (100 * worst).toFixed(0) : (100 * worst).toFixed(1)).replace('.', ',') + '%' : '—';
      };
      const toWorld = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(svg.getScreenCTM().inverse()); const lx = XMAX() - 0.15, ly = YMAX - 0.15; return [Math.max(-lx, Math.min(lx, (r.x - W / 2) / S)), Math.max(-ly, Math.min(ly, (OY - r.y) / S))]; };
      svg.addEventListener('pointerdown', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; drag = k; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
      svg.addEventListener('pointermove', e => {
        if (!drag) return; let p = toWorld(e);
        if (drag !== 'v' && Math.hypot(...p) < 0.3) { const n = Math.hypot(...p) || 1; p = [0.3 * p[0] / n, 0.3 * p[1] / n]; }
        P[drag] = p; draw();
      });
      const end = () => { drag = null; };
      svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
      c.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { F = +b.dataset.x / 100; draw(); } });
      c.querySelector('.d-worst').addEventListener('click', () => {
        const d = worstDir(P.a1, P.a2).d, nv = Math.min(2.5, Math.hypot(...P.v) || 2);
        const cand = [d, [-d[0], -d[1]]].map(u => [u[0] * nv, u[1] * nv]);
        const inView = p => Math.abs(p[0]) < XMAX() - 0.15 && Math.abs(p[1]) < YMAX - 0.15;
        let p = cand.find(inView) || cand.sort((a, b) => b[1] - a[1])[0];
        const sc = Math.min(1, (XMAX() - 0.25) / Math.max(1e-9, Math.abs(p[0])), (YMAX - 0.25) / Math.max(1e-9, Math.abs(p[1])));
        P.v = [p[0] * sc, p[1] * sc]; draw();
      });
      c.querySelector('.d-reset').addEventListener('click', () => { P = JSON.parse(JSON.stringify(START)); draw(); });
      draw();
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
