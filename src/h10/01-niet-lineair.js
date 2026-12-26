/* =====================================================================
   Hoofdstuk 10 · stap 1: Lineair of niet-lineair? (§10.1, Voorbeelden 10.1 en 10.2)
   ===================================================================== */

/* wat doet een lineaire parameter (a) en wat doet een niet-lineaire (ω)? */
function h10ParameterFiguur() {
  let h = "";
  [["a verandert: a·sin(t)", [[0.5, 1], [1, 1], [1.5, 1]], "a = 0.5, 1, 1.5"], ["ω verandert: sin(ωt)", [[1, 0.5], [1, 1], [1, 2]], "ω = 0.5, 1, 2"]].forEach(([titel, krommen, onder], p) => {
    const X = (t) => 20 + p * 240 + t * 32, Y = (v) => 84 - v * 32;
    h += `<line x1="${X(0)}" y1="84" x2="${X(6.28)}" y2="84" style="stroke:var(--line);stroke-width:2"/>`
      + `<text x="${X(3.14)}" y="18" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700">${titel}</text>`
      + `<text x="${X(3.14)}" y="156" text-anchor="middle" style="fill:var(--muted);font-size:13px">${onder}</text>`;
    krommen.forEach(([a, om], i) => {
      const pts = Array.from({ length: 101 }, (_, j) => j * 0.0628).map((t) => X(t).toFixed(1) + "," + Y(a * Math.sin(om * t)).toFixed(1)).join(" ");
      h += `<polyline points="${pts}" style="fill:none;stroke:${["var(--muted)", "var(--accent)", "var(--warm)"][i]};stroke-width:2.5"/>`;
    });
  });
  return '<svg viewBox="0 0 480 164" role="img" aria-label="links wordt dezelfde golf hoger of lager, rechts krijgt de golf een andere vorm" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + h + "</svg>";
}

/* data voor de figuur: N = 25 punten met stap 0.5 van 1.5 sin(1.2 t) plus ruis */
const H10_SIN = (() => {
  const r = rng(7),
    dt = 0.5;
  const T = Array.from({ length: 25 }, (_, i) => i * dt);
  const Y = T.map((t) => 1.5 * Math.sin(1.2 * t) + 0.15 * gauss(r));
  const fitA = (w) => {
    const s = T.map((t) => Math.sin(w * t));
    const ss = s.reduce((u, v) => u + v * v, 0);
    return ss < 1e-12 ? 0 : s.reduce((u, v, i) => u + v * Y[i], 0) / ss;
  };
  const resid = (w) => {
    const a = fitA(w);
    return T.reduce((u, t, i) => u + (Y[i] - a * Math.sin(w * t)) ** 2, 0);
  };
  const curve = [];
  for (let w = 0.02; w <= 14; w += 0.02) curve.push([w, resid(w)]);
  const zoom = [];
  for (let w = 2.4; w <= 3.6001; w += 0.005) zoom.push([w, resid(w)]);
  const golf = (w) => {
    const a = fitA(w),
      p = [];
    for (let t = 0; t <= 12.0001; t += 0.01) p.push([t, a * Math.sin(w * t)]);
    return p;
  };
  const parabool = [];
  for (let a = -1; a <= 4.0001; a += 0.05) parabool.push([a, T.reduce((u, t, i) => u + (Y[i] - a * Math.sin(1.2 * t)) ** 2, 0)]);
  return { T, Y, curve, zoom, golf, fitA, resid, parabool };
})();

