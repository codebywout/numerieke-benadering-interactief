/* =====================================================================
   Examenvragen · hoofdstuk 7: Regularisatietechnieken
   ===================================================================== */

examLes({
  id: 'hE-h7',
  title: 'Hoofdstuk 7 · Regularisatie',
  lead: 'Eén examenvraag over overfitting, Tikhonov en LASSO, en regularisatie bij neurale netwerken.',
  vragen: [
    {
      titel: 'Vraag 7.1 · Overfitting en regularisatie',
      stem: tex`<p>Bespreek de begrippen overfitting en regularisatie.</p>`,
      les: [['h7-overfitting', 'Overfitting'], ['h7-ridge', 'Tikhonov-regularisatie'], ['h7-lasso', 'LASSO'], ['h10-trainen', 'Een netwerk trainen']],
      delen: [
        {
          q: tex`Wat is overfitting? Hoe kan je vaststellen of je benadering lijdt aan overfitting?`,
          a: tex`<p>Overfitting betekent dat de benadering bij een te hoge graad de ruis op de meetwaarden gaat volgen. Ze gaat bijna door elk meetpunt, maar slingert ertussen. De onderliggende functie wordt daardoor slechter benaderd, niet beter.</p>
<p>Je ziet het niet aan de fout op de punten waarmee je de coëfficiënten bepaalt. Die trainingsfout</p>
$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.5}$$
<p>daalt altijd als de graad stijgt. Een hogere graad kan immers alles wat een lagere graad kan. Daarom splits je de data in trainingsdata en testdata. Met de trainingsdata bepaal je de coëfficiënten. Met de testdata reken je de generalisatiefout uit,</p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2. \tag{7.6}$$
<p>Verhoog de graad zolang \(E_{\text{test}}\) daalt. Begint ze weer te stijgen, dan is er overfitting. Een aparte testset kost wel data. Daarom gebruikt men ook leave-one-out. Je laat telkens één punt weg, bepaalt de benadering met de rest en kijkt hoe goed je het weggelaten punt voorspelt.</p>`,
        },
        {
          q: tex`Hoe kan je overfitting vermijden? Bespreek kort het verschil tussen Tikhonov-regularisatie en LASSO.`,
          a: tex`<p>Bij overfitting zie je typisch coëfficiënten met een grote absolute waarde en wisselend teken. Ze zijn heel gevoelig voor kleine wijzigingen in de data. Regularisatie voegt daarom een strafterm toe die grote coëfficiënten afstraft,</p>
$$E_{\text{reg}}(c)=\|D(Ac-f)\|^2+\lambda F(c), \tag{7.8}$$
<p>met een hyperparameter \(\lambda>0\). Die kies je met de generalisatiefout, net zoals de graad.</p>
<p>Tikhonov neemt een kwadratische straf, \(F(c)=\|c\|_2^2\) (ridge regression) of algemener \(\|\Gamma c\|_2^2\). De kostfunctie blijft kwadratisch. Het minimum volgt uit een licht aangepast normaalstelsel,</p>
$$(A^TWA+\lambda I)\,c=A^TWf, \tag{7.14}$$
<p>dus alle bestaande methodes blijven bruikbaar.</p>
<p>LASSO neemt de 1-norm, \(F(c)=\|c\|_1=\sum_k|c_k|\). De kostfunctie is niet meer kwadratisch en zelfs niet overal afleidbaar. Er is geen lineair stelsel meer, je hebt een optimalisatie-algoritme nodig.</p>
<p>Het grote verschil is het effect op kleine coëfficiënten. Tikhonov maakt ze kleiner, maar zelden exact nul. De afgeleide van \(c_k^2\) is \(2c_k\), en die verdwijnt bij nul, dus een kleine coëfficiënt wordt amper nog geduwd. Bij LASSO is de afgeleide van \(|c_k|\) altijd \(\pm1\). Ook een kleine coëfficiënt wordt even hard naar nul geduwd, en wordt vaak exact nul. LASSO geeft dus een ijle oplossing en kiest zo zelf welke basisfuncties overblijven.</p>
<p>Een klein voorbeeld maakt dat zichtbaar. Neem \(A=W=I\), \(f=(3,\ 0.4)\) en \(\lambda=1\). Elke coëfficiënt minimaliseert dan apart \((c_k-f_k)^2+\lambda F\). Met Tikhonov krijg je \(c_k=f_k/(1+\lambda)\), dus \(c=(1.5,\ 0.2)\). Met LASSO krijg je \(c_k=\operatorname{sign}(f_k)\max(|f_k|-\lambda/2,\ 0)\), dus \(c=(2.5,\ 0)\). De kleine coëfficiënt verdwijnt helemaal, de grote krimpt minder.</p>`,
        },
        {
          q: tex`Hoe wordt regularisatie typisch ingevoerd bij het trainen van diepe neurale netwerken?`,
          a: tex`<p>Op dezelfde manier. Grote gewichten maken een neuron heel gevoelig voor zijn invoer, en dan voorspelt het netwerk slecht bij nieuwe gegevens. Je voegt aan de kostfunctie een term toe die grote gewichten afstraft,</p>
$$\text{Kost}=\frac1N\sum_{i=1}^{N}\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2+\frac{\lambda}{N}\sum_{l=2}^{L}\big\|W^{[l]}\big\|_2^2. \tag{10.16}$$
<p>Hier is \(\|W^{[l]}\|_2^2\) de som van de kwadraten van alle gewichten in laag \(l\). De biases \(b^{[l]}\) neemt men meestal niet op in de strafterm. Er komt een extra hyperparameter \(\lambda\) bij, die je net als de leersnelheid moet kiezen.</p>
<p>De aanpassing aan het trainen is klein en goedkoop. De gradiënt van de strafterm naar \(W^{[l]}\) is gewoon \(\frac{2\lambda}NW^{[l]}\). Die tel je op bij de gradiënt die backpropagation al geeft. Elke stap van de steilste helling trekt de gewichten dus een beetje naar nul.</p>
<p>In de cursus staat bij (10.16) geen factor \(\tfrac12\) voor de foutterm, in tegenstelling tot (10.14). Voor de ligging van het minimum maakt dat geen verschil zolang je \(\lambda\) mee aanpast.</p>`,
        },
      ],
    },
  ],
});
