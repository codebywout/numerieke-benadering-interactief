/* =====================================================================
   Hoofdstuk 6 · stap 4: Benadering in twee dimensies (§6.3)
   ===================================================================== */
/* Figuur 6.2: rechthoekig rooster in het (x, y)-vlak, schuin bekeken (x naar voren, y naar rechts, z omhoog) */
function h6RoosterFiguur() {
  const X = (t, v) => 170 + v - 0.9 * t,
    Y = (t) => 110 + 0.7 * t,
    rij = [22, 44, 68, 92, 122, 146],
    kol = [35, 75, 115, 155, 210, 250];
  const lijn = (t1, v1, t2, v2, stijl) => h6Lijn(X(t1, v1), Y(t1), X(t2, v2), Y(t2), stijl);
  const pijl = (x, y, dx, dy) => {
    const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    return '<polygon points="' + x + ',' + y + ' ' + (x - 9 * ux - 4 * uy) + ',' + (y - 9 * uy + 4 * ux) + ' ' + (x - 9 * ux + 4 * uy) + ',' + (y - 9 * uy - 4 * ux) + '" style="fill:var(--muted)"/>';
  };
  const as = 'stroke:var(--muted);stroke-width:1.5';
  let h = lijn(0, 0, 175, 0, as) + lijn(0, 0, 0, 280, as) + h6Lijn(X(0, 0), Y(0), X(0, 0), 14, as)
    + pijl(X(175, 0), Y(175), -0.9, 0.7) + pijl(X(0, 280), Y(0), 1, 0) + pijl(X(0, 0), 14, 0, -1);
  rij.forEach((t) => (h += lijn(t, 0, t, 265, 'stroke:var(--line);stroke-width:1.5')));
  kol.forEach((v) => (h += lijn(0, v, 160, v, 'stroke:var(--line);stroke-width:1.5')));
  rij.forEach((t) => kol.forEach((v) => (h += h6Stip(X(t, v), Y(t), 3.5, 'var(--accent)'))));
  [[0, 'x₁'], [1, 'x₂'], [4, 'x<tspan dy="4" style="font-size:9px">M−1</tspan>'], [5, 'x<tspan dy="4" style="font-size:9px">M</tspan>']].forEach(([i, n]) => (h += h6Tekst(X(rij[i], 0) - 9, Y(rij[i]) + 4, n, 'currentColor', 'end')));
  [[0, 'y₁'], [1, 'y₂'], [4, 'y<tspan dy="4" style="font-size:9px">N−1</tspan>'], [5, 'y<tspan dy="4" style="font-size:9px">N</tspan>']].forEach(([j, n]) => (h += h6Tekst(X(0, kol[j]), Y(0) - 9, n, 'currentColor')));
  h += h6Tekst(X(175, 0) - 4, Y(175) + 16, 'x', 'var(--muted)') + h6Tekst(X(0, 280) + 12, Y(0) + 4, 'y', 'var(--muted)') + h6Tekst(X(0, 0) + 12, 22, 'z', 'var(--muted)');
  return h6Svg(252, 'regelmatig rechthoekig puntenrooster in het (x, y)-vlak met M waarden x en N waarden y', h);
}

