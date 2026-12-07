/* =====================================================================
   Hoofdstuk 4 · stap 3: Drietermsrecursie en nulpunten (§4.2.2–4.2.3)
   ===================================================================== */
lessons.push({
  id: 'h4-recursie', title: 'Drietermsrecursie en nulpunten',
  lead: 'Moet je voor elke orthogonale veelterm opnieuw tegen alle vorige projecteren? Nee. Elke nieuwe veelterm volgt uit de twee vorige. En de nulpunten zijn de eigenwaarden van een kleine tridiagonale matrix.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Gram-Schmidt projecteert elke nieuwe veelterm op alle vorige. Bij veeltermen is dat verspilling. Vermenigvuldig je \(\varphi_{k-1}\) met \(x\), dan krijg je een veelterm van graad \(k\). Die staat al loodrecht op bijna alle vorige orthogonale veeltermen. Enkel de projecties op \(\varphi_{k-1}\) en \(\varphi_{k-2}\) moet je nog aftrekken. Zo volgt elke nieuwe veelterm uit de twee vorige, met twee getallen \(\alpha_k\) en \(\beta_k\).</p>
<p>Die recursie zegt ook iets over de nulpunten. Een orthogonale veelterm van graad \(k\) heeft \(k\) verschillende nulpunten, allemaal binnen het interval. En je vindt ze als eigenwaarden van een tridiagonale matrix met de \(\alpha_k\) en \(\beta_k\) erin.</p>
<h2>Een fundamentele recursiebetrekking</h2>
<p>Je kan de rij orthogonale veeltermen van opeenvolgende graad opstellen met de orthogonalisatieprocedures die je al kent. Je vertrekt van de niet-orthogonale veeltermen \(x^k\) en past klassiek Gram-Schmidt (Algoritme 5) of gewijzigd Gram-Schmidt toe. Beide kosten ongeveer evenveel werk. Het aantal scalaire producten is van orde \(O(n^2)\), met \(n\) het aantal veeltermen.</p>
<p>Orthogonale veeltermen van opeenvolgende graad voldoen echter aan een zeer eenvoudige recursiebetrekking. Daarmee stel je de orthogonale basis veel efficiënter op, met een rekenwerk van orde \(O(n)\) scalaire producten.</p></div>`);
    add(root, B('stelling', ' 4.2.3', tex`<p>De orthogonale veeltermen voldoen aan een drietermsrecursiebetrekking</p>
$$\begin{aligned}\varphi_0(x)&=\lambda_0,\\\varphi_1(x)&=\lambda_1\Bigl(x-\frac{(x,1)}{(1,1)}\Bigr)\varphi_0(x),\\\varphi_k(x)&=\lambda_k\bigl((x-\alpha_k)\varphi_{k-1}(x)\\&\qquad\quad-\beta_k\varphi_{k-2}(x)\bigr),\quad k\ge2,\end{aligned} \tag{4.10}$$
<p>met</p>
$$\alpha_k=\frac{(x\varphi_{k-1},\varphi_{k-1})}{(\varphi_{k-1},\varphi_{k-1})},\qquad\beta_k=\frac{(x\varphi_{k-1},\varphi_{k-2})}{(\varphi_{k-2},\varphi_{k-2})}, \tag{4.11}$$
<p>en \(\lambda_k\) volgend uit de gekozen normalisatievoorwaarde.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Schrijf \(x\varphi_{k-1}\) in de orthogonale basis. Omdat \((x\varphi_{k-1},\varphi_l)=(\varphi_{k-1},x\varphi_l)\) en \(x\varphi_l\) graad \(l+1\) heeft, zijn bijna alle coëfficiënten nul. Er blijven er drie over.</p>
<p>Je krijgt \(\varphi_0(x)\) en \(\varphi_1(x)\) door \(1\) en \(x\) met Gram-Schmidt te orthogonaliseren. De waarden van \(\lambda_0\) en \(\lambda_1\) volgen uit de normalisatie. Neem nu \(k\ge2\). De veelterm \(x\varphi_{k-1}(x)\) heeft graad \(k\). Volgens Stelling 4.2.1 is het een lineaire combinatie van \(\varphi_0(x),\dots,\varphi_k(x)\). Formule (4.7) geeft de coëfficiënten.</p>
$$x\varphi_{k-1}(x)=b_0\varphi_0(x)+b_1\varphi_1(x)+\dots+b_k\varphi_k(x), \tag{4.12}$$
$$b_l=\frac{(x\varphi_{k-1},\varphi_l)}{(\varphi_l,\varphi_l)}=\frac{(\varphi_{k-1},x\varphi_l)}{(\varphi_l,\varphi_l)}\quad\text{voor }l\le k.$$
<p>De tweede vorm volgt uit (4.2), want \(\int w\,(x\varphi_{k-1})\,\varphi_l\,\mathrm dx=\int w\,\varphi_{k-1}\,(x\varphi_l)\,\mathrm dx\). De veelterm \(x\varphi_l(x)\) heeft graad \(l+1\). Volgens Stelling 4.2.2 is \(b_l=0\) als \(k-1\gt l+1\), dus als \(l\lt k-2\). In (4.12) blijven slechts drie termen over.</p>
$$x\varphi_{k-1}(x)=b_{k-2}\varphi_{k-2}(x)+b_{k-1}\varphi_{k-1}(x)+b_k\varphi_k(x). \tag{4.13}$$
<p>De coëfficiënt \(b_k\) is niet nul, want \(x^k\) komt in het linkerlid voor en rechts enkel in \(\varphi_k\). Herschrijf (4.13) als</p>
$$\varphi_k(x)=\frac1{b_k}\bigl((x-b_{k-1})\varphi_{k-1}(x)-b_{k-2}\varphi_{k-2}(x)\bigr). \tag{4.14}$$
<p>Vergelijk met (4.10). Dan is \(\lambda_k=1/b_k\), \(\alpha_k=b_{k-1}\) en \(\beta_k=b_{k-2}\), en dat zijn precies de formules (4.11).</p>`));
    add(root, tex`<div class="prose"><p>Drie opmerkingen.</p>
<ul><li>Formule (4.10) drukt \(\varphi_k(x)\) uit als een combinatie van de twee vorige veeltermen \(\varphi_{k-1}(x)\) en \(\varphi_{k-2}(x)\). Daarom spreekt men van een <b>drietermsrecursie</b> of een recursie van tweede orde. Die twee veeltermen komen lineair voor, dus de recursie heet <b>lineair</b>.</li>
<li>De formules gelden voor elk scalair product op een reële vectorruimte. Met het continue scalair product voor een gewicht \(w(x)\) op \([a,b]\) zijn de coëfficiënten voluit
$$\begin{aligned}\alpha_k&=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)^2\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-1}(x)^2\,\mathrm dx},\\[4pt]\beta_k&=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)\,\varphi_{k-2}(x)\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-2}(x)^2\,\mathrm dx}.\end{aligned} \tag{4.15}$$</li>
<li>Om te starten bepaal je \(\lambda_0\) uit de normalisatie van de veelterm van graad nul, en \(\varphi_1(x)\) met Gram-Schmidt. Je kan ook starten met de formele veelterm \(\varphi_{-1}(x)\equiv0\) en \(\varphi_0(x)\equiv\lambda_0\), en de recursie gebruiken vanaf \(k=1\). Dat geeft dezelfde rij.</li></ul>
<p>Per nieuwe veelterm heb je dus een vast aantal scalaire producten nodig, voor \(\alpha_k\), \(\beta_k\) en de norm. In totaal is dat \(O(n)\). Bij monische veeltermen kan je \(\beta_k\) nog eenvoudiger schrijven. Dan is \(x\varphi_{k-2}=\varphi_{k-1}+(\text{lagere graad})\), dus \((x\varphi_{k-1},\varphi_{k-2})=(\varphi_{k-1},x\varphi_{k-2})=(\varphi_{k-1},\varphi_{k-1})\). Daaruit volgt</p>
$$\beta_k=\frac{\|\varphi_{k-1}\|^2}{\|\varphi_{k-2}\|^2}\gt0.$$
<p>Wat doet de term met \(\beta_k\)? Laat je hem weg op \([-1,1]\) met \(w\equiv1\), dan krijg je \(xP_1=x^2\), en \((x^2,1)=\tfrac23\ne0\). De term \(\beta_kP_{k-2}\) zorgt dus voor de orthogonaliteit op \(P_{k-2}\), de term met \(\alpha_k\) voor die op \(P_{k-1}\).</p>

