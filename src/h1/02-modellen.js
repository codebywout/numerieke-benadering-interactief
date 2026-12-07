/* =====================================================================
   Hoofdstuk 1 · stap 2: Van data naar model (§1.3)
   ===================================================================== */
lessons.push({
  id: 'h1-modellen', title: 'Van data naar model: lineair en niet-lineair',
  lead: 'Een benadering is een combinatie van basisfuncties. De keuze van die basis komt uit de vorm van de data, de fysica of de numeriek.',
  build(root) {
    add(root, tex`<div class="prose">
<p>We zien data als een <b>steekproef</b> van een onderliggende, meestal ongekende functie. Twee principes:</p>
<ol><li>Gebruik kennis van het probleem (de aard van de data en de structuur die je zoekt) om te kiezen welk soort functie je zoekt.</li>
<li>De functies leggen een (meestal laagdimensionale) structuur bloot. Er zijn twee afbeeldingen: <b>compressie</b> van de hoogdimensionale data naar een laagdimensionale voorstelling, en <b>reconstructie</b> terug.</li></ol>
<h2>Vectoren benaderen (hoofdstuk 2)</h2>
<p>Twee problemen met dezelfde wiskunde:</p>
<ul><li>een gemeten signaal \(b\in\mathbb{R}^m\) en enkele vooropgestelde signalen \(a_1,\dots,a_n\): in welke mate zitten die in \(b\)?</li>
<li>de filmscores \(b\in\mathbb{R}^m\) van één persoon en de scores \(a_1,\dots,a_n\) van referentiepersonen: hoe is die persoon "samengesteld" uit de referenties?</li></ul>
<p>Beide keren zoek je de beste benadering van \(b\) in de deelruimte \(D=\langle a_1,\dots,a_n\rangle\), met \(m\gt n\):</p>
$$b\approx\sum_{i=1}^{n}x_i\,a_i.$$
<p>De vector \(x\in\mathbb{R}^n\) is de laagdimensionale voorstelling van de hoogdimensionale \(b\).</p></div>`);
    add(root, B('voorbeeld', ': beste combinatie van twee referentievectoren', tex`<p><b>Gegeven.</b> \(b=[3\ \ 1\ \ 2]^T\), \(a_1=[1\ \ 0\ \ 1]^T\), \(a_2=[0\ \ 1\ \ 0]^T\), Euclidische norm.</p>
<h4>1. Normaalstelsel</h4>
<p>Met \(A=[a_1\ a_2]\):</p>
$$A^TA=\begin{bmatrix}2&0\\0&1\end{bmatrix},\qquad A^Tb=\begin{bmatrix}5\\1\end{bmatrix}.$$
<p>Dus \(2x_1=5\) en \(x_2=1\): \(x=[\tfrac52\ \ 1]^T\).</p>
<h4>2. Benadering en residu</h4>
<p>\(\hat b=\tfrac52a_1+a_2=[\tfrac52\ \ 1\ \ \tfrac52]^T\), residu \(b-\hat b=[\tfrac12\ \ 0\ \ {-\tfrac12}]^T\).</p>
<h4>3. Controle</h4>
<p>\((b-\hat b)^Ta_1=\tfrac12-\tfrac12=0\) en \((b-\hat b)^Ta_2=0\): het residu staat loodrecht op \(D\).</p>
<p><b>Besluit.</b> De beste benadering is de orthogonale projectie op \(D\). Dat werkt hoofdstuk 2 uit.</p>`));

    add(root, tex`<div class="prose"><h2>Functies lineair benaderen</h2>
<p>Een gegeven functie \(f(x)\) benader je vaak met een eindig aantal lineair onafhankelijke <b>basisfuncties</b> \(\varphi_k\):</p>
$$y_n(x)=\sum_{k=0}^{n}a_k\varphi_k(x). \tag{1.1}$$
<p>"Lineair" betekent: lineair in de onbekende coëfficiënten \(a_k\). Welke basis kies je? Drie soorten redenen:</p>
<h3>1. De vorm van de kromme</h3>
<ul><li>Veeltermen, \(\varphi_k(x)=x^k\) (hoofdstuk 4).</li>
<li>Periodieke functies: <b>trigonometrische</b> benaderingen met
$$\begin{aligned}&1,\ \cos(\omega x),\ \cos(2\omega x),\dots,\\&\sin(\omega x),\ \sin(2\omega x),\dots\end{aligned} \tag{1.2}$$
en \(\omega=2\pi/T\), \(T\) de periode. Bijvoorbeeld een afgebroken Fourierreeks.</li>
<li>Een kromme die lijkt op \(a+b/x+c/x^2\) (Figuur 1.1): negatieve machten,
$$y_n(x)=a_0+a_1x^{-1}+a_2x^{-2}+\dots+a_nx^{-n}. \tag{1.3}$$
Met minder termen even nauwkeurig als veeltermen.</li>
<li>Soms halve machten:
$$y(x)=a_0+a_1\sqrt x+a_2x+a_3x\sqrt x+a_4x^2+\dots \tag{1.4}$$</li>
<li><b>Splines</b>: een veelterm per deelinterval (hoofdstuk 5).</li></ul>
<h3>2. De fysica</h3>
<p>Het verval van een radioactief mengsel is exponentieel:</p>
$$y(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt}. \tag{1.5}$$
<p>Ken je de stoffen, dan ken je de vervalconstanten \(\lambda_k\), en zoek je enkel de \(a_k\): de beginhoeveelheden. Dan heb je niet alleen een benadering, maar ook een <b>interpretatie</b> van het experiment.</p>
<h3>3. De numeriek</h3>
<p>Het minimalisatieprobleem leidt tot een lineair stelsel. Voor sommige bases is dat stelsel slecht geconditioneerd: afrondingsfouten planten zich sterk voort en je verliest veel beduidende cijfers (zie hoofdstuk 4 en appendix B).</p></div>`);
    add(root, B('voorbeeld', ': beginhoeveelheden bij gekende vervalconstanten', tex`<p><b>Gegeven.</b> Model \(y(t)=a_0e^{-t}+a_1e^{-2t}\), metingen \((t,f)=(0;\,5.1)\), \((1;\,1.4)\), \((2;\,0.5)\), alle gewichten 1.</p>
<h4>1. Inproducten</h4>
<p>Met \(\varphi_0=e^{-t}\), \(\varphi_1=e^{-2t}\) en \((u,v)=\sum_iu(t_i)v(t_i)\):</p>
$$\begin{aligned}(\varphi_0,\varphi_0)&=1+e^{-2}+e^{-4}\approx1.1537,\\(\varphi_0,\varphi_1)&=1+e^{-3}+e^{-6}\approx1.0523,\\(\varphi_1,\varphi_1)&=1+e^{-4}+e^{-8}\approx1.0187,\\(f,\varphi_0)&\approx5.683,\qquad(f,\varphi_1)\approx5.299.\end{aligned}$$
<h4>2. Normaalstelsel</h4>
$$\begin{bmatrix}1.1537&1.0523\\1.0523&1.0187\end{bmatrix}\begin{bmatrix}a_0\\a_1\end{bmatrix}=\begin{bmatrix}5.683\\5.299\end{bmatrix}$$
<p>geeft \(a_0\approx3.14\) en \(a_1\approx1.96\).</p>
<h4>3. Controle</h4>
<p>\(y(0)\approx5.10\), \(y(1)\approx1.42\), \(y(2)\approx0.46\): alle residu's kleiner dan \(0.05\).</p>
<p><b>Besluit.</b> De coëfficiënten zijn de beginhoeveelheden van de twee stoffen. De basis kwam uit de fysica, niet uit de vorm van de data. Merk ook op dat de matrix bijna singulier is (de kolommen lijken sterk op elkaar): een eerste voorbode van slechte conditie.</p>`));

    // ---- demo: keuze van de basis ----
    add(root, tex`<div class="prose"><h2>Demo, de juiste basis spaart termen</h2>
<p><b>De vraag.</b> De functie \(f(x)=e^{1/x}\) op \([0.5,\,4]\) daalt eerst steil en vlakt dan af, zoals in Figuur 1.1. Met drie negatieve machten \(1,x^{-1},x^{-2}\) is de grootste fout ongeveer \(0.27\). Hoeveel gewone machten \(1,x,x^2,\dots\) heb je nodig om even goed te doen?</p>
<p><b>Wat je ziet.</b> Links de functie (zwart), de benadering met drie negatieve machten (blauw) en die met gewone machten (oranje streepjes). Rechts de grootste fout als functie van het aantal termen, voor beide bases. De stip staat bij het aantal termen dat je kiest.</p>
<p><b>Probeer dit.</b> Verhoog het aantal gewone machten tot de oranje fout onder de blauwe stippellijn zakt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const f = x => Math.exp(1 / x), xs = linspace(0.5, 4, 300), ys = xs.map(f), fine = linspace(0.5, 4, 300);
      const fit = (n, neg) => { const a = lsq(Array.from({ length: n }, (_, k) => x => x ** (neg ? -k : k)), xs, ys); return x => a.reduce((s, ak, k) => s + ak * x ** (neg ? -k : k), 0); };
      const err = g => maxAbs(x => f(x) - g(x), 0.5, 4, 600);
      const yn = fit(3, true), eN = err(yn);
      const EP = [], EN = [];
      for (let n = 1; n <= 11; n++) { EP.push([n, err(fit(n, false))]); EN.push([n, err(fit(n, true))]); }
      const draw = n => {
        const yp = fit(n, false), ep = EP[n - 1][1], ok = ep <= eN;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0.5, 4], y: [0, 8], xlabel: 'x', ylabel: 'y', height: 240, aria: 'f en twee benaderingen', series: [
          { pts: fine.map(x => [x, f(x)]), color: 'var(--ink)', label: 'f(x) = e^(1/x)' },
          { pts: fine.map(x => [x, yn(x)]), color: 'var(--accent)', width: 2, label: '3 negatieve machten' },
          { pts: fine.map(x => [x, Math.max(-1, Math.min(9, yp(x)))]), color: 'var(--warm)', dash: '6 4', width: 2, label: `${n} gewone ${n === 1 ? 'macht' : 'machten'}` }] })}</div><div>${ui.plot({ x: [1, 11], y: [1e-7, 10], ylog: true, xticks: [1, 3, 5, 7, 9, 11], xlabel: 'aantal termen', ylabel: 'grootste fout', height: 240, aria: 'grootste fout per aantal termen', series: [
          { pts: EN, color: 'var(--accent)', marker: true, r: 2.5, label: 'negatieve machten' },
          { pts: EP, color: 'var(--warm)', marker: true, r: 2.5, label: 'gewone machten' },
          { pts: [[1, eN], [11, eN]], color: 'var(--accent)', dash: '4 3', width: 1.2, label: 'fout met 3 negatieve' },
          { pts: [[n, ep]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--warm)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met ${n} gewone machten is de grootste fout ${nl(ep, 2)}, even klein als met 3 negatieve machten (${nl(eN, 2)}). Je hebt ${n - 3} termen meer nodig.`
            : `Met ${n} gewone ${n === 1 ? 'macht' : 'machten'} is de grootste fout ${nl(ep, 2)}. Drie negatieve machten halen ${nl(eN, 2)}. Neem meer termen.`, ok);
      };
      const sl = ui.slider(c, { label: 'gewone machten', min: 1, max: 11, step: 1, value: 3, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 9));
      draw(3);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Je hebt negen gewone machten nodig om te doen wat drie negatieve machten doen. Met dezelfde drie termen is de fout met gewone machten tien keer groter. Rechts zie je dat de fout bij negatieve machten met elke extra term ongeveer tien keer kleiner wordt. Bij gewone machten zakt ze maar traag. De reden is de vorm van \(f\). Rond \(x=0.5\) is \(f\) zeer steil, en een veelterm in \(x\) kan dat enkel volgen met een hoge graad. De functie \(e^{1/x}\) is een gladde functie van \(1/x\), dus een veelterm in \(1/x\) past veel beter. Beide benaderingen zijn lineair in de coëfficiënten. Het enige verschil is de basis.</p></div>`);

    add(root, tex`<div class="prose"><h2>Niet-lineaire benaderingen</h2>
<p>Een benadering die niet van de vorm (1.1) is met vooraf gekende \(\varphi_k\), heet <b>niet-lineair</b>. Voorbeeld: (1.5) als ook de \(\lambda_k\) onbekend zijn. Zulke problemen komen vaak voor bij het interpreteren van experimenten, maar zijn dikwijls slecht geconditioneerd: zeer gevoelig voor fouten op de gegevens. Het bekendst zijn <b>rationale</b> benaderingen</p>
$$y_{m,n}(x)=\frac{a_0+a_1x+\dots+a_mx^m}{b_0+b_1x+\dots+b_nx^n}, \tag{1.6}$$
<p>geschikt in het complexe vlak of voor functies met singuliere punten in of nabij het interval. Ook diepe neurale netwerken zijn niet-lineaire benaderingen (deel III, hoofdstuk 10).</p></div>`);
    ui.quiz(root, { q: 'Welke benadering is lineair in de zin van (1.1)?',
      opts: ['\\(a_0+a_1e^{-\\lambda t}\\) met onbekende \\(a_0,a_1,\\lambda\\)', '\\(a_0+a_1\\sqrt x+a_2x\\) met onbekende \\(a_0,a_1,a_2\\)', '\\(\\dfrac{a_0+a_1x}{1+b_1x}\\) met onbekende \\(a_0,a_1,b_1\\)'], correct: 1,
      why: 'De basisfuncties \\(1,\\sqrt x,x\\) liggen vast; de onbekenden staan er lineair voor. In de andere twee zit een onbekende in een exponent of in de noemer.' });
  },
  kern: [
    tex`Data = steekproef van een onderliggende functie. Een benadering comprimeert naar weinig parameters en reconstrueert terug.`,
    tex`Vector benaderen: beste \(x\) met \(b\approx\sum_ix_ia_i\) in \(D=\langle a_1,\dots,a_n\rangle\), \(m\gt n\). Bij de Euclidische norm is het residu loodrecht op \(D\).`,
    tex`Lineaire benadering (1.1): \(y_n=\sum_ka_k\varphi_k\) met gekende basisfuncties. Lineair in de \(a_k\).`,
    tex`De basis kiezen om de vorm (veeltermen, trigonometrisch (1.2), negatieve of halve machten (1.3)–(1.4), splines), de fysica (exponentiëlen (1.5)) of de numeriek (goed geconditioneerde stelsels).`,
    tex`Niet-lineair: onbekenden in de basisfuncties, bv. onbekende \(\lambda_k\) in (1.5), rationale functies (1.6), neurale netwerken. Vaak slecht geconditioneerd.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Benader \(b=[1\ \ 2\ \ 4]^T\) in de ruimte opgespannen door \(a_1=[1\ \ 1\ \ 1]^T\). Bereken \(x_1\), de benadering en het residu, en controleer de loodrechtheid.</p>`,
      a: tex`<p>\(a_1^Ta_1=3\), \(a_1^Tb=7\), dus \(x_1=\tfrac73\): het gemiddelde van de componenten.</p>
<p>\(\hat b=\tfrac73[1\ 1\ 1]^T\), residu \(b-\hat b=[-\tfrac43\ \ {-\tfrac13}\ \ \tfrac53]^T\). Controle: \(-\tfrac43-\tfrac13+\tfrac53=0\).</p>` },
    { t: 'begrip', q: tex`<p>Een fysicus meet het verval van een mengsel van drie gekende isotopen. Welk model kies je, is het lineair, en wat betekenen de coëfficiënten?</p>`,
      a: tex`<p>\(y(t)=a_0e^{-\lambda_0t}+a_1e^{-\lambda_1t}+a_2e^{-\lambda_2t}\) met gekende \(\lambda_k\) (uit de halfwaardetijden). Dat is lineair in \(a_0,a_1,a_2\): één kleinste-kwadratenprobleem. De \(a_k\) zijn de beginhoeveelheden (activiteiten) van de drie isotopen.</p>` },
    { t: 'examen', q: tex`<p>Geef drie redenen om een andere basis dan de monomialen \(x^k\) te kiezen, elk met een voorbeeld.</p>`,
      a: tex`<ul><li>De vorm van de functie: periodieke data met sinussen en cosinussen (1.2); een kromme als \(a+b/x\) met negatieve machten (1.3).</li>
<li>De fysica: exponentiëlen (1.5) bij radioactief verval; de coëfficiënten krijgen dan een betekenis.</li>
<li>De numeriek: monomialen van hoge graad geven slecht geconditioneerde stelsels; orthogonale veeltermen (hoofdstuk 4) vermijden dat.</li></ul>` },
  ],
});
