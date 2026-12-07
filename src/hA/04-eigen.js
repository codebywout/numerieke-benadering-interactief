/* =====================================================================
   Bijlage A · stap 4: Eigenwaarden en eigenvectoren (§A.4)
   ===================================================================== */
lessons.push({
  id: 'hA-eigen', title: 'Eigenwaarden en eigenvectoren',
  lead: 'Een eigenvector is een richting die A niet draait, enkel rekt. Met genoeg eigenvectoren wordt A diagonaal in een andere basis; Hermitiaanse matrices hebben reële eigenwaarden en een orthonormale eigenbasis.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Definitie</h2>
<p>Zij \(A\in\mathbb C^{m\times m}\). Een vector \(x\neq0\) met</p>
$$Ax=\lambda x,\qquad\lambda\in\mathbb C,$$
<p>is een <b>eigenvector</b> van \(A\), en \(\lambda\) de bijhorende <b>eigenwaarde</b>. Het homogene stelsel \((A-\lambda I)x=0\) heeft dan een niet-nul oplossing, dus \(\det(\lambda I-A)=0\): de eigenwaarden zijn de nulpunten van de <b>karakteristieke veelterm</b> \(F(z)=\det(zI-A)\), van graad \(m\). Die heeft altijd \(m\) nulpunten, eventueel meervoudig.</p>
<ul><li>Bij elk verschillend nulpunt hoort minstens één eigenvector.</li>
<li>Bij een meervoudige eigenwaarde kan het aantal lineair onafhankelijke eigenvectoren variëren van 1 tot de meervoudigheid.</li>
<li>Eigenvectoren zijn slechts bepaald op een constante na.</li></ul></div>`);
    add(root, B('voorbeeld', ': eigenparen van een 2×2-matrix', tex`<p><b>Gegeven.</b> \(A\) met rijen \((0,-2)\) en \((1,3)\).</p>
<h4>1. Karakteristieke veelterm</h4>
<p>\(\det(\lambda I-A)=\lambda(\lambda-3)+2\) \(=\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2)\).</p>
<h4>2. Eigenvectoren</h4>
<p>\(\lambda=1\): \(A-I\) heeft rijen \((-1,-2)\) en \((1,2)\), dus \(x_1+2x_2=0\): eigenvector \((2,-1)^T\). \(\lambda=2\): \(A-2I\) heeft rijen \((-2,-2)\) en \((1,1)\): eigenvector \((1,-1)^T\).</p>
<h4>3. Controle</h4>
<p>Spoor \(0+3=3=1+2\) en determinant \(0\cdot3-(-2)\cdot1=2=1\cdot2\).</p>
<p><b>Besluit.</b> Twee verschillende eigenwaarden, dus twee onafhankelijke eigenvectoren: \(A\) is diagonaliseerbaar.</p>`));
    add(root, tex`<div class="prose"><h2>Gelijkvormigheid en diagonalisatie</h2>
<p>Voor een niet-singuliere \(T\) heten \(A\) en \(C=TAT^{-1}\) <b>gelijkvormig</b>. Gelijkvormige matrices hebben dezelfde eigenwaarden: ze stellen dezelfde lineaire afbeelding voor in een andere basis.</p>
<p>Heeft \(A\) \(m\) lineair onafhankelijke eigenvectoren \(x_1,\dots,x_m\) (bij \(\lambda_1,\dots,\lambda_m\)), dan heet \(A\) <b>niet-defectief</b> of <b>diagonaliseerbaar</b>. Met \(X=[x_1\ \cdots\ x_m]\), inverteerbaar, is</p>
$$AX=X\operatorname{diag}(\lambda_1,\dots,\lambda_m):=XD, \tag{A.4}$$
<p>of \(A=XDX^{-1}\): een <b>eigenwaardenontbinding</b>. Is \(A\) <b>defectief</b>, dan bestaat er een gelijkaardige ontbinding waarin \(X\) ook veralgemeende eigenvectoren (hoofdvectoren) bevat en \(D\) een Jordan-normaalvorm is.</p></div>`);
    add(root, B('voorbeeld', ': een defectieve matrix', tex`<p><b>Gegeven.</b> \(A\) met rijen \((0,1)\) en \((0,0)\).</p>
<p>\(\det(\lambda I-A)=\lambda^2\): \(\lambda=0\) is dubbel. \(Ax=0\) eist \(x_2=0\), dus \(\mathcal N(A)=\langle(1,0)^T\rangle\): slechts één onafhankelijke eigenvector.</p>
<p><b>Besluit.</b> Een dubbele eigenwaarde zonder twee onafhankelijke eigenvectoren: defectief, niet diagonaliseerbaar. (\(A\) is zelf al een Jordan-blok.)</p>`));
    add(root, tex`<div class="prose"><h2>Hermitiaanse en positief definiete matrices</h2>
<p>Is \(A\) Hermitiaans, dan zijn alle eigenwaarden <b>reëel</b>. Een Hermitiaanse \(A\) met</p>
$$x^*Ax>0\qquad\forall x\neq0$$
<p>heet <b>Hermitiaans positief definiet</b>, notatie \(A>0\) (<b>semi-definiet</b>, \(A\ge0\), met \(\ge\)). Equivalent: \(A\) is Hermitiaans en alle eigenwaarden zijn strikt positief (positief of nul). Een reële Hermitiaans positief definiete matrix heet <b>symmetrisch positief definiet</b> (SPD), vaak kortweg positief definiet.</p>
<p>Een Hermitiaanse matrix is diagonaliseerbaar door een <b>unitaire</b> transformatie: \(X\) in (A.4) kan unitair gekozen worden, en eigenvectoren bij verschillende eigenwaarden zijn orthogonaal.</p></div>`);
    add(root, P(tex`<p><b>Reële eigenwaarden.</b> Uit \(Ax=\lambda x\) volgt \(x^*Ax=\lambda x^*x\). Ook \(\overline{x^*Ax}=(x^*Ax)^*=x^*A^*x=x^*Ax\), dus \(x^*Ax\) is reëel, en \(x^*x>0\) ook. Dan is \(\lambda=x^*Ax/x^*x\) reëel.</p>
<p><b>Orthogonale eigenvectoren.</b> Zij \(Ax=\lambda x\), \(Ay=\mu y\), \(\lambda\neq\mu\) (reëel). Dan \(\lambda y^*x=y^*Ax=(Ay)^*x=\mu y^*x\), dus \((\lambda-\mu)y^*x=0\) en \(y^*x=0\).</p>`, 'Bewijs van de eerste twee eigenschappen'));
    add(root, B('voorbeeld', ': SPD-test op een 2×2-matrix', tex`<p><b>Gegeven.</b> \(A\) met rijen \((2,1)\) en \((1,2)\).</p>
<p>\(A\) is reëel symmetrisch. Karakteristieke veelterm \((\lambda-2)^2-1=\lambda^2-4\lambda+3\) \(=(\lambda-1)(\lambda-3)\): \(\lambda=1,3>0\). Eigenvectoren \((1,-1)^T/\sqrt2\) en \((1,1)^T/\sqrt2\): orthonormaal.</p>
<p>Rechtstreeks: \(x^TAx=2x_1^2+2x_1x_2+2x_2^2\) \(=x_1^2+x_2^2+(x_1+x_2)^2>0\) voor \(x\neq0\).</p>
<p><b>Besluit.</b> \(A\) is symmetrisch positief definiet.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, richtingen die A niet draait</h2>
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
      why: 'Symmetrisch met eigenwaarden ≥ 0 betekent semi-definiet; de eigenwaarde 0 maakt A singulier. Een symmetrische matrix is altijd diagonaliseerbaar met een orthonormale eigenbasis.' });
  },
  kern: [
    tex`\(Ax=\lambda x\), \(x\neq0\); eigenwaarden = nulpunten van \(\det(zI-A)\), \(m\) in totaal (met meervoudigheid).`,
    tex`Gelijkvormig \(C=TAT^{-1}\): zelfde eigenwaarden. Diagonaliseerbaar: \(A=XDX^{-1}\) (A.4); anders defectief (Jordan-vorm).`,
    tex`Hermitiaans: reële eigenwaarden, unitair diagonaliseerbaar; positief definiet ⇔ alle eigenwaarden \(>0\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal eigenwaarden en eigenvectoren van \(A\) met rijen \((4,1)\) en \((2,3)\).</p>`,
      a: tex`<p>\(\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)\). \(\lambda=5\): \(A-5I\) heeft rij \((-1,1)\), eigenvector \((1,1)^T\). \(\lambda=2\): rij \((2,1)\), eigenvector \((1,-2)^T\).</p>` },
    { t: 'reken', q: tex`<p>Is \(A\) met rijen \((1,2)\) en \((2,1)\) positief definiet?</p>`,
      a: tex`<p>Eigenwaarden \(1\pm2\): 3 en \(-1\). Nee: indefiniet. Bijvoorbeeld \(x=(1,-1)^T\) geeft \(x^TAx=1-4+1=-2\lt0\).</p>` },
    { t: 'reken', q: tex`<p>Geef de eigenwaarden van \(A\) met rijen \((0,-1)\) en \((1,0)\). Heeft \(A\) reële eigenvectoren?</p>`,
      a: tex`<p>\(\lambda^2+1=0\): \(\lambda=\pm\mathrm i\). Geen reële eigenvectoren (een rotatie over 90° laat geen reële richting op haar plaats); complexe eigenvectoren \((1,\mp\mathrm i)^T\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom hebben gelijkvormige matrices dezelfde eigenwaarden?</p>`,
      a: tex`<p>\(\det(zI-TAT^{-1})\) \(=\det(T(zI-A)T^{-1})\) \(=\det T\det(zI-A)\det T^{-1}\) \(=\det(zI-A)\): dezelfde karakteristieke veelterm. Of: als \(Ax=\lambda x\), dan \(C(Tx)=\lambda(Tx)\).</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat een Hermitiaanse matrix reële eigenwaarden heeft en dat eigenvectoren bij verschillende eigenwaarden orthogonaal zijn.</p>`,
      a: tex`<p>Zie het bewijs hierboven: \(\lambda=x^*Ax/x^*x\) is een quotiënt van reële getallen; en \((\lambda-\mu)y^*x=0\) met \(\lambda\neq\mu\) geeft \(y^*x=0\).</p>` },
  ],
});
