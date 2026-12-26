/* =====================================================================
   Hoofdstuk 9 · stap 8: Convergentie-eigenschappen (§9.1.3.4)
   ===================================================================== */

/* Figuur 9.1: karakteristieke veelterm van H_10 voor Voorbeeld 9.3, met de Ritz-waarden */
function fig91() {
  const R = getRitz93(),
    k = 10,
    a = R.alpha.slice(0, k),
    bb = R.beta.slice(0, k - 1),
    pts = [];
  for (let i = 0; i <= 500; i++) {
    const z = (3.1 * i) / 500;
    pts.push([z, Math.max(-12, Math.min(12, LA.charPolyTri(a, bb, z)))]);
  }
  return ui.plot({
    x: [0, 3.1],
    y: [-10, 10],
    xlabel: "z",
    ylabel: "p₁₀(z)",
    height: 240,
    series: [
      { pts, width: 2.2 },
      {
        pts: R.sets[k].map((r) => [r, 0]),
        noLine: true,
        marker: true,
        color: "var(--warm)",
        r: 4.5,
      },
    ],
  });
}

/* figuur bij Stelling 9.1.3: twee monische veeltermen van graad 2 en hun waarden in 1, 2, 3, 4 */
function figMonisch() {
  const p1 = (z) => (z - 1) * (z - 4), p2 = (z) => z * z - 5 * z + 5;
  const kromme = (p) => Array.from({ length: 81 }, (_, i) => [0.5 + i * 0.05, p(0.5 + i * 0.05)]);
  const punten = (p) => [1, 2, 3, 4].map((z) => [z, p(z)]);
  return ui.plot({
    x: [0.5, 4.5],
    y: [-2.5, 3],
    width: 560,
    height: 260,
    xlabel: "z",
    aria: "twee monische veeltermen van graad 2 en hun waarden in de eigenwaarden 1, 2, 3, 4",
    series: [
      { pts: kromme(p1), color: "var(--hot)", dash: "6 4", label: "(z − 1)(z − 4), norm 2.83" },
      { pts: kromme(p2), color: "var(--accent)", label: "z² − 5z + 5 (uit H₂), norm 2" },
      { pts: punten(p1), color: "var(--hot)", noLine: true, marker: true },
      { pts: punten(p2), color: "var(--accent)", noLine: true, marker: true },
    ],
  });
}

/* kleine hulpmiddelen voor de getekende figuren van deze stap */
const cvTekst = (x, y, t, kl, anker) => `<text x="${x}" y="${y}" text-anchor="${anker || "middle"}" style="fill:${kl};font-size:13px;font-weight:700">${t}</text>`;
const cvLijn = (x1, y1, x2, y2, stijl) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--line);stroke-width:2;${stijl || ""}"/>`;
const cvStip = (x, y, r, kl) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${kl}"/>`;
const cvSvg = (h, aria, inhoud) => `<svg viewBox="0 0 480 ${h}" role="img" aria-label="${aria}" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">${inhoud}</svg>`;

/* het spectrum van Voorbeeld 9.3: een dichte groep en twee losse eigenwaarden */
function spectrumFiguur() {
  const X = (z) => 50 + z * 125, y = 50;
  let h = cvLijn(X(-0.15), y, X(3.2), y);
  for (let i = 0; i <= 40; i++) h += cvLijn(X(i * 0.05), y - 9, X(i * 0.05), y + 9, "stroke:var(--accent);stroke-width:1.5");
  h += [2.5, 3].map((z) => cvStip(X(z), y, 6, "var(--warm)")).join("");
  h += [0, 1, 2, 2.5, 3].map((z) => cvTekst(X(z), y + 28, z, "var(--muted)")).join("");
  return cvSvg(88, "een dichte groep eigenwaarden tussen 0 en 2, en losse eigenwaarden in 2.5 en 3",
    h + cvTekst(X(1), 26, "dichte groep: traag", "var(--accent)") + cvTekst(X(2.75), 26, "los: snel", "var(--warm)"));
}

