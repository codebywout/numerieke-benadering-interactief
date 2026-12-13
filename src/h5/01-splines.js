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
function splineSchets(delen, knopen, tekst, open = []) {
  const W = 200, H = 90, punten = delen.map(([a, b, f]) => linspace(a, b - 1e-9, 80).map(x => [x, f(x)])), alle = punten.flat();
  const x0 = Math.min(...alle.map(p => p[0])), x1 = Math.max(...alle.map(p => p[0]));
  const y0 = Math.min(...alle.map(p => p[1])), y1 = Math.max(...alle.map(p => p[1]));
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

/* periodieke kubische spline door ys op de knooppunten 0, 1, …, n−1 (periode n) */
function periodiekeSpline(ys) {
  const n = ys.length, at = (v, i) => v[((i % n) + n) % n], M = new Array(n).fill(0);
  for (let it = 0; it < 60; it++) for (let i = 0; i < n; i++) M[i] = (6 * (at(ys, i + 1) - 2 * ys[i] + at(ys, i - 1)) - at(M, i - 1) - at(M, i + 1)) / 4;
  return x => { const i = Math.floor(x), b = x - i, a = 1 - b; return a * at(ys, i) + b * at(ys, i + 1) + ((a * a * a - a) * at(M, i) + (b * b * b - b) * at(M, i + 1)) / 6; };
}

lessons.push({
  id: 'h5-splines', title: 'Splinefuncties',
  lead: 'Wat doe je als één veelterm gaat slingeren? Knip het interval in stukken, neem op elk stuk een veelterm van lage graad en plak die glad aan elkaar. Dat is een spline, en de splines van graad k vormen een ruimte van dimensie n + k.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Inleiding</h2>
<p>Soms heeft een continue of discrete functie die je wil benaderen een heel verschillend karakter in verschillende delen van het interval. Op sommige plaatsen is ze sterk veranderlijk of oscillerend, elders eerder vlak en zacht verlopend. Of ze bestaat uit gladde stukken die aan elkaar gekoppeld zijn. Dan is de functie wel continu, maar kunnen haar afgeleiden sterke discontinuïteiten vertonen.</p>
${verloopFiguurtjes()}
<p>Veeltermen of goniometrische functies zijn dan geen goede benaderingsfuncties. Voor een goede nauwkeurigheid zou je een zeer hoge graad nodig hebben, of zeer veel goniometrische functies, ook hoogfrequente. Dat kost veel rekentijd en geeft een sterke voortplanting van afrondingsfouten. Bovendien schommelen veeltermen van hoge graad die discrete functies interpoleren of benaderen vaak sterk tussen de meetwaarden. Ook dat is een reden om naar andere benaderingsfuncties te zoeken.</p>
<p>Daarom splits je het benaderingsinterval in deelintervallen. Op elk deelinterval zoek je een veeltermbenadering van lagere graad. En je koppelt de benaderingen op de gepaste manier aan elkaar, met de gepaste graad van continuïteit. Wil je bijvoorbeeld een benadering zonder zichtbare knikken, dan moeten de afgeleiden tot en met orde twee continu zijn in de grenspunten. Het oog ziet immers discontinuïteiten in de kromming, dus in de tweede afgeleide. Heeft de functie ergens een duidelijke knik, dan eis je in dat punt enkel continuïteit, zodat ook de benadering daar een knik heeft.</p>
<p>Zo'n aaneenkoppeling van veeltermen heet een <b>splinefunctie</b>. Het Engelse "spline" betekent lat, strooklat of elastische tekenlat. Tekenaars gebruikten zo'n lat vroeger om vloeiende lijnen door een stel punten te tekenen.</p>
${tekenlatFiguur()}</div>`);
    add(root, tex`<div class="prose"><h2>Definitie van splinefunctie</h2>
<p>In de literatuur bestaan verschillende gelijkwaardige definities van splinefuncties. We vertrekken van de zogenaamde beschrijvende definitie.</p></div>`);
    add(root, B('definitie', ' 5.2.1: splinefunctie', tex`<p>Zij een strikt stijgende rij reële getallen gegeven, met</p>
$$a=t_0\lt t_1\lt t_2\lt\dots\lt t_{n-1}\lt t_n=b.$$
<p>Een <b>splinefunctie</b> \(s(x)\) van graad \(k\gt0\) (of orde \(k+1\)) met knooppunten \(t_0,t_1,\dots,t_n\) is een functie op \([a,b]\) met de volgende eigenschappen.</p>
<ol><li>In elk interval \([t_{i-1},t_i]\) is \(s(x)\) een veelterm van graad \(k\) of lager.</li>
<li>De functie \(s(x)\) en haar afgeleiden tot en met orde \(k-1\) zijn continu in \([a,b]\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Enkele opmerkingen.</p>
<ul><li>Je kan ook splinefuncties van graad nul definiëren. Dan laat je de tweede voorwaarde vallen. In de eerste voorwaarde vervang je het gesloten interval \([t_{i-1},t_i]\) door het halfopen interval \([t_{i-1},t_i)\). De waarde \(s(b)\) is dan onbepaald, of moet je apart definiëren. Een spline van graad nul is dus een trapfunctie.${schetsGraad(0)}</li>
<li>Een spline van graad één is een continue gebroken lijn, met breekpunten in de knooppunten \(t_1,\dots,t_{n-1}\).${schetsGraad(1)}</li>
<li>Een spline van graad twee heet een kwadratische spline. Ze bestaat uit parabolen, aan elkaar gekoppeld in de knooppunten \(t_1,\dots,t_{n-1}\), zodat de afgeleiden van twee naburige parabolen daar gelijk zijn.${schetsGraad(2)}</li>
<li>Voor visueel vloeiende krommen moeten ook de krommingen van twee naburige veeltermen gelijk zijn in hun gemeenschappelijk knooppunt. Daarvoor heb je splines van graad drie of hoger nodig. Splines van graad drie heten kubische splines.${schetsGraad(3)}</li>
<li>Elke veelterm van graad \(k\) op \([a,b]\) is ook een spline van graad \(k\). In het algemeen wordt een spline van graad \(k\) wel door een andere veelterm gegeven in elk deelinterval. Heeft \(s^{(k)}(x)\) een discontinuïteit in het inwendig knooppunt \(t_i\), dan heet \(t_i\) een <b>actief knooppunt</b>. Een veelterm is een spline zonder actieve knooppunten.${schetsActief()}</li>
<li>De definitie vraagt een strikt stijgende rij knooppunten. Later zwakken we dat af en laten we samenvallende knooppunten toe, met \(t_{i-1}\lt t_i=\dots=t_{i+l}\lt t_{i+l+1}\) voor \(l\le k\). In zo'n \((l+1)\)-voudig knooppunt eist men enkel continue afgeleiden tot en met orde \(k-l-1\). Door knooppunten te laten samenvallen krijg je splines die minder glad zijn.${schetsSamenvallend()}</li></ul>
<p>Een voorbeeld van graad 1. Neem de knooppunten \(0,1,2,3\) en de punten \((0,1)\), \((1,0)\), \((2,2)\) en \((3,1)\). Op elk deelinterval is \(s\) de rechte door de twee eindpunten.</p>
$$s(x)=\begin{cases}1-x,&0\le x\le1,\\2x-2,&1\le x\le2,\\4-x,&2\le x\le3.\end{cases}$$
<p>In \(x=1\) geven beide stukken 0, maar de hellingen zijn \(-1\) en \(2\). De spline is continu, maar niet continu afleidbaar. Op het laatste stuk staat in de cursus \(5-x\). Dat gaat niet door \((2,2)\), dus het moet \(4-x\) zijn.</p>
<div style="max-width:420px">${ui.plot({ x: [0, 3], y: [-0.2, 2.3], xlabel: 'x', height: 200, xticks: [0, 1, 2, 3], aria: 'de lineaire spline door vier punten', series: [
  { pts: [[0, 1], [1, 0], [2, 2], [3, 1]], color: 'var(--accent)', width: 2.6, label: 's(x)' },
  { pts: [[0, 1], [1, 0], [2, 2], [3, 1]], color: 'var(--hot)', marker: true, noLine: true, r: 4.5 }] })}</div>
<p>Een voorbeeld van graad 2. Neem op \([0,2]\) het knooppunt 1 en \(p_1(x)=x^2\) op \([0,1]\). Dan moet \(p_2(1)=1\) en \(p_2'(1)=2\), dus \(p_2(x)=1+2(x-1)+c(x-1)^2\) met \(c\) vrij. Voor \(c=1\) is \(p_2=x^2\), en het knooppunt is niet actief. Voor \(c\ne1\) springt \(s''\) in \(x=1\) van 2 naar \(2c\).</p>
<div style="max-width:420px">${ui.plot({ x: [0, 2], y: [-0.2, 4.2], xlabel: 'x', height: 220, xticks: [0, 0.5, 1, 1.5, 2], aria: 'kwadratische splines met c gelijk aan 1 en c gelijk aan min 1', series: [
  { pts: linspace(0, 1, 60).map(x => [x, x * x]), color: 'var(--accent)', width: 2.8, label: 'p₁(x) = x²' },
  { pts: linspace(1, 2, 60).map(x => [x, x * x]), color: 'var(--ok)', width: 2.4, label: 'c = 1: niet actief' },
  { pts: linspace(1, 2, 60).map(x => [x, 1 + 2 * (x - 1) - (x - 1) ** 2]), color: 'var(--warm)', width: 2.4, dash: '6 4', label: 'c = −1: actief' },
  { pts: [[1, 1]], color: 'var(--hot)', marker: true, noLine: true, r: 5, label: 'knooppunt' }] })}</div>
<p>Aan de randen kan je nog voorwaarden opleggen. Twee bijzondere klassen verdienen een naam.</p></div>`);
    add(root, B('definitie', ' 5.2.2: natuurlijke splinefunctie', tex`<p>Een <b>natuurlijke splinefunctie</b> is een spline van oneven graad \(k=2m+1\), met \(m\ge1\), waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)=0\quad\text{voor}\quad j=m+1,\dots,2m. \tag{5.1}$$`));
    add(root, tex`<div class="prose"><div style="max-width:560px">${(() => {
  const xs = [1, 2, 3, 4, 5], ys = [0.8, 2.2, 1.1, 2.0, 1.4], s = naturalCubic(xs, ys), h = 1e-4;
  const d2 = x => (x - h < 1 || x + h > 5) ? 0 : (s(x + h) - 2 * s(x) + s(x - h)) / (h * h);
  const punten = linspace(1, 5, 241);
  return ui.plot({ x: [1, 5], y: [0.3, 2.8], height: 200, xticks: [1, 2, 3, 4, 5], aria: 'een natuurlijke kubische spline', series: [
    { pts: punten.map(x => [x, s(x)]), color: 'var(--accent)', width: 2.8, label: 's(x)' },
    { pts: xs.map((x, i) => [x, ys[i]]), color: 'var(--hot)', marker: true, noLine: true, r: 4.5 }] })
    + ui.plot({ x: [1, 5], y: [-9, 9], xlabel: 'x', height: 170, xticks: [1, 2, 3, 4, 5], aria: 'de tweede afgeleide is nul in de randpunten', series: [
    { pts: punten.map(x => [x, d2(x)]), color: 'var(--warm)', width: 2.4, label: 's″(x)' },
    { pts: [[1, 0], [5, 0]], color: 'var(--hot)', marker: true, noLine: true, r: 5.5, label: 's″ = 0 in a en b' }] });
})()}</div></div>`);
    add(root, B('definitie', ' 5.2.3: periodieke splinefunctie', tex`<p>Een <b>periodieke splinefunctie</b> is een spline waarvoor</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\dots,k-1. \tag{5.2}$$`));
    add(root, tex`<div class="prose"><p>Voor een kubische natuurlijke spline is \(m=1\), dus \(s''(a)=s''(b)=0\). Periodieke splines gebruikt men bijvoorbeeld om gesloten krommen te modelleren.</p>
<div style="max-width:560px">${(s => ui.plot({ x: [0, 8], y: [0, 2.8], xlabel: 'x', height: 210, xticks: [0, 4, 8], aria: 'een periodieke kubische spline over twee periodes', series: [
  { pts: linspace(0, 4, 160).map(x => [x, s(x)]), color: 'var(--accent)', width: 2.8, label: 'één periode [a, b]' },
  { pts: linspace(4, 8, 160).map(x => [x, s(x)]), color: 'var(--muted)', width: 2.2, dash: '6 4', label: 'herhaling' },
  { pts: [0, 4, 8].map(x => [x, s(x)]), color: 'var(--hot)', marker: true, noLine: true, r: 5, label: 'zelfde waarde, helling en kromming' }] }))(periodiekeSpline([1.2, 2.3, 0.7, 1.6]))}</div>
<h2>Over het voorstellen van splinefuncties</h2>
<p>Je kan een spline op verschillende manieren voorstellen. De meest voor de hand liggende is een veelterm per interval,</p>
$$p_i(x)=a_{i0}+a_{i1}x+\dots+a_{ik}x^k. \tag{5.3}$$
<p>Hoeveel coëfficiënten kan je vrij kiezen, en hoeveel liggen vast door de definitie? De knooppunten verdelen \([a,b]\) in \(n\) deelintervallen. Er zijn dus \(n(k+1)\) coëfficiënten. In elk van de \(n-1\) inwendige knooppunten leg je \(k\) voorwaarden op, gelijke waarden en gelijke afgeleiden tot orde \(k-1\). Er blijven</p>
$$n(k+1)-(n-1)k=n+k$$
<p>vrijheidsgraden over.</p></div>`);
    add(root, B('stelling', ' 5.2.1', tex`<p>De vectorruimte van de splinefuncties van graad \(k\) met knooppunten \(t_0,t_1,\dots,t_n\) heeft dimensie \(n+k\).</p>`));
    add(root, tex`<div class="prose"><p>Een paar gevallen. Met \(n=3\) en \(k=1\) is de dimensie 4. Dat klopt met het voorbeeld hierboven, waar vier punten de lineaire spline vastlegden. Met \(n=4\) en \(k=3\) is de dimensie 7. Met \(n=1\) heb je één veelterm, en de dimensie is \(k+1\). Een natuurlijke kubische spline met \(n=4\) heeft twee voorwaarden extra, dus nog 5 vrijheidsgraden. Dat zijn precies de 5 interpolatievoorwaarden in \(t_0,\dots,t_4\).</p>
<h2>Een basis met afgeknotte machten</h2>
<p>Om een basis voor de splineruimte te vinden, start je met de klassieke veeltermvoorstelling in het eerste interval.</p>
$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k,\qquad x\in[t_0,t_1). \tag{5.4}$$
<p>Daarna zoek je een voorschrift voor \(s(x)\) dat geldt op de eerste twee intervallen samen. Je schrijft \(s(x)\) als de veelterm uit (5.4) plus een nog te bepalen correctieterm.</p>
$$s(x)=a_0+a_1x+a_2x^2+\dots+a_kx^k+q_k(x),\qquad x\in[t_0,t_2). \tag{5.5}$$
<p>De functie \(q_k(x)\) moet aan een reeks voorwaarden voldoen. Ze is identiek nul in \([t_0,t_1)\). Ze is een veelterm van graad \(k\) in \([t_1,t_2)\). En opdat de afgeleiden van \(s(x)\) tot en met orde \(k-1\) continu zouden zijn, moet</p>
$$q_k^{(j)}(t_1)=0\quad\text{voor}\quad j=0,\dots,k-1.$$
<p>Die voorwaarden leggen \(q_k\) volledig vast. Op \([t_1,t_2)\) is \(q_k\) een veelterm van graad \(k\) met een \(k\)-voudig nulpunt in \(t_1\), dus een veelvoud van \((x-t_1)^k\). Dus is \(q_k\) evenredig met een <b>afgeknotte machtsfunctie</b>,</p>
$$\begin{aligned}&q_k(x)=c_1(x-t_1)_+^k\quad\text{met}\\&(x-t_1)_+^k=\begin{cases}0&\text{als }x\le t_1,\\(x-t_1)^k&\text{als }x\gt t_1.\end{cases}\end{aligned} \tag{5.6}$$
<p>De constante \(c_1\) is een vrije parameter. Hoe ziet zo'n afgeknotte macht eruit? Links van het knooppunt is ze identiek nul. Rechts ervan is ze een gewone macht \((x-t_1)^k\). De figuur toont de vier gevallen \(k=0,1,2,3\) met \(t_1=1\), zoals Figuur 5.2 van de cursus.</p></div>`);
    {
      const T1 = 1, X0 = 0, X1 = 2.2, cell = k => {
        const top = Math.pow(X1 - T1, k) * 1.08;
        return `<div style="min-width:0"><p style="margin:2px 0 0;text-align:center;font-weight:600">k = ${k}, sprong in ${['f', 'f′', 'f″', 'f‴'][k]}</p>${ui.plot({
          x: [X0, X1], y: [-0.06 * top, top], width: 340, height: 160, xticks: [0, 0.5, 1, 1.5, 2], aria: `afgeknotte macht (x − 1)₊ tot de macht ${k}`,
          series: [{ pts: [[T1, -1], [T1, 99]], color: 'var(--muted)', dash: '3 4', width: 1 }, ...tpSeries(T1, k, X0, X1, { color: 'var(--accent)' })] })}</div>`;
      };
      add(root, tex`<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:4px 16px">${[0, 1, 2, 3].map(cell).join('')}</div><figcaption>De afgeknotte machten \((x-1)_+^k\) voor \(k=0,1,2,3\). De stippellijn is het knooppunt \(t_1=1\). Bij \(k=0\) hoort \(x=1\) nog bij het stuk waar de functie nul is (het volle bolletje). Boven elke grafiek staat welke afgeleide in het knooppunt springt.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose"><p>Kijk naar wat er in het knooppunt gebeurt. Bij \(k=0\) springt de functie zelf van 0 naar 1. Bij \(k=1\) loopt de functie door, maar de helling springt van 0 naar 1. Dat zie je als een knik. Bij \(k=2\) loopt ook de helling door, en zie je geen knik meer. Toch springt de tweede afgeleide nog. In het algemeen is de \(j\)-de afgeleide</p>
$$\frac{\mathrm d^j}{\mathrm dx^j}(x-t_1)_+^k=\frac{k!}{(k-j)!}\,(x-t_1)_+^{k-j},\qquad j=0,\dots,k.$$
<p>Voor \(j\lt k\) is dat weer een afgeknotte macht met een positieve exponent, dus continu in \(t_1\). Voor \(j=k\) blijft \(k!\,(x-t_1)_+^0\) over, een sprong van 0 naar \(k!\). Dat is precies wat \(q_k\) moest doen. De demo toont alle afgeleiden naast elkaar.</p>
<h2>Demo, hoe glad is een afgeknotte macht?</h2>
<p><b>De vraag.</b> Neem \(f(x)=(x-t)_+^k\). Hoeveel afgeleiden van \(f\) lopen in het knooppunt \(t\) nog door? Welke afgeleide springt, en hoe groot is de sprong voor \(k=3\)?</p>
<p><b>Wat je ziet.</b> De functie \(f\) en al haar afgeleiden tot orde \(k\), elk in een eigen grafiek. Een groene rand betekent dat die afgeleide in \(t\) doorloopt. Een rode rand betekent dat ze springt.</p>
<p><b>Probeer dit.</b> Verander de graad \(k\) en kijk welke grafiek rood wordt. Schuif ook het knooppunt \(t\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let k = 2, t = 1;
      const X0 = 0, X1 = 3, NAME = ['f', 'f′', 'f″', 'f‴'];
      const draw = () => {
        let h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px 12px;margin-top:4px">';
        for (let j = 0; j <= k; j++) {
          const fac = FACT(k) / FACT(k - j), top = Math.max(fac * Math.pow(X1 - t, k - j), 0.5) * 1.08, jump = j === k;
          const col = jump ? 'var(--hot)' : 'var(--ok)';
          h += `<div style="min-width:0;border:2px solid ${col};border-radius:10px;padding:2px 6px 0"><p style="margin:4px 0 0;text-align:center;line-height:1.3"><span style="font-weight:600">${NAME[j]}(x) = ${fac === 1 ? '' : fac + ' · '}(x − t)₊${k - j === 1 ? '' : sup(k - j)}</span><br><span style="font-size:13px;font-weight:600;color:${col}">${jump ? `springt in t van 0 naar ${fac}` : 'loopt door in t'}</span></p>${ui.plot({
            x: [X0, X1], y: [-0.06 * top, top], width: 340, height: 140, aria: `afgeleide van orde ${j}`,
            series: [{ pts: [[t, -99], [t, 999]], color: 'var(--muted)', dash: '3 4', width: 1 }, ...tpSeries(t, k - j, X0, X1, { c: fac, color: col })] })}</div>`;
        }
        h += '</div>';
        const ok = k === 3, door = NAME.slice(0, k).join(', ').replace(/, ([^,]*)$/, ' en $1');
        out.innerHTML = h + DEMO.note(k === 0
          ? 'Voor k = 0 springt de functie zelf al van 0 naar 1. Ze is niet eens continu.'
          : `Voor k = ${k} ${k === 1 ? 'loopt f' : `lopen ${door}`} door in t = ${nl(t, 1)}. De ${k === 1 ? 'eerste' : k === 2 ? 'tweede' : 'derde'} afgeleide springt van 0 naar ${k}! = ${FACT(k)}.${ok ? ' Een afgeknotte macht van graad 3 is dus twee keer continu afleidbaar.' : ''}`, ok);
      };
      ui.slider(c, { label: 'graad k', min: 0, max: 3, step: 1, value: 2, fmt: v => String(v) }, v => { k = v; draw(); });
      const sk = c.lastElementChild;
      ui.slider(c, { label: 'knooppunt t', min: 0.5, max: 2.5, step: 0.1, value: 1, fmt: v => nl(v, 1) }, v => { t = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sk, 3));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(k=3\) lopen \(f\), \(f'\) en \(f''\) door in \(t\). De derde afgeleide springt van 0 naar \(3!=6\). Een afgeknotte macht van graad \(k\) heeft dus continue afgeleiden tot en met orde \(k-1\), en dat is precies de gladheid die een spline van graad \(k\) in een knooppunt nodig heeft. Waar het knooppunt ligt, verandert daar niets aan. De hele grafiek schuift gewoon mee.</p>
<p>Herhaal de redenering voor drie intervallen, dan vier, enzovoort. Uiteindelijk krijg je een zeer compacte voorstelling.</p>
$$s(x)=\sum_{i=0}^ka_ix^i+\sum_{i=1}^{n-1}c_i(x-t_i)_+^k. \tag{5.7}$$
<p>Formule (5.7) bevat maar \(n+k\) coëfficiënten, en dat is het kleinst mogelijke aantal. Het stel lineair onafhankelijke functies</p>
$$1,\ x,\ x^2,\ \dots,\ x^k,\ (x-t_1)_+^k,\ \dots,\ (x-t_{n-1})_+^k \tag{5.8}$$
<p>is dus een basis van de splineruimte. Met een gelijkaardige redenering toon je aan dat ook</p>
$$1,\ x,\ x^2,\ \dots,\ x^k,\ (t_1-x)_+^k,\ \dots,\ (t_{n-1}-x)_+^k \tag{5.9}$$
<p>een basis is.</p>
<p>De coëfficiënt \(c_i\) heeft een eenvoudige betekenis. Hij is de sprong van \(s^{(k)}\) in \(t_i\), gedeeld door \(k!\). Neem bijvoorbeeld de knooppunten \(0,1,2\) met \(k=1\), en eis \(s(0)=0\), \(s(1)=1\) en \(s(2)=0\). Met \(s(x)=a_0+a_1x+c_1(x-1)_+\) volgt \(a_0=0\), \(a_1=1\) en \(2+c_1=0\). Dus \(c_1=-2\), en dat is precies de sprong van de helling van \(+1\) naar \(-1\).</p>
<h2>Demo, een spline als som van afgeknotte machten</h2>
<p><b>De vraag.</b> Neem het voorbeeld hierboven, met \(a_0=0\) en \(a_1=1\) al ingevuld. Dan is \(s(x)=x+c_1(x-1)_+\). Zoek \(c_1\) zodat ook \(s(2)=0\).</p>
<p><b>Wat je ziet.</b> De rechte \(x\) (grijs gestippeld), de correctieterm \(c_1(x-1)_+\) (oranje gestippeld) en hun som \(s(x)\) (blauw). De rode punten zijn de drie voorwaarden.</p>
<p><b>Probeer dit.</b> Schuif \(c_1\). Links van 1 verandert er niets, want daar is de correctieterm nul. Rechts van 1 kantelt de spline. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let c1 = -0.5;
      const draw = () => {
        const s2 = 2 + c1, ok = Math.abs(c1 + 2) < 1e-9;
        out.innerHTML = ui.plot({ x: [0, 2], y: [-1.2, 2.2], xticks: [0, 0.5, 1, 1.5, 2], xlabel: 'x', height: 230, aria: 'spline als som van x en een afgeknotte macht',
          series: [{ pts: [[1, -9], [1, 9]], color: 'var(--muted)', dash: '3 4', width: 1 },
            { pts: [[0, 0], [2, 2]], color: 'var(--muted)', dash: '5 4', width: 1.6, label: 'x' },
            ...tpSeries(1, 1, 0, 2, { c: c1, color: 'var(--warm)', dash: '5 4', label: 'c₁(x − 1)₊' }).map(se => ({ ...se, width: 1.8 })),
            { pts: [[0, 0], [1, 1], [2, s2]], color: ok ? 'var(--ok)' : 'var(--accent)', width: 2.6, label: 's(x)' },
            { pts: [[0, 0], [1, 1], [2, 0]], color: 'var(--hot)', marker: true, noLine: true, r: 4.5, label: 'voorwaarden' }] })
          + DEMO.note(ok
            ? 'Gevonden. Met c₁ = −2 is s(2) = 0. De helling springt in x = 1 van 1 naar −1, een sprong van −2 = c₁ · 1!.'
            : `Met c₁ = ${nl(c1, 1)} is s(2) = ${nl(s2, 1)}. De helling springt in x = 1 van 1 naar ${nl(1 + c1, 1)}.`, ok);
      };
      const sl = ui.slider(c, { label: 'c₁', min: -3, max: 1, step: 0.1, value: c1, fmt: v => nl(v, 1) }, v => { c1 = Math.round(v * 10) / 10; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, -2));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Elke afgeknotte macht in (5.7) werkt als een scharnier in haar knooppunt. Ze laat alles links ervan ongemoeid en verandert alleen de \(k\)-de afgeleide rechts ervan. De coëfficiënt \(c_i\) zegt hoeveel. Bij \(k=1\) is dat de sprong van de helling.</p>
<p>Met de ervaring uit hoofdstuk 4 vermoed je dat de basissen (5.8) en (5.9) verre van orthogonaal zijn. Dat klopt. Rechts van \(t_{i+1}\) lijken \((x-t_i)_+^k\) en \((x-t_{i+1})_+^k\) sterk op elkaar, en elke functie leeft op het hele stuk rechts van haar knooppunt. Bij berekeningen geeft dat numerieke instabiliteit. De voorstelling (5.7) wordt in de praktijk dan ook weinig gebruikt.</p></div>`);
    {
      const ts = [1, 2, 3, 4, 5], xs = linspace(0, 6, 241);
      const tint = i => `color-mix(in srgb, var(--accent) ${100 - i * 15}%, var(--warm))`;
      add(root, tex`<figure class="fig-plot">${ui.plot({ x: [0, 6], y: [-0.04, 1.06], xlabel: 'x', height: 220, aria: 'vijf afgeknotte machten van graad 3, geschaald',
        series: ts.map((t, i) => ({ pts: xs.map(x => [x, tpow(x, t, 3) / Math.pow(6 - t, 3)]), color: tint(i), width: 2.2, label: `(x − ${t})₊³` })) })}<figcaption>De afgeknotte machten \((x-t_i)_+^3\) met \(t_i=1,\dots,5\) op \([0,6]\), elk geschaald zodat ze in \(x=6\) gelijk is aan 1. Twee buren hebben bijna dezelfde vorm. Met het inproduct \(\int_0^6f(x)g(x)\,\mathrm dx\) is de hoek tussen \((x-1)_+^3\) en \((x-2)_+^3\) maar \(7.5^\circ\).</figcaption></figure>`);
    }
    ui.quiz(root, { q: 'Hoeveel vrijheidsgraden heeft een natuurlijke kubische spline met knooppunten 0, 1, …, 6?',
      opts: ['7', '9', '10'], correct: 0, why: 'Met n = 6 intervallen en k = 3 is de dimensie n + k = 9. Natuurlijk legt s″(a) = s″(b) = 0 op, dus blijven er 9 − 2 = 7. Dat zijn precies de 7 interpolatievoorwaarden in de knooppunten.' });
  },
});
