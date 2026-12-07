/* =====================================================================
   Hoofdstuk 7 · stap 2: Regularisatie en Tikhonov / ridge (§7.4–7.5)
   ===================================================================== */
lessons.push({
  id: 'h7-ridge', title: 'Regularisatie en ridge regression',
  lead: 'In plaats van de graad te kiezen, neem je een rijk model en straf je grote coëfficiënten. Met de kwadratische straf verandert het normaalstelsel maar op één plaats: er komt λ bij op de diagonaal.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het principe</h2>
<p>Een model met meer vrijheidsgraden kan een kleiner model voorstellen door de hoogste coëfficiënten op nul te zetten. Dat lost niets op, want je moet nog altijd kiezen welke termen je behoudt. Maar het geeft een idee: zoek een <b>evenwicht</b> tussen de beste benadering en kleine coëfficiënten. Met</p>
$$y_n(x)=\sum_{k=0}^nc_k\,\varphi_k(x) \tag{7.7}$$
<p>definiëren we de <b>geregulariseerde kostfunctie</b></p>
$$\begin{aligned}E_{\text{reg}}(c)&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda F(c)\\&=\|D(Ac-f)\|^2+\lambda F(c).\end{aligned} \tag{7.8}$$
<p>Hier is \(A\) de matrix met \(a_{ik}=\varphi_k(x_i)\) en \(D=\operatorname{diag}(\sqrt{w_i})\), zoals in hoofdstuk 6. Drie vaststellingen:</p>
<ul><li>De <b>hyperparameter</b> \(\lambda\ge0\) moet nog gekozen worden. Bij \(\lambda=0\) heb je de gewone KK-benadering; bij \(\lambda\to\infty\) gaat \(c\to0\). Elke \(\lambda>0\) krimpt de coëfficiënten. Een goede \(\lambda\) ligt daartussen; je vindt ze door de generalisatiefout te vergelijken voor verschillende \(\lambda\).</li>
<li>Voor de straf \(F\) zijn er twee klassieke keuzes:
$$F(c)=\|c\|_2^2=\sum_{k=0}^nc_k^2, \tag{7.9}$$
de (vereenvoudigde) <b>Tikhonov</b>- of <b>ridge</b>-regularisatie, en
$$F(c)=\|c\|_1=\sum_{k=0}^n|c_k|, \tag{7.10}$$
<b>LASSO</b> (least absolute shrinkage and selection operator).</li>
<li>Zonder regularisatie hangt de beste benadering niet af van de gekozen basis (enkel de numerieke nauwkeurigheid). <b>Met</b> regularisatie wel: dezelfde veelterm heeft in een andere basis andere coëfficiënten en dus een andere \(F(c)\).</li></ul></div>`);
    add(root, B('voorbeeld', ': de limieten voor één coëfficiënt', tex`<p><b>Gegeven.</b> Minimaliseer \((c-3)^2+\lambda c^2\).</p>
<h4>1. Stationair punt</h4>
<p>\(2(c-3)+2\lambda c=0\), dus \(c^*(\lambda)=\dfrac{3}{1+\lambda}\).</p>
<h4>2. Limieten</h4>
<p>\(\lambda\to0\): \(c^*\to3\), de gewone KK-oplossing. \(\lambda\to\infty\): \(c^*\to0\). Voor \(\lambda=2\) is \(c^*=1\).</p>
<p><b>Besluit.</b> Elke \(\lambda>0\) krimpt \(|c|\) strikt; een extreme \(\lambda\) dwingt het nulmodel.</p>`));

    add(root, tex`<div class="prose"><h2>Tikhonov- of \(L_2\)-regularisatie</h2>
<p>Met de kwadratische straf is de kostfunctie</p>
$$E_{\text{reg}}(c)=\|D(Ac-f)\|^2+\lambda\|c\|^2. \tag{7.11}$$
<p>Met \(W=D^2\) werk je dat uit tot</p>
$$\begin{aligned}E_{\text{reg}}(c)&=(Ac-f)^TW(Ac-f)+\lambda c^Tc\\&=c^T(A^TWA+\lambda I)c-2f^TWAc+f^TWf,\end{aligned} \tag{7.12}$$
<p>want \(f^TWAc=(f,Ac)=(Ac,f)=c^TA^TWf\) is een getal. In het minimum is</p>
$$\nabla_cE_{\text{reg}}(c^*)=0. \tag{7.13}$$</div>`);
    add(root, P(tex`<p>Voor een symmetrische \(M\) is \(\nabla_c(c^TMc)=2c^TM\) (productregel: \(c\) staat er twee keer in), en \(\nabla_c(f^TWAc)=f^TWA\). Met \(M=A^TWA+\lambda I\):</p>
$$\nabla_cE_{\text{reg}}(c)=2c^T(A^TWA+\lambda I)-2f^TWA.$$
<p>Gelijkstellen aan nul en transponeren geeft (7.14). Omdat \(A^TWA\) positief semidefiniet is, is \(A^TWA+\lambda I\) voor \(\lambda>0\) positief definiet: het stationair punt is het unieke minimum, en het stelsel is altijd oplosbaar.</p>`));
    add(root, tex`<div class="prose"><p>De optimaliteitsvoorwaarde is een lineair stelsel:</p>
$$(A^TWA+\lambda I)\,c^*=A^TWf. \tag{7.14}$$
<p>Vergeleken met het normaalstelsel (6.10) is er maar één ding veranderd: \(\lambda\) op de diagonaal. Alle technieken voor het normaalstelsel blijven bruikbaar. Bovendien worden de eigenwaarden van \(A^TWA\) opgeschoven met \(\lambda\), zodat het conditiegetal daalt van \(\lambda_{\max}/\lambda_{\min}\) naar \((\lambda_{\max}+\lambda)/(\lambda_{\min}+\lambda)\).</p></div>`);
    add(root, B('voorbeeld', ': ridge met orthogonale kolommen', tex`<p><b>Gegeven.</b> \(A\) met kolommen \((1,1,0)^T\) en \((0,0,1)^T\), \(f=(1,2,3)^T\), \(W=I\).</p>
<h4>1. Normaalstelsel</h4>
<p>\(A^TA=\operatorname{diag}(2,1)\), \(A^Tf=(3,3)^T\).</p>
<h4>2. λ = 0</h4>
<p>\(2c_1=3\), \(c_2=3\): \(c^*=(\tfrac32,3)^T\). Het residu \((-\tfrac12,\tfrac12,0)^T\) staat loodrecht op beide kolommen.</p>
<h4>3. λ = 1</h4>
<p>\(A^TA+I=\operatorname{diag}(3,2)\): \(c^*=(1,\tfrac32)^T\).</p>
<p><b>Besluit.</b> Bij orthogonale kolommen krimpt elke coëfficiënt apart: \(\tfrac32\to\tfrac{3}{2+1}=1\) en \(3\to\tfrac{3}{1+1}=\tfrac32\). Geen van beide wordt nul.</p>`));
    add(root, B('voorbeeld', ': ridge voor een constante', tex`<p><b>Gegeven.</b> \(A=(1,1,1)^T\), \(f=(1,2,3)^T\), \(W=I\).</p>
<p>Zonder regularisatie: \(3c^*=6\), \(c^*=2\) (het gemiddelde). Met ridge: \((3+\lambda)c^*=6\), dus \(c^*=\dfrac6{3+\lambda}\lt2\) voor \(\lambda>0\).</p>
<p><b>Besluit.</b> De coëfficiënt krimpt naar nul toe, maar wordt nooit nul.</p>`));
    add(root, B('voorbeeld', ': ridge met gekoppelde kolommen', tex`<p><b>Gegeven.</b> \(A\) met rijen \((1,0)\), \((0,1)\), \((1,1)\), \(f=(2,0,2)^T\), \(W=I\).</p>
<h4>1. Normaalstelsel</h4>
<p>\(A^TA\) heeft rijen \((2,1)\) en \((1,2)\); \(A^Tf=(4,2)^T\).</p>
<h4>2. λ = 0</h4>
<p>\(2c_1+c_2=4\), \(c_1+2c_2=2\): \(c^*=(2,0)^T\).</p>
<h4>3. λ = 1</h4>
<p>\(3c_1+c_2=4\), \(c_1+3c_2=2\): \(c^*=(\tfrac54,\tfrac14)^T\). Controle: \(3\cdot\tfrac54+\tfrac14=4\) en \(\tfrac54+\tfrac34=2\). ✓</p>
<p><b>Besluit.</b> \(c_1\) krimpt, maar \(c_2\) wordt van 0 naar \(\tfrac14\) <b>geduwd</b>, door de koppeling in \(A^TA\). Ridge krimpt niet componentgewijs zodra de kolommen niet orthogonaal zijn.</p>`));

    add(root, B('opmerking', ' 7.3: algemene Tikhonovregularisatie', tex`<p>Ridge geeft alle coëfficiënten hetzelfde gewicht. Wil je ze verschillend straffen, dan neem je</p>
$$E_{\text{reg,Tikh}}=\|D(Ac-f)\|^2+\|\Gamma c\|_2^2 \tag{7.15}$$
<p>met \(\Gamma\) een diagonaalmatrix met gewichten \(\Gamma_k\). Het normaalstelsel wordt \((A^TWA+\Gamma^T\Gamma)c=A^TWf\). Het nadeel: in plaats van één \(\lambda\) moet je nu een hele diagonaal kiezen. Strikt genomen is dit de echte Tikhonovregularisatie en heet de versie met één \(\lambda\) ridge regression, maar de termen worden door elkaar gebruikt.</p>
<p>Een veelgebruikte keuze is \(\Gamma_0=0\): de constante term niet straffen, zodat een verschuiving van alle \(f_i\) gewoon de benadering verschuift.</p>`));
    add(root, B('voorbeeld', ': diagonale Γ', tex`<p><b>Gegeven.</b> Dezelfde \(A\) en \(f\) als bij de gekoppelde kolommen, met \(\Gamma=\operatorname{diag}(0,2)\).</p>
<h4>1. Stelsel</h4>
<p>\(A^TA+\Gamma^T\Gamma\) heeft rijen \((2,1)\) en \((1,6)\): \(2c_1+c_2=4\), \(c_1+6c_2=2\).</p>
<h4>2. Oplossen</h4>
<p>\(c_2=4-2c_1\) invullen: \(c_1+24-12c_1=2\), dus \(c_1=2\), \(c_2=0\).</p>
<p><b>Besluit.</b> Enkel \(c_2\) wordt gestraft, en die was al 0: de oplossing blijft \((2,0)^T\). Vergelijk met ridge \(\lambda=1\), dat ook \(c_1\) kromp en \(c_2\) weg van 0 duwde.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, λ kiezen met de testfout</h2>
<p><b>De vraag.</b> Neem dezelfde data, \(\sin(2\pi x)\) in 11 punten met \(\sigma=0.1\), en een veelterm van graad 10. Zonder regularisatie interpoleer je de ruis. Welke \(\lambda\) geeft met ridge de kleinste testfout?</p>
<p><b>Wat je ziet.</b> Boven de trainingspunten, de benadering zonder regularisatie (grijs) en de ridge-benadering (blauw). Links onder de trainings- en testfout als functie van \(\log_{10}\lambda\). Rechts onder de grootte van de coëfficiënten, zonder regularisatie (grijs) en met ridge (blauw).</p>
<p><b>Probeer dit.</b> Schuif \(\lambda\) naar het minimum van de rode curve. Kies daarna de monomen als basis en zoek opnieuw. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const n = 10, D = sinData(0.1, 3), xx = linspace(0, 1, 301), grid = linspace(-12, 2, 57), cache = {};
      let lg = -6, basis = 'leg';
      const curveOf = b => {
        if (cache[b]) return cache[b];
        const A = design(D.xs, n, b), curve = grid.map(g => { const y = evalC(ridge(A, D.fs, 10 ** g), b); return [g, mse(y, D.xs, D.fs), mse(y, D.xt, D.ft)]; });
        return (cache[b] = { A, curve, best: curve.reduce((p, q) => (q[2] < p[2] ? q : p)), c0: ridge(A, D.fs, 0) });
      };
      const draw = () => {
        const { A, curve, best, c0 } = curveOf(basis), cc = ridge(A, D.fs, 10 ** lg), y = evalC(cc, basis), y0 = evalC(c0, basis);
        const ev = mse(y, D.xt, D.ft), ok = ev <= 1.1 * best[2], cl = v => Math.min(Math.max(v, 1e-5), 3), cp = v => Math.max(-1.6, Math.min(1.6, v));
        out.innerHTML = ui.plot({ x: [0, 1], y: [-1.6, 1.6], xlabel: 'x', height: 200, aria: 'data en ridge-benadering',
          series: [{ pts: xx.map(x => [x, truth(x)]), color: 'var(--ink)', dash: '4 3', label: 'sin(2πx)' },
            { pts: D.xs.map((x, i) => [x, D.fs[i]]), color: 'var(--warm)', marker: true, r: 3.5, noLine: true, label: 'training' },
            { pts: xx.map(x => [x, cp(y0(x))]), color: 'var(--muted)', width: 1.2, label: 'λ = 0' },
            { pts: xx.map(x => [x, cp(y(x))]), color: 'var(--accent)', width: 2.5, label: 'ridge' }] })
          + `<div class="split">` + ui.plot({ x: [-12, 2], y: [1e-5, 3], ylog: true, xlabel: 'log₁₀ λ', ylabel: 'gem. kwadr. fout', height: 180, aria: 'fouten als functie van lambda',
            series: [{ pts: curve.map(e => [e[0], cl(e[1])]), color: 'var(--accent)', label: 'training' }, { pts: curve.map(e => [e[0], cl(e[2])]), color: 'var(--hot)', label: 'test' },
              { pts: [[lg, 1e-5], [lg, 3]], color: 'var(--muted)', dash: '2 4' }] })
          + ui.plot({ x: [0, n], y: [1e-4, 1e7], ylog: true, xlabel: 'k', ylabel: '|cₖ|', height: 180, aria: 'grootte van de coëfficiënten',
            series: [{ pts: c0.map((v, k) => [k, Math.max(Math.abs(v), 1e-4)]), color: 'var(--muted)', marker: true, r: 2.5, dash: '2 3', label: 'λ = 0' },
              { pts: cc.map((v, k) => [k, Math.max(Math.abs(v), 1e-4)]), color: 'var(--accent)', marker: true, r: 3, label: 'ridge' }] }) + `</div>`
          + DEMO.note(ok
            ? `Gevonden. In de ${basis === 'leg' ? 'Legendre-basis' : 'monomiale basis'} geeft log₁₀ λ = ${nl(lg, 2).replace('-', '−')} de testfout ${fmt(ev, 2, 'exp')}, tegen ${fmt(curve[0][2], 2, 'exp')} zonder regularisatie.`
            : `Bij log₁₀ λ = ${nl(lg, 2).replace('-', '−')} is de testfout ${fmt(ev, 2, 'exp')} en ‖c‖₂ = ${fmt(Math.hypot(...cc), 3)}.${lg > 0 ? ' Alles krimpt naar nul, dat is underfitting.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'log₁₀ λ', min: -12, max: 2, step: 0.25, value: -6, fmt: v => nl(v, 2) }, v => { lg = v; draw(); });
      ui.select(c, 'basis', [{ v: 'leg', t: 'Legendre' }, { v: 'mono', t: 'monomen' }], v => { basis = v; draw(); }, 'leg');
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, curveOf(basis).best[0]));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> In de Legendre-basis ligt het minimum rond \(\lambda=10^{-0.75}\approx0.18\). De testfout zakt dan van ongeveer \(0.9\) naar \(0.02\). Links gaat de testfout omhoog door overfitting, rechts door underfitting, want dan krimpt alles naar nul. In de monomiale basis ligt de testfout laag voor \(\lambda\) tussen ongeveer \(10^{-10}\) en \(10^{-4}\), heel andere waarden. Zonder regularisatie zijn de monomiale coëfficiënten enorm, en dezelfde straf \(\|c\|^2\) werkt er dus anders. Met regularisatie hangt het resultaat af van de basis.</p></div>`);
    ui.quiz(root, { q: 'Wat gebeurt er met het conditiegetal van het stelsel (7.14) als λ groter wordt?',
      opts: ['Het stijgt', 'Het daalt', 'Het blijft gelijk'], correct: 1,
      why: 'De eigenwaarden van AᵀWA + λI zijn μᵢ + λ. Het quotiënt (μ_max + λ)/(μ_min + λ) daalt naar 1 als λ groeit. Regularisatie maakt het stelsel dus ook numeriek beter.' });
  },
  kern: [
    tex`\(E_{\text{reg}}=\|D(Ac-f)\|^2+\lambda F(c)\) (7.8): \(\lambda=0\) is gewone KK, \(\lambda\to\infty\) geeft \(c\to0\).`,
    tex`Ridge: \((A^TWA+\lambda I)c^*=A^TWf\) (7.14); enkel \(\lambda\) op de diagonaal erbij.`,
    tex`Ridge krimpt alle coëfficiënten, maar maakt er geen exact nul.`,
    tex`Met regularisatie hangt het resultaat af van de basis; kies \(\lambda\) met de generalisatiefout.`,
    tex`Tikhonov (7.15): \(\|\Gamma c\|^2\) met een gewicht per coëfficiënt.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Minimaliseer \((c-4)^2+\lambda c^2\). Voor welke \(\lambda\) is \(c^*=1\)?</p>`,
      a: tex`<p>\(c^*=\dfrac4{1+\lambda}=1\) geeft \(\lambda=3\).</p>` },
    { t: 'reken', q: tex`<p>\(A\) met rijen \((1,0)\), \((0,1)\), \((1,1)\), \(f=(1,1,0)^T\), \(W=I\). Bereken de ridge-oplossing voor \(\lambda=0\) en \(\lambda=1\).</p>`,
      a: tex`<p>\(A^Tf=(1,1)^T\). \(\lambda=0\): \(2c_1+c_2=1\), \(c_1+2c_2=1\), dus \(c=(\tfrac13,\tfrac13)\). \(\lambda=1\): \(3c_1+c_2=1\), \(c_1+3c_2=1\), dus \(c=(\tfrac14,\tfrac14)\).</p>` },
    { t: 'reken', q: tex`<p>Leid (7.14) af voor één coëfficiënt: \(A=a\in\mathbb R^N\) (één kolom), \(W=I\).</p>`,
      a: tex`<p>\(E=\|ac-f\|^2+\lambda c^2\), \(E'(c)=2a^T(ac-f)+2\lambda c=0\), dus \((a^Ta+\lambda)c=a^Tf\) en \(c^*=\dfrac{a^Tf}{\|a\|^2+\lambda}\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom hangt de ridge-oplossing af van de basis, terwijl de gewone KK-oplossing dat niet doet?</p>`,
      a: tex`<p>De KK-oplossing is de orthogonale projectie op de deelruimte: een meetkundig object, los van de basis. De straf \(\|c\|^2\) meet de coëfficiënten, en dezelfde veelterm heeft in een andere basis andere coëfficiënten. Een veelterm die in de Legendre-basis "klein" is, kan in de monomiale basis enorme coëfficiënten hebben, en wordt dan anders gestraft.</p>` },
    { t: 'examen', q: tex`<p>Stel de kostfunctie van ridge regression op, leid het lineair stelsel voor \(c^*\) af, en bespreek het effect van \(\lambda\).</p>`,
      a: tex`<p>\(E_{\text{reg}}=(Ac-f)^TW(Ac-f)\) \(+\lambda c^Tc\) \(=c^T(A^TWA+\lambda I)c\) \(-2f^TWAc+f^TWf\). Gradiënt nul: \(2(A^TWA+\lambda I)c-2A^TWf=0\), dus \((A^TWA+\lambda I)c^*=A^TWf\). \(\lambda=0\): gewone KK; \(\lambda\to\infty\): \(c\to0\); daartussen krimpen de coëfficiënten. Het stelsel is voor \(\lambda>0\) altijd positief definiet en beter geconditioneerd. Kies \(\lambda\) waar de testfout minimaal is.</p>` },
  ],
});
