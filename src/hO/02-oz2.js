/* =====================================================================
   Oefenzitting 2 · Benaderen van functies (hoofdstuk 3)
   ===================================================================== */

/* Venndiagram van A, B en C met de zeven gebieden die in het bewijs tellen */
function oz2Venn() {
  const cirkel = (cx, cy, kl, lbl, lx, ly) => `<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="${kl}" stroke-width="2.2"/><text x="${lx}" y="${ly}" font-weight="700" fill="${kl}" font-size="16">${lbl}</text>`;
  const t = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="var(--ink)">${s}</text>`;
  return `<figure class="fig-plot"><svg viewBox="0 0 300 230" width="300" style="max-width:100%;display:block;margin:auto" role="img" aria-label="Venndiagram van drie verzamelingen A, B en C met gebieden a tot g">
${cirkel(115, 85, 'var(--accent)', 'A', 40, 40)}${cirkel(185, 85, 'var(--warm)', 'B', 248, 40)}${cirkel(150, 145, 'var(--hot)', 'C', 145, 226)}
${t(88, 75, 'a')}${t(212, 75, 'b')}${t(150, 185, 'c')}${t(150, 62, 'd')}${t(112, 135, 'e')}${t(188, 135, 'f')}${t(150, 112, 'g')}</svg>
<figcaption>De letters noemen de gebieden. Zo is \\(a\\) het deel van \\(A\\) dat niet in \\(B\\) of \\(C\\) ligt, en \\(g\\) het deel dat in alle drie ligt.</figcaption></figure>`;
}

/* T_5 met de eigenwaarden van de matrix uit opgave 6 */
function oz2T5() {
  const xs = range(-1, 1, 301), nul = [0, 1, 2, 3, 4].map(k => Math.cos((2 * k + 1) * Math.PI / 10));
  return fig(ui.plot({
    x: [-1, 1], y: [-1.1, 1.1], width: 520, height: 210, xticks: [-1, -0.5, 0, 0.5, 1], yticks: [-1, 0, 1],
    aria: 'Chebyshev-veelterm T5 met zijn vijf nulpunten',
    series: [
      { pts: xs.map(x => [x, cheb(x, 5)[5]]), color: 'var(--accent)', width: 2, label: 'T₅(x)' },
      { pts: nul.map(x => [x, 0]), noLine: true, marker: true, r: 5, color: 'var(--warm)', label: 'eigenwaarden van de matrix' },
    ],
  }), tex`De vijf eigenwaarden \(\pm0.9511\), \(\pm0.5878\) en \(0\) vallen precies op de nulpunten \(\cos\frac{(2k+1)\pi}{10}\) van \(T_5\).`);
}

/* conditiegetal van de grammatrix op [-1,1] met w = 1 (MATLAB, opgave 7) */
const OZ2_COND = [[3, 67.6, 5.93], [6, 1.02e4, 8.74], [9, 1.69e6, 13.5], [12, 2.96e8, 16.3], [15, 5.29e10, 21.1]];
function oz2Cond() {
  return fig(ui.plot({
    x: [2, 16], y: [1, 1e11], ylog: true, width: 520, height: 230, xticks: [3, 6, 9, 12, 15], yticks: [0, 2, 4, 6, 8, 10],
    xlabel: 'graad n', ylabel: 'κ(G)', aria: 'conditiegetal van de grammatrix voor monomen en Chebyshev-veeltermen',
    series: [
      { pts: OZ2_COND.map(r => [r[0], r[1]]), color: 'var(--hot)', width: 2, marker: true, label: 'monomen' },
      { pts: OZ2_COND.map(r => [r[0], r[2]]), color: 'var(--accent)', width: 2, marker: true, label: 'Chebyshev' },
    ],
  }), tex`Conditiegetal van de grammatrix voor \(\int_{-1}^1f(x)g(x)\,dx\), op een logaritmische schaal. Bij de monomen wint \(\kappa\) ongeveer een factor 100 per drie graden, bij de Chebyshev-veeltermen blijft hij onder 25.`);
}

ozLes({
  id: 'hO-oz2',
  title: 'Oefenzitting 2 · Benaderen van functies',
  lead: 'Afstanden, normen en scalaire producten nagaan, Chebyshev-veeltermen met Gram-Schmidt, hun nulpunten als eigenwaarden, en de conditie van de grammatrix.',
  vragen: [
    {
      titel: 'Opgave 1 · De afstand van Silverman',
      stem: tex`<p>Op een verzameling \(S\) van eindige verzamelingen definieert men \(\rho(A,B)=\#(A\triangle B)=\#\bigl((A\cup B)\setminus(A\cap B)\bigr)\), het aantal elementen in het symmetrisch verschil. Toon aan dat \(\rho\) een afstand is.</p>`,
      les: [['h3-afstand', 'Afstand']],
      delen: [
        {
          a: () => tex`<h4>1. Ga de vier eigenschappen na</h4>
<p>Neem \(A,B,C\in S\) en ga de vier eigenschappen na.</p>
<ol><li>\(\rho(A,B)\ge0\), want het is een aantal elementen.</li>
<li>\(\rho(A,B)=0\) betekent \(A\triangle B=\emptyset\). Er is dan geen element dat in de ene verzameling zit en niet in de andere, dus \(A=B\). Omgekeerd is \(\rho(A,A)=0\).</li>
<li>\(\rho(A,B)=\rho(B,A)\), want \(\cup\) en \(\cap\) zijn symmetrisch.</li>
<li>Voor de driehoeksongelijkheid tel je de elementen per gebied van het Venndiagram.</li></ol>
<h4>2. Tel per gebied</h4>
${oz2Venn()}
<p>Schrijf \(\#a\) voor het aantal elementen in gebied \(a\). Een element telt mee in \(A\triangle B\) als het in precies één van beide zit. Dat geeft</p>
$$\begin{aligned}\rho(A,B)&=\#a+\#e+\#b+\#f,\\ \rho(A,C)&=\#a+\#d+\#c+\#f,\\ \rho(C,B)&=\#c+\#e+\#b+\#d.\end{aligned}$$
<h4>3. Tel de afstanden op</h4>
<p>Tel de laatste twee op:</p>
$$\rho(A,C)+\rho(C,B)=\rho(A,B)+2\#c+2\#d\ \ge\ \rho(A,B).$$
<p><b>Besluit.</b> Dus \(\rho(A,B)\le\rho(A,C)+\rho(C,B)\). Er is gelijkheid als de gebieden \(c\) en \(d\) leeg zijn.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Wanneer is dit een norm?',
      stem: tex`<p>Op \(C[-1,1]\) is de \(L_p\)-norm \(\|f\|_p=\bigl(\int_{-1}^1|f(x)|^p\,dx\bigr)^{1/p}\). Voor welke \(p\in\mathbb N\), \(p\ge1\), is ook</p>
$$\|f\|_p'=\Bigl|\int_{-1}^1f(x)^p\,dx\Bigr|^{1/p}$$
<p>een norm? Motiveer.</p>`,
      les: [['h3-norm', 'Normen']],
      delen: [
        {
          a: tex`<h4>1. \(p\) even</h4>
<p>Dan is \(f(x)^p=|f(x)|^p\ge0\). De integraal is niet negatief, de absolute waarde verandert niets, en \(\|f\|'_p=\|f\|_p\). Het is dus gewoon de \(L_p\)-norm.</p>
<h4>2. \(p\) oneven</h4>
<p>Dan is het geen norm. Neem \(f(x)=x\). Omdat \(x^p\) oneven is, is \(\int_{-1}^1x^p\,dx=0\) en dus \(\|x\|'_p=0\), terwijl \(x\) niet de nulfunctie is. De eigenschap "\(\|f\|=0\) enkel als \(f=0\)" faalt.</p>
<p><b>Besluit.</b> \(\|\cdot\|'_p\) is een norm als en alleen als \(p\) even is.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 · Het scalair product van Frobenius',
      stem: tex`<p>Op \(V=\mathbb R^{m\times n}\) definiëren we \((A,B)_F=\operatorname{trace}(A^TB)\).</p>`,
      les: [['h3-unitair', 'Scalair product']],
      delen: [
        {
          q: tex`Toon aan dat \((\cdot,\cdot)_F\) een scalair product is.`,
          a: tex`<ol><li>Lineair in het tweede argument: \((A,aB+B')_F=\operatorname{trace}(aA^TB+A^TB')=a(A,B)_F+(A,B')_F\), omdat het spoor lineair is. Lineariteit in het eerste argument gaat op dezelfde manier.</li>
<li>Symmetrisch: \((A,B)_F=\operatorname{trace}(A^TB)=\operatorname{trace}\bigl((A^TB)^T\bigr)=\operatorname{trace}(B^TA)=(B,A)_F\), want een matrix en haar getransponeerde hebben hetzelfde spoor.</li>
<li>Positief: het diagonaalelement \(j\) van \(A^TA\) is \(\sum_ia_{ij}^2\), dus \((A,A)_F=\sum_{i,j}a_{ij}^2\ge0\), met gelijkheid alleen als alle \(a_{ij}=0\).</li></ol>`,
        },
        {
          q: tex`Toon aan dat de geïnduceerde norm gelijk is aan de 2-norm van de gevectoriseerde matrix: \(\|A\|_F=\|\operatorname{vec}(A)\|_2\).`,
          a: tex`<p>Uit het vorige deel:</p>
$$\|A\|_F=\sqrt{\operatorname{trace}(A^TA)}=\sqrt{\sum_{i=1}^m\sum_{j=1}^na_{ij}^2}.$$
<p>Dat is de som van de kwadraten van alle elementen, in welke volgorde je ze ook in een vector van lengte \(mn\) zet. Met de kolommen onder elkaar is het precies \(\|\operatorname{vec}(A)\|_2\).</p>`,
        },
        {
          q: tex`Bereken \(\|A\|_F\) voor \(A=\begin{bmatrix}1&2\\3&\sqrt2\end{bmatrix}\) en de afstand tot \(B=\begin{bmatrix}4&2\\3&4+\sqrt2\end{bmatrix}\).`,
          a: tex`$$\|A\|_F=\sqrt{1+4+9+2}=\sqrt{16}=4.$$
$$B-A=\begin{bmatrix}3&0\\0&4\end{bmatrix},\qquad\rho_F(A,B)=\|B-A\|_F=\sqrt{9+0+0+16}=5.$$`,
        },
      ],
    },
    {
      titel: 'Opgave 4 · Het Sobolev-scalair product',
      stem: tex`<p>Op \(V=C^1[a,b]\) is \((f,g)_{H^1}=\int_a^b\bigl(f(x)g(x)+f'(x)g'(x)\bigr)dx\).</p>`,
      les: [['h3-unitair', 'Scalair product']],
      delen: [
        {
          q: tex`Toon aan dat dit een scalair product is en geef de geïnduceerde norm.`,
          a: tex`<p>Lineariteit en symmetrie volgen meteen uit die van de integraal en van het product. Voor de positiviteit: \((f,f)_{H^1}=\int_a^b(f^2+f'^2)\,dx\ge0\). Is \(f\neq0\), dan is \(f^2\) continu en ergens strikt positief, dus de integraal is strikt positief.</p>
$$\|f\|_{H^1}=\sqrt{\int_a^bf(x)^2\,dx+\int_a^bf'(x)^2\,dx}.$$`,
        },
        {
          q: tex`Is \((f,g)=\int_a^bf'(x)g'(x)\,dx\) een scalair product op \(V\)?`,
          a: tex`<p>Nee. Neem een constante \(f(x)=C\neq0\). Dan is \(f'=0\) en \((f,f)=0\), terwijl \(f\) niet nul is.</p>`,
        },
        {
          q: tex`Bereken de Sobolev-afstand en de \(L_2\)-afstand (met \(w=1\)) tussen \(x\) en \(e^x\) op \([0,1]\).`,
          a: tex`<p>Neem \(h(x)=x-e^x\), dan is \(h'(x)=1-e^x\).</p>
$$\int_0^1(x-e^x)^2dx=\Bigl[\tfrac{x^3}3\Bigr]_0^1+\Bigl[\tfrac{e^{2x}}2\Bigr]_0^1-2\Bigl[(x-1)e^x\Bigr]_0^1=\tfrac13+\tfrac{e^2-1}2-2=\tfrac{e^2}2-\tfrac{13}6,$$
$$\int_0^1(1-e^x)^2dx=1+\tfrac{e^2-1}2-2(e-1)=\tfrac{e^2}2-2e+\tfrac52.$$
<p><b>Besluit.</b> De afstanden zijn</p>
$$\rho_{L_2}=\sqrt{\tfrac{e^2}2-\tfrac{13}6}\approx1.236,\qquad\rho_{H^1}=\sqrt{e^2-2e+\tfrac13}\approx1.512.$$`,
        },
        {
          q: tex`Toon aan dat \(\|f\|_{H^1}\ge\|f\|_{L_2}\) voor alle \(f\in V\).`,
          a: tex`<p>\(\|f\|_{H^1}^2=\|f\|_{L_2}^2+\|f'\|_{L_2}^2\ge\|f\|_{L_2}^2\). Neem de wortel.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Chebyshev-veeltermen met Gram-Schmidt',
      stem: tex`<p>Gebruik het scalair product \((f,g)=\int_{-1}^1\frac{f(x)g(x)}{\sqrt{1-x^2}}\,dx\). Tip: \(\frac{d}{dx}\arcsin x=\frac1{\sqrt{1-x^2}}\).</p>`,
      les: [['h4-orthogonaal', 'Orthogonale veeltermen'], ['h4-klassiek', 'Klassieke orthogonale veeltermen']],
      delen: [
        {
          q: tex`Orthogonaliseer \(\{1,x,x^2,x^3\}\) tot \(\{T_0,\ldots,T_3\}\). Start met \(T_0=1\) en ga na dat \(\|T_0\|^2=\pi\). Normaliseer zo dat de coëfficiënt van \(x^i\) in \(T_i\) gelijk is aan \(2^{i-1}\).`,
          a: tex`$$\|T_0\|^2=\int_{-1}^1\frac{dx}{\sqrt{1-x^2}}=\bigl[\arcsin x\bigr]_{-1}^1=\pi.$$
<h4>1. De integralen die je nodig hebt</h4>
<p>Twee integralen komen steeds terug. Met \(x=\cos\theta\) is \(\int_{-1}^1\frac{x^{2k}}{\sqrt{1-x^2}}dx=\int_0^\pi\cos^{2k}\theta\,d\theta\). Dat geeft \(\pi/2\) voor \(k=1\) en \(3\pi/8\) voor \(k=2\). Integralen met een oneven macht zijn nul, want de integrand is oneven.</p>
<h4>2. \(T_1\)</h4>
<p>\(\tilde T_1=x-\frac{(x,T_0)}{(T_0,T_0)}T_0=x\), want \((x,1)=0\). De coëfficiënt is al \(2^0=1\), dus \(T_1=x\).</p>
<h4>3. \(T_2\)</h4>
$$\tilde T_2=x^2-\frac{(x^2,1)}{(1,1)}\cdot1-\frac{(x^2,x)}{(x,x)}\,x=x^2-\frac{\pi/2}{\pi}-0=x^2-\tfrac12.$$
<p>Maal 2 geeft \(T_2=2x^2-1\).</p>
<h4>4. \(T_3\)</h4>
<p>\((x^3,1)=0\) en \((x^3,T_2)=0\), want beide integranden zijn oneven. Er blijft</p>
$$\tilde T_3=x^3-\frac{(x^3,x)}{(x,x)}\,x=x^3-\frac{3\pi/8}{\pi/2}\,x=x^3-\tfrac34x.$$
<p>Maal 4 geeft \(T_3=4x^3-3x\).</p>`,
        },
        {
          q: tex`Deze veeltermen voldoen aan \(T_{n+1}=2xT_n-T_{n-1}\). Bereken \(T_4\) en \(T_5\).`,
          a: tex`$$\begin{aligned}T_4&=2x(4x^3-3x)-(2x^2-1)=8x^4-8x^2+1,\\ T_5&=2x(8x^4-8x^2+1)-(4x^3-3x)=16x^5-20x^3+5x.\end{aligned}$$`,
        },
      ],
    },
    {
      titel: 'Opgave 6 · Nulpunten als eigenwaarden',
      stem: tex`<p>Leid uit de recursie van opgave 5 een matrix af waarvan de eigenwaarden de nulpunten van \(T_5\) zijn. Schrijf de recursies tot \(T_5\) als een stelsel met de termen \(xT_i\) en \(T_5\) rechts, en gebruik de vector \((T_0,\ldots,T_4)\). Controleer met <code>eig</code>.</p>`,
      les: [['h4-recursie', 'De recursiebetrekking']],
      delen: [
        {
          a: () => tex`<h4>1. Herschrijf de recursie</h4>
<p>Herschrijf de recursie als \(xT_n=\tfrac12T_{n-1}+\tfrac12T_{n+1}\), en \(xT_0=T_1\):</p>
$$\begin{aligned}xT_0&=T_1,\\ xT_1&=\tfrac12T_0+\tfrac12T_2,\\ xT_2&=\tfrac12T_1+\tfrac12T_3,\\ xT_3&=\tfrac12T_2+\tfrac12T_4,\\ xT_4&=\tfrac12T_3+\tfrac12T_5.\end{aligned}$$
<h4>2. Zet ze in een matrix</h4>
<p>In matrixvorm, met \(t(x)=(T_0(x),\ldots,T_4(x))^T\):</p>
$$\underbrace{\begin{bmatrix}0&1&&&\\\tfrac12&0&\tfrac12&&\\&\tfrac12&0&\tfrac12&\\&&\tfrac12&0&\tfrac12\\&&&\tfrac12&0\end{bmatrix}}_{A}t(x)=x\,t(x)-\begin{bmatrix}0\\0\\0\\0\\\tfrac12T_5(x)\end{bmatrix}.$$
<h4>3. Vul een nulpunt in</h4>
<p>Is \(x^*\) een nulpunt van \(T_5\), dan valt de laatste term weg en is \(At(x^*)=x^*t(x^*)\). Omdat \(T_0=1\) is \(t(x^*)\neq0\), dus \(x^*\) is een eigenwaarde van \(A\). \(T_5\) heeft vijf verschillende nulpunten en \(A\) is \(5\times5\), dus het zijn precies de eigenwaarden.</p>
<h4>4. Controleer in MATLAB</h4>
${code(`
A = diag(1/2*ones(4,1), -1) + diag(1/2*ones(4,1), 1);
A(1,2) = 1;
eig(A)     % -0.9511  -0.5878  0.0000  0.5878  0.9511
`)}
${oz2T5()}`,
        },
      ],
    },
    {
      titel: 'Opgave 7 · De conditie van de grammatrix',
      stem: tex`<p>We bekijken het normaalstelsel voor de benadering door veeltermen in \(L_2[-1,1]\) met \((f,g)=\int_{-1}^1f(x)g(x)\,dx\).</p>`,
      les: [['h4-continu', 'Continue kleinstekwadratenbenadering'], ['h4-orthogonaal', 'Orthogonale veeltermen']],
      delen: [
        {
          q: tex`Stel de grammatrix op voor de monomen \(\{1,x,\ldots,x^n\}\) zonder integralen numeriek uit te rekenen, en bereken haar conditiegetal voor verschillende \(n\). Pas <code>almosthilbertmatrix.m</code> aan.`,
          a: tex`<p>Met indices vanaf 1 is element \((i,j)\) gelijk aan</p>
$$\int_{-1}^1x^{i-1}x^{j-1}\,dx=\int_{-1}^1x^{i+j-2}\,dx=\begin{cases}\dfrac{2}{i+j-1}&i+j\text{ even},\\[2mm]0&i+j\text{ oneven}.\end{cases}$$
<p>Op \([0,1]\) zou het \(\frac1{i+j-1}\) zijn, de Hilbertmatrix. Hier krijg je dubbel zoveel, en een dambordpatroon van nullen.</p>
${code(`
function G = almosthilbertmatrix(n)
    G = zeros(n+1, n+1);
    for i = 1:n+1
        for j = 1:n+1
            if mod(i+j, 2) == 0
                G(i,j) = 2/(i+j-1);
            end
        end
    end
end
`)}`,
        },
        {
          q: tex`Doe hetzelfde voor de Chebyshev-veeltermen tot graad \(n\). Vul <code>maak_chebyshev_polynomen.m</code>, <code>bereken_grammatrix.m</code> en <code>conditiegetal_grammatrix.m</code> aan, met <code>integral</code> voor de integralen.`,
          a: () => tex`<h4>1. Bouw de veeltermen op</h4>
<p>Bewaar de veeltermen als function handles in een cell array en bouw ze op met de recursie.</p>
${code(`
function alle_veeltermen = maak_chebyshev_polynomen(n)
    alle_veeltermen = cell(n+1, 1);
    alle_veeltermen{1} = @(x) 1 + 0*x;
    alle_veeltermen{2} = @(x) x;
    for i = 3:n+1
        f1 = alle_veeltermen{i-1};
        f2 = alle_veeltermen{i-2};
        alle_veeltermen{i} = @(x) 2*x.*f1(x) - f2(x);
    end
end

function A = bereken_grammatrix(alle_veeltermen, w)
    n = length(alle_veeltermen) - 1;
    A = zeros(n+1, n+1);
    for i = 1:n+1
        for j = 1:n+1
            f = @(x) w(x) .* alle_veeltermen{i}(x) .* alle_veeltermen{j}(x);
            A(i,j) = integral(f, -1, 1);
        end
    end
end
`)}
<p>De puntsgewijze bewerkingen (<code>.*</code>) zijn nodig, want <code>integral</code> roept de functie op met een hele vector punten tegelijk. De term <code>0*x</code> in \(T_0\) zorgt dat ook die functie een vector teruggeeft. Ter controle: met \(w=1/\sqrt{1-x^2}\) moet de grammatrix diagonaal zijn, met \(\pi,\frac\pi2,\frac\pi2,\ldots\) op de diagonaal.</p>
<h4>2. Vergelijk de conditiegetallen</h4>
${code(`
all_n = [3 6 9 12 15];
for n = all_n
    G_mon = almosthilbertmatrix(n);
    G_ch  = bereken_grammatrix(maak_chebyshev_polynomen(n), @(x) 1 + 0*x);
    fprintf('n=%2d  monomen %.3g  chebyshev %.3g\\n', n, cond(G_mon), cond(G_ch));
end
`)}
${oz2Cond()}
<p><b>Besluit.</b> Met \(w=1\) zijn de Chebyshev-veeltermen niet orthogonaal, dus hun grammatrix is niet diagonaal. Toch blijft ze goed geconditioneerd, omdat de veeltermen ver van afhankelijk zijn. De monomen \(x^{10}\) en \(x^{12}\) lijken op \([-1,1]\) sterk op elkaar, en dat zie je in het conditiegetal.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 8 · De afstand van Levenshtein',
      stem: tex`<p>Voor woorden \(a,b\) is \(\rho(a,b)=\operatorname{lev}_{a,b}(|a|,|b|)\) met</p>
$$\operatorname{lev}_{a,b}(i,j)=\begin{cases}\max(i,j)&\min(i,j)=0,\\ \min\begin{cases}\operatorname{lev}_{a,b}(i-1,j)+1\\ \operatorname{lev}_{a,b}(i,j-1)+1\\ \operatorname{lev}_{a,b}(i-1,j-1)+[a_i\neq b_j]\end{cases}&\text{anders.}\end{cases}$$`,
      les: [['h3-afstand', 'Afstand']],
      delen: [
        {
          q: tex`Schrijf een functie <code>lev(a,b,i,j)</code>.`,
          a: tex`${code(`
function L = lev(a, b, i, j)
    if min(i, j) == 0
        L = max(i, j);
    else
        s = lev(a, b, i-1, j) + 1;              % verwijder a(i)
        t = lev(a, b, i, j-1) + 1;              % voeg b(j) toe
        u = lev(a, b, i-1, j-1) + (a(i) ~= b(j));  % vervang (of niets)
        L = min([s, t, u]);
    end
end
`)}
<p>Deze recursieve versie rekent dezelfde deelproblemen vele keren opnieuw uit en wordt traag voor lange woorden. Een tabel \(D(i+1,j+1)=\operatorname{lev}(i,j)\), rij per rij ingevuld, kost maar \(|a|\cdot|b|\) stappen.</p>`,
        },
        {
          q: tex`Ga na dat \(\rho\) het minimale aantal toevoegingen, verwijderingen of vervangingen is om \(a\) in \(b\) te veranderen, bijvoorbeeld \(\rho(\text{kater},\text{kat})=2\).`,
          a: tex`<p><code>lev('kater','kat',5,3)</code> geeft 2: verwijder de e en de r. Minder kan niet, want het ene woord heeft twee letters meer. Een ander voorbeeld is <code>lev('kitten','sitting',6,7)</code>, dat geeft 3: vervang k door s, vervang e door i, en voeg g toe.</p>
<p>Dat volgt uit de recursie. Om de eerste \(i\) letters van \(a\) in de eerste \(j\) letters van \(b\) te veranderen, eindig je met één van drie bewerkingen: \(a_i\) verwijderen, \(b_j\) toevoegen, of \(a_i\) in \(b_j\) veranderen (gratis als ze gelijk zijn). De recursie neemt het goedkoopste van de drie.</p>`,
        },
        {
          q: tex`Bereken de afstand tussen jouw achternaam en die van de docenten.`,
          a: tex`<p>Roep <code>lev(a, b, length(a), length(b))</code> op met de twee namen. Let op hoofdletters: <code>'P' ~= 'p'</code>, dus gebruik eventueel eerst <code>lower</code>.</p>`,
        },
      ],
    },
  ],
});
