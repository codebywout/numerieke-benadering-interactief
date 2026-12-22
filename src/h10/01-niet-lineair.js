/* =====================================================================
   Hoofdstuk 10 · stap 1: Lineair of niet-lineair? (§10.1, Voorbeelden 10.1 en 10.2)
   ===================================================================== */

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
  return { T, Y, curve, zoom, golf, fitA, resid };
})();

lessons.push({
  id: "h10-start",
  title: "Lineair of niet-lineair in de parameters?",
  lead: "Wanneer is een benaderingsprobleem niet-lineair? Zodra een onbekende parameter in de basisfuncties zelf zit. Dan los je geen lineair stelsel meer op, maar moet je zoeken.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Lineair of niet-lineair</h2>
<p>Tot nu toe was de benadering \(y(t)=\sum_kc_k\phi_k(t)\), met vaste basisfuncties \(\phi_k\). In dit hoofdstuk hangen ook de basisfuncties af van onbekende parameters.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th></th><th>lineair</th><th>niet-lineair</th></tr></thead><tbody>
<tr><td>onbekend</td><td>enkel de coëfficiënten</td><td>ook parameters in de basisfuncties</td></tr>
<tr><td>voorbeeld</td><td>\(a\sin t+b\cos t\)</td><td>\(a\sin(\omega t)\)</td></tr>
<tr><td>oplossen</td><td>één lineair stelsel</td><td>iteratief zoeken naar een minimum (hoofdstuk 11)</td></tr>
</tbody></table></div>
<p>Lineair slaat dus op de onbekenden, niet op de vorm van de kromme.</p>
<h2>Voorbeeld 10.1, een periodiek signaal</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Metingen \((t_i,y_i)_{i=1}^N\) van een periodiek signaal, benaderd met een som van golven.</p>$$y_n(t)=\sum_{k=0}^{n}a_k\sin(\omega_kt+\varphi_k) \tag{10.1}$$
<p>Hier is \(\omega_k\) de frequentie van golf \(k\) en \(\varphi_k\) haar faseverschuiving.</p>
<h4>1. Frequenties en fases vast</h4>
<p>Je zoekt enkel de \(a_k\). Dat is een lineair probleem.</p>
<h4>2. Frequenties en fases onbekend</h4>
<p>Nu zitten er onbekenden in de sinus. De kleinste-kwadratenbenadering is</p>$$(a_k,\omega_k,\varphi_k)_{k=0}^n=\arg\min_{a_k,\omega_k,\varphi_k}\sum_{i=1}^{N}|y_i-y_n(t_i)|^2 . \tag{10.2}$$
<p><b>Besluit.</b> Met onbekende \(\omega_k\) of \(\varphi_k\) is dit een niet-lineair optimalisatieprobleem.</p></div><div class="prose">
<h2>Voorbeeld 10.2, straling</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Metingen \((t_i,y_i)_{i=1}^N\) van de straling van een vat met radioactieve stoffen.</p>$$y_n(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt} \tag{10.3}$$
<h4>1. Wat betekenen de parameters?</h4>
<p>\(a_k\) zegt hoeveel er van stof \(k\) aanwezig is. \(\lambda_k\) hangt samen met haar halfwaardetijd.</p>
<h4>2. Welke zijn onbekend?</h4>
<p>Ken je de stoffen, dan ken je de \(\lambda_k\) en is het probleem lineair. Anders moet je ook de \(\lambda_k\) zoeken.</p>
<p><b>Besluit.</b> Met onbekende \(\lambda_k\) is het probleem niet-lineair.</p></div><div class="prose"><h2>De algemene vorm</h2>
<p>Beide voorbeelden leiden tot een niet-lineair optimalisatieprobleem van de vorm</p>
$$c=\arg\min_c F(c), \tag{10.6}$$
<p>met \(c\) de vector van alle onbekende parameters en \(F\) de kwadratensom van de residu's.</p>

<h2>Eén golf met onbekende frequentie</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(y(t)=a\sin(\omega t)\) en \(25\) metingen op \(t=0,\,0.5,\dots,12\), dus \(\Delta t=0.5\). Ze komen van \(1.5\sin(1.2\,t)\) met wat ruis, maar we doen alsof we \(a\) en \(\omega\) niet kennen.</p>
<h4>1. Kies de beste \(a\) voor een vaste \(\omega\)</h4>
<p>Met \(s_i=\sin(\omega t_i)\) is \(\sum_i(y_i-as_i)^2\) een parabool in \(a\). Stel de afgeleide gelijk aan nul.</p>
$$a(\omega)=\frac{\sum_is_iy_i}{\sum_is_i^2}$$
<h4>2. Teken de kwadratensom als functie van \(\omega\)</h4><figure class="fig-plot">${ui.plot({
        x: [0, 14],
        y: [0, 35],
        xlabel: "ω",
        ylabel: "kwadratensom",
        height: 220,
        series: [
          {
            pts: H10_SIN.curve,
            color: "var(--accent)",
            label: "kwadratensom met de beste a",
          },
        ],
      })}<figcaption>De kwadratensom met de beste \(a\), als functie van \(\omega\). Diepe minima bij \(\omega\approx1.2\), \(11.37\) en \(13.77\).</figcaption></figure>
<p>Bijna overal ligt de kromme rond \(\sum_iy_i^2\approx29.6\). Daar is de beste \(a\) bijna nul, en verklaart het model bijna niets. In de drie diepe minima blijft enkel de ruis over, ongeveer \(0.7\).</p>
<h4>3. Waarom zijn er drie diepe minima?</h4>
<p>In de punten \(t_i=i\,\Delta t\) kan je sommige frequenties niet onderscheiden.</p>
$$\sin\big((\omega+\tfrac{2\pi}{\Delta t})\,t_i\big)=\sin(\omega t_i+2\pi i)=\sin(\omega t_i)$$
<p>Hier is \(2\pi/\Delta t\approx12.57\). Dus geeft \(12.57+1.2=13.77\) dezelfde meetwaarden als \(1.2\). Ook \(12.57-1.2=11.37\) past, met het omgekeerde teken van \(a\).</p><figure class="fig-plot">${ui.plot({
        x: [0, 12],
        y: [-2.3, 2.3],
        xlabel: "t",
        ylabel: "y",
        height: 220,
        series: [
          {
            pts: H10_SIN.golf(11.37),
            color: "var(--muted)",
            width: 1,
            label: "ω = 11.37, a = −1.51",
          },
          {
            pts: H10_SIN.golf(1.2),
            color: "var(--warm)",
            label: "ω = 1.2, a = 1.51",
          },
          {
            pts: H10_SIN.T.map((t, i) => [t, H10_SIN.Y[i]]),
            noLine: true,
            marker: true,
            r: 4,
            label: "meetpunten",
          },
        ],
      })}<figcaption>Twee golven met een heel andere frequentie gaan door dezelfde meetpunten.</figcaption></figure>

<h4>4. Bekijk de kleine putjes</h4><figure class="fig-plot">${ui.plot({
        x: [2.4, 3.6],
        y: [29.2, 29.8],
        xlabel: "ω",
        ylabel: "kwadratensom",
        height: 200,
        series: [
          {
            pts: H10_SIN.zoom,
            color: "var(--accent)",
            label: "kwadratensom met de beste a",
          },
        ],
      })}<figcaption>Ingezoomd rond \(\omega=3\). Er liggen kleine lokale minima bij ongeveer \(2.57\), \(2.84\), \(3.09\) en \(3.31\).</figcaption></figure>
<p>Elk putje is een <b>lokaal minimum</b>, met een kwadratensom van bijna \(30\). Een iteratieve methode kent enkel de waarde en de helling in het punt waar ze staat. Start je bij \(\omega=3\), dan daalt ze naar het putje bij \(2.84\) en stopt ze daar. Start je bij \(\omega=1\), dan kom je wel bij \(1.2\) uit.</p>
<p><b>Besluit.</b> Bij een niet-lineair probleem hangt het minimum dat je vindt af van de startwaarde.</p></div><div class="prose"><h2>Het verschil met een lineair probleem</h2>
<p>Bij een lineair kleinste-kwadratenprobleem kan dit niet gebeuren. De kwadratensom is dan een parabool, of een kom in meer dimensies, met maar één bodem. Het normaalstelsel geeft dat minimum meteen.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, waar kom je uit?</h2>
<p><b>De vraag.</b> Een iteratieve methode start bij een frequentie \(\omega_0\) en zet telkens een kleine stap in de richting waarin de kwadratensom daalt, tot dat niet meer kan. Van welke startwaarden vindt ze de echte frequentie \(\omega\approx1.2\)? Zoek de grootste startwaarde die nog werkt.</p>
<p><b>Wat je ziet.</b> Boven de kwadratensom met de beste \(a\), met de start (grijs), de weg van de methode (rood) en het eindpunt (groen). Onder de meetpunten en de golf die de methode vindt.</p>
<p><b>Probeer dit.</b> Start bij \(\omega_0=1\) en schuif dan stap voor stap naar rechts, tot de methode in een ander putje blijft steken. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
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
      const works = (w0) => Math.abs(descend(w0).w - 1.2) < 0.1;
      const draw = (w0) => {
        const { w, path } = descend(w0), F = S.resid(w), a = S.fitA(w), ok = works(w0) && !works(Math.round((w0 + 0.05) * 100) / 100);
        const deep = F < 5;
        out.innerHTML =
          ui.plot({
            x: [0, 14], y: [0, 35], xlabel: "ω", ylabel: "kwadratensom", height: 200, aria: "kwadratensom met start en eindpunt",
            series: [
              { pts: S.curve, color: "var(--accent)", width: 1.4, label: "kwadratensom" },
              { pts: path, color: "var(--hot)", width: 3, label: "weg van de methode" },
              { pts: [[w0, S.resid(w0)]], color: "var(--muted)", marker: true, r: 5, noLine: true, label: "start" },
              { pts: [[w, F]], color: "var(--ok)", marker: true, r: 5, noLine: true, label: "eindpunt" },
            ],
          }) +
          ui.plot({
            x: [0, 12], y: [-2.3, 2.3], xlabel: "t", ylabel: "y", height: 170, aria: "meetpunten en gevonden golf",
            series: [
              { pts: S.golf(w), color: deep ? "var(--ok)" : "var(--warm)", label: `ω = ${w.toFixed(2)}, a = ${a.toFixed(2)}` },
              { pts: S.T.map((t, i) => [t, S.Y[i]]), noLine: true, marker: true, r: 3.5, label: "meetpunten" },
            ],
          }) +
          DEMO.note(
            ok
              ? `Gevonden. Vanaf ω₀ = ${w0.toFixed(2)} komt de methode nog bij ω = ${w.toFixed(2)} uit. Vanaf ${(w0 + 0.05).toFixed(2)} blijft ze in een ander putje steken.`
              : Math.abs(w - 1.2) < 0.1
                ? `Vanaf ω₀ = ${w0.toFixed(2)} vindt de methode ω = ${w.toFixed(2)}, met kwadratensom ${F.toFixed(1)}. Probeer een grotere startwaarde.`
                : `Vanaf ω₀ = ${w0.toFixed(2)} stopt de methode bij ω = ${w.toFixed(2)}, met kwadratensom ${F.toFixed(1)}.${deep ? " Ook een diep minimum, maar met een andere frequentie." : " Dat is een lokaal minimum."}`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "start ω₀", min: 0.1, max: 14, step: 0.05, value: 3, fmt: (v) => v.toFixed(2) }, draw);
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, 1.45));
      draw(3);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Enkel startwaarden tussen ongeveer \(1.0\) en \(1.45\) leiden naar \(\omega\approx1.2\). Daarbuiten blijft de methode meestal in een klein putje steken. Een goede startwaarde is dus even belangrijk als de methode zelf.</p></div>`,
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
