/* =====================================================================
   Hoofdstuk 10 · stap 3: Activatiefuncties (§10.2, §10.2.1)
   ===================================================================== */

lessons.push({
  id: "h10-activatie",
  title: "Neurale netwerken, activatiefuncties",
  lead: "Hoe bouwt een neuraal netwerk een benaderende functie? Het past telkens dezelfde eenvoudige, niet-lineaire functie toe. Die functie heet de activatiefunctie.",
  build(root) {
    const sig = (a, b) => {
      const p = [];
      for (let x = -6; x <= 6.0001; x += 0.05) p.push([x, sigm(a * x + b)]);
      return p;
    };
    add(
      root,
      tex`<div class="prose"><h2>Punten in twee categorieën</h2>
<p>Elk punt in de figuur heeft een label, A of B. Denk aan twee biometrische meetwaarden van een patiënt, met A de zieke patiënten.</p><figure class="fig-plot" style="text-align:center">${NN_region(
        null,
        NN_X.map((x, n) => [x[0], x[1], NN_LAB[n], true]),
      )}<figcaption>Figuur 10.1. Gelabelde punten in \(\mathbb R^2\). Cirkels zijn punten van categorie A, kruisjes punten van categorie B.</figcaption></figure>
<p>We zoeken een functie die elk punt van \(\mathbb R^2\) op A of B afbeeldt. Dat is een benaderingsprobleem met discrete data. Omdat je data met labels hebt, heet het <b>gesuperviseerd leren</b>.</p>
<p>Een artificieel neuraal netwerk past daarvoor herhaald een eenvoudige, meestal niet-lineaire functie toe, de <b>activatiefunctie</b>. De invoer mag vooraf verschoven en geschaald worden.</p><h2>Gangbare activatiefuncties</h2>
<p>Welke functie je kiest, hangt af van de toepassing en van de gewoontes in een vakgebied.</p><div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">naam</th><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">lineair</td><td>\(x\)</td><td>\(1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">binaire stap (10.7)</td><td>\(0\) als \(x\lt0\), \(1\) als \(x\gt0\)</td><td>\(0\) als \(x\neq0\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">sigmoïde (10.8)</td><td>\(\dfrac{1}{1+e^{-x}}\)</td><td>\(f(x)\big(1-f(x)\big)\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">tangens hyperbolicus</td><td>\(\tanh x\)</td><td>\(1-\tanh^2x\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">boogtangens</td><td>\(\arctan x\)</td><td>\(\dfrac{1}{1+x^2}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">ReLU</td><td>\(\max(0,x)\)</td><td>\(0\) als \(x\lt0\), \(1\) als \(x\gt0\)</td></tr></tbody></table></div>
<p>ReLU staat voor rectified linear unit. Het is een stuksgewijs lineaire functie, nul voor negatieve \(x\) en \(x\) zelf voor positieve \(x\).</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>De cursus schrijft de binaire stap met \(0\) voor \(x\le0\) en \(1\) voor \(x\ge0\). In \(x=0\) moet je dus één waarde kiezen. Om te trainen is ze onbruikbaar, want haar afgeleide is nul en geeft een gradiëntmethode geen informatie.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>De afgeleide van de sigmoïde</h2>
<p>Voor de sigmoïde \(f(x)=1/(1+e^{-x})\) is de afgeleide heel eenvoudig uit te drukken.</p>
$$f'(x)=f(x)\big(1-f(x)\big) \tag{10.9}$$
<p>Dat volgt uit de kettingregel. Schrijf \(f(x)=(1+e^{-x})^{-1}\). Dan is</p>
$$f'(x)=\frac{e^{-x}}{(1+e^{-x})^2}=\frac{1}{1+e^{-x}}\cdot\frac{e^{-x}}{1+e^{-x}} .$$
<p>De eerste factor is \(f(x)\). De tweede factor is \(\dfrac{(1+e^{-x})-1}{1+e^{-x}}=1-f(x)\).</p>
<p>Ken je \(f(x)\), dan kost de afgeleide nog maar één aftrekking en één vermenigvuldiging. In \(x=0\) is de helling het grootst, \(f'(0)=\tfrac12\cdot\tfrac12=\tfrac14\). In \(x=2\) is ze nog \(0.881\cdot0.119\approx0.105\). Ver van nul is de sigmoïde bijna vlak.</p><h2>Plaats en helling kiezen</h2>
<p>Bereken \(f(ax+b)\) in plaats van \(f(x)\).</p>
<ul><li>De schaalfactor \(a\) bepaalt de steilheid.</li>
<li>De <b>bias</b> \(b\) verschuift. Het midden van de sigmoïde ligt waar \(ax+b=0\), dus bij \(x=-b/a\).</li></ul>
<p>Met \(a=3\) en \(b=-3\) ligt het midden bij \(x=1\), en is de helling daar \(3\cdot\tfrac14=0.75\).</p><figure class="fig-plot">${ui.plot({
        x: [-6, 6],
        y: [-0.1, 1.1],
        xlabel: "x",
        height: 200,
        series: [
          { pts: sig(1, 0), label: "f(x)" },
          {
            pts: sig(3, -3),
            color: "var(--warm)",
            label: "f(3x − 3)",
          },
        ],
      })}<figcaption>Zoals Figuur 10.2. De sigmoïde, en de sigmoïde met geschaalde en verschoven invoer.</figcaption></figure></div>`,
    );
    ui.quiz(root, {
      q: "Waarom is de binaire stapfunctie ongeschikt om een netwerk met een gradiëntmethode te trainen?",
      opts: [
        "Omdat ze niet continu is in \\(0\\).",
        "Omdat haar afgeleide overal nul is, behalve in \\(0\\), zodat de gradiënt geen informatie geeft.",
        "Omdat ze enkel de waarden 0 en 1 aanneemt.",
      ],
      correct: 1,
      why: "Een gradiëntmethode past de parameters aan in de richting van de gradiënt. Is die overal nul, dan verandert er niets. De sigmoïde is een gladde versie van de stap, met een bruikbare afgeleide.",
    });
  },
});
