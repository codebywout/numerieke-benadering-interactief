/* =====================================================================
   Oefenzitting 4 · Interpoleren met splinefuncties (hoofdstuk 5)
   ===================================================================== */

/* Natuurlijke interpolerende kubische spline door (x, f): geeft s(t) terug */
function oz4Spline(x, f) {
  const n = x.length - 1, h = x.slice(1).map((v, i) => v - x[i]);
  const C = Array.from({ length: n - 1 }, (_, i) => Array.from({ length: n - 1 }, (_, j) =>
    i === j ? 2 * (h[i] + h[i + 1]) : Math.abs(i - j) === 1 ? h[Math.max(i, j)] : 0));
  const b = Array.from({ length: n - 1 }, (_, i) => 6 * ((f[i + 2] - f[i + 1]) / h[i + 1] - (f[i + 1] - f[i]) / h[i]));
  const M = [0, ...LA.solve(C, b), 0]; // s'' in de knooppunten
  return t => {
    let i = 0; while (i < n - 1 && t > x[i + 1]) i++;
    const a = t - x[i], c = x[i + 1] - t, d = h[i];
    return (f[i + 1] * a + f[i] * c) / d + (a ** 3 / d - d * a) * M[i + 1] / 6 + (c ** 3 / d - d * c) * M[i] / 6;
  };
}
/* interpolerende veelterm (barycentrische formule) */
function oz4Veelterm(x, f) {
  const w = x.map((xi, i) => 1 / x.reduce((p, xj, j) => j === i ? p : p * (xi - xj), 1));
  return t => {
    let num = 0, den = 0;
    for (let i = 0; i < x.length; i++) { if (t === x[i]) return f[i]; const q = w[i] / (t - x[i]); num += q * f[i]; den += q; }
    return num / den;
  };
}
function oz4Runge() {
  const runge = x => 1 / (1 + 25 * x * x), x = range(-2, 2, 11), f = x.map(runge);
  const s = oz4Spline(x, f), p = oz4Veelterm(x, f), ts = range(-2, 2, 801);
  return fig(ui.plot({
    x: [-2, 2], y: [-1, 2], width: 560, height: 250, xticks: [-2, -1, 0, 1, 2], yticks: [-1, 0, 1, 2],
    aria: 'functie van Runge met interpolerende spline en interpolerende veelterm door 11 punten',
    series: [
      { pts: ts.map(t => [t, runge(t)]), color: 'var(--muted)', width: 1.5, dash: '5 4', label: 'functie' },
      { pts: ts.map(t => [t, p(t)]), color: 'var(--hot)', width: 2, label: 'veelterm van graad 10' },
      { pts: ts.map(t => [t, s(t)]), color: 'var(--accent)', width: 2, label: 'natuurlijke spline' },
      { pts: x.map((v, i) => [v, f[i]]), noLine: true, marker: true, color: 'var(--ink)', r: 3.5 },
    ],
  }), tex`De functie van Runge \(1/(1+25x^2)\) door 11 gelijk verdeelde punten op \([-2,2]\). De veelterm slingert aan de randen ver buiten beeld. De spline blijft dicht bij de functie.`);
}

