/* =====================================================================
   Hoofdstuk 5 · stap 2: Gedeelde differenties en B-splines (§5.3.1–5.3.2)
   ===================================================================== */
lessons.push({
  id: 'h5-bspline-def', title: 'Gedeelde differenties en B-splines',
  lead: 'Wat is een B-spline? Een gedeelde differentie van een afgeknotte macht. Die korte definitie geeft een basis van splines die elk maar op enkele intervallen leven.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De afgeknotte machten uit de vorige les vormen een slechte basis, omdat elke functie op het hele stuk rechts van haar knooppunt leeft. Een gedeelde differentie neemt een slimme combinatie van enkele naburige functiewaarden. Pas je die toe op afgeknotte machten, dan heffen ze elkaar overal op, behalve op een paar intervallen. Wat overblijft is een klein bultje, de B-spline. Het is zelf een spline, want het is een combinatie van afgeknotte machten.</p>
<p>Met de knooppunten in het interval maak je te weinig B-splines voor een basis. Daarom voeg je links en rechts \(k\) extra knooppunten toe. Dan heb je er precies \(n+k\), zoveel als de dimensie van de splineruimte.</p>
<h2>Gedeelde differenties</h2>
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
<p>Een klein voorbeeld met \(f(0)=1\), \(f(1)=2\) en \(f(2)=2\). Dan is \(f[0,1]=\frac{2-1}1=1\), \(f[1,2]=\frac{2-2}1=0\) en \(f[0,1,2]=\frac{0-1}{2-0}=-\tfrac12\).</p>
<p>Gedeelde differenties hebben de volgende eigenschappen.</p>
<ol><li>Ze zijn lineair in \(f\).
$$(af+bg)[x_i,\dots,x_j]=a\,f[x_i,\dots,x_j]+b\,g[x_i,\dots,x_j]. \tag{5.13}$$</li>
<li>De interpolerende veelterm van graad \(j-i\) door \((x_i,f_i),\dots,(x_j,f_j)\) is
$$\begin{aligned}p_{j-i}(x)={}&a_0+a_1(x-x_i)+a_2(x-x_i)(x-x_{i+1})+\dots\\&+a_{j-i}(x-x_i)(x-x_{i+1})\cdots(x-x_{j-1}),\end{aligned} \tag{5.14}$$
met
$$a_k=f[x_i,x_{i+1},\dots,x_{i+k}]. \tag{5.15}$$
Die schrijfwijze heet de <b>Newton-vorm</b>. In het voorbeeld hierboven is \(p(x)=1+(x-0)-\tfrac12(x-0)(x-1)\), en inderdaad is \(p(2)=1+2-1=2\).</li>
<li>De gedeelde differentie \(f[x_i,\dots,x_j]\) is continu in de argumenten \(x_i,\dots,x_j\) als \(f(x)\) \((j-i)\) keer afleidbaar is met een continue \((j-i)\)-de afgeleide.</li>
<li>De gedeelde differentie van orde \(j-i\) van een veelterm \(p_m(x)\) van graad \(m\lt j-i\) is nul.
$$p_m[x_i,x_{i+1},\dots,x_j]=0\quad\text{voor}\quad j-i\gt m. \tag{5.16}$$
Dat volgt uit de Newton-vorm. De interpolerende veelterm door \(j-i+1\) punten van \(p_m\) is \(p_m\) zelf, en die heeft geen term van graad \(j-i\). Voor \(p(x)=3x+1\) in \(0,1,2\) is bijvoorbeeld \(p[0,1]=p[1,2]=3\), dus \(p[0,1,2]=0\).</li>
<li>De gedeelde differentie is een lineaire combinatie van de functiewaarden.
$$f[x_i,x_{i+1},\dots,x_j]=\sum_{k=i}^j\lambda_kf_k. \tag{5.17}$$
De \(\lambda_k\) hangen enkel van de punten af. Dat volgt met inductie uit (5.11).</li>
<li>Voor een product \(f(x)=g(x)\cdot h(x)\) geldt de <b>formule van Leibniz</b>.
$$f[x_i,\dots,x_j]=\sum_{r=i}^jg[x_i,\dots,x_r]\cdot h[x_r,\dots,x_j]. \tag{5.18}$$</li></ol>

<h2>Definitie van B-splines</h2></div>`);
    add(root, B('definitie', ' 5.3.5: gewone en genormaliseerde B-spline', tex`<p>De <b>gewone B-spline</b> van graad \(k\) (of orde \(k+1\)) is</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\dots,t_{i+k+1})\,(t-x)_+^k. \tag{5.19}$$
<p>De <b>genormaliseerde B-spline</b> van graad \(k\) (of orde \(k+1\)) is</p>
$$N_{i,k+1}(x)=(t_{i+k+1}-t_i)\,M_{i,k+1}(x). \tag{5.20}$$`));
    add(root, tex`<div class="prose"><p>De gewone B-spline is dus de gedeelde differentie van orde \(k+1\), naar de veranderlijke \(t\), van de afgeknotte machtsfunctie \((t-x)_+^k\) over de punten \(t_i,\dots,t_{i+k+1}\). Voorlopig is de rij \(t_i,t_{i+1},\dots\) strikt stijgend. Bij het berekenen van de gedeelde differentie is \(x\) een constante parameter. Een gedeelde differentie is een getal, en dat getal hangt af van \(x\). Zo is \(M_{i,k+1}(x)\) een functie van \(x\).</p>
<p>Een voorbeeld met \(k=1\) en de knooppunten \(0,1,2\). Neem \(x\in[0,1)\) en \(g(t)=(t-x)_+\). Dan is \(g(0)=0\), \(g(1)=1-x\) en \(g(2)=2-x\). De tabel geeft \(g[0,1]=1-x\), \(g[1,2]=1\) en \(g[0,1,2]=\frac{1-(1-x)}2=\frac x2\). Dus \(N_{0,2}(x)=2\cdot\frac x2=x\). Voor \(x\in[1,2)\) is \(g(0)=g(1)=0\) en \(g(2)=2-x\), en je vindt \(N_{0,2}(x)=2-x\). De lineaire B-spline is dus een hoedje, dat stijgt van 0 naar 1 op \([0,1]\) en daalt naar 0 op \([1,2]\).</p></div>`);
    add(root, B('stelling', ' 5.3.2', tex`<p>De functies \(M_{i,k+1}(x)\) en \(N_{i,k+1}(x)\) zijn splinefuncties.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Een gedeelde differentie is een lineaire combinatie van functiewaarden. Hier zijn die functiewaarden afgeknotte machten, en een combinatie van afgeknotte machten is een spline.</p>
<p>Pas (5.17) toe.</p>
$$\begin{aligned}M_{i,k+1}(x)&=f[t_i,t_{i+1},\dots,t_{i+k+1}]\\&=\sum_{s=i}^{i+k+1}\lambda_sf_s\quad\text{met}\quad f_s=(t_s-x)_+^k.\end{aligned}$$
<p>De functie \(M_{i,k+1}(x)\) is dus een lineaire combinatie van afgeknotte machtsfuncties van graad \(k\), van de vorm (5.9). Het is dus een splinefunctie. Voor \(N_{i,k+1}(x)\) geldt hetzelfde.</p>`));
    add(root, tex`<div class="prose"><h2>Demo, een B-spline uit afgeknotte machten</h2>
<p>Met de knooppunten \(0,1,\dots,k+1\) is de B-spline een som van \(k+2\) afgeknotte machten,</p>
$$N_{0,k+1}(x)=\sum_{s=0}^{k+1}c_s\,(t_s-x)_+^k.$$
<p>Tel de termen een voor een op, van rechts naar links. Boven zie je de termen apart, onder hun som. Hoeveel termen heb je nodig om links van 0 op nul uit te komen?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let k = 2, j = 1;
      const frac = v => {
        for (let d = 1; d <= 48; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return d === 1 ? String(n) : `${n}/${d}`; }
        return nl(v, 3);
      };
      const COL = ['var(--warm)', 'var(--hot)', 'var(--ok)', 'color-mix(in srgb, var(--warm) 50%, var(--accent))', 'var(--muted)'];
      const draw = () => {
        const T = Array.from({ length: k + 2 }, (_, i) => i);
        const coef = T.map(ts => (k + 1) / T.reduce((p, tr) => (tr === ts ? p : p * (ts - tr)), 1));
        const X0 = -1, X1 = k + 2, xs = linspace(X0, X1, 361).concat(T).sort((u, v) => u - v);
        const term = (s, x) => coef[s] * tpow(T[s], x, k);
        const first = k + 2 - j, all = j === k + 2;
        const sum = x => { let v = 0; for (let s = first; s <= k + 1; s++) v += term(s, x); return v; };
        const naam = s => {
          const a = Math.abs(coef[s]);
          return `${coef[s] < 0 ? '−' : '+'} ${Math.abs(a - 1) < 1e-12 ? '' : frac(a) + ' · '}(${T[s]} − x)₊${k === 1 ? '' : sup(k)}`;
        };
        const knopen = T.map(ts => ({ pts: [[ts, -99], [ts, 99]], color: 'var(--line)', width: 1 }));
        const termen = [];
        for (let s = k + 1; s >= first; s--) termen.push({ pts: xs.map(x => [x, term(s, x)]), color: COL[s], width: 2, label: naam(s) });
        out.innerHTML = ui.plot({ x: [X0, X1], y: [-3, 3], height: 210, ylabel: 'termen', aria: 'de afzonderlijke afgeknotte machten', series: [...knopen, ...termen] })
          + ui.plot({ x: [X0, X1], y: [-1.2, 1.2], xlabel: 'x', height: 210, ylabel: 'som', aria: 'de som van de termen en de B-spline', series: [...knopen,
            { pts: xs.map(x => [x, x < 0 || x >= k + 1 ? 0 : Nrec(T, 0, k + 1, x)]), color: 'color-mix(in srgb, var(--accent) 28%, transparent)', width: 10, label: 'B-spline N₀,' + SUB(k + 1) },
            { pts: xs.map(x => [x, sum(x)]), color: all ? 'var(--ok)' : 'var(--hot)', width: 2.6, label: 'som van ' + j + (j === 1 ? ' term' : ' termen') }] })
          + DEMO.note(all
            ? 'Met alle ' + (k + 2) + ' termen is de som precies de B-spline. Ze is enkel op [0, ' + (k + 1) + '] verschillend van nul.'
            : 'De som klopt al rechts van x = ' + (first - 1) + ', maar links daarvan nog niet.', all);
      };
      ui.slider(c, { label: 'graad k', min: 1, max: 3, step: 1, value: k, fmt: v => String(v) }, v => {
        k = v; const inp = sj.querySelector('input'); inp.max = k + 2; if (+inp.value > k + 2) inp.value = k + 2; if (inp._fx) inp._fx(); sj.init();
      });
      const sj = ui.slider(c, { label: 'aantal termen', min: 1, max: 4, step: 1, value: j, fmt: v => String(v) }, v => { j = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><h3>Genoeg B-splines voor een basis</h3>
<p>De afgeknotte machten \((t_s-x)_+^k\) zijn maar een deel van de splinebasis. Zijn er dan genoeg B-splines voor een basis, bij gegeven \(k\) en \(n\)? De dimensie van de splineruimte is \(n+k\). Met de knooppunten \(t_0,t_1,\dots,t_n\) kan je al \(n-k\) B-splines maken, namelijk \(M_{i,k+1}(x)\) met \(i=0,\dots,n-k-1\). De laatste gebruikt de abscis \(t_{(n-k-1)+k+1}=t_n\). Er ontbreken dus nog \((n+k)-(n-k)=2k\) onafhankelijke basisfuncties.</p>
<p>In plaats van machten van \(x\) of andere functies toe te voegen, neem je \(2k\) extra knooppunten, \(k\) links van \(t_0\) en \(k\) rechts van \(t_n\). Zo krijg je \(n+2k+1\) knooppunten.</p>
$$t_{-k},\ t_{-k+1},\ \dots,\ t_{-1},\ t_0,\ t_1,\ \dots,\ t_{n-1},\ t_n,\ t_{n+1},\ \dots,\ t_{n+k}. \tag{5.21}$$
<p>Daarbij horen de \(n+k\) B-splines</p>
$$M_{i,k+1}(x)\quad\text{met}\quad i=-k,\dots,n-1. \tag{5.22}$$
<p>Dat ze op \([t_0,t_n]\) een basis vormen, volgt uit de eigenschappen in de volgende les.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel knooppunten heb je in totaal nodig voor een B-splinebasis van kubische splines op t₀, …, t₈?',
      opts: ['9', '12', '15'], correct: 2, why: 'Met n = 8 en k = 3 heb je n + 2k + 1 = 15 knooppunten, 3 extra links en 3 extra rechts. Die bepalen n + k = 11 B-splines.' });
  },
});
