/* =====================================================================
   Hoofdstuk 1 · stap 4: Discrete data, overfitting en regularisatie (§1.4.2–1.6)
   ===================================================================== */
lessons.push({
  id: 'h1-discreet', title: 'Meetdata: vereffenen, overfitting en regularisatie',
  lead: 'Bij ruizige meetpunten wil je niet door elk punt. De kunst is de juiste modelgrootte, of een strafterm die het model eenvoudig houdt.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Vaak is een functie enkel gegeven als tabel \((x_i,f_i)_{i=1}^N\): uit een numerieke berekening (dan nauwkeurig), of uit een experiment of een bemonsterd signaal (dan met meetfouten en ruis, Figuur 1.6). Je zou een interpolant van graad \(N-1\) door alle punten kunnen leggen. Er zijn goede redenen om dat <b>niet</b> te doen:</p>
<ul><li>De interpolant volgt de meetfouten en de ruis exact. Je wil juist een zacht verloop dat de ruis wegfiltert: <b>vereffenen</b> (curve fitting).</li>
<li>Ook zonder ruis zijn de gegevens vaak niet nauwkeurig genoeg (bv. 5 juiste cijfers) om een benadering van hoge graad te verantwoorden.</li>
<li>Je wil <b>comprimeren</b>: veel minder coëfficiënten dan gegevens.</li>
<li>Veeltermen van hoge graad opstellen en evalueren is numeriek gevaarlijk: afrondingsfouten planten zich sterk voort.</li></ul>
<p>Stukjes van lagere graad aan elkaar zetten (splines) of slechts enkele punten kiezen zijn alternatieven, maar het tweede laat informatie liggen. Liefst gebruik je alle punten, zoals in de <b>discrete kleinste-kwadratenbenadering</b>:</p>
$$\min\sum_{i=1}^{N}w_i\big(f_i-(a_0+a_1x_i+\dots+a_4x_i^4)\big)^2, \tag{1.17}$$
<p>met gewichten \(w_i\gt0\) om sommige punten belangrijker te maken. Het <b>discrete minimaxcriterium</b> minimaliseert in de plaats \(\max_i|f_i-y(x_i)|\); dat heeft enkel zin als de data nauwkeurig zijn.</p></div>`);
    add(root, B('voorbeeld', ': een rechte door vijf meetpunten', tex`<p><b>Gegeven.</b> \((0;\,1.1)\), \((1;\,1.9)\), \((2;\,3.2)\), \((3;\,4.0)\), \((4;\,5.1)\), model \(y=a+bx\), \(w_i=1\).</p>
<h4>1. Sommen</h4>
<p>\(\sum x_i=10\), \(\sum f_i=15.3\), \(\sum x_i^2=30\), \(\sum x_if_i=40.7\).</p>
<h4>2. Normaalstelsel</h4>
$$\begin{aligned}5a+10b&=15.3,\\10a+30b&=40.7.\end{aligned}$$
<p>Tweemaal de eerste aftrekken van de tweede: \(10b=10.1\), dus \(b=1.01\) en \(a=1.04\).</p>
<h4>3. Residu's</h4>
<p>\(f_i-y(x_i)\): \(0.06\), \(-0.15\), \(0.14\), \(-0.07\), \(0.02\). Hun som is nul, zoals altijd bij een model met constante term.</p>
<p><b>Besluit.</b> \(y=1.04+1.01\,x\) volgt de trend; het residu is van grootte-orde \(10^{-1}\). Een interpolant van graad 4 zou ook de schommelingen in de tweede decimaal exact volgen.</p>`));
    add(root, B('letop', '', tex`<p>In het addendum staan deze residu's met het omgekeerde teken (\(-0.06,\ 0.15,\dots\)): dat is \(y(x_i)-f_i\). Met de gebruikelijke definitie residu = data min model zijn de tekens zoals hierboven.</p>`));
    add(root, B('voorbeeld', ': rechte versus interpolerende parabool', tex`<p><b>Gegeven.</b> \((0;\,0.1)\), \((1;\,2.0)\), \((2;\,3.8)\).</p>
<h4>1. Kleinste-kwadratenrechte</h4>
<p>\(\sum x_i=3\), \(\sum f_i=5.9\), \(\sum x_i^2=5\), \(\sum x_if_i=9.6\):</p>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}5.9\\9.6\end{bmatrix}\ \Rightarrow\ b=1.85,\ a\approx0.1167.$$
<p>Residu's \(\approx-0.017,\ +0.033,\ -0.017\).</p>
<h4>2. Interpolerende parabool</h4>
<p>\(c_0=0.1\), \(c_1+c_2=1.9\), \(2c_1+4c_2=3.7\). Dus \(c_2=-0.05\), \(c_1=1.95\): residu nul in alle drie punten.</p>
<p><b>Besluit.</b> De rechte verdeelt de fout; de parabool verklaart de kleine afwijking van een rechte door een kromming. Bij drie bijna collineaire punten scheelt dat weinig, maar met meer punten en ruis is dit het begin van <b>overfitting</b>.</p>`));

    add(root, tex`<div class="prose"><h2>De beste benadering als optimalisatieprobleem</h2>
<p>Met data \((x_i,f_i)_{i=1}^N\) en basis \(\{\varphi_k\}_{k=1}^n\) zoek je</p>
$$\arg\min_{a_1,\dots,a_n}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|, \tag{1.18}$$
<p>met \(f=(f_i)_i\) en \(\varphi_k=(\varphi_k(x_i))_i\in\mathbb{R}^N\). Welke norm, hangt af van het doel; hoofdstuk 3 behandelt dat abstract.</p>
<h2>Hoeveel parameters?</h2>
<p>De kwaliteit hangt af van de basis, van het aantal coëfficiënten \(n\) tegenover het aantal punten \(N\), en van de ruis. Voorbeeld (Figuur 1.7): de onbekende functie is \(f(x)=\sin(2\pi x)\) op \([0,1]\), gemeten in \(x_i=i/10\), \(i=0,\dots,10\), met normaal verdeelde ruis met standaardafwijking \(0.2\).</p>
<ul><li><b>Graad 10</b> (11 punten): de benadering interpoleert de data. Ze reconstrueert de meetpunten perfect, maar zegt niets bruikbaars over de functie ertussen: <b>overfitting</b>.</li>
<li><b>Graad 1</b>: zeer glad, maar gooit samen met de ruis ook het signaal weg: <b>oversmoothing</b>.</li>
<li><b>Graad 5</b>: een goed evenwicht.</li></ul></div>`);
    add(root, B('letop', '', tex`<p>De cursus schrijft \(\Delta x=10^{-1}\) en \(i=0,\dots,100\). Dat zou 101 punten op \([0,10]\) geven. Bedoeld is \(i=0,\dots,10\): elf punten op \([0,1]\), zoals in de figuur en in "met 11 meetpunten is de beste benadering ook een interpolerende veelterm".</p>`));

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

    add(root, B('voorbeeld', ': oversmoothing en overfitting op drie punten', tex`<p><b>Gegeven.</b> \((0;\,0.05)\), \((1;\,1.10)\), \((2;\,-0.05)\): ruwweg een piek rond \(x=1\).</p>
<h4>1. Graad 0</h4>
<p>\(a=\tfrac{1.10}{3}\approx0.367\): de piek is volledig weg (oversmoothing).</p>
<h4>2. Graad 1</h4>
<p>\(3a+3b=1.10\) en \(3a+5b=1.00\) geven \(b=-0.05\), \(a\approx0.417\). Een licht dalende rechte, die de piek mist.</p>
<h4>3. Graad 2 (interpolant)</h4>
<p>\(c_0=0.05\), \(c_1+c_2=1.05\), \(2c_1+4c_2=-0.10\). Dus \(c_2=-1.10\), \(c_1=2.15\):</p>
$$y_2(x)=0.05+2.15\,x-1.10\,x^2.$$
<p>Hij gaat exact door de drie punten, ook door de ruis erop; met drie punten kan je niet uitmaken welk deel van de piek ruis is.</p>
<p><b>Besluit.</b> Te lage graad gooit signaal weg; graad \(N-1\) reproduceert de ruis. Het compromis vraagt meer punten dan parameters.</p>`));

    add(root, tex`<div class="prose"><h2>Regularisatie</h2>
<p>De echte functie is in de praktijk onbekend, dus je weet niet zomaar of je overfit of oversmooth. Je wil het model "zo eenvoudig mogelijk, maar niet eenvoudiger". Eenvoudige modellen zijn ook beter te interpreteren. Toch wil je soms evenveel parameters als meetpunten toelaten, en bij neurale netwerken zijn er zelfs <b>meer</b> parameters dan punten. Dan reproduceren veel parametercombinaties de data exact, en is "de" beste benadering niet eens goed gedefinieerd: een <b>slecht gesteld probleem</b>.</p>
<p><b>Regularisatie</b> zoekt een evenwicht tussen de data benaderen en de complexiteit van het model:</p>
$$\arg\min_{a}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|_\alpha+\|a\|_\beta, \tag{1.19}$$
<p>met \(a=(a_k)_k\) en twee (mogelijk verschillende) normen. Dit komt terug in hoofdstuk 7 en 10.</p></div>`);
    add(root, B('voorbeeld', ': één coëfficiënt met en zonder straf', tex`<p><b>Gegeven.</b> Minimaliseer \((c-2)^2+\lambda c^2\): een datafout plus een straf op de grootte van \(c\).</p>
<h4>Uitwerking</h4>
<p>Afleiden: \(2(c-2)+2\lambda c=0\), dus</p>
$$c^*=\frac2{1+\lambda}.$$
<p>\(\lambda=0\): \(c^*=2\) (gewone kleinste kwadraten). \(\lambda=1\): \(c^*=1\). \(\lambda\to\infty\): \(c^*\to0\).</p>
<p><b>Besluit.</b> De strafterm trekt de coëfficiënt naar nul. \(\lambda\) regelt het evenwicht tussen datafit en eenvoud.</p>`));

    add(root, B('samenvatting', ': de vier componenten van elk benaderingsprobleem', tex`<ul><li><b>Een te benaderen functie</b>: continu, een discreet signaal, een beeld. Vaak is de "ware" functie zelf onbekend (beeldrestauratie, meetfouten opsporen).</li>
<li><b>Een klasse van benaderende functies</b>: gekozen om de eenvoud (veeltermen), de fysica (exponentiëlen, sinussen), de numeriek (orthogonale functies) of compactheid (wavelets).</li>
<li><b>Een benaderingscriterium</b>: reeksontwikkeling, interpolatie, kleinste kwadraten, minimax, … afhankelijk van wat je met de benadering wil doen.</li>
<li><b>Een benaderingsalgoritme</b>: hoe je de beste kandidaat effectief berekent, meestal als computerprogramma.</li></ul>`));
    ui.quiz(root, { q: 'Je past veeltermen van stijgende graad aan 11 ruizige punten aan. Wat gebeurt er met de fout op die 11 punten?',
      opts: ['Ze daalt (of blijft gelijk) bij elke hogere graad, tot nul bij graad 10.', 'Ze daalt eerst en stijgt dan weer.', 'Ze blijft ongeveer gelijk.'], correct: 0,
      why: 'Een hogere graad bevat alle lagere graden, dus de beste fout kan niet stijgen. Bij graad 10 interpoleer je: fout nul. Het is de fout tegenover de <em>echte</em> functie (of op nieuwe metingen) die eerst daalt en dan weer stijgt.' });
  },
  kern: [
    tex`Bij ruizige of onnauwkeurige data <b>vereffen</b> je in plaats van te interpoleren: minder parameters dan punten, de ruis wordt weggefilterd, en je comprimeert.`,
    tex`Discrete kleinste kwadraten (1.17): \(\min\sum_iw_i(f_i-y(x_i))^2\). Discreet minimax: \(\min\max_i|f_i-y(x_i)|\).`,
    tex`Algemeen (1.18): \(\arg\min_a\|f-\sum_ka_k\varphi_k\|\) voor een gekozen norm.`,
    tex`<b>Overfitting</b>: te veel parameters, het model volgt de ruis. <b>Oversmoothing</b>: te weinig, het model gooit signaal weg. De fout op de data daalt altijd met de modelgrootte; de fout tegenover de echte functie niet.`,
    tex`<b>Regularisatie</b> (1.19): datafout plus een straf op de coëfficiënten. Bv. \(\min(c-2)^2+\lambda c^2\) geeft \(c^*=2/(1+\lambda)\).`,
    tex`Elk benaderingsprobleem heeft vier componenten: functie, klasse, criterium, algoritme.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de kleinste-kwadratenrechte door \((0;\,1)\), \((1;\,2)\), \((2;\,2)\), \((3;\,4)\) en de residu's.</p>`,
      a: tex`<p>\(\sum x=6\), \(\sum f=9\), \(\sum x^2=14\), \(\sum xf=0+2+4+12=18\).</p>
<p>\(4a+6b=9\) en \(6a+14b=18\). Vermenigvuldig de eerste met \(1.5\): \(6a+9b=13.5\), aftrekken: \(5b=4.5\), \(b=0.9\), \(a=(9-5.4)/4=0.9\).</p>
<p>\(y=0.9+0.9x\): voorspellingen \(0.9,\ 1.8,\ 2.7,\ 3.6\); residu's \(0.1,\ 0.2,\ -0.7,\ 0.4\) (som nul).</p>` },
    { t: 'reken', q: tex`<p>Minimaliseer \((c-3)^2+(c-1)^2+\lambda c^2\). Voor welke \(\lambda\) is \(c^*=1\)?</p>`,
      a: tex`<p>Afleiden: \(2(c-3)+2(c-1)+2\lambda c=0\), dus \(c^*=\dfrac{4}{2+\lambda}\). Zonder straf is dat \(2\) (het gemiddelde). \(c^*=1\) als \(2+\lambda=4\), dus \(\lambda=2\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is de fout op de trainingsdata geen goede maat om de graad te kiezen? Wat zou je in de plaats doen?</p>`,
      a: tex`<p>Die fout daalt altijd met de graad en wordt nul bij interpolatie, dus ze kiest altijd het grootste model (overfitting). Beter: houd een deel van de metingen apart en kies de graad met de kleinste fout op die <b>validatiedata</b> (kruisvalidatie), of gebruik regularisatie met een goed gekozen \(\lambda\) (hoofdstuk 7).</p>` },
    { t: 'examen', q: tex`<p>Geef vier redenen om ruizige meetdata niet te interpoleren met een veelterm van graad \(N-1\).</p>`,
      a: tex`<ol><li>De interpolant volgt de ruis en meetfouten exact, terwijl je het zachte verloop zoekt.</li>
<li>De data zijn niet nauwkeurig genoeg om zo'n hoge graad te verantwoorden.</li>
<li>Je wil comprimeren: veel minder coëfficiënten dan punten.</li>
<li>Veeltermen van hoge graad zijn numeriek instabiel (sterke voortplanting van afrondingsfouten) en schommelen tussen de punten (Runge).</li></ol>` },
  ],
});
