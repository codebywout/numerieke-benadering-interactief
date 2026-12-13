/* =====================================================================
   Hoofdstuk 5 · stap 4: Operaties in B-splinevoorstelling (§5.3.4)
   ===================================================================== */
/* een kubische spline als som van de stukken c_i N_i (gestreept), knooppunten 0, 1, …, 5 */
function lineaireCombinatie() {
  const T = Array.from({ length: 12 }, (_, i) => i - 3), c = [0.6, 1.1, 2.0, 0.7, 1.6, 2.3, 1.2, 0.8];
  const delen = c.map((v, j) => [0, 5, x => v * Nrec(T, j, 4, Math.min(x, 5 - 1e-9)), true]);
  delen.push([0, 5, x => splineVal(T, c, 3, x)]);
  return splineSchets(delen, [0, 1, 2, 3, 4, 5].map(x => [x, 0]), 'een spline als som van B-splines, elk met een eigen coëfficiënt', [], [0, 5, -0.05, 1.85])
    .replace('width="200"', 'width="420"')
    /* de schets is vergroot, dus stippen en lijnen dunner */
    .replace(/r="4"/g, 'r="2.4"').replace(/stroke-width:2\.4/g, 'stroke-width:1.5').replace(/stroke-width:1\.6/g, 'stroke-width:.9');
}

