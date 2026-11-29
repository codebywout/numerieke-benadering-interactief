/* =====================================================================
   Hoofdstuk 11 · stap 5: Optimalisatie bij neurale netwerken (§11.5)
   ===================================================================== */
lessons.push({
  id: 'h11-stochastisch', title: 'Stochastische gradiënt',
  lead: 'Een neuraal netwerk train je met steilste afdaling op de kostfunctie. Omdat die kost een som over alle trainingspunten is, schat je de gradiënt goedkoop met één punt of een kleine mini-batch.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Training als optimalisatie</h2>
<p>Trainen (hoofdstuk 10) is de gewichten en biases kiezen die de kostfunctie minimaliseren. Zet ze allemaal in één vector \(c\in\mathbb R^n\) (in Figuur 10.3 is \(n=23\)) en schrijf de kost (10.14) als \(\mathrm{Kost}(c)\). Die speelt de rol van \(f(x)\). Bij diepe netwerken gebruikt men vooral steilste afdaling en varianten:</p>
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla\mathrm{Kost}(c^{(k)}), \tag{11.22}$$
<p>met een vaste, kleine stap \(\eta\), de <b>learning rate</b> (leersnelheid). De gradiënt berekent men efficiënt met <b>backpropagation</b>: een systematisch gebruik van de kettingregel, achterwaarts door het (gelineariseerde) netwerk.</p>
<p>De kost is een gemiddelde over de \(N\) trainingspunten. Met</p>
$$C_{x^{\{i\}}}=\bigl\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\bigr\|_2^2 \tag{11.23}$$
<p>is</p>
$$\nabla\mathrm{Kost}(c)=\frac1N\sum_{i=1}^N\nabla C_{x^{\{i\}}}(c). \tag{11.24}$$
<p>Bij veel parameters en veel trainingspunten is dat per iteratie zeer duur.</p></div>`);
    add(root, B('voorbeeld', ': de learning rate op f(t) = t²', tex`<p><b>Gegeven.</b> \(t\leftarrow t-\eta f'(t)=(1-2\eta)t\), start \(t=3\).</p>
<ul><li>\(\eta=\tfrac14\): factor \(\tfrac12\), \(t^{(k)}=3\cdot2^{-k}\to0\).</li>
<li>\(\eta=1\): factor \(-1\): \(3,-3,3,\dots\), oscillatie.</li>
<li>\(\eta=2\): factor \(-3\): divergentie.</li></ul>
<p><b>Besluit.</b> Convergentie als \(|1-2\eta|\lt1\), dus \(0\lt\eta\lt1\). Algemeen moet \(\eta\) klein zijn tegenover de kromming: \(\eta\lt2/\lambda_{\max}(\nabla^2f)\).</p>`));
    add(root, tex`<div class="prose"><h2>Stochastische gradiënt</h2>
<p>Vervang het gemiddelde (11.24) door de gradiënt in één willekeurig punt:</p>
<ol><li>kies een willekeurig \(i\in\{1,\dots,N\}\);</li>
<li>werk bij:
$$c^{(k+1)}=c^{(k)}-\eta\nabla C_{x^{\{i\}}}(c^{(k)}). \tag{11.25}$$</li></ol>
<p>Elke stap gebruikt één punt om de hele trainingsset te vertegenwoordigen. Na veel stappen heeft de methode veel punten gezien, en de hoop is dat de lage kost per stap het waard is. Let op: zelfs met een kleine \(\eta\) verlaagt (11.25) de totale kost niet gegarandeerd; er zit toeval in. Daarom spreekt men liever van <b>stochastische gradiënt</b> dan van stochastische steilste afdaling.</p>
<p>Hierboven is \(i\) gekozen <b>met teruglegging</b>. Zonder teruglegging doorloop je de punten in een willekeurige volgorde; \(N\) zulke stappen heten een <b>epoch</b>:</p>
<ol><li>permuteer \(\{1,\dots,N\}\) tot \(\{k_1,\dots,k_N\}\);</li>
<li>voor \(i=1,\dots,N\):
$$c^{(k+1)}=c^{(k)}-\eta\nabla C_{x^{\{k_i\}}}(c^{(k)}). \tag{11.26}$$</li></ol>
<p>Een compromis is een klein steekproefgemiddelde, een <b>mini-batch</b> van \(m\ll N\) indices \(k_1,\dots,k_m\):</p>
$$c^{(k+1)}=c^{(k)}-\eta\frac1m\sum_{i=1}^m\nabla C_{x^{\{k_i\}}}(c^{(k)}). \tag{11.27}$$
<p>Ook dat kan zonder teruglegging: splits de trainingsset (\(N=Km\)) willekeurig in \(K\) mini-batches en doorloop ze na elkaar. De grootte van de mini-batches en de vorm van randomisatie volgen vaak uit de rekenarchitectuur. Men laat ze, samen met \(\eta\), ook dynamisch variëren tijdens de training.</p></div>`);
    add(root, B('voorbeeld', ': mini-batch versus volle gradiënt', tex`<p><b>Gegeven.</b> \(C(c)=\tfrac12\bigl(C_1+C_2\bigr)\) met \(C_1=\tfrac12(c-1)^2\), \(C_2=\tfrac12(c-3)^2\). Volle gradiënt \(\nabla C=c-2\), optimum \(c^*=2\). Start \(c=0\), \(\eta=\tfrac12\).</p>
<h4>1. Volle gradiënt</h4>
<p>\(c\leftarrow0-\tfrac12(0-2)=1\), dan \(1.5\), \(1.75\), \(\dots\to2\): de fout halveert elke stap.</p>
<h4>2. Om beurt sample 1 en 2</h4>
<p>\(c\leftarrow0-\tfrac12(0-1)=0.5\), dan \(0.5-\tfrac12(0.5-3)=1.75\), dan \(1.75-\tfrac12(1.75-1)=1.375\), dan \(2.1875\), \(\dots\)</p>
<h4>3. Waar eindigt het?</h4>
<p>Na sample 1 geldt \(c_a=\tfrac12(c_b+1)\), na sample 2 \(c_b=\tfrac12(c_a+3)\). De vaste cyclus is \(c_a=\tfrac53\), \(c_b=\tfrac73\).</p>
<p><b>Besluit.</b> Met een vaste \(\eta\) blijft stochastische gradiënt rond het optimum schommelen (hier tussen \(\tfrac53\) en \(\tfrac73\)). Een dalende \(\eta\) of een grotere batch verkleint die schommeling.</p>`));

    const d = ui.demo(root, 'Stochastische gradiënt', 'Volle gradiënt, SGD en mini-batches',
      tex`Lineaire regressie \(y\approx c_0+c_1x\) op \(N=40\) punten, kost = gemiddelde kwadratische fout. Alle methoden krijgen evenveel <b>epochs</b> (één epoch = \(N\) gradiëntevaluaties van één punt). Links het pad in het \((c_0,c_1)\)-vlak, rechts de kost per epoch.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let eta = 0.1, mb = 4, E = 10, seed = 2;
    const N = 40, r0 = rng(21), xd = Array.from({ length: N }, () => 2 * r0() - 1), yd = xd.map(x => 0.5 + 1.5 * x + 0.3 * gauss(r0));
    const cost = (a, b) => xd.reduce((q, x, i) => q + (yd[i] - a - b * x) ** 2, 0) / N;
    const gradOn = (cc, idx) => { let g0 = 0, g1 = 0; idx.forEach(i => { const e = cc[0] + cc[1] * xd[i] - yd[i]; g0 += 2 * e; g1 += 2 * e * xd[i]; }); return [g0 / idx.length, g1 / idx.length]; };
    const sx = xd.reduce((a, b) => a + b, 0) / N, sy = yd.reduce((a, b) => a + b, 0) / N, sxx = xd.reduce((a, x) => a + (x - sx) ** 2, 0), sxy = xd.reduce((a, x, i) => a + (x - sx) * (yd[i] - sy), 0);
    const opt = [sy - sxy / sxx * sx, sxy / sxx], fopt = cost(...opt);
    const run = (kind) => {
      const r = rng(seed * 7 + kind.length), all = [...Array(N).keys()]; let cc = [-1.5, -1]; const path = [cc], curve = [[0, cost(...cc) - fopt]];
      for (let e = 1; e <= E; e++) {
        if (kind === 'gd') { cc = cc.map((v, j) => v - eta * gradOn(cc, all)[j]); path.push(cc); }
        else {
          const perm = all.slice(); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
          const bs = kind === 'sgd' ? 1 : mb;
          for (let s = 0; s < N; s += bs) { const idx = kind === 'sgd' ? [Math.floor(r() * N)] : perm.slice(s, s + bs); const g = gradOn(cc, idx); cc = [cc[0] - eta * g[0], cc[1] - eta * g[1]]; if (e <= 2 || s === 0) path.push(cc); }
        }
        curve.push([e, Math.max(cost(...cc) - fopt, 1e-10)]);
      }
      return { path, curve, cc };
    };
    const draw = () => {
      const R = { gd: run('gd'), sgd: run('sgd'), mb: run('mb') };
      out.innerHTML = `<div class="split"><div>${contourSVG({ f: cost, x: [-2.2, 2.6], yc: 0.5, levels: levelsFor(fopt, fopt + 8, 12), xl: 'c₀', yl: 'c₁', aria: 'paden in het parametervlak',
          paths: [{ pts: R.gd.path, color: 'var(--ink)', width: 2 }, { pts: R.sgd.path, color: 'var(--hot)', width: 1, marker: false }, { pts: R.mb.path, color: 'var(--accent)', width: 1.4, marker: false }], points: [{ at: opt, color: 'var(--ok)', r: 4 }] })}</div>`
        + `<div>${ui.plot({ x: [0, E], y: [1e-6, 10], ylog: true, xlabel: 'epoch', ylabel: 'kost − min', height: 200,
          series: [{ pts: R.gd.curve, color: 'var(--ink)', marker: true, r: 2.5, label: 'volle gradiënt' }, { pts: R.sgd.curve, color: 'var(--hot)', marker: true, r: 2.5, label: 'SGD (m = 1)' }, { pts: R.mb.curve, color: 'var(--accent)', marker: true, r: 2.5, label: `mini-batch m = ${mb}` }] })}</div></div>`
        + `<div class="readout"><span class="chip"><b>volle gradiënt</b>${N * E} evaluaties, ${E} stappen</span><span class="chip"><b>SGD</b>${N * E} evaluaties, ${N * E} stappen</span><span class="chip"><b>kost − min na ${E} epochs</b>GD ${fmt(R.gd.curve[E][1], 1, 'exp')}, SGD ${fmt(R.sgd.curve[E][1], 1, 'exp')}, MB ${fmt(R.mb.curve[E][1], 1, 'exp')}</span></div>`;
    };
    ui.slider(c, { label: 'learning rate η', min: 0.01, max: 0.6, step: 0.01, value: 0.1, fmt: v => nl(v, 2) }, v => { eta = v; draw(); });
    ui.slider(c, { label: 'mini-batch m', min: 2, max: 20, step: 1, value: 4 }, v => { mb = v; draw(); });
    ui.slider(c, { label: 'epochs', min: 1, max: 40, step: 1, value: 10 }, v => { E = v; draw(); });
    ui.slider(c, { label: 'toeval', min: 1, max: 20, step: 1, value: 2 }, v => { seed = v; draw(); });
    draw();
    ui.info(d, 'Per epoch zet de volle gradiënt één stap, SGD er 40. In de eerste epochs wint SGD daardoor ruim, maar met een vaste η blijft het rond het minimum schommelen (de rode kromme vlakt af). Een grotere mini-batch schommelt minder, maar zet minder stappen. Zet η op 0.5: de volle gradiënt convergeert nog, maar SGD wordt veel onrustiger. Van het pad tekenen we alle stappen van de eerste twee epochs en daarna één punt per epoch.');
    ui.quiz(root, { q: 'Je hebt N = 10⁶ trainingspunten. Hoeveel parameterupdates doe je in één epoch met mini-batches van m = 100 (zonder teruglegging)?',
      opts: ['1', '100', '10⁴', '10⁶'], correct: 2,
      why: 'Een epoch doorloopt alle N punten één keer, in K = N/m = 10⁴ mini-batches; elke mini-batch geeft één update.' });
  },
  kern: [
    tex`Training: \(c\leftarrow c-\eta\nabla\mathrm{Kost}(c)\) (11.22), \(\eta\) = learning rate; gradiënt via backpropagation.`,
    tex`\(\nabla\mathrm{Kost}=\tfrac1N\sum_i\nabla C_{x^{\{i\}}}\) (11.24) is duur; SGD neemt één willekeurig punt (11.25).`,
    tex`Epoch: alle punten één keer in willekeurige volgorde (11.26); mini-batch: gemiddelde over \(m\ll N\) punten (11.27).`,
    tex`SGD daalt niet gegarandeerd en schommelt met vaste \(\eta\) rond het minimum; \(\eta\) te groot geeft divergentie.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Voor welke \(\eta\) convergeert \(c\leftarrow c-\eta\nabla f(c)\) op \(f(c)=2c^2\)? Wat gebeurt er bij \(\eta=0.5\)?</p>`,
      a: tex`<p>\(c\leftarrow(1-4\eta)c\): convergentie als \(|1-4\eta|\lt1\), dus \(0\lt\eta\lt\tfrac12\). Bij \(\eta=\tfrac12\) is de factor \(-1\): eeuwige oscillatie.</p>` },
    { t: 'reken', q: tex`<p>Zelfde \(C_1,C_2\) als in het voorbeeld, nu met \(\eta=\tfrac14\) om beurt. Bereken de vaste cyclus.</p>`,
      a: tex`<p>Na sample 1: \(c_a=c_b-\tfrac14(c_b-1)=\tfrac34c_b+\tfrac14\); na sample 2: \(c_b=\tfrac34c_a+\tfrac34\). Invullen: \(c_a=\tfrac9{16}c_a+\tfrac9{16}+\tfrac14\), dus \(\tfrac7{16}c_a=\tfrac{13}{16}\), \(c_a=\tfrac{13}7\approx1.857\), \(c_b=\tfrac{15}7\approx2.143\). Kleinere \(\eta\): kleinere schommeling rond 2.</p>` },
    { t: 'begrip', q: tex`<p>Waarom is één SGD-stap goedkoper maar niet "slechter" dan één stap met de volle gradiënt, als je per gradiëntevaluatie vergelijkt?</p>`,
      a: tex`<p>Eén volle stap kost \(N\) evaluaties; voor dezelfde prijs zet SGD \(N\) stappen. Elke stap gebruikt een ruisige maar zuivere schatting (verwachtingswaarde = de echte gradiënt). Ver van het minimum wijzen al die schattingen ongeveer dezelfde kant op, dus maakt SGD veel meer vooruitgang. Dicht bij het minimum overheerst de ruis.</p>` },
    { t: 'examen', q: tex`<p>Bespreek de varianten van de stochastische gradiëntmethode (met en zonder teruglegging, mini-batch) en hun voor- en nadelen tegenover steilste afdaling met de volle gradiënt.</p>`,
      a: tex`<p>Volle gradiënt (11.22)/(11.24): exacte richting, maar \(N\) evaluaties per stap. SGD met teruglegging (11.25): één willekeurig punt per stap, zeer goedkoop, ruisig, geen gegarandeerde daling. Zonder teruglegging (11.26): elk punt één keer per epoch, minder variantie in de dekking. Mini-batch (11.27): gemiddelde over \(m\) punten, minder ruis, goed parallelliseerbaar; ook zonder teruglegging in \(K=N/m\) batches. Met vaste \(\eta\) blijven stochastische methoden schommelen; men laat \(\eta\) en \(m\) vaak variëren tijdens de training.</p>` },
  ],
});
