/* =====================================================================
   Hoofdstuk 6 · stap 1: Discrete veeltermbenadering en het normaalstelsel (§6.1.1–6.1.3)
   ===================================================================== */
lessons.push({
  id: 'h6-discreet', title: 'Veeltermen door meetpunten',
  lead: 'Met meetpunten wordt de integraal een som. De theorie van de vorige hoofdstukken blijft gelden; de vraag is welke basis een goed geconditioneerd normaalstelsel geeft.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Tot nu toe was de te benaderen functie een formule en de fout een integraal. Nu heb je enkel <b>meetpunten</b> \((x_i,f_i)\). Je zoekt nog steeds een veelterm (of later een spline), die door de puntenwolk past, niet door elk punt: door elk punt gaan is interpoleren, en dan volg je ook de ruis.</p>
<h2>Een unitaire ruimte van discrete functies</h2>
<p>Een discrete functie is gedefinieerd in abscissen \(a\le x_1\lt x_2\lt\dots\lt x_N\le b\). Die functies vormen de ruimte \(\ell_2(N)\), met het <b>discrete scalair product</b></p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i,\qquad w_i\gt0. \tag{6.1}$$
<p>\(\ell_2(N)\) is isomorf met \(\mathbb R^N\) (met een gewogen Euclidisch scalair product), en ook met \(\mathcal P_{N-1}\): bij elke discrete functie hoort precies één interpolerende veelterm van graad \(\le N-1\), en omgekeerd geeft elke veelterm een discrete functie door hem in de \(x_i\) te evalueren. Veeltermen tot graad \(N-1\) zijn dus elementen van de discrete ruimte.</p></div>`);
    add(root, B('voorbeeld', ': een discreet scalair product', tex`<p><b>Gegeven.</b> \(x_i=-1,0,1\), \(w_i=1\), \(f=(1,2,3)\), \(g=(1,-1,0)\).</p>
<h4>Uitwerking</h4>
<p>\((f,g)=1\cdot1+2\cdot(-1)+3\cdot0=-1\), \(\|f\|^2=1+4+9=14\), \(\|g\|^2=2\).</p>
<p><b>Besluit.</b> Het scalair product hangt enkel af van de waarden in de punten. Twee veeltermen die in \(-1,0,1\) gelijk zijn (bv. \(x^3\) en \(x\)), zijn in deze ruimte hetzelfde element.</p>`));
    add(root, B('letop', ': de gewichten moeten positief zijn', tex`<p>Met \(w=(-1,1,1)\) is (6.1) geen scalair product: voor \(f=(1,0,0)\) is \((f,f)=-1\lt0\). Een gewicht nul mag ook niet: dan telt een punt niet mee en is \((f,f)=0\) mogelijk voor \(f\ne0\).</p>`));

    add(root, tex`<div class="prose"><h2>Het normaalstelsel</h2>
<p>De \(x_i\) worden foutloos verondersteld; de \(f_i\) kunnen meetfouten bevatten. We zoeken de veelterm \(y_n\) van graad \(n\) (met \(n\lt N-1\)) die</p>
$$\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{6.3}$$
<p>minimaliseert. Het normaalstelsel hangt af van de basis:</p>
<ul><li><b>Monomen</b> \(1,x,\dots,x^n\): een volle, meestal slecht geconditioneerde matrix; bij een andere graad moet je bijna alles herrekenen.</li>
<li><b>Continue orthogonale veeltermen</b>, bv. Legendre: \(g_{kl}=\sum_iw_iP_k(x_i)P_l(x_i)\) is niet diagonaal (ze zijn orthogonaal voor de integraal, niet voor de som), maar bij goed gespreide punten in \([-1,1]\) wel sterk diagonaaldominant en redelijk geconditioneerd.</li>
<li><b>Discreet orthogonale veeltermen</b> \(p_k\) met \(\sum_iw_ip_k(x_i)p_l(x_i)=0\) voor \(k\ne l\): de matrix is diagonaal. Dat is de <b>methode van Forsythe</b> (idee van Householder, 1953; uitgewerkt door Stiefel, 1955, en Forsythe, 1957).</li></ul></div>`);
    add(root, B('voorbeeld', ': een rechte door drie punten (monomiaal)', tex`<p><b>Gegeven.</b> \((0,1)\), \((1,2)\), \((2,2)\), \(w_i=1\), \(y=c_0+c_1x\).</p>
<h4>1. Sommen</h4>
<p>\(\sum1=3\), \(\sum x_i=3\), \(\sum x_i^2=5\), \(\sum f_i=5\), \(\sum x_if_i=6\).</p>
<h4>2. Normaalstelsel</h4>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}5\\6\end{bmatrix}.$$
<h4>3. Oplossen</h4>
<p>Aftrekken: \(2c_1=1\), \(c_1=\tfrac12\); dan \(3c_0+\tfrac32=5\), \(c_0=\tfrac76\).</p>
<p><b>Besluit.</b> \(y=\tfrac76+\tfrac12x\), met residu \(\bigl(-\tfrac16,\tfrac13,-\tfrac16\bigr)\).</p>`));
    add(root, B('voorbeeld', ': een parabool door vier punten', tex`<p><b>Gegeven.</b> \((0,1)\), \((1,2)\), \((2,2)\), \((3,1)\), \(w_i=1\), \(y=c_0+c_1x+c_2x^2\).</p>
<h4>1. Sommen</h4>
<p>\(\sum1=4\), \(\sum x=6\), \(\sum x^2=14\), \(\sum x^3=36\), \(\sum x^4=98\); \(\sum f=6\), \(\sum fx=9\), \(\sum fx^2=19\).</p>
<h4>2. Normaalstelsel en oplossing</h4>
$$\begin{bmatrix}4&6&14\\6&14&36\\14&36&98\end{bmatrix}\begin{bmatrix}c_0\\c_1\\c_2\end{bmatrix}=\begin{bmatrix}6\\9\\19\end{bmatrix},$$
<p>met oplossing \(c=(1,\tfrac32,-\tfrac12)\) (controle: \(4+9-7=6\), \(6+21-18=9\), \(14+54-49=19\)).</p>
<h4>3. Residu</h4>
<p>\(y(0)=1\), \(y(1)=2\), \(y(2)=2\), \(y(3)=1\): het residu is nul.</p>
<p><b>Besluit.</b> Hier gaat de kleinste-kwadratenparabool door alle vier de punten, omdat de data toevallig op een parabool liggen. (De cursus schrijft "\(N=n+1\)", maar hier is \(N=4\) en \(n+1=3\): het is geen interpolatieprobleem.) Al bij \(3\times3\) zijn de getallen in \(G\) sterk uiteenlopend.</p>`));

    add(root, tex`<div class="prose"><h2>Een overgedetermineerd stelsel</h2>
<p>Je kan (6.3) ook zien als het "zo goed mogelijk" oplossen van \(y_n(x_i)=f_i\), \(i=1,\dots,N\). In de monomiale basis is dat</p>
$$\begin{bmatrix}1&x_1&\cdots&x_1^n\\\vdots&\vdots&&\vdots\\1&x_N&\cdots&x_N^n\end{bmatrix}\begin{bmatrix}c_0\\\vdots\\c_n\end{bmatrix}=\begin{bmatrix}f_1\\\vdots\\f_N\end{bmatrix},\quad\text{kort }Ac=f,$$
<p>met meer vergelijkingen dan onbekenden. Minimaliseer</p>
$$\|Ac-f\|_2\quad\text{of}\quad\|D(Ac-f)\|_2. \tag{6.8}$$
<p>Met \(D=\operatorname{diag}(\sqrt{w_i})\) is \(\|D(Ac-f)\|_2^2=\sum w_i(y_n(x_i)-f_i)^2\): precies (6.3). De oplossing voldoet aan het klassieke normaalstelsel</p>
$$A^TWAc=A^TWf\qquad\text{met }W=D^2. \tag{6.10}$$
<p>Stabieler is QR op \(DA\) (hoofdstuk 2, §2.4).</p></div>`);
    add(root, B('voorbeeld', ': een 3 × 2-stelsel', tex`<p><b>Gegeven.</b> \(A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}\), \(f=(1,3,3)^T\), \(W=I\).</p>