<h2>Voorbeeld 4.2, Legendre tot graad 5</h2>
<p>Neem opnieuw \(w(x)\equiv1\) op \([-1,1]\). In plaats van \(\varphi_k\) gebruiken we de klassieke notatie \(P_k\) voor deze veeltermen. Als normalisatie eisen we dat ze monisch zijn. De recursie is</p>
$$P_k(x)=\lambda_k\bigl((x-\alpha_k)P_{k-1}(x)-\beta_kP_{k-2}(x)\bigr),$$
<p>met \(\alpha_k\) en \(\beta_k\) zoals in (4.15). Het gewicht is even en het interval ligt symmetrisch rond 0. De teller van \(\alpha_k\) is dus de integraal van een oneven functie, en \(\alpha_k=0\).</p>
<p>Start met \(P_0(x)=1\) en \(P_1(x)=x\). Dan is \(P_2(x)=\lambda_2\bigl((x-\alpha_2)P_1(x)-\beta_2\bigr)\), met \(\alpha_2=0\) en</p>
$$\beta_2=\frac{\int_{-1}^1x^2\,\mathrm dx}{\int_{-1}^11\,\mathrm dx}=\frac{2/3}2=\frac13.$$
<p>Monisch geeft \(\lambda_2=1\), dus \(P_2(x)=x^2-\tfrac13\). Daarna is \(P_3(x)=\lambda_3\bigl((x-\alpha_3)P_2(x)-\beta_3P_1(x)\bigr)\), met \(\alpha_3=0\) en</p>
$$\beta_3=\frac{\int_{-1}^1x\bigl(x^2-\tfrac13\bigr)x\,\mathrm dx}{\int_{-1}^1x^2\,\mathrm dx}=\frac{8/45}{2/3}=\frac4{15}.$$
<p>De teller is \(\tfrac25-\tfrac13\cdot\tfrac23=\tfrac8{45}\). Dus \(P_3(x)=\lambda_3\bigl(xP_2(x)-\tfrac4{15}x\bigr)=\lambda_3\bigl(x^3-\tfrac35x\bigr)\), en de normalisatie geeft \(\lambda_3=1\).</p>
$$P_3(x)=x^3-\tfrac35x.$$
<p>Op dezelfde manier vind je voor graad vier</p>
$$\begin{aligned}&\alpha_4=0,\quad\beta_4=\frac9{35},\quad\lambda_4=1,\\&P_4(x)=x^4-\frac67x^2+\frac3{35}.\end{aligned} \tag{4.16}$$
<p>Reken dat na met de formule voor monische veeltermen. Dan is \(\beta_4=\|P_3\|^2/\|P_2\|^2=\frac{8/175}{8/45}=\frac9{35}\), en \(xP_3-\tfrac9{35}P_2=x^4-\tfrac35x^2-\tfrac9{35}x^2+\tfrac3{35}\). Voor graad vijf is</p>
$$\begin{aligned}&\alpha_5=0,\quad\beta_5=\frac{16}{63},\quad\lambda_5=1,\\&P_5(x)=x^5-\frac{10}9x^3+\frac5{21}x.\end{aligned} \tag{4.17}$$
<p>Controleer de coëfficiënten van \(xP_4-\tfrac{16}{63}P_3\). Voor \(x^3\) is dat \(-\tfrac67-\tfrac{16}{63}=-\tfrac{70}{63}=-\tfrac{10}9\). Voor \(x\) is dat \(\tfrac3{35}+\tfrac{16}{63}\cdot\tfrac35=\tfrac{27+48}{315}=\tfrac5{21}\).</p>
<p>Op evenredigheidsfactoren na zijn dit de veeltermen die je met Gram-Schmidt vond in Voorbeeld 3.2. Het zijn ook, op evenredigheidsfactoren na, de <b>Legendre-veeltermen</b>.</p>

