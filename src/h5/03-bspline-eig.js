/* =====================================================================
   Hoofdstuk 5 · stap 3: Eigenschappen van B-splines (§5.3.3)
   ===================================================================== */
lessons.push({
  id: 'h5-bspline-eig', title: 'Eigenschappen van B-splines',
  lead: 'Waarom zijn B-splines zo handig? Ze leven elk op k + 1 intervallen, zijn daar positief, volgen uit een eenvoudige recursie en tellen overal op tot 1.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De definitie met gedeelde differenties is kort, maar niet handig om mee te rekenen. Uit die definitie volgen eenvoudige eigenschappen. Een B-spline van graad 0 is een blokje op één interval. Een B-spline van graad \(k\) is een gewogen gemiddelde van twee naburige B-splines van graad \(k-1\). Zo bouw je ze laag per laag op, met de recursie van Cox en de Boor.</p>
<p>Daaruit volgt de rest. Een B-spline is enkel niet nul op \(k+1\) naburige intervallen, en daar is ze positief. Alle B-splines samen tellen op tot 1. En de afgeleide van een B-spline is een verschil van twee B-splines van lagere graad.</p>
<h2>Eigenschappen van B-splines</h2>
<p>Met de differentietabel kan je \(M_{i,k+1}(x)\) en \(N_{i,k+1}(x)\) evalueren voor verschillende \(x\). De cursus deed dat voor de knooppunten \(t_i=i\) en verschillende graden \(k\). De figuur toont de genormaliseerde B-splines \(N_{0,k+1}\) van graad \(k=1,2,3,4\) met de knooppunten \(0,1,2,\dots\), zoals Figuur 5.3 van de cursus.</p></div>`);
    {
      const xs = linspace(0, 5, 401), cell = k => {
        const T = Array.from({ length: k + 2 }, (_, i) => i), top = Nrec(T, 0, k + 1, (k + 1) / 2);
        return `<div style="min-width:0"><p style="margin:2px 0 0;text-align:center;font-weight:600">k = ${k}, drager [0, ${k + 1}], top ${nl(top, 3)}</p>${ui.plot({
          x: [0, 5], y: [-0.04, 1.06], width: 340, height: 150, xticks: [0, 1, 2, 3, 4, 5], aria: `genormaliseerde B-spline van graad ${k}`,
          series: [...T.map(t => ({ pts: [[t, -1], [t, 2]], color: 'var(--line)', width: 1, dash: '3 4' })),
            { pts: xs.map(x => [x, x >= k + 1 ? 0 : Nrec(T, 0, k + 1, x)]), color: 'var(--accent)', width: 2.2 },
            { pts: T.map(t => [t, 0]), color: 'var(--warm)', marker: true, noLine: true, r: 3.5 }] })}</div>`;
      };
      add(root, tex`<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:4px 16px">${[1, 2, 3, 4].map(cell).join('')}</div><figcaption>De genormaliseerde B-splines \(N_{0,k+1}(x)\) met knooppunten \(t_i=i\) (oranje). Hoe hoger de graad, hoe breder en gladder het bultje en hoe lager de top. De drager telt altijd \(k+1\) intervallen.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose"><p>We leiden nu hun eigenschappen af.</p></div>`);
    add(root, B('eigenschap', ' 5.1', tex`$$M_{i,1}(x)=\begin{cases}\dfrac1{t_{i+1}-t_i}&\text{voor }t_i\le x\lt t_{i+1},\\0&\text{elders,}\end{cases} \tag{5.23}$$
$$N_{i,1}(x)=\begin{cases}1&\text{voor }t_i\le x\lt t_{i+1},\\0&\text{elders.}\end{cases} \tag{5.24}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Schrijf de differentie van orde 1 uit en kijk naar de trapfunctie \((t-x)_+^0\).</p>
<p>Per definitie is</p>
$$M_{i,1}(x)=\Delta_t^1(t_i,t_{i+1})(t-x)_+^0=\frac{(t_{i+1}-x)_+^0-(t_i-x)_+^0}{t_{i+1}-t_i}.$$
<p>Hier is \((t-x)_+^0=0\) voor \(t\le x\) en \(1\) voor \(t\gt x\). Voor \(t_i\le x\lt t_{i+1}\) is de teller \(1-0=1\). Voor \(x\lt t_i\) is hij \(1-1=0\), en voor \(x\ge t_{i+1}\) is hij \(0-0=0\). Dat is (5.23). Met de definitie van \(N_{i,k+1}\) volgt (5.24) meteen.</p>`));
    add(root, B('eigenschap', ' 5.2: lokale drager', tex`$$\begin{aligned}&M_{i,k+1}(x)=0\quad\text{voor}\\&x\le t_i\ \text{en}\ x\ge t_{i+k+1}\qquad(k\ge1).\end{aligned} \tag{5.25}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Rechts van alle knooppunten zijn alle functiewaarden nul. Links van alle knooppunten is \((t-x)_+^k\) een gewone veelterm van graad \(k\) in \(t\), en een differentie van orde \(k+1\) daarvan is nul.</p>
<p>We zagen dat</p>
$$M_{i,k+1}(x)=\sum_{s=i}^{i+k+1}\lambda_sf_s\quad\text{met}\quad f_s=(t_s-x)_+^k.$$
<p>Als \(x\ge t_{i+k+1}\), dan zijn alle \(f_s\) nul. Als \(x\le t_i\), dan mag je het plusteken weglaten in elke \(f_s\). De B-spline wordt dan</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\dots,t_{i+k+1})(t-x)^k.$$
<p>Dat is identiek nul, want het is een differentie van orde \(k+1\) van een veelterm van graad \(k\) in \(t\), zie (5.16).</p>`));
    add(root, B('eigenschap', ' 5.3: recursie', tex`<p>Voor de gewone en de genormaliseerde B-splines gelden de recursiebetrekkingen</p>
$$\begin{aligned}M_{i,k+1}(x)&=\frac{x-t_i}{t_{i+k+1}-t_i}M_{i,k}(x)\\&\quad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}M_{i+1,k}(x),\end{aligned} \tag{5.26}$$
$$\begin{aligned}N_{i,k+1}(x)&=\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)\\&\quad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x).\end{aligned} \tag{5.27}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Splits \((t-x)_+^k\) in \((t-x)_+^{k-1}\) maal \((t-x)\) en pas de formule van Leibniz toe. Omdat \(t-x\) van graad 1 is in \(t\), blijven er maar twee termen over.</p>
<p>Voor \(k\ge1\) is \((t-x)_+^k=(t-x)_+^{k-1}\cdot(t-x)\). Vul dat in in (5.19) en pas Leibniz (5.18) toe, met \(g=(t-x)_+^{k-1}\) en \(h=t-x\). De factor \(h\) is een veelterm van graad 1 in \(t\). Al zijn differenties van orde 2 of hoger zijn nul, dus enkel de laatste twee termen van de som blijven over.</p>
$$\begin{aligned}M_{i,k+1}(x)&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})\bigl\{(t-x)_+^{k-1}\cdot(t-x)\bigr\}\\&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\\&\qquad\cdot\Delta_t^0(t_{i+k+1})(t-x)\\&\quad+\Delta_t^k(t_i,\dots,t_{i+k})(t-x)_+^{k-1}\\&\qquad\cdot\Delta_t^1(t_{i+k},t_{i+k+1})(t-x)\\&=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\cdot(t_{i+k+1}-x)\\&\quad+M_{i,k}(x)\cdot1.\end{aligned}$$
<p>Schrijf de differentie van orde \(k+1\) met (5.11) als een combinatie van twee differenties van orde \(k\). Met de definitie van B-spline wordt dat</p>
$$M_{i,k+1}(x)=\frac{M_{i+1,k}(x)-M_{i,k}(x)}{t_{i+k+1}-t_i}\cdot(t_{i+k+1}-x)+M_{i,k}(x).$$
<p>Breng de termen met \(M_{i,k}\) samen. Hun coëfficiënt is \(1-\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}=\frac{x-t_i}{t_{i+k+1}-t_i}\). Dat geeft (5.26). Vervang tot slot \(M_{i,k}=N_{i,k}/(t_{i+k}-t_i)\) en \(M_{i+1,k}=N_{i+1,k}/(t_{i+k+1}-t_{i+1}\)) en vermenigvuldig met \(t_{i+k+1}-t_i\). Dan krijg je (5.27).</p>`));
    add(root, tex`<div class="prose"><p>De recursie mengt twee B-splines van lagere graad. De gewichten \(\frac{x-t_i}{t_{i+k}-t_i}\) en \(\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}\) lopen lineair van 0 naar 1 en omgekeerd. Reken ze eens met de hand na, met \(t_i=i\) voor \(i=0,1,2,3\). In \(x=1.5\) is \(N_{1,1}=1\) en \(N_{2,1}=0\), dus</p>
