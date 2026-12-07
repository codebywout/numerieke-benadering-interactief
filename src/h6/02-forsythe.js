/* =====================================================================
   Hoofdstuk 6 · stap 2: De methode van Forsythe in de praktijk (§6.1.4)
   ===================================================================== */
lessons.push({
  id: 'h6-forsythe', title: 'De methode van Forsythe',
  lead: 'Hoe werkt de methode van Forsythe in de praktijk? Je bouwt de orthogonale veeltermen met een drietermsrecursie en bewaart enkel hun waarden in de meetpunten. De coëfficiënten bereken je uit het residu, en de gewichten kies je volgens de meetfouten.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Met veeltermen die orthogonaal zijn voor de som is het normaalstelsel diagonaal. Elke coëfficiënt volgt dan uit één breuk. Je moet die veeltermen wel eerst maken. Dat gaat met dezelfde drietermsrecursie als in hoofdstuk 4. Alleen worden de integralen sommen over de meetpunten.</p>
<p>Forsythe voegde twee praktische ideeën toe. Bewaar niet de coëfficiënten van de veeltermen, maar hun waarden in de meetpunten. Meer heb je nooit nodig. En bereken elke nieuwe coëfficiënt uit het residu van de vorige benadering. Dat geeft minder afrondingsfouten. Tot slot kies je de gewichten zo dat betrouwbare meetpunten zwaarder doorwegen.</p>
<h2>Het bepalen van de rij van orthogonale veeltermen</h2>
<p>Neem een rij veeltermen \(p_0(x),p_1(x),p_2(x),\ldots\) van opeenvolgende graad. Ze staan orthogonaal op elkaar voor de som over de punten \(x_1,\ldots,x_N\). Ze hebben dus alle eigenschappen van §4.2, met het discrete scalair product (6.1). Zo staat elke \(p_k\) orthogonaal op alle veeltermen van lagere graad. De recursie wordt nu</p>
$$\begin{aligned}&p_{-1}(x)\equiv0,\qquad p_0(x)\equiv\lambda_0,\\&p_k(x)=\lambda_k\bigl((x-\alpha_k)p_{k-1}(x)-\beta_kp_{k-2}(x)\bigr)\\&\qquad\text{voor}\quad k=1,2,\ldots\end{aligned} \tag{6.11}$$
<p>met</p>
$$\begin{aligned}&\alpha_k=\frac{\sum_{i=1}^Nw_ix_ip_{k-1}(x_i)^2}{\sum_{i=1}^Nw_ip_{k-1}(x_i)^2}\quad\text{en}\\&\beta_k=\frac{\sum_{i=1}^Nw_ix_ip_{k-1}(x_i)p_{k-2}(x_i)}{\sum_{i=1}^Nw_ip_{k-2}(x_i)^2}.\end{aligned} \tag{6.12}$$
<p>Dat zijn de formules van §4.2 met \((f,g)=\sum_iw_if_ig_i\). Zo is \(\alpha_k=(xp_{k-1},p_{k-1})/(p_{k-1},p_{k-1})\) en \(\beta_k=(xp_{k-1},p_{k-2})/(p_{k-2},p_{k-2})\). Per veelterm \(p_k\) moet je maar 3 sommen berekenen. De noemer van \(\beta_k\) is immers ook de noemer van \(\alpha_{k-1}\). Die heb je dus al. De \(\lambda_k\) mag je vrij kiezen om de veeltermen op een of andere manier te normaliseren. Meestal neemt men ze monisch, dus \(\lambda_k=1\).</p>
<p>Een voorbeeld met de hand. Neem \(x_i=1,2,3\), \(w_i=1\) en monische veeltermen. Dan is \(p_0=1\) en \(\alpha_1=\tfrac{1+2+3}{3}=2\). Dus \(p_1=x-2\), met waarden \(-1,0,1\). Verder is</p>
$$\begin{aligned}&\beta_2=\frac{1\cdot(-1)+2\cdot0+3\cdot1}{3}=\frac23\quad\text{en}\\&\alpha_2=\frac{1\cdot1+2\cdot0+3\cdot1}{1+0+1}=2.\end{aligned}$$
<p>Dus \(p_2=(x-2)^2-\tfrac23\), met waarden \(\tfrac13,-\tfrac23,\tfrac13\). Controleer. \((p_0,p_1)=-1+0+1=0\), \((p_0,p_2)=\tfrac13-\tfrac23+\tfrac13=0\) en \((p_1,p_2)=-\tfrac13+0+\tfrac13=0\). Met \(w=(1,1,3)\) zou \(\alpha_1=\tfrac{1+2+9}{5}=\tfrac{12}5\) zijn. Het zware punt \(x=3\) trekt \(\alpha_1\) naar rechts.</p>
<h2>Het bepalen van de benadering</h2>
<p>Volgens (4.7) is de discrete benadering</p>
$$y_n(x)=\sum_{k=0}^na_kp_k(x)\quad\text{met}\quad a_k=\frac{\sum_{i=1}^Nw_ip_k(x_i)f_i}{\sum_{i=1}^Nw_ip_k(x_i)^2}. \tag{6.13}$$
<p>De teller van \(a_k\) is nieuw. De noemer is die van \(\alpha_{k+1}\). Per graad \(k\) moet je dus in totaal maar drie sommen opbouwen.</p>
<p>Voor grote \(k\) kunnen de waarden \(p_k(x_i)\) vrij groot worden, met afwisselend teken. Fouten op de \(f_i\) planten zich dan sterk voort. Daarom vervangt men (6.13) door</p>
$$\begin{aligned}a_k&=\frac{\sum_{i=1}^Nw_ip_k(x_i)\Bigl(f_i-\sum_{j=0}^{k-1}a_jp_j(x_i)\Bigr)}{\sum_{i=1}^Nw_ip_k(x_i)^2}\\&=\frac{\sum_{i=1}^Nw_ip_k(x_i)\,r_{k-1,i}}{\sum_{i=1}^Nw_ip_k(x_i)^2}.\end{aligned} \tag{6.14}$$
<p>Hier is \(r_{k-1,i}\) het residu van de benadering van graad \(k-1\) in \(x_i\). In theorie is dit hetzelfde als (6.13). De extra term in de teller is immers</p>
$$\sum_{i=1}^Nw_ip_k(x_i)\sum_{j=0}^{k-1}a_jp_j(x_i)=\sum_{j=0}^{k-1}a_j\,(p_k,p_j)=0,$$
<p>want \(p_k\) staat orthogonaal op \(p_0,\ldots,p_{k-1}\). In de praktijk geeft (6.14) betere resultaten. De residuen \(r_{k-1,i}\) worden kleiner met toenemende \(k\). Zo daalt de invloed van afrondingsfouten sterk.</p>
<p>Een voorbeeld. Neem \(x_i=0,1,2\), \(f_i=1,2,2\) en \(w_i=1\). Dan is \(p_0=1\), \(\alpha_1=1\) en \(p_1=x-1\), met waarden \(-1,0,1\). Uit (6.13) volgt \(a_0=\tfrac{1+2+2}{3}=\tfrac53\). Het residu is dan \(r_0=\bigl(-\tfrac23,\tfrac13,\tfrac13\bigr)\). Met (6.14) is \(a_1=\tfrac{2/3+1/3}{2}=\tfrac12\). Dus \(y_1=\tfrac53+\tfrac12(x-1)=\tfrac76+\tfrac12x\). Dat is dezelfde rechte als in de vorige les, zonder een stelsel op te lossen.</p>
<h2>Het bewaren van de orthogonale veeltermen</h2>
<p>Je zou de orthogonale veeltermen kunnen schrijven als</p>
$$p_k(x)=b_{k0}+b_{k1}x+\cdots+b_{kk}x^k. \tag{6.15}$$
<p>De \(b_{kj}\) vind je door (6.15) in te vullen in de recursie (6.11). Je rangschikt het rechterlid naar machten van \(x\) en stelt de coëfficiënten van gelijke machten links en rechts gelijk. Maar de formules voor \(\alpha_k\), \(\beta_k\) en \(a_k\) hebben enkel de waarden van de veeltermen in de punten \(x_i\) nodig. Met (6.15) moet je de veeltermen dus in al die punten evalueren. Dat vraagt enorm veel rekenwerk en geeft numerieke problemen. Je mag immers grote coëfficiënten \(b_{kj}\) verwachten, en die maken het rekenen instabiel.</p>
<p>Forsythe stelde daarom voor om niet de \(b_{kj}\) te bewaren, maar de waarden van \(p_k\) in de punten \(x_i\). Die volgen rechtstreeks uit \(p_{k-1}(x_i)\) en \(p_{k-2}(x_i)\) met de recursie</p>
$$p_k(x_i)=\lambda_k\bigl((x_i-\alpha_k)p_{k-1}(x_i)-\beta_kp_{k-2}(x_i)\bigr) \tag{6.16}$$
<p>voor \(i=1,\ldots,N\). De cursus schrijft (6.16) zonder de buitenste haakjes. Met \(\lambda_k=1\) maakt dat niets uit. Je bewaart enkel \(p_{k-1}(x_i)\) en \(p_{k-2}(x_i)\). Zodra \(p_k(x_i)\) berekend is, mag je \(p_{k-2}(x_i)\) overschrijven. Die heb je niet meer nodig. Dat spaart veel tijd, zeker voor grote \(n\), en het rekenen wordt stabieler. Wil je \(y_n\) later in een nieuw punt kennen, dan gebruik je het rekenschema van Smith (§4.3.2) met de \(a_k\), \(\alpha_k\) en \(\beta_k\).</p>
<h2>Keuze van de gewichten</h2>
<p>De gewichten \(w_i\) kan je op statistische gronden kiezen. Stel dat je \(f_i\) in \(x_i\) niet één keer meet, maar \(m\) keer. Die metingen zijn toevallige waarden uit een statistische verdeling. Je krijgt waarden \(f_{i,k}\) met gemiddelde \(f_i\) en spreiding \(s_i\).</p>
$$f_i=\sum_{k=1}^mf_{i,k}/m\quad\text{en}\quad s_i=\sqrt{\sum_{k=1}^m(f_{i,k}-f_i)^2/(m-1)}. \tag{6.17}$$
<p>Men kan aantonen dat je een soort statistisch optimale benadering krijgt als</p>
$$w_i=1/s_i^2. \tag{6.18}$$
<p>Een nauwkeurig punt heeft een kleine spreiding en dus een groot gewicht. Meestal berekent het programma de \(s_i^2\) niet zelf. De experimentator geeft ze op. Vaak kent die ze vooraf, door de apparatuur te testen.</p>
<p>Een voorbeeld. Neem \((0,1)\), \((1,2)\), \((2,2)\) met \(s_i^2=1\), \(0.25\) en \(1\). Dan is \(w=(1,4,1)\). Het normaalstelsel voor een rechte wordt \(6c_0+6c_1=11\) en \(6c_0+8c_1=12\). Dus \(c_1=\tfrac12\) en \(c_0=\tfrac43\). Zonder gewichten was \(c_0=\tfrac76\). De rechte schuift op naar het betrouwbare middelste punt.</p>
<p>Ken je het statistische gedrag van de apparatuur niet, dan neem je bijvoorbeeld alle \(w_i=1\). Wil je een gelijkmatiger verloop van de fout over het interval, dan kan je bijvoorbeeld \(w_i=(1-x_i^2)^{-1/2}\) nemen. Je moet de punten dan wel eerst naar \([-1,1]\) herleiden. Dat gewicht hoort bij de Chebyshev-veeltermen uit hoofdstuk 4.</p>
<p>In sommige toepassingen tellen de relatieve fouten. Dan wil je</p>
$$\sum_{i=1}^Nw_i\left(\frac{f_i-y_n(x_i)}{f_i}\right)^2 \tag{6.19}$$
<p>minimaliseren. Dat doe je met een gewone, absolute kleinste-kwadratenbenadering met de gewijzigde gewichten</p>
$$w_i^\star=w_i/f_i^2. \tag{6.20}$$
<p>Breng de noemer \(f_i^2\) gewoon bij het gewicht. Dan staat er \(\sum_iw_i^\star\bigl(f_i-y_n(x_i)\bigr)^2\). Dat lukt niet als één of meer \(f_i\) nul zijn. Wil je zo een benadering voor een functie met een nulpunt in het interval, dan moet je eisen dat de benadering in de nulpunten van \(f\) ook nul is.</p></div>`);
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
});
