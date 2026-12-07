/* =====================================================================
   Hoofdstuk 5 · stap 2: Gedeelde differenties en de definitie van B-splines (§5.3.1–5.3.2)
   ===================================================================== */
lessons.push({
  id: 'h5-bspline-def', title: 'Gedeelde differenties en B-splines',
  lead: 'Een B-spline is een gedeelde differentie van een afgeknotte macht. Die korte definitie geeft een basis van functies die elk maar op een paar intervallen leven.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Gedeelde differenties</h2>
<p>Je kent ze uit een vorige cursus numerieke wiskunde; we herhalen wat we nodig hebben.</p></div>`);
    add(root, B('definitie', ' 5.3.4: gedeelde differentie', tex`<p>De gedeelde differentie van orde 0 is \(f[x_i]=f(x_i)=f_i\). Voor verschillende punten \(x_i,\dots,x_j\) (\(j\gt i\)) is</p>
$$f[x_i..x_j]=\frac{f[x_{i+1}..x_j]-f[x_i..x_{j-1}]}{x_j-x_i}. \tag{5.11}$$
<p>(We korten \(x_i,\dots,x_j\) af tot \(x_i..x_j\).)</p>
<p>We schrijven ook \(\Delta_t^k(x_i,\dots,x_{i+k})f(t)\): dat toont de orde \(k\), de punten en de veranderlijke \(t\).</p>`));
    add(root, tex`<div class="prose"><p>Je rekent ze uit in een <b>differentietabel</b>; elke waarde vraagt de waarde links ervan en die erboven-links:</p>
$$\begin{array}{llll}x_1&f(x_1)\\x_2&f(x_2)&f[x_1,x_2]\\x_3&f(x_3)&f[x_2,x_3]&f[x_1,x_2,x_3]\\x_4&f(x_4)&f[x_3,x_4]&f[x_2,x_3,x_4]\end{array}$$</div>`);
    add(root, B('voorbeeld', ': een differentietabel en de Newton-vorm', tex`<p><b>Gegeven.</b> \(f(0)=1\), \(f(1)=2\), \(f(2)=2\).</p>
<h4>1. Tabel</h4>
<p>\(f[0,1]=\tfrac{2-1}1=1\), \(f[1,2]=\tfrac{2-2}1=0\), \(f[0,1,2]=\tfrac{0-1}{2-0}=-\tfrac12\).</p>
<h4>2. Newton-vorm</h4>
<p>\(p(x)=1+1\cdot(x-0)\) \(-\tfrac12(x-0)(x-1)\). Controle: \(p(2)=1+2-1=2\). ✓</p>`));
    add(root, B('stelling', ': eigenschappen van gedeelde differenties', tex`<ol><li><b>Lineair</b> in \(f\): \((af+bg)[x_i..x_j]\) \(=a\,f[x_i..x_j]+b\,g[x_i..x_j]\).</li>
<li><b>Newton-vorm</b>: de interpolerende veelterm door \((x_i,f_i),\dots,(x_j,f_j)\) is
$$\begin{aligned}p(x)={}&a_0+a_1(x-x_i)+\dots\\&+a_{j-i}(x-x_i)\cdots(x-x_{j-1}),\end{aligned}$$
met \(a_k=f[x_i,\dots,x_{i+k}]\).</li>
<li><b>Continu</b> in de argumenten als \(f\in C^{j-i}\).</li>
<li><b>Veeltermen</b>: \(p_m[x_i,\dots,x_j]=0\) als \(j-i\gt m\). (De leidende coëfficiënt van de interpolant is nul.)</li>
<li><b>Lineaire combinatie</b> van functiewaarden:
$$f[x_i,\dots,x_j]=\sum_{k=i}^j\lambda_kf_k. \tag{5.17}$$</li>
<li><b>Leibniz</b>: voor \(f=g\cdot h\) is
$$f[x_i..x_j]=\sum_{r=i}^jg[x_i..x_r]\,h[x_r..x_j]. \tag{5.18}$$</li></ol>`));
    add(root, B('voorbeeld', ': hogere differenties van veeltermen', tex`<p><b>Gegeven.</b> \(p(x)=3x+1\) en \(f(x)=x^2\), in \(0,1,2\).</p>
<h4>Uitwerking</h4>
<p>\(p\): \(p[0,1]=p[1,2]=3\), dus \(p[0,1,2]=0\) (eigenschap 4). \(f\): \(f[0,1]=1\), \(f[1,2]=3\), \(f[0,1,2]=\tfrac{3-1}2=1\): de leidende coëfficiënt, gelijk aan \(f''/2!\).</p>
<p><b>Besluit.</b> De \(m\)-de differentie van een veelterm van graad \(m\) is zijn leidende coëfficiënt; hogere differenties zijn nul.</p>`));

    add(root, tex`<div class="prose"><h2>B-splines</h2></div>`);
    add(root, B('definitie', ' 5.3.5: gewone en genormaliseerde B-spline', tex`<p>De <b>gewone B-spline</b> van graad \(k\) (orde \(k+1\)) is</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i..t_{i+k+1})\,(t-x)_+^k, \tag{5.19}$$
<p>en de <b>genormaliseerde B-spline</b> is</p>
$$N_{i,k+1}(x)=(t_{i+k+1}-t_i)\,M_{i,k+1}(x). \tag{5.20}$$`));
    add(root, B('intuitie', ': hoe je (5.19) leest', tex`<p>Houd \(x\) vast. Dan is \(g(t)=(t-x)_+^k\) een gewone functie van \(t\), en \(M_{i,k+1}(x)\) is de gedeelde differentie van \(g\) over de \(k+2\) knooppunten \(t_i,\dots,t_{i+k+1}\): één getal. Verander \(x\), dan verandert dat getal: zo is \(M_{i,k+1}\) een functie van \(x\). De demo hieronder rekent die tabel voor je uit.</p>`));
    add(root, B('stelling', ' 5.3.2', tex`<p>\(M_{i,k+1}\) en \(N_{i,k+1}\) zijn splinefuncties van graad \(k\).</p>`));
    add(root, P(tex`<p>Door (5.17) is</p>
$$M_{i,k+1}(x)=\sum_{s=i}^{i+k+1}\lambda_s\,(t_s-x)_+^k,$$
<p>met \(\lambda_s\) die enkel van de knooppunten afhangen. Dat is een lineaire combinatie van de afgeknotte machten (5.9), dus een spline. \(N_{i,k+1}\) is er een veelvoud van.</p>`));
    add(root, tex`<div class="prose"><h3>Genoeg B-splines voor een basis</h3>
<p>Met \(t_0,\dots,t_n\) kan je \(n-k\) B-splines maken: \(M_{i,k+1}\) voor \(i=0,\dots,n-k-1\) (de laatste gebruikt \(t_{n-k-1+k+1}=t_n\)). De dimensie is \(n+k\), dus er ontbreken er \(2k\). Neem daarom \(k\) <b>extra knooppunten</b> links van \(t_0\) en \(k\) rechts van \(t_n\):</p>
$$t_{-k},\dots,t_{-1},\ t_0,\dots,t_n,\ t_{n+1},\dots,t_{n+k}.$$
<p>Die \(n+2k+1\) knooppunten bepalen de \(n+k\) B-splines \(M_{i,k+1}\), \(i=-k,\dots,n-1\). Op \([t_0,t_n]\) vormen ze een basis (dat volgt uit de eigenschappen in de volgende les).</p></div>`);
    add(root, B('voorbeeld', ': de lineaire B-spline uit de definitie', tex`<p><b>Gegeven.</b> \(k=1\), knooppunten \(t_i,t_{i+1},t_{i+2}\) = \(0,1,2\). Bereken \(M_{0,2}(x)\) voor \(x\in[0,1)\).</p>
<h4>1. Functiewaarden van g(t) = (t − x)₊</h4>
<p>\(g(0)=0\) (want \(0\le x\)), \(g(1)=1-x\), \(g(2)=2-x\).</p>
<h4>2. Differentietabel</h4>
<p>\(g[0,1]=1-x\), \(g[1,2]=1\), \(g[0,1,2]=\dfrac{1-(1-x)}2=\dfrac x2\).</p>
<h4>3. Normaliseren</h4>
<p>\(N_{0,2}(x)=(2-0)\cdot\tfrac x2=x\). Voor \(x\in[1,2)\) geeft dezelfde berekening \(g(1)=0\), \(g[0,1]=0\), \(g[1,2]=2-x\), \(g[0,1,2]=\tfrac{2-x}2\), dus \(N_{0,2}=2-x\).</p>
<p><b>Besluit.</b> \(N_{0,2}\) is het "hoedje" dat stijgt van 0 naar 1 op \([0,1]\) en daalt naar 0 op \([1,2]\).</p>`));

    add(root, tex`<div class="prose"><h2>Demo, een B-spline uit een differentietabel</h2>
<p><b>De vraag.</b> Neem de knooppunten \(0,1,\dots,k+1\). De laatste gedeelde differentie van \(g(t)=(t-x)_+^k\) is \(M_{0,k+1}(x)\), en \(N_{0,k+1}(x)=(k+1)\,M_{0,k+1}(x)\). Zoek voor \(k=2\) de \(x\) waar \(N_{0,3}\) het grootst is. Hoe groot is die waarde?</p>
<p><b>Wat je ziet.</b> Boven de differentietabel voor de gekozen \(x\). De eerste kolom bevat \(g(t)\), de laatste waarde onderaan rechts is \(M_{0,k+1}(x)\). Onder de grafiek van \(N_{0,k+1}\), met het punt dat uit de tabel volgt.</p>
<p><b>Probeer dit.</b> Schuif \(x\) en kijk hoe de laatste waarde van de tabel verandert. Zet \(x\) ook eens buiten \([0,k+1]\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let k = 2, x = 0.6;
      const draw = () => {
        const T = Array.from({ length: k + 2 }, (_, i) => i), g = t => (t > x ? Math.pow(t - x, k) : 0);
        const tab = divdiff(T, g);
        let h = '<div class="scroll-x"><table class="data" aria-label="gedeelde differenties"><tr><th>t</th><th>g(t)</th>';
        for (let r = 1; r <= k + 1; r++) h += `<th>orde ${r}</th>`;
        h += '</tr>';
        for (let i = 0; i <= k + 1; i++) {
          h += `<tr><td>${i}</td>`;
          for (let r = 0; r <= k + 1; r++) h += r <= i ? `<td${r === k + 1 ? ' style="font-weight:700;color:var(--hot)"' : ''}>${nl(tab[r][i - r], 4)}</td>` : '<td></td>';
          h += '</tr>';
        }
        h += '</table></div>';
        const M = tab[k + 1][0], Nv = (k + 1) * M, xs = linspace(-0.5, k + 1.5, 301), mid = (k + 1) / 2, ok = Math.abs(x - mid) < 0.026;
        const curve = xs.map(z => [z, z < 0 || z >= k + 1 ? 0 : Nrec(T, 0, k + 1, z)]);
        out.innerHTML = h + ui.plot({ x: [-0.5, k + 1.5], y: [-0.05, 1.05], xlabel: 'x', height: 190, aria: 'B-spline en het punt uit de tabel',
          series: [{ pts: curve, color: 'var(--accent)', width: 2, label: `N₀,${SUB(k + 1)}(x)` }, { pts: [[x, 0], [x, Nv]], color: 'var(--muted)', dash: '2 3', width: 1 }, { pts: [[x, Nv]], color: ok ? 'var(--ok)' : 'var(--hot)', marker: true, r: 5, noLine: true, label: 'uit de tabel' }] })
          + DEMO.note(ok
            ? `Gevonden. In x = ${nl(x, 2)}, het midden van de drager, is N₀,${SUB(k + 1)} = ${k + 1} · ${nl(M, 4)} = ${nl(Nv, 4)}.`
            : x <= 0 || x >= k + 1
              ? `In x = ${nl(x, 2)} is de laatste differentie 0. ${x <= 0 ? 'Links is g(t) = (t − x)ᵏ een gewone veelterm van graad k, en de differentie van orde k + 1 daarvan is 0.' : 'Rechts zijn alle g(tᵢ) nul.'}`
              : `In x = ${nl(x, 2)} is M₀,${SUB(k + 1)} = ${nl(M, 4)} en N₀,${SUB(k + 1)} = ${nl(Nv, 4)}.`, ok);
      };
      ui.slider(c, { label: 'graad k', min: 1, max: 4, step: 1, value: 2, fmt: v => String(v) }, v => { k = v; draw(); });
      const sl = ui.slider(c, { label: 'x', min: -0.5, max: 5.5, step: 0.05, value: 0.6, fmt: v => nl(v, 2) }, v => { x = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, (k + 1) / 2));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(k=2\) is \(N_{0,3}\) het grootst in het midden \(x=1.5\), met waarde \(\tfrac34\). De B-spline is symmetrisch omdat de knooppunten equidistant zijn. Buiten \([0,k+1]\) is de laatste differentie nul. Links van 0 is \(g(t)=(t-x)^k\) voor alle knooppunten een gewone veelterm van graad \(k\), en de gedeelde differentie van orde \(k+1\) van zo'n veelterm is nul. Rechts van \(k+1\) zijn alle \(g(t_i)\) nul. Dat is de lokale drager die de volgende les uitwerkt. Voor elke \(k\) ligt het maximum in het midden \((k+1)/2\).</p></div>`);
    ui.quiz(root, { q: 'Hoeveel knooppunten heb je in totaal nodig voor een B-splinebasis van kubische splines op t₀, …, t₈?',
      opts: ['9', '12', '15'], correct: 2, why: 'n = 8, k = 3: n + 2k + 1 = 15 knooppunten (3 extra links, 3 extra rechts), die n + k = 11 B-splines bepalen.' });
  },
  kern: [
    tex`Gedeelde differentie: \(f[x_i..x_j]=\) \(\big(f[x_{i+1}..x_j]-f[x_i..x_{j-1}]\big)\) \(/(x_j-x_i)\); lineair, Newton-coëfficiënten, nul voor veeltermen van te lage graad, Leibniz voor producten.`,
    tex`\(M_{i,k+1}(x)=\) \(\Delta_t^{k+1}(t_i..t_{i+k+1})(t-x)_+^k\), \(N_{i,k+1}=(t_{i+k+1}-t_i)M_{i,k+1}\).`,
    tex`B-splines zijn splines (combinatie van \((t_s-x)_+^k\)); met \(k\) extra knooppunten aan elke kant krijg je \(n+k\) B-splines \(i=-k..n-1\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \(f[1,2,4]\) voor \(f(x)=1/x\).</p>`,
      a: tex`<p>\(f[1,2]=\tfrac{1/2-1}1=-\tfrac12\), \(f[2,4]=\tfrac{1/4-1/2}2=-\tfrac18\), \(f[1,2,4]=\dfrac{-1/8+1/2}{3}=\tfrac18\). (Algemeen: \(f[x_0,\dots,x_m]=(-1)^m/(x_0\cdots x_m)\) voor \(1/x\).)</p>` },
    { t: 'reken', q: tex`<p>Bereken met de definitie \(N_{0,1}(x)\) voor knooppunten \(t_0\lt t_1\).</p>`,
      a: tex`<p>\(M_{0,1}(x)=\dfrac{(t_1-x)_+^0-(t_0-x)_+^0}{t_1-t_0}\), met \((t-x)_+^0=1\) als \(t\gt x\) en anders 0. Voor \(t_0\le x\lt t_1\) is dat \(\tfrac1{t_1-t_0}\), anders 0. Dus \(N_{0,1}=1\) op \([t_0,t_1)\) en 0 elders.</p>` },
    { t: 'examen', q: tex`<p>Definieer de genormaliseerde B-spline en toon aan dat het een splinefunctie is. Hoeveel B-splines heb je nodig voor een basis, en hoe kom je eraan?</p>`,
      a: tex`<p>\(N_{i,k+1}(x)=\) \((t_{i+k+1}-t_i)\) \(\cdot\Delta_t^{k+1}(t_i..t_{i+k+1})(t-x)_+^k\). Een gedeelde differentie is een lineaire combinatie van functiewaarden, dus \(N_{i,k+1}=\sum_s\mu_s(t_s-x)_+^k\): een spline. De dimensie is \(n+k\); met \(t_0..t_n\) alleen heb je er \(n-k\), dus voeg je \(k\) knooppunten links en \(k\) rechts toe.</p>` },
  ],
});
