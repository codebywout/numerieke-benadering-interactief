/* =====================================================================
   Hoofdstuk 1 · stap 4: Discrete data, overfitting en regularisatie (§1.4.2–1.6)
   ===================================================================== */
lessons.push({
  id: 'h1-discreet', title: 'Meetdata, overfitting en regularisatie',
  lead: 'Leg je bij ruizige meetpunten best een kromme door elk punt? Nee. Je zoekt een benadering met minder parameters dan punten, of je straft een te ingewikkeld model af. Dat laatste heet regularisatie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Meetdata bevatten ruis. Een kromme die door elk meetpunt gaat, volgt ook die ruis. Ze zegt dan weinig over de functie die je eigenlijk zoekt. Een te eenvoudige kromme gooit samen met de ruis ook het signaal weg. Je zoekt een evenwicht tussen die twee.</p>
<p>Het vinden van de beste benadering is altijd een optimalisatieprobleem. Je minimaliseert de afstand tussen data en model. Wil je het model eenvoudig houden, dan tel je er een straf bij op voor de grootte van de coëfficiënten.</p>

<h2>Benaderen van een discrete functie</h2>
<p>In veel praktische problemen krijg je een functie als tabel, met abscissen \(x_1,\ldots,x_N\) en bijbehorende ordinaten \(f_1,\ldots,f_N\). Zo'n tabel kan uit de numerieke evaluatie van een continue functie komen. Misschien is die functie maar impliciet gegeven, bijvoorbeeld als oplossing van een differentiaalvergelijking. De waarden komen dan uit een numerieke methode en zijn vrij nauwkeurig.</p>
<p>De tabel kan ook komen uit een experimenteel opgemeten kromme of uit een bemonsterd analoog signaal. Dan zijn er meetfouten en kan het signaal verstoord zijn door ruis. Figuur 1.6 van de cursus toont zo'n signaal, hieronder nagebootst.</p>
<figure class="fig-plot h1-fig16"></figure>
<p>Met \(N\) punten zou je een interpolerende veelterm van graad \(N-1\) door alle punten kunnen leggen. Er zijn goede redenen om dat niet te doen en liever een benadering van lagere graad te nemen.</p>
<ul><li>De interpolant volgt de meetfouten en de toevallige schommelingen van de ruis exact. Dat kan niet de bedoeling zijn. Meestal wil je een benadering met een zacht verloop, zodat meetfouten en ruis weggefilterd worden. Dat heet <b>vereffenen van krommen</b>, in het Engels <em>curve fitting</em>.</li>
<li>Ook zonder grove meetfouten en met verwaarloosbare ruis zijn de gegevens wellicht niet nauwkeurig genoeg voor een interpolant van hoge graad. Zijn ze bijvoorbeeld gegeven tot op 5 juiste cijfers, dan heeft een nauwkeurigere benadering geen zin.</li>
<li>Vaak wil je de gegevens reduceren of comprimeren. Je wil een grote tabel benaderen met een functie met een zeer compact voorschrift. Het aantal coëfficiënten moet dan veel kleiner zijn dan het aantal gegevens.</li>
<li>Veeltermen van zeer hoge graad opstellen en evalueren geeft vaak numerieke problemen. Door de eindige getallenvoorstelling planten afrondingsfouten zich sterk voort. Het eindresultaat heeft dan maar een paar juiste beduidende cijfers.</li></ul>
<p>Wil je toch interpoleren in een grote, nauwkeurige tabel, dan zijn er twee mogelijkheden. Je kan het interval opdelen in kleinere stukken en op elk stuk met een lage graad interpoleren. Dan moet je verschillende veeltermen opstellen en bewaren, en ze goed aan elkaar koppelen. Of je kiest maar een paar punten uit de tabel. Dan laat je informatie ongebruikt, en het is niet duidelijk welke punten je best kiest.</p>
<p>Liefst gebruik je alle punten. Dat doet de <b>discrete kleinste-kwadratenbenadering</b>. Het criterium lijkt op (1.13), maar de integraal wordt een som over alle meetpunten.</p>
$$\begin{aligned}\text{minimaliseer}\quad\sum_{i=1}^{N}w_i\bigl(f_i-{}&(a_0+a_1x_i+a_2x_i^2\\&+a_3x_i^3+a_4x_i^4)\bigr)^2\end{aligned} \tag{1.17}$$
<p>De gewichtsfunctie is nu een rij van \(N\) getallen \(w_i\). Daarmee geef je sommige koppels \((x_i,f_i)\) meer belang dan andere. De rode kromme in de figuur hierboven is de vierdegraadsbenadering met (1.17) en \(w_i=1\), zoals rechts in Figuur 1.6 van de cursus.</p>
<p>Zijn de gegevens nauwkeurig genoeg, dan kan je ook de discrete versie van (1.12) nemen. Bij het <b>discrete minimaxcriterium</b> zoek je onder alle veeltermen van een bepaalde graad of lager de veelterm die</p>
$$\max_{i=1,\ldots,N}\bigl|f_i-(a_0+a_1x_i+a_2x_i^2+a_3x_i^3+a_4x_i^4)\bigr|$$
<p>minimaal maakt. Ook dat is een minimalisatieprobleem.</p>

<h2>Een klein rekenvoorbeeld</h2>
<p>Neem de vijf punten \((0,\,1.1)\), \((1,\,1.9)\), \((2,\,3.2)\), \((3,\,4.0)\) en \((4,\,5.1)\). We zoeken de rechte \(y=a+bx\) die het best past, met alle gewichten \(w_i=1\). Afleiden van (1.17) naar \(a\) en naar \(b\) en gelijkstellen aan nul geeft het normaalstelsel uit hoofdstuk 2.</p>
$$\begin{aligned}a\,n+b\textstyle\sum x_i&=\textstyle\sum f_i\\[2pt]a\textstyle\sum x_i+b\textstyle\sum x_i^2&=\textstyle\sum x_if_i\end{aligned}$$
<p>Hier is \(n=5\). De sommen zijn</p>
$$\begin{aligned}\textstyle\sum x_i&=10,&\textstyle\sum f_i&=15.3,\\\textstyle\sum x_i^2&=30,&\textstyle\sum x_if_i&=40.7.\end{aligned}$$
<p>Het stelsel wordt dus</p>
$$\begin{aligned}5a+10b&=15.3\\10a+30b&=40.7\end{aligned}$$
<p>Trek de eerste vergelijking twee keer af van de tweede. Dan blijft \(10b=10.1\) over, dus \(b=1.01\). Invullen in de eerste vergelijking geeft</p>
$$a=\frac{15.3-10\cdot1.01}{5}=1.04.$$
<p>De beste rechte is \(y=1.04+1.01x\). De tabel toont de residu's \(r_i=f_i-y(x_i)\).</p>
<div class="scroll-x"><table class="data" aria-label="residu's van de beste rechte" style="margin:8px 0">
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(x_i\)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(f_i\)</th><td>1.1</td><td>1.9</td><td>3.2</td><td>4.0</td><td>5.1</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(y(x_i)\)</th><td>1.04</td><td>2.05</td><td>3.06</td><td>4.07</td><td>5.08</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(r_i\)</th><td>0.06</td><td>−0.15</td><td>0.14</td><td>−0.07</td><td>0.02</td></tr>
</table></div>
<p>De som van de residu's is nul. Dat geldt altijd bij een model met een constante term, want de eerste vergelijking zegt net \(\sum(f_i-a-bx_i)=0\). De rechte volgt de trend. De kleine schommelingen rond die trend laat ze liggen.</p>
<h2>De beste benadering als optimalisatieprobleem</h2>
<p>De beste benadering vinden is dus een optimalisatieprobleem. Zoek binnen de verzameling mogelijke functies diegene die de norm van het verschil tussen de data en de benaderende functiewaarden minimaal maakt. Noteer de data als \((x_i,f_i)_{i=1}^{N}\) en de basis als \(\{\varphi_k(x)\}_{k=1}^{n}\). Dan zoek je de coëfficiënten \(\{a_k\}_{k=1}^{n}\) die voldoen aan</p>
$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|, \tag{1.18}$$
<p>met \(f=(f_i)_{i=1}^{N}\) en \(\varphi_k=(\varphi_k(x_i))_{i=1}^{N}\in\mathbb{R}^N\). De norm ligt in (1.18) nog niet vast. Er bestaan veel normen, en welke je kiest hangt sterk af van het doel. Hoofdstuk 3 behandelt zulke problemen abstract, samen met de eigenschappen die een norm moet hebben.</p>

<h2>Dimensionaliteit van data en van model</h2>
<p>Hoe goed de beste benadering is, hangt ook af van de gekozen basisfuncties en van de dimensie van de benaderingsruimte. Dat is het aantal coëfficiënten \(n\). Het telt in verhouding tot de hoeveelheid data, het aantal punten \(N\), en tot de ruis op de data.</p>
<p>Een voorbeeld maakt dat concreet. Je zoekt de functie \(f(x)=\sin(2\pi x)\) op \([0,1]\). Je hebt metingen in de punten \(x_i=i\Delta x\) met \(\Delta x=10^{-1}\). Elke meting heeft een meetfout. De data zijn dus \(f_i=f(x_i)+\xi_i\), waarbij \(\xi_i\) onafhankelijke, normaal verdeelde ruis is met gemiddelde \(0\) en standaardafwijking \(0.2\). De cursus schrijft \(i=0,\ldots,100\), maar bedoeld is \(i=0,\ldots,10\). Dat zijn elf punten op \([0,1]\), zoals in Figuur 1.7 van de cursus.</p>
<p>Je wil eigenlijk \(f(x)=\sin(2\pi x)\) terugvinden, want die functie genereerde de data. Alleen weet je niet welke functie het is, of zelfs welk soort functie. Kies je voor een veeltermbenadering, dan moet je zelf een graad kiezen. Er zijn twee uitersten.</p>
<ul><li>Je kiest een zeer hoge graad, bijvoorbeeld graad 10. Dan reconstrueer je de data perfect. Met elf meetpunten is de beste benadering ook de interpolerende veelterm door de punten. Helaas zegt die niets nuttigs over de functie tussen de meetpunten. De onderliggende functie verloopt veel zachter dan de interpolant. Dat probleem heet <b>overfitting</b>.</li>
<li>Een lagere graad verwijdert ruis en maakt de benadering glad. Dat heet <b>smoothing</b>. Je kan daar ook te ver in gaan. Met een rechte gooi je naast de ruis ook veel informatie over de functie weg. Dat heet <b>oversmoothing</b>.</li></ul>
<p>Vind je een goed evenwicht, dan krijg je een goede benadering. De cursus noemt graad 5. Hoe goed de beste benadering is, hangt dus af van de hoeveelheid data, de ruis erop en de functies waarmee je benadert. In de demo probeer je het zelf.</p></div>`);
    {
      const fig = root.querySelector('.h1-fig16');
      const r = rng(16), xs = linspace(0, 1, 60), sig = x => Math.sin(2 * Math.PI * x) * Math.exp(-x) + 0.5 * x;
      const ys = xs.map(x => sig(x) + 0.35 * gauss(r)), p4 = polyfit(xs, ys, 4), fine = linspace(0, 1, 201);
      fig.innerHTML = ui.plot({ x: [0, 1], y: [-1.5, 2], xlabel: 'x', ylabel: 'f', height: 230, aria: 'ruizig signaal en vierdegraadsbenadering', series: [
        { pts: xs.map((x, i) => [x, ys[i]]), color: 'var(--accent)', width: 1.2, marker: true, r: 2, label: 'meetpunten' },
        { pts: fine.map(x => [x, p4(x)]), color: 'var(--hot)', width: 2.4, label: 'kleinste kwadraten, graad 4' }] })
        + '<figcaption>Zoals Figuur 1.6. Een sterk door ruis verstoord signaal van 60 punten, en de vierdegraadsbenadering volgens (1.17) met alle gewichten 1.</figcaption>';
    }

    // ---- demo: Figuur 1.7 ----
    add(root, tex`<div class="prose"><h2>Demo, overfitting en oversmoothing</h2>
<p><b>De vraag.</b> Elf ruizige metingen van \(\sin(2\pi x)\), zoals in Figuur 1.7. Welke graad geeft de kleinste-kwadratenveelterm die het dichtst bij de echte functie \(\sin(2\pi x)\) ligt?</p>
<p><b>Wat je ziet.</b> Links de metingen (blauw), de echte functie (groene streepjes) en de benadering (oranje). Rechts twee fouten voor elke graad van 0 tot 10. De blauwe is de fout op de metingen, de groene de fout tegenover \(\sin(2\pi x)\). Beide zijn de wortel uit het gemiddelde kwadraat. De stippen horen bij de gekozen graad.</p>
<p><b>Probeer dit.</b> Zoek de laagste groene stip. Zet daarna de graad op 10 en kies een kleine strafterm \(\lambda\) zoals in (1.19). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let deg = 5, lam = 0;
      const fTrue = x => Math.sin(2 * Math.PI * x), xs = linspace(0, 1, 11), fine = linspace(0, 1, 301);
      const ys = (() => { const r = rng(1 * 97 + 5); return xs.map(x => fTrue(x) + 0.2 * gauss(r)); })();
      // ridge: [A; sqrt(lam) I] a ≈ [y; 0], met de geschaalde variabele t = 2x - 1 (beter geconditioneerd)
      const fit = (d, l) => {
        const t = x => 2 * x - 1, rows = xs.map(x => Array.from({ length: d + 1 }, (_, k) => t(x) ** k)), rhs = ys.slice();
        if (l > 0) for (let k = 0; k <= d; k++) { rows.push(Array.from({ length: d + 1 }, (_, j) => (j === k ? Math.sqrt(l) : 0))); rhs.push(0); }
        const a = LA.lstsq(rows, rhs); return x => polyval(a, t(x));
      };
      const errs = y => [Math.sqrt(xs.reduce((s, x, i) => s + (ys[i] - y(x)) ** 2, 0) / xs.length), Math.sqrt(fine.reduce((s, x) => s + (fTrue(x) - y(x)) ** 2, 0) / fine.length)];
      const draw = () => {
        const E = Array.from({ length: 11 }, (_, d) => errs(fit(d, lam)));
        const y = fit(deg, lam), [train, tru] = E[deg];
        const best = E.reduce((bi, e, i) => (e[1] < E[bi][1] ? i : bi), 0), ok = deg === best;
        const kind = tru <= E[best][1] * 1.4 ? 'een redelijk evenwicht, maar niet de beste graad' : train < 0.5 * tru ? 'overfitting, de benadering volgt de ruis' : 'oversmoothing, het signaal is weg';
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [-2, 2], xlabel: 'x', ylabel: 'y', height: 240, aria: 'metingen en benadering', series: [
          { pts: fine.map(x => [x, fTrue(x)]), color: 'var(--ok)', dash: '5 4', label: 'sin(2πx), onbekend' },
          { pts: fine.map(x => [x, Math.max(-3, Math.min(3, y(x)))]), color: 'var(--warm)', width: 2.2, label: `graad ${deg}` },
          { pts: xs.map((x, i) => [x, ys[i]]), noLine: true, marker: true, color: 'var(--accent)', label: 'metingen' }] })}</div><div>${ui.plot({ x: [0, 10], y: [0, 0.8], xticks: [0, 2, 4, 6, 8, 10], xlabel: 'graad', ylabel: 'fout', height: 240, aria: 'fouten per graad', series: [
          { pts: E.map((e, d) => [d, e[0]]), color: 'var(--accent)', marker: true, r: 2.5, label: 'op de metingen' },
          { pts: E.map((e, d) => [d, Math.min(0.8, e[1])]), color: 'var(--ok)', marker: true, r: 2.5, label: 'tegenover sin(2πx)' },
          { pts: [[deg, train]], noLine: true, marker: true, r: 6, color: 'var(--accent)' },
          { pts: [[deg, Math.min(0.8, tru)]], noLine: true, marker: true, r: 6, color: 'var(--ok)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Graad ${deg} ligt het dichtst bij sin(2πx), met fout ${nl(tru, 3)}. ${lam ? '' : 'Hogere graden volgen de metingen beter, maar de functie slechter.'}`
            : `Graad ${deg}${lam ? ` met λ = ${lam}` : ''}. Fout op de metingen ${nl(train, 3)}, tegenover sin(2πx) ${nl(tru, 3)}. Dat is ${kind}.`, ok);
      };
      const sl = ui.slider(c, { label: 'graad', min: 0, max: 10, step: 1, value: 5, fmt: v => String(v) }, v => { deg = v; draw(); });
      ui.select(c, 'λ', ['0', '0.0001', '0.001', '0.01'].map(v => ({ v, t: v })), v => { lam = +v; draw(); }, '0');
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 3));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij deze metingen is graad 3 de beste keuze. De fout op de metingen daalt altijd als de graad stijgt, en bij graad 10 is ze nul, want dan interpoleer je. De fout tegenover de echte functie daalt eerst en stijgt dan weer. Graad 0 en 1 gooien het signaal weg. Dat is oversmoothing. Graad 10 volgt elke meetfout en schommelt tussen de punten. Dat is overfitting. Met een andere steekproef van de ruis kan de beste graad iets verschuiven, de cursus noemt graad 5. Het patroon blijft hetzelfde. Zet je de graad op 10 en kies je \(\lambda=0.0001\), dan halveert de fout tegenover \(\sin(2\pi x)\). De strafterm houdt de coëfficiënten klein en temt zo de schommelingen. Dat is regularisatie, verderop in deze les en in hoofdstuk 7. In de praktijk ken je de echte functie niet. Je ziet dan enkel de blauwe curve, en die zegt niets over overfitting.</p></div>`);


    add(root, tex`<div class="prose"><h2>Het belang van regularisatie</h2>
<p>In de praktijk ken je de functie niet die de data genereerde. Het is dus niet eenvoudig om na te gaan of je overfit of oversmooth. Je wil het model zo eenvoudig mogelijk houden, maar niet eenvoudiger dan nodig. In het voorbeeld wil je de graad zo laag mogelijk, maar niet lager. Een benadering van lage graad is bovendien makkelijker te interpreteren. Je voelt de fysische betekenis van een eerste afgeleide makkelijker aan dan die van een vijfde afgeleide.</p>
<p>Tegelijk wil je soms functies zo benaderen dat het aantal parameters in de buurt komt van het aantal meetpunten. Dat mag, zolang de benadering niet overfit en niet hevig gaat schommelen tussen de punten. Bij neurale netwerken is het nog erger. Daar is het aantal parameters vaak veel groter dan het aantal datapunten. Dan is een beste benadering zelfs niet goed gedefinieerd. Misschien reproduceren veel parametercombinaties de data exact, terwijl maar weinig ervan iets zinnigs zeggen over de functie tussen de datapunten.</p>
<p>Al die problemen heten <b>slecht gestelde problemen</b>. Je pakt ze aan met <b>regularisatie</b>. De klassieke technieken zoeken een evenwicht tussen het benaderen van de data aan de ene kant en de complexiteit van het model aan de andere kant. Het optimalisatieprobleem heeft dan vaak de vorm</p>
$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|_\alpha+\|a\|_\beta. \tag{1.19}$$
<p>Hier is \(a=(a_k)_{k=1}^{n}\) de vector van onbekende coëfficiënten. De indices \(\alpha\) en \(\beta\) geven aan dat de twee normen niet noodzakelijk dezelfde zijn. De tweede term is groot als de coëfficiënten groot zijn. Hij trekt de oplossing dus naar een eenvoudiger model. Regularisatie komt terug in hoofdstuk 7 en 10.</p>
<p>Een klein voorbeeld toont het effect. Minimaliseer \((c-2)^2+\lambda c^2\), een datafout plus een straf op de grootte van \(c\). Afleiden geeft \(2(c-2)+2\lambda c=0\), dus \(c^*=2/(1+\lambda)\). Zonder straf is \(c^*=2\). Met \(\lambda=1\) is \(c^*=1\). Hoe groter \(\lambda\), hoe dichter \(c^*\) bij nul. De parameter \(\lambda\) regelt het evenwicht tussen de data volgen en het model eenvoudig houden.</p>

<h2>Besluit</h2>
<p>Een benaderingsprobleem heeft altijd vier componenten.</p>
<ul><li><b>Een te benaderen functie.</b> Het begrip functie is hier heel ruim. Het kan een klassieke continue functie zijn, maar ook een discreet signaal of een tweedimensionaal beeld, zoals een ingescande foto of document. Vaak ken je de "ware" functie, die je echt wil benaderen, zelfs niet. Dat is zo bij beeldrestauratie en bij methodes om meetfouten op te sporen en te verwijderen.</li>
<li><b>Een klasse van benaderingsfuncties</b>, waaruit je een goede benadering selecteert. Je kiest de klasse om de eenvoud van verwerking en manipulatie, zoals bij veeltermen. Of om fysische redenen, zoals bij trigonometrische of exponentiële functies. Of om numerieke redenen, zoals bij orthogonale functies. Bij de compressie van beelden en signalen kies je de voorstelling die zo compact mogelijk is, bijvoorbeeld wavelets.</li>
<li><b>Een benaderingscriterium</b>, dat zegt welke kandidaat uit de klasse de meest geschikte is. Of je kiest voor een reeksontwikkeling, een interpolant, een kleinste-kwadraten- of minimaxbenadering, of nog iets anders, hangt af van de eisen aan de benadering. Ook wat je er uiteindelijk mee wil doen speelt mee, en hoeveel moeite je wil steken in het opstellen ervan.</li>
<li><b>Een benaderingsalgoritme</b>, dat zegt hoe je de beste kandidaat volgens het criterium vindt. De implementatie is meestal een computerprogramma dat de benadering numeriek of symbolisch berekent.</li></ul>
<p>De rest van de cursus gaat dieper in op al die aspecten.</p></div>`);
    ui.quiz(root, { q: 'Je past veeltermen van stijgende graad aan 11 ruizige punten aan. Wat gebeurt er met de fout op die 11 punten?',
      opts: ['Ze daalt of blijft gelijk bij elke hogere graad, tot nul bij graad 10.', 'Ze daalt eerst en stijgt dan weer.', 'Ze blijft ongeveer gelijk.'], correct: 0,
      why: 'Een hogere graad bevat alle lagere graden, dus de beste fout kan niet stijgen. Bij graad 10 interpoleer je, en is de fout nul. Het is de fout tegenover de <em>echte</em> functie, of op nieuwe metingen, die eerst daalt en dan weer stijgt.' });
  },
});