/* Ritz-waarden na 4 stappen voor diag(1, ..., 10) en voor dezelfde matrix min 10I */
function verschuifFiguur() {
  const ritz = [1.2826, 3.8528, 7.1472, 9.7174], X = (z) => 95 + (z - 1) * 40;
  let h = "";
  [["A", 0, 34], ["A − 10I", 10, 104]].forEach(([naam, s, y]) => {
    h += cvTekst(8, y + 5, naam, "var(--muted)", "start") + cvLijn(X(0.6), y, X(10.4), y);
    for (let z = 1; z <= 10; z++) h += cvLijn(X(z), y - 8, X(z), y + 8, "stroke:var(--accent)") + cvTekst(X(z), y + 26, String(z - s).replace("-", "−"), "var(--muted)");
    h += ritz.map((r) => cvStip(X(r), y, 5.5, "var(--warm)")).join("");
  });
  return cvSvg(166, "de Ritz-waarden liggen voor A en voor A min 10I op dezelfde plaats tussen de eigenwaarden",
    h + cvLijn(130, 154, 130, 142, "stroke:var(--accent)") + cvTekst(138, 153, "eigenwaarde", "var(--accent)", "start")
    + cvStip(262, 148, 5.5, "var(--warm)") + cvTekst(274, 153, "Ritz-waarde (k = 4)", "var(--warm)", "start"));
}

/* het residu staat loodrecht op de Krylov-ruimte */
function loodrechtFiguur() {
  const O = [90, 140], V = [300, 140], D = [300, 34];
  const pijl = (a, b, kl) => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]), p = (u) => `${(b[0] - 11 * Math.cos(t + u)).toFixed(1)},${(b[1] - 11 * Math.sin(t + u)).toFixed(1)}`;
    return cvLijn(a[0], a[1], b[0] - 7 * Math.cos(t), b[1] - 7 * Math.sin(t), `stroke:${kl};stroke-width:2.6`) + `<polygon points="${b[0]},${b[1]} ${p(0.45)} ${p(-0.45)}" style="fill:${kl}"/>`;
  };
  return cvSvg(186, "het doel, zijn beste benadering in de Krylov-ruimte en het residu dat er loodrecht op staat",
    `<polygon points="30,168 370,168 440,112 100,112" style="fill:var(--accent);fill-opacity:0.12;stroke:var(--accent)"/>`
    + `<polyline points="288,140 288,128 300,128" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>`
    + pijl(O, V, "var(--accent)") + pijl(O, D, "var(--warm)") + pijl(V, D, "var(--hot)")
    + cvTekst(180, 74, "Aᵏb", "var(--warm)") + cvTekst(200, 158, "Qₖŷ", "var(--accent)")
    + cvTekst(312, 82, "residu p̂(A)b", "var(--hot)", "start") + cvTekst(372, 132, "R(Qₖ)", "var(--accent)"));
}

/* e₁, H e₁, H² e₁ voor een Hessenberg-matrix: per vermenigvuldiging één rij erbij (m = 5, k = 2) */
function patroonFiguur() {
  const s = 22;
  let h = "";
  ["e₁", "H e₁", "H² e₁"].forEach((naam, j) => {
    const x = 90 + j * 90;
    for (let i = 0; i < 5; i++) h += `<rect x="${x}" y="${30 + i * s}" width="${s}" height="${s}" style="fill:${i <= j ? (i < 2 ? "var(--accent)" : "var(--warm)") : "none"};fill-opacity:0.55;stroke:var(--line);stroke-width:1.5"/>`;
    h += cvTekst(x + s / 2, 20, naam, "var(--muted)");
  });
  return cvSvg(150, "de eerste kolom van de machten van H krijgt er per macht hoogstens één niet-nul element bij",
    h + cvLijn(74, 74, 456, 74, "stroke:var(--muted);stroke-dasharray:5 4")
    + cvTekst(310, 57, "eerste k = 2 rijen", "var(--accent)", "start") + cvTekst(310, 95, "komt pas bij macht k", "var(--warm)", "start"));
}