ozLes({
  id: 'hO-oz4',
  title: 'Oefenzitting 4 · Interpolerende splines',
  lead: 'Het stelsel voor de natuurlijke interpolerende kubische spline afleiden en programmeren, vergelijken met een interpolerende veelterm, en krommen tekenen.',
  intro: tex`<p>Een <b>natuurlijke interpolerende spline</b> van oneven graad \(k=2m+1\) door \((t_i,f_i)\), \(i=0,\ldots,n\), voldoet aan \(s(t_i)=f_i\) en \(s^{(j)}(a)=s^{(j)}(b)=0\) voor \(j=m+1,\ldots,2m\). Dat zijn \(n+k\) voorwaarden, evenveel als de dimensie van de splineruimte. Als \(n\ge m\) is zo'n spline uniek. Hier gaat het over het kubische geval, \(k=3\): dan is \(s''=0\) in beide eindpunten.</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · De natuurlijke kubische spline programmeren',
      stem: tex`<p>Schrijf <code>y = naturalspline(x,f,t)</code>: \(x\) en \(f\) hebben lengte \(n+1\), \(t\) bevat de \(N\) punten waarin je de spline evalueert. Maak aparte functies om het stelsel op te stellen en op te lossen, het interval van een punt \(t\) te zoeken, en de spline te evalueren. Tip: <code>diff</code>.</p>`,
      les: [['h5-splines', 'Splinefuncties']],
      delen: [
        {
          q: tex`Leid het stelsel af.`,
          a: tex`<h4>1. \(s''\) is een gebroken lijn</h4>
<p>Op \([x_{i-1},x_i]\) is \(s\) een kubische veelterm \(p_i\). Dan is \(p_i''\) lineair, en omdat \(s''\) continu is, is \(s''\) een gebroken lijn. Noem \(M_i=s''(x_i)\) en \(\Delta x_i=x_i-x_{i-1}\). Dan is</p>
$$p_i''(x)=\frac{(x-x_{i-1})M_i-(x-x_i)M_{i-1}}{\Delta x_i}.$$
<h4>2. Integreer twee keer</h4>
<p>Twee keer integreren en de constanten kiezen zodat \(p_i(x_{i-1})=f_{i-1}\) en \(p_i(x_i)=f_i\) geeft</p>
$$p_i(x)=\frac{f_i(x-x_{i-1})+f_{i-1}(x_i-x)}{\Delta x_i}+\frac{M_i}6\Bigl(\frac{(x-x_{i-1})^3}{\Delta x_i}-\Delta x_i(x-x_{i-1})\Bigr)+\frac{M_{i-1}}6\Bigl(\frac{(x_i-x)^3}{\Delta x_i}-\Delta x_i(x_i-x)\Bigr).$$
<h4>3. Eis dat \(s'\) continu is</h4>
<p>Interpolatie en de continuïteit van \(s''\) zitten er nu in. Wat overblijft is de continuïteit van \(s'\): \(p_i'(x_i)=p_{i+1}'(x_i)\) voor \(i=1,\ldots,n-1\). Uitwerken en met 6 vermenigvuldigen geeft</p>
$$\Delta x_i\,M_{i-1}+2(\Delta x_i+\Delta x_{i+1})\,M_i+\Delta x_{i+1}\,M_{i+1}=6\Bigl(\frac{f_{i+1}-f_i}{\Delta x_{i+1}}-\frac{f_i-f_{i-1}}{\Delta x_i}\Bigr).$$
<p><b>Besluit.</b> Met \(M_0=M_n=0\) (natuurlijk) zijn dat \(n-1\) vergelijkingen in \(M_1,\ldots,M_{n-1}\). De matrix is tridiagonaal, symmetrisch en strikt diagonaaldominant, dus positief definiet. Bij niet te ongelijke afstanden is ze ook goed geconditioneerd. Gauss-eliminatie zonder pivoteren (het Thomas-algoritme) lost het op in \(O(n)\) bewerkingen.</p>`,
        },
        {
          q: tex`Implementeer <code>naturalspline</code>.`,
          a: tex`${code(`
function y = naturalspline(x, f, t)
    dds = spline_stelsel(x(:), f(:));
    y = spline_evalueren(dds, x(:), f(:), t);
end

function dds = spline_stelsel(x, f)
    % geeft s''(x_0), ..., s''(x_n)
    n = length(x) - 1;
    dx = diff(x);
    C = diag(2*(dx(1:n-1) + dx(2:n))) + diag(dx(2:n-1), 1) + diag(dx(2:n-1), -1);
    df = diff(f);
    b = 6*(df(2:n)./dx(2:n) - df(1:n-1)./dx(1:n-1));
    dds = [0; C \\ b; 0];
end

function i = bepaal_interval(t, x)
    % index i met t in [x(i), x(i+1)]
    i = 1;
    while i < length(x) - 1 && x(i+1) < t
        i = i + 1;
    end
end

function y = spline_evalueren(dds, x, f, t)
    dx = diff(x);
    y = zeros(length(t), 1);
    for k = 1:length(t)
        i = bepaal_interval(t(k), x);
        a = t(k) - x(i);   c = x(i+1) - t(k);   d = dx(i);
        y(k) = (f(i+1)*a + f(i)*c)/d ...
             + dds(i+1)/6*(a^3/d - d*a) + dds(i)/6*(c^3/d - d*c);
    end
end
`)}
<p>Voor veel punten is <code>discretize(t, x)</code> of een binaire zoekmethode sneller dan de lineaire zoektocht. Voor grote \(n\) zet je \(C\) beter als ijle matrix met <code>spdiags</code>.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Spline tegenover veelterm',
      stem: tex`<p>Benader \(\cos x\) en de functie van Runge \(1/(1+25x^2)\) op \([-2,2]\) met gelijk verdeelde knooppunten. Vergelijk met de interpolerende veelterm door dezelfde punten. Tip: <code>vander</code>.</p>`,
      les: [['h5-splines', 'Splinefuncties'], ['h4-criterium', 'Benaderen met veeltermen']],
      delen: [
        {
          a: () => tex`${code(`
x = linspace(-2, 2, 11)';
f = 1 ./ (1 + 25*x.^2);
t = linspace(-2, 2, 1000)';
p = vander(x) \\ f;                 % coefficienten van de interpolerende veelterm
plot(t, naturalspline(x, f, t), t, polyval(p, t), x, f, 'o')
`)}
${oz4Runge()}
<h4>1. Vergelijk</h4>
<p>Voor \(\cos x\) zijn beide goed, want die functie is glad en varieert traag. Bij de functie van Runge slingert de veelterm aan de randen. Dat is het Runge-fenomeen, en het komt door de gelijk verdeelde punten. Meer punten maakt het erger. De spline is per stuk een lage graad en blijft daardoor dicht bij de functie.</p>
<h4>2. Toch een veelterm?</h4>
<p>Wil je toch een veelterm, neem dan de nulpunten van een Chebyshev-veelterm, geschaald naar \([-2,2]\): <code>x = 2*cos(pi*(2*(0:n)'+1)/(2*n+2))</code>. Die liggen dichter bij de randen, en de slingeringen verdwijnen.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 en 4 · Krommen tekenen',
      stem: tex`<p>Klik punten \((X_0,Y_0),\ldots,(X_n,Y_n)\) aan met <code>click</code>. Neem als parameter \(t_j=j/n\) en bepaal de interpolerende splines \(x(t)\) door \((t_j,X_j)\) en \(y(t)\) door \((t_j,Y_j)\).</p>
<ol type="a"><li>Teken een Griekse letter die je niet als \(y=f(x)\) kan schrijven en benader ze met splines.</li><li>Vergelijk met de kleinstekwadratenveelterm en de interpolerende veelterm uit oefenzitting 3.</li></ol>
<p>Schrijf daarna je voornaam met interpolerende splines (opgave 4).</p>`,
      les: [['h5-splines', 'Splinefuncties']],
      delen: [
        {
          a: tex`${code(`
[X, Y] = click;
n = length(X) - 1;
tj = (0:n)' / n;
tt = linspace(0, 1, 500)';
xs = naturalspline(tj, X(:), tt);
ys = naturalspline(tj, Y(:), tt);
plot(X, Y, 'o', xs, ys, '-')
`)}
<h4>1. Een letter als kromme</h4>
<p>Een letter zoals \(\alpha\) of \(\varphi\) kruist zichzelf, dus ze is geen grafiek van een functie. Als kromme \((x(t),y(t))\) lukt het wel.</p>
<p>De spline gaat vloeiend door alle punten. De interpolerende veelterm slingert sterk, vooral aan het begin en einde van de letter, om dezelfde reden als bij Runge: gelijk verdeelde parameterwaarden. De kleinstekwadratenveelterm slingert minder, maar gaat niet door de punten en rondt scherpe bochten af.</p>
<h4>2. Je naam</h4>
<p>Voor je naam teken je elke letter apart, of je zet een lege rij (<code>NaN</code>) tussen de letters bij het plotten. Ligt de afstand tussen de geklikte punten erg ongelijk, neem dan als parameter de cumulatieve afstand, <code>tj = [0; cumsum(hypot(diff(X), diff(Y)))]</code>. Dat geeft een gelijkmatiger kromme.</p>`,
        },
      ],
    },
  ],
});
