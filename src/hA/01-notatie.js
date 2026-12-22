/* =====================================================================
   Bijlage A · stap 1: Elementaire definities en notaties (§A.1)
   ===================================================================== */
lessons.push({
  id: 'hA-notatie', title: 'Notaties en complexe matrices',
  lead: 'Welke notaties gebruikt de cursus voor getallen, vectoren en matrices? Deze les herhaalt ze, met de nadruk op complexe getallen. Je leert ook Ax op twee manieren lezen.',
  build(root) {
    add(root, tex`<div class="prose"><p>Deze bijlage is een naslagwerk. De meeste begrippen ken je al voor reële matrices. Nieuw is vooral dat alles ook moet werken met complexe getallen.</p><h2>Complexe getallen</h2>
<p>Neem een getal \(a\in\mathbb C\) en schrijf het als \(a=x+\mathrm iy\), met \(x,y\in\mathbb R\) en \(\mathrm i\) de imaginaire eenheid. Dan heet \(\bar a=x-\mathrm iy\) het <b>complex toegevoegde</b> getal van \(a\), en \(|a|=\sqrt{x^2+y^2}\) de <b>modulus</b>. Voor \(a\neq0\) kan je het getal op een unieke manier schrijven in <b>polaire vorm</b>,</p>
$$a=|a|e^{\mathrm i\theta}=|a|(\cos\theta+\mathrm i\sin\theta),$$
<p>met \(\theta\in(-\pi,\pi]\) het <b>argument</b> van \(a\). Er geldt ook \(a\bar a=(x+\mathrm iy)(x-\mathrm iy)=x^2+y^2=|a|^2\).</p>
<p><b>Voorbeeld.</b> Voor \(a=1+\mathrm i\) is \(|a|=\sqrt2\) en \(\theta=\pi/4\), dus \(a=\sqrt2\,e^{\mathrm i\pi/4}\). Verder is \(\bar a=1-\mathrm i\) en \(a\bar a=2=|a|^2\).</p>

<h2>Vectoren en matrices</h2>
<p>Een vector \(x\in\mathbb C^n\) is een kolom met \(n\) componenten.</p>
$$x=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix},\qquad x_i\in\mathbb C,\ i=1,2,\dots,n$$
<p>Een \(m\)-bij-\(n\)-matrix \(A\in\mathbb C^{m\times n}\) heeft elementen \(a_{ij}\in\mathbb C\), met \(i=1,\dots,m\) en \(j=1,\dots,n\). Je kan ze ook per kolom schrijven.</p>
$$A=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}=\begin{bmatrix}a_1&a_2&\cdots&a_n\end{bmatrix}$$
<p>In de tweede schrijfwijze is \(a_j\in\mathbb C^m\) de \(j\)-de kolom van \(A\).</p>

<h2>Twee manieren om Ax te lezen</h2>
<p><b>Per rij.</b> \(A\) werkt in op de vector \(x\) en geeft een nieuwe vector \(b\). Zo is \(A\) een lineaire afbeelding.</p>$$A:\mathbb C^n\to\mathbb C^m:x\mapsto b=Ax,\qquad b_i=\sum_{j=1}^na_{ij}x_j,\ i=1,\dots,m$$
<p><b>Per kolom.</b> \(Ax\) is een lineaire combinatie van de kolommen van \(A\), met de componenten van \(x\) als coëfficiënten.</p>$$x:\mathbb C^{m\times n}\to\mathbb C^m:A=\begin{bmatrix}a_1&\cdots&a_n\end{bmatrix}\mapsto b=Ax=\sum_{j=1}^nx_ja_j \tag{A.1}$$
<p>Beide manieren geven hetzelfde. De tweede maakt veel bewijzen in de cursus eenvoudiger.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b></p>
$$A=\begin{bmatrix}1&2\\3&4\end{bmatrix},\qquad x=\begin{bmatrix}1\\-1\end{bmatrix}$$
<h4>1. Per rij</h4>
$$b_1=1\cdot1+2\cdot(-1)=-1,\qquad b_2=3\cdot1+4\cdot(-1)=-1$$
<h4>2. Per kolom</h4>
$$Ax=1\begin{bmatrix}1\\3\end{bmatrix}-1\begin{bmatrix}2\\4\end{bmatrix}=\begin{bmatrix}-1\\-1\end{bmatrix}$$
<p><b>Besluit.</b> \(Ax\) is altijd een combinatie van de kolommen van \(A\).</p></div><div class="prose"><p>Het product van twee matrices \(A\in\mathbb C^{m\times l}\) en \(B\in\mathbb C^{l\times n}\) is een matrix \(C\in\mathbb C^{m\times n}\) met</p>
$$c_{ij}=\sum_{k=1}^la_{ik}b_{kj}.$$
<p>Ook dit kan je per kolom lezen. Kolom \(j\) van \(C=AB\) is een combinatie van de kolommen van \(A\), met de coëfficiënten uit kolom \(j\) van \(B\).</p><h2>Demo, Ax als combinatie van kolommen</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(x=(2,-1)\), of een veelvoud ervan, is \(Ax=2a_1-a_2=0\). Bij de singuliere matrix liggen \(a_1\) en \(a_2\) op één rechte, en elke \(Ax\) dus ook. Bij de andere matrices is \(Ax=0\) enkel voor \(x=0\).</p><h2>Transponeren en complex toevoegen</h2>
<p>De <b>getransponeerde</b> van een kolomvector \(x\in\mathbb C^n\) is de rijvector \(x^T=[x_1\ \cdots\ x_n]\). De <b>complex toegevoegd getransponeerde</b> is \(x^*=[\bar x_1\ \cdots\ \bar x_n]\). Voor een matrix \(A\in\mathbb C^{m\times n}\) zijn \(A^T\) en \(A^*\) beide \(n\times m\).</p>$$A^T=\begin{bmatrix}a_{11}&a_{21}&\cdots&a_{m1}\\a_{12}&a_{22}&\cdots&a_{m2}\\\vdots&\vdots&\ddots&\vdots\\a_{1n}&a_{2n}&\cdots&a_{mn}\end{bmatrix}$$
$$A^*=\begin{bmatrix}\bar a_{11}&\bar a_{21}&\cdots&\bar a_{m1}\\\bar a_{12}&\bar a_{22}&\cdots&\bar a_{m2}\\\vdots&\vdots&\ddots&\vdots\\\bar a_{1n}&\bar a_{2n}&\cdots&\bar a_{mn}\end{bmatrix}$$
<p>Bij een product draait de volgorde om.</p>
$$\begin{aligned}&(Ax)^*=x^*A^*,\qquad(AB)^*=B^*A^*,\\&(Ax)^T=x^TA^T,\qquad(AB)^T=B^TA^T\end{aligned}$$
<p>Dat volgt uit \(\overline{(AB)_{ji}}=\overline{\sum_ka_{jk}b_{ki}}=\sum_k\bar b_{ki}\,\bar a_{jk}=(B^*A^*)_{ij}\).</p><p>Een matrix is <b>vierkant</b> als \(m=n\). Een vierkante matrix \(A\) is <b>Hermitiaans</b> als \(A^*=A\), en <b>symmetrisch</b> als \(A^T=A\). Is \(A\) een reële matrix, dan is \(A^*=A^T\). Voor reële matrices vallen beide begrippen dus samen.</p>
<p>Een Hermitiaanse matrix heeft altijd een reële diagonaal, want \(a_{ii}=\bar a_{ii}\).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b></p>
$$H=\begin{bmatrix}2&1-\mathrm i\\1+\mathrm i&3\end{bmatrix}$$
<h4>1. Bereken \(H^*\)</h4>
$$H^*=\begin{bmatrix}2&\overline{1+\mathrm i}\\\overline{1-\mathrm i}&3\end{bmatrix}=\begin{bmatrix}2&1-\mathrm i\\1+\mathrm i&3\end{bmatrix}=H$$
<h4>2. Bereken \(H^T\)</h4>
$$H^T=\begin{bmatrix}2&1+\mathrm i\\1-\mathrm i&3\end{bmatrix}\neq H$$
<p><b>Besluit.</b> \(H\) is Hermitiaans, maar niet symmetrisch.</p></div>`);
    ui.quiz(root, { q: 'Welke uitspraak is juist voor A ∈ ℂ^{3×2} en x ∈ ℂ²?',
      opts: ['Ax is een lineaire combinatie van de 2 kolommen van A', 'Ax is een lineaire combinatie van de 3 rijen van A', 'x*A* is een kolomvector', '(Ax)* = A*x*'], correct: 0,
      why: 'Volgens (A.1) is Ax = x₁a₁ + x₂a₂. Verder is x*A* = (Ax)* een rijvector, en de volgorde draait om bij transponeren.' });
  },
});
