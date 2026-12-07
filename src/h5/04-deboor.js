/* =====================================================================
   Hoofdstuk 5 · stap 4: Operaties in B-splinevoorstelling (§5.3.4)
   ===================================================================== */
lessons.push({
  id: 'h5-deboor', title: 'Evalueren en afleiden met de Boor',
  lead: 'Hoe reken je met een spline in B-splinevorm? Het algoritme van de Boor evalueert hem door herhaald lineair te interpoleren tussen coëfficiënten. De afgeleide is opnieuw een spline, met coëfficiënten uit verschillen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In B-splinevorm is een spline een lijst coëfficiënten. In een punt \(x\) doen er maar \(k+1\) mee, want de andere B-splines zijn daar nul. De Boor neemt die \(k+1\) getallen en vervangt telkens twee buren door een gewogen gemiddelde. Na \(k\) rondes blijft één getal over, en dat is \(s(x)\). Elk tussenresultaat ligt tussen zijn twee buren, dus fouten groeien niet.</p>
<p>Afleiden gaat net zo eenvoudig. De afgeleide van een spline van graad \(k\) is een spline van graad \(k-1\). Haar coëfficiënten zijn geschaalde verschillen van opeenvolgende coëfficiënten.</p>
<h2>Operaties op splinefuncties in B-splinevoorstelling</h2>
<p>Je kan een spline \(s(x)\) schrijven als een lineaire combinatie van \(n+k\) B-splines.</p>
$$s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x). \tag{5.32}$$
<p>Die voorstelling leent zich goed tot een snelle evaluatie en differentiatie van de spline.</p>
<h3>Het evalueren van een splinefunctie</h3>
<p>Carl de Boor stelde in 1972 een zeer efficiënt en stabiel algoritme voor om \(s(x)\) te evalueren zonder eerst de B-splines apart uit te rekenen [dB78]. Het algoritme steunt op de recursie voor genormaliseerde B-splines.</p></div>`);
    add(root, B('stelling', ' 5.3.3: de Boor', tex`<p>Zij \(x\in[t_j,t_{j+1})\). Dan is \(s(x)=c_j^{[k]}\). Hier is \(c_i^{[0]}=c_i\), en \(c_i^{[r]}\) volgt uit</p>
$$\begin{aligned}c_i^{[r]}&=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]}\quad\text{met}\\\alpha_{i,r}&=\frac{x-t_i}{t_{i+k+1-r}-t_i}.\end{aligned} \tag{5.33}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Schrijf elke B-spline van graad \(k\) met de recursie als combinatie van twee B-splines van graad \(k-1\). Groepeer per B-spline van graad \(k-1\). Je krijgt dezelfde spline, maar nu van lagere graad en met nieuwe coëfficiënten. Herhaal tot graad nul.</p>
<p>Vul (5.27) in in (5.32) en vervang in de tweede som \(i+1\) door \(i\).</p>
$$\begin{aligned}s(x)&=\sum_{i=-k}^{n-1}c_i\Bigl(\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x)\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x).\end{aligned}$$
<p>De randtermen \(N_{-k,k}\) en \(N_{n,k}\) vallen weg, want ze zijn nul op \([t_0,t_n)\). Met \(c_i^{[0]}=c_i\) is</p>
$$c_i^{[1]}=\alpha_{i,1}\,c_i^{[0]}+(1-\alpha_{i,1})\,c_{i-1}^{[0]}\quad\text{met}\quad\alpha_{i,1}=\frac{x-t_i}{t_{i+k}-t_i}. \tag{5.34}$$
<p>Op dezelfde manier ga je verder.</p>
$$s(x)=\sum_{i=-(k-r)}^{n-1}c_i^{[r]}N_{i,k+1-r}(x)=\dots=\sum_{i=0}^{n-1}c_i^{[k]}N_{i,1}(x),$$
<p>met \(c_i^{[r]}\) zoals in (5.33). Voor \(x\in[t_j,t_{j+1})\) zijn alle B-splines van orde 1 nul, behalve \(N_{j,1}(x)\), die er 1 is. Dus \(s(x)=c_j^{[k]}\).</p>`));
    add(root, tex`<div class="prose"><p>Je ordent de berekeningen in een tabel. Enkel de \(k+1\) coëfficiënten \(c_{j-k},\dots,c_j\) van de B-splines die in \(x\) niet nul zijn, doen mee.</p>
