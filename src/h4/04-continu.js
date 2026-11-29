/* =====================================================================
   Hoofdstuk 4 · stap 4: Continue kleinste-kwadratenbenadering (§4.3)
   ===================================================================== */
lessons.push({
  id: 'h4-continu', title: 'De foutenkromme, Smith en interpolatie',
  lead: 'De fout van de beste benadering van graad n lijkt op de volgende orthogonale veelterm en wordt nul in minstens n + 1 punten. Dat suggereert een goedkope vervanger: interpoleer in de nulpunten van φₙ₊₁.',
  build(root) {
    add(root, tex`<div class="prose"><h2>De foutenkromme</h2>
<p>Met een orthogonale basis is de beste benadering van graad \(n\)</p>
$$y_n(x)=\sum_{k=0}^na_k\varphi_k(x),\qquad a_k=\frac{\int_a^bw\,f\,\varphi_k\,\mathrm dx}{\int_a^bw\,\varphi_k^2\,\mathrm dx},$$
<p>met residu \(r_n=f-y_n\). Voor gladde \(f\) dalen de \(a_k\) zeer snel naar nul. Het residu is dan in eerste benadering de eerstvolgende term:</p>
$$r_n(x)\simeq a_{n+1}\varphi_{n+1}(x). \tag{4.24}$$
<p>(De cursus schrijft hier een minteken; het juiste teken is \(+\), want \(f=y_n+a_{n+1}\varphi_{n+1}+\dots\). Voor de nulpunten maakt het niet uit.) De fout zou dus, net als \(\varphi_{n+1}\), nul worden in \(n+1\) punten van \((a,b)\). Voor continue \(f\) klopt dat altijd:</p></div>`);
    add(root, B('stelling', ' 4.3.6: interpolerende eigenschap', tex`<p>Is \(f\) continu op \([a,b]\), dan is het residu \(r_n\) van de beste benadering van graad \(n\) nul in minstens \(n+1\) punten van \((a,b)\). Met andere woorden: \(y_n\) <b>interpoleert</b> \(f\) in minstens \(n+1\) punten.</p>`));
    add(root, P(tex`<p>We tonen dat \(r_n\) minstens \(n+1\) keer van teken wisselt in \((a,b)\); door continuïteit geeft dat \(n+1\) nulpunten. Stel dat er maar \(m\le n\) tekenwissels zijn, in \(x_1\lt\dots\lt x_m\). Dan heeft</p>
$$r_n(x)\,(x-x_1)\cdots(x-x_m)$$
<p>nergens een tekenwissel, dus \(\int_a^bw\,r_n\,(x-x_1)\cdots(x-x_m)\,\mathrm dx\ne0\). Maar het residu van een beste benadering staat loodrecht op de hele benaderingsruimte (hoofdstuk 2), hier alle veeltermen van graad \(\le n\), en \(V(x)=(x-x_1)\cdots(x-x_m)\) is er zo één. Tegenspraak.</p>
<p>(Is \(r_n\equiv0\), dan is er niets te bewijzen. Het argument is hetzelfde als bij Stelling 4.2.4.)</p>`));
    add(root, B('voorbeeld', ': residu van de beste rechte bij x²', tex`<p><b>Gegeven.</b> Beste benadering van graad \(\le1\) van \(f(x)=x^2\) op \([-1,1]\), \(w\equiv1\).</p>
<h4>Uitwerking</h4>
<p>\(a=\dfrac{(x^2,1)}{(1,1)}=\tfrac13\), \(b=\dfrac{(x^2,x)}{(x,x)}=0\). Dus \(y_1=\tfrac13\) en \(r=x^2-\tfrac13\), met nulpunten \(\pm1/\sqrt3\in(-1,1)\).</p>
<p><b>Besluit.</b> Precies \(n+1=2\) nulpunten, en het residu is hier exact \(a_2\varphi_2=1\cdot(x^2-\tfrac13)\).</p>`));
    add(root, B('voorbeeld', ': interpoleren in de Legendre-nulpunten voor x²', tex`<p><b>Gegeven.</b> Interpoleer \(f(x)=x^2\) met graad \(\le1\) in de nulpunten \(\pm1/\sqrt3\) van \(\varphi_2\).</p>
<h4>Uitwerking</h4>
<p>Beide functiewaarden zijn \(\tfrac13\), dus de interpolant is \(\tfrac13\).</p>
<p><b>Besluit.</b> Hier valt interpoleren in de nulpunten van \(\varphi_{n+1}\) exact samen met de kleinste-kwadratenbenadering, omdat het residu exact een veelvoud van \(\varphi_2\) is.</p>`));
    add(root, B('voorbeeld', ' 4.4: eˣ benaderen met graad 4', tex`<p><b>Gegeven.</b> \(f(x)=e^x\) op \([-1,1]\), \(w\equiv1\), basis \(P_0,\dots,P_4\).</p>
<h4>Resultaat in de monomiale basis</h4>
$$\begin{aligned}y_4(x)={}&1.000031+0.997955\,x+0.499352\,x^2\\&+0.176139\,x^3+0.043597\,x^4.\end{aligned} \tag{4.26}$$
<h4>De foutenkromme</h4>
<p>De fout is nul in vijf punten (Stelling 4.3.6), dicht bij de nulpunten van \(P_5\), en is het grootst aan de uiteinden (ongeveer \(10^{-3}\) bij \(x=\pm1\), tegen hoogstens \(5\cdot10^{-4}\) binnenin).</p>
<h4>Ander gewicht</h4>
<p>Met \(w(x)=1/\sqrt{1-x^2}\) krijgen de uiteinden meer gewicht en wordt de fout gelijkmatiger verdeeld. De bijbehorende orthogonale veeltermen zijn de Chebyshev-veeltermen (§4.4). Probeer het in de demo hieronder.</p>`));
    add(root, B('opmerking', ' 4.2', tex`<p>Werk je op een ander interval \([a,b]\), transformeer dan eerst naar \([-1,1]\) met \(t=\dfrac{2x-a-b}{b-a}\), zodat je de bekende veeltermen en tabellen kan hergebruiken.</p>`));

    const d1 = ui.demo(root, 'Foutenkromme', 'Waar is de kleinste-kwadratenfout nul?',
      tex`Het residu \(r_n=f-y_n\) (volle lijn) en de schatting \(a_{n+1}\varphi_{n+1}\) uit (4.24) (streepjes). De punten zijn de nulpunten van \(\varphi_{n+1}\): het residu snijdt de as telkens vlak in de buurt.`);
    const c1 = add(d1, '<div class="controls"></div>'), o1 = add(d1, '<div></div>');
    const FS = { exp: ['eˣ', Math.exp], runge: ['1/(1 + 6x²)', x => 1 / (1 + 6 * x * x)], abs: ['|x|', Math.abs], sin: ['sin(3x)', x => Math.sin(3 * x)] };
    let f1 = 'exp', w1 = 'leg', n1 = 4;
    const qs = { leg: makeQuad('leg'), cheb: makeQuad('cheb') };
    const draw1 = () => {
      const q = qs[w1], st = stieltjes(q, n1 + 1), ls = lsOrtho(FS[f1][1], q, n1 + 1, st);
      const xs = linspace(-1, 1, 401), r = xs.map(x => { const v = evalOrtho(st, n1 + 1, x); let y = 0; for (let k = 0; k <= n1; k++) y += ls.a[k] * v[k]; return FS[f1][1](x) - y; });
      const est = xs.map(x => ls.a[n1 + 1] * evalOrtho(st, n1 + 1, x)[n1 + 1]);
      const J = LA.zeros(n1 + 1, n1 + 1);
      for (let k = 0; k <= n1; k++) { J[k][k] = st.alpha[k + 1]; if (k < n1) J[k][k + 1] = J[k + 1][k] = Math.sqrt(st.beta[k + 2]); }
      const z = LA.eigSym(J);
      const M = Math.max(...r.map(Math.abs)) * 1.15 || 1;
      let sc = 0; for (let i = 1; i < r.length; i++) if (r[i] * r[i - 1] < 0) sc++;
      o1.innerHTML = ui.plot({ x: [-1, 1], y: [-M, M], xlabel: 'x', height: 240,
        series: [{ pts: [[-1, 0], [1, 0]], color: 'var(--line)' }, { pts: xs.map((x, i) => [x, r[i]]), color: 'var(--accent)', label: 'rₙ(x)' },
          { pts: xs.map((x, i) => [x, est[i]]), color: 'var(--warm)', dash: '5 4', label: 'aₙ₊₁ φₙ₊₁(x)' },
          { pts: z.map(x => [x, 0]), color: 'var(--hot)', marker: true, r: 3.5, noLine: true, label: 'nulpunten φₙ₊₁' }] })
        + `<div class="readout"><span class="chip"><b>max |rₙ|</b>${fmt(Math.max(...r.map(Math.abs)), 2, 'exp')}</span><span class="chip good"><b>tekenwissels</b>${sc} (≥ ${n1 + 1})</span></div>`;
    };
    ui.select(c1, 'f', Object.keys(FS).map(k => ({ v: k, t: FS[k][0] })), v => { f1 = v; draw1(); }, 'exp');
    ui.select(c1, 'gewicht', [{ v: 'leg', t: 'Legendre: 1' }, { v: 'cheb', t: 'Chebyshev: 1/√(1 − x²)' }], v => { w1 = v; draw1(); }, 'leg');
    ui.slider(c1, { label: 'n', min: 0, max: 10, step: 1, value: 4 }, v => { n1 = v; draw1(); });
    draw1();
    ui.info(d1, 'Bij eˣ valt de schatting (4.24) bijna samen met het echte residu. Met het Chebyshev-gewicht is de fout aan de randen kleiner en zijn de toppen ongeveer even hoog. Bij |x| (niet glad) en de oneven functie sin(3x) zie je dat het aantal tekenwissels groter kan zijn dan n + 1: sommige aₖ zijn nul.');

    add(root, tex`<div class="prose"><h2>Een benadering evalueren: het schema van Smith</h2>
<p>De voor de hand liggende manier is \(y_n\) herschrijven als \(\sum c_kx^k\) en Horner toepassen. Maar die omzetting is net de slecht geconditioneerde monomiale basis die we wilden vermijden. Beter is \(y_n=\sum a_k\varphi_k\) rechtstreeks te evalueren, enkel met de \(a_k\) en de recursieparameters \(\lambda_k,\alpha_k,\beta_k\):</p>
$$\begin{aligned}b_{n+2}&=b_{n+1}=0,\\b_k&=a_k+\lambda_{k+1}(x-\alpha_{k+1})\,b_{k+1}-\lambda_{k+2}\beta_{k+2}\,b_{k+2},\\&\qquad k=n,n-1,\dots,0,\\y_n(x)&=\lambda_0\,b_0 .\end{aligned} \tag{4.29}$$
<p>Dit is het <b>rekenschema van Smith</b> (een veralgemening van Horner, ook gekend als het schema van Clenshaw).</p></div>`);
    add(root, P(tex`<p>Lees (4.29) omgekeerd, als uitdrukking voor de \(a_k\):</p>
$$a_k=b_k-\lambda_{k+1}(x-\alpha_{k+1})b_{k+1}+\lambda_{k+2}\beta_{k+2}b_{k+2}$$
<p>(met \(b_{n+1}=b_{n+2}=0\)). Vermenigvuldig met \(\varphi_k(x)\) en tel op over \(k=0,\dots,n\). Links staat \(y_n(x)\). Rechts verzamelen we per \(b_k\): de coëfficiënt van \(b_0\) is \(\varphi_0=\lambda_0\), die van \(b_1\) is \(\varphi_1-\lambda_1(x-\alpha_1)\varphi_0\), en voor \(k\ge2\)</p>
$$\varphi_k(x)-\lambda_k(x-\alpha_k)\varphi_{k-1}(x)+\lambda_k\beta_k\varphi_{k-2}(x)=0$$
<p>door de recursie (4.10). (Voor \(k=1\) is het ook nul, met \(\varphi_{-1}=0\).) Er blijft \(y_n(x)=\lambda_0b_0\).</p>`));
    add(root, B('intuitie', ': waarom achterwaarts?', tex`<p>Je kan ook eerst \(\varphi_0(x),\dots,\varphi_n(x)\) uitrekenen met de recursie en dan \(\sum a_k\varphi_k(x)\) optellen. Dat kost evenveel werk. Smith loopt achterwaarts, net als Horner, en heeft maar twee hulpgrootheden tegelijk nodig.</p>`));
    add(root, B('voorbeeld', ': Smith voor x²', tex`<p><b>Gegeven.</b> Monisch op \([-1,1]\): \(\lambda_k=1\), \(\alpha_k=0\), \(\beta_2=\tfrac13\). Omdat \(x^2=P_2+\tfrac13P_0\) is \(a_0=\tfrac13\), \(a_1=0\), \(a_2=1\).</p>
<h4>Uitwerking</h4>
<p>\(b_4=b_3=0\); \(b_2=a_2=1\); \(b_1=a_1+x\,b_2=x\); \(b_0=a_0+x\,b_1-\beta_2b_2\) \(=\tfrac13+x^2-\tfrac13=x^2\).</p>
<p><b>Besluit.</b> \(y_2(x)=x^2\). ✓ Laat je de term \(-\beta_2b_2\) weg, dan krijg je in \(x=\tfrac12\) de waarde \(\tfrac13+\tfrac14=\tfrac7{12}\) in plaats van \(\tfrac14\).</p>`));
    add(root, B('voorbeeld', ': Smith voor |x| in de klassieke Legendre-basis', tex`<p><b>Gegeven.</b> De benadering \(\tfrac12+\tfrac58P_2(x)\) van \(|x|\) (zie §4.4), met \(P_k(1)=1\): \(\lambda_0=\lambda_1=1\), \(\lambda_2=\tfrac32\), \(\alpha_k=0\), \(\beta_2=\tfrac13\). Evalueer in \(x=0\).</p>
<h4>Uitwerking</h4>
<p>\(a_0=\tfrac12\), \(a_1=0\), \(a_2=\tfrac58\). Dan \(b_2=\tfrac58\), \(b_1=a_1+\lambda_2\,x\,b_2=0\) en</p>
$$b_0=a_0+\lambda_1x\,b_1-\lambda_2\beta_2b_2=\tfrac12-\tfrac32\cdot\tfrac13\cdot\tfrac58=\tfrac3{16}.$$
<h4>Controle</h4>
<p>\(P_2(0)=-\tfrac12\), dus \(\tfrac12+\tfrac58\cdot(-\tfrac12)=\tfrac3{16}\). ✓</p>`));

    add(root, tex`<div class="prose"><h2>Een benadering van de kleinste-kwadratenbenadering</h2>
<p>De beste benadering van graad \(n\) interpoleert \(f\) in \(n+1\) punten, en volgens (4.24) liggen die dicht bij de nulpunten van \(\varphi_{n+1}\). Wat als je dan gewoon <b>interpoleert</b> in die nulpunten? Dan hoef je geen integralen uit te rekenen, en verwacht je een veelterm die weinig van de echte kleinste-kwadratenbenadering verschilt.</p></div>`);
    add(root, B('voorbeeld', ' 4.5: eˣ interpoleren in de nulpunten van P₅', tex`<p><b>Gegeven.</b> De vijf nulpunten van \(P_5\) uit Voorbeeld 4.3; interpoleer \(e^x\) met graad 4.</p>
<h4>Resultaat</h4>
$$\begin{aligned}y_4(x)={}&1.000000+0.997963\,x+0.499663\,x^2\\&+0.176126\,x^3+0.043235\,x^4.\end{aligned} \tag{4.30}$$
<h4>Vergelijking met (4.26)</h4>
<p>De coëfficiënten verschillen pas in de vierde decimaal. Ter vergelijking, Taylor: \(1,\ 1,\ 0.5,\ 0.1667,\ 0.0417\).</p>
<p><b>Besluit.</b> Interpoleren in de nulpunten van \(P_{n+1}\) is een goedkope en goede vervanger van de kleinste-kwadratenbenadering.</p>`));

    const d2 = ui.demo(root, 'Figuren 4.4 en 4.5', 'Equidistant of in de Legendre-nulpunten interpoleren?',
      tex`Maximale fout van de interpolerende veelterm van graad \(n\) op \([-1,1]\), in \(n+1\) equidistante punten en in de \(n+1\) nulpunten van \(P_{n+1}\). Ter vergelijking ook de kleinste-kwadratenbenadering (\(w\equiv1\)).`);
    const c2 = add(d2, '<div class="controls"></div>'), o2 = add(d2, '<div></div>');
    let f2 = 'runge', n2 = 10;
    const ql = qs.leg, stl = stieltjes(ql, 26);
    const draw2 = () => {
      const f = FS[f2][1], eq = [], lg = [], lsq = [];
      for (let n = 1; n <= 24; n++) {
        const xe = linspace(-1, 1, n + 1);
        eq.push([n, Math.max(maxErr(f, interp(xe, f)), 1e-17)]);
        lg.push([n, Math.max(maxErr(f, interp(legendreZeros(n + 1), f)), 1e-17)]);
        lsq.push([n, Math.max(maxErr(f, lsOrtho(f, ql, n, stl).y), 1e-17)]);
      }
      const xs = linspace(-1, 1, 301), pe = interp(linspace(-1, 1, n2 + 1), f), pl = interp(legendreZeros(n2 + 1), f);
      o2.innerHTML = ui.plot({ x: [1, 24], y: [1e-16, 1e3], ylog: true, xlabel: 'graad n', ylabel: 'max |f − p|', height: 230,
        series: [{ pts: eq, color: 'var(--hot)', dash: '4 3', marker: true, r: 2, label: 'equidistant' }, { pts: lg, color: 'var(--accent)', marker: true, r: 2, label: 'Legendre-nulpunten' },
          { pts: lsq, color: 'var(--ok)', dash: '2 3', label: 'kleinste kwadraten' }, { pts: [[n2, 1e-16], [n2, 1e3]], color: 'var(--muted)', dash: '2 4' }] })
        + ui.plot({ x: [-1, 1], y: f2 === 'runge' ? [-1, 1.6] : [-0.2, 3], xlabel: 'x', height: 200,
          series: [{ pts: xs.map(x => [x, f(x)]), color: 'var(--ink)', label: 'f' }, { pts: xs.map(x => [x, Math.max(-5, Math.min(5, pe(x)))]), color: 'var(--hot)', dash: '4 3', label: `equidistant, n = ${n2}` }, { pts: xs.map(x => [x, pl(x)]), color: 'var(--accent)', label: `Legendre, n = ${n2}` }] })
        + `<div class="readout"><span class="chip warn"><b>equidistant</b>${fmt(eq[n2 - 1][1], 2, 'exp')}</span><span class="chip good"><b>Legendre</b>${fmt(lg[n2 - 1][1], 2, 'exp')}</span><span class="chip"><b>kleinste kwadraten</b>${fmt(lsq[n2 - 1][1], 2, 'exp')}</span></div>`;
    };
    ui.select(c2, 'f', [{ v: 'exp', t: 'eˣ' }, { v: 'runge', t: '1/(1 + 6x²)' }], v => { f2 = v; draw2(); }, 'runge');
    ui.slider(c2, { label: 'n', min: 1, max: 24, step: 1, value: 10 }, v => { n2 = v; draw2(); });
    draw2();
    ui.info(d2, 'Voor 1/(1 + 6x²) groeit de fout bij equidistante punten met de graad (het Runge-verschijnsel): de interpolant slingert wild aan de randen. In de Legendre-nulpunten, die naar de randen toe dichter liggen, daalt de fout gestaag en volgt ze de kleinste-kwadratenbenadering op de voet. Bij eˣ convergeren beide, tot de afrondingsfout (≈ 10⁻¹⁵) bereikt is.');
    ui.quiz(root, { q: 'De beste benadering van graad 3 van een continue f: in hoeveel punten van (a, b) is de fout minstens nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'Stelling 4.3.6: minstens n + 1 = 4 punten, omdat het residu loodrecht staat op alle veeltermen van graad ≤ 3.' });
  },
  kern: [
    tex`Foutenkromme: \(r_n\simeq a_{n+1}\varphi_{n+1}\) (4.24); de fout lijkt op de volgende orthogonale veelterm.`,
    tex`Stelling 4.3.6: voor continue \(f\) interpoleert \(y_n\) de functie in minstens \(n+1\) punten van \((a,b)\). Bewijs: tekenwissels + \(r_n\perp\mathcal P_n\).`,
    tex`Met \(w=1/\sqrt{1-x^2}\) (Chebyshev) wordt de fout aan de randen kleiner en gelijkmatiger.`,
    tex`Smith (4.29): \(b_k=a_k+\lambda_{k+1}(x-\alpha_{k+1})b_{k+1}\) \(-\,\lambda_{k+2}\beta_{k+2}b_{k+2}\), \(y_n=\lambda_0b_0\); evalueert zonder om te zetten naar monomen.`,
    tex`Interpoleren in de nulpunten van \(\varphi_{n+1}\) benadert de kleinste-kwadratenbenadering goed en vermijdt het Runge-verschijnsel van equidistante punten.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Evalueer met Smith de benadering van graad 1 van \(x^2\) op \([-1,1]\) (\(w\equiv1\), monisch, \(a_0=\tfrac13\), \(a_1=0\)) in \(x=2\).</p>`,
      a: tex`<p>\(b_3=b_2=0\), \(b_1=a_1=0\), \(b_0=a_0+x\,b_1=\tfrac13\). Dus \(y(2)=\tfrac13\): de beste "rechte" is hier een constante.</p>` },
    { t: 'reken', q: tex`<p>Evalueer met Smith \(y=2P_0+P_1+3P_2\) (monische Legendre) in \(x=1\). Controleer rechtstreeks.</p>`,
      a: tex`<p>\(b_2=3\), \(b_1=1+1\cdot3=4\), \(b_0=2+1\cdot4-\tfrac13\cdot3=5\). Rechtstreeks: \(2+1+3(1-\tfrac13)=5\). ✓</p>` },
    { t: 'begrip', q: tex`<p>Waarom is het geen goed idee om \(y_n=\sum a_k\varphi_k\) eerst om te zetten naar \(\sum c_kx^k\) en dan met Horner te evalueren?</p>`,
      a: tex`<p>Bij die omzetting ontstaan grote coëfficiënten met wisselend teken (de monomiale basis is slecht geconditioneerd), zodat er bij de evaluatie veel opheffing optreedt. Smith werkt rechtstreeks in de stabiele orthogonale basis.</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat de kleinste-kwadratenbenadering van graad \(n\) van een continue functie de functie in minstens \(n+1\) punten interpoleert. Welke praktische benadering suggereert dit?</p>`,
      a: tex`<p>Stel \(r_n\) wisselt slechts \(m\le n\) keer van teken in \(x_1,\dots,x_m\). Dan heeft \(r_n\prod(x-x_i)\) een vast teken, dus \((r_n,\prod(x-x_i))\ne0\). Maar \(r_n\perp\mathcal P_n\) en \(\prod(x-x_i)\in\mathcal P_n\): tegenspraak. Praktisch: interpoleer in de nulpunten van \(\varphi_{n+1}\), want \(r_n\approx a_{n+1}\varphi_{n+1}\).</p>` },
  ],
});