<h4>1. Normaalstelsel</h4>
<p>\(A^TA=\begin{bmatrix}3&3\\3&5\end{bmatrix}\), \(A^Tf=(7,9)^T\). Dus \(2c_1=2\), \(c_1=1\), \(c_0=\tfrac43\).</p>
<h4>2. Residu</h4>
<p>\(Ac=\bigl(\tfrac43,\tfrac73,\tfrac{10}3\bigr)^T\), \(r=f-Ac=\bigl(-\tfrac13,\tfrac23,-\tfrac13\bigr)^T\), en \(A^Tr=(0,0)^T\) ✓; \(\|r\|_2^2=\tfrac19+\tfrac49+\tfrac19=\tfrac23\).</p>
<p><b>Besluit.</b> Het residu staat loodrecht op de kolommen van \(A\): de meetkundige kern van kleinste kwadraten. (De cursus geeft \(\tfrac{10}9\) voor \(\|r\|^2\); dat moet \(\tfrac69=\tfrac23\) zijn.)</p>`));

    const d = ui.demo(root, 'Drie basissen', 'Hoe goed geconditioneerd is het normaalstelsel?',
      tex`\(N\) equidistante punten op het gekozen interval. We vergelijken \(\kappa_2(G)\) voor de monomen \(x^k\), de Legendre-veeltermen (na herschalen naar \([-1,1]\)) en de discreet orthogonale veeltermen van Forsythe (diagonaal, dus \(\kappa\) = verhouding van de normen; na normeren 1).`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let iv = 'sym', N = 30, nSel = 6;
    const IV = { sym: ['[−1, 1]', -1, 1], nul1: ['[0, 1]', 0, 1], tien: ['[0, 10]', 0, 10] };
    const leg = (k, x) => { let p0 = 1, p1 = x; if (k === 0) return 1; for (let j = 2; j <= k; j++) { const p2 = ((2 * j - 1) * x * p1 - (j - 1) * p0) / j; p0 = p1; p1 = p2; } return p1; };
    const draw = () => {
      const [, a, b] = IV[iv], xs = linspace(a, b, N), w = xs.map(() => 1), mono = [], lg = [], fo = [];
      for (let n = 1; n <= Math.min(16, N - 2); n++) {
        const G1 = [], G2 = [];
        for (let k = 0; k <= n; k++) { G1.push([]); G2.push([]); for (let l = 0; l <= n; l++) { let s1 = 0, s2 = 0; for (const x of xs) { s1 += Math.pow(x, k + l); const t = (2 * x - a - b) / (b - a); s2 += leg(k, t) * leg(l, t); } G1[k].push(s1); G2[k].push(s2); } }
        mono.push([n, Math.min(cond2(G1), 1e18)]); lg.push([n, cond2(G2)]);
        const F = forsythe(xs, w, n); fo.push([n, Math.max(...F.nrm) / Math.min(...F.nrm)]);
      }
      const r = q => q.find(p => p[0] === nSel)?.[1];
      out.innerHTML = ui.plot({ x: [1, Math.min(16, N - 2)], y: [1, 1e18], ylog: true, xlabel: 'graad n', ylabel: 'κ₂(G)', height: 240,
        series: [{ pts: mono, color: 'var(--hot)', marker: true, r: 2.5, label: 'monomen' }, { pts: lg, color: 'var(--warm)', marker: true, r: 2.5, label: 'Legendre' }, { pts: fo, color: 'var(--accent)', marker: true, r: 2.5, label: 'Forsythe (monisch)' },
          { pts: [[nSel, 1], [nSel, 1e18]], color: 'var(--muted)', dash: '2 4' }] })
        + `<div class="readout"><span class="chip warn"><b>monomen</b>${r(mono) >= 1e17 ? '> 10¹⁷' : fmt(r(mono), 1, 'exp')}</span><span class="chip"><b>Legendre</b>${fmt(r(lg), 2)}</span><span class="chip good"><b>Forsythe genormeerd</b>1</span></div>`;
    };
    ui.select(c, 'interval', Object.keys(IV).map(k => ({ v: k, t: IV[k][0] })), v => { iv = v; draw(); }, 'sym');
    ui.slider(c, { label: 'N punten', min: 6, max: 60, step: 1, value: 30 }, v => { N = v; nSel = Math.min(nSel, N - 2); draw(); });
    ui.slider(c, { label: 'n', min: 1, max: 16, step: 1, value: 6 }, v => { nSel = v; draw(); });
    draw();
    ui.info(d, 'Op [0, 10] zijn de monomen rampzalig: de kolommen 1, x, …, x¹⁰ verschillen in grootte met factoren 10¹⁰. Herschalen naar [−1, 1] helpt al veel, Legendre nog meer (bijna diagonaal). De discreet orthogonale veeltermen maken G exact diagonaal: normeer je ze, dan is κ = 1. De monische versie (blauw) heeft normen die sterk dalen, maar dat is enkel een schaal: elke coëfficiënt is toch één deling.');
    ui.quiz(root, { q: 'Je fit een veelterm van graad 3 door 10 meetpunten. Hoe groot is het normaalstelsel?',
      opts: ['3 × 3', '4 × 4', '10 × 10'], correct: 1, why: 'Er zijn n + 1 = 4 onbekende coëfficiënten. N = 10 bepaalt enkel hoeveel termen elke som heeft.' });
  },
  kern: [
    tex`Discreet scalair product \((f,g)=\sum w_if_ig_i\), \(w_i\gt0\); \(\ell_2(N)\cong\mathbb R^N\cong\mathcal P_{N-1}\).`,
    tex`Minimaliseer \(\sum w_i(f_i-y_n(x_i))^2\): normaalstelsel \(A^TWAc=A^TWf\), of beter QR op \(DA\) met \(D=\sqrt W\).`,
    tex`Monomen: slecht geconditioneerd; Legendre: bijna diagonaal; discreet orthogonaal (Forsythe): diagonaal.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Fit \(y=c_0+c_1x\) aan \((0,0)\), \((1,1)\), \((2,1)\), \((3,3)\) (\(w_i=1\)).</p>`,
      a: tex`<p>\(\sum1=4\), \(\sum x=6\), \(\sum x^2=14\), \(\sum f=5\), \(\sum xf=1+2+9=12\). \(4c_0+6c_1=5\), \(6c_0+14c_1=12\): \(c_1=\dfrac{4\cdot12-6\cdot5}{4\cdot14-36}=\tfrac{18}{20}=0.9\), \(c_0=\dfrac{5-5.4}4=-0.1\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is de grammatrix van de Legendre-veeltermen in een discreet scalair product niet diagonaal, en wanneer is ze bijna diagonaal?</p>`,
      a: tex`<p>Legendre is orthogonaal voor \(\int_{-1}^1\), niet voor een som over punten. Als de punten dicht en gelijkmatig in \([-1,1]\) liggen, benadert \(\tfrac2N\sum_i\) de integraal, en dan is \(G\) bijna \(\tfrac N2\operatorname{diag}(\tfrac2{2k+1})\).</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat het discrete kleinste-kwadratenprobleem equivalent is met \(\min\|D(Ac-f)\|_2\) en leid het normaalstelsel af.</p>`,
      a: tex`<p>Met \(D=\operatorname{diag}(\sqrt{w_i})\) is \(\|D(Ac-f)\|^2=\) \(\sum_iw_i\bigl((Ac)_i-f_i\bigr)^2\) en \((Ac)_i=y_n(x_i)\). De gradiënt van \((Ac-f)^TW(Ac-f)\) naar \(c\) is \(2A^TW(Ac-f)\); nul stellen geeft \(A^TWAc=A^TWf\).</p>` },
  ],
});
