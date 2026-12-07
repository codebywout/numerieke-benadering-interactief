/* =====================================================================
   Hoofdstuk 6 · stap 3: Discrete benadering met splinefuncties (§6.2)
   ===================================================================== */
lessons.push({
  id: 'h6-splinefit', title: 'Splines door meetpunten',
  lead: 'Een kleinste-kwadratenspline heeft een klein, bandvormig normaalstelsel. De moeilijke keuze is niet de rekenmethode, maar waar je de knooppunten legt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Probleemstelling</h2>
<p>Gegeven meetpunten \((x_r,f_r)\), \(r=1,\dots,N\), zoek een functie \(y\) die er goed bij aansluit. Ligt de vorm niet vast door de toepassing, dan kies je een veelterm of, voor moeilijkere data, een spline. Dan moet je kiezen:</p>
<ul><li>de <b>graad</b>: bijna altijd kubisch; graad 5 als je ook hogere afgeleiden nodig hebt;</li>
<li>het <b>aantal en de ligging van de knooppunten</b>;</li>
<li>de <b>coëfficiënten</b> in de gekozen voorstelling (B-splines).</li></ul>
<h2>Kleinste kwadraten met vaste knooppunten</h2>
<p>Met gegeven knooppunten zoeken we \(s\) die</p>
$$\sum_{r=1}^Nw_r\bigl(f_r-s(x_r)\bigr)^2 \tag{6.21}$$
<p>minimaliseert. In de B-splinevoorstelling \(s=\sum_{i=-k}^{n-1}c_iN_{i,k+1}\) is dat het normaalstelsel \(Gc=b\) van orde \(n+k\), met</p>
$$g_{i,j}=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)N_{j,k+1}(x_r),$$
$$b_i=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)f_r .$$
<p>\(G\) is symmetrisch en positief semidefiniet, maar niet altijd definiet.</p></div>`);
    add(root, B('stelling', ': Schoenberg–Whitney', tex`<p>\(G\) is regulier (dus SPD) als er meetpunten \(u_{-k}\lt u_{-k+1}\lt\dots\lt u_{n-1}\) uit \(\{x_1,\dots,x_N\}\) bestaan met</p>
$$t_j\lt u_j\lt t_{j+k+1},\qquad j=-k,\dots,n-1 .$$
<p>In woorden: je kan aan elke B-spline een eigen meetpunt binnen zijn drager toewijzen, in volgorde.</p>`));
    add(root, B('intuitie', ': waarom dat nodig is', tex`<p>Ligt er geen enkel meetpunt in de drager van \(N_{j,k+1}\), dan is die B-spline in alle \(x_r\) nul: de kolom van \(A\) is nul, en \(c_j\) kan alles zijn zonder dat (6.21) verandert. Dan is \(G\) singulier. Schoenberg–Whitney vraagt iets meer: niet alleen minstens één punt per drager, maar genoeg verschillende punten om alle B-splines tegelijk te "zien".</p>`));
    add(root, tex`<div class="prose"><p>Omdat \(N_{i,k+1}N_{j,k+1}\equiv0\) als hun dragers niet overlappen, is</p>
$$g_{i,j}=0\quad\text{als}\quad|i-j|\gt k :$$
<p>\(G\) is een <b>bandmatrix</b> (\(2k+1\) diagonalen), op te lossen met Cholesky voor bandmatrices.</p></div>`);
    add(root, B('voorbeeld', ': hoe groot is het stelsel?', tex`<p><b>Gegeven.</b> Kubische splines (\(k=3\)), \(n=5\) intervallen (4 inwendige knooppunten), \(N=30\) meetpunten.</p>
<h4>Uitwerking</h4>
<p>\(n+k=8\) coëfficiënten, dus \(G\) is \(8\times8\), ongeacht \(N\). Hoogstens \(2k+1=7\) diagonalen zijn niet nul.</p>
<p><b>Besluit.</b> Meer meetpunten maken de sommen langer, niet het stelsel groter.</p>`));
    add(root, B('voorbeeld', ': Schoenberg–Whitney nagaan', tex`<p><b>Gegeven.</b> \(k=1\), knooppunten \(t_0=0\), \(t_1=1\), \(t_2=2\) (met extra knooppunten \(t_{-1}\), \(t_3\)), meetpunten \(0.3\), \(0.8\), \(1.5\).</p>
