/* =====================================================================
   Examenvragen · hoofdstuk 9: Eigenwaardenalgoritmes
   ===================================================================== */

/* de twee monische veeltermen uit het voorbeeld van vraag 9.2 */
function h9Veelterm() {
  const xs = range(0.6, 4.4, 77), p = z => z * z - 5 * z + 5, q = z => (z - 1) * (z - 4);
  return `<figure class="fig-plot">${ui.plot({
    x: [0.5, 4.5], y: [-3, 3], width: 520, height: 210, xticks: [1, 2, 3, 4], yticks: [-2, 0, 2],
    aria: 'de veeltermen z² − 5z + 5 en (z − 1)(z − 4) met hun waarden in 1, 2, 3 en 4',
    series: [
      { pts: xs.map(z => [z, q(z)]), color: 'var(--muted)', width: 1.6, dash: '5 4', label: '(z − 1)(z − 4)' },
      { pts: xs.map(z => [z, p(z)]), color: 'var(--accent)', width: 2, label: 'z² − 5z + 5' },
      { pts: [1, 2, 3, 4].map(z => [z, p(z)]), noLine: true, marker: true, r: 4.5, color: 'var(--accent)' },
      { pts: [1, 2, 3, 4].map(z => [z, q(z)]), noLine: true, marker: true, r: 3.5, color: 'var(--muted)' },
    ],
  })}<figcaption>Waarden in de eigenwaarden 1, 2, 3 en 4. De blauwe veelterm is overal \\(\\pm1\\), de grijze is twee keer 0 en twee keer \\(-2\\).</figcaption></figure>`;
}

