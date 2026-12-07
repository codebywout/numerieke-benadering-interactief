/* =====================================================================
   Hoofdstuk 6 · stap 4: Benadering in twee dimensies (§6.3)
   ===================================================================== */
lessons.push({
  id: 'h6-tweedim', title: 'Oppervlakken benaderen',
  lead: 'Op een rechthoekig rooster met een separabel gewicht is een tweedimensionale benadering gewoon twee keer een eendimensionale: eerst langs de rijen, dan langs de kolommen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het probleem</h2>
<p>We beperken ons tot oppervlakken, met gegevens op een regelmatig rechthoekig rooster \((x_i,y_j)\), \(i=1,\dots,M\), \(j=1,\dots,N\), met waarden \(f_{i,j}\). We zoeken</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^nc_{k,l}\,x^ky^l$$
<p>die \(\sum_i\sum_jw_{i,j}\bigl(f_{i,j}-z(x_i,y_j)\bigr)^2\) minimaliseert, met een <b>separabel</b> gewicht \(w_{i,j}=w_i^{(1)}w_j^{(2)}\).</p>
<p>In wezen is dat hetzelfde als in één dimensie: met een basis \(\varphi_{k,l}\) en de \((m+1)(n+1)\) coëfficiënten in één vector is er een normaalstelsel \(Gc=b\) met</p>
$$(\varphi_{k,l},\varphi_{u,v})=\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\varphi_{k,l}(x_i,y_j)\,\varphi_{u,v}(x_i,y_j).$$
<p>Met \(\varphi_{k,l}=x^ky^l\) is dat stelsel opnieuw zeer slecht geconditioneerd, en bovendien groot: \((m+1)(n+1)\) onbekenden.</p>
<h2>Orthogonale veeltermen in twee veranderlijken</h2>
<p>Neem producten van eendimensionale discreet orthogonale veeltermen:</p>
$$\varphi_{k,l}(x,y)=p_k(x)\,q_l(y), \tag{6.34}$$
<p>met \(\sum_iw_i^{(1)}p_kp_u(x_i)=0\) (\(k\ne u\)) en \(\sum_jw_j^{(2)}q_lq_v(y_j)=0\) (\(l\ne v\)). Omdat het gewicht separabel is, splitst de dubbele som:</p>
$$\begin{aligned}(\varphi_{k,l},\varphi_{u,v})={}&\Bigl(\sum_iw_i^{(1)}p_k(x_i)p_u(x_i)\Bigr)\\&\cdot\Bigl(\sum_jw_j^{(2)}q_l(y_j)q_v(y_j)\Bigr),\end{aligned}$$
<p>en dat is nul tenzij \(k=u\) én \(l=v\). Dus</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^na_{k,l}\,p_k(x)\,q_l(y), \tag{6.35}$$
$$a_{k,l}=\frac{\sum_i\sum_jw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\|p_k\|^2\,\|q_l\|^2}. \tag{6.36}$$
<p>De \(p_k\) en \(q_l\) vind je met Forsythe.</p></div>`);
    add(root, tex`<div class="prose"><h2>Herhaalde eendimensionale benadering</h2>
<p>(6.36) vraagt \((m+1)(n+1)\) dubbele sommen van \(MN\) termen. Herschik:</p>
$$a_{k,l}=\frac{\sum_jw_j^{(2)}\,b_{k,j}\,q_l(y_j)}{\|q_l\|^2},\qquad b_{k,j}=\frac{\sum_iw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}.$$
<ol><li>Voor elke \(j\): fit de rij \(f_{1,j},\dots,f_{M,j}\) (een doorsnede evenwijdig met de \(x\)-as) met een veelterm \(g_j(x)=\sum_kb_{k,j}p_k(x)\) van graad \(m\). Dat zijn \(N\) eendimensionale fits.</li>
<li>Voor elke \(k\): fit de rij \(b_{k,1},\dots,b_{k,N}\) als functie van \(y\) met \(h_k(y)=\sum_la_{k,l}q_l(y)\) van graad \(n\). Dat zijn \(m+1\) eendimensionale fits.</li></ol>
<p>Je hergebruikt dus gewoon je Forsythe-programma, twee keer na elkaar. De orthogonale veeltermen bereken je maar één keer, en evalueren kan ook herhaald eendimensionaal (met Smith). Uitbreiden naar meer dimensies ligt voor de hand.</p></div>`);
    add(root, B('voorbeeld', ': een 2 × 2-rooster', tex`<p><b>Gegeven.</b> \(x_i,y_j\in\{0,1\}\), \(f=\begin{bmatrix}1&2\\3&4\end{bmatrix}\) (rij = \(x\), kolom = \(y\)), gewichten 1, \(m=n=1\).</p>
<h4>1. Forsythe in elke richting</h4>
<p>\(p_0=1\), \(p_1=x-\tfrac12\) (waarden \(\mp\tfrac12\)), \(\|p_0\|^2=2\), \(\|p_1\|^2=\tfrac12\); idem \(q_0=1\), \(q_1=y-\tfrac12\).</p>
<h4>2. Stap 1: langs x (per kolom j)</h4>
<p>\(j=0\) (waarden \(1,3\)): \(b_{0,0}=2\), \(b_{1,0}=\dfrac{-\tfrac12+\tfrac32}{1/2}=2\). \(j=1\) (waarden \(2,4\)): \(b_{0,1}=3\), \(b_{1,1}=2\).</p>
<h4>3. Stap 2: langs y</h4>
<p>\((b_{0,0},b_{0,1})=(2,3)\): \(a_{0,0}=\tfrac52\), \(a_{0,1}=\dfrac{-1+\tfrac32}{1/2}=1\). \((b_{1,0},b_{1,1})=(2,2)\): \(a_{1,0}=2\), \(a_{1,1}=0\).</p>
<h4>4. Resultaat</h4>
<p>\(z=\tfrac52+2(x-\tfrac12)+(y-\tfrac12)\) \(=1+2x+y\), en \(z\) gaat door alle vier de waarden. Rechtstreeks met (6.36) vind je dezelfde \(a_{k,l}\).</p>`));

    add(root, tex`<div class="prose"><h2>Demo, een oppervlak benaderen met herhaalde 1D-fits</h2>
<p><b>De vraag.</b> Je hebt \(41\times41\) roosterpunten op \([-1,1]^2\) met ruis \(\sigma=0.05\). Je benadert ze met herhaalde Forsythe, graad \(m\) in \(x\) en in \(y\). Vanaf welke graad zit er geen structuur meer in het residu, zodat het enkel nog ruis is?</p>
<p><b>Wat je ziet.</b> Van links naar rechts de data, de benadering en het residu. Rood is positief en blauw negatief. Het residu heeft zijn eigen kleurschaal.</p>
<p><b>Probeer dit.</b> Verhoog de graad tot het residu eruitziet als losse ruis zonder vlekken, en de rms van het residu bij \(\sigma=0.05\) komt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const M = 41, xs = linspace(-1, 1, M), F0 = (x, y) => Math.exp(-2 * (x * x + y * y)) * Math.cos(3 * x) + 0.3 * y + 0.2 * x * y;
      const r = rng(5), Fd = xs.map(x => xs.map(y => F0(x, y) + 0.05 * gauss(r)));
      const heat = (Z, mx, title) => {
        const S = 3;
        let s = `<div><p class="caption">${title}</p><svg class="plot" viewBox="0 0 ${M * S} ${M * S}" style="max-width:150px" role="img" aria-label="${title}">`;
        for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
          const v = Math.max(-1, Math.min(1, Z[i][j] / mx)), h = v >= 0 ? 8 : 215, l = 96 - 50 * Math.abs(v);
          s += `<rect x="${i * S}" y="${(M - 1 - j) * S}" width="${S + 0.3}" height="${S + 0.3}" style="fill:hsl(${h},70%,${l}%)"/>`;
        }
        return s + '</svg></div>';
      };
      const fitDeg = deg => {
        const Fx = forsythe(xs, xs.map(() => 1), deg), bkj = [];
        for (let k = 0; k <= deg; k++) { bkj.push([]); for (let j = 0; j < M; j++) { let s = 0; for (let i = 0; i < M; i++) s += Fd[i][j] * Fx.P[k][i]; bkj[k].push(s / Fx.nrm[k]); } }
        const akl = bkj.map(row => { const a = []; for (let l = 0; l <= deg; l++) { let s = 0; for (let j = 0; j < M; j++) s += row[j] * Fx.P[l][j]; a.push(s / Fx.nrm[l]); } return a; });
        const Z = xs.map((_, i) => xs.map((_, j) => { let s = 0; for (let k = 0; k <= deg; k++) for (let l = 0; l <= deg; l++) s += akl[k][l] * Fx.P[k][i] * Fx.P[l][j]; return s; }));
        const R = Fd.map((row, i) => row.map((v, j) => v - Z[i][j]));
        return { Z, R, rms: Math.sqrt(R.flat().reduce((s, v) => s + v * v, 0) / (M * M)) };
      };
      const draw = deg => {
        const { Z, R, rms } = fitDeg(deg), ok = deg === 6;
        const mx = Math.max(...Fd.flat().map(Math.abs)), rmx = Math.max(...R.flat().map(Math.abs));
        out.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${heat(Fd, mx, 'data f')}${heat(Z, mx, `benadering, graad ${deg}`)}${heat(R, rmx, `residu (schaal ±${nl(rmx, 2)})`)}</div>`
          + DEMO.note(ok
            ? `Gevonden. Bij graad 6 is de rms van het residu ${nl(rms, 3)}, het ruisniveau. Met ${(deg + 1) ** 2} coëfficiënten vat je ${M * M} getallen samen.`
            : `Bij graad ${deg} is de rms van het residu ${nl(rms, 3)}, met ${(deg + 1) ** 2} coëfficiënten.${deg > 6 ? ' Het residu is al ruis. Een hogere graad volgt enkel nog de ruis.' : ' Er zit nog structuur in het residu.'}`, ok);
      };
      const sl = ui.slider(c, { label: 'graad m = n', min: 0, max: 14, step: 1, value: 2 }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 6));
      draw(2);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf graad 6 is de rms van het residu ongeveer \(0.05\), het ruisniveau. Bij lagere graad zie je de vorm van het oppervlak nog in het residu. De cursus gebruikt in Figuur 6.5 graad 7, met \(8\times8=64\) coëfficiënten voor \(41\times41=1681\) punten. Het rekenwerk blijft klein. Je doet 41 fits langs \(x\) en dan \(m+1\) fits langs \(y\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Tensorproduct-splines</h2>
<p>Ook splines breiden zo uit. We beperken ons tot bivariate splines op een rechthoekig rooster van knooppunten (voor driehoeksroosters, zie [Die95]).</p></div>`);
    add(root, B('definitie', ' 6.3.1: tensorproduct-spline', tex`<p>Op \(R=[a,b]\times[c,d]\) met strikt stijgende rijen \(a=\lambda_0\lt\dots\lt\lambda_g=b\) en \(c=\mu_0\lt\dots\lt\mu_h=d\) is \(s(x,y)\) een tensorproduct-spline van graad \(k\) in \(x\) en \(l\) in \(y\) als</p>
<ol><li>\(s\) op elke deelrechthoek \([\lambda_i,\lambda_{i+1}]\times[\mu_j,\mu_{j+1}]\) een veelterm is van graad \(k\) in \(x\) en \(l\) in \(y\);</li>
<li>alle partiële afgeleiden \(\dfrac{\partial^{i+j}s}{\partial x^i\partial y^j}\) met \(0\le i\lt k\), \(0\le j\lt l\) continu zijn op \(R\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Meestal neemt men \(k=l=3\): <b>bikubische</b> splines. De dimensie is \((g+k)(h+l)\). Met \(k\) extra knooppunten aan elke kant in \(x\) en \(l\) in \(y\) is elke spline een combinatie van producten van eendimensionale B-splines:</p>
$$s(x,y)=\sum_{i=-k}^{g-1}\sum_{j=-l}^{h-1}c_{i,j}\,N_{i,k+1}^\lambda(x)\,N_{j,l+1}^\mu(y). \tag{6.39}$$
<p><b>Evalueren</b> in \((x,y)\in[\lambda_r,\lambda_{r+1})\times[\mu_s,\mu_{s+1})\) gaat ook herhaald eendimensionaal:</p>
$$s(x,y)=\sum_{i=r-k}^ra_iN_{i,k+1}^\lambda(x),\qquad a_i=\sum_{j=s-l}^sc_{i,j}N_{j,l+1}^\mu(y):$$
<p>eerst \(k+1\) de Boor-tabellen in \(y\) voor de \(a_i\), dan één in \(x\). Ook tweedimensionale splinebenadering kan als herhaalde eendimensionale benadering.</p></div>`);
    add(root, B('voorbeeld', ': dimensies en rekenwerk', tex`<p><b>Gegeven.</b> Enkele roosters.</p>
<h4>1. Bikubisch, g = h = 4</h4>
<p>Dimensie \((4+3)(4+3)=49\).</p>
<h4>2. Bilineair tegenover bikubisch, g = h = 3</h4>
<p>Bilineair: \((3+1)^2=16\); bikubisch: \((3+3)^2=36\). Beide hebben \(3\cdot3=9\) cellen; de extra gladheid kost vrijheidsgraden.</p>
<h4>3. Eén punt evalueren, bikubisch</h4>
<p>4 de Boor-tabellen in \(y\) (elk op 4 coëfficiënten) en 1 in \(x\): 5 eendimensionale tabellen, en enkel \(4\times4=16\) van de \(c_{i,j}\) doen mee.</p>`));
    ui.quiz(root, { q: 'Waarom splitst de grammatrix van pₖ(x)q_l(y) in een product van twee eendimensionale sommen?',
      opts: ['Omdat het rooster rechthoekig is en het gewicht separabel', 'Omdat de veeltermen monisch zijn', 'Dat geldt voor elk stel punten'], correct: 0,
      why: 'Op een rechthoekig rooster loopt de dubbele som over alle (i, j) onafhankelijk, en met wᵢⱼ = wᵢ⁽¹⁾wⱼ⁽²⁾ valt ze uiteen in een som over i maal een som over j. Op verspreide punten lukt dat niet.' });
  },
  kern: [
    tex`Rechthoekig rooster + separabel gewicht: \(\varphi_{k,l}=p_k(x)q_l(y)\) is orthogonaal, \(a_{k,l}\) volgt uit (6.36).`,
    tex`Herhaalde 1D: eerst \(N\) fits langs \(x\) (coëfficiënten \(b_{k,j}\)), dan \(m+1\) fits langs \(y\).`,
    tex`Tensorproduct-spline: dimensie \((g+k)(h+l)\), basis \(N_i^\lambda(x)N_j^\mu(y)\); evalueren met \(k+1\) de Boor-tabellen in \(y\) en één in \(x\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Fit \(z=a+bx+cy\) (dus \(m=n=1\) zonder \(xy\)-term) aan het \(2\times2\)-rooster met \(f=\begin{bmatrix}0&1\\1&3\end{bmatrix}\). Wat is \(a_{1,1}\) in de volle fit met \(m=n=1\)?</p>`,
      a: tex`<p>\(a_{0,0}=\tfrac54\); \(a_{1,0}=\dfrac{-\tfrac12(0+1)+\tfrac12(1+3)}{1}\) \(=\tfrac32\); \(a_{0,1}=\dfrac{-\tfrac12(0+1)+\tfrac12(1+3)}1\) \(=\tfrac32\); \(a_{1,1}=\dfrac{\tfrac14(0-1-1+3)}{1/4}=1\). De volle fit is exact: \(z=xy+x+y\). Zonder \(xy\)-term: \(z=\tfrac54+\tfrac32(x-\tfrac12)+\tfrac32(y-\tfrac12)\) \(=-\tfrac14+\tfrac32x+\tfrac32y\).</p>` },
    { t: 'begrip', q: tex`<p>Hoeveel eendimensionale fits doe je voor een benadering van graad \(m\) in \(x\) en \(n\) in \(y\) op een \(M\times N\)-rooster? Vergelijk het rekenwerk met (6.36) rechtstreeks.</p>`,
      a: tex`<p>\(N\) fits van lengte \(M\) (elk \(m+1\) coëfficiënten): \(O(NMm)\); dan \(m+1\) fits van lengte \(N\): \(O(mNn)\). Rechtstreeks: \((m+1)(n+1)\) sommen van \(MN\) termen, \(O(mnMN)\).</p>` },
    { t: 'examen', q: tex`<p>Toon aan dat \(p_k(x)q_l(y)\) orthogonaal is voor het discrete scalair product op een rechthoekig rooster met separabel gewicht, en leid het algoritme van de herhaalde eendimensionale benadering af.</p>`,
      a: tex`<p>Splits de dubbele som in een product (zie hierboven); die is nul tenzij \(k=u\) en \(l=v\). Dan \(a_{k,l}=\sum_jw_j^{(2)}q_l(y_j)\) \(\cdot\bigl[\sum_iw_i^{(1)}f_{ij}p_k(x_i)/\|p_k\|^2\bigr]\) \(/\|q_l\|^2\): de binnenste haak is de 1D-coëfficiënt \(b_{k,j}\) van rij \(j\); de buitenste som is een 1D-fit van \(b_{k,\cdot}\) in \(y\).</p>` },
  ],
});