<h4>Uitwerking</h4>
<p>B-splines \(j=-1,0,1\) met dragers \((t_{-1},t_1)\), \((t_0,t_2)\), \((t_1,t_3)\). Kies \(u_{-1}=0.3\), \(u_0=0.8\), \(u_1=1.5\): ze liggen elk in hun drager en stijgen.</p>
<p><b>Besluit.</b> Voldaan, dus \(G\) is SPD. Zonder \(1.5\) zou \(N_{1,2}\) (drager \((1,3)\) binnen \([0,2]\): enkel \((1,2]\)) geen punt zien.</p>`));

    add(root, tex`<div class="prose"><h2>Als overgedetermineerd stelsel</h2>
<p>Het normaalstelsel is</p>
$$A^TWAc=A^TWf,\qquad W=D^2=\operatorname{diag}(w_r), \tag{6.26}$$
<p>met \(A_{r,i}=N_{i,k+1}(x_r)\), een \(N\times(n+k)\)-matrix. Het hoort bij het overgedetermineerde stelsel \(DAc=Df\):</p>
$$\sqrt{w_r}\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x_r)=\sqrt{w_r}\,f_r,\qquad r=1,\dots,N. \tag{6.27}$$
<p>Stabieler dan de normaalvergelijkingen is QR op \(DA\) (Givens of Householder), en de structuur van \(A\) helpt:</p>
<ol><li>rij \(r\) heeft hoogstens \(k+1\) niet-nul elementen, in opeenvolgende kolommen (\(k\) als \(x_r\) een knooppunt is);</li>
<li>met stijgende \(x_r\) schuift het eerste niet-nul element van een rij nooit naar links.</li></ol>
<p>Met Givens-rotaties elimineer je de elementen onder de diagonaal één voor één, en de spaarsheid blijft bewaard: \(R=\begin{bmatrix}\bar R\\0\end{bmatrix}\) met \(\bar R\) bovendriehoeks met bovenbandbreedte \(k+1\). Daarna los je \(\bar Rc=(Q^TDf)_{1:n+k}\) op met achterwaartse substitutie.</p></div>`);
    add(root, B('voorbeeld', ' 6.1: de structuur van A', tex`<p><b>Gegeven.</b> 12 meetpunten, knooppunten \(t_0,\dots,t_6\) (\(n=6\)), kubisch: \(n+k=9\) onbekenden \(c_{-3},\dots,c_5\).</p>
<h4>Uitwerking</h4>
<p>Elke rij heeft hoogstens \(k+1=4\) niet-nullen, dus hoogstens \(12\cdot4=48\) van de \(12\cdot9=108\) elementen. De niet-nullen vormen een "trap" die naar rechts zakt: in rij \(r\) staan ze in de kolommen \(j-3,\dots,j\) als \(x_r\in[t_j,t_{j+1})\). Na QR is \(\bar R\) een \(9\times9\)-bovendriehoek met hoogstens 4 elementen per rij.</p>
<p><b>Besluit.</b> De lokale drager van B-splines maakt QR veel goedkoper dan voor een volle matrix. De demo hieronder toont het patroon voor je eigen keuze.</p>`));
    add(root, B('opmerking', ': knooppunten kiezen', tex`<ul><li>Te weinig knooppunten in een gebied: de spline volgt de data daar niet. Te veel: hij volgt de ruis. Figuur 6.1 (en de demo) toont hoeveel de ligging uitmaakt.</li>
<li>Samenvallende knooppunten zijn een voordeel als de functie een knik of sprong heeft: \(l\) samenvallende knooppunten geven een sprong in de afgeleide van orde \(k+1-l\).</li>
<li>Meestal zijn er veel minder knooppunten dan meetpunten: dat is ook <b>gegevensreductie</b>.</li>
<li>Knooppunten mee optimaliseren maakt (6.21) een <b>niet-lineair</b> probleem met veel lokale minima en zadelpunten, en met de beperking \(t_0\le t_1\le\dots\le t_n\). Dat vraagt veel rekentijd en goede startwaarden.</li></ul>`));

    add(root, tex`<div class="prose"><h2>Demo, knooppunten tellen en plaatsen</h2>
