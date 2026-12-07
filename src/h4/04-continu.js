/* =====================================================================
   Hoofdstuk 4 · stap 4: Continue kleinste-kwadratenbenadering (§4.3)
   ===================================================================== */
lessons.push({
  id: 'h4-continu', title: 'De foutenkromme, Smith en interpolatie',
  lead: 'Hoe ziet de fout van de beste benadering eruit? Ze lijkt op de volgende orthogonale veelterm en wordt nul in minstens n + 1 punten. Dat suggereert een goedkope vervanger, interpoleren in de nulpunten van die veelterm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De beste benadering van graad \(n\) is een stuk van een reeks in orthogonale veeltermen. De fout is wat je weglaat, en meestal domineert de eerste weggelaten term. De fout lijkt dus op \(\varphi_{n+1}\), en wordt ongeveer nul waar \(\varphi_{n+1}\) nul is. Er geldt zelfs meer. De beste benadering valt altijd samen met \(f\) in minstens \(n+1\) punten. Ze interpoleert \(f\) dus.</p>
<p>Daaruit volgt een handige truc. Interpoleer \(f\) gewoon in de nulpunten van \(\varphi_{n+1}\). Dan hoef je geen integralen te berekenen, en je krijgt bijna de beste benadering. Daarnaast leer je hoe je een reeks in orthogonale veeltermen evalueert zonder terug te rekenen naar de machten van \(x\), met het rekenschema van Smith.</p>
<h2>De foutenkromme</h2>
<p>We gaan dieper in op enkele aspecten van kleinste-kwadratenbenaderingen. Zij \(\varphi_0(x),\dots,\varphi_n(x)\) een orthogonaal stel veeltermen en \(f(x)\) een continue functie. De kleinste-kwadratenbenadering van graad \(n\) is dan (4.7), met</p>
$$a_k=\frac{\int_a^bw(x)\,f(x)\,\varphi_k(x)\,\mathrm dx}{\int_a^bw(x)\,\varphi_k(x)^2\,\mathrm dx}. \tag{4.22}$$
<p>De fout of het residu ten opzichte van de gegeven functie is</p>
$$r_n(x)=f(x)-y_n(x). \tag{4.23}$$
<p>Onder milde voorwaarden op \(f\) gaat de rij \(\{a_k\}_{k\ge0}\) zeer snel naar nul. Je mag dus verwachten dat de eerstvolgende term van de reeks een goede schatting van de fout geeft. De cursus schrijft</p>
$$r_n(x)\simeq-a_{n+1}\varphi_{n+1}(x). \tag{4.24}$$
<p>Het juiste teken is hier een plus. Er geldt immers \(f=y_n+a_{n+1}\varphi_{n+1}+\dots\), dus \(r_n=f-y_n\simeq a_{n+1}\varphi_{n+1}\). Voor de nulpunten maakt het teken niet uit. Formule (4.24) laat verwachten dat de fout van de benadering van graad \(n\), net als \(\varphi_{n+1}(x)\), nul wordt in \(n+1\) punten van het open interval \((a,b)\). Voor continue functies klopt dat altijd.</p></div>`);
    add(root, B('stelling', ' 4.3.6: interpolerende eigenschap van de kleinste-kwadratenbenadering', tex`<p>Zij \(f\) een continue functie op het interval \([a,b]\). Dan wordt de fout van de benadering van graad \(n\) nul in minstens \(n+1\) punten van het open interval \((a,b)\).</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Hetzelfde argument als bij Stelling 4.2.4. Wisselt het residu te weinig van teken, dan bouw je een veelterm van lage graad met hetzelfde tekenverloop. Maar het residu staat loodrecht op alle veeltermen van graad hoogstens \(n\).</p>
<p>We tonen aan dat het residu minstens \(n+1\) keer van teken wisselt in \((a,b)\). Uit de continuïteit van \(f(x)\) volgt dan dat het residu minstens \(n+1\) nulpunten heeft. Is \(r_n\equiv0\), dan is er niets te bewijzen.</p>
<p>Stel dat \(r_n(x)\) maar \(m\) keer van teken wisselt, met \(m\le n\), in de punten \(x_1\lt x_2\lt\dots\lt x_m\) van \((a,b)\). Dan wisselt de functie</p>
$$r_n(x)\,(x-x_1)(x-x_2)\cdots(x-x_m)$$
<p>nergens van teken in \([a,b]\). Dus is</p>
$$\int_a^bw(x)\,r_n(x)\,(x-x_1)(x-x_2)\cdots(x-x_m)\,\mathrm dx\ne0. \tag{4.25}$$
<p>In hoofdstuk 2 zag je dat het residu van een beste benadering in een deelruimte loodrecht staat op die deelruimte. Hier is dat de ruimte van alle veeltermen van graad \(n\) of lager. Het residu staat dus ook loodrecht op de veelterm</p>
$$V(x)=(x-x_1)(x-x_2)\cdots(x-x_m),$$
<p>want die heeft graad \(m\le n\). Dat is in tegenspraak met (4.25). De veronderstelling \(m\le n\) is dus fout.</p>`));
    add(root, tex`<div class="prose"><p>Een klein voorbeeld. De beste benadering van graad hoogstens 1 van \(f(x)=x^2\) op \([-1,1]\), met \(w\equiv1\), heeft \(a_0=\frac{(x^2,1)}{(1,1)}=\tfrac13\) en \(a_1=\frac{(x^2,x)}{(x,x)}=0\). Het residu is \(x^2-\tfrac13\), met nulpunten \(\pm1/\sqrt3\) in \((-1,1)\). Dat zijn precies \(n+1=2\) nulpunten. Het residu is hier exact \(a_2\varphi_2\) in de monische basis.</p>
<h2>Voorbeeld 4.4, \(e^x\) benaderen met graad 4</h2>
<p>We zoeken de kleinste-kwadratenbenadering \(y_4\) van graad 4 van \(f(x)=e^x\) op \([-1,1]\). Met \(w(x)\equiv1\) bereken je ze met (4.22), voor \(n=4\) en \(\varphi_k(x)=P_k(x)\), \(k=0,\dots,4\). In de monomiale basis is dat</p>
$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x+0.499352\,x^2\\&+0.176139\,x^3+0.043597\,x^4.\end{aligned} \tag{4.26}$$
<p>Figuur 4.2 van de cursus toont de foutenkromme. Volgens Stelling 4.3.6 is de fout nul in vijf punten. Daar interpoleert \(y_4\) de functie \(f\). De fout is het grootst aan de uiteinden van het interval, ongeveer \(10^{-3}\) bij \(x=\pm1\). Wil je meer gewicht aan de uiteinden geven, neem dan de gewichtsfunctie</p>
$$w(x)=\frac1{\sqrt{1-x^2}}. \tag{4.27}$$
<p>Figuur 4.3 van de cursus toont de foutenkromme bij dat gewicht. De fout is dan gelijkmatiger verdeeld. De orthogonale veeltermen op \([-1,1]\) bij dit gewicht zijn de Chebyshev-veeltermen, die in de volgende les aan bod komen. De demo laat beide gewichten zien.</p>
<p><b>Opmerking 4.2.</b> Werk je in Voorbeeld 4.4 op een ander interval \([a,b]\), transformeer dan eerst de variabele \(x\) zodat het interval op \([-1,1]\) valt. Dat kan met \(t=\frac{2x-a-b}{b-a}\). Dan kan je de bekende veeltermen hergebruiken.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, waar is de kleinste-kwadratenfout nul?</h2>
<p><b>De vraag.</b> Benader \(e^x\) met graad 4 op \([-1,1]\). Met \(w\equiv1\) is de fout aan de randen ongeveer 2.4 keer groter dan binnenin. Zoek het gewicht waarbij alle toppen van de fout ongeveer even hoog zijn.</p>
<p><b>Wat je ziet.</b> Het residu \(r_n=f-y_n\) (blauw) en de schatting \(a_{n+1}\varphi_{n+1}\) uit (4.24) (oranje streepjes). De rode punten zijn de nulpunten van \(\varphi_{n+1}\). Het residu snijdt de as telkens vlak in de buurt. De zin eronder vergelijkt de grootste fout aan de randen met die binnenin.</p>
<p><b>Probeer dit.</b> Wissel van gewicht. Verander daarna de graad of de functie. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    const FS = { exp: ['eˣ', Math.exp], sin: ['sin(3x)', x => Math.sin(3 * x)] };
    const qs = { leg: makeQuad('leg'), cheb: makeQuad('cheb') };
    {
      const { c, out } = DEMO.fig(root);
      let f1 = 'exp', w1 = 'leg', n1 = 4;
      const draw1 = () => {
        const q = qs[w1], st = stieltjes(q, n1 + 1), ls = lsOrtho(FS[f1][1], q, n1 + 1, st);
        const xs = linspace(-1, 1, 401), r = xs.map(x => { const v = evalOrtho(st, n1 + 1, x); let y = 0; for (let k = 0; k <= n1; k++) y += ls.a[k] * v[k]; return FS[f1][1](x) - y; });
        const est = xs.map(x => ls.a[n1 + 1] * evalOrtho(st, n1 + 1, x)[n1 + 1]);
        const J = LA.zeros(n1 + 1, n1 + 1);
        for (let k = 0; k <= n1; k++) { J[k][k] = st.alpha[k + 1]; if (k < n1) J[k][k + 1] = J[k + 1][k] = Math.sqrt(st.beta[k + 2]); }
        const z = LA.eigSym(J), Mr = Math.max(...r.map(Math.abs)), M = Mr * 1.15 || 1;
        const ends = Math.max(Math.abs(r[0]), Math.abs(r[400])), inner = Math.max(...r.slice(40, 361).map(Math.abs)), ratio = ends / inner, ok = w1 === 'cheb' && ratio < 1.15;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [-M, M], xlabel: 'x', height: 240, aria: 'residu en schatting',
          series: [{ pts: xs.map((x, i) => [x, r[i]]), color: 'var(--accent)', width: 2, label: 'rₙ(x)' },
            { pts: xs.map((x, i) => [x, est[i]]), color: 'var(--warm)', dash: '5 4', width: 1.8, label: 'aₙ₊₁ φₙ₊₁(x)' },
            { pts: z.map(x => [x, 0]), color: 'var(--hot)', marker: true, r: 3.5, noLine: true, label: 'nulpunten φₙ₊₁' }] })
          + DEMO.note(ok
            ? `Gevonden. Met het Chebyshev-gewicht is de fout aan de randen ${nl(ratio, 2)} keer die binnenin. De toppen zijn bijna even hoog, de grootste fout is ${fmt(Mr, 2, 'exp')}.`
            : `De fout aan de randen is ${nl(ratio, 2)} keer de grootste fout binnenin. De grootste fout is ${fmt(Mr, 2, 'exp')}.`, ok);
      };
      ui.select(c, 'f', Object.keys(FS).map(k => ({ v: k, t: FS[k][0] })), v => { f1 = v; draw1(); }, 'exp');
      const selW = ui.select(c, 'gewicht', [{ v: 'leg', t: 'w = 1' }, { v: 'cheb', t: 'Chebyshev' }], v => { w1 = v; draw1(); }, 'leg');
      ui.slider(c, { label: 'n', min: 1, max: 10, step: 1, value: 4, fmt: v => String(v) }, v => { n1 = v; draw1(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(selW, 'cheb'));
      draw1();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Het Chebyshev-gewicht \(1/\sqrt{1-x^2}\) laat de randen zwaar doorwegen. Daardoor krimpt de fout daar, en worden alle toppen ongeveer even hoog. In elk geval is het residu nul in minstens \(n+1\) punten, zoals Stelling 4.3.6 zegt. Die punten liggen vlak bij de nulpunten van \(\varphi_{n+1}\), want het residu lijkt sterk op \(a_{n+1}\varphi_{n+1}\). Bij \(e^x\) valt de schatting (4.24) bijna samen met het echte residu. Bij \(\sin(3x)\) zijn de even coëfficiënten nul. Voor even \(n\) is \(a_{n+1}\varphi_{n+1}\) dan een goede schatting, voor oneven \(n\) is \(a_{n+1}=0\) en zegt (4.24) niets.</p></div>`);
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
<p>De cursus stelt ook interpolerende veeltermen op van verschillende graden \(n\), voor \(e^x\) en voor de moeilijkere functie \(1/(1+6x^2)\). Telkens met twee stellen interpolatiepunten, een equidistant stel en de nulpunten van de Legendre-veelterm van graad \(n+1\). Figuren 4.4 en 4.5 van de cursus zetten de norm van het residu uit tegen de graad. De stippellijn hoort bij equidistante interpolatie, de volle lijn bij de Legendre-punten. Voor beide problemen is de niet-equidistante interpolatie duidelijk beter. De functie \(1/(1+6x^2)\) is een klassiek voorbeeld van een functie die je zeer moeilijk met een interpolerende veelterm door equidistante punten benadert. Volgens Figuur 4.5 neemt de fout daar zelfs toe bij stijgende graad. De demo toont hetzelfde.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, equidistant of in de Legendre-nulpunten interpoleren?</h2>
<p><b>De vraag.</b> Interpoleer \(f(x)=1/(1+6x^2)\) met graad \(n\) op \([-1,1]\), zoals in Figuren 4.4 en 4.5. Vanaf welke graad is de grootste fout bij interpolatie in de nulpunten van \(P_{n+1}\) kleiner dan \(10^{-3}\)? Wat doen equidistante punten dan?</p>
<p><b>Wat je ziet.</b> Boven de grootste fout voor elke graad, bij equidistante punten (rood), in de Legendre-nulpunten (blauw) en voor de kleinste-kwadratenbenadering (groen). De stippen horen bij de gekozen graad, de stippellijn staat op \(10^{-3}\). Onder de functie en de twee interpolanten.</p>
<p><b>Probeer dit.</b> Verhoog de graad en vergelijk de rode en de blauwe stip. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const runge6 = x => 1 / (1 + 6 * x * x), ql = qs.leg, stl = stieltjes(ql, 26);
      const eq = [], lg = [], lsq = [];
      for (let n = 1; n <= 24; n++) {
        eq.push([n, Math.max(maxErr(runge6, interp(linspace(-1, 1, n + 1), runge6)), 1e-17)]);
        lg.push([n, Math.max(maxErr(runge6, interp(legendreZeros(n + 1), runge6)), 1e-17)]);
        lsq.push([n, Math.max(maxErr(runge6, lsOrtho(runge6, ql, n, stl).y), 1e-17)]);
      }
      const xs = linspace(-1, 1, 301);
      const draw2 = n => {
        const pe = interp(linspace(-1, 1, n + 1), runge6), pl = interp(legendreZeros(n + 1), runge6);
        const el = lg[n - 1][1], ee = eq[n - 1][1], ok = el < 1e-3 && lg[n - 2][1] >= 1e-3;
        out.innerHTML = ui.plot({ x: [1, 24], y: [1e-5, 10], ylog: true, xticks: [1, 4, 8, 12, 16, 20, 24], xlabel: 'graad n', ylabel: 'max |f − p|', height: 220, aria: 'grootste fout per graad',
          series: [{ pts: eq, color: 'var(--hot)', marker: true, r: 2, label: 'equidistant' }, { pts: lg, color: 'var(--accent)', marker: true, r: 2, label: 'Legendre-nulpunten' },
            { pts: lsq, color: 'var(--ok)', dash: '3 3', width: 1.6, label: 'kleinste kwadraten' }, { pts: [[1, 1e-3], [24, 1e-3]], color: 'var(--muted)', dash: '2 3', width: 1 },
            { pts: [[n, ee]], noLine: true, marker: true, r: 6, color: 'var(--hot)' }, { pts: [[n, el]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })
          + ui.plot({ x: [-1, 1], y: [-1, 1.6], xlabel: 'x', height: 190, aria: 'functie en twee interpolanten',
            series: [{ pts: xs.map(x => [x, runge6(x)]), color: 'var(--ink)', width: 2, label: 'f' }, { pts: xs.map(x => [x, Math.max(-5, Math.min(5, pe(x)))]), color: 'var(--hot)', width: 1.8, label: 'equidistant' }, { pts: xs.map(x => [x, pl(x)]), color: 'var(--accent)', width: 1.8, label: 'Legendre' }] })
          + DEMO.note(ok
            ? `Gevonden. Bij graad ${n} is de fout in de Legendre-nulpunten ${fmt(el, 1, 'exp')}. Met equidistante punten is ze ${fmt(ee, 1, 'exp')}, en die daalt nooit onder 0.09.`
            : `Bij graad ${n} is de grootste fout ${fmt(ee, 1, 'exp')} met equidistante punten en ${fmt(el, 1, 'exp')} in de Legendre-nulpunten.${el < 1e-3 ? ' De grens ligt lager.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 2, max: 24, step: 1, value: 6, fmt: v => String(v) }, draw2);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 19));
      draw2(6);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf graad 19. In de Legendre-nulpunten daalt de fout gestaag en volgt ze de kleinste-kwadratenbenadering op de voet, zoals Voorbeeld 4.5 voorspelt. Met equidistante punten daalt de fout eerst wat, en vanaf ongeveer graad 8 groeit ze weer. Bij graad 24 is ze 0.75. Dat is het verschijnsel van Runge, de interpolant slingert wild aan de randen. De Legendre-nulpunten liggen naar de randen toe dichter bij elkaar, en houden de interpolant daar vast.</p></div>`);
    ui.quiz(root, { q: 'In hoeveel punten van (a, b) is de fout van de beste benadering van graad 3 van een continue f minstens nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'Volgens Stelling 4.3.6 zijn dat minstens n + 1 = 4 punten, omdat het residu loodrecht staat op alle veeltermen van graad ≤ 3.' });
  },
});
