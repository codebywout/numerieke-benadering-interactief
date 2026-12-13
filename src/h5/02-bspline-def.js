/* =====================================================================
   Hoofdstuk 5 · stap 2: Gedeelde differenties en B-splines (§5.3.1–5.3.2)
   ===================================================================== */
/* figuurtjes bij de eigenschappen van gedeelde differenties */
function ddFiguren(soort) {
  const geval = (titel, svg) => '<div style="text-align:center;width:168px"><div style="font-weight:600;font-size:.92em">' + titel + '</div>' + svg + '</div>';
  const rij = gevallen => '<div style="display:flex;flex-wrap:wrap;gap:6px 18px;margin:10px 0 6px">' + gevallen.join('') + '</div>';
  if (soort === 'lineair') {
    const f = x => 0.4 + x + 1.4 * x * (1 - x), g = x => 0.6 + 0.5 * x - 0.5 * x * (1 - x);
    return rij([[f, 'f: f[0,1] = 1'], [g, 'g: g[0,1] = 0.5'], [x => f(x) + g(x), 'f + g: 1 + 0.5 = 1.5']].map(([h, t]) =>
      geval(t, splineSchets([[0, 1, h], [0, 1, x => h(0) + (h(1) - h(0)) * x, true]], [[0, h(0)], [1, h(1)]], t, [], [0, 1, 0, 2.8]))));
  }
  if (soort === 'newton') {
    const p = [x => 1, x => 1 + x, x => 1 + x - 0.5 * x * (x - 1)], punten = [[0, 1], [1, 2], [2, 2]];
    return rij(['graad 0: 1', 'graad 1: + x', 'graad 2: − ½x(x − 1)'].map((t, i) =>
      geval(t, splineSchets([[0, 2, p[i]]], punten.slice(0, i + 1), t, punten.slice(i + 1), [0, 2, 0.5, 3.1]))));
  }
  if (soort === 'continu') {
    const f = x => 0.4 + 0.3 * x + 0.35 * x * x;
    return rij([[2.6, 'x_j ver van x_i'], [1.8, 'x_j dichterbij'], [1, 'x_j = x_i: raaklijn']].map(([xj, t]) => {
      const m = xj === 1 ? 1 : (f(xj) - f(1)) / (xj - 1);
      return geval(t.replace(/_(.)/g, '<sub>$1</sub>'), splineSchets([[0, 3, f], [0, 3, x => f(1) + m * (x - 1), true]],
        xj === 1 ? [[1, f(1)]] : [[1, f(1)], [xj, f(xj)]], 'een koorde nadert de raaklijn', [], [0, 3, -0.6, 4.5]));
    }));
  }
  if (soort === 'nul') {
    return rij([geval('p[0,1] = p[1,2] = 3, dus p[0,1,2] = 0',
      splineSchets([[0, 2, x => 3 * x + 1]], [[0, 1], [1, 4], [2, 7]], 'drie punten op een rechte'))]);
  }
  const staaf = (x, l, t) => '<path d="M' + x + ',50L' + x + ',' + (50 - 34 * l) + '" style="stroke:var(--accent);stroke-width:2.4"/>'
    + '<circle cx="' + x + '" cy="' + (50 - 34 * l) + '" r="4" style="fill:var(--hot)"/>'
    + '<text x="' + (x + 9) + '" y="' + (54 - 34 * l) + '" style="fill:currentColor;font-size:13px">' + t + '</text>';
  return rij([geval('f[0,1,2] = ½f<sub>0</sub> − f<sub>1</sub> + ½f<sub>2</sub>',
    '<svg viewBox="0 0 200 100" width="200" role="img" aria-label="de gewichten een half, min een en een half" style="display:block;max-width:100%;height:auto;margin:8px auto 14px">'
    + '<path d="M10,50L190,50" style="stroke:var(--muted);stroke-width:1"/>' + staaf(30, 0.5, '½') + staaf(100, -1, '−1') + staaf(160, 0.5, '½') + '</svg>')]);
}