<p><b>De vraag.</b> Dertig meetpunten met ruis komen van een functie met een steile overgang bij \(x=0.35\). Je fit een kubische spline met \(m\) inwendige knooppunten. Hoeveel knooppunten heb je minstens nodig, en waar zet je ze, zodat de spline overal binnen \(0.07\) van de echte functie blijft?</p>
<p><b>Wat je ziet.</b> Links de meetpunten, de echte functie (gestreept), de knooppunten (grijze lijnen) en de kleinste-kwadratenspline. Rechts het patroon van de niet-nul elementen van \(A^T\). Elke rij is een B-spline, elke kolom een meetpunt.</p>
<p><b>Probeer dit.</b> Verhoog \(m\) met equidistante knooppunten tot de fout onder \(0.07\) zakt. Kies dan "verdicht" en probeer het met minder. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fn = x => Math.tanh(10 * (x - 0.35)) + 0.6 * x, N = 30, k = 3;
      const xs = linspace(0, 1, N).map((x, i) => i === 0 || i === N - 1 ? x : x + 0.012 * Math.sin(7 * i)), fdat = noisyData(fn, xs, 0.06, 11);
      let m = 2, plaats = 'equi';
      const knots = () => {
        if (plaats === 'equi') return linspace(0, 1, m + 2).slice(1, -1);
        const G = 400, dens = linspace(0, 1, G).map(x => 1 + 10 * Math.exp(-(((x - 0.35) / 0.09) ** 2))), cum = [0];
        for (let i = 1; i < G; i++) cum.push(cum[i - 1] + (dens[i] + dens[i - 1]) / 2);
        const tot = cum[G - 1], res = [];
        for (let q = 1; q <= m; q++) { const tgt = tot * q / (m + 1); let i = 1; while (cum[i] < tgt) i++; res.push((i - 1 + (tgt - cum[i - 1]) / (cum[i] - cum[i - 1])) / (G - 1)); }
        return res;
      };
      /* Schoenberg–Whitney: elke B-spline krijgt, in volgorde, een eigen meetpunt binnen zijn drager */
      const sw = T => { const nc = T.length - k - 1; let r = -1; for (let j = 0; j < nc; j++) { let q = r + 1; while (q < N && !(T[j] < xs[q] && xs[q] < T[j + k + 1])) q++; if (q >= N) return false; r = q; } return true; };
      const draw = () => {
        const inner = knots(), T = clamped(0, 1, inner, k), okSW = sw(T), xx = linspace(0, 1, 301);
        const { y, A } = splineFit(xs, fdat, xs.map(() => 1), T, k), nc = A[0].length;
        const err = okSW ? Math.max(...xx.map(x => Math.abs(y(x) - fn(x)))) : Infinity, ok = err < 0.07 && m <= 4;
        const S = 6, W = N * S + 2, H = nc * S + 2;
        let sp = `<svg class="plot" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.6}px" role="img" aria-label="patroon van niet-nul elementen">`;
        A.forEach((row, r) => row.forEach((v, j) => { if (Math.abs(v) > 1e-14) sp += `<rect x="${1 + r * S}" y="${1 + j * S}" width="${S - 1}" height="${S - 1}" style="fill:var(--accent)"/>`; }));
        sp += `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" style="fill:none;stroke:var(--line)"/></svg>`;
        const cl = v => Math.max(-1.3, Math.min(1.9, v));
        out.innerHTML = '<div class="split">' + ui.plot({ x: [0, 1], y: [-1.3, 1.9], xlabel: 'x', height: 250, aria: 'meetpunten en kleinste-kwadratenspline',
          series: [...inner.map(t => ({ pts: [[t, -1.3], [t, 1.9]], color: 'var(--line)', dash: '3 3' })),
            { pts: xs.map((x, i) => [x, fdat[i]]), color: 'var(--muted)', marker: true, r: 2.6, noLine: true, label: 'meetpunten' },
            { pts: xx.map(x => [x, fn(x)]), color: 'var(--ink)', dash: '4 3', label: 'zonder ruis' },
            ...(okSW ? [{ pts: xx.map(x => [x, cl(y(x))]), color: 'var(--accent)', width: 2.5, label: 'kubische spline' }] : [])] })
          + `<div><p class="caption">Aᵀ, ${A.flat().filter(v => Math.abs(v) > 1e-14).length} niet-nullen van ${N * nc}</p>${sp}</div></div>`
          + DEMO.note(!okSW
            ? `Met ${m} verdichte knooppunten krijgt niet elke B-spline een eigen meetpunt. De voorwaarde van Schoenberg–Whitney faalt en G is singulier.`
            : ok
              ? `Gevonden. Met ${m} verdichte knooppunten blijft de spline binnen ${nl(err, 3)} van de functie. Equidistant heb je er 8 nodig.`
              : `Met ${m} ${plaats === 'equi' ? 'equidistante' : 'verdichte'} knooppunten wijkt de spline hoogstens ${nl(err, 3)} af, met ${nc} onbekenden.${err < 0.07 ? ' Dat is genoeg. Lukt het met minder knooppunten?' : err > 1 ? ' De spline schiet uit, want sommige B-splines zien maar weinig meetpunten.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'knooppunten m', min: 0, max: 22, step: 1, value: 2 }, v => { m = v; draw(); });
      const sel = ui.select(c, 'plaatsing', [{ v: 'equi', t: 'equidistant' }, { v: 'dicht', t: 'verdicht' }], v => { plaats = v; draw(); }, 'equi');
      DEMO.answer(c, 'toon het antwoord', () => { DEMO.setSelect(sel, 'dicht'); DEMO.setSlider(sl, 4); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Equidistant heb je 8 knooppunten nodig. Verdicht rond de overgang lukt het al met 4, dus met 8 in plaats van 12 onbekenden. Waar de functie snel verandert, heb je knooppunten nodig. Met veel equidistante knooppunten, vanaf ongeveer 17, gaat de spline de ruis volgen en stijgt de fout weer. Met veel verdichte knooppunten zien sommige B-splines bijna geen meetpunten meer. Dan wordt het stelsel slecht geconditioneerd, en vanaf 14 faalt Schoenberg–Whitney. Het patroon rechts toont de bandstructuur. Elke kolom heeft hoogstens \(k+1=4\) niet-nullen, en het blok schuift naar onder als \(x\) stijgt.</p></div>`);
    ui.quiz(root, { q: 'Hoeveel niet-nul diagonalen heeft de normaalmatrix G voor een kubische KK-spline?',
      opts: ['3', '4', '7'], correct: 2, why: 'g_{i,j} = 0 als |i − j| > k = 3, dus de hoofddiagonaal en 3 diagonalen aan elke kant: 7.' });
  },
  kern: [
    tex`KK-spline met vaste knooppunten: \(Gc=b\) van orde \(n+k\), \(g_{ij}=\sum w_rN_iN_j(x_r)\); bandmatrix (\(g_{ij}=0\) als \(|i-j|\gt k\)).`,
    tex`Schoenberg–Whitney: elke B-spline een eigen meetpunt in zijn drager (in volgorde) \(\Rightarrow\) \(G\) SPD.`,
    tex`Beter: QR (Givens) op \(DA\); elke rij heeft \(\le k+1\) opeenvolgende niet-nullen, \(\bar R\) heeft bandbreedte \(k+1\).`,
    tex`Knooppunten kiezen: te weinig volgt de data niet, te veel volgt de ruis; vrije knooppunten maken het probleem niet-lineair.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Kubische KK-spline op \([0,10]\) met inwendige knooppunten \(2,4,6,8\) en 200 meetpunten. Hoe groot is \(G\) en hoeveel elementen ervan zijn hoogstens niet nul?</p>`,
      a: tex`<p>\(n=5\), \(n+k=8\): \(8\times8\). Band met 7 diagonalen: \(8+2(7+6+5)=44\) van de 64 elementen.</p>` },
    { t: 'begrip', q: tex`<p>Je meetpunten liggen allemaal in \([0,0.5]\), maar je kiest knooppunten tot 1. Wat gebeurt er?</p>`,
      a: tex`<p>De B-splines met drager in \((0.5,1]\) zien geen meetpunt: hun kolommen in \(A\) zijn nul, \(G\) is singulier (Schoenberg–Whitney geschonden) en hun coëfficiënten liggen niet vast.</p>` },
    { t: 'examen', q: tex`<p>Leg uit hoe je een kleinste-kwadratenspline door meetpunten berekent met QR, en welke structuur je daarbij uitbuit.</p>`,
      a: tex`<p>Stel \(DA\) op (\(A_{ri}=N_{i,k+1}(x_r)\), \(D=\sqrt W\)). Elke rij heeft hoogstens \(k+1\) opeenvolgende niet-nullen, en bij gesorteerde \(x_r\) schuift dat blok naar rechts. Elimineer met Givens-rotaties rij per rij; de vulling blijft binnen de band, zodat \(\bar R\) bovendriehoeks is met bandbreedte \(k+1\). Los \(\bar Rc=(Q^TDf)_{1:n+k}\) op. Zo vermijd je het kwadrateren van het conditiegetal in \(A^TWA\).</p>` },
  ],
});
