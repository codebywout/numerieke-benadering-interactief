/* =====================================================================
   Hoofdstuk 2 · stap 2: Projectoren (§2.2)
   ===================================================================== */
lessons.push({
  id: 'h2-projectoren', title: 'Projectoren: scheef en orthogonaal',
  lead: 'Een projector splitst elke vector in twee stukken. Staan die stukken loodrecht op elkaar, dan geeft de projectie het dichtstbijzijnde punt.',
  build(root) {
    add(root, tex`<div class="prose">
<p><b>Definitie 2.2.2.</b> Een <b>projector</b> is een matrix \(P\in\mathbb{C}^{m\times m}\) met \(P^2=P\) (idempotent).</p>
<p>Voor elke \(v\) ligt \(Pv\) in het bereik \(R(P)\), en \((I-P)v\) in de kern \(N(P)\), want \(P(I-P)v=(P-P^2)v=0\). Dus</p>
$$v=\underbrace{Pv}_{\in R(P)}+\underbrace{(I-P)v}_{\in N(P)}. \tag{2.8}$$
<p>Eigenschappen:</p>
<ul><li>Als \(v\in R(P)\), dan \(Pv=v\): met \(v=Pu\) is \(Pv=P^2u=Pu=v\).</li>
<li>\(R(P)\cap N(P)=\{0\}\): als \(x\) in beide ligt, is \(x=Px=0\).</li>
<li>\(\dim R(P)+\dim N(P)=m\), en de ontbinding (2.8) is uniek.</li></ul>
<p>Meetkundig: \(P\) projecteert <b>op</b> \(R(P)\), <b>in de richting van</b> \(N(P)\). Ook \(\widetilde P=I-P\) is een projector, de <b>complementaire projector</b>, met \(R(I-P)=N(P)\) en \(N(I-P)=R(P)\): die projecteert op \(N(P)\) in de richting van \(R(P)\).</p></div>`);
    add(root, B('voorbeeld', ': Voorbeeld 2.3, een scheve projector', tex`<p><b>Gegeven.</b></p>
$$P=\begin{bmatrix}1&0&0\\0&1&-1\\0&0&0\end{bmatrix}. \tag{2.9}$$
<h4>1. Idempotent</h4>
<p>Reken na dat \(P^2=P\). Verder</p>
$$\begin{aligned}R(P)&=\{x:x_3=0\},\\N(P)&=\{k[0\ 1\ 1]^T\}.\end{aligned} \tag{2.10}$$
<p>\(P\) projecteert dus op het horizontale vlak, in de richting \([0\ 1\ 1]^T\).</p>
<h4>2. Toepassen</h4>
<p>\(v=[2\ 4\ 1]^T\): \(Pv=[2\ 3\ 0]^T\in R(P)\) en \((I-P)v=[0\ 1\ 1]^T\in N(P)\); samen weer \(v\). En \(P(I-P)v=0\).</p>
<h4>3. Complementaire projector</h4>
<p>\(I-P=\begin{bmatrix}0&0&0\\0&0&1\\0&0&1\end{bmatrix}\). Met \(w=[1\ 2\ 3]^T\): \((I-P)w=[0\ 3\ 3]^T\in N(P)\), en de projectierichting \(w-(I-P)w=[1\ {-1}\ 0]^T\) ligt in \(R(P)\).</p>
<p><b>Besluit.</b> Elke vector splitst zonder overlap in een stuk in \(R(P)\) en een stuk in \(N(P)\).</p>`));

    add(root, tex`<div class="prose"><h2>Een projector bouwen met gegeven ruimten</h2>
<p>Gegeven twee deelruimten met</p>
$$\dim\mathcal S_1=n,\quad\dim\mathcal S_2=m-n,\quad\mathcal S_1\cap\mathcal S_2=\{0\}, \tag{2.11}$$
<p>zoek de projector op \(\mathcal S_1\) in de richting van \(\mathcal S_2\). Neem een basis \(a_1,\dots,a_n\) van \(\mathcal S_1\) (kolommen van \(A\)) en een basis \(b_1,\dots,b_n\) van \(\mathcal S_2^\perp\) (kolommen van \(B\)). Voor \(v_1=Pv=Ay\) eisen we \(v-v_1\in\mathcal S_2\), dus \(v-v_1\perp\mathcal S_2^\perp\):</p>
$$B^*(v-Ay)=0\ \Rightarrow\ y=(B^*A)^{-1}B^*v,$$
<p>(onder (2.11) is \(B^*A\) inverteerbaar), en dus</p>
$$P_{\mathcal S_1,\mathcal S_2}=A(B^*A)^{-1}B^*. \tag{2.12}$$</div>`);
    add(root, B('voorbeeld', ': formule (2.12) geeft opnieuw (2.9)', tex`<p><b>Gegeven.</b> De ruimten (2.10). Kies (Voorbeeld 2.4)</p>
$$A=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix},\qquad B=\begin{bmatrix}1&1\\0&1\\0&-1\end{bmatrix}.$$
<p>De kolommen van \(B\) staan loodrecht op \([0\ 1\ 1]^T\), dus spannen ze \(N(P)^\perp\) op.</p>
<h4>Uitwerking</h4>
<p>\(B^TA=\begin{bmatrix}1&0\\1&1\end{bmatrix}\), \((B^TA)^{-1}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}\), \((B^TA)^{-1}B^T=\begin{bmatrix}1&0&0\\0&1&-1\end{bmatrix}\). Links vermenigvuldigen met \(A\) geeft precies (2.9).</p>`));

    add(root, tex`<div class="prose"><h2>Orthogonale projectoren</h2>
<p><b>Definitie 2.2.3.</b> Een projector is <b>orthogonaal</b> als \(R(P)\perp N(P)\); anders is hij <b>scheef</b>.</p>
<p><b>Eigenschap 2.1.</b> Een projector is orthogonaal als en slechts als \(P=P^*\).</p></div>`);
    add(root, P(tex`<p><b>Nodig.</b> Neem orthonormale bases \(q_1,\dots,q_n\) van \(R(P)\) en \(q_{n+1},\dots,q_m\) van \(N(P)\). Omdat beide ruimten loodrecht staan, is \(Q=[q_1\ \cdots\ q_m]\) unitair, en \(PQ=[q_1\ \cdots\ q_n\ 0\ \cdots\ 0]\), dus \(Q^*PQ=\mathrm{diag}(1,\dots,1,0,\dots,0)\). Die matrix is reëel en Hermitisch, dus \(Q^*PQ=Q^*P^*Q\), en \(P=P^*\).</p>
<p><b>Voldoende.</b> Neem \(x=Pu\in R(P)\) en \(y\in N(P)\). Dan \(x^*y=u^*P^*y=u^*Py=0\).</p>`));
    add(root, tex`<div class="prose"><p>De orthogonale projector op \(\mathcal D=R(A)\) volgt uit (2.12) met \(B=A\) (we eisen nu \(v-v_1\perp\mathcal D\)):</p>
$$P_{\mathcal D}=A(A^*A)^{-1}A^*. \tag{2.13}$$
<p>Hij is Hermitisch, en \(\|P_{\mathcal D}\|_2=1\) (een scheve projector heeft \(\|P\|_2\gt1\)). De projector op het orthogonaal complement is \(P_{\mathcal D^\perp}=I-P_{\mathcal D}\).</p>
<h3>Speciale gevallen</h3>
<ul><li>Eén richting, \(\mathcal D=\langle a\rangle\):
$$P_{\langle a\rangle}=\frac{aa^*}{a^*a},\qquad P_{\langle a\rangle^\perp}=I-\frac{aa^*}{a^*a}. \tag{2.14}$$</li>
<li>Een orthonormale basis \(Q=[q_1\ \cdots\ q_n]\), met \(Q^*Q=I\):
$$P_{\mathcal D}=QQ^*,\qquad P_{\mathcal D^\perp}=I-QQ^*, \tag{2.15}$$
$$P_{\mathcal D}v=QQ^*v=\sum_{i=1}^n(q_i^*v)\,q_i. \tag{2.16}$$</li></ul></div>`);

    // ---- demo: scheve vs orthogonale projectie in R^2 ----
    add(root, tex`<div class="prose"><h2>Demo, welke projectie ligt het dichtst bij \(v\)?</h2>
<p><b>De vraag.</b> Een projector \(P\) in \(\mathbb R^2\) met als beeld \(R(P)\) de horizontale as. De nulruimte \(N(P)\) is een rechte door de oorsprong, en \(Pv\) vind je door vanuit \(v\) evenwijdig met \(N(P)\) naar de as te gaan. Kies de richting van \(N(P)\) zodat \(Pv\) zo dicht mogelijk bij \(v\) ligt.</p>
<p><b>Wat je ziet.</b> Links \(v\) (zwart), de rechte \(N(P)\) (grijze streepjes), \(Pv\) (blauw) en het verschil \(v-Pv\) (oranje). De groene stippellijn is de loodlijn van \(v\) op de as. Rechts de afstand \(\|v-Pv\|_2\) voor elke richting van \(N(P)\). De stip hoort bij de gekozen richting.</p>
<p><b>Probeer dit.</b> Draai \(N(P)\) en kijk hoe de oranje pijl korter en langer wordt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const va = 60 * Math.PI / 180, v = [2.2 * Math.cos(va), 2.2 * Math.sin(va)], best = Math.abs(v[1]);
      const curve = linspace(15, 165, 151).map(d => [d, best / Math.sin(d * Math.PI / 180)]);
      const draw = beta => {
        const b = beta * Math.PI / 180;
        // P = A (B^T A)^{-1} B^T met A = e1, B = normaal op N(P) = [sin b, -cos b]
        const nb = [Math.sin(b), -Math.cos(b)], t = (nb[0] * v[0] + nb[1] * v[1]) / nb[0];
        const Pv = [t, 0], dist = Math.hypot(v[0] - t, v[1]), normP = 1 / Math.abs(Math.sin(b)), ok = beta === 90;
        const S = 300, sc = 45, ox = 130, oy = 200, X = x => ox + sc * x, Y = y => oy - sc * y;
        const arrow = (p, q, col, w = 2.5, dash = '') => `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" style="stroke:${col};stroke-width:${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#h2ah)"/>`;
        out.innerHTML = `<div class="split"><div><svg class="plot" viewBox="0 0 ${S} 240" style="max-width:360px;display:block;margin:0 auto;overflow:hidden" role="img" aria-label="projectie van v op de horizontale as">
          <defs><marker id="h2ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>
          <line x1="0" y1="${oy}" x2="${S}" y2="${oy}" style="stroke:var(--line);stroke-width:2"/>
          <text x="${S - 6}" y="${oy - 6}" text-anchor="end" style="fill:var(--muted);font-size:12px">R(P)</text>
          <line x1="${X(-6 * Math.cos(b))}" y1="${Y(-6 * Math.sin(b))}" x2="${X(6 * Math.cos(b))}" y2="${Y(6 * Math.sin(b))}" style="stroke:var(--muted);stroke-width:1" stroke-dasharray="4 4"/>
          <text x="${X(3.4 * Math.cos(b)) + 4}" y="${Y(3.4 * Math.sin(b))}" style="fill:var(--muted);font-size:12px">N(P)</text>
          <line x1="${X(v[0])}" y1="${Y(v[1])}" x2="${X(v[0])}" y2="${oy}" style="stroke:var(--ok);stroke-width:1.5" stroke-dasharray="2 3"/>
          ${arrow([0, 0], v, 'var(--ink)')}${arrow([0, 0], Pv, 'var(--accent)', 3)}${arrow(Pv, v, 'var(--warm)', 2.2)}
          <text x="${X(v[0]) + 6}" y="${Y(v[1]) - 4}" style="fill:var(--ink);font-size:13px">v</text>
          <text x="${X(Pv[0])}" y="${oy + 18}" text-anchor="middle" style="fill:var(--accent);font-size:13px">Pv</text></svg></div><div>${ui.plot({ x: [15, 165], y: [0, 7], xticks: [15, 45, 90, 135, 165], xlabel: 'hoek tussen R(P) en N(P), in graden', ylabel: '‖v − Pv‖₂', height: 230, aria: 'afstand tussen v en Pv per richting', series: [
          { pts: curve, color: 'var(--warm)', width: 2, label: '‖v − Pv‖₂' },
          { pts: [[15, best], [165, best]], color: 'var(--ok)', dash: '4 3', width: 1.2, label: 'loodrechte afstand' },
          { pts: [[beta, dist]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--warm)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij 90° staat N(P) loodrecht op R(P). De projector is orthogonaal, ‖v − Pv‖₂ = ${nl(dist, 3)} is de loodrechte afstand en ‖P‖₂ = 1.`
            : `Bij ${beta}° is de projector scheef. ‖v − Pv‖₂ = ${nl(dist, 3)}, groter dan de loodrechte afstand ${nl(best, 3)}. Hier is ‖P‖₂ = 1/sin(${beta}°) = ${nl(normP, 3)}.`, ok);
      };
      const sl = ui.slider(c, { label: 'richting N(P)', min: 15, max: 165, step: 5, value: 120, fmt: v => v + '°' }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 90));
      draw(120);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De afstand is het kleinst bij 90°, als \(N(P)\perp R(P)\). Dan is de projector orthogonaal en is \(Pv\) het punt van \(R(P)\) dat het dichtst bij \(v\) ligt. Hier volgt dat uit een eenvoudige driehoek. Het verschil \(v-Pv\) ligt op \(N(P)\), en zijn verticale component is altijd de hoogte van \(v\). Dus \(\|v-Pv\|_2=\) hoogte\(/\sin\) hoek, en die is minimaal als de sinus 1 is. Dezelfde factor \(1/\sin\) is \(\|P\|_2\). Een scheve projector heeft dus \(\|P\|_2\gt1\), een orthogonale \(\|P\|_2=1\). Voor willekeurige dimensie bewijst de cursus dat in Stelling 2.4.1, bij kleinste kwadraten.</p></div>`);

    add(root, B('voorbeeld', ': Voorbeeld 2.5, een orthogonale projector met (2.13)', tex`<p><b>Gegeven.</b> \(\mathcal D=\langle[1\ 0\ 1]^T,[1\ 1\ 0]^T\rangle\), \(v=[1\ 2\ 3]^T\).</p>
<h4>1. Projector</h4>
<p>\(A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}\), \(A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), \((A^TA)^{-1}=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}\), en</p>
$$P_{\mathcal D}=\frac13\begin{bmatrix}2&1&1\\1&2&-1\\1&-1&2\end{bmatrix}.$$
<p>Symmetrisch, idempotent, rang 2.</p>
<h4>2. Projecteren</h4>
$$P_{\mathcal D}v=\tfrac13[7\ \ 2\ \ 5]^T=\tfrac53[1\ 0\ 1]^T+\tfrac23[1\ 1\ 0]^T,$$
<p>\(v-P_{\mathcal D}v=\tfrac43[-1\ \ 1\ \ 1]^T\), loodrecht op beide basisvectoren.</p>
<h4>3. Pythagoras</h4>
<p>\(\|P_{\mathcal D}v\|^2=\tfrac{78}9=\tfrac{26}3\) en \(\|(I-P_{\mathcal D})v\|^2=\tfrac{48}9=\tfrac{16}3\); samen \(14=\|v\|^2\).</p>`));
    add(root, B('voorbeeld', ': scheef en orthogonaal op hetzelfde vlak', tex`<p><b>Gegeven.</b> \(\mathcal D=\{x_3=0\}\), \(v=[1\ 1\ 1]^T\).</p>
