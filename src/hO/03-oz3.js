/* =====================================================================
   Oefenzitting 3 · Continue en discrete kleinstekwadratenbenadering
   (hoofdstuk 4 en 6). Er is geen officiële oplossing: deze uitwerking
   is zelf gemaakt en nagerekend in MATLAB.
   ===================================================================== */

/* Chebyshev-coëfficiënten van de continue benadering van graad 6 van exp(x) (ckkb in MATLAB) */
const OZ3_C_W1 = [1.26606583978938, 1.13031690163857, 0.271495261441439, 0.0443354391244639, 0.00547415454767858, 0.000541202546984981, 4.48710006544556e-05];
const OZ3_C_W2 = [1.26606587775201, 1.13031820798497, 0.271495339534077, 0.0443368498486637, 0.0054742404420937, 0.000542926311914, 4.49773229543282e-05];
function oz3Residu() {
  const xs = range(-1, 1, 401), s = 1e6;
  return fig(ui.plot({
    x: [-1, 1], y: [-9, 9], width: 560, height: 230, xticks: [-1, -0.5, 0, 0.5, 1], yticks: [-8, -4, 0, 4, 8],
    ylabel: 'residu × 10⁶', aria: 'residu van de benadering van graad 6 van e^x met twee gewichtsfuncties',
    series: [
      { pts: xs.map(x => [x, s * (Math.exp(x) - chebEval(OZ3_C_W1, x))]), color: 'var(--warm)', width: 2, label: 'w₁ = 1' },
      { pts: xs.map(x => [x, s * (Math.exp(x) - chebEval(OZ3_C_W2, x))]), color: 'var(--accent)', width: 2, label: 'w₂ = 1/√(1−x²)' },
    ],
  }), tex`Residu \(e^x-y_6(x)\), vermenigvuldigd met \(10^6\). Beide hebben 7 nulpunten. Met \(w_1\) is de fout aan de randen het grootst (\(8.2\cdot10^{-6}\)), met \(w_2\) is ze gelijkmatiger verdeeld (maximaal \(3.4\cdot10^{-6}\)).`);
}

/* maximaal residu in de 50 punten, monomiale basis, kkb1 en kkb2 (MATLAB) */
const OZ3_MAXRES = [[1, 0.4276, 0.4276], [2, 0.07611, 0.07611], [3, 0.009774, 0.009774], [4, 9.695e-4, 9.695e-4], [5, 7.759e-5, 7.759e-5], [6, 5.161e-6, 5.161e-6], [7, 2.915e-7, 2.915e-7], [8, 1.422e-8, 1.422e-8], [9, 7.657e-10, 7.656e-10], [10, 3.909e-11, 3.904e-11], [11, 1.686e-12, 2.162e-12], [12, 6.35e-14, 7.50e-13], [13, 2.78e-15, 1.27e-12], [14, 1.22e-15, 2.40e-12], [15, 1.33e-15, 2.77e-12], [16, 1.33e-15, 1.60e-11], [17, 8.88e-16, 1.63e-11], [18, 1.78e-15, 4.78e-11], [19, 1.78e-15, 2.55e-10], [20, 2.22e-15, 3.89e-10]];
function oz3MaxRes() {
  return fig(ui.plot({
    x: [0, 21], y: [1e-16, 1], ylog: true, width: 560, height: 240, xticks: [1, 5, 10, 15, 20], yticks: [-15, -12, -9, -6, -3, 0],
    xlabel: 'graad n', ylabel: 'max. residu', aria: 'maximaal residu als functie van de graad voor kkb1 en kkb2',
    series: [
      { pts: OZ3_MAXRES.map(r => [r[0], r[2]]), color: 'var(--hot)', width: 2, marker: true, label: 'kkb2 (normaalstelsel)' },
      { pts: OZ3_MAXRES.map(r => [r[0], r[1]]), color: 'var(--accent)', width: 2, marker: true, label: 'kkb1 (overgedetermineerd stelsel)' },
    ],
  }), tex`Benadering van \(e^x\) in 50 gelijk verdeelde punten, monomiale basis. Tot graad 10 vallen beide lijnen samen. Daarna gaat kkb1 naar de machineprecisie, terwijl kkb2 vastloopt rond \(10^{-12}\) en weer stijgt.`);
}

