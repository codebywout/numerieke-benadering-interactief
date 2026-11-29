/* =====================================================================
   Hoofdstuk 4 · stap 1: Het kleinste-kwadratencriterium en de monomiale basis (§4.1.1–4.1.3)
   ===================================================================== */
lessons.push({
  id: 'h4-criterium', title: 'Kleinste kwadraten met veeltermen',
  lead: 'Een veeltermbenadering vervangt een functie door een formule zoals 3 + 2x + x². In de basis 1, x, x², … wordt het normaalstelsel al snel onbetrouwbaar.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Een functie benaderen is een andere functie zoeken die makkelijker te gebruiken is en "goed genoeg" overeenkomt. In dit hoofdstuk is die andere functie een <b>veelterm</b>: eenvoudig te evalueren, af te leiden en te integreren. Om van "beste" benadering te spreken heb je een criterium nodig, en dat moet realistisch zijn:</p>
<ol><li>het heeft een <b>praktische betekenis</b>;</li>
<li>het <b>ordent</b> de kandidaten: je kan altijd zeggen welke van twee beter is (bv. via een afstand);</li>
<li>het is <b>niet te streng</b>: eisen dat één benadering in elk punt beter is dan alle andere, is onhaalbaar;</li>
<li>de beste benadering bestaat én is <b>berekenbaar</b>, met een eindig of iteratief algoritme.</li></ol>
<p>Hier gebruiken we het <b>kleinste-kwadratencriterium</b>: minimaliseer</p>
$$\int_a^bw(x)\,|f(x)-y(x)|^2\,\mathrm dx. \tag{4.1}$$
<p>Het telt de fout over het hele interval mee, ordent de kandidaten met één reëel getal, heeft onder zeer brede voorwaarden een unieke oplossing (want de afstand komt van een scalair product, zie hoofdstuk 3) en is eenvoudig toe te passen.</p></div>`);
    add(root, B('voorbeeld', ': beste constante voor x en x² op [0, 1]', tex`<p><b>Gegeven.</b> \(w\equiv1\) op \([0,1]\). Zoek de constante \(c\) die \(E(c)=\int_0^1(f-c)^2\,\mathrm dx\) minimaliseert.</p>
<h4>1. f(x) = x, door af te leiden</h4>
$$E(c)=\int_0^1(x^2-2cx+c^2)\,\mathrm dx=\tfrac13-c+c^2,$$
$$E'(c)=-1+2c=0\ \Rightarrow\ c=\tfrac12 .$$
<p>\(E''=2\gt0\): een minimum, met \(E(\tfrac12)=\tfrac13-\tfrac12+\tfrac14=\tfrac1{12}\).</p>
<h4>2. Via het scalair product</h4>
<p>\(c=\dfrac{(x,1)}{(1,1)}=\dfrac{1/2}1=\tfrac12\): hetzelfde, zonder afleiden.</p>
<h4>3. f(x) = x²</h4>
<p>\(E(c)=\tfrac15-\tfrac23c+c^2\), dus \(c=\tfrac13=\dfrac{(x^2,1)}{(1,1)}\), met fout \(E(\tfrac13)=\tfrac15-\tfrac29+\tfrac19=\tfrac4{45}\).</p>
<p><b>Besluit.</b> De beste constante is het gemiddelde van \(f\), niet het midden \(\tfrac12\) van het bereik.</p>`));

    add(root, tex`<div class="prose"><h2>De unitaire ruimte</h2>
<p>We werken in \(C[a,b]\) of \(L^2[a,b]\), reëel, met het scalair product</p>
$$(f,g)=\int_a^bw(x)\,f(x)\,g(x)\,\mathrm dx, \tag{4.2}$$
<p>met een positieve, integreerbare gewichtsfunctie:</p>
$$w(x)\gt0\ \text{op}\ [a,b],\qquad\int_a^bw(x)\,\mathrm dx\lt\infty. \tag{4.3}$$
<p>Het interval mag ook (half)oneindig zijn; dan eisen we dat alle <b>momenten</b></p>
$$m_k=\int_a^bw(x)\,x^k\,\mathrm dx,\qquad k=0,1,2,\dots \tag{4.4}$$
<p>bestaan, zodat alle veeltermen in de ruimte zitten. (4.1) is de natuurlijke afstand (in het kwadraat) bij (4.2). We zoeken dus</p>
$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x),$$
<p>met \(\varphi_0,\dots,\varphi_n\) een basis van \(\mathcal P_n[a,b]\), die (4.1) minimaal maakt.</p></div>`);
    add(root, B('voorbeeld', ': het gewicht verschuift de beste constante', tex`<p><b>Gegeven.</b> \(f(x)=x\) op \([0,1]\), eerst met \(w\equiv1\), dan met \(w(x)=x\).</p>
<h4>1. Zonder gewicht</h4>
<p>\(c=\tfrac12\) (vorig voorbeeld).</p>
<h4>2. Met w(x) = x</h4>
$$c=\frac{(x,1)_w}{(1,1)_w}=\frac{\int_0^1x\cdot x\,\mathrm dx}{\int_0^1x\,\mathrm dx}=\frac{1/3}{1/2}=\frac23 .$$
<h4>3. Controle door af te leiden</h4>
<p>\(E(c)=\int_0^1x(x-c)^2\,\mathrm dx\) \(=\tfrac14-\tfrac23c+\tfrac12c^2\), \(E'(c)=-\tfrac23+c=0\) bij \(c=\tfrac23\).</p>
<p><b>Besluit.</b> Het gewicht legt meer nadruk op de rechterkant en trekt de constante van \(\tfrac12\) naar \(\tfrac23\).</p>`));
    add(root, B('voorbeeld', ': gewicht w(x) = x, beste rechte voor x²', tex`<p><b>Gegeven.</b> Op \([0,1]\) met \(w(x)=x\): zoek \(y=a+bx\) voor \(f(x)=x^2\).</p>
<h4>1. Momenten</h4>
<p>\((1,1)_w=\tfrac12\), \((1,x)_w=\tfrac13\), \((x,x)_w=\tfrac14\), \((x^2,1)_w=\tfrac14\), \((x^2,x)_w=\tfrac15\).</p>
<h4>2. Normaalstelsel</h4>
$$\begin{bmatrix}1/2&1/3\\1/3&1/4\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}1/4\\1/5\end{bmatrix}\quad\overset{\times12}{\Longrightarrow}\quad\begin{aligned}6a+4b&=3,\\4a+3b&=\tfrac{12}5.\end{aligned}$$
<h4>3. Eliminatie</h4>
<p>\(a=\tfrac12-\tfrac23b\); invullen: \(2-\tfrac83b+3b=\tfrac{12}5\), dus \(\tfrac13b=\tfrac25\), \(b=\tfrac65\) en \(a=\tfrac12-\tfrac45=-\tfrac3{10}\).</p>
<h4>4. Controle</h4>
<p>\(6\cdot(-\tfrac3{10})+4\cdot\tfrac65=-\tfrac95+\tfrac{24}5=3\) en \(4\cdot(-\tfrac3{10})+3\cdot\tfrac65=\tfrac{12}5\). ✓</p>
<p><b>Besluit.</b> \(y(x)=-\tfrac3{10}+\tfrac65x\). Het gewicht trekt de rechte naar rechts: grotere helling, negatieve asafsnede.</p>`));

    add(root, tex`<div class="prose"><h2>De monomiale basis</h2>
<p>De voor de hand liggende keuze is \(\varphi_k(x)=x^k\) (4.5). Dan zijn de coëfficiënten de oplossing van het normaalstelsel met de grammatrix. Maar (Voorbeeld 3.3) die basis vermijd je best.</p>
<p><b>Voorbeeld 4.1.</b> Op \([0,1]\) met \(w\equiv1\) is \((\varphi_k,\varphi_j)=\int_0^1x^{j+k}\,\mathrm dx=\dfrac1{j+k+1}\), dus</p>
$$G=\begin{bmatrix}1&1/2&\cdots&1/(n+1)\\1/2&1/3&\cdots&1/(n+2)\\\vdots&\vdots&\ddots&\vdots\\1/(n+1)&1/(n+2)&\cdots&1/(2n+1)\end{bmatrix}, \tag{4.6}$$
<p>de <b>Hilbert-matrix</b> van orde \(n+1\), een berucht slecht geconditioneerde matrix. Voor \(n=4\) is</p>
$$G^{-1}=\small\begin{bmatrix}25&-300&1050&-1400&630\\-300&4800&-18900&26880&-12600\\1050&-18900&79380&-117600&56700\\-1400&26880&-117600&179200&-88200\\630&-12600&56700&-88200&44100\end{bmatrix}:$$
<p>grote getallen met wisselend teken, dus afrondingsfouten in het rechterlid worden sterk opgeblazen.</p></div>`);
    add(root, B('letop', ': conditiegetallen in de cursus', tex`<p>De cursus geeft \(\kappa(G)=47661\) voor \(n=4\); dat moet \(\kappa_2(G)\approx4.766\cdot10^5\) zijn (er valt een cijfer weg). Voor \(n=10\) (orde 11) is \(\kappa_2(G)\approx5.2\cdot10^{14}\); de cursus vermeldt \(10^{13}\), wat bij orde 10 hoort. De boodschap blijft: je kan tot 13 à 14 decimale cijfers verliezen.</p>`));
    add(root, B('voorbeeld', ': hoe de inverse een fout uitvergroot', tex`<p><b>Gegeven.</b> \(n=4\) op \([0,1]\): \(G\) is Hilbert van orde 5. Een fout \(\varepsilon=10^{-6}\) in enkel de eerste component van het rechterlid \(d\).</p>
<h4>Uitwerking</h4>
<p>\(\Delta a=G^{-1}(\varepsilon,0,0,0,0)^T=\varepsilon\cdot\)(eerste kolom van \(G^{-1}\)). De coëfficiënt van \(x^2\) verschuift met \(1050\cdot10^{-6}\approx1.05\cdot10^{-3}\), die van \(x^3\) met \(-1.4\cdot10^{-3}\).</p>
<p><b>Besluit.</b> Een fout van orde \(10^{-6}\) in \(d\) wordt een fout van orde \(10^{-3}\) in de coëfficiënten.</p>`));
    add(root, B('voorbeeld', ': Hilbert 2 × 2 met een kleine verstoring', tex`<p><b>Gegeven.</b> Graad 1 op \([0,1]\): \(G=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}\), \(\det G=\tfrac1{12}\), \(G^{-1}=\begin{bmatrix}4&-6\\-6&12\end{bmatrix}\). Voor \(f=1\) is \(d=(1,\tfrac12)^T\) en \(a=(1,0)^T\).</p>
