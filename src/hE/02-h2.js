/* =====================================================================
   Examenvragen · hoofdstuk 2: Benadering van vectoren
   ===================================================================== */
/* v = Pv + (I-P)v, schuine projectie op S1 langs S2 */
const h2Projector = () => schets(300, 190, 'vector v ontbonden in Pv langs S1 en (I-P)v langs S2', o =>
  o.lijn(20, 150, 285, 150) + o.lijn(44, 190, 116, 10) + o.tekst(284, 170, 'R(P)', 'var(--muted)', 'end') + o.tekst(122, 22, 'N(P)', 'var(--muted)')
  + o.lijn(60, 150, 60, 150) + o.pijl(60, 150, 160, 150, 'a') + o.pijl(160, 150, 200, 50, 'w', true) + o.pijl(60, 150, 200, 50, 'h')
  + o.tekst(206, 48, 'v', 'var(--hot)') + o.tekst(112, 170, 'Pv', 'var(--accent)', 'middle') + o.tekst(190, 108, '(I − P)v', 'var(--warm)'),
  tex`\(P\) schuift \(v\) evenwijdig met \(\mathcal N(P)\) tot op \(\mathcal R(P)\).`);
/* spiegeling van x = (3, 0, 4) naar (-5, 0, 0), getekend in het vlak (x1, x3), schaal 22 */
const h2Spiegel = () => schets(300, 180, 'spiegeling van x op een veelvoud van e1 ten opzichte van het vlak loodrecht op v', o =>
  o.lijn(15, 130, 285, 130) + o.tekst(284, 148, 'e₁', 'var(--muted)', 'end') + o.lijn(95, 20, 172, 174, 'var(--ink)', true) + o.tekst(90, 16, 'spiegelvlak', 'var(--ink)', 'middle')
  + o.pijl(40, 130, 214, 43, 'w', true) + o.pijl(150, 130, 216, 42, 'h') + o.pijl(150, 130, 40, 130, 'a')
  + o.tekst(222, 42, 'x', 'var(--hot)') + o.tekst(60, 150, 'Fx', 'var(--accent)', 'middle') + o.tekst(150, 66, 'v', 'var(--warm)'),
  tex`\(x=[3\ 0\ 4]^T\) in het vlak van de eerste en derde coördinaat. De richting \(v=x-Fx\) staat loodrecht op het spiegelvlak.`);

