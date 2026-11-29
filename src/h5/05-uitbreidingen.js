/* =====================================================================
   Hoofdstuk 5 · stap 5: Samenvallende knooppunten en periodieke splines (§5.4)
   ===================================================================== */
lessons.push({
  id: 'h5-uitbreidingen', title: 'Samenvallende knooppunten en periodieke splines',
  lead: 'Laat je knooppunten samenvallen, dan verlies je gladheid precies waar je dat wil: een knik of zelfs een sprong. En met periodieke knooppunten maak je gesloten krommen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Samenvallende knooppunten</h2>
<p>Om knooppunten te laten samenvallen, moet eerst de gedeelde differentie gedefinieerd zijn voor gelijke punten. Neem de \(x_i\) gerangschikt; dan</p>
$$f[x_i..x_j]=\begin{cases}\dfrac{f[x_{i+1}..x_j]-f[x_i..x_{j-1}]}{x_j-x_i},\\[0.6em]\qquad\text{als }x_i\lt x_j,\\[0.4em]\dfrac{f^{(j-i)}(x_i)}{(j-i)!},\\[0.6em]\qquad\text{als }x_i=\dots=x_j.\end{cases} \tag{5.38}$$
<p>Dat is de natuurlijke limiet: als punten naar elkaar toe schuiven, gaat \(f[x_i,x_{i+1}]\) naar \(f'(x_i)\), en in het algemeen \(f[x_i,\dots,x_j]\) naar \(f^{(j-i)}/(j-i)!\). De tabel voor \(f[a,a,a,b,b]\):</p>
$$\begin{array}{llllll}a&f(a)\\a&f(a)&f'(a)\\a&f(a)&f'(a)&\tfrac12f''(a)\\b&f(b)&f[a,b]&f[a,a,b]&f[a,a,a,b]\\b&f(b)&f'(b)&f[a,b,b]&f[a,a,b,b]&f[a,a,a,b,b]\end{array}$$</div>`);
    add(root, B('stelling', ': eigenschappen bij samenvallende punten', tex`<ol><li><b>Interpolatie (Hermite).</b> Met \(a_k=f[x_i,\dots,x_{i+k}]\) is de Newton-veelterm \(p(x)=a_0+a_1(x-x_i)+\dots\) de veelterm die in een \((l+1)\)-voudig punt \(x_s\) de waarde én de afgeleiden tot orde \(l\) van \(f\) overneemt: \(p^{(r)}(x_s)=f^{(r)}(x_s)\), \(r=0,\dots,l\).</li>
<li><b>Lineaire combinatie.</b> \(f[x_i,\dots,x_j]\) is een lineaire combinatie van de \(f(x_s)\) in enkelvoudige punten en van \(f(x_s),\dots,f^{(l)}(x_s)\) in een \((l+1)\)-voudig punt.</li></ol>`));
    add(root, B('voorbeeld', ': een differentietabel met een dubbel punt', tex`<p><b>Gegeven.</b> \(f(x)=x^3\) in de punten \(0,0,1\).</p>
<h4>1. Tabel</h4>
<p>\(f[0]=0\), \(f[0,0]=f'(0)=0\), \(f[0,1]=1\), \(f[0,0,1]=\dfrac{f[0,1]-f[0,0]}{1-0}=1\).</p>
<h4>2. Newton-vorm</h4>
<p>\(p(x)=0+0\cdot x+1\cdot x\cdot x=x^2\).</p>
<h4>3. Controle</h4>
<p>\(p(0)=0=f(0)\), \(p'(0)=0=f'(0)\), \(p(1)=1=f(1)\). ✓</p>
<p><b>Besluit.</b> Een dubbel punt laat de interpolant ook de afgeleide overnemen.</p>`));
    add(root, tex`<div class="prose"><p>B-splines definieer je nu net als vroeger, \(M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,\dots,t_{i+k+1})(t-x)_+^k\), maar met de veralgemeende differentie. Door eigenschap 2 is \(M_{i,k+1}\) dan een combinatie van termen \((t_s-x)_+^{k-r}\), \(r=0,\dots,l\), bij een \((l+1)\)-voudig knooppunt \(t_s\). Die afgeknotte machten van lagere graad zijn minder glad in \(t_s\). Een spline is een combinatie van zulke B-splines, met deze continuïteit:</p>
<ul><li>in een <b>enkelvoudig</b> knooppunt: continu tot en met afgeleide \(k-1\);</li>
<li>in een <b>\(l\)-voudig</b> knooppunt (\(l\le k\)): continu tot en met afgeleide \(k-l\);</li>
<li>in een <b>\((k+1)\)-voudig</b> knooppunt: mogelijk <b>discontinu</b>;</li>
<li>meervoudigheid \(k+2\) of meer geeft een B-spline die identiek nul is; dat sluiten we uit.</li></ul>
<p>Evalueren gaat zoals voorheen: zoek \(j\) met \(x\in[t_j,t_{j+1})\) (nu met \(t_j\lt t_{j+1}\)) en pas de Boor toe. Zo modelleer je functies en krommen met knikken of sprongen.</p></div>`);
    add(root, B('voorbeeld', ': een dubbel knooppunt geeft een knik', tex`<p><b>Gegeven.</b> \(k=2\), knooppunten \(0,1,1,2\) (dubbel in 1). Bereken \(N_{0,3}\) met de recursie (termen met noemer 0 laat je weg; de bijbehorende B-spline is dan toch nul).</p>
<h4>1. Graad 1</h4>
<p>Over \(0,1,1\): \(N_{0,2}=x\) op \([0,1)\). Over \(1,1,2\): \(N_{1,2}=2-x\) op \([1,2)\).</p>
<h4>2. Graad 2</h4>
$$N_{0,3}(x)=\frac{x-0}{1-0}N_{0,2}(x)+\frac{2-x}{2-1}N_{1,2}(x),$$
$$N_{0,3}(x)=\begin{cases}x^2,&0\le x\lt1,\\(2-x)^2,&1\le x\lt2.\end{cases}$$
<h4>3. Gladheid in x = 1</h4>
<p>Waarde: \(1\) aan beide kanten. Afgeleide: \(2\) links, \(-2\) rechts.</p>
<p><b>Besluit.</b> In een dubbel knooppunt is een kwadratische spline nog \(C^{k-2}=C^0\): een knik. Elke extra samenvallende knoop verlaagt de gladheid met één orde.</p>`));
    add(root, B('voorbeeld', ': een (k + 1)-voudig knooppunt geeft een sprong', tex`<p><b>Gegeven.</b> \(k=1\), knooppunten \(0,0,1\).</p>
<h4>Uitwerking</h4>
<p>\(N_{0,2}=\frac{x-0}{0-0}N_{0,1}+\frac{1-x}{1-0}N_{1,1}\); de eerste term valt weg (\(N_{0,1}\) leeft op het lege interval \([0,0)\)). Dus \(N_{0,2}=1-x\) op \([0,1)\) en 0 links van 0.</p>
<p><b>Besluit.</b> \(N_{0,2}\) springt in 0 van 0 naar 1: in een \((k+1)\)-voudig knooppunt mag de spline discontinu zijn. Zo laat je in de praktijk een spline op de rand "starten" met een willekeurige waarde (de "geklemde" knooppuntenrij met \(k+1\)-voudige randen).</p>`));

    const d1 = ui.demo(root, 'Figuren 5.6 en 5.7, interactief', 'Hoe meervoudigheid de gladheid verlaagt',
      tex`Knooppunten \(0,1,2,3,4\), waarvan \(2\) met meervoudigheid \(m\). Alle B-splines van graad \(k\) over die rij, en een spline (dik) met afwisselende coëfficiënten. Kijk naar wat er in \(x=2\) gebeurt.`);
    const c1 = add(d1, '<div class="controls"></div>'), o1 = add(d1, '<div></div>');
    let k1 = 3, m1 = 2;
    const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)', 'var(--ink)'];
    const draw1 = () => {
      const T = [-3, -2, -1, 0, 1, ...Array(m1).fill(2), 3, 4, 5, 6, 7], nb = T.length - k1 - 1, xs = linspace(0, 3.999, 500);
      const ser = [];
      if (nb <= 0) { o1.innerHTML = '<p class="caption">Te weinig knooppunten voor deze graad.</p>'; return; }
      for (let j = 0; j < nb; j++) if (T[j + k1 + 1] > 0 && T[j] < 4) ser.push({ pts: xs.map(z => [z, Nrec(T, j, k1 + 1, z)]), color: cols[j % cols.length], width: 1.5 });
      const cf = Array.from({ length: nb }, (_, j) => (j % 2 ? 0.25 : 1));
      const sv = xs.map(z => [z, cf.reduce((s, cj, j) => s + cj * Nrec(T, j, k1 + 1, z), 0)]);
      const br = []; for (let i = 0; i < sv.length; i++) { if (i && sv[i - 1][0] < 2 && sv[i][0] >= 2) br.push(null); br.push(sv[i]); }
      const segs = [[], []]; let sIdx = 0; br.forEach(p => { if (p === null) sIdx = 1; else segs[sIdx].push(p); });
      ser.push({ pts: segs[0], color: 'var(--ink)', width: 3, label: 'spline' }, { pts: segs[1], color: 'var(--ink)', width: 3 });
      ser.push({ pts: [0, 1, 2, 3, 4].map(z => [z, 0]), color: 'var(--ink)', marker: true, r: 3, noLine: true });
      const cont = k1 - m1;
      o1.innerHTML = ui.plot({ x: [0, 4], y: [-0.03, 1.05], xlabel: 'x', height: 240, series: ser })
        + `<div class="readout"><span class="chip"><b>meervoudigheid van x = 2</b>${m1}</span><span class="chip ${cont < 0 ? 'warn' : 'good'}"><b>gladheid in x = 2</b>${cont < 0 ? 'mogelijk discontinu' : cont === 0 ? 'C⁰ (knik)' : 'C' + '⁰¹²³'[cont]}</span></div>`;
    };
    ui.slider(c1, { label: 'graad k', min: 1, max: 3, step: 1, value: 3 }, v => { k1 = v; draw1(); });
    ui.slider(c1, { label: 'meervoud m', min: 1, max: 4, step: 1, value: 2 }, v => { m1 = v; draw1(); });
    draw1();
    ui.info(d1, 'Met m = 1 is alles C^{k−1}. Elke extra kopie van het knooppunt 2 haalt er één orde gladheid af; bij m = k + 1 springt de spline. Met m = k + 2 zou er een B-spline identiek nul worden. De rij loopt links en rechts verder, zodat je enkel het effect in x = 2 ziet.');

    add(root, tex`<div class="prose"><h2>Periodieke splines</h2>
<p>Periodieke splines (Definitie 5.2.3) gebruik je voor gesloten krommen en oppervlakken: \(s^{(j)}(a)=s^{(j)}(b)\) voor \(j=0,\dots,k-1\). Die \(k\) extra voorwaarden verlagen de dimensie van \(n+k\) naar \(n\). Neem \(n\ge k\), zodat elke B-spline hoogstens in één van beide randpunten niet nul is.</p>
<p>Voor een basis kies je de extra knooppunten niet vrij, maar <b>periodiek</b>:</p>
$$t_{-i}=t_{n-i}-(b-a),\qquad t_{n+i}=t_i+(b-a), \tag{5.39}$$
<p>voor \(i=1,\dots,k\).</p>
<p>Dan zijn de B-splines aan beide kanten verschoven kopieën:</p>
$$N_{-i,k+1}(x)=N_{n-i,k+1}(x+b-a), \tag{5.40}$$
<p>zodat \(N_{-i,k+1}^{(j)}(a)=N_{n-i,k+1}^{(j)}(b)\). Een basis van \(n\) periodieke splines is dan (beperkt tot \([a,b]\))</p>
$$B_{i,k+1}=\begin{cases}N_{i,k+1},&i\lt n-k,\\N_{i,k+1}+N_{i-n,k+1},&i\ge n-k,\end{cases} \tag{5.41}$$
<p>voor \(i=0,\dots,n-1\).</p>
<p>Een periodieke spline is \(s=\sum_{i=0}^{n-1}c_iB_{i,k+1}\), of in de gewone B-splines \(s=\sum_{i=-k}^{n-1}d_iN_{i,k+1}\) met \(d_i=c_i\) voor \(i=0,\dots,n-1\) en \(d_{i-n}=c_i\) voor \(i=n-k,\dots,n-1\): de eerste \(k\) coëfficiënten herhalen de laatste \(k\).</p></div>`);
    add(root, B('voorbeeld', ': periodieke dimensies', tex`<p><b>Gegeven.</b> Twee gevallen.</p>
<h4>1. n = 6, k = 3</h4>
<p>Gewoon: \(n+k=9\). Periodiek: \(3\) voorwaarden (\(s,s',s''\)), dus \(6=n\).</p>
<h4>2. n = 4, k = 2</h4>
<p>Gewoon: \(6\). Periodiek: \(s(a)=s(b)\) en \(s'(a)=s'(b)\), dus \(4\). Met \(d_{-2}=c_2\) en \(d_{-1}=c_3\) zijn er precies 4 vrije coëfficiënten \(c_0,\dots,c_3\).</p>`));

    const d2 = ui.demo(root, 'Figuur 5.9, interactief', 'Een gesloten kromme met periodieke splines',
      tex`Twee periodieke kubische splines \(x(u)\) en \(y(u)\) op de knooppunten \(0,1,\dots,n\), met coëfficiënten die rond een cirkel liggen (plus een vervorming). Volgens (5.41) herhalen de eerste drie coëfficiënten de laatste drie, zodat de kromme glad sluit.`);
    const c2 = add(d2, '<div class="controls"></div>'), o2 = add(d2, '<div></div>');
    let n2 = 10, sh = 'ster';
    const shapes = { cirkel: () => 1, ster: j => (j % 2 ? 0.35 : 1), golf: j => 1 + 0.35 * Math.sin(3 * j) };
    const draw2 = () => {
      const k = 3, T = Array.from({ length: n2 + 2 * k + 1 }, (_, i) => i - k);
      const cx = [], cy = [];
      for (let j = 0; j < n2; j++) { const r = shapes[sh](j), a = 2 * Math.PI * j / n2; cx.push(r * Math.cos(a)); cy.push(r * Math.sin(a)); }
      const dx = [...cx.slice(n2 - k), ...cx], dy = [...cy.slice(n2 - k), ...cy];
      const us = linspace(0, n2, 400), pts = us.map(u => { const v = Nall(T, k, u); return [v.reduce((s, q, j) => s + dx[j] * q, 0), v.reduce((s, q, j) => s + dy[j] * q, 0)]; });
      const basis = [];
      for (let i = 0; i < n2; i++) basis.push({ pts: us.map(u => { const v = Nall(T, k, u); return [u, v[i + k] + (i >= n2 - k ? v[i + k - n2] : 0)]; }), color: cols[i % cols.length], width: 1.5, label: `B${SUB(i)}` });
      o2.innerHTML = '<div class="split">' + ui.plot({ x: [-1.3, 1.3], y: [-1.3, 1.3], height: 260,
        series: [{ pts: [...cx.map((x, j) => [x, cy[j]]), [cx[0], cy[0]]], color: 'var(--muted)', dash: '4 3', marker: true, r: 3, label: 'coëfficiënten' }, { pts, color: 'var(--accent)', width: 2.5, label: 'gesloten spline' }] })
        + ui.plot({ x: [0, n2], y: [0, 0.75], xlabel: 'u', height: 260, series: basis }) + '</div>'
        + `<div class="readout"><span class="chip"><b>dimensie</b>n = ${n2} (i.p.v. n + k = ${n2 + 3})</span></div>`;
    };
    ui.select(c2, 'vorm', [{ v: 'cirkel', t: 'cirkel' }, { v: 'ster', t: 'ster' }, { v: 'golf', t: 'golvend' }], v => { sh = v; draw2(); }, 'ster');
    ui.slider(c2, { label: 'n', min: 4, max: 12, step: 1, value: 10 }, v => { n2 = v; draw2(); });
    draw2();
    ui.info(d2, 'Rechts de periodieke basis (5.41): de laatste k = 3 basisfuncties lopen over de rand heen en komen links terug. Elke Bᵢ is in u = 0 en u = n gelijk, net als zijn eerste en tweede afgeleide, dus de kromme sluit zonder knik.');
    ui.quiz(root, { q: 'Een kubische spline heeft in x = 2 een drievoudig knooppunt. Wat is daar gegarandeerd continu?',
      opts: ['s, s′ en s″', 's alleen', 'niets'], correct: 1, why: 'Bij een l-voudig knooppunt is s continu tot orde k − l = 3 − 3 = 0: enkel s zelf. Pas bij een viervoudig (k + 1) knooppunt mag s springen.' });
  },
  kern: [
    tex`Samenvallende punten: \(f[x_i,..,x_j]=f^{(j-i)}(x_i)/(j-i)!\) als alle punten gelijk zijn; dat geeft Hermite-interpolatie.`,
    tex`\(l\)-voudig knooppunt: spline is \(C^{k-l}\); \((k+1)\)-voudig: mogelijk discontinu; meer is zinloos.`,
    tex`Periodiek: dimensie \(n\); extra knooppunten periodiek (5.39); basis \(B_i=N_i+N_{i-n}\) voor de laatste \(k\) (5.41); coëfficiënten \(d_{i-n}=c_i\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \(f[1,1,1]\) en \(f[0,1,1]\) voor \(f(x)=x^3\).</p>`,
      a: tex`<p>\(f[1,1,1]=f''(1)/2=3\). \(f[0,1]=1\), \(f[1,1]=f'(1)=3\), dus \(f[0,1,1]=\dfrac{3-1}{1-0}=2\).</p>` },
    { t: 'reken', q: tex`<p>Welke gladheid heeft een kwintische spline (\(k=5\)) in een drievoudig knooppunt? En hoeveel keer moet je een knooppunt herhalen om er een sprong toe te laten?</p>`,
      a: tex`<p>\(C^{5-3}=C^2\). Een sprong vraagt meervoudigheid \(k+1=6\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom mag je bij periodieke splines de extra knooppunten niet vrij kiezen?</p>`,
      a: tex`<p>Omdat \(N_{-i,k+1}\) in \(a\) dezelfde waarde en afgeleiden moet hebben als \(N_{n-i,k+1}\) in \(b\). Dat lukt enkel als de ene een verschoven kopie van de andere is, dus als de knooppunten links een verschoven kopie zijn van die rechts (5.39).</p>` },
    { t: 'examen', q: tex`<p>Beschrijf hoe je een basis voor de periodieke splines van graad \(k\) op \([a,b]\) opstelt, en toon dat de dimensie \(n\) is.</p>`,
      a: tex`<p>Neem periodieke extra knooppunten (5.39). Dan is \(N_{-i,k+1}(x)=N_{n-i,k+1}(x+b-a)\), dus \(B_i=N_i+N_{i-n}\) (voor \(i=n-k..n-1\)) heeft gelijke afgeleiden tot orde \(k-1\) in \(a\) en \(b\); samen met \(N_0..N_{n-k-1}\) (nul in beide randen) geeft dat \(n\) onafhankelijke periodieke splines. De gewone ruimte heeft dimensie \(n+k\), en periodiciteit legt \(k\) onafhankelijke voorwaarden op: \(n\).</p>` },
  ],
});
