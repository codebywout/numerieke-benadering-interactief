/* =====================================================================
   Hoofdstuk 11 · stap 1: Inleidende begrippen (§11.1)
   ===================================================================== */
const OPT_F = {
  kom: { t: 'kom x² + 10y²', f: (x, y) => x * x + 10 * y * y, g: (x, y) => [2 * x, 20 * y], H: () => [[2, 0], [0, 20]], x: [-12, 12], yc: 0, p0: [10, 1], lv: [0, 300] },
  rosen: { t: 'banaan (1 − x)² + 5(y − x²)²', f: (x, y) => (1 - x) ** 2 + 5 * (y - x * x) ** 2, g: (x, y) => [-2 * (1 - x) - 20 * x * (y - x * x), 10 * (y - x * x)],
    H: (x, y) => [[2 - 20 * y + 60 * x * x, -20 * x], [-20 * x, 10]], x: [-1.8, 1.8], yc: 0.9, p0: [-1, 1.5], lv: [0, 25] },
  zadel: { t: 'zadel x² − y²', f: (x, y) => x * x - y * y, g: (x, y) => [2 * x, -2 * y], H: () => [[2, 0], [0, -2]], x: [-2, 2], yc: 0, p0: [1, 0.5], lv: null },
};

lessons.push({
  id: 'h11-basis', title: 'Gradiënt, Hessiaan en minima',
  lead: 'Om bergaf te lopen in veel dimensies heb je twee dingen nodig: de gradiënt (welke kant is steilst omhoog?) en de Hessiaan (hoe krom is het?). Samen zeggen ze ook wanneer je in een minimum staat.',
  build(root) {
    add(root, tex`<div class="prose"><p>Dit hoofdstuk gaat over optimalisatie zonder beperkingen,</p>
$$\min_{x\in\mathbb R^n}f(x),$$
<p>met \(f:\mathbb R^n\to\mathbb R\) twee keer continu afleidbaar. We gebruiken enkel <b>eerste-orde</b> algoritmen: ze evalueren \(f\) en de gradiënt, niet de tweede afgeleiden.</p>
<h2>Gradiënt en Jacobiaan</h2>
<p>De <b>gradiënt</b> van \(f\) in \(x=[x_1\ \cdots\ x_n]^T\) is de kolom van partiële afgeleiden</p>
$$\nabla f(x):=\Bigl(\frac{\partial f(x)}{\partial x_1}\ \cdots\ \frac{\partial f(x)}{\partial x_n}\Bigr)^T.$$
<p>Voor \(n=1\) is dat gewoon \(f'\). Voor een vectorfunctie \(K:\mathbb R^n\to\mathbb R^m\) met componenten \(k_1,\dots,k_m\) is de <b>Jacobiaan</b> de \(m\times n\)-matrix met de getransponeerde gradiënten als rijen:</p>
$$J_K(x):=\Bigl[\frac{\partial k_i}{\partial x_j}\Bigr]_{i,j=1}^{m,n}=\begin{bmatrix}\nabla k_1(x)^T\\\vdots\\\nabla k_m(x)^T\end{bmatrix}.$$
<h2>Richtingsafgeleide</h2>
<p>Neem een eenheidsvector \(s\) (\(\|s\|_2^2=s^Ts=1\)) en de rechte \(x(\alpha)=x^*+\alpha s\). Dan is \(F(\alpha):=f(x(\alpha))\) een functie van één veranderlijke, en de kettingregel geeft de <b>richtingsafgeleide</b> of <b>helling</b> in de richting \(s\):</p>
$$\frac{\mathrm dF}{\mathrm d\alpha}=\sum_{i=1}^n\frac{\partial f}{\partial x_i}\frac{\mathrm dx_i}{\mathrm d\alpha}=\sum_{i=1}^ns_i\frac{\partial f}{\partial x_i}=\nabla f(x)^Ts. \tag{11.1}$$</div>`);
    add(root, B('stelling', ' (eigenschap 11.1)', tex`<p>Van alle richtingen in \(x\) is de helling het grootst in de richting van de gradiënt: het meest positief langs \(+\nabla f(x)\), het meest negatief langs \(-\nabla f(x)\). Is \(\nabla f(x)\ne0\), dan bovendien:</p>
<ul><li>is de hoek tussen \(s\) en \(\nabla f(x)\) kleiner (groter) dan \(\pi/2\), dan is de helling in richting \(s\) positief (negatief);</li>
<li>staat \(\nabla f(x)\) loodrecht op de niveauverzameling \(\{y:f(y)=f(x)\}\) door \(x\) (voor \(n=2\): de hoogtelijn).</li></ul>`));
    add(root, P(tex`<p>Met Cauchy-Schwarz is \(\nabla f^Ts=\|\nabla f\|\,\|s\|\cos\theta=\|\nabla f\|\cos\theta\), met \(\theta\) de hoek tussen \(s\) en \(\nabla f\). Dat is maximaal (\(\|\nabla f\|\)) bij \(\theta=0\), minimaal bij \(\theta=\pi\), positief als \(\theta\lt\pi/2\) en negatief als \(\theta>\pi/2\). Een richting \(s\) rakend aan de niveauverzameling houdt \(f\) in eerste orde constant: \(\nabla f^Ts=0\), dus \(\nabla f\perp s\).</p>`));
    add(root, tex`<div class="prose"><h2>Hessiaan en kromming</h2>
<p>De <b>Hessiaan</b> verzamelt alle tweede afgeleiden:</p>
$$\nabla^2f(x):=\Bigl[\frac{\partial^2f(x)}{\partial x_i\,\partial x_j}\Bigr]_{i,j=1}^n.$$
<p>Ze is symmetrisch (de volgorde van afleiden doet er niet toe). Nog eens afleiden naar \(\alpha\) geeft de <b>kromming</b> in de richting \(s\):</p>
$$\frac{\mathrm d^2F}{\mathrm d\alpha^2}=\sum_{i=1}^n\sum_{j=1}^ns_is_j\frac{\partial^2f}{\partial x_j\partial x_i}=s^T\nabla^2f(x)\,s.$$
<p>In één veranderlijke: in een minimum is \(f'=0\), maar \(f'=0\) kan ook een maximum of buigpunt zijn; met \(f''>0\) heb je zeker een minimum. In meer dimensies:</p></div>`);
    add(root, B('stelling', ' 11.1.1: nodige voorwaarde', tex`<p>Heeft \(f\) een lokaal minimum in \(x^*\), dan is \(\nabla f(x^*)=0\).</p>`));
    add(root, B('stelling', ' 11.1.2: voldoende voorwaarde', tex`<p>Is \(\nabla f(x^*)=0\) en is de Hessiaan \(\nabla^2f(x^*)\) positief definiet, dan heeft \(f\) een geïsoleerd lokaal minimum in \(x^*\).</p>`));
    add(root, P(tex`<p>Uit \(\nabla f(x^*)=0\) volgt dat de richtingsafgeleide in elke richting \(s\) nul is. Positief definiet betekent \(s^T\nabla^2f(x^*)s>0\) voor alle \(s\ne0\): in elke richting is de kromming strikt positief. Langs elke rechte door \(x^*\) heeft \(F\) dus \(F'(0)=0\) en \(F''(0)>0\): een strikt lokaal minimum.</p>`));
    add(root, B('voorbeeld', ': gradiënt, helling en kromming', tex`<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\) in het punt \((10,1)\).</p>
<h4>1. Gradiënt en Hessiaan</h4>
<p>\(\nabla f=(2x,20y)=(20,20)\), \(\nabla^2f=\operatorname{diag}(2,20)\).</p>
<h4>2. Helling</h4>
<p>In de eenheidsrichting \(s=\nabla f/\|\nabla f\|=(1,1)/\sqrt2\): \(s^T\nabla f=40/\sqrt2=20\sqrt2\approx28.3\), de steilste stijging. Bergaf, langs \(-s\), is de helling \(-20\sqrt2\). In de richting \(s=(1,0)\) is de helling maar 20.</p>
<h4>3. Kromming</h4>
<p>\(s^T\nabla^2fs=\tfrac12(2+20)=11\). Langs de assen is ze 2 en 20.</p>
<p><b>Besluit.</b> \(\nabla^2f\) is overal positief definiet en \(\nabla f=0\) enkel in de oorsprong: dat is het unieke globale minimum.</p>`));
    add(root, B('voorbeeld', ': een zadelpunt', tex`<p><b>Gegeven.</b> \(f(x,y)=x^2-y^2\).</p>
<p>\(\nabla f=(2x,-2y)\) is nul in de oorsprong, maar \(\nabla^2f=\operatorname{diag}(2,-2)\) is <b>indefiniet</b>: langs \(x\) kromt \(f\) omhoog, langs \(y\) omlaag. Geen minimum, ondanks \(\nabla f=0\).</p>
<p><b>Besluit.</b> Stelling 11.1.1 is nodig, niet voldoende.</p>`));

    const d = ui.demo(root, 'Richtingsafgeleide', 'Gradiënt, hoogtelijnen en een richting s',
      tex`Kies een punt en een richting \(s\) (hoek \(\theta\)). De rode pijl is \(-\nabla f\) (bergaf), de blauwe \(s\). Onderaan \(F(\alpha)=f(x+\alpha s)\) met de raaklijn met helling \(\nabla f^Ts\). Beide assen hebben dezelfde schaal, zodat je ziet dat \(\nabla f\) loodrecht op de hoogtelijn staat.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let fk = 'kom', th = 45, u = 0.9, v = 0.6;
    const snapc = z => (OPT_F[fk].x[1] - OPT_F[fk].x[0] > 10 ? Math.round(z * 10) / 10 : Math.round(z * 100) / 100);
    const draw = () => {
      const F = OPT_F[fk], R = (F.x[1] - F.x[0]) * 212 / 284, y0 = F.yc - R / 2;
      const x = [snapc(F.x[0] + u * (F.x[1] - F.x[0])), snapc(y0 + v * R)], g = F.g(...x), fx = F.f(...x), s = [Math.cos(th * Math.PI / 180), Math.sin(th * Math.PI / 180)];
      const ng = Math.hypot(...g), L = 0.18 * (F.x[1] - F.x[0]), H = F.H(...x), slope = dotv(g, s), curv = dotv(s, [H[0][0] * s[0] + H[0][1] * s[1], H[1][0] * s[0] + H[1][1] * s[1]]);
      const lv = F.lv ? levelsFor(F.lv[0], F.lv[1], 12) : [-3, -2, -1, -0.4, 0.4, 1, 2, 3];
      const am = 0.35 * (F.x[1] - F.x[0]), as = linspace(-am, am, 121);
      out.innerHTML = contourSVG({ f: F.f, x: F.x, yc: F.yc, levels: lv.concat([fx]), aria: 'hoogtelijnen met gradiënt',
        arrows: [ng > 1e-12 ? { from: x, to: [x[0] - L * g[0] / ng, x[1] - L * g[1] / ng], color: 'var(--hot)' } : null, { from: x, to: [x[0] + L * s[0], x[1] + L * s[1]], color: 'var(--accent)' }].filter(Boolean),
        points: [{ at: x, color: 'var(--warm)' }] })
        + ui.plot({ x: [-am, am], y: (() => { const vs = as.map(a => F.f(x[0] + a * s[0], x[1] + a * s[1])), lo = Math.min(...vs), hi = Math.max(...vs); return [lo - 0.05 * (hi - lo + 1e-9), hi + 0.05 * (hi - lo + 1e-9)]; })(), xlabel: 'α', ylabel: 'F(α)', height: 170,
          series: [{ pts: as.map(a => [a, F.f(x[0] + a * s[0], x[1] + a * s[1])]), color: 'var(--accent)', width: 2, label: 'F(α) = f(x + αs)' },
            { pts: as.map(a => [a, fx + slope * a]), color: 'var(--hot)', dash: '4 3', label: 'raaklijn' }] })
        + `<div class="readout"><span class="chip"><b>∇f</b>(${nl(g[0], 2)}, ${nl(g[1], 2)})</span><span class="chip ${slope < 0 ? 'good' : 'warn'}"><b>helling ∇fᵀs</b>${nl(slope, 2)}</span><span class="chip"><b>kromming sᵀ∇²f s</b>${nl(curv, 2)}</span><span class="chip"><b>hoek met ∇f</b>${ng > 1e-12 ? nl(Math.acos(Math.max(-1, Math.min(1, slope / ng))) * 180 / Math.PI, 0) + '°' : '—'}</span></div>`;
    };
    const setF = k => { fk = k; const F = OPT_F[k], R = (F.x[1] - F.x[0]) * 212 / 284; u = (F.p0[0] - F.x[0]) / (F.x[1] - F.x[0]); v = (F.p0[1] - (F.yc - R / 2)) / R; su.querySelector('input').value = u; su.querySelector('input').dispatchEvent(new Event('input')); sv.querySelector('input').value = v; sv.querySelector('input').dispatchEvent(new Event('input')); };
    ui.select(c, 'functie', Object.keys(OPT_F).map(k => ({ v: k, t: OPT_F[k].t })), setF, 'kom');
    const su = ui.slider(c, { label: 'punt: x', min: 0.02, max: 0.98, step: 0.001, value: 0.9167, fmt: q => nl(snapc(OPT_F[fk].x[0] + q * (OPT_F[fk].x[1] - OPT_F[fk].x[0])), 2) }, q => { u = q; draw(); });
    const sv = ui.slider(c, { label: 'punt: y', min: 0.02, max: 0.98, step: 0.001, value: 0.6, fmt: q => { const F = OPT_F[fk], R = (F.x[1] - F.x[0]) * 212 / 284; return nl(snapc(F.yc - R / 2 + q * R), 2); } }, q => { v = q; draw(); });
    ui.slider(c, { label: 'richting θ', min: 0, max: 355, step: 5, value: 45, fmt: q => q + '°' }, q => { th = q; draw(); });
    setF('kom');
    ui.info(d, 'Draai θ rond: de helling is ‖∇f‖ cos(hoek), maximaal langs ∇f en nul loodrecht erop, dus rakend aan de hoogtelijn. Bij de kom in (10, 1) is de kromming 2 langs x en 20 langs y. Bij het zadel kan de kromming negatief zijn: de Hessiaan is indefiniet. Let op: −∇f wijst bij de smalle kom niet naar het minimum, maar dwars op de hoogtelijn.');
    ui.quiz(root, { q: 'In een punt is ∇f = (3, 4). Wat is de grootste helling die je in een eenheidsrichting kan halen?',
      opts: ['7', '5', '25', '1'], correct: 1,
      why: 'De helling ∇fᵀs is maximaal voor s = ∇f/‖∇f‖ en is dan ‖∇f‖₂ = √(9 + 16) = 5.' });
  },
  kern: [
    tex`Richtingsafgeleide \(\nabla f(x)^Ts\) (11.1): maximaal langs \(\nabla f\), negatief als de hoek met \(\nabla f\) groter is dan \(\pi/2\).`,
    tex`\(\nabla f\) staat loodrecht op de hoogtelijnen; kromming in richting \(s\) is \(s^T\nabla^2f\,s\).`,
    tex`Minimum \(\Rightarrow\nabla f=0\); \(\nabla f=0\) en \(\nabla^2f\) positief definiet \(\Rightarrow\) geïsoleerd lokaal minimum.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>\(f(x,y)=x^2+xy+2y^2\). Bereken \(\nabla f\) en \(\nabla^2f\) in \((1,1)\), en de helling in de richting \(s=(1,-1)/\sqrt2\).</p>`,
      a: tex`<p>\(\nabla f=(2x+y,\ x+4y)=(3,5)\), \(\nabla^2f\) heeft rijen \((2,1)\) en \((1,4)\). Helling \((3-5)/\sqrt2=-\sqrt2\): een daalrichting.</p>` },
    { t: 'reken', q: tex`<p>Is \((0,0)\) een minimum van \(f(x,y)=x^2+xy+2y^2\)? En van \(g(x,y)=x^2+4xy+2y^2\)?</p>`,
      a: tex`<p>Beide gradiënten zijn nul in de oorsprong. \(\nabla^2f\): rijen \((2,1),(1,4)\), determinant \(7>0\) en spoor \(>0\): positief definiet, dus minimum. \(\nabla^2g\): rijen \((2,4),(4,4)\), determinant \(8-16\lt0\): indefiniet, dus een zadelpunt.</p>` },
    { t: 'begrip', q: tex`<p>Waarom wijst \(-\nabla f\) bij een langgerekte kom meestal niet naar het minimum?</p>`,
      a: tex`<p>\(-\nabla f\) staat loodrecht op de hoogtelijn. Bij cirkels gaat die loodlijn door het middelpunt; bij langgerekte ellipsen niet, behalve op de assen. De steilste richting is lokaal, het minimum ligt elders.</p>` },
    { t: 'examen', q: tex`<p>Leid de formule voor de richtingsafgeleide af en bewijs dat de helling maximaal is in de richting van de gradiënt en dat \(\nabla f\) loodrecht staat op de niveauverzameling.</p>`,
      a: tex`<p>\(F(\alpha)=f(x+\alpha s)\), kettingregel: \(F'(0)=\sum_i\partial_if\,s_i=\nabla f^Ts\). Cauchy-Schwarz: \(|\nabla f^Ts|\le\|\nabla f\|\), met gelijkheid voor \(s=\pm\nabla f/\|\nabla f\|\). Een kromme \(x(t)\) in de niveauverzameling heeft \(f(x(t))=c\), dus \(\nabla f^Tx'(t)=0\): \(\nabla f\) staat loodrecht op elke raakvector.</p>` },
  ],
});
