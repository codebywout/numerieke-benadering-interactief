/* =====================================================================
   Oefenzitting 7 · Niet-lineaire benaderingen (hoofdstuk 10 en 12)
   ===================================================================== */

/* kost als functie van omega, met a = 1/2 en phi = 0,4 vast: veel lokale minima */
function oz7Kost() {
  const t = range(0, 1, 20), Y = t.map(s => 0.5 * Math.sin(2 * Math.PI * s + 0.4));
  const E = w => t.reduce((acc, s, i) => acc + (Y[i] - 0.5 * Math.sin(w * s + 0.4)) ** 2, 0);
  const ws = range(0, 30, 601);
  return fig(ui.plot({
    x: [0, 30], y: [0, 8], width: 560, height: 220, xticks: [0, 2 * Math.PI, 10, 20, 30].map(v => +v.toFixed(2)), yticks: [0, 2, 4, 6, 8],
    xlabel: 'ω', ylabel: '‖F‖²', aria: 'kostfunctie als functie van de frequentie, met meerdere lokale minima',
    series: [
      { pts: ws.map(w => [w, E(w)]), color: 'var(--accent)', width: 2 },
      { pts: [[2 * Math.PI, 0]], noLine: true, marker: true, r: 5, color: 'var(--ok)', label: 'globaal minimum, ω = 2π' },
    ],
  }), tex`\(\|F\|_2^2\) als functie van \(\omega\) alleen, met \(a=\tfrac12\) en \(\varphi=0.4\) op hun juiste waarde. Naast het globale minimum in \(2\pi\) zijn er veel lokale minima. Gauss-Newton zoekt alleen in de buurt van zijn startpunt.`);
}

/* het netwerk met lagen van 2, 2, 3 en 2 neuronen */
function oz7Netwerk() {
  const lagen = [2, 2, 3, 2], X = [60, 190, 320, 450], H = 200;
  const ys = n => Array.from({ length: n }, (_, i) => H / 2 + (i - (n - 1) / 2) * 62);
  let s = `<svg viewBox="0 0 520 ${H + 40}" width="520" style="max-width:100%;display:block;margin:auto" role="img" aria-label="neuraal netwerk met lagen van 2, 2, 3 en 2 neuronen">`;
  for (let l = 0; l < 3; l++) for (const y1 of ys(lagen[l])) for (const y2 of ys(lagen[l + 1])) s += `<line x1="${X[l] + 13}" y1="${y1}" x2="${X[l + 1] - 13}" y2="${y2}" stroke="var(--muted)" stroke-width="1.3"/>`;
  lagen.forEach((n, l) => ys(n).forEach(y => { s += `<circle cx="${X[l]}" cy="${y}" r="13" fill="${l ? 'var(--accent)' : 'var(--surface)'}" stroke="var(--accent)" stroke-width="2"/>`; }));
  const lbl = ['invoer', 'laag 2', 'laag 3', 'uitvoer'], par = ['', '4 + 2', '6 + 3', '6 + 2'];
  lagen.forEach((_, l) => { s += `<text x="${X[l]}" y="${H + 14}" text-anchor="middle" font-size="13" fill="var(--ink)">${lbl[l]}</text>`; if (par[l]) s += `<text x="${X[l]}" y="${H + 32}" text-anchor="middle" font-size="12" fill="var(--muted)">${par[l]}</text>`; });
  return `<figure class="fig-plot">${s}</svg><figcaption>Het netwerk van Higham en Higham. Onder elke laag het aantal gewichten plus het aantal biases. Samen \\(6+9+8=23\\) parameters.</figcaption></figure>`;
}

