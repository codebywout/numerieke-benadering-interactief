/* =====================================================================
   Hoofdstuk 12 · stap 1: De singuliere-waardenontbinding (§12.1)
   ===================================================================== */
// hoekboogje (of rechte-hoekteken) tussen twee vectoren, in pixels rond de oorsprong
function h12AngleMark(X, Y, a, b, txt) {
  const na = Math.hypot(...a), nb = Math.hypot(...b);
  if (na < 1e-9 || nb < 1e-9) return '';
  const ox = X(0), oy = Y(0), ua = [a[0] / na, a[1] / na], ub = [b[0] / nb, b[1] / nb];
  const cosg = ua[0] * ub[0] + ua[1] * ub[1];
  if (Math.abs(cosg) < 0.013) {
    const s = 13, P = (p, q) => `${(ox + s * (p * ua[0] + q * ub[0])).toFixed(1)},${(oy - s * (p * ua[1] + q * ub[1])).toFixed(1)}`;
    return `<polyline points="${P(1, 0)} ${P(1, 1)} ${P(0, 1)}" style="fill:none;stroke:var(--ok);stroke-width:2.2"/>`;
  }
  const t0 = Math.atan2(ua[1], ua[0]);
  let d = Math.atan2(ub[1], ub[0]) - t0;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  const rr = 24, pts = linspace(0, 1, 25).map(t => `${(ox + rr * Math.cos(t0 + t * d)).toFixed(1)},${(oy - rr * Math.sin(t0 + t * d)).toFixed(1)}`);
  const m = t0 + d / 2, lx = ox + (rr + 16) * Math.cos(m), ly = oy - (rr + 16) * Math.sin(m);
  return `<polyline points="${pts.join(' ')}" style="fill:none;stroke:var(--hot);stroke-width:2"/>`
    + (txt ? `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" style="font-size:12px;font-weight:700;fill:var(--hot);paint-order:stroke;stroke:var(--surface,#fff);stroke-width:3px">${txt}</text>` : '');
}

function svdPanel(pts, arrows, R, label, point, extra, fs = 12) {
  const S = 220, X = x => S / 2 + x / R * (S / 2 - 10), Y = y => S / 2 - y / R * (S / 2 - 10);
  let s = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:260px;display:block;margin:0 auto" role="img" aria-label="${label}">`
    + `<defs><marker id="h12ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`
    + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
    + `<polygon points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" style="fill:var(--accent);fill-opacity:0.1;stroke:var(--accent);stroke-width:1.5"/>`;
  if (extra) s += extra(X, Y);
  arrows.forEach(a => {
    const lx = Math.max(4, Math.min(S - 3.6 * fs, X(a.v[0] * 1.15) + 2)), ly = Math.max(fs + 3, Math.min(S - 4, Y(a.v[1] * 1.15) + 4));
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(a.v[0]).toFixed(1)}" y2="${Y(a.v[1]).toFixed(1)}" style="stroke:${a.c};stroke-width:2.4" marker-end="url(#h12ah)"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" style="font-size:${fs}px;font-weight:600;fill:${a.c}">${a.t}</text>`;
  });
  if (point) s += `<circle cx="${X(point[0]).toFixed(1)}" cy="${Y(point[1]).toFixed(1)}" r="4.5" style="fill:var(--ink)"/>`;
  return s + '</svg>';
}

