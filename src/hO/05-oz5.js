/* =====================================================================
   Oefenzitting 5 · Meetdata (hoofdstuk 6) en regularisatie (hoofdstuk 7)
   ===================================================================== */

/* baan van het voorwerp: g = 10, v0 = 4, alpha = pi/4, x in [0, 3] */
const oz5Baan = x => -10 / 2 * x * x / (Math.cos(Math.PI / 4) ** 2 * 16) + Math.tan(Math.PI / 4) * x;
/* kleinstekwadraten in de Chebyshev-basis op u in [-1,1], met strafterm lambda * sum (gamma_k c_k)^2 */
function oz5Fit(u, f, n, lambda = 0, gamma = []) {
  const A = u.map(v => cheb(v, n)), b = f.slice();
  if (lambda) for (let k = 0; k <= n; k++) if (gamma[k]) { const r = new Array(n + 1).fill(0); r[k] = Math.sqrt(lambda) * gamma[k]; A.push(r); b.push(0); }
  return LA.lstsq(A, b);
}
/* tien ruizige metingen van de baan, vaste ruis */
function oz5Data(N = 10, seed = 12) {
  const rn = randn(seed), u = range(-1, 1, N), x = u.map(v => 1.5 * (v + 1));
  return { u, x, f: x.map(v => oz5Baan(v) + 0.5 * rn()) };
}
function oz5Regularisatie() {
  const { u, x, f } = oz5Data(), n = 8, us = range(-1, 1, 400);
  const c0 = oz5Fit(u, f, n), c1 = oz5Fit(u, f, n, 10, [0, 0, 0, 1, 1, 1, 1, 1, 1]);
  return fig(ui.plot({
    x: [0, 3], y: [-4, 2], width: 560, height: 250, xticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], yticks: [-4, -2, 0, 2],
    xlabel: 'x', ylabel: 'y', aria: 'ruizige metingen van de baan met een benadering van graad 8 met en zonder regularisatie',
    series: [
      { pts: us.map(v => [1.5 * (v + 1), oz5Baan(1.5 * (v + 1))]), color: 'var(--muted)', width: 1.5, dash: '5 4', label: 'echte baan' },
      { pts: us.map(v => [1.5 * (v + 1), chebEval(c0, v)]), color: 'var(--hot)', width: 2, label: 'graad 8, zonder regularisatie' },
      { pts: us.map(v => [1.5 * (v + 1), chebEval(c1, v)]), color: 'var(--accent)', width: 2, label: 'graad 8, λ = 10' },
      { pts: x.map((v, i) => [v, f[i]]), noLine: true, marker: true, color: 'var(--ink)', r: 3.5, label: 'metingen' },
    ],
  }), tex`Tien metingen met ruis (\(\sigma=0.5\)). Zonder regularisatie volgt de veelterm van graad 8 de ruis en slingert hij rond de echte baan. Met \(\lambda=10\) en \(\Gamma=\operatorname{diag}(0,0,0,1,\ldots,1)\) blijven de termen tot graad 2 vrij en worden de hogere gedempt.`);
}
/* trainingsfout en testfout als functie van de graad */
function oz5TrainTest() {
  const N = 14, rn = randn(7), ur = rand01(99);
  const u = range(-1, 1, N), f = u.map(v => oz5Baan(1.5 * (v + 1)) + 0.5 * rn());
  const ut = Array.from({ length: N }, () => 2 * ur() - 1), ft = ut.map(v => oz5Baan(1.5 * (v + 1)) + 0.5 * rn());
  const tr = [], te = [];
  for (let n = 1; n <= 12; n++) {
    const c = oz5Fit(u, f, n);
    tr.push([n, Math.sqrt(u.reduce((s, v, i) => s + (f[i] - chebEval(c, v)) ** 2, 0) / N)]);
    te.push([n, Math.sqrt(ut.reduce((s, v, i) => s + (ft[i] - chebEval(c, v)) ** 2, 0) / N)]);
  }
  return fig(ui.plot({
    x: [0.5, 12.5], y: [0.01, 100], ylog: true, width: 560, height: 240, xticks: [1, 2, 3, 4, 6, 8, 10, 12], yticks: [-2, -1, 0, 1, 2],
    xlabel: 'graad n', ylabel: 'fout (rms)', aria: 'trainingsfout en testfout als functie van de graad',
    series: [
      { pts: tr, color: 'var(--accent)', width: 2, marker: true, label: 'trainingsfout' },
      { pts: te, color: 'var(--warm)', width: 2, marker: true, label: 'testfout' },
    ],
  }), tex`Baan van het voorwerp, 14 trainingspunten en 14 testpunten, beide met ruis (\(\sigma=0.5\)). De trainingsfout daalt altijd. De testfout is het kleinst bij graad 2, stijgt daarna langzaam en schiet bij graad 12 omhoog, met 13 coëfficiënten voor 14 punten.`);
}