/* kwadratisch voorbeeld, stap 0..3: welke twee punten worden gemengd, en met welke gewichten */
function deboorSchets(stap) {
  const X = x => 40 + (x - 1.5) * 180, Y = y => 190 - (y - 0.6) * 46, as = 218;
  const A = 'var(--warm)', B = 'var(--ok)', N = 'var(--hot)';
  const P = [[1.5, 1], [2.5, 4], [3.5, 2], [2.25, 3.25], [2.75, 3.5], [2.5, 3.375]];
  const naam = ['1', '4', '2', '3.25', '3.5', '3.375'];
  const plek = [[-22, 5], [0, -17], [23, 5], [-24, -4], [24, -6], [30, 18]];
  const meng = [null, [0, 1, 3, 0.75], [1, 2, 4, 0.25], [3, 4, 5, 0.5]][stap]; // [ouder A, ouder B, nieuw, gewicht van B]
  const lijn = (p, q, stijl) => '<line x1="' + X(P[p][0]) + '" y1="' + Y(P[p][1]) + '" x2="' + X(P[q][0]) + '" y2="' + Y(P[q][1]) + '" style="' + stijl + '"/>';
  const dun = 'stroke:var(--muted);stroke-width:1.3;stroke-dasharray:5 4';
  const u = linspace(0, 1, 41);
  const kromme = u.map(v => X(2 + v) + ',' + Y((1 - v) * (1 - v) / 2 * 1 + (0.5 + v - v * v) * 4 + v * v / 2 * 2)).join(' ');
  let g = '<line x1="20" y1="' + as + '" x2="420" y2="' + as + '" style="stroke:var(--line);stroke-width:2"/>'
    + [2, 3].map(t => '<line x1="' + X(t) + '" y1="' + (as - 5) + '" x2="' + X(t) + '" y2="' + (as + 5) + '" style="stroke:var(--muted);stroke-width:2"/><text x="' + X(t) + '" y="' + (as + 19) + '" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + t + '</text>').join('')
    + '<line x1="' + X(2.5) + '" y1="' + as + '" x2="' + X(2.5) + '" y2="' + Y(3.375) + '" style="stroke:' + N + ';stroke-width:1.5;stroke-dasharray:3 4"/>'
    + '<text x="' + X(2.5) + '" y="' + (as + 19) + '" text-anchor="middle" style="fill:' + N + ';font-size:13px;font-weight:700">x = 2.5</text>'
    + lijn(0, 1, dun) + lijn(1, 2, dun) + (stap >= 2 ? lijn(3, 4, dun) : '')
    + '<polyline points="' + kromme + '" style="fill:none;stroke:var(--accent);stroke-width:3.5"/>';
  if (meng) {
    const [p, q] = meng;
    // het lijnstuk waarop gemengd wordt, met een gekleurde ring om zijn twee uiteinden
    g += lijn(p, q, 'stroke:var(--ink);stroke-width:2.5')
      + [[p, A], [q, B]].map(([i, kl]) => '<circle cx="' + X(P[i][0]) + '" cy="' + Y(P[i][1]) + '" r="10" style="fill:none;stroke:' + kl + ';stroke-width:3"/>').join('');
  }
  const zichtbaar = [0, 1, 2, 3, 4, 5].slice(0, [3, 4, 5, 6][stap]);
  zichtbaar.forEach(i => {
    const x = X(P[i][0]), y = Y(P[i][1]), nieuw = meng && i === meng[2], eind = i === 5;
    const kl = nieuw || eind ? N : 'var(--ink)';
    // het nieuwe punt schuift van ouder A naar zijn plaats
    const schuif = nieuw ? '<animateTransform attributeName="transform" type="translate" from="' + (X(P[meng[0]][0]) - x) + ' ' + (Y(P[meng[0]][1]) - y) + '" to="0 0" dur="0.9s" fill="freeze"/>' : '';
    g += '<g>' + schuif + '<circle cx="' + x + '" cy="' + y + '" r="' + (nieuw ? 7 : 5) + '" style="fill:' + kl + '"/>'
      + '<text x="' + (x + plek[i][0]) + '" y="' + (y + plek[i][1]) + '" text-anchor="middle" style="fill:' + kl + ';font-size:14px;font-weight:700">' + naam[i] + '</text></g>';
  });
  return '<svg viewBox="0 0 440 242" style="display:block;width:100%;height:auto;margin:6px 0" role="img" aria-label="Het schema van de Boor, stap ' + stap + '">' + g + '</svg>';
}
/* rechts naast de tekening: α voor deze stap, met het interval waarop x = 2.5 ligt */
function deboorAlfa(stap) {
  const breuk = (b, o) => '<span style="display:inline-block;vertical-align:middle;text-align:center;margin:0 4px"><span style="display:block;padding:0 6px;border-bottom:2px solid currentColor">' + b + '</span><span style="display:block;padding:0 6px">' + o + '</span></span>';
  const vak = inhoud => '<div style="flex:1 1 220px;text-align:center;font-weight:700;font-size:17px">' + inhoud + '</div>';
  if (!stap) return vak('α = ' + breuk('x − links', 'rechts − links'));
  const [l, r, al] = [[1, 3, 0.75], [2, 4, 0.25], [2, 3, 0.5]][stap - 1];
  const px = 20 + al * 200;
  const lijn = (a, b, kl) => '<line x1="' + a + '" y1="30" x2="' + b + '" y2="30" style="stroke:' + kl + ';stroke-width:5"/>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  return vak('<svg viewBox="0 0 240 70" style="display:block;width:100%;max-width:260px;margin:0 auto 8px" role="img" aria-label="x = 2.5 in het interval van ' + l + ' tot ' + r + '">'
    + lijn(20, px, 'var(--hot)') + lijn(px, 220, 'var(--line)')
    + [20, 220].map((x, i) => '<circle cx="' + x + '" cy="30" r="5" style="fill:var(--muted)"/>' + tekst(x, 56, [l, r][i], 'var(--muted)')).join('')
    + '<circle cx="' + px + '" cy="30" r="7" style="fill:var(--hot)"/>' + tekst(px, 14, 'x = 2.5', 'var(--hot)') + '</svg>'
    + 'α = ' + breuk('2.5 − ' + l, r + ' − ' + l) + ' = <span style="color:var(--hot)">' + al + '</span>');
}
/* de gewichten als balk: hoe breder een stuk, hoe zwaarder dat punt weegt */
function deboorBalk(stap) {
  const vak = (w, tekst, kl) => '<span style="flex:' + w + ';border:2px solid ' + kl + ';color:' + kl + ';border-radius:6px;padding:3px 0;text-align:center;white-space:nowrap">' + tekst + '</span>';
  const rij = (kop, inhoud) => '<div style="display:flex;align-items:center;gap:10px;max-width:460px;margin:0 auto 6px;font-weight:700;min-height:34px"><span style="width:64px;color:var(--muted);font-size:13px">' + kop + '</span>' + inhoud + '</div>';
  if (!stap) return rij('start', '<span style="flex:1;text-align:center">3 punten → 2 → 1</span>');
  const [kop, w, a, b, uit] = [['ronde 1', 0.75, 1, 4, '3.25'], ['ronde 1', 0.25, 4, 2, '3.5'], ['ronde 2', 0.5, 3.25, 3.5, '3.375 = s(2.5)']][stap - 1];
  return rij(kop, '<span style="flex:1;display:flex;gap:4px">' + vak(1 - w, (1 - w) + ' · ' + a, 'var(--warm)') + vak(w, w + ' · ' + b, 'var(--ok)') + '</span><span style="color:var(--hot);white-space:nowrap">= ' + uit + '</span>');
}

