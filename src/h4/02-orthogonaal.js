/* =====================================================================
   Hoofdstuk 4 · stap 2: Een orthogonale veeltermbasis (§4.1.4, §4.2.1)
   ===================================================================== */
lessons.push({
  id: 'h4-orthogonaal', title: 'Een orthogonale veeltermbasis',
  lead: 'Hoe vermijd je het slecht geconditioneerde normaalstelsel? Met een orthogonale veeltermbasis. Dan is elke coëfficiënt één deling, en Gram-Schmidt op 1, x, x², … levert zo\'n basis.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Bij een orthogonale basis valt het normaalstelsel uiteen in losse vergelijkingen. Elke coëfficiënt is dan het scalair product van \(f\) met één basisveelterm, gedeeld door de norm in het kwadraat. Er is geen stelsel meer op te lossen, dus ook geen slechte conditie.</p>
<p>Zo'n basis maak je met Gram-Schmidt, vertrekkend van \(1,x,x^2,\dots\) Je mag elke basisveelterm daarna nog met een getal vermenigvuldigen. Dat verandert niets aan de orthogonaliteit. Daarom kiest men vaak een handige schaal, bijvoorbeeld leidende coëfficiënt 1. Twee eenvoudige eigenschappen volgen. De orthogonale veeltermen vormen een basis. En elke orthogonale veelterm staat loodrecht op alle veeltermen van lagere graad.</p>
<h2>Een orthogonale veeltermbasis</h2>
<p>Bij een orthogonale basis is er, volgens Stelling 3.4.9, een expliciete uitdrukking voor de beste benadering, namelijk (3.51). In de notaties van dit hoofdstuk is dat</p>
$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x)\quad\text{met}\quad a_k=\frac{(\varphi_k,f)}{(\varphi_k,\varphi_k)}. \tag{4.7}$$
<p>Om (4.7) te gebruiken, moet je eerst een orthogonale veeltermbasis opstellen voor het scalair product (4.2). Dat kan bijvoorbeeld met Gram-Schmidt, vertrekkend van de monomiale basis (4.5). Zie Algoritme 5 voor de pseudocode en Voorbeeld 3.2 voor een illustratie.</p>
<h2>De normalisatie is een vrije keuze</h2>
<p>Bij het opstellen van een rij orthogonale veeltermen heb je nog wat keuzevrijheid. Is \(\psi_0(x),\psi_1(x),\psi_2(x),\dots\) een orthogonale rij, dan is ook de rij \(\varphi_k(x)=\lambda_k\psi_k(x)\) met \(\lambda_k\in\mathbb R_0\) orthogonaal. Inderdaad, \((\lambda_k\psi_k,\lambda_j\psi_j)=\lambda_k\lambda_j(\psi_k,\psi_j)=0\) voor \(k\ne j\).</p>
<p>Algoritme 5 geeft een orthonormale basis in strikte zin, met \(\|\varphi_k\|=1\) voor \(k=0,\dots,n\). Hier is \(\|\cdot\|\) de natuurlijke norm van het scalair product. Twee andere normalisaties worden ook veel gebruikt.</p>
<ul><li><b>Een vaste waarde in een punt.</b> Je kiest \(\lambda_k\) zo dat \(\varphi_k(x)\) in een bepaald punt een bepaalde waarde heeft. Voor orthogonale veeltermen op \([a,b]\) eist men vaak
$$\varphi_k(b)=1. \tag{4.8}$$
Dat kan als \(b\) geen nulpunt is van \(\varphi_k(x)\). Later blijkt dat dit altijd zo is (Stelling 4.2.4).</li>
<li><b>Een vaste leidende coëfficiënt.</b> Je kiest \(\lambda_k\) zo dat de coëfficiënt van de hoogste macht van \(x\) een gegeven waarde heeft. Meestal is dat 1, dus
$$\varphi_k(x)=x^k+c_{k-1}x^{k-1}+\dots+c_1x+c_0. \tag{4.9}$$
Dan heten de veeltermen <b>monisch</b>. Dat kan enkel als elke \(\varphi_k(x)\) exact graad \(k\) heeft. Ook dat is altijd zo.</li></ul>
<p><b>Opmerking 4.1.</b> Je kan (4.8) of (4.9) meteen opleggen in Algoritme 5, door lijn 7 aan te passen, waar de normalisatie gebeurt. Dan moet je ook lijn 4 aanpassen tot \(r_{ij}=(\vec q_i,\vec q_j)/(\vec q_i,\vec q_i)\). De basisvectoren hebben dan immers geen norm 1 meer, dus moet je bij het projecteren door hun norm in het kwadraat delen, zoals in (3.51).</p>
<p>Heb je de orthogonale veeltermen, dan bereken je de beste benadering van \(f\) met (4.7). Is \(f\) zelf een veelterm van graad hoogstens \(n\), dan is het rechterlid van (4.7) geen benadering maar een exacte ontwikkeling van \(f\).</p>
<h2>Gram-Schmidt tot graad 3</h2>
<p>Neem \(w\equiv1\) op \([-1,1]\) en maak de monomen \(1,x,x^2,x^3\) monisch orthogonaal. Handig is dat de integraal van een oneven functie over \([-1,1]\) nul is.</p>
<ul><li>\(\varphi_0(x)=1\).</li>
<li>\((x,1)=\int_{-1}^1x\,\mathrm dx=0\), dus \(\varphi_1(x)=x\).</li>
<li>\((x^2,1)=\tfrac23\), \((1,1)=2\) en \((x^2,x)=0\). Enkel de projectie op \(\varphi_0\) blijft over, dus \(\varphi_2(x)=x^2-\frac{2/3}2=x^2-\tfrac13\).</li>
<li>\((x^3,1)=0\) en \((x^3,\varphi_2)=0\), want beide integranden zijn oneven. Verder is \((x^3,x)=\tfrac25\) en \((x,x)=\tfrac23\). Dus \(\varphi_3(x)=x^3-\frac{2/5}{2/3}x=x^3-\tfrac35x\).</li></ul>
<p>De normen zijn \(\|\varphi_0\|^2=2\), \(\|\varphi_1\|^2=\tfrac23\), \(\|\varphi_2\|^2=\tfrac8{45}\) en \(\|\varphi_3\|^2=\tfrac8{175}\). Monisch is dus niet hetzelfde als orthonormaal. Een veelterm van even graad is hier even, een van oneven graad oneven. Daarom vallen zoveel integralen weg.</p>
<p>Gebruik die basis om \(f(x)=e^x\) te benaderen door een veelterm van graad 2. Met partiële integratie is \((e^x,1)=e-e^{-1}\approx2.3504\), \((e^x,x)=2e^{-1}\approx0.7358\) en \((e^x,x^2)=e-5e^{-1}\approx0.8789\). Dan is \((e^x,\varphi_2)\approx0.8789-\tfrac13\cdot2.3504\approx0.0954\). Formule (4.7) geeft</p>
$$\begin{aligned}a_0&=\frac{2.3504}2=1.1752,\qquad a_1=\frac{0.7358}{2/3}=1.1036,\\a_2&=\frac{0.0954}{8/45}=0.5367.\end{aligned}$$
<p>In de monomiale basis is dat</p>
$$\begin{aligned}y_2(x)&=1.1752+1.1036x+0.5367\bigl(x^2-\tfrac13\bigr)\\&=0.9963+1.1036x+0.5367x^2.\end{aligned}$$
<p>Drie delingen, geen stelsel. Vergelijk met de Taylorveelterm \(1+x+\tfrac12x^2\). De kleinste-kwadratenbenadering verdeelt de fout over het hele interval.</p>

<h2>Orthogonale veeltermen als basis</h2>
<p>We bewijzen nu enkele eigenschappen van orthogonale veeltermen. Tenzij anders vermeld, hangen ze niet af van de gewichtsfunctie en van het interval. We bekijken altijd rijen orthogonale veeltermen waarin opeenvolgende veeltermen opeenvolgende graad hebben. De eerste veelterm heeft graad nul. We schrijven \(\varphi_0(x),\varphi_1(x),\varphi_2(x),\dots\), en de index is de graad. Algoritme 5, toegepast op de geordende monomiale basis, levert altijd zo'n rij.</p></div>`);
    add(root, B('stelling', ' 4.2.1', tex`<p>Het stel orthogonale veeltermen \(\varphi_0(x),\varphi_1(x),\dots,\varphi_n(x)\) vormt een basis van de ruimte \(\mathcal P_n[a,b]\).</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Orthogonale vectoren die niet nul zijn, zijn altijd lineair onafhankelijk. Er zijn er \(n+1\), en de ruimte heeft dimensie \(n+1\).</p>
<p>De grammatrix (3.43) van \(\varphi_0,\dots,\varphi_n\) is diagonaal, met de positieve getallen \((\varphi_k,\varphi_k)\) op de diagonaal. Ze is dus inverteerbaar, en volgens het gevolg van Stelling 3.4.8 zijn de \(n+1\) veeltermen lineair onafhankelijk. In een ruimte met dimensie \(n+1\) vormen ze dan een basis. Elke veelterm \(y_n\) van graad hoogstens \(n\) kan je dus schrijven in de vorm (4.7).</p>`));
    add(root, B('stelling', ' 4.2.2', tex`<p>Een veelterm die behoort tot een rij orthogonale veeltermen is ook orthogonaal op alle veeltermen van lagere graad.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Een veelterm van lagere graad is een combinatie van de vorige orthogonale veeltermen, en op die staat \(\varphi_k\) loodrecht.</p>
<p>De cursus noemt het bewijs triviaal. Zij \(q\) een veelterm van graad \(m\lt k\). Volgens Stelling 4.2.1 is \(q=\sum_{i=0}^mc_i\varphi_i\). Dan is</p>
$$(\varphi_k,q)=\sum_{i=0}^mc_i(\varphi_k,\varphi_i)=0,$$
<p>want elke \(i\le m\lt k\).</p>`));
    add(root, tex`<div class="prose"><p>De veelterm \(\varphi_k(x)\) staat dus niet alleen loodrecht op alle \(\varphi_i(x)\) met \(i\lt k\). Hij staat ook loodrecht op \(1,x,x^2,\dots,x^{k-1}\) en op alle lineaire combinaties daarvan.</p>
<p>Controleer dat met \(\varphi_2(x)=x^2-\tfrac13\) op \([-1,1]\). Er geldt \((\varphi_2,1)=\tfrac23-\tfrac23=0\) en \((\varphi_2,x)=0\), dus ook \((\varphi_2,4-x)=0\). Voor dezelfde graad geldt het niet. Zo is</p>
$$(\varphi_2,x^2)=\int_{-1}^1\bigl(x^4-\tfrac13x^2\bigr)\mathrm dx=\tfrac25-\tfrac29=\tfrac8{45}\ne0.$$
<p>Uit Stelling 4.2.2 volgt ook iets over het residu. Benader je \(x^3\) door een rechte, dan geeft (4.7) \(a_0=0\) en \(a_1=\frac{2/5}{2/3}=\tfrac35\). Het residu \(x^3-\tfrac35x\) is precies \(\varphi_3\). Het staat dus loodrecht op alle veeltermen van graad hoogstens 2, niet enkel op die van graad 1.</p>
<p>De demo vergelijkt de grammatrix van de monomen met die van de orthogonale veeltermen.</p></div>`);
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