/* aandeel AB InBev, elke vierde notering, met de kleinstekwadratenveeltermen van graad 1, 3 en 6 */
const OZ3_AB = [[1, 34.19], [7, 33.24], [11, 35.40], [17, 35.18], [23, 36.24], [29, 35.50], [36, 36.51], [43, 36.61], [49, 35.30], [53, 35.00], [59, 33.99], [65, 35.31], [71, 36.69], [77, 34.77], [81, 36.16], [87, 37.34], [93, 37.02], [99, 37.60], [105, 35.85], [109, 36.90], [115, 37.99], [121, 38.16], [127, 37.66], [135, 38.25], [141, 37.73], [147, 36.55], [151, 36.84], [157, 36.59], [163, 36.94], [169, 38.88], [175, 38.65], [179, 38.17], [185, 39.49], [191, 39.70], [197, 39.33], [203, 41.00], [207, 41.25], [213, 40.27], [219, 39.74], [225, 40.07], [231, 41.73], [235, 41.09], [241, 42.00], [247, 41.52], [253, 41.46], [259, 39.60], [263, 41.95], [269, 40.76], [275, 40.06], [281, 41.05], [287, 42.87], [291, 42.99], [297, 42.98], [303, 41.85], [309, 43.30], [315, 41.99], [319, 44.00], [325, 44.97], [331, 44.69], [337, 45.09], [343, 45.22], [347, 43.58], [353, 43.25], [359, 43.39], [365, 43.78]];
const OZ3_AB_FIT = { 1: [39.26275958, 5.25620266], 3: [39.39571776, 5.101309604, 0.4094404988, -0.2669260937], 6: [39.29087661, 5.067271518, 0.1775079871, -0.2954763289, -0.3537917223, -0.03183161058, -0.3669608042] };
function oz3Aandeel() {
  const u = d => 2 * (d - 1) / 364 - 1, ds = range(1, 420, 300);
  return fig(ui.plot({
    x: [0, 420], y: [30, 50], width: 560, height: 250, xticks: [0, 100, 200, 300, 375], yticks: [30, 35, 40, 45, 50],
    xlabel: 'dag', ylabel: 'koers (€)', aria: 'koers van het aandeel met drie veeltermbenaderingen, doorgetrokken na de laatste notering',
    series: [
      { pts: OZ3_AB, noLine: true, marker: true, r: 2.6, color: 'var(--muted)', label: 'koers (elke 4e notering)' },
      { pts: ds.map(d => [d, chebEval(OZ3_AB_FIT[1], u(d))]), color: 'var(--accent)', width: 2, label: 'graad 1' },
      { pts: ds.map(d => [d, chebEval(OZ3_AB_FIT[3], u(d))]), color: 'var(--warm)', width: 2, label: 'graad 3' },
      { pts: ds.map(d => [d, chebEval(OZ3_AB_FIT[6], u(d))]), color: 'var(--hot)', width: 2, label: 'graad 6' },
      { pts: [[365, 30], [365, 50]], color: 'var(--line)', width: 1, dash: '3 3' },
    ],
  }), tex`Rechts van dag 365 (stippellijn) is er geen data meer. Op dag 375 geven de drie veeltermen 44.8, 44.9 en 42.3 euro. Verder weg lopen ze snel uiteen.`);
}