lessons.push({
  id: 'h12-svd', title: 'De singuliere-waardenontbinding',
  lead: 'Wat doet een matrix met een vector? Ze draait hem en rekt hem uit. De singuliere-waardenontbinding (SVD) splitst dat op in drie eenvoudige stappen en toont in welke richtingen de matrix het sterkst uitrekt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Waar gaat dit hoofdstuk over?</h2>
<p>Data en functies worden vaak voorgesteld door een grote matrix. Na een geschikte transformatie of ontbinding dragen vaak enkele getallen bijna alle informatie, en is de rest bijna nul. Dat heet een <b>ijle</b> structuur. Wie enkel die getallen bewaart, heeft een goede benadering met veel minder getallen.</p>
<p>De SVD is daarvoor het belangrijkste gereedschap. Er bestaan loodrechte invoerrichtingen \(v_1,v_2,\dots\) die \(A\) naar loodrechte uitvoerrichtingen \(u_1,u_2,\dots\) stuurt. De singuliere waarde \(\sigma_i\ge0\) zegt hoe sterk \(A\) langs \(v_i\) uitrekt. In twee dimensies wordt de eenheidscirkel zo een ellips met halve assen \(\sigma_1u_1\) en \(\sigma_2u_2\).</p><h2>Definitie</h2></div>`);
    add(root, B('definitie', ': singuliere-waardenontbinding', tex`<p>De singuliere-waardenontbinding van \(A\in\mathbb C^{m\times n}\) is een ontbinding</p>
$$A=U\Sigma V^*,$$
<p>met \(U\in\mathbb C^{m\times m}\) en \(V\in\mathbb C^{n\times n}\) unitair, en \(\Sigma\in\mathbb R^{m\times n}\) een rechthoekige diagonaalmatrix met op de diagonaal</p>
$$\sigma_1\ge\sigma_2\ge\dots\ge\sigma_p\ge0,\qquad p=\min(m,n).$$
<p>De kolommen \(u_i\) van \(U\) heten <b>linker singuliere vectoren</b>, de kolommen \(v_i\) van \(V\) <b>rechter singuliere vectoren</b>, en de \(\sigma_i\) <b>singuliere waarden</b>.</p>`));
    add(root, tex`<div class="prose"><p>Unitair betekent dat de kolommen orthonormaal zijn, dus \(U^*U=I_m\) en \(V^*V=I_n\). De ster is transponeren én complex toevoegen. Voor een reële matrix kan je \(U\) en \(V\) reëel kiezen, en is de ster gewoon een transpose.</p>
<p>\(\Sigma\) heeft dezelfde vorm als \(A\). Is \(m>n\), dan staan onder het diagonaalblok nog \(m-n\) nulrijen. Is \(m\lt n\), dan staan er rechts nulkolommen.</p><p>De <b>rang</b> \(r\) van \(A\) is het aantal singuliere waarden dat niet nul is. Dus \(\sigma_1\ge\dots\ge\sigma_r>0\) en \(\sigma_{r+1}=\dots=\sigma_p=0\).</p>

<h2>Demo, welke richtingen blijven loodrecht?</h2>
<p><b>De vraag.</b> Twee invoervectoren \(x\) en \(y\) staan loodrecht. Meestal staan \(Ax\) en \(Ay\) dat niet meer. Voor welk paar blijft de uitvoer toch loodrecht?</p><p><b>Wat je ziet.</b> Links \(x\) (blauw) en \(y\) (oranje) op de eenheidscirkel, rechts \(Ax\) en \(Ay\) op de ellips. De grijze stippellijnen zijn de assen van de ellips. De twee grafieken tonen, voor elke \(\theta\), de hoek tussen \(Ax\) en \(Ay\) en hun lengtes.</p><p><b>Probeer dit.</b> Draai \(\theta\) van \(0^\circ\) tot het rode boogje bij \(45^\circ\) een groen rechte-hoekteken wordt. Lees de lengtes af, 3.354 en 1.118. Kies daarna een andere matrix. Lukt het niet, druk dan op "toon v₁".</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const presets = { vb: [[1.5, 0], [2, 2.5]], schuif: [[1, 1], [0, 1]], sing: [[1, 2], [0.5, 1]] };
      let key = 'vb', th = 0;
      const deg = r => r * 180 / Math.PI;
      const info = () => {
        const A = presets[key], S = svdJacobi(A), t1 = ((deg(Math.atan2(S.V[1][0], S.V[0][0])) % 180) + 180) % 180;
        return { A, S, t1 };
      };
      const meas = (A, t) => {
        const r = t * Math.PI / 180, x = [Math.cos(r), Math.sin(r)], y = [-Math.sin(r), Math.cos(r)];
        const Ax = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]], Ay = [A[0][0] * y[0] + A[0][1] * y[1], A[1][0] * y[0] + A[1][1] * y[1]];
        const nx = Math.hypot(...Ax), ny = Math.hypot(...Ay), ang = nx > 1e-9 && ny > 1e-9 ? deg(Math.acos(Math.max(-1, Math.min(1, (Ax[0] * Ay[0] + Ax[1] * Ay[1]) / (nx * ny))))) : NaN;
        return { x, y, Ax, Ay, nx, ny, ang };
      };
      let jump = null;
      const draw = () => {
        const { A, S, t1 } = info(), M = meas(A, th), circ = linspace(0, 2 * Math.PI, 121), R = Math.max(1.4, 1.25 * S.s[0]);
        const near = d => Math.min(Math.abs(th - d), 180 - Math.abs(th - d)) < 0.75;
        const atV1 = near(t1), atV2 = near((t1 + 90) % 180);
        const found = atV1 || atV2, nm = atV1 ? ['v₁', 'v₂', 'σ₁u₁', 'σ₂u₂'] : atV2 ? ['v₂', 'v₁', 'σ₂u₂', 'σ₁u₁'] : ['x', 'y', 'Ax', 'Ay'];
        const axes = (X, Y) => [0, 1].map(i => { const u = [S.U[0][i] * S.s[i], S.U[1][i] * S.s[i]]; return `<line x1="${X(-u[0]).toFixed(1)}" y1="${Y(-u[1]).toFixed(1)}" x2="${X(u[0]).toFixed(1)}" y2="${Y(u[1]).toFixed(1)}" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3"/>`; }).join('');
        const left = svdPanel(circ.map(t => [Math.cos(t), Math.sin(t)]), [{ v: M.x, c: 'var(--accent)', t: nm[0] }, { v: M.y, c: 'var(--warm)', t: nm[1] }], 1.4, 'invoer x en y op de eenheidscirkel', null, (X, Y) => h12AngleMark(X, Y, M.x, M.y, ''));
        const right = svdPanel(circ.map(t => [A[0][0] * Math.cos(t) + A[0][1] * Math.sin(t), A[1][0] * Math.cos(t) + A[1][1] * Math.sin(t)]), [{ v: M.Ax, c: 'var(--accent)', t: nm[2] }, { v: M.Ay, c: 'var(--warm)', t: nm[3] }], R, 'uitvoer Ax en Ay op de ellips', null, (X, Y) => axes(X, Y) + h12AngleMark(X, Y, M.Ax, M.Ay, found ? '' : nl(M.ang, 0) + '°'));
        const ts = [...Array(181).keys()], ms = ts.map(t => meas(A, t));
        const vline = (d, top) => ({ pts: [[d, 0], [d, top]], color: 'var(--ok)', dash: '4 3' });
        const lmax = 1.15 * S.s[0];
        const note = atV1 || atV2
          ? `Gevonden. Nu is x = ${atV1 ? 'v₁' : 'v₂'} en y = ${atV1 ? 'v₂' : 'v₁'} (op het teken na). Ax en Ay staan loodrecht en liggen langs de assen van de ellips. Hun lengtes zijn de singuliere waarden σ₁ = ${nl(S.s[0], 3)} en σ₂ = ${nl(S.s[1], 3)}.`
          : Number.isNaN(M.ang) ? 'Een van de twee uitvoervectoren is nul. Deze matrix drukt die richting volledig plat.'
            : `De hoek tussen Ax en Ay is ${nl(M.ang, 1)}°, niet 90°. De matrix trekt dit paar scheef. Draai verder.`;
        out.innerHTML = `<div class="split"><div>${left}<p class="caption" style="text-align:center">invoer, x en y staan altijd loodrecht</p></div><div>${right}<p class="caption" style="text-align:center">uitvoer Ax en Ay, stippellijnen zijn de assen van de ellips</p></div></div>`
          + `<p style="margin:6px 0;font-weight:600;${atV1 || atV2 ? 'color:var(--ok)' : ''}">${note}</p>`
          + `<div class="split"><div>${ui.plot({ x: [0, 180], y: [0, 180], xlabel: 'θ in graden', ylabel: 'hoek tussen Ax en Ay', width: 420, height: 240, xticks: [0, 45, 90, 135, 180], yticks: [0, 45, 90, 135, 180],
            series: [{ pts: [[0, 90], [180, 90]], color: 'var(--muted)', width: 1, dash: '2 3' }, { pts: ts.map((t, i) => [t, ms[i].ang]), color: 'var(--ink)', width: 2, label: 'hoek tussen Ax en Ay' }, vline(t1, 180), vline((t1 + 90) % 180, 180), { pts: [[th, Number.isNaN(M.ang) ? 90 : M.ang]], color: 'var(--hot)', marker: true, noLine: true, r: 6 }] })}</div>`
          + `<div>${ui.plot({ x: [0, 180], y: [0, lmax], xlabel: 'θ in graden', ylabel: 'lengte', width: 420, height: 240, xticks: [0, 45, 90, 135, 180],
            series: [{ pts: ts.map((t, i) => [t, ms[i].nx]), color: 'var(--accent)', width: 2, label: '‖Ax‖' }, { pts: ts.map((t, i) => [t, ms[i].ny]), color: 'var(--warm)', width: 2, label: '‖Ay‖' }, vline(t1, lmax), vline((t1 + 90) % 180, lmax), { pts: [[th, M.nx]], color: 'var(--accent)', marker: true, noLine: true, r: 6 }, { pts: [[th, M.ny]], color: 'var(--warm)', marker: true, noLine: true, r: 6 }] })}</div></div>`
          + `<p class="caption" style="margin:2px 0 6px">De groene stippellijnen staan bij de richtingen v₁ en v₂.</p>`
          + `<div class="readout"><span class="chip"><b>θ</b>${th}°</span><span class="chip ${atV1 || atV2 ? 'good' : ''}"><b>hoek tussen Ax en Ay</b>${Number.isNaN(M.ang) ? 'niet bepaald' : nl(M.ang, 1) + '°'}</span><span class="chip"><b>‖Ax‖</b>${nl(M.nx, 3)}</span><span class="chip"><b>‖Ay‖</b>${nl(M.ny, 3)}</span></div>`;
      };
      ui.select(c, 'matrix A', [{ v: 'vb', t: 'rijen (1.5, 0) en (2, 2.5)' }, { v: 'schuif', t: 'schuifmatrix, rijen (1, 1) en (0, 1)' }, { v: 'sing', t: 'singulier, rijen (1, 2) en (0.5, 1)' }], v => { key = v; draw(); }, key);
      const sl = ui.slider(c, { label: 'hoek θ', min: 0, max: 179, step: 1, value: th, fmt: v => v + '°' }, v => { th = v; draw(); });
      jump = add(c, '<button type="button" class="pbtn" style="padding:4px 10px">toon v₁</button>');
      jump.addEventListener('click', () => { th = Math.round(info().t1) % 180; const inp = sl.querySelector('input'); inp.value = th; sl.querySelector('output').textContent = th + '°'; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Enkel bij \(x=v_1\) en \(y=v_2\) blijft de hoek 90°. Precies daar is \(\|Ax\|\) maximaal, namelijk \(\sigma_1=\|A\|_2\), en \(\|Ay\|\) minimaal, namelijk \(\sigma_2\). Dat is formule (12.2) verderop, \(Av_i=\sigma_iu_i\). Bij de singuliere matrix is \(\sigma_2=0\) en klapt de ellips dicht tot een lijnstuk.</p><h2>Drie stappen na elkaar</h2>
<p>Lees \(Ax=U\Sigma V^*x\) van rechts naar links. Eerst werkt \(V^*\), dan \(\Sigma\), dan \(U\). De unitaire matrices \(V^*\) en \(U\) draaien of spiegelen enkel. Alle uitrekking zit in \(\Sigma\).</p></div>`);
    add(root, B('eigenschap', ': de SVD als drie stappen', tex`<p>Schrijf \(x=\sum_{i=1}^n(v_i^*x)\,v_i\). Dan geldt</p>
$$Ax=\sum_{i=1}^r\sigma_i\,(v_i^*x)\,u_i.$$
<p>De coördinaat \(v_i^*x\) meet hoeveel \(x\) langs \(v_i\) wijst. \(A\) vermenigvuldigt dat stuk met \(\sigma_i\) en zet het langs \(u_i\).</p>`));
    add(root, tex`<div class="prose"><p>De speler toont de drie stappen op de matrix</p>
$$A=\begin{bmatrix}1.5&0\\2&2.5\end{bmatrix}.$$
<p>Hier is \(\sigma_1=\tfrac32\sqrt5\approx3.354\) en \(\sigma_2=\tfrac12\sqrt5\approx1.118\), met</p>
$$v_1=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\quad v_2=\tfrac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix},\quad u_1=\tfrac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\quad u_2=\tfrac1{\sqrt{10}}\begin{bmatrix}-3\\1\end{bmatrix}.$$
<p><b>Wat je ziet.</b> Vier panelen op dezelfde schaal. Eerst de eenheidscirkel met \(v_1\) en \(v_2\), daarna de figuur na \(V^T\), na \(\Sigma\) en na \(U\). De stippellijn is telkens de vorige figuur. Het zwarte punt is een vector \(x\) die je zelf kiest.</p>
<p><b>Probeer dit.</b> Druk op Volgende en kijk naar het omkaderde paneel. Volg ook de lengte van het zwarte punt.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>'), ctl = add(box, '<div></div>');
      const r2 = Math.SQRT2, r10 = Math.sqrt(10), s5 = Math.sqrt(5);
      const V = [[1 / r2, -1 / r2], [1 / r2, 1 / r2]], U = [[1 / r10, -3 / r10], [3 / r10, 1 / r10]], Sg = [1.5 * s5, 0.5 * s5];
      const mv = (M, x) => [M[0][0] * x[0] + M[0][1] * x[1], M[1][0] * x[0] + M[1][1] * x[1]];
      const mtv = (M, x) => [M[0][0] * x[0] + M[1][0] * x[1], M[0][1] * x[0] + M[1][1] * x[1]];
      const stage = (x, k) => { let y = x; if (k >= 1) y = mtv(V, y); if (k >= 2) y = [Sg[0] * y[0], Sg[1] * y[1]]; if (k >= 3) y = mv(U, y); return y; };
      const txt = [
        'Begin. De eenheidscirkel met de invoerrichtingen v₁ en v₂ en het punt x. Druk op Volgende om de drie stappen een voor een toe te passen.',
        'Stap 1, vermenigvuldig met Vᵀ. Alles draait zodat v₁ op e₁ valt en v₂ op e₂. De cirkel blijft een cirkel. De coördinaten van x worden v₁ᵀx en v₂ᵀx.',
        `Stap 2, vermenigvuldig met Σ. De eerste as rekt uit met σ₁ ≈ ${nl(Sg[0], 3)}, de tweede met σ₂ ≈ ${nl(Sg[1], 3)}. Nu pas verandert de vorm. De cirkel wordt een ellips met assen langs e₁ en e₂.`,
        'Stap 3, vermenigvuldig met U. De ellips draait zodat e₁ naar u₁ gaat en e₂ naar u₂. Het punt ligt nu op Ax, net alsof je A rechtstreeks toepast.',
      ];
      let phi = 60, k = 0;
      const draw = () => {
        const th = linspace(0, 2 * Math.PI, 121), x = [Math.cos(phi * Math.PI / 180), Math.sin(phi * Math.PI / 180)], Ax = mv([[1.5, 0], [2, 2.5]], x);
        const allNames = [['v₁', 'v₂'], ['e₁', 'e₂'], ['σ₁e₁', 'σ₂e₂'], ['σ₁u₁', 'σ₂u₂']];
        const heads = ['x', 'Vᵀx', 'ΣVᵀx', 'UΣVᵀx = Ax'], ops = ['', 'Vᵀ, draaien', 'Σ, uitrekken', 'U, draaien'];
        const panel = j => {
          const arrows = [[V[0][0], V[1][0]], [V[0][1], V[1][1]]].map((v, i) => ({ v: stage(v, j), c: i ? 'var(--warm)' : 'var(--accent)', t: allNames[j][i] }));
          const prev = j ? (X, Y) => `<polyline points="${th.map(t => stage([Math.cos(t), Math.sin(t)], j - 1)).map(q => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ')}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3"/>` : null;
          const active = j <= k, cur = j === k;
          return `<div style="opacity:${active ? 1 : 0.25};border:2px solid ${cur ? 'var(--accent)' : 'transparent'};border-radius:10px;padding:4px">`
            + `<div style="text-align:center;font:600 13px var(--font-body);color:${cur ? 'var(--accent)' : 'var(--muted)'};min-height:1.3em">${j ? 'na ' + ops[j] : 'begin'}</div>`
            + svdPanel(th.map(t => stage([Math.cos(t), Math.sin(t)], j)), arrows, 3.6, 'stap ' + j + ' van de SVD', stage(x, j), prev, 18)
            + `<div style="text-align:center;font:13px var(--font-mono)">${heads[j]}</div></div>`;
        };
        const px = stage(x, k);
        out.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;align-items:start">${[0, 1, 2, 3].map(panel).join('')}</div>`
          + `<p style="margin:10px 0 6px">${txt[k]}</p><p class="caption" style="margin:0 0 6px">De stippellijn is de figuur van de vorige stap. Het zwarte punt volgt x.</p>`
          + `<div class="readout"><span class="chip"><b>x</b>(${nl(x[0], 3)}, ${nl(x[1], 3)})</span><span class="chip"><b>na deze stap</b>(${nl(px[0], 3)}, ${nl(px[1], 3)})</span><span class="chip"><b>lengte</b>${nl(Math.hypot(...px), 3)}</span>${k === 3 ? `<span class="chip good"><b>Ax rechtstreeks</b>(${nl(Ax[0], 3)}, ${nl(Ax[1], 3)})</span>` : ''}</div>`;
      };
      ui.slider(c, { label: 'punt x op de cirkel', min: 0, max: 355, step: 5, value: phi, fmt: v => v + '°' }, v => { phi = v; draw(); });
      ui.stepper(ctl, 4, i => { k = i; draw(); }, { label: 'Stap', speed: 1500 });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De lengte van het zwarte punt verandert enkel bij \(\Sigma\). \(A\) rekt een vector dus hoogstens met de factor \(\sigma_1\) uit. Dat gebeurt bij \(x=v_1\). Zet het punt op 45° en controleer het.</p><h2>Eigenschappen</h2>
<p>Uit de definitie volgen meteen enkele eigenschappen.</p></div>`);
    add(root, B('eigenschap', ': wat je uit de SVD afleest', tex`<ul><li>De eerste \(r\) kolommen van \(U\) vormen een orthonormale basis van de kolomruimte \(\mathcal R(A)\). De eerste \(r\) rijen van \(V^*\) vormen een orthonormale basis van de rijruimte.</li>
<li>De laatste \(n-r\) kolommen van \(V\) vormen een orthonormale basis van de nulruimte \(\mathcal N(A)\).</li>
<li>\(A\) is een som van \(r\) matrices van rang 1,
$$A=\sum_{i=1}^r\sigma_iu_iv_i^*.$$
Dus \(A=YZ^*\) met bijvoorbeeld \(Y=[\sigma_1u_1\ \cdots\ \sigma_ru_r]\in\mathbb C^{m\times r}\) en \(Z=[v_1\ \cdots\ v_r]\in\mathbb C^{n\times r}\).</li>
<li>Uit
$$A^*AV=V\Sigma^*\Sigma \tag{12.1}$$
volgt dat elke \(v_i\) een eigenvector is van \(A^*A\). De eigenwaarde is \(\sigma_i^2\) voor \(i\le r\), en 0 voor \(i>r\).</li>
<li>\(\Sigma\) is uniek. Zijn \(\sigma_1>\dots>\sigma_r\) verschillend, dan is elke \(v_i\) met \(i\le r\) uniek op een factor met modulus 1 na. Daarna ligt \(u_i\) vast door \(AV=U\Sigma\), of
$$Av_i=\sigma_iu_i. \tag{12.2}$$</li>
<li>\(\|A\|_2=\sigma_1\) en \(\|A\|_F=\sqrt{\sigma_1^2+\dots+\sigma_r^2}\).</li></ul>`));
    add(root, tex`<div class="prose"><div class="scroll-x"><table class="overview"><thead><tr><th>vraag</th><th>antwoord</th></tr></thead><tbody>
<tr><td>hoeveel onafhankelijke richtingen laat \(A\) door?</td><td>de rang, het aantal \(\sigma_i>0\)</td></tr>
<tr><td>welke invoer verdwijnt?</td><td>de \(v_i\) met \(\sigma_i=0\)</td></tr>
<tr><td>welke uitvoer kan \(A\) maken?</td><td>combinaties van de \(u_i\) met \(\sigma_i>0\)</td></tr>
<tr><td>hoe sterk rekt \(A\) maximaal uit?</td><td>\(\sigma_1\)</td></tr></tbody></table></div>
<p>Met de hand bereken je een SVD zo.</p>
<ol><li>Zoek de eigenwaarden van \(A^*A\). Hun vierkantswortels zijn de \(\sigma_i\).</li>
<li>De genormeerde eigenvectoren zijn de \(v_i\).</li>
<li>Met (12.2) is \(u_i=Av_i/\sigma_i\).</li></ol><h2>Waarom kloppen die eigenschappen?</h2>
<p>Elke eigenschap volgt in één of twee regels uit \(A=U\Sigma V^*\).</p><p><b>Kolomruimte en nulruimte.</b> In \(Ax=U\Sigma(V^*x)\) heeft \(\Sigma(V^*x)\) enkel in de eerste \(r\) plaatsen iets dat niet nul kan zijn. Dus is \(Ax\) een combinatie van \(u_1,\dots,u_r\). Omgekeerd is \(u_i=Av_i/\sigma_i\) voor \(i\le r\). De kolomruimte is dus \(\langle u_1,\dots,u_r\rangle\). Voor \(i>r\) is \(Av_i=0\). Die \(n-r\) vectoren vormen een basis van de nulruimte, want die heeft dimensie \(n-r\).</p><p><b>Som van rang-1-matrices.</b> Kolom \(i\) van \(U\Sigma\) is \(\sigma_iu_i\), en rij \(i\) van \(V^*\) is \(v_i^*\). Kolom maal rij uitwerken geeft \(A=\sum_i\sigma_iu_iv_i^*\).</p><p><b>Formule (12.1).</b> Omdat \(U^*U=I\), is \(A^*A=V\Sigma^*U^*U\Sigma V^*=V\Sigma^*\Sigma V^*\). Vermenigvuldig rechts met \(V\). Kolom \(i\) zegt dan \(A^*Av_i=\sigma_i^2v_i\).</p><p><b>Normen.</b> Met \(y=V^*x\), ook van lengte 1, is \(\|Ax\|_2^2=\|\Sigma y\|_2^2=\sum_i\sigma_i^2|y_i|^2\le\sigma_1^2\). Gelijkheid geldt voor \(x=v_1\), dus \(\|A\|_2=\sigma_1\). Unitaire matrices veranderen ook de Frobeniusnorm niet, dus \(\|A\|_F=\|\Sigma\|_F\).</p><h2>Een klein voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een matrix die \(e_1\) doet verdwijnen en \(e_2\) naar \(2e_1\) stuurt.</p>
$$A=\begin{bmatrix}0&2\\0&0\end{bmatrix}$$
<h4>1. Singuliere waarden</h4>
$$A^TA=\begin{bmatrix}0&0\\0&4\end{bmatrix}$$
<p>De eigenwaarden zijn \(4\) bij \(e_2\) en \(0\) bij \(e_1\). Dus \(\sigma_1=2\), \(\sigma_2=0\), \(v_1=e_2\) en \(v_2=e_1\).</p>
<h4>2. Linker singuliere vectoren</h4>
<p>Uit (12.2) volgt \(u_1=Av_1/2=e_1\). Door \(\sigma_2=0\) kan je niet delen. Vul daarom aan tot een orthonormale basis, met \(u_2=e_2\).</p>
$$A=\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}2&0\\0&0\end{bmatrix}\begin{bmatrix}0&1\\1&0\end{bmatrix}$$
<p><b>Besluit.</b> De rang is 1. De nulruimte is \(\langle v_2\rangle=\langle e_1\rangle\), de kolomruimte is \(\langle u_1\rangle=\langle e_1\rangle\).</p></div><div class="prose">
<h2>Een volledig voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Twee keer de matrix uit de speler.</p>
$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$$
<h4>1. Singuliere waarden</h4>
$$A^TA=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}$$
<p>Uit \((25-\lambda)^2=400\) volgt \(\lambda_1=45\) en \(\lambda_2=5\).</p>
$$\sigma_1=\sqrt{45}\approx6.708,\qquad\sigma_2=\sqrt5\approx2.236$$
<h4>2. Rechter singuliere vectoren</h4>
<p>Dat zijn de genormeerde eigenvectoren van \(A^TA\).</p>
$$v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\frac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix}$$
<h4>3. Linker singuliere vectoren</h4>
$$u_1=\frac{Av_1}{\sigma_1}=\frac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\qquad u_2=\frac{Av_2}{\sigma_2}=\frac1{\sqrt{10}}\begin{bmatrix}-3\\1\end{bmatrix}$$
<h4>4. Schrijf als som van rang-1-matrices</h4>
$$A=\underbrace{\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}}_{\sigma_1u_1v_1^T}+\underbrace{\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}}_{\sigma_2u_2v_2^T}$$
<p>Controle. \(\|A\|_F^2=9+16+25=50=45+5\), en \(|\det A|=15=\sigma_1\sigma_2\).</p>
<p><b>Besluit.</b> De eerste term alleen lijkt al sterk op \(A\). In de volgende les zie je dat het de beste benadering van rang 1 is.</p></div><div class="prose"><h2>Berekening</h2>
<p>Een computer berekent de SVD in twee fasen. Neem \(m\ge n\), anders werk je met \(A^*\). In de eerste fase vermenigvuldig je \(A\) links en rechts met orthogonale matrices. Dat verandert de singuliere waarden niet.</p>$$Q_l^*AQ_r=\begin{bmatrix}A_0\\0\end{bmatrix},$$
<p>Hier is \(A_0\) vierkant en <b>bidiagonaal</b>. Enkel de diagonaal en de eerste bovendiagonaal zijn niet nul. Een Householder-spiegeling links maakt een kolom nul onder de diagonaal. Een spiegeling rechts maakt een rij nul rechts van de bovendiagonaal.</p><p>De cursus vraagt dit na te gaan. Volg het patroon voor een \(4\times3\)-matrix. Eerst maakt een spiegeling links kolom 1 nul onder de diagonaal.</p>$$\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}\to\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}$$
<p>Dan maakt een spiegeling rechts rij 1 nul vanaf kolom 3. Ze werkt enkel op kolom 2 en 3, dus de nullen in kolom 1 blijven. Een spiegeling links op rij 2 tot 4 maakt daarna kolom 2 nul onder de diagonaal.</p>$$\begin{bmatrix}\times&\times&0\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\to\begin{bmatrix}\times&\times&0\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}$$
<p>Een laatste spiegeling links maakt het element op rij 4 in kolom 3 nul.</p>$$\begin{bmatrix}\times&\times&0\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}$$
<p>Bij eigenwaarden (§9.2.1) lukt dat niet. Daar moet links en rechts dezelfde \(Q\) staan. Een spiegeling die kolom 1 nul maakt vanaf rij 2, vult die nullen dan rechts weer op. Daarom kom je daar maar tot Hessenberg. Hier mogen \(Q_l\) en \(Q_r\) verschillen.</p><p>In de tweede fase berekent een iteratief algoritme</p>
$$A_0=U_0\Sigma_0V_0^*. \tag{12.3}$$
<p>Dan is \(A=Q_l\begin{bmatrix}U_0\\0\end{bmatrix}\Sigma_0V_0^*Q_r^*\). Hier is de \(U\)-factor \(m\times n\). Dat heet de dunne SVD.</p>

