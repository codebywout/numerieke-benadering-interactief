/* =====================================================================
   Hoofdstuk 10 · stap 3: Activatiefuncties (§10.2, §10.2.1)
   ===================================================================== */

/* kleine grafiek van een activatiefunctie, voor in de tabel */
const H10_mini = (stukken) => {
  const X = (x) => 48 + x * 11, Y = (y) => 26 - y * 14;
  return '<svg viewBox="0 0 96 52" aria-hidden="true" style="display:block;width:96px;height:52px">'
    + '<line x1="4" y1="26" x2="92" y2="26" style="stroke:var(--line)"/><line x1="48" y1="3" x2="48" y2="49" style="stroke:var(--line)"/>'
    + stukken.map(([f, van, tot]) => {
      const pts = Array.from({ length: 41 }, (_, i) => van + ((tot - van) * i) / 40).map((x) => X(x).toFixed(1) + "," + Y(f(x)).toFixed(1)).join(" ");
      return `<polyline points="${pts}" style="fill:none;stroke:var(--accent);stroke-width:2.2"/>`;
    }).join("") + "</svg>";
};

lessons.push({
  id: "h10-activatie",
  title: "Neurale netwerken, activatiefuncties",
  lead: "Een neuraal netwerk past telkens dezelfde eenvoudige functie toe: de activatiefunctie. Zie ze als een schakelaar die van uit naar aan gaat. Jij kiest waar ze omslaat, en hoe snel.",
  build(root) {
    const sig = (a, b, van = -6, tot = 6) =>
      Array.from({ length: 241 }, (_, i) => van + ((tot - van) * i) / 240).map((x) => [x, sigm(a * x + b)]);
    const punten = NN_X.map((x, n) => [x[0], x[1], NN_LAB[n], true]);
    const driehoek = NN_region(null, punten).replace("<circle",
      `<polygon points="${[[0.3, 0.4], [0.6, 0.9], [0.4, 0.2]].map(([x, y]) => x * 300 + "," + (300 - y * 300)).join(" ")}" style="fill:var(--accent-soft);fill-opacity:.5;stroke:var(--accent);stroke-width:1.5;stroke-dasharray:5 4"/><circle`);
    const rij = (naam, stukken, f, df) =>
      `<tr><td style="text-align:left;font-family:inherit">${naam}</td><td>${H10_mini(stukken)}</td><td>${f}</td><td>${df}</td></tr>`;
    add(
      root,
      tex`<div class="prose"><h2>Het probleem: cirkels en kruisjes scheiden</h2>
<p>Elk punt heeft een label, A of B. Denk aan twee metingen bij een patiënt, met A de zieke patiënten. Er komt een nieuw punt bij. Is het A of B?</p><figure class="fig-plot"><div class="split"><div>${NN_region(null, punten)}</div><div>${driehoek}</div></div><figcaption>Links Figuur 10.1: cirkels zijn categorie A, kruisjes categorie B. Rechts: twee kruisjes liggen in de driehoek tussen drie cirkels.</figcaption></figure>
<p>We zoeken een functie die elk punt van \(\mathbb R^2\) op A of B afbeeldt. Dat is een benaderingsprobleem met discrete data. Omdat we de labels van de gegeven punten kennen, heet het <b>gesuperviseerd leren</b>.</p>
<p>Eén rechte volstaat niet. Liggen de drie cirkels aan dezelfde kant van een rechte, dan ligt de hele driehoek daar, en dus ook de twee kruisjes. De grens moet krom zijn, dus we hebben een niet-lineaire functie nodig.</p>
<h2>Het idee: een schakelaar</h2>
<p>Een neuraal netwerk maakt die functie door vaak dezelfde eenvoudige functie \(f\) toe te passen, de <b>activatiefunctie</b>. Eén stap ziet er zo uit:</p>
$$x\ \longrightarrow\ ax+b\ \longrightarrow\ f(ax+b)$$
<ul>
<li>\(f\) ligt vast. Het is meestal een functie die van "uit" naar "aan" gaat.</li>
<li>\(a\) en \(b\) zijn de onbekenden. Ze zitten <b>in</b> \(f\), dus dit is een niet-lineair probleem zoals in les 1.</li>
</ul>
<h2>Gangbare activatiefuncties</h2><div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">naam</th><th style="text-align:left">vorm</th><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr></thead><tbody>
${rij("lineair", [[(x) => x / 2, -3.4, 3.4]], "\\(x\\)", "\\(1\\)")}
${rij("binaire stap (10.7)", [[() => 0, -4, 0], [() => 1, 0, 4]], "\\(\\begin{cases}0&x\\lt0\\\\1&x\\gt0\\end{cases}\\)", "\\(0\\)")}
${rij("sigmoïde (10.8)", [[(x) => sigm(1.6 * x), -4, 4]], "\\(\\dfrac{1}{1+e^{-x}}\\)", "\\(f(x)\\big(1-f(x)\\big)\\)")}
${rij("tangens hyperbolicus", [[Math.tanh, -4, 4]], "\\(\\tanh x\\)", "\\(1-\\tanh^2x\\)")}
${rij("boogtangens", [[Math.atan, -4, 4]], "\\(\\arctan x\\)", "\\(\\dfrac{1}{1+x^2}\\)")}
${rij("ReLU", [[() => 0, -4, 0], [(x) => x / 2, 0, 3.4]], "\\(\\max(0,x)\\)", "\\(\\begin{cases}0&x\\lt0\\\\1&x\\gt0\\end{cases}\\)")}
</tbody></table></div>
<ul>
<li>De <b>binaire stap</b> is een harde schakelaar: \(0\) of \(1\). In \(x=0\) spreek je zelf één van beide waarden af.</li>
<li>De <b>sigmoïde</b> is een zachte schakelaar. Ze stijgt vloeiend van \(0\) naar \(1\).</li>
<li>\(\tanh\) en \(\arctan\) hebben dezelfde vorm, maar gaan van \(-1\) naar \(1\) en van \(-\tfrac\pi2\) naar \(\tfrac\pi2\).</li>
<li><b>ReLU</b> (rectified linear unit) is nul voor negatieve \(x\), en gewoon \(x\) voor positieve \(x\).</li>
</ul>
<p>Welke je kiest, hangt af van de toepassing en van de gewoontes in het vakgebied. Hier werken we met de sigmoïde.</p>
<h2>Waarom niet gewoon de harde stap?</h2>
<p>We zoeken \(a\) en \(b\) met een gradiëntmethode (hoofdstuk 11). Die verandert een parameter een klein beetje en volgt de helling.</p>
<ul>
<li>Bij de <b>stap</b> is de helling nul, behalve op de sprong zelf. Een kleine verandering heeft bijna nooit effect, dus je weet niet welke kant je op moet.</li>
<li>Bij de <b>sigmoïde</b> is er overal een helling. Een kleine verandering heeft altijd een klein effect.</li>
</ul>
<h2>De afgeleide van de sigmoïde</h2>
<p>De afgeleide zegt hoe steil de sigmoïde is. Ze volgt rechtstreeks uit \(f(x)\) zelf:</p>
$$f'(x)=f(x)\big(1-f(x)\big) \tag{10.9}$$
<p><b>Voorbeeld.</b> In \(x=2\) is \(f(2)=0.881\). Dan is \(f'(2)=0.881\cdot(1-0.881)=0.881\cdot0.119\approx0.105\).</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [-6, 6], y: [0, 1.1], xlabel: "x", ylabel: "f(x)", height: 200, aria: "de sigmoïde met raaklijnen in x = 0, 2 en 5",
        series: [
          { pts: sig(1, 0), color: "var(--accent)" },
          ...[0, 2, 5].map((x) => { const v = sigm(x), h = v * (1 - v), d = 0.85; return { pts: [[x - d, v - d * h], [x + d, v + d * h]], color: "var(--warm)", width: 3 }; }),
          { pts: [0, 2, 5].map((x) => [x, sigm(x)]), color: "var(--warm)", marker: true, r: 4, noLine: true },
        ],
      })}</div><div>${ui.plot({
        x: [-6, 6], y: [0, 0.3], xlabel: "x", ylabel: "f′(x)", height: 200, aria: "de afgeleide is een bult met top 0.25 in x = 0",
        series: [
          { pts: sig(1, 0).map(([x, v]) => [x, v * (1 - v)]), color: "var(--warm)" },
          { pts: [0, 2, 5].map((x) => [x, sigm(x) * (1 - sigm(x))]), color: "var(--warm)", marker: true, r: 4, noLine: true },
        ],
      })}</div></div><figcaption>Links de sigmoïde met raaklijnen in \(x=0\), \(2\) en \(5\). Rechts de helling van die raaklijnen: \(0.25\), \(0.105\) en \(0.007\).</figcaption></figure>
<ul>
<li><b>Goedkoop.</b> Een gradiëntmethode heeft heel veel afgeleiden nodig. Ken je \(f(x)\) al, dan kost \(f'(x)\) enkel nog één aftrekking en één vermenigvuldiging.</li>
<li><b>Steilst in het midden.</b> Daar is \(f(0)=\tfrac12\), dus \(f'(0)=\tfrac12\cdot\tfrac12=\tfrac14\).</li>
<li><b>Bijna vlak ver van nul.</b> Daar is \(f(x)\) bijna \(0\) of bijna \(1\), dus één van beide factoren is bijna nul. Een gradiëntmethode vordert daar maar traag.</li>
</ul></div>`,
    );
    add(
      root,
      P(tex`<p>Schrijf \(f(x)=(1+e^{-x})^{-1}\). De afgeleide van \(1+e^{-x}\) is \(-e^{-x}\). De kettingregel geeft dus</p>
$$f'(x)=-(1+e^{-x})^{-2}\cdot(-e^{-x})=\frac{e^{-x}}{(1+e^{-x})^2}.$$
<p>Splits dat in twee factoren:</p>
$$f'(x)=\underbrace{\frac{1}{1+e^{-x}}}_{f(x)}\cdot\frac{e^{-x}}{1+e^{-x}}$$
<p>De tweede factor is \(1-f(x)\), want</p>
$$1-f(x)=\frac{1+e^{-x}}{1+e^{-x}}-\frac{1}{1+e^{-x}}=\frac{e^{-x}}{1+e^{-x}}.$$`, "Bewijs van (10.9)"),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat doen \(a\) en \(b\)?</h2>
<p>De gewone sigmoïde slaat om bij \(x=0\). Met \(f(ax+b)\) kies je zelf waar en hoe snel.</p><figure class="fig-plot"><div class="split"><div>${ui.plot({
        x: [-6, 6], y: [0, 1.1], xlabel: "x", height: 200, aria: "hoe groter a, hoe steiler de sigmoïde",
        series: [
          { pts: sig(0.5, 0), color: "var(--muted)", label: "a = 0.5" },
          { pts: sig(1, 0), color: "var(--accent)", label: "a = 1" },
          { pts: sig(5, 0), color: "var(--warm)", label: "a = 5" },
        ],
      })}</div><div>${ui.plot({
        x: [-6, 6], y: [0, 1.1], xlabel: "x", height: 200, aria: "een andere b verschuift de sigmoïde",
        series: [
          { pts: sig(1, 3), color: "var(--muted)", label: "b = 3" },
          { pts: sig(1, 0), color: "var(--accent)", label: "b = 0" },
          { pts: sig(1, -3), color: "var(--warm)", label: "b = −3" },
        ],
      })}</div></div><figcaption>Links verandert \(a\), met \(b=0\). Rechts verandert \(b\), met \(a=1\).</figcaption></figure>
<ul>
<li>De schaalfactor \(a\) bepaalt <b>hoe steil</b> de sigmoïde is. De helling in het midden is \(\tfrac a4\). Voor grote \(a\) lijkt ze op de harde stap. Is \(a\) negatief, dan daalt ze.</li>
<li>De <b>bias</b> \(b\) <b>verschuift</b> de sigmoïde. Het midden ligt waar \(ax+b=0\), dus bij \(x=-\tfrac ba\).</li>
</ul>
<p>Let op het minteken: met \(a=1\) en \(b=-3\) schuift het midden naar rechts, naar \(x=3\).</p>
<h2>Voorbeeld, een schakelaar voor koorts</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(x\) is een lichaamstemperatuur in °C. Zoek \(a\) en \(b\) zodat \(f(ax+b)\) omslaat bij \(38\), en bij \(39\) ongeveer \(0.98\) is.</p>
<h4>1. Kies de steilheid \(a\)</h4>
<p>Met het midden bij \(38\) is \(ax+b=a(x-38)\). Bij \(x=39\) staat er dus \(f(a)\). Omdat \(f(4)\approx0.982\), neem je \(a=4\).</p>
<h4>2. Kies de bias \(b\)</h4>
<p>Uit \(4\cdot38+b=0\) volgt \(b=-152\).</p>
<h4>3. Controleer</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>\(x\)</th><th>\(4x-152\)</th><th>\(f(4x-152)\)</th></tr></thead><tbody>
<tr><td>\(37\)</td><td>\(-4\)</td><td>\(0.018\)</td></tr>
<tr><td>\(38\)</td><td>\(0\)</td><td>\(0.5\)</td></tr>
<tr><td>\(39\)</td><td>\(4\)</td><td>\(0.982\)</td></tr></tbody></table></div><figure class="fig-plot">${ui.plot({
        x: [35, 41], y: [0, 1.1], xlabel: "temperatuur x", height: 190, aria: "een sigmoïde die omslaat bij 38 graden",
        series: [
          { pts: sig(4, -152, 35, 41), color: "var(--accent)" },
          { pts: [37, 38, 39].map((x) => [x, sigm(4 * x - 152)]), color: "var(--warm)", marker: true, r: 5, noLine: true },
        ],
      })}<figcaption>Onder \(37\) is de uitvoer bijna \(0\) (geen koorts), boven \(39\) bijna \(1\) (koorts).</figcaption></figure>
<p><b>Besluit.</b> Hier kozen we \(a\) en \(b\) zelf. Een netwerk <b>leert</b> ze uit de gelabelde data.</p></div><div class="prose">
<h2>Figuur 10.2 van de cursus</h2>
<p>De cursus toont \(f(3(x-5))\), dus \(a=3\) en \(b=-15\). Het midden ligt bij \(x=5\), en de helling is daar \(\tfrac34\).</p><figure class="fig-plot">${ui.plot({
        x: [-10, 10], y: [0, 1.1], xlabel: "x", height: 190, aria: "de sigmoïde, en de sigmoïde die steiler is en omslaat bij 5",
        series: [
          { pts: sig(1, 0, -10, 10), color: "var(--accent)", label: "f(x)" },
          { pts: sig(3, -15, -10, 10), color: "var(--warm)", label: "f(3x − 15)" },
        ],
      })}<figcaption>Zoals Figuur 10.2. De sigmoïde, en de sigmoïde met geschaalde en verschoven invoer.</figcaption></figure>
<p>In de volgende les krijgt een neuron meerdere getallen binnen. Dan wordt \(ax+b\) een gewogen som plus een bias.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom is de binaire stapfunctie ongeschikt om een netwerk met een gradiëntmethode te trainen?",
      opts: [
        "Omdat ze niet continu is in \\(0\\).",
        "Omdat haar afgeleide nul is voor elke \\(x\\neq0\\), zodat de gradiënt geen informatie geeft.",
        "Omdat ze enkel de waarden 0 en 1 aanneemt.",
      ],
      correct: 1,
      why: "Een gradiëntmethode past de parameters aan in de richting van de gradiënt. Is die overal nul, dan verandert er niets. De sigmoïde is een gladde versie van de stap, met een bruikbare afgeleide.",
    });
  },
});