/* k = 1: de spline is het lijnstuk tussen c_0 (in x = 1) en c_1 (in x = 2) */
function lineairSchets() {
  const punt = (x, y, kleur, t, dx, dy) => '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:' + kleur + '"/>'
    + '<text x="' + (x + dx) + '" y="' + (y + dy) + '" text-anchor="middle" style="fill:currentColor;font-size:13px">' + t + '</text>';
  return '<svg viewBox="0 0 400 150" width="400" role="img" aria-label="het punt halverwege het lijnstuk tussen de twee coëfficiënten" style="display:block;max-width:100%;height:auto;margin:10px 0 16px">'
    + '<path d="M60,120L340,30" style="fill:none;stroke:var(--accent);stroke-width:3"/>'
    + punt(60, 120, 'var(--warm)', '1', -15, 5) + punt(340, 30, 'var(--warm)', '3', 15, 5) + punt(200, 75, 'var(--hot)', '2', 0, -12) + '</svg>';
}

/* boven de kwadratische spline op [2, 3] met haar raaklijn in 2.5, onder de afgeleide (van 3 naar −2) */
function afgeleideVoorbeeld() {
  const X = x => 60 + (x - 2) * 280, boven = y => 120 - (y - 2.5) * 90, onder = y => 210 - y * 22;
  const lijn = (pts, Y, stijl) => '<path d="' + pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('') + '" style="fill:none;' + stijl + '"/>';
  const punt = (x, y, kleur) => '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:' + kleur + '"/>';
  const tekst = (x, y, t) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:currentColor;font-size:13px">' + t + '</text>';
  const spline = linspace(2, 3, 41).map(x => { const u = x - 2; return [x, (1 - u) * (1 - u) / 2 * 1 + (0.5 + u - u * u) * 4 + u * u / 2 * 2]; });
  return '<svg viewBox="0 0 400 275" width="400" role="img" aria-label="de spline met haar raaklijn in 2.5 en daaronder de afgeleide" style="display:block;max-width:100%;height:auto;margin:10px 0 16px">'
    + '<path d="M' + X(2.5) + ',' + boven(3.375) + 'L' + X(2.5) + ',' + onder(0) + '" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4"/>'
    + lijn(spline, boven, 'stroke:var(--accent);stroke-width:3')
    + lijn([[2.2, 3.225], [2.8, 3.525]], boven, 'stroke:var(--hot);stroke-width:2')
    + lijn([[2, 0], [3, 0]], onder, 'stroke:var(--muted);stroke-width:1')
    + lijn([[2, 3], [3, -2]], onder, 'stroke:var(--ok);stroke-width:2.6')
    + punt(X(2.5), boven(3.375), 'var(--hot)') + tekst(X(2.5), boven(3.375) - 13, 'helling 0.5')
    + punt(X(2), onder(3), 'var(--warm)') + tekst(X(2) - 18, onder(3) + 5, '3')
    + punt(X(3), onder(-2), 'var(--warm)') + tekst(X(3) + 20, onder(-2) + 5, '−2')
    + punt(X(2.5), onder(0.5), 'var(--hot)') + tekst(X(2.5) + 20, onder(0.5) - 6, '0.5')
    + tekst(20, boven(3) + 5, 's') + tekst(20, onder(0) + 5, 's′') + '</svg>';
}

