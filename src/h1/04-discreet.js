/* =====================================================================
   Hoofdstuk 1 · stap 4: Discrete data, overfitting en regularisatie (§1.4.2–1.6)
   ===================================================================== */
lessons.push({
  id: 'h1-discreet', title: 'Meetdata, overfitting en regularisatie',
  lead: 'Leg je bij ruizige meetpunten best een kromme door elk punt? Nee. Je zoekt een benadering met minder parameters dan punten, of je straft een te ingewikkeld model af. Dat laatste heet regularisatie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Meetdata bevatten ruis. Een kromme die door elk meetpunt gaat, volgt ook die ruis. Ze zegt dan weinig over de functie die je eigenlijk zoekt. Een te eenvoudige kromme gooit samen met de ruis ook het signaal weg. Je zoekt een evenwicht tussen die twee.</p>
<p>Het vinden van de beste benadering is altijd een optimalisatieprobleem. Je minimaliseert de afstand tussen data en model. Wil je het model eenvoudig houden, dan tel je er een straf bij op voor de grootte van de coëfficiënten.</p>

<h2>Benaderen van een discrete functie</h2>
<p>In veel praktische problemen krijg je een functie als tabel, met abscissen \(x_1,\ldots,x_N\) en bijbehorende ordinaten \(f_1,\ldots,f_N\). Zo'n tabel kan uit de numerieke evaluatie van een continue functie komen. Misschien is die functie maar impliciet gegeven, bijvoorbeeld als oplossing van een differentiaalvergelijking. De waarden komen dan uit een numerieke methode en zijn vrij nauwkeurig.</p>
<p>De tabel kan ook komen uit een experimenteel opgemeten kromme of uit een bemonsterd analoog signaal. Dan zijn er meetfouten en kan het signaal verstoord zijn door ruis. Figuur 1.6 van de cursus toont zo'n signaal, hieronder nagebootst.</p>
<figure class="fig-plot h1-fig16"></figure>
<p>Met \(N\) punten zou je een interpolerende veelterm van graad \(N-1\) door alle punten kunnen leggen. Er zijn goede redenen om dat niet te doen en liever een benadering van lagere graad te nemen.</p>
<ul><li>De interpolant volgt de meetfouten en de toevallige schommelingen van de ruis exact. Dat kan niet de bedoeling zijn. Meestal wil je een benadering met een zacht verloop, zodat meetfouten en ruis weggefilterd worden. Dat heet <b>vereffenen van krommen</b>, in het Engels <em>curve fitting</em>.</li>
<li>Ook zonder grove meetfouten en met verwaarloosbare ruis zijn de gegevens wellicht niet nauwkeurig genoeg voor een interpolant van hoge graad. Zijn ze bijvoorbeeld gegeven tot op 5 juiste cijfers, dan heeft een nauwkeurigere benadering geen zin.</li>
<li>Vaak wil je de gegevens reduceren of comprimeren. Je wil een grote tabel benaderen met een functie met een zeer compact voorschrift. Het aantal coëfficiënten moet dan veel kleiner zijn dan het aantal gegevens.</li>
<li>Veeltermen van zeer hoge graad opstellen en evalueren geeft vaak numerieke problemen. Door de eindige getallenvoorstelling planten afrondingsfouten zich sterk voort. Het eindresultaat heeft dan maar een paar juiste beduidende cijfers.</li></ul>
<p>Wil je toch interpoleren in een grote, nauwkeurige tabel, dan zijn er twee mogelijkheden. Je kan het interval opdelen in kleinere stukken en op elk stuk met een lage graad interpoleren. Dan moet je verschillende veeltermen opstellen en bewaren, en ze goed aan elkaar koppelen. Of je kiest maar een paar punten uit de tabel. Dan laat je informatie ongebruikt, en het is niet duidelijk welke punten je best kiest.</p>
<p>Liefst gebruik je alle punten. Dat doet de <b>discrete kleinste-kwadratenbenadering</b>. Het criterium lijkt op (1.13), maar de integraal wordt een som over alle meetpunten.</p>
$$\begin{aligned}\text{minimaliseer}\quad\sum_{i=1}^{N}w_i\bigl(f_i-{}&(a_0+a_1x_i+a_2x_i^2\\&+a_3x_i^3+a_4x_i^4)\bigr)^2\end{aligned} \tag{1.17}$$
<p>De gewichtsfunctie is nu een rij van \(N\) getallen \(w_i\). Daarmee geef je sommige koppels \((x_i,f_i)\) meer belang dan andere. De rode kromme in de figuur hierboven is de vierdegraadsbenadering met (1.17) en \(w_i=1\), zoals rechts in Figuur 1.6 van de cursus.</p>
<p>Zijn de gegevens nauwkeurig genoeg, dan kan je ook de discrete versie van (1.12) nemen. Bij het <b>discrete minimaxcriterium</b> zoek je onder alle veeltermen van een bepaalde graad of lager de veelterm die</p>
$$\max_{i=1,\ldots,N}\bigl|f_i-(a_0+a_1x_i+a_2x_i^2+a_3x_i^3+a_4x_i^4)\bigr|$$
<p>minimaal maakt. Ook dat is een minimalisatieprobleem.</p>

<h2>Een klein rekenvoorbeeld</h2>
<p>Gegeven zijn vijf meetpunten. We zoeken de rechte \(y=a+bx\) die er het best bij past. Het best betekent hier dat de som van de kwadraten van de verticale afstanden zo klein mogelijk is. Dat is (1.17) met alle \(w_i=1\).</p>
$$\min_{a,\,b}\;\sum_{i=1}^{5}\bigl(f_i-a-bx_i\bigr)^2$$
<figure class="fig-plot h1-fig-rv" style="max-width:460px;margin-left:0"></figure>
<p><b>Stap 1.</b> Zet de punten in een tabel. Reken per punt \(x_i^2\) en \(x_if_i\) uit en tel elke kolom op.</p>
<div class="scroll-x"><table class="data" aria-label="sommen voor het normaalstelsel" style="margin:8px 0"><thead><tr><th scope="col">\(x_i\)</th><th scope="col">\(f_i\)</th><th scope="col">\(x_i^2\)</th><th scope="col">\(x_if_i\)</th></tr></thead><tbody>
<tr><td>0</td><td>1.1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1.9</td><td>1</td><td>1.9</td></tr>
<tr><td>2</td><td>3.2</td><td>4</td><td>6.4</td></tr>
<tr><td>3</td><td>4.0</td><td>9</td><td>12.0</td></tr>
<tr><td>4</td><td>5.1</td><td>16</td><td>20.4</td></tr>
<tr style="font-weight:700;border-top:2px solid var(--line)"><td>10</td><td>15.3</td><td>30</td><td>40.7</td></tr>
</tbody></table></div>
<p><b>Stap 2.</b> Leid de som af naar \(a\) en naar \(b\) en stel beide afgeleiden gelijk aan nul. Dat geeft het normaalstelsel uit hoofdstuk 2.</p>
$$\begin{aligned}n\,a+\bigl(\textstyle\sum x_i\bigr)\,b&=\textstyle\sum f_i\\[2pt]\bigl(\textstyle\sum x_i\bigr)\,a+\bigl(\textstyle\sum x_i^2\bigr)\,b&=\textstyle\sum x_if_i\end{aligned}$$
<p>Vul \(n=5\) en de sommen uit de onderste rij van de tabel in.</p>
$$\begin{aligned}5a+10b&=15.3\\10a+30b&=40.7\end{aligned}$$
<p><b>Stap 3.</b> Trek de eerste vergelijking twee keer af van de tweede. Dan valt \(a\) weg.</p>
$$10b=10.1\quad\Longrightarrow\quad b=1.01$$
<p>Vul \(b\) in de eerste vergelijking in.</p>
$$5a=15.3-10.1=5.2\quad\Longrightarrow\quad a=1.04$$
<p>De beste rechte is dus \(y=1.04+1.01x\). Dat is de rechte in de figuur. Ze loopt vlak langs alle punten.</p>
<p><b>Stap 4.</b> Bereken de residu's \(r_i=f_i-y(x_i)\). Dat zijn de verticale afstanden van de punten tot de rechte.</p>
<div class="scroll-x"><table class="data" aria-label="residu's van de beste rechte" style="margin:8px 0">
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(x_i\)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(f_i\)</th><td>1.1</td><td>1.9</td><td>3.2</td><td>4.0</td><td>5.1</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(y(x_i)\)</th><td>1.04</td><td>2.05</td><td>3.06</td><td>4.07</td><td>5.08</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(r_i\)</th><td>0.06</td><td>−0.15</td><td>0.14</td><td>−0.07</td><td>0.02</td></tr>
</table></div>
<p>De residu's zijn klein en wisselen van teken. Hun som is nul. Dat is geen toeval, want de eerste vergelijking van het stelsel zegt net \(\sum(f_i-a-bx_i)=0\).</p>
<h2>De beste benadering als optimalisatieprobleem</h2>
<p>De beste benadering vinden is dus een optimalisatieprobleem. Zoek binnen de verzameling mogelijke functies diegene die de norm van het verschil tussen de data en de benaderende functiewaarden minimaal maakt. Noteer de data als \((x_i,f_i)_{i=1}^{N}\) en de basis als \(\{\varphi_k(x)\}_{k=1}^{n}\). Dan zoek je de coëfficiënten \(\{a_k\}_{k=1}^{n}\) die voldoen aan</p>
$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|, \tag{1.18}$$
<p>met \(f=(f_i)_{i=1}^{N}\) en \(\varphi_k=(\varphi_k(x_i))_{i=1}^{N}\in\mathbb{R}^N\). De norm ligt in (1.18) nog niet vast. Er bestaan veel normen, en welke je kiest hangt sterk af van het doel. Hoofdstuk 3 behandelt zulke problemen abstract, samen met de eigenschappen die een norm moet hebben.</p>

<h2>Dimensionaliteit van data en van model</h2>
<p>Hoe goed de beste benadering is, hangt ook af van de gekozen basisfuncties en van de dimensie van de benaderingsruimte. Dat is het aantal coëfficiënten \(n\). Het telt in verhouding tot de hoeveelheid data, het aantal punten \(N\), en tot de ruis op de data.</p>
<p>Een voorbeeld maakt dat concreet. Je zoekt de functie \(f(x)=\sin(2\pi x)\) op \([0,1]\). Je hebt metingen in de punten \(x_i=i\Delta x\) met \(\Delta x=10^{-1}\). Elke meting heeft een meetfout. De data zijn dus \(f_i=f(x_i)+\xi_i\), waarbij \(\xi_i\) onafhankelijke, normaal verdeelde ruis is met gemiddelde \(0\) en standaardafwijking \(0.2\). De cursus schrijft \(i=0,\ldots,100\), maar bedoeld is \(i=0,\ldots,10\). Dat zijn elf punten op \([0,1]\), zoals in Figuur 1.7 van de cursus.</p>
<p>Je wil eigenlijk \(f(x)=\sin(2\pi x)\) terugvinden, want die functie genereerde de data. Alleen weet je niet welke functie het is, of zelfs welk soort functie. Kies je voor een veeltermbenadering, dan moet je zelf een graad kiezen. Er zijn twee uitersten.</p>
<ul><li>Je kiest een zeer hoge graad, bijvoorbeeld graad 10. Dan reconstrueer je de data perfect. Met elf meetpunten is de beste benadering ook de interpolerende veelterm door de punten. Helaas zegt die niets nuttigs over de functie tussen de meetpunten. De onderliggende functie verloopt veel zachter dan de interpolant. Dat probleem heet <b>overfitting</b>.</li>
<li>Een lagere graad verwijdert ruis en maakt de benadering glad. Dat heet <b>smoothing</b>. Je kan daar ook te ver in gaan. Met een rechte gooi je naast de ruis ook veel informatie over de functie weg. Dat heet <b>oversmoothing</b>.</li></ul>
<p>Vind je een goed evenwicht, dan krijg je een goede benadering. De cursus noemt graad 5. Hoe goed de beste benadering is, hangt dus af van de hoeveelheid data, de ruis erop en de functies waarmee je benadert. In de demo probeer je het zelf.</p></div>`);
    {
      const fig = root.querySelector('.h1-fig-rv');
      const X = [0, 1, 2, 3, 4], F = [1.1, 1.9, 3.2, 4.0, 5.1], y = x => 1.04 + 1.01 * x;
      fig.innerHTML = ui.plot({ x: [-0.3, 4.3], y: [0, 6], xticks: X, xlabel: 'x', ylabel: 'y', height: 220, aria: 'vijf meetpunten en de beste rechte', series: [
        { pts: [[-0.3, y(-0.3)], [4.3, y(4.3)]], color: 'var(--warm)', width: 2.2 },
        { pts: X.map((x, i) => [x, F[i]]), noLine: true, marker: true, r: 4, color: 'var(--accent)' }] });
    }
    {
      const fig = root.querySelector('.h1-fig16');
      const r = rng(16), xs = linspace(0, 1, 60), sig = x => Math.sin(2 * Math.PI * x) * Math.exp(-x) + 0.5 * x;
      const ys = xs.map(x => sig(x) + 0.35 * gauss(r)), p4 = polyfit(xs, ys, 4), fine = linspace(0, 1, 201);
      fig.innerHTML = ui.plot({ x: [0, 1], y: [-1.5, 2], xlabel: 'x', ylabel: 'f', height: 230, aria: 'ruizig signaal en vierdegraadsbenadering', series: [
        { pts: xs.map((x, i) => [x, ys[i]]), color: 'var(--accent)', width: 1.2, marker: true, r: 2, label: 'meetpunten' },
        { pts: fine.map(x => [x, p4(x)]), color: 'var(--hot)', width: 2.4, label: 'kleinste kwadraten, graad 4' }] })
        + '<figcaption>Zoals Figuur 1.6. Een sterk door ruis verstoord signaal van 60 punten, en de vierdegraadsbenadering volgens (1.17) met alle gewichten 1.</figcaption>';
    }

    // ---- demo: Figuur 1.7 ----
    add(root, tex`<div class="prose"><h2>Demo, overfitting en oversmoothing</h2>
<p>Elf ruizige metingen van \(\sin(2\pi x)\), zoals in Figuur 1.7. Welke graad ligt het dichtst bij \(\sin(2\pi x)\)? En wat doet een kleine strafterm \(\lambda\) zoals in (1.19) bij graad 10?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let deg = 10, lam = 0;
      const fTrue = x => Math.sin(2 * Math.PI * x), xs = linspace(0, 1, 11), fine = linspace(0, 1, 301);
      const ys = (() => { const r = rng(1 * 97 + 5); return xs.map(x => fTrue(x) + 0.2 * gauss(r)); })();
      // ridge: [A; sqrt(lam) I] a ≈ [y; 0], met de geschaalde variabele t = 2x - 1 (beter geconditioneerd)
      const fit = (d, l) => {
        const t = x => 2 * x - 1, rows = xs.map(x => Array.from({ length: d + 1 }, (_, k) => t(x) ** k)), rhs = ys.slice();
        if (l > 0) for (let k = 0; k <= d; k++) { rows.push(Array.from({ length: d + 1 }, (_, j) => (j === k ? Math.sqrt(l) : 0))); rhs.push(0); }
        const a = LA.lstsq(rows, rhs); return x => polyval(a, t(x));
      };
      const errs = y => [Math.sqrt(xs.reduce((s, x, i) => s + (ys[i] - y(x)) ** 2, 0) / xs.length), Math.sqrt(fine.reduce((s, x) => s + (fTrue(x) - y(x)) ** 2, 0) / fine.length)];
      const LAMS = [[0, '0'], [1e-4, '10⁻⁴'], [1e-3, '10⁻³'], [1e-2, '10⁻²']];
      const chip = (attr, v, t) => `<button type="button" ${attr}="${v}" style="min-width:${attr === 'data-d' ? 0 : 30}px;height:28px;border-radius:7px;border:1px solid var(--line);font:inherit;font-size:13px;cursor:pointer;padding:0 ${attr === 'data-d' ? 0 : 6}px;font-variant-numeric:tabular-nums">${t}</button>`;
      const row = (lab, aria, html, grid) => `<div style="display:flex;align-items:center;gap:8px;width:100%"><span style="flex:0 0 40px;font-size:14px">${lab}</span><div role="group" aria-label="${aria}" style="display:${grid ? 'grid;flex:1;min-width:0;grid-template-columns:repeat(11,minmax(0,34px))' : 'flex;flex-wrap:wrap'};gap:3px">${html}</div></div>`;
      c.insertAdjacentHTML('beforeend', `<div style="display:grid;gap:8px">${row('graad', 'graad van de veelterm', Array.from({ length: 11 }, (_, d) => chip('data-d', d, d)).join(''), true)}${row('λ', 'strafterm lambda', LAMS.map(([v, t]) => chip('data-l', v, t)).join(''))}</div>`);
      const sw = (col, w, dot) => dot ? `<svg width="22" height="8" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><circle cx="11" cy="4" r="3.5" style="fill:${col}"/></svg>` : `<svg width="22" height="8" aria-hidden="true" style="vertical-align:middle;margin-right:6px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:${col};stroke-width:${w}"/></svg>`;
      const card = (cls, sws, t) => `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 12px"><div style="font-size:13px;color:var(--muted);margin-bottom:6px">${sws}${t}</div><div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:6px;font-size:13px"><span style="color:var(--muted)">fout</span><b class="${cls}" style="font-variant-numeric:tabular-nums"></b></div></div>`;
      const GREY = 'color-mix(in srgb, var(--ink) 22%, var(--surface))';
      out.innerHTML = `<div class="o-plot"></div><div class="split" style="margin-top:10px">${card('o-m', sw('var(--accent)', 0, true), 'tegenover de metingen')}${card('o-f', sw(GREY, 6), 'tegenover sin(2πx)')}</div>`;
      const plot = out.querySelector('.o-plot'), oM = out.querySelector('.o-m'), oF = out.querySelector('.o-f'), bs = [...c.querySelectorAll('button')];
      const draw = () => {
        const E = Array.from({ length: 11 }, (_, d) => errs(fit(d, lam))), y = fit(deg, lam), [train, tru] = E[deg];
        const best = E.reduce((bi, e, i) => (e[1] < E[bi][1] ? i : bi), 0);
        plot.innerHTML = ui.plot({ x: [0, 1], y: [-2, 2], xlabel: 'x', ylabel: 'y', height: 260, aria: 'metingen, sin(2πx) en de benadering', series: [
          { pts: fine.map(x => [x, fTrue(x)]), color: GREY, width: 6 },
          { pts: fine.map(x => [x, Math.max(-3, Math.min(3, y(x)))]), color: 'var(--warm)', width: 2.2 },
          { pts: xs.map((x, i) => [x, ys[i]]), noLine: true, marker: true, r: 3.5, color: 'var(--accent)' }] });
        oM.textContent = nl(train, 3); oF.textContent = nl(tru, 3); oF.style.color = deg === best ? 'var(--ok)' : 'var(--ink)';
        bs.forEach(b => { const on = b.dataset.d != null ? +b.dataset.d === deg : +b.dataset.l === lam; b.style.background = on ? 'var(--ink)' : 'var(--surface)'; b.style.color = on ? 'var(--surface)' : 'var(--ink)'; b.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; b.setAttribute('aria-pressed', String(on)); });
      };
      c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.d != null) deg = +b.dataset.d; else if (b.dataset.l != null) lam = +b.dataset.l; else return; draw(); });
      draw();
    }


    add(root, tex`<div class="prose"><h2>Het belang van regularisatie</h2>
<p>In de praktijk ken je de functie niet die de data genereerde. Het is dus niet eenvoudig om na te gaan of je overfit of oversmooth. Je wil het model zo eenvoudig mogelijk houden, maar niet eenvoudiger dan nodig. In het voorbeeld wil je de graad zo laag mogelijk, maar niet lager. Een benadering van lage graad is bovendien makkelijker te interpreteren. Je voelt de fysische betekenis van een eerste afgeleide makkelijker aan dan die van een vijfde afgeleide.</p>
<p>Tegelijk wil je soms functies zo benaderen dat het aantal parameters in de buurt komt van het aantal meetpunten. Dat mag, zolang de benadering niet overfit en niet hevig gaat schommelen tussen de punten. Bij neurale netwerken is het nog erger. Daar is het aantal parameters vaak veel groter dan het aantal datapunten. Dan is een beste benadering zelfs niet goed gedefinieerd. Misschien reproduceren veel parametercombinaties de data exact, terwijl maar weinig ervan iets zinnigs zeggen over de functie tussen de datapunten.</p>
<p>Al die problemen heten <b>slecht gestelde problemen</b>. Je pakt ze aan met <b>regularisatie</b>. De klassieke technieken zoeken een evenwicht tussen het benaderen van de data aan de ene kant en de complexiteit van het model aan de andere kant. Het optimalisatieprobleem heeft dan vaak de vorm</p>
$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|_\alpha+\|a\|_\beta. \tag{1.19}$$
<p>Hier is \(a=(a_k)_{k=1}^{n}\) de vector van onbekende coëfficiënten. De indices \(\alpha\) en \(\beta\) geven aan dat de twee normen niet noodzakelijk dezelfde zijn. De tweede term is groot als de coëfficiënten groot zijn. Hij trekt de oplossing dus naar een eenvoudiger model. Regularisatie komt terug in hoofdstuk 7 en 10.</p>
<p>Een klein voorbeeld toont het effect. Minimaliseer \((c-2)^2+\lambda c^2\), een datafout plus een straf op de grootte van \(c\). Afleiden geeft \(2(c-2)+2\lambda c=0\), dus \(c^*=2/(1+\lambda)\). Zonder straf is \(c^*=2\). Met \(\lambda=1\) is \(c^*=1\). Hoe groter \(\lambda\), hoe dichter \(c^*\) bij nul. De parameter \(\lambda\) regelt het evenwicht tussen de data volgen en het model eenvoudig houden.</p>

<h2>Besluit</h2>
<p>Een benaderingsprobleem heeft altijd vier componenten.</p>
<ul><li><b>Een te benaderen functie.</b> Het begrip functie is hier heel ruim. Het kan een klassieke continue functie zijn, maar ook een discreet signaal of een tweedimensionaal beeld, zoals een ingescande foto of document. Vaak ken je de "ware" functie, die je echt wil benaderen, zelfs niet. Dat is zo bij beeldrestauratie en bij methodes om meetfouten op te sporen en te verwijderen.</li>
<li><b>Een klasse van benaderingsfuncties</b>, waaruit je een goede benadering selecteert. Je kiest de klasse om de eenvoud van verwerking en manipulatie, zoals bij veeltermen. Of om fysische redenen, zoals bij trigonometrische of exponentiële functies. Of om numerieke redenen, zoals bij orthogonale functies. Bij de compressie van beelden en signalen kies je de voorstelling die zo compact mogelijk is, bijvoorbeeld wavelets.</li>
<li><b>Een benaderingscriterium</b>, dat zegt welke kandidaat uit de klasse de meest geschikte is. Of je kiest voor een reeksontwikkeling, een interpolant, een kleinste-kwadraten- of minimaxbenadering, of nog iets anders, hangt af van de eisen aan de benadering. Ook wat je er uiteindelijk mee wil doen speelt mee, en hoeveel moeite je wil steken in het opstellen ervan.</li>
<li><b>Een benaderingsalgoritme</b>, dat zegt hoe je de beste kandidaat volgens het criterium vindt. De implementatie is meestal een computerprogramma dat de benadering numeriek of symbolisch berekent.</li></ul>
<p>De rest van de cursus gaat dieper in op al die aspecten.</p></div>`);
    ui.quiz(root, { q: 'Je past veeltermen van stijgende graad aan 11 ruizige punten aan. Wat gebeurt er met de fout op die 11 punten?',
      opts: ['Ze daalt of blijft gelijk bij elke hogere graad, tot nul bij graad 10.', 'Ze daalt eerst en stijgt dan weer.', 'Ze blijft ongeveer gelijk.'], correct: 0,
      why: 'Een hogere graad bevat alle lagere graden, dus de beste fout kan niet stijgen. Bij graad 10 interpoleer je, en is de fout nul. Het is de fout tegenover de <em>echte</em> functie, of op nieuwe metingen, die eerst daalt en dan weer stijgt.' });
  },
});