$$N_{1,2}(1.5)=\frac{1.5-1}{2-1}\cdot1+\frac{3-1.5}{3-2}\cdot0=0.5.$$
<p>Op dezelfde manier is \(N_{0,2}(1.5)=0.5\). Dan is</p>
$$N_{0,3}(1.5)=\frac{1.5-0}{2-0}\cdot0.5+\frac{3-1.5}{3-1}\cdot0.5=0.75.$$
<p>In het midden van haar drager \([0,3]\) bereikt de uniforme kwadratische B-spline haar maximum \(\tfrac34\).</p></div>`);
    add(root, B('eigenschap', ' 5.4: positiviteit', tex`$$M_{i,k+1}(x)\gt0\quad\text{voor}\quad t_i\lt x\lt t_{i+k+1}\qquad(k\ge1). \tag{5.28}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Volledige inductie op de recursie. Beide termen zijn een positief gewicht maal een B-spline die positief is op een deel van het interval. Samen dekken ze het hele open interval.</p>
<p>Voor \(k=1\) is de recursie</p>
$$M_{i,2}(x)=\frac{x-t_i}{t_{i+2}-t_i}M_{i,1}(x)+\frac{t_{i+2}-x}{t_{i+2}-t_i}M_{i+1,1}(x).$$
<p>Schrijf het rechterlid als \(A\cdot B+C\cdot D\). Dan is \(A\gt0\) voor \(x\in(t_i,\infty)\). \(B\gt0\) voor \(x\in[t_i,t_{i+1})\) en nul daarbuiten. \(C\gt0\) voor \(x\in(-\infty,t_{i+2})\). En \(D\gt0\) voor \(x\in[t_{i+1},t_{i+2})\) en nul daarbuiten. Dus is \(M_{i,2}(x)\gt0\) voor \(x\in(t_i,t_{i+2})\).</p>
<p>Voor de inductiestap schrijf je de recursie (5.26) opnieuw als \(A\cdot B+C\cdot D\). Nu is \(A\gt0\) voor \(x\in(t_i,\infty)\). Volgens de inductiehypothese is \(B\gt0\) voor \(x\in(t_i,t_{i+k})\) en nul daarbuiten. \(C\gt0\) voor \(x\in(-\infty,t_{i+k+1})\). En \(D\gt0\) voor \(x\in(t_{i+1},t_{i+k+1})\) en nul daarbuiten. Dus is \(M_{i,k+1}(x)\gt0\) voor \(x\in(t_i,t_{i+k+1})\).</p>`));
    add(root, B('eigenschap', ' 5.5', tex`$$\begin{aligned}&M_{i,k+1}^{(j)}(t_i)=M_{i,k+1}^{(j)}(t_{i+k+1})=0\\&\text{voor}\quad j=0,\dots,k-1\qquad(k\ge1).\end{aligned} \tag{5.29}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> \(M_{i,k+1}\) is een spline, dus de afgeleiden tot orde \(k-1\) zijn continu. Buiten de drager is de functie nul, dus ook haar afgeleiden.</p>
