/* =====================================================================
   Hoofdstuk 5 · stap 1: Inleiding en basisbegrippen (§5.1, §5.2)
   ===================================================================== */
/* kleine voorbeeldfiguurtjes zonder achtergrond: een kromme of losse punten, met enkele gemarkeerde overgangen */
function verloopFiguurtjes() {
  const W = 172, H = 96, X = x => 4 + x * (W - 8), Y = y => H - 8 - y * (H - 16);
  const punt = (x, y, kleur, r) => '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '" r="' + r + '" style="fill:' + kleur + '"/>';
  const lijn = f => '<path d="' + Array.from({ length: 301 }, (_, i) => (i ? 'L' : 'M') + X(i / 300).toFixed(1) + ',' + Y(f(i / 300)).toFixed(1)).join('') + '" style="fill:none;stroke:var(--accent);stroke-width:2.2"/>';
  const golf = x => 0.5 + 0.48 * Math.exp(-4.5 * x) * Math.sin(55 * x);
  const stukken = x => x < 0.3 ? 0.1 + 2.6 * x : x < 0.65 ? 0.88 - 5 * (x - 0.3) * (0.65 - x) - 1.2 * (x - 0.3) : 0.46 - 1.1 * (x - 0.65);
  const fig = (inhoud, tekst) => '<figure style="margin:0;text-align:center"><svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="' + tekst + '" style="max-width:100%;height:auto">' + inhoud + '</svg></figure>';
  return '<div style="display:flex;flex-wrap:wrap;gap:14px 16px;margin:14px 0 18px">'
    + fig(lijn(golf), 'eerst oscillerend, dan vlak')
    + fig(lijn(stukken) + punt(0.3, stukken(0.3), 'var(--hot)', 4) + punt(0.65, stukken(0.65), 'var(--hot)', 4), 'gladde stukken met knikken')
    + fig(Array.from({ length: 34 }, (_, i) => { const x = i / 33; return punt(x, golf(x), 'var(--accent)', 2.6); }).join(''), 'een discrete functie')
    + '<svg viewBox="279 187 152 107" width="172" height="96" role="img" aria-label="functie met drie pieken" style="max-width:100%"><path d="M283,281C295,279 305,277 311,266C320,250 325,196 336,196C341,196 340,212 344,212C348,212 348,195 353,195C356,195 356,208 361,208C365,208 366,193 370,193C376,193 370,240 380,266C388,283 400,283 427,288" vector-effect="non-scaling-stroke" style="fill:none;stroke:var(--accent);stroke-width:2.2"/></svg>'
    + '<svg viewBox="426 195 133 97" width="172" height="96" role="img" aria-label="functie met twee scherpe dalen" style="max-width:100%"><path d="M430,222C436,210 443,202 450,202C461,202 461,240 462,286C465,230 466,205 483,205C500,205 501,225 502,285C504,230 505,205 520,205C534,205 535,215 538,250C540,278 541,283 545,283C548,283 551,281 555,279" vector-effect="non-scaling-stroke" style="fill:none;stroke:var(--accent);stroke-width:2.2"/></svg>'
    + '</div>';
}

/* de elastische tekenlat: een natuurlijke kubische spline door enkele opgegeven punten */
function tekenlatFiguur() {
  const P = [[20, 92], [105, 38], [195, 58], [285, 28], [370, 80], [440, 62]], n = P.length - 1;
  const h = P.slice(1).map((q, i) => q[0] - P[i][0]), d = P.slice(1).map((q, i) => (q[1] - P[i][1]) / h[i]);
  const M = new Array(n + 1).fill(0);
  for (let it = 0; it < 60; it++) for (let i = 1; i < n; i++) M[i] = (6 * (d[i] - d[i - 1]) - h[i - 1] * M[i - 1] - h[i] * M[i + 1]) / (2 * (h[i - 1] + h[i]));
  let pad = 'M' + P[0];
  for (let i = 0; i < n; i++) for (let j = 1; j <= 40; j++) {
    const b = j / 40, a = 1 - b;
    const y = a * P[i][1] + b * P[i + 1][1] + ((a * a * a - a) * M[i] + (b * b * b - b) * M[i + 1]) * h[i] * h[i] / 6;
    pad += 'L' + (P[i][0] + b * h[i]).toFixed(1) + ',' + y.toFixed(1);
  }
  return '<svg viewBox="0 0 460 120" width="460" role="img" aria-label="een elastische tekenlat door zes punten" style="display:block;max-width:100%;height:auto;margin:14px 0 18px">'
    + '<path d="' + pad + '" style="fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round"/>'
    + P.map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" style="fill:var(--hot)"/>').join('') + '</svg>';
}

