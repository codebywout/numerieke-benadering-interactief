/* =====================================================================
   Hoofdstuk 12 · stap 1: De singuliere-waardenontbinding (§12.1)
   ===================================================================== */
function svdPanel(pts, arrows, R, label) {
  const S = 200, X = x => S / 2 + x / R * (S / 2 - 8), Y = y => S / 2 - y / R * (S / 2 - 8);
  let s = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:240px;display:block;margin:0 auto" role="img" aria-label="${label}">`
    + `<defs><marker id="h12ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`
    + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
    + `<polygon points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" style="fill:var(--accent);fill-opacity:0.12;stroke:var(--accent);stroke-width:1.5"/>`;
  arrows.forEach(a => { s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a.v[0]).toFixed(1)}" y2="${Y(a.v[1]).toFixed(1)}" style="stroke:${a.c};stroke-width:2.4" marker-end="url(#h12ah)"/><text x="${Math.min(S - 30, X(a.v[0] * 1.12) + 4).toFixed(1)}" y="${(Y(a.v[1] * 1.12) + 4).toFixed(1)}" style="font-size:11px;fill:${a.c}">${a.t}</text>`; });
  return s + '</svg>';
}

lessons.push({
  id: 'h12-svd', title: 'De singuliere-waardenontbinding',
  lead: 'Een matrix vervormt invoervectoren: sommige richtingen rekt ze sterk uit, andere bijna niet, en soms drukt ze een richting plat. De SVD maakt die speciale richtingen zichtbaar en meet precies hoeveel uitrekking er in elke richting gebeurt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een matrix A is een machine die een vector x als invoer neemt en de vector Ax als uitvoer geeft. De meeste invoerrichtingen worden door A een beetje gedraaid én uitgerekt. De SVD zoekt een set loodrechte invoerrichtingen waarvoor de uitvoer bijzonder eenvoudig wordt: elke zo'n richting gaat naar een loodrechte uitvoerrichting, met alleen een schaalfactor ertussen.</p>
<p>Je kan de SVD daarom lezen als drie opeenvolgende handelingen: draai de invoer naar de speciale richtingen, rek elke richting apart uit, en draai naar de uitvoerrichtingen. De rechter singuliere vectoren geven de invoerrichtingen, de linker singuliere vectoren de uitvoerrichtingen, en de singuliere waarden zijn de uitrekfactoren.</p>
<p>In twee dimensies zie je dit als een cirkel die door A in een ellips verandert. De richtingen van de cirkel die naar de lange en korte as van de ellips gaan, zijn precies de speciale richtingen uit de SVD. Een singuliere waarde nul betekent dat een as tot lengte nul krimpt: die invoerrichting verdwijnt volledig.</p>
</div>`);
    const d = ui.demo(root, 'SVD-meetkunde', 'Een cirkel wordt een ellips',
      tex`Links de eenheidscirkel met de rechter singuliere vectoren \(v_1,v_2\); rechts het beeld onder \(A\): een ellips met halve assen \(\sigma_1u_1\) en \(\sigma_2u_2\). Stel de elementen van \(A\) in.`);
    const demoSection = d.closest('.demo');
    demoSection.classList.remove('folded');
    demoSection.querySelector('.demo-head').setAttribute('aria-expanded', 'true');
    demoSection.querySelector('.fold-txt').textContent = 'Inklappen';
    add(d, tex`<p>De schuifregelaars vullen de vier elementen van de matrix A. Links zie je de invoerrichtingen v₁ en v₂ op de eenheidscirkel. Rechts zie je waar A die richtingen naartoe stuurt: de assen van de ellips hebben lengtes σ₁ en σ₂. Zet bijvoorbeeld alle vier de matrixelementen op 1 om te zien hoe de ellips tot een lijnstuk platgedrukt wordt.</p>`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const a = [1.5, 0.8, 0.3, 1.0];
    const draw = () => {
      const A = [[a[0], a[1]], [a[2], a[3]]], S = svdJacobi(A), th = linspace(0, 2 * Math.PI, 121);
      const v1 = [S.V[0][0], S.V[1][0]], v2 = [S.V[0][1], S.V[1][1]], u1 = [S.U[0][0], S.U[1][0]], u2 = [S.U[0][1], S.U[1][1]];
      const R = Math.max(1.3, 1.25 * S.s[0]);
      out.innerHTML = `<div class="split"><div>${svdPanel(th.map(t => [Math.cos(t), Math.sin(t)]), [{ v: v1, c: 'var(--accent)', t: 'v₁' }, { v: v2, c: 'var(--warm)', t: 'v₂' }], 1.3, 'eenheidscirkel')}<p class="caption">‖x‖₂ = 1</p></div>`
        + `<div>${svdPanel(th.map(t => [A[0][0] * Math.cos(t) + A[0][1] * Math.sin(t), A[1][0] * Math.cos(t) + A[1][1] * Math.sin(t)]), [{ v: u1.map(x => x * S.s[0]), c: 'var(--accent)', t: 'σ₁u₁' }, { v: u2.map(x => x * S.s[1]), c: 'var(--warm)', t: 'σ₂u₂' }], R, 'beeld onder A')}<p class="caption">Ax</p></div></div>`
        + `<div class="readout"><span class="chip"><b>σ₁, σ₂</b>${nl(S.s[0], 3)}, ${nl(S.s[1], 3)}</span><span class="chip"><b>‖A‖₂ = σ₁</b>${nl(S.s[0], 3)}</span><span class="chip"><b>‖A‖_F</b>${nl(Math.hypot(...a), 3)}</span><span class="chip ${S.s[1] < 1e-9 ? 'warn' : ''}"><b>rang</b>${S.s[1] < 1e-9 ? 1 : 2}</span><span class="chip"><b>|det A| = σ₁σ₂</b>${nl(Math.abs(a[0] * a[3] - a[1] * a[2]), 3)}</span></div>`;
    };
    ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'].forEach((l, i) => ui.slider(c, { label: l, min: -2, max: 2, step: 0.1, value: a[i], fmt: v => nl(v, 1) }, v => { a[i] = v; draw(); }));
    draw();
    ui.info(d, 'De rechter singuliere vectoren zijn de loodrechte richtingen die A naar loodrechte richtingen stuurt: Av₁ = σ₁u₁ en Av₂ = σ₂u₂ (12.2). Maak A singulier (bijvoorbeeld a₁₁ = 1, a₁₂ = 1, a₂₁ = 1, a₂₂ = 1): de ellips klapt dicht tot een lijnstuk, σ₂ = 0, en v₂ spant de nulruimte op. Bij een rotatiematrix is de ellips weer een cirkel: σ₁ = σ₂ = 1.');
    add(root, tex`<div class="prose"><h2>Definitie</h2>
<p>De <b>singuliere-waardenontbinding</b> (SVD) van \(A\in\mathbb C^{m\times n}\) is</p>
$$A=U\Sigma V^*,$$
<p>U is m-bij-m, V is n-bij-n, en beide hebben orthonormale kolommen: ze staan loodrecht op elkaar en hebben lengte 1. Σ is m-bij-n en rechthoekig diagonaal: ze bevat de getallen σ₁,…,σₚ op de diagonaal en nullen elders, met p=min(m,n). De kolommen van U zijn de <b>linker singuliere vectoren</b> (uitvoerrichtingen), die van V de <b>rechter singuliere vectoren</b> (invoerrichtingen). De singuliere waarden staan van groot naar klein:</p>
$$\sigma_1\ge\sigma_2\ge\dots\ge\sigma_p\ge0.$$
<p>Voor reële matrices is de ster in de ontbinding gewoon de transpose. Bij complexe matrices betekent de ster: transposeer én neem het complex toegevoegde van elk element.</p>
<p>De <b>rang</b> r is het aantal positieve singuliere waarden. Als A reëel is, kunnen U en V ook reëel gekozen worden; dan heten ze orthogonale matrices.</p>
<h2>Eigenschappen</h2>
<ul><li>De eerste \(r\) kolommen van \(U\) zijn een orthonormale basis van de kolomruimte \(\mathcal R(A)\); de eerste \(r\) rijen van \(V^*\) van de rijruimte.</li>
<li>De laatste \(n-r\) kolommen van \(V\) zijn een orthonormale basis van de nulruimte \(\mathcal N(A)\).</li>
<li>\(A\) is een som van \(r\) matrices van rang 1:
$$A=\sum_{i=1}^r\sigma_iu_iv_i^*,$$
of \(A=YZ^*\) met \(Y=[\sigma_1u_1\ \cdots\ \sigma_ru_r]\in\mathbb C^{m\times r}\) en \(Z=[v_1\ \cdots\ v_r]\in\mathbb C^{n\times r}\).</li>
<li>Uit
$$A^*AV=V\Sigma^*\Sigma \tag{12.1}$$
volgt dat \(v_i\) een eigenvector is van \(A^*A\), met eigenwaarde \(\sigma_i^2\) (\(i\le r\)) of 0 (\(i>r\)).</li>
<li>\(\Sigma\) is uniek. Zijn de \(\sigma_i\) verschillend, dan is \(v_i\) (\(i\le r\)) uniek op een factor met modulus 1 na, en dan ligt \(u_i\) vast door \(AV=U\Sigma\), of
$$Av_i=\sigma_iu_i. \tag{12.2}$$</li>
<li>\(\|A\|_2=\sigma_1\) en \(\|A\|_F=\sqrt{\sum_{i=1}^r\sigma_i^2}\).</li></ul></div>`);
    add(root, B('zo lees je de eigenschappen', ': welke vraag beantwoordt elke factor?', tex`<ul><li><b>De rang:</b> hoeveel singuliere waarden zijn positief? Dat is het aantal onafhankelijke patronen dat A doorgeeft.</li>
<li><b>De nulruimte:</b> welke invoerrichtingen verdwijnen? Dat zijn de rechter singuliere vectoren met singuliere waarde nul.</li>
<li><b>De 2-norm:</b> hoe sterk kan A een vector maximaal uitrekken? Dat is de grootste singuliere waarde, σ₁.</li>
<li><b>De Frobeniusnorm:</b> hoeveel uitrekking zit er samen over alle speciale richtingen? Het kwadraat is de som van de kwadraten van de singuliere waarden.</li></ul>`));
    add(root, B('waarom verschijnt A* A?', ': de link met gewone eigenwaarden', tex`<p>De lengte van een uitvoer Ax kan je berekenen via de volgende identiteit:</p>
$$\|Ax\|_2^2=x^*A^*Ax.$$
<p>Daarom vertelt A* A hoe sterk A verschillende invoerrichtingen uitrekt. De eigenvectoren van A* A zijn de rechter singuliere vectoren vᵢ; de bijbehorende eigenwaarden zijn σᵢ². In een kleine handberekening vind je dus eerst de eigenwaarden van A* A, neem je de vierkantswortel om σᵢ te krijgen, en bereken je daarna uᵢ = A vᵢ / σᵢ als σᵢ positief is.</p>
<p>Bij een nulwaarde kan je niet delen. Dan ligt vᵢ in de nulruimte en vul je de al gevonden linker vectoren aan tot een orthonormale basis.</p>
<p><b>Voor een handberekening is dit handig.</b> Voor grote matrices is het vormen van A* A als numerieke tussenstap minder geschikt: het kan kleine singuliere waarden onnauwkeurig maken. Een echt SVD-algoritme gebruikt daarom een stabielere route, die verderop wordt toegelicht.</p>`));
    add(root, B('eigenschap', ': lees de SVD als een opeenvolging van eenvoudige bewerkingen', tex`<p>Voor \(x=\sum_{i=1}^n(v_i^*x)v_i\) geldt</p>
$$Ax=\sum_{i=1}^r\sigma_i(v_i^*x)u_i.$$
<p>De coördinaat \(v_i^*x\) meet hoeveel \(x\) in invoerrichting \(v_i\) wijst. De matrix stuurt dat deel naar \(u_i\) en vermenigvuldigt het met \(\sigma_i\). Deze formule verklaart tegelijk waarom \(v_i\) bij de nulruimte hoort als \(\sigma_i=0\), en waarom de niet-nul \(u_i\)'s de kolomruimte opspannen.</p>`));
    add(root, B('voorbeeld', ': SVD van een 2×2-matrix met de hand', tex`<p><b>Gegeven.</b> \(A\) met rijen \((0,2)\) en \((0,0)\).</p>
<p>Begin met de twee eenvoudige invoerrichtingen: \(e_1=(1,0)^T\) en \(e_2=(0,1)^T\). Rechtstreeks vermenigvuldigen geeft \(Ae_1=0\) en \(Ae_2=(2,0)^T\). De richting \(e_2\) wordt dus twee keer zo lang en gaat naar \(e_1\); de richting \(e_1\) verdwijnt.</p>
<h4>1. Vind de rechter singuliere vectoren</h4>
<p>De matrix \(A^TA=\operatorname{diag}(0,4)\) heeft eigenvector \(e_2\) bij eigenwaarde 4 en eigenvector \(e_1\) bij eigenwaarde 0. Neem de vierkantswortels van die eigenwaarden: \(\sigma_1=2\), \(\sigma_2=0\). Dus \(v_1=e_2\) en \(v_2=e_1\).</p>
<h4>2. Vind de linker singuliere vectoren</h4>
<p>Bij de positieve singuliere waarde gebruik je \(u_1=Av_1/\sigma_1=e_1\). Voor \(\sigma_2=0\) kan je niet delen door \(\sigma_2\); vul daarom \(u_1\) aan tot een orthonormale basis en neem \(u_2=e_2\).</p>
<h4>3. Schrijf de ontbinding op en controleer</h4>
$$U=I,\qquad \Sigma=\begin{bmatrix}2&0\\0&0\end{bmatrix},\qquad V=\begin{bmatrix}0&1\\1&0\end{bmatrix},\qquad A=U\Sigma V^T.$$
<p>De rang is 1. De nulruimte wordt opgespannen door \(v_2=e_1\), want \(Ae_1=0\); de kolomruimte wordt opgespannen door \(u_1=e_1\). Dit voorbeeld laat zien hoe je uit de SVD meteen richtingen, rang en nulruimte afleest.</p>`));
    add(root, B('voorbeeld', ': SVD van een volle 2×2-matrix, stap voor stap', tex`<p><b>Gegeven.</b> \(A\) met rijen \((3,0)\) en \((4,5)\).</p>
<h4>1. Bereken AᵀA</h4>
$$A^TA=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}$$
$$=\begin{bmatrix}25&20\\20&25\end{bmatrix}.$$
<h4>2. Eigenwaarden en eigenvectoren van AᵀA</h4>
<p>De karakteristieke vergelijking is \((25-\lambda)^2-400=0\), dus \(25-\lambda=\pm20\). Dat geeft \(\lambda_1=45\) en \(\lambda_2=5\). Bij 45 hoort \(v_1=(1,1)^T/\sqrt2\), bij 5 hoort \(v_2=(-1,1)^T/\sqrt2\).</p>
<h4>3. Singuliere waarden</h4>
<p>Neem de vierkantswortels: \(\sigma_1=\sqrt{45}=3\sqrt5\approx6.708\) en \(\sigma_2=\sqrt5\approx2.236\).</p>
<h4>4. Linker singuliere vectoren via (12.2)</h4>
<p>\(Av_1=(3,9)^T/\sqrt2\), dus \(u_1=Av_1/\sigma_1=(1,3)^T/\sqrt{10}\).</p>
<p>\(Av_2=(-3,1)^T/\sqrt2\), dus \(u_2=Av_2/\sigma_2=(-3,1)^T/\sqrt{10}\).</p>
<p>Controle: \(u_1^Tu_2=(-3+3)/10=0\). De twee uitvoerrichtingen staan loodrecht.</p>
<h4>5. Controleer met de som van rang-1-matrices</h4>
$$\sigma_1u_1v_1^T=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix},$$
$$\sigma_2u_2v_2^T=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}.$$
<p>Samen geven ze precies \(A\). Ook de normen kloppen: \(\|A\|_F^2=9+16+25=50=45+5\), en \(|\det A|=15=\sigma_1\sigma_2\).</p>
<p><b>Besluit.</b> De richting \((1,1)\) wordt het sterkst uitgerekt, met factor \(3\sqrt5\). De eerste rang-1-term alleen is al een goede benadering van \(A\). Les 2 toont dat ze zelfs de beste is, met fout \(\sigma_2=\sqrt5\) in de 2-norm.</p>`));
    add(root, P(tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,0)\), \((1,1)\), \((0,1)\): volle kolomrang 2.</p>
<p>\(A^TA\) heeft rijen \((2,1),(1,2)\), met inverse \(\tfrac13\) maal rijen \((2,-1),(-1,2)\). Dan</p>
$$A^+=(A^TA)^{-1}A^T=\frac13\begin{bmatrix}2&1&-1\\-1&1&2\end{bmatrix},$$
<p>en \(A^+A=I_2\). Via de SVD is \(A^+=V\Sigma^+U^T\), met \(\Sigma^+\) de getransponeerde van \(\Sigma\) waarin elke positieve \(\sigma_i\) vervangen is door \(1/\sigma_i\); dat geeft hetzelfde.</p>
<p><b>Besluit.</b> Bij volle kolomrang is de pseudo-inverse de linker KK-inverse: \(A^+b\) is de KK-oplossing van \(Ax\approx b\).</p>`, 'Verdieping: de pseudo-inverse en kleinste kwadraten'));

    add(root, tex`<div class="prose"><h2>Berekening</h2>
<p>De SVD van \(A^*\) volgt uit die van \(A\), dus neem \(m\ge n\). In een eerste stap herleid je \(A\) met orthogonale transformaties links en rechts tot een <b>bidiagonale</b> matrix:</p>
$$Q_l^*AQ_r=\begin{bmatrix}A_0\\0\end{bmatrix},$$
<p>met \(A_0\) vierkant, enkel de diagonaal en de eerste bovendiagonaal verschillend van nul. Anders dan bij de Hessenberg-reductie van §9.2.1 mogen \(Q_l\) en \(Q_r\) <b>verschillend</b> zijn: Householder links maakt een kolom nul onder de diagonaal, Householder rechts een rij rechts van de bovendiagonaal, zonder die nullen te verstoren. Daarom kan het tot bidiagonaal, en niet enkel tot Hessenberg. Daarna berekent een iteratief algoritme</p>
$$A_0=U_0\Sigma_0V_0^*, \tag{12.3}$$
<p>en dan is \(A=Q_l\begin{bmatrix}U_0\\0\end{bmatrix}\Sigma_0\,V_0^*Q_r^*\) (de \(U\) hier is \(m\times n\): de dunne SVD).</p>
<p>(12.1) suggereert de eigenwaarden van \(A_0^*A_0\) te berekenen, maar dat is <b>niet stabiel</b>: een stabiel eigenwaardenalgoritme maakt op elke eigenwaarde een fout van de orde \(\|A_0^*A_0\|_2=\|A_0\|_2^2\), en dat is te veel voor kleine \(\sigma_i^2\). Beter is de Hermitiaanse matrix</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix},$$
<p>zonder matrixproduct. Er geldt</p>
$$H\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}=\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}\begin{bmatrix}\Sigma_0&0\\0&-\Sigma_0\end{bmatrix}:$$
<p>de eigenwaarden van \(H\) zijn \(\pm\sigma_1,\dots,\pm\sigma_n\), en de eigenvectoren bevatten zowel de linker als de rechter singuliere vectoren.</p></div>`);
    add(root, B('voorbeeld', ': waarom AᵀA verliest', tex`<p><b>Gegeven.</b> \(\sigma_1=1\), \(\sigma_2=10^{-9}\), in dubbele precisie (\(\epsilon\approx10^{-16}\)).</p>