ozLes({
  id: 'hO-oz7',
  title: 'Oefenzitting 7 · Gauss-Newton en neurale netwerken',
  lead: 'De methode van Gauss-Newton voor exponentieel verval en een periodiek signaal, regularisatie bij ruis, lokale minima, en een klein neuraal netwerk trainen met lsqnonlin.',
  intro: tex`<p>Gauss-Newton benadert \(\min_c\|F(c)\|_2^2\) iteratief. In elke stap los je het overgedetermineerde stelsel</p>
$$J_F(c^{(k)})\,p=-F(c^{(k)})$$
<p>op in kleinstekwadratenzin, en neem je \(c^{(k+1)}=c^{(k)}+p\). Om een functie te benaderen neem je \(F(c)=Y-h_n(c)\), met \(Y\) de metingen op \(t_1,\ldots,t_M\) en \(h_n\) de benadering in diezelfde punten. Twee modellen:</p>
$$y_n(t)=\sum_{i=1}^na_i\sin(\omega_it+\varphi_i)\qquad\text{en}\qquad y_n(t)=\sum_{i=1}^na_ie^{-\lambda_it}.$$`,
  vragen: [
    {
      titel: 'Opgave 1 · De jacobiaan',
      stem: tex`<p>Een voorbereidende berekening.</p>`,
      les: [['h11-gauss-newton', 'Gauss-Newton'], ['h10-exponentieel', 'Exponentiële modellen']],
      delen: [
        {
          q: tex`Bereken de jacobiaan van \(F\) voor beide modellen.`,
          a: tex`<p>Omdat \(F=Y-h_n\), is \(J_F=-\partial h_n/\partial c\). Rij \(m\) hoort bij het meetpunt \(t_m\).</p>
<p><b>Periodiek</b>, met \(c=(a_1,\ldots,a_n,\omega_1,\ldots,\omega_n,\varphi_1,\ldots,\varphi_n)\):</p>
$$\frac{\partial y_n(t_m)}{\partial a_i}=\sin(\omega_it_m+\varphi_i),\quad\frac{\partial y_n(t_m)}{\partial\omega_i}=a_it_m\cos(\omega_it_m+\varphi_i),\quad\frac{\partial y_n(t_m)}{\partial\varphi_i}=a_i\cos(\omega_it_m+\varphi_i).$$
<p><b>Exponentieel</b>, met \(c=(a_1,\ldots,a_n,\lambda_1,\ldots,\lambda_n)\):</p>
$$\frac{\partial y_n(t_m)}{\partial a_i}=e^{-\lambda_it_m},\qquad\frac{\partial y_n(t_m)}{\partial\lambda_i}=-a_it_me^{-\lambda_it_m}.$$
<p>\(J_F\) is min deze afgeleiden, een \(M\times3n\)- of \(M\times2n\)-matrix.</p>`,
        },
        {
          q: tex`Hoe controleer je numeriek of je jacobiaan klopt?`,
          a: tex`<p>Met eindige differenties: kolom \(j\) is ongeveer \(\bigl(F(c+he_j)-F(c)\bigr)/h\), met bijvoorbeeld \(h=10^{-7}\). Vergelijk in een willekeurig punt \(c\). Het verschil moet van de orde \(h\) zijn. Het kost wel \(d\) extra evaluaties van \(F\) voor \(c\in\mathbb R^d\), dus je doet het alleen als test, niet in elke iteratie.</p>
${code(`
c = rand(4,1);  h = 1e-7;  Jn = zeros(length(t), 4);
for j = 1:4
    e = zeros(4,1);  e(j) = h;
    Jn(:,j) = (F(c + e) - F(c)) / h;
end
norm(Jn - JF(t, c, MODEL))       % ongeveer 1e-7
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Gauss-Newton implementeren',
      stem: tex`<p>Implementeer <code>[c, all_c, all_res] = gauss_newton(F, jacF, c, max_it, tol)</code>.</p>`,
      les: [['h11-gauss-newton', 'Gauss-Newton']],
      delen: [
        {
          a: tex`${code(`
function [c, all_c, all_res] = gauss_newton(F, jacF, c, max_it, tol)
    all_c = c;
    all_res = norm(F(c));
    for it = 1:max_it
        p = jacF(c) \\ (-F(c));          % kleinstekwadratenoplossing
        c = c + p;
        all_c = [all_c, c];
        all_res = [all_res, norm(F(c))];
        if all_res(end) < tol
            break
        end
    end
end
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 3 · Exponentieel verval',
      stem: tex`<p>Neem het exponentiële model met \(a=(\tfrac12,\tfrac12)\) en \(\lambda=(0.7,\ 0.4)\), 20 gelijk verdeelde punten op \([0,1]\), <code>max_it = 50</code>, tolerantie \(10^{-12}\) en de nulvector als start. Implementeer <code>JF</code> en plot de oplossing, de fout \(\|c^{(k)}-c\|\) en het residu \(\|F(c^{(k)})\|\).</p>`,
      les: [['h11-gauss-newton', 'Gauss-Newton']],
      delen: [
        {
          a: tex`${code(`
function A = JF(t, c, MODEL)
    t = t(:);
    if MODEL == "exponentieel"
        n = length(c)/2;  a = c(1:n)';  lambda = c(n+1:end)';
        E = exp(-t * lambda);                   % E(m,i) = exp(-lambda_i t_m)
        A = -[E, -(t * a) .* E];
    elseif MODEL == "periodiek"
        n = length(c)/3;  a = c(1:n)';  omega = c(n+1:2*n)';  phi = c(2*n+1:end)';
        S = sin(t * omega + phi);  C = cos(t * omega + phi);
        A = -[S, (t * a) .* C, a .* C];
    end
end
`)}
${code(`
[c_approx, all_c, all_res] = gauss_newton(@(c) F(c), @(c) JF(t, c, MODEL), c_init, max_it, tol);
`)}
<h4>1. Resultaat</h4>
<p>Na 10 iteraties vindt Gauss-Newton exact \(c=(0.5,\ 0.5,\ 0.7,\ 0.4)\), en de benadering valt samen met de data. Het residu daalt niet monotoon: van \(4.4\cdot10^{-3}\) na drie stappen stijgt het weer tot \(0.15\), en daarna daalt het snel naar \(10^{-16}\).</p>
<h4>2. Vanwaar de waarschuwing?</h4>
<p>In de eerste stappen geeft MATLAB de waarschuwing <i>Rank deficient</i>. In \(c=0\) zijn de kolommen voor \(a_1\) en \(a_2\) gelijk (allemaal 1) en die voor \(\lambda_1\), \(\lambda_2\) nul, dus \(J_F\) heeft rang 1.</p>
<p>De operator <code>&#92;</code> geeft dan een oplossing met veel nullen, en pas na een paar stappen hebben de twee termen verschillende parameters. Het model is ook symmetrisch: \((a_1,\lambda_1)\) en \((a_2,\lambda_2)\) verwisselen geeft dezelfde functie. Dat maakt het probleem in het algemeen slecht geconditioneerd.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 4 · Ruis en regularisatie',
      stem: tex`<p>Hetzelfde benaderingsprobleem als in opgave 3.</p>`,
      les: [['h7-ridge', 'Tikhonov-regularisatie'], ['h11-gauss-newton', 'Gauss-Newton']],
      delen: [
        {
          q: tex`Voeg ruis toe met standaardafwijking 0.05. Wat gebeurt er?`,
          a: tex`<p>Meestal blaast de iteratie op en eindigt ze in <code>NaN</code>. De jacobiaan is slecht geconditioneerd: twee dalende exponentiëlen op \([0,1]\) lijken sterk op elkaar. Een kleine verstoring van de data geeft dan een grote stap \(p\). Voor sommige realisaties van de ruis vind je toch een oplossing, maar die ligt meestal niet dicht bij de echte parameters.</p>`,
        },
        {
          q: tex`Kan je \(\ell_2\)-regularisatie gebruiken? Schrijf de gewijzigde kostfunctie op.`,
          a: tex`$$\min_c\ \|F(c)\|_2^2+\lambda\|\Gamma c\|_2^2.$$
<h4>1. Lineariseer</h4>
<p>Lineariseer \(F\) zoals bij Gauss-Newton, \(F(c+p)\approx F(c)+J_Fp\). Minimaliseer \(\|F(c)+J_Fp\|_2^2+\lambda\|\Gamma(c+p)\|_2^2\) naar \(p\). In de oplossing van de oefenzitting straft men eenvoudiger de stap zelf af, \(\lambda\|\Gamma p\|_2^2\). Dan krijg je het gewijzigde normaalstelsel</p>
$$\bigl(J_F^TJ_F+\lambda\Gamma^T\Gamma\bigr)\,p=-J_F^TF(c^{(k)}),\qquad c^{(k+1)}=c^{(k)}+p.$$
<p><b>Besluit.</b> Dat is de methode van Levenberg-Marquardt. De extra term maakt de matrix inverteerbaar en houdt de stappen klein.</p>`,
        },
        {
          q: tex`Implementeer de methode met \(\lambda=1\) en \(\Gamma=I\).`,
          a: tex`${code(`
function [c, all_c, all_res] = gauss_newton_weighted(F, jacF, c, max_it, tol, w)
    all_c = c;
    all_res = norm(F(c));
    for it = 1:max_it
        A = jacF(c);
        p = (A'*A + diag(w)) \\ (A' * F(c));
        c = c - p;
        all_c = [all_c, c];
        all_res = [all_res, norm(F(c))];
        if abs(all_res(end) - all_res(end-1)) < tol
            break
        end
    end
end
`)}
<p>Hier is \(w=\lambda\cdot\operatorname{diag}(\Gamma^T\Gamma)=\) <code>ones(4,1)</code>. Het stopcriterium kijkt naar de verandering van het residu, want door de ruis gaat het residu zelf niet naar nul.</p>
<p>Nu convergeert de methode en volgt de benadering de data goed. De parameters vergelijken met de echte heeft weinig zin, want door de ruis en de slechte conditie passen veel parametersets even goed. Wat je wel kan bekijken is \(\|c^{(k+1)}-c^{(k)}\|\): die daalt van iteratie tot iteratie.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Lokale minima',
      stem: tex`<p>Neem het periodieke model met \(a=\tfrac12\), \(\omega=2\pi\), \(\varphi=0.4\), zonder ruis, 20 gelijk verdeelde punten op \([0,1]\) en <code>max_it = 50</code>. Start met (a) <code>c_init = [1/3, pi, 0]'</code> en (b) <code>c_init = ones(3,1)</code>.</p>`,
      les: [['h11-basis', 'Optimalisatie'], ['h11-gauss-newton', 'Gauss-Newton']],
      delen: [
        {
          a: () => tex`<h4>1. Resultaat</h4>
<p>Vanuit (a) eindigt Gauss-Newton bij een kleine \(a\) (rond 0.02 in absolute waarde) en een enorme frequentie: een bijna vlakke lijn met kleine, snelle slingeringen. Het residu blijft rond 1.55. Dat is ook \(\|Y\|_2\) zelf, dus de benadering verklaart niets van de data.</p>
<p>In de oplossing van de oefenzitting vindt start (b) de juiste parameters terug.</p>
<p>In een eigen controle met de code hierboven liep ook start (b) vast, bij een residu van 1.55. Startwaarden met \(\omega\) dichter bij \(2\pi\), zoals \((0.5,\ 5,\ 0)\) of \((1,\ 6,\ 1)\), gaven wel exact \((0.5,\ 2\pi,\ 0.4)\).</p>
<h4>2. Waarom</h4>
${oz7Kost()}
<p>Dat ligt aan de kostfunctie. Ze is niet convex in \(\omega\): een sinus met een verkeerde frequentie past op sommige punten toevallig goed, en dat geeft lokale minima. Gauss-Newton is een lokale methode en zoekt het minimum in de buurt van de start.</p>
<p><b>Besluit.</b> Het resultaat hangt sterk af van de startwaarde. Kies in de praktijk een goede startwaarde, bijvoorbeeld de frequentie uit een Fourier-analyse, of je start vanuit meerdere punten en houdt de beste oplossing.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 6 · Neurale netwerken, inleidende vragen',
      stem: tex`<p>We bouwen het netwerk met vier lagen uit het artikel van Higham en Higham (2019). De gewichten bepalen we met <code>lsqnonlin</code>.</p>`,
      les: [['h10-lagen', 'Lagen'], ['h10-trainen', 'Een netwerk trainen']],
      delen: [
        {
          q: tex`<code>lsqnonlin</code> krijgt enkel de functie mee. Hoe berekent MATLAB de gradiënt als je ze niet opgeeft? Zoek op <code>SpecifyObjectiveGradient</code>.`,
          a: tex`<p>Met eindige differenties. Je kan de jacobiaan zelf meegeven met <code>optimoptions('lsqnonlin','SpecifyObjectiveGradient',true)</code>. De functie moet dan ook de jacobiaan als tweede uitvoer teruggeven.</p>`,
        },
        {
          q: tex`Hoeveel parameters heeft het netwerk?`,
          a: () => tex`${oz7Netwerk()}
<p>23. Laag 2 heeft \(W^{[2]}\in\mathbb R^{2\times2}\) en \(b^{[2]}\in\mathbb R^2\), laag 3 heeft \(W^{[3]}\in\mathbb R^{3\times2}\) en \(b^{[3]}\in\mathbb R^3\), laag 4 heeft \(W^{[4]}\in\mathbb R^{2\times3}\) en \(b^{[4]}\in\mathbb R^2\).</p>`,
        },
        {
          q: tex`Welke aanpak gebruiken bestaande implementaties van neurale netwerken meestal?`,
          a: tex`<p>(Stochastische) gradiëntmethodes: in elke stap een stap van de steilste helling, vaak met een willekeurige deelverzameling van de data. De gradiënt naar alle gewichten berekent men met backpropagation, waarbij men het netwerk van achter naar voor doorloopt en de kettingregel laag per laag toepast. Dat is veel goedkoper dan eindige differenties bij miljoenen parameters.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 7 · Het netwerk programmeren',
      stem: tex`<p>Een punt \(x\in\mathbb R^2\) wordt afgebeeld op \(y\in\mathbb R^2\), met \(y=(1,0)\) voor de ene categorie en \((0,1)\) voor de andere. Gebruik <code>lees_parameters(c)</code> om \(c\) te splitsen in gewichten en biases.</p>`,
      les: [['h10-activatie', 'Activatiefuncties'], ['h10-lagen', 'Lagen']],
      delen: [
        {
          q: tex`Schrijf de activatiefunctie <code>sigma = activatiefunctie(x,W,b)</code>, \(\sigma=1/(1+e^{-(Wx+b)})\).`,
          a: tex`${code(`
function sigma = activatiefunctie(x, W, b)
    sigma = 1 ./ (1 + exp(-(W*x + b)));
end
`)}`,
        },
        {
          q: tex`Schrijf <code>Fx = neuraal_net(x,c)</code>.`,
          a: tex`${code(`
function Fx = neuraal_net(x, c)
    [W2, W3, W4, b2, b3, b4] = lees_parameters(c);
    a2 = activatiefunctie(x,  W2, b2);
    a3 = activatiefunctie(a2, W3, b3);
    Fx = activatiefunctie(a3, W4, b4);
end
`)}`,
        },
        {
          q: tex`Schrijf <code>kostvector = kostfunctie(c,xi,y)</code>: per datapunt de norm van het verschil tussen de klasse en de uitvoer van het netwerk.`,
          a: tex`${code(`
function kostvector = kostfunctie(c, xi, y)
    N = size(xi, 2);
    kostvector = zeros(N, 1);
    for i = 1:N
        kostvector(i) = norm(y(:,i) - neuraal_net(xi(:,i), c)) / N;
    end
end
`)}
<p><code>lsqnonlin</code> minimaliseert de som van de kwadraten van deze vector. Gebruik <code>size(xi,2)</code> voor het aantal punten: <code>length(y)</code> werkt hier ook, maar alleen omdat \(N\ge2\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 8 · Het netwerk trainen',
      stem: tex`<p>Gebruik de data uit <code>trainingsdata.m</code> (10 punten, 5 per klasse) en <code>train_nn</code>. Plot het resultaat op \([0,1]^2\) met <code>plot_resultaat_nn.m</code> en het verloop van de norm van het residu.</p>`,
      les: [['h10-trainen', 'Een netwerk trainen']],
      delen: [
        {
          a: tex`${code(`
trainingsdata                 % xi (2 x 10) en y (2 x 10)
c = train_nn(xi, y);          % lsqnonlin met PlotFcn @optimplotresnorm
plot_resultaat_nn
`)}
<h4>1. Resultaat</h4>
<p>Het netwerk klasseert alle 10 punten juist, en de som van de kwadraten van de kostvector daalt tot ongeveer \(10^{-11}\). <code>plot_resultaat_nn</code> kleurt elk punt van \([0,1]^2\) volgens de klasse die het netwerk kiest, dus je ziet de grens tussen beide gebieden.</p>
<h4>2. Meer parameters dan punten</h4>
<p>MATLAB meldt dat het Levenberg-Marquardt gebruikt in plaats van trust-region, omdat er minder vergelijkingen (10) dan onbekenden (23) zijn. Er zijn dus heel veel parametersets die de data perfect passen. Verander je de data een beetje of de startwaarde, dan kan de grens er heel anders uitzien. Dat is een vorm van overfitting: met 23 parameters voor 10 punten zegt een perfecte fit weinig over nieuwe punten.</p>`,
        },
      ],
    },
  ],
});
