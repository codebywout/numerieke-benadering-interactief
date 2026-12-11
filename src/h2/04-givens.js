/* =====================================================================
   Hoofdstuk 2 · stap 4: QR met Givens-rotaties (§2.3.3)
   ===================================================================== */
/* Eén Givens-rotatie in het vlak: sleep x, zie θ, c, s en Gᵀx op de positieve x₁-as */
const givensVlakFig = (fig) => {
  fig.innerHTML = `<div class="controls"><button type="button" class="gv-play">▶ draai naar 3 uur</button><button type="button" class="gv-reset">beginstand</button></div>
<svg viewBox="0 0 320 300" width="100%" style="display:block;max-height:360px;touch-action:none;user-select:none;overflow:hidden" role="img" aria-label="sleepbare vector x, de draaihoek theta en de gedraaide vector G transpose x op de positieve x1-as"></svg>
<div class="gv-num" style="display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;font-size:14px;font-variant-numeric:tabular-nums;margin-top:4px"></div>`;
  fig.querySelectorAll('button').forEach(b => { b.style.cssText = 'height:30px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px;margin-right:6px'; });
  const svg = fig.querySelector('svg'), num = fig.querySelector('.gv-num');
  const S = 25, OX = 160, OY = 150, LIM = 5.5;
  const X = u => OX + S * u, Y = v => OY - S * v;
  const START = [3, 4];
  let x = START.slice(), anim = null, drag = false;
  const f = (v, d) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('-', '−').replace('.', ',');
  const arrow = (p, col, w = 2.6) => {
    const px = X(p[0]), py = Y(p[1]), g = Math.atan2(py - OY, px - OX), L = 11, h = 5, len = Math.hypot(px - OX, py - OY);
    if (len < L + 2) return '';
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${OX}" y1="${OY}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${col}"/>`;
  };
  // boog van hoek a naar hoek b (radialen, wiskundige zin) op straal r (pixels)
  const arc = (r, a, b) => {
    const p = t => `${(OX + r * Math.cos(t)).toFixed(1)},${(OY - r * Math.sin(t)).toFixed(1)}`;
    const large = Math.abs(b - a) > Math.PI ? 1 : 0, sweep = b > a ? 0 : 1;
    return `M${p(a)} A${r},${r} 0 ${large} ${sweep} ${p(b)}`;
  };
  const draw = (phi) => { // phi: hoe ver Gᵀ al gedraaid heeft (0..1), undefined = volledig
    const r = Math.hypot(...x), th = Math.atan2(x[1], x[0]), c = x[0] / r, s = x[1] / r;
    let g = '';
    g += `<line x1="0" y1="${OY}" x2="320" y2="${OY}" style="stroke:var(--line);stroke-width:1.2"/><line x1="${OX}" y1="0" x2="${OX}" y2="300" style="stroke:var(--line);stroke-width:1.2"/>`;
    g += `<text x="314" y="${OY - 6}" text-anchor="end" style="fill:var(--muted);font-size:13px;font-style:italic">x₁</text><text x="${OX + 6}" y="14" style="fill:var(--muted);font-size:13px;font-style:italic">x₂</text>`;
    // wijzerplaat met straal ‖x‖₂: de wijzer x wordt niet langer of korter
    const R0 = S * r;
    g += `<circle cx="${OX}" cy="${OY}" r="${R0}" style="fill:color-mix(in srgb, var(--accent) 5%, transparent);stroke:var(--muted);stroke-width:1.4"/>`;
    for (let h = 0; h < 12; h++) {
      const a = h * Math.PI / 6, big = h % 3 === 0, l = big ? 9 : 5;
      g += `<line x1="${OX + R0 * Math.cos(a)}" y1="${OY - R0 * Math.sin(a)}" x2="${OX + (R0 - l) * Math.cos(a)}" y2="${OY - (R0 - l) * Math.sin(a)}" style="stroke:var(--muted);stroke-width:${big ? 2 : 1.2}"/>`;
    }
    if (R0 > 45) [[0, '3'], [1, '12'], [2, '9'], [3, '6']].forEach(([q, t]) => { const a = q * Math.PI / 2, d = R0 - 20; g += `<text x="${OX + d * Math.cos(a)}" y="${OY - d * Math.sin(a) + 5}" text-anchor="middle" style="fill:var(--muted);font-size:13px">${t}</text>`; });
    // x₁ en x₂: hoe ver de punt van de wijzer naar rechts en naar boven staat
    g += `<line x1="${X(x[0])}" y1="${Y(x[1])}" x2="${X(x[0])}" y2="${OY}" style="stroke:var(--accent);stroke-width:1.4;stroke-dasharray:4 3"/>`;
    g += `<line x1="${OX}" y1="${OY}" x2="${X(x[0])}" y2="${OY}" style="stroke:var(--accent);stroke-width:1.4;stroke-dasharray:4 3"/>`;
    if (Math.abs(x[0]) >= 1) g += `<text x="${X(x[0] / 2)}" y="${OY + (x[1] >= 0 ? 17 : -7)}" text-anchor="middle" style="fill:var(--accent);font-size:13px;font-style:italic">x₁</text>`;
    if (Math.abs(x[1]) >= 1) g += `<text x="${X(x[0]) + (x[0] >= 0 ? 6 : -6)}" y="${Y(x[1] / 2) + 4}" text-anchor="${x[0] >= 0 ? 'start' : 'end'}" style="fill:var(--accent);font-size:13px;font-style:italic">x₂</text>`;
    // draaihoek θ bij de oorsprong
    if (Math.abs(th) > 0.02) {
      const rr = Math.min(34, S * r - 14);
      g += `<path d="${arc(rr, 0, th)}" style="fill:none;stroke:var(--accent);stroke-width:1.8"/>`;
      const m = th / 2, lr = rr + 12;
      g += `<text x="${OX + lr * Math.cos(m)}" y="${OY - lr * Math.sin(m) + 5}" text-anchor="middle" style="fill:var(--accent);font-size:15px;font-style:italic">θ</text>`;
    }
    // de draaiing van Gᵀ: van x terug naar de positieve x₁-as, langs de cirkel
    const t = phi === undefined ? 1 : phi, cur = th * (1 - t);
    if (Math.abs(th) > 0.05) {
      const R = S * r, end = th * (1 - t);
      if (Math.abs(th - end) > 0.03) {
        const e = [OX + R * Math.cos(end), OY - R * Math.sin(end)], dir = th > 0 ? 1 : -1;
        // pijlpunt aan het einde van de boog, in de draairichting
        const tx = Math.sin(end) * dir, ty = Math.cos(end) * dir, h = 5;
        g += `<path d="${arc(R, th, end)}" style="fill:none;stroke:var(--warm);stroke-width:2.4"/>`;
        g += `<polygon points="${e[0] + 9 * tx},${e[1] + 9 * ty} ${e[0] - h * ty},${e[1] + h * tx} ${e[0] + h * ty},${e[1] - h * tx}" style="fill:var(--warm)"/>`;
        const m = (th + end) / 2, lr = R + 16;
        if (t === 1) g += `<text x="${OX + lr * Math.cos(m)}" y="${OY - lr * Math.sin(m) + 5}" text-anchor="middle" style="fill:var(--warm);font-size:14px;font-weight:600">Gᵀ</text>`;
      }
    }
    // Gᵀx (op de as zodra de draaiing klaar is)
    const gx = [r * Math.cos(cur), r * Math.sin(cur)], done = t === 1;
    g += arrow(gx, done ? 'var(--ok)' : 'var(--warm)', 3);
    if (done) g += `<text x="${X(r) + 4}" y="${OY + 20}" text-anchor="${r > 4.3 ? 'end' : 'start'}" style="fill:var(--ok);font-size:15px;font-weight:600">Gᵀx</text>`;
    g += `<circle cx="${OX}" cy="${OY}" r="4" style="fill:var(--ink)"/>`;
    // x, sleepbaar
    g += arrow(x, 'var(--accent)', 2.6);
    const nx = x[0] / r, ny = x[1] / r;
    g += `<text x="${X(x[0]) + 18 * nx}" y="${Y(x[1]) - 18 * ny + 5}" text-anchor="middle" style="fill:var(--accent);font-size:17px;font-weight:600;font-style:italic;pointer-events:none">x</text>`;
    g += `<circle cx="${X(x[0])}" cy="${Y(x[1])}" r="8" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5;cursor:grab" data-k="x"/><circle cx="${X(x[0])}" cy="${Y(x[1])}" r="22" style="fill:transparent;cursor:grab" data-k="x"/>`;
    svg.innerHTML = g;
    num.innerHTML = `<span>x = (${f(x[0], 1)}; ${f(x[1], 1)})</span><span style="color:var(--accent)">θ = ${f(th * 180 / Math.PI, 1)}°</span><span>c = x₁/‖x‖₂ = ${f(c, 3)}</span><span>s = x₂/‖x‖₂ = ${f(s, 3)}</span><span style="color:var(--ok)">Gᵀx = (‖x‖₂; 0) = (${f(r, 3)}; 0)</span>`;
  };
  const stop = () => { if (anim) cancelAnimationFrame(anim); anim = null; };
  const play = () => {
    stop(); const t0 = performance.now(), T = 600 + 900 * Math.abs(Math.atan2(x[1], x[0])) / Math.PI;
    const step = now => { const u = Math.min(1, (now - t0) / T), e = u < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * u) : 1; draw(e); anim = u < 1 ? requestAnimationFrame(step) : null; };
    draw(0); anim = requestAnimationFrame(step);
  };
  const toWorld = e => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cl = v => Math.max(-5, Math.min(5, Math.round(2 * v) / 2));
    return [cl((q.x - OX) / S), cl((OY - q.y) / S)];
  };
  svg.addEventListener('pointerdown', e => { if (!(e.target.dataset && e.target.dataset.k)) return; stop(); drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', e => {
    if (!drag) return; const p = toWorld(e);
    if (p[0] === 0 && p[1] === 0) return;
    if (p[0] !== x[0] || p[1] !== x[1]) { x = p; draw(); }
  });
  const end = () => { drag = false; };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  fig.querySelector('.gv-play').addEventListener('click', play);
  fig.querySelector('.gv-reset').addEventListener('click', () => { stop(); x = START.slice(); draw(); });
  draw();
};
lessons.push({
  id: 'h2-givens', title: 'QR met Givens-rotaties',
  lead: 'Kan je de QR-factorisatie stabiel berekenen? Ja, door \\(A\\) links te vermenigvuldigen met kleine rotaties. Elke rotatie maakt één element onder de diagonaal nul. Omdat rotaties unitair zijn, worden fouten niet uitvergroot.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Gram-Schmidt bouwt \(Q\) kolom per kolom op en verliest daarbij soms orthogonaliteit. Givens werkt omgekeerd. Je laat \(A\) staan en draait haar rijen tot er onder de diagonaal enkel nullen staan. Wat overblijft, is \(R\). Het product van alle draaiingen is \(Q\).</p>
<p>Eén draaiing werkt op twee rijen tegelijk. Je kiest de hoek zo dat het onderste van twee getallen nul wordt. Een draaiing verandert geen lengtes en vergroot dus geen fouten. Daarom is de methode stabiel.</p>

<h2>Eén rotatie in het vlak</h2>
<p>De volledige QR-factorisatie (2.21) kan je schrijven als \(Q^*A=R\). Zoek dus een unitaire transformatie die onder de diagonaal van \(A\) nullen maakt. Je bouwt ze op als een product van eenvoudige unitaire transformaties. De eenvoudigste werkt op één vector in het vlak.</p>
<p>Neem \(x=[x_1\ x_2]^T\in\mathbb{R}^2\) met \(x_2\ne0\). Zoek een orthogonale matrix \(G\in\mathbb{R}^{2\times2}\) zodat \(G^Tx\) een nul heeft als tweede component. Je schrijft \(G^T\) en niet \(G\), zoals gebruikelijk in de literatuur. Een orthogonale transformatie bewaart de Euclidische norm, dus</p>
$$G^Tx=\begin{bmatrix}\pm\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}. \tag{2.25}$$
<p>Dat lukt met</p>
$$G=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\qquad c=\frac{x_1}{\sqrt{x_1^2+x_2^2}},\quad s=\frac{x_2}{\sqrt{x_1^2+x_2^2}}. \tag{2.26}$$
<p>Ga het na. Uit \(c^2+s^2=1\) volgt \(G^TG=I\), dus \(G\) is orthogonaal. En</p>
$$\begin{aligned}G^Tx&=\begin{bmatrix}c&s\\-s&c\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}cx_1+sx_2\\-sx_1+cx_2\end{bmatrix}\\&=\frac{1}{\sqrt{x_1^2+x_2^2}}\begin{bmatrix}x_1^2+x_2^2\\-x_2x_1+x_1x_2\end{bmatrix}=\begin{bmatrix}\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}.\end{aligned}$$
<p>Dat is (2.25) met het plusteken.</p>
<p><b>Meetkundig</b> is \(G\) een rotatie in het vlak. Noem \(\theta\) de hoek tussen de positieve \(x_1\)-as en \(x\). Dan is \(x=\|x\|_2\,[\cos\theta\ \sin\theta]^T\), dus \(c=\cos\theta\) en \(s=\sin\theta\). De matrix \(G\) draait over \(\theta\) tegen wijzerzin. De afbeelding \(G^T=G^{-1}\) draait \(x\) in wijzerzin tot hij op de positieve \(x_1\)-as ligt.</p>
<h2>Demo, de wijzer van een klok</h2>
<p>Zie \(x\) als de wijzer van een klok. De positieve \(x_1\)-as wijst naar 3 uur. \(G^T\) draait de wijzer in wijzerzin tot hij op 3 uur staat. Zoals bij een echte klok wordt de wijzer daarbij niet langer of korter. Daarom eindigt \(G^Tx\) op \(\|x\|_2\) en niet ergens anders. Staat de wijzer onder de as, dan is \(\theta\) negatief en draait hij terug.</p>
<p>Sleep de punt van de wijzer en druk op ▶. Over welke hoek draait de wijzer, en hoe hangen \(c\) en \(s\) af van de stand van de wijzer?</p></div>`);
    givensVlakFig(add(root, `<figure class="fig-plot gv-fig" style="max-width:420px;margin-left:0"></figure>`));


    add(root, tex`<div class="prose"><h2>Voorbeeld 2.6, een rotatie over 90°</h2>
