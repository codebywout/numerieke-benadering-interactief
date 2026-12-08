/* =====================================================================
   Hoofdstuk 9 · stap 4: Inverse iteratie en Rayleigh-quotiënt-iteratie (§9.1.1)
   ===================================================================== */

lessons.push({
  id: "h9-varianten",
  title: "Inverse iteratie en Rayleigh-quotiënt-iteratie",
  lead: "Hoe vind je een andere eigenwaarde dan de grootste? Pas de methode van de machten toe op een functie van \\(A\\). Die heeft dezelfde eigenvectoren, maar een andere dominante eigenwaarde.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>De methode van de machten vindt enkel de grootste eigenwaarde. Wil je een andere, pas haar dan toe op een andere matrix met dezelfde eigenvectoren. Met \(A^{-1}\) wordt de kleinste eigenwaarde de grootste. Met \((\sigma I-A)^{-1}\) wordt de eigenwaarde vlak bij \(\sigma\) de grootste. Hoe dichter \(\sigma\) bij die eigenwaarde ligt, hoe sneller de methode. Pas je \(\sigma\) in elke stap aan met de beste schatting, dan gaat het uitzonderlijk snel.</p>
<h2>Inverse iteratie</h2>
<p>Vervang je \(A\) door \(A^{-1}\) in de iteratie (9.4), dan worden de eigenwaarden \(1/\lambda_i\). De eigenwaarde met de kleinste modulus wordt zo de dominante. Je berekent dus de eigenvector bij de eigenwaarde met de kleinste modulus. Dat heet <b>inverse iteratie</b>. De inverse bereken je daarbij niet. In elke stap los je het stelsel \(Ap^{(k)}=x^{(k-1)}\) op.</p>
<h2>Inverse iteratie met verschuiving</h2>
<p>Vervang je \(A\) door \((\sigma I-A)^{-1}\), met \(\sigma\in\mathbb C\), dan worden de eigenwaarden \(1/(\sigma-\lambda_i)\). De grootste in modulus hoort nu bij de eigenwaarde die het dichtst bij \(\sigma\) ligt. Je berekent dus de eigenvector bij de eigenwaarde dichtst bij \(\sigma\). Dat heet <b>inverse iteratie met verschuiving</b>.</p>
<p>De convergentiefactor is de verhouding van de twee grootste moduli van \((\sigma I-A)^{-1}\). Ligt \(\sigma\) dicht bij een eigenwaarde, dan is die factor klein.</p>
$$\frac{|\sigma-\lambda_{\text{dichtst}}|}{|\sigma-\lambda_{\text{tweede dichtst}}|}$$
<h2>Rayleigh-quotiënt-iteratie</h2>
<p>Pas je \(\sigma\) in elke stap aan met het Rayleigh-quotiënt \(\sigma=r(x^{(k-1)})\), dan spreken we van <b>Rayleigh-quotiënt-iteratie</b>. De verschuiving wordt zo in elke stap een betere schatting van de eigenwaarde. Als de Rayleigh-quotiënt-iteratie convergeert, is de asymptotische convergentiesnelheid onder milde voorwaarden kubisch.</p>
<h2>Een voorbeeld</h2>
<p>Neem opnieuw de matrix hieronder, met eigenwaarden 3 en 1, en de startvector \(x^{(0)}=[1\ \ 0]^T\). We zoeken de kleinste eigenwaarde, met \(\sigma=0.9\) als ruwe schatting. De afstanden tot \(\sigma\) zijn \(0.1\) en \(2.1\), dus de vector convergeert met factor \(0.1/2.1\approx0.048\). In de eerste stap los je een stelsel op.</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad\begin{bmatrix}-1.1&-1\\-1&-1.1\end{bmatrix}p^{(1)}=\begin{bmatrix}1\\0\end{bmatrix}$$
<p>Dat geeft \(p^{(1)}=[-5.2381\ \ 4.7619]^T\) en na normalisatie \(x^{(1)}=[-0.7399\ \ 0.6727]^T\). De eigenvector bij \(\lambda=1\) is \([-1\ \ 1]^T\), of na normalisatie \([-0.7071\ \ 0.7071]^T\). Vergelijk je \(x^{(1)}\) met die genormaliseerde vector, dan zie je dat ze maar ongeveer \(3^\circ\) van elkaar verschillen. Na één stap zit de richting dus al dicht bij de eigenvector, en de tabel toont dat ze daarna snel convergeert.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(x^{(k)}\)</th><th>\(r(x^{(k)})\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>[−0.739940, 0.672673]</td><td>1.0045248869</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>[0.708708, −0.705502]</td><td>1.0000102837</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>[−0.707183, 0.707030]</td><td>1.0000000233</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>[0.707110, −0.707103]</td><td>1.0000000001</td></tr></tbody></table></div>
<p>Het teken van \(x^{(k)}\) wisselt elke stap, want \(1/(0.9-1)=-10\) is negatief. De richting convergeert wel.</p>
<p>Bij Rayleigh-quotiënt-iteratie kiezen we een andere startvector, \(x^{(0)}\propto[1\ \ 0.2]^T\). Het teken \(\propto\) betekent evenredig met. De lengte maakt niet uit, want het Rayleigh-quotiënt verandert niet als je \(x\) met een getal vermenigvuldigt. Met \([1\ \ 0]^T\) zou \(r(x^{(0)})=2\) zijn, precies in het midden tussen de eigenwaarden 1 en 3. Dan ligt geen van beide dichter bij de verschuiving. De kleine component \(0.2\) breekt die gelijkstand. De eerste verschuiving is dan</p>
$$\sigma_1=r(x^{(0)})=\frac{2+2\cdot1\cdot0.2+2\cdot0.2^2}{1+0.2^2}=\frac{2.48}{1.04}=2.3846 .$$
<p>Die ligt het dichtst bij \(\lambda=3\), en daar convergeert de methode naartoe. Het aantal juiste cijfers verdrievoudigt ongeveer per stap.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\sigma_k\)</th><th>fout op de eigenwaarde na stap \(k\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>2.384615</td><td>\(1.6\cdot10^{-1}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>2.838588</td><td>\(1.4\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>2.998648</td><td>\(6.2\cdot10^{-10}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>3.000000</td><td>machineprecisie</td></tr></tbody></table></div></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, de verschuiving kiezen</h2>
<p><b>De vraag.</b> Neem een matrix met eigenwaarden \(1\), \(2\) en \(5\). Je zoekt de eigenvector bij \(\lambda=2\) met inverse iteratie met verschuiving \(\sigma\). Kies \(\sigma\) zo dat 5 stappen volstaan voor een fout onder \(10^{-8}\).</p>
<p><b>Wat je ziet.</b> Boven de convergentiefactor \(|\sigma-\lambda_{\text{dichtst}}|/|\sigma-\lambda_{\text{tweede dichtst}}|\) als functie van \(\sigma\). De kleur toont naar welke eigenwaarde de iteratie gaat. Onder de fout per stap voor de gekozen \(\sigma\).</p>
<p><b>Probeer dit.</b> Schuif \(\sigma\) en kijk hoe de factor daalt als \(\sigma\) dichter bij 2 komt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const lam = [1, 2, 5], col = ["var(--warm)", "var(--accent)", "var(--ok)"];
      const info = (s) => {
        const d = lam.map((l) => Math.abs(s - l)), o = d.map((_, i) => i).sort((a, b) => d[a] - d[b]);
        return { t: o[0], f: d[o[0]] / d[o[1]] };
      };
      const curve = [0, 1, 2].map(() => []);
      for (let k = 0; k <= 600; k++) {
        const s = k / 100, { t, f } = info(s);
        curve[t].push([s, Math.max(f, 1e-4)]);
      }
      const draw = (s) => {
        const { t, f } = info(s), err = [];
        let x = [1, 1, 1], hit = null;
        for (let i = 0; i <= 12; i++) {
          const n = Math.hypot(...x), e = Math.hypot(...x.filter((_, k) => k !== t)) / Math.abs(x[t]);
          err.push([i, Math.max(e, 1e-16)]);
          if (hit === null && e < 1e-8) hit = i;
          x = x.map((v, k) => v / (s - lam[k] || 1e-14) / n);
        }
        const ok = t === 1 && hit !== null && hit <= 5;
        out.innerHTML =
          ui.plot({
            x: [0, 6], y: [1e-4, 1], ylog: true, xlabel: "σ", ylabel: "factor", height: 180, aria: "convergentiefactor als functie van sigma",
            series: [
              ...curve.map((p, i) => ({ pts: p, color: col[i], width: 2.2, label: `naar λ = ${lam[i]}` })),
              { pts: [[s, Math.max(f, 1e-4)]], color: "var(--hot)", marker: true, r: 5, noLine: true },
            ],
          }) +
          ui.plot({
            x: [0, 12], y: [1e-16, 10], ylog: true, xlabel: "stap", ylabel: "fout", height: 170, aria: "fout per stap",
            series: [
              { pts: err, color: col[t], marker: true, r: 2.5, label: `fout, naar λ = ${lam[t]}` },
              { pts: [[0, 1e-8], [12, 1e-8]], color: "var(--hot)", dash: "2 4", label: "10⁻⁸" },
            ],
          }) +
          DEMO.note(
            ok
              ? `Gevonden. Met σ = ${s.toFixed(2)} is de factor ${f.toExponential(1).replace("-", "−")}, en na ${hit} stappen is de fout onder 10⁻⁸.`
              : `Met σ = ${s.toFixed(2)} gaat de iteratie naar λ = ${lam[t]}, met factor ${f.toFixed(3)}.${t === 1 ? ` Na 5 stappen is de fout nog ${err[5][1].toExponential(1).replace("-", "−")}.` : ""}`,
            ok,
          );
      };
      const sl = ui.slider(c, { label: "σ", min: 0, max: 6, step: 0.01, value: 2.6, fmt: (v) => v.toFixed(2) }, draw);
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, 1.98));
      draw(2.6);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Na 5 stappen is de fout ongeveer factor tot de vijfde. Voor \(10^{-8}\) moet de factor dus onder \(10^{-8/5}\approx0.025\). Dat lukt voor \(\sigma\) tussen ongeveer \(1.98\) en \(2.02\). Hoe dichter \(\sigma\) bij 2 ligt, hoe sneller. Ligt \(\sigma\) dichter bij 1 of bij 5, dan convergeert de iteratie naar een andere eigenvector. Bij \(\sigma=1.5\) en \(\sigma=3.5\) zijn twee eigenwaarden even ver, en is de factor 1. Daar convergeert de iteratie niet. Rayleigh-quotiënt-iteratie past \(\sigma\) in elke stap aan, en komt zo vanzelf heel dicht bij de eigenwaarde.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom is Rayleigh-quotiënt-iteratie veel sneller dan inverse iteratie met een vaste verschuiving?",
      opts: [
        "Omdat ze geen stelsel moet oplossen",
        "Omdat de verschuiving in elke stap een betere schatting van de eigenwaarde wordt, waardoor de convergentiefactor zelf naar nul gaat",
        "Omdat ze met \\(A^{-1}\\) werkt in plaats van met \\(A\\)",
      ],
      correct: 1,
      why: "Bij een vaste \\(\\sigma\\) is de factor constant en is de convergentie lineair. Bij Rayleigh-quotiënt-iteratie nadert \\(\\sigma\\) de eigenwaarde, zodat de factor elke stap kleiner wordt.",
    });
  },
});
