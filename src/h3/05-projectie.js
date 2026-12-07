/* =====================================================================
   Hoofdstuk 3 · stap 5: Benaderen in een unitaire ruimte (§3.4)
   ===================================================================== */
lessons.push({
  id: 'h3-projectie', title: 'Projecteren op functieruimten',
  lead: 'Alles uit hoofdstuk 2 keert terug: grammatrix, normaalstelsel, orthogonale projector en Gram-Schmidt. Alleen het inproduct is nu een integraal.',
  build(root) {
    add(root, tex`<div class="prose">
<p>We zoeken beste benaderingen in een eindigdimensionale deelruimte \(D\) van een (mogelijk oneindigdimensionale) unitaire ruimte \(V\). Denk aan \(\mathcal P_n[a,b]\), de veeltermen van graad hoogstens \(n\), binnen \(C[a,b]\).</p>
<h2>De grammatrix</h2></div>`);
    add(root, B('definitie', ': Definitie 3.4.10, grammatrix', tex`<p>De grammatrix van \(\mathbf a_1,\dots,\mathbf a_n\) is</p>
$$G=\begin{bmatrix}(\mathbf a_1,\mathbf a_1)&\cdots&(\mathbf a_1,\mathbf a_n)\\\vdots&\ddots&\vdots\\(\mathbf a_n,\mathbf a_1)&\cdots&(\mathbf a_n,\mathbf a_n)\end{bmatrix}.$$
<p>In \(\mathbb C^m\) is dat \(G=A^*A\), zoals in (2.3).</p>`));
    add(root, tex`<div class="prose"><p><b>Stelling 3.4.8.</b> \(G\) is Hermitisch positief definiet als en slechts als \(\mathbf a_1,\dots,\mathbf a_n\) lineair onafhankelijk zijn. <b>Gevolg:</b> \(G\) is inverteerbaar als en slechts als de vectoren lineair onafhankelijk zijn.</p></div>`);
    add(root, P(tex`<p>\(G=G^*\) volgt uit \((\mathbf x,\mathbf y)=\overline{(\mathbf y,\mathbf x)}\). Voor \(\upsilon=(v_1,\dots,v_n)\in\mathbb C^n\) geeft de lineariteit</p>
$$\begin{aligned}\upsilon^*G\upsilon&=\sum_{i,j}\bar v_iv_j(\mathbf a_i,\mathbf a_j)\\&=\Big(\sum_iv_i\mathbf a_i,\sum_jv_j\mathbf a_j\Big)=\Big\|\sum_iv_i\mathbf a_i\Big\|^2 .\end{aligned}$$
<p>Zijn de \(\mathbf a_i\) onafhankelijk, dan is \(\sum v_i\mathbf a_i\ne\mathbf 0\) voor \(\upsilon\ne0\), dus \(\upsilon^*G\upsilon\gt0\). Zijn ze afhankelijk, dan is er \(\hat\upsilon\ne0\) met \(\sum\hat v_i\mathbf a_i=\mathbf 0\), dus \(\hat\upsilon^*G\hat\upsilon=0\): niet positief definiet, en (omdat \(G\) positief semidefiniet is) ook \(G\hat\upsilon=0\), dus singulier.</p>`));

    add(root, tex`<div class="prose"><h2>De orthogonale projector</h2>
<p>Een <b>projector</b> is een lineaire operator \(P:V\to V\) met \(P(P\mathbf v)=P\mathbf v\) (Definitie 3.4.11). Zoals in hoofdstuk 2: \(\mathbf v=P\mathbf v+(I-P)\mathbf v\) uniek, met \(P\mathbf v\in R(P)\), \((I-P)\mathbf v\in N(P)\), en \(N(P)=R(I-P)\). \(P\) is <b>orthogonaal</b> als \(R(P)\perp N(P)\) (Definitie 3.4.12).</p>
<p><b>Eigenschap 3.1.</b> Een projector is orthogonaal als en slechts als</p>
$$(P\mathbf w,\mathbf v)=(\mathbf w,P\mathbf v)\qquad\forall\mathbf v,\mathbf w\in V .$$
<p>Dat veralgemeent \(P=P^*\) uit Eigenschap 2.1.</p></div>`);
    add(root, P(tex`<p><b>Nodig.</b> Als \(R(P)\perp N(P)\), dan \((P\mathbf w,(I-P)\mathbf v)=0=((I-P)\mathbf w,P\mathbf v)\). Dus \((P\mathbf w,\mathbf v)=(P\mathbf w,P\mathbf v)=(\mathbf w,P\mathbf v)\).</p>
<p><b>Voldoende.</b> Neem \(\mathbf x=P\mathbf u\in R(P)\) en \(\mathbf y\in N(P)\). Dan \((\mathbf x,\mathbf y)=(P\mathbf u,\mathbf y)=(\mathbf u,P\mathbf y)\) \(=(\mathbf u,\mathbf 0)=0\).</p>`));
    add(root, tex`<div class="prose"><h3>Het normaalstelsel</h3>
<p>Zij \(D=\langle\mathbf a_1,\dots,\mathbf a_n\rangle\). Zoek \(\mathbf v=\mathbf v_1+\mathbf v_2\) met \(\mathbf v_1=c_1\mathbf a_1+\dots+c_n\mathbf a_n\in D\) en \(\mathbf v_2\perp D\). De voorwaarden \((\mathbf a_k,\mathbf v-\mathbf v_1)=0\), \(k=1,\dots,n\), geven het <b>normaalstelsel</b></p>
$$\sum_{j=1}^nc_j(\mathbf a_k,\mathbf a_j)=(\mathbf a_k,\mathbf v),\quad k=1,\dots,n,$$
<p>dus</p>
$$\begin{bmatrix}c_1\\\vdots\\c_n\end{bmatrix}=G^{-1}\begin{bmatrix}(\mathbf a_1,\mathbf v)\\\vdots\\(\mathbf a_n,\mathbf v)\end{bmatrix},$$
<p>en de orthogonale projector is \(P_D\mathbf v=\sum_ic_i\mathbf a_i\). Vergelijk met \(P_D\mathbf v=A(A^*A)^{-1}(A^*\mathbf v)\) uit (2.13): \(A\cdot\) wordt "lineaire combinatie van de basisvectoren", \(A^*A\) wordt \(G\), en \(A^*\mathbf v\) wordt de scalaire producten \((\mathbf a_i,\mathbf v)\).</p>
<p>Voor een <b>orthogonale</b> basis is \(G\) diagonaal, en voor een <b>orthonormale</b> basis de eenheidsmatrix:</p>
$$P_D\mathbf v=\sum_{i=1}^n\frac{(\mathbf a_i,\mathbf v)}{\|\mathbf a_i\|^2}\,\mathbf a_i,\qquad P_D\mathbf v=\sum_{i=1}^n(\mathbf a_i,\mathbf v)\,\mathbf a_i .$$
<p><b>Stelling 3.4.9 (orthogonale projectiestelling).</b> De beste benadering van \(\mathbf v\) in \(D\) voor de natuurlijke norm is \(\hat{\mathbf y}=P_D\mathbf v\).</p></div>`);
    add(root, B('voorbeeld', ': projectie van x² en x³ op ⟨1, x⟩ in L²[−1, 1]', tex`<p><b>Gegeven.</b> \(w\equiv1\) op \([-1,1]\), deelruimte \(\langle1,x\rangle\). Deze basis is orthogonaal: \((1,x)=0\), met \((1,1)=2\), \((x,x)=\tfrac23\).</p>
<h4>1. f(x) = x²</h4>
<p>\((1,x^2)=\tfrac23\), \((x,x^2)=0\). Dus \(Pf=\dfrac{2/3}2\cdot1=\tfrac13\).</p>
<h4>2. f(x) = x³</h4>
<p>\((1,x^3)=0\), \((x,x^3)=\int_{-1}^1x^4\,\mathrm dx=\tfrac25\). Dus \(Pf=\dfrac{2/5}{2/3}\,x=\tfrac35x\).</p>
<h4>3. Controle: residu loodrecht op D</h4>
<p>\(x^3-\tfrac35x\): \(\int_{-1}^1x\big(x^2-\tfrac35\big)\mathrm dx=0\) (oneven) en \(\int_{-1}^1x^2\big(x^2-\tfrac35\big)\mathrm dx=\tfrac25-\tfrac25=0\).</p>
<p><b>Besluit.</b> Een even functie krijgt enkel een constante, een oneven functie enkel een \(x\)-term: de symmetrie zit in de orthogonaliteit.</p>`));
    add(root, B('voorbeeld', ': beste lineaire benadering van eˣ op [−1, 1]', tex`<p><b>Gegeven.</b> \(f(x)=e^x\), \(w\equiv1\), deelruimte \(\langle1,x\rangle\).</p>
<h4>1. Scalaire producten</h4>
<p>\((1,e^x)=e-e^{-1}\). Partiële integratie: \((x,e^x)=\big[xe^x-e^x\big]_{-1}^1\) \(=0-(-2e^{-1})=2/e\).</p>
<h4>2. Diagonaal normaalstelsel</h4>
$$\begin{bmatrix}2&0\\0&2/3\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}e-e^{-1}\\2/e\end{bmatrix},$$
$$c_0=\sinh1\approx1.1752,\qquad c_1=\frac3e\approx1.1036 .$$
<p><b>Besluit.</b> \(g(x)\approx1.1752+1.1036x\). Bij een orthogonale basis valt het normaalstelsel uiteen in losse delingen.</p>`));

    add(root, tex`<div class="prose"><h2>Gram-Schmidt in een unitaire ruimte</h2>
<p>Een geneste orthonormale basis \(\mathbf q_1,\dots,\mathbf q_n\) betekent</p>
$$\mathbf a_j=r_{1j}\mathbf q_1+\dots+r_{jj}\mathbf q_j,\qquad j=1,\dots,n,$$
<p>een veralgemeende onvolledige QR-factorisatie. Precies zoals in hoofdstuk 2 is \(r_{ij}=(\mathbf q_i,\mathbf a_j)\) en \(r_{jj}=\|\mathbf v_j\|\). Algoritme 5 is Algoritme 1, met scalaire producten en de natuurlijke norm:</p></div>`);
    root.appendChild(ui.algo('Algoritme 5 · Klassiek Gram-Schmidt in een unitaire ruimte V', ['for j = 1 to n do', '    vⱼ = aⱼ', '    for i = 1 to j − 1 do', '        rᵢⱼ = (qᵢ, aⱼ)', '        vⱼ = vⱼ − rᵢⱼ qᵢ', '    end for', '    rⱼⱼ = ‖vⱼ‖ = √(vⱼ, vⱼ)', '    qⱼ = vⱼ / rⱼⱼ', 'end for']));
    add(root, tex`<div class="prose"><p>Meetkundig blijft alles gelijk: \(\mathbf v_j=\mathbf a_j-P_{\langle\mathbf q_1,\dots,\mathbf q_{j-1}\rangle}\mathbf a_j\). Je projecteert \(\mathbf a_j\) op wat je al hebt, trekt het af en normaliseert. Ook gewijzigd Gram-Schmidt en herorthogonalisatie werken.</p></div>`);
    add(root, B('voorbeeld', ': Voorbeeld 3.2, de Legendre-veeltermen', tex`<p><b>Gegeven.</b> \(L^2[-1,1]\), \(w\equiv1\), basis \(\{1,x,x^2,x^3\}\) van \(\mathcal P_3[-1,1]\).</p>
<h4>Stap 1</h4>
<p>\(r_{11}=\sqrt{\int_{-1}^11\,\mathrm dt}=\sqrt2\), \(P_0(x)=\tfrac1{\sqrt2}\).</p>
<h4>Stap 2</h4>
<p>\(r_{12}=(P_0,x)=0\), dus \(v_2=x\), \(r_{22}=\sqrt{2/3}\), \(P_1(x)=\sqrt{\tfrac32}\,x\).</p>
<h4>Stap 3</h4>
<p>\(r_{13}=(P_0,x^2)=\tfrac{\sqrt2}3\), \(r_{23}=(P_1,x^2)=0\), \(v_3=x^2-\tfrac{\sqrt2}3\cdot\tfrac1{\sqrt2}=x^2-\tfrac13\).</p>
$$r_{33}=\sqrt{\int_{-1}^1\big(t^2-\tfrac13\big)^2\mathrm dt}=\frac{2\sqrt2}{3\sqrt5},$$
$$P_2(x)=\sqrt{\tfrac52}\Big(\tfrac32x^2-\tfrac12\Big).$$
<h4>Stap 4</h4>
<p>\(r_{14}=r_{34}=0\), \(r_{24}=(P_1,x^3)=\sqrt{\tfrac32}\cdot\tfrac25=\tfrac{\sqrt6}5\), \(v_4=x^3-\tfrac35x\).</p>
$$r_{44}=\frac{2\sqrt2}{5\sqrt7},\qquad P_3(x)=\sqrt{\tfrac72}\Big(\tfrac52x^3-\tfrac32x\Big).$$
<h4>De R-factor</h4>
$$\hat R=\begin{bmatrix}\sqrt2&0&\frac{\sqrt2}3&0\\0&\sqrt{\frac23}&0&\frac{\sqrt6}5\\0&0&\frac{2\sqrt2}{3\sqrt5}&0\\0&0&0&\frac{2\sqrt2}{5\sqrt7}\end{bmatrix}.$$
<p><b>Besluit.</b> Op een factor na zijn dit de klassieke Legendre-veeltermen \(1\), \(x\), \(\tfrac12(3x^2-1)\), \(\tfrac12(5x^3-3x)\). De nullen in \(\hat R\) komen van de symmetrie: even en oneven machten staan op \([-1,1]\) loodrecht.</p>`));
    add(root, B('opmerking', ': Opmerking 3.1, geen Givens of Householder', tex`<p>Givens en Householder werken op <b>rijen</b> van \(A\) (Opmerking 2.2). In een abstracte ruimte zijn de "kolommen" functies, maar \(\hat R\) blijft een gewone matrix getallen: er zijn geen rijen om te combineren. Gram-Schmidt neemt lineaire combinaties van basisvectoren, en dat kan in elke vectorruimte. Daarom veralgemenen enkel de Gram-Schmidt-algoritmen.</p>`));

    add(root, tex`<div class="prose"><h2>Waarom niet gewoon het normaalstelsel?</h2>
<p><b>Voorbeeld 3.3.</b> Met de monomiale basis \(1,x,\dots,x^n\) in \(L^2[-1,1]\) groeit het conditiegetal van de grammatrix explosief (Tabel 3.1):</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(n\)</th><th>3</th><th>6</th><th>9</th><th>12</th><th>15</th><th>18</th></tr></thead><tbody>
<tr><td>\(\kappa(G_n)\)</td><td>\(6.760\cdot10^{1}\)</td><td>\(1.023\cdot10^{4}\)</td><td>\(1.685\cdot10^{6}\)</td><td>\(2.960\cdot10^{8}\)</td><td>\(5.285\cdot10^{10}\)</td><td>\(9.676\cdot10^{12}\)</td></tr></tbody></table></div>
<p>Een betere aanpak, net als bij kleinste kwadraten (Opmerking 2.4):</p>
<ol><li>Vervang de basis door een orthonormale \(\mathbf q_1,\dots,\mathbf q_n\) (Algoritme 5, eventueel met herorthogonalisatie). De beste benadering is \(\hat{\mathbf y}=\sum_id_i\mathbf q_i\) met \(d_i=(\mathbf q_i,\mathbf v)\).</li>
<li>Heb je de coördinaten \(c\) in de oorspronkelijke basis nodig (enkel dan), los dan \(\hat Rc=d\) op.</li></ol>
<p><b>Voorbeeld 3.4.</b> De beste benadering van graad 3 is \(g(x)=\sum_{i=1}^4d_iP_{i-1}(x)\) met \(d_i=\int_{-1}^1P_{i-1}(x)f(x)\,\mathrm dx\), en in de monomiale basis \(g(x)=\sum_ic_ix^{i-1}\) met \(c=\hat R^{-1}d\).</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, beste \(L^2\)-benadering met Legendre-veeltermen</h2>
<p><b>De vraag.</b> De beste benadering van graad \(n\) is \(g=\sum_{k=0}^nd_kP_k\) met \(d_k=(P_k,f)\), en volgens Pythagoras is \(\|f\|_2^2=\sum_{k=0}^nd_k^2+\|f-g\|_2^2\). Neem \(f(x)=|x|\). Wat is de kleinste graad waarbij de benadering 99% van \(\|f\|_2^2\) vat?</p>
<p><b>Wat je ziet.</b> Boven \(f\) (zwart) en \(g\) (blauw). De balk splitst \(\|f\|_2^2\) in het deel dat \(g\) vat, \(\sum d_k^2\) (groen), en het deel dat verloren gaat, \(\|f-g\|_2^2\) (rood). De tabel geeft de coëfficiënten \(d_k\).</p>
<p><b>Probeer dit.</b> Verhoog de graad stap voor stap. Kijk welke \(d_k\) nul zijn en wat er dan met de balk gebeurt. Kies daarna een andere \(f\). Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fs = { abs: [x => Math.abs(x), '|x|'], exp: [x => Math.exp(x), 'eˣ'], runge: [x => 1 / (1 + 25 * x * x), '1/(1 + 25x²)'], sign: [x => (x < 0 ? -1 : x > 0 ? 1 : 0), 'sign(x)'] };
      let fk = 'abs', n = 0;
      const cache = {};
      const info = k => {
        if (cache[k]) return cache[k];
        const dk = Array.from({ length: 16 }, (_, j) => simpson(x => legendreOrtho(j, x) * fs[k][0](x), -1, 1, 4000)), nf = simpson(x => fs[k][0](x) ** 2, -1, 1, 4000);
        const kept = []; let acc = 0; dk.forEach(v => { acc += v * v; kept.push(Math.min(acc, nf)); });
        const need = kept.findIndex(v => v >= 0.99 * nf);
        return (cache[k] = { dk, nf, kept, need });
      };
      const draw = () => {
        const f = fs[fk][0], { dk, nf, kept, need } = info(fk), g = x => { let s = 0; for (let j = 0; j <= n; j++) s += dk[j] * legendreOrtho(j, x); return s; };
        const xs = linspace(-1, 1, 401), ys = xs.map(f), gs = xs.map(g);
        const lo = Math.min(...ys, ...gs), hi = Math.max(...ys, ...gs), pad = 0.1 * (hi - lo || 1);
        const share = kept[n] / nf, ok = n === need;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [lo - pad, hi + pad], xlabel: 'x', ylabel: 'y', height: 220, aria: 'f en de beste benadering',
          series: [{ pts: xs.map((x, i) => [x, ys[i]]), color: 'var(--ink)', width: 2, label: 'f(x) = ' + fs[fk][1] }, { pts: xs.map((x, i) => [x, gs[i]]), color: 'var(--accent)', width: 2, label: `g, graad ${n}` }] })
          + `<p class="caption" style="margin:10px 0 0">‖f‖² = ${nl(nf, 4)}, waarvan gevat ${nl(100 * share, 2)}%, verloren ${nl(100 * (1 - share), 2)}%</p>`
          + DEMO.bar([{ v: kept[n], color: 'var(--ok)', t: 'gevat' }, { v: nf - kept[n], color: 'var(--hot)', t: 'verloren' }], 'gevat en verloren deel van de norm in het kwadraat')
          + `<div class="scroll-x"><table class="data" aria-label="coëfficiënten d_k"><thead><tr><th>k</th>${dk.slice(0, n + 1).map((_, j) => `<th>${j}</th>`).join('')}</tr></thead><tbody><tr><td>d<sub>k</sub></td>${dk.slice(0, n + 1).map(v => `<td>${Math.abs(v) < 5e-12 ? '0' : nl(v, 4)}</td>`).join('')}</tr></tbody></table></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij graad ${n} vat g ${nl(100 * share, 2)}% van ‖f‖², voor het eerst minstens 99%.`
            : n > need && need >= 0 ? `Graad ${n} vat ${nl(100 * share, 2)}%. Dat is genoeg, maar het lukt al met een lagere graad.`
            : `Graad ${n} vat ${nl(100 * share, 2)}% van ‖f‖². ${need < 0 ? 'Voor deze f haalt geen graad tot 15 de 99%.' : n > 0 && Math.abs(dk[n]) < 5e-12 ? `Want d${n} = 0, deze stap voegt niets toe.` : 'Verhoog de graad.'}`, ok);
      };
      ui.select(c, 'f', Object.entries(fs).map(([v, [, t]]) => ({ v, t })), v => { fk = v; draw(); }, 'abs');
      const sl = ui.slider(c, { label: 'graad n', min: 0, max: 15, step: 1, value: 0, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { const k = info(fk).need; DEMO.setSlider(sl, k < 0 ? 15 : k); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Voor \(|x|\) volstaat graad 4. Dan zijn \(d_0^2+d_2^2+d_4^2\) samen meer dan 99% van \(\|f\|_2^2=\tfrac23\). De oneven \(d_k\) zijn nul, want \(|x|\) is even en \(P_k\) is oneven voor oneven \(k\). Een oneven graad voegt dus niets toe. Graad verhogen voegt telkens enkel een term toe. De vorige \(d_k\) blijven gelijk, want de basis is orthonormaal. Bij \(\operatorname{sign}(x)\) duurt het lang, want de sprong in \(x=0\) laat zich slecht door veeltermen vatten. De fout in de maximumnorm blijft daar rond 1, ook al daalt de \(L^2\)-fout.</p></div>`);
    add(root, B('letop', ': L²-beste is niet maximumnorm-beste', tex`<p>De \(L^2\)-beste constante voor \(x\) op \([0,1]\) is \(\tfrac12\), toevallig ook de minimax-constante. Voor \(x^2\) is de \(L^2\)-beste constante \(\tfrac13\), terwijl de maximumnorm \(\tfrac12\) geeft. Eén criterium, één antwoord: verwissel de norm niet halverwege een redenering.</p>`));
    ui.quiz(root, { q: 'Je benadert f(x) = x⁴ in L²[−1, 1] met Legendre-veeltermen tot graad 5. Welke coëfficiënten d_k zijn nul?',
      opts: ['d₀, d₂ en d₄', 'd₁, d₃ en d₅', 'Geen enkele'], correct: 1,
      why: 'x⁴ is even; P₁, P₃ en P₅ zijn oneven, dus (P_k, x⁴) = ∫ P_k(x) x⁴ dx = 0 voor oneven k. Bovendien is x⁴ ∈ 𝒫₄, dus g = x⁴ exact.' });
  },
  kern: [
    tex`Grammatrix \(G_{ij}=(\mathbf a_i,\mathbf a_j)\): Hermitisch positief definiet (dus inverteerbaar) als en slechts als de \(\mathbf a_i\) lineair onafhankelijk zijn (Stelling 3.4.8).`,
    tex`Orthogonale projector: \((P\mathbf w,\mathbf v)=(\mathbf w,P\mathbf v)\) (Eigenschap 3.1). \(P_D\mathbf v=\sum c_i\mathbf a_i\) met \(Gc=[(\mathbf a_i,\mathbf v)]_i\) (normaalstelsel); orthonormaal: \(P_D\mathbf v=\sum(\mathbf a_i,\mathbf v)\mathbf a_i\).`,
    tex`Beste benadering in een unitaire ruimte \(=P_D\mathbf v\) (Stelling 3.4.9).`,
    tex`Gram-Schmidt (Algoritme 5) werkt in elke unitaire ruimte; op \(\{1,x,x^2,x^3\}\) in \(L^2[-1,1]\) geeft het de genormaliseerde Legendre-veeltermen. Givens en Householder veralgemenen niet (Opmerking 3.1).`,
    tex`Vermijd het normaalstelsel met de monomiale basis (\(\kappa(G_n)\) explodeert): orthonormaliseer, neem \(d_i=(\mathbf q_i,\mathbf v)\), en los enkel indien nodig \(\hat Rc=d\) op.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de beste \(L^2[0,1]\)-benadering van \(f(x)=x^2\) door een rechte \(c_0+c_1x\) via het normaalstelsel.</p>`,
      a: tex`<p>\(G=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}\), rechterlid \(\big((1,x^2),(x,x^2)\big)=(\tfrac13,\tfrac14)\).</p>
<p>Oplossen: \(c_0+\tfrac12c_1=\tfrac13\), \(\tfrac12c_0+\tfrac13c_1=\tfrac14\). Uit de eerste \(c_0=\tfrac13-\tfrac12c_1\); invullen: \(\tfrac16-\tfrac14c_1+\tfrac13c_1=\tfrac14\), dus \(c_1=1\), \(c_0=-\tfrac16\). De rechte is \(x-\tfrac16\).</p>` },
    { t: 'reken', q: tex`<p>Orthonormaliseer \(\{1,x\}\) in \(L^2[0,1]\) met Gram-Schmidt, en herbereken daarmee de vorige oefening.</p>`,
      a: tex`<p>\(q_1=1\). \(r_{12}=(1,x)=\tfrac12\), \(v_2=x-\tfrac12\), \(\|v_2\|^2=\tfrac1{12}\), \(q_2=\sqrt{12}\,(x-\tfrac12)\).</p>
<p>\(d_1=(1,x^2)=\tfrac13\), \(d_2=\sqrt{12}\big(\tfrac14-\tfrac16\big)=\tfrac{\sqrt{12}}{12}\). Dan \(g=\tfrac13+\tfrac{\sqrt{12}}{12}\sqrt{12}(x-\tfrac12)\) \(=\tfrac13+x-\tfrac12=x-\tfrac16\). ✓</p>` },
    { t: 'begrip', q: tex`<p>Waarom staat in \(\hat R\) van Voorbeeld 3.2 een nul op plaats \((1,2)\), \((2,3)\), \((1,4)\) en \((3,4)\)?</p>`,
      a: tex`<p>\(r_{ij}=(P_{i-1},x^{j-1})\) \(=\int_{-1}^1P_{i-1}(x)x^{j-1}\,\mathrm dx\). \(P_k\) heeft dezelfde pariteit als \(k\). Is \((i-1)+(j-1)\) oneven, dan is de integrand oneven en de integraal over \([-1,1]\) nul. Dat geldt precies voor \((1,2),(2,3),(1,4),(3,4)\).</p>` },
    { t: 'examen', q: tex`<p>Je wil \(f\in L^2[-1,1]\) benaderen door een veelterm van graad 12. Vergelijk het oplossen van het normaalstelsel in de monomiale basis met het gebruik van de Legendre-basis: rekenwerk, stabiliteit, en wat er gebeurt als je de graad met één verhoogt.</p>`,
      a: tex`<p><b>Monomiaal</b>: \(13\times13\) normaalstelsel met \(\kappa(G_{12})\approx3\cdot10^8\): je verliest zo'n acht cijfers. Graad verhogen geeft een nieuw stelsel en verandert alle coëfficiënten.</p>
<p><b>Legendre</b>: \(G=I\), geen stelsel: \(d_k=(P_k,f)\), dertien integralen. Stabiel. Graad verhogen voegt één term toe; de oude \(d_k\) blijven (zoals Tabel 2.2 in hoofdstuk 2). Coëfficiënten in de monomiale basis heb je enkel nodig als dat expliciet gevraagd is, via \(\hat Rc=d\) (en dat stelsel is zelf slecht geconditioneerd).</p>` },
  ],
});
