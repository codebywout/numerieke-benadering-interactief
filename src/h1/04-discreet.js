/* =====================================================================
   Hoofdstuk 1 · stap 4: Discrete data, overfitting en regularisatie (§1.4.2–1.6)
   ===================================================================== */
lessons.push({
  id: 'h1-discreet', title: 'Meetdata, overfitting en regularisatie',
  lead: 'Leg je bij ruizige meetpunten best een kromme door elk punt? Nee. Je zoekt een benadering met minder parameters dan punten, of je straft een te ingewikkeld model af. Dat laatste heet regularisatie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Benaderen van een discrete functie</h2>
<p>Vaak krijg je een functie als tabel, met abscissen \(x_1,\ldots,x_N\) en ordinaten \(f_1,\ldots,f_N\). Komt die uit een numerieke berekening, dan zijn de waarden vrij nauwkeurig. Komt ze uit een meting, dan zijn er meetfouten en ruis, zoals in Figuur 1.6 van de cursus.</p><figure class="fig-plot h1-fig16"></figure>
<p>Met \(N\) punten zou je kunnen interpoleren met graad \(N-1\). Er zijn vier redenen om liever een lagere graad te nemen.</p>
<ul><li><b>Ruis.</b> De interpolant volgt ook de meetfouten. Meestal wil je een zacht verloop dat de ruis wegfiltert. Dat heet <b>vereffenen van krommen</b>, of <em>curve fitting</em>.</li>
<li><b>Nauwkeurigheid.</b> Zijn de gegevens maar tot op 5 cijfers juist, dan heeft een nauwkeurigere benadering geen zin.</li>
<li><b>Compressie.</b> Je wil een grote tabel vervangen door een functie met weinig coëfficiënten.</li>
<li><b>Afrondingsfouten.</b> Bij veeltermen van zeer hoge graad planten die zich sterk voort.</li></ul>
<p>Je kan ook per deelinterval met een lage graad interpoleren, maar dan moet je veel veeltermen bewaren en goed aan elkaar koppelen. Of je interpoleert in enkele punten, maar dan laat je informatie liggen.</p>
<p>Liefst gebruik je alle punten. Dat doet de <b>discrete kleinste-kwadratenbenadering</b>. De integraal uit (1.13) wordt een som.</p>$$\begin{aligned}\text{minimaliseer}\quad\sum_{i=1}^{N}w_i\bigl(f_i-{}&(a_0+a_1x_i+a_2x_i^2\\&+a_3x_i^3+a_4x_i^4)\bigr)^2\end{aligned} \tag{1.17}$$
<p>De gewichten \(w_i\) geven sommige punten meer belang dan andere. De rode kromme in de figuur is de oplossing met graad 4 en \(w_i=1\).</p>
<p>Zijn de gegevens nauwkeurig genoeg, dan kan je ook het <b>discrete minimaxcriterium</b> nemen, de discrete versie van (1.12). Je maakt dan</p>$$\max_{i=1,\ldots,N}\bigl|f_i-(a_0+a_1x_i+a_2x_i^2+a_3x_i^3+a_4x_i^4)\bigr|$$
<p>minimaal.</p>

<h2>Een klein rekenvoorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Vijf meetpunten. We zoeken de rechte \(y=a+bx\) volgens (1.17), met alle \(w_i=1\).</p>$$\min_{a,\,b}\;\sum_{i=1}^{5}\bigl(f_i-a-bx_i\bigr)^2$$
<figure class="fig-plot h1-fig-rv" style="max-width:460px;margin-left:0"></figure>
<h4>1. Maak de sommen</h4><div class="scroll-x"><table class="data" aria-label="sommen voor het normaalstelsel" style="margin:8px 0"><thead><tr><th scope="col">\(x_i\)</th><th scope="col">\(f_i\)</th><th scope="col">\(x_i^2\)</th><th scope="col">\(x_if_i\)</th></tr></thead><tbody>
<tr><td>0</td><td>1.1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1.9</td><td>1</td><td>1.9</td></tr>
<tr><td>2</td><td>3.2</td><td>4</td><td>6.4</td></tr>
<tr><td>3</td><td>4.0</td><td>9</td><td>12.0</td></tr>
<tr><td>4</td><td>5.1</td><td>16</td><td>20.4</td></tr>
<tr style="font-weight:700;border-top:2px solid var(--line)"><td>10</td><td>15.3</td><td>30</td><td>40.7</td></tr>
</tbody></table></div>
<h4>2. Stel het normaalstelsel op</h4>
<p>Stel de afgeleiden naar \(a\) en \(b\) gelijk aan nul.</p>$$\begin{aligned}n\,a+\bigl(\textstyle\sum x_i\bigr)\,b&=\textstyle\sum f_i\\[2pt]\bigl(\textstyle\sum x_i\bigr)\,a+\bigl(\textstyle\sum x_i^2\bigr)\,b&=\textstyle\sum x_if_i\end{aligned}$$
<p>Vul \(n=5\) en de sommen in.</p>$$\begin{aligned}5a+10b&=15.3\\10a+30b&=40.7\end{aligned}$$
<h4>3. Los op</h4>
<p>Trek de eerste vergelijking twee keer af van de tweede.</p>$$10b=10.1\quad\Longrightarrow\quad b=1.01$$
$$5a=15.3-10.1=5.2\quad\Longrightarrow\quad a=1.04$$
<h4>4. Bereken de residu's \(r_i=f_i-y(x_i)\)</h4><div class="scroll-x"><table class="data" aria-label="residu's van de beste rechte" style="margin:8px 0">
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(x_i\)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(f_i\)</th><td>1.1</td><td>1.9</td><td>3.2</td><td>4.0</td><td>5.1</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(y(x_i)\)</th><td>1.04</td><td>2.05</td><td>3.06</td><td>4.07</td><td>5.08</td></tr>
<tr><th style="text-align:left;font-family:inherit;font-size:1em">\(r_i\)</th><td>0.06</td><td>−0.15</td><td>0.14</td><td>−0.07</td><td>0.02</td></tr>
</table></div>
<p><b>Besluit.</b> De beste rechte is \(y=1.04+1.01x\). De som van de residu's is nul, want de eerste vergelijking van het stelsel zegt net \(\sum(f_i-a-bx_i)=0\).</p></div><div class="prose">
<h2>De beste benadering als optimalisatieprobleem</h2>
<p>Je zoekt dus altijd de functie die de norm van het verschil met de data minimaal maakt. Bij data \((x_i,f_i)_{i=1}^{N}\) en een basis \(\{\varphi_k(x)\}_{k=1}^{n}\) zoek je de coëfficiënten</p>$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|, \tag{1.18}$$
<p>met \(f=(f_i)_{i=1}^{N}\) en \(\varphi_k=(\varphi_k(x_i))_{i=1}^{N}\in\mathbb{R}^N\). Welke norm je kiest, hangt af van het doel. Hoofdstuk 3 behandelt dat abstract.</p>

<h2>Dimensionaliteit van data en van model</h2>
<p>De kwaliteit hangt ook af van het aantal coëfficiënten \(n\), in verhouding tot het aantal punten \(N\) en de ruis.</p>
<p>Neem \(f(x)=\sin(2\pi x)\) op \([0,1]\), gemeten in elf punten \(x_i=i\cdot0.1\). De data zijn \(f_i=f(x_i)+\xi_i\), met \(\xi_i\) onafhankelijke, normaal verdeelde ruis met gemiddelde \(0\) en standaardafwijking \(0.2\) (Figuur 1.7 van de cursus). Je kent \(f\) in de praktijk niet, en moet zelf een graad kiezen. Er zijn twee uitersten.</p>
<ul><li><b>Een te hoge graad.</b> Met graad 10 ga je door alle elf punten, maar tussen de punten schommelt de veelterm hevig. Dat heet <b>overfitting</b>.</li>
<li><b>Een te lage graad.</b> Een lagere graad verwijdert ruis, dat heet <b>smoothing</b>. Met een rechte gooi je ook veel informatie over de functie weg. Dat heet <b>oversmoothing</b>.</li></ul>
<p>De cursus noemt graad 5 als goed evenwicht.</p></div>`);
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
<p>In de praktijk ken je de echte functie niet, dus overfitting is moeilijk op te sporen. Je wil een model dat zo eenvoudig mogelijk is, maar niet eenvoudiger dan dat. Een lage graad is ook makkelijker te interpreteren: een eerste afgeleide voel je beter aan dan een vijfde.</p>
<p>Toch wil je soms veel parameters. Bij neurale netwerken zijn er zelfs vaak veel meer parameters dan datapunten. Dan reproduceren veel parametercombinaties de data exact, terwijl maar weinig ervan iets zinnigs zeggen tussen de punten. De beste benadering is dan niet goed gedefinieerd.</p>
<p>Dat heten <b>slecht gestelde problemen</b>. Je pakt ze aan met <b>regularisatie</b>, een evenwicht tussen de data benaderen en het model eenvoudig houden. Vaak heeft het probleem de vorm</p>$$\arg\min_{\{a_k\}}\Big\|f-\sum_{k=1}^{n}a_k\varphi_k\Big\|_\alpha+\|a\|_\beta. \tag{1.19}$$
<p>met \(a=(a_k)_{k=1}^{n}\). De twee normen \(\alpha\) en \(\beta\) mogen verschillen. De tweede term straft grote coëfficiënten af. Regularisatie komt terug in hoofdstuk 7 en 10.</p>
<h2>Een voorbeeld van regularisatie</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Eén coëfficiënt \(c\), een datafout \((c-2)^2\) en een straf \(\lambda c^2\).</p>
$$\min_c\ (c-2)^2+\lambda c^2$$
<h4>1. Leid af en stel gelijk aan nul</h4>
$$2(c-2)+2\lambda c=0\quad\Longrightarrow\quad c^*=\frac2{1+\lambda}$$
<h4>2. Vul enkele waarden in</h4>
<div class="scroll-x"><table class="data"><thead><tr><th scope="col">\(\lambda\)</th><th scope="col">0</th><th scope="col">1</th><th scope="col">3</th></tr></thead><tbody><tr><td>\(c^*\)</td><td>2</td><td>1</td><td>0.5</td></tr></tbody></table></div>
<p><b>Besluit.</b> Hoe groter \(\lambda\), hoe dichter \(c^*\) bij nul. De parameter \(\lambda\) regelt het evenwicht tussen de data volgen en het model eenvoudig houden.</p></div><div class="prose">
<h2>Besluit</h2>
<p>Een benaderingsprobleem heeft altijd vier componenten.</p>
<ul><li><b>Een te benaderen functie.</b> Dat kan een continue functie zijn, een discreet signaal of een beeld. Vaak ken je de "ware" functie niet.</li>
<li><b>Een klasse van benaderingsfuncties.</b> Je kiest ze om de eenvoud (veeltermen), de fysica (trigonometrische of exponentiële functies), de numeriek (orthogonale functies) of de compactheid (wavelets).</li>
<li><b>Een benaderingscriterium.</b> Dat zegt welke kandidaat de beste is, bijvoorbeeld kleinste kwadraten of minimax.</li>
<li><b>Een benaderingsalgoritme.</b> Dat zegt hoe je de beste kandidaat berekent.</li></ul></div>`);
    ui.quiz(root, { q: 'Je past veeltermen van stijgende graad aan 11 ruizige punten aan. Wat gebeurt er met de fout op die 11 punten?',
      opts: ['Ze daalt of blijft gelijk bij elke hogere graad, tot nul bij graad 10.', 'Ze daalt eerst en stijgt dan weer.', 'Ze blijft ongeveer gelijk.'], correct: 0,
      why: 'Een hogere graad bevat alle lagere graden, dus de beste fout kan niet stijgen. Bij graad 10 interpoleer je, en is de fout nul. Het is de fout tegenover de <em>echte</em> functie, of op nieuwe metingen, die eerst daalt en dan weer stijgt.' });
  },
});
