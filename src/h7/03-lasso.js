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

lessons.push({
  id: 'h7-lasso', title: 'LASSO en regularisatie als beperking',
  lead: 'Met de 1-norm als straf worden kleine coëfficiënten niet enkel kleiner, maar exact nul. Waarom dat zo is, zie je door regularisatie te herschrijven als een minimalisatie binnen een bal.',
  build(root) {
    add(root, tex`<div class="prose"><h2>LASSO- of \(L_1\)-regularisatie</h2>
<p>Ridge vermijdt overfitting, maar doet niet wat we in het principe beoogden: overbodige coëfficiënten <b>op nul</b> zetten. De kwadratische straf houdt alle coëfficiënten klein; ze bestraft grote coëfficiënten zwaar en kleine nauwelijks (\(0.1^2=0.01\)). Met de 1-norm weegt een kleine coëfficiënt relatief zwaarder door, en dat duwt hem naar nul. De kostfunctie wordt</p>
$$\begin{aligned}E_{\text{reg},\ell_1}&=\|D(Ac-f)\|_2^2+\lambda\|c\|_1\\&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\sum_{k=0}^n|c_k|.\end{aligned} \tag{7.16}$$
<p>Omdat \(|c_k|\) niet afleidbaar is in 0, geeft de optimaliteitsvoorwaarde <b>geen lineair stelsel</b> meer. Je hebt andere optimalisatiemethoden nodig (zie hoofdstuk 11); de demo hieronder gebruikt coördinaatafdaling.</p></div>`);
    add(root, tex`<div class="prose"><h3>Orthonormale kolommen: soft-thresholding</h3>
<p>Als \(A^TWA=I\), dan is met \(\hat c=A^TWf\) (de KK-oplossing) \(\|D(Ac-f)\|^2=\|c-\hat c\|^2+\text{constante}\). Het probleem valt dan uiteen per coëfficiënt:</p>
<ul><li>ridge: \(c_k^*=\dfrac{\hat c_k}{1+\lambda}\), krimpen met een vaste factor;</li>
<li>LASSO: \(c_k^*=\operatorname{sign}(\hat c_k)\max\bigl(|\hat c_k|-\tau,0\bigr)\) met \(\tau=\lambda/2\): <b>soft-thresholding</b>.</li></ul></div>`);
    add(root, P(tex`<p>Minimaliseer \(g(c)=(c-\hat c)^2+\lambda|c|\) voor één coëfficiënt, met \(\hat c>0\) (het andere geval is symmetrisch).</p>
<ul><li>Voor \(c>0\): \(g'(c)=2(c-\hat c)+\lambda=0\) geeft \(c=\hat c-\tfrac\lambda2\). Dat ligt enkel in \(c>0\) als \(\hat c>\tfrac\lambda2\).</li>
<li>Voor \(c\lt0\): \(g'(c)=2(c-\hat c)-\lambda\lt0\), dus \(g\) daalt overal; geen minimum daar.</li>
<li>Is \(\hat c\le\tfrac\lambda2\), dan is \(g'>0\) rechts van 0 en \(g'\lt0\) links: het minimum ligt in de knik \(c=0\).</li></ul>
<p>Samen: \(c^*=\max(\hat c-\tfrac\lambda2,0)\). De knik van \(|c|\) in 0 is precies wat een exacte nul mogelijk maakt; bij \(c^2\) is de afgeleide in 0 nul en ontstaat er geen knik.</p>`));
    add(root, B('voorbeeld', ': soft-thresholding met twee coëfficiënten', tex`<p><b>Gegeven.</b> \(\hat c=(1.5,\ 0.2)\) in een orthonormale basis, drempel \(\tau=\tfrac12\).</p>
<p>\(c_1^*=\operatorname{sign}(1.5)\max(1.5-0.5,0)=1\), \(c_2^*=\operatorname{sign}(0.2)\max(0.2-0.5,0)=0\).</p>
<p>Ridge met dezelfde \(\lambda=2\tau=1\) geeft \(\hat c/2=(0.75,\ 0.1)\): klein, maar niet nul.</p>
<p><b>Besluit.</b> \(c^*=(1,0)^T\): de tweede term valt weg omdat \(|\hat c_2|\le\tau\).</p>`));
    add(root, B('voorbeeld', ': soft-thresholding met drie coëfficiënten', tex`<p><b>Gegeven.</b> \(\hat c=(2,\ 0.5,\ -1.2)^T\), drempel \(\tau=0.6\).</p>
<p>\(c_1^*=\max(2-0.6,0)=1.4\); \(c_2^*=\max(0.5-0.6,0)=0\); \(c_3^*=-\max(1.2-0.6,0)=-0.6\).</p>
<p><b>Besluit.</b> \(c^*=(1.4,\ 0,\ -0.6)^T\). Elke coëfficiënt schuift \(0.6\) naar nul, en wie die grens niet haalt, wordt nul. Ridge zou alle drie verschillend van nul houden.</p>`));

    add(root, tex`<div class="prose"><h2>Regularisatie als optimalisatie met beperkingen</h2>
<p>Om te zien waarom LASSO nullen maakt en ridge niet, bekijken we het probleem</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.17}$$
$$\text{s.t.}\quad F(c)\le K. \tag{7.18}$$
<p>("s.t.": <i>subject to</i>, onderhevig aan.) Is \(K>F(c^*_{\text{kkb}})\), met \(c^*_{\text{kkb}}\) de gewone KK-oplossing, dan speelt de beperking geen rol. Anders ligt de oplossing op de rand, \(F(c)=K\): de beperking is <b>actief</b>. Met een Lagrangevermenigvuldiger \(\lambda\) los je dan op</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\bigl(F(c)-K\bigr), \tag{7.19}$$
<p>op de constante \(-\lambda K\) na precies het regularisatieprobleem (7.8). Het verschil: in (7.8) kies je \(\lambda\) zelf, in (7.17) volgt \(\lambda\) uit \(K\). Elke \(\lambda\) hoort bij een passende \(K\), en dan zijn de oplossingen dezelfde.</p>
<p>Meetkundig: de niveaukrommen van \(E(c)\) zijn ellipsen rond \(c^*_{\text{kkb}}\). De oplossing is het punt waar de kleinste ellips de bal \(F(c)\le K\) raakt. De \(\ell_2\)-bal is rond, dus het raakpunt ligt meestal ergens in een kwadrant: alle coëfficiënten zijn verschillend van nul. De \(\ell_1\)-bal is een <b>diamant met hoeken op de assen</b>, en een ellips raakt vaak precies in zo'n hoek: daar zijn alle coëfficiënten op één na nul.</p></div>`);
    add(root, B('voorbeeld', ': beperking versus gekozen λ', tex`<p><b>Gegeven.</b> Minimaliseer \((c-2)^2\) onder \(c^2\le K\), met \(K=1\).</p>
<h4>1. Beperking</h4>
<p>Zonder beperking is \(c_{\text{kkb}}=2\), maar \(2^2=4>1\): de beperking is actief, \(c^*\in\{-1,1\}\). Het dichtst bij 2 is \(c^*=1\).</p>
<h4>2. Lagrange</h4>
<p>\((c-2)^2+\lambda(c^2-1)\): \(2(c-2)+2\lambda c=0\) geeft \(c=\dfrac2{1+\lambda}\). Eisen \(c=1\) geeft \(\lambda=1\).</p>
<p><b>Besluit.</b> \(K=1\) en \(\lambda=1\) geven dezelfde \(c^*=1\): \(K\) en \(\lambda\) parametriseren dezelfde familie oplossingen.</p>`));
    add(root, B('voorbeeld', ': waarom LASSO de assen raakt', tex`<p><b>Gegeven.</b> In \(\mathbb R^2\): \(\hat c=(1,2)^T\), niveaukrommen \(\|c-\hat c\|_2^2\) (cirkels rond \(\hat c\)), budget 1.</p>
<h4>1. Ridge, ‖c‖₂ ≤ 1</h4>
<p>Het dichtste punt van de eenheidsschijf ligt op de rechte naar \(\hat c\): \(c^*=\hat c/\|\hat c\|=(1,2)/\sqrt5\) \(\approx(0.447,\ 0.894)\). Beide componenten verschillend van nul.</p>
<h4>2. LASSO, ‖c‖₁ ≤ 1</h4>
<p>Soft-thresholding met \(\tau\) zodat \(|c_1|+|c_2|=1\): met \(\tau=1\) is \(c^*=(\max(1-1,0),\ 2-1)=(0,1)\). De cirkel raakt de diamant in de <b>hoek</b> \((0,1)\).</p>
<h4>3. Groter budget</h4>
<p>Bij \(\|c\|_1\le2\) is \(\tau=\tfrac12\) en \(c^*=(0.5,\ 1.5)\): geen nul meer. Alleen bij een voldoende klein budget (hier \(\le1\)) landt de oplossing in een hoek.</p>
<p><b>Besluit.</b> De hoeken van de \(\ell_1\)-bal verklaren de ijle oplossingen; de ronde \(\ell_2\)-bal heeft geen hoeken.</p>`));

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
  kern: [
    tex`LASSO (7.16): straf \(\lambda\|c\|_1\); geen lineair stelsel meer, wel ijle oplossingen (exacte nullen).`,
    tex`Orthonormale basis: ridge \(c_k=\hat c_k/(1+\lambda)\); LASSO soft-thresholding \(\operatorname{sign}(\hat c_k)\max(|\hat c_k|-\tfrac\lambda2,0)\).`,
    tex`Regularisatie \(\Leftrightarrow\) minimaliseren onder \(F(c)\le K\) (7.17)–(7.19); \(\lambda\) is de Lagrangevermenigvuldiger.`,
    tex`De \(\ell_1\)-bal heeft hoeken op de assen; de niveauellips raakt daar vaak, dus coëfficiënten worden nul.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Pas soft-thresholding toe met \(\tau=1\) op \(\hat c=(3,\ -0.5,\ 1.2,\ -2)\). Vergelijk met ridge met \(\lambda=2\tau\).</p>`,
      a: tex`<p>LASSO: \((2,\ 0,\ 0.2,\ -1)\). Ridge met \(\lambda=2\): \(\hat c/3=(1,\ -0.167,\ 0.4,\ -0.667)\), geen nullen.</p>` },
    { t: 'reken', q: tex`<p>Minimaliseer \((c-3)^2\) onder \(c^2\le4\). Welke \(\lambda\) hoort erbij in de vorm \((c-3)^2+\lambda c^2\)?</p>`,
      a: tex`<p>Actief: \(c^*=2\). \(c=\dfrac3{1+\lambda}=2\) geeft \(\lambda=\tfrac12\).</p>` },
    { t: 'reken', q: tex`<p>\(\hat c=(2,\ 0.5)\), niveaukrommen cirkels. Bereken de oplossing onder \(\|c\|_1\le1\) en onder \(\|c\|_2\le1\).</p>`,
      a: tex`<p>\(\ell_1\): zoek \(\tau\) met \((2-\tau)_++(0.5-\tau)_+=1\). Met \(\tau\ge0.5\): \(2-\tau=1\), \(\tau=1\), dus \(c^*=(1,0)\). \(\ell_2\): \(\hat c/\|\hat c\|=(2,0.5)/\sqrt{4.25}\) \(\approx(0.970,\ 0.243)\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom geeft de straf \(\lambda c^2\) nooit een exacte nul (als \(\hat c\ne0\)), en \(\lambda|c|\) wel?</p>`,
      a: tex`<p>Bij \(c^2\) is de afgeleide van de straf in 0 nul: een klein beetje van nul af kost bijna niets, terwijl het de fout wel verkleint, dus het optimum ligt nooit in 0. Bij \(|c|\) kost elke stap van 0 af meteen \(\lambda\) per eenheid; is de winst in de fout kleiner dan dat (\(|\hat c|\le\lambda/2\)), dan blijft \(c=0\) optimaal.</p>` },
    { t: 'examen', q: tex`<p>Leg met de formulering als optimalisatie met beperkingen uit waarom LASSO coëfficiënten exact nul maakt en ridge niet. Gebruik een tekening in twee dimensies.</p>`,
      a: tex`<p>\(\min E(c)+\lambda F(c)\) is (voor een passende \(K\)) gelijk aan \(\min E(c)\) onder \(F(c)\le K\), via Lagrange (7.19). De oplossing is het raakpunt van de laagste niveauellips van \(E\) (rond de KK-oplossing) met de bal \(F\le K\). Voor ridge is die bal een schijf zonder hoeken: het raakpunt ligt generiek niet op een as. Voor LASSO is het een diamant met hoeken op de assen, die naar buiten steken; een ellips raakt vaak eerst zo'n hoek, waar een coëfficiënt nul is. Bij kleiner budget gebeurt dat vaker.</p>` },
  ],
});
