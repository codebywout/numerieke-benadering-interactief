/* =====================================================================
   Hoofdstuk 2 · stap 3: QR-factorisatie en Gram-Schmidt (§2.3.1–2.3.2)
   ===================================================================== */
lessons.push({
  id: 'h2-gram-schmidt', title: 'QR-factorisatie en Gram-Schmidt',
  lead: 'Een geneste orthonormale basis opbouwen is hetzelfde als A ontbinden in QR. Gram-Schmidt doet dat kolom per kolom, maar verliest in eindige precisie orthogonaliteit.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Vertrek van een basis \(a_1,\dots,a_n\) van een deelruimte van \(\mathbb C^m\), de kolommen van \(A\in\mathbb C^{m\times n}\). We zoeken een orthonormale basis \(q_1,\dots,q_n\) die <b>genest</b> is:</p>
$$\langle a_1,\dots,a_k\rangle=\langle q_1,\dots,q_k\rangle,\qquad k=1,\dots,n. \tag{2.17}$$
<p>Dan ligt \(a_1\) in \(\langle q_1\rangle\), \(a_2\) in \(\langle q_1,q_2\rangle\), enzovoort:</p>
$$a_j=r_{1j}q_1+r_{2j}q_2+\dots+r_{jj}q_j .$$
<p>In matrixvorm is dat een bovendriehoeksmatrix:</p>
$$A=[q_1\ \cdots\ q_n]\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1n}\\0&r_{22}&\cdots&r_{2n}\\\vdots&&\ddots&\vdots\\0&0&\cdots&r_{nn}\end{bmatrix}=\hat Q\hat R, \tag{2.18}$$
<p>met \(\hat Q\in\mathbb C^{m\times n}\), \(\hat R\in\mathbb C^{n\times n}\) en</p>
$$\hat Q^*\hat Q=I_n. \tag{2.19}$$
<p>Dit is de <b>onvolledige</b> (of gereduceerde) <b>QR-factorisatie</b>. Voor \(m\ne n\) is \(\hat Q\) niet unitair (niet vierkant), maar de kolommen zijn wel orthonormaal. Leg je het teken (of argument) van de diagonaal van \(\hat R\) vast, dan is ze uniek.</p></div>`);
    add(root, B('opmerking', ': Opmerking 2.1, volledige QR', tex`<p>Is \(A\) niet van volle kolomrang, dan kan (2.17) niet, maar een ontbinding (2.18)–(2.19) bestaat nog; de rang van \(\hat R\) is dan die van \(A\).</p>
<p>Vul \(\hat Q\) aan met \(m-n\) orthonormale kolommen tot een unitaire \(Q\), en \(\hat R\) met \(m-n\) nulrijen:</p>
$$Q=[\hat Q\ \ q_{n+1}\ \cdots\ q_m],\qquad R=\begin{bmatrix}\hat R\\0\end{bmatrix},$$
$$A=QR. \tag{2.21}$$
<p>Dat is de <b>volledige</b> QR-factorisatie: \(Q\) is \(m\times m\) unitair, \(R\) is \(m\times n\) bovendriehoeks. Voor reële \(A\) zijn \(Q\) en \(R\) reëel te kiezen; \(Q\) is dan orthogonaal.</p>`));

    add(root, tex`<div class="prose"><h2>Gram-Schmidt: kolom per kolom</h2>
<p><b>Stap 1.</b> \(r_{11}=\|a_1\|_2\), \(q_1=a_1/r_{11}\).</p>
<p><b>Stap \(j\).</b> Stel \(q_1,\dots,q_{j-1}\) gekend. Vermenigvuldig \(a_j=r_{1j}q_1+\dots+r_{jj}q_j\) links met \(q_i^*\): door de orthogonaliteit is \(r_{ij}=q_i^*a_j\) voor \(i\lt j\). De rest</p>
$$v_j=a_j-r_{1j}q_1-\dots-r_{j-1,j}q_{j-1}=r_{jj}q_j$$
<p>bepaalt de richting van \(q_j\). Kies \(r_{jj}=\|v_j\|_2\gt0\) en \(q_j=v_j/r_{jj}\).</p></div>`);
    const alg = ui.algo('Algoritme 1 · Klassiek Gram-Schmidt (CGS)', ['for j = 1 to n do', '    vⱼ = aⱼ', '    for i = 1 to j − 1 do', '        rᵢⱼ = qᵢ* aⱼ', '        vⱼ = vⱼ − rᵢⱼ qᵢ', '    end for', '    rⱼⱼ = ‖vⱼ‖₂', '    qⱼ = vⱼ / rⱼⱼ', 'end for']);
    root.appendChild(alg);
    add(root, tex`<div class="prose"><h3>Meetkundig</h3>
<p>Met \(Q_{j-1}=[q_1\ \cdots\ q_{j-1}]\) en (2.15) is</p>
$$\begin{aligned}v_j&=a_j-q_1(q_1^*a_j)-\dots-q_{j-1}(q_{j-1}^*a_j)\\&=a_j-Q_{j-1}Q_{j-1}^*a_j=a_j-P_{\langle q_1,\dots,q_{j-1}\rangle}a_j.\end{aligned} \tag{2.22}$$
<p>Je projecteert \(a_j\) orthogonaal op wat je al hebt, en trekt dat af. Wat overblijft staat loodrecht op \(\langle q_1,\dots,q_{j-1}\rangle\); je moet het enkel nog normaliseren. Met \(r_{jj}\gt0\) ligt de factorisatie vast.</p></div>`);
    add(root, B('voorbeeld', ': Gram-Schmidt en QR op twee kolommen', tex`<p><b>Gegeven.</b> \(a_1=[3\ 4]^T\), \(a_2=[2\ 1]^T\).</p>
<h4>1. Eerste kolom</h4>
<p>\(r_{11}=\|a_1\|_2=\sqrt{9+16}=5\), dus \(q_1=[\tfrac35\ \tfrac45]^T\).</p>
<h4>2. Component van \(a_2\) langs \(q_1\)</h4>
<p>\(r_{12}=q_1^Ta_2=\tfrac35\cdot2+\tfrac45\cdot1=2\).</p>
<h4>3. Aftrekken en normaliseren</h4>
<p>\(v_2=a_2-2q_1=[\tfrac45\ \ {-\tfrac35}]^T\), \(\|v_2\|_2=1\), dus \(r_{22}=1\) en \(q_2=[\tfrac45\ \ {-\tfrac35}]^T\).</p>
<h4>4. Controle</h4>
<p>\(q_1^Tq_2=\tfrac{12}{25}-\tfrac{12}{25}=0\) en \(2q_1+q_2=[2\ 1]^T=a_2\).</p>
$$\hat R=\begin{bmatrix}5&2\\0&1\end{bmatrix}.$$
<p><b>Besluit.</b> Klassiek en gewijzigd Gram-Schmidt doen hier hetzelfde: er is maar één vorige vector om af te trekken.</p>`));

    add(root, tex`<div class="prose"><h2>Waarom klassiek Gram-Schmidt misloopt</h2>
<p>De berekende \(\hat Q\hat R\) is een exacte factorisatie van een matrix vlak bij \(A\). Maar de <b>orthogonaliteit</b> van \(\hat Q\) gaat bij groeiende \(n\) snel verloren. De boosdoener is de aftrekking (2.22): is \(\|v_j\|_2\) klein tegenover \(\|a_j\|_2\), dan ligt \(a_j\) bijna in \(\langle a_1,\dots,a_{j-1}\rangle\) en treden gevaarlijke aftrekkingen op. Hoe schever de basis, hoe sneller het misloopt. Het extreme geval: \(A\) niet van volle rang, zodat \(v_j=0\) in exacte rekenkunde.</p>
<h3>Gewijzigd Gram-Schmidt</h3>
<p>Enkel regel 4 verandert: je neemt het inproduct met de <em>huidige</em> rest \(v_j\), niet met de oorspronkelijke \(a_j\).</p></div>`);
    const alg2 = ui.algo('Algoritme 2 · Gewijzigd Gram-Schmidt (MGS)', ['for j = 1 to n do', '    vⱼ = aⱼ', '    for i = 1 to j − 1 do', '        rᵢⱼ = qᵢ* vⱼ', '        vⱼ = vⱼ − rᵢⱼ qᵢ', '    end for', '    rⱼⱼ = ‖vⱼ‖₂', '    qⱼ = vⱼ / rⱼⱼ', 'end for']);
    alg2.highlight(4); root.appendChild(alg2);
    add(root, tex`<div class="prose"><p>Klassiek haalt alle componenten in één keer weg:</p>
$$v=(I-P_{\langle q_1,\dots,q_{k-1}\rangle})\,a_k . \tag{2.23}$$
<p>Gewijzigd haalt ze één na één weg:</p>
$$v=(I-P_{\langle q_{k-1}\rangle})\cdots(I-P_{\langle q_2\rangle})(I-P_{\langle q_1\rangle})\,a_k . \tag{2.24}$$
<p>Omdat de \(q_i\) orthonormaal zijn, zijn (2.23) en (2.24) wiskundig gelijk (de kruistermen \(q_iq_i^*q_kq_k^*\) vallen weg). In eindige precisie is (2.24) beter: elke volgende projectie corrigeert ook de afrondingsfout die in de vorige stap in de richting van een eerdere \(q_i\) sloop. Een aanwijzing is \(\|v_j\|_2\le\|a_j\|_2\): je rekent inproducten met steeds kleinere vectoren.</p></div>`);

    add(root, B('voorbeeld', ': klassiek en gewijzigd bij een kleine rest', tex`<p><b>Gegeven.</b> De matrix van Läuchli, met \(\varepsilon=10^{-8}\), zodat \(1+\varepsilon^2\) in dubbele precisie gelijk is aan \(1\):</p>
$$A=\begin{bmatrix}1&1&1\\\varepsilon&0&0\\0&\varepsilon&0\\0&0&\varepsilon\end{bmatrix}.$$
<h4>1. Eerste kolom</h4>
<p>\(\|a_1\|_2=\sqrt{1+\varepsilon^2}\to1\), dus \(q_1=[1\ \varepsilon\ 0\ 0]^T\).</p>
<h4>2. Tweede kolom (beide varianten gelijk)</h4>
<p>\(r_{12}=q_1^Ta_2=1\), \(v_2=a_2-q_1=[0\ \ {-\varepsilon}\ \ \varepsilon\ \ 0]^T\), \(q_2=\tfrac1{\sqrt2}[0\ \ {-1}\ \ 1\ \ 0]^T\).</p>
<h4>3. Derde kolom, klassiek</h4>
<p>\(r_{13}=q_1^Ta_3=1\) en \(r_{23}=q_2^Ta_3=0\) (tegen de oorspronkelijke kolom). Dus \(v_3=a_3-q_1=[0\ \ {-\varepsilon}\ \ 0\ \ \varepsilon]^T\) en \(q_3=\tfrac1{\sqrt2}[0\ \ {-1}\ \ 0\ \ 1]^T\).</p>
<p>Maar \(q_2^Tq_3=\tfrac12\): een hoek van 60° in plaats van 90°.</p>
<h4>4. Derde kolom, gewijzigd</h4>
<p>Na \(q_1\) is de rest \(v=[0\ \ {-\varepsilon}\ \ 0\ \ \varepsilon]^T\). Nu \(r_{23}=q_2^Tv=\varepsilon/\sqrt2\ne0\), en</p>
$$v_3=v-\tfrac{\varepsilon}{\sqrt2}q_2=\varepsilon\,[0\ \ {-\tfrac12}\ \ {-\tfrac12}\ \ 1]^T,$$
$$q_3=\tfrac1{\sqrt6}[0\ \ {-1}\ \ {-1}\ \ 2]^T .$$
<p>Nu is \(q_2^Tq_3=0\) en \(q_1^Tq_3=-\varepsilon/\sqrt6\), van de orde \(\varepsilon\).</p>
<p><b>Besluit.</b> \(\|I-\hat Q^T\hat Q\|_F\) is \(0.71\) voor CGS en \(1.2\cdot10^{-8}\) voor MGS. Eén herorthogonalisatie brengt het tot op machineprecisie. (De cursus gebruikt een \(3\times3\)-variant; daar geven alle varianten exact dezelfde, orthogonale \(Q\), dus zie je het effect niet.)</p>`));

    add(root, B('voorbeeld', ': gewijzigd Gram-Schmidt op de η-basis', tex`<p><b>Gegeven.</b> \(a_1=[1\ 0\ 0]^T\), \(a_2=[1\ \eta\ \eta]^T\), \(a_3=[1\ \eta\ 3\eta]^T\) met \(\eta=0.1\) (de basis (2.6) uit de eerste stap).</p>
<h4>1. Eerste twee kolommen</h4>
<p>\(r_{11}=1\), \(q_1=a_1\). Dan \(r_{12}=1\), \(v_2=[0\ \eta\ \eta]^T\), \(r_{22}=\eta\sqrt2\), \(q_2=\tfrac1{\sqrt2}[0\ 1\ 1]^T\).</p>
<h4>2. Derde kolom</h4>
<p>Eerst \(r_{13}=q_1^Ta_3=1\), rest \(v=[0\ \eta\ 3\eta]^T\). Dan \(r_{23}=q_2^Tv=2\eta\sqrt2\) en</p>
$$v_3=v-r_{23}q_2=[0\ \ {-\eta}\ \ \eta]^T,$$
$$r_{33}=\eta\sqrt2,\qquad q_3=\tfrac1{\sqrt2}[0\ \ {-1}\ \ 1]^T .$$
<h4>3. Controle</h4>
<p>\(q_2^Tq_3=0\) en \(a_3=q_1+2\eta\sqrt2\,q_2+\eta\sqrt2\,q_3\).</p>
<p><b>Besluit.</b> De richtingen \(q_i\) hangen niet van \(\eta\) af; alleen de \(r_{ij}\) schalen mee. Kleine \(r_{jj}\) verraden een bijna afhankelijke basis.</p>`));

    add(root, tex`<div class="prose"><h2>Herorthogonalisatie</h2>
<p>In de praktijk verhelp je het verlies door het aftrekken te herhalen.</p>
<ol><li><b>Stapsgewijs</b> (meest gebruikt): na de lus van CGS orthogonaliseer je \(w_j=v_j\) een tweede keer tegen \(q_1,\dots,q_{j-1}\), met \(s_{ij}=q_i^*w_j\), \(v_j\leftarrow v_j-s_{ij}q_i\) en \(r_{ij}\leftarrow r_{ij}+s_{ij}\). "Twee keer is genoeg" (CGS2).</li>
<li><b>Simultaan</b>: bereken \(A\approx\hat Q_1\hat R_1\), daarna \(\hat Q_1\approx\hat Q_2\hat R_2\), en neem \(\hat Q=\hat Q_2\), \(\hat R=\hat R_2\hat R_1\). Bij MGS volstaat dat meestal; bij CGS soms niet.</li></ol>
<h3>Kosten en gebruik</h3>
<ul><li>Algoritmen 1 en 2 kosten elk \(\sim2mn^2\) elementaire bewerkingen. Voor vaste \(n\) is dat lineair in \(m\).</li>
<li>Ze passen bij grote problemen met \(m\gg n\) waar enkel een onvolledige QR nodig is.</li>
<li>De kolommen hoeven niet vooraf gekend te zijn: de basis groeit "on the fly". Dat is precies wat Arnoldi in <a href="#h9-krylov">hoofdstuk 9</a> doet.</li>
<li>Voor een volledige QR zijn er stabielere methodes met orthogonale transformaties: Givens en Householder.</li></ul></div>`);

    add(root, tex`<div class="prose"><h2>Demo, wanneer is \(\hat Q\) niet meer orthogonaal?</h2>
<p><b>De vraag.</b> Orthogonaliseer de eerste \(n\) kolommen van de Vandermonde-matrix met 40 rijen, \(a_{ij}=x_i^{\,j}\) voor equidistante \(x_i\in[0,1]\). Hoe groter \(n\), hoe slechter de conditie. Vanaf welke \(n\) is de \(\hat Q\) van de klassieke methode (CGS) helemaal niet meer orthogonaal, met \(\|I-\hat Q^T\hat Q\|_F\ge0.5\)?</p>
<p><b>Wat je ziet.</b> Het verlies aan orthogonaliteit \(\|I-\hat Q^T\hat Q\|_F\) voor elke \(n\) van 2 tot 20, op een logaritmische schaal. Rood is CGS (Algoritme 1), oranje MGS (Algoritme 2) en blauw CGS met herorthogonalisatie (CGS2). Bij perfecte orthogonaliteit is het verlies van de orde \(10^{-16}\). De stippen horen bij de gekozen \(n\).</p>
<p><b>Probeer dit.</b> Verhoog \(n\) en volg de rode stip. Kijk ook waar de oranje en de blauwe dan zitten. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const nMax = 20, mat = n => Array.from({ length: 40 }, (_, i) => Array.from({ length: n }, (_, j) => Math.pow(i / 39, j)));
      const vs = [['cgs', 'var(--hot)', 'CGS'], ['mgs', 'var(--warm)', 'MGS'], ['cgs2', 'var(--accent)', 'CGS2']];
      const res = { cgs: [], mgs: [], cgs2: [] };
      for (let n = 2; n <= nMax; n++) { const A = mat(n); vs.forEach(([v]) => res[v].push([n, Math.max(orthLoss(gramSchmidt(A, v)), 1e-17)])); }
      const draw = n => {
        const at = v => res[v][n - 2][1], ok = at('cgs') >= 0.5 && res.cgs[n - 3][1] < 0.5;
        out.innerHTML = ui.plot({ x: [2, nMax], y: [1e-17, 10], ylog: true, xticks: [2, 5, 8, 11, 14, 17, 20], xlabel: 'aantal kolommen n', ylabel: '‖I − QᵀQ‖', height: 240, aria: 'verlies aan orthogonaliteit per n',
          series: [...vs.map(([v, color, label]) => ({ pts: res[v], color, label, marker: true, r: 2.5 })),
            { pts: [[2, 0.5], [nMax, 0.5]], color: 'var(--muted)', dash: '4 3', width: 1.2, label: '0.5' },
            ...vs.map(([v, color]) => ({ pts: [[n, at(v)]], noLine: true, marker: true, r: 6, color }))] })
          + `<div class="scroll-x"><table class="data" aria-label="verlies bij de gekozen n"><thead><tr><th>n = ${n}</th><th>CGS</th><th>MGS</th><th>CGS2</th></tr></thead><tbody><tr><td>‖I − QᵀQ‖<sub>F</sub></td><td>${fmt(at('cgs'), 1, 'exp')}</td><td>${fmt(at('mgs'), 1, 'exp')}</td><td>${fmt(at('cgs2'), 1, 'exp')}</td></tr></tbody></table></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij n = ${n} is het verlies van CGS ${nl(at('cgs'), 2)}, de kolommen van Q̂ zijn niet meer orthogonaal. MGS zit nog op ${fmt(at('mgs'), 1, 'exp')}, CGS2 op machineprecisie.`
            : at('cgs') >= 0.5
              ? `Bij n = ${n} is CGS al volledig onbruikbaar. De grens ligt lager.`
              : `Bij n = ${n} is het verlies van CGS ${fmt(at('cgs'), 1, 'exp')}. Q̂ is nog ${at('cgs') < 1e-8 ? 'bijna' : 'min of meer'} orthogonaal.`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 2, max: nMax, step: 1, value: 6, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 11));
      draw(6);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(n=11\) is de klassieke \(\hat Q\) onbruikbaar. De monomen \(x^j\) lijken voor grote \(j\) sterk op elkaar. Een nieuwe kolom \(a_j\) ligt dan bijna in de ruimte van de vorige kolommen, en de rest \(v_j\) in (2.22) is veel kleiner dan \(a_j\). Die rest ontstaat door gevaarlijke aftrekkingen, dus de afrondingsfouten wegen zwaar door. Bij MGS is het verlies nog aanwezig, maar minder uitgesproken. Bij \(n=11\) haalt MGS nog ongeveer \(10^{-9}\). Wiskundig doen beide algoritmes hetzelfde. Het verschil zit enkel in regel 4. Met één extra orthogonalisatieronde blijft het verlies op machineprecisie, voor elke \(n\) in de demo. Twee keer is genoeg.</p></div>`);

    ui.quiz(root, { q: 'Welk verschil is er tussen Algoritme 1 en Algoritme 2?',
      opts: ['MGS gebruikt een andere normalisatie in regel 7', 'MGS berekent rᵢⱼ als inproduct met de huidige rest vⱼ in plaats van met aⱼ', 'MGS heeft ongeveer twee keer zoveel bewerkingen nodig'], correct: 1,
      why: 'Enkel regel 4 verschilt. Wiskundig geven beide hetzelfde; in eindige precisie verliest MGS minder orthogonaliteit. De kost is voor beide ∼2mn².' });
  },
  kern: [
    tex`Een geneste orthonormale basis (2.17) is hetzelfde als een onvolledige QR-factorisatie \(A=\hat Q\hat R\) met \(\hat Q^*\hat Q=I_n\) en \(\hat R\) bovendriehoeks (2.18)–(2.19). Met \(r_{jj}\gt0\) is ze uniek.`,
    tex`Volledige QR: \(A=QR\) met \(Q\) unitair \(m\times m\) en \(R=\left[\begin{smallmatrix}\hat R\\0\end{smallmatrix}\right]\) (2.21).`,
    tex`Gram-Schmidt: \(r_{ij}=q_i^*a_j\), \(v_j=a_j-\sum_{i\lt j}r_{ij}q_i\) \(=(I-Q_{j-1}Q_{j-1}^*)a_j\) (2.22), \(r_{jj}=\|v_j\|_2\), \(q_j=v_j/r_{jj}\).`,
    tex`Klassiek (2.23) verliest snel orthogonaliteit bij een schevere basis; gewijzigd (2.24) rekent \(r_{ij}=q_i^*v_j\) met de huidige rest en is beter. Herorthogonalisatie ("twee keer is genoeg") herstelt orthogonaliteit tot machineprecisie.`,
    tex`Kost \(\sim2mn^2\); ideaal voor \(m\gg n\) en voor een basis die stap voor stap groeit (Arnoldi).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de onvolledige QR-factorisatie van \(A\) met kolommen \(a_1=[1\ 1\ 0]^T\) en \(a_2=[1\ 0\ 1]^T\) met Gram-Schmidt.</p>`,
      a: tex`<p>\(r_{11}=\sqrt2\), \(q_1=\tfrac1{\sqrt2}[1\ 1\ 0]^T\). \(r_{12}=q_1^Ta_2=\tfrac1{\sqrt2}\).</p>
