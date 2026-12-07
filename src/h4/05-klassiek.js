/* =====================================================================
   Hoofdstuk 4 · stap 5: Klassieke orthogonale veeltermen en minimax (§4.4)
   ===================================================================== */
lessons.push({
  id: 'h4-klassiek', title: 'Legendre, Chebyshev en minimax',
  lead: 'Voor enkele vaste gewichten zijn de orthogonale veeltermen klassiek en bekend. Chebyshev is de nuttigste: de kleinste-kwadratenbenadering in die basis is bijna de beste benadering in de maximumnorm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>De klassieke families</h2>
<p>Voor enkele keuzes van interval en gewicht hebben de orthogonale veeltermen een eigen naam en een uitgebreide theorie:</p>
<div class="scroll-x"><table class="data"><tr><th>familie</th><th>interval</th><th>gewicht w(x)</th></tr>
<tr><td>Jacobi \(P_k^{(\alpha,\beta)}\)</td><td>\([-1,1]\)</td><td>\((1-x)^\alpha(1+x)^\beta\), \(\alpha,\beta\gt-1\)</td></tr>
<tr><td>Laguerre \(L_k^{(\alpha)}\)</td><td>\([0,\infty)\)</td><td>\(x^\alpha e^{-x}\), \(\alpha\gt-1\)</td></tr>
<tr><td>Hermite \(H_k\)</td><td>\((-\infty,\infty)\)</td><td>\(e^{-x^2}\)</td></tr></table></div>
<p>Bijzondere Jacobi-veeltermen:</p>
<ul><li>\(\alpha=\beta\): Gegenbauer- of ultrasferische veeltermen;</li>
<li>\(\alpha=\beta=0\): <b>Legendre</b> \(P_k\);</li>
<li>\(\alpha=\beta=-\tfrac12\): <b>Chebyshev</b> van de eerste soort \(T_k\);</li>
<li>\(\alpha=\beta=\tfrac12\): Chebyshev van de tweede soort \(U_k\).</li></ul>
<h2>Legendre-veeltermen</h2></div>`);
    add(root, B('definitie', ' 4.4.1: Legendre-veeltermen', tex`<p>De orthogonale veeltermen \(P_0,P_1,P_2,\dots\) voor \(w\equiv1\) op \([-1,1]\), genormaliseerd met \(P_k(1)=1\).</p>`));
    add(root, tex`<div class="prose"><p>Ze voldoen aan de klassieke recursie (een geval van Stelling 4.2.3)</p>
$$P_k(x)=\frac{2k-1}k\,x\,P_{k-1}(x)-\frac{k-1}k\,P_{k-2}(x), \tag{4.32}$$
<p>en hebben norm \(\int_{-1}^1P_k^2\,\mathrm dx=\dfrac2{2k+1}\). Met \(P_0=1\), \(P_1=x\) geeft \(k=2\): \(P_2=\tfrac12(3x^2-1)\), dus de monische \(x^2-\tfrac13\) maal \(\tfrac32\). Verder \(P_3=\tfrac12(5x^3-3x)\) en \(P_4=\tfrac18(35x^4-30x^2+3)\).</p></div>`);
    add(root, B('voorbeeld', ': x² en |x| in de Legendre-basis', tex`<p><b>Gegeven.</b> \(\|P_0\|^2=2\), \(\|P_1\|^2=\tfrac23\), \(\|P_2\|^2=\tfrac25\).</p>
<h4>1. f(x) = x²</h4>
<p>\(a_0=\tfrac{2/3}2=\tfrac13\), \(a_1=0\), \((x^2,P_2)=\tfrac12\bigl(3\cdot\tfrac25-\tfrac23\bigr)=\tfrac4{15}\), dus \(a_2=\dfrac{4/15}{2/5}=\tfrac23\). Controle: \(\tfrac13+\tfrac23\cdot\tfrac12(3x^2-1)=x^2\). ✓</p>
<h4>2. f(x) = |x|, graad 2</h4>
<p>De oneven coëfficiënten zijn nul. \(\int_{-1}^1|x|\,\mathrm dx=1\), dus \(a_0=\tfrac12\); \(\int_{-1}^1|x|P_2\,\mathrm dx=\int_0^1(3x^3-x)\,\mathrm dx=\tfrac14\), dus \(a_2=\dfrac{1/4}{2/5}=\tfrac58\).</p>
<h4>3. Graad 4</h4>
$$\begin{aligned}\int_{-1}^1|x|P_4\,\mathrm dx&=\tfrac14\int_0^1(35x^5-30x^3+3x)\,\mathrm dx\\&=\tfrac14\bigl(\tfrac{35}6-\tfrac{15}2+\tfrac32\bigr)=-\tfrac1{24},\end{aligned}$$
<p>en \(\|P_4\|^2=\tfrac29\), dus \(a_4=-\tfrac3{16}\).</p>
<p><b>Besluit.</b> \(|x|\approx\tfrac12+\tfrac58P_2(x)-\tfrac3{16}P_4(x)\). In \(x=0\) geeft graad 2 de waarde \(\tfrac3{16}\ne0\): een kleinste-kwadratenbenadering interpoleert niet in elk punt.</p>`));
    add(root, B('voorbeeld', ': de coëfficiënt β₃ in de normalisatie P(1) = 1', tex`<p><b>Gegeven.</b> (4.32) met \(k=3\): \(P_3=\tfrac53xP_2-\tfrac23P_1\).</p>
<h4>1. Aflezen</h4>
<p>In de vorm \(\lambda_3\bigl(xP_2-\beta_3P_1\bigr)\) is \(\lambda_3=\tfrac53\) en \(\lambda_3\beta_3=\tfrac23\), dus \(\beta_3=\tfrac25\), niet de monische \(\tfrac4{15}\). Dat klopt: de klassieke \(P_2\) is \(\tfrac32\) keer de monische, en \(\tfrac32\cdot\tfrac4{15}=\tfrac25\).</p>
<h4>2. Wat als je de monische waarde neemt?</h4>
<p>\(\tfrac53\bigl(xP_2-\tfrac4{15}x\bigr)=\tfrac52x^3-\tfrac{23}{18}x\), en \(\bigl(\tfrac52x^3-\tfrac{23}{18}x,\ x\bigr)=1-\tfrac{23}{27}=\tfrac4{27}\ne0\).</p>
<p><b>Besluit.</b> \(\alpha_k\), \(\beta_k\) en \(\lambda_k\) hangen af van de gekozen normalisatie; meng ze niet.</p>`));

    add(root, tex`<div class="prose"><h2>Chebyshev-veeltermen</h2></div>`);
    add(root, B('definitie', ' 4.4.2: Chebyshev-veeltermen', tex`<p>De orthogonale veeltermen \(T_0,T_1,T_2,\dots\) voor \(w(x)=1/\sqrt{1-x^2}\) op \([-1,1]\), genormaliseerd met \(T_k(1)=1\).</p>`));
    add(root, tex`<div class="prose"><p>Ze minimaliseren \(\int_{-1}^1\frac{(f-y_n)^2}{\sqrt{1-x^2}}\,\mathrm dx\). Het gewicht is 1 in het midden en wordt oneindig aan de randen, zodat de fout daar klein moet blijven. Er is een expliciete formule:</p>
$$T_k(x)=\cos(k\arccos x),\qquad x\in[-1,1]. \tag{4.34}$$</div>`);
    add(root, P(tex`<p><b>Orthogonaal.</b> Met \(x=\cos\theta\) is \(\mathrm dx/\sqrt{1-x^2}=-\mathrm d\theta\), dus</p>
$$\begin{aligned}(T_k,T_j)&=\int_0^\pi\cos k\theta\,\cos j\theta\,\mathrm d\theta\\&=\frac12\int_0^\pi\bigl(\cos(k+j)\theta+\cos(k-j)\theta\bigr)\mathrm d\theta,\end{aligned}$$
<p>en dat is \(0\) als \(j\ne k\), \(\tfrac\pi2\) als \(j=k\ne0\) en \(\pi\) als \(j=k=0\).</p>
<p><b>Veeltermen.</b> \(T_0=1\), \(T_1=x\), en uit \(\cos(k+1)\theta+\cos(k-1)\theta\) \(=2\cos\theta\cos k\theta\) volgt</p>
$$T_{k+1}(x)=2x\,T_k(x)-T_{k-1}(x),\qquad k\ge1, \tag{4.39}$$
<p>dus is elke \(T_k\) een veelterm van graad \(k\). <b>Normalisatie:</b> \(T_k(1)=\cos0=1\). Omdat de orthogonale rij op een factor na uniek is, zijn dit de Chebyshev-veeltermen.</p>`));
    add(root, tex`<div class="prose"><p>Met (4.39):</p>
$$\begin{aligned}T_2&=2x^2-1,\qquad T_3=4x^3-3x,\\T_4&=8x^4-8x^2+1,\qquad T_5=16x^5-20x^3+5x,\\T_6&=32x^6-48x^4+18x^2-1,\\T_7&=64x^7-112x^5+56x^3-7x,\\T_8&=128x^8-256x^6+160x^4-32x^2+1.\end{aligned}$$
<p>De leidende coëfficiënt is \(2^{k-1}\) (\(k\ge1\)), en \(|T_k(x)|\le1\) op \([-1,1]\), met nulpunten \(\cos\frac{(2j+1)\pi}{2k}\) en extrema \(\pm1\) in \(\cos\frac{j\pi}k\), \(j=0,\dots,k\).</p>
<h3>Chebyshev-benaderingen</h3>
<p>De kleinste-kwadratenveelterm is \(y_n=\sum_{k=0}^na_kT_k\) met</p>
$$\begin{aligned}a_0&=\frac1\pi\int_{-1}^1\frac{f(x)}{\sqrt{1-x^2}}\,\mathrm dx,\\a_k&=\frac2\pi\int_{-1}^1\frac{f(x)\,T_k(x)}{\sqrt{1-x^2}}\,\mathrm dx\quad(k\gt0).\end{aligned} \tag{4.42}$$
<p>Vaak gebruikt men de tweede formule ook voor \(k=0\) en halveert men dan de eerste term: \(\sum{}'a_kT_k=\tfrac{a_0}2+a_1T_1+\dots\). Met \(x=\cos\theta\) wordt</p>
$$a_k=\frac2\pi\int_0^\pi f(\cos\theta)\cos k\theta\,\mathrm d\theta :$$
<p>geen singulariteit meer, ideaal voor numerieke integratie, en te berekenen met een discrete cosinustransformatie (verwant aan de FFT).</p></div>`);
    add(root, B('voorbeeld', ': x² en x⁴ in de Chebyshev-basis', tex`<p><b>Gegeven.</b> Ontwikkel \(x^2\) en \(x^4\) (exact, want het zijn veeltermen).</p>
<h4>1. x²</h4>
<p>\(\cos^2\theta=\tfrac12+\tfrac12\cos2\theta\), dus \(a_0=\tfrac12\), \(a_2=\tfrac12\) (normering (4.42)): \(x^2=\tfrac12T_0+\tfrac12T_2\).</p>
<h4>2. x⁴</h4>
<p>Uit \(T_4=8x^4-8x^2+1\): \(x^4=\tfrac18\bigl(T_4+8x^2-1\bigr)\) \(=\tfrac18T_4+\tfrac12(T_0+T_2)-\tfrac18T_0\), dus</p>
$$x^4=\tfrac38T_0+\tfrac12T_2+\tfrac18T_4 .$$
<h4>3. Controle</h4>
<p>In \(x=0,\ \tfrac12,\ 1\) geeft het rechterlid \(\tfrac38-\tfrac12+\tfrac18=0\), \(\tfrac38-\tfrac14-\tfrac1{16}=\tfrac1{16}\) en \(\tfrac38+\tfrac12+\tfrac18=1\). ✓</p>`));
    add(root, B('voorbeeld', ': Chebyshev-ontwikkeling van x³', tex`<p><b>Gegeven.</b> \(f(x)=x^3\), formules (4.42).</p>
<h4>Uitwerking</h4>
<p>\(\cos^3\theta=\tfrac34\cos\theta+\tfrac14\cos3\theta\), dus \(a_1=\tfrac34\), \(a_3=\tfrac14\), \(a_0=a_2=0\). Controle: \(\tfrac34x+\tfrac14(4x^3-3x)=x^3\). ✓</p>
<p><b>Besluit.</b> Oneven functie, enkel oneven termen. Breek je af na graad 2, dan is de fout \(\tfrac14T_3\): maximaal \(\tfrac14\), en dat in vier punten met wisselend teken. Dat blijkt zo goed als het kan (zie hieronder).</p>`));

    add(root, tex`<div class="prose"><h2>Kleinste kwadraten versus minimax</h2>
<p>In de praktijk wordt de nauwkeurigheid vaak opgelegd als een <b>maximale</b> fout: in elk punt moet \(|f-y_n|\) onder een drempel blijven. Het passende criterium is het <b>minimaxcriterium</b>: zoek \(y_n\in\mathcal P_n\) met</p>
$$E_n=\max_{x\in[a,b]}|f(x)-y_n(x)|\quad\text{minimaal}.$$</div>`);
    add(root, B('stelling', ' 4.4.7 (Borel)', tex`<p>Voor elke continue \(f\) op het compacte interval \([a,b]\) bestaat er een \(y_n\in\mathcal P_n\) met \(\max|f-y_n|\le\max|f-p_n|\) voor alle \(p_n\in\mathcal P_n\).</p>`));
    add(root, tex`<div class="prose"><p>Punten waar \(|f-y_n|=E_n\) heten <b>extremaalpunten</b>: een \(+\)-punt als \(f-y_n=E_n\), een \(-\)-punt als \(f-y_n=-E_n\).</p></div>`);
    add(root, B('stelling', ' 4.4.8: equioscillatiestelling', tex`<p>Zij \(f\) continu op \([a,b]\) en \(y_n\in\mathcal P_n\). Dan is \(y_n\) de minimaxbenadering van graad \(n\) <b>als en slechts als</b> er \(n+2\) extremaalpunten \(x_0\lt x_1\lt\dots\lt x_{n+1}\) zijn die afwisselend \(+\)- en \(-\)-punten zijn.</p>`));
    add(root, B('intuitie', ': waarom n + 2?', tex`<p>Stel dat er maar \(n+1\) afwisselende extremaalpunten zijn. Tussen opeenvolgende ervan liggen dan \(n\) nulpunten van \(f-y_n\), en een veelterm \(q\) van graad \(n\) met precies die nulpunten heeft overal hetzelfde teken als \(f-y_n\) bij de extrema. Dan is \(y_n+\varepsilon q\) voor kleine \(\varepsilon\gt0\) beter: overal waar de fout maximaal was, wordt ze kleiner. Met \(n+2\) wissels lukt dat niet meer, want daarvoor zou \(q\) \(n+1\) nulpunten nodig hebben.</p>`));
    add(root, B('voorbeeld', ': drie constanten voor x² en eˣ op [0, 1]', tex`<p><b>Gegeven.</b> Vergelijk kleinste kwadraten, minimax en interpolatie in het nulpunt \(\tfrac12\) van \(\varphi_1=x-\tfrac12\).</p>
<h4>1. f(x) = x²</h4>
<ul><li>Kleinste kwadraten: \(c=\tfrac13\).</li>
<li>Minimax: \(\max|x^2-c|=\max(c,1-c)\), minimaal voor \(c=\tfrac12\), met fout \(\tfrac12\) en equioscillatie in \(0\) (\(-\)) en \(1\) (\(+\)).</li>
<li>Interpolatie: \(c=f(\tfrac12)=\tfrac14\).</li></ul>
<h4>2. f(x) = eˣ</h4>
<p>Kleinste kwadraten: \(c=\int_0^1e^x\,\mathrm dx=e-1\approx1.718\), met maximale fout \(1\) (in \(x=1\)). Minimax: \(c=\tfrac{1+e}2\approx1.859\), met fout \(\tfrac{e-1}2\approx0.859\lt1\) en equioscillatie in \(0\) en \(1\).</p>
<p><b>Besluit.</b> \(L^2\), maximumnorm en interpolatie geven in het algemeen verschillende constanten. Bij graad 0 is de minimaxconstante steeds het midden van het bereik van \(f\).</p>`));
    add(root, B('voorbeeld', ': equioscillatie van T₃ en T₄', tex`<p><b>Gegeven.</b> \(T_k=\cos k\theta\) is \(\pm1\) in \(x=\cos\frac{j\pi}k\), \(j=0,\dots,k\).</p>
<h4>1. T₄</h4>
<p>In \(x=\cos\frac{j\pi}4\) is \(T_4=\cos j\pi=(-1)^j\): zes extrema (\(4+2\)) met wisselend teken.</p>
<h4>2. Minimax voor x³ met graad 2</h4>
<p>\(T_3\) is \(1,-1,1,-1\) in \(x=1,\tfrac12,-\tfrac12,-1\). Voor \(y_2=\tfrac34x\) is het residu \(x^3-\tfrac34x=\tfrac14T_3\): fout \(\tfrac14\), bereikt in \(4=n+2\) punten met wisselend teken.</p>
<p><b>Besluit.</b> Door Stelling 4.4.8 is \(\tfrac34x\) de minimaxbenadering van \(x^3\) van graad 2, met fout \(\tfrac14\). Algemeen: \(2^{1-k}T_k\) is de monische veelterm van graad \(k\) met de kleinste maximumnorm op \([-1,1]\).</p>`));
    add(root, tex`<div class="prose"><h3>Waarom Chebyshev bijna minimax is</h3>
<p>Algoritmen voor de echte minimaxbenadering (zoals het Remez-algoritme, gebaseerd op Stelling 4.4.8) bestaan, maar worden weinig gebruikt. De reden: voor de Chebyshev-kleinste-kwadratenbenadering is</p>
$$r_n(x)\simeq a_{n+1}T_{n+1}(x),$$
<p>en \(T_{n+1}\) heeft op \([-1,1]\) precies \(n+2\) extrema die afwisselen tussen \(+1\) en \(-1\). Als die schatting goed is (en dat is ze voor gladde \(f\) meestal), dan:</p>
<ul><li>wijkt de Chebyshev-<b>kleinste-kwadratenbenadering</b> maar weinig af van de minimaxbenadering (het residu voldoet bijna aan de equioscillatiestelling);</li>
<li>wijkt ook de veelterm die <b>interpoleert in de \(n+1\) nulpunten van \(T_{n+1}\)</b> maar weinig af van de minimaxbenadering.</li></ul>
<p>Die laatste observatie, samen met snelle FFT-algoritmen om te wisselen tussen functiewaarden in Chebyshev-punten en Chebyshev-coëfficiënten, is de basis van het veelvuldig gebruik van Chebyshev-interpolatie, bijvoorbeeld in Chebfun.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, hoe dicht zit Chebyshev bij minimax?</h2>
<p><b>De vraag.</b> Bij de minimaxbenadering van graad \(n\) bereikt het residu \(n+2\) keer afwisselend dezelfde maximale waarde. Het residu van de Chebyshev-kleinste-kwadratenbenadering komt daar dicht bij, omdat \(r_n\approx a_{n+1}T_{n+1}\). Bij welke van de vier functies hieronder zijn de toppen van dat residu het minst gelijk, zodat Chebyshev het verst van minimax ligt?</p>
<p><b>Wat je ziet.</b> Het residu van drie benaderingen van graad \(n\), zoals in Figuur 4.3. Blauw is Chebyshev-kleinste-kwadraten, oranje interpolatie in de nulpunten van \(T_{n+1}\) en grijs Legendre-kleinste-kwadraten. De stippellijnen tonen de grootste Chebyshev-fout. De zin eronder geeft de kleinste top gedeeld door de grootste. Bij minimax is dat 1.</p>
<p><b>Probeer dit.</b> Overloop de vier functies bij \(n=4\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const FS = { exp: ['eˣ', Math.exp], runge: ['1/(1 + 6x²)', x => 1 / (1 + 6 * x * x)], atan: ['arctan(3x)', x => Math.atan(3 * x)], sqrt: ['√(x + 1.1)', x => Math.sqrt(x + 1.1)] };
      let fk = 'exp', n = 4;
      const ql = makeQuad('leg'), stl = stieltjes(ql, 14), xs = linspace(-1, 1, 801);
      const chebLS = (f, m) => {
        const N = 400, a = [];
        for (let k = 0; k <= m; k++) { let s = 0; for (let i = 0; i < N; i++) { const th = Math.PI * (i + 0.5) / N; s += f(Math.cos(th)) * Math.cos(k * th); } a.push((k ? 2 : 1) * s / N); }
        return x => { const th = Math.acos(Math.max(-1, Math.min(1, x))); return a.reduce((s, v, k) => s + v * Math.cos(k * th), 0); };
      };
      /* toppen van |r|: lokale maxima en de twee randen; verhouding kleinste/grootste van de n + 2 hoogste */
      const evenness = r => {
        const pk = [];
        for (let i = 0; i < r.length; i++) {
          const a = Math.abs(r[i]);
          if (i === 0 || i === r.length - 1 || (a >= Math.abs(r[i - 1]) && a >= Math.abs(r[i + 1]))) pk.push(a);
        }
        pk.sort((u, v) => v - u); const top = pk.slice(0, n + 2);
        return top[top.length - 1] / top[0];
      };
      const resid = (k, m) => { const f = FS[k][1], yc = chebLS(f, m); return xs.map(x => f(x) - yc(x)); };
      const draw = () => {
        const f = FS[fk][1], yi = interp(chebZeros(n + 1), f), yl = lsOrtho(f, ql, n, stl).y;
        const rc = resid(fk, n), ri = xs.map(x => f(x) - yi(x)), rl = xs.map(x => f(x) - yl(x));
        const mc = Math.max(...rc.map(Math.abs)), ml = Math.max(...rl.map(Math.abs)), Y = Math.max(mc, ml, ...ri.map(Math.abs)) * 1.1;
        const ev = Object.keys(FS).map(k => [k, evenness(resid(k, n))]), worst = ev.reduce((a, b) => (b[1] < a[1] ? b : a))[0], e = ev.find(q => q[0] === fk)[1], ok = fk === worst;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [-Y, Y], xlabel: 'x', height: 250, aria: 'residu van drie benaderingen',
          series: [{ pts: [[-1, mc], [1, mc]], color: 'var(--muted)', dash: '3 3', width: 1 }, { pts: [[-1, -mc], [1, -mc]], color: 'var(--muted)', dash: '3 3', width: 1 },
            { pts: xs.map((x, i) => [x, rl[i]]), color: 'var(--muted)', width: 1.6, label: 'Legendre KK' },
            { pts: xs.map((x, i) => [x, ri[i]]), color: 'var(--warm)', dash: '5 4', width: 1.8, label: 'interpolatie in nulpunten Tₙ₊₁' },
            { pts: xs.map((x, i) => [x, rc[i]]), color: 'var(--accent)', width: 2.5, label: 'Chebyshev KK' }] })
          + DEMO.note(ok
            ? `Gevonden. Bij ${FS[fk][0]} is de kleinste top maar ${nl(100 * e, 0)}% van de grootste. Daar is de schatting rₙ ≈ aₙ₊₁Tₙ₊₁ het ruwst.`
            : `Bij ${FS[fk][0]} is de kleinste van de ${n + 2} hoogste toppen ${nl(100 * e, 0)}% van de grootste. Legendre heeft een fout van ${fmt(ml, 1, 'exp')}, Chebyshev ${fmt(mc, 1, 'exp')}.`, ok);
      };
      const sel = ui.select(c, 'f', Object.keys(FS).map(k => ({ v: k, t: FS[k][0] })), v => { fk = v; draw(); }, 'exp');
      ui.slider(c, { label: 'n', min: 1, max: 12, step: 1, value: 4, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { const xsA = Object.keys(FS); let best = xsA[0], bv = 2; xsA.forEach(k => { const v = evenness(resid(k, n)); if (v < bv) { bv = v; best = k; } }); DEMO.setSelect(sel, best); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(e^x\) zijn de \(n+2\) toppen van het Chebyshev-residu bijna even hoog, dus de benadering ligt vlak bij minimax. De functie \(\sqrt{x+1.1}\) heeft een singulariteit vlak naast het interval, in \(x=-1.1\). Haar Chebyshev-coëfficiënten dalen traag, dus \(a_{n+1}T_{n+1}\) is maar een ruwe schatting van het residu. Dan zijn de toppen ongelijker. Interpolatie in de nulpunten van \(T_{n+1}\) volgt de Chebyshev-kleinste-kwadraten op de voet. Legendre-kleinste-kwadraten is in het midden beter, maar aan de randen tot een factor 2 à 3 slechter in de maximumnorm.</p></div>`);
    ui.quiz(root, { q: 'Een veelterm y₃ van graad 3 benadert f. De fout bereikt zijn maximum in 5 punten met afwisselend teken. Wat besluit je?',
      opts: ['y₃ is de minimaxbenadering van graad 3', 'y₃ is de kleinste-kwadratenbenadering', 'Niets, je hebt 4 punten nodig'], correct: 0,
      why: 'Equioscillatiestelling: n + 2 = 5 afwisselende extremaalpunten is nodig en voldoende voor de minimaxbenadering.' });
  },
  kern: [
    tex`Klassiek: Jacobi \((1-x)^\alpha(1+x)^\beta\) op \([-1,1]\) (met Legendre \(\alpha=\beta=0\), Chebyshev \(\alpha=\beta=-\tfrac12\)), Laguerre \(x^\alpha e^{-x}\) op \([0,\infty)\), Hermite \(e^{-x^2}\) op \(\mathbb R\).`,
    tex`Legendre: \(P_k=\frac{2k-1}kxP_{k-1}-\frac{k-1}kP_{k-2}\), \(P_k(1)=1\), \(\|P_k\|^2=\frac2{2k+1}\).`,
    tex`Chebyshev: \(T_k=\cos(k\arccos x)\), \(T_{k+1}=2xT_k-T_{k-1}\), \((T_k,T_k)=\tfrac\pi2\) (\(\pi\) voor \(k=0\)); \(a_k=\frac2\pi\int_0^\pi f(\cos\theta)\cos k\theta\,\mathrm d\theta\).`,
    tex`Minimax bestaat (Borel) en is gekarakteriseerd door \(n+2\) afwisselende extremaalpunten (equioscillatie).`,
    tex`Chebyshev-KK en interpolatie in de nulpunten van \(T_{n+1}\) zijn bijna minimax, omdat \(r_n\approx a_{n+1}T_{n+1}\) equioscilleert.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \(T_4\) uit \(T_3=4x^3-3x\) en \(T_2=2x^2-1\) met (4.39) en controleer \(T_4(1)=1\).</p>`,
      a: tex`<p>\(T_4=2x(4x^3-3x)-(2x^2-1)\) \(=8x^4-8x^2+1\), en \(T_4(1)=8-8+1=1\).</p>` },
    { t: 'reken', q: tex`<p>Bepaal de minimaxbenadering van graad 1 van \(x^2\) op \([-1,1]\) en controleer de equioscillatie.</p>`,
      a: tex`<p>\(x^2=\tfrac12T_0+\tfrac12T_2\); laat \(\tfrac12T_2\) weg: \(y_1=\tfrac12\). Residu \(x^2-\tfrac12=\tfrac12T_2\), met waarden \(\tfrac12,-\tfrac12,\tfrac12\) in \(x=-1,0,1\): \(3=n+2\) afwisselende extrema, dus minimax met fout \(\tfrac12\).</p>` },
    { t: 'reken', q: tex`<p>Bepaal de Legendre-benadering van graad 2 van \(e^x\) en vergelijk met het voorbeeld in "Een orthogonale veeltermbasis".</p>`,
      a: tex`<p>\(a_0=\tfrac12(e-e^{-1})\approx1.1752\), \(a_1=\tfrac32\cdot2e^{-1}\approx1.1036\), \(a_2=\tfrac52\cdot\tfrac12\bigl(3(e-5e^{-1})\) \(-\,(e-e^{-1})\bigr)\) \(\approx0.3578\). Met \(P_2=\tfrac32(x^2-\tfrac13)\): \(0.3578\cdot\tfrac32=0.5367\), dezelfde benadering \(0.9963+1.1036x+0.5367x^2\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom gebruikt men in de praktijk zelden het Remez-algoritme voor minimaxbenaderingen?</p>`,
      a: tex`<p>Omdat Chebyshev-kleinste-kwadraten of interpolatie in Chebyshev-punten bijna even goed zijn (het residu \(\approx a_{n+1}T_{n+1}\) equioscilleert bijna), veel eenvoudiger te berekenen (DCT/FFT) en lineair in \(f\).</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat \(T_k(x)=\cos(k\arccos x)\) een veelterm van graad \(k\) is, dat de \(T_k\) orthogonaal zijn voor \(w=1/\sqrt{1-x^2}\), en bereken \((T_k,T_k)\).</p>`,
      a: tex`<p>Met \(x=\cos\theta\): \(\cos(k+1)\theta+\cos(k-1)\theta\) \(=2\cos\theta\cos k\theta\) geeft \(T_{k+1}=2xT_k-T_{k-1}\); met \(T_0=1\), \(T_1=x\) volgt per inductie graad \(k\) (leidende coëfficiënt \(2^{k-1}\)). \((T_k,T_j)=\int_0^\pi\cos k\theta\cos j\theta\,\mathrm d\theta=0\) voor \(j\ne k\), \(\tfrac\pi2\) voor \(j=k\ge1\), \(\pi\) voor \(j=k=0\).</p>` },
  ],
});
