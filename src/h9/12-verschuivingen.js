/* =====================================================================
   Hoofdstuk 9 · stap 12: Preliminaire resultaten (§9.2.2, §9.2.2.1)
   ===================================================================== */

lessons.push({
  id: "h9-verschuivingen",
  title: "Verschuivingen en afsplitsen",
  lead: "Hoe vind je alle eigenwaarden van een matrix? Je splitst telkens rechtsonder een klein blok af en gaat verder met wat overblijft. Verschuivingen zorgen dat dat snel gaat.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je wil alle eigenwaarden van een matrix \(A\) vinden. Dat lukt niet in één keer. Daarom zoek je telkens een paar eigenwaarden, legt die opzij, en gaat verder met een kleinere matrix. Drie begrippen maken dat mogelijk.</p>
<p><b>Afsplitsen.</b> Stel dat je met een unitaire matrix \(Q\) de matrix \(A\) kan omvormen tot</p>
$$Q^*AQ=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix}.$$
<p>Omdat \(Q\) unitair is, geldt \(Q^*=Q^{-1}\). Dan heeft \(Q^*AQ\) dezelfde eigenwaarden als \(A\). Door het blok nullen linksonder is de matrix blok-bovendriehoeks. Haar eigenwaarden zijn dan die van \(S_{11}\) samen met die van \(S_{22}\). Het blok \(S_{22}\) is heel klein, bijvoorbeeld \(1\times1\) of \(2\times2\). Zijn eigenwaarden reken je dus meteen uit. Daarna werk je verder met het kleinere blok \(S_{11}\). Dat heet een blok <b>afsplitsen</b>.</p>
<p><b>Een bijna-nul element.</b> In de praktijk krijg je dat blok nullen nooit exact. Een iteratie maakt het alleen elke stap kleiner. Voor een Hessenberg-matrix, met nullen onder de subdiagonaal, is dat extra eenvoudig. In het blok linksonder staat dan maar één element dat niet vanzelf nul is, namelijk het element net onder de diagonaal. Wordt dat getal kleiner dan de gewenste nauwkeurigheid, dan behandel je het als nul en splits je af.</p>
<p><b>Verschuiven.</b> Hoe maak je dat element snel klein? Net zoals bij de methode van de machten vermenigvuldig je herhaaldelijk. Elke vermenigvuldiging met \(A\) vermenigvuldigt de component langs een eigenvector met de bijbehorende eigenwaarde. Richtingen met een kleine factor verdwijnen dan tegenover richtingen met een grote factor. Hoe groter het verschil tussen die factoren, hoe sneller dat gaat.</p>
<p>Vermenigvuldig je met \(A-\rho I\) in plaats van met \(A\), dan wordt de factor bij een eigenwaarde \(\lambda\) gelijk aan \(\lambda-\rho\). Het getal \(\rho\) heet een <b>verschuiving</b>, omdat het alle eigenwaarden over \(\rho\) opschuift. Kies je \(\rho\) dicht bij een eigenwaarde, dan is de factor bij die eigenwaarde bijna nul. Die richting verdwijnt dan heel snel, en precies die eigenwaarde splitst snel af.</p>
<p>De rest van deze les maakt dit precies. Eerst bekijken we de iteratie met verschuivingen. Dan zien we hoe snel ze convergeert. Ten slotte toont een stelling dat je na convergentie inderdaad een blok kan afsplitsen.</p>

<h2>Deelruimte-iteratie met een veelterm</h2>
<p>Deelruimte-iteratie is de methode van de machten op meerdere vectoren tegelijk. Je vermenigvuldigt alle kolommen met dezelfde matrix, en maakt ze daarna opnieuw orthonormaal met een QR-factorisatie. We passen die methode op twee punten aan.</p>
<p>Ten eerste gebruiken we niet één verschuiving maar \(\ell\) verschuivingen \(\rho_1,\dots,\rho_\ell\in\mathbb C\). Daarbij is \(\ell\) een klein natuurlijk getal, zoals 1, 2 of 4. Met meer verschuivingen kan je meer eigenwaarden tegelijk afsplitsen. Bij een reële matrix kies je bijvoorbeeld \(\ell=2\) om een complex toegevoegd paar samen te vangen. De verschuivingen vormen samen de veelterm</p>
$$p(z)=\prod_{i=1}^{\ell}(z-\rho_i).$$
<p>We vermenigvuldigen niet met \(A\), maar met</p>
$$p(A)=(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I).$$
<p>Ten tweede itereren we op de volledige ruimte. We nemen dus evenveel kolommen als de matrix groot is, \(n=m\). Vanaf \(Q_0=I_m\) bereken je zo de matrices \(Q_k=[q_1^{(k)}\ \cdots\ q_m^{(k)}]\) met de iteratie</p>
$$P_k=p(A)\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.15}$$
<p>Een QR-factorisatie bouwt een geneste basis op. De eerste \(j\) kolommen van \(Q_k\) spannen dezelfde ruimte op als de eerste \(j\) kolommen van \(P_k\). Daardoor geldt voor elke \(j\)</p>
$$\begin{aligned}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle&=\langle p(A)^ke_1,\dots,p(A)^ke_j\rangle\\&=p(A)^k\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m, \end{aligned}\tag{9.16}$$
<p>met \(e_i\) de \(i\)-de eenheidsvector, de \(i\)-de kolom van \(Q_0\). In woorden zegt dit het volgende. De eerste \(j\) kolommen van \(Q_k\) zijn een orthonormale basis van wat er van \(\langle e_1,\dots,e_j\rangle\) overblijft na \(k\) keer vermenigvuldigen met \(p(A)\).</p>

