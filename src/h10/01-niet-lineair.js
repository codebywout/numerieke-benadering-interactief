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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In de vorige hoofdstukken schreven we de benadering altijd als een lineaire combinatie van basisfuncties, \(y(t)=\sum_kc_k\phi_k(t)\). De basisfuncties \(\phi_k\) lagen volledig vast. Alleen de coëfficiënten \(c_k\) waren onbekend. De beste coëfficiënten vond je dan met één lineair stelsel, het overgedetermineerde stelsel of het normaalstelsel.</p>
<p>In dit hoofdstuk hangen de basisfuncties zelf ook af van parameters die je wil bepalen. Het probleem is dan niet-lineair in die parameters. Er is geen stelsel meer dat je in één keer oplost. Je moet iteratief zoeken naar een minimum. Methodes daarvoor zijn het onderwerp van hoofdstuk 11.</p>
<p>Het woord lineair slaat hier op de onbekenden, niet op de vorm van de kromme. Neem \(a\sin t+b\cos t\). Dat is een gebogen kromme, maar het model is lineair in \(a\) en \(b\). Verdubbel je \(a\) en \(b\), dan verdubbelt de uitkomst. Het model \(a\sin(\omega t)\) is niet lineair in \(\omega\), want de frequentie zit in de vorm van de basisfunctie zelf.</p>

<h2>Voorbeeld 10.1, een periodiek signaal</h2>
<p>Je meet een signaal \((t_i,y_i)_{i=1}^N\), met \(t_i\) het tijdstip en \(y_i\) de gemeten waarde. Is het signaal periodiek, dan kan je het benaderen met een som van golven.</p>
$$y_n(t)=\sum_{k=0}^{n}a_k\sin(\omega_kt+\varphi_k) \tag{10.1}$$
<p>Hier is \(\omega_k\) de frequentie van golf \(k\) en \(\varphi_k\) haar faseverschuiving. Kies je de \(\omega_k\) en \(\varphi_k\) vast, dan zoek je enkel de coëfficiënten \(a_k\). Dat is het lineaire probleem uit het eerste deel van de cursus.</p>
<p>Wil je ook de frequenties of de fases optimaal kiezen, dan zijn ze onbekend en is het probleem niet-lineair. Dat komt door de sinus, en doordat \(a_k\), \(\omega_k\) en \(\varphi_k\) in elke term aan elkaar gekoppeld zijn. De kleinste-kwadratenbenadering kiest de parameters als</p>
$$(a_k,\omega_k,\varphi_k)_{k=0}^n=\arg\min_{a_k,\omega_k,\varphi_k}\sum_{i=1}^{N}|y_i-y_n(t_i)|^2 . \tag{10.2}$$
<p>Dat is een niet-lineair optimalisatieprobleem.</p>

<h2>Voorbeeld 10.2, straling</h2>
<p>Een vat bevat een aantal stoffen die radioactief vervallen. Je meet de straling \((t_i,y_i)_{i=1}^N\) en benadert ze met een som van dalende exponentiëlen.</p>
$$y_n(t)=\sum_{k=0}^{n}a_ke^{-\lambda_kt} \tag{10.3}$$
<p>De coëfficiënt \(a_k\) zegt hoeveel er van stof \(k\) aanwezig is. De parameter \(\lambda_k\) hangt samen met de halfwaardetijd van stof \(k\). Ken je de stoffen, dan ken je de \(\lambda_k\) en is het probleem weer lineair. Moet je ook de \(\lambda_k\) bepalen, dan is het niet-lineair.</p>

<h2>De algemene vorm</h2>
<p>Beide voorbeelden leiden tot een niet-lineair optimalisatieprobleem van de vorm</p>
$$c=\arg\min_c F(c), \tag{10.6}$$
<p>met \(c\) de vector van alle onbekende parameters en \(F\) de kwadratensom van de residu's.</p>

