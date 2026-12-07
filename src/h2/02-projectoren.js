/* =====================================================================
   Hoofdstuk 2 · stap 2: Projectoren (§2.2)
   ===================================================================== */
lessons.push({
  id: 'h2-projectoren', title: 'Projectoren',
  lead: 'Wat is een projector? Een matrix \\(P\\) met \\(P^2=P\\). Ze projecteert een vector op haar bereik, in de richting van haar nulruimte. Staan die twee ruimten loodrecht op elkaar, dan is de projectie orthogonaal en is \\(P=P^*\\).',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Denk aan de schaduw van een stok op de grond. De grond is het vlak waarop je projecteert. De richting van het licht bepaalt waar de schaduw valt. Staat de zon recht boven de stok, dan valt het licht loodrecht op de grond. Dat is een orthogonale projectie. Staat de zon schuin, dan is de projectie scheef.</p>
<p>Een projector is een matrix die zo'n schaduw maakt. Twee keer projecteren verandert niets meer, want de schaduw ligt al op de grond. Daarom is \(P^2=P\). De orthogonale projectie is bijzonder. Ze geeft het punt van het vlak dat het dichtst bij de vector ligt. Daarom speelt ze de hoofdrol bij het zoeken van de beste benadering.</p></div>`);
    add(root, B('definitie', ' 2.2.2: projector', tex`<p>Een <b>projector</b> is een matrix \(P\in\mathbb{C}^{m\times m}\) die idempotent is, dat wil zeggen \(P^2=P\).</p>`));
    add(root, tex`<div class="prose"><h2>Ontbinden volgens bereik en nulruimte</h2>
<p>Neem een willekeurige vector \(v\in\mathbb{C}^m\). Dan ligt \(Pv\) in \(R(P)\), volgens de definitie van het bereik. En \((I-P)v\) ligt in \(N(P)\), want</p>
$$P(I-P)v=(P-P^2)v=(P-P)v=0.$$
<p>Je kan \(v\) dus ontbinden in een stuk in \(R(P)\) en een stuk in \(N(P)\).</p>
$$v=\underbrace{Pv}_{\in R(P)}+\underbrace{(I-P)v}_{\in N(P)} \tag{2.8}$$
<p>Vier eigenschappen volgen.</p>
<ul><li>Als \(v\in R(P)\), dan is \(Pv=v\). Inderdaad, dan bestaat er een \(u\) met \(v=Pu\), dus \(Pv=P^2u=Pu=v\).</li>
<li>\(R(P)\cap N(P)=\{0\}\). Neem \(x\) in beide ruimten. Omdat \(x\in R(P)\) is \(x=Px\), en omdat \(x\in N(P)\) is \(Px=0\). Dus \(x=0\).</li>
<li>\(\dim R(P)+\dim N(P)=m\). Dat volgt uit de eerste dimensiestelling en de vorige eigenschap.</li>
<li>De ontbinding volgens \(R(P)\) en \(N(P)\) is uniek. Stel \(v=x_1+y_1=x_2+y_2\) met \(x_1,x_2\in R(P)\) en \(y_1,y_2\in N(P)\). Voor \(i\in\{1,2\}\) is \(Pv=Px_i+Py_i=Px_i=x_i\). Dus \(x_1=x_2\).</li></ul>
<p>Meetkundig projecteert \(P\) een vector op de ruimte \(R(P)\), in de richting die \(N(P)\) bepaalt.</p>

<h2>De complementaire projector</h2>
<p>De matrix \(\widetilde P=I-P\) is ook een projector, want</p>
$$\widetilde P^2=(I-P)^2=I-P-P+P^2=I-P=\widetilde P.$$
<p>Verder is \(R(I-P)=N(P)\) en \(N(I-P)=R(P)\). Je kan de ontbinding (2.8) dus ook schrijven als</p>
$$v=\underbrace{(I-\widetilde P)v}_{\in R(P)}+\underbrace{\widetilde Pv}_{\in N(P)}.$$
<p>De matrix \(\widetilde P\) projecteert op \(N(P)\), in de richting die \(R(P)\) bepaalt. Daarom heet ze de <b>complementaire projector</b> van \(P\).</p>

<h2>Voorbeeld 2.3, een scheve projector</h2>
<p>De matrix</p>
$$P=\begin{bmatrix}1&0&0\\0&1&-1\\0&0&0\end{bmatrix} \tag{2.9}$$
<p>is een projector, want \(P^2=P\). Reken het na. De eerste rij van \(P^2\) is \((1,0,0)\). De tweede rij is \((0,1,-1)\,P=(0,1,-1)\). De derde rij is nul. Het bereik en de nulruimte zijn</p>
$$\begin{aligned}R(P)&=\bigl\{[x_1\ x_2\ x_3]^T\mid x_3=0\bigr\},\\N(P)&=\bigl\{k\,[0\ 1\ 1]^T\mid k\in\mathbb{C}\bigr\}.\end{aligned} \tag{2.10}$$
<p>Dus \(P\) projecteert in \(\mathbb{R}^3\) op het horizontale vlak, in de richting van de vector \([0\ 1\ 1]^T\). Met \(v=[1\ 1\ 1]^T\) is \(Pv=[1\ 0\ 0]^T\). Merk op dat \(v-Pv=[0\ 1\ 1]^T\), precies de richting van projectie. Dat is het linkerluik van Figuur 2.2 van de cursus.</p>
<p>De complementaire projector is</p>
$$\widetilde P=I-P=\begin{bmatrix}0&0&0\\0&0&1\\0&0&1\end{bmatrix}.$$
<p>Met \(w=[1\ 2\ 3]^T\) is \(\widetilde Pw=[0\ 3\ 3]^T\in N(P)\). De richting van projectie is voor deze vector</p>
$$w-\widetilde Pw=\begin{bmatrix}1\\-1\\0\end{bmatrix}\in R(P).$$
<p>Dat is het rechterluik van Figuur 2.2 van de cursus.</p>

<h2>Een projector bouwen met gegeven ruimten</h2>
<p>In de praktijk is het omgekeerde probleem interessanter. Je krijgt twee deelruimten \(\mathcal S_1\) en \(\mathcal S_2\) met</p>
$$\dim(\mathcal S_1)=n,\qquad\dim(\mathcal S_2)=m-n,\qquad\mathcal S_1\cap\mathcal S_2=\{0\}. \tag{2.11}$$
<p>Zoek een idempotente matrix \(P_{\mathcal S_1,\mathcal S_2}\) die projecteert op \(\mathcal S_1\) in de richting van \(\mathcal S_2\).</p>
<p>Neem een basis \(a_1,\ldots,a_n\) van \(\mathcal S_1\) en een basis \(b_1,\ldots,b_n\) van het orthogonaal complement \(\mathcal S_2^\perp\). Zet ze als kolommen in de \(m\times n\)-matrices \(A\) en \(B\). Neem een willekeurige vector \(v\in\mathbb{C}^m\). De vector \(v_1=P_{\mathcal S_1,\mathcal S_2}v\) moet in \(\mathcal S_1\) liggen, dus is hij een combinatie van de kolommen van \(A\), \(v_1=Ay\). Je eist</p>
$$(v-v_1)\in\mathcal S_2\iff(v-v_1)\perp\mathcal S_2^\perp=\langle b_1,\ldots,b_n\rangle.$$
<p>Dat geeft achtereenvolgens</p>
$$\begin{aligned}b_j^*(v-v_1)&=0,\qquad j=1,2,\ldots,n,\\B^*(v-v_1)&=0,\\B^*(v-Ay)&=0,\\B^*v&=B^*Ay.\end{aligned}$$
<p>Onder de voorwaarden (2.11) is de \(n\times n\)-matrix \(B^*A\) inverteerbaar. De cursus vraagt je dat zelf te bewijzen. Het bewijs staat hieronder. Je vindt dan</p>
$$y=(B^*A)^{-1}B^*v,\qquad v_1=Ay=A(B^*A)^{-1}B^*v,$$
<p>en dus</p>
$$P_{\mathcal S_1,\mathcal S_2}=A(B^*A)^{-1}B^*. \tag{2.12}$$
<p>Die matrix is inderdaad idempotent. Schrijf \(P^2=A(B^*A)^{-1}\,(B^*A)\,(B^*A)^{-1}B^*\). Het middelste product geeft \(I\), dus \(P^2=P\).</p></div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Een vierkante matrix is inverteerbaar als enkel de nulvector op nul wordt afgebeeld. Een vector die \(B^*A\) op nul afbeeldt, geeft een vector die in beide ruimten tegelijk ligt.</p>
<p>Stel \(B^*Ay=0\). Noem \(x=Ay\). Dan ligt \(x\) in \(\mathcal S_1\), want het is een combinatie van de kolommen van \(A\). En \(B^*x=0\) zegt dat \(x\) loodrecht staat op alle \(b_j\), dus op \(\mathcal S_2^\perp\). Dan ligt \(x\) in \((\mathcal S_2^\perp)^\perp=\mathcal S_2\). Volgens (2.11) is \(\mathcal S_1\cap\mathcal S_2=\{0\}\), dus \(x=Ay=0\). Omdat de kolommen van \(A\) een basis zijn, zijn ze lineair onafhankelijk, en dus is \(y=0\). De matrix \(B^*A\) is inverteerbaar.</p>`, 'Bewijs dat \\(B^*A\\) inverteerbaar is'));
    add(root, tex`<div class="prose"><h2>Voorbeeld 2.4, terug naar (2.9)</h2>
<p>Neem de ruimten (2.10) van het vorige voorbeeld. Een mogelijke keuze voor \(A\) en \(B\) is</p>
$$A=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix},\qquad B=\begin{bmatrix}1&1\\0&1\\0&-1\end{bmatrix}.$$
<p>De kolommen van \(A\) spannen het vlak \(x_3=0\) op. De kolommen van \(B\) staan loodrecht op \([0\ 1\ 1]^T\), dus ze spannen \(N(P)^\perp\) op. Invullen in (2.12) geeft opnieuw (2.9). Reken het na. Je vindt \(B^*A=\begin{bmatrix}1&0\\1&1\end{bmatrix}\) en \((B^*A)^{-1}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}\). Dan is \((B^*A)^{-1}B^*=\begin{bmatrix}1&0&0\\0&1&-1\end{bmatrix}\), en vooraan vermenigvuldigen met \(A\) voegt een nulrij toe. Dat is (2.9).</p>

<h2>Orthogonale projectoren</h2></div>`);
    add(root, B('definitie', ' 2.2.3: orthogonale projector', tex`<p>Een projector \(P\) is <b>orthogonaal</b> als \(R(P)\) en \(N(P)\) loodrecht op elkaar staan. Een projector die niet orthogonaal is, heet een <b>scheve projector</b>.</p>`));
    add(root, B('eigenschap', ' 2.1', tex`<p>Een projector \(P\) is orthogonaal als en slechts als \(P=P^*\).</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Kies een orthonormale basis die eerst \(R(P)\) en dan \(N(P)\) opspant. In die basis is \(P\) een diagonaalmatrix met enen en nullen. Die is reëel en symmetrisch, dus \(P=P^*\). Omgekeerd maakt \(P=P^*\) het inwendig product van een vector uit \(R(P)\) en een uit \(N(P)\) nul.</p>
<p><b>De voorwaarde is nodig.</b> Neem een orthonormale basis \(q_1,\ldots,q_n\) van \(R(P)\) en een orthonormale basis \(q_{n+1},\ldots,q_m\) van \(N(P)\). Omdat beide ruimten volgens de definitie loodrecht op elkaar staan, is \(Q=[q_1\ \cdots\ q_n\ q_{n+1}\ \cdots\ q_m]\) een unitaire matrix. Dan is</p>
$$\begin{aligned}PQ&=[q_1\ \cdots\ q_n\ 0\ \cdots\ 0]\\\implies Q^*PQ&=\operatorname{diag}(1,\ldots,1,0,\ldots,0).\end{aligned}$$
<p>Omdat \(Q^*PQ\) reëel en diagonaal is, is \(Q^*PQ=(Q^*PQ)^*=Q^*P^*Q\). Vermenigvuldig links met \(Q\) en rechts met \(Q^*\). Dan volgt \(P=P^*\).</p>
<p><b>De voorwaarde is voldoende.</b> Neem een willekeurige \(x=Pu\in R(P)\) en \(y\in N(P)\). Dan is</p>
$$x^*y=(Pu)^*y=u^*P^*y=u^*Py=0.$$
<p>De ruimten \(R(P)\) en \(N(P)\) staan dus loodrecht op elkaar.</p>`));
    add(root, tex`<div class="prose"><h2>De orthogonale projector op een deelruimte</h2>
<p>Bouw nu een projector \(P_{\mathcal D}\) die orthogonaal projecteert op een gegeven ruimte \(\mathcal D\) van dimensie \(n\). Vertrek van basisvectoren \(a_1,\ldots,a_n\) van \(\mathcal D\), de kolommen van \(A\). De afleiding is dezelfde als voor de scheve projector. Nu eis je dat</p>
$$(v-v_1)\perp\mathcal D=\langle a_1,\ldots,a_n\rangle.$$
<p>Dat is (2.12) met \(B=A\). Je vindt</p>
$$P_{\mathcal D}=A(A^*A)^{-1}A^*. \tag{2.13}$$
<p>Merk op dat \(P_{\mathcal D}=P_{\mathcal D}^*\), zoals Eigenschap 2.1 voorspelt. Je kan ook aantonen dat \(\|P_{\mathcal D}\|_2=1\), bijvoorbeeld met de singuliere-waardenontbinding van \(A\). Een korte redenering zonder die ontbinding gaat zo. Voor elke \(v\) is \(v=P_{\mathcal D}v+(I-P_{\mathcal D})v\), met twee stukken die loodrecht op elkaar staan. Volgens Pythagoras is dan \(\|v\|_2^2=\|P_{\mathcal D}v\|_2^2+\|(I-P_{\mathcal D})v\|_2^2\ge\|P_{\mathcal D}v\|_2^2\). Voor \(v\in\mathcal D\) geldt de gelijkheid.</p>
<p>De projector op het orthogonaal complement van \(\mathcal D\) is de complementaire projector.</p>
$$P_{\mathcal D^\perp}=I-P_{\mathcal D}=I-A(A^*A)^{-1}A^*$$
<p>Waarom is de orthogonale projectie zo belangrijk? Van alle projecties op \(\mathcal D\) geeft ze het punt dat het dichtst bij \(v\) ligt. Vergelijk in het vorige voorbeeld de scheve projector (2.9) met de orthogonale projector \(\operatorname{diag}(1,1,0)\) op hetzelfde vlak. Voor \(v=[1\ 1\ 1]^T\) geeft de scheve projector \([1\ 0\ 0]^T\), op afstand \(\sqrt2\). De orthogonale projector geeft \([1\ 1\ 0]^T\), op afstand \(1\). De laatste les van dit hoofdstuk bewijst dat dit altijd zo is.</p></div>`);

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


    add(root, tex`<div class="prose"><h2>Voorbeeld 2.5, een orthogonale projector</h2>
<p>Bouw een orthogonale projector op</p>
$$\mathcal D=\left\langle\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}1\\1\\0\end{bmatrix}\right\rangle.$$
<p>Kies</p>
$$A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix},\qquad A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad(A^TA)^{-1}=\begin{bmatrix}2/3&-1/3\\-1/3&2/3\end{bmatrix}.$$
<p>Zo vind je</p>
$$P_{\mathcal D}=A(A^TA)^{-1}A^T=\begin{bmatrix}2/3&1/3&1/3\\1/3&2/3&-1/3\\1/3&-1/3&2/3\end{bmatrix}.$$
<p>Merk op dat \(P_{\mathcal D}\) symmetrisch is, dat \(P_{\mathcal D}^2=P_{\mathcal D}\), en dat de rang van \(P_{\mathcal D}\) gelijk is aan \(2\). Neem \(v=[1\ 2\ 3]^T\). Dan is</p>
$$v_1=P_{\mathcal D}v=\begin{bmatrix}7/3\\2/3\\5/3\end{bmatrix}=\frac53\begin{bmatrix}1\\0\\1\end{bmatrix}+\frac23\begin{bmatrix}1\\1\\0\end{bmatrix}.$$
<p>Het verschil is</p>
$$v_2=v-P_{\mathcal D}v=\begin{bmatrix}-4/3\\4/3\\4/3\end{bmatrix},$$
<p>met \([1\ 0\ 1]\,v_2=0\) en \([1\ 1\ 0]\,v_2=0\). Het verschil staat dus loodrecht op beide basisvectoren van \(\mathcal D\).</p>

<h2>Twee speciale gevallen</h2>
<p>Bekijk tot slot twee speciale gevallen van (2.13).</p>
<p><b>Eén basisvector.</b> Is \(n=1\), dan is er maar één basisvector \(a\) en is \(\mathcal D=\langle a\rangle\). De matrix \(A\) is dan \(m\times1\) en \(A^*A=a^*a\) is een getal. Je vindt</p>
$$P_{\langle a\rangle}=\frac{aa^*}{a^*a}=\frac{aa^*}{\|a\|_2^2},\qquad P_{\langle a\rangle^\perp}=I-\frac{aa^*}{a^*a}. \tag{2.14}$$
<p>Bijvoorbeeld met \(a=[1\ 2\ 2]^T\) en \(v=[3\ 0\ 0]^T\) is \(P_{\langle a\rangle}v=\dfrac{a^Tv}{a^Ta}\,a=\dfrac39\,a=\tfrac13[1\ 2\ 2]^T\).</p>
<p><b>Een orthonormale basis.</b> Is \(q_1,q_2,\ldots,q_n\) een orthonormale basis van \(\mathcal D\) en \(Q=[q_1\ \cdots\ q_n]\), dan is \(Q^*Q\) de eenheidsmatrix. Je vindt</p>
$$P_{\mathcal D}=QQ^*,\qquad P_{\mathcal D^\perp}=I-QQ^*, \tag{2.15}$$
<p>en dus</p>
$$P_{\mathcal D}v=QQ^*v=\sum_{i=1}^{n}(q_i^*v)\,q_i,\qquad v\in\mathbb{C}^m. \tag{2.16}$$
<p>De orthogonale projectie op \(\mathcal D\) is dan gewoon de som van de projecties op de afzonderlijke basisvectoren. Er moet geen stelsel meer opgelost worden. Dat is opnieuw het voordeel van een orthonormale basis.</p></div>`);
    ui.quiz(root, { q: 'Welke matrix is een orthogonale projector?',
      opts: ['\\(\\begin{bmatrix}1&1\\\\0&0\\end{bmatrix}\\)', '\\(\\tfrac12\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\)', '\\(\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix}\\)'], correct: 1,
      why: 'De tweede is symmetrisch en idempotent, want \\(\\tfrac14\\begin{bmatrix}2&2\\\\2&2\\end{bmatrix}=\\tfrac12\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\). Dat is \\(aa^T/\\|a\\|^2\\) met \\(a=(1,1)\\). De eerste is een projector maar niet symmetrisch, dus scheef. De derde is geen projector, want \\(2^2\\ne2\\).' });
  },
});
