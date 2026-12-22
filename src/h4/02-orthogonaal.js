/* =====================================================================
   Hoofdstuk 4 · stap 2: Een orthogonale veeltermbasis (§4.1.4, §4.2.1)
   ===================================================================== */
lessons.push({
  id: 'h4-orthogonaal', title: 'Een orthogonale veeltermbasis',
  lead: 'Hoe vermijd je het slecht geconditioneerde normaalstelsel? Met een orthogonale veeltermbasis. Dan is elke coëfficiënt één deling, en Gram-Schmidt op 1, x, x², … levert zo\'n basis.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Een orthogonale veeltermbasis</h2>
<p>Bij een orthogonale basis heb je geen stelsel nodig. Volgens Stelling 3.4.9 en (3.51) is elke coëfficiënt één deling:</p>$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x)\quad\text{met}\quad a_k=\frac{(\varphi_k,f)}{(\varphi_k,\varphi_k)}. \tag{4.7}$$
<p>Je moet dan wel eerst een orthogonale basis opstellen voor het scalair product (4.2). Dat kan met Gram-Schmidt, vertrekkend van de monomen (4.5). Zie Algoritme 5 en Voorbeeld 3.2.</p><h2>De normalisatie is een vrije keuze</h2>
<p>Je mag elke veelterm van een orthogonale rij herschalen. Is \(\psi_0,\psi_1,\psi_2,\dots\) orthogonaal en \(\varphi_k=\lambda_k\psi_k\) met \(\lambda_k\ne0\), dan is voor \(k\ne j\)</p>
$$(\varphi_k,\varphi_j)=\lambda_k\lambda_j(\psi_k,\psi_j)=0.$$
<p>De lengte kies je dus zelf. Er zijn drie gebruikelijke keuzes.</p><p><b>1. Norm één</b> (orthonormaal): \(\|\varphi_k\|=1\). Dat is wat Algoritme 5 oplevert.</p>
<p><b>2. Vaste waarde in een punt</b>, vaak in het eindpunt:</p>
$$\varphi_k(b)=1. \tag{4.8}$$
<p>Dat kan omdat \(b\) nooit een nulpunt is van \(\varphi_k\) (Stelling 4.2.4).</p>
<p><b>3. Monisch</b>: de leidende coëfficiënt is \(1\).</p>
$$\varphi_k(x)=x^k+c_{k-1}x^{k-1}+\dots+c_1x+c_0. \tag{4.9}$$
<p>Dat kan omdat \(\varphi_k\) altijd exact graad \(k\) heeft.</p>
<p><b>Opmerking 4.1.</b> Je kan keuze 2 of 3 meteen in Algoritme 5 inbouwen. Pas dan twee lijnen aan:</p>
<ul><li><b>lijn 7</b>, waar je normaliseert: schaal volgens (4.8) of (4.9);</li>
<li><b>lijn 4</b>, omdat \(\|q_i\|\) niet meer \(1\) is: \(r_{ij}=(q_i,a_j)/(q_i,q_i)\).</li></ul>
<p>Is \(f\) zelf een veelterm van graad hoogstens \(n\), dan geeft (4.7) \(f\) exact terug.</p><h2>Gram-Schmidt tot graad 3</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(w\equiv1\) op \([-1,1]\). Maak van \(1,x,x^2,x^3\) een <b>monische</b> orthogonale basis.</p>
<p>Trek van elke macht haar projectie op de vorige veeltermen af. De integraal van een oneven functie over \([-1,1]\) is nul, dus veel termen vallen weg.</p>
<h4>1. Graad 0 en 1</h4>
<p>\(\varphi_0=1\). Omdat \((x,\varphi_0)=0\), is \(\varphi_1=x\).</p>
<h4>2. Graad 2</h4>
<p>\((x^2,\varphi_1)=0\), dus trek enkel de projectie op \(\varphi_0\) af:</p>$$\varphi_2=x^2-\frac{(x^2,\varphi_0)}{(\varphi_0,\varphi_0)}\,\varphi_0=x^2-\frac{2/3}{2}=x^2-\tfrac13.$$
<h4>3. Graad 3</h4>
<p>\((x^3,\varphi_0)=(x^3,\varphi_2)=0\), dus trek enkel de projectie op \(\varphi_1\) af:</p>$$\varphi_3=x^3-\frac{(x^3,\varphi_1)}{(\varphi_1,\varphi_1)}\,\varphi_1=x^3-\frac{2/5}{2/3}\,x=x^3-\tfrac35x.$$
<p><b>Besluit.</b> De basis is \(1,\ x,\ x^2-\tfrac13,\ x^3-\tfrac35x\). De normen in het kwadraat zijn \(2,\ \tfrac23,\ \tfrac8{45},\ \tfrac8{175}\). Monisch is dus niet hetzelfde als orthonormaal.</p></div><div class="prose">
<h3>Voorbeeld: benader \(e^x\) met graad 2</h3></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x)=e^x\) op \([-1,1]\), met de basis \(\varphi_0,\varphi_1,\varphi_2\) van hierboven.</p>
<h4>1. Scalaire producten</h4>$$(e^x,\varphi_0)\approx2.3504,\qquad(e^x,\varphi_1)\approx0.7358,\qquad(e^x,\varphi_2)\approx0.0954.$$
<h4>2. Deel door de norm in het kwadraat, zoals in (4.7)</h4>
$$a_0=\frac{2.3504}{2}=1.1752,\quad a_1=\frac{0.7358}{2/3}=1.1036,\quad a_2=\frac{0.0954}{8/45}=0.5367.$$
<h4>3. De benadering</h4>
$$\begin{aligned}y_2(x)&=1.1752+1.1036x+0.5367\bigl(x^2-\tfrac13\bigr)\\&=0.9963+1.1036x+0.5367x^2.\end{aligned}$$
<p><b>Besluit.</b> Drie delingen, geen stelsel. De Taylorveelterm \(1+x+\tfrac12x^2\) is enkel goed rond \(0\), deze verdeelt de fout over het hele interval.</p></div><div class="prose"><h2>Orthogonale veeltermen als basis</h2>
<p>De volgende eigenschappen gelden voor elk interval en elk gewicht, tenzij anders vermeld.</p><p><b>Afspraak.</b> De index is de graad: \(\varphi_k\) heeft exact graad \(k\). Zo'n rij krijg je altijd met Algoritme 5 op \(1,x,x^2,\dots\), in die volgorde.</p></div>`);
    add(root, B('stelling', ' 4.2.1', tex`<p>Het stel orthogonale veeltermen \(\varphi_0(x),\varphi_1(x),\dots,\varphi_n(x)\) vormt een basis van de ruimte \(\mathcal P_n[a,b]\).</p>`));
    add(root, P(tex`<p>De grammatrix (3.43) van \(\varphi_0,\dots,\varphi_n\) is diagonaal, met de positieve getallen \((\varphi_k,\varphi_k)\) op de diagonaal. Ze is dus inverteerbaar, en volgens het gevolg van Stelling 3.4.8 zijn de \(n+1\) veeltermen lineair onafhankelijk. In een ruimte met dimensie \(n+1\) vormen ze dan een basis. Elke veelterm \(y_n\) van graad hoogstens \(n\) kan je dus schrijven in de vorm (4.7).</p>`));
    add(root, B('stelling', ' 4.2.2', tex`<p>Een veelterm die behoort tot een rij orthogonale veeltermen is ook orthogonaal op alle veeltermen van lagere graad.</p>`));
    add(root, P(tex`<p>De cursus noemt het bewijs triviaal. Zij \(q\) een veelterm van graad \(m\lt k\). Volgens Stelling 4.2.1 is \(q=\sum_{i=0}^mc_i\varphi_i\). Dan is</p>
$$(\varphi_k,q)=\sum_{i=0}^mc_i(\varphi_k,\varphi_i)=0,$$
<p>want elke \(i\le m\lt k\).</p>`));
    add(root, tex`<div class="prose"><p>\(\varphi_k(x)\) staat dus loodrecht op \(1,x,x^2,\dots,x^{k-1}\) en op alle lineaire combinaties daarvan.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(\varphi_2(x)=x^2-\tfrac13\) op \([-1,1]\). Controleer Stelling 4.2.2.</p>
<h4>1. Lagere graad geeft nul</h4>
<p>\((\varphi_2,1)=\tfrac23-\tfrac23=0\) en \((\varphi_2,x)=0\), dus ook bijvoorbeeld \((\varphi_2,4-x)=0\).</p>
<h4>2. Gelijke graad niet</h4>
$$(\varphi_2,x^2)=\int_{-1}^1\bigl(x^4-\tfrac13x^2\bigr)\mathrm dx=\tfrac25-\tfrac29=\tfrac8{45}\ne0$$</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Benader \(x^3\) op \([-1,1]\) door een rechte. Waarop staat het residu loodrecht?</p>
<h4>1. De rechte</h4>
<p>(4.7) geeft \(a_0=0\) en \(a_1=\frac{2/5}{2/3}=\tfrac35\).</p>
<h4>2. Het residu</h4>
$$x^3-\tfrac35x=\varphi_3$$
<p><b>Besluit.</b> Het residu staat loodrecht op alle veeltermen van graad hoogstens 2, niet enkel op die van graad 1.</p></div><div class="prose"><p>De demo vergelijkt de grammatrix van de monomen met die van de orthogonale veeltermen.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, monomen of orthogonale veeltermen?</h2>
<p>Elk vakje toont hoe sterk twee basisfuncties op elkaar lijken: \(|\cos|\) van de hoek ertussen. Fel betekent bijna evenwijdig. Verhoog \(n\).</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const leg = (k, x) => { let p0 = 1, p1 = x; if (k === 0) return 1; for (let j = 2; j <= k; j++) { const p2 = ((2 * j - 1) * x * p1 - (j - 1) * p0) / j; p0 = p1; p1 = p2; } return p1; };
      const kapMono = m => { const N = m + 1, G = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => ((i + j) % 2 ? 0 : 2 / (i + j + 1)))); const ev = LA.eigSym(G); return ev[N - 1] / ev[0]; };
      const VIR = ['#8b7fe0', '#5474d0', '#3f86cb', '#2f98c1', '#24aab2', '#27ba9d', '#40c983', '#69d466', '#98dc4c', '#c9e03c', '#f4e04a'];
      const xs = linspace(-1, 1, 201);
      const paneel = (naam, n, f, cos, kap) => {
        const X = x => 10 + 260 * x / 2 + 130, Y = y => 75 - 68 * y, m = 260 / (n + 1);
        const krommen = Array.from({ length: n + 1 }, (_, k) => '<polyline fill="none" stroke="' + VIR[Math.round(k * 10 / Math.max(n, 1))] + '" stroke-width="2" points="' + xs.map(x => X(x) + ',' + Y(f(k, x))).join(' ') + '"/>').join('');
        let vakjes = '';
        for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) vakjes += '<rect x="' + (10 + j * m + 1) + '" y="' + (i * m + 1) + '" width="' + (m - 2) + '" height="' + (m - 2) + '" rx="2" fill="#f4e04a" opacity="' + (0.07 + 0.93 * cos(i, j) ** 3) + '"/>';
        return '<div style="flex:1 1 240px;max-width:300px;text-align:center"><b>' + naam + '</b>'
          + '<svg viewBox="0 0 280 150" width="100%" style="display:block" role="img" aria-label="' + naam + '">' + krommen + '</svg>'
          + '<svg viewBox="0 0 280 262" width="100%" style="display:block;margin-top:8px" role="img" aria-label="gelijkenis tussen de basisfuncties">' + vakjes + '</svg>'
          + '<div style="font-size:26px;font-weight:700;margin-top:4px">κ ≈ ' + (kap < 1000 ? Math.round(kap) : fmt(kap, 1, 'exp')) + '</div></div>';
      };
      const draw = n => {
        out.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:18px 36px;justify-content:center">'
          + paneel('monomen', n, (k, x) => x ** k, (i, j) => ((i + j) % 2 ? 0 : Math.sqrt((2 * i + 1) * (2 * j + 1)) / (i + j + 1)), kapMono(n))
          + paneel('Legendre', n, leg, (i, j) => (i === j ? 1 : 0), 2 * n + 1) + '</div>';
      };
      ui.slider(c, { label: 'n', min: 1, max: 10, step: 1, value: 6, fmt: v => String(v) }, draw);
      draw(6);
    }
    add(root, tex`<div class="prose"><ul>
<li><b>Monomen:</b> veel felle vakjes naast de diagonaal. De basis is bijna lineair afhankelijk, en \(\kappa\) groeit per graad met ongeveer een factor vijf. Vanaf \(n=9\) is \(\kappa>10^6\).</li>
<li><b>Legendre:</b> enkel de diagonaal. \(\kappa=2n+1\), en na normeren zelfs \(1\).</li></ul></div>`);
    ui.quiz(root, { q: 'φ₃ is een monische orthogonale veelterm. Welk scalair product is zeker nul?',
      opts: ['(φ₃, x³)', '(φ₃, 2 − 5x + x²)', '(φ₃, φ₃)'], correct: 1,
      why: 'Stelling 4.2.2 zegt dat φ₃ loodrecht staat op elke veelterm van graad lager dan 3. (φ₃, x³) = (φ₃, φ₃) > 0, want x³ = φ₃ + (lagere graad).' });
  },
});