lessons.push({
  id: "h9-convergentie",
  title: "Waarom extreme eigenwaarden eerst?",
  lead: "Welke eigenwaarden vindt Arnoldi het eerst? De goed gescheiden eigenwaarden aan de rand van het spectrum. Twee stellingen verklaren waarom.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Twee kenmerken</h2>
<p>Arnoldi geeft in elke stap \(k\) Ritz-waarden. Welke daarvan liggen het eerst goed?</p>
<p><b>1. Extreme eigenwaarden komen eerst.</b> Dat zijn eigenwaarden die aan de rand van het spectrum liggen en goed gescheiden zijn van de rest. Ze zijn niet noodzakelijk het grootst in modulus. Hieronder zie je het spectrum van Voorbeeld 9.3.</p>
${spectrumFiguur()}
<p>Ook \(0\) ligt aan de rand, maar niet los: de volgende eigenwaarde ligt er vlak naast. Daarom vindt Arnoldi \(0\) veel trager dan \(3\).</p>
<p><b>2. De fout daalt kwalitatief lineair.</b> Uiteindelijk neemt de fout op een Ritz-waarde in elke iteratie met een constante factor af. Vaak heeft een aantal Ritz-waarden al na \(k\ll m\) iteraties een residu van de orde van de machineprecisie.</p>
<p>Strikt genomen is dat geen lineaire convergentie. Dat begrip gaat over \(k\to\infty\), terwijl de Ritz-waarden hier na een eindig aantal stappen al exact zijn.</p>
<p>Een volledige analyse is te technisch voor deze cursus. Twee stellingen verklaren wel het eerste kenmerk:</p>
<ul>
<li><b>Stelling 9.1.2</b> zegt waarom de modulus geen rol speelt.</li>
<li><b>Stelling 9.1.3</b> zegt waarom losse eigenwaarden aan de rand voorgaan.</li>
</ul>
<h2>Invariantie voor verschuivingen</h2>
<p>Trek je \(\sigma\) af van alle eigenwaarden, dan schuiven de Ritz-waarden gewoon mee.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.1.2",
        tex`<p>Geeft Arnoldi op het paar \((A,b)\) in de \(k\)-de iteratie, met \(k\in\{1,\dots,m\}\), de Ritz-waarden \(r_1^{(k)},\dots,r_k^{(k)}\), dan geeft Arnoldi op het paar \((A-\sigma I,b)\), met \(\sigma\in\mathbb C\), de verschoven Ritz-waarden \(r_1^{(k)}-\sigma,\dots,r_k^{(k)}-\sigma\).</p>`,
        "invariantie voor verschuivingen",
      ),
    );
    add(
      root,
      P(tex`<p>Vertrek van (9.8), \(AQ_k=Q_kH_k+q_{k+1}e_k^Th_{k+1,k}\), en trek van beide leden \(\sigma Q_k\) af.</p>
$$(A-\sigma I)Q_k=Q_k(H_k-\sigma I)+q_{k+1}e_k^Th_{k+1,k}$$
<p>Dat is opnieuw een betrekking van de vorm (9.8), nu voor het paar \((A-\sigma I,b)\). De basis \(Q_k\) is dezelfde, en de Hessenberg-matrix is \(H_k-\sigma I\). Haar eigenwaarden zijn die van \(H_k\), min \(\sigma\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>De meetkundige reden is dat beide paren dezelfde Krylov-ruimten opbouwen.</p>
$$\mathcal K_k(A-\sigma I,b)=\mathcal K_k(A,b),\qquad k=1,\dots,m$$
<p>Voor \(k=2\) zie je dat meteen: \((A-\sigma I)b=Ab-\sigma b\) is een combinatie van \(b\) en \(Ab\). Een verschuiving verandert ook de eigenvectoren niet, enkel de eigenwaarden.</p>
<h2>Voorbeeld 9.4</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een reële symmetrische \(A\) met eigenwaarden tussen \(\lambda_{\min}\) en \(\lambda_{\max}\), en \(0\lt\lambda_{\min}\lt\lambda_{\max}\). We nemen hier \(A=\operatorname{diag}(1,2,\ldots,10)\), \(b\) met enkel enen en \(\sigma=10\).</p>
<h4>1. De methode van de machten hangt af van de verschuiving</h4>
<p>Die methode vindt de eigenwaarde met de grootste modulus.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th>matrix</th><th>eigenwaarden</th><th>grootste modulus</th><th>vindt</th></tr></thead><tbody>
<tr><td>\(A\)</td><td>\(1\) tot \(10\)</td><td>\(10\)</td><td>\(\lambda_{\max}\)</td></tr>
<tr><td>\(A-10I\)</td><td>\(-9\) tot \(0\)</td><td>\(|{-9}|=9\)</td><td>\(\lambda_{\min}\)</td></tr>
</tbody></table></div>
<h4>2. Arnoldi niet</h4>
<p>Arnoldi veralgemeent de methode van de machten. Je verwacht dus dat het op \(A\) snel \(\lambda_{\max}\) vindt, en op \(A-10I\) snel \(\lambda_{\min}\). Maar volgens Stelling 9.1.2 is dat dezelfde berekening, dus vindt het telkens allebei.</p>
<h4>3. Controleer na vier stappen</h4>
<p>De Ritz-waarden van \(A\) zijn \(1.28\), \(3.85\), \(7.15\) en \(9.72\). Die van \(A-10I\) zijn precies \(10\) kleiner.</p>
${verschuifFiguur()}
<p>De buitenste twee liggen even dicht bij \(\lambda_{\min}\) als bij \(\lambda_{\max}\).</p>
<p><b>Besluit.</b> Arnoldi maakt geen onderscheid tussen \(\lambda_{\min}\) en \(\lambda_{\max}\). De methode van de machten en deelruimte-iteratie doen dat wel.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Verband met veeltermbenadering</h2>
<p>Elke vector in een Krylov-ruimte is een veelterm in \(A\) maal \(b\), bijvoorbeeld \(A^2b-5Ab+5b=p(A)b\) met \(p(z)=z^2-5z+5\). Je kan Arnoldi dus ook bekijken als een zoektocht naar een goede veelterm.</p>
<p>Een veelterm is <b>monisch</b> als de coëfficiënt bij de hoogste macht 1 is. Zonder die eis zou \(p=0\) altijd de kleinste zijn.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.1.3",
        tex`<p>Veronderstel dat de Arnoldi-iteratie niet afbreekt, en neem \(Q_k\) en \(H_k\) zoals in (9.8). Dan is de karakteristieke veelterm van \(H_k\), met \(k\in\{1,\dots,m\}\), de unieke minimizer van</p>
$$\min_{p\in\mathcal M_k}\|p(A)b\|_2, \tag{9.10}$$
<p>met \(\mathcal M_k\) de verzameling van alle monische veeltermen van graad \(k\).</p>`,
        "relatie met veeltermbenadering",
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>De nulpunten van die veelterm zijn de eigenwaarden van \(H_k\), dus de <b>Ritz-waarden</b>. Arnoldi legt de \(k\) nulpunten zo dat \(p(A)b\) zo klein mogelijk is.</p>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\) en \(k=2\).</p>
<p><b>Gevraagd.</b> Welke veelterm \(p(z)=z^2+c_1z+c_0\) maakt \(\|p(A)b\|_2\) zo klein mogelijk? Je mag dus twee nulpunten kiezen, maar er zijn vier eigenwaarden.</p>
<h4>1. Wat is \(p(A)b\)?</h4>
<p>\(A\) is diagonaal, dus \(p(A)\) heeft \(p(1),p(2),p(3),p(4)\) op de diagonaal. Maal \(b\), met enkel enen, geeft</p>
$$p(A)b=\begin{bmatrix}p(1)\\p(2)\\p(3)\\p(4)\end{bmatrix},\qquad\|p(A)b\|_2^2=p(1)^2+p(2)^2+p(3)^2+p(4)^2.$$
<p>Je zoekt dus een \(p\) die in de vier eigenwaarden samen klein is.</p>
<h4>2. Poging: nulpunten op twee eigenwaarden</h4>
<p>Leg de nulpunten op \(1\) en \(4\), dus \(p(z)=(z-1)(z-4)\). Daar is \(p\) nul, maar in \(2\) en \(3\) niet.</p>
<h4>3. De keuze van Arnoldi: nulpunten in de Ritz-waarden</h4>
<p>Twee stappen Arnoldi geven</p>
$$H_2=\begin{bmatrix}2.5&\sqrt{1.25}\\\sqrt{1.25}&2.5\end{bmatrix},\qquad\det(zI-H_2)=(z-2.5)^2-1.25=z^2-5z+5.$$
<p>De nulpunten zijn de Ritz-waarden \(1.38\) en \(3.62\). Ze vallen met geen enkele eigenwaarde samen.</p>
<h4>4. Vergelijk</h4>
<div class="scroll-x"><table class="data" aria-label="De waarden van beide veeltermen in de vier eigenwaarden"><thead><tr><th>\(p(z)\)</th><th>\(p(1)\)</th><th>\(p(2)\)</th><th>\(p(3)\)</th><th>\(p(4)\)</th><th>som van kwadraten</th><th>norm</th></tr></thead><tbody>
<tr><td>\((z-1)(z-4)\)</td><td>0</td><td>−2</td><td>−2</td><td>0</td><td>8</td><td>2.83</td></tr>
<tr><td>\(z^2-5z+5\)</td><td>1</td><td>−1</td><td>−1</td><td>1</td><td>4</td><td><b>2</b></td></tr></tbody></table></div>
<figure class="fig-plot">${figMonisch()}<figcaption>De bolletjes zijn de waarden in de eigenwaarden \(1,2,3,4\). Hoe dichter ze samen bij \(0\) liggen, hoe kleiner de norm. Op de volle lijn raken ze \(0\) nergens, maar liggen ze er telkens maar \(1\) vandaan.</figcaption></figure>
<h4>5. Kan het nog beter?</h4>
<p>Nee. Het residu \(p(A)b=[1\ \ {-1}\ \ {-1}\ \ 1]^T\) staat loodrecht op \(b=[1\ 1\ 1\ 1]^T\) en op \(Ab=[1\ 2\ 3\ 4]^T\):</p>
$$1-1-1+1=0,\qquad1-2-3+4=0.$$
<p>Volgens Stelling 2.4.1 is de afstand dan minimaal: elke andere keuze van \(c_1\) en \(c_0\) telt enkel een combinatie van \(Ab\) en \(b\) op, en maakt de norm groter.</p>
<p><b>Besluit.</b> Twee eigenwaarden exact raken kost te veel in de andere twee. De karakteristieke veelterm van \(H_2\) verdeelt de fout over alle vier en geeft de kleinste norm.</p>`),
    );
    add(root, tex`<div class="prose"><h2>Waarom dat altijd zo is</h2><p>Het bewijs doet in het algemeen wat stap 5 hierboven met getallen deed: tonen dat het residu loodrecht staat.</p></div>`);
    add(
      root,
      P(tex`
<p>Voer je \(m\) iteraties van het algoritme uit, dan wordt (9.8) gelijk aan \(AQ_m=Q_mH_m\), met \(Q_m\) unitair. Neem verder \(k\lt m\).</p>
<p><b>1. Herformuleer als kleinste kwadraten.</b> Voor \(p\in\mathcal M_k\) is \(p(A)b=A^kb\) plus een combinatie van \(b,Ab,\ldots,A^{k-1}b\). Omdat \(\mathcal R(Q_k)=\langle b,Ab,\ldots,A^{k-1}b\rangle\), kan je die combinatie schrijven als \(Q_kz\). Noem \(y=-z\), dan is</p>
$$p(A)b=A^kb+Q_kz=A^kb-Q_ky,$$
<p>met \(y\in\mathbb C^k\) uniek bepaald door \(p\). Het minteken geeft enkel de gewone vorm van kleinste kwadraten: doel min benadering. Dus wordt (9.10)</p>
$$\min_{y\in\mathbb C^k}\|A^kb-Q_ky\|_2 .$$
<p>\(Q_k\) heeft volle kolomrang, dus de oplossing is uniek.</p>
<p><b>2. Neem de kandidaat.</b> Noem \(\hat p\) de karakteristieke veelterm van \(H_k\), en kies \(\hat y\) zodat \(\hat p(A)b=A^kb-Q_k\hat y\). Volgens Stelling 2.4.1 is \(\hat y\) de oplossing als dat residu loodrecht staat op \(\mathcal R(Q_k)\).</p>
${loodrechtFiguur()}
<p>Te bewijzen blijft dus \(Q_k^*\,\hat p(A)b=0\).</p>
<p><b>3. Ga over van \(A\) naar \(H_m\).</b> Uit \(AQ_m=Q_mH_m\) volgt \(A=Q_mH_mQ_m^*\). In een macht valt \(Q_m^*Q_m=I\) telkens weg, bijvoorbeeld \(A^2=Q_mH_mQ_m^*Q_mH_mQ_m^*=Q_mH_m^2Q_m^*\). Dus is \(\hat p(A)=Q_m\,\hat p(H_m)\,Q_m^*\), en moet je tonen dat</p>
$$Q_k^*Q_m\,\hat p(H_m)\,Q_m^*b=0. \tag{9.11}$$
<p><b>4. Lees (9.11) als een stuk van een kolom.</b> De eerste kolom van \(Q_m\) is \(b/\|b\|_2\), dus \(Q_m^*b=\|b\|_2\,e_1\). Verder is \(Q_k^*Q_m=[I_k\ \ 0]\), en dat houdt de eerste \(k\) elementen over. In (9.11) staan dus, op de factor \(\|b\|_2\) na, de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_m)\).</p>
<p><b>5. Die elementen zijn nul.</b> \(H_m\) is een Hessenberg-matrix. Elke vermenigvuldiging met \(H_m\) maakt daarom hoogstens één rij extra niet-nul.</p>
${patroonFiguur()}
<p>Tot en met macht \(k-1\) blijft alles in de eerste \(k\) rijen. Voor de machten \(0\) tot \(k\) hangen de eerste \(k\) elementen dus enkel af van het blok \(H_k\) linksboven. Je vindt er dezelfde getallen als in de eerste kolom van \(\hat p(H_k)\). Volgens ${ui.term('cayley', 'Cayley-Hamilton')} is \(\hat p(H_k)=0\), dus ze zijn allemaal nul.</p>
<p>Daarmee geldt (9.11), en staat het residu loodrecht.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Waar komen de Ritz-waarden terecht?</h2><p>Met (9.3) kan je (9.10) herschrijven als</p>
$$\min_{p\in\mathcal M_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}b\right\|_2 . \tag{9.12}$$
<p>Arnoldi zoekt dus een monische veelterm van graad \(k\) die \(|p(\lambda_i)|\) klein maakt voor alle \(i\). Er zijn maar \(k\) nulpunten voor \(m\) eigenwaarden, dus die moeten goed verdeeld worden.</p>
<ul>
<li>Een <b>losse eigenwaarde aan de rand</b> vraagt een nulpunt er vlak bij, want buiten de nulpunten groeit een monische veelterm snel. Dat nulpunt is een goede Ritz-waarde.</li>
<li>Voor een <b>dichte groep</b> volstaat het om de nulpunten over de groep te verspreiden. Tussen de nulpunten blijft \(|p|\) klein, dus ze hoeven geen enkele eigenwaarde precies te raken.</li>
</ul>
<p>Dat verklaart waarom extreme eigenwaarden eerst komen.</p>
<h2>Voorbeeld 9.5</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De matrix uit Voorbeeld 9.3, met losse eigenwaarden \(2.5\) en \(3\) en een groep tussen \(0\) en \(2\). Neem \(k=10\).</p>
<h4>1. Waar leg je tien nulpunten?</h4>
<ul>
<li>Eén dicht bij \(3\) en één dicht bij \(2.5\).</li>
<li>De andere acht verspreid over \([0,2]\), zoals Chebyshev-punten. Dan is \(|p(z)|\) daar uniform klein.</li>
</ul>
<h4>2. Vergelijk met de Ritz-waarden</h4>
<div class="scroll-x"><table class="data" aria-label="De tien Ritz-waarden na tien iteraties"><thead><tr><th>plaats</th><th>Ritz-waarden voor \(k=10\)</th></tr></thead><tbody>
<tr><td>bij \(3\)</td><td>3.0000</td></tr>
<tr><td>bij \(2.5\)</td><td>2.4996</td></tr>
<tr><td>in de groep</td><td>0.03, 0.16, 0.39, 0.69, 1.03, 1.39, 1.71, 1.94</td></tr></tbody></table></div>
<p>In de groep liggen ze dichter bij elkaar naar de randen toe, zoals bij Chebyshev-punten.</p>
<figure class="fig-plot">${fig91()}<figcaption>Figuur 9.1. De karakteristieke veelterm van \(H_{10}\), met de Ritz-waarden als bolletjes. Op \([0,2]\) blijft ze klein, voorbij \(3\) schiet ze omhoog.</figcaption></figure>
<p><b>Besluit.</b> De Ritz-waarden liggen waar je ze verwacht. Na tien iteraties geeft Arnoldi dus goede benaderingen van \(2.5\) en \(3\), en Ritz-waarden verspreid over de groep.</p>`),
    );
    ui.quiz(root, {
      q: "Een symmetrische matrix heeft eigenwaarden \\(-8\\), een groep in \\([0,1]\\) en \\(5\\). Welke vindt Arnoldi het eerst?",
      opts: [
        "Enkel \\(-8\\), want die is het grootst in modulus",
        "\\(-8\\) en \\(5\\), want beide liggen los aan de rand van het spectrum",
        "De eigenwaarden in de groep, want daar liggen er het meest",
      ],
      correct: 1,
      why: "Arnoldi vindt eerst goed gescheiden eigenwaarden aan de rand van het spectrum. Door Stelling 9.1.2 maakt de modulus niet uit, enkel de ligging ten opzichte van de rest.",
    });
  },
});