<p>Met \(x=[0\ 1]^T\) wordt (2.26)</p>
$$G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}. \tag{2.27}$$
<p>Deze orthogonale matrix heeft eigenwaarden \(\pm i=e^{\pm\frac\pi2i}\). De matrix \(G\) draait een vector over 90° tegen wijzerzin, \(G^T\) draait over 90° in wijzerzin. Er geldt \(G^Tx=[1\ 0]^T\).</p>
<p>Met één rotatie maak je ook al een QR-factorisatie van een \(2\times2\)-matrix. Neem \(A=\begin{bmatrix}3&1\\4&2\end{bmatrix}\). De eerste kolom heeft lengte 5, dus \(c=\tfrac35\) en \(s=\tfrac45\). Dan is \(G^T\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix}\) en \(G^T\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}11/5\\2/5\end{bmatrix}\). Dus \(R=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix}\) en \(Q=G=\tfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}\).</p>

<h2>Givens-rotaties in \(\mathbb{C}^m\)</h2>
<p>Je kan dit algebraïsch veralgemenen naar \(\mathbb{C}^m\) met \(m\ge2\). Een \(m\)-dimensionale <b>Givens-rotatie</b> is een unitaire matrix \(G_{i,j}\in\mathbb{C}^{m\times m}\). Ze is gelijk aan de eenheidsmatrix, behalve op de kruisingen van de rijen en kolommen \(i\) en \(j\). Daar is</p>
$$(G_{i,j})_{ii}=c,\qquad(G_{i,j})_{ij}=-\overline{s},\qquad(G_{i,j})_{ji}=s,\qquad(G_{i,j})_{jj}=\overline{c}, \tag{2.28}$$
<p>met</p>
$$|c|^2+|s|^2=1. \tag{2.29}$$
<p>Neem een vector</p>
$$x=[x_1\ \ldots\ x_{i-1}\ x_i\ x_{i+1}\ \ldots\ x_{j-1}\ x_j\ x_{j+1}\ \ldots\ x_m]^T\in\mathbb{C}^m.$$
<p>Je kan \(G_{i,j}\) zo bouwen dat de \(j\)-de component van \(G_{i,j}^*x\) nul is. Kies daarvoor</p>
$$c=\frac{x_i}{\sqrt{|x_i|^2+|x_j|^2}}\qquad\text{en}\qquad s=\frac{x_j}{\sqrt{|x_i|^2+|x_j|^2}}. \tag{2.30}$$
<p>Dat geeft</p>
$$\begin{aligned}G_{i,j}^*x=\bigl[&x_1\ \ldots\ x_{i-1}\ \sqrt{|x_i|^2+|x_j|^2}\ x_{i+1}\ \ldots\\&x_{j-1}\ 0\ x_{j+1}\ \ldots\ x_m\bigr]^T.\end{aligned} \tag{2.31}$$
<p>Vermenigvuldig je een vector \(y\) vooraan met \(G_{i,j}^*\), dan blijven alle componenten behalve \(i\) en \(j\) ongewijzigd. Voor die twee is</p>
$$(G_{i,j}^*y)_i=\overline{c}\,y_i+\overline{s}\,y_j\qquad\text{en}\qquad(G_{i,j}^*y)_j=-s\,y_i+c\,y_j.$$
<p>Bij een matrix \(A\) werkt dat per rij en per kolom.</p>
<ul><li>Vooraan vermenigvuldigen met \(G_{i,j}^*\) laat alle rijen behalve \(i\) en \(j\) ongewijzigd. Rij \(i\) van \(G_{i,j}^*A\) is \(\overline{c}\) keer rij \(i\) van \(A\) plus \(\overline{s}\) keer rij \(j\) van \(A\). Rij \(j\) van \(G_{i,j}^*A\) is \(-s\) keer rij \(i\) van \(A\) plus \(c\) keer rij \(j\) van \(A\).</li>
<li>Achteraan vermenigvuldigen met \(G_{i,j}\) laat alle kolommen behalve \(i\) en \(j\) ongewijzigd. Kolom \(i\) van \(AG_{i,j}\) is \(c\) keer kolom \(i\) van \(A\) plus \(s\) keer kolom \(j\) van \(A\). Kolom \(j\) van \(AG_{i,j}\) is \(-\overline{s}\) keer kolom \(i\) van \(A\) plus \(\overline{c}\) keer kolom \(j\) van \(A\).</li></ul>
<p>Met Givens-rotaties maak je dus op een gekozen plaats in een matrix een nul. Stel dat je het element op plaats \((j,k)\) nul wil maken. Kies een element in dezelfde kolom, bijvoorbeeld op plaats \((i,k)\), en bouw \(G_{i,j}\) met</p>
$$c=\frac{a_{ik}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}},\qquad s=\frac{a_{jk}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}}. \tag{2.32}$$
<p>Dan heeft \(G_{i,j}^*A\) een nul op plaats \((j,k)\).</p>