ozLes({
  id: 'hO-oz5',
  title: 'Oefenzitting 5 · Ruis, overfitting en regularisatie',
  lead: 'Veeltermbenadering van ruizige meetdata, monomen tegenover Chebyshev, ridge en Tikhonov tegen overfitting en het Runge-fenomeen, en overfitting meten met testdata.',
  intro: tex`<p>We gebruiken de functies uit oefenzitting 3: kkb1 lost het overgedetermineerde stelsel \(DAc=Df\) op, kkb2 het normaalstelsel \(A^TWAc=A^TWf\) met \(W=D^2\). Bij hoge graad blijft kkb1 nauwkeurig, terwijl de fout van kkb2 weer stijgt. Het conditiegetal van \(A^TWA\) is het kwadraat van dat van \(DA\).</p>
<p>De toepassing is de baan van een puntmassa die vanuit de oorsprong vertrekt met snelheid \(v_0\) en hoek \(\alpha\), zonder wrijving:</p>
$$y=-\frac{g}{2\cos^2(\alpha)\,v_0^2}\,x^2+x\tan\alpha,\qquad x\in[0,3].$$
<p>Met \(v_0=4\), \(\alpha=\pi/4\) en \(g=10\) is dat \(y=x-0.625x^2\).</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · Ruis en het normaalstelsel',
      stem: tex`<p>We voegen normaal verdeelde ruis met relatieve standaardafwijking 0.1 toe aan de metingen en verhogen de graad. Waarom houdt het probleem van kkb2 ons dan niet tegen om toch het normaalstelsel te gebruiken?</p>`,
      les: [['h6-discreet', 'Discrete benadering'], ['hB-conditie', 'Conditie']],
      delen: [
        {
          a: tex`<p><b>Antwoord.</b> Met zoveel ruis is de fout door de ruis veel groter dan de afrondingsfout door het normaalstelsel. Een fout van \(10^{-10}\) in plaats van \(10^{-14}\) valt niet op naast een fout van \(10^{-1}\). Je zal ook nooit een graad kiezen die hoog genoeg is om het verschil te zien, want lang daarvoor volg je de ruis al.</p>
<p>Toch blijft het goede gewoonte om oplossingen met orthogonale transformaties te gebruiken. Ze kosten weinig meer en je hoeft je geen zorgen te maken.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Je bestanden ordenen',
      stem: tex`<p>Organiseer je MATLAB-bestanden zo dat je functies uit vorige zittingen makkelijk kan gebruiken. Tip: <code>addpath</code>.</p>`,
      delen: [
        {
          a: tex`<p>Zet alle herbruikbare functies (kkb1, kkb2, evalueer_polynoom, …) in één map, bijvoorbeeld <code>functies</code>. Hou per zitting een aparte map met de scripts. Bovenaan elk script zet je</p>
${code(`
addpath('../functies')
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 3 · Ruizige data: monomen tegenover Chebyshev',
      stem: tex`<p>Neem \(m=10\) gelijk verdeelde punten op \([0,3]\) met \(y=f(x)+0.5\,\epsilon\), \(\epsilon\) standaardnormaal, en gelijke gewichten. Benader met graad 8 in de monomiale en de Chebyshev-basis. Breng \([0,3]\) eerst naar \(u\in[-1,1]\) met \(x=a+\frac{b-a}2(u+1)\), ook voor de monomen.</p>`,
      les: [['h6-discreet', 'Discrete benadering'], ['h7-overfitting', 'Overfitting']],
      delen: [
        {
          q: tex`Zou het zinvol zijn dit te testen met exacte waarden van de baan?`,
          a: tex`<p>De baan is een tweedegraadsveelterm. Zonder ruis vindt elke benadering van graad 2 of hoger ze exact terug, dus als experiment is het niet interessant. Als test voor je code is het wel nuttig: je weet wat eruit moet komen.</p>`,
        },
        {
          q: tex`Vergelijk de benaderingen van graad 8 in beide bases.`,
          a: tex`${code(`
rng(123);
alpha = pi/4; v0 = 4; g = 10; a = 0; b = 3; N = 10;
f  = @(x) -g/2*x.^2/cos(alpha)^2/v0^2 + tan(alpha)*x;
gu = @(u) f(a + (b-a)*(u+1)/2);           % dezelfde functie op [-1,1]
u  = linspace(-1, 1, N)';  w = ones(N, 1);
y  = gu(u) + 0.5*randn(N, 1);
t  = linspace(-1, 1, 1000)';
for basis = ["monomiaal", "chebyshev"]
    c = kkb1(u, y, w, 8, basis);
    figure; plot(u, y, '.', t, gu(t), '--', t, evalueer_polynoom(c, t, basis))
end
`)}
<p><b>Besluit.</b> De twee benaderingen zijn op het zicht gelijk. Dat moet ook: in exacte rekenkunde is de beste benadering van graad 8 een vaste veelterm, los van de basis waarin je hem schrijft. De basis bepaalt alleen hoe veilig en efficiënt je hem uitrekent.</p>`,
        },
        {
          q: tex`Waarom zou een ingenieur het model van graad 8 niet snel gebruiken?`,
          a: () => tex`${oz5Regularisatie()}
<p>De rode kromme slingert sterk tussen de punten. Dat heeft niets met de fysica te maken, het is overfitting: met 9 coëfficiënten voor 10 punten volgt de veelterm de ruis. De fysica zegt dat de baan een parabool is.</p>`,
        },
        {
          q: tex`Vergelijk de grootte van de coëfficiënten voor toenemende graad \(n\) in beide bases.`,
          a: tex`${code(`
for n = 1:12
    c = kkb1(u, y, w, n, basis);
    grootste(n) = max(abs(c));
end
semilogy(1:12, grootste, '.-')
`)}
<h4>1. Wat je ziet</h4>
<p>In de monomiale basis worden de coëfficiënten veel groter dan in de Chebyshev-basis.</p>
<h4>2. Waarom</h4>
<p>De monomen \(u^k\) slingeren niet. Ze zijn klein in het midden en worden steil aan de randen, en ze lijken voor hoge \(k\) sterk op elkaar. Om een slingerende veelterm te maken, moeten ze elkaar met grote coëfficiënten van wisselend teken bijna opheffen. De Chebyshev-veeltermen blijven tussen \(-1\) en \(1\) en slingeren zelf al, dus kleine coëfficiënten volstaan.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 4 · Een functie voor Tikhonov, kkbr',
      stem: tex`<p>Ridge regression lost \((A^TWA+\lambda I)c=A^TWf\) op, Tikhonov-regularisatie \((A^TWA+\lambda\Gamma^T\Gamma)c=A^TWf\) met \(\Gamma\) diagonaal. Schrijf <code>kkbr(x,f,w,n,basis,lambda,gamma)</code>. De vector <code>gamma</code> bevat de diagonaal van \(\Gamma\).</p>`,
      les: [['h7-ridge', 'Tikhonov-regularisatie']],
      delen: [
        {
          a: tex`<h4>1. Via het normaalstelsel</h4>
<p>\(\Gamma\) is \((n+1)\times(n+1)\), één gewicht per coëfficiënt.</p>
${code(`
function [c, A] = kkbr(x, f, w, n, basis, lambda, gamma)
    D = diag(sqrt(w(:)));
    A = D * basismatrix(x, n, basis);
    b = A' * (D * f(:));
    c = (A'*A + lambda*diag(gamma(:).^2)) \\ b;
end
`)}
<h4>2. Stabieler</h4>
<p>Stabieler is het overgedetermineerde stelsel met \(\sqrt\lambda\,\Gamma\) als extra rijen. Het heeft dezelfde oplossing:</p>
${code(`
c = [A; sqrt(lambda)*diag(gamma)] \\ [D*f(:); zeros(n+1, 1)];
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Regularisatie tegen overfitting',
      stem: tex`<p>Gebruik dezelfde punten als in opgave 3, de Chebyshev-basis en graad 8.</p>`,
      les: [['h7-ridge', 'Tikhonov-regularisatie'], ['h7-overfitting', 'Overfitting']],
      delen: [
        {
          q: tex`Maak een benadering zonder regularisatie en plot ze.`,
          a: tex`<p>Dat is de rode kromme in de figuur bij opgave 3c.</p>`,
        },
        {
          q: tex`Gebruik <code>kkbr</code> met \(\Gamma\) de eenheidsmatrix met nullen op de eerste drie diagonaalelementen, en \(\lambda=10\). Vergelijk, voor de monomiale en de Chebyshev-basis.`,
          a: tex`${code(`
gamma = ones(9, 1);  gamma(1:3) = 0;      % graad 0, 1 en 2 niet straffen
for basis = ["monomiaal", "chebyshev"]
    c0 = kkb1(u, y, w, 8, basis);
    c1 = kkbr(u, y, w, 8, basis, 10, gamma);
    figure; plot(u, y, '.', t, evalueer_polynoom(c0, t, basis), ...
                            t, evalueer_polynoom(c1, t, basis))
end
`)}
<h4>1. Wat de nullen in \(\Gamma\) doen</h4>
<p>De nullen in \(\Gamma\) zorgen dat de constante, lineaire en kwadratische term vrij blijven. Dat zijn precies de termen die de fysica nodig heeft. Alleen de hogere termen worden afgestraft, en de slingeringen worden veel kleiner (blauwe kromme in de figuur bij opgave 3c).</p>
<h4>2. De basis telt mee</h4>
<p>In de monomiale basis werkt dezelfde \(\lambda\) veel sterker. De coëfficiënten van de hoge machten zijn daar groot (opgave 3d), dus de straf weegt meteen zwaar door en die termen worden bijna uitgeschakeld. Hoe sterk een gegeven \(\lambda\) is, hangt dus af van de basis.</p>`,
        },
        {
          q: tex`Doe hetzelfde met \(\lambda=100\).`,
          a: tex`<p>Bij de Chebyshev-basis worden de slingeringen nog sterker onderdrukt, en de benadering ligt nu dicht bij een parabool. Een te grote \(\lambda\) is hier geen probleem, omdat de termen tot graad 2 niet gestraft worden. Met \(\Gamma=I\) zou een te grote \(\lambda\) ook de parabool zelf naar nul trekken.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 6 en 7 · Regularisatie tegen het Runge-fenomeen',
      stem: tex`<p>Benader \(f(x)=1/(1+25x^2)\) op \([-1,1]\) in 10 gelijk verdeelde punten, met ruis: <code>y = f(x) + 0.2*mean(f(x))*randn(m,1)</code>. Plot de benadering zonder en met regularisatie, met \(\lambda=0.1\) en <code>gamma = 1:n+1</code>. Wat is, als je de keuze hebt, een betere manier om het Runge-fenomeen te vermijden?</p>`,
      les: [['h7-ridge', 'Tikhonov-regularisatie'], ['h4-criterium', 'Benaderen met veeltermen']],
      delen: [
        {
          a: tex`${code(`
f = @(x) 1 ./ (1 + 25*x.^2);
m = 10;  x = linspace(-1, 1, m)';  w = ones(m, 1);  n = 8;
y = f(x) + 0.2*mean(f(x))*randn(m, 1);
c0 = kkb1(x, y, w, n, "chebyshev");
c1 = kkbr(x, y, w, n, "chebyshev", 0.1, 1:n+1);
`)}
<h4>1. Opgave 6, regularisatie</h4>
<p>Met <code>gamma = 1:n+1</code> krijgt coëfficiënt \(k\) gewicht \(k+1\), dus hoe hoger de graad, hoe zwaarder de straf. De slingeringen aan de randen worden zo sterk onderdrukt.</p>
<h4>2. Opgave 7, andere punten</h4>
<p>Als je de meetpunten mag kiezen, kies dan geen gelijk verdeelde punten maar Chebyshev-punten. Die liggen dichter bij de randen en het Runge-fenomeen verdwijnt. Een andere oplossing is een spline gebruiken in plaats van één veelterm (oefenzitting 4).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 8 · Overfitting meten',
      stem: tex`<p>Meet de fout met \(N=14\) gelijk verdeelde trainingspunten en met evenveel willekeurige testpunten, <code>a + (b-a)*rand(N,1)</code>. Plot beide fouten in functie van de graad \(n=1,\ldots,12\), voor de baan en voor de functie van Runge.</p>`,
      les: [['h7-overfitting', 'Overfitting']],
      delen: [
        {
          a: () => tex`<h4>1. Bereken beide fouten</h4>
<p>Bepaal de coëfficiënten met de trainingspunten. De trainingsfout (7.5) reken je in die punten uit, de testfout (7.6) in de testpunten.</p>
${code(`
for n = 1:12
    c = kkb1(u, y, w, n, "chebyshev");
    E_train(n) = norm(y  - evalueer_polynoom(c, u,  "chebyshev"));
    E_test(n)  = norm(yt - evalueer_polynoom(c, ut, "chebyshev"));
end
semilogy(1:12, E_train, 1:12, E_test)
`)}
${oz5TrainTest()}
<h4>2. Vergelijk</h4>
<p>De trainingsfout daalt altijd, want een hogere graad kan alles wat een lagere graad kan. De testfout toont wat de benadering waard is. Voor de baan is ze het kleinst bij graad 2, wat klopt met de fysica. Voor de functie van Runge is ze meestal het kleinst ergens tussen graad 8 en 11, naargelang de testpunten en de ruis: die functie is geen veelterm, dus een hogere graad helpt eerst wel.</p>`,
        },
      ],
    },
  ],
});
