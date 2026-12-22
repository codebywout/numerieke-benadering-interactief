/* =====================================================================
   Examenvragen · hoofdstuk 6: Discrete benadering op basis van meetdata
   ===================================================================== */

/* Schema van de herhaalde eendimensionale benadering: f_ij → b_kj → a_kl */
const h6Schema = () => `<div class="exq-flow" role="img" aria-label="drie tabellen: f met M rijen en N kolommen, dan b met m+1 rijen en N kolommen, dan a met m+1 rijen en n+1 kolommen">
<div class="exq-blok" style="--w:6;--h:5"><b>\\(f_{i,j}\\)</b><span>\\(M\\times N\\)<br>meetwaarden</span></div>
<div class="exq-pijl"><span aria-hidden="true">→</span><small>\\(N\\) benaderingen langs \\(x\\)</small></div>
<div class="exq-blok" style="--w:6;--h:3"><b>\\(b_{k,j}\\)</b><span>\\((m+1)\\times N\\)</span></div>
<div class="exq-pijl"><span aria-hidden="true">→</span><small>\\(m+1\\) benaderingen langs \\(y\\)</small></div>
<div class="exq-blok" style="--w:3;--h:3"><b>\\(a_{k,l}\\)</b><span>\\((m+1)\\times(n+1)\\)</span></div></div>`;

