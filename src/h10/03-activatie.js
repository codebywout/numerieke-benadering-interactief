/* =====================================================================
   Hoofdstuk 10 · stap 3: Activatiefuncties (§10.2)
   ===================================================================== */
lessons.push({
  id: 'h10-activatie', title: 'Neurale netwerken: activatiefuncties',
  lead: 'Een neuraal netwerk benadert data met herhaalde toepassing van één eenvoudige, niet-lineaire functie.',
  build(root) {
    add(root, tex`<div class="prose">
<p><b>Het probleem (Figuur 10.1).</b> Tien punten in het vlak hebben een label: vijf in categorie A (cirkels), vijf in categorie B (kruisjes). Denk aan twee biometrische meetwaarden per patiënt, met A = ziek. Kan je voor een <em>nieuw</em> punt voorspellen in welke categorie het valt? We zoeken dus een functie die elk punt van \(\mathbb{R}^2\) op A of B afbeeldt. Omdat de trainingsdata labels hebben, heet dit <b>gesuperviseerd leren</b>.</p>
<p>Een neuraal netwerk bouwt zo'n functie door herhaald een eenvoudige, (meestal) niet-lineaire functie toe te passen: de <b>activatiefunctie</b>.</p>
<h2>Gangbare activatiefuncties</h2></div>`);
    add(root, tex`<div class="scroll-x"><table class="data"><thead><tr><th>naam</th><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr></thead><tbody>
<tr><td>lineair</td><td>\(x\)</td><td>\(1\)</td></tr>
<tr><td>binaire stap (10.7)</td><td>\(0\) als \(x\lt0\), \(1\) als \(x\gt0\)</td><td>\(0\) (behalve in \(0\))</td></tr>
<tr><td>sigmoïde (10.8)</td><td>\(\dfrac{1}{1+e^{-x}}\)</td><td>\(f(x)\big(1-f(x)\big)\)</td></tr>
<tr><td>tangens hyperbolicus</td><td>\(\tanh x\)</td><td>\(1-\tanh^2x\)</td></tr>
<tr><td>boogtangens</td><td>\(\arctan x\)</td><td>\(\dfrac{1}{1+x^2}\)</td></tr>
<tr><td>ReLU</td><td>\(\max(0,x)\)</td><td>\(0\) als \(x\lt0\), \(1\) als \(x\gt0\)</td></tr></tbody></table></div>`);
    add(root, B('letop', '', tex`<p>De cursus schrijft de binaire stap met \(0\) voor \(x\le0\) en \(1\) voor \(x\ge0\). In \(x=0\) zijn die twee voorwaarden in tegenspraak; je moet daar één waarde kiezen (bijvoorbeeld \(1\)). Voor training is de binaire stap trouwens onbruikbaar: de afgeleide is overal nul, dus een gradiëntmethode krijgt geen informatie.</p>`));

    add(root, tex`<div class="prose"><h2>Plaats en helling aanpassen</h2>
<p>Met een lineaire transformatie van de invoer verschuif en vervorm je de activatiefunctie: je berekent \(f(ax+b)\), met \(a\) een <b>schaalfactor</b> (gewicht) en \(b\) een <b>verschuiving</b> (bias). De overgang van de sigmoïde ligt dan bij \(x=-b/a\), en een grotere \(|a|\) maakt de overgang steiler (Figuur 10.2).</p></div>`);
    const d = ui.demo(root, 'Experiment', 'f(ax + b) voor verschillende activatiefuncties');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const F = {
      sig: { t: 'sigmoïde', f: sigm, df: x => sigm(x) * (1 - sigm(x)), y: [-0.1, 1.1] },
      tanh: { t: 'tanh', f: Math.tanh, df: x => 1 - Math.tanh(x) ** 2, y: [-1.2, 1.2] },
      atan: { t: 'arctan', f: Math.atan, df: x => 1 / (1 + x * x), y: [-1.7, 1.7] },
      relu: { t: 'ReLU', f: x => Math.max(0, x), df: x => (x > 0 ? 1 : 0), y: [-0.3, 3] },
      step: { t: 'binaire stap', f: x => (x >= 0 ? 1 : 0), df: () => 0, y: [-0.1, 1.1] },
    };
    let fk = 'sig', A = 1, Bb = 0;
    const draw = () => {
      const o = F[fk], p = [], dp = [];
      for (let x = -6; x <= 6.0001; x += 0.02) { p.push([x, o.f(A * x + Bb)]); dp.push([x, A * o.df(A * x + Bb)]); }
      const ymax = Math.max(o.y[1], ...dp.map(q => q[1]).filter(Number.isFinite));
      out.innerHTML = ui.plot({ x: [-6, 6], y: [Math.min(o.y[0], 0), Math.min(ymax, 6)], xlabel: 'x', height: 250,
        series: [{ pts: p, label: `f(ax+b), ${o.t}` }, { pts: dp, color: 'var(--warm)', dash: '5 4', label: 'afgeleide naar x' }] })
        + `<div class="readout"><span class="chip"><b>a</b>${nl(A, 2)}</span><span class="chip"><b>b</b>${nl(Bb, 2)}</span>${fk === 'sig' || fk === 'tanh' || fk === 'atan' ? `<span class="chip"><b>midden bij x = −b/a</b>${Math.abs(A) > 1e-9 ? nl(-Bb / A, 2) : '—'}</span>` : ''}</div>`;
    };
    ui.select(c, 'f', Object.entries(F).map(([v, o]) => ({ v, t: o.t })), v => { fk = v; draw(); });
    ui.slider(c, { label: 'a', min: -4, max: 4, step: 0.1, value: 1, fmt: v => v.toFixed(1) }, v => { A = v; draw(); });
    ui.slider(c, { label: 'b', min: -5, max: 5, step: 0.1, value: 0, fmt: v => v.toFixed(1) }, v => { Bb = v; draw(); });
    draw();
    ui.info(d, 'De stippellijn is de afgeleide naar x, dus a·f′(ax+b). Bij de sigmoïde is die maximaal in het midden van de overgang en bijna nul ver ervan: de functie "verzadigt".');

    add(root, B('voorbeeld', ': de afgeleide van de sigmoïde', tex`<p><b>Gegeven.</b> \(f(x)=\dfrac{1}{1+e^{-x}}=(1+e^{-x})^{-1}\).</p>
<h4>1. Afleiden</h4>
$$\begin{aligned}f'(x)&=-(1+e^{-x})^{-2}\cdot(-e^{-x})\\&=\frac{e^{-x}}{(1+e^{-x})^2}.\end{aligned}$$
<h4>2. Herschrijven</h4>
<p>Splits de breuk: \(\dfrac{1}{1+e^{-x}}\cdot\dfrac{e^{-x}}{1+e^{-x}}\). De tweede factor is \(\dfrac{(1+e^{-x})-1}{1+e^{-x}}=1-f(x)\). Dus</p>
$$f'(x)=f(x)\big(1-f(x)\big) \tag{10.9}$$
<h4>3. Getallen</h4>
<p>\(f(0)=\tfrac12\) en \(f'(0)=\tfrac12\cdot\tfrac12=\tfrac14\): de maximale helling. Verder \(f(2)\approx0.881\), \(f'(2)\approx0.881\cdot0.119\approx0.105\), en \(f(-2)\approx0.119\).</p>
<p><b>Besluit.</b> Heb je \(f(x)\) al berekend (dat moet toch, voor de uitvoer), dan kost de afgeleide nog maar één vermenigvuldiging. Dat maakt training goedkoop. Voor grote \(|x|\) is \(f'\approx0\): de neuron verzadigt en leert dan traag.</p>`));
    add(root, B('voorbeeld', ': ReLU en de subgradiënt in nul', tex`<p><b>Gegeven.</b> \(\mathrm{ReLU}(x)=\max(0,x)\).</p>
<h4>Uitwerking</h4>
<p>De afgeleide is \(0\) voor \(x\lt0\) en \(1\) voor \(x\gt0\). In \(x=0\) heeft de functie een knik: daar bestaat de afgeleide niet. Elke waarde in \([0,1]\) is wel een <b>subgradiënt</b>: de rechte \(g\cdot x\) met \(0\le g\le1\) ligt overal onder of op de grafiek.</p>
<p>Een implementatie die in \(0\) de waarde \(0\) kiest, stuurt die neuron in die stap niet bij; de keuze \(1\) wel. Beide zijn correct.</p>
<p><b>Besluit.</b> ReLU is bijna overal differentieerbaar, en in het ene punt waar ze dat niet is, volstaat een subgradiënt. Ze verzadigt niet voor grote positieve \(x\), wat training vaak sneller maakt.</p>`));
    ui.quiz(root, { q: 'Waarom is de binaire stapfunctie ongeschikt om een netwerk met een gradiëntmethode te trainen?',
      opts: ['Omdat ze niet continu is in \\(0\\).', 'Omdat haar afgeleide overal (behalve in \\(0\\)) nul is, zodat de gradiënt geen informatie geeft.', 'Omdat ze enkel de waarden 0 en 1 aanneemt.'], correct: 1,
      why: 'Een gradiëntmethode past de parameters aan in de richting van de gradiënt. Is die overal nul, dan verandert er niets. De sigmoïde is een "gladde" versie van de stap, met een bruikbare afgeleide.' });
  },
});
