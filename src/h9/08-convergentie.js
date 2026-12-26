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

lessons.push({
  id: "h9-convergentie",
  title: "Waarom extreme eigenwaarden eerst?",
  lead: "Welke eigenwaarden vindt Arnoldi het eerst? De goed gescheiden eigenwaarden aan de rand van het spectrum. Twee stellingen verklaren waarom.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Twee kenmerken</h2>
<ul>
<li><b>De fout daalt kwalitatief lineair.</b> Uiteindelijk neemt de fout op een Ritz-waarde elke iteratie met een constante factor af. Strikt genomen is dat geen lineaire convergentie, want na \(m-1\) stappen zijn de Ritz-waarden al exact. In de praktijk stop je veel vroeger. Vaak haalt een aantal Ritz-waarden al na \(k\ll m\) iteraties een residu van de orde van de machineprecisie.</li>
<li><b>Extreme eigenwaarden komen eerst.</b> Dat zijn goed gescheiden eigenwaarden aan de rand van het spectrum. Ze zijn niet noodzakelijk het grootst in modulus.</li>
</ul>
<p>Een volledige analyse is te technisch voor deze cursus. De twee stellingen hieronder verklaren wel het tweede kenmerk.</p>
<h2>Invariantie voor verschuivingen</h2></div>`,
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
      P(tex`<p>Trek \(\sigma Q_k\) af van beide leden van (9.8).</p>
$$(A-\sigma I)Q_k=Q_k(H_k-\sigma I)+q_{k+1}e_k^Th_{k+1,k}$$
<p>Dat is een recursiebetrekking voor het paar \((A-\sigma I,b)\), met de Hessenberg-matrix \(H_k-\sigma I\).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>De meetkundige reden is dat beide paren dezelfde Krylov-ruimten opbouwen. Een verschuiving verandert de eigenvectoren niet, enkel de eigenwaarden.</p>
$$\mathcal K_k(A-\sigma I,b)=\mathcal K_k(A,b),\qquad k=1,\dots,m$$
<h2>Voorbeeld 9.4</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> Een reële symmetrische \(A\) met eigenwaarden tussen \(\lambda_{\min}\) en \(\lambda_{\max}\), en \(0\lt\lambda_{\min}\lt\lambda_{\max}\). Denk aan eigenwaarden tussen \(1\) en \(10\).</p>
<h4>1. De methode van de machten hangt af van de matrix</h4>
<div class="scroll-x"><table class="overview"><thead><tr><th>matrix</th><th>eigenwaarden</th><th>grootste modulus</th><th>vindt</th></tr></thead><tbody>
<tr><td>\(A\)</td><td>\(1\) tot \(10\)</td><td>\(10\)</td><td>\(\lambda_{\max}\)</td></tr>
<tr><td>\(A-10I\)</td><td>\(-9\) tot \(0\)</td><td>\(|{-9}|=9\)</td><td>\(\lambda_{\min}\)</td></tr>
</tbody></table></div>
<h4>2. Arnoldi niet</h4>
<p>Arnoldi veralgemeent de methode van de machten. Op \(A\) verwacht je dus snel \(\lambda_{\max}\), en op \(A-10I\) snel \(\lambda_{\min}\). Volgens Stelling 9.1.2 is dat dezelfde berekening.</p>
<p><b>Besluit.</b> Arnoldi vindt beide uiteinden van het spectrum snel. Het maakt geen onderscheid tussen \(\lambda_{\min}\) en \(\lambda_{\max}\). De methode van de machten en deelruimte-iteratie doen dat wel.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Verband met veeltermbenadering</h2>
<p>Een veelterm is <b>monisch</b> als de coëfficiënt bij de hoogste macht 1 is.</p></div>`,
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
      P(tex`
<p>Voer je \(m\) iteraties van het algoritme uit, dan wordt (9.8) gelijk aan \(AQ_m=Q_mH_m\), met \(Q_m\) unitair. Neem verder \(k\lt m\).</p>
<p><b>Herformuleer als kleinste kwadraten.</b> Voor \(p\in\mathcal M_k\) is \(p(A)b=A^kb\) plus een combinatie van \(b,Ab,\ldots,A^{k-1}b\). Omdat \(\mathcal R(Q_k)=\langle b,Ab,\ldots,A^{k-1}b\rangle\), kan je die combinatie schrijven als \(Q_kz\). Noem nu \(y=-z\). Dan is \(p(A)b=A^kb+Q_kz=A^kb-Q_ky\), met \(y\in\mathbb C^k\) uniek bepaald door \(p\). Het minteken verandert dus niets, het geeft enkel de gewone vorm van kleinste kwadraten: doel min benadering. Dus wordt (9.10)</p>
$$\min_{y\in\mathbb C^k}\|A^kb-Q_ky\|_2 .$$
<p>\(Q_k\) heeft volle kolomrang, dus de oplossing is uniek.</p>
<p><b>Neem de kandidaat.</b> Noem \(\hat p\) de karakteristieke veelterm van \(H_k\), en kies \(\hat y\) zodat \(\hat p(A)b=A^kb-Q_k\hat y\). Volgens ${ui.term('cayley', 'Cayley-Hamilton')} is \(\hat p(H_k)=0\). Daaruit volgt</p>
$$Q_k^*Q_m\,\hat p(H_m)\,Q_m^*b=0. \tag{9.11}$$
<p>Waarom? Er geldt \(Q_k^*Q_m=[I_k\ \ 0]\), en \(Q_m^*b\) is een veelvoud van de eerste eenheidsvector. Het linkerlid geeft dus, op een constante na, de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_m)\). Die komen overeen met de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_k)\), en die zijn nul.</p>
<p><b>Het residu staat loodrecht.</b> Uit (9.11) volgt</p>
$$Q_k^*\bigl(\hat p(Q_mH_mQ_m^*)\,b\bigr)=Q_k^*\bigl(\hat p(A)\,b\bigr)=0,$$
<p>dus \(Q_k^*(A^kb-Q_k\hat y)=0\). Volgens Stelling 2.4.1 is \(\hat y\) dan de oplossing van het kleinste-kwadratenprobleem.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Met (9.3) kan je (9.10) herschrijven als</p>
$$\min_{p\in\mathcal M_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}b\right\|_2 . \tag{9.12}$$
<p>Arnoldi zoekt dus een monische veelterm van graad \(k\) die \(|p(\lambda_i)|\) klein maakt voor alle \(i\). Dat lukt door het spectrum zo goed mogelijk af te dekken met de \(k\) nulpunten, de Ritz-waarden.</p>
<ul>
<li>Een <b>losse eigenwaarde aan de rand</b> vraagt een nulpunt er vlak bij, want buiten de nulpunten groeit een monische veelterm snel.</li>
<li>Voor een <b>dichte groep</b> volstaat het om de nulpunten over de groep te verspreiden.</li>
</ul>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\) en \(k=2\). Dan is \(p(A)b=[p(1)\ \ p(2)\ \ p(3)\ \ p(4)]^T\).</p>
<h4>1. Nulpunten op twee eigenwaarden</h4>
<p>Neem \(p(z)=(z-1)(z-4)\).</p>
$$p(A)b=[0\ \ {-2}\ \ {-2}\ \ 0]^T,\qquad\|p(A)b\|_2=\sqrt{8}\approx2.83$$
<h4>2. Nulpunten in de Ritz-waarden</h4>
<p>Neem \(p(z)=\det(zI-H_2)=z^2-5z+5\), met nulpunten \(1.38\) en \(3.62\).</p>
$$p(A)b=[1\ \ {-1}\ \ {-1}\ \ 1]^T,\qquad\|p(A)b\|_2=2$$
<figure class="fig-plot">${figMonisch()}<figcaption>De bolletjes zijn de elementen \(p(1),\dots,p(4)\) van \(p(A)b\).</figcaption></figure>
<p><b>Besluit.</b> Het is beter om \(|p|\) overal klein te houden dan enkele eigenwaarden exact te raken. De karakteristieke veelterm van \(H_2\) doet dat het best.</p>`),
    );
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.5</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De matrix uit Voorbeeld 9.3, met losse eigenwaarden \(2.5\) en \(3\) en een groep tussen \(0\) en \(2\). Neem \(k=10\).</p>
<h4>1. Waar leg je tien nulpunten?</h4>
<ul>
<li>Eén dicht bij \(3\) en één dicht bij \(2.5\).</li>
<li>De andere acht verspreid over \([0,2]\), zoals Chebyshev-punten. Dan is \(|p(z)|\) daar uniform klein.</li>
</ul>
<h4>2. Vergelijk met de Ritz-waarden</h4>
<figure class="fig-plot">${fig91()}<figcaption>Figuur 9.1. De karakteristieke veelterm van \(H_{10}\), met de Ritz-waarden als bolletjes.</figcaption></figure>
<p><b>Besluit.</b> De Ritz-waarden liggen precies op die plaatsen. Na tien iteraties geeft Arnoldi dus goede benaderingen van \(2.5\) en \(3\), en Ritz-waarden verspreid over de groep.</p>`),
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
