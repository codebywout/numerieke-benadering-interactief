/* =====================================================================
   Examenvragen · hoofdstuk 8: Grafen en eigenwaarden
   ===================================================================== */

examLes({
  id: 'hE-h8',
  title: 'Hoofdstuk 8 · Grafen en eigenwaarden',
  lead: 'Drie examenvragen over centraliteit, graafpartitionering en PageRank.',
  vragen: [
    {
      titel: 'Vraag 8.1 · De meest centrale knoop',
      stem: tex`<p>Beschouw een netwerk beschreven door een enkelvoudige graaf. Leid een uitdrukking af voor het aantal directe verbindingen vanuit de knopen, in termen van de verbindingsmatrix. Geef een definitie van de meest centrale knoop in het netwerk die zich niet beperkt tot directe verbindingen. Hoe kan men deze berekenen?</p>`,
      les: [['h8-centraliteit', 'Meest centrale knoop'], ['h9-verschuivingen', 'Het QR-algoritme met verschuivingen']],
      delen: [
        {
          a: tex`<h4>1. Directe verbindingen</h4>
<p>De verbindingsmatrix \(A\) heeft \(A_{ij}=1\) als knopen \(i\) en \(j\) verbonden zijn, en anders \(0\). De graaf is ongericht, dus \(A\) is symmetrisch. Het aantal buren van knoop \(i\) is de rijsom. Omdat \(A_{ij}\in\{0,1\}\) is \(A_{ij}=A_{ij}^2\), en omdat \(A\) symmetrisch is, is \(A_{ij}=A_{ji}\). Dus</p>
$$\sum_{j=1}^NA_{ij}=\sum_{j=1}^NA_{ij}^2=\sum_{j=1}^NA_{ij}A_{ji}=(A^2)_{ii}. \tag{8.5}$$
<p>Dat heeft een mooie betekenis. \((A^2)_{ii}\) telt de wandelingen van lengte 2 die in \(i\) vertrekken en er terugkomen, dus heen en terug over één boog. Algemener telt \((A^n)_{ii}\) de gesloten wandelingen van lengte \(n\) vanuit knoop \(i\).</p>
<h4>2. Centraliteit</h4>
<p>Een knoop met goed verbonden buren is belangrijker dan een knoop met geïsoleerde buren. Tel daarom alle gesloten wandelingen mee, maar geef lange wandelingen een kleiner gewicht, namelijk \(1/n!\),</p>
$$\Bigl(\frac{A^2}{2!}+\frac{A^3}{3!}+\cdots+\frac{A^n}{n!}+\cdots\Bigr)_{ii}.$$
<p>De diagonaal van \(A\) is nul, en enkel de vergelijking tussen knopen telt. Je mag dus \(I+A\) toevoegen zonder de rangorde te veranderen. Dan staat er een diagonaalelement van de matrixexponentiële. De centraliteit van knoop \(i\) is \((e^A)_{ii}\), en de meest centrale knoop is die met de grootste \((e^A)_{ii}\).</p>
<h4>3. Berekenen</h4>
<p>Als \(A=X\operatorname{diag}(\lambda_1,\ldots,\lambda_N)X^{-1}\), dan is \(A^n=X\operatorname{diag}(\lambda_1^n,\ldots,\lambda_N^n)X^{-1}\), want de factoren \(X^{-1}X\) in het midden vallen weg. Term per term optellen geeft</p>
$$e^A=X\begin{bmatrix}e^{\lambda_1}&&\\&\ddots&\\&&e^{\lambda_N}\end{bmatrix}X^{-1}.$$
<p>Je hebt dus een volledige eigenwaardenontbinding van \(A\) nodig. Die bereken je met het impliciet verschoven QR-algoritme van Sectie 9.2. Omdat \(A\) symmetrisch is, is \(X\) orthogonaal en \(X^{-1}=X^T\).</p>
<h4>4. Voorbeeld</h4>
<p>In Voorbeeld 8.3 (acht knopen) vind je</p>
$$\begin{aligned}\operatorname{diag}(e^A)=(&3.0279,\ 4.3403,\ 3.9914,\ 4.3403,\\&3.9126,\ 1.6945,\ 1.6945,\ 1.6945).\end{aligned}$$
<p><b>Besluit.</b> Knoop 5 heeft de meeste buren (vier), maar knopen 2 en 4 zijn het meest centraal. Hun buren zijn zelf goed verbonden, terwijl drie buren van knoop 5 maar één verbinding hebben.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 8.2 · Graafpartitionering',
      stem: tex`<p>Bespreek graafpartitionering.</p>`,
      les: [['h8-partitioneren', 'Graafpartitionering'], ['h9-lanczos', 'Lanczos']],
      delen: [
        {
          q: tex`Hoe kom je tot de formule van dit probleem?`,
          a: tex`<h4>1. Wat je wil</h4>
<p>Je hebt een enkelvoudige graaf met een even aantal knopen \(K\) en bogen \(B=\{(i,j)\mid i\lt j,\ i\text{ en }j\text{ verbonden}\}\). Je wil \(K\) in twee even grote delen \(K_1\) en \(K_2\) splitsen, en daarbij zo weinig mogelijk bogen doorknippen.</p>
<h4>2. Codeer de verdeling in \(x\)</h4>
<p>Stel de verdeling voor met een vector \(x\in\{-1,1\}^N\), met \(x_i=1\) als \(i\in K_1\) en \(x_i=-1\) als \(i\in K_2\). Even grote delen betekent \(\mathbf 1^Tx=\sum_ix_i=0\).</p>
<h4>3. Tel de geknipte bogen</h4>
<p>Gebruik de graaf-Laplaciaan \(L=D-A\), met \(D\) de diagonaalmatrix van de graden. Noem \(B_x\) de doorgeknipte bogen. Dan is</p>
$$\begin{aligned}\tfrac14x^TLx&=\tfrac14\sum_{i=1}^N\sum_{j=1}^NL_{ij}x_ix_j=\tfrac12\sum_{(i,j)\in B}\bigl(-x_ix_j+x_i^2\bigr)\\&=\tfrac12\sum_{(i,j)\in B_x}\bigl(-x_ix_j+x_i^2\bigr)=\tfrac12\sum_{(i,j)\in B_x}2=\#(B_x).\end{aligned}$$
<ul><li>Op de diagonaal staat de graad, en \(x_i^2=1\). De diagonaal geeft dus \(\sum_ig(i)=2|B|\).</li>
<li>Buiten de diagonaal staat \(-1\) voor elke boog, twee keer (\((i,j)\) en \((j,i)\)). Samen is dat \(\sum_{(i,j)\in B}(2-2x_ix_j)\), en na de factor \(\tfrac14\) staat er de eerste lijn.</li>
<li>Een boog binnen één deel heeft \(x_ix_j=1\) en draagt nul bij. Een doorgeknipte boog heeft \(x_ix_j=-1\) en draagt \(\tfrac12\cdot2=1\) bij.</li></ul>
<p><b>Besluit.</b> Het probleem is dus</p>
$$\min_{x\in\{-1,1\}^N}\tfrac14x^TLx,\qquad\mathbf 1^Tx=0. \tag{8.7}$$`,
        },
        {
          q: tex`Hoe relaxeer je dit probleem?`,
          a: tex`<h4>1. Waarom relaxeren</h4>
<p>Probleem (8.7) is combinatorisch. Er zijn \(\binom N{N/2}\) gebalanceerde verdelingen, en dat aantal groeit exponentieel met \(N\). Alles proberen kan niet.</p>
<h4>2. Laat reële waarden toe</h4>
<p>Je laat daarom reële waarden toe en houdt enkel de lengte vast. Een vector met elementen \(\pm1\) heeft \(\|x\|_2^2=N\). Dat wordt de nieuwe voorwaarde,</p>
$$\min_{x\in\mathbb R^N}\tfrac14x^TLx,\qquad\|x\|_2^2=N,\quad\mathbf 1^Tx=0. \tag{8.8}$$
<h4>3. Terug naar een verdeling</h4>
<p>Elke toegelaten vector van (8.7) is ook toegelaten in (8.8). Het minimum van (8.8) is dus een ondergrens voor het aantal bogen dat je minstens moet doorknippen. Na het oplossen maak je er weer een verdeling van met het teken van de elementen. Knopen met \(x_i\gt0\) gaan naar \(K_1\), de andere naar \(K_2\). Liefst splits je bij de mediaan, zodat de delen zeker even groot zijn.</p>`,
        },
        {
          q: tex`Toon aan dat de oplossing de eigenvector is bij de op één na kleinste eigenwaarde.`,
          a: tex`<h4>1. Eigenwaarden van \(L\)</h4>
<p>\(L\) is symmetrisch en positief semidefiniet, want \(x^TLx=\sum_{(i,j)\in B}(x_i-x_j)^2\ge0\). Schrijf \(L=V\Lambda V^T\) met \(V=[v_1\ \cdots\ v_N]\) orthogonaal en</p>
$$0=\lambda_N\le\lambda_{N-1}\le\cdots\le\lambda_1.$$
<p>Elke rij van \(L\) sommeert tot nul, dus \(L\mathbf 1=0\) en \(v_N=\mathbf 1/\sqrt N\) (Stelling 8.3.3). Veronderstel \(\lambda_{N-1}\lt\lambda_{N-2}\).</p>
<h4>2. Substitueer \(x=Vy\)</h4>
<p>Substitueer \(x=Vy\). Omdat \(V\) orthogonaal is, geldt \(\|y\|_2=\|x\|_2\). De voorwaarden en de doelfunctie worden</p>
$$\begin{aligned}&\|y\|_2^2=N,\qquad 0=\mathbf 1^Tx=\sqrt N\,v_N^TVy=\sqrt N\,y_N,\\&\tfrac14x^TLx=\tfrac14y^T\Lambda y=\tfrac14\sum_{i=1}^{N}\lambda_iy_i^2.\end{aligned}$$
<h4>3. Minimaliseer</h4>
<p>Dus \(y_N=0\), en je moet \(\tfrac14\sum_{i=1}^{N-1}\lambda_iy_i^2\) minimaliseren met \(\sum_{i=1}^{N-1}y_i^2=N\). Dat is een gewogen gemiddelde van \(\lambda_1,\ldots,\lambda_{N-1}\), keer \(N/4\). Het is het kleinst als al het gewicht op de kleinste toegelaten eigenwaarde \(\lambda_{N-1}\) ligt,</p>
$$y=[0\ \cdots\ 0\ \sqrt N\ 0]^T,\qquad x=\sqrt N\,v_{N-1},\qquad\min=\tfrac14N\lambda_{N-1}.$$
<p><b>Besluit.</b> De oplossing is dus de eigenvector bij \(\lambda_{N-1}\), de Fiedler-vector. Elk ander gewicht geeft een grotere waarde, omdat \(\lambda_i\gt\lambda_{N-1}\) voor \(i\lt N-1\).</p>
<h4>4. Voorbeeld</h4>
<p>In Voorbeeld 8.4 (tien knopen) is \(\lambda_9=0.45112801\). De tekens van \(v_9\) geven \(K_1=\{1,2,8,9,10\}\) en \(K_2=\{3,4,5,6,7\}\). De ondergrens is \(\tfrac{10}4\lambda_9=1.128\), dus je moet minstens twee bogen knippen. De gevonden verdeling knipt er precies twee.</p>`,
        },
        {
          q: tex`Welk algoritme gebruik je om dit te berekenen?`,
          a: tex`<h4>1. Wat je nodig hebt</h4>
<p>Je hebt enkel de eigenvector bij één eigenwaarde nodig, niet de volledige ontbinding. Bovendien is \(L\) in de praktijk groot en ijl. Een matrix-vectorproduct kost dan maar zoveel als het aantal niet-nullen.</p>
<h4>2. Lanczos</h4>
<p>Daarom gebruik je de methode van Lanczos. Dat is de methode van Arnoldi voor een symmetrische matrix. De Hessenbergmatrix \(H_k\) wordt dan tridiagonaal, en elke stap orthogonaliseert enkel tegen de twee vorige basisvectoren. Ritz-waarden aan de rand van het spectrum convergeren eerst, en \(\lambda_{N-1}\) ligt aan de onderkant, vlak naast \(\lambda_N=0\).</p>
<h4>3. Vermijd \(\lambda_N=0\)</h4>
<p>Om \(\lambda_N=0\) niet terug te vinden, kies je een startvector loodrecht op \(\mathbf 1\). Dan blijft de hele Krylov-ruimte loodrecht op \(\mathbf 1\), en is \(\lambda_{N-1}\) de kleinste eigenwaarde die nog voorkomt. Numeriek kan de component langs \(\mathbf 1\) wel terugsluipen, dus je projecteert ze af en toe weg.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 8.3 · PageRank',
      stem: tex`<p>Bespreek het PageRank-probleem.</p>`,
      les: [['h8-pagerank', 'PageRank'], ['h9-machten', 'De methode van de machten']],
      delen: [
        {
          q: tex`Wat zijn de componenten van de graaf in werkelijkheid? Hoe ken je een rang toe aan de knopen van de graaf?`,
          a: tex`<h4>1. De graaf</h4>
<p>Elke knoop is een webpagina. De graaf is gericht. Er loopt een pijl van knoop \(i\) naar knoop \(j\) als pagina \(i\) een link naar pagina \(j\) bevat.</p>
<h4>2. De rang</h4>
<p>Een pagina is belangrijk als belangrijke pagina's ernaar verwijzen. Een pagina \(P_j\) met \(N_j\) uitgaande links verdeelt haar score gelijk over die links. Met \(B_i\) de pagina's die naar \(P_i\) linken, wordt dat</p>
$$r(P_i)\approx\sum_{j\in B_i}\frac{r(P_j)}{N_j},\qquad i=1,\dots,N. \tag{8.2}$$
<p>Het is een stelsel waarin elke score van de andere scores afhangt. Zo krijgt elke knoop een rang.</p>`,
        },
        {
          q: tex`Welk benaderend eigenwaardeprobleem bekom je?`,
          a: tex`<h4>1. In matrixvorm</h4>
<p>Maak de matrix \(A\) met \(A_{ij}=1/N_i\) als pagina \(i\) naar pagina \(j\) linkt, en anders nul. Elke rij met links sommeert dan tot 1. Met \(\Pi=[r(P_1)\ \cdots\ r(P_N)]^T\) wordt (8.2)</p>
$$A^T\Pi\approx\Pi. \tag{8.3}$$
<p>\(\Pi\) is dus ongeveer een eigenvector van \(A^T\) bij eigenwaarde 1.</p>
<p>Je kan het lezen als een surfer die willekeurig links volgt. \(\Pi_i\) is de kans dat hij op pagina \(i\) zit.</p>
<h4>2. Wat er kan misgaan</h4>
<p>Maar (8.3) heeft niet altijd een goede oplossing. Een pagina zonder uitgaande links (dangling node) geeft een nulrij, zodat 1 misschien geen eigenwaarde is. En een groep pagina's zonder link naar buiten houdt de surfer gevangen, zodat de oplossing niet uniek is of veel pagina's score nul geeft.</p>`,
        },
        {
          q: tex`Hoe kan je dit omvormen tot een volwaardig eigenwaardeprobleem? Hebben de aanpassingen grote invloed op het resultaat?`,
          a: () => tex`<h4>1. Twee aanpassingen</h4>
<ol><li>Vervang elke nulrij door \(\tfrac1N\mathbf 1^T\). Een pagina zonder links krijgt virtuele links naar alle pagina's. De nieuwe matrix \(\tilde A\) is rij-stochastisch.</li>
<li>Teleportatie. Kies een kleine \(\alpha\in(0,1)\) en neem
$$\hat A=(1-\alpha)\tilde A+\alpha\,\frac1N\mathbf 1\mathbf 1^T.$$
Met kans \(1-\alpha\) volgt de surfer een link, met kans \(\alpha\) springt hij naar een willekeurige pagina. Alle elementen van \(\hat A\) zijn positief, dus \(\hat A\) is irreduceerbaar.</li></ol>
<h4>2. Precies één oplossing</h4>
<p>Volgens Stelling 8.1.1 heeft een irreduceerbare rij-stochastische matrix een enkelvoudige dominante eigenwaarde 1, met een eigenvector van \(\hat A^T\) waarvan alle elementen hetzelfde teken hebben. Het probleem</p>
$$\hat A^T\Pi=1\cdot\Pi \tag{8.4}$$
<p>heeft dus een unieke oplossing (op een factor na), en de scores zijn te ordenen.</p>
<h4>3. De invloed van \(\alpha\)</h4>
<p>De invloed op het resultaat is klein als \(\alpha\) klein is. In Voorbeeld 8.1 (zes pagina's, pagina 2 zonder links) geeft de tabel de genormaliseerde \(\Pi\).</p>
<div class="scroll-x"><table class="tbl"><thead><tr><th style="text-align:left;font-family:inherit">\(\alpha\)</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th style="text-align:left;font-family:inherit">volgorde</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">0.01</td><td>0.004</td><td>0.007</td><td>0.005</td><td>0.436</td><td>0.220</td><td>0.328</td><td style="text-align:left;font-family:inherit">4, 6, 5, 2, 3, 1</td></tr>
<tr><td style="text-align:left;font-family:inherit">0.1</td><td>0.037</td><td>0.054</td><td>0.042</td><td>0.375</td><td>0.206</td><td>0.286</td><td style="text-align:left;font-family:inherit">4, 6, 5, 2, 3, 1</td></tr>
<tr><td style="text-align:left;font-family:inherit">0.3</td><td>0.085</td><td>0.115</td><td>0.093</td><td>0.290</td><td>0.187</td><td>0.230</td><td style="text-align:left;font-family:inherit">4, 6, 5, 2, 3, 1</td></tr></tbody></table></div>
<p>De volgorde blijft dezelfde. Een grotere \(\alpha\) maakt de scores wel gelijker, want elke pagina krijgt minstens \(\alpha/N\). Te groot mag \(\alpha\) dus niet zijn, anders hangen de scores amper nog van de links af.</p>`,
        },
        {
          q: tex`Welk algoritme gebruik je om dit te berekenen?`,
          a: tex`<h4>1. De methode van de machten</h4>
<p>Je zoekt de eigenvector bij de dominante eigenwaarde 1 van \(\hat A^T\). Daarvoor gebruik je de methode van de machten,</p>
$$\Pi^{(k+1)}=\hat A^T\Pi^{(k)}.$$
<p>Omdat \(\hat A\) rij-stochastisch is, blijft \(\sum_i\Pi_i^{(k)}=1\) als je zo start. Normaliseren is dan zelfs niet nodig.</p>
<h4>2. Bouw \(\hat A\) niet op</h4>
<p>De matrix \(\hat A\) is vol, maar je moet haar nooit opbouwen. Met \(s=\sum_i\Pi_i^{(k)}\) en \(d\) de som van \(\Pi^{(k)}\) over de pagina's zonder links is</p>
$$\hat A^T\Pi^{(k)}=(1-\alpha)\Bigl(A^T\Pi^{(k)}+\frac dN\mathbf 1\Bigr)+\frac{\alpha s}N\mathbf 1.$$
<p>Elke stap kost dus één product met de ijle matrix \(A^T\) en twee sommen. Dat is essentieel, want het web telt miljarden pagina's.</p>
<h4>3. Convergentie</h4>
<p>De convergentiefactor is \(|\lambda_2|/|\lambda_1|=|\lambda_2|\). Teleportatie houdt \(|\lambda_2|\) weg van 1. In Voorbeeld 8.1 is \(|\lambda_2|=0.61\) bij \(\alpha=0.1\) en \(0.47\) bij \(\alpha=0.3\). Start je met alle scores gelijk en stop je zodra twee opeenvolgende iteraties minder dan \(10^{-8}\) verschillen, dan zijn er 34 en 22 stappen nodig.</p>`,
        },
      ],
    },
  ],
});