<h2>Een klein voorbeeld, één golf met onbekende frequentie</h2>
<p>Neem het eenvoudigste geval van Voorbeeld 10.1, het model \(y(t)=a\sin(\omega t)\). Ligt \(\omega\) vast, dan is het probleem lineair in \(a\). Met \(s_i=\sin(\omega t_i)\) is de kwadratensom \(\sum_i(y_i-as_i)^2\) een parabool in \(a\). Stel de afgeleide naar \(a\) gelijk aan nul. Dan vind je</p>
$$a(\omega)=\frac{\sum_is_iy_i}{\sum_is_i^2}.$$
<p>Is \(\omega\) onbekend, dan gaat het mis. Stel dat je meet op een rooster \(t_i=i\,\Delta t\). Dan is</p>
$$\sin\big((\omega+\tfrac{2\pi}{\Delta t})\,t_i\big)=\sin(\omega t_i+2\pi i)=\sin(\omega t_i).$$
<p>De frequenties \(\omega\) en \(\omega+2\pi/\Delta t\) geven dus exact dezelfde waarden in de meetpunten. Neem bijvoorbeeld \(\Delta t=1\) en \(\omega=0.5\). Dan is \(\sin(0.5)=0.479\) en \(\sin(1)=0.841\). Met \(\omega=0.5+2\pi=6.783\) vind je \(\sin(6.783)=0.479\) en \(\sin(13.566)=0.841\). Dat zijn dezelfde getallen, en dus is ook het residu hetzelfde. Ook \(2\pi/\Delta t-\omega\) past even goed. Dan verandert enkel het teken van de sinus, en dat teken neemt \(a\) op.</p>
<h2>Wat de kwadratensom doet als functie van \(\omega\)</h2>
<p>Neem nu echte data. We meten \(N=25\) punten met \(\Delta t=0.5\), dus op \(t=0,\,0.5,\,1,\dots,12\). De metingen komen van \(1.5\sin(1.2\,t)\), met wat ruis erbij. We doen alsof we \(a\) en \(\omega\) niet kennen.</p>
<p>Voor elke vaste \(\omega\) kan je de beste \(a\) meteen uitrekenen met de formule voor \(a(\omega)\) hierboven. Vul die \(a\) in en reken de kwadratensom uit. Dan hangt die som enkel nog van \(\omega\) af. De figuur toont die som voor \(\omega\) van \(0\) tot \(14\). Een laag punt in de figuur is dus een frequentie waarmee je de data goed kan benaderen.</p>
<figure class="fig-plot">${ui.plot({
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
<p>Bijna overal ligt de kromme rond \(29.6\). Dat getal is \(\sum_iy_i^2\), de kwadratensom van het model \(y=0\). Bij een verkeerde frequentie valt de sinus bijna nooit samen met de data. De beste \(a\) is dan bijna nul, en het model verklaart bijna niets. Bij \(\omega=3\) is bijvoorbeeld \(a(3)\approx0.013\) en de kwadratensom \(29.64\).</p>
<p>Er zijn drie plaatsen waar de kromme diep zakt, tot ongeveer \(0.7\). Daar past de sinus goed op de data. Wat overblijft is enkel de ruis.</p>

<h2>Drie diepe minima, maar één golf</h2>
<p>De eerste diepe put ligt bij \(\omega\approx1.2\), de echte frequentie. De andere twee volgen uit de rekenregel van hierboven. Met \(\Delta t=0.5\) is \(2\pi/\Delta t=4\pi\approx12.57\). Dan geeft \(\omega=4\pi+1.2\approx13.77\) exact dezelfde waarden in de meetpunten als \(\omega=1.2\). En \(\omega=4\pi-1.2\approx11.37\) geeft dezelfde waarden met het omgekeerde teken. Dat teken vangt \(a\) op, want \(a(11.37)\approx-1.51\) in plaats van \(1.51\).</p>
<p>De figuur hieronder maakt dat zichtbaar. De twee krommen zien er tussen de meetpunten heel anders uit. Maar in de meetpunten zelf vallen ze samen. De kwadratensom kijkt enkel naar die punten, en kan de twee golven dus niet uit elkaar houden.</p>
<figure class="fig-plot">${ui.plot({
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

<h2>De kleine putjes</h2>
<p>Tussen de diepe minima is de kromme niet vlak. Ze golft een beetje op en neer. Bij sommige frequenties lijkt de sinus toevallig een klein beetje op de data, en daalt de som een fractie. De figuur zoomt in rond \(\omega=3\).</p>
<figure class="fig-plot">${ui.plot({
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
<p>Elk van die putjes is een <b>lokaal minimum</b>. Ga je er een klein beetje naar links of naar rechts, dan wordt de som groter. Toch is de som daar bijna \(30\), veel hoger dan de \(0.7\) bij de juiste frequentie.</p>

<h2>Waarom een iteratieve methode erin blijft steken</h2>
<p>Een iteratieve methode, zoals die van hoofdstuk 11, ziet de hele kromme niet. Ze kent enkel de waarde en de helling in het punt waar ze nu staat. Ze zet telkens een stap in de richting waarin de som daalt, en stopt als er geen dalende richting meer is.</p>
<p>Start je bij \(\omega=3\), dan daalt de som naar links. De methode schuift dus op naar het putje bij \(\omega\approx2.84\). Daar stijgt de som naar beide kanten, en de methode stopt. Het resultaat is \(a\approx0.14\) met een kwadratensom van \(29.4\). Dat is een bijna vlakke sinus die de data niet beschrijft. De methode weet niet dat er bij \(\omega=1.2\) een veel dieper minimum ligt. Start je bij \(\omega=1\), dan kom je wel bij \(1.2\) uit. Welk minimum je vindt, hangt dus af van de startwaarde.</p>

<h2>Het verschil met een lineair probleem</h2>
<p>Bij een lineair kleinste-kwadratenprobleem kan dit niet gebeuren. Kijk naar \(a\) alleen, met \(\omega\) vast. De kwadratensom is dan een parabool in \(a\), met een positieve coëfficiënt voor \(a^2\). Zo'n parabool heeft maar één dal, zonder putjes ernaast. Met meer lineaire parameters wordt het een kom in meer dimensies, maar nog steeds met één bodem. Elke dalende stap brengt je dichter bij dat ene minimum, en het normaalstelsel geeft het meteen. De putjes ontstaan pas doordat \(\omega\) in de sinus zit.</p></div>`,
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
      tex`<div class="prose"><p><b>Wat je leert.</b> Enkel startwaarden tussen ongeveer \(1.0\) en \(1.45\) leiden naar \(\omega\approx1.2\). Dat is een smal venster van een halve eenheid op een bereik van 14. Daarbuiten blijft de methode in een van de vele kleine putjes steken, met een kwadratensom rond 29. Start je dicht bij \(11.37\) of \(13.77\), dan vind je wel een diep minimum, maar met een andere golf die door dezelfde meetpunten gaat. Bij een niet-lineair probleem is een goede startwaarde dus even belangrijk als de methode zelf.</p></div>`,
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