<h2>Van \(A\) naar \(R\)</h2>
<p>Door \(A\in\mathbb{C}^{m\times n}\) vooraan te vermenigvuldigen met Givens-rotaties, maak je er een bovendriehoeksmatrix \(R\) van. Voor een \(4\times3\)-matrix gaat dat zo. Een \(\times\) is een element dat niet nul hoeft te zijn.</p>
$$\begin{aligned}A=\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}&\xrightarrow{G_{3,4}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{2,3}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\xrightarrow{G_{1,2}^{(1)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&0&\times\end{bmatrix}\xrightarrow{G_{2,3}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(3)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}=:R\end{aligned}$$
<p>Je werkt kolom per kolom, telkens van onder naar boven. Zo blijven de nullen van vorige stappen staan. Een rotatie op twee rijen combineert in de vorige kolommen enkel nullen, en een combinatie van nullen blijft nul. Er geldt dus</p>
$$G_{3,4}^{(3)*}G_{2,3}^{(2)*}G_{3,4}^{(2)*}G_{1,2}^{(1)*}G_{2,3}^{(1)*}G_{3,4}^{(1)*}A=R.$$
<p>Omdat alle matrices \(G_{i,j}\) unitair zijn, volgt</p>
$$A=\bigl(G_{3,4}^{(1)}G_{2,3}^{(1)}G_{1,2}^{(1)}G_{3,4}^{(2)}G_{2,3}^{(2)}G_{3,4}^{(3)}\bigr)R:=QR.$$
<p>In pseudocode wordt dat Algoritme 3. Twee opmerkingen. Regels 6 tot 8 en regels 9 tot 11 kan je schrijven en implementeren als bewerkingen op rijen, respectievelijk kolommen. En Algoritme 3 berekent \(Q\) expliciet. Je kan \(Q\) ook in gefactoriseerde vorm bewaren, door enkel de opeenvolgende waarden van \(c\) en \(s\) op te slaan.</p></div>`);
    const alg = ui.algo('Algoritme 3 · QR met Givens-rotaties', ['Q = I,  R = A', 'for j = 1 to n do', '    for i = m downto j + 1 do', '        h = √(|rᵢ₋₁,ⱼ|² + |rᵢⱼ|²);  c = rᵢ₋₁,ⱼ / h,  s = rᵢⱼ / h', '        rᵢⱼ = 0,  rᵢ₋₁,ⱼ = h', '        for k = j + 1 to n do', '            [rᵢ₋₁,ₖ; rᵢₖ] = [c̄  s̄; −s  c] · [rᵢ₋₁,ₖ; rᵢₖ]', '        end for', '        for k = 1 to m do', '            [qₖ,ᵢ₋₁  qₖᵢ] = [qₖ,ᵢ₋₁  qₖᵢ] · [c  −s̄; s  c̄]', '        end for', '    end for', 'end for']);
    root.appendChild(alg);

    add(root, tex`<div class="prose"><h2>Voorbeeld 2.7</h2>
<p>Bekijk de reële matrix</p>
$$A=\begin{bmatrix}1&-2&3\\1&-3&5\\2&3&1\\-3&4&2\end{bmatrix}. \tag{2.33}$$
<p>Alle bewerkingen gebeuren nu met reële getallen, en de unitaire transformaties worden orthogonale transformaties. Je maakt de nullen één voor één. Na de zes rotaties vind je (2.34) van de cursus,</p>
$$R=\begin{bmatrix}3.8730&-2.8402&1.0328\\0&5.4711&-1.2916\\0&0&6.0220\\0&0&0\end{bmatrix}.$$
<p>De tussenstappen zie je in de demo hieronder.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, Voorbeeld 2.7 stap voor stap</h2>
<p><b>De vraag.</b> Algoritme 3 maakt de matrix (2.33) bovendriehoeks met zes rotaties. Voorspel bij elke stap welke twee rijen veranderen en welk element nul wordt. Waarom gaan de nullen van eerdere stappen niet verloren?</p>
<p><b>Wat je ziet.</b> Boven de huidige matrix. De twee rijen die veranderen zijn gekleurd, de nieuwe nul is groen. Daaronder de lijst van alle rotaties met hun \(c\) en \(s\). De huidige stap is omkaderd, latere stappen zijn vervaagd. In Algoritme 3 hierboven lichten de regels op die bij de stap horen.</p>
<p><b>Probeer dit.</b> Bekijk de vervaagde volgende stap en voorspel het resultaat. Druk dan op "Volgende".</p></div>`);
    {
      const snaps = givensSnapshots(A233);
      const fig = add(root, '<figure class="fig-plot"></figure>'), out = add(fig, '<div></div>');
      const rows = snaps.slice(1).map((s, k) => {
        const prev = snaps[k].R, [i, j] = s.zero, a = prev[i - 1][j], b = prev[i][j], h = Math.hypot(a, b);
        return [`${k + 1}`, `${i}, ${i + 1}`, `(${i + 1}, ${j + 1})`, nl(a / h, 4), nl(b / h, 4)];
      });
      ui.stepper(fig, snaps.length, i => {
        const s = snaps[i], end = i === snaps.length - 1;
        out.innerHTML = ui.matrix(s.R, { d: 4, label: i ? 'R =' : 'A =',
          cls: (r, k) => s.zero && r === s.zero[0] && k === s.zero[1] ? 'newzero' : (s.rows && s.rows.includes(r) ? 'chg' : '') })
          + DEMO.steps(['stap', 'rijen', 'nul in', 'c', 's'], rows, i - 1, 'rotaties van Algoritme 3')
          + DEMO.note(i === 0 ? 'Start met R = A. De eerste rotatie werkt op de onderste twee rijen van kolom 1.'
            : end ? 'Klaar. R is bovendriehoeks, met diagonaal 3.8730, 5.4711 en 6.0220. Merk op dat r₁₁ = √15, de lengte van de eerste kolom van A.'
            : `Rotatie ${i} combineert rijen ${s.rows[0] + 1} en ${s.rows[1] + 1} en maakt element (${s.zero[0] + 1}, ${s.zero[1] + 1}) nul. In de kolommen links ervan staan op die rijen al nullen, dus die blijven nul.`, end);
        alg.highlight(i === 0 ? 1 : [4, 5, 7]);
      }, { label: 'Rotatie' });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Elke rotatie verandert precies twee naburige rijen. Ze maakt het onderste element van het paar nul in de huidige kolom. Omdat je per kolom van onder naar boven werkt, zijn die twee rijen in alle vorige kolommen al nul. Een combinatie van nullen blijft nul. Elke rotatie bewaart ook de lengte van elke kolom. Daarom is \(r_{11}=\sqrt{1+1+4+9}=\sqrt{15}\approx3.8730\). Dat is een handige controle als je met de hand rekent.</p></div>`);


    add(root, tex`<div class="prose"><h2>Kenmerken</h2>
<ul><li>Algoritme 3 berekent vanzelf een volledige QR-factorisatie. De matrix \(Q\) wordt opgebouwd als product van vierkante unitaire matrices.</li>
<li>Zonder regels 9 tot 11, als je enkel \(R\) wil, vraagt Algoritme 3 \(\sim(3mn^2-n^3)\) elementaire bewerkingen. Met regels 9 tot 11 zijn het er
$$\sim(6m^2n-n^3). \tag{2.35}$$
Daarbij tellen we enkel de termen met de hoogste totale graad in \(m\) en \(n\). We veronderstellen ook dat een vierkantswortel een aantal bewerkingen kost dat begrensd is door een constante. Om dit na te rekenen zijn deze reeksen nuttig.
$$\begin{aligned}1+2+\cdots+n&=\frac{n(n+1)}2\sim\tfrac12n^2,\\1^2+2^2+\cdots+n^2&=\frac{n(n+1)(2n+1)}6\sim\tfrac13n^3\end{aligned}$$</li>
<li>Net als bij een achterwaarts stabiel algoritme horen de berekende \(Q\) en \(R\) bij een factorisatie van een matrix die maar een relatieve fout van de orde van de machineprecisie van \(A\) verschilt. Bovendien is \(Q^*Q\approx I\), met een fout van de orde van de machineprecisie. De sleutel tot die stabiliteit is dat het algoritme enkel uit unitaire transformaties bestaat, met \(\kappa(G_{i,j})=1\).</li>
<li>Algoritme 3 werkt ook als \(A\) niet van volle rang is, of als \(A\) zeer kleine singuliere waarden heeft. In dat laatste geval zeg je dat \(A\) numeriek van lage rang is.</li></ul>
<p>Waar komt \(3mn^2-n^3\) vandaan? In kolom \(j\) zijn er \(m-j\) rotaties. Elke rotatie past een \(2\times2\)-matrix toe op twee rijen van lengte ongeveer \(n-j\). Dat kost ongeveer \(6(n-j)\) bewerkingen. Samen is dat \(\sum_j6(m-j)(n-j)\). Werk het product uit en gebruik de twee reeksen. Je krijgt \(6mn\cdot n-6(m+n)\tfrac{n^2}2+6\tfrac{n^3}3=3mn^2-n^3\).</p></div>`);
    ui.quiz(root, { q: 'Waarom werkt Algoritme 3 per kolom van onder naar boven?',
      opts: ['Omdat dat minder rotaties vraagt.', 'Zodat een nieuwe rotatie in de vorige kolommen enkel nullen combineert, en eerder gemaakte nullen dus blijven staan.', 'Omdat \\(c\\) en \\(s\\) anders niet gedefinieerd zijn.'], correct: 1,
      why: 'Een rotatie op rijen \\(i-1\\) en \\(i\\) mengt die twee rijen. In de kolommen links van de huidige staan op beide rijen al nullen. Een combinatie van nullen blijft nul.' });
  },
});
