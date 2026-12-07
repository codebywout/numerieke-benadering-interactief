/* =====================================================================
   Hoofdstuk 2 · stap 1: Orthogonale en scheve basissen (§2.1)
   ===================================================================== */
lessons.push({
  id: 'h2-basissen', title: 'Orthogonale en scheve basissen',
  lead: 'Met loodrechte basisvectoren is rekenen eenvoudig en stabiel. Bijna evenwijdige basisvectoren maken een kleine fout groot.',
  build(root) {
    add(root, B('intuitie', ': waar gaat dit hoofdstuk over?', tex`<p>Een vector is een lijst getallen, te tekenen als een pijl. Je kiest enkele toegestane richtingen en zoekt de combinatie daarvan die het dichtst bij je vector ligt. <b>Loodrechte</b> richtingen maken dat rekenwerk eenvoudig en stabiel; <b>scheve</b> richtingen maken het ziek: een kleine meetfout wordt een groot antwoord. De QR-factorisatie is het recept dat van scheve richtingen loodrechte maakt.</p>`));
    add(root, tex`<div class="prose">
<p>We werken in \(\mathbb{C}^m\) met het inwendig product en de bijbehorende 2-norm</p>
$$(x,y)=x^*y=\sum_{i=1}^m\overline{x}_iy_i,\qquad\|x\|_2=\sqrt{x^*x}=\sqrt{\textstyle\sum_i|x_i|^2},$$
<p>met \(x^*\) de complex toegevoegde getransponeerde (appendix A). Alles geldt ook in \(\mathbb{R}^m\); de algoritmen geven reële uitvoer bij reële invoer, en de tekeningen zijn reëel.</p>
<h2>Basis en grammatrix</h2>
<p>Vectoren \(a_1,\dots,a_n\) (\(n\le m\)) vormen een basis van de deelruimte \(\mathcal D\) als ze lineair onafhankelijk zijn en</p>
$$\langle a_1,\dots,a_n\rangle:=\Big\{\sum_{i=1}^nc_ia_i:c_i\in\mathbb{C}\Big\}=\mathcal D. \tag{2.1}$$
<p>Met \(A=[a_1\ \cdots\ a_n]\) is dat \(R(A)=\mathcal D\) (het bereik of de kolomruimte). De basis heet <b>orthogonaal</b> (of <b>orthonormaal</b>) als de \(a_i\) onderling loodrecht staan (en lengte 1 hebben), anders <b>scheef</b> (Definitie 2.1.1).</p>
<p>Schrijf twee vectoren van \(\mathcal D\) in de basis:</p>
$$v=Ac=\sum_ic_ia_i,\qquad w=Ad=\sum_id_ia_i. \tag{2.2}$$
<p>Dan is \(v^*w=c^*Gd\), met de <b>grammatrix</b></p>
$$G=\begin{bmatrix}a_1^*a_1&\cdots&a_1^*a_n\\\vdots&\ddots&\vdots\\a_n^*a_1&\cdots&a_n^*a_n\end{bmatrix}=A^*A. \tag{2.3}$$</div>`);
    add(root, tex`<div class="prose"><h2>Drie voordelen van een orthogonale basis</h2>
<p><b>1. Inproduct en norm op de coëfficiënten.</b> Bij een orthogonale basis is \(G\) diagonaal, bij een orthonormale basis \(G=I_n\). Dan is \(v^*w=c^*d\) en</p>
$$\|v\|_2=\|c\|_2. \tag{2.4}$$
<p><b>2. Coëfficiënten zonder stelsel.</b> Vermenigvuldig \(v=\sum_ic_ia_i\) links met \(a_j^*\), voor \(j=1,\dots,n\):</p>
$$Gc=A^*v. \tag{2.5}$$
<p>In het algemeen moet je dus een stelsel oplossen (later: het normaalstelsel). Bij een orthogonale basis valt het uiteen in losse vergelijkingen:</p>
$$c_j=\frac{a_j^*v}{a_j^*a_j}=\frac{a_j^*v}{\|a_j\|_2^2},$$
<p>en bij een orthonormale basis gewoon \(c_j=a_j^*v\).</p>
<p><b>3. Numerieke stabiliteit.</b> \(v=Ac\) uitrekenen uit gegeven \(c\) is een matrix-vectorproduct met relatief conditiegetal begrensd door \(\kappa(A)=\|A\|_2\|A^+\|_2\) (appendix B). De omgekeerde vraag, \(c\) uit \(v\), is slecht geconditioneerd als \(\kappa(G)\) groot is. Bij een orthonormale basis is \(\kappa(A)=\kappa(G)=1\).</p></div>`);
    add(root, B('voorbeeld', ': scheve basis, alle stappen', tex`<p><b>Gegeven.</b> \(a_1=[1\ \ 0]^T\), \(a_2=[1\ \ 1]^T\), \(v=[3\ \ 1]^T\).</p>
<h4>1. Grammatrix</h4>
<p>\(a_1^Ta_2=1\ne0\): scheef. \(G=A^TA=\begin{bmatrix}1&1\\1&2\end{bmatrix}\).</p>
<h4>2. Stelsel (2.5)</h4>
<p>\(A^Tv=[3\ \ 4]^T\), dus \(c_1+c_2=3\) en \(c_1+2c_2=4\): \(c_2=1\), \(c_1=2\). Controle: \(2a_1+a_2=[3\ \ 1]^T\).</p>
<h4>3. De valkuil</h4>
<p>De formule \(c_j=a_j^Tv/\|a_j\|^2\) gaf hier \(3\) en \(2\): fout.</p>
<p><b>Besluit.</b> Die deling geldt enkel bij een orthogonale basis.</p>`));
    add(root, B('voorbeeld', ': dezelfde vector met een orthonormale basis', tex`<p><b>Gegeven.</b> \(v=[3\ \ 1]^T\), \(q_1=[1\ \ 0]^T\), en het stuk van \([1\ \ 1]^T\) loodrecht op \(q_1\).</p>
<h4>Uitwerking</h4>
<p>\([1\ \ 1]^T-(q_1^T[1\ \ 1]^T)\,q_1=[0\ \ 1]^T\), met lengte 1, dus \(q_2=[0\ \ 1]^T\). Nu is \(G=I\), \(q_1^Tv=3\), \(q_2^Tv=1\): \(v=3q_1+q_2\). Controle met (2.4): \(3^2+1^2=10=\|v\|_2^2\).</p>
<p><b>Besluit.</b> De vector is dezelfde; enkel de coëfficiënten hangen van de basis af.</p>`));

    add(root, tex`<div class="prose"><h2>Voorbeeld 2.1: bijna evenwijdige basisvectoren</h2>
<p>Neem de deelruimte \(\mathcal D=\{v\in\mathbb{R}^3:v_2=v_3\}\) met basis</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\qquad a_2=\begin{bmatrix}1\\\eta\\\eta\end{bmatrix},\qquad\eta\gt0. \tag{2.6}$$
<p>Voor kleine \(\eta\) wijzen beide bijna dezelfde kant op. De vector \(v=[1\ \ 1\ \ 1]^T\) wordt</p>
$$v=\underbrace{\Big(1-\frac1\eta\Big)}_{c_1}a_1+\underbrace{\frac1\eta}_{c_2}a_2. \tag{2.7}$$
<p>Voor \(\eta=10^{-4}\): \(c_1=-9999\), \(c_2=10000\). Twee grote getallen van tegengesteld teken die elkaar bijna opheffen: een <b>gevaarlijke aftrekking</b> (catastrophic cancellation). Een relatieve fout van 1% op \(c_1\) geeft een relatieve fout van \(99.99/\sqrt3\approx58\) op \(v\). Met de orthonormale basis \(q_1=[1\ 0\ 0]^T\), \(q_2=[0\ \ \tfrac1{\sqrt2}\ \ \tfrac1{\sqrt2}]^T\) is \(v=q_1+\sqrt2\,q_2\), en geeft 1% fout op de eerste coëfficiënt slechts \(0.01/\sqrt3\) relatieve fout op \(v\).</p></div>`);

    // ---- demo: eta ----
    add(root, tex`<div class="prose"><h2>Demo, hoe scheef mag een basis zijn?</h2>
<p><b>De vraag.</b> Neem de basis (2.6) en \(v=[1\ 1\ 1]^T\). Je maakt een fout van 1% op de eerste coëfficiënt \(c_1\). Hoe klein mag \(\eta\) worden zodat de relatieve fout op \(v\) onder 10% blijft?</p>
<p><b>Wat je ziet.</b> Links de relatieve fout op \(v\) als functie van \(\eta\), voor de scheve basis (oranje) en voor de orthonormale basis \(q_1,q_2\) (blauw). Beide assen zijn logaritmisch. De stippellijn staat op 10%. De stip hoort bij de gekozen \(\eta\). De tabel geeft de getallen van Tabel 2.1 voor die \(\eta\).</p>
<p><b>Probeer dit.</b> Maak \(\eta\) stap voor stap kleiner. Volg de coëfficiënten \(c_1\) en \(c_2\) in de tabel. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const errSkew = eta => (0.01 * Math.abs(1 - 1 / eta)) / Math.sqrt(3), errOrth = 0.01 / Math.sqrt(3);
      const curve = linspace(-5, 0, 101).map(l => [l, Math.max(1e-4, errSkew(10 ** l))]);
      const draw = le => {
        const eta = 10 ** le, A = [[1, 1], [0, eta], [0, eta]], G = matmul(T(A), A);
        const th = Math.acos(1 / Math.sqrt(1 + 2 * eta * eta)), kA = cond2(A), kG = condSym(G);
        const c1 = 1 - 1 / eta, c2 = 1 / eta, e = errSkew(eta), ok = e <= 0.1 && errSkew(10 ** (le - 0.25)) > 0.1;
        out.innerHTML = ui.plot({ x: [-5, 0], y: [1e-4, 1e3], ylog: true, xticks: [-5, -4, -3, -2, -1, 0], xlabel: 'log₁₀ η', ylabel: 'relatieve fout op v', height: 230, aria: 'relatieve fout op v als functie van eta', series: [
          { pts: curve, color: 'var(--warm)', width: 2, label: 'scheve basis (2.6)' },
          { pts: [[-5, errOrth], [0, errOrth]], color: 'var(--accent)', width: 2, label: 'orthonormale basis' },
          { pts: [[-5, 0.1], [0, 0.1]], color: 'var(--muted)', dash: '4 3', width: 1.2, label: '10%' },
          { pts: [[le, Math.max(1e-4, e)]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : e > 0.1 ? 'var(--hot)' : 'var(--warm)' }] })
          + `<div class="scroll-x"><table class="data" aria-label="Tabel 2.1 voor de gekozen eta"><thead><tr><th>η</th><th>hoek θ</th><th>κ(A)</th><th>κ(G)</th><th>c₁</th><th>c₂</th></tr></thead><tbody>
          <tr><td>${eta.toExponential(1)}</td><td>${th.toExponential(2)}</td><td>${kA.toExponential(2)}</td><td>${kG.toExponential(2)}</td><td>${fmt(c1, 4, 'exp')}</td><td>${fmt(c2, 4, 'exp')}</td></tr></tbody></table></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij η = ${nl(eta, 3)} is de fout op v ${nl(100 * e, 1)}%. Nog een stap kleiner en ze gaat boven 10%. De grens ligt bij η ≈ 0.055.`
            : e > 0.1
              ? `Bij η = ${eta.toExponential(1)} wordt 1% fout op c₁ een fout van ${nl(100 * e, 0)}% op v. Dat is te veel. Maak η groter.`
              : `Bij η = ${nl(eta, 3)} wordt 1% fout op c₁ een fout van ${nl(100 * e, 1)}% op v. Dat mag nog. Maak η kleiner.`, ok);
      };
      const sl = ui.slider(c, { label: 'log₁₀ η', min: -5, max: 0, step: 0.25, value: -0.5, fmt: v => v.toFixed(2) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, -1.25));
      draw(-0.5);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De grens ligt bij \(\eta\approx0.055\). Daar is \(|c_1|=1/\eta-1\approx17\), en \(0.01\cdot17/\sqrt3\approx0.1\). Voor kleinere \(\eta\) groeit de fout op \(v\) als \(1/\eta\). De coëfficiënten worden groot en heffen elkaar bijna op. Een kleine fout op één ervan blijft dan als grote fout over. Bij de orthonormale basis blijft de fout \(0.0058\), hoe klein \(\eta\) ook is. De tabel toont het in conditiegetallen. Voor kleine \(\eta\) is \(\theta\approx\sqrt2\,\eta\), \(\kappa(A)\approx\sqrt2/\eta\) en \(\kappa(G)\approx2/\eta^2=\kappa(A)^2\). Wie via de grammatrix rekent, kwadrateert de conditie.</p></div>`);

    add(root, B('voorbeeld', ': conditie van A en G bij η = 0.1', tex`<p><b>Gegeven.</b> (2.6) met \(\eta=0.1\).</p>
<h4>1. Grammatrix</h4>
$$G=A^TA=\begin{bmatrix}1&1\\1&1.02\end{bmatrix}.$$
<h4>2. Eigenwaarden</h4>
<p>De wortels van \(\lambda^2-2.02\lambda+0.02=0\) zijn \(\lambda_\pm=\frac{2.02\pm\sqrt{4.0004}}2\approx2.01005\) en \(0.00995\), dus \(\kappa(G)=\lambda_+/\lambda_-\approx202\).</p>
<h4>3. Conditie van \(A\)</h4>
<p>De singuliere waarden van \(A\) zijn \(\sqrt{\lambda_\pm}\), dus \(\kappa(A)=\sqrt{\kappa(G)}\approx14.2\).</p>
<p><b>Besluit.</b> Altijd geldt \(\kappa(A^*A)=\kappa(A)^2\): wie via de grammatrix rekent, kwadrateert de conditie.</p>`));
    add(root, B('voorbeeld', ': 1% fout bij η = 0.001', tex`<p><b>Gegeven.</b> \(v=[1\ 1\ 1]^T\) en (2.7) met \(\eta=10^{-3}\).</p>
<h4>1. Scheve basis</h4>
<p>\(c_1=-999\), \(c_2=1000\). Verstoor \(c_1\) tot \(-999\cdot1.01=-1008.99\). Dan is \(c_1a_1+c_2a_2=[-8.99\ \ 1\ \ 1]^T\): de fout is \([-9.99\ \ 0\ \ 0]^T\), relatieve fout \(9.99/\sqrt3\approx5.77\).</p>
<h4>2. Orthonormale basis</h4>
<p>\(v=q_1+\sqrt2\,q_2\). 1% fout op de eerste coëfficiënt geeft fout \([0.01\ \ 0\ \ 0]^T\), relatieve fout \(\approx0.0058\).</p>
<p><b>Besluit.</b> De scheve basis blaast een procentfout op tot 577%, de orthonormale niet.</p>`));
    add(root, tex`<div class="prose"><h2>Voorbeeld 2.2: de Krylovbasis</h2>
<p>Het algoritme van Arnoldi (hoofdstuk 9) zoekt eigenvectoren in de Krylovruimte \(\mathcal K_n(M,v_0)=\langle v_0,Mv_0,\dots,M^{n-1}v_0\rangle\). De voor de hand liggende basis \(A_n=\big[\tfrac{v_0}{\|v_0\|}\ \ \tfrac{Mv_0}{\|Mv_0\|}\ \cdots\big]\) heeft kolommen van lengte 1, maar ze worden snel bijna evenwijdig: ze draaien allemaal naar de dominante eigenvector. Met \(M\in\mathbb{R}^{102\times102}\) en eigenwaarden \(200,150,100,99,\dots,1\) (zodat \(\kappa(M)=200\)):</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data"><thead><tr><th>\(n\)</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody>
<tr><td>\(\kappa(A_n)\)</td><td>\(1.9\cdot10^2\)</td><td>\(1.1\cdot10^3\)</td><td>\(9.8\cdot10^3\)</td><td>\(9.8\cdot10^4\)</td><td>\(9.9\cdot10^5\)</td><td>\(1.0\cdot10^7\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Daarom bouwt Arnoldi een <b>orthogonale</b> basis van de Krylovruimte. Hoe je dat doet, is het onderwerp van de volgende stappen; eerst hebben we projectoren nodig.</p></div>`);
    ui.quiz(root, { q: 'De basis \\(a_1,a_2\\) is orthogonaal maar niet genormeerd, met \\(\\|a_1\\|_2=2\\). Wat is de coëfficiënt \\(c_1\\) van \\(v\\) in die basis?',
      opts: ['\\(a_1^*v\\)', '\\(a_1^*v/2\\)', '\\(a_1^*v/4\\)'], correct: 2,
      why: 'Bij een orthogonale basis is \\(c_j=a_j^*v/\\|a_j\\|_2^2\\). Hier is \\(\\|a_1\\|_2^2=4\\).' });
  },
  kern: [
    tex`Grammatrix (2.3): \(G=A^*A\). Inproducten: \(v^*w=c^*Gd\). Coëfficiënten: \(Gc=A^*v\) (2.5).`,
    tex`Orthogonale basis: \(G\) diagonaal, \(c_j=a_j^*v/\|a_j\|_2^2\). Orthonormaal: \(G=I\), \(c_j=a_j^*v\) en \(\|v\|_2=\|c\|_2\) (2.4).`,
    tex`Een scheve basis maakt \(c\mapsto v\) slecht geconditioneerd (\(\kappa(A)\) groot) en \(v\mapsto c\) nog slechter (\(\kappa(G)=\kappa(A)^2\)).`,
    tex`Voorbeeld 2.1: \(a_2=[1\ \eta\ \eta]^T\) bijna evenwijdig aan \(a_1\): grote coëfficiënten met tegengesteld teken, gevaarlijke aftrekking, \(\kappa(A)\approx\sqrt2/\eta\).`,
    tex`Voorbeeld 2.2: de Krylovbasis wordt snel bijna afhankelijk; Arnoldi orthogonaliseert daarom.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal de coëfficiënten van \(v=[5\ \ 1]^T\) in de basis \(a_1=[1\ \ 1]^T\), \(a_2=[1\ \ -1]^T\). Is die basis orthogonaal? Controleer (2.4).</p>`,
      a: tex`<p>\(a_1^Ta_2=0\): orthogonaal (niet genormeerd, \(\|a_j\|^2=2\)). \(c_1=6/2=3\), \(c_2=4/2=2\). Controle: \(3a_1+2a_2=[5\ \ 1]^T\).</p>
<p>(2.4) geldt enkel bij een orthonormale basis: \(\|v\|^2=26\), terwijl \(c_1^2+c_2^2=13\). Met \(G=2I\) is \(\|v\|^2=c^TGc=2\cdot13=26\). ✓</p>` },
    { t: 'reken', q: tex`<p>Bereken voor basis (2.6) met \(\eta=0.01\) de coëfficiënten van \(v=[1\ 1\ 1]^T\) en de relatieve fout op \(v\) als \(c_1\) 1% fout heeft.</p>`,
      a: tex`<p>\(c_1=1-100=-99\), \(c_2=100\). Fout op \(c_1\): \(0.99\), dus fout op \(v\): \([0.99\ 0\ 0]^T\). Relatieve fout \(0.99/\sqrt3\approx0.57\): 57%.</p>` },
    { t: 'begrip', q: tex`<p>Toon aan dat \(\kappa(G)=\kappa(A)^2\) voor \(G=A^*A\) met \(A\) van volle kolomrang.</p>`,
      a: tex`<p>Met de singulierewaardenontbinding \(A=U\Sigma V^*\) is \(G=V\Sigma^*\Sigma V^*\): de eigenwaarden van \(G\) zijn \(\sigma_i^2\). \(G\) is Hermitisch positief definiet, dus \(\kappa(G)=\sigma_1^2/\sigma_n^2\) \(=(\sigma_1/\sigma_n)^2=\kappa(A)^2\).</p>` },
    { t: 'examen', q: tex`<p>Leg met Voorbeeld 2.1 uit waarom het werken met een scheve basis numeriek gevaarlijk is, en wat een orthonormale basis daaraan verandert.</p>`,
      a: tex`<p>Bij bijna evenwijdige basisvectoren moet je, om een gewone vector als \(v=[1\ 1\ 1]^T\) te maken, twee grote, bijna gelijke vectoren met tegengesteld teken optellen. Een kleine relatieve fout op een coëfficiënt is dan een grote absolute fout, die na de aftrekking blijft staan: een gevaarlijke aftrekking. Formeel: \(\kappa(A)\approx\sqrt2/\eta\) is groot. Bij een orthonormale basis is \(\kappa=1\), zijn de coëfficiënten nooit groter dan \(\|v\|\) (want \(\|c\|=\|v\|\)), en blijft een relatieve fout op de coëfficiënten even groot op \(v\).</p>` },
  ],
});
