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
<p>De figuur vergelijkt de drie aanpakken op een eenvoudig probleem. We fitten een rechte \(c_0+c_1x\) aan \(N=40\) punten, met als kost de gemiddelde kwadratische afwijking. Elke methode krijgt evenveel epochs. In één epoch zet de volledige gradiënt één stap, de stochastische gradiënt 40 stappen en de mini-batches met \(m=4\) tien stappen, telkens zonder teruglegging.</p>
<figure class="fig-plot" id="h11-sgd-fig"></figure>
<p>In de eerste epochs daalt de kost bij de stochastische methodes veel sneller, omdat ze veel meer stappen zetten. Daarna blijft de stochastische gradiënt schommelen, net zoals in het voorbeeld met twee punten. De mini-batches schommelen minder, omdat het gemiddelde over vier punten minder toevallig is.</p>

<h2>Keuzes in de praktijk</h2>
<p>De keuzes binnen de stochastische gradiëntmethode, zoals de grootte van de mini-batches en de vorm van randomisatie, volgen vaak uit de eisen van de rekenarchitectuur. De methode wordt meestal toegepast op grootschalige berekeningen. Men kan die keuzes, samen met bijvoorbeeld de leersnelheid, ook laten veranderen tijdens het trainen, om de convergentie te versnellen. Zo past het algoritme zich aan de dataset en het trainingsproces aan. De beste parameters en hyperparameters vind je meestal door verschillende combinaties uit te proberen.</p></div>`,
    );
    /* figuur: volle gradiënt, stochastische gradiënt en mini-batches op een lineaire regressie */
    {
      const N = 40,
        r0 = rng(21),
        xd = Array.from({ length: N }, () => 2 * r0() - 1),
        yd = xd.map((x) => 0.5 + 1.5 * x + 0.3 * gauss(r0));
      const cost = (c) =>
        xd.reduce((q, x, i) => q + (yd[i] - c[0] - c[1] * x) ** 2, 0) / N;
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
        all = [...Array(N).keys()];
      const run = (bs, seed) => {
        const r = rng(seed);
        let c = [-1.5, -1];
        const curve = [[0, cost(c) - fopt]];
        for (let e = 1; e <= E; e++) {
          if (bs === N) c = c.map((v, j) => v - eta * grad(c, all)[j]);
          else {
            const perm = all.slice();
            for (let i = N - 1; i > 0; i--) {
              const j = Math.floor(r() * (i + 1));
              [perm[i], perm[j]] = [perm[j], perm[i]];
            }
            for (let s = 0; s < N; s += bs) {
              const g = grad(c, perm.slice(s, s + bs));
              c = [c[0] - eta * g[0], c[1] - eta * g[1]];
            }
          }
          curve.push([e, Math.max(cost(c) - fopt, 1e-8)]);
        }
        return curve;
      };
      root.querySelector("#h11-sgd-fig").innerHTML =
        ui.plot({
          x: [0, E],
          y: [1e-5, 10],
          ylog: true,
          xlabel: "epoch",
          ylabel: "kost − minimale kost",
          height: 230,
          series: [
            {
              pts: run(N, 1),
              color: "var(--ink)",
              marker: true,
              r: 2.5,
              label: "volledige gradiënt",
            },
            {
              pts: run(1, 5),
              color: "var(--hot)",
              marker: true,
              r: 2.5,
              label: "stochastisch, één punt",
            },
            {
              pts: run(4, 9),
              color: "var(--accent)",
              marker: true,
              r: 2.5,
              label: "mini-batches, m = 4",
            },
          ],
        }) +
        tex`<figcaption>Kost min de minimale kost, na elke epoch, met \(\eta=0.1\). De volledige gradiënt daalt gestaag maar traag per epoch. De stochastische methodes dalen eerst snel en blijven daarna schommelen.</figcaption>`;
    }
    ui.quiz(root, {
      q: "Je hebt \\(N=10^6\\) trainingspunten en gebruikt mini-batches van \\(m=100\\) zonder teruglegging. Hoeveel keer werk je \\(c\\) bij in één epoch?",
      opts: ["\\(1\\)", "\\(100\\)", "\\(10^4\\)", "\\(10^6\\)"],
      correct: 2,
      why: "Een epoch doorloopt elk trainingspunt één keer, verdeeld over \\(K=N/m=10^4\\) mini-batches. Elke mini-batch geeft één stap (11.27).",
    });
  },
});
