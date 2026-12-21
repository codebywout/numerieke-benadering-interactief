/* =====================================================================
   Hoofdstuk 5 · stap 3: Eigenschappen van B-splines (§5.3.3)
   ===================================================================== */
/* de B-splinebasis van Voorbeeld 5.1 (Figuren 5.4 en 5.5 van de cursus): k extra knooppunten aan elke kant, stap 0.1 */
function basisFiguur(k, titel) {
  const t = [0, 0.1, 0.3, 0.5, 0.8, 1], T = extend(t, k, 0.1), m = T.length - k - 1;
  const x0 = T[0], x1 = T[T.length - 1], xs = linspace(x0, x1, 601).concat(T).sort((u, v) => u - v);
  const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)'];
  const series = [0, 1].map(z => ({ pts: [[z, 0], [z, 1]], color: 'var(--muted)', width: 1.4, dash: '4 4' }));
  for (let j = 0; j < m; j++) series.push({ pts: xs.map(z => [z, Nrec(T, j, k + 1, z)]), color: cols[j % cols.length], width: 2.2 });
  series.push({ pts: t.map(z => [z, 0]), color: 'var(--ink)', marker: true, noLine: true, r: 4 });
  series.push({ pts: T.filter(z => z < 0 || z > 1).map(z => [z, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 4 }); /* de extra knooppunten */
  return '<figure class="fig-plot"><p style="margin:2px 0 0;text-align:center;font-weight:600">' + titel + '</p>'
    + ui.plot({ x: [x0 - 0.03, x1 + 0.03], y: [-0.07, 1.05], xlabel: 'x', height: 230, yticks: [0, 0.5, 1], aria: titel, series }) + '</figure>';
}

/* per eigenschap één zin en een schets om ze grafisch in te zien */
function zieSchets(k) {
  const T = Array.from({ length: k + 2 }, (_, i) => i);
  return x => (x < 0 || x >= k + 1 ? 0 : Nrec(T, 0, k + 1, x));
}
const zieRij = (zin, figuren) => '<div class="prose"><p>' + zin + '</p></div><div style="display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 10px">'
  + figuren.map(([titel, svg]) => '<div style="text-align:center;width:180px"><div style="font-weight:600;font-size:.92em">' + titel + '</div>' + svg + '</div>').join('') + '</div>';
/* schets van één bultje over [-0.5, x1], met de randen van de drager als rode punten */
const zieBult = (k, x1, tekst, vak) => splineSchets([[-0.5, x1, zieSchets(k)]], [[0, 0], [k + 1, 0]], tekst, [], vak || [-0.5, x1, -0.08, 1.05]);

/* twee hoedjes die samen 1 zijn: in x = 1.3 liggen de twee waarden op elkaar gestapeld */
function partitieSchets() {
  const X = x => 20 + x * 130, Y = y => 140 - y * 110;
  const lijn = (pts, stijl) => '<path d="' + pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ',' + Y(p[1])).join('') + '" style="fill:none;' + stijl + '"/>';
  const tekst = (x, y, t) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:currentColor;font-size:14px">' + t + '</text>';
  return '<svg viewBox="0 0 430 165" width="430" role="img" aria-label="op het interval van 1 tot 2 tellen de twee hoedjes op tot 1" style="display:block;max-width:100%;height:auto;margin:10px 0 16px">'
    + '<rect x="' + X(1) + '" y="' + Y(1) + '" width="130" height="110" style="fill:var(--accent);opacity:.1"/>'
    + lijn([[0, 0], [3, 0]], 'stroke:var(--muted);stroke-width:1')
    + lijn([[0, 0], [1, 1], [2, 0]], 'stroke:var(--warm);stroke-width:2.6')
    + lijn([[1, 0], [2, 1], [3, 0]], 'stroke:var(--ok);stroke-width:2.6')
    + lijn([[1.3, 0], [1.3, 0.7]], 'stroke:var(--warm);stroke-width:9')
    + lijn([[1.3, 0.7], [1.3, 1]], 'stroke:var(--ok);stroke-width:9')
    + lijn([[1, 1], [2, 1]], 'stroke:var(--accent);stroke-width:5;stroke-linecap:round')
    + tekst(X(1.5), Y(1) - 10, '1') + [0, 1, 2, 3].map(v => tekst(X(v), 158, v)).join('') + '</svg>';
}

