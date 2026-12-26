/* =====================================================================
   Hoofdstuk 9 · stap 14: Afsplitsen van eigenwaarden (§9.2.2.3)
   ===================================================================== */

/* figuur: grootte van het element op positie (4,3) in Voorbeeld 9.8, als macht van 10 */
function fig98() {
  const v = [3.1876e-1, 2.7305e-1, 8.9351e-3, 3.5613e-5, 6.4951e-10, 1.9477e-19];
  return ui.plot({
    x: [0.8, 6.2],
    y: [-20, 1],
    width: 560,
    height: 230,
    xlabel: "iteratie k",
    ylabel: "log₁₀ |a₄₃|",
    aria: "het element op positie (4,3) daalt steeds sneller, van 0.3 naar 2 maal 10 tot de min 19",
    series: [{ pts: v.map((a, i) => [i + 1, Math.log10(a)]), marker: true, r: 4.5, color: "var(--accent)" }],
  });
}

/* de lus: verschuiving kiezen, QR-stap, element onder de diagonaal wordt kleiner */
function lusFiguur() {
  const vak = (x, r1, r2, kl) => `<rect x="${x}" y="14" width="128" height="50" rx="8" style="fill:${kl};fill-opacity:0.15;stroke:${kl};stroke-width:1.5"/>` + cvTekst(x + 64, 35, r1, kl) + cvTekst(x + 64, 53, r2, kl);
  const kop = (pts) => `<polygon points="${pts}" style="fill:var(--muted)"/>`;
  return cvSvg(116, "kies een verschuiving, doe een QR-stap, het element onder de diagonaal wordt kleiner, en dat geeft een betere verschuiving",
    vak(8, "kies ρ", "rechtsonder", "var(--accent)") + vak(176, "QR-stap", "(les 13)", "var(--accent)") + vak(344, "laatste rij", "bijna nul", "var(--warm)")
    + cvLijn(136, 39, 165, 39, "stroke:var(--muted)") + kop("174,39 164,34 164,44") + cvLijn(304, 39, 333, 39, "stroke:var(--muted)") + kop("342,39 332,34 332,44")
    + `<polyline points="408,64 408,88 72,88 72,76" style="fill:none;stroke:var(--muted);stroke-width:2"/>` + kop("72,66 67,77 77,77")
    + cvTekst(240, 107, "betere schatting, dus betere ρ", "var(--muted)"));
}

/* voorbeeld 9.8: van 4 × 4 naar 3 × 3 naar 2 × 2 */
function kettingFiguur() {
  const s = 20;
  let h = "";
  [[4, 14, "2"], [3, 178, "3"], [2, 326, "1"]].forEach(([m, x, l], k) => {
    h += hesRooster(x, 32, m, s, ["A⁽⁶⁾", "B⁽⁴⁾", "C⁽¹⁾"][k], (i, j) => (i === m - 1 ? (j === i ? ["var(--warm)", l, "var(--warm)"] : [null, "0", "var(--hot)"]) : i > j + 1 ? [null] : j === m - 1 ? ["var(--muted)"] : m === 2 ? ["var(--warm)", "5", "var(--warm)"] : ["var(--accent)"]));
    const e = x + m * s + 10;
    if (k < 2) h += cvLijn(e, 62, e + 52, 62, "stroke:var(--muted)") + `<polygon points="${e + 62},62 ${e + 51},57 ${e + 51},67" style="fill:var(--muted)"/>`;
  });
  return cvSvg(122, "eerst splitst de eigenwaarde 2 af, dan 3, en het laatste blok geeft 5 en 1", h + cvTekst(382, 66, "klaar", "var(--muted)", "start"));
}

/* een reële verschuiving ligt even ver van beide eigenwaarden van een complex paar */
function paarFiguur() {
  const X = (x) => 200 + x * 50, Y = (y) => 78 - y * 50;
  const lijn = (y) => cvLijn(X(0.6), Y(0), X(-1), Y(y), "stroke:var(--warm);stroke-dasharray:5 4");
  return cvSvg(156, "de afstand van een reële verschuiving tot -1+i en tot -1-i is gelijk",
    cvLijn(60, Y(0), 380, Y(0)) + cvTekst(390, Y(0) + 5, "reële as", "var(--muted)", "start")
    + lijn(1) + lijn(-1)
    + cvStip(X(-1), Y(1), 6, "var(--accent)") + cvStip(X(-1), Y(-1), 6, "var(--accent)") + cvStip(X(0.6), Y(0), 6, "var(--hot)")
    + cvTekst(X(-1) - 14, Y(1) + 5, "−1 + i", "var(--accent)", "end") + cvTekst(X(-1) - 14, Y(-1) + 5, "−1 − i", "var(--accent)", "end")
    + cvTekst(X(0.6) + 4, Y(0) - 12, "ρ", "var(--hot)", "start") + cvTekst(X(0.1), Y(0.85), "even lang", "var(--warm)", "start"));
}