<h4>Uitwerking</h4>
<p>Verstoor \(d\) met \(\varepsilon(1,0)^T\), \(\varepsilon=10^{-4}\): \(\Delta a=(4\varepsilon,-6\varepsilon)^T\), dus \(\tilde y(x)=1+4\cdot10^{-4}-6\cdot10^{-4}x\).</p>
<p><b>Besluit.</b> De lineaire coëfficiënt was exact 0 en wordt \(-6\cdot10^{-4}\). Al bij de kleinste Hilbert-matrix vergroot de fout met factoren 4 en 6; bij grotere \(n\) exploderen die.</p>`));
    add(root, B('voorbeeld', ': de delingsformule op een scheve basis', tex`<p><b>Gegeven.</b> \(f(x)=1+x\) op \([0,1]\), basis \(\{1,x\}\). Let op: \((1,x)=\tfrac12\ne0\).</p>
<h4>1. Correct, via het normaalstelsel</h4>
<p>\(d=\big((1,f),(x,f)\big)^T=(\tfrac32,\tfrac56)^T\) en \(G^{-1}d=\bigl(4\cdot\tfrac32-6\cdot\tfrac56,\) \(-6\cdot\tfrac32+12\cdot\tfrac56\bigr)^T\) \(=(1,1)^T\). Dus \(y=1+x=f\). ✓</p>
<h4>2. Fout: blind delen</h4>
<p>\(a_0=\dfrac{(1,f)}{(1,1)}=\tfrac32\), \(a_1=\dfrac{(x,f)}{(x,x)}=\dfrac{5/6}{1/3}=\tfrac52\), dus \(\tfrac32+\tfrac52x\ne f\).</p>
<p><b>Besluit.</b> \(a_k=(\varphi_k,f)/(\varphi_k,\varphi_k)\) geldt enkel bij een <b>orthogonale</b> basis.</p>`));

    const d = ui.demo(root, 'Voorbeeld 4.1, interactief', 'Hoeveel cijfers verlies je met de monomiale basis?',
      tex`We benaderen \(f(x)=1+x+\dots+x^n\) op \([0,1]\) in de monomiale basis. Het rechterlid \(d_j=(x^j,f)\) is exact bekend; we lossen \(Ga=d\) op in dubbele precisie en vergelijken met de exacte \(a=(1,\dots,1)\).`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const rows = [];
    for (let n = 1; n <= 14; n++) {
      const N = n + 1, G = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => 1 / (i + j + 1)));
      const dd = G.map(r => r.reduce((s, v) => s + v, 0)), a = LA.solve(G, dd);
      const ev = LA.eigSym(G), kap = ev[N - 1] / ev[0];
      rows.push({ n, kap: n <= 11 ? kap : NaN, err: Math.max(Math.max(...a.map(v => Math.abs(v - 1))), 1e-17) });
    }
    let nSel = 4;
    const draw = () => {
      const r = rows[nSel - 1];
      out.innerHTML = ui.plot({ x: [1, 14], y: [1e-17, 1e18], ylog: true, xlabel: 'graad n', ylabel: '', height: 240,
        series: [{ pts: rows.filter(q => q.kap === q.kap).map(q => [q.n, q.kap]), color: 'var(--hot)', marker: true, r: 2.5, label: 'κ₂(G)' },
          { pts: rows.map(q => [q.n, q.err]), color: 'var(--accent)', marker: true, r: 2.5, label: 'max |aₖ − 1|' },
          { pts: rows.filter(q => q.kap === q.kap).map(q => [q.n, q.kap * 1.1e-16]), color: 'var(--muted)', dash: '4 4', label: 'κ₂(G)·ε' },
          { pts: [[nSel, 1e-17], [nSel, 1e18]], color: 'var(--muted)', dash: '2 4' }] })
        + `<div class="readout"><span class="chip"><b>n</b>${nSel}</span><span class="chip warn"><b>κ₂(G)</b>${r.kap === r.kap ? fmt(r.kap, 2, 'exp') : '> 10¹⁶'}</span><span class="chip"><b>fout op de coëfficiënten</b>${fmt(r.err, 1, 'exp')}</span><span class="chip"><b>juiste cijfers</b>≈ ${Math.max(0, Math.round(-Math.log10(r.err)))}</span></div>`;
    };
    ui.slider(c, { label: 'n', min: 1, max: 14, step: 1, value: 4 }, v => { nSel = v; draw(); });
    draw();
    ui.info(d, 'De fout groeit mee met κ₂(G)·ε, met ε ≈ 1.1·10⁻¹⁶. Vanaf n ≈ 12 is κ₂(G) groter dan 1/ε en zit er geen enkel juist cijfer meer in de coëfficiënten. (Boven n = 11 kan ook de berekening van κ zelf niet meer in dubbele precisie.)');
    ui.quiz(root, { q: 'Waarom mag je bij de monomiale basis de coëfficiënten niet berekenen als aₖ = (xᵏ, f)/(xᵏ, xᵏ)?',
      opts: ['Omdat de integralen niet bestaan', 'Omdat de monomen niet orthogonaal zijn, zodat het normaalstelsel niet diagonaal is', 'Omdat de monomen niet lineair onafhankelijk zijn'], correct: 1,
      why: 'De delingsformule volgt uit een diagonaal normaalstelsel, en dat heb je enkel bij een orthogonale basis. De monomen zijn wel onafhankelijk (G is inverteerbaar), maar (xʲ, xᵏ) ≠ 0.' });
  },
  kern: [
    tex`Kleinste-kwadratencriterium (4.1): minimaliseer \(\int_a^bw|f-y|^2\). Het komt van het scalair product \((f,g)=\int_a^bwfg\) (4.2), dus de beste benadering bestaat en is uniek.`,
    tex`Gewicht \(w\gt0\), integreerbaar; op (half)oneindige intervallen moeten de momenten \(m_k=\int wx^k\) bestaan (4.4). Het gewicht bepaalt waar de fout klein moet zijn.`,
    tex`Beste constante \(=(f,1)/(1,1)\): het gewogen gemiddelde van \(f\).`,
    tex`Monomiale basis op \([0,1]\): \(G\) is de Hilbert-matrix (4.6), extreem slecht geconditioneerd; je verliest tot \(\log_{10}\kappa(G)\) cijfers.`,
    tex`\(a_k=(\varphi_k,f)/(\varphi_k,\varphi_k)\) geldt enkel voor een orthogonale basis.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal op \([0,1]\), met \(w\equiv1\), het beste veelvoud \(bx\) van \(x\) voor \(f(x)=x^2\).</p>`,
      a: tex`<p>\(b=\dfrac{(x,x^2)}{(x,x)}=\dfrac{1/4}{1/3}=\tfrac34\). Controle: \(E(b)=\tfrac15-\tfrac12b+\tfrac13b^2\), \(E'(b)=-\tfrac12+\tfrac23b=0\) bij \(b=\tfrac34\).</p>` },
    { t: 'reken', q: tex`<p>Bepaal de beste constante voor \(f(x)=x^3\) op \([-1,1]\) (\(w\equiv1\)) en geef de minimale fout.</p>`,
      a: tex`<p>\((x^3,1)=0\), dus \(c=0\). Voor elke \(c\): \(\int_{-1}^1(x^3-c)^2\,\mathrm dx=\tfrac27+2c^2\ge\tfrac27\).</p>` },
    { t: 'reken', q: tex`<p>Bepaal de beste constante voor \(f(x)=x\) op \([0,1]\) met gewicht \(w(x)=1-x\). Leg uit waarom ze kleiner is dan \(\tfrac12\).</p>`,
      a: tex`<p>\(c=\dfrac{\int_0^1x(1-x)\,\mathrm dx}{\int_0^1(1-x)\,\mathrm dx}=\dfrac{1/6}{1/2}=\tfrac13\). Het gewicht legt de nadruk links, waar \(f\) klein is.</p>` },
    { t: 'examen', q: tex`<p>Leg uit waarom het normaalstelsel met de monomiale basis voor veeltermbenadering op \([0,1]\) een slecht idee is. Wat is \(G\), hoe groot is \(\kappa(G)\) ongeveer voor \(n=4\) en \(n=10\), en wat betekent dat concreet?</p>`,
      a: tex`<p>\(G_{jk}=1/(j+k+1)\): de Hilbert-matrix. \(\kappa_2(G)\approx4.8\cdot10^5\) voor \(n=4\) en \(\approx5\cdot10^{14}\) voor \(n=10\). Fouten in het rechterlid (afronding bij het uitrekenen van de integralen) worden met die factor vergroot: met \(\epsilon_{\text{mach}}\approx10^{-16}\) hou je bij \(n=10\) hoogstens één à twee juiste cijfers over. De monomen \(x^k\) lijken voor grote \(k\) sterk op elkaar (bijna afhankelijk). Gebruik een orthogonale basis: dan is \(G\) diagonaal.</p>` },
  ],
});
