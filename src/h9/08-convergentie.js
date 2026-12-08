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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Arnoldi vindt de eigenwaarden aan de rand van het spectrum het eerst, en zeker de losse. Twee stellingen leggen uit waarom. Een verschuiving \(A-\sigma I\) verandert de Krylov-ruimte niet, dus Arnoldi maakt geen onderscheid tussen grote en kleine eigenwaarden. En de Ritz-waarden zijn de nulpunten van de monische veelterm die \(\|p(A)b\|_2\) zo klein mogelijk maakt. Die veelterm moet klein zijn op alle eigenwaarden. Een losse eigenwaarde lukt dat enkel met een nulpunt er vlak bij.</p>
<h2>Twee kenmerken</h2>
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
      P(tex`<p><b>Idee van het bewijs.</b> De Arnoldi-betrekking (9.8) blijft geldig als je links \(A\) en rechts \(H_k\) met dezelfde \(\sigma\) verschuift. Arnoldi op \(A-\sigma I\) maakt dus dezelfde basis en de verschoven matrix \(H_k-\sigma I\).</p>
<p>Trek \(\sigma Q_k\) af van beide leden van (9.8).</p>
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
<p><b>Idee van het bewijs.</b> Elke monische veelterm van graad \(k\) geeft een vector \(p(A)b=A^kb-Q_ky\). Zo wordt (9.10) een kleinste-kwadratenprobleem in \(y\). Met Cayley-Hamilton toon je dat het residu bij de karakteristieke veelterm van \(H_k\) orthogonaal staat op het bereik van \(Q_k\). Dat is precies de voorwaarde voor de kleinste-kwadratenoplossing.</p>
<p>Voer je \(m\) iteraties van het algoritme uit, dan wordt (9.8) gelijk aan \(AQ_m=Q_mH_m\), met \(Q_m\) unitair. Neem verder \(k\lt m\). Een monische veelterm \(p\in\mathcal M_k\) heeft de vorm \(z^k\) plus een veelterm van graad hoogstens \(k-1\). Dus is \(p(A)b=A^kb\) plus een combinatie van \(b,Ab,\ldots,A^{k-1}b\). Omdat \(\mathcal R(Q_k)=\langle b,Ab,\ldots,A^{k-1}b\rangle\), kan je dat schrijven als \(A^kb-Q_ky\), met \(y\in\mathbb C^k\) uniek bepaald door \(p\). Je kan (9.10) dus herformuleren als</p>
$$\min_{y\in\mathbb C^k}\|A^kb-Q_ky\|_2 .$$
<p>Omdat \(Q_k\) volle kolomrang heeft, heeft dit kleinste-kwadratenprobleem een unieke oplossing.</p>
<p>Noem \(\hat p\) de karakteristieke veelterm van \(H_k\), en kies \(\hat y\) zodat \(\hat p(A)b=A^kb-Q_k\hat y\). Volgens de stelling van Cayley-Hamilton is \(\hat p(H_k)=0\). Daaruit volgt</p>
$$Q_k^*Q_m\,\hat p(H_m)\,Q_m^*b=0. \tag{9.11}$$
<p>Waarom? Er geldt \(Q_k^*Q_m=[I_k\ \ 0]\), en \(Q_m^*b\) is een veelvoud van de eerste eenheidsvector, want \(b\) is een veelvoud van \(q_1\). Links vermenigvuldigen met \(Q_k^*Q_m\) en rechts met \(Q_m^*b\) geeft dus, op een constante na, de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_m)\). Omdat \(H_m\) een Hessenberg-matrix is, komen die overeen met de eerste \(k\) elementen van de eerste kolom van \(\hat p(H_k)\), en die zijn nul. Uit (9.11) volgt verder</p>
$$Q_k^*\bigl(\hat p(Q_mH_mQ_m^*)\,b\bigr)=Q_k^*\bigl(\hat p(A)\,b\bigr)=0,$$
<p>dus \(Q_k^*(A^kb-Q_k\hat y)=0\). Het residu bij \(\hat y\) staat dus orthogonaal op \(\mathcal R(Q_k)\). Volgens Stelling 2.4.1 is \(\hat y\) dan de oplossing van het kleinste-kwadratenprobleem. De karakteristieke veelterm van \(H_k\) is dus de unieke minimizer. Ter herinnering, een veelterm is monisch als de coëfficiënt bij de hoogste macht in de monomiale basis één is.</p>`),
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