lessons.push({
  id: "h9-afsplitsen",
  title: "Afsplitsen van eigenwaarden",
  lead: "Waarom levert het QR-algoritme de eigenwaarden op? Elke stap is impliciet een stap van deelruimte-iteratie met verschuivingen. Daardoor splitst rechtsonder snel een klein blok af.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Waar staan we?</h2>
<ul>
<li>In les 12 zag je dat deelruimte-iteratie met \(p(A)\) snel een klein blok afsplitst.</li>
<li>In les 13 zag je een goedkope QR-stap, die enkel de <b>eerste kolom</b> van \(p(A)\) gebruikt.</li>
</ul>
<p>Deze les toont dat die goedkope stap toch hetzelfde doet. Door ze te herhalen, vind je alle eigenwaarden.</p>
${lusFiguur()}
<h2>Het verband met deelruimte-iteratie</h2>
<p>In een QR-stap kies je enkel de eerste kolom van \(Q^{(k)}\) zelf. De stelling zegt dat dan ook alle volgende kolommen juist zijn, omdat \(A^{(k)}\) weer een Hessenberg-matrix is.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.2.5",
        tex`<p>Neem Hessenberg-matrices \(A^{(k)},A^{(k-1)}\in\mathbb C^{m\times m}\) en een unitaire matrix \(Q^{(k)}\in\mathbb C^{m\times m}\) die voldoen aan (9.18), waarbij de eerste kolom van \(Q^{(k)}\) gelijk is aan \(\gamma\,p^{(k)}(A^{(k-1)})e_1\). Veronderstel dat alle elementen van \(A^{(k)}\) net onder de diagonaal verschillend zijn van nul. Dan voldoet \(Q^{(k)}=[q_1^{(k)}\ \cdots\ q_m^{(k)}]\) aan</p>
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=p^{(k)}(A^{(k-1)})\,\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m,$$
<p>met \(e_i\) de \(i\)-de eenheidsvector in \(\mathbb C^m\).</p>`,
        "relatie met deelruimte-iteratie",
      ),
    );
    add(
      root,
      P(tex`<p><b>1.</b> Schrijf (9.18) als \(A^{(k-1)}Q^{(k)}=Q^{(k)}A^{(k)}\). Omdat \(A^{(k)}\) een Hessenberg-matrix is, is dat de recursiebetrekking van een Arnoldi-iteratie met de matrix \(A^{(k-1)}\). Dus is voor elke \(j\)</p>
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\mathcal K_j\big(A^{(k-1)},q_1^{(k)}\big).$$
<p>De eerste kolom legt dus al die ruimten vast.</p>
<p><b>2.</b> \(q_1^{(k)}\) is een veelvoud van \(p^{(k)}(A^{(k-1)})e_1\). Een matrix en een veelterm in die matrix mag je van plaats wisselen, dus kan je \(p^{(k)}(A^{(k-1)})\) voorop zetten:</p>
$$\mathcal K_j\big(A^{(k-1)},p^{(k)}(A^{(k-1)})e_1\big)=p^{(k)}(A^{(k-1)})\,\mathcal K_j\big(A^{(k-1)},e_1\big).$$
<p><b>3.</b> \(\mathcal K_j(A^{(k-1)},e_1)=\langle e_1,\dots,e_j\rangle\), omdat \(A^{(k-1)}\) een Hessenberg-matrix is met elementen verschillend van nul op de posities \((2,1),\dots,(m,m-1)\). Elke vermenigvuldiging met \(A^{(k-1)}\) voegt dan precies één nieuwe rij toe.</p>
<p>Samen geven die drie gelijkheden de stelling.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Alle stappen samen</h2>
<p>Dat was één stap. Vermenigvuldig nu alle transformaties tot hiertoe. Noem \(\mathcal Q^{(k)}=Q^{(1)}\cdots Q^{(k)}=[\mathbf q_1^{(k)}\ \cdots\ \mathbf q_m^{(k)}]\). Dan is</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}=\dots=\mathcal Q^{(k)*}A^{(0)}\mathcal Q^{(k)} .$$
<p>Pas Stelling 9.2.5 toe op elke stap. Dan vind je</p>
$$\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle=p^{(k)}(A^{(0)})\cdots p^{(1)}(A^{(0)})\,\langle e_1,\dots,e_j\rangle .$$</div>`,
    );
    add(
      root,
      P(
        tex`<p>Met Stelling 9.2.5 is voor elke \(j\)</p>
$$\begin{aligned}\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle&=\mathcal Q^{(k-1)}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle\\&=\mathcal Q^{(k-1)}\,p^{(k)}(A^{(k-1)})\,\langle e_1,\dots,e_j\rangle .\end{aligned}$$
<p>Verder is</p>
$$p^{(k)}(A^{(k-1)})=p^{(k)}\big(\mathcal Q^{(k-1)*}A^{(0)}\mathcal Q^{(k-1)}\big)=\mathcal Q^{(k-1)*}\,p^{(k)}(A^{(0)})\,\mathcal Q^{(k-1)} .$$
<p>Vul dat in en herhaal hetzelfde argument.</p>
$$\begin{aligned}\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle&=p^{(k)}(A^{(0)})\,\langle\mathbf q_1^{(k-1)},\dots,\mathbf q_j^{(k-1)}\rangle\\&=p^{(k)}(A^{(0)})\cdots p^{(2)}(A^{(0)})\,p^{(1)}(A^{(0)})\,\langle e_1,\dots,e_j\rangle .\end{aligned}$$`,
        "Uitwerking",
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Vergelijk met (9.16). Daar stond \(p(A)^k\), hier staat een product van \(k\) veeltermen. Het QR-algoritme past dus impliciet deelruimte-iteratie toe op de volledige ruimte \(\mathbb C^m\), maar de verschuivingen mogen nu per iteratie veranderen.</p>
<h2>Waarom eigenwaarden afsplitsen</h2>
<ol>
<li>Goede verschuivingen benaderen precies \(\ell\) eigenwaarden. Dan convergeert \(\langle\mathbf q_1^{(k)},\dots,\mathbf q_{m-\ell}^{(k)}\rangle\) snel naar \(\langle x_1,\dots,x_{m-\ell}\rangle\).</li>
<li>Volgens Stelling 9.2.4 wordt \(A^{(k)}\) dan bijna blok-bovendriehoeks. Rechtsonder splitst een blok van \(\ell\times\ell\) af.</li>
<li>De eigenwaarden van dat blok zijn nog betere schattingen. Gebruik ze als <b>nieuwe verschuivingen</b>. Dat versnelt de convergentie nog.</li>
</ol>
<p>Zo versterken de stappen elkaar: een betere schatting geeft een kleiner element onder de diagonaal, en dat geeft weer een betere schatting. Ook zonder goede schattingen vooraf leidt die keuze, met \(\ell=1\) of \(\ell=2\), bijna altijd tot het afsplitsen van eigenwaarden.</p>
<h2>Algoritme 9</h2></div>`,
    );
    root.appendChild(
      ui.algo(
        "Algoritme 9 · Impliciet verschoven QR-algoritme, afsplitsen van eigenwaarden",
        [
          "input Hessenberg-matrix A⁽⁰⁾ ∈ ℂ^{m×m}, ℓ ∈ ℕ met ℓ < m, tolerantie ϵ > 0",
          "for k = 1, 2, … do",
          "    bepaal A⁽ᵏ⁾ = [aᵢⱼ] uit A⁽ᵏ⁻¹⁾ met de procedure van §9.2.2.2",
          "    if |a₂₁| < ϵ‖A‖_F ∨ |a₃₂| < ϵ‖A‖_F ∨ … ∨ |a_{m,m−1}| < ϵ‖A‖_F then",
          "        break",
          "    end if",
          "end for",
        ],
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Regel 4 stopt zodra een element net onder de diagonaal verwaarloosbaar klein is tegenover \(A\). Ze kijkt naar al die elementen, want het afgesplitste blok kan ook kleiner of groter zijn dan \(\ell\times\ell\). Na het afsplitsen behandel je de twee diagonale blokken apart.</p>
<ul>
<li>Is een blok \(\ell\times\ell\) of kleiner, bereken zijn eigenwaarden dan rechtstreeks.</li>
<li>Is het groter, pas dan Algoritme 9 toe op dat blok.</li>
</ul>
<h2>Voorbeeld 9.8</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De matrix uit Voorbeeld 9.7, met \(\ell=1\). De eerste iteratie deden we daar al.</p>
<p>Je splitst telkens één eigenwaarde af, en houdt een kleinere matrix over.</p>
${kettingFiguur()}
<h4>1. Splits de eerste eigenwaarde af</h4>
<p>De verschuiving is telkens het element rechtsonder. Ze komt snel dichter bij \(2\), en het element op positie \((4,3)\) wordt snel klein.</p>
<div class="scroll-x"><table class="data" aria-label="De verschuiving en het element (4,3) per iteratie"><thead><tr><th>\(k\)</th><th>verschuiving \(\rho^{(k)}\)</th><th>\(|a_{43}|\) na de stap</th></tr></thead><tbody>
<tr><td>1</td><td>2.37598</td><td>\(3.2\cdot10^{-1}\)</td></tr>
<tr><td>2</td><td>2.33891</td><td>\(2.7\cdot10^{-1}\)</td></tr>
<tr><td>3</td><td>1.96453</td><td>\(8.9\cdot10^{-3}\)</td></tr>
<tr><td>4</td><td>1.99544</td><td>\(3.6\cdot10^{-5}\)</td></tr>
<tr><td>5</td><td>1.99998</td><td>\(6.5\cdot10^{-10}\)</td></tr>
<tr><td>6</td><td>2.00000</td><td>\(1.9\cdot10^{-19}\)</td></tr></tbody></table></div>
<p>Na zes iteraties is dat element nul op machineprecisie.</p>
$$A^{(6)}=\left[\begin{array}{ccc|c}4.9997&-0.17576&-3.1907&5.8076\\-0.014977&0.86702&5.9211&-4.6191\\0&-0.048244&3.1333&-0.59405\\\hline0&0&1.9477\cdot10^{-19}&2.0000\end{array}\right] \tag{9.19}$$
<figure class="fig-plot">${fig98()}<figcaption>Vanaf stap 3 verdubbelt de exponent ongeveer per stap: \(-2\), \(-4\), \(-9\), \(-19\). Dat wijst op kwadratische convergentie naar nul.</figcaption></figure>
<p>Je vindt de eigenwaarde \(2\).</p>
<h4>2. Ga verder met het \(3\times3\) blok linksboven</h4>
<p>Noem dat blok \(B^{(0)}\). Na vier iteraties splitst de eigenwaarde \(3\) af. Dat gaat sneller, want de eerste zes iteraties hebben ook dit blok al verbeterd.</p>
$$B^{(4)}=\left[\begin{array}{cc|c}5.0003&-0.22910&3.2142\\0.0047652&0.99973&-5.9543\\\hline0&4.4834\cdot10^{-20}&3.0000\end{array}\right] \tag{9.20}$$
<h4>3. Ga verder met het \(2\times2\) blok linksboven</h4>
<p>Noem dat blok \(C^{(0)}\). Eén iteratie volstaat.</p>
$$C^{(1)}=\left[\begin{array}{c|c}5.0000&-0.23386\\\hline1.5443\cdot10^{-15}&1.0000\end{array}\right]$$
<p><b>Besluit.</b> Het spectrum van de matrix (9.14) is \(\{1,2,3,5\}\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Complexe eigenwaarden en \(\ell=2\)</h2>
<p>Een reële niet-symmetrische matrix kan paren van complex toegevoegde eigenwaarden hebben, zoals \(-1\pm i\). Een reële verschuiving \(\rho\) ligt altijd even ver van beide.</p>
${paarFiguur()}
<p>Dus is \(|p(\lambda)|=|p(\bar\lambda)|\), en geen van de twee kan apart achteraan komen.</p>
<ul>
<li>Met \(\ell=1\) is de verschuiving reëel. Een eigenwaarde van zo'n paar splits je dan niet af.</li>
<li>Met een complexe verschuiving lukt dat wel, maar dan moet je verder complex rekenen. Je buit ook niet uit dat het spectrum symmetrisch is ten opzichte van de reële as.</li>
<li>Met \(\ell=2\) of hoger blijf je reëel rekenen. Je splitst een \(2\times2\) blok af, met twee reële eigenwaarden of een complex toegevoegd paar.</li>
</ul>
<h2>Voorbeeld 9.9</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(\ell=2\) en een matrix die al in Hessenberg-vorm staat.</p>
$$A^{(0)}=\begin{bmatrix}-5.4499&1.0553&-1.1841&-0.30171&2.7492\\-41.239&8.9965&-16.655&1.1153&11.521\\0&0.79402&-1.0598&2.6791&4.3793\\0&0&-1.4016&-1.6771&-10.108\\0&0&0&0.71803&5.1902\end{bmatrix}$$
<h4>1. Eerst splitst één eigenwaarde af</h4>
$$A^{(5)}=\left[\begin{array}{cccc|c}0.051655&-24.177&-1.6917&-38.503&-9.6964\\0.53419&3.9335&1.9082&8.0128&-8.3983\\0&0.12689&-0.30737&4.4849&5.4575\\0&0&-0.33862&-1.6777&2.8893\\\hline0&0&0&4.9304\cdot10^{-31}&4.0000\end{array}\right]$$
<p>Je vindt de eigenwaarde \(4\).</p>
<h4>2. Dan splitst een \(2\times2\) blok af</h4>
<p>Pas Algoritme 9 toe op het \(4\times4\) blok linksboven, \(B^{(0)}\).</p>
$$B^{(3)}=\left[\begin{array}{cc|cc}8.1385&-22.717&38.899&-2.2871\\2.0548&-4.1385&5.6530&1.2135\\\hline0&-2.8442\cdot10^{-20}&-1.6932&0.34768\\0&0&-4.2581&-0.30684\end{array}\right]$$
<p>De eigenwaarden van een \(2\times2\) blok vind je rechtstreeks, met \(\lambda^2-(\text{spoor})\lambda+\det=0\).</p>
<ul>
<li>Rechtsonder is het spoor \(-2\) en de determinant \(2\), dus \(\lambda=-1\pm i\).</li>
<li>Linksboven is het spoor \(4\) en de determinant \(13\), dus \(\lambda=2\pm3i\).</li>
</ul>
<h4>3. Waarom eerst maar één?</h4>
<p>De twee verschuivingen zijn allebei reëel, of ze vormen een complex toegevoegd paar. De matrix heeft maar één reële eigenwaarde. Twee reële verschuivingen kunnen dus nooit twee eigenwaarden tegelijk goed benaderen.</p>
<p><b>Besluit.</b> De eigenwaarden van \(A\) zijn \(\{4,\,-1\pm i,\,2\pm3i\}\), berekend met enkel reële matrices.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p><b>Opmerking 9.4.</b> In Stelling 9.2.5 zijn alle elementen net onder de diagonaal van \(A^{(k)}\) verschillend van nul. Is dat niet zo, dan is \(A^{(k)}\) een blokdriehoeksmatrix, en kan je het probleem meteen opsplitsen.</p>
<h2>Rekenkost</h2>
<div class="scroll-x"><table class="overview"><thead><tr><th>onderdeel</th><th>bewerkingen</th></tr></thead><tbody>
<tr><td>reductie tot Hessenberg-vorm (Algoritme 8, enkel \(H\))</td><td>\(\approx\tfrac{10}3m^3\)</td></tr>
<tr><td>één iteratie van Algoritme 9</td><td>\(\approx6(\ell+1)m^2\)</td></tr>
</tbody></table></div>
<p>Per eigenwaarde zijn er meestal maar enkele iteraties nodig, en er zijn \(m\) eigenwaarden. Dat geeft ongeveer \(m\) keer \(\mathcal O(m^2)\), dus \(\mathcal O(m^3)\) in totaal. De matrices worden bovendien steeds kleiner. In de praktijk gedraagt het geheel zich daarom als een directe methode, al is het in principe iteratief.</p>
<h2>Eigenvectoren</h2>
<p>Van een (blok-)bovendriehoeksmatrix kan je de eigenvectoren efficiënt berekenen. Pas daarop alle orthogonale transformaties in omgekeerde volgorde toe, dan heb je de eigenvectoren in de oorspronkelijke basis.</p>
<p>Let op, dan moet je elke transformatie na het afsplitsen uitvoeren op de volledige matrix. Ze raakt ook de blokken naast de diagonaal.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom splitst Algoritme 9 met \\(\\ell=2\\) in Voorbeeld 9.9 eerst maar één eigenwaarde af?",
      opts: [
        "Omdat de tolerantie te groot is",
        "Omdat de matrix maar één reële eigenwaarde heeft, zodat twee reële verschuivingen nooit twee eigenwaarden tegelijk goed benaderen",
        "Omdat \\(\\ell=2\\) enkel werkt voor symmetrische matrices",
      ],
      correct: 1,
      why: "De twee verschuivingen zijn reëel of een complex toegevoegd paar. De andere eigenwaarden komen in complexe paren, dus een reëel paar verschuivingen benadert er hoogstens één goed.",
    });
  },
});