lessons.push({
  id: 'h5-deboor', title: 'Evalueren en afleiden met de Boor',
  lead: 'Hoe reken je met een spline in B-splinevorm? Het algoritme van de Boor evalueert hem door herhaald lineair te interpoleren tussen coëfficiënten. De afgeleide is opnieuw een spline, met coëfficiënten uit verschillen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Operaties op splinefuncties in B-splinevoorstelling</h2>
<p>Je kan een spline \(s(x)\) schrijven als een lineaire combinatie van \(n+k\) B-splines.</p>
$$s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x). \tag{5.32}$$
<p>Die voorstelling leent zich goed tot een snelle evaluatie en differentiatie van de spline.</p>
${lineaireCombinatie()}
<h3>Het evalueren van een splinefunctie</h3>
<p>Carl de Boor stelde in 1972 een zeer efficiënt en stabiel algoritme voor om \(s(x)\) te evalueren zonder eerst de B-splines apart uit te rekenen. Het algoritme steunt op de recursie voor genormaliseerde B-splines.</p></div>`);
    add(root, B('stelling', ' 5.3.3: de Boor', tex`<p>Zij \(x\in[t_j,t_{j+1})\). Dan is \(s(x)=c_j^{[k]}\). Hier is \(c_i^{[0]}=c_i\), en \(c_i^{[r]}\) volgt uit</p>
$$\begin{aligned}c_i^{[r]}&=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]}\quad\text{met}\\\alpha_{i,r}&=\frac{x-t_i}{t_{i+k+1-r}-t_i}.\end{aligned} \tag{5.33}$$`));
    add(root, P(tex`<p>Vul (5.27) in in (5.32) en vervang in de tweede som \(i+1\) door \(i\).</p>
$$\begin{aligned}s(x)&=\sum_{i=-k}^{n-1}c_i\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x).\end{aligned}$$
<p>De randtermen \(N_{-k,k}\) en \(N_{n,k}\) vallen weg, want ze zijn nul op \([t_0,t_n)\). Met \(c_i^{[0]}=c_i\) is</p>
$$c_i^{[1]}=\alpha_{i,1}\,c_i^{[0]}+(1-\alpha_{i,1})\,c_{i-1}^{[0]}\quad\text{met}\quad\alpha_{i,1}=\frac{x-t_i}{t_{i+k}-t_i}. \tag{5.34}$$
<p>Op dezelfde manier ga je verder.</p>
$$s(x)=\sum_{i=-(k-r)}^{n-1}c_i^{[r]}N_{i,k+1-r}(x)=\dots=\sum_{i=0}^{n-1}c_i^{[k]}N_{i,1}(x),$$
<p>met \(c_i^{[r]}\) zoals in (5.33). Voor \(x\in[t_j,t_{j+1})\) zijn alle B-splines van orde 1 nul, behalve \(N_{j,1}(x)\), die er 1 is. Dus \(s(x)=c_j^{[k]}\).</p>`));
    add(root, tex`<div class="prose"><p>Je ordent de berekeningen in een tabel. Enkel de \(k+1\) coëfficiënten \(c_{j-k},\dots,c_j\) van de B-splines die in \(x\) niet nul zijn, doen mee.</p>