lessons.push({
  id: "h10-start",
  title: "Lineair of niet-lineair in de parameters?",
  lead: "Wanneer is een benaderingsprobleem niet-lineair? Zodra een onbekende parameter in de basisfuncties zelf zit. Dan los je geen lineair stelsel meer op, maar moet je zoeken.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Wat betekent lineair hier?</h2>
<p>Tot nu toe was de benadering \(y(t)=\sum_kc_k\phi_k(t)\). De basisfuncties \(\phi_k\) lagen vast, en je zocht enkel de getallen ervoor. In dit hoofdstuk zitten er ook onbekenden <b>in</b> de basisfuncties.</p>
${h10ParameterFiguur()}
<ul>
<li>Links staat de onbekende \(a\) <b>voor</b> de golf. Ze maakt dezelfde golf enkel hoger of lager. Dat is lineair.</li>
<li>Rechts zit de onbekende \(\omega\) <b>in</b> de sinus. Ze geeft een andere golf. Dat is niet-lineair.</li>
</ul>
<h2>Een snelle test</h2>
<p>Probeer de matrix \(A\) van \(Ac\approx y\) op te schrijven. In elke kolom staat een basisfunctie, ingevuld in de meetpunten \(t_i\).</p>
<ul>
<li><b>Lukt dat</b> met enkel getallen, dan is het probleem lineair. Je vindt \(c\) met één lineair stelsel.</li>
<li><b>Staat er een onbekende in \(A\)</b>, dan is het probleem niet-lineair. Je moet zoeken met een iteratieve methode (hoofdstuk 11).</li>
</ul>
<div class="scroll-x"><table class="overview"><thead><tr><th>model</th><th>onbekend</th><th>rij \(i\) van \(A\)</th><th>besluit</th></tr></thead><tbody>
<tr><td>\(a\sin t+b\cos t\)</td><td>\(a,b\)</td><td>\([\sin t_i\ \ \cos t_i]\)</td><td>lineair</td></tr>
<tr><td>\(a+bt^2\)</td><td>\(a,b\)</td><td>\([1\ \ t_i^2]\)</td><td>lineair</td></tr>
<tr><td>\(a\sin(\omega t)\)</td><td>\(a,\omega\)</td><td>\([\sin(\omega t_i)]\), met onbekende \(\omega\)</td><td>niet-lineair</td></tr>
</tbody></table></div>
<p>Lineair slaat dus op de onbekenden, niet op de vorm van de kromme. \(a+bt^2\) is een parabool, maar toch lineair in \(a\) en \(b\).</p>
<h2>Voorbeeld 10.1, een periodiek signaal</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Metingen \((t_i,y_i)_{i=1}^N\) van een periodiek signaal, benaderd met een som van golven.</p>$$y_n(t)=\sum_{k=0}^{n}a_k\sin(\omega_kt+\varphi_k) \tag{10.1}$$
<p>Hier zegt \(a_k\) hoe hoog golf \(k\) is, \(\omega_k\) hoe snel ze op en neer gaat, en \(\varphi_k\) hoeveel ze verschoven is.</p>
<h4>1. Frequenties en fases vast</h4>
<p>Dan zijn de getallen \(\sin(\omega_kt_i+\varphi_k)\) gekend. Je zoekt enkel de \(a_k\), dus dat is lineair.</p>
<h4>2. Frequenties of fases ook onbekend</h4>
<p>Nu zitten er onbekenden in de sinus. De kleinste-kwadratenbenadering is</p>$$(a_k,\omega_k,\varphi_k)_{k=0}^n=\arg\min_{a_k,\omega_k,\varphi_k}\sum_{i=1}^{N}|y_i-y_n(t_i)|^2 . \tag{10.2}$$
<p>\(\arg\min\) betekent: de waarden van de parameters waarvoor de som het kleinst is.</p>
<p><b>Besluit.</b> Met onbekende \(\omega_k\) of \(\varphi_k\) is dit een niet-lineair optimalisatieprobleem.</p></div><div class="prose">
<h2>Voorbeeld 10.2, straling</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Metingen \((t_i,y_i)_{i=1}^N\) van de straling van een vat met radioactieve stoffen.</p>$$y_n(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt} \tag{10.3}$$
<h4>1. Wat betekenen de parameters?</h4>
<p>\(a_k\) zegt hoeveel er van stof \(k\) aanwezig is. \(\lambda_k\) zegt hoe snel ze vervalt. Na de halfwaardetijd \(\ln2/\lambda_k\) blijft er nog de helft over.</p>
<h4>2. Welke zijn onbekend?</h4>
<ul>
<li><b>Je kent de stoffen.</b> Dan ken je de \(\lambda_k\), en dus de getallen \(e^{-\lambda_kt_i}\). Je zoekt enkel de \(a_k\): lineair.</li>
<li><b>Je kent de stoffen niet.</b> Dan zoek je ook de \(\lambda_k\), en die staan in de exponent: niet-lineair.</li>
</ul>
<p><b>Besluit.</b> Hetzelfde model kan lineair of niet-lineair zijn. Het hangt af van wat je al weet.</p></div><div class="prose"><h2>De algemene vorm</h2>
<p>Beide voorbeelden leiden tot een niet-lineair optimalisatieprobleem van de vorm</p>
$$c=\arg\min_c F(c), \tag{10.6}$$
<p>met \(c\) de vector van alle onbekende parameters en \(F\) de kwadratensom van de residu's.</p>

<h2>Waarom is niet-lineair moeilijker?</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(y(t)=a\sin(\omega t)\) en \(25\) metingen op \(t=0,\,0.5,\dots,12\). Ze komen van \(1.5\sin(1.2\,t)\) met wat ruis, maar we doen alsof we \(a\) en \(\omega\) niet kennen.</p>
<h4>1. Zoek enkel \(a\): een lineair probleem</h4>
<p>Hou \(\omega=1.2\) vast. De kwadratensom \(\sum_i(y_i-a\sin(1.2\,t_i))^2\) is dan een parabool in \(a\).</p><figure class="fig-plot">${ui.plot({
        x: [-1, 4],
        y: [0, 80],
        xlabel: "a",
        ylabel: "kwadratensom",
        height: 190,
        aria: "de kwadratensom als functie van a is een parabool met een minimum bij 1.51",
        series: [
          { pts: H10_SIN.parabool, color: "var(--accent)" },
          { pts: [[H10_SIN.fitA(1.2), H10_SIN.resid(1.2)]], color: "var(--ok)", marker: true, r: 5, noLine: true },
        ],
      })}<figcaption>Eén bodem, bij \(a\approx1.51\).</figcaption></figure>
<p>Met \(s_i=\sin(\omega t_i)\) geeft de afgeleide gelijk aan nul meteen de bodem, voor elke vaste \(\omega\):</p>
$$a(\omega)=\frac{\sum_is_iy_i}{\sum_is_i^2}$$
<h4>2. Zoek ook \(\omega\): een niet-lineair probleem</h4>
<p>Neem voor elke \(\omega\) die beste \(a\), en teken de kwadratensom die overblijft.</p><figure class="fig-plot">${ui.plot({
        x: [0, 6],
        y: [0, 35],
        xlabel: "ω",
        ylabel: "kwadratensom",
        height: 220,
        aria: "de kwadratensom als functie van de frequentie heeft één diepe put bij 1.2 en is verder bijna vlak",
        series: [
          { pts: H10_SIN.curve.filter(([om]) => om <= 6), color: "var(--accent)" },
          { pts: [[1.2, H10_SIN.resid(1.2)]], color: "var(--ok)", marker: true, r: 5, noLine: true },
        ],
      })}<figcaption>Eén smalle, diepe put bij \(\omega\approx1.2\). Verder is de kromme bijna vlak, met kleine putjes.</figcaption></figure>
<ul>
<li><b>In de diepe put</b> past de golf bij de metingen. Enkel de ruis blijft over, ongeveer \(0.7\).</li>
<li><b>Daarbuiten</b> past de golf nergens. De beste \(a\) is dan bijna nul, en er blijft ongeveer \(\sum_iy_i^2\approx29.6\) over.</li>
</ul>
<h4>3. Bekijk de kleine putjes</h4><figure class="fig-plot">${ui.plot({
        x: [2.4, 3.6],
        y: [29.2, 29.8],
        xlabel: "ω",
        ylabel: "kwadratensom",
        height: 200,
        aria: "ingezoomd rond 3 zie je vier kleine lokale minima",
        series: [{ pts: H10_SIN.zoom, color: "var(--accent)" }],
      })}<figcaption>Ingezoomd rond \(\omega=3\). Er liggen kleine lokale minima bij ongeveer \(2.57\), \(2.84\), \(3.09\) en \(3.31\).</figcaption></figure>
<p>Elk putje is een <b>lokaal minimum</b>: lager dan zijn omgeving, maar niet het laagste punt. Een iteratieve methode ziet enkel de helling waar ze staat, en daalt.</p>
<ul>
<li>Start bij \(\omega=1\): ze daalt naar \(1.2\). Goed.</li>
<li>Start bij \(\omega=3\): ze daalt naar het putje bij \(2.84\) en blijft daar steken.</li>
</ul>
<p><b>Besluit.</b> Bij een lineair probleem is er één bodem, en het normaalstelsel geeft die meteen. Bij een niet-lineair probleem hangt het minimum dat je vindt af van de startwaarde.</p></div>`,
    );
    add(
      root,
      P(tex`<p>Hierboven tekenden we enkel \(\omega\le6\). Voor grotere \(\omega\) komen er nog diepe putten, bij \(11.37\) en \(13.77\). Dat komt doordat je enkel meet op \(t_i=i\,\Delta t\), met \(\Delta t=0.5\):</p>
$$\sin\big((\omega+\tfrac{2\pi}{\Delta t})\,t_i\big)=\sin(\omega t_i+2\pi i)=\sin(\omega t_i).$$
<p>Hier is \(2\pi/\Delta t\approx12.57\). Dus geeft \(12.57+1.2=13.77\) precies dezelfde meetwaarden als \(1.2\). Ook \(12.57-1.2=11.37\) past, met het omgekeerde teken van \(a\).</p><figure class="fig-plot">${ui.plot({
        x: [0, 12],
        y: [-2.3, 2.3],
        xlabel: "t",
        ylabel: "y",
        height: 220,
        aria: "een trage en een snelle golf gaan door dezelfde meetpunten",
        series: [
          { pts: H10_SIN.golf(11.37), color: "var(--muted)", width: 1, label: "ω = 11.37, a = −1.51" },
          { pts: H10_SIN.golf(1.2), color: "var(--warm)", label: "ω = 1.2, a = 1.51" },
          { pts: H10_SIN.T.map((t, i) => [t, H10_SIN.Y[i]]), noLine: true, marker: true, r: 4, label: "meetpunten" },
        ],
      })}<figcaption>Twee golven met een heel andere frequentie gaan door dezelfde meetpunten.</figcaption></figure>`, "Verdieping: nog meer diepe putten"),
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, waar kom je uit?</h2>
<p><b>De vraag.</b> Een iteratieve methode start bij \(\omega_0\) en daalt met kleine stapjes, tot dat niet meer kan. Van welke startwaarden vindt ze de echte frequentie \(\omega\approx1.2\)?</p>
<p><b>Wat je ziet.</b> Boven de kwadratensom, met de start (grijs), de weg (rood) en het eindpunt (groen). Onder de golf die de methode vindt. Past ze bij de meetpunten?</p>
<p><b>Probeer dit.</b> Verschuif \(\omega_0\). Elke start die je probeert, laat bovenaan een bolletje achter: groen als ze \(1.2\) vindt, rood als ze ergens anders blijft steken. Zo zie je hoe smal het goede gebied is.</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const S = H10_SIN, h = 0.005;
      const descend = (w) => {
        const path = [[w, S.resid(w)]];
        for (let k = 0; k < 4000; k++) {
          const l = S.resid(w - h), m = S.resid(w), r = S.resid(w + h);
          if (l < m && l <= r) w -= h;
          else if (r < m) w += h;
          else break;
          path.push([w, S.resid(w)]);
        }
        return { w, path };
      };
      const geprobeerd = new Map();
      const works = (w0) => Math.abs(descend(w0).w - 1.2) < 0.1;
      const draw = (w0) => {
        const { w, path } = descend(w0), F = S.resid(w), a = S.fitA(w), ok = works(w0);
        geprobeerd.set(w0.toFixed(2), [w0, ok]);
        const bol = (goed) => [...geprobeerd.values()].filter((q) => q[1] === goed).map((q) => [q[0], 33]);
        out.innerHTML =
          ui.plot({
            x: [0, 6], y: [0, 35], xlabel: "ω", ylabel: "kwadratensom", height: 200, aria: "kwadratensom met start en eindpunt",
            series: [
              { pts: S.curve.filter(([om]) => om <= 6), color: "var(--accent)", width: 1.4, label: "kwadratensom" },
              ...[[true, "var(--ok)"], [false, "var(--hot)"]].filter(([g]) => bol(g).length).map(([g, kl]) => ({ pts: bol(g), color: kl, marker: true, r: 3, noLine: true })),
              { pts: path, color: "var(--hot)", width: 3, label: "weg van de methode" },
              { pts: [[w0, S.resid(w0)]], color: "var(--muted)", marker: true, r: 5, noLine: true, label: "start" },
              { pts: [[w, F]], color: "var(--ok)", marker: true, r: 5, noLine: true, label: "eindpunt" },
            ],
          }) +
          ui.plot({
            x: [0, 12], y: [-2.3, 2.3], xlabel: "t", ylabel: "y", height: 170, aria: "meetpunten en gevonden golf",
            series: [
              { pts: S.golf(w), color: ok ? "var(--ok)" : "var(--warm)", label: `ω = ${w.toFixed(2)}, a = ${a.toFixed(2)}` },
              { pts: S.T.map((t, i) => [t, S.Y[i]]), noLine: true, marker: true, r: 3.5, label: "meetpunten" },
            ],
          }) +
          DEMO.note(
            ok
              ? `Vanaf ω₀ = ${w0.toFixed(2)} vindt de methode ω = ${w.toFixed(2)}. De golf past bij de meetpunten, met kwadratensom ${F.toFixed(1)}.`
              : `Vanaf ω₀ = ${w0.toFixed(2)} stopt de methode bij ω = ${w.toFixed(2)}, met kwadratensom ${F.toFixed(1)}. Dat is een lokaal minimum, en de golf past niet.`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "start ω₀", min: 0.1, max: 6, step: 0.05, value: 3, fmt: (v) => v.toFixed(2) }, draw);
      DEMO.answer(c, "probeer alle startwaarden", () => {
        for (let k = 2; k <= 120; k++) geprobeerd.set((k * 0.05).toFixed(2), [k * 0.05, works(k * 0.05)]);
        DEMO.setSlider(sl, 1.45);
        draw(1.45);
      });
      draw(3);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Enkel startwaarden tussen ongeveer \(1.0\) en \(1.45\) leiden naar \(\omega\approx1.2\). Daarbuiten blijft de methode in een klein putje steken. Een goede startwaarde is dus even belangrijk als de methode zelf.</p></div>`,
    );
    ui.quiz(root, {
      q: "Welk model is lineair in zijn onbekende parameters?",
      opts: [
        "\\(y=a\\sin(\\omega t)\\) met onbekende \\(a\\) en \\(\\omega\\)",
        "\\(y=a+bt+c\\,e^{-2t}\\) met onbekende \\(a,b,c\\)",
        "\\(y=a\\,e^{-\\lambda t}\\) met onbekende \\(a\\) en \\(\\lambda\\)",
      ],
      correct: 1,
      why: "In \\(a+bt+c\\,e^{-2t}\\) zijn de basisfuncties \\(1\\), \\(t\\) en \\(e^{-2t}\\) volledig gekend. De onbekenden staan er lineair voor. De kromme is wel niet-lineair in \\(t\\), maar dat speelt geen rol.",
    });
  },
});