examLes({
  id: 'hE-h6',
  title: 'Hoofdstuk 6 · Discrete benadering',
  lead: 'Twee examenvragen over discrete kleinste-kwadratenbenadering, in één en in twee dimensies.',
  vragen: [
    {
      titel: 'Vraag 6.1 · Benaderen in twee dimensies',
      stem: tex`<p>Beschouw een tweedimensionaal benaderingsprobleem. Je zoekt een benadering van discrete meetdata \(f(x_i,y_j)\approx f_{i,j}\), \(1\le i\le M\), \(1\le j\le N\), voorgesteld als een veelterm</p>
$$z(x,y)=\sum_{k=0}^m\sum_{l=0}^nc_{k,l}\,x^ky^l,$$
<p>met separabele gewichten \(w_{i,j}=w_i^{(1)}w_j^{(2)}\).</p>`,
      les: [['h6-forsythe', 'De methode van Forsythe'], ['h6-tweedim', 'Benaderen in twee dimensies']],
      delen: [
        {
          q: tex`Hoe bekom je een orthogonale basis voor dit veeltermbenaderingsprobleem? Bewijs.`,
          a: tex`<h4>1. Neem producten</h4>
<p>Neem producten van orthogonale veeltermen in elke veranderlijke apart,</p>
$$\phi_{k,l}(x,y)=p_k(x)\,q_l(y),$$
<p>waarbij \(p_0,\ldots,p_m\) orthogonaal zijn voor \(\sum_iw_i^{(1)}p_k(x_i)p_u(x_i)\) en \(q_0,\ldots,q_n\) orthogonaal voor \(\sum_jw_j^{(2)}q_l(y_j)q_v(y_j)\).</p>
<h4>2. Bewijs</h4>
<p>Omdat de gewichten separabel zijn, splitst de dubbele som in een product,</p>
$$\begin{aligned}&\sum_{i=1}^M\sum_{j=1}^Nw_{i,j}\,\phi_{k,l}(x_i,y_j)\,\phi_{u,v}(x_i,y_j)\\&\quad=\Bigl(\sum_{i=1}^Mw_i^{(1)}p_k(x_i)p_u(x_i)\Bigr)\Bigl(\sum_{j=1}^Nw_j^{(2)}q_l(y_j)q_v(y_j)\Bigr).\end{aligned}$$
<p>De eerste factor is nul als \(k\neq u\), de tweede als \(l\neq v\). Het product is dus nul tenzij \(k=u\) en \(l=v\).</p>
<h4>3. Bereken de \(p_k\) en \(q_l\)</h4>
<p>De \(p_k\) en \(q_l\) bereken je met de methode van Forsythe, de drietermsrecursie voor het discrete scalair product,</p>
$$\begin{aligned}p_k(x)&=\lambda_k\bigl((x-\alpha_k)p_{k-1}(x)-\beta_kp_{k-2}(x)\bigr),\\\alpha_k&=\frac{\sum_iw_ix_ip_{k-1}^2(x_i)}{\sum_iw_ip_{k-1}^2(x_i)},\\\beta_k&=\frac{\sum_iw_ix_ip_{k-1}(x_i)p_{k-2}(x_i)}{\sum_iw_ip_{k-2}^2(x_i)}.\end{aligned}$$
<p>De recursie bewijs je zoals in Stelling 4.2.3. Ontbind \(xp_{k-1}\) in \(p_0,\ldots,p_k\). De coëfficiënt bij \(p_l\) bevat \((xp_{k-1},p_l)=(p_{k-1},xp_l)\), en dat is nul voor \(l<k-2\) omdat \(xp_l\) dan een te lage graad heeft. Er blijven drie termen over. Per veelterm kost dat maar drie sommen, dus \(O(m)\) in plaats van \(O(m^2)\) bij Gram-Schmidt.</p>`,
        },
        {
          q: tex`Met een orthogonale basis herleidt het oplossen van het normaalstelsel zich tot het evalueren van de coëfficiënten van de beste benadering. Toon dat aan.`,
          a: tex`<h4>1. De fout staat loodrecht</h4>
<p>Schrijf \(z=\sum_{u,v}a_{u,v}\phi_{u,v}\). De beste benadering in de zin van kleinste kwadraten is de orthogonale projectie van \(f\) op de deelruimte. De fout staat dus loodrecht op elke basisfunctie,</p>
$$\Bigl(f-\sum_{u,v}a_{u,v}\phi_{u,v},\ \phi_{k,l}\Bigr)=0\quad\Longleftrightarrow\quad\sum_{u,v}(\phi_{u,v},\phi_{k,l})\,a_{u,v}=(f,\phi_{k,l}).$$
<h4>2. De grammatrix is diagonaal</h4>
<p>Dat is het normaalstelsel \(Ga=b\) met de grammatrix \(G\). Bij een orthogonale basis is \((\phi_{u,v},\phi_{k,l})=0\) tenzij \((u,v)=(k,l)\). De grammatrix is diagonaal, en elke vergelijking bevat maar één onbekende,</p>
$$a_{k,l}=\frac{(f,\phi_{k,l})}{(\phi_{k,l},\phi_{k,l})}=\frac{\sum_i\sum_jw_i^{(1)}w_j^{(2)}f_{i,j}\,p_k(x_i)\,q_l(y_j)}{\|p_k\|^2\,\|q_l\|^2}. \tag{6.36}$$`,
        },
        {
          q: tex`Wat is een goede, efficiënte manier om deze coëfficiënten te berekenen? Geef de formules en illustreer grafisch.`,
          a: tex`<p><b>Antwoord.</b> Herhaalde eendimensionale benadering.</p>
<p>Haal in (6.36) de som over \(i\) naar binnen,</p>
$$a_{k,l}=\frac{\sum_jw_j^{(2)}b_{k,j}\,q_l(y_j)}{\|q_l\|^2}\qquad\text{met}\qquad b_{k,j}=\frac{\sum_iw_i^{(1)}f_{i,j}\,p_k(x_i)}{\|p_k\|^2}. \tag{6.38}$$
<p>Dat zijn twee stappen.</p>
<ol><li>Voor elke \(j\) benader je de rij meetwaarden \(f_{1,j},\ldots,f_{M,j}\) langs een lijn evenwijdig met de \(x\)-as, met een veelterm van graad \(m\). Dat zijn \(N\) eendimensionale benaderingen, met coëfficiënten \(b_{k,j}\).</li>
<li>Voor elke \(k\) zie je \(b_{k,1},\ldots,b_{k,N}\) als functiewaarden in \(y_1,\ldots,y_N\). Die benader je met een veelterm van graad \(n\) in \(y\). Dat zijn \(m+1\) eendimensionale benaderingen, met coëfficiënten \(a_{k,l}\).</li></ol>
${h6Schema()}
<p>Je hergebruikt dus gewoon twee keer het eendimensionale algoritme van Forsythe, en de orthogonale veeltermen reken je maar één keer uit.</p>`,
        },
        {
          q: tex`Vergelijk de rekencomplexiteit met de directe methode.`,
          a: tex`<h4>1. Direct</h4>
<p>De directe methode rekent met (6.36) \((m+1)(n+1)\) dubbele sommen uit, elk van \(MN\) termen. Dat is ongeveer</p>
$$(m+1)(n+1)\,MN$$
<p>termen.</p>
<h4>2. Herhaald</h4>
<p>De herhaalde methode rekent \((m+1)N\) sommen van \(M\) termen voor de \(b_{k,j}\) en \((m+1)(n+1)\) sommen van \(N\) termen voor de \(a_{k,l}\). Samen</p>
$$(m+1)\,NM+(m+1)(n+1)\,N.$$
<h4>3. Voorbeeld</h4>
<p>Neem de getallen van Figuur 6.5, \(M=N=41\) en graad 7 in beide richtingen. Direct zijn het \(8\cdot8\cdot41\cdot41=107\,584\) termen, herhaald \(8\cdot41\cdot41+8\cdot8\cdot41=16\,072\). Dat is bijna zeven keer minder.</p>
<p><b>Besluit.</b> In het algemeen win je ongeveer een factor \(n+1\), want de dure eerste stap gebeurt maar één keer per \(k\) en niet per paar \((k,l)\).</p>`,
        },
        {
          q: tex`Stel dat \(z(x,y)\) nu een splinefunctie in twee veranderlijken is, met een genormaliseerde B-spline-basis. Hoe zou je die efficiënt evalueren? Vergelijk met vraag c.`,
          a: tex`<h4>1. Beperk de som</h4>
<p>Een tensorproduct-spline is</p>
$$s(x,y)=\sum_{i=-k}^{g-1}\sum_{j=-l}^{h-1}c_{i,j}\,N_{i,k+1}^\lambda(x)\,N_{j,l+1}^\mu(y). \tag{6.39}$$
<p>Neem een punt \((x,y)\in[\lambda_r,\lambda_{r+1})\times[\mu_s,\mu_{s+1})\). Enkel \(k+1\) B-splines in \(x\) en \(l+1\) in \(y\) zijn daar niet nul. Schrijf</p>
$$s(x,y)=\sum_{i=r-k}^ra_i\,N_{i,k+1}^\lambda(x)\qquad\text{met}\qquad a_i=\sum_{j=s-l}^sc_{i,j}\,N_{j,l+1}^\mu(y).$$
<h4>2. Evalueer eerst in \(y\), dan in \(x\)</h4>
<p>Elke \(a_i\) is de waarde van een eendimensionale spline in \(y\). Je rekent ze uit met \(k+1\) tabellen van de Boor. Daarna geeft één extra tabel van de Boor in \(x\), met coëfficiënten \(a_i\), de waarde \(s(x,y)\).</p>
<h4>3. Vergelijk met vraag c</h4>
<p>Het is hetzelfde idee als in vraag c. Een tweedimensionale bewerking wordt een reeks eendimensionale bewerkingen, eerst langs de ene richting, dan langs de andere. Bij c ging het om benaderen, hier om evalueren. In beide gevallen hergebruik je het eendimensionale algoritme zonder nieuw programma.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 6.2 · Discrete kleinste kwadraten en regularisatie',
      stem: tex`<p>Beschouw een discreet benaderingsprobleem. Je zoekt een benadering van discrete meetdata \(f(x_i)\approx f_i\), \(1\le i\le N\), als een veelterm.</p>`,
      les: [['h6-discreet', 'Discrete veeltermbenadering'], ['h7-overfitting', 'Overfitting'], ['h7-ridge', 'Tikhonov-regularisatie']],
      delen: [
        {
          q: tex`Als je een discrete kleinste-kwadratenbenadering opstelt, van welk scalair product vertrek je?`,
          a: tex`<p><b>Antwoord.</b> Van het discrete scalair product met positieve gewichten,</p>
$$(f,g)=\sum_{i=1}^Nw_if_ig_i,\qquad w_i>0. \tag{6.1}$$
<p>Een discrete functie is een vector van \(N\) waarden, dus de ruimte is \(\mathbb R^N\) met een gewogen Euclidisch scalair product. Met de gewichten geef je aan welke metingen nauwkeuriger zijn. Je minimaliseert dan \(\sum_iw_i\bigl(f_i-y_n(x_i)\bigr)^2\) (6.3).</p>
<p>Let op. Veeltermen die orthogonaal zijn voor een continu scalair product, zoals Legendre, zijn niet orthogonaal voor dit discrete scalair product. Het normaalstelsel is dan niet diagonaal. Wil je een diagonaal stelsel, dan maak je discrete orthogonale veeltermen met de methode van Forsythe.</p>`,
        },
        {
          q: tex`Toon aan dat de oplossing van het normaalstelsel overeenkomt met die van een overgedetermineerd stelsel.`,
          a: tex`<h4>1. Stel het overgedetermineerde stelsel op</h4>
<p>Eis dat de veelterm \(y_n(x)=c_0+c_1x+\cdots+c_nx^n\) door alle punten gaat, \(y_n(x_i)=f_i\). Dat is een overgedetermineerd stelsel \(Ac=f\) met \(A_{ik}=x_i^k\), van grootte \(N\times(n+1)\) (6.7). Je lost het benaderend op door \(\|D(Ac-f)\|_2\) te minimaliseren, met \(D=\operatorname{diag}(\sqrt{w_1},\ldots,\sqrt{w_N})\). Dan is</p>
$$\|D(Ac-f)\|_2^2=\sum_{i=1}^Nw_i\bigl(y_n(x_i)-f_i\bigr)^2, \tag{6.9}$$
<h4>2. Het is dezelfde kostfunctie</h4>
<p>precies de kostfunctie van het discrete kleinste-kwadratenprobleem. Met \(W=D^2\) is dat \((Ac-f)^TW(Ac-f)\). De gradiënt naar \(c\) is \(2A^TW(Ac-f)\). Die is nul als</p>
$$A^TWA\,c=A^TWf. \tag{6.10}$$
<h4>3. Kijk naar de elementen</h4>
<p>\((A^TWA)_{kl}=\sum_iw_ix_i^kx_i^l=(x^k,x^l)\) en \((A^TWf)_k=(x^k,f)\). Dat is precies het normaalstelsel \(Gc=b\) met de grammatrix van de monomen voor het scalair product (6.1).</p>
<p><b>Besluit.</b> Beide formuleringen hebben dus dezelfde oplossing. De tweede laat je toe om de stabiele methodes van hoofdstuk 2 te gebruiken, zoals een QR-factorisatie van \(DA\).</p>`,
        },
        {
          q: tex`Bij benaderen van discrete data is overfitting een moeilijk probleem. Bespreek kort hoe je overfitting kan detecteren.`,
          a: tex`<p>Overfitting betekent dat de benadering de meetfouten mee nabouwt. Ze gaat bijna door de meetpunten maar slingert ertussen, en benadert de onderliggende functie slecht.</p>
<h4>1. De trainingsfout toont het niet</h4>
<p>Je kan het niet zien aan de fout op de gebruikte punten. Die trainingsfout</p>
$$E_{\text{training}}=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2 \tag{7.5}$$
<h4>2. De testfout toont het wel</h4>
<p>De trainingsfout daalt altijd als je de graad verhoogt, want de deelruimten zijn genest. Daarom houd je aparte testdata \((\tilde x_i,\tilde f_i)\) opzij en reken je de generalisatiefout uit,</p>
$$E_{\text{test}}=\sum_{i=1}^{\tilde N}\tilde w_i\bigl(\tilde f_i-y_n(\tilde x_i)\bigr)^2. \tag{7.6}$$
<p>Die daalt eerst en begint te stijgen zodra er overfitting is. Je kiest de graad waar \(E_{\text{test}}\) minimaal is. In het voorbeeld van de cursus met \(\sin(2\pi x)\) stijgt de testfout vanaf graad 6.</p>
<h4>3. Alternatief</h4>
<p>Testdata opzij houden voelt als verspilling. Een alternatief is leave-one-out-kruisvalidatie, waarbij je telkens één punt weglaat en kijkt hoe goed je het voorspelt.</p>`,
        },
        {
          q: tex`Een manier om overfitting te vermijden is regularisatie. Geef een definitie van, en een motivatie voor, Tikhonov-regularisatie.`,
          a: tex`<h4>1. Motivatie</h4>
<p>Een model met meer vrijheidsgraden kan een eenvoudiger model nabootsen door coëfficiënten nul te zetten. Bij overfitting zie je typisch grote coëfficiënten met wisselend teken, die heel gevoelig zijn voor kleine wijzigingen in de data. Je zoekt daarom een evenwicht tussen een kleine fout en kleine coëfficiënten.</p>
<h4>2. Definitie</h4>
<p>Je voegt een strafterm toe aan de kostfunctie,</p>
$$E_{\text{reg}}(c)=\|D(Ac-f)\|_2^2+\lambda\|c\|_2^2, \tag{7.11}$$
<p>met \(\lambda>0\) een hyperparameter. Dit heet ook ridge regression. De algemene vorm van Tikhonov gebruikt \(\|\Gamma c\|_2^2\) met een diagonaalmatrix \(\Gamma\) van gewichten, zodat je elke coëfficiënt anders kan bestraffen (7.15).</p>
<h4>3. De rol van \(\lambda\)</h4>
<p>Voor \(\lambda=0\) krijg je gewoon de kleinste-kwadratenbenadering. Voor \(\lambda\to\infty\) gaat \(c\to0\). Een goede \(\lambda\) ligt ertussen en kies je met de generalisatiefout. Merk ook op dat het resultaat nu afhangt van de gekozen basis, want dezelfde veelterm heeft in een andere basis andere coëfficiënten.</p>`,
        },
        {
          q: tex`Toon aan dat Tikhonov-regularisatie maar een kleine aanpassing geeft aan het normaalstelsel van de kleinste-kwadratenbenadering.`,
          a: tex`<h4>1. Schrijf de kostfunctie uit</h4>
<p>Schrijf de kostfunctie uit met \(W=D^2\),</p>
$$\begin{aligned}E_{\text{reg}}(c)&=(Ac-f)^TW(Ac-f)+\lambda c^Tc\\&=c^T(A^TWA+\lambda I)c-2f^TWAc+f^TWf.\end{aligned}$$
<h4>2. Zet de gradiënt op nul</h4>
<p>Het minimum ligt waar de gradiënt nul is,</p>
$$\nabla_cE_{\text{reg}}=2(A^TWA+\lambda I)c-2A^TWf=0,$$
<p>dus</p>
$$(A^TWA+\lambda I)\,c=A^TWf. \tag{7.14}$$
<h4>3. Vergelijk met (6.10)</h4>
<p>Het enige verschil is dat \(\lambda\) bij de diagonaal opgeteld wordt. Met \(\Gamma\) wordt het \(A^TWA+\Gamma^T\Gamma\). Alle methodes om het normaalstelsel op te lossen blijven dus bruikbaar. Je kan het ook schrijven als het overgedetermineerde stelsel</p>
$$\begin{bmatrix}DA\\\sqrt\lambda\,I\end{bmatrix}c\approx\begin{bmatrix}Df\\0\end{bmatrix},$$
<p>en dat met een QR-factorisatie oplossen. Een bijkomend voordeel is dat \(A^TWA+\lambda I\) altijd symmetrisch positief definiet is, ook als \(A^TWA\) bijna singulier is.</p>`,
        },
      ],
    },
  ],
});
