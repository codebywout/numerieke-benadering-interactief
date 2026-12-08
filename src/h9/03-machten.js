/* =====================================================================
   Hoofdstuk 9 · stap 3: Methode van de machten (§9.1.1)
   ===================================================================== */

/* iteraties van Voorbeeld 9.1, genormaliseerd op eerste component 1 */
const VB91 = (() => {
  let x = [1, 1, 1];
  const rows = [];
  for (let k = 0; k <= 14; k++) {
    const p = LA.matvec(A91, x);
    rows.push({ k, x: x.slice(), mu: p[0] });
    x = p.map((v) => v / p[0]);
  }
  return rows;
})();

lessons.push({
  id: "h9-machten",
  title: "Methode van de machten",
  lead: "Hoe vind je de grootste eigenwaarde van een matrix met enkel matrix-vectorproducten? Vermenigvuldig een vector telkens opnieuw met \\(A\\). Zijn richting draait naar de dominante eigenvector.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Vermenigvuldig een vector keer op keer met \(A\). Elke eigenvector in die vector wordt telkens met zijn eigenwaarde vermenigvuldigd. De eigenvector met de grootste eigenwaarde groeit het snelst, en na veel stappen overheerst hij. Normaliseer de vector na elke stap, zodat hij niet ontploft. Zo draait de vector naar de dominante eigenvector. Hoe snel dat gaat, hangt af van de verhouding van de twee grootste eigenwaarden.</p>
<h2>De iteratie</h2>
<p>Neem een matrix \(A\in\mathbb C^{m\times m}\), een startvector \(x^{(0)}\in\mathbb C^m\) en een norm \(\|\cdot\|\). De methode van de machten herhaalt twee stappen.</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{\|p^{(k)}\|},\qquad k=1,2,3,\dots \tag{9.4}$$
<p>De tweede stap is enkel een normalisatie. Ze verandert de lengte van de vector, maar niet zijn richting. Als \(|\lambda_1|\gt|\lambda_2|\), convergeert \(x^{(k)}\) onder milde voorwaarden naar de eigenvector \(x_1\) bij de dominante eigenwaarde \(\lambda_1\).</p>
<h2>Waarom het werkt</h2>
<p>De \(m\) eigenvectoren van \(A\) vormen een basis. Schrijf de startvector daarin, met \(c_1\neq0\).</p>
$$x^{(0)}=\sum_{i=1}^m c_ix_i$$
<p>Op een constante na berekent de \(k\)-de stap de vector \(A^kx^{(0)}=\sum_{i=1}^m c_i\lambda_i^kx_i\). Deel die door \(c_1\lambda_1^k\).</p>
$$\frac{1}{c_1\lambda_1^k}A^kx^{(0)}=x_1+\sum_{i=2}^m\frac{c_i}{c_1}\Big(\frac{\lambda_i}{\lambda_1}\Big)^kx_i$$
<p>Voor \(i\ge2\) is \(|\lambda_i/\lambda_1|\lt1\), dus alle termen behalve de eerste gaan naar nul als \(k\to\infty\). De convergentie is lineair. In het generieke geval is de convergentiefactor \(|\lambda_2|/|\lambda_1|\), de verhouding van de moduli van de tweede grootste en de grootste eigenwaarde.</p>
<h2>De eigenwaarde schatten</h2>
<p>Een schatting van de eigenwaarde krijg je met het <b>Rayleigh-quotiënt</b> van \(x^{(k)}\).</p>
$$r(x)=\frac{x^*Ax}{x^*x}$$
<p>Is \(x\) een eigenvector met eigenwaarde \(\lambda\), dan is \(x^*Ax=\lambda\,x^*x\) en dus \(r(x)=\lambda\).</p>
<h2>De voorwaarde \(c_1\neq0\)</h2>
<p>Voor een willekeurig gekozen startvector is \(c_1\neq0\) voldaan met waarschijnlijkheid 1. Dat betekent niet dat er geen startvectoren bestaan waarvoor ze niet voldaan is. Is toch \(c_1=0\), dan ontstaat er vaak alsnog een component volgens \(x_1\) door afrondingsfouten.</p>
<h2>Een klein voorbeeld</h2>
<p>Neem de matrix hieronder en de startvector \(x^{(0)}=[1\ \ 0]^T\). De eigenwaarden zijn \(\lambda_1=3\) en \(\lambda_2=1\), met \(x_1=\tfrac1{\sqrt2}[1\ \ 1]^T\). We normaliseren in de 2-norm.</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad p^{(1)}=Ax^{(0)}=\begin{bmatrix}2\\1\end{bmatrix},\qquad x^{(1)}=\frac1{\sqrt5}\begin{bmatrix}2\\1\end{bmatrix}$$
<p>Het Rayleigh-quotiënt is \(r(x^{(1)})=\tfrac15(2\cdot5+1\cdot4)=2.8\). Zo verder vind je de tabel hieronder. De vector nadert \([0.7071\ \ 0.7071]^T\), met convergentiefactor \(\tfrac13\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(x^{(k)}\)</th><th>\(r(x^{(k)})\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>[0.894427, 0.447214]</td><td>2.800000</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>[0.780869, 0.624695]</td><td>2.975610</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>[0.732793, 0.680451]</td><td>2.997260</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>[0.715782, 0.698324]</td><td>2.999695</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>[0.710011, 0.704191]</td><td>2.999966</td></tr></tbody></table></div>
<h2>Voorbeeld 9.1</h2>
<p>We nemen de matrix hieronder en de startvector \(x^{(0)}=[1\ 1\ 1]^T\).</p>
$$A=\begin{bmatrix}1.0&0.5&2.0\\2.0&0.0&3.0\\-1.0&2.0&4.0\end{bmatrix}$$
<p>We passen de normalisatie aan, zodat de eerste component van \(x^{(k)}\) telkens 1 wordt. Je deelt \(p^{(k)}\) dus door zijn eerste component. De richting verandert daardoor niet. Is \(x^{(k-1)}\) bijna een eigenvector, dan is \(p^{(k)}=Ax^{(k-1)}\approx\lambda_1x^{(k-1)}\). De eerste component van \(p^{(k)}\) is dan een schatting van \(\lambda_1\).</p>
<p>Bij de eerste stap is elke component van \(Ax^{(0)}\) de som van een rij van \(A\).</p>
$$p^{(1)}=\begin{bmatrix}3.5\\5\\5\end{bmatrix},\qquad x^{(1)}=\frac1{3.5}\,p^{(1)}=\begin{bmatrix}1\\1.428571429\\1.428571429\end{bmatrix}$$
<p>De schatting is dus \(3.5\). De tabel toont de volgende stappen. Op rij \(i\) staat \(x^{(i)}\), en daarnaast de eigenwaarde die je eruit berekent, de eerste component van \(Ax^{(i-1)}\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(i\)</th><th>\(x_1^{(i)}\)</th><th>\(x_2^{(i)}\)</th><th>\(x_3^{(i)}\)</th><th>berekende eigenwaarde</th></tr></thead><tbody>
${VB91.map((r) => `<tr><td style="text-align:left;font-family:inherit">${r.k}</td><td>1.0</td><td>${r.x[1].toFixed(9)}</td><td>${r.x[2].toFixed(9)}</td><td>${r.k ? VB91[r.k - 1].mu.toFixed(9) : ""}</td></tr>`).join("")}
</tbody></table></div>
<p>De eigenwaarden van de matrix zijn \(\lambda_1=5.060943046\), \(\lambda_2=-0.862636908\) en \(\lambda_3=0.801693862\). De convergentie naar \(\lambda_1\) is lineair, met factor \(|\lambda_2/\lambda_1|=0.17\). Per stap win je dus ongeveer \(0.77\) juiste decimalen. De figuur toont de fout op de schatting op een logaritmische schaal.</p>
<figure class="fig-plot">${ui.plot({
        x: [1, 14],
        y: [1e-10, 10],
        ylog: true,
        xlabel: "i",
        ylabel: "fout op λ₁",
        height: 200,
        series: [
          {
            pts: VB91.slice(0, 13).map((r) => [
              r.k + 1,
              Math.max(Math.abs(r.mu - L91[0]), 1e-16),
            ]),
            marker: true,
            label: "fout",
          },
          {
            pts: [1, 14].map((k) => [k, 1.56 * 0.17 ** (k - 1)]),
            color: "var(--muted)",
            dash: "5 4",
            label: "0.17ⁱ",
          },
        ],
      })}<figcaption>De fout op de geschatte eigenwaarde daalt ongeveer als \(0.17^i\).</figcaption></figure></div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>In de cursustabel staat op rij 10 een tikfout. Daar moet \(x_2^{(10)}=1.392444297\) staan in plaats van \(1.392444307\).</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, hoe snel convergeert de methode van de machten?</h2>
<p><b>De vraag.</b> Neem \(A=\operatorname{diag}(1,\ r,\ r/2)\) met \(0\lt r\lt1\), en start met \(x^{(0)}=[1\ \ 1\ \ 1]^T\). De convergentiefactor is \(|\lambda_2/\lambda_1|=r\). Hoe klein moet \(r\) zijn opdat de richting na 20 stappen tot op \(10^{-6}\) klopt?</p>
<p><b>Wat je ziet.</b> De fout op de richting van \(x^{(i)}\) per stap, op een logaritmische as. De stippellijn is \(r^i\). De horizontale lijn is de doelfout \(10^{-6}\), de verticale lijn stap 20.</p>
<p><b>Probeer dit.</b> Verlaag \(r\) tot de curve de doellijn haalt vóór stap 20. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const run = (r) => {
        const lam = [1, r, r / 2], err = [];
        let x = [1, 1, 1], hit = null;
        for (let i = 0; i <= 40; i++) {
          const n = Math.hypot(...x), e = Math.hypot(x[1], x[2]) / Math.abs(x[0]);
          err.push([i, Math.max(e, 1e-16)]);
          if (hit === null && e < 1e-6) hit = i;
          x = x.map((v, k) => (lam[k] * v) / n);
        }
        return { err, hit };
      };
      const draw = (r) => {
        const { err, hit } = run(r), ok = hit !== null && hit <= 20 && (run(Math.round((r + 0.05) * 100) / 100).hit ?? 99) > 20;
        out.innerHTML =
          ui.plot({
            x: [0, 40], y: [1e-12, 10], ylog: true, xlabel: "stap i", ylabel: "fout op de richting", height: 230, aria: "fout per stap",
            series: [
              { pts: err, color: "var(--accent)", marker: true, r: 2.5, label: "fout" },
              { pts: err.map(([i]) => [i, Math.max(r ** i, 1e-16)]), color: "var(--muted)", dash: "5 4", label: "rⁱ" },
              { pts: [[0, 1e-6], [40, 1e-6]], color: "var(--hot)", dash: "2 4", label: "10⁻⁶" },
              { pts: [[20, 1e-12], [20, 10]], color: "var(--muted)", dash: "2 4" },
            ],
          }) +
          DEMO.note(
            ok
              ? `Gevonden. Met r = ${r.toFixed(2)} klopt de richting na ${hit} stappen tot op 10⁻⁶. Met r = ${(r + 0.05).toFixed(2)} lukt het niet meer in 20 stappen.`
              : hit === null
                ? `Met r = ${r.toFixed(2)} is de fout na 40 stappen nog ${err[40][1].toExponential(1).replace("-", "−")}.`
                : `Met r = ${r.toFixed(2)} haal je 10⁻⁶ na ${hit} stappen.${hit <= 20 ? " Dat lukt, maar ook een grotere r volstaat." : ""}`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "r = |λ₂/λ₁|", min: 0.1, max: 0.95, step: 0.05, value: 0.8, fmt: (v) => v.toFixed(2) }, draw);
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, 0.5));
      draw(0.8);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Je hebt \(r\le0.5\) nodig, want \(0.5^{20}\approx9.5\cdot10^{-7}\). Elke stap vermenigvuldigt de fout met ongeveer \(r\), dus per stap win je \(-\log_{10}r\) cijfers. Bij \(r=0.9\) is dat maar \(0.046\) cijfer per stap, en dan heb je ongeveer 130 stappen nodig. Enkel de verhouding van de twee grootste eigenwaarden telt. De derde eigenwaarde \(r/2\) verdwijnt veel sneller en speelt na een paar stappen geen rol meer.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een matrix heeft eigenwaarden \\(10\\), \\(-9.5\\) en \\(1\\). Hoe snel convergeert de methode van de machten?",
      opts: [
        "Snel, want \\(10\\) is veel groter dan \\(1\\)",
        "Traag, met factor \\(0.95\\) per stap",
        "Niet, want er is een negatieve eigenwaarde",
      ],
      correct: 1,
      why: "Enkel de verhouding van de twee grootste moduli telt, en \\(|-9.5|/|10|=0.95\\).",
    });
  },
});
