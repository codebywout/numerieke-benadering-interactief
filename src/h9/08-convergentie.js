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

lessons.push({
  id: "h9-convergentie",
  title: "Waarom extreme eigenwaarden eerst?",
  lead: "Welke eigenwaarden vindt Arnoldi het eerst? De goed gescheiden eigenwaarden aan de rand van het spectrum. Twee stellingen verklaren waarom.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Twee kenmerken</h2>
<p>De convergentie van een Ritz-waarde naar een eigenwaarde verloopt kwalitatief lineair. Uiteindelijk neemt de fout in elke iteratie af met een constante factor. Strikt genomen is dat geen lineaire convergentie, want dat is een asymptotische eigenschap. Na \(m-1\) stappen valt de Krylov-ruimte immers samen met \(\mathbb C^m\), of met een \(A\)-invariante deelruimte als de iteratie afbreekt, en dan zijn de Ritz-waarden exact. Het algoritme is wel bedoeld voor grote matrices. Daar bereiken enkele Ritz-waarden meestal al na \(k\ll m\) iteraties een residu van de orde van de machineprecisie.</p>
<p>Arnoldi vindt eerst de <b>extreme eigenwaarden</b>. Dat zijn goed gescheiden eigenwaarden aan de rand van het spectrum. Die liggen niet noodzakelijk het grootst in modulus.</p>
<p>Een volledige analyse is te technisch voor deze cursus. De twee stellingen hieronder geven wel inzicht in het tweede kenmerk.</p>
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
      tex`<div class="prose"><p>Het bewijs is algebraïsch. De meetkundige reden is dat \((A,b)\) en \((A-\sigma I,b)\) dezelfde Krylov-ruimten opbouwen.</p>
$$\mathcal K_k(A-\sigma I,b)=\mathcal K_k(A,b),\qquad k=1,\dots,m$$
<p>Een verschuiving verandert de eigenvectoren niet, enkel de eigenwaarden.</p>
<p>In Voorbeeld 9.4 bekijken we een reële symmetrische matrix \(A\) met alle eigenwaarden tussen \(\lambda_{\min}\) en \(\lambda_{\max}\), met \(0\lt\lambda_{\min}\lt\lambda_{\max}\). Neem als voorbeeld eigenwaarden tussen \(1\) en \(10\).</p>
<p><b>De methode van de machten op \(A\).</b> De eigenwaarde met de grootste absolute waarde is \(10\). De methode vindt dus de eigenvector bij \(\lambda_{\max}=10\), en nooit die bij \(\lambda_{\min}=1\).</p>
<p><b>De methode van de machten op \(A-10I\).</b> Nu liggen de eigenwaarden tussen \(1-10=-9\) en \(10-10=0\). De grootste in absolute waarde is \(-9\), en die hoort bij \(\lambda_{\min}=1\). Op de verschoven matrix vindt de methode dus de eigenvector bij \(\lambda_{\min}\). Welke kant je vindt, hangt dus af van de matrix waarmee je vermenigvuldigt.</p>
<p><b>Arnoldi.</b> Hier speelt die keuze geen rol. Volgens Stelling 9.1.2 bouwen \(A\) en \(A-10I\) dezelfde Krylov-ruimten op, en dus ook dezelfde Ritz-vectoren. Arnoldi op \(A\) doet dus hetzelfde als Arnoldi op \(A-10I\). De eerste vindt snel de eigenvector bij \(\lambda_{\max}\), zoals de methode van de machten op \(A\). De tweede vindt snel die bij \(\lambda_{\min}\), zoals de methode van de machten op \(A-10I\). Omdat het om dezelfde ruimte gaat, vindt Arnoldi beide kanten tegelijk. Het maakt geen onderscheid tussen \(\lambda_{\min}\) en \(\lambda_{\max}\). De methode van de machten en deelruimte-iteratie doen dat wel.</p>
<h2>Verband met veeltermbenadering</h2>
<p>De volgende stelling legt een verband met veeltermbenadering en kleinste kwadraten. Een veelterm is <b>monisch</b> als de coëfficiënt bij de hoogste macht 1 is.</p></div>`,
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
<p><b>Stap 1, een kleinste-kwadratenprobleem.</b> Schrijf \(p(z)=z^k+c_{k-1}z^{k-1}+\dots+c_0\). Dan is</p>\n$$p(A)b=A^kb+\big(c_{k-1}A^{k-1}b+\dots+c_0b\big).$$\n<p>Het stuk tussen haakjes is een willekeurige vector van \(\mathcal K_k(A,b)=\mathcal R(Q_k)\), dus noem het \(-Q_ky\). Zo wordt (9.10)</p>
$$\min_{y\in\mathbb C^k}\|A^kb-Q_ky\|_2 .$$
<p>Volgens Stelling 2.4.1 is de oplossing de \(y\) waarvoor het residu loodrecht staat op \(\mathcal R(Q_k)\). We moeten dus enkel tonen dat de karakteristieke veelterm \(\hat p\) van \(H_k\) zo'n residu geeft, dus dat \(\hat p(A)b\perp\mathcal R(Q_k)\).</p>
<p>Voor \(k=m\) is het resultaat meteen duidelijk: \(Q_m\) is unitair en \(H_m=Q_m^*AQ_m\). Volgens Cayley-Hamilton geldt dan \(\hat p(A)=Q_m\hat p(H_m)Q_m^*=0\), zodat \(\hat p(A)b=0\). De oplossing uit stap 1 is uniek omdat \(b,Ab,\dots,A^{m-1}b\) dan een basis vormen. Hieronder nemen we \(k<m\), zodat \(q_{k+1}\) bestaat.</p>
<p><b>Stap 2, machten van \(A\) toepassen op \(q_1\).</b> Volgens (9.8) is \(AQ_kx=Q_kH_kx+h_{k+1,k}\,q_{k+1}\,x_k\) voor elke \(x\in\mathbb C^k\). Is het laatste element \(x_k\) nul, dan valt de laatste term weg en is \(AQ_kx=Q_kH_kx\).</p>
<p>Begin bij \(q_1=Q_ke_1\). Omdat \(H_k\) een Hessenberg-matrix is, heeft \(H_k^je_1\) enkel niet-nul elementen op de eerste \(j+1\) plaatsen. Voor \(j\le k-2\) is het laatste element dus nul. Pas je de regel hierboven telkens opnieuw toe, dan vind je</p>
$$A^jq_1=Q_kH_k^je_1\qquad\text{voor }j=0,1,\dots,k-1,$$
$$A^kq_1=Q_kH_k^ke_1+\gamma\,q_{k+1},$$
<p>met \(\gamma\) een getal. Pas bij de \(k\)-de macht komt er dus een stuk buiten \(\mathcal R(Q_k)\) bij, in de richting van \(q_{k+1}\).</p>
<p><b>Stap 3, de veelterm invullen.</b> Neem de combinatie met de coëfficiënten van \(\hat p\). Dat geeft</p>
$$\hat p(A)\,q_1=Q_k\,\hat p(H_k)\,e_1+\gamma\,q_{k+1}=\gamma\,q_{k+1},$$
<p>want \(\hat p(H_k)=0\) volgens Cayley-Hamilton. Omdat \(b=\|b\|\,q_1\) en \(q_{k+1}\) loodrecht staat op \(q_1,\dots,q_k\), volgt</p>
$$Q_k^*\,\hat p(A)\,b=0 . \tag{9.11}$$
<p><b>Besluit.</b> Het residu \(\hat p(A)b\) staat loodrecht op \(\mathcal R(Q_k)\). Volgens stap 1 minimaliseert \(\hat p\) dus \(\|p(A)b\|_2\). Het residu is zelfs een veelvoud van \(q_{k+1}\), net zoals bij de Ritz-vectoren in de vorige les.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Met (9.3) kan je (9.10) herschrijven als</p>
$$\min_{p\in\mathcal M_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}b\right\|_2 . \tag{9.12}$$
<p>De eigenwaarden van \(H_k\) zoeken is dus hetzelfde als een monische veelterm van graad \(k\) zoeken die de doelfunctie in (9.12) minimaliseert. Intuïtief maak je daarvoor \(|p(\lambda_i)|\) klein voor alle \(i\). Dat lukt door het spectrum van \(A\) zo goed mogelijk af te dekken met de \(k\) nulpunten van \(p\).</p>
<p>Een losse eigenwaarde aan de rand kan je enkel klein maken met een nulpunt er vlak bij, want buiten de nulpunten groeit een monische veelterm snel. Voor een dichte groep eigenwaarden volstaat het om de nulpunten over die groep te verspreiden.</p>
<h2>Een klein voorbeeld</h2>
<p>Neem \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\), met \(k=2\). Stelling 9.1.3 zegt dat de karakteristieke veelterm van \(H_2\) de monische veelterm van graad 2 is die \(\|p(A)b\|_2\) zo klein mogelijk maakt. We controleren dat met twee kandidaten.</p>
<p><b>Wat moet je klein maken?</b> Omdat \(A\) diagonaal is, is \(p(A)=\operatorname{diag}(p(1),p(2),p(3),p(4))\). Met \(b\) vol enen geeft dat</p>
$$p(A)b=\begin{bmatrix}p(1)\\p(2)\\p(3)\\p(4)\end{bmatrix}.$$
<p>Je wilt dus dat \(p\) klein is in alle vier de eigenwaarden tegelijk. Een monische veelterm van graad 2 heeft maar twee nulpunten, dus je kunt niet in alle vier nul uitkomen.</p>
<p><b>Kandidaat 1, nulpunten op twee eigenwaarden.</b> Neem \(p(z)=(z-1)(z-4)\). Die is nul in \(1\) en \(4\), maar in \(2\) en \(3\) is ze \(-2\).</p>
$$p(A)b=[0\ \ {-2}\ \ {-2}\ \ 0]^T,\qquad\|p(A)b\|_2=\sqrt{8}\approx2.83$$
<p><b>Kandidaat 2, de karakteristieke veelterm van \(H_2\).</b> Met \(H_2\) uit de vorige les is \(p(z)=\det(zI-H_2)=z^2-5z+5\). De nulpunten zijn de Ritz-waarden \(2.5\pm\tfrac{\sqrt5}2\approx1.38\) en \(3.62\). Ze liggen telkens tussen twee eigenwaarden in.</p>
$$p(A)b=[1\ \ {-1}\ \ {-1}\ \ 1]^T,\qquad\|p(A)b\|_2=2$$
<p>Geen enkele waarde is nu nul, maar ook geen enkele is groot. In totaal is dat kleiner dan bij kandidaat 1. De figuur toont beide veeltermen met hun waarden in de eigenwaarden.</p>
<figure class="fig-plot">${ui.plot({
        x: [0.5, 4.5],
        y: [-2.5, 3],
        width: 560,
        height: 260,
        xlabel: "z",
        aria: "twee monische veeltermen van graad 2 en hun waarden in de eigenwaarden 1, 2, 3, 4",
        series: [
          {
            pts: Array.from({ length: 81 }, (_, i) => {
              const z = 0.5 + i * 0.05;
              return [z, (z - 1) * (z - 4)];
            }),
            color: "var(--hot)",
            dash: "6 4",
            label: "(z − 1)(z − 4), norm 2.83",
          },
          {
            pts: Array.from({ length: 81 }, (_, i) => {
              const z = 0.5 + i * 0.05;
              return [z, z * z - 5 * z + 5];
            }),
            color: "var(--accent)",
            label: "z² − 5z + 5 (uit H₂), norm 2",
          },
          {
            pts: [1, 2, 3, 4].map((z) => [z, (z - 1) * (z - 4)]),
            color: "var(--hot)",
            noLine: true,
            marker: true,
          },
          {
            pts: [1, 2, 3, 4].map((z) => [z, z * z - 5 * z + 5]),
            color: "var(--accent)",
            noLine: true,
            marker: true,
          },
        ],
      })}<figcaption>De bolletjes zijn de waarden \(p(1),\dots,p(4)\), dus de elementen van \(p(A)b\).</figcaption></figure>
<p>De les is dat je met weinig nulpunten de eigenwaarden niet één voor één moet raken. Het is beter de nulpunten zo te spreiden dat \(|p|\) overal klein blijft. Arnoldi doet dat vanzelf, want de Ritz-waarden zijn precies die beste nulpunten.</p>
<h2>Voorbeeld 9.5</h2>
<p>We nemen Voorbeeld 9.3 opnieuw. De matrix heeft losse eigenwaarden \(2.5\) en \(3\), en een groep eigenwaarden tussen 0 en 2. Bekijk de tiende iteratie. Een monische veelterm van graad 10 maakt \(p(\lambda_i)\approx0\) voor alle 203 eigenwaarden als je één nulpunt dicht bij \(2.5\) legt, één dicht bij \(3\), en de andere acht verspreidt over de groep, zoals Chebyshev-punten. Dan is \(|p(z)|\) uniform klein op het interval van de groep. Precies daar liggen de eigenwaarden van \(H_{10}\), de Ritz-waarden.</p>
<figure class="fig-plot">${fig91()}</figure>
<p>Na tien iteraties geeft Arnoldi dus goede benaderingen van \(2.5\) en \(3\), en Ritz-waarden verspreid over de groep.</p></div>`,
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