<p>\(v_2=a_2-\tfrac12[1\ 1\ 0]^T=[\tfrac12\ \ {-\tfrac12}\ \ 1]^T\), \(r_{22}=\sqrt{3/2}\), \(q_2=\tfrac1{\sqrt6}[1\ \ {-1}\ \ 2]^T\).</p>
<p>Dus \(\hat R=\begin{bmatrix}\sqrt2&1/\sqrt2\\0&\sqrt{3/2}\end{bmatrix}\). Controle: \(q_1^Tq_2=0\).</p>` },
    { t: 'begrip', q: tex`<p>Toon aan dat (2.23) en (2.24) in exacte rekenkunde gelijk zijn, voor \(k=3\).</p>`,
      a: tex`$$\begin{aligned}(I-q_2q_2^*)(I-q_1q_1^*)&=I-q_1q_1^*-q_2q_2^*\\&\quad+q_2(q_2^*q_1)q_1^*.\end{aligned}$$
<p>De laatste term is nul omdat \(q_2^*q_1=0\). Wat overblijft is \(I-Q_2Q_2^*=I-P_{\langle q_1,q_2\rangle}\).</p>` },
    { t: 'begrip', q: tex`<p>Wat gebeurt er in Gram-Schmidt als \(a_3\) een lineaire combinatie is van \(a_1\) en \(a_2\)? Wat zie je in de praktijk?</p>`,
      a: tex`<p>In exacte rekenkunde is \(v_3=0\), dus \(r_{33}=0\) en \(q_3=v_3/r_{33}\) is niet gedefinieerd. In eindige precisie is \(v_3\) een kleine vector die enkel uit afrondingsfouten bestaat: \(q_3\) wijst dan in een willekeurige richting, die meestal niet loodrecht staat op \(q_1,q_2\). Een kleine \(r_{jj}\) is het alarmsignaal.</p>` },
    { t: 'examen', q: tex`<p>Leg uit waarom klassiek Gram-Schmidt orthogonaliteit verliest, waarom gewijzigd Gram-Schmidt beter doet, en hoe je het verlies helemaal kan wegwerken. Wanneer zou je Gram-Schmidt verkiezen boven Householder?</p>`,
      a: tex`<p>In (2.22) trek je van \(a_j\) zijn projectie af. Ligt \(a_j\) bijna in de vorige ruimte, dan is de rest klein: de aftrekking is gevaarlijk en de relatieve fout op \(v_j\) groot. Bovendien worden de \(r_{ij}\) berekend met de oorspronkelijke \(a_j\), zodat fouten in de richting van vroegere \(q_i\) niet meer weggewerkt worden.</p>
<p>MGS rekent \(r_{ij}=q_i^*v_j\) met de huidige rest, dus elke projectie verwijdert ook de fout die eerder in die richting sloop; het verlies groeit dan ongeveer met \(\kappa(A)\) in plaats van \(\kappa(A)^2\). Herorthogonalisatie (CGS2) brengt het tot op machineprecisie.</p>
<p>Gram-Schmidt verkies je als \(m\gg n\), als enkel \(\hat Q\) nodig is, of als de kolommen één voor één binnenkomen (Krylov, Arnoldi).</p>` },
  ],
});