<h2>De nulpunten van orthogonale veeltermen</h2></div>`);
    add(root, B('stelling', ' 4.2.4', tex`<p>De veelterm \(\varphi_k(x)\) uit een stel veeltermen dat orthogonaal is over een interval \([a,b]\), heeft \(k\) enkelvoudige reële nulpunten, gelegen in het open interval \((a,b)\).</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Wisselt \(\varphi_k\) minder dan \(k\) keer van teken, dan maak je met die tekenwissels een veelterm van lagere graad met hetzelfde tekenverloop. Het product van beide heeft dan een vast teken, dus hun scalair product is niet nul. Dat botst met Stelling 4.2.2.</p>
<p>Voor \(k=0\) is de stelling triviaal. Neem \(k\gt0\). Een veelterm van graad \(k\) heeft hoogstens \(k\) reële nulpunten. Hij kan dus hoogstens \(k\) keer van teken veranderen in \((a,b)\), en enkel als alle nulpunten reëel en enkelvoudig zijn. Het volstaat dus te bewijzen dat \(\varphi_k(x)\) \(k\) keer van teken verandert in \((a,b)\).</p>
<p>Stel dat \(\varphi_k(x)\) maar \(m\) keer van teken verandert, met \(m\lt k\), in de punten \(x_1,x_2,\dots,x_m\). Bekijk de veelterm</p>
$$\psi(x)=\varphi_k(x)(x-x_1)(x-x_2)\cdots(x-x_m).$$
<p>Telkens \(\varphi_k(x)\) van teken wisselt, bijvoorbeeld in \(x_i\), wisselt ook de factor \((x-x_i)\) van teken. Die twee wissels heffen elkaar op. De functie \(\psi(x)\) verandert dus nergens van teken in \((a,b)\). Door de continuïteit is ze overal positief of overal negatief, op de nulpunten na. De integraal</p>
$$\int_a^bw(x)\,\varphi_k(x)\,(x-x_1)\cdots(x-x_m)\,\mathrm dx$$
<p>is dus niet nul. Maar \((x-x_1)\cdots(x-x_m)\) is een veelterm van graad \(m\lt k\), en dus orthogonaal op \(\varphi_k(x)\). De integraal moet dus wel nul zijn. De aanname \(m\lt k\) is fout.</p>`));
    add(root, tex`<div class="prose"><p>Twee opmerkingen volgen.</p>
