/* =====================================================================
   Hoofdstuk 9 · studiehulp per les
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Per les:
     doelen: leerdoelen (bovenaan de les)
     kern:   samenvatting in genummerde kernpunten (onderaan)
     oefen:  "Test jezelf"-vragen met uitgewerkte oplossing (onderaan);
             t = 'begrip' | 'reken' | 'examen'
   core.js (ui.studyTop / ui.studyBottom) zet dit op de pagina.
   ===================================================================== */

const STUDIE = {

  /* ------------------------------------------------------------------ */
  'h9-start': {
    doelen: [
      tex`uitleggen wanneer je de methodes van §9.1 gebruikt (enkele eigenwaarden van een grote matrix) en wanneer die van §9.2 (alle eigenwaarden van een kleinere matrix);`,
      tex`de rekenkost van een matrix-vectorproduct \(Ax\) vergelijken met die van een QR-factorisatie;`,
      tex`uitleggen waarom elk eigenwaardenalgoritme iteratief is (Stelling 9.0.1);`,
      tex`de notatie \(A=XDX^{-1}\) en de ordening \(|\lambda_1|\ge\dots\ge|\lambda_m|\) gebruiken.`,
    ],
    kern: [
      tex`<b>Grote, vaak ijle matrix, enkele eigenwaarden</b> (§9.1): gebruik enkel matrix-vectorproducten \(Ax\). De matrix zelf wordt nooit aangepast.`,
      tex`<b>Kleinere matrix (tot ongeveer \(m=10^3\)), alle eigenwaarden</b> (§9.2): het impliciet verschoven QR-algoritme. Het lost ook het kleine eigenwaardenprobleem op dat in §9.1 overblijft.`,
      tex`\(Ax\) kost \(\sim2m^2\) bewerkingen (vol) of \(\sim2\cdot\) het aantal niet-nullen (ijl). Een QR-factorisatie kost orde \(m^3\) en vernietigt de ijlheid.`,
      tex`<b>Stelling 9.0.1:</b> voor \(m\ge5\) bestaat geen formule met \(+,-,\times,/\) en wortels voor de eigenwaarden. Elk eigenwaardenalgoritme is dus <b>iteratief</b>.`,
      tex`<b>Notatie:</b> \(A=XDX^{-1}\) (9.1), eigenwaarden geordend volgens modulus (9.2), \(\lambda_1\) is de dominante eigenwaarde. Diagonaliseerbaarheid veronderstellen we enkel in de uitleg, niet in de algoritmes.`,
    ],
    oefen: [
      { t: 'begrip', q: tex`<p>Gauss-eliminatie lost \(Ax=b\) exact op in een eindig aantal bewerkingen. Waarom kan zoiets niet voor de eigenwaarden van een willekeurige \(5\times5\) matrix?</p>`,
        a: tex`<p>De eigenwaarden zijn de nulpunten van de karakteristieke veelterm, een veelterm van graad 5. Omgekeerd is <em>elke</em> monische veelterm van graad 5 de karakteristieke veelterm van een matrix (zijn companion-matrix). Een eindig algoritme met \(+,-,\times,/\) en wortels voor eigenwaarden zou dus een formule geven voor de nulpunten van elke veelterm van graad 5. Zo'n formule bestaat niet (Abel–Ruffini, Stelling 9.0.1).</p>
<p>Bij \(Ax=b\) is de oplossing wel een rationale uitdrukking in de elementen van \(A\) en \(b\) (denk aan de regel van Cramer), en die rekent Gauss-eliminatie in eindig veel stappen uit.</p>` },
      { t: 'reken', q: tex`<p>Een ijle matrix met \(m=10^5\) heeft 10 niet-nullen per rij. Schat het aantal bewerkingen voor één product \(Ax\) en voor één QR-factorisatie (neem \(4m^3\), zoals in de demo). Hoe lang duurt elk bij \(10^{10}\) bewerkingen per seconde?</p>`,
        a: tex`<ul><li>\(Ax\): per niet-nul één vermenigvuldiging en één optelling, dus \(2\cdot10\cdot10^5=2\cdot10^6\) bewerkingen, of \(0.2\) ms.</li>
<li>QR: \(4\cdot(10^5)^3=4\cdot10^{15}\) bewerkingen, of \(4\cdot10^5\) s, ongeveer 4.6 dagen.</li></ul>
<p>Het verschil is een factor \(2\cdot10^9\). Bovendien is \(Q\) vol: \(m^2=10^{10}\) getallen, ongeveer 80 GB geheugen. Daarom gebruiken de methodes van §9.1 enkel \(Ax\).</p>` },
      { t: 'reken', q: tex`<p>Schrijf \(A=\begin{bmatrix}1&2\\2&1\end{bmatrix}\) als \(XDX^{-1}\), met de eigenwaarden geordend zoals in (9.2). Welke eigenwaarde is dominant?</p>`,
        a: tex`<p>\(\det(zI-A)=(z-1)^2-4=0\) geeft \(z=3\) en \(z=-1\). Omdat \(|3|\ge|-1|\) is \(\lambda_1=3\) (dominant) en \(\lambda_2=-1\). Eigenvectoren: \(x_1=[1\ \ 1]^T\) en \(x_2=[1\ \ {-1}]^T\). Dus</p>
$$X=\begin{bmatrix}1&1\\1&-1\end{bmatrix},\quad D=\begin{bmatrix}3&0\\0&-1\end{bmatrix},$$
$$X^{-1}=\tfrac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}.$$
<p>Controle: \(XD=\begin{bmatrix}3&-1\\3&1\end{bmatrix}\) en \(XDX^{-1}=\tfrac12\begin{bmatrix}2&4\\4&2\end{bmatrix}=A\).</p>` },
      { t: 'begrip', q: tex`<p>Geef een matrix die niet diagonaliseerbaar is. Waarom mag de cursus in de uitleg toch (9.1) veronderstellen?</p>`,
        a: tex`<p>\(\begin{bmatrix}1&1\\0&1\end{bmatrix}\): de eigenwaarde 1 is dubbel, maar er is maar één onafhankelijke eigenvector \(e_1\).</p>
<p>De algoritmes zelf gebruiken \(X\) nergens; (9.1) dient enkel om te <em>verklaren</em> waarom ze werken. Bovendien wordt een niet-diagonaliseerbare matrix door een willekeurig kleine verstoring diagonaliseerbaar (de eigenwaarden worden verschillend). Met de Jordan- of Schur-vorm kan je de resultaten uitbreiden, met wat meer rekenwerk.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-veeltermen': {
    doelen: [
      tex`\(p(A)\) uitrekenen voor een gegeven veelterm \(p\);`,
      tex`afleiden dat \(p(A)v=p(\lambda)v\) en dat \(p(A)=X\,p(D)\,X^{-1}\);`,
      tex`voorspellen welke eigenwaarde dominant wordt onder \(A^k\), \(A^{-1}\) of \((\sigma I-A)^{-1}\);`,
      tex`Cayley–Hamilton gebruiken, bijvoorbeeld om \(A^{-1}\) of een hoge macht van \(A\) te schrijven als veelterm in \(A\).`,
    ],
    kern: [
      tex`\(p(A)=c_0I+c_1A+\dots+c_nA^n\). Is \(Av=\lambda v\), dan is \(p(A)v=p(\lambda)v\): zelfde eigenvector, eigenwaarde \(p(\lambda)\).`,
      tex`Voor diagonaliseerbare \(A\): \(p(A)=X\,p(D)\,X^{-1}\) (9.3). Ook \(A^{-1}\) en \((\sigma I-A)^{-1}\) hebben dezelfde eigenvectoren, met eigenwaarden \(1/\lambda_i\) en \(1/(\sigma-\lambda_i)\).`,
      tex`<b>Filterbeeld:</b> \(p(A)b=\sum_ic_i\,p(\lambda_i)\,x_i\). Methode van de machten: \(p(z)=z^k\). Krylov: alle \(p\) van graad \(\le k-1\). QR-algoritme: \(p(z)=\prod_i(z-\rho_i)\).`,
      tex`<b>Cayley–Hamilton:</b> \(p_A(A)=0\) voor elke vierkante matrix. Gevolgen: \(A^{-1}\) is een veelterm in \(A\), en een Krylov-ruimte heeft hoogstens dimensie \(m\).`,
      tex`Bij een niet-diagonaliseerbare matrix blijven de eigenwaarden \(p(\lambda_i)\), maar (9.3) geldt niet meer (Jordan-blok: ook \(p'(\lambda)\) verschijnt).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\begin{bmatrix}1&2\\2&1\end{bmatrix}\) en \(p(z)=z^2-2z\). Bereken \(p(A)\) rechtstreeks en voorspel het resultaat met de eigenwaarden. Wat valt op?</p>`,
        a: tex`<p>\(A^2=\begin{bmatrix}5&4\\4&5\end{bmatrix}\), dus \(p(A)=A^2-2A=\begin{bmatrix}3&0\\0&3\end{bmatrix}=3I\).</p>
<p>Met de eigenwaarden \(3\) en \(-1\): \(p(3)=9-6=3\) en \(p(-1)=1+2=3\). Beide eigenwaarden worden 3, dus \(p(D)=3I\) en \(p(A)=X\cdot3I\cdot X^{-1}=3I\). Elke vector is nu een eigenvector van \(p(A)\), ook al is dat niet zo voor \(A\).</p>` },
      { t: 'reken', q: tex`<p>Gebruik Cayley–Hamilton om \(A^3\) en \(A^{-1}\) te berekenen voor dezelfde \(A=\begin{bmatrix}1&2\\2&1\end{bmatrix}\), zonder matrices met elkaar te vermenigvuldigen.</p>`,
        a: tex`<p>\(p_A(z)=z^2-2z-3\), dus \(A^2=2A+3I\). Dan</p>
$$\begin{aligned}A^3&=A\cdot A^2=2A^2+3A\\&=2(2A+3I)+3A\\&=7A+6I=\begin{bmatrix}13&14\\14&13\end{bmatrix}.\end{aligned}$$
<p>Controle met de eigenwaarden: \(7\cdot3+6=27=3^3\) en \(7\cdot(-1)+6=-1=(-1)^3\).</p>
<p>Uit \(A^2-2A=3I\) volgt \(A(A-2I)=3I\), dus \(A^{-1}=\tfrac13(A-2I)=\tfrac13\begin{bmatrix}-1&2\\2&-1\end{bmatrix}\).</p>` },
      { t: 'begrip', q: tex`<p>\(A\) heeft eigenwaarden \(-3,\ 1,\ 2,\ 6\). Welke eigenvector vind je met de methode van de machten op (a) \(A\), (b) \(A^{-1}\), (c) \((\sigma I-A)^{-1}\) met \(\sigma=2.1\)? Geef telkens de convergentiefactor.</p>`,
        a: tex`<ul><li>(a) Grootste modulus: \(6\). Factor \(|-3|/6=0.5\).</li>
<li>(b) Eigenwaarden \(1/\lambda\): de grootste modulus hoort bij \(\lambda=1\). Factor \(|1|/|2|=0.5\).</li>
<li>(c) Afstanden tot \(2.1\): \(5.1,\ 1.1,\ 0.1,\ 3.9\). Dominant wordt \(\lambda=2\), factor \(0.1/1.1\approx0.091\).</li></ul>` },
      { t: 'examen', q: tex`<p>Waar of niet waar? (a) Als \(p(A)=0\), dan is \(p(\lambda_i)=0\) voor elke eigenwaarde. (b) Als \(p(\lambda_i)=0\) voor elke eigenwaarde, dan is \(p(A)=0\).</p>`,
        a: tex`<p>(a) <b>Waar.</b> Neem een eigenvector \(v\neq0\): \(0=p(A)v=p(\lambda_i)v\), dus \(p(\lambda_i)=0\).</p>
<p>(b) <b>Niet altijd.</b> Voor diagonaliseerbare \(A\) wel, via (9.3). Tegenvoorbeeld: \(J=\begin{bmatrix}2&1\\0&2\end{bmatrix}\) en \(p(z)=z-2\). Dan is \(p(2)=0\), maar \(J-2I=\begin{bmatrix}0&1\\0&0\end{bmatrix}\neq0\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-machten': {
    doelen: [
      tex`de methode van de machten met de hand uitvoeren, met normalisatie in de 2-norm of op de eerste component;`,
      tex`met de ontbinding \(x^{(0)}=\sum c_ix_i\) verklaren waarom en hoe snel de methode convergeert;`,
      tex`het aantal nodige stappen schatten uit \(|\lambda_2/\lambda_1|\);`,
      tex`de valkuilen herkennen: \(c_1=0\), \(|\lambda_1|=|\lambda_2|\) en een negatieve \(\lambda_1\).`,
    ],
    kern: [
      tex`\(x^{(k)}\) is \(A^kx^{(0)}\), genormaliseerd. Als \(|\lambda_1|>|\lambda_2|\) en \(c_1\neq0\), convergeert de <em>richting</em> naar \(x_1\).`,
      tex`Convergentie is <b>lineair</b> met factor \(|\lambda_2/\lambda_1|\). Voor \(d\) decimalen heb je ongeveer \(d/(-\log_{10}|\lambda_2/\lambda_1|)\) stappen nodig.`,
      tex`Eigenwaarde schatten: Rayleigh-quotiënt \(r(x)=\frac{x^*Ax}{x^*x}\), of de schaalfactor \(p^{(k)}_1\) bij normalisatie op de eerste component. Bij symmetrische \(A\) daalt de fout op \(r\) met \(|\lambda_2/\lambda_1|^2\) per stap.`,
      tex`Valkuilen: geen strikt dominante eigenwaarde betekent geen convergentie. Is \(\lambda_1\lt0\), dan klapt het teken om: gebruik het residu \(\|Ax-r(x)x\|\) als stopcriterium.`,
      tex`Kost per stap: één matrix-vectorproduct. Daarom is de methode bruikbaar voor zeer grote matrices.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), \(x^{(0)}=[1\ \ 0]^T\). Voer drie stappen uit en normaliseer zodat de eerste component 1 is. Geef de schattingen \(\mu_k=p^{(k)}_1\). De eigenwaarden zijn 5 en 2: klopt de convergentiefactor?</p>`,
        a: tex`<ul><li>\(p^{(1)}=[4\ \ 2]^T\), \(\mu_1=4\), \(x^{(1)}=[1\ \ 0.5]^T\).</li>
<li>\(p^{(2)}=[4.5\ \ 3.5]^T\), \(\mu_2=4.5\), \(x^{(2)}=[1\ \ 0.7778]^T\).</li>
<li>\(p^{(3)}=[4.7778\ \ 4.3333]^T\), \(\mu_3=4.7778\), \(x^{(3)}=[1\ \ 0.9070]^T\).</li></ul>
<p>Fouten op \(\lambda_1=5\): \(1,\ 0.5,\ 0.222\). De verhoudingen \(0.5\) en \(0.444\) naderen \(|\lambda_2/\lambda_1|=0.4\). De vector nadert \([1\ \ 1]^T\), de eigenvector bij 5.</p>` },
      { t: 'reken', q: tex`<p>Een matrix heeft eigenwaarden \(1,\ 0.95,\ 0.3\). Hoeveel stappen van de methode van de machten heb je ongeveer nodig om de fout op de vector met een factor \(10^{-6}\) te verkleinen? En voor het Rayleigh-quotiënt, als \(A\) symmetrisch is?</p>`,
        a: tex`<p>Per stap win je \(-\log_{10}0.95\approx0.0223\) decimalen. Voor 6 decimalen: \(6/0.0223\approx269\) stappen. Bij een symmetrische matrix daalt de fout op \(r\) met \(0.95^2\) per stap, dus ongeveer de helft: \(135\) stappen. De eigenwaarde \(0.3\) speelt geen rol, enkel de verhouding van de twee grootste telt.</p>` },
      { t: 'begrip', q: tex`<p>\(A\) heeft eigenwaarden \(3,\ -3,\ 1\) en je start met een willekeurige \(x^{(0)}\). Wat doet de methode van de machten? Is er toch nuttige informatie te halen?</p>`,
        a: tex`$$\begin{aligned}A^kx^{(0)}={}&3^k\big(c_1x_1+(-1)^kc_2x_2\big)\\&+c_3x_3 .\end{aligned}$$
<p>De term bij \(x_3\) sterft uit, maar \(x^{(k)}\) springt heen en weer tussen de richtingen \(c_1x_1+c_2x_2\) en \(c_1x_1-c_2x_2\): geen convergentie.</p>
<p>Wel convergeert de <em>ruimte</em> \(\langle x^{(k)},x^{(k+1)}\rangle\) naar \(\langle x_1,x_2\rangle\), met factor \(1/3\). Dat is precies wat deelruimte-iteratie met \(n=2\) uitbuit (volgende stappen).</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat bij een symmetrische \(A\) de fout op het Rayleigh-quotiënt kwadratisch is in de fout op de vector. Waarom geldt dat niet voor een niet-symmetrische \(A\)?</p>`,
        a: tex`<p>Schrijf \(x=x_1+\varepsilon y\) met \(\|x_1\|=\|y\|=1\) en \(y\perp x_1\). Dan</p>
$$\begin{aligned}x^TAx={}&\lambda_1+\varepsilon\,(x_1^TAy+y^TAx_1)\\&+\varepsilon^2\,y^TAy .\end{aligned}$$
<p>Bij symmetrische \(A\) is \(x_1^TAy=y^TAx_1=\lambda_1\,y^Tx_1=0\). Met \(x^Tx=1+\varepsilon^2\) volgt</p>
$$\begin{aligned}r(x)-\lambda_1&=\frac{\varepsilon^2\,(y^TAy-\lambda_1)}{1+\varepsilon^2}\\&=\mathcal{O}(\varepsilon^2).\end{aligned}$$
<p>Bij een niet-symmetrische \(A\) is \(x_1^TAy\) in het algemeen niet nul, en blijft er een term van orde \(\varepsilon\) over. Omdat \(\varepsilon\sim|\lambda_2/\lambda_1|^k\), daalt de fout op \(r\) bij symmetrische \(A\) als \(|\lambda_2/\lambda_1|^{2k}\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-varianten': {
    doelen: [
      tex`inverse iteratie (met verschuiving) uitvoeren en de convergentiefactor voorspellen;`,
      tex`een verschuiving \(\sigma\) kiezen om een gewenste eigenwaarde te vinden;`,
      tex`uitleggen waarom je een stelsel oplost in plaats van te inverteren, en wat dat kost;`,
      tex`Rayleigh-quotiënt-iteratie beschrijven en haar snelle convergentie verklaren.`,
    ],
    kern: [
      tex`<b>Inverse iteratie</b> = methode van de machten op \(A^{-1}\): vindt de kleinste \(|\lambda|\), factor \(|\lambda_m/\lambda_{m-1}|\).`,
      tex`<b>Met verschuiving</b> \((\sigma I-A)^{-1}\): vindt de eigenwaarde dichtst bij \(\sigma\). De factor is de kleinste afstand gedeeld door de tweede kleinste afstand tot \(\sigma\).`,
      tex`Nooit inverteren: los \((\sigma I-A)p^{(k)}=x^{(k-1)}\) op. Met één LU-factorisatie (\(\sim\frac23m^3\)) kost elke volgende stap \(\sim2m^2\).`,
      tex`<b>Rayleigh-quotiënt-iteratie:</b> \(\sigma_k=r(x^{(k-1)})\) in elke stap. Asymptotisch kubisch voor symmetrische matrices, maar elke stap een nieuwe factorisatie, en welke eigenwaarde je vindt, hangt af van de start.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Het spectrum van \(A\) is \(\{-4,\ 1,\ 2.5,\ 7\}\). Welke eigenwaarde vind je, en met welke factor, met (a) de methode van de machten, (b) inverse iteratie, (c) verschuiving \(\sigma=2\), (d) verschuiving \(\sigma=2.3\)?</p>`,
        a: tex`<ul><li>(a) \(7\), factor \(4/7\approx0.57\).</li>
<li>(b) \(1\), factor \(1/2.5=0.4\).</li>
<li>(c) Afstanden tot 2: \(6,\ 1,\ 0.5,\ 5\). Je vindt \(2.5\), factor \(0.5/1=0.5\).</li>
<li>(d) Afstanden tot 2.3: \(6.3,\ 1.3,\ 0.2,\ 4.7\). Je vindt \(2.5\), factor \(0.2/1.3\approx0.15\).</li></ul>
<p>Een betere schatting \(\sigma\) maakt de factor veel kleiner.</p>` },
      { t: 'reken', q: tex`<p>\(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), \(\sigma=2.8\), \(x^{(0)}=[1\ \ 0]^T\). Voer één stap inverse iteratie met verschuiving uit (normaliseer in de 2-norm) en bereken het Rayleigh-quotiënt.</p>`,
        a: tex`<p>\(\sigma I-A=\begin{bmatrix}0.8&-1\\-1&0.8\end{bmatrix}\), met determinant \(0.64-1=-0.36\). Dus</p>
$$\begin{aligned}p^{(1)}&=\frac{1}{-0.36}\begin{bmatrix}0.8&1\\1&0.8\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}\\&=\begin{bmatrix}-2.2222\\-2.7778\end{bmatrix},\end{aligned}$$
<p>en \(x^{(1)}=[-0.6247\ \ {-0.7809}]^T\), evenredig met \([4\ \ 5]^T\). Dan \(r(x^{(1)})=\frac{[4\ 5]\,A\,[4\ 5]^T}{41}=\frac{122}{41}\approx2.9756\).</p>
<p>De factor voor de vector is \(|2.8-3|/|2.8-1|=0.2/1.8\approx0.11\); voor het Rayleigh-quotiënt (symmetrisch) ongeveer \(0.11^2\approx0.012\).</p>` },
      { t: 'begrip', q: tex`<p>Kies je \(\sigma\) heel dicht bij een eigenwaarde, dan is \(\sigma I-A\) bijna singulier en is het stelsel slecht geconditioneerd. Is dat een probleem?</p>`,
        a: tex`<p>Nee. De fout in de oplossing \(p^{(k)}\) is groot, maar ligt vrijwel volledig in de richting van de eigenvector bij die eigenwaarde: precies de richting die je zoekt. Na normalisatie is \(x^{(k)}\) dus nog steeds een uitstekende benadering. Enkel bij \(\sigma\) exact gelijk aan een eigenwaarde moet je opletten (deling door nul), en dan heb je de eigenwaarde al.</p>` },
      { t: 'examen', q: tex`<p>Een volle \(1000\times1000\) matrix. Inverse iteratie met vaste \(\sigma\) heeft 30 stappen nodig, Rayleigh-quotiënt-iteratie 4. Welke is goedkoper? Verandert je antwoord als de matrix tridiagonaal is?</p>`,
        a: tex`<ul><li>Vaste \(\sigma\): één LU \(\frac23\cdot10^9\approx6.7\cdot10^8\), plus 30 stappen van \(2\cdot10^6\): samen ongeveer \(7.3\cdot10^8\).</li>
<li>RQI: elke stap een nieuwe LU, dus \(4\cdot6.7\cdot10^8\approx2.7\cdot10^9\).</li></ul>
<p>Voor een volle matrix is de vaste verschuiving hier goedkoper. Bij een tridiagonale (of Hessenberg-)matrix kost een factorisatie maar \(\mathcal{O}(m)\) (of \(\mathcal{O}(m^2)\)), en dan wint RQI door het kleine aantal stappen.</p>` },
      { t: 'examen', q: tex`<p>Bij een symmetrische matrix is de fout op de vector na stap \(k\) van Rayleigh-quotiënt-iteratie \(10^{-2}\). Hoe groot is die fout ongeveer na de volgende stap? Waarom?</p>`,
        a: tex`<p>Het Rayleigh-quotiënt heeft dan een fout van orde \((10^{-2})^2=10^{-4}\) (symmetrisch). Die schatting is de nieuwe \(\sigma\), dus de convergentiefactor van die stap is ongeveer \(|\sigma-\lambda|\) gedeeld door de afstand tot de volgende eigenwaarde: orde \(10^{-4}\). De nieuwe fout op de vector is dus ongeveer \(10^{-2}\cdot10^{-4}=10^{-6}\): <b>kubisch</b>. De fout op de eigenwaarde wordt dan ongeveer \(10^{-12}\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-deelruimte': {
    doelen: [
      tex`één stap van deelruimte-iteratie (9.5) met de hand uitvoeren;`,
      tex`uitleggen waarom je een QR-factorisatie gebruikt in plaats van kolom per kolom te normaliseren;`,
      tex`de convergentievoorwaarde \(|\lambda_n|>|\lambda_{n+1}|\) en de convergentiefactoren geven;`,
      tex`uitleggen waarom de kolommen niet altijd naar eigenvectoren convergeren, maar de ruimte wel.`,
    ],
    kern: [
      tex`\(P_k=AQ_{k-1}\), \(Q_kR_k=P_k\) (9.5): de methode van de machten op \(n\) vectoren tegelijk, met QR om ze orthonormaal te houden.`,
      tex`Als \(|\lambda_n|>|\lambda_{n+1}|\): \(\langle q_1^{(k)},\dots,q_n^{(k)}\rangle\to\langle x_1,\dots,x_n\rangle\) (9.6), met factor \(|\lambda_{n+1}/\lambda_n|\).`,
      tex`<b>Genest:</b> omdat \(R_k\) bovendriehoeks is, doen de eerste \(j\) kolommen zelf deelruimte-iteratie met dimensie \(j\) (factor \(|\lambda_{j+1}/\lambda_j|\)), voor elke \(j\le n\).`,
      tex`De ruimte convergeert, niet noodzakelijk de kolommen naar eigenvectoren (enkel bij symmetrische \(A\)). Wel wordt \(Q_k^*AQ_k\) (blok)bovendriehoeks.`,
      tex`Ook als je enkel \(\lambda_1\) zoekt, kan \(n>1\) helpen: bij \(|\lambda_1|\approx|\lambda_2|\) is de factor \(|\lambda_{n+1}/\lambda_n|\) veel kleiner dan \(|\lambda_2/\lambda_1|\).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\operatorname{diag}(3,2,1)\) en \(Q_0=\big[\tfrac{1}{\sqrt3}[1\ 1\ 1]^T,\ \tfrac{1}{\sqrt2}[0\ 1\ {-1}]^T\big]\). Voer één stap deelruimte-iteratie uit. Waarheen convergeert de ruimte, en met welke factor?</p>`,
        a: tex`<p>\(P_1=AQ_0\) heeft kolommen evenredig met \(p_1=[3\ 2\ 1]^T\) en \(p_2=[0\ 2\ {-1}]^T\) (de schaal is niet belangrijk voor de richting).</p>
<p>Gram-Schmidt, eerste kolom:</p>
$$q_1=\frac{1}{\sqrt{14}}\begin{bmatrix}3\\2\\1\end{bmatrix}\approx\begin{bmatrix}0.802\\0.535\\0.267\end{bmatrix}.$$
<p>Tweede kolom: trek de component langs \(p_1\) af. Met \(p_2^Tp_1=3\) en \(\|p_1\|^2=14\):</p>
$$\begin{aligned}p_2-\tfrac{3}{14}p_1&=[0\ 2\ {-1}]^T-\tfrac{3}{14}[3\ 2\ 1]^T\\&=\tfrac{1}{14}[-9\ \ 22\ \ {-17}]^T,\end{aligned}$$
<p>dus \(q_2\approx[-0.308\ \ 0.753\ \ {-0.582}]^T\) (deel door \(\sqrt{854}\)).</p>
<p>De ruimte convergeert naar \(\langle e_1,e_2\rangle\) met factor \(|\lambda_3/\lambda_2|=1/2\): de derde componenten krimpen elke stap ongeveer met de helft. De eerste kolom alleen convergeert naar \(e_1\) met factor \(2/3\).</p>` },
      { t: 'begrip', q: tex`<p>Waarom normaliseer je niet gewoon elke kolom van \(P_k\) afzonderlijk?</p>`,
        a: tex`<p>Dan doet elke kolom de methode van de machten, en convergeren <em>alle</em> kolommen naar \(x_1\). Ze worden bijna parallel, en de informatie over \(x_2,\dots,x_n\) gaat in afrondingsfouten verloren. De QR-factorisatie (Gram-Schmidt) haalt in elke stap de component langs de vorige kolommen weg, zodat kolom \(j\) zich op de "volgende" eigenrichting richt.</p>` },
      { t: 'begrip', q: tex`<p>Het spectrum is \(\{5,\ -5,\ 1,\ 0.5\}\). Voor welke \(n\) convergeert deelruimte-iteratie, en met welke factor? Hoe vind je zo toch \(\lambda=5\)?</p>`,
        a: tex`<ul><li>\(n=1\): niet, want \(|\lambda_1|=|\lambda_2|=5\).</li>
<li>\(n=2\): wel, factor \(1/5\).</li>
<li>\(n=3\): wel, factor \(0.5/1=0.5\).</li></ul>
<p>Neem \(n=2\): de ruimte convergeert naar \(\langle x_1,x_2\rangle\). De eigenwaarden van de kleine \(2\times2\) matrix \(Q_k^*AQ_k\) naderen dan \(5\) en \(-5\).</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat de eerste \(j\) kolommen van \(Q_k\) enkel afhangen van de eerste \(j\) kolommen van \(Q_0\).</p>`,
        a: tex`<p>Uit \(P_k=Q_kR_k\) met \(R_k\) bovendriehoeks en inverteerbaar: kolom \(j\) van \(P_k\) is \(\sum_{i\le j}r_{ij}q_i^{(k)}\). Dus \(\langle p_1,\dots,p_j\rangle=\langle q_1^{(k)},\dots,q_j^{(k)}\rangle\). En \(p_i=Aq_i^{(k-1)}\), dus</p>
$$\begin{aligned}&\langle q_1^{(k)},\dots,q_j^{(k)}\rangle\\&\quad=A\,\langle q_1^{(k-1)},\dots,q_j^{(k-1)}\rangle\\&\quad=\dots=A^k\langle q_1^{(0)},\dots,q_j^{(0)}\rangle .\end{aligned}$$` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-krylov': {
    doelen: [
      tex`de Krylov-ruimte \(\mathcal{K}_k(A,b)\) definiëren en als verzameling \(\{p(A)b\}\) schrijven;`,
      tex`uitleggen waarom de natuurlijke basis \(b,Ab,\dots\) numeriek slecht is;`,
      tex`Arnoldi met de hand uitvoeren en \(H_k\) opbouwen;`,
      tex`de recursie (9.8) opschrijven en er \(Q_k^*AQ_k=H_k\) uit afleiden.`,
    ],
    kern: [
      tex`\(\mathcal{K}_k(A,b)=\langle b,Ab,\dots,A^{k-1}b\rangle\) (Definitie 9.1.1). Anders gezegd: alle vectoren \(p(A)b\) met \(\deg p\le k-1\).`,
      tex`De natuurlijke basis is bijna parallel (methode van de machten!) en dus slecht geconditioneerd.`,
      tex`<b>Arnoldi</b> = Gram-Schmidt op \(Aq_j\): orthonormale basis \(q_1,\dots,q_k\) van \(\mathcal{K}_k\), coëfficiënten \(h_{ij}=q_i^*Aq_j\).`,
      tex`(9.8): \(AQ_k=Q_kH_k+h_{k+1,k}\,q_{k+1}e_k^T\). Daaruit \(H_k=Q_k^*AQ_k\), een \(k\times k\) Hessenberg-matrix.`,
      tex`Kost stap \(j\): één matrix-vectorproduct plus \(\sim4jm\) voor de orthogonalisatie. Geheugen: alle \(k\) vectoren \(q_j\).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Voer twee stappen Arnoldi uit op \(A=\begin{bmatrix}2&1&0\\1&2&1\\0&1&2\end{bmatrix}\) met \(b=e_1\). Geef \(q_1,q_2,q_3\) en alle \(h_{ij}\).</p>`,
        a: tex`<p><b>Stap 1.</b> \(q_1=e_1\), \(v=Aq_1=[2\ 1\ 0]^T\), \(h_{11}=q_1^Tv=2\). \(v-2q_1=[0\ 1\ 0]^T\), dus \(h_{21}=1\) en \(q_2=e_2\).</p>
<p><b>Stap 2.</b> \(v=Aq_2=[1\ 2\ 1]^T\), \(h_{12}=1\), \(h_{22}=2\). \(v-q_1-2q_2=[0\ 0\ 1]^T\), dus \(h_{32}=1\) en \(q_3=e_3\).</p>
$$\tilde H_2=\begin{bmatrix}2&1\\1&2\\0&1\end{bmatrix},\qquad H_2=\begin{bmatrix}2&1\\1&2\end{bmatrix}.$$
<p>Omdat \(A\) al tridiagonaal is en \(b=e_1\), is de Arnoldi-basis gewoon \(e_1,e_2,e_3\).</p>` },
      { t: 'examen', q: tex`<p>Leid uit (9.8) af dat \(Q_k^*AQ_k=H_k\).</p>`,
        a: tex`<p>Vermenigvuldig (9.8) links met \(Q_k^*\):</p>
$$\begin{aligned}Q_k^*AQ_k={}&Q_k^*Q_kH_k\\&+h_{k+1,k}\,(Q_k^*q_{k+1})\,e_k^T .\end{aligned}$$
<p>De kolommen van \(Q_k\) zijn orthonormaal, dus \(Q_k^*Q_k=I_k\), en \(q_{k+1}\) staat loodrecht op al die kolommen, dus \(Q_k^*q_{k+1}=0\). Er blijft \(Q_k^*AQ_k=H_k\).</p>` },
      { t: 'begrip', q: tex`<p>Waarom staan er nullen onder de subdiagonaal van \(H_k\)?</p>`,
        a: tex`<p>\(q_j\in\mathcal{K}_j\), dus \(Aq_j\in\mathcal{K}_{j+1}=\langle q_1,\dots,q_{j+1}\rangle\). Daardoor is \(h_{ij}=q_i^*Aq_j=0\) zodra \(i>j+1\): \(Aq_j\) heeft geen component langs \(q_{j+2},q_{j+3},\dots\).</p>` },
      { t: 'reken', q: tex`<p>\(m=10^6\), ijl met 10 niet-nullen per rij, \(k=50\) stappen Arnoldi. Wat kost meer: de matrix-vectorproducten of de orthogonalisatie? Hoeveel geheugen vragen de \(q_j\)?</p>`,
        a: tex`<ul><li>Matrix-vectorproducten: \(50\cdot2\cdot10\cdot10^6=10^9\) bewerkingen.</li>
<li>Orthogonalisatie: \(\sum_{j=1}^{50}4jm\approx2k^2m\), dus \(2\cdot2500\cdot10^6=5\cdot10^9\).</li></ul>
<p>De orthogonalisatie domineert, en groeit kwadratisch in \(k\). Geheugen: 51 vectoren van \(10^6\) getallen van 8 bytes, ongeveer 400 MB. Daarom herstart men Arnoldi in de praktijk, of gebruikt men Lanczos bij symmetrische matrices.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-ritz': {
    doelen: [
      tex`Ritz-waarden berekenen als eigenwaarden van \(H_k\);`,
      tex`met de goedkope residutest \(|h_{k+1,k}|\,|y_k|\) beoordelen of een Ritz-waarde al goed is;`,
      tex`het verband leggen tussen Ritz-waarden, het Rayleigh-quotiënt en de methode van de machten.`,
    ],
    kern: [
      tex`<b>Ritz-waarden</b> = eigenwaarden van \(H_k=Q_k^*AQ_k\): een klein \(k\times k\) probleem dat eigenwaarden van \(A\) benadert.`,
      tex`\(H_k\) groeit met één rij en kolom per stap. De elementen komen gratis uit Gram-Schmidt.`,
      tex`<b>Ritz-vector</b> \(x=Q_ky\) met \(H_ky=\theta y\). Residu: \(\|Ax-\theta x\|_2=|h_{k+1,k}|\,|y_k|\), zonder extra matrix-vectorproduct.`,
      tex`Voor \(k=1\) is de Ritz-waarde het Rayleigh-quotiënt van \(b\). Algemeen staat het residu \(Ax-\theta x\) loodrecht op \(\mathcal{K}_k\) (Rayleigh–Ritz).`,
      tex`Extreme, goed gescheiden eigenwaarden worden het eerst gevonden (volgende stap).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Gebruik het resultaat van de Arnoldi-oefening bij de vorige stap (\(A\) tridiagonaal met 2 op de diagonaal en 1 ernaast, \(b=e_1\)). Geef de Ritz-waarden voor \(k=1,2,3\). De exacte eigenwaarden zijn \(2-\sqrt2,\ 2,\ 2+\sqrt2\).</p>`,
        a: tex`<ul><li>\(k=1\): \(H_1=[2]\), Ritz-waarde \(2\).</li>
<li>\(k=2\): \(H_2=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), Ritz-waarden \(1\) en \(3\).</li>
<li>\(k=3\): \(H_3=A\), dus exact \(0.586,\ 2,\ 3.414\).</li></ul>
<p>Bij \(k=2\) liggen de Ritz-waarden al aan de buitenkant van het spectrum: ze schuiven naar de extreme eigenwaarden.</p>` },
      { t: 'reken', q: tex`<p>Bereken voor de Ritz-waarde \(\theta=3\) bij \(k=2\) het residu \(\|Ax-\theta x\|_2\). Vergelijk met de echte fout.</p>`,
        a: tex`<p>\(H_2y=3y\) met \(y=\tfrac{1}{\sqrt2}[1\ \ 1]^T\). Dan is \(\|Ax-\theta x\|_2=|h_{32}|\,|y_2|\), dus \(1\cdot\tfrac{1}{\sqrt2}\approx0.707\).</p>
<p>De echte fout is \(|3-(2+\sqrt2)|\approx0.414\). Voor een symmetrische matrix ligt er altijd een eigenwaarde op afstand hoogstens het residu van \(\theta\); hier is \(0.414\le0.707\). Het residu is dus een bruikbare, goedkope bovengrens.</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat de Ritz-waarde bij \(k=1\) het Rayleigh-quotiënt \(r(b)\) is.</p>`,
        a: tex`<p>\(q_1=b/\|b\|_2\) en \(H_1=h_{11}=q_1^*Aq_1=\dfrac{b^*Ab}{b^*b}=r(b)\). Na \(k\) stappen van de methode van de machten gebruik je enkel \(r(A^{k-1}b)\); Arnoldi kiest de beste benadering uit heel \(\mathcal{K}_k\), dat ook \(A^{k-1}b\) bevat.</p>` },
      { t: 'begrip', q: tex`<p>Waarom zijn Ritz-waarden goede benaderingen, ook al is \(Q_ky\) geen exacte eigenvector?</p>`,
        a: tex`<p>Uit \(H_ky=\theta y\) volgt \(Q_k^*(AQ_ky-\theta Q_ky)=H_ky-\theta y=0\). Het residu staat dus loodrecht op de hele zoekruimte \(\mathcal{K}_k\): binnen die ruimte is niets meer te verbeteren. Dat is de Rayleigh–Ritz- of Galerkin-voorwaarde. Hoe goed \(\theta\) is, hangt dan af van hoe goed \(\mathcal{K}_k\) een eigenvector bevat.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-convergentie': {
    doelen: [
      tex`Stelling 9.1.2 (invariantie voor verschuivingen) formuleren en bewijzen;`,
      tex`Stelling 9.1.3 (minimalisatie van \(\|p(A)b\|_2\)) formuleren en interpreteren;`,
      tex`met het veeltermbeeld uitleggen waarom extreme, geïsoleerde eigenwaarden eerst convergeren.`,
    ],
    kern: [
      tex`<b>Stelling 9.1.2:</b> \(\mathcal{K}_k(A-\sigma I,b)=\mathcal{K}_k(A,b)\). Arnoldi op \(A-\sigma I\) geeft dezelfde \(q_j\) en Ritz-waarden verschoven met \(\sigma\). Beide uiteinden van het spectrum zijn dus gelijkwaardig.`,
      tex`<b>Stelling 9.1.3:</b> de karakteristieke veelterm van \(H_k\) minimaliseert \(\|p(A)b\|_2\) over alle monische \(p\) van graad \(k\). De Ritz-waarden zijn de nulpunten van die optimale \(p\).`,
      tex`Symmetrisch: \(\|p(A)b\|_2^2=\sum_i|c_i|^2|p(\lambda_i)|^2\). Een optimale \(p\) is klein op het hele spectrum, en legt nulpunten eerst bij eigenwaarden die "alleen" liggen: extreme en geïsoleerde.`,
      tex`Snelheid hangt af van de afstand tot de rest van het spectrum (relatief t.o.v. de breedte) en van de component \(c_i\) van \(b\). Clusters binnenin komen pas laat.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\operatorname{diag}(1,2,3)\), \(b=[1\ 1\ 1]^T\). (a) Welke monische \(p(z)=z-\alpha\) minimaliseert \(\|p(A)b\|_2\)? (b) Doe hetzelfde voor graad 2. Wat zijn de Ritz-waarden voor \(k=1\) en \(k=2\)?</p>`,
        a: tex`<p>(a) Minimaliseer</p>
$$\begin{aligned}\|p(A)b\|_2^2={}&(1-\alpha)^2+(2-\alpha)^2\\&+(3-\alpha)^2 .\end{aligned}$$
<p>Het minimum ligt bij \(\alpha=2\). Ritz-waarde voor \(k=1\): \(2\) (ook \(r(b)=6/3=2\)).</p>
<p>(b) Minimaliseer \(\sum_ip(\lambda_i)^2\) over \(p(z)=z^2+\beta z+\gamma\). Het optimum staat loodrecht op \(b\) en \(Ab\): \(\sum_ip(\lambda_i)=0\) en \(\sum_i\lambda_ip(\lambda_i)=0\). De oplossing is</p>
$$p(z)=(z-2)^2-\tfrac23,$$
<p>met \(p(1)=\tfrac13\), \(p(2)=-\tfrac23\), \(p(3)=\tfrac13\) (controleer beide voorwaarden). Ritz-waarden: \(2\pm\sqrt{2/3}\approx1.18\) en \(2.82\), al dicht bij de buitenste eigenwaarden 1 en 3.</p>` },
      { t: 'begrip', q: tex`<p>Je voert Arnoldi uit op \(A\) en op \(A+5I\), met dezelfde \(b\). Wat is het verband tussen de resultaten?</p>`,
        a: tex`<p>De Krylov-ruimtes zijn gelijk, dus ook de vectoren \(q_j\). De Hessenberg-matrix wordt \(H_k+5I\), en alle Ritz-waarden schuiven precies 5 op (Stelling 9.1.2). Arnoldi "ziet" niet waar de oorsprong ligt, in tegenstelling tot de methode van de machten.</p>` },
      { t: 'begrip', q: tex`<p>Een symmetrische matrix heeft 100 eigenwaarden gelijkmatig verdeeld in \([0,1]\), plus \(-0.2\) en \(1.5\). In welke volgorde verwacht je dat Arnoldi eigenwaarden vindt?</p>`,
        a: tex`<p>Eerst de geïsoleerde: \(1.5\) (afstand \(0.5\) tot de cluster) en daarna \(-0.2\) (afstand \(0.2\)). Daarna de randen van de cluster, \(1\) en \(0\), en pas na veel stappen de eigenwaarden binnenin. De methode van de machten zou enkel \(1.5\) vinden, met factor \(1/1.5\approx0.67\).</p>` },
      { t: 'examen', q: tex`<p>Bewijs Stelling 9.1.2 vanuit de recursie (9.8).</p>`,
        a: tex`<p>Trek \(\sigma Q_k\) af van beide kanten van \(AQ_k=Q_kH_k+h_{k+1,k}q_{k+1}e_k^T\):</p>
$$\begin{aligned}(A-\sigma I)Q_k={}&Q_k(H_k-\sigma I)\\&+h_{k+1,k}q_{k+1}e_k^T .\end{aligned}$$
<p>Dit is een Arnoldi-recursie voor \((A-\sigma I,b)\): \(Q_k\) heeft orthonormale kolommen, \(q_1=b/\|b\|\), en \(H_k-\sigma I\) is Hessenberg met dezelfde subdiagonaal. Door de uniciteit van Arnoldi is dit hét resultaat voor \(A-\sigma I\), en de eigenwaarden van \(H_k-\sigma I\) zijn \(r_i^{(k)}-\sigma\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-afbreken': {
    doelen: [
      tex`uitleggen wat er gebeurt als \(h_{k+1,k}=0\);`,
      tex`aantonen dat de Ritz-waarden dan exacte eigenwaarden zijn;`,
      tex`voorspellen na hoeveel stappen Arnoldi afbreekt voor een gegeven \(b\).`,
    ],
    kern: [
      tex`\(h_{k+1,k}=0\) betekent \(AQ_k=Q_kH_k\): de Krylov-ruimte \(\mathcal{K}_k\) is \(A\)-invariant.`,
      tex`Dan zijn <b>alle</b> \(k\) Ritz-waarden exacte eigenwaarden van \(A\). Afbreken is goed nieuws.`,
      tex`Het gebeurt enkel als \(b\) in een invariante deelruimte van dimensie \(k\) ligt: \(b\) heeft componenten langs eigenvectoren bij slechts \(k\) verschillende eigenwaarden. Voor een willekeurige \(b\) is de kans nul.`,
      tex`Een meervoudige eigenwaarde vind je met één \(b\) maar één keer. De andere eigenwaarden heb je een nieuwe startvector nodig.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 0\ 1\ 0]^T\). Na hoeveel stappen breekt Arnoldi af? Reken het na en geef de Ritz-waarden.</p>`,
        a: tex`<p><b>Stap 1.</b> \(q_1=\tfrac{1}{\sqrt2}[1\ 0\ 1\ 0]^T\), \(Aq_1=\tfrac{1}{\sqrt2}[1\ 0\ 3\ 0]^T\), \(h_{11}=2\). Rest: \(\tfrac{1}{\sqrt2}[-1\ 0\ 1\ 0]^T\), dus \(h_{21}=1\), \(q_2=\tfrac{1}{\sqrt2}[-1\ 0\ 1\ 0]^T\).</p>
<p><b>Stap 2.</b> \(Aq_2=\tfrac{1}{\sqrt2}[-1\ 0\ 3\ 0]^T\), \(h_{12}=1\), \(h_{22}=2\). Voor de rest \(Aq_2-q_1-2q_2\) laat je de factor \(\tfrac{1}{\sqrt2}\) even weg en reken je per component: eerste component \(-1-1+2=0\), derde component \(3-1-2=0\), en de andere twee zijn al nul. Dus \(h_{32}=0\): afbreken na 2 stappen.</p>
<p>\(H_2=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) heeft eigenwaarden \(1\) en \(3\): precies de eigenwaarden waarvan de eigenvector in \(b\) zit.</p>` },
      { t: 'begrip', q: tex`<p>\(A=\operatorname{diag}(2,2,5,5)\) en \(b=[1\ 1\ 1\ 1]^T\). Na hoeveel stappen breekt Arnoldi af, en welke Ritz-waarden vind je?</p>`,
        a: tex`<p>\(b=[1\ 1\ 0\ 0]^T+[0\ 0\ 1\ 1]^T\) is de som van een eigenvector bij 2 en een bij 5. Dus \(\mathcal{K}_k\subseteq\langle[1\ 1\ 0\ 0]^T,[0\ 0\ 1\ 1]^T\rangle\), en Arnoldi breekt af na 2 stappen. De Ritz-waarden zijn \(2\) en \(5\), elk één keer, ook al zijn ze dubbel. Het aantal stappen tot afbreken is het aantal <em>verschillende</em> eigenwaarden waarvan \(b\) een component heeft.</p>` },
      { t: 'begrip', q: tex`<p>In eindige precisie vind je \(h_{k+1,k}=10^{-14}\) in plaats van exact 0. Wat betekent dat?</p>`,
        a: tex`<p>Dan is \(AQ_k=Q_kH_k+E\) met \(\|E\|_2=10^{-14}\). De Ritz-waarden zijn exacte eigenwaarden van een matrix die op \(10^{-14}\) na gelijk is aan \(A\) (namelijk \(A-EQ_k^*\)). Voor een goed geconditioneerd eigenwaardenprobleem zijn ze dus op machineprecisie na juist. Je mag de iteratie hier stoppen.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-lanczos': {
    doelen: [
      tex`uitleggen waarom \(H_k\) tridiagonaal is als \(A=A^*\);`,
      tex`de drietermsrecursie opschrijven en de kost per stap vergelijken met Arnoldi;`,
      tex`het verlies van orthogonaliteit en de spookeigenwaarden verklaren.`,
    ],
    kern: [
      tex`\(A=A^*\) geeft \(H_k=Q_k^*AQ_k\) Hermitiaans. Hermitiaans én Hessenberg betekent <b>tridiagonaal</b>, met een reële diagonaal.`,
      tex`<b>Drietermsrecursie:</b> \(Aq_j\) is een combinatie van enkel \(q_{j-1}\), \(q_j\) en \(q_{j+1}\): $$\begin{aligned}Aq_j={}&h_{j-1,j}\,q_{j-1}+h_{jj}\,q_j\\&+h_{j+1,j}\,q_{j+1},\end{aligned}$$ met \(h_{j-1,j}=\overline{h_{j,j-1}}\).`,
      tex`Kost per stap \(\mathcal{O}(m)\) naast het matrix-vectorproduct, onafhankelijk van \(j\). Voor enkel eigenwaarden volstaan de laatste twee \(q\)'s.`,
      tex`In eindige precisie verliezen de \(q_j\) hun orthogonaliteit zodra een Ritz-waarde convergeert: <b>spookeigenwaarden</b>. Oplossing: (selectieve) herorthogonalisatie.`,
    ],
    oefen: [
      { t: 'examen', q: tex`<p>Toon rechtstreeks aan dat \(h_{ij}=0\) voor \(i\lt j-1\) als \(A=A^*\).</p>`,
        a: tex`<p>\(h_{ij}=q_i^*Aq_j=(Aq_i)^*q_j\), omdat \(A^*=A\). Nu ligt \(Aq_i\) in \(\langle q_1,\dots,q_{i+1}\rangle\). Is \(i+1\lt j\), dan staat \(q_j\) loodrecht op die hele ruimte, dus \(h_{ij}=0\).</p>` },
      { t: 'reken', q: tex`<p>\(m=10^6\), \(k=100\) stappen. Vergelijk de kost van de orthogonalisatie en het geheugen voor Arnoldi en voor Lanczos (enkel eigenwaarden).</p>`,
        a: tex`<ul><li>Arnoldi: orthogonalisatie \(\approx2k^2m=2\cdot10^4\cdot10^6=2\cdot10^{10}\) bewerkingen; geheugen 101 vectoren, ongeveer 800 MB.</li>
<li>Lanczos: per stap enkele inproducten en vectorupdates, ongeveer \(10m\), dus \(\approx10^9\) bewerkingen in totaal; geheugen 3 vectoren, ongeveer 24 MB.</li></ul>
<p>Lanczos is hier ruwweg 20 keer goedkoper in rekenwerk en 30 keer zuiniger in geheugen, en het verschil groeit met \(k\).</p>` },
      { t: 'begrip', q: tex`<p>Lanczos geeft na 60 stappen twee Ritz-waarden \(5.000000\), terwijl \(A\) de eigenwaarde 5 maar één keer heeft. Wat is er aan de hand?</p>`,
        a: tex`<p>Een spookeigenwaarde. Zodra de Ritz-waarde bij 5 geconvergeerd is, sluipt de bijhorende eigenvector door afrondingsfouten opnieuw in de nieuwe \(q_j\), die daardoor niet meer orthogonaal zijn op de vorige. Lanczos "vindt" de eigenwaarde dan een tweede keer. Herorthogonaliseren tegen de geconvergeerde Ritz-vectoren (selectief) of tegen alle \(q_j\) (volledig) lost het op.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-qr-opstap': {
    doelen: [
      tex`één stap van het eenvoudige QR-algoritme met de hand uitvoeren;`,
      tex`aantonen dat elke stap een gelijkvormigheidstransformatie is;`,
      tex`het verband met deelruimte-iteratie uitleggen en de convergentiefactoren geven;`,
      tex`de drie problemen noemen die de volgende stappen oplossen.`,
    ],
    kern: [
      tex`\(A_k=Q_kR_k\), \(A_{k+1}=R_kQ_k=Q_k^*A_kQ_k\): gelijkvormig, dus dezelfde eigenwaarden.`,
      tex`Onder voorwaarden convergeert \(A_k\) naar bovendriehoeks (Schur-vorm), met de eigenwaarden op de diagonaal. \(|a_{j+1,j}|\) krimpt met \(|\lambda_{j+1}/\lambda_j|\).`,
      tex`Het is deelruimte-iteratie op \(\langle e_1,\dots,e_j\rangle\) voor alle \(j\) tegelijk.`,
      tex`Drie problemen: \(\mathcal{O}(m^3)\) per stap (oplossing: Hessenberg), trage lineaire convergentie (verschuivingen) en gelijke moduli of complexe paren (\(\ell=2\) en afsplitsen).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Voer één QR-stap uit op \(A_0=\begin{bmatrix}2&1\\1&2\end{bmatrix}\). Controleer spoor en determinant.</p>`,
        a: tex`<p>Gram-Schmidt op de kolommen: \(q_1=\tfrac{1}{\sqrt5}[2\ 1]^T\), \(r_{11}=\sqrt5\), \(r_{12}=q_1^T[1\ 2]^T=\tfrac{4}{\sqrt5}\). Rest: \([1\ 2]^T-\tfrac45[2\ 1]^T=\tfrac35[-1\ 2]^T\), dus \(r_{22}=\tfrac{3}{\sqrt5}\) en \(q_2=\tfrac{1}{\sqrt5}[-1\ 2]^T\).</p>
$$A_1=R_0Q_0=\begin{bmatrix}2.8&0.6\\0.6&1.2\end{bmatrix}.$$
<p>Spoor \(4\) en determinant \(3.36-0.36=3\): ongewijzigd. Daarna wordt \(a_{21}\): \(0.2195\), \(0.0740\), ... met verhouding naar \(|\lambda_2/\lambda_1|=1/3\).</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat \(A_{k+1}=Q_k^*A_kQ_k\). Waarom blijft een symmetrische \(A_0\) symmetrisch?</p>`,
        a: tex`<p>Uit \(A_k=Q_kR_k\) volgt \(R_k=Q_k^*A_k\), dus \(A_{k+1}=R_kQ_k=Q_k^*A_kQ_k\). Is \(A_k=A_k^*\), dan is \((Q_k^*A_kQ_k)^*=Q_k^*A_k^*Q_k=A_{k+1}\). Een symmetrische matrix convergeert dus naar een diagonaalmatrix.</p>` },
      { t: 'begrip', q: tex`<p>Wat gebeurt er met het eenvoudige QR-algoritme op \(A=\begin{bmatrix}0&1\\1&0\end{bmatrix}\)?</p>`,
        a: tex`<p>\(A\) is zelf orthogonaal, dus \(Q_0=A\) en \(R_0=I\). Dan \(A_1=R_0Q_0=A\): het algoritme staat stil. De eigenwaarden \(1\) en \(-1\) hebben dezelfde modulus, de factor \(|\lambda_2/\lambda_1|\) is 1. Een verschuiving lost dit op: met \(\rho=0.5\) zijn de afstanden \(0.5\) en \(1.5\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-hessenberg': {
    doelen: [
      tex`een Householder-reflectie opstellen die een vector op een veelvoud van \(e_1\) spiegelt;`,
      tex`een kleine matrix met de hand tot Hessenberg-vorm herleiden;`,
      tex`uitleggen waarom je niet tot bovendriehoeks kan gaan en wat de reductie kost.`,
    ],
    kern: [
      tex`QR-algoritme in twee fasen: <b>direct</b> naar Hessenberg (\(m-2\) Householder-reflecties), daarna <b>iteratief</b> naar (blok)bovendriehoeks.`,
      tex`Elke reflectie werkt tweezijdig: \(Q^*AQ\) is gelijkvormig met \(A\). De rechtse vermenigvuldiging raakt kolom \(j\) niet, dus de nieuwe nullen blijven staan.`,
      tex`Householder: \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\), \(P=I-2\frac{vv^T}{v^Tv}\), \(Px=-\operatorname{sign}(x_1)\|x\|_2e_1\). \(P\) wordt nooit expliciet gevormd.`,
      tex`Kost \(\sim\frac{10}{3}m^3\) (\(\sim\frac{16}{3}m^3\) met \(Q\)). Symmetrische \(A\) geeft een tridiagonale \(H\).`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Herleid \(A=\begin{bmatrix}2&0&1\\4&1&1\\3&2&1\end{bmatrix}\) tot Hessenberg-vorm.</p>`,
        a: tex`<p>\(x=[4\ \ 3]^T\), \(\|x\|_2=5\), \(v=[9\ \ 3]^T\), \(v^Tv=90\):</p>
$$\begin{aligned}P&=I-\frac{2}{90}\begin{bmatrix}81&27\\27&9\end{bmatrix}\\&=\begin{bmatrix}-0.8&-0.6\\-0.6&0.8\end{bmatrix}.\end{aligned}$$
<p>Links (rijen 2 en 3): nieuwe rij 2 \(=[-5\ \ {-2}\ \ {-1.4}]\), nieuwe rij 3 \(=[0\ \ 1\ \ 0.2]\). Rechts (kolommen 2 en 3):</p>
$$H=\begin{bmatrix}2&-0.6&0.8\\-5&2.44&0.08\\0&-0.92&-0.44\end{bmatrix}.$$
<p>Controle: spoor \(2+2.44-0.44=4=2+1+1\), en \(h_{21}=-\|x\|_2=-5\).</p>` },
      { t: 'begrip', q: tex`<p>Hoeveel reflecties zijn nodig voor een \(5\times5\) matrix, en hoeveel nullen maak je in totaal?</p>`,
        a: tex`<p>\(m-2=3\) reflecties (kolommen 1, 2, 3). Nullen: 3 in kolom 1 (rijen 3–5), 2 in kolom 2 (rijen 4–5), 1 in kolom 3 (rij 5): samen \(6=\frac{(m-1)(m-2)}{2}\).</p>` },
      { t: 'begrip', q: tex`<p>Waarom staat er \(+\operatorname{sign}(x_1)\) in \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\), en niet \(-\)?</p>`,
        a: tex`<p>Met het teken van \(x_1\) tel je in \(v_1=x_1+\operatorname{sign}(x_1)\|x\|_2\) twee getallen met hetzelfde teken op. Met het andere teken zou je, als \(x\) bijna een veelvoud van \(e_1\) is, twee bijna gelijke getallen aftrekken: \(v\) wordt dan klein en onnauwkeurig (catastrofale cancellatie), en \(P\) slecht bepaald.</p>` },
      { t: 'examen', q: tex`<p>Waarom herleidt Algoritme 8 tot Hessenberg-vorm en niet meteen tot bovendriehoeksvorm?</p>`,
        a: tex`<p>Een reflectie die in kolom 1 alles onder de <em>diagonaal</em> nul maakt, werkt op rij 1 tot \(m\). De rechtse vermenigvuldiging (nodig voor gelijkvormigheid) mengt dan kolom 1 met de andere, en de nullen verdwijnen weer. Door bij rij 2 te beginnen raakt de rechtse vermenigvuldiging kolom 1 niet aan.</p>
<p>Fundamenteler: een bovendriehoeksmatrix toont de eigenwaarden op de diagonaal. Lukte dat in eindig veel stappen, dan was er een directe methode voor eigenwaarden, in strijd met Stelling 9.0.1.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-verschuivingen': {
    doelen: [
      tex`(9.15) en (9.16) uitleggen als deelruimte-iteratie met \(p(A)\) op alle geneste ruimten;`,
      tex`voor gegeven eigenwaarden en verschuivingen voorspellen wat afsplitst en met welke factor;`,
      tex`Stelling 9.2.4 formuleren en bewijzen.`,
    ],
    kern: [
      tex`\(P_k=p(A)Q_{k-1}\), \(Q_kR_k=P_k\) met \(p(z)=\prod_{i=1}^\ell(z-\rho_i)\) en \(n=m\): deelruimte-iteratie voor alle dimensies tegelijk (9.16).`,
      tex`Orden \(|p(\lambda_1)|\ge\dots\ge|p(\lambda_m)|\). De laatste \(\ell\), de eigenwaarden dichtst bij de verschuivingen, splitsen rechtsonder af.`,
      tex`Convergentiefactor: \(|p(\lambda_{m-\ell+1})|/|p(\lambda_{m-\ell})|\). Goede verschuivingen maken die factor bijna nul.`,
      tex`<b>Stelling 9.2.4:</b> spannen de eerste \(m-\ell\) kolommen van een unitaire \(Q\) een invariante deelruimte op, dan is \(Q^*AQ\) blokbovendriehoeks, en bevat \(S_{22}\) de overige \(\ell\) eigenwaarden.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Eigenwaarden \(\{1,2,4,7\}\), \(\ell=1\), \(\rho=3.9\). Welke eigenwaarde splitst af, en met welke factor? En zonder verschuiving (\(\rho=0\))?</p>`,
        a: tex`<p>\(|p(\lambda)|=|\lambda-3.9|\): \(2.9,\ 1.9,\ 0.1,\ 3.1\). Gesorteerd: \(3.1,\ 2.9,\ 1.9,\ 0.1\). Eigenwaarde \(4\) splitst af, met factor \(0.1/1.9\approx0.053\).</p>
<p>Zonder verschuiving: \(|p(\lambda)|=|\lambda|\), dus \(1\) splitst af met factor \(1/2=0.5\). Ongeveer tien keer trager.</p>` },
      { t: 'reken', q: tex`<p>Zelfde eigenwaarden, nu \(\ell=2\) met \(\rho_1=1.1\) en \(\rho_2=3.9\). Wat splitst af, en met welke factor?</p>`,
        a: tex`<p>\(p(\lambda)=(\lambda-1.1)(\lambda-3.9)\): \(p(1)=0.29\), \(p(2)=-1.71\), \(p(4)=0.29\), \(p(7)=18.29\). De twee kleinste in modulus horen bij \(1\) en \(4\): rechtsonder splitst een \(2\times2\) blok af met eigenwaarden \(1\) en \(4\). Factor \(0.29/1.71\approx0.17\).</p>` },
      { t: 'examen', q: tex`<p>Bewijs Stelling 9.2.4 voor \(\ell=1\): als \(q_1,\dots,q_{m-1}\) de invariante ruimte \(\langle x_1,\dots,x_{m-1}\rangle\) opspannen, dan is de laatste rij van \(Q^*AQ\) gelijk aan \([0\ \cdots\ 0\ \ s_{mm}]\).</p>`,
        a: tex`<p>Element \((m,j)\) is \(q_m^*Aq_j\). Voor \(j\le m-1\) ligt \(q_j\) in de invariante ruimte, dus ook \(Aq_j\in\langle q_1,\dots,q_{m-1}\rangle\). Omdat \(q_m\) loodrecht staat op \(q_1,\dots,q_{m-1}\) (\(Q\) unitair), is \(q_m^*Aq_j=0\). Enkel \(s_{mm}=q_m^*Aq_m\) blijft over, en dat is de overblijvende eigenwaarde \(\lambda_m\).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-qr-stap': {
    doelen: [
      tex`een expliciet verschoven QR-stap uitvoeren;`,
      tex`de eerste kolom \(x=p(A)e_1\) berekenen voor \(\ell=1\) en \(\ell=2\);`,
      tex`bulge chasing uitleggen en verklaren waarom het resultaat gelijk is aan de expliciete stap (impliciete \(Q\)).`,
    ],
    kern: [
      tex`<b>Expliciet</b> (\(\ell=1\)): \(A-\rho I=QR\), \(A'=RQ+\rho I=Q^*AQ\).`,
      tex`<b>Impliciete \(Q\):</b> bij een Hessenberg-matrix met niet-nul subdiagonaal ligt \(Q\) (op tekens na) vast door zijn eerste kolom.`,
      tex`<b>Impliciet:</b> bereken enkel \(x=p(A)e_1\) (\(\ell+1\) niet-nul elementen), kies een reflectie \(Q_1\) met eerste kolom evenredig met \(x\), en jaag de uitstulping in \(Q_1^*AQ_1\) met \(Q_2\) naar buiten (9.18).`,
      tex`Voordelen: \(\mathcal{O}(m^2)\) per stap, nooit \(\rho I\) aftrekken, en bij een complex toegevoegd paar verschuivingen reëel rekenen.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(A=\begin{bmatrix}1&2&0\\3&1&1\\0&2&4\end{bmatrix}\). Neem als verschuivingen (\(\ell=2\)) de eigenwaarden van het \(2\times2\) blok rechtsonder. Bereken \(x=p(A)e_1\) zonder die eigenwaarden uit te rekenen.</p>`,
        a: tex`<p>Het blok \(\begin{bmatrix}1&1\\2&4\end{bmatrix}\) heeft spoor \(s=5\) en determinant \(t=2\), dus \(p(z)=z^2-5z+2\) (reële coëfficiënten).</p>
<p>Eerste kolom van \(A^2\): \(A\,[1\ 3\ 0]^T=[7\ \ 6\ \ 6]^T\). Dan</p>
$$\begin{aligned}x&=\begin{bmatrix}7\\6\\6\end{bmatrix}-5\begin{bmatrix}1\\3\\0\end{bmatrix}+2\begin{bmatrix}1\\0\\0\end{bmatrix}\\&=\begin{bmatrix}4\\-9\\6\end{bmatrix}.\end{aligned}$$
<p>Drie niet-nul elementen, zoals verwacht bij \(\ell=2\).</p>` },
      { t: 'reken', q: tex`<p>Voer één expliciete QR-stap uit op \(\begin{bmatrix}3&1\\0.1&1\end{bmatrix}\) met \(\rho=a_{22}=1\). Hoe groot wordt \(|a_{21}|\)?</p>`,
        a: tex`<p>\(A-\rho I=\begin{bmatrix}2&1\\0.1&0\end{bmatrix}\). De eerste kolom heeft norm \(\sqrt{4.01}\approx2.0025\), dus \(Q=\begin{bmatrix}c&-s\\s&c\end{bmatrix}\) met \(c\approx0.99875\), \(s\approx0.04994\), en \(r_{22}=-s\approx-0.04994\).</p>
<p>In \(RQ\) is het element \((2,1)\) gelijk aan \(r_{22}\,s\approx-0.0025\). Dus \(|a_{21}|\) gaat van \(0.1\) naar \(2.5\cdot10^{-3}\approx0.1^2/(3-1)^2\): kwadratische convergentie. Het nieuwe \(a_{22}\) is \(1+r_{22}c\approx0.9501\), dicht bij de eigenwaarde \(0.9512\).</p>` },
      { t: 'begrip', q: tex`<p>Waar ontstaat de uitstulping (bulge) bij \(\ell=1\) en bij \(\ell=2\), en hoe verdwijnt ze?</p>`,
        a: tex`<p>\(\ell=1\): \(Q_1\) werkt op rijen en kolommen 1–2. Na \(Q_1^*AQ_1\) staat er een ongewenst element op \((3,1)\). \(\ell=2\): \(Q_1\) werkt op 1–3, en de uitstulping beslaat \((3,1)\), \((4,1)\) en \((4,2)\).</p>
<p>Telkens maakt een volgende kleine reflectie de uitstulping in een kolom nul, waardoor ze één plaats naar rechtsonder schuift, tot ze onderaan de matrix verdwijnt. Die reflecties raken de eerste kolom van \(Q\) niet, dus volgens de impliciete \(Q\) is het resultaat dezelfde Hessenberg-matrix als bij de expliciete stap.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-afsplitsen': {
    doelen: [
      tex`Stelling 9.2.5 formuleren en het verband met deelruimte-iteratie uitleggen;`,
      tex`verklaren waarom \(a_{m,m-1}\) kwadratisch naar nul gaat;`,
      tex`uitleggen waarom \(\ell=2\) nodig is voor complex toegevoegde eigenwaarden van een reële matrix;`,
      tex`beschrijven hoe het algoritme na afsplitsen verdergaat.`,
    ],
    kern: [
      tex`<b>Stelling 9.2.5:</b> de impliciete stap doet deelruimte-iteratie met \(p(A^{(k-1)})\) op alle \(\langle e_1,\dots,e_j\rangle\) tegelijk.`,
      tex`Verschuivingen = eigenwaarden van het \(\ell\times\ell\) blok rechtsonder. Dan gaat \(a_{m-\ell+1,m-\ell}\to0\).`,
      tex`Factor \(|\lambda_m-\rho|/|\lambda_{m-1}-\rho|\), en \(\rho\) wordt zelf elke stap beter: <b>kwadratische</b> convergentie (kubisch bij symmetrische matrices).`,
      tex`Complex paar bij een reële matrix: een reële \(\rho\) ligt even ver van \(\lambda\) en \(\bar\lambda\), dus factor 1. Met \(\ell=2\) en \(\rho,\bar\rho\) is \(p(z)=(z-\rho)(z-\bar\rho)\) reëel: alles blijft reëel.`,
      tex`<b>Afsplitsen:</b> is een subdiagonaalelement verwaarloosbaar, zet het op nul en ga verder met de kleinere blokken. Eindresultaat: (reële) Schur-vorm.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Het subdiagonaalelement is \(10^{-2}\). Hoeveel stappen tot het onder \(10^{-15}\) zit bij kwadratische convergentie (constante 1)? En bij lineaire convergentie met factor \(0.1\)?</p>`,
        a: tex`<p>Kwadratisch: \(10^{-2}\to10^{-4}\to10^{-8}\to10^{-16}\): 3 stappen. Lineair met factor \(0.1\): één decimaal per stap, dus 13 stappen. Daarom kost het QR-algoritme in de praktijk maar enkele stappen per eigenwaarde.</p>` },
      { t: 'begrip', q: tex`<p>Waarom wordt de convergentie kwadratisch als je \(\rho=a_{mm}\) kiest?</p>`,
        a: tex`<p>Is \(a_{m,m-1}=\varepsilon\) klein, dan is de matrix bijna blokdriehoeks, en wijkt \(a_{mm}\) maar \(\mathcal{O}(\varepsilon)\) af van \(\lambda_m\). De convergentiefactor van die stap is \(|\lambda_m-\rho|/|\lambda_{m-1}-\rho|=\mathcal{O}(\varepsilon)\). Het nieuwe subdiagonaalelement is dus \(\varepsilon\cdot\mathcal{O}(\varepsilon)=\mathcal{O}(\varepsilon^2)\). Bij een symmetrische matrix is \(a_{mm}\) een Rayleigh-quotiënt met fout \(\mathcal{O}(\varepsilon^2)\), wat kubische convergentie geeft.</p>` },
      { t: 'examen', q: tex`<p>Een reële \(3\times3\) matrix heeft eigenwaarden \(2\) en \(0.7\pm1.35i\). Beschrijf hoe het impliciet verschoven QR-algoritme alle eigenwaarden vindt, en waarom je nooit complex hoeft te rekenen.</p>`,
        a: tex`<ol><li>Herleid tot Hessenberg-vorm (één reflectie).</li>
<li>Neem \(\ell=2\): de verschuivingen zijn de eigenwaarden van het \(2\times2\) blok rechtsonder. Zijn die complex, dan zijn ze toegevoegd, en \(p(z)=z^2-sz+t\) met \(s\) het spoor en \(t\) de determinant van dat blok is reëel. Dus \(x=p(A)e_1\) en alle reflecties zijn reëel.</li>
<li>Het element \(a_{21}\) gaat kwadratisch naar nul. Zodra het verwaarloosbaar is, splitst het \(2\times2\) blok rechtsonder af; zijn eigenwaarden \(0.7\pm1.35i\) bereken je met de abc-formule. Het \(1\times1\) blok linksboven is \(2\).</li></ol>
<p>Met \(\ell=1\) en een reële \(\rho\) zou dit niet lukken: de factor is 1.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h9-overzicht': {
    doelen: [
      tex`voor een concreet probleem de juiste methode kiezen en die keuze verantwoorden;`,
      tex`alle methodes zien als varianten van één idee: de methode van de machten met een veelterm (of rationale functie) van \(A\) op een deelruimte.`,
    ],
    kern: [
      tex`<b>Enkele eigenwaarden, grote ijle matrix:</b> Arnoldi (Lanczos als \(A=A^*\)), met herstarts. Extreme en geïsoleerde eigenwaarden komen eerst.`,
      tex`<b>Eigenwaarde bij een gekende schatting \(\sigma\):</b> inverse iteratie met verschuiving of Rayleigh-quotiënt-iteratie (één factorisatie per \(\sigma\)).`,
      tex`<b>Alle eigenwaarden, \(m\lesssim10^3\):</b> Hessenberg-reductie en daarna het impliciet verschoven QR-algoritme met afsplitsen.`,
      tex`<b>Rode draad:</b> machten (\(z^k\), één vector), deelruimte-iteratie (\(z^k\), \(n\) vectoren), Arnoldi (beste \(p\) van graad \(k\)), QR (\(\prod(z-\rho_i)\) op alle geneste ruimten).`,
    ],
    oefen: [
      { t: 'begrip', q: tex`<p>Welke methode kies je? (a) PageRank: dominante eigenvector van een gigantische ijle matrix, met \(|\lambda_2/\lambda_1|\le0.85\). (b) Alle eigenwaarden van een volle \(400\times400\) matrix. (c) De eigenwaarde dichtst bij \(3.7\) van een ijle \(10^4\times10^4\) matrix. (d) De 10 kleinste eigenwaarden van een ijle symmetrische \(10^6\times10^6\) matrix.</p>`,
        a: tex`<ul><li>(a) De methode van de machten: één matrix-vectorproduct per stap, gegarandeerde factor 0.85.</li>
<li>(b) Hessenberg-reductie plus impliciet verschoven QR (MATLAB <span class="mono">eig</span>).</li>
<li>(c) Inverse iteratie met \(\sigma=3.7\) (één ijle LU) of Rayleigh-quotiënt-iteratie. Ook Arnoldi op \((\sigma I-A)^{-1}\) kan.</li>
<li>(d) Lanczos met herstarts (MATLAB <span class="mono">eigs</span>): de kleinste eigenwaarden zijn extreem en komen dus vroeg.</li></ul>` },
      { t: 'begrip', q: tex`<p>Rangschik naar convergentiesnelheid: methode van de machten, inverse iteratie met vaste \(\sigma\), Rayleigh-quotiënt-iteratie, het QR-algoritme met Rayleigh-verschuiving (symmetrisch).</p>`,
        a: tex`<p>Machten: lineair met \(|\lambda_2/\lambda_1|\). Inverse iteratie met vaste \(\sigma\): ook lineair, maar met een factor die klein is als \(\sigma\) goed is. Rayleigh-quotiënt-iteratie en QR met Rayleigh-verschuiving bij een symmetrische matrix: kubisch, want de verschuiving wordt in elke stap beter. Snelheid per stap is niet alles: kijk ook naar de kost per stap.</p>` },
      { t: 'examen', q: tex`<p>Leg uit in welke zin het QR-algoritme "de methode van de machten" is.</p>`,
        a: tex`<p>Volgens Stelling 9.2.5 is één impliciete QR-stap deelruimte-iteratie met \(p(A)\) op \(\langle e_1,\dots,e_j\rangle\) voor alle \(j\) tegelijk. Deelruimte-iteratie is de methode van de machten op meerdere vectoren, en \(p(A)\) heeft door spectral mapping dezelfde eigenvectoren als \(A\) met eigenwaarden \(p(\lambda_i)\). De verschuivingen kiezen dus welke eigenwaarden "dominant" of juist "kleinst" worden, en daardoor welke rechtsonder afsplitsen.</p>` },
    ],
  },
};

lessons.forEach(l => { if (STUDIE[l.id]) Object.assign(l, STUDIE[l.id]); });