<h2>Waarom niet via \(A^*A\)?</h2>
<p>Volgens (12.1) kan je ook de eigenwaarden van \(A_0^*A_0\) berekenen en vierkantswortels nemen. Dat is niet stabiel. Een stabiel algoritme maakt op elke eigenwaarde een fout van de orde van de norm van de matrix (zie [TB97]), hier \(\epsilon\|A_0^*A_0\|_2=\epsilon\|A_0\|_2^2\). Voor een kleine \(\sigma_i^2\) is dat te veel.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(\sigma_1=1\) en \(\sigma_2=10^{-9}\), in dubbele precisie met \(\epsilon\approx10^{-16}\).</p>
<h4>1. Via \(A^TA\)</h4>
<p>De eigenwaarden zijn \(1\) en \(10^{-18}\). De fout is ongeveer \(10^{-16}\), honderd keer groter dan de kleine eigenwaarde.</p>
<h4>2. Via een matrix met eigenwaarden \(\pm\sigma_i\)</h4>
<p>De fout op \(\sigma_2=10^{-9}\) zelf is ongeveer \(10^{-16}\). Er blijven zo'n zeven correcte cijfers over.</p>
<p><b>Besluit.</b> Via \(A^TA\) is \(\sigma_2\) volledig verloren. Kwadrateren verdubbelt het aantal verloren cijfers.</p></div><div class="prose"><p>Zo'n matrix is de Hermitiaanse matrix</p>$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}.$$
<p>Daarvoor is geen matrixproduct nodig. Er geldt</p>
$$H\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}=\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}\begin{bmatrix}\Sigma_0&0\\0&-\Sigma_0\end{bmatrix}.$$
<p>Ga dat na per kolom. Uit \(A_0v_i=\sigma_iu_i\) en \(A_0^*u_i=\sigma_iv_i\) volgt</p>
$$H\begin{bmatrix}v_i\\u_i\end{bmatrix}=\begin{bmatrix}A_0^*u_i\\A_0v_i\end{bmatrix}=\sigma_i\begin{bmatrix}v_i\\u_i\end{bmatrix}.$$
<p>Met \((v_i,-u_i)\) krijg je op dezelfde manier \(-\sigma_i\). De eigenwaarden van \(H\) zijn dus \(\pm\sigma_1,\dots,\pm\sigma_n\), en de eigenvectoren bevatten de linker en rechter singuliere vectoren.</p><h2>Demo, zelf meten</h2>
<p><b>De vraag.</b> Hoeveel nauwkeurigheid kost de omweg via \(A^TA\) echt? Je browser rekent in dubbele precisie, net als Matlab.</p>
<p><b>Wat je ziet.</b> De relatieve fout op \(\sigma_2=10^{-p}\) van een \(2\times2\)-matrix met \(\sigma_1=1\), berekend met de methode van Jacobi. Rood is via \(A^TA\), groen via \(H\). De dunne stippellijnen zijn de voorspelling. Een fout van \(10^{-10}\) betekent ongeveer tien correcte cijfers.</p><p><b>Probeer dit.</b> Begin bij \(p=6\). Via \(A^TA\) zijn er nog vijf correcte cijfers, via \(H\) tien. Schuif naar \(p=9\). Via \(A^TA\) blijft er niets over, via \(H\) nog zeven cijfers. Vergelijk ook de helling van de twee lijnen.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const both = p => {
        const s2 = 10 ** -p, a = 0.6, b = 1.1, U = [[Math.cos(b), -Math.sin(b)], [Math.sin(b), Math.cos(b)]], V = [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
        const A = [0, 1].map(i => [0, 1].map(j => U[i][0] * V[j][0] + U[i][1] * s2 * V[j][1]));
        const m01 = A[0][0] * A[0][1] + A[1][0] * A[1][1], M = [[A[0][0] ** 2 + A[1][0] ** 2, m01], [m01, A[0][1] ** 2 + A[1][1] ** 2]];
        const viaAtA = Math.sqrt(Math.max(jacobiEig(M)[1], 0));
        const viaH = jacobiEig([[0, 0, A[0][0], A[1][0]], [0, 0, A[0][1], A[1][1]], [A[0][0], A[0][1], 0, 0], [A[1][0], A[1][1], 0, 0]])[1];
        return { s2, viaAtA, viaH, eA: Math.abs(viaAtA - s2) / s2, eH: Math.abs(viaH - s2) / s2 };
      };
      const curve = [...Array(49).keys()].map(i => i / 4).map(p => ({ p, ...both(p) }));
      const digits = e => Math.max(0, Math.floor(-Math.log10(Math.max(e, 1e-17))));
      let p = 6;
      const draw = () => {
        const r = both(p), cl = v => Math.min(1e4, Math.max(1e-17, v));
        out.innerHTML = ui.plot({ x: [0, 12], y: [1e-17, 1e4], ylog: true, xlabel: 'p, met σ₂ = 10⁻ᵖ', ylabel: 'relatieve fout op σ₂', height: 270,
          series: [{ pts: curve.map(q => [q.p, cl(q.eA)]), color: 'var(--hot)', width: 2, label: 'via AᵀA' }, { pts: curve.map(q => [q.p, cl(q.eH)]), color: 'var(--ok)', width: 2, label: 'via H' },
            { pts: curve.map(q => [q.p, cl(1.1e-16 * 10 ** (2 * q.p))]), color: 'var(--hot)', width: 1, dash: '5 4', label: 'verwacht ε/σ₂²' }, { pts: curve.map(q => [q.p, cl(1.1e-16 * 10 ** q.p)]), color: 'var(--ok)', width: 1, dash: '5 4', label: 'verwacht ε/σ₂' },
            { pts: [[p, 1e-17], [p, 1e4]], color: 'var(--muted)', width: 1, dash: '3 3' }, { pts: [[p, cl(r.eA)]], color: 'var(--hot)', marker: true, noLine: true, r: 5 }, { pts: [[p, cl(r.eH)]], color: 'var(--ok)', marker: true, noLine: true, r: 5 }] })
          + `<p style="margin:6px 0;font-weight:600">${r.eA >= 0.5 ? `Hier is σ₂² kleiner dan ε. Via AᵀA blijft er geen enkel correct cijfer over. Via H zijn er nog ${digits(r.eH)}.` : `Via AᵀA zijn er ${digits(r.eA)} correcte cijfers, via H ${digits(r.eH)}. Kwadrateren kost ongeveer ${nl(Math.max(0, digits(r.eH) - digits(r.eA)), 0)} cijfers extra.`}</p>`
          + `<div class="readout"><span class="chip"><b>echte σ₂</b>${r.s2.toExponential(9)}</span><span class="chip ${r.eA > 1e-6 ? 'hot' : ''}"><b>via AᵀA</b>${r.viaAtA.toExponential(9)}</span><span class="chip good"><b>via H</b>${r.viaH.toExponential(9)}</span><span class="chip"><b>correcte cijfers</b>${digits(r.eA)} via AᵀA, ${digits(r.eH)} via H</span></div>`;
      };
      ui.slider(c, { label: 'p, met σ₂ = 10⁻ᵖ', min: 0, max: 12, step: 0.25, value: p, fmt: v => nl(v, 2) }, v => { p = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Via \(A^TA\) is de relatieve fout op \(\sigma_2\) ongeveer \(\epsilon/\sigma_2^2\), via \(H\) ongeveer \(\epsilon/\sigma_2\). De rode lijn stijgt dus twee keer zo snel. Vanaf \(\sigma_2\approx10^{-8}\) blijft er via \(A^TA\) niets over.</p></div>`);
    ui.quiz(root, { q: 'Een 5×3-matrix heeft singuliere waarden 4, 1 en 0. Wat is de dimensie van de nulruimte, en wat is ‖A‖_F?',
      opts: ['1 en √17', '2 en 5', '1 en 4', '3 en √17'], correct: 0,
      why: 'Er zijn twee singuliere waarden verschillend van nul, dus de rang is 2. De nulruimte heeft dimensie n − r = 3 − 2 = 1. Verder is ‖A‖_F = √(16 + 1) = √17.' });
  },
});
