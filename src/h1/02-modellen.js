/* =====================================================================
   Hoofdstuk 1 · stap 2: Van data naar model (§1.3)
   ===================================================================== */
lessons.push({
  id: 'h1-modellen', title: 'Lineaire en niet-lineaire modellen',
  lead: 'Hoe kies je de functies waarmee je benadert? Je neemt een combinatie van basisfuncties. De vorm van de data, de fysica of de numeriek bepaalt welke basis het best past.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je ziet de data als een <b>steekproef</b> uit een onderliggende functie, die je meestal niet kent. Je zoekt een functie die op die data lijkt. Die functie bouw je met een paar vaste bouwstenen, de <b>basisfuncties</b>. Je moet dan enkel nog uitzoeken hoeveel van elke bouwsteen je nodig hebt. Dat zijn de coëfficiënten.</p>
<p>De keuze van de bouwstenen is belangrijk. Met de juiste bouwstenen volstaan een paar termen. Met de verkeerde heb je er veel nodig, of wordt het rekenwerk onnauwkeurig.</p>

<h2>Van data naar functiebenadering</h2>
<p>Bij het opstellen van een wiskundig model volg je twee principes.</p>
<ol><li>Je gebruikt kennis van het probleem om aan te geven wat voor soort functie je zoekt. Daarmee bedoelen we zowel de aard van de beschikbare data als de structuur die je met de benadering wil blootleggen.</li>
<li>De functies beelden een invoer af op een uitvoer en leggen de structuur van het probleem bloot. Die structuur is meestal laagdimensionaal. Er zijn twee functies. De <b>compressie</b> beeldt de hoogdimensionale data af op de laagdimensionale benadering. De <b>reconstructie</b> maakt van die laagdimensionale compressie weer hoogdimensionale data.</li></ol>
<p>Drie soorten voorbeelden maken dat concreet. Elk leidt naar enkele hoofdstukken van de cursus.</p>

<h2>Benadering van vectoren in eindigdimensionale ruimtes</h2>
<p>Bekijk twee problemen.</p>
<ul><li>Je hebt een signaal \(b=(b_1,b_2,\ldots,b_m)\in\mathbb{R}^m\). De componenten zijn de waarden van een opgemeten signaal of tijdsreeks. Je hebt ook een paar vooropgestelde signalen \(a_1,\ldots,a_n\in\mathbb{R}^m\). In welke mate zitten die in je tijdsreeks?</li>
<li>Je verzamelt de scores die één persoon geeft aan een reeks films in een vector \(b\in\mathbb{R}^m\). Je hebt ook de scores \(a_1,\ldots,a_n\in\mathbb{R}^m\) van referentiepersonen uit verschillende doelgroepen. Hoe is die persoon samengesteld uit de referentiepersonen?</li></ul>
<p>Beide problemen zijn abstract hetzelfde. Je zoekt de beste benadering van de vector \(b\) in de deelruimte \(D\subseteq\mathbb{R}^m\) die opgespannen wordt door \(a_1,\ldots,a_n\).</p>
$$D=\langle a_1,\ldots,a_n\rangle$$
<p>We veronderstellen \(m\gt n\). Het resultaat is een vector \(x=(x_1,\ldots,x_n)\) met</p>
$$b\approx\sum_{i=1}^{n}x_i\,a_i.$$
<p>De vector \(x\) is dus de laagdimensionale voorstelling van de beste benadering van de hoogdimensionale vector \(b\) in \(D\). Hoofdstuk 2 bekijkt dit probleem in detail. Daar zie je in welke zin een benadering de "beste" is, en hoe je ze goed berekent.</p>
<p>Een klein voorbeeld. Neem \(b=(3,1,2)\), \(a_1=(1,0,1)\) en \(a_2=(0,1,0)\). Met de gewone afstand is de beste benadering \(\tfrac52a_1+a_2=(\tfrac52,1,\tfrac52)\), dus \(x=(\tfrac52,1)\). Het verschil \(b-\tfrac52a_1-a_2=(\tfrac12,0,-\tfrac12)\) staat loodrecht op \(a_1\) en op \(a_2\). Dat is geen toeval. Hoofdstuk 2 toont dat de beste benadering altijd zo'n loodrechte projectie is.</p></div>`);

    // ---- demo: de beste benadering is een loodrechte projectie ----
    add(root, tex`<div class="prose"><h2>Demo, de beste benadering staat loodrecht</h2>
<p><b>De vraag.</b> Neem het voorbeeld hierboven, met \(b=(3,1,2)\), \(a_1=(1,0,1)\) en \(a_2=(0,1,0)\). Elke keuze van \(x=(x_1,x_2)\) geeft een punt \(y=x_1a_1+x_2a_2\) in het vlak \(D\). Welke keuze brengt \(y\) zo dicht mogelijk bij \(b\)? En hoe staat het verschil \(b-y\) dan op het vlak?</p>
<p><b>Wat je ziet.</b> Links het vlak \(D\) in \(\mathbb{R}^3\) met de vectoren \(a_1\) en \(a_2\) (blauw), de vector \(b\) (zwart), het punt \(y\) (oranje) en het verschil \(b-y\) (rood). Sleep in de figuur om ze te draaien. Rechts de afstand \(\|b-y\|_2\) en de inproducten van \(b-y\) met \(a_1\) en \(a_2\). Een inproduct nul betekent dat \(b-y\) daar loodrecht op staat.</p>
<p><b>Probeer dit.</b> Verschuif \(x_1\) en \(x_2\) tot de afstand zo klein mogelijk is. Kijk wat er dan met de twee inproducten gebeurt. Lukt het niet, druk dan op "toon de beste benadering".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const bv = [3, 1, 2], a1 = [1, 0, 1], a2 = [0, 1, 0], XB = [2.5, 1];
      const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const comb = (s, t) => [s * a1[0] + t * a2[0], s * a1[1] + t * a2[1], s * a1[2] + t * a2[2]];
      const f1 = v => v.toFixed(1), f2 = v => (Math.abs(v) < 5e-3 ? 0 : v).toFixed(2).replace('-', '−');
      const g = v => String(+v.toFixed(2)).replace('-', '−');
      const vec = u => `(${u.map(g).join(', ')})`;
      const sub = (u, v) => u.map((t, k) => t - v[k]);
      /* kijkhoek: sleep om te draaien, dubbelklik zet terug */
      const AZ0 = (-12 * Math.PI) / 180, EL0 = (18 * Math.PI) / 180;
      let az = AZ0, el = EL0, x = [1.5, 2];
      const W = 340, H = 300, pad = 16;
      const proj = u => [u[0] * Math.cos(az) + u[1] * Math.sin(az), -Math.sin(el) * Math.sin(az) * u[0] + Math.sin(el) * Math.cos(az) * u[1] + Math.cos(el) * u[2]];
      /* schaal past bij de standaardkijkhoek en blijft daarna vast, het centrum volgt de kijkhoek */
      const S0 = -0.2, S1 = 3.7, T0 = -0.2, T1 = 2.7;
      const box = [comb(S0, T0), comb(S0, T1), comb(S1, T0), comb(S1, T1), bv, [0, 0, 0], [0, 0, 2.6]];
      let sc = 1, cx = 0, cy = 0;
      const center = keep => {
        const pp = box.map(proj), xs = pp.map(p => p[0]), ys = pp.map(p => p[1]);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        if (!keep) sc = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad - 10) / (y1 - y0));
        cx = (x0 + x1) / 2; cy = (y0 + y1) / 2;
      };
      center(false);
      const P = u => { const [a, b] = proj(u); return [W / 2 + sc * (a - cx), H / 2 - sc * (b - cy)]; };
      const line = (u, v, st) => { const [x0, y0] = P(u), [x1, y1] = P(v); return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" style="${st}"/>`; };
      const lab = (u, t, col, dx = 6, dy = -6, anc = 'start') => { const [px, py] = P(u); return `<text x="${f1(px + dx)}" y="${f1(py + dy)}" text-anchor="${anc}" style="font-size:13px;font-weight:600;fill:${col};paint-order:stroke;stroke:var(--surface-2);stroke-width:3px">${t}</text>`; };
      const arrow = (from, to, col, w = 2.4, dash) => {
        const [x0, y0] = P(from), [x1, y1] = P(to), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
        if (L < 1) return '';
        const hl = Math.min(7 + 1.5 * w, 0.6 * L), ux = dx / L, uy = dy / L, hx = x1 - hl * ux, hy = y1 - hl * uy;
        return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(hx)}" y2="${f1(hy)}" style="stroke:${col};stroke-width:${w}${dash ? ';stroke-dasharray:5 4' : ''}"/><path d="M${f1(x1)},${f1(y1)} L${f1(hx - 0.5 * hl * uy)},${f1(hy + 0.5 * hl * ux)} L${f1(hx + 0.5 * hl * uy)},${f1(hy - 0.5 * hl * ux)}Z" style="fill:${col}"/>`;
      };
      const dotAt = (u, col, r = 4.5) => { const [px, py] = P(u); return `<circle cx="${f1(px)}" cy="${f1(py)}" r="${r}" style="fill:${col};stroke:var(--surface-2);stroke-width:1.5"/>`; };
      /* hoekje bij ŷ tussen b − ŷ en een richting in het vlak */
      const corner = (at, u, v, col) => {
        const n = w => w.map(t => (0.28 * t) / Math.hypot(...w));
        const p = n(u), q = n(v), A = sub(at, p.map(t => -t)), M = A.map((t, k) => t + q[k]), C = at.map((t, k) => t + q[k]);
        const [ax, ay] = P(A), [mx, my] = P(M), [qx, qy] = P(C);
        return `<path d="M${f1(ax)},${f1(ay)} L${f1(mx)},${f1(my)} L${f1(qx)},${f1(qy)}" style="fill:none;stroke:${col};stroke-width:1.5"/>`;
      };
      const pic = () => {
        const y = comb(x[0], x[1]), r = sub(bv, y), yh = comb(XB[0], XB[1]);
        const ok = Math.abs(x[0] - XB[0]) < 1e-9 && Math.abs(x[1] - XB[1]) < 1e-9;
        let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:440px;display:block;margin:0 auto" role="img" aria-label="vlak D, vector b, punt y en het verschil b min y in drie dimensies">`;
        /* assen */
        [[2.6, 0, 0, 'e₁'], [0, 2.6, 0, 'e₂'], [0, 0, 2.6, 'e₃']].forEach(([p, q, t, n]) => { s += line([0, 0, 0], [p, q, t], 'stroke:var(--line);stroke-width:1.2') + lab([p, q, t], n, 'var(--muted)', 4, 4); });
        /* het vlak D met een rooster x₁ = 0..3, x₂ = 0..2 */
        const cn = [[S0, T0], [S1, T0], [S1, T1], [S0, T1]].map(([p, q]) => P(comb(p, q)));
        s += `<path d="M${cn.map(([px, py]) => f1(px) + ',' + f1(py)).join(' L')}Z" style="fill:var(--accent);fill-opacity:0.08;stroke:var(--accent);stroke-opacity:0.3;stroke-width:1"/>`;
        for (let k = 0; k <= 3; k++) s += line(comb(k, T0), comb(k, T1), 'stroke:var(--accent);stroke-opacity:0.16;stroke-width:1');
        for (let k = 0; k <= 2; k++) s += line(comb(S0, k), comb(S1, k), 'stroke:var(--accent);stroke-opacity:0.16;stroke-width:1');
        s += lab(comb(S1, T1), 'D', 'var(--accent)', -4, 14, 'end');
        s += arrow([0, 0, 0], a1, 'var(--accent)', 2.6) + lab(a1, 'a₁', 'var(--accent)', 6, 12);
        s += arrow([0, 0, 0], a2, 'var(--accent)', 2.6) + lab(a2, 'a₂', 'var(--accent)', -4, 14, 'end');
        /* y = x₁a₁ + x₂a₂ als som van twee stukken langs de roosterlijnen */
        s += line([0, 0, 0], comb(x[0], 0), 'stroke:var(--warm);stroke-opacity:0.55;stroke-width:1.4;stroke-dasharray:3 3') + line(comb(x[0], 0), y, 'stroke:var(--warm);stroke-opacity:0.55;stroke-width:1.4;stroke-dasharray:3 3');
        if (ok) s += corner(yh, r, a1, 'var(--ok)') + corner(yh, r, a2, 'var(--ok)');
        s += arrow([0, 0, 0], bv, 'var(--ink)', 2.4) + lab(bv, 'b', 'var(--ink)', 7, -4);
        s += arrow(y, bv, ok ? 'var(--ok)' : 'var(--hot)', 2.2, true);
        s += dotAt(y, 'var(--warm)') + lab(y, ok ? 'ŷ' : 'y', 'var(--warm)', -8, 16, 'end');
        return s + '</svg>';
      };
      const fig = add(out, '<div class="split" style="align-items:center"></div>');
      const wrap = add(fig, '<div style="position:relative;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:8px"></div>');
      add(wrap, '<span title="Dubbelklik zet de kijkhoek terug" style="position:absolute;top:6px;right:10px;font-size:12px;color:var(--muted)">⟲ sleep om te draaien</span>');
      const pv = add(wrap, '<div title="Sleep om te draaien, dubbelklik om terug te zetten" style="touch-action:pan-y;cursor:grab;user-select:none;padding-top:10px"></div>');
      const info = add(fig, '<div></div>');
      const note = add(out, '<div></div>');
      const draw = () => {
        const y = comb(x[0], x[1]), r = sub(bv, y), d = Math.hypot(...r), dmin = Math.SQRT1_2;
        const i1 = dot(r, a1), i2 = dot(r, a2), ok = Math.abs(i1) < 1e-9 && Math.abs(i2) < 1e-9;
        pv.innerHTML = pic();
        const cell = v => `<td style="${Math.abs(v) < 1e-9 ? 'color:var(--ok);font-weight:600' : ''}">${f2(v)}</td>`;
        info.innerHTML = `<div class="scroll-x"><table class="data" aria-label="getallen bij de gekozen x" style="margin:4px auto"><tbody>
<tr><td style="text-align:left;font-family:inherit">y = x₁a₁ + x₂a₂</td><td>${vec(y)}</td></tr>
<tr><td style="text-align:left;font-family:inherit">b − y</td><td>${vec(r)}</td></tr>
<tr><td style="text-align:left;font-family:inherit">afstand ‖b − y‖₂</td><td style="${ok ? 'color:var(--ok);font-weight:600' : ''}">${d.toFixed(3)}</td></tr>
<tr><td style="text-align:left;font-family:inherit">(b − y)ᵀa₁</td>${cell(i1)}</tr>
<tr><td style="text-align:left;font-family:inherit">(b − y)ᵀa₂</td>${cell(i2)}</tr></tbody></table></div>`
          + `<div style="font-size:12.5px;color:var(--muted);margin:8px 2px 2px">afstand tot b (groen is de kleinste afstand, ${dmin.toFixed(3)})</div>`
          + DEMO.bar([{ v: dmin, color: 'var(--ok)', t: 'kleinste afstand' }, { v: d - dmin, color: 'var(--hot)', t: 'te veel' }], 'afstand tot b: groen is de kleinste afstand, rood wat je er nog boven zit');
        note.innerHTML = DEMO.note(ok
          ? `Gevonden. Met x = (2.5, 1) ligt ŷ = (2.5, 1, 2.5) het dichtst bij b, op afstand ${dmin.toFixed(3)}. Het verschil b − ŷ = (0.5, 0, −0.5) staat loodrecht op a₁ en op a₂, dus op het hele vlak D.`
          : `De afstand is ${d.toFixed(3)}, dat is ${(d - dmin).toFixed(3)} meer dan nodig. ${Math.abs(i1) < 1e-9 ? 'Het verschil staat al loodrecht op a₁, maar nog niet op a₂.' : Math.abs(i2) < 1e-9 ? 'Het verschil staat al loodrecht op a₂, maar nog niet op a₁.' : 'Het verschil staat nog niet loodrecht op a₁ en niet op a₂.'}`, ok);
      };
      const s1 = ui.slider(c, { label: 'x₁', min: 0, max: 3.5, step: 0.25, value: x[0], fmt: v => v.toFixed(2) }, v => { x[0] = v; draw(); });
      const s2 = ui.slider(c, { label: 'x₂', min: 0, max: 2.5, step: 0.25, value: x[1], fmt: v => v.toFixed(2) }, v => { x[1] = v; draw(); });
      DEMO.answer(c, 'toon de beste benadering', () => { DEMO.setSlider(s1, XB[0]); DEMO.setSlider(s2, XB[1]); });
      let drag = null;
      pv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; pv.setPointerCapture(e.pointerId); pv.style.cursor = 'grabbing'; });
      pv.addEventListener('pointermove', e => {
        if (!drag) return;
        az -= (e.clientX - drag[0]) * 0.01;
        el = Math.max(-1.5, Math.min(1.5, el + (e.clientY - drag[1]) * 0.01));
        drag = [e.clientX, e.clientY]; center(true); pv.innerHTML = pic();
      });
      const stop = () => { drag = null; pv.style.cursor = 'grab'; };
      pv.addEventListener('pointerup', stop);
      pv.addEventListener('pointercancel', stop);
      pv.addEventListener('dblclick', () => { az = AZ0; el = EL0; center(true); pv.innerHTML = pic(); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De afstand is het kleinst bij \(x=(\tfrac52,1)\), en precies daar zijn beide inproducten nul. Het verschil \(b-\hat y\) staat dan loodrecht op \(a_1\) en \(a_2\), en dus op elke vector van \(D\). Je vindt \(\hat y\) door vanuit \(b\) loodrecht op het vlak te vallen. Draai de figuur tot je langs het vlak kijkt. Dan zie je \(b-\hat y\) als een rechte lijn die het vlak loodrecht raakt. Elk ander punt \(y\) van \(D\) ligt verder, want volgens Pythagoras is \(\|b-y\|_2^2=\|b-\hat y\|_2^2+\|\hat y-y\|_2^2\). Hoofdstuk 2 bewijst dat dit altijd zo is.</p>

<h2>Lineaire benadering van functies</h2>
<p>Een belangrijk probleem in de benaderingstheorie is een gegeven functie \(f(x)\) benaderen met een eindig aantal basisfuncties. Dat heb je bij veel numerieke methodes nodig, zoals bij het benaderen van de oplossing van een differentiaalvergelijking. Vaak neem je een <b>lineaire benadering</b> van de vorm</p>
$$y_n(x)=\sum_{k=0}^{n}a_k\varphi_k(x). \tag{1.1}$$
<p>De \(\varphi_k(x)\) zijn gegeven, lineair onafhankelijke functies. "Lineair" slaat op de coëfficiënten \(a_k\). De benadering hangt lineair van hen af, ook al zijn de \(\varphi_k\) zelf niet lineair in \(x\). Een populaire keuze zijn veeltermen, zoals de monomen \(\varphi_k(x)=x^k\). Les 3 gaat daar dieper op in, en hoofdstuk 4 gaat er volledig over. Er zijn drie soorten redenen om een andere basis te kiezen.</p>

<h3>Een eerste reden, de vorm van de kromme</h3>
<p>Periodieke functies benader je best met een lineaire combinatie van</p>
$$\begin{aligned}&1,\ \cos(\omega x),\ \cos(2\omega x),\ \ldots,\\&\sin(\omega x),\ \sin(2\omega x),\ \ldots\end{aligned}\qquad\text{met }\omega=2\pi/T \tag{1.2}$$
<p>Hier is \(T\) de periode. Dat heten <b>trigonometrische benaderingen</b>. Je vindt ze bijvoorbeeld door de Fourierreeks van de functie op te stellen en af te breken.</p>
<p>Figuur 1.1 van de cursus toont een kromme die niet op een veelterm lijkt. Ze daalt eerst steil en vlakt dan af. Zo'n kromme, transcendent of experimenteel opgemeten, lijkt sterk op de krommen van de familie</p>
$$y(x)=a+\frac bx+\frac c{x^2}.$$
<p>Je benadert ze dan best met negatieve machten van \(x\).</p>
$$y_n(x)=a_0+a_1x^{-1}+a_2x^{-2}+\cdots+a_nx^{-n} \tag{1.3}$$
<p>Met minder termen haal je dan dezelfde nauwkeurigheid als met een veelterm. Soms benader je met halve machten van \(x\).</p>
$$y(x)=a_0+a_1\sqrt x+a_2x+a_3x\sqrt x+a_4x^2+\cdots \tag{1.4}$$
<p>Ook <b>splinebenaderingen</b> zijn geschikt als de functie zich niet als een veelterm gedraagt. Je verdeelt het interval in deelintervallen en zoekt op elk deelinterval een veelterm. Dat is hoofdstuk 5. Welke basis je kiest, is meestal een kwestie van ervaring.</p></div>`);

    // ---- demo: keuze van de basis ----
    add(root, tex`<div class="prose"><h2>Demo, de juiste basis spaart termen</h2>
<p><b>De vraag.</b> De functie \(f(x)=e^{1/x}\) op \([0.5,\,4]\) daalt eerst steil en vlakt dan af, zoals in Figuur 1.1. Met drie negatieve machten \(1,x^{-1},x^{-2}\) is de grootste fout ongeveer \(0.27\). Hoeveel gewone machten \(1,x,x^2,\dots\) heb je nodig om even goed te doen?</p>
<p><b>Wat je ziet.</b> Links de functie (zwart), de benadering met drie negatieve machten (blauw) en die met gewone machten (oranje streepjes). Rechts de grootste fout als functie van het aantal termen, voor beide bases. De stip staat bij het aantal termen dat je kiest.</p>
<p><b>Probeer dit.</b> Verhoog het aantal gewone machten tot de oranje fout onder de blauwe stippellijn zakt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const f = x => Math.exp(1 / x), xs = linspace(0.5, 4, 300), ys = xs.map(f), fine = linspace(0.5, 4, 300);
      const fit = (n, neg) => { const a = lsq(Array.from({ length: n }, (_, k) => x => x ** (neg ? -k : k)), xs, ys); return x => a.reduce((s, ak, k) => s + ak * x ** (neg ? -k : k), 0); };
      const err = g => maxAbs(x => f(x) - g(x), 0.5, 4, 600);
      const yn = fit(3, true), eN = err(yn);
      const EP = [], EN = [];
      for (let n = 1; n <= 11; n++) { EP.push([n, err(fit(n, false))]); EN.push([n, err(fit(n, true))]); }
      const draw = n => {
        const yp = fit(n, false), ep = EP[n - 1][1], ok = ep <= eN;
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0.5, 4], y: [0, 8], xlabel: 'x', ylabel: 'y', height: 240, aria: 'f en twee benaderingen', series: [
          { pts: fine.map(x => [x, f(x)]), color: 'var(--ink)', label: 'f(x) = e^(1/x)' },
          { pts: fine.map(x => [x, yn(x)]), color: 'var(--accent)', width: 2, label: '3 negatieve machten' },
          { pts: fine.map(x => [x, Math.max(-1, Math.min(9, yp(x)))]), color: 'var(--warm)', dash: '6 4', width: 2, label: `${n} gewone ${n === 1 ? 'macht' : 'machten'}` }] })}</div><div>${ui.plot({ x: [1, 11], y: [1e-7, 10], ylog: true, xticks: [1, 3, 5, 7, 9, 11], xlabel: 'aantal termen', ylabel: 'grootste fout', height: 240, aria: 'grootste fout per aantal termen', series: [
          { pts: EN, color: 'var(--accent)', marker: true, r: 2.5, label: 'negatieve machten' },
          { pts: EP, color: 'var(--warm)', marker: true, r: 2.5, label: 'gewone machten' },
          { pts: [[1, eN], [11, eN]], color: 'var(--accent)', dash: '4 3', width: 1.2, label: 'fout met 3 negatieve' },
          { pts: [[n, ep]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--warm)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met ${n} gewone machten is de grootste fout ${nl(ep, 2)}, even klein als met 3 negatieve machten (${nl(eN, 2)}). Je hebt ${n - 3} termen meer nodig.`
            : `Met ${n} gewone ${n === 1 ? 'macht' : 'machten'} is de grootste fout ${nl(ep, 2)}. Drie negatieve machten halen ${nl(eN, 2)}. Neem meer termen.`, ok);
      };
      const sl = ui.slider(c, { label: 'gewone machten', min: 1, max: 11, step: 1, value: 3, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 9));
      draw(3);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Je hebt negen gewone machten nodig om te doen wat drie negatieve machten doen. Met dezelfde drie termen is de fout met gewone machten tien keer groter. Rechts zie je dat de fout bij negatieve machten met elke extra term ongeveer tien keer kleiner wordt. Bij gewone machten zakt ze maar traag. De reden is de vorm van \(f\). Rond \(x=0.5\) is \(f\) zeer steil, en een veelterm in \(x\) kan dat enkel volgen met een hoge graad. De functie \(e^{1/x}\) is een gladde functie van \(1/x\), dus een veelterm in \(1/x\) past veel beter. Beide benaderingen zijn lineair in de coëfficiënten. Het enige verschil is de basis.</p></div>`);

    add(root, tex`<div class="prose"><h3>Een tweede reden, de fysica</h3>
<p>Stel dat je experimenteel het verval van een radioactief mengsel meet. Door de fysische wetten achter het verschijnsel zijn vervalkrommen exponentieel. Je neemt dan liever een benadering van de vorm</p>
$$y(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt}. \tag{1.5}$$
<p>Weet je uit welke stoffen het mengsel bestaat, dan ken je de vervalconstanten \(\lambda_k\). Je moet dan enkel de coëfficiënten \(a_k\) zo bepalen dat (1.5) goed bij de meting past. Die \(a_k\) zijn de beginhoeveelheden van de stoffen in het mengsel. Je hebt dan niet alleen een formeel benaderingsprobleem opgelost. Je hebt ook een interpretatie van het experiment gevonden.</p>
<p>Een klein voorbeeld. Neem het model \(y(t)=a_0e^{-t}+a_1e^{-2t}\) en de metingen \((0,\,5.1)\), \((1,\,1.4)\) en \((2,\,0.5)\). De kleinste-kwadratenoplossing is \(a_0\approx3.14\) en \(a_1\approx1.96\). Het model geeft dan \(y(0)\approx5.10\), \(y(1)\approx1.42\) en \(y(2)\approx0.46\). De twee getallen zijn de beginhoeveelheden van de twee stoffen. De twee kolommen \(e^{-t_i}\) en \(e^{-2t_i}\) lijken wel sterk op elkaar. Dat is een eerste voorbode van de derde reden.</p>

<h3>Een derde reden, de numeriek</h3>
<p>Om de beste coëfficiënten te vinden, moet je doorgaans lineaire stelsels oplossen. Voor sommige basisfuncties zijn die stelsels bijzonder slecht geconditioneerd. Afrondingsfouten planten zich dan heel sterk voort, en je verliest veel beduidende cijfers. Hoofdstuk 4 toont dat voor de monomen \(1,x,x^2,\ldots\)</p>

<h2>Niet-lineaire benaderingen</h2>
<p>Een benadering die niet van de vorm (1.1) is met vooraf gegeven \(\varphi_k\), heet <b>niet-lineair</b>. Als in (1.5) ook de \(\lambda_k\) onbekend zijn, heb je een niet-lineair benaderingsprobleem. Zulke problemen komen vaak voor bij het interpreteren van fysische experimenten. Ze zijn wel dikwijls slecht geconditioneerd, dat wil zeggen zeer gevoelig voor fouten op de gegevens.</p>
<p>Het bekendst zijn de <b>rationale benaderingen</b>.</p>
$$y_{m,n}(x)=\frac{a_0+a_1x+\cdots+a_mx^m}{b_0+b_1x+\cdots+b_nx^n} \tag{1.6}$$
<p>Ze zijn zeer geschikt om te benaderen in het complexe vlak. Ze zijn ook geschikt voor reële functies met singuliere punten in het benaderingsinterval of er vlakbij. Ook diepe neurale netwerken zijn niet-lineaire benaderingen. Die komen aan bod in het derde deel van de cursus.</p></div>`);
    ui.quiz(root, { q: 'Welke benadering is lineair in de zin van (1.1)?',
      opts: ['\\(a_0+a_1e^{-\\lambda t}\\) met onbekende \\(a_0,a_1,\\lambda\\)', '\\(a_0+a_1\\sqrt x+a_2x\\) met onbekende \\(a_0,a_1,a_2\\)', '\\(\\dfrac{a_0+a_1x}{1+b_1x}\\) met onbekende \\(a_0,a_1,b_1\\)'], correct: 1,
      why: 'De basisfuncties \\(1,\\sqrt x,x\\) liggen vast, en de onbekenden staan er lineair voor. In de andere twee zit een onbekende in een exponent of in de noemer.' });
  },
});