<h4>Uitwerking</h4>
<p>De scheve projector (2.9) geeft \(Pv=[1\ 0\ 0]^T\), afstand \(\|[0\ 1\ 1]^T\|=\sqrt2\). De orthogonale projector \(\mathrm{diag}(1,1,0)\) geeft \([1\ 1\ 0]^T\), afstand \(1\).</p>
<p><b>Besluit.</b> Zelfde beeldruimte, andere richting. Alleen de orthogonale projectie minimaliseert \(\|v-y\|_2\) over \(y\in\mathcal D\).</p>`));
    add(root, B('voorbeeld', ': rang-1-projector en orthonormale som', tex`<p><b>Gegeven.</b> \(a=[1\ 2\ 2]^T\), \(v=[3\ 0\ 0]^T\).</p>
<h4>1. Met (2.14)</h4>
<p>\(P_{\langle a\rangle}v=\dfrac{a^Tv}{a^Ta}\,a=\dfrac39\,a=\tfrac13[1\ 2\ 2]^T\).</p>
<h4>2. Met (2.16)</h4>
<p>Voor \(q_1=[1\ 0\ 0]^T\), \(q_2=[0\ \tfrac1{\sqrt2}\ \tfrac1{\sqrt2}]^T\): \((q_1^Tv)q_1+(q_2^Tv)q_2=3q_1=v\), want \(v\) ligt in die ruimte.</p>
<p><b>Besluit.</b> Bij één richting deel je door \(\|a\|^2\); bij een orthonormale basis vallen die delingen weg.</p>`));
    ui.quiz(root, { q: 'Welke matrix is een orthogonale projector?',
      opts: ['\\(\\begin{bmatrix}1&1\\\\0&0\\end{bmatrix}\\)', '\\(\\tfrac12\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\)', '\\(\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}\\)'], correct: 1,
      why: 'De eerste is idempotent maar niet symmetrisch (scheef). De derde is symmetrisch maar niet idempotent (het kwadraat is I; het is een spiegeling). De tweede is \\(aa^T/a^Ta\\) met \\(a=[1\\ 1]^T\\): idempotent én symmetrisch.' });
  },
  kern: [
    tex`Projector: \(P^2=P\). Elke \(v=Pv+(I-P)v\) met \(Pv\in R(P)\), \((I-P)v\in N(P)\) (2.8); de ontbinding is uniek. \(I-P\) is de complementaire projector.`,
    tex`Projector op \(\mathcal S_1\) in de richting van \(\mathcal S_2\): \(A(B^*A)^{-1}B^*\) (2.12), met \(R(A)=\mathcal S_1\), \(R(B)=\mathcal S_2^\perp\).`,
    tex`Orthogonaal: \(R(P)\perp N(P)\), equivalent \(P=P^*\) (Eigenschap 2.1). Dan \(\|P\|_2=1\).`,
    tex`Orthogonale projector op \(R(A)\): \(A(A^*A)^{-1}A^*\) (2.13); op één richting \(aa^*/a^*a\) (2.14); met orthonormale \(Q\): \(QQ^*\) en \(QQ^*v=\sum_i(q_i^*v)q_i\) (2.15)–(2.16).`,
    tex`Alleen de orthogonale projectie geeft het dichtstbijzijnde punt; Pythagoras: \(\|v\|^2=\|Pv\|^2+\|(I-P)v\|^2\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de orthogonale projector op \(\langle a\rangle\) met \(a=[1\ 1\ 0]^T\) en projecteer \(v=[2\ 0\ 5]^T\). Controleer Pythagoras.</p>`,
      a: tex`<p>\(P=\tfrac12\begin{bmatrix}1&1&0\\1&1&0\\0&0&0\end{bmatrix}\), \(Pv=[1\ 1\ 0]^T\), \(v-Pv=[1\ {-1}\ 5]^T\).</p>
<p>\(\|Pv\|^2+\|v-Pv\|^2=2+27\) \(=29=\|v\|^2\). ✓</p>` },
    { t: 'begrip', q: tex`<p>Toon aan: als \(P\) een projector is, dan is \(I-P\) dat ook, en \(R(I-P)=N(P)\).</p>`,
      a: tex`<p>\((I-P)^2=I-2P+P^2=I-P\). Als \(x\in N(P)\), dan \((I-P)x=x\), dus \(x\in R(I-P)\). Omgekeerd: \(P(I-P)u=(P-P^2)u=0\), dus elk element van \(R(I-P)\) ligt in \(N(P)\).</p>` },
    { t: 'reken', q: tex`<p>Is \(P=\begin{bmatrix}1&2\\0&0\end{bmatrix}\) een projector? Zo ja: op welke ruimte, in welke richting, en is hij orthogonaal?</p>`,
      a: tex`<p>\(P^2=\begin{bmatrix}1&2\\0&0\end{bmatrix}=P\): ja. \(R(P)=\langle[1\ 0]^T\rangle\) (de \(x\)-as). \(N(P)\): \(x_1+2x_2=0\), dus \(\langle[-2\ 1]^T\rangle\). Niet loodrecht op de \(x\)-as, en \(P\ne P^T\): scheef.</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat de eigenwaarden van een projector 0 of 1 zijn, en dat een orthogonale projector \(\|P\|_2=1\) heeft (als \(P\ne0\)).</p>`,
      a: tex`<p>Als \(Px=\lambda x\) met \(x\ne0\), dan \(\lambda x=Px=P^2x=\lambda^2x\), dus \(\lambda^2=\lambda\): \(\lambda\in\{0,1\}\).</p>
<p>Orthogonaal: \(v=Pv+(I-P)v\) met beide stukken loodrecht, dus \(\|Pv\|^2\le\|Pv\|^2+\|(I-P)v\|^2\) \(=\|v\|^2\): \(\|P\|_2\le1\). Voor \(v\in R(P)\) is \(Pv=v\), dus \(\|P\|_2=1\).</p>` },
  ],
});
