/* =====================================================================
   Hoofdstuk 7 · stap 1: Overfitting en generalisatiefout (§7.1–7.3)
   ===================================================================== */
lessons.push({
  id: 'h7-overfitting', title: 'Overfitting en generalisatiefout',
  lead: 'Een model dat de meetpunten perfect volgt, kan slecht zijn op een nieuw punt: het heeft de ruis nagebouwd. Je ziet dat niet aan de trainingsfout, wel aan de fout op data die je niet gebruikte.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Waar we staan</h2>
<p>In de vorige hoofdstukken kozen we zelf de deelruimte (veeltermen van graad \(n\), splines met gegeven knopen) en zochten daarin de beste benadering. Bij discrete data \((x_i,f_i)_{i=1}^N\) met gewichten \(w_i\) gebruiken we het scalair product</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i, \tag{7.1}$$
<p>zoeken we</p>
$$y_n=\sum_{k=0}^nc_k\,\varphi_k(x) \tag{7.2}$$
<p>en kiezen we de coëfficiënten die de <b>kostfunctie</b></p>
$$E(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.3}$$
<p>minimaliseren:</p>
$$c^*=\arg\min_cE(c). \tag{7.4}$$
<p>Dat geeft het normaalstelsel van hoofdstuk 6. Maar welke \(n\)? Dit hoofdstuk omzeilt die vraag met <b>regularisatie</b>. Eerst bekijken we wat er misloopt als \(n\) te groot is.</p></div>`);

    add(root, tex`<div class="prose"><h2>Het probleem van overfitting</h2>
<p>Neem aan dat \(f_i=f(x_i)+\eta_i\), met \(\eta_i\) normaal verdeeld met gemiddelde 0 en standaardafwijking \(\sigma\). Het voorbeeld van de cursus: \(f(x)=\sin(2\pi x)\) op \([0,1]\), \(N=11\) metingen in \(x_i=i/10\) (\(i=0,\dots,10\)), ruis \(\sigma=0.1\), en KK-veeltermen van graad 1, 3, 6 en 9.</p>
<ul><li>Bij <b>te lage graad</b> volgt de veelterm noch de data, noch de functie.</li>
<li>Bij <b>stijgende graad</b> sluit hij eerst steeds beter aan bij beide.</li>
<li>Bij de <b>hoogste graad</b> volgt hij de metingen zeer goed, maar de functie minder: <b>overfitting</b>.</li></ul>
<p>Bij \(n=N-1=10\) heb je evenveel coëfficiënten als punten en interpoleer je de ruis. Graad 3 en 6 zien er allebei behoorlijk uit, dus op zicht kan je moeilijk kiezen.</p></div>`);
    add(root, B('voorbeeld', ': overfitting op drie punten', tex`<p><b>Gegeven.</b> \((0,\,0.1)\), \((1,\,1.0)\), \((2,\,2.1)\); onderliggend ongeveer \(f(x)=x\); \(w_i=1\).</p>
<h4>1. KK-rechte</h4>
<p>\(\sum x=3\), \(\sum f=3.2\), \(\sum x^2=5\), \(\sum xf=5.2\). Het normaalstelsel \(3a+3b=3.2\), \(3a+5b=5.2\) geeft \(2b=2\), dus \(b=1\) en \(a=\tfrac{0.2}3=\tfrac1{15}\).</p>
<p>\(y_1=\tfrac1{15}+x\), residuen \(\tfrac1{30},-\tfrac1{15},\tfrac1{30}\), dus \(E_{\text{training}}=\tfrac1{900}+\tfrac4{900}+\tfrac1{900}=\tfrac1{150}\).</p>
<h4>2. Interpolerende parabool</h4>
<p>\(c_0=0.1\), \(c_1+c_2=0.9\), \(2c_1+4c_2=2.0\): \(c_2=0.1\), \(c_1=0.8\). Dus \(y_2=0.1+0.8x+0.1x^2\) met \(E_{\text{training}}=0\).</p>
<h4>3. Een nieuw punt</h4>
<p>In \(x=3\): \(y_1(3)=\tfrac{46}{15}\approx3.067\), dicht bij 3; \(y_2(3)=0.1+2.4+0.9=3.4\).</p>
<p><b>Besluit.</b> Lagere trainingsfout bij hogere graad, maar een slechtere voorspelling: overfitting.</p>`));

    add(root, tex`<div class="prose"><h2>Detecteren: de generalisatiefout</h2>
<p>Op zicht overfitting vaststellen gaat in het algemeen niet:</p>
<ul><li>je moet de onderliggende functie in veel meer punten kennen (en dan kan je die punten beter meenemen in de benadering);</li>
<li>in hogere dimensies kan je de benadering niet tekenen;</li>
<li>een computer kan niet "kijken", dus het valt niet te automatiseren.</li></ul>
<p>Denk aan foto's als vectoren \(x\in\mathbb R^D\) met \(D\) het aantal pixels, en een functie \(\mathbb R^D\to\mathbb R\) die de kans geeft dat er een kat op staat. Die kan je niet tekenen. We hebben dus een <b>getal</b> nodig dat zegt hoe goed de benadering is in punten die niet gebruikt zijn. Werkt ze daar goed, dan zeggen we dat ze goed <b>generaliseert</b>.</p>
<p>De data waarmee je de benadering opstelt heet de <b>trainingsdata</b>. Daarnaast neem je <b>testdata</b> \((\tilde x_i,\tilde f_i)_{i=1}^{\tilde N}\). De fout die KK minimaliseert is de <b>trainingsfout</b></p>
$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.5}$$
<p>de fout op de testdata is de <b>generalisatiefout</b></p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2. \tag{7.6}$$
<ul><li>Bij stijgende graad <b>daalt</b> \(E_{\text{training}}\) monotoon: de deelruimtes zijn genest, dus de beste benadering kan enkel beter worden.</li>
<li>\(E_{\text{test}}\) daalt eerst en begint dan weer te <b>stijgen</b>.</li></ul>
<p>Het ligt voor de hand de graad te nemen waarbij \(E_{\text{test}}\) minimaal is. In het voorbeeld van de cursus (met \(\tilde N=11\) willekeurige testpunten) stijgt de testfout vanaf graad 6.</p></div>`);
    add(root, B('voorbeeld', ': trainings- en testfout bij stijgende graad', tex`<p><b>Gegeven.</b> Training \((0,0)\), \((1,1)\), \((2,1)\); test \((3,2)\); \(w_i=\tilde w_i=1\).</p>
<h4>1. Graad 0</h4>
<p>\(y=\tfrac23\) (het gemiddelde). \(E_{\text{training}}=\tfrac49+\tfrac19+\tfrac19=\tfrac23\), \(E_{\text{test}}=(2-\tfrac23)^2=\tfrac{16}9\).</p>
<h4>2. Graad 1</h4>
<p>\(\sum x=3\), \(\sum f=2\), \(\sum x^2=5\), \(\sum xf=3\): \(3a+3b=2\), \(3a+5b=3\) geeft \(b=\tfrac12\), \(a=\tfrac16\). Residuen \(-\tfrac16,\tfrac13,-\tfrac16\), dus \(E_{\text{training}}=\tfrac16\). \(y(3)=\tfrac53\), \(E_{\text{test}}=\tfrac19\).</p>
<h4>3. Graad 2</h4>
<p>Interpolatie: \(y=\tfrac32x-\tfrac12x^2\), \(E_{\text{training}}=0\), \(y(3)=\tfrac92-\tfrac92=0\), \(E_{\text{test}}=4\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th>graad</th><th>model</th><th>\(E_{\text{training}}\)</th><th>\(E_{\text{test}}\)</th></tr></thead><tbody>
<tr><td>0</td><td>\(\tfrac23\)</td><td>\(\tfrac23\)</td><td>\(\tfrac{16}9\)</td></tr>
<tr><td>1</td><td>\(\tfrac16+\tfrac12x\)</td><td>\(\tfrac16\)</td><td>\(\tfrac19\)</td></tr>
<tr><td>2</td><td>\(\tfrac32x-\tfrac12x^2\)</td><td>\(0\)</td><td>\(4\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> \(E_{\text{training}}\) daalt monotoon; \(E_{\text{test}}\) is minimaal bij graad 1.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, trainings- en testfout bij stijgende graad</h2>
<p><b>De vraag.</b> Neem de data van de cursus, \(\sin(2\pi x)\) in 11 equidistante punten met ruis \(\sigma=0.1\). Welke graad heeft de kleinste testfout? En wijst leave-one-out, dat geen extra data gebruikt, dezelfde graad aan?</p>
<p><b>Wat je ziet.</b> Boven de trainingspunten (oranje), 100 nieuwe testpunten (grijs) en de kleinste-kwadratenveelterm \(y_n\). Onder de gemiddelde kwadratische fout per graad, op de training (blauw), op de test (rood) en met leave-one-out (groen, gestreept). De stippellijn is \(\sigma^2\).</p>
<p><b>Probeer dit.</b> Schuif de graad naar het minimum van de rode curve. Verander daarna de ruisrealisatie en kijk of de beste graad verspringt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const sig = 0.1, xx = linspace(0, 1, 301), cache = {};
      let n = 1, seed = 3;
      const errors = s => {
        if (cache[s]) return cache[s];
        const D = sinData(sig, s), err = [], loo = [];
        for (let m = 0; m <= 10; m++) {
          const y = evalC(ridge(design(D.xs, m, 'leg'), D.fs, 0), 'leg');
          err.push([mse(y, D.xs, D.fs), mse(y, D.xt, D.ft)]);
          if (m <= 9) {
            let q = 0;
            for (let j = 0; j < 11; j++) {
              const xs = D.xs.filter((_, i) => i !== j), fs = D.fs.filter((_, i) => i !== j);
              q += (D.fs[j] - evalC(ridge(design(xs, m, 'leg'), fs, 0), 'leg')(D.xs[j])) ** 2;
            }
            loo.push(q / 11);
          }
        }
        const best = err.reduce((b, e, k) => (e[1] < err[b][1] ? k : b), 0), bestL = loo.reduce((b, e, k) => (e < loo[b] ? k : b), 0);
        return (cache[s] = { D, err, loo, best, bestL });
      };
      const draw = () => {
        const { D, err, loo, best, bestL } = errors(seed), ok = n === best, cl = v => Math.min(Math.max(v, 2e-4), 50);
        const y = evalC(ridge(design(D.xs, n, 'leg'), D.fs, 0), 'leg');
        out.innerHTML = ui.plot({ x: [0, 1], y: [-1.6, 1.6], xlabel: 'x', height: 210, aria: 'data en benadering',
          series: [{ pts: xx.map(x => [x, truth(x)]), color: 'var(--ink)', dash: '4 3', label: 'sin(2πx)' },
            { pts: D.xt.map((x, i) => [x, D.ft[i]]), color: 'var(--muted)', marker: true, r: 1.6, noLine: true, label: 'testpunten' },
            { pts: D.xs.map((x, i) => [x, D.fs[i]]), color: 'var(--warm)', marker: true, r: 3.5, noLine: true, label: 'trainingspunten' },
            { pts: xx.map(x => [x, Math.max(-1.6, Math.min(1.6, y(x)))]), color: 'var(--accent)', width: 2.5, label: `y${SUB(n)}` }] })
          + ui.plot({ x: [0, 10], y: [2e-4, 50], ylog: true, xlabel: 'graad n', ylabel: 'gem. kwadr. fout', height: 190, aria: 'fouten per graad',
            series: [{ pts: err.map((e, k) => [k, cl(e[0])]), color: 'var(--accent)', marker: true, r: 3, label: 'training' },
              { pts: err.map((e, k) => [k, cl(e[1])]), color: 'var(--hot)', marker: true, r: 3, label: 'test' },
              { pts: loo.map((e, k) => [k, cl(e)]), color: 'var(--ok)', dash: '4 3', marker: true, r: 2.5, label: 'leave-one-out' },
              { pts: [[0, sig * sig], [10, sig * sig]], color: 'var(--muted)', dash: '2 4', label: 'σ²' },
              { pts: [[n, 2e-4], [n, 50]], color: 'var(--muted)', dash: '2 4' }] })
          + DEMO.note(ok
            ? `Gevonden. Graad ${n} heeft de kleinste testfout, ${fmt(err[n][1], 2, 'exp')}. Leave-one-out kiest graad ${bestL}${bestL === best ? ', dezelfde' : ''}.`
            : `Graad ${n} heeft trainingsfout ${fmt(err[n][0], 2, 'exp')} en testfout ${fmt(err[n][1], 2, 'exp')}.${n === 10 ? ' Je interpoleert de 11 punten.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'graad n', min: 0, max: 10, step: 1, value: 1 }, v => { n = v; draw(); });
      ui.slider(c, { label: 'ruisrealisatie', min: 1, max: 20, step: 1, value: 3 }, v => { seed = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, errors(seed).best));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De trainingsfout daalt altijd en wordt nul bij graad 10, want dan interpoleer je. De testfout daalt sterk tot graad 3 en blijft dan een tijd vlak, net boven \(\sigma^2\). Lager kan ze niet, want ook de echte functie maakt die fout op ruizige testpunten. Bij graad 9 en 10 stijgt ze weer. Dat is overfitting. Welke graad precies de kleinste testfout heeft, hangt af van de ruis. Meestal is het graad 5 of 6. Leave-one-out kiest meestal graad 3. Dat is voorzichtiger, maar de testfout is daar bijna even klein. En leave-one-out waarschuwt heel duidelijk voor de hoge graden.</p></div>`);
    add(root, B('voorbeeld', ': leave-one-out op drie punten', tex`<p><b>Gegeven.</b> Training \((0,0)\), \((1,1)\), \((2,1)\); kandidaten constant en lineair. Laat telkens één punt weg, fit op de andere twee en meet de fout in het weggelaten punt.</p>
<h4>1. Constant</h4>
<p>Zonder \((0,0)\): \(\hat c=1\), fout 1. Zonder \((1,1)\): \(\hat c=\tfrac12\), fout \(\tfrac12\). Zonder \((2,1)\): \(\hat c=\tfrac12\), fout \(\tfrac12\). Score \(1+\tfrac14+\tfrac14=\tfrac32\).</p>
<h4>2. Lineair</h4>
<p>Zonder \((0,0)\): \(y=1\), fout 1. Zonder \((1,1)\): \(y=\tfrac12x\), fout \(\tfrac12\). Zonder \((2,1)\): \(y=x\), \(y(2)=2\), fout 1. Score \(1+\tfrac14+1=\tfrac94\).</p>
<p><b>Besluit.</b> \(\tfrac94>\tfrac32\): leave-one-out verkiest hier de constante. Let op: de test met \((3,2)\) hierboven verkoos de rechte. Met zo weinig punten hangt het oordeel sterk af van welke punten je test.</p>`));
    add(root, B('opmerking', ' 7.1: bias-variance trade-off', tex`<p>De trainingsfout is deterministisch: het verschil tussen model en meting in de meetpunten. Ze heet daarom soms een vertekening (<i>bias</i>). De generalisatiefout hangt af van willekeurig gekozen testpunten en is dus een toevalsvariabele, een steekproef uit een verdeling van mogelijke fouten. Bij overfitting schommelt de fout hevig van punt tot punt; \(E_{\text{test}}\) meet dan de variantie. Daarom heet de keuze van de graad in machine learning de <b>bias-variance trade-off</b>.</p>`));
    add(root, B('opmerking', ' 7.2: alternatieven voor validatie', tex`<p>Veel testdata maken (of een deel van de data niet gebruiken voor training) voelt als verspilling. Een alternatief is <b>leave-one-out-kruisvalidatie</b>: stel \(N\) benaderingen op, telkens zonder één punt, en meet hoe goed ze dat weggelaten punt voorspellen. De details vallen buiten de cursus.</p>`));
    ui.quiz(root, { q: 'Je verhoogt de graad van een KK-veelterm van 4 naar 5 (zelfde data). Wat weet je zeker?',
      opts: ['De testfout daalt', 'De trainingsfout stijgt niet', 'Beide fouten dalen', 'De trainingsfout wordt nul'], correct: 1,
      why: 'De veeltermen van graad 4 zitten in die van graad 5, dus de beste benadering van graad 5 is minstens even goed op de trainingsdata. Over de testfout weet je niets zonder te meten.' });
  },
  kern: [
    tex`Overfitting: \(E_{\text{training}}\) klein, maar slecht op nieuwe punten. De benadering heeft de ruis nagebouwd.`,
    tex`\(E_{\text{training}}\) (7.5) daalt monotoon met de graad; \(E_{\text{test}}\) (7.6) daalt en stijgt dan weer.`,
    tex`Kies het model met de kleinste generalisatiefout; leave-one-out schat die zonder extra data.`,
    tex`Bij \(n=N-1\) interpoleer je de data: \(E_{\text{training}}=0\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Training \((0,1)\), \((1,0)\), \((2,1)\), test \((3,2)\). Bereken \(E_{\text{training}}\) en \(E_{\text{test}}\) voor graad 0 en graad 2.</p>`,
      a: tex`<p>Graad 0: \(y=\tfrac23\), \(E_{\text{training}}=\tfrac19+\tfrac49+\tfrac19=\tfrac23\), \(E_{\text{test}}=(\tfrac43)^2=\tfrac{16}9\). Graad 2: interpolatie \(y=1-2x+x^2=(x-1)^2\), \(E_{\text{training}}=0\), \(y(3)=4\), \(E_{\text{test}}=4\).</p>` },
    { t: 'reken', q: tex`<p>Bereken de leave-one-out-score van het constante model op \((0,1)\), \((1,0)\), \((2,1)\).</p>`,
      a: tex`<p>Zonder \((0,1)\): \(\hat c=\tfrac12\), fout \(\tfrac12\). Zonder \((1,0)\): \(\hat c=1\), fout 1. Zonder \((2,1)\): \(\hat c=\tfrac12\), fout \(\tfrac12\). Score \(\tfrac14+1+\tfrac14=\tfrac32\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom kan de testfout in de demo niet onder \(\sigma^2\) zakken, zelfs met een perfect model?</p>`,
      a: tex`<p>De testwaarden zijn \(\tilde f_i=f(\tilde x_i)+\eta_i\). Zelfs \(y=f\) maakt de fout \(\eta_i\), met verwachte kwadraat \(\sigma^2\). Een model kan de toekomstige ruis niet voorspellen.</p>` },
    { t: 'examen', q: tex`<p>Leg uit wat overfitting is, waarom je het niet altijd visueel kan vaststellen, en hoe je het wel kan detecteren.</p>`,
      a: tex`<p>Overfitting: de benadering volgt de meetpunten (met hun ruis) te goed en is daardoor een slechte benadering van de onderliggende functie. Visueel lukt niet altijd: je moet de functie in veel extra punten kennen, je kan in hoge dimensie niet tekenen, en het valt niet te automatiseren. Detecteren: bereken de generalisatiefout (7.6) op testdata die niet voor training gebruikt is (of via leave-one-out); waar die weer begint te stijgen terwijl de trainingsfout blijft dalen, begint overfitting.</p>` },
  ],
});
