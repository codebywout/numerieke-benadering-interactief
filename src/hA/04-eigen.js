/* =====================================================================
   Bijlage A · stap 4: Eigenwaarden en eigenvectoren (§A.4)
   ===================================================================== */
lessons.push({
  id: 'hA-eigen', title: 'Eigenwaarden en eigenvectoren',
  lead: 'Welke richtingen draait A niet, maar rekt A enkel uit? Dat zijn de eigenvectoren. Met genoeg eigenvectoren wordt A diagonaal in een andere basis. Hermitiaanse matrices hebben reële eigenwaarden en orthogonale eigenvectoren.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een matrix draait en rekt de meeste vectoren tegelijk. Voor sommige richtingen rekt ze enkel. Een vector in zo'n richting wordt een veelvoud van zichzelf. Dat is een eigenvector, en de factor is de eigenwaarde.</p>
<p>Heeft een \(m\times m\)-matrix \(m\) onafhankelijke eigenvectoren, dan kan je ze als basis gebruiken. In die basis doet de matrix niets anders dan elke basisvector uitrekken. De matrix wordt dan een diagonaalmatrix. Niet elke matrix heeft genoeg eigenvectoren. Zo'n matrix heet defectief.</p>
<p>Hermitiaanse matrices gedragen zich het best. Hun eigenwaarden zijn reëel, en hun eigenvectoren kan je orthonormaal kiezen. Hoofdstuk 9 berekent eigenwaarden, en daar gebruik je dit voortdurend.</p>

<h2>Eigenwaarden en eigenvectoren</h2>
<p>Zij \(A\in\mathbb C^{m\times m}\) een vierkante matrix. Een vector \(x\in\mathbb C^m\), \(x\neq0\), waarvoor</p>
$$Ax=\lambda x,\qquad\lambda\in\mathbb C,$$
<p>heet een <b>eigenvector</b> van \(A\). Het getal \(\lambda\) is de bijhorende <b>eigenwaarde</b>.</p>
<p>Hoe vind je de eigenwaarden? Schrijf \(Ax=\lambda x\) als \((A-\lambda I)x=0\). Dat homogene stelsel heeft dan een oplossing die niet nul is. Daarvoor moet \(\det(\lambda I-A)\) nul zijn. De eigenwaarden zijn dus de nulpunten van de veelterm van graad \(m\)</p>
$$F(z)=\det(zI-A).$$
<p>Die veelterm heeft altijd \(m\) nulpunten, als je ze telt met hun meervoudigheid. Bij elk verschillend nulpunt hoort minstens één eigenvector. Bij een meervoudige eigenwaarde kan het aantal lineair onafhankelijke eigenvectoren variëren van 1 tot de meervoudigheid van het nulpunt. Eigenvectoren liggen maar vast op een constante na. Is \(x\) een eigenvector, dan is \(cx\) dat ook, voor elke \(c\neq0\).</p>

<h2>Een voorbeeld</h2>
<p>Neem \(A\) met rijen \((0,-2)\) en \((1,3)\). De veelterm is</p>
$$\det(\lambda I-A)=\lambda(\lambda-3)+2=\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2).$$
<p>De eigenwaarden zijn dus \(1\) en \(2\). Voor \(\lambda=1\) heeft \(A-I\) de rijen \((-1,-2)\) en \((1,2)\). Beide rijen geven \(x_1+2x_2=0\), dus \((2,-1)^T\) is een eigenvector. Voor \(\lambda=2\) heeft \(A-2I\) de rijen \((-2,-2)\) en \((1,1)\). Dat geeft \(x_1+x_2=0\), dus \((1,-1)^T\) is een eigenvector. Ter controle is de som van de eigenwaarden \(1+2=3\), gelijk aan het spoor \(0+3\). Het product \(1\cdot2=2\) is gelijk aan de determinant \(0\cdot3-(-2)\cdot1\).</p>

<h2>Gelijkvormigheid en diagonalisatie</h2>
<p>Zij \(T\) een niet-singuliere \(m\times m\)-matrix. De matrices \(A\) en \(C=TAT^{-1}\) heten <b>gelijkvormig</b>, of ook equivalent. Gelijkvormige matrices hebben dezelfde eigenwaarden. Ze stellen namelijk dezelfde lineaire afbeelding voor, maar in een andere basis. Rekenkundig zie je dat zo. Uit \(Ax=\lambda x\) volgt \(C(Tx)=TAT^{-1}Tx=TAx=\lambda\,Tx\). Dus \(Tx\) is een eigenvector van \(C\) bij dezelfde \(\lambda\).</p>
<p>Heeft \(A\) \(m\) lineair onafhankelijke eigenvectoren, dan heet de matrix <b>niet-defectief</b> of <b>diagonaliseerbaar</b>. Stel dat dat zo is. Neem zo'n verzameling eigenvectoren \(\{x_1,\dots,x_m\}\), met \(x_i\) een eigenvector bij eigenwaarde \(\lambda_i\). De matrix \(X=[x_1\ x_2\ \cdots\ x_m]\in\mathbb C^{m\times m}\) is dan inverteerbaar. Kolom \(i\) van \(AX\) is \(Ax_i=\lambda_ix_i\). Dat is kolom \(i\) van \(X\) maal \(\lambda_i\). Samen geeft dat</p>
$$AX=X\begin{bmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&\lambda_m\end{bmatrix}=X\operatorname{diag}(\lambda_1,\lambda_2,\dots,\lambda_m):=XD, \tag{A.4}$$
<p>of</p>
$$A=XDX^{-1}.$$
<p>Dat heet een <b>eigenwaardenontbinding</b> van \(A\). In het voorbeeld hierboven is \(X\) de matrix met kolommen \((2,-1)^T\) en \((1,-1)^T\), en \(D=\operatorname{diag}(1,2)\).</p>
<p>Is de matrix <b>defectief</b>, dan bestaat er een gelijkaardige ontbinding. De kolommen van \(X\) zijn dan eigenvectoren en veralgemeende eigenvectoren, ook hoofdvectoren genoemd. De matrix \(D\) heeft dan een zogenaamde Jordan-canonieke vorm. Het eenvoudigste voorbeeld is \(A\) met rijen \((0,1)\) en \((0,0)\). De veelterm is \(\lambda^2\), dus \(0\) is een dubbele eigenwaarde. Maar \(Ax=0\) eist enkel \(x_2=0\). Er is dus maar één onafhankelijke eigenvector, \((1,0)^T\). Deze matrix is zelf al een Jordan-blok.</p>

<h2>Hermitiaanse en positief definiete matrices</h2>
<p>Is \(A\in\mathbb C^{m\times m}\) Hermitiaans, dan zijn alle eigenwaarden reëel. Een Hermitiaanse matrix die voldoet aan</p>
$$x^*Ax>0,\qquad\forall x\neq0,$$
<p>heet <b>Hermitiaans positief definiet</b>. Vervang je \(>\) door \(\ge\), dan heet ze <b>positief semi-definiet</b>. De notatie hiervoor is \(A>0\), respectievelijk \(A\ge0\). Een matrix is Hermitiaans positief definiet als en alleen als ze Hermitiaans is en alle eigenwaarden strikt positief zijn. Voor semi-definiet moeten alle eigenwaarden positief of nul zijn. Een reële Hermitiaans positief definiete matrix heet een <b>symmetrisch positief definiete</b> matrix, vaak kortweg een positief definiete matrix.</p>
<p>Een Hermitiaanse matrix is diagonaliseerbaar met een unitaire transformatie. Je kan de matrix \(X\) in de ontbinding (A.4) dus unitair kiezen. Eigenvectoren bij verschillende eigenwaarden staan dan loodrecht op elkaar.</p></div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Beide eigenschappen volgen uit het getal \(x^*Ax\), dat je op twee manieren uitrekent.</p>
<p><b>De eigenwaarden zijn reëel.</b> Uit \(Ax=\lambda x\) volgt \(x^*Ax=\lambda\,x^*x\). Het getal \(x^*Ax\) is reëel, want het is gelijk aan zijn complex toegevoegde. Er geldt namelijk \(\overline{x^*Ax}=(x^*Ax)^*=x^*A^*x=x^*Ax\). Ook \(x^*x=\|x\|^2>0\) is reëel. Dus \(\lambda=x^*Ax/x^*x\) is reëel.</p>
<p><b>Eigenvectoren bij verschillende eigenwaarden zijn orthogonaal.</b> Zij \(Ax=\lambda x\) en \(Ay=\mu y\), met \(\lambda\neq\mu\). Beide zijn reëel. Dan is \(y^*Ax=\lambda\,y^*x\). Maar ook \(y^*Ax=(A^*y)^*x=(Ay)^*x=\mu\,y^*x\). Trek beide af. Dat geeft \((\lambda-\mu)\,y^*x=0\), en omdat \(\lambda\neq\mu\) is \(y^*x=0\).</p>
<p><b>Positief definiet en eigenwaarden.</b> Is \(A>0\) en \(Ax=\lambda x\), dan is \(\lambda=x^*Ax/x^*x>0\). Omgekeerd schrijf je \(x\) in een orthonormale basis van eigenvectoren, \(x=\sum_ic_ix_i\). Dan is \(x^*Ax=\sum_i\lambda_i|c_i|^2\), en dat is positief als alle \(\lambda_i>0\) en \(x\neq0\).</p>`, 'Bewijs van de eigenschappen'));
    add(root, tex`<div class="prose"><p>Een voorbeeld. Neem \(A\) met rijen \((2,1)\) en \((1,2)\). Die matrix is reëel en symmetrisch. De veelterm is \((\lambda-2)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)\). Beide eigenwaarden \(1\) en \(3\) zijn positief, dus \(A\) is symmetrisch positief definiet. De eigenvectoren \((1,-1)^T/\sqrt2\) en \((1,1)^T/\sqrt2\) zijn orthonormaal. Je kan het ook rechtstreeks nagaan. Er geldt \(x^TAx=2x_1^2+2x_1x_2+2x_2^2=x_1^2+x_2^2+(x_1+x_2)^2\), en dat is positief voor elke \(x\neq0\).</p>
<p>De singuliere-waardenontbinding wordt uitvoerig behandeld in §12.1.</p>

<h2>Demo, richtingen die A niet draait</h2>
<p><b>De vraag.</b> Neem \(A\) uit het voorbeeld, met rijen \((0,-2)\) en \((1,3)\). Bij welke hoek van \(x\) ligt \(Ax\) op dezelfde rechte als \(x\)?</p>
<p><b>Wat je ziet.</b> De eenheidscirkel (grijs) en haar beeld onder \(A\), een ellips (oranje). De blauwe pijl is \(x\), de rode pijl \(Ax\). De gestippelde rechten zijn de eigenrichtingen.</p>
<p><b>Probeer dit.</b> Draai \(x\) tot de rode pijl dezelfde of de tegengestelde richting heeft. Verander daarna de matrix, bijvoorbeeld naar een rotatie met \(a_{11}=a_{22}=0\), \(a_{12}=-1\), \(a_{21}=1\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const a = [0, -2, 1, 3];
      let th = 30;
      const angOf = v => Math.round(((Math.atan2(v[1], v[0]) * 180 / Math.PI) % 180 + 180) % 180);
      const draw = () => {
        const [p, q, r, s] = a, E = eig22(p, q, r, s), t = th * Math.PI / 180, x = [Math.cos(t), Math.sin(t)], Ax = [p * x[0] + q * x[1], r * x[0] + s * x[1]];
        const cross = x[0] * Ax[1] - x[1] * Ax[0], par = !E.complex && Math.abs(cross) < 0.03 * Math.max(1, Math.hypot(...Ax)), ratio = Ax[0] * x[0] + Ax[1] * x[1];
        const circ = Array.from({ length: 120 }, (_, k) => [Math.cos(2 * Math.PI * k / 120), Math.sin(2 * Math.PI * k / 120)]);
        const ell = circ.map(([u, v]) => [p * u + q * v, r * u + s * v]);
        const lines = E.complex ? [] : E.vs.map((v, i) => ({ p: [0, 0], d: v, c: i ? 'var(--ok)' : 'var(--accent)', w: 1.6, o: 0.8, dash: '5 4' }));
        const R = Math.max(2, Math.ceil(1.1 * Math.max(...ell.flat().map(Math.abs))));
        const angs = E.complex ? [] : [...new Set(E.vs.map(angOf))], other = angs.filter(g => Math.abs(g - th) > 2);
        out.innerHTML = plane({ R, label: 'x en Ax', lines, polys: [{ pts: circ, c: 'var(--muted)', w: 1 }, { pts: ell, c: 'var(--warm)', w: 1.2, fill: 'var(--warm)', fo: 0.06 }],
          arrows: [{ v: x, c: 'var(--accent)', t: 'x' }, { v: Ax, c: 'var(--hot)', w: 2.8, t: 'Ax' }] })
          + DEMO.note(par
            ? `Gevonden. Bij ${th}° is Ax = λx met λ ≈ ${nl(ratio, 2)}.${other.length ? ` De andere eigenrichting ligt bij ${other[0]}°.` : ''}`
            : E.complex
              ? `De eigenwaarden zijn ${nl(E.re, 2)} ± ${nl(E.im, 2)}i. Geen enkele reële x blijft op zijn rechte.`
              : `Bij ${th}° draait A de vector x weg van zijn rechte. De eigenwaarden zijn ${nl(E.ls[0], 2)} en ${nl(E.ls[1], 2)}.`, par);
      };
      const sl = ui.slider(c, { label: 'hoek van x (°)', min: 0, max: 180, step: 1, value: th, fmt: v => v }, v => { th = v; draw(); });
      matSliders(c, a, draw, { min: -3, max: 3, step: 0.5 });
      DEMO.answer(c, 'toon het antwoord', () => { const E = eig22(...a); if (!E.complex) DEMO.setSlider(sl, angOf(E.vs[0])); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor deze \(A\) zijn er twee eigenrichtingen, \((2,-1)\) bij ongeveer \(153^\circ\) met \(\lambda=1\) en \((1,-1)\) bij \(135^\circ\) met \(\lambda=2\). Daar rekt \(A\) de vector enkel uit. Maak je \(A\) symmetrisch, met \(a_{12}=a_{21}\), dan staan de eigenrichtingen loodrecht op elkaar. Bij de rotatie draait elke \(x\) mee, en zijn de eigenwaarden \(\pm\mathrm i\). Met \(a_{11}=a_{22}=1\), \(a_{12}=1\) en \(a_{21}=0\) is er één dubbele eigenwaarde 1 met maar één eigenrichting. Zo'n matrix heet defectief.</p></div>`);
    ui.quiz(root, { q: 'Een reële symmetrische 3×3-matrix heeft eigenwaarden 4, 1 en 0. Welke uitspraak is juist?',
      opts: ['A is positief semi-definiet en singulier', 'A is positief definiet', 'A kan defectief zijn', 'De eigenvectoren hoeven niet orthogonaal te zijn'], correct: 0,
      why: 'Symmetrisch met eigenwaarden groter dan of gelijk aan 0 betekent semi-definiet. De eigenwaarde 0 maakt A singulier. Een symmetrische matrix is altijd diagonaliseerbaar met een orthonormale eigenbasis.' });
  },
});
