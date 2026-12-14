/* =====================================================================
   Hoofdstuk 6 · stap 1: Discrete veeltermbenadering en het normaalstelsel (§6.1.1–6.1.3)
   ===================================================================== */
/* ---------- kleine figuren bij de unitaire ruimte ---------- */
const h6Tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
const h6Lijn = (x1, y1, x2, y2, stijl) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + stijl + '"/>';
const h6Stip = (x, y, r, kl) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + kl + '"/>';
const h6Kromme = (g, l, r, X, Y, stijl) => '<polyline points="' + linspace(l, r, 120).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
const h6Svg = (h, aria, inhoud) => '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + inhoud + '</svg>';
const H6_X = [0.4, 1.3, 2.1, 3.4, 4.5], H6_F = [0.6, 1.3, 0.9, 1.5, 0.8], H6_W = [1, 2, 3, 1.5, 1];

/* een discrete functie: enkel waarden in de abscissen, met een gewicht per punt; met veelterm = true ook de interpolerende veelterm */
function h6DiscreetFiguur(veelterm) {
  const X = x => 40 + x * 80, Y = v => 130 - v * 62;
  const p = x => H6_F.reduce((s, f, i) => s + f * H6_X.reduce((l, xj, j) => (j === i ? l : l * (x - xj) / (H6_X[i] - xj)), 1), 0);
  let h = h6Lijn(X(0), Y(0), X(5), Y(0), 'stroke:var(--line);stroke-width:2');
  if (veelterm) h += h6Kromme(p, H6_X[0], H6_X[4], X, Y, 'stroke:var(--accent);stroke-width:3');
  H6_X.forEach((x, i) => {
    h += h6Lijn(X(x), Y(0), X(x), Y(H6_F[i]), 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4')
      + h6Stip(X(x), Y(H6_F[i]), veelterm ? 5 : 3 + 2 * H6_W[i], 'var(--hot)')
      + h6Tekst(X(x), Y(0) + 18, 'x' + '₁₂₃₄₅'[i], 'var(--muted)');
  });
  h += h6Tekst(X(0), Y(0) + 18, 'a', 'var(--ink)') + h6Tekst(X(5), Y(0) + 18, 'b', 'var(--ink)');
  if (veelterm) h += h6Tekst(X(3.9), Y(p(3.9)) - 10, 'p', 'var(--accent)');
  else h += h6Tekst(X(H6_X[3]) + 14, Y(H6_F[3] / 2), 'f₄', 'var(--hot)', 'start');
  return h6Svg(175, veelterm ? 'de interpolerende veelterm p gaat door alle punten van de discrete functie' : 'een discrete functie heeft enkel waarden in vijf abscissen; de hoogte van een stip is de waarde, de grootte het gewicht',
    h + h6Tekst(240, 170, veelterm ? 'N = 5 punten, precies één veelterm van graad ≤ 4' : 'hoogte van de stip: waarde fᵢ, grootte: gewicht wᵢ', 'var(--muted)'));
}


/* kleinste kwadraten: de rechte loopt tussen de punten door, de afwijkingen f_i − y(x_i) staan verticaal */
function h6ResiduFiguur() {
  const xs = [0.4, 1.2, 2, 2.8, 3.6, 4.4], fs = [0.55, 1.25, 0.95, 1.75, 1.55, 2.15];
  const gx = xs.reduce((s, x) => s + x, 0) / xs.length, gf = fs.reduce((s, f) => s + f, 0) / fs.length;
  const c1 = xs.reduce((s, x, i) => s + (x - gx) * (fs[i] - gf), 0) / xs.reduce((s, x) => s + (x - gx) ** 2, 0);
  const y = x => gf + c1 * (x - gx);
  const X = x => 40 + x * 80, Y = v => 150 - v * 56;
  let h = h6Lijn(X(0), Y(0), X(5), Y(0), 'stroke:var(--line);stroke-width:2') + h6Kromme(y, 0.1, 4.8, X, Y, 'stroke:var(--accent);stroke-width:3');
  xs.forEach((x, i) => { h += h6Lijn(X(x), Y(fs[i]), X(x), Y(y(x)), 'stroke:var(--warm);stroke-width:3') + h6Stip(X(x), Y(fs[i]), 5, 'var(--hot)'); });
  h += h6Tekst(X(4.8) + 8, Y(y(4.8)) + 4, 'yₙ', 'var(--accent)', 'start') + h6Tekst(X(1.2) - 10, Y(fs[1]) - 6, 'fᵢ − yₙ(xᵢ)', 'var(--warm)', 'end');
  return h6Svg(178, 'een rechte loopt tussen zes meetpunten door; de verticale lijnstukken zijn de afwijkingen', h + h6Tekst(240, 172, 'minimaliseer de gewogen som van de kwadraten van de oranje stukken', 'var(--muted)'));
}

/* de vorm van de matrix van het normaalstelsel in de drie basissen */
function h6MatrixFiguur() {
  const paneel = (x0, titel, onder, dekking) => {
    let h = h6Tekst(x0 + 56, 16, titel, 'currentColor');
    for (let k = 0; k < 4; k++) for (let l = 0; l < 4; l++) {
      const d = dekking(k, l);
      h += '<rect x="' + (x0 + l * 28 + 1) + '" y="' + (28 + k * 28) + '" width="26" height="26" rx="4" style="fill:' + (d ? 'var(--accent)' : 'none') + ';fill-opacity:' + d + ';stroke:var(--line);stroke-width:1"/>';
      if (!d) h += h6Tekst(x0 + l * 28 + 14, 28 + k * 28 + 18, '0', 'var(--muted)');
    }
    return h + h6Tekst(x0 + 56, 160, onder, 'var(--muted)');
  };
  return h6Svg(170, 'met monomen is de matrix vol, met Legendre-veeltermen diagonaaldominant, met orthogonale veeltermen voor de som diagonaal',
    paneel(20, 'monomen', 'vol', () => 0.85) + paneel(184, 'Legendre', 'diagonaal weegt door', (k, l) => (k === l ? 0.85 : 0.18))
    + paneel(348, 'orthogonaal', 'diagonaal', (k, l) => (k === l ? 0.85 : 0)));
}

/* het voorbeeld: de rechte 7/6 + x/2 door (0, 1), (1, 2), (2, 2) */
function h6RechteFiguur() {
  const y = x => 7 / 6 + x / 2, punten = [[0, 1], [1, 2], [2, 2]];
  const X = x => 120 + x * 120, Y = v => 160 - v * 56;
  let h = h6Lijn(X(-0.4), Y(0), X(2.4), Y(0), 'stroke:var(--line);stroke-width:2') + h6Kromme(y, -0.3, 2.3, X, Y, 'stroke:var(--accent);stroke-width:3');
  punten.forEach(([x, f]) => {
    h += h6Lijn(X(x), Y(f), X(x), Y(y(x)), 'stroke:var(--warm);stroke-width:3') + h6Stip(X(x), Y(f), 5.5, 'var(--hot)')
      + h6Tekst(X(x), Y(0) + 18, x, 'var(--muted)') + h6Tekst(X(x) + 10, Y(f) + (f < y(x) ? 16 : -8), '(' + x + ', ' + f + ')', 'var(--hot)', 'start');
  });
  return h6Svg(184, 'de rechte y is 7/6 plus x/2 loopt tussen de punten (0,1), (1,2) en (2,2) door', h + h6Tekst(X(2.3) + 8, Y(y(2.3)) + 4, 'y = 7/6 + x/2', 'var(--accent)', 'start'));
}

/* Ac = f: meer rijen dan onbekenden */
function h6OverFiguur() {
  const blok = (x, y, br, rijen, kl, naam) => {
    let h = '';
    for (let r = 0; r < rijen; r++) for (let k = 0; k < br; k++) h += '<rect x="' + (x + k * 26) + '" y="' + (y + r * 22) + '" width="23" height="19" rx="3" style="fill:' + kl + ';fill-opacity:.75"/>';
    return h + h6Tekst(x + br * 13 - 2, y + rijen * 22 + 18, naam, kl);
  };
  return h6Svg(188, 'een hoge matrix A maal een korte vector c moet gelijk zijn aan een lange vector f: meer vergelijkingen dan onbekenden',
    blok(150, 20, 3, 6, 'var(--accent)', 'A') + blok(240, 20, 1, 3, 'var(--warm)', 'c') + h6Tekst(290, 90, '=', 'currentColor') + blok(312, 20, 1, 6, 'var(--hot)', 'f')
    + h6Tekst(120, 90, 'N rijen', 'var(--muted)', 'end') + h6Tekst(240, 184, 'N = 6 vergelijkingen, n + 1 = 3 onbekenden', 'var(--muted)'));
}

/* meetkundig: Ac is het punt van het vlak van de kolommen dat het dichtst bij f ligt */
function h6ProjectieFiguur() {
  const pijl = (x1, y1, x2, y2, kl) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => (x2 - 11 * Math.cos(a + d)) + ',' + (y2 - 11 * Math.sin(a + d));
    return h6Lijn(x1, y1, x2, y2, 'stroke:' + kl + ';stroke-width:3') + '<polygon points="' + x2 + ',' + y2 + ' ' + p(0.4) + ' ' + p(-0.4) + '" style="fill:' + kl + '"/>';
  };
  return h6Svg(196, 'f ligt buiten het vlak van de kolommen van A; Ac is de loodrechte projectie en het residu r staat loodrecht op het vlak',
    '<polygon points="70,165 340,165 420,105 150,105" style="fill:var(--accent);fill-opacity:.1;stroke:var(--line)"/>'
    + pijl(140, 148, 300, 40, 'var(--hot)') + pijl(140, 148, 300, 132, 'var(--accent)') + pijl(300, 132, 300, 40, 'var(--warm)')
    + '<polyline points="288,133 288,121 300,120" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>'
    + h6Tekst(200, 82, 'f', 'var(--hot)') + h6Tekst(312, 142, 'Ac', 'var(--accent)', 'start') + h6Tekst(312, 86, 'r = f − Ac', 'var(--warm)', 'start')
    + h6Tekst(340, 160, 'kolommen van A', 'var(--muted)', 'end') + h6Tekst(240, 190, 'kortste r: loodrecht op het vlak, dus Aᵀr = 0', 'var(--muted)'));
}

