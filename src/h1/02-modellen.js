/* =====================================================================
   Hoofdstuk 1 · stap 2: Van data naar model (§1.3)
   ===================================================================== */
lessons.push({
  id: 'h1-modellen', title: 'Lineaire en niet-lineaire modellen',
  lead: 'Hoe kies je de functies waarmee je benadert? Je neemt een combinatie van basisfuncties. De vorm van de data, de fysica of de numeriek bepaalt welke basis het best past.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Van data naar functiebenadering</h2>
<p>Je ziet de data als een <b>steekproef</b> uit een onderliggende functie, die je meestal niet kent. Bij het opstellen van een model volg je twee principes.</p>
<ol><li>Je gebruikt kennis van het probleem om te kiezen welk soort functie je zoekt.</li>
<li>Je legt de structuur van het probleem bloot. Die is meestal laagdimensionaal. De <b>compressie</b> beeldt de hoogdimensionale data af op een laagdimensionale benadering, en de <b>reconstructie</b> doet het omgekeerde.</li></ol>
<p>Drie soorten problemen maken dat concreet.</p><h2>Benadering van vectoren in eindigdimensionale ruimtes</h2>
<p>Twee problemen die abstract hetzelfde zijn.</p>
<ul><li>Je hebt een opgemeten signaal \(b\in\mathbb{R}^m\) en enkele vooropgestelde signalen \(a_1,\ldots,a_n\in\mathbb{R}^m\). In welke mate zitten die in \(b\)?</li>
<li>Je hebt de filmscores \(b\in\mathbb{R}^m\) van één persoon en de scores \(a_1,\ldots,a_n\in\mathbb{R}^m\) van referentiepersonen. Hoe is die persoon samengesteld uit de referentiepersonen?</li></ul>
<p>Telkens zoek je de beste benadering van \(b\) in een deelruimte \(D\subseteq\mathbb{R}^m\).</p>
$$D=\langle a_1,\ldots,a_n\rangle$$<p>We veronderstellen \(m\gt n\). Het resultaat is een vector \(x=(x_1,\ldots,x_n)\) met</p>
$$b\approx\sum_{i=1}^{n}x_i\,a_i.$$
<p>De vector \(x\) is de laagdimensionale voorstelling van \(b\). Hoofdstuk 2 toont wat "beste" betekent en hoe je \(x\) goed berekent.</p>
<h3>Een klein voorbeeld</h3></div><div class="voorbeeld vb"><p><b>Gegeven.</b> \(b=(3,1,2)\), \(a_1=(1,0,1)\) en \(a_2=(0,1,0)\), met de gewone afstand.</p>
<h4>1. De beste benadering</h4>
$$\tfrac52a_1+a_2=(\tfrac52,1,\tfrac52),\qquad x=(\tfrac52,1)$$
<h4>2. Het verschil met \(b\)</h4>
$$b-\tfrac52a_1-a_2=(\tfrac12,0,-\tfrac12)$$
<p><b>Besluit.</b> Het verschil staat loodrecht op \(a_1\) en op \(a_2\). Hoofdstuk 2 toont dat de beste benadering altijd zo'n loodrechte projectie is.</p></div>`);

    // ---- figuur bij het voorbeeld: b, a₁, a₂ en het vlak D, draait vanzelf langs drie kijkhoeken ----
    {
      const bv = [3, 1, 2], a1 = [1, 0, 1], a2 = [0, 1, 0], yh = [2.5, 1, 2.5];
      const comb = (s, t) => [s * a1[0] + t * a2[0], s * a1[1] + t * a2[1], s * a1[2] + t * a2[2]];
      const f1 = v => v.toFixed(1), D2R = Math.PI / 180;
      /* kijkhoeken (azimut, elevatie in graden): schuin, langs het vlak (a₂ valt weg, b − ŷ staat loodrecht op de lijn D),
         loodrecht op het vlak (b valt op ŷ) */
      const KEYS = [{ az: -55, el: 22, t: 'schuin zicht' }, { az: 0, el: 2, t: 'langs het vlak D' }, { az: -90, el: 45, t: 'loodrecht op het vlak D' }];
      const W = 360, H = 320, pad = 14;
      const S0 = -0.2, S1 = 3.3, T0 = -0.3, T1 = 1.8;
      const box = [comb(S0, T0), comb(S0, T1), comb(S1, T0), comb(S1, T1), bv, [0, 0, 0], [3.3, 0, 0], [0, 2.2, 0], [0, 0, 3]];
      const C = [0, 1, 2].map(k => (Math.min(...box.map(u => u[k])) + Math.max(...box.map(u => u[k]))) / 2);
      const R = Math.max(...box.map(u => Math.hypot(u[0] - C[0], u[1] - C[1], u[2] - C[2])));
      const sc = (Math.min(W, H) / 2 - pad) / R;
      let az = KEYS[0].az * D2R, el = KEYS[0].el * D2R;
      const proj = u => { const v = [u[0] - C[0], u[1] - C[1], u[2] - C[2]]; return [v[0] * Math.cos(az) + v[1] * Math.sin(az), -Math.sin(el) * Math.sin(az) * v[0] + Math.sin(el) * Math.cos(az) * v[1] + Math.cos(el) * v[2]]; };
      const P = u => { const [p, q] = proj(u); return [W / 2 + sc * p, H / 2 - sc * q]; };
      const line = (u, v, st) => { const [x0, y0] = P(u), [x1, y1] = P(v); return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" style="${st}"/>`; };
      const lab = (u, t, col, dx, dy, anc = 'start') => { const [px, py] = P(u); return `<text x="${f1(px + dx)}" y="${f1(py + dy)}" text-anchor="${anc}" style="font-size:14px;font-weight:600;fill:${col};paint-order:stroke;stroke:var(--surface);stroke-width:3px">${t}</text>`; };
      const arrow = (from, to, col, w) => {
        const [x0, y0] = P(from), [x1, y1] = P(to), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
        if (L < 2) return `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="3" style="fill:${col}"/>`;
        const hl = Math.min(7 + 1.5 * w, 0.6 * L), ux = dx / L, uy = dy / L, hx = x1 - hl * ux, hy = y1 - hl * uy;
        return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(hx)}" y2="${f1(hy)}" style="stroke:${col};stroke-width:${w}"/><path d="M${f1(x1)},${f1(y1)} L${f1(hx - 0.5 * hl * uy)},${f1(hy + 0.5 * hl * ux)} L${f1(hx + 0.5 * hl * uy)},${f1(hy - 0.5 * hl * ux)}Z" style="fill:${col}"/>`;
      };
      /* hoekje bij ŷ: b − ŷ staat loodrecht op a₁ */
      const r = bv.map((t, k) => t - yh[k]), n = w => w.map(t => (0.25 * t) / Math.hypot(...w));
      const p1 = yh.map((t, k) => t + n(r)[k]), p2 = p1.map((t, k) => t - n(a1)[k]), p3 = yh.map((t, k) => t - n(a1)[k]);
      const svg = tag => {
        const [q1x, q1y] = P(p1), [q2x, q2y] = P(p2), [q3x, q3y] = P(p3), [yx, yy] = P(yh);
        let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:440px;display:block;margin:0" role="img" aria-label="De vectoren b, a1 en a2 in drie dimensies, vanuit wisselende kijkhoeken. a1 en a2 spannen het vlak D op. De beste benadering ŷ ligt in D, recht onder b.">`;
        [[3.3, 0, 0, 'e₁'], [0, 2.2, 0, 'e₂'], [0, 0, 3, 'e₃']].forEach(([p, q, t, nm]) => { s += line([0, 0, 0], [p, q, t], 'stroke:var(--line);stroke-width:1.2') + lab([p, q, t], nm, 'var(--muted)', 4, 4); });
        const cn = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]].map(([p, q]) => P(comb(p, q)));
        s += `<path d="M${cn.map(([px, py]) => f1(px) + ',' + f1(py)).join(' L')}Z" style="fill:var(--accent);fill-opacity:0.08;stroke:var(--accent);stroke-opacity:0.35;stroke-width:1"/>`;
        s += lab(comb(S1, T1), 'D', 'var(--accent)', -6, 16, 'end');
        s += line(bv, yh, 'stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 3');
        s += `<path d="M${f1(q1x)},${f1(q1y)} L${f1(q2x)},${f1(q2y)} L${f1(q3x)},${f1(q3y)}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>`;
        s += arrow([0, 0, 0], a1, 'var(--accent)', 2.8) + lab(a1, 'a₁', 'var(--accent)', 8, 14);
        s += arrow([0, 0, 0], a2, 'var(--accent)', 2.8) + lab(a2, 'a₂', 'var(--accent)', -6, 14, 'end');
        s += arrow([0, 0, 0], bv, 'var(--ink)', 2.6) + lab(bv, 'b', 'var(--ink)', 8, 0);
        s += `<circle cx="${f1(yx)}" cy="${f1(yy)}" r="4" style="fill:var(--warm)"/>` + lab(yh, 'ŷ', 'var(--warm)', -8, 4, 'end');
        if (tag) s += `<text x="10" y="20" style="font-size:12.5px;fill:var(--muted)">${tag}</text>`;
        return s + '</svg>';
      };
      const fig = add(root, '<figure class="fig-plot" style="max-width:460px;margin-left:0;margin-right:auto;position:relative"><div title="Sleep om zelf te draaien, dubbelklik om opnieuw te laten draaien" style="touch-action:pan-y;cursor:grab;user-select:none"></div><button type="button" class="pbtn" aria-label="pauzeer het draaien" style="position:absolute;top:10px;right:10px;padding:2px 9px;font-size:13px">❚❚</button></figure>');
      const pv = fig.children[0], btn = fig.children[1];
      /* tijdlijn: draaien (2.4 s) en stilstaan (2.6 s) per kijkhoek, in een lus */
      const MOVE = 2400, HOLD = 2600, SEG = MOVE + HOLD, ease = u => u * u * (3 - 2 * u);
      let t = 0, last = null, play = !matchMedia('(prefers-reduced-motion: reduce)').matches, vis = false, raf = 0;
      const at = tt => {
        const k = Math.floor(tt / SEG) % KEYS.length, u = (tt % SEG) / MOVE;
        if (u >= 1) return [KEYS[(k + 1) % KEYS.length].az, KEYS[(k + 1) % KEYS.length].el, KEYS[(k + 1) % KEYS.length].t];
        const A = KEYS[k], B = KEYS[(k + 1) % KEYS.length], e = ease(u);
        return [A.az + (B.az - A.az) * e, A.el + (B.el - A.el) * e, ''];
      };
      const show = tag => { pv.innerHTML = svg(tag); };
      const setBtn = () => { btn.textContent = play ? '❚❚' : '▶'; btn.setAttribute('aria-label', play ? 'pauzeer het draaien' : 'laat de figuur draaien'); };
      const frame = now => {
        raf = 0;
        if (!pv.isConnected) return;
        if (last !== null) t += now - last;
        last = now;
        const [A, E, tag] = at(t); az = A * D2R; el = E * D2R; show(tag);
        if (play && vis) raf = requestAnimationFrame(frame);
      };
      const run = () => { last = null; if (play && vis && !raf) raf = requestAnimationFrame(frame); };
      /* begin bij de eerste kijkhoek, stilstaand (zodat je meteen alles ziet) */
      t = SEG * KEYS.length - HOLD; show(KEYS[0].t);
      new IntersectionObserver(es => { vis = es[0].isIntersecting; run(); }).observe(pv);
      btn.addEventListener('click', () => { play = !play; setBtn(); run(); });
      let drag = null;
      pv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; pv.setPointerCapture(e.pointerId); pv.style.cursor = 'grabbing'; play = false; setBtn(); });
      pv.addEventListener('pointermove', e => {
        if (!drag) return;
        az -= (e.clientX - drag[0]) * 0.01;
        el = Math.max(-1.5, Math.min(1.5, el + (e.clientY - drag[1]) * 0.01));
        drag = [e.clientX, e.clientY]; show('');
      });
      const stop = () => { drag = null; pv.style.cursor = 'grab'; };
      pv.addEventListener('pointerup', stop);
      pv.addEventListener('pointercancel', stop);
      pv.addEventListener('dblclick', () => { play = true; setBtn(); run(); });
      setBtn();
    }
    add(root, tex`<div class="prose"><h2>Lineaire benadering van functies</h2>
<p>Vaak benader je een functie \(f(x)\) met een eindig aantal basisfuncties. Bij een <b>lineaire benadering</b> heeft die de vorm</p>$$y_n(x)=\sum_{k=0}^{n}a_k\varphi_k(x). \tag{1.1}$$
<p>De \(\varphi_k(x)\) zijn gegeven, lineair onafhankelijke functies. "Lineair" slaat op de coëfficiënten \(a_k\), de \(\varphi_k\) zelf mogen niet-lineair zijn in \(x\). Een populaire keuze zijn de monomen \(\varphi_k(x)=x^k\), zie les 3 en hoofdstuk 4. Er zijn drie soorten redenen om een andere basis te kiezen.</p><h3>Een eerste reden, de vorm van de kromme</h3>
<p>Periodieke functies benader je best met een lineaire combinatie van</p>
$$\begin{aligned}&1,\ \cos(\omega x),\ \cos(2\omega x),\ \ldots,\\&\sin(\omega x),\ \sin(2\omega x),\ \ldots\end{aligned}\qquad\text{met }\omega=2\pi/T \tag{1.2}$$
<p>met \(T\) de periode. Dat heten <b>trigonometrische benaderingen</b>. Je vindt ze bijvoorbeeld door een Fourierreeks af te breken.</p>
<p>Figuur 1.1 van de cursus toont een kromme die eerst steil daalt en dan afvlakt. Ze lijkt niet op een veelterm, maar wel op</p>$$y(x)=a+\frac bx+\frac c{x^2}.$$
<p>Je benadert ze dan best met negatieve machten van \(x\).</p>
$$y_n(x)=a_0+a_1x^{-1}+a_2x^{-2}+\cdots+a_nx^{-n} \tag{1.3}$$
<p>Dan heb je minder termen nodig dan met een veelterm. Soms neem je halve machten.</p>$$y(x)=a_0+a_1\sqrt x+a_2x+a_3x\sqrt x+a_4x^2+\cdots \tag{1.4}$$
<p>Ook <b>splinebenaderingen</b> zijn dan geschikt. Je verdeelt het interval in stukken en neemt op elk stuk een andere veelterm (hoofdstuk 5). Welke basis je kiest, is meestal een kwestie van ervaring.</p></div>`);

    add(root, tex`<div class="prose"><h3>Een tweede reden, de fysica</h3>
<p>Het verval van een radioactief mengsel is volgens de fysica exponentieel. Je neemt dan</p>$$y(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt}. \tag{1.5}$$
<p>Ken je de stoffen in het mengsel, dan ken je de vervalconstanten \(\lambda_k\) en zoek je enkel de \(a_k\). Dat zijn de beginhoeveelheden van de stoffen. De benadering geeft dus meteen een interpretatie van het experiment.</p>
<h3>Een derde reden, de numeriek</h3>
<p>Om de beste coëfficiënten te vinden, moet je doorgaans lineaire stelsels oplossen. Voor sommige basisfuncties zijn die bijzonder slecht geconditioneerd, en verlies je veel beduidende cijfers door afrondingsfouten. Hoofdstuk 4 toont dat voor de monomen \(1,x,x^2,\ldots\)</p><h2>Niet-lineaire benaderingen</h2>
<p>Een benadering die niet van de vorm (1.1) is, heet <b>niet-lineair</b>. Dat is zo als in (1.5) ook de \(\lambda_k\) onbekend zijn. Zulke problemen komen vaak voor bij fysische experimenten, en zijn dikwijls slecht geconditioneerd, dus zeer gevoelig voor fouten op de gegevens.</p>
<p>Het bekendst zijn de <b>rationale benaderingen</b>.</p>$$y_{m,n}(x)=\frac{a_0+a_1x+\cdots+a_mx^m}{b_0+b_1x+\cdots+b_nx^n} \tag{1.6}$$
<p>Ze zijn geschikt om te benaderen in het complexe vlak, en voor reële functies met singuliere punten in het interval of er vlakbij. Ook neurale netwerken zijn niet-lineaire benaderingen. Die komen in het derde deel van de cursus.</p></div>`);
    ui.quiz(root, { q: 'Welke benadering is lineair in de zin van (1.1)?',
      opts: ['\\(a_0+a_1e^{-\\lambda t}\\) met onbekende \\(a_0,a_1,\\lambda\\)', '\\(a_0+a_1\\sqrt x+a_2x\\) met onbekende \\(a_0,a_1,a_2\\)', '\\(\\dfrac{a_0+a_1x}{1+b_1x}\\) met onbekende \\(a_0,a_1,b_1\\)'], correct: 1,
      why: 'De basisfuncties \\(1,\\sqrt x,x\\) liggen vast, en de onbekenden staan er lineair voor. In de andere twee zit een onbekende in een exponent of in de noemer.' });
  },
});
