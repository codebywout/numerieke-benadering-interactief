/* =====================================================================
   Hoofdstuk 9 · stap 14: Afsplitsen van eigenwaarden (§9.2.2.3)
   ===================================================================== */

lessons.push({
  id: "h9-afsplitsen",
  title: "Afsplitsen van eigenwaarden",
  lead: "Waarom levert het QR-algoritme de eigenwaarden op? Elke stap is impliciet een stap van deelruimte-iteratie met verschuivingen. Daardoor splitst rechtsonder snel een klein blok af.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Waarom komen de eigenwaarden rechtsonder tevoorschijn? Elke stap van het QR-algoritme is, zonder dat je het ziet, een stap van deelruimte-iteratie met de verschuivingen. De laatste kolommen convergeren daardoor naar eigenvectoren. Rechtsonder wordt een element onder de diagonaal dan heel klein. Zet je het op nul, dan valt de matrix uiteen in twee blokken. De eigenwaarden van het kleine blok heb je gevonden, en met het grote blok ga je verder.</p>
<h2>Het verband met deelruimte-iteratie</h2>
<p>De volgende stelling zegt dat de matrix \(Q^{(k)}\) uit de \(k\)-de stap van het QR-algoritme een stap is van de variant van deelruimte-iteratie uit §9.2.2.1.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.2.5",
        tex`<p>Neem Hessenberg-matrices \(A^{(k)},A^{(k-1)}\in\mathbb C^{m\times m}\) en een unitaire matrix \(Q^{(k)}\in\mathbb C^{m\times m}\) die voldoen aan (9.18), waarbij de eerste kolom van \(Q^{(k)}\) gelijk is aan \(p^{(k)}(A^{(k-1)})e_1\). Veronderstel dat alle elementen van \(A^{(k)}\) net onder de diagonaal verschillend zijn van nul. Dan voldoet \(Q^{(k)}=[q_1^{(k)}\ \cdots\ q_m^{(k)}]\) aan</p>
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=p^{(k)}(A^{(k-1)})\,\langle e_1,\dots,e_j\rangle,\qquad j=1,\dots,m,$$
<p>met \(e_i\) de \(i\)-de eenheidsvector in \(\mathbb C^m\).</p>`,
        "relatie met deelruimte-iteratie",
      ),
    );
    add(
      root,
      P(tex`<p><b>Idee van het bewijs.</b> Lees de stap als een Arnoldi-iteratie met de matrix \(A^{(k-1)}\) en startvector \(q_1^{(k)}=p^{(k)}(A^{(k-1)})e_1\). De eerste \(j\) kolommen van \(Q^{(k)}\) spannen dan een Krylov-ruimte op. Omdat \(p^{(k)}(A^{(k-1)})\) commuteert met \(A^{(k-1)}\), is die ruimte het beeld onder \(p^{(k)}(A^{(k-1)})\) van de Krylov-ruimte bij \(e_1\). Door de Hessenberg-vorm is die laatste gewoon \(\langle e_1,\ldots,e_j\rangle\).</p>
<p>Schrijf (9.18) als \(A^{(k-1)}Q^{(k)}=Q^{(k)}A^{(k)}\). Omdat \(A^{(k)}\) een Hessenberg-matrix is, is dat de recursiebetrekking van een Arnoldi-iteratie met de matrix \(A^{(k-1)}\). Dus is voor elke \(j\)</p>
$$\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\mathcal K_j\big(A^{(k-1)},q_1^{(k)}\big).$$
<p>Verder is \(q_1^{(k)}=p^{(k)}(A^{(k-1)})e_1\), en \(A^{(k-1)}\) commuteert met \(p^{(k)}(A^{(k-1)})\). Daardoor is</p>
$$\mathcal K_j\big(A^{(k-1)},p^{(k)}(A^{(k-1)})e_1\big)=p^{(k)}(A^{(k-1)})\,\mathcal K_j\big(A^{(k-1)},e_1\big).$$
<p>Ten slotte is \(\mathcal K_j(A^{(k-1)},e_1)=\langle e_1,\dots,e_j\rangle\), omdat \(A^{(k-1)}\) een Hessenberg-matrix is met elementen verschillend van nul op de posities \((2,1),\dots,(m,m-1)\). Samen geven die drie gelijkheden de stelling.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Alle stappen samen</h2>
<p>Bekijk het effect van de stappen \(1,2,\dots,k\) samen.</p>
$$\begin{aligned}A^{(k)}&={Q^{(k)}}^*A^{(k-1)}Q^{(k)}\\&={Q^{(k)}}^*{Q^{(k-1)}}^*A^{(k-2)}Q^{(k-1)}Q^{(k)}\\&=\dots=\mathcal Q^{(k)*}A^{(0)}\mathcal Q^{(k)}\end{aligned}$$
<p>met \(\mathcal Q^{(k)}=Q^{(1)}\cdots Q^{(k)}=[\mathbf q_1^{(k)}\ \cdots\ \mathbf q_m^{(k)}]\). Met Stelling 9.2.5 is dan voor elke \(j\)</p>
$$\begin{aligned}\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle&=\mathcal Q^{(k-1)}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle\\&=\mathcal Q^{(k-1)}\,p^{(k)}(A^{(k-1)})\,\langle e_1,\dots,e_j\rangle .\end{aligned}$$
<p>Verder is</p>
$$p^{(k)}(A^{(k-1)})=p^{(k)}\big(\mathcal Q^{(k-1)*}A^{(0)}\mathcal Q^{(k-1)}\big)=\mathcal Q^{(k-1)*}\,p^{(k)}(A^{(0)})\,\mathcal Q^{(k-1)} .$$
<p>Vul je dat in en herhaal je hetzelfde argument, dan vind je</p>
$$\begin{aligned}\langle\mathbf q_1^{(k)},\dots,\mathbf q_j^{(k)}\rangle&=p^{(k)}(A^{(0)})\,\langle\mathbf q_1^{(k-1)},\dots,\mathbf q_j^{(k-1)}\rangle\\&=p^{(k)}(A^{(0)})\cdots p^{(2)}(A^{(0)})\,p^{(1)}(A^{(0)})\,\langle e_1,\dots,e_j\rangle .\end{aligned}$$
<p>Vergelijk je dat met (9.16), dan zie je dat het QR-algoritme impliciet deelruimte-iteratie toepast op de volledige ruimte \(\mathbb C^m\). Er is zelfs extra vrijheid, want de verschuivingen en dus de veeltermen \(p^{(k)}\) mogen per iteratie veranderen.</p>
<h2>Waarom eigenwaarden afsplitsen</h2>
<p>Zijn de verschuivingen goede benaderingen van precies \(\ell\) eigenwaarden, dan convergeert \(\langle\mathbf q_1^{(k)},\dots,\mathbf q_{m-\ell}^{(k)}\rangle\) snel naar \(\langle x_1,\dots,x_{m-\ell}\rangle\). Volgens Stelling 9.2.4 kan je dan een blok van \(\ell\) eigenwaarden rechtsonder afsplitsen. Is de convergentie bijna bereikt, dan is \(A^{(k-1)}\) bij benadering blok-bovendriehoeks. De eigenwaarden van het blok met de laatste \(\ell\) rijen en kolommen zijn dan goede benaderingen van eigenwaarden van \(A^{(0)}\). Je gebruikt ze als nieuwe verschuivingen. In de volgende stap worden ze opnieuw bijgewerkt met hetzelfde blok van \(A^{(k)}\), en zo versnelt de convergentie nog. Ook zonder goede schattingen leidt die keuze, met \(\ell=1\) of \(\ell=2\), bijna altijd tot het afsplitsen van eigenwaarden. Zo kom je tot Algoritme 9.</p></div>`,
    );
    root.appendChild(
      ui.algo(
        "Algoritme 9 · Impliciet verschoven QR-algoritme, afsplitsen van eigenwaarden",
        [
          "input Hessenberg-matrix A⁽⁰⁾ ∈ ℂ^{m×m}, ℓ ∈ ℕ met ℓ < m, tolerantie ϵ > 0",
          "for k = 1, 2, … do",
          "    bepaal A⁽ᵏ⁾ = [aᵢⱼ] uit A⁽ᵏ⁻¹⁾ met de procedure van §9.2.2.2",
          "    if |a₂₁| < ϵ‖A‖_F ∨ |a₃₂| < ϵ‖A‖_F ∨ … ∨ |a_{m,m−1}| < ϵ‖A‖_F then",
          "        break",
          "    end if",
          "end for",
        ],
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>De voorwaarde op regel 4 zegt dat je rechtsonder een blok kan afsplitsen. Volgens de analyse verwacht je een blok van \(\ell\times\ell\), maar in de praktijk kan het ook kleiner of groter zijn. Voorbeeld 9.9 toont een kleiner blok. Daarom kijkt het algoritme niet enkel naar \(|a_{m-\ell+1,m-\ell}|\).</p>
<p>Na het afsplitsen bereken je de eigenwaarden van de twee diagonale blokken. Is een blok \(\ell\times\ell\) of kleiner, dan bereken je zijn eigenwaarden rechtstreeks. Anders pas je Algoritme 9 toe op dat kleinere blok. Zo splits je het oorspronkelijke probleem recursief op, tot elk blok hoogstens \(\ell\times\ell\) is.</p>
<h2>Voorbeeld 9.8</h2>
<p>We gaan verder met Voorbeeld 9.7, waar we al één iteratie van Algoritme 9 met \(\ell=1\) deden. Na meer iteraties vind je onder andere</p>
$$A^{(3)}=\begin{bmatrix}4.9861&0.18075&3.9614&6.3183\\0.46709&1.1410&-5.5859&-3.8235\\0&-0.036989&2.8775&0.37978\\0&0&-0.0089351&1.9954\end{bmatrix},$$
$$A^{(6)}=\begin{bmatrix}4.9997&-0.17576&-3.1907&5.8076\\-0.014977&0.86702&5.9211&-4.6191\\0&-0.048244&3.1333&-0.59405\\0&0&1.9477\cdot10^{-19}&2.0000\end{bmatrix}. \tag{9.19}$$
<p>Het element op positie \((4,3)\) neemt in de opeenvolgende iteraties deze waarden aan.</p>
$$\begin{aligned}&3.1876\cdot10^{-1},\ \ 2.7305\cdot10^{-1},\ \ {-8.9351}\cdot10^{-3},\\&3.5613\cdot10^{-5},\ \ {-6.4951}\cdot10^{-10},\ \ 1.9477\cdot10^{-19}\end{aligned}$$
<p>Het aantal juiste nullen verdubbelt ongeveer per stap. Dat wijst op kwadratische convergentie naar nul. In (9.19) is de eigenwaarde 2 dus afgesplitst. Voor de andere eigenwaarden pas je Algoritme 9 toe op het \(3\times3\) blok linksboven in \(A^{(6)}\), dat we \(B^{(0)}\) noemen. Met \(\ell=1\) vind je</p>
$$B^{(1)}=\begin{bmatrix}4.9997&-0.23422&3.2004\\-0.0047067&0.99222&-5.9592\\0&0.0027150&3.0080\end{bmatrix},$$
$$B^{(4)}=\begin{bmatrix}5.0003&-0.22910&3.2142\\0.0047652&0.99973&-5.9543\\0&4.4834\cdot10^{-20}&3.0000\end{bmatrix}. \tag{9.20}$$
<p>Opnieuw is een eigenwaarde afgesplitst, namelijk 3. Pas je Algoritme 9 met \(\ell=1\) ten slotte toe op \(C^{(0)}\), het \(2\times2\) blok linksboven in \(B^{(4)}\), dan krijg je na één stap</p>
$$C^{(1)}=\begin{bmatrix}5.0000&-0.23386\\1.5443\cdot10^{-15}&1.0000\end{bmatrix}.$$
<p>De laatste twee eigenwaarden zijn dus 1 en 5. Het spectrum van de matrix (9.14) is \(\{1,2,3,5\}\).</p>
<h2>Complexe eigenwaarden en \(\ell=2\)</h2>
<p>Altijd \(\ell=1\) kiezen is te beperkend voor een robuust algoritme. Een reële niet-symmetrische matrix kan bijvoorbeeld paren van complex toegevoegde eigenwaarden hebben. Met \(\ell=1\) is de verschuiving dan reëel, en kan je een eigenwaarde van zo'n paar niet snel afsplitsen. Een complexe verschuiving lost dat op, maar dan moeten alle verdere bewerkingen met complexe getallen gebeuren, en buit je de symmetrie van het spectrum ten opzichte van de reële as niet uit. Beter is Algoritme 9 met \(\ell=2\) of hoger. Dan splits je een \(2\times2\) blok af, waarvan de eigenwaarden reëel kunnen zijn of een complex toegevoegd paar.</p>
<h2>Voorbeeld 9.9</h2>
<p>We nemen de matrix hieronder, die al in Hessenberg-vorm staat.</p>
$$A^{(0)}=\begin{bmatrix}-5.4499&1.0553&-1.1841&-0.30171&2.7492\\-41.239&8.9965&-16.655&1.1153&11.521\\0&0.79402&-1.0598&2.6791&4.3793\\0&0&-1.4016&-1.6771&-10.108\\0&0&0&0.71803&5.1902\end{bmatrix}$$
<p>Algoritme 9 met \(\ell=2\) geeft</p>
$$A^{(5)}=\begin{bmatrix}0.051655&-24.177&-1.6917&-38.503&-9.6964\\0.53419&3.9335&1.9082&8.0128&-8.3983\\0&0.12689&-0.30737&4.4849&5.4575\\0&0&-0.33862&-1.6777&2.8893\\0&0&0&4.9304\cdot10^{-31}&4.0000\end{bmatrix}.$$
<p>Er is nog geen \(2\times2\) blok afgesplitst, maar je vindt al wel één eigenwaarde, namelijk 4. Pas Algoritme 9 met \(\ell=2\) nu toe op het \(4\times4\) blok linksboven, \(B^{(0)}\).</p>
$$B^{(1)}=\begin{bmatrix}6.8113&-23.399&-7.0692&38.595\\1.3739&-2.8111&0.94063&3.3709\\0&-1.7226\cdot10^{-4}&0.15488&-4.0257\\0&0&0.57976&-2.1550\end{bmatrix}$$
$$B^{(3)}=\begin{bmatrix}8.1385&-22.717&38.899&-2.2871\\2.0548&-4.1385&5.6530&1.2135\\0&-2.8442\cdot10^{-20}&-1.6932&0.34768\\0&0&-4.2581&-0.30684\end{bmatrix}$$
<p>Nu is onderaan wel een \(2\times2\) blok afgesplitst, met eigenwaarden \(-1\pm i\). De andere eigenwaarden zijn die van het \(2\times2\) blok linksboven, namelijk \(2\pm3i\). De eigenwaarden van \(A\) zijn dus \(\{4,\,-1\pm i,\,2\pm3i\}\).</p>
<p>We rekenden met reële matrices, en de twee verschuivingen zijn eigenwaarden van een reële deelmatrix. Ze zijn dus allebei reëel, of ze vormen een complex toegevoegd paar. De matrix heeft maar één reële eigenwaarde, dus twee reële verschuivingen kunnen nooit twee eigenwaarden tegelijk goed benaderen. Daarom splitst de eerste toepassing van Algoritme 9 maar één eigenwaarde af, ook al is \(\ell=2\).</p>
<p><b>Opmerking 9.4.</b> In Stelling 9.2.5 veronderstelden we dat alle elementen net onder de diagonaal van \(A^{(k)}\) verschillend zijn van nul. Is dat niet zo, dan is \(A^{(k)}\) een blokdriehoeksmatrix, en kan je het eigenwaardenprobleem meteen opsplitsen in dat van de diagonale blokken (Opmerking 9.4).</p>
<h2>Rekenkost en eigenvectoren</h2>
<p>Eén iteratie van Algoritme 9, zoals in §9.2.2.2, kost ongeveer \(6(\ell+1)m^2\) bewerkingen. De reductie tot een Hessenberg-matrix, regels 1 tot 13 van Algoritme 8, kost ongeveer \(\tfrac{10}3m^3\) bewerkingen. Bovendien zijn er meestal maar weinig iteraties nodig om eigenwaarden af te splitsen, en daarna werk je met steeds kleinere matrices. In de praktijk gedraagt het impliciet verschoven QR-algoritme, inclusief de reductie tot Hessenberg-vorm, zich als een directe methode met een rekenkost van \(\mathcal O(m^3)\) bewerkingen, ook al heeft het een iteratief deel.</p>
<p>Over eigenvectoren hadden we het nog niet. Is de matrix herleid tot een (blok-)bovendriehoeksmatrix, dan kan je de eigenvectoren efficiënt berekenen, want de matrix met de bijhorende eigenvectoren is ook (blok-)bovendriehoeks. Om de eigenvectoren in de oorspronkelijke basis te vinden, pas je alle orthogonale transformaties in omgekeerde volgorde toe op die eigenvectoren. Dan volstaat het niet om Algoritme 9 na het afsplitsen enkel op een deelmatrix toe te passen. De transformatie van de deelmatrix moet je dan uitvoeren als een transformatie van de volledige matrix, en die raakt ook de blokken naast de diagonaal.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom splitst Algoritme 9 met \\(\\ell=2\\) in Voorbeeld 9.9 eerst maar één eigenwaarde af?",
      opts: [
        "Omdat de tolerantie te groot is",
        "Omdat de matrix maar één reële eigenwaarde heeft, zodat twee reële verschuivingen nooit twee eigenwaarden tegelijk goed benaderen",
        "Omdat \\(\\ell=2\\) enkel werkt voor symmetrische matrices",
      ],
      correct: 1,
      why: "De twee verschuivingen zijn reëel of een complex toegevoegd paar. De andere eigenwaarden komen in complexe paren, dus een reëel paar verschuivingen benadert er hoogstens één goed.",
    });
  },
});