/* het voorbeeld: y = 4/3 + x door (0, 1), (1, 3), (2, 3) met residuen −1/3, 2/3, −1/3 */
function h6ResiduVoorbeeld() {
  const y = x => 4 / 3 + x, X = x => 120 + x * 120, Y = v => 172 - v * 40;
  let h = h6Lijn(X(-0.4), Y(0), X(2.4), Y(0), 'stroke:var(--line);stroke-width:2') + h6Kromme(y, -0.3, 2.3, X, Y, 'stroke:var(--accent);stroke-width:3');
  [[0, 1, '−1/3'], [1, 3, '+2/3'], [2, 3, '−1/3']].forEach(([x, f, r]) => {
    h += h6Lijn(X(x), Y(f), X(x), Y(y(x)), 'stroke:var(--warm);stroke-width:3') + h6Stip(X(x), Y(f), 5.5, 'var(--hot)')
      + h6Tekst(X(x), Y(0) + 18, x, 'var(--muted)') + h6Tekst(X(x) + 10, Y((f + y(x)) / 2) + 5, r, 'var(--warm)', 'start');
  });
  return h6Svg(196, 'de rechte 4/3 plus x met de residuen min een derde, twee derde en min een derde',
    h + h6Tekst(X(2.3) + 8, Y(y(2.3)) + 4, 'y = 4/3 + x', 'var(--accent)', 'start'));
}

