/* =====================================================================
   Hoofdstuk 6 · stap 2: De methode van Forsythe in de praktijk (§6.1.4)
   ===================================================================== */
lessons.push({
  id: 'h6-forsythe', title: 'De methode van Forsythe',
  lead: 'Discreet orthogonale veeltermen bouw je met dezelfde drietermsrecursie als in hoofdstuk 4, nu met sommen. Forsythe bewaart enkel hun waarden in de meetpunten en berekent de coëfficiënten uit het residu.',
  build(root) {
    add(root, tex`<div class="prose"><h2>De orthogonale veeltermen</h2>
<p>Discreet orthogonale veeltermen \(p_0,p_1,\dots\) van opeenvolgende graad hebben alle eigenschappen van §4.2, met het scalair product (6.1). In het bijzonder voldoen ze aan de drietermsrecursie</p>
$$\begin{aligned}p_{-1}&\equiv0,\qquad p_0\equiv\lambda_0,\\p_k&=\lambda_k\bigl((x-\alpha_k)p_{k-1}-\beta_kp_{k-2}\bigr),\quad k\ge1,\end{aligned} \tag{6.11}$$
<p>met</p>
$$\alpha_k=\frac{\sum_iw_ix_i\,p_{k-1}(x_i)^2}{\sum_iw_i\,p_{k-1}(x_i)^2},$$
$$\beta_k=\frac{\sum_iw_ix_i\,p_{k-1}(x_i)\,p_{k-2}(x_i)}{\sum_iw_i\,p_{k-2}(x_i)^2}.$$
<p>Per veelterm zijn dat <b>drie sommen</b>: de noemer van \(\beta_k\) is die van \(\alpha_{k-1}\). Meestal neemt men monische veeltermen, \(\lambda_k=1\).</p></div>`);
    add(root, B('voorbeeld', ': Forsythe met de hand, drie punten', tex`<p><b>Gegeven.</b> \(x_i=1,2,3\), \(w_i=1\), monisch.</p>
<h4>1. p₁</h4>
<p>\(p_0=1\), \(\alpha_1=\tfrac{1+2+3}3=2\), \(p_1=x-2\) met waarden \(-1,0,1\).</p>
<h4>2. p₂</h4>
<p>\(\beta_2=\dfrac{1\cdot(-1)+2\cdot0+3\cdot1}{3}=\tfrac23\), \(\alpha_2=\dfrac{1\cdot1+0+3\cdot1}{1+0+1}=2\), dus \(p_2=(x-2)^2-\tfrac23\) met waarden \(\tfrac13,-\tfrac23,\tfrac13\).</p>
<h4>3. Controle</h4>
<p>\((p_0,p_1)=-1+0+1=0\), \((p_0,p_2)=\tfrac13-\tfrac23+\tfrac13=0\), \((p_1,p_2)=-\tfrac13+\tfrac13=0\). ✓</p>
<h4>4. Ander gewicht</h4>
<p>Met \(w=(1,1,3)\) is \(\alpha_1=\dfrac{1+2+9}{5}=\tfrac{12}5\): het zware punt \(x=3\) trekt \(\alpha_1\) naar rechts.</p>`));
    add(root, B('voorbeeld', ': vier equidistante punten', tex`<p><b>Gegeven.</b> \(x_i=0,1,2,3\), \(w_i=1\), monisch.</p>
<h4>1. p₁</h4>
<p>\(\alpha_1=\tfrac32\), \(p_1=x-\tfrac32\), waarden \(-\tfrac32,-\tfrac12,\tfrac12,\tfrac32\), \(\|p_1\|^2=5\).</p>
<h4>2. p₂</h4>
<p>\(\beta_2=\dfrac{0+1\cdot(-\tfrac12)+2\cdot\tfrac12+3\cdot\tfrac32}{4}\) \(=\tfrac54\) (\(=\|p_1\|^2/\|p_0\|^2\)), \(\alpha_2=\dfrac{\tfrac14+\tfrac24+\tfrac{27}4}{5}=\tfrac32\). Dus \(p_2=(x-\tfrac32)^2-\tfrac54\), waarden \(1,-1,-1,1\).</p>
<p><b>Besluit.</b> Op een rooster dat symmetrisch is rond \(\tfrac32\) zijn alle \(\alpha_k=\tfrac32\), net zoals \(\alpha_k=0\) bij Legendre op \([-1,1]\).</p>`));

    add(root, tex`<div class="prose"><h2>De benadering</h2>
<p>Volgens (4.7) is</p>
$$y_n(x)=\sum_{k=0}^na_kp_k(x),\qquad a_k=\frac{\sum_iw_i\,p_k(x_i)\,f_i}{\sum_iw_i\,p_k(x_i)^2}. \tag{6.13}$$
<p>De teller is nieuw, de noemer is die van \(\alpha_{k+1}\): drie sommen per graad. Voor grote \(k\) worden de \(p_k(x_i)\) groot en wisselend van teken, zodat fouten op de \(f_i\) zich sterk voortplanten. Daarom gebruikt men</p>
$$a_k=\frac{\sum_iw_i\,p_k(x_i)\,r_{k-1,i}}{\sum_iw_i\,p_k(x_i)^2},\qquad r_{k-1,i}=f_i-\sum_{j=0}^{k-1}a_jp_j(x_i).$$
<p>Wiskundig is dat hetzelfde (\(p_k\) staat loodrecht op \(p_0,\dots,p_{k-1}\)), maar het residu \(r_{k-1}\) wordt kleiner met \(k\), en daarmee ook de afrondingsfouten. Het is de discrete tegenhanger van gewijzigde Gram-Schmidt.</p></div>`);
    add(root, B('voorbeeld', ': een rechte met p₀ en p₁', tex`<p><b>Gegeven.</b> \(x_i=0,1,2\), \(f_i=1,2,2\), \(w_i=1\).</p>
<h4>1. Veeltermen</h4>
<p>\(p_0=1\), \(\alpha_1=1\), \(p_1=x-1\) met waarden \(-1,0,1\).</p>
<h4>2. Coëfficiënten</h4>
<p>\(a_0=\tfrac{1+2+2}3=\tfrac53\), \(a_1=\dfrac{-1+2}{2}=\tfrac12\). Via het residu \(r_0=\bigl(-\tfrac23,\tfrac13,\tfrac13\bigr)\): \(a_1=\dfrac{\tfrac23+\tfrac13}2=\tfrac12\), hetzelfde.</p>
<p><b>Besluit.</b> \(y=\tfrac53+\tfrac12(x-1)=\tfrac76+\tfrac12x\): dezelfde rechte als met het monomiale normaalstelsel, zonder een stelsel op te lossen.</p>`));
    add(root, B('voorbeeld', ': de parabool via Forsythe', tex`<p><b>Gegeven.</b> \(x_i=0,1,2,3\), \(f_i=1,2,2,1\), met \(p_0,p_1,p_2\) van hierboven.</p>
<h4>Coëfficiënten</h4>
<p>\(a_0=\tfrac64=\tfrac32\); \(a_1=\dfrac{-\tfrac32-1+1+\tfrac32}{5}=0\); \(a_2=\dfrac{1-2-2+1}{4}=-\tfrac12\).</p>
<h4>Terug naar monomen</h4>
<p>\(y_2=\tfrac32-\tfrac12\bigl((x-\tfrac32)^2-\tfrac54\bigr)\) \(=1+\tfrac32x-\tfrac12x^2\). ✓</p>
<p><b>Besluit.</b> \(a_1=0\) omdat de data symmetrisch liggen rond \(\tfrac32\) en \(p_1\) daar antisymmetrisch is.</p>`));
    add(root, B('opmerking', ': waarden bewaren, geen coëfficiënten', tex`<p>Je zou elke \(p_k\) als \(b_{k0}+b_{k1}x+\dots+b_{kk}x^k\) (6.15) kunnen opslaan. Maar de formules hebben enkel de <b>waarden</b> \(p_k(x_i)\) nodig, en de \(b_{kj}\) worden groot en geven instabiliteit. Forsythe bewaart daarom de vectoren \(p_{k-1}(x_i)\) en \(p_{k-2}(x_i)\) en berekent</p>
$$p_k(x_i)=\lambda_k\bigl((x_i-\alpha_k)\,p_{k-1}(x_i)-\beta_k\,p_{k-2}(x_i)\bigr)$$
<p>voor \(i=1,\dots,N\),</p>
<p>waarna \(p_{k-2}(x_i)\) overschreven mag worden. Evalueren in een nieuw punt doe je met Smith (§4.3.2) uit \(a_k,\alpha_k,\beta_k\). Dat spaart tijd en is stabieler.</p>`));

    add(root, tex`<div class="prose"><h2>Keuze van de gewichten</h2>
<p>Meet je in \(x_i\) \(m\) keer, met gemiddelde \(f_i\) en spreiding \(s_i\),</p>
$$f_i=\frac1m\sum_{k=1}^mf_{i,k},\qquad s_i=\sqrt{\frac{\sum_k(f_{i,k}-f_i)^2}{m-1}},$$
<p>dan geeft \(w_i=1/s_i^2\) een statistisch optimale benadering: nauwkeurige punten tellen zwaarder. Meestal levert de experimentator de \(s_i\) (uit het testen van de apparatuur). Zonder informatie neem je \(w_i=1\). Andere keuzes:</p>
<ul><li>\(w_i=(1-x_i^2)^{-1/2}\) (na herschalen naar \([-1,1]\)) voor een gelijkmatiger foutverloop, zoals bij Chebyshev;</li>
<li>voor <b>relatieve</b> fouten \(\sum w_i\bigl(\frac{f_i-y_n(x_i)}{f_i}\bigr)^2\) neem je \(w_i^\star=w_i/f_i^2\). Dat gaat niet als een \(f_i=0\); heeft \(f\) een nulpunt, dan moet de benadering daar ook nul zijn.</li></ul></div>`);
    add(root, B('voorbeeld', ': een nauwkeurig middelpunt', tex`<p><b>Gegeven.</b> \((0,1)\), \((1,2)\), \((2,2)\) met \(s_i^2=1,\ 0.25,\ 1\), dus \(w=(1,4,1)\).</p>
<h4>1. Sommen</h4>
<p>\(\sum w=6\), \(\sum wx=6\), \(\sum wx^2=8\), \(\sum wf=11\), \(\sum wxf=12\).</p>
<h4>2. Oplossen</h4>
<p>\(6c_0+6c_1=11\), \(6c_0+8c_1=12\): \(c_1=\tfrac12\), \(c_0=\tfrac43\).</p>
<p><b>Besluit.</b> Zelfde helling als zonder gewichten, maar de constante stijgt van \(\tfrac76\) naar \(\tfrac43\): de rechte schuift naar het betrouwbare punt \((1,2)\).</p>`));
    add(root, B('voorbeeld', ': relatieve fouten', tex`<p><b>Gegeven.</b> \((1,2)\), \((2,4)\), \((4,7)\), \(w_i=1\), \(y=c_0+c_1x\).</p>
<h4>1. Absoluut</h4>
<p>\(3c_0+7c_1=13\), \(7c_0+21c_1=38\): \(c_1=\tfrac{23}{14}\approx1.643\), \(c_0=\tfrac12\).</p>
<h4>2. Relatief, w* = 1/fᵢ²</h4>
<p>\(w^\star=\bigl(\tfrac14,\tfrac1{16},\tfrac1{49}\bigr)\) geeft \(c_0^\star\approx0.306\), \(c_1^\star\approx1.732\).</p>
<h4>3. Relatieve residuen</h4>
<p>Absoluut: \(|r_i/f_i|\approx0.071,\ 0.054,\ 0.010\). Relatief: \(\approx0.019,\ 0.057,\ 0.033\).</p>
<p><b>Besluit.</b> Met \(w^\star\) verschuift de nadruk naar het kleine punt \((1,2)\), waar dezelfde absolute fout relatief het zwaarst weegt; de relatieve fouten worden gelijkmatiger.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, de graad kiezen met de coëfficiënten</h2>
<p><b>De vraag.</b> Je hebt 60 meetpunten van een gladde functie met ruis \(\sigma=0.05\). Welke graad \(n\) geeft de beste benadering van de echte functie? En kan je dat zien zonder die functie te kennen?</p>
<p><b>Wat je ziet.</b> Boven de meetpunten, de echte functie (gestreept) en de benadering \(y_n\) van Forsythe. Onder de bijdrage van elke term \(a_kp_k\), gemeten als rms in de punten. De rode lijn is het ruisniveau \(\sigma/\sqrt N\). De zin eronder geeft de grootste afwijking van \(y_n\) tegenover de echte functie.</p>
<p><b>Probeer dit.</b> Verhoog \(n\) en zoek de graad met de kleinste afwijking. Kijk dan waar die graad ligt in de onderste grafiek. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const sig = 0.05, fn = x => Math.sin(2.5 * x) + 0.4 * Math.cos(7 * x), N = 60, xs = linspace(-1, 1, N), e = noisyData(() => 0, xs, 1, 3);
      const f = xs.map((x, i) => fn(x) + sig * e[i]), w = xs.map(() => 1), xx = linspace(-1, 1, 301);
      const fit = forsytheFit(xs, f, w, 18), floor = sig / Math.sqrt(N);
      const bijdr = fit.a.map((a, k) => [k, Math.max(Math.abs(a) * Math.sqrt(fit.F.nrm[k] / N), 1e-4)]);
      const errs = Array.from({ length: 19 }, (_, n) => { const F = forsytheFit(xs, f, w, n); return Math.max(...xx.map(x => Math.abs(F.y(x) - fn(x)))); });
      const emin = Math.min(...errs);
      const draw = n => {
        const fitN = forsytheFit(xs, f, w, n), ok = errs[n] <= 1.05 * emin;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [-1.9, 1.9], xlabel: 'x', height: 210, aria: 'meetpunten en benadering',
          series: [{ pts: xs.map((x, i) => [x, f[i]]), color: 'var(--muted)', marker: true, r: 2.2, noLine: true, label: 'meetpunten' }, { pts: xx.map(x => [x, fn(x)]), color: 'var(--ink)', dash: '4 3', label: 'echte functie' }, { pts: xx.map(x => [x, fitN.y(x)]), color: 'var(--accent)', width: 2.5, label: `y${String(n).replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q])}` }] })
          + ui.plot({ x: [0, 18], y: [1e-4, 10], ylog: true, xlabel: 'k', ylabel: 'rms van aₖpₖ', height: 170, aria: 'bijdrage per term',
            series: [{ pts: bijdr, color: 'var(--accent)', marker: true, r: 3, label: 'bijdrage van term k' }, { pts: [[0, floor], [18, floor]], color: 'var(--hot)', dash: '4 3', label: 'ruisniveau σ/√N' }, { pts: [[n, 1e-4], [n, 10]], color: 'var(--muted)', dash: '2 4' }] })
          + DEMO.note(ok
            ? `Gevonden. Met graad ${n} wijkt y${String(n).replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q])} hoogstens ${nl(errs[n], 3)} af van de echte functie. Dat is ongeveer σ. Een hogere graad helpt niet meer.`
            : `Met graad ${n} wijkt de benadering hoogstens ${nl(errs[n], 3)} af van de echte functie.${n > 12 ? ' De extra termen volgen de ruis.' : ''}`, ok);
      };
      const sl = ui.slider(c, { label: 'graad n', min: 0, max: 18, step: 1, value: 4 }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 10));
      draw(4);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Graad 10 tot 12 geeft de kleinste afwijking, ongeveer \(0.05\). Dat zie je ook zonder de echte functie. Term 10 is de laatste term die duidelijk boven het ruisniveau ligt. Daarna beschrijven de termen enkel nog ruis. Met Forsythe kost elke extra graad maar één stap, en de vorige \(a_k\) blijven gelijk. Je kan dus de graad verhogen tot de coëfficiënten op het ruisniveau komen. De termen 7 en 9 zijn klein. Ze zijn oneven, net als \(\sin(2.5x)\), en dat stuk is al goed benaderd. Het even stuk \(0.4\cos(7x)\) schommelt sneller en vraagt meer termen.</p></div>`);
    ui.quiz(root, { q: 'Waarom berekent men aₖ beter met het residu r_{k−1} dan met f?',
      opts: ['Het is goedkoper', 'Het residu wordt kleiner met k, dus de afrondingsfouten ook', 'De formule met f is fout'], correct: 1,
      why: 'Theoretisch geven beide hetzelfde (pₖ ⊥ p₀, …, pₖ₋₁). Numeriek vermijdt de residuvorm dat grote, wisselende pₖ(xᵢ) vermenigvuldigd worden met de volle fᵢ, zoals bij gewijzigde Gram-Schmidt.' });
  },
  kern: [
    tex`Forsythe: \(p_k=(x-\alpha_k)p_{k-1}-\beta_kp_{k-2}\) met \(\alpha_k,\beta_k\) als sommen; drie sommen per graad, \(O(nN)\) werk.`,
    tex`\(a_k=\sum w_ip_k(x_i)r_{k-1,i}\) \(/\sum w_ip_k(x_i)^2\): via het residu voor stabiliteit.`,
    tex`Bewaar \(p_k(x_i)\) (twee vectoren), niet de monomiale coëfficiënten.`,
    tex`Gewichten: \(w_i=1/s_i^2\) (statistisch), \((1-x_i^2)^{-1/2}\) (gelijkmatig), \(w_i/f_i^2\) (relatieve fout).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken \(p_0,p_1,p_2\) voor \(x_i=-1,0,1\), \(w_i=1\), monisch, en controleer \((p_1,p_2)=0\).</p>`,
      a: tex`<p>\(\alpha_1=0\), \(p_1=x\); \(\beta_2=\tfrac23\), \(\alpha_2=\dfrac{-1+0+1}2=0\): \(p_2=x^2-\tfrac23\), waarden \(\tfrac13,-\tfrac23,\tfrac13\). \((p_1,p_2)=-\tfrac13+0+\tfrac13=0\).</p>` },
    { t: 'reken', q: tex`<p>Fit met Forsythe een rechte door \((-1,0)\), \((0,1)\), \((1,3)\).</p>`,
      a: tex`<p>\(p_0=1\), \(p_1=x\). \(a_0=\tfrac43\), \(a_1=\dfrac{0\cdot(-1)+1\cdot0+3\cdot1}{2}=\tfrac32\). \(y=\tfrac43+\tfrac32x\).</p>` },
    { t: 'begrip', q: tex`<p>Je metingen hebben spreiding \(s_i=0.1\) links en \(s_i=0.5\) rechts. Welke gewichten neem je, en wat verandert er aan de benadering?</p>`,
      a: tex`<p>\(w_i=1/s_i^2\): 100 links, 4 rechts. Links moet de benadering 25 keer zwaarder kloppen; rechts mag ze meer afwijken. Zo volgt ze de betrouwbare punten en wordt ze minder door de ruis rechts beïnvloed.</p>` },
    { t: 'examen', q: tex`<p>Beschrijf de methode van Forsythe: hoe bepaal je de orthogonale veeltermen en de coëfficiënten, wat bewaar je, en waarom?</p>`,
      a: tex`<p>Drietermsrecursie met discrete \(\alpha_k,\beta_k\) (drie sommen per graad); \(a_k\) uit het residu; je bewaart enkel de vectoren \(p_{k-1}(x_i),p_{k-2}(x_i)\) en de recursiecoëfficiënten, omdat de monomiale coëfficiënten groot en instabiel zijn en omdat de formules enkel de waarden in de punten gebruiken. Graad ophogen kost één stap extra; de vorige \(a_k\) blijven.</p>` },
  ],
});