examLes({
  id: 'hE-h2',
  title: 'Hoofdstuk 2 · Benadering van vectoren',
  lead: 'Vier examenvragen over projectoren en de QR-factorisatie.',
  vragen: [
    {
      titel: 'Vraag 2.1 · Projectoren',
      stem: tex`<p>Bespreek het begrip projector in de ruimte \(\mathbb C^m\).</p>`,
      les: [['h2-projectoren', 'Projectoren']],
      delen: [
        {
          q: tex`Geef de definitie. Waarop wordt geprojecteerd, en in welke richting?`,
          a: () => tex`<h4>1. Definitie</h4>
<p>Een projector is een matrix \(P\in\mathbb C^{m\times m}\) die idempotent is, dus \(P^2=P\).</p>
<h4>2. Bereik en nulruimte</h4>
<p>Elke vector \(v\) splits je als</p>
$$v=Pv+(I-P)v.$$
<p>Het eerste stuk \(Pv\) ligt in het bereik \(\mathcal R(P)\). Het tweede stuk ligt in de nulruimte \(\mathcal N(P)\), want \(P(I-P)v=(P-P^2)v=0\). Een projector projecteert dus op \(\mathcal R(P)\) in de richting van \(\mathcal N(P)\).</p>
${h2Projector()}
<p>Ligt \(v\) al in \(\mathcal R(P)\), dan is \(v=Pu\) en dus \(Pv=P^2u=Pu=v\). Een tweede keer projecteren verandert niets meer.</p>
<h4>3. De complementaire projector</h4>
<p>De complementaire projector \(\tilde P=I-P\) is ook een projector. Hij projecteert op \(\mathcal N(P)\) in de richting van \(\mathcal R(P)\).</p>`,
        },
        {
          q: tex`Leid een expliciete uitdrukking af voor de projector \(P_{S_1,S_2}\) die projecteert op \(S_1=\langle a_1,\ldots,a_n\rangle\) in de richting van \(S_2=\langle b_1,\ldots,b_n\rangle^\perp\).`,
          a: tex`<h4>1. Zet de basissen in matrices</h4>
<p>Zet de basisvectoren als kolommen in \(A=[a_1\cdots a_n]\) en \(B=[b_1\cdots b_n]\), beide \(m\times n\). De kolommen van \(B\) spannen dus \(S_2^\perp\) op. Neem een willekeurige \(v\) en noem \(v_1=P_{S_1,S_2}v\).</p>
<h4>2. Druk de twee eisen uit</h4>
<p>Het beeld ligt in \(S_1\), dus \(v_1=Ay\) voor een zekere \(y\in\mathbb C^n\). De richting van projectie is \(S_2\), dus \(v-v_1\in S_2\). Dat is hetzelfde als \(v-v_1\perp S_2^\perp\), of</p>
$$b_j^*(v-Ay)=0,\ j=1,\ldots,n\quad\Longleftrightarrow\quad B^*Ay=B^*v.$$
<h4>3. \(B^*A\) is inverteerbaar</h4>
<p>De \(n\times n\) matrix \(B^*A\) is inverteerbaar. Stel immers \(B^*Ay=0\). Dan staat \(Ay\) loodrecht op \(S_2^\perp\), dus \(Ay\in S_2\). Maar ook \(Ay\in S_1\), en \(S_1\cap S_2=\{0\}\). Dus \(Ay=0\), en omdat de kolommen van \(A\) onafhankelijk zijn is \(y=0\).</p>
<p><b>Besluit.</b> Daarmee volgt \(y=(B^*A)^{-1}B^*v\) en</p>
$$P_{S_1,S_2}=A(B^*A)^{-1}B^*. \tag{2.12}$$
<p>Ter controle is dit idempotent, want \(A(B^*A)^{-1}\underbrace{B^*A(B^*A)^{-1}}_{I}B^*=A(B^*A)^{-1}B^*\).</p>`,
        },
        {
          q: tex`Bewijs dat een projector \(P\) een orthogonale projector is als en alleen als \(P=P^*\).`,
          a: tex`<p>Een projector is orthogonaal als \(\mathcal R(P)\) en \(\mathcal N(P)\) loodrecht op elkaar staan.</p>
<h4>1. Orthogonaal geeft \(P=P^*\)</h4>
<p>Neem een orthonormale basis \(q_1,\ldots,q_n\) van \(\mathcal R(P)\) en een orthonormale basis \(q_{n+1},\ldots,q_m\) van \(\mathcal N(P)\). Omdat beide ruimten loodrecht staan, is \(Q=[q_1\cdots q_m]\) unitair. Er geldt \(PQ=[q_1\cdots q_n\ 0\cdots0]\), dus</p>
$$Q^*PQ=\operatorname{diag}(1,\ldots,1,0,\ldots,0).$$
<p>Die matrix is reëel en diagonaal, dus gelijk aan haar eigen toegevoegde. Zo krijg je \(Q^*PQ=(Q^*PQ)^*=Q^*P^*Q\). Vermenigvuldig links met \(Q\) en rechts met \(Q^*\), dan staat er \(P=P^*\).</p>
<h4>2. \(P=P^*\) geeft orthogonaal</h4>
<p>Neem \(x=Pu\in\mathcal R(P)\) en \(y\in\mathcal N(P)\). Dan is</p>
$$x^*y=u^*P^*y=u^*Py=u^*0=0.$$
<p><b>Besluit.</b> Elke vector uit het bereik staat dus loodrecht op elke vector uit de nulruimte.</p>`,
        },
        {
          q: tex`Beschouw de uitmiddelingsmatrix \(T\) met $$T[x_1\ \cdots\ x_m]^T=\dfrac{x_1+\cdots+x_m}{m}[1\ \cdots\ 1]^T.$$ Is \(T\) een projector? Een orthogonale projector?`,
          a: tex`<p><b>Antwoord.</b> Ja, \(T\) is een orthogonale projector.</p>
<h4>1. Schrijf \(T\) uit</h4>
<p>Met \(\mathbf 1=[1\cdots1]^T\) is \(x_1+\cdots+x_m=\mathbf 1^Tx\), dus</p>
$$T=\frac1m\,\mathbf 1\mathbf 1^T,$$
<p>de matrix met overal \(1/m\).</p>
<h4>2. \(T^2=T\)</h4>
<p>Het is een projector, want \(\mathbf 1^T\mathbf 1=m\) en dus</p>
$$T^2=\frac1{m^2}\,\mathbf 1(\mathbf 1^T\mathbf 1)\mathbf 1^T=\frac m{m^2}\,\mathbf 1\mathbf 1^T=T.$$
<h4>3. \(T^*=T\)</h4>
<p>Het is een orthogonale projector, want \(T\) is reëel en symmetrisch, dus \(T^*=T\). Je herkent ook \(P_D=A(A^*A)^{-1}A^*\) met \(A=\mathbf 1\). \(T\) projecteert loodrecht op de constante vectoren \(\langle\mathbf 1\rangle\). De nulruimte bestaat uit de vectoren met som nul, en die staan inderdaad loodrecht op \(\mathbf 1\).</p>
<h4>4. Voorbeeld</h4>
<p>Neem \(m=3\) en \(x=[1\ 2\ 6]^T\). Het gemiddelde is 3, dus \(Tx=[3\ 3\ 3]^T\). Het verschil \(x-Tx=[-2\ {-1}\ 3]^T\) heeft som nul en staat loodrecht op \(\mathbf 1\).</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 2.2 · QR met Householder-transformaties',
      stem: tex`<p>Bespreek hoe je met Householder-transformaties (reflecties) een QR-factorisatie van een matrix \(A\in\mathbb C^{m\times n}\) berekent.</p>`,
      les: [['h2-householder', 'Householder-transformaties'], ['h9-hessenberg', 'Naar een gelijkvormige Hessenberg-matrix']],
      delen: [
        {
          q: tex`Wat betekent de uitdrukking \(F_m=I_m-2\dfrac{vv^*}{v^*v}\) met \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\)? Leid ze af, vertrekkend van de projector \(P_{\langle v\rangle^\perp}=I_m-vv^*\) (voor \(\|v\|_2=1\)).`,
          a: () => tex`<h4>1. Betekenis</h4>
<p>\(F_m\) is een spiegeling. Ze spiegelt elke vector ten opzichte van het hypervlak \(\langle v\rangle^\perp\), het vlak loodrecht op \(v\).</p>
<h4>2. Afleiding uit de projector</h4>
<p>Neem eerst \(\|v\|_2=1\). Dan is \(P=I-vv^*\) de orthogonale projector op \(\langle v\rangle^\perp\). Om \(x\) te spiegelen ga je eerst naar de projectie \(Px\), en dan nog eens even ver door. Zo krijg je</p>
$$F x=x+2(Px-x)=(2P-I)x=(I-2vv^*)x.$$
<p>Voor een niet-genormaliseerde \(v\) vervang je \(vv^*\) door \(vv^*/(v^*v)\). Dat geeft de formule uit de opgave. \(F\) is unitair en hermitisch, dus \(F^{-1}=F^*=F\).</p>
<h4>3. De keuze van \(v\)</h4>
<p>Je wil dat \(F x\) een veelvoud van \(e_1\) wordt, want dan staan er nullen onder het eerste element. Een spiegeling bewaart de lengte, dus \(Fx=\pm\|x\|_2e_1\). Het spiegelvlak ligt dan midden tussen \(x\) en \(Fx\). De normaal \(v\) wijst dus langs \(x-Fx=x\mp\|x\|_2e_1\). De keuze in de opgave is \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\), en dan is</p>
$$Fx=-\operatorname{sign}(x_1)\|x\|_2\,e_1.$$
<h4>4. Voorbeeld</h4>
${h2Spiegel()}
<p>Voor \(x=[3\ 0\ 4]^T\) is \(\|x\|_2=5\) en \(v=[8\ 0\ 4]^T\). Dan is \(v^*x=40\) en \(v^*v=80\), zodat \(Fx=x-2\cdot\tfrac{40}{80}v=x-v=[-5\ 0\ 0]^T\).</p>`,
        },
        {
          q: tex`Waarom houdt men rekening met het teken van \(x_1\)?`,
          a: tex`<h4>1. Het verkeerde teken</h4>
<p>In exacte rekenkunde werken beide tekens. Met \(v=x-\operatorname{sign}(x_1)\|x\|_2e_1\) is het eerste element van \(v\) gelijk aan \(x_1-\operatorname{sign}(x_1)\|x\|_2\). Als \(x\) al bijna een veelvoud van \(e_1\) is, is \(|x_1|\approx\|x\|_2\). Dan trek je twee bijna gelijke getallen af. Dat is een gevaarlijke aftrekking, en de richting van \(v\) wordt onnauwkeurig.</p>
<h4>2. Het goede teken</h4>
<p>Met het plusteken tel je twee getallen met hetzelfde teken op. Dan is \(|v_1|=|x_1|+\|x\|_2\ge\|x\|_2\) en verlies je geen cijfers. Ook \(\|v\|_2\) is dan zo groot mogelijk.</p>
<h4>3. Voorbeeld in dubbele precisie</h4>
<p>Neem \(x=[1\ \ 10^{-9}\ \ 0]^T\). Dan rondt \(\|x\|_2=1+5\cdot10^{-19}\) af naar 1. Met het verkeerde teken wordt \(v=[0\ \ 10^{-9}\ \ 0]^T\), en dan is \(Fx=[1\ \ {-10^{-9}}\ \ 0]^T\). Er staat geen nul onder het eerste element. Met het goede teken is \(v=[2\ \ 10^{-9}\ \ 0]^T\) en \(Fx=[-1\ 0\ 0]^T\), zoals het hoort.</p>`,
        },
        {
          q: tex`Leg stap voor stap uit hoe je de matrix \(R\) berekent, en ook \(Q\). Beschrijf het algoritme in pseudocode.`,
          a: tex`<h4>1. Maak nullen, kolom per kolom</h4>
<p>Je maakt kolom per kolom nullen onder de diagonaal, door langs links te vermenigvuldigen met unitaire matrices</p>
$$Q_{j,m}^*=\begin{bmatrix}I_{j-1}&0\\0&F_{m-j+1}\end{bmatrix}.$$
<p>In stap \(j\) neem je \(x=R_{j:m,j}\), het stuk van kolom \(j\) vanaf de diagonaal. Je bouwt daarmee \(v_j\) en past de spiegeling toe op de rijen \(j\) tot \(m\). De eerste \(j-1\) rijen en kolommen veranderen niet meer, dus de nullen van vorige stappen blijven staan. Na \(n\) stappen geldt</p>
$$Q_{n,m}^*\cdots Q_{2,m}^*Q_{1,m}^*A=R\quad\Longrightarrow\quad A=(Q_{1,m}Q_{2,m}\cdots Q_{n,m})R=QR.$$
<h4>2. Pas \(F\) toe zonder ze op te stellen</h4>
<p>Je stelt \(F\) nooit expliciet op. Je gebruikt \(F q=q-2v(v^*q)\) met genormaliseerde \(v\). Dat kost maar een inwendig product en een vectorupdate.</p>
${algo('Algoritme 4 · QR met Householder-transformaties', ['R = A', 'for j = 1 to n do', '    x = R_{j:m, j}', '    vⱼ = x + sign(x₁) ‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    R_{jj} = −sign(x₁) ‖x‖₂,   R_{j+1:m, j} = 0', '    for k = j + 1 to n do', '        R_{j:m, k} = R_{j:m, k} − 2 (vⱼ* R_{j:m, k}) vⱼ', '    end for', 'end for', 'for i = 1 to m do', '    w = eᵢ', '    for k = n downto 1 do', '        w_{k:m} = w_{k:m} − 2 (vₖ* w_{k:m}) vₖ', '    end for', '    Q_{1:m, i} = w', 'end for'])}
<h4>3. Bouw \(Q\) op</h4>
<p>Regels 11 tot 17 bouwen \(Q\) kolom per kolom als \(Qe_i\). Je past daarvoor de spiegelingen in omgekeerde volgorde toe. Wie enkel \(Q^*b\) nodig heeft, laat die lus weg en past de spiegelingen gewoon toe op \(b\).</p>
<h4>4. De kost</h4>
<p>De kost is \(2mn^2-\tfrac23n^3\) bewerkingen voor enkel \(R\), en \(4m^2n-\tfrac23n^3\) voor \(R\) en \(Q\) samen.</p>`,
        },
        {
          q: tex`Geef de pseudocode om met Householder-transformaties een gelijkvormige Hessenberg-matrix te maken.`,
          a: tex`<h4>1. Vermenigvuldig links en rechts</h4>
<p>Nu moeten de eigenwaarden behouden blijven. Je vermenigvuldigt daarom langs links én langs rechts, zodat \(Q^*AQ\) gelijkvormig is met \(A\). In stap \(j\) maak je enkel nullen onder de eerste subdiagonaal, dus vanaf rij \(j+2\). De vermenigvuldiging langs rechts mengt dan enkel de kolommen \(j+1\) tot \(m\), en laat de nieuwe nullen in kolom \(j\) staan.</p>
${algo('Algoritme 8 · gelijkvormige Hessenberg-matrix via Householder', ['H = A', 'for j = 1 to m − 2 do', '    x = H_{j+1:m, j}', '    vⱼ = x + sign(x₁) ‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    H_{j+1, j} = −sign(x₁) ‖x‖₂,   H_{j+2:m, j} = 0', '    for k = j + 1 to m do', '        H_{j+1:m, k} = H_{j+1:m, k} − 2 (vⱼ* H_{j+1:m, k}) vⱼ', '    end for', '    for k = 1 to m do', '        H_{k, j+1:m} = H_{k, j+1:m} − 2 (H_{k, j+1:m} vⱼ) vⱼ*', '    end for', 'end for'])}
<h4>2. Lees de regels</h4>
<p>Regels 7 tot 9 zijn de vermenigvuldiging langs links met \(Q_{j+1,m}^*\). Regels 10 tot 12 zijn de vermenigvuldiging langs rechts met \(Q_{j+1,m}\). Wil je ook \(Q\) expliciet, dan bouw je het zoals in Algoritme 4 uit de opgeslagen \(v_j\).</p>`,
        },
        {
          q: tex`Wat is de kost, enkel in functie van \(m\)?`,
          a: tex`<p><b>Antwoord.</b> Ongeveer \(\tfrac{10}3m^3\) elementaire bewerkingen als je enkel \(H\) wil. Wil je ook \(Q\) expliciet, dan zijn het er ongeveer \(\tfrac{16}3m^3\).</p>
<h4>Waarom meer dan bij QR?</h4>
<p>Waarom meer dan bij de QR-factorisatie? Daar is de kost \(2mn^2-\tfrac23n^3=\tfrac43m^3\) voor \(m=n\). Hier komt de vermenigvuldiging langs rechts erbij. Die werkt telkens op alle \(m\) rijen, niet enkel op de onderste.</p>`,
        },
        {
          q: tex`Kan je bovenstaande methode ook gebruiken om een matrix om te vormen tot een bovendriehoeksmatrix?`,
          a: tex`<p><b>Antwoord.</b> Langs één kant wel, met gelijkvormigheid niet.</p>
<h4>1. Enkel langs links</h4>
<p>Vermenigvuldig je enkel langs links, dan maak je alle elementen onder de diagonaal nul. Dat is precies de QR-factorisatie van Algoritme 4. Maar \(R=Q^*A\) is niet gelijkvormig met \(A\), dus de eigenwaarden van \(R\) zijn niet die van \(A\).</p>
<h4>2. Ook langs rechts</h4>
<p>Wil je gelijkvormigheid bewaren, dan moet je ook langs rechts vermenigvuldigen. Stel dat je in kolom 1 nullen maakt vanaf rij 2. De vermenigvuldiging langs rechts met dezelfde \(Q_{1,m}\) mengt dan kolom 1 met de andere kolommen, en de nullen gaan verloren. Daarom stop je bij de eerste subdiagonaal.</p>
<p>Dat kan ook niet anders. Stelling 9.0.1 zegt dat er voor \(m\ge5\) geen eindig rekenschema bestaat dat alle eigenwaarden geeft. Een eindige reeks spiegelingen naar een driehoeksmatrix zou net dat doen.</p>`,
        },
        {
          q: tex`Geef het verband met het benaderen van eigenwaarden.`,
          a: tex`<h4>1. Eerste stap van het QR-algoritme</h4>
<p>De Hessenberg-vorm is de eerste stap van het impliciet verschoven QR-algoritme, dat alle eigenwaarden berekent.</p>
<ul><li>\(H=Q^*AQ\) is gelijkvormig met \(A\), dus heeft dezelfde eigenwaarden.</li>
<li>De reductie kost één keer ongeveer \(\tfrac{10}3m^3\) bewerkingen.</li>
<li>Elke iteratiestap van het QR-algoritme bewaart de Hessenberg-vorm en kost dan maar ongeveer \(6(\ell+1)m^2\) bewerkingen in plaats van \(O(m^3)\).</li>
<li>Een klein element op de subdiagonaal laat toe om eigenwaarden af te splitsen. In Hessenberg-vorm moet je daarvoor maar \(m-1\) elementen controleren.</li></ul>
<h4>2. Verband met Arnoldi</h4>
<p>Er is ook een verband met Arnoldi. Na \(m\) stappen van Arnoldi geldt \(AQ_m=Q_mH_m\), dus ook Arnoldi levert een gelijkvormige Hessenberg-matrix. Voor de volledige reductie is de versie met Householder stabieler. Arnoldi is bedoeld voor een klein deel \(H_k\) met \(k\ll m\).</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 2.3 · Een overgedetermineerd stelsel',
      stem: tex`<p>Beschouw het overgedetermineerde stelsel \(Ax\approx b\), met \(A\in\mathbb R^{m\times n}\) en \(m>n\).</p>`,
      les: [['h2-kk', 'Kleinste kwadraten']],
      delen: [
        {
          q: tex`Leg uit hoe je met een QR-factorisatie de kleinste-kwadratenoplossing bepaalt.`,
          a: tex`<h4>1. Draai het probleem met \(Q^*\)</h4>
<p>Je zoekt \(\hat x\) die \(\|Ax-b\|_2\) minimaal maakt. Schrijf de volledige factorisatie \(A=QR\), met \(Q\) unitair van grootte \(m\times m\) en</p>
$$R=\begin{bmatrix}\hat R\\0\end{bmatrix},\qquad Q^*b=\begin{bmatrix}b_1\\b_2\end{bmatrix},$$
<p>waarbij \(\hat R\) bovendriehoeks is van grootte \(n\times n\), \(b_1\in\mathbb R^n\) en \(b_2\in\mathbb R^{m-n}\). Een unitaire matrix bewaart de 2-norm, dus</p>
$$\|Ax-b\|_2^2=\|Q^*(Ax-b)\|_2^2=\|\hat Rx-b_1\|_2^2+\|b_2\|_2^2.$$
<h4>2. Maak de eerste term nul</h4>
<p>De tweede term hangt niet van \(x\) af. De eerste term wordt nul als \(\hat Rx=b_1\). Is \(A\) van volle kolomrang, dan is \(\hat R\) inverteerbaar en vind je \(\hat x\) met achterwaartse substitutie. De norm van het residu is dan \(\|b_2\|_2\).</p>
<h4>3. Betekenis van \(Q\) en \(R\)</h4>
<p>De QR-factorisatie zelf zegt dat de kolommen van \(Q\) een geneste orthonormale basis vormen voor de kolommen van \(A\). De elementen van \(R\) zijn de coëfficiënten van de kolommen van \(A\) in die nieuwe basis.</p>`,
        },
        {
          q: tex`Heb je voor de oplossing de onvolledige of de volledige QR-factorisatie nodig? Verklaar.`,
          a: tex`<p><b>Antwoord.</b> De onvolledige volstaat.</p>
<p>Met \(A=\hat Q\hat R\), waarbij \(\hat Q\) de eerste \(n\) kolommen van \(Q\) bevat, is \(b_1=\hat Q^*b\). Dus</p>
$$\hat R\hat x=\hat Q^*b.$$
<p>De laatste \(m-n\) kolommen van \(Q\) dienen enkel om \(b_2\) te berekenen, en die heb je niet nodig voor \(\hat x\).</p>
<p>Met Householder hoef je zelfs \(\hat Q\) niet op te stellen. Je past de opgeslagen spiegelingen gewoon toe op \(b\), wat ongeveer \(4mn\) bewerkingen kost.</p>`,
        },
        {
          q: tex`Stel dat \(A\) dimensie \(10^7\times10\) heeft. Welk algoritme kies je voor de QR-factorisatie? Waarom?`,
          a: tex`<h4>1. Wat zeker niet kan</h4>
<p>Een volledige \(Q\) heeft \(m^2=10^{14}\) elementen, dat is 800 terabyte. De versies die \(Q\) volledig opbouwen, met kost \(6m^2n\) of \(4m^2n\), vallen dus af.</p>
<h4>2. Vergelijk de kost</h4>
<p>Met \(m=10^7\) en \(n=10\) is \(2mn^2=2\cdot10^9\). Klassieke of gewijzigde Gram-Schmidt kost ongeveer zoveel en schaalt lineair in \(m\). Householder voor enkel \(R\) kost \(2mn^2-\tfrac23n^3\), dus ook ongeveer \(2\cdot10^9\). Givens kost \(3mn^2-n^3\approx3\cdot10^9\) en heeft enkel zin als \(A\) ijl is.</p>
<h4>3. Keuze</h4>
<p>De cursus raadt voor \(m\gg n\), wanneer je enkel een onvolledige QR nodig hebt, Gram-Schmidt aan, gecombineerd met herorthogonalisatie. Kies dus gewijzigde Gram-Schmidt met herorthogonalisatie. De herorthogonalisatie verdubbelt ongeveer de kost, en dan is \(\hat Q\) orthogonaal tot op machineprecisie. \(\hat Q\) heeft \(10^8\) elementen, dat past wel in het geheugen.</p>
<h4>4. Alternatief</h4>
<p>Een even goed antwoord is Householder zonder \(Q\) op te stellen. Je bewaart enkel de tien vectoren \(v_j\) en past ze toe op \(b\). Dat is achterwaarts stabiel en kost evenveel. Belangrijk is dat je uitlegt dat de kost voor vaste \(n\) lineair in \(m\) moet zijn.</p>`,
        },
        {
          q: tex`Waarom is deze aanpak beter dan rechtstreeks het normaalstelsel oplossen?`,
          a: tex`<h4>1. Het normaalstelsel</h4>
<p>Het normaalstelsel \(A^*A\hat x=A^*b\) heeft als conditiegetal \(\kappa(A^*A)=\kappa(A)^2\). Afrondingsfouten worden dus met het kwadraat van \(\kappa(A)\) versterkt. Bij \(\kappa(A)=10^8\) blijft er in dubbele precisie niets van de oplossing over.</p>
<h4>2. De QR-aanpak</h4>
<p>De QR-aanpak werkt rechtstreeks op \(A\) met unitaire transformaties. Die hebben \(\kappa=1\) en versterken fouten niet. Householder en Givens zijn achterwaarts stabiel. De fout op \(\hat x\) is dan van de orde \(\kappa(A)\) maal de machineprecisie, met enkel een term in \(\kappa(A)^2\) als het residu groot is.</p>
<h4>3. Voorbeeld met \(\varepsilon=10^{-8}\)</h4>
$$A=\begin{bmatrix}1&1\\\varepsilon&0\\0&\varepsilon\end{bmatrix},\qquad A^TA=\begin{bmatrix}1+\varepsilon^2&1\\1&1+\varepsilon^2\end{bmatrix}.$$
<p>In dubbele precisie is \(1+\varepsilon^2=1+10^{-16}\) gelijk aan 1. De berekende \(A^TA\) is dan singulier, terwijl \(\kappa(A)\approx1.4\cdot10^8\) nog prima werkbaar is. Met \(b=[2\ \ \varepsilon\ \ \varepsilon]^T\) geeft QR netjes \(\hat x=[1\ \ 1]^T\). Het normaalstelsel kan je niet eens oplossen.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 2.4 · Drie manieren voor een QR-factorisatie',
      stem: tex`<p>Bespreek de QR-factorisatie en hoe je die kan opstellen.</p>`,
      les: [['h2-gram-schmidt', 'Gram-Schmidt'], ['h2-givens', 'Givens-rotaties'], ['h2-householder', 'Householder-transformaties']],
      delen: [
        {
          q: tex`Bespreek de geneste structuur van de QR-factorisatie, en waarom die structuur gebruikt kan worden in de Arnoldi-iteratie.`,
          a: tex`<h4>1. De basis is genest</h4>
<p>Omdat \(R\) bovendriehoeks is, hangt kolom \(j\) van \(A\) enkel af van \(q_1,\ldots,q_j\). Daaruit volgt</p>
$$\langle q_1,\ldots,q_j\rangle=\langle a_1,\ldots,a_j\rangle,\qquad j=1,\ldots,n.$$
<p>De basis is genest. De eerste \(j\) vectoren van \(Q\) vormen een orthonormale basis voor de eerste \(j\) kolommen van \(A\). Voeg je een kolom \(a_{n+1}\) toe, dan blijven alle vorige \(q_i\) en kolommen van \(R\) gelijk. Er komt enkel één \(q_{n+1}\) en één kolom van \(R\) bij.</p>
<h4>2. Waarom Arnoldi dat nodig heeft</h4>
<p>Arnoldi bouwt een orthonormale basis van de Krylov-ruimte \(\mathcal K_k(A,b)=\langle b,Ab,\ldots,A^{k-1}b\rangle\). Die ruimte groeit met één vector per stap, en de nieuwe vector \(v_k=Aq_k\) ken je pas als \(q_k\) berekend is. Je moet de basis dus 'on the fly' uitbreiden zonder de vorige vectoren te wijzigen. Dat is precies wat de geneste structuur van Gram-Schmidt toelaat. De coëfficiënten komen in de Hessenberg-matrix \(H_k\), en \(H_k\) is telkens een deelmatrix van \(H_{k+1}\).</p>`,
        },
        {
          q: tex`Bespreek de meetkundige interpretatie van Gram-Schmidt-orthogonalisatie.`,
          a: tex`<h4>1. De klassieke versie</h4>
<p>Bij de klassieke versie neem je kolom \(a_j\) en trek je er de orthogonale projectie op de ruimte van de vorige vectoren af.</p>
$$v_j=\bigl(I-P_{\langle q_1,\ldots,q_{j-1}\rangle}\bigr)a_j,\qquad q_j=\frac{v_j}{\|v_j\|_2}.$$
<p>Wat overblijft, is het deel van \(a_j\) dat loodrecht staat op alle vorige \(q_i\). Dat normaliseer je. De coëfficiënten zijn \(r_{ij}=q_i^*a_j\) en \(r_{jj}=\|v_j\|_2\).</p>
<h4>2. De gewijzigde versie</h4>
<p>Bij de gewijzigde versie haal je de componenten één voor één weg, telkens van de vector die al aangepast is.</p>
$$v_j=(I-P_{\langle q_{j-1}\rangle})\cdots(I-P_{\langle q_2\rangle})(I-P_{\langle q_1\rangle})a_j.$$
<p>In exacte rekenkunde geven beide hetzelfde. Het verschil zit in \(r_{ij}\). Bij de gewijzigde versie is dat het inwendig product van \(q_i\) met een vector die al loodrecht op \(q_1,\ldots,q_{i-1}\) staat.</p>`,
        },
        {
          q: tex`Is het Gram-Schmidt-algoritme stabiel? Geef enkele eenvoudige manieren om de stabiliteit te verbeteren.`,
          a: tex`<p><b>Antwoord.</b> Nee.</p>
<h4>1. Wat er misgaat</h4>
<p>Als \(a_j\) bijna in de ruimte van de vorige kolommen ligt, is \(v_j\) het kleine verschil van twee bijna gelijke vectoren. Dat is een gevaarlijke aftrekking. De berekende \(q_j\) staat dan niet meer goed loodrecht op de vorige. Hoe slechter geconditioneerd \(A\), hoe meer orthogonaliteit verloren gaat, en bij de klassieke versie veel meer dan bij de gewijzigde.</p>
<h4>2. Verbeteringen</h4>
<ul><li>Gebruik de gewijzigde versie. Ze rekent \(r_{ij}\) uit met een vector die al gedeeltelijk orthogonaal gemaakt is, en ze is in de praktijk veel nauwkeuriger.</li>
<li>Stapsgewijze herorthogonalisatie. In elke stap orthogonaliseer je \(v_j\) een tweede keer tegen \(q_1,\ldots,q_{j-1}\) en tel je de correcties \(s_{ij}\) op bij \(r_{ij}\).</li>
<li>Simultane herorthogonalisatie. Na afloop pas je het algoritme opnieuw toe op \(\hat Q_1\). Dat geeft \(\hat Q_1\approx\hat Q_2\hat R_2\), en dan neem je \(\hat Q=\hat Q_2\) en \(\hat R=\hat R_2\hat R_1\). Bij de gewijzigde versie volstaat één keer meestal, bij de klassieke soms niet.</li></ul>`,
        },
        {
          q: tex`Bespreek kort hoe je met Givens-rotaties een QR-factorisatie opstelt.`,
          a: tex`<h4>1. Eén nul per rotatie</h4>
<p>Een Givens-rotatie draait in het vlak van twee coördinaten \(i\) en \(j\) en laat alle andere coördinaten ongemoeid. Met</p>
$$c=\frac{x_i}{\sqrt{x_i^2+x_j^2}},\qquad s=\frac{x_j}{\sqrt{x_i^2+x_j^2}}$$
<p>breng je \(x_j\) naar nul en wordt \(x_i\) gelijk aan \(\sqrt{x_i^2+x_j^2}\).</p>
<p>Zo maak je één nul per rotatie. Je werkt kolom per kolom en maakt de elementen onder de diagonaal één voor één nul. Elke rotatie wijzigt maar twee rijen. Het product van alle rotaties is \(Q^*\), en wat overblijft is \(R\).</p>
<h4>2. Kost en stabiliteit</h4>
<p>De kost is \(3mn^2-n^3\) voor enkel \(R\), en \(6m^2n-n^3\) met \(Q\). Het algoritme is achterwaarts stabiel, want het bestaat uit unitaire transformaties met \(\kappa=1\).</p>`,
        },
        {
          q: tex`Bespreek kort de meetkundige interpretatie van Householder-transformaties en hoe je er een QR-factorisatie mee opstelt.`,
          a: tex`<h4>1. Meetkundig</h4>
<p>Een Householder-transformatie \(F=I-2vv^*/(v^*v)\) spiegelt ten opzichte van het hypervlak loodrecht op \(v\). Met \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\) wordt de hele kolom \(x\) in één keer op een veelvoud van \(e_1\) gespiegeld. Zo maak je in één stap alle nullen onder de diagonaal van een kolom.</p>
<h4>2. De factorisatie</h4>
<p>Je doet dit voor kolom 1, 2, tot \(n\), telkens op het deel vanaf de diagonaal. Het product van de spiegelingen is \(Q^*\). De kost is \(2mn^2-\tfrac23n^3\) voor \(R\) en \(4m^2n-\tfrac23n^3\) met \(Q\). Zie ook vraag 2.2.</p>`,
        },
        {
          q: tex`Vergelijk de drie methodes op stabiliteit, orthogonaliteit en rekenkost. Voor welk type matrices kies je welke methode?`,
          a: tex`<div class="scroll-x"><table class="data" aria-label="vergelijking van de QR-methodes"><thead><tr><th scope="col" style="text-align:left">eigenschap</th><th scope="col" style="text-align:left">Gram-Schmidt</th><th scope="col" style="text-align:left">Givens</th><th scope="col" style="text-align:left">Householder</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">kost, onvolledig of enkel \(R\)</td><td>\(2mn^2\)</td><td>\(3mn^2-n^3\)</td><td>\(2mn^2-\tfrac23n^3\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">kost met volle \(Q\)</td><td style="font-family:inherit">niet zinvol</td><td>\(6m^2n-n^3\)</td><td>\(4m^2n-\tfrac23n^3\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">orthogonaliteit van \(Q\)</td><td style="text-align:left;font-family:inherit">gaat verloren, beter met herorthogonalisatie</td><td style="text-align:left;font-family:inherit">op machineprecisie</td><td style="text-align:left;font-family:inherit">op machineprecisie</td></tr>
<tr><td style="text-align:left;font-family:inherit">stabiliteit</td><td style="text-align:left;font-family:inherit">niet stabiel</td><td style="text-align:left;font-family:inherit">achterwaarts stabiel</td><td style="text-align:left;font-family:inherit">achterwaarts stabiel</td></tr>
</tbody></table></div>
<h4>Wanneer kies je wat?</h4>
<ul><li>Gram-Schmidt, gewijzigd en met herorthogonalisatie, als \(m\gg n\) en je enkel \(\hat Q\) nodig hebt. Ook als de kolommen niet op voorhand gekend zijn, zoals bij Arnoldi. De kost schaalt dan lineair in \(m\). Ook in een abstracte unitaire ruimte, waar je enkel een scalair product hebt.</li>
<li>Givens als de matrix ijl is of al veel nullen heeft, bijvoorbeeld een Hessenberg-matrix of de bandmatrix van een splinebenadering. Je maakt dan enkel de nullen die nodig zijn, en de ijlheid blijft bewaard.</li>
<li>Householder voor volle matrices zonder speciale structuur. Het is de goedkoopste stabiele methode, omdat je per kolom alle nullen in één keer maakt.</li></ul>`,
        },
      ],
    },
  ],
});