/* boven N₀,₃, onder haar afgeleide als som van +N₀,₂ en −N₁,₂ (knooppunten 0, 1, 2, 3) */
function afgeleideSchets() {
  const X = x => 20 + x * 130, boven = y => 105 - y * 115, onder = y => 215 - y * 55;
  const lijn = (f, Y, stijl) => '<path d="' + linspace(0, 3, 301).map((x, i) => (i ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1)).join('') + '" style="fill:none;' + stijl + '"/>';
  const recht = (x1, y1, x2, y2, stijl) => '<path d="M' + x1 + ',' + y1 + 'L' + x2 + ',' + y2 + '" style="' + stijl + '"/>';
  const tekst = (x, y, t, anker = 'middle') => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:currentColor;font-size:13px">' + t + '</text>';
  const eerste = x => Math.max(0, 1 - Math.abs(x - 1)), tweede = x => -Math.max(0, 1 - Math.abs(x - 2));
  const as = 'stroke:var(--muted);stroke-width:1';
  return '<svg viewBox="0 0 430 295" width="430" role="img" aria-label="de kwadratische B-spline met daaronder haar afgeleide" style="display:block;max-width:100%;height:auto;margin:10px 0 16px">'
    + recht(X(1.5), boven(0.75), X(1.5), onder(0), 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 4')
    + recht(X(0), boven(0), X(3), boven(0), as) + recht(X(0), onder(0), X(3), onder(0), as)
    + lijn(x => (x >= 3 ? 0 : Nrec([0, 1, 2, 3], 0, 3, x)), boven, 'stroke:var(--accent);stroke-width:2.8')
    + lijn(x => eerste(x) + tweede(x), onder, 'stroke:var(--accent);stroke-width:3')
    + lijn(eerste, onder, 'stroke:var(--warm);stroke-width:2;stroke-dasharray:6 4')
    + lijn(tweede, onder, 'stroke:var(--ok);stroke-width:2;stroke-dasharray:6 4')
    + '<circle cx="' + X(1.5) + '" cy="' + boven(0.75) + '" r="4.5" style="fill:var(--hot)"/><circle cx="' + X(1.5) + '" cy="' + onder(0) + '" r="4.5" style="fill:var(--hot)"/>'
    + tekst(X(0), 30, 'N₀,₃', 'start') + tekst(X(0), 155, 'afgeleide', 'start')
    + [0, 1, 2, 3].map(v => tekst(X(v), 290, v)).join('') + '</svg>';
}

lessons.push({
  id: 'h5-bspline-eig', title: 'Eigenschappen van B-splines',
  lead: 'Waarom zijn B-splines zo handig? Ze leven elk op k + 1 intervallen, zijn daar positief, volgen uit een eenvoudige recursie en tellen overal op tot 1.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Eigenschappen van B-splines</h2>
<p>Met de differentietabel kan je \(M_{i,k+1}(x)\) en \(N_{i,k+1}(x)\) evalueren voor verschillende \(x\). De figuur toont de genormaliseerde B-splines \(N_{0,k+1}\) van graad \(k=1,2,3,4\) met de knooppunten \(0,1,2,\dots\).</p></div>`);
    {
      const xs = linspace(0, 5, 501), cell = k => {
        const T = Array.from({ length: k + 2 }, (_, i) => i);
        return `<div style="min-width:0"><p style="margin:6px 0 0;text-align:center;font-weight:600">graad ${k}</p>${ui.plot({
          x: [-0.1, 5.1], y: [-0.07, 1.08], width: 360, height: 180, xticks: [0, 1, 2, 3, 4, 5], yticks: [0, 0.5, 1], aria: `genormaliseerde B-spline van graad ${k}`,
          series: [{ pts: xs.map(x => [x, x >= k + 1 ? 0 : Nrec(T, 0, k + 1, x)]), color: 'var(--accent)', width: 3 },
            { pts: T.map(t => [t, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 4 }] })}</div>`;
      };
      add(root, `<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px 24px">${[1, 2, 3, 4].map(cell).join('')}</div></figure>`);
    }
    add(root, tex`<div class="prose"><p>We leiden nu hun eigenschappen af.</p></div>`);
    add(root, B('eigenschap', ' 5.1', tex`$$M_{i,1}(x)=\begin{cases}\dfrac1{t_{i+1}-t_i}&\text{voor }t_i\le x\lt t_{i+1},\\0&\text{elders,}\end{cases} \tag{5.23}$$
$$N_{i,1}(x)=\begin{cases}1&\text{voor }t_i\le x\lt t_{i+1},\\0&\text{elders.}\end{cases} \tag{5.24}$$`));
    add(root, P(tex`<p>Per definitie is</p>
$$M_{i,1}(x)=\Delta_t^1(t_i,t_{i+1})(t-x)_+^0=\frac{(t_{i+1}-x)_+^0-(t_i-x)_+^0}{t_{i+1}-t_i}.$$
<p>Hier is \((t-x)_+^0=0\) voor \(t\le x\) en \(1\) voor \(t\gt x\). Voor \(t_i\le x\lt t_{i+1}\) is de teller \(1-0=1\). Voor \(x\lt t_i\) is hij \(1-1=0\), en voor \(x\ge t_{i+1}\) is hij \(0-0=0\). Dat is (5.23). Met de definitie van \(N_{i,k+1}\) volgt (5.24) meteen.</p>`));
    add(root, zieRij('Zie het zo: graad 0 is een blokje van hoogte 1 op één interval.',
      [['', splineSchets([[0, 1, () => 0], [1, 2, () => 1], [2, 3, () => 0]], [[1, 1]], 'een blokje van hoogte 1 op het interval van 1 tot 2', [[2, 1]], [0, 3, -0.08, 1.15])]]));
    add(root, B('eigenschap', ' 5.2: lokale drager', tex`$$\begin{aligned}&M_{i,k+1}(x)=0\quad\text{voor}\\&x\le t_i\ \text{en}\ x\ge t_{i+k+1}\qquad(k\ge1).\end{aligned} \tag{5.25}$$`));
    add(root, P(tex`<p>We zagen dat</p>
$$M_{i,k+1}(x)=\sum_{s=i}^{i+k+1}\lambda_sf_s\quad\text{met}\quad f_s=(t_s-x)_+^k.$$
<p>Als \(x\ge t_{i+k+1}\), dan zijn alle \(f_s\) nul. Als \(x\le t_i\), dan mag je het plusteken weglaten in elke \(f_s\). De B-spline wordt dan</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\dots,t_{i+k+1})(t-x)^k.$$
<p>Dat is identiek nul, want het is een differentie van orde \(k+1\) van een veelterm van graad \(k\) in \(t\), zie (5.16).</p>`));
    add(root, zieRij('Zie het zo: elke graad erbij maakt het bultje één interval breder. Buiten die \\(k+1\\) intervallen is het nul.',
      [0, 1, 2].map(k => ['', k ? zieBult(k, 3.5, 'de drager van graad ' + k) : splineSchets([[-0.5, 0, () => 0], [0, 1, () => 1], [1, 3.5, () => 0]], [[0, 0], [1, 0]], 'de drager van graad 0', [], [-0.5, 3.5, -0.08, 1.05])])));
    add(root, B('eigenschap', ' 5.3: recursie', tex`<p>Voor de gewone en de genormaliseerde B-splines gelden de recursiebetrekkingen</p>
$$\begin{aligned}M_{i,k+1}(x)&=\frac{x-t_i}{t_{i+k+1}-t_i}M_{i,k}(x)\\&\quad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}M_{i+1,k}(x),\end{aligned} \tag{5.26}$$
$$\begin{aligned}N_{i,k+1}(x)&=\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)\\&\quad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x).\end{aligned} \tag{5.27}$$`));
    add(root, P(tex`<p>Voor \(k\ge1\) kunnen we schrijven dat</p>
$$(t-x)_+^k=(t-x)_+^{k-1}\cdot(t-x).$$
<p>We vullen dit in in (5.19) en passen de formule van Leibniz toe. Omwille van de factor \((t-x)\), een veelterm van graad 1 in \(t\), bevatten de meeste termen in de som (5.18) een factor die gelijk is aan nul. Inderdaad,</p>
$$\begin{aligned}M_{i,k+1}(x)&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})\bigl\{(t-x)_+^{k-1}\cdot(t-x)\bigr\}\\&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\cdot\Delta_t^0(t_{i+k+1})(t-x)\\&\quad+\Delta_t^k(t_i,\dots,t_{i+k})(t-x)_+^{k-1}\cdot\Delta_t^1(t_{i+k},t_{i+k+1})(t-x)\\&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\cdot(t_{i+k+1}-x)+M_{i,k}(x)\cdot1.\end{aligned}$$
<p>Nu gebruiken we de recursieve definitie van gedeelde differentie, om de differentie van orde \(k+1\) te schrijven als een lineaire combinatie van twee differenties van orde \(k\). Met de definitie van B-spline krijgen we</p>
$$M_{i,k+1}(x)=\frac{M_{i+1,k}(x)-M_{i,k}(x)}{t_{i+k+1}-t_i}\cdot(t_{i+k+1}-x)+M_{i,k}(x).$$
<p>Recursiebetrekking (5.26) volgt hieruit. Steunend op de definitie van \(N_{i,k+1}(x)\) werk je (5.26) gemakkelijk om tot de recursiebetrekking (5.27).</p>`));
    add(root, tex`<div class="prose"><p>Zie het zo: elke B-spline is een gewogen som van twee B-splines van een graad lager. Het gewicht van de eerste stijgt, dat van de tweede daalt. Een voorbeeld met \(t_i=i\) in \(x=1.5\).</p>
<p><b>Graad 1.</b> Beide hoedjes zijn daar de helft.</p>
$$N_{0,2}(1.5)=N_{1,2}(1.5)=0.5.$$
<p><b>Graad 2.</b> Met (5.27) is</p>
$$N_{0,3}(1.5)=\frac{1.5-0}{2-0}\cdot0.5+\frac{3-1.5}{3-1}\cdot0.5=0.75.$$
<p>Dat is het maximum van \(N_{0,3}\), in het midden van \([0,3]\).</p>
${splineSchets([
  [0, 1, x => x, true], [1, 2, x => 2 - x, true], [1, 2, x => x - 1, true], [2, 3, x => 3 - x, true],
  [0, 3, x => (x >= 3 ? 0 : Nrec([0, 1, 2, 3], 0, 3, x))]],
  [[1.5, 0.5], [1.5, 0.75]], 'de twee lineaire B-splines gestreept en de kwadratische B-spline die eruit volgt', [], [0, 3, -0.05, 1.05]).replace('width="200"', 'width="320"')}</div>`);
    add(root, B('eigenschap', ' 5.4: positiviteit', tex`$$M_{i,k+1}(x)\gt0\quad\text{voor}\quad t_i\lt x\lt t_{i+k+1}\qquad(k\ge1). \tag{5.28}$$`));
    add(root, P(tex`<p>Voor \(k=1\) is de recursie</p>
$$M_{i,2}(x)=\frac{x-t_i}{t_{i+2}-t_i}M_{i,1}(x)+\frac{t_{i+2}-x}{t_{i+2}-t_i}M_{i+1,1}(x).$$
<p>Schrijf het rechterlid als \(A\cdot B+C\cdot D\). Dan is \(A\gt0\) voor \(x\in(t_i,\infty)\). \(B\gt0\) voor \(x\in[t_i,t_{i+1})\) en nul daarbuiten. \(C\gt0\) voor \(x\in(-\infty,t_{i+2})\). En \(D\gt0\) voor \(x\in[t_{i+1},t_{i+2})\) en nul daarbuiten. Dus is \(M_{i,2}(x)\gt0\) voor \(x\in(t_i,t_{i+2})\).</p>
<p>Voor de inductiestap schrijf je de recursie (5.26) opnieuw als \(A\cdot B+C\cdot D\). Nu is \(A\gt0\) voor \(x\in(t_i,\infty)\). Volgens de inductiehypothese is \(B\gt0\) voor \(x\in(t_i,t_{i+k})\) en nul daarbuiten. \(C\gt0\) voor \(x\in(-\infty,t_{i+k+1})\). En \(D\gt0\) voor \(x\in(t_{i+1},t_{i+k+1})\) en nul daarbuiten. Dus is \(M_{i,k+1}(x)\gt0\) voor \(x\in(t_i,t_{i+k+1})\).</p>`));
    add(root, zieRij('Zie het zo: positieve gewichten maal positieve bultjes blijft positief. Binnen de drager ligt de kromme boven de as.',
      [['', splineSchets([[0, 3, () => 0, true], [0, 3, zieSchets(2)]], [[0, 0], [3, 0]], 'het bultje ligt boven de as', [], [-0.2, 3.2, -0.08, 0.85])]]));
    add(root, B('eigenschap', ' 5.5', tex`$$\begin{aligned}&M_{i,k+1}^{(j)}(t_i)=M_{i,k+1}^{(j)}(t_{i+k+1})=0\\&\text{voor}\quad j=0,\dots,k-1\qquad(k\ge1).\end{aligned} \tag{5.29}$$`));
    add(root, P(tex`<p>We toonden al aan dat \(M_{i,k+1}(x)\) een spline is. Het gevraagde volgt meteen uit de tweede voorwaarde in de definitie van splinefuncties en uit (5.25).</p>`));
    add(root, zieRij('Zie het zo: aan de randen van de drager sluit het bultje aan op nul. Hoe hoger de graad, hoe vlakker die aansluiting.',
      [['', zieBult(1, 4.5, 'lineaire B-spline met knikken aan de randen')], ['', zieBult(3, 4.5, 'kubische B-spline die vlak aansluit')]]));
    add(root, B('eigenschap', ' 5.6: partitie van de eenheid', tex`$$\sum_{i=-k}^{n-1}N_{i,k+1}(x)=1\quad\text{voor}\quad x\in[t_0,t_n]\qquad(k\ge1). \tag{5.30}$$`));
    add(root, P(tex`<p>Neem \(x\in[t_j,t_{j+1})\). Door (5.25) zijn enkel de B-splines met \(i=j-k,\dots,j\) daar niet nul. Met de recursie is</p>
$$\begin{aligned}\sum_{i=-k}^{n-1}N_{i,k+1}(x)&=\sum_{i=j-k}^jN_{i,k+1}(x)\\&=\sum_{i=j-k}^j\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)\\&\qquad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\frac{x-t_{j-k}}{t_j-t_{j-k}}N_{j-k,k}(x)\\&\quad+\sum_{i=j-(k-1)}^j\Bigl(\frac{x-t_i}{t_{i+k}-t_i}+\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&\quad+\frac{t_{j+k+1}-x}{t_{j+k+1}-t_{j+1}}N_{j+1,k}(x).\end{aligned}$$
<p>Door (5.25) zijn \(N_{j-k,k}(x)\) en \(N_{j+1,k}(x)\) identiek nul voor \(t_j\le x\lt t_{j+1}\). De som tussen haakjes is telkens 1. Dus</p>
$$\sum_{i=j-k}^jN_{i,k+1}(x)=\sum_{i=j-(k-1)}^jN_{i,k}(x).$$
<p>Ga zo verder.</p>
$$\sum_{i=j-k}^jN_{i,k+1}(x)=\dots=\sum_{i=j-1}^jN_{i,2}(x)=N_{j,1}(x).$$
<p>Voor \(x\in[t_j,t_{j+1})\) is het rechterlid 1. Dat bewijst de eigenschap voor alle \(x\in[t_0,t_n)\). Het geval \(x=t_n\) volgt uit de continuïteit van de som voor \(k\ge1\).</p>`));
    add(root, tex`<div class="prose"><p>Zie het zo: waar het ene bultje daalt, stijgt de buur precies evenveel.</p>
<p>Een voorbeeld met \(t_i=i\), graad 1 en \(x\in[1,2)\). Daar zijn enkel \(N_{0,2}=2-x\) en \(N_{1,2}=x-1\) niet nul, en hun som is 1.</p>
${partitieSchets()}</div>`);
    add(root, B('eigenschap', ' 5.7: afgeleide', tex`<p>De (rechter)afgeleide van \(N_{i,k+1}(x)\) is</p>
$$\begin{aligned}N_{i,k+1}'(x)&=k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&\qquad(k\ge1).\end{aligned} \tag{5.31}$$`));
    add(root, P(tex`<p>In het bewijs gebruik je</p>
$$\frac{\mathrm d}{\mathrm dx}(t-x)_+^k=-k(t-x)_+^{k-1}.$$
<p>Die formule geldt altijd, behalve voor de afgeleide in \(x=t\) als \(k=1\). Dan geeft ze de rechterafgeleide. Nu is</p>
$$\begin{aligned}N_{i,k+1}'(x)&=\frac{\mathrm d}{\mathrm dx}\Bigl\{(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^k\Bigr\}\\&=(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})\frac{\mathrm d}{\mathrm dx}(t-x)_+^k\\&=-k(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\\&=-k\Bigl(\Delta_t^k(t_{i+1},\dots,t_{i+k+1})(t-x)_+^{k-1}\\&\qquad-\Delta_t^k(t_i,\dots,t_{i+k})(t-x)_+^{k-1}\Bigr)\\&=k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr).\end{aligned}$$
<p>In de vierde stap gebruik je (5.11), waarbij de factor \(t_{i+k+1}-t_i\) wegvalt. In de laatste stap gebruik je \(M_{i,k}=N_{i,k}/(t_{i+k}-t_i)\).</p>`));
    add(root, tex`<div class="prose"><p>Zie het zo: de afgeleide van een B-spline is een positief en een negatief bultje van een graad lager. Met \(t_i=i\) geeft (5.31)</p>
$$N_{0,3}'(x)=N_{0,2}(x)-N_{1,2}(x).$$
<p>Boven staat de B-spline, onder haar helling. Oranje is \(N_{0,2}\), groen is \(-N_{1,2}\) en blauw is hun som. Zolang de som positief is, stijgt de kromme. In \(x=1.5\) is ze nul en ligt de top. Daarna daalt de kromme.</p></div>`);
    add(root, afgeleideSchets());
    add(root, tex`<div class="prose"><p><b>Graad 1 gaat net zo.</b> Voor het hoedje \(N_{1,2}\) zijn de twee bultjes blokjes, \(N_{1,2}'=N_{1,1}-N_{2,1}\). Op \([1,2)\) is dat \(1\), op \([2,3)\) is dat \(-1\). Dat zijn de twee hellingen van het hoedje.</p>
<h2>Voorbeeld 5.1, een niet-uniforme rij</h2>
<p>Neem de knooppunten \(0\), \(0.1\), \(0.3\), \(0.5\), \(0.8\) en \(1\), dus \(n=5\). De ruimte van de kwadratische splines op deze knooppunten heeft dimensie \(n+k=7\). De ruimte van de kubische splines heeft dimensie 8.</p>
<p>Voor een basis van kwadratische splines vul je de rij aan met twee knooppunten links en twee rechts, \(-0.2\), \(-0.1\) en \(1.1\), \(1.2\). Dat geeft \(n+2k+1=10\) punten. Die bepalen 7 B-splines van graad twee, \(N_{-2,3}(x),N_{-1,3}(x),\dots,N_{4,3}(x)\). Enkel hun stukken binnen \([0,1]\) zijn van belang.</p>
${basisFiguur(2, 'kwadratisch: 7 B-splines')}
<p>Voor een basis van kubische splines vul je aan met \(-0.3\), \(-0.2\), \(-0.1\) en \(1.1\), \(1.2\), \(1.3\). Dat zijn 12 punten, die de 8 kubische B-splines \(N_{-3,4}(x)\) tot \(N_{4,4}(x)\) vastleggen.</p>
${basisFiguur(3, 'kubisch: 8 B-splines')}
<p>Op de figuren zie je een aantal eigenschappen. Elke B-spline is maar op \(k+1\) intervallen verschillend van nul, en wordt bepaald door \(k+2\) knooppunten. In een punt van \([t_0,t_n]\) zijn hoogstens \(k+1\) B-splines niet nul. Het zijn er precies \(k+1\) als het punt geen knooppunt is. In een knooppunt zijn er maar \(k\) niet nul.</p></div>`);
    ui.quiz(root, { q: 'Op hoeveel deelintervallen is de kubische B-spline N₂,₄ niet nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'De drager is [t₂, t₆]. Dat zijn k + 1 = 4 intervallen, bepaald door k + 2 = 5 knooppunten.' });
  },
});
