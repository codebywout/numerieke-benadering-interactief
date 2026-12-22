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
      tex`<div class="prose"><h2>Steilste afdaling op de kost</h2>
<p>Trainen betekent de gewichten en biases kiezen die de kostfunctie minimaliseren. Zet ze allemaal in één vector \(c\in\mathbb R^n\). Voor het netwerk van Figuur 10.3 is \(n=23\). De kost (10.14) schrijven we als \(\mathrm{Kost}(c)\), met \(\mathrm{Kost}:\mathbb R^n\to\mathbb R\).</p>
<p>Bij diepe neurale netwerken gebruikt men vooral steilste afdaling en varianten daarop.</p>$$c^{(k+1)}=c^{(k)}-\eta\,\nabla\mathrm{Kost}\big(c^{(k)}\big) \tag{11.22}$$
<p>Hier is \(\eta\) een kleine, vaste stapgrootte, de <b>learning rate</b> of leersnelheid. Er is dus geen lijnzoekmethode. Je itereert tot een stopcriterium of een maximaal aantal iteraties.</p>
<p>De gradiënt bereken je efficiënt met <b>backpropagation</b>. Daarbij doorloop je een gelineariseerde versie van het netwerk achterwaarts, met de kettingregel. De cursus legt dat niet verder uit.</p><h2>Hoe groot mag de learning rate zijn?</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(t)=t^2\) met \(f'(t)=2t\) en start \(t=3\).</p>
<h4>1. Eén stap van (11.22)</h4>$$t\leftarrow t-\eta\cdot2t=(1-2\eta)\,t .$$
<h4>2. Probeer enkele waarden</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>\(\eta\)</th><th>factor</th><th>verloop van \(t\)</th></tr></thead><tbody>
<tr><td>\(\tfrac14\)</td><td>\(\tfrac12\)</td><td>\(3,\ 1.5,\ 0.75,\dots\to0\)</td></tr>
<tr><td>\(1\)</td><td>\(-1\)</td><td>\(3,\ -3,\ 3,\ -3,\dots\)</td></tr>
<tr><td>\(2\)</td><td>\(-3\)</td><td>\(3,\ -9,\ 27,\dots\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> De methode convergeert enkel als \(|1-2\eta|\lt1\), dus als \(0\lt\eta\lt1\). Een te kleine \(\eta\) maakt ze wel traag.</p></div><div class="prose"><h2>Demo, de learning rate kiezen</h2>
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
      tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(\eta=\tfrac12\) ben je in één stap klaar. Daaronder kruip je van één kant naar het minimum, daarboven spring je heen en weer. Vanaf \(\eta=1\) convergeert de methode niet meer. Die grens hangt af van de kromming \(f''=2\). Bij een netwerk ken je die niet, dus moet je \(\eta\) uitproberen.</p><h2>De gradiënt is een gemiddelde</h2>
<p>De kost (10.14) is een som over de trainingspunten. Haar gradiënt is dus ook een som, met één term per trainingspunt. Noteer</p>$$C_{x^{\{i\}}}=\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2 . \tag{11.23}$$
<p>Vertrekkend van (10.14) krijg je dan</p>
$$\nabla\mathrm{Kost}(c)=\frac1N\sum_{i=1}^N\nabla C_{x^{\{i\}}}(c). \tag{11.24}$$</div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>In (10.14) staat een factor \(\tfrac12\), in (11.23) niet. Strikt genomen geldt (11.24) dus met \(\tfrac12C_{x^{\{i\}}}\). Die factor verandert enkel de schaal van de learning rate. De cursus schrijft in (11.24) ook \(\nabla\mathrm{Cost}(p)\) in plaats van \(\nabla\mathrm{Kost}(c)\).</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>De stochastische gradiëntmethode</h2>
<p>De gradiënt (11.24) vraagt in elke iteratie rekenwerk voor alle trainingspunten. De eenvoudigste <b>stochastische gradiëntmethode</b> gebruikt telkens maar één willekeurig punt.</p><ol><li>Kies een willekeurig geheel getal \(i\) uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk \(c\) bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{i\}}}\big(c^{(k)}\big). \tag{11.25}$$</li></ol>
<p>Eén punt vertegenwoordigt telkens de volledige trainingsset. Een stap is minder goed gericht, maar voor dezelfde rekenkost zet je er veel meer.</p>
<p>Zelfs met een kleine \(\eta\) verlaagt (11.25) de totale kost niet gegarandeerd. Daarom spreekt de cursus liever van stochastische gradiënt dan van stochastische steilste afdaling.</p><h2>Een klein voorbeeld met twee punten</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(C_1(c)=\tfrac12(c-1)^2\) en \(C_2(c)=\tfrac12(c-3)^2\), met als kost hun gemiddelde. Start in \(c=0\) met \(\eta=\tfrac12\).</p>
<h4>1. De volledige gradiënt</h4>
<p>De gradiënt is \(\tfrac12\big((c-1)+(c-3)\big)=c-2\), dus het minimum ligt in \(c^*=2\). De afstand tot \(2\) halveert elke stap.</p>
$$0,\ 1,\ 1.5,\ 1.75,\ \dots\to2$$
<h4>2. Om beurt enkel \(C_1\) en enkel \(C_2\)</h4>
$$\begin{aligned}0-\tfrac12(0-1)&=0.5\\ 0.5-\tfrac12(0.5-3)&=1.75\\ 1.75-\tfrac12(1.75-1)&=1.375\\ 1.375-\tfrac12(1.375-3)&=2.1875\end{aligned}$$
<p>Op den duur springt \(c\) tussen \(\tfrac53\) en \(\tfrac73\).</p>
<p><b>Besluit.</b> Met een vaste \(\eta\) blijft de stochastische gradiënt rond het minimum schommelen.</p></div><div class="prose"><h2>Met of zonder teruglegging</h2>
<p>In (11.25) kies je \(i\) <b>met teruglegging</b>. Een gebruikt punt kan in de volgende stap opnieuw gekozen worden.</p>
<p><b>Zonder teruglegging</b> kies je elk van de \(N\) punten één keer, in een willekeurige volgorde. Zulke \(N\) stappen heten een <b>epoch</b>.</p><ol><li>Permuteer de indices \(\{1,2,3,\dots,N\}\) naar een nieuwe volgorde \(\{k_1,k_2,k_3,\dots,k_N\}\).</li>
<li>Voor \(i=1\) tot \(N\) werk je bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.26}$$</li></ol>

<h2>Mini-batches</h2>
<p>Een compromis tussen één punt en alle punten is een klein steekproefgemiddelde, met een vast getal \(m\ll N\).</p><ol><li>Kies \(m\) indices \(k_1,k_2,\dots,k_m\) uniform en willekeurig uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\frac1m\sum_{i=1}^m\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.27}$$</li></ol>
<p>De verzameling \(\{x^{\{k_i\}}\}_{i=1}^m\) heet de <b>mini-batch</b>. Ook dit kan zonder teruglegging. Is \(N=Km\), dan splits je de trainingsset willekeurig in \(K\) mini-batches en doorloop je die na elkaar.</p><h2>Demo, hoe groot maak je de mini-batch?</h2>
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
      tex`<div class="prose"><p><b>Wat je leert.</b> Kleine mini-batches dalen eerst sneller, want ze zetten meer stappen voor hetzelfde rekenwerk. Daarna blijven ze meer schommelen. Te grote mini-batches zetten te weinig stappen. De beste keuze ligt ertussen.</p><h2>Keuzes in de praktijk</h2>
<p>De grootte van de mini-batches en de vorm van randomisatie volgen vaak uit de rekenarchitectuur. Men kan ze, samen met de leersnelheid, ook laten veranderen tijdens het trainen om sneller te convergeren. De beste parameters en hyperparameters vind je meestal door combinaties uit te proberen.</p></div>`,
    );
    ui.quiz(root, {
      q: "Je hebt \\(N=10^6\\) trainingspunten en gebruikt mini-batches van \\(m=100\\) zonder teruglegging. Hoeveel keer werk je \\(c\\) bij in één epoch?",
      opts: ["\\(1\\)", "\\(100\\)", "\\(10^4\\)", "\\(10^6\\)"],
      correct: 2,
      why: "Een epoch doorloopt elk trainingspunt één keer, verdeeld over \\(K=N/m=10^4\\) mini-batches. Elke mini-batch geeft één stap (11.27).",
    });
  },
});