<ul><li>Orthogonale veeltermen hebben een sterk oscillerend verloop in \([a,b]\). Daarbuiten stijgen of dalen ze monotoon.</li>
<li>De randpunten van \([a,b]\) zijn nooit nulpunten. De normalisatie \(\varphi_k(a)=1\) of \(\varphi_k(b)=1\) is dus zinvol. Door de veelterm te schalen kan je er altijd aan voldoen.</li></ul>
<p>Een voorbeeld is \(P_3(x)=x\bigl(x^2-\tfrac35\bigr)\). De nulpunten zijn \(0\) en \(\pm\sqrt{3/5}\approx\pm0.7746\), allemaal in \((-1,1)\). En \(P_3(1)=\tfrac25\ne0\).</p>
<p>In veel numerieke toepassingen moet je de nulpunten van een orthogonale veelterm nauwkeurig kennen. Denk aan het oplossen van partiële differentiaalvergelijkingen met de Gauss-collocatiemethode, aan het berekenen van integralen met Gauss-kwadratuurformules, en aan optimale interpolatiemethoden. De orthogonale veelterm ligt volledig vast door de waarden van \(\alpha_k\), \(\beta_k\) en \(\lambda_k\). Dus ook de nulpunten liggen daarmee vast. Om ze te berekenen gebruik je de volgende eigenschap.</p></div>`);
    add(root, B('stelling', ' 4.2.5', tex`<p>De nulpunten van de veelterm \(\varphi_n(x)\) zijn de eigenwaarden van de \(n\times n\) tridiagonale matrix \(\operatorname{tridiag}(\nu_{k-1};\alpha_k;\mu_k)\), met \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\). Hier volgen \(\alpha_k\), \(\beta_k\) en \(\lambda_k\) uit (4.11) en de normalisatievoorwaarde.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> De recursie zegt dat vermenigvuldigen met \(x\) op de vector \((\varphi_0,\dots,\varphi_{n-1})\) werkt als een tridiagonale matrix. Op één term met \(\varphi_n\) na. In een nulpunt van \(\varphi_n\) valt die term weg, en dan heb je een eigenvector.</p>
