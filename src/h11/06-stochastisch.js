/* =====================================================================
   Hoofdstuk 11 · stap 6: Optimalisatie bij neurale netwerktraining (§11.5)
   ===================================================================== */

lessons.push({
  id: "h11-stochastisch",
  title: "Optimalisatie bij neurale netwerktraining",
  lead: "Hoe train je een groot neuraal netwerk zonder telkens over alle trainingspunten te rekenen? De kostfunctie is een gemiddelde over de trainingspunten. Daarom kan je haar gradiënt schatten met één punt of met een kleine groep punten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In hoofdstuk 10 zag je dat trainen neerkomt op het minimaliseren van een kostfunctie. Die kost is een gemiddelde over alle trainingspunten. Voor één stap van steilste afdaling heb je dus de gradiënt voor elk trainingspunt nodig. Met miljoenen punten is dat per stap zeer duur.</p>
<p>De stochastische gradiëntmethode kiest een goedkopere weg. Ze kijkt in elke stap naar één willekeurig trainingspunt, of naar een kleine willekeurige groep. Die ene stap is niet zo goed gericht als een stap met de volledige gradiënt. Maar voor dezelfde rekenkost zet je veel meer stappen.</p>

<h2>Steilste afdaling op de kost</h2>
<p>Trainen betekent de gewichten en biases kiezen die de kostfunctie minimaliseren. Die gewichten en biases zijn matrices en vectoren. Voor de optimalisatie is het handig om ze allemaal in één vector \(c\) te zetten. Het netwerk van Figuur 10.3 heeft in totaal 23 gewichten en biases, dus daar is \(c\in\mathbb R^{23}\). In het algemeen is \(c\in\mathbb R^n\). We schrijven de kost (10.14) als \(\mathrm{Kost}(c)\), om de afhankelijkheid van de parameters te benadrukken. Dus \(\mathrm{Kost}:\mathbb R^n\to\mathbb R\). In deze les speelt die kost de rol van \(f(x)\) uit de vorige lessen.</p>
<p>In de context van diepe neurale netwerken gebruikt men vooral de methode van de steilste afdaling en varianten daarop.</p>
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla\mathrm{Kost}\big(c^{(k)}\big) \tag{11.22}$$
<p>Hier is \(\eta\) een kleine, vaste stapgrootte. In deze context heet die de <b>learning rate</b> of leersnelheid. Er is dus geen lijnzoekmethode. Je kiest een beginvector en itereert met (11.22) tot een stopcriterium bereikt is, of tot een maximaal aantal iteraties.</p>
<p>Een belangrijk onderdeel van het trainen is het berekenen van de gradiënt. Dat kan efficiënt met een methode die <b>backpropagation</b> heet. Daarbij doorloop je een gelineariseerde versie van het netwerk achterwaarts. Dat komt neer op een systematisch gebruik van de kettingregel. De cursus legt dat niet verder uit.</p>

<h2>Hoe groot mag de learning rate zijn?</h2>
<p>Een klein voorbeeld toont wat er op het spel staat. Neem \(f(t)=t^2\), dus \(f'(t)=2t\), en start in \(t=3\). Een stap van (11.22) is</p>
$$t\leftarrow t-\eta\cdot2t=(1-2\eta)\,t .$$
<p>Met \(\eta=\tfrac14\) halveert \(t\) elke stap, en gaat \(t\) naar het minimum \(0\). Met \(\eta=1\) is de factor \(-1\). Dan spring je eindeloos tussen \(3\) en \(-3\). Met \(\eta=2\) is de factor \(-3\), en loopt \(t\) weg. Hier convergeert de methode enkel als \(|1-2\eta|\lt1\), dus als \(0\lt\eta\lt1\). Een te grote learning rate werkt dus niet, en een te kleine maakt de methode traag.</p>

<h2>Demo, de learning rate kiezen</h2>
<p><b>De vraag.</b> Neem opnieuw \(f(t)=t^2\) met start \(t=3\). Zoek de learning rate \(\eta\) waarbij (11.22) in één stap in het minimum zit, en de kleinste \(\eta\) waarbij de methode niet meer convergeert.</p>
<p><b>Wat je ziet.</b> De parabool met de eerste acht iteraties \(t^{(k)}\). Vroege punten zijn licht, latere donkerder, en de pijlen tonen de sprongen. Elke stap vermenigvuldigt \(t\) met de factor \(1-2\eta\).</p>
<p><b>Probeer dit.</b> Begin bij \(\eta=0.1\) en maak \(\eta\) stap voor stap groter. Kijk wanneer de punten heen en weer springen en wanneer ze weglopen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const draw = (eta) => {
        const q = 1 - 2 * eta,
          ts = [3];
        for (let k = 0; k < 8; k++) ts.push(ts[k] * q);
        const series = [{ pts: linspace(-4.2, 4.2, 141).map((t) => [t, t * t]), color: "var(--muted)", width: 1.6, label: "f(t) = t²" }];
        ts.slice(1).forEach((t, k) => {
          const a = ts[k];
          if (Math.abs(t) <= 4.2 && Math.abs(a) <= 4.2) series.push({ pts: [[a, a * a], [t, t * t]], color: `color-mix(in srgb, var(--accent) ${30 + 8 * k}%, transparent)`, width: 1.6 });
        });
        series.push({ pts: ts.filter((t) => Math.abs(t) <= 4.2).map((t) => [t, t * t]), color: "var(--accent)", marker: true, r: 4, noLine: true, label: "iteraties" });
        series.push({ pts: [[3, 9]], color: "var(--warm)", marker: true, r: 6, noLine: true, label: "start t = 3" });
        const one = Math.abs(eta - 0.5) < 1e-9,
          edge = Math.abs(eta - 1) < 1e-9;
        const note = one
          ? "Gevonden. Bij η = 1/2 is de factor 1 − 2η = 0. De eerste stap landt in t = 0, het minimum."
          : edge
            ? "Gevonden. Bij η = 1 is de factor −1. Je springt eindeloos tussen 3 en −3 en convergeert niet. Elke grotere η loopt weg."
            : Math.abs(q) < 1
              ? `De factor is 1 − 2η = ${nl(q, 2)}. ${q > 0 ? "De punten naderen 0 van één kant." : "De punten springen heen en weer, maar komen dichter bij 0."} Na 8 stappen is t = ${nl(ts[8], 4)}.`
              : `De factor is ${nl(q, 2)}, in absolute waarde groter dan 1. De punten lopen weg van het minimum.`;
        out.innerHTML = ui.plot({ x: [-4.2, 4.2], y: [0, 18], xlabel: "t", ylabel: "f(t)", width: 460, height: 260, aria: "iteraties op de parabool", series }) + noteP(note, one || edge);
      };
      const sl = ui.slider(c, { label: "η", min: 0.05, max: 1.2, step: 0.05, value: 0.1, fmt: (v) => nl(v, 2) }, draw);
      answerBtn(c, "toon het antwoord", () => setSlider(sl, 0.5));
      draw(0.1);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(\eta=\tfrac12\) ben je in één stap klaar. Voor \(0\lt\eta\lt\tfrac12\) kruip je van één kant naar het minimum, voor \(\tfrac12\lt\eta\lt1\) spring je heen en weer maar kom je er toch. Vanaf \(\eta=1\) convergeert de methode niet meer. Hier hangt die grens af van de kromming \(f''=2\) van de functie. Bij een netwerk ken je die niet, en daarom moet je de learning rate uitproberen.</p>

<h2>De gradiënt is een gemiddelde</h2>
<p>De kost (10.14) is een som over de trainingspunten. De gradiënt van de kost is dus ook een som van gradiënten per trainingspunt. Noteer</p>
$$C_{x^{\{i\}}}=\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2 . \tag{11.23}$$
<p>Vertrekkend van (10.14) krijg je dan</p>
$$\nabla\mathrm{Kost}(c)=\frac1N\sum_{i=1}^N\nabla C_{x^{\{i\}}}(c). \tag{11.24}$$</div>`,
    );
    add(
      root,
      B(
        "letop",
        ": de factor ½",
        tex`<p>In (10.14) staat elke term met een factor \(\tfrac12\), in (11.23) niet. Strikt genomen geldt (11.24) dus met \(\tfrac12C_{x^{\{i\}}}\) in plaats van \(C_{x^{\{i\}}}\). Die constante factor verandert de richting van de gradiënt niet. Ze schaalt enkel de learning rate. De cursus schrijft in (11.24) ook \(\nabla\mathrm{Cost}(p)\) in plaats van \(\nabla\mathrm{Kost}(c)\).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>De stochastische gradiëntmethode</h2>
<p>Met veel parameters en veel trainingspunten vraagt de gradiënt (11.24) in elke iteratie van (11.22) zeer veel rekenwerk. Een veel goedkoper alternatief vervangt het gemiddelde over alle trainingspunten door de gradiënt in één willekeurig gekozen trainingspunt. Dat is de eenvoudigste vorm van de <b>stochastische gradiëntmethode</b>. Eén stap gaat als volgt.</p>
<ol><li>Kies een willekeurig geheel getal \(i\) uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk \(c\) bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{i\}}}\big(c^{(k)}\big). \tag{11.25}$$</li></ol>
<p>In elke stap vertegenwoordigt één willekeurig trainingspunt de volledige trainingsset. Naarmate de iteratie vordert, komt de methode meer trainingspunten tegen. De hoop is dat de lagere kost per iteratie uiteindelijk de moeite waard is.</p>
<p>Zelfs met een kleine leersnelheid \(\eta\) verlaagt (11.25) de totale kostfunctie niet gegarandeerd. Je gebruikt één punt in plaats van het gemiddelde, en dat brengt toeval in het proces. Daarom spreekt de cursus liever van stochastische gradiënt, al zegt men vaak stochastische methode van de steilste afdaling.</p>

<h2>Een klein voorbeeld met twee punten</h2>
<p>Neem een kost met twee termen, \(C_1(c)=\tfrac12(c-1)^2\) en \(C_2(c)=\tfrac12(c-3)^2\), en als kost hun gemiddelde. De volledige gradiënt is \(\tfrac12\big((c-1)+(c-3)\big)=c-2\). Het minimum ligt dus in \(c^*=2\). Start in \(c=0\) met \(\eta=\tfrac12\).</p>
<p>Met de volledige gradiënt wordt \(c\) achtereenvolgens \(1\), \(1.5\), \(1.75\), enzovoort. De afstand tot \(2\) halveert elke stap.</p>
<p>Gebruik je om beurt enkel \(C_1\) en enkel \(C_2\), dan wordt \(c\) achtereenvolgens</p>
$$\begin{aligned}0-\tfrac12(0-1)&=0.5,\\ 0.5-\tfrac12(0.5-3)&=1.75,\\ 1.75-\tfrac12(1.75-1)&=1.375,\\ 1.375-\tfrac12(1.375-3)&=2.1875,\ \dots\end{aligned}$$
<p>De rij blijft schommelen. Na een stap met \(C_1\) geldt \(c_a=\tfrac12(c_b+1)\), na een stap met \(C_2\) geldt \(c_b=\tfrac12(c_a+3)\). Lost je dat op, dan vind je \(c_a=\tfrac53\) en \(c_b=\tfrac73\). Met een vaste \(\eta\) blijft de methode dus rond het minimum heen en weer springen. Ze komt niet exact in \(2\) uit.</p>

<h2>Met of zonder teruglegging</h2>
<p>De versie (11.25) is de eenvoudigste van een breed scala aan varianten. De index \(i\) in (11.25) wordt gekozen met een steekproef <b>met teruglegging</b>. Na gebruik gaat een trainingspunt terug in de trainingsset, en het is even waarschijnlijk als elk ander punt om in de volgende stap gekozen te worden.</p>
<p>Je kan ook <b>zonder teruglegging</b> werken. Dan kies je elk van de \(N\) trainingspunten om beurt, in een willekeurige volgorde. \(N\) zulke stappen heten een <b>epoch</b>. Een epoch gaat als volgt.</p>
<ol><li>Permuteer de indices \(\{1,2,3,\dots,N\}\) naar een nieuwe volgorde \(\{k_1,k_2,k_3,\dots,k_N\}\).</li>
<li>Voor \(i=1\) tot \(N\) werk je bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.26}$$</li></ol>

