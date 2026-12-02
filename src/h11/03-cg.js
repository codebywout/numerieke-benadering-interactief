/* =====================================================================
   Hoofdstuk 11 · stap 3: Toegevoegde gradiënten, principe en algoritme (§11.3.1, §11.3.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg",
  title: "Toegevoegde gradiënten",
  lead: "Kan steilste afdaling sneller met bijna geen extra werk? Ja. Neem in de nieuwe zoekrichting een stukje van de vorige richting mee. Dat is het algoritme van de toegevoegde gradiënten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In de vorige les zigzagde steilste afdaling door een smal dal. Elke nieuwe richting stond loodrecht op de vorige. Daardoor deed elke stap een deel van het werk van de vorige stap weer teniet.</p>
<p>Het algoritme van de <b>toegevoegde gradiënten</b> verandert maar één ding. De nieuwe zoekrichting is niet gewoon \(-\nabla f\). Ze is een combinatie van \(-\nabla f\) en de vorige zoekrichting. Het algoritme onthoudt dus waar het vandaan kwam. De factor waarmee de vorige richting meetelt, is zo gekozen dat de richtingen elkaar niet meer in de weg zitten. Voor een kwadratische functie in twee veranderlijken ben je dan na twee stappen exact in het minimum.</p>
<p>Het algoritme is zeer eenvoudig te implementeren. Toch kan de winst in snelheid spectaculair zijn. In deze les zie je het algoritme. In de volgende les zie je waarom het zo goed werkt.</p>

<h2>Principe en basisiteratie</h2>
<p>Het algoritme vertrekt van steilste afdaling met een exacte lijnzoekmethode. Alleen de zoekrichting \(p^{(k)}\) in lijn 6 verandert. Ze is een lineaire combinatie van de richting van steilste afdaling \(-\nabla f(x^{(k)})\) en de vorige zoekrichting \(p^{(k-1)}\). Door de exacte lijnzoek staat die vorige richting loodrecht op \(\nabla f(x^{(k)})\). De factor \(\beta^{(k)}\) is gekozen om sneller te convergeren.</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 10 · toegevoegde gradiënten (basis), vereist x⁽⁰⁾", [
        "p⁽⁰⁾ = −∇f(x⁽⁰⁾)",
        "for k = 1, 2, … do",
        "    α⁽ᵏ⁾ = argmin_α f(x⁽ᵏ⁻¹⁾ + α p⁽ᵏ⁻¹⁾)",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = ‖∇f(x⁽ᵏ⁾)‖² / ‖∇f(x⁽ᵏ⁻¹⁾)‖²",
        "    p⁽ᵏ⁾ = −∇f(x⁽ᵏ⁾) + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><h2>Toepassing op stelsels</h2>
<p>De methode wordt vaak gebruikt om stelsels op te lossen van de vorm</p>
$$Ax=b, \tag{11.3}$$
<p>met \(A\in\mathbb R^{m\times m}\) en \(b\in\mathbb R^m\). Daarbij is \(m\) zeer groot en is \(A\) symmetrisch positief definiet. Dat noteren we als \(A\gt0\). Onder die voorwaarde is de oplossing \(x=x^*\) het minimum van de kwadratische functie</p>
$$f(x):=\tfrac12x^TAx-x^Tb. \tag{11.4}$$
<p>Dat volgt uit Stelling 11.1.2, want</p>
$$\nabla f(x)=Ax-b,\qquad \nabla^2f(x)=A .$$
<p>De gradiënt is nul precies als \(Ax=b\), en de Hessiaan \(A\) is positief definiet. Een stelsel oplossen en een kwadratische functie minimaliseren is hier dus hetzelfde probleem.</p>
<p>We vullen nu de stappen van Algoritme 10 in voor (11.4). Daarbij noemen we</p>
$$r^{(k)}=b-Ax^{(k)}$$
<p>het <b>residu</b> in stap \(k\). Merk op dat \(\nabla f(x^{(k)})=-r^{(k)}\).</p>
<p><b>Lijn 3.</b> Het minimum op de lijn \(x^{(k-1)}+\alpha p^{(k-1)}\) ligt waar de richtingsafgeleide in de richting \(p^{(k-1)}\) nul is.</p>
$$p^{(k-1)T}\,\nabla f\big(x^{(k-1)}+\alpha^{(k)}p^{(k-1)}\big)=0$$
<p>Met \(\nabla f(x)=Ax-b\) wordt dat \(p^{(k-1)T}\big(A(x^{(k-1)}+\alpha^{(k)}p^{(k-1)})-b\big)=0\). Daaruit volgt</p>
$$\alpha^{(k)}=\frac{p^{(k-1)T}r^{(k-1)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.5}$$
<p><b>Lijn 4.</b> Naast \(x\) werk je ook het residu bij.</p>
$$x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k-1)},\qquad r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}$$
<p>Het product \(Ap^{(k-1)}\) heb je al nodig voor \(\alpha^{(k)}\). Je gebruikt het dus twee keer.</p>
<p><b>Lijn 5.</b> Omdat \(\nabla f(x^{(k)})=-r^{(k)}\), wordt de factor</p>
$$\beta^{(k)}=\frac{r^{(k)T}r^{(k)}}{r^{(k-1)T}r^{(k-1)}} .$$
<p>Kies je ten slotte \(x^{(0)}=0\) als startwaarde, dan is \(r^{(0)}=b\). Zo kom je tot Algoritme 11.</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 11 · toegevoegde gradiënten voor stelsels (basis)", [
        "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
        "for k = 1, 2, … do",
        "  α⁽ᵏ⁾ = p⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
        "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    /* figuur: CG en steilste afdaling op A = diag(2,1), b = (2,1), vanuit 0 */
    const sd = sdExact([2, 1], [-1, -1], 8).map((z) => [z[0] + 1, z[1] + 1]);
    const cgPath = [
      [0, 0],
      [10 / 9, 5 / 9],
      [1, 1],
    ];
    add(
      root,
      tex`<div class="prose"><h2>Een klein voorbeeld</h2>
<p>Neem \(A=\operatorname{diag}(2,1)\) en \(b=(2,1)^T\). De oplossing is \(x^*=(1,1)^T\). Start met \(x^{(0)}=0\).</p>
<p><b>Stap 1.</b> Er is \(r^{(0)}=p^{(0)}=(2,1)^T\). Dan is \(p^{(0)T}r^{(0)}=5\) en \(p^{(0)T}Ap^{(0)}=2\cdot4+1\cdot1=9\), dus \(\alpha^{(1)}=\tfrac59\). Dat geeft</p>
$$x^{(1)}=\tfrac59(2,1)=\left(\tfrac{10}9,\tfrac59\right),\qquad r^{(1)}=b-Ax^{(1)}=\left(-\tfrac29,\tfrac49\right).$$
<p><b>Nieuwe richting.</b> Er is \(r^{(1)T}r^{(1)}=\tfrac{4+16}{81}=\tfrac{20}{81}\), dus \(\beta^{(1)}=\tfrac{20/81}{5}=\tfrac4{81}\). De nieuwe zoekrichting is</p>
$$p^{(1)}=r^{(1)}+\tfrac4{81}p^{(0)}=\left(-\tfrac{18}{81}+\tfrac8{81},\ \tfrac{36}{81}+\tfrac4{81}\right)=\left(-\tfrac{10}{81},\tfrac{40}{81}\right).$$
<p><b>Stap 2.</b> Er is \(p^{(1)T}Ap^{(1)}=\tfrac{2\cdot100+1600}{6561}=\tfrac{1800}{6561}\) en \(p^{(1)T}r^{(1)}=\tfrac{20+160}{729}=\tfrac{180}{729}\). Dat geeft \(\alpha^{(2)}=\tfrac{180}{729}\cdot\tfrac{6561}{1800}=\tfrac9{10}\), en</p>
$$x^{(2)}=\left(\tfrac{10}9,\tfrac59\right)+\tfrac9{10}\left(-\tfrac{10}{81},\tfrac{40}{81}\right)=\left(\tfrac{10}9-\tfrac19,\ \tfrac59+\tfrac49\right)=(1,1).$$
<p>Na twee stappen is de oplossing exact. Steilste afdaling neemt in de tweede stap gewoon \(p=r^{(1)}\). Met \(\alpha=\tfrac{r^{(1)T}r^{(1)}}{r^{(1)T}Ar^{(1)}}=\tfrac{20/81}{24/81}=\tfrac56\) komt die in</p>
$$\left(\tfrac{10}9,\tfrac59\right)+\tfrac56\left(-\tfrac29,\tfrac49\right)=\left(\tfrac{25}{27},\tfrac{25}{27}\right)$$
<p>terecht. Dat is nog niet \((1,1)\), en daarna blijft het zigzaggen.</p>
<figure class="fig-plot">${contourSVG({
        f: (x, y) => (x - 1) ** 2 + 0.5 * (y - 1) ** 2,
        x: [-0.3, 2.1],
        yc: 0.7,
        levels: [0.02, 0.08, 0.2, 0.4, 0.7, 1.1, 1.6],
        paths: [
          { pts: sd, color: "var(--hot)", width: 1.6 },
          { pts: cgPath, color: "var(--accent)", width: 2.4 },
        ],
        points: [
          { at: [0, 0], color: "var(--warm)" },
          { at: [1, 1], color: "var(--ok)", r: 3 },
        ],
        xl: "x₁",
        yl: "x₂",
        aria: "paden van toegevoegde gradiënten en steilste afdaling",
      })}<figcaption>Hoogtelijnen van \(f\) voor \(A=\operatorname{diag}(2,1)\) en \(b=(2,1)^T\). In het blauw de toegevoegde gradiënten, in twee stappen exact. In het rood steilste afdaling, die zigzagt. De eerste stap is voor beide dezelfde.</figcaption></figure></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Eigenschappen</h2>
<p>De vectoren die Algoritme 11 maakt, hebben twee belangrijke eigenschappen. De eerste volgt rechtstreeks uit de stappen. Elke nieuwe \(x\), \(r\) en \(p\) is een combinatie van de vorige vectoren en één extra product met \(A\).</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.2",
        tex`<p>Is de iteratie van Algoritme 11 na \(k-1\) stappen niet volledig geconvergeerd, dus \(r^{(k-1)}\ne0\), dan is</p>
$$\begin{aligned}\mathcal K_k(A,b)&=\langle b,Ab,\dots,A^{k-1}b\rangle\\&=\langle x^{(1)},x^{(2)},\dots,x^{(k)}\rangle\\&=\langle p^{(0)},p^{(1)},\dots,p^{(k-1)}\rangle\\&=\langle r^{(0)},r^{(1)},\dots,r^{(k-1)}\rangle .\end{aligned} \tag{11.6}$$`,
      ),
    );
    add(
      root,
      B(
        "eigenschap",
        "11.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoen de residu's en de zoekrichtingen van Algoritme 11 aan</p>
$$r^{(k)T}r^{(j)}=0,\qquad j=0,\dots,k-1, \tag{11.7}$$
$$p^{(k)T}Ap^{(j)}=0,\qquad j=0,\dots,k-1. \tag{11.8}$$`,
      ),
    );
    add(
      root,
      P(tex`<p>Het bewijs gaat met inductie op \(k\). Voor \(k=1\) kan je (11.7) en (11.8) zelf nagaan. Neem nu aan dat ze gelden voor alle kleinere waarden van \(k\).</p>
<p><b>Relatie (11.7).</b> Neem het inwendig product van lijn 5 met \(r^{(j)}\).</p>
$$r^{(k)T}r^{(j)}=r^{(k-1)T}r^{(j)}-\alpha^{(k)}r^{(j)T}Ap^{(k-1)} \tag{11.9}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(r^{(j)}\in\mathcal K_{j+1}(A,b)=\langle p^{(0)},\dots,p^{(j)}\rangle\). Door de inductiehypothese zijn dan beide termen in het rechterlid nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.9) nul op voorwaarde dat</p>
$$\alpha^{(k)}=\frac{r^{(k-1)T}r^{(k-1)}}{r^{(k-1)T}Ap^{(k-1)}} . \tag{11.10}$$
<p>Dat is inderdaad zo. Er is \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\), en \(p^{(k-2)}\in\mathcal K_{k-1}(A,b)=\langle r^{(0)},\dots,r^{(k-2)}\rangle\). Uit de inductiehypothese volgt dan</p>
$$r^{(k-1)T}r^{(k-1)}=r^{(k-1)T}p^{(k-1)} . \tag{11.11}$$
<p>Op dezelfde manier toon je aan dat \(r^{(k-1)T}Ap^{(k-1)}=p^{(k-1)T}Ap^{(k-1)}\). Dus (11.10) stemt overeen met de definitie van \(\alpha^{(k)}\) op lijn 3.</p>
<p><b>Relatie (11.8).</b> Neem het inwendig product van lijn 7 met \(Ap^{(j)}\).</p>
$$p^{(k)T}Ap^{(j)}=r^{(k)T}Ap^{(j)}+\beta^{(k)}p^{(j)T}Ap^{(k-1)} \tag{11.12}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(Ap^{(j)}\in\mathcal K_{j+2}(A,b)=\langle r^{(0)},\dots,r^{(j+1)}\rangle\). Door (11.7) en de inductiehypothese is het rechterlid dan nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.12) nul op voorwaarde dat</p>
$$\beta^{(k)}=-\frac{p^{(k-1)T}Ar^{(k)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.13}$$
<p>Ook dat klopt. Uit \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\) en (11.7) volgt \(r^{(k)T}r^{(k)}=-\alpha^{(k)}r^{(k)T}Ap^{(k-1)}\). Bovendien is</p>
$$\begin{aligned}r^{(k-1)T}r^{(k-1)}&=r^{(k-1)T}\big(r^{(k)}+\alpha^{(k)}Ap^{(k-1)}\big)\\&=\alpha^{(k)}r^{(k-1)T}Ap^{(k-1)}\\&=\alpha^{(k)}p^{(k-1)T}Ap^{(k-1)} .\end{aligned}$$
<p>Deel je beide uitdrukkingen door elkaar, dan zie je dat \(\beta^{(k)}\) op lijn 6 gelijk is aan (11.13).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>In het voorbeeld hierboven kan je dat nagaan. De residu's zijn orthogonaal, want</p>
$$r^{(0)T}r^{(1)}=2\cdot\left(-\tfrac29\right)+1\cdot\tfrac49=0 .$$
<p>De zoekrichtingen voldoen aan (11.8), want</p>
$$p^{(0)T}Ap^{(1)}=2\cdot2\cdot\left(-\tfrac{10}{81}\right)+1\cdot1\cdot\tfrac{40}{81}=0 .$$
<p>Ook (11.6) klopt. Er is \(x^{(1)}\in\langle b\rangle=\mathcal K_1(A,b)\) en \(x^{(2)}\in\mathcal K_2(A,b)=\mathbb R^2\).</p>
<p>De naam toegevoegde gradiënten komt van eigenschap (11.8). Men zegt dat de zoekrichtingen <b>\(A\)-toegevoegd</b> zijn. Dat is Opmerking 11.1 in de cursus.</p>

<h2>De standaardvorm</h2>
<p>Vervang je in lijn 3 van Algoritme 11 de teller met (11.11), en voeg je een stopcriterium toe, dan krijg je de standaardvorm van het algoritme.</p></div>`,
    );
    root.appendChild(
      ui.algo(
        "Algoritme 12 · toegevoegde gradiënten voor stelsels (standaardvorm), vereist A > 0, b, k_max en ε > 0",
        [
          "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
          "for k = 1, 2, …, k_max do",
          "  α⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
          "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
          "    if ‖r⁽ᵏ⁾‖₂ < ε then",
          "        return x⁽ᵏ⁾",
          "    end if",
          "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
          "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "end for",
        ],
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Bij een implementatie heb je enkel producten van \(A\) met vectoren nodig, één per iteratie. Je hoeft \(A\) dus niet te ontbinden of zelfs maar op te slaan als volle matrix. Daardoor is de methode zeer geschikt wanneer \(m\) groot is en \(A\) veel nullen bevat.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat is het enige verschil tussen Algoritme 12 en steilste afdaling met exacte lijnzoek op (11.4)?",
      opts: [
        "De stapgrootte \\(\\alpha^{(k)}\\).",
        "De zoekrichting, want steilste afdaling neemt \\(p^{(k)}=r^{(k)}\\).",
        "Het stopcriterium.",
      ],
      correct: 1,
      why: "Vervang je lijn 10 door \\(p^{(k)}=r^{(k)}\\), dan krijg je steilste afdaling. De nieuwe richting is dan gewoon \\(-\\nabla f(x^{(k)})=r^{(k)}\\), zonder het stukje \\(\\beta^{(k)}p^{(k-1)}\\) van de vorige richting.",
    });
  },
});