ozLes({
  id: 'hO-oz3',
  title: 'Oefenzitting 3 · Kleinstekwadratenveeltermen',
  lead: 'Continue en discrete kleinstekwadratenbenadering in MATLAB, overgedetermineerd stelsel tegenover normaalstelsel, en toepassingen: een kromme, een integraal en afgeleide, arcsin en een aandelenkoers.',
  intro: tex`<p>Bij deze oefenzitting is er geen officiële oplossing. Deze uitwerking is zelf gemaakt en de getallen zijn nagerekend in MATLAB. Bij opgaves met toeval of met aanklikken kunnen je eigen getallen wat verschillen.</p>
<p>Herinnering. Bij de <b>continue</b> benadering van graad \(n\) zoek je \(y_n=\sum_{k=0}^nc_kp_k\) die \(\int_{-1}^1w(x)\bigl(f(x)-y(x)\bigr)^2dx\) minimaliseert. Bij de <b>discrete</b> benadering minimaliseer je \(\sum_{i=1}^Nw_i\bigl(f_i-y(x_i)\bigr)^2\) over meetpunten \((x_i,f_i)\).</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · De continue benadering, ckkb',
      stem: tex`<p>Schrijf <code>c = ckkb(f,w,n)</code> die de coëfficiënten van de continue kleinstekwadratenbenadering geeft ten opzichte van de Chebyshev-basis. Gebruik <code>maak_chebyshev_polynomen</code> en <code>bereken_grammatrix</code> uit oefenzitting 2. Benader \(e^x\) en de functie van Runge \(1/(1+25x^2)\) met \(n=1,\ldots,5\).</p>`,
      les: [['h4-continu', 'Continue benadering'], ['h4-orthogonaal', 'Orthogonale veeltermen']],
      delen: [
        {
          a: tex`<h4>1. Stel het normaalstelsel op</h4>
<p>Het normaalstelsel is \(Gc=b\) met \(g_{ij}=(p_i,p_j)\) en \(b_i=(f,p_i)\). De grammatrix heb je al. Het rechterlid is nog een integraal per basisfunctie.</p>
${code(`
function c = ckkb(f, w, n)
    T = maak_chebyshev_polynomen(n);
    G = bereken_grammatrix(T, w);
    b = zeros(n+1, 1);
    for i = 1:n+1
        b(i) = integral(@(x) w(x) .* f(x) .* T{i}(x), -1, 1);
    end
    c = G \\ b;
end
`)}
<p>Met \(w=1/\sqrt{1-x^2}\) is \(G\) diagonaal, en dan is gewoon \(c_k=(f,T_k)/(T_k,T_k)\). De gewichtsfunctie geef je mee als <code>@(x) 1./sqrt(1-x.^2)</code>. <code>integral</code> komt overweg met de singulariteit aan de randen.</p>
<h4>2. Bekijk het residu</h4>
<p>Het maximale residu op \([-1,1]\), met \(w=1/\sqrt{1-x^2}\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(n\)</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
<tr><td>\(e^x\)</td><td>3.2e-1</td><td>5.0e-2</td><td>6.1e-3</td><td>5.9e-4</td><td>4.8e-5</td></tr>
<tr><td>Runge</td><td>8.0e-1</td><td>5.4e-1</td><td>5.4e-1</td><td>3.6e-1</td><td>3.6e-1</td></tr></tbody></table></div>
<p><b>Besluit.</b> Voor \(e^x\) win je bij elke graad ongeveer een cijfer. De functie van Runge is moeilijk: ze heeft een smalle piek in 0. Omdat ze even is, zijn de coëfficiënten van de oneven \(T_k\) nul en helpt een oneven graad niet.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · De discrete benadering, kkb1 en kkb2',
      stem: tex`<p>Schrijf functies voor de discrete kleinstekwadratenbenadering in de monomiale, Legendre- en Chebyshev-basis.</p>`,
      les: [['h6-discreet', 'Discrete benadering'], ['h4-recursie', 'Recursiebetrekkingen']],
      delen: [
        {
          q: tex`Vul <code>evalueer_monomiaal_polynomen</code>, <code>evalueer_legendre_polynomen</code> en <code>evalueer_chebyshev_polynomen</code> aan. Ze geven een matrix met in kolom \(k+1\) de waarden van \(p_k\) in de punten \(x\). Gebruik de drietermsrecursies.`,
          a: tex`<p>De recursies zijn \(x^k=x\cdot x^{k-1}\), \(T_k=2xT_{k-1}-T_{k-2}\) en, voor Legendre, \(kP_k=(2k-1)xP_{k-1}-(k-1)P_{k-2}\). Je rekent zo alle kolommen uit met één puntsgewijze bewerking per kolom.</p>
${code(`
function A = evalueer_monomiaal_polynomen(x, n)
    x = x(:);
    A = ones(length(x), n+1);
    for k = 2:n+1
        A(:,k) = x .* A(:,k-1);
    end
end

function A = evalueer_chebyshev_polynomen(x, n)
    x = x(:);
    A = ones(length(x), n+1);
    if n >= 1, A(:,2) = x; end
    for k = 3:n+1
        A(:,k) = 2*x .* A(:,k-1) - A(:,k-2);
    end
end

function A = evalueer_legendre_polynomen(x, n)
    x = x(:);
    A = ones(length(x), n+1);
    if n >= 1, A(:,2) = x; end
    for k = 2:n                       % kolom k+1 bevat P_k
        A(:,k+1) = ((2*k-1)*x .* A(:,k) - (k-1)*A(:,k-1)) / k;
    end
end
`)}`,
        },
        {
          q: tex`Schrijf <code>c = kkb1(x,f,w,n,basis)</code> die het overgedetermineerde stelsel met <code>&#92;</code> oplost.`,
          a: tex`<p>Het gewogen probleem is \(\min_c\|D(Ac-f)\|_2\) met \(D=\operatorname{diag}(\sqrt{w_i})\). <code>&#92;</code> lost een overgedetermineerd stelsel op met een QR-factorisatie.</p>
${code(`
function A = basismatrix(x, n, basis)
    if strcmp(basis, "monomiaal")
        A = evalueer_monomiaal_polynomen(x, n);
    elseif strcmp(basis, "chebyshev")
        A = evalueer_chebyshev_polynomen(x, n);
    elseif strcmp(basis, "legendre")
        A = evalueer_legendre_polynomen(x, n);
    else
        error("not implemented")
    end
end

function c = kkb1(x, f, w, n, basis)
    D = diag(sqrt(w(:)));
    A = D * basismatrix(x, n, basis);
    b = D * f(:);
    c = A \\ b;
end
`)}`,
        },
        {
          q: tex`Schrijf <code>c = kkb2(x,f,w,n,basis)</code> die het normaalstelsel oplost.`,
          a: tex`${code(`
function c = kkb2(x, f, w, n, basis)
    D = diag(sqrt(w(:)));
    A = D * basismatrix(x, n, basis);
    b = D * f(:);
    c = (A' * A) \\ (A' * b);
end
`)}`,
        },
        {
          q: tex`Vul <code>evalueer_polynoom(c,x,basis)</code> aan.`,
          a: tex`<p>\(y_n(x)=\sum_kc_kp_k(x)\) is de matrix met basiswaarden maal \(c\).</p>
${code(`
function pp = evalueer_polynoom(c, x, basis)
    pp = basismatrix(x, length(c)-1, basis) * c(:);
end
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 3 · Een numeriek experiment met \\(e^x\\)',
      stem: tex`<p>Benader \(f(x)=e^x\) op \([-1,1]\), met gewichtsfuncties \(w_1=1\) en \(w_2=1/\sqrt{1-x^2}\).</p>`,
      les: [['h4-continu', 'Continue benadering'], ['h6-discreet', 'Discrete benadering']],
      delen: [
        {
          q: tex`Maak met <code>ckkb</code> een continue benadering van graad 6 voor \(w_1\) en \(w_2\), in de Chebyshev-basis. Plot het residu. Welk effect heeft \(w_2\)? Hoeveel nulpunten heeft het residu?`,
          a: () => tex`${code(`
c1 = ckkb(@exp, @(x) 1 + 0*x, 6);
c2 = ckkb(@exp, @(x) 1./sqrt(1-x.^2), 6);
xx = linspace(-1, 1, 1000)';
plot(xx, exp(xx) - evalueer_polynoom(c1, xx, "chebyshev"), ...
     xx, exp(xx) - evalueer_polynoom(c2, xx, "chebyshev"))
`)}
${oz3Residu()}
<h4>1. Waarom 7 nulpunten?</h4>
<p>Het residu heeft 7 nulpunten, één meer dan de graad. Dat moet zo. Het residu staat loodrecht op alle veeltermen van graad 6. Had het maar \(k\le6\) tekenwisselingen, dan kon je een veelterm van graad \(k\) maken met hetzelfde teken als het residu, en het scalair product ervan zou niet nul zijn.</p>
<h4>2. Effect van \(w_2\)</h4>
<p>\(w_2\) wordt groot aan de randen, dus fouten daar wegen zwaarder. Het residu wordt aan de randen kleiner en in het midden iets groter. Het slingert met bijna gelijke amplitude, zoals bij de beste benadering in de maximumnorm. De maximale fout daalt van \(8.2\cdot10^{-6}\) naar \(3.4\cdot10^{-6}\).</p>`,
        },
        {
          q: tex`Benader \(f\) met <code>kkb1</code> en <code>kkb2</code> met graad 12 in 50 gelijk verdeelde punten en \(w_1\), in de monomiale basis. Welke functie geeft het beste resultaat?`,
          a: tex`${code(`
x = linspace(-1, 1, 50)';  f = exp(x);  w = ones(50, 1);
ca = kkb1(x, f, w, 12, "monomiaal");
cb = kkb2(x, f, w, 12, "monomiaal");
`)}
<p><b>Antwoord.</b> kkb1 is het best. De maximale fout op \([-1,1]\) is \(7.3\cdot10^{-14}\) met kkb1 en \(7.6\cdot10^{-13}\) met kkb2, tien keer slechter.</p>
<p>De matrix \(A\) heeft hier \(\kappa(A)\approx1.6\cdot10^4\). Het normaalstelsel heeft \(\kappa(A^TA)=\kappa(A)^2\approx2.7\cdot10^8\). kkb2 verliest daardoor ongeveer vier cijfers meer dan kkb1.</p>`,
        },
        {
          q: tex`Herhaal met de Legendre-basis.`,
          a: tex`<p>Nu geven kkb1 en kkb2 allebei ongeveer \(7\cdot10^{-14}\). De Legendre-veeltermen zijn op 50 gelijk verdeelde punten bijna orthogonaal, en \(\kappa(A)\approx4.9\). Dan is ook \(\kappa(A^TA)\approx24\) klein en kost het normaalstelsel niets. De benaderende veelterm is dezelfde, alleen in een andere basis geschreven. De basis bepaalt hoe nauwkeurig je hem kan uitrekenen.</p>`,
        },
        {
          q: tex`Plot voor kkb1 en kkb2 het maximale residu in de 50 punten als functie van \(n=1,\ldots,20\). Bij welke graad is het kleinst?`,
          a: () => tex`${oz3MaxRes()}
<p><b>Besluit.</b> Met kkb1 is het residu vanaf graad 13 op machineprecisie, rond \(10^{-15}\). Met kkb2 is het het kleinst bij graad 11 (\(2\cdot10^{-12}\)). Daarna stijgt het, omdat het conditiegetal van \(A^TA\) met de graad blijft groeien. In de Legendre-basis hebben kkb1 en kkb2 dit probleem niet en zakken ze allebei naar \(10^{-15}\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 4 · Een kromme benaderen',
      stem: tex`<p>Een kromme \((x(t),y(t))\), \(t\in[a,b]\), benader je door twee veeltermen \((f_n(t),g_m(t))\). Benader het cijfer 6. Klik punten aan met <code>click</code> en neem <code>t = linspace(-1,1,N)</code>.</p>`,
      les: [['h6-discreet', 'Discrete benadering']],
      delen: [
        {
          a: tex`<h4>1. Benader \(x\) en \(y\) apart</h4>
<p>Benader \(x\) en \(y\) apart als functie van dezelfde parameter \(t\). Gebruik kkb1, want het normaalstelsel wordt snel slecht geconditioneerd bij hogere graad. Neem de Chebyshev-basis omdat \(t\in[-1,1]\).</p>
${code(`
[xi, yi] = click;                 % klik de 6 aan, rechtsklik om te stoppen
N = length(xi);
t = linspace(-1, 1, N)';
w = ones(N, 1);
n = 10;
cx = kkb1(t, xi(:), w, n, "chebyshev");
cy = kkb1(t, yi(:), w, n, "chebyshev");
tt = linspace(-1, 1, 500)';
plot(xi, yi, 'o', evalueer_polynoom(cx, tt, "chebyshev"), ...
                  evalueer_polynoom(cy, tt, "chebyshev"), '-')
`)}
<h4>2. Kies punten en graad</h4>
<p>Klik genoeg punten aan, minstens een stuk of twintig, en verhoog de graad tot de vorm goed is. Een 6 heeft een scherpe bocht bovenaan en een lus onderaan. Een te lage graad rondt die af, een te hoge graad gaat tussen de punten slingeren. Het is natuurlijker om \(t\) te laten toenemen met de afstand tussen opeenvolgende punten in plaats van gelijk verdeeld.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Een integraal en een afgeleide benaderen',
      stem: tex`<p>Op \([-1,1]\) bekijken we</p>
$$f(x)=\int_1^{x+2}\frac{e^{-t}}t\,dt,\qquad F=\int_{-1}^1f(x)\,dx,\qquad g(x)=f'(x)=\frac{e^{-x-2}}{x+2}.$$`,
      les: [['h6-discreet', 'Discrete benadering']],
      delen: [
        {
          q: tex`Hoe evalueer je \(f\) met <code>expint</code>?`,
          a: tex`<p><code>expint(z)</code> geeft \(E_1(z)=\int_z^\infty\frac{e^{-t}}t\,dt\). Dan is</p>
$$f(x)=\int_1^\infty\frac{e^{-t}}tdt-\int_{x+2}^\infty\frac{e^{-t}}tdt=E_1(1)-E_1(x+2).$$
${code(`
f = @(x) expint(1) - expint(x + 2);
g = @(x) exp(-x-2) ./ (x + 2);
`)}`,
        },
        {
          q: tex`Kan het residu vanaf een bepaalde graad in elk punt (theoretisch) nul worden? Wat betekent dat?`,
          a: tex`<p><b>Antwoord.</b> Ja, vanaf graad \(n=N-1\). Een veelterm van graad \(N-1\) heeft \(N\) coëfficiënten en kan dus door alle \(N\) punten gaan. Dan is de kleinstekwadratenbenadering de interpolerende veelterm en is het residu in de meetpunten nul.</p>
<p>Dat betekent niet dat \(f\) een veelterm is, en ook niet dat de fout tussen de punten nul is. Je benadert niet meer, je interpoleert.</p>
<p>Bij gelijk verdeelde punten slingert zo'n veelterm sterk aan de randen, en ruis op de data wordt volledig overgenomen. In de praktijk kan het numeriek ook niet: een monomiale matrix met 1000 kolommen is hopeloos slecht geconditioneerd.</p>`,
        },
        {
          q: tex`Benader \(f\) met \(N=1000\) punten, <code>x = linspace(-1,1,1000)'</code> en \(w=1\), voor verschillende graden. Gebruik die benaderingen om \(F\) te berekenen op 6 beduidende cijfers.`,
          a: tex`<h4>1. Integreer de veelterm exact</h4>
<p>Een veelterm kan je exact integreren. In de monomiale basis is</p>
$$\int_{-1}^1\sum_kc_kx^k\,dx=\sum_{k\text{ even}}\frac{2c_k}{k+1}.$$
${code(`
x = linspace(-1, 1, 1000)';  fx = f(x);  w = ones(1000, 1);
for n = 1:10
    c = kkb1(x, fx, w, n, "monomiaal");
    k = (0:n)';
    Fn = sum(c .* (1 - (-1).^(k+1)) ./ (k+1));
    fprintf('n=%2d  F = %.10f\\n', n, Fn);
end
`)}
<div class="scroll-x"><table class="data"><thead><tr><th>\(n\)</th><th>\(F_n\)</th><th>fout</th></tr></thead><tbody>
<tr><td>2</td><td>0.3009056110</td><td>8.7e-6</td></tr>
<tr><td>4</td><td>0.3009137310</td><td>5.6e-7</td></tr>
<tr><td>6</td><td>0.3009142526</td><td>3.5e-8</td></tr>
<tr><td>8</td><td>0.3009142849</td><td>2.2e-9</td></tr>
<tr><td>10</td><td>0.3009142870</td><td>1.4e-10</td></tr></tbody></table></div>
<p><b>Besluit.</b> \(F\approx0.300914\). Verhoog de graad tot de eerste 6 cijfers niet meer veranderen: vanaf \(n=4\) is dat zo.</p>
<p>De fout is hier berekend ten opzichte van <code>integral(f,-1,1)</code>. Een oneven graad helpt niet: de extra oneven term integreert tot nul.</p>`,
        },
        {
          q: tex`Benader op dezelfde manier \(f'\) en vergelijk met \(g\). Geef de maximale relatieve fout. Is dat nauwkeuriger dan de integraal?`,
          a: tex`<h4>1. Leid de veelterm af</h4>
<p>Leid de veelterm af: \(y_n'(x)=\sum_{k\ge1}kc_kx^{k-1}\).</p>
${code(`
dc = c(2:end) .* (1:n)';                 % coefficienten van de afgeleide
xx = linspace(-1, 1, 10000)';
dp = evalueer_monomiaal_polynomen(xx, n-1) * dc;
max(abs(dp - g(xx)) ./ abs(g(xx)))
`)}
<div class="scroll-x"><table class="data"><thead><tr><th>\(n\)</th><th>4</th><th>6</th><th>8</th><th>10</th><th>12</th></tr></thead><tbody>
<tr><td>max. relatieve fout op \(f'\)</td><td>7.0e-1</td><td>8.3e-2</td><td>8.4e-3</td><td>8.0e-4</td><td>7.2e-5</td></tr>
<tr><td>fout op \(F\)</td><td>5.6e-7</td><td>3.5e-8</td><td>2.2e-9</td><td>1.4e-10</td><td>9.2e-12</td></tr></tbody></table></div>
<h4>2. Waar komt het verschil vandaan?</h4>
<p>Bij integreren middelen de fouten van de benadering uit, want het residu wisselt vaak van teken. Bij afleiden worden ze uitvergroot: een kleine fout die snel slingert, heeft een grote afgeleide. Het ergst is het aan de rand \(x=1\), waar \(g\) klein is en de relatieve fout dus groot.</p>
<p><b>Besluit.</b> Integreren is veel nauwkeuriger dan afleiden.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 6 · Een veelterm voor arcsin',
      stem: tex`<p>Zoek een veeltermbenadering voor \(\arcsin x\) op \([0,1]\). Probeer gewichtsfuncties en verschillende liggingen van de meetpunten. Vergelijk met een benadering van de vorm</p>
$$\arcsin x\approx\frac\pi2-\sqrt{1-x}\,\bigl(a_0+a_1x+a_2x^2+\cdots\bigr).$$`,
      les: [['h6-discreet', 'Discrete benadering']],
      delen: [
        {
          a: tex`<h4>1. Waarom een gewone veelterm faalt</h4>
<p>Breng eerst \([0,1]\) naar \([-1,1]\) met \(x=(u+1)/2\), zodat de Chebyshev-basis goed werkt. Een gewone veelterm heeft het moeilijk, want \(\arcsin\) heeft in \(x=1\) een verticale raaklijn: \(\frac{d}{dx}\arcsin x=1/\sqrt{1-x^2}\to\infty\). Geen veelterm kan dat volgen, hoe je de punten of gewichten ook kiest.</p>
<h4>2. Haal de wortel eruit</h4>
<p>Voor de tweede vorm benader je \(h(x)=\bigl(\frac\pi2-\arcsin x\bigr)/\sqrt{1-x}\). Die functie is glad op heel \([0,1]\), met \(h(1)=\sqrt2\). Het wortelgedrag zit nu in de factor \(\sqrt{1-x}\), en de veelterm hoeft alleen nog het gladde deel te volgen.</p>
${code(`
N = 100;
u = cos(pi*(2*(1:N)' - 1)/(2*N));        % chebyshevpunten in [-1,1]
x = (u + 1)/2;
c1 = kkb1(u, asin(x), ones(N,1), n, "chebyshev");          % rechtstreeks
h  = (pi/2 - asin(x)) ./ sqrt(1 - x);
c2 = kkb1(u, h, ones(N,1), n, "chebyshev");                % tweede vorm
% evalueren: asin(x) ~ pi/2 - sqrt(1-x) .* evalueer_polynoom(c2, u, "chebyshev")
`)}
<h4>3. Vergelijk de fouten</h4>
<p>Maximale fout op \([0,1]\), met 100 punten:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>graad</th><th>rechtstreeks, gelijk verdeeld</th><th>rechtstreeks, Chebyshev</th><th>tweede vorm, Chebyshev</th></tr></thead><tbody>
<tr><td>4</td><td>1.2e-1</td><td>1.0e-1</td><td>9.6e-6</td></tr>
<tr><td>8</td><td>4.3e-2</td><td>5.3e-2</td><td>3.6e-9</td></tr>
<tr><td>12</td><td>2.9e-2</td><td>3.6e-2</td><td>1.8e-12</td></tr></tbody></table></div>
<p><b>Besluit.</b> De rechtstreekse benadering wint bij hogere graad weinig, en de punten of gewichten veranderen daar niet veel aan. De fout zit vooral bij \(x=1\). De tweede vorm wint bij elke graad bijna een cijfer en is dus veruit de beste. Het idee is algemeen: haal een gekende singulariteit eruit en benader alleen wat glad is.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 7 · Een aandelenkoers extrapoleren',
      stem: tex`<p><code>abinbev.mat</code> bevat de koers van het aandeel AB InBev van 24 november 2009 (dag 1) tot 23 november 2010 (dag 365), niet voor elke dag. Voorspel met een kleinstekwadratenveelterm de koers op 3 december 2010. Wat gebeurt er op langere termijn? Heb je vertrouwen in je voorspelling?</p>`,
      les: [['h6-discreet', 'Discrete benadering'], ['h7-overfitting', 'Overfitting']],
      delen: [
        {
          a: () => tex`<h4>1. Herschaal de dagen</h4>
<p>3 december 2010 is dag 375. Breng de dagen naar \([-1,1]\) en benader in de Chebyshev-basis met kkb1.</p>
${code(`
load abinbev.mat                  % data: kolom 1 = dag, kolom 2 = koers
t = data(:,1);  y = data(:,2);
u = 2*(t - 1)/364 - 1;            % dag 1 -> -1, dag 365 -> 1
uq = 2*(375 - 1)/364 - 1;         % dag 375 ligt buiten [-1,1]
for n = 1:8
    c = kkb1(u, y, ones(size(y)), n, "chebyshev");
    fprintf('n=%d  dag 375: %.2f\\n', n, evalueer_polynoom(c, uq, "chebyshev"));
end
`)}
<div class="scroll-x"><table class="data"><thead><tr><th>graad</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>
<tr><td>dag 375 (€)</td><td>44.81</td><td>45.45</td><td>44.87</td><td>44.38</td><td>44.25</td><td>42.25</td><td>40.96</td><td>38.13</td></tr>
<tr><td>dag 465 (€)</td><td>47.41</td><td>49.10</td><td>46.13</td><td>41.04</td><td>38.53</td><td>−43.96</td><td>−150.48</td><td>−614.23</td></tr></tbody></table></div>
${oz3Aandeel()}
<h4>2. Lees de voorspellingen</h4>
<p>Een lage graad volgt de algemene stijging en voorspelt rond 44 à 45 euro, ongeveer de laatste koers. Hogere graden volgen de schommelingen beter binnen het jaar, maar lopen buiten het interval snel weg. Na drie maanden voorspelt graad 6 al een negatieve koers, wat onmogelijk is.</p>
<p><b>Besluit.</b> Weinig vertrouwen. Hoogstens een rechte geeft een grove trend voor heel korte termijn.</p>
<p>Extrapoleren met veeltermen is gevaarlijk: buiten het interval wordt een veelterm gedomineerd door zijn hoogste macht, en die heeft niets met het aandeel te maken. De residuen zijn ook ongeveer 1 euro groot, terwijl de voorspellingen binnen 10 dagen al meer dan 2 euro verschillen naargelang de graad. Een koers hangt bovendien af van nieuws dat niet in de data zit.</p>`,
        },
      ],
    },
  ],
});
