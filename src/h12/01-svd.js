/* =====================================================================
   Hoofdstuk 12 · stap 1: De singuliere-waardenontbinding (§12.1)
   ===================================================================== */
function svdPanel(pts, arrows, R, label, point) {
  const S = 220, X = x => S / 2 + x / R * (S / 2 - 10), Y = y => S / 2 - y / R * (S / 2 - 10);
  let s = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:260px;display:block;margin:0 auto" role="img" aria-label="${label}">`
    + `<defs><marker id="h12ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`
    + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
    + `<polygon points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" style="fill:var(--accent);fill-opacity:0.1;stroke:var(--accent);stroke-width:1.5"/>`;
  arrows.forEach(a => {
    const lx = Math.max(4, Math.min(S - 44, X(a.v[0] * 1.15) + 2)), ly = Math.max(12, Math.min(S - 4, Y(a.v[1] * 1.15) + 4));
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a.v[0]).toFixed(1)}" y2="${Y(a.v[1]).toFixed(1)}" style="stroke:${a.c};stroke-width:2.4" marker-end="url(#h12ah)"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" style="font-size:12px;font-weight:600;fill:${a.c}">${a.t}</text>`;
  });
  if (point) s += `<circle cx="${X(point[0]).toFixed(1)}" cy="${Y(point[1]).toFixed(1)}" r="4.5" style="fill:var(--ink)"/>`;
  return s + '</svg>';
}

