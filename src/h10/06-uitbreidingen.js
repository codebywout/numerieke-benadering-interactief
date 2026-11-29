/* =====================================================================
   Hoofdstuk 10 · stap 6: Uitbreidingen: CNN's en regularisatie (§10.3)
   ===================================================================== */
lessons.push({
  id: 'h10-uitbreidingen', title: "Uitbreidingen: CNN's en regularisatie",
  lead: 'Twee manieren om een netwerk in toom te houden: weinig parameters door structuur (convolutie), of kleine gewichten door een strafterm (Tikhonov).',
  build(root) {
    add(root, tex`<div class="prose"><h2>Waarom gewone lagen niet schalen voor beelden</h2>
<p>Een kleurenbeeld van \(200\times200\) pixels met een rode, groene en blauwe component is een invoervector van dimensie</p>
$$n_1=200\cdot200\cdot3=120\,000.$$
<p>De eerste gewichtsmatrix \(W^{[2]}\) heeft dan \(120\,000\) kolommen. Met algemene gewichten en biases is dat onhaalbaar: te veel parameters om te bewaren, te trainen en te schatten uit beperkte data.</p>
<p><b>Convolutionele neurale netwerken</b> (CNN's) beperken het aantal niet-nullen in de gewichtsmatrices. In plaats van één volle lineaire transformatie passen ze steeds dezelfde kleine <b>filter</b> (kernel) toe op stukjes van de invoer. De gewichtsmatrices zijn dus uiterst ijl en sterk gestructureerd.</p>
<h2>Een voorbeeld: verschillen van buren</h2>
<p>Vermenigvuldig een vector \(x\in\mathbb{R}^6\) met de matrix \(D\in\mathbb{R}^{5\times6}\):</p>
$$D=\small\begin{bmatrix}1&-1&0&0&0&0\\0&1&-1&0&0&0\\0&0&1&-1&0&0\\0&0&0&1&-1&0\\0&0&0&0&1&-1\end{bmatrix} \tag{10.15}$$
<p>Component \(k\) van \(Dx\) is \(x_k-x_{k+1}\): het verschil tussen buren. Waar de invoer bruusk verandert, is dat verschil groot. In 2D detecteer je zo <b>randen</b> in een beeld; andere filters reageren op bepaalde krommen of vlekken van dezelfde kleur. Bij een CNN ligt enkel het ijlheidspatroon vast; de waarden in de filter worden getraind.</p></div>`);

    add(root, B('voorbeeld', ': de verschilmatrix op een trede', tex`<p><b>Gegeven.</b> \(x=[1\ \ 1\ \ 1\ \ 5\ \ 5\ \ 5]^T\) en \(D\) uit (10.15).</p>
<h4>Uitwerking</h4>
<p>Elke rij neemt het verschil van twee buren:</p>
$$Dx=\begin{bmatrix}1-1\\1-1\\1-5\\5-5\\5-5\end{bmatrix}=\begin{bmatrix}0\\0\\-4\\0\\0\end{bmatrix}.$$
<p><b>Besluit.</b> Enkel op de plaats van de sprong (tussen \(x_3\) en \(x_4\)) is de uitvoer niet nul. De grootte \(|{-4}|\) is de hoogte van de trede, het teken zegt of het stijgt of daalt.</p>`));

    add(root, tex`<div class="prose"><h2>Waarom "convolutioneel"?</h2>
<p>Zo'n matrix-vectorproduct is een <b>convolutie</b>. In 1D is component \(k\) van de convolutie van \(x\in\mathbb{R}^p\) met de filter \(g_{1-p},\dots,g_{p-1}\)</p>
$$y_k=\sum_{n=1}^{p}x_n\,g_{k-n}.$$
<p>De matrix \(D\) hoort bij de filter met \(g_0=1\), \(g_{-1}=-1\) en alle andere \(g_k=0\).</p></div>`);
    add(root, B('voorbeeld', ': van filter naar matrix', tex`<p><b>Gegeven.</b> \(g_0=1\), \(g_{-1}=-1\), alle andere \(g_k=0\).</p>
<h4>1. Welke termen blijven over?</h4>
<p>In \(y_k=\sum_nx_ng_{k-n}\) is \(g_{k-n}\) enkel niet nul als \(k-n=0\) (dus \(n=k\)) of \(k-n=-1\) (dus \(n=k+1\)).</p>
<h4>2. Invullen</h4>
$$y_k=x_k\,g_0+x_{k+1}\,g_{-1}=x_k-x_{k+1}.$$
<p>Dat is precies rij \(k\) van \(D\). Rij \(k\) van de matrix bevat de filter, verschoven naar positie \(k\): elke rij heeft <b>dezelfde</b> twee gewichten.</p>
<p><b>Besluit.</b> Een convolutielaag heeft één klein stel gewichten (de filter) dat op elke positie hergebruikt wordt. Dat is het verschil met een volle laag, waar elk element van \(W\) een eigen parameter is.</p>`));

    // ---- demo: 1D-randfilter ----
    const d = ui.demo(root, 'Experiment', 'Een randfilter op een signaal met ruis',
      'Het signaal heeft drie treden. De filter berekent verschillen van buren; de grote uitschieters vallen op de randen.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const n = 60, base = Array.from({ length: n }, (_, k) => (k < 15 ? 1 : k < 32 ? 4 : k < 45 ? 2 : 3));
    const noiseR = rng(11), noise = base.map(() => gauss(noiseR));
    const FILT = {
      d2: { t: 'verschil: g₀ = 1, g₋₁ = −1', g: [1, -1] },
      d4: { t: 'uitgesmeerd verschil (4 gewichten)', g: [0.5, 0.5, -0.5, -0.5] },
    };
    let sd = 0.2, fk = 'd2';
    const draw = () => {
      const x = base.map((v, k) => v + sd * noise[k]), g = FILT[fk].g, m = g.length;
      const y = [];
      for (let k = 0; k + m <= n; k++) y.push([k + (m - 1) / 2, g.reduce((s, gi, i) => s + gi * x[k + i], 0)]);
      const thr = 1;
      const edges = y.filter(q => Math.abs(q[1]) > thr).length;
      out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, n - 1], y: [-0.5, 5.5], xlabel: 'k', ylabel: 'x_k', height: 220,
          series: [{ pts: x.map((v, k) => [k, v]), marker: true, label: 'signaal x' }] })}</div>
        <div>${ui.plot({ x: [0, n - 1], y: [-4.5, 4.5], xlabel: 'k', ylabel: 'y_k', height: 220,
          series: [{ pts: y, color: 'var(--warm)', marker: true, label: 'filteruitvoer y' }, { pts: [[0, thr], [n - 1, thr]], color: 'var(--muted)', dash: '4 4', label: '±1' }, { pts: [[0, -thr], [n - 1, -thr]], color: 'var(--muted)', dash: '4 4' }] })}</div></div>
        <div class="readout"><span class="chip"><b>ruis σ</b>${nl(sd, 2)}</span><span class="chip"><b>gewichten in de filter</b>${m}</span><span class="chip ${edges <= 3 ? 'good' : 'warn'}"><b>|y| &gt; 1</b>${edges} posities (3 echte randen)</span></div>`;
    };
    ui.select(c, 'filter', Object.entries(FILT).map(([v, o]) => ({ v, t: o.t })), v => { fk = v; draw(); });
    ui.slider(c, { label: 'ruis', min: 0, max: 0.8, step: 0.02, value: 0.2, fmt: v => v.toFixed(2) }, v => { sd = v; draw(); });
    draw();
    ui.info(d, 'Met veel ruis geeft het verschil van twee buren ook valse randen. Het uitgesmeerde verschil middelt eerst twee waarden aan elke kant: minder gevoelig voor ruis, maar een minder scherpe plaatsbepaling. Bij een CNN kiest de training zelf zulke gewichten.');

    add(root, tex`<div class="prose"><h2>Beelden: filters als kleine tensoren</h2>
<p>Een beeld is in de praktijk een driedimensionale tensor: twee ruimtelijke coördinaten en een kleurcomponent. De filter is dan een kleine tensor die achtereenvolgens op stukjes ("patches") van het beeld wordt toegepast. Een bijkomend voordeel: de matrix-vectorproducten in de voorwaartse en achterwaartse doorgang kunnen met snelle transformaties (zoals de FFT) heel efficiënt berekend worden.</p></div>`);
    add(root, B('voorbeeld', ': parameters van een convolutielaag', tex`<p><b>Gegeven.</b> Een RGB-beeld van \(200\times200\) pixels. Vergelijk een convolutielaag met 32 filters van \(3\times3\) pixels met een volle laag met 32 neuronen.</p>
<h4>1. Convolutielaag</h4>
<p>Elke filter bekijkt \(3\times3\) pixels in alle 3 kleurkanalen, dus \(3\cdot3\cdot3=27\) gewichten. Met 32 filters:</p>
$$\begin{aligned}32\cdot27&=864\ \text{gewichten},\\864+32&=896\ \text{met biases}.\end{aligned}$$
<h4>2. Volle laag</h4>
<p>Elk van de 32 neuronen heeft een gewicht per invoerwaarde:</p>
$$32\cdot120\,000=3\,840\,000\ \text{gewichten}.$$
<p><b>Besluit.</b> Ruim 4000 keer minder parameters, en het aantal hangt niet eens af van de grootte van het beeld. Dat maakt beeldnetwerken schaalbaar, en de gewichten zijn te interpreteren als lokale filters.</p>`));
    add(root, B('letop', '', tex`<p>Het addendum vermeldt \(288\) gewichten voor deze laag. Dat is \(3\cdot3\cdot32\): de 3 kleurkanalen zijn vergeten. Een \(3\times3\times3\)-kernel heeft 27 gewichten, dus 32 filters hebben er \(864\).</p>`));

    add(root, tex`<div class="prose"><h2>Overfitting vermijden: regularisatie</h2>
<p>Zoals in hoofdstuk 7 is er <b>overfitting</b> wanneer een getraind netwerk de trainingsdata goed benadert, maar slecht veralgemeent naar nieuwe data. De technieken van hoofdstuk 7 werken ook hier. Breid de kost (10.14) bijvoorbeeld uit met een strafterm op de gewichten (Tikhonov):</p>
$$\begin{aligned}\mathrm{Kost}={}&\frac1N\sum_{i=1}^{N}\big\|y(x^{\{i\}})\\&-a^{[L]}(x^{\{i\}})\big\|_2^2\\&+\frac{\lambda}{N}\sum_{l=2}^{L}\big\|W^{[l]}\big\|_2^2.\end{aligned} \tag{10.16}$$
<p>Hier is \(\lambda\gt0\) de <b>regularisatieparameter</b>. De motivatie: grote gewichten maken neuronen gevoelig voor kleine veranderingen in hun invoer, en dus minder betrouwbaar op nieuwe data. Voor de biases speelt dat argument minder: die verschuiven enkel de drempel en worden meestal niet gestraft.</p></div>`);
    add(root, B('letop', '', tex`<p>Met \(\|W\|_2^2\) bedoelt (10.16) de som van de kwadraten van <b>alle</b> elementen, dus de Frobeniusnorm \(\|W\|_F^2=\sum_{i,j}w_{ij}^2\), en niet het kwadraat van de matrix-2-norm (de grootste singuliere waarde). Alleen dan krijg je de eenvoudige gradiënt hieronder. Verder laat (10.16) de factor \(\tfrac12\) uit (10.14) weg; dat verandert enkel de schaal van \(\lambda\).</p>`));
    add(root, B('voorbeeld', ': wat de strafterm met een gradiëntstap doet', tex`<p><b>Gegeven.</b> Kost (10.16), stapgrootte \(\alpha=0.1\), \(\lambda=0.5\), \(N=10\).</p>
<h4>1. Extra term in de gradiënt</h4>
<p>Voor één gewicht \(w\) is \(\dfrac{\partial}{\partial w}\Big(\dfrac{\lambda}{N}w^2\Big)=\dfrac{2\lambda}{N}w\). Dus</p>
$$\frac{\partial\,\mathrm{Kost}}{\partial W^{[l]}}=\underbrace{\frac{\partial\,\mathrm{Kost}_{\text{data}}}{\partial W^{[l]}}}_{\text{backpropagation}}+\frac{2\lambda}{N}\,W^{[l]}.$$
<h4>2. De gradiëntstap</h4>
$$\begin{aligned}W&\leftarrow W-\alpha\Big(\nabla_{\!W}\mathrm{Kost}_{\text{data}}+\frac{2\lambda}{N}W\Big)\\&=\Big(1-\frac{2\alpha\lambda}{N}\Big)W-\alpha\,\nabla_{\!W}\mathrm{Kost}_{\text{data}}.\end{aligned}$$
<h4>3. Getallen</h4>
<p>\(1-\dfrac{2\cdot0.1\cdot0.5}{10}\) \(=1-0.01=0.99\). Elke stap krimpt alle gewichten eerst met 1%, en doet daarna de gewone stap.</p>
<p><b>Besluit.</b> Regularisatie is een kleine, goedkope wijziging aan de optimalisatie ("weight decay"). Bij \(\lambda=0\) kan het netwerk elk trainingspunt perfect volgen; een grote \(\lambda\) dwingt kleine gewichten en een gladdere beslissingsgrens. Kies \(\lambda\) met validatiedata, zoals in hoofdstuk 7.</p>`));

    // ---- demo: effect van lambda ----
    const d2 = ui.demo(root, 'Experiment', 'Regularisatie: λ en de beslissingsgrens',
      tex`Een ruimer netwerk \(2\to6\to6\to2\) (74 parameters) op de 11 punten van Figuur 10.5. Kies \(\lambda\); het netwerk wordt telkens opnieuw getraind (3000 stappen).`);
    const c2 = add(d2, '<div class="controls"></div>'), out2 = add(d2, '<div></div>');
    const X = NN_X.concat([NN_EXTRA]), L = NN_LAB.concat([1]), Y = L.map(l => (l === 0 ? [1, 0] : [0, 1]));
    const cache = new Map();
    let lam = 0;
    const draw2 = () => {
      if (!cache.has(lam)) {
        const s = NN.train([2, 6, 6, 2], 2, X, Y, 3000, 3000, 0.05, lam), p = s[s.length - 1].p;
        cache.set(lam, { p, data: NN.costGrad(p, X, Y, 0).C, w: Math.sqrt(p.W.flat(2).reduce((u, q) => u + q * q, 0)) });
      }
      const { p, data, w } = cache.get(lam);
      const pts = X.map((x, k) => { const F = NN.out(p, x); return [x[0], x[1], L[k], (F[0] > F[1]) === (L[k] === 0)]; });
      const ok = pts.filter(q => q[3]).length;
      out2.innerHTML = `<div class="split"><div>${NN_region(p, pts)}</div><div>
        <div class="readout"><span class="chip"><b>λ</b>${lam}</span><span class="chip"><b>datakost</b>${data.toExponential(2)}</span><span class="chip"><b>‖W‖ (alle gewichten)</b>${nl(w, 1)}</span><span class="chip ${ok === X.length ? 'good' : 'warn'}"><b>juist</b>${ok} / ${X.length}</span></div>
        <p class="caption">${lam === 0 ? 'Zonder strafterm groeien de gewichten tot de datakost praktisch nul is: het netwerk volgt elk trainingspunt, ook het extra kruisje in de hoek.' : ok === X.length ? 'De gewichten zijn kleiner; de datakost stijgt een beetje, maar alle punten zijn nog juist.' : 'De strafterm weegt nu zwaarder dan één punt: het netwerk geeft liever een punt op dan grote gewichten te gebruiken.'}</p></div></div>`;
    };
    ui.select(c2, 'λ', ['0', '0.001', '0.004', '0.007'].map(v => ({ v, t: v })), v => { lam = +v; draw2(); }, '0');
    draw2();
    ui.info(d2, 'De demo gebruikt de kost met factor ½ uit (10.13), dus de strafterm is (λ/2N)·Σ‖W‖². Dat schaalt λ, verder is het hetzelfde als (10.16). ‖W‖ is de wortel uit de som van de kwadraten van alle gewichten.');

    ui.quiz(root, { q: 'Een convolutielaag past 16 filters van \\(5\\times5\\) toe op een grijswaardenbeeld (1 kanaal). Hoeveel gewichten heeft die laag, zonder biases?',
      opts: ['\\(16\\)', '\\(400\\)', '\\(1200\\)'], correct: 1,
      why: 'Elke filter heeft \\(5\\cdot5\\cdot1=25\\) gewichten; 16 filters geven \\(16\\cdot25=400\\). Het aantal hangt niet af van de grootte van het beeld. Bij een RGB-beeld zou het \\(16\\cdot75=1200\\) zijn.' });
  },
});
