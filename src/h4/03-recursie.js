/* =====================================================================
   Hoofdstuk 4 · stap 3: Drietermsrecursie en nulpunten (§4.2.2–4.2.3)
   ===================================================================== */
lessons.push({
  id: 'h4-recursie', title: 'Drietermsrecursie en nulpunten',
  lead: 'Orthogonale veeltermen hoef je niet met volledige Gram-Schmidt op te stellen: elke nieuwe veelterm volgt uit de twee vorige. En hun nulpunten zijn de eigenwaarden van een kleine tridiagonale matrix.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Gram-Schmidt (klassiek of gewijzigd) kost \(O(n^2)\) scalaire producten voor \(n\) veeltermen: elke nieuwe veelterm wordt tegen alle vorige geprojecteerd. Voor veeltermen kan het veel goedkoper, omdat vermenigvuldigen met \(x\) "symmetrisch" is: \((xp,q)=(p,xq)\).</p></div>`);
    add(root, B('stelling', ' 4.2.3: drietermsrecursie', tex`<p>Orthogonale veeltermen van opeenvolgende graad voldoen aan</p>
$$\begin{aligned}\varphi_0(x)&=\lambda_0,\\\varphi_1(x)&=\lambda_1\Bigl(x-\frac{(x,1)}{(1,1)}\Bigr)\varphi_0(x),\\\varphi_k(x)&=\lambda_k\bigl((x-\alpha_k)\varphi_{k-1}(x)\\&\qquad\quad-\beta_k\varphi_{k-2}(x)\bigr),\quad k\ge2,\end{aligned} \tag{4.10}$$
<p>met</p>
$$\alpha_k=\frac{(x\varphi_{k-1},\varphi_{k-1})}{(\varphi_{k-1},\varphi_{k-1})},\quad\beta_k=\frac{(x\varphi_{k-1},\varphi_{k-2})}{(\varphi_{k-2},\varphi_{k-2})}, \tag{4.11}$$
<p>en \(\lambda_k\) volgend uit de gekozen normalisatie.</p>`));
    add(root, P(tex`<p>\(\varphi_0\) en \(\varphi_1\) volgen uit Gram-Schmidt op \(1\) en \(x\). Voor \(k\ge2\) heeft \(x\varphi_{k-1}\) graad \(k\), dus is het (Stelling 4.2.1) een combinatie van \(\varphi_0,\dots,\varphi_k\). Formule (4.7) geeft de coëfficiënten:</p>
$$x\varphi_{k-1}(x)=\sum_{l=0}^kb_l\varphi_l(x), \tag{4.12}$$
$$b_l=\frac{(x\varphi_{k-1},\varphi_l)}{(\varphi_l,\varphi_l)}=\frac{(\varphi_{k-1},x\varphi_l)}{(\varphi_l,\varphi_l)} .$$
<p>Nu heeft \(x\varphi_l\) graad \(l+1\). Als \(l+1\lt k-1\), dus \(l\lt k-2\), dan is \((\varphi_{k-1},x\varphi_l)=0\) door Stelling 4.2.2. Er blijven drie termen over:</p>
$$x\varphi_{k-1}=b_{k-2}\varphi_{k-2}+b_{k-1}\varphi_{k-1}+b_k\varphi_k. \tag{4.13}$$
<p>Omdat \(x^k\) enkel in \(\varphi_k\) voorkomt, is \(b_k\ne0\) en</p>
$$\varphi_k=\frac1{b_k}\bigl((x-b_{k-1})\varphi_{k-1}-b_{k-2}\varphi_{k-2}\bigr). \tag{4.14}$$
<p>Vergelijken met (4.10): \(\lambda_k=1/b_k\), \(\alpha_k=b_{k-1}\) en \(\beta_k=b_{k-2}\), wat precies (4.11) is.</p>`));
    add(root, tex`<div class="prose">
<p>Met het continue scalair product worden de coëfficiënten voluit</p>
$$\alpha_k=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)^2\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-1}(x)^2\,\mathrm dx}, \tag{4.15}$$
$$\beta_k=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)\,\varphi_{k-2}(x)\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-2}(x)^2\,\mathrm dx} .$$
<p>Per nieuwe veelterm heb je dus een vast aantal scalaire producten nodig: in totaal \(O(n)\) in plaats van \(O(n^2)\).</p></div>`);
    add(root, B('opmerking', ': lineair, tweede orde, en een handige start', tex`<ul><li>(4.10) drukt \(\varphi_k\) lineair uit in de twee vorige veeltermen: een <b>lineaire recursie van tweede orde</b>, of drietermsrecursie.</li>
<li>Je kan ook starten met \(\varphi_{-1}\equiv0\) en \(\varphi_0\equiv\lambda_0\) en (4.10) gebruiken vanaf \(k=1\); dat geeft dezelfde rij.</li>
<li>Voor <b>monische</b> veeltermen is \(x\varphi_{k-2}=\varphi_{k-1}+\)(lagere graad), dus \((x\varphi_{k-1},\varphi_{k-2})=(\varphi_{k-1},x\varphi_{k-2})\) \(=(\varphi_{k-1},\varphi_{k-1})\) en
$$\beta_k=\frac{\|\varphi_{k-1}\|^2}{\|\varphi_{k-2}\|^2}\gt0 .$$</li></ul>`));
    add(root, B('intuitie', ': welke coëfficiënten wegvallen', tex`<p>\(b_l\) is evenredig met \((\varphi_{k-1},x\varphi_l)\), en \(x\varphi_l\) heeft graad \(l+1\). Zodra die graad kleiner is dan \(k-1\) is het scalair product nul. Voor \(k=3\) verdwijnt alleen \(b_0\); voor \(k=4\) verdwijnen \(b_0\) en \(b_1\). Hoe hoger \(k\), hoe meer Gram-Schmidt-projecties je gratis overslaat.</p>`));
    add(root, B('voorbeeld', ': de coëfficiënten α₂ en β₂, monisch op [−1, 1]', tex`<p><b>Gegeven.</b> \(\varphi_0=1\), \(\varphi_1=x\), \(w\equiv1\), monisch (\(\lambda_k=1\)).</p>
<h4>Uitwerking</h4>
$$\alpha_2=\frac{(x\cdot x,x)}{(x,x)}=\frac{\int_{-1}^1x^3\,\mathrm dx}{2/3}=0,$$
$$\beta_2=\frac{(x\cdot x,1)}{(1,1)}=\frac{2/3}2=\frac13 .$$
<p>Dus \(\varphi_2=(x-0)x-\tfrac13=x^2-\tfrac13\). Controle: \((\varphi_2,1)=\tfrac23-\tfrac23=0\). ✓</p>`));
    add(root, B('voorbeeld', ': zonder de term β', tex`<p><b>Gegeven.</b> Wat gebeurt er als je in de recursie de \(\beta\)-term weglaat?</p>
<h4>Uitwerking</h4>
<p>Dan is \(P_2=xP_1=x^2\) en \((P_2,P_0)=\int_{-1}^1x^2\,\mathrm dx=\tfrac23\ne0\). Met \(\beta_2=\tfrac13\) krijg je \(P_2=x^2-\tfrac13\) en \((P_2,P_0)=\tfrac23-\tfrac13\cdot2=0\).</p>
<p><b>Besluit.</b> De term \(\beta_kP_{k-2}\) is precies de correctie die orthogonaliteit op \(P_{k-2}\) afdwingt; de \(\alpha\)-term doet dat voor \(P_{k-1}\).</p>`));
    add(root, B('voorbeeld', ' 4.2: Legendre tot graad 5 via de recursie', tex`<p><b>Gegeven.</b> \(w\equiv1\) op \([-1,1]\), monisch, klassieke notatie \(P_k\).</p>
<h4>1. Alle α zijn nul</h4>
<p>\(P_{k-1}^2\) is even en \(w\) is even, dus \(xP_{k-1}^2\) is oneven en \(\alpha_k=0\).</p>
<h4>2. Graad 2 en 3</h4>
<p>\(\beta_2=\tfrac13\), \(P_2=x^2-\tfrac13\). Dan</p>
$$\beta_3=\frac{\int_{-1}^1x\,(x^2-\tfrac13)\,x\,\mathrm dx}{\int_{-1}^1x^2\,\mathrm dx}=\frac{8/45}{2/3}=\frac4{15},$$
$$P_3=xP_2-\tfrac4{15}x=x^3-\tfrac35x .$$
<h4>3. Graad 4 (via de normen)</h4>
<p>\(\beta_4=\|P_3\|^2/\|P_2\|^2=\dfrac{8/175}{8/45}=\dfrac9{35}\), dus</p>
$$\begin{aligned}P_4&=xP_3-\tfrac9{35}P_2=x^4-\tfrac35x^2-\tfrac9{35}x^2+\tfrac3{35}\\&=x^4-\tfrac67x^2+\tfrac3{35}.\end{aligned} \tag{4.16}$$
<h4>4. Graad 5</h4>
<p>\(\beta_5=\tfrac{16}{63}\), en</p>
$$P_5=xP_4-\tfrac{16}{63}P_3=x^5-\tfrac{10}9x^3+\tfrac5{21}x. \tag{4.17}$$
<p>(Controle van de \(x^3\)-coëfficiënt: \(-\tfrac67-\tfrac{16}{63}=-\tfrac{54+16}{63}=-\tfrac{10}9\); van \(x\): \(\tfrac3{35}+\tfrac{16}{63}\cdot\tfrac35=\tfrac{27+48}{315}=\tfrac5{21}\).)</p>
<p><b>Besluit.</b> Op evenredigheidsfactoren na zijn dit de Gram-Schmidt-veeltermen van Voorbeeld 3.2, en de <b>Legendre-veeltermen</b>. De \(\beta_k\) volgen het patroon \(\beta_k=\dfrac{(k-1)^2}{4(k-1)^2-1}\).</p>`));

    add(root, tex`<div class="prose"><h2>De nulpunten</h2></div>`);
    add(root, B('stelling', ' 4.2.4', tex`<p>Een orthogonale veelterm \(\varphi_k\) over \([a,b]\) heeft \(k\) <b>enkelvoudige reële</b> nulpunten, alle in het <b>open</b> interval \((a,b)\).</p>`));
    add(root, P(tex`<p>Voor \(k=0\) is er niets te bewijzen; neem \(k\gt0\). Een veelterm van graad \(k\) wisselt hoogstens \(k\) keer van teken in \((a,b)\), en precies \(k\) keer enkel als al zijn nulpunten reëel, enkelvoudig en binnen \((a,b)\) liggen. Het volstaat dus te tonen dat \(\varphi_k\) daar \(k\) keer van teken wisselt.</p>
<p>Stel dat \(\varphi_k\) maar \(m\lt k\) keer van teken wisselt, in \(x_1,\dots,x_m\). Bekijk</p>
$$\psi(x)=\varphi_k(x)\,(x-x_1)(x-x_2)\cdots(x-x_m).$$
<p>Bij elke tekenwissel van \(\varphi_k\) wisselt ook de factor \((x-x_i)\) van teken, dus \(\psi\) wisselt nergens van teken in \((a,b)\) en is niet identiek nul. Dan is \(\int_a^bw\,\psi\,\mathrm dx\ne0\). Maar \((x-x_1)\cdots(x-x_m)\) heeft graad \(m\lt k\), dus die integraal is \((\varphi_k,(x-x_1)\cdots(x-x_m))=0\) door Stelling 4.2.2. Tegenspraak.</p>`));
    add(root, B('opmerking', ': gevolgen', tex`<ul><li>Orthogonale veeltermen <b>oscilleren</b> sterk binnen \([a,b]\) en zijn daarbuiten monotoon.</li>
<li>De eindpunten \(a\) en \(b\) zijn nooit nulpunten, dus de normalisatie \(\varphi_k(b)=1\) (4.8) kan altijd.</li></ul>`));
    add(root, B('voorbeeld', ': de drie nulpunten van P₃', tex`<p><b>Gegeven.</b> \(P_3(x)=x(x^2-\tfrac35)\).</p>
<h4>Uitwerking</h4>
<p>Nulpunten \(0\) en \(\pm\sqrt{3/5}\approx\pm0.7746\), alle in \((-1,1)\). De afgeleide \(3x^2-\tfrac35\) is daar \(-\tfrac35\) of \(\tfrac65\), nooit nul: enkelvoudig. En \(P_3(1)=\tfrac25\ne0\). ✓</p>`));

    add(root, tex`<div class="prose">
<p>Nulpunten van orthogonale veeltermen heb je nodig bij Gauss-kwadratuur, Gauss-collocatie en optimale interpolatie (zie verder). De veelterm ligt volledig vast door de \(\alpha_k,\beta_k,\lambda_k\), dus ook zijn nulpunten. Die vind je zo:</p></div>`);
    add(root, B('stelling', ' 4.2.5: nulpunten als eigenwaarden', tex`<p>De nulpunten van \(\varphi_n\) zijn de eigenwaarden van de \(n\times n\) tridiagonale matrix</p>
$$A=\begin{bmatrix}\alpha_1&\mu_1\\\nu_1&\alpha_2&\mu_2\\&\ddots&\ddots&\ddots\\&&\nu_{n-1}&\alpha_n\end{bmatrix},$$
<p>met \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\).</p>`));
    add(root, P(tex`<p>Herschrijf de recursie (4.10) als</p>
$$\nu_{k-1}\varphi_{k-2}+\alpha_k\varphi_{k-1}+\mu_k\varphi_k=x\,\varphi_{k-1}. \tag{4.18}$$
<p>Neem \(\Phi(x)=\bigl(\varphi_0(x),\dots,\varphi_{n-1}(x)\bigr)^T\). Rij \(k\) van \(A\Phi(x)\) is precies het linkerlid van (4.18) (met \(\varphi_{-1}=0\)), behalve in de laatste rij, waar de term \(\mu_n\varphi_n\) ontbreekt:</p>
$$A\Phi(x)=x\,\Phi(x)-\mu_n\varphi_n(x)\,\vec e_n .$$
<p>In een nulpunt \(x_j\) van \(\varphi_n\) valt de laatste term weg: \(A\Phi(x_j)=x_j\Phi(x_j)\), en \(\Phi(x_j)\ne\vec0\) want de eerste component is \(\varphi_0=\lambda_0\ne0\). Elk van de \(n\) verschillende nulpunten is dus een eigenwaarde; een \(n\times n\)-matrix heeft er niet meer.</p>`));
    add(root, B('opmerking', ': symmetrisch maken', tex`<p>Voor monische veeltermen is \(\mu_k=1\) en \(\nu_k=\beta_{k+1}\gt0\). Met een diagonale gelijkvormigheidstransformatie wordt \(A\) de symmetrische <b>Jacobi-matrix</b> met \(\alpha_k\) op de diagonaal en \(\sqrt{\beta_{k+1}}\) ernaast. Dan kan je de symmetrische eigenwaardealgoritmen van hoofdstuk 9 gebruiken, die zeer nauwkeurig zijn.</p>`));
    add(root, B('voorbeeld', ': nulpunten van P₂ en P₃ als eigenwaarden', tex`<p><b>Gegeven.</b> Monisch op \([-1,1]\): \(\lambda_k=1\), \(\alpha_k=0\), \(\beta_2=\tfrac13\), \(\beta_3=\tfrac4{15}\).</p>
<h4>1. n = 2</h4>
<p>\(A=\begin{bmatrix}0&1\\1/3&0\end{bmatrix}\): \(\lambda^2-\tfrac13=0\) geeft \(\pm1/\sqrt3\), de nulpunten van \(x^2-\tfrac13\).</p>
<h4>2. n = 3</h4>
$$A=\begin{bmatrix}0&1&0\\1/3&0&1\\0&4/15&0\end{bmatrix},$$
$$\det(A-\lambda I)=-\lambda^3+\bigl(\tfrac13+\tfrac4{15}\bigr)\lambda=-\lambda\bigl(\lambda^2-\tfrac35\bigr).$$
<p><b>Besluit.</b> \(0,\pm\sqrt{3/5}\): de nulpunten van \(P_3\).</p>`));
    add(root, B('voorbeeld', ': Jacobi-matrix op [0, 1]', tex`<p><b>Gegeven.</b> Monisch op \([0,1]\), \(w\equiv1\): \(\varphi_1=x-\tfrac12\), \(\varphi_2=x^2-x+\tfrac16\).</p>
<h4>1. Coëfficiënten</h4>
<p>\(\alpha_1=\tfrac12\); \((\varphi_1,\varphi_1)=\tfrac1{12}\) en \(\int_0^1x\varphi_1^2\,\mathrm dx=\tfrac1{24}\), dus \(\alpha_2=\tfrac12\); \(\beta_2=\int_0^1x(x-\tfrac12)\,\mathrm dx=\tfrac1{12}\).</p>
<h4>2. Eigenwaarden</h4>
<p>\(A=\begin{bmatrix}1/2&1\\1/12&1/2\end{bmatrix}\): \((\tfrac12-\lambda)^2=\tfrac1{12}\), dus \(\lambda=\tfrac12\pm\dfrac1{2\sqrt3}\approx0.2113,\ 0.7887\).</p>
<h4>3. Controle</h4>
<p>\(x^2-x+\tfrac16=0\) geeft \(x=\dfrac{1\pm\sqrt{1-2/3}}2=\dfrac{1\pm1/\sqrt3}2\). ✓</p>`));
    add(root, B('voorbeeld', ' 4.3: de nulpunten van P₅', tex`<p><b>Gegeven.</b> De parameters uit Voorbeeld 4.2:</p>
<div class="scroll-x"><table class="data"><tr><th>k</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>λₖ</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>αₖ</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>βₖ</td><td>0</td><td>1/3</td><td>4/15</td><td>9/35</td><td>16/63</td></tr></table></div>
<h4>1. De matrix</h4>
$$A=\begin{bmatrix}0&1&0&0&0\\1/3&0&1&0&0\\0&4/15&0&1&0\\0&0&9/35&0&1\\0&0&0&16/63&0\end{bmatrix}.$$
<h4>2. Eigenwaarden</h4>
$$\pm0.90617984593866,\qquad\pm0.53846931010568,$$
<p>en \(0\).</p>
<h4>3. Controle met de hand</h4>
<p>\(P_5=x\bigl(x^4-\tfrac{10}9x^2+\tfrac5{21}\bigr)\): met \(u=x^2\) is \(u=\tfrac59\pm\sqrt{\tfrac{25}{81}-\tfrac5{21}}\) \(\approx0.5556\pm0.2655\), dus \(x=\pm\sqrt{0.8211}=\pm0.9062\) en \(x=\pm\sqrt{0.2901}=\pm0.5385\). ✓</p>
<p><b>Besluit.</b> Vijf enkelvoudige nulpunten in \((-1,1)\), dichter opeen naar de randen toe; en \(P_5(1)=\tfrac8{63}\ne0\).</p>`));

    add(root, tex`<div class="prose"><h2>Demo, recursiecoëfficiënten en nulpunten voor elk gewicht</h2>
<p><b>De vraag.</b> Bij een symmetrisch gewicht op een symmetrisch interval zijn alle \(\alpha_k\) nul. Zoek het gewicht op \([-1,1]\) waarbij dat niet zo is. Waar liggen de nulpunten van \(\varphi_n\) dan?</p>
<p><b>Wat je ziet.</b> De monische \(\varphi_n\) (blauw, geschaald), uitgerekend met de recursie (4.10) en (4.11) en numerieke integratie. De rode stippen zijn de eigenwaarden van de gesymmetriseerde Jacobi-matrix. De tabel geeft de \(\alpha_k\) en \(\beta_k\).</p>
<p><b>Probeer dit.</b> Wissel van gewicht en kijk naar de rij \(\alpha_k\) en naar de stippen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let key = 'leg', n = 5;
      const quads = {};
      const draw = () => {
        const q = quads[key] || (quads[key] = makeQuad(key)), st = stieltjes(q, 10);
        const J = LA.zeros(n, n);
        for (let k = 0; k < n; k++) { J[k][k] = st.alpha[k + 1]; if (k + 1 < n) J[k][k + 1] = J[k + 1][k] = Math.sqrt(st.beta[k + 2]); }
        const z = LA.eigSym(J).slice().sort((u, v) => u - v);
        const xs = linspace(q.a, q.b, 301), ys = xs.map(x => evalOrtho(st, n, x)[n]), M = Math.max(...ys.map(Math.abs));
        const sym = q.a === -q.b, aNul = st.alpha.slice(1, n + 1).every(v => Math.abs(v) < 5e-10), ok = sym && !aNul;
        const mean = z.reduce((s, v) => s + v, 0) / z.length;
        let tbl = '<div class="scroll-x"><table class="data" aria-label="recursiecoëfficiënten"><tr><th>k</th>';
        for (let k = 1; k <= n; k++) tbl += `<th>${k}</th>`;
        tbl += '</tr><tr><td>αₖ</td>' + st.alpha.slice(1, n + 1).map(v => `<td>${nl(Math.abs(v) < 5e-12 ? 0 : v, 4)}</td>`).join('') + '</tr><tr><td>βₖ</td>' + st.beta.slice(1, n + 1).map(v => `<td>${nl(v, 4)}</td>`).join('') + '</tr></table></div>';
        out.innerHTML = ui.plot({ x: [q.a, q.b], y: [-1.1, 1.1], xlabel: 'x', height: 210, aria: 'orthogonale veelterm en haar nulpunten',
          series: [{ pts: xs.map((x, i) => [x, ys[i] / M]), color: 'var(--accent)', width: 2, label: `φ${'₀₁₂₃₄₅₆₇₈₉'[n]}(x), geschaald` },
            { pts: z.map(x => [x, 0]), color: 'var(--hot)', marker: true, r: 4, noLine: true, label: 'eigenwaarden van J' }] })
          + tbl + DEMO.note(ok
            ? `Gevonden. Met w(x) = (1 + x)² zijn de αₖ niet nul. De nulpunten schuiven naar rechts, hun gemiddelde is ${nl(mean, 3)}.`
            : !sym ? `Op [0, 1] zijn de αₖ niet nul, maar dat interval is niet symmetrisch rond 0. Zoek een gewicht op [−1, 1].`
            : `Met dit gewicht zijn alle αₖ nul. De nulpunten liggen symmetrisch rond 0, de buitenste op ±${nl(z[z.length - 1], 3)}.`, ok);
      };
      const sel = ui.select(c, 'gewicht', Object.keys(WEIGHTS).map(k => ({ v: k, t: WEIGHTS[k].s })), v => { key = v; draw(); }, 'leg');
      ui.slider(c, { label: 'n', min: 1, max: 9, step: 1, value: 5, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(sel, 'rechts'));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Het gewicht \((1+x)^2\) is niet symmetrisch. Het weegt de rechterkant zwaarder, en daar komen de nulpunten dichter op elkaar te liggen. De \(\alpha_k\) zijn dan niet nul. Bij een symmetrisch gewicht is \(x\varphi_{k-1}^2\) oneven, dus \(\alpha_k=0\) en liggen de nulpunten symmetrisch. Vergelijk ook Legendre met Chebyshev. Bij Chebyshev is \(\beta_2=\tfrac12\) en daarna \(\beta_k=\tfrac14\), en liggen de buitenste nulpunten dichter bij de randen. De eigenwaarden van de Jacobi-matrix vallen telkens precies op de nulpunten van \(\varphi_n\).</p></div>`);
    ui.quiz(root, { q: 'Hoeveel nieuwe scalaire producten kost φₖ met de drietermsrecursie?',
      opts: ['Eén', 'Twee (voor αₖ en βₖ), plus de norm', 'k, één per vorige veelterm'], correct: 1,
      why: 'αₖ en βₖ uit (4.11) en de norm (φₖ₋₁, φₖ₋₁): een vast aantal per stap, dus O(n) in totaal. Gram-Schmidt heeft er k nodig, O(n²) in totaal.' });
  },
  kern: [
    tex`Drietermsrecursie (4.10): \(\varphi_k=\lambda_k\bigl((x-\alpha_k)\varphi_{k-1}-\beta_k\varphi_{k-2}\bigr)\), met \(\alpha_k,\beta_k\) uit (4.11). Kost \(O(n)\) scalaire producten.`,
    tex`Waarom: \((x\varphi_{k-1},\varphi_l)=(\varphi_{k-1},x\varphi_l)=0\) zodra \(l\lt k-2\) (Stelling 4.2.2).`,
    tex`Monisch: \(\beta_k=\|\varphi_{k-1}\|^2/\|\varphi_{k-2}\|^2\gt0\). Symmetrisch gewicht op symmetrisch interval: \(\alpha_k=0\).`,
    tex`Legendre monisch: \(\beta_k=\tfrac13,\tfrac4{15},\tfrac9{35},\tfrac{16}{63}\); \(P_4=x^4-\tfrac67x^2+\tfrac3{35}\), \(P_5=x^5-\tfrac{10}9x^3+\tfrac5{21}x\).`,
    tex`Stelling 4.2.4: \(\varphi_k\) heeft \(k\) enkelvoudige nulpunten in \((a,b)\) (bewijs via tekenwissels en orthogonaliteit).`,
    tex`Stelling 4.2.5: nulpunten van \(\varphi_n\) = eigenwaarden van de tridiagonale matrix met \(\alpha_k\) op de diagonaal en \(\beta_{k+1}\), \(1/\lambda_k\) ernaast.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Stel op \([0,1]\), \(w\equiv1\), met de recursie de monische \(\varphi_0,\varphi_1,\varphi_2\) op en controleer \((\varphi_2,1)=0\).</p>`,
      a: tex`<p>\(\varphi_0=1\), \(\alpha_1=(x,1)/(1,1)=\tfrac12\), \(\varphi_1=x-\tfrac12\). \(\alpha_2=\dfrac{1/24}{1/12}=\tfrac12\), \(\beta_2=\|\varphi_1\|^2/\|\varphi_0\|^2=\tfrac1{12}\). \(\varphi_2=(x-\tfrac12)^2-\tfrac1{12}=x^2-x+\tfrac16\), en \(\int_0^1\varphi_2=\tfrac13-\tfrac12+\tfrac16=0\).</p>` },
    { t: 'reken', q: tex`<p>Bereken \(\beta_2\) voor het Chebyshev-gewicht \(w=1/\sqrt{1-x^2}\) op \([-1,1]\), monisch. Gebruik \(\int_{-1}^1\frac{x^2}{\sqrt{1-x^2}}\mathrm dx=\tfrac\pi2\).</p>`,
      a: tex`<p>\(\alpha_1=0\), \(\varphi_1=x\), \(\beta_2=\dfrac{(x,x)}{(1,1)}=\dfrac{\pi/2}\pi=\tfrac12\). Dus \(\varphi_2=x^2-\tfrac12\), met nulpunten \(\pm1/\sqrt2=\cos\tfrac\pi4,\cos\tfrac{3\pi}4\).</p>` },
    { t: 'begrip', q: tex`<p>Kan een orthogonale veelterm van graad 4 een dubbel nulpunt hebben? Een nulpunt in \(x=b\)?</p>`,
      a: tex`<p>Neen en neen (Stelling 4.2.4): vier enkelvoudige nulpunten, allemaal strikt binnen \((a,b)\).</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat orthogonale veeltermen aan een drietermsrecursie voldoen en leid de formules voor \(\alpha_k\) en \(\beta_k\) af.</p>`,
      a: tex`<p>Schrijf \(x\varphi_{k-1}=\sum_{l=0}^kb_l\varphi_l\) met \(b_l=(\varphi_{k-1},x\varphi_l)/(\varphi_l,\varphi_l)\). Omdat \(x\varphi_l\) graad \(l+1\) heeft, is \(b_l=0\) voor \(l\lt k-2\). Dus \(x\varphi_{k-1}=b_{k-2}\varphi_{k-2}\) \(+\,b_{k-1}\varphi_{k-1}+b_k\varphi_k\), wat herschikt (4.10) geeft met \(\alpha_k=b_{k-1}\), \(\beta_k=b_{k-2}\), \(\lambda_k=1/b_k\).</p>` },
    { t: 'examen', q: tex`<p>Bewijs dat de nulpunten van \(\varphi_n\) reëel, enkelvoudig en in \((a,b)\) gelegen zijn.</p>`,
      a: tex`<p>Stel dat \(\varphi_n\) slechts in \(x_1,\dots,x_m\), \(m\lt n\), van teken wisselt. Dan heeft \(\varphi_n(x)\prod(x-x_i)\) een vast teken, dus \((\varphi_n,\prod(x-x_i))\ne0\); maar \(\prod(x-x_i)\) heeft graad \(m\lt n\), dus het scalair product is 0. Tegenspraak, dus \(n\) tekenwissels in \((a,b)\), en die verbruiken alle \(n\) nulpunten.</p>` },
  ],
});