$$\begin{array}{llllll}c_{j-k}^{[0]}=c_{j-k}\\c_{j-k+1}^{[0]}=c_{j-k+1}&c_{j-k+1}^{[1]}\\c_{j-k+2}^{[0]}=c_{j-k+2}&c_{j-k+2}^{[1]}&c_{j-k+2}^{[2]}\\\ \vdots&\ \vdots&\ \vdots&\ddots\\c_{j-1}^{[0]}=c_{j-1}&c_{j-1}^{[1]}&\cdots&\cdots&c_{j-1}^{[k-1]}\\c_j^{[0]}=c_j&c_j^{[1]}&\cdots&\cdots&c_j^{[k-1]}&c_j^{[k]}=s(x)\end{array}$$
<p>Wil je \(s(x)\) evalueren in het punt \(b\), dan voer je het algoritme uit met \(j=n-1\).</p>
<p>In de tabel is \(0\le\alpha_{i,r}\le1\), want \(t_i\le t_j\le x\lt t_{j+1}\le t_{i+k+1-r}\) voor de betrokken indices. Elke nieuwe waarde is dus een convexe combinatie van de twee waarden links en linksboven. Daarom is het algoritme zo stabiel.</p>
<p><b>Lineair voorbeeld.</b> Voor \(k=1\) is de Boor gewoon lineaire interpolatie. Neem \(t_i=i\), \(c_0=1\), \(c_1=3\) en \(x=1.5\). Er is maar één ronde.</p>
$$s(1.5)=0.5\cdot3+0.5\cdot1=2.$$
${lineairSchets()}
<p><b>Kwadratisch voorbeeld.</b> Neem \(t_i=i\), \(c_0=1\), \(c_1=4\), \(c_2=2\) en \(x=2.5\). Elke ronde neemt gewogen gemiddelden van twee buren.</p>
</div>`);
    {
      const { c, out } = DEMO.fig(root);
      ui.stepper(c, 4, i => { out.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px"><div style="flex:2 1 320px">' + deboorSchets(i) + '</div>' + deboorAlfa(i) + '</div>' + deboorBalk(i); }, { label: 'Stap', speed: 2200 });
    }
    add(root, tex`<div class="prose">
<h3>Het differentiëren van een splinefunctie</h3>
<p>Met de afgeleide van een genormaliseerde B-spline (5.31) vind je ook een formule voor de afgeleiden van een spline in B-splinevoorstelling.</p></div>`);
    add(root, B('stelling', ' 5.3.4', tex`<p>De afgeleide van orde \(r\) van een spline \(s(x)\) is</p>
$$s^{(r)}(x)=\sum_{i=-(k-r)}^{n-1}c_i^{(r)}N_{i,k+1-r}(x), \tag{5.35}$$
<p>met \(c_i^{(0)}=c_i\) en</p>
$$c_i^{(r)}=(k+1-r)\,\frac{c_i^{(r-1)}-c_{i-1}^{(r-1)}}{t_{i+k+1-r}-t_i}. \tag{5.36}$$
<p>Voor \(r=k\) geeft (5.35) de rechterafgeleide.</p>`));
    add(root, P(tex`<p>We bewijzen het geval \(r=1\). Hogere afgeleiden volgen met inductie.</p>
$$\begin{aligned}s'(x)&=\sum_{i=-k}^{n-1}c_i^{(0)}N_{i,k+1}'(x)\\&=\sum_{i=-k}^{n-1}c_i^{(0)}\,k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{(1)}N_{i,k}(x),\end{aligned}$$
<p>waarbij je in de tweede som \(i+1\) door \(i\) vervangt. De coëfficiënt is</p>
$$c_i^{(1)}=k\,\frac{c_i^{(0)}-c_{i-1}^{(0)}}{t_{i+k}-t_i}. \tag{5.37}$$`));
    add(root, tex`<div class="prose"><p>De \(r\)-de afgeleide van een spline van graad \(k\) is dus een spline van graad \(k-r\). Haar coëfficiënten volgen recursief uit (5.36). Wil je de afgeleide in een punt \(x\in[t_j,t_{j+1})\), dan zet je de coëfficiënten van de B-splines die in \(x\) niet nul zijn onder elkaar in een kolom. De berekeningen vormen dan een trapeziumvormige tabel. De laatste kolom geeft de coëfficiënten van de afgeleide.</p>