<h2>Mini-batches</h2>
<p>De stochastische gradiëntmethode benadert het gemiddelde (11.24) met één enkel punt. Een natuurlijk compromis is een klein steekproefgemiddelde. Neem een vast getal \(m\ll N\). Dan zet je stappen van de volgende vorm.</p>
<ol><li>Kies \(m\) indices \(k_1,k_2,\dots,k_m\) uniform en willekeurig uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\frac1m\sum_{i=1}^m\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.27}$$</li></ol>
<p>De verzameling \(\{x^{\{k_i\}}\}_{i=1}^m\) heet de <b>mini-batch</b>. Ook hier bestaat een versie zonder teruglegging. Stel dat \(N=Km\) voor een natuurlijk getal \(K\). Dan splits je de trainingsset willekeurig in \(K\) verschillende mini-batches, en doorloop je die na elkaar.</p>
<h2>Demo, hoe groot maak je de mini-batch?</h2>
<p><b>De vraag.</b> We fitten een rechte \(c_0+c_1x\) aan \(N=40\) punten, met als kost de gemiddelde kwadratische afwijking en \(\eta=0.1\). Elke methode krijgt 15 epochs, dus 15 keer elk punt één keer. Zoek de kleinste mini-batchgrootte \(m\) waarbij de kost na 15 epochs minder dan \(10^{-3}\) boven het minimum ligt.</p>
<p><b>Wat je ziet.</b> Links het pad van \((c_0,c_1)\) over de hoogtelijnen van de kost, vanuit \((-1.5,-1)\) (oranje) naar het minimum (groen). Rechts de kost min de minimale kost na elke stap, met de epochs op de horizontale as. Grijs is de volledige gradiënt, die per epoch één stap zet. Blauw is jouw mini-batch, zonder teruglegging. Met \(m=1\) is dat de stochastische gradiënt, met \(m=40\) de volledige gradiënt.</p>
<p><b>Probeer dit.</b> Begin bij \(m=1\) en maak \(m\) groter. Let op hoe snel de blauwe curve eerst daalt en hoeveel ze daarna schommelt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const N = 40,
        r0 = rng(21),
        xd = Array.from({ length: N }, () => 2 * r0() - 1),
        yd = xd.map((x) => 0.5 + 1.5 * x + 0.3 * gauss(r0));
      const cost = (c) => xd.reduce((q, x, i) => q + (yd[i] - c[0] - c[1] * x) ** 2, 0) / N;
      const grad = (c, idx) => {
        let g0 = 0,
          g1 = 0;
        idx.forEach((i) => {
          const e = c[0] + c[1] * xd[i] - yd[i];
          g0 += 2 * e;
          g1 += 2 * e * xd[i];
        });
        return [g0 / idx.length, g1 / idx.length];
      };
      const sx = xd.reduce((a, b) => a + b, 0) / N,
        sy = yd.reduce((a, b) => a + b, 0) / N,
        sxx = xd.reduce((a, x) => a + (x - sx) ** 2, 0),
        sxy = xd.reduce((a, x, i) => a + (x - sx) * (yd[i] - sy), 0);
      const opt = [sy - (sxy / sxx) * sx, sxy / sxx],
        fopt = cost(opt);
      const E = 15,
        eta = 0.1,
        all = [...Array(N).keys()],
        MS = [1, 2, 4, 5, 8, 10, 20, 40];
      const run = (bs, seed) => {
        const r = rng(seed);
        let c = [-1.5, -1];
        const path = [c.slice()],
          curve = [[0, cost(c) - fopt]];
        for (let e = 1; e <= E; e++) {
          const perm = all.slice();
          for (let i = N - 1; i > 0; i--) {
            const j = Math.floor(r() * (i + 1));
            [perm[i], perm[j]] = [perm[j], perm[i]];
          }
          for (let s = 0; s < N; s += bs) {
            const g = grad(c, perm.slice(s, s + bs));
            c = [c[0] - eta * g[0], c[1] - eta * g[1]];
            path.push(c.slice());
            curve.push([e - 1 + (s + bs) / N, Math.max(cost(c) - fopt, 1e-8)]);
          }
        }
        return { path, curve, end: cost(c) - fopt };
      };
      const runs = MS.map((m, i) => run(m, 5 + i));
      const ans = MS.findIndex((m, i) => runs[i].end < 1e-3);
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const draw = (i) => {
        const R = runs[i],
          m = MS[i],
          hit = i === ans;
        const note = hit
          ? `Gevonden. Met m = ${m} zet je ${N / m} stappen per epoch, en na 15 epochs ligt de kost ${R.end.toExponential(1)} boven het minimum. Met kleinere m blijf je te veel schommelen.`
          : R.end < 1e-3
            ? `Met m = ${m} lukt het, de kost ligt nog ${R.end.toExponential(1)} boven het minimum. Maar het kan met een kleinere mini-batch.`
            : `Met m = ${m} zet je ${N / m} ${m === 40 ? "stap" : "stappen"} per epoch. Na 15 epochs ligt de kost nog ${R.end.toExponential(1)} boven het minimum. ${m < MS[ans] ? "Het pad blijft schommelen. Maak m groter." : "Te weinig stappen. Maak m kleiner."}`;
        out.innerHTML =
          `<div class="split"><div>${contourSVG({
            f: (a, b) => cost([a, b]),
            x: [-2, 1.6],
            yc: 0.25,
            levels: levelsFor(fopt, cost([-1.5, -1]) * 1.2, 10),
            paths: [{ pts: R.path, color: "var(--accent)", width: 1.3, marker: R.path.length < 80 }],
            points: [{ at: [-1.5, -1], color: "var(--warm)" }, { at: opt, color: "var(--ok)", r: 4 }],
            xl: "c₀",
            yl: "c₁",
            aria: "pad van de parameters",
          })}</div><div>${ui.plot({
            x: [0, E],
            y: [1e-5, 10],
            ylog: true,
            xticks: [0, 5, 10, 15],
            xlabel: "epoch",
            ylabel: "kost − minimale kost",
            width: 400,
            height: 250,
            series: [
              { pts: runs[MS.length - 1].curve, color: "var(--muted)", width: 1.8, marker: true, r: 2.5, label: "volledige gradiënt" },
              { pts: R.curve, color: "var(--accent)", width: 1.4, label: `mini-batch m = ${m}` },
              { pts: [[0, 1e-3], [E, 1e-3]], color: "var(--ok)", dash: "4 3", width: 1.2, label: "10⁻³" },
            ],
          })}</div></div>` + noteP(note, hit);
      };
      const sl = ui.slider(c, { label: "mini-batch m", min: 0, max: MS.length - 1, step: 1, value: 0, fmt: (v) => MS[v] }, draw);
      answerBtn(c, "toon het antwoord", () => setSlider(sl, ans));
      draw(0);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> In de eerste epochs daalt de kost bij kleine mini-batches veel sneller, omdat ze veel meer stappen zetten voor hetzelfde rekenwerk. Daarna blijft de stochastische gradiënt met \(m=1\) schommelen rond het minimum, net zoals in het voorbeeld met twee punten. Een gemiddelde over meer punten is minder toevallig, dus grotere mini-batches schommelen minder. Maar met te grote mini-batches zet je te weinig stappen en kom je niet ver. De volledige gradiënt zet in 15 epochs maar 15 stappen. De beste keuze ligt ertussen. Dat is het compromis van de mini-batches.</p>

<h2>Keuzes in de praktijk</h2>
<p>De keuzes binnen de stochastische gradiëntmethode, zoals de grootte van de mini-batches en de vorm van randomisatie, volgen vaak uit de eisen van de rekenarchitectuur. De methode wordt meestal toegepast op grootschalige berekeningen. Men kan die keuzes, samen met bijvoorbeeld de leersnelheid, ook laten veranderen tijdens het trainen, om de convergentie te versnellen. Zo past het algoritme zich aan de dataset en het trainingsproces aan. De beste parameters en hyperparameters vind je meestal door verschillende combinaties uit te proberen.</p></div>`,
    );
    ui.quiz(root, {
      q: "Je hebt \\(N=10^6\\) trainingspunten en gebruikt mini-batches van \\(m=100\\) zonder teruglegging. Hoeveel keer werk je \\(c\\) bij in één epoch?",
      opts: ["\\(1\\)", "\\(100\\)", "\\(10^4\\)", "\\(10^6\\)"],
      correct: 2,
      why: "Een epoch doorloopt elk trainingspunt één keer, verdeeld over \\(K=N/m=10^4\\) mini-batches. Elke mini-batch geeft één stap (11.27).",
    });
  },
});