lessons.push({
  id: 'h5-bspline-def', title: 'Gedeelde differenties en B-splines',
  lead: 'Wat is een B-spline? Een gedeelde differentie van een afgeknotte macht. Die korte definitie geeft een basis van splines die elk maar op enkele intervallen leven.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Gedeelde differenties</h2>
<p>We definiëren de B-splines met gedeelde differenties. Die zag je al in een vorige cursus numerieke wiskunde. We herhalen de definitie en de belangrijkste eigenschappen.</p></div>`);
    add(root, B('definitie', ' 5.3.4: gedeelde differentie', tex`<p>De gedeelde differentie van orde nul van een functie \(f\) in een punt \(x_i\) is</p>
$$f[x_i]=f(x_i)=f_i. \tag{5.10}$$
<p>De gedeelde differentie van orde \(j-i\), voor \(j\gt i\), van \(f\) in de verschillende punten \(x_i,x_{i+1},\dots,x_j\) is</p>
$$f[x_i,x_{i+1},\dots,x_j]=\frac{f[x_{i+1},\dots,x_j]-f[x_i,\dots,x_{j-1}]}{x_j-x_i}. \tag{5.11}$$`));
    add(root, tex`<div class="prose"><p>Soms gebruikt men een andere notatie. We schrijven verder ook</p>
$$\Delta_t^k(x_i,x_{i+1},\dots,x_{i+k})f(t). \tag{5.12}$$
<p>Die notatie is wat overbodig, maar ze toont duidelijk de orde \(k\) van de differentie, de punten en de veranderlijke \(t\).</p>
<p>Je rekent een gedeelde differentie eenvoudig uit met een <b>differentietabel</b>. Hier is de tabel voor \(f[x_1,x_2,x_3,x_4,x_5]\).</p>
$$\begin{array}{llllll}x_1&f(x_1)\\x_2&f(x_2)&f[x_1,x_2]\\x_3&f(x_3)&f[x_2,x_3]&f[x_1,x_2,x_3]\\x_4&f(x_4)&f[x_3,x_4]&f[x_2,x_3,x_4]&f[x_1,\dots,x_4]\\x_5&f(x_5)&f[x_4,x_5]&f[x_3,x_4,x_5]&f[x_2,\dots,x_5]&f[x_1,\dots,x_5]\end{array}$$
<p>Elke waarde in de tabel vraagt twee waarden uit de vorige kolom, die in dezelfde rij en die erboven.</p>
<p>Een klein voorbeeld met \(f(0)=1\), \(f(1)=2\) en \(f(2)=2\). Je berekent de differenties orde per orde.</p>
<p><b>Orde 1</b> is de helling tussen twee naburige punten.</p>
$$f[0,1]=\frac{f(1)-f(0)}{1-0}=\frac{2-1}{1}=1,\qquad f[1,2]=\frac{f(2)-f(1)}{2-1}=\frac{2-2}{1}=0.$$
<p><b>Orde 2</b> is het verschil van die twee hellingen, gedeeld door de afstand tussen de buitenste punten \(0\) en \(2\).</p>
$$f[0,1,2]=\frac{f[1,2]-f[0,1]}{2-0}=\frac{0-1}{2}=-\tfrac12.$$
<p>In een differentietabel staat dat zo.</p>
$$\begin{array}{c|c|c|c}x&f(x)&\text{orde 1}&\text{orde 2}\\\hline 0&1&&\\1&2&1&\\2&2&0&-\tfrac12\end{array}$$
<p>De helling daalt van \(1\) naar \(0\). Daarom is \(f[0,1,2]\) negatief.</p>
<div style="max-width:420px">${ui.plot({ x: [0, 2], y: [0, 2.5], xlabel: 'x', height: 220, xticks: [0, 1, 2], yticks: [0, 1, 2], aria: 'drie punten, de twee koorden met helling 1 en 0, en de parabool erdoor', series: [
  { pts: linspace(0, 2, 101).map(x => [x, 1 + x - 0.5 * x * (x - 1)]), color: 'var(--accent)', width: 2.8 },
  { pts: [[0, 1], [1, 2], [2, 2]], color: 'var(--muted)', width: 1.6, dash: '5 4' },
  { pts: [[0, 1], [1, 2], [2, 2]], color: 'var(--hot)', marker: true, noLine: true, r: 5 }] })}</div>
<p>Gedeelde differenties hebben de volgende eigenschappen.</p>
<ol><li>Ze zijn lineair in \(f\).
$$(af+bg)[x_i,\dots,x_j]=a\,f[x_i,\dots,x_j]+b\,g[x_i,\dots,x_j]. \tag{5.13}$$
${ddFiguren('lineair')}</li>
<li>De interpolerende veelterm van graad \(j-i\) door \((x_i,f_i),\dots,(x_j,f_j)\) is
$$\begin{aligned}p_{j-i}(x)={}&a_0+a_1(x-x_i)+a_2(x-x_i)(x-x_{i+1})+\dots\\&+a_{j-i}(x-x_i)(x-x_{i+1})\cdots(x-x_{j-1}),\end{aligned} \tag{5.14}$$
met
$$a_k=f[x_i,x_{i+1},\dots,x_{i+k}]. \tag{5.15}$$
Die schrijfwijze heet de <b>Newton-vorm</b>. In het voorbeeld hierboven is \(p(x)=1+(x-0)-\tfrac12(x-0)(x-1)\), en inderdaad is \(p(2)=1+2-1=2\).
${ddFiguren('newton')}</li>
<li>De gedeelde differentie \(f[x_i,\dots,x_j]\) is continu in de argumenten \(x_i,\dots,x_j\) als \(f(x)\) \((j-i)\) keer afleidbaar is met een continue \((j-i)\)-de afgeleide.
${ddFiguren('continu')}</li>
<li>De gedeelde differentie van orde \(j-i\) van een veelterm \(p_m(x)\) van graad \(m\lt j-i\) is nul.
$$p_m[x_i,x_{i+1},\dots,x_j]=0\quad\text{voor}\quad j-i\gt m. \tag{5.16}$$
Dat volgt uit de Newton-vorm. De interpolerende veelterm door \(j-i+1\) punten van \(p_m\) is \(p_m\) zelf, en die heeft geen term van graad \(j-i\). Voor \(p(x)=3x+1\) in \(0,1,2\) is bijvoorbeeld \(p[0,1]=p[1,2]=3\), dus \(p[0,1,2]=0\).
${ddFiguren('nul')}</li>
<li>De gedeelde differentie is een lineaire combinatie van de functiewaarden.
$$f[x_i,x_{i+1},\dots,x_j]=\sum_{k=i}^j\lambda_kf_k. \tag{5.17}$$
De \(\lambda_k\) hangen enkel van de punten af. Dat volgt met inductie uit (5.11).
${ddFiguren('gewichten')}</li>
<li>Voor een product \(f(x)=g(x)\cdot h(x)\) geldt de <b>formule van Leibniz</b>.
$$f[x_i,\dots,x_j]=\sum_{r=i}^jg[x_i,\dots,x_r]\cdot h[x_r,\dots,x_j]. \tag{5.18}$$</li></ol>

<h2>Definitie van B-splines</h2></div>`);
    add(root, B('definitie', ' 5.3.5: gewone en genormaliseerde B-spline', tex`<p>De <b>gewone B-spline</b> van graad \(k\) (of orde \(k+1\)) is</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\dots,t_{i+k+1})\,(t-x)_+^k. \tag{5.19}$$
<p>De <b>genormaliseerde B-spline</b> van graad \(k\) (of orde \(k+1\)) is</p>
$$N_{i,k+1}(x)=(t_{i+k+1}-t_i)\,M_{i,k+1}(x). \tag{5.20}$$`));
    add(root, tex`<div class="prose"><p><b>Voorbeeld.</b> Neem \(k=1\) en de knooppunten \(0,1,2\). Dan is \(g(t)=(t-x)_+\), dus \(g(t)=t-x\) als \(t\gt x\), en anders \(0\).</p>
<p><b>Geval \(0\le x\lt1\).</b> De differentietabel is</p>
$$\begin{array}{c|c|c|c}t&g(t)&\text{orde 1}&\text{orde 2}\\\hline 0&0&&\\1&1-x&1-x&\\2&2-x&1&x/2\end{array}$$
<p>Vermenigvuldig met \(t_2-t_0=2\), zoals in (5.20). Dan is \(N_{0,2}(x)=2\cdot\dfrac x2=x\).</p>
<p><b>Geval \(1\le x\lt2\).</b> De differentietabel is</p>
$$\begin{array}{c|c|c|c}t&g(t)&\text{orde 1}&\text{orde 2}\\\hline 0&0&&\\1&0&0&\\2&2-x&2-x&(2-x)/2\end{array}$$
<p>Nu is \(N_{0,2}(x)=2-x\).</p>
<div style="max-width:420px">${ui.plot({ x: [-0.5, 2.5], y: [0, 1.2], xlabel: 'x', height: 200, xticks: [0, 1, 2], yticks: [0, 0.5, 1], aria: 'de lineaire B-spline: een hoedje dat stijgt van 0 naar 1 en weer daalt tot 0', series: [
  { pts: [[-0.5, 0], [0, 0], [1, 1], [2, 0], [2.5, 0]], color: 'var(--accent)', width: 2.8 },
  { pts: [[0, 0], [1, 1], [2, 0]], color: 'var(--hot)', marker: true, noLine: true, r: 5 }] })}</div></div>`);
    add(root, B('stelling', ' 5.3.2', tex`<p>De functies \(M_{i,k+1}(x)\) en \(N_{i,k+1}(x)\) zijn splinefuncties.</p>`));
    add(root, P(tex`<p>Pas (5.17) toe.</p>
$$\begin{aligned}M_{i,k+1}(x)&=f[t_i,t_{i+1},\dots,t_{i+k+1}]\\&=\sum_{s=i}^{i+k+1}\lambda_sf_s\quad\text{met}\quad f_s=(t_s-x)_+^k.\end{aligned}$$
<p>De functie \(M_{i,k+1}(x)\) is dus een lineaire combinatie van afgeknotte machtsfuncties van graad \(k\), van de vorm (5.9). Het is dus een splinefunctie. Voor \(N_{i,k+1}(x)\) geldt hetzelfde.</p>`));
    add(root, tex`<div class="prose"><h3>Genoeg B-splines voor een basis</h3>
<p>Een basis van de splineruimte op \([t_0,t_n]\) telt \(n+k\) functies. Zoveel B-splines heb je dus nodig.</p>
<p><b>Het probleem.</b> Eén B-spline van graad \(k\) gebruikt \(k+2\) opeenvolgende knooppunten, van \(t_i\) tot \(t_{i+k+1}\). Met enkel \(t_0,\dots,t_n\) kan \(i\) lopen van \(0\) tot \(n-k-1\). Dat zijn maar \(n-k\) B-splines. Je komt er</p>
$$(n+k)-(n-k)=2k$$
<p>te kort.</p>
<p>Met \(k=2\) en \(n=4\) passen er bijvoorbeeld maar 2, terwijl je er 6 nodig hebt.</p>
<div style="max-width:520px">${ui.plot({ x: [0, 4], y: [0, 1], xlabel: 'x', height: 180, xticks: [0, 1, 2, 3, 4], yticks: [0, 0.5, 1], aria: 'op de knooppunten 0 tot 4 passen maar twee kwadratische B-splines', series: [
  { pts: linspace(0, 4, 201).map(x => [x, Nrec([0, 1, 2, 3, 4], 0, 3, x)]), color: 'var(--accent)', width: 2.6 },
  { pts: linspace(0, 4, 201).map(x => [x, Nrec([0, 1, 2, 3, 4], 1, 3, x)]), color: 'var(--accent)', width: 2.6 }] })}</div>
<p><b>De oplossing.</b> Voeg \(k\) knooppunten toe links van \(t_0\) en \(k\) rechts van \(t_n\). Dat geeft \(n+2k+1\) knooppunten,</p>
$$t_{-k},\ t_{-k+1},\ \dots,\ t_{-1},\ t_0,\ t_1,\ \dots,\ t_{n-1},\ t_n,\ t_{n+1},\ \dots,\ t_{n+k}. \tag{5.21}$$
<p>Nu kan \(i\) lopen van \(-k\) tot \(n-1\), en heb je precies \(n+k\) B-splines,</p>
$$M_{i,k+1}(x)\quad\text{met}\quad i=-k,\dots,n-1. \tag{5.22}$$
<p><b>Voorbeeld.</b> Neem \(k=1\) en de knooppunten \(0,1,2,3\), dus \(n=3\). Voor een basis op \([0,3]\) heb je \(n+k=4\) hoedjes nodig. Elk hoedje gebruikt drie knooppunten: daar begint het, heeft het zijn top en eindigt het.</p>
<ul><li>Met enkel \(0,1,2,3\) passen er twee, met hun top in \(1\) en in \(2\).</li>
<li>Voeg \(-1\) en \(4\) toe. Dan krijg je er twee bij, met hun top in \(0\) en in \(3\).</li></ul>
<div style="max-width:520px">${ui.plot({ x: [-1, 4], y: [0, 1.15], xlabel: 'x', height: 190, xticks: [-1, 0, 1, 2, 3, 4], yticks: [0, 1], aria: 'vier hoedjes op de knooppunten 0 tot 3 met de extra knooppunten min 1 en 4', series: [
  { pts: [[0, 0], [0, 1.15]], color: 'var(--muted)', width: 1.4 }, { pts: [[3, 0], [3, 1.15]], color: 'var(--muted)', width: 1.4 },
  { pts: [[-1, 0], [0, 1], [1, 0]], color: 'var(--hot)', width: 2.6, dash: '6 4' },
  { pts: [[0, 0], [1, 1], [2, 0]], color: 'var(--accent)', width: 2.6 },
  { pts: [[1, 0], [2, 1], [3, 0]], color: 'var(--accent)', width: 2.6 },
  { pts: [[2, 0], [3, 1], [4, 0]], color: 'var(--hot)', width: 2.6, dash: '6 4' }] })}</div>
<p>Dat de B-splines (5.22) op \([t_0,t_n]\) ook echt een basis vormen, volgt uit de eigenschappen in de volgende les.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel knooppunten heb je in totaal nodig voor een B-splinebasis van kubische splines op t₀, …, t₈?',
      opts: ['9', '12', '15'], correct: 2, why: 'Met n = 8 en k = 3 heb je n + 2k + 1 = 15 knooppunten, 3 extra links en 3 extra rechts. Die bepalen n + k = 11 B-splines.' });
  },
});
