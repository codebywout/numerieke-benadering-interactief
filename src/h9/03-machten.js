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

/* figuur: de richting van x⁽ᵏ⁾ draait naar x₁, voor A = [2 1; 1 2] en x⁽⁰⁾ = [1 0]ᵀ (hoeken 0°, 26.6°, 38.7° → 45°) */
function figMachten() {
  const ox = 30, oy = 185, L = 165;
  const pt = (gr, r = 1) => [ox + r * L * Math.cos((gr * Math.PI) / 180), oy - r * L * Math.sin((gr * Math.PI) / 180)];
  const pijl = (gr, lab, op, dy) => {
    const [x, y] = pt(gr), g = (gr * Math.PI) / 180, bx = x - 9 * Math.cos(g), by = y + 9 * Math.sin(g);
    return `<g style="opacity:${op}"><line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" style="stroke:var(--accent);stroke-width:2.6"/><path d="M${x.toFixed(1)},${y.toFixed(1)} L${(bx - 5 * Math.sin(g)).toFixed(1)},${(by - 5 * Math.cos(g)).toFixed(1)} L${(bx + 5 * Math.sin(g)).toFixed(1)},${(by + 5 * Math.cos(g)).toFixed(1)}Z" style="fill:var(--accent)"/></g><text x="${(x + 8).toFixed(1)}" y="${(y + dy).toFixed(1)}" style="font-size:14px;font-weight:600;fill:var(--accent)">${lab}</text>`;
  };
  const [ex, ey] = pt(45, 1.12);
  return `<figure class="fig-plot"><svg class="plot" viewBox="0 0 320 205" style="max-width:380px;margin:0 auto" role="img" aria-label="de vectoren x0, x1 en x2 draaien stap voor stap naar de richting van de eigenvector x1"><line x1="${ox}" y1="${oy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" style="stroke:var(--warm);stroke-width:2.2;stroke-dasharray:6 4"/><text x="${(ex + 8).toFixed(1)}" y="${(ey + 4).toFixed(1)}" style="font-size:14px;font-weight:600;fill:var(--warm)">richting van x₁</text>${pijl(0, "x⁽⁰⁾", 0.45, 5)}${pijl(26.57, "x⁽¹⁾", 0.7, 6)}${pijl(38.66, "x⁽²⁾", 1, 8)}</svg><figcaption>Elke stap draait de vector dichter naar \\(x_1\\).</figcaption></figure>`;
}

