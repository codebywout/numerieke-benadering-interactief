/* =====================================================================
   Hoofdstuk 11 · stap 2: Methode van de steilste afdaling (§11.2)
   ===================================================================== */
/* exacte lijnzoek voor een algemene F(α) ≥ 0: verdubbelen tot F stijgt, dan gulden snede */
function lineMin(F) {
  let a = 0, b = 1e-3, fb = F(b), f0 = F(0);
  if (fb > f0) { while (fb > f0 && b > 1e-14) { b /= 2; fb = F(b); } }
  let c = 2 * b, fc = F(c);
  while (fc < fb && c < 1e6) { a = b; b = c; fb = fc; c *= 2; fc = F(c); }
  let lo = a, hi = c; const r = (Math.sqrt(5) - 1) / 2;
  for (let k = 0; k < 80; k++) { const m1 = hi - r * (hi - lo), m2 = lo + r * (hi - lo); if (F(m1) < F(m2)) hi = m2; else lo = m1; }
  return (lo + hi) / 2;
}

lessons.push({
  id: 'h11-steilste', title: 'Steilste afdaling en lijnzoeken',
  lead: 'Loop telkens pal bergaf, en kies hoe ver. Een exacte lijnzoek is duur en zigzagt in smalle dalen; backtracking met de Armijo-voorwaarde is goedkoop en voorkomt te grote én te kleine stappen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Afdalingsmethoden</h2>
<p>Een iteratieve methode verbetert \(x^{(k-1)}\) in twee stappen:</p>
<ol><li>kies een <b>zoekrichting</b> \(p^{(k)}\) met \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\) (een daalrichting);</li>
<li>kies een <b>stapgrootte</b> \(\alpha^{(k)}>0\) zodat \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\) een (voldoende) lagere functiewaarde geeft.</li></ol>
<p>Zo krijg je een monotoon dalende rij functiewaarden: een <b>afdalingsmethode</b>. De <b>steilste afdaling</b> kiest \(p^{(k)}=-\nabla f(x^{(k-1)})\), de richting met de meest negatieve helling (eigenschap 11.1).</p>
<p>Een daalrichting garandeert niet dat \(f(x^{(k-1)}+p^{(k)})\lt f(x^{(k-1)})\): ze is gebaseerd op een lokale lineaire benadering. Wel geldt \(f(x^{(k-1)}+\alpha p^{(k)})\lt f(x^{(k-1)})\) voor voldoende kleine \(\alpha>0\). Een goede \(\alpha\) vinden heet <b>lijnzoeken</b>.</p>
<h2>Twee soorten lijnzoeken</h2>
<p><b>Exact:</b> neem de beste \(\alpha\) langs de lijn,</p>
$$f\bigl(x^{(k-1)}+\alpha^{(k)}p^{(k)}\bigr)=\min_{\alpha>0}f\bigl(x^{(k-1)}+\alpha p^{(k)}\bigr).$$
<p>Dat is een scalair optimalisatieprobleem, meestal zelf iteratief en met veel functie-evaluaties, en het geeft niet altijd snelle convergentie.</p>
<p><b>Backtracking:</b> begin met \(\alpha=1\) en verklein met een vaste factor, \(\alpha\leftarrow q\alpha\) met \(q\lt1\), tot de <b>Armijo-voorwaarde</b> geldt:</p>
$$\begin{aligned}&f\bigl(x^{(k-1)}+\alpha p^{(k)}\bigr)\\&\quad\le f\bigl(x^{(k-1)}\bigr)+\nabla f(x^{(k-1)})^T\alpha\gamma p^{(k)},\end{aligned} \tag{11.2}$$
<p>met \(\gamma\in(0,1)\). Dan is \(\alpha^{(k)}=\alpha\). Het rechterlid is de raaklijn aan \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\) in \(\alpha=0\), met de helling vermenigvuldigd met \(\gamma\): een minder steile rechte. Armijo eist dat \(F\) onder die rechte ligt, dus dat de daling minstens een fractie \(\gamma\) is van wat de lineaire benadering belooft. Voor \(\alpha\) tussen 0 en het eerste snijpunt \(\alpha^*\) is dat zo.</p>
<p>Armijo garandeert \(f(x^{(k)})\lt f(x^{(k-1)})\), en omdat backtracking stopt bij de eerste aanvaardbare \(\alpha\), vermijdt het veel te kleine stappen, die de methode zouden laten stilvallen vóór het minimum.</p></div>`);
    add(root, B('voorbeeld', ': Armijo op f(t) = t²', tex`<p><b>Gegeven.</b> Start \(t=3\), \(p=-f'(3)=-6\), \(\gamma=\tfrac1{10}\), \(q=\tfrac12\), eerst \(\alpha=1\). Armijo: \(f(3-6\alpha)\le9+6\cdot\alpha\cdot\tfrac1{10}\cdot(-6)\) \(=9-3.6\alpha\).</p>
<h4>1. α = 1</h4><p>Punt \(-3\), \(f=9\not\le5.4\): verwerpen.</p>
<h4>2. α = ½</h4><p>Punt \(0\), \(f=0\le7.2\): aanvaarden.</p>
<p><b>Besluit.</b> Eén backtrackingstap vindt het minimum. Met een vaste \(\alpha=1\) spring je eeuwig tussen \(3\) en \(-3\).</p>`));
    add(root, B('voorbeeld', ': een strengere γ', tex`<p><b>Gegeven.</b> Zelfde situatie, \(\gamma=\tfrac12\). Armijo: \(f(3-6\alpha)\le9+6\cdot\alpha\cdot\tfrac12\cdot(-6)\) \(=9-18\alpha\).</p>
<p>\(\alpha=1\): \(9\not\le-9\). \(\alpha=\tfrac12\): \(0\le0\), net aanvaard.</p>
<p><b>Besluit.</b> Dezelfde stap, maar de toegelaten bovengrens ligt veel lager (0 in plaats van 7.2): \(\alpha=\tfrac12\) haalt de voorwaarde met gelijkheid. Bij een kwadratische \(f\) is \(\gamma=\tfrac12\) precies de grens waarbij de exacte minimaliserende stap nog aanvaard wordt. Bij een niet-kwadratische \(f\) kan een grotere \(\gamma\) wel extra backtracking vragen.</p>`));

    const d2 = ui.demo(root, 'Armijo', 'Backtracking langs één lijn',
      tex`\(F(\alpha)=f(x+\alpha p)\) langs de zoekrichting, de raaklijn (stippel) en de Armijo-rechte met helling \(\gamma F'(0)\) (rood). De probeersels \(\alpha=1,q,q^2,\dots\) staan als punten; het eerste onder de rode rechte wordt aanvaard.`);
    const c2 = add(d2, '<div class="controls"></div>'), o2 = add(d2, '<div></div>');
    let ak = 't2', gam = 0.1, qq = 0.5;
    const ARM = {
      t2: { t: 'f(t) = t², t = 3', F: a => (3 - 6 * a) ** 2, d0: -36 },
      t1: { t: 'f(t) = (t − 1)², t = 4', F: a => (3 - 6 * a) ** 2, d0: -36 },
      kom: { t: 'x² + 10y² vanuit (10, 1)', F: a => (10 - 20 * a) ** 2 + 10 * (1 - 20 * a) ** 2, d0: -800 },
      wortel: { t: 'f(t) = √(1 + t²), t = 3', F: a => Math.sqrt(1 + (3 - 3 / Math.sqrt(10) * a) ** 2), d0: -((3 / Math.sqrt(10)) ** 2) },
    };
    const draw2 = () => {
      const A = ARM[ak], f0 = A.F(0), tries = []; let a = 1, acc = null;
      for (let k = 0; k < 30 && acc === null; k++) { const v = A.F(a); tries.push([a, v]); if (v <= f0 + gam * a * A.d0) acc = a; else a *= qq; }
      const as = linspace(0, 1.05, 211), top = Math.max(f0 * 1.15, ...tries.map(t => Math.min(t[1], 3 * f0)));
      o2.innerHTML = ui.plot({ x: [0, 1.05], y: [0, top], xlabel: 'α', ylabel: 'F(α)', height: 210,
        series: [{ pts: as.map(x => [x, A.F(x)]), color: 'var(--accent)', width: 2.2, label: 'F(α)' },
          { pts: as.map(x => [x, f0 + A.d0 * x]), color: 'var(--muted)', dash: '3 3', label: 'raaklijn' },
          { pts: as.map(x => [x, f0 + gam * A.d0 * x]), color: 'var(--hot)', width: 1.6, label: 'Armijo-rechte' },
          { pts: tries.filter(t => t[0] !== acc).map(t => [t[0], Math.min(t[1], top)]), color: 'var(--warm)', marker: true, r: 4, noLine: true, label: 'verworpen' },
          { pts: acc === null ? [] : [[acc, A.F(acc)]], color: 'var(--ok)', marker: true, r: 5, noLine: true, label: 'aanvaard' }] })
        + `<div class="readout"><span class="chip good"><b>aanvaarde α</b>${acc === null ? '—' : nl(acc, 4)}</span><span class="chip"><b>probeersels</b>${tries.length}</span><span class="chip"><b>F(α)</b>${acc === null ? '—' : nl(A.F(acc), 4)} (F(0) = ${nl(f0, 3)})</span></div>`;
    };
    ui.select(c2, 'functie', Object.keys(ARM).map(v => ({ v, t: ARM[v].t })), v => { ak = v; draw2(); }, 't2');
    ui.slider(c2, { label: 'γ', min: 0.01, max: 0.99, step: 0.01, value: 0.1, fmt: v => nl(v, 2) }, v => { gam = v; draw2(); });
    ui.slider(c2, { label: 'factor q', min: 0.1, max: 0.9, step: 0.05, value: 0.5, fmt: v => nl(v, 2) }, v => { qq = v; draw2(); });
    draw2();
    ui.info(d2, 'Bij t² valt α = ½ precies in het minimum. Zet γ hoger: de rode rechte wordt steiler en de toegelaten zone (α tussen 0 en het snijpunt) kleiner. Bij x² + 10y² is α = 1 veel te groot (de gradiënt is 20√2 lang); backtracking halveert een paar keer. Bij √(1 + t²) is F bijna lineair, en zelfs α = 1 voldoet.');

    add(root, B('voorbeeld', ': steilste afdaling op x² + 10y²', tex`<p><b>Gegeven.</b> \(f=x^2+10y^2=\tfrac12z^THz\) met \(H=\operatorname{diag}(2,20)\), dus \(\kappa(H)=10\). Start \((10,1)\), exacte lijnzoek. Langs \(p=-g\) is de exacte stap \(\alpha=\dfrac{g^Tg}{g^THg}\) (minimaliseer \(\tfrac12(z-\alpha g)^TH(z-\alpha g)\) naar \(\alpha\)).</p>
<h4>1. Eerste stap</h4>
<p>\(g^{(0)}=(20,20)\), \(g^Tg=800\), \(g^THg=2\cdot400+20\cdot400=8800\), \(\alpha_0=\tfrac1{11}\). Nieuw punt \((10,1)-\tfrac1{11}(20,20)=(\tfrac{90}{11},-\tfrac9{11})\).</p>
<h4>2. Tweede stap</h4>
<p>\(g^{(1)}=(\tfrac{180}{11},-\tfrac{180}{11})\) en opnieuw \(\alpha=\tfrac1{11}\). Nieuw punt \((\tfrac{810}{121},\tfrac{81}{121})=(10,1)\cdot(\tfrac9{11})^2\).</p>
<h4>3. Algemeen</h4>
<p>\((x^{(k)},y^{(k)})=(10,\ (-1)^k)\cdot(\tfrac9{11})^k\); bijvoorbeeld \(k=3\): \((\tfrac{7290}{1331},-\tfrac{729}{1331})\). De fout in de \(A\)-norm \(\sqrt{z^THz}\) krimpt elke stap met \(\tfrac9{11}\approx0.818=\dfrac{\kappa-1}{\kappa+1}\).</p>
<p><b>Besluit.</b> De exacte lijnzoek loopt pal bergaf en zigzagt. Voor dit startpunt is de factor precies de slechtst mogelijke, \((\kappa-1)/(\kappa+1)\). Een slecht geconditioneerde kom geeft traag zigzaggen.</p>`));
    add(root, B('opmerking', ': waarom loodrechte stappen?', tex`<p>Bij een exacte lijnzoek is in het nieuwe punt de richtingsafgeleide langs \(p^{(k)}\) nul: \(\nabla f(x^{(k)})^Tp^{(k)}=0\). De volgende richting \(-\nabla f(x^{(k)})\) staat dus loodrecht op de vorige. In een smal dal maakt dat een zigzag: elke stap kruist het dal in plaats van erlangs te lopen.</p>`));

    const d = ui.demo(root, 'Steilste afdaling', 'Zigzag in een smal dal',
      tex`Steilste afdaling vanuit een vast startpunt, met drie manieren om \(\alpha\) te kiezen. Bij de kom \(x^2+\kappa y^2\) stel je de conditie in. Rechts de fout \(f(x^{(k)})-f^*\) per iteratie.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let fk = 'kom', ls = 'exact', kap = 10, eta = 0.05, K = 20;
    const draw = () => {
      const F = fk === 'kom' ? { f: (x, y) => x * x + kap * y * y, g: (x, y) => [2 * x, 2 * kap * y], x: [-12, 12], yc: 0, p0: [10, 1], lv: [0, 100 + 10 * kap], fs: 0 }
        : { f: OPT_F.rosen.f, g: OPT_F.rosen.g, x: [-1.8, 1.8], yc: 0.9, p0: [-1, 1.5], lv: [0, 25], fs: 0 };
      const fv = p => F.f(p[0], p[1]); let x = F.p0.slice(); const path = [x], err = [[0, fv(x) - F.fs]]; let evals = 0;
      for (let k = 1; k <= 200; k++) {
        const g = F.g(...x), p = g.map(v => -v); let a;
        if (dotv(g, g) < 1e-28) break;
        if (ls === 'exact') a = fk === 'kom' ? dotv(g, g) / (2 * g[0] * g[0] + 2 * kap * g[1] * g[1]) : lineMin(t => fv([x[0] + t * p[0], x[1] + t * p[1]]));
        else if (ls === 'armijo') { const r = armijo(fv, x, g, p, 0.1, 0.5, 1); a = r.a; evals += r.tries.length; }
        else a = eta;
        x = [x[0] + a * p[0], x[1] + a * p[1]];
        if (!x.every(Number.isFinite) || Math.hypot(...x) > 1e6) break;
        if (k <= K) path.push(x);
        err.push([k, Math.max(fv(x) - F.fs, 1e-16)]);
      }
      const last = path[path.length - 1];
      out.innerHTML = `<div class="split"><div>${contourSVG({ f: F.f, x: F.x, yc: F.yc, levels: levelsFor(F.lv[0], F.lv[1], 12), paths: [{ pts: path, color: 'var(--hot)' }], points: [{ at: F.p0, color: 'var(--warm)' }, { at: fk === 'kom' ? [0, 0] : [1, 1], color: 'var(--ok)', r: 3 }], aria: 'pad van steilste afdaling' })}<p class="caption">eerste ${K} stappen</p></div>`
        + `<div>${ui.plot({ x: [0, 200], y: [1e-12, 1e4], ylog: true, xlabel: 'k', ylabel: 'f(xₖ) − f*', height: 210,
          series: [{ pts: err.map(e => [e[0], Math.min(Math.max(e[1], 1e-12), 1e4)]), color: 'var(--accent)', width: 1.8, label: ls === 'vast' ? `vaste α = ${eta}` : ls },
            fk === 'kom' ? { pts: err.map(e => [e[0], Math.max(err[0][1] * ((kap - 1) / (kap + 1)) ** (2 * e[0]), 1e-12)]), color: 'var(--hot)', dash: '4 3', label: 'grens ((κ−1)/(κ+1))²ᵏ' } : null].filter(Boolean) })}</div></div>`
        + `<div class="readout"><span class="chip"><b>na ${K} stappen</b>(${nl(last[0], 4)}, ${nl(last[1], 4)})</span><span class="chip"><b>f − f* na 200</b>${fmt(err[err.length - 1][1], 2, 'exp')}</span>${ls === 'armijo' ? `<span class="chip"><b>f-evaluaties lijnzoek</b>${evals}</span>` : ''}</div>`;
    };
    ui.select(c, 'functie', [{ v: 'kom', t: 'kom x² + κy²' }, { v: 'rosen', t: 'banaan (1 − x)² + 5(y − x²)²' }], v => { fk = v; draw(); }, 'kom');
    ui.select(c, 'stapgrootte', [{ v: 'exact', t: 'exacte lijnzoek' }, { v: 'armijo', t: 'backtracking (γ = 0.1)' }, { v: 'vast', t: 'vaste α' }], v => { ls = v; draw(); }, 'exact');
    ui.slider(c, { label: 'conditie κ', min: 1, max: 50, step: 1, value: 10 }, v => { kap = v; draw(); });
    ui.slider(c, { label: 'vaste α', min: 0.005, max: 0.12, step: 0.005, value: 0.05, fmt: v => nl(v, 3) }, v => { eta = v; draw(); });
    ui.slider(c, { label: 'getekende stappen', min: 1, max: 60, step: 1, value: 20 }, v => { K = v; draw(); });
    draw();
    ui.info(d, 'Met κ = 1 zijn de hoogtelijnen cirkels en vindt de exacte lijnzoek het minimum in één stap. Bij κ = 10 zie je de factor 9/11 per stap (in f: (9/11)² per stap). Bij een vaste α moet α < 1/κ (de grootste kromming is 2κ): zet κ = 25 en α = 0.08, en de methode ontploft. Op de banaan kruipt steilste afdaling door het gebogen dal.');
    ui.quiz(root, { q: 'Steilste afdaling met exacte lijnzoek op x² + 100y². Ongeveer welke factor wint je per stap in de A-norm van de fout (in het slechtste geval)?',
      opts: ['0.01', '0.5', '0.98', '0.1'], correct: 2,
      why: 'κ = 200/2 = 100, dus (κ − 1)/(κ + 1) = 99/101 ≈ 0.98. Voor één cijfer nauwkeurigheid heb je dan ongeveer 115 stappen nodig.' });
  },
  kern: [
    tex`Afdalingsmethode: daalrichting \(p^{(k)}\) (\(p^T\nabla f\lt0\)) en stap \(\alpha^{(k)}\); steilste afdaling \(p=-\nabla f\).`,
    tex`Exacte lijnzoek: duur en zigzagt; opeenvolgende richtingen staan loodrecht op elkaar.`,
    tex`Backtracking: \(\alpha=1,q,q^2,\dots\) tot Armijo (11.2): \(f(x+\alpha p)\le f(x)+\gamma\alpha\nabla f^Tp\).`,
    tex`Kwadratische kom: fout in \(A\)-norm krimpt per stap met hoogstens \((\kappa-1)/(\kappa+1)\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken twee exacte steilste-afdalingsstappen voor \(f(x,y)=x^2+4y^2\) vanuit \((2,1)\), en de factor \((\kappa-1)/(\kappa+1)\).</p>`,
      a: tex`<p>\(H=\operatorname{diag}(2,8)\), \(\kappa=4\), factor \(\tfrac35\). \(g=(4,8)\), \(g^Tg=80\), \(g^THg=32+512=544\), \(\alpha=\tfrac5{34}\): \((2,1)-\tfrac5{34}(4,8)=(\tfrac{24}{17},-\tfrac3{17})\). Dan \(g=(\tfrac{48}{17},-\tfrac{24}{17})\), \(g^Tg=\tfrac{2880}{289}\), \(g^THg=\tfrac{4608+4608}{289}\), \(\alpha=\tfrac{5}{16}\): \((\tfrac{24}{17}-\tfrac{15}{17},\ -\tfrac3{17}+\tfrac{15}{34})=(\tfrac9{17},\tfrac9{34})\). De \(A\)-norm krimpt hier per stap met \(\approx0.51\), onder de bovengrens \(\tfrac35\).</p>` },
    { t: 'reken', q: tex`<p>Pas Armijo toe op \(f(t)=(t-1)^2\) met start \(t=4\), \(p=-f'(4)\), \(\gamma=\tfrac1{10}\), \(q=\tfrac12\).</p>`,
      a: tex`<p>\(p=-6\), Armijo: \(f(4-6\alpha)\le9-3.6\alpha\). \(\alpha=1\): punt \(-2\), \(f=9\not\le5.4\). \(\alpha=\tfrac12\): punt 1, \(f=0\le7.2\): aanvaard, en dat is het minimum.</p>` },
    { t: 'begrip', q: tex`<p>Waarom zou je niet altijd een zeer kleine vaste stap nemen, die toch altijd daalt?</p>`,
      a: tex`<p>Een kleine stap daalt wel, maar maakt nauwelijks vooruitgang: je hebt enorm veel iteraties nodig, en de methode kan "stilvallen" ver van het minimum. Backtracking begint daarom groot (\(\alpha=1\)) en verkleint pas als het moet.</p>` },
    { t: 'examen', q: tex`<p>Beschrijf de methode van de steilste afdaling met backtracking. Leg de Armijo-voorwaarde grafisch uit en zeg wat ze garandeert.</p>`,
      a: tex`<p>\(p^{(k)}=-\nabla f(x^{(k-1)})\); probeer \(\alpha=1\), en zolang \(f(x+\alpha p)>f(x)+\gamma\alpha\nabla f^Tp\), \(\alpha\leftarrow q\alpha\). Grafisch: \(F(\alpha)=f(x+\alpha p)\) moet onder de rechte door \((0,F(0))\) met helling \(\gamma F'(0)\) liggen, minder steil dan de raaklijn. Omdat \(F'(0)\lt0\) ligt \(F\) voor kleine \(\alpha\) onder die rechte, dus de lus stopt. Garantie: een echte daling, evenredig met de stap, zonder onnodig kleine stappen.</p>` },
  ],
});
