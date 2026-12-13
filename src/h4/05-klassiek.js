/* =====================================================================
   Hoofdstuk 4 · stap 5: Klassieke orthogonale veeltermen (§4.4)
   ===================================================================== */
lessons.push({
  id: 'h4-klassiek', title: 'Legendre, Chebyshev en minimax',
  lead: 'Welke orthogonale veeltermen gebruik je in de praktijk? Voor enkele vaste gewichten zijn ze klassiek. Chebyshev is de nuttigste, want de kleinste-kwadratenbenadering in die basis is bijna de beste benadering in de maximumnorm.',
  build(root) {
    add(root, tex`<div class="prose"><p><b>Leerstof.</b> Van sectie 4.4, deze les, moet je enkel dit kennen:</p>
<ul><li>de definitie van de Legendre-veeltermen (Definitie 4.4.1);</li>
<li>de definitie van de Chebyshev-veeltermen (Definitie 4.4.2);</li>
<li>de equi-oscillatorische eigenschap: op \([-1,1]\) bereikt \(T_k\) afwisselend \(+1\) en \(-1\) in \(k+1\) punten (zie ook Stelling 4.4.8).</li></ul>
<p>De rest van hoofdstuk 4 is volledig te kennen.</p>
<h2>Het idee in gewone woorden</h2>
<p>Voor elk gewicht en elk interval hoort een eigen rij orthogonale veeltermen. Voor een paar keuzes zijn die zo belangrijk dat ze een naam hebben. Legendre hoort bij gewicht 1 op \([-1,1]\). Chebyshev hoort bij een gewicht dat naar de randen toe oneindig groot wordt. Chebyshev-veeltermen hebben een eenvoudige formule, \(T_k(x)=\cos(k\arccos x)\). Ze schommelen netjes tussen \(-1\) en \(1\).</p>
<p>Vaak wil je niet de kleinste kwadratische fout, maar de kleinste maximale fout. Die minimaxbenadering is moeilijk te berekenen. Ze is wel te herkennen. De fout moet \(n+2\) keer afwisselend haar maximum bereiken, met wisselend teken. De fout van een Chebyshev-benadering lijkt op \(T_{n+1}\), en die heeft precies dat gedrag. Daarom ligt de Chebyshev-benadering bijna altijd vlak bij de minimaxbenadering.</p>
<h2>Klassieke orthogonale veeltermen (niet te kennen)</h2>
<p>Er bestaat een uitgebreide literatuur over de orthogonale veeltermen bij het scalair product</p>
$$(p,q)=\int_a^bw(x)\,p(x)\,q(x)\,\mathrm dx \tag{4.31}$$
<p>voor enkele welbepaalde keuzes van \([a,b]\) en \(w(x)\).</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Klassieke families van orthogonale veeltermen"><thead><tr><th style="text-align:left;font-family:inherit">familie</th><th>interval</th><th>gewicht \(w(x)\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">Jacobi \(P_k^{(\alpha,\beta)}(x)\)</td><td>\([-1,1]\)</td><td>\((1-x)^\alpha(1+x)^\beta\), \(\alpha,\beta\gt-1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">Laguerre \(L_k^{(\alpha)}(x)\)</td><td>\([0,\infty)\)</td><td>\(x^\alpha e^{-x}\), \(\alpha\gt-1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">Hermite \(H_k(x)\)</td><td>\((-\infty,\infty)\)</td><td>\(e^{-x^2}\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Bij de Jacobi-veeltermen maakt men nog een onderscheid volgens \(\alpha\) en \(\beta\).</p>
<ul><li>\(\alpha=\beta\) geeft de Gegenbauer- of ultrasferische veeltermen.</li>
<li>\(\alpha=\beta=0\) geeft de <b>Legendre-veeltermen</b> \(P_k(x)\).</li>
<li>\(\alpha=\beta=-\tfrac12\) geeft de <b>Chebyshev-veeltermen</b> van de eerste soort \(T_k(x)\).</li>
<li>\(\alpha=\beta=\tfrac12\) geeft de Chebyshev-veeltermen van de tweede soort \(U_k(x)\).</li></ul>
<p>We bestuderen enkele eigenschappen van deze klassieke orthogonale veeltermen.</p>
<h2>Legendre-veeltermen</h2></div>`);
    add(root, B('definitie', ' 4.4.1: Legendre-veeltermen (te kennen)', tex`<p>De veeltermen \(P_0(x),P_1(x),P_2(x),\dots\) met \(P_k(1)=1\) die een orthogonale rij vormen voor het scalair product (4.31), met gewichtsfunctie \(w(x)\equiv1\) op \([-1,1]\), heten de veeltermen van <b>Legendre</b>.</p>`));
    add(root, tex`<div class="prose"><p>De figuur toont de Legendre-veeltermen van graad 1 tot 8, zoals Figuur 4.6 van de cursus. Kies een graad om één veelterm te volgen.</p></div>`);
    polyFamilyFig(root, { start: 5, f: legP, zeros: legendreZeros, name: n => `P${SUB(n)}(x)`, aria: 'Legendre-veeltermen',
      note: n => `P${SUB(n)} heeft ${n} ${n === 1 ? 'nulpunt' : 'nulpunten'} in (−1, 1) en P${SUB(n)}(1) = 1. De uitslagen zijn het grootst aan de randen en kleiner in het midden.`,
      caption: tex`Legendre-veeltermen \(P_1,\dots,P_8\) op \([-1,1]\). De gekozen graad is blauw, de nulpunten zijn rood.` });
    add(root, tex`<div class="prose"><p>De klassieke recursie voor de Legendre-veeltermen volgt uit Stelling 4.2.3.</p>
$$P_k(x)=\frac{2k-1}k\,x\,P_{k-1}(x)-\frac{k-1}k\,P_{k-2}(x). \tag{4.32}$$
<p>Met \(P_0=1\) en \(P_1=x\) geeft \(k=2\) de veelterm \(P_2(x)=\tfrac32x^2-\tfrac12=\tfrac12(3x^2-1)\), en inderdaad is \(P_2(1)=1\). De monische veelterm uit Voorbeeld 4.2 is deze \(P_2\), gedeeld door de leidende coëfficiënt \(\tfrac32\). Verder is \(P_3=\tfrac12(5x^3-3x)\) en \(P_4=\tfrac18(35x^4-30x^2+3)\). De normen zijn \(\int_{-1}^1P_k^2\,\mathrm dx=\frac2{2k+1}\).</p>
<p>In de vorm \(\lambda_k\bigl(xP_{k-1}-\beta_kP_{k-2}\bigr)\) van (4.10) lees je uit (4.32) af dat \(\lambda_k=\frac{2k-1}k\) en \(\lambda_k\beta_k=\frac{k-1}k\). Voor \(k=3\) is dus \(\beta_3=\tfrac25\), en niet de monische waarde \(\tfrac4{15}\). De parameters \(\alpha_k\), \(\beta_k\) en \(\lambda_k\) hangen af van de normalisatie. Meng ze dus niet.</p>
<p>Een voorbeeld. Benader \(|x|\) op \([-1,1]\) door een veelterm van graad 4. De oneven coëfficiënten zijn nul, want \(|x|\) is even. Verder is \(\int_{-1}^1|x|\,\mathrm dx=1\), dus \(a_0=\tfrac12\). Ook \(\int_{-1}^1|x|P_2\,\mathrm dx=\int_0^1(3x^3-x)\,\mathrm dx=\tfrac14\), dus \(a_2=\frac{1/4}{2/5}=\tfrac58\). Tot slot is</p>
$$\begin{aligned}\int_{-1}^1|x|P_4\,\mathrm dx&=\tfrac14\int_0^1(35x^5-30x^3+3x)\,\mathrm dx\\&=\tfrac14\bigl(\tfrac{35}6-\tfrac{15}2+\tfrac32\bigr)=-\tfrac1{24},\end{aligned}$$
<p>en met \(\|P_4\|^2=\tfrac29\) is \(a_4=-\tfrac3{16}\). Dus \(|x|\approx\tfrac12+\tfrac58P_2(x)-\tfrac3{16}P_4(x)\).</p>

<h2>Chebyshev-veeltermen</h2>
<h3>Definitie en constructie van de orthogonale rij</h3></div>`);
    add(root, B('definitie', ' 4.4.2: Chebyshev-veeltermen (te kennen)', tex`<p>De veeltermen \(T_0(x),T_1(x),T_2(x),\dots\) met \(T_k(1)=1\) die een orthogonale rij vormen voor het scalair product (4.31), met gewichtsfunctie \(w(x)=1/\sqrt{1-x^2}\) op \([-1,1]\), heten de <b>Chebyshev-veeltermen</b> (van de eerste soort).</p>`));
    add(root, tex`<div class="prose"><p>Met deze veeltermen stel je benaderingen op die de integraal</p>
$$\int_{-1}^1\frac1{\sqrt{1-x^2}}\bigl(f(x)-y_n(x)\bigr)^2\,\mathrm dx \tag{4.33}$$
<p>zo klein mogelijk maken. De gewichtsfunctie is 1 in het midden van het interval en stijgt naar \(\infty\) aan de twee uiteinden. We tonen aan dat de gezochte veeltermen gegeven worden door</p>
$$T_k(x)=\cos(k\arccos x),\qquad x\in[-1,1]. \tag{4.34}$$</div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Met de substitutie \(x=\cos\theta\) wordt het Chebyshev-gewicht weggewerkt, en wordt \(T_k\) gewoon \(\cos k\theta\). Orthogonaliteit van cosinussen is een klassieke integraal. Een goniometrische formule toont dat het veeltermen zijn.</p>
<p><b>Orthogonaliteit.</b> Met \(x=\cos\theta\) is \(\mathrm dx=-\sin\theta\,\mathrm d\theta\) en \(\sqrt{1-x^2}=\sin\theta\). De grenzen \(x=-1\) en \(x=1\) worden \(\theta=\pi\) en \(\theta=0\). Dus</p>
$$(T_k,T_j)=\int_0^\pi\cos(k\theta)\cos(j\theta)\,\mathrm d\theta.$$
<p>Met \(\cos A\cos B=\tfrac12\bigl(\cos(A+B)+\cos(A-B)\bigr)\) volgt</p>
$$(T_k,T_j)=\begin{cases}0&\text{als }j\ne k,\\\pi/2&\text{als }j=k\ne0,\\\pi&\text{als }j=k=0.\end{cases} \tag{4.35}$$
<p><b>Normalisatie.</b> \(T_k(1)=\cos(k\cdot0)=1\).</p>
<p><b>Veeltermen.</b> Er is</p>
$$T_0(x)=\cos0=1, \tag{4.36}$$
$$T_1(x)=\cos(\arccos x)=x, \tag{4.37}$$
$$T_2(x)=\cos(2\arccos x)=2\cos^2(\arccos x)-1=2x^2-1. \tag{4.38}$$
<p>Uit \(\cos((k+1)\theta)+\cos((k-1)\theta)=2\cos\theta\cos(k\theta)\) volgt</p>
$$T_{k+1}(x)=2x\,T_k(x)-T_{k-1}(x),\qquad k\ge1. \tag{4.39}$$
<p>Met de startwaarden \(T_0=1\) en \(T_1=x\) toont deze recursie dat alle \(T_k(x)\) veeltermen zijn, van graad \(k\). De rij orthogonale veeltermen bij een gegeven interval en gewicht is uniek op een factor na. Dus zijn dit inderdaad de Chebyshev-veeltermen.</p>`));
    add(root, tex`<div class="prose"><p>Met de recursie vind je</p>
$$\begin{aligned}T_3&=4x^3-3x,\qquad T_4=8x^4-8x^2+1,\\T_5&=16x^5-20x^3+5x,\\T_6&=32x^6-48x^4+18x^2-1,\\T_7&=64x^7-112x^5+56x^3-7x,\\T_8&=128x^8-256x^6+160x^4-32x^2+1.\end{aligned}$$
<p>Figuur 4.7 van de cursus toont de Chebyshev-veeltermen van graad 1 tot 8. Je ziet ze verderop, samen met hun nulpunten en extrema. De algemene uitdrukking is</p>
$$T_k(x)=\frac k2\sum_{j=0}^{\lfloor k/2\rfloor}(-1)^j\frac{(k-j-1)!}{j!\,(k-2j)!}\,(2x)^{k-2j}. \tag{4.40}$$
<p>Controleer dat voor \(k=2\). De term met \(j=0\) is \(\frac{1!}{0!\,2!}(2x)^2=2x^2\), die met \(j=1\) is \(-\frac{0!}{1!\,0!}=-1\). Met de factor \(\frac k2=1\) geeft dat \(2x^2-1\).</p>
<p>Uit (4.34) volgen nog drie eigenschappen. Voor \(k\ge1\) is de leidende coëfficiënt \(2^{k-1}\). Op \([-1,1]\) is \(|T_k(x)|\le1\). De nulpunten zijn \(\cos\frac{(2j+1)\pi}{2k}\), en de extrema \(\pm1\) liggen in \(\cos\frac{j\pi}k\), \(j=0,\dots,k\).</p>
<p>De figuur toont dat. Kies een graad en vergelijk met de Legendre-veelterm van dezelfde graad (grijs gestippeld).</p></div>`);
    polyFamilyFig(root, { start: 5, f: chebT, zeros: chebZeros, extrema: n => Array.from({ length: n + 1 }, (_, j) => Math.cos(j * Math.PI / n)),
      cmp: { f: legP, name: n => `P${SUB(n)}(x)` }, name: n => `T${SUB(n)}(x)`, aria: 'Chebyshev-veeltermen',
      note: n => `T${SUB(n)} heeft ${n} ${n === 1 ? 'nulpunt' : 'nulpunten'} en raakt ±1 in ${n + 1} punten. Alle uitslagen zijn even groot, en de nulpunten liggen dichter bij de randen dan in het midden.`,
      caption: tex`Chebyshev-veeltermen \(T_1,\dots,T_8\) op \([-1,1]\), zoals Figuur 4.7 van de cursus. Nulpunten rood, extrema \(\pm1\) groen.` });
    add(root, tex`<div class="prose"><h3>Het opstellen van Chebyshev-benaderingen (niet te kennen)</h3>
<p>De Chebyshev-kleinste-kwadratenveelterm van graad \(n\) voor een functie \(f(x)\) is</p>
$$y_n(x)=\sum_{k=0}^na_kT_k(x)\quad\text{met}\quad a_k=\frac1{\|T_k\|^2}\int_{-1}^1\frac{f(x)\,T_k(x)}{\sqrt{1-x^2}}\,\mathrm dx. \tag{4.41}$$
<p>Met de normen uit (4.35) vind je</p>
$$\begin{aligned}a_0&=\frac1\pi\int_{-1}^1\frac{f(x)}{\sqrt{1-x^2}}\,\mathrm dx,\\a_k&=\frac2\pi\int_{-1}^1\frac{f(x)\,T_k(x)}{\sqrt{1-x^2}}\,\mathrm dx\quad(k\gt0).\end{aligned} \tag{4.42}$$
<p>Vaak schrijft men de Chebyshev-reeks met een licht gewijzigd somteken,</p>
$$y_n(x)=\sum_{k=0}^n{}'\,a_kT_k(x):=\frac{a_0}2T_0(x)+a_1T_1(x)+a_2T_2(x)+\dots \tag{4.43}$$
<p>Dan geldt in het algemeen</p>
$$a_k=\frac2\pi\int_{-1}^1\frac{f(x)\,T_k(x)}{\sqrt{1-x^2}}\,\mathrm dx, \tag{4.44}$$
<p>en anders dan (4.42) geldt die formule voor alle \(k\), ook voor \(k=0\). Met de transformatie \(x=\cos\theta\) wordt</p>
$$a_k=\frac2\pi\int_0^\pi f(\cos\theta)\cos(k\theta)\,\mathrm d\theta. \tag{4.45}$$
<p>De singulariteiten in de eindpunten \(x=\pm1\) zijn dan weg. Deze vorm leent zich dus beter tot numerieke integratie. Bovendien kan je de coëfficiënten met deze formule berekenen via een discrete cosinustransformatie, die sterk verwant is aan de discrete Fouriertransformatie.</p>
<p>Twee voorbeelden. Uit \(\cos^3\theta=\tfrac34\cos\theta+\tfrac14\cos3\theta\) volgt \(x^3=\tfrac34T_1+\tfrac14T_3\). Uit \(T_4=8x^4-8x^2+1\) en \(x^2=\tfrac12T_0+\tfrac12T_2\) volgt</p>
$$x^4=\tfrac38T_0+\tfrac12T_2+\tfrac18T_4.$$
<p>Ter controle, in \(x=0\) geeft het rechterlid \(\tfrac38-\tfrac12+\tfrac18=0\), en in \(x=1\) geeft het \(\tfrac38+\tfrac12+\tfrac18=1\).</p>

<h3>Kleinste-kwadraten-Chebyshev versus minimaxbenaderingen</h3>
<p>In de praktijk krijg je de vereiste nauwkeurigheid van een veeltermbenadering vaak niet als een toegelaten kwadratische fout (4.1). Je krijgt ze als een toegelaten maximale fout. Je wil zeker zijn dat de fout in elk punt van het interval onder een drempel blijft. Het passende criterium is dan dat van de minimale maximale afwijking, het <b>minimaxcriterium</b>. Je zoekt een veelterm \(y_n\) van gegeven graad \(n\) waarvoor</p>
$$E_n=\max_{x\in[a,b]}|f(x)-y_n(x)| \tag{4.46}$$
<p>minimaal is. Als \(f\) continu is, bestaat zo'n veelterm.</p></div>`);
    add(root, B('stelling', ' 4.4.7: Borel', tex`<p>Voor elke functie \(f(x)\) die continu is over het compacte interval \([a,b]\), bestaat er een veelterm \(y_n(x)\) van graad \(n\) of lager zodat voor alle \(p_n\in\mathcal P_n[a,b]\) geldt</p>
$$\max_{x\in[a,b]}|f(x)-y_n(x)|\le\max_{x\in[a,b]}|f(x)-p_n(x)| \tag{4.47}$$`));
    add(root, tex`<div class="prose"><p>De cursus bewijst deze stelling niet. Ze volgt uit het bestaansdeel van Stelling 3.2.3, dat geen strikte norm nodig had, toegepast op de eindigdimensionale deelruimte \(\mathcal P_n[a,b]\) van \(C[a,b]\) met de maximumnorm. Uniciteit volgt daar niet uit, want de maximumnorm is niet strikt.</p>
<p>De punten van \([a,b]\) waar het maximum \(E_n\) bereikt wordt, heten <b>extremaalpunten</b>. Een punt waar \(f(x)-y_n(x)=E_n\) heet een \(+\)-punt, een punt waar \(f(x)-y_n(x)=-E_n\) een \(-\)-punt. De volgende stelling karakteriseert de beste benadering.</p></div>`);
    add(root, B('stelling', ' 4.4.8: equioscillatiestelling', tex`<p>Zij \(f(x)\) een continue functie op een compact interval \([a,b]\) en \(y_n(x)\) een veelterm van graad \(n\). Dan is \(y_n\) een beste benadering van graad \(n\) volgens het minimaxcriterium als en slechts als er in \([a,b]\) een rij van \(n+2\) extremaalpunten bestaat die afwisselen tussen \(+\)-punten en \(-\)-punten.</p>`));
    add(root, tex`<div class="prose"><p>De cursus geeft geen bewijs. Het idee achter de voorwaarde is dit. Stel dat er maar \(n+1\) afwisselende extremaalpunten zijn. Tussen opeenvolgende extremaalpunten wisselt de fout van teken, dus er zijn \(n\) tekenwissels. Een veelterm \(q\) van graad \(n\) met precies die nulpunten heeft in elk extremaalpunt hetzelfde teken als de fout. Dan is \(y_n+\varepsilon q\), voor een kleine \(\varepsilon\gt0\), overal beter waar de fout maximaal was. Met \(n+2\) afwisselende extrema zou \(q\) daarvoor \(n+1\) nulpunten nodig hebben, en dat kan niet met graad \(n\).</p>
<p>Een voorbeeld met graad 0 op \([0,1]\). Voor \(f(x)=x^2\) geeft kleinste kwadraten \(c=\tfrac13\). De minimaxconstante is \(c=\tfrac12\), met fout \(\tfrac12\) in de twee punten \(x=0\) (een \(-\)-punt) en \(x=1\) (een \(+\)-punt). Dat zijn \(n+2=2\) afwisselende extremaalpunten. Voor \(f(x)=e^x\) geeft kleinste kwadraten \(c=e-1\approx1.718\), met maximale fout 1. De minimaxconstante is \(\tfrac{1+e}2\approx1.859\), met fout \(\tfrac{e-1}2\approx0.859\).</p>
<p>Een voorbeeld met \(T_3\). Het residu van \(y_2(x)=\tfrac34x\) bij \(f(x)=x^3\) op \([-1,1]\) is \(x^3-\tfrac34x=\tfrac14T_3(x)\). Dat bereikt \(\pm\tfrac14\) in \(x=1,\tfrac12,-\tfrac12,-1\), met wisselend teken. Dat zijn \(n+2=4\) punten, dus \(\tfrac34x\) is de minimaxbenadering van graad 2 van \(x^3\).</p>
<p>Er bestaan algoritmen voor minimaxbenaderingen, gebaseerd op Stelling 4.4.8. In de praktijk gebruikt men ze weinig. De reden is de volgende. In §4.3.1 zag je dat je het residu \(r_n(x)=f(x)-y_n(x)\) van een kleinste-kwadratenbenadering kan schatten met de volgende term van de reeks. Voor de Chebyshev-benadering is dat</p>
$$r_n(x)\simeq a_{n+1}T_{n+1}(x).$$
<p>De cursus schrijft hier opnieuw een minteken, zoals in (4.24). Voor wat volgt maakt het teken niet uit. De veelterm \(T_{n+1}\), beperkt tot \([-1,1]\), heeft precies \(n+2\) extrema die afwisselen tussen \(1\) en \(-1\). Vaak is de schatting van \(r_n(x)\) door \(a_{n+1}T_{n+1}(x)\) zeer nauwkeurig. Daaruit volgt het volgende.</p>
<ul><li>De kleinste-kwadraten-Chebyshev-benadering wijkt maar weinig af van de minimaxbenadering. Dat zie je in Figuur 4.3 van de cursus, waar het residu bijna aan de voorwaarden van de equioscillatiestelling voldoet.</li>
<li>De veelterm van graad \(n\) die interpoleert in de \(n+1\) nulpunten van \(T_{n+1}(x)\) wijkt ook maar weinig af van de minimaxbenadering.</li></ul>
<p>Die laatste observatie verklaart waarom interpolatie in Chebyshev-punten zo veel gebruikt wordt, onder meer in Chebfun. Er bestaan bovendien snelle algoritmen, gebaseerd op de FFT, om te wisselen tussen functiewaarden in Chebyshev-punten en de coëfficiënten van de interpolerende veelterm in de Chebyshev-basis.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, hoe dicht zit Chebyshev bij minimax? (niet te kennen)</h2>
<p><b>De vraag.</b> Bij de minimaxbenadering van graad \(n\) bereikt het residu \(n+2\) keer afwisselend dezelfde maximale waarde. Het residu van de Chebyshev-kleinste-kwadratenbenadering komt daar dicht bij, omdat \(r_n\approx a_{n+1}T_{n+1}\). Bij welke van de vier functies hieronder zijn de toppen van dat residu het minst gelijk, zodat Chebyshev het verst van minimax ligt?</p>
<p><b>Wat je ziet.</b> Het residu van drie benaderingen van graad \(n\), zoals in Figuur 4.3. Blauw is Chebyshev-kleinste-kwadraten, oranje interpolatie in de nulpunten van \(T_{n+1}\) en grijs Legendre-kleinste-kwadraten. De stippellijnen tonen de grootste Chebyshev-fout. De zin eronder geeft de kleinste top gedeeld door de grootste. Bij minimax is dat 1.</p>
<p><b>Probeer dit.</b> Overloop de vier functies bij \(n=4\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const FS = { exp: ['eˣ', Math.exp], runge: ['1/(1 + 6x²)', x => 1 / (1 + 6 * x * x)], atan: ['arctan(3x)', x => Math.atan(3 * x)], sqrt: ['√(x + 1.1)', x => Math.sqrt(x + 1.1)] };
      let fk = 'exp', n = 4;
      const ql = makeQuad('leg'), stl = stieltjes(ql, 14), xs = linspace(-1, 1, 801);
      const chebLS = (f, m) => {
        const N = 400, a = [];
        for (let k = 0; k <= m; k++) { let s = 0; for (let i = 0; i < N; i++) { const th = Math.PI * (i + 0.5) / N; s += f(Math.cos(th)) * Math.cos(k * th); } a.push((k ? 2 : 1) * s / N); }
        return x => { const th = Math.acos(Math.max(-1, Math.min(1, x))); return a.reduce((s, v, k) => s + v * Math.cos(k * th), 0); };
      };
      /* toppen van |r|: lokale maxima en de twee randen; verhouding kleinste/grootste van de n + 2 hoogste */
      const evenness = r => {
        const pk = [];
        for (let i = 0; i < r.length; i++) {
          const a = Math.abs(r[i]);
          if (i === 0 || i === r.length - 1 || (a >= Math.abs(r[i - 1]) && a >= Math.abs(r[i + 1]))) pk.push(a);
        }
        pk.sort((u, v) => v - u); const top = pk.slice(0, n + 2);
        return top[top.length - 1] / top[0];
      };
      const resid = (k, m) => { const f = FS[k][1], yc = chebLS(f, m); return xs.map(x => f(x) - yc(x)); };
      const draw = () => {
        const f = FS[fk][1], yi = interp(chebZeros(n + 1), f), yl = lsOrtho(f, ql, n, stl).y;
        const rc = resid(fk, n), ri = xs.map(x => f(x) - yi(x)), rl = xs.map(x => f(x) - yl(x));
        const mc = Math.max(...rc.map(Math.abs)), ml = Math.max(...rl.map(Math.abs)), Y = Math.max(mc, ml, ...ri.map(Math.abs)) * 1.1;
        const ev = Object.keys(FS).map(k => [k, evenness(resid(k, n))]), worst = ev.reduce((a, b) => (b[1] < a[1] ? b : a))[0], e = ev.find(q => q[0] === fk)[1], ok = fk === worst;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [-Y, Y], xlabel: 'x', height: 250, aria: 'residu van drie benaderingen',
          series: [{ pts: [[-1, mc], [1, mc]], color: 'var(--muted)', dash: '3 3', width: 1 }, { pts: [[-1, -mc], [1, -mc]], color: 'var(--muted)', dash: '3 3', width: 1 },
            { pts: xs.map((x, i) => [x, rl[i]]), color: 'var(--muted)', width: 1.6, label: 'Legendre KK' },
            { pts: xs.map((x, i) => [x, ri[i]]), color: 'var(--warm)', dash: '5 4', width: 1.8, label: 'interpolatie in nulpunten Tₙ₊₁' },
            { pts: xs.map((x, i) => [x, rc[i]]), color: 'var(--accent)', width: 2.5, label: 'Chebyshev KK' }] })
          + DEMO.note(ok
            ? `Gevonden. Bij ${FS[fk][0]} is de kleinste top maar ${nl(100 * e, 0)}% van de grootste. Daar is de schatting rₙ ≈ aₙ₊₁Tₙ₊₁ het ruwst.`
            : `Bij ${FS[fk][0]} is de kleinste van de ${n + 2} hoogste toppen ${nl(100 * e, 0)}% van de grootste. Legendre heeft een fout van ${fmt(ml, 1, 'exp')}, Chebyshev ${fmt(mc, 1, 'exp')}.`, ok);
      };
      const sel = ui.select(c, 'f', Object.keys(FS).map(k => ({ v: k, t: FS[k][0] })), v => { fk = v; draw(); }, 'exp');
      ui.slider(c, { label: 'n', min: 1, max: 12, step: 1, value: 4, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { const xsA = Object.keys(FS); let best = xsA[0], bv = 2; xsA.forEach(k => { const v = evenness(resid(k, n)); if (v < bv) { bv = v; best = k; } }); DEMO.setSelect(sel, best); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(e^x\) zijn de \(n+2\) toppen van het Chebyshev-residu bijna even hoog, dus de benadering ligt vlak bij minimax. De functie \(\sqrt{x+1.1}\) heeft een singulariteit vlak naast het interval, in \(x=-1.1\). Haar Chebyshev-coëfficiënten dalen traag, dus \(a_{n+1}T_{n+1}\) is maar een ruwe schatting van het residu. Dan zijn de toppen ongelijker. Interpolatie in de nulpunten van \(T_{n+1}\) volgt de Chebyshev-kleinste-kwadraten op de voet. Legendre-kleinste-kwadraten is in het midden beter, maar aan de randen tot een factor 2 à 3 slechter in de maximumnorm.</p></div>`);
    ui.quiz(root, { q: 'Een veelterm y₃ van graad 3 benadert f. De fout bereikt zijn maximum in 5 punten met afwisselend teken. Wat besluit je?',
      opts: ['y₃ is de minimaxbenadering van graad 3', 'y₃ is de kleinste-kwadratenbenadering', 'Niets, je hebt 4 punten nodig'], correct: 0,
      why: 'Volgens de equioscillatiestelling is n + 2 = 5 afwisselende extremaalpunten nodig en voldoende voor de minimaxbenadering.' });
  },
});
