/* =====================================================================
   Hoofdstuk 5 · stap 4: Rekenen met splines in B-splinevoorstelling (§5.3.4)
   ===================================================================== */
lessons.push({
  id: 'h5-deboor', title: 'Evalueren en afleiden: de Boor',
  lead: 'Een spline in B-splinevorm is een lijst coëfficiënten. Het algoritme van de Boor evalueert hem met herhaald lineair interpoleren, en de afgeleide is opnieuw een spline met eenvoudig te berekenen coëfficiënten.',
  build(root) {
    add(root, tex`<div class="prose"><p>Elke spline van graad \(k\) is een combinatie van de \(n+k\) B-splines:</p>
$$s(x)=\sum_{i=-k}^{n-1}c_i\,N_{i,k+1}(x). \tag{5.32}$$
<p>Die voorstelling is stabiel en leent zich tot snelle evaluatie en differentiatie.</p>
<h2>Evalueren</h2>
<p>Carl de Boor stelde in 1972 een efficiënt en stabiel algoritme voor dat \(s(x)\) uitrekent zonder de B-splines zelf te evalueren.</p></div>`);
    add(root, B('stelling', ' 5.3.3 (de Boor)', tex`<p>Zij \(x\in[t_j,t_{j+1})\). Stel \(c_i^{[0]}=c_i\) en voor \(r=1,\dots,k\)</p>
$$c_i^{[r]}=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]}, \tag{5.33}$$
$$\alpha_{i,r}=\frac{x-t_i}{t_{i+k+1-r}-t_i}.$$
<p>Dan is \(s(x)=c_j^{[k]}\).</p>`));
    add(root, P(tex`<p>Vul de recursie (5.27) in (5.32) in en verschuif de index in de tweede som (\(i+1\to i\)):</p>
$$\begin{aligned}s(x)&=\sum_ic_i\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x),\end{aligned}$$
<p>met \(c_i^{[1]}\) precies (5.33) voor \(r=1\). (De randtermen vallen weg omdat de betrokken B-splines op \([t_0,t_n]\) nul zijn.) Zo verder: \(s=\sum c_i^{[r]}N_{i,k+1-r}=\dots=\sum c_i^{[k]}N_{i,1}\). Op \([t_j,t_{j+1})\) is enkel \(N_{j,1}=1\), dus \(s(x)=c_j^{[k]}\).</p>`));
    add(root, tex`<div class="prose"><p>Je ordent het rekenwerk in een driehoekige tabel. Enkel de \(k+1\) coëfficiënten \(c_{j-k},\dots,c_j\) van de B-splines die in \(x\) niet nul zijn, doen mee:</p>
$$\begin{array}{llll}c_{j-k}\\c_{j-k+1}&c_{j-k+1}^{[1]}\\\ \vdots&\ \vdots&\ddots\\c_j&c_j^{[1]}&\cdots&c_j^{[k]}=s(x)\end{array}$$
<p>Elke nieuwe waarde is een <b>convexe combinatie</b> (\(0\le\alpha\le1\)) van de twee waarden links en linksboven: daarom is het algoritme zo stabiel. Voor \(x=b\) neem je \(j=n-1\).</p></div>`);
    add(root, B('voorbeeld', ': de Boor voor k = 1', tex`<p><b>Gegeven.</b> Knooppunten \(t_0=0\), \(t_1=1\), \(t_2=2\); \(c_0=1\), \(c_1=3\); \(x=1.5\in[t_1,t_2)\), dus \(j=1\).</p>
<h4>Uitwerking</h4>
<p>Eén stap: \(\alpha_{1,1}=\dfrac{1.5-1}{2-1}=0.5\), \(s=0.5\cdot3+0.5\cdot1=2\).</p>
<h4>Controle</h4>
<p>\(N_{0,2}(1.5)=N_{1,2}(1.5)=0.5\), dus \(s=0.5\cdot1+0.5\cdot3=2\). ✓</p>
<p><b>Besluit.</b> Voor \(k=1\) is de Boor gewoon lineaire interpolatie tussen opeenvolgende coëfficiënten (zo ook: \(x=1.25\), \(c_0=0\), \(c_1=4\) geeft \(\alpha=0.25\) en \(s=1\)).</p>`));
    add(root, B('voorbeeld', ': de Boor voor een kwadratische spline', tex`<p><b>Gegeven.</b> Knooppunten \(t_i=i\), \(k=2\), \(x=2.5\in[t_2,t_3)\), dus \(j=2\). De relevante coëfficiënten zijn \(c_0=1\), \(c_1=4\), \(c_2=2\).</p>
<h4>1. Stap r = 1</h4>
<p>\(\alpha_{1,1}=\dfrac{2.5-1}{t_3-t_1}=0.75\): \(c_1^{[1]}=0.75\cdot4+0.25\cdot1=3.25\).<br>
\(\alpha_{2,1}=\dfrac{2.5-2}{t_4-t_2}=0.25\): \(c_2^{[1]}=0.25\cdot2+0.75\cdot4=3.5\).</p>
<h4>2. Stap r = 2</h4>
<p>\(\alpha_{2,2}=\dfrac{2.5-2}{t_3-t_2}=0.5\): \(c_2^{[2]}=0.5\cdot3.5+0.5\cdot3.25=3.375\).</p>
<h4>3. Controle met de B-splines</h4>
<p>In \(x=2.5\) is \(N_{0,3}=0.125\), \(N_{1,3}=0.75\), \(N_{2,3}=0.125\), dus \(s=0.125+3+0.25=3.375\). ✓</p>`));

    add(root, tex`<div class="prose"><h2>Afleiden</h2>
<p>Met de afgeleide van een B-spline (5.31) wordt de afgeleide van een spline opnieuw een spline, nu van graad \(k-1\):</p></div>`);
    add(root, B('stelling', ' 5.3.4', tex`$$s^{(r)}(x)=\sum_{i=-(k-r)}^{n-1}c_i^{(r)}N_{i,k+1-r}(x), \tag{5.35}$$
<p>met \(c_i^{(0)}=c_i\) en</p>
$$c_i^{(r)}=(k+1-r)\,\frac{c_i^{(r-1)}-c_{i-1}^{(r-1)}}{t_{i+k+1-r}-t_i}. \tag{5.36}$$
<p>Voor \(r=k\) geeft dit de rechterafgeleide.</p>`));
    add(root, P(tex`<p>Voor \(r=1\), met (5.31):</p>
$$\begin{aligned}s'(x)&=\sum_ic_i\,k\Bigl(\frac{N_{i,k}}{t_{i+k}-t_i}-\frac{N_{i+1,k}}{t_{i+k+1}-t_{i+1}}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}k\,\frac{c_i-c_{i-1}}{t_{i+k}-t_i}\,N_{i,k}(x),\end{aligned}$$
<p>door in de tweede som \(i+1\) te vervangen door \(i\). Dat is (5.36) voor \(r=1\); hogere afgeleiden volgen door inductie.</p>`));
    add(root, tex`<div class="prose"><p>Om \(s^{(r)}(x)\) in één punt te kennen, zet je de \(k+1\) relevante coëfficiënten onder elkaar, vorm je met (5.36) een trapeziumvormige tabel (elke kolom één korter), en pas je op de laatste kolom het schema van de Boor toe (nu voor graad \(k-r\)).</p></div>`);
    add(root, B('voorbeeld', ': de afgeleide van de kwadratische spline', tex`<p><b>Gegeven.</b> Dezelfde spline: \(t_i=i\), \(k=2\), \(c_0=1\), \(c_1=4\), \(c_2=2\), \(x=2.5\).</p>
<h4>1. Coëfficiënten van s′ (graad 1)</h4>
<p>\(c_i^{(1)}=2\,\dfrac{c_i-c_{i-1}}{t_{i+2}-t_i}=c_i-c_{i-1}\): \(c_1^{(1)}=3\), \(c_2^{(1)}=-2\).</p>
<h4>2. de Boor voor graad 1</h4>
<p>\(\alpha=\dfrac{2.5-2}{t_3-t_2}=0.5\): \(s'(2.5)=0.5\cdot(-2)+0.5\cdot3=0.5\).</p>
<h4>3. Controle</h4>
<p>Op \([2,3)\) is \(s=\tfrac12(3-x)^2+4N_{1,3}+(x-2)^2\) met \(N_{1,3}'(2.5)=0\), dus \(s'(2.5)=-0.5+0+1=0.5\). ✓</p>`));

    add(root, tex`<div class="prose"><h2>Demo, de Boor stap voor stap</h2>
<p><b>De vraag.</b> Een kubische spline \(s=\sum_ic_iN_{i,4}\) op de knooppunten van Voorbeeld 5.1. Om \(s(x)\) uit te rekenen gebruikt de Boor enkel de \(k+1=4\) coëfficiënten die in \(x\) meetellen. Zoek een \(x\) in \([0,1]\) waar \(s(x)\) niet afhangt van de rode coëfficiënt \(c_0\).</p>
<p><b>Wat je ziet.</b> De spline (blauw) en haar <b>controlepolygoon</b> (grijs). Elke \(c_i\) staat boven het gemiddelde van de \(k\) inwendige knooppunten van \(N_{i,4}\). De grijze strook is de drager van \(N_{0,4}\), daar hangt \(s\) van \(c_0\) af. Onder de driehoekstabel van de Boor voor de gekozen \(x\). Elke kolom is een convexe combinatie van de vorige, de laatste waarde is \(s(x)\).</p>
<p><b>Probeer dit.</b> Verander eerst de waarde van \(c_0\) en kijk waar de spline beweegt. Schuif dan \(x\) tot \(c_0\) uit de tabel verdwijnt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const t = [0, 0.1, 0.3, 0.5, 0.8, 1], k = 3, T = extend(t, k, 0.1), m = T.length - k - 1, sel = k;
      let x = 0.42;
      const cc = [0.2, 1.0, -0.4, 0.8, 1.4, 0.3, -0.6, 0.5, 1.2].slice(0, m);
      const xs = linspace(0, 1, 301), gre = cc.map((_, j) => { let s = 0; for (let q = 1; q <= k; q++) s += T[j + q]; return s / k; });
      const lowAff = Math.max(0, T[sel]), hiAff = Math.min(1, T[sel + k + 1]);
      const draw = () => {
        const sv = xs.map(z => splineVal(T, cc, k, z)), db = deBoor(T, cc, k, x), used = [db.J - k, db.J], ok = sel < used[0] || sel > used[1];
        const lo = Math.min(...cc, ...sv) - 0.3, hi = Math.max(...cc, ...sv) + 0.2;
        let tbl = '<div class="scroll-x"><table class="data" aria-label="driehoekstabel van de Boor"><tr><th></th>';
        for (let r = 0; r <= k; r++) tbl += `<th>r = ${r}</th>`;
        tbl += '</tr>';
        for (let q = 0; q <= k; q++) {
          const idx = db.J - k + q, red = idx === sel ? ' style="color:var(--hot);font-weight:700"' : '';
          tbl += `<tr><th${red}>c${SUB(idx - k)}</th>`;
          for (let r = 0; r <= k; r++) tbl += r <= q ? `<td${r === 0 ? red : r === k && q === k ? ' style="font-weight:700"' : ''}>${nl(db.tab[r][q - r], 4)}</td>` : '<td></td>';
          tbl += '</tr>';
        }
        tbl += '</table></div>';
        out.innerHTML = ui.plot({ x: [-0.05, 1.05], y: [lo, hi], xlabel: 'x', height: 240, aria: 'spline met controlepolygoon',
          series: [{ pts: [[lowAff, lo + 0.04], [hiAff, lo + 0.04]], color: 'color-mix(in srgb, var(--hot) 35%, transparent)', width: 8, label: 'drager van N₀,₄' },
            { pts: gre.map((g, j) => [g, cc[j]]).filter(p => p[0] > -0.06 && p[0] < 1.06), color: 'var(--muted)', dash: '4 3', marker: true, r: 3, width: 1.4, label: 'controlepolygoon' },
            { pts: xs.map((z, i) => [z, sv[i]]), color: 'var(--accent)', width: 2.5, label: 's(x)' },
            { pts: [[gre[sel], cc[sel]]], color: 'var(--hot)', marker: true, r: 6, noLine: true, label: 'c₀' },
            { pts: [[x, db.val]], color: ok ? 'var(--ok)' : 'var(--ink)', marker: true, r: 5, noLine: true },
            { pts: t.map(z => [z, lo + 0.04]), color: 'var(--ink)', marker: true, r: 2.5, noLine: true }] })
          + tbl + DEMO.note(ok
            ? `Gevonden. x = ${nl(x, 2)} ligt in [t${SUB(db.J - k)}, t${SUB(db.J - k + 1)}), buiten de drager [0, 0.8] van N₀,₄. De Boor gebruikt c${SUB(used[0] - k)} tot c${SUB(used[1] - k)}, en s(x) = ${nl(db.val, 4)} verandert niet als je c₀ verschuift.`
            : `x = ${nl(x, 2)} ligt in [t${SUB(db.J - k)}, t${SUB(db.J - k + 1)}). De Boor gebruikt c${SUB(used[0] - k)} tot c${SUB(used[1] - k)}, ook c₀. Hier is s(x) = ${nl(db.val, 4)}.`, ok);
      };
      const sl = ui.slider(c, { label: 'x', min: 0, max: 1, step: 0.01, value: 0.42, fmt: v => nl(v, 2) }, v => { x = v; draw(); });
      ui.slider(c, { label: 'waarde c₀', min: -1.5, max: 2, step: 0.05, value: cc[sel], fmt: v => nl(v, 2) }, v => { cc[sel] = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 0.9));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(x\in[0.8,1]\) speelt \(c_0\) geen rol. De drager van \(N_{0,4}\) is \([t_0,t_4]=[0,0.8]\), dus enkel daar verandert de spline als je \(c_0\) verschuift. In elk punt doen maar vier coëfficiënten mee. Dat is de lokale controle van een spline. De Boor maakt daar handig gebruik van. Hij zoekt het interval \([t_j,t_{j+1})\) van \(x\), neemt \(c_{j-3},\dots,c_j\) en combineert ze drie keer na elkaar. Elk getal in de tabel ligt tussen de twee getallen links ervan. De spline volgt het controlepolygoon, maar gladder.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel coëfficiënten heb je nodig om een kubische spline in één punt te evalueren met de Boor?',
      opts: ['3', '4', 'alle n + 3'], correct: 1, why: 'In een punt zijn hoogstens k + 1 = 4 B-splines niet nul, dus enkel c_{j−3}, …, c_j doen mee.' });
  },
  kern: [
    tex`\(s=\sum_{i=-k}^{n-1}c_iN_{i,k+1}\); in \(x\in[t_j,t_{j+1})\) tellen enkel \(c_{j-k},\dots,c_j\) mee.`,
    tex`De Boor: \(c_i^{[r]}=\alpha_{i,r}c_i^{[r-1]}+(1-\alpha_{i,r})c_{i-1}^{[r-1]}\), \(\alpha_{i,r}=\frac{x-t_i}{t_{i+k+1-r}-t_i}\); \(s(x)=c_j^{[k]}\). Convexe combinaties, dus stabiel.`,
    tex`Afgeleide: spline van graad \(k-1\) met \(c_i^{(1)}=k\frac{c_i-c_{i-1}}{t_{i+k}-t_i}\); daarna de Boor.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Knooppunten \(t_i=i\), \(k=2\), coëfficiënten \(c_0=0\), \(c_1=2\), \(c_2=0\). Bereken \(s(2.5)\) met de Boor.</p>`,
      a: tex`<p>\(c_1^{[1]}=0.75\cdot2+0.25\cdot0=1.5\), \(c_2^{[1]}=0.25\cdot0+0.75\cdot2=1.5\), \(c_2^{[2]}=0.5\cdot1.5+0.5\cdot1.5=1.5\). Controle: \(2\cdot N_{1,3}(2.5)=2\cdot0.75=1.5\). ✓</p>` },
    { t: 'reken', q: tex`<p>Toon met (5.36) dat de afgeleide van een spline met allemaal gelijke coëfficiënten nul is. Wat zegt dat over \(\sum_iN_{i,k+1}\)?</p>`,
      a: tex`<p>\(c_i-c_{i-1}=0\) voor alle \(i\), dus alle \(c_i^{(1)}=0\) en \(s'\equiv0\): \(s\) is constant. Met \(c_i=1\) is \(s=\sum N_{i,k+1}\) dus constant, en (partitie van de eenheid) gelijk aan 1.</p>` },
    { t: 'examen', q: tex`<p>Formuleer en bewijs het algoritme van de Boor. Waarom is het numeriek stabiel?</p>`,
      a: tex`<p>Zie Stelling 5.3.3: met de recursie (5.27) herschrijf je \(\sum c_iN_{i,k+1}\) als \(\sum c_i^{[1]}N_{i,k}\), enzovoort tot \(\sum c_i^{[k]}N_{i,1}\), en op \([t_j,t_{j+1})\) blijft \(c_j^{[k]}\) over. Elke stap neemt een convexe combinatie (\(0\le\alpha_{i,r}\le1\) voor de relevante \(i\)), zodat fouten niet worden opgeblazen en tussenresultaten binnen het bereik van de coëfficiënten blijven.</p>` },
  ],
});
