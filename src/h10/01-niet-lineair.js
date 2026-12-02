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
  return { curve };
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
<p>De figuur toont wat dat betekent voor de kwadratensom. De data zijn \(N=25\) punten met \(\Delta t=0.5\), gemeten van \(1.5\sin(1.2\,t)\) met wat ruis. Voor elke \(\omega\) is \(a\) de beste waarde \(a(\omega)\). Er blijft een functie van één veranderlijke over.</p>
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
      })}<figcaption>Diepe minima bij \(\omega\approx1.2\), \(4\pi-1.2\approx11.37\) en \(4\pi+1.2\approx13.77\). Daartussen liggen veel ondiepe lokale minima.</figcaption></figure>
<p>Op dit rooster is \(2\pi/\Delta t=4\pi\). De drie diepe minima zijn dus dezelfde golf, op de manier van hierboven. Daartussen liggen nog veel kleine putjes. Een iteratieve methode die bij \(\omega=3\) start, blijft wellicht in zo'n putje steken. Welk minimum je vindt, hangt dus af van de startwaarde. Bij een lineair kleinste-kwadratenprobleem bestaat dat probleem niet, want daar is er één minimum.</p></div>`,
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