lessons.push({
  id: 'h6-discreet', title: 'Veeltermen door meetpunten',
  lead: 'Hoe benader je meetpunten met een veelterm? Je vervangt de integraal door een gewogen som en lost een normaalstelsel op. De keuze van de basis bepaalt hoe goed dat stelsel geconditioneerd is.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Een unitaire ruimte</h2>
<p>In het discrete benaderingsprobleem bekijk je discrete functies. Dat zijn functies die enkel gedefinieerd zijn in abscissen \(a\le x_1\lt x_2\lt\cdots\lt x_{N-1}\lt x_N\le b\). De ruimte van discrete functies noteer je \(\ell_2(N)\). Hier is \(N\) de dimensie van de ruimte. Ze krijgt het discrete scalair product</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i, \tag{6.1}$$
<p>met een gegeven, positieve discrete gewichtsfunctie.</p>
$$w_i\gt0\quad\text{voor}\quad i=1,\ldots,N. \tag{6.2}$$
<p>Waarom moeten de gewichten positief zijn? Het getal \((f,f)=\|f\|^2\) is het kwadraat van de lengte van \(f\). Dat moet positief zijn voor elke \(f\ne0\). Neem \(f=(1,0,0)\).</p>
<ul><li>Met \(w=(-1,1,1)\) is \((f,f)=-1\). Een kwadraat van een lengte kan niet negatief zijn.</li>
<li>Met \(w=(0,1,1)\) is \((f,f)=0\). Dat zou betekenen dat \(f\) loodrecht op zichzelf staat en lengte nul heeft, terwijl \(f\) niet de nulfunctie is.</li></ul>
${h6DiscreetFiguur(false)}
<p>We blijven bij eindigdimensionale discrete ruimten. De ruimte \(\ell_2(N)\) is isomorf met \(\mathbb R^N\) met een gewogen Euclidisch scalair product. Ze is ook isomorf met \(\mathcal P_{N-1}[a,b]\), de ruimte van alle veeltermen van graad \(N-1\) of lager. Bij elke discrete functie hoort immers precies één veelterm, namelijk de interpolerende veelterm \(p\) met</p>
$$p(x_i)=f_i\quad\text{voor}\quad i=1,\ldots,N.$$
${h6DiscreetFiguur(true)}
<p>Omgekeerd geeft elke veelterm één discrete functie. Je evalueert hem gewoon in de abscissen. Veeltermen tot en met graad \(N-1\) mag je dus zien als elementen van de discrete ruimte. Zo kan je spreken over veeltermbenadering in de \(\ell_2\)-ruimte.</p>
<h2>Opstellen van het normaalstelsel</h2>
<p>Neem punten \((x_1,f_1),\ldots,(x_N,f_N)\). De abscissen \(x_i\) zijn foutloos. De ordinaten \(f_i\) kunnen meetfouten, afrondingsfouten of andere fouten bevatten. Je zoekt een veelterm die zo goed mogelijk tussen de punten door loopt. Het criterium zegt dat je onder alle veeltermen van graad \(n\) die neemt die de volgende uitdrukking minimaal maakt.</p>
$$\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2. \tag{6.3}$$
${h6ResiduFiguur()}
<p>Om de kleinste-kwadratenbenadering te vinden, stel je het normaalstelsel (3.47) op in een of andere basis. Er zijn verschillende mogelijkheden.</p>
<ul><li>De eenvoudigste keuze is de monomiale basis \(1,x,x^2,\ldots,x^n\). De coëfficiënten van \(y_n(x)=c_0+c_1x+c_2x^2+\cdots+c_nx^n\) volgen uit een stelsel met een volle matrix. Die basis heeft veel nadelen. Het stelsel is meestal slecht geconditioneerd. Het oplossen vraagt veel rekenwerk. Verander je de graad, dan moet je een groot deel van het werk opnieuw doen.</li>
<li>Je kan ook klassieke orthogonale veeltermen als basis nemen, zoals de Legendre-veeltermen. Dan schrijf je \(y_n(x)=b_0P_0(x)+b_1P_1(x)+\cdots+b_nP_n(x)\). De elementen van het normaalstelsel worden
$$g_{kl}=(P_k,P_l)=\sum_{i=1}^Nw_iP_k(x_i)P_l(x_i). \tag{6.4}$$
Die matrix is nog geen diagonaalmatrix. Orthogonaal betekent dat het scalair product nul is, maar dat hangt af van welk scalair product je neemt. Legendre-veeltermen zijn orthogonaal voor het continue scalair product, een integraal over heel \([-1,1]\). Hier gebruik je het discrete, een som over enkel de punten \(x_i\). Neem \(P_0=1\) en \(P_2(x)=\tfrac12(3x^2-1)\).
$$\text{continu:}\quad\int_{-1}^1P_0P_2\,dx=0.$$
$$\text{discreet, in }-1,0,1:\quad\sum_iP_0(x_i)P_2(x_i)=1-\tfrac12+1=\tfrac32\ne0.$$
Het element \(g_{02}\) is dus niet nul. Liggen de punten \(x_i\) vrij regelmatig verspreid over \([-1,1]\) en zijn het er veel, dan benadert de som, op een constante factor na, de integraal. De elementen buiten de diagonaal zijn dan klein tegenover die op de diagonaal. De matrix is sterk diagonaaldominant en het stelsel is vrij goed geconditioneerd.</li>
<li>Wil je echt een diagonaalmatrix, dan neem je veeltermen \(p_k\) die orthogonaal zijn voor de som.
$$\sum_{i=1}^Nw_ip_k(x_i)p_l(x_i)=0\quad\text{voor}\quad l\ne k. \tag{6.5}$$
Je zoekt de benadering dan in de vorm
$$y_n(x)=a_0p_0(x)+a_1p_1(x)+\cdots+a_np_n(x). \tag{6.6}$$
Householder stelde dat principe voor in 1953. Stiefel werkte het verder uit in 1955, en Forsythe zette het volledig op punt in 1957. Men noemt het bijna altijd de methode van Forsythe.</li></ul>
${h6MatrixFiguur()}
<p>Een voorbeeld met monomen. Zoek de rechte \(y=c_0+c_1x\) die het best past bij de punten \((0,1)\), \((1,2)\) en \((2,2)\), met alle \(w_i=1\).</p>
<p><b>1. De basis.</b> Een rechte heeft twee basisfuncties, \(\varphi_0=1\) en \(\varphi_1=x\). Het normaalstelsel is dus een \(2\times2\)-stelsel.</p>
$$\begin{bmatrix}(1,1)&(1,x)\\(x,1)&(x,x)\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}(1,f)\\(x,f)\end{bmatrix}.$$
<p><b>2. De sommen.</b> Elk scalair product is een som over de drie punten.</p>
$$\begin{array}{c|ccc|c}&i=1&i=2&i=3&\text{som}\\\hline 1&1&1&1&3\\x_i&0&1&2&3\\x_i^2&0&1&4&5\\f_i&1&2&2&5\\x_if_i&0&2&4&6\end{array}$$
<p><b>3. Het stelsel.</b> Vul de sommen in.</p>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}5\\6\end{bmatrix}\quad\text{dus}\quad\left\{\begin{aligned}3c_0+3c_1&=5\\3c_0+5c_1&=6\end{aligned}\right.$$
<p><b>4. Oplossen.</b> Trek de eerste vergelijking af van de tweede. Dan is \(2c_1=1\), dus \(c_1=\tfrac12\). Vul dat in de eerste vergelijking in. Dan is \(3c_0=5-\tfrac32=\tfrac72\), dus \(c_0=\tfrac76\).</p>
<p>De gezochte rechte is \(y=\tfrac76+\tfrac12x\).</p>
${h6RechteFiguur()}
<h2>Een overgedetermineerd stelsel</h2>
<p>Je kan het probleem ook vervangen door de eis dat \(y_n(x_i)=f_i\) voor \(i=1,\ldots,N\). In de monomiale basis geeft dat een overgedetermineerd stelsel in de onbekenden \(c_0,c_1,\ldots,c_n\).</p>
$$\left\{\begin{aligned}c_0+c_1x_1+c_2x_1^2+\cdots+c_nx_1^n&=f_1\\c_0+c_1x_2+c_2x_2^2+\cdots+c_nx_2^n&=f_2\\&\ \,\vdots\\c_0+c_1x_N+c_2x_N^2+\cdots+c_nx_N^n&=f_N\end{aligned}\right. \tag{6.7}$$
${h6OverFiguur()}
<p>Noteer dit als \(Ac=f\). Zo een stelsel kan je enkel benaderend oplossen. Je zoekt bijvoorbeeld de vector \(c\) die</p>
$$\|Ac-f\|_2\quad\text{of}\quad\|D(Ac-f)\|_2 \tag{6.8}$$
<p>minimaal maakt. Hier is \(D\) meestal een diagonaalmatrix met strikt positieve diagonaalelementen. Neem de Euclidische norm en schrijf de diagonaalelementen van \(D\) als \(\sqrt{w_i}\). Het \(i\)-de element van \(D(Ac-f)\) is dan \(\sqrt{w_i}\bigl(y_n(x_i)-f_i\bigr)\). Kwadrateren en optellen geeft</p>
$$\|D(Ac-f)\|^2=\sum_{i=1}^Nw_i\bigl(y_n(x_i)-f_i\bigr)^2. \tag{6.9}$$
<p>Het minimalisatieprobleem (6.8) is dus hetzelfde als het discrete kleinste-kwadratenprobleem (6.3). De numerieke lineaire algebra toont aan dat de oplossing van (6.8) voldoet aan</p>
$$A^TWAc=A^TWf\quad\text{met}\quad W=D^2. \tag{6.10}$$
<p><b>Waarom (6.10)?</b> Je zoekt de \(c\) waarvoor de fout zo klein mogelijk is.</p>
<p><b>1. Schrijf de fout uit.</b> Het kwadraat van de norm in (6.9) is een functie van \(c\).</p>
$$\begin{aligned}F(c)&=(Ac-f)^TW(Ac-f)\\&=c^TA^TWAc-2c^TA^TWf+f^TWf.\end{aligned}$$
<p><b>2. Leid af.</b> In een minimum is de gradiënt nul, zoals bij een functie van één veranderlijke de afgeleide nul is.</p>
$$\nabla F(c)=2A^TWAc-2A^TWf=0.$$
<p><b>3. Herschik.</b> Deel door 2 en breng de tweede term naar rechts. Dat geeft \(A^TWAc=A^TWf\), dus precies (6.10). Dit is het normaalstelsel van daarnet, nu in matrixvorm.</p>
<p><b>Hoe los je het op?</b> Niet door eerst \(A^TWA\) te berekenen. Het conditiegetal daarvan is het kwadraat van dat van \(DA\), dus afrondingsfouten wegen veel zwaarder door. Beter is de QR-factorisatie \(DA=QR\) uit Sectie 2.4. Dan volgt \(c\) uit het driehoeksstelsel \(Rc=Q^TDf\).</p>
${h6ProjectieFiguur()}
<p><b>Een voorbeeld.</b> Zoek de rechte \(y=c_0+c_1x\) bij de punten \((0,1)\), \((1,3)\) en \((2,3)\), met \(W=I\).</p>
<p><b>1. Het overgedetermineerd stelsel.</b> Eis dat de rechte door alle drie de punten gaat. Dat zijn drie vergelijkingen voor twee onbekenden, en ze hebben geen exacte oplossing.</p>
$$\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}1\\3\\3\end{bmatrix}.$$
<p><b>2. Het normaalstelsel.</b> Vermenigvuldig beide leden links met \(A^T\). De matrix \(A^TA\) is dezelfde als in het voorbeeld met monomen, want de \(x_i\) zijn dezelfde.</p>
$$\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}7\\9\end{bmatrix}.$$
<p><b>3. Oplossen.</b> Trek de eerste vergelijking af van de tweede. Dan is \(2c_1=2\), dus \(c_1=1\). Uit \(3c_0+3=7\) volgt \(c_0=\tfrac43\). De rechte is \(y=\tfrac43+x\).</p>
<p><b>4. Het residu.</b> Dat is wat de rechte in elk punt mist, \(r=f-Ac\).</p>
$$r=\begin{bmatrix}1\\3\\3\end{bmatrix}-\begin{bmatrix}4/3\\7/3\\10/3\end{bmatrix}=\begin{bmatrix}-1/3\\2/3\\-1/3\end{bmatrix}.$$
<p><b>5. Controle.</b> Neem het scalair product van \(r\) met elke kolom van \(A\).</p>
$$\begin{aligned}(1,1,1)^Tr&=-\tfrac13+\tfrac23-\tfrac13=0,\\(0,1,2)^Tr&=0+\tfrac23-\tfrac23=0.\end{aligned}$$
<p>Dus \(A^Tr=0\). Het residu staat loodrecht op de kolommen van \(A\). Dat is de meetkundige kern van kleinste kwadraten, zoals in de figuur met het vlak hierboven. Kleiner dan \(\|r\|_2^2=\tfrac19+\tfrac49+\tfrac19=\tfrac23\) kan de fout niet worden.</p>
${h6ResiduVoorbeeld()}</div>`);
    ui.quiz(root, { q: 'Je fit een veelterm van graad 3 door 10 meetpunten. Hoe groot is het normaalstelsel?',
      opts: ['3 × 3', '4 × 4', '10 × 10'], correct: 1, why: 'Er zijn n + 1 = 4 onbekende coëfficiënten. N = 10 bepaalt enkel hoeveel termen elke som heeft.' });
  },
});
