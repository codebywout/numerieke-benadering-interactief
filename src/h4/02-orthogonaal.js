/* =====================================================================
   Hoofdstuk 4 · stap 2: Een orthogonale veeltermbasis (§4.1.4, §4.2.1)
   ===================================================================== */
lessons.push({
  id: 'h4-orthogonaal', title: 'Een orthogonale veeltermbasis',
  lead: 'Met een orthogonale basis wordt het normaalstelsel diagonaal: elke coëfficiënt is één deling. Gram-Schmidt op 1, x, x², … levert zo een basis.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Bij een orthogonale basis is er (Stelling 3.4.9) een expliciete formule voor de beste benadering:</p>
$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x)\quad\text{met}\quad a_k=\frac{(\varphi_k,f)}{(\varphi_k,\varphi_k)}. \tag{4.7}$$
<p>Om die te gebruiken, moet je eerst een orthogonale veeltermbasis opstellen voor het scalair product (4.2). Dat kan met <b>Gram-Schmidt</b> (Algoritme 5), vertrekkend van \(1,x,x^2,\dots\).</p>
<h2>Normalisatie: een vrije keuze</h2>
<p>Als \(\psi_0,\psi_1,\dots\) orthogonaal is, dan ook \(\varphi_k=\lambda_k\psi_k\) voor elke \(\lambda_k\ne0\). Gram-Schmidt geeft een orthonormale basis (\(\|\varphi_k\|=1\)), maar twee andere keuzes zijn minstens even gebruikelijk:</p>
<ul><li><b>Waarde in een eindpunt</b>:
$$\varphi_k(b)=1. \tag{4.8}$$
Dat kan als \(b\) geen nulpunt is van \(\varphi_k\); Stelling 4.2.4 zal tonen dat dat nooit gebeurt.</li>
<li><b>Monisch</b>: leidende coëfficiënt 1,
$$\varphi_k(x)=x^k+c_{k-1}x^{k-1}+\dots+c_1x+c_0. \tag{4.9}$$
Dat kan omdat elke \(\varphi_k\) exact graad \(k\) heeft.</li></ul></div>`);
    add(root, B('opmerking', ' 4.1: Gram-Schmidt met een andere normalisatie', tex`<p>Wil je meteen (4.8) of (4.9), pas dan in Algoritme 5 lijn 7 aan (de normalisatie) en ook lijn 4, tot \(r_{ij}=(\vec q_i,\vec q_j)/(\vec q_i,\vec q_i)\): de basisvectoren hebben dan geen norm 1 meer. Is \(f\) zelf een veelterm van graad \(\le n\), dan is (4.7) geen benadering maar een exacte <b>ontwikkeling</b> van \(f\).</p>`));
    add(root, B('voorbeeld', ': Gram-Schmidt tot graad 3 op [−1, 1]', tex`<p><b>Gegeven.</b> \(w\equiv1\) op \([-1,1]\), monomen \(1,x,x^2,x^3\), monisch. Handig: de integraal van een oneven functie over \([-1,1]\) is nul.</p>
<h4>Stap 0</h4>
<p>\(\varphi_0(x)=1\).</p>
<h4>Stap 1</h4>
<p>\((x,1)=\int_{-1}^1x\,\mathrm dx=0\), dus \(\varphi_1(x)=x\).</p>
<h4>Stap 2</h4>
<p>\((x^2,1)=\tfrac23\), \((1,1)=2\), \((x^2,x)=0\) (oneven). Enkel de projectie op \(\varphi_0\) blijft:</p>
$$\varphi_2(x)=x^2-\frac{(x^2,1)}{(1,1)}\cdot1=x^2-\frac{2/3}2=x^2-\tfrac13 .$$
<h4>Stap 3</h4>
<p>\((x^3,1)=(x^3,\varphi_2)=0\) (oneven), \((x^3,x)=\tfrac25\), \((x,x)=\tfrac23\):</p>
$$\varphi_3(x)=x^3-\frac{2/5}{2/3}\,x=x^3-\tfrac35x .$$
<h4>Normen</h4>
<p>\(\|\varphi_0\|^2=2\), \(\|\varphi_1\|^2=\tfrac23\), \(\|\varphi_2\|^2=\tfrac8{45}\), \(\|\varphi_3\|^2=\tfrac8{175}\): monisch is niet orthonormaal.</p>
<p><b>Besluit.</b> Even graad geeft een even veelterm, oneven graad een oneven; daarom vallen zoveel integralen weg. Klassieke Gram-Schmidt tot graad \(n\) kost \(O(n^2)\) scalaire producten.</p>`));
    add(root, B('voorbeeld', ': beste rechte bij x³', tex`<p><b>Gegeven.</b> Zoek \(y=a+bx\) die \(f(x)=x^3\) op \([-1,1]\) best benadert (\(w\equiv1\)).</p>
<h4>1. Coëfficiënten via (4.7)</h4>
$$a=\frac{(x^3,1)}{(1,1)}=0,\qquad b=\frac{(x^3,x)}{(x,x)}=\frac{2/5}{2/3}=\frac35 .$$
<h4>2. Controle</h4>
<p>Het residu \(r(x)=x^3-\tfrac35x\) is oneven, dus \((r,1)=0\), en \((r,x)=\tfrac25-\tfrac35\cdot\tfrac23=0\). ✓</p>
<p><b>Besluit.</b> \(y(x)=\tfrac35x\). Het residu is precies \(\varphi_3\): het staat loodrecht op alle veeltermen van graad \(\le1\) (zelfs \(\le2\)).</p>`));
    add(root, B('voorbeeld', ': de beste kwadratische benadering van eˣ', tex`<p><b>Gegeven.</b> \(f(x)=e^x\) op \([-1,1]\), \(w\equiv1\), basis \(1,\ x,\ x^2-\tfrac13\).</p>
<h4>1. Scalaire producten</h4>
<p>Met partiële integratie: \((e^x,1)=e-e^{-1}\approx2.3504\), \((e^x,x)=2e^{-1}\approx0.7358\), \((e^x,x^2)=e-5e^{-1}\approx0.8789\), dus \((e^x,\varphi_2)=0.8789-\tfrac13\cdot2.3504\) \(\approx0.0954\).</p>
<h4>2. Coëfficiënten</h4>
$$a_0=\frac{2.3504}2=1.1752,\qquad a_1=\frac{0.7358}{2/3}=1.1036,$$
$$a_2=\frac{0.0954}{8/45}=0.5367 .$$
<h4>3. Terug naar monomen</h4>
$$\begin{aligned}y_2(x)&=1.1752+1.1036x+0.5367(x^2-\tfrac13)\\&=0.9963+1.1036x+0.5367x^2.\end{aligned}$$
<p><b>Besluit.</b> Drie delingen, geen stelsel. Vergelijk met Taylor \(1+x+\tfrac12x^2\): de kleinste-kwadratenbenadering verdeelt de fout over het hele interval.</p>`));

    add(root, tex`<div class="prose"><h2>Twee eenvoudige eigenschappen</h2>
<p>Vanaf hier bekijken we rijen \(\varphi_0,\varphi_1,\varphi_2,\dots\) waarin \(\varphi_k\) exact graad \(k\) heeft. Gram-Schmidt op de monomen levert altijd zo'n rij. De eigenschappen hangen niet af van het gewicht of het interval.</p></div>`);
    add(root, B('stelling', ' 4.2.1', tex`<p>De orthogonale veeltermen \(\varphi_0,\dots,\varphi_n\) vormen een basis van \(\mathcal P_n[a,b]\).</p>`));
    add(root, P(tex`<p>Hun grammatrix is diagonaal met positieve diagonaal, dus inverteerbaar: de \(n+1\) veeltermen zijn lineair onafhankelijk (3.43). In een ruimte van dimensie \(n+1\) is dat een basis. Elke \(y_n\in\mathcal P_n\) is dus van de vorm (4.7).</p>`));
    add(root, B('stelling', ' 4.2.2', tex`<p>Een veelterm \(\varphi_k\) uit een orthogonale rij is orthogonaal op <b>elke</b> veelterm van lagere graad.</p>`));
    add(root, P(tex`<p>Een veelterm \(q\) van graad \(m\lt k\) is (Stelling 4.2.1) een combinatie \(q=\sum_{i=0}^mc_i\varphi_i\). Dan is \((\varphi_k,q)=\sum_ic_i(\varphi_k,\varphi_i)=0\), want \(i\le m\lt k\).</p>`));
    add(root, B('voorbeeld', ': Stelling 4.2.2 op P₂', tex`<p><b>Gegeven.</b> \(P_2(x)=x^2-\tfrac13\) op \([-1,1]\), \(w\equiv1\).</p>
<h4>1. Lagere graad</h4>
<p>\((P_2,1)=\tfrac23-\tfrac23=0\) en \((P_2,x)=0\) (oneven integrand), dus ook \((P_2,4-x)=4(P_2,1)-(P_2,x)=0\).</p>
<h4>2. Dezelfde graad</h4>
$$(P_2,x^2)=\int_{-1}^1\bigl(x^4-\tfrac13x^2\bigr)\mathrm dx=\tfrac25-\tfrac29=\tfrac8{45}\ne0 .$$
<p><b>Besluit.</b> De stelling geldt enkel voor <em>lagere</em> graad.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, monomen of orthogonale veeltermen?</h2>
<p><b>De vraag.</b> Neem op \([-1,1]\) met \(w\equiv1\) de basis \(1,x,\dots,x^n\) of de Legendre-veeltermen \(P_0,\dots,P_n\). Vanaf welke \(n\) is het conditiegetal van de grammatrix van de monomen groter dan \(10^6\), zodat je zes cijfers verliest?</p>
<p><b>Wat je ziet.</b> Links de eerste \(n+1\) monomen, rechts de eerste \(n+1\) Legendre-veeltermen met \(P_k(1)=1\). De zin eronder geeft \(\kappa_2(G)\) voor beide bases.</p>
<p><b>Probeer dit.</b> Verhoog \(n\). Kijk hoe de monomen voor grote \(k\) op elkaar gaan lijken, terwijl de Legendre-veeltermen duidelijk verschillend blijven. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const leg = (k, x) => { let p0 = 1, p1 = x; if (k === 0) return 1; for (let j = 2; j <= k; j++) { const p2 = ((2 * j - 1) * x * p1 - (j - 1) * p0) / j; p0 = p1; p1 = p2; } return p1; };
      const kapMono = m => { const N = m + 1, G = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => ((i + j) % 2 ? 0 : 2 / (i + j + 1)))); const ev = LA.eigSym(G); return ev[N - 1] / ev[0]; };
      const cols = ['var(--ink)', 'var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)'];
      const xs = linspace(-1, 1, 201);
      const draw = n => {
        const ser = mono => Array.from({ length: n + 1 }, (_, k) => ({ pts: xs.map(x => [x, mono ? Math.pow(x, k) : leg(k, x)]), color: cols[k % cols.length], width: 1.8 }));
        const km = kapMono(n), ok = km > 1e6 && kapMono(n - 1) <= 1e6;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1, 1], y: [-1.1, 1.1], xlabel: 'x', height: 210, aria: 'monomen', series: ser(true) })}<p class="caption" style="text-align:center">monomen xᵏ</p></div><div>${ui.plot({ x: [-1, 1], y: [-1.1, 1.1], xlabel: 'x', height: 210, aria: 'Legendre-veeltermen', series: ser(false) })}<p class="caption" style="text-align:center">Legendre Pₖ</p></div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij n = ${n} is κ₂(G) ≈ ${fmt(km, 2, 'exp')} voor de monomen, tegen ${2 * n + 1} voor Legendre.`
            : `Bij n = ${n} is κ₂(G) ≈ ${fmt(km, 2, 'exp')} voor de monomen en ${2 * n + 1} voor Legendre.${km > 1e6 ? ' De grens ligt al lager.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 1, max: 12, step: 1, value: 3, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 9));
      draw(3);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(n=9\), met \(\kappa_2(G)\approx1.7\cdot10^6\). Dat zijn de getallen van Tabel 3.1. Bij de monomen wordt \(\kappa_2(G)\) per graad ongeveer vijf keer groter. De grafieken tonen waarom. Voor grote \(k\) zijn alle \(x^k\) plat in het midden en steil aan de rand, dus ze zijn bijna lineair afhankelijk. Voor Legendre is \(G\) diagonaal met \((P_k,P_k)=2/(2k+1)\). Dan is \(\kappa_2(G)=2n+1\), dat groeit maar lineair. Na normeren is het zelfs 1.</p></div>`);
    ui.quiz(root, { q: 'φ₃ is een monische orthogonale veelterm. Welk scalair product is zeker nul?',
      opts: ['(φ₃, x³)', '(φ₃, 2 − 5x + x²)', '(φ₃, φ₃)'], correct: 1,
      why: 'Stelling 4.2.2: φ₃ staat loodrecht op elke veelterm van graad lager dan 3. (φ₃, x³) = (φ₃, φ₃) > 0, want x³ = φ₃ + (lagere graad).' });
  },
  kern: [
    tex`Orthogonale basis: \(a_k=(\varphi_k,f)/(\varphi_k,\varphi_k)\) (4.7); geen stelsel nodig, en meer termen toevoegen verandert de vorige coëfficiënten niet.`,
    tex`Opstellen met Gram-Schmidt op \(1,x,x^2,\dots\); normalisatie naar keuze: orthonormaal, \(\varphi_k(b)=1\) (4.8) of monisch (4.9).`,
    tex`Monisch op \([-1,1]\), \(w\equiv1\): \(1,\ x,\ x^2-\tfrac13,\ x^3-\tfrac35x\).`,
    tex`Stelling 4.2.1: \(\varphi_0,\dots,\varphi_n\) is een basis van \(\mathcal P_n\). Stelling 4.2.2: \(\varphi_k\perp\) alle veeltermen van graad \(\lt k\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Stel op \([0,1]\), \(w\equiv1\), met Gram-Schmidt de monische \(\varphi_0,\varphi_1,\varphi_2\) op.</p>`,
      a: tex`<p>\(\varphi_0=1\); \(\varphi_1=x-\tfrac{(x,1)}{(1,1)}=x-\tfrac12\). \((x^2,1)=\tfrac13\), \((x^2,\varphi_1)=\tfrac14-\tfrac16=\tfrac1{12}\), \((\varphi_1,\varphi_1)=\tfrac1{12}\), dus \(\varphi_2=x^2-\tfrac13-1\cdot(x-\tfrac12)\) \(=x^2-x+\tfrac16\).</p>` },
    { t: 'reken', q: tex`<p>Bepaal de beste benadering van graad 2 van \(f(x)=|x|\) op \([-1,1]\) (\(w\equiv1\)).</p>`,
      a: tex`<p>\((|x|,1)=1\), \((|x|,x)=0\), \((|x|,x^2-\tfrac13)=\tfrac12-\tfrac13=\tfrac16\). Dus \(a_0=\tfrac12\), \(a_1=0\), \(a_2=\dfrac{1/6}{8/45}=\tfrac{15}{16}\): \(y_2=\tfrac12+\tfrac{15}{16}(x^2-\tfrac13)\) \(=\tfrac3{16}+\tfrac{15}{16}x^2\).</p>` },
    { t: 'begrip', q: tex`<p>Je hebt de beste benadering van graad 3 berekend in een orthogonale basis. Wat moet je herberekenen om graad 4 te krijgen? En in de monomiale basis?</p>`,
      a: tex`<p>Orthogonaal: enkel \(\varphi_4\) en \(a_4\); \(a_0,\dots,a_3\) blijven. Monomiaal: het hele normaalstelsel (één rij en kolom erbij) opnieuw oplossen; alle coëfficiënten veranderen.</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat \(\varphi_0,\dots,\varphi_n\) een basis van \(\mathcal P_n\) is en dat \(\varphi_k\) orthogonaal is op elke veelterm van graad \(\lt k\).</p>`,
      a: tex`<p>De grammatrix is diagonaal met \((\varphi_k,\varphi_k)\gt0\), dus inverteerbaar: \(n+1\) onafhankelijke elementen in een ruimte van dimensie \(n+1\). Een veelterm \(q\) van graad \(m\lt k\) is dan \(\sum_{i\le m}c_i\varphi_i\), en \((\varphi_k,q)=\sum c_i(\varphi_k,\varphi_i)=0\).</p>` },
  ],
});
