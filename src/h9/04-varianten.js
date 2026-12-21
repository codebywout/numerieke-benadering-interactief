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
      tex`<div class="prose"><h2>De drie varianten</h2>
<p>Vervang \(A\) in de iteratie (9.4) door een andere matrix met dezelfde eigenvectoren. De methode vindt dan de eigenvector bij de grootste eigenwaarde van die nieuwe matrix.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th>methode</th><th>itereer met</th><th>eigenwaarden</th><th>vindt de \(\lambda_i\)</th></tr></thead><tbody>
<tr><td>methode van de machten</td><td>\(A\)</td><td>\(\lambda_i\)</td><td>met de grootste modulus</td></tr>
<tr><td>inverse iteratie</td><td>\(A^{-1}\)</td><td>\(1/\lambda_i\)</td><td>met de kleinste modulus</td></tr>
<tr><td>inverse iteratie met verschuiving</td><td>\((\sigma I-A)^{-1}\)</td><td>\(1/(\sigma-\lambda_i)\)</td><td>het dichtst bij \(\sigma\)</td></tr>
</tbody></table></div>
<p>De inverse bereken je nooit. Je lost in elke stap een stelsel op, bij inverse iteratie \(Ap^{(k)}=x^{(k-1)}\).</p>
<h2>De keuze van de verschuiving</h2>
<p>Met een vaste \(\sigma\in\mathbb C\) is de convergentie lineair, met convergentiefactor</p>
$$\frac{|\sigma-\lambda_{\text{dichtst}}|}{|\sigma-\lambda_{\text{tweede dichtst}}|}.$$
<p>Hoe dichter \(\sigma\) bij een eigenwaarde ligt, hoe sneller het gaat. Pas daarom \(\sigma\) in elke stap aan met het Rayleigh-quotiënt, de beste schatting die je op dat moment hebt.</p>
$$\sigma=r(x^{(k-1)})$$
<p>Dat heet <b>Rayleigh-quotiënt-iteratie</b>. Als ze convergeert, is de asymptotische convergentiesnelheid onder milde voorwaarden kubisch.</p>
<h2>Een voorbeeld met vaste verschuiving</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(\sigma=0.9\), \(x^{(0)}=[1\ \ 0]^T\) en een matrix met eigenwaarden 1 en 3.</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$$
<h4>1. Welke eigenwaarde vind je?</h4>
<p>De eigenwaarde 1 ligt het dichtst bij \(\sigma\). De convergentiefactor is \(0.1/2.1\approx0.048\).</p>
<figure class="fig-plot"><svg class="plot" viewBox="0 0 380 84" style="max-width:440px;margin:0 auto" role="img" aria-label="getallenas met de verschuiving 0.9 vlak bij de eigenwaarde 1 en ver van de eigenwaarde 3"><line class="axis" x1="20" y1="42" x2="360" y2="42"/><line x1="74" y1="28" x2="74" y2="50" style="stroke:var(--warm);stroke-width:2.6"/><text x="74" y="20" text-anchor="middle" style="font-size:14px;font-weight:600;fill:var(--warm)">σ = 0.9</text><circle cx="85" cy="42" r="5" style="fill:var(--accent)"/><circle cx="305" cy="42" r="5" style="fill:var(--accent)"/><text x="85" y="70" text-anchor="middle" style="font-size:13px"><tspan style="fill:var(--accent);font-weight:600">λ = 1</tspan>, afstand 0.1</text><text x="305" y="70" text-anchor="middle" style="font-size:13px"><tspan style="fill:var(--accent);font-weight:600">λ = 3</tspan>, afstand 2.1</text></svg></figure>
<h4>2. Los het stelsel op en normaliseer</h4>
$$(\sigma I-A)\,p^{(1)}=\begin{bmatrix}-1.1&-1\\-1&-1.1\end{bmatrix}p^{(1)}=\begin{bmatrix}1\\0\end{bmatrix}$$
$$p^{(1)}=\begin{bmatrix}-5.2381\\4.7619\end{bmatrix},\qquad x^{(1)}=\begin{bmatrix}-0.7399\\0.6727\end{bmatrix}$$
<h4>3. Herhaal</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(x^{(k)}\)</th><th>\(r(x^{(k)})\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>[−0.739940, 0.672673]</td><td>1.0045248869</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>[0.708708, −0.705502]</td><td>1.0000102837</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>[−0.707183, 0.707030]</td><td>1.0000000233</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>[0.707110, −0.707103]</td><td>1.0000000001</td></tr></tbody></table></div>
<p><b>Besluit.</b> De richting convergeert naar de eigenvector \([-1\ \ 1]^T\) bij \(\lambda=1\). Het teken wisselt elke stap, want \(1/(0.9-1)=-10\) is negatief. Dat is geen probleem.</p>`),
    );
    add(root, tex`<div class="prose"><h2>Een voorbeeld met Rayleigh-quotiënt-iteratie</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Dezelfde matrix, met \(x^{(0)}=[1\ \ 0.2]^T\). De lengte maakt voor het Rayleigh-quotiënt niet uit.</p>
<h4>1. De eerste verschuiving</h4>
$$\sigma_1=r(x^{(0)})=\frac{2+2\cdot0.2+2\cdot0.2^2}{1+0.2^2}=\frac{2.48}{1.04}=2.3846$$
<p>Die ligt het dichtst bij \(\lambda=3\).</p>
<h4>2. Los op, normaliseer en pas \(\sigma\) aan</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\sigma_k\)</th><th>fout op de eigenwaarde na stap \(k\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>2.384615</td><td>\(1.6\cdot10^{-1}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>2.838588</td><td>\(1.4\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>2.998648</td><td>\(6.2\cdot10^{-10}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>3.000000</td><td>machineprecisie</td></tr></tbody></table></div>
<p><b>Besluit.</b> De methode convergeert naar \(\lambda=3\). Het aantal juiste cijfers verdrievoudigt ongeveer per stap.</p>`),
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
