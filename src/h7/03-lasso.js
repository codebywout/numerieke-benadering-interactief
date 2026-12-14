/* =====================================================================
   Hoofdstuk 7 · stap 3: LASSO en regularisatie als beperking (§7.6–7.7)
   ===================================================================== */
/* één paneel: de bal F(c) ≤ t (schijf of diamant), niveaukrommen rond ĉ en de oplossing */
function geoPanel(ch, rho, t, kind) {
  const S = 236, R = 3, X = v => (S / 2) * (1 + v / R), Y = v => (S / 2) * (1 - v / R);
  const q = c => { const a = c[0] - ch[0], b = c[1] - ch[1]; return a * a + 2 * rho * a * b + b * b; };
  const F = c => (kind === 'l1' ? Math.abs(c[0]) + Math.abs(c[1]) : Math.hypot(c[0], c[1]));
  let sol = ch;
  if (F(ch) > t) {
    const pts = [];
    if (kind === 'l1') { const cs = [[t, 0], [0, t], [-t, 0], [0, -t], [t, 0]]; for (let e = 0; e < 4; e++) for (let s = 0; s <= 1000; s++) pts.push([cs[e][0] + (cs[e + 1][0] - cs[e][0]) * s / 1000, cs[e][1] + (cs[e + 1][1] - cs[e][1]) * s / 1000]); }
    else for (let s = 0; s < 4000; s++) pts.push([t * Math.cos(2 * Math.PI * s / 4000), t * Math.sin(2 * Math.PI * s / 4000)]);
    sol = pts.reduce((b, p) => (q(p) < q(b) ? p : b));
  }
  const ell = E => { const a = Math.sqrt(E / (1 + rho)), b = Math.sqrt(E / (1 - rho)), r2 = Math.SQRT1_2;
    return Array.from({ length: 97 }, (_, i) => { const th = 2 * Math.PI * i / 96, u = a * Math.cos(th), v = b * Math.sin(th);
      return `${X(ch[0] + r2 * (u + v)).toFixed(1)},${Y(ch[1] + r2 * (u - v)).toFixed(1)}`; }).join(' '); };
  const Es = q(sol);
  const ball = kind === 'l1' ? `<polygon points="${X(t)},${Y(0)} ${X(0)},${Y(t)} ${X(-t)},${Y(0)} ${X(0)},${Y(-t)}"`
    : `<circle cx="${X(0)}" cy="${Y(0)}" r="${(S / 2) * t / R}"`;
  let g = '';
  for (let v = -R; v <= R; v++) g += `<line x1="${X(v)}" x2="${X(v)}" y1="0" y2="${S}" stroke="var(--line)" stroke-width="0.6"/><line y1="${Y(v)}" y2="${Y(v)}" x1="0" x2="${S}" stroke="var(--line)" stroke-width="0.6"/>`;
  const lev = Es > 1e-9 ? [0.25, 2.2].map(f => `<polyline points="${ell(f * Es)}" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="3 3"/>`).join('') + `<polyline points="${ell(Es)}" fill="none" stroke="var(--hot)" stroke-width="1.6"/>` : '';
  const svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:300px;display:block;margin:0 auto" role="img" aria-label="${kind === 'l1' ? 'LASSO' : 'ridge'}-beperking">${g}
<line x1="${X(-R)}" x2="${X(R)}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1"/><line y1="${Y(-R)}" y2="${Y(R)}" x1="${X(0)}" x2="${X(0)}" stroke="var(--ink)" stroke-width="1"/>
${ball} fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.6"/>${lev}
<circle cx="${X(ch[0])}" cy="${Y(ch[1])}" r="4" fill="var(--warm)"/><text x="${X(ch[0]) + 6}" y="${Y(ch[1]) - 6}" font-size="12" fill="var(--ink)">ĉ</text>
<circle cx="${X(sol[0])}" cy="${Y(sol[1])}" r="4.5" fill="var(--hot)" stroke="var(--bg, #fff)" stroke-width="1.2"/>
<text x="${S - 6}" y="${Y(0) - 5}" font-size="11" text-anchor="end" fill="var(--muted)">c₁</text><text x="${X(0) + 5}" y="12" font-size="11" fill="var(--muted)">c₂</text></svg>`;
  return { svg, sol };
}

/* kleine hulpmiddelen voor de figuren bij LASSO */
const lasTekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
const lasLijn = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--line);stroke-width:2"/>';
const lasKromme = (g, a, b, X, Y, stijl) => '<polyline points="' + linspace(a, b, 201).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
const lasSvg = (h, aria, inhoud) => '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + inhoud + '</svg>';

/* de twee straffen: bij kleine c ligt |c| boven c² */
function straffenFiguur() {
  const X = c => 240 + c * 100, Y = v => 130 - v * 28;
  return lasSvg(154, 'de straf absolute waarde van c ligt voor kleine c boven c kwadraat, voor grote c eronder',
    lasLijn(X(-2), Y(0), X(2), Y(0))
    + [-2, -1, 0, 1, 2].map(c => lasTekst(X(c), Y(0) + 18, c, 'var(--muted)')).join('')
    + lasKromme(c => c * c, -2, 2, X, Y, 'stroke:var(--accent);stroke-width:2.8')
    + lasKromme(Math.abs, -2, 2, X, Y, 'stroke:var(--warm);stroke-width:2.8')
    + lasTekst(X(2) + 10, Y(4) + 4, 'c²', 'var(--accent)', 'start') + lasTekst(X(2) + 10, Y(2) + 4, '|c|', 'var(--warm)', 'start'));
}

/* g(c) = (c − ĉ)² + |c| voor ĉ = 1.5 (minimum in c = 1) en ĉ = 0.2 (minimum in de knik) */
function knikFiguur() {
  let h = '';
  [[1.5, 1], [0.2, 0]].forEach(([chat, min], p) => {
    const X = c => 80 + p * 240 + c * 62, Y = v => 130 - v * 24, g = c => (c - chat) ** 2 + Math.abs(c);
    const begin = chat > 1 ? -0.45 : -0.9, eind = chat > 1 ? 2.4 : 2;
    h += lasLijn(X(-1), Y(0), X(2.4), Y(0))
      + [0, 1, 2].map(c => lasTekst(X(c), Y(0) + 18, c, 'var(--muted)')).join('')
      + lasKromme(g, begin, eind, X, Y, 'stroke:var(--accent);stroke-width:2.8')
      + '<circle cx="' + X(min) + '" cy="' + Y(g(min)) + '" r="6" style="fill:var(--warm)"/>'
      + lasTekst(X(0.7), 170, 'minimum in c = ' + min, 'var(--warm)');
  });
  return lasSvg(178, 'links ligt het minimum in c = 1, rechts in de knik c = 0', h);
}

/* de oplossing c* als functie van ĉ, met λ = 1 */
function drempelFiguur() {
  const X = c => 190 + c * 80, Y = v => 100 - v * 42;
  const zacht = c => Math.sign(c) * Math.max(Math.abs(c) - 0.5, 0);
  return lasSvg(196, 'LASSO maakt kleine oplossingen exact nul, ridge verkleint ze alleen',
    lasLijn(X(-2), Y(0), X(2), Y(0)) + lasLijn(X(0), Y(-2.1), X(0), Y(2.1))
    + lasKromme(c => c, -2, 2, X, Y, 'stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4')
    + lasKromme(c => c / 2, -2, 2, X, Y, 'stroke:var(--accent);stroke-width:2.8')
    + lasKromme(zacht, -2, 2, X, Y, 'stroke:var(--warm);stroke-width:2.8')
    + lasTekst(X(2) + 10, Y(2) + 4, 'zonder straf', 'var(--muted)', 'start')
    + lasTekst(X(2) + 10, Y(1.5) + 4, 'LASSO', 'var(--warm)', 'start')
    + lasTekst(X(2) + 10, Y(1) + 4, 'ridge', 'var(--accent)', 'start')
    + lasTekst(X(2) + 12, Y(0) + 4, 'ĉ', 'var(--muted)', 'start') + lasTekst(X(0) - 14, Y(2), 'c*', 'var(--muted)'));
}

lessons.push({
  id: 'h7-lasso', title: 'LASSO en regularisatie als beperking',
  lead: 'Hoe krijg je overbodige coëfficiënten exact nul? Met de 1-norm als straf, dat is LASSO. Waarom dat werkt, zie je door regularisatie te schrijven als minimaliseren binnen een bal.',
  build(root) {
    add(root, tex`<div class="prose">
<h2>LASSO-regularisatie of \(L_1\)-regularisatie</h2>
<p>Ridge regression vermindert overfitting, maar doet niet wat je in §7.4 wilde: overbodige coëfficiënten op nul zetten. De kwadratische straf bestraft grote coëfficiënten zwaar en kleine bijna niet. Een coëfficiënt \(0.1\) kost maar \(0.1^2=0.01\). Ze houdt dus alle coëfficiënten klein, maar maakt er zelden een exact nul.</p>
<p>LASSO gebruikt daarom de 1-norm als straf. Dan kost \(0.1\) ook echt \(0.1\).</p>
${straffenFiguur()}
<p>De doelfunctie wordt</p>
$$\begin{aligned}E_{\text{reg},\ell_1}&=\|D(Ac-f)\|_2^2+\lambda\|c\|_1\\&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\sum_{k=0}^n|c_k|.\end{aligned} \tag{7.16}$$
<p>\(|c_k|\) is niet afleidbaar in \(0\). De optimaliteitsvoorwaarden vormen dus geen lineair stelsel meer, en je hebt andere methodes nodig. De demo's hieronder gebruiken coördinaatafdaling: je optimaliseert telkens één coëfficiënt.</p>
<h3>Waarom er nullen ontstaan</h3>
<p>Neem één coëfficiënt en minimaliseer \(g(c)=(c-\hat c)^2+\lambda|c|\), met \(\hat c\gt0\) de oplossing zonder straf.</p>
<ul><li>Voor \(c\gt0\) is \(g'(c)=2(c-\hat c)+\lambda\). Dat is nul in \(c=\hat c-\tfrac\lambda2\), als dat positief is.</li>
<li>Voor \(c\lt0\) is \(g'(c)=2(c-\hat c)-\lambda\lt0\), dus daar daalt \(g\).</li>
<li>Is \(\hat c\le\tfrac\lambda2\), dan daalt \(g\) links van \(0\) en stijgt \(g\) rechts van \(0\). Het minimum ligt in de knik \(c=0\).</li></ul>
<p>Hieronder met \(\lambda=1\). Links is \(\hat c=1.5\), rechts \(\hat c=0.2\).</p>
${knikFiguur()}
<p>Samen is</p>
$$c^*=\max\bigl(\hat c-\tfrac\lambda2,\,0\bigr).$$
<p>LASSO schuift elke coëfficiënt \(\tfrac\lambda2\) naar nul, en wie die grens niet haalt, wordt nul. Ridge, met straf \(\lambda c^2\), geeft \(c^*=\hat c/(1+\lambda)\). Dat verkleint alleen en is nooit nul.</p>
${drempelFiguur()}
<p>Dit geldt ook per coëfficiënt als de kolommen van \(DA\) orthonormaal zijn. Met \(\hat c=(1.5,\ 0.2)\) en \(\lambda=1\) geeft LASSO \((1,\ 0)\) en ridge \((0.75,\ 0.1)\).</p>
<h2>Regularisatie als optimalisatie met beperkingen</h2>
<p>Om te zien hoe LASSO verschilt van Tikhonov, maak je een omweg langs optimalisatieproblemen met ongelijkheidsbeperkingen. Stel dat je een probleem met een beperking hebt van deze vorm.</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.17}$$
$$\text{s.t.}\quad F(c)\le K. \tag{7.18}$$
<p>Hier is s.t. de afkorting van subject to, wat zoveel betekent als onderhevig aan. De tweede lijn is de beperking. De oplossing \(c^*\) minimaliseert de doelfunctie binnen de toegelaten coëfficiënten.</p>
<p>Bekijk eerst de beste benadering \(c^*_{\text{kkb}}\), de oplossing zonder beperking. Die is ook de oplossing met beperking als \(K\) groot genoeg is, namelijk \(K\gt F(c^*_{\text{kkb}})\). Pas als de beste benadering niet meer toegelaten is, speelt de beperking een rol. Ga er daarom van uit dat de beperking een gelijkheid \(F(c)=K\) geworden is. Men zegt dat de beperking actief is. Dan vind je de oplossing door de beperking met een Lagrangevermenigvuldiger aan de doelfunctie toe te voegen. Je lost het probleem zonder beperkingen op.</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\bigl(F(c)-K\bigr). \tag{7.19}$$
<p>Op de constante \(-\lambda K\) na is dat precies het regularisatieprobleem (7.8). Er is wel een belangrijk verschil. In (7.8) ligt \(\lambda\) vast. In (7.17) bepaal je de Lagrangevermenigvuldiger \(\lambda\) bij het oplossen, en hangt hij af van \(K\). De oplossing van (7.8) voor een gekozen \(\lambda\) is dus de oplossing van (7.17) voor een passende \(K\), die volgt uit die \(\lambda\).</p>
<p>Een voorbeeld. Minimaliseer \((c-2)^2\) onder \(c^2\le1\). Zonder beperking is \(c=2\), maar \(2^2=4\gt1\). De beperking is dus actief, en de oplossing is \(c^*=1\). Met Lagrange minimaliseer je \((c-2)^2+\lambda(c^2-1)\). Dat geeft \(c=\tfrac{2}{1+\lambda}\). De voorwaarde \(c=1\) geeft \(\lambda=1\). De beperking \(K=1\) en de keuze \(\lambda=1\) geven dus dezelfde oplossing.</p>
<p>De oplossingen van het regularisatieprobleem en van het probleem met beperking zijn dus dezelfde. Zo krijg je meetkundig inzicht in waarom LASSO vaker coëfficiënten exact nul maakt. Figuur 7.3 van de cursus toont dat, en de demo hieronder tekent het na. Beide figuren tonen een eenheidsbol voor de parameters en niveaukrommen van de kleinste-kwadratendoelfunctie. Links staat ridge regression, rechts LASSO. De parameters \(c\) heten op de figuur \(\theta\).</p>
<p>De niveaukrommen van \(E(c)\) zijn ellipsen rond \(c^*_{\text{kkb}}\). De oplossing is het punt waar de kleinste ellips de bal \(F(c)\le K\) raakt. De bal van ridge is rond. Het raakpunt ligt dus meestal ergens tussen de assen, en alle coëfficiënten zijn verschillend van nul. De bal van LASSO is een ruit met hoeken op de assen. Een ellips raakt die vaak precies in een hoek. Daar zijn alle coëfficiënten op één na nul.</p>
<p>Neem bijvoorbeeld \(\hat c=(1,2)\) met cirkels als niveaukrommen en budget 1. Ridge geeft het punt van de eenheidsschijf in de richting van \(\hat c\), namelijk \((1,2)/\sqrt5\approx(0.447,\ 0.894)\). LASSO met \(|c_1|+|c_2|\le1\) geeft de hoek \((0,1)\). Bij budget 2 geeft LASSO \((0.5,\ 1.5)\), zonder nul. Enkel een klein genoeg budget duwt de oplossing in een hoek.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, schijf of diamant</h2>
<p><b>De vraag.</b> Neem de KK-oplossing \(\hat c=(1,2)\) uit het voorbeeld. Wat is het grootste budget \(t\) waarbij LASSO, met \(\|c\|_1\le t\), nog een coëfficiënt exact nul maakt?</p>
<p><b>Wat je ziet.</b> Links de beperking \(\|c\|_2\le t\) van ridge, rechts \(\|c\|_1\le t\) van LASSO. De rode ellips is de laagste niveaukromme van \(E(c)=(c-\hat c)^TG(c-\hat c)\) die de bal raakt. Het rode punt is de oplossing. De correlatie \(\rho\) staat naast de diagonaal van \(G\) en komt van niet-orthogonale kolommen van \(A\).</p>
<p><b>Probeer dit.</b> Verhoog \(t\) tot de LASSO-oplossing de hoek verlaat. Zet daarna \(\rho\) op \(0.5\) of \(-0.5\) en zoek opnieuw. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const ch = [1, 2], r1 = v => Math.round(v * 10) / 10;
      let rho = 0, t = 0.6;
      const hasZero = (tt, rr) => geoPanel(ch, rr, tt, 'l1').sol.some(v => Math.abs(v) < 1e-9);
      const tMax = rr => { let best = null; for (let s = 2; s <= 30; s++) if (hasZero(s / 10, rr)) best = s / 10; return best; };
      const draw = () => {
        const L2 = geoPanel(ch, rho, t, 'l2'), L1 = geoPanel(ch, rho, t, 'l1');
        const fz = v => (Math.abs(v) < 1e-9 ? '0' : nl(v, 2)), zero = L1.sol.some(v => Math.abs(v) < 1e-9);
        const ok = zero && !hasZero(r1(t + 0.1), rho);
        out.innerHTML = `<div class="split"><div>${L2.svg}<p class="caption">ridge, c* = (${fz(L2.sol[0])}, ${fz(L2.sol[1])})</p></div><div>${L1.svg}<p class="caption">LASSO, c* = (${fz(L1.sol[0])}, ${fz(L1.sol[1])})</p></div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij t = ${nl(t, 1)} ligt de LASSO-oplossing nog in de hoek (${fz(L1.sol[0])}, ${fz(L1.sol[1])}). Bij t = ${nl(r1(t + 0.1), 1)} verlaat ze de hoek.`
            : zero
              ? `Bij t = ${nl(t, 1)} ligt de LASSO-oplossing in een hoek, dus een coëfficiënt is exact 0. Ridge heeft geen nul.`
              : `Bij t = ${nl(t, 1)} heeft de LASSO-oplossing geen nul meer.${L1.sol[0] === ch[0] && L1.sol[1] === ch[1] ? ' Het budget is zo groot dat ĉ zelf binnen de bal ligt.' : ''}`, ok);
      };
      const slT = ui.slider(c, { label: 'budget t', min: 0.2, max: 3, step: 0.1, value: 0.6, fmt: v => nl(v, 1) }, v => { t = v; draw(); });
      ui.slider(c, { label: 'correlatie ρ', min: -0.9, max: 0.9, step: 0.05, value: 0, fmt: v => nl(v, 2) }, v => { rho = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(slT, tMax(rho)));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Met \(\rho=0\) is het grootste budget \(t=1\), zoals in het voorbeeld. Daar raakt de cirkel de diamant in de hoek \((0,1)\). Voor een groter budget verlaat de oplossing de hoek. Ridge geeft voor geen enkel budget een nul, want de schijf heeft geen hoeken. Met correlatie worden de cirkels schuine ellipsen, en het grootste budget verschuift. Ook dan landt LASSO bij een klein budget in een hoek. Dat is de reden waarom LASSO ijle oplossingen geeft.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, het LASSO-pad</h2>
<p><b>De vraag.</b> Neem weer \(\sin(2\pi x)\) in 11 punten, nu met een veelterm van graad 9 in de Legendre-basis. Voor welke \(\lambda\) houdt LASSO maar twee van de tien coëfficiënten over? Welke twee zijn dat?</p>
<p><b>Wat je ziet.</b> Boven de data met de ridge-benadering (blauw) en de LASSO-benadering (rood). Onder de coëfficiënten als functie van \(\lambda\), het pad, links voor LASSO en rechts voor ridge. De stippellijn is de gekozen \(\lambda\).</p>
<p><b>Probeer dit.</b> Verhoog \(\lambda\) en volg hoe de LASSO-coëfficiënten één voor één op nul vallen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let lg = -3, paths = null;
      const D = sinData(0.1, 3), A = design(D.xs, 9, 'leg'), grid = linspace(1, -6, 57).map(v => +v.toFixed(3)), xx = linspace(0, 1, 301);
      const compute = () => { let w = null; const las = grid.map(g => (w = lasso(A, D.fs, 10 ** g, w))); return { las, rid: grid.map(g => ridge(A, D.fs, 10 ** g)) }; };
      const draw = () => {
        paths = paths || compute();
        const cL = lasso(A, D.fs, 10 ** lg, paths.las[grid.reduce((b, g, i) => (Math.abs(g - lg) < Math.abs(grid[b] - lg) ? i : b), 0)]), cR = ridge(A, D.fs, 10 ** lg);
        const yL = evalC(cL, 'leg'), yR = evalC(cR, 'leg'), keep = cL.map((v, k) => (Math.abs(v) > 1e-10 ? k : -1)).filter(k => k >= 0), ok = keep.length === 2;
        const pathPlot = (P, ttl) => ui.plot({ x: [-6, 1], y: [-1.2, 1.2], xlabel: 'log₁₀ λ', ylabel: ttl, height: 175, aria: `pad van de coëfficiënten, ${ttl}`,
          series: Array.from({ length: 10 }, (_, k) => ({ pts: grid.map((g, i) => [g, P[i][k]]), color: pal(k), width: 1.6 })).concat([{ pts: [[lg, -1.2], [lg, 1.2]], color: 'var(--muted)', dash: '2 4' }]) });
        out.innerHTML = ui.plot({ x: [0, 1], y: [-1.6, 1.6], xlabel: 'x', height: 200, aria: 'data met ridge en LASSO',
          series: [{ pts: xx.map(x => [x, truth(x)]), color: 'var(--ink)', dash: '4 3', label: 'sin(2πx)' },
            { pts: D.xs.map((x, i) => [x, D.fs[i]]), color: 'var(--warm)', marker: true, r: 3.5, noLine: true, label: 'training' },
            { pts: xx.map(x => [x, yR(x)]), color: 'var(--accent)', width: 2, label: 'ridge' },
            { pts: xx.map(x => [x, yL(x)]), color: 'var(--hot)', width: 2, label: 'LASSO' }] })
          + `<div class="split"><div>${pathPlot(paths.las, 'cₖ (LASSO)')}</div><div>${pathPlot(paths.rid, 'cₖ (ridge)')}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij log₁₀ λ = ${nl(lg, 2).replace('-', '−')} blijven enkel ${keep.map(k => 'c' + SUB(k)).join(' en ')} over. Ridge houdt alle tien coëfficiënten.`
            : `Bij log₁₀ λ = ${nl(lg, 2).replace('-', '−')} zijn ${keep.length} LASSO-coëfficiënten niet nul${keep.length && keep.length <= 5 ? ', namelijk ' + keep.map(k => 'c' + SUB(k)).join(', ') : ''}. Ridge heeft er 10.`, ok);
      };
      const sl = ui.slider(c, { label: 'log₁₀ λ', min: -6, max: 1, step: 0.125, value: -3, fmt: v => nl(v, 2) }, v => { lg = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 0));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(\log_{10}\lambda\) tussen ongeveer \(-0.4\) en \(0.5\) blijven enkel \(c_1\) en \(c_3\) over. Dat is geen toeval. Op \([0,1]\) is \(\sin(2\pi x)\) oneven rond \(x=\tfrac12\), en daarom zijn enkel de oneven Legendre-veeltermen \(P_1,P_3,P_5,\dots\) echt nodig. LASSO vindt die structuur zelf. Ridge krimpt alle coëfficiënten geleidelijk, maar maakt er geen enkele exact nul. Bij nog grotere \(\lambda\) verdwijnen bij LASSO ook de laatste termen.</p></div>`);
    ui.quiz(root, { q: 'Een KK-coëfficiënt in een orthonormale basis is ĉₖ = 0.3. Bij welke λ wordt hij nul met LASSO (7.16)?',
      opts: ['λ ≥ 0.3', 'λ ≥ 0.6', 'Nooit, hij krimpt enkel', 'λ ≥ 0.15'], correct: 1,
      why: 'Soft-thresholding met τ = λ/2: de coëfficiënt is nul zodra |ĉₖ| ≤ λ/2, dus λ ≥ 0.6. "Nooit" is het antwoord voor ridge.' });
  },
});
