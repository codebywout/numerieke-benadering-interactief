/* =====================================================================
   Hoofdstuk 10 · stap 5: Trainen als niet-lineair optimalisatieprobleem
   ===================================================================== */
lessons.push({
  id: 'h10-trainen', title: 'Trainen: een niet-lineair kleinste-kwadratenprobleem',
  lead: 'Kies de 23 gewichten en biases zo dat het netwerk de gelabelde punten zo goed mogelijk reproduceert.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Groepeer alle gewichten en biases in één vector \(c\in\mathbb{R}^{23}\) en schrijf \(F(x;c)\). De puntkomma scheidt de invoer \(x\) van de parameters \(c\).</p>
<h2>Labels en kostfunctie</h2>
<p>We willen dat \(F(x;c)\approx[1\ \ 0]^T\) voor punten in categorie A en \(\approx[0\ \ 1]^T\) voor punten in B. Noem de tien datapunten \(x^{\{i\}}\) en definieer de doelwaarde</p>
$$y(x^{\{i\}})=\begin{cases}[1\ \ 0]^T&\text{categorie A},\\ [0\ \ 1]^T&\text{categorie B}.\end{cases} \tag{10.12}$$
<p>De kostfunctie is de gemiddelde kwadratische afwijking:</p>
$$\begin{aligned}\mathrm{Kost}(c)={}&\frac{1}{10}\sum_{i=1}^{10}\frac12\,\big\|y(x^{\{i\}})\\&-F(x^{\{i\}};c)\big\|_2^2.\end{aligned} \tag{10.13}$$
<ul><li>De factor \(\tfrac12\) valt weg bij het afleiden.</li>
<li>De factor \(\tfrac{1}{10}\) (algemeen \(\tfrac1N\)) maakt de grootte onafhankelijk van het aantal punten. Ze verandert de waarde van de kost, niet de \(c\) waar het minimum ligt.</li>
<li>\(\mathrm{Kost}\) hangt enkel af van \(c\); de data liggen vast. Het is opnieuw een <b>niet-lineair kleinste-kwadratenprobleem</b>, nu met 23 onbekenden.</li></ul>
<p>Met \(N\) trainingspunten en een netwerk van \(L\) lagen wordt dat</p>
$$\begin{aligned}\mathrm{Kost}={}&\frac1N\sum_{i=1}^{N}\frac12\,\big\|y(x^{\{i\}})\\&-a^{[L]}(x^{\{i\}})\big\|_2^2.\end{aligned} \tag{10.14}$$
<p><b>Classificeren.</b> Een nieuw punt \(x\) gaat naar A als \(F_1(x;c)\gt F_2(x;c)\), en naar B als \(F_1\lt F_2\) (met een afspraak voor gelijkheid). De kost minimaliseren heet het netwerk <b>trainen</b>.</p></div>`);
    add(root, B('voorbeeld', ': de kost op één gelabeld punt', tex`<p><b>Gegeven.</b> Een punt van categorie A, dus \(y=[1\ \ 0]^T\), en netwerkuitvoer \(F=[0.7\ \ 0.3]^T\).</p>
<h4>Uitwerking</h4>
$$\begin{aligned}&\tfrac12\|y-F\|_2^2\\&\quad=\tfrac12\big((1-0.7)^2+(0-0.3)^2\big)\\&\quad=\tfrac12(0.09+0.09)=0.09.\end{aligned}$$
<p>Het punt wordt juist geclassificeerd (\(F_1=0.7\gt F_2=0.3\)), maar de kost is niet nul: training duwt \(F\) verder naar \([1\ \ 0]^T\).</p>`));

    // ---- demo: training ----
    const d = ui.demo(root, 'Figuur 10.4 en 10.5, interactief', 'Train het 2 → 2 → 3 → 2 netwerk',
      'Het netwerk wordt getraind met een gradiëntmethode (Adam, zie hoofdstuk 11). De cursus gebruikte lsqnonlin uit MATLAB; het resultaat is gelijkaardig. Gekleurd gebied: het netwerk kiest daar A.');
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let seed = 3, extra = false, snaps = null, st = null;
    const holder = add(d, '<div></div>');
    const region = (p, pts) => NN_region(p, pts);
    const data = () => { const X = NN_X.slice(), L = NN_LAB.slice(); if (extra) { X.push(NN_EXTRA); L.push(1); } return { X, L, Y: L.map(l => (l === 0 ? [1, 0] : [0, 1])) }; };
    const run = () => {
      const { X, Y } = data();
      snaps = NN.train([2, 2, 3, 2], seed, X, Y, 4000, 100);
      if (st) st.remove();
      st = ui.stepper(holder, snaps.length, show, { label: 'iteratie', fmt: i => snaps[i].it, start: snaps.length - 1, speed: 120 });
    };
    const show = k => {
      const { X, L } = data(), sn = snaps[k];
      const pts = X.map((x, n) => { const F = NN.out(sn.p, x); return [x[0], x[1], L[n], (F[0] > F[1]) === (L[n] === 0)]; });
      const nok = pts.filter(q => q[3]).length;
      const cost = snaps.slice(0, k + 1).map(s => [s.it, Math.max(s.C, 1e-8)]);
      out.innerHTML = `<div class="split"><div>${region(sn.p, pts)}</div><div>${ui.plot({ x: [0, 4000], y: [1e-6, 1], ylog: true, xlabel: 'iteratie', ylabel: 'kost', height: 230, series: [{ pts: cost, label: 'kost (10.13)' }] })}
        <div class="readout"><span class="chip"><b>iteratie</b>${sn.it}</span><span class="chip"><b>kost</b>${sn.C.toExponential(2)}</span><span class="chip ${nok === X.length ? 'good' : 'hot'}"><b>juist</b>${nok} / ${X.length}</span></div></div></div>
        <p class="caption">${nok === X.length ? 'Alle punten liggen aan de juiste kant.' : 'Niet alle punten zijn juist (rood omrand). Probeer een andere startwaarde: de kostfunctie heeft lokale minima.'}</p>`;
    };
    ui.select(c, 'startwaarde', [1, 2, 3, 4, 5, 6].map(v => ({ v: String(v), t: `seed ${v}` })), v => { seed = +v; run(); }, '3');
    const tog = el('<label><input type="checkbox"> extra kruisje op (0.3, 0.7)</label>');
    $('input', tog).addEventListener('change', e => { extra = e.target.checked; run(); });
    c.appendChild(tog);
    run();
    ui.info(d, 'Cirkels: categorie A. Kruisjes: categorie B. Met "seed 1" blijft de training steken in een lokaal minimum met één fout punt. Met het extra kruisje (Figuur 10.5) moet de grens een bocht maken.');

    add(root, tex`<div class="prose"><h2>Waarom is trainen moeilijk?</h2>
<p>Het netwerk van Figuur 10.4 is piepklein naast moderne netwerken met miljoenen tot miljarden parameters. Toch is het onderliggende probleem fundamenteel moeilijk:</p>
<ul><li>de kost is een <b>niet-convexe</b> functie van 23 variabelen, met lokale minima (zie seed 1 in de demo);</li>
<li>exhaustief zoeken in een 23-dimensionale ruimte is onmogelijk;</li>
<li>niets garandeert dat je het globale minimum vindt, en met de standaardinstellingen vindt <span class="mono">lsqnonlin</span> niet altijd een aanvaardbare oplossing.</li></ul>
<p>Dat motiveert hoofdstuk 11, over optimalisatiemethodes.</p>
<h2>De gradiënt: backpropagation</h2>
<p>Elke gradiëntmethode heeft \(\partial\mathrm{Kost}/\partial c\) nodig. Die bereken je met de kettingregel, laag per laag van achter naar voor. Met \(z^{[l]}=W^{[l]}a^{[l-1]}+b^{[l]}\) en \(a^{[l]}=\sigma(z^{[l]})\), voor één datapunt:</p>
$$\delta^{[L]}=\sigma'(z^{[L]})\circ(a^{[L]}-y),$$
$$\delta^{[l]}=\sigma'(z^{[l]})\circ\big(W^{[l+1]}\big)^T\delta^{[l+1]},$$
$$\frac{\partial\,\mathrm{Kost}}{\partial W^{[l]}}=\delta^{[l]}\big(a^{[l-1]}\big)^T,$$
$$\frac{\partial\,\mathrm{Kost}}{\partial b^{[l]}}=\delta^{[l]}.$$
<p>Hier is \(\circ\) het componentsgewijze product. Hoofdstuk 11 gaat hier verder op in; het voorbeeld hieronder rekent alles uit voor het kleinste netwerk.</p></div>`);
    add(root, B('voorbeeld', ': voorwaarts en achterwaarts door een 1 → 1 → 1 netwerk', tex`<p><b>Gegeven.</b> Invoer \(x=1\), label \(y=0\), gewichten \(W^{[1]}=W^{[2]}=1\), biases \(0\), sigmoïde \(\sigma\).</p>
<h4>1. Voorwaarts</h4>
$$\begin{aligned}z^{[1]}&=1, & a^{[1]}&=\sigma(1)\approx0.731,\\ z^{[2]}&=a^{[1]}, & a^{[2]}&=\sigma(a^{[1]})\approx0.675.\end{aligned}$$
<p>Kost: \(\tfrac12(a^{[2]}-y)^2=\tfrac12\cdot0.675^2\approx0.228\).</p>
<h4>2. Achterwaarts</h4>
<p>Met \(\sigma'=\sigma(1-\sigma)\):</p>
$$\begin{aligned}\delta^{[2]}&=(a^{[2]}-y)\,\sigma'(z^{[2]})\\&\approx0.675\cdot0.675\cdot0.325\approx0.148,\end{aligned}$$
$$\begin{aligned}\delta^{[1]}&=W^{[2]}\,\delta^{[2]}\,\sigma'(z^{[1]})\\&\approx0.148\cdot0.197\approx0.029.\end{aligned}$$
<h4>3. Gradiënt</h4>
<p>\(\dfrac{\partial\,\mathrm{Kost}}{\partial W^{[2]}}=\delta^{[2]}a^{[1]}\) \(\approx0.148\cdot0.731\approx0.108\) en \(\dfrac{\partial\,\mathrm{Kost}}{\partial W^{[1]}}=\delta^{[1]}x\approx0.029\).</p>
<h4>4. Eén stap</h4>
<p>Met stapgrootte \(\alpha=1\): \(W^{[2]}\leftarrow1-0.108=0.892\) en \(W^{[1]}\leftarrow1-0.029=0.971\). Opnieuw voorwaarts: \(a^{[1]}=\sigma(0.971)\approx0.725\), \(a^{[2]}=\sigma(0.892\cdot0.725)\approx0.656\), kost \(\approx0.215\lt0.228\).</p>
<p><b>Besluit.</b> Zelfs dit kleinste netwerk is niet-lineair in de gewichten, maar één gradiëntstap kan je volledig met de hand uitrekenen.</p>`));
    add(root, B('voorbeeld', ': parameters van een 2 → 4 → 4 → 2 netwerk', tex`<p><b>Gegeven.</b> Lagen met \(2,4,4,2\) neuronen, bias in elke laag na de invoer.</p>
<h4>Uitwerking</h4>
<p>\(4\cdot2+4=12\), daarna \(4\cdot4+4=20\), daarna \(2\cdot4+2=10\): samen <b>42</b> parameters (zonder biases \(8+16+8=32\)).</p>
<p><b>Besluit.</b> Het aantal parameters groeit snel met breedte en diepte. Met minder dan 42 onafhankelijke labels heb je meer vrijheid dan data: overfitting ligt voor de hand, tenzij regularisatie of structuur de effectieve dimensie verlaagt (stap 6).</p>`));
    ui.quiz(root, { q: 'Je traint hetzelfde netwerk twee keer op dezelfde data, met een andere startwaarde. Je krijgt een andere eindkost. Hoe kan dat?',
      opts: ['Door afrondingsfouten.', 'De kost is niet-convex; vanuit een andere start kom je in een ander lokaal minimum.', 'Omdat de factor \\(\\tfrac1N\\) de kost verandert.'], correct: 1,
      why: 'Bij een lineair kleinste-kwadratenprobleem is er één minimum. Hier is de kost een niet-convexe functie van 23 variabelen. Een gradiëntmethode vindt een lokaal minimum dicht bij de start.' });
  },
});