/* Figuur 6.3: de discrete orthogonale veeltermen phi_{k,5}(x, y) = p_k(x) p_5(y) als draadoppervlakken */
function h6PhiFiguur() {
  const pts = linspace(-1, 1, 21), F = forsythe(pts, pts.map(() => 1), 5);
  /* p_k in een willekeurig punt via de drietermsrecursie, geschaald tot maximum 1 */
  const p = (k, x) => {
    let vorige = 0, v = 1;
    for (let i = 1; i <= k; i++) [vorige, v] = [v, (x - F.alpha[i]) * v - (i >= 2 ? F.beta[i] * vorige : 0)];
    return v / Math.max(...F.P[k].map(Math.abs));
  };
  const g = linspace(-1, 1, 25);
  let h = '';
  for (let k = 0; k <= 5; k++) {
    const x0 = 240 * (k % 2) + 108, y0 = 190 * Math.floor(k / 2) + 164;
    const P = (x, y) => [x0 + (x + 1) * 62 - (y + 1) * 48, y0 - (x + 1) * 18 - (y + 1) * 24, p(k, x) * p(5, y) * 34];
    const punt = (x, y) => { const [sx, sy, z] = P(x, y); return sx.toFixed(1) + ',' + (sy - 34 - z).toFixed(1); };
    /* van achter naar voor tekenen, zodat het voorste deel het achterste bedekt */
    const vakken = [];
    for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) vakken.push([i, j, 18 * g[i] + 24 * g[j]]);
    vakken.sort((a, b) => b[2] - a[2]).forEach(([i, j]) => {
      h += '<polygon points="' + [punt(g[i], g[j]), punt(g[i + 1], g[j]), punt(g[i + 1], g[j + 1]), punt(g[i], g[j + 1])].join(' ')
        + '" style="fill:var(--surface);stroke:var(--accent);stroke-width:0.6"/>';
    });
    const [vx, vy] = P(-1, -1), [rx, ry] = P(1, -1), [lx, ly] = P(-1, 1);
    h += h6Lijn(vx, vy + 6, rx, ry + 6, 'stroke:var(--muted);stroke-width:1') + h6Lijn(vx, vy + 6, lx, ly + 6, 'stroke:var(--muted);stroke-width:1')
      + h6Tekst((vx + rx) / 2 + 6, (vy + ry) / 2 + 22, 'x', 'var(--muted)') + h6Tekst((vx + lx) / 2 - 6, (vy + ly) / 2 + 22, 'y', 'var(--muted)');
  }
  return h6Svg(576, 'zes discrete orthogonale veeltermen in twee veranderlijken, met steeds meer golven in de x-richting', h);
}

