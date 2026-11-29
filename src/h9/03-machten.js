/* =====================================================================
   Hoofdstuk 9 · stap 3: Methode van de machten
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   3. Methode van de machten
   ================================================================= */
lessons.push({
  id: 'h9-machten', title: 'Methode van de machten', lead: 'Vermenigvuldig herhaaldelijk met A en normaliseer: de richting draait naar de dominante eigenvector.',
  build(root) {
    add(root, tex`<div class="prose"><p>Gegeven \(A\), een startvector \(x^{(0)}\) en een norm:</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{\|p^{(k)}\|},\qquad k=1,2,3,\dots \tag{9.4}$$
<p>De normalisatie dient enkel om overflow te vermijden; de <em>richting</em> van \(x^{(k)}\) is wat telt. Als \(|\lambda_1| \gt |\lambda_2|\) (strikt) convergeert \(x^{(k)}\) onder milde voorwaarden naar de eigenvector \(x_1\).</p></div>`);
    // 2D-demo
    const d = ui.demo(root, 'Meetkunde', 'De iteratie in het vlak');
    const c = add(d, '<div class="controls"></div>'), pane = add(d, '<div class="split"></div>');
    const presets = {
      fast: { l: [5, 1], a: [30, 110], t: 'goed gescheiden: λ = 5 en 1' },
      slow: { l: [1, 0.9], a: [30, 110], t: 'slecht gescheiden: λ = 1 en 0.9' },
      none: { l: [1, -1], a: [30, 110], t: 'geen dominante: λ = 1 en −1' },
    };
    let pre = 'fast', its = [];
    const build2 = () => {
      const p = presets[pre], rad = a => a * Math.PI / 180;
      const V = [[Math.cos(rad(p.a[0])), Math.cos(rad(p.a[1]))], [Math.sin(rad(p.a[0])), Math.sin(rad(p.a[1]))]];
      const det = V[0][0] * V[1][1] - V[0][1] * V[1][0], Vi = [[V[1][1] / det, -V[0][1] / det], [-V[1][0] / det, V[0][0] / det]];
      const A = LA.matmul(LA.matmul(V, [[p.l[0], 0], [0, p.l[1]]]), Vi);
      let x = [Math.cos(rad(175)), Math.sin(rad(175))]; its = [x];
      for (let k = 0; k < 30; k++) { x = LA.matvec(A, x); x = LA.scale(x, 1 / LA.norm(x)); its.push(x); }
      return { A, V, p };
    };
    let cur = build2();
    const S = 300, R0 = 120, cx = S / 2, cy = S / 2;
    const drawK = k => {
      const { V, p, A } = cur;
      let s = `<svg class="plot" viewBox="0 0 ${S} ${S}" style="max-width:340px" role="img" aria-label="iteratie op de eenheidscirkel"><circle cx="${cx}" cy="${cy}" r="${R0}" style="fill:none;stroke:var(--line)"/>`;
      [[0, 'var(--accent)', 'x₁'], [1, 'var(--muted)', 'x₂']].forEach(([j, colr, lab]) => {
        const ex = V[0][j], ey = V[1][j];
        s += `<line x1="${cx - 145 * ex}" y1="${cy + 145 * ey}" x2="${cx + 145 * ex}" y2="${cy - 145 * ey}" style="stroke:${colr};stroke-dasharray:5 4;stroke-width:1.5"/>`;
        s += `<text x="${cx + 135 * ex + 6}" y="${cy - 135 * ey - 6}" style="fill:${colr};font-weight:600">${lab}</text>`;
      });
      for (let i = 0; i <= k; i++) {
        const [px, py] = its[i];
        s += `<circle cx="${cx + R0 * px}" cy="${cy - R0 * py}" r="${i === k ? 6 : 3.5}" style="fill:${i === k ? 'var(--warm)' : 'var(--accent)'};opacity:${i === k ? 1 : 0.25 + 0.6 * i / Math.max(k, 1)}"/>`;
      }
      const [qx, qy] = its[k];
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + R0 * qx}" y2="${cy - R0 * qy}" style="stroke:var(--warm);stroke-width:2.5"/></svg>`;
      const v1 = [V[0][0], V[1][0]], cosang = Math.abs(LA.dot(its[k], v1)), ang = Math.acos(Math.min(1, cosang)) * 180 / Math.PI;
      const r = Math.abs(p.l[1] / p.l[0]);
      pane.innerHTML = `<div>${s}</div><div>${ui.matrix(A, { d: 3, label: 'A =' })}
        <div class="readout" style="margin-top:10px"><span class="chip"><b>k</b>${k}</span><span class="chip ${ang < 0.5 ? 'good' : ''}"><b>hoek met x₁</b>${ang.toFixed(3)}°</span><span class="chip warn"><b>|λ₂/λ₁|</b>${r.toFixed(2)}</span></div>
        <p class="caption">${r < 1 ? `De fout krimpt per stap ongeveer met factor ${r.toFixed(2)}.` : 'Geen strikt dominante eigenwaarde: de iteratie springt heen en weer en convergeert niet.'}</p></div>`;
    };
    const st = ui.stepper(d, 31, drawK, { label: 'k', speed: 600 });
    d.insertBefore(c, d.firstChild);
    ui.select(c, 'Matrix', Object.entries(presets).map(([v, o]) => ({ v, t: o.t })), v => { pre = v; cur = build2(); st.show(0); });

    add(root, tex`<div class="prose"><h2>Waarom werkt dit?</h2><ol>
<li>De eigenvectoren vormen een basis: \(x^{(0)}=\sum_{i=1}^m c_ix_i\) met \(c_1\neq 0\).</li>
<li>Normaliseren verandert enkel de lengte, dus op een constante na berekenen we \(A^kx^{(0)}=\sum_i c_i\lambda_i^kx_i\).</li>
<li>Deel door \(c_1\lambda_1^k\): $$\frac{1}{c_1\lambda_1^k}A^kx^{(0)}=x_1+\sum_{i=2}^m\frac{c_i}{c_1}\Big(\frac{\lambda_i}{\lambda_1}\Big)^k x_i.$$</li>
<li>Omdat \(|\lambda_i/\lambda_1| \lt 1\) voor \(i\ge2\), gaan al die termen naar nul.</li></ol></div>`);
    add(root, B('samenvatting', '', tex`<ul><li>Convergentie is <b>lineair</b>, met convergentiefactor \(|\lambda_2|/|\lambda_1|\) (generiek geval).</li>
<li><b>Eigenwaarde schatten</b> met het Rayleigh-quotiënt \(r(x)=\dfrac{x^*Ax}{x^*x}\), toegepast op \(x^{(k)}\).</li>
<li>De voorwaarde \(c_1\neq 0\) is voor een willekeurige startvector voldaan met waarschijnlijkheid 1. (Dat betekent niet dat er geen uitzonderingen bestaan.) Is toch \(c_1=0\), dan ontstaat vaak een component volgens \(x_1\) door afrondingsfouten.</li></ul>`));

    add(root, tex`<div class="prose"><h2>Hoeveel iteraties heb je nodig?</h2>
<p>Na \(k\) stappen is de fout ongeveer \(C\,|\lambda_2/\lambda_1|^k\). Per stap win je dus \(-\log_{10}|\lambda_2/\lambda_1|\) juiste decimalen. Wil je de fout met een factor \(10^{-d}\) verkleinen, dan heb je ongeveer</p>
$$k\approx\frac{d}{-\log_{10}|\lambda_2/\lambda_1|}$$
<p>stappen nodig. Bij factor \(0.1\) is dat één stap per decimaal, bij \(0.5\) ongeveer \(3.3\) stappen per decimaal, en bij \(0.9\) al \(22\) stappen per decimaal (dus \(131\) stappen voor zes decimalen). Liggen \(|\lambda_1|\) en \(|\lambda_2|\) dicht bij elkaar, dan is de methode dus traag.</p>
<p>Bij een <b>symmetrische</b> matrix is het nog iets beter: de fout op het Rayleigh-quotiënt daalt met \(|\lambda_2/\lambda_1|^2\) per stap, dubbel zo veel juiste cijfers als de vector zelf. Het voorbeeld hieronder toont dat.</p></div>`);
    add(root, B('voorbeeld', ': de methode van de machten met de hand (2×2)', tex`<p>\(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), \(x^{(0)}=[1\ \ 0]^T\). De eigenwaarden zijn \(\lambda_1=3\) en \(\lambda_2=1\), met \(x_1=\tfrac{1}{\sqrt2}[1\ \ 1]^T\). We normaliseren in de 2-norm en schatten \(\lambda_1\) met het Rayleigh-quotiënt.</p>
<p><b>Verwachting.</b> De richting convergeert met factor \(|\lambda_2/\lambda_1|=1/3\). Omdat \(A\) symmetrisch is, daalt de fout op \(r(x)\) met factor \((1/3)^2=1/9\) per stap.</p>
<h4>Stap 1</h4>
$$p^{(1)}=Ax^{(0)}=\begin{bmatrix}2\\1\end{bmatrix},\quad \|p^{(1)}\|_2=\sqrt5,\quad x^{(1)}=\frac{1}{\sqrt5}\begin{bmatrix}2\\1\end{bmatrix}\approx\begin{bmatrix}0.8944\\0.4472\end{bmatrix}.$$
<p>Rayleigh-quotiënt: \(Ax^{(1)}=\frac{1}{\sqrt5}[5\ \ 4]^T\), dus</p>
$$r(x^{(1)})=x^{(1)T}Ax^{(1)}=\tfrac15(2\cdot5+1\cdot4)=\tfrac{14}{5}=2.8.$$
<h4>Stap 2</h4>
$$p^{(2)}=Ax^{(1)}=\frac{1}{\sqrt5}\begin{bmatrix}5\\4\end{bmatrix},\qquad x^{(2)}=\frac{1}{\sqrt{41}}\begin{bmatrix}5\\4\end{bmatrix}\approx\begin{bmatrix}0.7809\\0.6247\end{bmatrix}.$$
<p>Met \(A[5\ \ 4]^T=[14\ \ 13]^T\) wordt \(r(x^{(2)})=\frac{5\cdot14+4\cdot13}{41}=\frac{122}{41}\approx2.9756\).</p>
<h4>Verder</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>k</th><th>x⁽ᵏ⁾</th><th>r(x⁽ᵏ⁾)</th><th>fout |r − 3|</th></tr></thead><tbody>
<tr><td>1</td><td>[0.894427, 0.447214]</td><td>2.800000</td><td>2.0·10⁻¹</td></tr>
<tr><td>2</td><td>[0.780869, 0.624695]</td><td>2.975610</td><td>2.4·10⁻²</td></tr>
<tr><td>3</td><td>[0.732793, 0.680451]</td><td>2.997260</td><td>2.7·10⁻³</td></tr>
<tr><td>4</td><td>[0.715782, 0.698324]</td><td>2.999695</td><td>3.0·10⁻⁴</td></tr>
<tr><td>5</td><td>[0.710011, 0.704191]</td><td>2.999966</td><td>3.4·10⁻⁵</td></tr></tbody></table></div>
<p>De fout op \(r\) wordt telkens ongeveer 9 keer kleiner, precies \((\lambda_1/\lambda_2)^2=9\). De vector \(x^{(k)}\) nadert \([0.7071\ \ 0.7071]^T=x_1\), maar trager (factor 3).</p>`));
    add(root, B('letop', ': drie valkuilen', tex`<ul>
<li><b>\(c_1=0\).</b> Heeft de startvector geen component langs \(x_1\), dan kan \(x_1\) in exacte rekenkunde nooit verschijnen. Met een willekeurige startvector gebeurt dat met kans nul, en in de praktijk brengen afrondingsfouten meestal een kleine component binnen die daarna groeit.</li>
<li><b>\(|\lambda_1|=|\lambda_2|\).</b> Bijvoorbeeld \(2\) en \(-2\), of een complex toegevoegd paar. Dan sterft geen enkele term uit ten opzichte van de andere, en convergeert de methode niet (kies in de demo hierboven "geen dominante").</li>
<li><b>\(\lambda_1\lt 0\).</b> Het teken van \(x^{(k)}\) klapt elke stap om. De <em>richting</em> convergeert wel, de vector zelf niet. Gebruik daarom als stopcriterium het residu \(\|Ax^{(k)}-r(x^{(k)})\,x^{(k)}\|\) en niet \(\|x^{(k)}-x^{(k-1)}\|\).</li></ul>`));

    // Voorbeeld 9.1
    add(root, tex`<h2>Voorbeeld 9.1, stap voor stap</h2><div class="prose"><p>\(A=\begin{bmatrix}1&0.5&2\\2&0&3\\-1&2&4\end{bmatrix}\), \(x^{(0)}=[1\ 1\ 1]^T\).</p>
<p><b>Een andere normalisatie.</b> In (9.4) deel je \(p^{(k)}\) door zijn norm. De cursus kiest hier iets anders: je deelt door de <em>eerste component</em> \(p^{(k)}_1\), zodat de eerste component van \(x^{(k)}\) altijd 1 is:</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{p^{(k)}_1},\qquad \text{schatting van }\lambda_1:\ \mu_k=p^{(k)}_1.$$
<p>Dat mag: deel je een vector door een getal (verschillend van nul), dan verandert zijn richting niet, en het is de richting die convergeert. Het voordeel is dat je de eigenwaardeschatting gratis krijgt.</p>
<p><b>Waarom is \(p^{(k)}_1\) een schatting van \(\lambda_1\)?</b> Noem \(v_1\) de dominante eigenvector, geschaald zodat zijn eerste component 1 is. Is \(x^{(k-1)}\approx v_1\), dan is \(p^{(k)}=Ax^{(k-1)}\approx Av_1=\lambda_1v_1\). Neem van beide kanten de eerste component: \(p^{(k)}_1\approx\lambda_1\cdot1=\lambda_1\). In woorden: "met hoeveel werd de eerste component vermenigvuldigd?" Voor een eigenvector is dat voor elke component hetzelfde getal, namelijk \(\lambda\).</p></div>`);
    add(root, B('voorbeeld', ': de eerste drie stappen met de hand', tex`<p>Alle getallen zijn breuken, dus je kan exact rekenen.</p>
<h4>Stap 1</h4><p>Bij \(x^{(0)}=[1\ 1\ 1]^T\) is elke component van \(Ax^{(0)}\) gewoon de som van een rij van \(A\):</p>
$$p^{(1)}=\begin{bmatrix}1+0.5+2\\2+0+3\\-1+2+4\end{bmatrix}=\begin{bmatrix}3.5\\5\\5\end{bmatrix},\qquad \mu_1=3.5,$$
$$x^{(1)}=\frac{1}{3.5}\begin{bmatrix}3.5\\5\\5\end{bmatrix}=\begin{bmatrix}1\\10/7\\10/7\end{bmatrix}\approx\begin{bmatrix}1\\1.428571\\1.428571\end{bmatrix}.$$
<h4>Stap 2</h4>
$$p^{(2)}=\begin{bmatrix}1+\frac12\cdot\frac{10}{7}+2\cdot\frac{10}{7}\\[2pt]2+0+3\cdot\frac{10}{7}\\[2pt]-1+2\cdot\frac{10}{7}+4\cdot\frac{10}{7}\end{bmatrix}=\begin{bmatrix}32/7\\44/7\\53/7\end{bmatrix},\qquad \mu_2=\tfrac{32}{7}\approx4.5714,$$
$$x^{(2)}=\tfrac{7}{32}\,p^{(2)}=\begin{bmatrix}1\\44/32\\53/32\end{bmatrix}=\begin{bmatrix}1\\1.375\\1.65625\end{bmatrix}.$$
<h4>Stap 3</h4>
$$p^{(3)}=\begin{bmatrix}1+\frac12\cdot1.375+2\cdot1.65625\\2+3\cdot1.65625\\-1+2\cdot1.375+4\cdot1.65625\end{bmatrix}=\begin{bmatrix}5\\6.96875\\8.375\end{bmatrix},\qquad \mu_3=5,$$
$$x^{(3)}=\begin{bmatrix}1\\1.39375\\1.675\end{bmatrix}.$$
<p>Na drie stappen zit de schatting al op \(5\), tegenover de exacte \(\lambda_1=5.0609\). In de demo hieronder kan je alle verdere stappen volgen.</p>`));
    const d2 = ui.demo(root, 'Voorbeeld 9.1', 'Iteraties van de methode van de machten');
    const rows = []; let x = [1, 1, 1];
    for (let k = 0; k <= 20; k++) {
      const p = LA.matvec(A91, x);
      rows.push({ k, x: x.slice(), est: p[0], ray: rayleigh(A91, x) });
      x = p.map(v => v / p[0]);
    }
    const tbl = add(d2, '<div class="scroll-x"></div>'), plot = add(d2, '<div></div>');
    ui.stepper(d2, 21, k => {
      tbl.innerHTML = `<table class="data"><thead><tr><th>k</th><th>x₁</th><th>x₂</th><th>x₃</th><th>(Ax)₁</th><th>r(x)</th><th>|(Ax)₁ − λ₁|</th></tr></thead><tbody>${rows.slice(Math.max(0, k - 7), k + 1).map(r => `<tr class="${r.k === k ? 'new' : ''}"><td>${r.k}</td><td>${r.x[0].toFixed(1)}</td><td>${r.x[1].toFixed(9)}</td><td>${r.x[2].toFixed(9)}</td><td>${r.est.toFixed(9)}</td><td>${r.ray.toFixed(9)}</td><td>${Math.abs(r.est - L91[0]).toExponential(2)}</td></tr>`).join('')}</tbody></table>`;
      const e = rows.slice(0, k + 1).map(r => [r.k, Math.max(Math.abs(r.est - L91[0]), 1e-16)]);
      const er = rows.slice(0, k + 1).map(r => [r.k, Math.max(Math.abs(r.ray - L91[0]), 1e-16)]);
      const ref = [[0, 1.44], [20, 1.44 * 0.17 ** 20]];
      plot.innerHTML = ui.plot({ x: [0, 20], y: [1e-16, 10], ylog: true, xlabel: 'iteratie k', ylabel: 'fout op λ₁', height: 240,
        series: [{ pts: ref, color: 'var(--muted)', dash: '5 4', width: 1.5, label: 'helling 0.17ᵏ' }, { pts: e, marker: true, label: 'schaalfactor (Ax)₁' }, { pts: er, color: 'var(--warm)', marker: true, label: 'Rayleigh-quotiënt' }] });
    }, { label: 'k', start: 6, speed: 500 });
    ui.info(d2, tex`\(\lambda_1=5.060943046\), \(\lambda_2=-0.862636908\), \(\lambda_3=0.801693862\). De factor is \(|\lambda_2/\lambda_1|\approx0.17\): per stap ongeveer \(\log_{10}(1/0.17)\approx0.77\) correcte decimalen erbij. Rond \(10^{-15}\) stopt de daling: machineprecisie.`);
    add(root, B('letop', ': hoe lees je de tabel in de cursus?', tex`<p>Op rij \(k\) staat de vector \(x^{(k)}\) en <em>daarnaast</em> de schatting die je in de <em>volgende</em> stap krijgt: \((Ax^{(k)})_1=\mu_{k+1}\). Rij 0 toont dus \(x^{(0)}=[1\ 1\ 1]^T\) naast \(3.5\). De tabel in de demo volgt dezelfde schikking. In de cursus staat op rij 10 een tikfout: \(x_2=1.392444307\) moet \(1.392444297\) zijn.</p>`));
    add(root, tex`<div class="prose"><h2>Waarom is de convergentiefactor hier \(0.17\)?</h2>
<p>De karakteristieke veelterm is \(\det(zI-A)=z^3-5z^2-z+3.5\) (controle: de som van de eigenwaarden is het spoor \(1+0+4=5\)). Numeriek vind je:</p></div>
<div class="scroll-x"><table class="data"><thead><tr><th>i</th><th>λᵢ</th><th>vᵢ (eerste component 1)</th><th>cᵢ in x⁽⁰⁾ = Σ cᵢvᵢ</th></tr></thead><tbody>
<tr><td>1</td><td>5.060943046</td><td>[1, 1.392444, 1.682360]</td><td>0.615209</td></tr>
<tr><td>2</td><td>−0.862636908</td><td>[1, 7.048803, −2.693519]</td><td>−0.046852</td></tr>
<tr><td>3</td><td>0.801693862</td><td>[1, 1.097214, −0.373457]</td><td>0.431643</td></tr></tbody></table></div>
<div class="prose"><p>Vergelijk \(v_1\) met de laatste rijen van de demo: \(x^{(k)}\) convergeert inderdaad naar \(v_1\). Schrijf je nu \(x^{(0)}=c_1v_1+c_2v_2+c_3v_3\), dan is \(x^{(k)}\) een veelvoud van \(A^kx^{(0)}=\sum_ic_i\lambda_i^kv_i\), en omdat alle \(v_i\) eerste component 1 hebben:</p>
$$\mu_k=\frac{c_1\lambda_1^{k}+c_2\lambda_2^{k}+c_3\lambda_3^{k}}{c_1\lambda_1^{k-1}+c_2\lambda_2^{k-1}+c_3\lambda_3^{k-1}}.$$
<p>Trek dit af van \(\lambda_1\). In de teller valt de term met \(c_1\) weg, en voor grote \(k\) is de noemer ongeveer \(c_1\lambda_1^{k-1}\):</p>
$$e_k=\lambda_1-\mu_k\approx\underbrace{\frac{c_2}{c_1}(\lambda_1-\lambda_2)}_{a\,=\,-0.451}\Big(\frac{\lambda_2}{\lambda_1}\Big)^{k-1}+\underbrace{\frac{c_3}{c_1}(\lambda_1-\lambda_3)}_{b\,=\,2.988}\Big(\frac{\lambda_3}{\lambda_1}\Big)^{k-1}$$
<p>met \(\lambda_2/\lambda_1=-0.1704\) en \(\lambda_3/\lambda_1=0.1584\).</p>
<p>De fout is dus een som van twee meetkundige rijen. Deze formule klopt opvallend goed: voor \(k=5\) geeft ze \(1.5009\cdot10^{-3}\) (tabel: \(1.5003\cdot10^{-3}\)), voor \(k=10\) exact \(2.42469\cdot10^{-7}\).</p></div>`);
    add(root, B('intuitie', ': wat de foutformule vertelt', tex`<ol>
<li><b>Elke vermenigvuldiging met \(A\) krimpt de storing langs \(v_i\) met factor \(|\lambda_i/\lambda_1|\)</b> ten opzichte van de component langs \(v_1\). Dat is de hele reden van de convergentie.</li>
<li><b>De traagste factor wint op lange termijn.</b> Dat is \(|\lambda_2/\lambda_1|=0.8626/5.0609=0.17\): de convergentiefactor uit de cursus. Je wint ongeveer \(0.77\) decimalen per stap, dus voor 10 decimalen ongeveer 13 stappen, precies wat de tabel toont.</li>
<li><b>Hier speelt \(\lambda_3\) ook mee.</b> \(|\lambda_3/\lambda_1|=0.158\) is bijna even groot en \(b\) is veel groter dan \(|a|\), dus in de eerste stappen is de term van \(\lambda_3\) zelfs de grootste.</li>
<li><b>Daarom schommelt de verhouding \(e_k/e_{k-1}\)</b> tussen ongeveer \(0.07\) en \(0.35\): \(\lambda_2\) is negatief, dus haar term wisselt elke stap van teken en werkt de term van \(\lambda_3\) afwisselend tegen en mee. Gemiddeld over stap 1 tot 14 is de factor \((e_{14}/e_1)^{1/13}=0.1708\), praktisch exact \(0.1704\).</li></ol>`));
    ui.quiz(root, { q: 'Een matrix heeft eigenwaarden 10, −9.5 en 1. Hoe snel convergeert de methode van de machten?',
      opts: ['Snel, want 10 is veel groter dan 1.', 'Traag, met factor 0.95 per stap.', 'Niet, want er is een negatieve eigenwaarde.'], correct: 1,
      why: 'Enkel de verhouding van de twee grootste in modulus telt: \\(|-9.5|/|10|=0.95\\). Je wint dan maar ongeveer 0.02 decimalen per stap.' });
  },
});
