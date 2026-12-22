/* =====================================================================
   Hoofdstuk 10 · stap 5: Trainen als niet-lineair optimalisatieprobleem (§10.2.4)
   ===================================================================== */

lessons.push({
  id: "h10-trainen",
  title: "Trainen, een niet-lineair kleinste-kwadratenprobleem",
  lead: "Hoe kies je de 23 gewichten en biases? Je minimaliseert een kostfunctie die meet hoe ver het netwerk van de labels zit. Dat heet trainen, en het is een niet-lineair kleinste-kwadratenprobleem.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Labels en kostfunctie</h2>
<p>Verzamel alle gewichten en biases in één vector \(c\in\mathbb R^{23}\), en schrijf \(F(x;c)\). We willen dat \(F(x;c)\) dicht bij \([1\ \ 0]^T\) ligt voor categorie A, en dicht bij \([0\ \ 1]^T\) voor categorie B. Een nieuw punt gaat naar A als \(F_1(x;c)\gt F_2(x;c)\), en anders naar B.</p><p>Noem de tien punten van Figuur 10.1 \(x^{\{1\}},\dots,x^{\{10\}}\). Hun gewenste uitvoer is</p>
$$y(x^{\{i\}})=\begin{cases}[1\ \ 0]^T&\text{als }x^{\{i\}}\text{ in categorie A ligt},\\ [0\ \ 1]^T&\text{als }x^{\{i\}}\text{ in categorie B ligt}.\end{cases} \tag{10.12}$$
<p>Daarmee definieer je de kostfunctie</p>
$$\mathrm{Kost}(c)=\frac{1}{10}\sum_{i=1}^{10}\frac12\big\|y(x^{\{i\}})-F(x^{\{i\}};c)\big\|_2^2 . \tag{10.13}$$
<ul><li>De factor \(\tfrac12\) valt weg bij het afleiden.</li>
<li>De factor \(\tfrac1{10}\) maakt er een gemiddelde van. Dat verandert de waarde van de kost, maar niet de beste \(c\).</li>
<li>De datapunten liggen vast. De kost is enkel een functie van \(c\).</li></ul><p>Met \(N\) trainingspunten en een netwerk met \(L\) lagen, met uitvoer \(a^{[L]}\), wordt dat</p>
$$\mathrm{Kost}=\frac1N\sum_{i=1}^{N}\frac12\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2 . \tag{10.14}$$
<p>De gewichten en biases zo kiezen dat de kost minimaal is, heet het netwerk <b>trainen</b>. Het is een niet-lineair kleinste-kwadratenprobleem, want de parameters zitten binnen de sigmoïdes.</p>
<h2>Een klein voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een punt van categorie A, dus \(y=[1\ \ 0]^T\). Het netwerk geeft \(F=[0.7\ \ 0.3]^T\).</p>
<h4>1. De categorie</h4>
<p>\(0.7\gt0.3\), dus het punt is juist ingedeeld.</p>
<h4>2. De bijdrage tot de kost</h4>
$$\tfrac12\|y-F\|_2^2=\tfrac12\big((1-0.7)^2+(0-0.3)^2\big)=0.09$$
<p><b>Besluit.</b> De bijdrage is niet nul. Trainen duwt \(F\) dus nog verder naar \([1\ \ 0]^T\).</p></div><div class="prose"><h2>Figuur 10.4 en 10.5 in een speler</h2>
<p>De cursus minimaliseert de kost met <span class="mono">lsqnonlin</span> uit MATLAB. De speler gebruikt een gradiëntmethode uit hoofdstuk 11, met een gelijkaardig resultaat. Elke stap telt 100 iteraties. In het gekleurde gebied kiest het netwerk categorie A, en een rood omrand punt ligt aan de verkeerde kant.</p>
<p>Kies een van drie situaties.</p>
<ul><li>Figuur 10.4, met de tien punten.</li>
<li>Figuur 10.5, met een extra punt van categorie B op \((0.3,0.7)\).</li>
<li>Andere beginwaarden voor de gewichten. Dan blijft de training steken.</li></ul></div>`,
    );
    /* speler: training van het 2 → 2 → 3 → 2 netwerk, met drie situaties */
    {
      const CASES = {
        f4: { t: "Figuur 10.4, tien punten", seed: 3, extra: false },
        f5: { t: "Figuur 10.5, extra kruisje", seed: 3, extra: true },
        lok: { t: "Andere start, lokaal minimum", seed: 1, extra: false },
      };
      const cache = {};
      const run = (k) => {
        if (cache[k]) return cache[k];
        const o = CASES[k];
        const X = NN_X.slice(),
          L = NN_LAB.slice();
        if (o.extra) {
          X.push(NN_EXTRA);
          L.push(1);
        }
        const Y = L.map((l) => (l === 0 ? [1, 0] : [0, 1]));
        return (cache[k] = {
          X,
          L,
          snaps: NN.train([2, 2, 3, 2], o.seed, X, Y, 4000, 100),
        });
      };
      const box = add(root, '<figure class="fig-plot"></figure>');
      const ctl = add(
        box,
        '<div class="controls" style="margin-bottom:10px"></div>',
      );
      const out = add(box, "<div></div>");
      const host = add(box, "<div></div>");
      let cur = "f4";
      const show = (k) => {
        const { X, L, snaps } = run(cur),
          sn = snaps[k];
        const pts = X.map((x, n) => {
          const F = NN.out(sn.p, x);
          return [x[0], x[1], L[n], F[0] > F[1] === (L[n] === 0)];
        });
        const ok = pts.filter((q) => q[3]).length;
        const cost = snaps
          .slice(0, k + 1)
          .map((s) => [s.it, Math.max(s.C, 1e-8)]);
        out.innerHTML = `<div class="split"><div style="text-align:center">${NN_region(sn.p, pts)}</div><div>${ui.plot(
          {
            x: [0, 4000],
            y: [1e-6, 1],
            ylog: true,
            xlabel: "iteratie",
            ylabel: "kost",
            height: 220,
            series: [{ pts: cost, label: "kost (10.13)" }],
          },
        )}<p style="margin:6px 0 0;font-size:14px">Na ${sn.it} iteraties is de kost ${sn.C.toExponential(2)}. ${ok} van de ${X.length} punten liggen aan de juiste kant.</p></div></div>`;
      };
      let st = null;
      const build = () => {
        host.innerHTML = "";
        const n = run(cur).snaps.length;
        st = ui.stepper(host, n, show, {
          label: "iteratie",
          fmt: (i) => run(cur).snaps[i].it,
          speed: 120,
          start: n - 1,
        });
      };
      ui.select(
        ctl,
        "situatie",
        Object.entries(CASES).map(([v, o]) => ({ v, t: o.t })),
        (v) => {
          cur = v;
          build();
        },
      );
      build();
    }
    add(
      root,
      tex`<div class="prose"><h2>Waarom trainen moeilijk is</h2>
<p>Moderne netwerken hebben miljoenen tot miljarden parameters. Zelfs met 23 is het probleem al moeilijk. De kost is niet convex, je kan niet exhaustief zoeken in 23 dimensies, en je bent nooit zeker van het globale minimum.</p>
<p>De derde situatie in de speler toont dat. De methode belandt in een lokaal minimum met een kost rond \(8\cdot10^{-2}\) en één fout punt. Ook <span class="mono">lsqnonlin</span> vindt volgens de cursus niet altijd een aanvaardbare oplossing. Hoofdstuk 11 behandelt zulke optimalisatiemethodes, en ook backpropagation, waarmee je de gradiënt efficiënt berekent.</p></div>`,
    );
    ui.quiz(root, {
      q: "Je traint hetzelfde netwerk twee keer op dezelfde data, met andere beginwaarden. Je krijgt een andere eindkost. Hoe kan dat?",
      opts: [
        "Door afrondingsfouten.",
        "De kost is niet-convex, dus vanuit een andere start kom je in een ander lokaal minimum.",
        "Omdat de factor \\(\\tfrac1N\\) de kost verandert.",
      ],
      correct: 1,
      why: "Bij een lineair kleinste-kwadratenprobleem is er één minimum. Hier is de kost een niet-convexe functie van 23 veranderlijken. Een iteratieve methode vindt een lokaal minimum dat afhangt van de start.",
    });
  },
});