$$\begin{array}{llllll}c_{j-k}^{(0)}=c_{j-k}\\c_{j-k+1}^{(0)}=c_{j-k+1}&c_{j-k+1}^{(1)}\\c_{j-k+2}^{(0)}=c_{j-k+2}&c_{j-k+2}^{(1)}\\\ \vdots&\ \vdots&\ddots\\c_j^{(0)}=c_j&c_j^{(1)}&\cdots&c_{j-k+r}^{(r)}&\cdots&c_j^{(r)}\end{array}$$
<p>Om de afgeleide te evalueren, vertrek je van de laatste kolom van die tabel en pas je er het schema van de Boor op toe, nu voor graad \(k-r\).</p>
<p>Neem opnieuw de kwadratische spline met \(t_i=i\), \(c_0=1\), \(c_1=4\), \(c_2=2\) en \(x=2.5\). Met (5.37) is \(c_i^{(1)}=2\,\frac{c_i-c_{i-1}}{t_{i+2}-t_i}=c_i-c_{i-1}\), dus \(c_1^{(1)}=3\) en \(c_2^{(1)}=-2\). De Boor voor graad 1 geeft \(\alpha=\frac{2.5-2}{t_3-t_2}=0.5\), en \(s'(2.5)=0.5\cdot(-2)+0.5\cdot3=0.5\).</p>
${afgeleideVoorbeeld()}
</div>`);
    add(root, tex`<div class="prose"><h2>Demo, de Boor stap voor stap</h2>
<p>Elke stap legt nieuwe punten op de lijnstukken tussen de vorige, telkens één punt minder. Het laatste punt is \(s(x)\).</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const t = [0, 0.1, 0.3, 0.5, 0.8, 1], k = 3, T = extend(t, k, 0.1);
      let x = 0.42, stap = 1;
      const cc = [0.2, 1.0, -0.4, 0.8, 1.4, 0.3, -0.6, 0.5];
      const COL = ['var(--warm)', 'var(--ok)', 'var(--ink)', 'var(--hot)'];
      const X = z => 20 + (z + 0.15) * 500, Y = v => 300 - (v + 0.75) * 120;
      const lijn = (pts, stijl) => '<path d="' + pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('') + '" style="fill:none;' + stijl + '"/>';
      const stip = (p, r, kleur) => '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + r + '" style="fill:' + kleur + '"/>';
      /* het de Boor-punt met index i na r stappen ligt boven (r·x + t_{i+1} + … + t_{i+k−r}) / k */
      const abscis = (i, r) => { let v = r * x; for (let q = 1; q <= k - r; q++) v += T[i + q]; return v / k; };
      const spline = linspace(0, 1, 301).map(z => [z, splineVal(T, cc, k, z)]);
      const draw = () => {
        const db = deBoor(T, cc, k, x), J = db.J, start = cc.map((v, j) => [abscis(j, 0), v]);
        let h = '<svg viewBox="0 0 660 320" width="660" role="img" aria-label="de stappen van de Boor op de spline" style="display:block;max-width:100%;height:auto;margin:6px auto">'
          + lijn([[x, -0.72], [x, db.val]], 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4')
          + lijn(start, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4;opacity:.6') + start.map(p => stip(p, 3, 'var(--muted)')).join('')
          + lijn(spline, 'stroke:var(--accent);stroke-width:3.5');
        for (let r = 0; r <= stap; r++) {
          const pts = db.tab[r].map((v, n) => [abscis(J - k + r + n, r), v]), nu = r === stap;
          h += '<g style="opacity:' + (nu ? 1 : 0.4) + '">' + lijn(pts, 'stroke:' + COL[r] + ';stroke-width:' + (nu ? 2.5 : 1.5)) + pts.map(p => stip(p, nu ? 7 : 4, COL[r])).join('') + '</g>';
        }
        h += '<text x="' + X(x) + '" y="316" text-anchor="middle" style="fill:currentColor;font-size:14px">x</text></svg>';
        out.innerHTML = h;
      };
      ui.slider(c, { label: 'x', min: 0, max: 1, step: 0.01, value: x, fmt: v => nl(v, 2) }, v => { x = v; draw(); });
      ui.slider(c, { label: 'stap', min: 0, max: k, step: 1, value: stap, fmt: v => String(v) }, v => { stap = v; draw(); });
      draw();
    }
    ui.quiz(root, { q: 'Hoeveel coëfficiënten heb je nodig om een kubische spline in één punt te evalueren met de Boor?',
      opts: ['3', '4', 'alle n + 3'], correct: 1, why: 'In een punt zijn hoogstens k + 1 = 4 B-splines niet nul, dus enkel c_{j−3}, …, c_j doen mee.' });
  },
});