<h2>Waarom de verschuivingen helpen</h2>
<p>Schrijf \(A=X\Lambda X^{-1}\). Daarbij staan de eigenvectoren \(x_1,\dots,x_m\) in de kolommen van \(X\) en de eigenwaarden \(\lambda_1,\dots,\lambda_m\) op de diagonaal van \(\Lambda\). Dat is de eigenwaardenontbinding (9.1). Dan is</p>
$$p(A)=X\operatorname{diag}\big(p(\lambda_1),\dots,p(\lambda_m)\big)X^{-1}.$$
<p>Dat klopt met het spectral mapping theorem. De eigenvectoren blijven dezelfde, en \(p\) werkt op elke eigenwaarde apart. Vermenigvuldigen met \(p(A)\) vermenigvuldigt dus de component langs \(x_i\) met \(p(\lambda_i)\).</p>
<p>Stel nu dat de \(\ell\) verschuivingen goede schattingen zijn van precies \(\ell\) eigenwaarden van \(A\). Dan is \(|p(z)|\) klein in die eigenwaarden, want daar is minstens één factor \(z-\rho_i\) klein. In de andere eigenwaarden is \(|p(z)|\) niet klein. Nummer de eigenwaarden nu zo dat</p>
$$|p(\lambda_1)|\ge|p(\lambda_2)|\ge\dots\ge|p(\lambda_m)| .$$
<p>Dan zijn \(\lambda_{m-\ell+1},\dots,\lambda_m\) de \(\ell\) eigenwaarden die het dichtst bij de verschuivingen liggen. Ze staan achteraan. De andere eigenwaarden zijn \(\lambda_1,\dots,\lambda_{m-\ell}\). Met de iteratie (9.15) geldt</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_{m-\ell}^{(k)}\rangle=\langle x_1,\dots,x_{m-\ell}\rangle ,$$
<p>met convergentiefactor</p>
$$\rho=\left|\frac{p(\lambda_{m-\ell+1})}{p(\lambda_{m-\ell})}\right| .$$
<p>De eerste \(m-\ell\) kolommen vangen dus de eigenvectoren van de eigenwaarden ver van de verschuivingen. Elke stap krimpt de fout ongeveer met de factor \(\rho\). In de teller staat de grootste factor van de eigenwaarden dicht bij de verschuivingen, in de noemer de kleinste factor van de andere. Hoe beter de verschuivingen de eigenwaarden benaderen, hoe kleiner de teller. Dan is \(\rho\) kleiner en gaat de convergentie sneller.</p>
<h2>Een klein rekenvoorbeeld</h2>
<p>Neem een \(3\times3\)-matrix met eigenwaarden \(1\), \(2\) en \(5\), en één verschuiving \(\rho_1=1.9\). Dan is \(\ell=1\) en \(p(z)=z-1.9\). De factoren zijn</p>
$$|p(5)|=3.1,\qquad |p(1)|=0.9,\qquad |p(2)|=0.1 .$$
<p>De eigenwaarde \(2\) ligt het dichtst bij de verschuiving en komt achteraan. De ruimte van de eerste twee kolommen convergeert dus naar de ruimte opgespannen door de eigenvectoren bij \(5\) en \(1\). De convergentiefactor is \(0.1/0.9\approx0.11\). Met \(\rho_1=1.99\) zou die factor \(0.01/0.99\approx0.01\) zijn. Zonder verschuiving, dus met \(p(z)=z\), is de factor \(1/2\). Dan komt \(1\) achteraan, want dat is de kleinste eigenwaarde in absolute waarde.</p>

