/* =====================================================================
   Hoofdstuk 6 · stap 1: Discrete veeltermbenadering en het normaalstelsel (§6.1.1–6.1.3)
   ===================================================================== */
lessons.push({
  id: 'h6-discreet', title: 'Veeltermen door meetpunten',
  lead: 'Hoe benader je meetpunten met een veelterm? Je vervangt de integraal door een gewogen som en lost een normaalstelsel op. De keuze van de basis bepaalt hoe goed dat stelsel geconditioneerd is.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In de vorige hoofdstukken was de functie een formule. De fout was een integraal. Nu heb je enkel meetpunten \((x_i,f_i)\). Je zoekt een veelterm die mooi tussen de punten door loopt. Hij hoeft niet door elk punt te gaan. Dat zou interpoleren zijn, en dan volg je ook de meetfouten.</p>
<p>De theorie van hoofdstuk 3 blijft gelden. Je vervangt enkel de integraal in het scalair product door een som over de meetpunten. Dan zoek je opnieuw de beste benadering met een normaalstelsel. Hetzelfde probleem kan je ook zien als een stelsel met meer vergelijkingen dan onbekenden. Dat los je in de kleinste-kwadratenzin op.</p>
<p>De grote vraag is welke basis je neemt. Met monomen wordt het stelsel slecht geconditioneerd. Met veeltermen die orthogonaal zijn voor de som wordt het zelfs diagonaal.</p>
<h2>Een unitaire ruimte</h2>
<p>In het discrete benaderingsprobleem bekijk je discrete functies. Dat zijn functies die enkel gedefinieerd zijn in abscissen \(a\le x_1\lt x_2\lt\cdots\lt x_{N-1}\lt x_N\le b\). De ruimte van discrete functies noteer je \(\ell_2(N)\). Hier is \(N\) de dimensie van de ruimte. Ze krijgt het discrete scalair product</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i, \tag{6.1}$$
<p>met een gegeven, positieve discrete gewichtsfunctie.</p>
$$w_i\gt0\quad\text{voor}\quad i=1,\ldots,N. \tag{6.2}$$
<p>We blijven bij eindigdimensionale discrete ruimten. De ruimte \(\ell_2(N)\) is isomorf met \(\mathbb R^N\) met een gewogen Euclidisch scalair product. Ze is ook isomorf met \(\mathcal P_{N-1}[a,b]\), de ruimte van alle veeltermen van graad \(N-1\) of lager. Bij elke discrete functie hoort immers precies één veelterm, namelijk de interpolerende veelterm \(p\) met</p>
$$p(x_i)=f_i\quad\text{voor}\quad i=1,\ldots,N.$$
<p>Omgekeerd geeft elke veelterm één discrete functie. Je evalueert hem gewoon in de abscissen. Veeltermen tot en met graad \(N-1\) mag je dus zien als elementen van de discrete ruimte. Zo kan je spreken over veeltermbenadering in de \(\ell_2\)-ruimte.</p>
<p>Een klein voorbeeld. Neem \(x_i=-1,0,1\) en alle \(w_i=1\). Voor \(f=(1,2,3)\) en \(g=(1,-1,0)\) is \((f,g)=1-2+0=-1\) en \(\|f\|^2=1+4+9=14\). Het scalair product kijkt enkel naar de waarden in de punten. De veeltermen \(x^3\) en \(x\) zijn in \(-1,0,1\) gelijk. In deze ruimte zijn ze dus hetzelfde element. Waarom moeten de gewichten positief zijn? Met \(w=(-1,1,1)\) en \(f=(1,0,0)\) zou \((f,f)=-1\) zijn. Met een gewicht nul kan \((f,f)=0\) zijn voor een \(f\ne0\).</p>
<h2>Opstellen van het normaalstelsel</h2>
<p>Neem punten \((x_1,f_1),\ldots,(x_N,f_N)\). De abscissen \(x_i\) zijn foutloos. De ordinaten \(f_i\) kunnen meetfouten, afrondingsfouten of andere fouten bevatten. Je zoekt een veelterm die zo goed mogelijk tussen de punten door loopt. Het criterium zegt dat je onder alle veeltermen van graad \(n\) die neemt die de volgende uitdrukking minimaal maakt.</p>
$$\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2. \tag{6.3}$$
<p>Om de kleinste-kwadratenbenadering te vinden, stel je het normaalstelsel (3.47) op in een of andere basis. Er zijn verschillende mogelijkheden.</p>
<ul><li>De eenvoudigste keuze is de monomiale basis \(1,x,x^2,\ldots,x^n\). De coëfficiënten van \(y_n(x)=c_0+c_1x+c_2x^2+\cdots+c_nx^n\) volgen uit een stelsel met een volle matrix. Die basis heeft veel nadelen. Het stelsel is meestal slecht geconditioneerd. Het oplossen vraagt veel rekenwerk. Verander je de graad, dan moet je een groot deel van het werk opnieuw doen.</li>
<li>Je kan ook klassieke orthogonale veeltermen als basis nemen, zoals de Legendre-veeltermen. Dan schrijf je \(y_n(x)=b_0P_0(x)+b_1P_1(x)+\cdots+b_nP_n(x)\). De elementen van het normaalstelsel worden
$$g_{kl}=(P_k,P_l)=\sum_{i=1}^Nw_iP_k(x_i)P_l(x_i). \tag{6.4}$$
Die matrix is nog geen diagonaalmatrix. De veeltermen zijn orthogonaal voor het continue scalair product, niet voor het discrete. Liggen de punten \(x_i\) vrij regelmatig verspreid over \([-1,1]\), dan is de matrix wel sterk diagonaaldominant. Het stelsel is dan vrij goed geconditioneerd.</li>
<li>Wil je echt een diagonaalmatrix, dan neem je veeltermen \(p_k\) die orthogonaal zijn voor de som.
$$\sum_{i=1}^Nw_ip_k(x_i)p_l(x_i)=0\quad\text{voor}\quad l\ne k. \tag{6.5}$$
Je zoekt de benadering dan in de vorm
$$y_n(x)=a_0p_0(x)+a_1p_1(x)+\cdots+a_np_n(x). \tag{6.6}$$
Householder stelde dat principe voor in 1953. Stiefel werkte het verder uit in 1955, en Forsythe zette het volledig op punt in 1957. Men noemt het bijna altijd de methode van Forsythe.</li></ul>
<p>Een voorbeeld met monomen. Fit \(y=c_0+c_1x\) aan \((0,1)\), \((1,2)\), \((2,2)\) met \(w_i=1\). De sommen zijn \(\sum1=3\), \(\sum x_i=3\), \(\sum x_i^2=5\), \(\sum f_i=5\) en \(\sum x_if_i=6\). Het normaalstelsel is dus</p>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}5\\6\end{bmatrix}.$$
<p>Trek de vergelijkingen af. Dan is \(2c_1=1\), dus \(c_1=\tfrac12\) en \(c_0=\tfrac76\). De rechte is \(y=\tfrac76+\tfrac12x\).</p>
<h2>Een overgedetermineerd stelsel</h2>
<p>Je kan het probleem ook vervangen door de eis dat \(y_n(x_i)=f_i\) voor \(i=1,\ldots,N\). In de monomiale basis geeft dat een overgedetermineerd stelsel in de onbekenden \(c_0,c_1,\ldots,c_n\).</p>
$$\left\{\begin{aligned}c_0+c_1x_1+c_2x_1^2+\cdots+c_nx_1^n&=f_1\\c_0+c_1x_2+c_2x_2^2+\cdots+c_nx_2^n&=f_2\\&\ \,\vdots\\c_0+c_1x_N+c_2x_N^2+\cdots+c_nx_N^n&=f_N\end{aligned}\right. \tag{6.7}$$
<p>Noteer dit als \(Ac=f\). Zo een stelsel kan je enkel benaderend oplossen. Je zoekt bijvoorbeeld de vector \(c\) die</p>
$$\|Ac-f\|_2\quad\text{of}\quad\|D(Ac-f)\|_2 \tag{6.8}$$
<p>minimaal maakt. Hier is \(D\) meestal een diagonaalmatrix met strikt positieve diagonaalelementen. Neem de Euclidische norm en schrijf de diagonaalelementen van \(D\) als \(\sqrt{w_i}\). Het \(i\)-de element van \(D(Ac-f)\) is dan \(\sqrt{w_i}\bigl(y_n(x_i)-f_i\bigr)\). Kwadrateren en optellen geeft</p>
$$\|D(Ac-f)\|^2=\sum_{i=1}^Nw_i\bigl(y_n(x_i)-f_i\bigr)^2. \tag{6.9}$$
<p>Het minimalisatieprobleem (6.8) is dus hetzelfde als het discrete kleinste-kwadratenprobleem (6.3). De numerieke lineaire algebra toont aan dat de oplossing van (6.8) voldoet aan</p>
$$A^TWAc=A^TWf\quad\text{met}\quad W=D^2. \tag{6.10}$$
<p>Waarom? Schrijf de te minimaliseren functie als \((Ac-f)^TW(Ac-f)\). Haar gradiënt naar \(c\) is \(2A^TW(Ac-f)\). In het minimum is die nul. Dat is precies (6.10). Dit is gewoon het klassieke normaalstelsel uit de benaderingstheorie. In Sectie 2.4 zag je al numerieke methodes om het op te lossen, zoals QR op \(DA\). Die vermijden het slechte conditiegetal van \(A^TWA\).</p>
<p>Een voorbeeld. Neem \(A\) met rijen \((1,0)\), \((1,1)\), \((1,2)\), verder \(f=(1,3,3)^T\) en \(W=I\). Dan is \(A^TA\) dezelfde matrix als hierboven, met \(A^Tf=(7,9)^T\). Je vindt \(c_1=1\) en \(c_0=\tfrac43\). Het residu is \(r=f-Ac=\bigl(-\tfrac13,\tfrac23,-\tfrac13\bigr)^T\). Controleer dat \(A^Tr=(0,0)^T\). Het residu staat loodrecht op de kolommen van \(A\). Dat is de meetkundige kern van kleinste kwadraten. Verder is \(\|r\|_2^2=\tfrac19+\tfrac49+\tfrac19=\tfrac23\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, monomen of orthogonale veeltermen in de punten</h2>
<p><b>De vraag.</b> Je fit een veelterm door \(N=30\) equidistante punten. Met de monomen \(1,x,\dots,x^n\) los je het normaalstelsel \(Gc=b\) op. Op welk interval, en tot welke graad, blijft \(\kappa_2(G)\) onder \(10^4\), zodat je hoogstens vier cijfers verliest?</p>
<p><b>Wat je ziet.</b> De grafiek toont \(\kappa_2(G)\) per graad voor drie basissen. Rood zijn de monomen. Oranje zijn de Legendre-veeltermen na herschalen naar \([-1,1]\). Blauw zijn de discreet orthogonale veeltermen van Forsythe, genormeerd. Hun \(G\) is de eenheidsmatrix, dus \(\kappa_2(G)=1\). De stippellijn is de grens \(10^4\).</p>
<p><b>Probeer dit.</b> Kies een interval en schuif de graad zo hoog mogelijk terwijl de monomen onder de grens blijven. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let iv = 'tien', nSel = 3;
      const N = 30, IV = { sym: ['[−1, 1]', -1, 1], nul1: ['[0, 1]', 0, 1], tien: ['[0, 10]', 0, 10] };
      const leg = (k, x) => { let p0 = 1, p1 = x; if (k === 0) return 1; for (let j = 2; j <= k; j++) { const p2 = ((2 * j - 1) * x * p1 - (j - 1) * p0) / j; p0 = p1; p1 = p2; } return p1; };
      const cache = {};
      const curves = key => {
        if (cache[key]) return cache[key];
        const [, a, b] = IV[key], xs = linspace(a, b, N), mono = [], lg = [];
        for (let n = 1; n <= 10; n++) {
          const G1 = [], G2 = [];
          for (let k = 0; k <= n; k++) { G1.push([]); G2.push([]); for (let l = 0; l <= n; l++) { let s1 = 0, s2 = 0; for (const x of xs) { s1 += Math.pow(x, k + l); const t = (2 * x - a - b) / (b - a); s2 += leg(k, t) * leg(l, t); } G1[k].push(s1); G2[k].push(s2); } }
          mono.push([n, Math.min(cond2(G1), 1e15)]); lg.push([n, cond2(G2)]);
        }
        return (cache[key] = { mono, lg });
      };
      const kTxt = v => (v >= 1e13 ? 'meer dan 10¹³' : fmt(v, 2, 'exp'));
      const draw = () => {
        const { mono, lg } = curves(iv), km = mono[nSel - 1][1], kNext = nSel < 10 ? mono[nSel][1] : Infinity;
        const ok = iv === 'sym' && km < 1e4 && kNext >= 1e4;
        out.innerHTML = ui.plot({ x: [1, 10], y: [1, 1e15], ylog: true, xlabel: 'graad n', ylabel: 'κ₂(G)', height: 240, aria: 'conditiegetal per graad',
          series: [{ pts: mono, color: 'var(--hot)', marker: true, r: 2.5, label: 'monomen' }, { pts: lg, color: 'var(--warm)', marker: true, r: 2.5, label: 'Legendre' },
            { pts: [[1, 1], [10, 1]], color: 'var(--accent)', width: 2.5, label: 'Forsythe, genormeerd' },
            { pts: [[1, 1e4], [10, 1e4]], color: 'var(--muted)', dash: '4 3', label: 'grens 10⁴' },
            { pts: [[nSel, 1], [nSel, 1e15]], color: 'var(--muted)', dash: '2 4' }] })
          + DEMO.note(ok
            ? `Gevonden. Op [−1, 1] is κ₂(G) = ${kTxt(km)} bij graad ${nSel}. Bij graad ${nSel + 1} is het al ${kTxt(kNext)}.`
            : `Op ${IV[iv][0]} is κ₂(G) = ${kTxt(km)} voor de monomen bij graad ${nSel}, tegen ${fmt(lg[nSel - 1][1], 2)} voor Legendre.${km < 1e4 ? ' Dat is onder de grens. Kan het nog hoger?' : ''}`, ok);
      };
      const sel = ui.select(c, 'interval', Object.keys(IV).map(k => ({ v: k, t: IV[k][0] })), v => { iv = v; draw(); }, 'tien');
      const sl = ui.slider(c, { label: 'graad n', min: 1, max: 10, step: 1, value: 3 }, v => { nSel = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(sel, 'sym'); DEMO.setSlider(sl, 6); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Op \([-1,1]\) gaat het tot graad 6, met \(\kappa_2(G)\approx8.6\cdot10^3\). Op \([0,1]\) lukt het maar tot graad 2, en op \([0,10]\) zelfs maar tot graad 1. Op \([0,10]\) verschillen de kolommen \(1,x,\dots,x^n\) in grootte met factoren \(10^n\). Herschalen naar \([-1,1]\) helpt dus al veel. De Legendre-veeltermen zijn in de punten bijna orthogonaal, en hun \(\kappa_2(G)\) groeit maar traag. De discreet orthogonale veeltermen maken \(G\) exact diagonaal. Daarom gebruikt de volgende les de methode van Forsythe.</p></div>`);
    ui.quiz(root, { q: 'Je fit een veelterm van graad 3 door 10 meetpunten. Hoe groot is het normaalstelsel?',
      opts: ['3 × 3', '4 × 4', '10 × 10'], correct: 1, why: 'Er zijn n + 1 = 4 onbekende coëfficiënten. N = 10 bepaalt enkel hoeveel termen elke som heeft.' });
  },
});
