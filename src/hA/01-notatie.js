/* =====================================================================
   Bijlage A · stap 1: Elementaire definities en notaties (§A.1)
   ===================================================================== */
lessons.push({
  id: 'hA-notatie', title: 'Notaties en complexe matrices',
  lead: 'Het woordenboek van de cursus: complexe getallen, vectoren en matrices, twee manieren om Ax te lezen, en het verschil tussen de getransponeerde en de complex toegevoegd getransponeerde.',
  build(root) {
    add(root, tex`<div class="prose"><p>Deze bijlage is geen nieuw hoofdstuk maar een naslagwerk: lees ze wanneer een teken in de cursus onbekend is. We herhalen de terminologie en tonen hoe definities voor reële matrices veralgemenen naar complexe.</p>
<h2>Complexe getallen</h2>
<p>Voor \(a=x+\mathrm iy\in\mathbb C\), met \(x,y\in\mathbb R\), is \(\bar a=x-\mathrm iy\) het <b>complex toegevoegde</b> en \(|a|=\sqrt{x^2+y^2}\) de <b>modulus</b>. Voor \(a\neq0\) is de <b>polaire vorm</b> uniek:</p>
$$a=|a|e^{\mathrm i\theta}=|a|(\cos\theta+\mathrm i\sin\theta),\qquad\theta\in(-\pi,\pi],$$
<p>met \(\theta\) het <b>argument</b> van \(a\). Er geldt \(a\bar a=|a|^2\).</p></div>`);
    add(root, B('voorbeeld', ': modulus en argument van 1 + i', tex`<p><b>Gegeven.</b> \(a=1+\mathrm i\).</p>
<p>\(|a|=\sqrt{1^2+1^2}=\sqrt2\) en \(\theta=\pi/4\), dus \(a=\sqrt2\,e^{\mathrm i\pi/4}\). Verder \(\bar a=1-\mathrm i\), met \(|\bar a|=|a|\) en argument \(-\pi/4\); \(a\bar a=1+1=2=|a|^2\).</p>
<p><b>Besluit.</b> De polaire vorm volgt uniek uit modulus en argument in \((-\pi,\pi]\).</p>`));
    add(root, tex`<div class="prose"><h2>Vectoren en matrices</h2>
<p>Een vector \(x\in\mathbb C^n\) is een kolom met componenten \(x_1,\dots,x_n\in\mathbb C\). Een matrix \(A\in\mathbb C^{m\times n}\) heeft elementen \(a_{ij}\), met \(i=1,\dots,m\) en \(j=1,\dots,n\); we schrijven ook \(A=[a_1\ a_2\ \cdots\ a_n]\), met \(a_j\in\mathbb C^m\) de \(j\)-de kolom.</p>
<p><b>A werkt op x.</b> Een matrix stelt een lineaire afbeelding voor:</p>
$$A:\mathbb C^n\to\mathbb C^m:x\mapsto b=Ax,\qquad b_i=\sum_{j=1}^na_{ij}x_j.$$
<p><b>x werkt op A.</b> Het product is ook een lineaire combinatie van de kolommen van \(A\), met de componenten van \(x\) als coëfficiënten:</p>
$$x:\mathbb C^{m\times n}\to\mathbb C^m:A\mapsto b=Ax=\sum_{j=1}^nx_ja_j. \tag{A.1}$$
<p>Voor \(A\in\mathbb C^{m\times l}\) en \(B\in\mathbb C^{l\times n}\) is \(C=AB\in\mathbb C^{m\times n}\) met \(c_{ij}=\sum_{k=1}^la_{ik}b_{kj}\). Ook hier: kolom \(j\) van \(C\) is een lineaire combinatie van de kolommen van \(A\), met de coëfficiënten uit kolom \(j\) van \(B\).</p></div>`);
    add(root, B('voorbeeld', ': de kolominterpretatie van Ax', tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,2)\) en \((3,4)\), en \(x=(1,-1)^T\).</p>
<h4>Kolommen</h4>
<p>\(Ax=1\cdot(1,3)^T+(-1)\cdot(2,4)^T\) \(=(-1,-1)^T\).</p>
<h4>Rijen</h4>
<p>\(b_1=1\cdot1+2\cdot(-1)=-1\) en \(b_2=3\cdot1+4\cdot(-1)=-1\).</p>
<p><b>Besluit.</b> \(Ax\) is de lineaire combinatie van de kolommen met coëfficiënten uit \(x\). Die lezing maakt meteen duidelijk dat \(Ax\) altijd in de kolomruimte ligt.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, Ax als combinatie van kolommen</h2>
<p><b>De vraag.</b> Neem de singuliere matrix met \(a_2=2a_1\). Zoek coëfficiënten \(x\neq0\) zodat \(Ax=0\).</p>
<p><b>Wat je ziet.</b> De kolommen \(a_1\) en \(a_2\) zijn gestippeld. Daarop staan \(x_1a_1\) (blauw) en, vanaf de punt daarvan, \(x_2a_2\) (oranje). De som is \(b=Ax\) (rood).</p>
<p><b>Probeer dit.</b> Kies eerst de matrix met rijen \((1,2)\) en \((3,4)\) en kijk hoe \(b\) door het hele vlak beweegt. Kies dan de singuliere matrix en zoek een \(x\) waarbij de oranje pijl terugkeert naar de oorsprong. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const mats = { vb: [[1, 2], [3, 4]], rot: [[0, -1], [1, 0]], sch: [[1, 1], [0, 1]], sing: [[1, 2], [0.5, 1]] };
      let mk = 'sing';
      const x = [1, 1];
      const draw = () => {
        const A = mats[mk], a1 = [A[0][0], A[1][0]], a2 = [A[0][1], A[1][1]], p1 = a1.map(v => v * x[0]), p2 = a2.map(v => v * x[1]), b = [p1[0] + p2[0], p1[1] + p2[1]];
        const R = Math.max(3, Math.ceil(1.15 * Math.max(...[...a1, ...a2, ...p1, ...b].map(Math.abs))));
        const nul = Math.hypot(...b) < 1e-9, xnul = Math.hypot(...x) < 1e-9, ok = mk === 'sing' && nul && !xnul;
        out.innerHTML = plane({ R, label: 'kolommen en Ax', arrows: [{ v: a1, c: 'var(--accent)', w: 1.4, dash: '4 3', t: 'a₁' }, { v: a2, c: 'var(--warm)', w: 1.4, dash: '4 3', t: 'a₂' },
          { v: p1, c: 'var(--accent)', t: 'x₁a₁', mid: true }, { v: p2, from: p1, c: 'var(--warm)', t: 'x₂a₂', mid: true }, { v: b, c: 'var(--hot)', w: 3, t: 'b' }] })
          + DEMO.note(ok
            ? `Gevonden. Met x = ${vstr(x)} is Ax = 0 terwijl x ≠ 0. Deze x ligt in de nulruimte.`
            : `b = ${pn(x[0], 2)}·${vstr(a1, 1)} + ${pn(x[1], 2)}·${vstr(a2, 1)} = ${vstr(b)}.${mk === 'sing' ? ' Hoe je x ook kiest, b blijft op de rechte door a₁.' : nul && xnul ? ' Kies een x verschillend van 0.' : ''}`, ok);
      };
      const sel = ui.select(c, 'matrix A', [{ v: 'vb', t: 'rijen (1,2), (3,4)' }, { v: 'rot', t: 'rotatie' }, { v: 'sch', t: 'schuiving' }, { v: 'sing', t: 'a₂ = 2a₁' }], v => { mk = v; draw(); }, mk);
      const s1 = ui.slider(c, { label: 'x₁', min: -2, max: 2, step: 0.25, value: x[0], fmt: v => nl(v, 2) }, v => { x[0] = v; draw(); });
      const s2 = ui.slider(c, { label: 'x₂', min: -2, max: 2, step: 0.25, value: x[1], fmt: v => nl(v, 2) }, v => { x[1] = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(sel, 'sing'); DEMO.setSlider(s1, 2); DEMO.setSlider(s2, -1); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(x=(2,-1)\) is \(Ax=2a_1-a_2=0\). Elk veelvoud van \((2,-1)\) werkt ook, bijvoorbeeld \((-1,\tfrac12)\). Bij de singuliere matrix liggen \(a_1\) en \(a_2\) op één rechte. Elke combinatie \(Ax\) blijft dan op die rechte, de kolomruimte. Bij de drie andere matrices zijn de kolommen onafhankelijk, en is \(Ax=0\) enkel voor \(x=0\). De volgende les noemt die verzamelingen de kolomruimte en de nulruimte.</p></div>`);
    add(root, tex`<div class="prose"><h2>Transponeren en complex toevoegen</h2>
<p>De <b>getransponeerde</b> van \(x\in\mathbb C^{n\times1}\) is de rijvector \(x^T=[x_1\ \cdots\ x_n]\); de <b>complex toegevoegd getransponeerde</b> is \(x^*=[\bar x_1\ \cdots\ \bar x_n]\). Voor een matrix: \((A^T)_{ij}=a_{ji}\) en \((A^*)_{ij}=\bar a_{ji}\), beide in \(\mathbb C^{n\times m}\). Er geldt</p>
$$\begin{aligned}&(Ax)^*=x^*A^*,\quad(AB)^*=B^*A^*,\\&(Ax)^T=x^TA^T,\quad(AB)^T=B^TA^T.\end{aligned}$$
<p>Een matrix is <b>vierkant</b> als \(m=n\). Een vierkante \(A\) is <b>Hermitiaans</b> als \(A^*=A\) en <b>symmetrisch</b> als \(A^T=A\). Voor reële \(A\) is \(A^*=A^T\), en vallen beide begrippen samen.</p></div>`);
    add(root, B('voorbeeld', ': (AB)* = B*A* narekenen', tex`<p><b>Gegeven.</b> \(A\) met rijen \((\mathrm i,1)\) en \((0,2)\); \(B\) met rijen \((1,0)\) en \((\mathrm i,1)\).</p>
<h4>1. AB en (AB)*</h4>
<p>\(AB\) heeft rijen \((\mathrm i+\mathrm i,\,1)=(2\mathrm i,1)\) en \((2\mathrm i,2)\). Transponeren en toevoegen: \((AB)^*\) heeft rijen \((-2\mathrm i,-2\mathrm i)\) en \((1,2)\).</p>
<h4>2. B*A*</h4>
<p>\(B^*\) heeft rijen \((1,-\mathrm i)\) en \((0,1)\); \(A^*\) heeft rijen \((-\mathrm i,0)\) en \((1,2)\). Eerste rij van \(B^*A^*\): \((1\cdot(-\mathrm i)+(-\mathrm i)\cdot1,\ 0+(-\mathrm i)\cdot2)\) \(=(-2\mathrm i,-2\mathrm i)\); tweede rij: \((1,2)\).</p>
<p><b>Besluit.</b> De volgorde draait om, zoals bij de gewone getransponeerde; bij \({}^*\) komt er conjugatie bij.</p>`));
    add(root, B('voorbeeld', ': Hermitiaans of niet', tex`<p><b>Gegeven.</b> \(H\) met rijen \((2,\,1-\mathrm i)\) en \((1+\mathrm i,\,3)\); \(N\) met rijen \((0,1)\) en \((0,0)\).</p>
<p>Bij \(H\) is de diagonaal reëel en zijn de elementen buiten de diagonaal elkaars complex toegevoegde: \(H^*=H\). Bij \(N\) heeft \(N^*\) rijen \((0,0)\) en \((1,0)\), dus \(N^*\neq N\).</p>
<p><b>Besluit.</b> \(H\) is Hermitiaans maar <b>niet</b> symmetrisch (\(H^T\neq H\)). Een Hermitiaanse matrix heeft altijd een reële diagonaal.</p>`));
    ui.quiz(root, { q: 'Welke uitspraak is juist voor A ∈ ℂ^{3×2} en x ∈ ℂ²?',
      opts: ['Ax is een lineaire combinatie van de 2 kolommen van A', 'Ax is een lineaire combinatie van de 3 rijen van A', 'x*A* is een kolomvector', '(Ax)* = A*x*'], correct: 0,
      why: '(A.1): Ax = x₁a₁ + x₂a₂. Verder is x*A* = (Ax)* een rijvector, en de volgorde draait om bij transponeren.' });
  },
  kern: [
    tex`\(\bar a=x-\mathrm iy\), \(|a|=\sqrt{x^2+y^2}\), \(a=|a|e^{\mathrm i\theta}\) met \(\theta\in(-\pi,\pi]\).`,
    tex`\(Ax=\sum_jx_ja_j\) (A.1): een combinatie van de kolommen; kolom \(j\) van \(AB\) is \(Ab_j\).`,
    tex`\((A^*)_{ij}=\bar a_{ji}\); \((AB)^*=B^*A^*\); Hermitiaans: \(A^*=A\); voor reële \(A\) is \(A^*=A^T\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Schrijf \(a=-1+\mathrm i\sqrt3\) in polaire vorm.</p>`,
      a: tex`<p>\(|a|=\sqrt{1+3}=2\); het punt ligt in het tweede kwadrant, \(\theta=2\pi/3\). Dus \(a=2e^{2\pi\mathrm i/3}\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \(Ax\) voor \(A\) met rijen \((2,0,1)\) en \((1,3,-1)\) en \(x=(1,2,3)^T\), eerst per kolom, dan per rij.</p>`,
      a: tex`<p>Per kolom: \(1\cdot(2,1)+2\cdot(0,3)+3\cdot(1,-1)\) \(=(2+0+3,\ 1+6-3)=(5,4)\). Per rij: \(2+0+3=5\) en \(1+6-3=4\).</p>` },
    { t: 'reken', q: tex`<p>Geef \(A^T\) en \(A^*\) voor \(A\) met rijen \((1,\ 2\mathrm i)\) en \((3-\mathrm i,\ 0)\). Is \(A\) Hermitiaans?</p>`,
      a: tex`<p>\(A^T\) heeft rijen \((1,\ 3-\mathrm i)\) en \((2\mathrm i,\ 0)\); \(A^*\) heeft rijen \((1,\ 3+\mathrm i)\) en \((-2\mathrm i,\ 0)\). \(A^*\neq A\): niet Hermitiaans (dan zou \(a_{21}=\overline{a_{12}}=-2\mathrm i\) moeten zijn).</p>` },
    { t: 'begrip', q: tex`<p>Waarom moeten de diagonaalelementen van een Hermitiaanse matrix reëel zijn?</p>`,
      a: tex`<p>\(A^*=A\) betekent \(a_{ij}=\bar a_{ji}\); voor \(i=j\) staat er \(a_{ii}=\bar a_{ii}\), en dat kan enkel als \(a_{ii}\) reëel is.</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat \((AB)^*=B^*A^*\), uitgaande van de definitie van het matrixproduct.</p>`,
      a: tex`<p>\(((AB)^*)_{ij}=\overline{(AB)_{ji}}=\overline{\sum_ka_{jk}b_{ki}}\) \(=\sum_k\bar b_{ki}\bar a_{jk}\) \(=\sum_k(B^*)_{ik}(A^*)_{kj}=(B^*A^*)_{ij}\).</p>` },
  ],
});
