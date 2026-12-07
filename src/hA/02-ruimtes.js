/* =====================================================================
   Bijlage A · stap 2: Bereik, nulruimte, rang, inverse (§A.2)
   ===================================================================== */
lessons.push({
  id: 'hA-ruimtes', title: 'Bereik, nulruimte, rang en inverse',
  lead: 'Welke vectoren kan A bereiken, welke stuurt A naar nul, en wanneer kan je terug? Bereik, nulruimte en rang beantwoorden dat; de pseudo-inverse is de inverse voor een matrix die niet vierkant is.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Bereik en nulruimte</h2>
<p>Het <b>bereik</b> of de <b>kolomruimte</b> van \(A\in\mathbb C^{m\times n}\) bevat alle vectoren van de vorm \(Ax\):</p>
$$\mathcal R(A)=\{y\in\mathbb C^m:\exists x\in\mathbb C^n,\ y=Ax\}.$$
<p>Met de <b>lineaire omhulling</b> \(\langle a_1,\dots,a_n\rangle=\{\sum_ic_ia_i:c\in\mathbb C^n\}\) is \(\mathcal R(A)=\langle a_1,\dots,a_n\rangle\), precies wat (A.1) zegt. De <b>nulruimte</b> is</p>
$$\mathcal N(A)=\{x\in\mathbb C^n:Ax=0\}.$$
<p>De <b>rang</b> (kolomrang) is de dimensie van de kolomruimte. Meestal is in de cursus \(m\ge n\), en heet \(A\) van <b>volle rang</b> als de rang \(n\) is: de kolommen zijn lineair onafhankelijk. Er geldt \(\operatorname{rang}(A)+\dim\mathcal N(A)=n\).</p></div>`);
    add(root, B('voorbeeld', ': rang, beeld en nulruimte', tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,2,3)\) en \((2,4,6)\).</p>
<h4>Rang</h4>
<p>Rij 2 is tweemaal rij 1, dus \(\operatorname{rang}(A)=1\) en \(\dim\mathcal N(A)=3-1=2\).</p>
<h4>Nulruimte en beeld</h4>
<p>\(Ax=0\) betekent \(x_1+2x_2+3x_3=0\): een basis is \((-2,1,0)^T\) en \((-3,0,1)^T\). Elke kolom is een veelvoud van \((1,2)^T\), dus \(\mathcal R(A)=\langle(1,2)^T\rangle\).</p>
<p><b>Besluit.</b> \(A^TA\) is \(3\times3\) en singulier, zodat formule (A.2) hieronder niet bestaat; dan gebruik je de definitie via de SVD (§12.1).</p>`));
    add(root, tex`<div class="prose"><h2>Inverse</h2>
<p>De <b>eenheidsmatrix</b> \(I_m\) (of \(I\)) heeft enen op de diagonaal en nullen elders. Een <b>niet-singuliere</b> matrix is een vierkante matrix van volle rang; ze heeft een <b>inverse</b> \(A^{-1}\) met \(AA^{-1}=A^{-1}A=I\). Voor \(A\in\mathbb C^{m\times m}\) zijn equivalent:</p>
<ol><li>\(A\) heeft een inverse \(A^{-1}\);</li><li>\(\operatorname{rang}(A)=m\);</li><li>\(\mathcal R(A)=\mathbb C^m\);</li><li>\(\mathcal N(A)=\{0\}\);</li><li>0 is geen eigenwaarde van \(A\);</li><li>0 is geen singuliere waarde van \(A\).</li></ol>
<p>Verder \((AB)^{-1}=B^{-1}A^{-1}\), en men schrijft \(A^{-*}=(A^{-1})^*=(A^*)^{-1}\) en \(A^{-T}=(A^{-1})^T=(A^T)^{-1}\).</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, wat A met het vlak doet</h2>
<p><b>De vraag.</b> De matrix \(A\) met rijen \((1,2)\) en \((0.5,2)\) is inverteerbaar. Welke waarde van \(a_{22}\) maakt \(A\) singulier? Wat gebeurt er dan met het vlak?</p>
<p><b>Wat je ziet.</b> Een rooster van punten \(x\) (grijs) en hun beelden \(Ax\) (oranje). Het gevulde vlak is het beeld van het eenheidsvierkant. Zijn oppervlakte is \(|\det A|\). Is \(A\) singulier, dan toont de blauwe rechte de kolomruimte en de rode stippellijn de nulruimte.</p>
<p><b>Probeer dit.</b> Verlaag \(a_{22}\) en kijk hoe het vierkant platter wordt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const a = [1, 2, 0.5, 2], grid = [];
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) grid.push([i / 2, j / 2]);
      const draw = () => {
        const [p, q, r, s] = a, det = p * s - q * r, sv = sv22(p, q, r, s);
        const img = grid.map(([x, y]) => [p * x + q * y, r * x + s * y]);
        const rank = sv[0] < EPS ? 0 : sv[1] < 1e-9 * Math.max(1, sv[0]) ? 1 : 2, lines = [];
        if (rank === 1) {
          const col = Math.hypot(p, r) > EPS ? [p, r] : [q, s], nc = Math.hypot(...col);
          lines.push({ p: [0, 0], d: col.map(v => v / nc), c: 'var(--accent)', w: 3, o: 0.45 });
          const row = Math.hypot(p, q) > EPS ? [p, q] : [r, s], nv = [-row[1], row[0]], nn = Math.hypot(...nv);
          lines.push({ p: [0, 0], d: nv.map(v => v / nn), c: 'var(--hot)', w: 2, o: 0.7, dash: '5 4' });
        }
        const R = Math.max(2, Math.ceil(Math.max(...img.flat().map(Math.abs), 1) * 1.1));
        const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => [p * x + q * y, r * x + s * y]);
        out.innerHTML = plane({ R, label: 'beeld van het rooster onder A', lines, polys: [{ pts: sq, fill: 'var(--warm)', c: 'var(--warm)', w: 1 }],
          dots: [...grid.map(g => [g[0], g[1], 'var(--muted)', 1.6]), ...img.map(g => [g[0], g[1], 'var(--warm)', 2.6])],
          arrows: [{ v: [p, r], c: 'var(--accent)', t: 'a₁' }, { v: [q, s], c: 'var(--ink)', t: 'a₂' }] })
          + DEMO.note(rank < 2
            ? `Gevonden. A is singulier met rang ${rank}. Het vlak valt op de blauwe rechte, det A = 0 en σ₂ = 0. Alle punten op de rode rechte gaan naar 0.`
            : `A is inverteerbaar, met det A = ${nl(det, 3)} en σ₁, σ₂ = ${nl(sv[0], 3)}, ${nl(sv[1], 3)}.`, rank < 2);
      };
      const sl = [];
      ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'].forEach((l, i) => sl.push(ui.slider(c, { label: l, min: -2, max: 2, step: 0.25, value: a[i], fmt: v => nl(v, 2) }, v => { a[i] = v; draw(); })));
      DEMO.answer(c, 'toon het antwoord', () => { [1, 2, 0.5].forEach((v, i) => DEMO.setSlider(sl[i], v)); DEMO.setSlider(sl[3], 1); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(a_{22}=1\) is \(a_2=2a_1\) en \(\det A=1\cdot1-2\cdot0.5=0\). Dan falen alle zes voorwaarden tegelijk. De rang is 1, de kolomruimte is een rechte en niet het hele vlak, de nulruimte is een rechte, \(\det A=0\), één eigenwaarde is 0 en \(\sigma_2=0\). Kort bij \(a_{22}=1\) is \(A\) wel inverteerbaar, maar is \(\sigma_2\) klein. Dan is \(A\) slecht geconditioneerd. Dat komt terug in bijlage B.</p></div>`);
    add(root, tex`<div class="prose"><h2>De pseudo-inverse</h2>
<p>Is \(A\in\mathbb C^{m\times n}\), \(m\ge n\), van volle kolomrang, dan is \(A^*A\) inverteerbaar en heet</p>
$$A^+=(A^*A)^{-1}A^*\in\mathbb C^{n\times m} \tag{A.2}$$
<p>de <b>pseudo-inverse</b> van \(A\). Het is een <b>linker</b>inverse: \(A^+A=I_n\). Voor \(m>n\) is \(AA^+\neq I_m\); \(AA^+\) heeft dan zelfs geen volle rang: het is de orthogonale projector op \(\mathcal R(A)\).</p></div>`);
    add(root, B('voorbeeld', ': pseudo-inverse van een 3×2-matrix', tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,0)\), \((1,1)\), \((0,1)\): volle kolomrang.</p>