lessons.push({
  id: 'h12-svd', title: 'De singuliere-waardenontbinding',
  lead: 'Wat doet een matrix met een vector? Ze draait hem en rekt hem uit. De singuliere-waardenontbinding (SVD) splitst dat op in drie eenvoudige stappen en toont in welke richtingen de matrix het sterkst uitrekt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een matrix \(A\) neemt een vector \(x\) en geeft een nieuwe vector \(Ax\). Meestal wordt \(x\) daarbij gedraaid én uitgerekt. Dat lijkt ingewikkeld. De SVD toont dat het eigenlijk eenvoudig is.</p>
<p>Er bestaan loodrechte invoerrichtingen \(v_1,v_2,\dots\) met een bijzondere eigenschap. \(A\) stuurt elke \(v_i\) naar een veelvoud van een uitvoerrichting \(u_i\). Ook die uitvoerrichtingen staan loodrecht op elkaar. Het veelvoud is een getal \(\sigma_i\ge0\), de singuliere waarde. Het zegt hoe sterk \(A\) in die richting uitrekt.</p>
<p>Elke vector \(x\) is een combinatie van de \(v_i\). Wat \(A\) met \(x\) doet, volgt dus uit drie stappen. Eerst bepaal je hoeveel \(x\) langs elke \(v_i\) wijst. Dan vermenigvuldig je elk stuk met zijn \(\sigma_i\). Ten slotte zet je elk stuk langs de bijhorende \(u_i\).</p>
<p>In twee dimensies zie je dat meteen. \(A\) maakt van de eenheidscirkel een ellips. De halve assen van die ellips zijn \(\sigma_1u_1\) en \(\sigma_2u_2\). Is een \(\sigma_i\) nul, dan klapt de ellips dicht tot een lijnstuk. De richting \(v_i\) verdwijnt dan volledig.</p>
<h2>Definitie</h2></div>`);
    add(root, B('definitie', ': singuliere-waardenontbinding', tex`<p>De singuliere-waardenontbinding van \(A\in\mathbb C^{m\times n}\) is een ontbinding</p>
$$A=U\Sigma V^*,$$
<p>met \(U\in\mathbb C^{m\times m}\) en \(V\in\mathbb C^{n\times n}\) unitair, en \(\Sigma\in\mathbb R^{m\times n}\) een rechthoekige diagonaalmatrix met op de diagonaal</p>
$$\sigma_1\ge\sigma_2\ge\dots\ge\sigma_p\ge0,\qquad p=\min(m,n).$$
<p>De kolommen \(u_i\) van \(U\) heten <b>linker singuliere vectoren</b>, de kolommen \(v_i\) van \(V\) <b>rechter singuliere vectoren</b>, en de \(\sigma_i\) <b>singuliere waarden</b>.</p>`));
    add(root, tex`<div class="prose"><p>Unitair betekent dat de kolommen orthonormaal zijn. Ze staan loodrecht op elkaar en hebben lengte 1. Dus \(U^*U=I_m\) en \(V^*V=I_n\). De ster betekent transponeren én complex toevoegen. Voor een reële matrix kan je \(U\) en \(V\) reëel kiezen. De ster is dan gewoon een transpose, en \(U\) en \(V\) heten orthogonaal.</p>
<p>\(\Sigma\) heeft dezelfde vorm als \(A\). Alleen de elementen \(\sigma_{ii}\) op de diagonaal kunnen verschillen van nul. Is \(m>n\), dan staan onder het vierkante diagonaalblok nog \(m-n\) nulrijen. Is \(m\lt n\), dan staan rechts nulkolommen.</p>
<p>De <b>rang</b> \(r\) van \(A\) is het aantal singuliere waarden dat niet nul is. Dus \(\sigma_1\ge\dots\ge\sigma_r>0\) en \(\sigma_{r+1}=\dots=\sigma_p=0\).</p>

<h2>Demo, een cirkel wordt een ellips</h2>
<p>Stel de vier elementen van een \(2\times2\)-matrix \(A\) in. Links zie je de eenheidscirkel met de invoerrichtingen \(v_1\) en \(v_2\). Rechts zie je het beeld van die cirkel onder \(A\). Dat is een ellips met halve assen \(\sigma_1u_1\) en \(\sigma_2u_2\).</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const a = [1.5, 0.8, 0.3, 1.0];
      const draw = () => {
        const A = [[a[0], a[1]], [a[2], a[3]]], S = svdJacobi(A), th = linspace(0, 2 * Math.PI, 121);
        const v1 = [S.V[0][0], S.V[1][0]], v2 = [S.V[0][1], S.V[1][1]], u1 = [S.U[0][0], S.U[1][0]], u2 = [S.U[0][1], S.U[1][1]];
        const R = Math.max(1.4, 1.3 * S.s[0]), rank = S.s[1] < 1e-9 ? (S.s[0] < 1e-9 ? 0 : 1) : 2;
        out.innerHTML = `<div class="split"><div>${svdPanel(th.map(t => [Math.cos(t), Math.sin(t)]), [{ v: v1, c: 'var(--accent)', t: 'v₁' }, { v: v2, c: 'var(--warm)', t: 'v₂' }], 1.4, 'eenheidscirkel met v₁ en v₂')}<p class="caption" style="text-align:center">invoer, de eenheidscirkel</p></div>`
          + `<div>${svdPanel(th.map(t => [A[0][0] * Math.cos(t) + A[0][1] * Math.sin(t), A[1][0] * Math.cos(t) + A[1][1] * Math.sin(t)]), [{ v: u1.map(x => x * S.s[0]), c: 'var(--accent)', t: 'σ₁u₁' }, { v: u2.map(x => x * S.s[1]), c: 'var(--warm)', t: 'σ₂u₂' }], R, 'beeld van de cirkel onder A')}<p class="caption" style="text-align:center">uitvoer, het beeld onder A</p></div></div>`
          + `<div class="readout"><span class="chip"><b>σ₁</b>${nl(S.s[0], 3)}</span><span class="chip"><b>σ₂</b>${nl(S.s[1], 3)}</span><span class="chip ${rank < 2 ? 'warn' : ''}"><b>rang</b>${rank}</span><span class="chip"><b>‖A‖₂ = σ₁</b>${nl(S.s[0], 3)}</span><span class="chip"><b>|det A| = σ₁σ₂</b>${nl(Math.abs(a[0] * a[3] - a[1] * a[2]), 3)}</span></div>`;
      };
      ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'].forEach((l, i) => ui.slider(c, { label: l, min: -2, max: 2, step: 0.1, value: a[i], fmt: v => nl(v, 1) }, v => { a[i] = v; draw(); }));
      draw();
    }
    add(root, tex`<div class="prose"><p>De blauwe pijl \(v_1\) gaat naar de lange as \(\sigma_1u_1\). De oranje pijl \(v_2\) gaat naar de korte as \(\sigma_2u_2\). Dat is formule (12.2) verderop, \(Av_i=\sigma_iu_i\). Probeer drie dingen.</p>
<ul><li>Zet alle vier de elementen op 1. Dan is \(\sigma_2=0\) en klapt de ellips dicht tot een lijnstuk. De rang is 1, en \(v_2\) wijst langs de nulruimte.</li>
<li>Kies \(a_{11}=a_{22}=0.6\), \(a_{12}=-0.8\) en \(a_{21}=0.8\). Dat is een rotatie. De ellips is weer een cirkel en \(\sigma_1=\sigma_2=1\).</li>
<li>Vergelijk telkens \(\sigma_1\sigma_2\) met \(|\det A|\). Ze zijn altijd gelijk. De oppervlakte van de ellips is \(\pi\sigma_1\sigma_2\).</li></ul>

<h2>Drie stappen na elkaar</h2>
<p>De formule \(Ax=U\Sigma V^*x\) lees je van rechts naar links. Eerst werkt \(V^*\) op \(x\), dan \(\Sigma\), en pas daarna \(U\). De unitaire matrices \(V^*\) en \(U\) draaien (of spiegelen) enkel. Ze veranderen geen lengtes. Alle uitrekking zit in \(\Sigma\). In formules ziet dat er zo uit.</p></div>`);
    add(root, B('eigenschap', ': de SVD als drie stappen', tex`<p>Schrijf \(x=\sum_{i=1}^n(v_i^*x)\,v_i\). Dan geldt</p>
$$Ax=\sum_{i=1}^r\sigma_i\,(v_i^*x)\,u_i.$$
<p>De coördinaat \(v_i^*x\) meet hoeveel \(x\) langs \(v_i\) wijst. \(A\) vermenigvuldigt dat stuk met \(\sigma_i\) en zet het langs \(u_i\).</p>`));
    add(root, tex`<div class="prose"><p>De speler toont de drie stappen op de matrix</p>
$$A=\begin{bmatrix}1.5&0\\2&2.5\end{bmatrix}.$$
<p>Voor deze matrix is \(v_1=(1,1)^T/\sqrt2\), \(v_2=(-1,1)^T/\sqrt2\), \(u_1=(1,3)^T/\sqrt{10}\), \(u_2=(-3,1)^T/\sqrt{10}\), \(\sigma_1=\tfrac32\sqrt5\approx3.354\) en \(\sigma_2=\tfrac12\sqrt5\approx1.118\). Verderop reken je dat zelf uit. Kies een punt \(x\) op de cirkel en volg het zwarte punt door de stappen.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>'), ctl = add(box, '<div></div>');
      const r2 = Math.SQRT2, r10 = Math.sqrt(10), s5 = Math.sqrt(5);
      const V = [[1 / r2, -1 / r2], [1 / r2, 1 / r2]], U = [[1 / r10, -3 / r10], [3 / r10, 1 / r10]], Sg = [1.5 * s5, 0.5 * s5];
      const mv = (M, x) => [M[0][0] * x[0] + M[0][1] * x[1], M[1][0] * x[0] + M[1][1] * x[1]];
      const mtv = (M, x) => [M[0][0] * x[0] + M[1][0] * x[1], M[0][1] * x[0] + M[1][1] * x[1]];
      const stage = (x, k) => { let y = x; if (k >= 1) y = mtv(V, y); if (k >= 2) y = [Sg[0] * y[0], Sg[1] * y[1]]; if (k >= 3) y = mv(U, y); return y; };
      const txt = [
        'Begin. De eenheidscirkel met de invoerrichtingen v₁ en v₂ en het punt x.',
        'Stap 1, vermenigvuldig met Vᵀ. Alles draait zodat v₁ op e₁ valt en v₂ op e₂. De cirkel blijft een cirkel. De coördinaten van x worden v₁ᵀx en v₂ᵀx.',
        `Stap 2, vermenigvuldig met Σ. De eerste as rekt uit met σ₁ ≈ ${nl(Sg[0], 3)}, de tweede met σ₂ ≈ ${nl(Sg[1], 3)}. Nu pas verandert de vorm. De cirkel wordt een ellips met assen langs e₁ en e₂.`,
        'Stap 3, vermenigvuldig met U. De ellips draait zodat e₁ naar u₁ gaat en e₂ naar u₂. Het punt ligt nu op Ax, net alsof je A rechtstreeks toepast.',
      ];
      let phi = 60, k = 0;
      const draw = () => {
        const th = linspace(0, 2 * Math.PI, 121), x = [Math.cos(phi * Math.PI / 180), Math.sin(phi * Math.PI / 180)];
        const names = [['v₁', 'v₂'], ['e₁', 'e₂'], ['σ₁e₁', 'σ₂e₂'], ['σ₁u₁', 'σ₂u₂']][k];
        const arrows = [[V[0][0], V[1][0]], [V[0][1], V[1][1]]].map((v, i) => ({ v: stage(v, k), c: i ? 'var(--warm)' : 'var(--accent)', t: names[i] }));
        const px = stage(x, k), Ax = mv([[1.5, 0], [2, 2.5]], x);
        out.innerHTML = `<div class="split"><div>${svdPanel(th.map(t => stage([Math.cos(t), Math.sin(t)], k)), arrows, 4.4, 'stap ' + k + ' van de SVD', px)}</div><div><p style="margin-top:0">${txt[k]}</p><div class="readout"><span class="chip"><b>x</b>(${nl(x[0], 3)}, ${nl(x[1], 3)})</span><span class="chip"><b>na deze stap</b>(${nl(px[0], 3)}, ${nl(px[1], 3)})</span>${k === 3 ? `<span class="chip good"><b>Ax rechtstreeks</b>(${nl(Ax[0], 3)}, ${nl(Ax[1], 3)})</span>` : ''}</div></div></div>`;
      };
      ui.slider(c, { label: 'punt x op de cirkel', min: 0, max: 355, step: 5, value: phi, fmt: v => v + '°' }, v => { phi = v; draw(); });
      ui.stepper(ctl, 4, i => { k = i; draw(); }, { label: 'Stap', speed: 1500 });
    }
    add(root, tex`<div class="prose"><p>Lengtes veranderen enkel in stap 2. Daarom rekt \(A\) een vector hoogstens met de factor \(\sigma_1\) uit. Kies \(x=v_1\), dus 45°. Na stap 1 ligt het punt op \(e_1\), na stap 2 op \(\sigma_1e_1\) en na stap 3 op \(\sigma_1u_1\).</p>

<h2>Eigenschappen</h2>
<p>Uit de definitie volgen meteen enkele eigenschappen. Elke eigenschap beantwoordt een vraag over \(A\).</p></div>`);
    add(root, B('eigenschap', ': wat je uit de SVD afleest', tex`<ul><li>De eerste \(r\) kolommen van \(U\) vormen een orthonormale basis van de kolomruimte \(\mathcal R(A)\). De eerste \(r\) rijen van \(V^*\) vormen een orthonormale basis van de rijruimte.</li>
<li>De laatste \(n-r\) kolommen van \(V\) vormen een orthonormale basis van de nulruimte \(\mathcal N(A)\).</li>
<li>\(A\) is een som van \(r\) matrices van rang 1,
$$A=\sum_{i=1}^r\sigma_iu_iv_i^*.$$
Dus \(A=YZ^*\) met bijvoorbeeld \(Y=[\sigma_1u_1\ \cdots\ \sigma_ru_r]\in\mathbb C^{m\times r}\) en \(Z=[v_1\ \cdots\ v_r]\in\mathbb C^{n\times r}\).</li>
<li>Uit
$$A^*AV=V\Sigma^*\Sigma \tag{12.1}$$
volgt dat elke \(v_i\) een eigenvector is van \(A^*A\). De eigenwaarde is \(\sigma_i^2\) voor \(i\le r\), en 0 voor \(i>r\).</li>
<li>\(\Sigma\) is uniek. Zijn \(\sigma_1>\dots>\sigma_r\) verschillend, dan is elke \(v_i\) met \(i\le r\) uniek op een factor met modulus 1 na. Daarna ligt \(u_i\) vast door \(AV=U\Sigma\), of
$$Av_i=\sigma_iu_i. \tag{12.2}$$</li>
<li>\(\|A\|_2=\sigma_1\) en \(\|A\|_F=\sqrt{\sigma_1^2+\dots+\sigma_r^2}\).</li></ul>`));
    add(root, tex`<div class="prose"><p>Lees die lijst zo. Hoeveel onafhankelijke richtingen laat \(A\) door? Dat is de rang, het aantal \(\sigma_i>0\). Welke invoer verdwijnt? Dat zijn de \(v_i\) met \(\sigma_i=0\). Welke uitvoer kan \(A\) maken? Dat zijn de combinaties van de \(u_i\) met \(\sigma_i>0\). Hoe sterk rekt \(A\) maximaal uit? Dat is \(\sigma_1\). De Frobeniusnorm telt alle uitrekkingen samen in een kwadratensom.</p>
<p>Waarom verschijnt \(A^*A\)? De lengte van \(Ax\) is \(\|Ax\|_2^2=x^*A^*Ax\). De matrix \(A^*A\) beschrijft dus hoe sterk \(A\) elke richting uitrekt. Haar eigenvectoren zijn de \(v_i\), en haar eigenwaarden de \(\sigma_i^2\). Bij een berekening met de hand zoek je daarom eerst de eigenwaarden van \(A^*A\). Hun vierkantswortels zijn de \(\sigma_i\). Daarna vind je elke \(u_i\) met (12.2), als \(u_i=Av_i/\sigma_i\).</p>

<h2>Een klein voorbeeld</h2>
<p>Neem \(A\) met rijen \((0,2)\) en \((0,0)\). Er geldt \(Ae_1=0\) en \(Ae_2=(2,0)^T\). De richting \(e_2\) wordt dus twee keer zo lang en gaat naar \(e_1\). De richting \(e_1\) verdwijnt.</p>
<p>De SVD zegt hetzelfde. \(A^TA=\operatorname{diag}(0,4)\) heeft eigenwaarde 4 bij \(e_2\) en eigenwaarde 0 bij \(e_1\). Dus \(\sigma_1=2\), \(\sigma_2=0\), \(v_1=e_2\) en \(v_2=e_1\). Uit (12.2) volgt \(u_1=Av_1/2=e_1\). Door \(\sigma_2=0\) kan je niet delen. Vul \(u_1\) daarom aan tot een orthonormale basis met \(u_2=e_2\). Zo krijg je</p>
$$U=I,\qquad\Sigma=\begin{bmatrix}2&0\\0&0\end{bmatrix},$$
$$V=\begin{bmatrix}0&1\\1&0\end{bmatrix}.$$
<p>De rang is 1. De nulruimte is \(\langle v_2\rangle=\langle e_1\rangle\) en de kolomruimte is \(\langle u_1\rangle=\langle e_1\rangle\).</p>

<h2>Een volledig voorbeeld</h2>
<p>Neem nu \(A\) met rijen \((3,0)\) en \((4,5)\). Dat is twee keer de matrix uit de speler.</p>
<p>Bereken eerst</p>
$$\begin{aligned}A^TA&=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}\\&=\begin{bmatrix}25&20\\20&25\end{bmatrix}.\end{aligned}$$
<p>De eigenwaarden volgen uit \((25-\lambda)^2=400\), dus \(25-\lambda=\pm20\). Dat geeft \(\lambda_1=45\) met eigenvector \(v_1=(1,1)^T/\sqrt2\), en \(\lambda_2=5\) met eigenvector \(v_2=(-1,1)^T/\sqrt2\). De singuliere waarden zijn de vierkantswortels, \(\sigma_1=\sqrt{45}=3\sqrt5\approx6.708\) en \(\sigma_2=\sqrt5\approx2.236\).</p>
<p>Nu de linker singuliere vectoren. \(Av_1=(3,9)^T/\sqrt2\), dus \(u_1=Av_1/\sigma_1=(1,3)^T/\sqrt{10}\). En \(Av_2=(-3,1)^T/\sqrt2\), dus \(u_2=Av_2/\sigma_2=(-3,1)^T/\sqrt{10}\). Controleer dat \(u_1^Tu_2=(-3+3)/10=0\).</p>
<p>Ten slotte de som van rang-1-matrices.</p>
$$\sigma_1u_1v_1^T=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix},$$
$$\sigma_2u_2v_2^T=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}.$$
<p>Samen geven ze precies \(A\). Ook de normen kloppen. \(\|A\|_F^2=9+16+25=50=45+5\), en \(|\det A|=15=\sigma_1\sigma_2\). De eerste term alleen lijkt al sterk op \(A\). In de volgende les zie je dat het de beste benadering van rang 1 is.</p>