<p>We toonden al aan dat \(M_{i,k+1}(x)\) een spline is. Het gevraagde volgt meteen uit de tweede voorwaarde in de definitie van splinefuncties en uit (5.25).</p>`));
    add(root, B('eigenschap', ' 5.6: partitie van de eenheid', tex`$$\sum_{i=-k}^{n-1}N_{i,k+1}(x)=1\quad\text{voor}\quad x\in[t_0,t_n]\qquad(k\ge1). \tag{5.30}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Pas de recursie toe op elke term van de som. Telkens twee termen met dezelfde \(N_{i,k}\) tellen samen op tot gewicht 1. Zo daalt de graad met één, en de som blijft gelijk. Op het einde blijft één blokje van graad 0 over, en dat is 1.</p>
<p>Neem \(x\in[t_j,t_{j+1})\). Door (5.25) zijn enkel de B-splines met \(i=j-k,\dots,j\) daar niet nul. Met de recursie is</p>
$$\begin{aligned}\sum_{i=-k}^{n-1}N_{i,k+1}(x)&=\sum_{i=j-k}^jN_{i,k+1}(x)\\&=\sum_{i=j-k}^j\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)\\&\qquad+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\frac{x-t_{j-k}}{t_j-t_{j-k}}N_{j-k,k}(x)\\&\quad+\sum_{i=j-(k-1)}^j\Bigl(\frac{x-t_i}{t_{i+k}-t_i}+\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&\quad+\frac{t_{j+k+1}-x}{t_{j+k+1}-t_{j+1}}N_{j+1,k}(x).\end{aligned}$$
<p>Door (5.25) zijn \(N_{j-k,k}(x)\) en \(N_{j+1,k}(x)\) identiek nul voor \(t_j\le x\lt t_{j+1}\). De som tussen haakjes is telkens 1. Dus</p>
$$\sum_{i=j-k}^jN_{i,k+1}(x)=\sum_{i=j-(k-1)}^jN_{i,k}(x).$$
<p>Ga zo verder.</p>
$$\sum_{i=j-k}^jN_{i,k+1}(x)=\dots=\sum_{i=j-1}^jN_{i,2}(x)=N_{j,1}(x).$$
<p>Voor \(x\in[t_j,t_{j+1})\) is het rechterlid 1. Dat bewijst de eigenschap voor alle \(x\in[t_0,t_n)\). Het geval \(x=t_n\) volgt uit de continuïteit van de som voor \(k\ge1\).</p>`));
    add(root, tex`<div class="prose"><p>Een voorbeeld met \(t_i=i\), graad 1 en \(x\in[1,2)\). Daar zijn enkel \(N_{0,2}=2-x\) en \(N_{1,2}=x-1\) niet nul, en hun som is 1.</p></div>`);
    add(root, B('eigenschap', ' 5.7: afgeleide', tex`<p>De (rechter)afgeleide van \(N_{i,k+1}(x)\) is</p>
$$\begin{aligned}N_{i,k+1}'(x)&=k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&\qquad(k\ge1).\end{aligned} \tag{5.31}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Leid af onder de gedeelde differentie, want die werkt op \(t\) en niet op \(x\). De afgeleide van \((t-x)_+^k\) naar \(x\) is \(-k(t-x)_+^{k-1}\). Splits de differentie van orde \(k+1\) daarna in twee differenties van orde \(k\).</p>
<p>In het bewijs gebruik je</p>
$$\frac{\mathrm d}{\mathrm dx}(t-x)_+^k=-k(t-x)_+^{k-1}.$$
<p>Die formule geldt altijd, behalve voor de afgeleide in \(x=t\) als \(k=1\). Dan geeft ze de rechterafgeleide. Nu is</p>
$$\begin{aligned}N_{i,k+1}'(x)&=\frac{\mathrm d}{\mathrm dx}\Bigl\{(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^k\Bigr\}\\&=(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})\frac{\mathrm d}{\mathrm dx}(t-x)_+^k\\&=-k(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^{k-1}\\&=-k\Bigl(\Delta_t^k(t_{i+1},\dots,t_{i+k+1})(t-x)_+^{k-1}\\&\qquad-\Delta_t^k(t_i,\dots,t_{i+k})(t-x)_+^{k-1}\Bigr)\\&=k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr).\end{aligned}$$
<p>In de vierde stap gebruik je (5.11), waarbij de factor \(t_{i+k+1}-t_i\) wegvalt. In de laatste stap gebruik je \(M_{i,k}=N_{i,k}/(t_{i+k}-t_i)\).</p>`));
    add(root, tex`<div class="prose"><p>Voor de lineaire B-spline \(N_{1,2}\) met \(t_i=i\) geeft (5.31) op \([1,2)\) de waarde \(1\cdot(N_{1,1}-N_{2,1})=1\), en op \([2,3)\) de waarde \(0-1=-1\). Dat zijn de hellingen van het hoedje.</p>
<h2>Voorbeeld 5.1, een niet-uniforme rij</h2>
<p>Neem de knooppunten \(0\), \(0.1\), \(0.3\), \(0.5\), \(0.8\) en \(1\), dus \(n=5\). De ruimte van de kwadratische splines op deze knooppunten heeft dimensie \(n+k=7\). De ruimte van de kubische splines heeft dimensie 8.</p>
<p>Voor een basis van kwadratische splines vul je de rij aan met twee knooppunten links en twee rechts, \(-0.2\), \(-0.1\) en \(1.1\), \(1.2\). Dat geeft \(n+2k+1=10\) punten. Die bepalen 7 B-splines van graad twee, \(N_{-2,3}(x),N_{-1,3}(x),\dots,N_{4,3}(x)\). Figuur 5.4 van de cursus toont ze. Enkel hun stukken binnen \([0,1]\) zijn van belang.</p>
<p>Voor een basis van kubische splines vul je aan met \(-0.3\), \(-0.2\), \(-0.1\) en \(1.1\), \(1.2\), \(1.3\). Dat zijn 12 punten, die de 8 kubische B-splines \(N_{-3,4}(x)\) tot \(N_{4,4}(x)\) vastleggen (Figuur 5.5 van de cursus).</p>
<p>Op de figuren zie je een aantal eigenschappen. Elke B-spline is maar op \(k+1\) intervallen verschillend van nul, en wordt bepaald door \(k+2\) knooppunten. In een punt van \([t_0,t_n]\) zijn hoogstens \(k+1\) B-splines niet nul. Het zijn er precies \(k+1\) als het punt geen knooppunt is. In een knooppunt zijn er maar \(k\) niet nul. De demo tekent deze basis.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, een B-splinebasis bekijken</h2>
<p><b>De vraag.</b> In een punt \(x\) zijn hoogstens \(k+1\) B-splines van graad \(k\) niet nul. Zoek een \(x\) in \([0,1]\) waar er maar \(k\) niet nul zijn.</p>
<p><b>Wat je ziet.</b> Alle genormaliseerde B-splines van graad \(k\) voor de knooppunten van Voorbeeld 5.1, met \(k\) extra knooppunten aan elke kant op afstand 0.1, zoals in Figuren 5.3 tot 5.5. De zwarte streepjes zijn hun som, de zwarte stippen de knooppunten. De tabel toont welke B-splines in \(x\) niet nul zijn, en hun som.</p>
<p><b>Probeer dit.</b> Schuif \(x\) langzaam en tel de kolommen van de tabel. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const t = [0, 0.1, 0.3, 0.5, 0.8, 1];
      let k = 2, x = 0.42;
      const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--ink)', 'var(--muted)'];
      const draw = () => {
        const T = extend(t, k, 0.1), m = T.length - k - 1, xs = linspace(T[0], T[T.length - 1], 401);
        const ser = [];
        for (let j = 0; j < m; j++) ser.push({ pts: xs.map(z => [z, Nrec(T, j, k + 1, z)]), color: cols[j % cols.length], width: 1.8 });
        ser.push({ pts: xs.filter(z => z >= 0 && z <= 1).map(z => [z, Nall(T, k, z).reduce((s, v) => s + v, 0)]), color: 'var(--ink)', dash: '5 3', width: 1.5, label: 'som op [0, 1]' });
        ser.push({ pts: [[x, 0], [x, 1.05]], color: 'var(--muted)', dash: '2 4', width: 1 });
        ser.push({ pts: t.map(z => [z, 0]), color: 'var(--ink)', marker: true, r: 3, noLine: true, label: 'knooppunten' });
        const vals = Nall(T, k, x), nz = vals.map((v, j) => [j - k, v]).filter(q => q[1] > 1e-12), ok = nz.length === k;
        out.innerHTML = ui.plot({ x: [T[0], T[T.length - 1]], y: [0, 1.08], xlabel: 'x', height: 230, aria: 'B-splinebasis', series: ser })
          + `<div class="scroll-x"><table class="data" aria-label="B-splines die niet nul zijn in x"><tr><th>i</th>${nz.map(q => `<td>${q[0]}</td>`).join('')}<th>som</th></tr><tr><th>N<sub>i,${k + 1}</sub>(${nl(x, 2)})</th>${nz.map(q => `<td>${nl(q[1], 4)}</td>`).join('')}<td><b>${nl(vals.reduce((s, v) => s + v, 0), 4)}</b></td></tr></table></div>`
          + DEMO.note(ok
            ? `Gevonden. x = ${nl(x, 2)} is een knooppunt. Daar zijn maar ${k} B-splines niet nul, want de volgende begint er net met de waarde 0. De som is nog altijd 1.`
            : `In x = ${nl(x, 2)} zijn ${nz.length} B-splines niet nul, samen ${nl(vals.reduce((s, v) => s + v, 0), 4)}. De basis heeft dimensie n + k = ${m}.`, ok);
      };
      ui.slider(c, { label: 'graad k', min: 1, max: 4, step: 1, value: 2, fmt: v => String(v) }, v => { k = v; draw(); });
      const sl = ui.slider(c, { label: 'x', min: 0, max: 1, step: 0.01, value: 0.42, fmt: v => nl(v, 2) }, v => { x = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 0.3));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> In een knooppunt, bijvoorbeeld \(x=0.3\) of \(x=0.5\), zijn er maar \(k\) B-splines niet nul. Op elk ander punt zijn het er \(k+1\). Elke B-spline is niet nul op \(k+1\) intervallen en wordt bepaald door \(k+2\) knooppunten. Op \([0,1]\) is de som overal 1, de partitie van de eenheid. Buiten \([0,1]\) is dat niet zo, want daar ontbreken B-splines. Daarom zijn de \(k\) extra knooppunten aan elke kant nodig.</p></div>`);
    ui.quiz(root, { q: 'Op hoeveel deelintervallen is de kubische B-spline N₂,₄ niet nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'De drager is [t₂, t₆]. Dat zijn k + 1 = 4 intervallen, bepaald door k + 2 = 5 knooppunten.' });
  },
});