<p>Herschrijf de fundamentele recursie als</p>
$$\beta_k\varphi_{k-2}(x)+\alpha_k\varphi_{k-1}(x)+\frac1{\lambda_k}\varphi_k(x)=x\varphi_{k-1}(x).$$
<p>Met \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\) wordt dat</p>
$$\nu_{k-1}\varphi_{k-2}(x)+\alpha_k\varphi_{k-1}(x)+\mu_k\varphi_k(x)=x\varphi_{k-1}(x). \tag{4.18}$$
<p>Neem de matrix en de vector</p>
$$A=\begin{bmatrix}\alpha_1&\mu_1\\\nu_1&\alpha_2&\mu_2\\&\ddots&\ddots&\ddots\\&&\nu_{n-1}&\alpha_n\end{bmatrix},\qquad\Phi(x)=\begin{bmatrix}\varphi_0(x)\\\varphi_1(x)\\\vdots\\\varphi_{n-1}(x)\end{bmatrix}. \tag{4.19}$$
<p>Rij \(k\) van \(A\Phi(x)\) is \(\nu_{k-1}\varphi_{k-2}+\alpha_k\varphi_{k-1}+\mu_k\varphi_k\), met \(\varphi_{-1}=0\). Volgens (4.18) is dat \(x\varphi_{k-1}\). In de laatste rij ontbreekt de term \(\mu_n\varphi_n(x)\), want \(\varphi_n\) zit niet in \(\Phi\). Dus</p>
$$A\Phi(x)=x\Phi(x)-\mu_n\Psi(x), \tag{4.20}$$
<p>met \(\Psi(x)\) een vector die overal nul is, behalve in de laatste component, die gelijk is aan \(\varphi_n(x)\). Evalueer dit in een nulpunt \(x_k\) van \(\varphi_n(x)\). Dan is \(\Psi(x_k)=0\) en</p>
$$A\Phi(x_k)=x_k\Phi(x_k). \tag{4.21}$$
<p>De vector \(\Phi(x_k)\) is niet nul, want de eerste component is \(\varphi_0=\lambda_0\ne0\). Dus is \(x_k\) een eigenwaarde van \(A\), met eigenvector \(\Phi(x_k)\). Dat geldt voor alle nulpunten \(x_1,\dots,x_n\) van \(\varphi_n(x)\), en volgens Stelling 4.2.4 zijn die verschillend. Een \(n\times n\)-matrix heeft hoogstens \(n\) verschillende eigenwaarden. Alle eigenwaarden zijn dus nulpunten, en omgekeerd.</p>`));
    add(root, tex`<div class="prose"><p>Voor monische veeltermen is \(\mu_k=1\) en \(\nu_k=\beta_{k+1}\gt0\). Met een diagonale gelijkvormigheidstransformatie maak je \(A\) dan symmetrisch, met \(\alpha_k\) op de diagonaal en \(\sqrt{\beta_{k+1}}\) ernaast. Dat is de Jacobi-matrix. Voor een symmetrische matrix bestaan zeer nauwkeurige eigenwaardealgoritmen (hoofdstuk 9).</p>