lessons.push({
  id: 'h6-tweedim', title: 'Oppervlakken benaderen',
  lead: 'Hoe benader je een oppervlak door meetwaarden op een rooster? Met een rechthoekig rooster en een separabel gewicht is het een herhaalde eendimensionale benadering. Je fit eerst langs de rijen en dan langs de kolommen.',
  build(root) {
    add(root, tex`<div class="prose">
<h2>Het benaderingsprobleem</h2>
<p>We beperken ons tot het tweedimensionale probleem, dus tot het benaderen van oppervlakken. We bekijken bovendien enkel het eenvoudigste geval. De functiewaarden zijn gegeven op een regelmatig rechthoekig rooster. Dat rooster bestaat uit punten \((x_i,y_j)\) met \(i=1,\ldots,M\) en \(j=1,\ldots,N\). Ze liggen op de snijpunten van rechten evenwijdig met de assen.</p>
${h6RoosterFiguur()}
<p>In de roosterpunten zijn functiewaarden \(f_{i,j}\) of \(f(x_i,y_j)\) gegeven. Je zoekt een veeltermbenadering in \(x\) en \(y\),</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^nc_{k,l}\,x^ky^l, \tag{6.29}$$
<p>volgens het discrete kleinste-kwadratencriterium. Je maakt dus</p>
$$\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\bigl(f_{i,j}-z(x_i,y_j)\bigr)^2 \tag{6.30}$$
<p>minimaal. Neem voor de eenvoud aan dat je de gewichten kan schrijven als \(w_{i,j}=w_i^{(1)}w_j^{(2)}\). Zo een gewichtsfunctie heet separabel. Bij continue benadering in meer dimensies zou een separabele gewichtsfunctie de vorm \(w(x,y)=w^{(1)}(x)\,w^{(2)}(y)\) hebben.</p></div>`);
    add(root, tex`<div class="prose">
<p>Dit probleem verschilt in wezen niet van het eendimensionale. Stel dat basisveeltermen \(\varphi_{k,l}(x,y)\), met \(k=0,\ldots,m\) en \(l=0,\ldots,n\), de ruimte van veeltermen van graad \(m\) in \(x\) en \(n\) in \(y\) opspannen. Je kan bijvoorbeeld \(\varphi_{k,l}(x,y)=x^ky^l\) nemen. Zet de coëfficiënten in één vector met \((n+1)(m+1)\) componenten.</p>
$$c=(c_{0,0},\ldots,c_{0,n},c_{1,0},\ldots,c_{1,n},\ldots,c_{m,0},\ldots,c_{m,n}).$$
<p>Het normaalstelsel \(Gc=b\) heeft dan \((n+1)(m+1)\) vergelijkingen en onbekenden, met</p>
$$\begin{aligned}G_{u(n+1)+v+1,\,k(n+1)+l+1}&=(\varphi_{k,l},\varphi_{u,v})\\&=\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j),\end{aligned} \tag{6.31}$$
$$b_{u(n+1)+v+1}=(f,\varphi_{u,v})=\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,f_{i,j}\,\varphi_{u,v}(x_i,y_j). \tag{6.32}$$
<p>De index \(k(n+1)+l+1\) is gewoon de plaats van \(c_{k,l}\) in de vector \(c\). Met de klassieke basis \(x^ky^l\) is dit normaalstelsel opnieuw bijzonder slecht geconditioneerd. Daarom wil je veeltermen die orthogonaal zijn voor de som over alle punten. Dan is de matrix van het normaalstelsel bovendien diagonaal.</p>
<h2>Gebruik van orthogonale veeltermen in twee veranderlijken</h2>
<p>De gezochte orthogonale veeltermen moeten voldoen aan</p>
$$\begin{aligned}&\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j)=0,\\&\quad\text{tenzij}\ k=u\ \text{en}\ l=v.\end{aligned} \tag{6.33}$$
<p>Het product van orthogonale veeltermen in elk van de twee veranderlijken is zo een veelterm. Neem namelijk</p>
$$\varphi_{k,l}(x,y)=p_k(x)\,q_l(y), \tag{6.34}$$
<p>van graad \(k\) in \(x\) en graad \(l\) in \(y\), waarbij de factoren voldoen aan</p>
$$\begin{aligned}&\sum_{i=1}^Mw_i^{(1)}p_k(x_i)p_u(x_i)=0\ \ \text{als}\ k\ne u\quad\text{en}\\&\sum_{j=1}^Nw_j^{(2)}q_l(y_j)q_v(y_j)=0\ \ \text{als}\ l\ne v.\end{aligned}$$
<p>Omdat het gewicht separabel is, valt de dubbele som uiteen in een product.</p>
$$\begin{aligned}&\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j)\\&\quad=\Bigl(\sum_{i=1}^Mw_i^{(1)}p_k(x_i)p_u(x_i)\Bigr)\cdot\Bigl(\sum_{j=1}^Nw_j^{(2)}q_l(y_j)q_v(y_j)\Bigr).\end{aligned}$$
<p>Dat werkt omdat het rooster rechthoekig is. De som loopt over alle paren \((i,j)\), dus \(i\) en \(j\) lopen onafhankelijk. Is \(k\ne u\), dan is de eerste factor nul. Is \(l\ne v\), dan is de tweede factor nul. Het product is dus nul, tenzij \(k=u\) en \(l=v\).</p>
<p>Hieronder staan de veeltermen \(\varphi_{k,5}(x,y)\) voor \(k=0,1,\ldots,5\), van linksboven tot rechtsonder, op het vierkant \([-1,1]^2\).</p>
${h6PhiFiguur()}</div>`);
    add(root, tex`<div class="prose">
<p>Door die bijzondere vorm is benaderen op een rechthoekig rooster veel eenvoudiger dan op een willekeurig stel punten. Je schrijft de benadering als</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^na_{k,l}\,p_k(x)\,q_l(y). \tag{6.35}$$
<p>Het normaalstelsel is diagonaal. Elke coëfficiënt is dus \((f,\varphi_{k,l})/(\varphi_{k,l},\varphi_{k,l})\). Uitgeschreven is dat</p>
$$\begin{aligned}a_{k,l}&=\frac{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}p_k(x_i)^2q_l(y_j)^2}\\&=\frac{\sum_{i=1}^M\sum_{j=1}^Nw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\|p_k\|^2\,\|q_l\|^2}.\end{aligned} \tag{6.36}$$
<p>De noemer splitst weer in een product, net zoals hierboven. De veeltermen \(p_k(x)\) en \(q_l(y)\) vind je met de methode van Forsythe.</p>
<h2>Herhaalde eendimensionale benadering</h2>
<p>Met (6.36) bereken je \((m+1)(n+1)\) dubbele sommen van \(MN\) getallen. Die kost kan sterk omlaag. Haal de som over \(i\) naar binnen. Dan kan je (6.36) schrijven als</p>
$$a_{k,l}=\sum_{j=1}^Nw_j^{(2)}\left(\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}\right)\frac{q_l(y_j)}{\|q_l\|^2} \tag{6.37}$$
$$=\frac{\sum_{j=1}^Nw_j^{(2)}b_{k,j}\,q_l(y_j)}{\|q_l\|^2}\quad\text{met}\quad b_{k,j}=\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}. \tag{6.38}$$
<p>De berekening wordt zo een proces in twee stappen. Eerst bereken je voor elke \(j\) de benadering voor de \(M\) punten \((x_1,y_j),(x_2,y_j),\ldots,(x_M,y_j)\). Je bepaalt dus de kleinste-kwadratenbenadering van een doorsnede van het oppervlak met een vlak loodrecht op de \(y\)-as. Dat geeft \(N\) benaderingen van de vorm</p>
$$g_j(x)=\sum_{k=0}^mb_{k,j}\,p_k(x)\quad\text{met}\quad b_{k,j}=\frac{\sum_{i=1}^Mw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k(x)\|^2}.$$
<p>Daarna zet je de \(N\) coëfficiënten \(b_{k,1},b_{k,2},\ldots,b_{k,N}\) op een rij. Zo heb je \(m+1\) rijen. Je mag ze zien als rijen functiewaarden in de punten \(y_1,y_2,\ldots,y_N\). Elke rij benader je met een veelterm \(h_k(y)\) van graad \(n\).</p>
$$h_k(y)=\sum_{l=0}^na_{k,l}\,q_l(y)\quad\text{met}\quad a_{k,l}=\frac{\sum_{j=1}^Nw_j^{(2)}b_{k,j}\,q_l(y_j)}{\|q_l\|^2}.$$
<p>Die werkwijze is een herhaalde eendimensionale benadering.</p>
<ul><li>Eerst bereken je \(N\) kleinste-kwadratenbenaderingen van graad \(m\) voor discrete functies van lengte \(M\), langs lijnen evenwijdig met de \(x\)-as.</li>
<li>Daarna bereken je \(m+1\) kleinste-kwadratenbenaderingen van graad \(n\) voor discrete functies van lengte \(N\), langs lijnen evenwijdig met de \(y\)-as.</li></ul>
<p>Je hoeft dus geen volledig nieuw programma te schrijven als je het algoritme van Forsythe al hebt. Je past het twee keer na elkaar toe, eerst voor alle \(b_{k,j}\) en dan voor de \(a_{k,l}\). Figuur 6.4 van de cursus toont de gegevensstructuren. De tabel \(f_{i,j}\) is \(M\times N\). De tabel \(b_{k,j}\) is \((m+1)\times N\). De tabel \(a_{k,l}\) is \((m+1)\times(n+1)\). Je spaart nog meer werk door de discrete orthogonale veeltermen maar één keer te berekenen. In elke rij en in elke kolom liggen immers dezelfde punten.</p>
<p><b>Een klein voorbeeld.</b> Neem \(x_i,y_j\in\{0,1\}\), alle gewichten 1, \(m=n=1\) en deze waarden.</p>
$$\begin{array}{c|cc}f_{i,j}&y=0&y=1\\\hline x=0&1&2\\x=1&3&4\end{array}$$
<p>Forsythe geeft \(p_0=1\) en \(p_1=x-\tfrac12\), met \(\|p_0\|^2=2\) en \(\|p_1\|^2=\tfrac12\). In \(y\) liggen dezelfde punten, dus \(q_0=1\) en \(q_1=y-\tfrac12\).</p>
<p><b>Stap 1, langs \(x\).</b> Benader elke kolom van de tabel door \(b_0p_0+b_1p_1\). Een rechte door twee punten geeft het gemiddelde en de helling.</p>
<ul><li>\(y=0\), waarden \((1,3)\): \(b_{0,0}=2\) en \(b_{1,0}=2\).</li>
<li>\(y=1\), waarden \((2,4)\): \(b_{0,1}=3\) en \(b_{1,1}=2\).</li></ul>
<p><b>Stap 2, langs \(y\).</b> Benader nu elke rij \(b_{k,j}\) op dezelfde manier.</p>
<ul><li>\(k=0\), waarden \((2,3)\): \(a_{0,0}=\tfrac52\) en \(a_{0,1}=1\).</li>
<li>\(k=1\), waarden \((2,2)\): \(a_{1,0}=2\) en \(a_{1,1}=0\).</li></ul>
<p><b>Resultaat.</b></p>
$$z(x,y)=\tfrac52+2\bigl(x-\tfrac12\bigr)+\bigl(y-\tfrac12\bigr)=1+2x+y.$$
<p>Die \(z\) gaat door alle vier de waarden. Rechtstreeks met (6.36) vind je dezelfde coëfficiënten.</p>
<h3>Evalueren met Smith</h3>
<p>Ook het evalueren van (6.35) kan efficiënt met herhaalde eendimensionale evaluatie. De cursus vraagt om zelf na te gaan hoe dat gaat met het rekenschema van Smith (4.29). Schrijf (6.35) als</p>
$$z(x,y)=\sum_{k=0}^mh_k(y)\,p_k(x)\quad\text{met}\quad h_k(y)=\sum_{l=0}^na_{k,l}\,q_l(y).$$
<p>Voor een gegeven punt \((x,y)\) ga je dan zo te werk.</p>
<ol><li>Voor elke \(k=0,\ldots,m\) bereken je het getal \(h_k(y)\) met Smith in de veranderlijke \(y\). Je gebruikt de coëfficiënten \(a_{k,0},\ldots,a_{k,n}\) en de recursieparameters van de \(q_l\). Dat zijn \(m+1\) eendimensionale evaluaties.</li>
<li>Daarna bereken je \(z(x,y)\) met Smith in de veranderlijke \(x\). De coëfficiënten zijn nu de getallen \(h_0(y),\ldots,h_m(y)\), en je gebruikt de recursieparameters van de \(p_k\).</li></ol>
<p>Je hebt dus \(m+2\) keer het eendimensionale schema nodig, en nooit de monomiale vorm van \(z\). Ook de uitbreiding naar meer dimensies ligt voor de hand. Figuur 6.5 van de cursus geeft een voorbeeld. Links staan de invoergegevens, \(41\times41\) datapunten. In het midden staat een benaderend oppervlak van graad 7 in \(x\) en \(y\), dus \(8\times8\) coëfficiënten. Rechts staat het residu van de benadering. De demo hieronder doet hetzelfde.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, een oppervlak benaderen met herhaalde 1D-fits</h2>
<p><b>De vraag.</b> Je hebt \(41\times41\) meetwaarden op \([-1,1]^2\) met ruis \(\sigma=0.05\), en benadert ze met herhaalde Forsythe van graad \(m\) in \(x\) en in \(y\). Welke graad is de kleinste die volstaat?</p>
<p><b>Wat je ziet.</b> Boven de data, de benadering en het residu (data min benadering). Rood is positief, blauw is negatief. Onder staat voor elke graad de rms van het residu, met de stippellijn op het ruisniveau \(\sigma\).</p>
<p><b>Probeer dit.</b> De graad loopt vanzelf op. Stop met de schuifregelaar bij de eerste graad waar het residu enkel nog uit losse ruis bestaat en de balk de stippellijn niet meer duidelijk overtreft.</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const M = 41, xs = linspace(-1, 1, M), F0 = (x, y) => Math.exp(-2 * (x * x + y * y)) * Math.cos(3 * x) + 0.3 * y + 0.2 * x * y;
      const r = rng(5), Fd = xs.map(x => xs.map(y => F0(x, y) + 0.05 * gauss(r)));
      const heat = (Z, mx, title) => {
        const S = 3;
        let s = `<div><p class="caption">${title}</p><svg class="plot" viewBox="0 0 ${M * S} ${M * S}" style="max-width:150px" role="img" aria-label="${title}">`;
        for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
          const v = Math.max(-1, Math.min(1, Z[i][j] / mx)), h = v >= 0 ? 8 : 215, l = 96 - 50 * Math.abs(v);
          s += `<rect x="${i * S}" y="${(M - 1 - j) * S}" width="${S + 0.3}" height="${S + 0.3}" style="fill:hsl(${h},70%,${l}%)"/>`;
        }
        return s + '</svg></div>';
      };
      const fitDeg = deg => {
        const Fx = forsythe(xs, xs.map(() => 1), deg), bkj = [];
        for (let k = 0; k <= deg; k++) { bkj.push([]); for (let j = 0; j < M; j++) { let s = 0; for (let i = 0; i < M; i++) s += Fd[i][j] * Fx.P[k][i]; bkj[k].push(s / Fx.nrm[k]); } }
        const akl = bkj.map(row => { const a = []; for (let l = 0; l <= deg; l++) { let s = 0; for (let j = 0; j < M; j++) s += row[j] * Fx.P[l][j]; a.push(s / Fx.nrm[l]); } return a; });
        const Z = xs.map((_, i) => xs.map((_, j) => { let s = 0; for (let k = 0; k <= deg; k++) for (let l = 0; l <= deg; l++) s += akl[k][l] * Fx.P[k][i] * Fx.P[l][j]; return s; }));
        const R = Fd.map((row, i) => row.map((v, j) => v - Z[i][j]));
        return { Z, R, rms: Math.sqrt(R.flat().reduce((s, v) => s + v * v, 0) / (M * M)) };
      };
      const fits = Array.from({ length: 15 }, (_, d) => fitDeg(d));
      const mx = Math.max(...Fd.flat().map(Math.abs));
      /* rms per graad als balken, met het ruisniveau als stippellijn */
      const balken = deg => {
        const X = d => 40 + d * 28, Y = v => 100 - v / fits[0].rms * 90;
        let h = '';
        fits.forEach((f, d) => {
          h += `<rect x="${X(d)}" y="${Y(f.rms)}" width="20" height="${100 - Y(f.rms)}" rx="3" style="fill:${d === deg ? 'var(--warm)' : 'var(--accent)'}" fill-opacity="${d === deg ? 1 : 0.4}"/>`
            + h6Tekst(X(d) + 10, 116, d, d === deg ? 'var(--warm)' : 'var(--muted)');
        });
        h += h6Lijn(36, Y(0.05), 458, Y(0.05), 'stroke:var(--ink);stroke-width:1.2;stroke-dasharray:4 4') + h6Tekst(468, Y(0.05) + 4, 'σ', 'var(--ink)');
        return h6Svg(122, `rms van het residu voor graad 0 tot 14, huidige graad ${deg}`, h);
      };
      const draw = deg => {
        const { Z, R, rms } = fits[deg], ok = deg === 6;
        const rmx = Math.max(...R.flat().map(Math.abs));
        out.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${heat(Fd, mx, 'data f')}${heat(Z, mx, `benadering, graad ${deg}`)}${heat(R, rmx, `residu (schaal ±${nl(rmx, 2)})`)}</div>`
          + balken(deg)
          + DEMO.note(`Graad ${deg}: rms ${nl(rms, 3)} met ${(deg + 1) ** 2} coëfficiënten. ` + (deg < 6 ? 'Er zit nog structuur in het residu.' : deg === 6 ? `Het residu is ruis: dit volstaat om ${M * M} getallen samen te vatten.` : 'Een hogere graad volgt enkel nog de ruis.'), ok);
      };
      const sl = ui.slider(c, { label: 'graad m = n', min: 0, max: 14, step: 1, value: 0 }, draw);
      const inp = sl.querySelector('input');
      const knop = el('<button class="pbtn" type="button">Pauze</button>');
      c.appendChild(knop);
      let speelt = !matchMedia('(prefers-reduced-motion: reduce)').matches, zichtbaar = false;
      const zet = v => { speelt = v; knop.textContent = v ? 'Pauze' : 'Afspelen'; };
      knop.onclick = () => zet(!speelt);
      inp.addEventListener('input', () => zet(false));
      DEMO.answer(c, 'toon het antwoord', () => { zet(false); DEMO.setSlider(sl, 6); });
      new IntersectionObserver(es => { zichtbaar = es[es.length - 1].isIntersecting; }).observe(out);
      const klok = setInterval(() => {
        if (!c.isConnected) return clearInterval(klok);
        if (speelt && zichtbaar) DEMO.setSlider(sl, (+inp.value + 1) % 15);
      }, 1400);
      zet(speelt);
      draw(0);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf graad 6 is de rms van het residu ongeveer \(0.05\), het ruisniveau. Bij lagere graad zie je de vorm van het oppervlak nog in het residu. De cursus gebruikt in Figuur 6.5 graad 7, met \(8\times8=64\) coëfficiënten voor \(41\times41=1681\) punten. Het rekenwerk blijft klein. Je doet 41 fits langs \(x\) en dan \(m+1\) fits langs \(y\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Discrete splinebenadering in twee ruimtelijke dimensies</h2>
<h3>Splinefuncties in meerdere veranderlijken</h3>
<p>Wat je over splines in één veranderlijke leerde, kan je makkelijk uitbreiden naar splines in meerdere veranderlijken. We beperken ons tot bivariate splines op een regelmatig rechthoekig rooster van knooppunten. Die heten tensorproduct-splines. Voor algemenere splines, op driehoekige roosters of op meerdimensionale simplices, verwijst de cursus naar het boek [Die95].</p></div>`);
    add(root, B('definitie', ' 6.3.1: tensorproduct-splinefunctie', tex`<p>Beschouw het rechthoekig gebied \(R=[a,b]\times[c,d]\) en twee strikt stijgende rijen</p>
$$\begin{aligned}&a=\lambda_0\lt\lambda_1\lt\cdots\lt\lambda_g=b\quad\text{en}\\& c=\mu_0\lt\mu_1\lt\cdots\lt\mu_h=d.\end{aligned}$$
<p>De functie \(s(x,y)\) op \(R\) heet een tensorproduct-splinefunctie van graad \(k\gt0\) in \(x\) en graad \(l\gt0\) in \(y\), met knooppunten \(\{\lambda_i\}_{i=0}^g\) in de \(x\)-richting en \(\{\mu_j\}_{j=0}^h\) in de \(y\)-richting, als aan twee voorwaarden voldaan is.</p>
<ol><li>In elke deelrechthoek \([\lambda_i,\lambda_{i+1}]\times[\mu_j,\mu_{j+1}]\) is \(s(x,y)\) een veelterm van graad \(k\) in \(x\) en graad \(l\) in \(y\).</li>
<li>Alle partiële afgeleiden \(\dfrac{\partial^{i+j}s(x,y)}{\partial x^i\,\partial y^j}\) met \(0\le i\lt k\) en \(0\le j\lt l\) zijn continu in \(R\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Deze definitie gaat uit van knooppunten die niet samenvallen. De uitbreiding naar samenvallende knooppunten ligt voor de hand. In de meeste toepassingen in meer dimensies neemt men graad \(k=l=3\). In twee dimensies spreekt men dan van bikubische splines.</p>
<p>De dimensie van de splineruimte is \((g+k)\cdot(h+l)\). Dat ga je zo na. In één veranderlijke heeft de splineruimte van graad \(k\) met \(g\) intervallen dimensie \(g+k\). In \(y\) is dat \(h+l\). Elk product van een spline in \(x\) en een spline in \(y\) is een tensorproduct-spline. Je krijgt dus een basis met één product per paar basisfuncties. Dat zijn er \((g+k)(h+l)\). Bikubisch met \(g=h=4\) geeft bijvoorbeeld \(7\cdot7=49\). Bilineair met \(g=h=3\) geeft \(4\cdot4=16\), en bikubisch op hetzelfde rooster \(6\cdot6=36\). Beide hebben 9 cellen. Zonder gladheidsvoorwaarden zou een bikubische veelterm per cel \(9\cdot16=144\) coëfficiënten vragen. De gladheidsvoorwaarden tussen de cellen laten er daarvan maar \(36\) vrij.</p>
<p>Voor een B-splinebasis voeg je \(2k\) knooppunten toe in de \(x\)-richting,</p>
$$\begin{aligned}&\lambda_{-k}\le\lambda_{-k+1}\le\cdots\le\lambda_{-1}\le\lambda_0=a\quad\text{en}\\& b=\lambda_g\le\lambda_{g+1}\le\cdots\le\lambda_{g+k},\end{aligned}$$
<p>en \(2l\) knooppunten in de \(y\)-richting,</p>
$$\begin{aligned}&\mu_{-l}\le\mu_{-l+1}\le\cdots\le\mu_{-1}\le\mu_0=c\quad\text{en}\\& d=\mu_h\le\mu_{h+1}\le\cdots\le\mu_{h+l}.\end{aligned}$$
<p>Elke spline \(s(x,y)\) is dan een lineaire combinatie van de producten van de eendimensionale B-splines \(N_{i,k+1}^\lambda(x)\) en \(N_{j,l+1}^\mu(y)\). De bovenindices \(\lambda\) en \(\mu\) zeggen welke knooppuntenrij je gebruikt.</p>
$$s(x,y)=\sum_{i=-k}^{g-1}\sum_{j=-l}^{h-1}c_{i,j}\,N_{i,k+1}^\lambda(x)\,N_{j,l+1}^\mu(y). \tag{6.39}$$
<p>De figuur toont enkele tweedimensionale kubische B-splines, zoals Figuur 6.6 van de cursus. Elk is een heuveltje boven een blok van \(4\times4\) cellen.</p></div>`);
    {
      const T = clamped(0, 4, [1, 2, 3], 3), g = linspace(0, 4, 41), Nx = g.map(x => Nall(T, 3, x));
      const lines = [10, 20, 30].flatMap(v => [{ x: v + 0.5 }, { y: v + 0.5 }]);
      const cell = ([i, j, t]) => `<div style="min-width:0"><p style="margin:2px 0 4px;text-align:center;font-weight:600">N${'₀₁₂₃₄₅₆'[i]}(x) · N${'₀₁₂₃₄₅₆'[j]}(y)</p>${heatSvg(g.map((_, b) => g.map((_, a) => Nx[a][i] * Nx[b][j])), { aria: `bikubische B-spline ${i}, ${j}`, lines })}<p class="caption" style="text-align:center;margin:2px 0 0">${t}</p></div>`;
      add(root, tex`<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px 14px;max-width:640px;margin:0 auto">${[[3, 3, 'midden, 4×4 cellen'], [1, 3, 'dicht bij de linkerrand'], [0, 2, 'op de linkerrand'], [0, 0, 'in de hoek']].map(cell).join('')}</div><figcaption>Bikubische B-splines \(N_{i,4}^\lambda(x)\,N_{j,4}^\mu(y)\) op \([0,4]^2\) met inwendige knooppunten \(1,2,3\) in beide richtingen (stippellijnen) en viervoudige randknooppunten. Hoe donkerder, hoe groter. Binnenin is elk heuveltje \(4\times4\) cellen groot. Aan de rand wordt het kleiner en schuift het naar de rand toe.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose">
<h3>Herhaalde eendimensionale evaluatie</h3>
<p>Je evalueert en differentieert tensorproduct-splines met een meerdimensionale uitbreiding van de bekende eendimensionale algoritmes. Net als bij veeltermen doe je de meerdimensionale bewerkingen via herhaalde eendimensionale bewerkingen. Stel dat je \(s(x,y)\) wil evalueren in een punt \((x,y)\in[\lambda_r,\lambda_{r+1})\times[\mu_s,\mu_{s+1})\). Daar zijn enkel \(N_{r-k,k+1}^\lambda,\ldots,N_{r,k+1}^\lambda\) en \(N_{s-l,l+1}^\mu,\ldots,N_{s,l+1}^\mu\) verschillend van nul. Je kan (6.39) dus schrijven als</p>
$$s(x,y)=\sum_{i=r-k}^ra_i\,N_{i,k+1}^\lambda(x), \tag{6.40}$$
<p>met</p>
$$a_i=\sum_{j=s-l}^sc_{i,j}\,N_{j,l+1}^\mu(y),\qquad i=r-k,\ldots,r. \tag{6.41}$$
<p>Dat is de evaluatie van een eendimensionale spline in \(x\). Zijn coëfficiënten zijn zelf waarden van \(k+1\) eendimensionale splines in \(y\). Je stelt dus \(k+1\) tabellen van de Boor op voor de \(a_i\). Daarna volgt nog één tabel voor \(s(x,y)\). Bikubisch zijn dat 4 tabellen in \(y\) en 1 in \(x\). Van alle \(c_{i,j}\) doen er maar \(4\cdot4=16\) mee. Op dezelfde manier kan je ook tweedimensionale benadering met splines aanpakken als herhaalde eendimensionale benadering.</p></div>`);
    ui.quiz(root, { q: 'Waarom splitst de grammatrix van pₖ(x)q_l(y) in een product van twee eendimensionale sommen?',
      opts: ['Omdat het rooster rechthoekig is en het gewicht separabel', 'Omdat de veeltermen monisch zijn', 'Dat geldt voor elk stel punten'], correct: 0,
      why: 'Op een rechthoekig rooster loopt de dubbele som over alle (i, j) onafhankelijk, en met wᵢⱼ = wᵢ⁽¹⁾wⱼ⁽²⁾ valt ze uiteen in een som over i maal een som over j. Op verspreide punten lukt dat niet.' });
  },
});