$$\begin{array}{llllll}c_{j-k}^{[0]}=c_{j-k}\\c_{j-k+1}^{[0]}=c_{j-k+1}&c_{j-k+1}^{[1]}\\c_{j-k+2}^{[0]}=c_{j-k+2}&c_{j-k+2}^{[1]}&c_{j-k+2}^{[2]}\\\ \vdots&\ \vdots&\ \vdots&\ddots\\c_{j-1}^{[0]}=c_{j-1}&c_{j-1}^{[1]}&\cdots&\cdots&c_{j-1}^{[k-1]}\\c_j^{[0]}=c_j&c_j^{[1]}&\cdots&\cdots&c_j^{[k-1]}&c_j^{[k]}=s(x)\end{array}$$
<p>Wil je \(s(x)\) evalueren in het punt \(b\), dan voer je het algoritme uit met \(j=n-1\).</p>
<p>In de tabel is \(0\le\alpha_{i,r}\le1\), want \(t_i\le t_j\le x\lt t_{j+1}\le t_{i+k+1-r}\) voor de betrokken indices. Elke nieuwe waarde is dus een convexe combinatie van de twee waarden links en linksboven. Daarom is het algoritme zo stabiel.</p>
<p>Voor \(k=1\) is de Boor gewoon lineaire interpolatie. Neem \(t_0=0\), \(t_1=1\), \(t_2=2\), \(c_0=1\) en \(c_1=3\), en \(x=1.5\), dus \(j=1\). Dan is \(\alpha_{1,1}=\frac{1.5-1}{2-1}=0.5\) en \(s(1.5)=0.5\cdot3+0.5\cdot1=2\).</p>
<p>Een kwadratisch voorbeeld. Neem \(t_i=i\), \(k=2\) en \(x=2.5\in[t_2,t_3)\), dus \(j=2\). De betrokken coëfficiënten zijn \(c_0=1\), \(c_1=4\) en \(c_2=2\). In de eerste ronde is \(\alpha_{1,1}=\frac{2.5-1}{t_3-t_1}=0.75\) en \(\alpha_{2,1}=\frac{2.5-2}{t_4-t_2}=0.25\). Dat geeft</p>
$$c_1^{[1]}=0.75\cdot4+0.25\cdot1=3.25,\qquad c_2^{[1]}=0.25\cdot2+0.75\cdot4=3.5.$$
<p>In de tweede ronde is \(\alpha_{2,2}=\frac{2.5-2}{t_3-t_2}=0.5\), dus \(s(2.5)=0.5\cdot3.5+0.5\cdot3.25=3.375\). Ter controle, in \(x=2.5\) is \(N_{0,3}=0.125\), \(N_{1,3}=0.75\) en \(N_{2,3}=0.125\), en \(0.125\cdot1+0.75\cdot4+0.125\cdot2=3.375\).</p>
<h3>Het differentiëren van een splinefunctie</h3>
<p>Met de afgeleide van een genormaliseerde B-spline (5.31) vind je ook een formule voor de afgeleiden van een spline in B-splinevoorstelling.</p></div>`);
    add(root, B('stelling', ' 5.3.4', tex`<p>De afgeleide van orde \(r\) van een spline \(s(x)\) is</p>
$$s^{(r)}(x)=\sum_{i=-(k-r)}^{n-1}c_i^{(r)}N_{i,k+1-r}(x), \tag{5.35}$$
<p>met \(c_i^{(0)}=c_i\) en</p>
$$c_i^{(r)}=(k+1-r)\,\frac{c_i^{(r-1)}-c_{i-1}^{(r-1)}}{t_{i+k+1-r}-t_i}. \tag{5.36}$$
<p>Voor \(r=k\) geeft (5.35) de rechterafgeleide.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Leid elke B-spline af met (5.31) en groepeer per B-spline van lagere graad, zoals bij de Boor.</p>
<p>We bewijzen het geval \(r=1\). Hogere afgeleiden volgen met inductie.</p>
$$\begin{aligned}s'(x)&=\sum_{i=-k}^{n-1}c_i^{(0)}N_{i,k+1}'(x)\\&=\sum_{i=-k}^{n-1}c_i^{(0)}\,k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{(1)}N_{i,k}(x),\end{aligned}$$
<p>waarbij je in de tweede som \(i+1\) door \(i\) vervangt. De coëfficiënt is</p>
$$c_i^{(1)}=k\,\frac{c_i^{(0)}-c_{i-1}^{(0)}}{t_{i+k}-t_i}. \tag{5.37}$$`));
    add(root, tex`<div class="prose"><p>De \(r\)-de afgeleide van een spline van graad \(k\) is dus een spline van graad \(k-r\). Haar coëfficiënten volgen recursief uit (5.36). Wil je de afgeleide in een punt \(x\in[t_j,t_{j+1})\), dan zet je de coëfficiënten van de B-splines die in \(x\) niet nul zijn onder elkaar in een kolom. De berekeningen vormen dan een trapeziumvormige tabel. De laatste kolom geeft de coëfficiënten van de afgeleide.</p>
$$\begin{array}{llllll}c_{j-k}^{(0)}=c_{j-k}\\c_{j-k+1}^{(0)}=c_{j-k+1}&c_{j-k+1}^{(1)}\\c_{j-k+2}^{(0)}=c_{j-k+2}&c_{j-k+2}^{(1)}\\\ \vdots&\ \vdots&\ddots\\c_j^{(0)}=c_j&c_j^{(1)}&\cdots&c_{j-k+r}^{(r)}&\cdots&c_j^{(r)}\end{array}$$
<p>Om de afgeleide te evalueren, vertrek je van de laatste kolom van die tabel en pas je er het schema van de Boor op toe, nu voor graad \(k-r\).</p>
<p>Neem opnieuw de kwadratische spline met \(t_i=i\), \(c_0=1\), \(c_1=4\), \(c_2=2\) en \(x=2.5\). Met (5.37) is \(c_i^{(1)}=2\,\frac{c_i-c_{i-1}}{t_{i+2}-t_i}=c_i-c_{i-1}\), dus \(c_1^{(1)}=3\) en \(c_2^{(1)}=-2\). De Boor voor graad 1 geeft \(\alpha=\frac{2.5-2}{t_3-t_2}=0.5\), en \(s'(2.5)=0.5\cdot(-2)+0.5\cdot3=0.5\).</p>
<p>De demo voert de Boor stap voor stap uit voor een kubische spline.</p></div>`);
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
});