examLes({
  id: 'hE-h9',
  title: 'Hoofdstuk 9 · Eigenwaardenalgoritmes',
  lead: 'Vier examenvragen over Arnoldi, zijn convergentie, deelruimte-iteratie en het impliciet verschoven QR-algoritme.',
  vragen: [
    {
      titel: 'Vraag 9.1 · Het algoritme van Arnoldi',
      stem: tex`<p>Beschouw het algoritme van Arnoldi.</p>`,
      les: [['h9-krylov', 'Krylov-ruimten en Arnoldi'], ['h9-ritz', 'Ritz-waarden'], ['h9-lanczos', 'Lanczos'], ['h2-gram-schmidt', 'Gram-Schmidt']],
      delen: [
        {
          q: tex`Voor welk soort problemen is dit algoritme geschikt? Waarom? Geef een voorbeeld in de context van grafen.`,
          a: tex`<h4>1. Grote, ijle matrices</h4>
<p>Arnoldi is geschikt om <b>enkele</b> eigenwaarden van een <b>grote</b> vierkante matrix te benaderen, vooral als de matrix ijl is.</p>
<p>Het algoritme verandert de matrix niet. Het gebruikt ze enkel in matrix-vectorproducten \(Aq_j\). Zo'n product kost hoogstens \(2m^2\) bewerkingen, en bij een ijle matrix zoveel als het aantal niet-nullen. Een volledige ontbinding met het QR-algoritme kost van orde \(m^3\) en vult de matrix op.</p>
<h4>2. Welke eigenwaarden</h4>
<p>Elke stap breidt de Krylov-ruimte uit met één dimensie en geeft één Ritz-waarde meer. De Ritz-waarden aan de rand van het spectrum convergeren eerst.</p>
<h4>3. Voorbeeld met een graaf</h4>
<p>Bij graafpartitionering zoek je de eigenvector bij \(\lambda_{N-1}\), de op één na kleinste eigenwaarde van de graaf-Laplaciaan \(L\). De graaf kan heel groot zijn, en \(L\) is ijl, want een knoop heeft maar weinig buren. \(\lambda_{N-1}\) ligt aan de onderkant van het spectrum. \(L\) is symmetrisch, dus je gebruikt de variant van Lanczos, waarbij \(H_k\) tridiagonaal is.</p>`,
        },
        {
          q: tex`Leg in detail uit hoe een orthonormale basis van een Krylov-ruimte wordt opgebouwd.`,
          a: () => tex`<h4>1. De Krylov-ruimte</h4>
<p>De Krylov-ruimte is</p>
$$\mathcal K_k(A,b)=\langle b,Ab,A^2b,\dots,A^{k-1}b\rangle. \tag{9.7}$$
<h4>2. Eén stap</h4>
<p>Je wil een geneste orthonormale basis \(q_1,\ldots,q_k\), die je stap per stap uitbreidt. Begin met \(q_1=b/\|b\|_2\). In stap \(j\) neem je als nieuwe richting niet \(A^jb\), maar \(v_j=Aq_j\). Dat ligt in \(\mathcal K_{j+1}\) en geeft dezelfde ruimte, want \(q_j\) bevat een component langs \(A^{j-1}b\). Daarna maak je \(v_j\) loodrecht op \(q_1,\ldots,q_j\) met Gram-Schmidt en normaliseer je.</p>
${algo('Algoritme 6 · Arnoldi, orthonormale basis van Krylov-ruimte', ['q₁ = b / ‖b‖₂', 'for j = 1, 2, 3, … do', '    vⱼ = A qⱼ', '    for i = 1 to j do', '        hᵢⱼ = qᵢ* vⱼ', '        vⱼ = vⱼ − hᵢⱼ qᵢ', '    end for', '    hⱼ₊₁,ⱼ = ‖vⱼ‖₂', '    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ', 'end for'])}
<h4>3. In matrixvorm</h4>
<p>Herschrijf de laatste regels als \(Aq_j=\sum_{i=1}^{j+1}h_{ij}q_i\). In matrixvorm is dat</p>
$$AQ_k=Q_kH_k+q_{k+1}e_k^T\,h_{k+1,k}, \tag{9.8}$$
<p>met \(H_k\) de \(k\times k\) Hessenberg-matrix van de coëfficiënten \(h_{ij}\). Ze is Hessenberg omdat \(Aq_j\) maar tot \(q_{j+1}\) reikt.</p>
<h4>4. Twee bijzondere gevallen</h4>
<p>Als \(h_{j+1,j}=0\), breekt het algoritme af. Dan is \(\mathcal K_j\) een invariante deelruimte van \(A\), en zijn de eigenwaarden van \(H_j\) exact eigenwaarden van \(A\).</p>
<p>Is \(A\) Hermitisch, dan is \(H_k=Q_k^*AQ_k\) ook Hermitisch, dus tridiagonaal. De binnenste lus heeft dan maar twee termen. Dat is het algoritme van Lanczos (Algoritme 7).</p>`,
        },
        {
          q: tex`Hoe worden benaderingen van eigenwaarden bekomen? Leg het verband uit met één of andere orthogonale projectie.`,
          a: tex`<h4>1. De Galerkin-voorwaarde</h4>
<p>Je zoekt een benaderende eigenvector \(Q_ky\) in de Krylov-ruimte, met een benaderende eigenwaarde \(r\). Het residu \(AQ_ky-rQ_ky\) kan niet nul zijn, want \(AQ_ky\) ligt niet helemaal in de ruimte. Je eist daarom dat het residu loodrecht staat op de ruimte. Dat is de Galerkin-voorwaarde,</p>
$$Q_k^*(AQ_ky-rQ_ky)=0\quad\Longleftrightarrow\quad Q_k^*AQ_k\,y=r\,y\quad\Longleftrightarrow\quad H_ky=ry.$$
<p>Hier gebruik je \(Q_k^*Q_k=I\), en uit (9.8) volgt \(Q_k^*AQ_k=H_k\) omdat \(q_{k+1}\perp Q_k\).</p>
<h4>2. Verband met projectie</h4>
<p>De orthogonale projector op \(\mathcal K_k\) is \(P=Q_kQ_k^*\) (hoofdstuk 2). Beperk \(A\) tot de Krylov-ruimte door na elke vermenigvuldiging terug te projecteren, \(x\mapsto PAx\). In de basis \(Q_k\) heeft die afbeelding precies de matrix \(Q_k^*AQ_k=H_k\). De eigenwaarden van \(H_k\) zijn de Ritz-waarden, en de vectoren \(Q_ky\) de Ritz-vectoren. Je lost dus een klein eigenwaardeprobleem van \(k\times k\) op, bijvoorbeeld met het QR-algoritme.</p>
<h4>3. Een goedkope foutcontrole</h4>
<p>Uit (9.8) volgt ook een goedkope foutcontrole. Voor een Ritz-paar is \(AQ_ky-rQ_ky=q_{k+1}h_{k+1,k}(e_k^Ty)\), dus de norm van het residu is \(|h_{k+1,k}|\,|y_k|\).</p>`,
        },
        {
          q: tex`Zou het zinvol zijn om ook een variant te ontwikkelen gebaseerd op het gewijzigd Gram-Schmidt-algoritme (<i>modified Gram-Schmidt</i>)? Waarom wel of niet?`,
          a: tex`<h4>1. Algoritme 6 is al gewijzigd Gram-Schmidt</h4>
<p>Kijk goed naar de binnenste lus van Algoritme 6. Ze berekent \(h_{ij}=q_i^*v_j\) met de vector \(v_j\) die al aangepast is door de vorige aftrekkingen. Dat is precies gewijzigd Gram-Schmidt. Klassiek Gram-Schmidt zou alle \(h_{ij}\) uitrekenen met de oorspronkelijke \(Aq_j\). Algoritme 6 is dus al de MGS-variant. Een nieuwe variant ontwikkelen is in die zin niet nodig.</p>
<h4>2. Wat geen goed idee is</h4>
<p>Wat geen goed idee is, is de vorm van MGS uit hoofdstuk 2 letterlijk toepassen. Die vertrekt van een gekende matrix en orthogonaliseert haar kolommen. Hier zou dat de Krylov-matrix \([b\ \ Ab\ \ \cdots\ \ A^{k-1}b]\) zijn. Dat werkt om twee redenen slecht.</p>
<ol><li>Je moet alle kolommen vooraf kennen, terwijl Arnoldi de ruimte stap per stap uitbreidt tot de Ritz-waarden goed genoeg zijn.</li>
<li>De kolommen \(A^jb\) zijn de iteraties van de methode van de machten. Voor grote \(j\) wijzen ze allemaal bijna naar de dominante eigenvector. De Krylov-matrix is dan uiterst slecht geconditioneerd, en bij het orthogonaliseren treden gevaarlijke aftrekkingen op. De informatie over de andere richtingen is dan al verloren voor je begint.</li></ol>
<h4>3. Voorbeeld</h4>
<p>Neem \(A=\operatorname{diag}(1,2,\ldots,100)\), \(b=[1\ \cdots\ 1]^T\) en \(k=20\). De Krylov-matrix heeft dan conditiegetal ongeveer \(3\cdot10^{39}\). Orthogonaliseer je haar met MGS, dan was de grootste Ritz-waarde in één run \(99.9457\) (het juiste getal hangt af van de afronding). Arnoldi geeft \(99.9496\), de juiste Ritz-waarde. Arnoldi vermijdt het probleem door telkens \(Aq_j\) te nemen, het product met een vector die al orthonormaal is.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 9.2 · Convergentie van Arnoldi',
      stem: tex`<p>Bespreek in detail het convergentiegedrag van het algoritme van Arnoldi en hoe het eigenwaarden lokaliseert. Maak hierbij gebruik van de interpretatie van de formule</p>
$$(A-\sigma I)Q_k=Q_k(H_k-\sigma I)+q_{k+1}e_k^Th_{k+1,k}$$
<p>en de eigenschap</p>
$$\hat p=\arg\min_{p\in\mathcal M_k}\|p(A)b\|_2\iff\hat p(z)=\det(zI-H_k).$$
<p>Wiskundige bewijzen zijn niet nodig.</p>`,
      les: [['h9-convergentie', 'Waarom extreme eigenwaarden eerst?'], ['h9-ritz', 'Ritz-waarden']],
      delen: [
        {
          a: () => tex`<h4>1. Algemeen gedrag</h4>
<p>De Ritz-waarden convergeren kwalitatief lineair. Uiteindelijk neemt de fout per stap ongeveer met een vaste factor af.</p>
<p>Strikt genomen is dat geen lineaire convergentie, want na hoogstens \(m\) stappen is de Krylov-ruimte heel \(\mathbb C^m\) (of een invariante deelruimte), en dan zijn de Ritz-waarden exact.</p>
<p>Arnoldi vindt eerst de <b>extreme</b> eigenwaarden. Dat zijn goed gescheiden eigenwaarden aan de rand van het spectrum, niet noodzakelijk die met de grootste modulus.</p>
<h4>2. De eerste formule, invariantie voor verschuivingen</h4>
<p>Trek \(\sigma Q_k\) af van beide leden van (9.8). Dan krijg je de formule uit de opgave. Ze zegt dat Arnoldi op \((A-\sigma I,b)\) dezelfde basis \(Q_k\) maakt, met de matrix \(H_k-\sigma I\). De Ritz-waarden zijn dus gewoon \(r_i^{(k)}-\sigma\) (Stelling 9.1.2). De reden is dat \(\mathcal K_k(A-\sigma I,b)=\mathcal K_k(A,b)\).</p>
<p>Wat betekent dat? Neem een reële symmetrische matrix met eigenwaarden tussen \(\lambda_{\min}\gt0\) en \(\lambda_{\max}\) (Voorbeeld 9.4). De methode van de machten op \(A\) vindt \(\lambda_{\max}\). Op \(A-\lambda_{\max}I\) liggen de eigenwaarden tussen \(\lambda_{\min}-\lambda_{\max}\) en \(0\), en vindt ze \(\lambda_{\min}\). Arnoldi op \(A\) en op \(A-\lambda_{\max}I\) doet hetzelfde. Het vindt dus beide kanten tegelijk, en maakt geen onderscheid tussen \(\lambda_{\min}\) en \(\lambda_{\max}\). Dat verklaart waarom de <b>rand</b> van het spectrum eerst komt, en niet de grootste modulus. De methode van de machten en deelruimte-iteratie hebben die eigenschap niet.</p>
<h4>3. De tweede eigenschap, veeltermbenadering</h4>
<p>De Ritz-waarden zijn de nulpunten van de monische veelterm van graad \(k\) die \(\|p(A)b\|_2\) zo klein mogelijk maakt (Stelling 9.1.3). Met \(A=X\Lambda X^{-1}\) is dat</p>
$$\min_{p\in\mathcal M_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}b\right\|_2. \tag{9.12}$$
<p>Je wil \(|p(\lambda_i)|\) dus klein maken in alle eigenwaarden tegelijk, met maar \(k\) nulpunten. Buiten zijn nulpunten groeit een monische veelterm snel.</p>
<ul><li>Een <b>losse eigenwaarde</b> aan de rand kan je dus enkel klein maken met een nulpunt er vlak bij.</li>
<li>Een <b>dichte groep</b> eigenwaarden dek je af door de nulpunten over de groep te spreiden, en dan is \(p\) er overal klein zonder dat een nulpunt precies op een eigenwaarde ligt.</li></ul>
<p><b>Besluit.</b> Daarom convergeren losse randeigenwaarden snel, en eigenwaarden in een cluster traag.</p>
<h4>4. Twee voorbeelden</h4>
<p>Heeft de matrix een cluster eigenwaarden en twee uitschieters, dan is een goede veelterm er één met nulpunten bij de twee uitschieters en de andere nulpunten verspreid over het cluster, bijvoorbeeld zoals Chebyshev-knooppunten. Na enkele stappen zijn de twee uitschieters dus al nauwkeurig gevonden.</p>
${h9Veelterm()}
<p>Een klein voorbeeld uit de les is \(A=\operatorname{diag}(1,2,3,4)\), \(b=[1\ 1\ 1\ 1]^T\) en \(k=2\). Dan is \(p(A)b=[p(1)\ p(2)\ p(3)\ p(4)]^T\). Met \(p(z)=(z-1)(z-4)\) is de norm \(\sqrt8\approx2.83\). De karakteristieke veelterm van \(H_2\) is \(z^2-5z+5\), met nulpunten \(1.38\) en \(3.62\). Die geeft \([1\ \,{-1}\ \,{-1}\ \,1]^T\) en norm \(2\), wat kleiner is. De Ritz-waarden liggen dus tussen de eigenwaarden, en schuiven met meer stappen naar de rand.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 9.3 · Van de methode van de machten naar deelruimte-iteratie',
      stem: tex`<p>Bespreek hoe de deelruimte-iteratie de methode van de machten voor het berekenen van eigenwaarden veralgemeent.</p>`,
      les: [['h9-machten', 'De methode van de machten'], ['h9-varianten', 'Inverse iteratie'], ['h9-deelruimte', 'Deelruimte-iteratie']],
      delen: [
        {
          q: tex`Wat is de basisiteratie van de methode van de machten? Toon aan dat ze convergeert naar de dominante eigenvector. Wat is de convergentiefactor?`,
          a: tex`<h4>1. De iteratie</h4>
<p>Start met een vector \(x^{(0)}\) en herhaal</p>
$$p^{(k)}=Ax^{(k-1)},\qquad x^{(k)}=\frac{p^{(k)}}{\|p^{(k)}\|},\qquad k=1,2,3,\dots \tag{9.4}$$
<h4>2. Schrijf \(x^{(0)}\) in eigenvectoren</h4>
<p>Neem \(A\) diagonaliseerbaar met eigenvectoren \(x_1,\ldots,x_m\) en \(|\lambda_1|\gt|\lambda_2|\ge\cdots\ge|\lambda_m|\). Schrijf \(x^{(0)}=\sum_i\alpha_ix_i\) met \(\alpha_1\ne0\). De normalisatie verandert enkel de lengte, dus \(x^{(k)}\) is een veelvoud van</p>
$$A^kx^{(0)}=\sum_{i=1}^m\alpha_i\lambda_i^kx_i=\lambda_1^k\Bigl(\alpha_1x_1+\sum_{i=2}^m\alpha_i\Bigl(\frac{\lambda_i}{\lambda_1}\Bigr)^kx_i\Bigr).$$
<h4>3. De convergentiefactor</h4>
<p>Voor \(i\ge2\) is \(|\lambda_i/\lambda_1|\lt1\), dus die termen gaan naar nul. De richting van \(x^{(k)}\) gaat naar die van \(x_1\). De traagste term is die met \(i=2\). De fout neemt per stap af met de factor</p>
$$\left|\frac{\lambda_2}{\lambda_1}\right|.$$
<p>In Voorbeeld 9.1 is \(\lambda_1=5.0609\) en \(|\lambda_2|=0.8626\), dus de factor is \(0.17\). Per stap win je ongeveer \(0.77\) juiste decimalen.</p>`,
        },
        {
          q: tex`Hoe kan je de bijhorende dominante eigenwaarde schatten?`,
          a: tex`<p><b>Antwoord.</b> Met het Rayleigh-quotiënt van de huidige vector,</p>
$$r(x)=\frac{x^*Ax}{x^*x}.$$
<p>Is \(x\) een eigenvector, dan is \(r(x)\) precies de eigenwaarde. Dat is ook de waarde \(r\) die \(\|Ax-rx\|_2\) minimaliseert, de kleinste-kwadratenoplossing van \(x\,r\approx Ax\). Je kan ook de verhouding van overeenkomstige componenten van \(p^{(k)}\) en \(x^{(k-1)}\) nemen, of \(\|p^{(k)}\|\) als \(x^{(k-1)}\) genormaliseerd is. Het Rayleigh-quotiënt is meestal beter. Voor een symmetrische matrix is de fout op \(r(x^{(k)})\) zelfs evenredig met het kwadraat van de fout op de vector.</p>`,
        },
        {
          q: tex`Hoe kan je de eigenwaarde met de kleinste modulus bekomen? Hoe kan je de eigenwaarde die het dichtst bij \(\sigma\) ligt benaderen?`,
          a: tex`<h4>1. Kleinste modulus: inverse iteratie</h4>
<p>Pas de methode van de machten toe op \(A^{-1}\). Die heeft eigenwaarden \(1/\lambda_i\), dus de eigenwaarde met de kleinste modulus wordt dominant. Je berekent \(A^{-1}\) niet. Je lost in elke stap \(Ap^{(k)}=x^{(k-1)}\) op, met één LU-factorisatie vooraf.</p>
<h4>2. Dichtst bij \(\sigma\): met verschuiving</h4>
<p>Gebruik \((\sigma I-A)^{-1}\), met eigenwaarden \(1/(\sigma-\lambda_i)\). De grootste in modulus hoort bij de \(\lambda_i\) die het dichtst bij \(\sigma\) ligt. De convergentiefactor is</p>
$$\frac{|\sigma-\lambda_{\text{dichtst}}|}{|\sigma-\lambda_{\text{tweede dichtst}}|},$$
<p>dus heel klein als \(\sigma\) dicht bij een eigenwaarde ligt. Neem bijvoorbeeld eigenwaarden \(1\), \(2\) en \(5\) en \(\sigma=1.9\). De factor is \(0.1/0.9\approx0.11\).</p>
<h4>3. Sneller</h4>
<p>Pas je \(\sigma\) in elke stap aan met het Rayleigh-quotiënt, dan heet dat Rayleigh-quotiënt-iteratie. Die convergeert onder milde voorwaarden kubisch.</p>`,
        },
        {
          q: tex`Bespreek de deelruimte-iteratie en toon aan hoe ze de \(n\) dominante eigenvectoren omsluit. Wat is de convergentiefactor?`,
          a: tex`<h4>1. De iteratie</h4>
<p>Vermenigvuldig \(n\) vectoren tegelijk met \(A\), en maak ze daarna opnieuw orthonormaal met een onvolledige QR-factorisatie,</p>
$$P_k=A\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.5}$$
<p>Zonder de QR-stap zouden alle kolommen naar \(x_1\) draaien en bijna evenwijdig worden. De QR-stap verandert de opgespannen ruimte niet. Dus is \(\langle Q_k\rangle=A^k\langle Q_0\rangle\).</p>
<h4>2. Waarom de ruimte naar \(\langle x_1,\ldots,x_n\rangle\) gaat</h4>
<p>Schrijf elke kolom van \(Q_0\) in de eigenvectoren. Na \(k\) stappen is de component langs \(x_i\) vermenigvuldigd met \(\lambda_i^k\). Deel door \(\lambda_n^k\). De componenten langs \(x_1,\ldots,x_n\) blijven even groot of groeien, die langs \(x_{n+1},\ldots,x_m\) krimpen als \(|\lambda_{n+1}/\lambda_n|^k\). Omdat de ruimte dimensie \(n\) houdt (voor bijna alle startmatrices), geldt bij \(|\lambda_n|\gt|\lambda_{n+1}|\)</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle x_1,\dots,x_n\rangle, \tag{9.6}$$
<p>met convergentiefactor</p>
$$\left|\frac{\lambda_{n+1}}{\lambda_n}\right|.$$
<h4>3. Genest</h4>
<p>De QR-factorisatie is genest. De eerste \(j\) kolommen van \(Q_k\) doen dus precies deelruimte-iteratie met \(j\) vectoren. Voor \(n=1\) is dat de methode van de machten. Zijn de \(n+1\) grootste moduli allemaal verschillend, dan convergeert elke geneste ruimte \(\langle q_1^{(k)},\ldots,q_j^{(k)}\rangle\) naar \(\langle x_1,\ldots,x_j\rangle\), met factor \(|\lambda_{j+1}/\lambda_j|\).</p>`,
        },
        {
          q: tex`Hoe kan je nu de eigenwaarden en eigenvectoren bekomen? Welke methode kan je hiervoor gebruiken?`,
          a: tex`<h4>1. Na convergentie</h4>
<p>Na convergentie is \(\langle Q\rangle\) een invariante deelruimte, \(AQ=QS\) met \(S=Q^*AQ\) een kleine \(n\times n\) matrix. Als \(Sy=\lambda y\), dan is \(A(Qy)=QSy=\lambda\,Qy\). De eigenwaarden van \(S\) zijn dus precies de \(n\) dominante eigenwaarden van \(A\), en de eigenvectoren zijn \(x_i=Qy_i\).</p>
<h4>2. Tijdens de iteratie</h4>
<p>Tijdens de iteratie gebruik je hetzelfde idee als benadering. Dat is de Rayleigh-Ritz-procedure. Bereken \(Q_k^*AQ_k\) en zijn eigenwaarden, en neem die als schattingen. Voor \(n=1\) is dat gewoon het Rayleigh-quotiënt.</p>
<h4>3. Welke methode?</h4>
<p>Het kleine eigenwaardeprobleem van \(n\times n\) los je op met het (impliciet verschoven) QR-algoritme. Door de geneste structuur kan je ook gewoon de diagonaal van \(Q_k^*AQ_k\) aflezen. Die matrix wordt bovendriehoeks, met de eigenwaarden op de diagonaal. Laat je \(n=m\) en vertrek je van \(Q_0=I\), dan is dat precies het idee achter het QR-algoritme.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 9.4 · Het impliciet verschoven QR-algoritme',
      stem: tex`<p>Bespreek het impliciet verschoven QR-algoritme.</p>`,
      les: [['h9-hessenberg', 'Hessenberg-vorm'], ['h9-verschuivingen', 'Verschuivingen en afsplitsen'], ['h9-qr-stap', 'Eén stap van het QR-algoritme'], ['h9-afsplitsen', 'Afsplitsen van eigenwaarden']],
      delen: [
        {
          q: tex`Bespreek de deelruimte-iteratie op \(p(A)\) in plaats van \(A\), met \(p(A)=(A-\rho_1I)\cdots(A-\rho_\ell I)\). Welke interpretatie kan je geven aan \(\rho_i\)?`,
          a: tex`<h4>1. De iteratie</h4>
<p>Neem de deelruimte-iteratie op de volledige ruimte, met \(Q_0=I\), en vermenigvuldig met \(p(A)\),</p>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.15}$$
<p>Door de geneste QR-factorisatie is \(\langle q_1^{(k)},\ldots,q_j^{(k)}\rangle=p(A)^k\langle e_1,\ldots,e_j\rangle\) voor elke \(j\) (9.16).</p>
<h4>2. Convergentie</h4>
<p>\(p(A)=X\operatorname{diag}(p(\lambda_1),\ldots,p(\lambda_m))X^{-1}\) heeft dezelfde eigenvectoren als \(A\), en eigenwaarden \(p(\lambda_i)\). Nummer zo dat \(|p(\lambda_1)|\ge\cdots\ge|p(\lambda_m)|\). Dan convergeert \(\langle q_1^{(k)},\ldots,q_{m-\ell}^{(k)}\rangle\) naar \(\langle x_1,\ldots,x_{m-\ell}\rangle\) met factor</p>
$$\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right|.$$
<h4>3. Betekenis van \(\rho_i\)</h4>
<p>De \(\rho_i\) zijn <b>verschuivingen</b>, schattingen van de eigenwaarden die je wil afsplitsen. Ligt \(\rho_i\) dicht bij een eigenwaarde, dan is \(p\) daar bijna nul. Die eigenwaarden komen achteraan, en de factor is heel klein. Na convergentie is \(Q_k^*AQ_k\) blok-bovendriehoeks, en zijn de eigenwaarden van het \(\ell\times\ell\) blok rechtsonder de eigenwaarden dicht bij de verschuivingen (Stelling 9.2.4).</p>
<h4>4. Voorbeeld</h4>
<p>Neem eigenwaarden \(1\), \(2\) en \(5\) en \(\rho_1=1.9\). Dan is \(|p|=0.9,\ 0.1,\ 3.1\), dus 2 komt achteraan met factor \(0.1/0.9\approx0.11\). Met \(\rho_1=1.99\) wordt de factor \(0.01\).</p>`,
        },
        {
          q: tex`Waarom is dit algoritme inefficiënt?`,
          a: tex`<h4>1. Elke stap is duur</h4>
<p>Elke stap vraagt \(p(A)Q_{k-1}\). Dat zijn \(\ell\) producten van volle \(m\times m\) matrices, elk ongeveer \(2m^3\) bewerkingen. Daarna volgt een volledige QR-factorisatie van \(m\times m\), nog eens van orde \(m^3\). Een stap kost dus van orde \(m^3\), en je hebt veel stappen nodig.</p>
<h4>2. De verschuivingen veranderen</h4>
<p>Bovendien wil je de verschuivingen bij elke stap aanpassen aan de beste schattingen, en dan moet je \(p(A)\) telkens opnieuw opbouwen. Het algoritme rekent ook met de oorspronkelijke \(A\) en buit de Hessenberg-structuur niet uit.</p>`,
        },
        {
          q: tex`Bespreek hoe het impliciete QR-algoritme werkt voor een matrix \(A^{(0)}\) in Hessenberg-vorm. Wat gebeurt er in één iteratiestap \(A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}\)?`,
          a: tex`<h4>1. Vooraf naar Hessenberg-vorm</h4>
<p>Eerst breng je \(A\) met Householder-reflecties in Hessenberg-vorm, \(A^{(0)}=Q_0^*AQ_0\). Dat kost één keer \(\tfrac{10}3m^3\). Eén stap zoekt dan een unitaire \(Q^{(k)}\) met drie eigenschappen.</p>
<ol><li>\(Q^{(k)}\) is unitair, dus de eigenwaarden blijven dezelfde.</li>
<li>De eerste kolom van \(Q^{(k)}\) is evenredig met \(p^{(k)}(A^{(k-1)})e_1\).</li>
<li>\(A^{(k)}\) is weer Hessenberg.</li></ol>
<h4>2. Eén stap</h4>
<ol><li>Bereken \(x=\gamma\,p(A^{(k-1)})e_1\) door \(e_1\) achtereenvolgens met \(A^{(k-1)}-\rho_iI\) te vermenigvuldigen. Door de Hessenberg-vorm heeft \(x\) maar \(\ell+1\) elementen verschillend van nul.</li>
<li>Kies een Householder-reflectie \(Q_1\) op de eerste \(\ell+1\) rijen met \(Q_1e_1=x\). Bereken \(Q_1^*A^{(k-1)}Q_1\). Linksboven verschijnt een uitstulping (bulge) onder de subdiagonaal.</li>
<li>Duw de uitstulping met reflecties \(Q_{2,\ell+2},\ldots,Q_{m-1,m}\) langs de diagonaal naar rechtsonder, tot ze uit de matrix valt. Geen van die reflecties raakt rij of kolom 1. Dus blijft de eerste kolom van \(Q^{(k)}=Q_1Q_2\) gelijk aan \(x\).</li></ol>
<h4>3. Kost en afsplitsen</h4>
<p>Elke reflectie werkt op \(\ell+1\) rijen en kolommen. Een stap kost zo ongeveer \(6(\ell+1)m^2\) bewerkingen in plaats van orde \(m^3\). Na de stap kijk je naar het element net onder de diagonaal rechtsonder. Is het kleiner dan de tolerantie, dan zet je het op nul en splits je het blok af.</p>`,
        },
        {
          q: tex`Bewijs dat zo'n iteratiestap equivalent is met de deelruimte-iteratie op \(p(A)\).`,
          a: tex`<p>Te bewijzen (Stelling 9.2.5). Als alle subdiagonaalelementen van \(A^{(k)}\) verschillend zijn van nul, dan is</p>
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=p^{(k)}(A^{(k-1)})\,\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m.$$
<p>Bewijs in drie stappen.</p>
<ol><li>Schrijf \(A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}\) als \(A^{(k-1)}Q^{(k)}=Q^{(k)}A^{(k)}\). Omdat \(A^{(k)}\) Hessenberg is, is dat de Arnoldi-betrekking voor \(A^{(k-1)}\) met startvector \(q_1^{(k)}\). Dus is \(\langle q_1^{(k)},\ldots,q_j^{(k)}\rangle=\mathcal K_j\bigl(A^{(k-1)},q_1^{(k)}\bigr)\).</li>
<li>\(q_1^{(k)}\) is evenredig met \(p^{(k)}(A^{(k-1)})e_1\), en \(A^{(k-1)}\) commuteert met \(p^{(k)}(A^{(k-1)})\). Dus is \((A^{(k-1)})^ip(A^{(k-1)})e_1=p(A^{(k-1)})(A^{(k-1)})^ie_1\) en
$$\mathcal K_j\bigl(A^{(k-1)},p^{(k)}(A^{(k-1)})e_1\bigr)=p^{(k)}(A^{(k-1)})\,\mathcal K_j\bigl(A^{(k-1)},e_1\bigr).$$</li>
<li>\(A^{(k-1)}\) is Hessenberg met elementen verschillend van nul op de subdiagonaal. Dan reikt \((A^{(k-1)})^ie_1\) precies tot rij \(i+1\), en is \(\mathcal K_j(A^{(k-1)},e_1)=\langle e_1,\ldots,e_j\rangle\).</li></ol>
<p><b>Besluit.</b> Samen geven die drie gelijkheden de stelling. Combineer je alle stappen, met \(\mathcal Q^{(k)}=Q^{(1)}\cdots Q^{(k)}\), dan vind je</p>
$$\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle=p^{(k)}(A^{(0)})\cdots p^{(1)}(A^{(0)})\,\langle e_1,\dots,e_j\rangle.$$
<p>Dat is (9.16), met de extra vrijheid dat de veelterm per stap mag veranderen. Het QR-algoritme doet dus impliciet deelruimte-iteratie op \(p(A)\), zonder \(p(A)\) ooit uit te rekenen.</p>`,
        },
        {
          q: tex`Hoe zou je de \(\rho_i\) kiezen tijdens de iteratiestappen van het impliciete QR-algoritme voor (1) een symmetrische matrix en (2) een willekeurige matrix?`,
          a: tex`<h4>1. Algemene regel</h4>
<p>Neem als verschuivingen de eigenwaarden van het \(\ell\times\ell\) blok rechtsonder van \(A^{(k-1)}\). Dat blok is bij bijna-convergentie een goede benadering van een afsplitsbaar blok. Zo worden de verschuivingen elke stap beter, en convergeert het subdiagonaalelement kwadratisch naar nul (bij symmetrische matrices zelfs kubisch).</p>
<h4>2. Symmetrische matrix</h4>
<p>Een reële symmetrische matrix heeft enkel reële eigenwaarden. Dan volstaat \(\ell=1\), met \(\rho^{(k)}=a_{mm}^{(k-1)}\), het laatste diagonaalelement. De Hessenberg-vorm is hier tridiagonaal, dus een stap is nog goedkoper.</p>
<h4>3. Willekeurige matrix</h4>
<p>Een reële niet-symmetrische matrix kan complex toegevoegde paren hebben. Met \(\ell=1\) en een reële verschuiving kan je zo'n paar nooit vangen, en complexe verschuivingen dwingen je tot complexe rekenkunde. Neem daarom \(\ell=2\), met de twee eigenwaarden van het \(2\times2\) blok rechtsonder. Die zijn allebei reëel of een toegevoegd paar. Dan is \(p(z)=(z-\rho_1)(z-\rho_2)\) een reële veelterm, en blijft alles reëel. Je splitst dan \(2\times2\) blokken af. Voor een complexe matrix kan ook \(\ell=1\) met een complexe verschuiving.</p>`,
        },
      ],
    },
  ],
});