lessons.push({
  id: "h9-machten",
  title: "Methode van de machten",
  lead: "Hoe vind je de grootste eigenwaarde van een matrix met enkel matrix-vectorproducten? Vermenigvuldig een vector telkens opnieuw met \\(A\\). Zijn richting draait naar de dominante eigenvector.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>De iteratie</h2>
<p>Neem een matrix \(A\in\mathbb C^{m\times m}\), een startvector \(x^{(0)}\in\mathbb C^m\) en een norm \(\|\cdot\|\). Elke stap vermenigvuldigt met \(A\) en normaliseert.</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{\|p^{(k)}\|},\qquad k=1,2,3,\dots \tag{9.4}$$
<p>Als \(|\lambda_1|\gt|\lambda_2|\), convergeert \(x^{(k)}\) onder milde voorwaarden naar de eigenvector \(x_1\) bij de dominante eigenwaarde \(\lambda_1\).</p>
<h2>Waarom het werkt</h2>
<p>De \(m\) eigenvectoren van \(A\) <span class="term" tabindex="0" role="button" aria-label="uitleg: vormen een basis">vormen een basis<span class="tip" hidden>In de eerste stap van dit hoofdstuk namen we aan dat \(A\) altijd diagonaliseerbaar is, dus \(A=XDX^{-1}\). Dan heeft \(A\) \(m\) lineair onafhankelijke eigenvectoren, en die vormen een basis van \(\mathbb C^m\).</span></span>. Schrijf de startvector daarin, met \(c_1\neq0\).</p>
$$x^{(0)}=\sum_{i=1}^m c_ix_i$$
<p>Normaliseren verandert enkel de lengte. Op een constante na bereken je dus \(A^kx^{(0)}=\sum_{i=1}^m c_i\lambda_i^kx_i\). Deel door \(c_1\lambda_1^k\).</p>
$$\frac{1}{c_1\lambda_1^k}A^kx^{(0)}=x_1+\sum_{i=2}^m\frac{c_i}{c_1}\Big(\frac{\lambda_i}{\lambda_1}\Big)^kx_i$$
<p>Voor \(i\ge2\) is \(|\lambda_i/\lambda_1|\lt1\), dus de som gaat naar nul en enkel \(x_1\) blijft over. De convergentie is lineair, in het generieke geval met convergentiefactor \(|\lambda_2|/|\lambda_1|\).</p>
<h2>De eigenwaarde schatten</h2>
<p>Een schatting van de eigenwaarde krijg je met het <b>Rayleigh-quotiënt</b> \(r(x^{(k)})\).</p>
$$r(x)=\frac{x^*Ax}{x^*x}$$
<p>Is \(x\) een eigenvector met eigenwaarde \(\lambda\), dan is \(x^*Ax=\lambda\,x^*x\) en dus \(r(x)=\lambda\).</p>
<h2>De voorwaarde \(c_1\neq0\)</h2>
<p>Bij een willekeurig gekozen startvector is \(c_1\neq0\) met waarschijnlijkheid 1. Is toch \(c_1=0\), dan ontstaat er vaak alsnog een component volgens \(x_1\) door afrondingsfouten.</p>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(x^{(0)}=[1\ \ 0]^T\), de 2-norm, en een matrix met \(\lambda_1=3\), \(\lambda_2=1\) en \(x_1=\tfrac1{\sqrt2}[1\ \ 1]^T\).</p>
$$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$$
<h4>1. Vermenigvuldig met \(A\)</h4>
$$p^{(1)}=Ax^{(0)}=\begin{bmatrix}2\\1\end{bmatrix}$$
<h4>2. Normaliseer</h4>
$$x^{(1)}=\frac1{\sqrt5}\begin{bmatrix}2\\1\end{bmatrix}\approx\begin{bmatrix}0.894\\0.447\end{bmatrix}$$
<h4>3. Schat de eigenwaarde</h4>
$$r(x^{(1)})=\tfrac15(2\cdot5+1\cdot4)=2.8$$
<h4>4. Herhaal</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(x^{(k)}\)</th><th>\(r(x^{(k)})\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>[0.8944, 0.4472]</td><td>2.80000</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>[0.7809, 0.6247]</td><td>2.97561</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>[0.7328, 0.6805]</td><td>2.99726</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>[0.7158, 0.6983]</td><td>2.99970</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>[0.7100, 0.7042]</td><td>2.99997</td></tr></tbody></table></div>
${figMachten()}
<p><b>Besluit.</b> De vector nadert \(x_1\approx[0.7071\ \ 0.7071]^T\) en de schatting nadert \(\lambda_1=3\). De convergentiefactor voor de vector is \(|\lambda_2/\lambda_1|=\tfrac13\).</p>`),
    );
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.1</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(x^{(0)}=[1\ \ 1\ \ 1]^T\). We normaliseren nu zo dat de eerste component 1 wordt.</p>
$$A=\begin{bmatrix}1.0&0.5&2.0\\2.0&0.0&3.0\\-1.0&2.0&4.0\end{bmatrix}$$
<h4>1. Eerste stap</h4>
<p>Deel \(p^{(1)}\) door zijn eerste component. Dat getal is meteen de schatting van \(\lambda_1\), want bij een eigenvector is \(Ax=\lambda x\).</p>
$$p^{(1)}=Ax^{(0)}=\begin{bmatrix}3.5\\5\\5\end{bmatrix},\qquad x^{(1)}=\frac{p^{(1)}}{3.5}\approx\begin{bmatrix}1\\1.4286\\1.4286\end{bmatrix}$$
<h4>2. Herhaal</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(i\)</th><th>\(x_1^{(i)}\)</th><th>\(x_2^{(i)}\)</th><th>\(x_3^{(i)}\)</th><th>berekende eigenwaarde</th></tr></thead><tbody>
${VB91.filter((r) => r.k <= 6 || r.k === 10 || r.k === 14).map((r) => `<tr><td style="text-align:left;font-family:inherit">${r.k}</td><td>1.0</td><td>${r.x[1].toFixed(9)}</td><td>${r.x[2].toFixed(9)}</td><td>${r.k ? VB91[r.k - 1].mu.toFixed(9) : ""}</td></tr>`).join("")}
</tbody></table></div>
<p><b>Besluit.</b> De schatting convergeert naar \(\lambda_1=5.060943046\). De andere eigenwaarden zijn \(\lambda_2=-0.862636908\) en \(\lambda_3=0.801693862\), dus de convergentiefactor is \(|\lambda_2/\lambda_1|=0.17\).</p>`),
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