<h2>Berekening</h2>
<p>Een computer berekent de SVD in twee fasen. Eerst maakt hij de matrix zo eenvoudig mogelijk met orthogonale transformaties. Die veranderen de singuliere waarden niet. Daarna zoekt een iteratief algoritme de singuliere waarden van die eenvoudige matrix.</p>
<p>De SVD van \(A^*\) volgt uit die van \(A\). Neem dus \(m\ge n\). In de eerste fase vermenigvuldig je \(A\) links en rechts met orthogonale matrices tot</p>
$$Q_l^*AQ_r=\begin{bmatrix}A_0\\0\end{bmatrix},$$
<p>met \(A_0\) vierkant en <b>bidiagonaal</b>. Enkel de diagonaal en de eerste bovendiagonaal zijn niet nul. Bij de Hessenberg-reductie van §9.2.1 moest dezelfde \(Q\) links en rechts staan. Hier mogen \(Q_l\) en \(Q_r\) verschillen. Een Householder-spiegeling links maakt een kolom nul onder de diagonaal. Een Householder-spiegeling rechts maakt een rij nul rechts van de bovendiagonaal. Ze verstoren elkaars nullen niet. Daarom kom je tot bidiagonaal, en niet enkel tot Hessenberg.</p>
<p>In de tweede fase berekent een iteratief algoritme</p>
$$A_0=U_0\Sigma_0V_0^*. \tag{12.3}$$
<p>Dan is \(A=Q_l\begin{bmatrix}U_0\\0\end{bmatrix}\Sigma_0V_0^*Q_r^*\). Hier is de \(U\)-factor \(m\times n\). Dat heet de dunne SVD.</p>