<h4>1. AᵀA en zijn inverse</h4>
<p>\(A^TA\) heeft rijen \((2,1)\) en \((1,2)\), met determinant 3; de inverse is \(\tfrac13\) maal rijen \((2,-1)\) en \((-1,2)\).</p>
<h4>2. A⁺</h4>
<p>\(A^+=(A^TA)^{-1}A^T=\tfrac13\) maal rijen \((2,1,-1)\) en \((-1,1,2)\). Controle: \(A^+A=I_2\).</p>
<h4>3. AA⁺</h4>
<p>\(AA^+=\tfrac13\) maal rijen \((2,1,-1)\), \((1,2,1)\), \((-1,1,2)\). Die matrix heeft rang 2, is symmetrisch en voldoet aan \(P^2=P\): de projector op het vlak \(\mathcal R(A)\), niet \(I_3\).</p>
<p><b>Besluit.</b> \(A\) heeft geen rechterinverse. Bij volle kolomrang is \(\hat x=A^+b\) de kleinste-kwadratenoplossing van \(Ax\approx b\).</p>`));
    ui.quiz(root, { q: 'A ∈ ℝ^{5×3} heeft rang 3. Welke uitspraak is fout?',
      opts: ['AA⁺ = I₅', 'A⁺A = I₃', '𝒩(A) = {0}', 'AᵀA is inverteerbaar'], correct: 0,
      why: 'Bij volle kolomrang is A⁺ een linkerinverse (A⁺A = I₃) en 𝒩(A) = {0}. Maar AA⁺ is de projector op de 3-dimensionale kolomruimte in ℝ⁵: rang 3, dus geen I₅.' });
  },
  kern: [
    tex`\(\mathcal R(A)=\langle a_1,\dots,a_n\rangle\), \(\mathcal N(A)=\{x:Ax=0\}\), \(\operatorname{rang}A+\dim\mathcal N(A)=n\).`,
    tex`Vierkant: inverteerbaar ⇔ volle rang ⇔ \(\mathcal N(A)=\{0\}\) ⇔ 0 geen eigenwaarde ⇔ 0 geen singuliere waarde.`,
    tex`Volle kolomrang: \(A^+=(A^*A)^{-1}A^*\) (A.2), \(A^+A=I_n\); \(AA^+\) is de projector op \(\mathcal R(A)\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal rang, nulruimte en kolomruimte van \(A\) met rijen \((1,-1)\) en \((-2,2)\).</p>`,
      a: tex`<p>Rij 2 is \(-2\) maal rij 1: rang 1. \(\mathcal N(A)=\langle(1,1)^T\rangle\); \(\mathcal R(A)=\langle(1,-2)^T\rangle\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \(A^+\) voor de kolomvector \(A=(1,2,2)^T\) en controleer \(A^+A=1\).</p>`,
      a: tex`<p>\(A^TA=9\), dus \(A^+=\tfrac19(1,2,2)\). \(A^+A=\tfrac19(1+4+4)=1\). \(AA^+=\tfrac19aa^T\) is de projector op de rechte \(\langle a\rangle\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is "0 is geen eigenwaarde" equivalent met \(\mathcal N(A)=\{0\}\)?</p>`,
      a: tex`<p>0 is een eigenwaarde als en slechts als er een \(x\neq0\) is met \(Ax=0\cdot x=0\), dus als de nulruimte een niet-nul vector bevat.</p>` },
    { t: 'begrip', q: tex`<p>Toon aan dat \(P=AA^+\) voldoet aan \(P^2=P\) en \(P^*=P\).</p>`,
      a: tex`<p>\(P^2=A(A^*A)^{-1}A^*A(A^*A)^{-1}A^*\) \(=A(A^*A)^{-1}A^*=P\). \(P^*=A((A^*A)^{-1})^*A^*\) \(=A(A^*A)^{-1}A^*\), want \(A^*A\) is Hermitiaans.</p>` },
    { t: 'examen', q: tex`<p>Leg uit waarom \(\hat x=A^+b\) de kleinste-kwadratenoplossing is van \(Ax\approx b\) bij volle kolomrang.</p>`,
      a: tex`<p>De kleinste-kwadratenoplossing voldoet aan de normaalvergelijkingen \(A^*A\hat x=A^*b\) (hoofdstuk 2–3): het residu staat loodrecht op \(\mathcal R(A)\). Bij volle kolomrang is \(A^*A\) inverteerbaar, dus \(\hat x=(A^*A)^{-1}A^*b=A^+b\).</p>` },
  ],
});