/* kleine schetsjes bij de opmerkingen over splines: delen = [[van, tot, functie, gestreept?]], knopen = rode punten */
function splineSchets(delen, knopen, tekst, open = [], vak) {
  const W = 200, H = 90, punten = delen.map(([a, b, f]) => linspace(a, b - 1e-9, 80).map(x => [x, f(x)])), alle = punten.flat();
  /* vak = [x0, x1, y0, y1] geeft figuren naast elkaar dezelfde schaal */
  const [x0, x1, y0, y1] = vak || [0, 1].flatMap(d => [Math.min(...alle.map(p => p[d])), Math.max(...alle.map(p => p[d]))]);
  const X = x => (8 + (x - x0) / (x1 - x0) * (W - 16)).toFixed(1), Y = y => (H - 8 - (y - y0) / (y1 - y0 || 1) * (H - 16)).toFixed(1);
  const lijn = (p, i) => '<path d="' + p.map((q, j) => (j ? 'L' : 'M') + X(q[0]) + ',' + Y(q[1])).join('') + '" style="fill:none;stroke:' + (delen[i][3] ? 'var(--muted);stroke-dasharray:5 4;stroke-width:1.6' : 'var(--accent);stroke-width:2.4') + '"/>';
  const stip = (q, leeg) => '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="4" style="' + (leeg ? 'fill:var(--surface);stroke:var(--hot);stroke-width:1.8' : 'fill:var(--hot)') + '"/>';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="' + tekst + '" style="display:block;max-width:100%;height:auto;margin:8px 0 14px">'
    + punten.map(lijn).join('') + knopen.map(q => stip(q)).join('') + open.map(q => stip(q, true)).join('') + '</svg>';
}
function schetsGraad(k) {
  if (k === 0) { const v = [1, 2.2, 0.6, 1.6]; return splineSchets(v.map((c, i) => [i, i + 1, () => c]), v.map((c, i) => [i, c]), 'een trapfunctie', v.map((c, i) => [i + 1, c])); }
  if (k === 1) { const v = [0.5, 2, 1, 2.4, 0.8], f = x => { const i = Math.min(3, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
    return splineSchets(v.slice(1).map((c, i) => [i, i + 1, f]), v.slice(1, 4).map((c, i) => [i + 1, c]), 'een gebroken lijn'); }
  if (k === 2) { let w = 0.2, m = 1.6; const delen = [], knopen = [];
    [-1.1, 1.2, -1.3, 1.1].forEach((c, i) => { const a = w, b = m; delen.push([i, i + 1, x => a + b * (x - i) + c * (x - i) * (x - i)]); w = a + b + c; m = b + 2 * c; if (i < 3) knopen.push([i + 1, w]); });
    return splineSchets(delen, knopen, 'aan elkaar gekoppelde parabolen'); }
  const xs = [0, 1, 2, 3, 4], ys = [0.3, 1.8, 0.7, 2.1, 1], s = naturalCubic(xs, ys);
  return splineSchets([[0, 4, s]], [1, 2, 3].map(i => [i, ys[i]]), 'een kubische spline');
}
function schetsActief() {
  const p = x => 0.3 + 1.6 * x - 0.8 * x * x, s = x => p(x) + 1.4 * Math.max(0, x - 1) ** 3;
  return splineSchets([[0, 2, s], [1, 2, p, true]], [[1, p(1)]], 'een actief knooppunt: rechts ervan geldt een andere veelterm');
}
function schetsSamenvallend() {
  const l = x => 0.2 + 0.6 * x + 0.5 * x ** 3, r = x => 1.3 - 1.6 * (x - 1) + 0.8 * (x - 1) ** 2;
  return splineSchets([[0, 1, l], [1, 2, r]], [[1, 1.3]], 'een drievoudig knooppunt geeft een knik');
}

/* vier gevallen van de dimensie n + k, telkens met de knooppunten als rode punten */
function dimensieFiguren() {
  const geval = (titel, svg) => '<div style="text-align:center"><div style="font-weight:600;font-size:.92em">' + titel + '</div>' + svg + '</div>';
  const spline = (ys, f, tekst) => splineSchets([[0, ys.length - 1, f]], ys.map((y, i) => [i, f(Math.min(i, ys.length - 1 - 1e-9))]), tekst);
  const lin = [1, 2.2, 0.7, 1.7], recht = x => { const i = Math.min(2, Math.floor(x)); return lin[i] + (lin[i + 1] - lin[i]) * (x - i); };
  const kub = [1.6, 0.5, 2, 0.9, 1.8], nat = [0.6, 1.9, 1.3, 2.2, 0.9];
  const een = x => 0.5 + 2.6 * x - 2.4 * x * x + 0.6 * x * x * x;
  return '<div style="display:flex;flex-wrap:wrap;gap:6px 36px;margin:10px 0 6px">'
    + geval('n = 3, k = 1: dimensie 4', spline(lin, recht, 'een lineaire spline met drie stukken'))
    + geval('n = 4, k = 3: dimensie 7', spline(kub, naturalCubic([0, 1, 2, 3, 4], kub), 'een kubische spline met vier stukken'))
    + geval('n = 1, k = 3: dimensie 4', splineSchets([[0, 2.6, een]], [[0, een(0)], [2.6, een(2.6)]], 'één veelterm van graad drie'))
    + geval('natuurlijk, n = 4: 5 vrij', spline(nat, naturalCubic([0, 1, 2, 3, 4], nat), 'een natuurlijke kubische spline door vijf punten'))
    + '</div>';
}

lessons.push({
  id: 'h5-splines', title: 'Splinefuncties',
  lead: 'Wat doe je als één veelterm gaat slingeren? Knip het interval in stukken, neem op elk stuk een veelterm van lage graad en plak die glad aan elkaar. Dat is een spline, en de splines van graad k vormen een ruimte van dimensie n + k.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Inleiding</h2>
<p>Een functie kan in verschillende delen van het interval een heel ander karakter hebben: hier sterk oscillerend, daar vlak. Of ze bestaat uit gladde stukken die aan elkaar hangen. Dan is ze continu, maar kunnen haar afgeleiden springen.</p>${verloopFiguurtjes()}
<p>Eén veelterm of een som van goniometrische functies werkt dan slecht.</p>
<ul><li>Je hebt een zeer hoge graad of zeer veel termen nodig. Dat kost rekentijd en versterkt afrondingsfouten.</li>
<li>Veeltermen van hoge graad schommelen vaak sterk tussen de meetwaarden.</li></ul>
<p><b>De oplossing.</b> Splits het interval, neem op elk stuk een veelterm van lage graad, en koppel de stukken met de gepaste continuïteit.</p>
<ul><li>Geen zichtbare knikken? Dan moeten de afgeleiden tot en met orde twee continu zijn in de grenspunten. Het oog ziet immers sprongen in de kromming.</li>
<li>Heeft de functie ergens een duidelijke knik, dan eis je daar enkel continuïteit.</li></ul>
<p>Zo'n aaneenkoppeling heet een <b>splinefunctie</b>. Het Engelse "spline" is een elastische tekenlat, waarmee tekenaars vroeger vloeiende lijnen door een stel punten trokken.</p>${tekenlatFiguur()}</div>`);
    add(root, tex`<div class="prose"><h2>Definitie van splinefunctie</h2>
<p>Er bestaan verschillende gelijkwaardige definities. We vertrekken van de beschrijvende.</p></div>`);
    add(root, B('definitie', ' 5.2.1: splinefunctie', tex`<p>Zij een strikt stijgende rij reële getallen gegeven, met</p>
$$a=t_0\lt t_1\lt t_2\lt\dots\lt t_{n-1}\lt t_n=b.$$
<p>Een <b>splinefunctie</b> \(s(x)\) van graad \(k\gt0\) (of orde \(k+1\)) met knooppunten \(t_0,t_1,\dots,t_n\) is een functie op \([a,b]\) met de volgende eigenschappen.</p>
<ol><li>In elk interval \([t_{i-1},t_i]\) is \(s(x)\) een veelterm van graad \(k\) of lager.</li>
<li>De functie \(s(x)\) en haar afgeleiden tot en met orde \(k-1\) zijn continu in \([a,b]\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Zo ziet een spline eruit per graad, met drie bijzondere gevallen.</p>
<ul><li><b>Graad nul</b> is een trapfunctie. Je laat de tweede voorwaarde vallen en neemt halfopen intervallen \([t_{i-1},t_i)\). De waarde \(s(b)\) moet je dan apart definiëren.${schetsGraad(0)}</li>
<li><b>Graad één</b> is een continue gebroken lijn, met breekpunten in \(t_1,\dots,t_{n-1}\).${schetsGraad(1)}</li>
<li><b>Graad twee</b>, een kwadratische spline, bestaat uit parabolen. In elk knooppunt hebben de buren dezelfde afgeleide.${schetsGraad(2)}</li>
<li><b>Graad drie</b>, een kubische spline, heeft ook gelijke krommingen in de knooppunten. Vanaf deze graad oogt een kromme vloeiend.${schetsGraad(3)}</li>
<li><b>Actieve knooppunten.</b> Heeft \(s^{(k)}(x)\) een sprong in het inwendig knooppunt \(t_i\), dan heet \(t_i\) actief. Een gewone veelterm van graad \(k\) is ook een spline, zonder actieve knooppunten.${schetsActief()}</li>
<li><b>Samenvallende knooppunten.</b> Later laten we die toe, met \(t_{i-1}\lt t_i=\dots=t_{i+l}\lt t_{i+l+1}\) voor \(l\le k\). In zo'n \((l+1)\)-voudig knooppunt zijn enkel de afgeleiden tot en met orde \(k-l-1\) continu. De spline is er minder glad.${schetsSamenvallend()}</li></ul>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Graad 1, knooppunten \(0,1,2,3\) en punten \((0,1)\), \((1,0)\), \((2,2)\), \((3,1)\).</p>
<h4>1. Een rechte per deelinterval</h4>$$s(x)=\begin{cases}1-x,&0\le x\le1,\\2x-2,&1\le x\le2,\\4-x,&2\le x\le3.\end{cases}$$
<h4>2. Kijk in \(x=1\)</h4>
<p>Beide stukken geven 0, maar de hellingen zijn \(-1\) en \(2\).</p>
<div style="max-width:420px">${ui.plot({ x: [0, 3], y: [-0.2, 2.3], xlabel: 'x', height: 200, xticks: [0, 1, 2, 3], aria: 'de lineaire spline door vier punten', series: [
  { pts: [[0, 1], [1, 0], [2, 2], [3, 1]], color: 'var(--accent)', width: 2.6 },
  { pts: [[0, 1], [1, 0], [2, 2], [3, 1]], color: 'var(--hot)', marker: true, noLine: true, r: 4.5 }] })}</div>
<p><b>Besluit.</b> De spline is continu, maar niet continu afleidbaar.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Graad 2 op \([0,2]\), met knooppunt 1 en \(p_1(x)=x^2\) op \([0,1]\). Wat kan \(p_2\) zijn op \([1,2]\)?</p>
<h4>1. Waarde en helling moeten passen</h4>
<p>Dus \(p_2(1)=1\) en \(p_2'(1)=2\).</p>
$$p_2(x)=1+2(x-1)+c(x-1)^2,\qquad c\text{ vrij}$$
<h4>2. Kies \(c\)</h4>
<p>Voor \(c=1\) is \(p_2=x^2\), en is het knooppunt niet actief. Voor \(c\ne1\) springt \(s''\) in \(x=1\) van 2 naar \(2c\). De stippellijn is \(c=-1\).</p>
<div style="max-width:420px">${ui.plot({ x: [0, 2], y: [-0.2, 4.2], xlabel: 'x', height: 220, xticks: [0, 0.5, 1, 1.5, 2], aria: 'kwadratische splines met c gelijk aan 1 en c gelijk aan min 1', series: [
  { pts: linspace(0, 1, 60).map(x => [x, x * x]), color: 'var(--accent)', width: 2.8 },
  { pts: linspace(1, 2, 60).map(x => [x, x * x]), color: 'var(--ok)', width: 2.4 },
  { pts: linspace(1, 2, 60).map(x => [x, 1 + 2 * (x - 1) - (x - 1) ** 2]), color: 'var(--warm)', width: 2.4, dash: '6 4' },
  { pts: [[1, 1]], color: 'var(--hot)', marker: true, noLine: true, r: 5 }] })}</div>
</div><div class="prose">
<h3>Voorwaarden aan de randen</h3>
<p>Twee bijzondere klassen hebben een naam.</p></div>`);
    add(root, B('definitie', ' 5.2.2: natuurlijke splinefunctie', tex`<p>Een <b>natuurlijke splinefunctie</b> is een spline van oneven graad \(k=2m+1\), met \(m\ge1\), waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)=0\quad\text{voor}\quad j=m+1,\dots,2m. \tag{5.1}$$`));
    add(root, B('definitie', ' 5.2.3: periodieke splinefunctie', tex`<p>Een <b>periodieke splinefunctie</b> is een spline waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\dots,k-1. \tag{5.2}$$`));
    add(root, tex`<div class="prose"><p>Voor een kubische natuurlijke spline is \(m=1\), dus \(s''(a)=s''(b)=0\). Periodieke splines dienen onder meer voor gesloten krommen.</p><h2>Over het voorstellen van splinefuncties</h2>
<p>De meest voor de hand liggende voorstelling is een veelterm per interval,</p>$$p_i(x)=a_{i0}+a_{i1}x+\dots+a_{ik}x^k. \tag{5.3}$$
<p>Hoeveel coëfficiënten kan je vrij kiezen?</p>
<ul><li>Er zijn \(n\) deelintervallen, dus \(n(k+1)\) coëfficiënten.</li>
<li>In elk van de \(n-1\) inwendige knooppunten gelden \(k\) voorwaarden: gelijke waarden en gelijke afgeleiden tot orde \(k-1\).</li></ul>
<p>Er blijven</p>$$n(k+1)-(n-1)k=n+k$$
<p>vrijheidsgraden over.</p></div>`);
    add(root, B('stelling', ' 5.2.1', tex`<p>De vectorruimte van de splinefuncties van graad \(k\) met knooppunten \(t_0,t_1,\dots,t_n\) heeft dimensie \(n+k\).</p>`));
    add(root, tex`<div class="prose"><div class="scroll-x"><table class="data" aria-label="Dimensie van enkele splineruimten"><thead><tr><th>\(n\)</th><th>\(k\)</th><th>dimensie</th><th>klopt met</th></tr></thead><tbody>
<tr><td>3</td><td>1</td><td>4</td><td>de vier punten hierboven</td></tr>
<tr><td>4</td><td>3</td><td>7</td><td></td></tr>
<tr><td>1</td><td>\(k\)</td><td>\(k+1\)</td><td>één veelterm</td></tr></tbody></table></div>
<p>Een natuurlijke kubische spline met \(n=4\) heeft twee voorwaarden extra, dus nog 5 vrijheidsgraden. Dat zijn precies de 5 interpolatievoorwaarden in \(t_0,\dots,t_4\).</p>${dimensieFiguren()}
<h2>Een basis met afgeknotte machten</h2>
<p>Start met een veelterm in het eerste interval.</p>$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k,\qquad x\in[t_0,t_1). \tag{5.4}$$
<p>Op de eerste twee intervallen samen is \(s(x)\) die veelterm plus een correctie.</p>$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k+q_k(x),\qquad x\in[t_0,t_2). \tag{5.5}$$
<p>De correctie \(q_k(x)\) is nul in \([t_0,t_1)\) en een veelterm van graad \(k\) in \([t_1,t_2)\). De afgeleiden van \(s(x)\) tot en met orde \(k-1\) zijn continu, dus</p>$$q_k^{(j)}(t_1)=0\quad\text{voor}\quad j=0,\dots,k-1.$$
<p>Op \([t_1,t_2)\) heeft \(q_k\) dus een \(k\)-voudig nulpunt in \(t_1\), en is ze een veelvoud van \((x-t_1)^k\). Zo krijg je een <b>afgeknotte machtsfunctie</b>,</p>$$\begin{aligned}&q_k(x)=c_1(x-t_1)_+^k\quad\text{met}\\&(x-t_1)_+^k=\begin{cases}0&\text{als }x\le t_1,\\(x-t_1)^k&\text{als }x\gt t_1.\end{cases}\end{aligned} \tag{5.6}$$
<p>met \(c_1\) vrij. Links van het knooppunt is ze nul, rechts een gewone macht. De figuur toont \(k=0,1,2,3\) met \(t_1=1\) (Figuur 5.2 van de cursus).</p></div>`);
    {
      const T1 = 1, X0 = 0, X1 = 2.2, cell = k => {
        const top = Math.pow(X1 - T1, k) * 1.08;
        return `<div style="min-width:0"><p style="margin:2px 0 0;text-align:center;font-weight:600">k = ${k}, sprong in ${['f', 'f′', 'f″', 'f‴'][k]}</p>${ui.plot({
          x: [X0, X1], y: [-0.06 * top, top], width: 340, height: 160, xticks: [0, 0.5, 1, 1.5, 2], aria: `afgeknotte macht (x − 1)₊ tot de macht ${k}`,
          series: [{ pts: [[T1, -1], [T1, 99]], color: 'var(--muted)', dash: '3 4', width: 1 }, ...tpSeries(T1, k, X0, X1, { color: 'var(--accent)' })] })}</div>`;
      };
      add(root, tex`<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px">${[0, 1, 2, 3].map(cell).join('')}</div></figure>`);
    }
    add(root, tex`<div class="prose"><p>Kijk in het knooppunt.</p>
<ul><li>\(k=0\): de functie zelf springt van 0 naar 1.</li>
<li>\(k=1\): de functie loopt door, maar de helling springt. Dat zie je als een knik.</li>
<li>\(k=2\): ook de helling loopt door, enkel de tweede afgeleide springt. Je ziet geen knik meer.</li></ul>
<p>In het algemeen is</p>$$\frac{\mathrm d^j}{\mathrm dx^j}(x-t_1)_+^k=\frac{k!}{(k-j)!}\,(x-t_1)_+^{k-j},\qquad j=0,\dots,k.$$
<p>Voor \(j\lt k\) is dat continu in \(t_1\). Voor \(j=k\) blijft \(k!\,(x-t_1)_+^0\) over, een sprong van 0 naar \(k!\). Dat is precies wat \(q_k\) moest doen.</p></div>`);
    add(root, tex`<div class="prose"><p>Herhaal dat voor elk volgend interval. Dan krijg je</p>
$$s(x)=\sum_{i=0}^ka_ix^i+\sum_{i=1}^{n-1}c_i(x-t_i)_+^k. \tag{5.7}$$
<p>met maar \(n+k\) coëfficiënten, het kleinst mogelijke aantal. De functies</p>$$1,\ x,\ x^2,\ \dots,\ x^k,\ (x-t_1)_+^k,\ \dots,\ (x-t_{n-1})_+^k \tag{5.8}$$
<p>vormen dus een basis van de splineruimte. Op dezelfde manier is ook</p>
$$1,\ x,\ x^2,\ \dots,\ x^k,\ (t_1-x)_+^k,\ \dots,\ (t_{n-1}-x)_+^k \tag{5.9}$$
<p>een basis is.</p>
<p>De coëfficiënt \(c_i\) is de sprong van \(s^{(k)}\) in \(t_i\), gedeeld door \(k!\).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(k=1\) en knooppunten \(0,1,2\), met \(s(0)=0\), \(s(1)=1\) en \(s(2)=0\).</p>
$$s(x)=a_0+a_1x+c_1(x-1)_+$$
<h4>1. Vul de punten in</h4>
<p>\(a_0=0\), \(a_1=1\) en \(2+c_1=0\), dus \(c_1=-2\).</p><div style="max-width:420px">${ui.plot({ x: [0, 2], y: [-0.2, 2.2], xlabel: 'x', height: 220, xticks: [0, 0.5, 1, 1.5, 2], aria: 'de spline x min 2 keer de afgeknotte macht in 1: de helling springt van plus 1 naar min 1', series: [
  { pts: [[1, 1], [2, 2]], color: 'var(--muted)', width: 1.6, dash: '5 4' },
  { pts: [[0, 0], [1, 1], [2, 0]], color: 'var(--accent)', width: 2.8 },
  { pts: [[0, 0], [1, 1], [2, 0]], color: 'var(--hot)', marker: true, noLine: true, r: 5 }] })}</div>
<p><b>Besluit.</b> \(c_1=-2\) is precies de sprong van de helling, van \(+1\) naar \(-1\).</p></div>`);
    add(root, tex`<div class="prose"><p>De basissen (5.8) en (5.9) zijn verre van orthogonaal. Rechts van \(t_{i+1}\) lijken \((x-t_i)_+^k\) en \((x-t_{i+1})_+^k\) sterk op elkaar. Dat geeft numerieke instabiliteit, dus (5.7) wordt in de praktijk weinig gebruikt.</p></div>`);
    {
      const ts = [1, 2, 3, 4, 5], xs = linspace(0, 6, 241);
      const tint = i => `color-mix(in srgb, var(--accent) ${100 - i * 15}%, var(--warm))`;
      add(root, tex`<figure class="fig-plot">${ui.plot({ x: [0, 6], y: [-0.04, 1.06], xlabel: 'x', height: 220, aria: 'vijf afgeknotte machten van graad 3, geschaald',
        series: ts.map((t, i) => ({ pts: xs.map(x => [x, tpow(x, t, 3) / Math.pow(6 - t, 3)]), color: tint(i), width: 2.2, label: `(x − ${t})₊³` })) })}</figure>`);
    }
    ui.quiz(root, { q: 'Hoeveel vrijheidsgraden heeft een natuurlijke kubische spline met knooppunten 0, 1, …, 6?',
      opts: ['7', '9', '10'], correct: 0, why: 'Met n = 6 intervallen en k = 3 is de dimensie n + k = 9. Natuurlijk legt s″(a) = s″(b) = 0 op, dus blijven er 9 − 2 = 7. Dat zijn precies de 7 interpolatievoorwaarden in de knooppunten.' });
  },
});
