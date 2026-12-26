/* =====================================================================
   Hoofdstuk 11 · stap 2: Methode van de steilste afdaling (§11.2)
   ===================================================================== */

lessons.push({
  id: "h11-steilste",
  title: "Steilste afdaling en lijnzoeken",
  lead: "Zo zoek je stap voor stap een minimum: kies een richting omlaag, en beslis dan hoe ver je gaat. Steilste afdaling neemt telkens de steilste richting. Een lijnzoekmethode kiest de afstand.",
  build(root) {
    const F = (a) => (3 - 6 * a) ** 2, Fkromme = linspace(0, 1.08, 109).map((a) => [a, F(a)]);
    add(
      root,
      tex`<div class="prose"><h2>Het recept</h2>
<p>Je staat in \(x^{(k-1)}\) en wil lager. Elke stap gaat zo:</p>
<ol><li><b>Kies een richting</b> \(p^{(k)}\) waarin \(f\) daalt. Dat is een <b>daalrichting</b>, met negatieve helling: \(p^{(k)T}\nabla f(x^{(k-1)})\lt0\).</li>
<li><b>Kies een stapgrootte</b> \(\alpha^{(k)}\gt0\) die \(f\) voldoende verlaagt.</li>
<li><b>Zet de stap:</b> \(x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k)}\).</li>
<li><b>Herhaal</b> tot de gradiënt klein genoeg is.</li></ol>
<p>Zo'n methode heet een <b>afdalingsmethode</b>. De <b>steilste afdaling</b> kiest in punt 1 de richting met de kleinste helling, zie Eigenschap 11.1:</p>$$p^{(k)}=-\nabla f(x^{(k-1)})$$
<h2>Hoe ver ga je?</h2>
<p>Langs de gekozen richting is \(f\) een functie van enkel \(\alpha\):</p>
$$F(\alpha)=f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p><b>Voorbeeld.</b> Neem \(f(t)=t^2\) en start in \(t=3\). De richting is \(p=-f'(3)=-6\), dus \(F(\alpha)=(3-6\alpha)^2\).</p><figure class="fig-plot">${ui.plot({
        x: [0, 1.1], y: [0, 11], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: "stapgrootte α", ylabel: "F(α)", height: 220, aria: "F(α) met een te kleine, een goede en een te grote stap",
        series: [
          { pts: Fkromme, color: "var(--accent)", width: 2.4 },
          { pts: [[1 / 12, F(1 / 12)]], color: "var(--warm)", marker: true, r: 6, noLine: true, label: "te klein: nog ver van de bodem" },
          { pts: [[0.5, 0]], color: "var(--ok)", marker: true, r: 6, noLine: true, label: "goed" },
          { pts: [[1, 9]], color: "var(--hot)", marker: true, r: 6, noLine: true, label: "te groot: even hoog als de start" },
        ],
      })}</figure>
<p>In een daalrichting begint \(F\) altijd met dalen, want \(F'(0)=\nabla f(x^{(k-1)})^Tp^{(k)}\lt0\). Een <b>voldoende kleine</b> stap verlaagt \(f\) dus zeker. Een grote stap kan over het dal springen.</p>
<p>Een methode die een goede \(\alpha\) zoekt, heet een <b>lijnzoekmethode</b>. Er zijn twee soorten.</p>
<h2>Soort 1: exact lijnzoeken</h2>
<p>Neem de <b>beste</b> \(\alpha\), het laagste punt van \(F\):</p>
$$f\big(x^{(k-1)}+\alpha^{(k)}p^{(k)}\big)=\min_{\alpha\gt0}f\big(x^{(k-1)}+\alpha p^{(k)}\big)$$
<p>In het voorbeeld is dat \(\alpha=\tfrac12\). Meestal is dit duur: je lost in elke stap een apart optimalisatieprobleem op, met veel functie-evaluaties. En zelfs dan convergeert de methode niet altijd snel, zoals je verderop ziet.</p>
<h2>Soort 2: backtracking met Armijo</h2>
<p>In de praktijk neem je meestal een stap die <b>goed genoeg</b> is. Start met \(\alpha=1\). Is de daling te klein, maak \(\alpha\) dan kleiner met een vaste factor \(q\lt1\), en probeer opnieuw.</p>
<p>Wanneer is de daling groot genoeg? De raaklijn in \(\alpha=0\) belooft een bepaalde daling. Je eist minstens een deel \(\gamma\) daarvan, met \(\gamma\in(0,1)\):</p><figure class="fig-plot">${ui.plot({
        x: [0, 1.1], y: [-5, 11], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: "stapgrootte α", ylabel: "F(α)", height: 270, aria: "de Armijo-voorwaarde met γ = 1/3: α = 1 wordt verworpen, α = 1/2 aanvaard",
        series: [
          { pts: [[0, 9], [0.385, 9 - 36 * 0.385]], color: "var(--muted)", width: 1.4, dash: "4 3", label: "raaklijn: beloofde daling" },
          { pts: [[0, 9], [1.1, 9 - 12 * 1.1]], color: "var(--warm)", width: 2, label: "grens, met γ = 1/3" },
          { pts: Fkromme, color: "var(--accent)", width: 2.4, label: "F(α)" },
          { pts: [[0, -4.4], [2 / 3, -4.4]], color: "var(--ok)", width: 7, label: "aanvaard" },
          { pts: [[1, 9]], color: "var(--hot)", marker: true, r: 6, noLine: true },
          { pts: [[0.5, 0]], color: "var(--ok)", marker: true, r: 6, noLine: true },
        ],
      })}</figure>
<p>Een stap is goed als \(F(\alpha)\) <b>onder de oranje grens</b> ligt. Hier is de grens \(9-\tfrac13\cdot36\alpha=9-12\alpha\). Met \(q=\tfrac12\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">poging</th><th>\(F(\alpha)\)</th><th>grens</th><th>goed?</th></tr></thead><tbody>
<tr><td style="text-align:left">\(\alpha=1\)</td><td>\(9\)</td><td>\(-3\)</td><td style="color:var(--hot)">nee, halveer</td></tr>
<tr><td style="text-align:left">\(\alpha=\tfrac12\)</td><td>\(0\)</td><td>\(3\)</td><td style="color:var(--ok)">ja, stop</td></tr></tbody></table></div>
<p>In het algemeen is dat de <b>Armijo-voorwaarde</b>:</p>$$\underbrace{f\big(x^{(k-1)}+\alpha p^{(k)}\big)}_{F(\alpha)}\le \underbrace{f\big(x^{(k-1)}\big)+\nabla f(x^{(k-1)})^T\alpha\gamma p^{(k)}}_{\text{grens}} \tag{11.2}$$
<p>Ze geldt voor alle \(\alpha\) tussen \(0\) en het snijpunt \(\alpha^*\) (hier \(\tfrac23\), uit \((3-6\alpha)^2=9-12\alpha\)). Dat is Figuur 11.1 van de cursus. Ze heeft twee voordelen:</p>
<ul><li><b>\(f\) daalt in elke stap</b>, want de grens ligt onder de startwaarde.</li>
<li><b>De stappen worden niet nodeloos klein</b>, want je stopt zodra de voorwaarde geldt. Met veel te kleine stappen kan de methode stilvallen vóór een minimum.</li></ul></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld met exact lijnzoeken</h2>
</div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(f(x,y)=x^2+10y^2\), met start \(z=(10,1)^T\) en Hessiaan \(H=\begin{bmatrix}2&0\\0&20\end{bmatrix}\).</p>
<h4>1. De richting</h4>
<p>De gradiënt is \(g=Hz=(20,20)^T\). Je stapt dus in de richting \(-g\).</p>
<h4>2. De stapgrootte</h4>
<p>In het laagste punt langs de rechte is de helling in de richting \(g\) nul. De gradiënt is er \(H(z-\alpha g)=g-\alpha Hg\), dus</p>
$$g^T(g-\alpha Hg)=0\quad\Longrightarrow\quad\alpha=\frac{g^Tg}{g^THg}=\frac{20^2+20^2}{2\cdot20^2+20\cdot20^2}=\frac{800}{8800}=\frac1{11}$$
<h4>3. De stap</h4>
$$z^{(1)}=\begin{bmatrix}10\\1\end{bmatrix}-\frac1{11}\begin{bmatrix}20\\20\end{bmatrix}=\begin{bmatrix}90/11\\-9/11\end{bmatrix}=\frac9{11}\begin{bmatrix}10\\-1\end{bmatrix}$$
<h4>4. Herhaal</h4>
<p>Je staat in hetzelfde soort punt, enkel gespiegeld en \(\tfrac9{11}\) keer zo ver. Elke volgende stap doet dus hetzelfde: \(x\) krijgt een factor \(\tfrac9{11}\), \(y\) een factor \(-\tfrac9{11}\).</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => x * x + 10 * y * y, x: [-0.8, 10.8], y: [-1.9, 1.9], W: 520, H: 200, levels: [1.01, 5.01, 12.01, 25.01, 49.3, 73.6, 110.01],
        paths: [{ pts: sdExact([2, 20], [10, 1], 12), color: "var(--accent)", width: 2 }],
        points: [{ at: [10, 1], color: "var(--warm)" }, { at: [0, 0], color: "var(--ok)", r: 4 }], xl: "x", yl: "y",
        aria: "het pad van steilste afdaling zigzagt naar het minimum",
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">stap \(k\)</th><th>\(x^{(k)}\)</th><th>\(y^{(k)}\)</th><th>\(f\)</th></tr></thead><tbody>
<tr><td style="text-align:left">0</td><td>\(10\)</td><td>\(1\)</td><td>\(110\)</td></tr>
<tr><td style="text-align:left">1</td><td>\(8.18\)</td><td>\(-0.82\)</td><td>\(73.6\)</td></tr>
<tr><td style="text-align:left">2</td><td>\(6.69\)</td><td>\(0.67\)</td><td>\(49.3\)</td></tr>
<tr><td style="text-align:left">3</td><td>\(5.48\)</td><td>\(-0.55\)</td><td>\(33.0\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> Het pad zigzagt. Per stap houdt \(f\) nog \(\left(\tfrac9{11}\right)^2\approx67\%\) van haar waarde over. Om \(f\) een miljoen keer kleiner te maken, heb je 35 stappen nodig.</p></div><div class="prose"><h2>Waarom zigzagt het?</h2>
<p>Je stopt pas als je langs de rechte niet meer daalt. Daar is</p>
$$\nabla f(x^{(k)})^Tp^{(k)}=0 .$$
<p>De nieuwe gradiënt staat dus <b>loodrecht</b> op de vorige richting. Elke stap maakt een hoek van \(90^\circ\) met de vorige. In een smal dal steek je zo telkens het dal over, in plaats van erlangs te lopen.</p>
<ul><li>Hoe langgerekter de ellipsen, hoe erger het wordt.</li>
<li>Start je op een as van de ellipsen, bijvoorbeeld in \((10,0)\), dan wijst \(-\nabla f\) recht naar het minimum. Dan is één stap genoeg.</li></ul>
<p>De volgende les kiest betere richtingen.</p></div>`,
    );
    ui.quiz(root, {
      q: "Backtracking met \\(q=\\tfrac12\\) start met \\(\\alpha=1\\). Wanneer stopt het halveren?",
      opts: ["Zodra \\(f(x+\\alpha p)\\lt f(x)\\).", "Zodra de Armijo-voorwaarde (11.2) geldt.", "Zodra \\(\\alpha\\) het minimum langs de rechte bereikt."],
      correct: 1,
      why: "Backtracking stopt bij de eerste \\(\\alpha\\) waarvoor \\(f(x+\\alpha p)\\le f(x)+\\nabla f(x)^T\\alpha\\gamma p\\). Een gewone daling volstaat niet, en het minimum langs de rechte zoek je enkel bij een exacte lijnzoek.",
    });
  },
});
