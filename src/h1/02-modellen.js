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

    // ---- demo: keuze van de basis ----
    add(root, tex`<div class="prose"><h2>Demo, de juiste basis spaart termen</h2>
<p>De functie \(f(x)=e^{1/x}\) op \([0.5,\,4]\) daalt eerst steil en vlakt dan af, zoals in Figuur 1.1. Drie negatieve machten \(1,x^{-1},x^{-2}\) benaderen haar met een fout van \(0.27\). Hoeveel gewone machten \(1,x,x^2,\dots\) heb je nodig voor dezelfde fout?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const f = x => Math.exp(1 / x), xs = linspace(0.5, 4, 300), ys = xs.map(f), NMAX = 11;
      const coef = (n, neg) => lsq(Array.from({ length: n }, (_, k) => x => x ** (neg ? -k : k)), xs, ys);
      const ev = (cs, neg) => x => cs.reduce((s, ak, k) => s + ak * x ** (neg ? -k : k), 0);
      const err = g => maxAbs(x => f(x) - g(x), 0.5, 4, 600);
      const Q = Array.from({ length: NMAX }, (_, i) => { const g = ev(coef(i + 1, true), true); return { g, e: err(g) }; });
      const P = Array.from({ length: NMAX }, (_, i) => { const g = ev(coef(i + 1, false), false); return { g, e: err(g) }; });
      const sup = k => String(k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
      const pow = (k, neg) => k === 0 ? '1' : k === 1 && !neg ? 'x' : 'x' + (neg ? '⁻' : '') + sup(k);
      const sw = (col, dash) => `<svg width="22" height="8" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:${col};stroke-width:2.6${dash ? ';stroke-dasharray:5 3' : ''}"/></svg>`;
      const chip = 'display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;padding:0 6px;border-radius:7px;font:inherit;font-size:14px;border:1px solid';
      const cardCss = 'background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 12px;display:flex;flex-direction:column;gap:8px';
      const foot = cls => `<div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);margin-top:auto;padding-top:6px;font-size:13px"><span style="color:var(--muted)">grootste fout</span><b class="${cls}" style="font-variant-numeric:tabular-nums"></b></div>`;
      const FULL = { x0: 0.5, x1: 4, y0: 0, y1: 8 };
      let V = { ...FULL }, autoY = false;
      c.insertAdjacentHTML('beforeend', '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;color:var(--muted)"><span>Sleep in de grafiek om in te zoomen.</span><button type="button" class="pbtn" data-a="reset" style="padding:4px 10px;flex:none">geheel tonen</button></div>');
      const bReset = c.querySelector('[data-a=reset]');
      out.innerHTML = `<div class="b-plot"></div><div class="split" style="margin-top:10px;align-items:stretch">
<div style="${cardCss}"><div style="font-size:13px;color:var(--muted);min-height:28px;display:flex;align-items:center">${sw('var(--accent)')}negatieve machten</div><div role="group" aria-label="gebruikte negatieve machten, klik om er meer of minder te nemen" style="display:flex;flex-wrap:wrap;gap:4px">${Array.from({ length: NMAX }, (_, k) => `<button type="button" data-m="${k + 1}" title="neem 1 tot en met ${pow(k, true)}" style="${chip};cursor:pointer">${pow(k, true)}</button>`).join('')}</div>${foot('b-eN')}</div>
<div style="${cardCss}"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span style="font-size:13px;color:var(--muted)">${sw('var(--warm)', true)}gewone machten</span><button type="button" class="pbtn" data-a="play" style="width:34px;height:28px;padding:0;display:inline-flex;align-items:center;justify-content:center"></button></div><div role="group" aria-label="gebruikte gewone machten, klik om er meer of minder te nemen" style="display:flex;flex-wrap:wrap;gap:4px">${Array.from({ length: NMAX }, (_, k) => `<button type="button" data-n="${k + 1}" title="neem 1 tot en met ${pow(k)}" style="${chip};cursor:pointer">${pow(k)}</button>`).join('')}</div>${foot('b-eP')}</div></div>`;
      const plot = out.querySelector('.b-plot'), eNode = out.querySelector('.b-eP'), eNNode = out.querySelector('.b-eN');
      let m = 3;
      /* fout met 2 beduidende cijfers, heel kleine fouten als 1.2·10⁻⁷ */
      const fe = v => { if (v >= 0.01) return v.toFixed(2); const [a, b] = v.toExponential(1).split('e'); return +b >= -3 ? v.toPrecision(2) : `${a}·10${String(+b).replace('-', '⁻').split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d] || d).join('')}`; };
      const mN = [...out.querySelectorAll('[data-m]')];
      const draw = n => {
        const { g, e } = P[n - 1], { g: yN, e: eN } = Q[m - 1], ok = e <= eN;
        eNNode.textContent = fe(eN); eNNode.style.color = 'var(--accent)';
        mN.forEach((b, i) => { const on = i < m; b.style.background = on ? 'var(--accent)' : 'var(--surface)'; b.style.color = on ? '#fff' : 'var(--muted)'; b.style.borderColor = on ? 'var(--accent)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
        /* zoomvenster V; met autoY past de y-as zich bij elke stap aan de drie krommen in het venster aan */
        const xw = linspace(V.x0, V.x1, 400), fw = xw.map(f), nw = xw.map(yN), gw = xw.map(g);
        if (autoY) { const all = fw.concat(nw, gw).filter(Number.isFinite), lo = Math.min(...all), hi = Math.max(...all), pd = 0.08 * (hi - lo || 1); V.y0 = lo - pd; V.y1 = hi + pd; }
        const full = V.x0 === 0.5 && V.x1 === 4 && V.y0 === 0 && V.y1 === 8;
        bReset.disabled = full; bReset.style.opacity = full ? 0.45 : 1;
        plot.innerHTML = ui.plot({ x: [V.x0, V.x1], y: [V.y0, V.y1], xlabel: 'x', ylabel: 'y', height: 260, aria: 'f en twee benaderingen', series: [
          { pts: xw.map((x, i) => [x, fw[i]]), color: 'color-mix(in srgb, var(--ink) 22%, var(--surface))', width: full ? 6 : 4 },
          { pts: xw.map((x, i) => [x, nw[i]]), color: 'var(--accent)', width: 2 },
          { pts: xw.map((x, i) => [x, gw[i]]), color: 'var(--warm)', dash: '6 4', width: 2.2 }] });
        eNode.textContent = fe(e); eNode.style.color = ok ? 'var(--ok)' : 'var(--warm)';
      };
      /* automatisch afspelen: 1 tot 11 gewone machten, bij 9 (eerste keer even goed) en op het einde iets langer */
      let n = 1, play = !matchMedia('(prefers-reduced-motion: reduce)').matches, vis = false, timer = 0;
      const ICO = { play: '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4.5 2.8l8.6 5.2-8.6 5.2z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>' };
      const bPlay = out.querySelector('[data-a=play]'), bN = [...out.querySelectorAll('[data-n]')];
      const setBtn = () => { bPlay.innerHTML = play ? ICO.pause : ICO.play; bPlay.setAttribute('aria-label', play ? 'pauzeer' : 'speel af'); bPlay.title = play ? 'Pauze' : 'Afspelen'; };
      const go = k => {
        n = k; draw(n);
        bN.forEach((b, i) => { const on = i < n; b.style.background = on ? 'var(--warm)' : 'var(--surface)'; b.style.color = on ? '#fff' : 'var(--muted)'; b.style.borderColor = on ? 'var(--warm)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
      };
      const tick = () => {
        timer = 0;
        if (!play || !vis || !out.isConnected) return;
        timer = setTimeout(() => { go(n >= NMAX ? 1 : n + 1); tick(); }, n === 9 || n === NMAX ? 3200 : 1500);
      };
      const restart = () => { clearTimeout(timer); timer = 0; tick(); };
      out.addEventListener('click', e => {
        if (e.target.closest('[data-a=play]')) { play = !play; if (play && n >= NMAX) go(1); setBtn(); restart(); return; }
        const bm = e.target.closest('[data-m]'); if (bm) { m = +bm.dataset.m; draw(n); return; }
        const b = e.target.closest('[data-n]'); if (!b) return;
        play = false; setBtn(); clearTimeout(timer); go(+b.dataset.n);
      });
      new IntersectionObserver(es => { vis = es[0].isIntersecting; restart(); }).observe(out);
      /* zoomen: sleep een rechthoek (of enkel opzij) in de grafiek; dubbelklik of 'geheel tonen' zet terug */
      plot.style.cssText = 'position:relative;cursor:crosshair;touch-action:pan-y;user-select:none';
      const selBox = document.createElement('div');
      selBox.style.cssText = 'position:absolute;display:none;pointer-events:none;border:1.5px solid var(--accent);background:color-mix(in srgb, var(--accent) 12%, transparent);border-radius:2px';
      const toData = (cx, cy) => {
        const svg = plot.querySelector('svg.plot'); if (!svg) return null;
        const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, k = r.width / vb.width;
        const u = ((cx - r.left) / k - 58) / (vb.width - 74), w = ((cy - r.top) / k - 12) / (vb.height - 52);
        return { x: V.x0 + Math.max(0, Math.min(1, u)) * (V.x1 - V.x0), y: V.y1 - Math.max(0, Math.min(1, w)) * (V.y1 - V.y0) };
      };
      let d0 = null;
      plot.addEventListener('pointerdown', e => { if (e.button !== 0 || !plot.querySelector('svg.plot')) return; d0 = { x: e.clientX, y: e.clientY }; plot.setPointerCapture(e.pointerId); });
      plot.addEventListener('pointermove', e => {
        if (!d0) return;
        if (!selBox.isConnected) plot.appendChild(selBox);
        const pr = plot.getBoundingClientRect(), svgR = plot.querySelector('svg.plot').getBoundingClientRect(), flat = Math.abs(e.clientY - d0.y) < 12;
        const L = Math.min(d0.x, e.clientX) - pr.left, T = flat ? svgR.top - pr.top : Math.min(d0.y, e.clientY) - pr.top;
        Object.assign(selBox.style, { display: 'block', left: L + 'px', top: T + 'px', width: Math.abs(e.clientX - d0.x) + 'px', height: (flat ? svgR.height * 0.8 : Math.abs(e.clientY - d0.y)) + 'px' });
      });
      const end = e => {
        if (!d0) return;
        const a = toData(d0.x, d0.y), b = toData(e.clientX, e.clientY), dx = Math.abs(e.clientX - d0.x), dy = Math.abs(e.clientY - d0.y);
        d0 = null; selBox.style.display = 'none';
        if (!a || !b || dx < 8) return;
        V.x0 = Math.min(a.x, b.x); V.x1 = Math.max(a.x, b.x);
        if (dy < 12) autoY = true; else { autoY = false; V.y0 = Math.min(a.y, b.y); V.y1 = Math.max(a.y, b.y); }
        draw(n);
      };
      plot.addEventListener('pointerup', end);
      plot.addEventListener('pointercancel', () => { d0 = null; selBox.style.display = 'none'; });
      const reset = () => { V = { ...FULL }; autoY = false; draw(n); };
      plot.addEventListener('dblclick', reset);
      bReset.addEventListener('click', reset);
      setBtn(); go(1);
    }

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
