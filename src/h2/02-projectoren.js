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

    // ---- demo: scheve vs orthogonale projectie in R^2 (sleepbaar) ----
    add(root, tex`<div class="prose"><h2>Demo, welke projectie ligt het dichtst bij \(v\)?</h2>
<p>De projector \(P\) projecteert op de horizontale as \(R(P)\), evenwijdig met de rechte \(N(P)\). Sleep \(v\) en het punt op \(N(P)\). Bij welke richting van \(N(P)\) ligt \(Pv\) het dichtst bij \(v\)?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let W = 320; const H = 280, S = 55, X = x => W / 2 + x * S, Y = y => H / 2 - y * S;
      const XM = () => W / 2 / S - 0.2, YM = () => H / 2 / S - 0.2;
      const START = { v: [1.1, 1.9], n: [-1.6, 1.6] };
      let P = JSON.parse(JSON.stringify(START)), drag = null;
      const line = (p, q, col, w, dash) => `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" style="stroke:${col};stroke-width:${w}${dash ? ';stroke-dasharray:' + dash : ''}"/>`;
      const arrow = (p, q, col, w) => {
        const ang = Math.atan2(Y(q[1]) - Y(p[1]), X(q[0]) - X(p[0])), L = 11, h = 5, px = X(q[0]), py = Y(q[1]), len = Math.hypot(px - X(p[0]), py - Y(p[1]));
        if (len < L + 2) return '';
        const bx = px - L * Math.cos(ang), by = py - L * Math.sin(ang);
        return `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w}"/><polygon points="${px},${py} ${bx - h * Math.sin(ang)},${by + h * Math.cos(ang)} ${bx + h * Math.sin(ang)},${by - h * Math.cos(ang)}" style="fill:${col}"/>`;
      };
      const txt = (x, y, t, col, anchor, it) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" style="fill:${col};font-size:15px;${it ? 'font-style:italic;' : ''}pointer-events:none">${t}</text>`;
      const stat = (t, cls) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:8px 12px"><div style="font-size:12px;color:var(--muted)">${t}</div><b class="${cls}" style="font-size:17px;font-variant-numeric:tabular-nums"></b></div>`;
      c.insertAdjacentHTML('beforeend', `<button type="button" class="p-reset" style="height:28px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px">beginstand</button>`);
      out.innerHTML = `<svg class="p-svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-height:360px;touch-action:none;user-select:none;overflow:hidden" role="img" aria-label="sleepbare v en richting van N(P), met de projectie Pv op de horizontale as"></svg>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:10px">${stat('hoek tussen R(P) en N(P)', 'p-th')}${stat('‖v − Pv‖₂', 'p-d')}${stat('loodrechte afstand', 'p-o')}${stat('‖P‖₂', 'p-n')}</div>`;
      const svg = out.querySelector('.p-svg'), q = k => out.querySelector('.' + k);
      const nl2 = x => x.toFixed(2).replace('.', ',');
      const draw = () => {
        const { v, n } = P, b = Math.atan2(n[1], n[0]), sb = Math.sin(b), cb = Math.cos(b);
        const t = v[0] - v[1] * cb / sb, Pv = [t, 0], dist = Math.abs(v[1] / sb), orth = Math.abs(v[1]);
        let deg = (b * 180 / Math.PI) % 180; if (deg < 0) deg += 180;
        const R = Math.hypot(XM(), YM()) + 1;
        let s = '';
        for (let gx = -Math.floor(XM()); gx <= Math.floor(XM()); gx++) if (gx) s += line([gx, -YM() - 1], [gx, YM() + 1], 'var(--line)', 1);
        for (let gy = -Math.floor(YM()); gy <= Math.floor(YM()); gy++) if (gy) s += line([-XM() - 1, gy], [XM() + 1, gy], 'var(--line)', 1);
        s += line([0, -YM() - 1], [0, YM() + 1], 'var(--line)', 1.4);
        s += line([-XM() - 1, 0], [XM() + 1, 0], 'var(--muted)', 2.4) + txt(W - 8, Y(0) - 8, 'R(P)', 'var(--muted)', 'end');
        s += line([-R * cb, -R * sb], [R * cb, R * sb], 'var(--muted)', 1.4, '6 5');
        s += line(v, [v[0], 0], 'var(--ok)', 1.6, '2 4');
        s += arrow([0, 0], Pv, 'var(--accent)', 3) + arrow(Pv, v, 'var(--warm)', 2.6) + arrow([0, 0], v, 'var(--ink)', 2.6);
        const lab = (p, t, col, dy) => txt(X(p[0]), Y(p[1]) + dy, t, col, 'middle', true);
        s += lab(Pv, 'Pv', 'var(--accent)', v[1] >= 0 ? 20 : -10);
        [['v', 'var(--ink)'], ['n', 'var(--muted)']].forEach(([k, col]) => {
          const p = P[k], nn = Math.hypot(...p) || 1;
          s += `<circle data-k="${k}" cx="${X(p[0])}" cy="${Y(p[1])}" r="9" style="fill:var(--surface);stroke:${col};stroke-width:2.5;cursor:grab"/><circle data-k="${k}" cx="${X(p[0])}" cy="${Y(p[1])}" r="22" style="fill:transparent;cursor:grab"/>`;
          s += k === 'v' ? txt(X(p[0]) + 22 * p[0] / nn, Y(p[1]) - 22 * p[1] / nn + 5, 'v', col, 'middle', true) : txt(X(p[0]) + 16, Y(p[1]) + 5, 'N(P)', col, 'start');
        });
        svg.innerHTML = s;
        const ok = Math.abs(deg - 90) < 0.5;
        q('p-th').textContent = deg.toFixed(0) + '°';
        q('p-d').textContent = nl2(dist); q('p-d').style.color = ok ? 'var(--ok)' : 'var(--ink)';
        q('p-o').textContent = nl2(orth); q('p-n').textContent = nl2(1 / Math.abs(sb));
      };
      const fit = () => { const cw = out.clientWidth || 320, nw = Math.max(320, Math.round(cw * H / Math.min(360, cw * H / 320))); if (nw !== W) { W = nw; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); draw(); const u = svg.closest('.demo-body, figure'); if (u) u.style.minHeight = ''; } };
      if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(out);
      const toWorld = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(svg.getScreenCTM().inverse()); return [Math.max(-XM(), Math.min(XM(), (r.x - W / 2) / S)), Math.max(-YM(), Math.min(YM(), (H / 2 - r.y) / S))]; };
      svg.addEventListener('pointerdown', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; drag = k; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
      svg.addEventListener('pointermove', e => {
        if (!drag) return; let p = toWorld(e);
        if (drag === 'n') {
          // richting van N(P): niet evenwijdig met R(P) (minstens 8°), en vast op 90° binnen 2°
          let a = Math.atan2(p[1], p[0]), r = Math.max(0.8, Math.min(2.4, Math.hypot(...p)));
          let d = ((a * 180 / Math.PI) % 180 + 180) % 180, up = Math.sin(a) >= 0 ? 1 : -1;
          d = Math.max(8, Math.min(172, d)); if (Math.abs(d - 90) < 2) d = 90;
          a = d * Math.PI / 180; p = [up * r * Math.cos(a), up * r * Math.sin(a)];
        } else if (Math.abs(p[1]) < 0.15) p = [p[0], p[1] < 0 ? -0.15 : 0.15];
        P[drag] = p; draw();
      });
      const end = () => { drag = null; };
      svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
      c.querySelector('.p-reset').addEventListener('click', () => { P = JSON.parse(JSON.stringify(START)); draw(); });
      draw();
    }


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