<h2>Waarom niet via \(A^*A\)?</h2>
<p>Formule (12.1) suggereert een eenvoudige weg. Bereken de eigenwaarden van \(A_0^*A_0\) en neem vierkantswortels. Dat is niet stabiel. Een stabiel eigenwaardenalgoritme maakt op elke eigenwaarde een fout van de orde \(\epsilon\|A_0^*A_0\|_2=\epsilon\|A_0\|_2^2\). Voor een kleine \(\sigma_i^2\) is dat te veel.</p>
<p>Een voorbeeld in dubbele precisie, met \(\epsilon\approx10^{-16}\). Stel \(\sigma_1=1\) en \(\sigma_2=10^{-9}\). De eigenwaarden van \(A^TA\) zijn dan 1 en \(10^{-18}\). De fout van de orde \(10^{-16}\) is honderd keer groter dan \(10^{-18}\). De kleine eigenwaarde, en dus \(\sigma_2\), is volledig verloren.</p>
<p>Beter is de Hermitiaanse matrix</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}.$$
<p>Daarvoor is geen matrixproduct nodig. Er geldt</p>
$$H\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}=\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}\begin{bmatrix}\Sigma_0&0\\0&-\Sigma_0\end{bmatrix}.$$
<p>De eigenwaarden van \(H\) zijn dus \(\pm\sigma_1,\dots,\pm\sigma_n\). De eigenvectoren bevatten zowel de linker als de rechter singuliere vectoren. De fout is nu van de orde \(\epsilon\|A_0\|_2\approx10^{-16}\) op \(\sigma_2=10^{-9}\). Er blijven ongeveer zeven correcte cijfers over. Kwadrateren verdubbelt dus het aantal verloren cijfers.</p>