<h2>Een groter voorbeeld, twee verschuivingen tegelijk</h2>
<p>Neem nu de \(5\times5\) Hessenberg-matrix</p>
$$A=\begin{bmatrix}4&5&3&4&1\\2&4&-2&-1&2\\0&1&5&5&5\\0&0&2&5&4\\0&0&0&2&6\end{bmatrix},$$
<p>met eigenwaarden \(1\), \(2\), \(4\), \(7\) en \(10\). We willen de twee kleinste eigenwaarden \(2\) en \(4\) samen afsplitsen. Neem daarom \(\ell=2\) verschuivingen, één dicht bij elke eigenwaarde, namelijk \(\rho_1=1.9\) en \(\rho_2=4.2\). Dan is</p>
$$p(z)=(z-1.9)(z-4.2).$$
<p>De tabel geeft de factor \(p(\lambda)\) waarmee elke eigenvectorcomponent per stap vermenigvuldigd wordt.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(\lambda\)</th><th>\(\lambda-1.9\)</th><th>\(\lambda-4.2\)</th><th>\(p(\lambda)\)</th><th>\(|p(\lambda)|\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(10\)</td><td>\(8.1\)</td><td>\(5.8\)</td><td>\(46.98\)</td><td>\(46.98\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(7\)</td><td>\(5.1\)</td><td>\(2.8\)</td><td>\(14.28\)</td><td>\(14.28\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(1\)</td><td>\(-0.9\)</td><td>\(-3.2\)</td><td>\(2.88\)</td><td>\(2.88\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(4\)</td><td>\(2.1\)</td><td>\(-0.2\)</td><td>\(-0.42\)</td><td>\(0.42\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(2\)</td><td>\(0.1\)</td><td>\(-2.2\)</td><td>\(-0.22\)</td><td>\(0.22\)</td></tr>
</tbody></table></div>
<p>De rijen staan al in de volgorde van de les, van grote naar kleine \(|p(\lambda)|\). Dus is \(\lambda_1=10\), \(\lambda_2=7\), \(\lambda_3=1\), \(\lambda_4=4\) en \(\lambda_5=2\). Bij \(4\) en \(2\) is telkens één factor klein, en dus is \(|p|\) klein. Die twee komen achteraan, precies de eigenwaarden die we wilden. Merk op dat \(1\) niet achteraan komt, hoewel \(1\) dicht bij \(1.9\) ligt. De andere factor \(1-4.2\) is daar groot.</p>
<p>Met \(m=5\) en \(\ell=2\) convergeert de ruimte van de eerste \(m-\ell=3\) kolommen naar de ruimte opgespannen door de eigenvectoren bij \(10\), \(7\) en \(1\). De convergentiefactor is</p>
$$\rho=\left|\frac{p(\lambda_4)}{p(\lambda_3)}\right|=\frac{0.42}{2.88}\approx0.15 .$$
<p>Betere verschuivingen geven veel snellere convergentie. Met \(\rho_1=1.99\) en \(\rho_2=4.01\) is \(|p(4)|=2.01\cdot0.01=0.0201\) en \(|p(1)|=0.99\cdot3.01=2.9799\). De factor wordt dan \(0.0201/2.9799\approx0.0067\).</p>
<p>Ook hier blijft \(Q_k^*AQ_k\) een Hessenberg-matrix. Het blok linksonder is \(2\times3\), maar alleen het element \(s_{43}\) net onder de diagonaal is niet nul. De tabel toont \(|s_{43}|\) na \(k\) stappen.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\rho_1=1.9,\ \rho_2=4.2\)</th><th>\(\rho_1=1.99,\ \rho_2=4.01\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(8.0\cdot10^{-2}\)</td><td>\(7.2\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>\(5.3\cdot10^{-3}\)</td><td>\(2.2\cdot10^{-5}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>\(9.3\cdot10^{-4}\)</td><td>\(1.5\cdot10^{-7}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>\(1.5\cdot10^{-4}\)</td><td>\(1.0\cdot10^{-9}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>\(2.3\cdot10^{-5}\)</td><td>\(6.8\cdot10^{-12}\)</td></tr>
</tbody></table></div>
<p>Na een paar stappen krimpt de eerste kolom telkens met ongeveer \(0.15\) en de tweede met ongeveer \(0.007\). Dat zijn de factoren die je hierboven met de hand vond.</p>
<p>Na drie stappen met \(\rho_1=1.99\) en \(\rho_2=4.01\) is, afgerond,</p>
$$Q_3^*AQ_3\approx\begin{bmatrix}8.907&-2.929&6.333&0.584&-3.754\\-0.741&8.104&-1.094&-1.131&2.447\\0&0.152&0.989&1.385&-3.313\\0&0&0.000&1.435&1.018\\0&0&0&-1.424&4.565\end{bmatrix}.$$
<p>Het element \(s_{43}\approx1.5\cdot10^{-7}\) behandel je als nul. Dan splits je het \(2\times2\)-blok rechtsonder af.</p>
$$S_{22}\approx\begin{bmatrix}1.435&1.018\\-1.424&4.565\end{bmatrix}.$$
<p>Het spoor is \(6.000\) en de determinant is \(8.000\). De eigenwaarden volgen dus uit</p>
$$\lambda^2-6\lambda+8=(\lambda-2)(\lambda-4)=0 .$$
<p>Dat zijn precies \(2\) en \(4\). Het blok \(S_{22}\) is zelf geen driehoeksmatrix, maar dat hoeft niet. Een \(2\times2\)-probleem los je rechtstreeks op. Daarna ga je verder met het \(3\times3\)-blok \(S_{11}\) linksboven, met eigenwaarden \(10\), \(7\) en \(1\).</p>

<h2>Een blok afsplitsen</h2>
<p>Is er convergentie, dan kan je de \(\ell\) eigenwaarden \(\lambda_{m-\ell+1},\dots,\lambda_m\) met volle precisie berekenen. Dat volgt uit de volgende stelling. Het bewijs is een oefening.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.2.4",
        tex`<p>Neem een matrix \(A\in\mathbb C^{m\times m}\) met eigenvectoren \(x_1,\dots,x_m\) bij de eigenwaarden \(\lambda_1,\dots,\lambda_m\), en \(\ell\in\mathbb N\) met \(\ell\lt m\). Zij \(Q\in\mathbb C^{m\times m}\) een unitaire matrix waarvan de eerste \(m-\ell\) kolommen een basis vormen van \(\langle x_1,\dots,x_{m-\ell}\rangle\). Dan is</p>
$$Q^*AQ=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix}, \tag{9.17}$$
<p>met \(S_{11}\in\mathbb C^{(m-\ell)\times(m-\ell)}\), \(S_{12}\in\mathbb C^{(m-\ell)\times\ell}\) en \(S_{22}\in\mathbb C^{\ell\times\ell}\).</p>`,
        "afsplitsen van ℓ eigenwaarden",
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>De stelling heeft twee eisen. Elke eis heeft een duidelijke rol.</p>
<ul>
<li>\(Q\) is unitair. Dan is \(Q^*=Q^{-1}\), en heeft \(Q^*AQ\) dezelfde eigenwaarden als \(A\).</li>
<li>De eerste \(m-\ell\) kolommen van \(Q\) spannen dezelfde ruimte op als \(x_1,\dots,x_{m-\ell}\). Die ruimte beeldt \(A\) op zichzelf af, want elke eigenvector gaat naar een veelvoud van zichzelf. Dat levert de nullen linksonder.</li>
</ul>
<p>Waarom precies nullen? Neem een van de eerste \(m-\ell\) kolommen \(q_j\). Dan ligt \(Aq_j\) weer in de ruimte van de eerste \(m-\ell\) kolommen. In de basis van \(Q\) heeft \(Aq_j\) dus geen component langs de laatste \(\ell\) kolommen. Kolom \(j\) van \(Q^*AQ\) is precies \(Q^*Aq_j\), de coördinaten van \(Aq_j\) in die basis. De laatste \(\ell\) elementen van die kolom zijn dus nul.</p>
<p>Uit (9.17) volgt dat de eigenwaarden van \(A\) die van \(S_{11}\) zijn, samen met die van \(S_{22}\). Omdat \(\ell\) heel klein is, bereken je de eigenwaarden van \(S_{22}\) rechtstreeks. Daarna zou je de hele procedure kunnen herhalen met \(S_{11}\), die \(\ell\) rijen en kolommen kleiner is dan \(A\). Zo splits je weer een blok van \(\ell\) eigenwaarden af, enzovoort.</p>

<h2>Voorbeeld met exacte nullen</h2>
<p>De stelling zegt niet hoe je \(Q\) vindt. Ze zegt alleen dat <i>elke</i> unitaire \(Q\) met de juiste eerste \(m-\ell\) kolommen de nullen linksonder geeft. In de volgende twee voorbeelden zie je de eigenvectoren meteen staan. Daarom kies je \(Q\) daar zelf, om te zien wat de stelling belooft. Meestal ken je de eigenvectoren niet. Dan levert de iteratie (9.15) die \(Q\), zoals in het voorbeeld met een bijna-nul element verderop.</p>
<p>Neem</p>
$$A=\begin{bmatrix}5&0&0\\1&2&0\\2&0&1\end{bmatrix}.$$
<p>De tweede kolom is \(2e_2\) en de derde kolom is \(e_3\). Dus is \(Ae_2=2e_2\) en \(Ae_3=e_3\), en zijn \(e_2\) en \(e_3\) eigenvectoren. We willen die twee eigenwaarden in het eerste blok houden en \(5\) afzonderen. Kies daarom \(Q\) met \(e_3\) en \(e_2\) als eerste twee kolommen, en \(e_1\) als derde kolom.</p>
$$Q=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}.$$
<p>De derde kolom vult de orthonormale basis aan. Ze hoeft geen eigenvector te zijn. \(Q\) is een permutatiematrix, dus unitair. Vermenigvuldigen met \(Q\) herschikt de kolommen, en vermenigvuldigen met \(Q^T\) herschikt de rijen. Zo krijg je</p>
$$Q^*AQ=Q^TAQ=\begin{bmatrix}1&0&2\\0&2&1\\0&0&5\end{bmatrix}
=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix},$$
$$S_{11}=\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad S_{22}=[5].$$
<p>De nullen linksonder scheiden de matrix in twee blokken. Het kleine blok \(S_{22}=[5]\) geeft meteen de eigenwaarde \(5\). Daarna hoef je alleen nog het kleinere blok \(S_{11}\) op te lossen. Dat geeft de eigenwaarden \(1\) en \(2\).</p>

<h2>Voorbeeld met een bijna-nul element</h2>
<p>In het vorige voorbeeld kende je de eigenvectoren al. Meestal is dat niet zo. Dan laat je de iteratie (9.15) het werk doen, en kijk je hoe klein het blok linksonder van \(Q_k^*AQ_k\) wordt. Neem de Hessenberg-matrix</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix},$$
<p>met eigenwaarden \(1\), \(2\) en \(5\). Het blok linksonder is de rij \([s_{31}\ \ s_{32}]\) van \(Q_k^*AQ_k\). In dit voorbeeld blijft \(s_{31}\) nul, net zoals bij een Hessenberg-matrix. Alles hangt dus af van één getal, het element \(s_{32}\) net onder de diagonaal. De tabel toont \(|s_{32}|\) na \(k\) stappen, voor drie keuzes van de verschuiving.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\rho_1=0\)</th><th>\(\rho_1=1.9\)</th><th>\(\rho_1=1.99\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>\(8.0\cdot10^{-1}\)</td><td>\(7.0\cdot10^{-2}\)</td><td>\(7.1\cdot10^{-3}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>\(3.5\cdot10^{-1}\)</td><td>\(7.8\cdot10^{-3}\)</td><td>\(6.4\cdot10^{-5}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>\(1.5\cdot10^{-1}\)</td><td>\(8.8\cdot10^{-4}\)</td><td>\(6.6\cdot10^{-7}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>\(6.7\cdot10^{-2}\)</td><td>\(9.7\cdot10^{-5}\)</td><td>\(6.6\cdot10^{-9}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">5</td><td>\(3.2\cdot10^{-2}\)</td><td>\(1.1\cdot10^{-5}\)</td><td>\(6.7\cdot10^{-11}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">rechtsonder</td><td>\(\to1\)</td><td>\(\to2\)</td><td>\(\to2\)</td></tr>
</tbody></table></div>
<p>Elke kolom krimpt per stap met ongeveer dezelfde factor. Dat is precies de convergentiefactor van hierboven, \(1/2\), \(0.11\) en \(0.01\). Zonder verschuiving splitst de kleinste eigenwaarde \(1\) af, en dat gaat traag. Met \(\rho_1=1.9\) splitst de eigenwaarde \(2\) af, want die ligt het dichtst bij de verschuiving. Met \(\rho_1=1.99\) wint elke stap ongeveer twee cijfers.</p>
<p>Na drie stappen met \(\rho_1=1.9\) is, afgerond,</p>
$$Q_3^*AQ_3\approx\begin{bmatrix}4.976&-1.232&0.243\\-0.077&1.025&0.781\\0&0.00088&1.999\end{bmatrix}.$$
<p>Het element \(0.00088\) is bijna nul. Behandel je het als nul, dan splits je \(S_{22}=[1.999]\) af, een benadering van \(2\). Het blok \(S_{11}\) linksboven heeft dan eigenwaarden \(5\) en ongeveer \(1.0007\). Wil je meer precisie, dan zet je gewoon nog een paar stappen. Na vijf stappen is het element al ongeveer \(10^{-5}\).</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Een moeilijker voorbeeld, een paar afsplitsen</h2>
<p>Nu nemen we \(m=4\) en \(\ell=2\). We willen dus een paar eigenwaarden tegelijk afsplitsen. Neem</p>
      $$A=\begin{bmatrix}3&0&0&-4\\3&2&0&1\\1&0&1&2\\4&0&0&3\end{bmatrix}.$$
      <p>De eerste kolom is \([3\ \ 3\ \ 1\ \ 4]^T\), met niet-nul elementen onder de diagonaal. De tweede en derde kolom laten wel zien dat \(e_2\) en \(e_3\) eigenvectoren zijn, want \(Ae_2=2e_2\) en \(Ae_3=e_3\). We houden die eigenwaarden \(2\) en \(1\) in het eerste blok. Kies \(Q\) met \(e_3,e_2\) als eerste twee kolommen, gevolgd door \(e_1,e_4\). Ook hier mag je \(Q\) zelf kiezen, omdat je de eigenvectoren al kent. De laatste twee kolommen moeten enkel de orthonormale basis aanvullen.</p>
      $$Q=\begin{bmatrix}0&0&1&0\\0&1&0&0\\1&0&0&0\\0&0&0&1\end{bmatrix}.$$
<p>Dit is een permutatiematrix, dus unitair. De eerste twee kolommen vormen precies een basis van de ruimte die de eigenvectoren bij \(1\) en \(2\) opspannen. De basisverandering geeft</p>
$$Q^*AQ=Q^TAQ=\begin{bmatrix}1&0&1&2\\0&2&3&1\\0&0&3&-4\\0&0&4&3\end{bmatrix}
=\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix},$$
$$S_{11}=\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad
S_{22}=\begin{bmatrix}3&-4\\4&3\end{bmatrix}.$$
<p>Het afgesplitste blok is nu \(2\times2\). Daar los je een klein eigenwaardenprobleem op.</p>
$$\det(\lambda I-S_{22})=(\lambda-3)^2+16=0
\quad\Longrightarrow\quad \lambda=3\pm4i.$$
<p>De eigenwaarden van \(A\) zijn dus \(1\), \(2\), \(3+4i\) en \(3-4i\). Het blok \(S_{22}\) levert het complexe paar. Daarna blijft alleen \(S_{11}\) over, met eigenwaarden \(1\) en \(2\). Daarom kies je bij een reële matrix soms \(\ell=2\). Een complex paar kan je zo samen in één reëel \(2\times2\)-blok afsplitsen.</p>

<h2>Wat volgt</h2>
<p>De iteratie (9.15) gebruik je zelf niet, want elke stap vraagt het volledige product \(p(A)Q_{k-1}\). Dat is te duur. De volgende lessen beschrijven een proces dat wiskundig hetzelfde doet, maar veel minder rekenwerk vraagt. Het buit uit dat de matrix vooraf in Hessenberg-vorm gebracht is, en dat die vorm over de iteraties behouden blijft. Afsplitsen komt daar dan neer op wachten tot één element net onder de diagonaal bijna nul is.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een matrix heeft eigenwaarden \\(1\\), \\(2\\) en \\(5\\). Welke verschuiving geeft de snelste convergentie naar het afsplitsen van \\(\\lambda=2\\)?",
      opts: ["\\(\\rho=0\\)", "\\(\\rho=1.99\\)", "\\(\\rho=5\\)"],
      correct: 1,
      why: "Met \\(\\rho=1.99\\) is \\(|p(2)|=0.01\\) heel klein tegenover \\(|p(1)|=0.99\\) en \\(|p(5)|=3.01\\). De factor is dan ongeveer \\(0.01\\).",
    });
  },
});