<p>Een klein voorbeeld. Voor \(n=2\) op \([-1,1]\) is \(A=\begin{bmatrix}0&1\\1/3&0\end{bmatrix}\). De karakteristieke vergelijking \(\lambda^2-\tfrac13=0\) geeft \(\pm1/\sqrt3\), de nulpunten van \(x^2-\tfrac13\). Voor \(n=3\) is \(\det(A-\lambda I)=-\lambda\bigl(\lambda^2-\tfrac13-\tfrac4{15}\bigr)=-\lambda\bigl(\lambda^2-\tfrac35\bigr)\), met de nulpunten van \(P_3\).</p>
<h2>Voorbeeld 4.3, de nulpunten van \(P_5\)</h2>
<p>We berekenen de nulpunten van de veelterm van graad 5 uit Voorbeeld 4.2. De parameters staan in de tabel.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Parameters van de recursie voor Legendre"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(\lambda_k\)</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\alpha_k\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\beta_k\)</td><td>0</td><td>1/3</td><td>4/15</td><td>9/35</td><td>16/63</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>De matrix \(A\) uit Stelling 4.2.5 is</p>
$$A=\begin{bmatrix}0&1&0&0&0\\1/3&0&1&0&0\\0&4/15&0&1&0\\0&0&9/35&0&1\\0&0&0&16/63&0\end{bmatrix}.$$
<p>Haar eigenwaarden zijn</p>
$$\pm0.90617984593866,\qquad\pm0.53846931010568,\qquad0.$$
<p>Dat zijn de nulpunten van \(P_5\). Je kan dat met de hand nagaan. Schrijf \(P_5=x\bigl(x^4-\tfrac{10}9x^2+\tfrac5{21}\bigr)\) en stel \(u=x^2\). Dan is \(u=\tfrac59\pm\sqrt{\tfrac{25}{81}-\tfrac5{21}}\approx0.5556\pm0.2655\). Dat geeft \(x=\pm\sqrt{0.8211}\approx\pm0.9062\) en \(x=\pm\sqrt{0.2901}\approx\pm0.5385\).</p>
<p>Figuur 4.1 van de cursus toont de veelterm met zijn nulpunten. De nulpunten liggen dichter opeen naar de randen toe. In de rechterrand is \(P_5(1)=8/63\ne0\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, recursiecoëfficiënten en nulpunten voor elk gewicht</h2>
<p><b>De vraag.</b> Bij een symmetrisch gewicht op een symmetrisch interval zijn alle \(\alpha_k\) nul. Zoek het gewicht op \([-1,1]\) waarbij dat niet zo is. Waar liggen de nulpunten van \(\varphi_n\) dan?</p>
<p><b>Wat je ziet.</b> De monische \(\varphi_n\) (blauw, geschaald), uitgerekend met de recursie (4.10) en (4.11) en numerieke integratie. De rode stippen zijn de eigenwaarden van de gesymmetriseerde Jacobi-matrix. De tabel geeft de \(\alpha_k\) en \(\beta_k\).</p>
<p><b>Probeer dit.</b> Wissel van gewicht en kijk naar de rij \(\alpha_k\) en naar de stippen. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let key = 'leg', n = 5;
      const quads = {};
      const draw = () => {
        const q = quads[key] || (quads[key] = makeQuad(key)), st = stieltjes(q, 10);
        const J = LA.zeros(n, n);
        for (let k = 0; k < n; k++) { J[k][k] = st.alpha[k + 1]; if (k + 1 < n) J[k][k + 1] = J[k + 1][k] = Math.sqrt(st.beta[k + 2]); }
        const z = LA.eigSym(J).slice().sort((u, v) => u - v);
        const xs = linspace(q.a, q.b, 301), ys = xs.map(x => evalOrtho(st, n, x)[n]), M = Math.max(...ys.map(Math.abs));
        const sym = q.a === -q.b, aNul = st.alpha.slice(1, n + 1).every(v => Math.abs(v) < 5e-10), ok = sym && !aNul;
        const mean = z.reduce((s, v) => s + v, 0) / z.length;
        let tbl = '<div class="scroll-x"><table class="data" aria-label="recursiecoëfficiënten"><tr><th>k</th>';
        for (let k = 1; k <= n; k++) tbl += `<th>${k}</th>`;
        tbl += '</tr><tr><td>αₖ</td>' + st.alpha.slice(1, n + 1).map(v => `<td>${nl(Math.abs(v) < 5e-12 ? 0 : v, 4)}</td>`).join('') + '</tr><tr><td>βₖ</td>' + st.beta.slice(1, n + 1).map(v => `<td>${nl(v, 4)}</td>`).join('') + '</tr></table></div>';
        out.innerHTML = ui.plot({ x: [q.a, q.b], y: [-1.1, 1.1], xlabel: 'x', height: 210, aria: 'orthogonale veelterm en haar nulpunten',
          series: [{ pts: xs.map((x, i) => [x, ys[i] / M]), color: 'var(--accent)', width: 2, label: `φ${'₀₁₂₃₄₅₆₇₈₉'[n]}(x), geschaald` },
            { pts: z.map(x => [x, 0]), color: 'var(--hot)', marker: true, r: 4, noLine: true, label: 'eigenwaarden van J' }] })
          + tbl + DEMO.note(ok
            ? `Gevonden. Met w(x) = (1 + x)² zijn de αₖ niet nul. De nulpunten schuiven naar rechts, hun gemiddelde is ${nl(mean, 3)}.`
            : !sym ? `Op [0, 1] zijn de αₖ niet nul, maar dat interval is niet symmetrisch rond 0. Zoek een gewicht op [−1, 1].`
            : `Met dit gewicht zijn alle αₖ nul. De nulpunten liggen symmetrisch rond 0, de buitenste op ±${nl(z[z.length - 1], 3)}.`, ok);
      };
      const sel = ui.select(c, 'gewicht', Object.keys(WEIGHTS).map(k => ({ v: k, t: WEIGHTS[k].s })), v => { key = v; draw(); }, 'leg');
      ui.slider(c, { label: 'n', min: 1, max: 9, step: 1, value: 5, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(sel, 'rechts'));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Het gewicht \((1+x)^2\) is niet symmetrisch. Het weegt de rechterkant zwaarder, en daar komen de nulpunten dichter op elkaar te liggen. De \(\alpha_k\) zijn dan niet nul. Bij een symmetrisch gewicht is \(x\varphi_{k-1}^2\) oneven, dus \(\alpha_k=0\) en liggen de nulpunten symmetrisch. Vergelijk ook Legendre met Chebyshev. Bij Chebyshev is \(\beta_2=\tfrac12\) en daarna \(\beta_k=\tfrac14\), en liggen de buitenste nulpunten dichter bij de randen. De eigenwaarden van de Jacobi-matrix vallen telkens precies op de nulpunten van \(\varphi_n\).</p></div>`);
    ui.quiz(root, { q: 'Hoeveel nieuwe scalaire producten kost φₖ met de drietermsrecursie?',
      opts: ['Eén', 'Twee (voor αₖ en βₖ), plus de norm', 'k, één per vorige veelterm'], correct: 1,
      why: 'Je hebt αₖ en βₖ uit (4.11) nodig, en de norm (φₖ₋₁, φₖ₋₁). Dat is een vast aantal per stap, dus O(n) in totaal. Gram-Schmidt heeft er k nodig, dus O(n²) in totaal.' });
  },
});