<p>De eigenwaarden van \(A^TA\) zijn \(1\) en \(10^{-18}\). Een stabiel algoritme maakt fouten van de orde \(\epsilon\|A^TA\|_2\approx10^{-16}\): de eigenwaarde \(10^{-18}\) is volledig verloren, en dus ook \(\sigma_2\). Werk je met \(H\), dan is de fout van de orde \(\epsilon\|A\|_2\approx10^{-16}\) op \(\pm\sigma_2=\pm10^{-9}\): nog zeven correcte cijfers.</p>
<p><b>Besluit.</b> Kwadrateren verdubbelt het aantal verloren cijfers.</p>`));
    ui.quiz(root, { q: 'Een 5×3-matrix heeft singuliere waarden 4, 1, 0. Wat is de dimensie van de nulruimte, en wat is ‖A‖_F?',
      opts: ['1 en √17', '2 en 5', '1 en 4', '3 en √17'], correct: 0,
      why: 'Rang 2 (twee niet-nul σ), dus dim 𝒩(A) = n − r = 3 − 2 = 1. ‖A‖_F = √(16 + 1) = √17.' });
  },
  kern: [
    tex`\(A=U\Sigma V^*\), \(\sigma_1\ge\dots\ge\sigma_p\ge0\); rang = aantal \(\sigma_i>0\).`,
    tex`\(A=\sum_{i=1}^r\sigma_iu_iv_i^*\); \(Av_i=\sigma_iu_i\) (12.2); \(v_i\) eigenvectoren van \(A^*A\) met eigenwaarden \(\sigma_i^2\) (12.1).`,
    tex`\(u_1..u_r\): kolomruimte; \(v_{r+1}..v_n\): nulruimte; \(\|A\|_2=\sigma_1\), \(\|A\|_F^2=\sum\sigma_i^2\).`,
    tex`Berekening: bidiagonaliseren, dan iteratief; gebruik \(\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}\), niet \(A_0^*A_0\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal de SVD van \(A\) met rijen \((3,0)\) en \((0,0)\), en geef \(\mathcal N(A)\) en \(\mathcal R(A)\).</p>`,
      a: tex`<p>\(A^TA=\operatorname{diag}(9,0)\): \(\sigma_1=3\), \(\sigma_2=0\), \(v_1=e_1\), \(v_2=e_2\), \(u_1=Av_1/3=e_1\), \(u_2=e_2\). Dus \(A=I\operatorname{diag}(3,0)I\). \(\mathcal N(A)=\langle e_2\rangle\), \(\mathcal R(A)=\langle e_1\rangle\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \(A^+\) voor \(A\) met rijen \((1,1)\), \((0,1)\), \((1,0)\).</p>`,
      a: tex`<p>\(A^TA\) heeft rijen \((2,1),(1,2)\), inverse \(\tfrac13\) maal rijen \((2,-1),(-1,2)\). \(A^+=(A^TA)^{-1}A^T=\tfrac13\) maal rijen \((1,-1,2)\) en \((1,2,-1)\). Controle: \(A^+A=I_2\).</p>` },
    { t: 'reken', q: tex`<p>Bereken de singuliere waarden van \(A\) met rijen \((1,1)\) en \((0,0)\).</p>`,
      a: tex`<p>\(A^TA\) heeft rijen \((1,1),(1,1)\), eigenwaarden 2 en 0. Dus \(\sigma_1=\sqrt2\), \(\sigma_2=0\); \(v_1=(1,1)/\sqrt2\), \(u_1=Av_1/\sqrt2=(1,0)\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom kan een matrix met orthogonale transformaties tot bidiagonale vorm herleid worden, maar een eigenwaardenprobleem slechts tot Hessenberg-vorm?</p>`,
      a: tex`<p>Voor eigenwaarden moet de transformatie een gelijkvormigheid zijn, \(Q^*AQ\): dezelfde \(Q\) links en rechts. De rechtse vermenigvuldiging vult dan de nullen die de linkse maakte deels weer op, zodat je niet verder komt dan Hessenberg. Voor de SVD mag je links en rechts verschillende orthogonale matrices gebruiken; de singuliere waarden veranderen niet. Zo kan je om beurt een kolom en een rij nul maken.</p>` },
    { t: 'examen', q: tex`<p>Geef de definitie van de SVD en bewijs dat \(\|A\|_2=\sigma_1\) en \(\|A\|_F^2=\sum\sigma_i^2\).</p>`,
      a: tex`<p>Unitaire transformaties bewaren de 2-norm van vectoren en de Frobenius-norm van matrices. Dus \(\|A\|_2=\|\Sigma\|_2\) \(=\max_{\|y\|=1}\|\Sigma y\|=\sigma_1\) (neem \(y=e_1\), en \(\|\Sigma y\|^2=\sum\sigma_i^2y_i^2\le\sigma_1^2\)). \(\|A\|_F=\|U\Sigma V^*\|_F\) \(=\|\Sigma\|_F=\sqrt{\sum\sigma_i^2}\).</p>` },
  ],
});
