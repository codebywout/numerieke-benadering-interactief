/* =====================================================================
   Bijlage A · stap 2: Bereik, nulruimte, rang, inverse (§A.2)
   ===================================================================== */
lessons.push({
  id: 'hA-ruimtes', title: 'Bereik, nulruimte, rang en inverse',
  lead: 'Welke vectoren kan A bereiken, en welke stuurt A naar nul? Dat zeggen het bereik en de nulruimte. De rang telt de onafhankelijke kolommen, en de pseudo-inverse speelt de rol van inverse voor een matrix die niet vierkant is.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een matrix \(A\) beeldt vectoren \(x\) af op vectoren \(Ax\). Twee vragen liggen dan voor de hand. Welke vectoren kan je zo bereiken? En welke vectoren \(x\) worden op nul afgebeeld? Het antwoord op de eerste vraag is het bereik, op de tweede de nulruimte.</p>
<p>Uit de vorige les weet je dat \(Ax\) een combinatie van de kolommen van \(A\) is. Het bereik bestaat dus uit alle combinaties van de kolommen. Hoe groot het bereik is, hangt af van hoeveel kolommen echt iets nieuws toevoegen. Dat aantal is de rang.</p>
<p>Een vierkante matrix met volle rang kan je omkeren. Daarvoor bestaan zes gelijkwaardige voorwaarden. Een rechthoekige matrix met meer rijen dan kolommen heeft geen gewone inverse. Ze heeft wel een pseudo-inverse, die je in hoofdstuk 2 terugziet bij kleinste kwadraten.</p>

<h2>Bereik en nulruimte</h2>
<p>Het <b>bereik</b> of de <b>kolomruimte</b> van \(A\in\mathbb C^{m\times n}\) is de verzameling van alle vectoren die je kan schrijven als lineaire combinatie van de kolommen. Dat zijn de vectoren van de vorm \(Ax\), voor een of andere \(x\).</p>
$$\mathcal R(A)=\{y\in\mathbb C^m:\exists x\in\mathbb C^n,\ y=Ax\}$$
<p>De verzameling van alle lineaire combinaties van \(a_1,\dots,a_n\) noteren we als</p>
$$\langle a_1,a_2,\dots,a_n\rangle=\Bigl\{y\in\mathbb C^m:\exists(c_1,\dots,c_n)\in\mathbb C^n,\ y=\sum_{i=1}^nc_ia_i\Bigr\}.$$
<p>Dan is \(\mathcal R(A)=\langle a_1,\dots,a_n\rangle\). Dat is precies wat (A.1) zegt. De <b>nulruimte</b> van \(A\) is</p>
$$\mathcal N(A)=\{x\in\mathbb C^n:Ax=0\}.$$
<p>De <b>rang</b> of kolomrang van een matrix is de dimensie van de kolomruimte. Meestal bekijkt de cursus matrices met \(m\ge n\). Zo'n matrix heet <b>van volle rang</b> als de rang gelijk is aan \(n\). Dat betekent dat de kolommen van \(A\) lineair onafhankelijk zijn.</p>
<p>Een voorbeeld. Neem \(A\) met rijen \((1,2,3)\) en \((2,4,6)\). Elke kolom is een veelvoud van \((1,2)^T\). Dus \(\mathcal R(A)=\langle(1,2)^T\rangle\), een rechte, en de rang is 1. De vergelijking \(Ax=0\) wordt \(x_1+2x_2+3x_3=0\), want de tweede rij geeft dezelfde vergelijking. Een basis van de nulruimte is \((-2,1,0)^T\) en \((-3,0,1)^T\). De nulruimte heeft dus dimensie 2. Merk op dat \(1+2=3\), het aantal kolommen. Dat is geen toeval. De rang plus de dimensie van de nulruimte is altijd \(n\).</p>

<h2>De eenheidsmatrix en de inverse</h2>
<p>De <b>eenheidsmatrix</b> van orde \(m\) heeft enen op de diagonaal en nullen elders. We noteren ze als \(I_m\), of als \(I\) als de orde duidelijk is.</p>
$$I=\begin{bmatrix}1&0&\cdots&0\\0&1&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&1\end{bmatrix}\in\mathbb C^{m\times m}$$
<p>Een <b>niet-singuliere</b> matrix is een vierkante matrix \(A\in\mathbb C^{m\times m}\) van volle rang. Zo'n matrix heeft een <b>inverse</b>. Dat is een matrix \(A^{-1}\) met</p>
$$AA^{-1}=A^{-1}A=I.$$
<p>Voor \(A\in\mathbb C^{m\times m}\) zijn de volgende voorwaarden gelijkwaardig.</p>
<ol><li>\(A\) heeft een inverse \(A^{-1}\).</li><li>\(\operatorname{rang}(A)=m\).</li><li>\(\mathcal R(A)=\mathbb C^m\).</li><li>\(\mathcal N(A)=\{0\}\), met \(0\) de nulvector.</li><li>Het getal 0 is geen eigenwaarde van \(A\).</li><li>Het getal 0 is geen singuliere waarde van \(A\).</li></ol>
<p>Je kan de eerste vier zo met elkaar verbinden. Heeft \(A\) rang \(m\), dan spannen de \(m\) kolommen heel \(\mathbb C^m\) op. Dan is het bereik \(\mathbb C^m\). Omdat rang plus dimensie van de nulruimte gelijk is aan \(m\), is de nulruimte dan \(\{0\}\). Voorwaarde 5 zegt hetzelfde als voorwaarde 4. Een eigenwaarde 0 betekent namelijk dat \(Ax=0\) voor een \(x\neq0\).</p>
<p>Voor inverteerbare vierkante matrices \(A\) en \(B\) van dezelfde grootte geldt \((AB)^{-1}=B^{-1}A^{-1}\). Voor \((A^{-1})^*=(A^*)^{-1}\) en \((A^{-1})^T=(A^T)^{-1}\) gebruikt men soms de korte notatie \(A^{-*}\) en \(A^{-T}\).</p>

<h2>Demo, wat A met het vlak doet</h2>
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
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(a_{22}=1\) is \(a_2=2a_1\) en \(\det A=1\cdot1-2\cdot0.5=0\). Dan falen alle zes voorwaarden tegelijk. De rang is 1, de kolomruimte is een rechte en niet het hele vlak, de nulruimte is een rechte, \(\det A=0\), één eigenwaarde is 0 en \(\sigma_2=0\). Kort bij \(a_{22}=1\) is \(A\) wel inverteerbaar, maar is \(\sigma_2\) klein. Dan is \(A\) slecht geconditioneerd. Dat komt terug in bijlage B.</p>

<h2>De pseudo-inverse</h2>
<p>Neem nu een matrix \(A\in\mathbb C^{m\times n}\) met \(m\ge n\) en volle kolomrang. Dan is de \(n\times n\)-matrix \(A^*A\) inverteerbaar. De matrix</p>
$$A^+=(A^*A)^{-1}A^*\in\mathbb C^{n\times m} \tag{A.2}$$
<p>heet de <b>pseudo-inverse</b> van \(A\). Ze is een <b>linkerinverse</b>, want</p>
$$A^+A=(A^*A)^{-1}A^*A=I_n.$$
<p>Voor \(m>n\) geldt echter niet dat \(AA^+=I_m\). De matrix \(AA^+\) heeft dan zelfs geen volle rang. Ze is een product met \(A\) vooraan, dus haar kolommen liggen in \(\mathcal R(A)\). Haar rang is dus hoogstens \(n\lt m\). In hoofdstuk 2 zie je dat \(AA^+\) de orthogonale projector op \(\mathcal R(A)\) is.</p>
<p>Een voorbeeld. Neem \(A\) met rijen \((1,0)\), \((1,1)\) en \((0,1)\). De twee kolommen zijn onafhankelijk, dus \(A\) heeft volle kolomrang. Eerst is \(A^TA\) de matrix met rijen \((2,1)\) en \((1,2)\). De determinant is \(3\), dus de inverse is \(\tfrac13\) maal de matrix met rijen \((2,-1)\) en \((-1,2)\). Daarmee is \(A^+=(A^TA)^{-1}A^T\) gelijk aan \(\tfrac13\) maal de matrix met rijen \((2,1,-1)\) en \((-1,1,2)\). Reken zelf na dat \(A^+A=I_2\). Het product \(AA^+\) is \(\tfrac13\) maal de matrix met rijen \((2,1,-1)\), \((1,2,1)\) en \((-1,1,2)\). Die matrix heeft rang 2. Ze is dus niet \(I_3\).</p></div>`);
    ui.quiz(root, { q: 'A ∈ ℝ^{5×3} heeft rang 3. Welke uitspraak is fout?',
      opts: ['AA⁺ = I₅', 'A⁺A = I₃', '𝒩(A) = {0}', 'AᵀA is inverteerbaar'], correct: 0,
      why: 'Bij volle kolomrang is A⁺ een linkerinverse, dus A⁺A = I₃, en 𝒩(A) = {0}. Maar AA⁺ is de projector op de 3-dimensionale kolomruimte in ℝ⁵. Ze heeft rang 3, dus ze is geen I₅.' });
  },
});