<h2>Demo, zelf meten</h2>
<p>Je browser rekent in dubbele precisie. De demo maakt een \(2\times2\)-matrix met \(\sigma_1=1\) en \(\sigma_2=10^{-p}\). Daarna berekent ze \(\sigma_2\) op twee manieren met de methode van Jacobi, een stabiel eigenwaardenalgoritme. Eén keer uit \(A^TA\), één keer uit \(H\). Het algoritme is telkens hetzelfde. Alleen de matrix verschilt.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const both = p => {
        const s2 = 10 ** -p, a = 0.6, b = 1.1, U = [[Math.cos(b), -Math.sin(b)], [Math.sin(b), Math.cos(b)]], V = [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
        const A = [0, 1].map(i => [0, 1].map(j => U[i][0] * V[j][0] + U[i][1] * s2 * V[j][1]));
        const m01 = A[0][0] * A[0][1] + A[1][0] * A[1][1], M = [[A[0][0] ** 2 + A[1][0] ** 2, m01], [m01, A[0][1] ** 2 + A[1][1] ** 2]];
        const viaAtA = Math.sqrt(Math.max(jacobiEig(M)[1], 0));
        const viaH = jacobiEig([[0, 0, A[0][0], A[1][0]], [0, 0, A[0][1], A[1][1]], [A[0][0], A[0][1], 0, 0], [A[1][0], A[1][1], 0, 0]])[1];
        return { s2, viaAtA, viaH, eA: Math.abs(viaAtA - s2) / s2, eH: Math.abs(viaH - s2) / s2 };
      };
      const curve = [...Array(49).keys()].map(i => i / 4).map(p => ({ p, ...both(p) }));
      const digits = e => Math.max(0, Math.floor(-Math.log10(Math.max(e, 1e-17))));
      let p = 6;
      const draw = () => {
        const r = both(p), cl = v => Math.min(1e4, Math.max(1e-17, v));
        out.innerHTML = ui.plot({ x: [0, 12], y: [1e-17, 1e4], ylog: true, xlabel: 'p, met σ₂ = 10⁻ᵖ', ylabel: 'relatieve fout op σ₂', height: 270,
          series: [{ pts: curve.map(q => [q.p, cl(q.eA)]), color: 'var(--hot)', width: 2, label: 'via AᵀA' }, { pts: curve.map(q => [q.p, cl(q.eH)]), color: 'var(--ok)', width: 2, label: 'via H' },
            { pts: [[p, 1e-17], [p, 1e4]], color: 'var(--muted)', width: 1, dash: '3 3' }] })
          + `<div class="readout"><span class="chip"><b>echte σ₂</b>${r.s2.toExponential(9)}</span><span class="chip ${r.eA > 1e-6 ? 'hot' : ''}"><b>via AᵀA</b>${r.viaAtA.toExponential(9)}</span><span class="chip good"><b>via H</b>${r.viaH.toExponential(9)}</span><span class="chip"><b>correcte cijfers</b>${digits(r.eA)} via AᵀA, ${digits(r.eH)} via H</span></div>`;
      };
      ui.slider(c, { label: 'p', min: 0, max: 12, step: 0.25, value: p, fmt: v => nl(v, 2) }, v => { p = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>Via \(A^TA\) is de fout op \(\sigma_2^2\) van de orde \(\epsilon\). De relatieve fout op \(\sigma_2\) is dan ongeveer \(\epsilon/\sigma_2^2\). De rode lijn stijgt daarom twee keer zo snel als de groene. Vanaf \(\sigma_2\approx10^{-8}\) is \(\sigma_2^2\) kleiner dan \(\epsilon\) en blijft er niets over. Via \(H\) is de fout op \(\sigma_2\) zelf van de orde \(\epsilon\). De relatieve fout is dan ongeveer \(\epsilon/\sigma_2\). Bij \(p=9\) zie je de zeven correcte cijfers uit het voorbeeld.</p></div>`);
    ui.quiz(root, { q: 'Een 5×3-matrix heeft singuliere waarden 4, 1 en 0. Wat is de dimensie van de nulruimte, en wat is ‖A‖_F?',
      opts: ['1 en √17', '2 en 5', '1 en 4', '3 en √17'], correct: 0,
      why: 'Er zijn twee singuliere waarden verschillend van nul, dus de rang is 2. De nulruimte heeft dimensie n − r = 3 − 2 = 1. Verder is ‖A‖_F = √(16 + 1) = √17.' });
  },
});
