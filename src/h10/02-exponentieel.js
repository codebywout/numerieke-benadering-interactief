/* =====================================================================
   Hoofdstuk 10 · stap 2: Exponentiëlen, de log-truc en variable projection
   (Voorbeeld 10.2, Opmerking 10.1, Opmerking 10.2)
   ===================================================================== */
lessons.push({
  id: 'h10-exponentieel', title: 'Exponentiële modellen en de log-truc',
  lead: 'Waarom je een exponentieel model niet zomaar lineair maakt met een logaritme, en hoe je de lineaire parameters wel mag wegwerken.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Neem één dalende exponentiële (Voorbeeld 10.2 met één stof):</p>
$$y(t)=a\,e^{-\lambda t}. \tag{10.4}$$
<p>Bij gekende \(\lambda\) is dit lineair in \(a\). Is \(\lambda\) onbekend, dan zit die in de exponent: niet-lineair. Iteratieve methodes (hoofdstuk 11, zoals Gauss–Newton) gebruiken de <b>Jacobiaan</b> van de residu's \(r_i=y_i-a\,e^{-\lambda t_i}\):</p>
$$\frac{\partial r_i}{\partial a}=-e^{-\lambda t_i},\qquad \frac{\partial r_i}{\partial\lambda}=a\,t_i\,e^{-\lambda t_i}.$$</div>`);
    add(root, B('voorbeeld', ': Jacobiaan van een exponentieel residu', tex`<p><b>Gegeven.</b> Data \((t,y)=(0,2)\) en \((1,1)\), startwaarde \((a,\lambda)=(2,1)\).</p>
<h4>1. Voorspellingen en residu</h4>
<p>\(a\,e^{-\lambda t}\) geeft \(2e^0=2\) en \(2e^{-1}=2/e\approx0.736\). Residu: \(r=(2-2,\ 1-2/e)=(0,\ 0.264)\).</p>
<h4>2. De Jacobiaan</h4>
<p>Rij \(i\) is \(\big[-e^{-\lambda t_i}\ \ \ a\,t_i\,e^{-\lambda t_i}\big]\). Met \(t_1=0\) en \(t_2=1\):</p>
$$\begin{aligned}J_r&=\begin{bmatrix}-1&0\\-1/e&2/e\end{bmatrix}\\&\approx\begin{bmatrix}-1&0\\-0.368&0.736\end{bmatrix}.\end{aligned}$$
<h4>3. Wat valt op?</h4>
<p>In elke rij is de tweede kolom \(-a\,t_i\) maal de eerste. Liggen alle \(t_i\) dicht bij elkaar (bijvoorbeeld rond \(t=1\)), dan zijn de twee kolommen bijna evenwijdig: \(J_r\) is bijna singulier en de Gauss–Newton-stap van hoofdstuk 11 is slecht bepaald.</p>
<p><b>Besluit.</b> Zelfs bij één exponentiële is het probleem gevoelig voor de spreiding van de meettijden.</p>`));

    add(root, tex`<div class="prose"><h2>De verleiding: neem de logaritme</h2>
<p>Model (10.4) is equivalent met</p>
$$\log y=\log a-\lambda t, \tag{10.5}$$
<p>en dat is lineair in \(\log a\) en \(\lambda\). Het is verleidelijk om de data te transformeren naar \((t_i,\log y_i)\) en een gewoon lineair kleinste-kwadratenprobleem op te lossen. <b>Opmerking 10.1</b> waarschuwt: dat is meestal geen goed idee. Kleinste kwadraten veronderstelt iets over de meetfouten (even groot, onafhankelijk), en een niet-lineaire transformatie verandert die structuur. Na de logaritme wegen kleine \(y\)-waarden veel zwaarder door: een fout van \(0.1\) op \(y=0.5\) wordt na de log ongeveer \(0.2\), op \(y=4\) maar \(0.025\).</p></div>`);
    add(root, B('voorbeeld', ': log-fit versus echte kleinste kwadraten', tex`<p><b>Gegeven.</b> Data \((0,4)\), \((1,2)\), \((2,\tfrac12)\); model \(y=a\,e^{-\lambda t}\).</p>
<h4>1. Een eerste kandidaat</h4>
<p>De eerste twee punten liggen op \(4e^{-(\ln2)t}\). Met \(a=4\), \(\lambda=\ln2\) is de voorspelling \((4,2,1)\) en de kwadratensom \(0^2+0^2+(\tfrac12-1)^2=\tfrac14\).</p>
<h4>2. De log-fit</h4>
<p>Fit \(\log y=c-\lambda t\) (met \(c=\log a\)). De matrix heeft rijen \([1\ \ t_i]\), dus het normaalstelsel is</p>
$$\begin{aligned}\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}c\\-\lambda\end{bmatrix}&=\begin{bmatrix}\ln4+\ln2+\ln\frac12\\0+\ln2+2\ln\frac12\end{bmatrix}\\&=\begin{bmatrix}2\ln2\\-\ln2\end{bmatrix}.\end{aligned}$$
<p>Trek de eerste vergelijking af van de tweede: \(-2\lambda=-3\ln2\), dus \(\lambda=\tfrac32\ln2\approx1.040\). Dan \(c=\tfrac{13}{6}\ln2\) en \(a=2^{13/6}=4\cdot2^{1/6}\approx4.49\).</p>
<p>Voorspellingen \(\approx(4.49,\ 1.59,\ 0.56)\), kwadratensom \(0.49^2+0.41^2+0.06^2\approx0.41\). Slechter dan de eerste kandidaat!</p>
<h4>3. De echte kleinste-kwadratenoplossing</h4>
<p>Minimaliseer \(\sum_i(y_i-a\,e^{-\lambda t_i})^2\) rechtstreeks (zie de demo hieronder): \(\lambda\approx0.831\), \(a\approx4.05\), voorspellingen \((4.05,\ 1.77,\ 0.77)\) en kwadratensom \(\approx0.130\).</p>
<p><b>Besluit.</b> De log-fit minimaliseert iets anders: de fouten op \(\log y\). Het punt met de kleinste \(y\) trekt de log-fit naar zich toe (\(0.56\) ligt dicht bij \(0.5\)), ten koste van de andere punten.</p>`));

    // ---- demo: lambda kiezen, a weggewerkt ----
    const d = ui.demo(root, 'Experiment', 'Kies λ; de beste a volgt uit een lineair probleem',
      tex`Voor elke vaste \(\lambda\) is de beste \(a\) gelijk aan \(\sum_iy_ie^{-\lambda t_i}/\sum_ie^{-2\lambda t_i}\). Zo hou je één onbekende over: dat is variable projection.`);
    const t3 = [0, 1, 2], y3 = [4, 2, 0.5];
    const aOf = l => { const e = t3.map(t => Math.exp(-l * t)); return e.reduce((s, v, i) => s + v * y3[i], 0) / e.reduce((s, v) => s + v * v, 0); };
    const sse = (a, l) => t3.reduce((s, t, i) => s + (y3[i] - a * Math.exp(-l * t)) ** 2, 0);
    const curve = []; for (let l = 0.2; l <= 2.0001; l += 0.005) curve.push([l, sse(aOf(l), l)]);
    const lLog = 1.5 * Math.log(2), aLog = 4 * 2 ** (1 / 6);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let lam = 1.4;
    const draw = () => {
      const a = aOf(lam), S = sse(a, lam), mk = (A, L) => { const p = []; for (let t = 0; t <= 2.5; t += 0.02) p.push([t, A * Math.exp(-L * t)]); return p; };
      out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 2.5], y: [0, 5], xlabel: 't', ylabel: 'y', height: 230,
          series: [{ pts: mk(aLog, lLog), color: 'var(--muted)', dash: '5 4', label: 'log-fit' }, { pts: mk(a, lam), color: 'var(--warm)', label: 'jouw λ met beste a' }, { pts: t3.map((t, i) => [t, y3[i]]), noLine: true, marker: true, r: 5, label: 'data' }] })}</div>
        <div>${ui.plot({ x: [0.2, 2], y: [0, 1.6], xlabel: 'λ', ylabel: 'kwadratensom', height: 230,
          series: [{ pts: curve, label: 'kwadratensom na beste a' }, { pts: [[lLog, sse(aLog, lLog)]], noLine: true, marker: true, r: 5, color: 'var(--muted)', label: 'log-fit' }, { pts: [[lam, S]], noLine: true, marker: true, r: 6, color: 'var(--warm)', label: 'jouw λ' }] })}</div></div>
        <div class="readout"><span class="chip"><b>λ</b>${nl(lam, 3)}</span><span class="chip"><b>beste a</b>${nl(a, 3)}</span><span class="chip ${S < 0.14 ? 'good' : 'warn'}"><b>kwadratensom</b>${nl(S, 4)}</span><span class="chip"><b>log-fit</b>${nl(sse(aLog, lLog), 4)}</span></div>`;
    };
    ui.slider(c, { label: 'λ', min: 0.2, max: 2, step: 0.001, value: 1.4, fmt: v => v.toFixed(3) }, v => { lam = v; draw(); });
    draw();
    ui.info(d, 'De log-fit (grijs) ligt niet in het minimum van de kwadratensom. Het minimum ligt bij λ ≈ 0.831.');

    add(root, tex`<div class="prose"><h2>Lineaire parameters wegwerken: variable projection</h2>
<p>In de demo gebruikte je al een slimme truc. Veel modellen zijn <b>separabel</b>: \(y=\Phi(\omega)\,a\), met \(a\) lineaire coëfficiënten en \(\omega\) de niet-lineaire parameters (frequenties, vervalconstanten). Voor vaste \(\omega\) is de beste \(a\) de lineaire kleinste-kwadratenoplossing</p>
$$a(\omega)=\Phi(\omega)^+y,$$
<p>met \(\Phi^+\) de pseudo-inverse. Vul die in, en je moet enkel nog</p>
$$\omega\ \mapsto\ \big\|\,y-\Phi(\omega)\Phi(\omega)^+y\,\big\|$$
<p>minimaliseren. \(\Phi\Phi^+\) is de orthogonale projectie op de kolomruimte van \(\Phi(\omega)\), vandaar de naam <b>variable projection</b>. Het niet-lineaire zoekprobleem heeft nu enkel de dimensie van \(\omega\).</p></div>`);
    add(root, B('voorbeeld', ': de projectie voor één exponentiële', tex`<p>Bij \(y=a\,e^{-\lambda t}\) is \(\Phi(\lambda)\) één kolom \(\phi=[e^{-\lambda t_1}\ \cdots\ e^{-\lambda t_N}]^T\). Dan</p>
$$a(\lambda)=\phi^+y=\frac{\phi^Ty}{\phi^T\phi},$$
<p>en de kwadratensom die overblijft is</p>
$$\|y-\phi\,a(\lambda)\|^2=\|y\|^2-\frac{(\phi^Ty)^2}{\phi^T\phi}.$$
<p>Voor de data hierboven en \(\lambda=\ln2\): \(\phi=[1\ \ \tfrac12\ \ \tfrac14]^T\), \(\phi^Ty=4+1+\tfrac18=5.125\), \(\phi^T\phi=1+\tfrac14+\tfrac1{16}=1.3125\). Dus \(a=3.905\) en kwadratensom \(20.25-\frac{5.125^2}{1.3125}=0.238\): iets beter dan \(\tfrac14\) met \(a=4\), want \(a\) is nu optimaal gekozen bij deze \(\lambda\).</p>`));
    add(root, B('opmerking', '10.2', tex`<p><b>Principal component analysis</b> zit tussen lineair en niet-lineair in (zie hoofdstuk 12). Je zoekt een lineaire beste benadering in een hoogdimensionale deelruimte en houdt daarna enkel de termen met de grootste coëfficiënten. Die selectiestap is strikt genomen een niet-lineaire bewerking.</p>`));
    ui.quiz(root, { q: 'Waarom geeft de log-fit van \\(y=a\\,e^{-\\lambda t}\\) in het algemeen niet de kleinste-kwadratenoplossing?',
      opts: ['Omdat de logaritme van een negatief getal niet bestaat.', 'Omdat je dan de fouten op \\(\\log y\\) minimaliseert; kleine \\(y\\)-waarden wegen daardoor zwaarder.', 'Omdat het normaalstelsel van de log-fit singulier is.'], correct: 1,
      why: 'Een fout \\(\\Delta y\\) wordt na de logaritme ongeveer \\(\\Delta y/y\\). De log-fit minimaliseert dus relatieve fouten, de echte kleinste kwadraten absolute fouten.' });
  },
});
