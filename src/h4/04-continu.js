/* =====================================================================
   Hoofdstuk 4 · stap 4: Continue kleinste-kwadratenbenadering (§4.3)
   ===================================================================== */
lessons.push({
  id: 'h4-continu', title: 'De foutenkromme, Smith en interpolatie',
  lead: 'Hoe ziet de fout van de beste benadering eruit? Ze lijkt op de volgende orthogonale veelterm en wordt nul in minstens n + 1 punten. Dat suggereert een goedkope vervanger, interpoleren in de nulpunten van die veelterm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>De foutenkromme</h2>
<p>We gaan dieper in op enkele aspecten van kleinste-kwadratenbenaderingen. Zij \(\varphi_0(x),\dots,\varphi_n(x)\) een orthogonaal stel veeltermen en \(f(x)\) een continue functie. De kleinste-kwadratenbenadering van graad \(n\) is dan (4.7), met</p>
$$a_k=\frac{\int_a^bw(x)\,f(x)\,\varphi_k(x)\,\mathrm dx}{\int_a^bw(x)\,\varphi_k(x)^2\,\mathrm dx}. \tag{4.22}$$
<p>De fout of het residu ten opzichte van de gegeven functie is</p>
$$r_n(x)=f(x)-y_n(x). \tag{4.23}$$
<p>Onder milde voorwaarden op \(f\) gaat de rij \(\{a_k\}_{k\ge0}\) zeer snel naar nul. Je mag dus verwachten dat de eerstvolgende term van de reeks een goede schatting van de fout geeft. De cursus schrijft</p>
$$r_n(x)\simeq-a_{n+1}\varphi_{n+1}(x). \tag{4.24}$$
<p>Het juiste teken is hier een plus. Er geldt immers \(f=y_n+a_{n+1}\varphi_{n+1}+\dots\), dus \(r_n=f-y_n\simeq a_{n+1}\varphi_{n+1}\). Voor de nulpunten maakt het teken niet uit. Formule (4.24) laat verwachten dat de fout van de benadering van graad \(n\), net als \(\varphi_{n+1}(x)\), nul wordt in \(n+1\) punten van het open interval \((a,b)\). Voor continue functies klopt dat altijd.</p></div>`);
    add(root, B('stelling', ' 4.3.6: interpolerende eigenschap van de kleinste-kwadratenbenadering', tex`<p>Zij \(f\) een continue functie op het interval \([a,b]\). Dan wordt de fout van de benadering van graad \(n\) nul in minstens \(n+1\) punten van het open interval \((a,b)\).</p>`));
    add(root, P(tex`<p>We tonen aan dat het residu minstens \(n+1\) keer van teken wisselt in \((a,b)\). Uit de continuïteit van \(f(x)\) volgt dan dat het residu minstens \(n+1\) nulpunten heeft. Is \(r_n\equiv0\), dan is er niets te bewijzen.</p>
<p>Stel dat \(r_n(x)\) maar \(m\) keer van teken wisselt, met \(m\le n\), in de punten \(x_1\lt x_2\lt\dots\lt x_m\) van \((a,b)\). Dan wisselt de functie</p>
$$r_n(x)\,(x-x_1)(x-x_2)\cdots(x-x_m)$$
<p>nergens van teken in \([a,b]\). Dus is</p>
$$\int_a^bw(x)\,r_n(x)\,(x-x_1)(x-x_2)\cdots(x-x_m)\,\mathrm dx\ne0. \tag{4.25}$$
<p>In hoofdstuk 2 zag je dat het residu van een beste benadering in een deelruimte loodrecht staat op die deelruimte. Hier is dat de ruimte van alle veeltermen van graad \(n\) of lager. Het residu staat dus ook loodrecht op de veelterm</p>
$$V(x)=(x-x_1)(x-x_2)\cdots(x-x_m),$$
<p>want die heeft graad \(m\le n\). Dat is in tegenspraak met (4.25). De veronderstelling \(m\le n\) is dus fout.</p>`));
    add(root, tex`<div class="prose"><p><b>Een klein voorbeeld.</b> Benader \(f(x)=x^2\) op \([-1,1]\) door een rechte, dus \(n=1\), met gewicht \(w\equiv1\). De orthogonale basis is \(\varphi_0=1\) en \(\varphi_1=x\). De coëfficiënten zijn</p>
$$a_0=\frac{(x^2,1)}{(1,1)}=\frac{2/3}{2}=\tfrac13,\qquad a_1=\frac{(x^2,x)}{(x,x)}=0.$$
<p>De beste rechte is dus de constante \(y_1(x)=\tfrac13\). Het residu is</p>
$$r_1(x)=f(x)-y_1(x)=x^2-\tfrac13.$$
<p>Het is nul in \(x=\pm1/\sqrt3\), twee punten in \((-1,1)\). De stelling belooft minstens \(n+1=2\) nulpunten, en dat klopt.</p>
<p>Merk op dat \(x^2-\tfrac13\) precies de volgende orthogonale veelterm \(\varphi_2\) is. Het residu is hier dus \(a_2\varphi_2\), met \(a_2=1\).</p>
<h2>Voorbeeld 4.4, \(e^x\) benaderen met graad 4</h2>
<p>We zoeken de kleinste-kwadratenbenadering \(y_4\) van graad 4 van \(f(x)=e^x\) op \([-1,1]\). Met \(w(x)\equiv1\) bereken je ze met (4.22), voor \(n=4\) en \(\varphi_k(x)=P_k(x)\), \(k=0,\dots,4\). In de monomiale basis is dat</p>
$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x+0.499352\,x^2\\&+0.176139\,x^3+0.043597\,x^4.\end{aligned} \tag{4.26}$$
<p>De figuur toont de foutenkromme, zoals Figuur 4.2 van de cursus.</p>
<figure class="fig-plot">${ui.plot({ x: [-1, 1], y: [-1.4, 1.4], xlabel: 'x', ylabel: 'fout × 1000', height: 250, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'foutenkromme van de benadering van graad 4, met vijf nulpunten', series: [
  { pts: linspace(-1, 1, 401).map(x => [x, 1000 * (Math.exp(x) - (1.000031 + x * (0.997955 + x * (0.499352 + x * (0.176139 + x * 0.043597))))) ]), color: 'var(--accent)', width: 2.6, label: 'eˣ − y₄(x)' },
  { pts: legendreZeros(5).map(x => [x, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 4.5, label: 'nulpunten van P₅' }] })}</figure>
<p>Volgens Stelling 4.3.6 is de fout nul in vijf punten. Daar interpoleert \(y_4\) de functie \(f\). De fout is het grootst aan de uiteinden van het interval, ongeveer \(10^{-3}\) bij \(x=\pm1\). Wil je meer gewicht aan de uiteinden geven, neem dan de gewichtsfunctie</p>
$$w(x)=\frac1{\sqrt{1-x^2}}. \tag{4.27}$$
<p>De figuur toont de foutenkromme bij dat gewicht, zoals Figuur 4.3 van de cursus.</p>
<figure class="fig-plot">${ui.plot({ x: [-1, 1], y: [-1.4, 1.4], xlabel: 'x', ylabel: 'fout × 1000', height: 250, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'foutenkromme bij het Chebyshev-gewicht, met toppen van bijna gelijke hoogte', series: [
  { pts: (ls => linspace(-1, 1, 401).map(x => [x, 1000 * (Math.exp(x) - ls.y(x))]))(lsOrtho(Math.exp, makeQuad('cheb'), 4)), color: 'var(--accent)', width: 2.6, label: 'eˣ − y₄(x)' },
  { pts: chebZeros(5).map(x => [x, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 4.5, label: 'nulpunten van T₅' }] })}</figure>
<p>De fout is dan gelijkmatiger verdeeld. De orthogonale veeltermen op \([-1,1]\) bij dit gewicht zijn de Chebyshev-veeltermen, die in de volgende les aan bod komen.</p>
<p><b>Opmerking 4.2, een ander interval.</b> De veeltermen van Legendre en Chebyshev zijn orthogonaal op \([-1,1]\), niet op een willekeurig interval \([a,b]\). Je hoeft daarvoor geen nieuwe veeltermen te maken. Je verschuift en herschaalt de variabele:</p>
$$t=\frac{2x-a-b}{b-a},\qquad\text{omgekeerd}\quad x=\frac{a+b}2+\frac{b-a}2\,t.$$
<p>Dan gaat \(x=a\) naar \(t=-1\), het midden van \([a,b]\) naar \(t=0\) en \(x=b\) naar \(t=1\). Je werkt in drie stappen.</p>
<ol><li>Vul \(x\) uit de tweede formule in \(f\) in. Zo krijg je een functie \(g(t)=f(x)\) op \([-1,1]\).</li>
<li>Benader \(g\) op \([-1,1]\) zoals in Voorbeeld 4.4.</li>
<li>Vervang in het resultaat \(t\) weer door de eerste formule. Dan heb je de benadering van \(f\) op \([a,b]\).</li></ol>
<p><b>Waarom mag dat?</b> Er geldt \(\mathrm dx=\frac{b-a}2\,\mathrm dt\). Elke integraal krijgt dus dezelfde constante factor. In (4.22) valt die weg tussen teller en noemer, en veeltermen die orthogonaal waren, blijven orthogonaal. De graad verandert ook niet, omdat \(t\) lineair is in \(x\). Het gewicht verschuift mee: je neemt \(w(t)\).</p>
<p><b>Voorbeeld.</b> Benader \(e^x\) op \([0,2]\). Dan is \(t=x-1\), dus \(g(t)=e^{t+1}=e\cdot e^t\). De benadering van \(e^t\) op \([-1,1]\) heb je al in (4.26). Het antwoord is dus \(e\cdot y_4(x-1)\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Het evalueren van kleinste-kwadratenbenaderingen</h2>
<p>De meest voor de hand liggende manier om een benadering van de vorm (4.22) te evalueren, is ze herschrijven naar machten van \(x\). Je bepaalt dan de \(c_k\) met</p>
$$y_n(x)=\sum_{k=0}^nc_kx^k, \tag{4.28}$$
<p>en past daarna het rekenschema van Horner toe. Een alternatief is de uitdrukking rechtstreeks te evalueren, zonder omzetting naar (4.28). Daarvoor volstaan de coëfficiënten \(a_k\) en de parameters \(\lambda_k\), \(\alpha_k\) en \(\beta_k\) van de recursie (4.10). Je berekent \(y_n(x)\) dan met het volgende schema.</p>
$$\begin{aligned}b_{n+2}&=b_{n+1}=0,\\b_k&=a_k+\lambda_{k+1}(x-\alpha_{k+1})\,b_{k+1}-\lambda_{k+2}\beta_{k+2}\,b_{k+2},\\&\qquad k=n,n-1,\dots,0,\\y_n(x)&=b_0\lambda_0.\end{aligned} \tag{4.29}$$
<p>Dit heet het <b>rekenschema van Smith</b>. Het loopt achterwaarts, zoals Horner, en heeft telkens maar twee hulpgrootheden nodig.</p></div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Lees het schema omgekeerd, als formule voor de \(a_k\). Vul dat in in \(\sum a_k\varphi_k\). Door de recursie valt alles weg, behalve de term met \(b_0\).</p>
<p>De recursie (4.29) kan je ook schrijven als</p>
$$\begin{aligned}a_n&=b_n,\\a_{n-1}&=b_{n-1}-\lambda_n(x-\alpha_n)b_n,\\a_k&=b_k-\lambda_{k+1}(x-\alpha_{k+1})b_{k+1}+\lambda_{k+2}\beta_{k+2}b_{k+2},\quad k\le n-2.\end{aligned}$$
<p>Vermenigvuldig links en rechts met \(\varphi_k(x)\) en tel op over \(k=0,\dots,n\). Links staat dan \(y_n(x)\). Rechts is de coëfficiënt van \(b_0\) gelijk aan \(\varphi_0(x)=\lambda_0\). Voor \(k\ge1\) is de coëfficiënt van \(b_k\)</p>
$$\varphi_k(x)-\lambda_k(x-\alpha_k)\varphi_{k-1}(x)+\lambda_k\beta_k\varphi_{k-2}(x),$$
<p>met \(\varphi_{-1}=0\). Die is nul, omdat \(\varphi_k\) aan (4.10) voldoet. Er blijft dus \(y_n(x)=b_0\varphi_0(x)=b_0\lambda_0\).</p>`));
    add(root, tex`<div class="prose"><p>Een laatste manier hangt samen met Smith. Bereken eerst \(\varphi_0(x),\varphi_1(x),\dots,\varphi_n(x)\) in de gevraagde \(x\) met de recursie (4.10). Tel daarna de som \(\sum a_k\varphi_k(x)\) rechtstreeks op. Dat kost ongeveer evenveel werk.</p>
<p>Waarom niet gewoon omzetten naar (4.28)? Die omzetting brengt je terug naar de monomiale basis, en die wilde je net vermijden. Bij hoge graad kunnen de \(c_k\) groot worden met wisselend teken, zodat er bij Horner cijfers wegvallen.</p>
<p>Een voorbeeld met \(x^2\) in de monische Legendre-basis. Daar is \(\lambda_k=1\), \(\alpha_k=0\) en \(\beta_2=\tfrac13\). Omdat \(x^2=P_2+\tfrac13P_0\), is \(a_0=\tfrac13\), \(a_1=0\) en \(a_2=1\). Smith geeft \(b_2=1\), \(b_1=a_1+x\,b_2=x\) en \(b_0=a_0+x\,b_1-\beta_2b_2=\tfrac13+x^2-\tfrac13=x^2\). Dus \(y_2(x)=x^2\), zoals het hoort.</p>
<h2>Een benadering van de kleinste-kwadratenbenadering</h2>
<p>Stelling 4.3.6 toonde dat de benadering van graad \(n\) de functie \(f(x)\) interpoleert in minstens \(n+1\) punten. Intuïtief liggen die punten in de buurt van de nulpunten van \(\varphi_{n+1}(x)\), want voor het residu vonden we (4.24). Wat gebeurt er als je exact interpoleert in de nulpunten van \(\varphi_{n+1}(x)\)? Dan krijg je wellicht een benadering die niet sterk afwijkt van de echte kleinste-kwadratenbenadering. En je hoeft geen integralen te berekenen.</p>
<h2>Voorbeeld 4.5, \(e^x\) interpoleren in de nulpunten van \(P_5\)</h2>
<p>De nulpunten van de Legendre-veelterm van graad vijf vond je in Voorbeeld 4.3. De veelterm van graad vier die \(e^x\) in die nulpunten interpoleert, is</p>
$$\begin{aligned}y_4(x)={}&1.000000+0.997963\,x+0.499663\,x^2\\&+0.176126\,x^3+0.043235\,x^4.\end{aligned} \tag{4.30}$$
<p>Dat is een goede benadering van de echte kleinste-kwadratenbenadering (4.26). De coëfficiënten verschillen pas in de vierde decimaal.</p>
<p>De cursus stelt ook interpolerende veeltermen op van verschillende graden \(n\), voor \(e^x\) en voor de moeilijkere functie \(1/(1+6x^2)\). Telkens met twee stellen interpolatiepunten, een equidistant stel en de nulpunten van de Legendre-veelterm van graad \(n+1\). Figuren 4.4 en 4.5 van de cursus zetten de norm van het residu uit tegen de graad. De stippellijn hoort bij equidistante interpolatie, de volle lijn bij de Legendre-punten. Voor beide problemen is de niet-equidistante interpolatie duidelijk beter. De functie \(1/(1+6x^2)\) is een klassiek voorbeeld van een functie die je zeer moeilijk met een interpolerende veelterm door equidistante punten benadert. Volgens Figuur 4.5 neemt de fout daar zelfs toe bij stijgende graad.</p></div>`);
    ui.quiz(root, { q: 'In hoeveel punten van (a, b) is de fout van de beste benadering van graad 3 van een continue f minstens nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'Volgens Stelling 4.3.6 zijn dat minstens n + 1 = 4 punten, omdat het residu loodrecht staat op alle veeltermen van graad ≤ 3.' });
  },
});
